//! A textbook reference may point to a contents page shared by several topics.
//! Resolve those entries by registration, keeping the original image as a check.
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
