use crate::catalog::{Catalog, Observation, Topic};
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};

pub const GUIDANCE: &str = include_str!("../content/practice/japanese-russian.json");
pub const EUROPEAN_GUIDANCE: &str = include_str!("../content/practice/german-french-spanish.json");
pub const JAPANESE_GRADE7_GUIDANCE: &str =
    include_str!("../content/practice/japanese-pep-grade7.json");
pub const JAPANESE_GRADE8_GUIDANCE: &str =
    include_str!("../content/practice/japanese-pep-grade8.json");
pub const JAPANESE_GRADE9_GUIDANCE: &str =
    include_str!("../content/practice/japanese-pep-grade9.json");
pub const JAPANESE_SENIOR_REQUIRED1_GUIDANCE: &str =
    include_str!("../content/practice/japanese-pep-senior-required1.json");
pub const RUSSIAN_GRADE7_UPPER_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-grade7-upper.json");
pub const RUSSIAN_GRADE7_LOWER_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-grade7-lower.json");
pub const RUSSIAN_GRADE8_UPPER_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-grade8-upper.json");
pub const RUSSIAN_GRADE8_LOWER_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-grade8-lower.json");
pub const RUSSIAN_GRADE9_UPPER_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-grade9-upper.json");
pub const RUSSIAN_SENIOR_REQUIRED1_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-required1.json");
pub const RUSSIAN_SENIOR_REQUIRED2_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-required2.json");
pub const RUSSIAN_SENIOR_REQUIRED3_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-required3.json");
pub const RUSSIAN_SENIOR_SELECTIVE1_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-selective1.json");
pub const RUSSIAN_SENIOR_SELECTIVE2_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-selective2.json");
pub const RUSSIAN_SENIOR_SELECTIVE3_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-selective3.json");
pub const RUSSIAN_SENIOR_SELECTIVE4_GUIDANCE: &str =
    include_str!("../content/practice/russian-pep-senior-selective4.json");

const JAPANESE_PEP_EDITION: &str = "人教版义务教育日语（2022年课标修订）";
const JAPANESE_GRADE7_VOLUME: &str = "七年级全一册";
const JAPANESE_GRADE7_SOURCE: &str = "ja-pep-grade7";
const JAPANESE_GRADE8_VOLUME: &str = "八年级全一册";
const JAPANESE_GRADE8_SOURCE: &str = "ja-pep-grade8";
const JAPANESE_GRADE9_VOLUME: &str = "九年级全一册";
const JAPANESE_GRADE9_SOURCE: &str = "ja-pep-grade9";
const JAPANESE_SENIOR_PEP_EDITION: &str = "人教版普通高中日语";
const JAPANESE_SENIOR_REQUIRED1_VOLUME: &str = "必修第一册";
const JAPANESE_SENIOR_REQUIRED1_SOURCE: &str = "ja-pep-senior-required1";
const RUSSIAN_PEP_EDITION: &str = "人教版义务教育俄语（2022年课标修订）";
const RUSSIAN_GRADE7_UPPER_VOLUME: &str = "七年级上册";
const RUSSIAN_GRADE7_UPPER_SOURCE: &str = "ru-pep-grade7-upper";
const RUSSIAN_GRADE7_UPPER_BOOK_ID: &str = "920b02e2-b783-d924-0ee8-24f4e76989eb";
const RUSSIAN_GRADE7_UPPER_TRANSCRIPT: &str =
    "https://www.yeyulingfeng.com/wendang/91244278.html#:~:text=";
const RUSSIAN_GRADE7_LOWER_VOLUME: &str = "七年级下册";
const RUSSIAN_GRADE7_LOWER_SOURCE: &str = "ru-pep-grade7-lower";
const RUSSIAN_GRADE7_LOWER_TRANSCRIPT: &str = "https://www.yeyulingfeng.com/wendang/91244279.html";
const RUSSIAN_GRADE8_UPPER_VOLUME: &str = "八年级上册";
const RUSSIAN_GRADE8_UPPER_SOURCE: &str = "ru-pep-grade8-upper";
const RUSSIAN_GRADE8_UPPER_BOOK_ID: &str = "d4bc29ea-c198-8bee-74af-976be2d7ce60";
const RUSSIAN_GRADE8_LOWER_VOLUME: &str = "八年级下册";
const RUSSIAN_GRADE8_LOWER_SOURCE: &str = "ru-pep-grade8-lower";
const RUSSIAN_GRADE8_LOWER_BOOK_ID: &str = "c2c5a5fb-12ea-27bf-cc0d-203da8b438d7";
const RUSSIAN_GRADE9_UPPER_VOLUME: &str = "九年级上册";
const RUSSIAN_GRADE9_UPPER_SOURCE: &str = "ru-pep-grade9-upper";
const RUSSIAN_GRADE9_UPPER_BOOK_ID: &str = "70c2533f-eec7-93db-996b-99cba618458b";
const RUSSIAN_SENIOR_PEP_EDITION: &str = "人教版普通高中俄语";
const RUSSIAN_SENIOR_REQUIRED1_VOLUME: &str = "必修第一册";
const RUSSIAN_SENIOR_REQUIRED1_SOURCE: &str = "ru-pep-senior-required1";
const RUSSIAN_SENIOR_REQUIRED1_BOOK_ID: &str = "f22034fd-b3be-4daa-bfdd-8a9e688e0dd6";
const RUSSIAN_SENIOR_REQUIRED2_VOLUME: &str = "必修第二册";
const RUSSIAN_SENIOR_REQUIRED2_SOURCE: &str = "ru-pep-senior-required2";
const RUSSIAN_SENIOR_REQUIRED2_BOOK_ID: &str = "904ead74-41d3-4aa6-867f-5c401b0bb52d";
const RUSSIAN_SENIOR_REQUIRED3_VOLUME: &str = "必修第三册";
const RUSSIAN_SENIOR_REQUIRED3_SOURCE: &str = "ru-pep-senior-required3";
const RUSSIAN_SENIOR_REQUIRED3_BOOK_ID: &str = "3d3ad398-f5e8-4344-a2de-ee7b2e496973";
const RUSSIAN_SENIOR_SELECTIVE1_SOURCE: &str = "ru-pep-senior-selective1";
const RUSSIAN_SENIOR_SELECTIVE2_SOURCE: &str = "ru-pep-senior-selective2";
const RUSSIAN_SENIOR_SECTION_LABELS: [&str; 6] = [
    "主题导入",
    "课前活动",
    "课堂活动与对话",
    "篇章阅读与思考",
    "课内课外活动（选学）",
    "课内词表",
];
const RUSSIAN_GRADE7_UPPER_PHONETICS: [&str; 9] = [
    "字母",
    "音",
    "元音",
    "辅音",
    "清辅音和浊辅音",
    "硬辅音和软辅音",
    "音节",
    "重音",
    "节律",
];
const RUSSIAN_GRADE7_UPPER_REVIEW_GROUPS: [(&str, &[u16]); 6] = [
    ("测试自己的拼读能力", &[63, 63, 64, 64, 65]),
    ("测试自己的语调", &[65, 66, 66]),
    ("测试自己的书写能力", &[66, 67]),
    ("测试自己听的能力", &[67]),
    ("测试自己的观察力和交际能力", &[68, 68, 68]),
    ("测试自己的记忆力", &[69, 69]),
];

const PRIMARY: (&str, &str, &[u8]) = ("primary", "小学", &[5, 6]);
const JUNIOR: (&str, &str, &[u8]) = ("junior", "初中", &[7, 8, 9]);
const SENIOR: (&str, &str, &[u8]) = ("senior", "高中", &[10, 11, 12]);

#[derive(Deserialize)]
struct Language {
    subject: String,
    stages: BTreeMap<String, Stage>,
}

#[derive(Deserialize)]
struct Stage {
    label: String,
    band: String,
    reference: String,
    pdf_offset: u16,
    grades: Vec<Grade>,
}

#[derive(Deserialize)]
struct Grade {
    grade: u8,
    entries: Vec<Entry>,
}

#[derive(Deserialize)]
struct Entry {
    topic: String,
    category: String,
    course_level: Option<String>,
    source_section: String,
    printed_pages: [u16; 2],
    activity: String,
    evidence: String,
    #[serde(default)]
    listening_scripts: BTreeMap<String, String>,
}

#[derive(Deserialize)]
struct JapaneseTextbook {
    edition: String,
    volume: String,
    isbn: Option<String>,
    reference: String,
    page_images: String,
    image_offset: u16,
    sections: Vec<JapaneseTextbookSection>,
}

#[derive(Deserialize)]
struct JapaneseTextbookSection {
    unit: String,
    chapter: String,
    printed_page: u16,
    activity: String,
    evidence: String,
    topics: Vec<TextbookTopic>,
    #[serde(default)]
    appendix_items: Vec<JapaneseAppendixItem>,
    #[serde(default)]
    vocabulary_items: Vec<JapaneseVocabularyItem>,
    #[serde(default)]
    lesson_wordlists: Vec<JapaneseLessonWordlist>,
    #[serde(default)]
    appendix_groups: Vec<JapaneseAppendixGroup>,
    #[serde(default)]
    lesson_grammar: Vec<JapaneseLessonGrammar>,
    #[serde(default)]
    exercise_groups: Vec<JapaneseExerciseGroup>,
    #[serde(default)]
    lesson_listening: Vec<JapaneseLessonListening>,
}

#[derive(Deserialize)]
struct TextbookTopic {
    id: String,
    printed_page: u16,
}

#[derive(Deserialize)]
struct JapaneseLessonGrammar {
    number: u8,
    printed_page: u16,
    printed_end_page: Option<u16>,
    form: String,
    topics: Vec<String>,
}

#[derive(Deserialize)]
struct JapaneseExerciseGroup {
    number: u8,
    printed_pages: [u16; 2],
    topics: Vec<String>,
    listening_items: usize,
}

#[derive(Deserialize)]
struct JapaneseLessonListening {
    step: u8,
    number: u8,
    printed_page: u16,
    topics: Vec<String>,
}

#[derive(Deserialize)]
struct JapaneseAppendixItem {
    #[serde(flatten)]
    topic: TextbookTopic,
    chapter: String,
    row: u8,
}

#[derive(Deserialize)]
struct JapaneseVocabularyItem {
    #[serde(flatten)]
    topic: TextbookTopic,
    row: u8,
    column: Option<u8>,
    reading: String,
    written: Option<String>,
    accent: Option<String>,
    part_of_speech: String,
    lesson: String,
    #[serde(default)]
    outside_standard: bool,
    appendix_pages: Option<[u16; 2]>,
    appendix_lesson: Option<String>,
}

#[derive(Deserialize)]
struct JapaneseLessonWordlist {
    lesson: String,
    printed_page: u16,
    rows: Vec<Vec<String>>,
}

#[derive(Clone, Copy, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
enum JapaneseAppendixKind {
    Listening,
    Reading,
    Rubric,
}

#[derive(Deserialize)]
struct JapaneseAppendixGroup {
    chapter: String,
    heading: String,
    number: u8,
    printed_pages: [u16; 2],
    kind: JapaneseAppendixKind,
    focus: String,
    items: Vec<JapaneseAppendixGroupItem>,
}

#[derive(Deserialize)]
struct JapaneseAppendixGroupItem {
    #[serde(flatten)]
    topic: TextbookTopic,
    item: u8,
    source_item: Option<String>,
    criterion: Option<String>,
    levels: Option<[String; 3]>,
}

pub struct JapaneseGrade7Coverage {
    pub sections: usize,
    pub placements: usize,
    pub grammar_and_communication: usize,
    pub vocabulary: usize,
    pub wordlists: usize,
    pub wordlist_topics: usize,
    pub recording_exercises: usize,
    pub recording_items: usize,
    pub rubric_tables: usize,
    pub rubric_criteria: usize,
}

pub struct JapaneseGrade8Coverage {
    pub sections: usize,
    pub placements: usize,
    pub vocabulary: usize,
    pub recording_exercises: usize,
    pub recording_items: usize,
    pub grammar_items: usize,
    pub rubric_tables: usize,
    pub rubric_criteria: usize,
}

pub struct JapaneseGrade9Coverage {
    pub sections: usize,
    pub placements: usize,
    pub grammar_items: usize,
    pub exercise_groups: usize,
    pub listening_items: usize,
    pub wordlists: usize,
    pub vocabulary: usize,
    pub recording_exercises: usize,
    pub recording_items: usize,
    pub appendix_grammar_items: usize,
    pub rubric_tables: usize,
    pub rubric_criteria: usize,
}

#[derive(Default)]
pub struct JapaneseSeniorRequired1Coverage {
    pub sections: usize,
    pub placements: usize,
    pub grammar_items: usize,
    pub exercise_groups: usize,
    pub listening_groups: usize,
    pub listening_items: usize,
    pub wordlists: usize,
    pub vocabulary: usize,
}

#[derive(Deserialize)]
struct RussianTextbook {
    edition: String,
    volume: String,
    reference: String,
    platform_metadata: Option<String>,
    metadata_sha256: Option<String>,
    public_preview_count: Option<usize>,
    platform_page_count: Option<usize>,
    #[serde(default)]
    image_offset: u16,
    #[serde(default)]
    page_images: BTreeMap<u16, String>,
    #[serde(default)]
    facsimile_pages: BTreeMap<u16, String>,
    transcribed_pages: BTreeMap<u16, String>,
    sections: Vec<RussianTextbookSection>,
}

#[derive(Deserialize)]
struct RussianTextbookSection {
    chapter: String,
    unit: String,
    printed_pages: [u16; 2],
    activity: String,
    evidence: String,
    topics: Vec<TextbookTopic>,
    #[serde(default)]
    observation_tasks: Vec<RussianTextbookObservation>,
    #[serde(default)]
    match_scores: Vec<RussianMatchScore>,
    #[serde(default)]
    survey_results: Vec<RussianSurveyResult>,
    #[serde(default)]
    repertoire: Vec<RussianRepertoireEntry>,
    #[serde(default)]
    reading_log: Vec<RussianReadingLogEntry>,
    #[serde(default)]
    before_class: Vec<RussianExercise>,
    classroom_exercises: Vec<RussianExercise>,
    #[serde(default)]
    dialogue_exercises: Vec<RussianExercise>,
    #[serde(default)]
    reading_exercises: Vec<RussianExercise>,
    after_class: Vec<RussianExercise>,
    #[serde(default)]
    grammar_items: Vec<RussianTextbookItem>,
    #[serde(default)]
    review_groups: Vec<RussianReviewGroup>,
    #[serde(default)]
    review_steps: Vec<RussianTextbookItem>,
    #[serde(default)]
    jar_pieces: Vec<RussianJarPiece>,
    #[serde(default)]
    self_assessment: Vec<RussianReviewSelfAssessment>,
    lesson_vocabulary: Vec<RussianLessonTerm>,
    #[serde(default)]
    everyday_expressions: Vec<RussianEverydayExpression>,
    #[serde(default)]
    appendix_vocabulary: Vec<RussianGlossaryTerm>,
    #[serde(default)]
    thematic_vocabulary: Vec<RussianThematicTerm>,
    #[serde(default)]
    phonetics_items: Vec<RussianTextbookItem>,
    #[serde(default)]
    numerals: Vec<RussianNumeral>,
    #[serde(default)]
    literary_works: Vec<RussianLiteraryWork>,
    #[serde(default)]
    musical_works: Vec<RussianMusicalWork>,
    #[serde(default)]
    cultural_figures: Vec<RussianCulturalFigure>,
    #[serde(default)]
    biographical_cards: Vec<RussianBiographicalCard>,
    sentence_self_check: Option<RussianSentenceSelfCheck>,
    #[serde(default)]
    films: Vec<RussianFilm>,
    #[serde(default)]
    supporting_references: Vec<RussianSupportingReference>,
}

#[derive(Deserialize)]
struct RussianTextbookObservation {
    printed_page: u16,
    topic: String,
    #[serde(flatten)]
    observation: Observation,
}

#[derive(Deserialize)]
struct RussianMatchScore {
    printed_page: u16,
    number: usize,
    sport: String,
    first: String,
    second: String,
    result: [u16; 2],
    topic: String,
}

#[derive(Deserialize)]
struct RussianSurveyResult {
    printed_page: u16,
    question: u8,
    option: String,
    label: String,
    percent: u8,
    topic: String,
}

#[derive(Deserialize)]
struct RussianBiographicalCard {
    printed_page: u16,
    name: String,
    russian_name: String,
    during: [u16; 2],
    occupation: String,
    interests: Vec<String>,
    topic: String,
}

#[derive(Deserialize)]
struct RussianSentenceSelfCheck {
    printed_page: u16,
    response_slots: usize,
    example_counts: Vec<RussianSentenceScoreExample>,
}

#[derive(Deserialize)]
struct RussianSentenceScoreExample {
    correct: usize,
    label: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianRepertoireEntry {
    printed_page: u16,
    weekday: String,
    date: String,
    composer: String,
    title: String,
    genre: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianReadingLogEntry {
    printed_page: u16,
    time: String,
    title: String,
    author: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianSupportingReference {
    topic: String,
    reference: String,
}

#[derive(Deserialize)]
struct RussianLiteraryWork {
    printed_page: u16,
    author: String,
    title: String,
    reference: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianMusicalWork {
    printed_page: u16,
    composer: String,
    title: String,
    reference: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianCulturalFigure {
    printed_page: u16,
    name: String,
    russian_name: String,
    reference: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianFilm {
    printed_page: u16,
    title: String,
    production: String,
    reference: String,
    topic: String,
}

#[derive(Deserialize)]
struct RussianGlossaryTerm {
    word: String,
    printed_page: u16,
    lesson: u8,
    printed_lesson: Option<u8>,
    lesson_printed_page: u16,
    topic: String,
    #[serde(default)]
    elective: bool,
    #[serde(default)]
    thematic: bool,
    #[serde(default)]
    starred: bool,
    #[serde(default)]
    proper: bool,
    related_form: Option<RussianGlossaryForm>,
}

#[derive(Deserialize)]
struct RussianGlossaryForm {
    form: String,
    topic: String,
}

#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "snake_case")]
enum RussianThematicTermKind {
    Headword,
    Collocation,
    Example,
}

#[derive(Deserialize)]
struct RussianThematicTerm {
    item: String,
    printed_page: u16,
    kind: RussianThematicTermKind,
    starred: bool,
    topic: String,
    headword: Option<String>,
}

#[derive(Deserialize)]
struct RussianJarPiece {
    printed_page: u16,
    number: usize,
    topic: String,
    description: String,
    letter: Option<String>,
}

#[derive(Deserialize)]
struct RussianNumeral {
    kind: String,
    value: u16,
    forms: Vec<String>,
    printed_page: u16,
    topic: String,
}

#[derive(Deserialize)]
struct RussianTextbookItem {
    heading: String,
    printed_page: u16,
    topic: String,
}

#[derive(Default)]
pub struct RussianGrade7UpperCoverage {
    pub lesson_placements: usize,
    pub lesson_listening: usize,
    pub lesson_words: usize,
    pub everyday_expressions: usize,
    pub glossary_placements: usize,
    pub glossary_words: usize,
    pub phonetics_items: usize,
}

#[derive(Default)]
pub struct RussianGrade7LowerCoverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub grammar: usize,
    pub words: usize,
    pub glossary_words: usize,
    pub glossary_placements: usize,
    pub numerals: usize,
    pub glossary_forms: usize,
}

#[derive(Default)]
pub struct RussianGrade8UpperCoverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub subitems: usize,
    pub grammar: usize,
    pub words: usize,
    pub literary_works: usize,
    pub expressions: usize,
    pub glossary_words: usize,
    pub glossary_forms: usize,
    pub glossary_placements: usize,
}

#[derive(Default)]
pub struct RussianGrade8LowerCoverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub subitems: usize,
    pub grammar: usize,
    pub words: usize,
    pub thematic_words: usize,
    pub literary_works: usize,
    pub musical_works: usize,
    pub cultural_figures: usize,
    pub films: usize,
    pub review_placements: usize,
    pub glossary_words: usize,
    pub glossary_forms: usize,
    pub glossary_placements: usize,
}

#[derive(Default)]
pub struct RussianGrade9UpperCoverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub subitems: usize,
    pub grammar: usize,
    pub words: usize,
    pub thematic_words: usize,
    pub expressions: usize,
    pub cultural_figures: usize,
    pub literary_works: usize,
    pub review_placements: usize,
    pub glossary_words: usize,
    pub glossary_forms: usize,
    pub glossary_placements: usize,
}

#[derive(Default)]
pub struct RussianSeniorRequired1Coverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub words: usize,
    pub elective_words: usize,
    pub appendix_placements: usize,
    pub alphabetical_words: usize,
    pub alphabetical_forms: usize,
    pub thematic_entries: usize,
}

pub struct RussianSeniorRequired2Coverage {
    pub lessons: usize,
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub words: usize,
    pub appendix_placements: usize,
    pub alphabetical_words: usize,
    pub alphabetical_forms: usize,
    pub thematic_entries: usize,
    pub numeral_entries: usize,
}

pub struct RussianSeniorLessonCoverage {
    pub placements: usize,
    pub listening: usize,
    pub exercises: usize,
    pub words: usize,
    pub elective_words: usize,
}

pub struct RussianSeniorRequired3Coverage {
    pub lessons: [RussianSeniorLessonCoverage; 5],
    pub appendix_placements: usize,
    pub alphabetical_words: usize,
    pub alphabetical_forms: usize,
    pub thematic_entries: usize,
}

pub struct RussianSeniorSelectiveCoverage {
    pub lessons: [RussianSeniorLessonCoverage; 4],
    pub appendix_placements: usize,
    pub alphabetical_words: usize,
    pub alphabetical_forms: usize,
    pub thematic_entries: usize,
}

struct RussianSeniorBookSource {
    volume: &'static str,
    source: &'static str,
    book_id: &'static str,
    metadata_sha256: &'static str,
    image_stamp: &'static str,
    platform_page_count: usize,
}

struct RussianThematicLesson {
    unit: &'static str,
    pages: [u16; 2],
    exercises: [&'static [u16]; 5],
    grammar: &'static [(&'static str, u16)],
    vocabulary: &'static [(u16, &'static [&'static str])],
    elective_words: &'static [&'static str],
    expressions: &'static [(&'static str, u16)],
}

type RussianPlacements<'a> = BTreeSet<(&'a str, &'a str, &'a str)>;

#[derive(Deserialize)]
struct RussianExercise {
    number: u8,
    printed_page: u16,
    topics: Vec<String>,
    response_slots: Option<usize>,
    #[serde(default)]
    subitems: Vec<RussianExercisePart>,
}

#[derive(Deserialize)]
struct RussianExercisePart {
    number: u8,
    printed_page: u16,
    topic: String,
    printed_label: Option<String>,
    response_slots: Option<usize>,
    minimum_words: Option<usize>,
    minimum_sentences_per_speaker: Option<usize>,
    #[serde(default)]
    subitems: Vec<RussianExercisePart>,
}

#[derive(Deserialize)]
struct RussianReviewGroup {
    title: String,
    exercises: Vec<RussianExercise>,
}

#[derive(Deserialize)]
struct RussianReviewSelfAssessment {
    label: String,
    printed_page: u16,
    topic: String,
    reference_range: [usize; 2],
    focus: String,
    items: Vec<RussianReviewAssessmentItem>,
}

#[derive(Deserialize)]
struct RussianReviewAssessmentItem {
    printed_page: u16,
    number: usize,
    topic: String,
    statement: String,
    options: Vec<RussianReviewAssessmentOption>,
}

#[derive(Deserialize)]
struct RussianReviewAssessmentOption {
    label: String,
    points: usize,
}

#[derive(Deserialize)]
struct RussianLessonTerm {
    printed_page: u16,
    word: String,
    topic: String,
    #[serde(default)]
    elective: bool,
    #[serde(default)]
    proper: bool,
    #[serde(default)]
    thematic: bool,
    related_form: Option<String>,
    #[serde(default)]
    inflected_forms: Vec<String>,
}

#[derive(Deserialize)]
struct RussianEverydayExpression {
    printed_page: u16,
    expression: String,
    topic: String,
}

fn japanese_vocabulary_lesson(code: &str) -> Option<String> {
    let (lesson, table) = code.split_once('-')?;
    let (prefix, number, last_lesson) = match lesson.strip_prefix("入门") {
        Some(number) => ("入门", number, 3),
        None => ("", lesson, 12),
    };
    let number: u8 = number.parse().ok()?;
    ((1..=last_lesson).contains(&number) && matches!(table, "1" | "2"))
        .then(|| format!("词汇索引 · {prefix}第 {number} 课生词表 {table}"))
}

fn check_japanese_appendix_groups<'a>(
    section: &'a JapaneseTextbookSection,
    graph: &Catalog,
    section_topics: &BTreeSet<&str>,
    section_names: &mut BTreeSet<(&'a str, &'a str)>,
) -> Result<()> {
    use JapaneseAppendixKind::{Listening, Reading, Rubric};
    let expected: &[(JapaneseAppendixKind, [u16; 2], u8, usize)] =
        match (section.unit.as_str(), section.printed_page) {
            ("附录", 199) => &[
                (Listening, [199, 199], 2, 5),
                (Listening, [199, 200], 5, 5),
                (Listening, [200, 200], 6, 4),
                (Listening, [200, 201], 1, 3),
                (Listening, [201, 202], 6, 4),
                (Listening, [202, 202], 6, 4),
                (Listening, [202, 203], 5, 4),
                (Listening, [203, 203], 1, 3),
                (Listening, [203, 204], 5, 4),
                (Listening, [204, 205], 6, 4),
                (Listening, [205, 205], 6, 4),
                (Listening, [205, 206], 1, 3),
                (Listening, [206, 206], 6, 6),
                (Listening, [207, 207], 7, 4),
                (Listening, [207, 208], 6, 4),
                (Listening, [208, 208], 7, 4),
                (Listening, [209, 209], 1, 3),
            ],
            ("附录", 211) => &[
                (Listening, [211, 211], 4, 5),
                (Listening, [212, 212], 2, 4),
                (Listening, [212, 213], 3, 4),
                (Listening, [213, 213], 1, 4),
                (Listening, [214, 214], 5, 1),
                (Listening, [214, 214], 1, 4),
                (Listening, [215, 215], 1, 4),
                (Listening, [215, 216], 2, 4),
                (Listening, [216, 217], 1, 4),
                (Listening, [217, 217], 1, 4),
                (Listening, [218, 218], 5, 4),
                (Listening, [218, 219], 5, 4),
                (Listening, [219, 220], 1, 6),
                (Listening, [220, 220], 4, 4),
                (Listening, [220, 221], 5, 4),
                (Listening, [221, 222], 1, 4),
                (Listening, [222, 223], 1, 4),
            ],
            ("附录", 252) => &[
                (Rubric, [252, 252], 1, 3),
                (Rubric, [253, 253], 2, 4),
                (Rubric, [254, 254], 3, 3),
                (Rubric, [255, 255], 4, 4),
                (Rubric, [256, 256], 5, 3),
                (Rubric, [257, 257], 6, 4),
            ],
            ("附录", 261) => &[
                (Rubric, [261, 261], 1, 4),
                (Rubric, [262, 262], 2, 4),
                (Rubric, [263, 263], 3, 4),
                (Rubric, [264, 264], 4, 3),
                (Rubric, [265, 265], 5, 3),
                (Rubric, [266, 266], 6, 4),
            ],
            ("附录", 266) => &[
                (Listening, [266, 266], 2, 3),
                (Listening, [266, 266], 3, 8),
                (Listening, [266, 266], 2, 12),
                (Listening, [266, 266], 3, 8),
                (Listening, [266, 266], 2, 12),
                (Listening, [266, 266], 3, 9),
                (Listening, [267, 267], 2, 12),
                (Listening, [267, 267], 3, 4),
                (Listening, [267, 267], 5, 4),
                (Listening, [268, 268], 5, 4),
                (Listening, [268, 268], 1, 4),
                (Listening, [268, 269], 8, 1),
                (Listening, [269, 269], 1, 4),
                (Listening, [269, 270], 7, 4),
                (Listening, [270, 270], 4, 4),
                (Listening, [270, 270], 1, 4),
                (Listening, [271, 271], 4, 1),
                (Listening, [271, 272], 4, 4),
                (Listening, [272, 272], 1, 6),
                (Reading, [272, 272], 7, 1),
            ],
            ("附录", 320) => &[
                (Rubric, [320, 320], 1, 3),
                (Rubric, [321, 321], 2, 4),
                (Rubric, [322, 322], 3, 3),
                (Rubric, [323, 323], 4, 3),
                (Rubric, [324, 324], 5, 4),
            ],
            _ => &[],
        };
    ensure!(
        section
            .appendix_groups
            .iter()
            .map(|group| (
                group.kind,
                group.printed_pages,
                group.number,
                group.items.len()
            ))
            .eq(expected.iter().copied()),
        "incomplete Japanese textbook appendix groups in {}",
        section.chapter
    );
    for group in &section.appendix_groups {
        let [first, last] = group.printed_pages;
        let prefix = match group.kind {
            Listening => "录音 · ",
            Reading => "附录阅读 · ",
            Rubric => "量规 · ",
        };
        ensure!(
            group
                .chapter
                .strip_prefix(prefix)
                .is_some_and(|name| !name.trim().is_empty())
                && section_names.insert((section.unit.as_str(), group.chapter.as_str()))
                && !group.heading.trim().is_empty()
                && !group.focus.trim().is_empty(),
            "invalid Japanese textbook appendix group {}",
            group.chapter
        );
        for (i, item) in group.items.iter().enumerate() {
            let id = item.topic.id.as_str();
            let valid_fields = if group.kind == Rubric {
                item.criterion
                    .as_ref()
                    .is_some_and(|name| !name.trim().is_empty())
                    && item.levels.as_ref().is_some_and(|levels| {
                        levels.iter().all(|level| !level.trim().is_empty())
                            && levels.iter().collect::<BTreeSet<_>>().len() == 3
                    })
            } else {
                item.criterion.is_none() && item.levels.is_none()
            };
            let source_item = match (section.printed_page, first) {
                (199, 206) => Some(["1", "2①", "2②", "2③", "2④", "3"][i].to_owned()),
                (199, 199) | (211, 211) => Some(if i == 0 {
                    "例".to_owned()
                } else {
                    i.to_string()
                }),
                (199 | 211, _) => Some((i + 1).to_string()),
                _ => None,
            };
            ensure!(
                usize::from(item.item) == i + 1
                    && item.source_item == source_item
                    && (first..=last).contains(&item.topic.printed_page)
                    && section_topics.contains(id)
                    && valid_fields
                    && graph.questions_for(id).iter().all(|q| {
                        graph.questions[q].audio.is_some() == (group.kind == Listening)
                    }),
                "invalid Japanese textbook appendix group item for {id}"
            );
        }
    }
    Ok(())
}

pub fn check_japanese_grade7(graph: &Catalog) -> Result<JapaneseGrade7Coverage> {
    let book: JapaneseTextbook = serde_json::from_str(JAPANESE_GRADE7_GUIDANCE)?;
    let source = graph
        .sources
        .get(JAPANESE_GRADE7_SOURCE)
        .context("missing original Japanese Grade 7 textbook")?;
    let section_pages = [
        3, 19, 35, 50, 57, 73, 87, 101, 111, 127, 143, 158, 169, 183, 197, 211, 219, 231, 245, 258,
        266, 273, 307, 309, 320,
    ];
    ensure!(
        book.edition == JAPANESE_PEP_EDITION
            && book.volume == JAPANESE_GRADE7_VOLUME
            && book.reference == source.url
            && book.image_offset == 11
            && book
                .page_images
                .starts_with("https://r2-ndr.ykt.cbern.com.cn/")
            && book
                .sections
                .iter()
                .map(|s| s.printed_page)
                .eq(section_pages),
        "incorrect Japanese Grade 7 textbook edition or section sequence"
    );
    let with_predecessor: BTreeSet<_> = graph.links.iter().map(|e| e.unlocks.as_str()).collect();
    let mut placements = BTreeSet::new();
    let mut section_names = BTreeSet::new();
    let mut appendix_count = 0;
    let mut vocabulary_count = 0;
    let mut recording_exercises = 0;
    let mut recording_items = 0;
    let mut rubric_tables = 0;
    let mut rubric_criteria = 0;
    let mut wordlist_locations = BTreeMap::new();
    let mut verified_wordlists = BTreeSet::new();
    for section in &book.sections {
        let expected: &[(&str, u16, usize)] = match section.printed_page {
            3 => &[("入门1-1", 12, 32), ("入门1-2", 18, 16)],
            19 => &[("入门2-1", 28, 42), ("入门2-2", 34, 18)],
            35 => &[("入门3-1", 43, 36), ("入门3-2", 49, 11)],
            57 => &[("1-1", 62, 35), ("1-2", 72, 37)],
            73 => &[("2-1", 78, 30), ("2-2", 86, 30)],
            87 => &[("3-1", 92, 35), ("3-2", 100, 21)],
            111 => &[("4-1", 116, 41), ("4-2", 126, 37)],
            127 => &[("5-1", 132, 33), ("5-2", 142, 40)],
            143 => &[("6-1", 148, 34), ("6-2", 157, 12)],
            169 => &[("7-1", 174, 32), ("7-2", 182, 30)],
            183 => &[("8-1", 188, 52), ("8-2", 196, 17)],
            197 => &[("9-1", 202, 40), ("9-2", 210, 20)],
            219 => &[("10-1", 224, 33), ("10-2", 230, 15)],
            231 => &[("11-1", 236, 36), ("11-2", 244, 18)],
            245 => &[("12-1", 250, 30), ("12-2", 257, 20)],
            _ => &[],
        };
        ensure!(
            section
                .lesson_wordlists
                .iter()
                .map(|list| (list.lesson.as_str(), list.printed_page, list.rows.len()))
                .eq(expected.iter().copied()),
            "incomplete Japanese Grade 7 lesson wordlists in {}",
            section.chapter
        );
        for list in &section.lesson_wordlists {
            let code = list.lesson.as_str();
            verified_wordlists.insert(code);
            for row in &list.rows {
                ensure!(!row.is_empty(), "empty row in Japanese wordlist {code}");
                for id in row {
                    ensure!(
                        wordlist_locations
                            .insert(
                                id.as_str(),
                                (code, section.unit.as_str(), list.printed_page)
                            )
                            .is_none(),
                        "duplicate Japanese lesson wordlist topic {id}"
                    );
                }
            }
        }
    }
    let verified_wordlist_topics = wordlist_locations.len();
    for (index, section) in book.sections.iter().enumerate() {
        let section_end = section_pages.get(index + 1).copied().unwrap_or(325);
        let unit = section.unit.as_str();
        let chapter = section.chapter.as_str();
        ensure!(
            !unit.trim().is_empty()
                && !chapter.trim().is_empty()
                && section_names.insert((unit, chapter))
                && !section.activity.trim().is_empty()
                && !section.evidence.trim().is_empty()
                && !section.topics.is_empty(),
            "incomplete Japanese Grade 7 section {chapter}"
        );
        let (prefix, appendix_pages): (&str, &[(u16, u8)]) = match section.printed_page {
            307 => ("交际 · ", &[(307, 8), (308, 17)]),
            309 => (
                "语法 · ",
                &[
                    (309, 5),
                    (310, 4),
                    (311, 5),
                    (312, 10),
                    (313, 9),
                    (314, 18),
                    (315, 15),
                    (316, 17),
                    (317, 18),
                    (318, 7),
                    (319, 14),
                ],
            ),
            _ => ("", &[]),
        };
        let appendix_positions = appendix_pages
            .iter()
            .flat_map(|&(page, count)| (1..=count).map(move |row| (page, row)));
        ensure!(
            section
                .appendix_items
                .iter()
                .map(|item| (item.topic.printed_page, item.row))
                .eq(appendix_positions),
            "incomplete Japanese Grade 7 appendix table in {chapter}"
        );
        let section_topics: BTreeSet<_> = section.topics.iter().map(|t| t.id.as_str()).collect();
        for item in &section.appendix_items {
            ensure!(
                item.chapter
                    .strip_prefix(prefix)
                    .is_some_and(|name| !name.trim().is_empty())
                    && section_names.insert((unit, item.chapter.as_str()))
                    && section_topics.contains(item.topic.id.as_str()),
                "invalid Japanese Grade 7 appendix entry {}",
                item.chapter
            );
        }
        appendix_count += section.appendix_items.len();
        check_japanese_appendix_groups(section, graph, &section_topics, &mut section_names)?;
        for group in &section.appendix_groups {
            if group.kind == JapaneseAppendixKind::Rubric {
                rubric_tables += 1;
                rubric_criteria += group.items.len();
            } else {
                recording_exercises += 1;
                recording_items += group.items.len();
            }
        }
        let vocabulary_pages: &[(u16, u8, usize)] = if section.printed_page == 273 {
            &[
                (273, 20, 3),
                (274, 27, 9),
                (275, 27, 8),
                (276, 25, 11),
                (277, 26, 7),
                (278, 27, 7),
                (279, 28, 6),
                (280, 27, 12),
                (281, 27, 9),
                (282, 27, 14),
                (283, 26, 17),
                (284, 27, 8),
                (285, 27, 12),
                (286, 29, 16),
                (287, 29, 18),
                (288, 26, 16),
                (289, 27, 15),
                (290, 25, 11),
                (291, 29, 15),
                (292, 27, 11),
                (293, 25, 6),
                (294, 27, 9),
                (295, 27, 9),
                (296, 27, 8),
                (297, 23, 9),
                (298, 29, 8),
                (299, 26, 9),
                (300, 25, 15),
                (301, 25, 12),
                (302, 27, 8),
                (303, 23, 3),
                (304, 25, 7),
                (305, 25, 10),
                (306, 19, 10),
            ]
        } else {
            &[]
        };
        let vocabulary_positions = vocabulary_pages
            .iter()
            .flat_map(|&(page, count, _)| (1..=count).map(move |row| (page, row)));
        ensure!(
            section
                .vocabulary_items
                .iter()
                .map(|item| (item.topic.printed_page, item.row))
                .eq(vocabulary_positions),
            "incomplete Japanese Grade 7 vocabulary pages in {chapter}"
        );
        let mut vocabulary_chapters = Vec::new();
        let mut vocabulary_topics = BTreeSet::new();
        let mut marked_vocabulary_by_page = BTreeMap::new();
        for item in &section.vocabulary_items {
            let id = item.topic.id.as_str();
            let page = item.topic.printed_page;
            let accent_valid = match item.accent.as_deref() {
                Some(accent) => accent.split(['/', '-']).all(|part| {
                    part.parse::<usize>()
                        .is_ok_and(|value| value <= item.reading.chars().count())
                }),
                None => matches!(item.part_of_speech.as_str(), "前缀" | "后缀"),
            };
            ensure!(
                !item.reading.trim().is_empty()
                    && item
                        .written
                        .as_ref()
                        .is_none_or(|form| !form.trim().is_empty())
                    && !item.part_of_speech.trim().is_empty()
                    && accent_valid
                    && section_topics.contains(id)
                    && vocabulary_topics.insert(id),
                "invalid Japanese Grade 7 vocabulary evidence for {id}"
            );
            let lesson = japanese_vocabulary_lesson(&item.lesson)
                .with_context(|| format!("invalid vocabulary lesson code for {id}"))?;
            let (listed_lesson, lesson_unit, lesson_page) = wordlist_locations
                .remove(id)
                .with_context(|| format!("missing Japanese lesson wordlist location for {id}"))?;
            ensure!(
                listed_lesson == item.lesson,
                "wrong Japanese lesson wordlist location for {id}"
            );
            vocabulary_chapters.push((unit, format!("词汇表 · 第 {page} 页"), &item.topic, page));
            vocabulary_chapters.push((lesson_unit, lesson, &item.topic, lesson_page));
            if item.outside_standard {
                *marked_vocabulary_by_page.entry(page).or_insert(0) += 1;
            }
        }
        ensure!(
            vocabulary_pages.iter().all(|(page, _, marked)| {
                marked_vocabulary_by_page
                    .get(page)
                    .copied()
                    .unwrap_or_default()
                    == *marked
            }),
            "wrong optional vocabulary markers in Japanese Grade 7"
        );
        vocabulary_count += section.vocabulary_items.len();
        let entries = section
            .topics
            .iter()
            .map(|entry| (unit, chapter, entry, entry.printed_page))
            .chain(section.appendix_items.iter().map(|item| {
                (
                    unit,
                    item.chapter.as_str(),
                    &item.topic,
                    item.topic.printed_page,
                )
            }))
            .chain(section.appendix_groups.iter().flat_map(|group| {
                group.items.iter().map(move |item| {
                    (
                        unit,
                        group.chapter.as_str(),
                        &item.topic,
                        item.topic.printed_page,
                    )
                })
            }))
            .chain(
                vocabulary_chapters
                    .iter()
                    .map(|(unit, name, item, source_page)| {
                        (*unit, name.as_str(), *item, *source_page)
                    }),
            );
        for (unit, chapter, entry, source_page) in entries {
            let id = entry.id.as_str();
            let topic = graph.topics.get(id).context("unknown textbook topic")?;
            let question_ids = graph.questions_for(id);
            let [basic, transfer] = question_ids else {
                anyhow::bail!("expected one basic and one transfer question for {id}");
            };
            let location = format!("印刷第 {source_page} 页");
            let reference = format!(
                "{}/{}.jpg",
                book.page_images,
                source_page + book.image_offset
            );
            ensure!(
                topic.subject == "日语"
                    && topic.grade == 7
                    && (section.printed_page..section_end).contains(&entry.printed_page)
                    && with_predecessor.contains(id)
                    && !graph.questions[basic].transfer
                    && graph.questions[transfer].transfer
                    && placements.insert((id, unit, chapter.to_owned()))
                    && topic.editions.iter().any(|edition| {
                        edition.name == book.edition
                            && edition.volume == book.volume
                            && edition.band.as_deref() == Some("初中")
                            && edition.grade == Some(7)
                            && edition.grade_range.is_none()
                            && edition.unit.as_deref() == Some(unit)
                            && edition.chapter.as_deref() == Some(chapter)
                            && edition.location == location
                            && edition.reference.as_deref() == Some(&reference)
                            && edition.diagnostic_questions == question_ids
                    }),
                "invalid Japanese Grade 7 textbook evidence for {chapter} / {id}"
            );
        }
    }
    let actual_placements = graph.topics.values().flat_map(|topic| {
        topic.editions.iter().filter_map(|edition| {
            (edition.name == book.edition && edition.volume == book.volume).then_some((
                topic.id.as_str(),
                edition.unit.as_deref().unwrap_or_default(),
                edition.chapter.as_deref().unwrap_or_default().to_owned(),
            ))
        })
    });
    let actual: Vec<_> = actual_placements.collect();
    ensure!(
        wordlist_locations.is_empty()
            && actual.len() == placements.len()
            && actual
                .iter()
                .all(|placement| placements.contains(placement))
            && graph.topics.values().all(|topic| {
                topic.source != JAPANESE_GRADE7_SOURCE
                    || topic.editions.iter().any(|edition| {
                        edition.name == book.edition && edition.volume == book.volume
                    })
            }),
        "unregistered Japanese Grade 7 textbook placement"
    );
    Ok(JapaneseGrade7Coverage {
        sections: book.sections.len(),
        placements: placements.len(),
        grammar_and_communication: appendix_count,
        vocabulary: vocabulary_count,
        wordlists: verified_wordlists.len(),
        wordlist_topics: verified_wordlist_topics,
        recording_exercises,
        recording_items,
        rubric_tables,
        rubric_criteria,
    })
}

pub fn check_japanese_grade8(graph: &Catalog) -> Result<JapaneseGrade8Coverage> {
    let book: JapaneseTextbook = serde_json::from_str(JAPANESE_GRADE8_GUIDANCE)?;
    let source = graph
        .sources
        .get(JAPANESE_GRADE8_SOURCE)
        .context("missing original Japanese Grade 8 textbook")?;
    ensure!(
        book.edition == JAPANESE_PEP_EDITION
            && book.volume == JAPANESE_GRADE8_VOLUME
            && book.reference == source.url
            && book.image_offset == 7
            && book.page_images.starts_with(concat!(
                "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/",
                "03cb4808-674d-422d-b813-4afa8130c6a0.t/"
            )),
        "incorrect Japanese Grade 8 textbook source or edition"
    );
    let first_unit = "第一单元 多彩体验";
    let second_unit = "第二单元 文化传承";
    let third_unit = "第三单元 责任担当";
    let fourth_unit = "第四单元 人与自然";
    let expected = [
        (first_unit, "第1课 夏休みの思い出", 1..15),
        (first_unit, "第2课 さまざまな食べ物", 15..29),
        (first_unit, "第3课 多彩な部活動", 29..43),
        (first_unit, "第一单元小结", 43..51),
        (second_unit, "第4课 小さな発見", 51..65),
        (second_unit, "第5课 すてきな漢字", 65..79),
        (second_unit, "第6课 好きな歴史人物", 79..91),
        (second_unit, "第二单元小结", 91..99),
        (third_unit, "第7课 学校生活のマナー", 99..113),
        (third_unit, "第8课 充実した実践活動", 113..127),
        (third_unit, "第9课 わたしたちの町", 127..141),
        (third_unit, "第三单元小结", 141..149),
        (fourth_unit, "第10课 ウイルス感染の予防", 149..163),
        (fourth_unit, "第11课 危ない「来客」", 163..177),
        (fourth_unit, "第12课 自然環境とわたしたちの生活", 177..191),
        (fourth_unit, "第四单元小结", 191..199),
        ("附录", "录音文字资料", 199..210),
        ("附录", "语法项目", 243..252),
        ("附录", "学习评价量规样表", 252..258),
    ];
    ensure!(
        book.sections.len() == expected.len(),
        "missing Japanese Grade 8 sections"
    );
    let with_predecessor: BTreeSet<_> = graph
        .links
        .iter()
        .map(|edge| edge.unlocks.as_str())
        .collect();
    let mut placements = BTreeSet::new();
    let mut vocabulary_ids: BTreeMap<&str, &JapaneseVocabularyItem> = BTreeMap::new();
    let mut section_names = BTreeSet::new();
    let mut recording_exercises = 0;
    let mut recording_items = 0;
    let mut grammar_items = 0;
    let mut rubric_tables = 0;
    let mut rubric_criteria = 0;
    for (section, (expected_unit, chapter, pages)) in book.sections.iter().zip(expected) {
        let unit = section.unit.as_str();
        ensure!(
            unit == expected_unit
                && section.chapter == chapter
                && section.printed_page == pages.start
                && !section.activity.trim().is_empty()
                && !section.evidence.trim().is_empty()
                && !section.topics.is_empty(),
            "incomplete Japanese Grade 8 section {chapter}"
        );
        let expected_wordlists: &[(&str, u16, usize, usize)] = match pages.start {
            1 => &[("1-1", 7, 45, 31), ("1-2", 14, 35, 14)],
            15 => &[("2-1", 21, 43, 35), ("2-2", 28, 31, 17)],
            29 => &[("3-1", 35, 43, 33), ("3-2", 42, 29, 11)],
            51 => &[("4-1", 57, 35, 26), ("4-2", 64, 33, 14)],
            65 => &[("5-1", 71, 50, 45), ("5-2", 78, 25, 13)],
            79 => &[("6-1", 85, 59, 54), ("6-2", 90, 20, 12)],
            99 => &[("7-1", 105, 42, 30), ("7-2", 112, 24, 11)],
            113 => &[("8-1", 119, 41, 33), ("8-2", 126, 25, 17)],
            127 => &[("9-1", 133, 31, 18), ("9-2", 140, 22, 14)],
            149 => &[("10-1", 155, 29, 24), ("10-2", 162, 27, 19)],
            163 => &[("11-1", 169, 53, 46), ("11-2", 176, 30, 22)],
            177 => &[("12-1", 183, 35, 30), ("12-2", 190, 44, 31)],
            _ => &[],
        };
        let mut entries: Vec<_> = section
            .topics
            .iter()
            .map(|entry| (unit, chapter.to_owned(), entry, [entry.printed_page; 2]))
            .collect();
        let section_topics: BTreeSet<_> = section.topics.iter().map(|t| t.id.as_str()).collect();
        check_japanese_appendix_groups(section, graph, &section_topics, &mut section_names)?;
        let grammar_counts: &[u8] = if pages.start == 243 {
            &[11, 13, 13, 13, 13, 16, 13, 16, 9]
        } else {
            &[]
        };
        let grammar_positions = (243..252)
            .zip(grammar_counts)
            .flat_map(|(page, &count)| (1..=count).map(move |row| (page, row)));
        ensure!(
            section
                .appendix_items
                .iter()
                .map(|item| (item.topic.printed_page, item.row))
                .eq(grammar_positions),
            "incomplete Japanese Grade 8 grammar appendix in {chapter}"
        );
        grammar_items += section.appendix_items.len();
        for item in &section.appendix_items {
            let prefix = format!("语法 · 第 {} 页 · ", item.topic.printed_page);
            ensure!(
                item.chapter
                    .strip_prefix(&prefix)
                    .is_some_and(|label| !label.trim().is_empty())
                    && section_names.insert((unit, item.chapter.as_str())),
                "invalid Japanese Grade 8 grammar appendix scope {}",
                item.chapter
            );
        }
        let appendices = section
            .appendix_items
            .iter()
            .map(|item| (item.chapter.as_str(), &item.topic))
            .chain(section.appendix_groups.iter().flat_map(|group| {
                group
                    .items
                    .iter()
                    .map(|item| (group.chapter.as_str(), &item.topic))
            }));
        if unit == "附录" {
            let mut first_anchors = BTreeMap::new();
            for (_, entry) in appendices.clone() {
                first_anchors
                    .entry(entry.id.as_str())
                    .or_insert(entry.printed_page);
            }
            ensure!(
                first_anchors.len() == section.topics.len()
                    && (section.appendix_groups.is_empty()
                        || first_anchors.len() == appendices.clone().count())
                    && section.topics.iter().all(|entry| {
                        first_anchors.get(entry.id.as_str()) == Some(&entry.printed_page)
                    }),
                "incomplete Japanese Grade 8 appendix topic registration in {chapter}"
            );
        }
        for group in &section.appendix_groups {
            if group.kind == JapaneseAppendixKind::Rubric {
                rubric_tables += 1;
                rubric_criteria += group.items.len();
            } else {
                recording_exercises += 1;
                recording_items += group.items.len();
            }
        }
        entries.extend(
            appendices
                .map(|(scope, entry)| (unit, scope.to_owned(), entry, [entry.printed_page; 2])),
        );
        let mut row_counts: BTreeMap<&str, (usize, usize)> = BTreeMap::new();
        for item in &section.vocabulary_items {
            let id = item.topic.id.as_str();
            let code = item.lesson.as_str();
            let &(_, page, _, _) = expected_wordlists
                .iter()
                .find(|&&(lesson, _, _, _)| lesson == code)
                .with_context(|| format!("invalid Japanese Grade 8 wordlist code for {id}"))?;
            let scope = japanese_vocabulary_lesson(code)
                .with_context(|| format!("invalid Japanese Grade 8 vocabulary scope for {id}"))?;
            let [first, last] = item
                .appendix_pages
                .with_context(|| format!("missing Japanese Grade 8 appendix pages for {id}"))?;
            let (rows, marked) = row_counts.entry(code).or_default();
            *rows += 1;
            *marked += usize::from(item.outside_standard);
            let expected_range = if item.reading == "おおぜい" {
                [213, 214]
            } else {
                [first, first]
            };
            let appendix_lesson = match (item.reading.as_str(), code) {
                ("どちら", "3-2") => "2-1",
                ("きほん", "10-1") => "5-1",
                _ => code,
            };
            let prior = vocabulary_ids.insert(id, item);
            ensure!(
                item.topic.printed_page == page
                    && usize::from(item.row) == *rows
                    && !item.reading.trim().is_empty()
                    && !item.part_of_speech.trim().is_empty()
                    && item
                        .written
                        .as_ref()
                        .is_none_or(|form| !form.trim().is_empty())
                    && item.accent.as_deref().map_or_else(
                        || matches!(item.part_of_speech.as_str(), "前缀" | "后缀")
                            || item.reading == "わがはいはねこである",
                        |accent| accent.split(['/', '-']).all(|part| {
                            part.parse::<usize>()
                                .is_ok_and(|value| value <= item.reading.chars().count())
                        }),
                    )
                    && item.appendix_lesson.as_deref() == Some(appendix_lesson)
                    && (210..=242).contains(&first)
                    && [first, last] == expected_range
                    && ((item.reading != "きほん" || code != "10-1") || prior.is_some())
                    && prior.is_none_or(|original| {
                        item.lesson != original.lesson
                            && item.reading == original.reading
                            && item.written == original.written
                            && item.accent == original.accent
                            && item.part_of_speech == original.part_of_speech
                            && item.outside_standard == original.outside_standard
                            && item.appendix_pages == original.appendix_pages
                            && item.appendix_lesson == original.appendix_lesson
                    }),
                "invalid Japanese Grade 8 vocabulary evidence for {id}"
            );
            entries.push((unit, scope, &item.topic, [page; 2]));
            if prior.is_none() {
                entries.extend([
                    ("附录", "词汇表".to_owned(), &item.topic, [first, last]),
                    (
                        "附录",
                        format!("词汇表 · 第 {first} 页"),
                        &item.topic,
                        [first, last],
                    ),
                ]);
            }
        }
        ensure!(
            expected_wordlists
                .iter()
                .all(|&(code, _, rows, marked)| { row_counts.get(code) == Some(&(rows, marked)) }),
            "incomplete Japanese Grade 8 wordlists in {chapter}"
        );
        for (unit, chapter, entry, [first, last]) in entries {
            let id = entry.id.as_str();
            let topic = graph
                .topics
                .get(id)
                .context("unknown Japanese Grade 8 topic")?;
            let question_ids = graph.questions_for(id);
            let [basic, transfer] = question_ids else {
                anyhow::bail!("expected two Japanese Grade 8 diagnoses for {id}");
            };
            let [basic, transfer] = [&graph.questions[basic], &graph.questions[transfer]];
            let location = if first == last {
                format!("印刷第 {first} 页")
            } else {
                format!("印刷第 {first}–{last} 页")
            };
            let reference = format!("{}/{}.jpg", book.page_images, first + book.image_offset);
            ensure!(
                topic.subject == "日语"
                    && topic.grade <= 8
                    && with_predecessor.contains(id)
                    && pages.contains(&entry.printed_page)
                    && !basic.transfer
                    && transfer.transfer
                    && (topic.unit != "听辨"
                        || (basic.audio.is_some()
                            && transfer.audio.is_some()
                            && basic.audio != transfer.audio))
                    && placements.insert((id, unit, chapter.clone()))
                    && topic.editions.iter().any(|placement| {
                        placement.name == book.edition
                            && placement.volume == book.volume
                            && placement.grade == Some(8)
                            && placement.band.as_deref() == Some("初中")
                            && placement.unit.as_deref() == Some(unit)
                            && placement.chapter.as_deref() == Some(chapter.as_str())
                            && placement.location == location
                            && placement.reference.as_deref() == Some(&reference)
                            && placement.diagnostic_questions == question_ids
                    }),
                "invalid Japanese Grade 8 textbook evidence for {chapter} / {id}"
            );
        }
    }
    let actual = graph.topics.values().flat_map(|topic| {
        topic.editions.iter().filter_map(|placement| {
            (placement.name == book.edition && placement.volume == book.volume).then_some((
                topic.id.as_str(),
                placement.unit.as_deref().unwrap_or_default(),
                placement.chapter.as_deref().unwrap_or_default().to_owned(),
            ))
        })
    });
    ensure!(
        actual.clone().count() == placements.len()
            && actual.into_iter().all(|entry| placements.contains(&entry))
            && graph.topics.values().all(|topic| {
                topic.source != JAPANESE_GRADE8_SOURCE
                    || placements.iter().any(|entry| entry.0 == topic.id)
            }),
        "unregistered Japanese Grade 8 textbook placement"
    );
    Ok(JapaneseGrade8Coverage {
        sections: book.sections.len(),
        placements: placements.len(),
        vocabulary: vocabulary_ids.len(),
        recording_exercises,
        recording_items,
        grammar_items,
        rubric_tables,
        rubric_criteria,
    })
}

pub fn check_japanese_grade9(graph: &Catalog) -> Result<JapaneseGrade9Coverage> {
    let book: JapaneseTextbook = serde_json::from_str(JAPANESE_GRADE9_GUIDANCE)?;
    let source = graph
        .sources
        .get(JAPANESE_GRADE9_SOURCE)
        .context("missing original Japanese Grade 9 textbook")?;
    ensure!(
        book.edition == JAPANESE_PEP_EDITION
            && book.volume == JAPANESE_GRADE9_VOLUME
            && book.reference == source.url
            && book.image_offset == 7
            && book.page_images.starts_with(concat!(
                "https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/",
                "1021e4bc-163f-4d8a-ae00-465aeaa75825.t/"
            )),
        "incorrect Japanese Grade 9 textbook source or edition"
    );
    let unit1 = "第一单元 和谐交往";
    let unit2 = "第二单元 交流互鉴";
    let unit3 = "第三单元 关注现实";
    let unit4 = "第四单元 探索未来";
    let expected = [
        (unit1, "第1课 感謝の気持ち", 1..15),
        (unit1, "第2课 ホームステイ", 15..31),
        (unit1, "第3课 日本語学習交流会", 31..45),
        (unit1, "第一单元小结", 45..53),
        (unit2, "第4课 俳句", 53..67),
        (unit2, "第5课 身近な中国剪紙", 67..81),
        (unit2, "第6课 小さな架け橋", 81..95),
        (unit2, "第二单元小结", 95..105),
        (unit3, "第7课 インターネットの利用状況", 105..119),
        (unit3, "第8课 速さと温かみ", 119..133),
        (unit3, "第9课 明るい未来", 133..149),
        (unit3, "第三单元小结", 149..159),
        (unit4, "第10课 ハイブリッド稲の父", 159..173),
        (unit4, "第11课 動物たちの桃源郷", 173..187),
        (unit4, "第12课 北斗衛星測位システム", 187..201),
        (unit4, "第四单元小结", 201..211),
        ("附录", "录音文字资料", 211..224),
        ("附录", "语法项目", 253..261),
        ("附录", "学习评价量规样表", 261..267),
    ];
    let grammar: [&[([u16; 2], &str)]; 19] = [
        &[
            ([9, 9], "V時［1］"),
            ([9, 9], "N₁にN₂をもらう"),
            ([10, 10], "Nに"),
            ([10, 10], "Sからです"),
            ([10, 10], "それで"),
            ([11, 11], "Aさ"),
        ],
        &[
            ([23, 23], "Sの"),
            ([23, 23], "V時［2］"),
            ([24, 24], "N₁にN₂をくれる"),
            ([24, 24], "N₁にN₂をあげる"),
            ([25, 25], "Vていく"),
            ([25, 25], "Nから"),
        ],
        &[
            ([39, 39], "A時"),
            ([39, 39], "Vとおりに・Nのとおりに"),
            ([40, 40], "N（疑问词）でも"),
            ([40, 40], "Nとして"),
            ([40, 40], "Sので"),
        ],
        &[],
        &[
            ([61, 61], "Vたことがある"),
            ([61, 61], "N₁はN₂のことだ"),
            ([62, 62], "Nを通して"),
            ([62, 62], "Sなあ"),
            ([63, 63], "Sそうだ"),
        ],
        &[
            ([75, 75], "N₁からN₂へ"),
            ([75, 75], "Vた後で"),
            ([76, 76], "こうして"),
            ([76, 76], "V直す"),
            ([76, 78], "Vば・Aば・(N)であれば"),
        ],
        &[
            ([89, 90], "Vたら・Aたら・(N)だったら"),
            ([90, 90], "だから"),
            ([91, 91], "Nに応じて"),
            ([91, 91], "Aみ"),
            ([92, 92], "決して～ない"),
        ],
        &[],
        &[
            ([113, 113], "Nに"),
            ([113, 113], "Sかな"),
            ([114, 114], "Vべきだ"),
            ([114, 114], "Vせいで・Aせいで・Nのせいで"),
            ([115, 115], "Vすぎる・Aすぎる"),
        ],
        &[
            ([127, 127], "Vな"),
            ([127, 127], "Vなさい"),
            ([127, 128], "Vてもいい"),
            ([128, 128], "V代わりに・A代わりに・Nの代わりに"),
            ([128, 129], "Vないで"),
        ],
        &[
            ([141, 141], "Vう"),
            ([141, 142], "Vうと思う"),
            ([142, 143], "Sでしょう"),
            ([143, 143], "Nも"),
            ([143, 143], "Nでいい"),
            ([144, 144], "Sぞ"),
        ],
        &[],
        &[
            ([167, 167], "Nも～ない"),
            ([167, 167], "Vばいい"),
            ([168, 168], "N中"),
            ([168, 168], "それでも"),
            ([168, 169], "けれども"),
        ],
        &[
            ([181, 181], "なぜなら～からだ"),
            ([181, 182], "そこで"),
            ([182, 183], "Vず（に）"),
            ([183, 183], "Vたがる"),
            ([183, 183], "Nほど"),
        ],
        &[
            ([195, 195], "一方"),
            ([195, 196], "ところが"),
            ([196, 196], "动词的命令形"),
            ([197, 197], "Vたほうがいい"),
            ([197, 197], "Sみたいだ"),
        ],
        &[],
        &[],
        &[],
        &[],
    ];
    let exercises: [&[([u16; 2], usize)]; 19] = [
        &[
            ([11, 12], 0),
            ([12, 12], 0),
            ([12, 12], 0),
            ([13, 13], 4),
            ([13, 13], 0),
            ([13, 13], 0),
            ([13, 14], 0),
        ],
        &[
            ([26, 26], 0),
            ([26, 26], 4),
            ([27, 27], 0),
            ([27, 27], 0),
            ([28, 28], 0),
            ([28, 28], 0),
            ([28, 29], 0),
        ],
        &[
            ([41, 41], 0),
            ([41, 42], 0),
            ([42, 42], 4),
            ([42, 42], 0),
            ([42, 43], 0),
            ([43, 43], 0),
        ],
        &[
            ([49, 49], 4),
            ([49, 50], 0),
            ([50, 51], 0),
            ([51, 51], 0),
            ([52, 52], 1),
        ],
        &[
            ([63, 63], 4),
            ([63, 64], 0),
            ([64, 64], 0),
            ([64, 64], 0),
            ([64, 65], 0),
            ([65, 65], 0),
        ],
        &[
            ([78, 78], 4),
            ([78, 78], 0),
            ([78, 79], 0),
            ([79, 79], 0),
            ([79, 79], 0),
            ([80, 80], 0),
        ],
        &[
            ([92, 92], 0),
            ([92, 93], 4),
            ([93, 93], 0),
            ([93, 93], 0),
            ([93, 93], 0),
            ([94, 94], 0),
        ],
        &[
            ([100, 100], 4),
            ([100, 101], 0),
            ([101, 101], 0),
            ([102, 102], 0),
            ([103, 104], 0),
        ],
        &[
            ([115, 115], 4),
            ([115, 116], 0),
            ([116, 116], 0),
            ([116, 117], 0),
            ([117, 117], 0),
            ([117, 117], 0),
        ],
        &[
            ([129, 129], 0),
            ([129, 130], 0),
            ([130, 130], 0),
            ([130, 131], 0),
            ([131, 131], 4),
            ([131, 131], 0),
        ],
        &[
            ([144, 144], 0),
            ([144, 145], 0),
            ([145, 145], 0),
            ([146, 146], 0),
            ([146, 146], 4),
            ([146, 146], 0),
            ([147, 147], 0),
        ],
        &[
            ([154, 154], 6),
            ([154, 154], 0),
            ([155, 155], 0),
            ([155, 156], 0),
            ([156, 158], 0),
        ],
        &[
            ([169, 170], 0),
            ([170, 170], 0),
            ([170, 170], 0),
            ([171, 171], 4),
            ([171, 171], 0),
            ([171, 172], 0),
        ],
        &[
            ([184, 184], 0),
            ([184, 184], 0),
            ([184, 185], 0),
            ([185, 185], 0),
            ([185, 185], 4),
            ([185, 186], 0),
        ],
        &[
            ([198, 198], 4),
            ([198, 198], 0),
            ([198, 198], 0),
            ([199, 199], 0),
            ([199, 200], 0),
            ([200, 200], 0),
        ],
        &[
            ([205, 205], 4),
            ([205, 206], 0),
            ([206, 206], 0),
            ([207, 207], 0),
            ([208, 210], 0),
        ],
        &[],
        &[],
        &[],
    ];
    let wordlists: [&[(&str, u16, usize, usize)]; 19] = [
        &[("1-1", 8, 27, 19), ("1-2", 14, 28, 13)],
        &[("2-1", 22, 20, 19), ("2-2", 30, 34, 29)],
        &[("3-1", 38, 23, 17), ("3-2", 44, 23, 18)],
        &[],
        &[("4-1", 60, 52, 45), ("4-2", 66, 25, 15)],
        &[("5-1", 74, 55, 49), ("5-2", 80, 24, 17)],
        &[("6-1", 88, 28, 23), ("6-2", 94, 18, 11)],
        &[],
        &[("7-1", 112, 18, 15), ("7-2", 118, 17, 15)],
        &[("8-1", 126, 38, 33), ("8-2", 132, 17, 11)],
        &[("9-1", 140, 32, 29), ("9-2", 148, 27, 24)],
        &[],
        &[("10-1", 166, 44, 41), ("10-2", 172, 18, 15)],
        &[("11-1", 180, 57, 54), ("11-2", 186, 12, 9)],
        &[("12-1", 194, 52, 45), ("12-2", 200, 10, 8)],
        &[],
        &[],
        &[],
        &[],
    ];
    let glossary_rows = [
        20, 25, 24, 29, 27, 25, 27, 21, 27, 27, 26, 26, 25, 26, 24, 26, 23, 27, 26, 24, 20, 27, 26,
        21, 24, 22, 25, 21, 8,
    ];
    ensure!(
        book.sections.len() == expected.len(),
        "incomplete Japanese Grade 9 sections"
    );
    let with_predecessor: BTreeSet<_> = graph.links.iter().map(|e| e.unlocks.as_str()).collect();
    let mut coverage = JapaneseGrade9Coverage {
        sections: book.sections.len(),
        placements: 0,
        grammar_items: 0,
        exercise_groups: 0,
        listening_items: 0,
        wordlists: 0,
        vocabulary: 0,
        recording_exercises: 0,
        recording_items: 0,
        appendix_grammar_items: 0,
        rubric_tables: 0,
        rubric_criteria: 0,
    };
    let mut placements = BTreeSet::new();
    let mut appendix_names = BTreeSet::new();
    let mut vocabulary = BTreeSet::new();
    let mut glossary_counts = BTreeMap::new();
    let check_placement = |topic: &Topic, unit: &str, chapter: &str, [first, last]: [u16; 2]| {
        let id = topic.id.as_str();
        let qids = graph.questions_for(id);
        let [basic, transfer] = qids else {
            anyhow::bail!("expected two Japanese Grade 9 diagnoses for {id}");
        };
        let (basic, transfer) = (&graph.questions[basic], &graph.questions[transfer]);
        let listening = topic.unit == "听辨";
        let location = if first == last {
            format!("印刷第 {first} 页")
        } else {
            format!("印刷第 {first}–{last} 页")
        };
        let reference = format!("{}/{}.jpg", book.page_images, first + book.image_offset);
        ensure!(
            topic.subject == "日语"
                && topic.grade <= 9
                && with_predecessor.contains(id)
                && !basic.transfer
                && transfer.transfer
                && basic.audio.is_some() == listening
                && transfer.audio.is_some() == listening
                && (!listening || basic.audio != transfer.audio)
                && topic.editions.iter().any(|e| e.name == book.edition
                    && e.volume == book.volume
                    && e.grade == Some(9)
                    && e.grade_range.is_none()
                    && e.band.as_deref() == Some("初中")
                    && e.unit.as_deref() == Some(unit)
                    && e.chapter.as_deref() == Some(chapter)
                    && e.location == location
                    && e.reference.as_deref() == Some(&reference)
                    && e.diagnostic_questions == qids),
            "invalid Japanese Grade 9 evidence for {chapter} / {id}"
        );
        Ok(())
    };
    for (i, (section, (unit, chapter, pages))) in book.sections.iter().zip(expected).enumerate() {
        ensure!(
            section.unit == unit
                && section.chapter == chapter
                && section.printed_page == pages.start
                && !section.activity.trim().is_empty()
                && !section.evidence.trim().is_empty()
                && !section.topics.is_empty(),
            "incomplete Japanese Grade 9 section {chapter}"
        );
        let mut anchors = BTreeMap::new();
        let mut listening = BTreeSet::new();
        for entry in &section.topics {
            let id = entry.id.as_str();
            let page = entry.printed_page;
            let topic = graph
                .topics
                .get(id)
                .context("unknown Japanese Grade 9 topic")?;
            if topic.unit == "听辨" {
                listening.insert(id);
            }
            ensure!(
                pages.contains(&page)
                    && anchors.insert(id, page).is_none()
                    && placements.insert((id, unit, chapter.to_owned())),
                "invalid or duplicate Japanese Grade 9 chapter entry {chapter} / {id}"
            );
            check_placement(topic, unit, chapter, [page; 2])?;
        }
        let mut wordlist_counts: BTreeMap<&str, (usize, usize)> = BTreeMap::new();
        for item in &section.vocabulary_items {
            let id = item.topic.id.as_str();
            let code = item.lesson.as_str();
            let &(_, page, _, _) = wordlists[i]
                .iter()
                .find(|&&(lesson, _, _, _)| lesson == code)
                .with_context(|| format!("invalid Japanese Grade 9 wordlist code for {id}"))?;
            let chapter = japanese_vocabulary_lesson(code)
                .with_context(|| format!("invalid Japanese Grade 9 vocabulary scope for {id}"))?;
            let [first, last] = item
                .appendix_pages
                .with_context(|| format!("missing Japanese Grade 9 appendix pages for {id}"))?;
            let (rows, marked) = wordlist_counts.entry(code).or_default();
            *rows += 1;
            *marked += usize::from(item.outside_standard);
            let topic = graph
                .topics
                .get(id)
                .context("unknown Japanese Grade 9 vocabulary topic")?;
            let valid_pitch = |pitch: &str| {
                pitch
                    .parse::<usize>()
                    .is_ok_and(|value| value <= item.reading.chars().count())
            };
            let valid_accent = if code == "8-1" && item.row == 20 {
                // Both printed entries for this prefix give a reading without a pitch number.
                item.reading == "そう"
                    && item.written.as_deref() == Some("総")
                    && item.part_of_speech == "前缀"
                    && item.accent.is_none()
            } else {
                item.accent.as_deref().is_some_and(|accent| {
                    let mut parts = accent.split('-');
                    // Long proper names can have up to three printed pitch marks.
                    (item.part_of_speech == "专" || !accent.contains('-'))
                        && parts.clone().count() <= 3
                        && parts.all(valid_pitch)
                })
            };
            ensure!(
                item.topic.printed_page == page
                    && usize::from(item.row) == *rows
                    && !item.reading.trim().is_empty()
                    && !item.part_of_speech.trim().is_empty()
                    && item
                        .written
                        .as_ref()
                        .is_none_or(|form| !form.trim().is_empty())
                    && valid_accent
                    && item.appendix_lesson.as_deref() == Some(code)
                    && (224..=252).contains(&first)
                    && last == first
                    && topic.unit != "听辨"
                    && vocabulary.insert(id),
                "invalid Japanese Grade 9 vocabulary entry {id}"
            );
            *glossary_counts.entry(first).or_insert(0) += 1;
            for (unit, scope, source_pages) in [
                (unit, chapter, [page; 2]),
                ("附录", "词汇表".to_owned(), [first, last]),
                ("附录", format!("词汇表 · 第 {first} 页"), [first, last]),
            ] {
                check_placement(topic, unit, &scope, source_pages)?;
                ensure!(
                    placements.insert((id, unit, scope)),
                    "duplicate Japanese Grade 9 wordlist placement for {id}"
                );
            }
        }
        ensure!(
            wordlists[i].iter().all(|&(lesson, _, rows, marked)| {
                wordlist_counts.get(lesson) == Some(&(rows, marked))
            }),
            "incomplete Japanese Grade 9 vocabulary in {chapter}"
        );
        coverage.wordlists += wordlists[i].len();
        ensure!(
            section
                .lesson_grammar
                .iter()
                .map(|item| {
                    (
                        [
                            item.printed_page,
                            item.printed_end_page.unwrap_or(item.printed_page),
                        ],
                        item.form.as_str(),
                    )
                })
                .eq(grammar[i].iter().copied())
                && section
                    .exercise_groups
                    .iter()
                    .map(|group| (group.printed_pages, group.listening_items))
                    .eq(exercises[i].iter().copied()),
            "incomplete Japanese Grade 9 grammar or exercise groups for {chapter}"
        );
        let mut grammar_topics = BTreeSet::new();
        for (j, item) in section.lesson_grammar.iter().enumerate() {
            let pages = item.printed_page..=item.printed_end_page.unwrap_or(item.printed_page);
            ensure!(
                usize::from(item.number) == j + 1
                    && !item.topics.is_empty()
                    && item.topics.iter().all(|id| {
                        anchors
                            .get(id.as_str())
                            .is_some_and(|page| pages.contains(page))
                            && !listening.contains(id.as_str())
                            && grammar_topics.insert(id.as_str())
                    }),
                "invalid Japanese Grade 9 grammar group {} in {chapter}",
                item.number
            );
        }
        let mut exercised_listening = BTreeSet::new();
        for (j, group) in section.exercise_groups.iter().enumerate() {
            let [first, last] = group.printed_pages;
            let topics: BTreeSet<_> = group.topics.iter().map(String::as_str).collect();
            let audio_topics: Vec<_> = topics.intersection(&listening).copied().collect();
            ensure!(
                usize::from(group.number) == j + 1
                    && !topics.is_empty()
                    && topics.len() == group.topics.len()
                    && topics.iter().all(|id| anchors.contains_key(id))
                    && audio_topics.len() == group.listening_items
                    && audio_topics.iter().all(|id| {
                        (first..=last).contains(&anchors[id]) && exercised_listening.insert(*id)
                    }),
                "invalid Japanese Grade 9 exercise group {} in {chapter}",
                group.number
            );
        }
        coverage.listening_items += exercised_listening.len();
        let section_topics = anchors.keys().copied().collect();
        check_japanese_appendix_groups(section, graph, &section_topics, &mut appendix_names)?;
        let expected_rows: &[u8] = if pages.start == 253 {
            &[10, 17, 7, 6, 13, 11, 15, 14]
        } else {
            &[]
        };
        let grammar_positions = (253..261)
            .zip(expected_rows)
            .flat_map(|(page, &count)| (1..=count).map(move |row| (page, row)));
        ensure!(
            section
                .appendix_items
                .iter()
                .map(|item| (item.topic.printed_page, item.row))
                .eq(grammar_positions),
            "incomplete Japanese Grade 9 appendix grammar in {chapter}"
        );
        for item in &section.appendix_items {
            let prefix = format!("语法 · 第 {} 页 · ", item.topic.printed_page);
            ensure!(
                item.chapter
                    .strip_prefix(&prefix)
                    .is_some_and(|label| !label.trim().is_empty())
                    && appendix_names.insert((unit, item.chapter.as_str()))
                    && !listening.contains(item.topic.id.as_str()),
                "invalid Japanese Grade 9 appendix grammar scope {}",
                item.chapter
            );
        }
        coverage.appendix_grammar_items += section.appendix_items.len();
        for group in &section.appendix_groups {
            if group.kind == JapaneseAppendixKind::Rubric {
                coverage.rubric_tables += 1;
                coverage.rubric_criteria += group.items.len();
            } else {
                coverage.recording_exercises += 1;
                coverage.recording_items += group.items.len();
                ensure!(
                    group
                        .items
                        .iter()
                        .all(|item| exercised_listening.insert(item.topic.id.as_str())),
                    "duplicate Japanese Grade 9 recording appendix entry in {}",
                    group.chapter
                );
            }
        }
        let appendix_entries = section
            .appendix_items
            .iter()
            .map(|item| (item.chapter.as_str(), &item.topic))
            .chain(section.appendix_groups.iter().flat_map(|group| {
                group
                    .items
                    .iter()
                    .map(|item| (group.chapter.as_str(), &item.topic))
            }));
        let mut first_anchors = BTreeMap::new();
        for (name, entry) in appendix_entries {
            let id = entry.id.as_str();
            let page = entry.printed_page;
            ensure!(
                pages.contains(&page)
                    && anchors.contains_key(id)
                    && placements.insert((id, unit, name.to_owned())),
                "invalid Japanese Grade 9 appendix placement {id}"
            );
            check_placement(&graph.topics[id], unit, name, [page; 2])?;
            first_anchors.entry(id).or_insert(page);
        }
        ensure!(
            unit != "附录" || first_anchors == anchors,
            "incomplete Japanese Grade 9 appendix topic registration in {chapter}"
        );
        ensure!(
            listening == exercised_listening,
            "unregistered Japanese Grade 9 listening in {chapter}"
        );
        coverage.grammar_items += section.lesson_grammar.len();
        coverage.exercise_groups += section.exercise_groups.len();
    }
    let actual = graph.topics.values().flat_map(|t| {
        t.editions.iter().filter_map(|e| {
            (e.name == book.edition && e.volume == book.volume).then_some((
                t.id.as_str(),
                e.unit.as_deref().unwrap_or_default(),
                e.chapter.as_deref().unwrap_or_default().to_owned(),
            ))
        })
    });
    ensure!(
        actual.clone().count() == placements.len()
            && actual.into_iter().all(|entry| placements.contains(&entry))
            && graph.topics.values().all(|topic| {
                topic.source != JAPANESE_GRADE9_SOURCE || placements.iter().any(|p| p.0 == topic.id)
            }),
        "unregistered Japanese Grade 9 textbook placement"
    );
    ensure!(
        (224..=252)
            .zip(glossary_rows)
            .all(|(page, count)| glossary_counts.get(&page) == Some(&count)),
        "incomplete Japanese Grade 9 glossary page links"
    );
    coverage.placements = placements.len();
    coverage.vocabulary = vocabulary.len();
    Ok(coverage)
}

pub fn check_japanese_senior_required1(graph: &Catalog) -> Result<JapaneseSeniorRequired1Coverage> {
    let book: JapaneseTextbook = serde_json::from_str(JAPANESE_SENIOR_REQUIRED1_GUIDANCE)?;
    let source = graph
        .sources
        .get(JAPANESE_SENIOR_REQUIRED1_SOURCE)
        .context("missing Japanese senior required volume 1 source")?;
    ensure!(
        book.edition == JAPANESE_SENIOR_PEP_EDITION
            && book.volume == JAPANESE_SENIOR_REQUIRED1_VOLUME
            && book.isbn.as_deref() == Some("9787107336164")
            && book.image_offset == 9
            && book.reference == source.url
            && book.page_images.starts_with("https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c71014f5-3bf1-47e2-b9db-d70b79f2b33d.t/")
            && book.page_images.ends_with("/transcode/image"),
        "invalid Japanese senior required volume 1 source"
    );
    let chapters = [
        ("第1课 おじぎ", 1..=12),
        ("第2课 部活の選択", 13..=24),
        ("第3课 自分にできるボランティア活動", 25..=36),
    ];
    let grammar: [&[([u16; 2], &str)]; 3] = [
        &[
            ([8, 8], "Nで"),
            ([8, 8], "N的"),
            ([8, 9], "连体形式"),
            ([9, 9], "V合う"),
            ([9, 10], "Aそうだ"),
            ([10, 10], "Nにとって"),
            ([10, 10], "NはNが～"),
        ],
        &[
            ([20, 20], "V（なく）てもいい"),
            ([20, 21], "Vてはいけない"),
            ([21, 21], "Vなくてはいけない"),
            ([21, 21], "Vそうだ"),
            ([21, 21], "V始める"),
            ([22, 22], "Nのおかげ／Vおかげ／Aおかげ"),
        ],
        &[
            ([32, 32], "Aする"),
            ([32, 32], "Sけど"),
            ([32, 32], "Nなら／Vなら／Aなら"),
            ([33, 33], "Nがする"),
            ([33, 33], "Nって"),
            ([33, 33], "副词＋と"),
            ([33, 33], "V終わる"),
        ],
    ];
    let exercises: [&[[u16; 2]]; 3] = [
        &[
            [10, 10],
            [10, 11],
            [11, 11],
            [11, 11],
            [11, 12],
            [12, 12],
            [12, 12],
        ],
        &[
            [22, 22],
            [22, 23],
            [23, 23],
            [23, 23],
            [23, 24],
            [24, 24],
            [24, 24],
        ],
        &[
            [34, 34],
            [34, 34],
            [34, 35],
            [35, 35],
            [35, 35],
            [35, 36],
            [36, 36],
            [36, 36],
        ],
    ];
    let listening: [&[(u8, u8, u16, usize)]; 3] = [
        &[(1, 1, 2, 3)],
        &[(1, 1, 14, 3), (2, 2, 17, 6)],
        &[(1, 1, 26, 5), (2, 2, 29, 3)],
    ];
    let wordlists = [(7, [38, 38]), (19, [41, 40]), (31, [41, 42])];
    ensure!(
        book.sections.len() == chapters.len(),
        "incomplete Japanese senior required volume 1 chapters"
    );
    let mut coverage = JapaneseSeniorRequired1Coverage::default();
    let mut registered = BTreeSet::new();
    let mut vocabulary = BTreeSet::new();
    for (i, (section, (chapter, pages))) in book.sections.iter().zip(chapters).enumerate() {
        ensure!(
            section.unit == "第一单元"
                && section.chapter == chapter
                && section.printed_page == *pages.start()
                && !section.activity.trim().is_empty()
                && !section.evidence.trim().is_empty()
                && !section.topics.is_empty()
                && section.lesson_grammar.len() == grammar[i].len()
                && section.exercise_groups.len() == exercises[i].len()
                && section.lesson_listening.len() == listening[i].len(),
            "invalid Japanese senior required volume 1 chapter: {chapter}"
        );
        let mut register_placement = |entry: &TextbookTopic, placement: &str| {
            let id = entry.id.as_str();
            let page = entry.printed_page;
            let topic = graph
                .topics
                .get(id)
                .with_context(|| format!("missing topic {id}"))?;
            let qids = graph.questions_for(id);
            let [basic, transfer] = qids else {
                anyhow::bail!("expected two Japanese senior volume 1 diagnoses for {id}");
            };
            let (basic, transfer) = (&graph.questions[basic], &graph.questions[transfer]);
            let has_audio = topic.unit == "听辨";
            let location = format!("印刷第 {page} 页");
            let reference = format!("{}/{}.jpg", book.page_images, page + book.image_offset);
            ensure!(
                pages.contains(&page)
                    && topic.subject == "日语"
                    && topic.grade <= 10
                    && graph.prerequisites(id).next().is_some()
                    && !basic.transfer
                    && transfer.transfer
                    && basic.audio.is_some() == has_audio
                    && transfer.audio.is_some() == has_audio
                    && (!has_audio || basic.audio != transfer.audio)
                    && topic.editions.iter().any(|e| e.name == book.edition
                        && e.volume == book.volume
                        && e.grade == Some(10)
                        && e.grade_range.is_none()
                        && e.band.as_deref() == Some("高中")
                        && e.unit.as_deref() == Some(&section.unit)
                        && e.chapter.as_deref() == Some(placement)
                        && e.location == location
                        && e.reference.as_deref() == Some(&reference)
                        && e.diagnostic_questions == qids)
                    && registered.insert((id.to_owned(), placement.to_owned())),
                "invalid Japanese senior required volume 1 evidence for {placement} / {id}"
            );
            Ok(has_audio)
        };
        let mut section_topics = BTreeMap::new();
        let mut listening_topics = BTreeSet::new();
        for entry in &section.topics {
            let id = entry.id.as_str();
            let has_audio = register_placement(entry, chapter)?;
            ensure!(
                section_topics.insert(id, entry.printed_page).is_none(),
                "duplicate Japanese senior required volume 1 topic for {chapter} / {id}"
            );
            if has_audio {
                listening_topics.insert(id);
            }
        }
        let (wordlist_page, [first_column, second_column]) = wordlists[i];
        let [wordlist] = section.lesson_wordlists.as_slice() else {
            anyhow::bail!("expected one Japanese senior volume 1 wordlist for {chapter}");
        };
        let lesson = (i + 1).to_string();
        let index = format!("词汇索引 · 第 {lesson} 课生词表");
        let count = first_column + second_column;
        ensure!(
            wordlist.lesson == lesson
                && wordlist.printed_page == wordlist_page
                && wordlist.rows.len() == count
                && section.vocabulary_items.len() == count,
            "incomplete Japanese senior volume 1 wordlist for {chapter}"
        );
        for (position, (entry, row)) in section
            .vocabulary_items
            .iter()
            .zip(&wordlist.rows)
            .enumerate()
        {
            let id = &entry.topic.id;
            let column = if position < first_column { 1 } else { 2 };
            let valid_accent = entry.accent.as_deref().map_or_else(
                || {
                    entry.part_of_speech == "后缀"
                        && entry
                            .written
                            .as_deref()
                            .is_some_and(|written| written.starts_with('～'))
                },
                |accent| {
                    accent
                        .parse::<usize>()
                        .is_ok_and(|pitch| pitch <= entry.reading.chars().count())
                },
            );
            ensure!(
                row == std::slice::from_ref(id)
                    && vocabulary.insert(id.as_str())
                    && entry.lesson == lesson
                    && usize::from(entry.row) == position + 1
                    && entry.column == Some(column)
                    && entry.topic.printed_page == wordlist_page
                    && !entry.reading.trim().is_empty()
                    && !entry.part_of_speech.trim().is_empty()
                    && entry
                        .written
                        .as_deref()
                        .is_none_or(|written| !written.trim().is_empty())
                    && valid_accent
                    && entry.appendix_pages.is_none()
                    && entry.appendix_lesson.is_none()
                    && !entry.outside_standard
                    && !register_placement(&entry.topic, chapter)?
                    && !register_placement(&entry.topic, &index)?,
                "invalid Japanese senior volume 1 wordlist entry for {chapter} / {id}"
            );
        }
        coverage.wordlists += 1;
        let check_group = |topics: &[String]| {
            !topics.is_empty()
                && topics.iter().collect::<BTreeSet<_>>().len() == topics.len()
                && topics
                    .iter()
                    .all(|t| section_topics.contains_key(t.as_str()))
        };
        for (row, (entry, ([first, last], form))) in
            section.lesson_grammar.iter().zip(grammar[i]).enumerate()
        {
            ensure!(
                usize::from(entry.number) == row + 1
                    && entry.printed_page == *first
                    && entry.printed_end_page == Some(*last)
                    && entry.form == *form
                    && check_group(&entry.topics)
                    && entry
                        .topics
                        .iter()
                        .all(|t| { (*first..=*last).contains(&section_topics[t.as_str()]) }),
                "invalid Japanese senior volume 1 grammar group for {chapter} / {form}"
            );
        }
        for (row, (entry, pages)) in section.exercise_groups.iter().zip(exercises[i]).enumerate() {
            ensure!(
                usize::from(entry.number) == row + 1
                    && entry.printed_pages == *pages
                    && entry.listening_items == 0
                    && check_group(&entry.topics)
                    && entry
                        .topics
                        .iter()
                        .all(|t| !listening_topics.contains(t.as_str())),
                "invalid Japanese senior volume 1 exercise for {chapter} / {}",
                row + 1
            );
        }
        for (group, &(step, number, page, count)) in
            section.lesson_listening.iter().zip(listening[i])
        {
            ensure!(
                (
                    group.step,
                    group.number,
                    group.printed_page,
                    group.topics.len()
                ) == (step, number, page, count)
                    && check_group(&group.topics)
                    && group.topics.iter().all(|t| {
                        section_topics[t.as_str()] == page && listening_topics.remove(t.as_str())
                    }),
                "invalid Japanese senior volume 1 listening group for {chapter} / {step}"
            );
            coverage.listening_items += count;
        }
        ensure!(
            listening_topics.is_empty(),
            "unregistered listening topic in Japanese senior volume 1 chapter {chapter}"
        );
        coverage.sections += 1;
        coverage.grammar_items += section.lesson_grammar.len();
        coverage.exercise_groups += section.exercise_groups.len();
        coverage.listening_groups += section.lesson_listening.len();
    }
    let placements: Vec<_> = graph
        .topics
        .values()
        .flat_map(|topic| {
            topic.editions.iter().filter_map(|e| {
                (e.name == book.edition && e.volume == book.volume)
                    .then_some((topic.id.clone(), e.chapter.clone().unwrap_or_default()))
            })
        })
        .collect();
    ensure!(
        placements.len() == registered.len()
            && placements.iter().all(|entry| registered.contains(entry))
            && graph.topics.values().all(|topic| {
                topic.source != JAPANESE_SENIOR_REQUIRED1_SOURCE
                    || registered.iter().any(|(id, _)| *id == topic.id)
            }),
        "unregistered Japanese senior required volume 1 textbook placement"
    );
    coverage.placements = registered.len();
    coverage.vocabulary = vocabulary.len();
    Ok(coverage)
}

pub fn check_russian_grade7_upper(graph: &Catalog) -> Result<RussianGrade7UpperCoverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_GRADE7_UPPER_GUIDANCE)?;
    let source = graph
        .sources
        .get(RUSSIAN_GRADE7_UPPER_SOURCE)
        .context("missing Russian Grade 7 source")?;
    ensure!(
        book.edition == RUSSIAN_PEP_EDITION
            && book.volume == RUSSIAN_GRADE7_UPPER_VOLUME
            && book.reference == source.url
            && book.image_offset == 7
            && book.public_preview_count == Some(49)
            && book.metadata_sha256.as_deref() == Some("495a73e9bc2112fda7140e66a511811fb2a5e33bdaf23263a793f26aceaa685e")
            && book.page_images.keys().copied().eq(1..=42)
            && book.facsimile_pages.keys().copied().eq(43..=75)
            && book.page_images.iter().chain(&book.facsimile_pages).all(|(page,path)| {
                [1,2,3].into_iter().any(|mirror| path == &format!(
                    "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{RUSSIAN_GRADE7_UPPER_BOOK_ID}.t/zh-CN/1787023047528/transcode/image/{}.jpg",page+book.image_offset))
            })
            && book.transcribed_pages.keys().copied().eq(43..=75)
            && book.transcribed_pages.values().all(|path| {
                path.strip_prefix(RUSSIAN_GRADE7_UPPER_TRANSCRIPT)
                    .is_some_and(|fragment| !fragment.is_empty() && !fragment.chars().any(char::is_whitespace))
            })
            && book.transcribed_pages.values().collect::<BTreeSet<_>>().len()
                == book.transcribed_pages.len(),
        "invalid Russian Grade 7 upper volume source"
    );
    let [
        first,
        second,
        third,
        fourth,
        fifth,
        sixth,
        seventh,
        glossary,
        phonetics,
    ] = book.sections.as_slice()
    else {
        anyhow::bail!("expected seven Russian Grade 7 lessons and two appendix sections");
    };
    let mut placements = RussianPlacements::new();
    let mut coverage = RussianGrade7UpperCoverage::default();
    for (lesson, chapter, pages, exercise_pages, vocabulary, everyday_expressions) in [
        (
            first,
            "Уро́к 1",
            [1, 9],
            [
                &[][..],
                &[3, 4, 4, 5, 6, 6, 6, 6, 7, 7, 8, 8, 8, 8][..],
                &[9, 9, 9][..],
            ],
            &["а", "ма́ма", "он", "она́", "па́па", "там", "тот", "тут", "э́то"][..],
            &[][..],
        ),
        (
            second,
            "Уро́к 2",
            [10, 20],
            [
                &[11, 11, 11][..],
                &[
                    12, 12, 12, 13, 14, 14, 14, 14, 15, 15, 16, 17, 17, 18, 18, 18, 18,
                ][..],
                &[19, 19, 19, 20][..],
            ],
            &[
                "бума́га",
                "да",
                "дом",
                "до́ма",
                "и",
                "кни́га",
                "ко́мната",
                "кто",
                "мы",
                "окно́",
                "они́",
                "оно́",
                "ти́хо",
                "ты",
                "э́тот",
            ][..],
            &[][..],
        ),
        (
            third,
            "Уро́к 3",
            [21, 29],
            [
                &[22, 22, 22][..],
                &[
                    23, 23, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26, 26, 27, 27, 27, 28,
                ][..],
                &[28, 28, 28][..],
            ],
            &[
                "алло́",
                "брат",
                "вино́",
                "вот",
                "гора́",
                "до́ктор",
                "игра́",
                "ка́рта",
                "карти́на",
                "ла́мпа",
                "лифт",
                "луна́",
                "па́рта",
                "подру́га",
                "пол",
                "фру́кты",
            ][..],
            &[][..],
        ),
        (
            fourth,
            "Уро́к 4",
            [30, 39],
            [
                &[31, 31, 31][..],
                &[
                    32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 37,
                ][..],
                &[38, 38, 38, 38][..],
            ],
            &[
                "го́род",
                "друг",
                "заво́д",
                "зоопа́рк",
                "компози́тор",
                "мой",
                "наро́д",
                "райо́н",
                "рубль",
                "слова́рь",
                "соба́ка",
                "спаси́бо",
                "стол",
                "стул",
                "твой",
            ][..],
            &["Здра́вствуй (-те)!", "Мину́тку!", "Прости́ (-те)!", "Спаси́бо!"][..],
        ),
        (
            fifth,
            "Уро́к 5",
            [40, 50],
            [
                &[41, 41, 41][..],
                &[42, 43, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48][..],
                &[49, 49, 49, 50][..],
            ],
            &[
                "берёза",
                "газе́та",
                "где",
                "дя́дя",
                "ёлка",
                "здесь",
                "здра́вствуй (-те)",
                "и́ли",
                "костю́м",
                "не",
                "нет",
                "па́ртия",
                "рюкза́к",
                "сестра́",
                "тётя",
                "я",
                "я́блоко",
            ][..],
            &[
                "До́брое у́тро!",
                "До́брый день!",
                "Приве́т!",
                "До свида́ния!",
                "Как тебя́ зову́т?",
                "Меня́ зову́т…",
                "Извини́ (-те)!",
            ][..],
        ),
        (
            sixth,
            "Уро́к 6",
            [51, 62],
            [
                &[52, 52, 52][..],
                &[
                    53, 54, 54, 54, 55, 55, 55, 56, 56, 56, 57, 57, 58, 58, 58, 59, 59, 59,
                ][..],
                &[60, 60, 60, 60, 61][..],
            ],
            &[
                "ба́бушка",
                "ваш",
                "ве́чер",
                "де́душка",
                "журна́л",
                "ключ",
                "ло́жка",
                "наш",
                "о́вощи",
                "очки́",
                "ру́чка",
                "социали́зм",
                "това́рищ",
                "уче́бник",
                "цветы́",
                "что",
                "шко́ла",
            ][..],
            &["До́брый ве́чер!"][..],
        ),
        (
            seventh,
            "Уро́к 7",
            [63, 70],
            [&[][..], &[][..], &[][..]],
            &[
                "винова́тый",
                "де́вочка",
                "день",
                "дире́ктор",
                "и́мя",
                "инжене́р",
                "каранда́ш",
                "лицо́",
                "ма́льчик",
                "музе́й",
                "пальто́",
                "продаве́ц",
                "проду́кты",
                "рот",
                "семья́",
                "тетра́дь",
                "у́тро",
            ][..],
            &[][..],
        ),
    ] {
        ensure!(
            lesson.chapter == chapter && lesson.printed_pages == pages,
            "invalid Russian Grade 7 upper volume lesson {chapter}"
        );
        let (ids, listening) =
            check_russian_textbook_topics(graph, &book, lesson, 7, &mut placements)?;
        check_russian_grade7_lesson(
            lesson,
            &ids,
            exercise_pages,
            vocabulary,
            everyday_expressions,
        )?;
        coverage.lesson_listening += listening;
        coverage.lesson_words += lesson.lesson_vocabulary.len();
        coverage.everyday_expressions += lesson.everyday_expressions.len();
    }
    coverage.lesson_placements = placements.len();
    check_russian_grade7_appendices(&book.sections[..7], glossary, phonetics)?;
    for section in [glossary, phonetics] {
        check_russian_textbook_topics(graph, &book, section, 7, &mut placements)?;
    }
    coverage.glossary_words = glossary.appendix_vocabulary.len();
    coverage.glossary_placements = glossary.topics.len();
    coverage.phonetics_items = phonetics.phonetics_items.len();
    check_russian_textbook_placements(graph, &book, RUSSIAN_GRADE7_UPPER_SOURCE, placements)?;
    Ok(coverage)
}

pub fn check_russian_grade7_lower(graph: &Catalog) -> Result<RussianGrade7LowerCoverage> {
    const FACSIMILE: &str = "https://p.20190723.xyz/file/BQACAgUAAyEGAATrEHjgAAIBXmqiZ-xRXAME3QFAw9gluuHXVMbEAAK5HwAC3LgQVSECqxNP7eYPPQQ.pdf";
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_GRADE7_LOWER_GUIDANCE)?;
    let source = graph
        .sources
        .get(RUSSIAN_GRADE7_LOWER_SOURCE)
        .context("missing Russian Grade 7 lower volume source")?;
    ensure!(
        book.edition == RUSSIAN_PEP_EDITION
            && book.volume == RUSSIAN_GRADE7_LOWER_VOLUME
            && book.reference == FACSIMILE
            && book.reference == source.url
            && book.page_images.is_empty()
            && book.image_offset == 8
            && book.facsimile_pages.keys().copied().eq(1..=97)
            && book.facsimile_pages.iter().all(|(page, path)| {
                path == &format!("{FACSIMILE}#page={}", page + book.image_offset)
            })
            && book.transcribed_pages.keys().copied().eq(1..=97)
            && book.transcribed_pages.values().all(|url| {
                url.strip_prefix(RUSSIAN_GRADE7_LOWER_TRANSCRIPT)
                    .and_then(|fragment| fragment.strip_prefix("#:~:text="))
                    .is_some_and(|anchor| {
                        !anchor.is_empty() && !anchor.chars().any(char::is_whitespace)
                    })
            })
            && book
                .transcribed_pages
                .values()
                .collect::<BTreeSet<_>>()
                .len()
                == book.transcribed_pages.len(),
        "invalid Russian Grade 7 lower volume source"
    );
    let lessons = [
        RussianThematicLesson {
            unit: "结识",
            pages: [1, 14],
            exercises: [
                &[2, 2, 2],
                &[5, 6, 6, 7, 8, 9],
                &[10, 10, 10, 10],
                &[10, 10, 11, 11],
                &[11, 12, 12, 13, 13, 13, 13],
            ],
            grammar: &[
                ("名词的性", 3),
                ("名词的数", 3),
                ("名词复数第一格", 3),
                ("拼写规则", 4),
                ("重音变化", 4),
                ("特殊复数", 4),
                ("不变名词", 4),
                ("只有复数形式的名词", 4),
                ("人称代词", 7),
                ("人称代词的变格", 8),
            ],
            vocabulary: &[(
                14,
                &[
                    "врач",
                    "вы",
                    "звать",
                    "как",
                    "класс",
                    "о́чень",
                    "приве́т",
                    "прия́тный",
                    "роди́тели",
                    "учени́к",
                    "учени́ца",
                    "учи́тель",
                    "учи́тельница",
                    "худо́жник",
                    "однокла́ссник",
                ],
            )],
            elective_words: &["однокла́ссник"],
            expressions: &[("Дава́йте познако́мимся!", 9), ("О́чень прия́тно!", 9)],
        },
        RussianThematicLesson {
            unit: "家庭",
            pages: [15, 28],
            exercises: [
                &[16, 16, 16],
                &[17, 18, 19, 20, 21, 21],
                &[22, 22, 22, 22],
                &[23, 23, 23, 23],
                &[24, 24, 25, 25, 25, 26, 27],
            ],
            grammar: &[
                ("动物名词和非动物名词", 17),
                ("疑问代词", 18),
                ("物主代词", 18),
                ("形容词", 20),
                ("形容词第一格", 20),
            ],
            vocabulary: &[(
                28,
                &[
                    "весёлый",
                    "высо́кий",
                    "до́брый",
                    "его́",
                    "её",
                    "их",
                    "како́й",
                    "молодо́й",
                    "ни́зкий",
                    "письмо́",
                    "ру́сский",
                    "серьёзный",
                    "ста́рый",
                    "то́же",
                    "у́мный",
                    "фами́лия",
                    "чей",
                    "челове́к",
                ],
            )],
            elective_words: &[],
            expressions: &[],
        },
        RussianThematicLesson {
            unit: "亲属与数量",
            pages: [29, 42],
            exercises: [
                &[30, 30, 30],
                &[32, 32, 33, 33, 35, 35],
                &[36, 36, 36, 36],
                &[37, 37, 38, 38],
                &[38, 39, 39, 39, 40, 40, 40],
            ],
            grammar: &[
                ("名词第二格的用法（表示“谁有……”）", 31),
                ("名词单数第二格", 31),
                ("与 у 连用的第三人称代词", 32),
                ("名词第二格的用法（表示否定意义）", 33),
                ("基数词（1，2，3，4）", 34),
                ("数词 2–4 与名词单数第二格", 35),
            ],
            vocabulary: &[
                (
                    41,
                    &[
                        "велосипе́д",
                        "внук",
                        "вну́чка",
                        "вопро́с",
                        "два, две",
                        "дочь",
                        "есть",
                        "компью́тер",
                        "мать",
                        "но",
                        "но́вый",
                        "оди́н",
                        "оте́ц",
                        "родно́й",
                        "ско́лько",
                        "сын",
                        "телеви́зор",
                        "телефо́н",
                    ],
                ),
                (42, &["три", "у", "четы́ре", "холоди́льник"]),
            ],
            elective_words: &["холоди́льник"],
            expressions: &[],
        },
        RussianThematicLesson {
            unit: "学校",
            pages: [43, 56],
            exercises: [
                &[44, 44, 44],
                &[45, 47, 48, 48, 49, 49],
                &[50, 50, 50, 50],
                &[51, 52, 52, 52],
                &[52, 53, 53, 53, 54, 54, 54],
            ],
            grammar: &[
                ("动词现在时", 45),
                ("动词变位法", 45),
                ("第一变位法", 45),
                ("第二变位法", 45),
                ("及物动词和不及物动词", 46),
                ("名词第四格的用法（与及物动词连用）", 46),
                ("名词单数第四格", 46),
                ("非动物名词单数第四格", 46),
                ("动物名词单数第四格", 47),
            ],
            vocabulary: &[
                (
                    55,
                    &[
                        "англи́йский",
                        "говори́ть/сказа́ть",
                        "де́лать/сде́лать",
                        "дома́шний",
                        "зада́ние",
                        "кита́йский",
                        "люби́ть",
                        "объясня́ть/объясни́ть",
                        "плохо́й",
                        "по-англи́йски",
                        "по-кита́йски",
                        "по-ру́сски",
                        "пра́вильный",
                        "сло́во",
                        "слу́шать",
                        "текст",
                        "уро́к",
                    ],
                ),
                (
                    56,
                    &[
                        "учи́ть/вы́учить/научи́ть",
                        "хоро́ший",
                        "чита́ть/прочита́ть",
                        "язы́к",
                    ],
                ),
            ],
            elective_words: &[],
            expressions: &[],
        },
        RussianThematicLesson {
            unit: "城市",
            pages: [57, 69],
            exercises: [
                &[58, 58, 58],
                &[59, 60, 60, 61, 62, 63],
                &[63, 63, 64, 64],
                &[65, 65, 65, 65],
                &[66, 66, 66, 67, 67, 68, 68],
            ],
            grammar: &[
                ("名词第六格的用法（表示地点）", 59),
                ("名词单数第六格", 59),
                ("指示代词", 61),
                ("主语和谓语", 62),
                ("主语和谓语的一致", 63),
            ],
            vocabulary: &[
                (68, &["большо́й", "в", "дере́вня", "ещё", "жить"]),
                (
                    69,
                    &[
                        "знать",
                        "интере́сный",
                        "Кита́й",
                        "краси́вый",
                        "магази́н",
                        "Москва́",
                        "на",
                        "но́мер",
                        "отвеча́ть/отве́тить",
                        "парк",
                        "Пеки́н",
                        "писа́ть/написа́ть",
                        "рабо́тать",
                        "Росси́я",
                        "спра́шивать/спроси́ть",
                        "теа́тр",
                        "у́лица",
                        "учи́ться/научи́ться",
                        "широ́кий",
                    ],
                ),
            ],
            elective_words: &[],
            expressions: &[],
        },
        RussianThematicLesson {
            unit: "交通",
            pages: [70, 83],
            exercises: [
                &[71, 71, 71],
                &[72, 72, 73, 73, 74, 76],
                &[78, 78, 78, 78],
                &[79, 79, 79, 79],
                &[80, 80, 80, 81, 81, 81, 82],
            ],
            grammar: &[
                ("名词第四格的用法（表示运动方向）", 72),
                ("名词第六格的用法（表示乘坐交通工具）", 73),
                ("形容词和代词单数第四格", 75),
                ("阳性动物名词的形容词", 75),
                ("阳性动物名词的代词", 75),
                ("阴性名词的形容词", 76),
                ("阴性名词的代词", 76),
            ],
            vocabulary: &[
                (
                    82,
                    &[
                        "авто́бус",
                        "библиоте́ка",
                        "больни́ца",
                        "ве́чером",
                        "вы́ставка",
                        "е́хать",
                        "идти́",
                        "иногда́",
                        "кино́",
                        "куда́",
                        "маши́на",
                        "метро́",
                    ],
                ),
                (
                    83,
                    &[
                        "отдыха́ть/отдохну́ть",
                        "по́езд",
                        "ребёнок",
                        "сейча́с",
                        "си́ний",
                        "стадио́н",
                        "такси́",
                        "туда́",
                        "у́тром",
                        "тролле́йбус",
                    ],
                ),
            ],
            elective_words: &["тролле́йбус"],
            expressions: &[("До ско́рой встре́чи!", 77)],
        },
    ];
    let [thematic_lessons @ .., review, glossary, numerals] = book.sections.as_slice() else {
        anyhow::bail!("missing Russian Grade 7 lower volume review or appendix");
    };
    ensure!(
        thematic_lessons.len() == lessons.len(),
        "invalid Russian Grade 7 lower volume lesson count"
    );

    let mut placements = RussianPlacements::new();
    let mut coverage = RussianGrade7LowerCoverage::default();
    for (index, (lesson, expected)) in thematic_lessons.iter().zip(lessons).enumerate() {
        ensure!(
            lesson.chapter == format!("Уро́к {}", index + 1)
                && lesson.unit == expected.unit
                && lesson.printed_pages == expected.pages
                && lesson.review_groups.is_empty()
                && lesson.appendix_vocabulary.is_empty()
                && lesson.phonetics_items.is_empty()
                && lesson.numerals.is_empty(),
            "invalid Russian Grade 7 lower volume lesson {}",
            lesson.chapter
        );
        let (ids, listening) =
            check_russian_textbook_topics(graph, &book, lesson, 7, &mut placements)?;
        check_russian_thematic_lesson(lesson, &expected, &ids)?;
        coverage.listening += listening;
        coverage.exercises += expected
            .exercises
            .iter()
            .map(|pages| pages.len())
            .sum::<usize>();
        coverage.grammar += lesson.grammar_items.len();
        coverage.words += lesson.lesson_vocabulary.len();
    }
    let (review_ids, review_listening) =
        check_russian_textbook_topics(graph, &book, review, 7, &mut placements)?;
    coverage.exercises += check_russian_grade7_lower_review(review, &review_ids)?;
    coverage.listening += review_listening;
    coverage.words += review.lesson_vocabulary.len();
    coverage.placements = placements.len();
    check_russian_appendix_section(glossary, "词汇表", "书后词汇表", [92, 96])?;
    check_russian_glossary(
        &book.sections[..=thematic_lessons.len()],
        glossary,
        &[(92, 27), (93, 25), (94, 32), (95, 31), (96, 21)],
        &[
            ("весёлый", "ве́село"),
            ("высо́кий", "высоко́"),
            ("интере́сный", "интере́сно"),
            ("краси́вый", "краси́во"),
            ("ни́зкий", "ни́зко"),
            ("плохо́й", "пло́хо"),
            ("пра́вильный", "пра́вильно"),
            ("прия́тный", "прия́тно"),
            ("серьёзный", "серьёзно"),
            ("си́льный", "си́льно"),
            ("чи́стый", "чи́сто"),
            ("широ́кий", "широко́"),
            ("хоро́ший", "хорошо́"),
        ],
        |word| {
            if word == "два" {
                "два, две"
            } else {
                word
            }
        },
    )?;
    check_russian_grade7_lower_numerals(numerals)?;
    for section in [glossary, numerals] {
        check_russian_textbook_topics(graph, &book, section, 7, &mut placements)?;
    }
    coverage.glossary_words = glossary.appendix_vocabulary.len();
    coverage.glossary_forms = glossary
        .appendix_vocabulary
        .iter()
        .filter(|term| term.related_form.is_some())
        .count();
    coverage.glossary_placements = glossary.topics.len();
    coverage.numerals = numerals.numerals.len();
    check_russian_textbook_placements(graph, &book, RUSSIAN_GRADE7_LOWER_SOURCE, placements)?;
    Ok(coverage)
}

pub fn check_russian_grade8_upper(graph: &Catalog) -> Result<RussianGrade8UpperCoverage> {
    const FACSIMILE: &str = "https://p.20190723.xyz/file/BQACAgUAAyEGAATrEHjgAAIBjmqilE48vUAYochGCCBqRFKmCv3QAAJWIwAC3LgYVel4eJHNaUZVPQQ.pdf";
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_GRADE8_UPPER_GUIDANCE)?;
    let source = graph
        .sources
        .get(RUSSIAN_GRADE8_UPPER_SOURCE)
        .context("missing Russian Grade 8 upper volume source")?;
    ensure!(
        book.edition == RUSSIAN_PEP_EDITION
            && book.volume == RUSSIAN_GRADE8_UPPER_VOLUME
            && book.reference == source.url
            && book.reference == format!("https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={RUSSIAN_GRADE8_UPPER_BOOK_ID}&catalogType=tchMaterial&subCatalog=tchMaterial")
            && book.image_offset == 7
            && book.page_images.keys().copied().eq(1..=42)
            && book.page_images.iter().all(|(page, path)| {
                [1, 2, 3].into_iter().any(|mirror| path.starts_with(&format!(
                    "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{RUSSIAN_GRADE8_UPPER_BOOK_ID}.t/"
                ))) && path.ends_with(&format!("/transcode/image/{}.jpg", page + book.image_offset))
            })
            && book.facsimile_pages.keys().copied().eq(43..=107)
            && book.facsimile_pages.iter().all(|(page, path)| {
                path == &format!("{FACSIMILE}#page={}", page + 8)
            })
            && book.transcribed_pages.is_empty(),
        "invalid Russian Grade 8 upper volume source"
    );
    let first = RussianThematicLesson {
        unit: "过去时与体育",
        pages: [1, 14],
        exercises: [
            &[2, 2],
            &[4, 4, 5, 6, 6, 7],
            &[8, 8, 8],
            &[9, 9, 9, 10, 10],
            &[10, 11, 11, 11, 12, 12, 13],
        ],
        grammar: &[
            ("动词过去时", 3),
            ("игра́ть в + 第四格", 3),
            ("по́сле + 第二格", 4),
            ("быть 表示「在」", 5),
            ("быть 表示「有」", 6),
        ],
        vocabulary: &[
            (
                13,
                &["баскетбо́л", "быть", "весь", "ви́деть/уви́деть", "волейбо́л"],
            ),
            (
                14,
                &[
                    "вчера́",
                    "год",
                    "жизнь",
                    "игра́ть",
                    "площа́дка",
                    "по́сле",
                    "пото́м",
                    "разгова́ривать",
                    "ра́ньше",
                    "сего́дня",
                    "смотре́ть/посмотре́ть",
                    "соревнова́ние",
                    "спорт",
                    "тепе́рь",
                    "физкульту́ра",
                    "фильм",
                    "футбо́л",
                    "ша́хматы",
                    "хокке́й",
                ],
            ),
        ],
        elective_words: &["хокке́й"],
        expressions: &[],
    };
    let second = RussianThematicLesson {
        unit: "动词体与完成",
        pages: [15, 29],
        exercises: [
            &[16, 16],
            &[17, 19, 19, 20, 20, 21],
            &[22, 22, 22],
            &[24, 24, 24, 24, 24],
            &[25, 26, 26, 27, 27, 27, 28],
        ],
        grammar: &[("动词的体（1）", 17), ("第四格表示持续时间", 21)],
        vocabulary: &[
            (28, &["вме́сте", "до́лгий"]),
            (
                29,
                &[
                    "ду́мать",
                    "ма́ло",
                    "мину́та",
                    "мно́го",
                    "му́зыка",
                    "на́до",
                    "наконе́ц",
                    "повторя́ть/повтори́ть",
                    "полчаса́",
                    "потому́ что",
                    "почему́",
                    "проверя́ть/прове́рить",
                    "реша́ть/реши́ть",
                    "сочине́ние",
                    "спать",
                    "так",
                    "уже́",
                    "хоте́ть",
                    "час",
                    "зада́ча",
                ],
            ),
        ],
        elective_words: &["зада́ча"],
        expressions: &[],
    };
    let third = RussianThematicLesson {
        unit: "将来时与周计划",
        pages: [30, 44],
        exercises: [
            &[31, 31],
            &[32, 33, 34, 34, 35, 36],
            &[37, 37, 37],
            &[39, 39, 40, 40, 40],
            &[41, 42, 42, 42, 42, 43, 43],
        ],
        grammar: &[
            ("动词将来时", 32),
            ("动词将来时的构成", 32),
            ("че́рез + 第四格", 34),
            ("星期的名称和某个星期几", 35),
            ("名词第二格的用法（表示人或物的性质和特征）", 35),
            ("名词第二格的用法（表示人或物的所属关系）", 36),
        ],
        vocabulary: &[(
            44,
            &[
                "воскресе́нье",
                "вто́рник",
                "гриб",
                "гуля́ть",
                "за́втра",
                "кани́кулы",
                "когда́",
                "купа́ться",
                "мо́жно",
                "неде́ля",
                "о́зеро",
                "понеде́льник",
                "пя́тница",
                "роя́ль",
                "снача́ла",
                "собира́ть/собра́ть",
                "среда́",
                "суббо́та",
                "танцева́ть/станцева́ть",
                "то́лько",
                "че́рез",
                "четве́рг",
                "экску́рсия",
                "стихотворе́ние",
            ],
        )],
        elective_words: &["стихотворе́ние"],
        expressions: &[],
    };
    let fourth = RussianThematicLesson {
        unit: "第三格与健康交流",
        pages: [45, 61],
        exercises: [
            &[46, 46],
            &[48, 49, 49, 50, 51, 52],
            &[53, 53, 53],
            &[55, 55, 55, 56, 56],
            &[57, 58, 58, 58, 59, 59, 60],
        ],
        grammar: &[
            ("名词第三格的用法（表示及物动词的间接客体）", 47),
            ("名词单数第三格", 47),
            ("形容词和代词单数第三格", 48),
            ("形容词和代词单数第三格（续表）", 49),
            ("谓语副词 на́до、ну́жно、мо́жно、нельзя́", 51),
            ("体温的报告方式", 51),
        ],
        vocabulary: &[
            (
                60,
                &[
                    "боле́ть",
                    "больно́й",
                    "всегда́",
                    "глаз",
                    "голова́",
                    "грипп",
                    "заболе́ть",
                    "крова́ть",
                    "лежа́ть",
                    "лека́рство",
                    "молоко́",
                    "нельзя́",
                    "нога́",
                    "норма́льный",
                ],
            ),
            (
                61,
                &[
                    "ну́жно",
                    "пить/вы́пить",
                    "покупа́ть/купи́ть",
                    "помога́ть/помо́чь",
                    "рука́",
                    "свой",
                    "себя́",
                    "температу́ра",
                    "чу́вствовать/почу́вствовать",
                    "го́рло",
                ],
            ),
        ],
        elective_words: &["го́рло"],
        expressions: &[("Не́ за что!", 52)],
    };
    let fifth = RussianThematicLesson {
        unit: "第五格与兴趣志向",
        pages: [62, 75],
        exercises: [
            &[63, 63],
            &[65, 65, 65, 66, 66, 67],
            &[68, 68, 68],
            &[69, 70, 70, 70, 70],
            &[71, 71, 72, 72, 72, 73, 73],
        ],
        grammar: &[
            ("名词第五格的用法（与某些动词连用）", 64),
            ("名词单数第五格", 64),
        ],
        vocabulary: &[
            (
                74,
                &[
                    "вели́кий",
                    "вре́мя",
                    "занима́ться/заня́ться",
                    "интересова́ться",
                    "кружо́к",
                    "матема́тика",
                    "музыка́нт",
                    "нра́виться/понра́виться",
                    "о",
                    "понима́ть/поня́ть",
                    "расска́зывать/рассказа́ть",
                    "ско́ро",
                    "ску́чный",
                    "спортсме́н",
                ],
            ),
            (
                75,
                &[
                    "станови́ться/стать",
                    "тру́дный",
                    "университе́т",
                    "фи́зика",
                    "экза́мен",
                ],
            ),
        ],
        elective_words: &[],
        expressions: &[],
    };
    let sixth = RussianThematicLesson {
        unit: "第五格与中俄餐饮",
        pages: [76, 89],
        exercises: [
            &[77, 77],
            &[78, 78, 79, 79, 80, 80],
            &[82, 82, 82],
            &[84, 85, 85, 85, 85],
            &[86, 86, 86, 87, 87, 88, 88],
        ],
        grammar: &[
            ("Кто с кем?", 78),
            ("Что с чем?", 79),
            ("名词第五格的用法（表示行为工具）", 80),
            ("блю́да из мя́са 中的第二格", 83),
            ("с мя́сом 中的第五格", 83),
            ("у́чит 和 у́чится", 83),
            ("ку́хни 和 ку́хню", 84),
        ],
        vocabulary: &[
            (
                88,
                &[
                    "блю́до",
                    "ви́лка",
                    "вку́сный",
                    "второ́й",
                    "гото́вить/пригото́вить",
                    "есть/съесть",
                ],
            ),
            (
                89,
                &[
                    "из",
                    "капу́ста",
                    "кита́ец",
                    "ку́хня",
                    "мя́со",
                    "обе́дать/пообе́дать",
                    "пе́рвый",
                    "рис",
                    "ры́ба",
                    "с",
                    "са́хар",
                    "суп",
                    "тре́тий",
                    "чай",
                    "блин",
                    "пельме́ни",
                ],
            ),
        ],
        elective_words: &["блин", "пельме́ни"],
        expressions: &[],
    };
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let first_subitems: [ActivityParts; 5] = [
        &[&[(2, 6)], &[]],
        &[&[], &[(4, 6)], &[], &[(6, 4)], &[(6, 2), (7, 4)], &[(7, 6)]],
        &[&[], &[(8, 4)], &[]],
        &[&[(9, 5)], &[(9, 5)], &[], &[(10, 2)], &[]],
        &[
            &[(10, 8), (11, 8)],
            &[(11, 4)],
            &[],
            &[],
            &[(12, 5)],
            &[],
            &[(13, 3)],
        ],
    ];
    let second_subitems: [ActivityParts; 5] = [
        &[&[(16, 6)], &[]],
        &[
            &[],
            &[(19, 6)],
            &[(19, 5)],
            &[(20, 8)],
            &[(20, 5)],
            &[(21, 5)],
        ],
        &[&[], &[(22, 4)], &[]],
        &[&[], &[], &[], &[(24, 2)], &[]],
        &[
            &[(25, 4)],
            &[(26, 3)],
            &[(26, 5)],
            &[(27, 3)],
            &[(27, 4)],
            &[],
            &[],
        ],
    ];
    let third_subitems: [ActivityParts; 5] = [
        &[&[(31, 6)], &[]],
        &[&[(32, 2), (33, 4)], &[], &[(34, 4)], &[], &[(35, 5)], &[]],
        &[&[], &[(37, 4)], &[]],
        &[&[(39, 4)], &[(39, 5)], &[], &[(40, 2)], &[]],
        &[&[(41, 19)], &[(42, 4)], &[], &[(42, 3)], &[], &[], &[]],
    ];
    let fourth_subitems: [ActivityParts; 5] = [
        &[&[(46, 8)], &[]],
        &[
            &[(48, 4)],
            &[(49, 4)],
            &[(49, 1), (50, 6)],
            &[(50, 4)],
            &[],
            &[(52, 5)],
        ],
        &[&[], &[(53, 4)], &[]],
        &[&[(55, 4)], &[(55, 5)], &[], &[(56, 2)], &[]],
        &[
            &[(57, 18)],
            &[(58, 3)],
            &[(58, 6)],
            &[],
            &[(59, 2)],
            &[],
            &[],
        ],
    ];
    let fifth_subitems: [ActivityParts; 5] = [
        &[&[], &[]],
        &[&[], &[(65, 4)], &[(65, 4)], &[(66, 5)], &[], &[]],
        &[&[], &[(68, 4)], &[]],
        &[&[(69, 5)], &[(70, 5)], &[], &[(70, 2)], &[]],
        &[
            &[(71, 11)],
            &[(71, 3)],
            &[(72, 4)],
            &[(72, 3)],
            &[],
            &[],
            &[],
        ],
    ];
    let sixth_subitems: [ActivityParts; 5] = [
        &[&[(77, 7)], &[]],
        &[
            &[(78, 4)],
            &[(78, 3), (79, 3)],
            &[],
            &[(79, 5)],
            &[(80, 5)],
            &[(80, 4)],
        ],
        &[&[], &[(82, 4)], &[]],
        &[&[(84, 5)], &[(85, 5)], &[], &[], &[]],
        &[
            &[(86, 5)],
            &[(86, 3)],
            &[(87, 3)],
            &[(87, 3)],
            &[(87, 5)],
            &[],
            &[],
        ],
    ];
    let expected_lessons = [
        (first, first_subitems),
        (second, second_subitems),
        (third, third_subitems),
        (fourth, fourth_subitems),
        (fifth, fifth_subitems),
        (sixth, sixth_subitems),
    ];
    let [thematic @ .., review, glossary] = book.sections.as_slice() else {
        anyhow::bail!("missing Russian Grade 8 upper review and glossary");
    };
    ensure!(
        thematic.len() == expected_lessons.len(),
        "invalid Russian Grade 8 upper volume lesson count"
    );
    let mut placements = RussianPlacements::new();
    let mut coverage = RussianGrade8UpperCoverage::default();
    for (index, (lesson, (expected, subitem_pages))) in
        thematic.iter().zip(expected_lessons).enumerate()
    {
        ensure!(
            lesson.chapter == format!("Уро́к {}", index + 1)
                && lesson.unit == expected.unit
                && lesson.printed_pages == expected.pages
                && lesson.review_groups.is_empty()
                && lesson.appendix_vocabulary.is_empty()
                && lesson.phonetics_items.is_empty()
                && lesson.numerals.is_empty()
                && lesson
                    .topics
                    .iter()
                    .map(|entry| entry.printed_page)
                    .collect::<BTreeSet<_>>()
                    .into_iter()
                    .eq(expected.pages[0]..=expected.pages[1]),
            "invalid Russian Grade 8 upper volume thematic lesson {}",
            lesson.chapter
        );
        let (ids, listening) =
            check_russian_textbook_topics(graph, &book, lesson, 8, &mut placements)?;
        check_russian_thematic_lesson(lesson, &expected, &ids)?;
        for (activities, parts) in [
            &lesson.before_class,
            &lesson.classroom_exercises,
            &lesson.dialogue_exercises,
            &lesson.reading_exercises,
            &lesson.after_class,
        ]
        .into_iter()
        .zip(subitem_pages)
        {
            ensure!(
                activities.len() == parts.len(),
                "invalid Russian Grade 8 upper activity inventory in {}",
                lesson.chapter
            );
            for (exercise, pages) in activities.iter().zip(parts) {
                let labels = exercise
                    .subitems
                    .iter()
                    .filter_map(|part| part.printed_label.as_deref());
                let expected_labels: &[&str] = match (exercise.printed_page, exercise.number) {
                    (58, 3) => &["А1", "А2", "А3", "Б1", "Б2", "Б3"],
                    (77, 1) => &["А1", "А2", "А3", "А4", "Б1", "Б2", "Б3"],
                    _ => &[],
                };
                let expected_slots = match (exercise.printed_page, exercise.number) {
                    (65, 1) | (77, 2) => Some(8),
                    (85, 4) => Some(2),
                    (85, 5) | (88, 7) => Some(6),
                    _ => None,
                };
                ensure!(
                    russian_subitems_match(exercise, pages, lesson)
                        && exercise.response_slots == expected_slots
                        && (expected_labels.is_empty()
                            || exercise.subitems.len() == expected_labels.len())
                        && labels.eq(expected_labels.iter().copied()),
                    "invalid Russian Grade 8 upper activity part on page {}",
                    exercise.printed_page
                );
                coverage.subitems += exercise.subitems.len();
            }
        }
        let related_forms = lesson.lesson_vocabulary.iter().filter_map(|term| {
            term.related_form
                .as_deref()
                .map(|form| (term.word.as_str(), form, term.printed_page))
        });
        let expected_forms: &[(&str, &str, u16)] = match lesson.chapter.as_str() {
            "Уро́к 2" => &[("до́лгий", "до́лго", 28)],
            "Уро́к 3" => &[("среда́", "сре́ду", 44)],
            "Уро́к 4" => &[
                ("голова́", "го́лову", 60),
                ("нога́", "но́гу", 60),
                ("норма́льный", "норма́льно", 60),
                ("рука́", "ру́ку", 61),
            ],
            "Уро́к 5" => &[("ску́чный", "ску́чно", 74), ("тру́дный", "тру́дно", 75)],
            "Уро́к 6" => &[
                ("вку́сный", "вку́сно", 88),
                ("второ́й", "второ́е", 88),
                ("пе́рвый", "пе́рвое", 89),
                ("тре́тий", "тре́тье", 89),
            ],
            _ => &[],
        };
        ensure!(
            related_forms.eq(expected_forms.iter().copied()),
            "invalid Russian Grade 8 upper related vocabulary in {}",
            lesson.chapter
        );
        for term in &lesson.lesson_vocabulary {
            let expected: &[&str] = match (lesson.chapter.as_str(), term.word.as_str()) {
                ("Уро́к 5", "вре́мя") => &[
                    "вре́мя",
                    "вре́мени",
                    "вре́мени",
                    "вре́мя",
                    "вре́менем",
                    "о вре́мени",
                    "времена́",
                ],
                ("Уро́к 6", "есть/съесть") => &[
                    "ем",
                    "ешь",
                    "ест",
                    "еди́м",
                    "еди́те",
                    "едя́т",
                    "съем",
                    "съешь",
                    "съест",
                    "съеди́м",
                    "съеди́те",
                    "съедя́т",
                ],
                _ => &[],
            };
            ensure!(
                term.inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(expected.iter().copied()),
                "invalid Russian Grade 8 upper inflected forms for {}",
                term.word
            );
        }
        coverage.literary_works += check_russian_grade8_literary_works(lesson)?;
        coverage.listening += listening;
        coverage.exercises += expected
            .exercises
            .iter()
            .map(|pages| pages.len())
            .sum::<usize>();
        coverage.grammar += lesson.grammar_items.len();
        coverage.words += lesson.lesson_vocabulary.len();
        coverage.expressions += lesson.everyday_expressions.len();
    }
    let (review_ids, review_listening) =
        check_russian_textbook_topics(graph, &book, review, 8, &mut placements)?;
    let (review_exercises, review_parts) = check_russian_grade8_upper_review(review, &review_ids)?;
    coverage.exercises += review_exercises;
    coverage.subitems += review_parts;
    coverage.listening += review_listening;
    coverage.words += review.lesson_vocabulary.len();

    check_russian_appendix_section(glossary, "词汇表", "书后词汇表", [102, 107])?;
    check_russian_glossary(
        &book.sections[..=thematic.len()],
        glossary,
        &[
            (102, 29),
            (103, 23),
            (104, 31),
            (105, 34),
            (106, 28),
            (107, 6),
        ],
        &[
            ("вку́сный", "вку́сно"),
            ("до́лгий", "до́лго"),
            ("норма́льный", "норма́льно"),
            ("ску́чный", "ску́чно"),
            ("тру́дный", "тру́дно"),
        ],
        |word| word,
    )?;
    check_russian_textbook_topics(graph, &book, glossary, 8, &mut placements)?;
    coverage.glossary_words = glossary.appendix_vocabulary.len();
    coverage.glossary_forms = glossary
        .appendix_vocabulary
        .iter()
        .filter(|term| term.related_form.is_some())
        .count();
    coverage.glossary_placements = glossary.topics.len();
    coverage.placements = placements.len();
    check_russian_textbook_placements(graph, &book, RUSSIAN_GRADE8_UPPER_SOURCE, placements)?;
    Ok(coverage)
}

pub fn check_russian_grade8_lower(graph: &Catalog) -> Result<RussianGrade8LowerCoverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_GRADE8_LOWER_GUIDANCE)?;
    let source = graph
        .sources
        .get(RUSSIAN_GRADE8_LOWER_SOURCE)
        .context("missing Russian Grade 8 lower volume source")?;
    let reader = format!(
        "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={RUSSIAN_GRADE8_LOWER_BOOK_ID}&catalogType=tchMaterial&subCatalog=tchMaterial"
    );
    let metadata = format!(
        "https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{RUSSIAN_GRADE8_LOWER_BOOK_ID}.json"
    );
    ensure!(
        book.edition == RUSSIAN_PEP_EDITION
            && book.volume == RUSSIAN_GRADE8_LOWER_VOLUME
            && book.reference == source.url
            && book.reference == reader
            && book.platform_metadata.as_deref() == Some(metadata.as_str())
            && book.metadata_sha256.as_deref()
                == Some("c9f8d95d5cefe52129e4bb3502e0702f74a7463f5ca428dcf3850ce8ea26d95f")
            && book.public_preview_count == Some(48)
            && book.image_offset == 7
            && book.page_images.keys().copied().eq(1..=42)
            && book.facsimile_pages.keys().copied().eq(43..=114)
            && book.page_images.iter().chain(&book.facsimile_pages).all(|(page, path)| {
                [1, 2, 3].into_iter().any(|mirror| {
                    path == &format!(
                        "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{RUSSIAN_GRADE8_LOWER_BOOK_ID}.t/zh-CN/1771057436239/transcode/image/{}.jpg",
                        page + book.image_offset
                    )
                })
            })
            && book.transcribed_pages.is_empty(),
        "invalid Russian Grade 8 lower volume source"
    );
    type LessonCheck =
        fn(&RussianTextbookSection, &BTreeSet<&str>, usize) -> Result<RussianGrade8LowerCoverage>;
    let checks: [LessonCheck; 6] = [
        check_russian_grade8_lower_travel,
        check_russian_grade8_lower_weather,
        check_russian_grade8_lower_shopping,
        check_russian_grade8_lower_interests,
        check_russian_grade8_lower_school,
        check_russian_grade8_lower_family,
    ];
    let [lessons @ .., review, glossary] = book.sections.as_slice() else {
        anyhow::bail!("missing Russian Grade 8 lower review or glossary");
    };
    ensure!(
        lessons.len() == checks.len(),
        "invalid number of Russian Grade 8 lower lessons"
    );
    let mut placements = RussianPlacements::new();
    let mut coverage = RussianGrade8LowerCoverage::default();
    for (lesson, check) in lessons.iter().zip(checks) {
        let (ids, listening) =
            check_russian_textbook_topics(graph, &book, lesson, 8, &mut placements)?;
        let report = check(lesson, &ids, listening)?;
        coverage.placements += report.placements;
        coverage.listening += report.listening;
        coverage.exercises += report.exercises;
        coverage.subitems += report.subitems;
        coverage.grammar += report.grammar;
        coverage.words += report.words;
        coverage.thematic_words += report.thematic_words;
        coverage.literary_works += report.literary_works;
        coverage.musical_works += report.musical_works;
        coverage.cultural_figures += report.cultural_figures;
        coverage.films += report.films;
    }
    let (ids, listening) = check_russian_textbook_topics(graph, &book, review, 8, &mut placements)?;
    let (exercises, subitems) = check_russian_grade8_lower_review(review, &ids)?;
    coverage.review_placements = review.topics.len();
    coverage.listening += listening;
    coverage.exercises += exercises;
    coverage.subitems += subitems;
    coverage.words += review.lesson_vocabulary.len();
    check_russian_grade8_lower_glossary(&book.sections[..=lessons.len()], glossary)?;
    check_russian_textbook_topics(graph, &book, glossary, 8, &mut placements)?;
    coverage.glossary_words = glossary.appendix_vocabulary.len();
    coverage.glossary_forms = glossary
        .appendix_vocabulary
        .iter()
        .filter(|term| term.related_form.is_some())
        .count();
    coverage.glossary_placements = glossary.topics.len();
    coverage.placements = placements.len();
    check_russian_textbook_placements(graph, &book, RUSSIAN_GRADE8_LOWER_SOURCE, placements)?;
    Ok(coverage)
}

fn check_russian_senior_source(
    graph: &Catalog,
    book: &RussianTextbook,
    source: RussianSeniorBookSource,
    last_printed_page: u16,
) -> Result<()> {
    let book_id = source.book_id;
    let reader = format!(
        "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={book_id}&catalogType=tchMaterial&subCatalog=tchMaterial"
    );
    let metadata = format!(
        "https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{book_id}.json"
    );
    ensure!(
        book.edition == RUSSIAN_SENIOR_PEP_EDITION
            && book.volume == source.volume
            && book.reference == reader
            && graph
                .sources
                .get(source.source)
                .is_some_and(|entry| entry.url == reader)
            && book.platform_metadata.as_deref() == Some(metadata.as_str())
            && book.metadata_sha256.as_deref() == Some(source.metadata_sha256)
            && book.public_preview_count == Some(49)
            && book.platform_page_count == Some(source.platform_page_count)
            && book.image_offset == 7
            && book.transcribed_pages.is_empty()
            && book.page_images.keys().copied().eq(1..=last_printed_page.min(42))
            && book.facsimile_pages.keys().copied().eq(43..=last_printed_page)
            && book.page_images.iter().chain(&book.facsimile_pages).all(|(page, url)| {
                [1, 2, 3].into_iter().any(|mirror| {
                    url == &format!(
                        "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{book_id}.t/zh-CN/{}/transcode/image/{}.jpg",
                        source.image_stamp,
                        page + book.image_offset
                    )
                })
            }),
        "invalid Russian senior textbook source for {}",
        source.volume,
    );
    Ok(())
}

fn check_russian_senior_lesson_sections(
    sections: &[RussianTextbookSection],
    chapter: &str,
    unit: &str,
    ranges: [[u16; 2]; 6],
) -> Result<()> {
    ensure!(
        sections.len() == RUSSIAN_SENIOR_SECTION_LABELS.len(),
        "incomplete Russian senior lesson {chapter}"
    );
    for (section, (label, pages)) in sections
        .iter()
        .zip(RUSSIAN_SENIOR_SECTION_LABELS.into_iter().zip(ranges))
    {
        ensure!(
            section.chapter == format!("{chapter} · {label}")
                && section.unit == unit
                && section.printed_pages == pages,
            "invalid Russian senior textbook section {chapter} · {label}"
        );
    }
    Ok(())
}

pub fn check_russian_senior_required1(graph: &Catalog) -> Result<RussianSeniorRequired1Coverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_REQUIRED1_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: RUSSIAN_SENIOR_REQUIRED1_VOLUME,
            source: RUSSIAN_SENIOR_REQUIRED1_SOURCE,
            book_id: RUSSIAN_SENIOR_REQUIRED1_BOOK_ID,
            metadata_sha256: "71b4bf3a032516ca3f2daa39cb273e77e645e77a2fe289694adce7cbaeec15f8",
            image_stamp: "1787291657690",
            platform_page_count: 102,
        },
        91,
    )?;
    type LessonCheck = fn(&[RussianTextbookSection]) -> Result<usize>;
    let lessons = [
        (
            "Уро́к 1 · Как я вас узна́ю?",
            "第 1 课 · 外貌与性格",
            [[1, 1], [2, 3], [3, 9], [10, 13], [13, 16], [17, 18]],
            check_russian_senior_required1_lesson1 as LessonCheck,
        ),
        (
            "Уро́к 2 · Кака́я ва́ша шко́льная жизнь?",
            "第 2 课 · 学校生活",
            [[19, 19], [20, 21], [21, 30], [30, 33], [33, 37], [37, 38]],
            check_russian_senior_required1_lesson2,
        ),
        (
            "Уро́к 3 · У вас больша́я семья́?",
            "第 3 课 · 家庭与长辈",
            [[39, 39], [40, 41], [41, 49], [50, 53], [54, 59], [59, 60]],
            check_russian_senior_required1_lesson3,
        ),
        (
            "Уро́к 4 · Вы лю́бите приро́ду?",
            "第 4 课 · 自然与环境",
            [[61, 61], [62, 62], [63, 73], [73, 77], [78, 82], [82, 83]],
            check_russian_senior_required1_lesson4,
        ),
    ];
    let (body, appendices) = book
        .sections
        .split_at_checked(lessons.len() * RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian senior required volume 1 lesson sections")?;

    let mut coverage = RussianSeniorRequired1Coverage::default();
    let mut placements = BTreeSet::new();
    for (sections, (chapter, unit, ranges, check)) in body
        .chunks_exact(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .zip(lessons)
    {
        check_russian_senior_lesson_sections(sections, chapter, unit, ranges)?;
        for section in sections {
            let (_, listening) =
                check_russian_textbook_topics(graph, &book, section, 10, &mut placements)?;
            coverage.placements += section.topics.len();
            coverage.listening += listening;
            coverage.words += section.lesson_vocabulary.len();
            coverage.elective_words += section
                .lesson_vocabulary
                .iter()
                .filter(|term| term.elective)
                .count();
        }
        coverage.exercises += check(sections)?;
    }
    let (glossary, themes) = appendices
        .split_first()
        .context("missing Russian senior required volume 1 glossary")?;
    check_russian_senior_required1_glossary(body, glossary)?;
    check_russian_senior_required1_themes(themes)?;
    for section in appendices {
        let (_, listening) =
            check_russian_textbook_topics(graph, &book, section, 10, &mut placements)?;
        ensure!(
            listening == 0,
            "unexpected listening entry in {}",
            section.chapter
        );
        coverage.appendix_placements += section.topics.len();
    }
    coverage.alphabetical_words = glossary.appendix_vocabulary.len();
    coverage.alphabetical_forms = glossary
        .appendix_vocabulary
        .iter()
        .filter(|term| term.related_form.is_some())
        .count();
    coverage.thematic_entries = themes
        .iter()
        .map(|section| section.thematic_vocabulary.len())
        .sum();
    check_russian_textbook_placements(graph, &book, RUSSIAN_SENIOR_REQUIRED1_SOURCE, placements)?;
    Ok(coverage)
}

fn check_russian_senior_required1_glossary(
    body: &[RussianTextbookSection],
    glossary: &RussianTextbookSection,
) -> Result<()> {
    check_russian_appendix_section(glossary, "全册词汇表", "全册词汇表", [84, 87])?;
    let mut lesson_terms: BTreeMap<_, _> = (1_u8..)
        .zip(body.chunks_exact(6))
        .flat_map(|(lesson, sections)| {
            sections.iter().flat_map(move |section| {
                section
                    .lesson_vocabulary
                    .iter()
                    .filter(|term| !term.elective)
                    .map(move |term| (term.topic.as_str(), (lesson, term)))
            })
        })
        .collect();
    let mut pages = BTreeMap::new();
    let mut placed = BTreeSet::new();
    let mut forms = 0;
    let mut proper = 0;
    for entry in &glossary.appendix_vocabulary {
        let (lesson, term) = lesson_terms.remove(entry.topic.as_str()).with_context(|| {
            format!(
                "unknown or duplicate senior Russian glossary entry {}",
                entry.word
            )
        })?;
        let printed_lesson = match entry.word.as_str() {
            "бога́тый" => 4,
            "всего́" | "шко́льный" => 1,
            _ => lesson,
        };
        let starred = matches!(
            entry.word.as_str(),
            "встреча́ть/встре́тить"
                | "встреча́ться/встре́титься"
                | "ко́шка"
                | "литерату́ра"
                | "ма́ло"
                | "наве́рное"
                | "не́который"
                | "сочине́ние"
                | "физкульту́ра"
        );
        let expected_form = term
            .related_form
            .as_deref()
            .filter(|_| !term.word.contains('/'));
        ensure!(
            entry.word == term.word
                && entry.lesson == lesson
                && entry.printed_lesson == Some(printed_lesson)
                && entry.lesson_printed_page == term.printed_page
                && entry.proper == term.proper
                && entry.starred == starred
                && !entry.elective
                && !entry.thematic
                && entry.related_form.as_ref().map(|form| form.form.as_str()) == expected_form,
            "invalid senior Russian glossary entry {}",
            entry.word
        );
        *pages.entry(entry.printed_page).or_insert(0) += 1;
        placed.insert((entry.topic.as_str(), entry.printed_page));
        proper += usize::from(entry.proper);
        if let Some(form) = &entry.related_form {
            forms += 1;
            placed.insert((form.topic.as_str(), entry.printed_page));
        }
    }
    ensure!(
        glossary.thematic_vocabulary.is_empty()
            && lesson_terms.is_empty()
            && forms == 14
            && proper == 5
            && pages
                .into_iter()
                .eq([(84, 33), (85, 38), (86, 48), (87, 24)])
            && placed
                == glossary
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))
                    .collect(),
        "incomplete senior Russian alphabetical glossary"
    );
    Ok(())
}

fn check_russian_senior_required1_themes(sections: &[RussianTextbookSection]) -> Result<()> {
    // Section, printed pages and their row counts, counts by kind, and starred rows.
    let themes = [
        ("人与自我 · 外貌", [88, 88], [17, 0], [16, 0, 1], 1),
        ("人与自我 · 性格", [88, 88], [8, 0], [8, 0, 0], 0),
        ("人与自我 · 学习", [88, 89], [16, 34], [42, 8, 0], 4),
        ("人与自我 · 家庭", [89, 90], [23, 14], [26, 7, 4], 3),
        (
            "人与社会 · 同学、老师、学校、班级",
            [90, 90],
            [37, 0],
            [27, 9, 1],
            8,
        ),
        ("人与自然 · 生态环境", [90, 91], [2, 25], [24, 2, 1], 7),
    ];
    let examples = [
        (88, "Ми́ша высо́кого ро́ста."),
        (89, "Па́пе испо́лнилось 40 лет."),
        (89, "Де́душка уже́ на пе́нсии."),
        (90, "Я росла́ в дере́вне."),
        (90, "Я роди́лся в Пеки́не."),
        (90, "Раздели́тесь на гру́ппы."),
        (91, "Береги́те приро́ду!"),
    ];
    check_russian_senior_themes(sections, &themes, &examples)
}

// Section, printed page range, row counts by page and kind, and starred rows.
type RussianSeniorThemeLayout<const P: usize = 2> =
    (&'static str, [u16; 2], [usize; P], [usize; 3], usize);

fn check_russian_senior_themes<const P: usize>(
    sections: &[RussianTextbookSection],
    themes: &[RussianSeniorThemeLayout<P>],
    examples: &[(u16, &str)],
) -> Result<()> {
    ensure!(
        sections.len() == themes.len(),
        "incomplete senior Russian thematic glossary"
    );
    let mut actual_examples = Vec::new();
    for (section, &(label, pages, page_counts, kinds, stars)) in sections.iter().zip(themes) {
        check_russian_appendix_section(section, &format!("主题词表 · {label}"), "主题词表", pages)?;
        let mut starred = 0;
        let mut by_kind = [0; 3];
        let mut by_page = [0; P];
        ensure!(
            usize::from(pages[1].saturating_sub(pages[0])) < P,
            "invalid Russian thematic page range"
        );
        let mut rows = BTreeSet::new();
        let mut placed = BTreeSet::new();
        for entry in &section.thematic_vocabulary {
            ensure!(
                (pages[0]..=pages[1]).contains(&entry.printed_page)
                    && !entry.item.trim().is_empty()
                    && rows.insert((entry.printed_page, entry.item.as_str())),
                "invalid senior Russian thematic row {}",
                entry.item
            );
            by_page[usize::from(entry.printed_page - pages[0])] += 1;
            starred += usize::from(entry.starred);
            match entry.kind {
                RussianThematicTermKind::Headword => by_kind[0] += 1,
                RussianThematicTermKind::Collocation => by_kind[1] += 1,
                RussianThematicTermKind::Example => {
                    by_kind[2] += 1;
                    actual_examples.push((entry.printed_page, entry.item.as_str()));
                }
            }
            placed.insert((entry.topic.as_str(), entry.printed_page));
        }
        ensure!(
            section.appendix_vocabulary.is_empty()
                && section.numerals.is_empty()
                && by_page == page_counts
                && by_kind == kinds
                && starred == stars
                && placed
                    == section
                        .topics
                        .iter()
                        .map(|entry| (entry.id.as_str(), entry.printed_page))
                        .collect(),
            "incomplete senior Russian thematic glossary section {label}"
        );
    }
    ensure!(
        actual_examples == examples,
        "incomplete senior Russian thematic glossary examples"
    );
    Ok(())
}

// Printed group page, numbered subitems by page, and unnumbered response slots.
type RussianSeniorActivityLayout = (u16, &'static [(u16, usize)], Option<usize>);

fn check_russian_senior_activities(
    activities: [(
        &RussianTextbookSection,
        &[RussianExercise],
        &[RussianSeniorActivityLayout],
    ); 4],
) -> Result<usize> {
    let mut count = 0;
    for (section, exercises, layout) in activities {
        let pages: Vec<_> = layout.iter().map(|&(page, _, _)| page).collect();
        let ids = section
            .topics
            .iter()
            .map(|entry| entry.id.as_str())
            .collect();
        ensure!(
            russian_exercises_match(exercises, &pages, &ids)
                && exercises
                    .iter()
                    .zip(layout)
                    .all(|(exercise, &(_, parts, slots))| {
                        russian_subitems_match(exercise, parts, section)
                            && exercise.response_slots == slots
                    }),
            "invalid Russian senior exercise groups in {}",
            section.chapter
        );
        count += exercises.len();
    }
    Ok(count)
}

pub fn check_russian_senior_required2(graph: &Catalog) -> Result<RussianSeniorRequired2Coverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_REQUIRED2_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: RUSSIAN_SENIOR_REQUIRED2_VOLUME,
            source: RUSSIAN_SENIOR_REQUIRED2_SOURCE,
            book_id: RUSSIAN_SENIOR_REQUIRED2_BOOK_ID,
            metadata_sha256: "959bae22ecbf4c79c06788cf7258bae8ff36ae9dd7d1f33999d750166338bb6c",
            image_stamp: "1787291658476",
            platform_page_count: 126,
        },
        117,
    )?;
    let lesson_size = RUSSIAN_SENIOR_SECTION_LABELS.len();
    let (body, appendices) = book
        .sections
        .split_at_checked(5 * lesson_size)
        .context("missing Russian senior required volume 2 lesson sections")?;
    let lessons = body.chunks_exact(lesson_size);
    let mut lesson_sections = lessons.clone();
    let first = lesson_sections.next().expect("verified first lesson");
    let second = lesson_sections.next().expect("verified second lesson");
    let third = lesson_sections.next().expect("verified third lesson");
    let fourth = lesson_sections.next().expect("verified fourth lesson");
    let fifth = lesson_sections.next().expect("verified fifth lesson");
    let exercises = check_russian_senior_required2_lesson1(&book, first)?
        + check_russian_senior_required2_lesson2(&book, second)?
        + check_russian_senior_required2_lesson3(graph, &book, third)?
        + check_russian_senior_required2_lesson4(graph, &book, fourth)?
        + check_russian_senior_required2_lesson5(graph, &book, fifth)?;
    let mut placements = BTreeSet::new();
    let mut listening = 0;
    for (sections, expected) in [
        (first, 17),
        (second, 21),
        (third, 9),
        (fourth, 12),
        (fifth, 7),
    ] {
        let mut lesson_listening = 0;
        for section in sections {
            let (_, count) =
                check_russian_textbook_topics(graph, &book, section, 10, &mut placements)?;
            lesson_listening += count;
        }
        ensure!(
            lesson_listening == expected,
            "incomplete Russian senior volume 2 listening in {}",
            sections[0].unit
        );
        listening += lesson_listening;
    }
    let [glossary, themes @ .., numerals] = appendices else {
        anyhow::bail!("missing Russian senior required volume 2 appendices");
    };
    let alphabetical_forms = check_russian_senior_required2_glossary(body, glossary)?;
    check_russian_senior_themes(
        themes,
        &[
            ("人与自我 · 朋友", [113, 114], [4, 33], [37, 0, 0], 6),
            ("人与社会 · 媒体、网络", [114, 115], [23, 1], [20, 3, 1], 6),
            ("人与社会 · 传统、习俗", [115, 115], [33, 0], [31, 1, 1], 10),
            ("人与社会 · 餐饮", [115, 116], [20, 50], [63, 6, 1], 0),
            ("人与自然 · 动物", [116, 117], [7, 10], [17, 0, 0], 1),
        ],
        &[
            (114, "Но́мер моби́льного телефо́на измени́лся."),
            (115, "Пусть но́вый год принесёт тебе́ мно́го сча́стья!"),
            (116, "Ку́шайте на здоро́вье!"),
        ],
    )?;
    check_russian_senior_required2_numerals(numerals)?;
    for section in appendices {
        let (_, listening) =
            check_russian_textbook_topics(graph, &book, section, 10, &mut placements)?;
        ensure!(
            listening == 0,
            "unexpected listening entry in {}",
            section.chapter
        );
    }
    check_russian_textbook_placements(graph, &book, RUSSIAN_SENIOR_REQUIRED2_SOURCE, placements)?;
    Ok(RussianSeniorRequired2Coverage {
        lessons: lessons.len(),
        placements: body.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: body
            .iter()
            .map(|section| section.lesson_vocabulary.len())
            .sum(),
        appendix_placements: appendices.iter().map(|section| section.topics.len()).sum(),
        alphabetical_words: glossary.appendix_vocabulary.len(),
        alphabetical_forms,
        thematic_entries: themes
            .iter()
            .map(|section| section.thematic_vocabulary.len())
            .sum(),
        numeral_entries: numerals.numerals.len(),
    })
}

fn check_russian_senior_required2_glossary(
    body: &[RussianTextbookSection],
    section: &RussianTextbookSection,
) -> Result<usize> {
    check_russian_appendix_section(section, "全册词汇表", "全册词汇表", [109, 113])?;
    let mut lesson_terms: BTreeMap<_, _> = (1_u8..)
        .zip(body.chunks_exact(RUSSIAN_SENIOR_SECTION_LABELS.len()))
        .flat_map(|(lesson, sections)| {
            sections.iter().flat_map(move |section| {
                section
                    .lesson_vocabulary
                    .iter()
                    .filter(|term| !term.elective)
                    .map(move |term| (term.topic.as_str(), (lesson, term)))
            })
        })
        .collect();
    // The printed lesson number and the independently verified body page are distinct.
    let mut proper_names = BTreeMap::from([
        ("А́зия", (5, 5, 98)),
        ("Вели́кая Кита́йская стена́", (4, 4, 71)),
        ("Герма́ния", (1, 1, 8)),
        ("Кремль", (3, 3, 58)),
        ("Междунаро́дный же́нский день", (4, 4, 67)),
        ("Ма́сленица", (4, 4, 68)),
        ("Но́вый год", (4, 4, 72)),
        ("Пра́здник Весны́", (4, 1, 67)),
        ("Пра́здник Луны́", (4, 4, 72)),
    ]);
    let mut related_forms = BTreeMap::from([
        ("безопа́сный", "безопа́сно"),
        ("беспла́тный", "беспла́тно"),
        ("ве́рный", "ве́рно"),
        ("вре́дный", "вре́дно"),
        ("вре́менный", "вре́менно"),
        ("глу́пый", "глу́по"),
        ("горя́чий", "горячо́"),
        ("жа́дный", "жа́дно"),
        ("ли́чный", "ли́чно"),
        ("обра́тный", "обра́тно"),
        ("о́стрый", "о́стро"),
        ("официа́нт", "официа́нтка"),
        ("ра́достный", "ра́достно"),
        ("серди́тый", "серди́то"),
        ("сла́дкий", "сла́дко"),
        ("удо́бный", "удо́бно"),
    ]);
    let mut by_page = BTreeMap::new();
    let mut placed = BTreeSet::new();
    let mut forms = 0;
    for entry in &section.appendix_vocabulary {
        let word = entry.word.as_str();
        let (lesson, printed_lesson, lesson_page) = if entry.proper {
            proper_names
                .remove(word)
                .with_context(|| format!("unknown senior Russian glossary proper name {word}"))?
        } else {
            let (lesson, term) = lesson_terms.remove(entry.topic.as_str()).with_context(|| {
                format!("unknown or duplicate senior Russian glossary term {word}")
            })?;
            ensure!(
                term.word == word,
                "mismatched senior Russian glossary term {word}"
            );
            let printed = if word == "догова́риваться/договори́ться" {
                2
            } else {
                lesson
            };
            (lesson, printed, term.printed_page)
        };
        ensure!(
            entry.lesson == lesson
                && entry.printed_lesson == Some(printed_lesson)
                && entry.lesson_printed_page == lesson_page
                && !entry.elective
                && !entry.thematic
                && entry.starred == matches!(word, "моро́женое" | "по́вар" | "позавчера́")
                && entry.related_form.as_ref().map(|form| form.form.as_str())
                    == related_forms.remove(word)
                && placed.insert((entry.topic.as_str(), entry.printed_page)),
            "invalid senior Russian glossary entry {word}"
        );
        *by_page.entry(entry.printed_page).or_insert(0) += 1;
        if let Some(form) = &entry.related_form {
            ensure!(
                placed.insert((form.topic.as_str(), entry.printed_page)),
                "duplicate senior Russian glossary form {}",
                form.form
            );
            forms += 1;
        }
    }
    ensure!(
        lesson_terms.is_empty()
            && proper_names.is_empty()
            && related_forms.is_empty()
            && section.thematic_vocabulary.is_empty()
            && section.numerals.is_empty()
            && by_page
                .into_iter()
                .eq([(109, 38), (110, 42), (111, 50), (112, 40), (113, 15)])
            && placed
                == section
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete senior Russian required volume 2 alphabetical glossary"
    );
    Ok(forms)
}

fn check_russian_senior_required2_numerals(section: &RussianTextbookSection) -> Result<()> {
    const PAGE: u16 = 117;
    check_russian_appendix_section(section, "基数词与序数词", "数词表", [PAGE, PAGE])?;
    let first_values = (0..=20).chain((30..=90).step_by(10));
    let expected = first_values
        .clone()
        .chain((100..=1000).step_by(100))
        .map(|value| ("基数词", value))
        .chain(first_values.map(|value| ("序数词", value)));
    let placed: BTreeSet<_> = section
        .numerals
        .iter()
        .map(|row| (row.topic.as_str(), row.printed_page))
        .collect();
    ensure!(
        section.appendix_vocabulary.is_empty()
            && section.thematic_vocabulary.is_empty()
            && section
                .numerals
                .iter()
                .map(|row| (row.kind.as_str(), row.value))
                .eq(expected)
            && section.numerals.iter().all(|row| {
                row.printed_page == PAGE
                    && match (row.kind.as_str(), row.value) {
                        ("基数词", 0) => row.forms == ["ноль", "нуль"],
                        ("基数词", 1) => row.forms == ["оди́н", "одна́", "одно́"],
                        ("基数词", 2) => row.forms == ["два", "две"],
                        _ => row.forms.len() == 1 && !row.forms[0].trim().is_empty(),
                    }
            })
            && placed.len() == section.numerals.len()
            && placed
                == section
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete senior Russian required volume 2 numerals"
    );
    Ok(())
}

pub fn check_russian_senior_required3(graph: &Catalog) -> Result<RussianSeniorRequired3Coverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_REQUIRED3_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: RUSSIAN_SENIOR_REQUIRED3_VOLUME,
            source: RUSSIAN_SENIOR_REQUIRED3_SOURCE,
            book_id: RUSSIAN_SENIOR_REQUIRED3_BOOK_ID,
            metadata_sha256: "9398eb2939f5adbb43f22a0c1e4882585ff3e984907ba60bc73b5065950170f4",
            image_stamp: "1787291659201",
            platform_page_count: 130,
        },
        118,
    )?;
    let (first, remaining) = book
        .sections
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian senior required volume 3 lesson sections")?;
    let (second, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian senior required volume 3 lesson 3 sections")?;
    let (third, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian senior required volume 3 lesson 4 sections")?;
    let (fourth, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian senior required volume 3 review sections")?;
    let (review, appendices) = remaining
        .split_at_checked(7)
        .context("missing Russian senior required volume 3 appendices")?;
    let [glossary, themes @ ..] = appendices else {
        anyhow::bail!("missing Russian senior required volume 3 alphabetical glossary");
    };
    let alphabetical_forms =
        check_russian_senior_required3_glossary([first, second, third, fourth, review], glossary)?;
    check_russian_senior_themes(
        themes,
        &[
            ("人与自我 · 职业", [115, 116], [10, 44], [51, 3, 0], 7),
            ("人与自我 · 旅行", [116, 117], [13, 23], [31, 4, 1], 7),
            ("人与自我 · 专有名词", [117, 117], [14, 0], [14, 0, 0], 0),
            ("人与社会 · 交通", [117, 118], [17, 28], [34, 10, 1], 8),
            (
                "人与自然 · 山川湖海、森林河流",
                [118, 118],
                [13, 0],
                [8, 5, 0],
                0,
            ),
        ],
        &[
            (117, "Ско́лько сто́ит така́я пое́здка?"),
            (118, "Маши́на стои́т в про́бках."),
        ],
    )?;
    let mut placements = BTreeSet::new();
    for section in appendices {
        let (_, listening) =
            check_russian_textbook_topics(graph, &book, section, 10, &mut placements)?;
        ensure!(
            listening == 0,
            "unexpected Russian senior volume 3 appendix audio"
        );
    }
    let first = check_russian_senior_required3_lesson1(graph, &book, first, &mut placements)?;
    let second = check_russian_senior_required3_lesson2(graph, &book, second, &mut placements)?;
    let third = check_russian_senior_required3_lesson3(graph, &book, third, &mut placements)?;
    let fourth = check_russian_senior_required3_lesson4(graph, &book, fourth, &mut placements)?;
    let review = check_russian_senior_required3_lesson5(graph, &book, review, &mut placements)?;
    check_russian_textbook_placements(graph, &book, RUSSIAN_SENIOR_REQUIRED3_SOURCE, placements)?;
    Ok(RussianSeniorRequired3Coverage {
        lessons: [first, second, third, fourth, review],
        appendix_placements: appendices.iter().map(|section| section.topics.len()).sum(),
        alphabetical_words: glossary.appendix_vocabulary.len(),
        alphabetical_forms,
        thematic_entries: themes
            .iter()
            .map(|section| section.thematic_vocabulary.len())
            .sum(),
    })
}

pub fn check_russian_senior_selective4(graph: &Catalog) -> Result<RussianSeniorSelectiveCoverage> {
    const SOURCE: &str = "ru-pep-senior-selective4";
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_SELECTIVE4_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: "选择性必修第四册",
            source: SOURCE,
            book_id: "843d88cb-5137-4498-b9d9-b3bb3e8a1b07",
            metadata_sha256: "8789439cb978c0e25d2f33dbe06270845211f1ceda092e10f4bc2e21276489cf",
            image_stamp: "1756191736988",
            platform_page_count: 110,
        },
        99,
    )?;
    let (first, remaining) = book
        .sections
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume four lessons")?;
    let (second, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume four second lesson")?;
    let (third, remainder) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume four third lesson")?;
    let (review, appendices) = remainder
        .split_at_checked(6)
        .context("missing Russian selective volume four self-check")?;
    let mut placements = BTreeSet::new();
    let lessons = [
        check_russian_senior_selective4_lesson1(graph, &book, first, &mut placements)?,
        check_russian_senior_selective4_lesson2(graph, &book, second, &mut placements)?,
        check_russian_senior_selective4_lesson3(graph, &book, third, &mut placements)?,
        check_russian_selective4_review(graph, &book, review, &mut placements)?,
    ];
    let (alphabetical_words, alphabetical_forms, thematic_entries) =
        check_russian_selective4_appendices(
            graph,
            &book,
            [first, second, third, review],
            appendices,
            &mut placements,
        )?;
    check_russian_textbook_placements(graph, &book, SOURCE, placements)?;
    Ok(RussianSeniorSelectiveCoverage {
        lessons,
        appendix_placements: appendices.iter().map(|s| s.topics.len()).sum(),
        alphabetical_words,
        alphabetical_forms,
        thematic_entries,
    })
}

fn check_russian_selective4_review<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    let exercises = check_russian_senior_review_layout(
        graph,
        book,
        sections,
        placements,
        RussianSeniorReviewLayout {
            grade: 12,
            unit: "第 4 课 · 自测",
            sections: [
                ("自测阶梯", [70, 70], 0),
                ("语法与对话", [71, 73], 0),
                ("第一单元", [74, 77], 18),
                ("第二单元", [78, 83], 17),
                ("第三单元", [84, 90], 0),
                ("课内词表", [91, 92], 0),
            ],
            activities: [
                (
                    "语法与对话",
                    &[
                        (71, &[(71, 20), (72, 20), (73, 12)], Some(52)),
                        (73, &[(73, 7)], Some(7)),
                    ],
                ),
                (
                    "第一单元",
                    &[
                        (74, &[(74, 14)], Some(14)),
                        (74, &[(74, 1), (75, 1)], None),
                        (75, &[(75, 2), (76, 1)], None),
                        (76, &[(76, 2)], None),
                        (76, &[(76, 2)], None),
                        (76, &[(77, 2)], None),
                        (77, &[], None),
                    ],
                ),
                (
                    "第二单元",
                    &[
                        (78, &[(79, 3)], None),
                        (79, &[(79, 1), (80, 12)], Some(13)),
                        (80, &[(80, 3)], Some(3)),
                        (80, &[], None),
                        (81, &[(81, 7)], Some(7)),
                        (81, &[], None),
                        (81, &[(81, 3)], Some(3)),
                        (81, &[(81, 3), (82, 2)], Some(5)),
                        (82, &[], None),
                        (82, &[(82, 2)], None),
                        (83, &[(83, 4)], None),
                    ],
                ),
                (
                    "第三单元",
                    &[
                        (84, &[(84, 14)], Some(14)),
                        (84, &[], None),
                        (84, &[(84, 4)], None),
                        (85, &[(85, 6)], Some(9)),
                        (85, &[(86, 4)], None),
                        (86, &[(86, 4)], Some(8)),
                        (86, &[(87, 1), (88, 1)], None),
                        (88, &[(89, 1), (90, 1)], None),
                        (90, &[(90, 5)], None),
                    ],
                ),
            ],
        },
    )?;
    let grammar = &sections[1].review_groups[0];
    ensure!(
        grammar.exercises.iter().all(|exercise| exercise
            .subitems
            .iter()
            .enumerate()
            .all(|(i, part)| part.printed_label.as_deref() == Some((i + 1).to_string().as_str()))),
        "invalid Russian selective volume four printed self-check numbering"
    );
    let first_unit = &sections[2];
    let groups = &first_unit.review_groups[0].exercises;
    for (group, task, page, count) in [
        (1, 0, 74, 4),
        (1, 1, 75, 2),
        (2, 0, 75, 2),
        (2, 1, 75, 10),
        (2, 2, 76, 6),
        (5, 0, 77, 4),
        (5, 1, 77, 4),
    ] {
        let exercise = &groups[group];
        ensure!(
            russian_exercise_parts_match(
                &exercise.subitems[task].subitems,
                &[(page, count)],
                &exercise.topics,
                first_unit
            ),
            "invalid Russian selective volume four first unit task {}.{}",
            group + 1,
            task + 1
        );
    }
    let word_families = &groups[1].subitems[1].subitems;
    for (family, size) in word_families.iter().zip([3, 4]) {
        ensure!(
            russian_exercise_parts_match(
                &family.subitems,
                &[(75, size)],
                &groups[1].topics,
                first_unit
            ) && family.subitems.iter().enumerate().all(
                |(i, part)| part.printed_label.as_deref() == Some((i + 1).to_string().as_str())
            ),
            "invalid Russian upbringing or respect word-family subgroup"
        );
    }
    for (section, exercise, task, pages) in [
        (3, 0, 0, &[(79_u16, 6_usize)][..]),
        (3, 0, 1, &[(79, 3)]),
        (3, 10, 1, &[(83, 11)]),
        (3, 10, 2, &[(83, 5)]),
        (3, 10, 3, &[(83, 3)]),
        (4, 3, 0, &[(85, 2)]),
        (4, 3, 1, &[(85, 1)]),
        (4, 3, 2, &[(85, 2)]),
        (4, 3, 3, &[(85, 2)]),
        (4, 3, 4, &[(85, 1)]),
        (4, 3, 5, &[(85, 1)]),
        (4, 6, 0, &[(87, 7), (88, 2)]),
        (4, 7, 0, &[(89, 4), (90, 2)]),
        (4, 7, 1, &[(90, 6)]),
    ] {
        let review = &sections[section];
        let group = &review.review_groups[0].exercises[exercise];
        ensure!(
            russian_exercise_parts_match(
                &group.subitems[task].subitems,
                pages,
                &group.topics,
                review
            ),
            "invalid nested Russian review activity {}.{} in {}",
            exercise + 1,
            task + 1,
            review.chapter
        );
    }
    check_russian_selective1_observations(
        &sections[2..5],
        [
            &[74, 76, 76, 77],
            &[79, 80, 81, 82, 82, 83],
            &[84, 84, 86, 87, 88, 90, 90],
        ],
    )?;
    let words = &sections[5];
    check_russian_selective4_wordlist(
        graph,
        words,
        [
            (
                91,
                &[
                    "ава́рия",
                    "авиа́ция",
                    "алле́я",
                    "биогра́фия",
                    "бра́ться/взя́ться",
                    "дирижёр",
                    "доходи́ть/дойти́",
                    "есте́ственный",
                    "запи́сывать/записа́ть",
                    "запи́сываться/записа́ться",
                    "кафе́",
                    "к сожале́нию",
                    "ме́неджер",
                    "ми́лый",
                    "направля́ть/напра́вить",
                    "нача́льник",
                    "неве́ста",
                    "неме́цкий",
                    "нигде́",
                    "ого́нь",
                    "проезжа́ть/прое́хать",
                    "проспе́кт",
                    "разбива́ть/разби́ть",
                    "среда́",
                    "сюрпри́з",
                    "таре́лка",
                    "у́ровень",
                    "хор",
                    "хоть",
                    "япо́нский",
                ],
            ),
            (
                92,
                &[
                    "благодаря́",
                    "взаимопонима́ние",
                    "знамени́тый",
                    "по́двиг",
                    "связь",
                ],
            ),
        ],
        &[
            "благодаря́",
            "взаимопонима́ние",
            "знамени́тый",
            "по́двиг",
            "связь",
        ],
        &[("ми́лый", "ми́ло")],
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening: sections
            .iter()
            .flat_map(|s| &s.topics)
            .filter(|entry| graph.topics[&entry.id].unit == "听辨")
            .count(),
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|w| w.elective)
            .count(),
    })
}

fn check_russian_senior_selective4_lesson1<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Де́ти и роди́тели",
        "第 1 课 · 孩子与父母",
        [[1, 1], [2, 2], [2, 11], [11, 19], [19, 22], [23, 24]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing children and parents lesson in Russian selective volume four");
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[1, 1]),
            (prep, 0, &[]),
            (class, 6, &[3, 3]),
            (read, 2, &[11, 11, 12, 12, 13]),
            (opt, 3, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[], None), (2, &[(2, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (2, &[], None),
                (3, &[(3, 5)], Some(6)),
                (4, &[(4, 3)], None),
                (5, &[(5, 2)], None),
                (5, &[], None),
                (6, &[], None),
                (6, &[(6, 4)], None),
                (7, &[(7, 4)], None),
                (8, &[(8, 7)], None),
                (8, &[(8, 1), (9, 2)], None),
                (9, &[(9, 1), (10, 2)], Some(3)),
                (10, &[(10, 3)], None),
                (10, &[], None),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (11, &[(11, 4)], Some(4)),
                (12, &[], None),
                (12, &[(12, 5)], Some(5)),
                (13, &[(13, 3)], Some(4)),
                (13, &[(13, 4)], Some(4)),
                (13, &[], None),
                (16, &[(16, 1), (17, 3), (18, 2)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (19, &[(19, 8)], Some(9)),
                (19, &[(19, 5), (20, 4)], Some(9)),
                (20, &[(20, 10)], Some(10)),
                (20, &[(20, 5)], Some(5)),
                (21, &[(21, 3)], Some(3)),
                (21, &[(21, 4)], None),
                (22, &[], None),
            ],
        ),
    ])?;
    check_russian_selective1_observations(
        sections,
        [&[], &[2], &[4, 5, 6, 10, 11], &[12, 18], &[21, 22], &[]],
    )?;
    check_russian_selective4_wordlist(
        graph,
        words,
        [
            (
                23,
                &[
                    "акаде́мик",
                    "борода́",
                    "бу́дто",
                    "возража́ть/возрази́ть",
                    "воспомина́ние",
                    "всё-таки",
                    "выключа́ть/вы́ключить",
                    "выража́ть/вы́разить",
                    "господи́н",
                    "дружи́ть",
                    "душа́",
                    "же",
                    "коллекти́в",
                    "корми́ть",
                    "крестья́нин",
                    "кто́-то",
                    "меня́ть/поменя́ть",
                    "мо́да",
                    "мо́дный",
                    "мысль",
                    "обеща́ть/пообеща́ть",
                    "обма́нывать/обману́ть",
                    "ока́нчивать/око́нчить",
                    "остально́й",
                    "отноше́ние",
                    "о́чередь",
                    "парикма́хер",
                    "посту́пок",
                    "посу́да",
                    "прие́зд",
                    "рове́сник",
                    "ситуа́ция",
                    "собы́тие",
                ],
            ),
            (
                24,
                &[
                    "сообща́ть/сообщи́ть",
                    "статья́",
                    "то есть",
                    "тре́бовать/потре́бовать",
                    "труд",
                    "тру́дность",
                    "угоща́ть/угости́ть",
                    "фо́рма",
                    "что́-нибудь",
                ],
            ),
        ],
        &[],
        &[("господи́н", "госпожа́"), ("мо́дный", "мо́дно")],
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|t| t.elective)
            .count(),
    })
}

fn check_russian_senior_selective4_lesson2<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · Учителя́ и ученики́",
        "第 2 课 · 教师与学生",
        [[25, 25], [26, 26], [26, 33], [33, 39], [40, 42], [43, 44]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing teachers and students lesson in Russian selective volume four");
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[25, 25]),
            (prep, 0, &[]),
            (class, 4, &[27, 28, 32]),
            (read, 1, &[33, 34, 35]),
            (opt, 5, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(26, &[], None), (26, &[(26, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (26, &[], None),
                (27, &[(27, 1), (28, 2)], None),
                (28, &[], None),
                (29, &[(30, 4)], Some(4)),
                (30, &[], None),
                (30, &[], None),
                (31, &[], None),
                (31, &[(31, 2)], Some(2)),
                (32, &[(32, 4)], None),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (34, &[], None),
                (34, &[(34, 5)], Some(5)),
                (34, &[(34, 2)], Some(2)),
                (35, &[(35, 5)], Some(5)),
                (35, &[], None),
                (37, &[(37, 1), (38, 5), (39, 1)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (40, &[(40, 6)], Some(6)),
                (40, &[(40, 6)], Some(6)),
                (40, &[], Some(16)),
                (41, &[(41, 5)], Some(5)),
                (41, &[], None),
                (42, &[(42, 2)], None),
            ],
        ),
    ])?;
    for (section, exercise, index, pages) in [
        (class, &class.classroom_exercises[1], 0, &[(28, 2)][..]),
        (class, &class.classroom_exercises[1], 1, &[(28, 4)]),
        (read, &read.reading_exercises[5], 0, &[(37, 5), (38, 2)]),
        (read, &read.reading_exercises[5], 1, &[(38, 5)]),
        (read, &read.reading_exercises[5], 2, &[(38, 4)]),
        (read, &read.reading_exercises[5], 3, &[(38, 2)]),
        (opt, &opt.after_class[5], 0, &[(42, 6)]),
    ] {
        ensure!(
            russian_exercise_parts_match(
                &exercise.subitems[index].subitems,
                pages,
                &exercise.topics,
                section
            ),
            "invalid nested exercise on page {}",
            exercise.printed_page
        );
    }
    check_russian_selective1_observations(
        sections,
        [&[], &[26], &[28, 29, 30, 31, 33], &[38, 39], &[42], &[]],
    )?;
    check_russian_selective4_wordlist(
        graph,
        words,
        [
            (
                43,
                &[
                    "буфе́т",
                    "бы́вший",
                    "ве́жливый",
                    "ведь",
                    "ве́рхний",
                    "ви́дно",
                    "вме́сто",
                    "впечатле́ние",
                    "го́рдый",
                    "до́брый",
                    "дока́зывать/доказа́ть",
                    "иде́я",
                    "како́й-то",
                    "ка́чество",
                    "лени́вый",
                    "мно́гий",
                    "мя́гкий",
                    "наде́жда",
                    "напро́тив",
                    "недалеко́",
                    "обижа́ть/оби́деть",
                    "обижа́ться/оби́деться",
                    "оконча́ние",
                    "опера́ция",
                    "о́пыт",
                    "перестава́ть/переста́ть",
                    "поговори́ть",
                    "по́лка",
                    "послу́шный",
                    "проща́ть/прости́ть",
                    "реши́тельный",
                    "симпати́чный",
                    "сле́ва",
                ],
            ),
            (
                44,
                &[
                    "слу́чай",
                    "содержа́ние",
                    "спра́ва",
                    "тала́нтливый",
                    "трусли́вый",
                    "уве́ренный",
                    "фо́то",
                    "Вам повезло́.",
                    "производи́ть/произвести́ глубо́кое впечатле́ние на кого́",
                    "несправедли́во",
                ],
            ),
        ],
        &[
            "Вам повезло́.",
            "производи́ть/произвести́ глубо́кое впечатле́ние на кого́",
            "несправедли́во",
        ],
        &[
            ("ве́жливый", "ве́жливо"),
            ("го́рдый", "го́рдо"),
            ("лени́вый", "лени́во"),
            ("мя́гкий", "мя́гко"),
            ("реши́тельный", "реши́тельно"),
            ("трусли́вый", "трусли́во"),
            ("уве́ренный", "уве́ренно"),
        ],
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|w| w.elective)
            .count(),
    })
}

fn check_russian_senior_selective4_lesson3<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Отноше́ния ме́жду людьми́",
        "第 3 课 · 人与人之间的关系",
        [[45, 45], [46, 46], [46, 53], [53, 62], [63, 67], [68, 69]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing relationships lesson in Russian selective volume four");
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[45, 45]),
            (prep, 0, &[]),
            (class, 6, &[47, 48]),
            (
                read,
                1,
                &[53, 53, 53, 54, 55, 55, 55, 56, 56, 56, 56, 56, 56],
            ),
            (opt, 3, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(46, &[], None), (46, &[(46, 5)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (46, &[], None),
                (47, &[(47, 2)], None),
                (48, &[(48, 4)], None),
                (49, &[(49, 3)], None),
                (50, &[(50, 4)], None),
                (51, &[(51, 3)], Some(4)),
                (52, &[], None),
                (52, &[(52, 6)], Some(6)),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (54, &[(54, 7)], Some(7)),
                (54, &[(54, 4), (55, 1)], Some(5)),
                (55, &[(55, 8)], Some(8)),
                (56, &[(56, 7)], Some(8)),
                (57, &[], None),
                (60, &[(60, 2), (61, 4)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (63, &[(63, 7)], Some(7)),
                (63, &[(63, 11)], Some(11)),
                (63, &[(63, 3)], Some(3)),
                (64, &[(64, 5)], Some(5)),
                (64, &[], Some(10)),
                (66, &[], None),
                (67, &[], None),
            ],
        ),
    ])?;
    for (section, exercise, index, page, count) in [
        (class, &class.classroom_exercises[3], 0, 49, 2),
        (read, &read.reading_exercises[3], 5, 56, 2),
        (read, &read.reading_exercises[5], 0, 60, 5),
        (read, &read.reading_exercises[5], 1, 60, 8),
        (read, &read.reading_exercises[5], 2, 61, 8),
        (read, &read.reading_exercises[5], 3, 61, 4),
        (read, &read.reading_exercises[5], 4, 61, 3),
    ] {
        ensure!(
            russian_exercise_parts_match(
                &exercise.subitems[index].subitems,
                &[(page, count)],
                &exercise.topics,
                section
            ),
            "invalid relationships exercise on page {page}"
        );
    }
    check_russian_selective1_observations(
        sections,
        [&[], &[46], &[47, 49, 50, 52, 53], &[61, 62], &[64, 67], &[]],
    )?;
    check_russian_selective4_wordlist(
        graph,
        words,
        [
            (
                68,
                &[
                    "алло́",
                    "аудито́рия",
                    "бана́н",
                    "ба́ня",
                    "ба́сня",
                    "борьба́",
                    "вверх",
                    "веду́щий",
                    "взгляд",
                    "выпускни́к",
                    "где́-нибудь",
                    "гроза́",
                    "клубни́ка",
                    "когда́-нибудь",
                    "кто́-нибудь",
                    "ми́мо",
                    "моде́ль",
                    "наводне́ние",
                    "наро́чно",
                    "неожи́данный",
                    "но́вость",
                    "осторо́жный",
                    "отве́т",
                    "переда́ча",
                    "пи́сьменный",
                    "почто́вый",
                    "прилета́ть/прилете́ть",
                    "руководи́тель",
                    "салфе́тка",
                    "свет",
                    "случа́йный",
                    "сомнева́ться",
                    "сро́чный",
                    "стуча́ть",
                    "термина́л",
                    "успока́иваться/успоко́иться",
                ],
            ),
            (
                69,
                &[
                    "ча́йник",
                    "чере́шня",
                    "что́-то",
                    "чу́до",
                    "юри́ст",
                    "а́лгебра",
                    "волнова́ть",
                ],
            ),
        ],
        &["а́лгебра", "волнова́ть"],
        &[
            ("неожи́данный", "неожи́данно"),
            ("осторо́жный", "осторо́жно"),
            ("случа́йный", "случа́йно"),
            ("сро́чный", "сро́чно"),
        ],
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective4_wordlist(
    graph: &Catalog,
    section: &RussianTextbookSection,
    pages: [(u16, &[&str]); 2],
    elective: &[&str],
    companions: &[(&str, &str)],
) -> Result<()> {
    let expected = pages
        .into_iter()
        .flat_map(|(page, words)| words.iter().map(move |&word| (page, word)));
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|t| (t.printed_page, t.word.as_str()))
            .eq(expected),
        "invalid vocabulary order or pages in {}",
        section.chapter
    );
    for term in terms {
        let matches_entry = |id: Option<&str>, alias: &str| {
            section.topics.iter().any(|entry| {
                entry.printed_page == term.printed_page
                    && id.is_none_or(|key| entry.id == key)
                    && graph
                        .topics
                        .get(&entry.id)
                        .is_some_and(|t| t.aliases.iter().any(|a| a == alias))
            })
        };
        let companion = companions
            .iter()
            .find(|&&(head, _)| head == term.word)
            .map(|&(_, form)| form);
        ensure!(
            term.elective == elective.contains(&term.word.as_str())
                && term.related_form.as_deref() == companion
                && matches_entry(Some(&term.topic), &term.word)
                && companion.is_none_or(|form| matches_entry(None, form)),
            "invalid vocabulary entry {} in {}",
            term.word,
            section.chapter
        );
    }
    Ok(())
}

pub fn check_russian_senior_selective3(graph: &Catalog) -> Result<RussianSeniorSelectiveCoverage> {
    const SOURCE: &str = "ru-pep-senior-selective3";
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_SELECTIVE3_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: "选择性必修第三册",
            source: SOURCE,
            book_id: "3f36bcf6-c849-4b36-83c3-c2c538a78e80",
            metadata_sha256: "097098340d19254cff1a74fcf76154d6af92ba7d36f681248106a8e9f5086242",
            image_stamp: "1756191736180",
            platform_page_count: 114,
        },
        105,
    )?;
    let (regular, remainder) = book
        .sections
        .split_at_checked(3 * RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume three lessons")?;
    let mut regular = regular.chunks_exact(RUSSIAN_SENIOR_SECTION_LABELS.len());
    let first = regular
        .next()
        .context("missing Russian selective volume three lesson one")?;
    let second = regular
        .next()
        .context("missing Russian selective volume three lesson two")?;
    let third = regular
        .next()
        .context("missing Russian selective volume three lesson three")?;
    let (review, appendices) = remainder
        .split_at_checked(7)
        .context("missing Russian selective volume three review")?;
    let mut placements = BTreeSet::new();
    let lessons = [
        check_russian_senior_selective3_lesson1(graph, &book, first, &mut placements)?,
        check_russian_senior_selective3_lesson2(graph, &book, second, &mut placements)?,
        check_russian_senior_selective3_lesson3(graph, &book, third, &mut placements)?,
        check_russian_selective3_review(graph, &book, review, &mut placements)?,
    ];
    let (alphabetical_words, alphabetical_forms, thematic_entries) =
        check_russian_selective3_appendices(
            graph,
            &book,
            [first, second, third, review],
            appendices,
            &mut placements,
        )?;
    check_russian_textbook_placements(graph, &book, SOURCE, placements)?;
    Ok(RussianSeniorSelectiveCoverage {
        lessons,
        appendix_placements: appendices.iter().map(|s| s.topics.len()).sum(),
        alphabetical_words,
        alphabetical_forms,
        thematic_entries,
    })
}

fn check_russian_senior_selective3_lesson1<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Росси́я",
        "第 1 课 · 俄罗斯",
        [[1, 1], [2, 3], [3, 15], [15, 19], [19, 23], [23, 24]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing Russia lesson in Russian selective volume three");
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[1, 1]),
            (prep, 0, &[]),
            (class, 13, &[4, 4, 4, 4, 4, 12, 12, 12]),
            (read, 6, &[17]),
            (opt, 6, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[(2, 2)], Some(8)), (2, &[(2, 3), (3, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (3, &[], None),
                (4, &[(4, 6)], Some(7)),
                (4, &[(4, 2), (5, 3)], Some(6)),
                (5, &[(5, 2)], None),
                (6, &[(6, 10)], None),
                (7, &[], None),
                (8, &[(8, 3)], Some(3)),
                (8, &[(8, 8)], None),
                (9, &[(9, 4)], None),
                (10, &[(10, 6)], None),
                (10, &[(10, 5)], None),
                (12, &[(12, 3)], None),
                (12, &[(13, 2)], Some(11)),
                (14, &[], None),
                (14, &[(14, 6)], None),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (15, &[(15, 4)], None),
                (17, &[(17, 3), (18, 2)], None),
                (18, &[(19, 4)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (19, &[(19, 6)], None),
                (20, &[(20, 2)], Some(19)),
                (20, &[(20, 3), (21, 3)], None),
                (21, &[], None),
                (21, &[], None),
                (21, &[(21, 1), (22, 1)], None),
                (23, &[(23, 7)], None),
                (23, &[(23, 5)], None),
            ],
        ),
    ])?;
    check_russian_selective1_observations(sections, [&[], &[], &[13, 14], &[18], &[23], &[]])?;
    let headwords = [
        "А́зия",
        "бизнесме́н",
        "буты́лка",
        "ве́чный",
        "вообще́",
        "вся́кий",
        "вход",
        "гостеприи́мный",
        "драко́н",
        "Евро́па",
        "европе́йский",
        "земля́",
        "иску́сственный",
        "кроссо́вки",
        "культу́ра",
        "культу́рный",
        "москви́ч",
        "нож",
        "но́жницы",
        "обы́чай",
        "переу́лок",
        "пусто́й",
        "секре́т",
        "секу́нда",
        "си́мвол",
        "сове́тский",
        "сою́з",
        "спаса́ть/спасти́",
        "террито́рия",
        "торопи́ться/поторопи́ться",
        "тост",
        "тума́н",
        "улы́бка",
        "ую́тный",
        "хорово́д",
        "ча́йная",
        "чужо́й",
        "шкаф",
        "эскала́тор",
        "ю́мор",
        "архитекту́ра",
        "бамбу́к",
    ];
    let terms = &words.lesson_vocabulary;
    ensure!(
        terms.iter().map(|term| term.word.as_str()).eq(headwords)
            && terms.iter().enumerate().all(|(i, term)| {
                term.printed_page == if i < 8 { 23 } else { 24 }
                    && term.elective == (i >= 40)
                    && term.related_form.as_deref()
                        == match term.word.as_str() {
                            "ве́чный" => Some("ве́чно"),
                            "иску́сственный" => Some("иску́сственно"),
                            "ую́тный" => Some("ую́тно"),
                            _ => None,
                        }
                    && words
                        .topics
                        .iter()
                        .any(|t| t.id == term.topic && t.printed_page == term.printed_page)
                    && graph
                        .topics
                        .get(&term.topic)
                        .is_some_and(|t| t.aliases.contains(&term.word))
            }),
        "invalid Russia lesson vocabulary"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: terms.len(),
        elective_words: terms.iter().filter(|t| t.elective).count(),
    })
}

fn check_russian_senior_selective3_lesson2<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · На́ша Ро́дина — Кита́й",
        "第 2 课 · 我们的祖国——中国",
        [[25, 25], [26, 27], [27, 40], [40, 44], [45, 50], [51, 52]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing China lesson in Russian selective volume three")
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[25, 25, 25, 25, 25]),
            (prep, 0, &[]),
            (class, 9, &[28, 28, 28, 30, 30, 34]),
            (read, 3, &[41]),
            (opt, 7, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(26, &[(26, 2)], Some(9)), (27, &[(27, 7)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (27, &[], None),
                (28, &[(29, 5)], None),
                (29, &[(29, 6)], None),
                (29, &[], None),
                (30, &[(30, 8)], Some(8)),
                (31, &[], Some(21)),
                (32, &[(32, 9)], Some(9)),
                (33, &[], None),
                (34, &[(34, 10)], Some(20)),
                (35, &[], Some(7)),
                (37, &[(37, 3)], None),
                (37, &[], None),
                (39, &[], Some(6)),
                (39, &[], None),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (40, &[(40, 4)], None),
                (41, &[], None),
                (43, &[(43, 6), (44, 2)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (45, &[(45, 26), (46, 2)], Some(28)),
                (46, &[], None),
                (46, &[(46, 1), (47, 6)], Some(7)),
                (47, &[], None),
                (48, &[], None),
                (48, &[], None),
                (49, &[], None),
                (50, &[], None),
                (50, &[], None),
            ],
        ),
    ])?;
    check_russian_selective1_observations(
        sections,
        [&[], &[], &[32, 35, 37], &[43], &[50, 50], &[]],
    )?;
    let headwords = [
        "акти́вный",
        "во́время",
        "враг",
        "газ",
        "гото́вый",
        "густо́й",
        "добива́ться/доби́ться",
        "живопи́сный",
        "забо́та",
        "забо́титься/позабо́титься",
        "иеро́глиф",
        "иннова́ция",
        "иностра́нец",
        "исполня́ться/испо́лниться",
        "ита́к",
        "кло́ун",
        "ма́лый",
        "мужско́й",
        "навсегда́",
        "национа́льность",
        "ну",
        "огро́мный",
        "одина́ковый",
        "официа́льный",
        "план",
        "пусты́ня",
        "респу́блика",
        "ро́дственник",
        "серебро́",
        "сла́ва",
        "служи́ть",
        "торже́ственный",
        "уважа́емый",
        "филосо́фия",
        "фона́рь",
        "церемо́ния",
        "цирк",
        "чуде́сный",
        "эконо́мика",
        "экономи́ческий",
        "коли́чество населе́ния",
        "непа́рное коли́чество",
    ];
    let terms = &words.lesson_vocabulary;
    ensure!(
        terms.iter().map(|t| t.word.as_str()).eq(headwords)
            && terms.iter().enumerate().all(|(i, t)| {
                t.printed_page == if i < 37 { 51 } else { 52 }
                    && t.elective == (i >= 40)
                    && t.related_form.as_deref()
                        == match t.word.as_str() {
                            "акти́вный" => Some("акти́вно"),
                            "густо́й" => Some("гу́сто"),
                            "огро́мный" => Some("огро́мно"),
                            "одина́ковый" => Some("одина́ково"),
                            "торже́ственный" => Some("торже́ственно"),
                            "чуде́сный" => Some("чуде́сно"),
                            _ => None,
                        }
                    && words
                        .topics
                        .iter()
                        .any(|row| row.id == t.topic && row.printed_page == t.printed_page)
                    && graph
                        .topics
                        .get(&t.topic)
                        .is_some_and(|topic| topic.aliases.contains(&t.word))
            }),
        "invalid China lesson vocabulary"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: terms.len(),
        elective_words: terms.iter().filter(|term| term.elective).count(),
    })
}

fn check_russian_senior_selective3_lesson3<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Путеше́ствие в ко́смос",
        "第 3 课 · 太空旅行",
        [[53, 53], [54, 54], [55, 62], [62, 67], [67, 72], [72, 73]],
    )?;
    let [intro, prep, class, read, opt, words] = sections else {
        anyhow::bail!("missing space travel lesson in Russian selective volume three")
    };
    let listening = check_russian_senior_topics(
        graph,
        book,
        12,
        [
            (intro, 0, &[53, 53]),
            (prep, 0, &[]),
            (class, 8, &[56, 56, 56, 56]),
            (read, 3, &[62, 63, 63, 63, 63, 63, 63]),
            (opt, 3, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(54, &[], Some(8)), (54, &[(54, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (55, &[], None),
                (57, &[(57, 3)], None),
                (57, &[], None),
                (57, &[(59, 8)], None),
                (59, &[(59, 6)], None),
                (59, &[], None),
                (60, &[], None),
                (61, &[], Some(5)),
                (61, &[], None),
            ],
        ),
        (
            read,
            &read.reading_exercises,
            &[
                (63, &[(63, 4)], None),
                (63, &[(63, 6)], Some(12)),
                (64, &[(64, 7)], Some(7)),
                (66, &[(66, 5), (67, 1)], None),
            ],
        ),
        (
            opt,
            &opt.after_class,
            &[
                (67, &[(67, 5)], Some(5)),
                (68, &[(68, 6)], Some(7)),
                (68, &[(68, 6)], Some(12)),
                (69, &[(69, 9)], Some(9)),
                (69, &[], Some(16)),
                (69, &[], Some(16)),
                (70, &[(70, 2)], None),
                (70, &[], None),
                (71, &[(71, 6)], Some(6)),
                (72, &[], None),
            ],
        ),
    ])?;
    check_russian_selective1_observations(
        sections,
        [&[], &[], &[59, 61, 62], &[66], &[70, 72], &[]],
    )?;
    let headwords = [
        "аплодисме́нты",
        "а́рмия",
        "бо́дрый",
        "бы",
        "вступа́ть/вступи́ть",
        "гра́мотный",
        "делега́ция",
        "дикта́нт",
        "за́пах",
        "зараба́тывать/зарабо́тать",
        "зва́ние",
        "ки́слый",
        "ко́смос",
        "косми́ческий",
        "костёр",
        "му́жественный",
        "мультиме́диа",
        "овладева́ть/овладе́ть",
        "организа́ция",
        "отве́тственный",
        "откры́тый",
        "переезжа́ть/перее́хать",
        "плане́та",
        "подпи́сывать/подписа́ть",
        "полёт",
        "порт",
        "рабо́тник",
        "скоростно́й",
        "ско́рость",
        "спа́льня",
        "спу́тник",
        "среди́",
        "стипе́ндия",
        "стреми́ться",
        "строи́тель",
        "су́тки",
        "твёрдый",
        "упо́рный",
        "успе́шный",
        "уча́стник",
        "факт",
        "фонта́н",
        "иску́сственный спу́тник",
        "ли́чная гигие́на",
        "в числе́",
        "Хоро́шее нача́ло — полови́на успе́ха.",
    ];
    let terms = &words.lesson_vocabulary;
    ensure!(
        terms.iter().map(|t| t.word.as_str()).eq(headwords)
            && terms.iter().enumerate().all(|(i, t)| {
                t.printed_page == if i < 21 { 72 } else { 73 }
                    && t.elective == (i >= 42)
                    && t.related_form.as_deref()
                        == match t.word.as_str() {
                            "бо́дрый" => Some("бо́дро"),
                            "ки́слый" => Some("ки́сло"),
                            "му́жественный" => Some("му́жественно"),
                            "твёрдый" => Some("твёрдо"),
                            "упо́рный" => Some("упо́рно"),
                            "успе́шный" => Some("успе́шно"),
                            _ => None,
                        }
                    && words
                        .topics
                        .iter()
                        .any(|row| row.id == t.topic && row.printed_page == t.printed_page)
                    && graph
                        .topics
                        .get(&t.topic)
                        .is_some_and(|topic| topic.aliases.contains(&t.word))
            }),
        "invalid space travel lesson vocabulary"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|s| s.topics.len()).sum(),
        listening,
        exercises,
        words: terms.len(),
        elective_words: terms.iter().filter(|t| t.elective).count(),
    })
}

fn check_russian_selective3_review<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    let exercises = check_russian_senior_review_layout(
        graph,
        book,
        sections,
        placements,
        RussianSeniorReviewLayout {
            grade: 12,
            unit: "第 4 课 · 自测",
            sections: [
                ("自测阶梯", [74, 74], 0),
                ("语法与词汇", [75, 84], 0),
                ("听力", [84, 85], 16),
                ("口语", [85, 86], 0),
                ("阅读", [86, 93], 0),
                ("写作", [93, 97], 0),
                ("课内词表", [97, 98], 0),
            ],
            activities: [
                (
                    "语法与词汇",
                    &[
                        (75, &[(75, 23), (76, 24), (77, 23), (78, 10)], Some(81)),
                        (78, &[(78, 9)], Some(9)),
                        (79, &[(79, 2), (81, 1), (82, 1)], None),
                        (83, &[(83, 20)], Some(20)),
                        (83, &[(83, 1), (84, 3)], Some(4)),
                    ],
                ),
                (
                    "听力",
                    &[
                        (84, &[(84, 6)], Some(6)),
                        (84, &[(84, 2)], Some(2)),
                        (85, &[(85, 8)], Some(8)),
                    ],
                ),
                (
                    "口语",
                    &[
                        (85, &[(85, 3)], None),
                        (85, &[(86, 2)], None),
                        (86, &[(86, 5)], None),
                    ],
                ),
                (
                    "阅读",
                    &[
                        (86, &[(87, 6)], Some(6)),
                        (88, &[(88, 3), (89, 1)], Some(4)),
                        (89, &[(89, 2), (90, 2)], None),
                        (90, &[], None),
                        (91, &[], None),
                        (91, &[], None),
                        (92, &[(92, 3)], None),
                        (92, &[(92, 2)], None),
                        (93, &[(93, 10)], Some(10)),
                        (93, &[(93, 2)], Some(2)),
                    ],
                ),
                (
                    "写作",
                    &[
                        (93, &[(93, 4)], Some(4)),
                        (94, &[(94, 6)], Some(6)),
                        (95, &[(95, 4)], Some(4)),
                        (95, &[(95, 8)], Some(8)),
                        (96, &[(96, 4)], Some(4)),
                        (96, &[(96, 3)], None),
                        (96, &[], None),
                        (96, &[(96, 3)], Some(5)),
                        (97, &[], None),
                    ],
                ),
            ],
        },
    )?;
    let grammar = &sections[1];
    let exercises_g = &grammar.review_groups[0].exercises;
    let last = &exercises_g[0].subitems[79];
    ensure!(
        last.response_slots == Some(2)
            && russian_exercise_parts_match(
                &last.subitems,
                &[(78, 2)],
                &exercises_g[0].topics,
                grammar
            )
            && exercises_g[0]
                .subitems
                .iter()
                .enumerate()
                .all(
                    |(i, part)| part.printed_label.as_deref() == Some((i + 1).to_string().as_str())
                ),
        "invalid Russian selective volume three numbered grammar slots"
    );
    for (part, (pages, slots)) in exercises_g[2].subitems.iter().zip([
        (&[(79, 2)][..], None),
        (&[(79, 2), (80, 3), (81, 1)][..], Some(24)),
        (&[(81, 4), (82, 4)][..], Some(8)),
        (&[(82, 2)][..], Some(2)),
    ]) {
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(
                    &part.subitems,
                    pages,
                    &exercises_g[2].topics,
                    grammar
                ),
            "invalid Russian selective volume three illustrated grammar"
        );
    }
    let oral = &sections[3].review_groups[0].exercises[0];
    ensure!(
        oral.subitems
            .iter()
            .all(|row| row.minimum_sentences_per_speaker == Some(5)
                && row.printed_label.as_deref() == Some(&format!("Ситуа́ция {}", row.number))),
        "missing Russian selective volume three speaking requirements"
    );
    check_russian_selective1_observations(
        sections,
        [&[], &[], &[], &[85, 86], &[90, 91], &[93, 96, 97], &[]],
    )?;
    let vocab = &sections[6];
    let terms = &vocab.lesson_vocabulary;
    ensure!(
        terms.iter().map(|r| r.word.as_str()).eq([
            "балко́н",
            "банкома́т",
            "буди́ть/разбуди́ть",
            "ве́шать/пове́сить",
            "гости́ная",
            "диплома́т",
            "до́ллар",
            "ду́шно",
            "е́вро",
            "закрыва́ться/закры́ться",
            "квас",
            "ключ",
            "когда́-то",
            "колбаса́",
            "командиро́вка",
            "лапша́",
            "ле́бедь",
            "мандари́н",
            "мир",
            "мы́ло",
            "оби́дно",
            "печа́льный",
            "подде́ржка",
            "поду́шка",
            "речь",
            "ряби́на",
            "слеза́",
            "срок",
            "то",
            "у́гол",
            "чей-то",
            "юа́нь",
            "гид",
            "приве́тствие"
        ]) && terms.iter().enumerate().all(|(i, t)| {
            t.printed_page == if i < 15 { 97 } else { 98 }
                && t.elective == (i >= 32)
                && t.related_form.as_deref() == (t.word == "печа́льный").then_some("печа́льно")
                && vocab
                    .topics
                    .iter()
                    .any(|r| r.id == t.topic && r.printed_page == t.printed_page)
                && graph
                    .topics
                    .get(&t.topic)
                    .is_some_and(|p| p.aliases.contains(&t.word))
        }),
        "invalid Russian selective volume three review vocabulary"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|s| s.topics.len()).sum(),
        listening: 16,
        exercises,
        words: terms.len(),
        elective_words: terms.iter().filter(|r| r.elective).count(),
    })
}

fn check_russian_selective_alphabetical(
    graph: &Catalog,
    lessons: [&[RussianTextbookSection]; 4],
    alphabetical: &RussianTextbookSection,
    expected_pages: [(u16, usize); 4],
    expected_forms: usize,
    includes_index_only: bool,
) -> Result<usize> {
    let mut lesson_terms: BTreeMap<_, _> = (1_u8..)
        .zip(lessons)
        .flat_map(|(number, sections)| {
            sections.iter().flat_map(move |section| {
                section
                    .lesson_vocabulary
                    .iter()
                    .filter(|term| !term.elective)
                    .map(move |term| (term.topic.as_str(), (number, term)))
            })
        })
        .collect();
    let mut pages = BTreeMap::new();
    let mut placed = BTreeSet::new();
    let mut forms = 0;
    let mut index_only = 0;
    for row in &alphabetical.appendix_vocabulary {
        if let Some((lesson, term)) = lesson_terms.remove(row.topic.as_str()) {
            let printed_word_matches = row.word == term.word;
            ensure!(
                printed_word_matches
                    && row.lesson == lesson
                    && row.lesson_printed_page == term.printed_page
                    && row.related_form.as_ref().map(|form| form.form.as_str())
                        == if includes_index_only && row.word == "чуде́сный" {
                            None
                        } else {
                            term.related_form.as_deref()
                        },
                "invalid Russian selective alphabetical lesson mapping: {}",
                row.word
            );
        } else {
            ensure!(
                includes_index_only
                    && row.topic == "ru.pep-senior-selective2-appendix-theme-socks"
                    && row.printed_page == 101
                    && row.lesson == 4
                    && row.lesson_printed_page == 76
                    && lessons[3][1]
                        .topics
                        .iter()
                        .any(|t| t.id == row.topic && t.printed_page == 76)
                    && row.word == "носки́"
                    && row.related_form.is_none(),
                "unrecognized Russian selective alphabetical headword: {}",
                row.word
            );
            index_only += 1;
        }
        ensure!(
            row.printed_lesson == Some(row.lesson)
                && !row.elective
                && !row.thematic
                && !row.starred
                && !row.proper
                && placed.insert((row.topic.as_str(), row.printed_page)),
            "invalid Russian selective alphabetical headword: {}",
            row.word
        );
        *pages.entry(row.printed_page).or_insert(0) += 1;
        if let Some(form) = &row.related_form {
            let linked_form = graph
                .topics
                .get(&form.topic)
                .is_some_and(|topic| topic.aliases.iter().any(|alias| alias == &form.form));
            ensure!(
                linked_form && placed.insert((form.topic.as_str(), row.printed_page)),
                "invalid Russian selective alphabetical related form: {}",
                form.form
            );
            forms += 1;
        }
    }
    ensure!(
        index_only == usize::from(includes_index_only)
            && forms == expected_forms
            && lesson_terms.is_empty()
            && pages.into_iter().eq(expected_pages)
            && placed
                == alphabetical
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian selective alphabetical index"
    );

    Ok(forms)
}

fn check_russian_selective_appendix_links<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    appendices: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<()> {
    for section in appendices {
        let (_, listening) = check_russian_textbook_topics(graph, book, section, 12, placements)?;
        ensure!(
            listening == 0,
            "unexpected listening in Russian selective appendices"
        );
        let mut prior_headword = None;
        let mut headwords = BTreeSet::new();
        for row in &section.thematic_vocabulary {
            match row.kind {
                RussianThematicTermKind::Headword => {
                    ensure!(
                        row.headword.is_none() && headwords.insert(row.item.as_str()),
                        "duplicate Russian selective theme headword: {}",
                        row.item
                    );
                    prior_headword = Some(row.item.as_str());
                }
                RussianThematicTermKind::Collocation | RussianThematicTermKind::Example => {
                    ensure!(
                        prior_headword.is_some() && row.headword.as_deref() == prior_headword,
                        "invalid Russian selective parent headword: {}",
                        row.item
                    );
                }
            }
        }
    }
    Ok(())
}

fn check_russian_selective3_appendices<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    lessons: [&[RussianTextbookSection]; 4],
    appendices: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<(usize, usize, usize)> {
    let [alphabetical, themes @ ..] = appendices else {
        anyhow::bail!("missing Russian selective volume 3 alphabetical or thematic appendix");
    };
    check_russian_appendix_section(alphabetical, "全册词汇表", "全册词汇表", [99, 102])?;
    let forms = check_russian_selective_alphabetical(
        graph,
        lessons,
        alphabetical,
        [(99, 35), (100, 38), (101, 48), (102, 34)],
        15,
        true,
    )?;
    check_russian_senior_themes(
        themes,
        &[
            ("人与自我 · 情感", [103, 103], [24, 0, 0], [21, 1, 2], 0),
            (
                "人与社会 · 家乡、祖国、对象国（俄罗斯）",
                [103, 105],
                [14, 61, 6],
                [73, 7, 1],
                13,
            ),
            ("人与社会 · 历史", [105, 105], [6, 0, 0], [5, 1, 0], 0),
            ("人与社会 · 科技", [105, 105], [6, 0, 0], [5, 1, 0], 0),
            (
                "人与自然 · 宇宙、航天",
                [105, 105],
                [16, 0, 0],
                [14, 2, 0],
                1,
            ),
        ],
        &[
            (103, "С удово́льствием!"),
            (103, "Успоко́йтесь, всё бу́дет хорошо́."),
            (104, "Кли́мат разнообра́зен."),
        ],
    )?;
    check_russian_selective_appendix_links(graph, book, appendices, placements)?;
    Ok((
        alphabetical.appendix_vocabulary.len(),
        forms,
        appendices
            .iter()
            .map(|section| section.thematic_vocabulary.len())
            .sum(),
    ))
}

fn check_russian_selective4_appendices<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    lessons: [&[RussianTextbookSection]; 4],
    appendices: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<(usize, usize, usize)> {
    let [alphabetical, themes @ ..] = appendices else {
        anyhow::bail!("missing Russian selective volume 4 alphabetical or thematic appendix");
    };
    check_russian_appendix_section(alphabetical, "全册词汇表", "全册词汇表", [93, 96])?;
    let forms = check_russian_selective_alphabetical(
        graph,
        lessons,
        alphabetical,
        [(93, 41), (94, 34), (95, 46), (96, 32)],
        14,
        false,
    )?;
    check_russian_senior_themes(
        themes,
        &[
            ("人与自我 · 相识、会面", [97, 97], [18, 0], [17, 0, 1], 2),
            ("人与自我 · 礼貌用语", [97, 97], [1, 0], [1, 0, 0], 0),
            ("人与自我 · 住所", [97, 98], [21, 15], [28, 7, 1], 2),
            (
                "人与自我 · 留学、实习、工作",
                [98, 98],
                [32, 0],
                [31, 1, 0],
                5,
            ),
            ("人与社会 · 教育", [98, 99], [8, 25], [27, 4, 2], 6),
            ("人与自然 · 气候、季节", [99, 99], [11, 0], [10, 0, 1], 0),
            ("人与自然 · 时间", [99, 99], [10, 0], [10, 0, 0], 0),
        ],
        &[
            (97, "Всем прия́тного аппети́та!"),
            (97, "Часы́ отстаю́т на 5 мину́т."),
            (99, "Кни́га — исто́чник зна́ний."),
            (
                99,
                "В Росси́и шко́льники называ́ют учителе́й по и́мени-о́тчеству.",
            ),
            (99, "Со́лнце све́тит."),
        ],
    )?;
    check_russian_selective_appendix_links(graph, book, appendices, placements)?;
    Ok((
        alphabetical.appendix_vocabulary.len(),
        forms,
        appendices
            .iter()
            .map(|section| section.thematic_vocabulary.len())
            .sum(),
    ))
}

pub fn check_russian_senior_selective2(graph: &Catalog) -> Result<RussianSeniorSelectiveCoverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_SELECTIVE2_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: "选择性必修第二册",
            source: RUSSIAN_SENIOR_SELECTIVE2_SOURCE,
            book_id: "142b7616-8980-4d9a-be75-e5284faf9ebb",
            metadata_sha256: "e9e99b8c288043c21176512b2bceecacc29901269ed5b497817d0aea9fbc9e77",
            image_stamp: "1787023142218",
            platform_page_count: 110,
        },
        99,
    )?;
    let (sports, remaining) = book
        .sections
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 2 leisure lesson")?;
    let (leisure, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 2 shopping lesson")?;
    let (shop, remaining) = remaining
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 2 self-check lesson")?;
    let (review, appendices) = remaining
        .split_at_checked(7)
        .context("missing Russian selective volume 2 appendices")?;
    let mut placements = BTreeSet::new();
    let lessons = [
        check_russian_selective2_sports(graph, &book, sports, &mut placements)?,
        check_russian_selective2_leisure(graph, &book, leisure, &mut placements)?,
        check_russian_selective2_shop(graph, &book, shop, &mut placements)?,
        check_russian_selective2_review(graph, &book, review, &mut placements)?,
    ];
    let (alphabetical_words, alphabetical_forms, thematic_entries) =
        check_russian_selective2_appendices(
            graph,
            &book,
            [sports, leisure, shop, review],
            appendices,
            &mut placements,
        )?;
    check_russian_textbook_placements(graph, &book, RUSSIAN_SENIOR_SELECTIVE2_SOURCE, placements)?;
    Ok(RussianSeniorSelectiveCoverage {
        lessons,
        appendix_placements: appendices.iter().map(|section| section.topics.len()).sum(),
        alphabetical_words,
        alphabetical_forms,
        thematic_entries,
    })
}

fn check_russian_selective2_appendices<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    lessons: [&[RussianTextbookSection]; 4],
    appendices: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<(usize, usize, usize)> {
    let [alphabetical, sport, holiday, shopping, city_country] = appendices else {
        anyhow::bail!("missing Russian selective volume 2 alphabetical or thematic appendix");
    };
    check_russian_appendix_section(alphabetical, "全册词汇表", "全册词汇表", [92, 95])?;
    let mut lesson_terms: BTreeMap<_, _> = (1_u8..)
        .zip(lessons)
        .flat_map(|(number, sections)| {
            sections.iter().flat_map(move |section| {
                section
                    .lesson_vocabulary
                    .iter()
                    .filter(|term| !term.elective)
                    .map(move |term| (term.topic.as_str(), (number, term)))
            })
        })
        .collect();
    let mut pages = BTreeMap::new();
    let mut placed = BTreeSet::new();
    let mut forms = 0;
    let mut index_only = 0;
    for row in &alphabetical.appendix_vocabulary {
        if let Some((lesson, term)) = lesson_terms.remove(row.topic.as_str()) {
            let printed_word_matches =
                row.word == term.word || (row.word == "ноль или нуль" && term.word == "ноль/нуль");
            ensure!(
                printed_word_matches
                    && row.lesson == lesson
                    && row.lesson_printed_page == term.printed_page
                    && row.related_form.as_ref().map(|form| form.form.as_str())
                        == term.related_form.as_deref(),
                "invalid Russian selective volume 2 alphabetical lesson mapping: {}",
                row.word
            );
        } else {
            ensure!(
                row.topic == "ru.pep-senior-selective1-lesson1-word-advise"
                    && row.printed_page == 94
                    && row.lesson == 1
                    && row.lesson_printed_page == 94
                    && row.word == "сове́товать/посове́товать"
                    && row.related_form.is_none(),
                "unrecognized Russian selective volume 2 alphabetical headword: {}",
                row.word
            );
            index_only += 1;
        }
        ensure!(
            row.printed_lesson == Some(row.lesson)
                && !row.elective
                && !row.thematic
                && !row.starred
                && !row.proper
                && placed.insert((row.topic.as_str(), row.printed_page)),
            "invalid Russian selective volume 2 alphabetical headword: {}",
            row.word
        );
        *pages.entry(row.printed_page).or_insert(0) += 1;
        if let Some(form) = &row.related_form {
            let linked_form = graph
                .topics
                .get(&form.topic)
                .is_some_and(|topic| topic.aliases.iter().any(|alias| alias == &form.form));
            ensure!(
                linked_form && placed.insert((form.topic.as_str(), row.printed_page)),
                "invalid Russian selective volume 2 alphabetical related form: {}",
                form.form
            );
            forms += 1;
        }
    }
    ensure!(
        index_only == 1
            && forms == 11
            && lesson_terms.is_empty()
            && pages
                .into_iter()
                .eq([(92, 34), (93, 43), (94, 51), (95, 32)])
            && placed
                == alphabetical
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian selective volume 2 alphabetical index"
    );

    check_russian_senior_themes(
        std::slice::from_ref(sport),
        &[("人与自我 · 运动", [96, 96], [47, 0], [43, 4, 0], 13)],
        &[],
    )?;
    check_russian_senior_themes(
        std::slice::from_ref(holiday),
        &[("人与自我 · 度假", [97, 97], [31, 0], [29, 1, 1], 1)],
        &[(97, "Счастли́вого пути́!")],
    )?;
    check_russian_senior_themes(
        std::slice::from_ref(city_country),
        &[("人与自然 · 城市乡村", [99, 99], [12, 0], [11, 1, 0], 0)],
        &[],
    )?;

    check_russian_appendix_section(shopping, "主题词表 · 人与社会 · 购物", "主题词表", [97, 99])?;
    let mut shopping_pages = BTreeMap::new();
    let mut shopping_collocations = 0;
    let mut shopping_stars = 0;
    let mut shopping_placements = BTreeSet::new();
    for row in &shopping.thematic_vocabulary {
        *shopping_pages.entry(row.printed_page).or_insert(0) += 1;
        shopping_stars += usize::from(row.starred);
        shopping_collocations +=
            usize::from(matches!(row.kind, RussianThematicTermKind::Collocation));
        ensure!(
            !row.item.trim().is_empty()
                && !matches!(row.kind, RussianThematicTermKind::Example)
                && shopping_placements.insert((row.topic.as_str(), row.printed_page)),
            "invalid Russian selective volume 2 shopping theme row: {}",
            row.item
        );
    }
    ensure!(
        shopping_pages.into_iter().eq([(97, 25), (98, 61), (99, 7)])
            && shopping_collocations == 2
            && shopping_stars == 5
            && shopping_placements
                == shopping
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian selective volume 2 shopping theme"
    );

    for section in appendices {
        let (_, listening) = check_russian_textbook_topics(graph, book, section, 11, placements)?;
        ensure!(
            listening == 0,
            "unexpected listening in Russian selective volume 2 appendices"
        );
        let mut prior_headword = None;
        let mut headwords = BTreeSet::new();
        for row in &section.thematic_vocabulary {
            match row.kind {
                RussianThematicTermKind::Headword => {
                    ensure!(
                        row.headword.is_none() && headwords.insert(row.item.as_str()),
                        "duplicate Russian selective volume 2 theme headword: {}",
                        row.item
                    );
                    prior_headword = Some(row.item.as_str());
                }
                RussianThematicTermKind::Collocation | RussianThematicTermKind::Example => {
                    ensure!(
                        prior_headword.is_some() && row.headword.as_deref() == prior_headword,
                        "invalid Russian selective volume 2 parent headword: {}",
                        row.item
                    );
                }
            }
        }
    }
    Ok((
        alphabetical.appendix_vocabulary.len(),
        forms,
        appendices
            .iter()
            .map(|section| section.thematic_vocabulary.len())
            .sum(),
    ))
}

struct RussianSeniorReviewLayout<const SECTIONS: usize, const GROUPS: usize> {
    grade: u8,
    unit: &'static str,
    sections: [(&'static str, [u16; 2], usize); SECTIONS],
    activities: [(&'static str, &'static [RussianSeniorActivityLayout]); GROUPS],
}

fn check_russian_senior_review_layout<'a, const SECTIONS: usize, const GROUPS: usize>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
    layout: RussianSeniorReviewLayout<SECTIONS, GROUPS>,
) -> Result<usize> {
    let RussianSeniorReviewLayout {
        grade,
        unit,
        sections: layout,
        activities,
    } = layout;
    ensure!(
        !sections.is_empty()
            && sections.len() == layout.len()
            && activities.len()
                == layout[1..]
                    .iter()
                    .filter(|(name, _, _)| *name != "课内词表")
                    .count(),
        "incomplete Russian senior review sections"
    );
    let intro = &sections[0];
    let mut ids = Vec::with_capacity(sections.len());
    for (section, (title, pages, audio)) in sections.iter().zip(layout) {
        let (section_ids, count) =
            check_russian_textbook_topics(graph, book, section, grade, placements)?;
        ensure!(
            section.chapter == format!("Уро́к 4 · Самопрове́рка · {title}")
                && section.unit == unit
                && section.printed_pages == pages
                && count == audio
                && (section.lesson_vocabulary.is_empty() == (title != "课内词表"))
                && section
                    .topics
                    .iter()
                    .map(|topic| topic.printed_page)
                    .collect::<BTreeSet<_>>()
                    .into_iter()
                    .eq(pages[0]..=pages[1]),
            "incomplete Russian senior self-check section {title}"
        );
        ids.push(section_ids);
    }
    ensure!(
        intro
            .review_steps
            .iter()
            .map(|step| step.heading.as_str())
            .eq([
                "Я не буду это делать.",
                "Я не умею это делать.",
                "Я хочу это сделать!",
                "Как мне это сделать?",
                "Я постараюсь...",
                "Я могу это сделать!",
                "Я это сделаю!",
                "Это же так просто!",
            ])
            && intro
                .review_steps
                .iter()
                .map(|step| step.topic.as_str())
                .collect::<BTreeSet<_>>()
                == ids[0]
            && intro
                .review_steps
                .iter()
                .all(|step| step.printed_page == layout[0].1[0]),
        "invalid Russian senior reflection steps"
    );
    let mut exercises = 0;
    for ((section, section_ids), (title, layout)) in sections[1..]
        .iter()
        .zip(&ids[1..])
        .filter(|(section, _)| section.lesson_vocabulary.is_empty())
        .zip(activities)
    {
        let [group] = section.review_groups.as_slice() else {
            anyhow::bail!("missing Russian senior self-check exercises for {title}");
        };
        let pages: Vec<_> = layout.iter().map(|&(page, _, _)| page).collect();
        ensure!(
            group.title == title
                && russian_exercises_match(&group.exercises, &pages, section_ids)
                && group
                    .exercises
                    .iter()
                    .zip(layout)
                    .all(|(exercise, &(_, parts, slots))| {
                        russian_subitems_match(exercise, parts, section)
                            && exercise.response_slots == slots
                    }),
            "invalid Russian senior self-check exercises for {title}"
        );
        exercises += group.exercises.len();
    }

    Ok(exercises)
}

fn check_russian_selective2_review<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    let [
        _,
        grammar,
        listening,
        speaking,
        reading,
        writing,
        vocabulary,
    ] = sections
    else {
        anyhow::bail!("missing Russian selective volume 2 self-check sections");
    };
    let activities: [(&str, &[RussianSeniorActivityLayout]); 5] = [
        (
            "语法与词汇",
            &[
                (73, &[(73, 16), (74, 24), (75, 13)], Some(53)),
                (75, &[(75, 8), (76, 20)], Some(29)),
                (76, &[(76, 5)], Some(5)),
                (77, &[(77, 17)], Some(17)),
                (77, &[(77, 13), (78, 7)], Some(20)),
                (78, &[(78, 7)], Some(7)),
                (79, &[(79, 29)], Some(29)),
                (80, &[(80, 16), (81, 2)], Some(18)),
                (81, &[(81, 10)], Some(10)),
                (82, &[(82, 9)], Some(9)),
            ],
        ),
        (
            "听力",
            &[
                (82, &[(82, 3), (83, 1)], Some(4)),
                (83, &[(83, 7)], Some(7)),
            ],
        ),
        ("口语", &[(83, &[(83, 4)], None), (84, &[(84, 4)], None)]),
        (
            "阅读",
            &[
                (84, &[(85, 3), (86, 2)], Some(5)),
                (86, &[(87, 10)], Some(10)),
            ],
        ),
        (
            "写作",
            &[
                (87, &[(87, 5)], None),
                (88, &[(88, 13)], Some(16)),
                (88, &[(89, 2)], None),
                (89, &[(89, 5), (90, 2)], Some(7)),
                (90, &[(90, 6)], None),
                (90, &[(90, 8)], Some(8)),
            ],
        ),
    ];
    let exercises = check_russian_senior_review_layout(
        graph,
        book,
        sections,
        placements,
        RussianSeniorReviewLayout {
            grade: 11,
            unit: "第 4 课 · 自我检查",
            sections: [
                ("自测阶梯", [72, 72], 0),
                ("语法与词汇", [73, 82], 0),
                ("听力", [82, 83], 11),
                ("口语", [83, 84], 0),
                ("阅读", [84, 87], 0),
                ("写作", [87, 90], 0),
                ("课内词表", [91, 91], 0),
            ],
            activities,
        },
    )?;
    let grammar_exercises = &grammar.review_groups[0].exercises;
    let oral = &speaking.review_groups[0].exercises[0];
    let writing_exercises = &writing.review_groups[0].exercises;
    let form = &writing_exercises[1];
    let tradeoffs = &writing_exercises[2];
    let nested: &[RussianSeniorNestedLayout<'_>] = &[
        (grammar, &grammar_exercises[1], 6, &[(75, 2)], Some(2)),
        (writing, form, 4, &[(88, 3)], Some(3)),
        (writing, form, 6, &[(88, 2)], Some(2)),
        (writing, tradeoffs, 0, &[(88, 4), (89, 1)], None),
        (writing, tradeoffs, 1, &[(89, 3)], None),
    ];
    for &(section, exercise, position, pages, slots) in nested {
        let item = &exercise.subitems[position];
        ensure!(
            russian_exercise_parts_match(&item.subitems, pages, &exercise.topics, section)
                && item.response_slots == slots,
            "invalid Russian selective volume 2 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            item.number,
        );
    }
    ensure!(
        oral.subitems.iter().all(|item| {
            item.minimum_sentences_per_speaker == Some(5)
                && item.printed_label.as_deref() == Some(&format!("Ситуа́ция {}", item.number))
                && russian_exercise_parts_match(&item.subitems, &[(83, 2)], &oral.topics, speaking)
        }) && form.subitems.iter().enumerate().all(|(index, item)| {
            matches!(index, 4 | 6) || (item.response_slots == Some(1) && item.subitems.is_empty())
        }),
        "incomplete Russian selective volume 2 oral or lodging tasks"
    );

    let prefix = "ru.pep-senior-selective2-lesson4-";
    for (section, key, pages) in [
        (grammar, "serov-14", &[77, 78][..]),
        (grammar, "may-form-01", &[80, 81][..]),
        (grammar, "may-read-01", &[80, 81][..]),
        (reading, "race-question-3", &[85, 86][..]),
        (writing, "online-selection", &[88, 89][..]),
    ] {
        let id = format!("{prefix}{key}");
        ensure!(
            pages.iter().all(|page| section
                .topics
                .iter()
                .any(|row| row.id == id && row.printed_page == *page)),
            "missing Russian selective volume 2 cross-page placement {key}"
        );
    }
    ensure!(
        grammar_exercises[7].subitems[..16]
            .iter()
            .all(|item| grammar
                .topics
                .iter()
                .any(|row| { row.id == item.topic && row.printed_page == 81 }))
            && listening.supporting_references.len() == 4
            && speaking.supporting_references.len() == 4
            && grammar.supporting_references.len() == 1,
        "incomplete Russian selective volume 2 answer bank or supporting evidence"
    );
    let terms = &vocabulary.lesson_vocabulary;
    let expected_wordlist = [
        "бага́ж",
        "бара́нина",
        "беда́",
        "буке́т",
        "говя́дина",
        "го́лубь",
        "гру́ша",
        "заменя́ть/замени́ть",
        "за́нятый",
        "йо́гурт",
        "како́й-нибудь",
        "кефи́р",
        "компо́т",
        "корзи́на",
        "мультимеди́йный",
        "недоста́ток",
        "никуда́ (не)",
        "омле́т",
        "па́хнуть",
        "пляж",
        "по́дпись",
        "президе́нт",
        "прия́тель",
        "провожа́ть/проводи́ть",
        "пусть",
        "расстра́иваться/расстро́иться",
        "ро́за",
        "ро́зовый",
        "сапоги́",
        "стро́йка",
        "стюарде́сса",
        "суперма́ркет",
        "факульте́т",
        "хими́ческий",
        "ча́стный",
        "я́года",
    ];
    ensure!(
        terms
            .iter()
            .map(|term| term.word.as_str())
            .eq(expected_wordlist)
            && terms.iter().all(|term| term.printed_page == 91
                && !term.elective
                && vocabulary
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == 91)),
        "incomplete Russian selective volume 2 self-check vocabulary"
    );
    check_russian_selective1_observations(
        sections,
        [
            &[72],
            &[78, 82],
            &[83],
            &[83, 83, 83, 83, 84],
            &[86, 87],
            &[87, 88, 89, 90, 90],
            &[],
        ],
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening: 11,
        exercises,
        words: terms.len(),
        elective_words: 0,
    })
}

fn check_russian_selective2_sports<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Спорт",
        "第 1 课 · 体育",
        [[1, 1], [2, 2], [3, 13], [13, 17], [18, 23], [23, 24]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian selective volume 2 sports sections");
    };
    let classroom = &class.classroom_exercises;
    let reading_groups = &reading.reading_exercises;
    let optional_groups = &optional.after_class;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[(2, 2)], Some(8)), (2, &[(2, 4)], None)],
        ),
        (
            class,
            classroom,
            &[
                (3, &[], None),
                (4, &[(4, 7)], Some(7)),
                (4, &[(4, 1), (5, 1)], Some(12)),
                (5, &[(5, 6)], None),
                (6, &[(6, 4)], None),
                (7, &[(7, 5)], None),
                (7, &[(7, 1), (8, 1)], None),
                (8, &[(9, 2)], None),
                (9, &[(9, 1), (10, 4)], None),
                (10, &[(11, 3)], None),
                (12, &[(12, 2)], None),
                (12, &[(12, 3)], None),
                (12, &[(12, 2), (13, 2)], Some(4)),
            ],
        ),
        (
            reading,
            reading_groups,
            &[
                (13, &[(13, 4), (14, 3)], None),
                (15, &[(15, 1), (16, 4), (17, 1)], None),
                (17, &[(17, 4)], None),
            ],
        ),
        (
            optional,
            optional_groups,
            &[
                (18, &[(18, 9)], Some(9)),
                (18, &[(18, 5)], Some(15)),
                (19, &[(19, 14)], Some(14)),
                (19, &[(19, 4)], None),
                (19, &[(19, 6)], None),
                (20, &[(20, 3)], None),
                (21, &[(21, 3)], None),
                (22, &[(22, 2)], None),
                (23, &[], None),
                (23, &[(23, 2)], None),
            ],
        ),
    ])?;
    let nested: &[RussianSeniorNestedLayout<'_>] = &[
        (prep, &prep.before_class[0], 0, &[(2, 4)], Some(4)),
        (prep, &prep.before_class[0], 1, &[(2, 4)], Some(4)),
        (class, &classroom[2], 0, &[(4, 6)], Some(6)),
        (class, &classroom[2], 1, &[(5, 6)], Some(6)),
        (class, &classroom[4], 2, &[(6, 4)], None),
        (class, &classroom[4], 3, &[(6, 5)], None),
        (class, &classroom[6], 1, &[(8, 8)], None),
        (class, &classroom[9], 0, &[(11, 4)], None),
        (class, &classroom[9], 1, &[(11, 6)], Some(6)),
        (class, &classroom[11], 0, &[(12, 6)], None),
        (reading, &reading_groups[1], 0, &[(15, 1), (16, 3)], Some(4)),
        (reading, &reading_groups[1], 1, &[(16, 2)], Some(2)),
        (reading, &reading_groups[1], 4, &[(16, 5)], None),
        (reading, &reading_groups[1], 5, &[(17, 4)], None),
        (optional, &optional_groups[7], 0, &[(22, 3)], None),
        (optional, &optional_groups[7], 1, &[(22, 3)], None),
    ];
    for &(section, exercise, position, pages, slots) in nested {
        let part = &exercise.subitems[position];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian sports exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number,
        );
    }
    for part in &optional_groups[1].subitems {
        ensure!(
            part.response_slots == Some(3)
                && russian_exercise_parts_match(
                    &part.subitems,
                    &[(18, 3)],
                    &optional_groups[1].topics,
                    optional,
                ),
            "incomplete Russian sports open sentence group {}",
            part.number,
        );
    }
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[2],
            &[3, 6, 7, 8, 9, 11, 12, 13],
            &[16, 17, 17],
            &[19, 20, 21, 22, 23, 23],
            &[],
        ],
    )?;
    check_russian_selective2_sports_wordlist(vocabulary)?;
    let class_grammar_pages = [5; 3]
        .into_iter()
        .chain([6; 16])
        .chain([7])
        .chain([9; 12])
        .collect::<Vec<_>>();
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[1; 6]),
            (prep, 0, &[]),
            (class, 7, &class_grammar_pages),
            (reading, 5, &[14, 14, 15, 15]),
            (optional, 4, &[]),
            (vocabulary, 0, &[]),
        ],
        placements,
    )?;
    let expected_scores = [
        ("足球", "队「胜利」", "队「力量」", [3, 2]),
        ("排球", "友谊校队", "东方校队", [1, 4]),
        ("乒乓球", "1 号学校", "2 号学校", [1, 4]),
        ("冰球", "队「泰加」", "队「志愿者」", [4, 1]),
        ("网球", "我方", "对方", [3, 2]),
        ("羽毛球", "你方", "对方", [2, 3]),
        ("篮球", "3 号学校", "4 号学校", [89, 88]),
    ];
    ensure!(
        class
            .match_scores
            .iter()
            .map(|row| (
                row.sport.as_str(),
                row.first.as_str(),
                row.second.as_str(),
                row.result
            ))
            .eq(expected_scores)
            && class.match_scores.iter().enumerate().all(|(index, row)| {
                row.number == index
                    && row.printed_page == 5
                    && classroom[3].topics.contains(&row.topic)
            })
            && class.supporting_references.iter().any(|reference| {
                reference.topic == "ru.pep-senior-selective2-lesson1-nest-events"
                    && reference.reference == "https://www.olympics.com/ioc/news/the-bird-s-nest"
            })
            && sections
                .iter()
                .flat_map(|section| &section.topics)
                .map(|row| row.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(1..=24),
        "incomplete Russian sports score records, venue source or printed pages"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective2_leisure<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · О́тдых",
        "第 2 课 · 休闲",
        [[25, 25], [26, 26], [27, 35], [35, 46], [42, 45], [46, 47]],
    )?;
    let [intro, prep, class, reading, optional, words] = sections else {
        anyhow::bail!("missing Russian selective volume 2 leisure sections");
    };
    let classroom = &class.classroom_exercises;
    let reading_groups = &reading.reading_exercises;
    let optional_groups = &optional.after_class;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(26, &[(26, 2)], Some(8)), (26, &[(26, 4)], None)],
        ),
        (
            class,
            classroom,
            &[
                (27, &[], None),
                (28, &[(28, 5)], None),
                (29, &[(29, 7)], Some(7)),
                (30, &[], None),
                (31, &[(31, 4)], None),
                (33, &[(33, 3)], None),
                (33, &[(33, 3)], None),
                (34, &[(34, 4)], None),
            ],
        ),
        (
            reading,
            reading_groups,
            &[
                (36, &[(36, 6)], None),
                (36, &[(36, 3)], None),
                (37, &[(37, 6)], Some(6)),
                (38, &[(38, 3)], None),
                (38, &[(38, 7)], None),
                (38, &[], None),
                (40, &[(40, 2), (41, 4), (42, 1)], None),
            ],
        ),
        (
            optional,
            optional_groups,
            &[
                (42, &[], None),
                (42, &[(42, 7)], Some(9)),
                (42, &[(42, 2), (43, 3)], Some(5)),
                (43, &[(43, 3)], None),
                (43, &[(43, 4)], None),
                (43, &[(43, 2), (44, 2)], None),
                (44, &[(44, 5)], None),
                (45, &[(45, 5)], None),
                (45, &[(45, 5)], Some(11)),
            ],
        ),
    ])?;
    let story = &reading_groups[6];
    let holiday_dialogue = &classroom[5];
    let survey = &optional_groups[8];
    let nested: &[RussianSeniorNestedLayout<'_>] = &[
        (prep, &prep.before_class[0], 0, &[(26, 4)], Some(4)),
        (prep, &prep.before_class[0], 1, &[(26, 4)], Some(4)),
        (class, holiday_dialogue, 0, &[(33, 3)], None),
        (class, holiday_dialogue, 1, &[(33, 7)], Some(7)),
        (reading, &reading_groups[3], 2, &[(38, 4)], None),
        (reading, story, 0, &[(40, 16)], Some(16)),
        (reading, story, 1, &[(46, 7)], None),
        (reading, story, 2, &[(41, 7)], Some(7)),
        (reading, story, 3, &[(41, 5)], Some(5)),
        (reading, story, 5, &[(41, 5)], None),
        (reading, story, 6, &[(42, 5)], None),
        (optional, &optional_groups[1], 0, &[(42, 2)], Some(2)),
        (optional, &optional_groups[1], 1, &[(42, 2)], Some(2)),
        (optional, survey, 0, &[(45, 6)], Some(2)),
        (optional, survey, 1, &[(45, 6)], Some(2)),
        (optional, survey, 2, &[(45, 5)], Some(5)),
    ];
    for &(section, exercise, position, pages, slots) in nested {
        let part = &exercise.subitems[position];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian leisure exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number,
        );
    }
    let pairs = &holiday_dialogue.subitems[0].subitems;
    for (pair, (label, theme)) in pairs.iter().zip([
        ("园林山湖", "landmark"),
        ("海南", "hainan"),
        ("湖滨体育营", "camp"),
    ]) {
        ensure!(
            pair.printed_label.as_deref() == Some(label)
                && russian_exercise_parts_match(
                    &pair.subitems,
                    &[(33, 2)],
                    &holiday_dialogue.topics,
                    class
                )
                && pair
                    .subitems
                    .iter()
                    .zip(["question", "statement"])
                    .all(|(part, mood)| {
                        part.topic
                            == format!("ru.pep-senior-selective2-lesson2-hear-{theme}-{mood}")
                    }),
            "incomplete Russian leisure intonation contrast {label}"
        );
    }
    ensure!(
        optional_groups[1].subitems[2..]
            .iter()
            .all(|part| part.response_slots == Some(1))
            && survey.subitems[3..]
                .iter()
                .all(|part| part.response_slots == Some(1))
            && story.subitems[1]
                .subitems
                .iter()
                .enumerate()
                .all(|(index, row)| {
                    row.topic
                        == format!(
                            "ru.pep-senior-selective2-lesson2-book-question-{}",
                            index + 1
                        )
                })
            && reading
                .supporting_references
                .iter()
                .map(|reference| (reference.topic.as_str(), reference.reference.as_str()))
                .eq([
                    (
                        "ru.pep-senior-selective2-lesson2-park-comparison",
                        "https://whc.unesco.org/zh/list/880"
                    ),
                    (
                        "ru.pep-senior-selective2-lesson2-park-comparison",
                        "https://www.en.peterhofmuseum.ru/objects/peterhof/nizhniy_park"
                    ),
                ])
            && sections
                .iter()
                .flat_map(|section| &section.topics)
                .map(|row| row.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(25..=47),
        "incomplete Russian leisure cross-page questions, garden references or printed pages"
    );
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[26],
            &[27, 28, 30, 31, 33, 33, 34],
            &[36, 38, 38, 40, 41, 41, 42],
            &[42, 43, 44, 45],
            &[],
        ],
    )?;
    check_russian_selective2_leisure_wordlist(words)?;
    let class_grammar_pages = [28; 10].into_iter().chain([29; 8]).collect::<Vec<_>>();
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[25; 8]),
            (prep, 0, &[]),
            (class, 13, &class_grammar_pages),
            (
                reading,
                5,
                &[
                    35, 35, 35, 35, 35, 35, 38, 38, 39, 39, 39, 39, 39, 40, 40, 40,
                ],
            ),
            (optional, 3, &[]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective2_shop<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Магази́н",
        "第 3 课 · 商店",
        [[48, 48], [49, 50], [50, 59], [60, 70], [66, 70], [71, 71]],
    )?;
    let [intro, prep, class, reading, optional, words] = sections else {
        anyhow::bail!("missing Russian selective volume 2 shopping sections");
    };
    let classroom = &class.classroom_exercises;
    let reading_groups = &reading.reading_exercises;
    let optional_groups = &optional.after_class;
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(49, &[(49, 2)], Some(14)), (50, &[(50, 4)], None)],
        ),
        (
            class,
            classroom,
            &[
                (50, &[(51, 11)], None),
                (52, &[(52, 3)], Some(56)),
                (52, &[(53, 6)], None),
                (53, &[(53, 5)], Some(11)),
                (53, &[(53, 2)], Some(13)),
                (54, &[(54, 1)], None),
                (54, &[(54, 4)], None),
                (55, &[(55, 6)], None),
                (55, &[(55, 3)], None),
                (56, &[(56, 6)], None),
                (58, &[(58, 3)], None),
                (59, &[(59, 2)], None),
            ],
        ),
        (
            reading,
            reading_groups,
            &[
                (60, &[(60, 7)], None),
                (61, &[(61, 4)], None),
                (63, &[(63, 2), (64, 4), (65, 1)], None),
                (65, &[(65, 4)], None),
            ],
        ),
        (
            optional,
            optional_groups,
            &[
                (66, &[], None),
                (66, &[(66, 3)], Some(28)),
                (67, &[(67, 6)], Some(6)),
                (67, &[(67, 5)], Some(5)),
                (67, &[(67, 7), (68, 3)], None),
                (68, &[(68, 5)], None),
                (69, &[(69, 4)], None),
                (69, &[(69, 6)], None),
                (69, &[(69, 3), (70, 10)], None),
            ],
        ),
    ])?;
    check_russian_selective2_shop_nested(prep, class, reading, optional)?;
    check_russian_selective2_shop_references(class, reading)?;
    check_russian_selective2_shop_wordlist(words)?;
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[49, 50],
            &[51, 53, 53, 54, 55, 55, 58, 59],
            &[60, 64, 64, 64, 65, 65],
            &[67, 68, 69, 70],
            &[],
        ],
    )?;
    let class_grammar_pages = [51; 3]
        .into_iter()
        .chain([52; 24])
        .chain([54; 6])
        .chain([55; 24])
        .chain([56; 3])
        .collect::<Vec<_>>();
    let reading_grammar_pages = [60; 18].into_iter().chain([61; 4]).collect::<Vec<_>>();
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[48; 6]),
            (prep, 0, &[]),
            (class, 15, &class_grammar_pages),
            (reading, 6, &reading_grammar_pages),
            (optional, 10, &[67]),
            (words, 0, &[]),
        ],
        placements,
    )?;
    ensure!(
        sections
            .iter()
            .flat_map(|section| &section.topics)
            .map(|row| row.printed_page)
            .collect::<BTreeSet<_>>()
            .into_iter()
            .eq(48..=71),
        "incomplete Russian shopping printed pages"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: words.lesson_vocabulary.len(),
        elective_words: words
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective2_shop_nested(
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let classroom = &class.classroom_exercises;
    let story = &reading.reading_exercises[2];
    let dialogue = &classroom[10];
    let verbs = &optional.after_class[1];
    let nested: &[RussianSeniorNestedLayout<'_>] = &[
        (prep, &prep.before_class[0], 0, &[(49, 7)], Some(7)),
        (prep, &prep.before_class[0], 1, &[(49, 4), (50, 3)], Some(7)),
        (class, &classroom[1], 0, &[(52, 7)], Some(24)),
        (class, &classroom[1], 1, &[(52, 8)], Some(28)),
        (class, &classroom[1], 2, &[(52, 2)], Some(4)),
        (class, &classroom[3], 0, &[(53, 2)], Some(2)),
        (class, &classroom[3], 1, &[(53, 3)], Some(3)),
        (class, &classroom[3], 2, &[(53, 2)], Some(2)),
        (class, &classroom[3], 3, &[(53, 2)], Some(2)),
        (class, &classroom[3], 4, &[(53, 2)], Some(2)),
        (class, &classroom[4], 0, &[(53, 7)], Some(7)),
        (class, &classroom[4], 1, &[(53, 6)], Some(6)),
        (class, &classroom[5], 0, &[(54, 8)], None),
        (class, &classroom[8], 2, &[(56, 8)], None),
        (class, dialogue, 0, &[(58, 3)], None),
        (class, dialogue, 1, &[(56, 1), (57, 4), (58, 2)], Some(7)),
        (class, &classroom[11], 0, &[(59, 3)], None),
        (class, &classroom[11], 1, &[(59, 4)], None),
        (reading, story, 0, &[(63, 3)], Some(3)),
        (reading, story, 1, &[(63, 2), (64, 4)], Some(6)),
        (reading, story, 2, &[(70, 6)], None),
        (reading, story, 4, &[(64, 3)], None),
        (reading, story, 5, &[(64, 6)], None),
        (reading, story, 6, &[(65, 7)], None),
        (optional, verbs, 0, &[(66, 5)], Some(10)),
        (optional, verbs, 1, &[(66, 5)], Some(8)),
        (optional, verbs, 2, &[(66, 6), (67, 3)], Some(10)),
    ];
    for &(section, exercise, position, pages, slots) in nested {
        let part = &exercise.subitems[position];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian shopping exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number,
        );
    }
    for (pair, theme) in dialogue.subitems[0]
        .subitems
        .iter()
        .zip(["street", "liked", "saturday"])
    {
        ensure!(
            russian_exercise_parts_match(&pair.subitems, &[(58, 2)], &dialogue.topics, class)
                && pair
                    .subitems
                    .iter()
                    .zip(["question", "statement"])
                    .all(|(part, mood)| {
                        part.topic
                            == format!("ru.pep-senior-selective2-lesson3-hear-{theme}-{mood}")
                    }),
            "missing Russian shopping question and statement contrast for {theme}"
        );
    }
    for (part, expected) in verbs.subitems.iter().zip([
        &[2, 2, 2, 2, 2][..],
        &[1, 1, 2, 2, 2][..],
        &[2, 1, 1, 1, 1, 1, 1, 1, 1][..],
    ]) {
        ensure!(
            part.subitems.iter().zip(expected).all(|(item, &slots)| {
                item.response_slots == Some(slots)
                    && if slots == 1 {
                        item.subitems.is_empty()
                    } else {
                        russian_exercise_parts_match(
                            &item.subitems,
                            &[(item.printed_page, slots)],
                            &verbs.topics,
                            optional,
                        )
                    }
            }),
            "invalid Russian shopping verb response slots"
        );
    }
    let sweaters = &optional.after_class[4];
    for item in &sweaters.subitems {
        ensure!(
            russian_exercise_parts_match(
                &item.subitems,
                &[(item.printed_page, 1)],
                &sweaters.topics,
                optional
            ) && item.subitems[0].topic
                == format!(
                    "ru.pep-senior-selective2-lesson3-hear-sweater-{:02}",
                    item.number
                ),
            "missing Russian shopping illustration listening item {}",
            item.number
        );
    }
    ensure!(
        story.subitems[2]
            .subitems
            .iter()
            .enumerate()
            .all(|(index, row)| {
                row.topic
                    == format!(
                        "ru.pep-senior-selective2-lesson3-book-question-{}",
                        index + 1
                    )
            }),
        "missing Russian shopping printed reading questions"
    );
    Ok(())
}

fn check_russian_selective2_shop_references(
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
) -> Result<()> {
    let survey = &class.survey_results;
    let expected = [
        ("1", "Да, дово́льно ча́сто.", 11, "often"),
        ("2", "Не так ча́сто.", 23, "sometimes"),
        ("3", "Нет, но плани́рую де́лать э́то в бу́дущем.", 10, "future"),
        ("4", "Нет, и не плани́рую де́лать э́то в бу́дущем.", 53, "never"),
        ("5", "Тру́дно отве́тить.", 3, "uncertain"),
    ];
    ensure!(
        survey.len() == expected.len()
            && survey
                .iter()
                .zip(expected)
                .all(|(row, (option, label, percent, key))| {
                    row.printed_page == 59
                        && row.question == 1
                        && row.option == option
                        && row.label == label
                        && row.percent == percent
                        && row.topic == format!("ru.pep-senior-selective2-lesson3-survey-{key}")
                        && class
                            .topics
                            .iter()
                            .any(|topic| topic.id == row.topic && topic.printed_page == 59)
                })
            && survey.iter().map(|row| u16::from(row.percent)).sum::<u16>() == 100,
        "incomplete Russian shopping survey percentages"
    );
    ensure!(
        reading.topics.iter().any(|topic| topic.printed_page == 63
            && topic.id == "ru.pep-senior-selective2-lesson3-story-rain")
            && class
                .supporting_references
                .iter()
                .map(|reference| (reference.topic.as_str(), reference.reference.as_str()))
                .eq([
                    (
                        "ru.pep-senior-selective2-lesson3-gum-square",
                        "https://gum.ru/history/"
                    ),
                    (
                        "ru.pep-senior-selective2-lesson3-wang-pedestrian",
                        "https://s.visitbeijing.com.cn/attraction/101739"
                    ),
                ]),
        "missing Russian shopping reading or place references"
    );
    Ok(())
}

fn check_russian_selective2_shop_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let words = [
        "бельё",
        "боти́нки",
        "ва́за",
        "ве́рить/пове́рить",
        "вниз",
        "внизу́",
        "га́лстук",
        "дешёвый",
        "и́скренний",
        "касси́р",
        "кио́ск",
        "кни́жный",
        "кори́чневый",
        "ле́стница",
        "ме́бель",
        "наве́рх",
        "наверху́",
        "надева́ть/наде́ть",
        "ника́к (не)",
        "о́бувь",
        "отсю́да",
        "покупа́тель",
        "полоте́нце",
        "пре́жде",
        "привози́ть/привезти́",
        "разме́р",
        "ры́нок",
        "сви́тер",
        "се́рый",
        "ска́терть",
        "сувени́р",
        "сходи́ть",
        "те́сный",
        "това́р",
        "ту́фли",
        "уда́чный",
        "у́зкий",
        "универма́г",
        "ча́шка",
        "шарф",
        "шу́ба",
    ];
    let electives = [
        "платёжная систе́ма Вича́т",
        "Не́ за что!",
        "Как дела́?",
        "пешехо́дная у́лица",
    ];
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(words
                .map(|word| (71, word, false))
                .into_iter()
                .chain(electives.map(|word| (71, word, true))))
            && terms.iter().all(|term| {
                section
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == 71)
                    && term.related_form.as_deref()
                        == match term.word.as_str() {
                            "дешёвый" => Some("дёшево"),
                            "и́скренний" => Some("и́скренне"),
                            "те́сный" => Some("те́сно"),
                            "уда́чный" => Some("уда́чно"),
                            "у́зкий" => Some("у́зко"),
                            _ => None,
                        }
                    && term
                        .inflected_forms
                        .iter()
                        .all(|form| !form.trim().is_empty())
            })
            && ["cheap", "sincere", "tight", "successful", "narrow"]
                .iter()
                .all(|key| {
                    section.topics.iter().any(|row| {
                        row.printed_page == 71
                            && row.id == format!("ru.pep-senior-selective2-lesson3-word-form-{key}")
                    })
                }),
        "incomplete Russian selective volume 2 shopping vocabulary"
    );
    Ok(())
}

fn check_russian_selective2_leisure_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first = [
        "беспоко́иться",
        "везти́",
        "верну́ть",
        "вози́ть",
        "всеми́рный",
        "вчера́шний",
        "выполня́ть/вы́полнить",
        "гора́здо",
        "да́ча",
        "достопримеча́тельность",
        "за́втрашний",
        "значе́ние",
        "игру́шка",
        "ка́пля",
        "килогра́мм",
        "корреспонде́нт",
        "ло́шадь",
        "наоборо́т",
        "нести́",
        "носи́ть",
        "огоро́д",
        "о́тпуск",
        "пасси́вный",
    ];
    let second = [
        "по-друго́му",
        "поли́ция",
        "поня́тный",
        "привы́чка",
        "прови́нция",
        "санато́рий",
        "свети́ть",
        "сезо́н",
        "спи́сок",
        "спорти́вный",
        "студе́нт",
        "студе́нческий",
        "туале́т",
        "учёба",
        "храм",
        "худе́ть/похуде́ть",
        "шаг",
        "я́ркий",
        "я́щик",
    ];
    let elective = [
        "В чём де́ло?",
        "заключи́ть соглаше́ние",
        "одни́м сло́вом",
        "убира́ть му́сор",
    ];
    let expected = first
        .map(|word| (46, word, false))
        .into_iter()
        .chain(second.map(|word| (47, word, false)))
        .chain(elective.map(|word| (47, word, true)));
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && terms.iter().all(|term| {
                section
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == term.printed_page)
                    && term.related_form.as_deref()
                        == match term.word.as_str() {
                            "пасси́вный" => Some("пасси́вно"),
                            "поня́тный" => Some("поня́тно"),
                            "студе́нт" => Some("студе́нтка"),
                            "я́ркий" => Some("я́рко"),
                            _ => None,
                        }
                    && term
                        .inflected_forms
                        .iter()
                        .all(|form| !form.trim().is_empty())
            })
            && [
                (46, "passive"),
                (47, "clear"),
                (47, "student"),
                (47, "bright"),
            ]
            .into_iter()
            .all(|(page, form)| section.topics.iter().any(|row| {
                row.printed_page == page
                    && row.id == format!("ru.pep-senior-selective2-lesson2-word-form-{form}")
            }))
            && [
                ("везти́", ["везу́", "везёшь", "везу́т"]),
                ("вози́ть", ["вожу́", "во́зишь", "во́зят"]),
                ("нести́", ["несу́", "несёшь", "несу́т"]),
                ("носи́ть", ["ношу́", "но́сишь", "но́сят"]),
            ]
            .into_iter()
            .all(|(word, forms)| terms
                .iter()
                .any(|term| term.word == word && term.inflected_forms == forms)),
        "incomplete Russian selective volume 2 leisure vocabulary"
    );
    Ok(())
}

fn check_russian_selective2_sports_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let page_23 = [
        "бадминто́н",
        "бить",
        "волонтёр",
        "во́ля",
        "гимн",
        "гимна́стика",
        "горди́ться",
        "госуда́рственный",
        "госуда́рство",
        "здо́рово",
        "извиня́ть/извини́ть",
        "като́к",
        "коньки́",
        "кра́ткий",
        "ли́шний",
    ];
    let page_24 = [
        "маха́ть/махну́ть",
        "меда́ль",
        "напряжённый",
        "национа́льный",
        "неда́вно",
        "ноль или нуль",
        "океа́н",
        "о́пытный",
        "отка́зываться/отказа́ться",
        "пинг-по́нг",
        "поднима́ться/подня́ться",
        "по́льза",
        "пра́вда",
        "прои́грывать/проигра́ть",
        "ра́нний",
        "результа́т",
        "сохраня́ть/сохрани́ть",
        "спо́рить/поспо́рить",
        "ста́рость",
        "тайга́",
        "трениро́вка",
        "устра́ивать/устро́ить",
        "флаг",
        "чемпио́н",
        "шу́тка",
    ];
    let elective = [
        "боле́льщик",
        "кома́нда",
        "Лу́чше по́здно, чем никогда́!",
        "матч",
        "подде́рживать",
        "фигу́рное ката́ние",
    ];
    let expected = page_23
        .map(|word| (23, word, false))
        .into_iter()
        .chain(page_24.map(|word| (24, word, false)))
        .chain(elective.map(|word| (24, word, true)));
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && terms.iter().all(|term| {
                section
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == term.printed_page)
                    && term.related_form.as_deref()
                        == match term.word.as_str() {
                            "кра́ткий" => Some("кра́тко"),
                            "напряжённый" => Some("напряжённо"),
                            _ => None,
                        }
                    && term
                        .inflected_forms
                        .iter()
                        .all(|form| !form.trim().is_empty())
            })
            && terms.iter().any(|term| term.word == "маха́ть/махну́ть"
                && term.inflected_forms
                    == [
                        "машу́",
                        "ма́шешь",
                        "ма́шут",
                        "маха́ю",
                        "маха́ешь",
                        "маха́ют",
                        "махну́",
                        "махнёшь",
                        "махну́т"
                    ])
            && [
                (23, "ru.pep-senior-selective2-lesson1-word-form-short"),
                (24, "ru.pep-senior-selective2-lesson1-word-form-tense"),
            ]
            .into_iter()
            .all(|(page, topic)| section
                .topics
                .iter()
                .any(|row| row.printed_page == page && row.id == topic)),
        "incomplete Russian selective volume 2 sports vocabulary"
    );
    Ok(())
}

pub fn check_russian_senior_selective1(graph: &Catalog) -> Result<RussianSeniorSelectiveCoverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_SENIOR_SELECTIVE1_GUIDANCE)?;
    check_russian_senior_source(
        graph,
        &book,
        RussianSeniorBookSource {
            volume: "选择性必修第一册",
            source: RUSSIAN_SENIOR_SELECTIVE1_SOURCE,
            book_id: "b9f9e380-dc25-4acc-b9ff-5ebfdb53afaf",
            metadata_sha256: "e2d441719533832bf885377babc01dc2be8bb74520014c7e5680efa6cb84332d",
            image_stamp: "1787023141713",
            platform_page_count: 114,
        },
        104,
    )?;
    let (health, rest) = book
        .sections
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 1 art and literature lesson")?;
    let (art, rest) = rest
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 1 hobbies lesson")?;
    let (hobbies, rest) = rest
        .split_at_checked(RUSSIAN_SENIOR_SECTION_LABELS.len())
        .context("missing Russian selective volume 1 review")?;
    let (review, appendices) = rest
        .split_at_checked(7)
        .context("missing Russian selective volume 1 appendices")?;
    let mut placements = BTreeSet::new();
    let health_coverage = check_russian_selective1_health(graph, &book, health, &mut placements)?;
    let art_coverage = check_russian_selective1_art(graph, &book, art, &mut placements)?;
    let hobbies_coverage =
        check_russian_selective1_hobbies(graph, &book, hobbies, &mut placements)?;
    let review_coverage = check_russian_selective1_review(graph, &book, review, &mut placements)?;
    let (alphabetical_words, alphabetical_forms, thematic_entries) =
        check_russian_selective1_appendices(
            graph,
            &book,
            [health, art, hobbies, review],
            appendices,
            &mut placements,
        )?;
    check_russian_textbook_placements(graph, &book, RUSSIAN_SENIOR_SELECTIVE1_SOURCE, placements)?;
    Ok(RussianSeniorSelectiveCoverage {
        lessons: [
            health_coverage,
            art_coverage,
            hobbies_coverage,
            review_coverage,
        ],
        appendix_placements: appendices.iter().map(|section| section.topics.len()).sum(),
        alphabetical_words,
        alphabetical_forms,
        thematic_entries,
    })
}

fn check_russian_selective1_review<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    let [
        intro,
        grammar,
        listening,
        speaking,
        reading,
        writing,
        vocabulary,
    ] = sections
    else {
        anyhow::bail!("missing Russian selective volume 1 review sections");
    };
    let mut ids = Vec::with_capacity(sections.len());
    for (section, (title, pages, audio)) in sections.iter().zip([
        ("自测阶梯", [72, 72], 0),
        ("语法与词汇", [73, 78], 0),
        ("听力", [79, 79], 18),
        ("口语", [80, 80], 0),
        ("阅读", [81, 89], 0),
        ("写作", [89, 96], 0),
        ("课内词表", [96, 97], 0),
    ]) {
        let (section_ids, count) =
            check_russian_textbook_topics(graph, book, section, 11, placements)?;
        ensure!(
            section.chapter == format!("Уро́к 4 · Самопрове́рка · {title}")
                && section.unit == "第 4 课 · 自我检测"
                && section.printed_pages == pages
                && count == audio
                && (section.lesson_vocabulary.is_empty() == (title != "课内词表"))
                && section
                    .topics
                    .iter()
                    .map(|topic| topic.printed_page)
                    .collect::<BTreeSet<_>>()
                    .into_iter()
                    .eq(pages[0]..=pages[1]),
            "incomplete Russian selective review section {title}"
        );
        ids.push(section_ids);
    }

    let step_labels = [
        "Я не буду это делать.",
        "Я не умею это делать.",
        "Я хочу это сделать!",
        "Как мне это сделать?",
        "Я постараюсь...",
        "Я могу это сделать!",
        "Я это сделаю!",
        "Это же так просто!",
    ];
    ensure!(
        intro.review_groups.is_empty()
            && intro
                .review_steps
                .iter()
                .map(|step| step.heading.as_str())
                .eq(step_labels)
            && intro
                .review_steps
                .iter()
                .map(|step| step.topic.as_str())
                .collect::<BTreeSet<_>>()
                == ids[0]
            && intro
                .review_steps
                .iter()
                .all(|step| step.printed_page == 72),
        "invalid Russian selective review reflection steps",
    );

    let mut exercises = 0;
    let activities: [(&str, &[RussianSeniorActivityLayout]); 5] = [
        (
            "语法与词汇",
            &[
                (73, &[(73, 22), (74, 20), (75, 10)], Some(53)),
                (75, &[(75, 6), (76, 7)], Some(13)),
                (76, &[(76, 6), (77, 6)], Some(12)),
                (77, &[(77, 11)], Some(11)),
                (78, &[(78, 5)], Some(5)),
            ],
        ),
        ("听力", &[(79, &[(79, 3)], Some(3)), (79, &[(79, 3)], None)]),
        ("口语", &[(80, &[(80, 4)], None), (80, &[(80, 4)], None)]),
        (
            "阅读",
            &[
                (81, &[(82, 5)], Some(5)),
                (82, &[(83, 6)], Some(6)),
                (83, &[(83, 1), (84, 1)], None),
                (85, &[(85, 8)], Some(8)),
                (85, &[(87, 3)], None),
                (87, &[(88, 3)], None),
                (88, &[(88, 1), (89, 1)], Some(14)),
            ],
        ),
        (
            "写作",
            &[
                (89, &[(89, 1), (90, 1)], None),
                (90, &[(90, 7), (91, 7)], Some(14)),
                (91, &[(91, 3), (92, 3)], Some(6)),
                (92, &[(92, 6)], Some(6)),
                (92, &[(92, 6)], Some(6)),
                (93, &[(93, 4)], Some(4)),
                (93, &[(93, 4), (94, 1)], Some(5)),
                (94, &[(94, 8)], Some(16)),
                (94, &[(94, 2)], Some(2)),
                (95, &[(95, 3)], None),
                (96, &[(96, 13)], None),
            ],
        ),
    ];
    for ((section, section_ids), (title, layout)) in
        sections[1..].iter().zip(&ids[1..]).zip(activities)
    {
        let [group] = section.review_groups.as_slice() else {
            anyhow::bail!("missing Russian selective review group {title}");
        };
        let pages: Vec<_> = layout.iter().map(|&(page, _, _)| page).collect();
        ensure!(
            group.title == title
                && russian_exercises_match(&group.exercises, &pages, section_ids)
                && group
                    .exercises
                    .iter()
                    .zip(layout)
                    .all(|(exercise, &(_, parts, slots))| {
                        russian_subitems_match(exercise, parts, section)
                            && exercise.response_slots == slots
                    }),
            "invalid Russian selective review activities in {title}",
        );
        exercises += group.exercises.len();
    }

    let form_exercise = &grammar.review_groups[0].exercises[0];
    let double_blank = &form_exercise.subitems[49];
    ensure!(
        double_blank.response_slots == Some(2)
            && russian_exercise_parts_match(
                &double_blank.subitems,
                &[(75, 2)],
                &form_exercise.topics,
                grammar
            )
            && form_exercise
                .subitems
                .iter()
                .enumerate()
                .all(|(index, part)| {
                    index == 49 || (part.response_slots.is_none() && part.subitems.is_empty())
                })
            && [(21, 74), (23, 73)].into_iter().all(|(index, page)| {
                grammar.topics.iter().any(|row| {
                    row.id == form_exercise.subitems[index].topic && row.printed_page == page
                })
            }),
        "invalid Russian selective review cross-page options or double blank",
    );

    let home_dialogue = &listening.review_groups[0].exercises[1];
    ensure!(
        home_dialogue
            .subitems
            .iter()
            .zip([(6, Some(6)), (5, None), (4, Some(4))])
            .all(|(part, (count, slots))| {
                part.response_slots == slots
                    && russian_exercise_parts_match(
                        &part.subitems,
                        &[(79, count)],
                        &home_dialogue.topics,
                        listening,
                    )
            }),
        "incomplete Russian selective review listening prompts",
    );
    ensure!(
        speaking.review_groups[0].exercises[0]
            .subitems
            .iter()
            .all(|part| {
                part.minimum_sentences_per_speaker == Some(5)
                    && part.printed_label.as_deref() == Some(&format!("Ситуа́ция {}", part.number))
            }),
        "incomplete Russian selective review oral scenarios",
    );
    check_russian_selective1_review_reading(reading)?;
    check_russian_selective1_review_writing(writing)?;
    check_russian_selective1_review_wordlist(vocabulary)?;
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[78],
            &[79],
            &[80; 8],
            &[82, 83, 84, 84, 84, 84, 84, 87, 87, 87, 88, 88, 89],
            &[90, 91, 92, 92, 92, 93, 94, 94, 95, 95, 96],
            &[],
        ],
    )?;

    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening: ids[2].len(),
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective1_review_reading(section: &RussianTextbookSection) -> Result<()> {
    let exercises = &section.review_groups[0].exercises;
    let layouts = [
        (
            &exercises[2],
            &[(&[(83, 4), (84, 18)][..], Some(22)), (&[(84, 5)][..], None)][..],
        ),
        (
            &exercises[4],
            &[
                (&[(87, 3)][..], None),
                (&[(87, 2)][..], None),
                (&[][..], None),
            ][..],
        ),
        (
            &exercises[6],
            &[(&[(88, 10)][..], Some(10)), (&[(89, 4)][..], Some(4))][..],
        ),
    ];
    for (exercise, layout) in layouts {
        ensure!(
            exercise.subitems.len() == layout.len()
                && exercise
                    .subitems
                    .iter()
                    .zip(layout)
                    .all(|(part, &(pages, slots))| {
                        part.response_slots == slots
                            && russian_exercise_parts_match(
                                &part.subitems,
                                pages,
                                &exercise.topics,
                                section,
                            )
                    }),
            "invalid Russian selective review reading subtasks on printed page {}",
            exercise.printed_page,
        );
    }
    let positions = [
        "上排第 1 幅",
        "上排第 2 幅",
        "下排第 1 幅",
        "下排第 2 幅",
        "上排第 3 幅",
        "上排第 4 幅",
        "下排第 3 幅",
        "下排第 4 幅",
    ];
    ensure!(
        exercises[0].subitems.iter().take(4).all(|part| {
            section
                .topics
                .iter()
                .any(|row| row.id == part.topic && row.printed_page == 81)
        }) && exercises[3]
            .subitems
            .iter()
            .map(|part| part.printed_label.as_deref())
            .eq(positions.map(Some))
            && section.films.len() == 1
            && section.films.iter().all(|film| {
                film.printed_page == 83
                    && film.title == "Па́вел Корча́гин"
                    && film.production == "1956"
                    && film.reference == "https://gosfilmofond.ru/films/243062/"
                    && exercises[2].topics.contains(&film.topic)
            })
            && section
                .cultural_figures
                .iter()
                .map(|row| row.printed_page)
                .eq([83, 88, 89])
            && section.supporting_references.len() == 4
            && section.supporting_references.iter().all(|row| {
                row.reference.starts_with("https://")
                    && section.topics.iter().any(|topic| topic.id == row.topic)
            }),
        "missing Russian selective review reading source details",
    );
    Ok(())
}

fn check_russian_selective1_review_writing(section: &RussianTextbookSection) -> Result<()> {
    let exercises = &section.review_groups[0].exercises;
    let letter = &exercises[0];
    let boat = &exercises[9];
    ensure!(
        russian_exercise_parts_match(
            &letter.subitems[0].subitems,
            &[(89, 11)],
            &letter.topics,
            section
        ) && letter.subitems[1].response_slots == Some(4)
            && russian_exercise_parts_match(
                &letter.subitems[1].subitems,
                &[(90, 4)],
                &letter.topics,
                section
            )
            && exercises[7]
                .subitems
                .iter()
                .all(|part| part.response_slots == Some(2))
            && russian_exercise_parts_match(
                &boat.subitems[2].subitems,
                &[(95, 2)],
                &boat.topics,
                section
            ),
        "invalid Russian selective review letter, table or river puzzle",
    );

    let pieces = &section.jar_pieces;
    let inventory = &exercises[10].subitems;
    let matched: Vec<_> = pieces
        .iter()
        .filter_map(|row| row.letter.as_deref().map(|letter| (row.number, letter)))
        .collect();
    ensure!(
        pieces.len() == inventory.len()
            && pieces
                .iter()
                .zip(inventory)
                .enumerate()
                .all(|(index, (piece, part))| {
                    piece.number == index + 1
                        && piece.printed_page == 96
                        && piece.topic == part.topic
                        && !piece.description.trim().is_empty()
                })
            && matched
                == [
                    (1, "И"),
                    (2, "Б"),
                    (5, "В"),
                    (6, "Ж"),
                    (7, "Н"),
                    (10, "Е"),
                    (11, "А"),
                    (12, "К"),
                    (13, "З")
                ],
        "invalid Russian selective review jar pieces",
    );
    Ok(())
}

fn check_russian_selective1_review_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let expected = [
        (96, "апельси́н", false),
        (96, "биологи́ческий", false),
        (96, "бу́ква", false),
        (96, "влия́ние", false),
        (96, "где́-то", false),
        (96, "достава́ть/доста́ть", false),
        (96, "дружи́ться/подружи́ться", false),
        (96, "за́муж", false),
        (96, "зарубе́жный", false),
        (96, "кольцо́", false),
        (96, "лев", false),
        (96, "ли́ния", false),
        (97, "мо́крый", false),
        (97, "одея́ло", false),
        (97, "ока́зывать/оказа́ть", false),
        (97, "осе́нний", false),
        (97, "отли́чник", false),
        (97, "па́дать/упа́сть", false),
        (97, "перевози́ть/перевезти́", false),
        (97, "победи́тель", false),
        (97, "повсю́ду", false),
        (97, "приме́р", false),
        (97, "соверша́ть/соверши́ть", false),
        (97, "спуска́ться/спусти́ться", false),
        (97, "стари́к", false),
        (97, "сто́лько", false),
        (97, "судьба́", false),
        (97, "сухо́й", false),
        (97, "теря́ть/потеря́ть", false),
        (97, "улета́ть/улете́ть", false),
        (97, "урожа́й", false),
        (97, "у́стный", false),
        (97, "францу́зский", false),
        (97, "ци́фра", false),
        (97, "всё равно́", true),
        (97, "охо́та", true),
        (97, "всей душо́й", true),
        (97, "смея́ться над кем", true),
    ];
    let forms = BTreeMap::from([
        ("мо́крый", "мо́кро"),
        ("отли́чник", "отли́чница"),
        ("сухо́й", "су́хо"),
        ("у́стный", "у́стно"),
    ]);
    let words = &section.lesson_vocabulary;
    ensure!(
        section.review_groups.is_empty()
            && words
                .iter()
                .map(|row| (row.printed_page, row.word.as_str(), row.elective))
                .eq(expected)
            && words
                .iter()
                .map(|row| row.topic.as_str())
                .collect::<BTreeSet<_>>()
                .len()
                == words.len()
            && words
                .iter()
                .filter(|row| !row.inflected_forms.is_empty())
                .count()
                == 12
            && words.iter().all(|row| {
                row.related_form.as_deref() == forms.get(row.word.as_str()).copied()
                    && section.topics.iter().any(|topic| {
                        topic.id == row.topic && topic.printed_page == row.printed_page
                    })
            })
            && words.iter().any(|row| row.word == "перевози́ть/перевезти́"
                && row.inflected_forms.ends_with(&[
                    "перевёз".into(),
                    "перевезла́".into(),
                    "перевезло́".into(),
                    "перевезли́".into()
                ])),
        "invalid Russian selective self-check wordlist"
    );
    Ok(())
}

fn check_russian_selective1_appendices<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    lessons: [&[RussianTextbookSection]; 4],
    appendices: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<(usize, usize, usize)> {
    let (alphabetical, themes) = appendices
        .split_first()
        .context("missing Russian selective glossary")?;
    check_russian_appendix_section(alphabetical, "全册词汇表", "全册词汇表", [98, 101])?;
    let layouts = [
        ("人与自我 · 兴趣", [102, 102], [20, 0], [16, 4, 0], 7),
        ("人与自我 · 健康", [102, 102], [16, 0], [16, 0, 0], 0),
        ("人与社会 · 医疗、保健", [102, 103], [3, 16], [14, 2, 3], 0),
        (
            "人与社会 · 艺术、文化、文学",
            [103, 104],
            [40, 36],
            [71, 4, 1],
            14,
        ),
        ("人与自然 · 植物", [104, 104], [11, 0], [9, 1, 1], 1),
    ];
    let examples = [
        (102, "На что вы жа́луетесь?"),
        (103, "Врач спас жизнь больно́му."),
        (103, "Опера́ция удала́сь."),
        (104, "Изве́стный режиссёр снял э́тот фильм."),
        (104, "Не́которые дере́вья расту́т о́чень ме́дленно."),
    ];
    check_russian_senior_themes(themes, &layouts, &examples)?;
    for section in appendices {
        let (_, listening) = check_russian_textbook_topics(graph, book, section, 11, placements)?;
        ensure!(
            listening == 0,
            "unexpected listening in Russian selective glossary"
        );
        let mut headwords = BTreeSet::new();
        for row in &section.thematic_vocabulary {
            match row.kind {
                RussianThematicTermKind::Headword => {
                    ensure!(
                        row.headword.is_none() && headwords.insert(row.item.as_str()),
                        "invalid Russian selective vocabulary headword {}",
                        row.item
                    );
                }
                RussianThematicTermKind::Collocation | RussianThematicTermKind::Example => {
                    ensure!(
                        row.headword
                            .as_deref()
                            .is_some_and(|word| headwords.contains(word)),
                        "missing preceding Russian selective headword for {}",
                        row.item
                    );
                }
            }
        }
    }

    let mut indexed: BTreeMap<_, _> = (1_u8..)
        .zip(lessons)
        .flat_map(|(lesson, sections)| {
            sections.iter().flat_map(move |section| {
                section
                    .lesson_vocabulary
                    .iter()
                    .filter(|term| !term.elective)
                    .map(move |term| (term.topic.as_str(), (lesson, term)))
            })
        })
        .collect();
    let mut pages = BTreeMap::new();
    let mut placed = BTreeSet::new();
    let mut forms = 0;
    for entry in &alphabetical.appendix_vocabulary {
        let (lesson, term) = indexed
            .remove(entry.topic.as_str())
            .with_context(|| format!("unknown Russian selective glossary term {}", entry.word))?;
        ensure!(
            entry.word == term.word
                && entry.lesson == lesson
                && entry.printed_lesson == Some(lesson)
                && entry.lesson_printed_page == term.printed_page
                && entry.related_form.as_ref().map(|form| form.form.as_str())
                    == term.related_form.as_deref()
                && !entry.elective
                && !entry.proper
                && !entry.starred
                && !entry.thematic
                && placed.insert((entry.topic.as_str(), entry.printed_page)),
            "invalid Russian selective glossary source for {}",
            entry.word,
        );
        *pages.entry(entry.printed_page).or_insert(0) += 1;
        if let Some(form) = &entry.related_form {
            ensure!(
                placed.insert((form.topic.as_str(), entry.printed_page)),
                "duplicate Russian selective related form {}",
                form.form
            );
            forms += 1;
        }
    }
    ensure!(
        indexed.is_empty()
            && pages
                .into_iter()
                .eq([(98, 36), (99, 42), (100, 51), (101, 29)])
            && forms == 11
            && placed
                == alphabetical
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian selective alphabetical index",
    );
    Ok((
        alphabetical.appendix_vocabulary.len(),
        forms,
        themes.iter().map(|s| s.thematic_vocabulary.len()).sum(),
    ))
}

fn check_russian_selective1_health<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Здоро́вье",
        "第 1 课 · 健康",
        [[1, 1], [2, 2], [3, 12], [13, 15], [16, 19], [19, 20]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior selective volume 1 health sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[(2, 2)], Some(8)), (2, &[(2, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (3, &[], None),
                (4, &[(4, 7)], None),
                (5, &[(5, 5)], None),
                (5, &[], None),
                (5, &[(6, 4)], None),
                (6, &[], None),
                (7, &[(7, 10)], Some(13)),
                (7, &[], None),
                (8, &[], Some(2)),
                (8, &[], Some(6)),
                (9, &[], None),
                (11, &[(11, 3)], None),
                (11, &[(12, 4)], Some(4)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[(13, &[(13, 5)], Some(6)), (15, &[(15, 6)], None)],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (16, &[(16, 10)], Some(10)),
                (16, &[(16, 5)], Some(5)),
                (16, &[(17, 7)], None),
                (17, &[], None),
                (18, &[(18, 7)], Some(7)),
                (18, &[], None),
                (19, &[], None),
                (19, &[], Some(1)),
                (19, &[], None),
            ],
        ),
    ])?;
    let nested = [
        (
            prep,
            &prep.before_class[0],
            &[4, 4][..],
            &[Some(4), Some(4)][..],
        ),
        (
            class,
            &class.classroom_exercises[6],
            &[2, 2, 0, 0, 2, 0, 0, 0, 0, 0][..],
            &[
                Some(2),
                Some(2),
                Some(1),
                Some(1),
                Some(2),
                Some(1),
                Some(1),
                Some(1),
                Some(1),
                Some(1),
            ][..],
        ),
        (
            class,
            &class.classroom_exercises[11],
            &[4, 4, 0][..],
            &[Some(4), Some(4), None][..],
        ),
        (
            reading,
            &reading.reading_exercises[0],
            &[0, 2, 0, 0, 0][..],
            &[Some(1), Some(2), Some(1), Some(1), Some(1)][..],
        ),
        (
            reading,
            &reading.reading_exercises[1],
            &[6, 0, 2, 4, 0, 0][..],
            &[Some(6), None, None, None, None, None][..],
        ),
    ];
    for (section, group, child_counts, slots) in nested {
        for (part, (&count, &slots)) in group.subitems.iter().zip(child_counts.iter().zip(slots)) {
            ensure!(
                part.response_slots == slots
                    && russian_exercise_parts_match(
                        &part.subitems,
                        &[(part.printed_page, count)],
                        &group.topics,
                        section,
                    ),
                "invalid Russian selective health response slots in {}",
                section.chapter,
            );
        }
    }
    let class_ids = class.topics.iter().map(|row| row.id.as_str()).collect();
    ensure!(
        russian_exercises_match(&class.dialogue_exercises, &[10], &class_ids)
            && class.dialogue_exercises[0].topics.iter().all(|id| {
                class
                    .topics
                    .iter()
                    .any(|row| row.id == *id && (10..=11).contains(&row.printed_page))
            }),
        "missing cross-page Russian selective health dialogue"
    );

    check_russian_selective1_health_wordlist(vocabulary)?;
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[2],
            &[3, 4, 5, 7, 9, 11, 12],
            &[15, 15],
            &[17, 18, 18, 19],
            &[],
        ],
    )?;
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[1, 1, 1][..]),
            (prep, 0, &[][..]),
            (class, 14, &[3, 3, 5, 6, 6, 6, 6, 6, 7, 7, 7][..]),
            (reading, 4, &[13, 13, 13, 13, 14, 14][..]),
            (optional, 5, &[16][..]),
            (vocabulary, 0, &[][..]),
        ],
        placements,
    )?;
    ensure!(
        sections
            .iter()
            .flat_map(|section| &section.topics)
            .map(|row| row.printed_page)
            .collect::<BTreeSet<_>>()
            .into_iter()
            .eq(1..=20),
        "incomplete Russian selective health printed page coverage"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective1_observations<const N: usize>(
    sections: &[RussianTextbookSection],
    expected: [&[u16]; N],
) -> Result<()> {
    ensure!(
        sections.len() == N,
        "incomplete Russian selective classroom observation sections"
    );
    for (section, pages) in sections.iter().zip(expected) {
        let mut seen = BTreeSet::new();
        ensure!(
            section
                .observation_tasks
                .iter()
                .map(|task| task.printed_page)
                .eq(pages.iter().copied())
                && section.observation_tasks.iter().all(|task| {
                    task.observation.age_range.is_none()
                        && [
                            &task.observation.activity,
                            &task.observation.look_for,
                            &task.observation.support,
                        ]
                        .into_iter()
                        .all(|value| !value.trim().is_empty())
                        && seen.insert(task.topic.as_str())
                        && section.topics.iter().any(|row| {
                            row.id == task.topic && row.printed_page == task.printed_page
                        })
                }),
            "missing Russian selective classroom observation in {}",
            section.chapter,
        );
    }
    Ok(())
}

fn check_russian_selective1_health_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first_page = [
        "апте́ка",
        "витами́н",
        "боро́ться",
        "выздора́вливать/вы́здороветь",
        "вызыва́ть/вы́звать",
        "го́рло",
        "го́рький",
        "гру́ппа",
        "душ",
        "жа́ловаться/пожа́ловаться",
        "желу́док",
        "живо́т",
        "зави́довать/позави́довать",
        "карма́н",
        "ка́шель",
        "лека́рство",
        "лече́ние",
        "лимо́н",
        "масса́ж",
        "медици́на",
    ];
    let second_page = [
        "мёд",
        "мирово́й",
        "назва́ние",
        "на́сморк",
        "необходи́мо",
        "обраща́ться/обрати́ться",
        "поликли́ника",
        "поправля́ться/попра́виться",
        "поря́док",
        "пра́ктика",
        "пре́жний",
        "при",
        "простужа́ться/простуди́ться",
        "ра́зница",
        "сове́товать/посове́товать",
        "солёный",
        "специали́ст",
        "спина́",
        "трава́",
        "уха́живать",
        "у́хо",
        "хвали́ть/похвали́ть",
    ];
    let elective = [
        "в том числе́",
        "ока́зывать/оказа́ть глубо́кое влия́ние на кого́-что",
        "медици́нское обслу́живание",
        "Ничего́ стра́шного.",
        "ско́рая по́мощь",
        "стоя́ть в о́череди",
        "Не кури́ть!",
        "В здоро́вом те́ле — здоро́вый дух.",
    ];
    let expected = [
        (19, &first_page[..], false),
        (20, &second_page[..], false),
        (20, &elective[..], true),
    ]
    .into_iter()
    .flat_map(|(page, words, elective)| words.iter().map(move |word| (page, *word, elective)));
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && terms
                .iter()
                .map(|term| term.topic.as_str())
                .collect::<BTreeSet<_>>()
                .len()
                == terms.len()
            && terms.iter().all(|term| {
                section
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == term.printed_page)
                    && term.related_form.as_deref() == (term.word == "го́рький").then_some("го́рько")
                    && term
                        .inflected_forms
                        .iter()
                        .all(|form| !form.trim().is_empty())
            })
            && section.topics.iter().any(|row| row.id
                == "ru.pep-senior-selective1-lesson1-form-bitter-adverb"
                && row.printed_page == 19)
            && terms
                .iter()
                .filter(|term| !term.inflected_forms.is_empty())
                .count()
                == 14
            && terms.iter().any(|term| {
                term.word == "сове́товать/посове́товать"
                    && term.inflected_forms
                        == [
                            "сове́тую",
                            "сове́туешь",
                            "сове́туют",
                            "посове́тую",
                            "посове́туешь",
                            "посове́туют",
                        ]
            }),
        "incomplete Russian selective health lesson vocabulary"
    );
    Ok(())
}

fn check_russian_selective1_art<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · Иску́сство и литерату́ра",
        "第 2 课 · 艺术与文学",
        [[21, 21], [22, 22], [22, 37], [37, 41], [41, 45], [45, 46]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior selective volume 1 art sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(22, &[(22, 2)], Some(4)), (22, &[(22, 4)], None)],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (22, &[(23, 3)], None),
                (24, &[(24, 4)], Some(4)),
                (25, &[(25, 4)], Some(4)),
                (26, &[(26, 4)], Some(4)),
                (27, &[(27, 3)], Some(3)),
                (27, &[(27, 8)], Some(8)),
                (28, &[(28, 6)], Some(6)),
                (29, &[(29, 3)], None),
                (30, &[(30, 5)], Some(5)),
                (31, &[(31, 8)], Some(8)),
                (31, &[(31, 6)], Some(6)),
                (31, &[(31, 1), (32, 2)], None),
                (33, &[(33, 6)], Some(6)),
                (34, &[(34, 7)], Some(7)),
                (35, &[(35, 3)], None),
                (36, &[(36, 4)], Some(4)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (37, &[(37, 2)], Some(2)),
                (37, &[(37, 5)], Some(5)),
                (39, &[(39, 1), (40, 3), (41, 2)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (41, &[], None),
                (41, &[(41, 12), (42, 7)], Some(19)),
                (42, &[(42, 6)], Some(6)),
                (42, &[(42, 2)], None),
                (43, &[(43, 2)], Some(2)),
                (43, &[(43, 4)], None),
                (44, &[], None),
                (44, &[(44, 6)], Some(6)),
                (45, &[], None),
            ],
        ),
    ])?;

    let class_ids = class.topics.iter().map(|row| row.id.as_str()).collect();
    ensure!(
        russian_exercises_match(&class.dialogue_exercises, &[34], &class_ids)
            && class.dialogue_exercises[0].topics.len() == 6
            && class.dialogue_exercises[0].topics.iter().all(|id| {
                class
                    .topics
                    .iter()
                    .any(|row| row.id == *id && (34..=35).contains(&row.printed_page))
            }),
        "missing Russian selective art dialogue evidence",
    );
    let subgroups = [
        (
            prep,
            &prep.before_class[0],
            &[(&[(22, 2)][..], Some(2)), (&[(22, 2)][..], Some(2))][..],
        ),
        (
            class,
            &class.classroom_exercises[7],
            &[
                (&[(29, 5)][..], None),
                (&[(29, 4)][..], None),
                (&[(29, 4)][..], None),
            ][..],
        ),
        (
            class,
            &class.classroom_exercises[11],
            &[
                (&[(32, 4)][..], Some(4)),
                (&[(32, 3)][..], Some(3)),
                (&[(32, 3)][..], Some(3)),
            ][..],
        ),
        (
            class,
            &class.classroom_exercises[14],
            &[
                (&[(35, 6)][..], Some(6)),
                (&[(35, 6)][..], Some(11)),
                (&[][..], None),
            ][..],
        ),
        (
            reading,
            &reading.reading_exercises[2],
            &[
                (&[(39, 5)][..], Some(5)),
                (&[][..], None),
                (&[(40, 2)][..], None),
                (&[(40, 5)][..], None),
                (&[][..], None),
                (&[][..], None),
            ][..],
        ),
        (
            optional,
            &optional.after_class[3],
            &[(&[(42, 7)][..], Some(7)), (&[(42, 2), (43, 3)][..], None)][..],
        ),
    ];
    for (section, group, layout) in subgroups {
        ensure!(
            group
                .subitems
                .iter()
                .zip(layout)
                .all(|(part, &(pages, slots))| {
                    part.response_slots == slots
                        && russian_exercise_parts_match(
                            &part.subitems,
                            pages,
                            &group.topics,
                            section,
                        )
                }),
            "invalid Russian selective art subgroups in {}",
            section.chapter,
        );
    }
    let dialogue = &class.classroom_exercises[14];
    ensure!(
        dialogue.subitems[1]
            .subitems
            .iter()
            .enumerate()
            .all(|(index, part)| {
                let count = if index < 5 { 2 } else { 1 };
                part.response_slots == Some(count)
                    && russian_exercise_parts_match(
                        &part.subitems,
                        &[(35, if count > 1 { count } else { 0 })],
                        &dialogue.topics,
                        class,
                    )
            }),
        "invalid Russian selective art dialogue response slots",
    );
    let survey_quality = &reading.reading_exercises[2].subitems[2].subitems[1];
    ensure!(
        survey_quality.response_slots == Some(6)
            && russian_exercise_parts_match(
                &survey_quality.subitems,
                &[(40, 6)],
                &reading.reading_exercises[2].topics,
                reading,
            ),
        "missing qualities table in Russian selective art reading",
    );

    check_russian_selective1_art_tables(class)?;
    check_russian_selective1_art_wordlist(vocabulary)?;
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[22],
            &[23, 25, 27, 29, 32, 33, 34, 35, 36],
            &[40, 41, 41],
            &[43, 45],
            &[],
        ],
    )?;
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[21, 21, 21][..]),
            (prep, 0, &[][..]),
            (class, 7, &[23, 23, 23, 23, 26, 26, 26][..]),
            (
                reading,
                5,
                &[37, 37, 37, 37, 37, 37, 37, 38, 38, 38, 38, 39][..],
            ),
            (optional, 2, &[][..]),
            (vocabulary, 0, &[][..]),
        ],
        placements,
    )?;
    ensure!(
        sections
            .iter()
            .flat_map(|section| &section.topics)
            .map(|row| row.printed_page)
            .collect::<BTreeSet<_>>()
            .into_iter()
            .eq(21..=46),
        "missing Russian selective art printed pages",
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective1_hobbies<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Интере́сы и увлече́ния",
        "第 3 课 · 兴趣与爱好",
        [[47, 47], [48, 48], [48, 62], [62, 65], [66, 70], [70, 71]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior selective volume 1 hobbies sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(48, &[(48, 2)], Some(6)), (48, &[(48, 4)], Some(4))],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (48, &[(49, 3)], None),
                (50, &[(50, 7)], Some(7)),
                (50, &[(50, 1), (51, 1)], None),
                (51, &[(51, 6)], Some(6)),
                (51, &[(51, 1), (52, 3)], None),
                (52, &[(52, 6)], Some(5)),
                (53, &[(53, 6)], Some(6)),
                (53, &[(53, 2), (54, 2)], None),
                (54, &[(54, 6), (55, 1)], None),
                (55, &[(55, 4)], Some(4)),
                (56, &[(56, 6)], Some(6)),
                (57, &[(57, 9)], Some(8)),
                (58, &[(58, 4)], Some(4)),
                (58, &[(58, 3)], None),
                (60, &[(60, 3)], None),
                (61, &[(61, 7)], Some(7)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (62, &[(62, 4)], Some(4)),
                (62, &[(62, 5)], Some(5)),
                (64, &[(64, 4), (65, 1)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (66, &[(66, 9)], Some(9)),
                (66, &[(66, 2), (67, 2)], Some(14)),
                (67, &[(67, 2)], None),
                (67, &[(67, 4)], Some(4)),
                (68, &[(68, 3)], None),
                (68, &[(68, 3)], None),
                (69, &[(69, 4)], None),
                (70, &[(70, 3)], None),
            ],
        ),
    ])?;
    let class_ids = class.topics.iter().map(|row| row.id.as_str()).collect();
    ensure!(
        russian_exercises_match(&class.dialogue_exercises, &[58], &class_ids)
            && class.dialogue_exercises[0].topics.len() == 4
            && russian_subitems_match(&class.dialogue_exercises[0], &[(59, 3)], class),
        "missing Russian selective hobbies birthday dialogue",
    );

    let nested = [
        (
            prep,
            &prep.before_class[0],
            &[(48, 3, Some(3)), (48, 3, Some(3))][..],
        ),
        (
            class,
            &class.classroom_exercises[2],
            &[(50, 3, Some(3)), (51, 3, Some(3))][..],
        ),
        (
            class,
            &class.classroom_exercises[7],
            &[
                (53, 3, Some(3)),
                (53, 3, Some(3)),
                (54, 3, Some(3)),
                (54, 3, Some(3)),
            ][..],
        ),
        (
            class,
            &class.classroom_exercises[14],
            &[(60, 4, Some(4)), (60, 8, Some(8)), (60, 0, None)][..],
        ),
        (
            optional,
            &optional.after_class[1],
            &[
                (66, 5, Some(4)),
                (66, 4, Some(4)),
                (67, 3, Some(3)),
                (67, 3, Some(3)),
            ][..],
        ),
        (
            optional,
            &optional.after_class[5],
            &[(68, 3, None), (68, 6, None), (68, 5, None)][..],
        ),
    ];
    for (section, group, expected) in nested {
        ensure!(
            group.subitems.len() == expected.len()
                && group
                    .subitems
                    .iter()
                    .zip(expected)
                    .all(|(part, &(page, count, slots))| {
                        part.response_slots == slots
                            && russian_exercise_parts_match(
                                &part.subitems,
                                &[(page, count)],
                                &group.topics,
                                section,
                            )
                    }),
            "invalid Russian selective hobbies exercise subdivisions on printed page {}",
            group.printed_page,
        );
    }
    let article = &reading.reading_exercises[2];
    let reading_clozes = &article.subitems[2];
    ensure!(
        reading_clozes.response_slots == Some(9)
            && russian_exercise_parts_match(
                &reading_clozes.subitems,
                &[(64, 3)],
                &article.topics,
                reading
            )
            && reading_clozes
                .subitems
                .iter()
                .zip([2, 3, 4])
                .all(|(part, count)| {
                    part.response_slots == Some(count)
                        && russian_exercise_parts_match(
                            &part.subitems,
                            &[(64, count)],
                            &article.topics,
                            reading,
                        )
                }),
        "invalid Russian selective hobbies reading cloze layout",
    );
    check_russian_selective1_hobbies_tables(book, class, optional)?;
    check_russian_selective1_hobbies_wordlist(vocabulary)?;
    check_russian_selective1_observations(
        sections,
        [
            &[],
            &[48],
            &[49, 50, 52, 52, 54, 55, 57, 58, 60, 61],
            &[64, 65],
            &[68, 69, 70],
            &[],
        ],
    )?;
    let listening = check_russian_senior_topics(
        graph,
        book,
        11,
        [
            (intro, 0, &[47, 47]),
            (prep, 0, &[]),
            (
                class,
                11,
                &[
                    49, 49, 49, 49, 49, 49, 49, 49, 49, 56, 56, 56, 56, 56, 56, 56, 56, 58, 58, 58,
                ],
            ),
            (reading, 6, &[62, 63]),
            (optional, 6, &[]),
            (vocabulary, 0, &[]),
        ],
        placements,
    )?;
    ensure!(
        sections
            .iter()
            .flat_map(|section| &section.topics)
            .map(|row| row.printed_page)
            .collect::<BTreeSet<_>>()
            .into_iter()
            .eq(47..=71),
        "missing Russian selective hobbies printed pages",
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_selective1_hobbies_tables(
    book: &RussianTextbook,
    class: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let cards = &class.biographical_cards;
    ensure!(
        cards.iter().map(|row| (row.name.as_str(), row.during)).eq([
            ("罗蒙诺索夫", [1711, 1765]),
            ("鲁迅", [1881, 1936]),
            ("齐白石", [1864, 1957]),
            ("巴金", [1904, 2005]),
            ("郭沫若", [1892, 1978]),
            ("马雅可夫斯基", [1893, 1930]),
            ("拉赫玛尼诺夫", [1873, 1943]),
            ("门捷列夫", [1834, 1907]),
            ("契诃夫", [1860, 1904]),
        ]) && class.cultural_figures.len() == cards.len()
            && cards
                .iter()
                .zip(&class.cultural_figures)
                .all(|(card, figure)| {
                    card.printed_page == 57
                        && figure.printed_page == 57
                        && card.name == figure.name
                        && card.russian_name == figure.russian_name
                        && !card.russian_name.trim().is_empty()
                        && !card.occupation.trim().is_empty()
                        && !card.interests.is_empty()
                        && card.interests.iter().all(|item| !item.trim().is_empty())
                        && card.topic == figure.topic
                        && book.facsimile_pages.get(&57) == Some(&figure.reference)
                        && class
                            .topics
                            .iter()
                            .any(|row| row.id == card.topic && row.printed_page == 57)
                }),
        "invalid Russian selective hobbies biographical cards",
    );

    let survey = &optional.survey_results;
    let report = &optional.after_class[5];
    let expected = [
        (&[10, 59, 31][..], &["А", "Б", "В"][..]),
        (
            &[20, 30, 15, 10, 5, 20][..],
            &["А", "Б", "В", "Г", "Д", "Е"][..],
        ),
        (&[8, 37, 10, 30, 15][..], &["А", "Б", "В", "Г", "Д"][..]),
    ];
    let rows = report.subitems.iter().enumerate().zip(expected).flat_map(
        |((index, part), (amounts, options))| {
            part.subitems
                .iter()
                .zip(amounts.iter().zip(options))
                .map(move |(part, (&percent, &option))| (index + 1, option, percent, part))
        },
    );
    ensure!(
        survey.len() == 14
            && survey
                .iter()
                .zip(rows)
                .all(|(row, (question, option, percent, part))| {
                    row.printed_page == 68
                        && usize::from(row.question) == question
                        && row.percent == percent
                        && row.option == option
                        && part.printed_label.as_deref() == Some(option)
                        && row.topic == part.topic
                        && !row.label.trim().is_empty()
                }),
        "invalid Russian selective hobbies survey rows",
    );

    let matching = &optional.after_class[1];
    let scoring = optional
        .sentence_self_check
        .as_ref()
        .context("missing Russian selective hobbies sentence self-check")?;
    ensure!(
        scoring.printed_page == 66
            && matching.response_slots == Some(scoring.response_slots)
            && matching.subitems[0].subitems[0].printed_label.as_deref() == Some("示例")
            && scoring
                .example_counts
                .iter()
                .map(|row| (row.correct, row.label.as_str()))
                .eq([(14, "отли́чно"), (11, "хорошо́"), (7, "на́до лу́чше стара́ться")])
            && scoring.example_counts.iter().all(|row| {
                matching.topics.contains(&row.topic)
                    && optional
                        .topics
                        .iter()
                        .any(|topic| topic.id == row.topic && topic.printed_page == 66)
            }),
        "invalid Russian selective hobbies sentence self-check examples",
    );
    Ok(())
}

fn check_russian_selective1_hobbies_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let expected = [
        (70, "анекдо́т", false),
        (70, "бесе́да", false),
        (70, "блог", false),
        (70, "волне́ние", false),
        (70, "достиже́ние", false),
        (70, "дыша́ть", false),
        (70, "еди́нственный", false),
        (70, "жени́ться", false),
        (71, "жи́тель", false),
        (71, "заблуди́ться", false),
        (71, "зверь", false),
        (71, "зда́ние", false),
        (71, "кла́ссика", false),
        (71, "кру́пный", false),
        (71, "ку́кла", false),
        (71, "лечи́ть/вы́лечить", false),
        (71, "лиса́", false),
        (71, "лист", false),
        (71, "окружа́ющий", false),
        (71, "орке́стр", false),
        (71, "перево́д", false),
        (71, "пиани́но", false),
        (71, "повыша́ть/повы́сить", false),
        (71, "под", false),
        (71, "поли́тика", false),
        (71, "посеща́ть/посети́ть", false),
        (71, "приходи́ться/прийти́сь", false),
        (71, "секрета́рь", false),
        (71, "симфо́ния", false),
        (71, "слон", false),
        (71, "смог", false),
        (71, "сце́на", false),
        (71, "техни́ческий", false),
        (71, "ужа́сный", false),
        (71, "хи́трый", false),
        (71, "хо́бби", false),
        (71, "храни́ть", false),
        (71, "энциклопе́дия", false),
        (71, "дога́дываться/догада́ться", true),
        (71, "и́менно", true),
        (71, "коллекциони́ровать", true),
        (71, "колле́кция", true),
        (71, "Третьяко́вская галере́я", true),
    ];
    let related = BTreeMap::from([
        ("кру́пный", "кру́пно"),
        ("ужа́сный", "ужа́сно"),
        ("хи́трый", "хи́тро"),
    ]);
    let terms = &section.lesson_vocabulary;
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && terms
                .iter()
                .map(|term| term.topic.as_str())
                .collect::<BTreeSet<_>>()
                .len()
                == terms.len()
            && terms.iter().all(|term| {
                term.related_form.as_deref() == related.get(term.word.as_str()).copied()
                    && section
                        .topics
                        .iter()
                        .any(|row| row.id == term.topic && row.printed_page == term.printed_page)
            })
            && terms
                .iter()
                .filter(|term| !term.inflected_forms.is_empty())
                .count()
                == 10
            && terms.iter().any(|term| {
                term.word == "посеща́ть/посети́ть"
                    && term.inflected_forms
                        == [
                            "посеща́ю",
                            "посеща́ешь",
                            "посеща́ют",
                            "посещу́",
                            "посети́шь",
                            "посетя́т",
                        ]
            }),
        "invalid Russian selective hobbies lesson vocabulary",
    );
    Ok(())
}

fn check_russian_selective1_art_tables(section: &RussianTextbookSection) -> Result<()> {
    let located = |id: &str, page| {
        section
            .topics
            .iter()
            .any(|row| row.id == id && row.printed_page == page)
    };
    let surveys = [
        (1, "А", 27),
        (1, "Б", 24),
        (1, "В", 24),
        (1, "Г", 17),
        (1, "Д", 8),
        (2, "А", 35),
        (2, "Б", 38),
        (2, "В", 14),
        (2, "Г", 13),
        (3, "А", 60),
        (3, "Б", 13),
        (3, "В", 17),
        (3, "Г", 10),
    ];
    ensure!(
        section
            .survey_results
            .iter()
            .map(|row| (row.question, row.option.as_str(), row.percent))
            .eq(surveys)
            && section
                .survey_results
                .iter()
                .enumerate()
                .all(|(index, row)| {
                    let group =
                        &section.classroom_exercises[7].subitems[usize::from(row.question - 1)];
                    row.printed_page == 29
                        && !row.label.trim().is_empty()
                        && located(&row.topic, row.printed_page)
                        && group.subitems[index - [0, 5, 9][usize::from(row.question - 1)]].topic
                            == row.topic
                }),
        "incomplete Russian selective art survey source rows"
    );
    ensure!(
        section
            .repertoire
            .iter()
            .map(|row| {
                (
                    row.weekday.as_str(),
                    row.date.as_str(),
                    row.composer.as_str(),
                    row.title.as_str(),
                    row.genre.as_str(),
                )
            })
            .eq([
                (
                    "понеде́льник",
                    "22 октября́",
                    "П. И. Чайко́вский",
                    "Евге́ний Оне́гин",
                    "о́пера"
                ),
                (
                    "среда́",
                    "24 октября́",
                    "М. И. Гли́нка",
                    "Ива́н Суса́нин",
                    "о́пера"
                ),
                (
                    "четве́рг",
                    "25 октября́",
                    "П. И. Чайко́вский",
                    "Лебеди́ное о́зеро",
                    "бале́т"
                ),
            ])
            && section
                .repertoire
                .iter()
                .all(|row| row.printed_page == 27 && located(&row.topic, 27)),
        "incomplete Russian selective art repertoire"
    );
    let log_rows = [
        ("в про́шлом году́", "Мать", "М. Го́рький"),
        ("неда́вно", "А зо́ри здесь ти́хие…", "Б. Л. Васи́льев"),
        ("в э́том году́", "Сон в кра́сном те́реме", "Ца́о Сюэци́нь"),
        ("ле́том", "Троеца́рствие", "Ло Гуаньчжу́н"),
        ("во вре́мя кани́кул", "Путеше́ствие на За́пад", "У Чэнъэ́нь"),
        ("в э́том ме́сяце", "Как закаля́лась сталь", "Н. А. Остро́вский"),
        ("в выходны́е", "Три сестры́", "А. П. Че́хов"),
    ];
    ensure!(
        section
            .reading_log
            .iter()
            .map(|row| (row.time.as_str(), row.title.as_str(), row.author.as_str()))
            .eq(log_rows)
            && section
                .reading_log
                .iter()
                .all(|row| row.printed_page == 34 && located(&row.topic, 34)),
        "incomplete Russian selective art reading log"
    );
    Ok(())
}

fn check_russian_selective1_art_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first_page = [
        "афи́ша",
        "балери́на",
        "бле́дный",
        "быт",
        "бытово́й",
        "век",
        "вкус",
        "вуз",
        "вы́сший",
        "жена́тый",
        "жи́вопись",
        "замеча́тельный",
        "за́мужем",
        "зри́тель",
        "класси́ческий",
        "кото́рый",
    ];
    let second_page = [
        "любова́ться",
        "мультфи́льм",
        "о́пера",
        "основно́й",
        "отходи́ть/отойти́",
        "певе́ц",
        "пейза́ж",
        "переса́дка",
        "подава́ть/пода́ть",
        "пожа́р",
        "по́лдень",
        "портре́т",
        "посети́тель",
        "поэ́т",
        "режиссёр",
        "роль",
        "середи́на",
        "си́ла",
        "слу́шатель",
        "спекта́кль",
        "стака́н",
        "сцена́рий",
        "та́нец",
        "телесериа́л",
        "тро́гать/тро́нуть",
        "фестива́ль",
        "шёлк",
        "экскурсово́д",
    ];
    let expected = first_page
        .iter()
        .map(|word| (45, *word, false))
        .chain(second_page.iter().map(|word| (46, *word, false)))
        .chain([(46, "Ну что ж (же).", true)]);
    let terms = &section.lesson_vocabulary;
    let forms = BTreeMap::from([
        ("бле́дный", "бле́дно"),
        ("замеча́тельный", "замеча́тельно"),
        ("певе́ц", "певи́ца"),
    ]);
    ensure!(
        terms
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && terms
                .iter()
                .map(|term| term.topic.as_str())
                .collect::<BTreeSet<_>>()
                .len()
                == terms.len()
            && terms.iter().all(|term| {
                section
                    .topics
                    .iter()
                    .any(|row| row.id == term.topic && row.printed_page == term.printed_page)
                    && term.related_form.as_deref() == forms.get(term.word.as_str()).copied()
            })
            && terms
                .iter()
                .filter(|term| !term.inflected_forms.is_empty())
                .count()
                == 8
            && terms
                .iter()
                .find(|term| term.word == "подава́ть/пода́ть")
                .is_some_and(|term| {
                    term.inflected_forms
                        == [
                            "подаю́",
                            "подаёшь",
                            "подаю́т",
                            "пода́м",
                            "пода́шь",
                            "пода́ст",
                            "пода́дим",
                            "пода́дите",
                            "пода́дут",
                            "по́дал",
                            "пода́л",
                            "подала́",
                            "по́дало",
                            "пода́ло",
                            "по́дали",
                        ]
                })
            && ["pale", "wonderful", "singer"]
                .into_iter()
                .zip([45, 45, 46])
                .all(|(key, page)| {
                    section.topics.iter().any(|row| {
                        row.printed_page == page
                            && row.id == format!("ru.pep-senior-selective1-lesson2-word-form-{key}")
                    })
                }),
        "incomplete Russian selective art lesson vocabulary"
    );
    Ok(())
}

fn check_russian_senior_required3_glossary(
    lessons: [&[RussianTextbookSection]; 5],
    glossary: &RussianTextbookSection,
) -> Result<usize> {
    check_russian_appendix_section(glossary, "全册词汇表", "全册词汇表", [111, 115])?;
    let mut lesson_words = BTreeMap::new();
    for (lesson, sections) in (1_u8..).zip(lessons) {
        for section in sections {
            for term in section
                .lesson_vocabulary
                .iter()
                .filter(|term| !term.elective)
            {
                let lookup = if term.word == "полго́да/полуго́да" {
                    "полго́да"
                } else {
                    term.word.as_str()
                };
                ensure!(
                    lesson_words
                        .insert(lookup, (lesson, term, section))
                        .is_none(),
                    "duplicate Russian senior volume 3 headword {lookup}"
                );
            }
        }
    }
    let mut names = BTreeMap::from([
        (
            "музе́й Гугу́н",
            (3, 41, "ru.pep-senior3-appendix-palace-museum"),
        ),
        ("Нева́", (5, 105, "ru.pep-senior3-appendix-neva")),
        ("Сиби́рь", (5, 98, "ru.pep-senior3-appendix-siberia")),
    ]);
    let mut forms = 0;
    let mut counts = BTreeMap::new();
    let mut placements = BTreeSet::new();
    for entry in &glossary.appendix_vocabulary {
        let word = entry.word.as_str();
        let (lesson, lesson_page, topic) =
            if entry.proper {
                ensure!(
                    entry.related_form.is_none(),
                    "unexpected Russian glossary form for {word}"
                );
                names.remove(word).with_context(|| {
                    format!("unknown Russian senior volume 3 proper name {word}")
                })?
            } else {
                let (lesson, term, section) = lesson_words
                    .remove(word)
                    .with_context(|| format!("unknown Russian senior volume 3 headword {word}"))?;
                ensure!(
                    entry.related_form.as_ref().map(|form| form.form.as_str())
                        == term.related_form.as_deref(),
                    "invalid Russian senior volume 3 related form for {word}"
                );
                if let Some(form) = &entry.related_form {
                    ensure!(
                        section.topics.iter().any(
                            |row| row.id == form.topic && row.printed_page == term.printed_page
                        ) && placements.insert((form.topic.as_str(), entry.printed_page)),
                        "missing or duplicated Russian senior volume 3 form placement for {word}"
                    );
                    forms += 1;
                }
                (lesson, term.printed_page, term.topic.as_str())
            };
        ensure!(
            entry.lesson == lesson
                && entry.printed_lesson == Some(lesson)
                && entry.lesson_printed_page == lesson_page
                && entry.topic == topic
                && !entry.elective
                && !entry.thematic
                && entry.starred == (word == "аэропо́рт")
                && placements.insert((entry.topic.as_str(), entry.printed_page)),
            "invalid Russian senior volume 3 glossary entry {word}"
        );
        *counts.entry(entry.printed_page).or_insert(0) += 1;
    }
    ensure!(
        lesson_words.is_empty()
            && names.is_empty()
            && forms == 14
            && counts
                .into_iter()
                .eq([(111, 42), (112, 35), (113, 48), (114, 41), (115, 6)])
            && glossary.thematic_vocabulary.is_empty()
            && glossary.numerals.is_empty()
            && placements
                == glossary
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian senior volume 3 alphabetical glossary"
    );
    Ok(forms)
}

fn check_russian_senior_required3_lesson1<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Почему́ вы хоти́те быть учи́телем?",
        "第 1 课 · 职业选择",
        [[1, 1], [2, 2], [3, 12], [12, 15], [16, 20], [21, 22]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 3 lesson 1 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[], None), (2, &[(2, 2)], Some(8)), (2, &[], Some(4))],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (3, &[(3, 7)], None),
                (4, &[(4, 5)], Some(5)),
                (5, &[(5, 5)], None),
                (5, &[(5, 4)], Some(16)),
                (6, &[(7, 6)], None),
                (7, &[], Some(2)),
                (8, &[(8, 6)], None),
                (9, &[(9, 3)], Some(3)),
                (10, &[(10, 2), (11, 1)], None),
                (11, &[(11, 4)], None),
                (11, &[], None),
                (11, &[], Some(4)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (13, &[(13, 7)], None),
                (13, &[(13, 4)], None),
                (13, &[], Some(4)),
                (14, &[(14, 1), (15, 4)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (16, &[(16, 13)], Some(13)),
                (16, &[(16, 5)], None),
                (17, &[(17, 7)], Some(7)),
                (17, &[], None),
                (18, &[(18, 4)], None),
                (18, &[(19, 4)], Some(12)),
                (19, &[], Some(3)),
                (19, &[(19, 3)], Some(3)),
                (20, &[(20, 11)], Some(11)),
            ],
        ),
    ])?;
    let nested_groups = [
        (
            prep,
            &prep.before_class[1],
            &[(&[(2, 4)][..], Some(4)), (&[(2, 4)][..], Some(4))][..],
        ),
        (
            class,
            &class.classroom_exercises[8],
            &[
                (&[(10, 2)][..], None),
                (&[(10, 1), (11, 3)][..], None),
                (&[(11, 2)][..], None),
            ][..],
        ),
        (
            reading,
            &reading.reading_exercises[3],
            &[
                (&[(14, 4)][..], None),
                (&[][..], None),
                (&[(15, 5)][..], None),
                (&[][..], Some(2)),
                (&[][..], None),
            ][..],
        ),
    ];
    for (section, group, children) in nested_groups {
        ensure!(
            group
                .subitems
                .iter()
                .zip(children)
                .all(|(part, &(pages, slots))| {
                    russian_exercise_parts_match(&part.subitems, pages, &group.topics, section)
                        && part.response_slots == slots
                }),
            "incomplete Russian senior volume 3 nested exercise in {}",
            section.chapter
        );
    }
    ensure!(
        reading.reading_exercises[3].subitems[1].minimum_words == Some(54)
            && prep.before_class[1].subitems[0].printed_label.as_deref() == Some("第一段")
            && prep.before_class[1].subitems[1].printed_label.as_deref() == Some("第二段"),
        "missing Russian senior volume 3 timed reading or dialogue layout"
    );

    let listening = check_russian_senior_topics(
        graph,
        book,
        10,
        [
            (intro, 0, &[1, 1][..]),
            (prep, 0, &[][..]),
            (class, 7, &[3, 8, 8, 11][..]),
            (reading, 0, &[12, 13, 13, 14, 14, 14, 14][..]),
            (optional, 5, &[][..]),
            (vocabulary, 0, &[][..]),
        ],
        placements,
    )?;
    check_russian_senior_required3_lesson1_wordlist(vocabulary)?;
    let [film] = reading.films.as_slice() else {
        anyhow::bail!("missing Russian senior volume 3 lesson 1 film");
    };
    ensure!(
        film.printed_page == 15
            && film.title == "Се́льская учи́тельница"
            && film.production == "Марк Донско́й · 1947"
            && reading
                .topics
                .iter()
                .any(|row| row.id == film.topic && row.printed_page == 15)
            && book.page_images[&15] == film.reference
            && reading.supporting_references.iter().any(|row| {
                row.topic == film.topic
                    && row.reference == "https://otr-online.ru/kino/selskaya-uchitelnica-6260.html"
            }),
        "missing Russian senior volume 3 lesson 1 film evidence"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_senior_required3_lesson2<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · Что тако́е дру́жба?",
        "第 2 课 · 友谊",
        [[23, 23], [24, 25], [25, 32], [33, 35], [36, 37], [37, 38]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 3 lesson 2 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (24, &[], None),
                (24, &[(24, 2)], Some(12)),
                (25, &[], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (26, &[], Some(2)),
                (26, &[(26, 2)], None),
                (27, &[(27, 5)], Some(5)),
                (27, &[(27, 6)], None),
                (28, &[(28, 1), (29, 2)], None),
                (29, &[(29, 2), (30, 4)], Some(6)),
                (30, &[], None),
                (31, &[], None),
                (31, &[], None),
                (32, &[], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[(33, &[(33, 9)], Some(11)), (34, &[(34, 1), (35, 3)], None)],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (36, &[(36, 8)], Some(8)),
                (36, &[(36, 6)], Some(6)),
                (36, &[(36, 4)], None),
                (36, &[(36, 1), (37, 2)], Some(4)),
                (37, &[(37, 4)], None),
            ],
        ),
    ])?;
    let quiz = &class.classroom_exercises[4];
    let prepositions = &reading.reading_exercises[0];
    let reading_quiz = &reading.reading_exercises[1];
    let nested: [RussianSeniorNestedLayout<'_>; 14] = [
        (prep, &prep.before_class[1], 0, &[(24, 6)], Some(6)),
        (prep, &prep.before_class[1], 1, &[(24, 6)], Some(6)),
        (class, &class.classroom_exercises[1], 0, &[(26, 9)], None),
        (class, &class.classroom_exercises[1], 1, &[(26, 8)], None),
        (class, quiz, 0, &[(28, 1), (29, 2)], None),
        (class, quiz, 1, &[(29, 6)], None),
        (class, quiz, 2, &[(29, 2)], None),
        (reading, prepositions, 2, &[(33, 2)], None),
        (reading, prepositions, 4, &[(33, 2)], None),
        (reading, reading_quiz, 0, &[(34, 4), (35, 1)], None),
        (reading, reading_quiz, 1, &[(35, 2)], None),
        (reading, reading_quiz, 2, &[(35, 3)], None),
        (reading, reading_quiz, 3, &[(35, 2)], None),
        (optional, &optional.after_class[3], 2, &[(37, 2)], Some(4)),
    ];
    for (section, exercise, index, pages, slots) in nested {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian senior volume 3 lesson 2 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    ensure!(
        optional.after_class[1]
            .subitems
            .iter()
            .map(|part| part.printed_label.as_deref())
            .eq(["上排左", "上排中", "上排右", "下排左", "下排中", "下排右"].map(Some)),
        "missing Russian senior volume 3 lesson 2 illustration labels"
    );
    let listening = check_russian_senior_topics(
        graph,
        book,
        10,
        [
            (intro, 0, &[23, 23]),
            (prep, 0, &[]),
            (class, 5, &[25, 25, 25, 27, 27, 27, 27]),
            (reading, 0, &[33]),
            (optional, 6, &[36]),
            (vocabulary, 0, &[]),
        ],
        placements,
    )?;
    check_russian_senior_required3_lesson2_wordlist(vocabulary)?;
    for (section, page, title, author, bibliography) in [
        (
            reading,
            35,
            "Как закаля́лась сталь",
            "Н. А. Остро́вский",
            "https://search.rsl.ru/ru/record/01001074143",
        ),
        (
            optional,
            36,
            "Два дру́га",
            "По Л. Н. Толсто́му",
            "https://rvb.ru/tolstoy/01text/vol_10/01text/0213.htm",
        ),
    ] {
        let [work] = section.literary_works.as_slice() else {
            anyhow::bail!("missing Russian senior volume 3 lesson 2 reading {title}");
        };
        ensure!(
            work.printed_page == page
                && work.author == author
                && work.title == title
                && section
                    .topics
                    .iter()
                    .any(|row| row.id == work.topic && row.printed_page == page)
                && book.page_images[&page] == work.reference
                && section
                    .supporting_references
                    .iter()
                    .any(|row| { row.topic == work.topic && row.reference == bibliography }),
            "missing Russian senior volume 3 lesson 2 literary evidence for {title}"
        );
    }
    let [film] = reading.films.as_slice() else {
        anyhow::bail!("missing Russian senior volume 3 lesson 2 film reference");
    };
    ensure!(
        film.printed_page == 35
            && film.title == reading.literary_works[0].title
            && film.topic == reading.literary_works[0].topic
            && film.reference == book.page_images[&35]
            && film.production == "教材图注未注明改编版本",
        "invalid Russian senior volume 3 lesson 2 film evidence"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_senior_required3_lesson3<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Вы лю́бите путеше́ствовать?",
        "第 3 课 · 旅行",
        [[39, 39], [40, 41], [41, 53], [54, 58], [58, 61], [62, 63]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 3 lesson 3 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (40, &[], None),
                (40, &[(40, 2)], Some(17)),
                (41, &[(41, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (42, &[(42, 5), (43, 1)], Some(12)),
                (43, &[(43, 6)], Some(6)),
                (43, &[(43, 1), (44, 3)], None),
                (45, &[(45, 4)], None),
                (46, &[(46, 4)], None),
                (47, &[(47, 6)], Some(6)),
                (48, &[], Some(2)),
                (49, &[(49, 2), (50, 1)], None),
                (50, &[(50, 2), (51, 2)], None),
                (51, &[(51, 3)], None),
                (52, &[(52, 2)], None),
                (53, &[(53, 8)], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (54, &[(54, 7)], Some(7)),
                (55, &[(55, 3)], Some(6)),
                (56, &[(56, 2), (57, 4)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (58, &[(58, 7)], Some(7)),
                (58, &[(59, 8)], Some(8)),
                (59, &[(59, 5)], Some(5)),
                (59, &[(59, 4)], None),
                (60, &[], None),
                (60, &[(60, 2)], None),
                (60, &[(60, 2), (61, 1)], None),
                (61, &[(61, 5)], None),
            ],
        ),
    ])?;
    let interview = &prep.before_class[1];
    let purpose_pairs = &class.classroom_exercises[0];
    let figure_pairs = &class.classroom_exercises[2];
    let dialogue = &class.classroom_exercises[7];
    let story = &reading.reading_exercises[2];
    let layouts: [RussianSeniorNestedLayout<'_>; 20] = [
        (prep, interview, 0, &[(40, 8)], Some(8)),
        (prep, interview, 1, &[(40, 3), (41, 6)], Some(9)),
        (class, purpose_pairs, 0, &[(42, 2)], Some(2)),
        (class, purpose_pairs, 1, &[(42, 2)], Some(2)),
        (class, purpose_pairs, 2, &[(42, 2)], Some(2)),
        (class, purpose_pairs, 3, &[(42, 2)], Some(2)),
        (class, purpose_pairs, 4, &[(42, 2)], Some(2)),
        (class, purpose_pairs, 5, &[(43, 2)], Some(2)),
        (class, figure_pairs, 0, &[(43, 2)], Some(2)),
        (class, figure_pairs, 1, &[(44, 2)], Some(2)),
        (class, figure_pairs, 2, &[(44, 2)], Some(2)),
        (class, figure_pairs, 3, &[(44, 2)], Some(2)),
        (class, dialogue, 0, &[(49, 3)], None),
        (class, dialogue, 1, &[(49, 5), (50, 3)], None),
        (class, dialogue, 2, &[(48, 1), (49, 2), (50, 2)], None),
        (reading, story, 0, &[(56, 4)], Some(6)),
        (reading, story, 1, &[(56, 1), (57, 3)], None),
        (reading, story, 2, &[(57, 5)], None),
        (reading, story, 3, &[(57, 2)], None),
        (reading, story, 4, &[(57, 3)], None),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian senior volume 3 lesson 3 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    let story_fill = &story.subitems[0].subitems;
    for (part, (slots, pages)) in story_fill.iter().zip([
        (2, &[(56, 2)][..]),
        (1, &[][..]),
        (1, &[][..]),
        (2, &[(56, 2)][..]),
    ]) {
        ensure!(
            part.response_slots == Some(slots)
                && russian_exercise_parts_match(&part.subitems, pages, &story.topics, reading),
            "invalid Russian senior volume 3 lesson 3 story fill item {}",
            part.number
        );
    }
    ensure!(
        reading.reading_exercises[1]
            .subitems
            .iter()
            .all(|part| part.response_slots == Some(2))
            && optional.after_class[3]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq(["上排左", "上排右", "下排左", "下排右"].map(Some)),
        "missing Russian senior volume 3 lesson 3 response slots or illustration labels"
    );
    let listening = check_russian_senior_topics(
        graph,
        book,
        10,
        [
            (intro, 0, &[]),
            (prep, 0, &[]),
            (class, 3, &[41, 41, 42, 42, 44]),
            (reading, 0, &[54, 54]),
            (optional, 4, &[]),
            (vocabulary, 0, &[]),
        ],
        placements,
    )?;
    check_russian_senior_required3_lesson3_wordlist(vocabulary)?;
    let [work] = reading.literary_works.as_slice() else {
        anyhow::bail!("missing Russian senior volume 3 lesson 3 reading Два бра́та");
    };
    ensure!(
        work.printed_page == 55
            && work.author == "По Л. Н. Толсто́му"
            && work.title == "Два бра́та"
            && reading
                .topics
                .iter()
                .any(|row| row.id == work.topic && row.printed_page == 55)
            && book.facsimile_pages.get(&55) == Some(&work.reference)
            && reading.supporting_references.iter().any(|row| {
                row.topic == work.topic
                    && row.reference == "https://rvb.ru/tolstoy/01text/vol_10/01text/0149.htm"
            }),
        "invalid Russian senior volume 3 lesson 3 literary evidence"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_senior_required3_lesson4<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 4 · Как пра́вильно вести́ себя́ в тра́нспорте?",
        "第 4 课 · 乘车礼仪",
        [[64, 64], [65, 66], [66, 73], [73, 78], [78, 84], [85, 86]],
    )?;
    let [intro, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 3 lesson 4 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (65, &[], None),
                (65, &[(65, 2)], Some(10)),
                (66, &[(66, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (66, &[(66, 2)], Some(2)),
                (67, &[(67, 4)], None),
                (67, &[(67, 5)], None),
                (68, &[(68, 7)], None),
                (68, &[(68, 1), (69, 2)], None),
                (69, &[(69, 5)], None),
                (70, &[(70, 5)], None),
                (70, &[(70, 1), (71, 1)], None),
                (72, &[(72, 3)], None),
                (73, &[(73, 3)], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (73, &[(74, 6)], None),
                (75, &[(75, 4)], None),
                (76, &[(76, 1), (77, 5)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (78, &[(78, 1), (79, 4)], Some(21)),
                (80, &[(80, 4)], Some(17)),
                (81, &[], None),
                (81, &[(81, 2)], None),
                (82, &[], None),
                (82, &[(83, 2)], None),
                (83, &[(83, 1), (84, 4)], None),
                (84, &[(84, 7)], None),
            ],
        ),
    ])?;
    let bus_dialogue = &prep.before_class[1];
    let bus_game = &class.classroom_exercises[4];
    let matching = &class.classroom_exercises[7];
    let street_dialogue = &class.classroom_exercises[8];
    let story = &reading.reading_exercises[2];
    let motion = &optional.after_class[0];
    let walk = &optional.after_class[1];
    let preferences = &optional.after_class[3];
    let inspection = &optional.after_class[5];
    let driving = &optional.after_class[6];
    let layouts: [RussianSeniorNestedLayout<'_>; 29] = [
        (prep, bus_dialogue, 0, &[(65, 5)], Some(5)),
        (prep, bus_dialogue, 1, &[(65, 5)], Some(5)),
        (class, bus_game, 0, &[(68, 5)], None),
        (class, bus_game, 2, &[(69, 10)], None),
        (class, matching, 0, &[(70, 4)], None),
        (class, matching, 1, &[(71, 4)], None),
        (class, street_dialogue, 0, &[(72, 2)], None),
        (class, street_dialogue, 1, &[(72, 2)], None),
        (class, street_dialogue, 2, &[(72, 2)], None),
        (reading, story, 0, &[(76, 1), (77, 5)], None),
        (reading, story, 1, &[(77, 2)], Some(2)),
        (reading, story, 2, &[(77, 3)], None),
        (optional, motion, 0, &[(78, 5)], Some(5)),
        (optional, motion, 1, &[(79, 3)], Some(3)),
        (optional, motion, 2, &[(79, 5)], Some(5)),
        (optional, motion, 3, &[(79, 4)], Some(4)),
        (optional, motion, 4, &[(79, 4)], Some(4)),
        (optional, walk, 0, &[(80, 5)], Some(5)),
        (optional, walk, 1, &[(80, 5)], Some(5)),
        (optional, walk, 2, &[(80, 3)], Some(3)),
        (optional, walk, 3, &[(80, 4)], Some(4)),
        (optional, preferences, 0, &[(81, 6)], None),
        (optional, preferences, 1, &[(81, 4)], None),
        (optional, inspection, 0, &[(83, 2)], None),
        (optional, inspection, 1, &[(83, 3)], None),
        (optional, driving, 0, &[(83, 2)], None),
        (optional, driving, 1, &[(84, 2)], None),
        (optional, driving, 2, &[(84, 3)], None),
        (optional, driving, 4, &[(84, 2)], None),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian senior volume 3 lesson 4 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    let share = &street_dialogue.subitems[1].subitems[1];
    ensure!(
        share.response_slots == Some(3)
            && russian_exercise_parts_match(
                &share.subitems,
                &[(72, 3)],
                &street_dialogue.topics,
                class
            )
            && class.classroom_exercises[3].subitems[6].response_slots == Some(6)
            && matching.subitems[1]
                .subitems
                .iter()
                .map(|row| row.printed_label.as_deref())
                .eq(["右上图", "左上图", "右下图", "左下图"].map(Some)),
        "incomplete Russian senior volume 3 lesson 4 listening, questions or figure matching"
    );
    let listening = check_russian_senior_topics(
        graph,
        book,
        10,
        [
            (intro, 0, &[]),
            (prep, 0, &[]),
            (class, 8, &[66, 66, 66, 70, 70, 70, 70]),
            (reading, 0, &[73, 75]),
            (optional, 4, &[]),
            (vocabulary, 0, &[]),
        ],
        placements,
    )?;
    check_russian_senior_required3_lesson4_wordlist(vocabulary)?;
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening,
        exercises,
        words: vocabulary.lesson_vocabulary.len(),
        elective_words: vocabulary
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_senior_required3_lesson5<'a>(
    graph: &'a Catalog,
    book: &'a RussianTextbook,
    sections: &'a [RussianTextbookSection],
    placements: &mut RussianPlacements<'a>,
) -> Result<RussianSeniorLessonCoverage> {
    let [intro, review, listening, speaking, reading, writing, vocab] = sections else {
        anyhow::bail!("missing Russian senior required volume 3 review sections");
    };
    let mut listening_count = 0;
    for (section, label, pages, expected_listening) in [
        (intro, "自测导入", [87, 87], 0),
        (review, "语法词汇自测", [88, 92], 0),
        (listening, "听力自测", [92, 94], 14),
        (speaking, "口语自测", [94, 97], 0),
        (reading, "阅读自测", [98, 102], 0),
        (writing, "写作、文化与自评", [103, 109], 0),
        (vocab, "课内词表", [110, 110], 0),
    ] {
        ensure!(
            section.chapter == format!("Уро́к 5 · Самопрове́рка · {label}")
                && section.unit == "第 5 课 · 全册自测"
                && section.printed_pages == pages
                && (std::ptr::eq(section, writing) || section.self_assessment.is_empty()),
            "invalid Russian senior volume 3 review section {label}"
        );
        let (_, count) = check_russian_textbook_topics(graph, book, section, 10, placements)?;
        ensure!(
            count == expected_listening,
            "incomplete listening in {}",
            section.chapter
        );
        listening_count += count;
    }
    type RussianSeniorReviewLayout<'a> = (
        &'a RussianTextbookSection,
        &'static str,
        &'static [RussianSeniorActivityLayout],
    );
    let groups: [RussianSeniorReviewLayout<'_>; 5] = [
        (
            review,
            "Прове́рьте, как вы зна́ете грамма́тику и ле́ксику.",
            &[
                (88, &[(88, 25), (89, 27)], Some(55)),
                (90, &[(90, 8)], Some(8)),
                (91, &[(91, 3), (92, 1)], None),
                (92, &[(92, 11)], Some(11)),
            ],
        ),
        (
            listening,
            "Прове́рьте, как вы уме́ете понима́ть на слух.",
            &[
                (92, &[(92, 1), (93, 2)], Some(3)),
                (93, &[(93, 4)], Some(7)),
                (94, &[(94, 4)], Some(4)),
            ],
        ),
        (
            speaking,
            "Прове́рьте, как вы уме́ете говори́ть.",
            &[
                (94, &[(94, 3)], None),
                (94, &[(94, 6)], Some(1)),
                (95, &[(95, 3)], Some(1)),
                (95, &[(95, 4), (96, 7)], None),
                (97, &[(97, 6)], Some(1)),
                (97, &[(97, 4)], Some(1)),
            ],
        ),
        (
            reading,
            "Прове́рьте, как вы уме́ете чита́ть.",
            &[
                (98, &[(98, 5)], Some(5)),
                (99, &[(99, 4)], Some(4)),
                (100, &[(101, 6)], Some(6)),
                (101, &[(102, 2)], Some(1)),
                (102, &[(102, 5)], Some(5)),
            ],
        ),
        (
            writing,
            "Прове́рьте, как вы уме́ете писа́ть.",
            &[
                (103, &[(103, 7)], Some(7)),
                (103, &[(103, 5)], Some(5)),
                (104, &[(104, 8)], Some(8)),
                (104, &[(104, 6)], Some(1)),
                (104, &[(104, 5), (105, 10)], Some(15)),
                (105, &[], Some(1)),
                (105, &[(105, 8)], Some(8)),
                (106, &[(106, 6)], Some(6)),
                (106, &[(106, 4)], Some(8)),
                (107, &[(107, 12)], Some(24)),
                (108, &[(108, 2), (109, 1)], Some(8)),
            ],
        ),
    ];
    let mut exercises = 0;
    for (section, title, layout) in groups {
        let [group] = section.review_groups.as_slice() else {
            anyhow::bail!("missing Russian senior volume 3 review group {title}");
        };
        let pages: Vec<_> = layout.iter().map(|&(page, _, _)| page).collect();
        let ids = section.topics.iter().map(|row| row.id.as_str()).collect();
        ensure!(
            group.title == title
                && russian_exercises_match(&group.exercises, &pages, &ids)
                && group
                    .exercises
                    .iter()
                    .zip(layout)
                    .all(|(exercise, &(_, parts, slots))| {
                        exercise.response_slots == slots
                            && russian_subitems_match(exercise, parts, section)
                    }),
            "invalid Russian senior volume 3 review group {title}"
        );
        exercises += group.exercises.len();
    }
    for (i, part) in review.review_groups[0].exercises[0]
        .subitems
        .iter()
        .enumerate()
    {
        ensure!(
            part.response_slots == matches!(i + 1, 9..=11).then_some(2),
            "invalid Russian senior volume 3 grammar response count at item {}",
            i + 1
        );
    }
    type RussianSeniorReviewNestedLayout<'a> = (
        &'a RussianTextbookSection,
        usize,
        usize,
        &'static [(u16, usize)],
        Option<usize>,
    );
    let nested: [RussianSeniorReviewNestedLayout<'_>; 12] = [
        (review, 2, 1, &[(91, 3)], Some(3)),
        (review, 2, 2, &[(91, 3)], Some(3)),
        (review, 2, 3, &[(92, 5)], None),
        (listening, 1, 2, &[(93, 3)], Some(3)),
        (listening, 1, 3, &[(93, 2)], Some(2)),
        (writing, 8, 0, &[(106, 2)], Some(2)),
        (writing, 8, 1, &[(106, 2)], Some(2)),
        (writing, 8, 2, &[(106, 2)], Some(2)),
        (writing, 8, 3, &[(106, 2)], Some(2)),
        (writing, 10, 0, &[(108, 3)], Some(3)),
        (writing, 10, 1, &[(108, 3)], Some(3)),
        (writing, 10, 2, &[(109, 2)], Some(2)),
    ];
    for (section, index, subindex, pages, slots) in nested {
        let exercise = &section.review_groups[0].exercises[index];
        let part = &exercise.subitems[subindex];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid Russian senior volume 3 review detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    let [composition] = review.musical_works.as_slice() else {
        anyhow::bail!("missing Russian senior volume 3 review work by Tchaikovsky");
    };
    let [figure] = reading.cultural_figures.as_slice() else {
        anyhow::bail!("missing Russian senior volume 3 review reading about Xian Xinghai");
    };
    ensure!(
        composition.printed_page == 92
            && composition.composer == "П. И. Чайко́вский"
            && composition.title == "Времена́ го́да"
            && composition.topic == "ru.pep-senior3-lesson5-composer-11"
            && book.facsimile_pages.get(&92) == Some(&composition.reference)
            && figure.printed_page == 100
            && figure.name == "冼星海"
            && figure.russian_name == "Сянь Синха́й"
            && figure.topic == "ru.pep-senior3-lesson5-read-figure-xian"
            && book.facsimile_pages.get(&100) == Some(&figure.reference),
        "invalid Russian senior volume 3 review cultural material"
    );
    check_russian_senior_required3_review_self_assessment(writing)?;
    let expected_words = [
        "анке́та",
        "банк",
        "ви́деться/уви́деться",
        "виногра́д",
        "выступле́ние",
        "гео́лог",
        "грани́ца",
        "добро́",
        "заявле́ние",
        "курс",
        "лёд",
        "накану́не",
        "наруша́ть/нару́шить",
        "нау́чный",
        "невозмо́жно",
        "о́стров",
        "положе́ние",
        "приглаше́ние",
        "прогно́з",
        "путь",
        "умира́ть/умере́ть",
        "хо́лод",
        "це́нный",
        "член",
        "шёлковый",
        "как бу́дто",
        "парко́вка маши́н",
        "к сча́стью",
        "как раз",
        "до сих пор",
        "Счастли́вого пути́!",
    ];
    let mut word_placements = BTreeSet::from([
        ("ru.pep-senior3-lesson5-form-scientific", 110),
        ("ru.pep-senior3-lesson5-form-valuable", 110),
    ]);
    ensure!(
        vocab
            .lesson_vocabulary
            .iter()
            .map(|term| term.word.as_str())
            .eq(expected_words),
        "incomplete Russian senior volume 3 review vocabulary"
    );
    for (i, term) in vocab.lesson_vocabulary.iter().enumerate() {
        let (related, forms) = match term.word.as_str() {
            "нау́чный" => (Some("нау́чно"), 0),
            "це́нный" => (Some("це́нно"), 0),
            "умира́ть/умере́ть" => (None, 10),
            word if word.contains('/') => (None, 6),
            _ => (None, 0),
        };
        ensure!(
            term.printed_page == 110
                && term.elective == (i >= 25)
                && term.related_form.as_deref() == related
                && term.inflected_forms.len() == forms
                && term
                    .inflected_forms
                    .iter()
                    .all(|form| !form.trim().is_empty())
                && !term.proper
                && !term.thematic
                && word_placements.insert((term.topic.as_str(), 110)),
            "invalid Russian senior volume 3 review vocabulary for {}",
            term.word
        );
    }
    ensure!(
        word_placements
            == vocab
                .topics
                .iter()
                .map(|row| (row.id.as_str(), row.printed_page))
                .collect(),
        "incomplete Russian senior volume 3 review vocabulary placements"
    );
    Ok(RussianSeniorLessonCoverage {
        placements: sections.iter().map(|section| section.topics.len()).sum(),
        listening: listening_count,
        exercises,
        words: vocab.lesson_vocabulary.len(),
        elective_words: vocab
            .lesson_vocabulary
            .iter()
            .filter(|term| term.elective)
            .count(),
    })
}

fn check_russian_senior_required3_review_self_assessment(
    section: &RussianTextbookSection,
) -> Result<()> {
    type RussianReviewScoreLayout = (&'static str, u16, [usize; 2], &'static [[usize; 3]]);
    let expected: [RussianReviewScoreLayout; 3] = [
        ("А", 108, [15, 26], &[[0, 6, 8], [10, 5, 0], [8, 4, 2]]),
        ("Б", 108, [13, 32], &[[10, 3, 0], [10, 4, 0], [12, 6, 0]]),
        ("В", 109, [13, 22], &[[10, 6, 0], [12, 7, 0]]),
    ];
    ensure!(
        section.self_assessment.len() == expected.len(),
        "missing Russian review self-assessment groups"
    );
    let mut topics = BTreeSet::new();
    for (group, (label, page, range, points)) in section.self_assessment.iter().zip(expected) {
        ensure!(
            group.label == label
                && group.printed_page == 109
                && group.reference_range == range
                && !group.focus.trim().is_empty()
                && group.items.len() == points.len()
                && topics.insert(group.topic.as_str())
                && section
                    .topics
                    .iter()
                    .any(|row| row.id == group.topic && row.printed_page == 109),
            "invalid Russian review self-assessment group {label}"
        );
        for (index, (item, scores)) in group.items.iter().zip(points).enumerate() {
            ensure!(
                item.number == index + 1
                    && item.printed_page == page
                    && !item.statement.trim().is_empty()
                    && item
                        .options
                        .iter()
                        .map(|option| option.points)
                        .eq(scores.iter().copied())
                    && item
                        .options
                        .iter()
                        .all(|option| !option.label.trim().is_empty())
                    && topics.insert(item.topic.as_str())
                    && section
                        .topics
                        .iter()
                        .any(|row| row.id == item.topic && row.printed_page == page),
                "invalid Russian review self-assessment item {label}/{}",
                index + 1
            );
        }
    }
    Ok(())
}

fn check_russian_senior_required3_lesson4_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let expected_words = [
        "аэропо́рт",
        "вести́",
        "вперёд",
        "городско́й",
        "гро́мкий",
        "да́льше",
        "движе́ние",
        "жёлтый",
        "киломе́тр",
        "нау́ка",
        "обраща́ть/обрати́ть",
        "о́бщий",
        "одновре́менный",
        "ока́зываться/оказа́ться",
        "пассажи́р",
        "переходи́ть/перейти́",
        "платфо́рма",
        "плечо́",
        "полго́да/полуго́да",
        "почтальо́н",
        "пра́вило",
        "пра́во",
        "привыка́ть/привы́кнуть",
        "про́бка",
        "пропуска́ть/пропусти́ть",
        "профе́ссор",
        "ряд",
        "свет",
        "снима́ть/снять",
        "соблюда́ть",
        "специа́льный",
        "стару́ха",
        "сторона́",
        "тра́нспорт",
        "уступа́ть/уступи́ть",
        "не сто́ит",
        "вести́ себя́",
        "пешехо́дные перехо́ды",
        "поверну́ть нале́во",
        "подзе́мный перехо́д",
        "светофо́р",
        "час пик",
    ];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.word.as_str(), term.printed_page, term.elective))
            .eq(expected_words
                .into_iter()
                .enumerate()
                .map(|(index, word)| { (word, if index < 34 { 85 } else { 86 }, index >= 35) })),
        "incomplete Russian senior volume 3 lesson 4 wordlist"
    );
    let mut expected_locations = BTreeSet::from([
        ("ru.pep-senior3-lesson4-form-loud", 85),
        ("ru.pep-senior3-lesson4-form-simultaneous", 85),
        ("ru.pep-senior3-lesson4-form-special", 85),
    ]);
    for term in &section.lesson_vocabulary {
        let related = match term.word.as_str() {
            "гро́мкий" => Some("гро́мко"),
            "одновре́менный" => Some("одновре́менно"),
            "специа́льный" => Some("специа́льно"),
            _ => None,
        };
        let forms = match term.word.as_str() {
            "привыка́ть/привы́кнуть" => 9,
            "соблюда́ть" => 3,
            "вести́" => 6,
            "полго́да/полуго́да" => 0,
            word if word.contains('/') => 6,
            _ => 0,
        };
        ensure!(
            term.related_form.as_deref() == related
                && term.inflected_forms.len() == forms
                && term
                    .inflected_forms
                    .iter()
                    .all(|form| !form.trim().is_empty())
                && !term.proper
                && !term.thematic
                && expected_locations.insert((term.topic.as_str(), term.printed_page)),
            "invalid Russian senior volume 3 lesson 4 word {}",
            term.word
        );
    }
    ensure!(
        expected_locations
            == section
                .topics
                .iter()
                .map(|row| (row.id.as_str(), row.printed_page))
                .collect(),
        "incomplete Russian senior volume 3 lesson 4 vocabulary placements"
    );
    Ok(())
}

fn check_russian_senior_required3_lesson3_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let expected_words = [
        "бе́рег",
        "верши́на",
        "вид",
        "включа́ть/включи́ть",
        "во-вторы́х",
        "волк",
        "во-пе́рвых",
        "вспомина́ть/вспо́мнить",
        "в-тре́тьих",
        "выи́грывать/вы́играть",
        "го́ре",
        "дворе́ц",
        "дре́вний",
        "заче́м",
        "ка́сса",
        "кора́бль",
        "люби́тель",
        "отправля́ться/отпра́виться",
        "подро́бный",
        "пое́здка",
        "полюби́ть",
        "похо́д",
        "причи́на",
        "ра́зве",
        "рекла́ма",
        "смешно́й",
        "сувени́р",
        "торго́вый",
        "тури́зм",
        "тури́ст",
        "туристи́ческий",
        "удава́ться/уда́ться",
        "удиви́тельный",
        "ука́зывать/указа́ть",
        "цель",
        "за рубежо́м",
        "и так да́лее",
        "к сожале́нию",
        "ледяны́е скульпту́ры",
        "маршру́т",
        "с трудо́м",
        "теплохо́д",
        "трамва́й",
        "туристи́ческое аге́нтство",
    ];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.word.as_str(), term.printed_page, term.elective))
            .eq(expected_words.into_iter().enumerate().map(|(index, word)| {
                if index < 35 {
                    (word, 62, false)
                } else {
                    (word, 63, true)
                }
            })),
        "incomplete Russian senior volume 3 lesson 3 wordlist"
    );
    let mut expected_locations = BTreeSet::from([
        ("ru.pep-senior3-lesson3-form-detailed", 62),
        ("ru.pep-senior3-lesson3-form-funny", 62),
        ("ru.pep-senior3-lesson3-form-astonishing", 62),
    ]);
    for term in &section.lesson_vocabulary {
        let related = match term.word.as_str() {
            "подро́бный" => Some("подро́бно"),
            "смешно́й" => Some("смешно́"),
            "удиви́тельный" => Some("удиви́тельно"),
            _ => None,
        };
        let forms = match term.word.as_str() {
            "полюби́ть" => 3,
            "удава́ться/уда́ться" => 4,
            word if word.contains('/') => 6,
            _ => 0,
        };
        ensure!(
            term.related_form.as_deref() == related
                && term.inflected_forms.len() == forms
                && term
                    .inflected_forms
                    .iter()
                    .all(|form| !form.trim().is_empty())
                && !term.proper
                && !term.thematic
                && expected_locations.insert((term.topic.as_str(), term.printed_page)),
            "invalid Russian senior volume 3 lesson 3 word {}",
            term.word
        );
    }
    ensure!(
        expected_locations
            == section
                .topics
                .iter()
                .map(|row| (row.id.as_str(), row.printed_page))
                .collect(),
        "incomplete Russian senior volume 3 lesson 3 vocabulary placements"
    );
    Ok(())
}

fn check_russian_senior_required3_lesson2_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first_page = [
        "акаде́мия",
        "бесе́довать",
        "воева́ть",
        "гита́ра",
        "голо́дный",
        "гру́бый",
        "запи́ска",
        "за́яц",
        "интере́с",
    ];
    let second_page = [
        "компа́ния",
        "ко́нкурс",
        "математи́ческий",
        "мири́ться/помири́ться",
        "навеща́ть/навести́ть",
        "напра́сно",
        "настрое́ние",
        "о́бщество",
        "откры́тие",
        "па́рень",
        "побыва́ть",
        "погиба́ть/поги́бнуть",
        "поднима́ть/подня́ть",
        "поступа́ть/поступи́ть",
        "принадлежа́ть",
        "прогу́лка",
        "продолжа́ть/продо́лжить",
        "разгова́ривать",
        "собра́ние",
        "ссо́риться/поссо́риться",
        "стих",
        "увлече́ние",
        "фронт",
        "чита́тель",
    ];
    let elective = ["защи́та диссерта́ции", "курье́р", "с са́мого де́тства"];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.word.as_str(), term.printed_page, term.elective))
            .eq(first_page
                .map(|word| (word, 37, false))
                .into_iter()
                .chain(second_page.map(|word| (word, 38, false)))
                .chain(elective.map(|word| (word, 38, true)))),
        "incomplete Russian senior volume 3 lesson 2 wordlist"
    );
    let mut expected_locations = BTreeSet::from([
        ("ru.pep-senior3-lesson2-form-hungry", 37),
        ("ru.pep-senior3-lesson2-form-rude", 37),
    ]);
    for term in &section.lesson_vocabulary {
        let (related, forms) = match term.word.as_str() {
            "голо́дный" => (Some("го́лодно"), 0),
            "гру́бый" => (Some("гру́бо"), 0),
            "бесе́довать" | "воева́ть" | "побыва́ть" | "принадлежа́ть" | "разгова́ривать" => {
                (None, 3)
            }
            "погиба́ть/поги́бнуть" => (None, 9),
            word if word.contains('/') => (None, 6),
            _ => (None, 0),
        };
        ensure!(
            term.related_form.as_deref() == related
                && term.inflected_forms.len() == forms
                && term
                    .inflected_forms
                    .iter()
                    .all(|form| !form.trim().is_empty())
                && !term.proper
                && !term.thematic
                && expected_locations.insert((term.topic.as_str(), term.printed_page)),
            "invalid Russian senior volume 3 lesson 2 word {}",
            term.word
        );
    }
    ensure!(
        expected_locations
            == section
                .topics
                .iter()
                .map(|row| (row.id.as_str(), row.printed_page))
                .collect(),
        "incomplete Russian senior volume 3 lesson 2 vocabulary placements"
    );
    Ok(())
}

fn check_russian_senior_topics<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    grade: u8,
    sections: [(&'a RussianTextbookSection, usize, &[u16]); 6],
    placements: &mut RussianPlacements<'a>,
) -> Result<usize> {
    let mut listening = 0;
    for (section, expected_listening, grammar_pages) in sections {
        let (_, count) = check_russian_textbook_topics(graph, book, section, grade, placements)?;
        ensure!(
            count == expected_listening
                && section
                    .grammar_items
                    .iter()
                    .map(|item| item.printed_page)
                    .eq(grammar_pages.iter().copied())
                && section.grammar_items.iter().all(|item| {
                    !item.heading.trim().is_empty()
                        && section.topics.iter().any(|topic| {
                            topic.id == item.topic && topic.printed_page == item.printed_page
                        })
                }),
            "incomplete Russian senior textbook grammar or listening in {}",
            section.chapter
        );
        listening += count;
    }
    Ok(listening)
}

fn check_russian_senior_required3_lesson1_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first_page = [
        "автобиогра́фия",
        "арти́ст",
        "био́лог",
        "биоло́гия",
        "ваго́н",
        "внима́ние",
        "внима́тельный",
        "води́тель",
        "води́ть",
        "вы́бор",
        "выступа́ть/вы́ступить",
        "гла́вный",
        "докла́д",
        "зада́ча",
        "засте́нчивый",
        "исчеза́ть/исче́знуть",
        "литерату́рный",
        "ма́рка",
        "матема́тик",
        "медици́нский",
        "медсестра́",
        "ми́нус",
        "мир",
        "перево́дчик",
        "переры́в",
        "плюс",
        "популя́рный",
        "посы́лка",
        "програ́мма",
        "программи́ст",
        "резюме́",
        "создава́ть/созда́ть",
        "специа́льность",
        "спосо́бность",
        "терпе́ние",
        "тре́нер",
        "увлека́ться/увле́чься",
    ];
    let second_page = [
        "упражне́ние",
        "фи́зик",
        "физи́ческий",
        "хи́мик",
        "преподава́тель",
        "со вре́менем",
    ];
    let expected = first_page.iter().map(|word| (*word, 21, false)).chain(
        second_page
            .iter()
            .enumerate()
            .map(|(index, word)| (*word, 22, index >= 4)),
    );
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.word.as_str(), term.printed_page, term.elective))
            .eq(expected),
        "incomplete Russian senior volume 3 lesson 1 wordlist"
    );
    let placed: BTreeSet<_> = section
        .topics
        .iter()
        .map(|row| (row.id.as_str(), row.printed_page))
        .collect();
    let mut expected_locations = BTreeSet::new();
    for term in &section.lesson_vocabulary {
        let word = term.word.as_str();
        let (related, forms) = match word {
            "арти́ст" => (Some(("арти́стка", "artist")), 0),
            "внима́тельный" => (Some(("внима́тельно", "attentive")), 0),
            "перево́дчик" => (Some(("перево́дчица", "translator")), 0),
            "популя́рный" => (Some(("популя́рно", "popular")), 0),
            "води́ть" => (None, 3),
            "выступа́ть/вы́ступить" | "создава́ть/созда́ть" => {
                (None, 6)
            }
            "исчеза́ть/исче́знуть" | "увлека́ться/увле́чься" => {
                (None, 9)
            }
            _ => (None, 0),
        };
        ensure!(
            !term.proper
                && !term.thematic
                && term.related_form.as_deref() == related.map(|(form, _)| form)
                && term.inflected_forms.len() == forms
                && term
                    .inflected_forms
                    .iter()
                    .all(|form| !form.trim().is_empty())
                && expected_locations.insert((term.topic.clone(), term.printed_page)),
            "invalid Russian senior volume 3 lesson 1 word {word}"
        );
        if let Some((_, id)) = related {
            expected_locations.insert((format!("ru.pep-senior3-lesson1-form-{id}"), 21));
        }
        if word == "увлека́ться/увле́чься" {
            expected_locations.insert((term.topic.clone(), 22));
        }
    }
    ensure!(
        expected_locations
            .iter()
            .map(|(id, page)| (id.as_str(), *page))
            .collect::<BTreeSet<_>>()
            == placed,
        "incomplete Russian senior volume 3 lesson 1 vocabulary placements"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson1(
    book: &RussianTextbook,
    sections: &[RussianTextbookSection],
) -> Result<usize> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 1 · Кака́я подру́га лу́чше?",
        "第 1 课 · 朋友与友谊",
        [[1, 1], [2, 3], [3, 13], [14, 18], [18, 22], [22, 23]],
    )?;
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 2 lesson 1 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (2, &[], None),
                (2, &[(2, 2)], Some(16)),
                (3, &[(3, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (4, &[(4, 5)], Some(6)),
                (5, &[], None),
                (5, &[(5, 8)], None),
                (7, &[(7, 2)], Some(12)),
                (7, &[(7, 3)], None),
                (8, &[(8, 2)], Some(6)),
                (9, &[(9, 2), (10, 1)], None),
                (10, &[(10, 7)], Some(7)),
                (10, &[], None),
                (11, &[(11, 4), (12, 2)], Some(12)),
                (12, &[], None),
                (13, &[], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (14, &[(14, 6)], Some(6)),
                (15, &[(15, 1), (16, 4), (17, 1)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (18, &[(18, 5), (19, 3)], Some(9)),
                (19, &[(19, 5)], Some(5)),
                (19, &[(19, 14)], Some(14)),
                (20, &[], None),
                (20, &[(20, 7)], None),
                (20, &[], None),
                (20, &[(21, 2)], Some(6)),
                (21, &[(21, 7)], None),
                (22, &[(22, 5)], Some(6)),
            ],
        ),
    ])?;
    check_russian_senior_required2_nested_parts(prep, class, reading, optional)?;
    check_russian_senior_required2_wordlist(vocabulary)?;
    ensure!(
        reading.literary_works.len() == 1
            && reading.literary_works.iter().all(|work| {
                work.printed_page == 18
                    && work.author == "А. С. Пушкин"
                    && work.title == "Ня́не"
                    && book.page_images.get(&18) == Some(&work.reference)
                    && reading
                        .topics
                        .iter()
                        .any(|entry| entry.id == work.topic && entry.printed_page == 18)
            })
            && [class, reading]
                .iter()
                .flat_map(|section| &section.grammar_items)
                .count()
                == 13
            && [class, reading]
                .iter()
                .all(|section| section.grammar_items.iter().all(|item| {
                    !item.heading.is_empty()
                        && section.topics.iter().any(|entry| {
                            entry.id == item.topic && entry.printed_page == item.printed_page
                        })
                })),
        "incomplete senior Russian required volume 2 language, listening, or literary material"
    );
    Ok(exercises)
}

fn check_russian_senior_required2_lesson2(
    book: &RussianTextbook,
    sections: &[RussianTextbookSection],
) -> Result<usize> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 2 · Вы по́льзуетесь Интерне́том?",
        "第 2 课 · 电话与互联网",
        [[24, 24], [25, 26], [26, 34], [35, 38], [39, 42], [42, 43]],
    )?;
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 2 lesson 2 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (25, &[], None),
                (25, &[(25, 2)], Some(9)),
                (26, &[(26, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (26, &[], None),
                (27, &[(27, 6)], Some(6)),
                (27, &[(27, 6)], Some(6)),
                (28, &[(28, 3)], Some(18)),
                (29, &[(29, 3)], Some(8)),
                (29, &[(29, 5)], Some(5)),
                (30, &[(30, 6)], Some(6)),
                (31, &[(31, 1), (32, 2)], None),
                (32, &[(32, 2)], Some(10)),
                (33, &[(33, 4)], None),
                (34, &[(34, 6)], Some(6)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (35, &[(35, 8)], Some(8)),
                (35, &[(35, 2), (36, 1)], Some(15)),
                (37, &[(37, 2), (38, 4)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (39, &[(39, 4)], Some(4)),
                (39, &[(39, 6)], Some(6)),
                (39, &[(39, 5)], Some(5)),
                (39, &[(39, 2), (40, 2)], Some(4)),
                (40, &[(41, 2)], None),
                (41, &[], None),
                (42, &[(42, 7)], Some(7)),
            ],
        ),
    ])?;
    check_russian_senior_required2_lesson2_parts(prep, class, reading, optional)?;
    check_russian_senior_required2_lesson2_wordlist(vocabulary)?;
    ensure!(
        class.supporting_references.len() == 8
            && class.supporting_references.iter().all(|reference| {
                reference.reference.starts_with("https://")
                    && class.topics.iter().any(|entry| entry.id == reference.topic)
            })
            && reading.musical_works.len() == 1
            && reading.musical_works.iter().all(|work| {
                work.printed_page == 38
                    && work.composer == "П. И. Чайко́вский"
                    && work.title == "Лебеди́ное о́зеро"
                    && book.page_images.get(&38) == Some(&work.reference)
                    && reading
                        .topics
                        .iter()
                        .any(|entry| entry.id == work.topic && entry.printed_page == 38)
            })
            && [class, reading]
                .iter()
                .map(|section| section.grammar_items.len())
                .eq([7, 13])
            && [class, reading]
                .iter()
                .all(|section| section.grammar_items.iter().all(|item| {
                    !item.heading.is_empty()
                        && section.topics.iter().any(|entry| {
                            entry.id == item.topic && entry.printed_page == item.printed_page
                        })
                })),
        "incomplete senior Russian required volume 2 lesson 2 reference, language, or cultural material"
    );
    Ok(exercises)
}

fn check_russian_senior_required2_lesson2_parts(
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let phone = &prep.before_class[1];
    let classroom = &class.classroom_exercises;
    let grammar = &reading.reading_exercises[1];
    let article = &reading.reading_exercises[2];
    let etiquette = &optional.after_class[4];
    let layouts: [RussianSeniorNestedLayout<'_>; 21] = [
        (prep, phone, 0, &[(25, 4)], Some(4)),
        (prep, phone, 1, &[(25, 5)], Some(5)),
        (class, &classroom[3], 0, &[(28, 4)], Some(4)),
        (class, &classroom[3], 1, &[(28, 5)], Some(5)),
        (class, &classroom[3], 2, &[(28, 9)], Some(9)),
        (class, &classroom[4], 0, &[(29, 3)], Some(3)),
        (class, &classroom[4], 1, &[(29, 4)], Some(4)),
        (class, &classroom[4], 2, &[(29, 1)], Some(1)),
        (class, &classroom[7], 0, &[(31, 1), (32, 2)], None),
        (class, &classroom[7], 1, &[(32, 2)], None),
        (class, &classroom[8], 0, &[(33, 5)], Some(5)),
        (class, &classroom[8], 1, &[(33, 5)], Some(5)),
        (reading, grammar, 0, &[(35, 6)], Some(6)),
        (reading, grammar, 1, &[(35, 4)], Some(4)),
        (reading, grammar, 2, &[(36, 5)], Some(5)),
        (reading, article, 0, &[(37, 4)], Some(4)),
        (reading, article, 1, &[(37, 1), (38, 4)], Some(5)),
        (reading, article, 3, &[(38, 3)], Some(3)),
        (reading, article, 4, &[(38, 5)], Some(5)),
        (optional, etiquette, 0, &[(41, 4)], Some(4)),
        (optional, etiquette, 1, &[(41, 3)], Some(3)),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid required volume 2 lesson 2 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    ensure!(
        classroom[2]
            .subitems
            .iter()
            .map(|part| part.printed_label.as_deref())
            .eq([
                "Санкт-Петербу́рг",
                "Хаба́ровск",
                "Кита́й",
                "Пеки́н",
                "Шанха́й",
                "Харби́н"
            ]
            .map(Some))
            && classroom[6]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq([
                    "А · 缴费",
                    "Б · 购物",
                    "Д · 翻译",
                    "Г · 传输",
                    "Е · 邮件",
                    "В · 交流"
                ]
                .map(Some))
            && optional.after_class[6]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq([
                    "Саша",
                    "Аня",
                    "Настя",
                    "Рита",
                    "Ли Мин",
                    "Хэ Ин",
                    "自己的回答"
                ]
                .map(Some)),
        "incomplete required volume 2 lesson 2 dialling, pictures, or interviews"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson2_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let preview = [
        "а́втор",
        "бале́т",
        "безопа́сный",
        "беспла́тный",
        "возмо́жность",
        "вре́дный",
        "встре́ча",
        "дви́гаться/дви́нуться",
        "добавля́ть/доба́вить",
    ];
    let facsimile = [
        "жела́ние",
        "зака́нчивать/зако́нчить",
        "звук",
        "истори́ческий",
        "колле́га",
        "ли́чный",
        "мне́ние",
        "музыка́льный",
        "нача́ло",
        "никогда́ (не)",
        "образова́ние",
        "осуществля́ть/осуществи́ть",
        "переводи́ть/перевести́",
        "поку́пка",
        "появля́ться/появи́ться",
        "принима́ть/приня́ть",
        "путеше́ствие",
        "сли́шком",
        "соверша́ть/соверши́ть",
        "сообще́ние",
        "счёт",
        "тра́тить/потра́тить",
        "удо́бный",
        "усло́вие",
    ];
    let elective = [
        "код",
        "(моби́льный) телефо́н",
        "относи́ться",
        "па́спорт",
        "предложе́ние",
        "смартфо́н",
    ];
    let mut expected_placements: BTreeSet<_> = section
        .lesson_vocabulary
        .iter()
        .map(|term| (term.topic.as_str(), term.printed_page))
        .collect();
    expected_placements.insert(("ru.pep-senior2-lesson2-word-add", 43));
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(preview
                .map(|word| (42, word, false))
                .into_iter()
                .chain(facsimile.map(|word| (43, word, false)))
                .chain(elective.map(|word| (43, word, true))))
            && section.lesson_vocabulary.iter().all(|term| {
                let related = match term.word.as_str() {
                    "безопа́сный" => Some("безопа́сно"),
                    "беспла́тный" => Some("беспла́тно"),
                    "вре́дный" => Some("вре́дно"),
                    "ли́чный" => Some("ли́чно"),
                    "удо́бный" => Some("удо́бно"),
                    _ => None,
                };
                let valid_forms = if term.word.contains('/') {
                    term.inflected_forms.len() == 6
                } else {
                    term.inflected_forms.len() <= 2
                };
                !term.proper && valid_forms && term.related_form.as_deref() == related
            })
            && expected_placements
                == section
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))
                    .collect(),
        "incomplete senior Russian required volume 2 lesson 2 wordlist"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson3(
    graph: &Catalog,
    book: &RussianTextbook,
    sections: &[RussianTextbookSection],
) -> Result<usize> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 3 · Кото́рый час?",
        "第 3 课 · 钟点与作息",
        [[44, 44], [45, 45], [46, 53], [53, 58], [58, 61], [61, 62]],
    )?;
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 2 lesson 3 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (45, &[], None),
                (45, &[(45, 2)], Some(7)),
                (45, &[(45, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (46, &[(46, 9)], Some(9)),
                (47, &[(47, 11)], Some(11)),
                (48, &[(48, 2)], None),
                (48, &[(48, 7)], Some(7)),
                (49, &[(49, 5)], Some(4)),
                (50, &[(50, 3)], Some(3)),
                (50, &[(50, 5)], Some(5)),
                (51, &[(51, 2), (52, 2)], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (54, &[(54, 6)], Some(6)),
                (54, &[(54, 2)], Some(2)),
                (55, &[(55, 3)], Some(6)),
                (57, &[(57, 4), (58, 2)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (58, &[(58, 4)], Some(4)),
                (59, &[(59, 3)], Some(6)),
                (59, &[(59, 15)], Some(15)),
                (59, &[(59, 6)], Some(5)),
                (60, &[(60, 5)], Some(5)),
                (60, &[(60, 3), (61, 2)], None),
                (61, &[(61, 4)], Some(4)),
            ],
        ),
    ])?;
    check_russian_senior_required2_lesson3_parts(graph, prep, class, reading, optional)?;
    check_russian_senior_required2_lesson3_wordlist(vocabulary)?;
    ensure!(
        class.literary_works.len() == 1
            && class.literary_works.iter().all(|work| {
                work.printed_page == 53
                    && work.author == "С. Бару́здин"
                    && work.title == "Стихи́ о челове́ке и его́ часа́х"
                    && book.facsimile_pages.get(&53) == Some(&work.reference)
                    && class
                        .topics
                        .iter()
                        .any(|entry| entry.id == work.topic && entry.printed_page == 53)
            })
            && [class, reading]
                .iter()
                .map(|section| section.grammar_items.len())
                .eq([6, 12])
            && [class, reading].iter().all(|section| {
                section.supporting_references.len() == 1
                    && section.supporting_references[0]
                        .reference
                        .starts_with("https://")
                    && section
                        .topics
                        .iter()
                        .any(|entry| entry.id == section.supporting_references[0].topic)
                    && section.grammar_items.iter().all(|item| {
                        !item.heading.is_empty()
                            && section.topics.iter().any(|entry| {
                                entry.id == item.topic && entry.printed_page == item.printed_page
                            })
                    })
            }),
        "incomplete senior Russian required volume 2 lesson 3 grammar, literary, or cultural record"
    );
    Ok(exercises)
}

fn check_russian_senior_required2_lesson3_parts(
    graph: &Catalog,
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let schedule = &class.classroom_exercises[7];
    let layouts: [RussianSeniorNestedLayout<'_>; 17] = [
        (prep, &prep.before_class[1], 0, &[(45, 3)], Some(3)),
        (prep, &prep.before_class[1], 1, &[(45, 4)], Some(4)),
        (class, &class.classroom_exercises[2], 0, &[(48, 1)], None),
        (class, &class.classroom_exercises[2], 1, &[(48, 2)], None),
        (class, schedule, 0, &[(51, 2)], Some(2)),
        (class, schedule, 1, &[(51, 1), (52, 4)], Some(5)),
        (class, schedule, 2, &[(52, 6)], Some(11)),
        (class, schedule, 3, &[(52, 2)], Some(2)),
        (
            reading,
            &reading.reading_exercises[2],
            0,
            &[(55, 2)],
            Some(2),
        ),
        (
            reading,
            &reading.reading_exercises[2],
            1,
            &[(55, 2)],
            Some(2),
        ),
        (
            reading,
            &reading.reading_exercises[2],
            2,
            &[(55, 2)],
            Some(2),
        ),
        (
            reading,
            &reading.reading_exercises[3],
            0,
            &[(57, 3)],
            Some(3),
        ),
        (
            reading,
            &reading.reading_exercises[3],
            1,
            &[(57, 6)],
            Some(6),
        ),
        (
            reading,
            &reading.reading_exercises[3],
            5,
            &[(58, 5)],
            Some(5),
        ),
        (optional, &optional.after_class[1], 0, &[(59, 2)], Some(2)),
        (optional, &optional.after_class[1], 1, &[(59, 2)], Some(2)),
        (optional, &optional.after_class[1], 2, &[(59, 2)], Some(2)),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid required volume 2 lesson 3 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    for (i, row) in schedule.subitems[2].subitems.iter().enumerate() {
        ensure!(
            row.response_slots == Some(if i == 1 { 1 } else { 2 })
                && russian_exercise_parts_match(&row.subitems, &[(52, 2)], &schedule.topics, class),
            "incomplete Russian paired weekly schedule row {}",
            row.number
        );
    }
    for index in [0, 1, 5] {
        for item in &class.classroom_exercises[index].subitems {
            ensure!(
                graph.questions_for(&item.topic).iter().any(|id| {
                    graph
                        .questions
                        .get(id)
                        .is_some_and(|question| question.transfer && question.figure.is_some())
                }),
                "missing diagnostic clock diagram for {}",
                item.topic
            );
        }
    }
    ensure!(
        optional.after_class[3]
            .subitems
            .iter()
            .map(|part| part.printed_label.as_deref())
            .eq(["6:50 · 范例", "9:30", "10:45", "13:30", "19:55", "21:30"].map(Some)),
        "incomplete Russian TV listening timetable"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson3_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let page_61 = [
        "бассе́йн",
        "ба́шня",
        "бе́гать",
        "боле́знь",
        "ва́нная",
        "ве́рный",
        "впереди́",
        "выходно́й",
        "дово́льный",
        "догова́риваться/договори́ться",
        "зака́нчиваться/зако́нчиться",
        "заставля́ть/заста́вить",
        "засыпа́ть/засну́ть",
        "контро́льный",
        "кста́ти",
        "миллио́н",
        "напомина́ть/напо́мнить",
        "неуже́ли",
        "обра́тный",
        "отстава́ть/отста́ть",
    ];
    let page_62 = [
        "пла́вать",
        "плыть",
        "позавчера́",
        "посте́ль",
        "проводи́ть/провести́",
        "пуга́ться/испуга́ться",
        "путеше́ствовать",
        "сон",
        "те́ннис",
        "убира́ть/убра́ть",
        "удово́льствие",
        "хвата́ть/хвати́ть",
        "че́тверть",
        "чи́стить/почи́стить",
        "шуме́ть",
    ];
    let elective = ["в оди́н миг", "режи́м дня", "ро́вно", "цени́ть вре́мя"];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(page_61
                .map(|word| (61, word, false))
                .into_iter()
                .chain(page_62.map(|word| (62, word, false)))
                .chain(elective.map(|word| (62, word, true))))
            && section.lesson_vocabulary.iter().all(|term| {
                let related = match term.word.as_str() {
                    "ве́рный" => Some("ве́рно"),
                    "обра́тный" => Some("обра́тно"),
                    _ => None,
                };
                !term.proper
                    && term.related_form.as_deref() == related
                    && (!term.word.contains('/') || term.inflected_forms.len() >= 2)
            })
            && section
                .lesson_vocabulary
                .iter()
                .map(|term| (term.topic.as_str(), term.printed_page))
                .eq(section
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))),
        "incomplete senior Russian required volume 2 lesson 3 wordlist"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson4(
    graph: &Catalog,
    book: &RussianTextbook,
    sections: &[RussianTextbookSection],
) -> Result<usize> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 4 · Когда́ ваш день рожде́ния?",
        "第 4 课 · 生日与节日",
        [[63, 63], [64, 64], [65, 75], [75, 79], [79, 83], [83, 84]],
    )?;
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 2 lesson 4 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (64, &[], None),
                (64, &[(64, 2)], Some(6)),
                (64, &[(64, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (66, &[(66, 5)], Some(5)),
                (67, &[(67, 3)], Some(3)),
                (68, &[(68, 3)], None),
                (68, &[(69, 5)], Some(5)),
                (69, &[(69, 4), (70, 2)], Some(6)),
                (70, &[(70, 6)], None),
                (71, &[(71, 7)], Some(7)),
                (72, &[(72, 3)], None),
                (73, &[(73, 12)], Some(12)),
                (73, &[(73, 5)], Some(5)),
                (74, &[(74, 3)], Some(8)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (75, &[(75, 9)], Some(9)),
                (76, &[(76, 5)], Some(5)),
                (77, &[(77, 1), (78, 3), (79, 2)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (79, &[(79, 1), (80, 1)], Some(11)),
                (80, &[(80, 2)], Some(4)),
                (80, &[(80, 7)], Some(7)),
                (81, &[(81, 2)], None),
                (81, &[(81, 3), (82, 4)], Some(7)),
                (82, &[], None),
                (83, &[(83, 4)], Some(4)),
                (83, &[(83, 2)], Some(2)),
                (83, &[(83, 10)], Some(10)),
            ],
        ),
    ])?;
    check_russian_senior_required2_lesson4_parts(graph, prep, class, reading, optional)?;
    check_russian_senior_required2_lesson4_wordlist(vocabulary)?;
    ensure!(
        [class, reading]
            .iter()
            .map(|section| section.grammar_items.len())
            .eq([17, 5])
            && [class, reading]
                .iter()
                .all(|section| section.grammar_items.iter().all(|item| {
                    !item.heading.is_empty()
                        && section.topics.iter().any(|topic| {
                            topic.id == item.topic && topic.printed_page == item.printed_page
                        })
                }))
            && [class, optional]
                .iter()
                .all(|section| !section.supporting_references.is_empty()
                    && section.supporting_references.iter().all(|reference| {
                        reference.reference.starts_with("https://")
                            && section
                                .topics
                                .iter()
                                .any(|topic| topic.id == reference.topic)
                    }))
            && class
                .supporting_references
                .iter()
                .any(|reference| { reference.topic == "ru.pep-senior2-lesson4-song-birthday" })
            && optional.literary_works.len() == 1
            && optional.literary_works.iter().all(|work| {
                work.printed_page == 82
                    && work.author == "А. П. Че́хов"
                    && work.title == "Письмо́ К. С. Станисла́вскому"
                    && book.facsimile_pages.get(&82) == Some(&work.reference)
                    && optional
                        .topics
                        .iter()
                        .any(|topic| topic.id == work.topic && topic.printed_page == 82)
            }),
        "incomplete required volume 2 lesson 4 grammar, cultural references, or letter"
    );
    Ok(exercises)
}

fn check_russian_senior_required2_lesson4_parts(
    graph: &Catalog,
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let classroom = &class.classroom_exercises;
    let article = &reading.reading_exercises[2];
    let selected = &optional.after_class;
    let layouts: [RussianSeniorNestedLayout<'_>; 22] = [
        (prep, &prep.before_class[1], 0, &[(64, 3)], Some(3)),
        (prep, &prep.before_class[1], 1, &[(64, 3)], Some(3)),
        (class, &classroom[2], 0, &[(68, 6)], Some(6)),
        (class, &classroom[2], 1, &[(68, 6)], Some(6)),
        (class, &classroom[2], 2, &[(68, 6)], Some(6)),
        (class, &classroom[7], 0, &[(72, 4)], Some(4)),
        (class, &classroom[7], 1, &[(72, 5)], Some(5)),
        (class, &classroom[7], 2, &[(72, 2)], Some(2)),
        (class, &classroom[10], 0, &[(74, 8)], Some(8)),
        (class, &classroom[10], 1, &[(74, 5)], Some(5)),
        (class, &classroom[10], 2, &[(74, 6)], Some(6)),
        (reading, article, 0, &[(77, 5), (78, 1)], Some(6)),
        (reading, article, 1, &[(78, 6)], Some(6)),
        (reading, article, 2, &[(78, 6)], Some(6)),
        (reading, article, 3, &[(78, 3)], Some(3)),
        (reading, article, 5, &[(79, 6)], Some(6)),
        (optional, &selected[0], 0, &[(79, 2), (80, 2)], Some(4)),
        (optional, &selected[0], 1, &[(80, 7)], Some(7)),
        (optional, &selected[1], 0, &[(80, 2)], Some(2)),
        (optional, &selected[1], 1, &[(80, 2)], Some(2)),
        (optional, &selected[3], 0, &[(81, 4)], Some(4)),
        (optional, &selected[3], 1, &[(81, 5)], Some(4)),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid required volume 2 lesson 4 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    let writers = &classroom[5];
    ensure!(
        writers
            .subitems
            .iter()
            .all(|part| part.response_slots == Some(4)
                && russian_exercise_parts_match(
                    &part.subitems,
                    &[(70, 4)],
                    &writers.topics,
                    class
                )
                && part
                    .subitems
                    .iter()
                    .map(|item| item.printed_label.as_deref())
                    .eq(["出生日期", "逝世日期", "百年纪年", "三百年纪年"].map(Some))),
        "incomplete required volume 2 lesson 4 writer date records"
    );
    for item in &selected[8].subitems {
        ensure!(
            graph.questions_for(&item.topic).iter().any(|id| {
                graph.questions.get(id).is_some_and(|question| question.transfer
                    && question.figure.as_ref().is_some_and(|figure| {
                        figure.marks.iter().any(|mark| matches!(mark, crate::catalog::FigureMark::Label { text, .. } if text == "15"))
                    }))
            }),
            "missing calendar figure for {}", item.topic
        );
    }
    Ok(())
}

fn check_russian_senior_required2_lesson4_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let first_page = [
        "блин",
        "весе́нний",
        "война́",
        "восемна́дцатый",
        "восемьсо́т",
        "горя́чий",
        "да́та",
        "двадца́тый",
        "двена́дцатый",
    ];
    let second_page = [
        "девятна́дцатый",
        "девятьсо́т",
        "ма́стер",
        "мастерска́я",
        "матрёшка",
        "междунаро́дный",
        "моро́з",
        "наде́яться",
        "нового́дний",
        "оди́ннадцатый",
        "оте́чественный",
        "отмеча́ть/отме́тить",
        "побе́да",
        "пожела́ние",
        "поздравле́ние",
        "помо́щник",
        "пра́здничный",
        "проща́ться/прости́ться",
        "пятна́дцатый",
        "семна́дцатый",
        "семьсо́т",
        "тридца́тый",
        "трина́дцатый",
        "украша́ть/укра́сить",
        "четы́рнадцатый",
        "шестна́дцатый",
        "шампа́нское",
        "юбиле́й",
    ];
    let elective = ["пра́здновать", "Снегу́рочка", "ветера́н"];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(first_page
                .map(|word| (83, word, false))
                .into_iter()
                .chain(second_page.map(|word| (84, word, false)))
                .chain(elective.map(|word| (84, word, true))))
            && section.lesson_vocabulary.iter().all(|term| {
                let related = (term.word == "горя́чий").then_some("горячо́");
                term.proper == (term.word == "Снегу́рочка")
                    && term.related_form.as_deref() == related
                    && (!term.word.contains('/') || term.inflected_forms.len() == 6)
            })
            && section
                .lesson_vocabulary
                .iter()
                .map(|term| (term.topic.as_str(), term.printed_page))
                .eq(section
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))),
        "incomplete senior Russian required volume 2 lesson 4 wordlist"
    );
    Ok(())
}

fn check_russian_senior_required2_lesson5(
    graph: &Catalog,
    book: &RussianTextbook,
    sections: &[RussianTextbookSection],
) -> Result<usize> {
    check_russian_senior_lesson_sections(
        sections,
        "Уро́к 5 · Что вы еди́те на за́втрак?",
        "第 5 课 · 饮食与餐厅",
        [
            [85, 85],
            [86, 86],
            [87, 98],
            [98, 101],
            [101, 107],
            [108, 108],
        ],
    )?;
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 2 lesson 5 sections");
    };
    let exercises = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (86, &[], None),
                (86, &[(86, 2)], Some(7)),
                (86, &[(86, 4)], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (87, &[(87, 3), (88, 3)], Some(6)),
                (88, &[(88, 6)], Some(6)),
                (88, &[(89, 6)], Some(6)),
                (89, &[(89, 6)], Some(6)),
                (90, &[(90, 2)], Some(2)),
                (90, &[(90, 2), (91, 4)], Some(6)),
                (91, &[(91, 6)], Some(6)),
                (92, &[(92, 2)], None),
                (92, &[], None),
                (93, &[(93, 4)], Some(12)),
                (94, &[(94, 5)], Some(5)),
                (94, &[(94, 5)], Some(4)),
                (96, &[(96, 2), (97, 1)], None),
                (97, &[(97, 6)], Some(6)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (98, &[(98, 5)], Some(5)),
                (98, &[(98, 6)], Some(6)),
                (100, &[(100, 3), (101, 2)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (101, &[(101, 2), (102, 10)], Some(13)),
                (103, &[(103, 6)], Some(6)),
                (103, &[(103, 3)], Some(3)),
                (103, &[(104, 6)], Some(6)),
                (104, &[(104, 3)], Some(3)),
                (105, &[], None),
                (105, &[(105, 2), (106, 2)], None),
                (106, &[(106, 2), (107, 2)], Some(4)),
                (107, &[(107, 8)], Some(8)),
            ],
        ),
    ])?;
    check_russian_senior_required2_lesson5_parts(graph, prep, class, reading, optional)?;
    check_russian_senior_required2_lesson5_wordlist(vocabulary)?;
    ensure!(
        [class, reading]
            .iter()
            .map(|section| section.grammar_items.len())
            .eq([15, 6])
            && [class, reading]
                .iter()
                .all(|section| section.grammar_items.iter().all(|item| {
                    !item.heading.is_empty()
                        && section.topics.iter().any(|topic| {
                            topic.id == item.topic && topic.printed_page == item.printed_page
                        })
                }))
            && [class, optional]
                .iter()
                .all(|section| !section.supporting_references.is_empty()
                    && section.supporting_references.iter().all(|reference| {
                        reference.reference.starts_with("https://")
                            && section
                                .topics
                                .iter()
                                .any(|topic| topic.id == reference.topic)
                    }))
            && class.topics.iter().any(|topic| {
                topic.id == "ru.pep-senior2-lesson5-hear-song-humor" && topic.printed_page == 98
            })
            && optional.literary_works.len() == 1
            && optional.literary_works.iter().all(|work| {
                work.printed_page == 105
                    && work.author == "Л. Н. Толсто́й"
                    && work.title == "Стари́к и я́блони"
                    && book.facsimile_pages.get(&105) == Some(&work.reference)
                    && optional
                        .topics
                        .iter()
                        .any(|topic| topic.id == work.topic && topic.printed_page == 105)
            }),
        "incomplete required volume 2 lesson 5 grammar, food song, or literary references"
    );
    Ok(exercises)
}

fn check_russian_senior_required2_lesson5_parts(
    graph: &Catalog,
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let classroom = &class.classroom_exercises;
    let article = &reading.reading_exercises[2];
    let selected = &optional.after_class;
    let layouts: [RussianSeniorNestedLayout<'_>; 18] = [
        (prep, &prep.before_class[1], 0, &[(86, 3)], Some(3)),
        (prep, &prep.before_class[1], 1, &[(86, 4)], Some(4)),
        (class, &classroom[7], 0, &[(92, 5)], Some(5)),
        (class, &classroom[7], 1, &[(92, 6)], Some(6)),
        (class, &classroom[9], 0, &[(93, 4)], Some(3)),
        (class, &classroom[9], 1, &[(93, 3)], Some(3)),
        (class, &classroom[9], 2, &[(93, 3)], Some(3)),
        (class, &classroom[9], 3, &[(93, 3)], Some(3)),
        (class, &classroom[12], 0, &[(96, 3)], Some(3)),
        (class, &classroom[12], 1, &[(96, 3), (97, 1)], Some(4)),
        (class, &classroom[12], 2, &[(97, 5)], Some(5)),
        (reading, article, 0, &[(100, 4)], Some(4)),
        (reading, article, 1, &[(100, 6)], Some(6)),
        (reading, article, 2, &[(100, 5)], Some(5)),
        (reading, article, 4, &[(101, 6)], Some(6)),
        (optional, &selected[6], 1, &[(106, 2)], None),
        (optional, &selected[6], 2, &[(106, 2)], Some(2)),
        (optional, &selected[6], 3, &[(106, 2)], Some(2)),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid required volume 2 lesson 5 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    for (item, (label, length)) in selected[8].subitems.iter().zip([
        ("1", 5),
        ("2а", 6),
        ("3", 5),
        ("4", 6),
        ("2б", 6),
        ("5", 6),
        ("6", 7),
        ("7", 6),
    ]) {
        ensure!(
            item.printed_label.as_deref() == Some(label)
                && graph.questions_for(&item.topic).iter().any(|id| {
                    graph.questions.get(id).is_some_and(|question| {
                        question.transfer
                            && question.figure.as_ref().is_some_and(|figure| {
                                figure
                                    .marks
                                    .iter()
                                    .filter(|mark| {
                                        matches!(mark, crate::catalog::FigureMark::Dot { .. })
                                    })
                                    .count()
                                    == length
                            })
                    })
                }),
            "missing or incorrect crossword grid for {}",
            item.topic
        );
    }
    Ok(())
}

fn check_russian_senior_required2_lesson5_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let words = [
        "аппети́т",
        "борщ",
        "десе́рт",
        "зака́зывать/заказа́ть",
        "заку́ска",
        "икра́",
        "карто́шка",
        "ка́ша",
        "котле́та",
        "ку́рица",
        "ку́шать/поку́шать",
        "лук",
        "ма́сло",
        "меню́",
        "морко́вь",
        "моро́женое",
        "нездоро́виться",
        "о́стрый",
        "официа́нт",
        "па́лочки",
        "пиро́г",
        "пи́ща",
        "по́вар",
        "помидо́р",
        "предлага́ть/предложи́ть",
        "про́бовать/попро́бовать",
        "реце́пт",
        "сала́т",
        "свёкла",
        "сла́дкий",
        "сок",
        "сыр",
        "у́тка",
        "хоте́ться",
        "шашлы́к",
        "яйцо́",
    ];
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (
                term.printed_page,
                term.word.as_str(),
                term.elective,
                term.proper
            ))
            .eq(words.map(|word| (108, word, false, false)))
            && section.lesson_vocabulary.iter().all(|term| {
                let related = match term.word.as_str() {
                    "о́стрый" => Some("о́стро"),
                    "официа́нт" => Some("официа́нтка"),
                    "сла́дкий" => Some("сла́дко"),
                    _ => None,
                };
                term.related_form.as_deref() == related
                    && (!term.word.contains('/') || term.inflected_forms.len() == 6)
            })
            && section
                .lesson_vocabulary
                .iter()
                .map(|term| (term.topic.as_str(), term.printed_page))
                .eq(section
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))),
        "incomplete senior Russian required volume 2 lesson 5 wordlist"
    );
    Ok(())
}

type RussianSeniorNestedLayout<'a> = (
    &'a RussianTextbookSection,
    &'a RussianExercise,
    usize,
    &'static [(u16, usize)],
    Option<usize>,
);

fn check_russian_senior_required2_nested_parts(
    prep: &RussianTextbookSection,
    class: &RussianTextbookSection,
    reading: &RussianTextbookSection,
    optional: &RussianTextbookSection,
) -> Result<()> {
    let questions = &prep.before_class[1];
    let classroom = &class.classroom_exercises;
    let story = &reading.reading_exercises[1];
    let choice = &optional.after_class;
    let layouts: [RussianSeniorNestedLayout<'_>; 14] = [
        (prep, questions, 0, &[(2, 8)], Some(8)),
        (prep, questions, 1, &[(2, 3), (3, 5)], Some(8)),
        (class, &classroom[0], 0, &[(4, 2)], Some(2)),
        (class, &classroom[3], 0, &[(7, 6)], Some(6)),
        (class, &classroom[3], 1, &[(7, 6)], Some(6)),
        (class, &classroom[4], 2, &[(8, 5)], None),
        (class, &classroom[5], 0, &[(8, 3)], Some(3)),
        (class, &classroom[5], 1, &[(8, 3)], Some(3)),
        (class, &classroom[6], 0, &[(9, 2)], None),
        (class, &classroom[6], 1, &[(9, 3), (10, 1)], None),
        (reading, story, 0, &[(15, 3), (16, 4)], None),
        (reading, story, 4, &[(16, 1), (17, 2)], Some(24)),
        (reading, story, 5, &[(17, 4)], Some(4)),
        (optional, &choice[0], 0, &[(18, 2)], Some(2)),
    ];
    for (section, exercise, index, pages, slots) in layouts {
        let part = &exercise.subitems[index];
        ensure!(
            part.response_slots == slots
                && russian_exercise_parts_match(&part.subitems, pages, &exercise.topics, section),
            "invalid required volume 2 exercise detail {} / {} / {}",
            section.chapter,
            exercise.number,
            part.number
        );
    }
    ensure!(
        classroom[9]
            .subitems
            .iter()
            .map(|part| part.printed_label.as_deref())
            .eq(["Ми́ша", "Са́ша", "Ле́на", "А́лла", "Оле́г", "Андре́й"].map(Some))
            && choice[8]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq([
                    "第 1 行 · готов_ю",
                    "第 2 行 · вы_чу",
                    "第 3 行 · встре_у",
                    "第 4 行 · про_у",
                    "第 5 行 · отв_чу"
                ]
                .map(Some)),
        "incomplete required volume 2 named interviews or crossword"
    );
    Ok(())
}

fn check_russian_senior_required2_wordlist(section: &RussianTextbookSection) -> Result<()> {
    let page22 = [
        "вне́шний",
        "во́зраст",
        "вре́менный",
        "глу́пый",
        "еда́",
        "жа́дный",
        "журнали́ст",
        "землетрясе́ние",
        "зна́чит",
        "интервью́",
    ];
    let page23 = [
        "красота́",
        "медве́дь",
        "молчали́вый",
        "общи́тельный",
        "пала́тка",
        "пече́нье",
        "плащ",
        "подходи́ть/подойти́",
        "пожило́й",
        "посло́вица",
        "ра́достный",
        "ра́дость",
        "ра́зный",
        "рисова́ть/нарисова́ть",
        "рюкза́к",
        "серди́тый",
        "ска́зка",
        "ска́чивать/скача́ть",
        "скро́мный",
        "убега́ть/убежа́ть",
        "уда́ча",
        "фле́шка",
        "фотоаппара́т",
        "шути́ть/пошути́ть",
        "эконо́мить/сэконо́мить",
    ];
    let elective = ["добродушный", "лови́ть мыше́й", "стра́нное поведе́ние"];
    let expected = page22
        .map(|word| (22, word, false))
        .into_iter()
        .chain(page23.map(|word| (23, word, false)))
        .chain(elective.map(|word| (23, word, true)));
    ensure!(
        section
            .lesson_vocabulary
            .iter()
            .map(|term| (term.printed_page, term.word.as_str(), term.elective))
            .eq(expected)
            && section.lesson_vocabulary.iter().all(|term| {
                let related = match term.word.as_str() {
                    "вре́менный" => Some("вре́менно"),
                    "глу́пый" => Some("глу́по"),
                    "жа́дный" => Some("жа́дно"),
                    "ра́достный" => Some("ра́достно"),
                    "серди́тый" => Some("серди́то"),
                    "скро́мный" => Some("скро́мно"),
                    _ => None,
                };
                let valid_forms = match term.word.as_str() {
                    "подходи́ть/подойти́" => term.inflected_forms.len() == 9,
                    word if word.contains('/') => term.inflected_forms.len() == 6,
                    _ => term.inflected_forms.len() <= 2,
                };
                !term.proper && term.related_form.as_deref() == related && valid_forms
            })
            && section
                .lesson_vocabulary
                .iter()
                .map(|term| (term.topic.as_str(), term.printed_page))
                .collect::<BTreeSet<_>>()
                == section
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))
                    .collect(),
        "incomplete senior Russian required volume 2 lesson 1 wordlist"
    );
    Ok(())
}

fn check_russian_senior_required1_lesson1(sections: &[RussianTextbookSection]) -> Result<usize> {
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 1 lesson 1 sections");
    };
    let count = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[(2, &[], None), (2, &[(2, 2)], Some(10)), (3, &[], Some(4))],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (4, &[], Some(4)),
                (4, &[], Some(3)),
                (4, &[], None),
                (5, &[(5, 3)], None),
                (5, &[], None),
                (7, &[(7, 3)], None),
                (8, &[], None),
                (8, &[(8, 9)], None),
                (9, &[], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[(10, &[(10, 4)], None), (12, &[(12, 4), (13, 1)], None)],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (13, &[(13, 5)], None),
                (14, &[], Some(7)),
                (14, &[], Some(1)),
                (14, &[(14, 3)], None),
                (15, &[], Some(8)),
                (15, &[], None),
                (16, &[], Some(4)),
                (16, &[], Some(1)),
            ],
        ),
    ])?;
    let prep_exchange = &prep.before_class[1];
    let comprehension = &class.classroom_exercises[5];
    let robot = &reading.reading_exercises[1];
    ensure!(
        prep_exchange
            .subitems
            .iter()
            .zip(["填写答话", "填写问话"])
            .all(|(part, label)| {
                part.printed_label.as_deref() == Some(label)
                    && part.response_slots == Some(5)
                    && russian_exercise_parts_match(
                        &part.subitems,
                        &[(2, 5)],
                        &prep_exchange.topics,
                        prep,
                    )
            })
            && comprehension.subitems[0].response_slots == Some(5)
            && russian_exercise_parts_match(
                &comprehension.subitems[1].subitems,
                &[(7, 5)],
                &comprehension.topics,
                class,
            )
            && russian_exercise_parts_match(
                &robot.subitems[0].subitems,
                &[(12, 4)],
                &robot.topics,
                reading
            )
            && russian_exercise_parts_match(
                &robot.subitems[1].subitems,
                &[(12, 5)],
                &robot.topics,
                reading
            )
            && robot.subitems[3].response_slots == Some(3)
            && robot.subitems[4].response_slots == Some(3),
        "invalid Russian senior required volume 1 grouped response evidence"
    );

    const WORDS: [&str; 44] = [
        "аккура́тный",
        "бу́дущий",
        "вне́шность",
        "возвраща́ться/возврати́ться",
        "во́лосы",
        "встреча́ть/встре́тить",
        "встреча́ться/встре́титься",
        "вы́глядеть",
        "голубо́й",
        "гру́стный",
        "диало́г",
        "злой",
        "информа́ция",
        "ко́фта",
        "образе́ц",
        "обсужда́ть/обсуди́ть",
        "обяза́тельный",
        "однокла́ссник",
        "па́ра",
        "по́лный",
        "происходи́ть/произойти́",
        "разгово́р",
        "рост",
        "составля́ть/соста́вить",
        "сочине́ние",
        "стро́йный",
        "те́ма",
        "трудолюби́вый",
        "удивля́ть/удиви́ть",
        "умыва́ться/умы́ться",
        "фигу́ра",
        "хара́ктер",
        "худо́й",
        "ще́дрый",
        "ю́бка",
        "заполня́ть табли́цу",
        "интона́ция",
        "исправля́ть оши́бки",
        "представля́ть себе́",
        "произноше́ние",
        "прослу́шать аудиоза́пись",
        "тематические слова́",
        "Вы́полните тест.",
        "Разыгра́йте диало́г.",
    ];
    let terms = &vocabulary.lesson_vocabulary;
    ensure!(
        terms.iter().map(|term| term.word.as_str()).eq(WORDS)
            && terms.iter().enumerate().all(|(i, term)| {
                term.printed_page == if i < 32 { 17 } else { 18 }
                    && term.elective == (i >= 35)
                    && vocabulary.topics.iter().any(|entry| {
                        entry.id == term.topic && entry.printed_page == term.printed_page
                    })
            })
            && terms
                .iter()
                .filter_map(|term| term.related_form.as_deref())
                .eq(["аккура́тно", "бу́дущее", "гру́стно", "обяза́тельно", "ще́дро",])
            && terms[4].inflected_forms == ["воло́с", "волоса́м"],
        "invalid Russian senior required volume 1 lesson 1 vocabulary"
    );
    Ok(count)
}

fn check_russian_senior_required1_lesson2(sections: &[RussianTextbookSection]) -> Result<usize> {
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 1 lesson 2 sections");
    };
    let count = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (20, &[], None),
                (20, &[(20, 2)], Some(12)),
                (21, &[], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (22, &[(22, 12)], Some(12)),
                (24, &[(24, 4)], None),
                (25, &[(25, 2)], None),
                (26, &[], None),
                (26, &[(27, 6)], None),
                (28, &[], None),
                (28, &[], None),
                (29, &[(29, 6)], None),
                (29, &[(29, 6)], None),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (30, &[(30, 2), (31, 4)], Some(11)),
                (32, &[(32, 3), (33, 1)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (33, &[(33, 1), (34, 4)], None),
                (34, &[], Some(8)),
                (34, &[], Some(7)),
                (35, &[], Some(4)),
                (35, &[], None),
                (36, &[], None),
                (36, &[], Some(2)),
                (37, &[], Some(5)),
                (37, &[], None),
            ],
        ),
    ])?;
    let exchange = &prep.before_class[1];
    let compare = &class.classroom_exercises[1];
    let diary = &class.classroom_exercises[2];
    let self_forms = &reading.reading_exercises[0];
    let gift = &reading.reading_exercises[1];
    ensure!(
        exchange
            .subitems
            .iter()
            .zip(["补全答话", "补全问话或提议"])
            .all(|(part, label)| {
                part.printed_label.as_deref() == Some(label)
                    && part.response_slots == Some(6)
                    && russian_exercise_parts_match(
                        &part.subitems,
                        &[(20, 6)],
                        &exchange.topics,
                        prep,
                    )
            })
            && compare.subitems[1].response_slots == Some(10)
            && diary.subitems[1].response_slots == Some(20)
            && russian_exercise_parts_match(
                &diary.subitems[0].subitems,
                &[(25, 5)],
                &diary.topics,
                class
            )
            && self_forms
                .subitems
                .iter()
                .map(|part| part.response_slots)
                .eq([1, 2, 2, 3, 2, 1].map(Some))
            && gift.subitems.iter().zip([8, 3, 2, 7]).all(|(part, size)| {
                russian_exercise_parts_match(
                    &part.subitems,
                    &[(part.printed_page, size)],
                    &gift.topics,
                    reading,
                )
            })
            && gift.subitems[1]
                .subitems
                .iter()
                .map(|part| part.response_slots)
                .eq([2, 2, 1].map(Some))
            && gift.subitems[3]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq([
                    "女教师",
                    "男学生 A",
                    "男学生 Б",
                    "男学生 В",
                    "女学生 A",
                    "女学生 Б",
                    "女学生 В"
                ]
                .map(Some)),
        "invalid Russian senior required volume 1 lesson 2 grouped response evidence"
    );

    const WORDS: [&str; 36] = [
        "ви́рус",
        "всего́",
        "дво́йка",
        "задава́ть/зада́ть",
        "заня́тие",
        "заря́дка",
        "зна́ние",
        "исполня́ть/испо́лнить",
        "исправля́ть/испра́вить",
        "компью́терный",
        "литерату́ра",
        "материа́л",
        "мо́жет быть",
        "наве́рное",
        "ну́жный",
        "обща́ться",
        "о́тдых",
        "отме́тка",
        "оце́нка",
        "по́чта",
        "продолжа́ться/продо́лжиться",
        "пятёрка",
        "расписа́ние",
        "росси́йский",
        "сам",
        "сове́т",
        "совреме́нный",
        "тво́рчество",
        "те́хника",
        "то́лько что",
        "тро́йка",
        "физкульту́ра",
        "четвёрка",
        "шко́льный",
        "электро́нный",
        "Обратите внимание на произношение.",
    ];
    let terms = &vocabulary.lesson_vocabulary;
    ensure!(
        terms.iter().map(|term| term.word.as_str()).eq(WORDS)
            && terms.iter().enumerate().all(|(i, term)| {
                term.printed_page == if i < 4 { 37 } else { 38 }
                    && term.elective == (i == WORDS.len() - 1)
                    && vocabulary.topics.iter().any(|entry| {
                        entry.id == term.topic && entry.printed_page == term.printed_page
                    })
            })
            && terms
                .iter()
                .filter_map(|term| term.related_form.as_deref())
                .eq(["зада́ть", "испо́лнить", "испра́вить", "продо́лжиться"])
            && terms[3].inflected_forms.len() == 13
            && terms[24].inflected_forms == ["сама́", "само́", "са́ми"],
        "invalid Russian senior required volume 1 lesson 2 vocabulary"
    );
    Ok(count)
}

fn check_russian_senior_required1_lesson3(sections: &[RussianTextbookSection]) -> Result<usize> {
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 1 lesson 3 sections");
    };
    let count = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (40, &[], None),
                (40, &[(40, 2)], Some(16)),
                (41, &[], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (41, &[(41, 1), (42, 1)], None),
                (42, &[], Some(5)),
                (42, &[], Some(6)),
                (43, &[(43, 2)], None),
                (44, &[], Some(9)),
                (45, &[(45, 1), (46, 3)], None),
                (47, &[], Some(2)),
                (47, &[], None),
                (48, &[(48, 3)], None),
                (49, &[(49, 4)], Some(8)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (50, &[(50, 5)], Some(10)),
                (50, &[], None),
                (52, &[(52, 4), (53, 2)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (54, &[(54, 3)], Some(12)),
                (55, &[(55, 3)], Some(9)),
                (55, &[], None),
                (55, &[(55, 4)], None),
                (56, &[], Some(5)),
                (57, &[], None),
                (58, &[], Some(4)),
                (58, &[], Some(3)),
                (59, &[], None),
            ],
        ),
    ])?;
    let exchange = &prep.before_class[1];
    let sentence_completion = &class.classroom_exercises[0];
    let resemblance = &class.classroom_exercises[3];
    let album = &class.classroom_exercises[5];
    let dialogue = &class.classroom_exercises[8];
    let pushkin = &class.classroom_exercises[9];
    ensure!(
        exchange
            .subitems
            .iter()
            .zip([
                ("补全答话", &[(40, 8)][..]),
                ("补全问话", &[(40, 4), (41, 4)][..])
            ])
            .all(|(part, (label, pages))| {
                part.printed_label.as_deref() == Some(label)
                    && part.response_slots == Some(8)
                    && russian_exercise_parts_match(&part.subitems, pages, &exchange.topics, prep)
            })
            && sentence_completion.subitems.iter().all(|part| {
                russian_exercise_parts_match(
                    &part.subitems,
                    &[(42, 5)],
                    &sentence_completion.topics,
                    class,
                )
            })
            && resemblance.subitems.iter().all(|part| {
                russian_exercise_parts_match(&part.subitems, &[(43, 4)], &resemblance.topics, class)
            })
            && album.subitems[0].response_slots == Some(18)
            && russian_exercise_parts_match(
                &album.subitems[1].subitems,
                &[(46, 5)],
                &album.topics,
                class
            )
            && russian_exercise_parts_match(
                &album.subitems[2].subitems,
                &[(46, 2)],
                &album.topics,
                class
            )
            && dialogue.subitems[0].response_slots == Some(2)
            && russian_exercise_parts_match(
                &dialogue.subitems[1].subitems,
                &[(48, 5)],
                &dialogue.topics,
                class
            )
            && pushkin
                .subitems
                .iter()
                .zip(["Мария", "Александр", "Григорий", "Наталья"])
                .all(|(part, label)| {
                    part.printed_label.as_deref() == Some(label) && part.response_slots == Some(2)
                }),
        "invalid Russian senior required volume 1 lesson 3 classroom response evidence"
    );

    let growth = &reading.reading_exercises[0];
    let teacher_story = &reading.reading_exercises[2];
    let word_choice = &optional.after_class[0];
    let family_tree = &optional.after_class[1];
    let scenes = &optional.after_class[3];
    ensure!(
        growth
            .subitems
            .iter()
            .all(|part| part.response_slots == Some(2))
            && russian_exercise_parts_match(
                &teacher_story.subitems[1].subitems,
                &[(52, 4)],
                &teacher_story.topics,
                reading
            )
            && teacher_story.subitems[3].response_slots == Some(1)
            && russian_exercise_parts_match(
                &teacher_story.subitems[4].subitems,
                &[(53, 8)],
                &teacher_story.topics,
                reading
            )
            && russian_exercise_parts_match(
                &teacher_story.subitems[5].subitems,
                &[(53, 6)],
                &teacher_story.topics,
                reading
            )
            && teacher_story.subitems[5]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq([
                    "女教师",
                    "奥莉娅",
                    "谢廖沙",
                    "男学生 А",
                    "男学生 Б",
                    "女学生 А"
                ]
                .map(Some))
            && russian_exercise_parts_match(
                &word_choice.subitems[0].subitems,
                &[(54, 3)],
                &word_choice.topics,
                optional
            )
            && russian_exercise_parts_match(
                &word_choice.subitems[1].subitems,
                &[(54, 2)],
                &word_choice.topics,
                optional
            )
            && word_choice.subitems[2].response_slots == Some(7)
            && family_tree
                .subitems
                .iter()
                .map(|part| part.response_slots)
                .eq([2, 3, 4].map(Some))
            && scenes
                .subitems
                .iter()
                .zip([3, 3, 3, 2])
                .all(|(part, size)| {
                    russian_exercise_parts_match(
                        &part.subitems,
                        &[(55, size)],
                        &scenes.topics,
                        optional,
                    )
                }),
        "invalid Russian senior required volume 1 lesson 3 reading or elective response evidence"
    );

    const SHORT_NAMES: [&str; 10] = [
        "Андрю́ша 对应 Андре́й",
        "Ва́ня 对应 Ива́н",
        "Воло́дя 对应 Влади́мир",
        "Гри́ша 对应 Григо́рий",
        "Ко́ля 对应 Никола́й",
        "Лю́ба 对应 Любо́вь",
        "Ма́ша 对应 Мари́я",
        "На́дя 对应 Наде́жда",
        "Ната́ша 对应 Ната́лья",
        "Са́ша 对应 Алекса́ндр、Алекса́ндра",
    ];
    ensure!(
        class
            .grammar_items
            .iter()
            .skip(12)
            .map(|item| item.heading.as_str())
            .eq(SHORT_NAMES)
            && class.grammar_items.iter().skip(12).all(|item| {
                item.printed_page == 44
                    && class
                        .topics
                        .iter()
                        .any(|entry| entry.id == item.topic && entry.printed_page == 44)
            })
            && class
                .cultural_figures
                .iter()
                .map(|entry| (entry.printed_page, entry.russian_name.as_str()))
                .eq([(49, "Александр Сергеевич Пушкин")])
            && reading
                .cultural_figures
                .iter()
                .map(|entry| (entry.printed_page, entry.russian_name.as_str()))
                .eq([(53, "Лев Николаевич Толстой")])
            && reading
                .literary_works
                .iter()
                .map(|entry| (entry.printed_page, entry.title.as_str()))
                .eq([(53, "Анна Каренина")]),
        "invalid Russian senior required volume 1 lesson 3 family names or cultural records"
    );

    const WORDS: [&str; 36] = [
        "абза́ц",
        "бе́дный",
        "бли́зкий",
        "бога́тый",
        "воспи́тывать/воспита́ть",
        "гото́виться",
        "де́тский",
        "докуме́нт",
        "дру́жный",
        "изменя́ться/измени́ться",
        "любо́вь",
        "ма́ло",
        "называ́ть/назва́ть",
        "наступа́ть/наступи́ть",
        "не́который",
        "отдава́ть/отда́ть",
        "о́тчество",
        "пе́нсия",
        "по́льзоваться",
        "произведе́ние",
        "про́сьба",
        "расска́з",
        "расти́/вы́расти",
        "рожда́ться/роди́ться",
        "сажа́ть/посади́ть",
        "сего́дняшний",
        "со́бственный",
        "согла́сный",
        "сты́дно",
        "тради́ция",
        "уваже́ние",
        "фотографи́ровать/сфотографи́ровать",
        "чу́вство",
        "племя́нник",
        "поколе́ние",
        "Разделитесь на три группы.",
    ];
    let terms = &vocabulary.lesson_vocabulary;
    ensure!(
        terms.iter().map(|term| term.word.as_str()).eq(WORDS)
            && terms.iter().enumerate().all(|(i, term)| {
                term.printed_page == if i < 9 { 59 } else { 60 }
                    && term.elective == (i >= 33)
                    && vocabulary.topics.iter().any(|entry| {
                        entry.id == term.topic && entry.printed_page == term.printed_page
                    })
            })
            && terms
                .iter()
                .filter_map(|term| term.related_form.as_deref())
                .eq([
                    "бе́дно",
                    "бли́зко",
                    "бога́то",
                    "воспита́ть",
                    "дру́жно",
                    "измени́ться",
                    "назва́ть",
                    "наступи́ть",
                    "отда́ть",
                    "вы́расти",
                    "роди́ться",
                    "посади́ть",
                    "со́бственно",
                    "сфотографи́ровать"
                ])
            && terms[15].inflected_forms.len() == 14
            && terms[22].inflected_forms.len() == 14,
        "invalid Russian senior required volume 1 lesson 3 vocabulary"
    );
    Ok(count)
}

fn check_russian_senior_required1_lesson4(sections: &[RussianTextbookSection]) -> Result<usize> {
    let [_, prep, class, reading, optional, vocabulary] = sections else {
        anyhow::bail!("missing Russian senior required volume 1 lesson 4 sections");
    };
    let count = check_russian_senior_activities([
        (
            prep,
            &prep.before_class,
            &[
                (62, &[], None),
                (62, &[(62, 2)], Some(8)),
                (62, &[], Some(4)),
            ],
        ),
        (
            class,
            &class.classroom_exercises,
            &[
                (64, &[(64, 2), (65, 2)], None),
                (65, &[(65, 6)], None),
                (66, &[(66, 6)], None),
                (67, &[(68, 6)], None),
                (68, &[(68, 1), (69, 1)], None),
                (69, &[(69, 2), (70, 5)], None),
                (70, &[(70, 4), (71, 2)], Some(6)),
                (72, &[(72, 3)], None),
                (73, &[], Some(10)),
            ],
        ),
        (
            reading,
            &reading.reading_exercises,
            &[
                (74, &[], Some(2)),
                (74, &[], Some(8)),
                (75, &[], None),
                (76, &[(76, 3), (77, 3)], None),
            ],
        ),
        (
            optional,
            &optional.after_class,
            &[
                (78, &[(78, 16)], Some(18)),
                (78, &[(78, 5), (79, 1)], None),
                (79, &[], Some(10)),
                (79, &[(79, 5)], Some(5)),
                (79, &[(79, 1), (80, 2)], None),
                (80, &[(80, 1), (81, 1)], None),
                (81, &[], Some(2)),
                (81, &[(81, 6), (82, 11)], Some(17)),
            ],
        ),
    ])?;
    let prep_exchange = &prep.before_class[1];
    let weather_dialogue = &class.classroom_exercises[7];
    let nature_text = &reading.reading_exercises[3];
    let comparative_forms = &optional.after_class[0];
    let letter = &optional.after_class[5];
    let crossword = &optional.after_class[7];
    ensure!(
        prep_exchange.subitems.iter().all(|part| {
            part.response_slots == Some(4)
                && russian_exercise_parts_match(
                    &part.subitems,
                    &[(62, 4)],
                    &prep_exchange.topics,
                    prep,
                )
        }) && class.classroom_exercises[4].subitems[0].response_slots == Some(5)
            && class.classroom_exercises[5]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq(["李明", "安东", "王丽丽", "何英", "张思琳", "妮娜", "孙达"].map(Some))
            && russian_exercise_parts_match(
                &weather_dialogue.subitems[0].subitems,
                &[(72, 3)],
                &weather_dialogue.topics,
                class
            )
            && weather_dialogue.subitems[0]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq(["惊讶", "解释", "提议"].map(Some))
            && russian_exercise_parts_match(
                &weather_dialogue.subitems[1].subitems,
                &[(72, 6)],
                &weather_dialogue.topics,
                class
            )
            && russian_exercise_parts_match(
                &nature_text.subitems[0].subitems,
                &[(76, 7)],
                &nature_text.topics,
                reading
            )
            && russian_exercise_parts_match(
                &nature_text.subitems[1].subitems,
                &[(76, 6)],
                &nature_text.topics,
                reading
            )
            && nature_text.subitems[4].response_slots == Some(2)
            && comparative_forms.subitems[0].response_slots == Some(3)
            && russian_exercise_parts_match(
                &comparative_forms.subitems[0].subitems,
                &[(78, 3)],
                &comparative_forms.topics,
                optional
            )
            && optional.after_class[3]
                .subitems
                .iter()
                .map(|part| part.printed_label.as_deref())
                .eq(["采花禁令", "保护青蛙", "鸟食槽", "捕蝶禁令", "勿折树枝"].map(Some))
            && letter.subitems[1].response_slots == Some(4)
            && crossword.subitems.iter().enumerate().all(|(i, part)| {
                part.printed_label.as_deref() == Some(if i < 8 { "横向" } else { "纵向" })
                    && part.topic == format!("ru.pep-senior1-lesson4-crossword-{}", i + 1)
            })
            && reading
                .cultural_figures
                .iter()
                .map(|entry| (entry.printed_page, entry.russian_name.as_str()))
                .eq([(77, "Иван Иванович Шишкин")]),
        "invalid Russian senior required volume 1 lesson 4 activity evidence"
    );

    const WORDS: [&str; 43] = [
        "бежа́ть",
        "бере́чь",
        "бо́лее",
        "броса́ть/бро́сить",
        "везде́",
        "вы́ход",
        "глубо́кий",
        "держа́ть",
        "дуб",
        "желе́зо",
        "занима́ть/заня́ть",
        "звезда́",
        "зо́лото",
        "из-за",
        "ко́шка",
        "кре́пкий",
        "лома́ть/слома́ть",
        "нефть",
        "окружа́ть/окружи́ть",
        "осо́бенный",
        "оставля́ть/оста́вить",
        "отве́тственность",
        "отправля́ть/отпра́вить",
        "па́нда",
        "побежда́ть/победи́ть",
        "по́здний",
        "пробле́ма",
        "разреша́ть/разреши́ть",
        "расте́ние",
        "сосна́",
        "часть",
        "челове́чество",
        "чем",
        "экологи́ческий",
        "эколо́гия",
        "му́сор",
        "царь",
        "рвать цветы́",
        "Санкт-Петербу́рг",
        "Шанха́й",
        "Байка́л",
        "Во́лга",
        "река́ Чанцзя́н",
    ];
    let terms = &vocabulary.lesson_vocabulary;
    ensure!(
        terms.iter().map(|term| term.word.as_str()).eq(WORDS)
            && terms.iter().enumerate().all(|(i, term)| {
                term.printed_page == if i < 8 { 82 } else { 83 }
                    && term.elective == (35..38).contains(&i)
                    && term.proper == (i >= 38)
                    && vocabulary.topics.iter().any(|entry| {
                        entry.id == term.topic && entry.printed_page == term.printed_page
                    })
            })
            && terms[1].inflected_forms
                == [
                    "берегу́",
                    "бережёшь",
                    "берегу́т",
                    "берёг",
                    "берегла́",
                    "берегли́"
                ]
            && terms
                .iter()
                .filter_map(|term| term.related_form.as_deref())
                .eq([
                    "бро́сить",
                    "глубоко́",
                    "заня́ть",
                    "кре́пко",
                    "слома́ть",
                    "окружи́ть",
                    "осо́бенно",
                    "оста́вить",
                    "отпра́вить",
                    "победи́ть",
                    "по́здно",
                    "разреши́ть"
                ]),
        "invalid Russian senior required volume 1 lesson 4 vocabulary"
    );
    Ok(count)
}

pub fn check_russian_grade9_upper(graph: &Catalog) -> Result<RussianGrade9UpperCoverage> {
    let book: RussianTextbook = serde_json::from_str(RUSSIAN_GRADE9_UPPER_GUIDANCE)?;
    let source = graph
        .sources
        .get(RUSSIAN_GRADE9_UPPER_SOURCE)
        .context("missing Russian Grade 9 upper volume source")?;
    let reader = format!(
        "https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId={RUSSIAN_GRADE9_UPPER_BOOK_ID}&catalogType=tchMaterial&subCatalog=tchMaterial"
    );
    let metadata = format!(
        "https://s-file-2.ykt.cbern.com.cn/zxx/ndrv2/resources/tch_material/details/{RUSSIAN_GRADE9_UPPER_BOOK_ID}.json"
    );
    ensure!(
        book.edition == RUSSIAN_PEP_EDITION
            && book.volume == RUSSIAN_GRADE9_UPPER_VOLUME
            && book.reference == source.url
            && book.reference == reader
            && book.platform_metadata.as_deref() == Some(metadata.as_str())
            && book.metadata_sha256.as_deref()
                == Some("ef644ceaa9d62e25f09c121a85f6cfb464ef24c1926f0545a6c2df724c26002e")
            && book.platform_page_count == Some(118)
            && book.public_preview_count.is_none()
            && book.image_offset == 7
            && book.page_images.is_empty()
            && book.transcribed_pages.is_empty()
            && book.facsimile_pages.keys().copied().eq(1..=108)
            && book.facsimile_pages.iter().all(|(page, url)| {
                [1, 2, 3].into_iter().any(|mirror| {
                    url == &format!(
                        "https://r{mirror}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{RUSSIAN_GRADE9_UPPER_BOOK_ID}.t/zh-CN/1786675956327/transcode/image/{}.jpg",
                        page + book.image_offset
                    )
                })
            }),
        "invalid Russian Grade 9 upper volume source"
    );
    type LessonCheck =
        fn(&RussianTextbookSection, &BTreeSet<&str>, usize) -> Result<RussianGrade9UpperCoverage>;
    let checks: [LessonCheck; 6] = [
        check_russian_grade9_upper_internet,
        check_russian_grade9_upper_celebrations,
        check_russian_grade9_upper_homeland,
        check_russian_grade9_upper_professions,
        check_russian_grade9_upper_leisure,
        check_russian_grade9_upper_shopping,
    ];
    let [lessons @ .., review, glossary] = book.sections.as_slice() else {
        anyhow::bail!("missing Russian Grade 9 upper review or glossary");
    };
    ensure!(
        lessons.len() == checks.len(),
        "invalid number of Russian Grade 9 upper lessons"
    );
    let mut placements = RussianPlacements::new();
    let mut coverage = RussianGrade9UpperCoverage::default();
    for (lesson, check) in lessons.iter().zip(checks) {
        let (ids, listening) =
            check_russian_textbook_topics(graph, &book, lesson, 9, &mut placements)?;
        let report = check(lesson, &ids, listening)?;
        coverage.placements += report.placements;
        coverage.listening += report.listening;
        coverage.exercises += report.exercises;
        coverage.subitems += report.subitems;
        coverage.grammar += report.grammar;
        coverage.words += report.words;
        coverage.thematic_words += report.thematic_words;
        coverage.expressions += report.expressions;
        coverage.cultural_figures += report.cultural_figures;
        coverage.literary_works += report.literary_works;
    }
    let (ids, listening) = check_russian_textbook_topics(graph, &book, review, 9, &mut placements)?;
    let (exercises, subitems) = check_russian_grade9_upper_review(review, &ids)?;
    coverage.review_placements = review.topics.len();
    coverage.listening += listening;
    coverage.exercises += exercises;
    coverage.subitems += subitems;
    coverage.words += review.lesson_vocabulary.len();
    check_russian_grade9_upper_glossary(&book.sections[..=lessons.len()], glossary)?;
    check_russian_textbook_topics(graph, &book, glossary, 9, &mut placements)?;
    coverage.glossary_words = glossary.appendix_vocabulary.len();
    coverage.glossary_forms = glossary
        .appendix_vocabulary
        .iter()
        .filter(|term| term.related_form.is_some())
        .count();
    coverage.glossary_placements = glossary.topics.len();
    coverage.placements = placements.len();
    check_russian_textbook_placements(graph, &book, RUSSIAN_GRADE9_UPPER_SOURCE, placements)?;
    Ok(coverage)
}

fn check_russian_grade9_upper_review(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<(usize, usize)> {
    let expected = RussianThematicLesson {
        unit: "综合自测",
        pages: [93, 102],
        exercises: [&[]; 5],
        grammar: &[],
        vocabulary: &[
            (
                101,
                &[
                    "брю́ки",
                    "дива́н",
                    "до",
                    "же́нщина",
                    "изве́стный",
                    "институ́т",
                    "коро́ткий",
                    "пе́ред",
                    "похо́жий",
                    "ра́но",
                    "сад",
                ],
            ),
            (102, &["село́", "сло́жный", "сосе́дка", "сре́дний", "столо́вая"]),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        review.chapter == "Уро́к 7"
            && review.unit == expected.unit
            && review.printed_pages == expected.pages
            && review.appendix_vocabulary.is_empty()
            && review.phonetics_items.is_empty()
            && review.numerals.is_empty()
            && review.literary_works.is_empty()
            && review.musical_works.is_empty()
            && review.cultural_figures.is_empty()
            && review.films.is_empty()
            && review.supporting_references.is_empty()
            && review
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(93..=102),
        "invalid Russian Grade 9 upper review section"
    );
    check_russian_thematic_lesson(review, &expected, ids)?;
    for term in &review.lesson_vocabulary {
        let (forms, related) = match term.word.as_str() {
            "брю́ки" => ("брюк", None),
            "дива́н" => ("дива́на|дива́ны", None),
            "же́нщина" => ("же́нщины", None),
            "изве́стный" => ("изве́стная|изве́стное|изве́стные", None),
            "институ́т" => ("институ́та|институ́ты", None),
            "коро́ткий" => ("коро́ткая|коро́ткое|коро́ткие", Some("ко́ротко")),
            "похо́жий" => ("похо́жая|похо́жее|похо́жие", None),
            "сад" => ("са́да|о са́де|в саду́|сады́", None),
            "село́" => ("села́|сёла", None),
            "сло́жный" => ("сло́жная|сло́жное|сло́жные", Some("сло́жно")),
            "сосе́дка" => ("сосе́дки", None),
            "сре́дний" => ("сре́дняя|сре́днее|сре́дние", None),
            "столо́вая" => ("столо́вой|столо́вые", None),
            _ => ("", None),
        };
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper review vocabulary form {}",
            term.word
        );
    }
    check_russian_grade9_upper_review_groups(review, ids)
}

fn check_russian_grade9_upper_review_groups(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<(usize, usize)> {
    type ActivityPages = (u16, &'static [(u16, usize)]);
    let groups: [(&str, &[ActivityPages]); 5] = [
        (
            "Прове́рьте, как вы зна́ете грамма́тику и ле́ксику.",
            &[
                (93, &[(93, 10), (94, 15), (95, 6)]),
                (95, &[(95, 6)]),
                (95, &[(95, 1), (96, 1)]),
                (96, &[(96, 4)]),
            ],
        ),
        (
            "Прове́рьте, как вы уме́ете понима́ть на слух.",
            &[(96, &[(96, 4)])],
        ),
        (
            "Прове́рьте, как вы уме́ете говори́ть.",
            &[(97, &[]), (97, &[(97, 7)])],
        ),
        (
            "Прове́рьте, как вы уме́ете чита́ть.",
            &[(98, &[(98, 3)]), (98, &[(99, 1), (100, 2)])],
        ),
        (
            "Прове́рьте, как вы уме́ете писа́ть.",
            &[(100, &[(100, 3)]), (101, &[(101, 3)])],
        ),
    ];
    ensure!(
        review.review_groups.len() == groups.len(),
        "missing Russian Grade 9 upper review groups"
    );
    let (mut exercises, mut parts) = (0, 0);
    for (group_index, (group, (title, inventory))) in
        review.review_groups.iter().zip(groups).enumerate()
    {
        let pages: Vec<_> = inventory.iter().map(|(page, _)| *page).collect();
        ensure!(
            group.title == title && russian_exercises_match(&group.exercises, &pages, ids),
            "invalid Russian Grade 9 upper review group {title}"
        );
        for (exercise, (_, pages)) in group.exercises.iter().zip(inventory) {
            let number = exercise.number;
            let slots = matches!((group_index, number), (2, 1) | (4, 1 | 2)).then_some(1);
            ensure!(
                russian_subitems_match(exercise, pages, review) && exercise.response_slots == slots,
                "invalid Russian Grade 9 upper review exercise {title} {number}"
            );
            for part in &exercise.subitems {
                let label = (group_index == 4 && number == 2).then(|| format!("{})", part.number));
                let part_slots = match (group_index, number, part.number) {
                    (0, 1, 5 | 7 | 10 | 11 | 24) | (0, 3, 1) => Some(2),
                    (0, 1, 21) | (0, 3, 2) => Some(3),
                    (2, 2, _) | (3, 2, 2) => Some(1),
                    _ => None,
                };
                let nested: &[(u16, usize)] = match (group_index, number, part.number) {
                    (3, 2, 1) => &[(99, 2), (100, 3)],
                    (3, 2, 3) => &[(100, 2)],
                    _ => &[],
                };
                ensure!(
                    part.printed_label == label
                        && part.response_slots == part_slots
                        && russian_exercise_parts_match(
                            &part.subitems,
                            nested,
                            &exercise.topics,
                            review,
                        )
                        && part.subitems.iter().all(|child| {
                            child.printed_label.as_deref() == Some(&format!("({})", child.number))
                                && child.response_slots.is_none()
                                && child.subitems.is_empty()
                        }),
                    "invalid Russian Grade 9 upper review part {title} {number}.{}",
                    part.number
                );
                parts += 1 + part.subitems.len();
            }
        }
        exercises += inventory.len();
    }
    Ok((exercises, parts))
}

fn check_russian_grade9_upper_glossary(
    lessons: &[RussianTextbookSection],
    glossary: &RussianTextbookSection,
) -> Result<()> {
    check_russian_appendix_section(glossary, "词汇表", "书后词汇表", [103, 108])?;
    check_russian_glossary(
        lessons,
        glossary,
        &[
            (103, 31),
            (104, 26),
            (105, 33),
            (106, 36),
            (107, 29),
            (108, 25),
        ],
        &[
            ("гро́мкий", "гро́мко"),
            ("лёгкий", "легко́"),
            ("самостоя́тельный", "самостоя́тельно"),
            ("прекра́сный", "прекра́сно"),
            ("стара́тельный", "стара́тельно"),
            ("свобо́дный", "свобо́дно"),
            ("отли́чный", "отли́чно"),
            ("коро́ткий", "ко́ротко"),
            ("сло́жный", "сло́жно"),
        ],
        |word| word,
    )?;
    let thematic = [
        ("Вели́кий шёлковый путь", 1),
        ("вести́ себя́", 1),
        ("во́ля", 5),
        ("двор", 5),
        ("запла́кать", 6),
        ("кото́рый", 5),
        ("лы́жи", 4),
        ("марабу́", 3),
        ("моби́льный", 1),
        ("Национа́льный музе́й Кита́я", 3),
        ("нача́ло", 1),
        ("отве́т", 1),
        ("поду́мать", 4),
        ("поку́пка", 6),
        ("Столи́чный музе́й", 3),
        ("удо́бно", 1),
    ];
    ensure!(
        glossary
            .appendix_vocabulary
            .iter()
            .filter(|term| term.thematic)
            .map(|term| (term.word.as_str(), term.lesson, term.printed_page))
            .eq(thematic.map(|(word, lesson)| (word, lesson, 108)))
            && glossary.appendix_vocabulary.iter().all(|term| {
                term.related_form
                    .as_ref()
                    .is_none_or(|form| form.topic == term.topic)
            }),
        "incomplete Russian Grade 9 upper glossary thematic and related-form placements"
    );
    Ok(())
}

fn check_russian_grade9_upper_shopping(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let thematic = ["запла́кать", "поку́пка"];
    let expected = RussianThematicLesson {
        unit: "购物、价格与命令式",
        pages: [77, 92],
        exercises: [
            &[78, 78],
            &[80, 80, 81, 81, 82, 82],
            &[83, 84, 84],
            &[86, 86, 86, 87, 87],
            &[87, 88, 88, 89, 89, 89, 90],
        ],
        grammar: &[
            ("动词第二人称命令式", 79),
            ("动词第二人称命令式的构成", 79),
            ("建议或告诫的否定命令式", 81),
            ("Ко́ле / Ко́ля", 84),
            ("вы́брал / выбира́л", 84),
            ("покупа́ет / ку́пит", 84),
            ("ма́ме / ма́му", 85),
            ("тебе́ / тебя́", 85),
            ("выбира́й / выбира́ешь", 85),
            ("в но́вом пла́тье", 85),
            ("вспомина́ть о со́лнце и ле́те", 86),
            ("от сча́стья", 86),
        ],
        vocabulary: &[
            (90, &["во́семьдесят", "девяно́сто", "дека́брь", "за"]),
            (
                91,
                &[
                    "зи́мний",
                    "ла́дно",
                    "от",
                    "отли́чный",
                    "передава́ть/переда́ть",
                    "пла́кать",
                    "подожда́ть",
                    "руба́шка",
                    "сади́ться/сесть",
                    "све́жий",
                    "собира́ться/собра́ться",
                    "соль",
                    "ста́вить/поста́вить",
                    "сто",
                    "торт",
                    "ты́сяча",
                ],
            ),
            (
                92,
                &[
                    "улыба́ться/улыбну́ться",
                    "цвет",
                    "цена́",
                    "ша́пка",
                    "молча́ть",
                    "сок",
                    "запла́кать",
                    "поку́пка",
                ],
            ),
        ],
        elective_words: &["молча́ть", "сок"],
        expressions: &[
            ("Скажи́те, пожа́луйста…", 79),
            ("Ско́лько сто́ит…?", 81),
            ("Ла́дно, я возьму́.", 82),
            ("Куда́ мне плати́ть?", 83),
            ("Плати́те вот здесь.", 83),
        ],
    };
    ensure!(
        lesson.chapter == "Уро́к 6"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(77..=92),
        "invalid Russian Grade 9 upper shopping lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "дека́брь" => "декабря́",
            "зи́мний" => "зи́мняя|зи́мнее|зи́мние",
            "отли́чный" => "отли́чная|отли́чное|отли́чные",
            "передава́ть/переда́ть" => {
                "передаю́|передаёшь|передаю́т|переда́м|переда́шь|переда́ст|передади́м|передади́те|передаду́т|пе́редал|переда́л|передала́|пе́редали|переда́ли"
            }
            "пла́кать" => "пла́чу|пла́чешь|пла́чут",
            "подожда́ть" => "подожду́|подождёшь|подожду́т|подожда́л|подождала́|подожда́ли",
            "руба́шка" => "руба́шки",
            "сади́ться/сесть" => {
                "сажу́сь|сади́шься|садя́тся|ся́ду|ся́дешь|ся́дут|сел|се́ла|се́ли"
            }
            "све́жий" => "све́жая|све́жее|све́жие",
            "собира́ться/собра́ться" => {
                "собира́юсь|собира́ешься|собира́ются|соберу́сь|соберёшься|соберу́тся|собра́лся|собрала́сь|собрали́сь"
            }
            "соль" => "со́ли",
            "ста́вить/поста́вить" => {
                "ста́влю|ста́вишь|ста́вят|поста́влю|поста́вишь|поста́вят"
            }
            "торт" => "то́рта|то́рты",
            "ты́сяча" => "ты́сячи",
            "улыба́ться/улыбну́ться" => {
                "улыба́юсь|улыба́ешься|улыба́ются|улыбну́сь|улыбнёшься|улыбну́тся"
            }
            "цвет" => "цве́та|цвета́|цвето́в",
            "цена́" => "цены́|це́ну|це́ны",
            "ша́пка" => "ша́пки",
            _ => "",
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref() == (term.word == "отли́чный").then_some("отли́чно")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper shopping vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_shopping_activities(lesson)?;
    check_russian_grade9_upper_shopping_references(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        expressions: lesson.everyday_expressions.len(),
        cultural_figures: lesson.cultural_figures.len(),
        literary_works: lesson.literary_works.len(),
        ..Default::default()
    })
}

fn check_russian_grade9_upper_shopping_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[], &[]],
        &[
            &[(80, 6)],
            &[(80, 4)],
            &[(81, 3)],
            &[],
            &[(82, 3)],
            &[(82, 6)],
        ],
        &[&[], &[(84, 5)], &[]],
        &[&[(86, 5)], &[(86, 5)], &[(86, 3)], &[], &[]],
        &[
            &[(87, 3), (88, 4)],
            &[(88, 4)],
            &[],
            &[],
            &[],
            &[],
            &[(90, 3)],
        ],
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        for (practice, pages) in activities.iter().zip(inventory) {
            let location = (practice.printed_page, practice.number);
            let slots = match location {
                (78, 1) => Some(10),
                (78, 2) => Some(2),
                (81, 4) => Some(5),
                (87, 4) | (89, 5) | (89, 6) => Some(1),
                (87, 5) | (89, 4) => Some(4),
                _ => None,
            };
            ensure!(
                russian_subitems_match(practice, pages, lesson) && practice.response_slots == slots,
                "invalid Russian Grade 9 upper shopping activity at {location:?}"
            );
            for part in &practice.subitems {
                let part_slots = (location == (80, 2)).then_some(1);
                let label = (location == (90, 7)).then(|| format!("{})", part.number));
                ensure!(
                    part.printed_label == label
                        && part.response_slots == part_slots
                        && part.minimum_words.is_none()
                        && part.subitems.is_empty(),
                    "invalid Russian Grade 9 upper shopping part at {location:?} number {}",
                    part.number
                );
            }
            total += practice.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade9_upper_shopping_references(lesson: &RussianTextbookSection) -> Result<()> {
    let [work] = lesson.literary_works.as_slice() else {
        anyhow::bail!("invalid Russian Grade 9 upper shopping literary work count");
    };
    let located = |id, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == id && entry.printed_page == page)
    };
    ensure!(
        work.printed_page == 83
            && work.author == "孙洙（蘅塘退士，编选）"
            && work.title == "Три́ста стихотворе́ний та́нских поэ́тов"
            && work.topic
                == "ru.pep9a-identify-tang-anthology-in-russian-and-distinguish-listed-poets-from-compilation"
            && work.reference == "https://ctext.org/library.pl?if=en&remap=gb&res=87925"
            && located(work.topic.as_str(), 83)
            && lesson.dialogue_exercises[1].topics.contains(&work.topic),
        "invalid Russian Grade 9 upper shopping literary work"
    );
    let figures = [
        (
            "李白",
            "Ли Бо",
            "ru.pep9a-identify-li-bai-in-russian-by-dynasty-and-catalogue-evidence",
            "https://www.dpm.org.cn/lemmas/240150.html",
        ),
        (
            "杜甫",
            "Ду Фу",
            "ru.pep9a-identify-tang-anthology-in-russian-and-distinguish-listed-poets-from-compilation",
            "https://www.cddfct.cn/go-c11.htm",
        ),
        (
            "白居易",
            "Бо Цзюйи́",
            "ru.pep9a-identify-tang-anthology-in-russian-and-distinguish-listed-poets-from-compilation",
            "https://www.hzarchives.org.cn/info/4733",
        ),
    ];
    ensure!(
        lesson.cultural_figures.len() == figures.len()
            && lesson.cultural_figures.iter().zip(figures).all(
                |(row, (name, russian, topic, url))| {
                    row.printed_page == 83
                        && row.name == name
                        && row.russian_name == russian
                        && row.topic == topic
                        && row.reference == url
                        && located(topic, 83)
                }
            ),
        "invalid Russian Grade 9 upper shopping figures"
    );
    let expected: &[(&str, u16, &[&str])] = &[
        (
            "ru.pep9a-verify-russian-shopping-habit-claims-with-regional-scope-and-metric",
            78,
            &[
                "https://rosstat.gov.ru/opendata/7708234640-IKT-twenty-twenty-five",
                "https://11.rosstat.gov.ru/news/document/280566",
                "https://www.stats.gov.cn/sj/zxfb/202601/t20260119_1962323.html",
            ],
        ),
        (
            "ru.pep9a-identify-tang-anthology-in-russian-and-distinguish-listed-poets-from-compilation",
            83,
            &["https://daj.wuxi.gov.cn/doc/2009/02/17/2425127.shtml"],
        ),
        (
            "ru.pep9a-compare-russian-and-chinese-birthday-gift-examples-by-recipient-and-source",
            87,
            &[
                "https://www.fzmq.gov.cn/xjwz/zwgk/zfxxgkzdgz/ggwhty/whycbh/201906/t20190624_2923606.htm",
                "https://urok.1sept.ru/publication/5180",
            ],
        ),
    ];
    let references = expected
        .iter()
        .flat_map(|(id, page, urls)| urls.iter().map(move |url| (*id, *page, *url)));
    ensure!(
        lesson.supporting_references.len()
            == expected
                .iter()
                .map(|(_, _, urls)| urls.len())
                .sum::<usize>()
            && lesson
                .supporting_references
                .iter()
                .zip(references)
                .all(|(row, (id, page, url))| {
                    row.topic == id && row.reference == url && located(id, page)
                }),
        "invalid Russian Grade 9 upper shopping references"
    );
    Ok(())
}

fn check_russian_grade9_upper_leisure(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let thematic = ["во́ля", "двор", "кото́рый"];
    let expected = RussianThematicLesson {
        unit: "钟点、作息与休闲",
        pages: [61, 76],
        exercises: [
            &[62, 62],
            &[63, 64, 64, 64, 65, 65],
            &[67, 67, 67],
            &[69, 69, 70, 70, 70],
            &[71, 71, 72, 72, 73, 73, 74, 74],
        ],
        grammar: &[
            ("钟点表示法", 63),
            ("口语常省略 час 和 минута", 63),
            ("свобо́дного / свобо́дных", 67),
            ("им / они́", 68),
            ("бо́льше свобо́дного вре́мени", 68),
            ("отвеча́л / отвеча́ет", 68),
            ("часо́в / час", 68),
            ("встава́ли / вста́ли", 68),
            ("иду́т / хо́дят", 68),
            ("А вдруг я не вста́ну в шесть часо́в утра́?", 69),
        ],
        vocabulary: &[
            (
                75,
                &[
                    "аэропо́рт",
                    "боя́ться",
                    "вокза́л",
                    "встава́ть/встать",
                    "гости́ница",
                    "за́втрак",
                    "за́втракать/поза́втракать",
                    "кабине́т",
                    "клуб",
                    "конча́ться/ко́нчиться",
                    "ложи́ться/лечь",
                    "начина́ться/нача́ться",
                    "одева́ться/оде́ться",
                    "по́ле",
                ],
            ),
            (
                76,
                &[
                    "пора́",
                    "послеза́втра",
                    "свобо́дный",
                    "сюда́",
                    "у́жин",
                    "у́жинать/поу́жинать",
                    "успева́ть/успе́ть",
                    "устава́ть/уста́ть",
                    "це́лый",
                    "позавчера́",
                    "во́ля",
                    "двор",
                    "кото́рый",
                ],
            ),
        ],
        elective_words: &["позавчера́"],
        expressions: &[
            ("Кото́рый час?", 63),
            ("В кото́ром часу́?", 63),
            ("Мне пора́ идти́.", 63),
            ("До встре́чи!", 67),
            ("Мно́го сне́га, мно́го хле́ба.", 74),
        ],
    };
    ensure!(
        lesson.chapter == "Уро́к 5"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(61..=76),
        "invalid Russian Grade 9 upper leisure lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "аэропо́рт" => "аэропо́рта|об аэропо́рте|в аэропорту́|аэропо́рты",
            "боя́ться" => "бою́сь|бои́шься|боя́тся",
            "вокза́л" => "вокза́ла|вокза́лы",
            "встава́ть/встать" => "встаю́|встаёшь|встаю́т|вста́ну|вста́нешь|вста́нут",
            "гости́ница" => "гости́ницы",
            "за́втрак" => "за́втрака|за́втраки",
            "за́втракать/поза́втракать" => {
                "за́втракаю|за́втракаешь|за́втракают|поза́втракаю|поза́втракаешь|поза́втракают"
            }
            "кабине́т" => "кабине́та|кабине́ты",
            "клуб" => "клу́ба|клу́бы",
            "конча́ться/ко́нчиться" => "конча́ется|конча́ются|ко́нчится|ко́нчатся",
            "ложи́ться/лечь" => {
                "ложу́сь|ложи́шься|ложа́тся|ля́гу|ля́жешь|ля́гут|лёг|легла́|легли́"
            }
            "начина́ться/нача́ться" => {
                "начина́ется|начина́ются|начнётся|начну́тся|нача́лся|начала́сь|начали́сь"
            }
            "одева́ться/оде́ться" => {
                "одева́юсь|одева́ешься|одева́ются|оде́нусь|оде́нешься|оде́нутся"
            }
            "по́ле" => "по́ля|поля́|поле́й",
            "пора́" => "поры́|по́ру|по́ры|пор|пора́м",
            "свобо́дный" => "свобо́дная|свобо́дное|свобо́дные",
            "у́жин" => "у́жина|у́жины",
            "у́жинать/поу́жинать" => {
                "у́жинаю|у́жинаешь|у́жинают|поу́жинаю|поу́жинаешь|поу́жинают"
            }
            "успева́ть/успе́ть" => {
                "успева́ю|успева́ешь|успева́ют|успе́ю|успе́ешь|успе́ют"
            }
            "устава́ть/уста́ть" => "устаю́|устаёшь|устаю́т|уста́ну|уста́нешь|уста́нут",
            "це́лый" => "це́лая|це́лое|це́лые",
            _ => "",
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref() == (term.word == "свобо́дный").then_some("свобо́дно")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper leisure vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_leisure_activities(lesson)?;
    check_russian_grade9_upper_leisure_references(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        expressions: lesson.everyday_expressions.len(),
        cultural_figures: lesson.cultural_figures.len(),
        ..Default::default()
    })
}

fn check_russian_grade9_upper_leisure_activities(lesson: &RussianTextbookSection) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(62, 5)], &[]],
        &[&[], &[(64, 6)], &[(64, 6)], &[(64, 1), (65, 4)], &[], &[]],
        &[&[], &[(67, 4)], &[]],
        &[&[(69, 5)], &[(69, 2)], &[], &[], &[]],
        &[
            &[(71, 12)],
            &[(71, 1), (72, 3)],
            &[(72, 4)],
            &[],
            &[],
            &[],
            &[],
            &[],
        ],
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        for (practice, pages) in activities.iter().zip(inventory) {
            let location = (practice.printed_page, practice.number);
            let slots = match location {
                (62, 2) => Some(8),
                (63, 1) | (65, 5) => Some(4),
                (65, 6) => Some(14),
                (70, 3) => Some(2),
                (70, 5) => Some(31),
                (73, 5) => Some(24),
                (74, 7) => Some(1),
                (74, 8) => Some(10),
                _ => None,
            };
            ensure!(
                russian_subitems_match(practice, pages, lesson) && practice.response_slots == slots,
                "invalid Russian Grade 9 upper leisure activity at {location:?}"
            );
            for part in &practice.subitems {
                let part_slots = matches!(location, (64, 4) | (72, 3)).then_some(2);
                ensure!(
                    part.printed_label.is_none()
                        && part.response_slots == part_slots
                        && part.minimum_words.is_none()
                        && part.subitems.is_empty(),
                    "invalid Russian Grade 9 upper leisure part at {location:?} number {}",
                    part.number
                );
            }
            total += practice.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade9_upper_leisure_references(lesson: &RussianTextbookSection) -> Result<()> {
    let [figure] = lesson.cultural_figures.as_slice() else {
        anyhow::bail!("invalid Russian Grade 9 upper leisure figure count");
    };
    let [museum] = lesson.supporting_references.as_slice() else {
        anyhow::bail!("invalid Russian Grade 9 upper leisure museum reference count");
    };
    let located = |id, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == id && entry.printed_page == page)
    };
    ensure!(
        figure.printed_page == 69
            && figure.name == "苏霍姆林斯基"
            && figure.russian_name == "В. А. Сухомли́нский"
            && figure.topic
                == "ru.pep9a-identify-sukhomlynsky-in-russian-and-distinguish-biography-from-a-texts-claims"
            && figure.reference
                == "https://dnpb.gov.ua/informatsiyno-bibliohrafichni-resursy/vydatni-pedahohy/sukhomlynskyy-v-o/biohrafiya/"
            && located(figure.topic.as_str(), 69)
            && museum.topic
                == "ru.pep9a-identify-sanxingdui-in-russian-and-verify-exhibition-theme-with-a-museum-record"
            && museum.reference == "https://www.chnmuseum.cn/sp/gbzl/202601/t20260113_278471.shtml"
            && located(museum.topic.as_str(), 67),
        "invalid Russian Grade 9 upper leisure sources"
    );
    Ok(())
}

fn check_russian_grade9_upper_professions(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let thematic = ["лы́жи", "поду́мать"];
    let expected = RussianThematicLesson {
        unit: "兴趣与职业选择",
        pages: [44, 60],
        exercises: [
            &[45, 45],
            &[46, 47, 47, 47, 48, 49],
            &[51, 51, 51],
            &[53, 53, 53, 53, 54],
            &[54, 55, 55, 56, 56, 56, 57, 59],
        ],
        grammar: &[
            ("名词复数第五格", 46),
            ("形容词和代词复数第五格", 48),
            ("игра́ми / и́гры", 51),
            ("дела́ми / дела́", 51),
            ("врачо́м / врач", 51),
            ("должна́ / до́лжен", 51),
            ("больны́ми / больны́м", 52),
            ("свои́ми / его́", 52),
            ("смотре́л на э́ту бума́гу", 52),
            (
                "а показа́ли мне, что я ничего́ не зна́ю и поэ́тому до́лжен учи́ться",
                52,
            ),
        ],
        vocabulary: &[
            (
                59,
                &[
                    "бе́гать",
                    "выходно́й",
                    "девя́тый",
                    "дежу́рный",
                    "де́ло",
                    "де́тство",
                    "иностра́нный",
                    "кинотеа́тр",
                    "настоя́щий",
                    "опа́здывать/опозда́ть",
                    "опя́ть",
                ],
            ),
            (
                60,
                &[
                    "оши́бка",
                    "по́здно",
                    "по́мощь",
                    "поэ́тому",
                    "приро́да",
                    "профе́ссия",
                    "рабо́чий",
                    "рисова́ть/нарисова́ть",
                    "рису́нок",
                    "соглаша́ться/согласи́ться",
                    "спеши́ть/поспеши́ть",
                    "стара́тельный",
                    "стро́ить/постро́ить",
                    "счита́ть",
                    "лы́жи",
                    "поду́мать",
                ],
            ),
        ],
        elective_words: &[],
        expressions: &[
            ("Чем он/она́ интересу́ется?", 45),
            ("Кем он/она́ хо́чет быть?", 45),
            ("Хо́чешь, я тебе́ помогу́?", 50),
            ("Де́ло ма́стера бои́тся.", 54),
        ],
    };
    ensure!(
        lesson.chapter == "Уро́к 4"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.films.is_empty()
            && lesson.supporting_references.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(44..=60),
        "invalid Russian Grade 9 upper professions lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "бе́гать" => "бе́гаю|бе́гаешь|бе́гают",
            "выходно́й" => "выходна́я|выходно́е|выходны́е|выходно́го",
            "девя́тый" => "девя́тая|девя́тое|девя́тые",
            "дежу́рный" => "дежу́рная|дежу́рное|дежу́рные|дежу́рного",
            "де́ло" => "де́ла|дела́|дел|дела́м",
            "де́тство" => "де́тства",
            "иностра́нный" => "иностра́нная|иностра́нное|иностра́нные",
            "кинотеа́тр" => "кинотеа́тра|кинотеа́тры",
            "настоя́щий" => "настоя́щая|настоя́щее|настоя́щие",
            "опа́здывать/опозда́ть" => {
                "опа́здываю|опа́здываешь|опа́здывают|опозда́ю|опозда́ешь|опозда́ют"
            }
            "оши́бка" => "оши́бки",
            "по́мощь" => "по́мощи",
            "приро́да" => "приро́ды",
            "профе́ссия" => "профе́ссии",
            "рабо́чий" => "рабо́чая|рабо́чее|рабо́чие|рабо́чего",
            "рисова́ть/нарисова́ть" => {
                "рису́ю|рису́ешь|рису́ют|нарису́ю|нарису́ешь|нарису́ют"
            }
            "рису́нок" => "рису́нка|рису́нки",
            "соглаша́ться/согласи́ться" => {
                "соглаша́юсь|соглаша́ешься|соглаша́ются|соглашу́сь|согласи́шься|соглася́тся"
            }
            "спеши́ть/поспеши́ть" => {
                "спешу́|спеши́шь|спеша́т|поспешу́|поспеши́шь|поспеша́т"
            }
            "стара́тельный" => "стара́тельная|стара́тельное|стара́тельные",
            "стро́ить/постро́ить" => {
                "стро́ю|стро́ишь|стро́ят|постро́ю|постро́ишь|постро́ят"
            }
            "счита́ть" => "счита́ю|счита́ешь|счита́ют",
            _ => "",
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref()
                    == (term.word == "стара́тельный").then_some("стара́тельно")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper professions vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_professions_activities(lesson)?;
    check_russian_grade9_upper_professions_figures(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        expressions: lesson.everyday_expressions.len(),
        cultural_figures: lesson.cultural_figures.len(),
        ..Default::default()
    })
}

fn check_russian_grade9_upper_professions_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(45, 6)], &[]],
        &[&[(46, 5)], &[], &[], &[(47, 2)], &[(49, 6)], &[(49, 5)]],
        &[&[], &[(51, 4)], &[]],
        &[&[(53, 4)], &[(53, 2)], &[], &[(53, 2), (54, 2)], &[]],
        &[
            &[(54, 5), (55, 6)],
            &[(55, 6)],
            &[(55, 4)],
            &[],
            &[],
            &[(57, 3)],
            &[],
            &[(59, 3)],
        ],
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        for (practice, pages) in activities.iter().zip(inventory) {
            let location = (practice.printed_page, practice.number);
            let slots = match location {
                (45, 2) => Some(18),
                (53, 3) => Some(1),
                _ => None,
            };
            ensure!(
                russian_subitems_match(practice, pages, lesson) && practice.response_slots == slots,
                "invalid Russian Grade 9 upper professions activity at {location:?}"
            );
            for part in &practice.subitems {
                let part_location = (location.0, location.1, part.number);
                let part_slots = matches!(part_location, (53, 4, _) | (54, 1, 10)).then_some(2);
                let minimum_words = (part_location == (56, 6, 3)).then_some(30);
                let nested =
                    if part_location == (56, 6, 1) {
                        russian_exercise_parts_match(
                            &part.subitems,
                            &[(57, 3)],
                            &practice.topics,
                            lesson,
                        ) && part.subitems.iter().zip(["(1)", "(2)", "(3)"]).all(
                            |(question, label)| {
                                question.printed_label.as_deref() == Some(label)
                                    && question.minimum_words.is_none()
                                    && question.response_slots.is_none()
                                    && question.subitems.is_empty()
                            },
                        )
                    } else {
                        part.subitems.is_empty()
                    };
                ensure!(
                    part.printed_label.is_none()
                        && part.response_slots == part_slots
                        && part.minimum_words == minimum_words
                        && nested,
                    "invalid Russian Grade 9 upper professions part at {part_location:?}"
                );
            }
            total += practice.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade9_upper_professions_figures(lesson: &RussianTextbookSection) -> Result<()> {
    let figures = [
        (
            56,
            "威尔第",
            "Ве́рди",
            "ru.pep9a-identify-verdi-and-mozart-in-russian-and-separate-anecdote-from-biography",
            "https://www.casaverdi.it/en/history/giuseppe-verdis-biography/",
        ),
        (
            56,
            "莫扎特",
            "Мо́царт",
            "ru.pep9a-identify-verdi-and-mozart-in-russian-and-separate-anecdote-from-biography",
            "https://mozarteum.at/en/wolfgang-amade-mozart",
        ),
        (
            57,
            "刘洋",
            "Лю Ян",
            "ru.pep9a-read-russian-students-letter-to-liu-yang-for-question-answer-and-respect-for-work",
            "https://www.cmse.gov.cn/xwzx/202206/t20220604_49951.html",
        ),
    ];
    ensure!(
        lesson.cultural_figures.len() == figures.len()
            && lesson.cultural_figures.iter().zip(figures).all(
                |(row, (page, name, russian, topic, url))| {
                    row.printed_page == page
                        && row.name == name
                        && row.russian_name == russian
                        && row.topic == topic
                        && row.reference == url
                        && lesson
                            .topics
                            .iter()
                            .any(|entry| entry.id == topic && entry.printed_page == page)
                }
            ),
        "invalid Russian Grade 9 upper professions figures"
    );
    Ok(())
}

fn check_russian_grade9_upper_homeland(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let thematic = ["марабу́", "Национа́льный музе́й Кита́я", "Столи́чный музе́й"];
    let expected = RussianThematicLesson {
        unit: "祖国、家乡与城市景观",
        pages: [29, 43],
        exercises: [
            &[30, 30],
            &[32, 32, 33, 34, 34, 35],
            &[36, 36, 36],
            &[38, 39, 39, 39, 39],
            &[40, 40, 40, 41, 41, 42, 42],
        ],
        grammar: &[
            ("名词复数第二格", 31),
            ("不定量数词", 32),
            ("形容词和代词复数第二格", 33),
            ("ме́сяцев / ме́сяц", 37),
            ("в метро́ / на метро́", 37),
            ("интере́сных магази́нов / интере́сные магази́ны", 37),
            ("стоя́ла на одно́й ноге́", 37),
            ("стои́т / стоя́ла", 38),
            ("в го́сти / в гостя́х", 38),
            ("свою́ / его́", 38),
        ],
        vocabulary: &[
            (
                42,
                &["бе́лый", "во́здух", "де́рево", "де́сять", "зда́ние", "ката́ться"],
            ),
            (
                43,
                &[
                    "ло́дка",
                    "лу́чше",
                    "ме́сто",
                    "ме́сяц",
                    "мост",
                    "находи́ться",
                    "не́сколько",
                    "ничто́",
                    "обе́д",
                    "пло́щадь",
                    "пти́ца",
                    "ро́дина",
                    "ста́нция",
                    "стена́",
                    "столи́ца",
                    "стоя́ть",
                    "страна́",
                    "галере́я",
                    "наве́рное",
                    "марабу́",
                    "Национа́льный музе́й Кита́я",
                    "Столи́чный музе́й",
                ],
            ),
        ],
        elective_words: &["галере́я", "наве́рное"],
        expressions: &[
            ("Из како́го го́рода…?", 30),
            ("Ско́лько о́зёр в ва́шем го́роде?", 32),
            ("На́ш Кита́й — прекра́сная страна́!", 36),
        ],
    };
    ensure!(
        lesson.chapter == "Уро́к 3"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.cultural_figures.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(29..=43),
        "invalid Russian Grade 9 upper homeland lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "бе́лый" => "бе́лая|бе́лое|бе́лые",
            "во́здух" => "во́здуха",
            "де́рево" => "де́рева|дере́вья|дере́вьев",
            "зда́ние" => "зда́ния",
            "ката́ться" => "ката́юсь|ката́ешься|ката́ются",
            "ло́дка" => "ло́дки",
            "ме́сто" => "ме́ста|места́",
            "ме́сяц" => "ме́сяца|ме́сяцы",
            "мост" => "мо́ста|моста́|о мо́сте|на мосту́|мосты́",
            "находи́ться" => "нахожу́сь|нахо́дишься|нахо́дятся",
            "ничто́" => "ничего́|ничему́|ничто́|ниче́м|ни о чём",
            "обе́д" => "обе́да|обе́ды",
            "пло́щадь" => "пло́щади|площаде́й",
            "пти́ца" => "пти́цы",
            "ро́дина" => "ро́дины",
            "ста́нция" => "ста́нции",
            "стена́" => "стены́|сте́ну|сте́ны|стен|стена́м",
            "столи́ца" => "столи́цы",
            "стоя́ть" => "стою́|стои́шь|стоя́т",
            "страна́" => "страны́|стра́ны",
            _ => "",
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.is_none()
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper homeland vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_homeland_activities(lesson)?;
    check_russian_grade9_upper_homeland_references(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        expressions: lesson.everyday_expressions.len(),
        ..Default::default()
    })
}

fn check_russian_grade9_upper_homeland_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(30, 5)], &[]],
        &[&[(32, 4)], &[(32, 6)], &[], &[(34, 5)], &[], &[(35, 6)]],
        &[&[], &[(36, 6)], &[]],
        &[&[(38, 5)], &[(39, 2)], &[], &[(39, 3)], &[]],
        &[
            &[(40, 5)],
            &[(40, 4)],
            &[(40, 4)],
            &[],
            &[(41, 5)],
            &[(42, 3)],
            &[],
        ],
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (30, 2) => Some(3),
                (39, 3) => Some(1),
                (39, 5) | (42, 7) => Some(6),
                (41, 4) => Some(2),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian Grade 9 upper homeland activity at {location:?}"
            );
            for part in &activity.subitems {
                let double = (location == (40, 1) && part.number == 5).then_some(2);
                ensure!(
                    part.printed_label.is_none()
                        && part.response_slots == double
                        && part.subitems.is_empty(),
                    "invalid Russian Grade 9 upper homeland part at {location:?} number {}",
                    part.number
                );
            }
            total += activity.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade9_upper_homeland_references(lesson: &RussianTextbookSection) -> Result<()> {
    let expected: &[(&str, u16, &[&str])] = &[
        (
            "ru.pep9a-match-russian-landmark-cards-to-wuhan-hangzhou-kazan-and-sochi",
            30,
            &[
                "https://english.wuhan.gov.cn/travel/tourist4attractions4an4incomplete4list/202110/t20211026_1819226.shtml",
                "https://whc.unesco.org/en/list/1334/",
                "https://whc.unesco.org/en/list/980",
                "https://fisht.info/contacts/",
            ],
        ),
        (
            "ru.pep9a-distinguish-russian-names-of-national-and-capital-museums-in-beijing",
            34,
            &[
                "https://english.beijing.gov.cn/travellinginbeijing/museums/",
                "https://whc.unesco.org/en/list/439",
            ],
        ),
        (
            "ru.pep9a-record-chinese-and-russian-rivers-mountains-and-lakes-in-russian",
            39,
            &[
                "https://english.www.gov.cn/news/202401/03/content_WS6594cb69c6d0868f4e8e2ba5.html",
                "https://whc.unesco.org/en/list/779/",
                "https://whc.unesco.org/en/list/0768/",
                "https://whc.unesco.org/en/list/754/",
            ],
        ),
        (
            "ru.pep9a-identify-moscow-and-petersburg-landmarks-with-russian-name-and-type",
            41,
            &[
                "https://whc.unesco.org/en/list/545",
                "https://www.tretyakovgallery.ru/about/mission/?lang=en",
                "https://whc.unesco.org/en/list/540",
                "https://hermitagemuseum.org/visitus/winter-palace?l=&lng=en",
                "https://gum.ru/4press/",
            ],
        ),
        (
            "ru.pep9a-distinguish-beijing-landmarks-by-russian-name-and-cultural-function",
            41,
            &[
                "https://whc.unesco.org/en/list/880",
                "https://english.beijing.gov.cn/specials/beijinglifeonthesubway/landmarksalongthesubwaylines/line8/202206/t20220624_2750396.html",
                "https://whc.unesco.org/en/list/439",
                "https://whc.unesco.org/en/list/438/",
            ],
        ),
        (
            "ru.pep9a-build-a-russian-heritage-comparison-for-chinese-and-russian-sites-with-evidence",
            42,
            &[
                "https://whc.unesco.org/en/list/438/",
                "https://whc.unesco.org/en/list/545",
            ],
        ),
        (
            "ru.pep9a-read-russian-homeland-dialogue-by-speaker-example-and-preferred-city",
            36,
            &[
                "https://english.shanghai.gov.cn/en-ScenicSpots/20231205/584672cc6d044eabb5f7f6fc9049a19f.html",
            ],
        ),
    ];
    let references = expected
        .iter()
        .flat_map(|(id, page, urls)| urls.iter().map(move |url| (*id, *page, *url)));
    ensure!(
        lesson.supporting_references.len()
            == expected
                .iter()
                .map(|(_, _, urls)| urls.len())
                .sum::<usize>()
            && lesson
                .supporting_references
                .iter()
                .zip(references)
                .all(|(row, (id, page, url))| {
                    row.topic == id
                        && row.reference == url
                        && lesson
                            .topics
                            .iter()
                            .any(|entry| entry.id == id && entry.printed_page == page)
                }),
        "invalid Russian Grade 9 upper homeland references"
    );
    Ok(())
}

fn check_russian_grade9_upper_celebrations(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let expected = RussianThematicLesson {
        unit: "年龄与节日祝福",
        pages: [16, 28],
        exercises: [
            &[17, 17],
            &[18, 18, 19, 19, 20, 20],
            &[21, 21, 21],
            &[23, 24, 24, 24, 24],
            &[25, 25, 25, 26, 26, 26, 27],
        ],
        grammar: &[
            ("年龄表示法", 18),
            ("родны́е", 22),
            ("ему́ / он", 22),
            ("ей гру́стно", 22),
            ("Что же мне де́лать?", 22),
            ("с днём рожде́ния", 22),
            ("в октябре́", 23),
            ("непра́вду", 23),
            ("полу́чишь / получа́ешь", 23),
        ],
        vocabulary: &[
            (
                27,
                &[
                    "восемна́дцать",
                    "двена́дцать",
                    "девятна́дцать",
                    "жела́ть/пожела́ть",
                    "же́нский",
                    "ию́ль",
                    "лу́чший",
                    "мяч",
                    "оди́ннадцать",
                ],
            ),
            (
                28,
                &[
                    "октя́брь",
                    "поздравля́ть/поздра́вить",
                    "получа́ть/получи́ть",
                    "по́мнить",
                    "пра́здник",
                    "прекра́сный",
                    "приходи́ть/прийти́",
                    "пятна́дцать",
                    "семна́дцать",
                    "совсе́м",
                    "сча́стье",
                    "удивля́ться/удиви́ться",
                    "четы́рнадцать",
                    "шестна́дцать",
                    "шокола́д",
                    "откры́тка",
                    "пра́вда",
                ],
            ),
        ],
        elective_words: &["откры́тка", "пра́вда"],
        expressions: &[
            ("Что же мне де́лать?", 22),
            ("С днём рожде́ния!", 24),
            ("Поздравля́ю Вас с Днём учи́теля!", 27),
        ],
    };
    ensure!(
        lesson.chapter == "Уро́к 2"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.cultural_figures.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(16..=28),
        "invalid Russian Grade 9 upper celebrations lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "жела́ть/пожела́ть" => {
                "жела́ю|жела́ешь|жела́ют|пожела́ю|пожела́ешь|пожела́ют"
            }
            "же́нский" => "же́нская|же́нское|же́нские",
            "ию́ль" => "ию́ля",
            "лу́чший" => "лу́чшая|лу́чшее|лу́чшие",
            "мяч" => "мяча́|мячи́",
            "октя́брь" => "октября́",
            "поздравля́ть/поздра́вить" => {
                "поздравля́ю|поздравля́ешь|поздравля́ют|поздра́влю|поздра́вишь|поздра́вят"
            }
            "получа́ть/получи́ть" => {
                "получа́ю|получа́ешь|получа́ют|получу́|полу́чишь|полу́чат"
            }
            "по́мнить" => "по́мню|по́мнишь|по́мнят",
            "пра́здник" => "пра́здника|пра́здники",
            "прекра́сный" => "прекра́сная|прекра́сное|прекра́сные",
            "приходи́ть/прийти́" => {
                "прихожу́|прихо́дишь|прихо́дят|приду́|придёшь|приду́т|пришёл|пришла́|пришли́"
            }
            "сча́стье" => "сча́стья",
            "удивля́ться/удиви́ться" => {
                "удивля́юсь|удивля́ешься|удивля́ются|удивлю́сь|удиви́шься|удивя́тся"
            }
            "шокола́д" => "шокола́да",
            _ => "",
        };
        let related = (term.word == "прекра́сный").then_some("прекра́сно");
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper celebrations vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_celebrations_activities(lesson)?;
    check_russian_grade9_upper_celebrations_references(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: 0,
        expressions: lesson.everyday_expressions.len(),
        cultural_figures: 0,
        literary_works: lesson.literary_works.len(),
        ..Default::default()
    })
}

fn check_russian_grade9_upper_celebrations_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(17, 6)], &[]],
        &[
            &[(18, 6)],
            &[(18, 3), (19, 3)],
            &[(19, 5)],
            &[(19, 6)],
            &[(20, 4)],
            &[(20, 6)],
        ],
        &[&[], &[(21, 4)], &[]],
        &[&[(23, 4)], &[(24, 2)], &[], &[], &[]],
        &[&[(25, 9)], &[], &[(25, 5)], &[], &[], &[], &[]],
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian Grade 9 upper celebrations activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (17, 2) | (25, 2) => Some(4),
                (24, 3) | (26, 5) => Some(1),
                (24, 5) => Some(2),
                (26, 4) => Some(5),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian Grade 9 upper celebrations activity at {location:?}"
            );
            for part in &activity.subitems {
                let slots = match (location.0, location.1, part.number) {
                    (18, 2, _) | (20, 6, 4) => Some(2),
                    (20, 6, 6) => Some(3),
                    _ => None,
                };
                ensure!(
                    part.printed_label.is_none()
                        && part.response_slots == slots
                        && part.subitems.is_empty(),
                    "invalid Russian Grade 9 upper celebrations part at {location:?} number {}",
                    part.number
                );
            }
            total += activity.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade9_upper_celebrations_references(
    lesson: &RussianTextbookSection,
) -> Result<()> {
    let [work] = lesson.literary_works.as_slice() else {
        anyhow::bail!("invalid Russian Grade 9 upper literary work count")
    };
    ensure!(
        work.printed_page == 21
            && work.author == "Сыма́ Цянь"
            && work.title == "Истори́ческие запи́ски"
            && work.reference == "https://ctext.org/library.pl?if=gb&remap=gb&res=97113"
            && work.topic == "ru.pep8a-match-russian-book-catalogue-sima-qian"
            && lesson.dialogue_exercises[1].topics.contains(&work.topic)
            && lesson
                .topics
                .iter()
                .any(|entry| entry.id == work.topic && entry.printed_page == 21),
        "invalid Russian Grade 9 upper literary work"
    );
    let expected = [
        (
            "ru.pep9a-compare-russian-holiday-greetings-by-country-occasion-and-calendar-date",
            17,
            "https://www.un.org/en/observances/womens-day",
        ),
        (
            "ru.pep9a-compare-russian-holiday-greetings-by-country-occasion-and-calendar-date",
            17,
            "https://www.moe.gov.cn/jyb_xxgk/xxgk_jyta/jyta_jiaoshisi/201912/t20191204_410808.html",
        ),
        (
            "ru.pep9a-compare-russian-holiday-greetings-by-country-occasion-and-calendar-date",
            17,
            "https://edu.gov.ru/press/12156/pozdravlenie-ministra-prosvescheniya-rossiyskoy-federacii-sergeya-kravcova-s-dnem-uchitelya/",
        ),
        (
            "ru.pep9a-compare-birthday-customs-with-sourced-chinese-and-russian-examples",
            24,
            "https://www.fzmq.gov.cn/xjwz/zwgk/zfxxgkzdgz/ggwhty/whycbh/201906/t20190624_2923606.htm",
        ),
        (
            "ru.pep9a-compare-birthday-customs-with-sourced-chinese-and-russian-examples",
            24,
            "https://urok.1sept.ru/publication/5180",
        ),
        (
            "ru.pep9a-hear-russian-greetings-for-chinese-spring-and-mid-autumn-festivals",
            25,
            "https://ich.unesco.org/en/RL/spring-festival-social-practices-of-the-chinese-people-in-celebration-of-the-traditional-new-year-02126",
        ),
        (
            "ru.pep9a-hear-russian-greetings-for-chinese-spring-and-mid-autumn-festivals",
            25,
            "https://www.moe.gov.cn/jyb_xxgk/gk_gbgg/moe_0/moe_495/moe_1079/tnull_12331.html",
        ),
    ];
    ensure!(
        lesson.supporting_references.len() == expected.len()
            && lesson
                .supporting_references
                .iter()
                .zip(expected)
                .all(|(row, (id, page, url))| {
                    row.topic == id
                        && row.reference == url
                        && lesson
                            .topics
                            .iter()
                            .any(|entry| entry.id == id && entry.printed_page == page)
                }),
        "invalid Russian Grade 9 upper celebrations sources"
    );
    Ok(())
}

fn check_russian_grade9_upper_internet(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade9UpperCoverage> {
    let thematic = &[
        "Вели́кий шёлковый путь",
        "вести́ себя́",
        "моби́льный",
        "нача́ло",
        "отве́т",
        "удо́бно",
    ];
    let expected = RussianThematicLesson {
        unit: "电话交流与网络学习",
        pages: [1, 15],
        exercises: [
            &[2, 2],
            &[3, 4, 4, 4, 5, 5],
            &[7, 7, 7],
            &[9, 10, 10, 10, 10],
            &[11, 12, 12, 12, 13, 13, 13],
        ],
        grammar: &[
            ("Чей э́то но́мер телефо́на?", 3),
            ("电话号码逐位读法", 3),
            ("зна́ю / узнаю́", 8),
            ("обо мне", 8),
            ("ему́ / он", 8),
            ("её", 8),
            ("две / два", 8),
            ("о ней", 8),
            ("сестре́ / сестра́", 8),
            ("Ле́не / Ле́на", 9),
            ("бу́дете / бу́дут", 9),
            ("об О́ле / о Ле́не", 9),
        ],
        vocabulary: &[
            (
                14,
                &[
                    "биле́т",
                    "вещь",
                    "во́семь",
                    "гро́мкий",
                    "де́вять",
                    "конце́рт",
                    "ле́тний",
                    "лёгкий",
                    "находи́ть/найти́",
                ],
            ),
            (
                15,
                &[
                    "онла́йн",
                    "пожа́луйста",
                    "пока́",
                    "посыла́ть/посла́ть",
                    "пять",
                    "самостоя́тельный",
                    "сеть",
                    "сиде́ть",
                    "шесть",
                    "явля́ться",
                    "Вича́т",
                    "литерату́ра",
                    "поэ́т",
                    "Вели́кий шёлковый путь",
                    "вести́ себя́",
                    "моби́льный",
                    "нача́ло",
                    "отве́т",
                    "удо́бно",
                ],
            ),
        ],
        elective_words: &["Вича́т", "литерату́ра", "поэ́т"],
        expressions: &[("Извини́ (-те), пожа́луйста…", 7)],
    };
    ensure!(
        lesson.chapter == "Уро́к 1"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(1..=15),
        "invalid Russian Grade 9 upper internet lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let (forms, related) = match term.word.as_str() {
            "биле́т" => ("биле́та|биле́ты", None),
            "вещь" => ("ве́щи|веще́й", None),
            "гро́мкий" => ("гро́мкая|гро́мкое|гро́мкие", Some("гро́мко")),
            "конце́рт" => ("конце́рта|конце́рты", None),
            "ле́тний" => ("ле́тняя|ле́тнее|ле́тние", None),
            "лёгкий" => ("лёгкая|лёгкое|лёгкие", Some("легко́")),
            "находи́ть/найти́" => (
                "нахожу́|нахо́дишь|нахо́дят|найду́|найдёшь|найду́т|нашёл|нашла́|нашли́",
                None,
            ),
            "посыла́ть/посла́ть" => {
                ("посыла́ю|посыла́ешь|посыла́ют|пошлю́|пошлёшь|пошлю́т", None)
            }
            "самостоя́тельный" => (
                "самостоя́тельная|самостоя́тельное|самостоя́тельные",
                Some("самостоя́тельно"),
            ),
            "сеть" => ("се́ти|о се́ти|в се́ти|в сети́|сете́й", None),
            "сиде́ть" => ("сижу́|сиди́шь|сидя́т", None),
            "явля́ться" => ("явля́юсь|явля́ешься|явля́ются", None),
            _ => ("", None),
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 9 upper internet vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade9_upper_internet_activities(lesson)?;
    check_russian_grade9_upper_internet_references(lesson)?;
    Ok(RussianGrade9UpperCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        expressions: lesson.everyday_expressions.len(),
        cultural_figures: lesson.cultural_figures.len(),
        literary_works: 0,
        ..Default::default()
    })
}

fn check_russian_grade9_upper_internet_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(2, 12)], &[]],
        &[
            &[(3, 6)],
            &[(4, 3)],
            &[(4, 6)],
            &[(4, 1), (5, 5)],
            &[(5, 6)],
            &[],
        ],
        &[&[], &[(7, 5)], &[]],
        &[&[(9, 7)], &[(10, 4)], &[(10, 2)], &[], &[(10, 5)]],
        &[
            &[(11, 19)],
            &[(12, 4)],
            &[(12, 6)],
            &[(12, 2)],
            &[],
            &[(13, 2)],
            &[],
        ],
    ];
    let labels: Vec<_> = ["А", "Б"]
        .into_iter()
        .flat_map(|group| (1..=6).map(move |number| format!("{group} · {number})")))
        .collect();
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian Grade 9 upper activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (2, 2) | (10, 4) => Some(1),
                (13, 5) => Some(2),
                (13, 7) => Some(8),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian Grade 9 upper internet activity at {location:?}"
            );
            for (index, part) in activity.subitems.iter().enumerate() {
                let label = (location == (2, 1)).then(|| labels[index].as_str());
                let double = location == (11, 1) && part.number == 6;
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == double.then_some(2)
                        && part.subitems.is_empty(),
                    "invalid Russian Grade 9 upper internet part at {location:?} number {}",
                    part.number
                );
            }
            total += activity.subitems.len();
        }
    }
    let privacy = "ru.pep9a-draft-russian-privacy-and-courtesy-promises-with-never-and-always";
    ensure!(
        lesson.after_class[6].topics.iter().any(|id| id == privacy)
            && [13, 14].into_iter().all(|page| {
                lesson
                    .topics
                    .iter()
                    .any(|entry| entry.id == privacy && entry.printed_page == page)
            }),
        "missing Russian Grade 9 upper privacy activity continuation"
    );
    Ok(total)
}

fn check_russian_grade9_upper_internet_references(lesson: &RussianTextbookSection) -> Result<()> {
    let located = |id: &str, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == id && entry.printed_page == page)
    };
    let figures = [
        ("李白", "Ли Бо", "https://www.dpm.org.cn/lemmas/240150.html"),
        (
            "鲁迅",
            "Лу Синь",
            "https://www.chinawriter.com.cn/n1/2020/0331/c419384-31655463.html",
        ),
        ("巴金", "Ба Цзинь", "https://www.wxg.org.cn/wwxy/5066.jhtml"),
        (
            "莱蒙托夫",
            "М. Ю. Ле́рмонтов",
            "https://www.culture.ru/poems/36610/parus",
        ),
        (
            "列夫·托尔斯泰",
            "Л. Н. Толсто́й",
            "https://www.tolstoy.ru/creativity/90-volume-collection-of-the-works/694/",
        ),
        (
            "契诃夫",
            "А. П. Че́хов",
            "https://search.rsl.ru/ru/record/01005207841",
        ),
    ];
    ensure!(
        lesson
            .cultural_figures
            .iter()
            .map(|row| (
                row.name.as_str(),
                row.russian_name.as_str(),
                row.reference.as_str()
            ))
            .eq(figures)
            && lesson
                .cultural_figures
                .iter()
                .map(|row| &row.topic)
                .collect::<BTreeSet<_>>()
                .len()
                == figures.len()
            && lesson.cultural_figures.iter().all(|row| {
                row.printed_page == 6
                    && located(&row.topic, row.printed_page)
                    && lesson.classroom_exercises[5].topics.contains(&row.topic)
            }),
        "incomplete Russian Grade 9 upper reading choices"
    );
    let heritage =
        "ru.pep9a-verify-russian-xian-silk-road-and-terracotta-references-with-place-evidence";
    let supporting = [
        (
            "ru.pep9a-identify-li-bai-in-russian-by-dynasty-and-catalogue-evidence",
            "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/chi-edu/recommended-passages/KS1_10.pdf#page=1",
        ),
        (heritage, "https://whc.unesco.org/en/list/441"),
        (heritage, "https://whc.unesco.org/en/list/1442"),
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(supporting)
            && lesson
                .supporting_references
                .iter()
                .all(|entry| located(&entry.topic, 6)),
        "incomplete Russian Grade 9 upper supporting sources"
    );
    Ok(())
}

fn check_russian_grade8_lower_travel(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let thematic_vocabulary = [
        "космона́втика",
        "ко́смос",
        "ла́герь",
        "уступа́ть/уступи́ть ме́сто",
        "фотографи́роваться/сфотографи́роваться",
    ];
    let expected = RussianThematicLesson {
        unit: "交通与运动动词",
        pages: [1, 17],
        exercises: [
            &[2, 2],
            &[4, 5, 5, 6, 6, 7],
            &[8, 8, 9],
            &[10, 10, 11, 11, 12],
            &[12, 13, 13, 13, 15, 15, 16],
        ],
        grammar: &[
            ("定向和不定向运动动词", 3),
            ("定向运动动词", 3),
            ("不定向运动动词", 3),
            ("Куда́? / Отку́да?", 5),
            ("形容词和代词单数第二格", 7),
            ("е́хали 和 шли", 9),
            ("День 和 день", 9),
            ("ста́рую 和 ста́рая", 9),
            ("одного́ 和 одно́й", 9),
            ("ученико́м 和 учени́к", 9),
            ("на́шего го́рода 和 наш го́род", 10),
        ],
        vocabulary: &[
            (
                16,
                &[
                    "верну́ться",
                    "давно́",
                    "домо́й",
                    "е́здить",
                    "ка́ждый",
                    "космона́вт",
                    "лес",
                    "лета́ть",
                    "лете́ть",
                    "обы́чный",
                    "остано́вка",
                    "отку́да",
                    "пешко́м",
                ],
            ),
            (
                17,
                &[
                    "пока́зывать/показа́ть",
                    "ре́дкий",
                    "самолёт",
                    "счастли́вый",
                    "фотогра́фия",
                    "ходи́ть",
                    "шко́льник",
                    "космона́втика",
                    "ко́смос",
                    "ла́герь",
                    "уступа́ть/уступи́ть ме́сто",
                    "фотографи́роваться/сфотографи́роваться",
                ],
            ),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 1"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson
                .topics
                .iter()
                .map(|p| p.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(1..=17),
        "invalid Russian Grade 8 lower travel lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let related = match term.word.as_str() {
            "обы́чный" => Some("обы́чно"),
            "ре́дкий" => Some("ре́дко"),
            "счастли́вый" => Some("счастли́во"),
            _ => None,
        };
        let forms: &[&str] = if term.word == "лес" {
            &["о ле́се", "в лесу́", "леса́"]
        } else {
            &[]
        };
        ensure!(
            term.thematic == thematic_vocabulary.contains(&term.word.as_str())
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.iter().copied()),
            "invalid Russian Grade 8 lower vocabulary form {}",
            term.word
        );
    }

    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(2, 2)], &[]],
        &[
            &[(4, 4)],
            &[(5, 6)],
            &[],
            &[(6, 6)],
            &[(6, 6)],
            &[(7, 3), (8, 3)],
        ],
        &[&[], &[(8, 3), (9, 2)], &[]],
        &[&[(10, 5)], &[], &[], &[(11, 4)], &[]],
        &[
            &[(12, 13)],
            &[(13, 6)],
            &[(13, 6)],
            &[],
            &[],
            &[],
            &[(16, 4)],
        ],
    ];
    let mut subitems = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian travel activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let slots = match (activity.printed_page, activity.number) {
                (2, 2) => Some(6),
                (10, 2) => Some(11),
                (11, 3) => Some(8),
                (13, 4) => Some(9),
                (15, 5) => Some(2),
                _ => None,
            };
            let labels: &[&str] = match (activity.printed_page, activity.number) {
                (6, 4) | (7, 6) => &["А1", "А2", "А3", "Б4", "Б5", "Б6"],
                _ => &[],
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson)
                    && activity.response_slots == slots
                    && (labels.is_empty() || labels.len() == activity.subitems.len())
                    && activity
                        .subitems
                        .iter()
                        .filter_map(|part| part.printed_label.as_deref())
                        .eq(labels.iter().copied())
                    && activity
                        .subitems
                        .iter()
                        .all(|part| part.response_slots.is_none() && part.subitems.is_empty()),
                "invalid Russian travel activity on page {} number {}",
                activity.printed_page,
                activity.number
            );
            subitems += activity.subitems.len();
        }
    }
    const HISTORY: &str =
        "ru.pep8b-triangulate-russian-space-culture-facts-by-museum-role-and-date";
    const MUSEUM: &str = "ru.pep8b-map-russian-culture-museums-to-the-correct-city-with-source";
    let references = [
        (HISTORY, "https://www.un.org/ru/node/52683"),
        (
            HISTORY,
            "https://www.cmse.gov.cn/fxrw/szwh/rwjj_192/200809/t20080920_23547.html",
        ),
        (
            HISTORY,
            "https://www.ln.gov.cn/web/ywdt/rdgz/2024103108574479475/index.shtml",
        ),
        (MUSEUM, "https://kosmo-museum.ru/"),
        (
            MUSEUM,
            "https://wwj.beijing.gov.cn/bjww/362771/362772/545754/index.html",
        ),
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|r| (r.topic.as_str(), r.reference.as_str()))
            .eq(references)
            && [HISTORY, MUSEUM].into_iter().all(|id| {
                lesson
                    .topics
                    .iter()
                    .any(|p| p.id == id && p.printed_page == 11)
            }),
        "incomplete Russian space and museum references"
    );
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|g| g.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic_vocabulary.len(),
        literary_works: 0,
        musical_works: 0,
        ..Default::default()
    })
}

fn check_russian_grade8_lower_weather(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let expected = RussianThematicLesson {
        unit: "天气与第六格",
        pages: [18, 32],
        exercises: [
            &[19, 19],
            &[21, 21, 22, 22, 23, 24],
            &[25, 25, 25],
            &[26, 26, 27, 27, 28],
            &[28, 28, 29, 29, 30, 30, 30],
        ],
        grammar: &[
            ("形容词和代词单数第六格", 20),
            ("О чём?", 20),
            ("в э́том году́ / в про́шлом году́", 21),
            ("Холо́дный / Хо́лодно", 22),
            ("Идёт снег. / Идёт дождь.", 23),
            ("Анто́ну хо́лодно / бы́ло хо́лодно / бу́дет хо́лодно", 23),
            ("холо́дная / хо́лодно", 25),
            ("тепло́ / тёплое", 25),
            ("дождя́ / дождь", 26),
            ("ве́тра / ве́тер", 26),
            ("необы́чная", 26),
        ],
        vocabulary: &[
            (
                31,
                &[
                    "быва́ть",
                    "весно́й",
                    "ве́тер",
                    "восто́к",
                    "гра́дус",
                    "дли́нный",
                    "дождь",
                    "жа́ркий",
                    "зима́",
                    "зимо́й",
                    "золото́й",
                    "ле́то",
                    "называ́ться",
                    "о́сень",
                    "пого́да",
                    "прохла́дный",
                    "про́шлый",
                    "со́лнце",
                    "тёплый",
                ],
            ),
            (32, &["холо́дный", "ра́зный"]),
        ],
        elective_words: &["ра́зный"],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 2"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson
                .topics
                .iter()
                .map(|p| p.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(18..=32),
        "invalid Russian Grade 8 lower weather lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let related = match term.word.as_str() {
            "дли́нный" => Some("дли́нно"),
            "жа́ркий" => Some("жа́рко"),
            "прохла́дный" => Some("прохла́дно"),
            "тёплый" => Some("тепло́"),
            "холо́дный" => Some("хо́лодно"),
            _ => None,
        };
        let forms: &[&str] = match term.word.as_str() {
            "ве́тер" => &["ве́тра", "ве́тры"],
            "дождь" => &["дождя́", "дожди́"],
            _ => &[],
        };
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.iter().copied()),
            "invalid Russian Grade 8 lower weather vocabulary form {}",
            term.word
        );
    }

    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[], &[]],
        &[
            &[(21, 5)],
            &[(21, 3), (22, 1)],
            &[(22, 5)],
            &[],
            &[],
            &[(24, 5)],
        ],
        &[&[], &[(25, 5)], &[]],
        &[&[(26, 5)], &[(26, 5)], &[], &[], &[]],
        &[
            &[(28, 9)],
            &[(28, 4)],
            &[],
            &[(29, 4)],
            &[(30, 4)],
            &[(30, 6)],
            &[],
        ],
    ];
    let mut subitems = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian weather activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (19, 2) => Some(8),
                (22, 4) => Some(6),
                (23, 5) | (28, 5) => Some(4),
                (27, 3) => Some(3),
                (27, 4) => Some(5),
                _ => None,
            };
            let part_slots = (location == (26, 2)).then_some(2);
            ensure!(
                russian_subitems_match(activity, pages, lesson)
                    && activity.response_slots == slots
                    && activity.subitems.iter().all(|part| {
                        part.printed_label.is_none()
                            && part.response_slots == part_slots
                            && part.subitems.is_empty()
                    }),
                "invalid Russian weather activity on page {} number {}",
                activity.printed_page,
                activity.number
            );
            subitems += activity.subitems.len();
        }
    }
    const RECORDS: &str =
        "ru.pep8b-compare-chinese-russian-extreme-weather-records-with-station-and-scope";
    let references = [
        "https://mohe.gov.cn/mohe/c101079/202408/c13_290762.shtml",
        "https://wlt.xinjiang.gov.cn/wlt/c112790/202406/53095442cd2c437bbb1d4430794fa642.shtml",
        "https://wmo.int/sites/default/files/2024-01/Table_Extreme_Records_30Jan2024.pdf#page=3",
        "https://cc.voeikovmgo.ru/images/dokumenty/2023/cp.pdf#page=7",
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(references.into_iter().map(|reference| (RECORDS, reference)))
            && lesson
                .topics
                .iter()
                .any(|p| p.id == RECORDS && p.printed_page == 28),
        "incomplete Russian extreme weather record references"
    );
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|g| g.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: 0,
        literary_works: 0,
        musical_works: 0,
        ..Default::default()
    })
}

fn check_russian_grade8_lower_shopping(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let expected = RussianThematicLesson {
        unit: "购物、动词体与第五格",
        pages: [33, 49],
        exercises: [
            &[34, 34],
            &[35, 35, 36, 37, 38, 39],
            &[40, 40, 40],
            &[41, 42, 42, 42, 42, 43],
            &[43, 44, 45, 45, 46, 47, 47],
        ],
        grammar: &[
            ("动词的体（2）", 35),
            ("形容词和代词单数第五格", 36),
            ("形容词和代词单数第五格（续表）", 37),
            ("Со свое́й подру́гой / о Пеки́не", 37),
            ("рубль / рубля́ / рубле́й", 38),
            ("Сто́ят до́рого. / Э́то до́рого.", 39),
            ("большу́ю / большо́й", 40),
            ("продаёт / прода́ст", 41),
            ("заплати́ли и взя́ли / плати́ли и бра́ли", 41),
            ("в тот же день", 41),
        ],
        vocabulary: &[
            (
                48,
                &[
                    "а́дрес",
                    "брать/взять",
                    "дава́ть/дать",
                    "дари́ть/подари́ть",
                    "два́дцать",
                    "де́ньги",
                    "живо́тное",
                    "забыва́ть/забы́ть",
                    "конфе́ты",
                    "мочь/смочь",
                    "наза́д",
                    "плати́ть/заплати́ть",
                    "приезжа́ть/прие́хать",
                    "продава́ть/прода́ть",
                ],
            ),
            (
                49,
                &[
                    "пятьдеся́т",
                    "рад",
                    "семь",
                    "се́мьдесят",
                    "со́рок",
                    "сто́ить",
                    "три́дцать",
                    "трина́дцать",
                    "хозя́ин",
                    "часы́",
                    "че́стный",
                    "шестьдеся́т",
                ],
            ),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 3"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(33..=49),
        "invalid Russian Grade 8 lower shopping lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "а́дрес" => "а́дреса адреса́",
            "брать/взять" => {
                "беру́ берёшь беру́т брал брала́ бра́ли возьму́ возьмёшь возьму́т взял взяла́ взя́ли"
            }
            "дава́ть/дать" => {
                "даю́ даёшь даю́т дам дашь даст дади́м дади́те даду́т дал дала́ да́ли"
            }
            "дари́ть/подари́ть" => "дарю́ да́ришь да́рят подарю́ пода́ришь пода́рят",
            "живо́тное" => "живо́тного живо́тные",
            "забыва́ть/забы́ть" => {
                "забыва́ю забыва́ешь забыва́ют забу́ду забу́дешь забу́дут"
            }
            "мочь/смочь" => {
                "могу́ мо́жешь мо́гут мог могла́ могли́ смогу́ смо́жешь смо́гут смог смогла́ смогли́"
            }
            "плати́ть/заплати́ть" => {
                "плачу́ пла́тишь пла́тят заплачу́ запла́тишь запла́тят"
            }
            "приезжа́ть/прие́хать" => {
                "приезжа́ю приезжа́ешь приезжа́ют прие́ду прие́дешь прие́дут"
            }
            "продава́ть/прода́ть" => {
                "продаю́ продаёшь продаю́т прода́м прода́шь прода́ст продади́м продади́те прода́дут про́дал продала́ про́дали"
            }
            "рад" => "ра́да ра́ды",
            "сто́ить" => "сто́ит сто́ят",
            "хозя́ин" => "хозя́ина хозя́ева",
            "часы́" => "часо́в",
            "че́стный" => "че́стная че́стное че́стные",
            _ => "",
        };
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == (term.word == "че́стный").then_some("че́стно")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_whitespace()),
            "invalid Russian shopping vocabulary form {}",
            term.word
        );
    }
    ensure!(
        lesson.topics.iter().any(|entry| {
            entry.id == "ru.pep8b-choose-russian-selling-aspect-for-stock-offer-or-completed-sale"
                && entry.printed_page == 49
        }),
        "missing end of the selling word entry on page 49"
    );
    let subitems = check_russian_grade8_lower_shopping_activities(lesson)?;
    let records = [
        (
            "ru.pep8b-identify-lao-she-cat-in-a-chinese-animal-literature-catalogue",
            "老舍",
            "猫",
            "https://www.pep.com.cn/products/bks/xxyw/2017/201709/201712/t20171206_1921145.shtml",
        ),
        (
            "ru.pep8b-identify-shen-wolf-king-dream-by-author-and-edition",
            "沈石溪",
            "狼王梦",
            "https://hotbook.nbt.edu.cn/nbt/?id=13316&what=detail",
        ),
        (
            "ru.pep8a-identify-chekhov-kashtanka-through-dog-and-lost-owner",
            "Анто́н Па́влович Че́хов",
            "Кашта́нка",
            "https://ar.culture.ru/ru/subject/kashtanka",
        ),
        (
            "ru.pep8b-identify-tolstoy-lion-and-dog-in-a-russian-edition-record",
            "Лев Никола́евич Толсто́й",
            "Лев и соба́чка",
            "https://tolstoy.ru/online/90/91/",
        ),
    ];
    ensure!(
        lesson
            .literary_works
            .iter()
            .map(|work| (
                work.topic.as_str(),
                work.author.as_str(),
                work.title.as_str(),
                work.reference.as_str()
            ))
            .eq(records)
            && lesson.literary_works.iter().all(|work| {
                work.printed_page == 43
                    && lesson.reading_exercises[5].topics.contains(&work.topic)
                    && lesson.topics.iter().any(|entry| {
                        entry.id == work.topic && entry.printed_page == work.printed_page
                    })
            }),
        "incomplete Russian shopping lesson animal literature references"
    );
    const MONEY: &str = "ru.pep8b-read-russian-shopcard-numerals-and-distinguish-yuan-from-ruble";
    let currency_sources = [
        "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_b133589d1e1c4d3ea6ac7929c23839f3.html",
        "https://www.cbr.ru/eng/cash_circulation/",
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(currency_sources.into_iter().map(|url| (MONEY, url)))
            && lesson.before_class[1]
                .topics
                .iter()
                .any(|topic| topic == MONEY)
            && lesson
                .topics
                .iter()
                .any(|entry| entry.id == MONEY && entry.printed_page == 34),
        "incomplete Russian shopping lesson currency references"
    );
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: 0,
        literary_works: lesson.literary_works.len(),
        musical_works: 0,
        ..Default::default()
    })
}

fn check_russian_grade8_lower_shopping_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(34, 6)], &[]],
        &[&[], &[], &[(36, 5)], &[(37, 4)], &[(38, 5)], &[]],
        &[&[], &[(40, 5)], &[]],
        &[&[(41, 5)], &[(42, 5)], &[], &[], &[], &[]],
        &[
            &[(43, 11), (44, 12)],
            &[],
            &[],
            &[(46, 2)],
            &[(46, 3)],
            &[],
            &[],
        ],
    ];
    let aspect_groups = [
        ("приезжа́ть/прие́хать", 4),
        ("продава́ть/прода́ть", 3),
        ("дава́ть/дать", 5),
        ("забыва́ть/забы́ть", 4),
        ("брать/взять", 4),
        ("плати́ть/заплати́ть", 3),
    ];
    let labels: Vec<_> = aspect_groups
        .into_iter()
        .flat_map(|(cue, count)| (1..=count).map(move |number| format!("{cue} · {number})")))
        .collect();
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian shopping activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (34, 2) | (47, 6) => Some(2),
                (35, 2) | (39, 6) => Some(6),
                (43, 6) | (44, 2) | (47, 7) => Some(4),
                (45, 3) => Some(7),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian shopping activity at {location:?}"
            );
            for (index, part) in activity.subitems.iter().enumerate() {
                let label = (location == (43, 1)).then(|| labels[index].as_str());
                let double_slot =
                    location == (38, 5) || (location == (43, 1) && matches!(part.number, 15 | 20));
                let nested: &[(u16, usize)] = match (location, part.number) {
                    ((45, 4), 1) => &[(46, 4)],
                    _ => &[],
                };
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == double_slot.then_some(2)
                        && russian_exercise_parts_match(
                            &part.subitems,
                            nested,
                            &activity.topics,
                            lesson
                        )
                        && part.subitems.iter().all(|child| {
                            child.printed_label.is_none()
                                && child.response_slots.is_none()
                                && child.subitems.is_empty()
                        }),
                    "invalid Russian shopping subitem at {location:?} number {}",
                    part.number
                );
                total += 1 + part.subitems.len();
            }
        }
    }
    Ok(total)
}

fn check_russian_grade8_lower_interests(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let thematic = &["мечта́", "режиссёр", "спосо́бность"];
    let expected = RussianThematicLesson {
        unit: "兴趣、交往与复数第三格",
        pages: [50, 65],
        exercises: [
            &[51, 51],
            &[52, 53, 54, 54, 55, 55],
            &[56, 56, 57],
            &[58, 59, 59, 59, 59],
            &[60, 61, 62, 62, 62, 62, 63, 64],
        ],
        grammar: &[
            ("名词复数第三格", 52),
            ("ученика́м / им", 52),
            ("形容词和代词复数第三格", 53),
            ("по + 复数第三格", 53),
            ("Интерне́ту / Интерне́т", 57),
            ("че́рез Интерне́т", 57),
            ("Ва́ле / Ва́ля", 57),
            ("е́хать / е́здить", 57),
            ("Дава́й встре́тимся", 58),
            ("ка́ждую ночь / ка́ждая ночь", 58),
            ("че́рез окно́", 58),
            ("друг дру́гу / друг дру́га", 58),
        ],
        vocabulary: &[
            (
                64,
                &[
                    "встреча́ться/встре́титься",
                    "далёкий",
                    "друго́й",
                    "звони́ть/позвони́ть",
                    "знако́миться/познако́миться",
                    "изуча́ть/изучи́ть",
                ],
            ),
            (
                65,
                &[
                    "Интерне́т (интерне́т)",
                    "исто́рия",
                    "кварти́ра",
                    "коне́чно",
                    "крича́ть/кри́кнуть",
                    "кро́ме",
                    "культу́ра",
                    "меша́ть/помеша́ть",
                    "никто́",
                    "ночь",
                    "петь/спеть",
                    "по",
                    "проси́ть/попроси́ть",
                    "рестора́н",
                    "се́рдце",
                    "сосе́д",
                    "узнава́ть/узна́ть",
                    "центр",
                    "мечта́",
                    "режиссёр",
                    "спосо́бность",
                ],
            ),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 4"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(50..=65),
        "invalid Russian Grade 8 lower interest lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "встреча́ться/встре́титься" => {
                "встреча́юсь|встреча́ешься|встреча́ются|встре́чусь|встре́тишься|встре́тятся"
            }
            "далёкий" => "далёкая|далёкое|далёкие",
            "друго́й" => "друга́я|друго́е|други́е",
            "звони́ть/позвони́ть" => {
                "звоню́|звони́шь|звоня́т|позвоню́|позвони́шь|позвоня́т"
            }
            "знако́миться/познако́миться" => {
                "знако́млюсь|знако́мишься|знако́мятся|познако́млюсь|познако́мишься|познако́мятся"
            }
            "изуча́ть/изучи́ть" => "изуча́ю|изуча́ешь|изуча́ют|изучу́|изу́чишь|изу́чат",
            "Интерне́т (интерне́т)" => "Интерне́та",
            "исто́рия" => "исто́рии",
            "кварти́ра" => "кварти́ры",
            "крича́ть/кри́кнуть" => "кричу́|кричи́шь|крича́т|кри́кну|кри́кнешь|кри́кнут",
            "культу́ра" => "культу́ры",
            "меша́ть/помеша́ть" => {
                "меша́ю|меша́ешь|меша́ют|помеша́ю|помеша́ешь|помеша́ют"
            }
            "никто́" => "никого́|никому́|нике́м|ни о ком",
            "ночь" => "но́чи",
            "петь/спеть" => "пою́|поёшь|пою́т|спою́|споёшь|спою́т",
            "проси́ть/попроси́ть" => {
                "прошу́|про́сишь|про́сят|попрошу́|попро́сишь|попро́сят"
            }
            "рестора́н" => "рестора́на|рестора́ны",
            "се́рдце" => "се́рдца|сердца́|серде́ц",
            "сосе́д" => "сосе́да|сосе́ди",
            "узнава́ть/узна́ть" => "узнаю́|узнаёшь|узнаю́т|узна́ю|узна́ешь|узна́ют",
            "центр" => "це́нтра|це́нтры",
            _ => "",
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref() == (term.word == "далёкий").then_some("далеко́")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian interest lesson vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade8_lower_interest_activities(lesson)?;
    check_russian_grade8_lower_interest_references(lesson)?;
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        literary_works: 0,
        musical_works: lesson.musical_works.len(),
        ..Default::default()
    })
}

fn check_russian_grade8_lower_interest_activities(
    lesson: &RussianTextbookSection,
) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[], &[]],
        &[&[(52, 6)], &[], &[(54, 4)], &[], &[(55, 4)], &[]],
        &[&[], &[(56, 4), (57, 1)], &[]],
        &[&[(58, 5)], &[(59, 5)], &[(59, 3)], &[], &[]],
        &[
            &[(60, 14), (61, 4)],
            &[(61, 12), (62, 1)],
            &[(62, 4)],
            &[(62, 3)],
            &[(62, 3)],
            &[],
            &[],
            &[],
        ],
    ];
    let labels: Vec<_> = [
        ("звони́ть/позвони́ть", 4),
        ("никто́", 5),
        ("проси́ть/попроси́ть", 4),
    ]
    .into_iter()
    .flat_map(|(cue, count)| (1..=count).map(move |number| format!("{cue} · {number})")))
    .collect();
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian interest activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (51, 1) => Some(1),
                (51, 2) => Some(5),
                (53, 2) | (55, 6) => Some(3),
                (59, 5) => Some(6),
                (64, 8) => Some(4),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian interest activity at {location:?}"
            );
            for (index, part) in activity.subitems.iter().enumerate() {
                let label = (location == (61, 2)).then(|| labels[index].as_str());
                let double_slot = location == (54, 3) || (location == (61, 2) && part.number == 10);
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == double_slot.then_some(2)
                        && part.subitems.is_empty(),
                    "invalid Russian interest subitem at {location:?} number {}",
                    part.number
                );
            }
            total += activity.subitems.len();
        }
    }
    Ok(total)
}

fn check_russian_grade8_lower_interest_references(lesson: &RussianTextbookSection) -> Result<()> {
    const CHINESE_MUSIC: &str =
        "https://www.chncpa.org/cgylx/yszl/zlsj/syzl/202601/t20260111_285367.shtml";
    let music = [
        (
            "ru.pep8b-attribute-russian-title-march-of-the-volunteers-to-nie-er-music",
            "Не Эр",
            "Марш доброво́льцев",
            CHINESE_MUSIC,
        ),
        (
            "ru.pep8b-attribute-russian-yellow-river-cantata-to-xian-xinghai-music",
            "Сянь Синха́й",
            "Канта́та о реке́ Хуанхэ́",
            CHINESE_MUSIC,
        ),
        (
            "ru.pep8b-attribute-russian-swan-lake-ballet-to-tchaikovsky-music",
            "П. И. Чайко́вский",
            "Лебеди́ное о́зеро",
            "https://site.mariinsky.ru/playbill/repertoire/ballet/swan_lake1/",
        ),
        (
            "ru.pep8b-attribute-russian-ruslan-and-lyudmila-opera-to-glinka-music",
            "М. И. Гли́нка",
            "Русла́н и Людми́ла",
            "https://www.mariinsky.ru/playbill/playbill/2025/6/6/3_1900/",
        ),
    ];
    let located = |topic: &str, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == topic && entry.printed_page == page)
    };
    ensure!(
        lesson
            .musical_works
            .iter()
            .map(|work| (
                work.topic.as_str(),
                work.composer.as_str(),
                work.title.as_str(),
                work.reference.as_str()
            ))
            .eq(music)
            && lesson.musical_works.iter().all(|work| {
                work.printed_page == 64
                    && lesson.after_class[7].topics.contains(&work.topic)
                    && located(&work.topic, work.printed_page)
            }),
        "incomplete Russian interest lesson music activity"
    );
    const BEIJING: &str =
        "ru.pep8b-write-russian-beijing-visit-from-a-fictional-first-person-viewpoint";
    let supporting = [
        (
            "ru.pep8b-inflect-russian-dative-plural-adjectives-and-possessives-for-helpers",
            53,
            "https://www.slovari.ru/default.aspx?p=259&s=0",
        ),
        (
            "ru.pep8b-inflect-russian-nikto-and-separate-prepositions-under-negative-concord",
            61,
            "https://gramota.ru/biblioteka/spravochniki/russkij-yazyk-kratkij-teoreticheskij-kurs-dlya-shkolnikov/grammaticheskie-priznaki-mestoimeniy-sushchestvitelnykh",
        ),
        (BEIJING, 63, "https://www.dpm.org.cn/About.html"),
        (BEIJING, 63, "https://en.chnmuseum.cn/visit_692/"),
        (
            "ru.pep8b-read-russian-internet-word-spelling-and-pronunciation-cues",
            65,
            "https://gramota.ru/spravka/vopros/283747",
        ),
        (
            "ru.pep8b-choose-russian-uznavat-or-uznat-for-finding-out-and-recognition",
            65,
            "https://gramota.ru/meta/uznat",
        ),
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(supporting.iter().map(|(id, _, url)| (*id, *url)))
            && supporting.iter().all(|(id, page, _)| located(id, *page)),
        "incomplete Russian interest lesson grammar and geography references"
    );
    Ok(())
}

fn check_russian_grade8_lower_school(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let expected = RussianThematicLesson {
        unit: "学校、课堂与复数第六格",
        pages: [66, 81],
        exercises: [
            &[67, 67],
            &[68, 69, 70, 70, 70, 71],
            &[72, 72, 73],
            &[74, 75, 75, 75, 76],
            &[77, 78, 78, 78, 79, 79, 80, 80],
        ],
        grammar: &[
            ("名词复数第六格", 68),
            ("О чём? / о фи́льмах", 68),
            ("形容词和代词复数第六格", 69),
            ("об э́тих интере́сных кни́гах", 69),
            ("Без фи́зики в на́ше вре́мя нельзя́", 73),
            ("в други́х кружка́х / в друго́м кружке́", 73),
            ("выбира́л / вы́брал", 74),
            ("он был в очка́х", 74),
            ("инжене́ром и врачо́м / инжене́р и врач", 74),
        ],
        vocabulary: &[
            (80, &["без", "вдруг", "выбира́ть/вы́брать", "го́лос", "зал"]),
            (
                81,
                &[
                    "мечта́ть",
                    "писа́тель",
                    "по-мо́ему",
                    "после́дний",
                    "прав",
                    "предме́т",
                    "приглаша́ть/пригласи́ть",
                    "река́",
                    "све́тлый",
                    "слы́шать/услы́шать",
                    "сра́зу",
                    "ста́роста",
                    "уме́ть",
                    "уча́ствовать",
                    "хи́мия",
                    "гру́стный",
                ],
            ),
        ],
        elective_words: &["гру́стный"],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 5"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(66..=81),
        "invalid Russian Grade 8 lower school lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "выбира́ть/вы́брать" => {
                "выбира́ю|выбира́ешь|выбира́ют|вы́беру|вы́берешь|вы́берут"
            }
            "го́лос" => "го́лоса|голоса́",
            "зал" => "за́ла|за́лы",
            "мечта́ть" => "мечта́ю|мечта́ешь|мечта́ют",
            "писа́тель" => "писа́теля|писа́тели",
            "после́дний" => "после́дняя|после́днее|после́дние",
            "прав" => "права́|пра́вы",
            "предме́т" => "предме́та|предме́ты",
            "приглаша́ть/пригласи́ть" => {
                "приглаша́ю|приглаша́ешь|приглаша́ют|приглашу́|пригласи́шь|приглася́т"
            }
            "река́" => "реки́|ре́ки",
            "све́тлый" => "све́тлая|све́тлое|све́тлые",
            "слы́шать/услы́шать" => "слы́шу|слы́шишь|слы́шат|услы́шу|услы́шишь|услы́шат",
            "ста́роста" => "ста́росты",
            "уме́ть" => "уме́ю|уме́ешь|уме́ют",
            "уча́ствовать" => "уча́ствую|уча́ствуешь|уча́ствуют",
            "хи́мия" => "хи́мии",
            _ => "",
        };
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == (term.word == "све́тлый").then_some("светло́")
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian school lesson vocabulary form {}",
            term.word
        );
    }
    let subitems = check_russian_grade8_lower_school_activities(lesson)?;
    check_russian_grade8_lower_school_references(lesson)?;
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        cultural_figures: lesson.cultural_figures.len(),
        films: lesson.films.len(),
        ..Default::default()
    })
}

fn check_russian_grade8_lower_school_activities(lesson: &RussianTextbookSection) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(67, 4)], &[]],
        &[
            &[(68, 6)],
            &[(69, 5)],
            &[(70, 5)],
            &[(70, 5)],
            &[],
            &[(71, 3)],
        ],
        &[&[], &[(72, 2), (73, 3)], &[]],
        &[&[(74, 2), (75, 3)], &[(75, 2)], &[], &[], &[]],
        &[
            &[(77, 14)],
            &[(78, 5)],
            &[(78, 4)],
            &[],
            &[(79, 3)],
            &[(79, 5)],
            &[],
            &[],
        ],
    ];
    let labels = [
        "выбира́ть/вы́брать · 1)",
        "выбира́ть/вы́брать · 2)",
        "узнава́ть/узна́ть · 1)",
        "узнава́ть/узна́ть · 2)",
        "узнава́ть/узна́ть · 3)",
    ];
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian school activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (70, 5) => Some(4),
                (75, 4) => Some(2),
                (76, 5) => Some(7),
                (80, 7) => Some(5),
                (80, 8) => Some(6),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian school activity at {location:?}"
            );
            for (index, part) in activity.subitems.iter().enumerate() {
                let label = (location == (78, 2)).then(|| labels[index]);
                let double_slot = (location == (77, 1) && [1, 2, 4, 12].contains(&part.number))
                    || (location == (78, 2) && index < 2);
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == double_slot.then_some(2)
                        && part.subitems.is_empty(),
                    "invalid Russian school subitem at {location:?} number {}",
                    part.number
                );
            }
            total += activity.subitems.len();
        }
    }
    let cloze = "ru.pep8b-complete-russian-school-paragraph-with-location-class-and-topics";
    ensure!(
        lesson.classroom_exercises[4]
            .topics
            .iter()
            .any(|topic| topic == cloze)
            && [70, 71].into_iter().all(|page| {
                lesson
                    .topics
                    .iter()
                    .any(|entry| entry.id == cloze && entry.printed_page == page)
            }),
        "missing across-page Russian school cloze"
    );
    Ok(total)
}

fn check_russian_grade8_lower_school_references(lesson: &RussianTextbookSection) -> Result<()> {
    let located = |id: &str, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == id && entry.printed_page == page)
    };
    let figures = [
        (
            "老舍",
            "Ла́о Шэ",
            "https://wwj.beijing.gov.cn/bjww/362679/362680/482911/608440/index.html",
        ),
        (
            "齐白石",
            "Ци Байши́",
            "https://www.bjaa.com.cn/artist.html?artist=319&clg=82&hcs=1",
        ),
        (
            "鲁迅",
            "Лу Синь",
            "https://www.dpm.org.cn/lemmas/241203.html",
        ),
        ("徐悲鸿", "Сюй Бэйху́н", "https://www.xbhjng.com.cn/web/"),
    ];
    ensure!(
        lesson
            .cultural_figures
            .iter()
            .map(|entry| (
                entry.name.as_str(),
                entry.russian_name.as_str(),
                entry.reference.as_str()
            ))
            .eq(figures)
            && lesson
                .cultural_figures
                .iter()
                .map(|entry| &entry.topic)
                .collect::<BTreeSet<_>>()
                .len()
                == figures.len()
            && lesson.cultural_figures.iter().all(|entry| {
                entry.printed_page == 67
                    && lesson.before_class[1].topics.contains(&entry.topic)
                    && located(&entry.topic, entry.printed_page)
            }),
        "incomplete Russian school lesson cultural figure activity"
    );
    const STUDIO: &str = "https://animation.china.com.cn/2024-03/19/content_42713931.html";
    const SOVIET: &str = "苏联（俄语）";
    let films = [
        ("小蝌蚪找妈妈", "中国", STUDIO),
        ("大闹天宫", "中国", STUDIO),
        (
            "九色鹿",
            "中国",
            "https://www.shio.gov.cn/TrueCMS/shxwbgs/ywts/content/9957a612-0279-42c6-a241-db31cd41226a.htm",
        ),
        (
            "Та́йна тре́тьей плане́ты",
            SOVIET,
            "https://www.youtube.com/watch?v=zZFeGoMgsBo",
        ),
        (
            "Кани́кулы Бонифа́ция",
            SOVIET,
            "https://www.karusel-tv.ru/announce/9950-kanikuly_bonifaciya",
        ),
        (
            "Ви́нни-Пух",
            SOVIET,
            "https://www.culture.ru/s/souzmultfilm/",
        ),
    ];
    ensure!(
        lesson
            .films
            .iter()
            .map(|entry| (
                entry.title.as_str(),
                entry.production.as_str(),
                entry.reference.as_str()
            ))
            .eq(films)
            && lesson
                .films
                .iter()
                .map(|entry| &entry.topic)
                .collect::<BTreeSet<_>>()
                .len()
                == films.len()
            && lesson.films.iter().all(|entry| {
                entry.printed_page == 80
                    && lesson.after_class[7].topics.contains(&entry.topic)
                    && located(&entry.topic, entry.printed_page)
            }),
        "incomplete Russian school lesson film activity"
    );
    let supporting = [
        (
            "ru.pep8b-inflect-russian-school-adjectives-and-possessives-in-plural-prepositional",
            69,
            "https://www.slovari.ru/default.aspx?p=259&s=0",
        ),
        (
            "ru.pep8b-read-russian-pushkin-passage-for-examples-and-explanation",
            79,
            "https://www.pushkinmuseum.ru/filialy/gosudarstvennyy-muzey-a-s-pushkina/",
        ),
        (
            "ru.pep8b-identify-mystery-of-third-planet-by-russian-title-and-space-premise",
            80,
            "https://www.rusf.ru/kb/films/tajna_tretej_planety/film.htm",
        ),
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(supporting.iter().map(|(id, _, url)| (*id, *url)))
            && supporting.iter().all(|(id, page, _)| located(id, *page)),
        "incomplete Russian school lesson supporting sources"
    );
    Ok(())
}

fn check_russian_grade8_lower_family(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    listening: usize,
) -> Result<RussianGrade8LowerCoverage> {
    let thematic = &["гео́лог", "ка́мень", "погиба́ть/поги́бнуть"];
    let expected = RussianThematicLesson {
        unit: "家庭与复数第四格",
        pages: [82, 98],
        exercises: [
            &[83, 83],
            &[85, 85, 87, 87, 88, 88],
            &[89, 89, 90],
            &[91, 92, 92, 92, 92],
            &[92, 94, 94, 94, 95, 95, 96, 97],
        ],
        grammar: &[
            ("名词复数第四格", 84),
            ("Что? / Кого?", 84),
            ("形容词和代词复数第四格", 86),
            ("тебя́ и твои́х сестёр", 86),
            ("роди́телей / роди́тели", 90),
            ("пое́хала / прие́хала", 90),
            ("позвони́ла / звони́ла", 90),
            ("прие́хали / е́хали", 90),
            ("М. Г. То́карева", 91),
            ("поняла́ / не понима́ла", 91),
            ("каки́м мо́жет быть то́лько мо́ре", 91),
        ],
        vocabulary: &[
            (
                97,
                &[
                    "ва́жный",
                    "гость",
                    "доро́га",
                    "ждать",
                    "иска́ть",
                    "мо́ре",
                    "наприме́р",
                    "начина́ть/нача́ть",
                ],
            ),
            (
                98,
                &[
                    "немно́го",
                    "о́коло",
                    "опа́сный",
                    "ошиба́ться/ошиби́ться",
                    "пое́хать",
                    "пойти́",
                    "раз",
                    "серди́ться/рассерди́ться",
                    "случа́ться/случи́ться",
                    "сме́лый",
                    "стро́гий",
                    "уважа́ть",
                    "зна́чит",
                    "гео́лог",
                    "ка́мень",
                    "погиба́ть/поги́бнуть",
                ],
            ),
        ],
        elective_words: &["зна́чит"],
        expressions: &[],
    };
    ensure!(
        lesson.chapter == "Уро́к 6"
            && lesson.unit == expected.unit
            && lesson.printed_pages == expected.pages
            && lesson.review_groups.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty()
            && lesson.numerals.is_empty()
            && lesson.literary_works.is_empty()
            && lesson.musical_works.is_empty()
            && lesson.cultural_figures.is_empty()
            && lesson.films.is_empty()
            && lesson
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(82..=98),
        "invalid Russian Grade 8 lower family lesson"
    );
    check_russian_thematic_lesson(lesson, &expected, ids)?;
    for term in &lesson.lesson_vocabulary {
        let forms = match term.word.as_str() {
            "ва́жный" => "ва́жная|ва́жное|ва́жные",
            "гость" => "го́стя|го́сти|госте́й",
            "доро́га" => "доро́ги",
            "ждать" => "жду́|ждёшь|ждут",
            "иска́ть" => "ищу́|и́щешь|и́щут",
            "мо́ре" => "мо́ря|моря́",
            "начина́ть/нача́ть" => {
                "начина́ю|начина́ешь|начина́ют|начну́|начнёшь|начну́т|на́чал|начала́|на́чали"
            }
            "опа́сный" => "опа́сная|опа́сное|опа́сные",
            "ошиба́ться/ошиби́ться" => {
                "ошиба́юсь|ошиба́ешься|ошиба́ются|ошибу́сь|ошибёшься|ошибу́тся|оши́бся|оши́блась|оши́блись"
            }
            "пое́хать" => "пое́ду|пое́дешь|пое́дут",
            "пойти́" => "пойду́|пойдёшь|пойду́т",
            "раз" => "ра́за|ра́зу|разы́",
            "серди́ться/рассерди́ться" => {
                "сержу́сь|се́рдишься|се́рдятся|рассержу́сь|рассе́рдишься|рассе́рдятся"
            }
            "случа́ться/случи́ться" => "случа́ется|случа́ются|случи́тся|случа́тся",
            "сме́лый" => "сме́лая|сме́лое|сме́лые",
            "стро́гий" => "стро́гая|стро́гое|стро́гие",
            "уважа́ть" => "уважа́ю|уважа́ешь|уважа́ют",
            _ => "",
        };
        let related = match term.word.as_str() {
            "ва́жный" => Some("ва́жно"),
            "опа́сный" => Some("опа́сно"),
            "сме́лый" => Some("сме́ло"),
            "стро́гий" => Some("стро́го"),
            _ => None,
        };
        ensure!(
            term.thematic == thematic.contains(&term.word.as_str())
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian family lesson vocabulary form {}",
            term.word
        );
    }
    let supporting = [
        (
            "ru.pep8b-agree-russian-plural-accusative-adjectives-and-determiners-by-animacy",
            86,
            "https://www.slovari.ru/default.aspx?p=259&s=0",
        ),
        (
            "ru.pep8b-use-russian-zhdat-and-uvazhat-with-family-objects",
            97,
            "https://gramota.ru/spravka/vopros/172983",
        ),
    ];
    ensure!(
        lesson
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq(supporting.iter().map(|(id, _, url)| (*id, *url)))
            && supporting.iter().all(|(id, page, _)| {
                lesson
                    .topics
                    .iter()
                    .any(|entry| entry.id == *id && entry.printed_page == *page)
            }),
        "incomplete Russian family lesson supporting sources"
    );
    let subitems = check_russian_grade8_lower_family_activities(lesson)?;
    Ok(RussianGrade8LowerCoverage {
        placements: lesson.topics.len(),
        listening,
        exercises: expected.exercises.iter().map(|group| group.len()).sum(),
        subitems,
        grammar: lesson.grammar_items.len(),
        words: lesson.lesson_vocabulary.len(),
        thematic_words: thematic.len(),
        ..Default::default()
    })
}

fn check_russian_grade8_lower_family_activities(lesson: &RussianTextbookSection) -> Result<usize> {
    type ActivityParts = &'static [&'static [(u16, usize)]];
    let parts: [ActivityParts; 5] = [
        &[&[(83, 4)], &[]],
        &[
            &[(85, 4)],
            &[(85, 4)],
            &[(87, 6)],
            &[(87, 5)],
            &[(88, 2)],
            &[],
        ],
        &[&[], &[(89, 4), (90, 1)], &[]],
        &[&[(91, 5)], &[(92, 6)], &[], &[], &[]],
        &[
            &[(92, 2), (93, 15)],
            &[(94, 8)],
            &[(94, 4)],
            &[(94, 2)],
            &[],
            &[(96, 2)],
            &[],
            &[],
        ],
    ];
    let labels: Vec<_> = ["ошиба́ться/ошиби́ться", "иска́ть"]
        .into_iter()
        .flat_map(|cue| (1..=4).map(move |number| format!("{cue} · {number})")))
        .collect();
    let mut total = 0;
    for (activities, inventory) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(parts)
    {
        ensure!(
            activities.len() == inventory.len(),
            "invalid Russian family activity count"
        );
        for (activity, pages) in activities.iter().zip(inventory) {
            let location = (activity.printed_page, activity.number);
            let slots = match location {
                (83, 2) => Some(6),
                (88, 6) | (92, 4) | (96, 7) => Some(3),
                (92, 3) => Some(8),
                (95, 5) => Some(13),
                (97, 8) => Some(2),
                _ => None,
            };
            ensure!(
                russian_subitems_match(activity, pages, lesson) && activity.response_slots == slots,
                "invalid Russian family activity at {location:?}"
            );
            for (index, part) in activity.subitems.iter().enumerate() {
                let label = (location == (94, 2)).then(|| labels[index].as_str());
                let double_slot = location == (83, 1) && part.number == 2;
                let nested: &[(u16, usize)] = match (location, part.number) {
                    ((95, 6), 1) => &[(96, 4)],
                    _ => &[],
                };
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == double_slot.then_some(2)
                        && russian_exercise_parts_match(
                            &part.subitems,
                            nested,
                            &activity.topics,
                            lesson
                        )
                        && part.subitems.iter().all(|child| {
                            child.printed_label.is_none()
                                && child.response_slots.is_none()
                                && child.subitems.is_empty()
                        }),
                    "invalid Russian family subitem at {location:?} number {}",
                    part.number
                );
                total += 1 + part.subitems.len();
            }
        }
    }
    Ok(total)
}

fn check_russian_grade8_literary_works(lesson: &RussianTextbookSection) -> Result<usize> {
    const CROSS_CULTURAL: &[(&str, &str)] = &[
        ("Сыма́ Цянь", "Истори́ческие запи́ски"),
        ("Цюй Юа́нь", "Лиса́о"),
        ("У Чэнъэ́нь", "Путеше́ствие на За́пад"),
        ("Лу Синь", "Ро́дина"),
        ("Ян Мо", "Пе́сня мо́лодости"),
        ("А. С. Пу́шкин", "Ска́зка о рыбаке́ и ры́бке"),
        ("М. Ю. Ле́рмонтов", "Па́рус"),
        ("Л. Н. Толсто́й", "Анна Каре́нина"),
        ("М. Го́рький", "Мать"),
        ("А. П. Че́хов", "Дя́дя Ва́ня"),
    ];
    const CHEKHOV: &[(&str, &str)] = &[
        ("Анто́н Па́влович Че́хов", "Хамелео́н"),
        ("Анто́н Па́влович Че́хов", "То́лстый и то́нкий"),
        ("Анто́н Па́влович Че́хов", "Кашта́нка"),
        ("Анто́н Па́влович Че́хов", "Лошади́ная фами́лия"),
    ];
    let (page, activity, expected) = match lesson.chapter.as_str() {
        "Уро́к 2" => (28, lesson.after_class.last(), CROSS_CULTURAL),
        "Уро́к 5" => (70, lesson.reading_exercises.last(), CHEKHOV),
        _ => {
            ensure!(
                lesson.literary_works.is_empty(),
                "unexpected Russian literary works in {}",
                lesson.chapter
            );
            return Ok(0);
        }
    };
    let activity = activity.context("missing Russian literary activity")?;
    let mut topics = BTreeSet::new();
    ensure!(
        lesson
            .literary_works
            .iter()
            .map(|work| (work.author.as_str(), work.title.as_str()))
            .eq(expected.iter().copied())
            && lesson.literary_works.iter().all(|work| {
                work.printed_page == page
                    && work.printed_page == activity.printed_page
                    && work.reference.starts_with("https://")
                    && activity.topics.contains(&work.topic)
                    && topics.insert(&work.topic)
                    && lesson.topics.iter().any(|entry| {
                        entry.id == work.topic && entry.printed_page == work.printed_page
                    })
            }),
        "incomplete Russian Grade 8 upper literary activity on page {page}"
    );
    Ok(topics.len())
}

fn check_russian_grade8_lower_review(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<(usize, usize)> {
    let expected = RussianThematicLesson {
        unit: "综合自测",
        pages: [99, 108],
        exercises: [&[]; 5],
        grammar: &[],
        vocabulary: &[
            (107, &["бо́льше", "бы́стрый", "восьмо́й"]),
            (
                108,
                &[
                    "для",
                    "жена́",
                    "карто́фель",
                    "муж",
                    "нос",
                    "но́чью",
                    "пла́тье",
                    "прямо́й",
                    "тогда́",
                    "тра́нспорт",
                    "пятёрка",
                    "смартфо́н",
                    "увлече́ние",
                ],
            ),
        ],
        elective_words: &["пятёрка", "смартфо́н", "увлече́ние"],
        expressions: &[],
    };
    ensure!(
        review.chapter == "Уро́к 7"
            && review.unit == expected.unit
            && review.printed_pages == expected.pages
            && review.appendix_vocabulary.is_empty()
            && review.phonetics_items.is_empty()
            && review.numerals.is_empty()
            && review.literary_works.is_empty()
            && review.musical_works.is_empty()
            && review.cultural_figures.is_empty()
            && review.films.is_empty()
            && review
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(99..=108),
        "invalid Russian Grade 8 lower review section"
    );
    check_russian_thematic_lesson(review, &expected, ids)?;
    for term in &review.lesson_vocabulary {
        let (forms, related) = match term.word.as_str() {
            "бы́стрый" => ("бы́страя|бы́строе|бы́стрые", Some("бы́стро")),
            "восьмо́й" => ("восьма́я|восьмо́е|восьмы́е", None),
            "жена́" => ("жены́|жёны", None),
            "карто́фель" => ("карто́феля", None),
            "муж" => ("му́жа|мужья́", None),
            "нос" => ("но́са|о но́се|на носу́|носы́", None),
            "пла́тье" => ("пла́тья", None),
            "прямо́й" => ("пряма́я|прямо́е|прямы́е", Some("пря́мо")),
            "тра́нспорт" => ("тра́нспорта", None),
            _ => ("", None),
        };
        ensure!(
            !term.thematic
                && term.related_form.as_deref() == related
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.split_terminator('|')),
            "invalid Russian Grade 8 lower review vocabulary form {}",
            term.word
        );
    }
    let arbat = "ru.pep8b-read-russian-arbat-passage-for-city-street-activity-and-museum";
    ensure!(
        review
            .supporting_references
            .iter()
            .map(|entry| (entry.topic.as_str(), entry.reference.as_str()))
            .eq([(
                arbat,
                "https://www.pushkinmuseum.ru/filialy/memorialnaya-kvartira-a-s-pushkina-na-arbate/"
            )])
            && review
                .topics
                .iter()
                .any(|entry| entry.id == arbat && entry.printed_page == 105),
        "missing Russian Grade 8 lower review museum reference"
    );
    check_russian_grade8_lower_review_groups(review, ids)
}

fn check_russian_grade8_lower_review_groups(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<(usize, usize)> {
    type ActivityPages = (u16, &'static [(u16, usize)]);
    let groups: [(&str, &[ActivityPages]); 5] = [
        (
            "语法与词汇",
            &[(99, &[(99, 13), (100, 12), (101, 5)]), (101, &[(101, 10)])],
        ),
        (
            "听力",
            &[
                (102, &[(102, 9)]),
                (102, &[(102, 2)]),
                (102, &[]),
                (103, &[]),
            ],
        ),
        ("口语", &[(103, &[(104, 3)]), (104, &[(104, 4)])]),
        (
            "阅读",
            &[(104, &[]), (104, &[(105, 5)]), (105, &[(106, 2)])],
        ),
        ("写作", &[(106, &[(106, 4)]), (106, &[]), (107, &[])]),
    ];
    let dialogue_labels: Vec<_> = [(1, 1), (2, 2), (3, 4), (5, 6), (7, 9)]
        .into_iter()
        .enumerate()
        .flat_map(|(dialogue, (first, last))| {
            (first..=last).map(move |number| format!("Диало́г {} · {number})", dialogue + 1))
        })
        .collect();
    ensure!(
        review.review_groups.len() == groups.len(),
        "missing Russian Grade 8 lower review groups"
    );
    let (mut exercises, mut parts) = (0, 0);
    for (group, (title, inventory)) in review.review_groups.iter().zip(groups) {
        let pages: Vec<_> = inventory.iter().map(|(page, _)| *page).collect();
        ensure!(
            group.title == title && russian_exercises_match(&group.exercises, &pages, ids),
            "invalid Russian Grade 8 lower review group {title}"
        );
        for (exercise, (_, pages)) in group.exercises.iter().zip(inventory) {
            let number = exercise.number;
            let slots = match (title, number) {
                ("听力", 3) => Some(4),
                ("听力", 4) | ("阅读", 1) => Some(1),
                ("写作", 2 | 3) => Some(2),
                _ => None,
            };
            ensure!(
                russian_subitems_match(exercise, pages, review) && exercise.response_slots == slots,
                "invalid Russian Grade 8 lower review exercise {title} {number}"
            );
            for (index, part) in exercise.subitems.iter().enumerate() {
                let label =
                    (title == "听力" && number == 1).then(|| dialogue_labels[index].as_str());
                let part_slots = match (title, number, part.number) {
                    ("语法与词汇", 1, 14 | 17 | 18 | 19 | 27) | ("语法与词汇", 2, 2) => {
                        Some(2)
                    }
                    ("语法与词汇", 1, 15) => Some(3),
                    ("语法与词汇", 1, 16 | 26) => Some(4),
                    ("阅读", 3, 2) => Some(1),
                    _ => None,
                };
                let nested: &[(u16, usize)] = match (title, number, part.number) {
                    ("阅读", 3, 1) => &[(106, 3)],
                    _ => &[],
                };
                ensure!(
                    part.printed_label.as_deref() == label
                        && part.response_slots == part_slots
                        && russian_exercise_parts_match(
                            &part.subitems,
                            nested,
                            &exercise.topics,
                            review
                        )
                        && part.subitems.iter().all(|child| {
                            child.printed_label.is_none()
                                && child.response_slots.is_none()
                                && child.subitems.is_empty()
                        }),
                    "invalid Russian Grade 8 lower review part {title} {number}.{}",
                    part.number
                );
                parts += 1 + part.subitems.len();
            }
        }
        exercises += inventory.len();
    }
    Ok((exercises, parts))
}

fn check_russian_grade8_lower_glossary(
    lessons: &[RussianTextbookSection],
    glossary: &RussianTextbookSection,
) -> Result<()> {
    check_russian_appendix_section(glossary, "词汇表", "书后词汇表", [109, 114])?;
    check_russian_glossary(
        lessons,
        glossary,
        &[
            (109, 26),
            (110, 25),
            (111, 31),
            (112, 33),
            (113, 29),
            (114, 16),
        ],
        &[
            ("бы́стрый", "бы́стро"),
            ("ва́жный", "ва́жно"),
            ("далёкий", "далеко́"),
            ("дли́нный", "дли́нно"),
            ("жа́ркий", "жа́рко"),
            ("обы́чный", "обы́чно"),
            ("опа́сный", "опа́сно"),
            ("прохла́дный", "прохла́дно"),
            ("прямо́й", "пря́мо"),
            ("ре́дкий", "ре́дко"),
            ("све́тлый", "светло́"),
            ("сме́лый", "сме́ло"),
            ("стро́гий", "стро́го"),
            ("счастли́вый", "счастли́во"),
            ("тёплый", "тепло́"),
            ("холо́дный", "хо́лодно"),
            ("че́стный", "че́стно"),
        ],
        |word| word,
    )?;
    let thematic = [
        ("гео́лог", 6),
        ("ка́мень", 6),
        ("космона́втика", 1),
        ("ко́смос", 1),
        ("ла́герь", 1),
        ("мечта́", 4),
        ("погиба́ть/поги́бнуть", 6),
        ("режиссёр", 4),
        ("спосо́бность", 4),
        ("уступа́ть/уступи́ть ме́сто", 1),
        ("фотографи́роваться/сфотографи́роваться", 1),
    ];
    ensure!(
        glossary
            .appendix_vocabulary
            .iter()
            .filter(|term| term.thematic)
            .map(|term| (term.word.as_str(), term.lesson, term.printed_page))
            .eq(thematic.map(|(word, lesson)| (word, lesson, 114)))
            && glossary.appendix_vocabulary.iter().all(|term| {
                term.related_form
                    .as_ref()
                    .is_none_or(|form| form.topic == term.topic)
            }),
        "incomplete Russian Grade 8 lower glossary thematic and related-form placements"
    );
    Ok(())
}

fn check_russian_grade8_upper_review(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<(usize, usize)> {
    let expected = RussianThematicLesson {
        unit: "综合自测",
        pages: [90, 101],
        exercises: [&[]; 5],
        grammar: &[],
        vocabulary: &[
            (
                100,
                &[
                    "весна́",
                    "вода́",
                    "до́лжен",
                    "здоро́вье",
                    "иску́сство",
                    "к",
                    "ле́том",
                    "наро́дный",
                    "одна́жды",
                    "о́сенью",
                ],
            ),
            (
                101,
                &["пода́рок", "рабо́та", "рожде́ние", "снег", "тако́й", "хлеб"],
            ),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        review.chapter == "Уро́к 7"
            && review.unit == expected.unit
            && review.printed_pages == expected.pages
            && review.appendix_vocabulary.is_empty()
            && review.phonetics_items.is_empty()
            && review.numerals.is_empty()
            && review.literary_works.is_empty()
            && review
                .topics
                .iter()
                .map(|entry| entry.printed_page)
                .collect::<BTreeSet<_>>()
                .into_iter()
                .eq(90..=101),
        "invalid Russian Grade 8 upper review section"
    );
    check_russian_thematic_lesson(review, &expected, ids)?;
    for term in &review.lesson_vocabulary {
        let forms: &[&str] = match term.word.as_str() {
            "весна́" => &["вёсны"],
            "вода́" => &["во́ду", "во́ды"],
            "до́лжен" => &["должна́", "должны́"],
            "снег" => &["о сне́ге", "в снегу́", "на снегу́", "снега́"],
            _ => &[],
        };
        ensure!(
            term.related_form.is_none()
                && term
                    .inflected_forms
                    .iter()
                    .map(String::as_str)
                    .eq(forms.iter().copied()),
            "invalid Russian Grade 8 upper review term {}",
            term.word
        );
    }

    type ReviewActivities = &'static [(u16, &'static [(u16, usize)])];
    let groups: [(&str, ReviewActivities); 5] = [
        (
            "语法与词汇",
            &[
                (90, &[(90, 14), (91, 17), (92, 4)]),
                (92, &[(92, 3)]),
                (93, &[(93, 5)]),
                (94, &[(94, 6)]),
                (94, &[]),
                (94, &[(94, 6)]),
            ],
        ),
        ("听力", &[(95, &[(95, 3)]), (95, &[])]),
        ("口语", &[(95, &[(95, 3)]), (96, &[]), (96, &[(96, 5)])]),
        (
            "阅读",
            &[
                (97, &[(97, 3)]),
                (97, &[(98, 6)]),
                (98, &[(98, 4)]),
                (99, &[(99, 2)]),
            ],
        ),
        ("写作", &[(99, &[(99, 2), (100, 1)]), (100, &[(100, 5)])]),
    ];
    ensure!(
        review.review_groups.len() == groups.len(),
        "missing Russian Grade 8 upper review groups"
    );
    let (mut exercises, mut parts) = (0, 0);
    for (group, (title, inventory)) in review.review_groups.iter().zip(groups) {
        let pages: Vec<_> = inventory.iter().map(|(page, _)| *page).collect();
        ensure!(
            group.title == title && russian_exercises_match(&group.exercises, &pages, ids),
            "invalid Russian Grade 8 upper review group {title}"
        );
        for (exercise, (_, pages)) in group.exercises.iter().zip(inventory) {
            let number = exercise.number;
            let slots = match (title, number) {
                ("语法与词汇", 5) => Some(11),
                ("听力", 2) => Some(15),
                ("口语", 2) => Some(3),
                _ => None,
            };
            let part_slots: &[usize] = match (title, number) {
                ("语法与词汇", 2) => &[9, 4, 4],
                ("语法与词汇", 3) => &[4, 4, 4, 4, 3],
                ("听力", 1) => &[3, 5, 3],
                _ => &[],
            };
            ensure!(
                russian_subitems_match(exercise, pages, review) && exercise.response_slots == slots,
                "invalid Russian Grade 8 upper review exercise {title} {number}"
            );
            for (index, part) in exercise.subitems.iter().enumerate() {
                let nested: &[(u16, usize)] = match (title, number, part.number) {
                    ("阅读", 4, 1) => &[(99, 4)],
                    _ => &[],
                };
                ensure!(
                    part.printed_label.is_none()
                        && part.response_slots == part_slots.get(index).copied()
                        && russian_exercise_parts_match(
                            &part.subitems,
                            nested,
                            &exercise.topics,
                            review
                        )
                        && part.subitems.iter().all(|child| {
                            child.printed_label.is_none()
                                && child.response_slots.is_none()
                                && child.subitems.is_empty()
                        }),
                    "invalid Russian Grade 8 upper review part {title} {number}.{}",
                    part.number
                );
                parts += 1 + part.subitems.len();
            }
        }
        exercises += inventory.len();
    }
    Ok((exercises, parts))
}

fn check_russian_grade7_lower_review(
    review: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
) -> Result<usize> {
    let main = RussianThematicLesson {
        unit: "综合自测",
        pages: [84, 91],
        exercises: [&[]; 5],
        grammar: &[],
        vocabulary: &[
            (
                90,
                &[
                    "де́вушка",
                    "де́ти",
                    "днём",
                    "дорого́й",
                    "зелёный",
                    "люби́мый",
                    "ма́ленький",
                    "мла́дший",
                    "пе́сня",
                ],
            ),
            (91, &["си́льный", "сла́бый", "ста́рший", "ча́сто", "чи́стый"]),
        ],
        elective_words: &[],
        expressions: &[],
    };
    ensure!(
        review.chapter == "Уро́к 7"
            && review.unit == main.unit
            && review.printed_pages == main.pages
            && review.appendix_vocabulary.is_empty()
            && review.phonetics_items.is_empty()
            && review.numerals.is_empty(),
        "invalid Russian Grade 7 lower volume review"
    );
    check_russian_thematic_lesson(review, &main, ids)?;

    // Each entry records the start page and the original numbered subitems per page.
    type ReviewActivities = &'static [(u16, &'static [(u16, usize)])];
    let groups: [(&str, ReviewActivities); 5] = [
        (
            "语法与词汇",
            &[
                (84, &[(84, 18), (85, 12)]),
                (85, &[(85, 5), (86, 2)]),
                (86, &[(86, 6)]),
            ],
        ),
        ("听力", &[(86, &[(86, 4)]), (87, &[(87, 3)])]),
        ("口语", &[(87, &[]), (88, &[(88, 3)])]),
        ("阅读", &[(88, &[(88, 5)]), (89, &[])]),
        ("写作", &[(89, &[(89, 4)]), (89, &[]), (90, &[(90, 4)])]),
    ];
    ensure!(
        review.review_groups.len() == groups.len(),
        "missing Russian Grade 7 lower review groups"
    );
    let mut total = 0;
    for (group, (title, activities)) in review.review_groups.iter().zip(groups) {
        let pages: Vec<_> = activities.iter().map(|(page, _)| *page).collect();
        ensure!(
            group.title == title && russian_exercises_match(&group.exercises, &pages, ids),
            "invalid Russian Grade 7 lower review group {title}"
        );
        for (exercise, (_, subitem_pages)) in group.exercises.iter().zip(activities) {
            ensure!(
                russian_subitems_match(exercise, subitem_pages, review),
                "invalid Russian Grade 7 lower review part in {title} exercise {}",
                exercise.number
            );
        }
        total += activities.len();
    }
    Ok(total)
}

fn russian_subitems_match(
    exercise: &RussianExercise,
    pages: &[(u16, usize)],
    section: &RussianTextbookSection,
) -> bool {
    russian_exercise_parts_match(&exercise.subitems, pages, &exercise.topics, section)
}

fn russian_exercise_parts_match(
    parts: &[RussianExercisePart],
    pages: &[(u16, usize)],
    topics: &[String],
    section: &RussianTextbookSection,
) -> bool {
    let expected = pages
        .iter()
        .flat_map(|(page, count)| std::iter::repeat_n(*page, *count));
    parts.iter().map(|part| part.printed_page).eq(expected)
        && parts.iter().enumerate().all(|(index, part)| {
            usize::from(part.number) == index + 1
                && topics.contains(&part.topic)
                && section
                    .topics
                    .iter()
                    .any(|entry| entry.id == part.topic && entry.printed_page == part.printed_page)
        })
}

fn check_russian_grade7_lower_numerals(section: &RussianTextbookSection) -> Result<()> {
    const PAGE: u16 = 97;
    let cardinal_values = (1..=20).chain([30, 40, 50, 60, 70, 80, 90, 100, 1000]);
    let ordered = cardinal_values
        .map(|value| ("基数词", value))
        .chain((1..=10).map(|value| ("序数词", value)));
    check_russian_appendix_section(section, "基数词与序数词", "数词表", [PAGE, PAGE])?;
    let entries: BTreeSet<_> = section
        .numerals
        .iter()
        .map(|row| (row.topic.as_str(), row.printed_page))
        .collect();
    ensure!(
        section.appendix_vocabulary.is_empty()
            && section.phonetics_items.is_empty()
            && section
                .numerals
                .iter()
                .map(|row| (row.kind.as_str(), row.value))
                .eq(ordered)
            && section.numerals.iter().all(|row| {
                let form_count = match (row.kind.as_str(), row.value) {
                    ("基数词", 1) => 4,
                    ("基数词", 2) => 2,
                    _ => 1,
                };
                row.printed_page == PAGE
                    && row.forms.len() == form_count
                    && row.forms.iter().all(|form| !form.trim().is_empty())
                    && row.forms.iter().collect::<BTreeSet<_>>().len() == form_count
            })
            && entries.len() == section.numerals.len()
            && entries
                == section
                    .topics
                    .iter()
                    .map(|row| (row.id.as_str(), row.printed_page))
                    .collect(),
        "incomplete Russian Grade 7 lower numerals appendix"
    );
    Ok(())
}

fn check_russian_thematic_lesson(
    lesson: &RussianTextbookSection,
    expected: &RussianThematicLesson,
    ids: &BTreeSet<&str>,
) -> Result<()> {
    for (groups, pages) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.dialogue_exercises,
        &lesson.reading_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(expected.exercises)
    {
        ensure!(
            russian_exercises_match(groups, pages, ids),
            "invalid Russian thematic lesson exercise groups in {}",
            lesson.chapter
        );
    }
    let located = |id: &str, page| {
        lesson
            .topics
            .iter()
            .any(|entry| entry.id == id && entry.printed_page == page)
    };
    ensure!(
        lesson
            .grammar_items
            .iter()
            .map(|item| (item.heading.as_str(), item.printed_page))
            .eq(expected.grammar.iter().copied())
            && lesson
                .grammar_items
                .iter()
                .all(|item| located(&item.topic, item.printed_page)),
        "incomplete Russian thematic lesson grammar in {}",
        lesson.chapter
    );
    let vocabulary = expected
        .vocabulary
        .iter()
        .flat_map(|(page, words)| words.iter().map(move |word| (*word, *page)));
    ensure!(
        lesson
            .lesson_vocabulary
            .iter()
            .map(|term| (term.word.as_str(), term.printed_page))
            .eq(vocabulary)
            && lesson.lesson_vocabulary.iter().all(|term| {
                term.elective == expected.elective_words.contains(&term.word.as_str())
                    && located(&term.topic, term.printed_page)
            })
            && lesson
                .everyday_expressions
                .iter()
                .map(|item| (item.expression.as_str(), item.printed_page))
                .eq(expected.expressions.iter().copied())
            && lesson
                .everyday_expressions
                .iter()
                .all(|item| located(&item.topic, item.printed_page)),
        "incomplete Russian thematic lesson vocabulary or expressions in {}",
        lesson.chapter
    );
    Ok(())
}

fn check_russian_textbook_placements<'a>(
    graph: &'a Catalog,
    book: &RussianTextbook,
    source: &str,
    mut placements: RussianPlacements<'a>,
) -> Result<()> {
    for topic in graph.topics.values() {
        let mut registered = false;
        for placement in topic
            .editions
            .iter()
            .filter(|e| e.name == book.edition && e.volume == book.volume)
        {
            ensure!(
                placement
                    .chapter
                    .as_deref()
                    .zip(placement.reference.as_deref())
                    .is_some_and(|(chapter, page)| placements.remove(&(
                        topic.id.as_str(),
                        chapter,
                        page
                    ))),
                "unregistered or duplicate Russian textbook placement for {} in {}",
                topic.id,
                book.volume
            );
            registered = true;
        }
        ensure!(
            registered || topic.source != source,
            "no Russian textbook placement for {} in {}",
            topic.id,
            book.volume
        );
    }
    ensure!(
        placements.is_empty(),
        "missing Russian textbook placements in {}",
        book.volume
    );
    Ok(())
}

fn default_diagnostic_questions(graph: &Catalog, topic: &str) -> Vec<String> {
    graph
        .questions_for(topic)
        .iter()
        .filter(|id| {
            let question = &graph.questions[*id];
            !question.preview && !question.textbook_only
        })
        .cloned()
        .collect()
}

fn check_russian_textbook_topics<'a>(
    graph: &Catalog,
    book: &'a RussianTextbook,
    section: &'a RussianTextbookSection,
    grade: u8,
    placements: &mut RussianPlacements<'a>,
) -> Result<(BTreeSet<&'a str>, usize)> {
    let [first_page, last_page] = section.printed_pages;
    let band = if grade < 10 { "初中" } else { "高中" };
    ensure!(
        !section.activity.trim().is_empty()
            && !section.evidence.trim().is_empty()
            && !section.topics.is_empty(),
        "invalid Russian textbook section {}",
        section.chapter
    );
    let mut ids = BTreeSet::new();
    let mut listening = 0;
    for entry in &section.topics {
        let id = entry.id.as_str();
        let topic = graph
            .topics
            .get(id)
            .with_context(|| format!("unknown Russian textbook topic {id}"))?;
        let page = entry.printed_page;
        let (location, path) = if let Some(path) = book.page_images.get(&page) {
            (format!("印刷第 {page} 页"), path)
        } else if let Some(path) = book.facsimile_pages.get(&page) {
            (format!("印刷第 {page} 页（同版书影）"), path)
        } else {
            (
                format!("印刷第 {page} 页（公开转写）"),
                book.transcribed_pages
                    .get(&page)
                    .context("missing Russian textbook source page")?,
            )
        };
        let qids = default_diagnostic_questions(graph, id);
        let [basic, transfer] = qids.as_slice() else {
            anyhow::bail!("expected basic and transfer questions for Russian textbook topic {id}");
        };
        let (basic, transfer) = (&graph.questions[basic], &graph.questions[transfer]);
        let is_listening =
            topic.unit == "听辨" || id == "ru.hear-stressed-syllable-in-familiar-words";
        ensure!(
            (first_page..=last_page).contains(&page)
                && placements.insert((id, section.chapter.as_str(), path.as_str()))
                && topic.subject == "俄语"
                && (7..=grade).contains(&topic.grade)
                && graph.prerequisites(id).next().is_some()
                && !basic.transfer
                && transfer.transfer
                && basic.audio.is_some() == is_listening
                && transfer.audio.is_some() == is_listening
                && (!is_listening || basic.audio != transfer.audio)
                && topic.editions.iter().any(|placement| {
                    placement.name == book.edition
                        && placement.volume == book.volume
                        && placement.location == location
                        && placement.grade == Some(grade)
                        && placement.grade_range.is_none()
                        && placement.band.as_deref() == Some(band)
                        && placement.chapter.as_deref() == Some(&section.chapter)
                        && placement.unit.as_deref() == Some(&section.unit)
                        && placement.reference.as_deref() == Some(path)
                        && (!book.facsimile_pages.contains_key(&page) || placement.reader.is_none())
                        && placement.diagnostic_questions == qids
                }),
            "invalid Russian textbook evidence for {id} in {}",
            book.volume
        );
        ids.insert(id);
        listening += usize::from(is_listening);
    }
    Ok((ids, listening))
}

fn check_russian_grade7_lesson(
    lesson: &RussianTextbookSection,
    ids: &BTreeSet<&str>,
    exercise_pages: [&[u16]; 3],
    vocabulary: &[&str],
    everyday_expressions: &[&str],
) -> Result<()> {
    let last_page = lesson.printed_pages[1];
    let is_review = lesson.chapter == "Уро́к 7";
    let (unit, review_groups) = if is_review {
        ("综合复习", RUSSIAN_GRADE7_UPPER_REVIEW_GROUPS.as_slice())
    } else {
        ("语音学习", &[][..])
    };
    ensure!(
        lesson.unit == unit
            && ids.len() == lesson.topics.len()
            && lesson.grammar_items.is_empty()
            && lesson.dialogue_exercises.is_empty()
            && lesson.reading_exercises.is_empty()
            && lesson.appendix_vocabulary.is_empty()
            && lesson.phonetics_items.is_empty(),
        "invalid Russian Grade 7 upper volume lesson {}",
        lesson.chapter
    );
    for (groups, expected) in [
        &lesson.before_class,
        &lesson.classroom_exercises,
        &lesson.after_class,
    ]
    .into_iter()
    .zip(exercise_pages)
    {
        ensure!(
            russian_exercises_match(groups, expected, ids),
            "invalid Russian Grade 7 upper volume exercise groups in {}",
            lesson.chapter
        );
    }
    ensure!(
        lesson.review_groups.len() == review_groups.len()
            && lesson
                .review_groups
                .iter()
                .zip(review_groups)
                .all(|(group, (title, pages))| {
                    group.title == *title && russian_exercises_match(&group.exercises, pages, ids)
                }),
        "invalid Russian Grade 7 upper volume review groups in {}",
        lesson.chapter
    );
    ensure!(
        lesson
            .lesson_vocabulary
            .iter()
            .map(|t| t.word.as_str())
            .eq(vocabulary.iter().copied())
            && lesson
                .lesson_vocabulary
                .iter()
                .enumerate()
                .all(|(index, term)| {
                    let page = if is_review && index < 5 {
                        69
                    } else {
                        last_page
                    };
                    term.printed_page == page && !term.elective && ids.contains(term.topic.as_str())
                }),
        "invalid Russian Grade 7 upper volume vocabulary in {}",
        lesson.chapter
    );
    ensure!(
        lesson
            .everyday_expressions
            .iter()
            .map(|item| item.expression.as_str())
            .eq(everyday_expressions.iter().copied())
            && lesson
                .everyday_expressions
                .iter()
                .all(|item| item.printed_page == last_page && ids.contains(item.topic.as_str())),
        "invalid Russian Grade 7 upper volume everyday expressions in {}",
        lesson.chapter
    );
    Ok(())
}

fn check_russian_grade7_appendices(
    lessons: &[RussianTextbookSection],
    glossary: &RussianTextbookSection,
    phonetics: &RussianTextbookSection,
) -> Result<()> {
    check_russian_appendix_section(glossary, "词汇表", "书后词汇表", [71, 74])?;
    check_russian_appendix_section(phonetics, "语音知识", "附录", [75, 75])?;
    check_russian_glossary(
        lessons,
        glossary,
        &[(71, 26), (72, 29), (73, 33), (74, 18)],
        &[],
        |word| word,
    )?;

    let phonetics_entries: BTreeSet<_> = phonetics
        .phonetics_items
        .iter()
        .map(|item| (item.topic.as_str(), item.printed_page))
        .collect();
    ensure!(
        phonetics.appendix_vocabulary.is_empty()
            && phonetics.numerals.is_empty()
            && phonetics
                .phonetics_items
                .iter()
                .map(|item| item.heading.as_str())
                .eq(RUSSIAN_GRADE7_UPPER_PHONETICS)
            && phonetics_entries.len() == RUSSIAN_GRADE7_UPPER_PHONETICS.len()
            && phonetics_entries
                == phonetics
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))
                    .collect(),
        "incomplete Russian Grade 7 phonetics appendix"
    );
    Ok(())
}

fn check_russian_appendix_section(
    section: &RussianTextbookSection,
    chapter: &str,
    unit: &str,
    pages: [u16; 2],
) -> Result<()> {
    ensure!(
        section.chapter == chapter
            && section.unit == unit
            && section.printed_pages == pages
            && section.before_class.is_empty()
            && section.classroom_exercises.is_empty()
            && section.dialogue_exercises.is_empty()
            && section.reading_exercises.is_empty()
            && section.after_class.is_empty()
            && section.grammar_items.is_empty()
            && section.review_groups.is_empty()
            && section.lesson_vocabulary.is_empty()
            && section.everyday_expressions.is_empty(),
        "invalid Russian appendix section {chapter}"
    );
    Ok(())
}

fn check_russian_glossary(
    lessons: &[RussianTextbookSection],
    glossary: &RussianTextbookSection,
    expected_page_counts: &[(u16, usize)],
    related_forms: &[(&str, &str)],
    lesson_headword: impl Fn(&str) -> &str,
) -> Result<()> {
    let mut expected_words = BTreeSet::new();
    for (lesson, section) in (1_u8..).zip(lessons) {
        expected_words.extend(section.lesson_vocabulary.iter().map(|term| {
            (
                term.word.as_str(),
                lesson,
                term.printed_page,
                term.topic.as_str(),
                term.elective,
            )
        }));
    }
    let mut glossary_entries = BTreeSet::new();
    let mut page_counts = BTreeMap::new();
    let mut expected_forms: BTreeMap<_, _> = related_forms.iter().copied().collect();
    for term in &glossary.appendix_vocabulary {
        let id = term.topic.as_str();
        ensure!(
            expected_words.remove(&(
                lesson_headword(&term.word),
                term.lesson,
                term.lesson_printed_page,
                id,
                term.elective,
            )),
            "invalid or duplicate Russian glossary word {}",
            term.word
        );
        glossary_entries.insert((id, term.printed_page));
        let related_form = term.related_form.as_ref();
        ensure!(
            expected_forms.remove(term.word.as_str())
                == related_form.map(|form| form.form.as_str()),
            "invalid related Russian glossary form for {}",
            term.word
        );
        if let Some(form) = related_form {
            glossary_entries.insert((form.topic.as_str(), term.printed_page));
        }
        *page_counts.entry(term.printed_page).or_insert(0) += 1;
    }
    ensure!(
        glossary.phonetics_items.is_empty()
            && glossary.numerals.is_empty()
            && expected_words.is_empty()
            && expected_forms.is_empty()
            && page_counts
                .into_iter()
                .eq(expected_page_counts.iter().copied())
            && glossary_entries
                == glossary
                    .topics
                    .iter()
                    .map(|entry| (entry.id.as_str(), entry.printed_page))
                    .collect(),
        "incomplete Russian glossary cross-reference"
    );
    Ok(())
}

fn russian_exercises_match(
    exercises: &[RussianExercise],
    pages: &[u16],
    topics: &BTreeSet<&str>,
) -> bool {
    exercises
        .iter()
        .map(|exercise| exercise.printed_page)
        .eq(pages.iter().copied())
        && exercises.iter().enumerate().all(|(index, exercise)| {
            usize::from(exercise.number) == index + 1
                && !exercise.topics.is_empty()
                && exercise.topics.iter().collect::<BTreeSet<_>>().len() == exercise.topics.len()
                && exercise
                    .topics
                    .iter()
                    .all(|id| topics.contains(id.as_str()))
        })
}

pub fn check(graph: &Catalog) -> Result<(usize, usize)> {
    check_guide(graph, GUIDANCE, &[("ja", "日语"), ("ru", "俄语")])
}

pub fn check_european(graph: &Catalog) -> Result<(usize, usize)> {
    check_guide(
        graph,
        EUROPEAN_GUIDANCE,
        &[("de", "德语"), ("fr", "法语"), ("es", "西班牙语")],
    )
}

fn course_levels(code: &str, stage: &str) -> &'static [&'static str] {
    match (code, stage) {
        ("de", "junior") => &["C1", "C2", "C3", "C4", "C5"],
        ("de", "senior") => &["G1", "G2", "G3", "G4", "G5"],
        ("fr", "junior") => &["法语起步", "法语Ⅰ", "法语Ⅱ"],
        ("fr", "senior") => &["法语Ⅲ", "法语Ⅳ", "法语Ⅴ"],
        ("es", "primary") => &["预备级"],
        ("es", "junior") => &["1级", "2级", "3级"],
        ("es", "senior") => &["4级", "5级", "6级"],
        _ => &[],
    }
}

fn source_coordinates(code: &str, stage: &str) -> (String, u16, u16) {
    match (code, stage) {
        ("ja", "junior") => ("ja-junior".into(), 7, 140),
        ("ja", _) => ("ja-senior".into(), 8, 106),
        ("ru", "junior") => ("ru-junior".into(), 7, 104),
        ("ru", _) => ("ru-senior".into(), 8, 118),
        ("de", _) => ("de-2020".into(), 8, 155),
        ("fr", _) => ("fr-2020".into(), 8, 114),
        ("es", _) => ("es-2020".into(), 9, 155),
        _ => unreachable!("language list is fixed by the embedded guides"),
    }
}

fn placement_matches(
    topic: &Topic,
    stage: &Stage,
    course_level: Option<&str>,
    reference: &str,
    questions: &[String],
) -> bool {
    let Some((canonical, additional)) = topic.editions.split_first() else {
        return false;
    };
    if canonical.name != stage.label
        || canonical.reference.as_deref() != Some(reference)
        || canonical.diagnostic_questions != questions
    {
        return false;
    }
    let Some(level) = course_level else {
        if topic.subject == "俄语" {
            return additional.iter().all(|e| {
                let standard_entry = e.name == stage.label
                    && crate::standards::is_russian_compulsory_volume(&e.volume)
                    && e.grade == Some(topic.grade)
                    && topic.band == "初中";
                standard_entry
                    || e.name == RUSSIAN_PEP_EDITION
                        && matches!(
                            (e.volume.as_str(), topic.grade, e.grade),
                            (
                                RUSSIAN_GRADE7_UPPER_VOLUME | RUSSIAN_GRADE7_LOWER_VOLUME,
                                7,
                                Some(7)
                            ) | (
                                RUSSIAN_GRADE8_UPPER_VOLUME | RUSSIAN_GRADE8_LOWER_VOLUME,
                                7 | 8,
                                Some(8)
                            ) | (RUSSIAN_GRADE9_UPPER_VOLUME, 7..=9, Some(9))
                        )
            });
        }
        return additional.iter().all(|placement| {
            topic.subject == "日语"
                && matches!(
                    (
                        placement.name.as_str(),
                        placement.volume.as_str(),
                        topic.grade,
                        placement.grade
                    ),
                    (JAPANESE_PEP_EDITION, JAPANESE_GRADE7_VOLUME, 7, Some(7))
                        | (JAPANESE_PEP_EDITION, JAPANESE_GRADE8_VOLUME, 7 | 8, Some(8))
                        | (JAPANESE_PEP_EDITION, JAPANESE_GRADE9_VOLUME, 7..=9, Some(9))
                        | (
                            JAPANESE_SENIOR_PEP_EDITION,
                            JAPANESE_SENIOR_REQUIRED1_VOLUME,
                            7..=9,
                            Some(10)
                        )
                )
        });
    };
    let primary = topic.band == "小学";
    if canonical.band.as_deref() != Some(&topic.band)
        || canonical.volume != level
        || canonical.grade != (!primary).then_some(topic.grade)
        || canonical.grade_range != primary.then_some([5, 6])
    {
        return false;
    }
    if topic.band != "初中" {
        return additional.is_empty();
    }
    let [bridge] = additional else {
        return false;
    };
    bridge.band.as_deref() == Some("高中")
        && bridge.grade.is_none()
        && bridge.grade_range == Some([10, 12])
        && bridge.volume == canonical.volume
        && bridge.chapter == canonical.chapter
        && bridge.unit == canonical.unit
        && bridge.name == canonical.name
        && bridge.location == canonical.location
        && bridge.reference == canonical.reference
        && bridge.diagnostic_questions == questions
}

fn check_guide(graph: &Catalog, input: &str, languages: &[(&str, &str)]) -> Result<(usize, usize)> {
    let mut guide: BTreeMap<String, Language> = serde_json::from_str(input)?;
    let with_predecessor: BTreeSet<_> = graph
        .links
        .iter()
        .map(|link| link.unlocks.as_str())
        .collect();
    let mut entries = BTreeSet::new();
    let mut sources = BTreeSet::new();
    let mut listening = 0;
    for &(code, subject) in languages {
        let mut language = guide.remove(code).context("missing language guide")?;
        ensure!(language.subject == subject, "invalid subject for {code}");
        let stages: &[_] = if code == "es" {
            &[PRIMARY, JUNIOR, SENIOR]
        } else {
            &[JUNIOR, SENIOR]
        };
        for &(level, band, grades) in stages {
            let stage = language
                .stages
                .remove(level)
                .context("missing language stage")?;
            let (source_id, offset, limit) = source_coordinates(code, level);
            sources.insert(source_id.clone());
            let source = graph
                .sources
                .get(&source_id)
                .context("missing language source")?;
            ensure!(
                stage.band == band
                    && stage.pdf_offset == offset
                    && stage.reference == source.url
                    && stage
                        .grades
                        .iter()
                        .map(|chunk| chunk.grade)
                        .eq(grades.iter().copied()),
                "wrong stage or grade sequence for {source_id}"
            );
            let expected_levels: BTreeSet<_> = course_levels(code, level).iter().copied().collect();
            let actual_levels: BTreeSet<_> = stage
                .grades
                .iter()
                .flat_map(|grade| {
                    grade
                        .entries
                        .iter()
                        .filter_map(|entry| entry.course_level.as_deref())
                })
                .collect();
            ensure!(
                actual_levels == expected_levels,
                "wrong course levels for {code} {level}"
            );
            for grade in &stage.grades {
                ensure!(!grade.entries.is_empty(), "empty grade in {source_id}");
                for entry in &grade.entries {
                    let id = &entry.topic;
                    let topic = graph.topics.get(id).context("unknown language topic")?;
                    let [start, end] = entry.printed_pages;
                    let reference = format!(
                        "{}#page={}",
                        source.url,
                        u32::from(start) + u32::from(offset)
                    );
                    let course = entry.course_level.as_deref();
                    ensure!(
                        topic.subject == subject
                            && topic.grade == grade.grade
                            && topic.source == source_id
                            && topic.band == band
                            && topic.unit == entry.category
                            && topic.section.starts_with(&entry.source_section)
                            && !entry.source_section.trim().is_empty()
                            && (1..=limit).contains(&start)
                            && (start..=limit).contains(&end)
                            && (expected_levels.is_empty() == course.is_none())
                            && with_predecessor.contains(id.as_str())
                            && !entry.activity.trim().is_empty()
                            && !entry.evidence.trim().is_empty(),
                        "invalid curriculum, classroom, or graph evidence for {id}"
                    );
                    let question_ids = default_diagnostic_questions(graph, id);
                    let [basic, transfer] = question_ids.as_slice() else {
                        anyhow::bail!("expected two questions for {id}");
                    };
                    ensure!(
                        placement_matches(topic, &stage, course, &reference, &question_ids)
                            && !graph.questions[basic].transfer
                            && graph.questions[transfer].transfer,
                        "invalid diagnostic pair for {id}"
                    );
                    let audio_questions: BTreeSet<_> = question_ids
                        .iter()
                        .filter(|q| graph.questions[*q].audio.is_some())
                        .collect();
                    ensure!(
                        audio_questions == entry.listening_scripts.keys().collect()
                            && entry
                                .listening_scripts
                                .values()
                                .all(|text| !text.trim().is_empty()),
                        "listening clip and script mismatch for {id}"
                    );
                    listening += audio_questions.len();
                    ensure!(entries.insert(id.clone()), "duplicate classroom task");
                }
            }
        }
        ensure!(language.stages.is_empty(), "unexpected stage for {subject}");
    }
    ensure!(
        guide.is_empty()
            && graph
                .topics
                .values()
                .filter(|t| sources.contains(&t.source))
                .all(|t| entries.contains(&t.id)),
        "unexpected language or topic missing from classroom guide"
    );
    Ok((entries.len(), listening))
}
