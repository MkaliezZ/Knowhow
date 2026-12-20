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

## Current status · R690

The core graph contains **26,305 topics**, **153,002 diagnostic questions** and **51,904 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 175 math records for Grades 1–9 and all 378 English records for Grades 3–9. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. All 134 Grade 8 catalog records have page-linked exercises. All 79 Grade 9 catalog records now have page-linked exercises. The Grades 1–9 index lists standards or preparatory classroom activities, question pairs and grade-appropriate links for all 8,472 registered math and English topics. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path.

The [Grades 1–9 math and English worksheets](handoff/R690/Knowhow-R690-grades-1-9.zip) group **21,105 distinct questions** into 18 grade and subject folders. For each of the **8,472 registered topics**, the teacher’s page guide now pairs a basic question with a transfer question based on the same page of a textbook for that grade. The teacher’s standards table links both questions to the same curriculum entry for 8,390 pairs. The remaining 82 use preparatory classroom observations in Grades 1 and 2 English. The new teacher lookup sheet includes a summary of each entry, the first printed page and a link to the curriculum PDF. Grades 3–9 English include 23 classroom activities. Grade 6 also includes 20 original tasks with cross-subject activities. Recordings require an internet connection in this download. You can also [build an offline copy with audio](docs/usage.md#grades-1-9).

R690 adds [87 classroom tasks](handoff/R690/routes.json) with teacher notes and sample answers. Grade 1 math has 19 oral or hands-on tasks. Grades 3–9 English have 12 teacher-led listening tasks and 56 reading and writing tasks. These activities are counted separately from diagnostic questions. With 32 new same-subject links and 55 direct cross-subject links, 89 paths are shorter. Every English topic in Grades 1–9 and every Grade 1 math topic now reaches another subject in at most two steps. The other 824 three-step paths are in Grades 2–9 math.

The [three-subject supplement](handoff/R690/Knowhow-R690-handoff.zip) adds **94 page-linked pairs and 188 questions** across PE (38 pairs), arts (30) and IT (26). Both questions in each pair share a curriculum entry. Five IT pairs use supplementary reading. Three [web sections](handoff/R690/web.json) reuse six questions and are tracked separately. Across the eight additional subjects, 344 topics still need page-linked pairs. The [source review](handoff/R690/source-review.json) leaves 20 items in the [revised Grade 6 PEP English volume](handoff/R689/pep-check/README.md) and one senior biology item open.

R689 shortened 131 paths and added [104 pairs in five subjects](handoff/R689/README.md). The [math web review](handoff/R689/math-web.json) lists 15 sections with 30 existing questions.

R688 added **7 topics, 14 questions, 7 same-subject links and 27 direct cross-subject links**. The [review of 428 pairs](handoff/R688/alignment.json) covers 405 math pairs and 23 English pairs that previously used separate questions for standards alignment. For 59 pairs, the textbook questions address a different curriculum entry from the original pair. The full bank retains the original questions. The worksheets include 14 new questions and omit 26 previously selected questions, a net decrease of 12.

R683 added **67 topics and 134 questions** for 26 senior high school math records and 41 English records. All 38 senior math and 56 senior English catalog records now have page-linked exercises. The senior index covers all 3,066 registered topics in these two subjects. The catalog specifies only the school stage. For these 67 records, we suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11, subject to local course schedules.

R686 added **60 topics and 120 questions** for 20 senior biology textbooks, 15 geography textbooks and 25 geography atlases. It included eight original diagrams, 60 same-subject links and 60 links to math or Chinese. The catalog specifies only the school stage. We suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11.

**All 1,050 core catalog records** in snapshot 493379552 now have at least one page-linked exercise pair. Full-book reviews and classroom validation are still in progress. A separate review tracks 21 unverified references, including 20 for Grade 6 English (second term) and one for senior biology.

## Development and handoff

- [Handoff notes](handoff/R690/README.md) · [Download ZIP](handoff/R690/Knowhow-R690-handoff.zip) · [Verification script](handoff/R690/verify.py) · [94 page and standards records](handoff/R690/pages.json)
- [Grades 1–9 math and English practice index ZIP](handoff/R690/Knowhow-R690-grade-routes.zip) · [Senior math and English practice index ZIP](handoff/R690/Knowhow-R690-senior-routes.zip) · [Export script](tests/grade_nine_routes.py)
- [R688 math and English standards review](handoff/R688/README.md) · [R687 Grades 1–9 textbook practice](handoff/R687/README.md) · [R686 senior biology and geography](handoff/R686/README.md) · [R685 senior physics and chemistry](handoff/R685/README.md) · [R684 page review](handoff/R684/README.md) · [Download review ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [Book list](handoff/R684/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
