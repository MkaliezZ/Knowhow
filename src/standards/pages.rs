//! Resolve a registered clause by its full key. Never infer a textbook page
//! from a standard, or attribute every question on a topic to the clause.
use super::{Catalog, Requirement};
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::sync::LazyLock;

#[derive(Deserialize)]
struct Book {
    title: String,
    url: String,
    leaves: u16,
    sections: BTreeMap<String, Vec<u16>>,
}

#[derive(Serialize)]
struct Page {
    printed: u16,
    pdf: u16,
    url: String,
}

#[derive(Serialize)]
struct Clause {
    standard: String,
    title: String,
    section: String,
    outcome: String,
    pages: Vec<Page>,
    #[serde(skip)]
    cited: BTreeSet<String>,
}

#[derive(Serialize)]
pub(crate) struct Match<'a> {
    #[serde(flatten)]
    clause: &'static Clause,
    questions: Vec<&'a str>,
}

#[derive(Default)]
struct Index {
    clauses: Vec<Clause>,
    topics: BTreeMap<String, Vec<usize>>,
}

fn resolve(book: &mut Book, row: &Requirement) -> Result<Vec<Page>> {
    let printed = book
        .sections
        .remove(&row.section)
        .context("找不到已核课标页")?;
    ensure!(
        !printed.is_empty()
            && printed
                .windows(2)
                .all(|w| w[0].checked_add(1) == Some(w[1])),
        "课标跨页不连续"
    );
    let mut pages = Vec::new();
    for number in printed {
        // Only these six verified editions have three front-matter leaves.
        let pdf = number.checked_add(3).context("课标页码溢出")?;
        ensure!(number > 0 && pdf <= book.leaves, "超出课标页数");
        pages.push(Page {
            printed: number,
            pdf,
            url: format!("{}#page={pdf}", book.url),
        });
    }
    if let Some(url) = row.reference.as_deref().filter(|u| u.contains("#page=")) {
        ensure!(url == pages[0].url, "课标 PDF 首页与原登记不符");
    }
    Ok(pages)
}

fn build() -> Result<Index> {
    let mut books: BTreeMap<String, Book> =
        serde_json::from_str(include_str!("../../content/textbooks/standard-pages.json"))?;
    let mut index = Index::default();
    for input in [
        include_str!("../../content/standards/physics.json"),
        include_str!("../../content/standards/chemistry.json"),
        include_str!("../../content/standards/information-technology.json"),
        include_str!("../../content/standards/science.json"),
    ] {
        let rows: BTreeMap<String, Vec<Requirement>> = serde_json::from_str(input)?;
        for (standard, requirements) in rows {
            let mut book = books
                .remove(&standard)
                .with_context(|| format!("缺课标 {standard}"))?;
            ensure!(
                book.url.starts_with("https://") && book.url.ends_with(".pdf"),
                "课标文件地址无效 {standard}"
            );
            for row in requirements {
                let pages = resolve(&mut book, &row)
                    .with_context(|| format!("{standard} {}", row.section))?;
                for topic in row.topics.context("课标缺知识点")? {
                    index
                        .topics
                        .entry(topic)
                        .or_default()
                        .push(index.clauses.len());
                }
                index.clauses.push(Clause {
                    standard: standard.clone(),
                    title: book.title.clone(),
                    section: row.section,
                    outcome: row.outcome,
                    pages,
                    cited: row.questions.into_iter().collect(),
                });
            }
            ensure!(book.sections.is_empty(), "课标条款已变更 {standard}");
        }
    }
    ensure!(books.is_empty(), "有未匹配的课标");
    Ok(index)
}

static INDEX: LazyLock<Result<Index>> = LazyLock::new(build);

pub(crate) fn lookup<'a>(graph: &'a Catalog, id: &str) -> Vec<Match<'a>> {
    let Ok(index) = INDEX.as_ref() else {
        return vec![];
    };
    let Some(indices) = index.topics.get(id) else {
        return vec![];
    };
    indices
        .iter()
        .map(|&i| {
            let clause = &index.clauses[i];
            let questions = graph
                .questions_for(id)
                .iter()
                .filter(|q| clause.cited.contains(*q))
                .map(String::as_str)
                .collect();
            Match { clause, questions }
        })
        .collect()
}

pub(super) fn check(graph: &Catalog) -> Result<()> {
    let index = INDEX.as_ref().map_err(|e| anyhow::anyhow!("{e:#}"))?;
    for id in index.topics.keys() {
        for item in lookup(graph, id) {
            ensure!(
                !item.questions.is_empty(),
                "课标 {} 缺少本知识点的题证 {id}",
                item.clause.section
            );
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn verified_pages_keep_continuations_and_reject_stale_keys() {
        let index = build().unwrap();
        assert_eq!((index.clauses.len(), index.topics.len()), (1282, 4956));
        let row = index
            .clauses
            .iter()
            .filter(|c| c.standard == "moe-senior-chemistry-2025")
            .nth(27)
            .unwrap();
        assert!(row.section.contains("2.7"));
        assert_eq!(
            row.pages
                .iter()
                .map(|p| (p.printed, p.pdf))
                .collect::<Vec<_>>(),
            [(15, 18), (16, 19)]
        );
        let mut book = Book {
            title: String::new(),
            url: "https://example.org/book.pdf".into(),
            leaves: 70,
            sections: BTreeMap::new(),
        };
        let rule: Requirement =
            serde_json::from_str(r#"{"section":"x","outcome":"x","questions":[]}"#).unwrap();
        assert!(resolve(&mut book, &rule).is_err());
        for invalid in [vec![], vec![0], vec![1, 3], vec![68], vec![u16::MAX]] {
            book.sections.insert("x".into(), invalid);
            assert!(resolve(&mut book, &rule).is_err());
        }
    }
}
