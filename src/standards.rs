pub(crate) mod pages;
pub(crate) mod science_review;

use crate::catalog::{AnswerKey, Catalog, Edition, Topic};
use crate::vocabulary::{
    Audit, COMPULSORY_EDITION, FLTRP_GRADE_3_LOWER_ASSET, FLTRP_GRADE_3_UPPER_ASSET,
    FLTRP_GRADE_4_LOWER_ASSET, FLTRP_GRADE_4_UPPER_ASSET, FLTRP_GRADE_5_LOWER_ASSET,
    FLTRP_GRADE_5_UPPER_ASSET, FLTRP_GRADE_6_UPPER_ASSET, FLTRP_PRIMARY_EDITION,
    JIJIAO_GRADE_3_LOWER_ASSET, JIJIAO_GRADE_3_LOWER_AZ_ONLY, JIJIAO_GRADE_3_UPPER_ASSET,
    JIJIAO_GRADE_3_UPPER_AZ_ONLY, JIJIAO_GRADE_4_LOWER_ASSET, JIJIAO_GRADE_4_LOWER_AZ_ONLY,
    JIJIAO_GRADE_4_UPPER_ASSET, JIJIAO_GRADE_4_UPPER_AZ_ONLY, JIJIAO_GRADE_5_UPPER_ASSET,
    JIJIAO_GRADE_5_UPPER_AZ_ONLY, JIJIAO_GRADE_6_UPPER_ASSET, JIJIAO_GRADE_6_UPPER_AZ_ONLY,
    JIJIAO_GRADE_7_LOWER_ASSET, JIJIAO_GRADE_7_UPPER_ASSET, JIJIAO_GRADE_8_LOWER_ASSET,
    JIJIAO_GRADE_8_UPPER_ASSET, JIJIAO_GRADE_9_UPPER_ASSET, JIJIAO_JUNIOR_EDITION,
    JIJIAO_PRIMARY_EDITION, LUJIAO_FIVE_FOUR_EDITION, LUJIAO_GRADE_8_UPPER_ASSET,
    LUJIAO_GRADE_9_ASSET, PEP_GRADE_6_LOWER_2013_ASSET, PEP_GRADE_6_LOWER_2013_EDITION,
    PEP_GRADE_8_LOWER_ASSET, PEP_GRADE_8_UPPER_ASSET, PEP_GRADE_9_EDITION, PEP_GRADE_9_UPPER_ASSET,
    SENIOR_COUNTRY_NAMES, SENIOR_EDITION, SENIOR_REQUIRED_VOCABULARY, SENIOR_REVIEW_VOCABULARY,
    SENIOR_SELECTIVE_VOCABULARY, SHANGHAI_GRADE_9_LOWER_2013_ASSET, YILIN_GRADE_9_LOWER_2013_ASSET,
    YILIN_GRADE_9_LOWER_2013_EDITION, YILIN_GRADE_9_UPPER_ASSET, YILIN_GRADE_9_UPPER_EDITION,
    matches_textbook_image,
};
use anyhow::{Context, Result, bail, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

#[derive(Deserialize)]
struct EnglishInventory {
    reference: String,
    items: Vec<EnglishItem>,
}

#[derive(Clone, Copy, Debug, Default, Deserialize, Eq, Ord, PartialEq, PartialOrd)]
#[serde(rename_all = "snake_case")]
pub enum EnglishScope {
    #[default]
    Content,
    Themes,
    Grammar,
    Pronunciation,
    CoreFeatures,
    TeachingCases,
    Objectives,
    Quality,
    Preparatory,
}

#[derive(Deserialize)]
struct EnglishItem {
    #[serde(default)]
    scope: EnglishScope,
    grade_range: Option<[u8; 2]>,
    course: Option<String>,
    #[serde(default)]
    comprehension_only: bool,
    #[serde(default)]
    recorded_diagnostic: bool,
    printed_pages: Option<Vec<u16>>,
    section: String,
    printed_page: u16,
    observation: Option<String>,
    #[serde(default)]
    preparatory_questions: Vec<String>,
}

#[derive(Default)]
pub struct EnglishEvidence {
    pub with_questions: usize,
    pub both_kinds: usize,
    pub observation_only: usize,
    pub pending: usize,
}

fn compulsory_english_grades(section: &str) -> Option<[u8; 2]> {
    let mut words = section.split_whitespace();
    match (words.next()?, words.next()?) {
        ("一级" | "一级+", _) => Some([3, 4]),
        ("二级" | "二级+", _) => Some([5, 6]),
        ("三级", "七年级") => Some([7, 7]),
        ("三级", "八年级") => Some([8, 8]),
        ("三级", "九年级") => Some([9, 9]),
        ("三级" | "三级+", _) => Some([7, 9]),
        _ => None,
    }
}

pub fn english_tables(
    graph: &Catalog,
) -> Result<BTreeMap<(String, EnglishScope), EnglishEvidence>> {
    let inventory: BTreeMap<String, EnglishInventory> =
        serde_json::from_str(include_str!("../content/standards/english-inventory.json"))?;
    let register: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(include_str!("../content/standards/english.json"))?;
    ensure!(
        inventory.keys().eq(register.keys()),
        "英语原表版本与登记不符"
    );
    let mut results = BTreeMap::new();
    for (source, table) in inventory {
        let rows: BTreeMap<_, _> = register[&source].iter().map(|r| (&r.section, r)).collect();
        let mut seen = BTreeSet::new();
        for item in table.items {
            let row = rows.get(&item.section);
            let result = results
                .entry((source.clone(), item.scope))
                .or_insert_with(EnglishEvidence::default);
            let is_senior = source == "en-senior-2025";
            let allowed = if is_senior { 10..=12 } else { 1..=9 };
            let [first, last] = item
                .grade_range
                .unwrap_or([*allowed.start(), *allowed.end()]);
            let pages = item
                .printed_pages
                .as_deref()
                .unwrap_or(std::slice::from_ref(&item.printed_page));
            if !is_senior && item.scope == EnglishScope::Content {
                ensure!(
                    item.grade_range.is_some()
                        && compulsory_english_grades(&item.section) == item.grade_range,
                    "英语条款 {} 的年级须和义教原表级别一致",
                    item.section
                );
            }
            ensure!(
                first <= last
                    && allowed.contains(&first)
                    && allowed.contains(&last)
                    && (item.scope == EnglishScope::Content || item.grade_range.is_some())
                    && pages.first() == Some(&item.printed_page)
                    && pages.windows(2).all(|w| w[0] < w[1]),
                "英语原页或适用年级不符 {source} {}",
                item.section
            );
            ensure!(
                item.printed_page > 0
                    && seen.insert(item.section.clone())
                    && item
                        .observation
                        .as_ref()
                        .is_none_or(|s| !s.trim().is_empty()),
                "无效的英语原表项目 {source} {}",
                item.section
            );
            if item.scope == EnglishScope::Grammar {
                if is_senior {
                    ensure!(
                        matches!(
                            item.course.as_deref(),
                            Some("必修复习" | "必修" | "选择性必修" | "选修（提高类）")
                        ),
                        "英语语法项目 {} 缺课程层级",
                        item.section
                    );
                } else {
                    ensure!(
                        (138..=142).contains(&item.printed_page) && first >= 3 && row.is_some(),
                        "义教英语语法项目 {} 缺有效原页、年级或直接题证",
                        item.section
                    );
                    ensure!(
                        (!item.section.ends_with("（仅理解）") || item.comprehension_only)
                            && (!item.comprehension_only || item.grade_range == Some([7, 9])),
                        "义教英语语法项目 {} 的理解要求或学段不符",
                        item.section
                    );
                }
            }
            if item.scope == EnglishScope::Objectives {
                ensure!(
                    item.observation.is_some(),
                    "英语目标 {} 缺现场取证",
                    item.section
                );
            }
            if item.scope == EnglishScope::CoreFeatures {
                let overall = item.section.starts_with("附录 1 · 综合特征 · ");
                ensure!(
                    !is_senior
                        && pages.iter().all(|page| (80..=84).contains(page))
                        && matches!(item.grade_range, Some([3, 4] | [5, 6] | [7, 9]))
                        && item.observation.is_some()
                        && row.is_none() == overall
                        && (!overall || !item.preparatory_questions.is_empty()),
                    "义教英语核心素养 {} 缺有效原页、适用年级或课堂取证",
                    item.section
                );
            }
            if item.scope == EnglishScope::Pronunciation {
                ensure!(
                    !is_senior
                        && first >= 3
                        && (85..=86).contains(&item.printed_page)
                        && item.observation.is_some()
                        && row.is_some(),
                    "英语语音项目 {} 缺有效原页、年级、直接题证或朗读观察",
                    item.section
                );
            }
            if item.scope == EnglishScope::TeachingCases {
                let valid_location = if is_senior {
                    item.section.starts_with("附录 4 · 案例")
                        && pages.iter().all(|page| (138..=174).contains(page))
                        && matches!(item.grade_range, Some([10, 10] | [11, 11]))
                } else {
                    item.section.starts_with("附录 5 · 案例")
                        && pages.iter().all(|page| (143..=194).contains(page))
                        && matches!(
                            item.grade_range,
                            Some([3, 4] | [5, 6] | [7, 9] | [8, 8] | [9, 9])
                        )
                };
                ensure!(
                    valid_location
                        && item.observation.is_some()
                        && (!item.recorded_diagnostic || row.is_some()),
                    "英语教学案例 {} 缺有效原页、年级或课堂取证",
                    item.section
                );
            }
            let mut preparatory_kinds = BTreeSet::new();
            for id in &item.preparatory_questions {
                let question = graph
                    .questions
                    .get(id)
                    .with_context(|| format!("英语实践准备题不存在 {id}"))?;
                ensure!(
                    item.observation.is_some()
                        && !question.preview
                        && graph.topics[&question.topic].subject == "英语"
                        && (first..=last).contains(&graph.topics[&question.topic].grade),
                    "英语条款 {} 的实践准备题不符",
                    item.section
                );
                preparatory_kinds.insert(question.transfer);
            }
            if item.scope == EnglishScope::TeachingCases && row.is_none() {
                ensure!(
                    preparatory_kinds.len() == 2,
                    "英语教学案例 {} 缺课堂准备题",
                    item.section
                );
            }
            if let Some(row) = row {
                let page = u32::from(item.printed_page) + 3;
                let url = format!("{}#page={page}", table.reference);
                ensure!(
                    row.printed_pages.as_deref() == Some(pages)
                        && row.reference.as_ref() == Some(&url),
                    "英语条款 {} 的原页不符",
                    item.section
                );
                let mut kinds = BTreeSet::new();
                let mut listening_kinds = BTreeSet::new();
                for id in &row.questions {
                    let question = graph
                        .questions
                        .get(id)
                        .with_context(|| format!("缺少英语题目 {id}"))?;
                    let topic = &graph.topics[&question.topic];
                    let placed_grade_matches = !is_senior
                        && question.textbook_only
                        && topic.source == source
                        && topic.editions.iter().any(|placement| {
                            placement.grade_range.is_none()
                                && placement
                                    .grade
                                    .is_some_and(|grade| (first..=last).contains(&grade))
                                && placement.reference.is_some()
                                && placement.diagnostic_questions.contains(id)
                        });
                    ensure!(
                        !question.preview
                            && topic.subject == "英语"
                            && ((first..=last).contains(&topic.grade) || placed_grade_matches),
                        "英语条款 {} 的题证或学段不符 {id}",
                        item.section,
                    );
                    kinds.insert(question.transfer);
                    if question.audio.is_some() {
                        listening_kinds.insert(question.transfer);
                    }
                }
                ensure!(!kinds.is_empty(), "英语条款 {} 缺题", item.section);
                if item.scope == EnglishScope::TeachingCases
                    || (!is_senior
                        && matches!(
                            item.scope,
                            EnglishScope::Grammar | EnglishScope::CoreFeatures
                        ))
                {
                    ensure!(
                        kinds.len() == 2,
                        "英语条款 {} 缺基础题或迁移题",
                        item.section
                    );
                }
                if item.scope == EnglishScope::Pronunciation || item.recorded_diagnostic {
                    ensure!(
                        listening_kinds.len() == 2,
                        "英语条款 {} 缺带录音的基础题或迁移题",
                        item.section
                    );
                }
                result.with_questions += 1;
                result.both_kinds += usize::from(kinds.len() == 2);
            } else if item.observation.is_some() {
                result.observation_only += 1;
            } else {
                result.pending += 1;
            }
        }
    }
    Ok(results)
}

#[derive(Deserialize)]
struct Requirement {
    section: String,
    outcome: String,
    questions: Vec<String>,
    reference: Option<String>,
    printed_pages: Option<Vec<u16>>,
    archive_member: Option<String>,
    pdf_pages: Option<Vec<u16>>,
    stage: Option<u8>,
    grade: Option<u8>,
    topics: Option<BTreeSet<String>>,
    evidence_sources: Option<BTreeSet<String>>,
    evidence_subjects: Option<BTreeSet<String>>,
    observation: Option<String>,
    required_headwords: Option<u16>,
    required_readings: Option<[u8; 2]>,
    #[serde(default)]
    reading_samples: Vec<RussianReadingSample>,
    lexeme: Option<RussianLexeme>,
    #[serde(default)]
    preparation_only: bool,
    #[serde(default)]
    textbook_pairs: Vec<[String; 2]>,
    #[serde(default)]
    reviewed_questions: Vec<String>,
}

#[derive(Deserialize)]
struct RussianLexeme {
    headword: String,
    forms: Vec<String>,
    meaning: String,
    letter: String,
    group: Option<String>,
    ordinal: u8,
    elective: bool,
    printed_tag: Option<String>,
    form_note: Option<String>,
}

#[derive(Deserialize)]
struct RussianReadingSample {
    author: String,
    title: String,
    reference: String,
}

const CHINESE_STAGE_EDITION: &str = "义务教育语文课程标准（2025年修订）";
const CHINESE_STAGE_SCAN: &str =
    "https://fxzx.qpedu.cn/wcm.files/upload/CMSfxzx/202603/202603190907004.pdf";

type PrintedPageSpan = (u16, u16);

struct ChineseTaskGroup {
    name: &'static str,
    learning: [&'static [PrintedPageSpan]; 4],
    teaching: &'static [PrintedPageSpan],
}

const CHINESE_STAGES: [&str; 4] = ["第一学段", "第二学段", "第三学段", "第四学段"];
const CHINESE_QUALITY_PAGES: [[PrintedPageSpan; 5]; 4] = [
    [(37, 38), (38, 38), (38, 38), (38, 38), (38, 38)],
    [(38, 39), (39, 39), (39, 39), (39, 39), (40, 40)],
    [(40, 40), (40, 40), (40, 41), (41, 41), (41, 41)],
    [(42, 42), (42, 42), (42, 43), (43, 43), (43, 43)],
];

// The slices follow the numbering and printed pages in the revised standard.
const CHINESE_TASK_GROUPS: [ChineseTaskGroup; 6] = [
    ChineseTaskGroup {
        name: "语言文字积累与梳理",
        learning: [
            &[(20, 20); 4],
            &[(21, 21); 3],
            &[(21, 21); 3],
            &[(21, 21), (21, 21), (22, 22)],
        ],
        teaching: &[(22, 22), (22, 22), (22, 23), (23, 23), (23, 23)],
    },
    ChineseTaskGroup {
        name: "实用性阅读与交流",
        learning: [
            &[(23, 23), (23, 24), (24, 24), (24, 24)],
            &[(24, 24); 3],
            &[(24, 24), (24, 24), (24, 24), (25, 25)],
            &[(25, 25); 3],
        ],
        teaching: &[(25, 25), (25, 25), (26, 26)],
    },
    ChineseTaskGroup {
        name: "文学阅读与创意表达",
        learning: [
            &[(26, 26); 3],
            &[(26, 26), (26, 27), (27, 27)],
            &[(27, 27); 4],
            &[(27, 27), (27, 27), (27, 28), (28, 28)],
        ],
        teaching: &[(28, 28); 3],
    },
    ChineseTaskGroup {
        name: "思辨性阅读与表达",
        learning: [
            &[(29, 29); 2],
            &[(29, 29); 3],
            &[(29, 30), (30, 30), (30, 30), (30, 30)],
            &[(30, 30); 4],
        ],
        teaching: &[(30, 31), (31, 31), (31, 31), (31, 31)],
    },
    ChineseTaskGroup {
        name: "整本书阅读",
        learning: [
            &[(32, 32); 3],
            &[(32, 32); 3],
            &[(32, 32); 3],
            &[(33, 33); 3],
        ],
        teaching: &[(33, 33), (33, 33), (33, 34), (34, 34)],
    },
    ChineseTaskGroup {
        name: "跨学科学习",
        learning: [
            &[(34, 34); 3],
            &[(34, 35), (35, 35), (35, 35)],
            &[(35, 35); 3],
            &[(35, 35), (35, 35), (35, 36), (36, 36), (36, 36)],
        ],
        teaching: &[(36, 36); 4],
    },
];

#[derive(Deserialize)]
struct ChineseTeachingGuidance {
    source: String,
    groups: BTreeMap<String, Vec<ChineseTeachingNote>>,
}

#[derive(Deserialize)]
struct ChineseTeachingNote {
    number: usize,
    printed_pages: Vec<u16>,
    reference: String,
    focus: String,
    activity: String,
    observation: String,
    learning_contents: Vec<String>,
}

pub fn chinese_teaching_guidance() -> Result<usize> {
    check_chinese_teaching_guidance(include_str!(
        "../content/standards/chinese-teaching-guidance.json"
    ))
}

fn check_chinese_teaching_guidance(input: &str) -> Result<usize> {
    let guidance: ChineseTeachingGuidance =
        serde_json::from_str(input).context("读取语文教学提示")?;
    ensure!(
        guidance.source == "zh-comp-2025",
        "语文教学提示课标来源不符"
    );
    ensure!(
        guidance.groups.len() == CHINESE_TASK_GROUPS.len(),
        "语文教学提示任务群数量不符"
    );
    let mut count = 0;
    for group in CHINESE_TASK_GROUPS {
        let notes = guidance
            .groups
            .get(group.name)
            .with_context(|| format!("缺少 {} 的教学提示", group.name))?;
        let learning: BTreeSet<_> = CHINESE_STAGES
            .into_iter()
            .zip(group.learning)
            .flat_map(|(stage, ranges)| {
                (1..=ranges.len()).map(move |item| format!("{stage} · {}第{item}项", group.name))
            })
            .collect();
        check_chinese_teaching_notes(
            group.name,
            notes,
            group.teaching,
            CHINESE_STAGE_SCAN,
            &learning,
        )?;
        count += notes.len();
    }
    Ok(count)
}

fn check_chinese_teaching_notes(
    group: &str,
    notes: &[ChineseTeachingNote],
    spans: &[PrintedPageSpan],
    scan: &str,
    learning: &BTreeSet<String>,
) -> Result<()> {
    ensure!(notes.len() == spans.len(), "{group} 的教学提示条款数量不符");
    for (index, (note, &(first, last))) in notes.iter().zip(spans).enumerate() {
        let label = format!("{group}教学提示第{}项", index + 1);
        ensure!(
            note.number == index + 1
                && note.printed_pages.iter().copied().eq(first..=last)
                && note.reference == format!("{scan}#page={}", first + 3),
            "{label} 的序号或原件页码不符"
        );
        ensure!(
            [&note.focus, &note.activity, &note.observation]
                .into_iter()
                .all(|text| !text.trim().is_empty()),
            "{label} 缺少目标、活动或观察记录"
        );
        check_chinese_reference_links(&label, &note.learning_contents, learning)?;
    }
    Ok(())
}

fn check_chinese_reference_links(
    label: &str,
    links: &[String],
    learning: &BTreeSet<String>,
) -> Result<()> {
    let unique: BTreeSet<_> = links.iter().collect();
    ensure!(
        !unique.is_empty()
            && unique.len() == links.len()
            && unique.iter().all(|section| learning.contains(*section)),
        "{label} 的学习内容关联不符"
    );
    Ok(())
}

type ChinesePracticePlacements<'a> = BTreeMap<&'a str, Vec<(&'a Topic, &'a Edition)>>;

fn chinese_practice_placements<'a>(
    graph: &'a Catalog,
    edition_name: &str,
) -> Result<ChinesePracticePlacements<'a>> {
    let mut placements = ChinesePracticePlacements::new();
    for topic in graph.topics.values() {
        for edition in topic
            .editions
            .iter()
            .filter(|edition| edition.name == edition_name)
        {
            let chapter = edition
                .chapter
                .as_deref()
                .context("语文课标入口缺条款标题")?;
            placements
                .entry(chapter)
                .or_default()
                .push((topic, edition));
        }
    }
    Ok(placements)
}

struct ChinesePracticeScope<'a> {
    volume: &'a str,
    unit: &'a str,
    grades: [u8; 2],
    topic_grades: [u8; 2],
    band: &'a str,
    sources: &'a [&'a str],
}

fn check_chinese_practice_evidence(
    graph: &Catalog,
    row: &Requirement,
    placements: &[(&Topic, &Edition)],
    scope: ChinesePracticeScope<'_>,
) -> Result<()> {
    let section = &row.section;
    let mut topics = BTreeSet::new();
    let mut questions = BTreeSet::new();
    for (topic, edition) in placements {
        ensure!(
            topic.subject == "语文"
                && (topic.band == scope.band
                    || scope.grades == [6, 6] && scope.band == "初中" && topic.band == "小学")
                && scope.sources.contains(&topic.source.as_str())
                && (scope.topic_grades[0]..=scope.topic_grades[1]).contains(&topic.grade)
                && edition.grade_range == Some(scope.grades)
                && edition.grade.is_none()
                && edition.band.as_deref() == Some(scope.band)
                && edition.volume == scope.volume
                && edition.unit.as_deref() == Some(scope.unit)
                && edition.reference == row.reference
                && topics.insert(&topic.id),
            "语文条款 {section} 的练习入口不符 {}",
            topic.id
        );
        let ids = &edition.diagnostic_questions;
        ensure!(
            ids.len() == 2
                && ids.iter().zip([false, true]).all(|(id, transfer)| {
                    graph.questions.get(id).is_some_and(|question| {
                        question.topic == topic.id
                            && question.transfer == transfer
                            && !question.preview
                    }) && questions.insert(id)
                }),
            "语文条款 {section} 的入口需配对基础题和迁移题 {}",
            topic.id
        );
    }
    // Individually reviewed questions have no page placement. Require a
    // matching standards source, and never count them as textbook pairs.
    for id in &row.reviewed_questions {
        let question = graph.questions.get(id).context("缺少单独复核的语文题")?;
        let topic = &graph.topics[&question.topic];
        ensure!(
            !question.preview
                && topic.subject == "语文"
                && topic.band == scope.band
                && scope.sources.contains(&topic.source.as_str())
                && (scope.topic_grades[0]..=scope.topic_grades[1]).contains(&topic.grade)
                && topic
                    .editions
                    .iter()
                    .all(|ed| !ed.diagnostic_questions.contains(id))
                && questions.insert(id),
            "语文条款 {section} 的单独复核题不符 {id}"
        );
        topics.insert(&topic.id);
    }
    // Keep the original standards placements mandatory. Additional pairs
    // come from one textbook page and cannot replace a standards placement.
    for pair in &row.textbook_pairs {
        let basic = graph.questions.get(&pair[0]).context("缺少教材基础题")?;
        let topic = &graph.topics[&basic.topic];
        ensure!(
            !row.preparation_only
                && topic.subject == "语文"
                && topic.band == scope.band
                && (scope.topic_grades[0]..=scope.topic_grades[1]).contains(&topic.grade)
                && topics.insert(&topic.id)
                && topic.editions.iter().any(|edition| {
                    edition.diagnostic_questions == *pair
                        && edition
                            .reference
                            .as_deref()
                            .is_some_and(|url| url.starts_with("https://"))
                        && edition.location.contains('页')
                        && (edition.grade == Some(topic.grade)
                            || edition
                                .grade_range
                                .is_some_and(|[lo, hi]| (lo..=hi).contains(&topic.grade)))
                })
                && pair.iter().zip([false, true]).all(|(id, transfer)| {
                    graph.questions.get(id).is_some_and(|q| {
                        q.topic == topic.id && q.transfer == transfer && !q.preview
                    }) && questions.insert(id)
                }),
            "语文条款 {section} 的教材配套题不符 {}",
            topic.id
        );
    }
    ensure!(
        row.topics
            .as_ref()
            .is_some_and(|declared| declared.iter().eq(topics))
            && questions.len() == row.questions.len()
            && questions == row.questions.iter().collect(),
        "语文条款 {section} 的题证与练习入口不符"
    );
    Ok(())
}

fn check_chinese_stage_objectives(graph: &Catalog, requirements: &[Requirement]) -> Result<()> {
    let stages = [
        (
            1,
            "第一学段",
            [1, 2],
            "小学",
            9,
            [
                ("识字与写字", &[(7, 7), (7, 7), (7, 7), (7, 7)][..]),
                ("阅读与鉴赏", &[(7, 8), (8, 8), (8, 8), (8, 8), (8, 8)]),
                ("表达与交流", &[(8, 8), (8, 8), (8, 8), (8, 8)]),
                ("梳理与探究", &[(8, 8), (8, 9), (9, 9)]),
            ],
        ),
        (
            2,
            "第二学段",
            [3, 4],
            "小学",
            11,
            [
                ("识字与写字", &[(9, 9), (9, 9), (9, 9)]),
                (
                    "阅读与鉴赏",
                    &[(9, 9), (9, 10), (10, 10), (10, 10), (10, 10), (10, 10)],
                ),
                (
                    "表达与交流",
                    &[(10, 10), (10, 10), (10, 10), (10, 10), (11, 11)],
                ),
                ("梳理与探究", &[(11, 11), (11, 11), (11, 11)]),
            ],
        ),
        (
            3,
            "第三学段",
            [5, 6],
            "小学",
            13,
            [
                ("识字与写字", &[(11, 11), (11, 11)]),
                ("阅读与鉴赏", &[(12, 12); 7]),
                (
                    "表达与交流",
                    &[(12, 12), (12, 13), (13, 13), (13, 13), (13, 13)],
                ),
                ("梳理与探究", &[(13, 13); 4]),
            ],
        ),
        (
            4,
            "第四学段",
            [7, 9],
            "初中",
            17,
            [
                ("识字与写字", &[(14, 14), (14, 14)]),
                (
                    "阅读与鉴赏",
                    &[
                        (14, 14),
                        (14, 14),
                        (14, 14),
                        (14, 14),
                        (14, 15),
                        (15, 15),
                        (15, 15),
                        (15, 15),
                        (15, 15),
                    ],
                ),
                (
                    "表达与交流",
                    &[
                        (15, 15),
                        (15, 15),
                        (15, 15),
                        (15, 15),
                        (16, 16),
                        (16, 16),
                        (16, 16),
                    ],
                ),
                ("梳理与探究", &[(16, 16), (16, 16), (16, 16), (16, 17)]),
            ],
        ),
    ];
    let mut placements = chinese_practice_placements(graph, CHINESE_STAGE_EDITION)?;
    let mut sections = BTreeMap::new();
    for row in requirements.iter().filter(|row| row.stage.is_some()) {
        ensure!(
            sections.insert(row.section.as_str(), row).is_none(),
            "义教语文条款重复 {}",
            row.section
        );
    }
    for (stage, volume, grades, band, culture_page, domains) in stages {
        let stage_index = usize::from(stage) - 1;
        let tasks = CHINESE_TASK_GROUPS
            .iter()
            .map(|group| (group.name, group.learning[stage_index]));
        let objectives = domains.into_iter().chain(tasks).flat_map(|(unit, pages)| {
            pages
                .iter()
                .enumerate()
                .map(move |(index, &(first, last))| {
                    (format!("{unit}第{}项", index + 1), unit, first, last)
                })
        });
        let quality = CHINESE_QUALITY_PAGES[stage_index]
            .into_iter()
            .enumerate()
            .map(|(index, (first, last))| {
                (
                    format!("学业质量第{}段", index + 1),
                    "学业质量",
                    first,
                    last,
                )
            });
        let culture = "文化内容实施";
        for (heading, unit, first, last) in objectives.chain(quality).chain(std::iter::once((
            culture.to_owned(),
            culture,
            culture_page,
            culture_page,
        ))) {
            let section = format!("{volume} · {heading}");
            let row = sections
                .remove(section.as_str())
                .with_context(|| format!("缺少义教语文条款 {section}"))?;
            let reference = format!("{CHINESE_STAGE_SCAN}#page={}", first + 3);
            ensure!(
                row.stage == Some(stage)
                    && row.reference.as_deref() == Some(reference.as_str())
                    && row
                        .printed_pages
                        .as_deref()
                        .is_some_and(|pages| { pages.iter().copied().eq(first..=last) }),
                "义教语文条款 {section} 的学段或原件页码不符"
            );
            let evidence = if row.preparation_only {
                "准备练习"
            } else {
                "在线诊断"
            };
            ensure!(
                (unit != culture || row.preparation_only)
                    && row
                        .observation
                        .as_deref()
                        .is_some_and(|text| !text.trim().is_empty()),
                "义教语文条款 {section} 除{evidence}外还需课堂观察记录"
            );
            let scoped = placements
                .remove(section.as_str())
                .with_context(|| format!("义教语文条款 {section} 缺少练习入口"))?;
            check_chinese_practice_evidence(
                graph,
                row,
                &scoped,
                ChinesePracticeScope {
                    volume,
                    unit,
                    grades,
                    topic_grades: grades,
                    band,
                    sources: &["zh-comp-2025", "moe-chinese-2022", "primary-chinese"],
                },
            )?;
        }
    }
    ensure!(
        sections.is_empty() && placements.is_empty(),
        "存在未对照的义教语文学段条款或入口 {:?} {:?}",
        sections.keys().collect::<Vec<_>>(),
        placements.keys().collect::<Vec<_>>()
    );
    Ok(())
}

const CHINESE_SENIOR_EDITION: &str = "普通高中语文课程标准（2025年修订）";
const CHINESE_SENIOR_SCAN: &str = concat!(
    "https://www.scmlzx.cn/upload/uploadfile/2025/1110/",
    "%EF%BC%882%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E8%AF%AD%E6%96%8",
    "7%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%E6%97%A5%E5%B8%B8%E4%BF%AE%E8%AE%A",
    "2%E7%89%88%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2",
    "%EF%BC%89.pdf",
);
const CHINESE_SENIOR_SKILLS: [&str; 4] = [
    "语言建构与运用",
    "思维发展与提升",
    "审美鉴赏与创造",
    "文化传承与理解",
];
const CHINESE_SENIOR_QUALITY: [(&str, [PrintedPageSpan; 4]); 3] = [
    ("学业质量水平一", [(39, 39), (39, 40), (40, 40), (40, 40)]),
    ("学业质量水平二", [(40, 40), (40, 40), (41, 41), (41, 41)]),
    ("学业质量水平三", [(41, 41), (41, 41), (42, 42), (42, 42)]),
];
const CHINESE_SENIOR_LEARNING: [(&str, &[PrintedPageSpan]); 2] = [
    (
        "必修课程",
        &[(35, 35), (35, 36), (36, 36), (36, 36), (36, 36), (37, 37)],
    ),
    (
        "选择性必修和选修课程",
        &[(37, 37), (37, 37), (37, 38), (38, 38)],
    ),
];
const CHINESE_SENIOR_TASKS: [(&str, &[PrintedPageSpan]); 18] = [
    (
        "整本书阅读与研讨",
        &[(13, 13), (13, 14), (14, 14), (14, 14), (14, 14)],
    ),
    ("当代文化参与", &[(15, 15), (15, 15), (15, 16)]),
    (
        "跨媒介阅读与交流",
        &[(17, 17), (17, 17), (17, 17), (17, 17)],
    ),
    (
        "语言积累、梳理与探究",
        &[(18, 18), (18, 18), (18, 18), (18, 18), (18, 18)],
    ),
    ("文学阅读与写作", &[(20, 20), (20, 20), (20, 20), (20, 20)]),
    ("思辨性阅读与表达", &[(21, 21), (21, 21), (21, 21)]),
    ("实用性阅读与交流", &[(22, 22), (22, 22), (22, 22)]),
    (
        "中华传统文化经典研习",
        &[(23, 23), (23, 23), (23, 23), (23, 24), (24, 24)],
    ),
    ("中国革命传统作品研习", &[(25, 25), (25, 25), (25, 25)]),
    (
        "中国现当代作家作品研习",
        &[(26, 26), (26, 26), (26, 26), (26, 26)],
    ),
    ("外国作家作品研习", &[(27, 27), (27, 27), (27, 27)]),
    ("科学与文化论著研习", &[(28, 28), (28, 28)]),
    ("汉字汉语专题研讨", &[(29, 29), (29, 29), (29, 29)]),
    ("中华传统文化专题研讨", &[(30, 30), (30, 30), (30, 30)]),
    ("中国革命传统作品专题研讨", &[(31, 31), (31, 31), (31, 31)]),
    (
        "中国现当代作家作品专题研讨",
        &[(32, 32), (32, 32), (33, 33)],
    ),
    ("跨文化专题研讨", &[(33, 33), (33, 33), (33, 33)]),
    ("学术论著专题研讨", &[(34, 34), (34, 34), (34, 34)]),
];

const CHINESE_SENIOR_TEACHING: [&[PrintedPageSpan]; 18] = [
    &[(14, 14), (14, 15), (15, 15), (15, 15)],
    &[(16, 16); 3],
    &[(17, 17); 4],
    &[(19, 19); 6],
    &[(20, 20), (20, 20), (20, 21)],
    &[(21, 22), (22, 22)],
    &[(23, 23); 4],
    &[(24, 24); 5],
    &[(25, 25), (25, 25), (25, 26)],
    &[(26, 26), (27, 27), (27, 27)],
    &[(27, 27), (28, 28), (28, 28)],
    &[(28, 28), (28, 28), (29, 29)],
    &[(29, 29), (29, 30), (30, 30)],
    &[(30, 30), (30, 31), (31, 31)],
    &[(32, 32); 3],
    &[(33, 33); 3],
    &[(34, 34); 3],
    &[(35, 35); 3],
];
const CHINESE_SENIOR_RECITATION: &str = "古诗文背诵推荐篇目";
pub const CHINESE_SENIOR_REFERENCES: &str =
    include_str!("../content/standards/chinese-senior-references.json");
pub const CHINESE_SENIOR_PEP_REQUIRED_UPPER: &str =
    include_str!("../content/textbooks/chinese-senior-pep-required-upper.json");
pub const CHINESE_SENIOR_PEP_REQUIRED_LOWER: &str =
    include_str!("../content/textbooks/chinese-senior-pep-required-lower.json");
pub const CHINESE_SENIOR_PEP_SELECTIVE_UPPER: &str =
    include_str!("../content/textbooks/chinese-senior-pep-selective-upper.json");
pub const CHINESE_SENIOR_PEP_SELECTIVE_MIDDLE: &str =
    include_str!("../content/textbooks/chinese-senior-pep-selective-middle.json");
pub const CHINESE_SENIOR_PEP_SELECTIVE_LOWER: &str =
    include_str!("../content/textbooks/chinese-senior-pep-selective-lower.json");

const CHINESE_SENIOR_PEP_EDITION: &str = "统编高中语文（2019年审定）";

struct ChineseSeniorPepVolume {
    title: &'static str,
    resource: &'static str,
    revision: &'static str,
    page_offset: u16,
    // Unit, first and last printed page, scoped entries, and reading texts.
    units: &'static [(&'static str, u16, u16, usize, usize)],
}

const CHINESE_SENIOR_REQUIRED_UPPER: ChineseSeniorPepVolume = ChineseSeniorPepVolume {
    title: "必修上册",
    resource: "b8e9a3fe-dae7-49c0-86cb-d146f883fd8e",
    revision: "1787023162466",
    page_offset: 7,
    units: &[
        ("第一单元", 1, 30, 16, 7),
        ("第二单元", 31, 56, 15, 6),
        ("第三单元", 57, 70, 17, 8),
        ("第四单元", 71, 78, 10, 0),
        ("第五单元", 79, 82, 11, 0),
        ("第六单元", 83, 104, 15, 6),
        ("第七单元", 105, 124, 15, 5),
        ("第八单元", 125, 139, 16, 0),
        ("古诗词诵读", 140, 143, 4, 4),
    ],
};

const CHINESE_SENIOR_REQUIRED_LOWER: ChineseSeniorPepVolume = ChineseSeniorPepVolume {
    title: "必修下册",
    resource: "9085151a-b698-4b28-8c00-2c4aaf0c91ad",
    revision: "1772437700766",
    page_offset: 7,
    units: &[
        ("第一单元", 1, 20, 15, 5),
        ("第二单元", 21, 44, 13, 3),
        ("第三单元", 45, 68, 13, 4),
        ("第四单元", 69, 78, 13, 0),
        ("第五单元", 79, 92, 11, 4),
        ("第六单元", 93, 136, 15, 5),
        ("第七单元", 137, 142, 15, 0),
        ("第八单元", 143, 154, 14, 4),
        ("古诗词诵读", 155, 158, 4, 4),
    ],
};

const CHINESE_SENIOR_SELECTIVE_UPPER: ChineseSeniorPepVolume = ChineseSeniorPepVolume {
    title: "选择性必修上册",
    resource: "3b7a3baf-4e1e-4380-b2cc-3bf330d00cc3",
    revision: "1787023162971",
    page_offset: 5,
    units: &[
        ("第一单元", 1, 42, 16, 6),
        ("第二单元", 43, 54, 17, 6),
        ("第三单元", 55, 92, 16, 4),
        ("第四单元", 93, 101, 19, 0),
        ("古诗词诵读", 102, 106, 4, 4),
    ],
};

const CHINESE_SENIOR_SELECTIVE_MIDDLE: ChineseSeniorPepVolume = ChineseSeniorPepVolume {
    title: "选择性必修中册",
    resource: "da694670-f25b-46a0-9c3f-a31f5a2f131a",
    revision: "1787023163753",
    page_offset: 5,
    units: &[
        ("第一单元", 1, 36, 20, 7),
        ("第二单元", 37, 80, 15, 6),
        ("第三单元", 81, 100, 16, 4),
        ("第四单元", 101, 125, 14, 5),
        ("古诗词诵读", 126, 130, 4, 4),
    ],
};

const CHINESE_SENIOR_SELECTIVE_LOWER: ChineseSeniorPepVolume = ChineseSeniorPepVolume {
    title: "选择性必修下册",
    resource: "2de54e6d-1f82-4fdc-9f26-c94dfed9c5af",
    revision: "1787023161945",
    page_offset: 5,
    units: &[
        ("第一单元", 1, 20, 24, 7),
        ("第二单元", 21, 70, 18, 7),
        ("第三单元", 71, 90, 21, 6),
        ("第四单元", 91, 114, 13, 3),
        ("古诗词诵读", 115, 118, 4, 4),
    ],
};

#[derive(Deserialize)]
struct ChineseTextbook {
    edition: String,
    volume: String,
    reader: String,
    source: String,
    lessons: Vec<ChineseTextbookLesson>,
    #[serde(default)]
    page_activities: Vec<ChinesePageActivity>,
    #[serde(default)]
    word_practice: Vec<ChineseTextbookPractice>,
    #[serde(default)]
    recognition_practice: Vec<ChineseTextbookPractice>,
    #[serde(default)]
    writing_practice: Vec<ChineseTextbookPractice>,
    #[serde(default)]
    stroke_practice: Vec<ChineseTextbookPractice>,
    #[serde(default)]
    radical_practice: Vec<ChineseTextbookPractice>,
    writing_observation: Option<String>,
}

#[derive(Deserialize)]
struct ChinesePageActivity {
    unit_theme: Option<String>,
    learning_contents: Vec<String>,
    parent_section: String,
    section: String,
    unit: String,
    printed_page: u16,
    reference: String,
    topic: String,
    questions: [String; 2],
    outcome: String,
}

#[derive(Deserialize)]
struct ChineseTextbookPractice {
    #[serde(alias = "character")]
    term: String,
    pinyin: Option<String>,
    #[serde(default)]
    review_reading: bool,
    section: String,
    printed_page: u16,
    reference: String,
    topic: String,
    questions: [String; 2],
}

#[derive(Deserialize)]
struct ChineseTextbookLesson {
    unit: String,
    kind: String,
    learning_contents: Vec<String>,
    #[serde(flatten)]
    row: Requirement,
}

pub fn chinese_senior_pep_textbooks(graph: &Catalog) -> Result<[usize; 5]> {
    Ok([
        check_chinese_senior_pep_textbook(
            graph,
            CHINESE_SENIOR_PEP_REQUIRED_UPPER,
            &CHINESE_SENIOR_REQUIRED_UPPER,
        )?,
        check_chinese_senior_pep_textbook(
            graph,
            CHINESE_SENIOR_PEP_REQUIRED_LOWER,
            &CHINESE_SENIOR_REQUIRED_LOWER,
        )?,
        check_chinese_senior_pep_textbook(
            graph,
            CHINESE_SENIOR_PEP_SELECTIVE_UPPER,
            &CHINESE_SENIOR_SELECTIVE_UPPER,
        )?,
        check_chinese_senior_pep_textbook(
            graph,
            CHINESE_SENIOR_PEP_SELECTIVE_MIDDLE,
            &CHINESE_SENIOR_SELECTIVE_MIDDLE,
        )?,
        check_chinese_senior_pep_textbook(
            graph,
            CHINESE_SENIOR_PEP_SELECTIVE_LOWER,
            &CHINESE_SENIOR_SELECTIVE_LOWER,
        )?,
    ])
}

fn check_chinese_senior_pep_textbook(
    graph: &Catalog,
    input: &str,
    volume: &ChineseSeniorPepVolume,
) -> Result<usize> {
    let book: ChineseTextbook = serde_json::from_str(input)?;
    let reader = format!(
        "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={}&catalogType=tchMaterial&subCatalog=dzjc",
        volume.resource
    );
    ensure!(
        book.edition == CHINESE_SENIOR_PEP_EDITION
            && book.volume == volume.title
            && book.reader == reader
            && book.source == "zh-senior-2025",
        "高中语文{}的教材版本、原书或课标来源不符",
        volume.title
    );
    let learning: BTreeSet<_> = senior_chinese_tasks()
        .map(|(section, ..)| section)
        .collect();
    let mut placements = chinese_practice_placements(graph, &book.edition)?;
    placements.retain(|_, entries| {
        entries.retain(|(_, edition)| edition.volume == book.volume);
        !entries.is_empty()
    });
    let mut registered = 0;
    for &(unit, first, last, expected, expected_texts) in volume.units {
        let mut pages_seen = BTreeSet::new();
        let mut count = 0;
        let mut texts = 0;
        for lesson in book.lessons.iter().filter(|lesson| lesson.unit == unit) {
            let row = &lesson.row;
            let label = &row.section;
            let pages = row
                .printed_pages
                .as_deref()
                .filter(|pages| !pages.is_empty())
                .with_context(|| format!("高中语文教材 {label} 缺印刷页"))?;
            let (start, end) = (pages[0], pages[pages.len() - 1]);
            ensure!(
                start >= first
                    && end <= last
                    && pages.iter().copied().eq(start..=end)
                    && chinese_pep_image_matches(
                        row.reference.as_deref(),
                        volume.resource,
                        volume.revision,
                        start + volume.page_offset,
                    ),
                "高中语文教材 {label} 的印刷页或原页书影不符"
            );
            let is_text = if unit == "古诗词诵读" {
                ensure!(
                    lesson.kind == "古诗词",
                    "高中语文教材 {label} 的附录类型不符"
                );
                true
            } else {
                matches!(lesson.kind.as_str(), "课文")
            };
            ensure!(
                !label.trim().is_empty()
                    && !lesson.kind.trim().is_empty()
                    && !row.outcome.trim().is_empty()
                    && row.preparation_only != is_text
                    && row
                        .observation
                        .as_deref()
                        .is_some_and(|text| !text.trim().is_empty()),
                "高中语文教材 {label} 缺分类、学习目标或观察记录"
            );
            check_chinese_reference_links(label, &lesson.learning_contents, &learning)?;
            let primary = take_chinese_lesson_placement(&mut placements, &book, row)?;
            check_chinese_practice_evidence(
                graph,
                row,
                &[primary],
                ChinesePracticeScope {
                    volume: &book.volume,
                    unit,
                    grades: [10, 12],
                    topic_grades: [10, 12],
                    band: "高中",
                    sources: &[&book.source],
                },
            )?;
            pages_seen.extend(pages.iter().copied());
            count += 1;
            texts += usize::from(is_text);
        }
        ensure!(
            count == expected && texts == expected_texts && pages_seen.into_iter().eq(first..=last),
            "高中语文教材 {unit} 的入口、课文数量或页码范围不全"
        );
        registered += count;
    }
    check_chinese_page_activities(
        graph,
        &book,
        &mut placements,
        ChinesePageScope {
            resource: volume.resource,
            revision: volume.revision,
            image_offset: volume.page_offset,
            band: "高中",
            grades: 10..=12,
        },
    )?;
    ensure!(
        registered == book.lessons.len() && placements.is_empty(),
        "高中语文{}存在未核验的练习入口",
        volume.title
    );
    Ok(registered)
}

struct ChinesePageScope<'a> {
    resource: &'a str,
    revision: &'a str,
    image_offset: u16,
    band: &'a str,
    grades: std::ops::RangeInclusive<u8>,
}

fn take_chinese_lesson_placement<'a>(
    placements: &mut ChinesePracticePlacements<'a>,
    book: &ChineseTextbook,
    row: &Requirement,
) -> Result<(&'a Topic, &'a Edition)> {
    let label = row.section.as_str();
    let entries = placements
        .remove(label)
        .with_context(|| format!("语文教材 {label} 缺独立练习入口"))?;
    let mut primary = None;
    let mut aliases = BTreeSet::new();
    for (topic, entry) in entries {
        ensure!(
            entry.reader.as_deref() == Some(book.reader.as_str()),
            "语文教材 {label} 的教材链接不符"
        );
        let activity = book.page_activities.iter().find(|activity| {
            activity.parent_section == label
                && activity.topic == topic.id
                && entry.reference.as_deref() == Some(activity.reference.as_str())
                && entry.diagnostic_questions.as_slice() == activity.questions.as_slice()
        });
        let Some(activity) = activity else {
            ensure!(
                primary.replace((topic, entry)).is_none(),
                "语文教材 {label} 有多个原课练习入口或存在未登记的页内活动"
            );
            continue;
        };
        let Some([(source_topic, source)]) =
            placements.get(activity.section.as_str()).map(Vec::as_slice)
        else {
            anyhow::bail!("教材页内活动 {} 缺少唯一原页入口", activity.section);
        };
        ensure!(
            aliases.insert(&activity.section)
                && source_topic.id == topic.id
                && source.reference == entry.reference
                && source.diagnostic_questions == entry.diagnostic_questions
                && source.reader == entry.reader
                && source.location == entry.location
                && source.unit == entry.unit
                && source.grade == entry.grade
                && source.grade_range == entry.grade_range
                && source.band == entry.band,
            "语文教材 {label} 的活动入口与原页 {} 不符",
            activity.section
        );
    }
    primary.with_context(|| format!("语文教材 {label} 缺原课题组"))
}

fn check_chinese_page_activities(
    graph: &Catalog,
    book: &ChineseTextbook,
    placements: &mut ChinesePracticePlacements<'_>,
    scope: ChinesePageScope<'_>,
) -> Result<()> {
    for activity in &book.page_activities {
        let label = &activity.section;
        let entries = placements
            .remove(label.as_str())
            .with_context(|| format!("教材页内活动 {label} 缺独立练习入口"))?;
        let [(topic, entry)] = entries.as_slice() else {
            anyhow::bail!("教材页内活动 {label} 应只对应一个知识点");
        };
        let page = activity.printed_page;
        let practice_unit = match activity.unit_theme.as_deref() {
            Some(theme) if !theme.is_empty() && theme.trim() == theme => {
                // The opening spread is titled 我上学了 in the grade-one book.
                let title = match (scope.resource, activity.unit.as_str(), page, theme) {
                    ("1c73b348-e8b6-47d6-84b0-6dbacbe28268", "入学教育", 3..=5, "· 逐页听读") => {
                        "我上学了"
                    }
                    (_, unit, _, _) => unit,
                };
                format!("{title} {theme}")
            }
            Some(_) => anyhow::bail!("教材页内活动 {label} 的单元主题无效"),
            None => activity.unit.clone(),
        };
        ensure!(
            book.lessons
                .iter()
                .any(|lesson| lesson.unit == activity.unit
                    && lesson.row.section == activity.parent_section
                    && !activity.learning_contents.is_empty()
                    && activity
                        .learning_contents
                        .iter()
                        .all(|item| lesson.learning_contents.contains(item))
                    && lesson
                        .row
                        .printed_pages
                        .as_ref()
                        .is_some_and(|pages| pages.contains(&page)))
                && page.checked_add(scope.image_offset).is_some_and(|image| {
                    chinese_pep_image_matches(
                        Some(&activity.reference),
                        scope.resource,
                        scope.revision,
                        image,
                    )
                })
                && entry.reference.as_deref() == Some(activity.reference.as_str())
                && entry.reader.as_deref() == Some(book.reader.as_str())
                && entry.unit.as_deref() == Some(practice_unit.as_str())
                && entry.band.as_deref() == Some(scope.band)
                && (entry
                    .grade
                    .is_some_and(|grade| scope.grades.contains(&grade))
                    || entry.grade_range.is_some_and(|[first, last]| {
                        first <= last
                            && scope.grades.contains(&first)
                            && scope.grades.contains(&last)
                    }))
                && topic.subject == "语文"
                && topic.id == activity.topic
                && !activity.outcome.trim().is_empty()
                && entry.diagnostic_questions == activity.questions
                && activity
                    .questions
                    .iter()
                    .zip([false, true])
                    .all(|(id, transfer)| {
                        graph.questions.get(id).is_some_and(|q| {
                            q.topic == topic.id && !q.preview && q.transfer == transfer
                        })
                    }),
            "教材页内活动 {label} 的栏目、印刷页或诊断题与原页入口不符"
        );
    }
    Ok(())
}

fn chinese_pep_image_matches(
    reference: Option<&str>,
    resource: &str,
    revision: &str,
    image_page: u16,
) -> bool {
    let Some(url) = reference.and_then(|url| url.parse::<axum::http::Uri>().ok()) else {
        return false;
    };
    url.scheme_str() == Some("https")
        && matches!(
            url.authority().map(|host| host.as_str()),
            Some("r1-ndr.ykt.cbern.com.cn" | "r2-ndr.ykt.cbern.com.cn" | "r3-ndr.ykt.cbern.com.cn")
        )
        && url.query().is_none()
        && url.path()
            == format!(
                "/edu_product/esp/assets/{resource}.t/zh-CN/{revision}/transcode/image/{image_page}.jpg"
            )
}

pub const ENGLISH_PRIMARY_PEP_GRADE6_LOWER_2013: &str =
    include_str!("../content/textbooks/english-primary-pep-grade6-lower-2013.json");

pub const ENGLISH_PRIMARY_PEP_GRADE6_LOWER_PROJECT: &str =
    include_str!("../content/textbooks/english-primary-pep-grade6-lower-project.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE4_LOWER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade4-lower.json");
pub const ENGLISH_PRIMARY_YILIN_GRADE5_UPPER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade5-upper.json");
pub const ENGLISH_PRIMARY_YILIN_GRADE5_LOWER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade5-lower.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE6_UPPER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade6-upper.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE6_LOWER_2013: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade6-lower-2013.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE4_UPPER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade4-upper.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE3_UPPER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade3-upper.json");

pub const ENGLISH_PRIMARY_YILIN_GRADE3_LOWER: &str =
    include_str!("../content/textbooks/english-primary-yilin-grade3-lower.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE3_UPPER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade3-upper.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE3_LOWER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade3-lower.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE4_UPPER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade4-upper.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE4_LOWER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade4-lower.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade6-upper.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER_LEXICON: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade6-upper-lexicon.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade5-upper.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER_LEXICON: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade5-upper-lexicon.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade5-lower.json");

pub const ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER_APPENDICES: &str =
    include_str!("../content/textbooks/english-primary-fltrp-grade5-lower-appendices.json");

pub const ENGLISH_PRIMARY_JIJIAO_GRADE3_LOWER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade3-lower.json");
pub const ENGLISH_PRIMARY_JIJIAO_GRADE3_UPPER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade3-upper.json");
pub const ENGLISH_PRIMARY_JIJIAO_GRADE4_UPPER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade4-upper.json");
pub const ENGLISH_PRIMARY_JIJIAO_GRADE4_LOWER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade4-lower.json");
pub const ENGLISH_PRIMARY_JIJIAO_GRADE5_UPPER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade5-upper.json");

pub const ENGLISH_PRIMARY_JIJIAO_GRADE6_UPPER: &str =
    include_str!("../content/textbooks/english-primary-jijiao-grade6-upper.json");

pub const ENGLISH_JUNIOR_JIJIAO_GRADE7_UPPER: &str =
    include_str!("../content/textbooks/english-junior-jijiao-grade7-upper.json");

pub const ENGLISH_JUNIOR_JIJIAO_GRADE7_LOWER: &str =
    include_str!("../content/textbooks/english-junior-jijiao-grade7-lower.json");

pub const ENGLISH_JUNIOR_JIJIAO_GRADE8_UPPER: &str =
    include_str!("../content/textbooks/english-junior-jijiao-grade8-upper.json");

pub const ENGLISH_JUNIOR_JIJIAO_GRADE8_LOWER: &str =
    include_str!("../content/textbooks/english-junior-jijiao-grade8-lower.json");

pub const ENGLISH_JUNIOR_JIJIAO_GRADE9_UPPER: &str =
    include_str!("../content/textbooks/english-junior-jijiao-grade9-upper.json");

const PEP_GRADE6_LOWER_2013_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=1417c7bc-52d9-4c4d-92fd-796a92a6d275&catalogType=tchMaterial&subCatalog=dzjc";

pub const ENGLISH_JUNIOR_YILIN_GRADE9_LOWER_2013: &str =
    include_str!("../content/textbooks/english-junior-yilin-grade9-lower-2013.json");

const YILIN_GRADE9_LOWER_2013_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=92286669-0bc5-423e-844c-06c4eddffd2e&catalogType=tchMaterial&subCatalog=dzjc";

pub const ENGLISH_JUNIOR_SHANGHAI_GRADE9_LOWER_2013: &str =
    include_str!("../content/textbooks/english-junior-shanghai-54-grade9-lower-2013.json");

const SHANGHAI_GRADE9_LOWER_2013: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "沪教版五四学制英语九下（2013年审定）",
    edition: "沪教版初中英语（五四学制·2013年审定）",
    title: "九年级下册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: SHANGHAI_GRADE_9_LOWER_2013_ASSET,
    image_offset: 10,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c&catalogType=tchMaterial&subCatalog=dzjc",
    units: &[
        ("Unit 1 Great explorations", (1, 16, 11)),
        ("Unit 2 Culture shock", (17, 32, 11)),
        ("Unit 3 The environment", (33, 48, 10)),
        ("Unit 4 Natural disasters", (49, 64, 11)),
        ("Unit 5 Sport", (65, 80, 12)),
        ("Unit 6 Caring for your health", (81, 96, 11)),
        ("附录词汇", (97, 100, 189)),
        ("附录 A–Z", (101, 104, 189)),
        ("附录专名和文化", (105, 105, 32)),
        ("附录语法术语", (106, 106, 4)),
        ("附录动词复习", (107, 108, 8)),
        ("附录不规则动词", (107, 108, 89)),
        ("附录初中总词表", (109, 129, 1377)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (97, 48),
        (98, 59),
        (99, 53),
        (100, 29),
        (101, 49),
        (102, 49),
        (103, 50),
        (104, 41),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: &[],
};

pub const ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_APPENDICES: &str =
    include_str!("../content/textbooks/english-junior-yilin-grade9-upper-appendices.json");

pub const ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_WORKBOOK: &str =
    include_str!("../content/textbooks/english-junior-yilin-grade9-upper-workbook.json");

pub const ENGLISH_JUNIOR_PEP_GRADE8_UPPER_LEXICON: &str =
    include_str!("../content/textbooks/english-junior-pep-grade8-upper-lexicon.json");
pub const ENGLISH_JUNIOR_PEP_GRADE8_LOWER_LEXICON: &str =
    include_str!("../content/textbooks/english-junior-pep-grade8-lower-lexicon.json");

pub const ENGLISH_JUNIOR_PEP_GRADE8_UPPER_APPENDICES: &str =
    include_str!("../content/textbooks/english-junior-pep-grade8-upper-appendices.json");
pub const ENGLISH_JUNIOR_PEP_GRADE8_LOWER_APPENDICES: &str =
    include_str!("../content/textbooks/english-junior-pep-grade8-lower-appendices.json");

pub const ENGLISH_JUNIOR_PEP_GRADE9_UPPER_APPENDICES: &str =
    include_str!("../content/textbooks/english-junior-pep-grade9-upper-appendices.json");

pub const ENGLISH_JUNIOR_LUJIAO_GRADE8_UPPER: &str =
    include_str!("../content/textbooks/english-junior-lujiao-54-grade8-upper.json");

pub const ENGLISH_JUNIOR_LUJIAO_GRADE9: &str =
    include_str!("../content/textbooks/english-junior-lujiao-54-grade9.json");

pub const ENGLISH_SENIOR_FLTRP_REQUIRED1: &str =
    include_str!("../content/textbooks/english-senior-fltrp-required1.json");

pub const ENGLISH_SENIOR_FLTRP_REQUIRED2: &str =
    include_str!("../content/textbooks/english-senior-fltrp-required2.json");

pub const ENGLISH_SENIOR_FLTRP_REQUIRED3: &str =
    include_str!("../content/textbooks/english-senior-fltrp-required3.json");

pub const ENGLISH_SENIOR_FLTRP_SELECTIVE1: &str =
    include_str!("../content/textbooks/english-senior-fltrp-selective1.json");

pub const ENGLISH_SENIOR_FLTRP_SELECTIVE2: &str =
    include_str!("../content/textbooks/english-senior-fltrp-selective2.json");
pub const ENGLISH_SENIOR_FLTRP_SELECTIVE3: &str =
    include_str!("../content/textbooks/english-senior-fltrp-selective3.json");
pub const ENGLISH_SENIOR_FLTRP_SELECTIVE4: &str =
    include_str!("../content/textbooks/english-senior-fltrp-selective4.json");

const YILIN_GRADE9_UPPER_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=01b3ebf7-5e9a-471e-a5fe-beb76deb5207&catalogType=tchMaterial&subCatalog=tchMaterial";

const PEP_GRADE9_UPPER_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?catalogType=tchMaterial&contentId=7055a895-2dbd-8b3d-4988-6c357fe5dae1&contentType=assets_document&subCatalog=dzjc";

const LUJIAO_GRADE8_UPPER_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=68bbb81e-75e7-4fb4-a266-07607fc9a6a6&catalogType=tchMaterial&subCatalog=tchMaterial";

const LUJIAO_GRADE9_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=830ebaf5-86d4-417d-b4f0-c17e757d733d&catalogType=tchMaterial&subCatalog=tchMaterial";

const FLTRP_SENIOR_REQUIRED1_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=d33e4538-ed9b-413f-813d-63929d3135d6&catalogType=tchMaterial&subCatalog=dzjc";

const FLTRP_SENIOR_REQUIRED2_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=4c0aa9c6-dac6-4907-af0a-576dba1074d4&catalogType=tchMaterial&subCatalog=dzjc";

const FLTRP_SENIOR_REQUIRED3_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=889eca45-d327-4e23-9b7d-81ab9ec5eb5d&catalogType=tchMaterial&subCatalog=dzjc";

const FLTRP_SENIOR_SELECTIVE1_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=c3d289ec-97ba-40f4-b068-1bd6a2405b11&catalogType=tchMaterial&subCatalog=dzjc";

const FLTRP_SENIOR_SELECTIVE2_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=e1d9499b-2d8e-49c0-986a-8434ec95c8b7&catalogType=tchMaterial&subCatalog=dzjc";
const FLTRP_SENIOR_SELECTIVE3_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=3833818d-30c5-4e08-a9b3-2da808a9e6d3&catalogType=tchMaterial&subCatalog=dzjc";
const FLTRP_SENIOR_SELECTIVE4_READER: &str = "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=ec94b647-8ff5-427f-a1a1-8e8bae07013f&catalogType=tchMaterial&subCatalog=dzjc";

struct EnglishTextbookVolume {
    label: &'static str,
    edition: &'static str,
    title: &'static str,
    band: &'static str,
    grade: u8,
    source: &'static str,
    asset: &'static str,
    image_offset: u16,
    reader: &'static str,
    units: &'static [(&'static str, (u16, u16, usize))],
    indexed_units_only: bool,
    wordlist_pages: &'static [(u16, usize)],
    wordlist_name_pages: &'static [u16],
    alphabetical_only: &'static [&'static str],
}

const YILIN_PRIMARY_GRADE3_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学三下",
    edition: "译林版小学英语（2024年审定）",
    title: "三年级下册",
    band: "小学",
    grade: 3,
    source: "en-comp-2025",
    asset: "c1a23e1e-a239-1533-bf2f-18332a4f7355.t/zh-CN/1772168805165",
    image_offset: 1,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=c1a23e1e-a239-1533-bf2f-18332a4f7355&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 School things", (8, 15, 9)),
        ("Unit 2 Clean our classroom", (16, 23, 8)),
        ("Unit 3 School rules", (24, 31, 10)),
        ("Unit 4 Have fun after class", (32, 39, 10)),
        ("Project 1 A good student", (40, 41, 2)),
        ("Unit 5 Fruit", (42, 49, 14)),
        ("Unit 6 On the farm", (50, 57, 11)),
        ("Unit 7 Animals", (58, 65, 11)),
        ("Unit 8 Colours", (66, 73, 10)),
        ("Project 2 My nature park", (74, 75, 2)),
        ("Learning tips", (76, 77, 9)),
        ("附录词汇", (78, 80, 132)),
        ("附录 A–Z", (80, 82, 132)),
        ("附录专名", (82, 82, 3)),
        ("Project 1 规则模板", (83, 83, 1)),
        ("Project 2 公园模板", (85, 85, 1)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[(78, 51), (79, 68), (80, 50), (81, 59), (82, 39)],
    wordlist_name_pages: &[82],
    alphabetical_only: &[],
};

const YILIN_PRIMARY_GRADE3_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学三上",
    title: "三年级上册",
    asset: "8a798994-386e-8659-37a2-7aa4273da7a8.t/zh-CN/1787711148865",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=8a798994-386e-8659-37a2-7aa4273da7a8&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Hello!", (8, 15, 12)),
        ("Unit 2 What’s your name?", (16, 23, 11)),
        ("Unit 3 Are you Su Hai?", (24, 31, 12)),
        ("Unit 4 This is my friend", (32, 39, 11)),
        ("Project 1 Making friends", (40, 41, 2)),
        ("Unit 5 She’s my mother", (42, 49, 11)),
        ("Unit 6 Is he your grandpa?", (50, 57, 11)),
        ("Unit 7 Happy Birthday!", (58, 65, 11)),
        ("Unit 8 I can do this for you", (66, 73, 11)),
        ("Project 2 My family poster", (74, 75, 2)),
        ("Learning tips", (76, 77, 8)),
        ("附录词汇", (78, 80, 123)),
        ("附录 A–Z", (80, 82, 123)),
        ("附录专名", (82, 82, 11)),
        ("字母表", (83, 83, 26)),
        ("字母歌", (84, 84, 1)),
        ("Project 1 名牌模板", (85, 85, 1)),
        ("Project 2 家庭海报模板", (87, 87, 1)),
    ],
    wordlist_pages: &[(78, 52), (79, 65), (80, 45), (81, 52), (82, 43)],
    ..YILIN_PRIMARY_GRADE3_LOWER
};

const YILIN_PRIMARY_GRADE4_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学四上",
    title: "四年级上册",
    grade: 4,
    asset: "abc37910-8c35-7192-6a85-f17dbb13abd5.t/zh-CN/1787711148887",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=abc37910-8c35-7192-6a85-f17dbb13abd5&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Our school subjects", (8, 15, 8)),
        ("Unit 2 My day", (16, 23, 9)),
        ("Unit 3 My week", (24, 31, 8)),
        ("Unit 4 I like sport", (32, 39, 8)),
        ("Project 1 My weekly plan", (40, 41, 2)),
        ("Unit 5 Different toys, same fun", (42, 49, 8)),
        ("Unit 6 Weather", (50, 57, 12)),
        ("Unit 7 Seasons", (58, 65, 10)),
        ("Unit 8 What we wear", (66, 73, 10)),
        ("Project 2 A puppet show", (74, 75, 2)),
        ("Learning tips", (76, 77, 8)),
        ("附录词汇", (78, 80, 158)),
        ("附录 A–Z", (80, 82, 158)),
        ("附录专名", (82, 82, 9)),
        ("Project 1 周计划模板", (83, 83, 1)),
        ("Project 2 木偶模板", (85, 85, 1)),
    ],
    wordlist_pages: &[(78, 65), (79, 76), (80, 63), (81, 65), (82, 56)],
    ..YILIN_PRIMARY_GRADE3_UPPER
};

const YILIN_PRIMARY_GRADE4_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学四下",
    title: "四年级下册",
    asset: "a4fb0c8b-ebd6-4db9-bca0-705fca8126e4.t/zh-CN/1772437815342",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=a4fb0c8b-ebd6-4db9-bca0-705fca8126e4&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 We’re friends", (8, 15, 8)),
        ("Unit 2 Helping others at school", (16, 23, 9)),
        ("Unit 3 Road safety", (24, 31, 8)),
        ("Unit 4 Caring about others", (32, 39, 8)),
        ("Project 1 My school model", (40, 41, 2)),
        ("Unit 5 Eating out", (42, 49, 8)),
        ("Unit 6 Jobs", (50, 57, 8)),
        ("Unit 7 Doing chores at home", (58, 65, 8)),
        ("Unit 8 In the kitchen", (66, 73, 8)),
        ("Project 2 A good helper", (74, 75, 2)),
        ("Learning tips", (76, 77, 8)),
        ("附录词汇", (78, 80, 132)),
        ("附录 A–Z", (80, 82, 132)),
        ("附录专名", (82, 82, 6)),
        ("Project 1 学校模型模板", (83, 83, 1)),
        ("Project 2 家务与菜品模板", (85, 85, 1)),
    ],
    wordlist_pages: &[(78, 57), (79, 66), (80, 47), (81, 52), (82, 48)],
    ..YILIN_PRIMARY_GRADE4_UPPER
};

const YILIN_PRIMARY_GRADE5_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学五上",
    title: "五年级上册",
    grade: 5,
    asset: "06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=06631d69-0865-4694-baf9-dccf22bff2fd&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Good habits", (8, 19, 17)),
        ("Unit 2 I feel good", (20, 31, 16)),
        ("Unit 3 Hobbies", (32, 43, 16)),
        ("Unit 4 Safety first", (44, 55, 16)),
        ("Project 1 A happy life poster", (56, 57, 4)),
        ("Unit 5 At weekends", (58, 69, 17)),
        ("Unit 6 Getting along with others", (70, 81, 15)),
        ("Unit 7 Shopping smart", (82, 93, 16)),
        ("Unit 8 We love festivals!", (94, 105, 16)),
        ("Project 2 An invitation card", (106, 107, 4)),
        ("Learning tips", (108, 109, 8)),
        ("附录词汇", (110, 112, 164)),
        ("附录 A–Z", (113, 116, 164)),
        ("附录专名", (116, 116, 13)),
    ],
    wordlist_pages: &[
        (110, 48),
        (111, 55),
        (112, 61),
        (113, 39),
        (114, 46),
        (115, 57),
        (116, 35),
    ],
    wordlist_name_pages: &[116],
    ..YILIN_PRIMARY_GRADE4_LOWER
};

const YILIN_PRIMARY_GRADE5_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学五下（2013年审定）",
    edition: "译林版小学英语（三年级起点，2014年第二版）",
    title: "五年级下册",
    asset: "d3324da8-fe96-4a0d-9259-e60794e27491.t/zh-CN/1772437816145",
    image_offset: 3,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=d3324da8-fe96-4a0d-9259-e60794e27491&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Cinderella", (6, 15, 11)),
        ("Unit 2 How do you come to school?", (16, 25, 11)),
        ("Unit 3 Asking the way", (26, 35, 11)),
        ("Unit 4 Seeing the doctor", (36, 45, 11)),
        ("Project 1 Around our city", (46, 47, 4)),
        ("Unit 5 Helping our parents", (48, 57, 11)),
        ("Unit 6 In the kitchen", (58, 67, 12)),
        ("Unit 7 Chinese festivals", (68, 77, 11)),
        ("Unit 8 Birthdays", (78, 87, 14)),
        ("Project 2 My important days", (88, 89, 4)),
        ("Learning tips", (90, 91, 8)),
        ("附录词汇", (92, 94, 153)),
        ("附录 A–Z", (95, 98, 153)),
        ("Project 1 地图模板", (99, 99, 1)),
        ("Project 2 重要日子模板", (101, 101, 1)),
    ],
    wordlist_pages: &[
        (92, 47),
        (93, 51),
        (94, 55),
        (95, 37),
        (96, 39),
        (97, 38),
        (98, 39),
    ],
    wordlist_name_pages: &[],
    ..YILIN_PRIMARY_GRADE5_UPPER
};

const YILIN_PRIMARY_GRADE6_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学六上",
    title: "六年级上册",
    grade: 6,
    asset: "32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=32d2e60a-be5a-4c1c-92d6-8b99e00f6db3&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Try your best", (8, 19, 17)),
        ("Unit 2 Honesty", (20, 31, 17)),
        ("Unit 3 Great people", (32, 43, 17)),
        ("Unit 4 Getting together", (44, 55, 18)),
        ("Project 1 A better me", (56, 57, 4)),
        ("Unit 5 Keeping our city clean", (58, 69, 17)),
        ("Unit 6 Going green", (70, 81, 17)),
        ("Unit 7 Old things, new life", (82, 93, 17)),
        ("Unit 8 Then and now", (94, 105, 17)),
        ("Project 2 A better home", (106, 107, 4)),
        ("Learning tips", (108, 109, 8)),
        ("附录词汇", (110, 112, 158)),
        ("附录 A–Z", (113, 116, 158)),
        ("附录专名", (116, 116, 14)),
    ],
    wordlist_pages: &[
        (110, 49),
        (111, 55),
        (112, 54),
        (113, 44),
        (114, 44),
        (115, 48),
        (116, 36),
    ],
    wordlist_name_pages: &[116],
    ..YILIN_PRIMARY_GRADE5_UPPER
};

const YILIN_PRIMARY_GRADE6_LOWER_2013: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林版小学六下（2013年审定）",
    title: "六年级下册",
    grade: 6,
    asset: "2b63b996-3f8c-439a-bb0c-3f127c9507af.t/zh-CN/1772437816996",
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=2b63b996-3f8c-439a-bb0c-3f127c9507af&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 The lion and the mouse", (6, 15, 12)),
        ("Unit 2 Good habits", (16, 25, 12)),
        ("Unit 3 A healthy diet", (26, 35, 12)),
        ("Unit 4 Road safety", (36, 45, 12)),
        ("Project 1 Being a good student", (46, 47, 3)),
        ("Unit 5 A party", (48, 57, 12)),
        ("Unit 6 An interesting country", (58, 67, 14)),
        ("Unit 7 Summer holiday plans", (68, 77, 12)),
        ("Unit 8 Our dreams", (78, 87, 12)),
        ("Project 2 A travel book", (88, 89, 3)),
        ("Learning tips", (90, 91, 8)),
        ("附录词汇", (92, 94, 118)),
        ("附录 A–Z", (95, 98, 118)),
        ("Project 1 海报模板", (99, 99, 1)),
        ("Project 2 旅行册模板", (101, 101, 1)),
    ],
    wordlist_pages: &[
        (92, 42),
        (93, 45),
        (94, 31),
        (95, 32),
        (96, 33),
        (97, 38),
        (98, 15),
    ],
    ..YILIN_PRIMARY_GRADE5_LOWER
};

const FLTRP_PRIMARY_GRADE5_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学五下",
    edition: FLTRP_PRIMARY_EDITION,
    title: "五年级下册",
    band: "小学",
    grade: 5,
    source: "en-comp-2025",
    asset: FLTRP_GRADE_5_LOWER_ASSET,
    image_offset: 5,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=2e4a649a-af6f-0905-9693-5c5c93548622&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Growing up", (2, 13, 12)),
        ("Unit 2 You can make a difference", (14, 25, 13)),
        ("Unit 3 We love reading", (26, 37, 12)),
        ("Unit 4 Back in time", (38, 49, 12)),
        ("Unit 5 Work it out", (50, 61, 13)),
        ("Unit 6 Then and now", (62, 73, 12)),
        ("More activities", (76, 87, 12)),
        ("Plays", (88, 93, 6)),
    ],
    indexed_units_only: true,
    wordlist_pages: &[],
    wordlist_name_pages: &[],
    alphabetical_only: &[],
};

const FLTRP_PRIMARY_GRADE5_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学五上",
    title: "五年级上册",
    asset: FLTRP_GRADE_5_UPPER_ASSET,
    image_offset: 6,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=77c1748b-51a5-ba5d-8868-a2c7055678b5&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 What's on your plate?", (2, 13, 12)),
        ("Unit 2 A green life", (14, 25, 12)),
        ("Unit 3 Happy together", (26, 37, 12)),
        ("Unit 4 A better me", (38, 49, 12)),
        ("Unit 5 Look into the future", (50, 61, 12)),
        ("Unit 6 Enjoy the festivals", (62, 73, 12)),
        ("More activities", (76, 87, 12)),
        ("Plays", (88, 93, 6)),
        ("附录专名", (99, 99, 17)),
        ("附录剧本词汇", (100, 100, 15)),
    ],
    ..FLTRP_PRIMARY_GRADE5_LOWER
};

const FLTRP_PRIMARY_GRADE3_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学三上",
    title: "三年级上册",
    grade: 3,
    asset: FLTRP_GRADE_3_UPPER_ASSET,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=edb32f67-1cf7-94d6-0626-e14dc08b377a&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Welcome to school", (2, 5, 30)),
        ("Unit 1 Let’s be friends!", (6, 17, 13)),
        ("Unit 2 My school things", (18, 29, 13)),
        ("Unit 3 It’s a colourful world!", (30, 41, 13)),
        ("Unit 4 Fun with numbers", (42, 53, 13)),
        ("Unit 5 We’re family", (54, 65, 13)),
        ("Unit 6 My sweet home", (66, 77, 13)),
        ("Plays", (80, 85, 6)),
        ("附录词汇", (86, 88, 208)),
        ("附录 A–Z", (89, 91, 208)),
        ("附录专名", (92, 92, 17)),
        ("附录剧本词汇", (92, 92, 37)),
    ],
    wordlist_pages: &[
        (86, 66),
        (87, 73),
        (88, 69),
        (89, 67),
        (90, 70),
        (91, 71),
        (92, 17),
    ],
    wordlist_name_pages: &[92],
    ..FLTRP_PRIMARY_GRADE5_UPPER
};

const FLTRP_PRIMARY_GRADE3_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学三下",
    title: "三年级下册",
    asset: FLTRP_GRADE_3_LOWER_ASSET,
    image_offset: 5,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=cf006d93-fbec-0d59-f36e-2253fd4bb09c&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Animal friends", (2, 13, 12)),
        ("Unit 2 Know your body", (14, 25, 12)),
        ("Unit 3 Yummy food", (26, 37, 15)),
        ("Unit 4 What’s your hobby?", (38, 49, 12)),
        ("Unit 5 What time is it?", (50, 61, 12)),
        ("Unit 6 A great week", (62, 73, 13)),
        ("Plays", (76, 81, 6)),
        ("附录词汇", (82, 85, 200)),
        ("附录 A–Z", (86, 90, 200)),
        ("附录专名", (91, 91, 21)),
        ("附录剧本词汇", (92, 92, 22)),
    ],
    wordlist_pages: &[
        (82, 48),
        (83, 54),
        (84, 54),
        (85, 44),
        (86, 45),
        (87, 47),
        (88, 40),
        (89, 50),
        (90, 18),
        (91, 21),
    ],
    wordlist_name_pages: &[91],
    ..FLTRP_PRIMARY_GRADE3_UPPER
};

const FLTRP_PRIMARY_GRADE4_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学四上",
    title: "四年级上册",
    grade: 4,
    asset: FLTRP_GRADE_4_UPPER_ASSET,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=6cead28f-ad08-dcec-eda1-6cbc71f157b9&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 I love sports", (2, 13, 12)),
        ("Unit 2 Helping at home", (14, 25, 12)),
        ("Unit 3 What’s the weather like?", (26, 37, 13)),
        ("Unit 4 Wonderful seasons", (38, 49, 12)),
        ("Unit 5 Let’s go!", (50, 61, 12)),
        ("Unit 6 Find your way", (62, 73, 12)),
        ("Plays", (76, 81, 6)),
        ("附录词汇", (82, 85, 165)),
        ("附录 A–Z", (86, 90, 165)),
        ("附录专名", (91, 91, 13)),
        ("附录剧本词汇", (92, 92, 12)),
    ],
    wordlist_pages: &[
        (82, 38),
        (83, 42),
        (84, 42),
        (85, 43),
        (86, 33),
        (87, 33),
        (88, 32),
        (89, 38),
        (90, 29),
        (91, 13),
    ],
    ..FLTRP_PRIMARY_GRADE3_LOWER
};

const FLTRP_PRIMARY_GRADE4_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学四下",
    title: "四年级下册",
    asset: FLTRP_GRADE_4_LOWER_ASSET,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=e7cf1b69-fa7b-19c5-6201-623f10c364b8&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 People at work", (2, 13, 13)),
        ("Unit 2 How do you feel today?", (14, 25, 13)),
        ("Unit 3 Everyone’s got talent!", (26, 37, 12)),
        ("Unit 4 Plant life", (38, 49, 14)),
        ("Unit 5 School activities", (50, 61, 12)),
        ("Unit 6 Cool clothes", (62, 73, 13)),
        ("Plays", (76, 81, 8)),
        ("附录词汇", (82, 85, 111)),
        ("附录 A–Z", (86, 90, 111)),
        ("附录专名", (91, 91, 10)),
        ("附录剧本词汇", (92, 92, 12)),
    ],
    wordlist_pages: &[
        (82, 30),
        (83, 31),
        (84, 34),
        (85, 16),
        (86, 25),
        (87, 25),
        (88, 26),
        (89, 28),
        (90, 7),
        (91, 10),
    ],
    ..FLTRP_PRIMARY_GRADE4_UPPER
};

const FLTRP_PRIMARY_GRADE6_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学六上",
    title: "六年级上册",
    grade: 6,
    asset: FLTRP_GRADE_6_UPPER_ASSET,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=a415cb61-eb1d-170b-b7d0-e810717bf6f8&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 What do you do with money?", (2, 13, 12)),
        ("Unit 2 What's your opinion?", (14, 25, 12)),
        ("Unit 3 Wonderful nature", (26, 37, 12)),
        ("Unit 4 We can do it!", (38, 49, 12)),
        ("Unit 5 Health matters", (50, 61, 12)),
        ("Unit 6 See the world", (62, 73, 12)),
        ("More activities", (76, 87, 12)),
        ("Plays", (88, 95, 8)),
        ("附录专名", (103, 103, 25)),
        ("附录剧本词汇", (104, 104, 4)),
    ],
    ..FLTRP_PRIMARY_GRADE5_UPPER
};

const FLTRP_PRIMARY_GRADE6_UPPER_LEXICON: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学六上词表",
    units: &[("附录词汇", (96, 98, 79)), ("附录 A–Z", (99, 102, 79))],
    wordlist_pages: &[
        (96, 29),
        (97, 34),
        (98, 16),
        (99, 24),
        (100, 23),
        (101, 26),
        (102, 6),
    ],
    ..FLTRP_PRIMARY_GRADE6_UPPER
};

const FLTRP_PRIMARY_GRADE5_UPPER_LEXICON: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学五上词表",
    units: &[("附录词汇", (94, 95, 113)), ("附录 A–Z", (96, 98, 113))],
    wordlist_pages: &[(94, 54), (95, 59), (96, 47), (97, 49), (98, 17)],
    ..FLTRP_PRIMARY_GRADE5_UPPER
};

const FLTRP_PRIMARY_GRADE5_LOWER_APPENDICES: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版小学五下词汇附录",
    units: &[
        ("附录词汇", (94, 95, 107)),
        ("附录 A–Z", (96, 98, 107)),
        ("附录专名", (99, 99, 19)),
        ("附录剧本词汇", (100, 100, 20)),
    ],
    wordlist_pages: &[(94, 54), (95, 53), (96, 45), (97, 48), (98, 14)],
    ..FLTRP_PRIMARY_GRADE5_LOWER
};

const JIJIAO_GRADE3_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学三上",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "三年级上册",
    band: "小学",
    grade: 3,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_3_UPPER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=eb854fe4-52bf-b3ec-c12b-7825b6c61255&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Hello!", (1, 12, 12)),
        ("Unit 2 My school", (13, 24, 26)),
        ("Unit 3 Colours and letters", (25, 36, 24)),
        ("Unit 4 My friends", (37, 48, 13)),
        ("Unit 5 About me", (49, 60, 13)),
        ("Unit 6 My family", (61, 72, 13)),
        ("附录词汇", (73, 74, 87)),
        ("附录 A–Z", (75, 79, 205)),
        ("趣味阅读", (80, 81, 2)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (73, 38),
        (74, 49),
        (75, 39),
        (76, 45),
        (77, 42),
        (78, 44),
        (79, 35),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_3_UPPER_AZ_ONLY,
};

const JIJIAO_GRADE3_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学三下",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "三年级下册",
    band: "小学",
    grade: 3,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_3_LOWER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=02ba2e07-e12a-4db3-b1c4-827e20e86f84&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Food we like", (1, 12, 14)),
        ("Unit 2 Good food, good health", (13, 24, 13)),
        ("Unit 3 My day", (25, 36, 13)),
        ("Unit 4 On the farm", (37, 48, 13)),
        ("Unit 5 At the zoo", (49, 60, 13)),
        ("Unit 6 My week", (61, 72, 13)),
        ("附录词汇", (73, 74, 93)),
        ("附录 A–Z", (75, 79, 214)),
        ("趣味阅读", (80, 81, 2)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (73, 43),
        (74, 50),
        (75, 39),
        (76, 47),
        (77, 42),
        (78, 43),
        (79, 43),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_3_LOWER_AZ_ONLY,
};

const JIJIAO_GRADE4_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学四上",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "四年级上册",
    band: "小学",
    grade: 4,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_4_UPPER_ASSET,
    image_offset: 6,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=6ecc6577-4e91-71c2-280d-08816ce911fd&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 School life", (1, 12, 15)),
        ("Unit 2 School rules", (13, 24, 13)),
        ("Unit 3 Sports", (25, 36, 13)),
        ("Unit 4 Jobs", (37, 48, 13)),
        ("Unit 5 Meet my family", (49, 60, 14)),
        ("Unit 6 More about me", (61, 72, 13)),
        ("附录词汇", (73, 75, 95)),
        ("附录 A–Z", (76, 80, 218)),
        ("趣味阅读", (81, 89, 9)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (73, 33),
        (74, 38),
        (75, 24),
        (76, 40),
        (77, 42),
        (78, 44),
        (79, 46),
        (80, 46),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_4_UPPER_AZ_ONLY,
};

const JIJIAO_GRADE4_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学四下",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "四年级下册",
    band: "小学",
    grade: 4,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_4_LOWER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=ae984a15-7120-4277-8764-5cb94ef9c854&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 I love nature!", (1, 12, 13)),
        ("Unit 2 Weather", (13, 24, 15)),
        ("Unit 3 Seasons", (25, 36, 14)),
        ("Unit 4 Festivals and holidays", (37, 48, 17)),
        ("Unit 5 My community", (49, 60, 13)),
        ("Unit 6 Safety first", (61, 72, 13)),
        ("附录词汇", (73, 75, 92)),
        ("附录 A–Z", (76, 80, 174)),
        ("趣味阅读", (81, 89, 9)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (73, 35),
        (74, 40),
        (75, 17),
        (76, 37),
        (77, 35),
        (78, 32),
        (79, 41),
        (80, 29),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_4_LOWER_AZ_ONLY,
};

const JIJIAO_GRADE5_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学五上",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "五年级上册",
    band: "小学",
    grade: 5,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_5_UPPER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=6851aa62-4e83-4008-a8ea-c9d2c61bef9f&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 School clubs", (1, 14, 15)),
        ("Unit 2 Sports games and safety", (15, 28, 15)),
        ("Unit 3 A better me", (29, 42, 15)),
        ("Unit 4 Countries", (43, 56, 16)),
        ("Unit 5 Cities and hometowns", (57, 70, 26)),
        ("Unit 6 What a wonderful trip!", (71, 84, 20)),
        ("Project time", (85, 89, 15)),
        ("附录词汇", (90, 91, 80)),
        ("附录 A–Z", (92, 96, 198)),
        ("趣味阅读", (97, 105, 22)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (90, 36),
        (91, 44),
        (92, 40),
        (93, 41),
        (94, 41),
        (95, 48),
        (96, 28),
    ],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_5_UPPER_AZ_ONLY,
};

const JIJIAO_GRADE6_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版小学六上",
    edition: JIJIAO_PRIMARY_EDITION,
    title: "六年级上册",
    band: "小学",
    grade: 6,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_6_UPPER_ASSET,
    image_offset: 6,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=eb52c514-7835-407a-93b4-78bc2b0300e3&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Pocket money", (1, 14, 20)),
        ("Unit 2 How to solve problems", (15, 28, 26)),
        ("Unit 3 Volunteering", (29, 42, 19)),
        ("Unit 4 Going green", (43, 56, 22)),
        ("Unit 5 Holiday fun", (57, 70, 27)),
        ("Unit 6 Chinese festivals", (71, 84, 37)),
        ("Project time", (85, 89, 8)),
        ("附录词汇", (90, 91, 58)),
        ("附录 A–Z", (92, 95, 167)),
        ("趣味阅读", (96, 105, 20)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[(90, 32), (91, 26), (92, 39), (93, 40), (94, 42), (95, 46)],
    wordlist_name_pages: &[],
    alphabetical_only: JIJIAO_GRADE_6_UPPER_AZ_ONLY,
};

const JIJIAO_GRADE7_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版七上",
    edition: JIJIAO_JUNIOR_EDITION,
    title: "七年级上册",
    band: "初中",
    grade: 7,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_7_UPPER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=9a302b3a-92a7-2713-ecb0-78438c05bf28&catalogType=tchMaterial&subCatalog=dzjc",
    units: &[
        ("Unit 1 New school, new beginning!", (1, 14, 16)),
        ("Unit 2 Learning English is fun!", (15, 28, 18)),
        ("Unit 3 All about me", (29, 42, 19)),
        ("Unit 4 My family", (43, 56, 19)),
        ("Unit 5 Animal friends", (57, 70, 19)),
        ("Unit 6 Let's go!", (71, 84, 19)),
        ("Unit 7 Days and months", (85, 98, 18)),
        ("Unit 8 Knowing the world", (99, 112, 21)),
        ("总复习", (113, 128, 32)),
        ("附录语音", (129, 130, 69)),
        ("附录词汇", (131, 136, 295)),
        ("附录 A–Z", (137, 143, 296)),
        ("附录专名", (144, 146, 109)),
        ("附录结构与表达", (147, 150, 109)),
        ("附录不规则动词", (151, 153, 106)),
        ("附录小学复现词", (154, 160, 504)),
        ("附录语法", (161, 169, 50)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (131, 50),
        (132, 53),
        (133, 53),
        (134, 56),
        (135, 51),
        (136, 32),
        (137, 45),
        (138, 47),
        (139, 43),
        (140, 46),
        (141, 48),
        (142, 54),
        (143, 13),
        (144, 37),
        (145, 54),
        (146, 18),
    ],
    wordlist_name_pages: &[144, 145, 146],
    alphabetical_only: &["fall"],
};

const JIJIAO_GRADE7_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版七下",
    edition: JIJIAO_JUNIOR_EDITION,
    title: "七年级下册",
    band: "初中",
    grade: 7,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_7_LOWER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=f8344d21-4e85-4a71-5f02-b4ecae943972&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 A trip to the Silk Road", (1, 14, 29)),
        ("Unit 2 School life", (15, 28, 30)),
        ("Unit 3 After-school activities", (29, 42, 31)),
        ("Unit 4 My friends", (43, 56, 33)),
        ("Unit 5 Our neighbourhood", (57, 70, 34)),
        ("Unit 6 Being creative", (71, 84, 35)),
        ("Unit 7 Ways to be healthy", (85, 98, 32)),
        ("Unit 8 I love nature!", (99, 112, 32)),
        ("总复习", (113, 136, 43)),
        ("附录语音", (137, 138, 53)),
        ("附录词汇", (139, 145, 271)),
        ("附录 A–Z", (146, 153, 271)),
        ("附录专名", (154, 155, 58)),
        ("附录结构与表达", (156, 160, 122)),
        ("附录不规则动词", (161, 162, 106)),
        ("附录语法", (163, 169, 40)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (139, 40),
        (140, 41),
        (141, 43),
        (142, 40),
        (143, 44),
        (144, 44),
        (145, 19),
        (146, 37),
        (147, 45),
        (148, 39),
        (149, 33),
        (150, 37),
        (151, 39),
        (152, 39),
        (153, 2),
        (154, 38),
        (155, 20),
    ],
    wordlist_name_pages: &[154, 155],
    alphabetical_only: &[],
};

const JIJIAO_GRADE8_LOWER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版八下",
    edition: JIJIAO_JUNIOR_EDITION,
    title: "八年级下册",
    band: "初中",
    grade: 8,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_8_LOWER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=bfb70cd2-c00a-4bad-a7c9-79683b7f7404&catalogType=tchMaterial&subCatalog=dzjc",
    units: &[
        ("Unit 1 Spring is coming!", (1, 14, 14)),
        ("Unit 2 Safety", (15, 28, 14)),
        ("Unit 3 Amazing sports", (29, 42, 14)),
        ("Unit 4 Rules make for a better life!", (43, 56, 14)),
        ("Unit 5 Great inventions", (57, 70, 14)),
        ("Unit 6 I love literature!", (71, 84, 14)),
        ("Unit 7 The value of money", (85, 98, 14)),
        ("Unit 8 Natural disasters", (99, 112, 14)),
        ("综合复习 · Unit 1 Spring is coming!", (113, 116, 5)),
        ("综合复习 · Unit 2 Safety", (117, 120, 6)),
        ("综合复习 · Unit 3 Amazing sports", (121, 124, 5)),
        (
            "综合复习 · Unit 4 Rules make for a better life!",
            (125, 128, 5),
        ),
        ("综合复习 · Unit 5 Great inventions", (129, 132, 5)),
        ("综合复习 · Unit 6 I love literature!", (133, 136, 5)),
        ("综合复习 · Unit 7 The value of money", (137, 140, 5)),
        ("综合复习 · Unit 8 Natural disasters", (141, 144, 6)),
        ("附录词汇", (145, 153, 415)),
        ("附录 A–Z", (154, 163, 415)),
        ("附录专名", (164, 165, 66)),
        ("附录结构与表达", (166, 168, 98)),
        ("附录不规则动词", (169, 170, 106)),
        ("附录语法", (171, 177, 28)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (145, 49),
        (146, 48),
        (147, 46),
        (148, 55),
        (149, 49),
        (150, 46),
        (151, 53),
        (152, 49),
        (153, 20),
        (154, 43),
        (155, 49),
        (156, 48),
        (157, 45),
        (158, 42),
        (159, 41),
        (160, 40),
        (161, 53),
        (162, 42),
        (163, 12),
        (164, 44),
        (165, 22),
    ],
    wordlist_name_pages: &[164, 165],
    alphabetical_only: &[],
};

const JIJIAO_GRADE9_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版九上",
    edition: JIJIAO_JUNIOR_EDITION,
    title: "九年级上册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_9_UPPER_ASSET,
    image_offset: 6,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=1b40f564-90cc-47d8-d7fd-9ce4362cc82d&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Staying healthy", (1, 16, 35)),
        ("Unit 2 Communication", (17, 32, 33)),
        ("Unit 3 Arts enrich our life", (33, 48, 33)),
        ("Unit 4 Great people", (49, 64, 22)),
        ("Unit 5 Culture shapes us!", (65, 80, 18)),
        ("Unit 6 Looking into science", (81, 96, 19)),
        ("总复习", (97, 120, 35)),
        ("附录词汇", (121, 126, 281)),
        ("附录 A–Z", (127, 133, 281)),
        ("附录专名", (134, 136, 69)),
        ("附录结构与表达", (137, 140, 83)),
        ("附录不规则动词", (141, 142, 106)),
        ("附录语法", (143, 145, 16)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (121, 45),
        (122, 44),
        (123, 53),
        (124, 51),
        (125, 45),
        (126, 43),
        (127, 39),
        (128, 43),
        (129, 40),
        (130, 38),
        (131, 45),
        (132, 46),
        (133, 30),
        (134, 31),
        (135, 31),
        (136, 7),
    ],
    wordlist_name_pages: &[134, 135, 136],
    alphabetical_only: &[],
};

const JIJIAO_GRADE8_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "冀教版八上",
    edition: JIJIAO_JUNIOR_EDITION,
    title: "八年级上册",
    band: "初中",
    grade: 8,
    source: "en-comp-2025",
    asset: JIJIAO_GRADE_8_UPPER_ASSET,
    image_offset: 7,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=448cb9d0-38c8-c2a5-e7f9-13015370b307&catalogType=tchMaterial&subCatalog=tchMaterial",
    units: &[
        ("Unit 1 Me and my class", (1, 14, 18)),
        ("Unit 2 Festivals and holidays", (15, 28, 17)),
        ("Unit 3 Better you, better me!", (29, 42, 16)),
        ("Unit 4 Being a good learner", (43, 56, 15)),
        ("Unit 5 Work education", (57, 70, 15)),
        ("Unit 6 Natural wonders of the world", (71, 84, 15)),
        ("Unit 7 Let’s volunteer!", (85, 98, 15)),
        ("Unit 8 Protecting the environment", (99, 112, 15)),
        ("综合复习 · Unit 1 Me and my class", (113, 116, 8)),
        ("综合复习 · Unit 2 Festivals and holidays", (117, 120, 5)),
        ("综合复习 · Unit 3 Better you, better me!", (121, 124, 6)),
        ("综合复习 · Unit 4 Being a good learner", (125, 128, 5)),
        ("综合复习 · Unit 5 Work education", (129, 132, 5)),
        (
            "综合复习 · Unit 6 Natural wonders of the world",
            (133, 136, 4),
        ),
        ("综合复习 · Unit 7 Let’s volunteer!", (137, 140, 4)),
        (
            "综合复习 · Unit 8 Protecting the environment",
            (141, 144, 5),
        ),
        ("附录语音", (145, 146, 6)),
        ("附录词汇", (147, 154, 405)),
        ("附录 A–Z", (155, 163, 405)),
        ("附录专名", (164, 165, 84)),
        ("附录结构与表达", (166, 170, 137)),
        ("附录不规则动词", (171, 172, 106)),
        ("附录语法", (173, 177, 21)),
    ],
    indexed_units_only: false,
    wordlist_pages: &[
        (147, 46),
        (148, 53),
        (149, 54),
        (150, 53),
        (151, 51),
        (152, 47),
        (153, 50),
        (154, 51),
        (155, 44),
        (156, 50),
        (157, 46),
        (158, 47),
        (159, 44),
        (160, 45),
        (161, 46),
        (162, 50),
        (163, 33),
        (164, 37),
        (165, 47),
    ],
    wordlist_name_pages: &[164, 165],
    alphabetical_only: &[],
};

const ENGLISH_PEP_GRADE6_LOWER_2013: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教 PEP 六下",
    edition: PEP_GRADE_6_LOWER_2013_EDITION,
    title: "六年级下册",
    band: "小学",
    grade: 6,
    source: "en-comp-2025",
    asset: PEP_GRADE_6_LOWER_2013_ASSET,
    image_offset: 5,
    reader: PEP_GRADE6_LOWER_2013_READER,
    indexed_units_only: false,
    wordlist_pages: &[],
    wordlist_name_pages: &[],
    alphabetical_only: &[],
    units: &[
        ("Unit 1 How tall are you?", (2, 11, 11)),
        ("Unit 2 Last weekend", (12, 21, 10)),
        ("Unit 3 Where did you go?", (22, 31, 9)),
        ("Unit 4 Then and now", (32, 41, 9)),
        ("Recycle Mike's happy days", (42, 51, 11)),
        ("附录歌曲", (52, 53, 4)),
        ("附录词汇", (54, 56, 90)),
        ("附录 A–Z", (57, 59, 90)),
        ("附录常用表达", (60, 61, 4)),
        ("附录谚语", (61, 61, 4)),
        ("附录短剧", (62, 68, 6)),
        ("附录不规则动词", (69, 69, 54)),
        ("附录语音", (70, 71, 60)),
    ],
};

const ENGLISH_YILIN_GRADE9_LOWER_2013: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林九下",
    edition: YILIN_GRADE_9_LOWER_2013_EDITION,
    title: "九年级下册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: YILIN_GRADE_9_LOWER_2013_ASSET,
    image_offset: 1,
    reader: YILIN_GRADE9_LOWER_2013_READER,
    indexed_units_only: false,
    wordlist_pages: &[],
    wordlist_name_pages: &[],
    alphabetical_only: &[],
    units: &[
        ("Unit 1 Asia", (6, 19, 14)),
        ("Unit 2 Great people", (20, 33, 13)),
        ("Project 1", (34, 35, 2)),
        ("Unit 3 Robots", (36, 49, 13)),
        ("Unit 4 Life on Mars", (50, 63, 12)),
        ("Project 2", (64, 65, 2)),
        ("附录不规则动词", (66, 67, 96)),
        ("附录注释", (68, 73, 6)),
        ("附录语法复查", (74, 79, 6)),
        ("附录词汇", (80, 82, 184)),
        ("附录 A–Z", (83, 85, 184)),
        ("附录专名", (86, 87, 40)),
    ],
};

const ENGLISH_YILIN_GRADE9_UPPER_APPENDICES: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林九上附录",
    edition: YILIN_GRADE_9_UPPER_EDITION,
    title: "九年级上册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: YILIN_GRADE_9_UPPER_ASSET,
    image_offset: 1,
    reader: YILIN_GRADE9_UPPER_READER,
    indexed_units_only: true,
    wordlist_name_pages: &[],
    alphabetical_only: &[],
    wordlist_pages: &[
        (174, 66),
        (175, 72),
        (176, 75),
        (177, 75),
        (178, 18),
        (179, 62),
        (180, 65),
        (181, 58),
        (182, 66),
        (183, 55),
    ],
    units: &[
        ("附录不规则动词", (154, 155, 101)),
        ("附录注释", (156, 164, 55)),
        ("附录语法复查", (165, 173, 26)),
        ("附录词汇", (174, 178, 306)),
        ("附录 A–Z", (179, 183, 306)),
        ("附录专名", (184, 185, 73)),
        ("附录文化词例", (165, 165, 1)),
    ],
};

const ENGLISH_YILIN_GRADE9_UPPER_WORKBOOK: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "译林九上 Workbook",
    wordlist_pages: &[],
    units: &[
        ("Workbook · Unit 1", (122, 125, 12)),
        ("Workbook · Unit 2", (126, 129, 10)),
        ("Workbook · Unit 3", (130, 133, 9)),
        ("Workbook · Unit 4", (134, 137, 11)),
        ("Workbook · Unit 5", (138, 141, 10)),
        ("Workbook · Unit 6", (142, 145, 8)),
        ("Workbook · Unit 7", (146, 149, 12)),
        ("Workbook · Unit 8", (150, 153, 11)),
    ],
    ..ENGLISH_YILIN_GRADE9_UPPER_APPENDICES
};

const ENGLISH_PEP_GRADE8_UPPER_LEXICON: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教八上词表",
    wordlist_name_pages: &[],
    wordlist_pages: &[
        (111, 40),
        (112, 38),
        (113, 50),
        (114, 50),
        (115, 47),
        (116, 47),
        (117, 51),
        (118, 44),
        (119, 42),
        (120, 44),
        (121, 48),
        (122, 20),
        (123, 44),
        (124, 47),
        (125, 45),
        (126, 45),
        (127, 46),
        (128, 44),
        (129, 48),
        (130, 50),
        (131, 43),
        (132, 49),
        (133, 45),
        (134, 15),
    ],
    units: &[("附录词汇", (111, 122, 521)), ("附录 A–Z", (123, 134, 521))],
    ..ENGLISH_PEP_GRADE8_UPPER_APPENDICES
};

const ENGLISH_PEP_GRADE8_LOWER_LEXICON: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教八下词表",
    wordlist_name_pages: &[],
    wordlist_pages: &[
        (113, 49),
        (114, 52),
        (115, 45),
        (116, 59),
        (117, 47),
        (118, 30),
        (119, 49),
        (120, 46),
        (121, 44),
        (122, 46),
        (123, 10),
        (124, 47),
        (125, 45),
        (126, 50),
        (127, 53),
        (128, 54),
        (129, 48),
        (130, 44),
        (131, 50),
        (132, 50),
        (133, 51),
        (134, 48),
        (135, 31),
    ],
    units: &[("附录词汇", (113, 124, 524)), ("附录 A–Z", (125, 135, 524))],
    ..ENGLISH_PEP_GRADE8_LOWER_APPENDICES
};

const ENGLISH_PEP_GRADE8_UPPER_APPENDICES: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教八上附录专项",
    edition: PEP_GRADE_9_EDITION,
    title: "八年级上册",
    band: "初中",
    grade: 8,
    source: "en-comp-2025",
    asset: PEP_GRADE_8_UPPER_ASSET,
    image_offset: 9,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=5700edda-c4c1-11ea-29c4-8fe2c1ca7beb&catalogType=tchMaterial&subCatalog=dzjc",
    indexed_units_only: true,
    wordlist_name_pages: &[111, 112, 113, 115, 116, 117, 118, 119, 120, 122],
    alphabetical_only: &[],
    wordlist_pages: &[],
    units: &[
        ("正文节庆文化", (46, 46, 1)),
        ("正文交际策略", (76, 76, 1)),
        ("附录语音", (102, 103, 5)),
        ("附录语法分项", (104, 110, 39)),
        ("附录专名", (111, 122, 43)),
        ("附录小学复现词", (135, 135, 26)),
        ("附录不规则动词", (136, 137, 100)),
    ],
};

const ENGLISH_PEP_GRADE8_LOWER_APPENDICES: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教八下附录专项",
    title: "八年级下册",
    asset: PEP_GRADE_8_LOWER_ASSET,
    reader: "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=467816b8-e76c-43fc-afc7-91638f97dba8&catalogType=tchMaterial&subCatalog=dzjc",
    wordlist_name_pages: &[114, 115, 117, 118, 120, 121, 123, 124],
    units: &[
        ("附录语法分项", (105, 112, 54)),
        ("附录专名", (114, 124, 79)),
        ("附录小学复现词", (136, 136, 17)),
        ("附录不规则动词", (137, 141, 101)),
    ],
    ..ENGLISH_PEP_GRADE8_UPPER_APPENDICES
};

const ENGLISH_PEP_GRADE9_UPPER_APPENDICES: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "人教九上附录",
    edition: PEP_GRADE_9_EDITION,
    title: "九年级上册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: PEP_GRADE_9_UPPER_ASSET,
    image_offset: 9,
    reader: PEP_GRADE9_UPPER_READER,
    indexed_units_only: true,
    wordlist_name_pages: &[],
    alphabetical_only: &[],
    wordlist_pages: &[
        (107, 50),
        (108, 51),
        (109, 33),
        (110, 51),
        (111, 52),
        (112, 48),
        (113, 40),
        (114, 48),
        (115, 45),
        (116, 14),
        (117, 45),
        (118, 51),
        (119, 49),
        (120, 52),
        (121, 51),
        (122, 46),
        (123, 55),
        (124, 52),
        (125, 31),
    ],
    units: &[
        ("附录语法分项", (104, 106, 23)),
        ("附录专名与文化用词", (107, 116, 62)),
        ("附录词汇", (107, 116, 432)),
        ("附录 A–Z", (117, 125, 432)),
        ("附录小学复现词", (126, 126, 6)),
        ("附录不规则动词", (127, 130, 101)),
    ],
};

const ENGLISH_LUJIAO_GRADE8_UPPER: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "鲁教人教五四学制八上",
    edition: LUJIAO_FIVE_FOUR_EDITION,
    title: "八年级上册",
    band: "初中",
    grade: 8,
    source: "en-comp-2025",
    asset: LUJIAO_GRADE_8_UPPER_ASSET,
    image_offset: 9,
    reader: LUJIAO_GRADE8_UPPER_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[110, 111, 112, 114, 116, 117],
    alphabetical_only: &[],
    wordlist_pages: &[
        (109, 48),
        (110, 58),
        (111, 54),
        (112, 55),
        (113, 48),
        (114, 47),
        (115, 50),
        (116, 50),
        (117, 45),
        (118, 46),
        (119, 48),
        (120, 52),
        (121, 47),
        (122, 41),
        (123, 50),
        (124, 50),
        (125, 47),
        (126, 29),
    ],
    units: &[
        ("Unit 1 Time to Relax", (1, 12, 12)),
        ("Unit 2 Stay Healthy", (13, 24, 13)),
        ("Unit 3 Growing Up", (25, 36, 12)),
        ("Unit 4 The Wonders of Nature", (37, 48, 13)),
        ("Unit 5 Nature's Temper", (49, 60, 13)),
        ("Unit 6 Crossing Cultures", (61, 72, 12)),
        ("Unit 7 To Spend or to Save", (73, 84, 14)),
        ("Reading Plus", (85, 96, 8)),
        ("Listening Scripts", (97, 104, 14)),
        ("附录语法", (105, 108, 11)),
        ("附录词汇", (109, 117, 410)),
        ("附录专名", (110, 117, 45)),
        ("附录 A–Z", (118, 126, 410)),
        ("附录小学复现词", (127, 127, 14)),
        ("附录不规则动词", (128, 132, 101)),
    ],
};

const ENGLISH_LUJIAO_GRADE9: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "鲁教人教五四学制九年级全一册",
    edition: LUJIAO_FIVE_FOUR_EDITION,
    title: "九年级全一册",
    band: "初中",
    grade: 9,
    source: "en-comp-2025",
    asset: LUJIAO_GRADE_9_ASSET,
    image_offset: 11,
    reader: LUJIAO_GRADE9_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[188, 189, 190, 191, 192, 193, 194, 195, 196, 197],
    alphabetical_only: &[],
    wordlist_pages: &[
        (187, 46),
        (188, 50),
        (189, 49),
        (190, 49),
        (191, 48),
        (192, 51),
        (193, 49),
        (194, 49),
        (195, 44),
        (196, 41),
        (197, 32),
        (198, 42),
        (199, 52),
        (200, 47),
        (201, 50),
        (202, 48),
        (203, 48),
        (204, 54),
        (205, 56),
        (206, 34),
    ],
    units: &[
        ("Unit 1 Power of Ideas", (1, 12, 12)),
        ("Unit 2 Beyond Earth", (13, 24, 12)),
        ("Unit 3 Feel the Rhythm", (25, 36, 13)),
        ("Unit 4 More than a Game", (37, 48, 13)),
        ("Unit 5 Let's Celebrate!", (49, 60, 19)),
        ("Unit 6 A Look into the Past", (61, 72, 19)),
        ("Unit 7 A Taste of Art", (73, 84, 17)),
        ("Unit 8 Reduce, Reuse, Recycle", (85, 96, 17)),
        ("Unit 9 Travel Around", (97, 108, 11)),
        ("Unit 10 Symbols of China", (109, 120, 11)),
        ("Unit 11 Open to New Beginnings", (121, 132, 17)),
        ("Reading Plus", (133, 149, 11)),
        ("Drama", (150, 163, 6)),
        ("Listening Scripts", (164, 177, 22)),
        ("附录语法", (178, 186, 13)),
        ("附录词汇", (187, 197, 431)),
        ("附录专名", (188, 197, 77)),
        ("附录 A–Z", (198, 206, 431)),
        ("附录不规则动词", (207, 210, 103)),
    ],
};

const FLTRP_SENIOR_REQUIRED1: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语必修第一册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "必修第一册",
    band: "高中",
    grade: 10,
    source: "en-senior-2025",
    asset: "d33e4538-ed9b-413f-813d-63929d3135d6.t/zh-CN/1787283155831",
    image_offset: 7,
    reader: FLTRP_SENIOR_REQUIRED1_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[140],
    alphabetical_only: &[],
    wordlist_pages: &[
        (126, 60),
        (127, 64),
        (128, 61),
        (129, 59),
        (130, 63),
        (131, 63),
        (132, 41),
        (133, 62),
        (134, 64),
        (135, 61),
        (136, 53),
        (137, 57),
        (138, 61),
        (139, 53),
        (140, 60),
    ],
    units: &[
        ("Unit 1 A new start", (1, 16, 18)),
        ("Unit 2 Exploring English", (17, 32, 11)),
        ("Unit 3 Family matters", (33, 48, 13)),
        ("Unit 4 Friends forever", (49, 64, 11)),
        ("Unit 5 Into the wild", (65, 80, 11)),
        ("Unit 6 At one with nature", (81, 96, 11)),
        ("Project", (97, 102, 6)),
        ("Communication bank", (105, 110, 12)),
        ("Learning aid", (111, 125, 7)),
        ("附录词汇", (126, 132, 411)),
        ("附录 A–Z", (133, 139, 411)),
        ("附录专名", (140, 140, 60)),
        ("初中语言知识复习", (141, 146, 5)),
    ],
};

const FLTRP_SENIOR_REQUIRED2: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语必修第二册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "必修第二册",
    band: "高中",
    grade: 10,
    source: "en-senior-2025",
    asset: "4c0aa9c6-dac6-4907-af0a-576dba1074d4.t/zh-CN/1754905541632",
    image_offset: 7,
    reader: FLTRP_SENIOR_REQUIRED2_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[145, 146],
    alphabetical_only: &[],
    wordlist_pages: &[
        (132, 61),
        (133, 64),
        (134, 65),
        (135, 59),
        (136, 59),
        (137, 55),
        (138, 60),
        (139, 61),
        (140, 56),
        (141, 54),
        (142, 56),
        (143, 57),
        (144, 19),
        (145, 59),
        (146, 5),
    ],
    units: &[
        ("Unit 1 Food for thought", (1, 16, 12)),
        ("Unit 2 Let’s celebrate!", (17, 32, 12)),
        ("Unit 3 On the move", (33, 48, 12)),
        ("Unit 4 Stage and screen", (49, 64, 12)),
        ("Unit 5 On the road", (65, 80, 12)),
        ("Unit 6 Earth first", (81, 96, 12)),
        ("Project", (97, 102, 6)),
        ("Communication bank", (105, 111, 12)),
        ("Learning aid", (112, 131, 9)),
        ("附录词汇", (132, 137, 363)),
        ("附录 A–Z", (138, 144, 363)),
        ("附录专名", (145, 146, 64)),
    ],
};

const FLTRP_SENIOR_REQUIRED3: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语必修第三册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "必修第三册",
    band: "高中",
    grade: 10,
    source: "en-senior-2025",
    asset: "889eca45-d327-4e23-9b7d-81ab9ec5eb5d.t/zh-CN/1787023698945",
    image_offset: 7,
    reader: FLTRP_SENIOR_REQUIRED3_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[145, 146],
    alphabetical_only: &[],
    wordlist_pages: &[
        (134, 59),
        (135, 61),
        (136, 60),
        (137, 60),
        (138, 43),
        (139, 60),
        (140, 55),
        (141, 49),
        (142, 54),
        (143, 54),
        (144, 11),
        (145, 49),
        (146, 39),
    ],
    units: &[
        ("Unit 1 Knowing me, knowing you", (1, 16, 12)),
        ("Unit 2 Making a difference", (17, 32, 12)),
        ("Unit 3 The world of science", (33, 48, 12)),
        ("Unit 4 Amazing art", (49, 64, 12)),
        ("Unit 5 What an adventure!", (65, 80, 12)),
        ("Unit 6 Disaster and hope", (81, 96, 12)),
        ("Project", (97, 102, 6)),
        ("Communication bank", (105, 113, 12)),
        ("Learning aid", (114, 133, 9)),
        ("附录词汇", (134, 138, 283)),
        ("附录 A–Z", (139, 144, 283)),
        ("附录专名", (145, 146, 88)),
        ("日常交流复习", (147, 149, 5)),
        ("附录不规则动词", (150, 153, 103)),
    ],
};

const FLTRP_SENIOR_SELECTIVE1: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语选择性必修第一册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "选择性必修第一册",
    band: "高中",
    grade: 11,
    source: "en-senior-2025",
    asset: "c3d289ec-97ba-40f4-b068-1bd6a2405b11.t/zh-CN/1787023192761",
    image_offset: 7,
    reader: FLTRP_SENIOR_SELECTIVE1_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[137, 138],
    alphabetical_only: &[],
    wordlist_pages: &[
        (127, 55),
        (128, 59),
        (129, 57),
        (130, 59),
        (131, 36),
        (132, 57),
        (133, 54),
        (134, 51),
        (135, 52),
        (136, 52),
        (137, 51),
        (138, 5),
    ],
    units: &[
        ("Unit 1 Laugh out loud!", (1, 16, 11)),
        ("Unit 2 Onwards and upwards", (17, 32, 11)),
        ("Unit 3 Faster, higher, stronger", (33, 48, 11)),
        ("Unit 4 Meeting the muse", (49, 64, 11)),
        ("Unit 5 Revealing nature", (65, 80, 11)),
        ("Unit 6 Nurturing nature", (81, 96, 11)),
        ("Project", (97, 102, 6)),
        ("Learning aid", (105, 126, 12)),
        ("附录词汇", (127, 131, 266)),
        ("附录 A–Z", (132, 136, 266)),
        ("附录专名", (137, 138, 56)),
    ],
};

const FLTRP_SENIOR_SELECTIVE2: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语选择性必修第二册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "选择性必修第二册",
    band: "高中",
    grade: 11,
    source: "en-senior-2025",
    asset: "e1d9499b-2d8e-49c0-986a-8434ec95c8b7.t/zh-CN/1787023193782",
    image_offset: 7,
    reader: FLTRP_SENIOR_SELECTIVE2_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[138],
    alphabetical_only: &[],
    wordlist_pages: &[
        (126, 61),
        (127, 62),
        (128, 61),
        (129, 60),
        (130, 64),
        (131, 35),
        (132, 60),
        (133, 57),
        (134, 56),
        (135, 54),
        (136, 60),
        (137, 56),
        (138, 43),
    ],
    units: &[
        ("Unit 1 Growing up", (1, 16, 12)),
        ("Unit 2 Improving yourself", (17, 32, 11)),
        ("Unit 3 Times change!", (33, 48, 11)),
        ("Unit 4 Breaking boundaries", (49, 64, 11)),
        ("Unit 5 A delicate world", (65, 80, 11)),
        ("Unit 6 Survival", (81, 96, 11)),
        ("Project", (97, 102, 6)),
        ("Learning aid", (105, 125, 12)),
        ("附录词汇", (126, 131, 343)),
        ("附录 A–Z", (132, 137, 343)),
        ("附录专名", (138, 138, 43)),
    ],
};

const FLTRP_SENIOR_SELECTIVE3: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语选择性必修第三册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "选择性必修第三册",
    band: "高中",
    grade: 11,
    source: "en-senior-2025",
    asset: "3833818d-30c5-4e08-a9b3-2da808a9e6d3.t/zh-CN/1787023699721",
    image_offset: 7,
    reader: FLTRP_SENIOR_SELECTIVE3_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[144, 145],
    alphabetical_only: &[],
    wordlist_pages: &[
        (129, 48),
        (130, 48),
        (131, 48),
        (132, 53),
        (133, 53),
        (134, 54),
        (135, 52),
        (136, 54),
        (137, 50),
        (138, 50),
        (139, 45),
        (140, 45),
        (141, 47),
        (142, 49),
        (143, 16),
        (144, 42),
        (145, 17),
    ],
    units: &[
        ("Unit 1 Face values", (1, 16, 11)),
        ("Unit 2 A life's work", (17, 32, 11)),
        ("Unit 3 War and peace", (33, 48, 11)),
        ("Unit 4 A glimpse of the future", (49, 64, 11)),
        ("Unit 5 Learning from nature", (65, 80, 11)),
        ("Unit 6 Nature in words", (81, 96, 11)),
        ("Project", (97, 102, 6)),
        ("Learning aid", (105, 128, 20)),
        ("附录词汇", (129, 135, 356)),
        ("附录 A–Z", (136, 143, 356)),
        ("附录专名", (144, 145, 59)),
    ],
};

const FLTRP_SENIOR_SELECTIVE4: EnglishTextbookVolume = EnglishTextbookVolume {
    label: "外研版高中英语选择性必修第四册",
    edition: "外研版高中英语（2019年审查通过）",
    title: "选择性必修第四册",
    band: "高中",
    grade: 11,
    source: "en-senior-2025",
    asset: "ec94b647-8ff5-427f-a1a1-8e8bae07013f.t/zh-CN/1787023700465",
    image_offset: 8,
    reader: FLTRP_SENIOR_SELECTIVE4_READER,
    indexed_units_only: false,
    wordlist_name_pages: &[145],
    alphabetical_only: &[],
    wordlist_pages: &[
        (134, 42),
        (135, 55),
        (136, 42),
        (137, 49),
        (138, 46),
        (139, 44),
        (140, 43),
        (141, 42),
        (142, 40),
        (143, 49),
        (144, 16),
        (145, 28),
    ],
    units: &[
        ("Unit 1 Looking forwards", (1, 16, 12)),
        ("Unit 2 Lessons in life", (17, 32, 11)),
        ("Unit 3 The world meets China", (33, 48, 11)),
        ("Unit 4 Everyday economics", (49, 64, 11)),
        ("Unit 5 Into the unknown", (65, 80, 11)),
        ("Unit 6 Space and beyond", (81, 96, 11)),
        ("Project", (97, 102, 6)),
        ("Learning aid", (105, 133, 19)),
        ("附录词汇", (134, 138, 234)),
        ("附录 A–Z", (139, 144, 234)),
        ("附录专名", (145, 145, 28)),
    ],
};

// Each entry gives the exercise, its offset from the first page and its length in pages.
const YILIN_WORKBOOK_SECTIONS: [(&str, u16, u16); 7] = [
    ("A1", 0, 1),
    ("A2", 0, 1),
    ("A3", 1, 1),
    ("B1", 1, 1),
    ("B2", 2, 1),
    ("C1", 2, 2),
    ("C2", 3, 1),
];

// These counts use the printed item labels, including the six lettered boxes in Unit 3 C1.
const YILIN_WORKBOOK_ITEMS: [[u8; 7]; 8] = [
    [5, 5, 6, 6, 0, 5, 0],
    [8, 8, 6, 4, 0, 7, 0],
    [5, 7, 8, 5, 0, 6, 0],
    [5, 8, 7, 6, 0, 4, 0],
    [6, 6, 5, 5, 0, 6, 0],
    [5, 5, 5, 5, 0, 5, 0],
    [5, 4, 8, 5, 0, 5, 0],
    [6, 5, 8, 7, 0, 6, 0],
];

#[derive(Deserialize)]
struct EnglishTextbook {
    edition: String,
    volume: String,
    source: String,
    reader: String,
    lessons: Vec<EnglishTextbookLesson>,
}

#[derive(Deserialize)]
struct EnglishTextbookLesson {
    unit: String,
    section: String,
    printed_pages: Vec<u16>,
    first_printed_page: Option<u16>,
    source_unit: Option<u8>,
    unit_core: Option<bool>,
    topic: String,
    reference: String,
    questions: [String; 2],
    outcome: String,
    #[serde(default)]
    requirements: BTreeSet<String>,
    workbook: Option<EnglishWorkbookTask>,
    #[serde(default)]
    listening: bool,
    #[serde(default)]
    activities: Vec<String>,
    classroom_evidence: Option<String>,
    irregular: Option<EnglishIrregularForms>,
    review_of: Option<String>,
    canonical_review: Option<EnglishCanonicalWordReview>,
    lexical_review: Option<String>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct EnglishProject {
    edition: String,
    volume: String,
    source: String,
    unit: String,
    reference: String,
    reference_type: String,
    lessons: Vec<EnglishProjectLesson>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct EnglishProjectLesson {
    section: String,
    topic: String,
    outcome: String,
    requirements: BTreeSet<String>,
    questions: [String; 2],
    listening: bool,
    classroom_evidence: String,
}

pub fn english_pep_grade6_lower_project(graph: &Catalog) -> Result<usize> {
    let project: EnglishProject = serde_json::from_str(ENGLISH_PRIMARY_PEP_GRADE6_LOWER_PROJECT)?;
    ensure!(
        project.edition == "人教版 PEP（三年级起点·新教材）"
            && project.volume == "六年级下册"
            && project.source == "en-comp-2025"
            && project.unit == "Unit 1 Happy together · 配套项目"
            && project.reference_type == "publisher_pilot"
            && project.reference
                == "https://www.pep.com.cn/xw/zt/hd/12/djtjc/202409/t20240913_1995521.html"
            && project.lessons.len() == 10,
        "人教版 PEP 六下配套项目的册次、来源、栏目或数量不符"
    );
    let standards: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(include_str!("../content/standards/english.json"))?;
    let requirements: BTreeMap<_, _> = standards[&project.source]
        .iter()
        .map(|row| (row.section.as_str(), row))
        .collect();
    let mut sections = BTreeSet::new();
    let mut questions = BTreeSet::new();
    let mut recordings = BTreeSet::new();
    let section_prefix = format!("{} · ", project.unit);
    for lesson in &project.lessons {
        let section = lesson
            .section
            .strip_prefix(&section_prefix)
            .context("配套项目栏目缺少项目单元")?;
        ensure!(
            !section.trim().is_empty()
                && sections.insert(lesson.section.as_str())
                && !lesson.outcome.trim().is_empty()
                && !lesson.classroom_evidence.trim().is_empty()
                && !lesson.requirements.is_empty(),
            "配套项目缺少唯一栏目、课标或课堂取证 {}",
            lesson.section
        );
        let topic = graph
            .topics
            .get(&lesson.topic)
            .with_context(|| format!("配套项目缺少知识点 {}", lesson.topic))?;
        let location = format!("人教社试教项目配套 · {section}");
        let placement_matches = topic.editions.iter().any(|scope| {
            scope.name == project.edition
                && scope.volume == project.volume
                && scope.location == location
                && scope.unit.as_deref() == Some(project.unit.as_str())
                && scope.chapter.as_deref() == Some(lesson.section.as_str())
                && scope.grade == Some(6)
                && scope.grade_range.is_none()
                && scope.band.as_deref() == Some("小学")
                && scope.reference.as_deref() == Some(project.reference.as_str())
                && scope.reader.as_deref() == Some(project.reference.as_str())
                && scope.diagnostic_questions == lesson.questions
        });
        ensure!(
            topic.subject == "英语"
                && topic.band == "小学"
                && topic.source == project.source
                && placement_matches,
            "配套项目缺少同册同题组的选练入口 {}",
            lesson.section
        );
        for section in &lesson.requirements {
            let row = requirements
                .get(section.as_str())
                .with_context(|| format!("配套项目未登记课标 {section}"))?;
            ensure!(
                section.starts_with("二级 ")
                    && row
                        .topics
                        .as_ref()
                        .is_some_and(|ids| ids.contains(&topic.id))
                    && lesson.questions.iter().all(|id| row.questions.contains(id)),
                "配套项目的知识点或题组与课标不符 {section} {}",
                lesson.section
            );
        }
        for (id, transfer) in lesson.questions.iter().zip([false, true]) {
            let question = graph
                .questions
                .get(id)
                .with_context(|| format!("配套项目缺少诊断题 {id}"))?;
            ensure!(
                question.topic == topic.id
                    && !question.preview
                    && question.transfer == transfer
                    && question.audio.is_some() == lesson.listening
                    && questions.insert(id),
                "配套项目的题型、录音或知识点不符 {id}"
            );
            if let Some(name) = question.audio.as_deref() {
                ensure!(
                    recordings.insert(name) && crate::audio::wav(name).is_some(),
                    "配套项目的录音缺失或重复 {name}"
                );
            }
        }
    }
    ensure!(recordings.len() == 4, "配套项目应有 4 段听辨录音");
    Ok(sections.len())
}

#[derive(Deserialize)]
struct EnglishCanonicalWordReview {
    term: String,
    volume: String,
    reference: String,
}

#[derive(Deserialize)]
struct EnglishIrregularForms {
    term: String,
    past: Vec<String>,
    participle: Vec<String>,
}

#[derive(Deserialize)]
struct EnglishWorkbookTask {
    exercise: String,
    items: Vec<String>,
    classroom_evidence: Option<String>,
}

pub fn english_pep_grade6_lower_2013(graph: &Catalog) -> Result<usize> {
    check_english_pep_grade6_lower_2013(graph, ENGLISH_PRIMARY_PEP_GRADE6_LOWER_2013)
}

pub fn english_jijiao_grade8_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_JIJIAO_GRADE8_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE8_UPPER)
}

pub fn english_fltrp_primary_grade5_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER)?;
    let volume = &FLTRP_PRIMARY_GRADE5_LOWER;
    check_fltrp_textbook_with_school_pdf(graph, &book, volume, &[23, 59])
}

fn check_fltrp_textbook_with_school_pdf(
    graph: &Catalog,
    book: &EnglishTextbook,
    volume: &EnglishTextbookVolume,
    verified_pdf_pages: &[u16],
) -> Result<usize> {
    let (resource, _) = volume.asset.split_once(".t/").context("缺少教材资源编号")?;
    check_english_textbook_with_reference(graph, book, volume, &[], |page, reference| {
        let file_page = page + volume.image_offset;
        matches_textbook_image(volume.asset, file_page, reference)
            || (verified_pdf_pages.contains(&page)
                && reference == format!("https://jks-ai.bdfz.net/pdf/{resource}#page={file_page}"))
    })
}

pub fn english_fltrp_primary_grade3_upper(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE3_UPPER)?;
    let volume = &FLTRP_PRIMARY_GRADE3_UPPER;
    let count = check_english_textbook(graph, &book, volume)?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "mouse",
            "deer",
            "rabbit",
            "hunter",
            "get",
            "after",
            "run after",
            "out",
            "get out",
            "each other",
            "worried",
            "must",
            "join",
            "army",
            "need",
            "idea",
            "ready",
            "go",
            "country",
            "well",
            "girl",
            "year",
            "soldier",
            "miss",
            "so much",
            "wow",
            "Goldilocks",
            "bear",
            "house",
            "next to",
            "window",
            "bowl",
            "upstairs",
            "enter",
            "wake up",
            "sorry",
            "again",
        ],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade3_lower(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    const EARLIER_PLATFORM_SCAN: &str =
        "9b2c031b-fa86-26a5-65e0-247b5c44bc98.t/zh-CN/1751943837439";
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE3_LOWER)?;
    let volume = &FLTRP_PRIMARY_GRADE3_LOWER;
    let count =
        check_english_textbook_with_reference(graph, &book, volume, &[], |page, reference| {
            let image = page + volume.image_offset;
            matches_textbook_image(volume.asset, image, reference)
                || (matches!(page, 29 | 34)
                    && matches_textbook_image(EARLIER_PLATFORM_SCAN, image, reference))
        })?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "fox",
            "jump",
            "king",
            "forest",
            "way",
            "no way",
            "afraid",
            "walk",
            "away",
            "soup",
            "village",
            "well",
            "pot",
            "fire",
            "those",
            "potato",
            "taste",
            "bring",
            "late",
            "tomorrow",
            "bad",
            "in front of",
        ],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade4_upper(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE4_UPPER)?;
    let volume = &FLTRP_PRIMARY_GRADE4_UPPER;
    let count = check_english_textbook(graph, &book, volume)?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "take off",
            "start",
            "shine",
            "win",
            "lovely",
            "cry",
            "I'm fine",
            "Martin",
            "Mike",
            "restaurant",
            "duck",
            "at last",
        ],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade4_lower(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE4_LOWER)?;
    let volume = &FLTRP_PRIMARY_GRADE4_LOWER;
    let count = check_fltrp_textbook_with_school_pdf(graph, &book, volume, &[3, 12, 26, 29, 57])?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录专名",
        "词项 · ",
        &[
            "Jake",
            "Jay",
            "Ray",
            "Zach",
            "Aki",
            "Australia",
            "Japan",
            "Brazil",
            "Italy",
            "Beijing opera",
        ],
    )?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "sell",
            "himself",
            "wave",
            "funny",
            "throw",
            "ground",
            "musician",
            "wife",
            "pass away",
            "servant",
            "Your Majesty",
            "loudly",
        ],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade6_upper(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER)?;
    let volume = &FLTRP_PRIMARY_GRADE6_UPPER;
    let count = check_english_textbook(graph, &book, volume)?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录专名",
        "词项 · ",
        &[
            "Midas",
            "Jacob",
            "Duncan",
            "Cinderella",
            "Alex",
            "Goldilocks",
            "Green",
            "John",
            "Penny",
            "Mount Qomolangma",
            "the Sahara",
            "the Antarctic Desert",
            "the Nile",
            "Asia",
            "the Qinghai-Tibet Plateau",
            "the Roof of the World",
            "France",
            "the London Eye",
            "Big Ben",
            "Buckingham Palace",
            "Tower Bridge",
            "the Danyang-Kunshan Grand Bridge",
            "the Eiffel Tower",
            "the Water-splashing Festival",
            "the Dai New Year",
        ],
    )?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &["drawing", "couch", "couch potato", "Alan"],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade5_upper(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER)?;
    let volume = &FLTRP_PRIMARY_GRADE5_UPPER;
    let count = check_english_textbook(graph, &book, volume)?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录专名",
        "词项 · ",
        &[
            "Julia",
            "Billy",
            "Henry",
            "Grace",
            "Frank",
            "Barbapapa",
            "Maria",
            "Daniel",
            "Mars",
            "3-D printed food",
            "Mid-Autumn Festival",
            "Dragon Boat Festival",
            "Lantern Festival",
            "Spring Festival",
            "Christmas",
            "New Year",
            "Bell Tower",
        ],
    )?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        volume.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "tooth",
            "Davy",
            "lie",
            "Clee",
            "Corey",
            "meal",
            "hurt",
            "Felix",
            "happily",
            "beast",
            "roar",
            "quiet",
            "Be quiet!",
            "drum",
            "fireworks",
        ],
    )?;
    Ok(count)
}

pub fn english_fltrp_primary_grade6_upper_lexicon(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER_LEXICON)?;
    check_english_textbook(graph, &book, &FLTRP_PRIMARY_GRADE6_UPPER_LEXICON)
}

pub fn english_fltrp_primary_grade5_upper_lexicon(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER_LEXICON)?;
    check_english_textbook(graph, &book, &FLTRP_PRIMARY_GRADE5_UPPER_LEXICON)
}

pub fn english_fltrp_primary_grade5_lower_appendices(
    graph: &Catalog,
    vocabulary: &Audit,
) -> Result<usize> {
    let book: EnglishTextbook =
        serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER_APPENDICES)?;
    let count = check_english_textbook(graph, &book, &FLTRP_PRIMARY_GRADE5_LOWER_APPENDICES)?;
    check_assessed_appendix_terms(
        &book,
        vocabulary,
        FLTRP_PRIMARY_GRADE5_LOWER_APPENDICES.label,
        "附录剧本词汇",
        "剧本词项 · ",
        &[
            "Charles Dickens",
            "Great Expectations",
            "Matilda",
            "Mrs",
            "Phelps",
            "check",
            "cup",
            "duckling",
            "grey",
            "grown-up",
            "map",
            "might",
            "owner",
            "possible",
            "quietly",
            "sheep",
            "surprised",
            "swan",
            "tag",
            "ugly",
        ],
    )?;
    Ok(count)
}

fn check_assessed_appendix_terms(
    book: &EnglishTextbook,
    vocabulary: &Audit,
    label: &str,
    unit: &str,
    prefix: &str,
    expected: &[&str],
) -> Result<()> {
    let mut remaining: BTreeSet<_> = expected.iter().copied().collect();
    for lesson in book.lessons.iter().filter(|lesson| lesson.unit == unit) {
        let word = lesson
            .section
            .strip_prefix(prefix)
            .with_context(|| format!("{label} {unit} 缺词项名称"))?;
        let term = word.trim_end_matches('!').to_lowercase();
        ensure!(
            remaining.remove(word)
                && lesson
                    .lexical_review
                    .as_deref()
                    .is_none_or(|key| key == term)
                && vocabulary.has_assessed_pair(&term, &lesson.questions),
            "{label} {unit} 的 {word} 原页或专项题证不符"
        );
    }
    ensure!(remaining.is_empty(), "{label} {unit} 有缺项");
    Ok(())
}

pub fn english_yilin_primary_grade4_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE4_LOWER)?;
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE4_LOWER)
}

pub fn english_yilin_primary_grade5_upper(graph: &Catalog) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE5_UPPER)?;
    for lesson in &book.lessons {
        if matches!(lesson.unit.as_str(), "附录词汇" | "附录 A–Z" | "附录专名") {
            ensure!(
                lesson
                    .first_printed_page
                    .is_some_and(|page| (8..=107).contains(&page)),
                "译林版小学五上 {} 缺词表所列正文页码",
                lesson.section
            );
        }
    }
    check_yilin_numbered_activities(
        &book,
        &YILIN_PRIMARY_GRADE5_UPPER,
        Some("Unit 6 Getting along with others"),
        &["Unit 3 Hobbies", "Unit 6 Getting along with others"],
    )?;
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE5_UPPER)
}

pub fn english_yilin_primary_grade6_upper(graph: &Catalog) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE6_UPPER)?;
    check_yilin_numbered_activities(
        &book,
        &YILIN_PRIMARY_GRADE6_UPPER,
        None,
        &["Unit 1 Try your best", "Unit 6 Going green"],
    )?;
    let mut unit_wordlist = BTreeMap::new();
    let mut alphabetical = BTreeMap::new();
    for lesson in &book.lessons {
        let index = match lesson.unit.as_str() {
            "附录词汇" => Some(&mut unit_wordlist),
            "附录 A–Z" => Some(&mut alphabetical),
            "附录专名" => None,
            _ => continue,
        };
        let source = lesson
            .first_printed_page
            .filter(|page| (8..=107).contains(page))
            .with_context(|| format!("译林版小学六上 {} 缺词表所列正文页码", lesson.section))?;
        if let Some(index) = index {
            let (_, term) = lesson
                .section
                .rsplit_once(" · ")
                .with_context(|| format!("译林版小学六上 {} 缺词项名称", lesson.section))?;
            let core = lesson
                .unit_core
                .with_context(|| format!("译林版小学六上 {term} 缺核心词标记"))?;
            ensure!(
                index.insert(term, (source, core)).is_none(),
                "译林版小学六上 {term} 的索引重复"
            );
        }
    }
    ensure!(
        unit_wordlist == alphabetical
            && unit_wordlist.values().filter(|(_, core)| *core).count() == 71
            && unit_wordlist.get("last（上一个的）") == Some(&(10, true))
            && unit_wordlist.get("last（持续）") == Some(&(75, true)),
        "译林版小学六上两套词表的页码、核心词标记或 last 义项不符"
    );
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE6_UPPER)
}

pub fn english_yilin_primary_grade6_lower_2013(graph: &Catalog) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE6_LOWER_2013)?;
    let volume = &YILIN_PRIMARY_GRADE6_LOWER_2013;
    let unit_exercises = [
        (
            "Read and order",
            "Ask and answer",
            "Say and act",
            "Look and write",
            "Think and write",
        ),
        (
            "Match and say",
            "Think and write",
            "Pick and say",
            "Look and circle",
            "Listen and choose",
        ),
        (
            "True or false",
            "Read and write",
            "Do a survey",
            "Ask and answer",
            "Look and write",
        ),
        (
            "Think and write",
            "Look and say",
            "Play a game",
            "Read and circle",
            "Think and write",
        ),
        (
            "Match and say",
            "True or false",
            "Say and make",
            "Read and answer",
            "Listen and number",
        ),
        (
            "True or false",
            "Read and write",
            "Make and say",
            "Read and write",
            "Think and say",
        ),
        (
            "Match and say",
            "Read and write",
            "Play a game",
            "Think and write",
            "Ask and answer",
        ),
        (
            "Match and say",
            "Think and write",
            "Do a survey",
            "Listen and choose",
            "Think and write",
        ),
    ];
    for (index, ((unit, (first, _, _)), (story_a, story_b, fun, checkout_a, checkout_b))) in volume
        .units
        .iter()
        .copied()
        .filter(|(unit, _)| unit.starts_with("Unit "))
        .zip(unit_exercises)
        .enumerate()
    {
        let extra = if matches!(index, 1 | 7) {
            "Song time"
        } else {
            "Culture time"
        };
        let expected = [
            ("Story time".to_string(), 0, 1),
            (format!("Story time · {story_a}"), 2, 2),
            (format!("Story time · {story_b}"), 2, 2),
            ("Grammar time · 1".to_string(), 3, 3),
            ("Grammar time · 2".to_string(), 3, 3),
            (format!("Fun time · {fun}"), 4, 4),
            ("Sound time".to_string(), 5, 5),
            (extra.to_string(), 5, 5),
            ("Cartoon time".to_string(), 6, 7),
            (format!("Checkout time · {checkout_a}"), 8, 8),
            (format!("Checkout time · {checkout_b}"), 9, 9),
            ("Ticking time".to_string(), 9, 9),
        ];
        for (activity, start, end) in expected {
            ensure!(
                book.lessons.iter().any(|lesson| {
                    lesson.unit == unit
                        && lesson.activities == [activity.as_str()]
                        && lesson
                            .printed_pages
                            .iter()
                            .copied()
                            .eq(first + start..=first + end)
                }),
                "{} {unit} 缺原页对应活动 {activity}",
                volume.label
            );
        }
    }
    for lesson in book
        .lessons
        .iter()
        .filter(|lesson| !matches!(lesson.unit.as_str(), "附录词汇" | "附录 A–Z"))
    {
        let [activity] = lesson.activities.as_slice() else {
            anyhow::bail!("{} {} 缺独立活动标签", volume.label, lesson.section);
        };
        ensure!(
            lesson.classroom_evidence.is_some()
                && lesson.listening
                    == (matches!(activity.as_str(), "Sound time" | "Song time")
                        || activity.starts_with("Checkout time · Listen")),
            "{} {} 缺对应课堂或听力证据",
            volume.label,
            lesson.section
        );
    }
    for (unit, first) in [
        ("Project 1 Being a good student", 46),
        ("Project 2 A travel book", 88),
    ] {
        for (activity, page) in [
            ("Project A", first),
            ("Project B", first + 1),
            ("Project C", first + 1),
        ] {
            ensure!(
                book.lessons.iter().any(|lesson| {
                    lesson.unit == unit
                        && lesson.activities == [activity]
                        && lesson.printed_pages == [page]
                }),
                "{} {unit} 缺原页对应活动 {activity}",
                volume.label
            );
        }
    }
    for (section, page) in [("Story time", 59), ("Read and write · About Australia", 60)] {
        ensure!(
            book.lessons.iter().any(|lesson| {
                lesson.unit == "Unit 6 An interesting country"
                    && lesson.section == section
                    && lesson.printed_pages == [page]
            }),
            "{} 缺原有澳大利亚教材入口 {section}",
            volume.label
        );
    }
    check_yilin_wordlist_source_units(
        &book,
        volume.label,
        [25, 13, 7, 14, 7, 23, 13, 16],
        &[("stay（保持状态）", 4), ("stay（停留）", 7)],
    )?;
    check_english_textbook(graph, &book, volume)
}

fn check_yilin_numbered_activities(
    book: &EnglishTextbook,
    volume: &EnglishTextbookVolume,
    unit_without_wrap_c: Option<&str>,
    units_without_wrap_listening: &[&str],
) -> Result<()> {
    let unit_activities = [
        "Get ready 1",
        "Get ready 2",
        "Get ready 3",
        "Cartoon time A",
        "Cartoon time B",
        "Cartoon time C",
        "Story time A",
        "Story time B",
        "Story time C",
        "Grammar time A",
        "Grammar time B",
        "Wrap-up time A",
        "Wrap-up time B",
        "Wrap-up time C",
        "Sounds in focus 1",
        "Sounds in focus 2",
        "Assessment time",
    ];
    let project_activities = ["Project A", "Project B", "Project C", "Project D"];
    let mut by_unit = BTreeMap::<&str, BTreeSet<&str>>::new();
    for lesson in &book.lessons {
        for activity in &lesson.activities {
            let marked = by_unit.entry(&lesson.unit).or_default();
            let must_listen = matches!(
                activity.as_str(),
                "Get ready 2" | "Sounds in focus 1" | "Sounds in focus 2"
            ) || (activity == "Wrap-up time A"
                && !units_without_wrap_listening.contains(&lesson.unit.as_str()));
            ensure!(
                marked.insert(activity)
                    && lesson.classroom_evidence.is_some()
                    && (!must_listen || lesson.listening),
                "{} {} 的活动 {activity} 重复或缺课堂、听力证据",
                volume.label,
                lesson.section
            );
        }
    }
    for &(unit, _) in volume.units {
        let expected: &[_] = if unit.starts_with("Unit ") {
            &unit_activities
        } else if unit.starts_with("Project ") {
            &project_activities
        } else {
            &[]
        };
        let expected: BTreeSet<_> = expected
            .iter()
            .copied()
            .filter(|activity| Some(unit) != unit_without_wrap_c || *activity != "Wrap-up time C")
            .collect();
        let found = by_unit.remove(unit).unwrap_or_default();
        ensure!(
            found == expected,
            "{} {unit} 活动编号不符，缺 {:?}，多 {:?}",
            volume.label,
            expected.difference(&found).collect::<Vec<_>>(),
            found.difference(&expected).collect::<Vec<_>>()
        );
    }
    Ok(())
}

pub fn english_yilin_primary_grade5_lower(graph: &Catalog) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE5_LOWER)?;
    check_yilin_wordlist_source_units(
        &book,
        YILIN_PRIMARY_GRADE5_LOWER.label,
        [18, 18, 26, 15, 14, 18, 26, 18],
        &[("game（比赛）", 6), ("game（游戏）", 8)],
    )?;
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE5_LOWER)
}

fn check_yilin_wordlist_source_units(
    book: &EnglishTextbook,
    label: &str,
    expected_counts: [usize; 8],
    split_terms: &[(&str, u8)],
) -> Result<()> {
    let mut sources = BTreeMap::<_, [Option<u8>; 2]>::new();
    let mut counts = [0; 8];
    for lesson in &book.lessons {
        let index = match lesson.unit.as_str() {
            "附录词汇" => 0,
            "附录 A–Z" => 1,
            _ => continue,
        };
        let (_, term) = lesson
            .section
            .rsplit_once(" · ")
            .with_context(|| format!("{label} {} 缺词项名称", lesson.section))?;
        let unit = lesson
            .source_unit
            .filter(|unit| (1..=8).contains(unit))
            .with_context(|| format!("{label} {term} 缺词表所列单元"))?;
        ensure!(
            sources.entry(term).or_default()[index]
                .replace(unit)
                .is_none(),
            "{label} {term} 的单元出处重复"
        );
        if index == 0 {
            counts[usize::from(unit - 1)] += 1;
        }
    }
    ensure!(
        sources
            .values()
            .all(|[unit, alphabetical]| unit == alphabetical)
            && counts == expected_counts
            && split_terms
                .iter()
                .all(|(term, unit)| sources.get(term) == Some(&[Some(*unit), Some(*unit)])),
        "{label}两套词表的出处或单元词项数量不符"
    );
    Ok(())
}

pub fn english_yilin_primary_grade4_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE4_UPPER)?;
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE4_UPPER)
}

pub fn english_yilin_primary_grade3_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE3_UPPER)?;
    check_english_textbook(graph, &book, &YILIN_PRIMARY_GRADE3_UPPER)
}

pub fn english_yilin_primary_grade3_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_YILIN_GRADE3_LOWER)?;
    let volume = &YILIN_PRIMARY_GRADE3_LOWER;
    check_english_textbook_with_reference(graph, &book, volume, &[], |page, reference| {
        matches_textbook_image(volume.asset, page + volume.image_offset, reference)
            || (page == 25
                && matches_textbook_image(
                    "d87e8865-615a-4b3b-8d34-179b9fb33013.t/zh-CN/1750302874836",
                    page + volume.image_offset,
                    reference,
                ))
    })
}

pub fn english_jijiao_grade3_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE3_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE3_UPPER)
}

pub fn english_jijiao_grade3_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE3_LOWER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE3_LOWER)
}

pub fn english_jijiao_grade4_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE4_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE4_UPPER)
}

pub fn english_jijiao_grade4_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE4_LOWER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE4_LOWER)
}

pub fn english_jijiao_grade5_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE5_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE5_UPPER)
}

pub fn english_jijiao_grade6_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_PRIMARY_JIJIAO_GRADE6_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE6_UPPER)
}

pub fn english_jijiao_grade7_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_JIJIAO_GRADE7_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE7_UPPER)
}

pub fn english_jijiao_grade7_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_JIJIAO_GRADE7_LOWER)?;
    check_english_textbook_with_reference(
        graph,
        &book,
        &JIJIAO_GRADE7_LOWER,
        &[],
        |page, reference| {
            let image = page + JIJIAO_GRADE7_LOWER.image_offset;
            matches_textbook_image(JIJIAO_GRADE7_LOWER.asset, image, reference)
            // These pages also have verified images in the same edition's other official record.
            || matches!(page, 2 | 40 | 81 | 100 | 112)
                && matches_textbook_image(
                    "f0c5df3c-b649-4309-8ce5-455914d9f15c.t/zh-CN/1741659201243",
                    image,
                    reference,
                )
        },
    )
}

pub fn english_jijiao_grade9_upper(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_JIJIAO_GRADE9_UPPER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE9_UPPER)
}

pub fn english_jijiao_grade8_lower(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_JIJIAO_GRADE8_LOWER)?;
    check_english_textbook(graph, &book, &JIJIAO_GRADE8_LOWER)
}

fn check_english_pep_grade6_lower_2013(graph: &Catalog, json: &str) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(json)?,
        &ENGLISH_PEP_GRADE6_LOWER_2013,
    )
}

pub fn english_yilin_grade9_lower_2013(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_JUNIOR_YILIN_GRADE9_LOWER_2013)?,
        &ENGLISH_YILIN_GRADE9_LOWER_2013,
    )
}

pub fn english_yilin_grade9_upper_appendices(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_APPENDICES)?,
        &ENGLISH_YILIN_GRADE9_UPPER_APPENDICES,
    )
}

pub fn english_yilin_grade9_upper_workbook(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_WORKBOOK)?;
    check_yilin_workbook_layout(&book)?;
    check_english_textbook(graph, &book, &ENGLISH_YILIN_GRADE9_UPPER_WORKBOOK)
}

pub fn english_pep_grade8_upper_lexicon(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_PEP_GRADE8_UPPER_LEXICON)?;
    check_english_textbook(graph, &book, &ENGLISH_PEP_GRADE8_UPPER_LEXICON)
}

pub fn english_pep_grade8_lower_lexicon(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_PEP_GRADE8_LOWER_LEXICON)?;
    check_english_textbook(graph, &book, &ENGLISH_PEP_GRADE8_LOWER_LEXICON)
}

pub fn english_pep_grade8_upper_appendices(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_PEP_GRADE8_UPPER_APPENDICES)?;
    check_english_textbook(graph, &book, &ENGLISH_PEP_GRADE8_UPPER_APPENDICES)
}

pub fn english_pep_grade8_lower_appendices(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_JUNIOR_PEP_GRADE8_LOWER_APPENDICES)?;
    check_english_textbook(graph, &book, &ENGLISH_PEP_GRADE8_LOWER_APPENDICES)
}

pub fn english_pep_grade9_upper_appendices(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_JUNIOR_PEP_GRADE9_UPPER_APPENDICES)?,
        &ENGLISH_PEP_GRADE9_UPPER_APPENDICES,
    )
}

pub fn english_lujiao_grade8_upper(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_JUNIOR_LUJIAO_GRADE8_UPPER)?,
        &ENGLISH_LUJIAO_GRADE8_UPPER,
    )
}

pub fn english_shanghai_grade9_lower_2013(graph: &Catalog, vocabulary: &Audit) -> Result<usize> {
    let book: EnglishTextbook = serde_json::from_str(ENGLISH_JUNIOR_SHANGHAI_GRADE9_LOWER_2013)?;
    let count = check_english_textbook(graph, &book, &SHANGHAI_GRADE9_LOWER_2013)?;
    let unit_words: BTreeMap<_, _> = book
        .lessons
        .iter()
        .filter(|lesson| lesson.unit == "附录词汇")
        .map(|lesson| (lesson.section.as_str(), lesson))
        .collect();
    let mut pages = BTreeMap::<u16, usize>::new();
    let mut headwords = BTreeMap::<u16, BTreeSet<&str>>::new();
    let mut unit_reused = 0;
    let mut standard_reused = 0;
    let mut lexical_reused = 0;
    for lesson in &book.lessons {
        if lesson.unit != "附录初中总词表" {
            ensure!(
                lesson.review_of.is_none()
                    && lesson.canonical_review.is_none()
                    && lesson.lexical_review.is_none(),
                "{} 不属于初中总词表",
                lesson.section
            );
            continue;
        }
        let [page] = lesson.printed_pages.as_slice() else {
            bail!("{} 缺少唯一的初中总词表页码", lesson.section);
        };
        *pages.entry(*page).or_default() += 1;
        let term = lesson
            .section
            .strip_prefix("初中总词表 · ")
            .context("缺少初中总词表词项")?;
        let headword = term.split_once(" [").map_or(term, |(word, _)| word);
        headwords.entry(*page).or_default().insert(headword);
        if let Some(section) = lesson.review_of.as_deref() {
            let original = unit_words
                .get(section)
                .context("缺少被复用的单元词表入口")?;
            let (_, original_term) = original
                .section
                .rsplit_once(" · ")
                .context("缺少单元词项")?;
            ensure!(
                lesson.canonical_review.is_none()
                    && lesson.lexical_review.is_none()
                    && (original_term == term || term.strip_suffix(" [n]") == Some(original_term))
                    && original.topic == lesson.topic
                    && original.questions == lesson.questions,
                "{} 与单元词表的词项、知识点或题组不符",
                lesson.section
            );
            unit_reused += 1;
        } else if let Some(review) = &lesson.canonical_review {
            ensure!(
                lesson.lexical_review.is_none()
                    && term == review.term
                    && matches!(
                        review.volume.as_str(),
                        "附录3 · 二级词汇" | "附录3 · 三级词汇"
                    )
                    && graph.topics[&lesson.topic]
                        .editions
                        .iter()
                        .any(|placement| {
                            placement.name == COMPULSORY_EDITION
                                && placement.volume == review.volume
                                && placement.chapter.as_deref() == Some(term)
                                && placement.reference.as_deref() == Some(review.reference.as_str())
                                && placement.diagnostic_questions == lesson.questions
                        }),
                "{} 与现行课标词项、来源或题组不符",
                lesson.section
            );
            standard_reused += 1;
        } else if let Some(lexeme) = lesson.lexical_review.as_deref() {
            let optional_be = term
                .strip_prefix("(be) ")
                .zip(lexeme.strip_prefix("be "))
                .is_some_and(|(printed, indexed)| printed == indexed);
            ensure!(
                (term == lexeme || optional_be)
                    && vocabulary.has_assessed_pair(lexeme, &lesson.questions),
                "{} 与已核验的词汇题组不符",
                lesson.section
            );
            lexical_reused += 1;
        }
    }
    ensure!(
        pages.into_iter().eq((109..=129).zip([
            62, 67, 69, 63, 68, 67, 69, 72, 64, 65, 68, 62, 64, 73, 71, 70, 74, 69, 74, 62, 24,
        ])) && unit_reused == 178
            && standard_reused == 408
            && lexical_reused == 202,
        "沪教版九下总词表的逐页选练分布或复用数量不符"
    );
    ensure!(
        headwords
            .into_iter()
            .map(|(page, words)| (page, words.len()))
            .eq((109..=129).zip([
                62, 66, 69, 62, 67, 65, 67, 71, 63, 64, 66, 58, 61, 69, 69, 65, 68, 64, 72, 60, 24,
            ])),
        "沪教版九下初中总词表的逐页印刷词目数不符"
    );
    Ok(count)
}

// Check the separately published practice pages without changing the
// lesson index or the agreement between the unit and alphabetical word lists.
fn check_english_page_practice(
    graph: &Catalog,
    book: &EnglishTextbook,
    volume: &EnglishTextbookVolume,
    matches_reference: impl Fn(u16, &str) -> bool,
) -> Result<usize> {
    let (key, sections): (&str, &[(&str, &[u16])]) = match volume.asset {
        asset if asset == ENGLISH_LUJIAO_GRADE9.asset => (
            "lujiao-pep-wusi-nine-whole-distinct",
            &[
                ("Unit 1 Power of Ideas", &[2, 4, 12]),
                ("Unit 2 Beyond Earth", &[14, 16, 24]),
                ("Unit 3 Feel the Rhythm", &[26, 28, 36]),
                ("Unit 4 More than a Game", &[38, 40, 46, 48]),
                ("Unit 5 Let’s Celebrate!", &[52, 60]),
                ("Unit 6 A Look into the Past", &[62, 72]),
                ("Unit 7 A Taste of Art", &[76, 84]),
                ("Unit 8 Reduce, Reuse, Recycle", &[86, 96]),
                ("Unit 9 Travel Around", &[103, 104, 105, 106, 108]),
                ("Unit 10 Symbols of China", &[111, 114, 115, 116, 118, 120]),
                ("Unit 11 Open to New Beginnings", &[122, 132]),
                (
                    "Reading Plus",
                    &[133, 134, 135, 136, 137, 138, 140, 141, 142, 144, 148, 149],
                ),
                (
                    "Drama",
                    &[
                        151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163,
                    ],
                ),
                (
                    "Listening Scripts · 文字阅读",
                    &[
                        164, 165, 166, 167, 169, 170, 171, 172, 173, 174, 175, 176, 177,
                    ],
                ),
            ],
        ),
        asset if asset == FLTRP_SENIOR_REQUIRED1.asset => (
            "fltrp-required-one-distinct",
            &[
                ("Unit 1 A new start", &[2, 3, 5, 9, 11, 12, 13, 14, 15]),
                (
                    "Unit 2 Exploring English",
                    &[19, 21, 23, 25, 26, 27, 29, 31, 32],
                ),
                (
                    "Unit 3 Family matters",
                    &[34, 35, 36, 37, 41, 43, 44, 45, 47, 48],
                ),
                (
                    "Unit 4 Friends forever",
                    &[51, 52, 53, 57, 59, 60, 61, 62, 63, 64],
                ),
                (
                    "Unit 5 Into the wild",
                    &[67, 69, 73, 74, 75, 76, 77, 79, 80],
                ),
                (
                    "Unit 6 At one with nature",
                    &[83, 85, 87, 89, 91, 92, 93, 94, 95, 96],
                ),
                ("Projects", &[98, 100, 101]),
                ("Appendices", &[103]),
                ("Communication bank", &[105, 106, 107, 108, 109, 110]),
                (
                    "Learning aid",
                    &[
                        112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125,
                    ],
                ),
                (
                    "Junior high school language knowledge overview",
                    &[143, 144],
                ),
            ],
        ),
        asset if asset == FLTRP_SENIOR_REQUIRED2.asset => (
            "fltrp-required-two-distinct",
            &[
                ("Unit 1 Food for thought", &[3, 4, 9, 11, 12, 15]),
                ("Unit 2 Let’s celebrate!", &[19, 21, 25, 27, 28, 31]),
                ("Unit 3 On the move", &[35, 37, 41, 43, 44, 47]),
                ("Unit 4 Stage and screen", &[51, 53, 55, 59, 60, 63]),
                ("Unit 5 On the road", &[67, 69, 73, 75, 76, 79]),
                ("Unit 6 Earth first", &[83, 85, 87, 91, 92, 95]),
                ("Appendices", &[103]),
                (
                    "Learning aid",
                    &[113, 116, 119, 120, 121, 123, 124, 126, 128, 129, 131],
                ),
            ],
        ),
        asset if asset == ENGLISH_LUJIAO_GRADE8_UPPER.asset => (
            "ljpep-eight-upper-distinct",
            &[
                ("Unit 1 Time to Relax", &[2, 4, 7]),
                ("Unit 2 Stay Healthy", &[14, 16, 17, 19]),
                ("Unit 3 Growing Up", &[26, 28, 31]),
                ("Unit 4 The Wonders of Nature", &[38, 40, 43]),
                ("Unit 5 Nature’s Temper", &[50, 52, 55]),
                ("Unit 6 Crossing Cultures", &[62, 64, 67, 70]),
                ("Reading Plus", &[85, 87, 89, 90, 91, 92, 94]),
                ("Listening Scripts", &[97, 98, 99, 100, 101, 102, 103, 104]),
                ("Grammar", &[106, 107]),
            ],
        ),
        asset if asset == FLTRP_SENIOR_REQUIRED3.asset => (
            "fltrp-required-three-source",
            &[
                ("Unit 1 Knowing me, knowing you", &[3, 5, 9, 11, 12, 15]),
                ("Unit 2 Making a difference", &[19, 21, 25, 27, 28, 31]),
                ("Unit 3 The world of science", &[35, 37, 40, 43, 44, 47]),
                ("Unit 4 Amazing art", &[51, 53, 57, 59, 60, 63]),
                ("Unit 5 What an adventure!", &[67, 69, 73, 75, 76, 79]),
                ("Unit 6 Disaster and hope", &[83, 85, 89, 91, 92, 95]),
                (
                    "Learning aid",
                    &[115, 118, 120, 122, 124, 126, 127, 129, 130, 132, 133],
                ),
            ],
        ),
        asset if asset == FLTRP_SENIOR_SELECTIVE1.asset => (
            "fltrp-selective-one-source",
            &[
                ("Unit 1 Laugh out loud!", &[3, 4, 9, 11, 12, 15]),
                ("Unit 2 Onwards and upwards", &[19, 20, 24, 27, 28, 31]),
                ("Unit 3 Faster, higher, stronger", &[35, 36, 41, 43, 44, 47]),
                ("Unit 4 Meeting the muse", &[51, 52, 57, 59, 60, 63]),
                ("Unit 5 Revealing nature", &[67, 68, 73, 75, 76, 79]),
                ("Unit 6 Nurturing nature", &[83, 84, 88, 89, 91, 92, 95]),
                (
                    "Learning aid",
                    &[106, 108, 110, 112, 114, 116, 118, 120, 123, 125],
                ),
            ],
        ),
        asset if asset == FLTRP_SENIOR_SELECTIVE2.asset => (
            "fltrp-selective-two-source",
            &[
                ("Unit 1 Growing up", &[3, 4, 9, 11, 12, 15]),
                ("Unit 2 Improving yourself", &[19, 20, 25, 27, 28, 31]),
                ("Unit 3 Times change!", &[35, 36, 41, 43, 44, 47]),
                ("Unit 4 Breaking boundaries", &[51, 52, 57, 59, 60, 63]),
                ("Unit 5 A delicate world", &[67, 68, 71, 75, 76, 79]),
                ("Unit 6 Survival", &[83, 84, 89, 91, 92, 95]),
                (
                    "Learning aid",
                    &[106, 109, 110, 114, 116, 118, 121, 123, 125],
                ),
            ],
        ),
        asset if asset == FLTRP_SENIOR_SELECTIVE3.asset => (
            "fltrp-selective-three-source",
            &[
                ("Unit 1 Face values", &[3, 4, 8, 11, 12, 15]),
                ("Unit 2 A life’s work", &[19, 20, 25, 27, 28, 31]),
                ("Unit 3 War and peace", &[35, 36, 40, 43, 44, 47]),
                ("Unit 4 A glimpse of the future", &[51, 52, 56, 59, 60, 63]),
                ("Unit 5 Learning from nature", &[67, 68, 73, 75, 76, 79]),
                ("Unit 6 Nature in words", &[83, 84, 89, 91, 92, 95]),
                ("Learning aid", &[109, 112, 116, 119, 124]),
            ],
        ),
        asset if asset == FLTRP_SENIOR_SELECTIVE4.asset => (
            "fltrp-selective-four-source",
            &[
                ("Unit 1 Looking forwards", &[3, 4, 11, 12, 15]),
                ("Unit 2 Lessons in life", &[19, 20, 24, 27, 28, 31]),
                ("Unit 3 The world meets China", &[35, 36, 41, 43, 44, 47]),
                ("Unit 4 Everyday economics", &[51, 52, 57, 59, 60, 63]),
                ("Unit 5 Into the unknown", &[67, 68, 72, 75, 76, 79]),
                ("Unit 6 Space and beyond", &[83, 84, 89, 91, 92, 95]),
                (
                    "Learning aid",
                    &[107, 112, 116, 118, 121, 123, 125, 127, 130, 133],
                ),
            ],
        ),
        asset if asset == SHANGHAI_GRADE9_LOWER_2013.asset => (
            "she54-nine-lower-distinct",
            &[
                ("Unit 1 Great explorations", &[2, 4, 5, 9, 12, 15]),
                ("Unit 2 Culture shock", &[18, 20, 21, 25, 32]),
                ("Unit 3 The environment", &[34, 36, 37, 40, 41, 44, 47]),
                ("Unit 4 Natural disasters", &[50, 52, 53, 56, 64]),
                ("Unit 5 Sport", &[66, 68, 69, 73, 79]),
                ("Unit 6 Caring for your health", &[82, 84, 85, 89, 96]),
            ],
        ),
        _ => return Ok(0),
    };
    let mut pending = BTreeMap::new();
    for &(unit, pages) in sections {
        for &page in pages {
            ensure!(
                pending.insert(page, unit).is_none(),
                "{}重复登记专练第{page}页",
                volume.label
            );
        }
    }
    let count = pending.len();
    for topic in graph.topics.values() {
        for entry in &topic.editions {
            if entry.name != book.edition || entry.volume != book.volume {
                continue;
            }
            let Some(unit) = entry
                .unit
                .as_deref()
                .and_then(|s| s.strip_suffix(" · 原页专练"))
            else {
                continue;
            };
            let (page, marker) = if unit == "Appendices"
                && entry.location.starts_with("附录扉页序103（")
            {
                (103, " · 扉页序103 · ".to_string())
            } else {
                let page = entry
                    .location
                    .strip_prefix("印刷第")
                    .and_then(|s| s.split_once('页'))
                    .and_then(|(n, _)| n.parse::<u16>().ok())
                    .with_context(|| format!("{}原页专练缺印刷页 {}", volume.label, topic.id))?;
                (page, format!(" · 第{page}页 · "))
            };
            ensure!(
                pending.remove(&page) == Some(unit)
                    && entry.grade == Some(volume.grade)
                    && entry.band.as_deref() == Some(volume.band)
                    && entry.grade_range.is_none()
                    && entry.reader.as_deref() == Some(book.reader.as_str())
                    && entry.reference.as_deref().is_some_and(|url| {
                        matches_reference(page, url)
                            || (volume.asset == SHANGHAI_GRADE9_LOWER_2013.asset
                                && volume.asset.split_once(".t/").is_some_and(|(id, _)| {
                                    let file_page = page + volume.image_offset;
                                    url == format!(
                                        "https://jks-ai.bdfz.net/pdf/{id}#page={file_page}"
                                    )
                                }))
                    })
                    && entry
                        .chapter
                        .as_deref()
                        .is_some_and(|title| title.contains(&marker)),
                "{}第{page}页原页专练的页码、单元或入口不符",
                volume.label
            );
            let stem = format!("{}.{key}-p{page}", topic.id);
            ensure!(entry.diagnostic_questions.len() == 2, "{stem} 缺题组");
            for (id, mode) in entry.diagnostic_questions.iter().zip(["basic", "transfer"]) {
                ensure!(
                    *id == format!("{stem}-{mode}")
                        && graph.questions.get(id).is_some_and(|q| {
                            q.topic == topic.id && !q.preview && q.transfer == (mode == "transfer")
                        }),
                    "{stem} 题号或题型不符 {id}"
                );
            }
        }
    }
    ensure!(
        pending.is_empty(),
        "{}缺少原页专练 {pending:?}",
        volume.label
    );
    Ok(count)
}

pub fn english_lujiao_grade9(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_JUNIOR_LUJIAO_GRADE9)?,
        &ENGLISH_LUJIAO_GRADE9,
    )
}

pub fn english_fltrp_senior_required1(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_REQUIRED1)?,
        &FLTRP_SENIOR_REQUIRED1,
    )
}

pub fn english_fltrp_senior_required2(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_REQUIRED2)?,
        &FLTRP_SENIOR_REQUIRED2,
    )
}

pub fn english_fltrp_senior_required3(graph: &Catalog) -> Result<usize> {
    let book = serde_json::from_str(ENGLISH_SENIOR_FLTRP_REQUIRED3)?;
    let count = check_english_textbook(graph, &book, &FLTRP_SENIOR_REQUIRED3)?;
    let mut pages = BTreeMap::new();
    let mut terms = BTreeSet::new();
    for lesson in &book.lessons {
        if lesson.unit != "附录不规则动词" {
            ensure!(
                lesson.irregular.is_none(),
                "{} 不属于动词形式表",
                lesson.section
            );
            continue;
        }
        let forms = lesson.irregular.as_ref().context("不规则动词缺形式表")?;
        let [page] = lesson.printed_pages.as_slice() else {
            bail!("{} 需对应一个印刷页", lesson.section);
        };
        *pages.entry(*page).or_insert(0) += 1;
        let modal = matches!(forms.term.as_str(), "can" | "may" | "shall" | "will");
        ensure!(
            terms.insert(forms.term.as_str())
                && lesson.section == format!("不规则动词 · {}", forms.term)
                && !forms.past.is_empty()
                && forms.participle.is_empty() == modal,
            "{} 的动词形式缺失或重复",
            lesson.section
        );
        let transfer = if modal {
            &forms.past
        } else {
            &forms.participle
        };
        for (question, expected) in lesson.questions.iter().zip([&forms.past, transfer]) {
            let AnswerKey::Text {
                accepted,
                case_sensitive,
            } = &graph.questions[question].key
            else {
                bail!("{question} 需接受原表的文本词形");
            };
            ensure!(
                !case_sensitive
                    && accepted.iter().collect::<BTreeSet<_>>()
                        == expected.iter().collect::<BTreeSet<_>>(),
                "{question} 的可接受词形与教材形式表不符"
            );
        }
    }
    ensure!(
        pages
            .into_iter()
            .eq([(150, 26), (151, 26), (152, 26), (153, 25)]),
        "必修第三册不规则动词分布与原页不符"
    );
    Ok(count)
}

pub fn english_fltrp_senior_selective1(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_SELECTIVE1)?,
        &FLTRP_SENIOR_SELECTIVE1,
    )
}

pub fn english_fltrp_senior_selective2(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_SELECTIVE2)?,
        &FLTRP_SENIOR_SELECTIVE2,
    )
}

pub fn english_fltrp_senior_selective3(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_SELECTIVE3)?,
        &FLTRP_SENIOR_SELECTIVE3,
    )
}

pub fn english_fltrp_senior_selective4(graph: &Catalog) -> Result<usize> {
    check_english_textbook(
        graph,
        &serde_json::from_str(ENGLISH_SENIOR_FLTRP_SELECTIVE4)?,
        &FLTRP_SENIOR_SELECTIVE4,
    )
}

fn check_yilin_workbook_layout(book: &EnglishTextbook) -> Result<()> {
    let units = ENGLISH_YILIN_GRADE9_UPPER_WORKBOOK.units;
    let mut sections = BTreeMap::<(usize, &str), BTreeSet<&str>>::new();
    for lesson in &book.lessons {
        let task = lesson
            .workbook
            .as_ref()
            .with_context(|| format!("{} 缺 Workbook 原题编号", lesson.section))?;
        let exercise = task.exercise.as_str();
        let unit = units
            .iter()
            .position(|(name, _)| *name == lesson.unit)
            .with_context(|| format!("未知 Workbook 单元 {}", lesson.unit))?;
        let &(_, offset, pages) = YILIN_WORKBOOK_SECTIONS
            .iter()
            .find(|&&(code, _, _)| code == exercise)
            .with_context(|| format!("未知 Workbook 原题编号 {exercise}"))?;
        let (_, (unit_start, _, _)) = units[unit];
        let first = unit_start + offset;
        let whole_classroom_task = matches!(exercise, "B2" | "C2");
        let personal_response = exercise == "C1"
            && task.items.iter().any(|item| {
                matches!(
                    (unit + 1, item.as_str()),
                    (2, "7") | (4, "3" | "4") | (5 | 8, "6")
                )
            });
        let classroom = task.classroom_evidence.as_deref();
        ensure!(
            lesson
                .section
                .starts_with(&format!("{} · {exercise} · ", lesson.unit))
                && lesson
                    .printed_pages
                    .iter()
                    .copied()
                    .eq(first..first + pages)
                && (whole_classroom_task == task.items.is_empty())
                && (!(whole_classroom_task || personal_response) || classroom.is_some())
                && classroom.is_none_or(|evidence| !evidence.trim().is_empty()),
            "{} 的 Workbook 页码、小题编号或课堂证据无效",
            lesson.section
        );
        ensure!(
            !whole_classroom_task || !sections.contains_key(&(unit, exercise)),
            "{} 的 Workbook 课堂任务重复登记",
            lesson.section
        );
        let covered = sections.entry((unit, exercise)).or_default();
        for item in &task.items {
            ensure!(
                covered.insert(item),
                "{} 重复登记 Workbook 小题 {item}",
                lesson.section
            );
        }
    }
    for (unit, count_row) in YILIN_WORKBOOK_ITEMS.iter().enumerate() {
        for (&(exercise, _, _), &count) in YILIN_WORKBOOK_SECTIONS.iter().zip(count_row) {
            let expected: BTreeSet<_> = if unit == 2 && exercise == "C1" {
                ('a'..='f').map(|item| item.to_string()).collect()
            } else {
                (1..=count).map(|item| item.to_string()).collect()
            };
            ensure!(
                sections.get(&(unit, exercise)).is_some_and(|items| {
                    items
                        .iter()
                        .copied()
                        .eq(expected.iter().map(String::as_str))
                }),
                "{} {exercise} 的 Workbook 小题未完整登记",
                units[unit].0
            );
        }
    }
    Ok(())
}

fn check_english_textbook(
    graph: &Catalog,
    book: &EnglishTextbook,
    volume: &EnglishTextbookVolume,
) -> Result<usize> {
    check_english_textbook_with_reference(graph, book, volume, &[], |page, reference| {
        matches_textbook_image(volume.asset, page + volume.image_offset, reference)
    })
}

fn check_english_textbook_with_reference(
    graph: &Catalog,
    book: &EnglishTextbook,
    volume: &EnglishTextbookVolume,
    unavailable_pages: &[u16],
    matches_reference: impl Fn(u16, &str) -> bool,
) -> Result<usize> {
    let label = volume.label;
    ensure!(
        book.edition == volume.edition
            && book.volume == volume.title
            && book.source == volume.source
            && book.reader == volume.reader,
        "{label}的册次、课标或原书版本不符"
    );
    let standards: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(include_str!("../content/standards/english.json"))?;
    let requirements: BTreeMap<_, _> = standards[&book.source]
        .iter()
        .map(|row| (row.section.as_str(), row))
        .collect();
    let units: BTreeMap<_, _> = volume.units.iter().copied().collect();
    let mut by_unit = BTreeMap::<_, (usize, BTreeSet<u16>)>::new();
    let mut unique = BTreeSet::new();
    let mut words = BTreeMap::new();
    let mut alphabetical = BTreeMap::new();
    let mut names_in_unit_wordlist = BTreeMap::new();
    let mut wordlist_pages = BTreeMap::<u16, usize>::new();
    for lesson in &book.lessons {
        let section = lesson.section.as_str();
        let unit = lesson.unit.as_str();
        let &(start, end, _) = units
            .get(unit)
            .with_context(|| format!("未知 {label} 栏目 {unit}"))?;
        let first = *lesson
            .printed_pages
            .first()
            .with_context(|| format!("{section} 缺印刷页"))?;
        ensure!(
            !section.trim().is_empty()
                && !lesson.outcome.trim().is_empty()
                && lesson
                    .classroom_evidence
                    .as_deref()
                    .is_none_or(|evidence| !evidence.trim().is_empty())
                && unique.insert((unit, section))
                && lesson
                    .printed_pages
                    .iter()
                    .all(|page| (start..=end).contains(page))
                && lesson
                    .printed_pages
                    .windows(2)
                    .all(|pair| pair[0] + 1 == pair[1])
                && matches_reference(first, &lesson.reference),
            "{label} {section} 的栏目或原页不符"
        );
        let checked = by_unit.entry(unit).or_default();
        checked.0 += 1;
        checked.1.extend(&lesson.printed_pages);

        let topic = graph
            .topics
            .get(&lesson.topic)
            .with_context(|| format!("{section} 缺知识点"))?;
        // An explicit placement establishes the textbook grade within the same school band.
        ensure!(
            topic.subject == "英语"
                && topic.source == book.source
                && (topic.band == volume.band
                    || (topic.band == "小学" && topic.grade <= volume.grade))
                && topic.editions.iter().any(|placement| {
                    placement.name == book.edition
                        && placement.volume == book.volume
                        && placement.band.as_deref() == Some(volume.band)
                        && placement.grade == Some(volume.grade)
                        && placement.grade_range.is_none()
                        && placement.unit.as_deref() == Some(unit)
                        && placement.chapter.as_deref() == Some(section)
                        && placement.reference.as_deref() == Some(lesson.reference.as_str())
                        && placement.reader.as_deref() == Some(book.reader.as_str())
                        && placement.diagnostic_questions == lesson.questions
                }),
            "{label} {section} 的知识点或选练入口不符"
        );
        for (id, transfer) in lesson.questions.iter().zip([false, true]) {
            let question = graph
                .questions
                .get(id)
                .with_context(|| format!("{section} 缺题 {id}"))?;
            ensure!(
                question.topic == topic.id
                    && !question.preview
                    && question.transfer == transfer
                    && ((!lesson.listening
                        && unit != "附录语音"
                        && lesson
                            .workbook
                            .as_ref()
                            .is_none_or(|task| task.exercise != "B1"))
                        || question.audio.is_some()),
                "{label} {section} 的题型、音频或知识点不符 {id}"
            );
        }
        for requirement in &lesson.requirements {
            ensure!(
                requirements.get(requirement.as_str()).is_some_and(|row| {
                    row.topics
                        .as_ref()
                        .is_some_and(|topics| topics.contains(&topic.id))
                        && lesson.questions.iter().all(|id| row.questions.contains(id))
                }),
                "{label} {section} 的课标题证不符 {requirement}"
            );
        }
        let word_index = match unit {
            "附录词汇" => &mut words,
            "附录 A–Z" => &mut alphabetical,
            "附录专名" if !volume.wordlist_name_pages.is_empty() => &mut names_in_unit_wordlist,
            _ => continue,
        };
        if !volume.wordlist_pages.is_empty() {
            ensure!(
                lesson.printed_pages.len() == 1,
                "{label}词项 {section} 需要定位到唯一印刷页"
            );
            *wordlist_pages.entry(first).or_default() += 1;
        }
        let (_, term) = section
            .rsplit_once(" · ")
            .with_context(|| format!("{section} 缺逐词定位"))?;
        ensure!(
            word_index
                .insert(
                    term,
                    (&lesson.topic, &lesson.questions, lesson.first_printed_page)
                )
                .is_none(),
            "{label} {unit} 重复索引 {term}"
        );
    }
    for (&unit, &(start, end, count)) in &units {
        ensure!(
            by_unit.get(unit).is_some_and(|(actual, pages)| {
                let expected_pages = if unit == "附录专名" && !volume.wordlist_name_pages.is_empty()
                {
                    pages
                        .iter()
                        .copied()
                        .eq(volume.wordlist_name_pages.iter().copied())
                } else {
                    pages
                        .iter()
                        .copied()
                        .eq((start..=end).filter(|page| !unavailable_pages.contains(page)))
                };
                *actual == count && expected_pages
            }),
            "{label} {unit} 存在未覆盖的印刷页或栏目"
        );
    }
    ensure!(
        wordlist_pages
            .into_iter()
            .eq(volume.wordlist_pages.iter().copied()),
        "{label}单元词表或 A–Z 的逐页词项数量不符"
    );
    let practice_count = check_english_page_practice(graph, book, volume, &matches_reference)?;
    // Supplementary reading reuses a unit but has its own pair of questions.
    let expected_readings = match volume.asset {
        a if a == ENGLISH_PEP_GRADE6_LOWER_2013.asset => 7,
        a if a == ENGLISH_YILIN_GRADE9_LOWER_2013.asset => 5,
        a if a == YILIN_PRIMARY_GRADE5_UPPER.asset
            || a == YILIN_PRIMARY_GRADE5_LOWER.asset
            || a == YILIN_PRIMARY_GRADE6_UPPER.asset =>
        {
            16
        }
        a if a == YILIN_PRIMARY_GRADE6_LOWER_2013.asset => 15,
        _ => 0,
    };
    let mut readings = BTreeSet::new();
    // A second catalog resource can share the printed edition and volume.
    // Keep its verified page pairs separate from this reader's lesson count.
    #[derive(Deserialize)]
    struct ParallelPage {
        book: String,
        name: String,
        volume: String,
        topic: String,
        grade: u8,
        reference: String,
        questions: [String; 2],
    }
    let mut parallel: Vec<ParallelPage> = serde_json::from_str(include_str!(
        "../content/textbooks/english-parallel-pages.json"
    ))?;
    parallel.extend(serde_json::from_str::<Vec<ParallelPage>>(include_str!(
        "../content/textbooks/english-parallel-pages-r656.json"
    ))?);
    parallel.retain(|page| page.name == book.edition && page.volume == book.volume);
    let mut placement_count = 0;
    for (topic, placement) in graph
        .topics
        .values()
        .flat_map(|topic| topic.editions.iter().map(move |p| (topic, p)))
        .filter(|(_, p)| p.name == book.edition && p.volume == book.volume)
    {
        if let Some(i) = parallel.iter().position(|page| {
            placement.reference.as_deref() == Some(page.reference.as_str())
                && topic.id == page.topic
        }) {
            let page = parallel.swap_remove(i);
            let reader = format!(
                "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={}&catalogType=tchMaterial&subCatalog=dzjc",
                page.book
            );
            ensure!(
                reader != book.reader
                    && placement.reader.as_deref() == Some(reader.as_str())
                    && placement.grade == Some(page.grade)
                    && topic.grade == page.grade
                    && placement.diagnostic_questions == page.questions,
                "{label} 另册原页或题组不匹配"
            );
            continue;
        }
        let unit = placement.unit.as_deref().unwrap_or_default();
        if let Some(parent) = unit.strip_suffix(" · 原创迁移练习") {
            // Supplemental pairs must point back to an existing textbook placement.
            // They do not increase the number of lessons in the publisher's index.
            let page = placement
                .location
                .strip_prefix("印刷第")
                .and_then(|s| s.split_once('页'))
                .and_then(|(n, _)| n.trim().parse::<u16>().ok())
                .with_context(|| format!("{label} {unit} 缺印刷页"))?;
            ensure!(
                placement.grade == Some(volume.grade)
                    && placement.diagnostic_questions.len() == 2
                    && placement.location.contains("原创迁移练习：")
                    && placement
                        .reference
                        .as_deref()
                        .is_some_and(|url| matches_reference(page, url))
                    && graph
                        .topics
                        .values()
                        .flat_map(|t| &t.editions)
                        .any(|original| {
                            original.name == placement.name
                                && original.volume == placement.volume
                                && original.unit.as_deref() == Some(parent)
                                && original.reference == placement.reference
                                && original.grade == placement.grade
                                && original.diagnostic_questions.len() == 2
                        }),
                "{label} {unit} 第{page}页缺原教材题组或定位不符"
            );
            continue;
        }
        let related = unit.strip_suffix(" · 关联阅读");
        let paged = unit.split_once(" · 分页阅读第");
        if let Some(parent) = related.or_else(|| paged.map(|(name, _)| name)) {
            let page = placement
                .location
                .strip_prefix("印刷第")
                .and_then(|s| s.split_once('页'))
                .and_then(|(n, _)| n.parse::<u16>().ok())
                .with_context(|| format!("{label} {unit} 缺印刷页"))?;
            ensure!(
                units
                    .get(parent)
                    .is_some_and(|&(first, last, _)| (first..=last).contains(&page))
                    && paged.is_none_or(|(_, suffix)| suffix == format!("{page}页"))
                    && readings.insert(page)
                    && placement.diagnostic_questions.len() == 2
                    && placement.reader.as_deref() == Some(volume.reader)
                    && placement
                        .reference
                        .as_deref()
                        .is_some_and(|url| matches_reference(page, url)),
                "{label} {unit} 第{page}页阅读与原册不匹配"
            );
        } else if !volume.indexed_units_only || units.contains_key(unit) {
            placement_count += 1;
        }
    }
    ensure!(
        readings.len() == expected_readings,
        "{label}关联阅读数量不符"
    );
    ensure!(parallel.is_empty(), "{label} 缺另册原页");
    for term in volume.alphabetical_only {
        ensure!(
            alphabetical.remove(term).is_some() && !words.contains_key(term),
            "{label} A–Z 独有词项 {term} 的定位不符"
        );
    }
    ensure!(
        words == alphabetical
            && names_in_unit_wordlist
                .keys()
                .all(|term| !words.contains_key(term))
            && placement_count == book.lessons.len() + practice_count,
        "{label}词表和 A–Z 的题组或教材入口不匹配"
    );
    Ok(book.lessons.len())
}

pub const CHINESE_PRIMARY_PEP_GRADE1_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade1-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE1_LOWER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade1-lower.json");
pub const CHINESE_PRIMARY_PEP_GRADE2_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade2-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE2_LOWER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade2-lower.json");
pub const CHINESE_PRIMARY_PEP_GRADE3_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade3-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE3_LOWER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade3-lower.json");
pub const CHINESE_PRIMARY_PEP_GRADE4_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade4-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE4_LOWER_2019: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade4-lower-2019.json");
pub const CHINESE_PRIMARY_PEP_GRADE5_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade5-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE5_LOWER_2019: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade5-lower-2019.json");
pub const CHINESE_PRIMARY_PEP_GRADE6_UPPER: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade6-upper.json");
pub const CHINESE_PRIMARY_PEP_GRADE6_LOWER_2019: &str =
    include_str!("../content/textbooks/chinese-primary-pep-grade6-lower-2019.json");
pub const CHINESE_JUNIOR_PEP_GRADE7_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade7-upper.json");
pub const CHINESE_JUNIOR_PEP_GRADE7_LOWER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade7-lower.json");
pub const CHINESE_JUNIOR_PEP_GRADE8_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade8-upper.json");
pub const CHINESE_JUNIOR_PEP_GRADE8_LOWER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade8-lower.json");
pub const CHINESE_JUNIOR_PEP_GRADE9_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade9-upper.json");
pub const CHINESE_JUNIOR_PEP_GRADE9_LOWER_2018: &str =
    include_str!("../content/textbooks/chinese-junior-pep-grade9-lower-2018.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade6-upper.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_LOWER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade6-lower.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade7-upper.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_LOWER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade7-lower.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade8-upper.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_LOWER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade8-lower.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_UPPER: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade9-upper.json");
pub const CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_LOWER_2019: &str =
    include_str!("../content/textbooks/chinese-junior-pep-five-four-grade9-lower-2019.json");

const CHINESE_COMPULSORY_REVISED_EDITION: &str = "统编语文（义教修订教材）";
const CHINESE_FIVE_FOUR_REVISED_EDITION: &str = "统编语文（五四学制·义教修订教材）";

struct ChineseCompulsoryPepVolume {
    edition: &'static str,
    title: &'static str,
    resource: &'static str,
    revision: &'static str,
    image_offset: u16,
    grade: u8,
    topic_grades: [u8; 2],
    practice_tables: &'static [(
        ChinesePrimaryPracticeKind,
        &'static [ChinesePrimaryPracticePage],
    )],
    // Unit name, printed extent, practice entrances, lesson kind and lesson count.
    units: &'static [(&'static str, PrintedPageSpan, usize, &'static str, usize)],
}

const CHINESE_PRIMARY_GRADE1_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "一年级上册",
    resource: "1c73b348-e8b6-47d6-84b0-6dbacbe28268",
    revision: "1787022982266",
    image_offset: 5,
    grade: 1,
    topic_grades: [1, 2],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(105, 75, 0), (106, 132, 1), (107, 77, 3)],
        ),
        (ChinesePrimaryPracticeKind::Writing, &[(108, 100, 0)]),
        (ChinesePrimaryPracticeKind::Stroke, &[(109, 32, 0)]),
        (ChinesePrimaryPracticeKind::Radical, &[(110, 29, 0)]),
    ],
    units: &[
        ("入学教育", (2, 7), 4, "入学活动", 4),
        ("第一单元 识字", (8, 19), 12, "识字课", 4),
        ("第二单元 汉语拼音", (20, 31), 9, "拼音课", 4),
        ("第三单元 汉语拼音", (32, 44), 10, "拼音课", 5),
        ("第四单元 汉语拼音", (45, 59), 9, "拼音课", 5),
        ("第五单元 阅读", (60, 72), 11, "课文", 4),
        ("第六单元 识字", (73, 83), 10, "识字课", 4),
        ("第七单元 阅读", (84, 94), 9, "课文", 3),
        ("第八单元 阅读", (95, 104), 11, "课文", 3),
        ("附表", (105, 110), 4, "附表", 4),
    ],
};

const CHINESE_PRIMARY_GRADE1_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "一年级下册",
    resource: "b87e153f-a64c-451a-aa6c-6ed9ac7d6821",
    revision: "1772437264666",
    image_offset: 5,
    grade: 1,
    topic_grades: [1, 4],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(114, 114, 0), (115, 162, 4), (116, 143, 5)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(117, 66, 0), (118, 78, 0), (119, 56, 0)],
        ),
        (ChinesePrimaryPracticeKind::Radical, &[(120, 34, 0)]),
    ],
    units: &[
        ("第一单元 识字", (2, 15), 13, "识字课", 4),
        ("第二单元 阅读", (16, 25), 10, "课文", 3),
        ("第三单元 阅读", (26, 38), 11, "课文", 3),
        ("第四单元 阅读", (39, 47), 10, "课文", 3),
        ("第五单元 识字", (48, 60), 10, "识字课", 4),
        ("第六单元 阅读", (61, 77), 12, "课文", 4),
        ("第七单元 阅读", (78, 97), 13, "课文", 4),
        ("第八单元 阅读", (98, 113), 11, "课文", 3),
        ("附表", (114, 120), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE2_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "二年级上册",
    resource: "2ce8f153-7bff-4c97-b6db-9aac414fea19",
    revision: "1787022982823",
    image_offset: 5,
    grade: 2,
    topic_grades: [1, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[
                (108, 85, 6),
                (109, 120, 3),
                (110, 122, 8),
                (111, 113, 3),
                (112, 42, 2),
            ],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(113, 73, 0), (114, 111, 0), (115, 66, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Word,
            &[(116, 67, 0), (117, 109, 0), (118, 60, 0)],
        ),
    ],
    units: &[
        ("第一单元 阅读", (1, 15), 12, "课文", 3),
        ("第二单元 识字", (16, 27), 8, "识字课", 4),
        ("第三单元 阅读", (28, 38), 13, "课文", 3),
        ("第四单元 阅读", (39, 53), 16, "课文", 4),
        ("第五单元 阅读", (54, 66), 12, "课文", 3),
        ("第六单元 阅读", (67, 80), 10, "课文", 4),
        ("第七单元 阅读", (81, 94), 13, "课文", 3),
        ("第八单元 阅读", (95, 107), 13, "课文", 3),
        ("附表", (108, 118), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE2_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "二年级下册",
    resource: "0f93b83e-b3c2-4a5d-8acd-ea460ab962d4",
    revision: "1772437265301",
    image_offset: 5,
    grade: 2,
    topic_grades: [1, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(113, 106, 2), (114, 109, 3), (115, 149, 4), (116, 101, 6)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(117, 89, 0), (118, 100, 0), (119, 61, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Word,
            &[(120, 70, 0), (121, 81, 0), (122, 89, 0)],
        ),
    ],
    units: &[
        ("第一单元 阅读", (1, 14), 14, "课文", 4),
        ("第二单元 阅读", (15, 28), 13, "课文", 3),
        ("第三单元 识字", (29, 41), 11, "识字课", 4),
        ("第四单元 阅读", (42, 54), 11, "课文", 3),
        ("第五单元 阅读", (55, 68), 12, "课文", 3),
        ("第六单元 阅读", (69, 83), 13, "课文", 4),
        ("第七单元 阅读", (84, 99), 12, "课文", 4),
        ("第八单元 阅读", (100, 112), 13, "课文", 3),
        ("附表", (113, 122), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE3_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "三年级上册",
    resource: "837f368e-fd4e-404a-ae3f-342d75bc0227",
    revision: "1787022983413",
    image_offset: 5,
    grade: 3,
    topic_grades: [1, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(114, 91, 0), (115, 89, 0), (116, 70, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(109, 96, 7), (110, 135, 16), (111, 46, 4)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(112, 158, 0), (113, 92, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 12), 12, "课文", 3),
        ("第二单元", (13, 26), 15, "课文", 4),
        ("第三单元", (27, 44), 11, "课文", 3),
        ("第四单元", (45, 58), 12, "课文", 3),
        ("第五单元", (59, 68), 7, "课文", 2),
        ("第六单元", (69, 82), 11, "课文", 4),
        ("第七单元", (83, 94), 14, "课文", 3),
        ("第八单元", (95, 108), 12, "课文", 4),
        ("附表", (109, 116), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE3_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "三年级下册",
    resource: "8e107655-5128-451f-84e5-d158725c537b",
    revision: "1772437266029",
    image_offset: 5,
    grade: 3,
    topic_grades: [1, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(116, 87, 0), (117, 95, 0), (118, 89, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(111, 110, 9), (112, 121, 10), (113, 43, 5)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(114, 148, 0), (115, 102, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 14), 15, "课文", 4),
        ("第二单元", (15, 32), 16, "课文", 4),
        ("第三单元", (33, 42), 10, "课文", 3),
        ("第四单元", (43, 56), 16, "课文", 4),
        ("第五单元", (57, 68), 8, "课文", 2),
        ("第六单元", (69, 82), 12, "课文", 4),
        ("第七单元", (83, 94), 10, "课文", 3),
        ("第八单元", (95, 110), 14, "课文", 3),
        ("附表", (111, 118), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE4_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "四年级上册",
    resource: "5cd7e623-5c38-4602-871a-3fba8a551db2",
    revision: "1787022983961",
    image_offset: 5,
    grade: 4,
    topic_grades: [1, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(127, 81, 0), (128, 90, 0), (129, 49, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(122, 103, 8), (123, 134, 7), (124, 28, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(125, 146, 0), (126, 104, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 12), 15, "课文", 3),
        ("第二单元", (13, 32), 13, "课文", 4),
        ("第三单元", (33, 46), 15, "课文", 3),
        ("第四单元", (47, 60), 13, "课文", 4),
        ("第五单元", (61, 72), 8, "课文", 2),
        ("第六单元", (73, 86), 15, "课文", 3),
        ("第七单元", (87, 106), 13, "课文", 4),
        ("第八单元", (107, 121), 14, "课文", 4),
        ("附表", (122, 129), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE4_LOWER_2019: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: "统编语文（2019年审定教材）",
    title: "四年级下册",
    resource: "53d6315e-5f90-42c4-904f-2d4e95fe99ed",
    revision: "1772437266852",
    image_offset: 5,
    grade: 4,
    // The spoken-summary topic is shared with Grade 5. This book places its task in Grade 4.
    topic_grades: [3, 5],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(142, 83, 0), (143, 87, 0), (144, 43, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(137, 83, 5), (138, 115, 11), (139, 71, 3)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(140, 177, 0), (141, 73, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 14), 15, "课文", 4),
        ("第二单元", (15, 34), 13, "课文", 4),
        ("第三单元", (35, 46), 14, "课文", 4),
        ("第四单元", (47, 62), 13, "课文", 3),
        ("第五单元", (63, 74), 9, "课文", 2),
        ("第六单元", (75, 100), 13, "课文", 4),
        ("第七单元", (101, 120), 16, "课文", 4),
        ("第八单元", (121, 136), 9, "课文", 3),
        ("附表", (137, 144), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE5_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "五年级上册",
    resource: "aabf2e4a-3ceb-4e86-8804-22c10223cc57",
    revision: "1787022984543",
    image_offset: 5,
    grade: 5,
    topic_grades: [2, 6],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(120, 80, 0), (121, 87, 0), (122, 46, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(115, 73, 5), (116, 105, 1), (117, 31, 3)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(118, 155, 0), (119, 65, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 12), 13, "课文", 3),
        ("第二单元", (13, 32), 11, "课文", 4),
        ("第三单元", (33, 50), 15, "课文", 3),
        ("第四单元", (51, 64), 16, "课文", 4),
        ("第五单元", (65, 74), 8, "课文", 2),
        ("第六单元", (75, 90), 12, "课文", 3),
        ("第七单元", (91, 100), 12, "课文", 3),
        ("第八单元", (101, 114), 16, "课文", 3),
        ("附表", (115, 122), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE5_LOWER_2019: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: "统编语文（2019年审定教材）",
    title: "五年级下册",
    resource: "98172dc9-8fba-4da6-9fae-6a3d1166f038",
    revision: "1772437267582",
    image_offset: 5,
    grade: 5,
    topic_grades: [3, 6],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Word,
            &[(123, 84, 0), (124, 58, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Recognition,
            &[(119, 107, 8), (120, 105, 4)],
        ),
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(121, 161, 0), (122, 19, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 16), 14, "课文", 4),
        ("第二单元", (17, 40), 12, "课文", 4),
        ("第三单元", (41, 52), 15, "综合性学习", 1),
        ("第四单元", (53, 68), 13, "课文", 4),
        ("第五单元", (69, 82), 11, "课文", 2),
        ("第六单元", (83, 92), 10, "课文", 3),
        ("第七单元", (93, 106), 11, "课文", 3),
        ("第八单元", (107, 118), 11, "课文", 3),
        ("附表", (119, 124), 3, "附表", 3),
    ],
};

const CHINESE_PRIMARY_GRADE6_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "六年级上册",
    resource: "2e3dc199-9c42-486b-bbee-7731bd0ee227",
    revision: "1787022985331",
    image_offset: 5,
    grade: 6,
    topic_grades: [3, 6],
    practice_tables: &[
        (
            ChinesePrimaryPracticeKind::Writing,
            &[(126, 141, 0), (127, 39, 0)],
        ),
        (
            ChinesePrimaryPracticeKind::Word,
            &[(128, 83, 0), (129, 93, 0), (130, 39, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 12), 14, "课文", 3),
        ("第二单元", (13, 30), 12, "课文", 4),
        ("第三单元", (31, 48), 13, "课文", 3),
        ("第四单元", (49, 68), 12, "课文", 3),
        ("第五单元", (69, 80), 8, "课文", 2),
        ("第六单元", (81, 96), 17, "课文", 4),
        ("第七单元", (97, 108), 11, "课文", 3),
        ("第八单元", (109, 125), 12, "课文", 4),
        ("附表", (126, 130), 2, "附表", 2),
    ],
};

const CHINESE_PRIMARY_GRADE6_LOWER_2019: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: "统编语文（2019年审定教材）",
    title: "六年级下册",
    resource: "06422d77-21f1-45c3-b409-fa2947eee424",
    revision: "1772437268359",
    image_offset: 5,
    grade: 6,
    topic_grades: [3, 6],
    practice_tables: &[
        (ChinesePrimaryPracticeKind::Writing, &[(121, 120, 0)]),
        (
            ChinesePrimaryPracticeKind::Word,
            &[(122, 91, 0), (123, 71, 0)],
        ),
    ],
    units: &[
        ("第一单元", (1, 18), 16, "课文", 4),
        ("第二单元", (19, 42), 13, "课文", 3),
        ("第三单元", (43, 56), 8, "课文", 2),
        ("第四单元", (57, 78), 23, "课文", 4),
        ("第五单元", (79, 96), 15, "课文", 4),
        ("第六单元", (97, 110), 13, "综合性学习", 1),
        ("古诗词诵读", (111, 120), 10, "古诗", 10),
        ("附表", (121, 123), 2, "附表", 2),
    ],
};

const CHINESE_JUNIOR_GRADE7_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "七年级上册",
    resource: "8b9c7052-add4-4744-ab04-69d6c180d5d9",
    revision: "1787023080332",
    image_offset: 7,
    grade: 7,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 22), 16, "课文", 4),
        ("第二单元", (23, 44), 20, "课文", 4),
        ("第三单元", (45, 76), 29, "课文", 4),
        ("第四单元", (77, 104), 15, "课文", 4),
        ("第五单元", (105, 130), 10, "课文", 4),
        ("第六单元", (131, 156), 18, "课文", 4),
    ],
};

const CHINESE_JUNIOR_GRADE7_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "七年级下册",
    resource: "6b3ec445-9f7b-430c-a246-fc1903ca38b2",
    revision: "1772437479926",
    image_offset: 7,
    grade: 7,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 26), 11, "课文", 4),
        ("第二单元", (27, 58), 18, "课文", 5),
        ("第三单元", (59, 94), 19, "课文", 4),
        ("第四单元", (95, 120), 16, "课文", 4),
        ("第五单元", (121, 142), 20, "课文", 4),
        ("第六单元", (143, 175), 19, "课文", 4),
    ],
};

const CHINESE_JUNIOR_GRADE8_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "八年级上册",
    resource: "4f64356a-8df7-4579-9400-e32c9a7f6718",
    revision: "1787023081439",
    image_offset: 7,
    grade: 8,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 22), 16, "课文", 6),
        ("第二单元", (23, 60), 12, "课文", 4),
        ("第三单元", (61, 82), 22, "课文", 4),
        ("第四单元", (83, 106), 13, "课文", 4),
        ("第五单元", (107, 142), 16, "课文", 4),
        ("第六单元", (143, 164), 21, "课文", 4),
    ],
};

const CHINESE_JUNIOR_GRADE8_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "八年级下册",
    resource: "8f907d12-14b5-44ba-b042-0ffbc46e085b",
    revision: "1772437481149",
    image_offset: 7,
    grade: 8,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 28), 9, "课文", 4),
        ("第二单元", (29, 60), 13, "课文", 4),
        ("第三单元", (61, 82), 14, "课文", 4),
        ("第四单元", (83, 108), 10, "课文", 4),
        ("第五单元", (109, 132), 9, "课文", 4),
        ("第六单元", (133, 157), 21, "课文", 4),
    ],
};

const CHINESE_JUNIOR_GRADE9_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_COMPULSORY_REVISED_EDITION,
    title: "九年级上册",
    resource: "a8b13ab7-7eef-4dc7-a3c7-8009ba65ce11",
    revision: "1787023080892",
    image_offset: 7,
    grade: 9,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 20), 11, "课文", 6),
        ("第二单元", (21, 48), 12, "课文", 4),
        ("第三单元", (49, 66), 14, "课文", 4),
        ("第四单元", (67, 110), 10, "课文", 4),
        ("第五单元", (111, 134), 10, "课文", 4),
        ("第六单元", (135, 160), 18, "课文", 5),
    ],
};

const CHINESE_JUNIOR_GRADE9_LOWER_2018: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: "统编语文（2018年审定教材）",
    title: "九年级下册",
    resource: "a45516ee-78ed-46f0-b88b-671174f2a2fe",
    revision: "1772437480457",
    image_offset: 7,
    grade: 9,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 16), 12, "课文", 4),
        ("第二单元", (17, 46), 10, "课文", 4),
        ("第三单元", (47, 70), 16, "课文", 4),
        ("第四单元", (71, 95), 9, "课文", 4),
        ("第五单元", (96, 122), 8, "课文", 3),
        ("第六单元", (123, 148), 19, "课文", 5),
    ],
};

const CHINESE_FIVE_FOUR_GRADE6_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "六年级上册",
    resource: "2ca4002f-cb3d-4a21-bcfe-ebb94032a400",
    revision: "1787020583268",
    image_offset: 7,
    grade: 6,
    topic_grades: [3, 7],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 20), 15, "课文", 3),
        ("第二单元", (21, 44), 10, "课文", 4),
        ("第三单元", (45, 66), 11, "课文", 4),
        ("第四单元", (67, 88), 9, "课文", 3),
        ("第五单元", (89, 102), 6, "课文", 3),
        ("第六单元", (103, 114), 8, "课文", 4),
        ("第七单元", (115, 133), 10, "课文", 4),
        ("课外古诗词诵读", (134, 137), 4, "古诗", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE6_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "六年级下册",
    resource: "a953eeec-db0c-4c8b-860f-aa94f4727b6b",
    revision: "1772437035839",
    image_offset: 7,
    grade: 6,
    topic_grades: [3, 7],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 18), 10, "课文", 4),
        ("第二单元", (19, 34), 10, "课文", 4),
        ("第三单元", (35, 50), 9, "课文", 4),
        ("第四单元", (51, 74), 8, "课文", 3),
        ("第五单元", (75, 92), 6, "课文", 3),
        ("第六单元", (93, 106), 6, "课文", 3),
        ("第七单元", (107, 123), 7, "课文", 3),
        ("专题学习", (124, 132), 5, "专题学习活动", 1),
        ("课外古诗词诵读", (133, 136), 4, "古诗", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE7_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "七年级上册",
    resource: "df82f043-281e-48ef-931a-34b951ae8c26",
    revision: "1787020580257",
    image_offset: 7,
    grade: 7,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 22), 16, "课文", 4),
        ("第二单元", (23, 44), 21, "课文", 4),
        ("第三单元", (45, 76), 30, "课文", 4),
        ("第四单元", (77, 104), 16, "课文", 4),
        ("第五单元", (105, 130), 10, "课文", 4),
        ("第六单元", (131, 156), 18, "课文", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE7_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "七年级下册",
    resource: "d08cae24-887e-45bd-8ccb-b56af508a293",
    revision: "1772437033344",
    image_offset: 7,
    grade: 7,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 26), 11, "课文", 4),
        ("第二单元", (27, 58), 20, "课文", 5),
        ("第三单元", (59, 94), 19, "课文", 4),
        ("第四单元", (95, 120), 17, "课文", 4),
        ("第五单元", (121, 142), 21, "课文", 4),
        ("第六单元", (143, 175), 20, "课文", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE8_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "八年级上册",
    resource: "c8b697f9-6a7a-4057-85ef-7651f68aa91e",
    revision: "1787020582370",
    image_offset: 7,
    grade: 8,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 22), 17, "课文", 6),
        ("第二单元", (23, 60), 14, "课文", 4),
        ("第三单元", (61, 82), 22, "课文", 4),
        ("第四单元", (83, 106), 13, "课文", 4),
        ("第五单元", (107, 142), 18, "课文", 4),
        ("第六单元", (143, 164), 23, "课文", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE8_LOWER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "八年级下册",
    resource: "03491549-8712-48a3-8fc8-5a616e6f492e",
    revision: "1772437035126",
    image_offset: 7,
    grade: 8,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 28), 10, "课文", 4),
        ("第二单元", (29, 60), 16, "课文", 4),
        ("第三单元", (61, 82), 18, "课文", 4),
        ("第四单元", (83, 108), 11, "课文", 4),
        ("第五单元", (109, 132), 10, "课文", 4),
        ("第六单元", (133, 157), 23, "课文", 4),
    ],
};

const CHINESE_FIVE_FOUR_GRADE9_UPPER: ChineseCompulsoryPepVolume = ChineseCompulsoryPepVolume {
    edition: CHINESE_FIVE_FOUR_REVISED_EDITION,
    title: "九年级上册",
    resource: "d6941a82-0aa3-4c6c-a198-b95ea84a6852",
    revision: "1787020581216",
    image_offset: 7,
    grade: 9,
    topic_grades: [7, 9],
    practice_tables: &[],
    units: &[
        ("第一单元", (1, 20), 12, "课文", 6),
        ("第二单元", (21, 48), 13, "课文", 4),
        ("第三单元", (49, 66), 15, "课文", 4),
        ("第四单元", (67, 110), 15, "课文", 4),
        ("第五单元", (111, 134), 12, "课文", 4),
        ("第六单元", (135, 160), 21, "课文", 5),
    ],
};

const CHINESE_FIVE_FOUR_GRADE9_LOWER_2019: ChineseCompulsoryPepVolume =
    ChineseCompulsoryPepVolume {
        edition: "统编语文（五四学制·2019年审定教材）",
        title: "九年级下册",
        resource: "ab06a72c-93e6-4135-b549-900db6783fa9",
        revision: "1772437034266",
        image_offset: 7,
        grade: 9,
        topic_grades: [7, 9],
        practice_tables: &[],
        units: &[
            ("第一单元", (1, 16), 13, "课文", 4),
            ("第二单元", (17, 46), 11, "课文", 4),
            ("第三单元", (47, 70), 19, "课文", 4),
            ("第四单元", (71, 95), 10, "课文", 4),
            ("第五单元", (96, 122), 11, "课文", 3),
            ("第六单元", (123, 148), 22, "课文", 5),
        ],
    };

pub fn chinese_five_four_pep_textbooks(graph: &Catalog) -> Result<[usize; 8]> {
    Ok([
        check_chinese_compulsory_pep_textbook_in_band(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_UPPER,
            &CHINESE_FIVE_FOUR_GRADE6_UPPER,
            "初中",
        )?,
        check_chinese_compulsory_pep_textbook_in_band(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_LOWER,
            &CHINESE_FIVE_FOUR_GRADE6_LOWER,
            "初中",
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_UPPER,
            &CHINESE_FIVE_FOUR_GRADE7_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_LOWER,
            &CHINESE_FIVE_FOUR_GRADE7_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_UPPER,
            &CHINESE_FIVE_FOUR_GRADE8_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_LOWER,
            &CHINESE_FIVE_FOUR_GRADE8_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_UPPER,
            &CHINESE_FIVE_FOUR_GRADE9_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_LOWER_2019,
            &CHINESE_FIVE_FOUR_GRADE9_LOWER_2019,
        )?,
    ])
}

pub fn chinese_junior_pep_textbooks(graph: &Catalog) -> Result<[usize; 6]> {
    Ok([
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE7_UPPER,
            &CHINESE_JUNIOR_GRADE7_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE7_LOWER,
            &CHINESE_JUNIOR_GRADE7_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE8_UPPER,
            &CHINESE_JUNIOR_GRADE8_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE8_LOWER,
            &CHINESE_JUNIOR_GRADE8_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE9_UPPER,
            &CHINESE_JUNIOR_GRADE9_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_JUNIOR_PEP_GRADE9_LOWER_2018,
            &CHINESE_JUNIOR_GRADE9_LOWER_2018,
        )?,
    ])
}

pub fn chinese_primary_pep_textbooks(graph: &Catalog) -> Result<[usize; 12]> {
    Ok([
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE1_UPPER,
            &CHINESE_PRIMARY_GRADE1_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE1_LOWER,
            &CHINESE_PRIMARY_GRADE1_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE2_UPPER,
            &CHINESE_PRIMARY_GRADE2_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE2_LOWER,
            &CHINESE_PRIMARY_GRADE2_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE3_UPPER,
            &CHINESE_PRIMARY_GRADE3_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE3_LOWER,
            &CHINESE_PRIMARY_GRADE3_LOWER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE4_UPPER,
            &CHINESE_PRIMARY_GRADE4_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE4_LOWER_2019,
            &CHINESE_PRIMARY_GRADE4_LOWER_2019,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE5_UPPER,
            &CHINESE_PRIMARY_GRADE5_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE5_LOWER_2019,
            &CHINESE_PRIMARY_GRADE5_LOWER_2019,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE6_UPPER,
            &CHINESE_PRIMARY_GRADE6_UPPER,
        )?,
        check_chinese_compulsory_pep_textbook(
            graph,
            CHINESE_PRIMARY_PEP_GRADE6_LOWER_2019,
            &CHINESE_PRIMARY_GRADE6_LOWER_2019,
        )?,
    ])
}

fn check_chinese_compulsory_pep_textbook(
    graph: &Catalog,
    input: &str,
    volume: &ChineseCompulsoryPepVolume,
) -> Result<usize> {
    let band = if volume.grade <= 6 {
        "小学"
    } else {
        "初中"
    };
    check_chinese_compulsory_pep_textbook_in_band(graph, input, volume, band)
}

fn check_chinese_compulsory_pep_textbook_in_band(
    graph: &Catalog,
    input: &str,
    volume: &ChineseCompulsoryPepVolume,
    band: &str,
) -> Result<usize> {
    let book: ChineseTextbook = serde_json::from_str(input)?;
    let reader = format!(
        "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={}&catalogType=tchMaterial&subCatalog=dzjc",
        volume.resource
    );
    ensure!(
        book.edition == volume.edition
            && book.volume == volume.title
            && book.reader == reader
            && book.source == "zh-comp-2025",
        "义教语文{}的教材版本、原书或课标来源不符",
        volume.title
    );
    let requirements: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(include_str!("../content/standards/chinese.json"))?;
    // Grade 7 in the 5–4 system builds on Stage 3 and can draw on Stage 4.
    let bridges_stages = volume.edition == CHINESE_FIVE_FOUR_REVISED_EDITION && volume.grade == 7;
    let stage = if bridges_stages {
        3
    } else {
        volume.grade.div_ceil(2).min(4)
    };
    let stage_requirements = &requirements[&book.source];
    let core_learning: BTreeSet<_> = stage_requirements
        .iter()
        .filter(|row| row.stage == Some(stage))
        .map(|row| row.section.clone())
        .collect();
    let mut learning = core_learning.clone();
    if bridges_stages {
        learning.extend(
            stage_requirements
                .iter()
                .filter(|row| row.stage == Some(4))
                .map(|row| row.section.clone()),
        );
    }
    let mut placements = ChinesePracticePlacements::new();
    for topic in graph.topics.values() {
        for edition in topic.editions.iter().filter(|edition| {
            edition.name == book.edition
                && edition.volume == book.volume
                && !edition.diagnostic_questions.is_empty()
        }) {
            let chapter = edition.chapter.as_deref().context("义教语文入口缺标题")?;
            placements
                .entry(chapter)
                .or_default()
                .push((topic, edition));
        }
    }
    let mut registered = 0;
    for &(unit, (first, last), expected, kind, expected_lessons) in volume.units {
        let mut pages_seen = BTreeSet::new();
        let mut count = 0;
        let mut lessons = 0;
        for lesson in book.lessons.iter().filter(|lesson| lesson.unit == unit) {
            let row = &lesson.row;
            let label = &row.section;
            let pages = row
                .printed_pages
                .as_deref()
                .filter(|pages| !pages.is_empty())
                .with_context(|| format!("义教语文教材 {label} 缺印刷页"))?;
            let start = pages[0];
            let end = pages[pages.len() - 1];
            ensure!(
                start >= first
                    && end <= last
                    && pages.iter().copied().eq(start..=end)
                    && chinese_pep_image_matches(
                        row.reference.as_deref(),
                        volume.resource,
                        volume.revision,
                        start + volume.image_offset
                    ),
                "义教语文教材 {label} 的印刷页或原页书影不符"
            );
            ensure!(
                !label.trim().is_empty()
                    && !lesson.kind.trim().is_empty()
                    && !row.outcome.trim().is_empty()
                    && row
                        .observation
                        .as_deref()
                        .is_some_and(|text| !text.trim().is_empty())
                    && row.preparation_only
                        == matches!(
                            lesson.kind.as_str(),
                            "入学活动"
                                | "拼音课"
                                | "口语交际"
                                | "书写提示"
                                | "快乐读书吧"
                                | "和大人一起读"
                                | "日积月累"
                                | "拓展活动"
                                | "古诗"
                                | "诗歌"
                                | "我爱阅读"
                                | "写话"
                                | "交流展示"
                                | "单元导语"
                                | "习作"
                                | "习作例文"
                                | "交流平台"
                                | "阅读链接"
                                | "活动提示"
                                | "专题学习活动"
                                | "初试身手"
                                | "阅读综合实践"
                                | "写作"
                                | "整本书阅读"
                                | "名著导读"
                                | "综合性学习"
                                | "活动探究"
                        ),
                "义教语文教材 {label} 缺分类、学习目标或观察记录"
            );
            check_chinese_reference_links(label, &lesson.learning_contents, &learning)?;
            ensure!(
                !bridges_stages
                    || lesson
                        .learning_contents
                        .iter()
                        .any(|section| core_learning.contains(section)),
                "五四学制语文教材 {label} 缺第三学段学习内容关联"
            );
            let primary = take_chinese_lesson_placement(&mut placements, &book, row)?;
            check_chinese_practice_evidence(
                graph,
                row,
                &[primary],
                ChinesePracticeScope {
                    volume: &book.volume,
                    unit,
                    grades: [volume.grade, volume.grade],
                    topic_grades: volume.topic_grades,
                    band,
                    sources: &[&book.source, "moe-chinese-2022", "primary-chinese"],
                },
            )?;
            pages_seen.extend(pages.iter().copied());
            count += 1;
            lessons += usize::from(
                lesson.kind == kind
                    || kind == "课文" && matches!(lesson.kind.as_str(), "略读课文" | "自读课文"),
            );
        }
        ensure!(
            count == expected
                && lessons == expected_lessons
                && pages_seen.into_iter().eq(first..=last),
            "义教语文教材 {unit} 的入口、课文数量或页码范围不全"
        );
        registered += count;
    }
    check_chinese_page_activities(
        graph,
        &book,
        &mut placements,
        ChinesePageScope {
            resource: volume.resource,
            revision: volume.revision,
            image_offset: volume.image_offset,
            band,
            grades: volume.grade..=volume.grade,
        },
    )?;
    check_chinese_pep_appendices(graph, &book, volume, band, &mut placements)?;
    ensure!(
        registered == book.lessons.len() && placements.is_empty(),
        "义教语文{}存在未核验的练习入口",
        volume.title
    );
    Ok(registered)
}

// Printed page, practice entries, and review readings already recognized in earlier books.
type ChinesePrimaryPracticePage = (u16, usize, usize);

#[derive(Clone, Copy, PartialEq, Eq)]
enum ChinesePrimaryPracticeKind {
    Word,
    Recognition,
    Writing,
    Stroke,
    Radical,
}

impl ChinesePrimaryPracticeKind {
    fn table(self) -> &'static str {
        match self {
            Self::Word => "词语表",
            Self::Recognition => "识字表",
            Self::Writing => "写字表",
            Self::Stroke => "笔画名称表",
            Self::Radical => "常用偏旁名称表",
        }
    }

    fn heading(self, review: bool) -> &'static str {
        match self {
            Self::Word => "词语",
            Self::Recognition if review => "多音",
            Self::Recognition => "认读",
            Self::Writing => "写字",
            Self::Stroke => "笔画",
            Self::Radical => "偏旁",
        }
    }

    fn checks_answer(self, row: &ChineseTextbookPractice, key: &AnswerKey, transfer: bool) -> bool {
        if self == Self::Writing && transfer {
            return matches!(key, AnswerKey::Text { accepted, .. }
                if accepted.len() == 1 && accepted.first() == Some(&row.term));
        }
        let expected = if self == Self::Recognition && (!transfer || row.review_reading) {
            row.pinyin.as_deref()
        } else {
            Some(row.term.as_str())
        };
        matches!(key, AnswerKey::Choice { options, correct }
            if options.get(*correct).map(String::as_str) == expected)
    }
}

fn check_chinese_pep_appendices(
    graph: &Catalog,
    book: &ChineseTextbook,
    volume: &ChineseCompulsoryPepVolume,
    band: &str,
    placements: &mut ChinesePracticePlacements<'_>,
) -> Result<()> {
    use ChinesePrimaryPracticeKind::{Radical, Recognition, Stroke, Word, Writing};

    ensure!(
        book.writing_practice.is_empty()
            || book
                .writing_observation
                .as_deref()
                .is_some_and(|value| !value.trim().is_empty()),
        "义教语文{}写字表缺手写观察方法",
        volume.title
    );
    let mut question_ids = BTreeSet::new();
    for (kind, rows) in [
        (Word, &book.word_practice),
        (Recognition, &book.recognition_practice),
        (Writing, &book.writing_practice),
        (Stroke, &book.stroke_practice),
        (Radical, &book.radical_practice),
    ] {
        let label = kind.table();
        let expected: BTreeMap<_, _> = volume
            .practice_tables
            .iter()
            .filter(|(registered, _)| *registered == kind)
            .flat_map(|(_, pages)| {
                pages
                    .iter()
                    .map(|&(page, entries, review)| (page, (entries, review)))
            })
            .collect();
        let mut page_counts = BTreeMap::<_, (usize, usize)>::new();
        let mut spelling_counts = BTreeMap::<_, usize>::new();
        for row in rows {
            *spelling_counts
                .entry((&row.term, row.review_reading))
                .or_default() += 1;
        }
        let mut terms = BTreeSet::new();
        for row in rows {
            let term = &row.term;
            let heading = kind.heading(row.review_reading);
            let section = if spelling_counts[&(term, row.review_reading)] > 1 {
                format!(
                    "{heading} · {term} · {}",
                    row.pinyin.as_deref().unwrap_or_default()
                )
            } else {
                format!("{heading} · {term}")
            };
            ensure!(
                !term.trim().is_empty()
                    && (!matches!(kind, Recognition | Writing) || term.chars().count() == 1)
                    && (!row.review_reading || kind == Recognition)
                    && (kind == Recognition)
                        == row.pinyin.as_deref().is_some_and(|v| !v.trim().is_empty())
                    && terms.insert((term, row.pinyin.as_deref()))
                    && row.section == section
                    && expected.contains_key(&row.printed_page)
                    && chinese_pep_image_matches(
                        Some(&row.reference),
                        volume.resource,
                        volume.revision,
                        row.printed_page + volume.image_offset
                    ),
                "{label} {term} 的条目、印刷页或原页书影不符"
            );
            let scoped = placements
                .remove(row.section.as_str())
                .with_context(|| format!("{label} {term} 缺独立练习入口"))?;
            let [(topic, placement)] = scoped.as_slice() else {
                bail!("{label} {term} 有重复入口");
            };
            ensure!(
                topic.id == row.topic
                    && topic.subject == "语文"
                    && topic.band == band
                    && topic.grade <= volume.grade
                    && placement.grade_range == Some([volume.grade; 2])
                    && placement.grade.is_none()
                    && placement.band.as_deref() == Some(band)
                    && placement.unit.as_deref() == Some("附表")
                    && placement.reference.as_deref() == Some(row.reference.as_str())
                    && placement.reader.as_deref() == Some(book.reader.as_str())
                    && placement.diagnostic_questions == row.questions,
                "{label} {term} 的教材入口或题组不符"
            );
            for (id, transfer) in row.questions.iter().zip([false, true]) {
                ensure!(
                    question_ids.insert(id)
                        && graph.questions.get(id).is_some_and(|question| {
                            question.topic == row.topic
                                && question.transfer == transfer
                                && question.textbook_only
                                && !question.preview
                                && kind.checks_answer(row, &question.key, transfer)
                        }),
                    "{label} {term} 缺独立的基础题或迁移题 {id}"
                );
            }
            let (entries, review) = page_counts.entry(row.printed_page).or_default();
            *entries += 1;
            *review += usize::from(row.review_reading);
        }
        ensure!(
            page_counts == expected,
            "义教语文{}{label}覆盖不全",
            volume.title
        );
    }
    Ok(())
}

#[derive(Deserialize)]
struct ChineseSeniorReferences {
    source: String,
    reader: String,
    groups: BTreeMap<String, Vec<ChineseTeachingNote>>,
    recitation: Vec<ChineseRecitationGroup>,
    reading: Vec<ChineseReadingSuggestion>,
}

#[derive(Deserialize)]
struct ChineseRecitationGroup {
    unit: String,
    learning_contents: Vec<String>,
    items: Vec<ChineseRecitationItem>,
}

#[derive(Deserialize)]
struct ChineseRecitationItem {
    title: String,
    printed_page: u16,
    reference: String,
    exercise: Option<ChineseRecitationExercise>,
    #[serde(default)]
    selections: Vec<ChineseRecitationSelection>,
}

#[derive(Deserialize)]
struct ChineseRecitationSelection {
    title: String,
    selection: Vec<String>,
    exercise: Option<ChineseRecitationExercise>,
}

#[derive(Deserialize)]
struct ChineseRecitationExercise {
    section: String,
    topic: String,
    work_text: String,
}

#[derive(Deserialize)]
struct ChineseReadingSuggestion {
    category: String,
    printed_page: u16,
    reference: String,
    examples: Vec<String>,
    learning_contents: Vec<String>,
    activity: String,
}

fn check_senior_chinese_references(
    input: &str,
    sections: &BTreeMap<&str, &Requirement>,
) -> Result<ChineseSeniorReferences> {
    let inventory: ChineseSeniorReferences =
        serde_json::from_str(input).context("读取高中语文教学提示和附录")?;
    ensure!(
        inventory.source == "zh-senior-2025"
            && inventory.reader == "https://www.scmlzx.cn/news/202511/497838942620618752.html",
        "高中语文教学提示和附录来源不符"
    );
    ensure!(
        inventory.groups.len() == CHINESE_SENIOR_TASKS.len(),
        "高中语文教学提示任务群数量不符"
    );
    for (index, ((group, spans), teaching)) in CHINESE_SENIOR_TASKS
        .into_iter()
        .zip(CHINESE_SENIOR_TEACHING)
        .enumerate()
    {
        let notes = inventory
            .groups
            .get(group)
            .with_context(|| format!("缺少 {group} 的教学提示"))?;
        let learning = (1..=spans.len())
            .map(|item| format!("任务群 {} · {group}第{item}项", index + 1))
            .collect();
        check_chinese_teaching_notes(group, notes, teaching, CHINESE_SENIOR_SCAN, &learning)?;
    }
    let learning: BTreeSet<_> = sections
        .keys()
        .filter(|key| !key.starts_with("附录 "))
        .map(|key| (*key).to_owned())
        .collect();
    let recitation_pages: [(&str, &[(u16, usize)]); 4] = [
        ("必修文言文", &[(57, 5), (58, 5)]),
        ("选择性必修文言文", &[(58, 10)]),
        ("选修文言文", &[(58, 5), (59, 7)]),
        ("诗词曲", &[(59, 9), (60, 28), (61, 3)]),
    ];
    ensure!(
        inventory.recitation.len() == recitation_pages.len(),
        "高中语文附录 1 的类别数量不符"
    );
    for (group, (unit, pages)) in inventory.recitation.iter().zip(recitation_pages) {
        let expected_pages = pages
            .iter()
            .flat_map(|&(page, count)| std::iter::repeat_n(page, count));
        ensure!(
            group.unit == unit
                && group
                    .items
                    .iter()
                    .map(|item| item.printed_page)
                    .eq(expected_pages),
            "高中语文附录 1 的{unit}篇目或页码不符"
        );
        ensure!(
            unit != "选修文言文"
                || group
                    .items
                    .last()
                    .is_some_and(|item| item.title == "古代文论选段"),
            "高中语文附录 1 的选修文言文缺少古代文论选段"
        );
        check_chinese_reference_links(unit, &group.learning_contents, &learning)?;
        let mut seen = BTreeSet::new();
        for item in &group.items {
            ensure!(
                !item.title.trim().is_empty()
                    && seen.insert(&item.title)
                    && item.reference
                        == format!("{CHINESE_SENIOR_SCAN}#page={}", item.printed_page + 3),
                "高中语文附录 1 的篇目或原件链接无效 {}",
                item.title
            );
            let label = format!("附录 1 · {unit} · {}", item.title);
            if item.title == "古代文论选段" {
                let expected = [
                    "毛诗序",
                    "典论·论文",
                    "诗品序",
                    "与元九书",
                    "题画",
                    "人间词话",
                ];
                ensure!(
                    item.exercise.is_none()
                        && item
                            .selections
                            .iter()
                            .map(|entry| entry.title.as_str())
                            .eq(expected)
                        && item
                            .selections
                            .iter()
                            .all(|entry| !entry.selection.is_empty()
                                && entry.selection.iter().all(|part| !part.trim().is_empty())),
                    "高中语文附录 1 的古代文论选段有遗漏"
                );
                for entry in &item.selections {
                    let label = format!("{label} · {}", entry.title);
                    let exercise = entry
                        .exercise
                        .as_ref()
                        .with_context(|| format!("{label} 缺少逐篇练习"))?;
                    check_chinese_recitation_exercise(exercise, &label, sections)?;
                }
            } else {
                ensure!(
                    item.selections.is_empty(),
                    "篇目 {} 含未登记的分项",
                    item.title
                );
                let exercise = item
                    .exercise
                    .as_ref()
                    .with_context(|| format!("{label} 缺少逐篇练习"))?;
                check_chinese_recitation_exercise(exercise, &label, sections)?;
            }
        }
    }
    let reading = [
        ("文化经典著作", 61, 5),
        ("诗歌", 61, 11),
        ("小说", 61, 21),
        ("散文", 61, 3),
        ("戏剧", 61, 7),
        ("语言文学理论著作", 62, 3),
        ("当代文学作品", 62, 0),
        ("科学与人文读物", 62, 0),
    ];
    ensure!(
        inventory.reading.len() == reading.len(),
        "高中语文附录 2 的类别数量不符"
    );
    for (entry, (category, page, examples)) in inventory.reading.iter().zip(reading) {
        let unique: BTreeSet<_> = entry.examples.iter().collect();
        ensure!(
            entry.category == category
                && entry.printed_page == page
                && entry.reference == format!("{CHINESE_SENIOR_SCAN}#page={}", page + 3)
                && entry.examples.len() == examples
                && unique.len() == examples
                && unique.iter().all(|example| !example.trim().is_empty())
                && !entry.activity.trim().is_empty(),
            "高中语文附录 2 的{category}篇目或页码不符"
        );
        check_chinese_reference_links(category, &entry.learning_contents, &learning)?;
    }
    Ok(inventory)
}

fn check_chinese_recitation_exercise(
    exercise: &ChineseRecitationExercise,
    label: &str,
    sections: &BTreeMap<&str, &Requirement>,
) -> Result<()> {
    let row = sections
        .get(label)
        .with_context(|| format!("缺少 {label} 的题证"))?;
    ensure!(
        exercise.section == label
            && exercise.work_text.starts_with("https://")
            && row
                .topics
                .as_ref()
                .is_some_and(|topics| topics.len() == 1 && topics.contains(&exercise.topic))
            && row.preparation_only,
        "{label} 的练习入口或实际背诵记录不符"
    );
    Ok(())
}

fn senior_chinese_tasks<'a>() -> impl Iterator<Item = (String, &'a str, &'a str, u16, u16)> {
    CHINESE_SENIOR_TASKS
        .into_iter()
        .enumerate()
        .flat_map(|(group, (unit, spans))| {
            spans.iter().enumerate().map(move |(item, &(first, last))| {
                (
                    format!("任务群 {} · {unit}第{}项", group + 1, item + 1),
                    "学习任务群",
                    unit,
                    first,
                    last,
                )
            })
        })
}

fn check_senior_chinese_objectives(graph: &Catalog, requirements: &[Requirement]) -> Result<()> {
    let mut placements = chinese_practice_placements(graph, CHINESE_SENIOR_EDITION)?;
    let mut sections = BTreeMap::new();
    for row in requirements {
        ensure!(
            sections.insert(row.section.as_str(), row).is_none(),
            "高中语文条款重复 {}",
            row.section
        );
    }
    let references = check_senior_chinese_references(CHINESE_SENIOR_REFERENCES, &sections)?;
    let tasks = senior_chinese_tasks();
    let quality = CHINESE_SENIOR_QUALITY
        .into_iter()
        .flat_map(|(volume, spans)| {
            CHINESE_SENIOR_SKILLS
                .into_iter()
                .zip(spans)
                .map(move |(unit, (first, last))| {
                    (format!("{volume} · {unit}"), volume, unit, first, last)
                })
        });
    let learning = CHINESE_SENIOR_LEARNING
        .into_iter()
        .flat_map(|(course, spans)| {
            spans
                .iter()
                .enumerate()
                .map(move |(index, &(first, last))| {
                    (
                        format!("{course}学习要求第{}项", index + 1),
                        "课程学习要求",
                        course,
                        first,
                        last,
                    )
                })
        });
    let recitation = references.recitation.iter().flat_map(|group| {
        group.items.iter().flat_map(|item| {
            item.exercise
                .iter()
                .chain(
                    item.selections
                        .iter()
                        .filter_map(|entry| entry.exercise.as_ref()),
                )
                .map(|exercise| {
                    (
                        exercise.section.clone(),
                        CHINESE_SENIOR_RECITATION,
                        group.unit.as_str(),
                        item.printed_page,
                        item.printed_page,
                    )
                })
        })
    });
    for (section, volume, unit, first, last) in
        tasks.chain(quality).chain(learning).chain(recitation)
    {
        let row = sections
            .remove(section.as_str())
            .with_context(|| format!("缺少高中语文 {section}"))?;
        check_senior_chinese_reference(row, first, last)?;
        ensure!(
            row.stage.is_none()
                && row.grade.is_none()
                && row
                    .observation
                    .as_deref()
                    .is_some_and(|text| !text.trim().is_empty()),
            "高中语文 {section} 需按任务、水平或课程登记并附观察记录"
        );
        let scoped = placements
            .remove(section.as_str())
            .with_context(|| format!("高中语文 {section} 缺少练习入口"))?;
        check_chinese_practice_evidence(
            graph,
            row,
            &scoped,
            ChinesePracticeScope {
                volume,
                unit,
                grades: [10, 12],
                topic_grades: [10, 12],
                band: "高中",
                sources: &["zh-senior-2025"],
            },
        )?;
    }
    ensure!(
        sections.is_empty() && placements.is_empty(),
        "存在未对照的高中语文条款或入口 {:?} {:?}",
        sections.keys().collect::<Vec<_>>(),
        placements.keys().collect::<Vec<_>>()
    );
    Ok(())
}

fn check_senior_chinese_reference(row: &Requirement, first: u16, last: u16) -> Result<()> {
    let reference = format!("{CHINESE_SENIOR_SCAN}#page={}", first + 3);
    ensure!(
        row.reference.as_deref() == Some(reference.as_str())
            && row
                .printed_pages
                .as_deref()
                .is_some_and(|pages| pages.iter().copied().eq(first..=last)),
        "高中语文 {} 的原件页码不符",
        row.section
    );
    Ok(())
}

pub(crate) const RUSSIAN_COMPULSORY: &str =
    include_str!("../content/standards/russian-compulsory.json");
const RUSSIAN_COMPULSORY_SOURCE: &str = "ru-compulsory-2022";
const RUSSIAN_COMPULSORY_PDF: &str =
    "https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582353002089.pdf";
const RUSSIAN_COMPULSORY_EDITION: &str = "义务教育俄语课程标准（2022年版）";
const RUSSIAN_COMPULSORY_VOLUME: &str = "课程目标与话题";
const RUSSIAN_COMPULSORY_KNOWLEDGE_VOLUME: &str = "语言与文化知识";
const RUSSIAN_COMPULSORY_SKILLS_VOLUME: &str = "言语技能、学习策略与学业质量";
const RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME: &str = "课程实施";
const RUSSIAN_COMPULSORY_INVENTORY_VOLUME: &str = "语音与语法附录";
const RUSSIAN_COMPULSORY_ORAL_VOLUME: &str = "日常用语附录";
const RUSSIAN_COMPULSORY_CASES_VOLUME: &str = "教学案例附录";
const RUSSIAN_COMPULSORY_LEXICON_VOLUME: &str = "词汇附录";

pub(crate) fn is_russian_compulsory_volume(volume: &str) -> bool {
    matches!(
        volume,
        RUSSIAN_COMPULSORY_VOLUME
            | RUSSIAN_COMPULSORY_KNOWLEDGE_VOLUME
            | RUSSIAN_COMPULSORY_SKILLS_VOLUME
            | RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME
            | RUSSIAN_COMPULSORY_INVENTORY_VOLUME
            | RUSSIAN_COMPULSORY_ORAL_VOLUME
            | RUSSIAN_COMPULSORY_CASES_VOLUME
            | RUSSIAN_COMPULSORY_LEXICON_VOLUME
    )
}

struct RussianCurriculumRow {
    section: String,
    volume: &'static str,
    unit: &'static str,
    grade: Option<u8>,
    pages: &'static [u16],
    preparation: bool,
    required_headwords: Option<u16>,
}

type RussianRequirementPages = &'static [(&'static str, &'static [u16])];

fn russian_compulsory_objective_sections() -> impl Iterator<Item = RussianCurriculumRow> {
    let scopes: [(&str, &str, Option<u8>, bool, RussianRequirementPages); 14] = [
        (
            "课程目标 · 核心素养内涵",
            "课标目标",
            None,
            true,
            &[
                ("语言能力", &[4]),
                ("文化意识", &[5]),
                ("思维品质", &[5]),
                ("学习能力", &[5]),
            ],
        ),
        (
            "课程目标 · 目标要求",
            "课标目标",
            None,
            true,
            &[("总体要求", &[5, 6])],
        ),
        (
            "课程目标 · 语言能力",
            "课标目标",
            None,
            false,
            &[
                ("（1）感知与积累", &[6]),
                ("（2）习得与建构", &[6]),
                ("（3）表达与交流", &[6]),
            ],
        ),
        (
            "课程目标 · 文化意识",
            "课标目标",
            None,
            false,
            &[
                ("（1）比较与判断", &[7]),
                ("（2）调适与沟通", &[7]),
                ("（3）感悟与内化", &[7]),
            ],
        ),
        (
            "课程目标 · 思维品质",
            "课标目标",
            None,
            false,
            &[
                ("（1）观察与比较", &[7]),
                ("（2）归纳与推断", &[7, 8]),
                ("（3）批判与创新", &[8]),
            ],
        ),
        (
            "课程目标 · 学习能力",
            "课标目标",
            None,
            false,
            &[
                ("（1）乐学与进取", &[8]),
                ("（2）规划与调整", &[8]),
                ("（3）合作与探究", &[8]),
            ],
        ),
        (
            "主题",
            "课标主题",
            None,
            false,
            &[
                ("人与自我", &[10]),
                ("人与社会", &[10]),
                ("人与自然", &[10]),
            ],
        ),
        (
            "图 2 · 七年级",
            "课标话题",
            Some(7),
            false,
            &[
                ("结识", &[11]),
                ("家庭", &[11]),
                ("学校", &[11]),
                ("城市", &[11]),
                ("交通", &[11]),
            ],
        ),
        (
            "图 2 · 八年级",
            "课标话题",
            Some(8),
            false,
            &[
                ("购物", &[11]),
                ("饮食", &[11]),
                ("医疗", &[11]),
                ("天气", &[11]),
                ("体育", &[11]),
                ("兴趣", &[11]),
            ],
        ),
        (
            "图 2 · 九年级",
            "课标话题",
            Some(9),
            false,
            &[
                ("自然", &[11]),
                ("休闲", &[11]),
                ("习俗", &[11]),
                ("文学", &[11]),
                ("艺术", &[11]),
                ("科技", &[11]),
                ("媒体", &[11]),
            ],
        ),
        (
            "表 1",
            "课标语篇",
            None,
            false,
            &[
                ("对话", &[11]),
                ("记叙文", &[11]),
                ("说明文", &[11]),
                ("应用文", &[11]),
                ("其他", &[11]),
            ],
        ),
        (
            "图 3",
            "课标情境",
            None,
            false,
            &[("地点", &[12]), ("人物", &[12]), ("活动", &[12])],
        ),
        (
            "话题 · 学业要求",
            "课标学业要求",
            None,
            false,
            &[
                ("语言能力", &[12]),
                ("文化意识", &[12]),
                ("思维品质", &[12]),
                ("学习能力", &[13]),
            ],
        ),
        (
            "话题 · 教学提示",
            "课标教学提示",
            None,
            true,
            &[("第 1 段", &[13]), ("第 2 段", &[13]), ("第 3 段", &[13])],
        ),
    ];
    scopes
        .into_iter()
        .flat_map(|(heading, unit, grade, preparation, items)| {
            items.iter().map(move |(item, pages)| RussianCurriculumRow {
                section: format!("{heading} · {item}"),
                volume: RUSSIAN_COMPULSORY_VOLUME,
                unit,
                grade,
                pages,
                preparation,
                required_headwords: None,
            })
        })
}

fn russian_compulsory_knowledge_sections() -> Vec<RussianCurriculumRow> {
    let mut rows = Vec::new();
    let mut add = |section, unit, grade, pages, preparation, required_headwords| {
        rows.push(RussianCurriculumRow {
            section,
            volume: RUSSIAN_COMPULSORY_KNOWLEDGE_VOLUME,
            unit,
            grade,
            pages,
            preparation,
            required_headwords,
        });
    };

    for (table, unit, count, page) in [
        (2, "课标语音", [5, 5, 4], &[14][..]),
        (3, "课标词汇", [4, 4, 4], &[15][..]),
    ] {
        for ((grade, name), count) in [(7, "七年级"), (8, "八年级"), (9, "九年级")]
            .into_iter()
            .zip(count)
        {
            for number in 1..=count {
                let vocabulary_target = table == 3 && grade == 9 && number == 1;
                add(
                    format!("表 {table} · {name} · {number}"),
                    unit,
                    Some(grade),
                    page,
                    vocabulary_target || (table == 2 && grade == 9 && number == 1),
                    vocabulary_target.then_some(817),
                );
            }
        }
    }

    for (group, items) in [
        (
            "词法",
            &[
                ("名词", &[15][..]),
                ("代词", &[15][..]),
                ("形容词", &[15][..]),
                ("动词", &[15][..]),
                ("数词", &[16][..]),
                ("副词", &[16][..]),
                ("前置词", &[16][..]),
            ][..],
        ),
        (
            "句法",
            &[
                ("句子成分", &[16][..]),
                ("简单句", &[16][..]),
                ("复合句", &[16][..]),
            ][..],
        ),
    ] {
        for (index, (name, pages)) in items.iter().enumerate() {
            add(
                format!("表 4 · {group} · {} {name}", index + 1),
                "课标语法",
                None,
                *pages,
                false,
                None,
            );
        }
    }

    for (grade, name) in [(7, "七年级"), (8, "八年级"), (9, "九年级")] {
        for number in 1..=6 {
            add(
                format!("表 5 · {name} · {number}"),
                "课标文化",
                Some(grade),
                &[18],
                false,
                None,
            );
        }
    }

    for title in [
        "中俄餐饮美食品鉴",
        "中俄名胜古迹概览",
        "中俄手工艺品赏鉴",
        "中俄科技成就展示",
        "中俄音乐作品赏析",
        "中俄影视作品赏析",
        "中俄传统节日比较",
        "中俄文学作品简介",
        "中俄谚语俗语对比",
        "中俄地理历史概观",
    ] {
        add(
            format!("表 6 · {title}"),
            "文化专题活动",
            None,
            &[20],
            true,
            None,
        );
    }

    for (name, academic, teaching) in [
        (
            "语言知识",
            [&[16][..], &[16][..], &[16][..], &[16, 17][..]],
            &[17][..],
        ),
        (
            "文化知识",
            [&[18][..], &[18, 19][..], &[19][..], &[19][..]],
            &[19][..],
        ),
    ] {
        for (ability, pages) in ["语言能力", "文化意识", "思维品质", "学习能力"]
            .into_iter()
            .zip(academic)
        {
            add(
                format!("{name} · 学业要求 · {ability}"),
                "课标学业要求",
                None,
                pages,
                false,
                None,
            );
        }
        for number in 1..=3 {
            add(
                format!("{name} · 教学提示 · 第 {number} 段"),
                "课标教学提示",
                None,
                teaching,
                true,
                None,
            );
        }
    }
    rows
}

fn russian_compulsory_skills_sections() -> Vec<RussianCurriculumRow> {
    let mut rows = Vec::new();
    let mut add = |section, unit, grade, pages, preparation| {
        rows.push(RussianCurriculumRow {
            section,
            volume: RUSSIAN_COMPULSORY_SKILLS_VOLUME,
            unit,
            grade,
            pages,
            preparation,
            required_headwords: None,
        });
    };

    for (grade, name, count) in [(7, "七年级", 3), (8, "八年级", 3), (9, "九年级", 2)] {
        for (kind, unit) in [
            ("听", "课标听"),
            ("说", "课标说"),
            ("读", "课标读"),
            ("写", "课标写"),
        ] {
            let pages = if grade == 7 && matches!(kind, "听" | "说") {
                &[20][..]
            } else {
                &[21][..]
            };
            for number in 1..=count {
                let preparation = matches!(
                    (grade, kind, number),
                    (_, "说", _)
                        | (7, "读", _)
                        | (7, "写", 1 | 2)
                        | (8, "读", 1 | 2)
                        | (8, "写", 2 | 3)
                        | (9, "写", 2)
                );
                add(
                    format!("表 7 · {name} · {kind} · {number}"),
                    unit,
                    Some(grade),
                    pages,
                    preparation,
                );
            }
        }
    }

    for (grade, name, page, preparation) in [
        (7, "七年级", &[23][..], [1, 3, 4]),
        (8, "八年级", &[23][..], [1, 3, 4]),
        (9, "九年级", &[24][..], [1, 3, 5]),
    ] {
        for number in 1..=5 {
            add(
                format!("表 8 · {name} · {number}"),
                "课标学习策略",
                Some(grade),
                page,
                preparation.contains(&number),
            );
        }
    }

    for (heading, academic, teaching) in [
        ("言语技能", &[22][..], [&[22][..], &[22, 23][..], &[23][..]]),
        ("学习策略", &[24][..], [&[25][..]; 3]),
    ] {
        for (index, ability) in ["语言能力", "文化意识", "思维品质", "学习能力"]
            .into_iter()
            .enumerate()
        {
            add(
                format!("{heading} · 学业要求 · {ability}"),
                "课标学业要求",
                None,
                academic,
                index == 3,
            );
        }
        for (index, pages) in teaching.into_iter().enumerate() {
            add(
                format!("{heading} · 教学提示 · 第 {} 段", index + 1),
                "课标教学提示",
                None,
                pages,
                true,
            );
        }
    }

    add("学业质量 · 内涵".into(), "课标学业质量", None, &[26], true);
    for (index, pages) in [&[26][..], &[26][..], &[27][..], &[27][..]]
        .into_iter()
        .enumerate()
    {
        add(
            format!("学业质量 · 描述 · 第 {} 段", index + 1),
            "课标学业质量",
            None,
            pages,
            true,
        );
    }
    rows
}

fn russian_compulsory_implementation_sections() -> Vec<RussianCurriculumRow> {
    type Sections = &'static [(&'static str, &'static [u16])];
    let groups: &[(&str, &str, Sections)] = &[
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "教学建议",
            &[
                ("教学建议 · 1 聚焦核心素养，制订教学目标", &[28]),
                ("教学建议 · 2 整合课程资源，组织教学内容", &[29]),
                ("教学建议 · 3 转变教学理念，创新教学方法", &[29]),
                ("教学建议 · 4 注重综合实践，开展教学活动", &[29, 30]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "教学评价",
            &[
                ("教学评价 · 原则 · 促进学生素养发展", &[30, 31]),
                ("教学评价 · 原则 · 改进和优化教学", &[31]),
                ("教学评价 · 原则 · 评价主体多元化", &[31]),
                ("教学评价 · 原则 · 评价方式多样化", &[31]),
                ("教学评价 · 内容与方法 · 课堂评价", &[31, 32]),
                ("教学评价 · 内容与方法 · 作业评价", &[32]),
                ("教学评价 · 内容与方法 · 单元评价", &[32]),
                ("教学评价 · 内容与方法 · 期末评价", &[32, 33]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "表 9 评价反馈",
            &[
                ("表 9 · 课堂观察", &[33]),
                ("表 9 · 随堂测验", &[33]),
                ("表 9 · 作业批改", &[33]),
                ("表 9 · 单元测试", &[33]),
                ("表 9 · 期末考试", &[33]),
                ("表 9 · 师生交流", &[34]),
                ("表 9 · 座谈讨论", &[34]),
                ("表 9 · 自评互评", &[34]),
                ("表 9 · 学习档案", &[34]),
                ("表 9 · 问卷调查", &[34]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "学业水平考试",
            &[
                ("学业水平考试 · 考试性质和目的", &[35]),
                ("学业水平考试 · 命题原则 · 素养立意", &[35]),
                ("学业水平考试 · 命题原则 · 严格依标", &[35]),
                ("学业水平考试 · 命题原则 · 创新试题形式", &[35]),
                ("学业水平考试 · 命题规划 · 内容范围", &[35]),
                ("学业水平考试 · 命题规划 · 水平要求", &[35, 36]),
                ("学业水平考试 · 命题规划 · 考试形式", &[36]),
                ("学业水平考试 · 命题规划 · 试卷结构", &[36]),
                ("学业水平考试 · 题目命制 · 命题流程", &[36]),
                ("学业水平考试 · 题目命制 · 考查意图", &[36]),
                ("学业水平考试 · 题目命制 · 素材选取", &[36]),
                ("学业水平考试 · 题目命制 · 任务设定", &[36]),
                ("学业水平考试 · 题目命制 · 评分标准", &[36]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "学业水平考试样题",
            &[
                ("样题 1 · 1 来自哪里", &[36]),
                ("样题 1 · 2 年级", &[36]),
                ("样题 1 · 3 周末习惯", &[37]),
                ("样题 1 · 4 是否到过某地", &[37]),
                ("样题 1 · 5 地标在哪座城", &[37]),
                ("样题 2 · 空 1 来处", &[37]),
                ("样题 2 · 空 2 结识", &[37]),
                ("样题 2 · 空 3 承上启下", &[37]),
                ("样题 2 · 空 4 初次来访", &[37]),
                ("样题 2 · 空 5 城市感受", &[37]),
                ("样题 3 · 1 交谈者", &[37]),
                ("样题 3 · 2 地点", &[37]),
                ("样题 3 · 3 熟识程度", &[37]),
                ("样题 4 · 看图写叙述短文", &[38]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "教材编写建议",
            &[
                ("教材编写建议 · 原则 · 育人", &[38]),
                ("教材编写建议 · 原则 · 核心素养", &[38]),
                ("教材编写建议 · 原则 · 文化自信与交流", &[39]),
                ("教材编写建议 · 原则 · 中国实际与时代发展", &[39]),
                ("教材编写建议 · 原则 · 学生发展规律", &[39]),
                ("教材编写建议 · 内容 · 基本内容", &[39]),
                ("教材编写建议 · 内容 · 主题活动", &[39]),
                ("教材编写建议 · 内容 · 跨学科贯通", &[39, 40]),
                ("教材编写建议 · 内容 · 选学", &[40]),
                ("教材编写建议 · 呈现 · 教材架构", &[40]),
                ("教材编写建议 · 呈现 · 教材栏目", &[40]),
                ("教材编写建议 · 呈现 · 习题配置", &[40]),
                ("教材编写建议 · 呈现 · 教材体例", &[41]),
                ("教材编写建议 · 现代信息技术应用", &[41]),
                ("教材编写建议 · 教学辅助资源", &[41]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "课程资源开发与利用",
            &[
                ("课程资源开发与利用 · 1 目标导向", &[42]),
                ("课程资源开发与利用 · 2 核心素养", &[42]),
                ("课程资源开发与利用 · 3 特色资源", &[42]),
                ("课程资源开发与利用 · 4 共建共享", &[42, 43]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME,
            "教学研究与教师培训",
            &[
                ("教师培训 · 内容设计", &[43]),
                ("教师培训 · 学科指导", &[43]),
                ("教师培训 · 多种方式", &[44]),
                ("区域教研 · 协同机制", &[44]),
                ("区域教研 · 主题设计", &[44]),
                ("区域教研 · 整合资源", &[44]),
                ("校本教研 · 聚焦素养", &[45]),
                ("校本教研 · 主题研究", &[45]),
                ("校本教研 · 反思改进", &[45]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_INVENTORY_VOLUME,
            "附录 1 语音",
            &[
                ("附录 1 · 基本读音 · 1 字母读音", &[46]),
                ("附录 1 · 基本读音 · 2 元辅音与清浊", &[46]),
                ("附录 1 · 基本读音 · 3 弱化与清浊变化", &[46]),
                ("附录 1 · 音节和重音 · 1 音节", &[46]),
                ("附录 1 · 音节和重音 · 2 单双多音节", &[46]),
                ("附录 1 · 音节和重音 · 3 重读与非重读", &[46]),
                ("附录 1 · 音节和重音 · 4 重音", &[46]),
                ("附录 1 · 音节和重音 · 5 重音移动", &[46]),
                ("附录 1 · 语调和调型 · 1 语调", &[46]),
                ("附录 1 · 语调和调型 · 2 调型 1", &[46]),
                ("附录 1 · 语调和调型 · 3 调型 2", &[46]),
                ("附录 1 · 语调和调型 · 4 调型 3", &[47]),
                ("附录 1 · 连读和停顿 · 1 连读", &[47]),
                ("附录 1 · 连读和停顿 · 2 停顿", &[47]),
            ],
        ),
        (
            RUSSIAN_COMPULSORY_INVENTORY_VOLUME,
            "附录 2 语法",
            &[
                ("附录 2 · 名词 · 1 性数格", &[48]),
                ("附录 2 · 名词 · 2 特殊复数", &[48]),
                ("附录 2 · 名词 · 3 特殊变格", &[48]),
                ("附录 2 · 名词 · 4 动物性与非动物性", &[48]),
                ("附录 2 · 代词 · 1 性数格", &[48]),
                ("附录 2 · 代词 · 2 人称", &[48]),
                ("附录 2 · 代词 · 3 物主", &[48]),
                ("附录 2 · 代词 · 4 疑问", &[48]),
                ("附录 2 · 代词 · 5 指示", &[48]),
                ("附录 2 · 代词 · 6 限定", &[48]),
                ("附录 2 · 代词 · 7 否定", &[48]),
                ("附录 2 · 形容词 · 性数格", &[48]),
                ("附录 2 · 动词 · 1 不定式", &[48]),
                ("附录 2 · 动词 · 2 变位", &[48]),
                ("附录 2 · 动词 · 3 及物与不及物", &[48]),
                ("附录 2 · 动词 · 4 定向与不定向运动", &[49]),
                ("附录 2 · 动词 · 5 人称", &[49]),
                ("附录 2 · 动词 · 6 时态", &[49]),
                ("附录 2 · 动词 · 7 体", &[49]),
                ("附录 2 · 动词 · 8 第二人称命令式", &[49]),
                ("附录 2 · 数词 · 1 基数", &[49]),
                ("附录 2 · 数词 · 2 序数", &[49]),
                ("附录 2 · 数词 · 3 不定量", &[49]),
                ("附录 2 · 数词 · 4 时间", &[49]),
                ("附录 2 · 数词 · 5 年龄", &[49]),
                ("附录 2 · 副词 · 1 副词", &[49]),
                ("附录 2 · 副词 · 2 谓语副词", &[49]),
                ("附录 2 · 前置词 · 1 前置词", &[49]),
                ("附录 2 · 前置词 · 2 接格", &[49]),
                ("附录 2 · 连接词 · 1 并列连接", &[49]),
                ("附录 2 · 连接词 · 2 что", &[49]),
                ("附录 2 · 句子成分 · 主语和谓语", &[50]),
                ("附录 2 · 简单句 · 1 陈述", &[50]),
                ("附录 2 · 简单句 · 2 疑问", &[50]),
                ("附录 2 · 简单句 · 3 祈使", &[50]),
                ("附录 2 · 复合句 · 1 并列", &[50]),
                ("附录 2 · 复合句 · 2 主从", &[50]),
            ],
        ),
    ];
    groups
        .iter()
        .flat_map(|&(volume, unit, sections)| {
            sections
                .iter()
                .map(move |&(section, pages)| RussianCurriculumRow {
                    section: section.into(),
                    volume,
                    unit,
                    grade: None,
                    pages,
                    preparation: volume == RUSSIAN_COMPULSORY_IMPLEMENTATION_VOLUME
                        || section == "附录 1 · 基本读音 · 1 字母读音",
                    required_headwords: None,
                })
        })
        .collect()
}

fn russian_compulsory_oral_and_teaching_case_sections() -> Vec<RussianCurriculumRow> {
    type Sections = &'static [(&'static str, &'static [u16])];
    let oral: &[(&str, Sections)] = &[
        (
            "问候",
            &[
                ("附录 3 · 问候 · 1 Здравствуй(-те)!", &[51]),
                ("附录 3 · 问候 · 2 Доброе утро!", &[51]),
                ("附录 3 · 问候 · 3 Добрый день!", &[51]),
                ("附录 3 · 问候 · 4 Добрый вечер!", &[51]),
                ("附录 3 · 问候 · 5 Привет!", &[51]),
                ("附录 3 · 问候 · 6 Очень рад(-а) вас видеть!", &[51]),
            ],
        ),
        (
            "结识",
            &[
                (
                    "附录 3 · 结识 · 1 Давай(-те) знакомиться (познакомимся)!",
                    &[51],
                ),
                ("附录 3 · 结识 · 2 Познакомьтесь!", &[51]),
                (
                    "附录 3 · 结识 · 3 Очень рад(-а) познакомиться с вами!",
                    &[51],
                ),
                ("附录 3 · 结识 · 4 Очень приятно!", &[51]),
            ],
        ),
        (
            "告别",
            &[
                ("附录 3 · 告别 · 1 До свидания!", &[51]),
                ("附录 3 · 告别 · 2 До завтра!", &[51]),
                ("附录 3 · 告别 · 3 До скорой встречи!", &[51]),
                ("附录 3 · 告别 · 4 До встречи!", &[51]),
                ("附录 3 · 告别 · 5 Пока!", &[51]),
                ("附录 3 · 告别 · 6 Спокойной ночи!", &[51]),
            ],
        ),
        (
            "祝贺",
            &[
                ("附录 3 · 祝贺 · 1 С праздником!", &[52]),
                ("附录 3 · 祝贺 · 2 С Новым годом!", &[52]),
                ("附录 3 · 祝贺 · 3 Желаю счастья!", &[52]),
                ("附录 3 · 祝贺 · 4 Удачи!", &[52]),
            ],
        ),
        (
            "请求",
            &[
                ("附录 3 · 请求 · 1 Скажите, пожалуйста…", &[52]),
                ("附录 3 · 请求 · 2 Будьте добры…", &[52]),
                ("附录 3 · 请求 · 3 Не скажете ли вы…", &[52]),
            ],
        ),
        (
            "赞同",
            &[
                ("附录 3 · 赞同 · 1 Да.", &[52]),
                ("附录 3 · 赞同 · 2 Хорошо.", &[52]),
                ("附录 3 · 赞同 · 3 Да, конечно.", &[52]),
            ],
        ),
        (
            "致谢与回答",
            &[
                ("附录 3 · 致谢与回答 · 1 Спасибо!", &[52]),
                ("附录 3 · 致谢与回答 · 2 Большое (Огромное) спасибо!", &[52]),
                ("附录 3 · 致谢与回答 · 3 Благодарю вас!", &[52]),
                ("附录 3 · 致谢与回答 · 4 Пожалуйста!", &[52]),
                ("附录 3 · 致谢与回答 · 5 Не за что!", &[52]),
            ],
        ),
        (
            "致歉与回答",
            &[
                ("附录 3 · 致歉与回答 · 1 Простите, пожалуйста.", &[52]),
                ("附录 3 · 致歉与回答 · 2 Извините, пожалуйста.", &[52]),
                ("附录 3 · 致歉与回答 · 3 К сожалению.", &[53]),
                ("附录 3 · 致歉与回答 · 4 Пожалуйста.", &[53]),
                ("附录 3 · 致歉与回答 · 5 Ничего.", &[53]),
            ],
        ),
    ];
    let cases: &[(&str, Sections)] = &[
        (
            "主题活动",
            &[
                ("案例 1 · 设计与目标 · 活动设计", &[94]),
                ("案例 1 · 设计与目标 · 活动目标", &[94]),
                ("案例 1 · 活动内容 · 1 语言知识", &[94]),
                ("案例 1 · 活动内容 · 2 文化知识", &[94]),
                ("案例 1 · 活动内容 · 3 言语技能", &[95]),
                ("案例 1 · 活动内容 · 4 学习策略", &[95]),
                ("案例 1 · 活动 1 · 看图描述", &[95]),
                ("案例 1 · 活动 2 · 依范例表达场景", &[95, 96]),
                ("案例 1 · 活动 3 · 听对话描述主人公", &[96]),
                ("案例 1 · 活动 4 · 情境表达交流", &[96, 97]),
                ("案例 1 · 活动 5 · 听短文并转述", &[97]),
                ("案例 1 · 活动 6 · 读家庭兴趣短文", &[98]),
                ("案例 1 · 活动 7 · 按系列图片讲述", &[98]),
                ("案例 1 · 活动 8 · 说明健康的业余生活", &[98, 99]),
                ("案例 1 · 活动 9 · 说明家人工作与兴趣", &[99]),
            ],
        ),
        (
            "文化专题活动",
            &[
                ("案例 2 · 设计与目标 · 活动设计", &[99, 100]),
                ("案例 2 · 设计与目标 · 活动目标", &[100]),
                ("案例 2 · 活动要求 · 1 收集材料与礼仪", &[100]),
                ("案例 2 · 活动要求 · 2 编排和展示", &[100]),
                ("案例 2 · 活动要求 · 3 自评互评", &[100]),
                ("案例 2 · 活动准备 · 1 任务布置", &[100]),
                ("案例 2 · 活动准备 · 2 人员分配", &[100, 101]),
                ("案例 2 · 活动准备 · 3 小组准备", &[101]),
                ("案例 2 · 情境导入 · 1 展示材料", &[101]),
                ("案例 2 · 情境导入 · 2 穿插提问", &[101]),
                ("案例 2 · 小组展示 · 1 短剧表演", &[101]),
                ("案例 2 · 小组展示 · 2 诗歌朗诵", &[101]),
                ("案例 2 · 小组展示 · 3 歌曲比赛", &[101]),
                ("案例 2 · 小组展示 · 4 舞蹈表演", &[101]),
                ("案例 2 · 交流感想 · 1 展示手工作品", &[101]),
                ("案例 2 · 交流感想 · 2 讨论与分享", &[101]),
                ("案例 2 · 交流感想 · 3 按角色演唱", &[102]),
                ("案例 2 · 活动评价 · 1 评价量表", &[103]),
                ("案例 2 · 活动评价 · 2 作业布置", &[103]),
                ("案例 2 · 实施建议 · 1 年级梯度", &[103]),
                ("案例 2 · 实施建议 · 2 活用情境材料", &[103]),
                ("案例 2 · 实施建议 · 3 循环进阶", &[104]),
                ("案例 2 · 实施建议 · 4 校情与本地", &[104]),
            ],
        ),
    ];
    [
        (RUSSIAN_COMPULSORY_ORAL_VOLUME, None, oral),
        (RUSSIAN_COMPULSORY_CASES_VOLUME, Some(8), cases),
    ]
    .into_iter()
    .flat_map(|(volume, grade, groups)| {
        groups.iter().flat_map(move |&(unit, sections)| {
            sections
                .iter()
                .map(move |&(section, pages)| RussianCurriculumRow {
                    section: section.into(),
                    volume,
                    unit,
                    grade,
                    pages,
                    preparation: true,
                    required_headwords: None,
                })
        })
    })
    .collect()
}

fn russian_vocabulary_forms(text: &str) -> impl Iterator<Item = &str> {
    text.split(|c| !matches!(c, 'А'..='я' | 'Ё' | 'ё' | '\u{301}' | ' ' | '-'))
        .map(|form| form.trim_matches([' ', '-']))
        .filter(|word| !word.is_empty())
}

fn russian_compulsory_lexicon_sections(rows: &[Requirement]) -> Result<Vec<RussianCurriculumRow>> {
    const COUNTS: &[(&[u16], usize, usize)] = &[
        (&[54], 6, 1),
        (&[55], 23, 3),
        (&[56], 23, 1),
        (&[57], 24, 4),
        (&[58], 23, 5),
        (&[59], 23, 4),
        (&[60], 24, 3),
        (&[61], 23, 2),
        (&[62], 21, 1),
        (&[63], 22, 0),
        (&[64], 22, 2),
        (&[65], 23, 0),
        (&[66], 24, 3),
        (&[67], 24, 4),
        (&[68], 23, 1),
        (&[69], 23, 2),
        (&[70], 24, 4),
        (&[71], 23, 1),
        (&[72], 23, 2),
        (&[73], 23, 5),
        (&[74], 24, 1),
        (&[75], 23, 2),
        (&[76], 24, 2),
        (&[77], 24, 2),
        (&[78], 24, 2),
        (&[79], 23, 4),
        (&[80], 23, 0),
        (&[81], 24, 0),
        (&[82], 24, 2),
        (&[83], 24, 3),
        (&[84], 24, 3),
        (&[85], 23, 4),
        (&[86], 23, 1),
        (&[87], 24, 2),
        (&[88], 22, 2),
        (&[89], 22, 2),
        (&[90], 21, 0),
        (&[91], 20, 2),
        (&[92], 21, 0),
        (&[93], 18, 0),
    ];
    ensure!(
        rows.len() == COUNTS.iter().map(|&(_, count, _)| count).sum::<usize>(),
        "义教俄语课标附录 4 已核词条数不完整"
    );
    let mut rows = rows.iter();
    let mut seen = BTreeSet::new();
    let mut scopes = Vec::new();
    for &(pages, count, elective_count) in COUNTS {
        let page = pages[0];
        let mut electives = 0;
        for (index, row) in rows.by_ref().take(count).enumerate() {
            let entry = row.lexeme.as_ref().context("义教俄语课标缺词条信息")?;
            let letter: String = entry
                .headword
                .chars()
                .take(1)
                .flat_map(char::to_uppercase)
                .collect();
            let expanded_headword = entry
                .headword
                .strip_suffix("(-те)")
                .map(|stem| format!("{stem}/{stem}те"));
            let headword = expanded_headword.as_deref().unwrap_or(&entry.headword);
            let headword = headword.strip_suffix(" (не)").unwrap_or(headword);
            let printed_forms: BTreeSet<_> = russian_vocabulary_forms(headword)
                .chain(
                    entry
                        .form_note
                        .iter()
                        .flat_map(|note| russian_vocabulary_forms(note)),
                )
                .collect();
            let forms: BTreeSet<_> = entry.forms.iter().map(String::as_str).collect();
            let mark = if entry.elective { "★ " } else { "" };
            let ordinal = index + 1;
            let group = match (page, ordinal) {
                (91, 13..) | (92, _) => Some("基数词"),
                (93, 1..=10) => Some("顺序数词"),
                (93, 11..) => Some("专有名词"),
                _ => None,
            };
            ensure!(
                usize::from(entry.ordinal) == ordinal
                    && !entry.meaning.trim().is_empty()
                    && !letter.is_empty()
                    && entry.letter == letter
                    && entry.group.as_deref() == group
                    && !forms.is_empty()
                    && forms.len() == entry.forms.len()
                    && forms == printed_forms
                    && entry.printed_tag.as_deref().is_none_or(|tag| {
                        matches!(
                            tag,
                            "阳" | "阴"
                                | "中"
                                | "复"
                                | "未"
                                | "完"
                                | "短尾"
                                | "阳，不变"
                                | "中，不变"
                        )
                    })
                    && seen.insert(entry.headword.as_str()),
                "义教俄语课标附录 4 第 {page} 页第 {ordinal} 条的词形或编号不符"
            );
            electives += usize::from(entry.elective);
            let group_label = group.map(|name| format!("{name} · ")).unwrap_or_default();
            scopes.push(RussianCurriculumRow {
                section: format!(
                    "附录 4 · 第 {page} 页 · {ordinal} · {group_label}{mark}{}",
                    entry.headword
                ),
                volume: RUSSIAN_COMPULSORY_LEXICON_VOLUME,
                unit: if entry.elective {
                    "选学词"
                } else {
                    "必学词"
                },
                grade: None,
                pages,
                preparation: false,
                required_headwords: None,
            });
        }
        ensure!(
            electives == elective_count,
            "义教俄语课标附录 4 第 {page} 页选学数量不符"
        );
    }
    Ok(scopes)
}

fn check_russian_compulsory_requirements(graph: &Catalog, rows: &[Requirement]) -> Result<()> {
    let mut expected: Vec<_> = russian_compulsory_objective_sections()
        .chain(russian_compulsory_knowledge_sections())
        .chain(russian_compulsory_skills_sections())
        .chain(russian_compulsory_implementation_sections())
        .chain(russian_compulsory_oral_and_teaching_case_sections())
        .collect();
    let lexicon_rows = rows
        .get(expected.len()..)
        .context("义教俄语课标正文或附录缺项")?;
    expected.extend(russian_compulsory_lexicon_sections(lexicon_rows)?);
    ensure!(
        graph.sources[RUSSIAN_COMPULSORY_SOURCE].url == RUSSIAN_COMPULSORY_PDF
            && rows.len() == expected.len(),
        "义教俄语课标目录条目或正式原件不完整"
    );
    let mut registered = BTreeSet::new();
    let mut lexicon_questions = BTreeSet::new();
    for (row, expected) in rows.iter().zip(expected) {
        let RussianCurriculumRow {
            section,
            volume,
            unit,
            grade,
            pages,
            preparation,
            required_headwords,
        } = expected;
        let reference = format!("{RUSSIAN_COMPULSORY_PDF}#page={}", pages[0] + 7);
        let location = if let [page] = pages {
            format!("印刷第 {page} 页")
        } else {
            format!("印刷第 {}–{} 页", pages[0], pages[pages.len() - 1])
        };
        ensure!(
            row.section == section
                && row.grade == grade
                && row.printed_pages.as_deref() == Some(pages)
                && row.reference.as_deref() == Some(&reference)
                && row.preparation_only == preparation
                && row.required_headwords == required_headwords
                && row.lexeme.is_some() == (volume == RUSSIAN_COMPULSORY_LEXICON_VOLUME)
                && row
                    .observation
                    .as_ref()
                    .is_some_and(|text| !text.trim().is_empty()),
            "义教俄语课标 {section} 的册次、原页、年级或取证方式不符"
        );
        let poetry = section == "表 7 · 八年级 · 读 · 2";
        ensure!(
            row.required_readings == poetry.then_some([3, 5])
                && if poetry {
                    (3..=5).contains(&row.reading_samples.len())
                        && row.reading_samples.iter().all(|sample| {
                            !sample.author.trim().is_empty()
                                && !sample.title.trim().is_empty()
                                && sample
                                    .reference
                                    .starts_with("https://www.culture.ru/poems/")
                        })
                        && row
                            .reading_samples
                            .iter()
                            .map(|sample| &sample.reference)
                            .collect::<BTreeSet<_>>()
                            .len()
                            == row.reading_samples.len()
                } else {
                    row.reading_samples.is_empty()
                },
            "义教俄语课标 {section} 的朗读材料或首数不符"
        );
        let ids = row.topics.as_ref().context("义教俄语课标缺知识点清单")?;
        ensure!(!ids.is_empty(), "义教俄语课标 {section} 无知识点");
        if row.lexeme.is_some() {
            ensure!(
                ids.len() == 1 && row.questions.iter().all(|id| lexicon_questions.insert(id)),
                "义教俄语课标 {section} 缺独立词条题证"
            );
        }
        for id in ids {
            let topic = graph
                .topics
                .get(id)
                .with_context(|| format!("未知俄语知识点 {id}"))?;
            let mut placements = topic.editions.iter().filter(|placement| {
                placement.volume == volume && placement.chapter.as_deref() == Some(&row.section)
            });
            let placement = placements.next().context("义教俄语课标缺少原页入口")?;
            ensure!(
                placements.next().is_none(),
                "义教俄语课标 {section} 的知识点 {id} 重复登记原页入口"
            );
            let questions = &placement.diagnostic_questions;
            ensure!(
                topic.subject == "俄语"
                    && topic.band == "初中"
                    && (7..=9).contains(&topic.grade)
                    && grade.is_none_or(|expected| expected == topic.grade)
                    && placement.name == RUSSIAN_COMPULSORY_EDITION
                    && placement.unit.as_deref() == Some(unit)
                    && placement.grade == Some(topic.grade)
                    && placement.grade_range.is_none()
                    && placement.band.as_deref() == Some("初中")
                    && placement.reference.as_deref() == Some(&reference)
                    && placement.location == location
                    && questions.len() == 2
                    && questions.iter().enumerate().all(|(i, q)| {
                        row.questions.contains(q)
                            && graph.questions.get(q).is_some_and(|question| {
                                question.topic == *id && question.transfer == (i == 1)
                            })
                    }),
                "义教俄语课标 {section} 的知识点 {id} 缺原页、同年级或配套题证"
            );
            if let Some(entry) = &row.lexeme
                && id.starts_with("ru.standard-lexicon-")
            {
                let basic_forms: BTreeSet<_> =
                    russian_vocabulary_forms(&graph.questions[&questions[0]].prompt).collect();
                ensure!(
                    topic.source == RUSSIAN_COMPULSORY_SOURCE
                        && entry
                            .forms
                            .iter()
                            .all(|form| basic_forms.contains(form.as_str())),
                    "义教俄语课标 {section} 缺词头或附列词形"
                );
            }
            if volume == RUSSIAN_COMPULSORY_ORAL_VOLUME {
                ensure!(
                    ids.len() == 1
                        && graph.questions[&questions[0]]
                            .audio
                            .as_deref()
                            .is_some_and(|audio| audio
                                .starts_with(&format!("ru-standard-oral-p{}-", pages[0]))),
                    "义教俄语课标 {section} 缺少该原页口头用语录音"
                );
            }
            registered.insert((id.as_str(), row.section.as_str()));
        }
        ensure!(
            row.questions.len() == ids.len() * 2,
            "义教俄语课标 {section} 的题证与知识点不一致"
        );
    }
    ensure!(
        graph.topics.values().all(|topic| {
            topic
                .editions
                .iter()
                .filter(|placement| is_russian_compulsory_volume(&placement.volume))
                .all(|placement| {
                    placement
                        .chapter
                        .as_deref()
                        .is_some_and(|section| registered.remove(&(topic.id.as_str(), section)))
                })
        }) && registered.is_empty(),
        "义教俄语课标对照和知识点原页入口不一致"
    );
    Ok(())
}

pub fn check(graph: &Catalog) -> Result<usize> {
    pages::check(graph)?;
    let integrated_practice = crate::integrated_practice::check(graph)?;
    let civics = check_subject(
        graph,
        "道德与法治",
        include_str!("../content/standards/civics.json"),
    )?;
    let politics = check_subject(
        graph,
        "思想政治",
        include_str!("../content/standards/politics.json"),
    )?;
    let biology = check_subject(
        graph,
        "生物",
        include_str!("../content/standards/biology.json"),
    )?;
    let history = check_subject(
        graph,
        "历史",
        include_str!("../content/standards/history.json"),
    )?;
    let geography = check_subject(
        graph,
        "地理",
        include_str!("../content/standards/geography.json"),
    )?;
    let english = check_subject(
        graph,
        "英语",
        include_str!("../content/standards/english.json"),
    )?;
    let russian = check_subject(graph, "俄语", RUSSIAN_COMPULSORY)?;
    let chinese = check_subject(
        graph,
        "语文",
        include_str!("../content/standards/chinese.json"),
    )?;
    let science = check_subject(
        graph,
        "科学",
        include_str!("../content/standards/science.json"),
    )?;
    let physics = check_subject(
        graph,
        "物理",
        include_str!("../content/standards/physics.json"),
    )?;
    let chemistry = check_subject(
        graph,
        "化学",
        include_str!("../content/standards/chemistry.json"),
    )?;
    let math = check_subject(
        graph,
        "数学",
        include_str!("../content/standards/math.json"),
    )?;
    let information_technology = check_subject(
        graph,
        "信息科技",
        include_str!("../content/standards/information-technology.json"),
    )?;
    let senior_information_technology = check_subject(
        graph,
        "信息科技",
        include_str!("../content/standards/information-technology-senior.json"),
    )?;
    let engineering = check_subject(
        graph,
        "技术与工程",
        include_str!("../content/standards/technology-engineering.json"),
    )?;
    let labor = check_subject(
        graph,
        "劳动",
        include_str!("../content/standards/labor.json"),
    )?;
    let senior_arts = check_subject(
        graph,
        "艺术",
        include_str!("../content/standards/arts-senior.json"),
    )?;
    let arts = check_subject(
        graph,
        "艺术",
        include_str!("../content/standards/arts.json"),
    )?;
    let physical_education = check_subject(
        graph,
        "体育与健康",
        include_str!("../content/standards/physical-education.json"),
    )?;
    let senior_physical_education = check_subject(
        graph,
        "体育与健康",
        include_str!("../content/standards/physical-education-senior.json"),
    )?;
    Ok(integrated_practice
        + senior_physical_education
        + physical_education
        + labor
        + arts
        + senior_arts
        + engineering
        + politics
        + civics
        + biology
        + history
        + geography
        + english
        + russian
        + chinese
        + science
        + physics
        + chemistry
        + math
        + information_technology
        + senior_information_technology)
}

fn check_senior_vocabulary_pages(graph: &Catalog, requirements: &[Requirement]) -> Result<()> {
    let mut expected = BTreeMap::new();
    for scope in graph
        .topics
        .values()
        .flat_map(|topic| &topic.editions)
        .filter(|scope| scope.name == SENIOR_EDITION)
    {
        let (category, pages) = match scope.volume.as_str() {
            SENIOR_REVIEW_VOCABULARY => ("义教词汇复习", 73..=129),
            SENIOR_REQUIRED_VOCABULARY => ("必修词汇", 73..=129),
            SENIOR_SELECTIVE_VOCABULARY => ("选择性必修词汇", 73..=129),
            SENIOR_COUNTRY_NAMES => ("国家名称参考", 130..=132),
            _ => continue,
        };
        let reference = scope
            .reference
            .as_deref()
            .context("高中附录 2 词汇入口缺少原页链接")?;
        let printed_page = reference
            .rsplit_once("#page=")
            .and_then(|(_, page)| page.parse::<u16>().ok())
            .and_then(|page| page.checked_sub(3))
            .filter(|page| pages.contains(page))
            .with_context(|| format!("高中附录 2 无效词汇页链接 {reference}"))?;
        let section = format!("附录 2 {category} · 印刷第 {printed_page} 页");
        let (_, original, questions) = expected
            .entry(section)
            .or_insert_with(|| (printed_page, reference, BTreeSet::new()));
        ensure!(*original == reference, "高中附录 2 同一词汇页链接不一致");
        questions.extend(scope.diagnostic_questions.iter().map(String::as_str));
    }
    for row in requirements.iter().filter(|row| {
        row.section.starts_with("附录 2 义教词汇复习")
            || row.section.starts_with("附录 2 必修词汇")
            || row.section.starts_with("附录 2 选择性必修词汇")
            || row.section.starts_with("附录 2 国家名称参考")
    }) {
        let (page, reference, questions) = expected
            .remove(&row.section)
            .with_context(|| format!("高中附录 2 登记缺少逐词入口 {}", row.section))?;
        let registered_questions: BTreeSet<_> = row.questions.iter().map(String::as_str).collect();
        ensure!(
            row.printed_pages.as_deref() == Some(&[page])
                && row.reference.as_deref() == Some(reference)
                && row.topics.is_some()
                && registered_questions == questions,
            "高中附录 2 的原页与题证须与逐词入口一致 {}",
            row.section
        );
    }
    ensure!(
        expected.is_empty(),
        "高中附录 2 缺少逐页课标登记 {:?}",
        expected.keys().collect::<Vec<_>>()
    );
    Ok(())
}

// A topic's original source stays intact when a later textbook supplies a question pair.
fn paired_page_source(standard: &str, origin: &str) -> bool {
    match standard {
        "moe-arts-2025" => origin == "primary-arts-pep-visual-books",
        "moe-senior-arts-2020" => matches!(
            origin,
            "senior-arts-shanghai-selective-books"
                | "senior-arts-shanghai-required-books"
                | "senior-arts-guangdong-required-books"
                | "senior-arts-guangdong-selective-books"
                | "senior-arts-pep-required-books"
                | "senior-arts-pep-selective-books"
                | "senior-arts-2025-revision-commentary"
        ),
        "moe-junior-history-2025" => matches!(
            origin,
            "pep-54-world-history-second-2019-platform"
                | "pep-history-grade7-lower-2024-approved-student"
                | "pep-history-grade7-upper-2022-platform"
                | "pep-history-grade9-lower-2018-platform"
                | "pep-history-nine-upper-cities-and-exchange-r240"
                | "pep-history-nine-upper-early-civilization-r246"
                | "pep-history-nine-upper-greece-rome-r220"
        ),
        "moe-senior-history-2025" => matches!(
            origin,
            "pep-history-china-survey-upper-initial-units-r303"
                | "pep-history-china-survey-upper-prc-to-reference-r306"
                | "pep-history-china-survey-upper-republic-to-1949-r305"
                | "pep-history-china-survey-upper-song-to-late-qing-r304"
                | "pep-history-cultural-exchange-platform"
                | "pep-history-economic-life-platform-pdf"
                | "pep-history-global-survey-lower-platform"
        ),
        "moe-senior-math-2025" => matches!(origin, "math-pep-a42-historical-2008"),
        "moe-physics-2025" => matches!(
            origin,
            "moe-physics-2022"
                | "pep-junior-physics-nine-2022"
                | "pep-physics-eight-upper-sound-original-pages-r236"
                | "pep-physics-junior-eight-lower-mechanics-records-r231"
                | "physics-jiangsu-eight-lower-page-practice"
                | "physics-jiangsu-nine-lower-page-practice"
                | "physics-jiangsu-nine-upper-page-practice"
                | "physics-jiaoke-eight-upper-page-practice"
        ),
        "moe-senior-physics-2025" => matches!(
            origin,
            "moe-physics-2025"
                | "moe-senior-standards"
                | "pep-physics-selective-three-atomic-original-pages-r221"
                | "pep-physics-selective-three-glossary-original-pages-r226"
                | "pep-physics-senior-selective-third-2017"
        ),
        "moe-biology-2025" => matches!(
            origin,
            "biology-bnu-seven-lower-page-practice"
                | "biology-jishao-eight-upper-reading"
                | "biology-jishao-revised-junior-reading-r354"
                | "biology-jishao-revised-junior-reading-r357"
                | "biology-north-revised-junior-reading-r354"
                | "biology-north-revised-junior-reading-r358"
                | "biology-suke-revised-junior-reading-r354"
                | "biology-suke-revised-junior-reading-r356"
                | "hebei-biology-grade7-upper-2022-official-images"
                | "pep-biology-grade7-lower-2022-platform-pdf"
                | "pep-biology-grade7-upper-2022-platform-pdf"
                | "pep-biology-grade8-lower-2022-platform-pdf"
        ),
        "moe-senior-biology-2025" => matches!(origin, "moe-biology-2025"),
        "moe-chemistry-2025" => matches!(
            origin,
            "chemistry-beijing-nine-lower-page-practice"
                | "chemistry-hujiao-nine-upper-page-practice"
        ),
        "moe-senior-chemistry-2025" => matches!(
            origin,
            "chemistry-sstp-structure-page-practice"
                | "moe-chemistry-2025"
                | "moe-senior-standards"
        ),
        "moe-civics-2025" => matches!(
            origin,
            "civics-pep-eight-upper-social-life-and-responsibility"
                | "pep-civics-five-four-four-upper-our-class-r247"
                | "pep-civics-grade2-lower-2022-revised-platform"
                | "pep-civics-grade2-upper-2022-revised-platform"
                | "pep-civics-grade3-lower-2022-platform"
                | "pep-civics-grade5-upper-2022-revised-platform"
        ),
        "moe-junior-geography-2025" => matches!(
            origin,
            "geography-guangdong-eight-upper-page-practice"
                | "geography-guangdong-seven-upper-page-practice"
                | "geography-xiang-eight-upper-page-practice"
                | "guangdong-geography-grade8-lower-2022-revised"
                | "hunan-geography-grade8-lower-2022-revised"
                | "pep-geography-grade7-lower-2022-platform"
                | "pep-geography-grade8-lower-2022-revised"
                | "pep-geography-grade8-upper-2022-revised"
                | "star-map-geography-grade8-lower-2022-revised"
        ),
        "moe-senior-geography-2025" => {
            matches!(origin, "geography-hunan-selective3-resources-environment")
        }
        _ => false,
    }
}

fn check_subject(graph: &Catalog, subject: &str, mapping: &str) -> Result<usize> {
    let standards: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(mapping).with_context(|| format!("读取{subject}课标对照"))?;
    ensure!(!standards.is_empty(), "{subject}课标对照为空");
    let mut count = 0;
    for (source, requirements) in standards {
        ensure!(graph.sources.contains_key(&source), "未知课标来源 {source}");
        let current_source = match subject {
            "道德与法治" => source == "moe-civics-2025",
            "思想政治" => source == "moe-senior-politics-2025",
            "体育与健康" => {
                matches!(
                    source.as_str(),
                    "moe-pe-health-2025" | "moe-senior-pe-health-2025"
                )
            }
            "劳动" => matches!(
                source.as_str(),
                "moe-labor-2025" | "moe-senior-labor-plan-2025"
            ),
            "艺术" => matches!(source.as_str(), "moe-arts-2025" | "moe-senior-arts-2020"),
            "俄语" => source == RUSSIAN_COMPULSORY_SOURCE,
            _ => true,
        };
        ensure!(current_source, "未知的{subject}修订课标来源 {source}");
        ensure!(!requirements.is_empty(), "课标 {source} 没有已登记的要求");
        if source == RUSSIAN_COMPULSORY_SOURCE {
            check_russian_compulsory_requirements(graph, &requirements)?;
        }
        if source == "en-senior-2025" {
            check_senior_vocabulary_pages(graph, &requirements)?;
        }
        if source == "zh-comp-2025" {
            check_chinese_stage_objectives(graph, &requirements)?;
        }
        if source == "zh-senior-2025" {
            check_senior_chinese_objectives(graph, &requirements)?;
        }
        let mut sections = BTreeSet::new();
        for requirement in &requirements {
            let section = requirement.section.trim();
            ensure!(
                !section.is_empty() && !requirement.outcome.trim().is_empty(),
                "课标 {source} 缺少条款或学习要求"
            );
            ensure!(sections.insert(section), "课标 {source} 条款重复 {section}");
            if matches!(
                subject,
                "历史"
                    | "生物"
                    | "道德与法治"
                    | "思想政治"
                    | "技术与工程"
                    | "劳动"
                    | "体育与健康"
                    | "艺术"
            ) {
                ensure!(
                    requirement
                        .reference
                        .as_deref()
                        .is_some_and(|url| url.starts_with("https://")),
                    "{subject}条款 {section} 缺少课标来源链接"
                );
            }
            ensure!(
                !requirement.questions.is_empty(),
                "课标条款 {section} 缺少诊断题"
            );
            if matches!(
                subject,
                "生物" | "道德与法治" | "思想政治" | "技术与工程" | "劳动" | "体育与健康" | "艺术"
            ) {
                let anchored = if source == "moe-senior-arts-2020" {
                    // The ministry publishes this PDF as one member of a ZIP archive.
                    let printed = requirement.printed_pages.as_deref().unwrap_or_default();
                    requirement.reference.as_deref() == Some(graph.sources[&source].url.as_str())
                        && requirement.archive_member.as_deref()
                            == Some("13.普通高中艺术课程标准（2017年版2020年修订）.pdf")
                        && requirement.pdf_pages.as_ref().is_some_and(|leaves| {
                            printed.len() == leaves.len()
                                && printed
                                    .iter()
                                    .zip(leaves)
                                    .all(|(p, leaf)| p.checked_add(8) == Some(*leaf))
                        })
                } else {
                    requirement
                        .reference
                        .as_deref()
                        .and_then(|url| url.rsplit_once("#page="))
                        .is_some_and(|(_, leaf)| leaf.parse::<u16>().is_ok_and(|page| page > 0))
                };
                let pages = requirement.printed_pages.as_deref().unwrap_or_default();
                ensure!(
                    anchored && !pages.is_empty() && pages.iter().all(|p| *p > 0),
                    "{subject}条款 {section} 缺少原书印刷页或 PDF 页码"
                );
            }
            if source == "moe-arts-2025" {
                let page = requirement
                    .printed_pages
                    .as_ref()
                    .and_then(|pages| pages.first());
                let reference = page.map(|page| {
                    format!(
                        "{}#page={}",
                        graph.sources[&source].url,
                        u32::from(*page) + 3
                    )
                });
                ensure!(
                    reference.is_some() && requirement.reference == reference,
                    "艺术条款 {section} 的链接与修订版印刷首页不符"
                );
                let grade = match section.split(" · ").nth(3) {
                    Some("六年级") => Some(6),
                    Some("七年级") => Some(7),
                    _ => None,
                };
                ensure!(
                    requirement.grade == grade,
                    "艺术条款 {section} 的分年级标记不符"
                );
            }
            let mut seen = BTreeSet::new();
            let mut evidence_topics = BTreeSet::new();
            let mut evidence_sources = BTreeSet::new();
            let mut evidence_subjects = BTreeSet::new();
            let mut has_basic = false;
            let mut has_transfer = false;
            let pe_course_goal =
                source == "moe-pe-health-2025" && section.starts_with("课程总目标 · ");
            let mut pe_goal_modes = BTreeSet::new();
            for id in &requirement.questions {
                ensure!(seen.insert(id), "课标条款 {section} 重复引用题目 {id}");
                let question = graph
                    .questions
                    .get(id)
                    .with_context(|| format!("课标条款 {section} 的题目不存在 {id}"))?;
                ensure!(!question.preview, "课标条款 {section} 引用了例题 {id}");
                has_basic |= !question.transfer;
                has_transfer |= question.transfer;
                let topic = &graph.topics[&question.topic];
                // 道德与法治修订课标印刷第16页：五四学制六、七年级为第三学段。
                // 六年级初中题另核同版同页题组，不能仅按年级放行。
                let civics_six =
                    source == "moe-civics-2025" && topic.band == "初中" && topic.grade == 6;
                if source == "moe-arts-2025" {
                    ensure!(
                        matches!(
                            (requirement.stage, topic.grade),
                            (Some(1), 1..=2)
                                | (Some(2), 3..=5)
                                | (Some(3), 6..=7)
                                | (Some(4), 8..=9)
                        ),
                        "艺术条款 {section} 的题目 {id} 需要同学段的题证"
                    );
                    ensure!(
                        requirement.grade.is_none_or(|grade| grade == topic.grade),
                        "艺术条款 {section} 的题目 {id} 需要同年级的题证"
                    );
                    let discipline = section.split(" · ").nth(1);
                    let topic_discipline = topic.unit.split_once(" · ").map(|(name, _)| name);
                    ensure!(
                        discipline.is_some() && discipline == topic_discipline,
                        "艺术条款 {section} 的题目 {id} 需要同一艺术分项的题证"
                    );
                }
                if pe_course_goal {
                    let stage = match (topic.band.as_str(), topic.grade) {
                        ("小学", 1..=2) => 1,
                        ("小学", 3..=4) => 2,
                        ("小学", 5..=6) => 3,
                        ("初中", 7..=9) => 4,
                        _ => anyhow::bail!("课标总目标 {section} 的题目 {id} 需要义教题证"),
                    };
                    pe_goal_modes.insert((stage, question.transfer));
                } else if matches!(source.as_str(), "moe-civics-2025" | "moe-pe-health-2025")
                    || source == "moe-labor-2025" && !section.starts_with("课程总目标")
                {
                    let matched = matches!(
                        (requirement.stage, topic.band.as_str(), topic.grade),
                        (Some(1), "小学", 1..=2)
                            | (Some(2), "小学", 3..=4)
                            | (Some(3), "小学", 5..=6)
                            | (Some(4), "初中", 7..=9)
                    ) || (civics_six && requirement.stage == Some(3));
                    ensure!(
                        matched,
                        "{subject}条款 {section} 的题目 {id} 需要同学段的题证"
                    );
                }
                if source == "moe-science-2025" {
                    let matches_stage = matches!(
                        (
                            section.split('·').next().unwrap_or("").trim(),
                            topic.band.as_str(),
                            topic.grade
                        ),
                        ("第一学段", "小学", 1..=2)
                            | ("第二学段", "小学", 3..=4)
                            | ("第三学段", "小学", 5..=6)
                            | ("第四学段", "初中", 7..=9)
                    );
                    ensure!(
                        topic.subject == "科学" && matches_stage,
                        "科学条款 {section} 的题目 {id} 需要同学段的科学题证"
                    );
                }
                if matches!(
                    source.as_str(),
                    "moe-senior-information-technology-2025"
                        | "moe-senior-physics-2025"
                        | "moe-senior-chemistry-2025"
                        | "moe-senior-math-2025"
                        | "moe-senior-geography-2025"
                        | "moe-senior-history-2025"
                        | "moe-senior-biology-2025"
                        | "moe-senior-politics-2025"
                        | "moe-senior-labor-plan-2025"
                        | "moe-senior-general-technology-2020"
                        | pages::ENGINEERING
                        | "moe-senior-pe-health-2025"
                        | "moe-senior-arts-2020"
                ) {
                    ensure!(
                        topic.band == "高中" && (10..=12).contains(&topic.grade),
                        "高中{subject}条款 {section} 的题目 {id} 需要高中题证"
                    );
                }
                if matches!(
                    source.as_str(),
                    "moe-physics-2025"
                        | "moe-chemistry-2025"
                        | "moe-junior-geography-2025"
                        | "moe-junior-history-2025"
                        | "moe-biology-2025"
                ) {
                    ensure!(
                        topic.band == "初中" && (7..=9).contains(&topic.grade),
                        "初中{subject}条款 {section} 的题目 {id} 需要初中{subject}题证"
                    );
                }
                if subject == "数学" && source == "moe-math-2025" {
                    ensure!(
                        matches!(
                            (topic.band.as_str(), topic.grade),
                            ("小学", 1..=6) | ("初中", 7..=9)
                        ) || (topic.grade == 6
                            && topic.band == "初中"
                            // 数学课标修订版第15页，五四学制六至七年级衔接六三学制第三、第四学段。
                            && matches!(
                                section.split('·').next().unwrap_or("").trim(),
                                "第三学段" | "第四学段"
                            )
                            && topic.editions.iter().any(|edition| {
                                edition.grade == Some(6)
                                    && edition.band.as_deref() == Some("初中")
                                    && edition.name.contains("五四学制")
                                    && edition.has_page_reference()
                                    && edition.diagnostic_questions.contains(id)
                            })),
                        "义教数学条款 {section} 的题目 {id} 需要义教学段题证"
                    );
                }
                if civics_six || paired_page_source(&source, &topic.source) {
                    ensure!(
                        topic.editions.iter().any(|edition| {
                            if civics_six
                                && (edition.band.as_deref() != Some("初中")
                                    || edition.name != "统编版道德与法治（五四学制·义教修订教材）")
                            {
                                return false;
                            }
                            (edition.grade == Some(topic.grade)
                                || (source == "moe-senior-arts-2020"
                                    && edition.grade.is_none()
                                    && edition.grade_range == Some([topic.grade, 12]))
                                || (source == "moe-junior-history-2025"
                                    && edition.grade.is_none()
                                    && edition.grade_range == Some([8, 9])
                                    && (8..=9).contains(&topic.grade)))
                                && edition.has_page_reference()
                                && edition.diagnostic_questions.contains(id)
                                && edition.diagnostic_questions.iter().any(|other| {
                                    requirement.questions.contains(other)
                                        && graph.questions.get(other).is_some_and(|paired| {
                                            !paired.preview
                                                && paired.topic == topic.id
                                                && paired.transfer != question.transfer
                                        })
                                })
                        }),
                        "课标条款 {section} 的补充题 {id} 需要同年级同页的基础与迁移题"
                    );
                }
                evidence_topics.insert(topic.id.as_str());
                evidence_sources.insert(topic.source.as_str());
                evidence_subjects.insert(topic.subject.as_str());
            }
            if pe_course_goal {
                ensure!(
                    requirement.stage.is_none() && pe_goal_modes.len() == 8,
                    "课标总目标 {section} 需要水平一至四各有基础题和迁移题"
                );
            }
            if matches!(
                (subject, source.as_str()),
                (
                    "数学",
                    "moe-math-2022" | "moe-math-2025" | "moe-senior-math-2025"
                ) | ("物理", "moe-physics-2025" | "moe-senior-physics-2025")
                    | (
                        "技术与工程",
                        "moe-senior-general-technology-2020" | pages::ENGINEERING
                    )
                    | ("劳动", "moe-labor-2025" | "moe-senior-labor-plan-2025")
                    | ("艺术", "moe-arts-2025" | "moe-senior-arts-2020")
                    | (
                        "体育与健康",
                        "moe-pe-health-2025" | "moe-senior-pe-health-2025"
                    )
                    | ("科学", "moe-science-2025")
                    | ("思想政治", "moe-senior-politics-2025")
                    | ("道德与法治", "moe-civics-2025")
                    | ("生物", "moe-biology-2025" | "moe-senior-biology-2025")
                    | (
                        "历史",
                        "moe-junior-history-2025" | "moe-senior-history-2025"
                    )
                    | ("化学", "moe-chemistry-2025" | "moe-senior-chemistry-2025")
                    | (
                        "地理",
                        "moe-junior-geography-2025" | "moe-senior-geography-2025"
                    )
                    | (
                        "信息科技",
                        "moe-information-technology-2025"
                            | "moe-senior-information-technology-2025"
                    )
            ) {
                ensure!(
                    has_basic && has_transfer,
                    "课标条款 {section} 需要基础题和迁移题"
                );
                ensure!(
                    requirement.topics.is_some(),
                    "课标条款 {section} 缺少知识点清单"
                );
                let permitted_sources = if subject == "科学" && !section.starts_with("第四学段")
                {
                    // Primary questions can originate in student books and named classroom resources.
                    // The source declaration below must still match every cited question exactly.
                    true
                } else if source == pages::ENGINEERING {
                    // Topic authorship stays with the 2020 standard or the revision
                    // commentary. The new clause and its exact evidence are separate.
                    evidence_sources.iter().all(|s| {
                        matches!(
                            *s,
                            "moe-senior-general-technology-2020"
                                | "senior-technology-engineering-2025-commentary"
                        )
                    })
                } else if source == "moe-civics-2025" {
                    evidence_sources.iter().all(|s| {
                        matches!(*s, "moe-civics-2022" | "moe-civics-2025")
                            || paired_page_source(&source, s)
                    })
                } else if source == "moe-senior-politics-2025" {
                    evidence_sources.iter().all(|s| {
                        matches!(
                            *s,
                            "moe-senior-standards" | "moe-senior-2020" | "moe-senior-politics-2025"
                        )
                    })
                } else if subject == "数学" && source == "moe-math-2025" {
                    evidence_sources
                        .iter()
                        .all(|s| matches!(*s, "moe-math-2022" | "moe-math-2025" | "primary-math"))
                } else if subject == "历史" && source == "moe-junior-history-2025" {
                    evidence_sources.iter().all(|s| {
                        matches!(*s, "moe-junior-history-2025" | "junior-history")
                            || paired_page_source(&source, s)
                    })
                } else if subject == "数学" && source == "moe-senior-math-2025" {
                    evidence_sources.iter().all(|s| {
                        matches!(
                            *s,
                            "moe-senior-math-2025" | "moe-senior-standards" | "math-iupac-ph-2025"
                        ) || paired_page_source(&source, s)
                    })
                } else {
                    evidence_sources
                        .iter()
                        .all(|s| *s == source.as_str() || paired_page_source(&source, s))
                };
                ensure!(
                    evidence_subjects == BTreeSet::from([subject]) && permitted_sources,
                    "课标条款 {section} 需要本版{subject}课标的诊断题"
                );
            }
            let expected_subjects = requirement.evidence_subjects.as_ref().map_or_else(
                || BTreeSet::from([subject]),
                |subjects| subjects.iter().map(String::as_str).collect(),
            );
            ensure!(
                evidence_subjects == expected_subjects,
                "课标条款 {section} 的题目学科不符"
            );
            let expected_sources = requirement.evidence_sources.as_ref().map_or_else(
                || BTreeSet::from([source.as_str()]),
                |sources| sources.iter().map(String::as_str).collect(),
            );
            ensure!(
                evidence_sources == expected_sources,
                "课标条款 {section} 的题目来源不符"
            );
            ensure!(
                requirement
                    .topics
                    .as_ref()
                    .is_none_or(|topics| { topics.iter().map(String::as_str).eq(evidence_topics) }),
                "课标条款 {section} 的知识点与诊断题不符"
            );
            count += 1;
        }
    }
    Ok(count)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn russian_compulsory_lexicon_keeps_electives_wrapped_forms_and_homographs() {
        let graph = Catalog::embedded().unwrap();
        let mut registry: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(RUSSIAN_COMPULSORY).unwrap();
        let rows = registry.get_mut(RUSSIAN_COMPULSORY_SOURCE).unwrap();
        check_russian_compulsory_requirements(&graph, rows).unwrap();

        let possession = rows
            .iter()
            .find(|row| row.section == "附录 4 · 第 62 页 · 6 · есть")
            .unwrap();
        let eating = rows
            .iter()
            .find(|row| row.section == "附录 4 · 第 62 页 · 7 · есть/съесть")
            .unwrap();
        assert_ne!(possession.topics, eating.topics);

        let lexeme = |headword: &str| {
            rows.iter()
                .filter_map(|row| row.lexeme.as_ref())
                .find(|entry| entry.headword == headword)
                .unwrap()
        };
        assert_eq!(
            lexeme("здра́вствуй(-те)").forms,
            ["здра́вствуй", "здра́вствуйте"]
        );
        assert_eq!(lexeme("кино́").printed_tag.as_deref(), Some("中，不变"));
        assert_eq!(lexeme("ко́фе").printed_tag.as_deref(), Some("阳，不变"));
        assert_eq!(lexeme("никто́ (не)").forms, ["никто́"]);
        assert_eq!(lexeme("ничто́ (не)").forms, ["ничто́"]);
        assert_eq!(lexeme("не́жный").forms, ["не́жный", "не́жно"]);
        assert_eq!(lexeme("по-англи́йски").forms, ["по-англи́йски"]);
        assert_eq!(lexeme("потому́ что").forms, ["потому́ что"]);
        assert_eq!(lexeme("ребёнок").forms, ["ребёнок", "ребя́та"]);
        assert_eq!(
            lexeme("прав, права́, пра́вы").forms,
            ["прав", "права́", "пра́вы"]
        );
        assert_eq!(lexeme("самолёт").forms, ["самолёт"]);
        assert_eq!(lexeme("такси́").printed_tag.as_deref(), Some("中，不变"));
        assert!(lexeme("тролле́йбус").elective);
        assert_eq!(lexeme("оди́н, одна́, одно́").group.as_deref(), Some("基数词"));
        assert_eq!(lexeme("тре́тий").group.as_deref(), Some("顺序数词"));
        assert_eq!(lexeme("Англия").group.as_deref(), Some("专有名词"));

        let wrapped = rows
            .iter()
            .position(|row| {
                row.lexeme
                    .as_ref()
                    .is_some_and(|entry| entry.headword.starts_with("до́лжен,"))
            })
            .unwrap();
        let removed = rows[wrapped].lexeme.as_mut().unwrap().forms.pop().unwrap();
        assert_eq!(removed, "должны́");
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows[wrapped].lexeme.as_mut().unwrap().forms.push(removed);

        let name = rows.last_mut().unwrap().lexeme.as_mut().unwrap();
        let group = name.group.take();
        assert!(russian_compulsory_lexicon_sections(&rows[399..]).is_err());
        rows.last_mut().unwrap().lexeme.as_mut().unwrap().group = group;

        let start = rows.iter_mut().find(|row| row.lexeme.is_some()).unwrap();
        start.lexeme.as_mut().unwrap().elective = true;
        assert!(russian_compulsory_lexicon_sections(&rows[399..]).is_err());
    }

    #[test]
    fn russian_compulsory_oral_and_case_entries_keep_preparation_and_original_grade() {
        let graph = Catalog::embedded().unwrap();
        let mut registry: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(RUSSIAN_COMPULSORY).unwrap();
        let rows = registry.get_mut(RUSSIAN_COMPULSORY_SOURCE).unwrap();
        check_russian_compulsory_requirements(&graph, rows).unwrap();

        let oral = rows
            .iter()
            .filter(|row| row.section.starts_with("附录 3 · "))
            .collect::<Vec<_>>();
        assert_eq!(oral.len(), 36);
        assert!(
            oral.iter()
                .all(|row| row.preparation_only && row.questions.len() == 2)
        );
        assert_eq!(
            oral.iter()
                .filter(|row| row.printed_pages.as_deref() == Some(&[53]))
                .count(),
            3
        );

        let row = rows
            .iter_mut()
            .find(|row| row.section == "案例 2 · 活动准备 · 2 人员分配")
            .unwrap();
        assert_eq!(row.printed_pages.as_deref(), Some(&[100, 101][..]));
        assert_eq!(row.grade.replace(9), Some(8));
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
    }

    #[test]
    fn russian_compulsory_validates_implementation_feedback_and_appendix_boundaries() {
        let graph = Catalog::embedded().unwrap();
        let mut registry: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(RUSSIAN_COMPULSORY).unwrap();
        let rows = registry.get_mut(RUSSIAN_COMPULSORY_SOURCE).unwrap();
        check_russian_compulsory_requirements(&graph, rows).unwrap();

        let feedback = rows
            .iter()
            .filter(|row| row.section.starts_with("表 9 · "))
            .collect::<Vec<_>>();
        assert_eq!(feedback.len(), 10);
        assert!(
            feedback[..5]
                .iter()
                .all(|row| row.printed_pages.as_deref() == Some(&[33]))
        );
        assert!(
            feedback[5..]
                .iter()
                .all(|row| row.printed_pages.as_deref() == Some(&[34]))
        );

        let position = rows
            .iter()
            .position(|row| row.section == "附录 1 · 语调和调型 · 4 调型 3")
            .unwrap();
        rows[position].printed_pages = Some(vec![46]);
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows[position].printed_pages = Some(vec![47]);
        let sample = rows
            .iter_mut()
            .find(|row| row.section == "样题 4 · 看图写叙述短文")
            .unwrap();
        sample.preparation_only = false;
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
    }

    #[test]
    fn russian_compulsory_preserves_split_skills_pages_and_distinct_poems() {
        let graph = Catalog::embedded().unwrap();
        let mut registry: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(RUSSIAN_COMPULSORY).unwrap();
        let rows = registry.get_mut(RUSSIAN_COMPULSORY_SOURCE).unwrap();
        check_russian_compulsory_requirements(&graph, rows).unwrap();

        let listening = rows
            .iter()
            .position(|row| row.section == "表 7 · 七年级 · 听 · 3")
            .unwrap();
        assert_eq!(
            rows[listening].printed_pages.replace(vec![21]),
            Some(vec![20])
        );
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows[listening].printed_pages = Some(vec![20]);

        let poems = rows
            .iter()
            .position(|row| row.section == "表 7 · 八年级 · 读 · 2")
            .unwrap();
        assert_eq!(rows[poems].reading_samples.len(), 4);
        rows[poems].reading_samples.truncate(2);
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
    }

    #[test]
    fn russian_compulsory_preserves_the_grade_eight_medicine_topic_and_cross_page_requirements() {
        let graph = Catalog::embedded().unwrap();
        let mut registry: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(RUSSIAN_COMPULSORY).unwrap();
        let rows = registry.get_mut(RUSSIAN_COMPULSORY_SOURCE).unwrap();
        check_russian_compulsory_requirements(&graph, rows).unwrap();

        let medicine = rows
            .iter()
            .position(|row| row.section == "图 2 · 八年级 · 医疗")
            .unwrap();
        assert_eq!(rows[medicine].grade.replace(9), Some(8));
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows[medicine].grade = Some(8);

        let inference = rows
            .iter_mut()
            .find(|row| row.section.ends_with("（2）归纳与推断"))
            .unwrap();
        assert_eq!(inference.printed_pages.replace(vec![7]), Some(vec![7, 8]));
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows.iter_mut()
            .find(|row| row.section.ends_with("（2）归纳与推断"))
            .unwrap()
            .printed_pages = Some(vec![7, 8]);

        let target = rows
            .iter()
            .position(|row| row.section == "表 3 · 九年级 · 1")
            .unwrap();
        assert_eq!(rows[target].required_headwords, Some(817));
        rows[target].preparation_only = false;
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
        rows[target].preparation_only = true;
        rows[target].required_headwords = Some(816);
        assert!(check_russian_compulsory_requirements(&graph, rows).is_err());
    }

    #[test]
    fn yilin_workbook_keeps_numbered_items_and_classroom_evidence() {
        let mut book: EnglishTextbook =
            serde_json::from_str(ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_WORKBOOK).unwrap();
        check_yilin_workbook_layout(&book).unwrap();

        let items = &mut book.lessons[0].workbook.as_mut().unwrap().items;
        let first = items[0].clone();
        let original = std::mem::replace(&mut items[1], first);
        assert!(
            check_yilin_workbook_layout(&book)
                .is_err_and(|error| error.to_string().contains("重复登记 Workbook 小题"))
        );
        book.lessons[0].workbook.as_mut().unwrap().items[1] = original;

        let classroom = book
            .lessons
            .iter_mut()
            .filter_map(|lesson| lesson.workbook.as_mut())
            .find(|task| task.exercise == "B2")
            .unwrap();
        classroom.classroom_evidence = None;
        assert!(
            check_yilin_workbook_layout(&book)
                .is_err_and(|error| error.to_string().contains("课堂证据无效"))
        );
    }

    #[test]
    fn primary_chinese_textbook_rejects_bad_pages_and_learning_stages() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(
            chinese_primary_pep_textbooks(&graph).unwrap(),
            [89, 93, 100, 102, 97, 104, 109, 105, 106, 100, 101, 100]
        );
        let mut book: serde_json::Value =
            serde_json::from_str(CHINESE_PRIMARY_PEP_GRADE1_UPPER).unwrap();
        let mut lower: serde_json::Value =
            serde_json::from_str(CHINESE_PRIMARY_PEP_GRADE1_LOWER).unwrap();
        let mut grade3: serde_json::Value =
            serde_json::from_str(CHINESE_PRIMARY_PEP_GRADE3_UPPER).unwrap();
        let first = &mut book["lessons"][0];
        let reference = first["reference"].as_str().unwrap().to_owned();
        first["reference"] = reference.replace("/7.jpg", "/8.jpg").into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_PRIMARY_GRADE1_UPPER
            )
            .is_err_and(|error| error.to_string().contains("原页书影不符"))
        );
        lower["lessons"][0]["reference"] = reference.clone().into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &lower.to_string(),
                &CHINESE_PRIMARY_GRADE1_LOWER
            )
            .is_err_and(|error| error.to_string().contains("原页书影不符"))
        );
        let first = &mut book["lessons"][0];
        first["reference"] = reference.into();
        first["learning_contents"][0] = "任务群 5 · 文学阅读与写作第1项".into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_PRIMARY_GRADE1_UPPER
            )
            .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
        );
        grade3["lessons"][0]["learning_contents"][0] = "第一学段 · 阅读与鉴赏第1项".into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &grade3.to_string(),
                &CHINESE_PRIMARY_GRADE3_UPPER
            )
            .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
        );
    }

    #[test]
    fn junior_chinese_textbook_requires_fourth_stage_and_its_image_offset() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(
            chinese_junior_pep_textbooks(&graph).unwrap(),
            [108, 103, 100, 76, 75, 74]
        );
        let mut legacy: serde_json::Value =
            serde_json::from_str(CHINESE_JUNIOR_PEP_GRADE9_LOWER_2018).unwrap();
        legacy["edition"] = CHINESE_COMPULSORY_REVISED_EDITION.into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &legacy.to_string(),
                &CHINESE_JUNIOR_GRADE9_LOWER_2018
            )
            .is_err_and(|error| error.to_string().contains("教材版本"))
        );
        let mut book: serde_json::Value =
            serde_json::from_str(CHINESE_JUNIOR_PEP_GRADE7_UPPER).unwrap();
        let reference = book["lessons"][0]["reference"].as_str().unwrap().to_owned();
        book["lessons"][0]["reference"] = reference.replace("/8.jpg", "/6.jpg").into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_JUNIOR_GRADE7_UPPER
            )
            .is_err_and(|error| error.to_string().contains("原页书影不符"))
        );
        book["lessons"][0]["reference"] = reference.into();
        book["lessons"][0]["learning_contents"][0] = "第三学段 · 阅读与鉴赏第1项".into();
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_JUNIOR_GRADE7_UPPER
            )
            .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
        );
    }

    #[test]
    fn five_four_chinese_sixth_grade_has_junior_placements_and_third_stage_requirements() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(
            chinese_five_four_pep_textbooks(&graph).unwrap(),
            [73, 65, 111, 108, 107, 88, 88, 86]
        );
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_UPPER,
                &CHINESE_FIVE_FOUR_GRADE6_UPPER
            )
            .is_err_and(|error| error.to_string().contains("练习入口不符"))
        );
        let mut book: serde_json::Value =
            serde_json::from_str(CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_LOWER).unwrap();
        book["lessons"][0]["learning_contents"][0] = "第四学段 · 阅读与鉴赏第1项".into();
        assert!(
            check_chinese_compulsory_pep_textbook_in_band(
                &graph,
                &book.to_string(),
                &CHINESE_FIVE_FOUR_GRADE6_LOWER,
                "初中"
            )
            .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
        );
    }

    #[test]
    fn five_four_chinese_seventh_grade_needs_a_stage_three_anchor() {
        let graph = Catalog::embedded().unwrap();
        for (data, volume) in [
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_UPPER,
                &CHINESE_FIVE_FOUR_GRADE7_UPPER,
            ),
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_LOWER,
                &CHINESE_FIVE_FOUR_GRADE7_LOWER,
            ),
        ] {
            let mut book: serde_json::Value = serde_json::from_str(data).unwrap();
            book["lessons"][0]["learning_contents"] =
                serde_json::json!(["第四学段 · 阅读与鉴赏第1项"]);
            assert!(
                check_chinese_compulsory_pep_textbook(&graph, &book.to_string(), volume)
                    .is_err_and(|error| error.to_string().contains("缺第三学段学习内容关联"))
            );
        }
    }

    #[test]
    fn five_four_chinese_eighth_and_ninth_grades_use_fourth_stage_requirements() {
        let graph = Catalog::embedded().unwrap();
        for (data, volume) in [
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_UPPER,
                &CHINESE_FIVE_FOUR_GRADE8_UPPER,
            ),
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_LOWER,
                &CHINESE_FIVE_FOUR_GRADE8_LOWER,
            ),
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_UPPER,
                &CHINESE_FIVE_FOUR_GRADE9_UPPER,
            ),
            (
                CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_LOWER_2019,
                &CHINESE_FIVE_FOUR_GRADE9_LOWER_2019,
            ),
        ] {
            let mut book: serde_json::Value = serde_json::from_str(data).unwrap();
            book["lessons"][0]["learning_contents"] =
                serde_json::json!(["第三学段 · 阅读与鉴赏第1项"]);
            assert!(
                check_chinese_compulsory_pep_textbook(&graph, &book.to_string(), volume)
                    .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
            );
        }
    }

    #[test]
    fn primary_chinese_word_table_rejects_missing_rows_and_incorrect_page_images() {
        let graph = Catalog::embedded().unwrap();
        let mut book: serde_json::Value =
            serde_json::from_str(CHINESE_PRIMARY_PEP_GRADE4_UPPER).unwrap();
        let original = book["word_practice"][0].clone();
        book["word_practice"][0]["printed_page"] = if original["printed_page"] == 127 {
            128.into()
        } else {
            127.into()
        };
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_PRIMARY_GRADE4_UPPER,
            )
            .is_err_and(|error| error.to_string().contains("原页书影不符"))
        );
        book["word_practice"].as_array_mut().unwrap().remove(0);
        assert!(
            check_chinese_compulsory_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_PRIMARY_GRADE4_UPPER,
            )
            .is_err_and(|error| error.to_string().contains("词语表覆盖不全"))
        );
    }

    #[test]
    fn primary_chinese_stroke_and_radical_tables_require_every_row() {
        let graph = Catalog::embedded().unwrap();
        let book: serde_json::Value =
            serde_json::from_str(CHINESE_PRIMARY_PEP_GRADE1_UPPER).unwrap();
        for (table, expected_error) in [
            ("stroke_practice", "笔画名称表覆盖不全"),
            ("radical_practice", "常用偏旁名称表覆盖不全"),
        ] {
            let mut incomplete = book.clone();
            incomplete[table].as_array_mut().unwrap().pop().unwrap();
            assert!(
                check_chinese_compulsory_pep_textbook(
                    &graph,
                    &incomplete.to_string(),
                    &CHINESE_PRIMARY_GRADE1_UPPER,
                )
                .is_err_and(|error| error.to_string().contains(expected_error))
            );
        }
    }

    #[test]
    fn senior_chinese_books_reject_missing_lessons_wrong_images_and_question_pairs() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(
            chinese_senior_pep_textbooks(&graph).unwrap(),
            [119, 113, 72, 69, 80]
        );
        let mut upper: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_REQUIRED_UPPER).unwrap();
        let mut lower: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_REQUIRED_LOWER).unwrap();
        let mut selective_upper: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_SELECTIVE_UPPER).unwrap();
        let mut selective_middle: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_SELECTIVE_MIDDLE).unwrap();
        let mut selective_lower: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_SELECTIVE_LOWER).unwrap();
        let lower_first_page = lower["lessons"][0]["reference"].clone();
        let upper_first_page = upper["lessons"][0]["reference"].clone();
        let selective_first_page = selective_upper["lessons"][0]["reference"].clone();
        let selective_middle_first_page = selective_middle["lessons"][0]["reference"].clone();
        let selective_lower_first_page = selective_lower["lessons"][0]["reference"].clone();
        for (data, spec, other_volume_image) in [
            (&mut upper, &CHINESE_SENIOR_REQUIRED_UPPER, lower_first_page),
            (
                &mut lower,
                &CHINESE_SENIOR_REQUIRED_LOWER,
                selective_first_page,
            ),
            (
                &mut selective_upper,
                &CHINESE_SENIOR_SELECTIVE_UPPER,
                selective_middle_first_page,
            ),
            (
                &mut selective_middle,
                &CHINESE_SENIOR_SELECTIVE_MIDDLE,
                selective_lower_first_page,
            ),
            (
                &mut selective_lower,
                &CHINESE_SENIOR_SELECTIVE_LOWER,
                upper_first_page,
            ),
        ] {
            let last = data["lessons"].as_array_mut().unwrap().pop().unwrap();
            assert!(
                check_chinese_senior_pep_textbook(&graph, &data.to_string(), spec)
                    .is_err_and(|error| error.to_string().contains("入口、课文数量或页码范围不全"))
            );
            data["lessons"].as_array_mut().unwrap().push(last);
            let reference = data["lessons"][0]["reference"].take();
            data["lessons"][0]["reference"] = other_volume_image;
            assert!(
                check_chinese_senior_pep_textbook(&graph, &data.to_string(), spec)
                    .is_err_and(|error| error.to_string().contains("印刷页或原页书影不符"))
            );
            data["lessons"][0]["reference"] = reference;
            data["lessons"][0]["questions"]
                .as_array_mut()
                .unwrap()
                .pop();
            assert!(
                check_chinese_senior_pep_textbook(&graph, &data.to_string(), spec)
                    .is_err_and(|error| error.to_string().contains("题证与练习入口不符"))
            );
        }
    }

    #[test]
    fn senior_page_activities_require_the_parent_page_and_its_learning_content() {
        let graph = Catalog::embedded().unwrap();
        let book: serde_json::Value =
            serde_json::from_str(CHINESE_SENIOR_PEP_SELECTIVE_UPPER).unwrap();
        let check = |book: &serde_json::Value| {
            check_chinese_senior_pep_textbook(
                &graph,
                &book.to_string(),
                &CHINESE_SENIOR_SELECTIVE_UPPER,
            )
        };
        assert_eq!(
            check(&book).unwrap(),
            book["lessons"].as_array().unwrap().len()
        );
        for (field, invalid) in [
            ("parent_section", serde_json::json!("另一课")),
            ("unit_theme", serde_json::json!("错误主题")),
            ("printed_page", serde_json::json!(1)),
            ("learning_contents", serde_json::json!(["另一项学习内容"])),
        ] {
            let mut wrong = book.clone();
            wrong["page_activities"][0][field] = invalid;
            assert!(check(&wrong).is_err_and(|error| error.to_string().contains("与原页入口不符")));
        }
        let mut swapped = book.clone();
        swapped["page_activities"][0]["questions"]
            .as_array_mut()
            .unwrap()
            .reverse();
        assert!(check(&swapped).is_err());
    }

    #[test]
    fn senior_chinese_objectives_require_cross_page_anchors_and_scoped_question_pairs() {
        let graph = Catalog::embedded().unwrap();
        let mut register: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/chinese.json")).unwrap();
        let requirements = register.get_mut("zh-senior-2025").unwrap();
        check_senior_chinese_objectives(&graph, requirements).unwrap();
        let novel = requirements
            .iter()
            .position(|row| row.section == "任务群 1 · 整本书阅读与研讨第2项")
            .unwrap();
        assert!(requirements[novel].preparation_only);
        let pages = requirements[novel].printed_pages.replace(vec![13]);
        assert!(
            check_senior_chinese_objectives(&graph, requirements)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        requirements[novel].printed_pages = pages;
        let reasoning = requirements
            .iter()
            .position(|row| row.section == "学业质量水平一 · 思维发展与提升")
            .unwrap();
        let pages = requirements[reasoning].printed_pages.replace(vec![39]);
        assert!(
            check_senior_chinese_objectives(&graph, requirements)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        requirements[reasoning].printed_pages = pages;
        requirements[reasoning].questions.pop().unwrap();
        assert!(
            check_senior_chinese_objectives(&graph, requirements)
                .is_err_and(|error| error.to_string().contains("题证与练习入口不符"))
        );
    }

    #[test]
    fn senior_chinese_references_require_original_pages_and_existing_learning_sections() {
        let register: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/chinese.json")).unwrap();
        let sections = register["zh-senior-2025"]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        check_senior_chinese_references(CHINESE_SENIOR_REFERENCES, &sections).unwrap();
        let mut input: serde_json::Value = serde_json::from_str(CHINESE_SENIOR_REFERENCES).unwrap();
        let note = &mut input["groups"]["中国革命传统作品研习"][2];
        let pages = note["printed_pages"].as_array_mut().unwrap();
        let last = pages.pop().unwrap();
        assert!(
            check_senior_chinese_references(&input.to_string(), &sections)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        input["groups"]["中国革命传统作品研习"][2]["printed_pages"]
            .as_array_mut()
            .unwrap()
            .push(last);
        let selection = &mut input["recitation"][2]["items"][11]["selections"][3];
        let exercise = selection
            .as_object_mut()
            .unwrap()
            .remove("exercise")
            .unwrap();
        assert!(
            check_senior_chinese_references(&input.to_string(), &sections)
                .is_err_and(|error| error.to_string().contains("与元九书 缺少逐篇练习"))
        );
        input["recitation"][2]["items"][11]["selections"][3]["exercise"] = exercise;
        let poem = &mut input["recitation"][3]["items"][38];
        let exercise = poem.as_object_mut().unwrap().remove("exercise").unwrap();
        assert!(
            check_senior_chinese_references(&input.to_string(), &sections)
                .is_err_and(|error| error.to_string().contains("长亭送别 缺少逐篇练习"))
        );
        input["recitation"][3]["items"][38]["exercise"] = exercise;
        input["recitation"][0]["items"][0]["exercise"]["topic"] =
            serde_json::json!("chinese.classical-reading-compare-gloss-and-context");
        assert!(
            check_senior_chinese_references(&input.to_string(), &sections)
                .is_err_and(|error| error.to_string().contains("实际背诵记录不符"))
        );
    }

    #[test]
    fn chinese_teaching_guidance_validates_page_spans_and_links_to_its_own_learning_group() {
        let input = include_str!("../content/standards/chinese-teaching-guidance.json");
        assert_eq!(check_chinese_teaching_guidance(input).unwrap(), 23);
        let mut data: serde_json::Value = serde_json::from_str(input).unwrap();
        let pages = &mut data["groups"]["思辨性阅读与表达"][0]["printed_pages"];
        pages.as_array_mut().unwrap().pop();
        assert!(
            check_chinese_teaching_guidance(&data.to_string())
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        data["groups"]["思辨性阅读与表达"][0]["printed_pages"] = serde_json::json!([30, 31]);
        data["groups"]["思辨性阅读与表达"][0]["learning_contents"][0] =
            serde_json::json!("第一学段 · 整本书阅读第1项");
        assert!(
            check_chinese_teaching_guidance(&data.to_string())
                .is_err_and(|error| error.to_string().contains("学习内容关联不符"))
        );
    }

    #[test]
    fn chinese_numbered_objectives_require_the_printed_pages_and_scoped_pairs() {
        let graph = Catalog::embedded().unwrap();
        let mut register: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/chinese.json")).unwrap();
        let rows = register.get_mut("zh-comp-2025").unwrap();
        check_chinese_stage_objectives(&graph, rows).unwrap();
        let reviewed = rows
            .iter()
            .position(|r| !r.reviewed_questions.is_empty())
            .unwrap();
        let duplicate = rows[reviewed].reviewed_questions[0].clone();
        rows[reviewed].reviewed_questions.push(duplicate);
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("单独复核题不符"))
        );
        rows[reviewed].reviewed_questions.pop();
        let paired = rows
            .iter()
            .position(|r| !r.textbook_pairs.is_empty())
            .unwrap();
        rows[paired].textbook_pairs[0].swap(0, 1);
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("教材配套题不符"))
        );
        rows[paired].textbook_pairs[0].swap(0, 1);
        let task = rows
            .iter()
            .position(|row| row.section == "第二学段 · 跨学科学习第1项")
            .unwrap();
        let pages = rows[task].printed_pages.replace(vec![34]);
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        rows[task].printed_pages = pages;
        let quality = rows
            .iter()
            .position(|row| row.section == "第四学段 · 学业质量第3段")
            .unwrap();
        let pages = rows[quality].printed_pages.replace(vec![42]);
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        rows[quality].printed_pages = pages;
        let culture = rows
            .iter_mut()
            .find(|row| row.section == "第四学段 · 文化内容实施")
            .unwrap();
        assert!(culture.preparation_only);
        let observation = culture.observation.take();
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("课堂观察记录"))
        );
        rows.iter_mut()
            .find(|row| row.section == "第四学段 · 文化内容实施")
            .unwrap()
            .observation = observation;
        let index = rows.iter().position(|row| row.stage == Some(1)).unwrap();
        let anchor = rows[index]
            .reference
            .replace(format!("{CHINESE_STAGE_SCAN}#page=11"));
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("原件页码不符"))
        );
        rows[index].reference = anchor;
        rows[index].questions.pop().unwrap();
        assert!(
            check_chinese_stage_objectives(&graph, rows)
                .is_err_and(|error| error.to_string().contains("题证与练习入口不符"))
        );
    }

    #[test]
    fn senior_vocabulary_register_requires_the_questions_for_each_word_on_the_page() {
        let graph = Catalog::embedded().unwrap();
        let mut register: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/english.json")).unwrap();
        let rows = register.get_mut("en-senior-2025").unwrap();
        check_senior_vocabulary_pages(&graph, rows).unwrap();
        let page = rows
            .iter()
            .position(|row| row.section == "附录 2 选择性必修词汇 · 印刷第 84 页")
            .unwrap();
        rows[page].questions.pop().unwrap();
        assert!(
            check_senior_vocabulary_pages(&graph, rows)
                .is_err_and(|error| error.to_string().contains("题证须与逐词入口一致"))
        );
        rows.remove(page);
        assert!(
            check_senior_vocabulary_pages(&graph, rows)
                .is_err_and(|error| error.to_string().contains("缺少逐页课标登记"))
        );
    }

    #[test]
    fn english_evidence_uses_the_number_of_items_in_the_printed_tables() {
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let counts = english_tables(&Catalog::embedded().unwrap()).unwrap();
        for (source, first, expected) in [
            (
                "en-comp-2025",
                8,
                &[22, 15, 13, 10, 11, 9, 23, 21, 22, 23, 22, 30, 59][..],
            ),
            (
                "en-senior-2025",
                3,
                &[21, 8, 13, 22, 21, 9, 28, 72, 52, 9][..],
            ),
        ] {
            let mut by_table = BTreeMap::new();
            for item in inventory[source]
                .items
                .iter()
                .filter(|r| r.scope == EnglishScope::Content)
            {
                let (_, number) = item.section.split_once('表').unwrap();
                let (number, _) = number.split_once(' ').unwrap();
                let table = number.parse::<usize>().unwrap();
                *by_table.entry(table).or_insert(0) += 1;
                if source == "en-comp-2025" && (17..=19).contains(&table) {
                    let grade = u8::try_from(table - 10).unwrap();
                    assert_eq!(item.grade_range, Some([grade, grade]), "{}", item.section);
                }
            }
            for (offset, count) in expected.iter().enumerate() {
                assert_eq!(
                    by_table[&(first + offset)],
                    *count,
                    "{source} 表{}",
                    first + offset
                );
            }
            let evidence = &counts[&(source.to_string(), EnglishScope::Content)];
            assert_eq!(evidence.pending, 0, "{source} 原表尚有项目未核对");
            assert_eq!(
                evidence.with_questions, evidence.both_kinds,
                "{source} 线上题证须同时含基础题和迁移题"
            );
            assert_eq!(
                evidence.with_questions + evidence.observation_only + evidence.pending,
                expected.iter().sum::<usize>()
            );
        }
    }

    #[test]
    fn english_themes_objectives_quality_and_grammar_match_the_printed_inventory() {
        use EnglishScope::*;
        let graph = Catalog::embedded().unwrap();
        let counts = english_tables(&graph).unwrap();
        for (source, scope, expected) in [
            ("en-comp-2025", Themes, 72),
            ("en-comp-2025", Objectives, 40),
            ("en-comp-2025", Quality, 44),
            ("en-comp-2025", Preparatory, 14),
            ("en-senior-2025", Themes, 36),
            ("en-senior-2025", Grammar, 103),
            ("en-senior-2025", Objectives, 16),
        ] {
            let row = &counts[&(source.to_string(), scope)];
            assert_eq!(row.pending, 0, "{source} {scope:?}");
            assert_eq!(row.with_questions + row.observation_only, expected);
            if matches!(scope, Themes | Grammar) {
                assert_eq!(row.both_kinds, expected, "{source} {scope:?}");
            }
        }

        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let mut groups = BTreeMap::new();
        for row in &inventory["en-senior-2025"].items {
            if row.scope == Grammar {
                *groups.entry(row.course.as_deref().unwrap()).or_insert(0) += 1;
            }
        }
        assert_eq!(
            groups,
            BTreeMap::from([
                ("必修复习", 66),
                ("必修", 14),
                ("选择性必修", 19),
                ("选修（提高类）", 4)
            ])
        );
    }

    #[test]
    fn parallel_english_pages_require_their_own_reader() {
        let mut graph = Catalog::embedded().unwrap();
        let book = serde_json::from_str(ENGLISH_PRIMARY_FLTRP_GRADE3_UPPER).unwrap();
        let volume = &FLTRP_PRIMARY_GRADE3_UPPER;
        check_english_textbook(&graph, &book, volume).unwrap();
        let page = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|p| {
                p.name == book.edition
                    && p.volume == book.volume
                    && p.location.contains("，本册原图）")
            })
            .unwrap();
        page.reader = Some(book.reader.clone());
        assert!(
            check_english_textbook(&graph, &book, volume)
                .is_err_and(|e| e.to_string().contains("另册原页或题组不匹配"))
        );
    }

    #[test]
    fn extra_english_readings_require_their_own_pages_and_pairs() {
        let mut graph = Catalog::embedded().unwrap();
        english_yilin_primary_grade5_upper(&graph).unwrap();
        english_fltrp_senior_required3(&graph).unwrap();

        let reading = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|p| {
                p.reader.as_deref() == Some(YILIN_PRIMARY_GRADE5_UPPER.reader)
                    && p.unit
                        .as_deref()
                        .is_some_and(|s| s.contains(" · 分页阅读第"))
            })
            .unwrap();
        reading.reference = Some(ENGLISH_PEP_GRADE6_LOWER_2013.reader.to_owned());
        assert!(
            english_yilin_primary_grade5_upper(&graph)
                .is_err_and(|e| e.to_string().contains("阅读与原册不匹配"))
        );

        let practice = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|p| {
                p.reader.as_deref() == Some(FLTRP_SENIOR_REQUIRED3.reader)
                    && p.unit
                        .as_deref()
                        .is_some_and(|s| s.ends_with(" · 原页专练"))
            })
            .unwrap();
        practice.diagnostic_questions.pop();
        assert!(
            english_fltrp_senior_required3(&graph).is_err_and(|e| e.to_string().contains("缺题组"))
        );
    }

    #[test]
    fn pep_six_lower_2013_rejects_another_editions_page_or_a_missing_lesson() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(english_pep_grade6_lower_2013(&graph).unwrap(), 362);
        let book: serde_json::Value =
            serde_json::from_str(ENGLISH_PRIMARY_PEP_GRADE6_LOWER_2013).unwrap();
        let mut wrong_page = book.clone();
        wrong_page["lessons"][0]["reference"] = wrong_page["lessons"][1]["reference"].clone();
        assert!(
            check_english_pep_grade6_lower_2013(&graph, &wrong_page.to_string())
                .is_err_and(|error| error.to_string().contains("原页不符"))
        );
        let mut missing = book;
        missing["lessons"].as_array_mut().unwrap().remove(0);
        assert!(
            check_english_pep_grade6_lower_2013(&graph, &missing.to_string())
                .is_err_and(|error| error.to_string().contains("存在未覆盖的印刷页或栏目"))
        );
    }

    #[test]
    fn junior_english_grammar_can_use_a_question_placed_in_the_required_grade() {
        let mut graph = Catalog::embedded().unwrap();
        english_tables(&graph).unwrap();
        let topic = graph
            .topics
            .get_mut("english.irregular-verb-forms-in-three-positions")
            .unwrap();
        let transfer = "english.irregular-verb-forms-in-three-positions.shanghai54-g9-upper-verb-show-transfer";
        let placement = topic
            .editions
            .iter_mut()
            .find(|placement| {
                placement
                    .diagnostic_questions
                    .iter()
                    .any(|id| id == transfer)
            })
            .unwrap();
        placement.grade = Some(8);
        assert!(english_tables(&graph).is_err_and(|error| error.to_string().contains(transfer)));
    }

    #[test]
    fn english_pronunciation_inventory_has_each_printed_item_and_all_letter_names() {
        use crate::catalog::AnswerKey;

        let graph = Catalog::embedded().unwrap();
        let counts = english_tables(&graph).unwrap();
        let source = "en-comp-2025";
        let expected = [
            (85, "一、1 26个字母的读音"),
            (85, "一、2 字母在单词中的基本读音"),
            (85, "一、3 常见元音字母组合"),
            (85, "一、4 常见辅音字母组合"),
            (85, "一、5 常见辅音连缀"),
            (85, "一、6 失去爆破"),
            (85, "二、1 单词重音"),
            (85, "二、2 句子重读"),
            (85, "三、1 连读"),
            (86, "三、2 弱读"),
            (86, "四、1 语调（升调、降调）"),
            (86, "四、2 节奏"),
        ];
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let items: BTreeSet<_> = inventory[source]
            .items
            .iter()
            .filter(|item| item.scope == EnglishScope::Pronunciation)
            .map(|item| item.section.clone())
            .collect();
        assert_eq!(
            items,
            expected
                .iter()
                .map(|(page, name)| format!("附录 2 第 {page} 页 · {name}"))
                .collect()
        );
        let evidence = &counts[&(source.into(), EnglishScope::Pronunciation)];
        assert_eq!(evidence.both_kinds, expected.len());
        assert_eq!(evidence.pending, 0);
        assert_eq!(evidence.observation_only, 0);

        let topic = "english.match-spoken-letter-names-to-written-symbols";
        // PEP 3A pp. 77 and 91 practise written order and case. They must not
        // count as recordings for the letter-name inventory in Appendix 2.
        let register: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/english.json")).unwrap();
        let mut written = BTreeSet::new();
        for (suffix, transfer, answer) in [
            ("r722-g3-p077-056-basic", false, "c"),
            ("r722-g3-p077-056-transfer", true, "K、m"),
            ("r722-g3-p091-060-basic", false, "Yy"),
            ("r722-g3-p091-060-transfer", true, "R P Q"),
        ] {
            let id = format!("{topic}.{suffix}");
            let question = &graph.questions[&id];
            assert_eq!(question.topic, topic);
            assert_eq!(question.transfer, transfer);
            assert!(question.textbook_only && question.audio.is_none());
            let AnswerKey::Choice { options, correct } = &question.key else {
                panic!("expected written letter choice: {id}");
            };
            assert_eq!(options[*correct], answer);
            let sections: Vec<_> = register[source]
                .iter()
                .filter(|row| row.questions.contains(&id))
                .map(|row| row.section.as_str())
                .collect();
            assert_eq!(sections, ["一级 表9 语音知识 1"]);
            written.insert(id);
        }
        let mut heard = Vec::new();
        let mut clips = BTreeSet::new();
        for id in graph.questions_for(topic) {
            let question = &graph.questions[id];
            if question.transfer || written.contains(id) {
                continue;
            }
            let audio = question.audio.as_deref().expect("letter names need audio");
            assert!(clips.insert(audio));
            if let AnswerKey::Text { accepted, .. } = &question.key {
                heard.extend(accepted[0].chars().filter(char::is_ascii_uppercase));
            }
        }
        heard.sort_unstable();
        assert_eq!(heard, ('A'..='Z').collect::<Vec<_>>());
    }

    #[test]
    fn compulsory_english_grammar_keeps_all_printed_units_and_comprehension_limits() {
        let graph = Catalog::embedded().unwrap();
        let counts = english_tables(&graph).unwrap();
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let source = "en-comp-2025";
        let mut per_page = BTreeMap::new();
        let mut comprehension = BTreeSet::new();
        for item in inventory[source]
            .items
            .iter()
            .filter(|item| item.scope == EnglishScope::Grammar)
        {
            *per_page.entry(item.printed_page).or_insert(0) += 1;
            if item.comprehension_only {
                comprehension.insert(item.section.split_once(" · ").unwrap().1);
                assert_eq!(item.grade_range, Some([7, 9]));
            }
        }
        assert_eq!(
            per_page,
            BTreeMap::from([(138, 11), (139, 15), (140, 13), (141, 17), (142, 2)])
        );
        assert_eq!(
            comprehension,
            BTreeSet::from([
                "一（十）感叹词（仅理解）",
                "二（四）缩写和简写（仅理解）",
                "三（五）2 动词 -ing 形式（仅理解）",
                "三（五）3 动词 -ed 形式（仅理解）",
                "三（七）3 限定性关系从句",
                "三（八）主谓一致（仅理解）",
            ])
        );
        let evidence = &counts[&(source.into(), EnglishScope::Grammar)];
        assert_eq!((evidence.with_questions, evidence.both_kinds), (58, 58));
        assert_eq!((evidence.observation_only, evidence.pending), (0, 0));
    }

    #[test]
    fn compulsory_english_core_features_keep_each_band_and_original_table_page() {
        let graph = Catalog::embedded().unwrap();
        let source = "en-comp-2025";
        let counts = english_tables(&graph).unwrap();
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let items: BTreeMap<_, _> = inventory[source]
            .items
            .iter()
            .filter(|item| item.scope == EnglishScope::CoreFeatures)
            .map(|item| (&item.section, item))
            .collect();
        let bands = [
            ("3–4 年级", [3, 4]),
            ("5–6 年级", [5, 6]),
            ("7–9 年级", [7, 9]),
        ];
        for (table, pages) in [
            ("综合特征", [80, 80, 81]),
            ("表 25 语言能力", [81, 82, 82]),
            ("表 26 文化意识", [82, 82, 83]),
            ("表 27 思维品质", [83, 83, 83]),
            ("表 28 学习能力", [84, 84, 84]),
        ] {
            for ((label, grades), page) in bands.iter().zip(pages) {
                let section = format!("附录 1 · {table} · {label}");
                let item = items[&section];
                assert_eq!(item.grade_range, Some(*grades));
                assert_eq!(item.printed_page, page);
                assert!(item.observation.is_some());
            }
        }
        assert_eq!(items.len(), 15);
        let split_section = "附录 1 · 综合特征 · 5–6 年级".to_owned();
        assert_eq!(
            items[&split_section].printed_pages.as_deref(),
            Some(&[80, 81][..])
        );
        let evidence = &counts[&(source.into(), EnglishScope::CoreFeatures)];
        assert_eq!((evidence.with_questions, evidence.both_kinds), (12, 12));
        assert_eq!((evidence.observation_only, evidence.pending), (3, 0));
    }

    #[test]
    fn compulsory_english_teaching_cases_keep_all_eight_cases_and_classroom_evidence() {
        let graph = Catalog::embedded().unwrap();
        let counts = english_tables(&graph).unwrap();
        let source = "en-comp-2025";
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let cases: Vec<_> = inventory[source]
            .items
            .iter()
            .filter(|item| item.scope == EnglishScope::TeachingCases)
            .collect();
        let expected = [
            ([3, 4], 143..=150, 4, &[][..], &[][..]),
            ([5, 6], 150..=157, 4, &[][..], &[1, 2][..]),
            ([5, 6], 157..=162, 4, &[2][..], &[1][..]),
            ([5, 6], 162..=166, 3, &[2][..], &[][..]),
            ([7, 9], 166..=175, 4, &[4][..], &[2][..]),
            ([8, 8], 175..=181, 4, &[][..], &[][..]),
            ([8, 8], 182..=187, 3, &[3][..], &[1][..]),
            ([9, 9], 188..=194, 4, &[4][..], &[][..]),
        ];
        assert_eq!(cases.len(), 30);
        for (case, (grades, pages, units, classroom, recordings)) in (1..).zip(expected) {
            let prefix = format!("附录 5 · 案例{case} · ");
            assert_eq!(
                cases
                    .iter()
                    .filter(|item| item.section.starts_with(&prefix))
                    .count(),
                units
            );
            for unit in 1..=units {
                let prefix = format!("{prefix}{unit} ");
                let mut candidates = cases
                    .iter()
                    .filter(|item| item.section.starts_with(&prefix));
                let item = candidates.next().unwrap();
                assert!(candidates.next().is_none());
                assert_eq!(item.grade_range, Some(grades));
                assert!(
                    item.printed_pages
                        .as_deref()
                        .unwrap()
                        .iter()
                        .all(|p| pages.contains(p))
                );
                assert_eq!(
                    !item.preparatory_questions.is_empty(),
                    classroom.contains(&unit)
                );
                assert_eq!(item.recorded_diagnostic, recordings.contains(&unit));
            }
        }
        let evidence = &counts[&(source.into(), EnglishScope::TeachingCases)];
        assert_eq!((evidence.with_questions, evidence.both_kinds), (25, 25));
        assert_eq!((evidence.observation_only, evidence.pending), (5, 0));
    }

    #[test]
    fn senior_english_teaching_cases_keep_the_original_activities_and_grade_evidence() {
        let graph = Catalog::embedded().unwrap();
        let counts = english_tables(&graph).unwrap();
        let source = "en-senior-2025";
        let inventory: BTreeMap<String, EnglishInventory> =
            serde_json::from_str(include_str!("../content/standards/english-inventory.json"))
                .unwrap();
        let cases: BTreeMap<_, _> = inventory[source]
            .items
            .iter()
            .filter(|item| item.scope == EnglishScope::TeachingCases)
            .map(|item| {
                let (number, activity) = item
                    .section
                    .strip_prefix("附录 4 · 案例")
                    .unwrap()
                    .split_once(" · ")
                    .unwrap();
                let (number, activity) = (
                    number.parse::<usize>().unwrap(),
                    activity
                        .split_once(' ')
                        .unwrap()
                        .0
                        .parse::<usize>()
                        .unwrap(),
                );
                ((number, activity), item)
            })
            .collect();
        assert_eq!(cases.len(), 35);
        let expected = [
            (10, 138..=142, 3, &[][..]),
            (11, 142..=148, 5, &[3, 5][..]),
            (11, 148..=153, 7, &[5][..]),
            (11, 153..=163, 11, &[8, 10, 11][..]),
            (11, 163..=174, 9, &[6, 9][..]),
        ];
        for (case, (grade, pages, activities, classroom)) in (1..).zip(expected) {
            for activity in 1..=activities {
                let item = cases[&(case, activity)];
                assert_eq!(item.grade_range, Some([grade, grade]));
                assert!(
                    item.printed_pages
                        .as_deref()
                        .unwrap()
                        .iter()
                        .all(|p| pages.contains(p))
                );
                assert_eq!(
                    !item.preparatory_questions.is_empty(),
                    classroom.contains(&activity)
                );
            }
        }
        let evidence = &counts[&(source.into(), EnglishScope::TeachingCases)];
        assert_eq!((evidence.with_questions, evidence.both_kinds), (27, 27));
        assert_eq!((evidence.observation_only, evidence.pending), (8, 0));
    }

    fn assert_pep_activity(
        graph: &Catalog,
        grade: u8,
        volume: &str,
        chapter: &str,
        reference: &str,
        listening: bool,
    ) {
        use crate::catalog::Filter;

        let edition = "人教版 PEP（三年级起点·新教材）";
        let found = graph.search(&Filter {
            subject: Some("英语".into()),
            grade: Some(grade),
            edition: Some(edition.into()),
            volume: Some(volume.into()),
            unit: Some(chapter.into()),
            ..Filter::default()
        });
        assert!(
            found.iter().any(|topic| {
                topic.editions.iter().any(|placement| {
                    placement.name == edition
                        && placement.volume == volume
                        && placement.grade == Some(grade)
                        && placement.chapter.as_deref() == Some(chapter)
                        && placement.reference.as_deref() == Some(reference)
                }) && graph
                    .questions_for(&topic.id)
                    .iter()
                    .map(|id| &graph.questions[id])
                    .filter(|q| !q.preview && (!listening || q.audio.is_some()))
                    .map(|q| q.transfer)
                    .collect::<BTreeSet<_>>()
                    == BTreeSet::from([false, true])
            }),
            "人教版 {volume} {chapter} 缺对应定位或两种题型"
        );
    }

    #[test]
    fn grade_six_english_book_activities_can_start_a_diagnosis_from_their_printed_location() {
        let graph = Catalog::embedded().unwrap();
        let volume = "六年级上册";
        let asset = "9e2878bf-964d-47fb-85ba-937cf61159a5";
        let pages = format!(
            "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{asset}.t/zh-CN/1787124863155/transcode/image"
        );
        let verify = |chapter: &str, page: usize, listening: bool| {
            let reference = format!("{pages}/{}.jpg", page + 5);
            assert_pep_activity(&graph, 6, volume, chapter, &reference, listening);
        };
        let projects = [
            "Make a holiday scrapbook",
            "Present photos from school events",
            "Make a healthy lifestyle guide",
            "Make a spending plan",
            "Share facts about Earth, the Sun and the Moon",
            "Give a presentation about green energy",
        ];
        for (index, project) in projects.iter().enumerate() {
            let unit = index + 1;
            let start = 2 + index * 12;
            for (label, offset, listening) in [
                ("开篇 · Look and think", 1, false),
                ("A · Let's talk", 2, true),
                ("A · Let's learn", 3, false),
                ("B · Let's talk", 4, true),
                ("B · Let's learn", 5, false),
                ("B · Read and write", 6, false),
                ("C · Project · 准备与材料", 8, true),
                ("C · Reading time", 10, false),
            ] {
                verify(&format!("Unit {unit} · {label}"), start + offset, listening);
            }
            verify(&format!("C · Project · {project}"), start + 9, false);
        }
        for (chapter, page, listening) in [
            ("总复习 · 博物馆参观安排", 74, false),
            ("总复习 · 看图说展区", 75, false),
            ("总复习 · 记者访问", 75, false),
            ("Revision · Read and give an ending to the play", 76, false),
            ("总复习 · 听展厅片段并复述", 76, true),
            ("总复习 · 阅读并记笔记", 77, false),
            ("总复习 · 写给未来自己的信", 77, false),
            ("附录 3 · Vocabulary", 85, false),
            ("附录 4 · Useful expressions（第 89 页）", 89, false),
            ("附录 4 · Useful expressions（第 90 页）", 90, false),
            ("附录 4 · Useful expressions（第 91 页）", 91, false),
            ("附录 5 · Irregular verbs", 92, false),
        ] {
            verify(chapter, page, listening);
        }
        for (unit, page) in (1..).zip([81, 81, 82, 82, 83, 83]) {
            verify(
                &format!("附录 2 · Unit {unit} · Words in each unit"),
                page,
                false,
            );
        }
    }

    #[test]
    fn grade_five_english_activities_match_the_new_second_volume_and_listening_sections() {
        let graph = Catalog::embedded().unwrap();
        let pages = "https://p.20190723.xyz/file/r2:r2_1789022712885_2t7h85.pdf";
        let verify = |chapter: &str, page: usize, listening: bool| {
            let reference = format!("{pages}#page={}", page + 6);
            assert_pep_activity(&graph, 5, "五年级下册", chapter, &reference, listening);
        };
        let projects = [
            "Make rules for public places",
            "Design a community",
            "Make a calendar",
            "Make a hometown brochure",
            "Do a weekend activities survey",
            "Make a travel plan for the summer holidays",
        ];
        for (index, project) in projects.iter().enumerate() {
            let unit = index + 1;
            let start = 2 + index * 12;
            for (label, offset, listening) in [
                ("开篇 · Look and think", 1, false),
                ("A · Let's talk", 2, true),
                ("A · Let's learn", 3, false),
                ("A · Let's spell", 4, true),
                ("B · Let's talk", 5, true),
                ("B · Let's learn", 6, false),
                ("B · Read and write", 7, false),
                ("C · Project · 准备与材料", 8, true),
                ("C · Reading time", 10, false),
            ] {
                verify(&format!("Unit {unit} · {label}"), start + offset, listening);
            }
            verify(&format!("C · Project · {project}"), start + 9, false);
        }
        for (chapter, page, listening) in [
            ("总复习 · 角色对话与访游安排", 74, false),
            ("总复习 · 听交通与社区位置", 74, true),
            ("总复习 · 查资料时的电脑规则", 75, false),
            ("总复习 · 中外地点比较", 75, false),
            ("总复习 · 节气与节日英文书信", 76, false),
            ("总复习 · 听问路与规则", 76, true),
            // The practice combines words from the board with the tour plan below it.
            ("总复习 · Roll and say 与家乡行程口述", 77, false),
            ("Revision · Plan a tour of your hometown", 77, false),
            ("附录 3 · Vocabulary", 85, false),
            ("附录 4 · Useful expressions（第 89 页）", 89, false),
            ("附录 4 · Useful expressions（第 90 页）", 90, false),
            ("附录 5 · 相邻辅音的衔接", 91, true),
            ("附录 5 · 单词与短句的重读", 91, true),
            ("附录 5 · 韵文节奏", 92, true),
            ("附录 5 · 短篇朗读", 92, true),
        ] {
            verify(chapter, page, listening);
        }
        for (unit, page) in (1..).zip([81, 81, 82, 82, 83, 83]) {
            verify(
                &format!("附录 2 · Unit {unit} · Words in each unit"),
                page,
                false,
            );
        }
    }

    #[test]
    fn grade_five_english_first_volume_matches_original_pages_and_listening_activities() {
        let graph = Catalog::embedded().unwrap();
        let pages = "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9f1cda77-2dc7-442b-82f1-97243f7ec39d.t/zh-CN/1787124796455/transcode/image";
        let verify = |chapter: &str, page: usize, listening: bool| {
            let reference = format!("{pages}/{}.jpg", page + 5);
            assert_pep_activity(&graph, 5, "五年级上册", chapter, &reference, listening);
        };
        let projects = [
            "Make an album of your friends",
            "Make a feelings book",
            "Make a chart about work-play balance",
            "Make a healthy habits checklist",
            "Make a presentation about how a plant grows",
            "Write a welcome letter for a nature park",
        ];
        for (index, project) in projects.iter().enumerate() {
            let unit = index + 1;
            let start = 2 + 12 * index;
            for (chapter, offset, listening) in [
                ("开篇活动", 1, false),
                ("A · Let's talk", 2, true),
                ("A · Let's learn", 3, false),
                ("A · Let's spell", 4, true),
                ("B · Let's talk", 5, true),
                ("B · Let's learn", 6, unit == 4),
                ("B · Read and write", 7, false),
                ("C · Project · 准备与材料", 8, true),
                ("C · Reading time", 10, false),
            ] {
                verify(
                    &format!("Unit {unit} · {chapter}"),
                    start + offset,
                    listening,
                );
            }
            verify(&format!("C · Project · {project}"), start + 9, false);
        }
        for (chapter, page, listening) in [
            ("Unit 5 · C · Project · 植物生长步骤", 58, false),
            ("总复习 · 角色分工与表演", 74, false),
            ("总复习 · 听聚会筹备时间表", 74, true),
            ("总复习 · 故事人物及感受", 75, false),
            ("总复习 · 植物部位及食物", 75, false),
            ("总复习 · 天气与户外行动", 75, false),
            ("总复习 · 读聚会筹备来信", 76, false),
            ("总复习 · 为同伴写建议便条", 76, false),
            ("总复习 · 听辨拼读宾果", 77, true),
            ("总复习 · 制作聚会海报", 77, false),
            ("附录 3 · Vocabulary", 83, false),
        ] {
            verify(chapter, page, listening);
        }
        for (unit, (word_page, expression_page)) in
            (1..).zip([(80, 87), (80, 87), (81, 87), (81, 88), (82, 88), (82, 88)])
        {
            verify(
                &format!("附录 2 · Unit {unit} · Words in each unit"),
                word_page,
                false,
            );
            verify(
                &format!("附录 4 · Unit {unit} · Useful expressions"),
                expression_page,
                false,
            );
        }
    }

    #[test]
    fn grade_four_english_book_activities_keep_their_pages_and_audio_evidence() {
        let graph = Catalog::embedded().unwrap();
        let upper_projects = [
            "Make a poster of a happy family",
            "Make a book about your friend",
            "Make a dream community model",
            "Make a poster of your school helpers",
            "Make a bad weather reminder",
            "Make a travel card",
        ];
        let lower_projects = [
            "Make signs for class rules",
            "Make family rules",
            "Make a weekend schedule",
            "Choose clothes for a singing contest",
            "Make a “farm-to-table” flow chart",
            "Design a Family Farm Day ad",
        ];
        for (volume, asset, version, projects) in [
            (
                "四年级上册",
                "be6e00c8-0068-8453-927f-646f6f753a5a",
                "1787124972912",
                upper_projects,
            ),
            (
                "四年级下册",
                "18b54350-f833-4b5c-a1b9-ebbf02cf4545",
                "1772441798178",
                lower_projects,
            ),
        ] {
            let upper = volume == "四年级上册";
            let pages = format!(
                "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{asset}.t/zh-CN/{version}/transcode/image"
            );
            let verify = |chapter: &str, page: usize, audio: bool| {
                assert_pep_activity(
                    &graph,
                    4,
                    volume,
                    chapter,
                    &format!("{pages}/{}.jpg", page + 5),
                    audio,
                );
            };
            for (index, project) in projects.iter().enumerate() {
                let unit = index + 1;
                let start = 2 + index * 12;
                for (label, offset, audio) in [
                    ("开篇 · Look and think", 1, false),
                    ("A · Let's talk", 2, true),
                    ("A · Let's learn", 3, !upper && unit == 3),
                    ("A · Let's spell", 4, true),
                    ("B · Let's talk", 5, true),
                    ("B · Let's learn", 6, upper && (unit == 1 || unit == 3)),
                    ("B · Read and write", 7, false),
                    ("C · Project · 准备与材料", 8, true),
                    ("C · Reading time", 10, false),
                ] {
                    verify(&format!("Unit {unit} · {label}"), start + offset, audio);
                }
                verify(&format!("C · Project · {project}"), start + 9, false);
            }
            // Unit 4 continues on p.87 in the first volume. In the second volume
            // all its shopping expressions are on p.86, before Unit 5 starts.
            let unit4_expressions = if upper { 87 } else { 86 };
            for (unit, (words, expressions)) in (1..).zip([
                (80, 86),
                (80, 86),
                (81, 86),
                (81, unit4_expressions),
                (82, 87),
                (82, 87),
            ]) {
                verify(
                    &format!("附录 2 · Unit {unit} · Words in each unit"),
                    words,
                    false,
                );
                verify(
                    &format!("附录 4 · Unit {unit} · Useful expressions"),
                    expressions,
                    false,
                );
            }
            verify("附录 3 · Vocabulary", 83, false);
            let extra: &[(&str, usize, bool)] = if upper {
                &[
                    ("总复习 · 社区帮忙角色对话", 74, false),
                    ("总复习 · 听服务行动计划", 74, true),
                    ("总复习 · 天气和衣物", 75, false),
                    ("总复习 · 职业与眼下行动", 75, false),
                    ("Revision · Read, write and talk", 76, false),
                    ("总复习 · 听读辅音组合歌谣", 77, true),
                    ("总复习 · 志愿服务计划", 77, false),
                ]
            } else {
                &[
                    ("总复习 · 周末出行角色对话", 74, false),
                    ("总复习 · 听出行选择", 74, true),
                    ("Revision · Look, ask and answer", 75, false),
                    ("总复习 · 价格与购物角色对话", 75, false),
                    ("总复习 · 读活动表并找时间", 76, false),
                    ("总复习 · 下雨后的活动变化", 76, false),
                    ("总复习 · 听读元音组合歌谣", 77, true),
                    ("总复习 · 制定周末计划", 77, false),
                    ("附录 5 · 单词重音", 88, true),
                    ("附录 5 · 句子重读", 88, true),
                    ("附录 5 · 连读", 88, true),
                    ("附录 5 · 意群与停顿", 89, true),
                    ("附录 5 · 语调", 89, true),
                ]
            };
            for &(chapter, page, audio) in extra {
                verify(chapter, page, audio);
            }
        }
    }

    #[test]
    fn preparatory_listening_tasks_have_playable_audio_and_observation_criteria() {
        let kit: serde_json::Value =
            serde_json::from_str(include_str!("../content/practice/english-preparatory.json"))
                .unwrap();
        assert_eq!(kit["grade_range"], serde_json::json!([1, 2]));
        assert_eq!(kit["optional"], true);
        let mut kinds = BTreeMap::new();
        let mut files = BTreeSet::new();
        for activity in kit["activities"].as_array().unwrap() {
            for key in [
                "materials",
                "instruction",
                "expected",
                "criterion",
                "transcript",
            ] {
                assert!(!activity[key].as_str().unwrap().trim().is_empty());
            }
            let name = activity["audio"]
                .as_str()
                .unwrap()
                .strip_prefix("/audio/")
                .unwrap();
            assert!(files.insert(name));
            assert!(crate::audio::wav(name).unwrap().starts_with(b"RIFF"));
            kinds
                .entry(activity["section"].as_str().unwrap())
                .or_insert_with(BTreeSet::new)
                .insert(activity["kind"].as_str().unwrap());
        }
        for section in [
            "预备级 表21 听做 1",
            "预备级 表21 听做 2",
            "预备级 表21 听做 3",
        ] {
            assert_eq!(kinds[section], BTreeSet::from(["基础", "迁移"]));
        }
    }

    #[test]
    fn senior_arts_requires_the_ministry_archive_member_and_matching_leaf() {
        let input = include_str!("../content/standards/arts-senior.json");
        let graph = Catalog::embedded().unwrap();
        let original: serde_json::Value = serde_json::from_str(input).unwrap();
        let source = "moe-senior-arts-2020";
        let rows = original[source].as_array().unwrap();
        assert_eq!(check_subject(&graph, "艺术", input).unwrap(), rows.len());
        for (key, value) in [
            ("archive_member", serde_json::json!("音乐.pdf")),
            ("pdf_pages", serde_json::json!([1])),
            ("printed_pages", serde_json::json!([])),
            (
                "reference",
                serde_json::json!(graph.sources["moe-arts-2025"].url),
            ),
        ] {
            let mut changed = original.clone();
            changed[source][0][key] = value;
            assert!(
                check_subject(&graph, "艺术", &changed.to_string()).is_err(),
                "{key}"
            );
        }
    }

    #[test]
    fn arts_revised_stages_preserve_page_and_same_stage_evidence() {
        let input = include_str!("../content/standards/arts.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows = &mapping["moe-arts-2025"];
        for (stage, stage_name, discipline, counts) in [
            (1, "第一学段", "音乐", [4, 18, 5, 6]),
            (1, "第一学段", "美术", [15, 15, 5, 8]),
            (2, "第二学段", "音乐", [6, 30, 5, 7]),
            (2, "第二学段", "美术", [18, 13, 5, 14]),
            (3, "第三学段", "音乐", [7, 66, 5, 7]),
            (3, "第三学段", "美术", [21, 35, 5, 11]),
            (3, "第三学段", "舞蹈", [2, 4, 0, 0]),
            (3, "第三学段", "戏剧", [3, 3, 0, 0]),
            (3, "第三学段", "影视", [3, 7, 0, 0]),
            (4, "第四学段", "音乐", [7, 30, 5, 6]),
            (4, "第四学段", "美术", [23, 22, 5, 13]),
            (4, "第四学段", "舞蹈", [6, 6, 5, 4]),
            (4, "第四学段", "戏剧", [12, 12, 5, 4]),
            (4, "第四学段", "影视", [8, 14, 4, 4]),
        ] {
            let prefix = format!("{stage_name} · {discipline} · ");
            for (category, count) in ["内容要求", "学业要求", "学段目标", "学业质量"]
                .into_iter()
                .zip(counts)
            {
                assert_eq!(
                    rows.iter()
                        .filter(|row| {
                            row.stage == Some(stage)
                                && row.section.starts_with(&prefix)
                                && row.section.contains(category)
                        })
                        .count(),
                    count,
                    "{stage_name} {discipline} {category}"
                );
            }
        }
        assert_eq!(check_subject(&graph, "艺术", input).unwrap(), rows.len());

        let mut unpaired: serde_json::Value = serde_json::from_str(input).unwrap();
        let transfer = "arts.plan-a-museum-route-from-an-art-viewing-question.r689.transfer";
        let evidence = unpaired["moe-arts-2025"]
            .as_array_mut()
            .unwrap()
            .iter_mut()
            .find(|row| {
                row["questions"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .any(|q| q == transfer)
            })
            .unwrap();
        evidence["questions"]
            .as_array_mut()
            .unwrap()
            .retain(|q| q != transfer);
        let error = check_subject(&graph, "艺术", &unpaired.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要同年级同页"));

        let mut changed: serde_json::Value = serde_json::from_str(input).unwrap();
        changed["moe-arts-2025"][0]["stage"] = 2.into();
        let error = check_subject(&graph, "艺术", &changed.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要同学段"));

        changed["moe-arts-2025"][0]["stage"] = 1.into();
        changed["moe-arts-2025"][0]["reference"] =
            serde_json::Value::String(format!("{}#page=16", graph.sources["moe-arts-2025"].url));
        let error = check_subject(&graph, "艺术", &changed.to_string()).unwrap_err();
        assert!(error.to_string().contains("印刷首页不符"));

        let grade_six = rows.iter().position(|row| row.grade == Some(6)).unwrap();
        let grade_seven = rows.iter().position(|row| row.grade == Some(7)).unwrap();
        assert_eq!(rows.iter().filter(|row| row.grade == Some(6)).count(), 50);
        assert_eq!(rows.iter().filter(|row| row.grade == Some(7)).count(), 73);

        let mut split: serde_json::Value = serde_json::from_str(input).unwrap();
        split["moe-arts-2025"][grade_six]["grade"] = 7.into();
        let error = check_subject(&graph, "艺术", &split.to_string()).unwrap_err();
        assert!(error.to_string().contains("分年级标记不符"));

        let split_rows = &mut split["moe-arts-2025"];
        split_rows[grade_six]["grade"] = 6.into();
        split_rows[grade_six]["topics"] = split_rows[grade_seven]["topics"].clone();
        split_rows[grade_six]["questions"] = split_rows[grade_seven]["questions"].clone();
        let error = check_subject(&graph, "艺术", &split.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要同年级"));

        let music = rows
            .iter()
            .position(|row| row.section.starts_with("第四学段 · 音乐 · "))
            .unwrap();
        let visual = rows
            .iter()
            .position(|row| row.section.starts_with("第四学段 · 美术 · "))
            .unwrap();
        let mut option: serde_json::Value = serde_json::from_str(input).unwrap();
        let option_rows = &mut option["moe-arts-2025"];
        option_rows[music]["topics"] = option_rows[visual]["topics"].clone();
        option_rows[music]["questions"] = option_rows[visual]["questions"].clone();
        let error = check_subject(&graph, "艺术", &option.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要同一艺术分项"));

        let optional_dance = rows
            .iter()
            .position(|row| row.section.starts_with("第三学段 · 舞蹈 · "))
            .unwrap();
        let option_rows = &mut option["moe-arts-2025"];
        option_rows[music]["topics"] = serde_json::to_value(&rows[music].topics).unwrap();
        option_rows[music]["questions"] = serde_json::to_value(&rows[music].questions).unwrap();
        option_rows[optional_dance]["topics"] = option_rows[grade_seven]["topics"].clone();
        option_rows[optional_dance]["questions"] = option_rows[grade_seven]["questions"].clone();
        let error = check_subject(&graph, "艺术", &option.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要同一艺术分项"));
    }

    const PE_SPORT_DIMENSIONS: [&str; 6] = [
        "基础知识与基本技能",
        "技战术运用",
        "体能",
        "展示或比赛",
        "规则与裁判方法",
        "观赏与评价",
    ];

    #[test]
    fn senior_physical_education_keeps_mandatory_numbering_and_quality_pages() {
        let input = include_str!("../content/standards/physical-education-senior.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let source = "moe-senior-pe-health-2025";
        let rows: BTreeMap<_, _> = mapping[source]
            .iter()
            .filter(|row| row.section.starts_with("必修必学") || row.section.starts_with("附录 2"))
            .map(|row| (row.section.as_str(), row))
            .collect();
        assert_eq!(rows.len(), 29);

        let fitness_pages = [14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15];
        let health_pages = [16, 16, 17, 17, 17, 17, 17, 17, 17];
        for (branch, unit, pages) in [
            (1, "体能", fitness_pages.as_slice()),
            (2, "健康教育", health_pages.as_slice()),
        ] {
            for (item, page) in pages.iter().enumerate() {
                let label = format!("必修必学 · {unit} · {branch}.{}", item + 1);
                let row = rows[label.as_str()];
                assert_eq!(
                    row.printed_pages.as_deref(),
                    Some(std::slice::from_ref(page))
                );
                assert!(
                    row.topics
                        .as_ref()
                        .unwrap()
                        .iter()
                        .all(|id| graph.topics[id].unit == unit)
                );
            }
        }
        let fitness_quality: [&[u16]; 6] = [&[80], &[80], &[80], &[80, 81], &[81], &[81]];
        for (index, pages) in fitness_quality.into_iter().enumerate() {
            let label = format!(
                "附录 2 · 体能 · 学业质量 {}-{}",
                index / 2 + 1,
                index % 2 + 1
            );
            assert_eq!(rows[label.as_str()].printed_pages.as_deref(), Some(pages));
        }
        for (index, pages) in [&[82][..], &[82], &[82, 83]].into_iter().enumerate() {
            let label = format!("附录 2 · 健康教育 · 学业质量 {}", index + 1);
            assert_eq!(rows[label.as_str()].printed_pages.as_deref(), Some(pages));
        }
        for row in rows.values() {
            let page = row.printed_pages.as_ref().unwrap()[0];
            let expected = format!("{}#page={}", graph.sources[source].url, page + 3);
            assert_eq!(row.reference.as_deref(), Some(expected.as_str()));
            assert!(row.stage.is_none());
        }
        let mut altered: serde_json::Value = serde_json::from_str(input).unwrap();
        altered[source][0]["questions"][0] = "pe.adjust-posture-to-the-task.q1".into();
        let error = check_subject(&graph, "体育与健康", &altered.to_string()).unwrap_err();
        assert!(error.to_string().contains("需要高中题证"));
    }

    #[test]
    fn senior_physical_education_keeps_all_six_selective_sports_and_original_pages() {
        let input = include_str!("../content/standards/physical-education-senior.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let source = "moe-senior-pe-health-2025";
        let rows: BTreeMap<_, _> = mapping[source]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        assert_eq!(
            check_subject(&graph, "体育与健康", input).unwrap(),
            mapping[source].len()
        );
        let content_pages: [[&[&[u16]]; 3]; 6] = [
            [
                &[&[19][..]; 9],
                &[
                    &[21],
                    &[21],
                    &[21],
                    &[22],
                    &[22],
                    &[22],
                    &[22],
                    &[22],
                    &[22],
                ],
                &[
                    &[23, 24],
                    &[24],
                    &[24],
                    &[24],
                    &[24],
                    &[24],
                    &[24],
                    &[24],
                    &[24],
                ],
            ],
            [
                &[&[26][..]; 7],
                &[&[28][..]; 7],
                &[&[29], &[29], &[29], &[29], &[30], &[30]],
            ],
            [
                &[&[31], &[31], &[32], &[32], &[32], &[32]],
                &[&[33], &[34], &[34], &[34], &[34], &[34]],
                &[&[35], &[35], &[35], &[36], &[36], &[36], &[36]],
            ],
            [
                &[&[37], &[37, 38], &[38], &[38], &[38], &[38], &[38]],
                &[&[39], &[39], &[40], &[40], &[40], &[40], &[40]],
                &[&[41][..]; 8],
            ],
            [
                &[&[43][..]; 7],
                &[&[44, 45], &[45], &[45], &[45], &[45], &[45], &[45], &[45]],
                &[&[46], &[46], &[46], &[46], &[46], &[46], &[46], &[46, 47]],
            ],
            [
                &[&[48][..]; 7],
                &[&[50][..]; 8],
                &[&[51], &[51, 52], &[52], &[52], &[52], &[52], &[52]],
            ],
        ];
        let learning_pages: [[&[u16]; 3]; 6] = [
            [&[21], &[23], &[26]],
            [&[28], &[29], &[31]],
            [&[33], &[35], &[37]],
            [&[39], &[41], &[42, 43]],
            [&[44], &[46], &[47]],
            [&[49], &[51], &[53]],
        ];
        let quality_pages: [[&[u16]; 6]; 6] = [
            [&[84], &[84], &[84, 85], &[85], &[85], &[85, 86]],
            [&[86], &[86], &[87], &[87], &[87, 88], &[88]],
            [&[88], &[89], &[89], &[89], &[90], &[90]],
            [&[91], &[91], &[91], &[91, 92], &[92], &[92, 93]],
            [&[93], &[93], &[94], &[94], &[94, 95], &[95]],
            [&[95], &[96], &[96], &[96], &[97], &[97]],
        ];
        for (project, unit) in ["足球", "跳远", "健身健美操", "蛙泳", "防身术", "花样跳绳"]
            .into_iter()
            .enumerate()
        {
            for (index, pages) in content_pages[project].into_iter().enumerate() {
                let module = index + 1;
                let prefix = format!("必修选学 · {unit} · 模块{module} · ");
                let topic_section = format!("必修选学 · 模块{module}");
                assert_eq!(
                    rows.keys().filter(|key| key.starts_with(&prefix)).count(),
                    pages.len() + 1
                );
                for (item, page) in pages.iter().enumerate() {
                    let label = format!("{prefix}{module}.{}", item + 1);
                    let row = rows[label.as_str()];
                    assert_eq!(row.printed_pages.as_deref(), Some(*page));
                    assert!(row.topics.as_ref().unwrap().iter().all(|id| {
                        let topic = &graph.topics[id];
                        topic.unit == unit && topic.section == topic_section && topic.band == "高中"
                    }));
                }
                let label = format!("{prefix}学业要求");
                assert_eq!(
                    rows[label.as_str()].printed_pages.as_deref(),
                    Some(learning_pages[project][index])
                );
            }
            for (i, pages) in quality_pages[project].into_iter().enumerate() {
                let label = format!("附录 3 · {unit} · 学业质量 {}-{}", i / 2 + 1, i % 2 + 1);
                let row = rows[label.as_str()];
                assert_eq!(row.printed_pages.as_deref(), Some(pages));
                assert!(row.stage.is_none());
                assert!(
                    row.topics
                        .as_ref()
                        .unwrap()
                        .iter()
                        .any(|id| graph.topics[id].unit == unit)
                );
            }
        }
        for row in rows.values() {
            let page = row.printed_pages.as_ref().unwrap()[0];
            let expected = format!("{}#page={}", graph.sources[source].url, page + 3);
            assert_eq!(row.reference.as_deref(), Some(expected.as_str()));
        }
    }

    #[test]
    fn senior_physical_education_checks_course_goals_quality_and_core_competencies() {
        let input = include_str!("../content/standards/physical-education-senior.json");
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows: BTreeMap<_, _> = mapping["moe-senior-pe-health-2025"]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        let dimensions = ["运动能力", "健康行为", "体育品德"];
        let profiles = [
            ([4, 4, 4], [77, 77, 78]),
            ([4, 4, 4], [78; 3]),
            ([3, 4, 4], [79; 3]),
        ];
        for ((dimension, goal_page), (totals, pages)) in
            dimensions.into_iter().zip([6, 7, 7]).zip(profiles)
        {
            let label = format!("课程目标 · {dimension}");
            assert_eq!(
                rows[label.as_str()].printed_pages.as_deref(),
                Some(&[goal_page][..])
            );
            for (level, (count, page)) in (1..=3).zip(totals.into_iter().zip(pages)) {
                let prefix = format!("附录 1 · {dimension} · 水平{level}（");
                assert_eq!(
                    rows.keys()
                        .filter(|label| label.starts_with(&prefix))
                        .count(),
                    count
                );
                for item in 1..=count {
                    let label = format!("{prefix}{item}）");
                    let row = rows[label.as_str()];
                    assert_eq!(row.printed_pages.as_deref(), Some(&[page][..]));
                    assert!(row.stage.is_none());
                }
            }
        }

        let sports = ["足球", "跳远", "健身健美操", "蛙泳", "防身术", "花样跳绳"];
        let graph = Catalog::embedded().unwrap();
        let quality_pages: [&[u16]; 6] = [&[54, 55], &[55], &[55], &[55, 56], &[56], &[56]];
        for (index, pages) in quality_pages.into_iter().enumerate() {
            let branch = index % 2 + 1;
            let label = format!("课程总体学业质量 · {}-{branch}", index / 2 + 1);
            let row = rows[label.as_str()];
            assert_eq!(row.printed_pages.as_deref(), Some(pages));
            assert!(row.stage.is_none());
            let units: BTreeSet<_> = row
                .topics
                .as_ref()
                .unwrap()
                .iter()
                .map(|id| graph.topics[id].unit.as_str())
                .collect();
            assert!(sports.into_iter().all(|unit| units.contains(unit)));
            assert!(units.contains("综合评价"));
            assert!(units.contains("健康教育"));
        }
    }

    #[test]
    fn senior_physical_education_keeps_all_twenty_teaching_and_assessment_cases() {
        let input = include_str!("../content/standards/physical-education-senior.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let source = "moe-senior-pe-health-2025";
        let cases: BTreeMap<_, _> = mapping[source]
            .iter()
            .filter(|row| row.section.starts_with("附录 4 · "))
            .map(|row| (row.section.as_str(), row))
            .collect();
        let pages: [&[u16]; 20] = [
            &[98],
            &[98, 99],
            &[99],
            &[99, 100],
            &[100, 101],
            &[101],
            &[101, 102],
            &[102, 103],
            &[103],
            &[103, 104],
            &[104, 105],
            &[105],
            &[106],
            &[106],
            &[107, 108],
            &[108, 109, 110],
            &[110, 111],
            &[112],
            &[113, 114],
            &[114, 115],
        ];
        assert_eq!(cases.len(), pages.len());
        for (case, pages) in (1..).zip(pages) {
            let kind = if case <= 11 {
                "教学案例"
            } else {
                "评价案例"
            };
            let label = format!("附录 4 · {kind} · 案例{case}");
            let row = cases[label.as_str()];
            assert_eq!(row.printed_pages.as_deref(), Some(pages));
            let reference = format!("{}#page={}", graph.sources[source].url, pages[0] + 3);
            assert_eq!(row.reference.as_deref(), Some(reference.as_str()));
            assert!(row.stage.is_none());
            for id in row.topics.as_ref().unwrap() {
                let topic = &graph.topics[id];
                assert_eq!(topic.source, source);
                assert_eq!(topic.band, "高中");
            }
        }
    }

    #[test]
    fn physical_education_core_and_cross_subject_examples_match_current_pages() {
        let input = include_str!("../content/standards/physical-education.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows = &mapping["moe-pe-health-2025"];
        let core: Vec<_> = rows
            .iter()
            .filter(|row| {
                !row.section.starts_with("课程总目标 · ")
                    && !matches!(
                        row.section.split(" · ").nth(1),
                        Some(
                            "球类运动"
                                | "田径类运动"
                                | "体操类运动"
                                | "水上或冰雪类运动"
                                | "中华传统体育类运动"
                                | "新兴体育类运动"
                                | "表 1 水平目标"
                        )
                    )
            })
            .collect();
        assert_eq!(core.len(), 143);
        assert_eq!(check_subject(&graph, "体育与健康", input).unwrap(), 795);
        for (index, (name, counts)) in ["水平一", "水平二", "水平三", "水平四"]
            .into_iter()
            .zip([[13, 6, 7, 5], [18, 6, 6, 6], [19, 6, 7, 5], [19, 6, 8, 6]])
            .enumerate()
        {
            let same_level: Vec<_> = core
                .iter()
                .filter(|row| row.stage == Some(index as u8 + 1))
                .collect();
            assert!(same_level.iter().all(|row| row.section.starts_with(name)));
            for (kind, expected) in ["内容要求", "学业要求", "学业质量", "跨学科主题学习"]
                .into_iter()
                .zip(counts)
            {
                assert_eq!(
                    same_level
                        .iter()
                        .filter(|row| row.section.contains(kind))
                        .count(),
                    expected,
                );
            }
        }
        for row in rows {
            let first_page = row.printed_pages.as_ref().unwrap()[0];
            let source_url = &graph.sources["moe-pe-health-2025"].url;
            let reference = format!("{source_url}#page={}", first_page + 3);
            assert_eq!(row.reference.as_deref(), Some(reference.as_str()));
        }
        let mut altered: serde_json::Value = serde_json::from_str(input).unwrap();
        altered["moe-pe-health-2025"][0]["stage"] = 2.into();
        let error = check_subject(&graph, "体育与健康", &altered.to_string()).unwrap_err();
        assert!(error.to_string().contains("同学段"));
    }

    #[test]
    fn physical_education_keeps_ball_and_track_columns_and_original_pages() {
        let mapping: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/physical-education.json"))
                .unwrap();
        let rows: BTreeMap<_, _> = mapping["moe-pe-health-2025"]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        let graph = Catalog::embedded().unwrap();
        for (family, projects, original_pages, quality_counts) in [
            (
                "球类运动",
                ["足球", "篮球", "乒乓球"],
                [
                    [27, 28, 28, 28, 29, 29],
                    [31, 32, 32, 32, 33, 33],
                    [35, 36, 36, 36, 37, 37],
                ],
                [7, 7, 6],
            ),
            (
                "田径类运动",
                ["100 米跑", "跳远", "掷实心球"],
                [
                    [40, 40, 41, 41, 41, 42],
                    [43, 44, 44, 44, 45, 45],
                    [47, 48, 48, 48, 49, 49],
                ],
                [7, 7, 7],
            ),
        ] {
            for (index, level) in ["水平二", "水平三", "水平四"].into_iter().enumerate() {
                let prefix = format!("{level} · {family} · ");
                let relevant: Vec<_> = rows.keys().filter(|key| key.starts_with(&prefix)).collect();
                assert_eq!(relevant.len(), 24 + 3 + quality_counts[index]);
                for (dimension, page) in PE_SPORT_DIMENSIONS.into_iter().zip(original_pages[index])
                {
                    let common = format!("{prefix}内容要求 · 总体要求 · {dimension}");
                    assert_eq!(
                        rows[common.as_str()].printed_pages.as_deref(),
                        Some(&[page][..])
                    );
                    for project in projects {
                        let section = format!("{prefix}内容要求 · {project} · {dimension}");
                        let row = rows[section.as_str()];
                        assert_eq!(row.printed_pages.as_deref(), Some(&[page][..]));
                        assert!(
                            row.topics
                                .as_ref()
                                .unwrap()
                                .iter()
                                .any(|id| graph.topics[id].unit == project)
                        );
                    }
                }
            }
        }
    }

    #[test]
    fn physical_education_keeps_gymnastics_and_water_or_snow_original_columns() {
        let mapping: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/physical-education.json"))
                .unwrap();
        let rows: BTreeMap<_, _> = mapping["moe-pe-health-2025"]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        let graph = Catalog::embedded().unwrap();
        let content_pages: [[&[u16]; 6]; 6] = [
            [&[52], &[52], &[53], &[53], &[53], &[54]],
            [&[55, 56], &[56], &[56], &[57], &[57], &[57]],
            [&[59], &[60], &[60], &[60], &[60], &[61]],
            [&[63], &[64], &[64], &[64], &[65], &[65]],
            [&[67], &[67], &[68], &[68], &[68], &[68, 69]],
            [&[70], &[71], &[71], &[71], &[71], &[71, 72]],
        ];
        let learning_pages: [[&[u16]; 3]; 6] = [
            [&[54], &[54], &[54]],
            [&[58], &[58], &[58]],
            [&[61], &[61], &[61, 62]],
            [&[65], &[65, 66], &[66]],
            [&[69], &[69], &[69]],
            [&[72], &[72], &[72]],
        ];
        let quality_pages = [
            [113; 7],
            [113; 7],
            [114; 7],
            [114, 114, 114, 114, 114, 115, 115],
            [115; 7],
            [115, 115, 115, 115, 115, 116, 116],
        ];
        for (index, (level, family, projects)) in [
            ("水平二", "体操类运动", ["技巧运动", "低单杠运动", "韵律操"]),
            ("水平三", "体操类运动", ["技巧运动", "低单杠运动", "韵律操"]),
            ("水平四", "体操类运动", ["技巧运动", "低单杠运动", "健美操"]),
            (
                "水平二",
                "水上或冰雪类运动",
                ["速度滑冰", "高山滑雪", "蛙泳"],
            ),
            (
                "水平三",
                "水上或冰雪类运动",
                ["速度滑冰", "高山滑雪", "蛙泳"],
            ),
            (
                "水平四",
                "水上或冰雪类运动",
                ["速度滑冰", "高山滑雪", "蛙泳"],
            ),
        ]
        .into_iter()
        .enumerate()
        {
            let prefix = format!("{level} · {family} · ");
            assert_eq!(
                rows.keys().filter(|key| key.starts_with(&prefix)).count(),
                34
            );
            for (dimension, pages) in PE_SPORT_DIMENSIONS.into_iter().zip(content_pages[index]) {
                let section = format!("{prefix}内容要求 · 总体要求 · {dimension}");
                assert_eq!(rows[section.as_str()].printed_pages.as_deref(), Some(pages));
                for project in projects {
                    let section = format!("{prefix}内容要求 · {project} · {dimension}");
                    let row = rows[section.as_str()];
                    assert_eq!(row.printed_pages.as_deref(), Some(pages));
                    assert!(row.topics.as_ref().unwrap().iter().any(|id| {
                        graph.topics[id].unit == project && graph.topics[id].section == level
                    }));
                }
            }
            for (item, pages) in learning_pages[index].into_iter().enumerate() {
                let section = format!("{prefix}学业要求（{}）", item + 1);
                assert_eq!(rows[section.as_str()].printed_pages.as_deref(), Some(pages));
            }
            for (item, page) in quality_pages[index].into_iter().enumerate() {
                let section = format!("{prefix}学业质量（{}）", item + 1);
                assert_eq!(
                    rows[section.as_str()].printed_pages.as_deref(),
                    Some(&[page][..])
                );
            }
        }
    }

    #[test]
    fn physical_education_course_goals_keep_evidence_from_all_four_levels() {
        let input = include_str!("../content/standards/physical-education.json");
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows = &mapping["moe-pe-health-2025"];
        let graph = Catalog::embedded().unwrap();
        let dimensions = ["运动能力", "健康行为", "体育品德"];
        for (dimension, pages) in dimensions.into_iter().zip([&[6][..], &[6, 7], &[7]]) {
            let section = format!("课程总目标 · {dimension}");
            let goal = rows.iter().find(|row| row.section == section).unwrap();
            assert!(goal.stage.is_none());
            assert_eq!(goal.printed_pages.as_deref(), Some(pages));
        }
        for (index, level) in ["水平一", "水平二", "水平三", "水平四"]
            .into_iter()
            .enumerate()
        {
            let prefix = format!("{level} · 表 1 水平目标 · ");
            for (dimension, count) in
                dimensions
                    .into_iter()
                    .zip([if index == 0 { 2 } else { 3 }, 4, 3])
            {
                let heading = format!("{prefix}{dimension}（");
                let actual: Vec<_> = rows
                    .iter()
                    .filter(|row| row.section.starts_with(&heading))
                    .collect();
                assert_eq!(actual.len(), count);
                for (item, row) in actual.into_iter().enumerate() {
                    assert_eq!(row.section, format!("{heading}{}）", item + 1));
                    assert_eq!(row.stage, Some(index as u8 + 1));
                    let pages: &[u16] = match (dimension, item) {
                        ("运动能力", 0) => &[7],
                        ("运动能力", 1) => &[7, 8],
                        ("体育品德", _) => &[9],
                        _ => &[8],
                    };
                    assert_eq!(row.printed_pages.as_deref(), Some(pages));
                }
            }
        }
        let mut altered: serde_json::Value = serde_json::from_str(input).unwrap();
        let goal = altered["moe-pe-health-2025"]
            .as_array_mut()
            .unwrap()
            .iter_mut()
            .find(|row| row["section"] == "课程总目标 · 运动能力")
            .unwrap();
        goal["questions"].as_array_mut().unwrap().retain(|id| {
            let question = &graph.questions[id.as_str().unwrap()];
            graph.topics[&question.topic].grade > 2
        });
        let error = check_subject(&graph, "体育与健康", &altered.to_string()).unwrap_err();
        assert!(error.to_string().contains("水平一至四各有基础题和迁移题"));
    }

    #[test]
    fn physical_education_checks_traditional_and_emerging_sport_pages_per_column() {
        let input = include_str!("../content/standards/physical-education.json");
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows: BTreeMap<_, _> = mapping["moe-pe-health-2025"]
            .iter()
            .map(|row| (row.section.as_str(), row))
            .collect();
        let graph = Catalog::embedded().unwrap();
        let content_pages: [[&[u16]; 6]; 6] = [
            [&[74], &[75], &[76], &[76], &[76], &[77]],
            [&[79], &[80], &[80], &[80], &[81], &[81]],
            [&[83], &[84], &[84], &[85], &[85], &[85]],
            [&[88, 89], &[89], &[89], &[90], &[90], &[91]],
            [&[93], &[93, 94], &[94], &[94], &[95], &[95]],
            [&[97], &[98], &[98], &[98], &[99], &[99]],
        ];
        let learning_pages: [[&[u16]; 3]; 6] = [
            [&[77]; 3],
            [&[82]; 3],
            [&[86]; 3],
            [&[91]; 3],
            [&[96]; 3],
            [&[99, 100], &[100], &[100]],
        ];
        let quality_pages: [&[u16]; 6] = [
            &[116; 6],
            &[116, 116, 117, 117, 117, 117, 117],
            &[117; 7],
            &[118; 7],
            &[118; 7],
            &[119; 7],
        ];
        for (index, (family, projects, level)) in [
            ("中华传统体育类运动", ["中国式摔跤", "长拳", "舞龙"]),
            ("新兴体育类运动", ["轮滑", "定向运动", "花样跳绳"]),
        ]
        .into_iter()
        .flat_map(|(family, projects)| {
            ["水平二", "水平三", "水平四"]
                .into_iter()
                .map(move |level| (family, projects, level))
        })
        .enumerate()
        {
            let prefix = format!("{level} · {family} · ");
            assert_eq!(
                rows.keys().filter(|key| key.starts_with(&prefix)).count(),
                27 + quality_pages[index].len()
            );
            for (n, (dimension, default)) in PE_SPORT_DIMENSIONS
                .into_iter()
                .zip(content_pages[index])
                .enumerate()
            {
                let common = format!("{prefix}内容要求 · 总体要求 · {dimension}");
                let pages = if (index, n) == (2, 5) {
                    &[85, 86]
                } else {
                    default
                };
                assert_eq!(rows[common.as_str()].printed_pages.as_deref(), Some(pages));
                for project in projects {
                    let section = format!("{prefix}内容要求 · {project} · {dimension}");
                    let row = rows[section.as_str()];
                    let pages: &[u16] = match (index, n, project) {
                        (0, 0, _) => &[74, 75],
                        (2, 0, "中国式摔跤" | "舞龙") => &[83, 84],
                        _ => default,
                    };
                    assert_eq!(row.printed_pages.as_deref(), Some(pages));
                    assert!(row.topics.as_ref().unwrap().iter().any(|id| {
                        graph.topics[id].unit == project && graph.topics[id].section == level
                    }));
                }
            }
            for (n, pages) in learning_pages[index].into_iter().enumerate() {
                let label = format!("{prefix}学业要求（{}）", n + 1);
                assert_eq!(rows[label.as_str()].printed_pages.as_deref(), Some(pages));
            }
            for (n, page) in quality_pages[index].iter().enumerate() {
                let label = format!("{prefix}学业质量（{}）", n + 1);
                assert_eq!(
                    rows[label.as_str()].printed_pages.as_deref(),
                    Some(std::slice::from_ref(page))
                );
            }
        }
    }

    #[test]
    fn labor_checks_stage_page_and_question_evidence() {
        let input = include_str!("../content/standards/labor.json");
        let graph = Catalog::embedded().unwrap();
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input).unwrap();
        let rows = &mapping["moe-labor-2025"];
        assert_eq!(check_subject(&graph, "劳动", input).unwrap(), 84);
        let stage_names = ["第一学段", "第二学段", "第三学段", "第四学段"];
        let task_pages: [&[&[u16]]; 4] = [
            &[&[13], &[13], &[14], &[14], &[15]],
            &[&[16], &[16], &[17], &[17], &[18], &[18, 19], &[19], &[20]],
            &[
                &[21],
                &[21],
                &[22],
                &[22],
                &[23],
                &[23, 24],
                &[24],
                &[25],
                &[26],
            ],
            &[
                &[27],
                &[27],
                &[28],
                &[29],
                &[29],
                &[30],
                &[31],
                &[32],
                &[32, 33],
            ],
        ];
        for (index, ((stage, pages), goals)) in stage_names
            .iter()
            .zip(task_pages)
            .zip([5, 6, 7, 7])
            .enumerate()
        {
            let same_stage: Vec<_> = rows
                .iter()
                .filter(|row| row.stage == Some(index as u8 + 1))
                .collect();
            assert!(same_stage.iter().all(|row| row.section.starts_with(stage)));
            assert_eq!(
                same_stage
                    .iter()
                    .filter(|row| row.section.contains("学段目标"))
                    .count(),
                goals,
            );
            assert_eq!(
                same_stage
                    .iter()
                    .filter(|row| row.section.contains("表 1"))
                    .count(),
                4,
            );
            let tasks: Vec<_> = same_stage
                .iter()
                .filter(|row| row.section.contains("内容要求"))
                .map(|row| row.printed_pages.as_deref().unwrap())
                .collect();
            assert_eq!(tasks, pages);
        }
        assert_eq!(rows.iter().filter(|row| row.stage.is_none()).count(), 4);
        let senior = &mapping["moe-senior-labor-plan-2025"];
        let senior_pages: Vec<_> = senior
            .iter()
            .map(|row| row.printed_pages.as_deref().unwrap())
            .collect();
        assert_eq!(
            senior_pages,
            [&[2][..], &[3], &[6], &[5, 6], &[6], &[11], &[11, 12], &[12]]
        );
        for (source, requirements) in &mapping {
            for row in requirements {
                let first_page = row.printed_pages.as_ref().unwrap()[0];
                let source_url = &graph.sources[source].url;
                let expected_reference = format!("{source_url}#page={}", first_page + 3);
                assert_eq!(row.reference.as_deref(), Some(expected_reference.as_str()));
            }
        }

        let mut altered: serde_json::Value = serde_json::from_str(input).unwrap();
        altered["moe-labor-2025"][0]["stage"] = 2.into();
        let error = check_subject(&graph, "劳动", &altered.to_string()).unwrap_err();
        assert!(error.to_string().contains("同学段"));
    }

    #[test]
    fn engineering_keeps_all_three_selective_modules_and_original_pages() {
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(include_str!(
            "../content/standards/technology-engineering.json"
        ))
        .unwrap();
        let rows = &mapping["moe-senior-general-technology-2020"];
        let actual: BTreeMap<_, _> = rows
            .iter()
            .filter(|row| row.section.starts_with("技术与工程系列 · "))
            .map(|row| (row.section.clone(), row.printed_pages.clone().unwrap()))
            .collect();
        let mut expected = BTreeMap::new();
        for (module, pages, final_page) in [
            (
                "工程设计基础",
                &[&[27][..], &[27], &[27, 28], &[28], &[28], &[28], &[28]][..],
                30,
            ),
            (
                "电子控制技术",
                &[
                    &[30][..],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                    &[31],
                ][..],
                33,
            ),
            (
                "机器人设计与制作",
                &[
                    &[34][..],
                    &[34],
                    &[34],
                    &[34],
                    &[34],
                    &[34],
                    &[34],
                    &[34],
                    &[34, 35],
                ][..],
                36,
            ),
        ] {
            for (index, pages) in pages.iter().enumerate() {
                let section = format!("技术与工程系列 · {module} · 内容要求（{}）", index + 1);
                expected.insert(section, pages.to_vec());
            }
            expected.insert(
                format!("技术与工程系列 · {module} · 学业要求"),
                vec![final_page],
            );
        }
        assert_eq!(actual, expected);
    }

    #[test]
    fn history_shared_volume_requires_matching_grade_and_page() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-junior-history-2025";
        let id =
            "history.build-parallel-nineteenth-century-timelines-before-claiming-a-shared-cause";
        let topic = &graph.topics[id];
        let mapping = serde_json::json!({source: [{
            "section": "世界近代史", "outcome": "根据并行年表区分同时发生与因果联系。",
            "topics": [id], "questions": topic.editions[0].diagnostic_questions,
            "evidence_sources": [topic.source], "reference": graph.sources[source].url
        }]})
        .to_string();
        assert_eq!(check_subject(&graph, "历史", &mapping).unwrap(), 1);
        graph.topics.get_mut(id).unwrap().grade = 7;
        assert!(check_subject(&graph, "历史", &mapping).is_err());
        let topic = graph.topics.get_mut(id).unwrap();
        topic.grade = 9;
        topic.editions[0].reference = None;
        assert!(check_subject(&graph, "历史", &mapping).is_err());
    }

    #[test]
    fn history_checks_sources_stage_and_the_two_question_modes() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-junior-history-2025";
        let id = "history.early-human-sites-map";
        let mut mapping = serde_json::json!({source: [{
            "section": "中国古代史", "outcome": "用遗址年代与地点比较先后。",
            "topics": [id], "questions": ["history.early-human-sites-map.q1", "history.early-human-sites-map.q4"],
            "reference": graph.sources[source].url
        }]});
        assert!(check_subject(&graph, "历史", &mapping.to_string()).is_ok());
        graph.topics.get_mut(id).unwrap().grade = 10;
        assert!(check_subject(&graph, "历史", &mapping.to_string()).is_err());
        graph.topics.get_mut(id).unwrap().grade = 7;
        let reference = mapping[source][0]
            .as_object_mut()
            .unwrap()
            .remove("reference")
            .unwrap();
        assert!(check_subject(&graph, "历史", &mapping.to_string()).is_err());
        mapping[source][0]["reference"] = reference;
        mapping[source][0]["questions"] = serde_json::json!(["history.early-human-sites-map.q1"]);
        assert!(check_subject(&graph, "历史", &mapping.to_string()).is_err());
    }

    #[test]
    fn geography_checks_the_stage_and_transfer_evidence() {
        let mut graph = Catalog::embedded().unwrap();
        let topic = "geography.map-scale";
        let pool: Vec<_> = graph
            .questions
            .values()
            .filter(|q| q.topic == topic && !q.preview)
            .collect();
        let basic = pool.iter().find(|q| !q.transfer).unwrap().id.clone();
        let transfer = pool.iter().find(|q| q.transfer).unwrap().id.clone();
        let source = "moe-junior-geography-2025";
        let mut mapping = serde_json::json!({source: [{
            "section": "地图的阅读", "outcome": "在地图上确定距离。", "topics": [topic],
            "questions": [basic, transfer]
        }]});
        assert!(check_subject(&graph, "地理", &mapping.to_string()).is_ok());
        graph.topics.get_mut(topic).unwrap().grade = 10;
        assert!(check_subject(&graph, "地理", &mapping.to_string()).is_err());
        graph.topics.get_mut(topic).unwrap().grade = 7;
        mapping[source][0]["questions"] = serde_json::json!([basic]);
        assert!(check_subject(&graph, "地理", &mapping.to_string()).is_err());
    }

    #[test]
    fn chemistry_lists_each_required_experiment_and_separates_elective_projects() {
        let rows: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/chemistry.json")).unwrap();
        let junior = &rows["moe-chemistry-2025"];
        for (prefix, count) in [
            ("科学探究与化学实验 · 1.5 第", 8),
            ("化学与社会·跨学科实践 · 5.5 第", 10),
        ] {
            for number in 1..=count {
                let heading = format!("{prefix}{number}项 ");
                assert_eq!(
                    junior
                        .iter()
                        .filter(|r| r.section.starts_with(&heading))
                        .count(),
                    1,
                    "{heading}"
                );
            }
        }
        let senior = &rows["moe-senior-chemistry-2025"];
        for (prefix, count) in [
            ("必修 ·", 9),
            ("选择性必修1", 5),
            ("选择性必修2", 1),
            ("选择性必修3", 3),
        ] {
            assert_eq!(
                senior
                    .iter()
                    .filter(
                        |r| r.section.starts_with(prefix) && r.section.contains("学生必做实验 ·")
                    )
                    .count(),
                count,
                "{prefix}"
            );
        }
        assert!(!senior.iter().any(|r| {
            r.section
                .starts_with("选修系列3 发展中的化学科学 · 系列学业要求4")
        }));
    }

    #[test]
    fn physics_retains_the_numbered_content_of_each_module() {
        let mapping: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/physics.json")).unwrap();
        let junior = &mapping["moe-physics-2025"];
        let senior = &mapping["moe-senior-physics-2025"];
        let modules: &[(&str, &[&[usize]])] = &[
            (
                "初中",
                &[
                    &[4, 4, 4],
                    &[3, 9, 6, 6],
                    &[3, 4, 3, 7, 3, 3],
                    &[9, 12],
                    &[3, 3, 3],
                ],
            ),
            ("必修", &[&[4, 4], &[4, 5, 3], &[6, 6, 6, 4]]),
            ("选择性必修", &[&[3, 6, 4], &[3, 6, 4, 3], &[6, 3, 5, 2]]),
            ("普通选修", &[&[6, 5, 5], &[5, 4, 4, 5], &[5, 5, 5, 2]]),
        ];
        for &(course, modules) in modules {
            for (module, counts) in modules.iter().enumerate() {
                let prefix = format!("{course}{} · ", module + 1);
                let rows = if course == "初中" { junior } else { senior };
                for (unit, count) in counts.iter().enumerate() {
                    for item in 1..=*count {
                        let code = format!("{}.{}.{item}", module + 1, unit + 1);
                        let matches = rows.iter().filter(|row| {
                            (course == "初中" || row.section.starts_with(&prefix))
                                && row.section.split_whitespace().any(|word| word == code)
                        });
                        assert_eq!(matches.count(), 1, "{course} {code}");
                    }
                }
            }
        }
    }

    #[test]
    fn physics_requires_the_evidence_to_match_the_stage_and_include_transfer() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-physics-2025";
        let topic = "physics.sound-vibration";
        let mut mapping = serde_json::json!({
            source: [{
                "section": "声音的产生", "outcome": "从振动现象识别声源。",
                "topics": [topic], "questions": ["physics.sound-vibration.q1"]
            }]
        });
        assert!(check_subject(&graph, "物理", &mapping.to_string()).is_err());
        let transfer = graph
            .questions
            .values()
            .find(|q| q.topic == topic && q.transfer && !q.preview)
            .unwrap();
        mapping[source][0]["questions"] =
            serde_json::json!(["physics.sound-vibration.q1", transfer.id]);
        assert_eq!(
            check_subject(&graph, "物理", &mapping.to_string()).unwrap(),
            1
        );
        graph.topics.get_mut(topic).unwrap().grade = 12;
        assert!(check_subject(&graph, "物理", &mapping.to_string()).is_err());
    }

    #[test]
    fn second_stage_math_retains_the_numbered_requirements_and_named_activities() {
        let mapping: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/math.json")).unwrap();
        let actual: BTreeSet<_> = mapping["moe-math-2022"]
            .iter()
            .filter_map(|row| row.section.strip_prefix("第二学段 · "))
            .filter(|section| section.contains(" · 内容要求 ") || section.contains(" · 主题活动 "))
            .collect();
        let mut expected = BTreeSet::new();
        for (strand, section, pages) in [
            (
                "数与代数",
                "1. 数与运算",
                &["20–21", "21", "21", "21", "21"][..],
            ),
            ("数与代数", "2. 数量关系", &["21"; 5][..]),
            (
                "图形与几何",
                "1. 图形的认识与测量",
                &["29", "29", "29", "29", "29", "30", "30"][..],
            ),
            ("图形与几何", "2. 图形的位置与运动", &["30"; 2][..]),
            ("统计与概率", "1. 数据的收集、整理与表达", &["38"; 6][..]),
        ] {
            for (i, page) in pages.iter().enumerate() {
                expected.insert(format!(
                    "{strand} · 内容要求 {section}（{}） · 印刷第{page}页",
                    i + 1
                ));
            }
        }
        for (i, (title, page)) in [
            ("年、月、日的秘密", 46),
            ("曹冲称象的故事", 47),
            ("寻找“宝藏”", 47),
            ("度量衡的故事", 47),
        ]
        .iter()
        .enumerate()
        {
            expected.insert(format!(
                "综合与实践 · 主题活动 {} {title} · 印刷第{page}页",
                i + 1
            ));
        }
        assert_eq!(actual, expected.iter().map(String::as_str).collect());
    }

    #[test]
    fn revised_information_technology_index_retains_every_numbered_requirement() {
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(include_str!(
            "../content/standards/information-technology.json"
        ))
        .unwrap();
        let rows = &mapping["moe-information-technology-2025"];
        let actual: BTreeSet<_> = rows
            .iter()
            .map(|row| row.section.rsplit_once(" · 印刷第").unwrap().0.to_owned())
            .collect();
        let stages = ["第一学段", "第二学段", "第三学段", "第四学段"];
        let mut expected = BTreeSet::new();
        for (index, strand) in ["信息意识", "计算思维", "数字化学习与创新", "信息社会责任"]
            .iter()
            .enumerate()
        {
            expected.insert(format!("课程总目标 · （{}）{strand}", index + 1));
        }
        for (stage, module, count) in [
            (0, "信息交流与分享", 6),
            (0, "信息隐私与安全", 6),
            (1, "在线学习与生活", 8),
            (1, "数据与编码", 7),
            (2, "身边的算法", 5),
            (2, "过程与控制", 6),
            (3, "互联网应用与创新", 7),
            (3, "物联网实践与探索", 6),
            (3, "人工智能与智慧社会", 6),
        ] {
            let stage = stages[stage];
            for item in 1..=count {
                expected.insert(format!("{stage} · {module} · 内容要求（{item}）"));
            }
            expected.insert(format!("{stage} · {module} · 学业要求"));
        }
        // The four goal tables and the four appendix tables number the strands independently.
        for (strand, table, goals, characteristics) in [
            ("信息意识", 9, [3, 3, 3, 3], [4, 3, 4, 4]),
            ("计算思维", 10, [3, 3, 3, 4], [3, 3, 3, 2]),
            ("数字化学习与创新", 11, [3, 3, 3, 3], [2, 3, 3, 4]),
            ("信息社会责任", 12, [3, 3, 2, 3], [3, 3, 3, 5]),
        ] {
            for (index, stage) in stages.iter().enumerate() {
                for item in 1..=goals[index] {
                    expected.insert(format!("{stage} · 学段目标 · {strand}（{item}）"));
                }
                for item in 1..=characteristics[index] {
                    expected.insert(format!(
                        "{stage} · 核心素养学段特征 · 附录1表{table} {strand}（{item}）"
                    ));
                }
            }
        }
        for stage in stages {
            expected.insert(format!("{stage} · 学业质量描述 · 表5"));
        }
        assert_eq!(actual, expected);
        assert_eq!(rows.len(), actual.len());
    }

    #[test]
    fn senior_information_technology_covers_the_revised_standard() {
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(include_str!(
            "../content/standards/information-technology-senior.json"
        ))
        .unwrap();
        let rows = &mapping["moe-senior-information-technology-2025"];
        let actual: BTreeSet<_> = rows
            .iter()
            .map(|row| row.section.rsplit_once(" · 印刷第").unwrap().0.to_owned())
            .collect();
        let mut expected = BTreeSet::new();
        for (kind, number, unit, count) in [
            ("必修", 1, "数据与计算", 7),
            ("必修", 2, "信息系统与社会", 8),
            ("选择性必修", 1, "数据与数据结构", 7),
            ("选择性必修", 2, "网络基础", 8),
            ("选择性必修", 3, "数据管理与分析", 8),
            ("选择性必修", 4, "人工智能初步", 7),
            ("选择性必修", 5, "三维设计与创意", 7),
            ("选择性必修", 6, "开源硬件项目设计", 8),
            ("选修", 1, "算法初步", 7),
            ("选修", 2, "移动应用设计", 8),
        ] {
            let module = format!("{kind}模块 {number} {unit}");
            expected.insert(format!("{module} · 学业要求"));
            for item in 1..=count {
                expected.insert(format!("{module} · 内容要求 {number}.{item}"));
            }
        }
        for (index, strand) in ["信息意识", "计算思维", "数字化协同创新", "信息社会责任"]
            .iter()
            .enumerate()
        {
            expected.insert(format!("课程目标 · 目标要求 {} {strand}", index + 1));
        }
        for level in 1..=3 {
            for item in 1..=4 {
                expected.insert(format!("学业质量 · 水平 {level} · 表2 {level}-{item}"));
            }
        }
        for (strand, counts) in [
            ("信息意识", [5, 4, 4]),
            ("计算思维", [3, 4, 3]),
            ("数字化学习与创新", [4, 3, 3]),
            ("信息社会责任", [4, 3, 3]),
        ] {
            for (index, count) in counts.into_iter().enumerate() {
                for item in 1..=count {
                    expected.insert(format!("附录 · {strand} · 水平 {}（{item}）", index + 1));
                }
            }
        }
        assert_eq!(actual, expected);
        assert_eq!(rows.len(), actual.len());
    }

    #[test]
    fn compulsory_math_requires_both_kinds_of_evidence_and_explicit_topics() {
        use serde_json::json;

        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-math-2022";
        let topic = "math.place-value";
        let basic = "math.place-value.q1";
        let transfer = "math.place-value.q2";
        let mut mapping = json!({
            source: [{
                "section": "第一学段 · 数位",
                "outcome": "能按数位解释数字表示的量。",
                "topics": [topic],
                "questions": [basic, transfer]
            }]
        });
        assert_eq!(
            check_subject(&graph, "数学", &mapping.to_string()).unwrap(),
            1
        );
        for single in [basic, transfer] {
            mapping[source][0]["questions"] = json!([single]);
            assert!(
                check_subject(&graph, "数学", &mapping.to_string())
                    .unwrap_err()
                    .to_string()
                    .contains("基础题和迁移题")
            );
        }
        mapping[source][0]["questions"] = json!([basic, transfer]);
        mapping[source][0].as_object_mut().unwrap().remove("topics");
        assert!(
            check_subject(&graph, "数学", &mapping.to_string())
                .unwrap_err()
                .to_string()
                .contains("知识点清单")
        );
        mapping[source][0]["topics"] = json!([topic]);
        graph.topics.get_mut(topic).unwrap().source = "moe-math-2025".into();
        mapping[source][0]["evidence_sources"] = json!(["moe-math-2025"]);
        assert!(
            check_subject(&graph, "数学", &mapping.to_string())
                .unwrap_err()
                .to_string()
                .contains("本版数学课标")
        );
    }

    #[test]
    fn five_four_grade_six_math_requires_a_matching_page_for_transition_stages() {
        let mut graph = Catalog::embedded().unwrap();
        let topic = "math.ratio-value-after-unit-conversion";
        let check = |graph: &Catalog, stage: &str| {
            let mapping = serde_json::json!({
                "moe-math-2025": [{
                    "section": format!("{stage} · 数量关系"), "outcome": "统一单位求比值。",
                    "topics": [topic],
                    "questions": [format!("{topic}.r664.basic"), format!("{topic}.r664.transfer")]
                }]
            });
            check_subject(graph, "数学", &mapping.to_string())
        };
        assert_eq!(check(&graph, "第三学段").unwrap(), 1);
        assert!(check(&graph, "第二学段").is_err());
        let original = graph.topics[topic].editions[0].clone();
        for field in ["grade", "band", "name", "page", "question"] {
            let edition = &mut graph.topics.get_mut(topic).unwrap().editions[0];
            *edition = original.clone();
            match field {
                "grade" => edition.grade = Some(7),
                "band" => edition.band = Some("小学".into()),
                "name" => edition.name = "沪教版".into(),
                "page" => edition.reference = None,
                _ => edition.diagnostic_questions.clear(),
            }
            assert!(check(&graph, "第三学段").is_err(), "{field}");
        }
    }

    #[test]
    fn revised_math_checks_the_stage_and_declared_sources_of_reused_questions() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-math-2025";
        let topic = "math.place-value";
        let mut mapping = serde_json::json!({
            source: [{
                "section": "第一学段 · 数与运算", "outcome": "解释十进位值。",
                "topics": [topic], "questions": ["math.place-value.q1", "math.place-value.q2"],
                "evidence_sources": ["moe-math-2022"]
            }]
        });
        assert_eq!(
            check_subject(&graph, "数学", &mapping.to_string()).unwrap(),
            1
        );
        mapping[source][0]["evidence_sources"] = serde_json::json!(["moe-math-2025"]);
        assert!(check_subject(&graph, "数学", &mapping.to_string()).is_err());
        mapping[source][0]["evidence_sources"] = serde_json::json!(["moe-math-2022"]);
        graph.topics.get_mut(topic).unwrap().grade = 10;
        assert!(check_subject(&graph, "数学", &mapping.to_string()).is_err());
        let topic = graph.topics.get_mut(topic).unwrap();
        topic.grade = 1;
        topic.subject = "科学".into();
        assert!(check_subject(&graph, "数学", &mapping.to_string()).is_err());
    }

    #[test]
    fn science_keeps_cross_subject_support_out_of_direct_evidence() {
        let graph = Catalog::embedded().unwrap();
        let mut mapping = serde_json::json!({
            "moe-science-2025": [{
                "section": "第四学段 · 电路",
                "outcome": "按同一回路核对电流。",
                "evidence_sources": ["moe-physics-2025"],
                "questions": ["physics.circuit-series-current.q1"]
            }]
        });
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
        let row = &mut mapping["moe-science-2025"][0];
        row["evidence_subjects"] = serde_json::json!(["物理", "科学"]);
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
        mapping["moe-science-2025"][0]["evidence_subjects"] = serde_json::json!(["物理"]);
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
    }

    #[test]
    fn science_checks_the_school_stage_and_both_question_modes() {
        let graph = Catalog::embedded().unwrap();
        let source = "moe-science-2025";
        let topic = &graph.topics["science.air-clear-trace-movement"];
        let questions: Vec<_> = graph
            .questions
            .values()
            .filter(|q| q.topic == topic.id && !q.preview)
            .collect();
        let basic = &questions.iter().find(|q| !q.transfer).unwrap().id;
        let application = &questions.iter().find(|q| q.transfer).unwrap().id;
        let mut mapping = serde_json::json!({source: [{
            "section": "第一学段 · 空气", "outcome": "从飘带移动辨认空气流动。",
            "topics": [topic.id], "evidence_sources": [topic.source], "questions": [basic, application]
        }]});
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_ok());
        mapping[source][0]["section"] = serde_json::json!("第二学段 · 空气");
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
        mapping[source][0]["section"] = serde_json::json!("第一学段 · 空气");
        mapping[source][0]["questions"] = serde_json::json!([basic]);
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
    }

    #[test]
    fn biology_requires_same_stage_evidence_in_both_modes_and_a_source_page() {
        let mut graph = Catalog::embedded().unwrap();
        let topic = "biology.food-chain";
        let source = "moe-biology-2025";
        let questions: Vec<_> = graph
            .questions
            .values()
            .filter(|q| q.topic == topic && !q.preview)
            .collect();
        let basic = questions.iter().find(|q| !q.transfer).unwrap().id.clone();
        let applied = questions.iter().find(|q| q.transfer).unwrap().id.clone();
        let mut mapping = serde_json::json!({source: [{
            "section":"生态系统 · 食物链",
            "outcome":"依摄食证据判断食物链各环节。",
            "topics":[topic],
            "questions":[basic,applied],
            "printed_pages":[15],
            "reference":format!("{}#page=18",graph.sources[source].url)
        }]});
        assert_eq!(
            check_subject(&graph, "生物", &mapping.to_string()).unwrap(),
            1
        );
        mapping[source][0]["reference"] = serde_json::Value::Null;
        assert!(check_subject(&graph, "生物", &mapping.to_string()).is_err());
        mapping[source][0]["reference"] = serde_json::json!(graph.sources[source].url);
        assert!(check_subject(&graph, "生物", &mapping.to_string()).is_err());
        mapping[source][0]["reference"] =
            serde_json::json!(format!("{}#page=18", graph.sources[source].url));
        mapping[source][0]["questions"] = serde_json::json!([basic]);
        assert!(check_subject(&graph, "生物", &mapping.to_string()).is_err());
        mapping[source][0]["questions"] = serde_json::json!([basic, applied]);
        graph.topics.get_mut(topic).unwrap().grade = 10;
        assert!(check_subject(&graph, "生物", &mapping.to_string()).is_err());
    }

    #[test]
    fn civics_supplement_requires_declared_origin_and_same_page_pair() {
        let mut graph = Catalog::embedded().unwrap();
        let key = "moe-civics-2025";
        let topic = "civics.neighbors-warm-memory";
        let raw: serde_json::Value =
            serde_json::from_str(include_str!("../content/standards/civics.json")).unwrap();
        let entry = raw[key]
            .as_array()
            .unwrap()
            .iter()
            .find(|row| row["topics"].as_array().unwrap().iter().any(|u| u == topic))
            .unwrap();
        let mut mapping = serde_json::json!({key:[entry]});
        let valid = mapping.to_string();
        assert_eq!(check_subject(&graph, "道德与法治", &valid).unwrap(), 1);
        mapping[key][0]["evidence_sources"] = serde_json::json!([key]);
        assert!(check_subject(&graph, "道德与法治", &mapping.to_string()).is_err());
        for edition in &mut graph.topics.get_mut(topic).unwrap().editions {
            edition.diagnostic_questions.truncate(1);
        }
        let err = check_subject(&graph, "道德与法治", &valid).unwrap_err();
        assert!(err.to_string().contains("同年级同页"));
    }

    #[test]
    fn civics_checks_current_source_and_grade_evidence() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-civics-2025";
        let topic = "civics.private-info";
        let questions: Vec<_> = graph
            .questions
            .values()
            .filter(|q| q.topic == topic && !q.preview)
            .collect();
        let basic = questions.iter().find(|q| !q.transfer).unwrap().id.clone();
        let transfer = questions.iter().find(|q| q.transfer).unwrap().id.clone();
        let mut row = serde_json::json!({source:[{
            "section":"取证范围", "outcome":"区分事实与材料所支持的结论。", "topics":[topic],
            "questions":[basic,transfer], "reference":"https://example.org/standard.pdf#page=5", "printed_pages":[2],
            "stage":3,"evidence_sources":[graph.topics[topic].source]
        }]});
        assert_eq!(
            check_subject(&graph, "道德与法治", &row.to_string()).unwrap(),
            1
        );
        row[source][0]["questions"] = serde_json::json!([basic]);
        assert!(check_subject(&graph, "道德与法治", &row.to_string()).is_err());
        row[source][0]["questions"] = serde_json::json!([basic, transfer]);
        graph.topics.get_mut(topic).unwrap().grade = 7;
        assert!(check_subject(&graph, "道德与法治", &row.to_string()).is_err());
    }

    #[test]
    fn civics_five_four_six_requires_stage_three_and_paired_edition() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-civics-2025";
        let id = "civics.school-life-trust-restored";
        let topic = &graph.topics[id];
        let mut row = serde_json::json!({source:[{
            "section":"五四学制六年级", "outcome":"用实际行动恢复同伴信任。",
            "topics":[id], "questions":topic.editions[0].diagnostic_questions,
            "reference":"https://example.org/standard.pdf#page=5", "printed_pages":[2],
            "stage":3
        }]});
        let valid = |g: &Catalog, r: &serde_json::Value| {
            check_subject(g, "道德与法治", &r.to_string()).is_ok()
        };
        assert!(valid(&graph, &row));
        row[source][0]["stage"] = serde_json::json!(4);
        assert!(!valid(&graph, &row));
        row[source][0]["stage"] = serde_json::json!(3);
        let original = graph.topics[id].editions[0].clone();
        for case in 0..5 {
            let mut edition = original.clone();
            match case {
                0 => edition.name = "统编版道德与法治".into(),
                1 => edition.grade = Some(7),
                2 => edition.band = Some("小学".into()),
                3 => edition.reference = None,
                _ => edition.diagnostic_questions.truncate(1),
            }
            graph.topics.get_mut(id).unwrap().editions[0] = edition;
            assert!(!valid(&graph, &row), "invalid edition case {case}");
        }
    }

    #[test]
    fn politics_checks_current_source_and_grade_evidence() {
        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-senior-politics-2025";
        let topic = "politics.deductive-validity-truth";
        let questions: Vec<_> = graph
            .questions
            .values()
            .filter(|q| q.topic == topic && !q.preview)
            .collect();
        let basic = questions.iter().find(|q| !q.transfer).unwrap().id.clone();
        let transfer = questions.iter().find(|q| q.transfer).unwrap().id.clone();
        let mut row = serde_json::json!({source:[{
            "section":"取证范围", "outcome":"区分事实与材料所支持的结论。", "topics":[topic],
            "questions":[basic,transfer], "reference":"https://example.org/standard.pdf#page=5", "printed_pages":[2],
            "stage":3,"evidence_sources":[graph.topics[topic].source]
        }]});
        assert_eq!(
            check_subject(&graph, "思想政治", &row.to_string()).unwrap(),
            1
        );
        row[source][0]["questions"] = serde_json::json!([basic]);
        assert!(check_subject(&graph, "思想政治", &row.to_string()).is_err());
        row[source][0]["questions"] = serde_json::json!([basic, transfer]);
        graph.topics.get_mut(topic).unwrap().grade = 8;
        assert!(check_subject(&graph, "思想政治", &row.to_string()).is_err());
    }
}
