use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet, VecDeque};
use unicode_normalization::UnicodeNormalization;

pub const TARGET_TOPICS: usize = 4232;
pub const BENCHMARK_QUESTIONS: usize = 17092;
pub const BENCHMARK_SUBJECTS: [&str; 11] = [
    "数学",
    "语文",
    "科学",
    "英语",
    "物理",
    "历史",
    "地理",
    "生物",
    "化学",
    "道德与法治",
    "思想政治",
];

#[derive(Clone, Deserialize, Serialize)]
pub struct Source {
    pub label: String,
    pub url: String,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Topic {
    pub id: String,
    pub title: String,
    pub subject: String,
    pub band: String,
    pub grade: u8,
    pub unit: String,
    pub goal: String,
    pub explanation: String,
    pub source: String,
    pub section: String,
    #[serde(default)]
    pub aliases: Vec<String>,
    #[serde(default)]
    pub editions: Vec<Edition>,
    #[serde(default)]
    pub mentor: Option<String>,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Edition {
    pub name: String,
    pub volume: String,
    pub location: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub grade: Option<u8>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub grade_range: Option<[u8; 2]>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub band: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub unit: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub chapter: Option<String>,
    #[serde(default)]
    pub reference: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub reader: Option<String>,
}

impl Edition {
    fn grades(&self, topic_grade: u8) -> std::ops::RangeInclusive<u8> {
        let grade = self.grade.unwrap_or(topic_grade);
        let [first, last] = self.grade_range.unwrap_or([grade, grade]);
        first..=last
    }

    fn valid_grade_placement(&self, topic_grade: u8) -> bool {
        let mut grades = self.grades(topic_grade);
        !(grades.is_empty() || self.grade.is_some() && self.grade_range.is_some())
            && grades.all(|grade| {
                (1..=12).contains(&grade)
                    && self.band.as_deref().is_none_or(|band| {
                        band == band_for_grade(grade) || (grade == 6 && band == "初中")
                    })
            })
    }
}

#[derive(Clone, Copy, Deserialize, Serialize, Eq, PartialEq)]
#[serde(rename_all = "snake_case")]
pub enum Strength {
    Required,
    Helpful,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Link {
    pub prerequisite: String,
    pub unlocks: String,
    pub strength: Strength,
    pub reason: String,
}

#[derive(Clone, Deserialize, Serialize)]
#[serde(rename_all = "snake_case", tag = "type")]
pub enum AnswerKey {
    Choice {
        options: Vec<String>,
        correct: usize,
    },
    Number {
        value: f64,
        tolerance: f64,
        unit: String,
    },
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Question {
    pub id: String,
    pub topic: String,
    pub prompt: String,
    pub hint: String,
    pub feedback: String,
    #[serde(default)]
    pub transfer: bool,
    #[serde(default)]
    pub preview: bool,
    #[serde(default)]
    pub figure: Option<Figure>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub audio: Option<String>,
    #[serde(flatten)]
    pub key: AnswerKey,
}

impl Question {
    fn validate_content(&self) -> Result<()> {
        let id = &self.id;
        ensure!(
            self.figure.as_ref().is_none_or(Figure::valid),
            "invalid figure for {id}"
        );
        if let Some(name) = &self.audio {
            ensure!(
                crate::audio::wav(name).is_some(),
                "unknown audio {name} for {id}"
            );
        }
        ensure!(!self.feedback.trim().is_empty(), "missing rationale {id}");
        match &self.key {
            AnswerKey::Choice { options, correct } => {
                let names: BTreeSet<_> = options.iter().map(|v| normalize_answer(v)).collect();
                ensure!(
                    options.len() >= 2
                        && names.len() == options.len()
                        && !names.contains("")
                        && *correct < options.len(),
                    "invalid choice key {id}"
                );
            }
            AnswerKey::Number {
                value, tolerance, ..
            } => {
                ensure!(
                    value.is_finite() && tolerance.is_finite() && *tolerance >= 0.0,
                    "invalid numeric key {id}"
                );
            }
        }
        Ok(())
    }
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Figure {
    pub caption: String,
    pub width: u16,
    pub height: u16,
    pub marks: Vec<FigureMark>,
}

#[derive(Clone, Deserialize, Serialize)]
#[serde(rename_all = "snake_case", tag = "type")]
pub enum FigureMark {
    Line { from: [u16; 2], to: [u16; 2] },
    Rectangle { from: [u16; 2], to: [u16; 2] },
    Dot { at: [u16; 2] },
    Label { at: [u16; 2], text: String },
}

impl Figure {
    fn valid(&self) -> bool {
        let inside = |point: [u16; 2]| point[0] < self.width && point[1] < self.height;
        (64..=800).contains(&self.width)
            && (48..=600).contains(&self.height)
            && !self.caption.trim().is_empty()
            && (1..=80).contains(&self.marks.len())
            && self.marks.iter().all(|mark| match mark {
                FigureMark::Line { from, to } | FigureMark::Rectangle { from, to } => {
                    inside(*from) && inside(*to)
                }
                FigureMark::Dot { at } => inside(*at),
                FigureMark::Label { at, text } => {
                    inside(*at) && (1..=60).contains(&text.chars().count())
                }
            })
    }
}

#[derive(Default, Deserialize)]
pub struct Content {
    pub sources: BTreeMap<String, Source>,
    pub topics: Vec<Topic>,
    pub links: Vec<Link>,
    pub questions: Vec<Question>,
}

#[derive(Default, Deserialize)]
pub struct Filter {
    #[serde(default)]
    pub q: String,
    pub subject: Option<String>,
    pub grade: Option<u8>,
    pub band: Option<String>,
    pub unit: Option<String>,
    pub edition: Option<String>,
    pub volume: Option<String>,
}

fn band_for_grade(grade: u8) -> &'static str {
    match grade {
        1..=6 => "小学",
        7..=9 => "初中",
        10..=12 => "高中",
        _ => "",
    }
}

impl Filter {
    fn matches_level(&self, grade: u8, band: &str) -> bool {
        self.grade.is_none_or(|value| value == grade)
            && self.band.as_deref().is_none_or(|value| value == band)
    }

    pub fn matches_edition_level(&self, topic: &Topic, edition: &Edition) -> bool {
        edition.grades(topic.grade).any(|grade| {
            let band = edition
                .band
                .as_deref()
                .unwrap_or_else(|| band_for_grade(grade));
            self.matches_level(grade, band)
        })
    }

    pub fn units_for<'a>(&'a self, topic: &'a Topic) -> impl Iterator<Item = &'a str> + 'a {
        let by_textbook = self.edition.is_some() || self.volume.is_some();
        let canonical = (!by_textbook && self.matches_level(topic.grade, &topic.band))
            .then_some(topic.unit.as_str());
        let placements = topic.editions.iter().filter(move |edition| {
            by_textbook
                && self.matches_edition_level(topic, edition)
                && self
                    .edition
                    .as_ref()
                    .is_none_or(|name| name == &edition.name)
                && self
                    .volume
                    .as_ref()
                    .is_none_or(|volume| volume == &edition.volume)
        });
        canonical.into_iter().chain(placements.flat_map(|edition| {
            let unit = edition.unit.as_deref().unwrap_or(&topic.unit);
            std::iter::once(unit).chain(edition.chapter.as_deref())
        }))
    }
}

pub struct Catalog {
    pub sources: BTreeMap<String, Source>,
    pub topics: BTreeMap<String, Topic>,
    pub questions: BTreeMap<String, Question>,
    // Previous published versions, oldest first. Their index is persisted in pending sessions.
    question_history: BTreeMap<String, Vec<Question>>,
    pub links: Vec<Link>,
    pub order: Vec<String>,
    incoming: BTreeMap<String, Vec<usize>>,
    outgoing: BTreeMap<String, Vec<usize>>,
    by_topic: BTreeMap<String, Vec<String>>,
    search_terms: BTreeMap<String, Vec<String>>,
}

#[derive(Serialize)]
pub struct Coverage {
    pub topics: usize,
    pub questions: usize,
    pub diagnostic_questions: usize,
    pub practice_examples: usize,
    pub diagnostic_ready: usize,
    pub links: usize,
    pub cross_subject_links: usize,
    pub subjects: BTreeMap<String, usize>,
    pub subject_coverage: BTreeMap<String, SubjectCoverage>,
    pub target_topics: usize,
    pub target_questions: usize,
    pub target_subjects: usize,
    pub meets_volume_target: bool,
}

#[derive(Default, Serialize)]
pub struct SubjectCoverage {
    pub topics: usize,
    pub questions: usize,
    pub diagnostic_questions: usize,
    pub diagnostic_ready: usize,
    pub grades: BTreeMap<u8, usize>,
    pub with_edition: usize,
}

pub fn normalize(text: &str) -> String {
    text.nfkc()
        .flat_map(char::to_lowercase)
        .filter(|c| c.is_alphanumeric())
        .collect()
}

pub fn normalize_answer(text: &str) -> String {
    text.nfkc()
        .flat_map(char::to_lowercase)
        .filter(|c| !c.is_whitespace())
        .map(|c| if c == '−' { '-' } else { c })
        .collect()
}

impl Catalog {
    pub fn embedded() -> Result<Self> {
        let mut content: Content = serde_json::from_str(include_str!("../content/curriculum.json"))
            .context("Jenny curriculum JSON")?;
        for (subject, input) in [
            ("数学", include_str!("../content/subjects/math.json")),
            (
                "信息科技",
                include_str!("../content/subjects/information-technology.json"),
            ),
            (
                "信息科技",
                include_str!("../content/subjects/information-technology-senior.json"),
            ),
            (
                "技术与工程",
                include_str!("../content/subjects/technology-engineering.json"),
            ),
            ("劳动", include_str!("../content/subjects/labor.json")),
            ("艺术", include_str!("../content/subjects/arts.json")),
            ("艺术", include_str!("../content/subjects/arts-senior.json")),
            (
                "体育与健康",
                include_str!("../content/subjects/physical-education.json"),
            ),
            (
                "体育与健康",
                include_str!("../content/subjects/physical-education-senior.json"),
            ),
            ("语文", include_str!("../content/subjects/chinese.json")),
            ("英语", include_str!("../content/subjects/english.json")),
            ("物理", include_str!("../content/subjects/physics.json")),
            ("化学", include_str!("../content/subjects/chemistry.json")),
            ("生物", include_str!("../content/subjects/biology.json")),
            ("科学", include_str!("../content/subjects/science.json")),
            ("历史", include_str!("../content/subjects/history.json")),
            ("地理", include_str!("../content/subjects/geography.json")),
            (
                "道德与法治",
                include_str!("../content/subjects/civics.json"),
            ),
            (
                "思想政治",
                include_str!("../content/subjects/politics.json"),
            ),
        ] {
            let shard: Content =
                serde_json::from_str(input).with_context(|| format!("{subject}课程 JSON"))?;
            ensure!(
                shard.topics.iter().all(|topic| topic.subject == subject),
                "{subject}课程包含其他学科"
            );
            for (id, source) in shard.sources {
                ensure!(
                    content.sources.insert(id.clone(), source).is_none(),
                    "duplicate source {id}"
                );
            }
            content.topics.extend(shard.topics);
            content.links.extend(shard.links);
            content.questions.extend(shard.questions);
        }
        let mut graph = Self::build(content)?;
        let history: BTreeMap<String, Vec<Question>> =
            serde_json::from_str(include_str!("../content/question-history.json"))
                .context("historical question revisions")?;
        for (id, revisions) in &history {
            let active = graph
                .questions
                .get(id)
                .with_context(|| format!("unknown historical question {id}"))?;
            ensure!(!revisions.is_empty(), "empty history for {id}");
            for q in revisions {
                ensure!(
                    q.id == *id && q.topic == active.topic && !q.prompt.trim().is_empty(),
                    "invalid archived question {id}"
                );
                q.validate_content()?;
            }
        }
        graph.question_history = history;
        Ok(graph)
    }

    pub fn build(content: Content) -> Result<Self> {
        let mut graph = Self {
            sources: content.sources,
            links: content.links,
            topics: BTreeMap::new(),
            questions: BTreeMap::new(),
            question_history: BTreeMap::new(),
            order: Vec::new(),
            incoming: BTreeMap::new(),
            outgoing: BTreeMap::new(),
            by_topic: BTreeMap::new(),
            search_terms: BTreeMap::new(),
        };
        for (id, source) in &graph.sources {
            ensure!(
                !source.label.trim().is_empty() && source.url.starts_with("https://"),
                "invalid source {id}"
            );
        }
        let mut titles = BTreeSet::new();
        let mut objectives = BTreeSet::new();
        for topic in content.topics {
            let id = topic.id.clone();
            ensure!(valid_id(&id), "invalid topic ID {id}");
            ensure!(
                graph.sources.contains_key(&topic.source),
                "missing source for {id}"
            );
            let expected_band = band_for_grade(topic.grade);
            ensure!(
                !expected_band.is_empty() && topic.band == expected_band,
                "invalid stage for {id}"
            );
            ensure!(
                [
                    &topic.title,
                    &topic.subject,
                    &topic.unit,
                    &topic.goal,
                    &topic.explanation,
                    &topic.section
                ]
                .into_iter()
                .all(|field| !field.trim().is_empty()),
                "incomplete topic {id}"
            );
            ensure!(
                titles.insert((topic.subject.clone(), normalize(&topic.title))),
                "duplicate topic title in subject: {id}"
            );
            ensure!(
                objectives.insert((topic.subject.clone(), normalize(&topic.goal))),
                "duplicate observable goal: {id}"
            );
            ensure!(
                topic
                    .editions
                    .iter()
                    .all(|edition| !edition.name.trim().is_empty()
                        && !edition.volume.trim().is_empty()
                        && !edition.location.trim().is_empty()
                        && edition.valid_grade_placement(topic.grade)
                        && edition
                            .unit
                            .as_ref()
                            .is_none_or(|unit| !unit.trim().is_empty())
                        && edition
                            .chapter
                            .as_ref()
                            .is_none_or(|chapter| !chapter.trim().is_empty())
                        && edition
                            .reference
                            .as_ref()
                            .is_none_or(|url| url.starts_with("https://"))
                        && edition.reader.as_ref().is_none_or(
                            |url| edition.reference.is_some() && url.starts_with("https://")
                        )),
                "invalid edition for {id}"
            );
            graph.search_terms.insert(
                id.clone(),
                [&topic.id, &topic.title, &topic.unit, &topic.goal]
                    .into_iter()
                    .chain(topic.aliases.iter())
                    .chain(topic.mentor.iter())
                    .map(|v| normalize(v))
                    .collect(),
            );
            ensure!(
                graph.topics.insert(id.clone(), topic).is_none(),
                "duplicate topic ID {id}"
            );
        }
        let mut stems = BTreeSet::new();
        let mut templates = BTreeSet::new();
        for question in content.questions {
            let id = question.id.clone();
            ensure!(
                valid_id(&id) && graph.topics.contains_key(&question.topic),
                "invalid question reference {id}"
            );
            let stem = normalize(&question.prompt);
            ensure!(
                !stem.is_empty() && stems.insert(stem),
                "empty or duplicate question prompt {id}"
            );
            let mut was_digit = false;
            let mut pattern = String::new();
            for ch in normalize_answer(&question.prompt).chars() {
                if ch.is_ascii_digit() {
                    if !was_digit {
                        pattern.push('#');
                    }
                } else {
                    pattern.push(ch);
                }
                was_digit = ch.is_ascii_digit();
            }
            ensure!(
                templates.insert((question.topic.clone(), pattern)),
                "question only changes numeric values {id}"
            );
            question.validate_content()?;
            graph
                .by_topic
                .entry(question.topic.clone())
                .or_default()
                .push(id.clone());
            ensure!(
                graph.questions.insert(id.clone(), question).is_none(),
                "duplicate question ID {id}"
            );
        }
        for questions in graph.by_topic.values_mut() {
            questions.sort_by_key(|id| (graph.questions[id].transfer, id.clone()));
        }
        let mut pairs = BTreeSet::new();
        for (index, link) in graph.links.iter().enumerate() {
            ensure!(
                graph.topics.contains_key(&link.prerequisite)
                    && graph.topics.contains_key(&link.unlocks),
                "invalid edge {} -> {}",
                link.prerequisite,
                link.unlocks
            );
            ensure!(
                link.prerequisite != link.unlocks && !link.reason.trim().is_empty(),
                "invalid edge at {}",
                link.unlocks
            );
            ensure!(
                pairs.insert((&link.prerequisite, &link.unlocks)),
                "duplicate edge at {}",
                link.unlocks
            );
            graph
                .outgoing
                .entry(link.prerequisite.clone())
                .or_default()
                .push(index);
            graph
                .incoming
                .entry(link.unlocks.clone())
                .or_default()
                .push(index);
        }
        graph.order = graph.topological_order()?;
        Ok(graph)
    }

    fn topological_order(&self) -> Result<Vec<String>> {
        let mut counts: BTreeMap<_, _> = self
            .topics
            .keys()
            .map(|id| (id.clone(), self.incoming.get(id).map_or(0, Vec::len)))
            .collect();
        let mut ready: BTreeSet<_> = counts
            .iter()
            .filter(|(_, n)| **n == 0)
            .map(|(id, _)| id.clone())
            .collect();
        let mut order = Vec::new();
        while let Some(id) = ready.pop_first() {
            for link in self.edges(&self.outgoing, &id) {
                let remaining = counts
                    .get_mut(&link.unlocks)
                    .expect("validated destination");
                *remaining -= 1;
                if *remaining == 0 {
                    ready.insert(link.unlocks.clone());
                }
            }
            order.push(id);
        }
        ensure!(
            order.len() == self.topics.len(),
            "prerequisite cycle involving {:?}",
            counts
                .iter()
                .filter(|(_, n)| **n > 0)
                .map(|(id, _)| id)
                .take(8)
                .collect::<Vec<_>>()
        );
        Ok(order)
    }

    fn edges<'a>(
        &'a self,
        index: &'a BTreeMap<String, Vec<usize>>,
        id: &str,
    ) -> impl Iterator<Item = &'a Link> {
        index.get(id).into_iter().flatten().map(|i| &self.links[*i])
    }

    pub fn prerequisites(&self, id: &str) -> impl Iterator<Item = &Link> {
        self.edges(&self.incoming, id)
    }

    pub fn required(&self, id: &str) -> impl Iterator<Item = &str> {
        self.prerequisites(id)
            .filter(|link| link.strength == Strength::Required)
            .map(|link| link.prerequisite.as_str())
    }

    pub fn current_revision(&self, id: &str) -> usize {
        self.question_history.get(id).map_or(0, Vec::len)
    }

    pub fn question_at_revision(&self, id: &str, revision: usize) -> Option<&Question> {
        let archived = self.question_history.get(id).map_or(&[][..], Vec::as_slice);
        if revision == archived.len() {
            self.questions.get(id)
        } else {
            archived.get(revision)
        }
    }

    pub fn questions_for(&self, id: &str) -> &[String] {
        self.by_topic.get(id).map_or(&[], Vec::as_slice)
    }

    pub fn search(&self, filter: &Filter) -> Vec<&Topic> {
        let words: Vec<_> = filter
            .q
            .split_whitespace()
            .map(normalize)
            .filter(|w| !w.is_empty())
            .collect();
        let mut found: Vec<_> = self
            .topics
            .values()
            .filter(|node| {
                filter.subject.as_ref().is_none_or(|v| v == &node.subject)
                    && filter.units_for(node).any(|unit| {
                        filter
                            .unit
                            .as_deref()
                            .is_none_or(|selected| selected == unit)
                    })
                    && words.iter().all(|word| {
                        self.search_terms[&node.id]
                            .iter()
                            .any(|term| term.contains(word))
                    })
            })
            .collect();
        found.sort_by_key(|node| (node.grade, &node.subject, &node.unit, &node.title));
        found
    }

    pub fn neighborhood(&self, id: &str, prior: usize, after: usize) -> (Vec<&Topic>, Vec<&Link>) {
        let mut visible = BTreeSet::from([id]);
        for (edges, depth, back) in [
            (&self.incoming, prior, true),
            (&self.outgoing, after, false),
        ] {
            let mut queue = VecDeque::from([(id, 0)]);
            let mut traversed = BTreeSet::from([id]);
            while let Some((current, distance)) = queue.pop_front() {
                if distance >= depth {
                    continue;
                }
                for link in self.edges(edges, current) {
                    let neighbor = if back {
                        link.prerequisite.as_str()
                    } else {
                        link.unlocks.as_str()
                    };
                    if traversed.insert(neighbor) {
                        visible.insert(neighbor);
                        queue.push_back((neighbor, distance + 1));
                    }
                }
            }
        }
        let topics = self
            .order
            .iter()
            .filter(|id| visible.contains(id.as_str()))
            .map(|id| &self.topics[id])
            .collect();
        let connections = visible
            .iter()
            .flat_map(|id| self.edges(&self.outgoing, id))
            .filter(|edge| visible.contains(edge.unlocks.as_str()))
            .collect();
        (topics, connections)
    }

    pub fn coverage(&self) -> Coverage {
        let mut subjects = BTreeMap::new();
        let mut subject_coverage: BTreeMap<String, SubjectCoverage> = BTreeMap::new();
        for topic in self.topics.values() {
            *subjects.entry(topic.subject.clone()).or_insert(0) += 1;
            let area = subject_coverage.entry(topic.subject.clone()).or_default();
            area.topics += 1;
            *area.grades.entry(topic.grade).or_insert(0) += 1;
            area.with_edition += usize::from(!topic.editions.is_empty());
            let questions = self.questions_for(&topic.id);
            area.questions += questions.len();
            let mut basic = false;
            let mut transfer = false;
            for question in questions
                .iter()
                .map(|id| &self.questions[id])
                .filter(|q| !q.preview)
            {
                area.diagnostic_questions += 1;
                basic |= !question.transfer;
                transfer |= question.transfer;
            }
            area.diagnostic_ready += usize::from(basic && transfer);
        }
        let diagnostic_ready = subject_coverage
            .values()
            .map(|area| area.diagnostic_ready)
            .sum();
        let diagnostic_questions = subject_coverage
            .values()
            .map(|area| area.diagnostic_questions)
            .sum();
        let cross_subject_links = self
            .links
            .iter()
            .filter(|link| {
                self.topics[&link.prerequisite].subject != self.topics[&link.unlocks].subject
            })
            .count();
        let mut benchmark_ready = 0;
        let mut benchmark_questions = 0;
        for area in BENCHMARK_SUBJECTS
            .iter()
            .filter_map(|name| subject_coverage.get(*name))
        {
            benchmark_ready += area.diagnostic_ready;
            benchmark_questions += area.diagnostic_questions;
        }
        Coverage {
            topics: self.topics.len(),
            questions: self.questions.len(),
            diagnostic_questions,
            practice_examples: self.questions.len() - diagnostic_questions,
            diagnostic_ready,
            links: self.links.len(),
            cross_subject_links,
            meets_volume_target: benchmark_ready >= TARGET_TOPICS
                && benchmark_questions >= BENCHMARK_QUESTIONS
                && BENCHMARK_SUBJECTS
                    .iter()
                    .all(|name| subjects.contains_key(*name)),
            subjects,
            subject_coverage,
            target_topics: TARGET_TOPICS,
            target_questions: BENCHMARK_QUESTIONS,
            target_subjects: BENCHMARK_SUBJECTS.len(),
        }
    }
}

fn valid_id(id: &str) -> bool {
    !id.is_empty()
        && id
            .bytes()
            .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b".-".contains(&b))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn subjects_outside_the_benchmark_do_not_fill_its_volume_target() {
        let mut graph = Catalog::embedded().unwrap();
        let mut represented = BTreeSet::new();
        for topic in graph.topics.values_mut() {
            if !represented.insert(topic.subject.clone()) {
                topic.subject = "信息科技".into();
            }
        }
        let coverage = graph.coverage();
        assert!(
            BENCHMARK_SUBJECTS
                .iter()
                .all(|s| coverage.subjects.contains_key(*s))
        );
        assert!(coverage.diagnostic_ready >= TARGET_TOPICS);
        assert!(coverage.diagnostic_questions >= BENCHMARK_QUESTIONS);
        assert!(!coverage.meets_volume_target);
    }

    #[test]
    fn published_information_technology_guides_keep_diagnoses_for_each_lesson() {
        let graph = Catalog::embedded().unwrap();
        let national = "义务教育信息科技教学指南（国家平台）";
        let regional = "安徽省义务教育信息科技教学指南";
        for (edition, volume, grade, lessons) in [
            (national, "三年级全一册 · 在线学习与生活", 3, 30),
            (national, "四年级全一册 · 数据与编码", 4, 30),
            (national, "五年级全一册 · 身边的算法", 5, 30),
            (national, "六年级全一册 · 过程与控制", 6, 34),
            (national, "七年级全一册 · 互联网应用与创新", 7, 30),
            (national, "八年级全一册 · 物联网实践与探索", 8, 30),
            (national, "人工智能与智慧社会（人工智能专册）", 9, 30),
            (regional, "六年级上学期", 6, 14),
            (regional, "六年级下学期", 6, 14),
        ] {
            let filter = Filter {
                subject: Some("信息科技".into()),
                edition: Some(edition.into()),
                volume: Some(volume.into()),
                grade: Some(grade),
                ..Filter::default()
            };
            let mut numbered = BTreeSet::new();
            for topic in graph.search(&filter) {
                let questions = graph.questions_for(&topic.id);
                for transfer in [false, true] {
                    assert!(
                        questions.iter().any(|id| {
                            let q = &graph.questions[id];
                            !q.preview && q.transfer == transfer
                        }),
                        "{volume} {}",
                        topic.id
                    );
                }
                for unit in filter.units_for(topic) {
                    if let Some((number, _)) =
                        unit.strip_prefix('第').and_then(|s| s.split_once("课 "))
                    {
                        numbered.insert(number.parse::<usize>().unwrap());
                    }
                }
            }
            assert_eq!(numbered, (1..=lessons).collect(), "{volume}");
        }
    }

    #[test]
    fn shanghai_senior_arts_has_diagnostics_for_every_numbered_lesson() {
        let graph = Catalog::embedded().unwrap();
        let edition = "沪教版高中艺术";
        for (volume, chapters) in [
            (
                "必修1 艺术与生活",
                "艺术起源、艺术语言、艺术形式、文艺复兴、延安文艺、当代颂歌、四季抒情、民族节庆、国际庆典、设计之光、匠心独运、艺术改造",
            ),
            (
                "必修2 艺术与文化（上册）",
                "笔墨线条、婉转流动、曲径通幽、龙飞凤舞、吉祥如意、天地人和、多彩律动、时空纵横、随心而动、情感共鸣、生活镜像、理想情操",
            ),
            (
                "必修2 艺术与文化（下册）",
                "丝路风采、文化形象、文博之旅、山水灵韵、山吟泽唱、仁山智水、技以载艺、艺本情性、传承创新、纪实还原、现实之光、技术未来",
            ),
            (
                "必修3 艺术与科学",
                "艺术家的科学兴趣、科学家的艺术情怀、传统工艺的科学与艺术、绘画的媒材与表达、中国动画电影与科技进步、艺术创作与数字化时代、艺术形式的科学比例、视觉艺术的认知心理、艺术中的数理化、混沌与秩序之美、建筑科学之道法自然、科幻艺术之人文思考",
            ),
            (
                "选择性必修1 美术创意实践",
                "峰峦浑厚 草木华滋、清隽灵秀 苍浑渊穆、与古为新 金石入画、浪漫羁客 高歌自然、光色斑斓 瞬间印象、以形写神 迁想妙得、穿越时空 科艺相融、绚烂色彩 奔放精神、寸管行舟 千变万化、执着本心 镂像于木、中西合璧 情谊交融、东西之间 天人合一、实用至上 简约之美、极简臻美 文质彬彬、摹古酌今 匠心传承",
            ),
            (
                "选择性必修2 音乐情境表演",
                "劳动歌者 传递心声、绚丽民族 流淌歌声、悠扬旋律 意蕴之声、时代画卷 梦想新声、古韵妙音 汇景写意、中国民乐 情韵互融、西方器乐 和谐之美、博古纳今 传承创新、梨园风韵 国粹芳华、盛世元音 水磨情长、百花齐放 锦绣中华、旧曲新唱 百年流芳、中国歌剧 兼容并蓄、歌情乐韵 多元表达、视觉营造 虚实互补、精彩舞台 情境交融",
            ),
            (
                "选择性必修3 舞蹈创编与表演",
                "生活的歌唱 生命的律动、欢腾的场面 炙热的情感、多彩的歌舞 动人的形态、绚烂的色彩 情感的张力、飘逸的舞步 高雅的情趣、文化的积淀 艺术的创作、婀娜的舞姿 典雅的内蕴、神韵的传递 画中的舞蹈、气韵的流转 韵味的融合、极致的彰显 足尖的魅力、美丽的幻想 东方的气质、形式的创新 题材的延展、奔放的思想 自由的灵魂、精神的追求 不羁的舞步、我们的时代 我们的舞蹈、狂野的想象 缤纷的创造",
            ),
            (
                "选择性必修4 戏剧创编与表演",
                "入戏、悲剧、喜剧、正剧、人物、冲突、情节、主题、唱、念、做、打、建组、排练、设计、演出",
            ),
            (
                "选择性必修5 影视与数字媒体艺术实践",
                "数字时代的摄影、捕捉光影与场景、一幅好作品的诞生、摄影组照的拍摄、走进计算机音乐、计算机音乐的制作基础、计算机音乐的制作、计算机音乐后期制作、走进数字动漫、数字定格动画、二维数字动画、三维数字动画、网络时代的微电影、微电影的前期策划、微电影的前期拍摄、微电影的后期制作",
            ),
        ] {
            let filter = Filter {
                subject: Some("艺术".into()),
                band: Some("高中".into()),
                edition: Some(edition.into()),
                volume: Some(volume.into()),
                ..Filter::default()
            };
            let mut diagnosed = BTreeSet::new();
            for topic in graph.search(&filter) {
                let questions = graph.questions_for(&topic.id);
                if [false, true].into_iter().all(|transfer| {
                    questions.iter().any(|id| {
                        let question = &graph.questions[id];
                        !question.preview && question.transfer == transfer
                    })
                }) {
                    diagnosed.extend(topic.editions.iter().filter_map(|placement| {
                        if placement.name == edition && placement.volume == volume {
                            placement.chapter.as_deref()
                        } else {
                            None
                        }
                    }));
                }
            }
            for chapter in chapters.split('、') {
                assert!(diagnosed.contains(chapter), "{volume} {chapter}");
            }
        }
    }

    #[test]
    fn grade_and_edition_filters_are_independent() {
        let graph = Catalog::embedded().unwrap();
        let found = graph.search(&Filter {
            q: "排水体积".into(),
            grade: Some(8),
            edition: Some("人教版".into()),
            ..Filter::default()
        });
        assert_eq!(found.len(), 1);
        assert_eq!(found[0].id, "physics.displaced-volume");
        let found = graph.search(&Filter {
            q: "排水体积".into(),
            grade: Some(9),
            ..Filter::default()
        });
        assert!(found.is_empty());
    }

    #[test]
    fn grade_uses_the_selected_textbook_placement() {
        let graph = Catalog::embedded().unwrap();
        let mut filter = Filter {
            q: "science.compass-align-reference-map".into(),
            grade: Some(1),
            edition: Some("人教/鄂教版（2017课标）".into()),
            volume: Some("一年级下册".into()),
            ..Filter::default()
        };

        let found = graph.search(&filter);
        assert_eq!(found.len(), 1);
        assert_eq!(found[0].id, "science.compass-align-reference-map");
        assert_eq!(found[0].grade, 3);

        filter.grade = Some(3);
        assert!(graph.search(&filter).is_empty());

        filter.edition = Some("人教/鄂教版（2022课标）".into());
        filter.volume = Some("三年级上册".into());
        let found = graph.search(&filter);
        assert_eq!(found.len(), 1);
        assert_eq!(found[0].id, "science.compass-align-reference-map");

        filter.grade = Some(1);
        filter.edition = None;
        filter.volume = None;
        assert!(graph.search(&filter).is_empty());
    }

    #[test]
    fn band_uses_the_effective_grade_for_a_textbook_placement() {
        let graph = Catalog::embedded().unwrap();
        let mut filter = Filter {
            q: "math.triangle-inequality-check".into(),
            band: Some("初中".into()),
            grade: Some(8),
            edition: Some("人教版（2022课标）".into()),
            volume: Some("八年级上册".into()),
            ..Filter::default()
        };

        let found = graph.search(&filter);
        assert_eq!(found.len(), 1);
        assert_eq!(found[0].grade, 5);

        filter.band = Some("小学".into());
        assert!(graph.search(&filter).is_empty());

        filter.edition = None;
        filter.volume = None;
        filter.grade = Some(5);
        assert_eq!(graph.search(&filter).len(), 1);
    }

    #[test]
    fn five_four_sixth_grade_uses_the_junior_band_and_book_chapter() {
        let graph = Catalog::embedded().unwrap();
        let mut filter = Filter {
            subject: Some("体育与健康".into()),
            band: Some("初中".into()),
            grade: Some(6),
            edition: Some("沪教版体育与健康（五四学制）".into()),
            volume: Some("六年级全一册".into()),
            unit: Some("第3课 远离不良行为".into()),
            ..Filter::default()
        };
        let ids: BTreeSet<_> = graph
            .search(&filter)
            .into_iter()
            .map(|t| t.id.as_str())
            .collect();
        assert_eq!(
            ids,
            BTreeSet::from([
                "pe.avoid-smoke-and-ask-an-adult-for-a-smoke-free-space",
                "pe.respond-to-alcohol-or-unknown-substance-pressure",
            ])
        );

        filter.band = Some("小学".into());
        assert!(graph.search(&filter).is_empty());

        filter.unit = None;
        filter.edition = None;
        filter.volume = None;
        assert!(!graph.search(&filter).is_empty());
        filter.band = Some("初中".into());
        assert!(graph.search(&filter).is_empty());
    }

    #[test]
    fn teacher_book_grade_range_matches_every_listed_grade_and_band() {
        let graph = Catalog::embedded().unwrap();
        let mut filter = Filter {
            subject: Some("体育与健康".into()),
            band: Some("初中".into()),
            edition: Some("沪教版体育与健康教师用书（五四学制）".into()),
            volume: Some("羽毛球·网球全一册".into()),
            unit: Some("六至八年级 · 羽毛球大单元".into()),
            ..Filter::default()
        };
        for grade in 5..=9 {
            filter.grade = Some(grade);
            let matches = graph.search(&filter);
            assert_eq!(matches.len(), if (6..=8).contains(&grade) { 2 } else { 0 });
            assert!(matches.iter().all(|topic| topic.unit == "羽毛球"));
        }

        filter.grade = Some(6);
        filter.band = Some("小学".into());
        assert!(graph.search(&filter).is_empty());
    }

    #[test]
    fn a_textbook_unit_uses_the_matching_placement_only() {
        let graph = Catalog::embedded().unwrap();
        let topic = &graph.topics["math.direct-proportion-graph-origin-constant-slope"];
        let mut filter = Filter {
            q: topic.id.clone(),
            band: Some("初中".into()),
            grade: Some(8),
            edition: Some("人教版（2022课标）".into()),
            volume: Some("八年级下册".into()),
            unit: Some("一次函数的图象和性质".into()),
            ..Filter::default()
        };
        assert_eq!(graph.search(&filter)[0].id, topic.id);
        assert_eq!(
            filter.units_for(topic).collect::<Vec<_>>(),
            ["一次函数的图象和性质", "第二十三章 一次函数"]
        );
        filter.unit = Some("第二十三章 一次函数".into());
        assert_eq!(graph.search(&filter)[0].id, topic.id);

        filter.volume = Some("八年级上册".into());
        assert!(graph.search(&filter).is_empty());

        filter.unit = Some("一次函数的图象和性质".into());
        filter.grade = Some(topic.grade);
        filter.band = Some(topic.band.clone());
        filter.edition = None;
        filter.volume = None;
        assert!(graph.search(&filter).is_empty());
        filter.unit = Some(topic.unit.clone());
        assert_eq!(graph.search(&filter)[0].id, topic.id);
    }

    #[test]
    fn every_prerequisite_precedes_its_successor() {
        let graph = Catalog::embedded().unwrap();
        let index: BTreeMap<_, _> = graph
            .order
            .iter()
            .enumerate()
            .map(|(position, id)| (id, position))
            .collect();
        assert!(
            graph
                .links
                .iter()
                .all(|link| index[&link.prerequisite] < index[&link.unlocks])
        );
    }

    #[test]
    fn a_cycle_is_rejected_even_if_the_new_link_is_only_helpful() {
        let mut content: Content =
            serde_json::from_str(include_str!("../content/curriculum.json")).unwrap();
        content.links.push(Link {
            prerequisite: "physics.buoyancy".into(),
            unlocks: "physics.displaced-volume".into(),
            strength: Strength::Helpful,
            reason: "cycle test".into(),
        });
        let error = Catalog::build(content).err().unwrap();
        assert!(error.to_string().contains("prerequisite cycle"));
    }
}
