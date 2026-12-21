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

## Current status · R701

The core graph contains **26,517 topics**, **153,526 diagnostic questions** and **53,358 links** across Chinese, mathematics, English, physics, chemistry, biology, history, geography and civics. The senior politics supplement adds 154 topics and 386 diagnostic questions.

In the five-four school system, all 40 civics lessons across Grade 1 (first term), Grade 3 and Grade 5 (second term) now have page-linked exercises. Page-linked exercises cover all 175 math records for Grades 1–9 and all 378 English records for Grades 3–9. All 20 Grade 7 geography records, 18 atlases and 18 biology records now have page-linked exercises. All 134 Grade 8 catalog records have page-linked exercises. All 79 Grade 9 catalog records now have page-linked exercises. The Grades 1–9 index lists standards or preparatory classroom activities, question pairs and grade-appropriate links for all 8,684 registered math and English topics. Every registered core topic has basic and transfer exercises, a same-subject link and a cross-subject path.

The [Grades 1–9 math and English worksheets](handoff/R701/Knowhow-R701-grades-1-9.zip) group **21,529 distinct questions** into 18 grade and subject folders. For each of the **8,684 registered topics**, the teacher’s page guide now pairs a basic question with a transfer question based on the same page of a textbook for that grade. The teacher’s standards table links both questions to the same curriculum entry for 8,602 pairs. The remaining 82 use preparatory classroom observations in Grades 1 and 2 English. The teacher lookup sheet includes a summary of each entry, the first printed page and a link to the curriculum PDF. Grades 3–9 English include 23 classroom activities. Grade 6 also includes 20 original tasks with cross-subject activities. Recordings require an internet connection in this download. You can also [build an offline copy with audio](docs/usage.md#grades-1-9).

The [second-term Beijing textbooks for Grade 6](handoff/R701/new.json) add **20 math topics and 20 English topics**. Each includes a basic question, a transfer question, a curriculum entry and links within and across subjects. [Math](handoff/R701/math.md) draws on four units and a campus mapping project. Students estimate material for cylinders, compare map scales and change the reference point for directions. The [English book](handoff/R701/english.md) is for students who began English in Grade 1. Activities include tracing a route from written directions, checking gift lists and distinguishing travel time from time spent at a destination.

The [supplement](handoff/R701/Knowhow-R701-handoff.zip) contains 80 new math and English questions, 26 science questions and **64 math and English activities**. Students can start [12 pairs of Grade 6 activities](handoff/R701/review.json) in either subject. A meal usually costs ¥25 and now sells for ¥20. Should the sign say “20% off” or “Pay 20%”? Students calculate the ¥5 saving and write a clear price label. The worksheets now include 1,011 math and 312 English activities. **6,364 registered topics link directly to another subject and 2,320 take two steps**. Each step stays within the learner’s grade or an earlier grade.

The [nine-subject export](handoff/R701/README.md#复核) lists printed pages and platform image numbers separately for the five-four school system. Of 22,236 textbook records, 22,197 specify a printed page or range. For the remaining 39, consult the location notes. Printed pages are never inferred from image numbers.

A [review of 23 Grade 6 textbook entries](handoff/R701/audit.json) corrected the lost-kitten dialogue in Beijing English from printed page 8 to page 6. The source image and question IDs are unchanged. [PEP/Hubei science](handoff/R701/science.md) adds seven Grade 4 pairs and six Grade 6 pairs. Across the six volumes reviewed, 221 of 230 entries now have page-linked exercises. [Nine entries](handoff/R701/deferred.json) still need evidence. Textbook references also remain unverified for 20 activities in the new Grade 6 second-term PEP English book and one senior high biology entry.

[R700](handoff/R700/README.md) added 72 topics and 96 activities for Grade 4 and 5 math and English, plus 15 science pairs for Grades 2 and 5.

[R699](handoff/R699/README.md) added 28 question pairs and 58 activities for Grade 9 math and English, plus 9 Grade 1 science pairs.

[R698](handoff/R698/README.md) added 28 Grade 7 math and English pairs, 52 activities and nine Grade 3 science pairs.

[R697](handoff/R697/README.md) added 17 Grade 8 math and English pairs and 29 activities, and compared Grade 6 English materials with matching titles across editions.

[R696](handoff/R696/README.md) added 23 Grade 3 math and English pairs, 23 review activities and 18 pairs on alpine skiing and roller skating. Every registered topic across the core nine and eight additional subjects now has a pair tied to the same page. Checks of individual editions continue.

[R695](handoff/R695/README.md) added four pairs in Grade 8 math and Grade 9 English, 76 math and English review activities and 74 physical education pairs. It also corrected four textbook notes.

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

- [Handoff notes](handoff/R701/README.md) · [Download ZIP](handoff/R701/Knowhow-R701-handoff.zip) · [Verification script](handoff/R701/verify.py) · [Standards and printed pages](handoff/R701/new.json) · [Math and English activities](handoff/R701/lessons.json)
- [Grades 1–9 math and English practice index ZIP](handoff/R701/Knowhow-R701-grade-routes.zip) · [Senior math and English practice index ZIP](handoff/R701/Knowhow-R701-senior-routes.zip) · [Export script](tests/grade_nine_routes.py)
- [R688 math and English standards review](handoff/R688/README.md) · [R687 Grades 1–9 textbook practice](handoff/R687/README.md) · [R686 senior biology and geography](handoff/R686/README.md) · [R685 senior physics and chemistry](handoff/R685/README.md) · [R684 page review](handoff/R684/README.md) · [Download review ZIP](handoff/R684/Knowhow-R684-handoff.zip) · [Book list](handoff/R684/review.json)
- [Topics and questions](content/subjects/) · [Textbooks](content/textbooks/) · [Standards and coverage](content/standards/STATUS.md) · [Update history](https://github.com/MkaliezZ/Knowhow/blob/212265dec123b6372db0630a0e755917a7ce8a50/README.en.md)
- Include sources, intended grades and question IDs with contributions. Run `cargo test --release --locked`.

## License

The service, UI and bundled original resources use [AGPL-3.0-only](LICENSE). Third-party materials retain their own terms. See [attribution, deployment and historical licenses](NOTICE.md).
