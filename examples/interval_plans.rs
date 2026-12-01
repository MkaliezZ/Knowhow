//! 给同一间活动室安排节目。每行输入「开始 结束 受益分」，时段按左闭右开计算。
use anyhow::{Context, Result, ensure};
use std::io::{self, BufRead};

#[derive(Clone, Copy)]
struct Event {
    row: usize,
    start: u32,
    end: u32,
    benefit: u64,
}

fn read_events(input: impl BufRead) -> Result<Vec<Event>> {
    let mut events = Vec::new();
    for (index, line) in input.lines().enumerate() {
        let line = line?;
        if line.trim().is_empty() {
            continue;
        }
        let row = index + 1;
        let fields: Vec<_> = line.split_whitespace().collect();
        ensure!(fields.len() == 3, "第 {row} 行应有开始、结束和受益分三项");
        let event = Event {
            row,
            start: fields[0]
                .parse()
                .with_context(|| format!("第 {row} 行的开始时刻无效"))?,
            end: fields[1]
                .parse()
                .with_context(|| format!("第 {row} 行的结束时刻无效"))?,
            benefit: fields[2]
                .parse()
                .with_context(|| format!("第 {row} 行的受益分无效"))?,
        };
        ensure!(
            event.start < event.end,
            "第 {row} 行的结束时刻须晚于开始时刻"
        );
        events.push(event);
    }
    events.sort_by_key(|e| (e.end, e.start, e.row));
    Ok(events)
}

// 两种方法都从按结束时刻排序的同一张表出发。
fn most_events(events: &[Event]) -> Vec<Event> {
    let mut plan = Vec::new();
    let mut available = 0;
    for &event in events {
        if event.start >= available {
            plan.push(event);
            available = event.end;
        }
    }
    plan
}

fn greatest_benefit(events: &[Event]) -> Vec<Event> {
    // best[i] 是只考虑前 i 场时的最高受益分。保存跳转位置，最后还原时间表。
    let mut best = vec![0_u128; events.len() + 1];
    let mut taken_from = vec![None; events.len() + 1];
    for (i, event) in events.iter().enumerate() {
        let compatible = events[..i].partition_point(|prior| prior.end <= event.start);
        let taking = best[compatible] + u128::from(event.benefit);
        if taking > best[i] {
            best[i + 1] = taking;
            taken_from[i + 1] = Some(compatible);
        } else {
            best[i + 1] = best[i];
        }
    }
    let mut plan = Vec::new();
    let mut i = events.len();
    while i > 0 {
        if let Some(prior) = taken_from[i] {
            plan.push(events[i - 1]);
            i = prior;
        } else {
            i -= 1;
        }
    }
    plan.reverse();
    plan
}

fn main() -> Result<()> {
    let events = read_events(io::stdin().lock())?;
    for (objective, plan) in [
        ("最多场次", most_events(&events)),
        ("最高受益", greatest_benefit(&events)),
    ] {
        let rows: Vec<_> = plan.iter().map(|e| e.row).collect();
        let score: u128 = plan.iter().map(|e| u128::from(e.benefit)).sum();
        println!(
            "{objective}  行号 {rows:?}  场次 {}  受益 {score}",
            plan.len()
        );
    }
    Ok(())
}
