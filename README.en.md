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

## Current status · R687

The core graph contains **26,298 topics**, **152,988 diagnostic questions** and **51,652 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 175 math records for Grades 1–9 and all 378 English records for Grades 3–9. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. All 134 Grade 8 catalog records have page-linked exercises. All 79 Grade 9 catalog records now have page-linked exercises. The Grades 1–9 index lists standards or preparatory classroom activities, question pairs and grade-appropriate links for all 8,465 registered math and English topics. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path.

The [Grades 1–9 math and English worksheets](handoff/R687/Knowhow-R687-grades-1-9.zip) group **21,117 distinct questions** into 18 grade and subject folders. For each of the **8,465 registered topics**, the teacher’s page guide now pairs a basic question with a transfer question based on the same page of a textbook for that grade. The new teacher table links both questions to the same curriculum entry for 7,955 pairs. For 428 topics it lists a separate pair registered against the standard. The remaining 82 use preparatory classroom observations in Grades 1 and 2 English. Grades 3–9 English include 23 classroom activities. Grade 6 also includes 20 original tasks with cross-subject activities. Recordings require an internet connection in this download. You can also [build an offline copy with audio](docs/usage.md#grades-1-9).

R687 adds **48 questions, 10 original diagrams and 18 direct cross-subject links** for 19 math topics and five English topics. The new pairs replace 21 earlier-grade reviews and three pairs based on curriculum materials in the page guide. Two Grade 6 English pairs use the Shanghai five-four edition, which places Grade 6 in junior high school.

R683 added **67 topics and 134 questions** for 26 senior high school math records and 41 English records. All 38 senior math and 56 senior English catalog records now have page-linked exercises. The senior index covers all 3,066 registered topics in these two subjects. The catalog specifies only the school stage. For these 67 records, we suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11, subject to local course schedules.

R686 added **60 topics and 120 questions** for 20 senior biology textbooks, 15 geography textbooks and 25 geography atlases. It included eight original diagrams, 60 same-subject links and 60 links to math or Chinese. The catalog specifies only the school stage. We suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11.

**All 1,050 core catalog records** in snapshot 493379552 now have at least one page-linked exercise pair. Full-book reviews and classroom validation are still in progress. A separate review tracks 21 unverified references, including 20 for Grade 6 English (second term) and one for senior biology.

## Development and handoff

- [Handoff notes](handoff/R687/README.md) · [Download ZIP](handoff/R687/Knowhow-R687-handoff.zip) · [Verification script](handoff/R687/verify.py) · [24 math and English page and standards matches](handoff/R687/pages.json)
- [Grades 1–9 math and English practice index ZIP](handoff/R687/Knowhow-R687-grade-routes.zip) · [Senior math and English practice index ZIP](handoff/R687/Knowhow-R687-senior-routes.zip) · [Export script](tests/grade_nine_routes.py)
- [R686 senior biology and geography](handoff/R686/README.md) · [R685 senior physics and chemistry](handoff/R685/README.md) · [R684 page review](handoff/R684/README.md) · [Download review ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [Book list](handoff/R684/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
