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
pub struct Audit {
    pub entries: usize,
    pub assessed_terms: usize,
    pub paired_terms: usize,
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
        words,
        phrases: terms.len() - words,
        diagnostic_questions: questions.len(),
        terms,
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
    use super::{Catalog, audit, contains_form, valid_form};
    use std::collections::{BTreeMap, BTreeSet};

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
    fn appendix_vocabulary_scopes_reference_their_assessment_pair() {
        let graph = Catalog::embedded().unwrap();
        let vocabulary = audit(&graph).unwrap();
        let mut covered = BTreeSet::new();
        let mut primary_pages = BTreeMap::<u16, usize>::new();
        let mut junior_pages = BTreeMap::<u16, usize>::new();
        for topic in graph.topics.values() {
            for scope in topic.editions.iter().filter(|scope| {
                scope.name == "义务教育英语课程标准（2025年修订）"
                    && matches!(
                        scope.volume.as_str(),
                        "附录3 · 二级词汇" | "附录3 · 三级词汇"
                    )
            }) {
                let term = scope.chapter.as_ref().unwrap();
                assert!(covered.insert(term), "附录 3 词目重复 {term}");
                let mut kinds = BTreeSet::new();
                for id in &scope.diagnostic_questions {
                    assert!(vocabulary.terms[term].iter().any(|entry| {
                        entry.question == *id && entry.topic == topic.id && entry.assesses_term
                    }));
                    kinds.insert(graph.questions[id].transfer);
                }
                assert_eq!(kinds, BTreeSet::from([false, true]), "{term}");
                let (_, page) = scope
                    .reference
                    .as_deref()
                    .unwrap()
                    .rsplit_once("#page=")
                    .unwrap();
                let printed_page = page.parse::<u16>().unwrap() - 3;
                if scope.volume == "附录3 · 二级词汇" {
                    assert_eq!(scope.grade_range, Some([5, 6]), "{term}");
                    *primary_pages.entry(printed_page).or_default() += 1;
                } else {
                    assert_eq!(scope.grade_range, Some([7, 9]), "{term}");
                    *junior_pages.entry(printed_page).or_default() += 1;
                }
            }
        }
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
            assert_eq!(primary_pages[&page], expected, "印刷第 {page} 页");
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
        ] {
            assert_eq!(junior_pages.get(&page), Some(&expected), "印刷第 {page} 页");
        }
        assert_eq!(primary_pages.values().sum::<usize>(), 505);
        assert!(vocabulary.assessed_terms >= vocabulary.paired_terms);
        assert!(vocabulary.paired_terms >= covered.len());
    }
}
