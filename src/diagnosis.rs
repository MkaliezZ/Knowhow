use crate::catalog::{
    AnswerKey, Catalog, Edition, Figure, Filter, Link, MAX_TYPED_ANSWER_CHARS, Question,
    RETIRED_WH_INFINITIVE_TOPIC, Topic, WH_INFINITIVE_TOPIC, normalize_answer,
    normalize_short_text,
};
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet, VecDeque};
use std::hash::{DefaultHasher, Hash, Hasher};

#[derive(Debug, Eq, PartialEq, Clone, Copy, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Mastery {
    Unseen,
    Inconclusive,
    NeedsPractice,
    Demonstrated,
}

#[derive(Default, Deserialize, Serialize)]
struct Evidence {
    correct: usize,
    wrong: usize,
    transfer: bool,
}

impl Evidence {
    fn mastery(&self) -> Mastery {
        if self.correct >= 2 && self.transfer && self.wrong == 0 {
            Mastery::Demonstrated
        } else if self.wrong >= 2 && self.correct == 0 {
            Mastery::NeedsPractice
        } else {
            Mastery::Inconclusive
        }
    }
}

#[derive(Deserialize, Serialize)]
pub struct Session {
    focus: Vec<String>,
    remaining: VecDeque<String>,
    evidence: BTreeMap<String, Evidence>,
    answers: BTreeMap<String, Correction>,
    budget: usize,
    #[serde(default)]
    question_seed: Option<u64>,
    #[serde(default, skip_serializing_if = "BTreeMap::is_empty")]
    chapter_questions: BTreeMap<String, BTreeSet<String>>,
    // Unlike a chapter lock, an age limit does not disable prerequisite probes.
    #[serde(default, skip_serializing_if = "BTreeMap::is_empty")]
    grade_questions: BTreeMap<String, BTreeSet<String>>,
    #[serde(default)]
    presented_question: Option<String>,
    // Sessions saved before revisions were tracked displayed revision zero.
    #[serde(default)]
    presented_revision: usize,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Correction {
    pub question: String,
    pub correct: bool,
    pub feedback: String,
}

#[derive(Deserialize)]
pub struct Submission {
    pub question: String,
    pub answer: String,
    #[serde(default)]
    pub hint_used: bool,
}

#[derive(Serialize)]
pub struct VisibleQuestion<'a> {
    pub id: &'a str,
    pub topic: &'a str,
    pub prompt: &'a str,
    pub hint: &'a str,
    #[serde(rename = "type")]
    pub kind: &'static str,
    pub options: Option<&'a [String]>,
    pub unit: Option<&'a str>,
    pub figure: Option<&'a Figure>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub audio: Option<&'a str>,
}

impl<'a> From<&'a Question> for VisibleQuestion<'a> {
    fn from(q: &'a Question) -> Self {
        let (kind, options, unit) = match &q.key {
            AnswerKey::Choice { options, .. } => ("choice", Some(options.as_slice()), None),
            AnswerKey::Number { unit, .. } => ("number", None, Some(unit.as_str())),
            AnswerKey::Text { .. } => ("text", None, None),
        };
        Self {
            id: &q.id,
            topic: &q.topic,
            prompt: &q.prompt,
            hint: &q.hint,
            kind,
            options,
            unit,
            figure: q.figure.as_ref(),
            audio: q.audio.as_deref(),
        }
    }
}

#[derive(Serialize)]
pub struct Report {
    pub focus: Vec<String>,
    pub topics: BTreeMap<String, Mastery>,
    pub roots: Vec<String>,
    pub learning_path: Vec<String>,
    pub path_links: Vec<Link>,
    pub answered: usize,
    pub budget: usize,
}

fn grades(topic: &Topic, entry: &Edition) -> [u8; 2] {
    entry
        .grade_range
        .unwrap_or([entry.grade.unwrap_or(topic.grade); 2])
}

/// Exact selections come from the current catalog. The question IDs are a
/// consistency check for stale pages, never a client-defined question pool.
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(crate) struct PracticeSelection {
    topic: String,
    grade: u8,
    edition: String,
    volume: String,
    unit: String,
    chapter: String,
    reference: String,
    diagnostic_questions: Vec<String>,
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub(crate) struct ReadingSelection {
    topic: String,
    code: String,
    side: ReadingSide,
    index: usize,
    reference: String,
    diagnostic_questions: Vec<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "lowercase")]
enum ReadingSide {
    Registered,
    Parallel,
}

/// A section can refer to a public sample, reading platform or original exercise.
/// It must never be presented as a fixed textbook page.
#[derive(Clone, Copy, PartialEq, Eq)]
pub(crate) enum PracticeKind {
    Page,
    Section,
}

fn practice_grade_limit(topic: &Topic) -> u8 {
    match topic.subject.as_str() {
        // The tide diagram is taught in science but its registered elective is for grade 12.
        "科学"
            if topic.editions.iter().enumerate().any(|(i, e)| {
                e.grade == Some(12) && crate::book_pages::electives::lookup(topic, i).is_some()
            }) =>
        {
            12
        }
        "信息科技" | "物理" | "化学" | "地理" | "生物" | "技术与工程" | "历史" | "思想政治" => {
            12
        }
        _ => 9,
    }
}

pub(crate) fn practice_entries(
    topic: &Topic,
    kind: PracticeKind,
) -> impl Iterator<Item = (usize, &Edition)> {
    let limit = practice_grade_limit(topic);
    topic
        .editions
        .iter()
        .enumerate()
        .filter(move |(index, page)| {
            let reference = page.reference.as_deref().unwrap_or_default();
            let checked = crate::book_pages::lookup(topic, page).is_some()
                || crate::book_pages::spans::lookup(topic, *index).is_some()
                || crate::book_pages::electives::lookup(topic, *index).is_some();
            let eligible = match topic.subject.as_str() {
                "数学" | "英语" => true,
                "信息科技" => kind == PracticeKind::Page,
                "物理" | "化学" | "地理" | "生物" | "技术与工程" | "历史" | "思想政治"
                | "道德与法治" => kind == PracticeKind::Page && checked,
                "科学" => {
                    kind == PracticeKind::Page
                        && (checked
                            || page.name == "Knowhow 义教科学课标补充"
                            || crate::science_pages::lookup(reference).is_some())
                }
                _ => false,
            };
            // Two checked platform readers locate a page with a query parameter.
            // Do not treat unverified web queries as printed textbook references.
            let fixed = page.has_page_reference() || (topic.subject == "科学" && checked);
            (matches!(
                topic.subject.as_str(),
                "物理" | "化学" | "地理" | "生物" | "技术与工程" | "历史" | "思想政治"
            ) || (1..=limit).contains(&topic.grade))
                && eligible
                && grades(topic, page)[0] <= limit
                && page.unit.is_some()
                && page.chapter.is_some()
                && !page.diagnostic_questions.is_empty()
                && fixed == (kind == PracticeKind::Page)
        })
}

fn book_grade(topic: &Topic, entries: &[&Edition]) -> Option<u8> {
    let [first, _] = grades(topic, entries.first()?);
    entries
        .iter()
        .all(|e| grades(topic, e) == [first, first])
        .then_some(first)
}

// None leaves the ordinary pool (and its seeded ordering) untouched. An empty
// set means no complete age-appropriate pair is available for this topic.
fn grade_pool(
    graph: &Catalog,
    topic: &Topic,
    grade: u8,
    book: Option<&[&Edition]>,
) -> Option<BTreeSet<String>> {
    if !(1..=9).contains(&grade) || !matches!(topic.subject.as_str(), "数学" | "英语") {
        return None;
    }
    let mut later = BTreeSet::new();
    for entry in &topic.editions {
        if grades(topic, entry)[0] > grade {
            later.extend(entry.diagnostic_questions.iter().map(String::as_str));
        }
    }
    if later.is_empty() {
        return None;
    }
    // One placement at this grade or earlier is enough, even if the same
    // exercise is also cited by a later book. Unplaced exercises stay available.
    for entry in &topic.editions {
        if grades(topic, entry)[0] <= grade {
            for id in &entry.diagnostic_questions {
                later.remove(id.as_str());
            }
        }
    }
    let mut allowed = BTreeSet::new();
    let mut missing = [true; 2];
    let mut restricted = false;
    for id in graph.questions_for(&topic.id) {
        let q = &graph.questions[id];
        if q.preview || q.textbook_only {
            continue;
        }
        if later.contains(id.as_str()) {
            restricted = true;
        } else {
            missing[usize::from(q.transfer)] = false;
            allowed.insert(id.clone());
        }
    }
    if !restricted {
        return None;
    }
    if missing.contains(&true) {
        // Prefer the requested unit. A reference-only unit can draw on this
        // topic's other pages in the same edition and volume, never a different book.
        let mut candidates: Vec<_> = topic
            .editions
            .iter()
            .filter(|entry| {
                let [lo, hi] = grades(topic, entry);
                (lo..=hi).contains(&grade)
                    && !entry.diagnostic_questions.is_empty()
                    && book.is_none_or(|pages| {
                        pages
                            .iter()
                            .any(|p| p.name == entry.name && p.volume == entry.volume)
                    })
            })
            .collect();
        if let Some(pages) = book {
            if pages.iter().any(|p| !p.diagnostic_questions.is_empty()) {
                candidates = pages.to_vec();
            }
        }
        let mut found = [false; 2];
        for id in candidates.iter().flat_map(|p| &p.diagnostic_questions) {
            let q = &graph.questions[id];
            let mode = usize::from(q.transfer);
            if missing[mode] && !q.preview && q.topic == topic.id {
                allowed.insert(id.clone());
                found[mode] = true;
            }
        }
        if (0..2).any(|mode| missing[mode] && !found[mode]) {
            allowed.clear();
        }
    }
    Some(allowed)
}

impl Session {
    pub(crate) fn restore(body: &str) -> serde_json::Result<Self> {
        let mut session: Self = serde_json::from_str(body)?;
        if !body.contains(RETIRED_WH_INFINITIVE_TOPIC) {
            return Ok(session);
        }
        // Preserve question IDs and the presented revision while merging old mastery records.
        let mut seen = BTreeSet::new();
        let keep_one = |id: &mut String, seen: &mut BTreeSet<String>| {
            if id == RETIRED_WH_INFINITIVE_TOPIC {
                WH_INFINITIVE_TOPIC.clone_into(id);
            }
            seen.insert(id.clone())
        };
        session.focus.retain_mut(|id| keep_one(id, &mut seen));
        seen.clear();
        session.remaining.retain_mut(|id| keep_one(id, &mut seen));
        if let Some(evidence) = session.evidence.remove(RETIRED_WH_INFINITIVE_TOPIC) {
            let target = session
                .evidence
                .entry(WH_INFINITIVE_TOPIC.to_owned())
                .or_default();
            target.correct += evidence.correct;
            target.wrong += evidence.wrong;
            target.transfer |= evidence.transfer;
        }
        if let Some(questions) = session
            .chapter_questions
            .remove(RETIRED_WH_INFINITIVE_TOPIC)
        {
            session
                .chapter_questions
                .entry(WH_INFINITIVE_TOPIC.to_owned())
                .or_default()
                .extend(questions);
        }
        Ok(session)
    }

    pub fn start(
        graph: &Catalog,
        focus: Vec<String>,
        budget: usize,
        question_seed: Option<u64>,
    ) -> Result<Self> {
        let focus = focus
            .into_iter()
            .map(|id| Catalog::canonical_topic_id(&id).to_owned())
            .collect();
        Self::start_with_questions(
            graph,
            focus,
            budget,
            question_seed,
            BTreeMap::new(),
            BTreeMap::new(),
        )
    }

    pub(crate) fn start_at_entry(
        graph: &Catalog,
        choice: PracticeSelection,
        kind: PracticeKind,
        budget: usize,
        question_seed: Option<u64>,
    ) -> Result<Self> {
        let topic = graph
            .topics
            .get(&choice.topic)
            .context("请选择有效的知识点")?;
        ensure!(
            (1..=practice_grade_limit(topic)).contains(&choice.grade),
            "请选择该学科可用的教材年级"
        );
        let (_, page) = practice_entries(topic, kind)
            .find(|(_, page)| {
                let [first, last] = grades(topic, page);
                (first..=last).contains(&choice.grade)
                    && page.name == choice.edition
                    && page.volume == choice.volume
                    && page.unit.as_ref() == Some(&choice.unit)
                    && page.chapter.as_ref() == Some(&choice.chapter)
                    && page.reference.as_deref().unwrap_or_default() == choice.reference
                    && page.diagnostic_questions == choice.diagnostic_questions
            })
            .context(match kind {
                PracticeKind::Page => "未找到这一页的配套题组，请刷新知识点后重新选页",
                PracticeKind::Section => "未找到这一栏的配套题组，请刷新知识点后重新选栏",
            })?;
        let questions = page.diagnostic_questions.iter().cloned().collect();
        Self::start_with_questions(
            graph,
            vec![topic.id.clone()],
            budget,
            question_seed,
            BTreeMap::from([(topic.id.clone(), questions)]),
            BTreeMap::new(),
        )
    }

    // The original may be a web section or a contents page. Its questions
    // never earn page eligibility from the book displayed alongside it.
    pub(crate) fn start_at_reading(
        graph: &Catalog,
        choice: ReadingSelection,
        budget: usize,
        question_seed: Option<u64>,
    ) -> Result<Self> {
        let topic = graph
            .topics
            .get(&choice.topic)
            .context("请选择有效的知识点")?;
        let pair = crate::book_pages::source_pairs(topic)
            .iter()
            .find(|pair| pair.id == choice.code)
            .context("未找到这一组对读材料")?;
        let index = match choice.side {
            ReadingSide::Registered => pair.registered.index,
            ReadingSide::Parallel => pair.parallel.index,
        };
        let entry = &topic.editions[index];
        ensure!(
            choice.index == index
                && entry.reference.as_ref() == Some(&choice.reference)
                && entry.diagnostic_questions.len() == 2
                && entry.diagnostic_questions == choice.diagnostic_questions,
            "材料未配题或登记有变，请重新选择对读材料"
        );
        let questions = entry.diagnostic_questions.iter().cloned().collect();
        Self::start_with_questions(
            graph,
            vec![topic.id.clone()],
            budget,
            question_seed,
            BTreeMap::from([(topic.id.clone(), questions)]),
            BTreeMap::new(),
        )
    }

    pub(crate) fn start_in_scope(
        graph: &Catalog,
        scope: &Filter,
        budget: usize,
        question_seed: Option<u64>,
    ) -> Result<Self> {
        let mut focus = Vec::new();
        let mut chapter_questions = BTreeMap::new();
        let mut grade_questions = BTreeMap::new();
        let mut probes = Vec::new();
        let by_book = scope.edition.is_some() || scope.volume.is_some();
        for topic in graph.search(scope) {
            let matching: Vec<_> = topic
                .editions
                .iter()
                .filter(|entry| {
                    by_book
                        && scope.matches_edition(topic, entry)
                        && scope.unit.as_deref().is_none_or(|unit| {
                            entry.chapter.as_deref() == Some(unit)
                                || entry.unit.as_deref().unwrap_or(&topic.unit) == unit
                        })
                })
                .collect();
            if by_book {
                // A younger class may encounter this topic before its ordinary bank is suitable.
                // A book or unit selection must keep that book's exercises, even without a chapter.
                let earlier = matches!(topic.subject.as_str(), "数学" | "英语")
                    && matching.iter().all(|entry| {
                        let last = entry.grade_range.map(|range| range[1]);
                        scope.grade.or(last).or(entry.grade).unwrap_or(topic.grade) < topic.grade
                    });
                let exact = scope.unit.is_some()
                    && matching.iter().any(|entry| {
                        entry.chapter == scope.unit && !entry.diagnostic_questions.is_empty()
                    });
                if earlier || exact {
                    let ids: BTreeSet<_> = matching
                        .iter()
                        .filter(|entry| !exact || entry.chapter == scope.unit)
                        .flat_map(|entry| entry.diagnostic_questions.iter().cloned())
                        .collect();
                    if ids.is_empty() {
                        // This placement is only a reference. Do not substitute a later grade.
                        continue;
                    }
                    chapter_questions.insert(topic.id.clone(), ids);
                    focus.push(topic.id.clone());
                    continue;
                }
            }
            if let Some(grade) = scope.grade.or_else(|| book_grade(topic, &matching)) {
                if let Some(allowed) =
                    grade_pool(graph, topic, grade, by_book.then_some(&matching[..]))
                {
                    if allowed.is_empty() {
                        continue;
                    }
                    grade_questions.insert(topic.id.clone(), allowed);
                }
                if (1..=9).contains(&grade) && !topic.is_observation_only() {
                    probes.push((grade, topic.id.as_str()));
                }
            }
            focus.push(topic.id.clone());
        }
        // Unmastered topics can lead to probes outside the search results.
        // As in answer(), a chapter lock prevents any out-of-scope probes.
        if chapter_questions.is_empty() && !probes.is_empty() {
            let mut seen: BTreeSet<_> = focus.iter().map(String::as_str).collect();
            // Walk the youngest roots first when several books share a prerequisite.
            probes.sort_unstable_by_key(|&(grade, _)| std::cmp::Reverse(grade));
            while let Some((grade, id)) = probes.pop() {
                for before in graph.required(id) {
                    let topic = &graph.topics[before];
                    if !seen.insert(topic.id.as_str()) {
                        continue;
                    }
                    let pages: Vec<_> = topic
                        .editions
                        .iter()
                        .filter(|entry| by_book && scope.matches_edition(topic, entry))
                        .filter(|entry| {
                            let [lo, hi] = grades(topic, entry);
                            (lo..=hi).contains(&grade)
                        })
                        .collect();
                    if let Some(allowed) =
                        grade_pool(graph, topic, grade, by_book.then_some(&pages[..]))
                    {
                        // Empty sets prevent falling back to an unfiltered older bank.
                        let blocked = allowed.is_empty();
                        grade_questions.insert(topic.id.clone(), allowed);
                        if blocked {
                            continue;
                        }
                    }
                    probes.push((grade, topic.id.as_str()));
                }
            }
        }
        Self::start_with_questions(
            graph,
            focus,
            budget,
            question_seed,
            chapter_questions,
            grade_questions,
        )
    }

    fn start_with_questions(
        graph: &Catalog,
        focus: Vec<String>,
        budget: usize,
        question_seed: Option<u64>,
        chapter_questions: BTreeMap<String, BTreeSet<String>>,
        grade_questions: BTreeMap<String, BTreeSet<String>>,
    ) -> Result<Self> {
        ensure!(
            !focus.is_empty() && focus.iter().all(|id| graph.topics.contains_key(id)),
            "请选择有效的诊断范围"
        );
        let focus: Vec<_> = focus
            .into_iter()
            .filter(|id| !graph.topics[id].is_observation_only())
            .collect();
        ensure!(
            !focus.is_empty(),
            "该范围提供自然活动观察。请选择可作答的知识点开始诊断"
        );
        ensure!((2..=100).contains(&budget), "题量应在 2 到 100 之间");

        // Sample different units before spending a class-wide budget on the same unit.
        let mut units: BTreeMap<_, VecDeque<_>> = BTreeMap::new();
        for id in &focus {
            let node = &graph.topics[id];
            units
                .entry((&node.subject, &node.unit))
                .or_default()
                .push_back(id.clone());
        }
        let mut remaining = VecDeque::new();
        let mut active: Vec<_> = units.into_values().collect();
        while !active.is_empty() {
            for unit in &mut active {
                if let Some(id) = unit.pop_front() {
                    remaining.push_back(id);
                }
            }
            active.retain(|unit| !unit.is_empty());
        }
        let mut session = Self {
            focus,
            remaining,
            evidence: BTreeMap::new(),
            answers: BTreeMap::new(),
            budget,
            question_seed,
            chapter_questions,
            grade_questions,
            presented_question: None,
            presented_revision: 0,
        };
        session.present_next(graph);
        Ok(session)
    }

    fn question_id<'a>(&self, graph: &'a Catalog, topic: &str) -> Option<&'a str> {
        let prefer_transfer = self.evidence.contains_key(topic);
        let chapter = self
            .chapter_questions
            .get(topic)
            .or_else(|| self.grade_questions.get(topic));
        graph
            .questions_for(topic)
            .iter()
            .filter(|id| !self.answers.contains_key(*id) && !graph.questions[*id].preview)
            .filter(|id| match chapter {
                Some(questions) => questions.contains(*id),
                None => !graph.questions[*id].textbook_only,
            })
            .min_by_key(|id| {
                let rank = self.question_seed.map_or(0, |seed| {
                    let mut hasher = DefaultHasher::new();
                    (seed, id).hash(&mut hasher);
                    hasher.finish()
                });
                (graph.questions[*id].transfer != prefer_transfer, rank)
            })
            .map(String::as_str)
    }

    pub fn next<'a>(&self, graph: &'a Catalog) -> Option<&'a Question> {
        if self.answers.len() >= self.budget {
            return None;
        }
        if let Some(id) = self.presented_question.as_deref() {
            if graph.questions.contains_key(id) {
                return graph.question_at_revision(id, self.presented_revision);
            }
            return graph.questions.get(self.next_id(graph)?);
        }
        graph.question_at_revision(self.next_id(graph)?, 0)
    }

    fn next_id<'a>(&self, graph: &'a Catalog) -> Option<&'a str> {
        self.remaining
            .iter()
            .find_map(|topic| self.question_id(graph, topic))
    }

    fn present_next(&mut self, graph: &Catalog) {
        let id = if self.answers.len() < self.budget {
            self.next_id(graph)
        } else {
            None
        };
        self.presented_revision = id.map_or(0, |id| graph.current_revision(id));
        self.presented_question = id.map(str::to_owned);
    }

    pub fn answer(&mut self, graph: &Catalog, submission: &Submission) -> Result<Correction> {
        if let Some(result) = self.answers.get(&submission.question) {
            return Ok(result.clone());
        }
        let question = self.next(graph).context("当前测评已结束")?;
        ensure!(question.id == submission.question, "请提交当前展示的题目");
        let correct = grade(question, &submission.answer)?;
        let result = Correction {
            question: question.id.clone(),
            correct,
            feedback: question.feedback.clone(),
        };
        self.answers.insert(question.id.clone(), result.clone());
        let topic = &question.topic;
        let evidence = self.evidence.entry(topic.clone()).or_default();
        if !correct {
            evidence.wrong += 1;
        } else if !submission.hint_used {
            evidence.correct += 1;
            evidence.transfer |= question.transfer;
        }
        // Probe twice at most before investigating required predecessors. A hint-assisted
        // answer receives feedback but cannot establish independent mastery.
        let attempts = graph
            .questions_for(topic)
            .iter()
            .filter(|id| self.answers.contains_key(*id))
            .count();
        if attempts >= 2 || self.question_id(graph, topic).is_none() {
            self.remaining.retain(|queued| queued != topic);
            if self.mastery(topic) != Mastery::Demonstrated {
                for id in graph.required(topic) {
                    // A chapter's curated questions share its budget. Out-of-scope prerequisites
                    // remain available through the learning path in the report.
                    let in_scope = self.chapter_questions.is_empty()
                        || self.focus.iter().any(|selected| selected == id);
                    if in_scope
                        && !self.evidence.contains_key(id)
                        && self.question_id(graph, id).is_some()
                    {
                        self.remaining.retain(|queued| queued != id);
                        self.remaining.push_front(id.to_owned());
                    }
                }
            }
        }
        self.present_next(graph);
        Ok(result)
    }

    fn mastery(&self, id: &str) -> Mastery {
        self.evidence
            .get(id)
            .map_or(Mastery::Unseen, Evidence::mastery)
    }

    pub fn report(&self, graph: &Catalog) -> Report {
        let mut candidates: BTreeSet<_> = self
            .focus
            .iter()
            .chain(self.evidence.keys())
            .cloned()
            .collect();
        let mut stack: Vec<_> = self
            .evidence
            .keys()
            .filter(|id| self.mastery(id) != Mastery::Demonstrated)
            .cloned()
            .collect();
        let mut expanded = BTreeSet::new();
        while let Some(id) = stack.pop() {
            if !expanded.insert(id.clone()) {
                continue;
            }
            for before in graph.required(&id) {
                candidates.insert(before.to_owned());
                if self.mastery(before) != Mastery::Demonstrated {
                    stack.push(before.to_owned());
                }
            }
        }
        let roots = graph
            .order
            .iter()
            .filter(|id| {
                self.mastery(id) == Mastery::NeedsPractice
                    && graph
                        .required(id)
                        .all(|p| self.mastery(p) == Mastery::Demonstrated)
            })
            .cloned()
            .collect();
        let learning_path: Vec<_> = graph
            .order
            .iter()
            .filter(|id| {
                candidates.contains(*id)
                    && (self.mastery(id) == Mastery::NeedsPractice
                        || self.mastery(id) == Mastery::Inconclusive
                        || (self.mastery(id) == Mastery::Unseen && expanded.contains(*id)))
            })
            .cloned()
            .collect();
        let path_ids: BTreeSet<_> = learning_path.iter().map(String::as_str).collect();
        let path_links = learning_path
            .iter()
            .flat_map(|id| graph.prerequisites(id))
            .filter(|edge| path_ids.contains(edge.prerequisite.as_str()))
            .cloned()
            .collect();
        Report {
            focus: self.focus.clone(),
            topics: candidates
                .into_iter()
                .map(|id| {
                    let status = self.mastery(&id);
                    (id, status)
                })
                .collect(),
            roots,
            learning_path,
            path_links,
            answered: self.answers.len(),
            budget: self.budget,
        }
    }
}

fn grade(question: &Question, answer: &str) -> Result<bool> {
    let is_choice = matches!(&question.key, AnswerKey::Choice { .. });
    ensure!(
        !answer.trim().is_empty()
            && (is_choice || answer.chars().count() <= MAX_TYPED_ANSWER_CHARS),
        "请输入有效的答案"
    );
    match &question.key {
        AnswerKey::Choice { options, correct } => {
            let answer = normalize_answer(answer);
            let index = options
                .iter()
                .position(|p| normalize_answer(p) == answer)
                .context("请选择一个有效选项")?;
            Ok(index == *correct)
        }
        AnswerKey::Text {
            accepted,
            case_sensitive,
        } => {
            let candidate = normalize_short_text(answer, *case_sensitive);
            Ok(accepted
                .iter()
                .any(|form| normalize_short_text(form, *case_sensitive) == candidate))
        }
        AnswerKey::Number {
            value, tolerance, ..
        } => {
            let number: f64 = normalize_answer(answer.trim())
                .parse()
                .context("请填写数字")?;
            ensure!(number.is_finite(), "请填写有限数值");
            Ok((number - value).abs() <= *tolerance)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn restores_the_merged_infinitive_topic_without_losing_question_state() {
        let old = RETIRED_WH_INFINITIVE_TOPIC;
        let canonical = WH_INFINITIVE_TOPIC;
        let body = serde_json::json!({
            "focus": [old, canonical],
            "remaining": [old, canonical],
            "evidence": {
                (old): { "correct": 1, "wrong": 0, "transfer": true },
                (canonical): { "correct": 1, "wrong": 0, "transfer": false }
            },
            "answers": {},
            "budget": 2,
            "chapter_questions": { (old): ["question-basic", "question-transfer"] },
            "presented_question": "question-transfer",
            "presented_revision": 1
        });
        let session = Session::restore(&body.to_string()).unwrap();
        assert_eq!(session.focus, [canonical]);
        assert!(session.remaining.iter().eq([canonical]));
        assert_eq!(session.mastery(canonical), Mastery::Demonstrated);
        assert_eq!(session.chapter_questions[canonical].len(), 2);
        assert_eq!(
            session.presented_question.as_deref(),
            Some("question-transfer")
        );
        assert_eq!(session.presented_revision, 1);
    }

    #[test]
    fn short_text_accepts_spelling_variants_without_exposing_the_answer_key() {
        let graph = Catalog::embedded().unwrap();
        let question =
            &graph.questions["english.polite-invitation-decline.send-a-polite-written-decline"];
        let shown = serde_json::to_value(VisibleQuestion::from(question)).unwrap();
        assert_eq!(shown["type"], "text");
        assert!(shown["options"].is_null());
        assert!(shown["unit"].is_null());
        assert!(shown.get("accepted").is_none());
        assert!(shown.get("feedback").is_none());
        assert!(grade(question, "  CAN’T\tmake   it  ").unwrap());
        assert!(grade(question, "cannot make it").unwrap());
        assert!(!grade(question, "cant make it").unwrap());
        assert!(!grade(question, "cannot makeit").unwrap());
        assert!(!grade(question, "can make it").unwrap());
        assert!(grade(question, "").is_err());
        assert!(grade(question, &"z".repeat(MAX_TYPED_ANSWER_CHARS + 1)).is_err());
    }

    #[test]
    fn russian_dictation_accepts_case_variants_but_checks_spelling_and_stress() {
        let graph = Catalog::embedded().unwrap();
        let question =
            &graph.questions["ru.pep7a-review-dictation-restore-a-or-o-with-stress.transfer"];
        assert!(grade(question, "МОРОЗ").unwrap());
        assert!(grade(question, "Моро́з").unwrap());
        assert!(!grade(question, "мо́роз").unwrap());
        assert!(!grade(question, "мароз").unwrap());
    }

    #[test]
    fn cobalt_symbol_keeps_its_case_in_the_bilingual_element_table() {
        let graph = Catalog::embedded().unwrap();
        let topic = &graph.topics["chemistry.cross-check-element-symbol-capitalization-against-bilingual-element-names"];
        let entry = topic
            .editions
            .iter()
            .find(|entry| {
                entry.volume == "必修第一册"
                    && entry
                        .unit
                        .as_deref()
                        .is_some_and(|unit| unit.contains("中英文名称对照表"))
            })
            .unwrap();
        let question = &graph.questions[&entry.diagnostic_questions[0]];
        assert!(grade(question, "Co").unwrap());
        assert!(!grade(question, "CO").unwrap());
        assert!(!grade(question, "co").unwrap());
    }

    #[test]
    fn writing_a_date_can_require_correct_capitalization() {
        let graph = Catalog::embedded().unwrap();
        let question = &graph.questions["english.write-a-greeting-card-fit-occasion-and-reader.write-the-capitals-in-a-card-date"];
        assert!(grade(question, " See you on Friday. ").unwrap());
        assert!(!grade(question, "See you on friday.").unwrap());
        assert!(!grade(question, "see you on Friday.").unwrap());
        assert!(!grade(question, "See you on Friday").unwrap());
    }

    #[test]
    fn observation_only_topics_are_excluded_from_diagnosis() {
        let graph = Catalog::embedded().unwrap();
        let preschool = "early.listen-and-understand";
        let adaptation = "adapt.school-learning-capabilities";
        let school = "chinese.retell-short-story-event-chain";
        let focus = |ids: &[&str]| ids.iter().map(|id| id.to_string()).collect();
        assert!(Session::start(&graph, focus(&[preschool, adaptation]), 2, None).is_err());
        let session =
            Session::start(&graph, focus(&[preschool, adaptation, school]), 2, None).unwrap();
        assert_eq!(session.focus, [school]);
        assert_eq!(session.next(&graph).unwrap().topic, school);
    }

    #[test]
    fn long_printed_choice_can_be_submitted_for_feedback() {
        let graph = Catalog::embedded().unwrap();
        let mut question = graph.questions
            ["english.if-routine-versus-single-future-action.separate-a-standing-rule-and-a-friday-plan"]
            .clone();
        let correct = "A long matching answer. ".repeat(10);
        let distractor = "A long incorrect answer. ".repeat(10);
        question.key = AnswerKey::Choice {
            options: vec![correct.clone(), distractor.clone()],
            correct: 0,
        };
        assert!(grade(&question, &correct).unwrap());
        assert!(!grade(&question, &distractor).unwrap());
    }

    #[test]
    fn old_pending_choices_keep_their_original_answer_and_feedback() {
        let graph = Catalog::embedded().unwrap();
        let id = "chinese.compare-personification-metaphor.q1";
        let topic = graph.questions[id].topic.clone();
        let selected = BTreeMap::from([(topic.clone(), BTreeSet::from([id.to_owned()]))]);
        let mut fresh =
            Session::start_with_questions(&graph, vec![topic], 2, None, selected, BTreeMap::new())
                .unwrap();
        assert_eq!(fresh.next(&graph).unwrap().id, id);
        let mut saved = serde_json::to_value(&fresh).unwrap();
        saved.as_object_mut().unwrap().remove("presented_revision");
        let mut pending: Session = serde_json::from_value(saved).unwrap();

        let old_choice = Submission {
            question: id.into(),
            answer: "比喻".into(),
            hint_used: false,
        };
        assert_eq!(
            pending.next(&graph).unwrap().prompt,
            "「月亮像一艘小船」主要使用哪种写法？"
        );
        let result = pending.answer(&graph, &old_choice).unwrap();
        assert!(result.correct);
        assert_eq!(result.feedback, "把弯月比作小船，借相似形状描写它。");
        assert!(fresh.answer(&graph, &old_choice).is_err());
        assert_eq!(
            fresh.next(&graph).unwrap().prompt,
            graph.questions[id].prompt
        );
    }

    fn submit(session: &mut Session, graph: &Catalog, answer: &str, hint_used: bool) -> Correction {
        session
            .answer(
                graph,
                &Submission {
                    question: session.next(graph).unwrap().id.clone(),
                    answer: answer.into(),
                    hint_used,
                },
            )
            .unwrap()
    }

    fn submit_incorrect(session: &mut Session, graph: &Catalog) {
        let question = session.next(graph).unwrap();
        let answer = match &question.key {
            AnswerKey::Choice { options, correct } => {
                options[(correct + 1) % options.len()].clone()
            }
            AnswerKey::Text { .. } => "无关答案".into(),
            AnswerKey::Number {
                value, tolerance, ..
            } => (value + tolerance + 1.0).to_string(),
        };
        assert!(!submit(session, graph, &answer, false).correct);
    }

    #[test]
    fn page_practice_only_draws_from_the_selected_record() {
        let graph = Catalog::embedded().unwrap();
        let mut counts = BTreeMap::new();
        let mut science_standards = 0;
        for topic in graph.topics.values() {
            for (index, page) in practice_entries(topic, PracticeKind::Page) {
                if topic.subject == "科学" {
                    let reference = page.reference.as_deref().unwrap();
                    if page.name == "Knowhow 义教科学课标补充" {
                        assert!(reference.ends_with(".webp"));
                        assert!(crate::science_pages::lookup(reference).is_none());
                        science_standards += 1;
                    } else {
                        assert!(
                            crate::science_pages::lookup(reference).is_some()
                                || crate::book_pages::lookup(topic, page).is_some()
                                || crate::book_pages::spans::lookup(topic, index).is_some()
                                || crate::book_pages::electives::lookup(topic, index).is_some()
                        );
                    }
                } else {
                    assert!(matches!(
                        topic.subject.as_str(),
                        "数学"
                            | "英语"
                            | "信息科技"
                            | "物理"
                            | "化学"
                            | "地理"
                            | "生物"
                            | "技术与工程"
                            | "历史"
                            | "思想政治"
                            | "道德与法治"
                    ));
                }
                let limit = practice_grade_limit(topic);
                assert!(
                    matches!(
                        topic.subject.as_str(),
                        "物理" | "化学" | "地理" | "生物" | "技术与工程" | "历史" | "思想政治"
                    ) || topic.grade <= limit
                );
                if !page.has_page_reference() {
                    assert_eq!(topic.subject, "科学");
                    assert!(page.reference.as_deref().unwrap().contains("&page="));
                }
                let [low, high] = grades(topic, page);
                for grade in low..=high.min(limit) {
                    let choice = PracticeSelection {
                        topic: topic.id.clone(),
                        grade,
                        edition: page.name.clone(),
                        volume: page.volume.clone(),
                        unit: page.unit.clone().unwrap(),
                        chapter: page.chapter.clone().unwrap(),
                        reference: page.reference.clone().unwrap(),
                        diagnostic_questions: page.diagnostic_questions.clone(),
                    };
                    let mut session =
                        Session::start_at_entry(&graph, choice, PracticeKind::Page, 2, Some(4))
                            .unwrap();
                    assert_eq!(session.focus, [topic.id.as_str()]);
                    let ids = &session.chapter_questions[&topic.id];
                    assert_eq!(ids, &page.diagnostic_questions.iter().cloned().collect());
                    let first = session.next(&graph).unwrap();
                    assert!(!first.transfer && ids.contains(&first.id));
                    submit_incorrect(&mut session, &graph);
                    let second = session.next(&graph).unwrap();
                    assert!(second.transfer && page.diagnostic_questions.contains(&second.id));
                    *counts
                        .entry((topic.subject.as_str(), grade))
                        .or_insert(0u32) += 1;
                }
            }
        }
        for subject in ["数学", "英语"] {
            for grade in 1..=9 {
                assert!(counts[&(subject, grade)] > 0);
            }
        }
        assert_eq!(science_standards, 31);
        assert_eq!(
            (6..=12).map(|g| counts[&("历史", g)]).collect::<Vec<_>>(),
            [256, 578, 387, 229, 468, 131, 113]
        );
        assert_eq!(
            (1..=9)
                .map(|g| counts[&("道德与法治", g)])
                .collect::<Vec<_>>(),
            [25, 62, 165, 236, 68, 108, 42, 272, 157]
        );
        assert_eq!(counts[&("思想政治", 10)], 27);
        assert_eq!(counts[&("思想政治", 11)], 12);
        assert_eq!(counts[&("化学", 8)], 188);
        assert_eq!(counts[&("化学", 9)], 1204);
        assert_eq!(counts[&("化学", 10)], 315);
        assert_eq!(counts[&("化学", 11)], 775);
        assert_eq!(counts[&("化学", 12)], 412);
        assert_eq!(counts[&("技术与工程", 10)], 44);
        assert_eq!(counts[&("技术与工程", 11)], 72);
        assert_eq!(counts[&("物理", 8)], 1191);
        assert_eq!(counts[&("物理", 9)], 617);
        assert_eq!(counts[&("物理", 10)], 886);
        assert_eq!(counts[&("物理", 11)], 568);
        assert_eq!(counts[&("物理", 12)], 336);
        assert_eq!(counts[&("地理", 6)], 92);
        assert_eq!(counts[&("地理", 7)], 814);
        assert_eq!(counts[&("地理", 8)], 748);
        assert_eq!(counts[&("地理", 10)], 291);
        assert_eq!(counts[&("地理", 11)], 578);
        assert_eq!(counts[&("地理", 12)], 337);
        assert_eq!(counts[&("科学", 12)], 1);
        assert_eq!(counts[&("生物", 6)], 84);
        assert_eq!(counts[&("生物", 7)], 1048);
        assert_eq!(counts[&("生物", 8)], 681);
        assert_eq!(counts[&("生物", 10)], 321);
        assert_eq!(counts[&("生物", 11)], 603);
        assert_eq!(counts[&("生物", 12)], 24);
        assert_eq!(
            (1..=12)
                .map(|g| counts[&("信息科技", g)])
                .collect::<Vec<_>>(),
            [22, 16, 74, 68, 69, 91, 84, 76, 136, 54, 168, 15]
        );
        // 580 scans, 1,258 book entries, 31 standards, 11 shared placements and 2 data readings.
        assert_eq!(
            (1..=9).map(|g| counts[&("科学", g)]).collect::<Vec<_>>(),
            [168, 191, 357, 258, 222, 225, 146, 216, 99]
        );
        eprintln!("Grade-expanded practice records {:?}", counts);
    }

    #[test]
    fn unpaged_sections_use_their_own_pairs_and_cannot_be_requested_as_pages() {
        let graph = Catalog::embedded().unwrap();
        let mut counts = BTreeMap::new();
        let mut no_url = 0;
        for topic in graph.topics.values() {
            for (_, entry) in practice_entries(topic, PracticeKind::Section) {
                assert!(!entry.has_page_reference() && topic.grade <= 9);
                let [low, high] = grades(topic, entry);
                for grade in low..=high.min(9) {
                    let choice = || PracticeSelection {
                        topic: topic.id.clone(),
                        grade,
                        edition: entry.name.clone(),
                        volume: entry.volume.clone(),
                        unit: entry.unit.clone().unwrap(),
                        chapter: entry.chapter.clone().unwrap(),
                        reference: entry.reference.clone().unwrap_or_default(),
                        diagnostic_questions: entry.diagnostic_questions.clone(),
                    };
                    let create =
                        |input, kind| Session::start_at_entry(&graph, input, kind, 2, Some(42));
                    assert!(create(choice(), PracticeKind::Page).is_err());
                    let mut stale = choice();
                    stale.diagnostic_questions.pop();
                    assert!(create(stale, PracticeKind::Section).is_err());
                    let mut session = create(choice(), PracticeKind::Section).unwrap();
                    for transfer in [false, true] {
                        let q = session.next(&graph).unwrap();
                        assert_eq!(q.transfer, transfer);
                        assert!(entry.diagnostic_questions.contains(&q.id));
                        submit_incorrect(&mut session, &graph);
                    }
                    assert!(session.next(&graph).is_none());
                    *counts.entry(topic.subject.as_str()).or_insert(0) += 1;
                    no_url += usize::from(entry.reference.is_none());
                }
            }
        }
        assert_eq!(counts, BTreeMap::from([("数学", 2), ("英语", 131)]));
        assert_eq!(no_url, 13);
    }

    #[test]
    fn grade_scoped_ordinary_questions_exclude_only_later_placements() {
        let graph = Catalog::embedded().unwrap();
        for (key, dependent, grade, volume, suffixes) in [
            (
                "math.literal-formula-express-varying-quantity",
                "math.formula-assign-values-and-check-units",
                Some(5),
                None,
                &["q1", "q2", "q3"][..],
            ),
            (
                "math.triangle-inequality-check",
                "math.triangle-third-side-open-interval-and-whole-lengths",
                None,
                Some("八年级上册"),
                &["q1", "q2", "q3", "q4", "q5", "q6"][..],
            ),
        ] {
            let scope = Filter {
                q: graph.topics[key].title.clone(),
                grade,
                volume: volume.map(str::to_owned),
                ..Filter::default()
            };
            let expected: BTreeSet<_> = suffixes.iter().map(|s| format!("{key}.{s}")).collect();
            for seed in [1, 17, 93] {
                let mut session = Session::start_in_scope(&graph, &scope, 2, Some(seed)).unwrap();
                assert!(session.chapter_questions.is_empty());
                assert_eq!(session.grade_questions[key], expected);
                let first = session.next(&graph).unwrap();
                assert!(expected.contains(&first.id) && !first.transfer);
                submit_incorrect(&mut session, &graph);
                let saved = serde_json::to_string(&session).unwrap();
                let restored = Session::restore(&saved).unwrap();
                let second = restored.next(&graph).unwrap();
                assert!(expected.contains(&second.id) && second.transfer);
                assert_eq!(restored.grade_questions, session.grade_questions);
                assert_eq!(session.next(&graph).unwrap().id, second.id);
            }
            let narrow = Filter {
                q: graph.topics[dependent].title.clone(),
                grade,
                volume: volume.map(str::to_owned),
                ..Filter::default()
            };
            let mut session = Session::start_in_scope(&graph, &narrow, 4, Some(42)).unwrap();
            assert_eq!(session.focus, [dependent]);
            assert_eq!(session.grade_questions[key], expected);
            submit_incorrect(&mut session, &graph);
            let saved = serde_json::to_string(&session).unwrap();
            let mut resumed = Session::restore(&saved).unwrap();
            for transfer in [false, true] {
                submit_incorrect(&mut resumed, &graph);
                let probe = resumed.next(&graph).unwrap();
                assert!(expected.contains(&probe.id));
                assert_eq!(probe.transfer, transfer);
            }
            let free = Filter {
                q: scope.q,
                ..Filter::default()
            };
            let session = Session::start_in_scope(&graph, &free, 2, None).unwrap();
            assert!(session.grade_questions.is_empty());
        }
    }

    #[test]
    fn grade_fallback_uses_the_selected_book_and_unit_only() {
        let graph = Catalog::embedded().unwrap();
        for (key, grade, volume, unit, prefix) in [
            (
                "english.match-a-cultural-activity-to-its-stated-clue",
                3,
                "三年级下册",
                "Unit 4 What’s your hobby?",
                "fltrp3-lower-p049",
            ),
            (
                "math.rotate-on-grid-center-direction-quarter-turn",
                4,
                "四年级上册",
                "角的度量",
                "r687.basic",
            ),
        ] {
            let t = &graph.topics[key];
            let entry = t
                .editions
                .iter()
                .find(|e| {
                    e.volume == volume
                        && e.unit.as_deref() == Some(unit)
                        && !e.diagnostic_questions.is_empty()
                })
                .unwrap();
            let scope = Filter {
                q: t.title.clone(),
                grade: Some(grade),
                edition: Some(entry.name.clone()),
                volume: Some(volume.to_owned()),
                unit: Some(unit.to_owned()),
                ..Filter::default()
            };
            let mut session = Session::start_in_scope(&graph, &scope, 2, Some(72)).unwrap();
            assert!(session.chapter_questions.is_empty());
            let expected: BTreeSet<_> = entry.diagnostic_questions.iter().cloned().collect();
            assert_eq!(session.grade_questions[key], expected);
            assert!(session.next(&graph).unwrap().id.contains(prefix));
            assert!(!session.next(&graph).unwrap().transfer);
            submit_incorrect(&mut session, &graph);
            assert!(session.next(&graph).unwrap().transfer);
            assert!(expected.contains(&session.next(&graph).unwrap().id));
        }
    }

    #[test]
    fn selected_letter_and_phonics_chapters_keep_their_own_questions_across_resume() {
        let graph = Catalog::embedded().unwrap();
        let shared_topic = "english.match-spoken-letter-names-to-written-symbols";
        for (volume, chapter, topic, expected) in [
            (
                "三年级上册",
                "Unit 1 · A · Letters and sounds · 字母名",
                shared_topic,
                "pep3-upper-letters-unit-1",
            ),
            (
                "三年级上册",
                "Unit 6 · A · Letters and sounds · 字母名",
                shared_topic,
                "pep3-upper-letters-unit-6",
            ),
            (
                "三年级下册",
                "Unit 3 · A · Let's spell",
                "english.silent-e-vowel-pattern",
                "pep3-lower-i-e",
            ),
        ] {
            let scope = Filter {
                subject: Some("英语".into()),
                grade: Some(3),
                edition: Some("人教版 PEP（三年级起点·新教材）".into()),
                volume: Some(volume.into()),
                unit: Some(chapter.into()),
                ..Filter::default()
            };
            for seed in [1, 20, 79] {
                let mut session = Session::start_in_scope(&graph, &scope, 2, Some(seed)).unwrap();
                assert_eq!(session.focus, [topic]);
                let basic = session.next(&graph).unwrap();
                assert!(basic.id.ends_with(&format!("{expected}-basic")));
                let AnswerKey::Choice { options, correct } = &basic.key else {
                    panic!("试听题应提供选项");
                };
                assert!(submit(&mut session, &graph, &options[*correct], false).correct);
                let saved = serde_json::to_string(&session).unwrap();
                let resumed: Session = serde_json::from_str(&saved).unwrap();
                let transfer = resumed.next(&graph).unwrap();
                assert!(transfer.id.ends_with(&format!("{expected}-transfer")));
                assert_eq!(resumed.chapter_questions, session.chapter_questions);
            }
        }
        let topic_only = Session::start(&graph, vec![shared_topic.into()], 2, None).unwrap();
        assert!(topic_only.chapter_questions.is_empty());
    }

    #[test]
    fn first_grade_book_and_unit_do_not_fall_back_to_later_place_value_questions() {
        let mut graph = Catalog::embedded().unwrap();
        let topic = "math.place-value";
        let mut scope = Filter {
            subject: Some("数学".into()),
            edition: Some("人教版（2022课标）".into()),
            volume: Some("一年级下册".into()),
            ..Filter::default()
        };
        let first = "math.place-value.r716-g1-p26";
        let review = "math.place-value.r723-unit-11";
        for (unit, pairs) in [
            (None, vec![first, review]),
            (Some("100以内数的认识"), vec![first]),
            (
                Some("100以内数的认识 · 第26页 · 用计数单位拆解整数"),
                vec![first],
            ),
            (Some("复习与关联"), vec![review]),
        ] {
            scope.unit = unit.map(str::to_owned);
            let session = Session::start_in_scope(&graph, &scope, 20, Some(7)).unwrap();
            let expected: BTreeSet<_> = pairs
                .iter()
                .flat_map(|id| [format!("{id}-basic"), format!("{id}-transfer")])
                .collect();
            assert_eq!(session.chapter_questions[topic], expected);
            let chosen = session.question_id(&graph, topic).unwrap();
            assert!(expected.contains(chosen) && chosen.ends_with("-basic"));
        }
        // Simulate a reference-only unit, as this review was before R723.
        let entry = graph
            .topics
            .get_mut(topic)
            .unwrap()
            .editions
            .iter_mut()
            .find(|e| {
                e.diagnostic_questions
                    .iter()
                    .any(|id| id.starts_with(review))
            })
            .unwrap();
        entry.diagnostic_questions.clear();
        scope.unit = Some("复习与关联".into());
        assert!(graph.search(&scope).iter().any(|t| t.id == topic));
        if let Ok(session) = Session::start_in_scope(&graph, &scope, 20, None) {
            assert!(!session.focus.iter().any(|id| id == topic));
        }
        scope.volume = Some("二年级下册".into());
        scope.unit = None;
        let regular = Session::start_in_scope(&graph, &scope, 20, None).unwrap();
        assert!(regular.focus.iter().any(|id| id == topic));
        assert!(!regular.chapter_questions.contains_key(topic));
    }

    #[test]
    fn word_practice_requires_an_explicit_textbook_entry() {
        let graph = Catalog::embedded().unwrap();
        let topic = "chinese.use-a-word-table-to-return-to-a-story-and-check-meaning";
        let mut general = Session::start(&graph, vec![topic.into()], 100, Some(3)).unwrap();
        assert!(general.next(&graph).is_some());
        while let Some(question) = general.next(&graph) {
            assert!(!question.textbook_only);
            let AnswerKey::Choice { options, correct } = &question.key else {
                panic!("词语表题组应提供选项");
            };
            assert!(submit(&mut general, &graph, &options[*correct], false).correct);
        }
        let scope = Filter {
            subject: Some("语文".into()),
            grade: Some(4),
            edition: Some("统编语文（义教修订教材）".into()),
            volume: Some("四年级上册".into()),
            unit: Some("词语 · 奇观".into()),
            ..Filter::default()
        };
        let mut targeted = Session::start_in_scope(&graph, &scope, 2, Some(3)).unwrap();
        for transfer in [false, true] {
            let question = targeted.next(&graph).unwrap();
            assert!(question.textbook_only);
            assert_eq!(question.transfer, transfer);
            assert!(submit(&mut targeted, &graph, "奇观", false).correct);
        }
        assert!(targeted.next(&graph).is_none());
    }

    #[test]
    fn chinese_character_practice_distinguishes_readings_and_requires_written_recall() {
        let graph = Catalog::embedded().unwrap();
        let mut scope = Filter {
            subject: Some("语文".into()),
            grade: Some(4),
            edition: Some("统编语文（义教修订教材）".into()),
            volume: Some("四年级上册".into()),
            ..Filter::default()
        };
        for (unit, pronunciation) in [("认读 · 脏", "zāng"), ("多音 · 脏", "zàng")] {
            scope.unit = Some(unit.into());
            let mut reading = Session::start_in_scope(&graph, &scope, 2, None).unwrap();
            assert!(!reading.next(&graph).unwrap().transfer);
            assert!(submit(&mut reading, &graph, pronunciation, false).correct);
            assert!(reading.next(&graph).unwrap().transfer);
        }
        scope.unit = Some("写字 · 脏".into());
        let mut writing = Session::start_in_scope(&graph, &scope, 2, None).unwrap();
        assert!(matches!(
            writing.next(&graph).unwrap().key,
            AnswerKey::Choice { .. }
        ));
        assert!(submit(&mut writing, &graph, "脏", false).correct);
        assert!(matches!(
            writing.next(&graph).unwrap().key,
            AnswerKey::Text { .. }
        ));
        assert!(submit(&mut writing, &graph, "脏", false).correct);
        assert!(writing.next(&graph).is_none());
    }

    #[test]
    fn chinese_book_can_distinguish_two_review_readings_of_the_same_character() {
        let graph = Catalog::embedded().unwrap();
        let mut scope = Filter {
            subject: Some("语文".into()),
            grade: Some(5),
            edition: Some("统编语文（2019年审定教材）".into()),
            volume: Some("五年级下册".into()),
            unit: Some("多音 · 啊".into()),
            ..Filter::default()
        };
        assert!(graph.search(&scope).is_empty());
        for (pronunciation, other_reading) in [("ā", "a"), ("a", "ā")] {
            scope.unit = Some(format!("多音 · 啊 · {pronunciation}"));
            let mut reading = Session::start_in_scope(&graph, &scope, 2, None).unwrap();
            assert!(!reading.next(&graph).unwrap().transfer);
            assert!(!submit(&mut reading, &graph, other_reading, false).correct);
            assert!(reading.next(&graph).unwrap().transfer);
            assert!(submit(&mut reading, &graph, pronunciation, false).correct);
            assert!(reading.next(&graph).is_none());
        }
    }

    #[test]
    fn chapter_diagnosis_leaves_outside_prerequisites_in_the_learning_path() {
        let graph = Catalog::embedded().unwrap();
        let scope = Filter {
            subject: Some("语文".into()),
            grade: Some(7),
            edition: Some("义务教育语文课程标准（2025年修订）".into()),
            volume: Some("第四学段".into()),
            unit: Some("第四学段 · 表达与交流第5项".into()),
            ..Filter::default()
        };
        let budget = graph.search(&scope).len() * 2;
        let mut session = Session::start_in_scope(&graph, &scope, budget, Some(1)).unwrap();
        let questions: BTreeSet<_> = session
            .chapter_questions
            .values()
            .flatten()
            .cloned()
            .collect();
        assert_eq!(questions.len(), budget);
        let prerequisite = "chinese.dunhao-versus-comma-units";
        assert!(
            graph
                .required("chinese.parallel-clause-punctuation-level")
                .any(|id| id == prerequisite)
        );
        for _ in 0..questions.len() {
            let question = session.next(&graph).unwrap();
            assert!(questions.contains(&question.id));
            let AnswerKey::Choice { options, correct } = &question.key else {
                panic!("本条款的诊断题应提供选项");
            };
            assert!(
                !submit(
                    &mut session,
                    &graph,
                    &options[(correct + 1) % options.len()],
                    false
                )
                .correct
            );
        }
        assert!(session.next(&graph).is_none());
        let report = session.report(&graph);
        assert_eq!(report.answered, questions.len());
        assert_eq!(report.topics[prerequisite], Mastery::Unseen);
        assert!(report.learning_path.iter().any(|id| id == prerequisite));
    }

    #[test]
    fn buoyancy_backtracks_to_a_confirmed_missing_prerequisite() {
        let graph = Catalog::embedded().unwrap();
        let mut session =
            Session::start(&graph, vec!["physics.buoyancy".into()], 12, None).unwrap();
        for topic in ["physics.buoyancy", "physics.displaced-volume"] {
            for _ in 0..2 {
                assert_eq!(session.next(&graph).unwrap().topic, topic);
                submit_incorrect(&mut session, &graph);
            }
        }
        assert!(session.next(&graph).is_none());
        let report = session.report(&graph);
        assert_eq!(report.roots, ["physics.displaced-volume"]);
        assert_eq!(
            report.learning_path,
            ["physics.displaced-volume", "physics.buoyancy"]
        );
        assert_eq!(report.path_links.len(), 1);
        assert_eq!(
            report.path_links[0].prerequisite,
            "physics.displaced-volume"
        );
        assert_eq!(report.path_links[0].unlocks, "physics.buoyancy");
        // R812 made density helpful, so only a direct request should test it here.
        assert!(!report.topics.contains_key("physics.mass-per-volume"));
        let mut density =
            Session::start(&graph, vec!["physics.mass-per-volume".into()], 2, None).unwrap();
        for answer in ["２．７", "白球"] {
            assert!(submit(&mut density, &graph, answer, false).correct);
        }
        assert_eq!(
            density.report(&graph).topics["physics.mass-per-volume"],
            Mastery::Demonstrated
        );
    }

    #[test]
    fn short_budget_keeps_unseen_prerequisites_uncertain() {
        let graph = Catalog::embedded().unwrap();
        let mut session = Session::start(&graph, vec!["physics.buoyancy".into()], 2, None).unwrap();
        for _ in 0..2 {
            submit_incorrect(&mut session, &graph);
        }
        let report = session.report(&graph);
        assert!(report.roots.is_empty());
        assert_eq!(report.topics["physics.displaced-volume"], Mastery::Unseen);
        assert_eq!(report.topics["physics.buoyancy"], Mastery::NeedsPractice);
    }

    #[test]
    fn science_diagnosis_checks_required_math_prerequisite() {
        let graph = Catalog::embedded().unwrap();
        let science = "science.growth-bar-claim-control";
        let math = "math.bar-chart-axis-scale";
        let mut session = Session::start(&graph, vec![science.into()], 4, None).unwrap();
        for topic in [science, science, math, math] {
            let question = session.next(&graph).unwrap();
            assert_eq!(question.topic, topic);
            submit_incorrect(&mut session, &graph);
        }
        let report = session.report(&graph);
        assert_eq!(report.roots, [math]);
        assert_eq!(report.learning_path, [math, science]);
        assert_eq!(report.path_links.len(), 1);
        assert_eq!(report.path_links[0].prerequisite, math);
        assert_eq!(report.path_links[0].unlocks, science);
    }

    #[test]
    fn tests_a_transfer_item_next_when_multiple_basics_and_an_example_exist() {
        let graph = Catalog::embedded().unwrap();
        let id = "physics.pattern-liquid-depth";
        let mut session = Session::start(&graph, vec![id.into()], 2, None).unwrap();
        for transfer in [false, true] {
            let q = session.next(&graph).unwrap();
            assert_eq!(q.transfer, transfer);
            assert!(!q.preview);
            let input = match &q.key {
                AnswerKey::Choice { options, correct } => options[*correct].clone(),
                AnswerKey::Number { value, .. } => value.to_string(),
                AnswerKey::Text { accepted, .. } => accepted[0].clone(),
            };
            assert!(submit(&mut session, &graph, &input, false).correct);
        }
        assert_eq!(session.report(&graph).topics[id], Mastery::Demonstrated);
    }

    #[test]
    fn sessions_sample_alternatives_and_keep_the_presented_question_on_resume() {
        let graph = Catalog::embedded().unwrap();
        let id = "math.exponential-change-factor";
        let mut sampled = BTreeSet::new();
        for seed in 1..=32 {
            let mut session = Session::start(&graph, vec![id.into()], 2, Some(seed)).unwrap();
            for transfer in [false, true] {
                let q = session.next(&graph).unwrap();
                assert_eq!(q.transfer, transfer);
                sampled.insert(q.id.as_str());

                let mut snapshot = serde_json::to_value(&session).unwrap();
                // A changed ranking must not replace a question already shown to the learner.
                snapshot["question_seed"] = (seed + 1).into();
                session = serde_json::from_value::<Session>(snapshot).unwrap();
                assert_eq!(session.next(&graph).unwrap().id, q.id);
                let input = match &q.key {
                    AnswerKey::Choice { options, correct } => options[*correct].clone(),
                    AnswerKey::Number { value, .. } => value.to_string(),
                    AnswerKey::Text { accepted, .. } => accepted[0].clone(),
                };
                assert!(submit(&mut session, &graph, &input, false).correct);
            }
        }
        assert_eq!(sampled.len(), 4);

        let legacy = Session::start(&graph, vec![id.into()], 2, None).unwrap();
        let mut snapshot = serde_json::to_value(&legacy).unwrap();
        let fields = snapshot.as_object_mut().unwrap();
        fields.remove("question_seed");
        fields.remove("presented_question");
        let resumed: Session = serde_json::from_value(snapshot).unwrap();
        assert_eq!(
            resumed.next(&graph).unwrap().id,
            legacy.next(&graph).unwrap().id
        );
    }

    #[test]
    fn assisted_success_and_duplicate_retries_do_not_count_as_mastery() {
        let graph = Catalog::embedded().unwrap();
        let mut session =
            Session::start(&graph, vec!["math.radius-diameter".into()], 8, None).unwrap();
        let first = submit(&mut session, &graph, "15", true);
        let retry = session
            .answer(
                &graph,
                &Submission {
                    question: first.question,
                    answer: "17".into(),
                    hint_used: false,
                },
            )
            .unwrap();
        assert!(retry.correct);
        submit(&mut session, &graph, "比 18 厘米大", false);
        let report = session.report(&graph);
        assert_eq!(report.answered, 2);
        assert_eq!(report.topics["math.radius-diameter"], Mastery::Inconclusive);
    }
}
