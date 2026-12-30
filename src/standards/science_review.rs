mod remainder;
// R836 is an additive register. A citation to a task alone must not grant
// either question a direct reference.
use crate::catalog::Catalog;
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

pub(crate) const REGISTER: &str = include_str!("../../content/standards/r836.json");
const RECHECK: &str = include_str!("../../content/standards/r837.json");
const OBJECTIVES: &str = include_str!("../../content/standards/r838.json");
const GUIDED: &str = include_str!("../../content/standards/r839.json");

#[derive(Deserialize)]
struct ObjectiveReview {
    clause: ObjectiveClause,
    review: BTreeMap<String, Objective>,
}

#[derive(Deserialize)]
struct GuidedReview {
    review: BTreeMap<String, Objective>,
}

#[derive(Deserialize)]
struct ObjectiveClause {
    #[serde(rename = "ref")]
    code: String,
    source: String,
    printed: u16,
    page: u16,
}

#[derive(Deserialize)]
struct Objective {
    #[serde(rename = "ref")]
    clause: String,
    questions: Vec<String>,
    reason: String,
}

#[derive(Deserialize)]
struct Recheck {
    #[serde(rename = "ref")]
    clause: String,
    question: String,
    reason: String,
}

#[derive(Deserialize)]
struct Review {
    _sources: BTreeMap<String, Source>,
    entries: BTreeMap<String, Entry>,
    _pending: BTreeMap<String, String>,
}

#[derive(Deserialize)]
struct Source {
    url: String,
    sha256: String,
}

#[derive(Deserialize)]
struct Entry {
    stage: u8,
    section: String,
    source: String,
    outcome: String,
    printed_pages: String,
    topics: Vec<String>,
    questions: Vec<String>,
    reasons: BTreeMap<String, String>,
}

#[derive(Deserialize)]
struct QuestionReview {
    clauses: BTreeMap<String, Supplement>,
    review: BTreeMap<String, Decision>,
}

#[derive(Deserialize)]
struct Supplement {
    stage: u8,
    printed: u16,
    section: String,
    outcome: String,
}

#[derive(Deserialize)]
struct Decision {
    topic: String,
    #[serde(rename = "ref")]
    clause: String,
    page: u16,
    reason: String,
}

// The deferred task stays outside the review. Each new link must match the
// original question, a requirement in the same stage and its printed page.
fn check_questions<'a>(
    graph: &Catalog,
    data: &Review,
    registered: &BTreeSet<&String>,
    cited: &mut BTreeSet<&'a String>,
    questions: &'a QuestionReview,
) -> Result<()> {
    let standards: BTreeMap<String, Vec<super::Requirement>> =
        serde_json::from_str(include_str!("../../content/standards/science.json"))?;
    let current = &standards["moe-science-2025"];
    let stages = ["第一学段", "第二学段", "第三学段", "第四学段"];
    ensure!(
        questions.review.len() == 73 && cited.len() == 261,
        "科学原题复核范围不符"
    );
    let mut used = BTreeSet::new();
    for (id, decision) in &questions.review {
        let q = graph
            .questions
            .get(id)
            .with_context(|| format!("科学原题 {id} 不存在"))?;
        ensure!(
            !q.preview
                && q.topic == decision.topic
                && registered.contains(&q.topic)
                && !cited.contains(id)
                && !decision.reason.trim().is_empty()
                && decision.page > 0,
            "科学原题 {id} 重复、归属或核验记录不符"
        );
        let code = &decision.clause;
        if code.is_empty() {
            continue;
        }
        let stage = (graph.topics[&q.topic].grade.div_ceil(2)).min(4);
        let label = stages[usize::from(stage - 1)];
        let valid = if let Some(row) = questions.clauses.get(code) {
            used.insert(code);
            code.starts_with("r841/stm-science/")
                && row.stage == stage
                && row.printed == decision.page
                && row.section.starts_with(label)
                && !row.outcome.trim().is_empty()
        } else if let Some(row) = data
            .entries
            .get(code)
            .filter(|_| code.starts_with("r836/stm-science/"))
        {
            row.stage == stage
                && row.source == "stm-science"
                && row
                    .printed_pages
                    .split('–')
                    .next()
                    .and_then(|s| s.parse().ok())
                    == Some(decision.page)
        } else {
            code.strip_prefix("science/moe-science-2025/")
                .and_then(|i| i.parse::<usize>().ok())
                .and_then(|i| current.get(i))
                .is_some_and(|row| {
                    row.section.starts_with(label)
                        && row
                            .printed_pages
                            .as_ref()
                            .is_some_and(|pages| pages.contains(&decision.page))
                })
        };
        ensure!(
            valid && cited.insert(id),
            "科学原题 {id} 的条款、页码或学段不符"
        );
    }
    ensure!(
        used.len() == questions.clauses.len() && cited.len() == 294,
        "科学原题登记数量不符"
    );
    Ok(())
}

pub(crate) fn check(graph: &Catalog) -> Result<(usize, usize, usize)> {
    let data: Review = serde_json::from_str(REGISTER)?;
    let mut registered = BTreeSet::new();
    let mut cited = BTreeSet::new();
    for (code, entry) in &data.entries {
        let book = data
            ._sources
            .get(&entry.source)
            .context("科学课标版本缺失")?;
        ensure!(
            book.url.starts_with("https://")
                && book.sha256.len() == 64
                && !entry.section.trim().is_empty()
                && !entry.outcome.trim().is_empty()
                && !entry.topics.is_empty()
                && entry.reasons.len() == entry.topics.len(),
            "科学登记 {code} 缺少原件定位或理由"
        );
        for id in &entry.topics {
            let topic = graph
                .topics
                .get(id)
                .with_context(|| format!("科学任务 {id} 不存在"))?;
            ensure!(
                topic.subject == "科学"
                    && matches!(
                        (entry.stage, topic.grade),
                        (1, 1..=2) | (2, 3..=4) | (3, 5..=6) | (4, 7..=9)
                    )
                    && registered.insert(id)
                    && !data._pending.contains_key(id)
                    && entry
                        .reasons
                        .get(id)
                        .is_some_and(|text| !text.trim().is_empty()),
                "科学登记 {code} 的任务 {id} 学段、状态或依据不符"
            );
        }
        for id in &entry.questions {
            let q = graph
                .questions
                .get(id)
                .with_context(|| format!("科学原题 {id} 不存在"))?;
            ensure!(
                !q.preview && entry.topics.contains(&q.topic) && cited.insert(id),
                "科学登记 {code} 的原题 {id} 重复或归属不符"
            );
        }
    }
    for (id, reason) in &data._pending {
        ensure!(
            graph.topics.get(id).is_some_and(|t| t.subject == "科学") && !reason.trim().is_empty(),
            "暂缓的科学任务 {id} 缺少原任务或理由"
        );
    }
    ensure!(
        registered.len() + data._pending.len() == 168,
        "科学复核任务清单不完整"
    );
    // R837 can only promote a transfer question from R836's pending set.
    let review: BTreeMap<String, Recheck> = serde_json::from_str(RECHECK)?;
    ensure!(
        review.keys().eq(data._pending.keys()),
        "科学复查与上次暂缓清单不符"
    );
    let mut pending = BTreeSet::new();
    for (id, decision) in &review {
        ensure!(
            !decision.reason.trim().is_empty()
                && decision.clause.is_empty() == decision.question.is_empty(),
            "科学复查 {id} 缺少理由或题号与条款不配对"
        );
        if decision.clause.is_empty() {
            pending.insert(id);
            continue;
        }
        let q = graph
            .questions
            .get(&decision.question)
            .with_context(|| format!("科学迁移题 {} 不存在", decision.question))?;
        ensure!(
            matches!(
                (graph.topics[id].grade, decision.clause.as_str()),
                (3, "science/moe-science-2025/243") | (6, "science/moe-science-2025/247")
            ) && q.transfer
                && !q.preview
                && &q.topic == id
                && registered.insert(id)
                && cited.insert(&decision.question),
            "科学复查 {id} 的原题、学段或条款不符"
        );
    }
    // The stated premise in the task goal is absent from both standalone questions.
    let objectives: ObjectiveReview = serde_json::from_str(OBJECTIVES)?;
    let clause = &objectives.clause;
    ensure!(
        objectives.review.keys().eq(pending.iter().copied())
            && clause.source == "stm-science"
            && clause.code == "r838/stm-science/1"
            && (clause.printed, clause.page) == (115, 118),
        "科学任务复核范围或课标定位不符"
    );
    for (id, objective) in &objectives.review {
        let direction = id == "science.gear-mesh-direction-sequence";
        ensure!(
            objective.questions.is_empty()
                && !objective.reason.trim().is_empty()
                && if direction {
                    objective.clause == clause.code && graph.topics[id].grade == 6
                } else {
                    objective.clause.is_empty()
                },
            "科学复核 {id} 仅允许有依据的目标登记"
        );
        if direction {
            pending.remove(id);
            registered.insert(id);
        }
    }
    // The gear card supplies the premise before practice. Neither prompt supplies it.
    let guided: GuidedReview = serde_json::from_str(GUIDED)?;
    ensure!(
        guided.review.keys().eq(pending.iter().copied()),
        "科学整卡复核与上次暂缓清单不符"
    );
    for (id, objective) in &guided.review {
        let gears = id == "science.gear-drive-speed-count-mesh";
        ensure!(
            objective.questions.is_empty()
                && !objective.reason.trim().is_empty()
                && if gears {
                    graph.topics[id].grade == 6 && objective.clause == clause.code
                } else {
                    id == "science.locate-and-check-a-seat-by-row-and-number"
                        && graph.topics[id].grade == 1
                        && objective.clause.is_empty()
                },
            "科学整卡复核 {id} 的学段、目标或题号不符"
        );
        if gears {
            pending.remove(id);
            registered.insert(id);
        }
    }
    let questions = serde_json::from_str(include_str!("../../content/standards/r841.json"))?;
    check_questions(graph, &data, &registered, &mut cited, &questions)?;
    remainder::check(graph, &data, &registered, &cited, &pending)
}
