use crate::catalog::{AnswerKey, Catalog};
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use unicode_normalization::UnicodeNormalization;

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

#[derive(Serialize)]
pub struct Audit {
    pub entries: usize,
    pub assessed_terms: usize,
    pub paired_terms: usize,
    pub appendix_3: Appendix,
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
        words,
        phrases: terms.len() - words,
        diagnostic_questions: questions.len(),
        terms,
    })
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
            let evidence = terms
                .get(term)
                .with_context(|| format!("附录 3 词目缺少索引 {term}"))?;
            let mut roles = BTreeSet::new();
            for id in &scope.diagnostic_questions {
                ensure!(
                    evidence
                        .iter()
                        .any(|e| e.question == *id && e.topic == topic.id && e.assesses_term),
                    "附录 3 词目 {term} 缺少同知识点的专项题证 {id}"
                );
                roles.insert(graph.questions[id].transfer);
            }
            ensure!(roles.len() == 2, "附录 3 词目 {term} 需要基础题和迁移题");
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
    use super::{Catalog, audit, audit_appendix, contains_form, valid_form};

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
