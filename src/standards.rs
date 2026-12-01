use crate::catalog::Catalog;
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

#[derive(Deserialize)]
struct Requirement {
    section: String,
    outcome: String,
    questions: Vec<String>,
    topics: Option<BTreeSet<String>>,
    evidence_sources: Option<BTreeSet<String>>,
    evidence_subjects: Option<BTreeSet<String>>,
}

pub fn check(graph: &Catalog) -> Result<usize> {
    let history = check_subject(
        graph,
        "历史",
        include_str!("../content/standards/history.json"),
    )?;
    let geography = check_subject(
        graph,
        "地理",
        include_str!("../content/standards/geography.json"),
    )?;
    let english = check_subject(
        graph,
        "英语",
        include_str!("../content/standards/english.json"),
    )?;
    let chinese = check_subject(
        graph,
        "语文",
        include_str!("../content/standards/chinese.json"),
    )?;
    let science = check_subject(
        graph,
        "科学",
        include_str!("../content/standards/science.json"),
    )?;
    let math = check_subject(
        graph,
        "数学",
        include_str!("../content/standards/math.json"),
    )?;
    let information_technology = check_subject(
        graph,
        "信息科技",
        include_str!("../content/standards/information-technology.json"),
    )?;
    let senior_information_technology = check_subject(
        graph,
        "信息科技",
        include_str!("../content/standards/information-technology-senior.json"),
    )?;
    Ok(history
        + geography
        + english
        + chinese
        + science
        + math
        + information_technology
        + senior_information_technology)
}

fn check_subject(graph: &Catalog, subject: &str, mapping: &str) -> Result<usize> {
    let standards: BTreeMap<String, Vec<Requirement>> =
        serde_json::from_str(mapping).with_context(|| format!("读取{subject}课标对照"))?;
    ensure!(!standards.is_empty(), "{subject}课标对照为空");
    let mut count = 0;
    for (source, requirements) in standards {
        ensure!(graph.sources.contains_key(&source), "未知课标来源 {source}");
        ensure!(!requirements.is_empty(), "课标 {source} 没有已登记的要求");
        let mut sections = BTreeSet::new();
        for requirement in &requirements {
            let section = requirement.section.trim();
            ensure!(
                !section.is_empty() && !requirement.outcome.trim().is_empty(),
                "课标 {source} 缺少条款或学习要求"
            );
            ensure!(sections.insert(section), "课标 {source} 条款重复 {section}");
            ensure!(
                !requirement.questions.is_empty(),
                "课标条款 {section} 缺少诊断题"
            );
            let mut seen = BTreeSet::new();
            let mut evidence_topics = BTreeSet::new();
            let mut evidence_sources = BTreeSet::new();
            let mut evidence_subjects = BTreeSet::new();
            let mut has_basic = false;
            let mut has_transfer = false;
            for id in &requirement.questions {
                ensure!(seen.insert(id), "课标条款 {section} 重复引用题目 {id}");
                let question = graph
                    .questions
                    .get(id)
                    .with_context(|| format!("课标条款 {section} 的题目不存在 {id}"))?;
                ensure!(!question.preview, "课标条款 {section} 引用了例题 {id}");
                has_basic |= !question.transfer;
                has_transfer |= question.transfer;
                let topic = &graph.topics[&question.topic];
                if source == "moe-senior-information-technology-2025" {
                    ensure!(
                        topic.band == "高中" && (10..=12).contains(&topic.grade),
                        "高中信息科技条款 {section} 的题目 {id} 需要高中题证"
                    );
                }
                evidence_topics.insert(topic.id.as_str());
                evidence_sources.insert(topic.source.as_str());
                evidence_subjects.insert(topic.subject.as_str());
            }
            if matches!(
                (subject, source.as_str()),
                ("数学", "moe-math-2022")
                    | (
                        "信息科技",
                        "moe-information-technology-2025"
                            | "moe-senior-information-technology-2025"
                    )
            ) {
                ensure!(
                    has_basic && has_transfer,
                    "课标条款 {section} 需要基础题和迁移题"
                );
                ensure!(
                    requirement.topics.is_some(),
                    "课标条款 {section} 缺少知识点清单"
                );
                ensure!(
                    evidence_subjects == BTreeSet::from([subject])
                        && evidence_sources == BTreeSet::from([source.as_str()]),
                    "课标条款 {section} 需要本版{subject}课标的诊断题"
                );
            }
            let expected_subjects = requirement.evidence_subjects.as_ref().map_or_else(
                || BTreeSet::from([subject]),
                |subjects| subjects.iter().map(String::as_str).collect(),
            );
            ensure!(
                evidence_subjects == expected_subjects,
                "课标条款 {section} 的题目学科不符"
            );
            let expected_sources = requirement.evidence_sources.as_ref().map_or_else(
                || BTreeSet::from([source.as_str()]),
                |sources| sources.iter().map(String::as_str).collect(),
            );
            ensure!(
                evidence_sources == expected_sources,
                "课标条款 {section} 的题目来源不符"
            );
            ensure!(
                requirement
                    .topics
                    .as_ref()
                    .is_none_or(|topics| { topics.iter().map(String::as_str).eq(evidence_topics) }),
                "课标条款 {section} 的知识点与诊断题不符"
            );
            count += 1;
        }
    }
    Ok(count)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn second_stage_math_retains_the_numbered_requirements_and_named_activities() {
        let mapping: BTreeMap<String, Vec<Requirement>> =
            serde_json::from_str(include_str!("../content/standards/math.json")).unwrap();
        let actual: BTreeSet<_> = mapping["moe-math-2022"]
            .iter()
            .filter_map(|row| row.section.strip_prefix("第二学段 · "))
            .filter(|section| section.contains(" · 内容要求 ") || section.contains(" · 主题活动 "))
            .collect();
        let mut expected = BTreeSet::new();
        for (strand, section, pages) in [
            (
                "数与代数",
                "1. 数与运算",
                &["20–21", "21", "21", "21", "21"][..],
            ),
            ("数与代数", "2. 数量关系", &["21"; 5][..]),
            (
                "图形与几何",
                "1. 图形的认识与测量",
                &["29", "29", "29", "29", "29", "30", "30"][..],
            ),
            ("图形与几何", "2. 图形的位置与运动", &["30"; 2][..]),
            ("统计与概率", "1. 数据的收集、整理与表达", &["38"; 6][..]),
        ] {
            for (i, page) in pages.iter().enumerate() {
                expected.insert(format!(
                    "{strand} · 内容要求 {section}（{}） · 印刷第{page}页",
                    i + 1
                ));
            }
        }
        for (i, (title, page)) in [
            ("年、月、日的秘密", 46),
            ("曹冲称象的故事", 47),
            ("寻找“宝藏”", 47),
            ("度量衡的故事", 47),
        ]
        .iter()
        .enumerate()
        {
            expected.insert(format!(
                "综合与实践 · 主题活动 {} {title} · 印刷第{page}页",
                i + 1
            ));
        }
        assert_eq!(actual, expected.iter().map(String::as_str).collect());
    }

    #[test]
    fn revised_information_technology_index_retains_every_numbered_requirement() {
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(include_str!(
            "../content/standards/information-technology.json"
        ))
        .unwrap();
        let rows = &mapping["moe-information-technology-2025"];
        let actual: BTreeSet<_> = rows
            .iter()
            .map(|row| row.section.rsplit_once(" · 印刷第").unwrap().0.to_owned())
            .collect();
        let stages = ["第一学段", "第二学段", "第三学段", "第四学段"];
        let mut expected = BTreeSet::new();
        for (index, strand) in ["信息意识", "计算思维", "数字化学习与创新", "信息社会责任"]
            .iter()
            .enumerate()
        {
            expected.insert(format!("课程总目标 · （{}）{strand}", index + 1));
        }
        for (stage, module, count) in [
            (0, "信息交流与分享", 6),
            (0, "信息隐私与安全", 6),
            (1, "在线学习与生活", 8),
            (1, "数据与编码", 7),
            (2, "身边的算法", 5),
            (2, "过程与控制", 6),
            (3, "互联网应用与创新", 7),
            (3, "物联网实践与探索", 6),
            (3, "人工智能与智慧社会", 6),
        ] {
            let stage = stages[stage];
            for item in 1..=count {
                expected.insert(format!("{stage} · {module} · 内容要求（{item}）"));
            }
            expected.insert(format!("{stage} · {module} · 学业要求"));
        }
        // The four goal tables and the four appendix tables number the strands independently.
        for (strand, table, goals, characteristics) in [
            ("信息意识", 9, [3, 3, 3, 3], [4, 3, 4, 4]),
            ("计算思维", 10, [3, 3, 3, 4], [3, 3, 3, 2]),
            ("数字化学习与创新", 11, [3, 3, 3, 3], [2, 3, 3, 4]),
            ("信息社会责任", 12, [3, 3, 2, 3], [3, 3, 3, 5]),
        ] {
            for (index, stage) in stages.iter().enumerate() {
                for item in 1..=goals[index] {
                    expected.insert(format!("{stage} · 学段目标 · {strand}（{item}）"));
                }
                for item in 1..=characteristics[index] {
                    expected.insert(format!(
                        "{stage} · 核心素养学段特征 · 附录1表{table} {strand}（{item}）"
                    ));
                }
            }
        }
        for stage in stages {
            expected.insert(format!("{stage} · 学业质量描述 · 表5"));
        }
        assert_eq!(actual, expected);
        assert_eq!(rows.len(), actual.len());
    }

    #[test]
    fn senior_information_technology_covers_the_revised_standard() {
        let mapping: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(include_str!(
            "../content/standards/information-technology-senior.json"
        ))
        .unwrap();
        let rows = &mapping["moe-senior-information-technology-2025"];
        let actual: BTreeSet<_> = rows
            .iter()
            .map(|row| row.section.rsplit_once(" · 印刷第").unwrap().0.to_owned())
            .collect();
        let mut expected = BTreeSet::new();
        for (kind, number, unit, count) in [
            ("必修", 1, "数据与计算", 7),
            ("必修", 2, "信息系统与社会", 8),
            ("选择性必修", 1, "数据与数据结构", 7),
            ("选择性必修", 2, "网络基础", 8),
            ("选择性必修", 3, "数据管理与分析", 8),
            ("选择性必修", 4, "人工智能初步", 7),
            ("选择性必修", 5, "三维设计与创意", 7),
            ("选择性必修", 6, "开源硬件项目设计", 8),
            ("选修", 1, "算法初步", 7),
            ("选修", 2, "移动应用设计", 8),
        ] {
            let module = format!("{kind}模块 {number} {unit}");
            expected.insert(format!("{module} · 学业要求"));
            for item in 1..=count {
                expected.insert(format!("{module} · 内容要求 {number}.{item}"));
            }
        }
        for (index, strand) in ["信息意识", "计算思维", "数字化协同创新", "信息社会责任"]
            .iter()
            .enumerate()
        {
            expected.insert(format!("课程目标 · 目标要求 {} {strand}", index + 1));
        }
        for level in 1..=3 {
            for item in 1..=4 {
                expected.insert(format!("学业质量 · 水平 {level} · 表2 {level}-{item}"));
            }
        }
        for (strand, counts) in [
            ("信息意识", [5, 4, 4]),
            ("计算思维", [3, 4, 3]),
            ("数字化学习与创新", [4, 3, 3]),
            ("信息社会责任", [4, 3, 3]),
        ] {
            for (index, count) in counts.into_iter().enumerate() {
                for item in 1..=count {
                    expected.insert(format!("附录 · {strand} · 水平 {}（{item}）", index + 1));
                }
            }
        }
        assert_eq!(actual, expected);
        assert_eq!(rows.len(), actual.len());
    }

    #[test]
    fn compulsory_math_requires_both_kinds_of_evidence_and_explicit_topics() {
        use serde_json::json;

        let mut graph = Catalog::embedded().unwrap();
        let source = "moe-math-2022";
        let topic = "math.place-value";
        let basic = "math.place-value.q1";
        let transfer = "math.place-value.q2";
        let mut mapping = json!({
            source: [{
                "section": "第一学段 · 数位",
                "outcome": "能按数位解释数字表示的量。",
                "topics": [topic],
                "questions": [basic, transfer]
            }]
        });
        assert_eq!(
            check_subject(&graph, "数学", &mapping.to_string()).unwrap(),
            1
        );
        for single in [basic, transfer] {
            mapping[source][0]["questions"] = json!([single]);
            assert!(
                check_subject(&graph, "数学", &mapping.to_string())
                    .unwrap_err()
                    .to_string()
                    .contains("基础题和迁移题")
            );
        }
        mapping[source][0]["questions"] = json!([basic, transfer]);
        mapping[source][0].as_object_mut().unwrap().remove("topics");
        assert!(
            check_subject(&graph, "数学", &mapping.to_string())
                .unwrap_err()
                .to_string()
                .contains("知识点清单")
        );
        mapping[source][0]["topics"] = json!([topic]);
        graph.topics.get_mut(topic).unwrap().source = "moe-math-2025".into();
        mapping[source][0]["evidence_sources"] = json!(["moe-math-2025"]);
        assert!(
            check_subject(&graph, "数学", &mapping.to_string())
                .unwrap_err()
                .to_string()
                .contains("本版数学课标")
        );
    }

    #[test]
    fn reused_evidence_requires_an_exact_subject_declaration() {
        let graph = Catalog::embedded().unwrap();
        let mut mapping = serde_json::json!({
            "moe-science-2025": [{
                "section": "第四学段 · 电路",
                "outcome": "按同一回路核对电流。",
                "evidence_sources": ["moe-physics-2025"],
                "questions": ["physics.circuit-series-current.q1"]
            }]
        });
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
        let row = &mut mapping["moe-science-2025"][0];
        row["evidence_subjects"] = serde_json::json!(["物理", "科学"]);
        assert!(check_subject(&graph, "科学", &mapping.to_string()).is_err());
        mapping["moe-science-2025"][0]["evidence_subjects"] = serde_json::json!(["物理"]);
        assert_eq!(
            check_subject(&graph, "科学", &mapping.to_string()).unwrap(),
            1
        );
    }
}
