# Knowhow

[简体中文](README.md) · English

Knowhow links K–12 topics to textbook references and diagnostic questions. Teachers can choose a grade and volume, check basic understanding, then use transfer questions to see how learners apply an idea in a new setting.

## Run locally

Install Rust 1.85 or later with Cargo. From the repository root, run the following commands.

```sh
cargo run --release --locked -- check
cargo run --release --locked -- serve knowhow.sqlite 8799
```

Open the [local learning interface](http://127.0.0.1:8799/). Sessions are stored locally in `knowhow.sqlite`. See the [API and setup guide in Chinese](docs/usage.md).

## Current status · R663

The core graph contains **25,907 topics**, **152,158 diagnostic questions** and **50,850 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises now cover all 87 mathematics records for Grades 1–5, all 108 Grade 3 English records and all 70 Grade 4 English records in the catalog. We reviewed page images for 13 Grade 6 math records and 34 Grade 5 English records. Exercise matching is pending for these 47 records. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path. Edition and source checks remain for 436 catalog records, and 21 textbook page references need verification. These lists may overlap. R662 is a developer handoff. Full edition coverage and classroom acceptance remain open.

## Development and handoff

- [R663 page review](handoff/R663/README.md) · [Download review ZIP](handoff/R663/Knowhow-R663-handoff.zip) · [Book list](handoff/R663/review.json)
- [Handoff notes](handoff/R662/README.md) · [Download ZIP](handoff/R662/Knowhow-R662-handoff.zip) · [Verification script](handoff/R662/verify.py) · [Grade 4 English page matches](handoff/R662/pages.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
