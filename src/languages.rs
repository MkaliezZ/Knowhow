use crate::catalog::{Catalog, Topic};
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

pub const GUIDANCE: &str = include_str!("../content/practice/japanese-russian.json");
pub const EUROPEAN_GUIDANCE: &str = include_str!("../content/practice/german-french-spanish.json");

const PRIMARY: (&str, &str, &[u8]) = ("primary", "小学", &[5, 6]);
const JUNIOR: (&str, &str, &[u8]) = ("junior", "初中", &[7, 8, 9]);
const SENIOR: (&str, &str, &[u8]) = ("senior", "高中", &[10, 11, 12]);

#[derive(Deserialize)]
struct Language {
    subject: String,
    stages: BTreeMap<String, Stage>,
}

#[derive(Deserialize)]
struct Stage {
    label: String,
    band: String,
    reference: String,
    pdf_offset: u16,
    grades: Vec<Grade>,
}

#[derive(Deserialize)]
struct Grade {
    grade: u8,
    entries: Vec<Entry>,
}

#[derive(Deserialize)]
struct Entry {
    topic: String,
    category: String,
    course_level: Option<String>,
    source_section: String,
    printed_pages: [u16; 2],
    activity: String,
    evidence: String,
    #[serde(default)]
    listening_scripts: BTreeMap<String, String>,
}

pub fn check(graph: &Catalog) -> Result<(usize, usize)> {
    check_guide(graph, GUIDANCE, &[("ja", "日语"), ("ru", "俄语")])
}

pub fn check_european(graph: &Catalog) -> Result<(usize, usize)> {
    check_guide(
        graph,
        EUROPEAN_GUIDANCE,
        &[("de", "德语"), ("fr", "法语"), ("es", "西班牙语")],
    )
}

fn course_levels(code: &str, stage: &str) -> &'static [&'static str] {
    match (code, stage) {
        ("de", "junior") => &["C1", "C2", "C3", "C4", "C5"],
        ("de", "senior") => &["G1", "G2", "G3", "G4", "G5"],
        ("fr", "junior") => &["法语起步", "法语Ⅰ", "法语Ⅱ"],
        ("fr", "senior") => &["法语Ⅲ", "法语Ⅳ", "法语Ⅴ"],
        ("es", "primary") => &["预备级"],
        ("es", "junior") => &["1级", "2级", "3级"],
        ("es", "senior") => &["4级", "5级", "6级"],
        _ => &[],
    }
}

fn source_coordinates(code: &str, stage: &str) -> (String, u16, u16) {
    match (code, stage) {
        ("ja", "junior") => ("ja-junior".into(), 7, 140),
        ("ja", _) => ("ja-senior".into(), 8, 106),
        ("ru", "junior") => ("ru-junior".into(), 7, 104),
        ("ru", _) => ("ru-senior".into(), 8, 118),
        ("de", _) => ("de-2020".into(), 8, 155),
        ("fr", _) => ("fr-2020".into(), 8, 114),
        ("es", _) => ("es-2020".into(), 9, 155),
        _ => unreachable!("language list is fixed by the embedded guides"),
    }
}

fn placement_matches(
    topic: &Topic,
    stage: &Stage,
    course_level: Option<&str>,
    reference: &str,
    questions: &[String],
) -> bool {
    let Some((canonical, additional)) = topic.editions.split_first() else {
        return false;
    };
    if canonical.name != stage.label
        || canonical.reference.as_deref() != Some(reference)
        || canonical.diagnostic_questions != questions
    {
        return false;
    }
    let Some(level) = course_level else {
        return additional.is_empty();
    };
    let primary = topic.band == "小学";
    if canonical.band.as_deref() != Some(&topic.band)
        || canonical.volume != level
        || canonical.grade != (!primary).then_some(topic.grade)
        || canonical.grade_range != primary.then_some([5, 6])
    {
        return false;
    }
    if topic.band != "初中" {
        return additional.is_empty();
    }
    let [bridge] = additional else {
        return false;
    };
    bridge.band.as_deref() == Some("高中")
        && bridge.grade.is_none()
        && bridge.grade_range == Some([10, 12])
        && bridge.volume == canonical.volume
        && bridge.chapter == canonical.chapter
        && bridge.unit == canonical.unit
        && bridge.name == canonical.name
        && bridge.location == canonical.location
        && bridge.reference == canonical.reference
        && bridge.diagnostic_questions == questions
}

fn check_guide(graph: &Catalog, input: &str, languages: &[(&str, &str)]) -> Result<(usize, usize)> {
    let mut guide: BTreeMap<String, Language> = serde_json::from_str(input)?;
    let with_predecessor: BTreeSet<_> = graph
        .links
        .iter()
        .map(|link| link.unlocks.as_str())
        .collect();
    let mut entries = BTreeSet::new();
    let mut sources = BTreeSet::new();
    let mut listening = 0;
    for &(code, subject) in languages {
        let mut language = guide.remove(code).context("missing language guide")?;
        ensure!(language.subject == subject, "invalid subject for {code}");
        let stages: &[_] = if code == "es" {
            &[PRIMARY, JUNIOR, SENIOR]
        } else {
            &[JUNIOR, SENIOR]
        };
        for &(level, band, grades) in stages {
            let stage = language
                .stages
                .remove(level)
                .context("missing language stage")?;
            let (source_id, offset, limit) = source_coordinates(code, level);
            sources.insert(source_id.clone());
            let source = graph
                .sources
                .get(&source_id)
                .context("missing language source")?;
            ensure!(
                stage.band == band
                    && stage.pdf_offset == offset
                    && stage.reference == source.url
                    && stage
                        .grades
                        .iter()
                        .map(|chunk| chunk.grade)
                        .eq(grades.iter().copied()),
                "wrong stage or grade sequence for {source_id}"
            );
            let expected_levels: BTreeSet<_> = course_levels(code, level).iter().copied().collect();
            let actual_levels: BTreeSet<_> = stage
                .grades
                .iter()
                .flat_map(|grade| {
                    grade
                        .entries
                        .iter()
                        .filter_map(|entry| entry.course_level.as_deref())
                })
                .collect();
            ensure!(
                actual_levels == expected_levels,
                "wrong course levels for {code} {level}"
            );
            for grade in &stage.grades {
                ensure!(!grade.entries.is_empty(), "empty grade in {source_id}");
                for entry in &grade.entries {
                    let id = &entry.topic;
                    let topic = graph.topics.get(id).context("unknown language topic")?;
                    let [start, end] = entry.printed_pages;
                    let reference = format!(
                        "{}#page={}",
                        source.url,
                        u32::from(start) + u32::from(offset)
                    );
                    let course = entry.course_level.as_deref();
                    ensure!(
                        topic.subject == subject
                            && topic.grade == grade.grade
                            && topic.source == source_id
                            && topic.band == band
                            && topic.unit == entry.category
                            && topic.section.starts_with(&entry.source_section)
                            && !entry.source_section.trim().is_empty()
                            && (1..=limit).contains(&start)
                            && (start..=limit).contains(&end)
                            && (expected_levels.is_empty() == course.is_none())
                            && with_predecessor.contains(id.as_str())
                            && !entry.activity.trim().is_empty()
                            && !entry.evidence.trim().is_empty(),
                        "invalid curriculum, classroom, or graph evidence for {id}"
                    );
                    let question_ids = graph.questions_for(id);
                    let [basic, transfer] = question_ids else {
                        anyhow::bail!("expected two questions for {id}");
                    };
                    ensure!(
                        placement_matches(topic, &stage, course, &reference, question_ids)
                            && !graph.questions[basic].transfer
                            && graph.questions[transfer].transfer,
                        "invalid diagnostic pair for {id}"
                    );
                    let audio_questions: BTreeSet<_> = question_ids
                        .iter()
                        .filter(|q| graph.questions[*q].audio.is_some())
                        .collect();
                    ensure!(
                        audio_questions == entry.listening_scripts.keys().collect()
                            && entry
                                .listening_scripts
                                .values()
                                .all(|text| !text.trim().is_empty()),
                        "listening clip and script mismatch for {id}"
                    );
                    listening += audio_questions.len();
                    ensure!(entries.insert(id.clone()), "duplicate classroom task");
                }
            }
        }
        ensure!(language.stages.is_empty(), "unexpected stage for {subject}");
    }
    ensure!(
        guide.is_empty()
            && graph
                .topics
                .values()
                .filter(|t| sources.contains(&t.source))
                .all(|t| entries.contains(&t.id)),
        "unexpected language or topic missing from classroom guide"
    );
    Ok((entries.len(), listening))
}
