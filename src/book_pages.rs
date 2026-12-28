//! A textbook reference may point to a contents page shared by several topics.
//! Resolve those entries by registration, keeping the original image as a check.
use crate::catalog::Topic;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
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

fn physics_index() -> &'static BTreeMap<String, Page> {
    static PAGES: LazyLock<BTreeMap<String, Page>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/physics-pages.json"))
            .expect("读取初中物理原页索引失败")
    });
    &PAGES
}

pub(crate) fn physics_page(reference: &str) -> Option<&'static Page> {
    physics_index().get(reference)
}

pub(crate) fn physics(topic: &Topic) -> BTreeMap<usize, &'static Page> {
    topic
        .editions
        .iter()
        .enumerate()
        .filter_map(|(index, entry)| {
            if !matches!(entry.grade.unwrap_or(topic.grade), 8 | 9) {
                return None;
            }
            Some((index, physics_page(entry.reference.as_deref()?)?))
        })
        .collect()
}
