use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet, VecDeque};
use unicode_normalization::UnicodeNormalization;

pub const TARGET_TOPICS: usize = 4232;
pub const BENCHMARK_QUESTIONS: usize = 17092;
pub const MAX_TYPED_ANSWER_CHARS: usize = 150;
pub(crate) const PEP_THREE_LOWER_ASSET: &str =
    "67432bc9-6583-48f2-9a4e-0ea769fda248.t/zh-CN/1771985216880";
const PEP_THREE_LOWER_SCAN: &str = "https://p.20190723.xyz/file/BQACAgUAAyEGAATrEHjgAANiaqJG_m4DAr4v6_7K1uNByqQtVAcAAigfAALcuBBV_FRAXupgPaY9BA.pdf";
pub(crate) const PEP_THREE_UPPER_ASSET: &str =
    "dd6173ba-579a-356e-900c-cb53e152229c.t/zh-CN/1787124944504";
pub(crate) const PEP_FOUR_UPPER_ASSET: &str =
    "be6e00c8-0068-8453-927f-646f6f753a5a.t/zh-CN/1787124972912";
pub(crate) const PEP_FOUR_LOWER_ASSET: &str =
    "18b54350-f833-4b5c-a1b9-ebbf02cf4545.t/zh-CN/1772441798178";
pub(crate) const PEP_FIVE_UPPER_ASSET: &str =
    "9f1cda77-2dc7-442b-82f1-97243f7ec39d.t/zh-CN/1787124796455";
pub(crate) const PEP_FIVE_LOWER_PDF: &str =
    "https://p.20190723.xyz/file/r2:r2_1789022712885_2t7h85.pdf";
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
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub observations: Vec<Observation>,
}

impl Topic {
    fn valid_stage(&self) -> bool {
        let expected = band_for_grade(self.grade);
        if expected.is_empty() || (self.grade == 0 && !self.is_observation_only()) {
            return false;
        }
        // Grade six normally belongs to primary school. In a five-four
        // curriculum the book itself must document the junior placement.
        self.band == expected
            || (self.grade == 6
                && self.band == "初中"
                && self.editions.iter().any(|edition| {
                    edition.grade == Some(6)
                        && edition.band.as_deref() == Some("初中")
                        && edition.name.contains("五四学制")
                }))
    }

    pub fn is_observation_only(&self) -> bool {
        !self.observations.is_empty()
    }
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Observation {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub age_range: Option<[u8; 2]>,
    pub activity: String,
    pub look_for: String,
    pub support: String,
}

#[derive(Clone, Deserialize, Serialize, PartialEq)]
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
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub diagnostic_questions: Vec<String>,
}

impl Edition {
    pub(crate) fn has_page_reference(&self) -> bool {
        let Some(reference) = self.reference.as_deref() else {
            return false;
        };
        let (resource, fragment) = reference.split_once('#').unwrap_or((reference, ""));
        let path = resource.split('?').next().unwrap_or_default();
        let (stem, extension) = path.rsplit_once('.').unwrap_or((path, ""));
        let jpeg = extension.eq_ignore_ascii_case("jpg") || extension.eq_ignore_ascii_case("jpeg");
        let image = jpeg
            || extension.eq_ignore_ascii_case("png")
            || extension.eq_ignore_ascii_case("webp")
            || extension.eq_ignore_ascii_case("gif");
        let mut page_fields = fragment
            .split('&')
            .filter_map(|field| field.strip_prefix("page="));
        if !image {
            return page_fields.any(|page| {
                page.bytes().all(|b| b.is_ascii_digit()) && page.bytes().any(|b| b != b'0')
            });
        }
        // A PDF page selector cannot navigate to another page of a single image.
        if page_fields.next().is_some() {
            return false;
        }
        if jpeg
            && stem
                .rsplit_once("/transcode/image/")
                .is_some_and(|(_, number)| {
                    !number.is_empty() && number.bytes().all(|b| b.is_ascii_digit())
                })
        {
            return true;
        }
        self.location.split('第').skip(1).any(|suffix| {
            let Some((numbers, _)) = suffix.split_once('页') else {
                return false;
            };
            numbers
                .split(['、', '，', ',', '-', '–', '—', '至', '~', '～'])
                .all(|part| {
                    let digits = part.trim();
                    !digits.is_empty() && digits.bytes().all(|b| b.is_ascii_digit())
                })
        })
    }

    fn grades(&self, topic_grade: u8) -> std::ops::RangeInclusive<u8> {
        let grade = self.grade.unwrap_or(topic_grade);
        let [first, last] = self.grade_range.unwrap_or([grade, grade]);
        first..=last
    }

    fn valid_grade_placement(&self, topic_grade: u8) -> bool {
        if topic_grade == 0 {
            return self.grade.is_none()
                && self.grade_range.is_none()
                && self.band.as_deref().is_none_or(|band| band == "学前");
        }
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
    Text {
        accepted: Vec<String>,
        #[serde(default)]
        case_sensitive: bool,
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
    pub textbook_only: bool,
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
        ensure!(!self.textbook_only || !self.preview, "invalid preview {id}");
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
            AnswerKey::Text {
                accepted,
                case_sensitive,
            } => {
                let forms: BTreeSet<_> = accepted
                    .iter()
                    .map(|v| normalize_short_text(v, *case_sensitive))
                    .collect();
                ensure!(
                    !forms.is_empty()
                        && !forms.contains("")
                        && forms.len() == accepted.len()
                        && accepted
                            .iter()
                            .all(|form| form.chars().count() <= MAX_TYPED_ANSWER_CHARS),
                    "invalid short text key {id}"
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
        0 => "学前",
        1..=6 => "小学",
        7..=9 => "初中",
        10..=12 => "高中",
        _ => "",
    }
}

impl Filter {
    fn matches_level(&self, grade: u8, band: &str) -> bool {
        self.grade.is_none_or(|value| grade != 0 && value == grade)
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

    pub(crate) fn matches_edition(&self, topic: &Topic, edition: &Edition) -> bool {
        self.matches_edition_level(topic, edition)
            && self
                .edition
                .as_ref()
                .is_none_or(|name| name == &edition.name)
            && self
                .volume
                .as_ref()
                .is_none_or(|name| name == &edition.volume)
    }

    pub fn units_for<'a>(&'a self, topic: &'a Topic) -> impl Iterator<Item = &'a str> + 'a {
        let by_textbook = self.edition.is_some() || self.volume.is_some();
        let canonical = (!by_textbook && self.matches_level(topic.grade, &topic.band))
            .then_some(topic.unit.as_str());
        let placements = topic
            .editions
            .iter()
            .filter(move |edition| by_textbook && self.matches_edition(topic, edition));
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
    pub observation_ready: usize,
    pub links: usize,
    pub cross_subject_links: usize,
    pub isolated_topic_ids: Vec<String>,
    pub weakly_connected_components: usize,
    pub largest_component_topics: usize,
    pub subjects: BTreeMap<String, usize>,
    pub subject_coverage: BTreeMap<String, SubjectCoverage>,
    pub target_topics: usize,
    pub target_questions: usize,
    pub target_subjects: usize,
    pub meets_volume_target: bool,
}

impl Coverage {
    pub fn enforce(&self) -> Result<()> {
        if let Some(first) = self.isolated_topic_ids.first() {
            anyhow::bail!(
                "{} 个知识点缺少先修或后续关系，首个为 {first}。完整列表见 isolated_topic_ids",
                self.isolated_topic_ids.len()
            );
        }
        ensure!(self.meets_volume_target, "知识点、题库或学科规模尚未达标");
        Ok(())
    }
}

#[derive(Default, Serialize)]
pub struct SubjectCoverage {
    pub topics: usize,
    pub questions: usize,
    pub diagnostic_questions: usize,
    pub diagnostic_ready: usize,
    pub observation_ready: usize,
    pub linked_topics: usize,
    pub grades: BTreeMap<u8, usize>,
    pub with_edition: usize,
    pub with_page_reference: usize,
    pub with_page_anchored_practice: usize,
}

#[derive(Default, Serialize)]
pub struct VolumeCoverage<'a> {
    subject: &'a str,
    edition: &'a str,
    volume: &'a str,
    registered_topics: usize,
    observation_only: usize,
    with_page_reference: usize,
    with_page_anchored_practice: usize,
    missing_practice_topic_ids: Vec<&'a str>,
}

pub fn normalize(text: &str) -> String {
    text.nfkc()
        .flat_map(char::to_lowercase)
        .filter(|c| c.is_alphanumeric())
        .collect()
}

fn normalize_search_term(text: &str) -> String {
    match text {
        "%" | "％" => "%".into(),
        _ => normalize(text),
    }
}

pub fn normalize_short_text(text: &str, case_sensitive: bool) -> String {
    let normalized = text
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ")
        .replace('’', "'");
    if case_sensitive {
        normalized
    } else {
        normalized.to_lowercase()
    }
}

pub fn normalize_answer(text: &str) -> String {
    text.nfkc()
        .flat_map(char::to_lowercase)
        .filter(|c| !c.is_whitespace())
        .map(|c| if c == '−' { '-' } else { c })
        .collect()
}

pub(crate) const RETIRED_WH_INFINITIVE_TOPIC: &str =
    "english.question-word-plus-infinitive-marks-an-open-decision";
pub(crate) const WH_INFINITIVE_TOPIC: &str =
    "english.question-word-to-infinitive-fit-the-missing-decision";

struct PepPrimaryAppendixBook {
    volume: &'static str,
    grade: u8,
    index_json: &'static str,
    page_url: fn(u8) -> String,
    expression_page: u8,
    expression_groups: usize,
    expression_counts: [u8; 6],
    rows_on_first_page: [u8; 6],
    songs: &'static [(u8, &'static [u8])],
    chants: &'static [(u8, &'static [u8])],
    alphabet_page: Option<u8>,
    pronunciation_pages: &'static [u8],
}

const PEP_THREE_UPPER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "三年级上册",
    grade: 3,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade3-upper-appendices.json"
    ),
    page_url: |page| {
        format!(
            "https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{PEP_THREE_UPPER_ASSET}/transcode/image/{}.jpg",
            page + 5
        )
    },
    expression_page: 89,
    expression_groups: 20,
    expression_counts: [9, 5, 11, 7, 8, 11],
    rows_on_first_page: [9, 5, 11, 0, 0, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (2, &[78]),
        (3, &[78, 79]),
        (4, &[79]),
        (5, &[79]),
        (6, &[79]),
    ],
    chants: &[
        (1, &[80]),
        (1, &[80]),
        (2, &[80]),
        (2, &[80]),
        (2, &[80]),
        (3, &[81]),
        (3, &[81]),
        (4, &[81]),
        (4, &[81]),
        (4, &[81]),
        (5, &[81, 82]),
        (5, &[82]),
        (5, &[82]),
        (6, &[82]),
        (6, &[82]),
        (6, &[82]),
    ],
    alphabet_page: Some(91),
    pronunciation_pages: &[],
};

pub(crate) fn pep_three_lower_page_url(page: u16) -> String {
    match page {
        85 | 87 => format!("{PEP_THREE_LOWER_SCAN}#page={}", page + 6),
        _ => format!(
            "https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{PEP_THREE_LOWER_ASSET}/transcode/image/{}.jpg",
            page + 5
        ),
    }
}

const PEP_THREE_LOWER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "三年级下册",
    grade: 3,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade3-lower-appendices.json"
    ),
    page_url: |page| pep_three_lower_page_url(u16::from(page)),
    expression_page: 87,
    expression_groups: 18,
    expression_counts: [9, 6, 7, 5, 8, 8],
    rows_on_first_page: [9, 6, 7, 0, 0, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (3, &[78]),
        (4, &[78, 79]),
        (5, &[79]),
        (6, &[79]),
    ],
    chants: &[],
    alphabet_page: None,
    pronunciation_pages: &[89, 89, 89, 90, 90],
};

const PEP_FOUR_UPPER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "四年级上册",
    grade: 4,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade4-upper-appendices.json"
    ),
    page_url: |page| {
        format!(
            "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{PEP_FOUR_UPPER_ASSET}/transcode/image/{}.jpg",
            page + 5
        )
    },
    expression_page: 86,
    expression_groups: 21,
    expression_counts: [4, 6, 6, 5, 9, 10],
    rows_on_first_page: [4, 6, 6, 4, 0, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (3, &[78]),
        (4, &[78]),
        (5, &[78, 79]),
        (6, &[79]),
    ],
    chants: &[],
    alphabet_page: None,
    pronunciation_pages: &[],
};

const PEP_FOUR_LOWER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "四年级下册",
    grade: 4,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade4-lower-appendices.json"
    ),
    page_url: |page| {
        format!(
            "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{PEP_FOUR_LOWER_ASSET}/transcode/image/{}.jpg",
            page + 5
        )
    },
    expression_page: 86,
    expression_groups: 18,
    expression_counts: [5, 4, 6, 6, 5, 5],
    rows_on_first_page: [5, 4, 6, 6, 1, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (3, &[78]),
        (4, &[78, 79]),
        (5, &[79]),
        (6, &[79]),
    ],
    chants: &[],
    alphabet_page: None,
    pronunciation_pages: &[88, 88, 88, 89, 89],
};

const PEP_FIVE_UPPER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "五年级上册",
    grade: 5,
    expression_groups: 21,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade5-upper-expressions-and-songs.json"
    ),
    page_url: |page| {
        format!(
            "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{PEP_FIVE_UPPER_ASSET}/transcode/image/{}.jpg",
            page + 5
        )
    },
    expression_page: 87,
    expression_counts: [8, 7, 7, 4, 6, 6],
    rows_on_first_page: [8, 7, 7, 0, 0, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (3, &[78]),
        (4, &[79]),
        (5, &[79]),
        (6, &[79]),
    ],
    chants: &[],
    alphabet_page: None,
    pronunciation_pages: &[],
};

const PEP_FIVE_LOWER_APPENDICES: PepPrimaryAppendixBook = PepPrimaryAppendixBook {
    volume: "五年级下册",
    grade: 5,
    expression_groups: 21,
    index_json: include_str!(
        "../content/textbooks/english-primary-pep-grade5-lower-appendices.json"
    ),
    page_url: |page| format!("{PEP_FIVE_LOWER_PDF}#page={}", page + 6),
    expression_page: 89,
    expression_counts: [7, 8, 6, 6, 8, 9],
    rows_on_first_page: [7, 8, 5, 0, 0, 0],
    songs: &[
        (1, &[78]),
        (2, &[78]),
        (3, &[78, 79]),
        (4, &[79]),
        (5, &[79]),
        (6, &[79, 80]),
    ],
    chants: &[],
    alphabet_page: None,
    pronunciation_pages: &[91, 91, 91, 91, 92, 92, 92],
};

impl Catalog {
    pub(crate) fn canonical_topic_id(id: &str) -> &str {
        if id == RETIRED_WH_INFINITIVE_TOPIC {
            WH_INFINITIVE_TOPIC
        } else {
            id
        }
    }

    pub(crate) fn check_pep_primary_appendices(&self) -> Result<()> {
        for book in [
            &PEP_THREE_UPPER_APPENDICES,
            &PEP_THREE_LOWER_APPENDICES,
            &PEP_FOUR_UPPER_APPENDICES,
            &PEP_FOUR_LOWER_APPENDICES,
            &PEP_FIVE_UPPER_APPENDICES,
            &PEP_FIVE_LOWER_APPENDICES,
        ] {
            self.check_pep_primary_appendix(book)
                .with_context(|| format!("人教版 PEP {}附录", book.volume))?;
        }
        Ok(())
    }

    fn check_pep_primary_appendix(&self, book: &PepPrimaryAppendixBook) -> Result<()> {
        #[derive(Deserialize)]
        struct Expression {
            unit: u8,
            pages: Vec<u8>,
            rows: Vec<u8>,
            chapter: String,
        }

        #[derive(Deserialize)]
        struct UnitActivity {
            unit: u8,
            pages: Vec<u8>,
            chapter: String,
        }

        #[derive(Deserialize)]
        struct Pronunciation {
            page: u8,
            chapter: String,
        }

        #[derive(Deserialize)]
        struct Index {
            pages: BTreeMap<u8, String>,
            expressions: Vec<Expression>,
            songs: Vec<UnitActivity>,
            #[serde(default)]
            chants: Vec<UnitActivity>,
            #[serde(default)]
            pronunciation: Vec<Pronunciation>,
        }

        let index: Index = serde_json::from_str(book.index_json).context("附录索引")?;
        let expected_pages: BTreeSet<_> = book
            .songs
            .iter()
            .chain(book.chants)
            .flat_map(|(_, pages)| pages.iter().copied())
            .chain(book.pronunciation_pages.iter().copied())
            .chain(book.alphabet_page)
            .chain(book.expression_page..=book.expression_page + 1)
            .collect();
        ensure!(
            index.pages.keys().copied().eq(expected_pages)
                && index
                    .pages
                    .iter()
                    .all(|(&page, url)| *url == (book.page_url)(page)),
            "印刷页与教材原页定位不符"
        );

        let mut entries = BTreeMap::new();
        let mut rows = BTreeSet::new();
        for item in &index.expressions {
            ensure!(
                (1..=6).contains(&item.unit),
                "常用表达的单元不符 {}",
                item.chapter
            );
            let first_page_rows = book.rows_on_first_page[usize::from(item.unit - 1)];
            let pages: BTreeSet<_> = item
                .rows
                .iter()
                .map(|&row| book.expression_page + u8::from(row > first_page_rows))
                .collect();
            ensure!(
                !pages.is_empty()
                    && item.rows.iter().all(|&row| rows.insert((item.unit, row)))
                    && pages.into_iter().eq(item.pages.iter().copied()),
                "常用表达的条目或原页不符 {}",
                item.chapter
            );
            ensure!(
                entries
                    .insert(item.chapter.clone(), ("附录常用表达", item.pages[0]))
                    .is_none(),
                "常用表达入口重复 {}",
                item.chapter
            );
        }
        ensure!(
            index.expressions.len() == book.expression_groups
                && rows.iter().copied().eq((1..=6)
                    .zip(book.expression_counts)
                    .flat_map(|(unit, len)| (1..=len).map(move |row| (unit, row)))),
            "常用表达未覆盖各单元的印刷条目"
        );
        ensure!(
            index
                .pronunciation
                .iter()
                .map(|item| item.page)
                .eq(book.pronunciation_pages.iter().copied()),
            "语音小节数不符"
        );
        for (activities, expected, group) in [
            (&index.songs, book.songs, "附录歌曲"),
            (&index.chants, book.chants, "附录歌谣"),
        ] {
            ensure!(activities.len() == expected.len(), "{group}数量不符");
            for (activity, &(unit, pages)) in activities.iter().zip(expected) {
                ensure!(
                    activity.unit == unit
                        && activity.pages == pages
                        && entries
                            .insert(activity.chapter.clone(), (group, pages[0]))
                            .is_none(),
                    "{group}的单元、原页或入口不符 {}",
                    activity.chapter
                );
            }
        }
        if let Some(page) = book.alphabet_page {
            for letter in 'A'..='Z' {
                ensure!(
                    entries
                        .insert(format!("字母 · {letter}"), ("附录字母", page))
                        .is_none(),
                    "字母入口重复 {letter}"
                );
            }
        }
        for item in &index.pronunciation {
            ensure!(
                entries
                    .insert(item.chapter.clone(), ("附录语音", item.page))
                    .is_none(),
                "语音入口重复 {}",
                item.chapter
            );
        }
        for topic in self.topics.values() {
            for scope in &topic.editions {
                if scope.name != "人教版 PEP（三年级起点·新教材）"
                    || scope.volume != book.volume
                    || !matches!(
                        scope.unit.as_deref(),
                        Some("附录常用表达" | "附录歌曲" | "附录语音" | "附录歌谣" | "附录字母")
                    )
                {
                    continue;
                }
                let chapter = scope.chapter.as_deref().context("缺少附录栏目名称")?;
                let (group, page) = entries
                    .remove(chapter)
                    .with_context(|| format!("附录无此栏目或栏目重复 {chapter}"))?;
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    anyhow::bail!("附录需要基础题与迁移题 {chapter}");
                };
                ensure!(
                    scope.grade == Some(book.grade)
                        && scope.band.as_deref() == Some("小学")
                        && scope.unit.as_deref() == Some(group)
                        && scope.reference.as_ref() == index.pages.get(&page)
                        && topic.source == "en-comp-2025"
                        && self
                            .questions
                            .get(basic)
                            .is_some_and(|q| q.topic == topic.id && !q.transfer)
                        && self.questions.get(transfer).is_some_and(|q| {
                            q.topic == topic.id
                                && q.transfer
                                && (!matches!(group, "附录歌曲" | "附录歌谣" | "附录字母")
                                    || q.audio.is_some())
                        }),
                    "附录年级、原页或题组不符 {chapter}"
                );
                if group == "附录字母" {
                    let letter = chapter
                        .strip_prefix("字母 · ")
                        .context("缺少英文字母名称")?
                        .to_ascii_lowercase();
                    ensure!(
                        matches!(&self.questions[basic].key, AnswerKey::Choice { options, correct }
                            if options[*correct] == letter)
                            && matches!(&self.questions[transfer].key, AnswerKey::Text { accepted, case_sensitive: true }
                                if accepted == std::slice::from_ref(&letter)),
                        "字母表题组的大小写答案不符 {chapter}"
                    );
                }
            }
        }
        ensure!(entries.is_empty(), "附录缺少栏目 {entries:?}");
        Ok(())
    }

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
            (
                crate::early_learning::SUBJECT,
                include_str!("../content/subjects/early-learning.json"),
            ),
            (
                "综合实践活动",
                include_str!("../content/subjects/integrated-practice.json"),
            ),
            ("艺术", include_str!("../content/subjects/arts.json")),
            ("艺术", include_str!("../content/subjects/arts-senior.json")),
            (
                "艺术",
                include_str!("../content/subjects/arts-senior-standalone.json"),
            ),
            (
                "体育与健康",
                include_str!("../content/subjects/physical-education.json"),
            ),
            (
                "体育与健康",
                include_str!("../content/subjects/physical-education-senior.json"),
            ),
            ("语文", include_str!("../content/subjects/chinese.json")),
            (
                "英语",
                include_str!("../content/subjects/english-primary.json"),
            ),
            (
                "英语",
                include_str!("../content/subjects/english-junior-grade7.json"),
            ),
            (
                "英语",
                include_str!("../content/subjects/english-junior-grade8.json"),
            ),
            (
                "英语",
                include_str!("../content/subjects/english-junior-grade9.json"),
            ),
            (
                "英语",
                include_str!("../content/subjects/english-senior.json"),
            ),
            (
                "英语",
                include_str!("../content/subjects/english-links.json"),
            ),
            ("日语", include_str!("../content/subjects/japanese.json")),
            ("俄语", include_str!("../content/subjects/russian.json")),
            ("德语", include_str!("../content/subjects/german.json")),
            ("法语", include_str!("../content/subjects/french.json")),
            ("西班牙语", include_str!("../content/subjects/spanish.json")),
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
            ensure!(topic.valid_stage(), "invalid stage for {id}");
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
            let mut observation_ages = BTreeSet::new();
            ensure!(
                topic.observations.iter().all(|observation| {
                    match observation.age_range {
                        Some([3, 4] | [4, 5] | [5, 6]) if topic.grade == 0 => {}
                        None if topic.grade != 0 => {}
                        _ => return false,
                    }
                    observation_ages.insert(observation.age_range)
                        && [
                            &observation.activity,
                            &observation.look_for,
                            &observation.support,
                        ]
                        .into_iter()
                        .all(|text| !text.trim().is_empty())
                }),
                "invalid or duplicate observation for {id}"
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
                    .map(|v| normalize_search_term(v))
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
            ensure!(
                !graph.topics[&question.topic].is_observation_only(),
                "observation-only topic cannot carry a question: {id}"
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
        for topic in graph.topics.values() {
            for edition in &topic.editions {
                let ids = &edition.diagnostic_questions;
                if ids.is_empty() {
                    continue;
                }
                let mut seen = BTreeSet::new();
                let mut modes = BTreeSet::new();
                for id in ids {
                    let question = graph
                        .questions
                        .get(id)
                        .with_context(|| format!("unknown textbook question {id}"))?;
                    ensure!(
                        question.topic == topic.id && !question.preview && seen.insert(id),
                        "invalid textbook question {id} for {}",
                        topic.id
                    );
                    modes.insert(question.transfer);
                }
                ensure!(
                    edition.chapter.is_some() && modes == BTreeSet::from([false, true]),
                    "textbook questions for {} need a chapter and both evidence types",
                    topic.id
                );
            }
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
                link.strength == Strength::Helpful
                    || !(graph.topics[&link.prerequisite].is_observation_only()
                        || graph.topics[&link.unlocks].is_observation_only()),
                "observation-only topics can only have helpful edges: {} -> {}",
                link.prerequisite,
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
            .map(normalize_search_term)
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
                            || (word.len() == 4
                                && word.starts_with('v')
                                && (crate::book_pages::source_pairs(node)
                                    .iter()
                                    .any(|p| p.id.eq_ignore_ascii_case(word))
                                    || crate::book_pages::reference_note(node)
                                        .is_some_and(|n| n.id.eq_ignore_ascii_case(word))))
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

    pub fn volume_coverage(
        &self,
        subject: Option<&str>,
        grade: Option<u8>,
    ) -> Vec<VolumeCoverage<'_>> {
        let mut volumes = BTreeMap::new();
        for topic in self.topics.values() {
            if subject.is_some_and(|name| name != topic.subject) {
                continue;
            }
            // A topic can occur in several chapters or at several review grades in one volume.
            let mut placements = BTreeMap::new();
            for entry in &topic.editions {
                if grade.is_some_and(|grade| !entry.grades(topic.grade).contains(&grade)) {
                    continue;
                }
                let key = (entry.name.as_str(), entry.volume.as_str());
                let (has_page, has_practice) = placements.entry(key).or_insert((false, false));
                if entry.has_page_reference() {
                    *has_page = true;
                    *has_practice |= !entry.diagnostic_questions.is_empty();
                }
            }
            for ((edition, volume), (has_page, has_practice)) in placements {
                let subject = topic.subject.as_str();
                let counts = volumes
                    .entry((subject, edition, volume))
                    .or_insert_with(|| VolumeCoverage {
                        subject,
                        edition,
                        volume,
                        ..VolumeCoverage::default()
                    });
                counts.registered_topics += 1;
                counts.with_page_reference += usize::from(has_page);
                counts.with_page_anchored_practice += usize::from(has_practice);
                if topic.is_observation_only() {
                    counts.observation_only += 1;
                } else if !has_practice {
                    counts.missing_practice_topic_ids.push(&topic.id);
                }
            }
        }
        volumes.into_values().collect()
    }

    pub fn coverage(&self) -> Coverage {
        let mut subjects = BTreeMap::new();
        let mut subject_coverage: BTreeMap<String, SubjectCoverage> = BTreeMap::new();
        let mut isolated_topic_ids = Vec::new();
        for topic in self.topics.values() {
            *subjects.entry(topic.subject.clone()).or_insert(0) += 1;
            let area = subject_coverage.entry(topic.subject.clone()).or_default();
            area.topics += 1;
            if self.incoming.contains_key(&topic.id) || self.outgoing.contains_key(&topic.id) {
                area.linked_topics += 1;
            } else {
                isolated_topic_ids.push(topic.id.clone());
            }
            if topic.grade != 0 {
                *area.grades.entry(topic.grade).or_insert(0) += 1;
            }
            area.with_edition += usize::from(!topic.editions.is_empty());
            area.with_page_reference +=
                usize::from(topic.editions.iter().any(Edition::has_page_reference));
            area.with_page_anchored_practice += usize::from(topic.editions.iter().any(|edition| {
                !edition.diagnostic_questions.is_empty() && edition.has_page_reference()
            }));
            area.observation_ready += usize::from(topic.is_observation_only());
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
        let (weakly_connected_components, largest_component_topics) = self.component_sizes();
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
            observation_ready: subject_coverage
                .values()
                .map(|area| area.observation_ready)
                .sum(),
            links: self.links.len(),
            cross_subject_links,
            isolated_topic_ids,
            weakly_connected_components,
            largest_component_topics,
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

    fn component_sizes(&self) -> (usize, usize) {
        let mut unvisited: BTreeSet<_> = self.topics.keys().map(String::as_str).collect();
        let mut pending = Vec::new();
        let mut components = 0;
        let mut largest = 0;
        while let Some(start) = unvisited.pop_first() {
            components += 1;
            let mut size = 0;
            pending.push(start);
            while let Some(current) = pending.pop() {
                size += 1;
                let before = self
                    .edges(&self.incoming, current)
                    .map(|link| link.prerequisite.as_str());
                let after = self
                    .edges(&self.outgoing, current)
                    .map(|link| link.unlocks.as_str());
                pending.extend(before.chain(after).filter(|id| unvisited.remove(id)));
            }
            largest = largest.max(size);
        }
        (components, largest)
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

    // Read-only tests share the validated catalog. Mutation tests build their own copy.
    fn shared_catalog() -> &'static Catalog {
        static CATALOG: std::sync::OnceLock<Catalog> = std::sync::OnceLock::new();
        CATALOG.get_or_init(|| Catalog::embedded().unwrap())
    }

    #[test]
    fn junior_grade_six_requires_an_explicit_five_four_placement() {
        let graph = shared_catalog();
        let mut topic = graph.topics["civics.school-life-junior-influence"].clone();
        assert!(topic.valid_stage());
        topic
            .editions
            .retain(|e| e.grade == Some(6) && e.band.as_deref() == Some("初中"));
        let original = topic.editions[0].clone();
        topic.editions = vec![original.clone()];
        topic.editions[0].grade = None;
        assert!(!topic.valid_stage());
        topic.editions[0] = original.clone();
        topic.editions[0].band = Some("小学".into());
        assert!(!topic.valid_stage());
        topic.editions[0] = original.clone();
        topic.editions[0].name = "普通版".into();
        assert!(!topic.valid_stage());
        topic.editions[0] = original;
        topic.grade = 5;
        assert!(!topic.valid_stage());
        topic.grade = 6;
        topic.editions.clear();
        assert!(!topic.valid_stage());
        topic.band = "小学".into();
        assert!(topic.valid_stage());
    }

    #[test]
    fn field_lab_activities_keep_their_printed_pages_and_diagnostic_pairs() {
        let graph = shared_catalog();
        let expected = [
            (49, 53, "valley-flow"),
            (51, 55, "profile-stations"),
            (52, 56, "vertical-scale"),
            (291, 289, "map-symbol"),
            (290, 288, "model-dip"),
            (51, 55, "transect-width"),
            (143, 141, "mineral-hardness"),
            (148, 146, "mineral-cleavage"),
            (232, 230, "sedimentary-grains"),
            (266, 264, "metamorphic-bands"),
        ];
        for (printed, pdf, activity) in expected {
            let suffix = format!(".ung-{activity}-basic");
            let basic = graph
                .questions
                .values()
                .find(|q| q.id.ends_with(&suffix))
                .unwrap();
            let topic = &graph.topics[&basic.topic];
            let transfer = format!("{}.ung-{activity}-transfer", topic.id);
            let entry = topic
                .editions
                .iter()
                .find(|e| e.diagnostic_questions.contains(&basic.id))
                .unwrap();
            assert_eq!(
                entry.diagnostic_questions,
                [basic.id.clone(), transfer.clone()]
            );
            assert_eq!(graph.questions[&transfer].topic, topic.id);
            assert!(!basic.transfer && graph.questions[&transfer].transfer);
            assert!(entry.location.starts_with(&format!("印刷第 {printed} 页")));
            assert!(
                entry
                    .reference
                    .as_ref()
                    .unwrap()
                    .ends_with(&format!("#page={pdf}"))
            );
        }
    }

    #[test]
    fn pep_2012_grade_eight_physics_pairs_all_numbered_lessons_with_this_editions_pages() {
        let graph = shared_catalog();
        let book_pdf = "https://huggingface.co/datasets/RainPPR/china-textbook/resolve/main/%E5%88%9D%E4%B8%AD%E7%89%A9%E7%90%86/%E4%BA%BA%E6%95%99%E7%89%882011/%E4%B9%89%E5%8A%A1%E6%95%99%E8%82%B2%E6%95%99%E7%A7%91%E4%B9%A6%C2%B7%E7%89%A9%E7%90%86%E5%85%AB%E5%B9%B4%E7%BA%A7%E4%B8%8A%E5%86%8C.pdf";
        // One independently checked printed page per numbered lesson, in the publisher's order.
        let lessons = [
            ("机械运动", "第1节 长度和时间的测量", 14),
            ("机械运动", "第2节 运动的描述", 17),
            ("机械运动", "第3节 运动的快慢", 20),
            ("机械运动", "第4节 测量平均速度", 23),
            ("声现象", "第1节 声音的产生与传播", 28),
            ("声现象", "第2节 声音的特性", 32),
            ("声现象", "第3节 声的利用", 38),
            ("声现象", "第4节 噪声的危害和控制", 44),
            ("物态变化", "第1节 温度", 49),
            ("物态变化", "第2节 熔化和凝固", 55),
            ("物态变化", "第3节 汽化和液化", 61),
            ("物态变化", "第4节 升华和凝华", 65),
            ("光现象", "第1节 光的直线传播", 72),
            ("光现象", "第2节 光的反射", 74),
            ("光现象", "第3节 平面镜成像", 78),
            ("光现象", "第4节 光的折射", 82),
            ("光现象", "第5节 光的色散", 85),
            ("透镜及其应用", "第1节 透镜", 91),
            ("透镜及其应用", "第2节 生活中的透镜", 95),
            ("透镜及其应用", "第3节 凸透镜成像的规律", 99),
            ("透镜及其应用", "第4节 眼睛和眼镜", 101),
            ("透镜及其应用", "第5节 显微镜和望远镜", 103),
            ("质量与密度", "第1节 质量", 109),
            ("质量与密度", "第2节 密度", 114),
            ("质量与密度", "第3节 测量物质的密度", 118),
            ("质量与密度", "第4节 密度与社会生活", 121),
        ];
        for (unit, lesson, printed) in lessons {
            let reference = format!("{book_pdf}#page={}", printed + 5);
            let activity_prefix = format!("{lesson} · ");
            let found = graph
                .topics
                .values()
                .filter(|t| t.subject == "物理")
                .any(|t| {
                    t.editions.iter().any(|e| {
                        let [basic, transfer] = e.diagnostic_questions.as_slice() else {
                            return false;
                        };
                        e.name == "人教版"
                            && e.volume == "八年级上册"
                            && e.grade == Some(8)
                            && e.unit.as_deref() == Some(unit)
                            && e.chapter
                                .as_deref()
                                .is_some_and(|c| c.starts_with(&activity_prefix))
                            && e.reference.as_deref() == Some(reference.as_str())
                            && !graph.questions[basic].preview
                            && !graph.questions[basic].transfer
                            && graph.questions[basic].topic == t.id
                            && !graph.questions[transfer].preview
                            && graph.questions[transfer].transfer
                            && graph.questions[transfer].topic == t.id
                    })
                });
            assert!(
                found,
                "2012年版 {unit} {lesson} 缺少印刷第{printed}页的独立题组"
            );
        }
    }

    #[test]
    fn completed_books_pair_every_registered_topic_with_its_own_page() {
        enum Pages {
            Pdf(&'static str),
            PublishedPdf(&'static str),
            PdfOrImages(&'static str),
            Images(&'static str),
        }
        use Pages::{Images, Pdf, PdfOrImages, PublishedPdf};

        const SENIOR_CHEMISTRY_STANDARD: &str = "https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf";
        let graph = shared_catalog();
        for (subject, edition, volume, pages, minimum_topics) in [
            (
                "英语",
                "人教版 PEP（三年级起点·新教材）",
                "三年级上册",
                Images("dd6173ba-579a-356e-900c-cb53e152229c.t/zh-CN/1787124944504"),
                45,
            ),
            (
                "技术与工程",
                "人教版普通高中通用技术",
                "选择性必修3 工程设计基础",
                Images("f89ada7a-09df-4892-aaf4-37e016cf0192.t/zh-CN/1772437727055"),
                10,
            ),
            (
                "数学",
                "佐治亚理工学院线性代数（选修拓展）",
                "Interactive Linear Algebra",
                PublishedPdf("https://textbooks.math.gatech.edu/ila/ila.pdf"),
                11,
            ),
            (
                "数学",
                "OpenStax 微积分（选修拓展）",
                "Calculus Volume 1",
                PublishedPdf(
                    "https://assets.openstax.org/oscms-prodcms/media/documents/calculus-volume-1_-_WEB.pdf",
                ),
                14,
            ),
            (
                "数学",
                "人教A版（2003课标选修·历史教材）",
                "选修2-2",
                PublishedPdf(
                    "https://huggingface.co/datasets/RainPPR/china-textbook/resolve/main/%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6/%E4%BA%BA%E6%95%99A%E7%89%882007%E5%B9%B4%E7%89%88/%E4%BA%BA%E6%95%99A%E7%89%88%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E9%80%89%E4%BF%AE2-2.pdf",
                ),
                8,
            ),
            (
                "化学",
                "普通高中化学课程标准（2025年修订）",
                "选修系列1 · 实验化学",
                PublishedPdf(SENIOR_CHEMISTRY_STANDARD),
                37,
            ),
            (
                "化学",
                "普通高中化学课程标准（2025年修订）",
                "选修系列2 · 化学与社会",
                PublishedPdf(SENIOR_CHEMISTRY_STANDARD),
                24,
            ),
            (
                "化学",
                "普通高中化学课程标准（2025年修订）",
                "选修系列3 · 发展中的化学科学",
                PublishedPdf(SENIOR_CHEMISTRY_STANDARD),
                26,
            ),
            (
                "数学",
                "人教版（2011课标）",
                "四年级上册",
                PublishedPdf(
                    "https://www.bairenciai.org/UpLoadFile/Files/2020/1/2/1548282607e4111fe-6.pdf",
                ),
                3,
            ),
            (
                "数学",
                "人教A版",
                "必修 第一册",
                PdfOrImages("6e764703-6e5e-4ea3-9462-34652c2678ef.t/zh-CN/1787023173400"),
                355,
            ),
            (
                "数学",
                "人教A版",
                "必修 第二册",
                PdfOrImages("d296fc79-8d47-4b18-862c-6df49adc2ce0.t/zh-CN/1787023173902"),
                302,
            ),
            (
                "数学",
                "人教A版",
                "选择性必修 第一册",
                PdfOrImages("d0fd2c1f-6b4f-43f0-8229-de0a53b197df.t/zh-CN/1787023174658"),
                194,
            ),
            (
                "历史",
                "统编版",
                "七年级上册",
                PdfOrImages("8fc851b4-28df-4eaa-8e55-08d63dc1fe38.t/zh-CN/1787023048582"),
                88,
            ),
            (
                "数学",
                "人教A版",
                "选择性必修 第二册",
                PdfOrImages("99c1fb5b-d1e0-4238-90b9-a573ab84bf08.t/zh-CN/1787023175148"),
                129,
            ),
            (
                "历史",
                "统编版",
                "七年级下册",
                PdfOrImages("d5b610a4-f7ff-4212-9749-6bebac05ee0f.t/zh-CN/1772437410513"),
                109,
            ),
            (
                "数学",
                "人教A版",
                "选择性必修 第三册",
                PdfOrImages("ffaba6c3-497d-47b0-b91a-784f43625507.t/zh-CN/1787023175649"),
                161,
            ),
            (
                "历史",
                "统编版",
                "八年级上册",
                PdfOrImages("c1becbb7-300c-4ded-9310-f4444788b998.t/zh-CN/1787023049610"),
                116,
            ),
            (
                "英语",
                "人教版 PEP（三年级起点·新教材）",
                "五年级上册",
                PdfOrImages(PEP_FIVE_UPPER_ASSET),
                131,
            ),
            (
                "语文",
                "统编语文（义教修订教材）",
                "五年级上册",
                Images("aabf2e4a-3ceb-4e86-8804-22c10223cc57.t/zh-CN/1787022984543"),
                52,
            ),
            (
                "道德与法治",
                "统编版道德与法治（按2022年版课标修订）",
                "七年级下册",
                PdfOrImages("4e1a2a9e-1e62-451f-a52e-ef99cb4e8bf2.t/zh-CN/1772437481885"),
                33,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "七年级下册",
                Images("81d65033-4cb1-4cf0-ae27-8c367c537c30.t/zh-CN/1772437543699"),
                140,
            ),
            (
                "地理",
                "人教版（2022年课标修订）",
                "八年级上册",
                Images("4e916d49-8495-4606-9a97-672ba6489eb8.t/zh-CN/1787023057647"),
                37,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "八年级上册",
                Images("81264e9e-22bc-4289-8389-13b40433b5ba.t/zh-CN/1787023108645"),
                169,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "九年级上册",
                Images("937a48c1-de81-4cc6-91b2-617cd859de4b.t/zh-CN/1787023108162"),
                264,
            ),
            (
                "历史",
                "统编版",
                "九年级上册",
                PdfOrImages("61a4f9ac-8bc0-437b-bbc2-f2f86d0ae65c.t/zh-CN/1787023049106"),
                117,
            ),
            (
                "物理",
                "人教版（2022课标）",
                "八年级下册",
                Images("aec6de38-33d2-417a-bbdb-e39154a046a9.t/zh-CN/1772437563306"),
                69,
            ),
            (
                "物理",
                "人教版（2022课标）",
                "九年级全一册",
                Images("ed5f6a59-0cc5-47e9-adc3-0033711700ea.t/zh-CN/1787023117476"),
                87,
            ),
            (
                "英语",
                "北师大版高中英语（2019年版）",
                "必修第二册",
                Images("f8c5c17e-8444-4b76-ba3a-5d6a9fce30e1.t/zh-CN/1787023703372"),
                6,
            ),
            (
                "英语",
                "人教版 PEP（三年级起点·新教材）",
                "六年级上册",
                PdfOrImages("9e2878bf-964d-47fb-85ba-937cf61159a5.t/zh-CN/1787124863155"),
                131,
            ),
            (
                "语文",
                "统编语文（义务教育教科书）",
                "五年级下册",
                Images("98172dc9-8fba-4da6-9fae-6a3d1166f038.t/zh-CN/1772437267582"),
                9,
            ),
            (
                "语文",
                "统编语文（2019年审定教材）",
                "五年级下册",
                Images("98172dc9-8fba-4da6-9fae-6a3d1166f038.t/zh-CN/1772437267582"),
                40,
            ),
            (
                "道德与法治",
                "统编版道德与法治",
                "四年级下册",
                Pdf("2e9e59bd-c983-46e2-ad5d-4840ea0a0f5a"),
                7,
            ),
            (
                "道德与法治",
                "统编版道德与法治（国家平台在列过渡册）",
                "四年级下册",
                Pdf("2e9e59bd-c983-46e2-ad5d-4840ea0a0f5a"),
                19,
            ),
            (
                "数学",
                "人教版（旧版）",
                "九年级下册",
                Images("ab188631-292c-455e-8082-e09a0ab4001c.t/zh-CN/1772437544560"),
                140,
            ),
            (
                "地理",
                "人教版（普通高中）",
                "必修第一册",
                Pdf("e2c5fb9c-9a73-4f1a-8fb5-10b1299c7f5c"),
                60,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "必修第三册",
                PdfOrImages("dcd8cc6b-5380-4008-a2d0-a061f24d34dd.t/zh-CN/1787023185024"),
                92,
            ),
            (
                "化学",
                "人教版（2017课标）",
                "必修第一册",
                PdfOrImages("5cd19072-e40d-4a73-8580-7b7ada5d4005.t/zh-CN/1787023188651"),
                70,
            ),
            (
                "生物",
                "人教版（2022课标）",
                "八年级下册",
                PdfOrImages("f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84.t/zh-CN/1772437406622"),
                113,
            ),
            (
                "历史",
                "统编版",
                "选择性必修1 国家制度与社会治理",
                PdfOrImages("7786158e-01d7-4544-a358-5759664c78ea.t/zh-CN/1787023150371"),
                72,
            ),
            (
                "化学",
                "人教版（2017课标）",
                "选择性必修1 化学反应原理",
                PdfOrImages("3502fe81-b23e-4f68-aa3d-7921e7932ec9.t/zh-CN/1787023189994"),
                89,
            ),
            (
                "化学",
                "人教版（2022课标）",
                "九年级下册",
                PdfOrImages("1998204c-f017-4f49-9000-0ba0b93d2a4d.t/zh-CN/1772437569761"),
                58,
            ),
            (
                "生物",
                "人教版（2022课标）",
                "七年级下册",
                PdfOrImages("75de4cf4-9cd3-4e70-8844-cb40ad7c318e.t/zh-CN/1772437405934"),
                135,
            ),
            (
                "地理",
                "人教版（2022年课标修订）",
                "八年级下册",
                Images("f02521c3-69db-4125-ab18-16e2232863ea.t/zh-CN/1772437431300"),
                47,
            ),
            (
                "生物",
                "人教版（2022课标）",
                "八年级上册",
                Images("5a29010d-b2f0-4bf0-9e05-e311168cd929.t/zh-CN/1787023040802"),
                61,
            ),
            (
                "历史",
                "统编版（2018年审定）",
                "九年级下册",
                PdfOrImages("b21d337a-5bd5-4753-a515-013eb789656c.t/zh-CN/1772437411374"),
                129,
            ),
            (
                "地理",
                "人教版（2022年课标修订）",
                "七年级下册",
                Images("8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac.t/zh-CN/1772437430509"),
                40,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "必修第二册",
                Pdf("55baa3cc-156f-4358-8e28-bfa21a864450"),
                69,
            ),
            (
                "化学",
                "人教版（2017课标）",
                "选择性必修3 有机化学基础",
                PdfOrImages("c561d8ee-7c06-4cb1-9a4d-e34036f02d53.t/zh-CN/1787023191014"),
                142,
            ),
            (
                "生物",
                "人教版",
                "选择性必修2 生物与环境",
                PdfOrImages("825baab7-f0ea-4a90-9b4a-513f338e2484.t/zh-CN/1787023133704"),
                68,
            ),
            (
                "历史",
                "统编版",
                "选择性必修2 经济与社会生活",
                PdfOrImages("183e709c-5a7f-44b9-a633-51eb0cd81f0b.t/zh-CN/1787023148858"),
                69,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "七年级上册",
                Images("540ac93d-67fc-4353-9e49-1ef20d02b5a4.t/zh-CN/1787023107563"),
                76,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "三年级下册",
                Images("8666a8bd-a0e7-49aa-ba07-bf419ceead24.t/zh-CN/1772437368975"),
                54,
            ),
            (
                "历史",
                "统编版",
                "选择性必修3 文化交流与传播",
                Images("f2442c65-9148-47ee-9d57-37e6f801fdb4.t/zh-CN/1787023149365"),
                63,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "五年级上册",
                Images("d0d6252f-2233-4f66-9ac9-440638d56fec.t/zh-CN/1787023028106"),
                56,
            ),
            (
                "历史",
                "统编版",
                "中外历史纲要（上）",
                Images("aadd94cd-2d05-4716-aa25-dab70c9fc7a4.t/zh-CN/1787023149873"),
                156,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "一年级下册",
                Images("6bf8ae7e-d987-40b4-8fb3-bbb98fcb50b5.t/zh-CN/1772437367206"),
                49,
            ),
            (
                "历史",
                "统编版",
                "中外历史纲要（下）",
                Images("ec47ff37-71bf-4a88-b4da-f934d0cc40ea.t/zh-CN/1772437687168"),
                140,
            ),
            (
                "历史",
                "英格兰历史遗产保护机构（选修方法读物）",
                "2018年发掘记录手册",
                PublishedPdf(
                    "https://historicengland.org.uk/content/docs/research/historic-england-archaeological-recording-manual-2018/",
                ),
                1,
            ),
            (
                "历史",
                "英格兰历史遗产保护机构（选修方法读物）",
                "历史建筑记录指南",
                PublishedPdf(
                    "https://historicengland.org.uk/images-books/publications/understanding-historic-buildings/heag099-understanding-historic-buildings/",
                ),
                1,
            ),
            (
                "历史",
                "美国国会图书馆（选修教学资料）",
                "动态影像分析工作页",
                PublishedPdf(
                    "https://www.loc.gov/static/programs/teachers/getting-started-with-primary-sources/documents/Analyzing_Motion_Pictures.pdf",
                ),
                1,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "六年级上册",
                Images("845136d4-e27b-4e7e-b9a9-00cadf4f9e20.t/zh-CN/1787023028637"),
                49,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "必修第一册",
                PdfOrImages("708256b6-6f06-4d14-89c7-4df16dfe3b81.t/zh-CN/1787023183495"),
                64,
            ),
            (
                "地理",
                "人教版（普通高中）",
                "必修第二册",
                PdfOrImages("8452d2cf-1a23-4656-84b9-26616cbd2eff.t/zh-CN/1787023154905"),
                51,
            ),
            (
                "地理",
                "人教版（普通高中教科书）",
                "普通高中教科书·地理必修 第二册",
                Images("8452d2cf-1a23-4656-84b9-26616cbd2eff.t/zh-CN/1787023154905"),
                2,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "四年级上册",
                Images("654e3d1e-c995-4340-81c5-abd7881d835b.t/zh-CN/1787023027567"),
                52,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "选择性必修第三册",
                PdfOrImages("2109c25c-2e52-4da3-8ab3-18cbe632ec11.t/zh-CN/1787023186068"),
                72,
            ),
            (
                "化学",
                "人教版（2017课标）",
                "必修第二册",
                PdfOrImages("07f7d663-a867-4eb6-ad39-03b55dbd4a65.t/zh-CN/1787023189490"),
                75,
            ),
            (
                "生物",
                "人教版",
                "选择性必修1 稳态与调节",
                PdfOrImages("ec6ab12c-0b06-43a5-bf62-ee90b619f607.t/zh-CN/1787023133369"),
                65,
            ),
            (
                "生物",
                "人教版（高中选修跨册阅读）",
                "选择性必修1 稳态与调节",
                Images("ec6ab12c-0b06-43a5-bf62-ee90b619f607.t/zh-CN/1787023133369"),
                2,
            ),
            (
                "英语",
                "人教版初中英语（新教材）",
                "九年级上册",
                PdfOrImages("7055a895-2dbd-8b3d-4988-6c357fe5dae1.t/zh-CN/1787125865626"),
                161,
            ),
            (
                "语文",
                "统编语文（普通高中）",
                "必修上册",
                PdfOrImages("b8e9a3fe-dae7-49c0-86cb-d146f883fd8e.t/zh-CN/1787023162466"),
                8,
            ),
            (
                "地理",
                "人教版（普通高中）",
                "选择性必修2 区域发展",
                PdfOrImages("db7e6c9c-44b3-4818-96c6-ce81dabb3cc7.t/zh-CN/1787023156469"),
                36,
            ),
            (
                "道德与法治",
                "统编版道德与法治（按2022年版课标修订）",
                "三年级下册",
                PdfOrImages("298c4008-cc8e-4ab4-ba45-a52c346e7a26.t/zh-CN/1772437270700"),
                25,
            ),
            (
                "数学",
                "人教版（旧版）",
                "五年级下册",
                Images("83339b94-2b33-4a9b-ba0e-026b4fdd4f0e.t/zh-CN/1772437370495"),
                50,
            ),
            (
                "地理",
                "人教版（普通高中）",
                "选择性必修3 资源、环境与国家安全",
                PdfOrImages("f07377f5-2ced-4d59-a59d-fe3b37800ead.t/zh-CN/1787023155925"),
                43,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "选择性必修第二册",
                PdfOrImages("2ee7d7fa-1920-4d37-a179-91d5fd59b8c1.t/zh-CN/1787023185557"),
                70,
            ),
            (
                "化学",
                "人教版（2017课标）",
                "选择性必修2 物质结构与性质",
                PdfOrImages("b82cefe7-d631-4bde-baf9-352ca033cba4.t/zh-CN/1787023190566"),
                67,
            ),
            (
                "生物",
                "人教版",
                "必修2 遗传与进化",
                PdfOrImages("f89f0368-11c8-4a21-a767-a9102c9ce872.t/zh-CN/1787023132973"),
                64,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "三年级上册",
                Images("33c8d495-9862-4e19-aab9-61d2af08608a.t/zh-CN/1787023027022"),
                47,
            ),
            (
                "英语",
                "人教版高中英语（2019年版）",
                "必修第一册",
                Images("8e62f140-1990-411e-8831-59a69bb53c1d.t/zh-CN/1787023199151"),
                60,
            ),
            (
                "物理",
                "人教版（2017课标）",
                "选择性必修第一册",
                PdfOrImages("346c3c04-1663-472c-849e-ff876dcf293f.t/zh-CN/1787023184532"),
                64,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "二年级下册",
                Images("c1897b18-b302-4e8d-9fd4-40915c4b05c2.t/zh-CN/1772437368178"),
                46,
            ),
            (
                "地理",
                "人教版（普通高中）",
                "选择性必修1 自然地理基础",
                PdfOrImages("373d48bd-c1b4-4edd-b148-628713692ba3.t/zh-CN/1787023155422"),
                49,
            ),
            (
                "生物",
                "人教版",
                "必修1 分子与细胞",
                PdfOrImages("9d522562-b529-446c-9b5b-084812beee6e.t/zh-CN/1787291655029"),
                71,
            ),
            (
                "英语",
                "人教版高中英语（2019年版）",
                "必修第二册",
                PdfOrImages("144425f4-87a0-4a3a-82b7-ea7be112856c.t/zh-CN/1787023199684"),
                53,
            ),
            (
                "语文",
                "统编语文（义务教育教科书）",
                "四年级下册",
                PdfOrImages("53d6315e-5f90-42c4-904f-2d4e95fe99ed.t/zh-CN/1772437266852"),
                7,
            ),
            (
                "语文",
                "统编语文（2019年审定教材）",
                "四年级下册",
                PdfOrImages("53d6315e-5f90-42c4-904f-2d4e95fe99ed.t/zh-CN/1772437266852"),
                50,
            ),
            (
                "数学",
                "人教版（旧版）",
                "九年级上册",
                PublishedPdf(
                    "https://cdn.jsdelivr.net/gh/TapXWorld/ChinaTextbook@de89447d696c521cb3873d3224a387271a697323/%E5%88%9D%E4%B8%AD/%E6%95%B0%E5%AD%A6/%E4%BA%BA%E6%95%99%E7%89%88-%E4%BA%BA%E6%B0%91%E6%95%99%E8%82%B2%E5%87%BA%E7%89%88%E7%A4%BE/%E4%B9%9D%E5%B9%B4%E7%BA%A7/%E4%B9%89%E5%8A%A1%E6%95%99%E8%82%B2%E6%95%99%E7%A7%91%E4%B9%A6%C2%B7%E6%95%B0%E5%AD%A6%E4%B9%9D%E5%B9%B4%E7%BA%A7%E4%B8%8A%E5%86%8C.pdf",
                ),
                191,
            ),
            (
                "数学",
                "人教版（2022课标）",
                "二年级上册",
                Images("8cfc5a2a-425c-4b9a-a97c-e78d4a4c1e3a.t/zh-CN/1787023026468"),
                37,
            ),
            (
                "生物",
                "教育部生物学课程标准（地方选修模块建议）",
                "现实生活应用",
                PublishedPdf(
                    "https://cdn.zizzs.com/zixunzhan/%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%E6%97%A5%E5%B8%B8%E4%BF%AE%E8%AE%A2%E7%89%88%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%891762856973305.pdf",
                ),
                7,
            ),
        ] {
            let prefixes = match pages {
                Pdf(id) => vec![format!("https://jks-ai.bdfz.net/pdf/{id}#page=")],
                PublishedPdf(url) => vec![format!("{url}#page=")],
                Images(asset) | PdfOrImages(asset) => {
                    let mut prefixes: Vec<_> = (1..=3)
                        .map(|mirror| format!("https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{asset}/transcode/image/"))
                        .collect();
                    if matches!(pages, PdfOrImages(_)) {
                        let (book_id, _) = asset.split_once(".t/").expect("教材书影路径含资源编号");
                        prefixes.push(format!("https://jks-ai.bdfz.net/pdf/{book_id}#page="));
                    }
                    prefixes
                }
            };
            let mut registered = 0;
            for topic in graph.topics.values().filter(|t| t.subject == subject) {
                let mut entries = topic
                    .editions
                    .iter()
                    .filter(|e| e.name == edition && e.volume == volume)
                    .peekable();
                if entries.peek().is_none() {
                    continue;
                }
                registered += 1;
                assert!(
                    entries.any(|e| {
                        let [basic, transfer, ..] = e.diagnostic_questions.as_slice() else {
                            return false;
                        };
                        e.has_page_reference()
                            && e.reference.as_deref().is_some_and(|r| {
                                prefixes.iter().any(|prefix| r.starts_with(prefix))
                            })
                            && !graph.questions[basic].transfer
                            && graph.questions[transfer].transfer
                            && e.diagnostic_questions.iter().all(|id| {
                                let question = &graph.questions[id];
                                question.topic == topic.id && !question.preview
                            })
                    }),
                    "{volume} 缺少知识点 {} 的本册原页题组",
                    topic.id
                );
            }
            assert!(
                registered >= minimum_topics,
                "{volume} 仅有 {registered} 个在库知识点"
            );
        }
    }

    #[test]
    fn grade_one_upper_math_covers_every_registered_unit_with_scoped_printed_practice() {
        use std::collections::BTreeSet;
        let graph = shared_catalog();
        let sections = [
            (1, "数学游戏"),
            (12, "5以内数的认识和加、减法"),
            (34, "6～10的认识和加、减法"),
            (67, "认识立体图形"),
            (73, "11～20的认识"),
            (88, "20以内的进位加法"),
            (103, "复习与关联"),
        ];
        let mut printed_pages = BTreeSet::new();
        let mut review_pages = BTreeSet::new();
        let mut review_questions = BTreeSet::new();
        let mut covered = BTreeSet::new();
        let mut registered = 0;
        for topic in graph.topics.values().filter(|t| t.subject == "数学") {
            let mut expected_units = BTreeSet::new();
            let mut paired_units = BTreeSet::new();
            for e in topic
                .editions
                .iter()
                .filter(|e| e.name == "人教版（2022课标）" && e.volume == "一年级上册")
            {
                let unit = e.unit.as_deref().unwrap();
                let review = unit == "按页探究与复习 · 数数、加减法与立体图形";
                let page: u16 = if review {
                    let (label, note) = e.location.split_once("）。").expect("复习题缺少平台图号");
                    let (page, image) = label.split_once(" 页（国家平台第 ").unwrap();
                    let page: u16 = page.strip_prefix("教材第 ").unwrap().parse().unwrap();
                    assert!((1..=110).contains(&page));
                    assert_eq!(image, format!("{} 图", page + 5));
                    assert!(!note.trim().is_empty());
                    assert!(
                        e.chapter
                            .as_deref()
                            .unwrap()
                            .contains(&format!(" · 第{page}页 · "))
                    );
                    assert!(review_pages.insert(page), "复习页重复 {page}");
                    page
                } else {
                    expected_units.insert(unit);
                    if e.diagnostic_questions.is_empty() {
                        continue;
                    }
                    let location = e.location.strip_prefix("印刷第 ").unwrap();
                    let (number, suffix) = location.split_once(" 页").unwrap();
                    let page: u16 = number.parse().unwrap();
                    assert!((1..=110).contains(&page));
                    let image_label = format!("（国家平台第 {} 图）。", page + 5);
                    let note = suffix
                        .strip_prefix(" · ")
                        .or_else(|| suffix.strip_prefix(&image_label))
                        .expect("印刷页与平台图号不符或缺少说明");
                    assert!(!note.trim().is_empty());
                    let expected = sections
                        .iter()
                        .rev()
                        .find(|(start, _)| *start <= page)
                        .unwrap()
                        .1;
                    assert_eq!(unit, expected);
                    printed_pages.insert(page);
                    covered.insert(unit);
                    paired_units.insert(unit);
                    page
                };
                assert_eq!(e.grade, Some(1));
                assert!(e.has_page_reference());
                let mut mirrors = if review { 1..=3 } else { 1..=1 };
                assert!(mirrors.any(|mirror| {
                    let url = format!(
                        "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c3e06fe4-c6b3-49cb-8727-4f8ff69bbfbc.t/zh-CN/1787023025887/transcode/image/{}.jpg",
                        page + 5
                    );
                    e.reference.as_deref() == Some(url.as_str())
                }), "原图与页码不符 {} 第{page}页", topic.id);
                let [basic, transfer, ..] = e.diagnostic_questions.as_slice() else {
                    panic!("本页需要基础和迁移题 {}", topic.id)
                };
                if review {
                    assert_eq!(e.diagnostic_questions.len(), 2);
                }
                for (id, kind) in [(basic, false), (transfer, true)] {
                    let q = &graph.questions[id];
                    assert_eq!(q.topic, topic.id);
                    assert_eq!(q.transfer, kind);
                    assert!(!q.preview);
                    if review {
                        let kind = if kind { "transfer" } else { "basic" };
                        assert_eq!(
                            id,
                            &format!("{}.pep-one-upper-chapter-review-p{page}-{kind}", topic.id)
                        );
                        assert!(review_questions.insert(id));
                    }
                }
            }
            if !expected_units.is_empty() {
                assert_eq!(
                    expected_units, paired_units,
                    "该知识点所登记的每个单元均须有原页题组 {}",
                    topic.id
                );
                registered += 1;
            }
        }
        assert!(registered >= 42);
        assert_eq!(review_pages.len(), 63);
        assert_eq!(review_questions.len(), 126);
        assert!(printed_pages.is_disjoint(&review_pages));
        printed_pages.extend(review_pages);
        assert_eq!(printed_pages, (1..=110).collect());
        assert_eq!(
            covered,
            sections.into_iter().map(|(_, unit)| unit).collect()
        );
    }

    #[test]
    fn primary_math_reprints_share_page_specific_practice_across_both_catalog_names() {
        let graph = shared_catalog();
        let names = ["人教版（旧版）", "人教版（2011课标）"];
        let fourth_sections = [
            (7, "四则运算"),
            (18, "观察物体（二）"),
            (22, "运算律"),
            (37, "小数的意义和性质"),
            (62, "三角形"),
            (74, "小数的加法和减法"),
            (84, "图形的运动（二）"),
            (92, "平均数与条形统计图"),
            (102, "营养午餐"),
            (104, "数学广角——鸡兔同笼"),
            (108, "总复习"),
            (118, "附页1"),
            (120, "附页2"),
        ];
        let fourth_units = fourth_sections.map(|(_, unit)| unit);
        let fifth_units = [
            "分数的加法和减法",
            "分数的意义和性质",
            "因数和倍数",
            "图形的运动（三）",
            "怎样通知最快",
            "总复习",
            "折线统计图",
            "探索图形",
            "数学广角——找次品",
            "观察物体（三）",
            "长方体和正方体",
        ];
        let sixth_units = [
            "负数",
            "百分数（二）",
            "生活与百分数",
            "圆柱与圆锥",
            "比例",
            "自行车里的数学",
            "数学广角——鸽巢问题",
            "整理和复习",
        ];
        for (volume, grade, image_root, expected_units, min_topics) in [
            (
                "四年级下册",
                4,
                "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/aa00ab9d-b343-4542-b16d-9c3900b3444b.t/zh-CN/1772437369798/transcode/image/",
                &fourth_units[..],
                56,
            ),
            (
                "五年级下册",
                5,
                "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/83339b94-2b33-4a9b-ba0e-026b4fdd4f0e.t/zh-CN/1772437370495/transcode/image/",
                &fifth_units[..],
                52,
            ),
            (
                "六年级下册",
                6,
                "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8e650f4c-e616-4699-ac0a-4911b22e2f2e.t/zh-CN/1772437371296/transcode/image/",
                &sixth_units[..],
                54,
            ),
        ] {
            let mut units = std::collections::BTreeSet::new();
            let (review_unit, images, expected_pages) = match grade {
                4 => ("按页探究与复习 · 算式、图形与数据", 7..=116, 56),
                5 => ("按页探究与复习 · 倍数、体积、分数与统计", 9..=128, 76),
                6 => ("按页探究与复习 · 负数、柱锥、比例与总复习", 7..=115, 62),
                _ => unreachable!(),
            };
            let asset = image_root
                .split_once("/assets/")
                .unwrap()
                .1
                .split_once(".t/")
                .unwrap()
                .0;
            let pdf_root = format!("https://jks-ai.bdfz.net/pdf/{asset}#page=");
            let mut review_images = std::collections::BTreeSet::new();
            let mut registered_topics = 0;
            for topic in graph.topics.values().filter(|t| t.subject == "数学") {
                let mut registered = false;
                let activities = names.map(|name| {
                    let mut rows = std::collections::BTreeMap::new();
                    for entry in topic
                        .editions
                        .iter()
                        .filter(|e| e.name == name && e.volume == volume)
                    {
                        registered = true;
                        if entry.diagnostic_questions.is_empty() {
                            continue;
                        }
                        assert_eq!(entry.grade, Some(grade));
                        let review = entry.unit.as_deref() == Some(review_unit);
                        let reference = entry.reference.as_deref().unwrap();
                        let pdf = reference.strip_prefix(&pdf_root);
                        let image: u16 = if let Some(number) = pdf {
                            number.parse().unwrap()
                        } else {
                            // The review guides use three mirrors of the same dated textbook asset.
                            let filename = if review {
                                let path = image_root
                                    .strip_prefix("https://r1-ndr.ykt.cbern.com.cn/")
                                    .unwrap();
                                [
                                    "https://r1-ndr.ykt.cbern.com.cn/",
                                    "https://r2-ndr.ykt.cbern.com.cn/",
                                    "https://r3-ndr.ykt.cbern.com.cn/",
                                ]
                                .into_iter()
                                .find_map(|host| reference.strip_prefix(host))
                                .and_then(|asset| asset.strip_prefix(path))
                            } else {
                                reference.strip_prefix(image_root)
                            }
                            .expect("教材资源、版本或图片地址不匹配");
                            filename.strip_suffix(".jpg").unwrap().parse().unwrap()
                        };
                        if pdf.is_some() {
                            let (unit, chapter, prefix) = match (grade, image) {
                                (4, 22) => ("加法运算律", "第三单元 运算律", "印刷第17–18页。"),
                                (4, 31) => {
                                    ("乘法运算律", "第三单元 运算律 · 第26页", "印刷第26页。")
                                }
                                (4, 17) => {
                                    ("四则运算", "解决问题", "印刷第12页（PDF文件第17页）。")
                                }
                                (4, 93) => (
                                    "平均数与条形统计图",
                                    "平均数",
                                    "印刷第88页（PDF文件第93页）。",
                                ),
                                (5, 35) => (
                                    "长方体和正方体",
                                    "长方体的体积",
                                    "印刷第30页（PDF文件第35页）。",
                                ),
                                _ => panic!("未核实的教材页码 {volume} {image}"),
                            };
                            assert_eq!(entry.unit.as_deref(), Some(unit));
                            assert_eq!(entry.chapter.as_deref(), Some(chapter));
                            assert!(entry.location.starts_with(prefix));
                        } else if review {
                            assert!(images.contains(&image));
                            let page = image - 5;
                            assert!(entry.location.starts_with(&format!(
                                "教材第 {page} 页（国家平台第 {image} 图）。"
                            )));
                            assert!(
                                entry
                                    .chapter
                                    .as_deref()
                                    .unwrap()
                                    .contains(&format!(" · 第{page}页 · "))
                            );
                            if name == names[0] {
                                assert!(
                                    review_images.insert(image),
                                    "重复的复习页 {volume} {page}"
                                );
                            }
                        } else {
                            let label = match (grade, image) {
                                (4, 118) => "附页1".to_string(),
                                (4, 120) => "附页2".to_string(),
                                _ => format!("印刷第 {} 页", image.checked_sub(5).unwrap()),
                            };
                            assert!(entry.location.starts_with(&format!("{label} · ")));
                            if grade == 4 {
                                let (first_image, unit) = fourth_sections
                                    .iter()
                                    .rev()
                                    .find(|(n, _)| *n <= image)
                                    .unwrap();
                                if image > 116 {
                                    assert_eq!(image, *first_image, "册末附页图号");
                                }
                                assert_eq!(entry.unit.as_deref(), Some(*unit));
                            }
                        }
                        assert!(entry.has_page_reference());
                        let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                            panic!("原页题组须含基础和迁移两题 {}", topic.id);
                        };
                        for (id, kind) in [(basic, false), (transfer, true)] {
                            let q = &graph.questions[id];
                            assert_eq!(q.topic, topic.id);
                            assert_eq!(q.transfer, kind);
                            assert!(!q.preview);
                        }
                        units.insert(entry.unit.as_deref().unwrap());
                        let previous = rows.insert(
                            entry.chapter.as_deref().unwrap(),
                            (
                                image,
                                &entry.unit,
                                &entry.location,
                                &entry.reference,
                                &entry.reader,
                                basic,
                                transfer,
                            ),
                        );
                        assert!(previous.is_none(), "重复的页码选练入口 {}", topic.id);
                    }
                    rows
                });
                if registered {
                    assert!(!activities[0].is_empty(), "缺少本册原页题组 {}", topic.id);
                    assert_eq!(
                        activities[0], activities[1],
                        "两个册名给出了不同的题组 {}",
                        topic.id
                    );
                    registered_topics += 1;
                }
            }
            if grade == 5 || !review_images.is_empty() {
                assert_eq!(review_images.len(), expected_pages, "{volume} 按页复习缺页");
            }
            assert!(registered_topics >= min_topics);
            for &unit in expected_units {
                assert!(units.contains(unit), "缺少目录板块 {unit}");
            }
        }
    }

    #[test]
    fn primary_science_lessons_keep_their_reviewed_pairs_under_the_original_lesson_filter() {
        const WATER_USE: (&str, &str, u16) = (
            "science.protect-soil-and-water-use-with-evidence",
            "四年级上册",
            63,
        );
        const CHECK_VALVE: (&str, &str, u16) =
            ("science.check-valve-water-one-way", "六年级上册", 34);
        let graph = shared_catalog();
        // These topics originally had only an unpaired entry in another unit
        // or at book level. Keep that entry and verify the actual printed lesson
        // independently against the book's original chapter selector.
        let mut new_lessons = BTreeMap::from([
            (
                ("science.water-absorbs-versus-sits-on-top", "一年级上册", 4),
                (
                    "第1课 “钓鱼”游戏",
                    Some("第四单元 使用工具"),
                    Some("第12课 制作杯垫"),
                ),
            ),
            (
                ("science.look-from-other-side-hidden-part", "一年级下册", 4),
                (
                    "第1课 前后左右",
                    Some("第四单元 制作收纳用具"),
                    Some("第10课 收纳物品"),
                ),
            ),
            (
                ("science.plant-life-sequence-dated-record", "二年级上册", 7),
                ("第2课 谁的植物长得好", None, None),
            ),
            (
                CHECK_VALVE,
                (
                    "第8课 水力发电",
                    Some("第五单元 建造“植物工厂”"),
                    Some("第19课 建造微型“植物工厂”"),
                ),
            ),
        ]);
        // These topics gained their first placement in the volume. A separate
        // topic already supplies the pair under the unqualified lesson title.
        let mut first_placements = BTreeMap::from([
            (
                ("science.waterproof-material-leak-check", "二年级上册", 61),
                "第12课 改进小船",
            ),
            (
                (
                    "science.monitor-a-self-directed-science-learning-plan",
                    "六年级下册",
                    46,
                ),
                "第11课 人类探索宇宙的历程",
            ),
            (
                (
                    "science.sketch-location-assembly-annotation",
                    "四年级下册",
                    59,
                ),
                "第18课 制作日晷",
            ),
            (
                ("science.joint-reinforcement-holds-load", "四年级下册", 61),
                "第18课 制作日晷",
            ),
            (
                ("science.runoff-ground-cover-compare", "六年级上册", 55),
                "第12课 流水对地表形态的影响",
            ),
            (
                (
                    "science.sediment-deposition-current-model",
                    "六年级上册",
                    56,
                ),
                "第12课 流水对地表形态的影响",
            ),
            (
                ("science.hazard-map-route-exposure", "六年级上册", 57),
                "第12课 流水对地表形态的影响",
            ),
            (
                (
                    "science.environment-sign-action-reason-test",
                    "六年级上册",
                    79,
                ),
                "第16课 资源的循环利用",
            ),
            (
                ("science.seed-germination-needs", "四年级上册", 5),
                "第1课 植物的种子",
            ),
            (WATER_USE, "第12课 地球上的水资源"),
        ]);
        for (grade, volume, resource, lessons, offset) in [
            (
                1,
                "一年级下册",
                "e231dd57-90b2-49c3-a82f-a44a72f8e330",
                12,
                5,
            ),
            (
                1,
                "一年级上册",
                "64e96b25-9c23-498a-91da-c63e1ef531c7",
                12,
                5,
            ),
            (
                2,
                "二年级下册",
                "3908f76e-f017-4002-b675-3007005d3b9a",
                12,
                5,
            ),
            (
                2,
                "二年级上册",
                "4fefad7e-ded1-4b6e-8798-4c53f7d18fd3",
                12,
                5,
            ),
            (
                3,
                "三年级下册",
                "92b96caf-648e-4e33-86b7-8ae0045d6087",
                19,
                5,
            ),
            (
                3,
                "三年级上册",
                "514a37c8-107a-42b4-a4e7-b385debef4f2",
                19,
                5,
            ),
            (
                4,
                "四年级下册",
                "00af1648-7893-427d-a8e2-ec26cd73da47",
                18,
                3,
            ),
            (
                4,
                "四年级上册",
                "dc128ba8-658e-4b17-bdc9-f1de1b81d211",
                19,
                5,
            ),
            (
                5,
                "五年级下册",
                "74252724-0655-41e5-80c0-8d7387eb6fad",
                16,
                3,
            ),
            (
                5,
                "五年级上册",
                "e46d4ba6-c572-4fb0-b77d-d8b0e9d5a026",
                19,
                5,
            ),
            (
                6,
                "六年级下册",
                "93aeceec-7684-462b-93d0-4dc12fd4c515",
                14,
                3,
            ),
            (
                6,
                "六年级上册",
                "6782eaa6-91c5-4dd7-925e-a8be66aff00e",
                19,
                5,
            ),
        ] {
            let pdf = format!("https://jks-ai.bdfz.net/pdf/{resource}#page=");
            let mut numbered_lessons = std::collections::BTreeSet::new();
            for topic in graph
                .topics
                .values()
                .filter(|topic| topic.subject == "科学")
            {
                for entry in topic
                    .editions
                    .iter()
                    .filter(|entry| entry.volume == volume && entry.grade == Some(grade))
                {
                    let Some(source_page) = entry
                        .reference
                        .as_deref()
                        .and_then(|url| url.strip_prefix(&pdf))
                    else {
                        continue;
                    };
                    let Some((lesson, activity)) = entry
                        .chapter
                        .as_deref()
                        .and_then(|title| title.split_once(" · "))
                    else {
                        continue;
                    };
                    let Some((number, _)) = lesson
                        .strip_prefix('第')
                        .and_then(|label| label.split_once('课'))
                    else {
                        continue;
                    };
                    let number: usize = number.parse().unwrap();
                    let file_page: u16 = source_page.parse().unwrap();
                    let page = file_page.checked_sub(offset).unwrap();
                    let review_label = entry.location.strip_prefix("2024 年审核通过 · ");
                    let location = review_label.unwrap_or(&entry.location).replace(' ', "");
                    let folio = format!("印刷第{page}页");
                    assert!(
                        page > 0 && location.starts_with(&folio),
                        "{volume} {lesson} 原页定位不一致: {location}, {source_page}"
                    );
                    let key = (topic.id.as_str(), volume, page);
                    let has_page_activity = activity
                        .split_once(" · ")
                        .is_some_and(|(label, _)| label.replace(' ', "") == folio);
                    // V166 ends at the page label without an activity subtitle.
                    let scoped_placement = review_label.is_some()
                        || has_page_activity
                        || (key == WATER_USE && activity == folio);
                    assert!(
                        entry
                            .reader
                            .as_deref()
                            .is_some_and(|url| url.contains(resource))
                    );
                    let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                        panic!("缺少基础或迁移题 {volume} {lesson}");
                    };
                    for (id, role) in [(basic, false), (transfer, true)] {
                        let q = &graph.questions[id];
                        assert_eq!(q.topic, topic.id);
                        assert!(!q.preview && q.transfer == role);
                        if scoped_placement {
                            assert!(
                                q.textbook_only,
                                "{volume} {lesson} 补配题仅应出现在指定原页入口"
                            );
                        }
                    }
                    let supplement = match key {
                        WATER_USE => Some("r760-p63"),
                        CHECK_VALVE => Some("r761-p34"),
                        _ => None,
                    };
                    if let Some(code) = supplement {
                        assert_eq!(basic, &format!("{}.{code}-basic", topic.id));
                        assert_eq!(transfer, &format!("{}.{code}-transfer", topic.id));
                    }
                    let original = new_lessons.remove(&key);
                    let first = first_placements.remove(&key);
                    if let Some(expected) = first.or(original.map(|(lesson, _, _)| lesson)) {
                        assert!(scoped_placement);
                        assert_eq!(lesson, expected);
                        let filter = Filter {
                            subject: Some(topic.subject.clone()),
                            grade: Some(grade),
                            edition: Some(entry.name.clone()),
                            volume: Some(volume.to_owned()),
                            unit: Some(lesson.to_owned()),
                            ..Default::default()
                        };
                        assert!(
                            graph.search(&filter).iter().any(|anchor| {
                                anchor.editions.iter().any(|old| {
                                    filter.matches_edition(anchor, old)
                                        && old.unit == entry.unit
                                        && old.chapter.as_deref() == Some(lesson)
                                        && old.diagnostic_questions.len() == 2
                                })
                            }),
                            "{volume} {lesson} 缺少原课名下的题组"
                        );
                    }
                    if first.is_some() {
                        assert!(original.is_none());
                        assert_eq!(
                            topic
                                .editions
                                .iter()
                                .filter(|other| {
                                    other.name == entry.name
                                        && other.volume == volume
                                        && other.grade == Some(grade)
                                })
                                .count(),
                            1,
                            "{volume} {lesson} 应为该知识点在此册的首次登记"
                        );
                    } else {
                        assert!(
                            topic.editions.iter().any(|old| {
                                if old.name != entry.name
                                    || old.volume != volume
                                    || old.grade != Some(grade)
                                {
                                    return false;
                                }
                                if let Some((_, unit, chapter)) = original {
                                    return old.unit.as_deref() == unit
                                        && old.chapter.as_deref() == chapter
                                        && old.diagnostic_questions.is_empty();
                                }
                                if scoped_placement {
                                    return old.unit == entry.unit
                                        && old.chapter != entry.chapter
                                        && !old.diagnostic_questions.contains(basic)
                                        && !old.diagnostic_questions.contains(transfer);
                                }
                                old.chapter.as_deref() == Some(lesson)
                                    && old.diagnostic_questions.contains(basic)
                                    && old.diagnostic_questions.contains(transfer)
                            }),
                            "{volume} {lesson} 缺少对应的原有课名或单元入口"
                        );
                    }
                    numbered_lessons.insert(number);
                }
            }
            assert!(
                numbered_lessons.into_iter().eq(1..=lessons),
                "{volume} 缺少已定位的课次"
            );
        }
        assert!(
            first_placements.is_empty(),
            "缺少首次登记 {first_placements:?}"
        );
        assert!(new_lessons.is_empty(), "缺少跨单元补配题 {new_lessons:?}");
    }

    #[test]
    fn junior_civics_closing_activities_keep_their_printed_pages_and_question_pairs() {
        let graph = shared_catalog();
        for (volume, pdf, printed_pages, offset) in [
            (
                "七年级上册",
                "https://jks-ai.bdfz.net/pdf/11446212-4b7b-4094-afe3-bd5b4f2b3f0c",
                &[23, 24, 57, 58, 81, 81, 101, 102][..],
                7,
            ),
            (
                "七年级下册",
                "https://jks-ai.bdfz.net/pdf/4e1a2a9e-1e62-451f-a52e-ef99cb4e8bf2",
                &[23, 24, 47, 48, 73, 74, 103, 104][..],
                7,
            ),
            (
                "八年级上册",
                "https://jks-ai.bdfz.net/pdf/5a29b928-d6da-4131-a69e-4c54941f7651",
                &[23, 24, 55, 56, 83, 84, 109, 110][..],
                7,
            ),
            (
                "八年级下册",
                "https://jks-ai.bdfz.net/pdf/f1db2a19-2513-4626-8e6c-275cf549bdf2",
                &[19, 20, 43, 44, 65, 66, 99, 100, 116, 117][..],
                7,
            ),
            (
                "九年级上册",
                "https://jks-ai.bdfz.net/pdf/03d41525-a373-4286-92c3-3f2d7cbe3b79",
                &[27, 28, 65, 66, 83, 84, 106, 107][..],
                7,
            ),
            (
                "九年级下册",
                "https://jks-ai.bdfz.net/pdf/845ceea7-36c6-4db8-b032-998193173585",
                &[9, 15, 21, 26, 32, 39, 46, 52, 60, 65, 72, 79, 85, 90][..],
                5,
            ),
        ] {
            let mut activities = std::collections::BTreeSet::new();
            for topic in graph.topics.values().filter(|t| t.subject == "道德与法治") {
                for entry in topic.editions.iter().filter(|e| e.volume == volume) {
                    let unit = entry.unit.as_deref().unwrap_or_default();
                    if !unit.ends_with(" · 单元思考与行动") && !unit.ends_with(" · 拓展空间")
                    {
                        continue;
                    }
                    let Some(fragment) = entry
                        .reference
                        .as_deref()
                        .and_then(|url| url.strip_prefix(pdf))
                    else {
                        continue;
                    };
                    let file_page: u16 = fragment.strip_prefix("#page=").unwrap().parse().unwrap();
                    let printed = file_page.checked_sub(offset).unwrap();
                    assert!(entry.location.starts_with(&format!("印刷第 {printed} 页")));
                    let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                        panic!("缺少活动题组 {volume} {unit}");
                    };
                    assert_eq!(graph.questions[basic].topic, topic.id);
                    assert_eq!(graph.questions[transfer].topic, topic.id);
                    assert!(!graph.questions[basic].transfer && graph.questions[transfer].transfer);
                    let part = entry.chapter.as_deref().unwrap();
                    let role = if unit.ends_with("拓展空间") {
                        "拓展空间"
                    } else if part.contains(" · 情境思考 · ") {
                        "情境思考"
                    } else {
                        assert!(part.contains(" · 实践活动 · "));
                        "实践活动"
                    };
                    activities.insert((printed, role));
                }
            }
            for (index, &page) in printed_pages.iter().enumerate() {
                let role = if offset == 5 {
                    "拓展空间"
                } else if index % 2 == 0 {
                    "情境思考"
                } else {
                    "实践活动"
                };
                assert!(
                    activities.contains(&(page, role)),
                    "{volume} 第{page}页 {role}"
                );
            }
        }
    }

    #[test]
    fn historical_geography_electives_offer_page_practice_in_every_section() {
        let graph = shared_catalog();
        let mut scans: Vec<serde_json::Value> =
            serde_json::from_str(include_str!("../handoff/R779/scans.json")).unwrap();
        assert_eq!(scans.len(), 202);
        let additions: Vec<serde_json::Value> =
            serde_json::from_str(include_str!("../handoff/R780/pages.json")).unwrap();
        // Three former secondary scans now have their own exercise pair.
        for row in additions.iter().filter(|r| r["book"] == 4) {
            assert!(matches!(row["image"].as_u64(), Some(55 | 57 | 61)));
            scans.push(row.clone());
        }
        assert_eq!(scans.len(), 205);
        // R789 matched the original scans to individual PDF leaves. The offset
        // can change within one volume when a scanned page is missing.
        let files = [
            "67A2E542F0955BDD42B6A3A0E740AC59",
            "484F0A35C528D409EE8F33BEDF5B15EF",
            "E798FC6AFE1FF98C6AF4E1E6E3328B92",
            "1DFBB943AF3E6D6E04AEEBD69CCCFCA2",
            "75656AEE979AF522B835BA1C18A0B0A8",
            "6D32BFC8D7BCB4586ECEB060190270D9",
            "F0398AA8A5038A70DE75EAE50EE1C07E",
        ];
        let mut retained = 0;
        let mut matched = 0;
        let mut pairs = 0;
        let cosmos = [
            (2, "第一章第一节 天体和星空"),
            (15, "第一章第二节 探索宇宙"),
            (24, "第一章第三节 恒星的一生和宇宙的演化"),
            (38, "第二章第一节 太阳和太阳系"),
            (49, "第二章第二节 月球和地月系"),
            (56, "第二章第三节 月相和潮汐变化"),
            (64, "第三章第一节 地球的早期演化和地质年代"),
            (74, "第三章第二节 板块构造学说"),
            (81, "第三章第三节 地表形态的变化"),
        ];
        let planning = [
            (2, "第一章第一节 聚落的形成和发展"),
            (14, "第一章第二节 城市化与城市环境问题"),
            (26, "第二章第一节 城市空间形态及变化"),
            (33, "第二章第二节 城镇布局与协调发展"),
            (39, "第二章第三节 城乡特色景观与传统文化的保护"),
            (46, "第三章第一节 城乡规划的内容及意义"),
            (52, "第三章第二节 城乡土地利用与功能分区"),
            (57, "第三章第三节 城乡规划中的主要产业布局"),
            (66, "第四章第一节 城乡人居环境"),
            (75, "第四章第二节 城乡商业与生活环境"),
            (80, "第四章第三节 城乡公共服务设施与生活环境"),
        ];
        let hazards = [
            (2, "第一章第一节 自然灾害及其影响"),
            (7, "第一章第二节 主要自然灾害的形成与分布"),
            (19, "第一章第三节 人类活动对自然灾害的影响"),
            (25, "第二章第一节 中国自然灾害的特点"),
            (31, "第二章第二节 中国的地质灾害"),
            (38, "第二章第三节 中国的水文灾害"),
            (46, "第二章第四节 中国的气象灾害"),
            (56, "第二章第五节 中国的生物灾害"),
            (63, "第三章第一节 自然灾害的监测与防御"),
            (72, "第三章第二节 自然灾害的救援与救助"),
            (79, "第三章第三节 自然灾害中的自救与互救"),
        ];
        let gis = [
            (2, "第一章第一节 席卷全球的数字化浪潮"),
            (5, "第一章第二节 地理信息技术的发展与应用"),
            (10, "第二章第一节 地图和地图投影"),
            (17, "第二章第二节 不同地图的特点和用途"),
            (24, "第三章第一节 什么是遥感"),
            (30, "第三章第二节 遥感信息的获取和处理"),
            (37, "第三章第三节 遥感图像的目视判读及其在地图编制中的应用"),
            (44, "第四章第一节 什么是GPS"),
            (50, "第四章第二节 GPS的应用与发展"),
            (56, "第五章第一节 什么是GIS"),
            (62, "第五章第二节 GIS的基本功能"),
            (73, "第五章第三节 GIS的数据库及其应用"),
            (80, "第五章第四节 GIS的发展"),
            (84, "第六章第一节 3S技术的集成及其应用"),
            (89, "第六章第二节 中国数字地球的建设"),
        ];
        let environment = [
            (2, "第一章第一节 我们周围的环境"),
            (4, "第一章第二节 当代环境问题的产生及其特点"),
            (11, "第一章第三节 解决环境问题的基本思想"),
            (16, "第二章第一节 水污染及其成因"),
            (22, "第二章第二节 固体废弃物污染及其危害"),
            (27, "第二章第三节 大气污染及其防治"),
            (35, "第三章第一节 人类面临的主要资源问题"),
            (42, "第三章第二节 非可再生资源合理开发利用对策"),
            (54, "第三章第三节 可再生资源的合理利用与保护"),
            (62, "第四章第一节 森林及其保护"),
            (66, "第四章第二节 草地退化及其防治"),
            (69, "第四章第三节 湿地干涸及其恢复"),
            (75, "第四章第四节 生物多样性保护"),
            (79, "第四章第五节 中国区域生态环境问题及其防治途径"),
            (84, "第五章第一节 认识环境管理"),
            (90, "第五章第二节 环境管理的国际合作"),
            (93, "第五章第三节 公众参与"),
        ];
        let marine = [
            (2, "第一章第一节 地球上的海与洋"),
            (5, "第一章第二节 人类对海洋的探索与认识"),
            (10, "第二章第一节 海岸"),
            (15, "第二章第二节 海底地形的分布"),
            (19, "第二章第三节 海底地形的形成"),
            (24, "第三章第一节 海水的温度和盐度"),
            (28, "第三章第二节 海水的运动"),
            (36, "第四章第一节 海—气相互作用及其影响"),
            (41, "第四章第二节 厄尔尼诺和拉尼娜现象"),
            (46, "第五章第一节 海岸带的开发"),
            (52, "第五章第二节 海洋资源的开发利用"),
            (59, "第五章第三节 海洋能的开发利用"),
            (62, "第五章第四节 海洋空间的开发利用"),
            (68, "第六章第一节 海洋自然灾害与防范"),
            (74, "第六章第二节 海洋环境问题与环境保护"),
            (81, "第六章第三节 维护海洋权益，加强国际合作"),
        ];
        let tourism = [
            (2, "第一章第一节 现代旅游"),
            (7, "第一章第二节 现代旅游对区域发展的意义"),
            (14, "第二章第一节 旅游资源的分类与特性"),
            (20, "第二章第二节 旅游资源开发条件的评价"),
            (26, "第二章第三节 我国的旅游资源"),
            (32, "第三章第一节 旅游景观的审美特征"),
            (35, "第三章第二节 旅游景观欣赏的方法"),
            (44, "第三章第三节 中外著名旅游景观欣赏"),
            (54, "第四章第一节 旅游规划"),
            (59, "第四章第二节 旅游开发中的环境保护"),
            (66, "第五章第一节 设计旅游活动"),
            (76, "第五章第二节 参与旅游环境保护"),
        ];
        for (edition, volume, book, sections, last_page, min_topics) in [
            (
                "人教版（2003课标实验教材·历史版本）",
                "选修5 自然灾害与防治",
                5usize,
                &hazards[..],
                83,
                18,
            ),
            (
                "人教版（2003课标实验教材·历史版本）",
                "选修7 地理信息技术应用",
                7usize,
                &gis[..],
                92,
                17,
            ),
            (
                "人教版（历史实验教材）",
                "普通高中课程标准实验教科书 地理 选修6 环境保护",
                6usize,
                &environment[..],
                96,
                19,
            ),
            (
                "人教版（普通高中课程标准实验教科书）",
                "选修4 城乡规划（历史版）",
                4usize,
                &planning[..],
                81,
                25,
            ),
            (
                "人教版普通高中课程标准实验教科书（2005年版）",
                "选修1 宇宙与地球",
                1usize,
                &cosmos[..],
                84,
                30,
            ),
            (
                "人教版普通高中课程标准实验教科书（2005年版）",
                "选修2 海洋地理",
                2usize,
                &marine[..],
                85,
                41,
            ),
            (
                "人教版（普通高中课程标准实验教科书）",
                "选修3 旅游地理（历史版）",
                3usize,
                &tourism[..],
                80,
                43,
            ),
        ] {
            let prefix = format!("https://www.dljs.net/uploads/allimg/rjxx{book}/");
            let mut covered = std::collections::BTreeSet::new();
            let mut topics = 0;
            for topic in graph.topics.values().filter(|t| t.subject == "地理") {
                let mut registered = false;
                let mut paired = false;
                for entry in topic
                    .editions
                    .iter()
                    .filter(|e| e.name == edition && e.volume == volume)
                {
                    registered = true;
                    let reference = entry.reference.as_deref().unwrap();
                    let original = reference.starts_with(&prefix);
                    let page: u8 = if original {
                        let image = reference
                            .strip_prefix(&prefix)
                            .unwrap()
                            .strip_suffix(".jpg")
                            .unwrap()
                            .parse()
                            .unwrap();
                        assert!(matches!((book, image), (3, 76) | (5, 63)));
                        retained += 1;
                        image
                    } else {
                        let page: u8 = entry
                            .location
                            .strip_prefix("印刷第")
                            .unwrap()
                            .split_once("页（PDF第")
                            .unwrap()
                            .0
                            .parse()
                            .unwrap();
                        let leaf = match (book, page) {
                            (1, _) | (5, 73 | 77) | (6, 85) => page,
                            (2, _) | (3, 80) => page + 1,
                            (3, 68..=74) | (6, ..=79) => page + 2,
                            (5, ..=60) => page + 3,
                            (3, ..=62) | (4 | 7, _) => page + 4,
                            (5, 83) | (6, 91) => page - 1,
                            (6, 96) => page - 2,
                            _ => panic!("未核对的地理页码 {volume} 第{page}页"),
                        };
                        let file = files[book - 1];
                        assert_eq!(
                            reference,
                            format!(
                                "https://geo.imnu.edu.cn/system/_content/download.jsp?urltype=news.DownloadAttachUrl&owner=1955392731&wbfileid={file}#page={leaf}"
                            )
                        );
                        assert!(
                            entry
                                .location
                                .starts_with(&format!("印刷第{page}页（PDF第{leaf}页）"))
                        );
                        matched += 1;
                        page
                    };
                    let image_url = if book == 7 {
                        format!("{prefix}{page:02}.jpg")
                    } else {
                        format!("{prefix}{page}.jpg")
                    };
                    let scan = scans
                        .iter()
                        .find(|s| s["reference"].as_str() == Some(image_url.as_str()))
                        .unwrap();
                    assert_eq!(scan["image"].as_u64(), Some(u64::from(page)));
                    assert_eq!(scan["reader"].as_str(), entry.reader.as_deref());
                    if entry.diagnostic_questions.is_empty() {
                        continue;
                    }
                    assert!((sections[0].0..=last_page).contains(&page));
                    let (_, section) = sections
                        .iter()
                        .rev()
                        .find(|(first, _)| *first <= page)
                        .unwrap();
                    assert_eq!(entry.unit.as_deref(), Some(*section));
                    assert_eq!(entry.grade, Some(12));
                    if original {
                        // Only an independently read footer can supply the print label.
                        let tag = if let Some(folio) = scan["printed"].as_u64() {
                            assert!(scan["footer"].as_str().is_some_and(|s| !s.is_empty()));
                            format!("印刷第{folio}页（入口书影页脚） · ")
                        } else {
                            String::new()
                        };
                        assert!(
                            entry
                                .location
                                .starts_with(&format!("{tag}电子书影第{page}页（按文件编号定位"))
                        );
                    }
                    assert!(
                        entry
                            .chapter
                            .as_deref()
                            .unwrap()
                            .contains(&format!(" · 书影{page} · "))
                    );
                    assert!(entry.has_page_reference());
                    let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                        panic!("原页题组应有基础和迁移两题 {}", topic.id);
                    };
                    if original {
                        assert_eq!(basic, &format!("{}.q1", topic.id));
                        assert_eq!(transfer, &format!("{}.q3", topic.id));
                    }
                    pairs += 1;
                    for (id, kind) in [(basic, false), (transfer, true)] {
                        let question = &graph.questions[id];
                        assert_eq!(question.topic, topic.id);
                        assert_eq!(question.transfer, kind);
                        assert!(!question.preview);
                    }
                    covered.insert(*section);
                    paired = true;
                }
                if registered {
                    assert!(paired, "缺少本册原页题组 {}", topic.id);
                    topics += 1;
                }
            }
            assert!(topics >= min_topics, "{volume}");
            assert_eq!(covered.len(), sections.len(), "{volume}");
        }
        assert_eq!((matched, retained, pairs), (330, 5, 204));
    }

    #[test]
    fn older_grade_nine_math_index_links_each_term_to_a_separate_question_pair() {
        let graph = shared_catalog();
        let mut entries = std::collections::BTreeMap::new();
        let mut basic_questions = std::collections::BTreeSet::new();
        for topic in graph.topics.values().filter(|t| t.subject == "数学") {
            for entry in topic.editions.iter().filter(|e| {
                e.name == "人教版（旧版）"
                    && e.volume == "九年级上册"
                    && e.unit.as_deref() == Some("部分中英文词汇索引")
            }) {
                let title = entry.chapter.as_deref().unwrap();
                let term = title.split(" · ").nth(1).unwrap();
                assert!(entry.reference.as_deref().unwrap().ends_with("#page=161"));
                let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                    panic!("索引词条缺少双题 {term}");
                };
                assert!(basic_questions.insert(basic));
                assert!(graph.questions[basic].textbook_only);
                for (id, kind) in [(basic, false), (transfer, true)] {
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, kind);
                    assert!(!question.preview);
                }
                assert!(entries.insert(term, entry.location.as_str()).is_none());
            }
        }
        for (term, printed) in [
            ("一元二次方程", 3),
            ("根", 3),
            ("二次函数", 29),
            ("旋转", 59),
            ("中心对称", 64),
            ("中心对称图形", 67),
            ("圆", 79),
            ("圆心", 79),
            ("半径", 79),
            ("弦", 80),
            ("直径", 80),
            ("弧", 80),
            ("半圆", 80),
            ("圆心角", 83),
            ("圆周角", 85),
            ("外接圆", 94),
            ("外心", 94),
            ("切线", 96),
            ("内切圆", 100),
            ("内心", 100),
            ("随机事件", 128),
            ("概率", 130),
        ] {
            assert!(entries[term].contains(&format!("正文第 {printed} 页")));
        }
        assert_eq!(entries.len(), 22);
    }

    #[test]
    fn fourth_grade_chinese_legacy_name_remains_available_in_the_2019_edition() {
        let graph = shared_catalog();
        let volume = "四年级下册";
        let legacy = "统编语文（义务教育教科书）";
        let canonical = "统编语文（2019年审定教材）";
        let book_id = "53d6315e-5f90-42c4-904f-2d4e95fe99ed";
        let mut matched = 0;
        for topic in graph
            .topics
            .values()
            .filter(|topic| topic.subject == "语文")
        {
            let has_book = |name: &str| {
                topic.editions.iter().any(|e| {
                    e.volume == volume
                        && e.name == name
                        && e.reference.as_deref().is_some_and(|r| r.contains(book_id))
                        && e.has_page_reference()
                        && !e.diagnostic_questions.is_empty()
                })
            };
            if has_book(legacy) {
                assert!(has_book(canonical), "2019年审定本缺少 {}", topic.id);
                matched += 1;
            }
        }
        assert!(matched >= 7);
    }

    #[test]
    fn fourth_grade_math_review_and_optional_puzzle_keep_their_printed_pages() {
        let graph = shared_catalog();
        let base = "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/654e3d1e-c995-4340-81c5-abd7881d835b.t/zh-CN/1787023027567/transcode/image";
        for (topic, section, printed) in [
            ("math.two-step-intermediate-quantity", "复习与关联", 110),
            (
                "math.locate-a-map-point-by-cross-checking-two-location-clues",
                "复习与关联",
                113,
            ),
            (
                "math.list-two-type-combinations-with-a-fixed-total-and-one-change-per-row",
                "数学广角：鸡兔同笼（选学）",
                118,
            ),
            (
                "math.derive-the-number-of-replacements-from-an-all-one-type-baseline",
                "数学广角：鸡兔同笼（选学）",
                119,
            ),
            (
                "math.bundle-shared-portions-before-checking-person-and-item-totals",
                "数学广角：鸡兔同笼（选学）",
                119,
            ),
            (
                "math.start-from-a-mixed-trial-and-choose-which-kind-to-replace",
                "数学广角：鸡兔同笼（选学）",
                119,
            ),
        ] {
            let entry = graph.topics[topic]
                .editions
                .iter()
                .find(|entry| {
                    entry.name == "人教版（2022课标）"
                        && entry.volume == "四年级上册"
                        && entry.unit.as_deref() == Some(section)
                        && entry.reference.as_deref()
                            == Some(&format!("{base}/{}.jpg", printed + 5))
                })
                .expect("期末复习和选学的条目应保留在自己的原页");
            assert_eq!(entry.grade, Some(4));
            assert!(entry.location.contains(&format!("印刷第 {printed} 页")));
            let [basic, transfer] = entry.diagnostic_questions.as_slice() else {
                panic!("{topic} 缺少原页基础题或迁移题");
            };
            for (id, is_transfer) in [(basic, false), (transfer, true)] {
                let question = &graph.questions[id];
                assert_eq!(question.topic, topic);
                assert_eq!(question.transfer, is_transfer);
                assert!(!question.preview);
            }
        }
    }

    #[test]
    fn senior_math_completed_books_keep_each_glossary_page_and_distinct_question_pairs() {
        let graph = shared_catalog();
        let mut entries = BTreeSet::new();
        let mut questions = BTreeSet::new();
        let first = "6e764703-6e5e-4ea3-9462-34652c2678ef";
        let second = "d296fc79-8d47-4b18-862c-6df49adc2ce0";
        let selective = "d0fd2c1f-6b4f-43f0-8229-de0a53b197df";
        for (volume, book_id, grade, printed, pdf_page, expected) in [
            ("必修 第一册", first, 10, 258, 265, 28),
            ("必修 第一册", first, 10, 259, 266, 18),
            ("必修 第二册", second, 10, 269, 276, 27),
            ("必修 第二册", second, 10, 270, 277, 25),
            ("选择性必修 第一册", selective, 11, 147, 152, 29),
            (
                "选择性必修 第二册",
                "99c1fb5b-d1e0-4238-90b9-a573ab84bf08",
                11,
                105,
                110,
                14,
            ),
            (
                "选择性必修 第三册",
                "ffaba6c3-497d-47b0-b91a-784f43625507",
                11,
                147,
                152,
                28,
            ),
        ] {
            let reference = format!("https://jks-ai.bdfz.net/pdf/{book_id}#page={pdf_page}");
            let mut count = 0;
            for topic in graph.topics.values().filter(|t| t.subject == "数学") {
                for edition in topic.editions.iter().filter(|e| {
                    e.name == "人教A版"
                        && e.volume == volume
                        && e.unit.as_deref() == Some("部分中英文词汇索引")
                        && e.reference.as_deref() == Some(&reference)
                }) {
                    assert_eq!(edition.grade, Some(grade));
                    assert!(
                        edition
                            .location
                            .starts_with(&format!("印刷第 {printed} 页"))
                    );
                    assert!(entries.insert((volume, edition.chapter.as_deref().unwrap())));
                    let [basic, transfer] = edition.diagnostic_questions.as_slice() else {
                        panic!("词条缺少两道配套练习");
                    };
                    for (id, is_transfer) in [(basic, false), (transfer, true)] {
                        assert!(questions.insert(id));
                        assert_eq!(graph.questions[id].topic, topic.id);
                        assert_eq!(graph.questions[id].transfer, is_transfer);
                    }
                    count += 1;
                }
            }
            assert_eq!(count, expected, "印刷第 {printed} 页词条数");
        }
    }

    #[test]
    fn junior_history_books_keep_page_specific_pairs_for_each_lesson_and_chronology_page() {
        let graph = shared_catalog();
        let books = [
            (
                "七年级上册",
                7,
                21,
                124..=125,
                "8fc851b4-28df-4eaa-8e55-08d63dc1fe38",
            ),
            (
                "七年级下册",
                7,
                22,
                132..=133,
                "d5b610a4-f7ff-4212-9749-6bebac05ee0f",
            ),
            (
                "八年级上册",
                8,
                22,
                138..=140,
                "c1becbb7-300c-4ded-9310-f4444788b998",
            ),
            (
                "八年级下册",
                8,
                24,
                146..=148,
                "c91cf483-b7ca-4ab5-a9c8-7e64a90158ac",
            ),
            (
                "九年级上册",
                9,
                22,
                126..=128,
                "61a4f9ac-8bc0-437b-bbc2-f2f86d0ae65c",
            ),
            (
                "九年级下册",
                9,
                23,
                109..=110,
                "b21d337a-5bd5-4753-a515-013eb789656c",
            ),
        ];
        for (volume, grade, last_lesson, chronology_pages, book) in books {
            let prefix = format!("https://jks-ai.bdfz.net/pdf/{book}#page=");
            let mut lessons = BTreeSet::new();
            let mut chronology = BTreeSet::new();
            for topic in graph.topics.values().filter(|t| t.subject == "历史") {
                for e in topic
                    .editions
                    .iter()
                    .filter(|e| e.volume == volume && e.grade == Some(grade))
                {
                    let Some(file_page) = e
                        .reference
                        .as_deref()
                        .and_then(|url| url.strip_prefix(&prefix))
                        .and_then(|n| n.parse::<usize>().ok())
                    else {
                        continue;
                    };
                    let Some(printed) = file_page.checked_sub(5) else {
                        continue;
                    };
                    let Some(unit) = e.unit.as_deref() else {
                        continue;
                    };
                    let [basic, transfer] = e.diagnostic_questions.as_slice() else {
                        continue;
                    };
                    if !e.location.starts_with(&format!("印刷第 {printed} 页"))
                        || !e
                            .chapter
                            .as_deref()
                            .is_some_and(|ch| ch.starts_with(&format!("{unit} · ")))
                        || graph.questions[basic].transfer
                        || !graph.questions[transfer].transfer
                    {
                        continue;
                    }
                    if let Some(number) = unit
                        .strip_prefix('第')
                        .and_then(|rest| rest.split_once('课'))
                        .and_then(|(n, _)| n.parse::<usize>().ok())
                    {
                        lessons.insert(number);
                    } else if unit.starts_with("附录") && unit.contains("大事年表") {
                        chronology.insert(printed);
                    }
                }
            }
            assert_eq!(lessons, (1..=last_lesson).collect(), "{volume}课次");
            for page in chronology_pages {
                assert!(chronology.contains(&page), "{volume}年表第{page}页");
            }
        }
    }

    #[test]
    fn civics_historical_fifth_grade_activities_keep_their_own_edition_and_pages() {
        let graph = shared_catalog();
        for (chapter, printed) in [
            ("第3课 主动拒绝烟酒与毒品", 25),
            ("第5课 协商决定班级事务", 38),
            ("第7课 中华民族一家亲", 60),
            ("第9课 古代科技 耀我中华", 80),
        ] {
            let entry = graph
                .topics
                .values()
                .filter(|t| t.subject == "道德与法治")
                .flat_map(|t| &t.editions)
                .find(|e| {
                    e.name.contains("2019年版，历史教材补证")
                        && e.grade == Some(5)
                        && e.volume == "五年级上册"
                        && e.unit.as_deref() == Some(chapter)
                        && e.location.starts_with(&format!("印刷第 {printed} 页"))
                        && e.diagnostic_questions.len() == 2
                })
                .unwrap();
            assert!(
                entry
                    .reference
                    .as_deref()
                    .unwrap()
                    .ends_with(&format!("#page={}", printed + 3))
            );
            let questions = &entry.diagnostic_questions;
            assert!(!graph.questions[&questions[0]].transfer);
            assert!(graph.questions[&questions[1]].transfer);
        }
    }

    #[test]
    fn civics_textbook_lessons_offer_exercises_on_the_correct_printed_pages() {
        let graph = shared_catalog();
        let books: &[(u8, &str, &str, usize, &[usize])] = &[
            (
                1,
                "一年级上册",
                "bdc00134-465d-454b-a541-dcd0cec4d86e",
                5,
                &[
                    2, 6, 10, 14, 18, 22, 25, 29, 34, 37, 41, 44, 48, 52, 55, 58, 61,
                ],
            ),
            (
                1,
                "一年级下册",
                "1e04e52e-41df-4689-b12a-f3b7315a4243",
                5,
                &[
                    2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 41, 45, 50, 54, 57, 60, 63,
                ],
            ),
            (
                2,
                "二年级上册",
                "cfdc0cbb-d23a-4b1d-ab28-a4d59b991dc6",
                5,
                &[
                    2, 6, 9, 13, 18, 22, 26, 29, 34, 38, 41, 45, 50, 54, 58, 62, 66,
                ],
            ),
            (
                2,
                "二年级下册",
                "9d7e48c5-1d0c-4bad-99b6-d30f6f6d5d07",
                5,
                &[
                    2, 5, 9, 12, 16, 20, 24, 28, 32, 36, 39, 42, 46, 50, 54, 58, 62,
                ],
            ),
            (
                3,
                "三年级上册",
                "87b8e557-b0b8-4456-ab8d-9d48bbdf302c",
                5,
                &[2, 6, 14, 24, 30, 36, 42, 49, 55, 62, 68, 73, 79, 88],
            ),
            (
                3,
                "三年级下册",
                "298c4008-cc8e-4ab4-ba45-a52c346e7a26",
                5,
                &[2, 9, 14, 20, 25, 32, 37, 42, 50, 56, 62, 70, 78],
            ),
            (
                4,
                "四年级上册",
                "d0b4fc66-7de6-4e81-b965-7cc6f34a48be",
                5,
                &[2, 9, 15, 22, 27, 35, 42, 48, 54, 62, 71, 78, 85],
            ),
            (
                4,
                "四年级下册",
                "2e9e59bd-c983-46e2-ad5d-4840ea0a0f5a",
                5,
                &[2, 10, 18, 28, 36, 44, 52, 58, 64, 72, 82, 90, 96],
            ),
            (
                5,
                "五年级上册",
                "5f380546-7207-4ac7-b3e0-1f66dc9fd575",
                5,
                &[2, 8, 13, 19, 24, 30, 35, 40, 47, 53, 58, 63, 69, 75],
            ),
            (
                5,
                "五年级下册",
                "b0d10d30-4837-452d-9221-599f230d237e",
                3,
                &[2, 10, 16, 22, 28, 34, 44, 52, 58, 66, 76, 86, 96],
            ),
            (
                6,
                "六年级上册",
                "c6ce4c92-b125-48cb-9b5b-4d336f28f242",
                5,
                &[2, 8, 12, 18, 24, 31, 36, 40, 45, 52, 58, 64],
            ),
            (
                6,
                "六年级下册",
                "4c7f4f5d-ff5a-47db-98be-92d38009172a",
                3,
                &[2, 12, 20, 28, 36, 44, 50, 58, 66, 74, 82],
            ),
        ];
        for &(grade, volume, book_id, pdf_prefix_pages, starts) in books {
            let lessons = 1..starts.len();
            let edition = if matches!(volume, "四年级下册" | "五年级下册" | "六年级下册")
            {
                "统编版道德与法治（国家平台在列过渡册）"
            } else {
                "统编版道德与法治（按2022年版课标修订）"
            };
            // Unit introductions precede the first numbered lesson in each unit.
            // They must never satisfy the coverage requirement for that lesson.
            let openers: &[usize] = match volume {
                "一年级下册" | "二年级上册" => &[1, 17, 33, 49],
                "二年级下册" => &[1, 15, 31, 45],
                "三年级上册" => &[1, 23, 41, 61],
                "三年级下册" => &[1, 13, 31, 49],
                "四年级上册" => &[1, 21, 41, 61],
                "五年级上册" => &[1, 23, 39, 57],
                "六年级上册" => &[1, 17, 35, 51],
                _ => &[],
            };
            let mut introductions = BTreeSet::new();
            let mut selections = BTreeSet::new();
            let mut covered = BTreeSet::new();
            for topic in graph.topics.values().filter(|t| t.subject == "道德与法治") {
                for entry in topic.editions.iter().filter(|entry| {
                    entry.volume == volume
                        && entry.name == edition
                        && !entry.diagnostic_questions.is_empty()
                }) {
                    let unit = entry.unit.as_deref().unwrap();
                    let lesson = [Some(unit), entry.chapter.as_deref()]
                        .into_iter()
                        .flatten()
                        .find_map(|label| {
                            let (number, _) = label.strip_prefix('第')?.split_once('课')?;
                            number.parse::<usize>().ok()
                        });
                    let reference = entry.reference.as_deref().unwrap();
                    let anchor = if let Some((source, page)) = reference.split_once("#page=") {
                        assert!(source.ends_with(book_id), "{volume} {unit}");
                        page
                    } else {
                        let (asset, file) = reference.split_once("/transcode/image/").unwrap();
                        let revision = (1..=3)
                            .find_map(|mirror| {
                                asset.strip_prefix(&format!(
                                    "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{book_id}.t/zh-CN/"
                                ))
                            })
                            .expect("书影须属于本册国家平台资源");
                        assert!(
                            !revision.is_empty() && revision.bytes().all(|b| b.is_ascii_digit())
                        );
                        file.strip_suffix(".jpg").unwrap()
                    };
                    let printed = anchor
                        .parse::<usize>()
                        .unwrap()
                        .checked_sub(pdf_prefix_pages)
                        .unwrap();
                    assert_eq!(entry.grade, Some(grade));
                    let location: String = entry.location.split_whitespace().collect();
                    if volume == "六年级下册" && unit.ends_with(" · 分册选练") {
                        // Supplements never count toward the required numbered lessons.
                        let chapter = entry.chapter.as_deref().unwrap();
                        let file = printed + pdf_prefix_pages;
                        assert!(selections.insert(file));
                        if matches!(file, 87 | 88) {
                            let map = if file == 87 {
                                "世界地形图"
                            } else {
                                "世界的国家和地区图"
                            };
                            assert!(
                                chapter
                                    .starts_with(&format!("附图·{map} · 附图（文件第{file}页）"))
                            );
                            assert!(location.starts_with(&format!(
                                "附图（原件无印刷页码，PDF文件第{file}页）。"
                            )));
                        } else {
                            let n = chapter
                                .strip_prefix('第')
                                .unwrap()
                                .split_once('课')
                                .unwrap()
                                .0
                                .parse::<usize>()
                                .unwrap();
                            assert!(
                                lessons.contains(&n)
                                    && (starts[n - 1]..starts[n]).contains(&printed)
                            );
                            assert!(location.starts_with(&format!("印刷第{printed}页")));
                        }
                    } else if let Some(lesson) = lesson {
                        assert!(lessons.contains(&lesson), "{volume} {unit}");
                        assert!(printed >= starts[lesson - 1]);
                        assert!(
                            printed < starts[lesson],
                            "{volume} {unit} 印刷第 {printed} 页"
                        );
                        assert!(
                            location.contains(&format!("印刷第{printed}页"))
                                || (volume == "一年级下册"
                                    && location.starts_with(&format!(
                                        "教材第{printed}页（PDF文件第{}页）。",
                                        printed + pdf_prefix_pages
                                    ))),
                            "{volume} {unit} 页码说明与原图不符：{}",
                            entry.location
                        );
                        covered.insert(lesson);
                    } else {
                        let index = openers
                            .iter()
                            .position(|&page| page == printed)
                            .unwrap_or_else(|| panic!("{volume} {unit} 第{printed}页缺少编号课名"));
                        let heading = ["第一单元", "第二单元", "第三单元", "第四单元"][index];
                        let file = printed + pdf_prefix_pages;
                        let chapter = entry.chapter.as_deref().unwrap();
                        assert!(starts.contains(&(printed + 1)));
                        assert!(
                            unit.starts_with(heading)
                                || (volume == "一年级下册"
                                    && unit == "看图说一说 · 我的选择与行动"
                                    && chapter.starts_with(heading)
                                    && chapter.contains(&format!("单元导页第{printed}页")))
                        );
                        assert!(
                            chapter.starts_with(heading)
                                || chapter.contains("单元导读")
                                || chapter.starts_with("单元导语")
                        );
                        assert!(
                            (location.starts_with(&format!(
                                "目录所列第{printed}页（国家平台第{file}图）"
                            )) && location.contains("单元扉页"))
                                || (volume == "三年级上册" && location.starts_with(&format!(
                                    "第{printed}页（整册PDF第{file}页，单元首页未见印刷号，按目录和相邻正文定位）"
                                )))
                                || (volume == "一年级下册" && location.starts_with(&format!(
                                    "教材第{printed}页（PDF文件第{file}页）。本页无明印页码，依目录和相邻页面核序。"
                                )))
                                || location.starts_with(&format!(
                                    "单元首页序{printed}（据目录，国家平台第{file}图）"
                                ))
                                || location.starts_with(&format!(
                                    "文件第{file}页（原件无印刷页码，单元导语，页序{printed}）"
                                ))
                                || location.starts_with(&format!(
                                    "第{printed}页（国家平台第{file}图），单元首页"
                                )),
                            "{volume} {unit} 扉页与原图不符：{}",
                            entry.location
                        );
                        introductions.insert(printed);
                    }
                    // 原页阅读与情境判断可以共用一页，每组仍须基础题在前、迁移题在后。
                    let questions = &entry.diagnostic_questions;
                    assert!(
                        !questions.is_empty() && questions.len() % 2 == 0,
                        "{volume} {unit} 缺少基础题或迁移题"
                    );
                    let mut seen = std::collections::BTreeSet::new();
                    for (index, id) in questions.iter().enumerate() {
                        assert!(seen.insert(id), "{volume} {unit} 重复题号 {id}");
                        let question = &graph.questions[id];
                        assert_eq!(question.transfer, index % 2 == 1, "{volume} {unit} {id}");
                        assert_eq!(question.topic, topic.id);
                    }
                }
            }
            if matches!(volume, "三年级上册" | "四年级上册") || !introductions.is_empty()
            {
                assert_eq!(introductions, openers.iter().copied().collect(), "{volume}");
            }
            if volume == "六年级下册" {
                assert_eq!(selections.len(), 62);
                assert!(selections.contains(&56) && selections.contains(&62));
                assert!(selections.contains(&87) && selections.contains(&88));
            }
            assert_eq!(covered, lessons.collect(), "{volume}");
        }
    }

    #[test]
    fn russian_textbooks_keep_curriculum_evidence_for_shared_topics() {
        let graph = shared_catalog();
        crate::languages::check(graph).unwrap();
        crate::languages::check_russian_grade8_upper(graph).unwrap();
        crate::standards::check(graph).unwrap();
        crate::languages::check_russian_senior_required1(graph).unwrap();
        crate::languages::check_russian_senior_required2(graph).unwrap();
        crate::languages::check_russian_senior_required3(graph).unwrap();
        crate::languages::check_russian_senior_selective1(graph).unwrap();
        crate::languages::check_russian_senior_selective2(graph).unwrap();
        crate::languages::check_russian_senior_selective3(graph).unwrap();
        crate::languages::check_russian_senior_selective4(graph).unwrap();
    }

    #[test]
    fn edition_page_references_require_a_page_or_an_identifiable_scan() {
        let mut edition: Edition = serde_json::from_value(serde_json::json!({
            "name": "测试版", "volume": "上册", "location": "第二章"
        }))
        .unwrap();
        assert!(!edition.has_page_reference());
        for (url, location, expected) in [
            ("https://example.org/book#page=21", "第二章", true),
            ("https://example.org/book#page=002", "第二章", true),
            (
                "https://example.org/book.pdf#page=3&zoom=90",
                "第二章",
                true,
            ),
            ("https://example.org/book#page=0", "第二章", false),
            ("https://example.org/book#page=3a", "第二章", false),
            ("https://example.org/book.pdf", "印刷第 12 页", false),
            (
                "https://example.org/transcode/image/17.jpeg?size=full",
                "",
                true,
            ),
            ("https://example.org/transcode/image/cover.jpg", "", false),
            (
                "https://example.org/transcode/image/30.jpg#page=122",
                "第 117 页",
                false,
            ),
            (
                "https://example.org/cover.PNG?size=2#zoom=90&page=9",
                "第 9 页",
                false,
            ),
            (
                "https://example.org/scan.WEBP?key=one",
                "第一章 · 第 12–13 页",
                true,
            ),
            ("https://example.org/press.GIF", "印刷第4页", true),
            ("https://example.org/press.gif#page=4", "第4页", false),
            ("https://example.org/04.gif", "头版", false),
            ("https://example.org/cover.png", "第三章", false),
            ("https://example.org/cover.png", "第 3 章标题页", false),
            ("https://example.org/view?file=scan.jpg", "第 3 页", false),
        ] {
            edition.reference = Some(url.to_string());
            edition.location = location.to_string();
            assert_eq!(edition.has_page_reference(), expected, "{url} {location}");
        }
    }

    #[test]
    fn page_anchored_practice_counts_topics_only_when_one_edition_has_both() {
        let mut content: Content =
            serde_json::from_str(include_str!("../content/curriculum.json")).unwrap();
        let id = "physics.displaced-volume";
        content.topics.retain(|topic| topic.id == id);
        content.questions.retain(|q| q.topic == id);
        content.links.clear();
        let page: Edition = serde_json::from_value(serde_json::json!({
            "name": "测试版", "volume": "上册", "location": "第 8 页",
            "reference": "https://example.org/book.pdf#page=8"
        }))
        .unwrap();
        let mut activity = page.clone();
        activity.chapter = Some("排开液体的体积".into());
        activity.reference = Some("https://example.org/book.pdf".into());
        activity.diagnostic_questions = vec![format!("{id}.q1"), format!("{id}.q2")];
        content.topics[0].editions = vec![page, activity.clone()];
        let mut graph = Catalog::build(content).unwrap();
        let coverage = graph.coverage();
        let physics = &coverage.subject_coverage["物理"];
        assert_eq!(physics.with_page_reference, 1);
        assert_eq!(physics.with_page_anchored_practice, 0);

        activity.reference = Some("https://example.org/book.pdf#page=9".into());
        let mut other_edition = activity.clone();
        other_edition.name = "再版本".into();
        other_edition.diagnostic_questions.clear();
        graph
            .topics
            .get_mut(id)
            .unwrap()
            .editions
            .push(other_edition);
        graph
            .topics
            .get_mut(id)
            .unwrap()
            .editions
            .push(activity.clone());
        activity.volume = "下册".into();
        graph.topics.get_mut(id).unwrap().editions.push(activity);
        assert_eq!(
            graph.coverage().subject_coverage["物理"].with_page_anchored_practice,
            1
        );
        let rows = graph.volume_coverage(Some("物理"), None);
        assert_eq!(rows.len(), 3);
        assert!(
            rows.iter()
                .all(|r| r.registered_topics == 1 && r.with_page_reference == 1)
        );
        for row in rows {
            if row.edition == "再版本" {
                assert_eq!(row.with_page_anchored_practice, 0);
                assert_eq!(row.missing_practice_topic_ids, [id]);
            } else {
                assert_eq!(row.with_page_anchored_practice, 1);
                assert!(row.missing_practice_topic_ids.is_empty());
            }
        }
        assert!(graph.volume_coverage(Some("数学"), None).is_empty());
    }

    #[test]
    fn volume_practice_is_counted_at_the_grade_of_its_own_placement() {
        let mut content: Content =
            serde_json::from_str(include_str!("../content/curriculum.json")).unwrap();
        let id = "physics.displaced-volume";
        content.topics.retain(|topic| topic.id == id);
        content.questions.retain(|q| q.topic == id);
        content.links.clear();
        let page: Edition = serde_json::from_value(serde_json::json!({
            "name": "测试版", "volume": "合订本", "location": "第 8 页",
            "reference": "https://example.org/book.pdf#page=8"
        }))
        .unwrap();
        let mut review = page.clone();
        review.chapter = Some("排开液体的体积".into());
        review.grade_range = Some([10, 11]);
        review.diagnostic_questions = vec![format!("{id}.q1"), format!("{id}.q2")];
        let original_grade = content.topics[0].grade;
        content.topics[0].editions = vec![page, review];
        let graph = Catalog::build(content).unwrap();
        let original = graph.volume_coverage(Some("物理"), Some(original_grade));
        assert_eq!(original.len(), 1);
        assert_eq!(original[0].missing_practice_topic_ids, [id]);
        for grade in [None, Some(10), Some(11)] {
            let rows = graph.volume_coverage(Some("物理"), grade);
            assert_eq!(rows.len(), 1);
            assert_eq!(rows[0].registered_topics, 1);
            assert_eq!(rows[0].with_page_anchored_practice, 1);
        }
        assert!(graph.volume_coverage(Some("物理"), Some(12)).is_empty());
    }

    #[test]
    fn physics_elective_activities_keep_their_standard_clauses_and_printed_pages() {
        let catalog = shared_catalog();
        let coverage = catalog.coverage();
        let physics = &coverage.subject_coverage["物理"];
        assert_eq!(physics.with_page_anchored_practice, physics.topics);

        for (clause, printed_page) in [
            ("1.2.4", 36),
            ("1.3.3", 36),
            ("2.1.4", 37),
            ("2.4.2", 39),
            ("2.4.3", 39),
            ("2.4.4", 39),
            ("2.4.5", 39),
            ("3.1.3", 39),
            ("3.2.4", 40),
            ("3.3.3", 40),
            ("3.3.5", 40),
        ] {
            let heading = format!("课标 {clause} · 第{printed_page}页 · ");
            let anchor = format!("#page={}", printed_page + 3);
            let found = catalog
                .topics
                .values()
                .filter(|t| t.subject == "物理")
                .any(|topic| {
                    topic.editions.iter().any(|edition| {
                        let [basic, transfer] = edition.diagnostic_questions.as_slice() else {
                            return false;
                        };
                        edition.name == "普通高中物理课程标准（2025年修订）"
                            && edition
                                .chapter
                                .as_deref()
                                .is_some_and(|c| c.starts_with(&heading))
                            && edition.reference.as_deref().is_some_and(|url| {
                                url.contains("1762761470592.pdf") && url.ends_with(&anchor)
                            })
                            && [(basic, false), (transfer, true)].iter().all(|(id, flag)| {
                                let question = &catalog.questions[*id];
                                question.topic == topic.id
                                    && question.transfer == *flag
                                    && !question.preview
                            })
                    })
                });
            assert!(
                found,
                "缺少课标 {clause} 第 {printed_page} 页的同点基础与迁移题"
            );
        }
    }

    #[test]
    fn coverage_counts_shared_successors_in_one_weak_component() {
        let mut content: Content =
            serde_json::from_str(include_str!("../content/curriculum.json")).unwrap();
        content.topics.truncate(4);
        for topic in &mut content.topics {
            topic.editions.clear();
        }
        content.questions.clear();
        content.links = content.topics[..2]
            .iter()
            .map(|topic| Link {
                prerequisite: topic.id.clone(),
                unlocks: content.topics[2].id.clone(),
                strength: Strength::Helpful,
                reason: "关系分量测试".into(),
            })
            .collect();
        let isolated = content.topics[3].id.clone();
        let graph = Catalog::build(content).unwrap();
        let coverage = graph.coverage();
        assert_eq!(coverage.weakly_connected_components, 2);
        assert_eq!(coverage.largest_component_topics, 3);
        assert_eq!(coverage.isolated_topic_ids, [isolated]);
    }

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
        assert!(coverage.enforce().is_err());
    }

    #[test]
    fn enforcement_rejects_an_unlinked_topic_outside_the_volume_benchmark() {
        let mut graph = Catalog::embedded().unwrap();
        graph.coverage().enforce().unwrap();

        let id = "test.unlinked-russian-topic";
        let mut topic = graph
            .topics
            .values()
            .find(|t| t.subject == "俄语")
            .unwrap()
            .clone();
        topic.id = id.into();
        graph.topics.insert(topic.id.clone(), topic);
        let coverage = graph.coverage();
        assert!(coverage.meets_volume_target);
        assert_eq!(coverage.isolated_topic_ids, [id]);
        assert!(coverage.enforce().unwrap_err().to_string().contains(id));
    }

    #[test]
    fn published_information_technology_guides_keep_diagnoses_for_each_lesson() {
        let graph = shared_catalog();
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
            let mut lessons_with_page_practice = BTreeSet::new();
            let lesson_filter = |unit: &str| Filter {
                subject: Some("信息科技".into()),
                edition: Some(edition.into()),
                volume: Some(volume.into()),
                grade: Some(grade),
                unit: Some(unit.into()),
                ..Filter::default()
            };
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
                if edition == national {
                    for activity in topic.editions.iter().filter(|e| {
                        e.name == edition
                            && e.volume == volume
                            && e.has_page_reference()
                            && !e.diagnostic_questions.is_empty()
                    }) {
                        let Some(chapter) = activity.chapter.as_deref() else {
                            continue;
                        };
                        let Some((lesson, _)) = chapter.split_once(" · ") else {
                            continue;
                        };
                        let Some((number, _)) = lesson
                            .strip_prefix('第')
                            .and_then(|title| title.split_once("课 "))
                        else {
                            continue;
                        };
                        let original_alias = topic.editions.iter().any(|original| {
                            filter.matches_edition(topic, original)
                                && original.chapter.as_deref() == Some(lesson)
                                && original.reference == activity.reference
                                && original.diagnostic_questions == activity.diagnostic_questions
                        });
                        if original_alias {
                            lessons_with_page_practice.insert(number.parse::<usize>().unwrap());
                        } else {
                            assert_eq!(activity.diagnostic_questions.len(), 2, "{chapter}");
                            for (id, transfer) in
                                activity.diagnostic_questions.iter().zip([false, true])
                            {
                                let question = &graph.questions[id];
                                assert!(
                                    question.textbook_only
                                        && !question.preview
                                        && question.transfer == transfer,
                                    "{chapter} {id}"
                                );
                            }
                            assert!(
                                graph
                                    .search(&lesson_filter(chapter))
                                    .iter()
                                    .any(|item| item.id == topic.id),
                                "{volume} {chapter}: 专题原页应能在其精确入口选到"
                            );
                        }
                    }
                }
            }
            assert_eq!(numbered, (1..=lessons).collect(), "{volume}");
            if edition == national {
                assert_eq!(lessons_with_page_practice, numbered, "{volume}");
            }
        }
    }

    #[test]
    fn published_prerequisites_follow_the_suggested_grade_order() {
        let graph = shared_catalog();
        for link in &graph.links {
            let earlier = &graph.topics[&link.prerequisite];
            let later = &graph.topics[&link.unlocks];
            assert!(
                earlier.grade <= later.grade,
                "{} (grade {}) -> {} (grade {})",
                earlier.id,
                earlier.grade,
                later.id,
                later.grade
            );
        }
    }

    #[test]
    fn primary_arts_editions_keep_grade_specific_activities_and_diagnostics() {
        let graph = shared_catalog();
        let books = [
            ("一年级上册", 1, 15, 17),
            ("一年级下册", 1, 14, 17),
            ("二年级上册", 2, 16, 17),
            ("二年级下册", 2, 16, 16),
            ("三年级上册", 3, 11, 32),
            ("三年级下册", 3, 12, 18),
            ("四年级上册", 4, 11, 17),
            ("五年级上册", 5, 11, 18),
            ("六年级上册", 6, 11, 16),
        ];
        for (book, grade, art_lessons, music_activities) in books {
            for (edition, volume, minimum) in [
                ("人教版小学艺术·美术", book.to_owned(), art_lessons),
                (
                    "人教版小学艺术·音乐（简谱）",
                    format!("{book}（简谱）"),
                    music_activities,
                ),
            ] {
                let mut filter = Filter {
                    subject: Some("艺术".into()),
                    grade: Some(grade),
                    edition: Some(edition.into()),
                    volume: Some(volume.clone()),
                    ..Filter::default()
                };
                let mut activities = BTreeSet::new();
                for topic in graph.search(&filter) {
                    assert_eq!(topic.band, "小学", "{edition} {book} {}", topic.id);
                    for transfer in [false, true] {
                        assert!(
                            graph.questions_for(&topic.id).iter().any(|id| {
                                let question = &graph.questions[id];
                                !question.preview && question.transfer == transfer
                            }),
                            "{}",
                            topic.id
                        );
                    }
                    for placement in topic
                        .editions
                        .iter()
                        .filter(|e| e.name == edition && e.volume == volume)
                    {
                        assert_eq!(placement.grade, Some(grade));
                        assert!(placement.reference.is_some() && placement.reader.is_some());
                        activities.insert((
                            placement.unit.as_ref().unwrap(),
                            placement.chapter.as_ref().unwrap(),
                        ));
                    }
                }
                assert!(
                    activities.len() >= minimum,
                    "{edition} {book}: {}",
                    activities.len()
                );
                filter.grade = Some(grade + 1);
                assert!(graph.search(&filter).is_empty(), "{edition} {book}");
            }
        }
    }

    #[test]
    fn shanghai_senior_arts_has_diagnostics_for_every_numbered_lesson() {
        let graph = shared_catalog();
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
            for topic in graph
                .search(&filter)
                .into_iter()
                .filter(|topic| topic.grade >= 10)
            {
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
    fn guangdong_arts_lessons_have_diagnostics_at_the_printed_pages() {
        check_art_lesson_pages(
            "粤教版高中艺术",
            9,
            '、',
            &[
                (
                    "必修1 艺术与生活",
                    "远古的呼唤@2、物象的创造@8、肢体的言说@15、流动的旋律@20、小提琴协奏曲——《梁山伯与祝英台》@26、节庆歌舞@32、吉祥年画@37、梦幻皮影@41、炫彩庙会@46、管弦乐——《春节序曲》@51、生活艺术@56、校园发现@62、花的艺术@66、艺术设计@72、心灵手巧@79、交响音画——《图画展览会》@84、艺术策划@94、艺术展演@98",
                ),
                (
                    "必修2 艺术与文化（上册）",
                    "艺术与文明进步@2、艺术与文化变革@7、艺术的多种形态@11、艺术传承与发展@15、艺术观察与体验@22、艺术材质与媒介@27、艺术构思与创意@32、艺术创作与表现@36、冼星海的黄河情@42、施光南的时代颂@46、达·芬奇的探索@50、邓肯的现代舞蹈@54、戴爱莲与民族舞@60、梅兰芳京腔京韵@64、吴冠中的江南梦@69、帕瓦罗蒂与歌剧@73、当代生活与艺术@80、艺术伴随我成长@84",
                ),
                (
                    "必修2 艺术与文化（下册）",
                    "汉唐舞韵@2、青瓷之境@6、印象之风@11、心灵意象@15、线条韵味@22、色彩魅力@27、符号象征@31、节奏意趣@35、匠心构建@42、民族服饰@46、民歌音韵@51、山水情怀@56、博物天地@62、走进剧院@66、梦幻影视@70、数字艺术@74、艺术校园@80、艺术世界@85",
                ),
                (
                    "必修3 艺术与科学",
                    "智慧之光@2、人与自然@8、对称均衡@16、排列有序@21、组合变幻@25、击节叹赏@30、浑然天成@35、混音混色@40、数字摄影@46、数字音乐@52、数字绘画@57、数字影视@63、3D打印@67、数字舞蹈@72、三维影像@78、交互艺术@83、增强现实@91、虚拟现实@96",
                ),
                (
                    "选择性必修1 美术创意实践",
                    "素描与速写@2、色彩画@7、版画@12、中国画@19、书法与篆刻@28、书画展示@34、浅浮雕@40、高浮雕@47、圆雕@52、校园雕塑@58、民居和宫廷建筑@66、体育场馆@72、文化场馆@78、校园建筑@84、超市里的美术应用@90、身边的广告@95、商品包装的工艺@101、中国传统工艺@107",
                ),
                (
                    "选择性必修2 音乐情境表演",
                    "大地飞歌@2、放声歌唱@8、异彩纷呈@15、唱游天下@22、合唱魅力@28、金声玉振@38、鼓乐齐鸣@43、荡气回肠@51、丝弦之乐@57、电声非凡@62、百年昆曲@68、国剧盛典@73、地方戏曲@79、曲苑杂坛@84、情境咏叹@90、音心对映@95、剧院魅影@101、乐和其声@106",
                ),
                (
                    "选择性必修3 舞蹈创编与表演",
                    "手之言语@2、足之印迹@19、意蕴之美@34、高雅之韵@44、随心起舞@56、多元绽放@65、校园交响@76、梦想舞台@83",
                ),
                (
                    "选择性必修4 戏剧创编与表演",
                    "戏剧的起源与发展@3、戏剧的综合艺术形式@7、想象力与感受力@13、观察力与表现力@17、交流练习与人物性格化@22、吐字归音和台词情感@27、形体的练习@31、即兴小品的素材与构思@37、来源于生活的素材@40、小品创作技巧@43、课本剧的改编@46、戏曲的起源与发展@51、戏曲的艺术特征@55、戏曲的文学剧本@59、戏曲的行当角色@68、戏曲的化妆脸谱@75、戏曲的唱念做打@81、戏曲的流派传承@88",
                ),
                (
                    "选择性必修5 影视与数字媒体艺术实践",
                    "电影艺术的诞生@2、光与影的跃动@9、镜头里有大世界@16、影视景别的运用@24、影视中的蒙太奇@29、影视声音的应用@36、影视剧本编创@42、导演以画说戏@50、角色造型设计@57、表演艺术魅力@64、数字摄影摄像@70、影视场景创设@77、数字动画编创@83、定格动画制作@89、微电影的剪辑@96、数字声音制作@104、后期特效技术@112、影视包装发布@122",
                ),
            ],
            &[("V222", 44), ("V223", 45)],
        );
    }

    #[test]
    fn pep_arts_required_lessons_have_diagnostics_at_the_printed_pages() {
        check_art_lesson_pages(
            "人教版高中艺术",
            7,
            '|',
            &[
                (
                    "必修1 艺术与生活",
                    "远古岩画@2|缤纷彩陶@8|华夏礼仪@14|寄情乐舞@20|美化环境@28|诗意栖居@34|设计用品@40|音声传情@46|春夏秋冬@54|梅兰竹菊@60|月下情怀@66|天地生灵@72|辞旧迎新过大年@80|玉珠飞花泼水节@86|草原盛会那达慕@92|欢庆光明火把节@98",
                ),
                (
                    "必修2 艺术与文化（上册）",
                    "书法之线@2|旋律之线@8|舞动之线@14|情韵之线@20|时间的节奏@28|空间的动感@34|身体的律动@40|语言的韵律@46|结构平衡@54|对比统一@60|具象抽象@66|意象之美@72|民族风格@80|时代风格@86|流派风格@92|个人风格@98",
                ),
                (
                    "必修2 艺术与文化（下册）",
                    "大唐气象@2|文艺复兴@8|中西汇流@14|推陈出新@20|大美敦煌@28|丝路风情@34|海丝古城@40|海岛之韵@46|梨园芳踪@54|音韵悠扬@60|妙舞翩跹@66|话意传情@72|影像时空@80|动漫空间@86|博物之旅@92|网上艺术活动@98",
                ),
                (
                    "必修3 艺术与科学",
                    "艺术中的科学密码@2|艺术中的科学幻想@8|艺术中的科技之光@14|艺术活动的心理科学@20|橡皮泥几何@28|分形的魅力@34|逻辑怪圈@40|美丽化学@46|艺术家与科学家@56|科学丰富艺术创意@62|艺术活动促进科学创造@68|艺术、科学与生命@74|新的艺术创作方式@80|新的艺术表演方式@85|虚拟技术与艺术@91|人工智能与艺术@97",
                ),
            ],
            &[("V208", 89)],
        );
    }

    #[test]
    fn pep_arts_elective_lessons_have_diagnostics_at_the_printed_pages() {
        check_art_lesson_pages(
            "人教版高中艺术",
            7,
            '|',
            &[
                (
                    "选择性必修1 美术创意实践",
                    "道法自然的中国山水画@2|情趣盎然的中国花鸟画@7|生动写实的素描肖像画@12|瑰丽纷呈的色彩静物画@17|纸上生花的立体造型@24|质朴纯真的民间泥塑@29|铜筋铁骨的金属雕塑@34|巧夺天工的玉雕工艺@39|空间透视的建筑绘画@46|诗情画意的中国园林@51|多元创新的现代建筑@56|三维立体的建筑模型@61|校园活动招贴画@68|校园文创产品设计@73|校园艺术与科学@78|校园艺术文化展@83",
                ),
                (
                    "选择性必修2 音乐情境表演",
                    "大地回响@2|钟鼓之乐@7|丝竹和鸣@12|时代心声@17|诗乐同辉@24|琴歌相偕@29|音画交响@34|曲苑逐新@39|昆兰雅韵@46|京腔国粹@51|灵秀越声@56|梨园新春@61|魅力歌剧@68|羽衣翩跹@73|踏歌起舞@78|银幕流声@83",
                ),
                (
                    "选择性必修3 舞蹈创编与表演",
                    "训练之章@2|身韵之美@10|表演之绚@15|大地欢动@22|农牧风姿@28|滨海灵韵@33|草原气魄@38|绿洲情致@43|足尖上的艺术@50|直指心灵的艺术@59|典雅内敛的东亚舞蹈@74|古老神秘的南亚舞蹈@79|缤纷多姿的欧洲舞蹈@85|热情如火的拉美舞蹈@90",
                ),
                (
                    "选择性必修4 戏剧创编与表演",
                    "戏剧源起@2|创作规律@7|表演素质@12|创作方法@17|表演特性@24|戏剧台词@29|戏剧形体@34|表演空间@39|选择生活中的素材@46|创编中的仔细推敲@51|课本剧的改编妙想@56|排演中的精雕细琢@61|剧本的诞生过程@68|经典剧本的研读@73|戏剧片段的排演@78|舞台的综合魅力@83",
                ),
                (
                    "选择性必修5 影视与数字媒体艺术实践",
                    "电影艺术的起源@2|影视创新的足迹@7|如何制造戏剧冲突@14|如何塑造人物形象@19|如何设计故事情节@24|如何拓展创意思维@29|影视艺术的筑梦者@36|镜头语言的大千世界@41|如何进行影视美术设计@46|场面调度的运筹帷幄@51|蒙太奇的神奇魅力@56|声音的丰富律动@61|时间线上的神奇剪刀@68|光影特效的魔术师@73|影视作品的创意“宣发”@78|影评写作的理智与情感@83",
                ),
            ],
            &[
                ("V209", 19),
                ("V210", 9),
                ("V211", 86),
                ("V212", 71),
                ("V213", 32),
                ("V214", 82),
            ],
        );
    }

    fn check_art_lesson_pages(
        edition: &str,
        offset: usize,
        delimiter: char,
        volumes: &[(&str, &str)],
        expected_reviews: &[(&str, usize)],
    ) {
        let graph = shared_catalog();
        let reviews: Vec<serde_json::Value> =
            serde_json::from_str(include_str!("../handoff/R769/pages.json")).unwrap();
        assert_eq!(reviews.len(), 9);
        let mut seen = BTreeSet::new();
        for &(volume, contents) in volumes {
            let expected: BTreeSet<_> = contents
                .split(delimiter)
                .map(|entry| {
                    let (chapter, page) = entry.split_once('@').unwrap();
                    (chapter, page.parse::<usize>().unwrap())
                })
                .collect();
            let filter = Filter {
                subject: Some("艺术".into()),
                grade: Some(11),
                edition: Some(edition.into()),
                volume: Some(volume.into()),
                ..Filter::default()
            };
            let mut located = BTreeMap::<_, u8>::new();
            let pep_dance = edition == "人教版高中艺术" && volume == "选择性必修3 舞蹈创编与表演";
            let mut dance_pages = BTreeSet::new();
            for topic in graph.search(&filter) {
                let questions = graph.questions_for(&topic.id);
                for transfer in [false, true] {
                    assert!(
                        questions.iter().any(|id| {
                            let q = &graph.questions[id];
                            !q.preview && q.transfer == transfer
                        }),
                        "缺题 {} {volume} {transfer}",
                        topic.id
                    );
                }
                for (index, place) in topic
                    .editions
                    .iter()
                    .enumerate()
                    .filter(|(_, p)| p.name == edition && p.volume == volume)
                {
                    let chapter = place.chapter.as_deref().unwrap();
                    if let Some((lesson, activity)) = chapter.split_once(" · ") {
                        // R769 keeps the earlier lesson and adds a numbered high-school review.
                        let review = reviews
                            .iter()
                            .find(|r| r["topic"] == topic.id.as_str() && r["index"] == index);
                        let (lesson, activity) = if let Some(row) = review {
                            let entry = serde_json::to_value(place).unwrap();
                            for key in [
                                "name",
                                "volume",
                                "unit",
                                "chapter",
                                "location",
                                "reference",
                                "reader",
                            ] {
                                assert_eq!(entry[key], row[key], "{chapter} {key}");
                            }
                            assert_eq!(entry["diagnostic_questions"], row["questions"]);
                            assert_eq!(row["topic_grade"], topic.grade);
                            assert!(topic.grade < 10 && place.grade.is_none());
                            let first = if volume.starts_with("选择性必修") {
                                11
                            } else {
                                10
                            };
                            assert_eq!(place.grade_range, Some([first, 12]));
                            assert_eq!(place.band.as_deref(), Some("高中"));
                            (lesson.split_once(' ').unwrap().1, activity)
                        } else if pep_dance && lesson.contains("单元 ") {
                            let (numbered, rest) = activity.split_once(" · ").unwrap();
                            let unit = format!("{lesson} · {numbered} · 原页选练");
                            assert_eq!(place.unit.as_deref(), Some(unit.as_str()));
                            let (number, name) = numbered.split_once(' ').unwrap();
                            let n = number
                                .strip_prefix('第')
                                .and_then(|s| s.strip_suffix('课'))
                                .unwrap()
                                .parse::<usize>()
                                .unwrap();
                            let (start, count) = match lesson {
                                "第一单元 中国古典舞" => (0, 3),
                                "第二单元 中国民族民间舞" => (3, 5),
                                "第三单元 芭蕾与现代舞" => (8, 2),
                                "第四单元 异国舞影" => (10, 4),
                                _ => panic!("未识别的舞蹈单元 {lesson}"),
                            };
                            assert!((1..=count).contains(&n));
                            let entry = contents.split(delimiter).nth(start + n - 1).unwrap();
                            assert_eq!(entry.split_once('@').unwrap().0, name);
                            (name, rest)
                        } else {
                            (lesson, activity)
                        };
                        assert!(expected.iter().any(|(name, _)| *name == lesson));
                        let (label, title) = activity.split_once(" · ").unwrap();
                        // A printed-page supplement keeps the original lesson selector.
                        let label = if let Some(row) = review {
                            // V213 uses a clay sculpture for a topic first indexed under architecture.
                            let original = if row["id"] == "V213" {
                                "三维立体的建筑模型"
                            } else {
                                lesson
                            };
                            let book = place.reference.as_deref().unwrap().split('#').next();
                            assert!(
                                topic.editions[..index].iter().any(|old| {
                                    old.name == place.name
                                        && old.volume == place.volume
                                        && old.chapter.as_deref() == Some(original)
                                        && old.grade_range == Some([10, 12])
                                        && old.diagnostic_questions.is_empty()
                                        && old.reference.as_deref().unwrap().split('#').next()
                                            == book
                                }),
                                "{volume} {chapter} 缺少原课入口 {original}"
                            );
                            label.strip_prefix("印刷").unwrap()
                        } else if let Some(printed) = label.strip_prefix("印刷") {
                            assert!(
                                topic.editions.iter().any(|original| {
                                    original.name == place.name
                                        && original.volume == place.volume
                                        && original.unit == place.unit
                                        && original.chapter.as_deref() == Some(lesson)
                                        && original.diagnostic_questions.is_empty()
                                }),
                                "{volume} {chapter} 缺少原课入口"
                            );
                            printed
                        } else {
                            label
                        };
                        let page: usize = label
                            .strip_prefix('第')
                            .and_then(|n| n.strip_suffix('页'))
                            .unwrap()
                            .parse()
                            .unwrap();
                        let source = place.reference.as_deref().unwrap();
                        let file_page = page + offset;
                        if let Some(row) = review {
                            assert_eq!(row["printed"], page);
                            assert_eq!(row["leaf"], file_page);
                            assert!(seen.insert((row["id"].as_str().unwrap(), page)));
                        }
                        if pep_dance || review.is_some() {
                            let (page_lesson, _) = expected
                                .iter()
                                .filter(|(_, start)| *start <= page)
                                .max_by_key(|(_, start)| *start)
                                .unwrap();
                            assert_eq!(*page_lesson, lesson, "{chapter}");
                            if pep_dance {
                                dance_pages.insert(page);
                            }
                        }
                        let location = place.location.replace(' ', "");
                        let location = location.strip_prefix("学生用书").unwrap_or(&location);
                        assert!(
                            !title.is_empty()
                                && location.starts_with(&format!("印刷第{page}页"))
                                && (source.ends_with(&format!("/{file_page}.jpg"))
                                    || source.ends_with(&format!("#page={file_page}"))),
                            "{volume} {chapter} 原页定位不一致: {location}, {source}"
                        );
                        let [basic, transfer] = place.diagnostic_questions.as_slice() else {
                            panic!("{volume} {chapter} 缺少原页基础题或迁移题");
                        };
                        for (id, role) in [(basic, false), (transfer, true)] {
                            let question = &graph.questions[id];
                            assert_eq!(question.topic, topic.id);
                            assert!(!question.preview && question.transfer == role);
                            if review.is_some() {
                                assert!(question.textbook_only);
                            }
                        }
                        continue;
                    }
                    if !place.diagnostic_questions.is_empty() {
                        // A lesson can also open the pair from a specific activity inside it.
                        let prefix = format!("{chapter} · ");
                        assert!(
                            topic.editions.iter().any(|activity| {
                                activity.name == place.name
                                    && activity.volume == place.volume
                                    && activity.unit == place.unit
                                    && activity.grade == place.grade
                                    && activity.grade_range == place.grade_range
                                    && activity.band == place.band
                                    && activity
                                        .chapter
                                        .as_deref()
                                        .is_some_and(|c| c.starts_with(&prefix))
                                    && activity.location == place.location
                                    && activity.reference == place.reference
                                    && activity.reader == place.reader
                                    && activity.diagnostic_questions == place.diagnostic_questions
                            }),
                            "{volume} {chapter} 的原课题组应与具体活动的页码和题号一致"
                        );
                        continue;
                    }
                    let (_, pdf_page) = place
                        .reference
                        .as_deref()
                        .unwrap()
                        .rsplit_once("#page=")
                        .unwrap();
                    let page = pdf_page
                        .parse::<usize>()
                        .unwrap()
                        .checked_sub(offset)
                        .unwrap();
                    assert!(place.location.ends_with(&format!("印刷第 {page} 页起")));
                    let grade = located.entry((chapter, page)).or_default();
                    *grade = (*grade).max(topic.grade);
                }
            }
            assert_eq!(
                located.keys().copied().collect::<BTreeSet<_>>(),
                expected,
                "{volume}"
            );
            if pep_dance {
                for page in [
                    8, 13, 18, 26, 31, 36, 41, 46, 53, 57, 63, 77, 83, 87, 92, 93,
                ] {
                    assert!(dance_pages.contains(&page), "{volume} 缺少第{page}页选练");
                }
            }
            for ((chapter, _), grade) in located {
                assert!(grade >= 10, "{volume} {chapter} 最高题组年级为 {grade}");
            }
        }
        assert_eq!(seen, expected_reviews.iter().copied().collect());
    }

    #[test]
    fn shanghai_grade_seven_upper_lessons_use_the_five_four_volume_and_original_images() {
        check_shanghai_lesson_images(
            7,
            9,
            "七年级上册",
            "9dafb61c-5293-2faf-f0a1-59e20b43eaed.t/zh-CN/1787711148323",
            &[
                "Starter · 日常英语与词典义项",
                "Unit 1 Trying new things · A · Listening · 听出尝试的新活动及原因",
                "Unit 1 Trying new things · C · Grammar in use · 区分 SVOO 的接受者与 SVOC 的宾语结果",
                "Unit 4 Smart home · A · Listening · 听清智能设备的触发条件与动作",
                "Unit 5 Films · C · Reading · 用后文证据修正对改编作品的预测",
                "Unit 6 Mountains and rivers · Project · 为景观宣传页注明来源与适用条件",
                "Literature corner · 根据台词和行动推断戏剧人物意图",
                "附录 · 语法表 · SVOO 和 SVOC",
            ],
        );
    }

    #[test]
    fn shanghai_grade_seven_lower_lessons_use_the_five_four_volume_and_original_images() {
        check_shanghai_lesson_images(
            7,
            7,
            "七年级下册",
            "5f72a1e5-6754-7c81-9759-b7f310b16263.t/zh-CN/1771057435958",
            &[
                "Unit 1 Music · Getting started · 从真实音例听辨快慢并说明感受",
                "Unit 2 Language and communication · B · Speaking · 说明误会并礼貌地核对",
                "Unit 3 A helping hand · D · Writing · 在感谢信里写清帮助和实际影响",
                "Unit 4 Honesty · B · Speaking · 承认自己做错的事并协商补救",
                "Unit 5 Wild animals · D · Writing · 以可观察问题支持一项保护请求",
                "Unit 6 Trees · Project · 用树木观察卡记录器官及证据",
                "Culture corner · 文化交流 · 按记录描述南美表演实例",
                "Literature corner · 故事开篇 · 按日记时点整理行动顺序",
                "附录 · 语法表 · 选择疑问句中的已给选项",
            ],
        );
    }

    #[test]
    fn shanghai_grade_eight_upper_lessons_use_the_five_four_volume_and_original_images() {
        check_shanghai_lesson_images(
            8,
            7,
            "八年级上册",
            "dbfcba4a-fe4e-1693-0c18-cabaccfe81cb.t/zh-CN/1787711148393",
            &[
                "Unit 1 Water · A · Listening · 听记水量、单位与比较范围",
                "Unit 2 Digital life · B · Speaking · 把故障记录转成可核对的客服请求",
                "Unit 3 Curious minds · Project · 让探究故事小册子保留可核对来源",
                "Unit 4 Then and now · A · Viewing · 对照同一地点不同时段的照片",
                "Unit 5 Teamwork · A · Listening · 听记团队调整的理由和行动顺序",
                "Unit 6 Life in the future · C · Grammar in use · 把未来行动和触发条件配对",
                "Literature corner · A scene to act out · 区分角色听见的话与观众知道的线索",
                "附录 · Grammar file · 不定式的目的和语法角色",
            ],
        );
    }

    #[test]
    fn shanghai_grade_eight_lower_lessons_use_the_five_four_volume_and_original_images() {
        check_shanghai_lesson_images(
            8,
            7,
            "八年级下册",
            "a5e66ba2-d435-9e52-1dc4-0034467293d2.t/zh-CN/1771057435975",
            &[
                "Unit 1 Art and artists · A · Listening · 记录街访观点和理由",
                "Unit 3 Money · Project · 为义卖成本、找零和预留作安排",
                "Unit 5 Natural disasters · D · Writing · 按简报来源写影响地点和更新时间",
                "附录 · Grammar file · wh 从句的语序",
            ],
        );
    }

    #[test]
    fn shanghai_grade_nine_lessons_use_the_five_four_volume_and_original_images() {
        let (_, practice_pages) = check_shanghai_lesson_images(
            9,
            7,
            "九年级上册",
            "1dcc5207-c993-09a4-09a8-079686747f38.t/zh-CN/1786675956828",
            &[
                "Unit 1 Teenage life · A · Listening · 记录成长讲座提到的观察与建议",
                "Unit 2 People and their jobs · B · Speaking · 对照岗位时段与候选人经历",
                "Unit 5 Buildings · Project · 提交可核对的校园建筑方案",
                "附录 · Grammar file · 一般将来时的被动语态",
            ],
        );
        assert_eq!(practice_pages, 60);
    }

    #[test]
    fn shanghai_grade_six_lessons_use_the_five_four_volume_and_original_images() {
        check_shanghai_lesson_images(
            6,
            9,
            "六年级上册",
            "060066ae-cd3b-d133-02c2-e34685671790.t/zh-CN/1787711148392",
            &[
                "Starter · Meet our new friends · 按对象介绍姓名和爱好",
                "Unit 1 School life · A · Listening · 听懂课堂指令和动作顺序",
                "Unit 2 Family ties · C · Grammar in use · 描述眼下正在做的事",
                "Unit 3 Food · Project · 按给定条件核验校园菜单",
                "Unit 4 Sports · B · Speaking · 用运动安全告示核对动作顺序",
                "Unit 5 Animals and us · B · Viewing · 根据农场告示选择行为",
                "Unit 6 Travelling around China · Project · 把开放时间、路线和活动排成可行计划",
                "文化角 · 用同一比较指标读两地旅行卡",
                "文学角 · 从剧本动作和对白推断人物意图",
                "附录 · Grammar file · 核对 SV、SVC 和 SVO",
            ],
        );
    }

    #[test]
    fn pep_grade_three_upper_checks_each_alphabet_answer() {
        let mut graph = Catalog::embedded().unwrap();
        graph.check_pep_primary_appendices().unwrap();
        let transfer = graph
            .questions
            .get_mut(
                "english.alphabet-match-upper-and-lower.pep3-upper-appendix-alphabet-z-transfer",
            )
            .unwrap();
        transfer.key = super::AnswerKey::Text {
            accepted: vec!["x".into()],
            case_sensitive: true,
        };
        assert!(
            graph
                .check_pep_primary_appendix(&super::PEP_THREE_UPPER_APPENDICES)
                .is_err_and(|e| e.to_string().contains("大小写答案不符 字母 · Z"))
        );
    }

    #[test]
    fn pep_grade_four_lower_keeps_the_start_page_of_the_farm_exchange() {
        let mut graph = Catalog::embedded().unwrap();
        graph.check_pep_primary_appendices().unwrap();
        let topic = graph
            .topics
            .get_mut("english.farm-match-source-and-product")
            .unwrap();
        let scope = topic
            .editions
            .iter_mut()
            .find(|scope| {
                scope.volume == "四年级下册"
                    && scope.chapter.as_deref()
                        == Some("常用表达 · Unit 5 · 询问农场动物并保留答案范围")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_ref()
            .map(|url| url.replace("/91.jpg", "/92.jpg"));
        assert!(
            graph
                .check_pep_primary_appendix(&super::PEP_FOUR_LOWER_APPENDICES)
                .is_err_and(|err| err.to_string().contains("常用表达 · Unit 5"))
        );
    }

    #[test]
    fn pep_grade_five_upper_requires_a_listening_task_for_each_song() {
        let mut graph = Catalog::embedded().unwrap();
        graph.check_pep_primary_appendices().unwrap();
        let question = graph
            .questions
            .get_mut(
                "english.trace-feeling-change-through-story-turn.pep5-upper-appendix-song-change-in-feelings-transfer",
            )
            .unwrap();
        question.audio = None;
        assert!(
            graph
                .check_pep_primary_appendix(&super::PEP_FIVE_UPPER_APPENDICES)
                .is_err_and(|err| err.to_string().contains("歌曲 · Unit 2"))
        );
    }

    #[test]
    fn pep_grade_five_lower_checks_the_start_of_a_cross_page_exchange() {
        let mut graph = Catalog::embedded().unwrap();
        graph
            .check_pep_primary_appendix(&super::PEP_FIVE_LOWER_APPENDICES)
            .unwrap();
        let topic = graph
            .topics
            .get_mut("english.read-an-english-calendar-with-solar-terms-and-festival-dates")
            .unwrap();
        let scope = topic
            .editions
            .iter_mut()
            .find(|scope| {
                scope.volume == "五年级下册"
                    && scope.chapter.as_deref()
                        == Some("常用表达 · Unit 3 · 问节气时间并核对当年日历")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_ref()
            .map(|url| url.replace("#page=95", "#page=96"));
        assert!(
            graph
                .check_pep_primary_appendix(&super::PEP_FIVE_LOWER_APPENDICES)
                .is_err()
        );
    }

    #[test]
    fn pep_grade_six_upper_songs_and_expressions_cover_the_printed_items() {
        #[derive(Deserialize)]
        struct Expression {
            unit: u8,
            page: u8,
            rows: Vec<u8>,
            chapter: String,
        }

        #[derive(Deserialize)]
        struct Song {
            unit: u8,
            pages: Vec<u8>,
            chapter: String,
        }

        #[derive(Deserialize)]
        struct Index {
            pages: BTreeMap<u8, String>,
            expressions: Vec<Expression>,
            songs: Vec<Song>,
        }

        let index: Index = serde_json::from_str(include_str!(
            "../content/textbooks/english-primary-pep-grade6-upper-expressions-and-songs.json"
        ))
        .unwrap();
        assert_eq!(index.pages.len(), 6);
        let image_base = "https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/9e2878bf-964d-47fb-85ba-937cf61159a5.t/zh-CN/1787124863155/transcode/image";
        for page in [78, 79, 80, 89, 90, 91] {
            assert_eq!(index.pages[&page], format!("{image_base}/{}.jpg", page + 5));
        }

        let graph = shared_catalog();
        let mut scopes = BTreeMap::new();
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "人教版 PEP（三年级起点·新教材）"
                    || scope.volume != "六年级上册"
                    || !matches!(scope.unit.as_deref(), Some("附录常用表达" | "附录歌曲"))
                {
                    continue;
                }
                assert_eq!(scope.grade, Some(6));
                assert_eq!(scope.band.as_deref(), Some("小学"));
                assert_eq!(topic.source, "en-comp-2025");
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions for {}", scope.location);
                };
                assert_eq!(graph.questions[basic].topic, topic.id);
                assert_eq!(graph.questions[transfer].topic, topic.id);
                assert!(!graph.questions[basic].transfer);
                assert!(graph.questions[transfer].transfer);
                if scope.unit.as_deref() == Some("附录歌曲") {
                    let recording = graph.questions[transfer].audio.as_deref().unwrap();
                    assert!(crate::audio::wav(recording).unwrap().starts_with(b"RIFF"));
                }
                assert!(
                    scopes
                        .insert(scope.chapter.as_deref().unwrap(), scope)
                        .is_none()
                );
            }
        }

        let mut page_counts = BTreeMap::new();
        let mut rows = BTreeSet::new();
        assert_eq!(index.expressions.len(), 32);
        for item in index.expressions {
            let scope = scopes.remove(item.chapter.as_str()).unwrap();
            assert_eq!(scope.unit.as_deref(), Some("附录常用表达"));
            assert_eq!(scope.reference.as_ref(), index.pages.get(&item.page));
            assert!(
                item.chapter
                    .starts_with(&format!("常用表达 · Unit {} · ", item.unit))
            );
            *page_counts.entry(item.page).or_insert(0) += item.rows.len();
            for row in item.rows {
                assert!(rows.insert((item.unit, row)));
            }
        }
        assert_eq!(page_counts, BTreeMap::from([(89, 21), (90, 24), (91, 9)]));
        assert!(
            rows.into_iter().eq((1_u8..=6)
                .zip([9, 10, 9, 6, 9, 11])
                .flat_map(|(unit, count)| (1..=count).map(move |row| (unit, row))))
        );

        assert_eq!(index.songs.len(), 6);
        for ((unit, pages), song) in [
            (1, &[78][..]),
            (2, &[78]),
            (3, &[78, 79]),
            (4, &[79]),
            (5, &[79]),
            (6, &[79, 80]),
        ]
        .into_iter()
        .zip(index.songs)
        {
            assert_eq!(song.unit, unit);
            assert_eq!(song.pages, pages);
            let scope = scopes.remove(song.chapter.as_str()).unwrap();
            assert_eq!(scope.unit.as_deref(), Some("附录歌曲"));
            assert_eq!(scope.reference.as_ref(), index.pages.get(&pages[0]));
        }
        assert!(scopes.is_empty());
    }

    #[test]
    fn supplementary_pairs_keep_their_own_scope_without_claiming_textbook_pages() {
        let graph = shared_catalog();
        let mut pairs = BTreeSet::new();
        let mut unit_aliases = 0;
        let mut references = BTreeSet::new();
        let mut questions = BTreeSet::new();
        let mut subjects = BTreeMap::new();
        for topic in graph.topics.values() {
            for e in &topic.editions {
                if !e
                    .diagnostic_questions
                    .iter()
                    .any(|id| id.contains(".supplement-386-"))
                {
                    continue;
                }
                // A page-linked pair must retain its original supplementary entry.
                if e.has_page_reference() {
                    let [basic, transfer] = e.diagnostic_questions.as_slice() else {
                        panic!("invalid supplementary reference for {}", topic.id);
                    };
                    let number = basic
                        .strip_prefix(&format!("{}.supplement-386-", topic.id))
                        .and_then(|s| s.strip_suffix("-basic"))
                        .unwrap();
                    let page = match number {
                        "19" => 50,
                        "22" => 31,
                        "25" => 7,
                        "26" => 4,
                        "27" => 19,
                        "28" => 9,
                        "32" => 3,
                        "36" => 14,
                        _ => panic!("unexpected page for {basic}"),
                    };
                    assert!(references.insert(number));
                    assert!(
                        e.reference
                            .as_deref()
                            .unwrap()
                            .ends_with(&format!("#page={page}"))
                    );
                    assert_eq!(
                        transfer,
                        &format!("{}.supplement-386-{number}-transfer", topic.id)
                    );
                    // R759 links the public glossary pair to a separate printed guide.
                    let (name, volume) = if number == "36" {
                        assert_eq!(e.name, "英国人类受精与胚胎管理局等（术语表）");
                        assert_eq!(e.volume, "Commissioning guidance for fertility treatment");
                        assert_eq!(
                            e.reference.as_deref(),
                            Some(
                                "https://www.hfea.gov.uk/media/2920/commissioning-guidance-may-2019-final-version.pdf#page=14"
                            )
                        );
                        (
                            "英国人类受精与胚胎管理局公众词典",
                            "公开配套资料（课堂应用）",
                        )
                    } else {
                        (e.name.as_str(), e.volume.as_str())
                    };
                    assert!(topic.editions.iter().any(|other| {
                        !other.has_page_reference()
                            && other.name == name
                            && other.volume == volume
                            && other.diagnostic_questions == e.diagnostic_questions
                    }));
                    continue;
                }
                // R720 exposes the existing original pair through the unit selector.
                // It has no verified print page and must not count as another pair.
                if e.unit.as_deref() == Some("Unit 3 Then and now") {
                    assert_eq!(topic.id, "english.timeline-past");
                    assert_eq!(e.name, "人教版 PEP（三年级起点·新教材）");
                    assert_eq!(e.volume, "六年级下册");
                    assert_eq!(e.grade, Some(6));
                    assert!(e.location.contains("指定版正文待核"));
                    assert_eq!(
                        e.diagnostic_questions,
                        [
                            "english.timeline-past.supplement-386-12-basic",
                            "english.timeline-past.supplement-386-12-transfer",
                        ]
                    );
                    assert!(topic.editions.iter().any(|original| {
                        original.name == e.name
                            && original.volume == e.volume
                            && original.grade == e.grade
                            && original.location.starts_with("原创拓展")
                            && original.diagnostic_questions == e.diagnostic_questions
                    }));
                    unit_aliases += 1;
                    continue;
                }
                assert!(e.location.starts_with("原创拓展"));
                assert!(e.chapter.as_ref().unwrap().contains("原创拓展"));
                assert!(pairs.insert((&topic.id, &e.name, &e.volume)));
                let [basic, transfer] = e.diagnostic_questions.as_slice() else {
                    panic!("missing exercise pair for {}", topic.id);
                };
                for (id, mode) in [(basic, false), (transfer, true)] {
                    assert!(questions.insert(id));
                    assert!(id.starts_with(&format!("{}.supplement-386-", topic.id)));
                    let q = &graph.questions[id];
                    assert!(q.textbook_only);
                    assert_eq!(q.topic, topic.id);
                    assert_eq!(q.transfer, mode);
                }
                *subjects.entry(topic.subject.as_str()).or_insert(0) += 1;
            }
        }
        assert_eq!(
            subjects,
            BTreeMap::from([("数学", 1), ("英语", 13), ("生物", 22)])
        );
        assert_eq!(
            references,
            BTreeSet::from(["19", "22", "25", "26", "27", "28", "32", "36"])
        );
        assert_eq!(questions.len(), 72);
        assert_eq!(unit_aliases, 1);
    }

    #[test]
    fn pep_grade_six_lower_connects_preview_pages_to_their_own_diagnostics() {
        let graph = shared_catalog();
        let mut pages = BTreeMap::new();
        let mut recordings = BTreeSet::new();
        let mut planning_chapters = BTreeSet::new();
        let mut project = false;
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "人教版 PEP（三年级起点·新教材）"
                    || scope.volume != "六年级下册"
                    || scope.unit.as_deref() != Some("Unit 1 Happy together")
                    || scope.diagnostic_questions.is_empty()
                {
                    continue;
                }
                assert_eq!(scope.grade, Some(6));
                assert_eq!(scope.band.as_deref(), Some("小学"));
                assert_eq!(topic.source, "en-comp-2025");
                assert!(
                    scope
                        .chapter
                        .as_deref()
                        .unwrap()
                        .starts_with("Unit 1 Happy together · ")
                );
                let reference = scope.reference.as_deref().unwrap();
                if let Some(printed) = scope.location.strip_prefix("印刷第 ") {
                    let (page, description) = printed.split_once(" 页").unwrap();
                    let page = page.parse::<u8>().unwrap();
                    assert!((2..=7).contains(&page));
                    assert!(reference.starts_with("https://img.bim99.cn/"));
                    if topic.id == "english.be-going-to-plans" {
                        assert_eq!(page, 4);
                        assert!(description.starts_with('。'));
                        assert!(planning_chapters.insert(scope.chapter.as_deref().unwrap()));
                    } else {
                        assert!(description.starts_with(" · "));
                    }
                    *pages.entry(page).or_insert(0) += 1;
                } else {
                    assert!(scope.location.ends_with("正式印刷页待核）"));
                    assert!(reference.starts_with("https://www.pep.com.cn/"));
                    assert!(!project);
                    project = true;
                }
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions for {}", scope.location);
                };
                if topic.id == "english.be-going-to-plans" {
                    assert_eq!(basic, "english.be-going-to-plans.q1");
                    assert_eq!(transfer, "english.be-going-to-plans.q4");
                }
                for (id, transfer) in [(basic, false), (transfer, true)] {
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, transfer);
                    if let Some(filename) = question.audio.as_deref() {
                        assert!(recordings.insert(filename));
                        assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                    }
                }
            }
        }
        assert_eq!(
            pages,
            BTreeMap::from([(2, 1), (3, 3), (4, 6), (5, 4), (6, 6), (7, 3)])
        );
        assert_eq!(
            planning_chapters,
            BTreeSet::from([
                "Unit 1 Happy together · A · Let’s talk",
                "Unit 1 Happy together · A · Let’s talk · 第4页 · 读营地问句，用 be going to 表达计划",
            ])
        );
        assert!(project);
        assert_eq!(recordings.len(), 14);
    }

    // Printed headings were corrected against the book. The independent transcript still
    // uses the old labels. Match a correction only on the exact page and ordered pair.
    #[derive(Deserialize)]
    struct GradeNineCorrection {
        topic: String,
        printed: u8,
        reference: String,
        questions: [String; 2],
        chapter: String,
        location: String,
        previous_chapter: String,
        previous_location: String,
    }

    fn grade_nine_corrections() -> &'static [GradeNineCorrection] {
        static CORRECTIONS: std::sync::OnceLock<Vec<GradeNineCorrection>> =
            std::sync::OnceLock::new();
        CORRECTIONS.get_or_init(|| {
            serde_json::from_str(include_str!("../handoff/R693/corrections.json")).unwrap()
        })
    }

    fn original_grade_nine_entry<'a>(topic: &Topic, entry: &'a Edition) -> (&'a str, &'a str) {
        let chapter = entry.chapter.as_deref().unwrap();
        let correction = grade_nine_corrections().iter().find(|c| {
            c.topic == topic.id
                && c.chapter == chapter
                && Some(c.reference.as_str()) == entry.reference.as_deref()
                && c.questions.as_slice() == entry.diagnostic_questions
        });
        if let Some(c) = correction {
            assert_eq!(c.location, entry.location);
            (&c.previous_chapter, &c.previous_location)
        } else {
            (chapter, &entry.location)
        }
    }

    #[test]
    fn pep_grade_nine_lower_corrections_preserve_page_and_exact_pair() {
        let graph = shared_catalog();
        let mut corrected = BTreeSet::new();
        for c in grade_nine_corrections() {
            let topic = &graph.topics[&c.topic];
            let mut matches = topic.editions.iter().filter(|e| {
                e.name == "人教版初中英语（新教材）"
                    && e.volume == "九年级下册"
                    && e.grade == Some(9)
                    && e.chapter.as_deref() == Some(&c.chapter)
            });
            let entry = matches.next().expect("校订后的栏目须可独立选练");
            assert!(matches.next().is_none());
            assert_eq!(entry.reference.as_deref(), Some(c.reference.as_str()));
            assert_eq!(entry.diagnostic_questions, c.questions);
            assert_eq!(entry.location, c.location);
            let prefix = format!("印刷第 {} 页", c.printed);
            assert!(c.previous_location.starts_with(&prefix) && c.location.starts_with(&prefix));
            assert!(corrected.insert(&c.questions));
        }
        assert_eq!(corrected.len(), 26);
    }

    #[test]
    fn pep_grade_nine_lower_keeps_public_sample_scopes_and_question_pairs() {
        let graph = shared_catalog();
        let sample = "https://www.easethework.com/book/RJG9Xbook.html";
        let mut scopes = BTreeMap::new();
        let mut recordings = BTreeSet::new();
        let mut printed_aliases = BTreeSet::new();
        let mut printed_practice = BTreeSet::new();
        let mut new_pairs = 0;
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "人教版初中英语（九下公开样本）" || scope.volume != "九年级下册"
                {
                    continue;
                }
                assert_eq!(scope.grade, Some(9));
                assert_eq!(scope.band.as_deref(), Some("初中"));
                let chapter = scope.chapter.as_deref().unwrap();
                let reference = scope.reference.as_deref().unwrap();
                if scope.reader.as_deref() == Some("https://www.sohu.com/a/1090222739_122740674") {
                    let (_, locator) = chapter.split_once(" · 印刷第").unwrap();
                    let (page, _) = locator.split_once("页 · ").unwrap();
                    let printed_location = format!("印刷第 {page} 页");
                    let original = topic.editions.iter().find(|entry| {
                        entry.name == "人教版初中英语（新教材）"
                            && entry.volume == scope.volume
                            && entry.grade == scope.grade
                            && entry.reference.as_deref() == Some(reference)
                            && entry.location.starts_with(&printed_location)
                    });
                    let original = original.expect("选练须对应同一正式书页");
                    let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                        panic!("expected two original-page questions for {chapter}");
                    };
                    assert_ne!(original.diagnostic_questions.first(), Some(basic));
                    assert_eq!(original.diagnostic_questions.get(1), Some(transfer));
                    assert!(!graph.questions[basic].transfer);
                    assert!(graph.questions[basic].textbook_only);
                    assert!(graph.questions[transfer].transfer);
                    assert!(scope.has_page_reference());
                    assert!(printed_practice.insert((topic.id.as_str(), page)));
                    continue;
                }
                assert_eq!(scope.reader.as_deref(), Some(sample));
                let Some(anchor) = reference.strip_prefix(sample) else {
                    let (original_chapter, printed_page) =
                        chapter.rsplit_once(" · 同版印刷第").unwrap();
                    let printed_page = printed_page
                        .strip_suffix('页')
                        .unwrap()
                        .parse::<u8>()
                        .unwrap();
                    assert!(printed_aliases.insert(chapter));
                    let original = topic
                        .editions
                        .iter()
                        .find(|record| {
                            record.name == scope.name
                                && record.volume == scope.volume
                                && record.grade == scope.grade
                                && record.chapter.as_deref() == Some(original_chapter)
                                && record.reference.as_deref().is_some_and(|url| {
                                    url.strip_prefix(sample)
                                        .is_some_and(|anchor| anchor.starts_with("#u"))
                                })
                        })
                        .expect("印刷页别名须保留同章转录记录");
                    let printed = topic
                        .editions
                        .iter()
                        .find(|record| {
                            record.name == "人教版初中英语（新教材）"
                                && record.volume == scope.volume
                                && record.grade == scope.grade
                                && record.reference.as_deref() == Some(reference)
                                && original_grade_nine_entry(topic, record).0 == original_chapter
                                && record
                                    .location
                                    .starts_with(&format!("印刷第 {printed_page} 页"))
                        })
                        .expect("转录别名须对应同一正式书页");
                    assert_eq!(scope.diagnostic_questions, original.diagnostic_questions);
                    assert_eq!(scope.diagnostic_questions, printed.diagnostic_questions);
                    assert!(scope.has_page_reference());
                    continue;
                };
                assert!(anchor.starts_with("#u"));
                assert!(scopes.insert(chapter, anchor).is_none());
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions for {chapter}");
                };
                let independent = basic.contains(".pep9-lower-source-");
                new_pairs += usize::from(independent);
                for (id, transfer) in [(basic, false), (transfer, true)] {
                    assert_eq!(id.contains(".pep9-lower-source-"), independent);
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, transfer);
                    if independent && let Some(filename) = question.audio.as_deref() {
                        assert!(recordings.insert(filename));
                        assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                    }
                }
            }
        }
        assert_eq!(scopes.len(), 106);
        assert_eq!(printed_aliases.len(), 30);
        assert_eq!(
            printed_practice,
            BTreeSet::from([("english.author-purpose-evidence", "27")])
        );
        assert!(
            printed_aliases
                .iter()
                .all(|chapter| !scopes.contains_key(chapter))
        );
        assert_eq!(scopes["Unit 3 · Writing · 为作品写有依据的图注"], "#u3-s20");
        assert_eq!(
            scopes["Unit 3 · Writing 3a–3c · 用时间线和资料卡写艺术家简介"],
            "#u3-s19",
        );
        assert_eq!(
            scopes["Drama 2 · 按原有线索改编"],
            "#u5-s29:~:text=The%20Necklace",
        );
        assert_eq!(new_pairs, 30);
        assert_eq!(recordings.len(), 10);
    }

    #[test]
    fn pep_grade_nine_lower_printed_pages_resolve_the_same_sample_questions() {
        let graph = shared_catalog();
        let mut pages = BTreeSet::new();
        let mut grade_nine_pairs = BTreeMap::new();
        let mut supplemental_pages = BTreeSet::new();
        let mut drama_scenes = BTreeMap::new();
        let mut printed = 0;
        let mut supplemental = 0;
        let mut reused = 0;
        let mut ending_activities = BTreeMap::new();
        for topic in graph.topics.values() {
            for scope in topic.editions.iter().filter(|scope| {
                scope.name == "人教版初中英语（新教材）"
                    && scope.volume == "九年级下册"
                    && !scope.diagnostic_questions.is_empty()
                    && !scope.chapter.as_deref().is_some_and(|chapter| {
                        chapter.starts_with("词项 · ")
                            || chapter.starts_with("字母表 · ")
                            || chapter.starts_with("动词 · ")
                    })
            }) {
                assert_eq!(scope.grade, Some(9));
                assert_eq!(scope.band.as_deref(), Some("初中"));
                assert_eq!(
                    scope.reader.as_deref(),
                    Some("https://www.sohu.com/a/1090222739_122740674")
                );
                let reference = scope.reference.as_deref().unwrap();
                assert!(reference.contains(".itc.cn/q_70/images01/20261020/"));
                assert!(reference.ends_with(".jpeg"));
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected a question pair for {}", scope.location);
                };
                assert_eq!(graph.questions[basic].topic, topic.id);
                assert_eq!(graph.questions[transfer].topic, topic.id);
                assert!(!graph.questions[basic].transfer);
                assert!(graph.questions[transfer].transfer);
                let chapter = scope.chapter.as_deref().unwrap();
                let ending = "Drama 1 The Nine-Coloured Deer · Act 3";
                if let Some(description) = scope
                    .location
                    .strip_prefix("印刷第65页（独立书影文件第1页）。")
                {
                    assert!(!description.trim().is_empty());
                    assert_eq!(
                        reference,
                        "https://q2.itc.cn/q_70/images01/20261020/a6ce4b70687449e2af8b92cf416904a0.jpeg"
                    );
                    let routes = ending_activities
                        .entry((topic.id.as_str(), scope.diagnostic_questions.as_slice()))
                        .or_insert_with(BTreeSet::new);
                    assert!(
                        chapter == ending
                            || chapter.strip_prefix(ending).is_some_and(|label| {
                                label.starts_with(" · ") && label.contains(" · 第65页 · ")
                            })
                    );
                    assert!(routes.insert(chapter == ending));
                    continue;
                }
                let (page, description) = scope
                    .location
                    .strip_prefix("印刷第 ")
                    .unwrap()
                    .split_once(" 页")
                    .unwrap();
                let page = page.parse::<u8>().unwrap();
                if matches!(page, 58 | 67) {
                    let (expected, image) = match page {
                        58 => (
                            "english.check-alternating-line-lengths-by-pronounced-syllables",
                            "https://q3.itc.cn/q_70/images01/20261020/e1710a25831c467d88bdc2d2d55d0fd5.jpeg",
                        ),
                        67 => (
                            "english.track-a-stage-prop-by-its-actual-handover",
                            "https://q7.itc.cn/q_70/images01/20261020/3f9d53ad64d34426bc41dc2b051b520f.jpeg",
                        ),
                        _ => unreachable!(),
                    };
                    assert_eq!(topic.id, expected);
                    assert_eq!(reference, image);
                    assert_eq!(*basic, format!("{expected}.q1"));
                    assert_eq!(*transfer, format!("{expected}.q2"));
                }
                let (sample_chapter, original_location) = original_grade_nine_entry(topic, scope);
                let supplement = format!("印刷第 {page} 页，2024 年审定本公开书影。");
                assert!(
                    description.starts_with(" · ")
                        || description.starts_with("，2024 年审定本公开书影。")
                );
                if original_location.starts_with(&supplement) {
                    supplemental += 1;
                    supplemental_pages.insert(page);
                } else {
                    assert!(description.starts_with(" · "));
                    if topic.id.starts_with("english.pep9-") && basic.ends_with(".basic") {
                        assert_eq!(topic.grade, 9);
                        assert_eq!(*basic, format!("{}.basic", topic.id));
                        assert_eq!(*transfer, format!("{}.transfer", topic.id));
                        assert!(grade_nine_pairs.insert(page, topic.id.as_str()).is_none());
                    }
                    printed += 1;
                }
                pages.insert(page);
                if let Some((play, rest)) = chapter.split_once(" · ")
                    && play.starts_with("Drama ")
                    && let Some((scene, _)) = rest.split_once(" · ")
                    && scene.starts_with("Act ")
                {
                    assert!(drama_scenes.insert((play, scene), page).is_none());
                }
                if let Some(previous) = topic.editions.iter().find(|other| {
                    other.name == "人教版初中英语（九下公开样本）"
                        && other.volume == scope.volume
                        && other.chapter.as_deref() == Some(sample_chapter)
                }) {
                    reused += 1;
                    assert_eq!(scope.diagnostic_questions, previous.diagnostic_questions);
                    assert!(
                        previous
                            .reference
                            .as_deref()
                            .unwrap()
                            .contains("easethework.com")
                    );
                }
            }
        }
        assert!((1..=64).chain(66..=73).all(|page| pages.contains(&page)));
        assert_eq!(
            drama_scenes,
            BTreeMap::from([
                (("Drama 1", "Act 1"), 60),
                (("Drama 1", "Act 2 Scene 1"), 61),
                (("Drama 1", "Act 2 Scene 2"), 62),
                (("Drama 1", "Act 2 Scene 3"), 62),
                (("Drama 1", "Act 2 Scenes 2–3"), 62),
                (("Drama 1", "Act 3"), 63),
                (("Drama 2", "Act 1 Scene 1"), 66),
                (("Drama 2", "Act 1 Scene 2"), 66),
                (("Drama 2", "Act 1 Scene 2（续）"), 67),
                (("Drama 2", "Act 1 Scene 3"), 68),
                (("Drama 2", "Act 2 Scene 1"), 69),
                (("Drama 2", "Act 2 Scene 2"), 70),
                (("Drama 2", "Act 2 Scene 3"), 70),
                (("Drama 2", "Act 3 Scene 1"), 71),
                (("Drama 2", "Act 3 Scene 2"), 72),
            ])
        );
        assert_eq!(
            grade_nine_pairs,
            BTreeMap::from([
                (15, "english.pep9-revise-a-guess-when-a-label-is-found"),
                (
                    27,
                    "english.pep9-infer-an-art-writers-purpose-from-the-ending"
                ),
                (
                    82,
                    "english.pep9-distinguish-an-impossible-guess-from-a-ban"
                ),
            ])
        );
        assert_eq!(printed, 137 + grade_nine_pairs.len());
        assert_eq!(supplemental, 21);
        assert_eq!(
            supplemental_pages,
            BTreeSet::from([19, 24, 25, 35, 39, 42, 45, 46, 47, 48, 50, 73])
        );
        assert_eq!(reused, 106);
        assert_eq!(
            ending_activities
                .keys()
                .map(|(topic, _)| *topic)
                .collect::<Vec<_>>(),
            [
                "english.check-story-action-against-a-promise",
                "english.story-resolve-conflict-from-two-perspectives",
            ]
        );
        assert!(ending_activities.values().all(|routes| routes.len() == 2));
    }

    #[test]
    fn shanghai_grade_six_lower_lessons_use_the_five_four_volume_and_original_images() {
        let (locations, _) = check_shanghai_lesson_images(
            6,
            7,
            "六年级下册",
            "ec3945f9-9e54-f3f1-471c-45d9675fa73b.t/zh-CN/1771057435928",
            &[
                "Unit 1 Everyone is different · A2–A3 · Listening · 从诗歌关键词记下人物及特点",
                "Unit 2 Rules around us · D1–D5 · Writing · 把活动、集合信息和规则写进正式通知",
                "Unit 3 Festivals across cultures · C1–C5 · Reading · 按共有维度比较两处节日记录",
                "Unit 4 Weather and our lives · C · Grammar in use · 用 it 表示天气、时距和对行动的评价",
                "Unit 5 Green neighbourhood · C · Grammar in use · 用 can、may、should 表达能力、可能和建议",
                "Unit 6 Famous people in history · E · Project · 让邮票图像和短文对应同一人物贡献",
                "文化角 · Bridging cultures II · 评议来访方案并说明限制和理由",
                "文学角 · A scene to act out · 分清演员台词、舞台动作与接话提示",
            ],
        );
        assert!(locations >= 87);
    }

    #[test]
    fn shanghai_grade_six_lower_appendices_cover_each_printed_group() {
        let graph = shared_catalog();
        let groups: [(&str, u16, &[usize]); 5] = [
            ("Notes", 97, &[6, 4, 4]),
            ("Sound file", 100, &[29, 24]),
            ("Word study support", 102, &[1, 2, 1, 2]),
            ("My learning notes", 106, &[4, 5]),
            ("Grammar file", 108, &[4, 3, 3, 3, 4, 5, 5, 3, 4, 4, 2]),
        ];
        let sound_groups = [
            "b", "c", "d", "f", "g", "h", "j", "k", "l", "m", "n", "p", "r", "s", "t", "v", "w",
            "x", "y", "z", "ch", "sh", "tch", "th", "wh", "wr", "ph", "gh", "bl", "cl", "fl", "gl",
            "pl", "sl", "br", "cr", "dr", "fr", "gr", "pr", "tr", "ge", "dge", "qu", "ng", "nk",
            "kn", "gn", "ck", "sc", "sk", "spr", "str",
        ];
        let mut heard = BTreeSet::new();
        let mut recordings = BTreeSet::new();
        let asset = "ec3945f9-9e54-f3f1-471c-45d9675fa73b.t/zh-CN/1771057435928";
        for (group, first, expected) in groups {
            let prefix = format!("附录 · {group} · ");
            let mut pages = BTreeMap::new();
            for topic in graph.topics.values() {
                for scope in &topic.editions {
                    if scope.name != "沪教版初中英语（五四学制·新教材）"
                        || scope.volume != "六年级下册"
                    {
                        continue;
                    }
                    let Some(label) = scope
                        .chapter
                        .as_deref()
                        .and_then(|chapter| chapter.strip_prefix(&prefix))
                    else {
                        continue;
                    };
                    let (page, _) = scope.location.split_once(" 页 · ").unwrap();
                    let page = page
                        .strip_prefix("印刷第 ")
                        .unwrap()
                        .parse::<u16>()
                        .unwrap();
                    let image = format!("/{asset}/transcode/image/{}.jpg", page + 7);
                    assert!(scope.reference.as_deref().unwrap().ends_with(&image));
                    assert_eq!(scope.grade, Some(6));
                    assert_eq!(scope.band.as_deref(), Some("初中"));
                    assert_eq!(topic.source, "en-comp-2025");
                    *pages.entry(page).or_insert(0) += 1;
                    let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                        panic!("expected two questions at {label}");
                    };
                    if group == "Sound file" {
                        assert!(heard.insert(label.split_once(' ').unwrap().1));
                    }
                    for (id, is_transfer) in [(basic, false), (transfer, true)] {
                        let q = &graph.questions[id];
                        assert_eq!(q.topic, topic.id);
                        assert_eq!(q.transfer, is_transfer);
                        if group == "Sound file" || label.contains("辨认规则过去式 -ed") {
                            let filename = q.audio.as_deref().unwrap();
                            assert!(recordings.insert(filename));
                            assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                        }
                    }
                }
            }
            assert!(
                pages
                    .into_iter()
                    .eq((first..).zip(expected.iter().copied())),
                "{group}"
            );
        }
        assert_eq!(heard, BTreeSet::from(sound_groups));
        assert_eq!(recordings.len(), 108);
    }

    #[test]
    fn shanghai_grade_seven_lower_appendices_match_pages_and_recordings() {
        let graph = shared_catalog();
        let groups: [(&str, u16, &[usize]); 5] = [
            ("附录注释", 107, &[2, 5, 2]),
            ("附录语音", 110, &[9, 13, 14]),
            ("附录词汇整理", 113, &[3, 3, 4, 3, 1]),
            ("附录学习笔记", 118, &[5, 3]),
            ("附录语法", 120, &[2, 3, 4, 4, 2, 2, 3, 3, 1]),
        ];
        let mut counts = BTreeMap::new();
        let mut recordings = BTreeSet::new();
        let mut corrected_pair = false;
        let asset = "5f72a1e5-6754-7c81-9759-b7f310b16263.t/zh-CN/1771057435958";
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "沪教版初中英语（五四学制·新教材）" || scope.volume != "七年级下册"
                {
                    continue;
                }
                if scope.chapter.as_deref() == Some("附录 · 语音表 · 听辨 /θ/ 与 /ð/") {
                    let image = format!("/{asset}/transcode/image/117.jpg");
                    assert!(scope.reference.as_deref().unwrap().ends_with(&image));
                    assert_eq!(scope.unit.as_deref(), Some("附录语音"));
                    assert_eq!(scope.diagnostic_questions.len(), 2);
                    for id in &scope.diagnostic_questions {
                        assert!(id.contains(".shanghai54-g7-upper-appendix-sound-preview-th-"));
                    }
                    corrected_pair = true;
                }
                if !scope
                    .diagnostic_questions
                    .iter()
                    .any(|id| id.contains(".shanghai54-g7-lower-appendix-"))
                {
                    continue;
                }
                let unit = scope.unit.as_deref().unwrap();
                let (page, _) = scope.location.split_once(" 页 · ").unwrap();
                let page = page
                    .strip_prefix("印刷第 ")
                    .unwrap()
                    .parse::<u16>()
                    .unwrap();
                let image = format!("/{asset}/transcode/image/{}.jpg", page + 7);
                assert!(scope.reference.as_deref().unwrap().ends_with(&image));
                assert_eq!(scope.grade, Some(7));
                assert_eq!(scope.band.as_deref(), Some("初中"));
                assert_eq!(topic.source, "en-comp-2025");
                *counts
                    .entry(unit)
                    .or_insert_with(BTreeMap::new)
                    .entry(page)
                    .or_insert(0) += 1;
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions at {}", scope.location);
                };
                for (id, is_transfer) in [(basic, false), (transfer, true)] {
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, is_transfer);
                    if unit == "附录语音" {
                        let filename = question.audio.as_deref().unwrap();
                        assert!(recordings.insert(filename));
                        assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                    }
                }
            }
        }
        assert_eq!(counts.len(), groups.len());
        for (unit, first, pages) in groups {
            assert!(
                counts[unit]
                    .iter()
                    .map(|(&page, &count)| (page, count))
                    .eq((first..).zip(pages.iter().copied())),
                "{unit}"
            );
        }
        assert!(corrected_pair);
        assert_eq!(recordings.len(), 72);
    }

    #[test]
    fn shanghai_grade_eight_upper_appendices_match_pages_and_recordings() {
        check_shanghai_study_appendices(
            8,
            "八年级上册",
            "dbfcba4a-fe4e-1693-0c18-cabaccfe81cb.t/zh-CN/1787711148393",
            &[
                ("附录注释", 109, &[3, 4, 3, 3, 3, 1]),
                ("附录语音", 115, &[5, 5, 3]),
                ("附录词汇整理", 118, &[3, 1, 1, 3, 2]),
                ("附录学习笔记", 123, &[4, 3]),
                ("附录语法", 125, &[2, 3, 2, 2, 4, 2, 3, 2, 1]),
            ],
            20,
        );
    }

    #[test]
    fn shanghai_grade_eight_lower_appendices_match_pages_and_recordings() {
        check_shanghai_study_appendices(
            8,
            "八年级下册",
            "a5e66ba2-d435-9e52-1dc4-0034467293d2.t/zh-CN/1771057435975",
            &[
                ("附录注释", 109, &[6, 7, 4, 5, 1]),
                ("附录语音", 114, &[5, 2]),
                ("附录词汇整理", 116, &[1, 4, 4, 2]),
                ("附录学习笔记", 120, &[7, 2]),
                ("附录语法", 122, &[5, 3, 4, 2, 4, 2, 2]),
            ],
            6,
        );
    }

    #[test]
    fn shanghai_grade_nine_upper_appendices_match_pages_and_recordings() {
        check_shanghai_study_appendices(
            9,
            "九年级上册",
            "1dcc5207-c993-09a4-09a8-079686747f38.t/zh-CN/1786675956828",
            &[
                ("附录注释", 109, &[4, 4, 3, 4, 4, 3, 4, 1]),
                ("附录语音", 117, &[4, 4, 2, 2]),
                ("附录词汇整理", 121, &[6, 2, 1, 1]),
                ("附录学习笔记", 125, &[6]),
                ("附录语法", 126, &[3, 3, 3, 4, 5, 2]),
            ],
            14,
        );
    }

    fn check_shanghai_study_appendices(
        grade: u8,
        volume: &str,
        asset: &str,
        groups: &[(&str, u16, &[usize])],
        expected_recordings: usize,
    ) {
        let graph = shared_catalog();
        let mut counts = BTreeMap::new();
        let mut recordings = BTreeSet::new();
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "沪教版初中英语（五四学制·新教材）" || scope.volume != volume
                {
                    continue;
                }
                let unit = scope.unit.as_deref().unwrap_or_default();
                if !groups.iter().any(|&(expected, _, _)| expected == unit) {
                    continue;
                }
                let (page, _) = scope.location.split_once(" 页 · ").unwrap();
                let page = page
                    .strip_prefix("印刷第 ")
                    .unwrap()
                    .parse::<u16>()
                    .unwrap();
                let image = format!("/{asset}/transcode/image/{}.jpg", page + 7);
                assert!(scope.reference.as_deref().unwrap().ends_with(&image));
                assert_eq!(scope.grade, Some(grade));
                assert_eq!(scope.band.as_deref(), Some("初中"));
                assert_eq!(topic.source, "en-comp-2025");
                *counts
                    .entry(unit)
                    .or_insert_with(BTreeMap::new)
                    .entry(page)
                    .or_insert(0) += 1;
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions at {}", scope.location);
                };
                for (id, is_transfer) in [(basic, false), (transfer, true)] {
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, is_transfer);
                    if let Some(filename) = question.audio.as_deref() {
                        assert_eq!(unit, "附录语音");
                        assert!(recordings.insert(filename));
                        assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                    }
                }
            }
        }
        assert_eq!(counts.len(), groups.len());
        for &(unit, first, pages) in groups {
            assert!(
                counts[unit]
                    .iter()
                    .map(|(&page, &count)| (page, count))
                    .eq((first..).zip(pages.iter().copied())),
                "{unit}"
            );
        }
        assert_eq!(recordings.len(), expected_recordings);
    }

    #[test]
    fn shanghai_grade_seven_upper_appendices_match_printed_pages_and_recordings() {
        let graph = shared_catalog();
        let groups: [(&str, u16, &[usize]); 5] = [
            ("附录注释", 119, &[4, 4, 1]),
            ("附录语音", 122, &[16, 18, 10]),
            ("附录词汇整理", 125, &[1, 2, 1, 3, 1]),
            ("附录学习笔记", 130, &[4, 4]),
            ("附录语法", 132, &[2, 2, 2, 3, 4, 3, 3, 2, 3]),
        ];
        let mut counts = BTreeMap::new();
        let mut recordings = BTreeSet::new();
        let mut legacy = false;
        let asset = "9dafb61c-5293-2faf-f0a1-59e20b43eaed.t/zh-CN/1787711148323";
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != "沪教版初中英语（五四学制·新教材）"
                    || scope.volume != "七年级上册"
                    || !scope
                        .diagnostic_questions
                        .iter()
                        .any(|id| id.contains(".shanghai54-g7-upper-appendix-"))
                {
                    continue;
                }
                let unit = scope.unit.as_deref().unwrap();
                let (page, _) = scope.location.split_once(" 页 · ").unwrap();
                let page = page
                    .strip_prefix("印刷第 ")
                    .unwrap()
                    .parse::<u16>()
                    .unwrap();
                let image = format!("/{asset}/transcode/image/{}.jpg", page + 9);
                assert!(scope.reference.as_deref().unwrap().ends_with(&image));
                assert_eq!(scope.grade, Some(7));
                assert_eq!(scope.band.as_deref(), Some("初中"));
                assert_eq!(topic.source, "en-comp-2025");
                *counts
                    .entry(unit)
                    .or_insert_with(BTreeMap::new)
                    .entry(page)
                    .or_insert(0) += 1;
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    panic!("expected two questions at {}", scope.location);
                };
                for (id, difficulty) in [(basic, false), (transfer, true)] {
                    let question = &graph.questions[id];
                    assert_eq!(question.topic, topic.id);
                    assert_eq!(question.transfer, difficulty);
                    if unit == "附录语音" {
                        let filename = question.audio.as_deref().unwrap();
                        assert!(recordings.insert(filename));
                        assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                    }
                }
                if scope.chapter.as_deref() == Some("附录 · 语音表 · 用音标查 /ɪ/ 与 /iː/")
                {
                    legacy = true;
                    assert!(transfer.ends_with("-short-i-transfer"));
                }
            }
        }
        assert_eq!(counts.len(), groups.len());
        for (unit, first, expected) in groups {
            assert!(
                counts[unit]
                    .iter()
                    .map(|(&page, &n)| (page, n))
                    .eq((first..).zip(expected.iter().copied())),
                "{unit}"
            );
        }
        assert!(legacy);
        assert_eq!(recordings.len(), 88);
    }

    #[test]
    fn shanghai_grade_six_study_appendices_cover_each_printed_page() {
        let graph = shared_catalog();
        let groups: [(&str, u16, &[usize]); 4] = [
            ("Notes", 107, &[6, 6, 6, 4]),
            ("Word study support", 113, &[1, 1, 2, 2]),
            ("My learning notes", 117, &[6, 4]),
            (
                "Grammar file",
                119,
                &[2, 3, 3, 2, 3, 2, 2, 3, 2, 1, 2, 1, 3, 3, 2],
            ),
        ];
        for (group, first, expected) in groups {
            let prefix = format!("附录 · {group} · ");
            let mut by_page = BTreeMap::new();
            for scope in graph.topics.values().flat_map(|topic| &topic.editions) {
                if scope.name != "沪教版初中英语（五四学制·新教材）"
                    || scope.volume != "六年级上册"
                    || !scope
                        .chapter
                        .as_deref()
                        .is_some_and(|s| s.starts_with(&prefix))
                {
                    continue;
                }
                let page = scope
                    .location
                    .strip_prefix("印刷第 ")
                    .unwrap()
                    .split_once(" 页 · ")
                    .unwrap()
                    .0
                    .parse::<u16>()
                    .unwrap();
                *by_page.entry(page).or_insert(0) += 1;
            }
            assert!(
                by_page
                    .into_iter()
                    .eq((first..).zip(expected.iter().copied())),
                "{group} 逐页入口与核对登记不符"
            );
        }
    }

    #[test]
    fn shanghai_grade_six_sound_file_registers_each_group_with_two_recordings() {
        let graph = shared_catalog();
        let expected: [(&str, &[&str]); 2] = [
            (
                "120.jpg",
                &[
                    "a", "e", "i", "o", "u", "ai", "air", "al", "ar", "are", "au", "aw", "ay",
                    "ea", "ear", "ee", "ei", "er",
                ],
            ),
            (
                "121.jpg",
                &[
                    "ere", "ew", "ie", "ir", "ire", "oa", "oi", "or", "ore", "ou", "our", "ow",
                    "oy", "ur", "ure",
                ],
            ),
        ];
        let mut editions = BTreeMap::new();
        for topic in graph.topics.values() {
            for placement in &topic.editions {
                if placement.name == "沪教版初中英语（五四学制·新教材）"
                    && placement.volume == "六年级上册"
                    && placement.unit.as_deref() == Some("附录语音")
                {
                    let chapter = placement.chapter.as_deref().unwrap();
                    assert!(editions.insert(chapter, (topic, placement)).is_none());
                }
            }
        }
        assert_eq!(editions.len(), 33);

        let mut recordings = BTreeSet::new();
        for (image, groups) in expected {
            for group in groups {
                let label = if group.len() == 1 {
                    "元音字母"
                } else {
                    "字母组合"
                };
                let chapter = format!("附录 · Sound file · {label} {group}");
                let (topic, placement) = editions[chapter.as_str()];
                let path = format!(
                    "/060066ae-cd3b-d133-02c2-e34685671790.t/zh-CN/1787711148392/transcode/image/{image}"
                );
                assert!(placement.reference.as_deref().unwrap().ends_with(&path));
                assert_eq!(placement.grade, Some(6));
                assert_eq!(placement.band.as_deref(), Some("初中"));
                assert_eq!(topic.source, "en-comp-2025");

                let [basic, transfer] = placement.diagnostic_questions.as_slice() else {
                    panic!("expected two questions at {chapter}");
                };
                for (id, is_transfer) in [(basic, false), (transfer, true)] {
                    let q = &graph.questions[id];
                    assert_eq!(q.topic, topic.id);
                    assert_eq!(q.transfer, is_transfer);
                    let filename = q.audio.as_deref().unwrap();
                    assert!(recordings.insert(filename));
                    assert!(crate::audio::wav(filename).unwrap().starts_with(b"RIFF"));
                }
            }
        }
    }

    fn check_shanghai_lesson_images(
        grade: u8,
        page_offset: u16,
        volume: &str,
        asset: &str,
        chapters: &[&str],
    ) -> (usize, usize) {
        let graph = shared_catalog();
        let filter = Filter {
            subject: Some("英语".into()),
            grade: Some(grade),
            band: Some("初中".into()),
            edition: Some("沪教版初中英语（五四学制·新教材）".into()),
            volume: Some(volume.into()),
            ..Filter::default()
        };
        // Parallel catalog resources have their own slide numbering and may
        // repeat a chapter title. Check them separately from the indexed book.
        let pages: Vec<serde_json::Value> = serde_json::from_str(include_str!(
            "../content/textbooks/english-parallel-pages.json"
        ))
        .unwrap();
        let mut parallel: std::collections::BTreeMap<_, _> = pages
            .iter()
            .filter(|page| {
                page["name"] == filter.edition.as_deref().unwrap() && page["volume"] == volume
            })
            .map(|page| (page["reference"].as_str().unwrap(), page))
            .collect();
        let mut located = BTreeSet::new();
        let mut practice_pages = BTreeSet::new();
        let mut originals = BTreeSet::new();
        let mut extensions = BTreeSet::new();
        for topic in graph.search(&filter) {
            for placement in topic
                .editions
                .iter()
                .filter(|p| filter.matches_edition(topic, p))
            {
                let reference = placement.reference.as_deref().unwrap();
                let [basic, transfer] = placement.diagnostic_questions.as_slice() else {
                    panic!("expected two questions at {}", placement.location);
                };
                assert_eq!(graph.questions[basic].topic, topic.id);
                assert_eq!(graph.questions[transfer].topic, topic.id);
                assert!(!graph.questions[basic].transfer && graph.questions[transfer].transfer);
                if let Some(page) = parallel.remove(reference) {
                    let book = page["book"].as_str().unwrap();
                    let slide = page["slide"].as_u64().unwrap();
                    assert_eq!(page["grade"], grade);
                    assert_eq!(page["topic"], topic.id);
                    assert_eq!(page["questions"][0], basic.as_str());
                    assert_eq!(page["questions"][1], transfer.as_str());
                    assert!(placement.reader.as_deref().unwrap().contains(book));
                    assert!(reference.ends_with(&format!("/image/{slide}.jpg")));
                    assert!(
                        placement
                            .location
                            .contains(&format!("国家平台第 {slide} 图"))
                    );
                    continue;
                }
                let extension = placement
                    .unit
                    .as_deref()
                    .and_then(|u| u.strip_suffix(" · 原页专练 · 原创迁移练习"));
                if let Some(unit) = placement
                    .unit
                    .as_deref()
                    .and_then(|name| name.strip_suffix(" · 原页专练"))
                    .or(extension)
                {
                    let (number, source) = placement
                        .location
                        .strip_prefix("印刷第")
                        .and_then(|s| s.split_once("页（"))
                        .expect("practice must identify a printed page and its source");
                    let printed = number.parse::<u16>().unwrap();
                    assert!(printed > 0);
                    if extension.is_none() {
                        assert!(practice_pages.insert(printed));
                        originals.insert((unit, printed, reference));
                    } else {
                        assert!(source.contains("原创迁移练习"));
                        extensions.insert((unit, printed, reference));
                    }
                    let leaf = printed.checked_add(page_offset).unwrap();
                    assert_eq!(placement.grade, Some(grade));
                    assert_eq!(placement.band.as_deref(), Some("初中"));
                    let chapter = placement.chapter.as_deref().unwrap();
                    let label = if extension.is_some() {
                        " · 原页专练"
                    } else {
                        ""
                    };
                    assert!(chapter.starts_with(&format!("{unit}{label} · 第{printed}页 · ")));
                    if source.starts_with(&format!("PDF 第{leaf}页）。")) {
                        let (id, _) = asset.split_once(".t/").unwrap();
                        assert_eq!(
                            reference,
                            format!("https://jks-ai.bdfz.net/pdf/{id}#page={leaf}")
                        );
                    } else {
                        assert!(source.starts_with(&format!("国家平台第{leaf}图）。")));
                        assert!(
                            reference.ends_with(&format!("/{asset}/transcode/image/{leaf}.jpg"))
                        );
                    }
                } else {
                    let (page, _) = placement.location.split_once(" 页 · ").unwrap();
                    let printed = page
                        .strip_prefix("印刷第 ")
                        .unwrap()
                        .parse::<u16>()
                        .unwrap();
                    let image = format!("/{asset}/transcode/image/{}.jpg", printed + page_offset);
                    assert!(reference.ends_with(&image));
                }
                assert!(located.insert(placement.chapter.as_deref().unwrap()));
            }
        }
        assert!(parallel.is_empty(), "{volume} 缺另册页面");
        assert!(
            extensions.is_subset(&originals),
            "迁移练习须对应同单元、同页的原页专练"
        );
        for chapter in chapters {
            assert!(located.contains(chapter), "missing entry {chapter}");
        }
        (located.len(), practice_pages.len())
    }

    #[test]
    fn grade_and_edition_filters_are_independent() {
        let graph = shared_catalog();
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
    fn vocabulary_search_finds_the_percent_symbol_in_both_widths() {
        let graph = shared_catalog();
        let mut filter = Filter {
            subject: Some("日语".into()),
            grade: Some(9),
            edition: Some("人教版义务教育日语（2022年课标修订）".into()),
            volume: Some("九年级全一册".into()),
            unit: Some("词汇索引 · 第 7 课生词表 1".into()),
            ..Filter::default()
        };
        for query in ["%", "％", "パーセント"] {
            filter.q = query.into();
            let [topic] = graph.search(&filter)[..] else {
                panic!("expected one percent vocabulary topic for {query}");
            };
            assert_eq!(topic.id, "ja.pep9-vocabulary-112-03");
        }
    }

    #[test]
    fn grade_uses_the_selected_textbook_placement() {
        let graph = shared_catalog();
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
        let graph = shared_catalog();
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
        let graph = shared_catalog();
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
        let graph = shared_catalog();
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
        let graph = shared_catalog();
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
            [
                "一次函数的图象和性质",
                "第二十三章 一次函数",
                "23.2 一次函数的图象和性质",
                "23.2 一次函数的图象和性质 · 第119页 · 把正比例表中的成对数据画在经过原点的直线上",
            ]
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
        let graph = shared_catalog();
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
        let endpoints = ["physics.displaced-volume", "physics.buoyancy"];
        content
            .topics
            .retain(|topic| endpoints.contains(&topic.id.as_str()));
        for topic in &mut content.topics {
            topic.editions.clear();
        }
        content.questions.clear();
        content
            .links
            .retain(|link| link.prerequisite == endpoints[0] && link.unlocks == endpoints[1]);
        assert_eq!(content.links.len(), 1);
        content.links.push(Link {
            prerequisite: "physics.buoyancy".into(),
            unlocks: "physics.displaced-volume".into(),
            strength: Strength::Helpful,
            reason: "cycle test".into(),
        });
        let error = Catalog::build(content).err().unwrap();
        assert!(
            error.to_string().contains("prerequisite cycle"),
            "expected a prerequisite cycle, got {error}"
        );
    }
}
