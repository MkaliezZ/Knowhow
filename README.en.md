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

## Current status · R684

The core graph contains **26,206 topics**, **152,756 diagnostic questions** and **51,450 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 175 math records for Grades 1–9 and all 378 English records for Grades 3–9. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. All 134 Grade 8 catalog records have page-linked exercises. All 79 Grade 9 catalog records now have page-linked exercises. The Grades 1–9 index lists standards or preparatory classroom activities, question pairs and grade-appropriate links for all 8,465 registered math and English topics. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path.

R683 added **67 topics and 134 questions** for 26 senior high school math records and 41 English records. All 38 senior math and 56 senior English catalog records now have page-linked exercises. The senior index covers all 3,066 registered topics in these two subjects. The catalog specifies only the school stage. For these 67 records, we suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11, subject to local course schedules.

We checked the first image and a selected page for each of the remaining 92 senior records. Exercises are pending. Five selected pages have no clearly visible printed number. Another 21 textbook page references need verification. These lists may overlap. Use the R684 page review with the R683 developer handoff. Full edition coverage and classroom acceptance remain open.

## Development and handoff

- [Handoff notes](handoff/R683/README.md) · [Download ZIP](handoff/R683/Knowhow-R683-handoff.zip) · [Verification script](handoff/R683/verify.py) · [Senior math and English page matches](handoff/R683/pages.json)
- [Grades 1–9 math and English practice index ZIP](handoff/R680/Knowhow-R680-grade-routes.zip) · [Senior math and English practice index ZIP](handoff/R683/Knowhow-R683-grade-routes.zip) · [Export script](tests/grade_nine_routes.py)
- [R684 page review](handoff/R684/README.md) · [Download review ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [Book list](handoff/R684/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
