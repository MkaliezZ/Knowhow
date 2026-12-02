mod api;
mod audio;
mod catalog;
mod diagnosis;
mod standards;
mod vocabulary;

use anyhow::{Result, bail, ensure};
use catalog::Catalog;
use std::env;
use std::path::Path;

#[tokio::main]
async fn main() -> Result<()> {
    let args: Vec<_> = env::args().skip(1).collect();
    let graph = Catalog::embedded()?;
    match args.as_slice() {
        [cmd] if cmd == "check" => {
            let requirements = standards::check(&graph)?;
            let vocabulary = vocabulary::audit(&graph)?;
            println!("目录、来源、题目答案和先修关系校验通过");
            println!("课标对照中的 {requirements} 项要求均有可用诊断题");
            println!("{} 个英语词项有明确的诊断题定位", vocabulary.entries);
        }
        [cmd] if cmd == "vocabulary" => {
            println!(
                "{}",
                serde_json::to_string_pretty(&vocabulary::audit(&graph)?)?
            );
        }
        [cmd, flags @ ..] if cmd == "coverage" && (flags.is_empty() || flags == ["--enforce"]) => {
            let coverage = graph.coverage();
            println!("{}", serde_json::to_string_pretty(&coverage)?);
            ensure!(
                flags.is_empty() || coverage.meets_volume_target,
                "知识点、题库或学科规模尚未达标"
            );
        }
        [cmd, params @ ..] if cmd == "serve" && params.len() <= 2 => {
            let db = params
                .first()
                .map_or("jenny-learning.sqlite3", String::as_str);
            let port = params.get(1).map_or(Ok(18123), |port| port.parse())?;
            let listener =
                tokio::net::TcpListener::bind((std::net::Ipv4Addr::LOCALHOST, port)).await?;
            let router = api::router(graph, Path::new(db))?;
            println!("Jenny 学习库 http://{}", listener.local_addr()?);
            axum::serve(listener, router)
                .with_graceful_shutdown(async {
                    let _ = tokio::signal::ctrl_c().await;
                })
                .await?;
        }
        _ => {
            bail!(
                "用法：jenny-knowledge check | coverage [--enforce] | vocabulary | serve [数据库文件] [端口]"
            )
        }
    }
    Ok(())
}
