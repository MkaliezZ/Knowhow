use crate::catalog::{AnswerKey, Catalog, Edition, Topic};
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use unicode_normalization::UnicodeNormalization;

pub(crate) const SENIOR_EDITION: &str = "普通高中英语课程标准（2017年版2025年修订）";
pub(crate) const SENIOR_REQUIRED_VOCABULARY: &str = "附录2 · 必修词汇";
pub(crate) const SENIOR_SELECTIVE_VOCABULARY: &str = "附录2 · 选择性必修词汇";

#[derive(Deserialize)]
struct Reference {
    question: String,
    form: Option<String>,
    #[serde(default)]
    assesses_term: bool,
}

#[derive(Serialize)]
struct Evidence {
    question: String,
    topic: String,
    grade: u8,
    form: String,
    #[serde(skip_serializing_if = "std::ops::Not::not")]
    assesses_term: bool,
}

#[derive(Serialize)]
pub struct AppendixLevel {
    pub expected: usize,
    pub with_pair: usize,
    by_printed_page: BTreeMap<u16, usize>,
}

#[derive(Serialize)]
pub struct Appendix {
    pub primary: AppendixLevel,
    pub junior_new: AppendixLevel,
}

#[derive(Deserialize)]
struct SeniorInventory {
    pdf: String,
    required: BTreeMap<String, u16>,
    selective_required: BTreeMap<String, u16>,
}

#[derive(Serialize)]
pub struct SeniorAppendix {
    pub required: AppendixLevel,
    pub selective_required: AppendixLevel,
}

#[derive(Serialize)]
pub struct Audit {
    pub entries: usize,
    pub assessed_terms: usize,
    pub paired_terms: usize,
    pub appendix_3: Appendix,
    pub senior_appendix_2: SeniorAppendix,
    words: usize,
    phrases: usize,
    diagnostic_questions: usize,
    terms: BTreeMap<String, Vec<Evidence>>,
}

pub fn audit(graph: &Catalog) -> Result<Audit> {
    let source = include_str!("../content/standards/english-vocabulary.json");
    let references: BTreeMap<String, Vec<Reference>> =
        serde_json::from_str(source).context("读取英语词汇诊断对照")?;
    let mut terms = BTreeMap::new();
    let mut questions = BTreeSet::new();
    let mut words = 0;
    let mut assessed_terms = 0;
    let mut paired_terms = 0;
    for (term, references) in references {
        ensure!(
            valid_form(&term) && !references.is_empty(),
            "英语词项或题目定位无效 {term}"
        );
        words += usize::from(!term.contains(' '));
        let mut seen = BTreeSet::new();
        let mut evidence = Vec::new();
        let mut basic_topics = BTreeSet::new();
        let mut transfer_topics = BTreeSet::new();
        for reference in references {
            let question = graph
                .questions
                .get(&reference.question)
                .with_context(|| format!("词项 {term} 引用的题目不存在 {}", reference.question))?;
            let topic = &graph.topics[&question.topic];
            let form = reference.form.as_deref().unwrap_or(&term);
            ensure!(
                topic.subject == "英语" && !question.preview && seen.insert(&question.id),
                "词项 {term} 的诊断题须属于英语且不能重复或为示例 {}",
                question.id
            );
            let in_answer = match &question.key {
                AnswerKey::Choice { options, correct } => contains_form(&options[*correct], form),
                AnswerKey::Text { accepted, .. } => accepted.iter().all(|v| contains_form(v, form)),
                AnswerKey::Number { .. } => false,
            };
            ensure!(
                valid_form(form) && (contains_form(&question.prompt, form) || in_answer),
                "英语词形 {form} 须能在诊断题题干或正确答案中核对 {}",
                question.id
            );
            questions.insert(question.id.as_str());
            if reference.assesses_term {
                if question.transfer {
                    transfer_topics.insert(topic.id.as_str());
                } else {
                    basic_topics.insert(topic.id.as_str());
                }
            }
            evidence.push(Evidence {
                question: question.id.clone(),
                topic: topic.id.clone(),
                grade: topic.grade,
                form: form.to_owned(),
                assesses_term: reference.assesses_term,
            });
        }
        assessed_terms += usize::from(!basic_topics.is_empty() || !transfer_topics.is_empty());
        paired_terms += usize::from(!basic_topics.is_disjoint(&transfer_topics));
        terms.insert(term, evidence);
    }
    Ok(Audit {
        entries: terms.len(),
        assessed_terms,
        paired_terms,
        appendix_3: audit_appendix(graph, &terms)?,
        senior_appendix_2: audit_senior_appendix(graph, &terms)?,
        words,
        phrases: terms.len() - words,
        diagnostic_questions: questions.len(),
        terms,
    })
}

fn audit_senior_appendix(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<SeniorAppendix> {
    let inventory: SeniorInventory = serde_json::from_str(include_str!(
        "../content/standards/english-senior-vocabulary.json"
    ))
    .context("读取高中英语附录 2 原页索引")?;
    ensure!(
        inventory.required.len() == 502 && inventory.selective_required.len() == 997,
        "高中英语附录 2 词项数须与表内标记一致"
    );
    ensure!(
        inventory
            .required
            .keys()
            .all(|term| !inventory.selective_required.contains_key(term)),
        "高中英语附录 2 同一词目重复列入不同课程"
    );
    ensure!(
        inventory
            .required
            .iter()
            .chain(&inventory.selective_required)
            .all(|(term, page)| valid_form(term) && (73..=129).contains(page)),
        "高中英语附录 2 词形或印刷页码无效"
    );
    let mut required = AppendixLevel {
        expected: inventory.required.len(),
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut selective_required = AppendixLevel {
        expected: inventory.selective_required.len(),
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut seen = BTreeSet::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != SENIOR_EDITION {
                continue;
            }
            let (expected, coverage) = match scope.volume.as_str() {
                SENIOR_REQUIRED_VOCABULARY => (&inventory.required, &mut required),
                SENIOR_SELECTIVE_VOCABULARY => {
                    (&inventory.selective_required, &mut selective_required)
                }
                _ => continue,
            };
            let term = scope
                .chapter
                .as_deref()
                .context("高中英语附录 2 定位缺少词目")?;
            ensure!(seen.insert(term), "高中英语附录 2 词目重复 {term}");
            let &page = expected
                .get(term)
                .with_context(|| format!("高中英语附录 2 课程类别不符 {term}"))?;
            ensure!(
                scope.grade_range == Some([10, 12]) && topic.band == "高中",
                "高中英语附录 2 词目年级不符 {term}"
            );
            let reference = format!("{}#page={}", inventory.pdf, page + 3);
            ensure!(
                scope.reference.as_deref() == Some(&reference),
                "高中英语附录 2 原页不符 {term}"
            );
            audit_scope_pair(graph, terms, term, topic, scope)?;
            coverage.with_pair += 1;
            *coverage.by_printed_page.entry(page).or_default() += 1;
        }
    }
    Ok(SeniorAppendix {
        required,
        selective_required,
    })
}

fn audit_scope_pair(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    term: &str,
    topic: &Topic,
    scope: &Edition,
) -> Result<()> {
    let evidence = terms
        .get(term)
        .with_context(|| format!("课标词目缺少索引 {term}"))?;
    let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
        anyhow::bail!("课标词目 {term} 需要一道基础题和一道迁移题");
    };
    for (id, is_transfer) in [(basic, false), (transfer, true)] {
        ensure!(
            evidence
                .iter()
                .any(|e| e.question == *id && e.topic == topic.id && e.assesses_term),
            "课标词目 {term} 缺少同知识点的专项题证 {id}"
        );
        ensure!(
            graph.questions[id].transfer == is_transfer,
            "课标词目 {term} 的专项题型不符 {id}"
        );
    }
    Ok(())
}

fn audit_appendix(graph: &Catalog, terms: &BTreeMap<String, Vec<Evidence>>) -> Result<Appendix> {
    let mut primary = AppendixLevel {
        expected: 505,
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut junior_new = AppendixLevel {
        expected: 1095,
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut seen = BTreeSet::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != "义务教育英语课程标准（2025年修订）" {
                continue;
            }
            let (level, grades, band, pages) = match scope.volume.as_str() {
                "附录3 · 二级词汇" => (&mut primary, [5, 6], "小学", 88..=97),
                "附录3 · 三级词汇" => (&mut junior_new, [7, 9], "初中", 98..=128),
                _ => continue,
            };
            let term = scope
                .chapter
                .as_deref()
                .context("附录 3 词汇定位缺少词目")?;
            ensure!(seen.insert(term), "附录 3 词目重复 {term}");
            ensure!(
                scope.grade_range == Some(grades) && topic.band == band,
                "附录 3 词目年级不符 {term}"
            );
            let printed_page = scope
                .reference
                .as_deref()
                .and_then(|reference| reference.rsplit_once("#page="))
                .and_then(|(_, page)| page.parse::<u16>().ok())
                .and_then(|pdf_page| pdf_page.checked_sub(3))
                .filter(|page| pages.contains(page))
                .with_context(|| format!("附录 3 词目页码不符 {term}"))?;
            audit_scope_pair(graph, terms, term, topic, scope)?;
            level.with_pair += 1;
            *level.by_printed_page.entry(printed_page).or_default() += 1;
        }
    }
    ensure!(
        primary.with_pair <= primary.expected && junior_new.with_pair <= junior_new.expected,
        "附录 3 词目数超过原书"
    );
    Ok(Appendix {
        primary,
        junior_new,
    })
}

fn is_latin_letter(letter: char) -> bool {
    letter.is_ascii_alphabetic()
        || (matches!(letter, '\u{00c0}'..='\u{024f}' | '\u{1e00}'..='\u{1eff}')
            && letter.is_alphabetic())
}

fn valid_form(form: &str) -> bool {
    let form: String = form.nfc().collect();
    form.split(' ').all(|word| {
        word.chars().any(is_latin_letter)
            && word.chars().all(|letter| {
                is_latin_letter(letter) || matches!(letter, '\'' | '’' | '-' | '.' | '/')
            })
    })
}

fn contains_form(text: &str, form: &str) -> bool {
    fn normalized(text: &str) -> String {
        text.nfc()
            .flat_map(char::to_lowercase)
            .map(|letter| if letter == '’' { '\'' } else { letter })
            .collect()
    }
    fn tokens(text: &str) -> impl Iterator<Item = &str> {
        text.split(|c: char| !is_latin_letter(c) && !matches!(c, '\'' | '-'))
            .map(|token| token.trim_matches(['\'', '-']))
            .filter(|token| token.chars().any(is_latin_letter))
    }
    let form = normalized(form);
    let text = normalized(text);
    let needle: Vec<_> = tokens(&form).collect();
    let haystack: Vec<_> = tokens(&text).collect();
    !needle.is_empty()
        && haystack
            .windows(needle.len())
            .any(|window| window == needle)
}

#[cfg(test)]
mod tests {
    use super::{Catalog, audit, audit_appendix, audit_senior_appendix, contains_form, valid_form};

    #[test]
    fn vocabulary_evidence_matches_complete_words_and_phrases() {
        assert!(contains_form("通知写 ‘Sold out’.", "sold out"));
        assert!(contains_form("Meet at NINE o’clock.", "o'clock"));
        assert!(contains_form("She brought two books.", "books"));
        assert!(!contains_form("This is a textbook.", "book"));
        assert!(!contains_form("The coat was sold. Look out!", "sold out"));
        assert!(!contains_form("The step-free gate is open.", "free"));
    }

    #[test]
    fn vocabulary_evidence_preserves_accented_latin_spelling() {
        assert!(valid_form("café"));
        assert!(valid_form("cafe\u{0301}"));
        assert!(!valid_form("咖啡"));
        assert!(contains_form("找出CAFE\u{0301}的访客。", "café"));
        assert!(!contains_form("The café opens at ten.", "caf"));
        assert!(!contains_form("The cafe opens at ten.", "café"));
    }

    #[test]
    fn mentioning_a_word_does_not_count_as_its_own_assessment() {
        let graph = Catalog::embedded().unwrap();
        let mut terms = audit(&graph).unwrap().terms;
        for entry in terms.get_mut("average").unwrap() {
            entry.assesses_term = false;
        }
        assert!(audit_appendix(&graph, &terms).is_err_and(|e| e.to_string().contains("average")));
    }

    #[test]
    fn senior_word_scopes_match_the_printed_course_and_page() {
        let mut graph = Catalog::embedded().unwrap();
        let vocabulary = audit(&graph).unwrap();
        let appendix = &vocabulary.senior_appendix_2;
        for (page, count) in [
            (73, 1),
            (74, 10),
            (75, 7),
            (76, 9),
            (77, 12),
            (78, 8),
            (79, 6),
            (80, 9),
            (81, 5),
            (82, 8),
            (83, 6),
            (84, 10),
            (85, 9),
            (86, 9),
            (87, 17),
            (88, 8),
            (89, 9),
            (90, 9),
            (91, 13),
            (92, 14),
            (93, 11),
            (94, 7),
            (95, 11),
            (96, 8),
            (97, 8),
            (98, 4),
            (99, 16),
            (100, 8),
            (101, 4),
            (102, 7),
            (103, 9),
            (104, 9),
            (105, 8),
            (106, 8),
            (107, 13),
            (108, 11),
            (109, 10),
            (110, 7),
            (111, 12),
            (112, 7),
            (113, 7),
            (114, 10),
            (115, 16),
            (116, 2),
            (117, 12),
            (118, 10),
            (119, 10),
            (120, 10),
            (121, 11),
            (122, 10),
            (123, 7),
            (124, 7),
            (125, 11),
            (126, 13),
            (127, 3),
            (128, 5),
            (129, 1),
        ] {
            assert_eq!(
                appendix.required.by_printed_page.get(&page),
                Some(&count),
                "印刷第 {page} 页"
            );
        }
        assert_eq!(appendix.required.with_pair, appendix.required.expected);
        for (page, count) in [
            (73, 9),
            (74, 18),
            (75, 21),
            (76, 26),
            (77, 14),
            (78, 13),
            (79, 18),
            (80, 15),
            (81, 24),
            (82, 17),
            (83, 21),
            (84, 32),
            (85, 21),
            (86, 20),
            (87, 27),
            (88, 25),
            (89, 16),
            (90, 21),
            (91, 20),
            (92, 17),
            (93, 16),
            (94, 16),
            (95, 21),
            (96, 18),
            (97, 11),
            (98, 10),
            (99, 24),
            (100, 23),
            (101, 10),
            (102, 18),
            (103, 13),
            (104, 16),
            (105, 24),
            (106, 19),
            (107, 10),
            (108, 16),
            (109, 12),
            (110, 14),
            (111, 13),
            (112, 24),
            (113, 19),
            (114, 25),
            (115, 23),
            (116, 22),
            (117, 17),
            (118, 13),
            (119, 8),
            (120, 16),
            (121, 17),
            (122, 20),
            (123, 16),
            (124, 11),
            (125, 12),
            (126, 17),
            (127, 18),
            (128, 10),
            (129, 10),
        ] {
            assert_eq!(
                appendix.selective_required.by_printed_page.get(&page),
                Some(&count),
                "选择性必修印刷第 {page} 页"
            );
        }
        assert_eq!(
            appendix.selective_required.with_pair,
            appendix.selective_required.expected
        );
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.volume == "附录2 · 必修词汇" && scope.chapter.as_deref() == Some("china")
            })
            .unwrap();
        let original = scope.clone();
        scope.reference = original
            .reference
            .as_ref()
            .map(|url| url.replace("#page=85", "#page=84"));
        assert!(
            audit_senior_appendix(&graph, &vocabulary.terms)
                .is_err_and(|e| { e.to_string().contains("原页不符 china") })
        );
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.volume == "附录2 · 必修词汇" && scope.chapter.as_deref() == Some("china")
            })
            .unwrap();
        scope.reference = original.reference;
        scope.volume = "附录2 · 选择性必修词汇".to_owned();
        assert!(
            audit_senior_appendix(&graph, &vocabulary.terms)
                .is_err_and(|e| { e.to_string().contains("课程类别不符 china") })
        );
    }

    #[test]
    fn appendix_vocabulary_scopes_reference_their_assessment_pair() {
        let graph = Catalog::embedded().unwrap();
        let vocabulary = audit(&graph).unwrap();
        let primary = &vocabulary.appendix_3.primary;
        let junior = &vocabulary.appendix_3.junior_new;
        for (page, expected) in [
            (88, 53),
            (89, 53),
            (90, 51),
            (91, 52),
            (92, 46),
            (93, 51),
            (94, 48),
            (95, 54),
            (96, 50),
            (97, 47),
        ] {
            assert_eq!(primary.by_printed_page[&page], expected, "印刷第 {page} 页");
        }
        for (page, expected) in [
            (98, 5),
            (99, 44),
            (100, 38),
            (101, 32),
            (102, 33),
            (103, 40),
            (104, 45),
            (105, 43),
            (106, 36),
            (107, 40),
            (108, 39),
            (109, 33),
            (110, 32),
            (111, 35),
            (112, 39),
            (113, 33),
            (114, 39),
            (115, 32),
            (116, 33),
            (117, 37),
            (118, 53),
            (119, 45),
            (120, 40),
            (121, 39),
            (122, 40),
            (123, 37),
            (124, 32),
            (125, 33),
            (126, 33),
            (127, 28),
            (128, 7),
        ] {
            assert_eq!(
                junior.by_printed_page.get(&page),
                Some(&expected),
                "印刷第 {page} 页"
            );
        }
        assert_eq!(primary.with_pair, primary.expected);
        assert_eq!(junior.with_pair, junior.expected);
        assert!(vocabulary.assessed_terms >= vocabulary.paired_terms);
        assert!(vocabulary.paired_terms >= primary.with_pair + junior.with_pair);
    }
}
