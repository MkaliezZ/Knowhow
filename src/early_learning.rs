use crate::catalog::{Catalog, Topic};
use anyhow::{Result, ensure};
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};

const DEVELOPMENT: &str = "moe-early-development-2012";
const READINESS: &str = "moe-kindergarten-readiness-2021";
const ADAPTATION: &str = "moe-primary-adaptation-2021";
pub const SUBJECT: &str = "学前发展与幼小衔接";
const DOMAINS: [(&str, &str, usize); 11] = [
    ("健康", "身心状况", 3),
    ("健康", "动作发展", 3),
    ("健康", "生活习惯与生活能力", 3),
    ("语言", "倾听与表达", 3),
    ("语言", "阅读与书写准备", 3),
    ("社会", "人际交往", 4),
    ("社会", "社会适应", 3),
    ("科学", "科学探究", 3),
    ("科学", "数学认知", 3),
    ("艺术", "感受与欣赏", 2),
    ("艺术", "表现与创造", 2),
];

#[derive(Serialize)]
pub struct Guide<'a> {
    pub development: Vec<&'a Topic>,
    pub readiness: Vec<&'a Topic>,
    pub adaptation: Vec<&'a Topic>,
}

pub fn guide(graph: &Catalog) -> Guide<'_> {
    let topics = |source| {
        graph
            .topics
            .values()
            .filter(|topic| topic.source == source)
            .collect()
    };
    Guide {
        development: topics(DEVELOPMENT),
        readiness: topics(READINESS),
        adaptation: topics(ADAPTATION),
    }
}

pub fn check(graph: &Catalog) -> Result<(usize, usize)> {
    let guide = guide(graph);
    let development: Vec<_> = DOMAINS
        .into_iter()
        .flat_map(|(domain, unit, goals)| {
            (1..=goals).map(move |ordinal| format!("{domain} · {unit} · 目标{ordinal}"))
        })
        .collect();
    let transition = |suffix| {
        ["身心", "生活", "社会", "学习"]
            .into_iter()
            .flat_map(move |domain| {
                (1..=4).map(move |ordinal| format!("{domain}{suffix} · 发展目标 · 第{ordinal}项"))
            })
            .collect::<Vec<_>>()
    };
    let mut topics = 0;
    let mut observations = 0;
    let mut next_sources = BTreeMap::<_, Vec<_>>::new();
    for link in &graph.links {
        let prerequisite = &graph.topics[&link.prerequisite];
        if prerequisite.subject == SUBJECT {
            next_sources
                .entry(prerequisite.id.as_str())
                .or_default()
                .push(graph.topics[&link.unlocks].source.as_str());
        }
    }
    for (group, locations, grade, ages, next_source) in [
        (
            guide.development,
            development,
            0,
            &[Some([3, 4]), Some([4, 5]), Some([5, 6])][..],
            Some(READINESS),
        ),
        (
            guide.readiness,
            transition("准备"),
            0,
            &[Some([5, 6])][..],
            Some(ADAPTATION),
        ),
        (guide.adaptation, transition("适应"), 1, &[None][..], None),
    ] {
        let mut remaining: BTreeSet<_> = locations.into_iter().collect();
        for topic in group {
            let [placement] = topic.editions.as_slice() else {
                anyhow::bail!("expected one official reference for {}", topic.id);
            };
            ensure!(
                topic.subject == SUBJECT
                    && topic.grade == grade
                    && topic.unit == placement.volume
                    && remaining.remove(&placement.location)
                    && placement.reference.is_some()
                    && placement.chapter.is_some()
                    && graph.questions_for(&topic.id).is_empty()
                    && topic
                        .observations
                        .iter()
                        .map(|item| item.age_range)
                        .eq(ages.iter().copied())
                    && next_sources.get(topic.id.as_str()).is_some_and(|sources| {
                        sources.iter().any(|source| match next_source {
                            Some(expected) => *source == expected,
                            None => ![DEVELOPMENT, READINESS, ADAPTATION].contains(source),
                        })
                    }),
                "invalid early-learning placement, evidence, or transition for {}",
                topic.id
            );
            topics += 1;
            observations += topic.observations.len();
        }
        ensure!(
            remaining.is_empty(),
            "missing early-learning entries: {remaining:?}"
        );
    }
    Ok((topics, observations))
}
