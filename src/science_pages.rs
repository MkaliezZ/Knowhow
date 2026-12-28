//! Map a verified Smart Education scan to the same page in a complete volume.
//! Neither the printed folio nor the platform's image number implies a PDF leaf.
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::sync::LazyLock;

#[derive(Deserialize, Serialize)]
pub(crate) struct SciencePage {
    pub printed: u16,
    pub pdf: u16,
    pub url: String,
}

pub(crate) fn lookup(reference: &str) -> Option<&'static SciencePage> {
    static PAGES: LazyLock<BTreeMap<String, SciencePage>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../content/textbooks/science-pages.json"))
            .expect("读取科学教材书影与 PDF 页码对照表失败")
    });
    PAGES.get(reference)
}
