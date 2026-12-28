//! Whole-book links for checked scans. Keep the original image and practice
//! registration intact, even when a different subject uses the same image.
use super::Page;
use crate::catalog::{Catalog, Topic};
use anyhow::{Context, Result, ensure};
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::sync::LazyLock;

#[derive(Serialize)]
pub(crate) struct VolumePage {
    printed: u16,
    pdf: u16,
    url: String,
}

type Volumes = BTreeMap<String, VolumePage>;
type Entries = BTreeMap<String, Vec<(String, u16, u16)>>;

fn parse(input: &str) -> Result<Volumes> {
    let mut volumes = Volumes::new();
    for (base, records) in serde_json::from_str::<Entries>(input)? {
        ensure!(
            (base.starts_with("https://jks-ai.bdfz.net/pdf/")
                || (base.starts_with("https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/")
                    && base.ends_with(".pdf")))
                && !base.contains(['#', '?'])
                && !records.is_empty(),
            "教材整册地址无效 {base}"
        );
        for (reference, printed, pdf) in records {
            ensure!(
                printed > 0 && pdf > 0 && reference.contains("/transcode/image/"),
                "书影页号无效 {reference}"
            );
            let page = VolumePage {
                printed,
                pdf,
                url: format!("{base}#page={pdf}"),
            };
            ensure!(volumes.insert(reference, page).is_none(), "书影重复登记");
        }
    }
    Ok(volumes)
}

static BOOKS: LazyLock<Result<Volumes>> =
    LazyLock::new(|| parse(include_str!("../../content/textbooks/volume-links.json")));

fn matched<'a>(links: &'a Volumes, reference: &str, previous: &Page) -> Option<&'a VolumePage> {
    // A contents scan or previously resolved PDF takes precedence over the supplement.
    if previous.url.is_some() || previous.pdf.is_some() {
        return None;
    }
    links
        .get(reference)
        .filter(|v| v.printed == previous.printed)
}

pub(crate) fn readings(
    topic: &Topic,
    previous: &BTreeMap<usize, &Page>,
) -> BTreeMap<usize, &'static VolumePage> {
    if !matches!(
        topic.subject.as_str(),
        "物理" | "化学" | "地理" | "生物" | "信息科技"
    ) {
        return BTreeMap::new();
    }
    let Ok(links) = BOOKS.as_ref() else {
        return BTreeMap::new();
    };
    previous
        .iter()
        .filter_map(|(&index, page)| {
            let reference = topic.editions.get(index)?.reference.as_deref()?;
            Some((index, matched(links, reference, page)?))
        })
        .collect()
}

pub(crate) fn check(graph: &Catalog) -> Result<()> {
    let links = BOOKS.as_ref().map_err(|e| anyhow::anyhow!("{e}"))?;
    let mut unused: BTreeSet<&str> = links.keys().map(String::as_str).collect();
    for topic in graph.topics.values() {
        let pages = match topic.subject.as_str() {
            "信息科技" => super::it(topic),
            "物理" | "地理" | "化学" | "生物" => super::readings(topic),
            _ => continue,
        };
        for (&index, page) in &pages {
            let Some(reference) = topic.editions[index].reference.as_deref() else {
                continue;
            };
            if page.pdf.is_none() && links.contains_key(reference) {
                matched(links, reference, page)
                    .with_context(|| format!("{} 的印刷页与整册索引不符 {reference}", topic.id))?;
                unused.remove(reference);
            }
        }
    }
    ensure!(
        unused.is_empty(),
        "整册链接缺少原始书影登记 {:?}",
        unused.first()
    );
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn exact_scan_only_and_existing_pdf_wins() {
        let raw = r#"{"https://jks-ai.bdfz.net/pdf/book":[["old/transcode/image/5.jpg",2,5]]}"#;
        let links = parse(raw).unwrap();
        let original = "old/transcode/image/5.jpg";
        let mut page: Page = serde_json::from_str(r#"{"printed":2}"#).unwrap();
        assert!(
            matched(&links, original, &page)
                .unwrap()
                .url
                .ends_with("#page=5")
        );
        assert!(matched(&links, "new/transcode/image/5.jpg", &page).is_none());
        page.printed = 3;
        assert!(matched(&links, original, &page).is_none());
        page.printed = 2;
        page.pdf = Some(7);
        assert!(matched(&links, original, &page).is_none());
        assert!(parse(&raw.replace(",2,5", ",0,5")).is_err());
        assert!(parse(&raw.replace("book", "book#page=5")).is_err());
    }
}
