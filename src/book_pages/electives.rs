//! Historical geography electives. An image number alone is never a folio.
use crate::catalog::{Edition, Topic};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::sync::LazyLock;

#[derive(Deserialize, Serialize)]
struct Scan {
    image: u16,
    url: String,
    printed: Option<u16>,
    pdf: Option<u16>,
    contents_page: Option<u16>,
}

#[derive(Deserialize, Serialize)]
pub(crate) struct Reading {
    #[serde(skip_serializing)]
    previous: Edition,
    #[serde(skip_serializing)]
    subject: String,
    book: u8,
    catalog: String,
    pages: Vec<Scan>,
}

pub(crate) fn lookup(topic: &Topic, index: usize) -> Option<&'static Reading> {
    static BOOKS: LazyLock<BTreeMap<String, BTreeMap<usize, Reading>>> = LazyLock::new(|| {
        serde_json::from_str(include_str!(
            "../../content/textbooks/geography-electives.json"
        ))
        .expect("读取旧版地理选修书影索引失败")
    });
    if !matches!(topic.subject.as_str(), "地理" | "科学") {
        return None;
    }
    let item = BOOKS.get(&topic.id)?.get(&index)?;
    (item.subject == topic.subject && &item.previous == topic.editions.get(index)?).then_some(item)
}

pub(crate) fn readings(topic: &Topic) -> BTreeMap<usize, &'static Reading> {
    topic
        .editions
        .iter()
        .enumerate()
        .filter_map(|(i, _)| Some((i, lookup(topic, i)?)))
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn cross_subject_reading_stays_with_the_registered_grade_and_pair() {
        let data: crate::catalog::Content =
            serde_json::from_str(include_str!("../../content/subjects/science.json")).unwrap();
        let mut topic = data
            .topics
            .into_iter()
            .find(|t| !readings(t).is_empty())
            .unwrap();
        let i = *readings(&topic).keys().next().unwrap();
        let source = topic.editions[i].clone();
        assert_eq!(lookup(&topic, i).unwrap().pages[0].printed, Some(59));
        assert_eq!(source.grade, Some(12));
        topic.editions[i].grade = Some(topic.grade);
        assert!(lookup(&topic, i).is_none());
        topic.editions[i] = source.clone();
        topic.editions[i].diagnostic_questions.reverse();
        assert!(lookup(&topic, i).is_none());
        topic.editions[i] = source;
        topic.subject = "地理".into();
        assert!(lookup(&topic, i).is_none());
    }
}
