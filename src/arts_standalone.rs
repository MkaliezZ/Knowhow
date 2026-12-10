use crate::catalog::{Catalog, Strength};
use anyhow::{Result, ensure};
use serde::Deserialize;
use std::collections::BTreeSet;

pub const GUIDANCE: &str = include_str!("../content/practice/arts-senior-standalone.json");
const MUSIC: [(&str, [u8; 2]); 12] = [
    ("音乐鉴赏", [14, 16]),
    ("歌唱", [16, 18]),
    ("演奏", [18, 19]),
    ("音乐编创", [19, 21]),
    ("音乐与舞蹈", [21, 22]),
    ("音乐与戏剧", [22, 24]),
    ("合唱", [24, 25]),
    ("合奏", [25, 27]),
    ("舞蹈表演", [27, 28]),
    ("戏剧表演", [28, 29]),
    ("音乐基础理论", [29, 30]),
    ("视唱练耳", [30, 31]),
];
const VISUAL: [(&str, [u8; 2]); 12] = [
    ("美术鉴赏", [11, 12]),
    ("绘画", [14, 15]),
    ("中国书画", [16, 18]),
    ("雕塑", [18, 20]),
    ("设计", [21, 22]),
    ("工艺", [23, 24]),
    ("现代媒体艺术", [25, 27]),
    ("美术史论基础", [28, 28]),
    ("速写基础", [28, 29]),
    ("素描基础", [29, 30]),
    ("色彩基础", [30, 30]),
    ("创作与设计基础", [30, 31]),
];

#[derive(Deserialize)]
struct Guide {
    modules: Vec<Module>,
}

#[derive(Deserialize)]
struct Module {
    course: String,
    module: String,
    printed_pages: [u8; 2],
    reference: String,
    entries: Vec<Entry>,
}

#[derive(Deserialize)]
struct Entry {
    topic: String,
    activity: String,
    evidence: String,
}

pub fn check(graph: &Catalog) -> Result<(usize, usize)> {
    let guide: Guide = serde_json::from_str(GUIDANCE)?;
    let music = "arts-senior-music-standard-2020";
    let visual = "arts-senior-visual-standard-2020";
    let mut expected: BTreeSet<_> = [("音乐", music, MUSIC), ("美术", visual, VISUAL)]
        .into_iter()
        .flat_map(|(course, source, modules)| {
            modules.map(|(unit, pages)| (course, unit, pages, source))
        })
        .collect();
    let total_modules = expected.len();
    let helpful: BTreeSet<_> = graph
        .links
        .iter()
        .filter(|link| link.strength == Strength::Helpful)
        .map(|link| link.unlocks.as_str())
        .collect();
    let mut entries = BTreeSet::new();
    for module in &guide.modules {
        let source = match module.course.as_str() {
            "音乐" => music,
            "美术" => visual,
            _ => anyhow::bail!("invalid course {}", module.course),
        };
        ensure!(
            expected.remove(&(
                module.course.as_str(),
                module.module.as_str(),
                module.printed_pages,
                source,
            )) && module.entries.len() == 2,
            "invalid or duplicate standalone arts module {}",
            module.module
        );
        let original = &graph.sources[source].url;
        let standard_name = format!("普通高中{}课程标准（2017年版2020年修订）", module.course);
        ensure!(
            module.reference == format!("{original}#page={}", module.printed_pages[0] + 8),
            "incorrect original page for {}",
            module.module
        );
        for entry in &module.entries {
            let id = entry.topic.as_str();
            let topic = graph
                .topics
                .get(id)
                .ok_or_else(|| anyhow::anyhow!("unknown standalone arts topic {id}"))?;
            ensure!(
                entries.insert(id)
                    && topic.source == source
                    && topic.band == "高中"
                    && helpful.contains(id)
                    && !entry.activity.trim().is_empty()
                    && !entry.evidence.trim().is_empty(),
                "missing classroom evidence, source, or link for {id}"
            );
            let mut standard_entries = topic.editions.iter().filter(|e| e.name == standard_name);
            let placement = standard_entries
                .next()
                .ok_or_else(|| anyhow::anyhow!("missing standalone arts standard for {id}"))?;
            ensure!(
                standard_entries.next().is_none()
                    && topic.unit == module.module
                    && placement.volume == module.module
                    && placement.band.as_deref() == Some("高中")
                    && placement.grade_range == Some([10, 12])
                    && placement.reference.as_deref() == Some(&module.reference)
                    && placement.diagnostic_questions
                        == [format!("{id}.basic"), format!("{id}.transfer")]
                    && placement
                        .diagnostic_questions
                        .iter()
                        .zip([false, true])
                        .all(|(question_id, transfer)| graph
                            .questions
                            .get(question_id)
                            .is_some_and(|q| q.topic == id
                                && !q.preview
                                && q.transfer == transfer)),
                "missing module placement or question pair for {id}"
            );
        }
    }
    ensure!(
        expected.is_empty(),
        "missing standalone arts modules: {expected:?}"
    );
    ensure!(
        graph
            .topics
            .values()
            .filter(|topic| topic.source == music || topic.source == visual)
            .all(|topic| entries.contains(topic.id.as_str())),
        "standalone arts topic missing from classroom guide"
    );
    Ok((total_modules, entries.len()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn textbook_practice_can_share_a_topic_but_cannot_replace_its_standard() {
        let mut graph = Catalog::embedded().unwrap();
        let id = "arts.senior-music-separate-repeated-theme-from-changing-timbre";
        let standard = "普通高中音乐课程标准（2017年版2020年修订）";
        assert!(graph.topics[id].editions.iter().any(|e| e.name != standard));
        assert_eq!(check(&graph).unwrap(), (24, 48));
        let topic = graph.topics.get_mut(id).unwrap();
        let index = topic
            .editions
            .iter()
            .position(|e| e.name == standard)
            .unwrap();
        let original = topic.editions.remove(index);
        assert!(check(&graph).is_err());
        graph
            .topics
            .get_mut(id)
            .unwrap()
            .editions
            .extend([original.clone(), original]);
        assert!(check(&graph).is_err());
        let entries = &mut graph.topics.get_mut(id).unwrap().editions;
        entries.pop();
        entries.last_mut().unwrap().diagnostic_questions.reverse();
        assert!(check(&graph).is_err());
    }
}
