// R841 tracked two populations: the 168 late-registered tasks and the
// previously registered tasks that also had gaps at question level.
use super::{Catalog, Review};
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

#[derive(Deserialize)]
struct Reader {
    tasks: BTreeMap<String, Task>,
}

#[derive(Deserialize)]
struct Task {
    grade: u8,
    refs: Vec<(String, String)>,
    pair: [Question; 2],
}

#[derive(Deserialize)]
struct Question {
    id: String,
}

#[derive(Deserialize)]
struct Register {
    clauses: BTreeMap<String, Clause>,
    review: BTreeMap<String, Decision>,
}

#[derive(Deserialize)]
struct Clause {
    #[serde(flatten)]
    detail: super::Supplement,
    source: String,
}

#[derive(Deserialize)]
struct Decision {
    #[serde(flatten)]
    detail: super::Decision,
    source: String,
    #[serde(default)]
    checks: Vec<(String, u16, String)>,
}

fn page_in(pages: &str, page: u16) -> bool {
    let (low, high) = pages.split_once('–').unwrap_or((pages, pages));
    low.parse::<u16>().is_ok_and(|n| n <= page) && high.parse::<u16>().is_ok_and(|n| page <= n)
}

pub(super) fn check(
    graph: &Catalog,
    earlier: &Review,
    added: &BTreeSet<&String>,
    cited: &BTreeSet<&String>,
    pending: &BTreeSet<&String>,
) -> Result<(usize, usize, usize)> {
    let script = include_str!("../../../handoff/R833/study/science.js");
    let reader: Reader = serde_json::from_str(
        script
            .split_once(".push(")
            .and_then(|(_, s)| s.trim_end().strip_suffix(");"))
            .context("科学题库脚本格式不符")?,
    )?;
    let mut remaining = BTreeSet::new();
    let mut known = 0;
    for (id, t) in &reader.tasks {
        ensure!(
            graph
                .topics
                .get(id)
                .is_some_and(|v| v.subject == "科学" && t.grade == v.grade)
                && t.refs.is_empty() == (added.contains(id) || pending.contains(id)),
            "科学原任务 {id} 登记不符"
        );
        for (index, q) in t.pair.iter().enumerate() {
            let item = graph.questions.get(&q.id).context("科学原题缺失")?;
            ensure!(
                item.topic == *id && !item.preview && item.transfer == (index == 1),
                "科学原题 {} 归属不符",
                q.id
            );
            let role = ["基础题", "迁移题"][index];
            if t.refs.iter().any(|(_, r)| r == "两题" || r == role) || cited.contains(&q.id) {
                known += 1;
            } else if !pending.contains(id) {
                ensure!(remaining.insert(q.id.as_str()), "科学题号重复");
            }
        }
    }
    ensure!(
        reader.tasks.len() == 711 && known == 1322 && remaining.len() == 98,
        "R841 科学未直引原题范围改变"
    );
    let current: BTreeMap<String, Vec<super::super::Requirement>> =
        serde_json::from_str(include_str!("../../../content/standards/science.json"))?;
    let legacy: serde_json::Value =
        serde_json::from_str(include_str!("../../../content/standards/r824.json"))?;
    // A later round may only cite questions left open by the previous round.
    for (revision, raw, count) in [
        (
            "r842",
            include_str!("../../../content/standards/r842.json"),
            98,
        ),
        (
            "r843",
            include_str!("../../../content/standards/r843.json"),
            65,
        ),
        (
            "r844",
            include_str!("../../../content/standards/r844.json"),
            58,
        ),
        (
            "r845",
            include_str!("../../../content/standards/r845.json"),
            56,
        ),
        (
            "r846",
            include_str!("../../../content/standards/r846.json"),
            53,
        ),
        (
            "r847",
            include_str!("../../../content/standards/r847.json"),
            51,
        ),
        (
            "r848",
            include_str!("../../../content/standards/r848.json"),
            51,
        ),
    ] {
        let data: Register = serde_json::from_str(raw)?;
        ensure!(
            remaining.len() == count
                && remaining
                    .iter()
                    .copied()
                    .eq(data.review.keys().map(String::as_str)),
            "{revision} 科学未直引原题范围改变"
        );
        let mut used = BTreeSet::new();
        for (id, d) in &data.review {
            let dec = &d.detail;
            let topic = &graph.questions[id].topic;
            ensure!(
                *topic == dec.topic
                    && !dec.reason.trim().is_empty()
                    && dec.page > 0
                    && matches!(
                        d.source.as_str(),
                        "stm-science" | "science-2022" | "science-2017"
                    ),
                "科学复核 {id} 题号或原件不符"
            );
            if revision != "r842" {
                ensure!(
                    !d.checks.is_empty()
                        && d.checks.iter().all(|(book, page, note)| {
                            matches!(
                                book.as_str(),
                                "stm-science" | "science-2022" | "science-2017"
                            ) && *page > 0
                                && !note.trim().is_empty()
                        }),
                    "科学原题 {id} 缺少补充对照"
                );
            }
            let code = &dec.clause;
            if code.is_empty() {
                continue;
            }
            let stage = reader.tasks[topic].grade.div_ceil(2).min(4);
            let index = usize::from(stage - 1);
            let label = ["第一学段", "第二学段", "第三学段", "第四学段"][index];
            let valid = if let Some(row) = data.clauses.get(code) {
                used.insert(code);
                row.source == d.source
                    && code.starts_with(&format!("{revision}/{}/", d.source))
                    && row.detail.stage == stage
                    && row.detail.printed == dec.page
                    && !row.detail.section.is_empty()
                    && !row.detail.outcome.is_empty()
            } else if let Some(row) = earlier
                .entries
                .get(code)
                .filter(|_| code.starts_with("r836/"))
            {
                row.stage == stage
                    && row.source == d.source
                    && page_in(&row.printed_pages, dec.page)
            } else if let Some(s) = code.strip_prefix(&format!("r824/{}/", d.source)) {
                let row = &legacy[&d.source][s.parse::<usize>()?];
                let section = row["section"].as_str().unwrap_or_default();
                let grade = ["1—2", "3—4", "5—6", "7—9"][index];
                let chinese = ["一至二", "三至四", "五至六", "七至九"][index];
                (section.contains(grade) || section.contains(chinese))
                    && page_in(row["printed_pages"].as_str().unwrap_or_default(), dec.page)
            } else {
                d.source == "stm-science"
                    && code
                        .strip_prefix("science/moe-science-2025/")
                        .and_then(|i| i.parse::<usize>().ok())
                        .and_then(|i| current["moe-science-2025"].get(i))
                        .is_some_and(|r| {
                            r.section.starts_with(label)
                                && r.printed_pages
                                    .as_ref()
                                    .is_some_and(|v| v.contains(&dec.page))
                        })
            };
            ensure!(valid, "科学原题 {id} 的版本、页码或学段不符");
            remaining.remove(id.as_str());
            known += 1;
        }
        ensure!(used.len() == data.clauses.len(), "科学新增条款没有原题");
    }
    Ok((reader.tasks.len() - pending.len(), known, pending.len()))
}
