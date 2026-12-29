//! A textbook reference may point to a contents page shared by several topics.
//! Resolve those entries by registration, keeping the original image as a check.
pub(crate) mod electives;
pub(crate) mod spans;
pub(crate) mod volumes;

use crate::catalog::{Content, Edition, Topic};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::sync::LazyLock;

#[derive(Deserialize, Serialize)]
pub(crate) struct Page {
    printed: u16,
    pdf: Option<u16>,
    url: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    note: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    scan: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    continuation: Option<Continuation>,
}

#[derive(Deserialize, Serialize)]
struct Continuation {
    printed: u16,
    pdf: u16,
    url: String,
}

#[derive(Deserialize)]
struct Reading {
    reference: String,
    #[serde(flatten)]
    page: Page,
}

pub(crate) fn it(topic: &Topic) -> BTreeMap<usize, &'static Page> {
    static IMAGES: LazyLock<BTreeMap<String, Page>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/it-pages.json"))
            .expect("读取信息科技原页索引失败")
    });
    static CONTENTS: LazyLock<BTreeMap<String, BTreeMap<usize, Reading>>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/it-contents.json"))
            .expect("读取信息科技目录与正文对照失败")
    });
    let contents = CONTENTS.get(&topic.id);
    topic
        .editions
        .iter()
        .enumerate()
        .filter_map(|(index, entry)| {
            let reference = entry.reference.as_ref()?;
            let page = contents
                .and_then(|book| book.get(&index))
                .filter(|r| &r.reference == reference)
                .map(|r| &r.page)
                .or_else(|| IMAGES.get(reference))?;
            Some((index, page))
        })
        .collect()
}

type Index = BTreeMap<String, Page>;

#[derive(Deserialize)]
struct Core {
    physics: Index,
    science: Index,
}

static CORE: LazyLock<Core> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../content/textbooks/core-pages.json"))
        .expect("读取共用题库原页索引失败")
});

// A page can also be cited for another topic in the subject pack. The
// supplementary notes and practice eligibility apply to the shared entries only.
static SHARED: LazyLock<BTreeMap<String, BTreeSet<String>>> = LazyLock::new(|| {
    let content: Content = serde_json::from_str(include_str!("../content/curriculum.json"))
        .expect("读取共用题库教材登记失败");
    content
        .topics
        .into_iter()
        .filter(|t| matches!(t.subject.as_str(), "物理" | "科学"))
        .map(|t| {
            let references = t.editions.into_iter().filter_map(|e| e.reference).collect();
            (t.id, references)
        })
        .collect()
});

/// Keep the book grade separate from the grade at which the topic is taught.
pub(crate) fn lookup(topic: &Topic, entry: &Edition) -> Option<&'static Page> {
    static SOCIAL: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/social-pages.json"))
            .expect("读取历史、道德与法治和思想政治原页索引失败")
    });
    static ENGINEERING: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/engineering-pages.json"))
            .expect("读取高中技术与工程原页索引失败")
    });
    static PHYSICS: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/physics-pages.json"))
            .expect("读取初中物理原页索引失败")
    });
    static SENIOR_PHYSICS: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!(
            "../content/textbooks/physics-senior-pages.json"
        ))
        .expect("读取高中物理原页索引失败")
    });
    static CHEMISTRY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/chemistry-pages.json"))
            .expect("读取初中化学原页索引失败")
    });
    static SENIOR_CHEMISTRY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!(
            "../content/textbooks/chemistry-senior-pages.json"
        ))
        .expect("读取高中化学原页索引失败")
    });
    static GEOGRAPHY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/geography-pages.json"))
            .expect("读取初中地理原页索引失败")
    });
    static SENIOR_GEOGRAPHY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!(
            "../content/textbooks/geography-senior-pages.json"
        ))
        .expect("读取高中地理原页索引失败")
    });
    static BIOLOGY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/biology-pages.json"))
            .expect("读取初中生物学原页索引失败")
    });
    static SENIOR_BIOLOGY: LazyLock<Index> = LazyLock::new(|| {
        serde_json::from_str(include_str!(
            "../content/textbooks/biology-senior-pages.json"
        ))
        .expect("读取高中生物学原页索引失败")
    });
    let reference = entry.reference.as_deref()?;
    let grade = entry.grade.unwrap_or(topic.grade);
    match (topic.subject.as_str(), grade) {
        ("历史", 6..=12) | ("道德与法治", 1..=9) | ("思想政治", 10..=12) => {
            SOCIAL.get(reference)
        }
        ("技术与工程", 10..=12) => ENGINEERING.get(reference),
        ("物理", 8 | 9) => match SHARED.get(&topic.id) {
            Some(refs) if refs.contains(reference) => CORE.physics.get(reference),
            Some(_) => None,
            None => PHYSICS.get(reference),
        },
        ("物理", 10..=12) => SENIOR_PHYSICS.get(reference),
        ("化学", 8 | 9) => CHEMISTRY.get(reference),
        ("化学", 10..=12) => SENIOR_CHEMISTRY.get(reference),
        // Includes the shared curriculum and grade 6 of the five-four system.
        ("地理", 6..=8) => GEOGRAPHY.get(reference),
        ("地理", 10..=12) => SENIOR_GEOGRAPHY.get(reference),
        ("生物", 6..=8) => BIOLOGY.get(reference),
        ("生物", 10..=12) => SENIOR_BIOLOGY.get(reference),
        ("科学", 1..=9) if SHARED.get(&topic.id)?.contains(reference) => {
            CORE.science.get(reference)
        }
        _ => None,
    }
}

pub(crate) fn readings(topic: &Topic) -> BTreeMap<usize, &'static Page> {
    topic
        .editions
        .iter()
        .enumerate()
        .filter_map(|(index, entry)| Some((index, lookup(topic, entry)?)))
        .collect()
}

// A publisher's landing page can represent several chapters. These links are
// for reading only. They must never grant an edition a practice session.
#[derive(Deserialize, Serialize)]
pub(crate) struct Passage {
    #[serde(skip_serializing)]
    previous: Edition,
    scope: String,
    #[serde(flatten)]
    page: Page,
    supplements: Vec<Page>,
}

pub(crate) fn passages(topic: &Topic) -> BTreeMap<usize, &'static Passage> {
    static BOOKS: LazyLock<BTreeMap<String, BTreeMap<usize, Passage>>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/reading-pages.json"))
            .expect("读取物理和科学只读书页失败")
    });
    let Some(book) = BOOKS.get(&topic.id) else {
        return BTreeMap::new();
    };
    book.iter()
        .filter_map(|(&i, row)| {
            let entry = topic.editions.get(i)?;
            let original = &row.previous;
            (entry.diagnostic_questions.is_empty()
                && entry.reference == original.reference
                && entry.location == original.location
                && entry.name == original.name
                && entry.volume == original.volume
                && entry.grade == original.grade)
                .then_some((i, row))
        })
        .collect()
}

// A comparison ties two independently registered sources to the same topic.
// Keep it separate from Page and Passage: one side can be unpaginated and
// the other can use a different book grade or even a folio instead of a page.
#[derive(Deserialize, Serialize)]
pub(crate) struct SourceSide {
    pub index: usize,
    url: String,
    locator: String,
    #[serde(skip_serializing)]
    previous: Edition,
}

#[derive(Deserialize, Serialize)]
struct Extra {
    label: String,
    url: String,
}

// Supplemental page and time links are read-only. They never supply the
// registration or question IDs used by the two practice sessions.
#[derive(Deserialize, Serialize)]
struct Supplement {
    title: String,
    note: String,
    links: Vec<Extra>,
}

// A lesson may have several scans even when practice starts on just one.
// Keep the whole registration as a guard, including the original question IDs.
#[derive(Deserialize, Serialize)]
pub(crate) struct LessonReading {
    #[serde(skip_serializing)]
    previous: Edition,
    #[serde(flatten)]
    reading: Supplement,
}

type Lessons = BTreeMap<String, BTreeMap<usize, LessonReading>>;
static LESSONS: LazyLock<Lessons> = LazyLock::new(|| {
    let mut all = Lessons::new();
    for data in [
        include_str!("../content/textbooks/lesson-notes.json"),
        include_str!("../content/textbooks/reading-ranges.json"),
        include_str!("../content/textbooks/companion-pages.json"),
    ] {
        let readings: Lessons = serde_json::from_str(data).expect("读取同课原页索引失败");
        for (id, group) in readings {
            let entries = all.entry(id).or_default();
            for (index, reading) in group {
                assert!(entries.insert(index, reading).is_none(), "同课原页重复登记");
            }
        }
    }
    all
});

pub(crate) fn lesson_readings(topic: &Topic) -> BTreeMap<usize, &'static LessonReading> {
    LESSONS
        .get(&topic.id)
        .into_iter()
        .flatten()
        .filter_map(|(&index, row)| {
            (topic.editions.get(index) == Some(&row.previous)).then_some((index, row))
        })
        .collect()
}

// A note describes one existing registration. Its provenance stays internal
// and cannot be used as an additional practice or page reference.
#[derive(Deserialize, Serialize)]
pub(crate) struct ReferenceNote {
    pub id: String,
    #[serde(flatten)]
    reading: Supplement,
    #[serde(skip_serializing)]
    index: usize,
    #[serde(skip_serializing)]
    previous: Edition,
}

static NOTES: LazyLock<BTreeMap<String, ReferenceNote>> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../content/textbooks/reference-notes.json"))
        .expect("读取原件查证索引失败")
});

pub(crate) fn reference_note(topic: &Topic) -> Option<&'static ReferenceNote> {
    NOTES
        .get(&topic.id)
        .filter(|row| topic.editions.get(row.index) == Some(&row.previous))
}

#[derive(Deserialize, Serialize)]
pub(crate) struct SourcePair {
    pub id: String,
    status: String,
    discussion: String,
    pub registered: SourceSide,
    pub parallel: SourceSide,
    #[serde(skip_serializing_if = "Option::is_none")]
    extra: Option<Extra>,
    #[serde(skip_serializing_if = "Option::is_none")]
    supplement: Option<Supplement>,
}

static PAIRS: LazyLock<BTreeMap<String, Vec<SourcePair>>> = LazyLock::new(|| {
    serde_json::from_str(include_str!("../content/textbooks/source-pairs.json"))
        .expect("读取原件对读索引失败")
});

pub(crate) fn source_pairs(topic: &Topic) -> &[SourcePair] {
    let Some(pairs) = PAIRS.get(&topic.id) else {
        return &[];
    };
    // Reject stale indexes, even if two editions use the same URL or questions.
    if pairs.iter().all(|p| {
        p.registered.index != p.parallel.index
            && [&p.registered, &p.parallel]
                .into_iter()
                .all(|s| topic.editions.get(s.index) == Some(&s.previous))
    }) {
        pairs
    } else {
        &[]
    }
}

pub(crate) fn check_pairs(graph: &crate::catalog::Catalog) -> anyhow::Result<()> {
    let mut codes = BTreeSet::new();
    for (id, group) in LESSONS.iter() {
        let topic = graph
            .topics
            .get(id)
            .ok_or_else(|| anyhow::anyhow!("同课原页缺知识点 {id}"))?;
        anyhow::ensure!(
            !group.is_empty() && lesson_readings(topic).len() == group.len(),
            "同课原页与教材登记不符 {id}"
        );
        for row in group.values() {
            anyhow::ensure!(
                row.previous.reference.is_some() && row.reading.valid_links(),
                "同课原页缺少说明或 HTTPS 出处 {id}"
            );
        }
    }
    for id in PAIRS.keys() {
        let topic = graph
            .topics
            .get(id)
            .ok_or_else(|| anyhow::anyhow!("原件对读缺知识点 {id}"))?;
        let pairs = source_pairs(topic);
        anyhow::ensure!(!pairs.is_empty(), "原件对读索引与登记不符 {id}");
        for pair in pairs {
            anyhow::ensure!(codes.insert(&pair.id), "重复的原件对读编号 {}", pair.id);
            if let Some(s) = &pair.supplement {
                anyhow::ensure!(
                    !s.title.is_empty()
                        && !s.note.is_empty()
                        && !s.links.is_empty()
                        && s.links.iter().all(|link| !link.label.is_empty()
                            && (link.url.starts_with("https://")
                                || link.url.starts_with("http://"))),
                    "补充资料缺少定位 {}",
                    pair.id
                );
            }
            for side in [&pair.registered, &pair.parallel] {
                let n = side.previous.diagnostic_questions.len();
                anyhow::ensure!(
                    side.previous.reference.is_some()
                        && !side.locator.is_empty()
                        && (side.url.starts_with("https://") || side.url.starts_with("http://"))
                        && (n == 2 || (n == 0 && side.index == pair.registered.index)),
                    "对读材料缺少定位或配题 {}",
                    pair.id
                );
            }
        }
    }
    for id in NOTES.keys() {
        let row = graph
            .topics
            .get(id)
            .and_then(reference_note)
            .ok_or_else(|| anyhow::anyhow!("原件查证索引与登记不符 {id}"))?;
        anyhow::ensure!(
            row.id.len() == 4
                && row.id.starts_with('V')
                && row.id[1..].bytes().all(|b| b.is_ascii_digit())
                && codes.insert(&row.id),
            "重复或无效的原件查证编号 {}",
            row.id
        );
        let reading = &row.reading;
        anyhow::ensure!(
            row.previous.reference.is_some()
                && !reading.note.trim().is_empty()
                && reading.valid_links(),
            "原件查证缺少说明或 HTTPS 出处 {}",
            row.id
        );
    }
    Ok(())
}

impl Supplement {
    fn valid_links(&self) -> bool {
        !self.title.trim().is_empty()
            && !self.links.is_empty()
            && self.links.iter().all(|link| {
                !link.label.trim().is_empty()
                    && link.url.starts_with("https://")
                    && link
                        .url
                        .parse::<axum::http::Uri>()
                        .is_ok_and(|uri| uri.host().is_some_and(|host| !host.is_empty()))
            })
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::catalog::{Catalog, Filter};

    #[test]
    fn lesson_pages_follow_only_the_registered_book_and_questions() {
        let graph = Catalog::embedded().unwrap();
        let mut counts = (0, 0, 0);
        for id in LESSONS.keys() {
            let topic = &graph.topics[id];
            let readings = lesson_readings(topic);
            assert_eq!(readings.len(), LESSONS[id].len());
            for (i, page) in readings {
                counts.0 += 1;
                counts.1 += usize::from(!page.previous.diagnostic_questions.is_empty());
                let public = serde_json::to_value(page).unwrap();
                assert!(public.get("previous").is_none());
                assert!(!page.reading.links.is_empty());
                counts.2 += usize::from(page.reading.links.len() == 1);
                let mut stale = topic.clone();
                stale.editions[i].diagnostic_questions.push("other".into());
                assert!(!lesson_readings(&stale).contains_key(&i));
                stale.editions[i] = topic.editions[i].clone();
                stale.editions[i].volume.clear();
                assert!(!lesson_readings(&stale).contains_key(&i));
            }
        }
        assert_eq!(counts, (1395, 28, 3));
    }

    #[test]
    fn reference_notes_require_the_exact_registration() {
        let graph = Catalog::embedded().unwrap();
        assert_eq!(NOTES.len(), 22);
        for (id, row) in NOTES.iter() {
            let topic = &graph.topics[id];
            let found = graph.search(&Filter {
                q: row.id.to_lowercase(),
                ..Default::default()
            });
            assert!(found.iter().any(|item| item.id == *id));
            let public = serde_json::to_value(reference_note(topic).unwrap()).unwrap();
            assert_eq!(public["id"], row.id);
            assert!(public.get("previous").is_none() && public.get("index").is_none());
            let mut stale = topic.clone();
            stale.editions[row.index].location.clear();
            assert!(reference_note(&stale).is_none());
            stale.editions.truncate(row.index);
            assert!(reference_note(&stale).is_none());
        }
    }

    #[test]
    fn paired_readings_keep_catalog_identity_and_grade() {
        let graph = Catalog::embedded().unwrap();
        check_pairs(&graph).unwrap();
        let mut codes = 0;
        let mut sides = BTreeSet::new();
        for id in PAIRS.keys() {
            let topic = &graph.topics[id];
            for pair in source_pairs(topic) {
                codes += 1;
                let results = graph.search(&Filter {
                    q: pair.id.to_lowercase(),
                    ..Default::default()
                });
                assert!(results.iter().any(|item| item.id == *id));
                for side in [&pair.registered, &pair.parallel] {
                    if !topic.editions[side.index].diagnostic_questions.is_empty() {
                        sides.insert((id, side.index));
                    }
                    let mut stale = topic.clone();
                    stale.editions[side.index].grade = Some(0);
                    assert!(source_pairs(&stale).is_empty());
                }
            }
        }
        assert_eq!((PAIRS.len(), codes, sides.len()), (70, 76, 145));
    }
}
