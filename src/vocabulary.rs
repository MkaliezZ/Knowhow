use crate::catalog::{
    AnswerKey, Catalog, Edition, PEP_FIVE_LOWER_PDF, PEP_FIVE_UPPER_ASSET, PEP_FOUR_LOWER_ASSET,
    PEP_FOUR_UPPER_ASSET, PEP_THREE_LOWER_ASSET, PEP_THREE_UPPER_ASSET, Topic,
    pep_three_lower_page_url,
};
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::ops::RangeInclusive;
use unicode_normalization::UnicodeNormalization;

pub(crate) const SENIOR_EDITION: &str = "普通高中英语课程标准（2017年版2025年修订）";
pub(crate) const SENIOR_REVIEW_VOCABULARY: &str = "附录2 · 义教词汇复习";
pub(crate) const SENIOR_REQUIRED_VOCABULARY: &str = "附录2 · 必修词汇";
pub(crate) const SENIOR_SELECTIVE_VOCABULARY: &str = "附录2 · 选择性必修词汇";
pub(crate) const SENIOR_COUNTRY_NAMES: &str = "附录2 · 国家名称参考";
pub(crate) const COMPULSORY_EDITION: &str = "义务教育英语课程标准（2025年修订）";
const PEP_PRIMARY_EDITION: &str = "人教版 PEP（三年级起点·新教材）";
const PEP_GRADE_6_UPPER_ASSET: &str = "9e2878bf-964d-47fb-85ba-937cf61159a5.t/zh-CN/1787124863155";
pub(crate) const PEP_GRADE_6_LOWER_2013_EDITION: &str = "人教版 PEP（三年级起点·2013年审定教材）";
pub(crate) const PEP_GRADE_6_LOWER_2013_ASSET: &str =
    "1417c7bc-52d9-4c4d-92fd-796a92a6d275.t/zh-CN/1772437794166";
pub(crate) const YILIN_GRADE_9_LOWER_2013_EDITION: &str = "译林版初中英语（2013年审定教材）";
pub(crate) const YILIN_GRADE_9_LOWER_2013_ASSET: &str =
    "92286669-0bc5-423e-844c-06c4eddffd2e.t/zh-CN/1772437837619";
pub(crate) const YILIN_GRADE_9_UPPER_EDITION: &str = "译林版初中英语（新教材）";
pub(crate) const YILIN_GRADE_9_UPPER_ASSET: &str =
    "01b3ebf7-5e9a-471e-a5fe-beb76deb5207.t/zh-CN/1787281767504";
pub(crate) const FLTRP_PRIMARY_EDITION: &str = "外研版小学英语（三年级起点·新教材）";
pub(crate) const FLTRP_GRADE_3_UPPER_ASSET: &str =
    "edb32f67-1cf7-94d6-0626-e14dc08b377a.t/zh-CN/1786428202337";
pub(crate) const FLTRP_GRADE_3_LOWER_ASSET: &str =
    "cf006d93-fbec-0d59-f36e-2253fd4bb09c.t/zh-CN/1772168805631";
pub(crate) const FLTRP_GRADE_4_UPPER_ASSET: &str =
    "6cead28f-ad08-dcec-eda1-6cbc71f157b9.t/zh-CN/1786428337096";
pub(crate) const FLTRP_GRADE_4_LOWER_ASSET: &str =
    "e7cf1b69-fa7b-19c5-6201-623f10c364b8.t/zh-CN/1772113323840";
pub(crate) const FLTRP_GRADE_6_UPPER_ASSET: &str =
    "a415cb61-eb1d-170b-b7d0-e810717bf6f8.t/zh-CN/1786428079769";
pub(crate) const FLTRP_GRADE_5_UPPER_ASSET: &str =
    "77c1748b-51a5-ba5d-8868-a2c7055678b5.t/zh-CN/1786428355527";
pub(crate) const FLTRP_GRADE_5_LOWER_ASSET: &str =
    "2e4a649a-af6f-0905-9693-5c5c93548622.t/zh-CN/1772113323850";
pub(crate) const PEP_GRADE_9_EDITION: &str = "人教版初中英语（新教材）";
pub(crate) const PEP_GRADE_8_UPPER_ASSET: &str =
    "5700edda-c4c1-11ea-29c4-8fe2c1ca7beb.t/zh-CN/1787125771023";
pub(crate) const PEP_GRADE_8_LOWER_ASSET: &str =
    "467816b8-e76c-43fc-afc7-91638f97dba8.t/zh-CN/1772437836988";
pub(crate) const PEP_GRADE_9_UPPER_ASSET: &str =
    "7055a895-2dbd-8b3d-4988-6c357fe5dae1.t/zh-CN/1787125865626";
pub(crate) const LUJIAO_FIVE_FOUR_EDITION: &str = "鲁教人教版初中英语（五四学制·新教材）";
pub(crate) const LUJIAO_GRADE_8_UPPER_ASSET: &str =
    "68bbb81e-75e7-4fb4-a266-07607fc9a6a6.t/zh-CN/1786586891241";
pub(crate) const LUJIAO_GRADE_9_ASSET: &str =
    "830ebaf5-86d4-417d-b4f0-c17e757d733d.t/zh-CN/1786586781531";
pub(crate) const JIJIAO_GRADE_3_UPPER_ASSET: &str =
    "eb854fe4-52bf-b3ec-c12b-7825b6c61255.t/zh-CN/1756475801476";
pub(crate) const JIJIAO_GRADE_3_LOWER_ASSET: &str =
    "c93b9413-0ed5-45b1-93cd-1a1ee15b9825.t/zh-CN/1772244841506";
pub(crate) const JIJIAO_GRADE_4_UPPER_ASSET: &str =
    "6ecc6577-4e91-71c2-280d-08816ce911fd.t/zh-CN/1786458987460";
pub(crate) const JIJIAO_GRADE_4_LOWER_ASSET: &str =
    "ae984a15-7120-4277-8764-5cb94ef9c854.t/zh-CN/1772437785429";
pub(crate) const JIJIAO_GRADE_5_UPPER_ASSET: &str =
    "6851aa62-4e83-4008-a8ea-c9d2c61bef9f.t/zh-CN/1786457791635";
pub(crate) const JIJIAO_GRADE_6_UPPER_ASSET: &str =
    "eb52c514-7835-407a-93b4-78bc2b0300e3.t/zh-CN/1786457893268";
pub(crate) const JIJIAO_PRIMARY_EDITION: &str = "冀教版小学英语（2024年审定）";
pub(crate) const JIJIAO_JUNIOR_EDITION: &str = "冀教版初中英语（2024年审定）";
pub(crate) const JIJIAO_GRADE_7_UPPER_ASSET: &str =
    "9a302b3a-92a7-2713-ecb0-78438c05bf28.t/zh-CN/1737118199986";
pub(crate) const JIJIAO_GRADE_7_LOWER_ASSET: &str =
    "f8344d21-4e85-4a71-5f02-b4ecae943972.t/zh-CN/1772117954150";
pub(crate) const JIJIAO_GRADE_8_UPPER_ASSET: &str =
    "448cb9d0-38c8-c2a5-e7f9-13015370b307.t/zh-CN/1787711149239";
pub(crate) const SHANGHAI_GRADE_9_LOWER_2013_ASSET: &str =
    "8a9962e7-f8e6-4f5f-8e2a-df9bf874bf0c.t/zh-CN/1737863705037";
pub(crate) const JIJIAO_GRADE_9_UPPER_ASSET: &str =
    "1b40f564-90cc-47d8-d7fd-9ce4362cc82d.t/zh-CN/1786458575961";
pub(crate) const JIJIAO_GRADE_8_LOWER_ASSET: &str =
    "bfb70cd2-c00a-4bad-a7c9-79683b7f7404.t/zh-CN/1772437830998";
const PEP_GRADE_9_LOWER: &str = "九年级下册";
const PEP_GRADE_9_LOWER_READER: &str = "https://www.sohu.com/a/1090222739_122740674";
const FLTRP_JUNIOR_EDITION: &str = "外研版初中英语（新教材）";
const FLTRP_FIVE_FOUR_EDITION: &str = "外研版初中英语（五四学制·新教材）";
const FLTRP_LEXICON: &str = "附录词汇";
const FLTRP_PROPER_NOUNS: &str = "附录专名";
const FLTRP_ALPHABETICAL: &str = "附录 A–Z";
const FLTRP_IRREGULAR_VERBS: &str = "附录不规则动词";
const FLTRP_LOWER_GRADE_7_PREVIOUS: &str = "不规则动词 · 第154页参照";
const SHANGHAI_FIVE_FOUR_EDITION: &str = "沪教版初中英语（五四学制·新教材）";
const SHANGHAI_GRADE_6_UPPER_ASSET: &str =
    "060066ae-cd3b-d133-02c2-e34685671790.t/zh-CN/1787711148392";
const SHANGHAI_GRADE_6_LOWER_ASSET: &str =
    "ec3945f9-9e54-f3f1-471c-45d9675fa73b.t/zh-CN/1771057435928";
const SHANGHAI_GRADE_7_UPPER_ASSET: &str =
    "9dafb61c-5293-2faf-f0a1-59e20b43eaed.t/zh-CN/1787711148323";
const SHANGHAI_GRADE_7_LOWER_ASSET: &str =
    "5f72a1e5-6754-7c81-9759-b7f310b16263.t/zh-CN/1771057435958";
const SHANGHAI_GRADE_8_UPPER_ASSET: &str =
    "dbfcba4a-fe4e-1693-0c18-cabaccfe81cb.t/zh-CN/1787711148393";
const SHANGHAI_GRADE_8_LOWER_ASSET: &str =
    "a5e66ba2-d435-9e52-1dc4-0034467293d2.t/zh-CN/1771057435975";
const SHANGHAI_GRADE_9_UPPER_ASSET: &str =
    "1dcc5207-c993-09a4-09a8-079686747f38.t/zh-CN/1786675956828";
const SHANGHAI_GRADE_7_LOWER_VERB_INDEX: &str =
    include_str!("../content/textbooks/english-junior-shanghai-54-grade7-lower-verbs.json");
const SHANGHAI_IRREGULAR_VERB_PAGES: &str =
    include_str!("../content/textbooks/english-junior-shanghai-54-irregular-verb-pages.json");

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
struct ShanghaiReferenceAppendix {
    pages: BTreeMap<u16, String>,
    proper_nouns: BTreeMap<String, PrintedName>,
    glossary: BTreeMap<String, u16>,
    numbers: BTreeMap<String, u16>,
    #[serde(default)]
    calendar: BTreeMap<String, u16>,
}

struct ShanghaiReferenceBook {
    volume: &'static str,
    grade: u8,
    asset: &'static str,
    page_offset: u16,
    inventory: &'static str,
    first_page: u16,
    glossary_page: u16,
    calendar_page: Option<u16>,
    entries_by_page: &'static [usize],
    proper_nouns: usize,
    last_proper_body_page: u16,
    last_glossary_body_page: u16,
}

const SHANGHAI_GRADE_6_UPPER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "六年级上册",
    grade: 6,
    asset: SHANGHAI_GRADE_6_UPPER_ASSET,
    page_offset: 9,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade6-upper-reference.json"
    ),
    first_page: 146,
    glossary_page: 147,
    calendar_page: Some(149),
    entries_by_page: &[47, 52, 6, 19],
    proper_nouns: 47,
    last_proper_body_page: 104,
    last_glossary_body_page: 146,
};

const SHANGHAI_GRADE_6_LOWER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "六年级下册",
    grade: 6,
    asset: SHANGHAI_GRADE_6_LOWER_ASSET,
    page_offset: 7,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade6-lower-reference.json"
    ),
    first_page: 130,
    glossary_page: 131,
    calendar_page: Some(134),
    entries_by_page: &[60, 16, 8, 13, 19],
    proper_nouns: 60,
    last_proper_body_page: 84,
    last_glossary_body_page: 117,
};

const SHANGHAI_GRADE_7_UPPER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "七年级上册",
    grade: 7,
    asset: SHANGHAI_GRADE_7_UPPER_ASSET,
    page_offset: 9,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade7-upper-reference.json"
    ),
    first_page: 151,
    glossary_page: 152,
    calendar_page: Some(156),
    entries_by_page: &[44, 26, 5, 6, 4, 19],
    proper_nouns: 44,
    last_proper_body_page: 114,
    last_glossary_body_page: 139,
};

const SHANGHAI_GRADE_7_LOWER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "七年级下册",
    grade: 7,
    asset: SHANGHAI_GRADE_7_LOWER_ASSET,
    page_offset: 7,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade7-lower-reference.json"
    ),
    first_page: 140,
    glossary_page: 140,
    calendar_page: None,
    entries_by_page: &[28, 5, 6, 6],
    proper_nouns: 18,
    last_proper_body_page: 88,
    last_glossary_body_page: 92,
};

const SHANGHAI_GRADE_8_UPPER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "八年级上册",
    grade: 8,
    asset: SHANGHAI_GRADE_8_UPPER_ASSET,
    page_offset: 7,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade8-upper-reference.json"
    ),
    first_page: 146,
    glossary_page: 146,
    calendar_page: None,
    entries_by_page: &[26, 5, 6, 3, 2],
    proper_nouns: 13,
    last_proper_body_page: 97,
    last_glossary_body_page: 97,
};

const SHANGHAI_GRADE_8_LOWER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "八年级下册",
    grade: 8,
    asset: SHANGHAI_GRADE_8_LOWER_ASSET,
    page_offset: 7,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade8-lower-reference.json"
    ),
    first_page: 138,
    glossary_page: 138,
    calendar_page: None,
    entries_by_page: &[35, 5, 6, 3, 2],
    proper_nouns: 17,
    last_proper_body_page: 97,
    last_glossary_body_page: 128,
};

const SHANGHAI_GRADE_9_UPPER_REFERENCE: ShanghaiReferenceBook = ShanghaiReferenceBook {
    volume: "九年级上册",
    grade: 9,
    asset: SHANGHAI_GRADE_9_UPPER_ASSET,
    page_offset: 7,
    inventory: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade9-upper-reference.json"
    ),
    first_page: 142,
    glossary_page: 142,
    calendar_page: None,
    entries_by_page: &[42, 5, 6, 3, 2],
    proper_nouns: 35,
    last_proper_body_page: 97,
    last_glossary_body_page: 116,
};

#[derive(Deserialize)]
struct PrintedName {
    body_page: u16,
    term: Option<String>,
}

#[derive(Deserialize)]
struct SeniorInventory {
    pdf: String,
    review: BTreeMap<String, u16>,
    review_printed_forms: BTreeMap<String, String>,
    required: BTreeMap<String, u16>,
    selective_required: BTreeMap<String, u16>,
    country_names: BTreeMap<String, CountryName>,
}

#[derive(Deserialize)]
struct CountryName {
    printed_page: u16,
    country: Vec<String>,
    person: Vec<String>,
    adjective: String,
}

#[derive(Deserialize)]
struct FltrpInventory {
    pages: BTreeMap<u16, String>,
    words: BTreeMap<String, FltrpWord>,
}

#[derive(Deserialize)]
struct FltrpWord {
    page: u16,
    alphabetical_page: Option<u16>,
}

#[derive(Deserialize)]
struct FltrpLowerInventory {
    pages: BTreeMap<u16, String>,
    words: BTreeMap<String, IndexedLexiconWord>,
    verbs: BTreeMap<String, FltrpLowerVerb>,
}

#[derive(Deserialize)]
struct IndexedLexiconInventory {
    pages: BTreeMap<u16, String>,
    words: BTreeMap<String, IndexedLexiconWord>,
}

#[derive(Deserialize)]
struct IndexedLexiconWord {
    pages: Vec<u16>,
    alphabetical_page: Option<u16>,
    #[serde(default)]
    alphabetical_text_pages: Vec<u16>,
    #[serde(default)]
    additional_units: BTreeMap<u8, u16>,
    term: Option<String>,
}

#[derive(Deserialize)]
struct PepLexiconInventory {
    pages: BTreeMap<u16, String>,
    words: BTreeMap<String, PepWord>,
}

#[derive(Deserialize)]
struct PepWord {
    page: u16,
    unit: u8,
    proper: bool,
    alphabetical_page: Option<u16>,
}

#[derive(Deserialize)]
struct FltrpLowerVerb {
    page: u16,
    past: Vec<String>,
}

#[derive(Deserialize)]
struct PastVerbInventory {
    pages: BTreeMap<u16, String>,
    verbs: BTreeMap<String, FltrpLowerVerb>,
}

#[derive(Deserialize)]
struct FltrpVerbInventory {
    pages: BTreeMap<u16, String>,
    verbs: BTreeMap<String, FltrpVerbForms>,
}

#[derive(Clone, Deserialize)]
struct FltrpVerbForms {
    page: u16,
    base: Vec<String>,
    past: Vec<String>,
    participle: Vec<String>,
}

#[derive(Serialize)]
pub struct FltrpLowerAppendix {
    pub words: AppendixLevel,
    pub verified_verbs: AppendixLevel,
    pub previous_edition_verbs: AppendixLevel,
    pub alphabetical_references: usize,
}

#[derive(Serialize)]
pub struct IndexedLexicon {
    pub words: AppendixLevel,
    pub alphabetical_references: usize,
}

#[derive(Serialize)]
pub struct FltrpIndexedAppendix {
    #[serde(flatten)]
    pub lexicon: IndexedLexicon,
    pub verbs: AppendixLevel,
}

#[derive(Serialize)]
pub struct SeniorAppendix {
    pub review: AppendixLevel,
    pub required: AppendixLevel,
    pub selective_required: AppendixLevel,
    pub country_names: AppendixLevel,
}

#[derive(Serialize)]
pub struct Audit {
    pub entries: usize,
    pub assessed_terms: usize,
    pub paired_terms: usize,
    pub appendix_3: Appendix,
    pub senior_appendix_2: SeniorAppendix,
    pub fltrp_upper_grade_7: AppendixLevel,
    pub fltrp_lower_grade_7: FltrpLowerAppendix,
    pub fltrp_upper_grade_8: AppendixLevel,
    pub fltrp_upper_grade_8_verbs: AppendixLevel,
    pub fltrp_lower_grade_8: FltrpIndexedAppendix,
    pub fltrp_upper_grade_9: FltrpIndexedAppendix,
    pub pep_upper_grade_8_words: IndexedLexicon,
    pub pep_lower_grade_8_words: IndexedLexicon,
    pub pep_lower_grade_9_words: IndexedLexicon,
    pub pep_upper_grade_6_verbs: AppendixLevel,
    pub pep_lower_grade_6_2013_verbs: AppendixLevel,
    pub jijiao_upper_grade_3_words: IndexedLexicon,
    pub jijiao_lower_grade_3_words: IndexedLexicon,
    pub jijiao_upper_grade_4_words: IndexedLexicon,
    pub jijiao_lower_grade_4_words: IndexedLexicon,
    pub jijiao_upper_grade_5_words: IndexedLexicon,
    pub jijiao_upper_grade_6_words: IndexedLexicon,
    pub jijiao_upper_grade_7_words: IndexedLexicon,
    pub jijiao_upper_grade_7_primary_words: AppendixLevel,
    pub jijiao_upper_grade_7_verbs: AppendixLevel,
    pub jijiao_lower_grade_7_words: IndexedLexicon,
    pub jijiao_lower_grade_7_verbs: AppendixLevel,
    pub jijiao_upper_grade_8_words: IndexedLexicon,
    pub jijiao_lower_grade_8_words: IndexedLexicon,
    pub jijiao_upper_grade_8_verbs: AppendixLevel,
    pub jijiao_lower_grade_8_verbs: AppendixLevel,
    pub jijiao_upper_grade_9_words: IndexedLexicon,
    pub jijiao_upper_grade_9_verbs: AppendixLevel,
    pub shanghai_lower_grade_9_2013_verbs: AppendixLevel,
    pub yilin_lower_grade_9_2013_verbs: AppendixLevel,
    pub yilin_upper_grade_9_verbs: AppendixLevel,
    pub pep_upper_grade_3_words: IndexedLexicon,
    pub pep_lower_grade_3_words: IndexedLexicon,
    pub pep_upper_grade_4_words: IndexedLexicon,
    pub pep_lower_grade_4_words: IndexedLexicon,
    pub pep_upper_grade_5_words: IndexedLexicon,
    pub pep_lower_grade_5_words: IndexedLexicon,
    pub pep_upper_grade_6_words: IndexedLexicon,
    pub pep_upper_grade_8_verbs: AppendixLevel,
    pub pep_lower_grade_8_verbs: AppendixLevel,
    pub pep_upper_grade_9_verbs: AppendixLevel,
    pub lujiao_upper_grade_8_verbs: AppendixLevel,
    pub lujiao_grade_9_verbs: AppendixLevel,
    pub pep_lower_grade_9_verbs: AppendixLevel,
    pub fltrp_primary_grade_3_upper_words: IndexedLexicon,
    pub fltrp_primary_grade_3_lower_words: IndexedLexicon,
    pub fltrp_primary_grade_4_upper_words: IndexedLexicon,
    pub fltrp_primary_grade_4_lower_words: IndexedLexicon,
    pub fltrp_primary_grade_6_upper_words: IndexedLexicon,
    pub fltrp_primary_grade_5_upper_words: IndexedLexicon,
    pub fltrp_primary_grade_5_lower_words: IndexedLexicon,
    pub fltrp_54_upper_grade_6: IndexedLexicon,
    pub fltrp_54_lower_grade_6: IndexedLexicon,
    pub fltrp_54_upper_grade_7: IndexedLexicon,
    pub fltrp_54_lower_grade_7: IndexedLexicon,
    pub fltrp_54_upper_grade_8: IndexedLexicon,
    pub fltrp_54_upper_grade_7_verbs: AppendixLevel,
    pub fltrp_54_lower_grade_7_verbs: AppendixLevel,
    pub fltrp_54_upper_grade_8_verbs: AppendixLevel,
    pub fltrp_54_grade_9: IndexedLexicon,
    pub shanghai_54_upper_grade_6_reference: AppendixLevel,
    pub shanghai_54_upper_grade_6_words: IndexedLexicon,
    pub shanghai_54_lower_grade_6_reference: AppendixLevel,
    pub shanghai_54_lower_grade_6_words: IndexedLexicon,
    pub shanghai_54_lower_grade_6_verbs: AppendixLevel,
    pub shanghai_54_upper_grade_7_reference: AppendixLevel,
    pub shanghai_54_lower_grade_7_reference: AppendixLevel,
    pub shanghai_54_upper_grade_7_words: IndexedLexicon,
    pub shanghai_54_lower_grade_7_words: IndexedLexicon,
    pub shanghai_54_lower_grade_7_verbs: AppendixLevel,
    pub shanghai_54_upper_grade_8_reference: AppendixLevel,
    pub shanghai_54_upper_grade_8_words: IndexedLexicon,
    pub shanghai_54_lower_grade_8_reference: AppendixLevel,
    pub shanghai_54_lower_grade_8_words: IndexedLexicon,
    pub shanghai_54_upper_grade_9_reference: AppendixLevel,
    pub shanghai_54_upper_grade_9_words: IndexedLexicon,
    pub shanghai_54_additional_verb_appendices: BTreeMap<&'static str, AppendixLevel>,
    words: usize,
    phrases: usize,
    diagnostic_questions: usize,
    terms: BTreeMap<String, Vec<Evidence>>,
}

impl Audit {
    pub(crate) fn has_assessed_pair(&self, term: &str, questions: &[String; 2]) -> bool {
        self.terms.get(term).is_some_and(|items| {
            questions.iter().all(|question| {
                items
                    .iter()
                    .any(|item| item.assesses_term && item.question == *question)
            })
        })
    }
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
        fltrp_upper_grade_7: audit_fltrp_upper_grade_7(graph, &terms)?,
        fltrp_lower_grade_7: audit_fltrp_lower_grade_7(graph, &terms)?,
        fltrp_upper_grade_8: audit_fltrp_upper_grade_8(graph, &terms)?,
        fltrp_upper_grade_8_verbs: audit_fltrp_indexed_verbs(
            graph,
            &terms,
            &FLTRP_UPPER_GRADE_8,
            FLTRP_UPPER_GRADE_8_VERBS,
        )?,
        fltrp_lower_grade_8: audit_fltrp_indexed_appendix(
            graph,
            &terms,
            &FLTRP_LOWER_GRADE_8,
            FLTRP_LOWER_GRADE_8_VERBS,
        )?,
        fltrp_upper_grade_9: audit_fltrp_indexed_appendix(
            graph,
            &terms,
            &FLTRP_UPPER_GRADE_9,
            FLTRP_UPPER_GRADE_9_VERBS,
        )?,
        pep_upper_grade_8_words: audit_indexed_lexicon(graph, &terms, &PEP_UPPER_GRADE_8_WORDS)?,
        pep_lower_grade_8_words: audit_indexed_lexicon(graph, &terms, &PEP_LOWER_GRADE_8_WORDS)?,
        pep_lower_grade_9_words: audit_pep_lower_grade_9_words(graph, &terms)?,
        pep_upper_grade_6_verbs: audit_past_inventory(
            graph,
            &terms,
            &PEP_UPPER_GRADE_6_PAST_VERBS,
            include_str!("../content/textbooks/english-primary-pep-grade6-upper-verbs.json"),
        )?,
        pep_lower_grade_6_2013_verbs: audit_past_inventory(
            graph,
            &terms,
            &PEP_LOWER_GRADE_6_2013_PAST_VERBS,
            include_str!("../content/textbooks/english-primary-pep-grade6-lower-2013-verbs.json"),
        )?,
        jijiao_upper_grade_3_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_3_UPPER_WORDS,
        )?,
        jijiao_lower_grade_3_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_3_LOWER_WORDS,
        )?,
        jijiao_upper_grade_4_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_4_UPPER_WORDS,
        )?,
        jijiao_lower_grade_4_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_4_LOWER_WORDS,
        )?,
        jijiao_upper_grade_5_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_5_UPPER_WORDS,
        )?,
        jijiao_upper_grade_6_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_6_UPPER_WORDS,
        )?,
        jijiao_upper_grade_7_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_7_UPPER_WORDS,
        )?,
        jijiao_upper_grade_7_primary_words: audit_jijiao_grade7_primary_words(graph, &terms)?,
        jijiao_upper_grade_7_verbs: audit_verb_inventory(
            graph,
            &terms,
            &JIJIAO_UPPER_GRADE_7_VERBS,
            include_str!("../content/textbooks/english-junior-jijiao-grade7-upper-verbs.json"),
        )?,
        jijiao_lower_grade_7_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_7_LOWER_WORDS,
        )?,
        jijiao_lower_grade_7_verbs: audit_verb_inventory(
            graph,
            &terms,
            &JIJIAO_LOWER_GRADE_7_VERBS,
            include_str!("../content/textbooks/english-junior-jijiao-grade7-lower-verbs.json"),
        )?,
        jijiao_upper_grade_8_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_8_UPPER_WORDS,
        )?,
        jijiao_lower_grade_8_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_8_LOWER_WORDS,
        )?,
        jijiao_upper_grade_8_verbs: audit_jijiao_upper_grade_8_verbs(graph, &terms)?,
        jijiao_lower_grade_8_verbs: audit_verb_inventory(
            graph,
            &terms,
            &JIJIAO_LOWER_GRADE_8_VERBS,
            include_str!("../content/textbooks/english-junior-jijiao-grade8-lower-verbs.json"),
        )?,
        jijiao_upper_grade_9_words: audit_indexed_lexicon(
            graph,
            &terms,
            &JIJIAO_GRADE_9_UPPER_WORDS,
        )?,
        jijiao_upper_grade_9_verbs: audit_verb_inventory(
            graph,
            &terms,
            &JIJIAO_UPPER_GRADE_9_VERBS,
            include_str!("../content/textbooks/english-junior-jijiao-grade9-upper-verbs.json"),
        )?,
        shanghai_lower_grade_9_2013_verbs: audit_verb_inventory(
            graph,
            &terms,
            &SHANGHAI_LOWER_GRADE_9_2013_VERBS,
            include_str!(
                "../content/textbooks/english-junior-shanghai-54-grade9-lower-2013-verbs.json"
            ),
        )?,
        yilin_lower_grade_9_2013_verbs: audit_verb_inventory(
            graph,
            &terms,
            &YILIN_LOWER_GRADE_9_2013_VERBS,
            include_str!("../content/textbooks/english-junior-yilin-grade9-lower-2013-verbs.json"),
        )?,
        yilin_upper_grade_9_verbs: audit_verb_inventory(
            graph,
            &terms,
            &YILIN_UPPER_GRADE_9_VERBS,
            include_str!(
                "../content/textbooks/english-junior-yilin-grade9-upper-appendices-verbs.json"
            ),
        )?,
        pep_upper_grade_3_words: audit_indexed_lexicon(graph, &terms, &PEP_UPPER_GRADE_3_WORDS)?,
        pep_lower_grade_3_words: audit_indexed_lexicon(graph, &terms, &PEP_LOWER_GRADE_3_WORDS)?,
        pep_upper_grade_4_words: audit_indexed_lexicon(graph, &terms, &PEP_UPPER_GRADE_4_WORDS)?,
        pep_lower_grade_4_words: audit_indexed_lexicon(graph, &terms, &PEP_LOWER_GRADE_4_WORDS)?,
        pep_upper_grade_5_words: audit_indexed_lexicon(graph, &terms, &PEP_UPPER_GRADE_5_WORDS)?,
        pep_lower_grade_5_words: audit_indexed_lexicon(graph, &terms, &PEP_LOWER_GRADE_5_WORDS)?,
        pep_upper_grade_6_words: audit_indexed_lexicon(graph, &terms, &PEP_UPPER_GRADE_6_WORDS)?,
        pep_upper_grade_8_verbs: audit_past_inventory(
            graph,
            &terms,
            &PEP_UPPER_GRADE_8_PAST_VERBS,
            include_str!("../content/textbooks/english-junior-pep-grade8-upper-verbs.json"),
        )?,
        pep_lower_grade_8_verbs: audit_verb_inventory(
            graph,
            &terms,
            &PEP_LOWER_GRADE_8_VERBS,
            include_str!("../content/textbooks/english-junior-pep-grade8-lower-verbs.json"),
        )?,
        pep_upper_grade_9_verbs: audit_verb_inventory(
            graph,
            &terms,
            &PEP_UPPER_GRADE_9_VERBS,
            include_str!("../content/textbooks/english-junior-pep-grade9-upper-verbs.json"),
        )?,
        lujiao_upper_grade_8_verbs: audit_verb_inventory(
            graph,
            &terms,
            &LUJIAO_UPPER_GRADE_8_VERBS,
            include_str!("../content/textbooks/english-junior-lujiao-54-grade8-upper-verbs.json"),
        )?,
        lujiao_grade_9_verbs: audit_verb_inventory(
            graph,
            &terms,
            &LUJIAO_GRADE_9_VERBS,
            include_str!("../content/textbooks/english-junior-lujiao-54-grade9-verbs.json"),
        )?,
        pep_lower_grade_9_verbs: audit_verb_inventory(
            graph,
            &terms,
            &PEP_LOWER_GRADE_9_VERBS,
            include_str!("../content/textbooks/english-junior-pep-grade9-lower-verbs.json"),
        )?,
        fltrp_primary_grade_3_upper_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_3_UPPER_WORDS,
        )?,
        fltrp_primary_grade_3_lower_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_3_LOWER_WORDS,
        )?,
        fltrp_primary_grade_4_upper_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_4_UPPER_WORDS,
        )?,
        fltrp_primary_grade_4_lower_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_4_LOWER_WORDS,
        )?,
        fltrp_primary_grade_6_upper_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_6_UPPER_WORDS,
        )?,
        fltrp_primary_grade_5_upper_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_5_UPPER_WORDS,
        )?,
        fltrp_primary_grade_5_lower_words: audit_indexed_lexicon(
            graph,
            &terms,
            &FLTRP_PRIMARY_GRADE_5_LOWER_WORDS,
        )?,
        fltrp_54_upper_grade_6: audit_indexed_lexicon(graph, &terms, &FLTRP_54_UPPER_GRADE_6)?,
        fltrp_54_lower_grade_6: audit_indexed_lexicon(graph, &terms, &FLTRP_54_LOWER_GRADE_6)?,
        fltrp_54_upper_grade_7: audit_indexed_lexicon(graph, &terms, &FLTRP_54_UPPER_GRADE_7)?,
        fltrp_54_lower_grade_7: audit_indexed_lexicon(graph, &terms, &FLTRP_54_LOWER_GRADE_7)?,
        fltrp_54_upper_grade_8: audit_indexed_lexicon(graph, &terms, &FLTRP_54_UPPER_GRADE_8)?,
        fltrp_54_upper_grade_7_verbs: audit_fltrp_54_upper_grade_7_verbs(graph, &terms)?,
        fltrp_54_lower_grade_7_verbs: audit_verb_inventory(
            graph,
            &terms,
            &FLTRP_54_LOWER_GRADE_7_VERBS,
            include_str!("../content/textbooks/english-junior-fltrp-54-grade7-lower-verbs.json"),
        )?,
        fltrp_54_upper_grade_8_verbs: audit_verb_inventory(
            graph,
            &terms,
            &FLTRP_54_UPPER_GRADE_8_VERBS,
            include_str!("../content/textbooks/english-junior-fltrp-54-grade8-upper-verbs.json"),
        )?,
        fltrp_54_grade_9: audit_indexed_lexicon(graph, &terms, &FLTRP_54_GRADE_9)?,
        shanghai_54_upper_grade_6_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_6_UPPER_REFERENCE,
        )?,
        shanghai_54_lower_grade_6_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_6_LOWER_REFERENCE,
        )?,
        shanghai_54_upper_grade_7_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_7_UPPER_REFERENCE,
        )?,
        shanghai_54_lower_grade_7_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_7_LOWER_REFERENCE,
        )?,
        shanghai_54_upper_grade_6_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_6_UPPER_WORDS,
        )?,
        shanghai_54_lower_grade_6_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_6_LOWER_WORDS,
        )?,
        shanghai_54_lower_grade_6_verbs: audit_past_inventory(
            graph,
            &terms,
            &SHANGHAI_GRADE_6_LOWER_PAST_VERBS,
            include_str!("../content/textbooks/english-junior-shanghai-54-grade6-lower-verbs.json"),
        )?,
        shanghai_54_upper_grade_7_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_7_UPPER_WORDS,
        )?,
        shanghai_54_lower_grade_7_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_7_LOWER_WORDS,
        )?,
        shanghai_54_lower_grade_7_verbs: audit_verb_inventory(
            graph,
            &terms,
            &SHANGHAI_GRADE_7_LOWER_VERBS,
            SHANGHAI_GRADE_7_LOWER_VERB_INDEX,
        )?,
        shanghai_54_upper_grade_8_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_8_UPPER_REFERENCE,
        )?,
        shanghai_54_upper_grade_8_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_8_UPPER_WORDS,
        )?,
        shanghai_54_lower_grade_8_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_8_LOWER_REFERENCE,
        )?,
        shanghai_54_lower_grade_8_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_8_LOWER_WORDS,
        )?,
        shanghai_54_upper_grade_9_reference: audit_shanghai_reference_appendix(
            graph,
            &terms,
            &SHANGHAI_GRADE_9_UPPER_REFERENCE,
        )?,
        shanghai_54_upper_grade_9_words: audit_indexed_lexicon(
            graph,
            &terms,
            &SHANGHAI_GRADE_9_UPPER_WORDS,
        )?,
        shanghai_54_additional_verb_appendices: audit_shanghai_verb_pages(
            graph,
            &terms,
            SHANGHAI_IRREGULAR_VERB_PAGES,
        )?,
        words,
        phrases: terms.len() - words,
        diagnostic_questions: questions.len(),
        terms,
    })
}

fn audit_shanghai_reference_appendix(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &ShanghaiReferenceBook,
) -> Result<AppendixLevel> {
    let volume = book.volume;
    let first_page = book.first_page;
    let last_page = first_page + book.entries_by_page.len() as u16 - 1;
    let pages = first_page..=last_page;
    let inventory: ShanghaiReferenceAppendix = serde_json::from_str(book.inventory)
        .with_context(|| format!("读取沪教版五四学制{volume}的参考附录原页"))?;
    let mut printed_counts = BTreeMap::from([(first_page, inventory.proper_nouns.len())]);
    *printed_counts.entry(book.glossary_page).or_default() += inventory.glossary.len();
    for &page in inventory
        .numbers
        .values()
        .chain(inventory.calendar.values())
    {
        *printed_counts.entry(page).or_default() += 1;
    }
    let last_number_page = book
        .calendar_page
        .map_or(last_page, |calendar_page| calendar_page - 1);
    ensure!(
        inventory.pages.keys().copied().eq(pages.clone())
            && printed_counts
                .into_iter()
                .eq(pages.clone().zip(book.entries_by_page.iter().copied()))
            && inventory
                .pages
                .iter()
                .all(|(&page, url)| matches_textbook_image(
                    book.asset,
                    page + book.page_offset,
                    url
                ))
            && inventory.proper_nouns.len() == book.proper_nouns
            && inventory
                .proper_nouns
                .values()
                .all(|entry| (2..=book.last_proper_body_page).contains(&entry.body_page))
            && inventory
                .glossary
                .values()
                .all(|p| (2..=book.last_glossary_body_page).contains(p))
            && inventory
                .numbers
                .values()
                .all(|p| (book.glossary_page + 1..=last_number_page).contains(p))
            && inventory
                .calendar
                .values()
                .all(|&page| Some(page) == book.calendar_page),
        "沪教版五四学制{volume}参考附录的原页登记不符"
    );

    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != SHANGHAI_FIVE_FOUR_EDITION || scope.volume != volume {
                continue;
            }
            let unit = scope.unit.as_deref().unwrap_or_default();
            let prefix = match unit {
                "附录专名" => "词项 · ",
                "附录术语" => "术语 · ",
                "附录数词" => "数词 · ",
                "附录日历" => "日历 · ",
                _ => continue,
            };
            let label = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix(prefix))
                .with_context(|| format!("沪教版五四学制{volume}缺少附录条目名称"))?;
            let (page, term) = match unit {
                "附录专名" => {
                    let entry = inventory
                        .proper_nouns
                        .get(label)
                        .context("专名未登记于原页")?;
                    (
                        first_page,
                        Some(entry.term.clone().unwrap_or_else(|| label.to_lowercase())),
                    )
                }
                "附录术语" => {
                    ensure!(
                        inventory.glossary.contains_key(label),
                        "术语未登记于原页 {label}"
                    );
                    (book.glossary_page, Some(label.to_owned()))
                }
                "附录日历" => (
                    *inventory
                        .calendar
                        .get(label)
                        .context("日历词项未登记于原页")?,
                    Some(label.to_owned()),
                ),
                _ => (
                    *inventory.numbers.get(label).context("数词未登记于原页")?,
                    None,
                ),
            };
            ensure!(
                seen.insert((unit, label))
                    && scope.grade == Some(book.grade)
                    && scope.band.as_deref() == Some("初中")
                    && topic.source == "en-comp-2025"
                    && inventory.pages.contains_key(&page)
                    && scope.reference.as_ref() == inventory.pages.get(&page),
                "沪教版五四学制{volume}条目重复或年级、课标、原页不符 {label}"
            );
            if let Some(term) = term {
                audit_scope_pair(graph, terms, &term, topic, scope)?;
            } else {
                let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
                    anyhow::bail!("沪教版五四学制{volume}缺少数词的两类题 {label}");
                };
                ensure!(
                    !graph.questions[basic].transfer && graph.questions[transfer].transfer,
                    "沪教版五四学制{volume}数词的题型不符 {label}"
                );
            }
            *by_printed_page.entry(page).or_default() += 1;
        }
    }
    ensure!(
        by_printed_page
            .iter()
            .map(|(&p, &n)| (p, n))
            .eq(pages.zip(book.entries_by_page.iter().copied())),
        "沪教版五四学制{volume}参考附录的逐页诊断数量不符"
    );
    Ok(AppendixLevel {
        expected: book.entries_by_page.iter().sum(),
        with_pair: seen.len(),
        by_printed_page,
    })
}

fn audit_fltrp_upper_grade_7(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<AppendixLevel> {
    let inventory: FltrpInventory = serde_json::from_str(include_str!(
        "../content/textbooks/english-junior-fltrp-grade7-upper-vocabulary.json"
    ))
    .context("读取外研版七年级上册附录词汇原页索引")?;
    ensure!(
        inventory.words.len() == 331 && inventory.pages.keys().copied().eq(153..=168),
        "外研版七上须登记 331 个词项与第 153–168 页"
    );
    ensure!(
        inventory.words.values().all(|row| match row.page {
            153..=159 => row
                .alphabetical_page
                .is_some_and(|page| (161..=168).contains(&page)),
            160 => row.alphabetical_page.is_none(),
            _ => false,
        }) && inventory
            .words
            .values()
            .filter(|row| row.page == 160)
            .count()
            == 33,
        "外研版七上第 160 页须有 33 个专名或文化条目，单元词汇须有 A–Z 原页"
    );
    for (&page, reference) in &inventory.pages {
        let suffix = format!("/transcode/image/{}.jpg?original=1", page + 5);
        ensure!(
            reference.starts_with("https://r")
                && reference.contains(
                    "-ndr.ykt.cbern.com.cn/edu_product/esp/assets/adb3ff3e-323b-5895-30b3-b4aab73ebffd.t/zh-CN/1786433713142"
                )
                && reference.ends_with(&suffix),
            "外研版七上第 {page} 页的教材原图定位无效"
        );
    }
    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != FLTRP_JUNIOR_EDITION
                || scope.volume != "七年级上册"
                || scope.unit.as_deref() != Some(FLTRP_LEXICON)
            {
                continue;
            }
            let term = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix("词项 · "))
                .context("外研版七上附录缺少词项名称")?;
            let row = inventory
                .words
                .get(term)
                .with_context(|| format!("外研版七上附录原页未登记 {term}"))?;
            ensure!(seen.insert(term), "外研版七上附录词项重复 {term}");
            ensure!(
                scope.grade == Some(7)
                    && topic.source == "en-comp-2025"
                    && scope.reference.as_ref() == inventory.pages.get(&row.page),
                "外研版七上附录词项的年级、课标或原页不符 {term}"
            );
            audit_scope_pair(graph, terms, &term.to_lowercase(), topic, scope)?;
            *by_printed_page.entry(row.page).or_default() += 1;
        }
    }
    for term in inventory.words.keys() {
        ensure!(
            seen.contains(term.as_str()),
            "外研版七上附录词项缺少可按词作答的基础与迁移题 {term}"
        );
    }
    Ok(AppendixLevel {
        expected: inventory.words.len(),
        with_pair: seen.len(),
        by_printed_page,
    })
}

fn audit_fltrp_lower_grade_7(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<FltrpLowerAppendix> {
    let inventory: FltrpLowerInventory = serde_json::from_str(include_str!(
        "../content/textbooks/english-junior-fltrp-grade7-lower-vocabulary.json"
    ))
    .context("读取外研版七年级下册附录词汇与不规则动词原页索引")?;
    ensure!(
        inventory.words.len() == 339
            && inventory.verbs.len() == 106
            && inventory
                .pages
                .keys()
                .copied()
                .eq((132..=148).chain(152..=156)),
        "外研版七下须登记 339 个词项、106 个动词和已核原页"
    );
    for (&page, reference) in &inventory.pages {
        let suffix = format!("/transcode/image/{}.jpg?original=1", page + 5);
        let official =
            ["r1", "r2", "r3"].iter().any(|host| reference.starts_with(&format!(
                "https://{host}-ndr.ykt.cbern.com.cn/edu_product/esp/assets/80a9d47b-a6c9-36c5-cd53-ba5ac343f971.t/zh-CN/1772168805268/"
            ))) && reference.ends_with(&suffix);
        let matches = match page {
            148 => {
                reference
                    == "https://www.ai2book.com/media/media/%E5%A4%96%E7%A0%94%E7%89%88%E8%8B%B1%E8%AF%AD%E8%AF%BE%E6%9C%AC_45689/pages/page_148_pid_110777/page.jpg?v=1789708898"
            }
            154 => {
                reference
                    == "https://www.ai2book.com/media/media/%E5%A4%96%E7%A0%94%E7%89%88%E8%8B%B1%E8%AF%AD%E8%AF%BE%E6%9C%AC_45689/pages/page_154_pid_110783/page.jpg?v=1789708900"
            }
            _ => official,
        };
        ensure!(matches, "外研版七下第 {page} 页的原图定位无效");
    }
    let mut printed_words = BTreeMap::<u16, usize>::new();
    let mut printed_alphabetical = BTreeMap::<u16, usize>::new();
    for (term, row) in &inventory.words {
        ensure!(
            !row.pages.is_empty()
                && row.pages.iter().all(|p| (132..=140).contains(p))
                && row.pages.is_sorted_by(|a, b| a < b)
                && if row.pages[0] <= 138 {
                    row.alphabetical_page
                        .is_some_and(|p| (141..=148).contains(&p))
                } else {
                    row.alphabetical_page.is_none()
                },
            "外研版七下词项 {term} 的词表或 A–Z 页登记无效"
        );
        for &page in &row.pages {
            *printed_words.entry(page).or_default() += 1;
        }
        if let Some(page) = row.alphabetical_page {
            *printed_alphabetical.entry(page).or_default() += 1;
        }
    }
    ensure!(
        printed_words
            .values()
            .copied()
            .eq([42, 41, 36, 45, 44, 45, 37, 26, 26])
            && printed_alphabetical
                == BTreeMap::from([
                    (141, 34),
                    (142, 36),
                    (143, 38),
                    (144, 34),
                    (145, 36),
                    (146, 37),
                    (147, 43),
                    (148, 29),
                ]),
        "外研版七下单元词表、专名或已核 A–Z 词项的逐页数量有误"
    );
    let level = |expected| AppendixLevel {
        expected,
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut report = FltrpLowerAppendix {
        words: level(339),
        verified_verbs: level(106),
        previous_edition_verbs: level(0),
        alphabetical_references: 0,
    };
    let mut seen = BTreeSet::new();
    let mut words = BTreeMap::new();
    let mut alphabetical = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != FLTRP_JUNIOR_EDITION || scope.volume != "七年级下册" {
                continue;
            }
            let unit = scope.unit.as_deref();
            ensure!(
                unit != Some(FLTRP_LOWER_GRADE_7_PREVIOUS),
                "外研版七下第 154 页题证须引用已核的页图"
            );
            let (prefix, level) = match unit {
                Some(FLTRP_LEXICON) => ("词项 · ", Some(&mut report.words)),
                Some(FLTRP_ALPHABETICAL) => ("字母表 · ", None),
                Some(FLTRP_IRREGULAR_VERBS) => ("动词 · ", Some(&mut report.verified_verbs)),
                _ => continue,
            };
            let term = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix(prefix))
                .context("外研版七下附录缺少词项或动词名称")?;
            ensure!(seen.insert((prefix, term)), "外研版七下附录重复登记 {term}");
            let page = if unit == Some(FLTRP_IRREGULAR_VERBS) {
                let row = inventory
                    .verbs
                    .get(term)
                    .with_context(|| format!("外研版七下附录动词未登记出处 {term}"))?;
                ensure!(
                    matches!(row.page, 152..=156),
                    "外研版七下动词 {term} 的印刷页无效"
                );
                row.page
            } else {
                let row = inventory
                    .words
                    .get(term)
                    .with_context(|| format!("外研版七下附录词项未登记原页 {term}"))?;
                let pair = (topic.id.as_str(), scope.diagnostic_questions.as_slice());
                if unit == Some(FLTRP_ALPHABETICAL) {
                    alphabetical.insert(term, pair);
                    row.alphabetical_page
                        .with_context(|| format!("外研版七下词项缺少 A–Z 原页 {term}"))?
                } else {
                    words.insert(term, pair);
                    row.pages[0]
                }
            };
            ensure!(
                scope.grade == Some(7)
                    && scope.band.as_deref().is_none_or(|band| band == "初中")
                    && topic.source == "en-comp-2025"
                    && scope.reference.as_ref() == inventory.pages.get(&page),
                "外研版七下附录 {term} 的年级、课标或出处不符"
            );
            audit_scope_pair(graph, terms, &term.to_lowercase(), topic, scope)?;
            if let Some(level) = level {
                level.with_pair += 1;
                *level.by_printed_page.entry(page).or_default() += 1;
            }
            if let Some(row) = inventory
                .verbs
                .get(term)
                .filter(|_| unit == Some(FLTRP_IRREGULAR_VERBS))
            {
                audit_past_forms(graph, scope, term, &row.past)?;
            }
        }
    }
    for (term, row) in &inventory.words {
        if row.alphabetical_page.is_some() {
            ensure!(
                alphabetical
                    .get(term.as_str())
                    .is_some_and(|pair| words.get(term.as_str()) == Some(pair)),
                "外研版七下缺少相同题组的 A–Z 定位 {term}"
            );
        }
    }
    report.alphabetical_references = alphabetical.len();
    ensure!(
        report.words.with_pair == report.words.expected
            && report.verified_verbs.by_printed_page
                == BTreeMap::from([(152, 24), (153, 24), (154, 24), (155, 24), (156, 10)]),
        "外研版七下附录仍有词项或动词缺少按项筛选的基础与迁移题"
    );
    Ok(report)
}

fn audit_fltrp_54_upper_grade_7_verbs(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<AppendixLevel> {
    audit_past_inventory(
        graph,
        terms,
        &FLTRP_54_UPPER_GRADE_7_PAST_VERBS,
        include_str!("../content/textbooks/english-junior-fltrp-54-grade7-upper-verbs.json"),
    )
}

fn audit_past_inventory(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &VerbAppendixBook,
    inventory_json: &str,
) -> Result<AppendixLevel> {
    let label = book.label;
    let inventory: PastVerbInventory = serde_json::from_str(inventory_json)
        .with_context(|| format!("读取{label}不规则动词原页索引"))?;
    let expected = book.printed_entries.iter().map(|(_, count)| count).sum();
    ensure!(
        inventory.verbs.len() == expected
            && inventory
                .pages
                .keys()
                .copied()
                .eq(book.printed_entries.iter().map(|&(page, _)| page)),
        "{label}不规则动词原页或词项数不符，应有 {expected} 项"
    );
    for (&page, reference) in &inventory.pages {
        ensure!(
            book.pages.matches(page, reference),
            "{label}第 {page} 页的原图定位无效"
        );
    }

    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != book.edition
                || scope.volume != book.volume
                || scope.unit.as_deref() != Some(FLTRP_IRREGULAR_VERBS)
            {
                continue;
            }
            let term = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix("动词 · "))
                .with_context(|| format!("{label}附录缺少动词原形"))?;
            let row = inventory
                .verbs
                .get(term)
                .with_context(|| format!("{label}动词 {term} 未登记原页"))?;
            let reference = inventory.pages.get(&row.page);
            ensure!(seen.insert(term), "{label}动词重复 {term}");
            ensure!(
                scope.grade == Some(book.grade)
                    && scope.band.as_deref() == Some(book.band)
                    && topic.source == "en-comp-2025"
                    && reference.is_some()
                    && scope.reference.as_ref() == reference,
                "{label}动词 {term} 的年级、课标或原页不符"
            );
            audit_scope_pair(graph, terms, term, topic, scope)?;
            audit_past_forms(graph, scope, term, &row.past)?;
            *by_printed_page.entry(row.page).or_default() += 1;
        }
    }
    ensure!(
        seen.len() == expected
            && by_printed_page
                .iter()
                .map(|(&page, &count)| (page, count))
                .eq(book.printed_entries.iter().copied()),
        "{label}仍有不规则动词缺少逐项题证，或登记页码不符"
    );
    Ok(AppendixLevel {
        expected,
        with_pair: seen.len(),
        by_printed_page,
    })
}

fn audit_past_forms(graph: &Catalog, scope: &Edition, term: &str, forms: &[String]) -> Result<()> {
    ensure!(
        !forms.is_empty() && forms.iter().all(|form| valid_form(form)),
        "动词 {term} 的过去式无效"
    );
    for id in &scope.diagnostic_questions {
        let question = &graph.questions[id];
        // The listening transfer for `read` assesses vowel changes with identical spelling.
        if term == "read" && question.transfer && question.audio.is_some() {
            ensure!(
                contains_form(&question.prompt, term),
                "动词 read 缺少听辨题证"
            );
            continue;
        }
        let answers = match &question.key {
            AnswerKey::Choice { options, correct } => &options[*correct..=*correct],
            AnswerKey::Text { accepted, .. } => accepted.as_slice(),
            AnswerKey::Number { .. } => &[],
        };
        ensure!(
            forms
                .iter()
                .all(|form| answers.iter().any(|answer| contains_form(answer, form))),
            "动词 {term} 缺少登记的过去式题证 {id}"
        );
    }
    Ok(())
}

fn audit_fltrp_upper_grade_8(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<AppendixLevel> {
    let book = &FLTRP_UPPER_GRADE_8;
    let inventory: IndexedLexiconInventory = serde_json::from_str(book.vocabulary_json)
        .context("读取外研版八年级上册附录词汇原页索引")?;
    ensure!(
        inventory.words.len() == book.word_count
            && inventory.pages.keys().copied().eq(book.vocabulary_pages()),
        "外研版八上须登记第 132–148 页与 386 个词项"
    );
    for (&page, reference) in &inventory.pages {
        ensure!(
            book.matches_reference(page, reference),
            "外研版八上第 {page} 页的教材原图定位无效"
        );
    }
    let mut printed = BTreeMap::<u16, usize>::new();
    for (word, row) in &inventory.words {
        let page = *row.pages.first().context("外研版八上词项缺原页")?;
        let proper = book
            .proper_pages
            .as_ref()
            .filter(|pages| pages.contains(&page));
        let allowed = proper.unwrap_or(&book.word_pages);
        let alphabetical = if proper.is_some() {
            row.alphabetical_page.is_none()
        } else {
            row.alphabetical_page
                .is_some_and(|p| book.alphabetical_pages.contains(&p))
        };
        ensure!(
            row.pages.iter().all(|p| allowed.contains(p))
                && row.pages.is_sorted_by(|a, b| a < b)
                && alphabetical,
            "外研版八上词项 {word} 的词汇或 A–Z 原页无效"
        );
        for &page in &row.pages {
            *printed.entry(page).or_default() += 1;
        }
    }
    ensure!(
        printed.values().eq(book.printed_entries),
        "外研版八上词汇与专名的逐页题证数量不符"
    );
    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            let unit = scope.unit.as_deref();
            if scope.name != book.edition
                || scope.volume != book.volume
                || !matches!(unit, Some(FLTRP_LEXICON | FLTRP_PROPER_NOUNS))
            {
                continue;
            }
            let word = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix("词项 · "))
                .context("外研版八上附录缺少词项名称")?;
            let row = inventory
                .words
                .get(word)
                .with_context(|| format!("外研版八上附录原页未登记 {word}"))?;
            let page = row.pages[0];
            ensure!(seen.insert(word), "外研版八上附录词项重复 {word}");
            ensure!(
                scope.grade == Some(book.grade)
                    && topic.source == "en-comp-2025"
                    && scope.reference.as_ref() == inventory.pages.get(&page)
                    && (unit == Some(FLTRP_PROPER_NOUNS)) == book.is_proper_page(page),
                "外研版八上附录词项的年级、课标、分组或原页不符 {word}"
            );
            let lower = word.to_lowercase();
            audit_scope_pair(
                graph,
                terms,
                row.term.as_deref().unwrap_or(&lower),
                topic,
                scope,
            )?;
            *by_printed_page.entry(page).or_default() += 1;
        }
    }
    for word in inventory.words.keys() {
        ensure!(
            seen.contains(word.as_str()),
            "外研版八上附录词项缺少基础与迁移题 {word}"
        );
    }
    Ok(AppendixLevel {
        expected: inventory.words.len(),
        with_pair: seen.len(),
        by_printed_page,
    })
}

struct IndexedAppendixBook {
    label: &'static str,
    edition: &'static str,
    grade: u8,
    volume: &'static str,
    asset: &'static str,
    page_offset: u16,
    word_pages: RangeInclusive<u16>,
    proper_pages: Option<RangeInclusive<u16>>,
    alphabetical_pages: RangeInclusive<u16>,
    alphabetical_only: &'static [&'static str],
    primary_only: &'static [&'static str],
    word_count: usize,
    printed_entries: &'static [usize],
    vocabulary_json: &'static str,
}

const FLTRP_PRIMARY_GRADE_5_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学五下",
    edition: FLTRP_PRIMARY_EDITION,
    grade: 5,
    volume: "五年级下册",
    asset: FLTRP_GRADE_5_LOWER_ASSET,
    page_offset: 5,
    word_pages: 94..=95,
    proper_pages: Some(99..=99),
    alphabetical_pages: 96..=98,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 126,
    printed_entries: &[54, 53, 45, 48, 14, 19],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade5-lower-vocabulary.json"
    ),
};

const FLTRP_PRIMARY_GRADE_5_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学五上",
    volume: "五年级上册",
    asset: FLTRP_GRADE_5_UPPER_ASSET,
    page_offset: 6,
    proper_pages: None,
    word_count: 113,
    printed_entries: &[54, 59, 47, 49, 17],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade5-upper-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_5_LOWER_WORDS
};

const FLTRP_PRIMARY_GRADE_3_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学三上",
    grade: 3,
    volume: "三年级上册",
    asset: FLTRP_GRADE_3_UPPER_ASSET,
    word_pages: 86..=88,
    alphabetical_pages: 89..=91,
    proper_pages: Some(92..=92),
    word_count: 225,
    printed_entries: &[66, 73, 69, 67, 70, 71, 17],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade3-upper-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_5_UPPER_WORDS
};

const FLTRP_PRIMARY_GRADE_3_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学三下",
    volume: "三年级下册",
    asset: FLTRP_GRADE_3_LOWER_ASSET,
    page_offset: 5,
    word_pages: 82..=85,
    alphabetical_pages: 86..=90,
    proper_pages: Some(91..=91),
    word_count: 221,
    printed_entries: &[48, 54, 54, 44, 45, 47, 40, 50, 18, 21],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade3-lower-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_3_UPPER_WORDS
};

const FLTRP_PRIMARY_GRADE_4_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学四上",
    grade: 4,
    volume: "四年级上册",
    asset: FLTRP_GRADE_4_UPPER_ASSET,
    word_count: 178,
    printed_entries: &[38, 42, 42, 43, 33, 33, 32, 38, 29, 13],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade4-upper-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_3_LOWER_WORDS
};

const FLTRP_PRIMARY_GRADE_4_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学四下",
    volume: "四年级下册",
    asset: FLTRP_GRADE_4_LOWER_ASSET,
    word_count: 121,
    printed_entries: &[30, 31, 34, 16, 25, 25, 26, 28, 7, 10],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade4-lower-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_4_UPPER_WORDS
};

const FLTRP_PRIMARY_GRADE_6_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版小学六上",
    grade: 6,
    volume: "六年级上册",
    asset: FLTRP_GRADE_6_UPPER_ASSET,
    word_pages: 96..=98,
    alphabetical_pages: 99..=102,
    word_count: 79,
    printed_entries: &[29, 34, 16, 24, 23, 26, 6],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-fltrp-grade6-upper-vocabulary.json"
    ),
    ..FLTRP_PRIMARY_GRADE_5_UPPER_WORDS
};

const PEP_UPPER_GRADE_8_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版八上",
    edition: PEP_GRADE_9_EDITION,
    grade: 8,
    volume: "八年级上册",
    asset: PEP_GRADE_8_UPPER_ASSET,
    page_offset: 9,
    word_pages: 111..=122,
    proper_pages: None,
    alphabetical_pages: 123..=134,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 521,
    printed_entries: &[
        40, 38, 50, 50, 47, 47, 51, 44, 42, 44, 48, 20, 44, 47, 45, 45, 46, 44, 48, 50, 43, 49, 45,
        15,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-pep-grade8-upper-vocabulary.json"
    ),
};

const PEP_LOWER_GRADE_8_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版八下",
    volume: "八年级下册",
    asset: PEP_GRADE_8_LOWER_ASSET,
    word_pages: 113..=124,
    alphabetical_pages: 125..=135,
    word_count: 524,
    printed_entries: &[
        49, 52, 45, 59, 47, 30, 49, 46, 44, 46, 10, 47, 45, 50, 53, 54, 48, 44, 50, 50, 51, 48, 31,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-pep-grade8-lower-vocabulary.json"
    ),
    ..PEP_UPPER_GRADE_8_WORDS
};

const PEP_UPPER_GRADE_3_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 三上",
    edition: PEP_PRIMARY_EDITION,
    grade: 3,
    volume: "三年级上册",
    asset: PEP_THREE_UPPER_ASSET,
    page_offset: 5,
    word_pages: 83..=85,
    proper_pages: None,
    alphabetical_pages: 86..=88,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 107,
    printed_entries: &[41, 55, 12, 40, 41, 26],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade3-upper-vocabulary.json"
    ),
};

const PEP_LOWER_GRADE_3_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 三下",
    edition: PEP_PRIMARY_EDITION,
    grade: 3,
    volume: "三年级下册",
    asset: PEP_THREE_LOWER_ASSET,
    page_offset: 5,
    word_pages: 80..=82,
    proper_pages: None,
    alphabetical_pages: 83..=86,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 115,
    printed_entries: &[43, 52, 20, 33, 35, 43, 4],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade3-lower-vocabulary.json"
    ),
};

const PEP_UPPER_GRADE_4_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 四上",
    edition: PEP_PRIMARY_EDITION,
    grade: 4,
    volume: "四年级上册",
    asset: PEP_FOUR_UPPER_ASSET,
    page_offset: 5,
    word_pages: 80..=82,
    proper_pages: None,
    alphabetical_pages: 83..=85,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 109,
    printed_entries: &[37, 52, 21, 35, 35, 39],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade4-upper-vocabulary.json"
    ),
};

const PEP_LOWER_GRADE_4_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 四下",
    edition: PEP_PRIMARY_EDITION,
    grade: 4,
    volume: "四年级下册",
    asset: PEP_FOUR_LOWER_ASSET,
    page_offset: 5,
    word_pages: 80..=82,
    proper_pages: None,
    alphabetical_pages: 83..=85,
    alphabetical_only: &[],
    primary_only: &[
        "one",
        "two",
        "three",
        "four",
        "five",
        "six",
        "seven",
        "eight",
        "nine",
        "ten",
        "eleven",
        "twelve",
        "thirteen",
        "fourteen",
        "fifteen",
        "sixteen",
        "seventeen",
        "eighteen",
        "nineteen",
        "twenty",
        "thirty",
        "forty",
        "fifty",
        "sixty",
        "seventy",
        "eighty",
        "ninety",
        "hundred",
    ],
    word_count: 139,
    printed_entries: &[41, 49, 49, 35, 36, 40],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade4-lower-vocabulary.json"
    ),
};

const PEP_UPPER_GRADE_5_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 五上",
    edition: PEP_PRIMARY_EDITION,
    grade: 5,
    volume: "五年级上册",
    asset: PEP_FIVE_UPPER_ASSET,
    page_offset: 5,
    word_pages: 80..=82,
    proper_pages: None,
    alphabetical_pages: 83..=86,
    alphabetical_only: &["everything"],
    primary_only: &[],
    word_count: 120,
    printed_entries: &[35, 46, 38, 28, 39, 39, 14],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade5-upper-vocabulary.json"
    ),
};

const PEP_LOWER_GRADE_5_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 五下",
    edition: PEP_PRIMARY_EDITION,
    grade: 5,
    volume: "五年级下册",
    asset: PEP_FIVE_LOWER_PDF,
    page_offset: 6,
    word_pages: 81..=84,
    proper_pages: None,
    alphabetical_pages: 85..=88,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 141,
    printed_entries: &[43, 46, 46, 6, 35, 39, 42, 25],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade5-lower-vocabulary.json"
    ),
};

const PEP_UPPER_GRADE_6_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "人教版 PEP 六上",
    edition: PEP_PRIMARY_EDITION,
    grade: 6,
    volume: "六年级上册",
    asset: PEP_GRADE_6_UPPER_ASSET,
    page_offset: 5,
    word_pages: 81..=84,
    proper_pages: None,
    alphabetical_pages: 85..=88,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 143,
    printed_entries: &[32, 47, 52, 13, 37, 34, 44, 28],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-pep-grade6-upper-vocabulary.json"
    ),
};

const FLTRP_UPPER_GRADE_8: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版八上",
    edition: FLTRP_JUNIOR_EDITION,
    grade: 8,
    volume: "八年级上册",
    asset: "4631365b-5647-850e-5956-ca29c27a1d16.t/zh-CN/1786433781328",
    page_offset: 5,
    word_pages: 132..=138,
    proper_pages: Some(139..=140),
    alphabetical_pages: 141..=148,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 386,
    printed_entries: &[50, 47, 49, 54, 55, 44, 44, 40, 11],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-grade8-upper-vocabulary.json"
    ),
};

const FLTRP_LOWER_GRADE_8: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版八下",
    edition: FLTRP_JUNIOR_EDITION,
    grade: 8,
    volume: "八年级下册",
    asset: "e97b46fe-ed57-9d08-5533-60ff4bb437ae.t/zh-CN/1772113325439",
    page_offset: 5,
    word_pages: 138..=141,
    proper_pages: Some(142..=143),
    alphabetical_pages: 144..=148,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 257,
    printed_entries: &[47, 57, 56, 51, 29, 18, 53, 41, 43, 48, 26],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-grade8-lower-vocabulary.json"
    ),
};

const FLTRP_UPPER_GRADE_9: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版九上",
    edition: FLTRP_JUNIOR_EDITION,
    grade: 9,
    volume: "九年级上册",
    asset: "2c8772f1-c624-51e1-215d-f0a35f4b5820.t/zh-CN/1786433760476",
    page_offset: 6,
    word_pages: 138..=143,
    proper_pages: Some(144..=144),
    alphabetical_pages: 145..=151,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 253,
    printed_entries: &[41, 37, 38, 43, 42, 36, 17, 36, 34, 37, 33, 37, 42, 17],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-grade9-upper-vocabulary.json"
    ),
};

const FLTRP_54_UPPER_GRADE_6: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制六上",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 6,
    volume: "六年级上册",
    asset: "58bb2298-740a-d9b2-20b1-439bf7afc7c8.t/zh-CN/1756475801535",
    page_offset: 5,
    word_pages: 96..=105,
    proper_pages: Some(106..=107),
    alphabetical_pages: 108..=118,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 430,
    printed_entries: &[
        31, 33, 37, 38, 37, 36, 39, 35, 39, 39, 36, 30, 31, 34, 33, 36, 30, 31, 33, 35, 37, 35, 29,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade6-upper-vocabulary.json"
    ),
};

const FLTRP_54_LOWER_GRADE_6: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制六下",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 6,
    volume: "六年级下册",
    asset: "99cfbf74-fae2-cbd7-a2fb-5939f99646d5.t/zh-CN/1772117953626",
    page_offset: 6,
    word_pages: 104..=113,
    proper_pages: Some(114..=116),
    alphabetical_pages: 117..=127,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 401,
    printed_entries: &[
        32, 31, 35, 39, 40, 36, 33, 38, 35, 26, 29, 24, 3, 29, 37, 31, 32, 31, 26, 29, 33, 34, 37,
        26,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade6-lower-vocabulary.json"
    ),
};

const FLTRP_54_UPPER_GRADE_7: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制七上",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 7,
    volume: "七年级上册",
    asset: "112bfe3b-d653-47fe-857b-5894da347c0b.t/zh-CN/1755246035830",
    page_offset: 5,
    word_pages: 110..=117,
    proper_pages: Some(118..=120),
    alphabetical_pages: 121..=129,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 443,
    printed_entries: &[
        35, 41, 52, 51, 51, 52, 49, 44, 29, 26, 13, 41, 50, 44, 44, 41, 46, 51, 43, 15,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade7-upper-vocabulary.json"
    ),
};

const FLTRP_54_LOWER_GRADE_7: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制七下",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 7,
    volume: "七年级下册",
    asset: "ac3cbaee-9cf9-4e47-838d-dd9b15683577.t/zh-CN/1789012286847",
    page_offset: 6,
    word_pages: 110..=116,
    proper_pages: Some(117..=118),
    alphabetical_pages: 119..=125,
    alphabetical_only: &["frozen", "population", "practise"],
    primary_only: &[],
    word_count: 282,
    printed_entries: &[
        33, 38, 44, 37, 36, 40, 17, 25, 9, 37, 37, 35, 34, 42, 42, 22,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade7-lower-vocabulary.json"
    ),
};

const FLTRP_54_UPPER_GRADE_8: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制八上",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 8,
    volume: "八年级上册",
    asset: "1bdbefe3-2fdb-68fe-fc4f-88bd8522733c.t/zh-CN/1787795179803",
    page_offset: 6,
    word_pages: 110..=116,
    proper_pages: Some(117..=118),
    alphabetical_pages: 119..=126,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 236,
    printed_entries: &[
        27, 29, 33, 29, 31, 34, 25, 22, 6, 23, 30, 28, 25, 28, 31, 28, 15,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade8-upper-vocabulary.json"
    ),
};

const FLTRP_54_GRADE_9: IndexedAppendixBook = IndexedAppendixBook {
    label: "外研版五四学制九年级全一册",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 9,
    volume: "九年级全一册",
    asset: "ed902c9b-1f3a-9106-f610-a2a16e2cd73f.t/zh-CN/1787794353669",
    page_offset: 6,
    word_pages: 140..=149,
    proper_pages: Some(150..=152),
    alphabetical_pages: 153..=163,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 258,
    printed_entries: &[
        19, 20, 22, 24, 24, 23, 25, 22, 20, 6, 15, 21, 17, 15, 18, 19, 21, 18, 18, 17, 21, 21, 25,
        12,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-fltrp-54-grade9-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_6_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制六上",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 6,
    volume: "六年级上册",
    asset: SHANGHAI_GRADE_6_UPPER_ASSET,
    page_offset: 9,
    word_pages: 134..=139,
    proper_pages: None,
    alphabetical_pages: 140..=145,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 276,
    printed_entries: &[51, 55, 54, 50, 54, 13, 46, 49, 45, 54, 55, 27],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade6-upper-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_6_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制六下",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 6,
    volume: "六年级下册",
    asset: SHANGHAI_GRADE_6_LOWER_ASSET,
    page_offset: 7,
    word_pages: 119..=123,
    proper_pages: None,
    alphabetical_pages: 124..=129,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 256,
    printed_entries: &[47, 54, 54, 51, 50, 46, 45, 47, 49, 55, 14],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade6-lower-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_7_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制七上",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 7,
    volume: "七年级上册",
    asset: SHANGHAI_GRADE_7_UPPER_ASSET,
    page_offset: 9,
    word_pages: 141..=145,
    proper_pages: None,
    alphabetical_pages: 146..=150,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 255,
    printed_entries: &[57, 64, 63, 61, 10, 53, 58, 53, 60, 31],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade7-upper-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_7_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制七下",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 7,
    volume: "七年级下册",
    asset: SHANGHAI_GRADE_7_LOWER_ASSET,
    page_offset: 7,
    word_pages: 129..=133,
    proper_pages: None,
    alphabetical_pages: 134..=139,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 278,
    printed_entries: &[51, 57, 58, 56, 56, 51, 56, 50, 47, 55, 19],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade7-lower-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_8_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制八上",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 8,
    volume: "八年级上册",
    asset: SHANGHAI_GRADE_8_UPPER_ASSET,
    page_offset: 7,
    word_pages: 134..=139,
    proper_pages: None,
    alphabetical_pages: 140..=145,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 260,
    printed_entries: &[48, 51, 50, 47, 47, 17, 48, 46, 46, 46, 54, 20],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade8-upper-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_3_UPPER_AZ_ONLY: &[&str] = &[
    "a",
    "about",
    "all around",
    "an",
    "and",
    "any",
    "apple",
    "at",
    "at home",
    "be",
    "borrow",
    "box",
    "boy",
    "but",
    "can",
    "cap",
    "care",
    "cashier",
    "cat",
    "chopsticks",
    "come on",
    "cool",
    "count",
    "curly",
    "cute",
    "dad",
    "desk",
    "different",
    "dish",
    "do",
    "done",
    "each other",
    "eggshell",
    "empty",
    "everywhere",
    "find",
    "finger",
    "fish",
    "for",
    "fun",
    "girl",
    "good",
    "hear",
    "help",
    "helpful",
    "here",
    "hooray",
    "how",
    "ink",
    "it",
    "jam",
    "jar",
    "job",
    "kid",
    "kung fu",
    "later",
    "left",
    "left-handed",
    "let",
    "let’s",
    "look at",
    "make",
    "many",
    "may",
    "me",
    "mind map",
    "mum",
    "my",
    "no",
    "now",
    "part",
    "picture",
    "please",
    "policeman",
    "purple",
    "queen",
    "quiet",
    "right-handed",
    "robot",
    "schoolbag",
    "see",
    "see you later",
    "share",
    "smell",
    "so",
    "song",
    "straight",
    "sure",
    "talk",
    "tea",
    "thanks",
    "that",
    "the",
    "they",
    "this",
    "time",
    "to",
    "together",
    "too",
    "umbrella",
    "uncle",
    "us",
    "van",
    "vegetable",
    "what",
    "where",
    "win",
    "wind",
    "winter",
    "with",
    "worry",
    "wow",
    "X-ray",
    "you",
    "your",
    "yo-yo",
    "zebra",
    "zone",
];

const JIJIAO_GRADE_3_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学三上",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 3,
    volume: "三年级上册",
    asset: JIJIAO_GRADE_3_UPPER_ASSET,
    page_offset: 7,
    word_pages: 73..=74,
    proper_pages: None,
    alphabetical_pages: 75..=79,
    alphabetical_only: JIJIAO_GRADE_3_UPPER_AZ_ONLY,
    primary_only: &[],
    word_count: 205,
    printed_entries: &[38, 49, 39, 45, 42, 44, 35],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade3-upper-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_3_LOWER_AZ_ONLY: &[&str] = &[
    "after",
    "afternoon",
    "all",
    "also",
    "always",
    "anything",
    "around",
    "back",
    "bacon",
    "bad",
    "baker",
    "bamboo",
    "bath",
    "bed",
    "beef",
    "Beijing roast duck",
    "brush",
    "busy",
    "cereal",
    "chick",
    "child",
    "climb",
    "come",
    "cooking oil",
    "crayon",
    "dairy",
    "dance",
    "delicious",
    "diet",
    "door",
    "dream",
    "duckling",
    "dumpling",
    "enough",
    "eraser",
    "every",
    "fast",
    "fat",
    "first",
    "flour",
    "forest",
    "fresh",
    "from",
    "game",
    "giant",
    "giraffe",
    "go",
    "go away",
    "grain",
    "grapefruit",
    "grassland",
    "great",
    "hamburger",
    "have",
    "healthy",
    "hen",
    "home",
    "homework",
    "house",
    "housework",
    "know",
    "lay",
    "leaf",
    "light",
    "little",
    "live",
    "meal",
    "mess",
    "miss",
    "model",
    "more",
    "much",
    "neck",
    "need",
    "night",
    "old",
    "open",
    "pack",
    "pancake",
    "place",
    "read",
    "rise",
    "roar",
    "run",
    "salt",
    "say",
    "shop",
    "sing",
    "sleep",
    "soft",
    "soon",
    "stand up",
    "strong",
    "sweet",
    "take",
    "them",
    "then",
    "there",
    "tidy up",
    "timetable",
    "today",
    "tomato",
    "tooth",
    "turn into",
    "twenty-one",
    "twenty-three",
    "twenty-two",
    "up",
    "very",
    "walk",
    "walk my dog",
    "want",
    "wash up",
    "way",
    "weekend",
    "welcome",
    "well",
    "when",
    "wolf",
    "would like",
    "yummy",
];

const JIJIAO_GRADE_3_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学三下",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 3,
    volume: "三年级下册",
    asset: JIJIAO_GRADE_3_LOWER_ASSET,
    page_offset: 7,
    word_pages: 73..=74,
    proper_pages: None,
    alphabetical_pages: 75..=79,
    alphabetical_only: JIJIAO_GRADE_3_LOWER_AZ_ONLY,
    primary_only: &[],
    word_count: 214,
    printed_entries: &[43, 50, 39, 47, 42, 43, 43],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade3-lower-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_4_UPPER_AZ_ONLY: &[&str] = &[
    "address",
    "afraid",
    "against",
    "along",
    "amazing",
    "anymore",
    "anyone",
    "apartment",
    "ask",
    "ask for",
    "astronaut",
    "behind",
    "better",
    "building",
    "buy",
    "call out",
    "canteen",
    "catch",
    "cheer",
    "Chinese chess",
    "cinema",
    "close",
    "crop",
    "easy",
    "end",
    "engineer",
    "exciting",
    "far",
    "far from",
    "feed",
    "feel",
    "finally",
    "fireman",
    "floor",
    "flower",
    "fly",
    "follow",
    "funny",
    "get",
    "gift",
    "grandparent",
    "grow",
    "gym",
    "happily",
    "hard",
    "health",
    "heavy",
    "hero",
    "hide",
    "high",
    "him",
    "into",
    "life",
    "light",
    "line",
    "listen",
    "litter",
    "loudly",
    "loving",
    "man",
    "mark",
    "metre",
    "new",
    "off",
    "order",
    "our",
    "over",
    "over there",
    "park",
    "party",
    "people",
    "piano",
    "pilot",
    "player",
    "proud",
    "put out",
    "really",
    "restaurant",
    "right",
    "road",
    "rule",
    "Russia",
    "safe",
    "save",
    "schoolwork",
    "score",
    "seat",
    "should",
    "show",
    "sick",
    "sign",
    "sit",
    "something",
    "space",
    "sports meet",
    "start",
    "stay",
    "still",
    "story",
    "storybook",
    "street",
    "supermarket",
    "take care of",
    "team",
    "tell",
    "test",
    "thing",
    "throw",
    "traffic",
    "traffic police officer",
    "try",
    "tune",
    "uneasy",
    "up",
    "visit",
    "voice",
    "volleyball",
    "watch",
    "water",
    "weak",
    "why",
    "writer",
    "year",
];

const JIJIAO_GRADE_4_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学四上",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 4,
    volume: "四年级上册",
    asset: JIJIAO_GRADE_4_UPPER_ASSET,
    page_offset: 6,
    word_pages: 73..=75,
    proper_pages: None,
    alphabetical_pages: 76..=80,
    alphabetical_only: JIJIAO_GRADE_4_UPPER_AZ_ONLY,
    primary_only: &[],
    word_count: 218,
    printed_entries: &[33, 38, 24, 40, 42, 44, 46, 46],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade4-upper-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_4_LOWER_AZ_ONLY: &[&str] = &[
    "another",
    "bake",
    "begin",
    "blow",
    "boat",
    "boot",
    "bring",
    "calendar",
    "celebrate",
    "change",
    "cloud",
    "club",
    "coin",
    "community",
    "cross",
    "crossing",
    "crosswalk",
    "dragon",
    "drive",
    "during",
    "festival",
    "field",
    "fight",
    "friendly",
    "glove",
    "go hiking",
    "good luck",
    "go straight",
    "Greece",
    "harvest",
    "hat",
    "have to",
    "hold",
    "holiday",
    "ice",
    "ice cream",
    "indigo",
    "inside",
    "Labour Day",
    "land",
    "leash",
    "light",
    "lucky money",
    "map",
    "mean",
    "Mid-Autumn Festival",
    "mooncake",
    "National Day",
    "outside",
    "pick",
    "place",
    "quick",
    "rainbow",
    "raincoat",
    "ready",
    "rest",
    "ride",
    "scarf",
    "seat belt",
    "seed",
    "shall",
    "shine",
    "sidewalk",
    "sir",
    "snail",
    "snowman",
    "Songkran Festival",
    "South Africa",
    "special",
    "star",
    "subway",
    "take",
    "take off",
    "Thai",
    "tight",
    "tonight",
    "turn",
    "understand",
    "watch for",
    "way",
    "wet",
    "wind",
];

const JIJIAO_GRADE_4_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学四下",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 4,
    volume: "四年级下册",
    asset: JIJIAO_GRADE_4_LOWER_ASSET,
    page_offset: 7,
    word_pages: 73..=75,
    proper_pages: None,
    alphabetical_pages: 76..=80,
    alphabetical_only: JIJIAO_GRADE_4_LOWER_AZ_ONLY,
    primary_only: &[],
    word_count: 174,
    printed_entries: &[35, 40, 17, 37, 35, 32, 41, 29],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade4-lower-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_5_UPPER_AZ_ONLY: &[&str] = &[
    "act",
    "again",
    "air",
    "a lot",
    "arrive",
    "as",
    "Asia",
    "at last",
    "Australia",
    "balance",
    "bedroom",
    "Beijing opera",
    "Big Ben",
    "Bondi Beach",
    "border",
    "boxing",
    "bridge",
    "Buckingham Palace",
    "by",
    "call",
    "capital",
    "climate",
    "culture",
    "desert",
    "dive",
    "drama",
    "east",
    "enjoy",
    "Europe",
    "everything",
    "excited",
    "flag",
    "French",
    "give up",
    "goalkeeper",
    "goat",
    "goose",
    "head",
    "history",
    "Hong Kong",
    "humid",
    "hurdle",
    "hurt",
    "interest",
    "interested",
    "join",
    "landscape",
    "language",
    "late",
    "light",
    "London",
    "lucky",
    "more than",
    "mountain",
    "narrow",
    "next",
    "Niagara Falls",
    "north",
    "North America",
    "once",
    "on time",
    "other",
    "Ottawa",
    "parent",
    "pass",
    "plan",
    "play",
    "practice",
    "province",
    "put on",
    "reach",
    "relax",
    "remember",
    "right away",
    "ring",
    "roller skate",
    "roof",
    "rooster",
    "sack race",
    "safety gear",
    "sea",
    "shake hands",
    "shape",
    "shoot",
    "shopping mall",
    "side",
    "simple",
    "skill",
    "skip rope",
    "sky",
    "sleepy",
    "south",
    "stay up",
    "suddenly",
    "take a shower",
    "take part in",
    "take shots",
    "tasty",
    "the Changjiang River",
    "the Great Wall",
    "the Palace Museum",
    "Tian’anmen Square",
    "tie",
    "top",
    "towards",
    "tower",
    "trip",
    "true",
    "try one’s best",
    "twice",
    "village",
    "warm up",
    "Washington, D.C.",
    "west",
    "wide",
    "wing",
    "work",
    "Yellowstone National Park",
];

const JIJIAO_GRADE_5_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学五上",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 5,
    volume: "五年级上册",
    asset: JIJIAO_GRADE_5_UPPER_ASSET,
    page_offset: 7,
    word_pages: 90..=91,
    proper_pages: None,
    alphabetical_pages: 92..=96,
    alphabetical_only: JIJIAO_GRADE_5_UPPER_AZ_ONLY,
    primary_only: &[],
    word_count: 198,
    printed_entries: &[36, 44, 40, 41, 41, 48, 28],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade5-upper-vocabulary.json"
    ),
};

pub(crate) const JIJIAO_GRADE_6_UPPER_AZ_ONLY: &[&str] = &[
    "advice",
    "angry",
    "bank",
    "become",
    "beginning",
    "bench",
    "both",
    "Brazil",
    "bright",
    "Carnival",
    "carry",
    "cheerful",
    "Christmas",
    "costume",
    "couple",
    "cut",
    "daily",
    "deep",
    "die",
    "dinosaur",
    "disappear",
    "dish",
    "dump",
    "earn",
    "elderly",
    "else",
    "energy",
    "envelope",
    "eve",
    "excuse me",
    "expensive",
    "feelings",
    "finish",
    "firecracker",
    "forester",
    "full",
    "future",
    "gate",
    "go through",
    "go up",
    "group",
    "harvest",
    "heat up",
    "honour",
    "hungry",
    "if",
    "invite",
    "joy",
    "lantern",
    "large",
    "last",
    "left",
    "less",
    "lion and dragon dances",
    "lost",
    "Lost and Found",
    "low",
    "luckily",
    "lunar",
    "man-made",
    "marker",
    "meet",
    "merry",
    "mill",
    "miracle",
    "mistake",
    "nursing home",
    "online",
    "only",
    "own",
    "pick up",
    "piggy",
    "plastic",
    "pocket",
    "pocket money",
    "poet",
    "pollution",
    "protect",
    "recycle",
    "reduce",
    "reuse",
    "Santa",
    "save",
    "savings plan",
    "scared",
    "shelter",
    "shout",
    "simply",
    "since then",
    "smart",
    "smartphone",
    "solution",
    "someone",
    "Spain",
    "spend",
    "Spring Festival couplets",
    "squirrel",
    "surprise",
    "tap",
    "temple fair",
    "Tomatina Festival",
    "volunteer",
    "wasteland",
    "western",
    "wheat",
    "wise",
    "wonder",
    "worried",
    "yours",
];

const JIJIAO_GRADE_6_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版小学六上",
    edition: JIJIAO_PRIMARY_EDITION,
    grade: 6,
    volume: "六年级上册",
    asset: JIJIAO_GRADE_6_UPPER_ASSET,
    page_offset: 6,
    word_pages: 90..=91,
    proper_pages: None,
    alphabetical_pages: 92..=95,
    alphabetical_only: JIJIAO_GRADE_6_UPPER_AZ_ONLY,
    primary_only: &[],
    word_count: 167,
    printed_entries: &[32, 26, 39, 40, 42, 46],
    vocabulary_json: include_str!(
        "../content/textbooks/english-primary-jijiao-grade6-upper-vocabulary.json"
    ),
};

const JIJIAO_GRADE_7_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版七上",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 7,
    volume: "七年级上册",
    asset: JIJIAO_GRADE_7_UPPER_ASSET,
    page_offset: 7,
    word_pages: 131..=136,
    proper_pages: Some(144..=146),
    alphabetical_pages: 137..=143,
    alphabetical_only: &["fall"],
    primary_only: &[],
    word_count: 405,
    printed_entries: &[
        50, 53, 53, 56, 51, 32, 45, 47, 43, 46, 48, 54, 13, 37, 54, 18,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-jijiao-grade7-upper-vocabulary.json"
    ),
};

const JIJIAO_GRADE_7_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版七下",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 7,
    volume: "七年级下册",
    asset: JIJIAO_GRADE_7_LOWER_ASSET,
    page_offset: 7,
    word_pages: 139..=145,
    proper_pages: Some(154..=155),
    alphabetical_pages: 146..=153,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 329,
    printed_entries: &[
        40, 41, 43, 40, 44, 44, 19, 37, 45, 39, 33, 37, 39, 39, 2, 38, 20,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-jijiao-grade7-lower-vocabulary.json"
    ),
};

const JIJIAO_GRADE_8_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版八上",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 8,
    volume: "八年级上册",
    asset: JIJIAO_GRADE_8_UPPER_ASSET,
    page_offset: 7,
    word_pages: 147..=154,
    proper_pages: None,
    alphabetical_pages: 155..=163,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 405,
    printed_entries: &[
        46, 53, 54, 53, 51, 47, 50, 51, 44, 50, 46, 47, 44, 45, 46, 50, 33,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-jijiao-grade8-upper-vocabulary.json"
    ),
};

const JIJIAO_GRADE_9_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版九上",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 9,
    volume: "九年级上册",
    asset: JIJIAO_GRADE_9_UPPER_ASSET,
    page_offset: 6,
    word_pages: 121..=126,
    proper_pages: Some(134..=136),
    alphabetical_pages: 127..=133,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 350,
    printed_entries: &[
        45, 44, 53, 51, 45, 43, 39, 43, 40, 38, 45, 46, 30, 31, 31, 7,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-jijiao-grade9-upper-vocabulary.json"
    ),
};

const JIJIAO_GRADE_8_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "冀教版八下",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 8,
    volume: "八年级下册",
    asset: JIJIAO_GRADE_8_LOWER_ASSET,
    page_offset: 7,
    word_pages: 145..=153,
    proper_pages: None,
    alphabetical_pages: 154..=163,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 415,
    printed_entries: &[
        49, 48, 46, 55, 49, 46, 53, 49, 20, 43, 49, 48, 45, 42, 41, 40, 53, 42, 12,
    ],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-jijiao-grade8-lower-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_8_LOWER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制八下",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 8,
    volume: "八年级下册",
    asset: SHANGHAI_GRADE_8_LOWER_ASSET,
    page_offset: 7,
    word_pages: 129..=132,
    proper_pages: None,
    alphabetical_pages: 133..=137,
    alphabetical_only: &["excite"],
    primary_only: &[],
    word_count: 209,
    printed_entries: &[49, 51, 54, 54, 44, 52, 46, 49, 18],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade8-lower-vocabulary.json"
    ),
};

const SHANGHAI_GRADE_9_UPPER_WORDS: IndexedAppendixBook = IndexedAppendixBook {
    label: "沪教版五四学制九上",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 9,
    volume: "九年级上册",
    asset: SHANGHAI_GRADE_9_UPPER_ASSET,
    page_offset: 7,
    word_pages: 132..=136,
    proper_pages: None,
    alphabetical_pages: 137..=141,
    alphabetical_only: &[],
    primary_only: &[],
    word_count: 199,
    printed_entries: &[47, 46, 48, 54, 4, 47, 42, 48, 51, 11],
    vocabulary_json: include_str!(
        "../content/textbooks/english-junior-shanghai-54-grade9-upper-vocabulary.json"
    ),
};

const FLTRP_UPPER_GRADE_8_VERBS: &str =
    include_str!("../content/textbooks/english-junior-fltrp-grade8-upper-verbs.json");
const FLTRP_LOWER_GRADE_8_VERBS: &str =
    include_str!("../content/textbooks/english-junior-fltrp-grade8-lower-verbs.json");
const FLTRP_UPPER_GRADE_9_VERBS: &str =
    include_str!("../content/textbooks/english-junior-fltrp-grade9-upper-verbs.json");

impl IndexedAppendixBook {
    fn vocabulary_pages(&self) -> RangeInclusive<u16> {
        let alphabetical_end = *self.alphabetical_pages.end();
        let last = self
            .proper_pages
            .as_ref()
            .map_or(alphabetical_end, |pages| alphabetical_end.max(*pages.end()));
        *self.word_pages.start()..=last
    }

    fn is_proper_page(&self, page: u16) -> bool {
        self.proper_pages
            .as_ref()
            .is_some_and(|pages| pages.contains(&page))
    }

    fn matches_reference(&self, page: u16, reference: &str) -> bool {
        let asset_page = page + self.page_offset;
        match self.asset {
            PEP_THREE_LOWER_ASSET => reference == pep_three_lower_page_url(page),
            pdf if pdf.ends_with(".pdf") => reference == format!("{pdf}#page={asset_page}"),
            asset => matches_textbook_image(asset, asset_page, reference),
        }
    }
}

pub(crate) fn matches_textbook_image(asset: &str, image: u16, reference: &str) -> bool {
    let asset_path =
        format!("-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{asset}/transcode/image/{image}.jpg");
    let url = reference.strip_suffix("?original=1").unwrap_or(reference);
    ["https://r1", "https://r2", "https://r3"]
        .iter()
        .any(|&host| url.strip_prefix(host) == Some(asset_path.as_str()))
}

fn is_pep_lower_grade_9_scan(reference: &str) -> bool {
    let Some((host, path)) = reference
        .strip_prefix("https://q")
        .and_then(|rest| rest.split_once(".itc.cn/q_70/images01/20261020/"))
    else {
        return false;
    };
    host.len() == 1
        && host.bytes().all(|digit| digit.is_ascii_digit())
        && path.strip_suffix(".jpeg").is_some_and(|name| {
            name.len() == 32 && name.bytes().all(|digit| digit.is_ascii_hexdigit())
        })
}

fn audit_pep_lower_grade_9_words(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<IndexedLexicon> {
    let inventory: PepLexiconInventory = serde_json::from_str(include_str!(
        "../content/textbooks/english-junior-pep-grade9-lower-vocabulary.json"
    ))
    .context("读取人教版九下附录词汇书影索引")?;
    ensure!(
        inventory.pages.keys().copied().eq(88..=98)
            && inventory
                .pages
                .values()
                .all(|url| is_pep_lower_grade_9_scan(url))
            && inventory.pages.values().collect::<BTreeSet<_>>().len() == inventory.pages.len(),
        "人教版九下附录词汇印刷页不符"
    );

    let mut primary = BTreeMap::new();
    let mut alphabetical = BTreeMap::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            let Some(unit) = scope.unit.as_deref() else {
                continue;
            };
            let is_alphabetical = unit == FLTRP_ALPHABETICAL;
            if scope.name != PEP_GRADE_9_EDITION
                || scope.volume != PEP_GRADE_9_LOWER
                || !(is_alphabetical
                    || unit.starts_with("附录词汇 · Unit ")
                    || unit.starts_with("附录专名 · Unit "))
            {
                continue;
            }
            let prefix = if is_alphabetical {
                "字母表 · "
            } else {
                "词项 · "
            };
            let term = scope
                .chapter
                .as_deref()
                .and_then(|name| name.strip_prefix(prefix))
                .context("人教版九下附录缺少词项名称")?;
            let row = inventory
                .words
                .get(term)
                .with_context(|| format!("人教版九下附录原页缺少 {term}"))?;
            let page = if is_alphabetical {
                row.alphabetical_page
                    .with_context(|| format!("人教版九下附录 {term} 缺少 A–Z 书影"))?
            } else {
                let group = if row.proper {
                    "附录专名"
                } else {
                    "附录词汇"
                };
                ensure!(
                    unit == format!("{group} · Unit {}", row.unit),
                    "人教版九下附录 {term} 的单元或专名分类不符"
                );
                row.page
            };
            ensure!(
                scope.grade == Some(9)
                    && scope.band.as_deref() == Some("初中")
                    && topic.source == "en-comp-2025"
                    && scope.reader.as_deref() == Some(PEP_GRADE_9_LOWER_READER)
                    && inventory.pages.contains_key(&page)
                    && scope.reference.as_ref() == inventory.pages.get(&page),
                "人教版九下附录 {term} 的年级、课标或书影不符"
            );
            audit_scope_pair(graph, terms, &term.to_lowercase(), topic, scope)?;
            let placements = if is_alphabetical {
                &mut alphabetical
            } else {
                *by_printed_page.entry(page).or_insert(0) += 1;
                &mut primary
            };
            ensure!(
                placements
                    .insert(term, scope.diagnostic_questions.as_slice())
                    .is_none(),
                "人教版九下附录 {term} 重复登记"
            );
        }
    }
    let mut unit_counts = BTreeMap::new();
    let mut proper_counts = BTreeMap::new();
    for (term, row) in &inventory.words {
        let unit_pages = match row.unit {
            1 => 88..=89,
            2 => 89..=90,
            3 => 90..=91,
            4 => 91..=92,
            5 => 92..=93,
            _ => anyhow::bail!("人教版九下附录 {term} 的单元未登记"),
        };
        ensure!(
            unit_pages.contains(&row.page)
                && row.alphabetical_page.is_none() == (row.proper || term == "swirl")
                && row
                    .alphabetical_page
                    .is_none_or(|page| (94..=98).contains(&page)),
            "人教版九下附录 {term} 的单元词汇或 A–Z 页码不符"
        );
        *unit_counts.entry(row.unit).or_insert(0) += 1;
        *proper_counts.entry(row.unit).or_insert(0) += usize::from(row.proper);
        let pair = primary
            .get(term.as_str())
            .with_context(|| format!("人教版九下单元词表 {term} 缺少基础题和迁移题"))?;
        if row.alphabetical_page.is_some() {
            ensure!(
                alphabetical.get(term.as_str()) == Some(pair),
                "人教版九下词汇 {term} 的 A–Z 入口须复用单元原题"
            );
        }
    }
    ensure!(
        by_printed_page
            == BTreeMap::from([(88, 51), (89, 47), (90, 49), (91, 47), (92, 50), (93, 4)])
            && unit_counts == BTreeMap::from([(1, 55), (2, 59), (3, 55), (4, 34), (5, 45)])
            && proper_counts == BTreeMap::from([(1, 14), (2, 11), (3, 12), (4, 0), (5, 3)])
            && alphabetical.len() == 207,
        "人教版九下全册的词项、专名或 A–Z 数量不符"
    );
    Ok(IndexedLexicon {
        words: AppendixLevel {
            expected: inventory.words.len(),
            with_pair: primary.len(),
            by_printed_page,
        },
        alphabetical_references: alphabetical.len(),
    })
}

fn audit_fltrp_indexed_appendix(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &IndexedAppendixBook,
    verbs_json: &str,
) -> Result<FltrpIndexedAppendix> {
    Ok(FltrpIndexedAppendix {
        lexicon: audit_indexed_lexicon(graph, terms, book)?,
        verbs: audit_fltrp_indexed_verbs(graph, terms, book, verbs_json)?,
    })
}

fn audit_indexed_lexicon(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &IndexedAppendixBook,
) -> Result<IndexedLexicon> {
    let label = book.label;
    let inventory: IndexedLexiconInventory = serde_json::from_str(book.vocabulary_json)
        .with_context(|| format!("读取{label}附录词汇原页索引"))?;
    ensure!(
        inventory.words.len() == book.word_count
            && book
                .alphabetical_only
                .iter()
                .chain(book.primary_only)
                .all(|&word| inventory.words.contains_key(word))
            && inventory.pages.keys().copied().eq(book.vocabulary_pages()),
        "{label}附录的印刷页范围与词项总数不符"
    );
    for (&page, reference) in &inventory.pages {
        ensure!(
            book.matches_reference(page, reference),
            "{label}第 {page} 页的教材原图定位无效"
        );
    }
    let mut printed = BTreeMap::<u16, usize>::new();
    for (word, row) in &inventory.words {
        let proper = row.pages.first().and_then(|page| {
            book.proper_pages
                .as_ref()
                .filter(|pages| pages.contains(page))
        });
        let allowed = proper.unwrap_or(&book.word_pages);
        ensure!(
            row.pages.is_empty() == book.alphabetical_only.contains(&word.as_str())
                && row.pages.iter().all(|p| allowed.contains(p))
                && row.pages.is_sorted_by(|a, b| a < b)
                && row.additional_units.iter().all(|(unit, page)| {
                    book.edition == PEP_PRIMARY_EDITION
                        && (1..=6).contains(unit)
                        && row.pages.contains(page)
                })
                && row.alphabetical_text_pages.is_sorted_by(|a, b| a < b)
                && row
                    .alphabetical_text_pages
                    .iter()
                    .all(|&p| p > 0 && p < *book.word_pages.start())
                && if proper.is_some() || book.primary_only.contains(&word.as_str()) {
                    row.alphabetical_page.is_none() && row.alphabetical_text_pages.is_empty()
                } else {
                    row.alphabetical_page
                        .is_some_and(|p| book.alphabetical_pages.contains(&p))
                },
            "{label}附录词项 {word} 的词汇、专名或 A–Z 原页无效"
        );
        for &p in &row.pages {
            let extra_entries = row
                .additional_units
                .values()
                .filter(|&&page| page == p)
                .count();
            let first_entry = usize::from(row.pages.first() == Some(&p));
            *printed.entry(p).or_default() += (first_entry + extra_entries).max(1);
        }
        if let Some(p) = row.alphabetical_page {
            *printed.entry(p).or_default() += row.alphabetical_text_pages.len().max(1);
        }
    }
    ensure!(
        printed.keys().copied().eq(book.vocabulary_pages())
            && printed.values().eq(book.printed_entries),
        "{label}附录词汇、专名与 A–Z 的逐页数量不符"
    );
    let mut primary = BTreeMap::new();
    let mut additional_primary = BTreeMap::new();
    let mut alphabetical = BTreeMap::new();
    let mut by_printed_page = BTreeMap::new();
    let band = if matches!(
        book.edition,
        PEP_PRIMARY_EDITION | JIJIAO_PRIMARY_EDITION | FLTRP_PRIMARY_EDITION
    ) {
        "小学"
    } else {
        "初中"
    };
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            let unit = scope.unit.as_deref();
            let additional_unit = unit
                .filter(|_| book.edition == PEP_PRIMARY_EDITION)
                .and_then(|value| value.strip_prefix("附录词汇 · Unit "));
            if scope.name != book.edition
                || scope.volume != book.volume
                || (!matches!(
                    unit,
                    Some(FLTRP_LEXICON | FLTRP_PROPER_NOUNS | FLTRP_ALPHABETICAL)
                ) && additional_unit.is_none())
                || (unit == Some(FLTRP_PROPER_NOUNS) && book.proper_pages.is_none())
            {
                continue;
            }
            let alphabetical_scope = unit == Some(FLTRP_ALPHABETICAL);
            let prefix = if alphabetical_scope {
                "字母表 · "
            } else {
                "词项 · "
            };
            let word = scope
                .chapter
                .as_deref()
                .and_then(|chapter| {
                    chapter.strip_prefix(prefix).or_else(|| {
                        unit.filter(|&name| name == FLTRP_LEXICON)
                            .and_then(|_| chapter.strip_prefix("单元词项 · "))
                    })
                })
                .with_context(|| format!("{label}附录缺少词项名称"))?;
            let (word, additional_unit) = if let Some(unit) = additional_unit {
                let number = unit
                    .parse::<u8>()
                    .with_context(|| format!("{label}附录的单元编号无效 {word}"))?;
                let word = word
                    .strip_suffix(&format!(" · Unit {number}"))
                    .with_context(|| format!("{label}附录词项的单元编号不符 {word}"))?;
                (word, Some(number))
            } else {
                (word, None)
            };
            let row = inventory
                .words
                .get(word)
                .with_context(|| format!("{label}附录原页未登记 {word}"))?;
            let page = if alphabetical_scope {
                row.alphabetical_page
                    .with_context(|| format!("{label}缺少 {word} 的 A–Z 原页"))?
            } else if let Some(unit) = additional_unit {
                *row.additional_units
                    .get(&unit)
                    .with_context(|| format!("{label}缺少 {word} 的 Unit {unit} 原页"))?
            } else {
                *row.pages
                    .first()
                    .with_context(|| format!("{label}词项 {word} 只见于 A–Z"))?
            };
            ensure!(
                scope.grade == Some(book.grade)
                    && scope
                        .band
                        .as_deref()
                        .map_or(book.grade >= 7, |scope_band| scope_band == band)
                    && scope.reference.as_ref() == inventory.pages.get(&page)
                    && topic.source == "en-comp-2025"
                    && (unit == Some(FLTRP_PROPER_NOUNS)) == book.is_proper_page(page),
                "{label}附录词项的年级、课标、分组或原页不符 {word}"
            );
            let lower = word.to_lowercase();
            audit_scope_pair(
                graph,
                terms,
                row.term.as_deref().unwrap_or(&lower),
                topic,
                scope,
            )?;
            let pair = &scope.diagnostic_questions;
            let previous = match (additional_unit, alphabetical_scope) {
                (Some(unit), _) => additional_primary.insert((word, unit), pair),
                (None, true) => alphabetical.insert(word, pair),
                (None, false) => primary.insert(word, pair),
            };
            ensure!(previous.is_none(), "{label}附录词项重复 {word}");
            if !alphabetical_scope || row.pages.is_empty() {
                *by_printed_page.entry(page).or_default() += 1;
            }
        }
    }
    for (word, row) in &inventory.words {
        if row.pages.is_empty() {
            ensure!(
                alphabetical.contains_key(word.as_str()),
                "{label}词项缺少 A–Z 题组 {word}"
            );
            continue;
        }
        let pair = primary
            .get(word.as_str())
            .with_context(|| format!("{label}词项缺少基础与迁移题 {word}"))?;
        for &unit in row.additional_units.keys() {
            ensure!(
                additional_primary.get(&(word.as_str(), unit)) == Some(pair),
                "{label}缺少相同题组的 Unit {unit} 定位 {word}"
            );
        }
        if row.alphabetical_page.is_some() {
            ensure!(
                alphabetical.get(word.as_str()) == Some(pair),
                "{label}缺少相同题组的 A–Z 定位 {word}"
            );
        }
    }
    Ok(IndexedLexicon {
        words: AppendixLevel {
            expected: inventory.words.len(),
            with_pair: primary.len() + book.alphabetical_only.len(),
            by_printed_page,
        },
        alphabetical_references: alphabetical.len(),
    })
}

struct VerbAppendixBook {
    label: &'static str,
    edition: &'static str,
    grade: u8,
    band: &'static str,
    volume: &'static str,
    pages: VerbPageSource,
    printed_entries: &'static [(u16, usize)],
}

enum VerbPageSource {
    EducationPlatform { asset: &'static str, offset: u16 },
    PepGradeNineLowerScans,
}

impl VerbPageSource {
    fn matches(&self, page: u16, reference: &str) -> bool {
        match *self {
            Self::EducationPlatform { asset, offset } => {
                matches_textbook_image(asset, page + offset, reference)
            }
            Self::PepGradeNineLowerScans => is_pep_lower_grade_9_scan(reference),
        }
    }
}

const PEP_UPPER_GRADE_6_PAST_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版 PEP 六上",
    edition: PEP_PRIMARY_EDITION,
    grade: 6,
    band: "小学",
    volume: "六年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: PEP_GRADE_6_UPPER_ASSET,
        offset: 5,
    },
    printed_entries: &[(92, 47)],
};

const PEP_LOWER_GRADE_6_2013_PAST_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版 PEP 六下（2013 年审定）",
    edition: PEP_GRADE_6_LOWER_2013_EDITION,
    grade: 6,
    band: "小学",
    volume: "六年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: PEP_GRADE_6_LOWER_2013_ASSET,
        offset: 5,
    },
    printed_entries: &[(69, 54)],
};

const YILIN_LOWER_GRADE_9_2013_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "译林版九下（2013 年审定）",
    edition: YILIN_GRADE_9_LOWER_2013_EDITION,
    grade: 9,
    band: "初中",
    volume: "九年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: YILIN_GRADE_9_LOWER_2013_ASSET,
        offset: 1,
    },
    printed_entries: &[(66, 52), (67, 44)],
};

const YILIN_UPPER_GRADE_9_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "译林版九上（2026 年新版）",
    edition: YILIN_GRADE_9_UPPER_EDITION,
    grade: 9,
    band: "初中",
    volume: "九年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: YILIN_GRADE_9_UPPER_ASSET,
        offset: 1,
    },
    printed_entries: &[(154, 53), (155, 48)],
};

const PEP_UPPER_GRADE_8_PAST_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版八上",
    edition: PEP_GRADE_9_EDITION,
    grade: 8,
    band: "初中",
    volume: "八年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: PEP_GRADE_8_UPPER_ASSET,
        offset: 9,
    },
    printed_entries: &[(136, 58), (137, 42)],
};

const PEP_LOWER_GRADE_8_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版八下",
    edition: PEP_GRADE_9_EDITION,
    grade: 8,
    band: "初中",
    volume: "八年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: PEP_GRADE_8_LOWER_ASSET,
        offset: 9,
    },
    printed_entries: &[(137, 23), (138, 24), (139, 24), (140, 24), (141, 6)],
};

const PEP_UPPER_GRADE_9_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版九上",
    edition: PEP_GRADE_9_EDITION,
    grade: 9,
    band: "初中",
    volume: "九年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: PEP_GRADE_9_UPPER_ASSET,
        offset: 9,
    },
    printed_entries: &[(127, 25), (128, 29), (129, 29), (130, 18)],
};

const PEP_LOWER_GRADE_9_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "人教版九下",
    edition: PEP_GRADE_9_EDITION,
    grade: 9,
    band: "初中",
    volume: PEP_GRADE_9_LOWER,
    pages: VerbPageSource::PepGradeNineLowerScans,
    printed_entries: &[(99, 25), (100, 28), (101, 28), (102, 20)],
};

const LUJIAO_UPPER_GRADE_8_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "鲁教人教五四学制八上",
    edition: LUJIAO_FIVE_FOUR_EDITION,
    grade: 8,
    band: "初中",
    volume: "八年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: LUJIAO_GRADE_8_UPPER_ASSET,
        offset: 9,
    },
    printed_entries: &[(128, 23), (129, 24), (130, 24), (131, 24), (132, 6)],
};

const LUJIAO_GRADE_9_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "鲁教人教五四学制九年级全一册",
    edition: LUJIAO_FIVE_FOUR_EDITION,
    grade: 9,
    band: "初中",
    volume: "九年级全一册",
    pages: VerbPageSource::EducationPlatform {
        asset: LUJIAO_GRADE_9_ASSET,
        offset: 11,
    },
    printed_entries: &[(207, 25), (208, 29), (209, 29), (210, 20)],
};

const FLTRP_54_UPPER_GRADE_7_PAST_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "外研版五四学制七上",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 7,
    band: "初中",
    volume: "七年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: "112bfe3b-d653-47fe-857b-5894da347c0b.t/zh-CN/1755246035830",
        offset: 5,
    },
    printed_entries: &[(130, 34), (131, 38), (132, 34)],
};

const SHANGHAI_GRADE_6_LOWER_PAST_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "沪教版五四学制六下",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 6,
    band: "初中",
    volume: "六年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: SHANGHAI_GRADE_6_LOWER_ASSET,
        offset: 7,
    },
    printed_entries: &[(135, 48), (136, 50), (137, 8)],
};

const FLTRP_54_LOWER_GRADE_7_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "外研版五四学制七下",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 7,
    band: "初中",
    volume: "七年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: "ac3cbaee-9cf9-4e47-838d-dd9b15683577.t/zh-CN/1789012286847",
        offset: 6,
    },
    printed_entries: &[
        (126, 17),
        (127, 18),
        (128, 18),
        (129, 18),
        (130, 17),
        (131, 17),
    ],
};

const FLTRP_54_UPPER_GRADE_8_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "外研版五四学制八上",
    edition: FLTRP_FIVE_FOUR_EDITION,
    grade: 8,
    band: "初中",
    volume: "八年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: "1bdbefe3-2fdb-68fe-fc4f-88bd8522733c.t/zh-CN/1787795179803",
        offset: 6,
    },
    printed_entries: &[
        (127, 17),
        (128, 18),
        (129, 18),
        (130, 18),
        (131, 18),
        (132, 17),
    ],
};

const SHANGHAI_GRADE_7_LOWER_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "沪教版五四学制七下",
    edition: SHANGHAI_FIVE_FOUR_EDITION,
    grade: 7,
    band: "初中",
    volume: "七年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: SHANGHAI_GRADE_7_LOWER_ASSET,
        offset: 7,
    },
    printed_entries: &[(144, 42), (145, 48), (146, 16)],
};

const SHANGHAI_LOWER_GRADE_9_2013_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "沪教版五四学制九下（2013年审定）",
    edition: "沪教版初中英语（五四学制·2013年审定）",
    grade: 9,
    band: "初中",
    volume: "九年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: SHANGHAI_GRADE_9_LOWER_2013_ASSET,
        offset: 10,
    },
    printed_entries: &[(107, 48), (108, 41)],
};

const JIJIAO_UPPER_GRADE_7_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "冀教版七上",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 7,
    band: "初中",
    volume: "七年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: JIJIAO_GRADE_7_UPPER_ASSET,
        offset: 7,
    },
    printed_entries: &[(151, 34), (152, 36), (153, 36)],
};

const JIJIAO_LOWER_GRADE_7_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "冀教版七下",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 7,
    band: "初中",
    volume: "七年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: JIJIAO_GRADE_7_LOWER_ASSET,
        offset: 7,
    },
    printed_entries: &[(161, 64), (162, 42)],
};

const JIJIAO_UPPER_GRADE_9_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "冀教版九上",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 9,
    band: "初中",
    volume: "九年级上册",
    pages: VerbPageSource::EducationPlatform {
        asset: JIJIAO_GRADE_9_UPPER_ASSET,
        offset: 6,
    },
    printed_entries: &[(141, 64), (142, 42)],
};

const JIJIAO_LOWER_GRADE_8_VERBS: VerbAppendixBook = VerbAppendixBook {
    label: "冀教版八下",
    edition: JIJIAO_JUNIOR_EDITION,
    grade: 8,
    band: "初中",
    volume: "八年级下册",
    pages: VerbPageSource::EducationPlatform {
        asset: JIJIAO_GRADE_8_LOWER_ASSET,
        offset: 7,
    },
    printed_entries: &[(169, 64), (170, 42)],
};

fn audit_jijiao_upper_grade_8_verbs(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<AppendixLevel> {
    let book = VerbAppendixBook {
        label: "冀教版八上",
        edition: JIJIAO_JUNIOR_EDITION,
        grade: 8,
        band: "初中",
        volume: "八年级上册",
        pages: VerbPageSource::EducationPlatform {
            asset: JIJIAO_GRADE_8_UPPER_ASSET,
            offset: 7,
        },
        printed_entries: &[(171, 64), (172, 42)],
    };
    let mut inventory: FltrpVerbInventory = serde_json::from_str(SHANGHAI_GRADE_7_LOWER_VERB_INDEX)
        .context("读取冀教版八上复用的动词形式")?;
    inventory.pages = book
        .printed_entries
        .iter()
        .map(|&(page, _)| {
            let image = page + 7;
            (
                page,
                format!(
                    "https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/{JIJIAO_GRADE_8_UPPER_ASSET}/transcode/image/{image}.jpg"
                ),
            )
        })
        .collect();
    for (term, forms) in &mut inventory.verbs {
        forms.page = if term.as_str() <= "pay" { 171 } else { 172 };
    }
    inventory.verbs.get_mut("be").context("缺少 be")?.base = vec!["be".into()];
    inventory.verbs.get_mut("must").context("缺少 must")?.past = vec!["must".into()];
    audit_verb_inventory_rows(graph, terms, &book, &inventory)
}

const SHANGHAI_OTHER_VERB_BOOKS: [VerbAppendixBook; 4] = [
    VerbAppendixBook {
        label: "沪教版五四学制七上",
        volume: "七年级上册",
        pages: VerbPageSource::EducationPlatform {
            asset: SHANGHAI_GRADE_7_UPPER_ASSET,
            offset: 9,
        },
        printed_entries: &[(157, 42), (158, 48), (159, 16)],
        ..SHANGHAI_GRADE_7_LOWER_VERBS
    },
    VerbAppendixBook {
        label: "沪教版五四学制八上",
        grade: 8,
        volume: "八年级上册",
        pages: VerbPageSource::EducationPlatform {
            asset: SHANGHAI_GRADE_8_UPPER_ASSET,
            offset: 7,
        },
        printed_entries: &[(151, 46), (152, 48), (153, 12)],
        ..SHANGHAI_GRADE_7_LOWER_VERBS
    },
    VerbAppendixBook {
        label: "沪教版五四学制八下",
        grade: 8,
        volume: "八年级下册",
        pages: VerbPageSource::EducationPlatform {
            asset: SHANGHAI_GRADE_8_LOWER_ASSET,
            offset: 7,
        },
        printed_entries: &[(143, 42), (144, 48), (145, 16)],
        ..SHANGHAI_GRADE_7_LOWER_VERBS
    },
    VerbAppendixBook {
        label: "沪教版五四学制九上",
        grade: 9,
        volume: "九年级上册",
        pages: VerbPageSource::EducationPlatform {
            asset: SHANGHAI_GRADE_9_UPPER_ASSET,
            offset: 7,
        },
        printed_entries: &[(147, 44), (148, 48), (149, 14)],
        ..SHANGHAI_GRADE_7_LOWER_VERBS
    },
];

#[derive(Deserialize)]
struct ShanghaiVerbPage {
    image: String,
    first: String,
    last: String,
}

fn audit_shanghai_verb_pages(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    index: &str,
) -> Result<BTreeMap<&'static str, AppendixLevel>> {
    let mut books: BTreeMap<String, BTreeMap<u16, ShanghaiVerbPage>> =
        serde_json::from_str(index).context("读取沪教版不规则动词分册原页索引")?;
    let shared: FltrpVerbInventory = serde_json::from_str(SHANGHAI_GRADE_7_LOWER_VERB_INDEX)
        .context("读取沪教版不规则动词共有词形")?;
    ensure!(
        books.len() == SHANGHAI_OTHER_VERB_BOOKS.len(),
        "沪教版不规则动词分册数不符"
    );
    let mut reports = BTreeMap::new();
    for book in &SHANGHAI_OTHER_VERB_BOOKS {
        let label = book.label;
        let printed = books
            .remove(book.volume)
            .with_context(|| format!("{label}未登记不规则动词附录"))?;
        let mut inventory = FltrpVerbInventory {
            pages: BTreeMap::new(),
            verbs: BTreeMap::new(),
        };
        for (page, range) in printed {
            ensure!(
                range.first <= range.last
                    && shared.verbs.contains_key(&range.first)
                    && shared.verbs.contains_key(&range.last),
                "{label}第 {page} 页的动词首尾词项无效"
            );
            for (term, forms) in shared.verbs.range(range.first..=range.last) {
                let mut forms = forms.clone();
                forms.page = page;
                ensure!(
                    inventory.verbs.insert(term.clone(), forms).is_none(),
                    "{label}第 {page} 页重复登记动词 {term}"
                );
            }
            inventory.pages.insert(page, range.image);
        }
        ensure!(
            inventory.verbs.keys().eq(shared.verbs.keys()),
            "{label}不规则动词分册范围缺词"
        );
        reports.insert(
            book.volume,
            audit_verb_inventory_rows(graph, terms, book, &inventory)?,
        );
    }
    Ok(reports)
}

fn audit_fltrp_indexed_verbs(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &IndexedAppendixBook,
    verbs_json: &str,
) -> Result<AppendixLevel> {
    audit_verb_inventory(
        graph,
        terms,
        &VerbAppendixBook {
            label: book.label,
            edition: book.edition,
            grade: book.grade,
            band: "初中",
            volume: book.volume,
            pages: VerbPageSource::EducationPlatform {
                asset: book.asset,
                offset: book.page_offset,
            },
            printed_entries: &[(152, 23), (153, 24), (154, 24), (155, 24), (156, 11)],
        },
        verbs_json,
    )
}

fn audit_verb_inventory(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &VerbAppendixBook,
    verbs_json: &str,
) -> Result<AppendixLevel> {
    let inventory: FltrpVerbInventory = serde_json::from_str(verbs_json)
        .with_context(|| format!("读取{}不规则动词原页索引", book.label))?;
    audit_verb_inventory_rows(graph, terms, book, &inventory)
}

fn audit_verb_inventory_rows(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    book: &VerbAppendixBook,
    inventory: &FltrpVerbInventory,
) -> Result<AppendixLevel> {
    let label = book.label;
    let expected: usize = book.printed_entries.iter().map(|(_, count)| count).sum();
    ensure!(
        inventory.verbs.len() == expected
            && inventory
                .pages
                .keys()
                .eq(book.printed_entries.iter().map(|(page, _)| page)),
        "{label}附录不规则动词的原页范围或总数不符（be 合并两行）"
    );
    for (&page, reference) in &inventory.pages {
        ensure!(
            book.pages.matches(page, reference),
            "{label}不规则动词第 {page} 页原图定位无效"
        );
    }
    for (term, row) in &inventory.verbs {
        let modal = matches!(term.as_str(), "can" | "may" | "must" | "shall" | "will");
        ensure!(
            valid_form(term)
                && inventory.pages.contains_key(&row.page)
                && !row.base.is_empty()
                && !row.past.is_empty()
                && row.participle.is_empty() == modal
                && [&row.base, &row.past, &row.participle].iter().all(|forms| {
                    forms.iter().all(|form| valid_form(form))
                        && forms.iter().collect::<BTreeSet<_>>().len() == forms.len()
                }),
            "{label}动词 {term} 的三栏词形或印刷页无效"
        );
    }

    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != book.edition
                || scope.volume != book.volume
                || scope.unit.as_deref() != Some(FLTRP_IRREGULAR_VERBS)
            {
                continue;
            }
            let term = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix("动词 · "))
                .with_context(|| format!("{label}附录缺少动词原形"))?;
            let row = inventory
                .verbs
                .get(term)
                .with_context(|| format!("{label}动词 {term} 未登记原页"))?;
            ensure!(seen.insert(term), "{label}动词重复登记 {term}");
            ensure!(
                scope.grade == Some(book.grade)
                    && scope.reference.as_ref() == inventory.pages.get(&row.page)
                    && scope.band.as_deref().unwrap_or(&topic.band) == book.band
                    && topic.source == "en-comp-2025"
                    && scope.diagnostic_questions.len() == 2,
                "{label}动词 {term} 的年级、课标、原页或两类题组不符"
            );
            audit_scope_pair(graph, terms, term, topic, scope)?;
            if matches!(book.pages, VerbPageSource::PepGradeNineLowerScans) {
                ensure!(
                    scope.reader.as_deref() == Some(PEP_GRADE_9_LOWER_READER),
                    "{label}动词 {term} 的公开书影出处不符"
                );
            }
            let answers: Vec<_> = scope
                .diagnostic_questions
                .iter()
                .flat_map(|id| match &graph.questions[id].key {
                    AnswerKey::Choice { options, correct } => &options[*correct..=*correct],
                    AnswerKey::Text { accepted, .. } => accepted.as_slice(),
                    AnswerKey::Number { .. } => &[],
                })
                .collect();
            for form in row.base.iter().chain(&row.past).chain(&row.participle) {
                ensure!(
                    answers.iter().any(|answer| contains_form(answer, form)),
                    "{label}动词 {term} 的正确答案缺少词形 {form}"
                );
            }
            *by_printed_page.entry(row.page).or_default() += 1;
        }
    }
    ensure!(
        seen.len() == inventory.verbs.len()
            && by_printed_page
                .iter()
                .map(|(&page, &count)| (page, count))
                .eq(book.printed_entries.iter().copied()),
        "{label}附录仍有不规则动词缺少逐项筛选和词形题证"
    );
    Ok(AppendixLevel {
        expected: inventory.verbs.len(),
        with_pair: seen.len(),
        by_printed_page,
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
        inventory.review.len() == 1600
            && inventory.required.len() == 502
            && inventory.selective_required.len() == 997,
        "高中英语附录 2 词项数须与表内标记一致"
    );
    ensure!(
        inventory
            .review
            .keys()
            .all(|term| !inventory.required.contains_key(term)
                && !inventory.selective_required.contains_key(term))
            && inventory
                .required
                .keys()
                .all(|term| !inventory.selective_required.contains_key(term)),
        "高中英语附录 2 同一词目重复列入不同课程"
    );
    ensure!(
        inventory
            .review
            .iter()
            .chain(&inventory.required)
            .chain(&inventory.selective_required)
            .all(|(term, page)| valid_form(term) && (73..=129).contains(page)),
        "高中英语附录 2 词形或印刷页码无效"
    );
    let compulsory: BTreeSet<_> = graph
        .topics
        .values()
        .flat_map(|topic| &topic.editions)
        .filter(|scope| {
            scope.name == COMPULSORY_EDITION
                && matches!(
                    scope.volume.as_str(),
                    "附录3 · 二级词汇" | "附录3 · 三级词汇"
                )
        })
        .filter_map(|scope| scope.chapter.as_deref())
        .collect();
    ensure!(
        inventory.review.keys().map(String::as_str).eq(compulsory),
        "高中英语附录 2 无星复习词须对应义教附录 3 的全部主词目"
    );
    ensure!(
        inventory.review_printed_forms.len() == 7
            && inventory.review_printed_forms.iter().all(|(term, form)| {
                inventory.review.contains_key(term) && term != form && valid_form(form)
            }),
        "高中英语附录 2 无星复习词的原书词形对照无效"
    );
    let mut review = AppendixLevel {
        expected: inventory.review.len(),
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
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
    ensure!(
        inventory.country_names.len() == 56,
        "高中英语附录 2 国家名称须与参考附表的 56 行一致"
    );
    let mut country_names = AppendixLevel {
        expected: inventory.country_names.len(),
        with_pair: 0,
        by_printed_page: BTreeMap::new(),
    };
    let mut seen = BTreeSet::new();
    for topic in graph.topics.values() {
        for scope in &topic.editions {
            if scope.name != SENIOR_EDITION {
                continue;
            }
            if scope.volume == SENIOR_COUNTRY_NAMES {
                let name = scope
                    .chapter
                    .as_deref()
                    .context("高中英语附录 2 国家名称定位缺少国名")?;
                ensure!(seen.insert(name), "高中英语附录 2 国家名称重复 {name}");
                let row = inventory
                    .country_names
                    .get(name)
                    .with_context(|| format!("高中英语附录 2 国家名称不在参考附表 {name}"))?;
                ensure!(
                    (130..=132).contains(&row.printed_page),
                    "高中英语附录 2 国家名称原页无效 {name}"
                );
                check_senior_placement(topic, scope, name, &inventory.pdf, row.printed_page)?;
                audit_country_pair(graph, terms, name, topic, scope, row)?;
                country_names.with_pair += 1;
                *country_names
                    .by_printed_page
                    .entry(row.printed_page)
                    .or_default() += 1;
                continue;
            }
            let (expected, coverage) = match scope.volume.as_str() {
                SENIOR_REVIEW_VOCABULARY => (&inventory.review, &mut review),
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
            check_senior_placement(topic, scope, term, &inventory.pdf, page)?;
            audit_scope_pair(graph, terms, term, topic, scope)?;
            coverage.with_pair += 1;
            *coverage.by_printed_page.entry(page).or_default() += 1;
        }
    }
    Ok(SeniorAppendix {
        review,
        required,
        selective_required,
        country_names,
    })
}

fn check_senior_placement(
    topic: &Topic,
    scope: &Edition,
    name: &str,
    pdf: &str,
    page: u16,
) -> Result<()> {
    ensure!(
        scope.grade_range == Some([10, 12]) && topic.band == "高中",
        "高中英语附录 2 词目年级不符 {name}"
    );
    let reference = format!("{pdf}#page={}", page + 3);
    ensure!(
        scope.reference.as_deref() == Some(&reference),
        "高中英语附录 2 原页不符 {name}"
    );
    Ok(())
}

fn audit_country_pair(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
    name: &str,
    topic: &Topic,
    scope: &Edition,
    row: &CountryName,
) -> Result<()> {
    let [basic, transfer] = scope.diagnostic_questions.as_slice() else {
        anyhow::bail!("国家名称 {name} 需要一道基础题和一道迁移题");
    };
    for (id, is_transfer) in [(basic, false), (transfer, true)] {
        ensure!(
            graph.questions.get(id).is_some_and(|question| {
                question.topic == topic.id && !question.preview && question.transfer == is_transfer
            }),
            "国家名称 {name} 的专项题型或知识点不符 {id}"
        );
    }
    ensure!(
        !row.country.is_empty() && !row.person.is_empty(),
        "国家名称 {name} 缺少国名或居民称谓"
    );
    let matches = |form: &str, id: &str| {
        terms.get(form).is_some_and(|refs| {
            refs.iter().any(|evidence| {
                evidence.question == id && evidence.topic == topic.id && evidence.assesses_term
            })
        })
    };
    ensure!(
        row.country
            .iter()
            .chain(&row.person)
            .all(|form| matches(form, basic)),
        "国家名称 {name} 缺少国名或居民称谓的基础题证"
    );
    ensure!(
        matches(&row.adjective, transfer),
        "国家名称 {name} 缺少相关形容词的迁移题证"
    );
    Ok(())
}

fn audit_jijiao_grade7_primary_words(
    graph: &Catalog,
    terms: &BTreeMap<String, Vec<Evidence>>,
) -> Result<AppendixLevel> {
    let inventory: BTreeMap<String, u16> = serde_json::from_str(include_str!(
        "../content/textbooks/english-junior-jijiao-grade7-upper-primary-words.json"
    ))?;
    let expected_pages = BTreeMap::from([
        (154, 79),
        (155, 77),
        (156, 74),
        (157, 74),
        (158, 76),
        (159, 76),
        (160, 48),
    ]);
    let mut seen = BTreeSet::new();
    let mut by_printed_page = BTreeMap::new();
    for topic in graph.topics.values() {
        for scope in topic.editions.iter().filter(|scope| {
            scope.name == JIJIAO_JUNIOR_EDITION
                && scope.volume == "七年级上册"
                && scope.unit.as_deref() == Some("附录小学复现词")
        }) {
            let term = scope
                .chapter
                .as_deref()
                .and_then(|chapter| chapter.strip_prefix("小学复现词 · "))
                .context("冀教版七上小学复现词缺词头")?;
            let &page = inventory
                .get(term)
                .with_context(|| format!("冀教版七上小学复现词 {term} 缺原页记录"))?;
            ensure!(
                expected_pages.contains_key(&page)
                    && seen.insert(term)
                    && scope.grade == Some(7)
                    && scope.grade_range.is_none()
                    && scope.band.as_deref() == Some("初中")
                    && scope.reference.as_deref().is_some_and(|reference| {
                        matches_textbook_image(JIJIAO_GRADE_7_UPPER_ASSET, page + 7, reference)
                    }),
                "冀教版七上小学复现词 {term} 的原页或选练入口不符"
            );
            audit_scope_pair(graph, terms, &term.to_lowercase(), topic, scope)?;
            *by_printed_page.entry(page).or_default() += 1;
        }
    }
    ensure!(
        by_printed_page == expected_pages && seen.len() == inventory.len(),
        "冀教版七上小学复现词的词项或逐页计数不符"
    );
    Ok(AppendixLevel {
        expected: inventory.len(),
        with_pair: seen.len(),
        by_printed_page,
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
            if scope.name != COMPULSORY_EDITION {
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
    form.chars().any(is_latin_letter)
        && form.split(' ').all(|word| {
            !word.is_empty()
                && (word.chars().all(|letter| letter.is_ascii_digit())
                    || (word.chars().any(is_latin_letter)
                        && word.chars().all(|letter| {
                            is_latin_letter(letter)
                                || letter.is_ascii_digit()
                                || matches!(letter, '\'' | '’' | '-' | '.' | '/')
                        })))
        })
}

fn contains_form(text: &str, form: &str) -> bool {
    fn normalized(text: &str) -> String {
        text.nfc()
            .flat_map(char::to_lowercase)
            .map(|letter| if letter == '’' { '\'' } else { letter })
            .collect()
    }
    fn tokens(text: &str, keep_digits: bool) -> impl Iterator<Item = &str> {
        text.split(move |c: char| {
            !(is_latin_letter(c) || matches!(c, '\'' | '-') || keep_digits && c.is_ascii_digit())
        })
        .map(|token| token.trim_matches(['\'', '-']))
        .filter(move |token| {
            token.chars().any(is_latin_letter)
                || (keep_digits && !token.is_empty() && token.chars().all(|c| c.is_ascii_digit()))
        })
    }
    let form = normalized(form);
    let text = normalized(text);
    let keep_digits = form.chars().any(|letter| letter.is_ascii_digit());
    let needle: Vec<_> = tokens(&form, keep_digits).collect();
    let haystack: Vec<_> = tokens(&text, keep_digits).collect();
    !needle.is_empty()
        && haystack
            .windows(needle.len())
            .any(|window| window == needle)
}

#[cfg(test)]
mod tests {
    use std::collections::BTreeMap;

    use super::{
        Catalog, FLTRP_54_GRADE_9, FLTRP_LOWER_GRADE_8, FLTRP_LOWER_GRADE_8_VERBS,
        FLTRP_UPPER_GRADE_9, audit, audit_appendix, audit_fltrp_indexed_verbs,
        audit_fltrp_lower_grade_7, audit_fltrp_upper_grade_7, audit_fltrp_upper_grade_8,
        audit_indexed_lexicon, audit_senior_appendix, contains_form, valid_form,
    };

    #[test]
    fn shanghai_grade_six_upper_reference_covers_all_printed_cardinal_forms() {
        let graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_upper_grade_6_reference;
        assert_eq!(appendix.with_pair, 124);
        assert_eq!(appendix.by_printed_page[&148], 6);
        assert_eq!(appendix.by_printed_page[&149], 19);

        let answers: Vec<_> = graph
            .topics
            .values()
            .flat_map(|topic| &topic.editions)
            .filter(|scope| {
                scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                    && scope.volume == "六年级上册"
                    && scope.unit.as_deref() == Some("附录数词")
            })
            .flat_map(|scope| &scope.diagnostic_questions)
            .flat_map(|id| match &graph.questions[id].key {
                super::AnswerKey::Choice { options, correct } => &options[*correct..=*correct],
                super::AnswerKey::Text { accepted, .. } => accepted.as_slice(),
                super::AnswerKey::Number { .. } => &[],
            })
            .collect();
        for form in [
            "zero",
            "one",
            "two",
            "three",
            "four",
            "five",
            "six",
            "seven",
            "eight",
            "nine",
            "ten",
            "eleven",
            "twelve",
            "thirteen",
            "fourteen",
            "fifteen",
            "sixteen",
            "seventeen",
            "eighteen",
            "nineteen",
            "twenty",
            "twenty-one",
            "thirty",
            "thirty-three",
            "forty",
            "fifty",
            "sixty",
            "seventy",
            "eighty",
            "ninety",
            "one hundred",
        ] {
            assert!(
                answers.iter().any(|answer| contains_form(answer, form)),
                "六上第 148 页缺少数词题证 {form}"
            );
        }
    }

    #[test]
    fn grade_eight_appendix_requires_every_proper_name_at_its_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_upper_grade_8.with_pair, 386);
        assert_eq!(report.fltrp_upper_grade_8.by_printed_page[&139], 40);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::FLTRP_JUNIOR_EDITION
                    && scope.volume == "八年级上册"
                    && scope.chapter.as_deref() == Some("词项 · Mount Vesuvius")
            })
            .unwrap();
        scope.diagnostic_questions.pop();
        assert!(
            audit_fltrp_upper_grade_8(&graph, &report.terms)
                .is_err_and(|err| err.to_string().contains("mount vesuvius"))
        );
    }

    #[test]
    fn alphanumeric_vocabulary_preserves_digits_in_form_comparisons() {
        assert!(valid_form("3-D"));
        assert!(!valid_form("345"));
        assert!(valid_form("the 24 Solar Terms"));
        assert!(!valid_form("24 /"));
        assert!(contains_form("Use a 3-D model.", "3-d"));
        assert!(!contains_form("Use a 2-D illustration.", "3-D"));
        assert!(!contains_form("Use a 13-D illustration.", "3-D"));
        assert!(contains_form("A 2.4-kilometre walk.", "kilometre"));
        assert!(contains_form(
            "Compare the 24 Solar Terms.",
            "the 24 Solar Terms"
        ));
        assert!(!contains_form(
            "Compare the 12 Solar Terms.",
            "the 24 Solar Terms"
        ));
        assert!(!contains_form(
            "Compare the Solar Terms.",
            "the 24 Solar Terms"
        ));
    }

    #[test]
    fn grade_eight_lower_alphabetical_entry_requires_the_original_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_lower_grade_8.lexicon.words.with_pair, 257);
        assert_eq!(
            report.fltrp_lower_grade_8.lexicon.alphabetical_references,
            211
        );
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.volume == "八年级下册"
                    && scope.chapter.as_deref() == Some("字母表 · teamwork")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_ref()
            .map(|url| url.replace("152.jpg", "153.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, &FLTRP_LOWER_GRADE_8)
                .is_err_and(|err| err.to_string().contains("原页不符 teamwork"))
        );
    }

    #[test]
    fn grade_eight_lower_must_requires_the_textbooks_past_obligation_form() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_lower_grade_8.verbs.with_pair, 106);
        assert_eq!(report.fltrp_lower_grade_8.verbs.by_printed_page[&152], 23);
        for question in graph
            .questions
            .values_mut()
            .filter(|q| q.id.contains(".fltrp8-lower-verb-must-"))
        {
            if let super::AnswerKey::Choice { options, correct } = &mut question.key {
                options[*correct] = options[*correct].replace("had to", "must");
            }
        }
        assert!(
            audit_fltrp_indexed_verbs(
                &graph,
                &report.terms,
                &FLTRP_LOWER_GRADE_8,
                FLTRP_LOWER_GRADE_8_VERBS
            )
            .is_err_and(|err| err.to_string().contains("正确答案缺少词形 had to"))
        );
    }

    #[test]
    fn grade_eight_upper_verb_pair_requires_the_upper_volume_source() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_upper_grade_8_verbs.with_pair, 106);
        assert_eq!(report.fltrp_upper_grade_8_verbs.by_printed_page[&156], 11);
        let book = &super::FLTRP_UPPER_GRADE_8;
        let topic = graph
            .topics
            .get_mut("english.irregular-verb-forms-in-three-positions")
            .unwrap();
        let lower_reference = topic
            .editions
            .iter()
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == FLTRP_LOWER_GRADE_8.volume
                    && scope.chapter.as_deref() == Some("动词 · write")
            })
            .unwrap()
            .reference
            .clone();
        let upper_scope = topic
            .editions
            .iter_mut()
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("动词 · write")
            })
            .unwrap();
        upper_scope.reference = lower_reference;
        assert!(
            audit_fltrp_indexed_verbs(
                &graph,
                &report.terms,
                book,
                super::FLTRP_UPPER_GRADE_8_VERBS
            )
            .is_err_and(|err| err
                .to_string()
                .contains("动词 write 的年级、课标、原页或两类题组不符"))
        );
    }

    #[test]
    fn pep_three_upper_keeps_both_uses_printed_on_the_same_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.pep_upper_grade_3_words.words.with_pair, 107);
        assert_eq!(
            report.pep_upper_grade_3_words.words.by_printed_page[&84],
            55
        );

        let book = &super::PEP_UPPER_GRADE_3_WORDS;
        let topic = graph
            .topics
            .get_mut("english.colour-noun-label-correct-object")
            .unwrap();
        topic.editions.retain(|scope| {
            scope.volume != book.volume
                || scope.chapter.as_deref() != Some("词项 · orange · Unit 5")
        });
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|e| e.to_string().contains("缺少相同题组的 Unit 5 定位 orange"))
        );
    }

    #[test]
    fn pep_three_lower_checks_the_scan_page_and_surrounding_platform_images() {
        let book = &super::PEP_LOWER_GRADE_3_WORDS;
        assert!(book.matches_reference(84, &crate::catalog::pep_three_lower_page_url(84)));
        assert!(book.matches_reference(85, &crate::catalog::pep_three_lower_page_url(85)));
        assert!(book.matches_reference(86, &crate::catalog::pep_three_lower_page_url(86)));
        assert!(!book.matches_reference(85, &crate::catalog::pep_three_lower_page_url(87)));
        let graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.pep_lower_grade_3_words.words.with_pair, 115);
        assert_eq!(report.pep_lower_grade_3_words.alphabetical_references, 115);
    }

    #[test]
    fn pep_four_upper_requires_the_second_printed_use_of_cook() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let words = &report.pep_upper_grade_4_words;
        assert_eq!(words.words.with_pair, 109);
        assert_eq!(words.words.by_printed_page[&81], 52);
        assert_eq!(words.alphabetical_references, 109);

        let book = &super::PEP_UPPER_GRADE_4_WORDS;
        let topic = graph
            .topics
            .get_mut("english.community-job-match-action-service")
            .unwrap();
        topic.editions.retain(|scope| {
            scope.volume != book.volume || scope.chapter.as_deref() != Some("词项 · cook · Unit 4")
        });
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book).is_err_and(|error| error
                .to_string()
                .contains("缺少相同题组的 Unit 4 定位 cook"))
        );
    }

    #[test]
    fn pep_four_lower_keeps_numerals_out_of_the_alphabetical_index() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let words = &report.pep_lower_grade_4_words;
        assert_eq!(words.words.with_pair, 139);
        assert_eq!(words.words.by_printed_page[&82], 49);
        assert_eq!(words.alphabetical_references, 111);

        let book = &super::PEP_LOWER_GRADE_4_WORDS;
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("词项 · forty")
            })
            .unwrap();
        scope.unit = Some(super::FLTRP_ALPHABETICAL.into());
        scope.chapter = Some("字母表 · forty".into());
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|err| err.to_string().contains("缺少 forty 的 A–Z 原页"))
        );
    }

    #[test]
    fn pep_five_upper_word_index_checks_the_alphabetical_only_entry() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let words = &report.pep_upper_grade_5_words;
        assert_eq!(words.words.with_pair, 120);
        assert_eq!(words.words.by_printed_page[&83], 1);
        assert_eq!(words.alphabetical_references, 120);

        let topic = graph
            .topics
            .get_mut("english.use-illustrated-dictionary-find-context-sense")
            .unwrap();
        topic.editions.retain(|scope| {
            scope.volume != "五年级上册" || scope.chapter.as_deref() != Some("字母表 · everything")
        });
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, &super::PEP_UPPER_GRADE_5_WORDS)
                .is_err_and(|err| err.to_string().contains("词项缺少 A–Z 题组 everything"))
        );
    }

    #[test]
    fn pep_five_lower_word_index_rejects_the_wrong_pdf_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let words = &report.pep_lower_grade_5_words;
        assert_eq!(words.words.with_pair, 141);
        assert_eq!(words.words.by_printed_page[&84], 6);
        assert_eq!(words.alphabetical_references, 141);

        let book = &super::PEP_LOWER_GRADE_5_WORDS;
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("词项 · May")
            })
            .unwrap();
        scope.reference = Some(format!("{}#page=87", book.asset));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|err| err.to_string().contains("原页不符 May"))
        );
    }

    #[test]
    fn pep_six_upper_word_index_keeps_both_printed_uses_of_run() {
        let graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.pep_upper_grade_6_words.words.with_pair, 143);
        assert_eq!(report.pep_upper_grade_6_words.alphabetical_references, 143);

        let mut locations = BTreeMap::new();
        for topic in graph.topics.values() {
            for scope in &topic.editions {
                if scope.name != super::PEP_PRIMARY_EDITION || scope.volume != "六年级上册" {
                    continue;
                }
                let image = match scope.chapter.as_deref() {
                    Some("词项 · run") => 87,
                    Some("词项 · run · Unit 6") => 88,
                    Some("字母表 · run") => 92,
                    _ => continue,
                };
                assert!(
                    scope
                        .reference
                        .as_deref()
                        .unwrap()
                        .ends_with(&format!("/{image}.jpg"))
                );
                assert!(
                    locations
                        .insert(image, &scope.diagnostic_questions)
                        .is_none()
                );
            }
        }
        assert_eq!(locations.len(), 3);
        assert!(locations.values().all(|pair| *pair == locations[&87]));
    }

    #[test]
    fn pep_six_upper_checks_the_book_page_and_both_past_forms() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.pep_upper_grade_6_verbs.with_pair, 47);
        assert_eq!(report.pep_upper_grade_6_verbs.by_printed_page[&92], 47);

        let question = graph
            .questions
            .get_mut("english.use-a-past-form-or-did-to-talk-about-completed-events.past-learn-variants-transfer")
            .unwrap();
        let crate::catalog::AnswerKey::Text { accepted, .. } = &mut question.key else {
            panic!("learn must accept both past forms in a typed answer");
        };
        accepted.retain(|form| form != "learnt");
        let Err(error) = super::audit_past_inventory(
            &graph,
            &report.terms,
            &super::PEP_UPPER_GRADE_6_PAST_VERBS,
            include_str!("../content/textbooks/english-primary-pep-grade6-upper-verbs.json"),
        ) else {
            panic!("audit accepted one past form for learn");
        };
        assert!(
            error
                .to_string()
                .contains("动词 learn 缺少登记的过去式题证")
        );
    }

    #[test]
    fn pep_nine_lower_word_index_requires_its_printed_page_and_unit_pair() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.pep_lower_grade_9_words.words.with_pair, 248);
        assert_eq!(report.pep_lower_grade_9_words.words.by_printed_page[&93], 4);
        assert_eq!(report.pep_lower_grade_9_words.alphabetical_references, 207);
        assert_eq!(report.pep_lower_grade_9_verbs.with_pair, 101);
        assert_eq!(report.pep_lower_grade_9_verbs.by_printed_page[&102], 20);

        let topic = graph
            .topics
            .values_mut()
            .find(|topic| {
                topic.editions.iter().any(|scope| {
                    scope.name == super::PEP_GRADE_9_EDITION
                        && scope.volume == super::PEP_GRADE_9_LOWER
                        && scope.chapter.as_deref() == Some("字母表 · lantern")
                })
            })
            .unwrap();
        let original_unit_reference = topic
            .editions
            .iter()
            .find(|scope| {
                scope.name == super::PEP_GRADE_9_EDITION
                    && scope.volume == super::PEP_GRADE_9_LOWER
                    && scope.chapter.as_deref() == Some("词项 · lantern")
            })
            .unwrap()
            .reference
            .clone();
        let alphabetical_scope = topic
            .editions
            .iter_mut()
            .find(|scope| {
                scope.name == super::PEP_GRADE_9_EDITION
                    && scope.volume == super::PEP_GRADE_9_LOWER
                    && scope.chapter.as_deref() == Some("字母表 · lantern")
            })
            .unwrap();
        alphabetical_scope.reference = original_unit_reference;
        let failure = super::audit_pep_lower_grade_9_words(&graph, &report.terms);
        assert!(failure.is_err_and(|error| error.to_string().contains("lantern")));
    }

    #[test]
    fn grade_nine_upper_alphabetical_entry_requires_basic_then_transfer() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_upper_grade_9.lexicon.words.with_pair, 253);
        assert_eq!(
            report.fltrp_upper_grade_9.lexicon.alphabetical_references,
            236
        );
        assert_eq!(report.fltrp_upper_grade_9.verbs.with_pair, 106);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.volume == "九年级上册" && scope.chapter.as_deref() == Some("字母表 · post")
            })
            .unwrap();
        scope.diagnostic_questions.swap(0, 1);
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, &FLTRP_UPPER_GRADE_9)
                .is_err_and(|err| err.to_string().contains("专项题型不符"))
        );
    }

    #[test]
    fn five_four_grade_six_appendix_requires_junior_school_placement() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.fltrp_54_lower_grade_6;
        assert_eq!(appendix.words.with_pair, 401);
        assert_eq!(appendix.alphabetical_references, 345);
        let book = &super::FLTRP_54_LOWER_GRADE_6;
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("词项 · quarter")
            })
            .unwrap();
        scope.band = Some("小学".into());
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book).is_err_and(|err| err
                .to_string()
                .contains("年级、课标、分组或原页不符 quarter"))
        );
    }

    #[test]
    fn five_four_grade_six_upper_alphabetical_entry_requires_its_own_volume() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_54_upper_grade_6.words.with_pair, 430);
        assert_eq!(report.fltrp_54_upper_grade_6.alphabetical_references, 364);
        let book = &super::FLTRP_54_UPPER_GRADE_6;
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · shower")
            })
            .unwrap();
        scope.volume = super::FLTRP_54_LOWER_GRADE_6.volume.into();
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|err| err.to_string().contains("缺少相同题组的 A–Z 定位 shower"))
        );
    }

    #[test]
    fn five_four_grade_seven_alphabetical_entry_requires_its_own_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::FLTRP_54_UPPER_GRADE_7;
        assert_eq!(report.fltrp_54_upper_grade_7.words.with_pair, 443);
        assert_eq!(report.fltrp_54_upper_grade_7.alphabetical_references, 375);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · frame")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|reference| reference.replace("/129.jpg", "/117.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|err| err.to_string().contains("年级、课标、分组或原页不符 frame"))
        );
    }

    #[test]
    fn five_four_grade_seven_lower_index_only_word_requires_the_alphabetical_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::FLTRP_54_LOWER_GRADE_7;
        let appendix = &report.fltrp_54_lower_grade_7;
        assert_eq!(appendix.words.with_pair, 282);
        assert_eq!(appendix.alphabetical_references, 248);
        assert_eq!(appendix.words.by_printed_page[&121], 1);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · frozen")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|reference| reference.replace("/127.jpg", "/53.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book).is_err_and(|err| err
                .to_string()
                .contains("年级、课标、分组或原页不符 frozen"))
        );
    }

    #[test]
    fn five_four_grade_seven_lower_requires_the_two_printed_bear_participles() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::FLTRP_54_LOWER_GRADE_7_VERBS;
        assert_eq!(report.fltrp_54_lower_grade_7_verbs.with_pair, 105);
        assert_eq!(
            report.fltrp_54_lower_grade_7_verbs.by_printed_page[&126],
            17
        );
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("动词 · bear")
            })
            .unwrap();
        scope.diagnostic_questions = vec![
            "english.irregular-verb-forms-in-three-positions.fltrp8-lower-verb-bear-basic".into(),
            "english.irregular-verb-forms-in-three-positions.z-appendix3-bear".into(),
        ];
        let error = super::audit_verb_inventory(
            &graph,
            &report.terms,
            book,
            include_str!("../content/textbooks/english-junior-fltrp-54-grade7-lower-verbs.json"),
        )
        .err()
        .expect("the borrowed pair does not assess born");
        assert!(
            error
                .to_string()
                .contains("动词 bear 的正确答案缺少词形 born")
        );
    }

    #[test]
    fn shanghai_grade_eight_alphabetical_only_word_requires_its_own_scope() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_lower_grade_8_words;
        assert_eq!(appendix.words.with_pair, 209);
        assert_eq!(appendix.alphabetical_references, 209);
        assert_eq!(appendix.words.by_printed_page[&134], 1);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                    && scope.volume == "八年级下册"
                    && scope.chapter.as_deref() == Some("字母表 · excite")
            })
            .unwrap();
        scope.volume = "八年级上册".into();
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, &super::SHANGHAI_GRADE_8_LOWER_WORDS)
                .is_err_and(|error| error.to_string().contains("缺少 A–Z 题组 excite"))
        );
    }

    #[test]
    fn shanghai_reference_numbers_require_their_own_printed_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_lower_grade_8_reference;
        assert_eq!(appendix.with_pair, 51);
        assert_eq!(appendix.by_printed_page[&138], 35);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| scope.chapter.as_deref() == Some("数词 · 时间 · 正午与正午后半小时"))
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("149.jpg", "147.jpg"));
        assert!(
            super::audit_shanghai_reference_appendix(
                &graph,
                &report.terms,
                &super::SHANGHAI_GRADE_8_LOWER_REFERENCE,
            )
            .is_err_and(|error| error.to_string().contains("年级、课标、原页不符"))
        );
    }

    #[test]
    fn shanghai_grade_seven_upper_glossary_uses_its_separate_printed_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_7_UPPER_REFERENCE;
        let appendix = &report.shanghai_54_upper_grade_7_reference;
        assert_eq!(appendix.with_pair, 104);
        assert_eq!(appendix.by_printed_page[&151], 44);
        assert_eq!(appendix.by_printed_page[&152], 26);
        assert_eq!(appendix.by_printed_page[&156], 19);

        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("术语 · past participle")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("161.jpg", "160.jpg"));
        assert!(
            super::audit_shanghai_reference_appendix(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("原页不符 past participle"))
        );
    }

    #[test]
    fn shanghai_grade_seven_lower_percentage_requires_its_original_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_7_LOWER_REFERENCE;
        let appendix = &report.shanghai_54_lower_grade_7_reference;
        assert_eq!(appendix.with_pair, 45);
        assert_eq!(appendix.by_printed_page[&140], 28);
        assert_eq!(appendix.by_printed_page[&142], 6);

        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("数词 · 百分数 · 100% 与未填记录的区别")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("149.jpg", "150.jpg"));
        assert!(
            super::audit_shanghai_reference_appendix(&graph, &report.terms, book).is_err_and(
                |error| error
                    .to_string()
                    .contains("原页不符 百分数 · 100% 与未填记录的区别")
            )
        );
    }

    #[test]
    fn shanghai_grade_eight_upper_glossary_uses_its_own_printed_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_upper_grade_8_reference;
        assert_eq!(appendix.with_pair, 42);
        assert_eq!(appendix.by_printed_page[&146], 26);

        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                    && scope.volume == "八年级上册"
                    && scope.chapter.as_deref() == Some("术语 · linking of sounds")
            })
            .unwrap();
        assert!(
            scope
                .diagnostic_questions
                .iter()
                .all(|id| graph.questions[id].audio.is_some())
        );
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("153.jpg", "154.jpg"));
        assert!(
            super::audit_shanghai_reference_appendix(
                &graph,
                &report.terms,
                &super::SHANGHAI_GRADE_8_UPPER_REFERENCE,
            )
            .is_err_and(|error| error
                .to_string()
                .contains("年级、课标、原页不符 linking of sounds"))
        );
    }

    #[test]
    fn shanghai_grade_seven_upper_alphabetical_entry_requires_its_original_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_7_UPPER_WORDS;
        let appendix = &report.shanghai_54_upper_grade_7_words;
        assert_eq!(appendix.words.with_pair, 255);
        assert_eq!(appendix.alphabetical_references, 255);

        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · explore")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("156.jpg", "157.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("原页不符 explore"))
        );
    }

    #[test]
    fn shanghai_grade_six_upper_tie_preserves_both_unit_pages_and_the_alphabetical_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_6_UPPER_WORDS;
        let appendix = &report.shanghai_54_upper_grade_6_words;
        assert_eq!(appendix.words.with_pair, 276);
        assert_eq!(appendix.alphabetical_references, 276);

        let inventory: super::IndexedLexiconInventory =
            serde_json::from_str(book.vocabulary_json).unwrap();
        assert_eq!(inventory.words["tie"].pages, [134, 137]);

        let placement = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · tie")
            })
            .unwrap();
        placement.reference = placement
            .reference
            .as_deref()
            .map(|url| url.replace("/154.jpg", "/153.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("原页不符 tie"))
        );
    }

    #[test]
    fn shanghai_grade_six_lower_audits_its_vocab_reference_and_past_only_appendices() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let words = report.shanghai_54_lower_grade_6_words;
        assert_eq!(words.words.with_pair, 256);
        assert_eq!(words.alphabetical_references, 256);
        let reference = report.shanghai_54_lower_grade_6_reference;
        assert_eq!(
            reference.by_printed_page,
            BTreeMap::from([(130, 60), (131, 16), (132, 8), (133, 13), (134, 19)])
        );
        let verbs = report.shanghai_54_lower_grade_6_verbs;
        assert_eq!(
            verbs.by_printed_page,
            BTreeMap::from([(135, 48), (136, 50), (137, 8)])
        );

        let question = graph
            .questions
            .get_mut("english.modal-verb-past-correspondence-and-no-participle.shanghai54-g6-lower-verb-must-basic")
            .unwrap();
        let super::AnswerKey::Choice { options, correct } = &mut question.key else {
            panic!("must requires a choice that contrasts two contexts");
        };
        options[*correct] = "I had to leave early yesterday.".into();
        assert!(
            super::audit_past_inventory(
                &graph,
                &report.terms,
                &super::SHANGHAI_GRADE_6_LOWER_PAST_VERBS,
                include_str!(
                    "../content/textbooks/english-junior-shanghai-54-grade6-lower-verbs.json"
                )
            )
            .is_err_and(|err| err.to_string().contains("must 缺少登记的过去式题证"))
        );
    }

    #[test]
    fn shanghai_grade_seven_lower_alphabetical_entry_requires_its_original_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_7_LOWER_WORDS;
        let appendix = &report.shanghai_54_lower_grade_7_words;
        assert_eq!(appendix.words.with_pair, 278);
        assert_eq!(appendix.alphabetical_references, 278);
        assert_eq!(appendix.words.by_printed_page.get(&133), Some(&56));

        let placement = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · freshwater")
            })
            .unwrap();
        placement.reference = placement
            .reference
            .as_deref()
            .map(|url| url.replace("/143.jpg", "/144.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("原页不符 freshwater"))
        );
    }

    #[test]
    fn shanghai_grade_seven_lower_verb_pair_requires_both_printed_variants() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_lower_grade_7_verbs;
        assert_eq!(appendix.with_pair, 106);
        assert_eq!(appendix.by_printed_page[&145], 48);

        let book = &super::SHANGHAI_GRADE_7_LOWER_VERBS;
        let transfer = graph
            .topics
            .values()
            .flat_map(|topic| &topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("动词 · speed")
            })
            .unwrap()
            .diagnostic_questions[1]
            .clone();
        let crate::catalog::AnswerKey::Choice { options, correct } =
            &mut graph.questions.get_mut(&transfer).unwrap().key
        else {
            panic!("speed 的迁移题应能核对两种拼法");
        };
        options[*correct] = options[*correct].replace(" / speeded", "");

        assert!(
            super::audit_verb_inventory(
                &graph,
                &report.terms,
                book,
                include_str!(
                    "../content/textbooks/english-junior-shanghai-54-grade7-lower-verbs.json"
                ),
            )
            .is_err_and(|error| error.to_string().contains("缺少词形 speeded"))
        );
    }

    #[test]
    fn yilin_grade_nine_lower_keeps_both_printed_show_participles() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(
            report.yilin_lower_grade_9_2013_verbs.by_printed_page,
            BTreeMap::from([(66, 52), (67, 44)])
        );
        let prefix = "english.irregular-verb-forms-in-three-positions.yilin9-lower-2013-verb-show";
        for (suffix, expected) in [
            ("basic", "show；showed；shown / showed"),
            ("transfer", "shown / showed"),
        ] {
            let id = format!("{prefix}-{suffix}");
            let crate::catalog::AnswerKey::Choice { options, correct } =
                &mut graph.questions.get_mut(&id).unwrap().key
            else {
                panic!("show 的教材诊断题应为选择题");
            };
            assert_eq!(options[*correct], expected);
            options[*correct] = expected.replace("shown / ", "");
        }
        assert!(
            super::audit_verb_inventory(
                &graph,
                &report.terms,
                &super::YILIN_LOWER_GRADE_9_2013_VERBS,
                include_str!(
                    "../content/textbooks/english-junior-yilin-grade9-lower-2013-verbs.json"
                ),
            )
            .is_err_and(|error| error.to_string().contains("缺少词形 shown"))
        );
    }

    #[test]
    fn shanghai_verb_pages_reject_overlapping_ranges_and_another_books_image() {
        let graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(
            report.shanghai_54_additional_verb_appendices["八年级上册"].by_printed_page,
            BTreeMap::from([(151, 46), (152, 48), (153, 12)])
        );
        assert_eq!(
            report.shanghai_54_additional_verb_appendices["九年级上册"].by_printed_page,
            BTreeMap::from([(147, 44), (148, 48), (149, 14)])
        );

        let pages: serde_json::Value =
            serde_json::from_str(super::SHANGHAI_IRREGULAR_VERB_PAGES).unwrap();
        let mut overlapping = pages.clone();
        overlapping["八年级下册"]["145"]["first"] = "spread".into();
        assert!(
            super::audit_shanghai_verb_pages(&graph, &report.terms, &overlapping.to_string())
                .is_err_and(|error| error.to_string().contains("重复登记动词 spread"))
        );

        let mut wrong_image = pages.clone();
        wrong_image["九年级上册"]["147"]["image"] = pages["八年级上册"]["151"]["image"].clone();
        assert!(
            super::audit_shanghai_verb_pages(&graph, &report.terms, &wrong_image.to_string())
                .is_err_and(|error| error
                    .to_string()
                    .contains("九上不规则动词第 147 页原图定位无效"))
        );
    }

    #[test]
    fn shanghai_grade_eight_upper_alphabetical_entry_requires_basic_before_transfer() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_8_UPPER_WORDS;
        let appendix = &report.shanghai_54_upper_grade_8_words;
        assert_eq!(appendix.words.with_pair, 260);
        assert_eq!(appendix.alphabetical_references, 260);

        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · belong to sb")
            })
            .unwrap();
        scope.diagnostic_questions.swap(0, 1);
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("belong to 的专项题型不符"))
        );
    }

    #[test]
    fn shanghai_grade_nine_alphabetical_entry_requires_the_correct_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::SHANGHAI_GRADE_9_UPPER_WORDS;
        let appendix = &report.shanghai_54_upper_grade_9_words;
        assert_eq!(appendix.words.with_pair, 199);
        assert_eq!(appendix.alphabetical_references, 199);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("字母表 · pick up")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|url| url.replace("146.jpg", "148.jpg"));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book)
                .is_err_and(|error| error.to_string().contains("分组或原页不符 pick up"))
        );
    }

    #[test]
    fn shanghai_grade_nine_reference_rejects_a_borrowed_term_pair() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.shanghai_54_upper_grade_9_reference;
        assert_eq!(appendix.with_pair, 58);
        assert_eq!(appendix.by_printed_page[&142], 42);

        let topic = graph
            .topics
            .get_mut("english.atlas-index-english-place-scope-and-aliases")
            .unwrap();
        let matches_entry = |scope: &super::Edition, chapter: &str| {
            scope.name == super::SHANGHAI_FIVE_FOUR_EDITION
                && scope.volume == "九年级上册"
                && scope.chapter.as_deref() == Some(chapter)
        };
        let copenhagen = topic
            .editions
            .iter()
            .find(|scope| matches_entry(scope, "词项 · Copenhagen"))
            .unwrap()
            .diagnostic_questions
            .clone();
        let dakar = topic
            .editions
            .iter_mut()
            .find(|scope| matches_entry(scope, "词项 · Dakar"))
            .unwrap();
        dakar.diagnostic_questions = copenhagen;

        assert!(
            super::audit_shanghai_reference_appendix(
                &graph,
                &report.terms,
                &super::SHANGHAI_GRADE_9_UPPER_REFERENCE,
            )
            .is_err_and(|error| error
                .to_string()
                .contains("课标词目 dakar 缺少同知识点的专项题证"))
        );
    }

    #[test]
    fn five_four_grade_eight_words_require_five_four_source_pages() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::FLTRP_54_UPPER_GRADE_8;
        let appendix = &report.fltrp_54_upper_grade_8;
        assert_eq!(appendix.words.with_pair, 236);
        assert_eq!(appendix.words.by_printed_page[&118], 6);
        assert_eq!(appendix.alphabetical_references, 208);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == book.edition
                    && scope.volume == book.volume
                    && scope.chapter.as_deref() == Some("词项 · Pirahã")
            })
            .unwrap();
        scope.reference = scope
            .reference
            .as_deref()
            .map(|reference| reference.replace(book.asset, super::FLTRP_UPPER_GRADE_8.asset));
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, book).is_err_and(|err| err
                .to_string()
                .contains("年级、课标、分组或原页不符 Pirahã"))
        );
    }

    #[test]
    fn five_four_grade_eight_upper_requires_its_own_speed_reference() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let book = &super::FLTRP_54_UPPER_GRADE_8_VERBS;
        assert_eq!(report.fltrp_54_upper_grade_8_verbs.with_pair, 106);
        let scopes = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions);
        for scope in scopes.filter(|scope| {
            scope.name == book.edition
                && scope.volume == book.volume
                && scope.chapter.as_deref() == Some("动词 · speed")
        }) {
            scope.reference = scope
                .reference
                .as_deref()
                .map(|reference| reference.replace("/137.jpg", "/138.jpg"));
        }
        assert!(
            super::audit_verb_inventory(
                &graph,
                &report.terms,
                book,
                include_str!(
                    "../content/textbooks/english-junior-fltrp-54-grade8-upper-verbs.json"
                )
            )
            .is_err_and(|err| err
                .to_string()
                .contains("动词 speed 的年级、课标、原页或两类题组不符"))
        );
    }

    #[test]
    fn five_four_grade_seven_appendix_requires_the_printed_simple_past() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let appendix = &report.fltrp_54_upper_grade_7_verbs;
        assert_eq!(appendix.with_pair, 106);
        assert_eq!(appendix.by_printed_page[&132], 34);
        let question = graph
            .questions
            .get_mut("english.past-regular-vs-irregular.fltrp54-g7-upper-show-basic")
            .unwrap();
        if let super::AnswerKey::Choice { options, correct } = &mut question.key {
            options[*correct] = "shown".into();
        }
        assert!(
            super::audit_fltrp_54_upper_grade_7_verbs(&graph, &report.terms)
                .is_err_and(|err| err.to_string().contains("show 缺少登记的过去式题证"))
        );
    }

    #[test]
    fn five_four_grade_nine_alphabetical_entry_requires_its_own_edition() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_54_grade_9.words.with_pair, 258);
        assert_eq!(report.fltrp_54_grade_9.alphabetical_references, 205);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == FLTRP_54_GRADE_9.edition
                    && scope.chapter.as_deref() == Some("字母表 · rose")
            })
            .unwrap();
        scope.name = super::FLTRP_JUNIOR_EDITION.into();
        assert!(
            audit_indexed_lexicon(&graph, &report.terms, &FLTRP_54_GRADE_9)
                .is_err_and(|err| err.to_string().contains("缺少相同题组的 A–Z 定位 rose"))
        );
    }

    #[test]
    fn fltrp_lower_verbs_require_the_verified_copy_of_page_154() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let lower = &report.fltrp_lower_grade_7;
        assert_eq!(lower.words.with_pair, 339);
        assert_eq!(lower.verified_verbs.with_pair, 106);
        assert_eq!(lower.verified_verbs.by_printed_page[&154], 24);
        assert_eq!(lower.previous_edition_verbs.with_pair, 0);
        assert_eq!(lower.alphabetical_references, 287);
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::FLTRP_JUNIOR_EDITION
                    && scope.volume == "七年级下册"
                    && scope.chapter.as_deref() == Some("动词 · read")
            })
            .unwrap();
        scope.reference = Some("https://www.yeyulingfeng.com/wendang/91244571.html".into());
        assert!(
            audit_fltrp_lower_grade_7(&graph, &report.terms)
                .is_err_and(|err| err.to_string().contains("read 的年级、课标或出处不符"))
        );
    }

    #[test]
    fn fltrp_lower_grade_seven_requires_an_alphabetical_entry_for_the_last_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.name == super::FLTRP_JUNIOR_EDITION
                    && scope.volume == "七年级下册"
                    && scope.chapter.as_deref() == Some("字母表 · waterfall")
            })
            .unwrap();
        scope.unit = None;
        assert!(
            audit_fltrp_lower_grade_7(&graph, &report.terms).is_err_and(|err| err
                .to_string()
                .contains("缺少相同题组的 A–Z 定位 waterfall"))
        );
    }

    #[test]
    fn fltrp_word_audit_requires_every_appendix_entry_at_its_printed_page() {
        let mut graph = Catalog::embedded().unwrap();
        let report = audit(&graph).unwrap();
        assert_eq!(report.fltrp_upper_grade_7.with_pair, 331);
        assert_eq!(report.fltrp_upper_grade_7.by_printed_page[&160], 33);
        let topic = graph
            .topics
            .values_mut()
            .find(|topic| {
                topic.editions.iter().any(|scope| {
                    scope.unit.as_deref() == Some(super::FLTRP_LEXICON)
                        && scope.chapter.as_deref() == Some("词项 · Dragon Boat Festival")
                })
            })
            .unwrap();
        let topic_id = topic.id.clone();
        let index = topic
            .editions
            .iter()
            .position(|scope| scope.chapter.as_deref() == Some("词项 · Dragon Boat Festival"))
            .unwrap();
        let scope = &mut topic.editions[index];
        scope.reference = Some(
            scope
                .reference
                .as_ref()
                .unwrap()
                .replace("165.jpg", "164.jpg"),
        );
        assert!(
            audit_fltrp_upper_grade_7(&graph, &report.terms)
                .is_err_and(|e| e.to_string().contains("原页不符 Dragon Boat Festival"))
        );
        graph
            .topics
            .get_mut(&topic_id)
            .unwrap()
            .editions
            .remove(index);
        assert!(
            audit_fltrp_upper_grade_7(&graph, &report.terms)
                .is_err_and(|e| e.to_string().contains("迁移题 Dragon Boat Festival"))
        );
    }

    #[test]
    fn senior_country_scopes_cover_the_reference_pages_and_the_adjective() {
        let mut graph = Catalog::embedded().unwrap();
        let audit_result = audit(&graph).unwrap();
        let countries = &audit_result.senior_appendix_2.country_names;
        assert_eq!(countries.expected, countries.with_pair);
        assert_eq!(
            countries.by_printed_page,
            [(130, 21), (131, 23), (132, 12)].into()
        );

        let transfer = graph
            .topics
            .values()
            .flat_map(|topic| &topic.editions)
            .find(|scope| {
                scope.volume == super::SENIOR_COUNTRY_NAMES
                    && scope.chapter.as_deref() == Some("荷兰")
            })
            .unwrap()
            .diagnostic_questions[1]
            .clone();
        let scope = graph
            .topics
            .values_mut()
            .flat_map(|topic| &mut topic.editions)
            .find(|scope| {
                scope.volume == super::SENIOR_COUNTRY_NAMES
                    && scope.chapter.as_deref() == Some("丹麦")
            })
            .unwrap();
        scope.diagnostic_questions[1] = transfer;
        assert!(audit(&graph).is_err_and(|e| e.to_string().contains("丹麦 缺少相关形容词")));
    }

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
        assert_eq!(appendix.review.expected, 1600);
        assert_eq!(appendix.review.with_pair, appendix.review.expected);
        for (page, count) in [
            (73, 9),
            (74, 28),
            (75, 28),
            (76, 21),
            (77, 28),
            (78, 35),
            (79, 32),
            (80, 30),
            (81, 27),
            (82, 31),
            (83, 29),
            (84, 14),
            (85, 26),
            (86, 25),
            (87, 12),
            (88, 23),
            (89, 29),
            (90, 26),
            (91, 23),
            (92, 23),
            (93, 29),
            (94, 33),
            (95, 22),
            (96, 28),
            (97, 37),
            (98, 40),
            (99, 16),
            (100, 23),
            (101, 38),
            (102, 31),
            (103, 32),
            (104, 31),
            (105, 24),
            (106, 27),
            (107, 31),
            (108, 29),
            (109, 32),
            (110, 35),
            (111, 31),
            (112, 25),
            (113, 26),
            (114, 21),
            (115, 17),
            (116, 30),
            (117, 27),
            (118, 33),
            (119, 38),
            (120, 30),
            (121, 28),
            (122, 26),
            (123, 31),
            (124, 38),
            (125, 33),
            (126, 22),
            (127, 32),
            (128, 41),
            (129, 34),
        ] {
            assert_eq!(
                appendix.review.by_printed_page.get(&page),
                Some(&count),
                "义教复习印刷第 {page} 页"
            );
        }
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
