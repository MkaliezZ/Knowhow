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

## Current status · R675

The core graph contains **26,026 topics**, **152,396 diagnostic questions** and **51,090 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 129 math records for Grades 1–7 and all 330 English records for Grades 3–7. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. This review checks the first image and an activity page for 74 Grade 8 records, including 18 math and 12 English records. Exercises are still pending for these records. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path. Edition and source checks remain for 276 catalog records, and 21 textbook page references need verification. These lists may overlap. Use the R675 page review with the R674 developer handoff. Full edition coverage and classroom acceptance remain open.

## Development and handoff

- [Handoff notes](handoff/R674/README.md) · [Download ZIP](handoff/R674/Knowhow-R674-handoff.zip) · [Verification script](handoff/R674/verify.py) · [Grade 7 biology page matches](handoff/R674/pages.json)
- [R675 page review](handoff/R675/README.md) · [Download review ZIP](handoff/R675/Knowhow-R675-handoff.zip) · [Book list](handoff/R675/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
