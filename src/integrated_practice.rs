use crate::catalog::Catalog;
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

pub const GUIDANCE: &str = include_str!("../content/standards/integrated-practice.json");
const SOURCE: &str = "moe-integrated-practice-2017";
const SUBJECT: &str = "综合实践活动";
const ATTACHMENTS: [&str; 5] = [
    "https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/W020171017524890438281.docx",
    "https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/W020171017524890432378.docx",
    "https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/W020171017524890449564.docx",
    "https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/W020180112549659673369.docx",
    "https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/W020171017524890454100.docx",
];
const BANDS: [([u8; 2], &str); 4] = [
    ([1, 2], "小学"),
    ([3, 6], "小学"),
    ([7, 9], "初中"),
    ([10, 12], "高中"),
];

#[derive(Deserialize)]
struct Guidance {
    source: String,
    subject: String,
    edition: String,
    reference: String,
    activities: Vec<Activity>,
    themes: Vec<Theme>,
}

#[derive(Deserialize)]
struct Activity {
    id: String,
    outcome: String,
    #[serde(flatten)]
    entry: Entry,
}

#[derive(Deserialize)]
struct Theme {
    annex: usize,
    ordinal: usize,
    preparation: String,
    methods: Vec<String>,
    #[serde(flatten)]
    entry: Entry,
}

#[derive(Deserialize)]
struct Entry {
    source: String,
    title: String,
    unit: String,
    section: String,
    band: String,
    volume: String,
    grade_range: [u8; 2],
    reference: String,
    locator: String,
    topic: String,
    questions: [String; 2],
    task: String,
    artifact: String,
    observation: String,
}

pub fn check(graph: &Catalog) -> Result<usize> {
    let book: Guidance = serde_json::from_str(GUIDANCE).context("读取综合实践活动指导纲要对照")?;
    ensure!(
        book.source == SOURCE
            && book.subject == SUBJECT
            && graph.sources.get(SOURCE).is_some_and(|source| {
                source.label == book.edition && source.url == book.reference
            }),
        "综合实践活动指导纲要来源不符"
    );
    let mut activity_ids = BTreeMap::new();
    let mut seen_topics = BTreeSet::new();
    let mut sections = BTreeSet::new();
    let mut groups = BTreeMap::new();
    let mut goals = BTreeSet::new();
    for activity in &book.activities {
        let entry = &activity.entry;
        check_entry(graph, &book, entry)?;
        let topic = &graph.topics[&entry.topic];
        ensure!(
            entry.reference == book.reference
                && topic.goal == activity.outcome
                && (entry.grade_range[0]..=entry.grade_range[1]).contains(&topic.grade)
                && seen_topics.insert(&entry.topic)
                && activity_ids.insert(activity.id.as_str(), entry).is_none()
                && sections.insert(&entry.section),
            "综合实践活动 {} 的知识点或纲要定位不符",
            entry.section
        );
        *groups.entry(entry.unit.as_str()).or_insert(0) += 1;
        if entry.unit == "学段目标" {
            goals.insert(entry.section.as_str());
        }
    }
    ensure!(
        groups
            == BTreeMap::from([
                ("学段目标", 12),
                ("考察探究", 6),
                ("社会服务", 4),
                ("设计制作", 4),
                ("职业体验", 4),
                ("活动实施", 3),
                ("活动评价", 4),
            ])
            && ["小学", "初中", "高中"].into_iter().all(|band| {
                ["价值体认", "责任担当", "问题解决", "创意物化"]
                    .into_iter()
                    .all(|goal| goals.contains(format!("{band} · 学段目标 · {goal}").as_str()))
            }),
        "综合实践活动缺学段目标、活动方式或过程取证"
    );

    let expected = [
        [4, 15, 11, 12],
        [2, 7, 6, 6],
        [0, 15, 10, 0],
        [2, 9, 15, 0],
        [4, 12, 13, 9],
    ];
    let mut ordinals: [[BTreeSet<usize>; 4]; 5] =
        std::array::from_fn(|_| std::array::from_fn(|_| BTreeSet::new()));
    for theme in &book.themes {
        let entry = &theme.entry;
        check_entry(graph, &book, entry)?;
        let annex = theme
            .annex
            .checked_sub(2)
            .filter(|&index| index < ATTACHMENTS.len())
            .context("综合实践活动推荐主题缺附件编号")?;
        let band = BANDS
            .iter()
            .position(|&(range, band)| range == entry.grade_range && band == entry.band)
            .context("综合实践活动推荐主题缺适用年级")?;
        let preparation = activity_ids
            .get(theme.preparation.as_str())
            .with_context(|| format!("{} 缺活动准备题组", entry.section))?;
        ensure!(
            entry.reference == ATTACHMENTS[annex]
                && entry
                    .locator
                    .starts_with(&format!("附件{} · ", theme.annex))
                && entry.locator.ends_with(&format!("第 {} 项", theme.ordinal))
                && preparation.band == entry.band
                && preparation.grade_range[0] <= entry.grade_range[0]
                && entry.grade_range[1] <= preparation.grade_range[1]
                && preparation.topic == entry.topic
                && preparation.questions == entry.questions
                && !theme.methods.is_empty()
                && theme
                    .methods
                    .iter()
                    .all(|id| activity_ids.contains_key(id.as_str()))
                && sections.insert(&entry.section)
                && ordinals[annex][band].insert(theme.ordinal),
            "综合实践活动推荐主题 {} 的原表、准备题组或过程取证不符",
            entry.section
        );
    }
    for (groups, counts) in ordinals.iter().zip(expected) {
        ensure!(
            groups
                .iter()
                .zip(counts)
                .all(|(items, count)| items.iter().copied().eq(1..=count)),
            "综合实践活动推荐主题缺附件原表条目"
        );
    }
    Ok(book.activities.len())
}

fn check_entry(graph: &Catalog, book: &Guidance, entry: &Entry) -> Result<()> {
    let topic = graph
        .topics
        .get(&entry.topic)
        .with_context(|| format!("{} 缺知识点", entry.section))?;
    ensure!(
        entry.source == book.source
            && topic.subject == SUBJECT
            && topic.source == book.source
            && topic.band == entry.band
            && [
                &entry.title,
                &entry.section,
                &entry.locator,
                &entry.task,
                &entry.artifact,
                &entry.observation,
            ]
            .into_iter()
            .all(|value| !value.trim().is_empty())
            && topic.editions.iter().any(|placement| {
                placement.name == book.edition
                    && placement.volume == entry.volume
                    && placement.grade_range == Some(entry.grade_range)
                    && placement.band.as_deref() == Some(entry.band.as_str())
                    && placement.unit.as_deref() == Some(entry.unit.as_str())
                    && placement.chapter.as_deref() == Some(entry.section.as_str())
                    && placement.reference.as_deref() == Some(entry.reference.as_str())
                    && placement.diagnostic_questions == entry.questions
            }),
        "综合实践活动 {} 缺可选练范围或过程取证",
        entry.section
    );
    for (id, transfer) in entry.questions.iter().zip([false, true]) {
        ensure!(
            graph.questions.get(id).is_some_and(|question| {
                question.topic == entry.topic && question.transfer == transfer && !question.preview
            }),
            "综合实践活动 {} 缺基础或迁移题证 {id}",
            entry.section
        );
    }
    Ok(())
}
