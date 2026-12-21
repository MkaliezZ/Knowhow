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

## Current status · R695

The core graph contains **26,309 topics**, **153,102 diagnostic questions** and **52,879 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 175 math records for Grades 1–9 and all 378 English records for Grades 3–9. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. All 134 Grade 8 catalog records have page-linked exercises. All 79 Grade 9 catalog records now have page-linked exercises. The Grades 1–9 index lists standards or preparatory classroom activities, question pairs and grade-appropriate links for all 8,476 registered math and English topics. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path.

The [Grades 1–9 math and English worksheets](handoff/R695/Knowhow-R695-grades-1-9.zip) group **21,113 distinct questions** into 18 grade and subject folders. For each of the **8,476 registered topics**, the teacher’s page guide now pairs a basic question with a transfer question based on the same page of a textbook for that grade. The teacher’s standards table links both questions to the same curriculum entry for 8,394 pairs. The remaining 82 use preparatory classroom observations in Grades 1 and 2 English. The teacher lookup sheet includes a summary of each entry, the first printed page and a link to the curriculum PDF. Grades 3–9 English include 23 classroom activities. Grade 6 also includes 20 original tasks with cross-subject activities. Recordings require an internet connection in this download. You can also [build an offline copy with audio](docs/usage.md#grades-1-9).

Each of the [four new topics](handoff/R695/new.json) has a basic question and a transfer question. Grade 8 math asks students to compare temperature trends after reordering data and use a counterexample to test a claim about averages. Grade 9 English covers syllable patterns in poetry and prop handovers in stage directions. [Four textbook notes](handoff/R695/corrections.json) were corrected without changing question IDs.

The [supplement](handoff/R695/Knowhow-R695-handoff.zip) adds **76 activities**. In Grades 7–9, 24 English activities per grade shorten a two-step path to a direct link. Of these 72 activities, 51 involve math. Each new topic also has an activity. The worksheets now include 859 math and 142 English review tasks. **6,039 registered topics link directly to another subject and 2,437 take two steps**. Each step stays within the learner’s grade or an earlier grade.

[Physical education](handoff/R695/README.md) gains 74 page-linked pairs, or 148 questions. Across the eight additional subjects, [18 topics](handoff/R695/pending.json) still need a pair on the same page. All involve skiing or roller skating. Textbook pages still need confirmation for [20 Grade 6 English activities](handoff/R694/pep-check/teacher.csv) in the PEP edition approved in 2024 and one senior biology entry.

[R694](handoff/R694/README.md) added 46 page-linked pairs and 20 activities for ten Grade 9 math books, revised Grade 6 English materials and added 31 physical education pairs and three for elective senior information technology.

[R693](handoff/R693/README.md) added 433 math activities for Grades 7–9 and a [Grade 9 English supplement](handoff/R693/Knowhow-R693-handoff.zip) with 174 existing questions, 30 offline recordings and 43 cross-subject activities. [R692](handoff/R692/README.md) added 288 math activities for Grades 4–6, a Grade 6 English unit and 14 senior PE pairs.

[R691](handoff/R691/README.md) added 97 math activities, 82 prompts for observing early English skills, and 204 PE and arts pairs. All 609 registered arts topics have at least one page-linked pair. The 2025 senior arts standards still need verification.

[R690](handoff/R690/README.md) added 87 classroom tasks and 94 pairs in three subjects. Its [source review](handoff/R690/source-review.json) leaves 20 items in the [revised Grade 6 PEP English volume](handoff/R689/pep-check/README.md) and one senior biology item open.

R689 shortened 131 paths and added [104 pairs in five subjects](handoff/R689/README.md). The [math web review](handoff/R689/math-web.json) lists 15 sections with 30 existing questions.

R688 added **7 topics, 14 questions, 7 same-subject links and 27 direct cross-subject links**. The [review of 428 pairs](handoff/R688/alignment.json) covers 405 math pairs and 23 English pairs that previously used separate questions for standards alignment. For 59 pairs, the textbook questions address a different curriculum entry from the original pair. The full bank retains the original questions. The worksheets include 14 new questions and omit 26 previously selected questions, a net decrease of 12.

R683 added **67 topics and 134 questions** for 26 senior high school math records and 41 English records. All 38 senior math and 56 senior English catalog records now have page-linked exercises. The senior index covers all 3,066 registered topics in these two subjects. The catalog specifies only the school stage. For these 67 records, we suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11, subject to local course schedules.

R686 added **60 topics and 120 questions** for 20 senior biology textbooks, 15 geography textbooks and 25 geography atlases. It included eight original diagrams, 60 same-subject links and 60 links to math or Chinese. The catalog specifies only the school stage. We suggest starting compulsory modules in Grade 10 and selective compulsory modules in Grade 11.

**All 1,050 core catalog records** in snapshot 493379552 now have at least one page-linked exercise pair. Full-book reviews and classroom validation are still in progress. A separate review tracks 21 unverified references, including 20 for Grade 6 English (second term) and one for senior biology.

## Development and handoff

- [Handoff notes](handoff/R695/README.md) · [Download ZIP](handoff/R695/Knowhow-R695-handoff.zip) · [Verification script](handoff/R695/verify.py) · [Standards and printed pages](handoff/R695/new.json) · [Math and English activities](handoff/R695/lessons.json)
- [Grades 1–9 math and English practice index ZIP](handoff/R695/Knowhow-R695-grade-routes.zip) · [Senior math and English practice index ZIP](handoff/R695/Knowhow-R695-senior-routes.zip) · [Export script](tests/grade_nine_routes.py)
- [R688 math and English standards review](handoff/R688/README.md) · [R687 Grades 1–9 textbook practice](handoff/R687/README.md) · [R686 senior biology and geography](handoff/R686/README.md) · [R685 senior physics and chemistry](handoff/R685/README.md) · [R684 page review](handoff/R684/README.md) · [Download review ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [Book list](handoff/R684/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
