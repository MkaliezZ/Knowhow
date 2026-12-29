//! Direct PDF citations can refer to a single page, an entire lesson or specific
//! non-consecutive pages. Keep them local to the exact registered task.
use crate::catalog::{Edition, Topic};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::sync::LazyLock;

#[derive(Deserialize, Serialize)]
pub(crate) struct Span {
    #[serde(skip_serializing)]
    subject: String,
    #[serde(skip_serializing)]
    previous: Edition,
    base: String,
    // Book position (None for an unnumbered handout), then one-based PDF page.
    pages: Vec<(Option<u16>, u16)>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    labels: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    book_grade: Option<u8>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    note: Option<String>,
}

pub(crate) fn lookup(topic: &Topic, index: usize) -> Option<&'static Span> {
    static BOOKS: LazyLock<BTreeMap<String, BTreeMap<usize, Span>>> = LazyLock::new(|| {
        serde_json::from_str(include_str!("../../content/textbooks/book-spans.json"))
            .expect("读取教材多页与跨册索引失败")
    });
    static READINGS: LazyLock<BTreeMap<String, BTreeMap<usize, Span>>> = LazyLock::new(|| {
        let mut index = BTreeMap::new();
        for raw in [
            include_str!("../../content/textbooks/open-readings.json"),
            include_str!("../../content/textbooks/field-readings.json"),
        ] {
            let incoming: BTreeMap<String, BTreeMap<usize, Span>> =
                serde_json::from_str(raw).expect("读取拓展读本索引失败");
            for (id, entries) in incoming {
                let group = index.entry(id).or_insert_with(BTreeMap::new);
                for (key, span) in entries {
                    assert!(group.insert(key, span).is_none(), "拓展读本重复登记");
                }
            }
        }
        index
    });
    if !matches!(
        topic.subject.as_str(),
        "科学" | "化学" | "生物" | "信息科技" | "地理"
    ) {
        return None;
    }
    let span = BOOKS
        .get(&topic.id)
        .and_then(|group| group.get(&index))
        .or_else(|| READINGS.get(&topic.id)?.get(&index))?;
    (topic.subject == span.subject && topic.editions.get(index)? == &span.previous).then_some(span)
}

pub(crate) fn readings(topic: &Topic) -> BTreeMap<usize, &'static Span> {
    (0..topic.editions.len())
        .filter_map(|index| Some((index, lookup(topic, index)?)))
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn stale_book_or_task_is_not_a_valid_span() {
        let path = include_str!("../../content/subjects/science.json");
        let bank: crate::catalog::Content = serde_json::from_str(path).unwrap();
        let mut topic = bank
            .topics
            .into_iter()
            .find(|t| !readings(t).is_empty())
            .unwrap();
        let i = *readings(&topic).keys().next().unwrap();
        let original = topic.editions[i].clone();
        topic.editions[i].reference = Some("https://example.org/another.pdf#page=1".into());
        assert!(lookup(&topic, i).is_none());
        topic.editions[i] = original.clone();
        topic.editions[i].diagnostic_questions.push("other".into());
        assert!(lookup(&topic, i).is_none());
        topic.editions[i] = original;
        topic.subject = "化学".into();
        assert!(lookup(&topic, i).is_none());
    }
}
