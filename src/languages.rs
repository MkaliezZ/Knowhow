use crate::catalog::Catalog;
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

pub const GUIDANCE: &str = include_str!("../content/practice/japanese-russian.json");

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
    source_section: String,
    printed_pages: [u16; 2],
    activity: String,
    evidence: String,
    #[serde(default)]
    listening_scripts: BTreeMap<String, String>,
}

pub fn check(graph: &Catalog) -> Result<(usize, usize)> {
    let mut guide: BTreeMap<String, Language> = serde_json::from_str(GUIDANCE)?;
    let with_predecessor: BTreeSet<_> = graph
        .links
        .iter()
        .map(|link| link.unlocks.as_str())
        .collect();
    let mut entries = BTreeSet::new();
    let mut listening = 0;
    for (code, subject) in [("ja", "日语"), ("ru", "俄语")] {
        let mut language = guide.remove(code).context("missing language guide")?;
        ensure!(language.subject == subject, "invalid subject for {code}");
        for (level, band, offset, grades) in [
            ("junior", "初中", 7, [7, 8, 9]),
            ("senior", "高中", 8, [10, 11, 12]),
        ] {
            let stage = language
                .stages
                .remove(level)
                .context("missing language stage")?;
            let source_id = format!("{code}-{level}");
            let source = graph
                .sources
                .get(&source_id)
                .context("missing language source")?;
            ensure!(
                stage.band == band
                    && stage.pdf_offset == offset
                    && stage.reference == source.url
                    && stage.grades.iter().map(|chunk| chunk.grade).eq(grades),
                "wrong stage or grade sequence for {source_id}"
            );
            for grade in stage.grades {
                ensure!(!grade.entries.is_empty(), "empty grade in {source_id}");
                for entry in grade.entries {
                    let id = entry.topic;
                    let topic = graph.topics.get(&id).context("unknown language topic")?;
                    let [start, end] = entry.printed_pages;
                    let limit = match (code, level) {
                        ("ja", "junior") => 140,
                        ("ru", "junior") => 104,
                        ("ja", "senior") => 106,
                        _ => 118,
                    };
                    let reference = format!(
                        "{}#page={}",
                        source.url,
                        u32::from(start) + u32::from(offset)
                    );
                    let [edition] = topic.editions.as_slice() else {
                        anyhow::bail!("expected one curriculum placement for {id}");
                    };
                    ensure!(
                        topic.subject == subject
                            && topic.grade == grade.grade
                            && topic.source == source_id
                            && topic.unit == entry.category
                            && topic.section.starts_with(&entry.source_section)
                            && !entry.source_section.trim().is_empty()
                            && (1..=limit).contains(&start)
                            && (start..=limit).contains(&end)
                            && edition.name == stage.label
                            && edition.reference.as_deref() == Some(reference.as_str())
                            && with_predecessor.contains(id.as_str())
                            && !entry.activity.trim().is_empty()
                            && !entry.evidence.trim().is_empty(),
                        "invalid curriculum, classroom, or graph evidence for {id}"
                    );
                    let question_ids = graph.questions_for(&id);
                    let [basic, transfer] = question_ids else {
                        anyhow::bail!("expected two questions for {id}");
                    };
                    ensure!(
                        question_ids == edition.diagnostic_questions.as_slice()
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
                    ensure!(entries.insert(id), "duplicate classroom task");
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
                .filter(|t| {
                    ["ja-junior", "ja-senior", "ru-junior", "ru-senior"]
                        .contains(&t.source.as_str())
                })
                .all(|t| entries.contains(&t.id)),
        "unexpected language or topic missing from classroom guide"
    );
    Ok((entries.len(), listening))
}
