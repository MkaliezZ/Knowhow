# Knowhow

[简体中文](README.md) · English

**[R648 developer handoff](handoff/R648/README.md)** · [Download handoff ZIP](https://github.com/MkaliezZ/Knowhow/raw/main/handoff/R648/Knowhow-R648-handoff.zip) · [Verification script](handoff/R648/verify.py)

## R650 · Reading a class roster and interpreting signed values

Grade 3 pupils match English number words to names in both directions. Three printings of the same textbook share a verified roster page and one exercise pair. Grade 7 pupils infer the positive direction from a patrol log, then interpret a lift record where downward travel is positive. Both catalog names for the grade 4 mathematics reprint now lead to the same cumulative scoring task.

Use the R650 graph and practice bank together. The nine subjects contain 25,827 topics and 151,990 diagnostic questions. All 1,050 platform records matched by ID, title and classification tags. Of these, 370 IDs have citations and 680 still need page or alternative source checks. [Page evidence and handoff](handoff/R650/README.md)

## R649 · Three civics lessons for the five-year primary curriculum

Grade 1 pupils respond to a greeting. Grade 3 pupils explain how a new neighborhood service makes an errand easier. Grade 5 pupils report which public facilities work and which remain unchecked. Each lesson pairs a basic question with a transfer task on one verified page. The grade 1 and 3 books carry 2024 approval marks and the grade 5 book carries a 2019 mark.

Use the R649 graph and practice bank together. The nine subjects now include 25,825 topics and 151,986 diagnostic questions. The catalog has 366 cited resource IDs and 684 awaiting review. A citation does not establish full book coverage. [Page references and handoff notes](handoff/R649/README.md)

## R648 · Senior politics cross-module reading

The graph package adds 36 original exercises across 18 topic–volume pairs in four books. Each pair has a basic and a transfer task. For example, students calculate one household’s food budget share, then explain how two households can rank differently by food spending and by budget share.

Filter `politics/reading-student.csv` by recommended grade. There are two tasks each for grades 10 and 11 and 32 for grade 12. Match IDs in `politics/reading-teacher.csv` for textbook references, supplementary sources and answer keys. Placement uses the highest registered grade of the topic and both readings. These tasks are counted separately from page-based diagnostics.

## R647 · Senior politics supplement

The R647 graph package includes 154 topics, 384 diagnostic questions and 182 page-based practice entries under `politics/`. Choose a starting topic and branch in `routes.csv`, then check references in `pages.csv`. Give students `student.csv` and keep `teacher.csv` for marking. Cross-subject endpoints use the R606 practice package. Two new grade 10 links connect topics within politics. Counts remain separate from the core nine.

The national catalog check in `review/smartedu.csv` now includes politics. All seven unified senior politics textbooks have matching IDs. Four still have some linked topics without both exercise types in that volume. Across the core and supplement, 363 IDs match and 687 need alternate-source checks. Student readers are counted separately.

## R646 · National textbook catalog cross-check

Filter `review/smartedu.csv` in the graph package by subject and volume to see topic counts, distinct exercises and topics with both exercise types. The four shards of [SmartEdu catalog](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json) version 493379552 yielded 1,050 records for the nine subjects across regular primary and secondary stages, including five-four programs, geography atlases and senior politics. Special education and records without a stage tag are excluded.

Source or reader links match 357 resource IDs. The Zhejiang science edition of Homeostasis and Regulation has both exercise types for 123 of 124 linked topics. Check the remaining 693 IDs against alternate sources by title and edition. ID matches do not establish whole-book coverage. The Wu Xin grade 6 second-semester English listing still refers to the older edition. Use R606 practice.

## R645 · English preparatory practice and teacher reference

Use `support-index.csv` with R606 practice for grades 1–2. All 82 preparatory topics now use the same within-subject and cross-subject exercises as `english-prep/recheck.csv`. Both topic and exercise grades stay at or below the starting grade.

The original lookup paths are in `review/support-lookup.csv` for teacher reference. All 82 within-subject paths and 13 cross-subject paths reach higher grades. Nearby standards are indirect references only. Speaking still requires classroom observation.

## R644 · Five-four routes across nine subjects

The last 45 civics placements in grades 8–9 now have dedicated routes. This update adds 45 links within civics and six across subjects. It also corrects the direction of 112 supporting links by registered topic grade while preserving textbook placement grades.

Pair the R644 graph with R606 practice. All 22,064 registered five-four placements use five-four exercises throughout both primary routes. The file `routes/five-four/general-review.csv` contains only the header. Optional shortcuts may still use general exercises. History follows the Gaogezhuang school schedule.

All 25,822 registered topics across nine subjects have basic and transfer exercises, a same-subject link and a cross-subject path. This audit does not establish exhaustive coverage of every textbook edition or source page.

## R643 · Grade 6 civics practice

The graph adds 43 links within civics and seven across subjects. Students identify the whole in a fraction, then check chart titles and notes to determine which people or cases form the denominator of each percentage.

Pair the R643 graph with R606 practice. Another 43 placements now use five-four exercises throughout both primary routes, covering all 91 registered grade 6 civics placements. Across nine subjects, 22,019 of 22,064 placements meet this criterion. The remaining unique placement IDs in `routes/five-four/general-review.csv` are all in civics, with 21 in grade 8 and 24 in grade 9.

## R642 · Civics practice in grades 1–5

The graph adds 46 links within civics and five across subjects. Students check row and column labels to distinguish how many people attended an activity from how many met its learning objectives.

Pair the R642 graph with R606 practice. Another 46 placements now use five-four exercises throughout both primary routes, covering all 524 registered civics placements in grades 1–5. Across nine subjects, 21,976 of 22,064 placements meet this criterion. The remaining unique placement IDs in `routes/five-four/general-review.csv` are all in civics, with 43 in grade 6, 21 in grade 8 and 24 in grade 9.

## R641 · Chinese practice in grades 6–9

The graph adds 50 links within Chinese and six across subjects. Students use a map legend to locate entrances and exits, then check opening hours to see whether their planned visit will work.

Pair the R641 graph with R606 practice. The last 52 Chinese placements now use five-four exercises throughout both primary routes. This brings coverage to all 2,804 registered Chinese placements and 21,930 of 22,064 placements across nine subjects. The remaining 134 unique placement IDs in `routes/five-four/general-review.csv` belong to civics.

## R640 · Chinese practice in grades 3–5

The graph adds 44 links within Chinese and five across subjects. Students mark the full bridge length and the span of one arch on a side view, then match each measurement in the text to its segment.

Pair the R640 graph with R606 practice. Another 47 placements now use five-four exercises throughout both primary routes, covering all registered Chinese placements in grades 1–5. Across nine subjects, 21,878 of 22,064 placements meet this criterion. See `routes/five-four/general-review.csv` for the remaining 52 Chinese placements in grades 6–9 and 134 civics placements.

## R639 · Chinese practice in grades 1–2

The graph adds 43 links within Chinese and three across subjects. Students count everyone in a jump-rope picture, check the totals for turners and jumpers, then describe each person’s role.

Pair the R639 graph with R606 practice. Another 46 Chinese placements now use five-four exercises throughout both primary routes, covering all registered Chinese placements in grades 1–2. Across nine subjects, 21,831 of 22,064 placements meet this criterion. The remaining 99 Chinese and 134 civics placements are listed in `routes/five-four/general-review.csv`.

## R638 · Five-four English practice

The graph adds 75 links within English and eight across subjects. Students locate Earth’s axis and orbital path on a diagram before describing the two motions with “rotates on its axis” and “orbits the Sun.”

Use the R638 graph with R606 practice. The last 75 grade 9 English placements no longer need general practice. All 16,238 registered English placements and 21,785 of 22,064 across nine subjects use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 279. Counts use distinct placement IDs. A topic may appear in multiple placements.

## R637 · Grade 8 English practice

The graph adds 85 links within English and eight from geography, civics, physics and mathematics. Students compare a monthly rainfall chart with an English country profile. They identify the wettest month and follow the chart from December into January to check when a rainy season spanning two calendar years starts and ends.

Use the R637 graph with R606 practice. Another 85 grade 8 English placements no longer need general practice. All 75 English placements still needing it are in grade 9. Across nine subjects, 21,710 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 354.

## R636 · Grade 7 English practice

The graph adds 92 links within English and nine from civics, geography and mathematics. Students check a map’s revision date against the effective dates of travel restrictions in an English school report. They rule out closed routes before comparing journey times.

Use the R636 graph with R606 practice. Another 92 grade 7 English placements no longer need general practice. The remaining English placements are in grade 8 (85) and grade 9 (75). Across nine subjects, 21,625 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 439.

## R635 · Grade 6 English practice

The graph adds 62 links within English and nine from Chinese, mathematics and geography. Students match temperatures to months in an English table and check the units before describing a trend across three readings.

Use the R635 graph with R606 practice. Another 62 grade 6 and one grade 8 English placements no longer need general practice. The remaining 252 English placements are in grades 7–9. Across nine subjects, 21,533 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 531.

## R634 · English practice in grades 3–5

The graph adds 62 links within English and eight from Chinese, civics and mathematics. When completing a nature log in English, students record zero if they looked and found nothing. If they did not observe, they use the form’s missing-data marker.

Use the R634 graph with R606 practice. English placements needing general practice fell from 377 to 315, all in grades 6–9. Across nine subjects, 21,470 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 594.

## R633 · Five-four mathematics practice

The graph adds 50 links within mathematics and seven from civics, English and Chinese. For example, students check an itinerary by adding travel time to the end of one activity and comparing the result with the start of the next.

Use the R633 graph with R606 practice. Mathematics placements needing general practice fell from 50 to zero across 558 registered five-four records. Across nine subjects, 21,408 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 656.

## R632 · Mathematics practice in grades 1–3

The graph adds 55 links within mathematics and eight from Chinese, civics and English. Students sort classroom supplies by use, regroup them by three-dimensional shape and explain why the same item can change groups.

Use the R632 graph with R606 practice. All registered five-four mathematics placements in grades 1–3 now use five-four practice throughout both main routes. Mathematics placements needing general practice fell from 105 to 50. Across nine subjects, 21,358 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 706.

## R631 · English listening, reading and cross-subject practice

The graph adds 38 links within English, three from Chinese and one each from mathematics and civics. For example, students reading a spending plan in English subtract essential expenses and required savings before using the unit price to check how many items they can afford.

Use the R631 graph with R606 practice. English placements needing general practice fell from 438 to 377. Across nine subjects, 21,303 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 761.

## R630 · Five-four biology practice

The graph adds 37 links within biology and five from geography to biology. Students apply map scale reasoning to blood cell images, converting lengths to micrometres using each image’s scale bar before comparing cell sizes.

Use the R630 graph with R606 practice. Biology placements needing general practice fell from 38 to zero across 184 registered five-four records. Across nine subjects, 21,242 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 822.

## R629 · Five-four physics practice

The graph adds 49 links within physics, four from chemistry and two each from mathematics and geography. For example, students subtract cumulative distances at two train stations and divide by elapsed time, including intermediate stops, to find average speed.

Use the R629 graph with R606 practice. Physics placements needing general practice fell from 49 to zero across 173 registered five-four records. Across nine subjects, 21,204 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 860.

## R628 · Five-four geography practice

The graph adds 38 links within geography, three each from mathematics and civics, and two from Chinese. To compare population growth over unequal periods, students check that the figures cover the same area and divide each change by the number of years elapsed.

Use the R628 graph with R606 practice. Geography placements needing general practice fell from 44 to zero across 217 registered five-four records. Across nine subjects, 21,155 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 909.

## R627 · Five-four history practice

The graph adds 17 links within history and two each from geography and civics to history. Students check dates, legends and coverage on two railway maps, then use passenger numbers, freight volumes and shipping costs before and after a line opened to explain changes in regional connections.

Use the R627 graph with R606 practice. Under the registered five-four teaching schedule, history placements needing general practice fell from 17 to zero across 784 records. Across nine subjects, 21,111 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 953.

## R626 · Five-four chemistry practice

The graph adds 55 links within chemistry, three from physics and two from mathematics. Students plot a pH reading interval on a number line. If it spans the neutral value, a more precise measurement is needed to classify the sample.

Use the R626 graph with R606 practice. Of 303 registered five-four chemistry placements, none now require general practice on either main route, down from 64. Across nine subjects, 21,094 of 22,064 registered placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 970.

## R625 · Measurement in physics using mathematics

The graph adds 35 links within physics and eight from mathematics to physics. Students plot the measured density range and candidate materials’ density ranges on one number line. If several materials overlap the measured range, identifying the material requires further evidence.

Use the R625 graph with R606 practice. Physics placements needing general practice fell from 96 to 49. Across nine subjects, 21,030 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 1,034.

## R624 · Applying mathematics in geography and physics

The graph adds 24 links within mathematics, two to geography and seven to physics. Students plot elevations against a common datum and take the absolute difference to find relative height. They also use a group weighing to explain why the mean mass may differ from the mass of a particular item.

Use the R624 graph with R606 practice. Mathematics placements needing general practice fell from 140 to 105. Across nine subjects, 20,983 of 22,064 registered five-four placements use five-four practice throughout both main routes. See `routes/five-four/general-review.csv` for the remaining 1,081.

## R623 · Civics practice in the five-four curriculum

The R623 graph adds 31 civics links and uses the R606 practice pack. Students can sort community interview notes into suggestions, replies, actions and follow-up findings, then check whether residents’ concerns were addressed.

Another 50 civics placements now use five-four practice throughout both main routes, reducing those needing general practice from 184 to 134. Across nine subjects, 20,948 of 22,064 registered placements use five-four practice throughout. See `routes/five-four/general-review.csv` for the remaining 1,116.

## R622 · Chinese practice in the five-four curriculum

The R622 graph adds 12 Chinese links and uses the R606 practice pack. For example, students compare festival activities described in the poem *Qiqiao* with present-day accounts to identify which practices have continued.

Another 65 Chinese placements now use five-four practice throughout both main routes, reducing those needing general practice from 210 to 145. Across nine subjects, 20,898 of 22,064 registered placements use five-four practice throughout. See `routes/five-four/general-review.csv` for the remaining 1,166.

## R621 · English practice in the five-four curriculum

The R621 graph adds 51 English links and uses the R606 practice pack. For example, after reading a measurement with its unit, students use “above sea level” and “above the valley floor” to distinguish elevation from relative height.

Another 621 English placements now use five-four practice throughout both main routes. Across nine subjects, 20,833 of 22,064 registered placements meet this condition. Of the 1,231 still using general practice, 438 are English. Check individual steps in `routes/five-four/general-review.csv` and find 3,834 shorter alternatives in `shortcuts.csv`.

## R620 · Prefer five-four practice on both branches

Pair R620 with R606 practice. Look up a placement ID in `routes/five-four/steps.csv`. Both branches favor five-four practice at or below the starting volume grade. The cross-subject branch minimizes steps within that constraint. Both branches use only five-four practice for 20,212 of 22,064 placements. Check publisher and teaching order separately.

Placements needing general practice fell from 5,914 to 1,852. Inspect individual steps in `general-review.csv`. The longest five-four route takes nine steps. For 3,631 placements, `shortcuts.csv` retains a shorter R619 cross-subject alternative using general practice. Starting pairs and grades are unchanged.

## R619 · Both branches for five-four practice

Use R619 with R606 practice. New within-subject links in geography (60), biology (33) and chemistry (19) resolve the last 117 placement gaps from R618. The nine subjects now have 30,588 within-subject and 18,790 cross-subject links.

Under the R616 school schedule, all 22,064 practice placements across 92 edition–volume combinations have both branches. Look up the record ID from `routes/five-four/placements.csv` in the adjacent `steps.csv`. Export reports the record and topic if either branch is missing. Routes for 5,914 placements include general practice, so check editions and teaching order. This verifies registered practice only. Exhaustive textbook coverage remains unverified.

## R618 · Reading historical evidence in the five-four system

Pair R618 with R606 practice. The 87 new history links include sorting evidence by theater of war before assessing the scope of a turning point. Under the R616 school schedule, all 784 history placements now offer both branches, resolving 90 gaps from R617.

Across nine subjects, 21,947 of 22,064 five-four placements have both branches. Filter either step count for zero in `routes/five-four/placements.csv` to locate the remaining 60 geography, 33 biology and 24 chemistry entries. These counts cover registered practice only.

## R617 · Within-subject review for five-four placements

Use R617 with R606 practice. The graph adds 83 links within history (43), English (15), mathematics (13) and Chinese (12). For example, learners interpret finds at Zhoukoudian before citing the evidence on an exhibit label. The graph now has 30,389 within-subject and 18,790 cross-subject links.

With the same local schedule as R616, 21,857 of 22,064 placements support both branches, up by 183. Filter either step count for zero in `routes/five-four/placements.csv` to find 90 history, 60 geography, 33 biology and 24 chemistry entries still missing a branch. Volume grades, starting question pairs and main topic grades are unchanged.

## R616 · Local history schedule and chapter references

Pair R616 with R606 practice. Gaogezhuang Central Junior High School in Laiyang lists Chinese History volumes 1–2 for grade 6, volumes 3–4 for grade 7 and World History volumes 1–2 for grade 8 in its [fall 2025](https://www.yantai.gov.cn/art/2025/9/22/art_72453_3290555.html) and [spring 2026](https://www.yantai.gov.cn/col/col72453/art/2026/art_8787eba24f774ef78b58ac70b3de83c7.html) catalogs. This local schedule applies to 784 history entries and routes using them. See `routes/five-four/history-schedule.csv`. The catalogs do not establish approval years, page numbers or other schools’ schedules.

Across 92 edition–volume combinations in nine subjects, 22,064 entries have practice and 21,674 have both branches. Of the 390 missing a branch, 136 are history entries. Five further chapter summaries link to 11 existing question pairs in `chapters.csv`. These links do not imply coverage of every page.

## R615 · Practice by volume in the five-four school system

Pair R615 with R606 practice. Filter `routes/five-four/placements.csv` by edition, volume and unit, then find the record ID in `steps.csv` for the original questions and both branches. Check the edition of general practice suggestions. Zero steps indicate no eligible path.

Of 22,069 entries with 五四 in the edition name, 21,280 across eight subjects and 86 edition–volume combinations have grade-specific practice for 5,228 distinct topics. Both branches are available for 21,026 entries. Another 254 lack at least one branch. The volume grade differs from the main grade for 11,786 entries. The index preserves both and reads 726 Chinese grades from explicit volume titles.

The separate `review.csv` lists 784 history entries without confirmed volume grades and five entries without assigned questions (four civics, one mathematics). Counts cover registered entries only.

## R614 · Connections within geometry

Pair R614 with R606 practice. Thirty new mathematics links include using the altitude of a triangle in an axial section to distinguish a cone’s height from its slant height. The nine subjects have 30,306 within-subject and 18,790 cross-subject links.

Compared with R613, 31 starts in `routes/by-grade.csv` have shorter paths with unchanged earliest grades. The three five-step paths now take two, three and two steps. The maximum is four steps for 265 starts. Steps can include backward review and do not count required lessons.

## R613 · Grade 6 English across subjects

In the R613 graph package, match the original cards by activity ID with `english/grade6-lower-transfer-student.csv`. The 20 new tasks connect to Chinese (12), mathematics (5) and civics (3). Use `english/grade6-lower-transfer-teacher.csv` for sample answers, marking criteria and related R606 question IDs. EN6B-15 supplies past forms without assigning grade 7 English questions.

The tasks add 18 cross-subject links and use two existing ones. They are counted separately from the question bank. The 20 page references for the new PEP English grade 6 second volume for learners starting in grade 3 remain unverified.

## R612 · Page content and fragment checks

Use R612 with R606 practice. Filter `review/web-evidence.csv` by topic to check URLs, sections and access notes. Of 15 same-page alternatives missing separate records in R611, nine returned the text and fragment directly. Five returned HTTP 403 but had readable search results. One returned HTTP 404. The last six still need direct checks. All 97 topic–URL combinations have review records, including failed requests.

For NASA imagery, read Observing in Infrared before How to Interpret Common False Color Images. The USGS water-quality page now records a failed direct recheck alongside the earlier fragment check.

## R611 · Review sources by URL

Pair R611 with R606 practice. Filter `review/web-evidence.csv` by topic for sections, access notes and follow-up actions. The 69 web entries in R610 span 97 topic–URL combinations. All 69 have some recorded checks. Absence of a printed page does not indicate whether a website has been checked. Fifteen same-page alternatives need separate location checks. The history writing guide now identifies sections on footnotes, conflicting evidence and citation examples. There are still 21 textbook entries under review.

Two new links connect fair comparisons in English materials to geometry problems with equal bases and heights. The nine subjects have 49,048 links and three five-step starts in the grade-based routes.

## R610 · From word riddles to Sudoku

Pair the R610 graph with R606 practice. Eleven new links include checking each clue in a riddle and ruling out conflicting cells in Sudoku. Compared with R609, 24 starts have shorter routes in `routes/by-grade.csv`, with five five-step starts remaining out of the previous 16. The nine subjects have 49,046 links.

Of 21 open entries in `review/textbooks.csv`, 20 concern the new PEP English grade 6 second volume for learners starting in grade 3. Pilot materials do not establish textbook pages. Another 69 web references remain in `review/web.csv`. These counts cover registered review items only.

## R609 · Comparing negative numbers in a weather table

Pair the R609 graph with R606 practice. Sixteen new links include matching months and units in an English weather table before comparing −2°C and −8°C. Compared with R608, 33 starts have shorter paths in `routes/by-grade.csv`, including 16 that went from five steps to one. Sixteen five-step starts remain. The nine subjects now have 49,035 links.

## R608 · Shorter routes for elementary mathematics

Pair the R608 graph with R606 practice. Seven links from Chinese and civics to mathematics connect skills such as mapping a story to counting the legs of a round trip. Compared with R607, 11 starts have shorter routes in `routes/by-grade.csv`. The maximum fell from seven steps to five, with 32 starts still at five. The nine subjects have 30,276 within-subject and 18,743 cross-subject links. Route length does not measure learning difficulty.

## R607 · Find practice within and across subjects

Filter `routes/grade-practice.csv` in the R607 graph by starting ID. Do step 0, then follow either branch from that same starting point. Look up each subject and question ID in the R606 student and teacher files. When tracing an edge backwards, read its rationale in the original direction.

Across 88,105 rows for 25,822 starts, every topic and practice grade stays within the starting grade. Eight physics starts use independent exercises after a teacher checks readiness. See `routes/physics-independent/` for tasks and `routes/by-grade.csv` for unchanged textbook routes. This check does not establish teaching order within a grade or exhaustive textbook coverage.

## R606 · Both practice modes for all registered pairs

Use the R606 graph and practice packs together. Biology adds 14 basic and 22 transfer questions and links 25 existing items to close the last 61 gaps. The bank holds 151,980 questions. All 38,655 registered outcome–topic pairs across 4,362 outcomes have both modes. See `outcome-coverage.csv` and `outcome-questions.csv`. Only the header remains in `review/outcome-gaps.csv`.

All 25,822 topics have same-subject links. The prerequisite graph is acyclic, with 30,276 same-subject and 18,736 cross-subject edges covering all 36 subject combinations. For undirected browsing without grade restrictions, 21,149 topics have direct cross-subject links, 4,083 need one same-subject step first and 590 need two. This does not imply directed reachability. Textbook completeness, link rationale and classroom performance require separate review.

## R605 · Biological models and evidence

Use the R605 graph and practice packs together. Ten new basic and six new transfer questions (IDs containing `model-evidence-`) plus 65 existing exercises close 33 junior and 48 senior biology gaps. Students compare population densities across different areas, distinguish snapshots from trends and check whether two timestamps share a common reference.

The bank holds 151,944 questions. Of 38,655 registered pairs, 61 still lack one mode across junior biology (11) and senior biology (50). See `review/outcome-gaps.csv`. Textbook completeness and graph relationships require separate verification.

## R604 · Comparing sources in senior history

Use the R604 graph and practice packs together. Senior history adds 14 basic and eight transfer items (IDs containing `senior-source-comparison-`) and links 91 existing questions. Students distinguish namesakes in migration records, compare scheduled and actual train services, and check payments against agreed amounts. All 2,529 registered history pairs now have both modes, including 1,534 in junior and 995 in senior history.

The bank holds 151,928 questions. Of 38,655 registered pairs, 142 in biology still lack one mode. See `review/outcome-gaps.csv`. Textbook completeness, historical sources and graph relationships require separate verification.

## R603 · Junior history practice coverage

Use the R603 graph and practice packs together. Junior history adds 23 basic and two transfer items (IDs containing `junior-source-check-`) and links 45 existing questions. All 1,534 topic links across 183 registered junior history outcomes now have both modes. Students distinguish exam permits from admission records, check whether accounts are independent and relate labour records to irrigation schedules.

The bank holds 151,906 questions. Of 38,655 registered pairs, 255 still lack one mode across senior history (113) and biology (142). See `review/outcome-gaps.csv`. Practice coverage does not establish textbook completeness or verify historical sources.

## R602 · Evaluating sources in junior history

Use the R602 graph and practice packs together. Six new basic and 14 new transfer questions (IDs containing `historical-evidence-`) plus 46 existing exercises close 66 gaps. Students check whether a chronicle covers the period in question, distinguish murals from modern adaptations and compare units across historical datasets.

The bank holds 151,881 questions. Of 38,655 registered pairs, 325 still lack one practice mode across junior history (70), senior history (113) and biology (142). See `review/outcome-gaps.csv`. Textbook completeness and source verification require separate checks.

## R601 · Basic and transfer practice across English

Use the R601 graph and practice packs together. Senior English adds 23 basic and 21 transfer questions (IDs containing `senior-context-review-`) and links 35 existing items to close 79 gaps. Students compare explanations, interpret irony, clarify indirect requests and check possessives. All 13,511 registered English outcome–topic pairs now have both modes, including 8,883 in compulsory education and 4,628 in senior high school.

The bank holds 151,861 questions. Of 38,655 registered pairs, 391 still lack one mode across history (249) and biology (142). See `review/outcome-gaps.csv`. These figures do not establish textbook completeness or replace reading aloud, live conversation and classroom observation.

## R600 · Audience and purpose in senior English

Use the R600 graph and practice packs together. Nine new basic and nine new transfer items (IDs containing `audience-purpose-`) plus 27 existing exercises close 45 gaps. Students turn a casual message into a formal application, clarify attendance conditions and use filming times to evaluate a park advertisement.

The bank holds 151,817 questions. Of 38,655 registered outcome–topic pairs, 470 still lack one mode across senior English (79), history (249) and biology (142). See `review/outcome-gaps.csv`. Textbook completeness and live conversation require separate checks.

## R599 · Reading and evaluating evidence in senior English

Use the R599 graph and practice packs together. Twelve new basic and eight new transfer items (IDs containing `senior-evidence-`) cover changing map boundaries, weekly visits versus new memberships, and the limits of staffing commitments. Another 29 existing questions close 30 gaps. The evening theatre item tests both the distinction between promotion and itinerary conditions and the entry information a visitor needs.

The bank holds 151,799 questions. Of 38,655 registered outcome–topic pairs, 515 still lack one practice mode across senior English (124), history (249) and biology (142). See `review/outcome-gaps.csv`. These figures do not establish textbook completeness.

## R598 · Compulsory English practice coverage

Use the R598 graph and practice packs together. Eleven new basic and five new transfer items (IDs containing `compulsory-application-`) plus 41 existing exercises complete both modes for all 8,883 topic links across 692 registered compulsory English outcomes. For example, students distinguish the date of a street photograph from its publication date and identify changes supported by the captions. Reading aloud, live conversation and classroom performance still need separate assessment.

The nine-subject bank holds 151,779 questions. Of 38,655 registered outcome–topic pairs, 565 still lack one mode across senior English (174), history (249) and biology (142). See `review/outcome-gaps.csv`. These figures cover registered links only and do not establish textbook completeness.

## R597 · Checking records and responding in English

Use the R597 graph and practice packs together. Nineteen new primary and junior English items (IDs containing `situated-task-`) and 13 existing exercises close 32 gaps. Students distinguish zero from missing data, attribute reported information and respond to a teammate whose last bus leaves before practice. See `teacher/英语听力.csv` for recording paths and transcript sources for the four listening items.

The nine-subject bank holds 151,763 questions. Of 38,655 registered outcome–topic pairs, 622 still lack one practice mode across English (231), history (249) and biology (142). See `review/outcome-gaps.csv`. Practice coverage does not establish textbook completeness or assess reading aloud and live conversation.

## R596 · Everyday tasks in primary English

Use the R596 graph and practice packs together. Sixteen new items (IDs containing `primary-use-`) and 26 existing exercises close 42 gaps. Students ask about sizes, predict story events from visual and verbal clues, interpret changes to event notices and distinguish preferences from group decisions. The nine-subject bank now holds 151,744 questions.

Of 38,655 registered outcome–topic pairs, 654 still lack one practice mode across English (263), history (249) and biology (142). See `review/outcome-gaps.csv`. Practice coverage does not establish textbook completeness or assess spoken and classroom performance.

## R595 · English listening evidence

Use the R595 graph and practice packs together. Linking 21 existing audio questions closed 22 gaps (10 basic and 12 transfer). The school book swap announcement supports both topic identification and listening for preparation requirements. The bank remains at 151,728 questions. After extraction, use question IDs in `teacher/英语听力.csv` to locate recordings, transcript sources and explanations.

Of 38,655 registered outcome–topic pairs, 696 still lack one practice mode across English (305), history (249) and biology (142). See `review/outcome-gaps.csv`. Oral retelling, live communication and textbook completeness require separate checks.

## R594 · English in context and learning strategies

Use the R594 graph and practice packs together. Filter question IDs by `paired-context-` for 14 basic and seven transfer exercises on perfect and passive forms, clause relationships, intercultural communication, reasoning and self-assessment. These written items assess comprehension and judgement in context. Listening and speaking require separate evidence. The Grade 9 first-volume verb appendix (Shanghai 5–4 edition) now pairs new textbook-only passive exercises for show and find with the existing transfer items. The shared topic retains its primary Grade 8 placement.

Of 38,655 registered outcome–topic pairs, 718 still lack one mode across English (327), history (249) and biology (142). See `review/outcome-gaps.csv`. This measure does not establish textbook completeness or student mastery.

## R593 · English place names, verbs and grammar in context

Use the R593 graph and practice packs together. The 16 new basic and 14 transfer questions cover countries and nationalities, geographical names, irregular verbs and questions for interviews and travel. Filter question IDs by `paired-usage-`.

Of 38,655 registered outcome–topic pairs, 739 still lack one practice mode across English (348), history (249) and biology (142). See `review/outcome-gaps.csv`. This measure does not establish textbook completeness or student mastery.

## R592 · Senior high math practice

Use both R592 archives. Senior high math adds 27 basic and 58 transfer questions on functions, geometry, vectors, sequences, probability, statistics and electives. Filter math IDs for `paired-senior-` to locate 50 numerical questions and 35 multiple-choice questions.

All registered math outcome–topic pairs now have both modes. Across nine subjects, 769 pairs still lack one mode, including 378 in English, 249 in history and 142 in biology. See `review/outcome-gaps.csv`. Coverage does not measure textbook completeness or student mastery.

## R591 · Geometry and statistics in compulsory education

Use both R591 archives. Filter the student and teacher math sheets for IDs containing `paired-geometry-` to find 23 numerical questions and 18 multiple-choice questions. Topics include inscribed angles, the Pythagorean theorem, counterexamples, sampling and possible outcomes.

All registered compulsory-education math pairs have both practice modes. The 85 remaining math gaps are in senior high. Across nine subjects, 854 registered pairs still lack one mode. See `review/outcome-gaps.csv` for individual entries.

## R590 · Math calculations and modeling

The R590 graph and practice archives include 50 new compulsory-education math questions, with 28 basic and 22 transfer tasks. Filter the student and teacher math sheets for IDs containing `paired-model-`. The 30 numerical answers were independently recalculated. The 20 multiple-choice questions cover equations, feasible solutions, functions and domains.

Math has 126 outcome–topic pairs with only one practice mode. Across 38,655 registered pairs in nine subjects, 463 lack basic questions and 432 lack transfer questions. See `review/outcome-gaps.csv`.

## R589 · Geography maps, regional comparisons and fieldwork

Use both R589 archives together. Geography adds 25 new questions and reuses 80 existing ones across 71 outcomes. Look up the 105 mappings in `outcome-questions.csv` for exercises on route distances, historical map comparisons and regional service areas.

All registered pairs in geography, Chinese, civics, physics and chemistry have both basic and transfer practice. Across nine subjects, 945 pairs still lack one mode. See `review/outcome-gaps.csv`. This measure does not establish page-by-page textbook coverage.

## R588 · Chemistry practice

Use the R588 graph and practice archives together. Thirty new questions cover 26 chemistry outcomes, with 12 questions for junior high and 18 for senior high. Filter `outcome-questions.csv` for IDs starting with `chemistry.` and containing `paired-concept-`, then use the full ID to match student and teacher sheets.

All registered pairs in Chinese, civics, physics and chemistry have both basic and transfer practice. Across the nine subjects, 1,050 of 38,655 pairs still lack one mode. These counts do not measure textbook completeness or student mastery.

## R587 · Independent cross-subject practice for physics

Eight physics topics have default textbook exercises one grade later than the topic grade. In the R587 graph archive, `routes/physics-independent/` offers alternatives for all eight. After checking what students have studied, assign six math connections and two chemistry connections from student.csv. Use teacher.csv for scoring and steps.csv to locate practice in the R586 exercise archive.

The 19 steps use 34 distinct question IDs. Independent questions have no textbook page attribution. Textbook grades, default routes and Longkou selections are unchanged. Across nine subjects, 1,080 registered outcome–topic pairs still lack one practice mode.

## R586 · Physics and chemistry practice

Use both R586 archives together. This release adds 28 physics questions. The 67 physics and 34 chemistry mappings reference 99 distinct exercises. Registered pairs in physics, Chinese and civics now have both practice modes. Under default grade assignments, eight physics topics still require cross-grade practice for cross-subject links.

Of 38,655 registered pairs, 578 lack basic practice and 502 lack transfer practice. Filter `review/outcome-gaps.csv` by subject. These counts cover registered mappings only.

## R585 · Chinese and civics practice

Use both R585 archives together. Twenty-one new questions and 14 existing ones complete 33 Chinese and two civics outcome–topic pairs. Supplementary Chinese references are recorded in `reviewed_questions`, preserving existing textbook placements.

All registered pairs for these two subjects now have both practice modes. Across nine subjects, 1,181 pairs still lack one mode. See `review/outcome-gaps.csv` for the list. Coverage counts do not assess classroom performance or the quality of student work.

## R584 · Math and English practice mappings

Use the R584 graph with the R582 practice archive. Across 42 math and 14 English outcomes, 98 references to existing exercises were added (58 basic and 40 transfer). Look up exercises and answers by ID in `outcome-questions.csv`.

Compared row by row with R583, `review/outcome-gaps.csv` has 70 fewer math pairs and 28 fewer English pairs. Among 38,655 registered outcome–topic pairs, 661 lack basic practice and 555 lack transfer practice. Practice coverage does not establish student mastery.

## R583 · History mappings and an itemized review list

Use the R583 graph with R582 practice. Across 58 history outcomes, 215 references to existing questions (167 basic and 48 transfer) reduced single-mode history pairs from 464 to 249.

Filter `review/outcome-gaps.csv` by subject, section or missing mode. Of 38,655 registered outcome–topic pairs, 719 lack basic practice and 595 lack transfer practice. Source checks verify question IDs and modes. Instructional alignment still needs teacher review.

## R582 · English appendix practice and coverage across nine subjects

Use the R582 graph and practice archives together. The 25 new basic questions and nine transfer questions cover place names, holidays, cultural terms and must. Match student prompts to teacher answers by ID.

All 4,362 registered outcomes now have both modes. Of 38,655 outcome–topic pairs, 1,529 still have a single mode, including 464 in history, 406 in English and 246 in math. In `outcome-coverage.csv`, compare the topic count with the count of topics with both modes. The scope of registered outcomes is unchanged.

## R581 · Restored standards mappings

Replace the R577–R580 graph archives with R581. A web index overwrote `outcomes.csv` in those exports. The R572 practice archive remains usable. The exporter now writes the tables separately and checks every standards row after packaging.

Checks against nine subject sources matched 4,362 outcomes, 38,655 topic mappings and 125,741 question references. Use `outcome-coverage.csv` to filter by question mode. In English, 25 outcomes lack basic questions and nine lack transfer questions. Across subjects, 1,563 outcome–topic pairs have only one mode. Counts cover registered outcomes only.

## R580 · Same-subject practice within grade

Pair R580 graphs with R572 practice. Look up a starting ID in `routes/same-by-grade.csv`. The direction column distinguishes reviewing a prerequisite from exploring a successor. Both exercises belong to the neighboring topic. For example, recall inverse-square distance scaling in gravitation before discussing how charge signs affect attraction and repulsion.

The 46 new links bring the totals to 30,276 within subjects and 18,736 across subjects. All 25,822 starting topics have a same-subject neighbor and paired exercises within grade. Eight physics starting topics still use later exercises in the default cross-subject table. Neighbor practice does not assess the starting topic itself.

## R579 · Biology web references and exercise provenance

Pair R579 graphs with R572 practice. Filter `review/biology-web.csv` by topic and edition. The 22 source records cover 28 URLs and 44 distinct exercises. Ten records have web-linked pairs. Twelve use standalone original pairs. Additional reading links do not count as exercises.

The December 16, 2026 check covered titles and anchors. A Europe PMC endpoint returned 503 and the table includes the corresponding OpenAlex link. Two titles were checked via search and one dictionary entry could only be traced to its portal. These checks do not establish passage-level coverage. One Zhejiang textbook entry remains separate in `review/textbooks.csv`.

## R578 · Grade 6 English classroom activities

The R578 graph pack contains 20 original tasks in `english/grade6-lower-student.csv`. Match IDs to sample responses and assessment criteria in `english/grade6-lower-teacher.csv`. Nineteen tasks offer optional R572 practice pairs. EN6B-15 supplies past-tense verbs and omits the Grade 7 exercises. Share only the student file with learners.

The December 16, 2026 check of the [national catalog](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json) covered 3,565 records in four parts of version 493379552. The sole matching Wu Xin Grade 6 second-semester English entry was the previously identified older edition. These activities are separate from verified textbook pages and diagnostic counts.

## R577 · Geography, history and chemistry web sections

Use R577 graphs with R572 practice. Filter `review/web-sections.csv` by subject or topic and follow the preferred reading link. The index connects 32 source records to 30 URLs, 41 practice pair records and 69 distinct exercises. Each row retains the original URL and review date.

On December 16, 2026, we located keywords directly at 24 URLs. Four returned HTTP 403 on direct access. Their text was checked through search, with anchors still unverified. The old FAO locust FAQ returned 404 and NASA’s remote sensing article redirected to an overview. Both entries prioritize checked archived copies. Web checks are separate from printed page coverage.

## R576 · Math web section index

Pair the R576 graph with R572 practice. Open `review/math-web-sections.csv` for section titles, links and question IDs. The 15 math enrichment topics span 16 links, 17 pair records and 32 distinct exercises. The former STAT 462 link returned 404. See [Penn State STAT 501 section 12.2](https://online.stat.psu.edu/stat501/Lesson12#uncorrelated-predictors) for the example on uncorrelated predictors.

On December 16, 2026, we checked responses, titles or keywords and existing anchors. Web sections remain separate from printed textbook pages in the review lists.

## R575 · Source review and alternate practice

Pair the R575 graph with R572 practice. Open `review/textbooks.csv` for 20 PEP Grade 6 English second-semester entries and one Zhejiang Science Press biology entry. Another 69 records in `review/web.csv` were screened by URL and still require publisher and section checks. All 90 pending records across 87 topics remain visible.

Each row links an alternate page and a pair of questions to a cross-subject route and destination exercises. A shared selection rule resolves seven discrepancies between review and graph pages. Alternate exercises do not establish coverage in the pending edition.

## R574 · Physics routes under a local textbook schedule

Pair R574 graphs with R572 practice. Under the unchanged default grades in `routes/by-grade.csv`, 25,814 of 25,822 starting topics reach another subject within grade. Eight physics topics use later practice. A new link connects vector projection to perpendicular velocity, bringing the totals to 30,230 same-subject and 18,736 cross-subject links.

[Longkou Chongshi Middle School’s 2026–2027 textbook list](https://www.yantai.gov.cn/col/col94288/art/2026/art_1f07c2d1730d44f6b9c2406690b2126c.html) places PEP Physics Compulsory 3 in Grade 10 and Selective Compulsory 2 and 3 in Grade 11. Applying only these assignments to 351 practice entries gives all 25,822 topics a route within grade. See `routes/longkou-2026/by-grade.csv` and the accompanying `physics.csv` for original grades, local assignments, pages and question IDs. The list establishes neither actual lesson order nor national practice.

## R573 · Evidence and privacy in biology lessons

Use the R573 graph with R572 practice. Grade 11 students revisit pages 76 and 86 of PEP Biology Compulsory 2 to check the scope of claims and protect personal information. Four original questions apply these ideas to reports and classroom summaries. Grade 12 elective entries remain available. The grade of a reference alone does not establish mastery of the application.

The nine subjects have 30,230 same-subject links and 18,735 cross-subject links. Of 25,822 starting topics, 25,814 have routes within grade. See `routes/grade-review.csv` for eight physics topics whose paired exercises currently use later materials.

## R572 · Reading equatorial Pacific circulation diagrams

Use R572 for both packs. PEP Geography Selective Compulsory 1, page 74, describes rising and sinking air in a normal year. Figure 4.18 on page 75 asks readers to complete the circulation arrows. Two original diagrams leave out the surface flow and the upper return flow respectively. The second places east on the left. A new link connects thermal circulation to the Walker circulation.

The nine subjects have 151,363 diagnostic questions, 30,228 same-subject links and 18,735 cross-subject links. Of 25,822 starting topics, 25,812 have routes within grade. See `routes/grade-review.csv` for eight physics and two biology topics still under review.

## R571 · English practice and source pages

Use the R571 graph with R570 practice. Grade 3 applies the festival record method from Yilin page 70 to Dragon Boat Festival cards. Grade 6 revisits changes to weather-dependent plans from Grade 4 PEP page 58 before checking updated notices. Grade 10 uses restrictive clauses from PEP Book 1 page 52 to examine how commas affect scope. These six existing original questions extend textbook methods. The page references do not establish that the full applications appear in the books.

The nine subjects have 30,227 same-subject and 18,735 cross-subject links. Of 25,822 starting topics, 25,811 have routes within grade. See `routes/grade-review.csv` for eight physics, two biology and one geography topic still under review.

## R570 · Applying earlier math methods

Use R570 for both packs. Six original questions and three links within math build on textbook methods. Grade 6 applies tie rules after adding scores as in Grade 4, second semester, page 75. Grade 7 uses equidistance from page 135 of the second semester to construct a perpendicular through a given point. Grade 9 groups ordered coin outcomes from page 165 of the first semester to explain unequal probabilities under an early stopping rule. The added conditions and scenarios are original.

The nine subjects have 151,361 diagnostic questions, 30,226 same-subject links and 18,735 cross-subject links. Of 25,822 starting topics, 25,808 have routes within grade. See `routes/grade-review.csv` for the remaining 14 across physics (8), English (3), biology (2) and geography (1).

## R569 · Historical sources and geographic evidence

Use R569 for both packs. Grade 7 history uses the example of Xu Xiake’s diary and its later compilation to distinguish firsthand observations from later interpretations. Grade 10 geography compares short-term drift with daily net displacement and revisits Grade 7 seafloor maps to test claims about coastal materials. The simulated diary and coastal legends are original scenarios.

The nine subjects have 151,355 diagnostic questions. Of 25,822 starting topics, 25,805 have routes within grade. See `routes/grade-review.csv` for the remaining 17 in physics (8), English (3), math (3), biology (2) and geography (1).

## R568 · Four English practice pairs for cross-subject routes

Use R568 for both the graph and practice packs. Grade 6 thank-you notes and Grade 10 meeting reports reuse four questions. Two new questions cover Grade 8 body language and two cover craftsmanship. The latter revisit Grade 9 material in Grade 10 by asking whether a retest matches a product claim. The textbook pages supply themes or methods. The video call and map test are original scenarios.

The nine subjects contain 151,351 diagnostic questions. Of 25,822 starting topics, 25,802 reach another subject within grade. See `routes/grade-review.csv` for the remaining 20 across physics (8), English (3), math (3), geography (3), biology (2) and history (1).

## R567 · Four grade-matched math pairs

Use the R567 graph with R562 practice. Eight existing questions now link to previously indexed BNU first-semester pages. Grade 3 page 25 covers compass directions and Grade 7 page 124 covers copying an angle. Grade 9 pages 167 and 176 supply methods for enumerating equally likely outcomes and comparing frequencies. The inheritance and weather scenarios are original applications.

25,798 starting topics have routes within grade. The 24 remaining cases in `routes/grade-review.csv` span physics (8), English (7), math (3), geography (3), biology (2) and history (1).

## R566 · Page selection for cross-subject practice

Use the R566 graph with R562 practice. Page-linked question pairs now favor the same grade, then the nearest earlier grade, then the nearest later grade. For example, the Grade 5 triangle inequality topic now uses Grade 4 exercises. Original textbook grade labels are unchanged.

Of 25,822 starting topics, 25,794 have a route within grade. Inspect editions, volumes, page references and question IDs in `routes/grade-review.csv` for the remaining 28 topics across physics (8), math (7), English (7), geography (3), biology (2) and history (1). Grade 6 English thank-you notes have original exercises but still lack a verified Grade 6 page-linked pair.

## R565 · Cross-subject routes within the starting grade

Pair the R565 graph with R562 practice. Seven new same-subject and 19 new cross-subject links bring the totals to 30,223 and 18,735. For example, apply observation journal skills from Chinese to geography by matching dates and framing before comparing two images of the same river reach.

Checks of `routes/by-grade.csv` found 25,789 starting topics with a route within grade, including 17,942 direct connections. For the other 33 topics the selected starting exercises exceed the topic grade. Check grade-specific textbook pages and question pairs before assigning these items in math (11), physics (9), English (7), geography (3), biology (2) and history (1).

## R564 · Grade-aware cross-subject practice

Use the R564 graph and R562 practice pack. Filter `routes/by-grade.csv` by starting subject and grade. Compare the earliest usable grade with the starting grade. The search minimizes the highest grade across topics and selected exercises, then minimizes steps. Reverse steps are for review. Check term and unit order separately.

Of 25,822 starting topics, 25,763 can reach another subject within their grade ceiling, including 17,923 directly. The 59 requiring later content span math (18), Chinese (11), English (11), physics (9), geography (4), civics (3), biology (2) and history (1). The three-step result below applies without a grade ceiling.

## R563 · English preparatory classroom rechecks

Use the R563 graph with the R562 practice pack. Match the topic ID in `english-prep/recheck.csv` to the first observation. Each of the 17 Grade 1 and 65 Grade 2 activities includes practice pairs within English and in another subject. Change the materials or roles and record the response and any prompts. These original activities draw on Table 21. All 82 remain classroom observations outside the direct standards count.

One new same-subject link and 27 cross-subject links bring the nine-subject totals to 30,216 and 18,716 respectively. Of 25,822 registered topics, 21,140 reach another subject directly, 4,092 in two steps and 590 in three.

## R562 · Civics in grades 7–9

Use both R562 archives. The final 27 registered civics topics now link to standards through 52 new scenarios and two existing textbook questions. Tasks include checking effective dates, comparing development indicators and tracing international initiatives through implementation. All 1,390 registered civics topics have direct links. The 82 remaining items across the nine subjects are preparatory English activities with classroom observation records.

## R561 · Grade 6 civics scenarios in the five-plus-four system

Use both R561 archives. The 28 new questions across 14 pages of volume 2 cover public responsibilities, consumer records and the difference between attribution and permission to republish. Find original reading tasks in `civics/reading.csv` and look up source pages for the new pairs in `registered-page-notes.csv`. Of 1,390 civics topics, 1,363 have direct standards links. The remaining 27 are in grades 7–9.

## R560 · Grade 6 civics in the five-plus-four system

Use the R560 graph archive with the unchanged R559 practice archive. Following [printed page 16 of the revised standard](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694507c3c22f1/1766131651_7953_76375.pdf#page=19), 66 existing questions across 33 topics now link to stage 3. Grade 6 junior secondary evidence requires a basic and transfer pair on the same page of the five-plus-four edition. Of 41 pending civics topics, 14 are in grade 6. Use `standards-review.csv` for current status. The R535 review table is historical.

## R559 · Grade 6 primary civics

Use both R559 archives. Thirty new scenarios across 15 primary topics cover factual reporting, consumer concerns, intercultural learning and environmental protection. Find the original page questions in `civics/reading.csv` and search for `civic-action` in `outcome-questions.csv` for the new pairs. Of 1,390 registered civics topics, 1,316 have direct standards links. All 74 remaining topics belong to junior secondary education, including 47 in grade 6 of the five-plus-four system.

## R558 · Reading historical sources in grade 5 civics

Use both R558 archives. Each of 13 pages in grade 5 volume 1 has a basic question and a transfer question. Students separate eyewitness accounts from commentary, distinguish historical events from commemorations and use mission records to explain progress in spaceflight. Find source pages by question ID in `registered-page-notes.csv`. Of 1,390 registered civics topics, 1,301 have direct standards links. The remaining 89 are in grades 6–9.

## R557 · Everyday choices and evidence in primary civics

Use both R557 archives. The 22 new questions cover the last eight registered topics awaiting standards links in grades 1–4 and three more in grade 5. Students apply shared borrowing rules and distinguish bar height from totals, national trends from family experiences and attendance from learning outcomes. Of 1,390 registered civics topics, 1,288 have direct standards links and 102 await review.

## R556 · Everyday decisions in primary civics

Use both R556 archives. Thirteen topics gain 26 original questions on family care, shared duties, honest reporting, public facilities and cooperation across ethnic groups. Find the original reading tasks in `civics/reading.csv` and search for `civic-action` in `outcome-questions.csv` for the new basic and transfer questions. Of 1,390 registered civics topics, 1,277 have direct standards links and 113 await review.

## R555 · Reading biology diagrams and historical sources

Use both R555 archives. Eight questions on printed pages 5, 124, 125 and 129 of Jishao grade 7 volume 1 cover microscope lighting and focus, silk trade and local production, visible cocoons and available slots, and early records of food technology. Look up question IDs in `registered-page-notes.csv`. All 1,950 registered biology topics now have direct standards links. Six numbered sections across the five PEP senior biology volumes still lack exercises tied to their own textbook pages.

## R554 · Biology diagrams and historical evidence

Use both R554 archives. Ten reading topics keep their original page questions and gain 20 separate concept questions. Search for `concept-check` in the question IDs in `outcome-questions.csv`. Students distinguish successive views of one structure from simultaneous views of several structures and assess whether award coverage independently supports claims about research. Of 1,950 biology topics, 1,946 have direct standards links and four await review.

## R553 · Evaluating evidence in biology

Use both R553 archives. Four pairs of questions cover printed pages 23 and 42 in Jishao grade 8 volume 2 and pages 105 and 143 in BNU grade 7 volume 2. Students interpret research timelines, compare yield per unit area, distinguish smell from taste and check for missing baseline measurements. Of 1,950 biology topics, 1,936 have direct standards links and 14 await review.

## R552 · Reading evidence in junior biology

Use the R552 graph and practice archives together. Each of 12 pages across both PEP grade 7 volumes and grade 8 volume 2 has a basic question and a transfer question. Students distinguish individual contributions from teamwork, interpret microscope diagrams and compare probability predictions with small samples. Look up question IDs in `registered-page-notes.csv`. Of 1,950 biology topics, 1,932 have direct standards links and 18 await review.

## R551 · Probability and evidence in grade 8 biology

Use both R551 archives. Sixteen original exercises refer to printed pages 10, 11, 38, 50, 85, 124, 130 and 131 of the Suke grade 8 second volume. Check page references in `registered-page-notes.csv` by question ID. Tasks include independent draws, image magnification and distinguishing publication history from evidence for natural selection. Of 1,950 recorded biology topics, 1,920 have direct links and 30 await review.

## R550 · Reading evidence in grade 7 biology

Use both R550 archives. Eighteen original questions refer to nine pages of the Beijing Normal University Press grade 7 first volume. They cover circulation, counting records, cell images and flowering plant life cycles. Find page links and PDF hashes by question ID in `registered-page-notes.csv`. The unnumbered project introduction is on PDF page 140. Of 1,950 recorded biology topics, 1,912 have direct curriculum links and 38 await review.

## R549 · Observations and explanations in biology

Use both R549 archives. Fourteen original questions cover plant water loss, protein models, cell differentiation, DNA records, human regulation and phototropism. Match the reading exercises in `biology/reading.csv` with the linked questions in `outcome-questions.csv` by topic ID to check how students distinguish observations from explanations. Of 1,950 recorded biology topics, 1,903 have direct links and 47 await review.

## R548 · Biology classification and diagram reading

Pair the R548 graph and practice archives. Eighteen new questions cover nine readings on algae, fungi, elemental composition, cell images and inheritance diagrams. Use the topic ID to compare the original pairs in `biology/reading.csv` with curriculum questions in `outcome-questions.csv`. Of 1,950 recorded biology topics, 1,896 have direct links and 54 await review.

## R547 · Senior chemistry and cross-subject data comparisons

Pair the R547 graph and practice archives. Seven senior chemistry readings each gained a basic and a transfer question. Match topic IDs in `chemistry/reading.csv` to `outcome-questions.csv` to compare original and curriculum-linked exercises. Three new links connect chemistry topics. A fourth links grade 7 biology to grade 10 chemistry to distinguish stocks from production over time. All 1,785 recorded chemistry topics have direct curriculum links. Inventory completeness still requires separate verification.

## R546 · Chemistry records and materials data

Use both R546 archives. Fourteen original exercises draw on the Beijing grade 9 first volume (pages 2, 14, 22 and 62), second volume (pages 24 and 101), and senior Structure and Properties of Matter (page 97). The steel output comparison uses Table 7-4. The alloy hardness comparison uses fictional data. See `registered-page-notes.csv` for page links and PDF hashes. Of 44 chemistry readings, 37 have direct curriculum links and 7 remain under review.

## R545 · Grade 9 chemistry source review

Use both R545 archives. Sixteen original exercises refer to printed pages 6, 8, 14, 32, 41, 56, 154 and 198 of the Shanghai Education Press grade 9 first volume. Look up each question ID in `registered-page-notes.csv` for its curriculum link, page URL and SHA-256 of the complete PDF. The original reading pairs remain in `chemistry/reading.csv`. Of 44 chemistry readings, 30 have direct links and 14 remain under review.

## R544 · Structural evidence in senior chemistry

Pair both R544 archives. Twelve new questions cover bond parameters, model predictions and measurements, functional groups and spectra. Two existing exercises on the bilingual glossary in the Luke edition, selective compulsory volume 2, page 133, have source notes in `registered-page-notes.csv`. Of 44 chemistry readings, 22 now have direct curriculum links and 22 remain under review.

## R543 · Interpreting materials and data in junior chemistry

Use the R543 graph and practice archives together. Eighteen new questions cover nine topics. In `cross-practice.csv`, follow physics links from thickness estimates and conducting components to film comparisons and material selection, or use unit rates from math to compare household heating costs. All 44 chemistry readings remain available. Fifteen now have direct curriculum links through additional questions and 29 remain under review.

## R542 · Applying chemistry concepts

Pair the R542 graph and practice archives. Twelve original questions cover relative mass, solubility, amount of substance, atomic models and two sets of equilibrium problems. Use the topic ID to find the original reading exercises in `chemistry/reading.csv` and the new questions in `outcome-questions.csv`. Six of the 44 chemistry readings now have direct curriculum links through these questions. The other 38 remain under review.

## R541 · History source review

Use both R541 archives together. Six original questions draw on grade 7 volumes 1 and 2 (pages 49 and 80 respectively) and senior Economic and Social Life (page 92). They address bronze bells as evidence, Song lyrics and urban life, and units in disaster relief records. All 1,797 recorded history topics have direct curriculum links. The completeness of the textbook and curriculum inventories still needs independent verification. Across the nine subjects, 315 topics remain under review. Look up question IDs in `registered-page-notes.csv` for 334 records with source notes and hashes of individual images or entire PDFs.

## R540 · Historical sources and statistical comparisons

Use both R540 archives together. Twelve original questions address counting rods, sports records, multilateral cooperation, wartime declarations and postwar institutions, responses to scientific writing, and conferences versus organizations. Three new links connect history topics. A fourth takes grade 6 math into grade 8 history by comparing counts of matches and reports of the same match. Three history topics remain under review among 318 across nine subjects.

## R539 · Interpreting historical sources

Use the R539 graph and practice archives together. Eight original questions explore alternate novel titles and independent evidence, library catalogues, regional symbols and dated records, and ancient Mesopotamian and Egyptian calendars. All 13 history readings retain their original exercise pairs in `history/reading.csv`. Four topics now have direct links through the new questions in `outcome-questions.csv`. Nine remain under review. Across nine subjects, `support-index.csv` now lists 324 topics and 1,502 distinct exercises.

## R538 · Review index for nine subjects

Pair the R538 graph with the R537 practice archive. Filter the 328 entries in `support-index.csv` by subject and grade, then open the listed file for reading prompts or English observation tasks. Each starting topic and its two destinations have basic and transfer exercises, drawing on 1,522 distinct questions. Check destination grades in `topics.csv` before assigning work. Lookup paths do not establish direct curriculum alignment.

## R537 · Senior mathematics and civics reading

Use both R537 archives together. Six new original questions cover set notation, number systems and bisection error bounds alongside the original exercises. For 126 civics topics, `civics/reading.csv` pairs teacher prompts and assessment criteria with same-page exercises and routes within and across subjects. Of 25,822 recorded topics, 25,494 have direct curriculum links. The remaining 328 comprise 246 guided readings and 82 preparatory English activities.

## R536 · History outcomes and cross-subject practice

Use the R536 graph archive with the R533 practice archive. History adds 646 topic links and 1,292 exercises paired by page across 186 curriculum outcomes. Shared Grade 8–9 volumes are checked against their stated range. The 13 remaining topics have teacher prompts, assessment criteria and exercise pairs in `history/reading.csv`. They do not count as direct matches.

All 1,797 history topics have within-subject links and 1,404 link directly to other subjects. The [history practice routes](content/textbooks/history-cross-routes.csv) cover the remaining 393 in two steps (343) or three (50). Look up the starting ID and step. Reverse traversal preserves prerequisite direction.

## R535 · Civics and grade alignment

Use the R535 graph archive with the R533 practice archive. Civics adds 967 direct links and 1,934 exercises. All 1,390 topics have within-subject links and 1,311 have direct cross-subject links. The [practice routes](content/textbooks/civics-cross-routes.csv) cover the rest in two steps (75) or three (4). Of the 126 pending topics, [44 come from Grade 6 junior textbooks in the five-four system](content/textbooks/civics-five-four-review.csv). Their same-grade references are for review only.

Source declarations now reflect the questions cited. Additional textbook sources require a basic and transfer pair on the same page at the correct grade. English revisions cover 383 grade placements and move 53 contextual vocabulary items from the country index to vocabulary outcomes. Three Grade 10 math topics retain their questions but no longer count toward compulsory-school outcomes. Run `cargo run --bin jenny-knowledge -- check` to verify the catalog.

## R534 · Chemistry outcomes and guided reading

Use the R534 graph archive with the R533 practice archive. Chemistry adds 1,275 topic links (608 junior and 667 senior) with 2,550 exercises paired by page. The remaining 25 junior and 19 senior topics are listed in `chemistry/reading.csv` with teacher prompts, assessment criteria, exercise IDs and routes within and across subjects. They do not count as direct matches. Interpreting diagrams and records does not replace required student experiments.

All 1,785 chemistry topics have within-subject links and 1,416 connect directly to other subjects. The [chemistry practice routes](content/textbooks/chemistry-cross-routes.csv) cover the remaining 369 in two steps (321) or three (48). Look up the starting ID and step, then find the exercise IDs in the R533 practice archive. Reverse traversal preserves prerequisite direction.

## R533 · Biology outcomes and guided reading

Biology now links 1,281 additional topics to curriculum outcomes through 2,562 exercises paired by page. These include 560 Grade 7 topics, 367 Grade 8 topics and 354 senior topics. Another 63 await review, including 28 in Grade 7, 15 in Grade 8, 16 in Grade 10 and 4 in Grade 11.

In the graph archive, `biology/reading.csv` gives a follow-up question, assessment criteria, a same-page exercise pair and two routes for each of these 63 topics. Use the IDs to find exercises in the R533 practice archive and the original links in `relations.csv`. These activities do not count as direct curriculum matches.

All 1,950 biology topics have within-subject links. Of these, 1,645 link directly to other subjects. The [biology practice routes](content/textbooks/biology-cross-routes.csv) cover the rest in two steps (270) or three (35). Look up the starting ID. Reverse traversal preserves prerequisite direction.

## R532 · Geography curriculum and cross-subject practice

All 2,073 registered geography topics now have direct curriculum links. This update connects 458 Grade 7, 553 Grade 8 and 393 senior topics to 2,808 exercises paired by page. We revised 40 exercises in 20 pairs under the same IDs to test map reading, calculations or evidence evaluation. Page references locate the source material. The project supplies the new scenarios and data. Use the R533 graph and practice archives together.

All 2,073 geography topics have within-subject connections. Of these, 1,715 link directly to other subjects. The [geography practice routes](content/textbooks/geography-cross-routes.csv) cover the rest in two steps (320) or three (38). Look up the starting ID. Reverse traversal preserves prerequisite direction.

## R531 · Physics curriculum and cross-subject practice

All 2,383 registered physics topics now have direct curriculum links and within-subject connections. This update links 1,704 topics to 3,408 existing exercises. We revised 110 exercises in 55 pairs under the same IDs to test calculations and explanations. Page references locate the study material. The project supplies the new scenarios, data and answers. Classroom experiments and teacher review remain separate.

Of these topics, 2,015 connect directly to other subjects. The [physics practice routes](content/textbooks/physics-cross-routes.csv) cover the rest in two steps (333) or three (35). Look up the starting ID. Reverse traversal is for reference only.

## R533 · Practice review and paths across nine subjects

R530 links 2,792 Chinese topics to 145 outcomes via 5,584 existing exercises paired by source page. All 3,188 registered Chinese topics have standards and same-subject links. Of these, 2,633 have direct cross-subject links. The [practice routes](content/textbooks/chinese-cross-routes.csv) cover the other 555 by starting ID and step. Reverse lookup preserves prerequisite direction. Oral reading, whole-book reading and independent writing still need classroom evidence. Use the R533 graph and practice archives together.

R529 links 828 senior English topics to 189 outcomes through 1,656 existing exercises paired by source page. All 5,605 registered English topics in grades 3–12 now have direct links. The graph archive includes `english-prep/topic-observations.csv` for 82 grade 1–2 topics. Classroom observations remain separate from scored evidence.

R528 links 2,350 English topics in grades 7–9 to 176 outcomes through 4,700 existing exercises paired by source page, including 11 Level 3+ argumentation pairs. Of these topics, 2,141 have direct cross-subject links. For the other 209, filter the [practice routes](content/textbooks/english-junior-cross-routes.csv) by starting ID and follow the numbered steps. Reverse lookup preserves the original prerequisite direction.

R527 links 457 grade 5 and 454 grade 6 English topics to 121 outcomes through 1,822 existing exercises paired by source page. Of these pairs, 749 support Level 2. The [grade 6 index](content/textbooks/english-grade6-54-links.md) lists 162 pairs from junior secondary textbooks in the five-plus-four system under general Level 3 outcomes.

R526 links 116 grade 3 and 195 grade 4 English topics to 52 Level 1 outcomes through 622 existing exercises paired by source page. All 525 registered English topics in these grades have direct links. Independent speaking and writing still require classroom evidence. Grades 1–2 follow the [preparatory activities](content/standards/english.md).

R525 links 718 grade 10 math topics to 123 outcomes through 1,436 existing exercises paired by source page. Three pairs revisit earlier requirements for elapsed years, fractional measurement and irrational number estimates. All 5,569 registered math topics now have exercise links to standards. Curriculum completeness still requires a separate audit.

R524 links 203 grade 11 and 54 grade 12 math topics to 67 outcomes through 514 existing exercises paired by source page. Of these pairs, 183 support selective compulsory content and 74 appear in the [elective index](content/textbooks/math-senior-elective-links.md). The remaining 718 registered math topics awaiting review are in grade 10.

R523 links 430 grade 8 and 89 grade 9 math topics to 127 stage 4 outcomes through 1,038 existing exercises paired by textbook page. All 3,643 registered math topics in grades 1–9 now have direct standards links. Another 975 senior high math topics await review.

R522 links 354 grade 7 math topics and 708 existing exercises to 69 stage 4 outcomes. Each basic exercise and its transfer exercise share a textbook page. All 579 registered grade 7 math topics now have direct standards links.

R521 links 686 existing exercises to 61 outcomes across 188 grade 5 and 155 grade 6 math topics. All 1,681 registered math topics in grades 1–6 now have direct links. The primary stage accounts for 1,678 topics. The other three belong to grade 6 of Shanghai’s five-year primary and four-year junior secondary system. See the [cross-stage guide for grades 5 and 6](content/textbooks/math-grade56-stage-links.md).

R520 links 730 existing exercises across 365 grade 4 math topics to 58 outcomes. Of these topics, 320 align with stage 2. The [cross-stage practice guide](content/textbooks/math-grade4-stage-links.md) lists the 45 aligned with stage 3. All 454 registered grade 4 math topics now have direct links.

R519 links 416 existing exercises across 208 grade 3 math topics to 42 outcomes. Each basic and transfer pair shares a page in the same volume. Students can apply alphabetical ordering from Chinese to a math task about positions that change when a new book card is inserted. All 285 registered grade 3 math topics now have direct links.

R518 adds curriculum links for 85 grade 1 and 189 grade 2 math topics. Each pair includes a basic and a transfer question from the same grade, volume and page. The 548 questions map to 32 outcomes. All 158 registered grade 1 and 267 grade 2 math topics now have direct links. Check `grade-coverage.csv` and join `outcome-questions.csv` to `outcome-pages.csv` by question ID.

R517 links [three original exercise pairs](content/textbooks/supplement-386.md) to concepts on printed pages 28 and 47 of the senior biology standard and to a quality terminology reference. All six scenarios remain original. There are 90 source gaps across 87 topics.

R516 links the last 40 unclassified biology questions to 11 outcomes across 14 topics, three newly mapped. Students check whether three reports refer to the same testimony by comparing archive IDs. All questions without pages have a classification.

R515 maps 35 biology questions across 13 topics to 13 outcomes, with three topics newly mapped. Students trace a shared source in English news reports before checking whether three reports cite the same figure. A math link helps distinguish the percentage retained from the percentage lost.

R514 maps 24 biology questions across 14 topics to ten outcomes, with two topics newly mapped. Can a cropped chart showing 36 bird species support a citywide claim for this week? A link from Chinese reading to biology asks students to check the original dates and locations.

R513 links 18 biology questions to seven outcomes across eight topics, five newly mapped. Students compare hourly totals in two dispatch records and use nutrition labels to calculate the amount of a nutrient per carton.

R512 maps 16 biology questions across 14 topics to 10 outcomes. Students can use a chemistry exercise on pH to explain why rainfall acidity alone cannot establish total acid deposition.

R511 maps 144 senior English questions across 67 topics to 68 outcomes. Students compare total attendance with visits per session before checking denominators in graphs. A link from Chinese quotation practice to English reported speech shows how an offer to send a photo can become an order in a faulty paraphrase.

R510 maps 16 junior English questions across 15 topics to 13 outcomes. Nine prompts were revised. The school map now shows the viewpoint and fence, and the performance summary preserves “more than half”.

R509 maps 28 primary English questions across 19 topics to 17 outcomes. Students compare the final sounds of map and cup or scale a recipe for oats and fruit from two servings to four.

R508 links 111 Chinese questions to curriculum outcomes across 58 topics, including 23 newly linked topics. We revised 42 prompts with excerpts and context for reading and writing. Students can use mathematical counterexamples to test general claims and biology controls to assess causal explanations in a report.

R507 links 64 history questions to curriculum outcomes and revises 63 prompts. Students can distinguish average and local railway gradients and compare water level changes at two Mekong stations. Across nine subjects, 432 questions remain under review, none in history. One supplementary history writing source remains in practice-review.csv. Use the R507 graph and practice archives together.

R506 revises 19 geography and 11 chemistry questions and links them to curriculum outcomes. Students can check crop routes against shipping records from the same period and use unit cubes to verify unit cell volume conversions. Across nine subjects, 496 questions remain under review, none in geography or chemistry. Separately, 27 geography and four chemistry practice sources need review. Use the R506 graph and practice archives together.

R505 revises 26 physics questions and links them to curriculum outcomes across 14 topics, eight newly linked. Students can resolve boat velocities, read branch currents from charge–time slopes and compare gas pressures using absolute temperatures. Across nine subjects, 526 questions remain under review. Physics has no entries in either the question or practice-source review list. Use the R505 graph and practice archives together.

R504 links 43 grade 10 biology questions to curriculum outcomes across 26 topics, including seven newly linked topics. We revised 15 prompts and explanations. Students can use weighted averages to combine proportions from unequal samples and compare rates of change over the same interval. Across nine subjects, 552 questions remain under review, including 133 in biology. Use the R504 graph and practice archives together.

R503 links 29 junior biology questions to curriculum outcomes and revises 14 prompts, option sets and explanations. Model questions now describe the relevant diagram features. New links connect multiplication, sampling and line graphs to microscope magnification, germination estimates and changes in height. Across nine subjects, 595 questions remain under review, including 176 in biology. Use the R503 graph and practice archives together.

R502 links 74 senior English grammar and cohesion questions to curriculum outcomes. We revised 19 prompts and explanations, 38 distractors and the wording of seven correct answers. Students can compare negative and locative inversion or use a counterfactual ending in Chinese travel writing to explore how an imagined past affects the present in English. Across nine subjects, 624 questions remain under review, including 188 in English. Use the R502 graph and practice archives together.

R501 links 60 senior English questions on cultural exchange, allusions and debate to curriculum outcomes. We revised 25 prompts and explanations, 50 distractors and the wording of one correct answer. New paths connect bilingual inscriptions to exhibit labels, allusions to speeches of thanks, and proportional reasoning to cost sharing. Across nine subjects, 698 questions remain under review, including 262 in English. Use the R501 graph and practice archives together.

R500 links 43 English review questions and 37 presentation questions to curriculum outcomes. We revised 29 prompts and explanations and replaced 58 distractors. New links help students check facts and opinions in Chinese, quartiles in mathematics, contour lines in geography and changes of state in physics before interpreting English sources. Across nine subjects, 758 questions still need review, including 322 in English. Use the R500 graph and practice archives together.

R499 links 59 senior English report questions to curriculum outcomes. Follow the new links from mathematics to check direction in velocity reports, from physics to interpret crest spacing, and from English paraphrasing to preserve the scope of claims. Across nine subjects, 838 questions remain under review, including 402 in English. Use the R499 graph and practice archives together.

R498 adds 32 senior English short-answer questions on 16 report-writing terms. Students first identify “counterexample” in a report, then decide whether one early arrival refutes a claim that every trip was late. Eight existing questions now have curriculum links. Across nine subjects, 897 questions remain under review, including 461 in English. Use the R498 graph and practice archives together.

R497 links 143 grade 9 mathematics questions to curriculum outcomes across 85 topics, including 53 newly linked topics. We revised 87 prompts to specify tangency, projection and motion assumptions. The nine-subject graph archive lists 905 questions in `question-review.csv`, none in mathematics. Separately, `practice-review.csv` lists 15 mathematics references for review. Use the R497 practice archive with this graph.

R496 links 126 grade 8 mathematics questions to curriculum outcomes across 79 topics, including 40 newly linked topics. We revised 68 prompts to clarify the order and location of contact points in shortest paths and the assumptions behind area formulas. All 143 mathematics questions remaining in `question-review.csv` are in grade 9. Use the R496 graph and practice archives together.

R495 links 31 grade 7 mathematics questions to curriculum outcomes across 21 topics, including nine newly linked topics. We revised 28 prompts. For example, students pair sunrise and sunset times within each city before comparing or averaging daylight hours. In the R495 graph archive, `question-review.csv` lists 126 mathematics questions in grade 8 and 143 in grade 9 still awaiting review. Use the matching R495 practice archive.

R494 links 42 primary mathematics questions to curriculum outcomes across 24 topics, including ten newly linked topics. We revised 36 prompts. The cube task distinguishes missing observations from confirmed gaps, and balance tasks specify the equipment and weight differences. All 300 mathematics questions remaining in `question-review.csv` are in junior grades. One primary enrichment reference still needs review. Use the R494 graph and practice archives together.

R493 links 27 senior mathematics questions to curriculum outcomes across 25 topics, including nine newly linked topics. The 28 revised prompts define the events in a two-coin trial and clarify rounding boundaries, among other changes. All 342 remaining mathematics questions in `question-review.csv` are in primary or junior grades. Separately, `practice-review.csv` lists 14 senior mathematics enrichment references for review. Use the R493 graph and practice archives together.

R492 links 57 senior mathematics questions on functions, derivatives and complex numbers to curriculum outcomes across 35 topics, including 14 newly linked topics. We revised 28 prompts. The teacher key uses f(x)=x/(1+x²) to distinguish residuals from errors in root estimates. The residual at 10 is smaller than at 1, yet 10 is farther from the only real root, 0. Use the R492 graph and practice archives together.

R491 links 23 senior geometry and vector questions to curriculum outcomes across 13 topics, including six newly linked topics. We revised 18 prompts. The dihedral angle task specifies both half-planes so students retain the sign of the dot product. In the R491 graph archive, follow `relations.csv` from the poles shared by meridians in geography to intersecting great circles in mathematics. Use the matching R491 practice archive.

R490 links 43 senior mathematics questions on sequences and counting to curriculum outcomes across 26 topics, including 14 newly linked topics. We revised 23 prompts. For example, consecutive blocks of four terms in an arithmetic sequence increase in sum by 32. Each of four corresponding pairs differs by 4d, giving 16d=32 and d=2. Use the R490 graph and practice archives together.

R489 links 47 analytic geometry questions to curriculum outcomes across 26 topics, including 16 newly linked topics. We revised 22 prompts. For example, students now compare discriminants without cancelling common factors. Tripling the direction vector multiplies the discriminant by nine and preserves the number of intersections between the line and circle. Use the R489 graph and practice archives together.

R488 links 37 senior mathematics questions to statistics outcomes, including first direct links for 11 topics. The sampling task specifies a step of two. Regression exercises clarify intercept assumptions and the sign of residuals. In the R488 graph archive, follow `relations.csv` from urban and rural temperature comparisons to repeated measurements under comparable conditions. Check answers by ID in the practice archive.

R487 links 42 senior mathematics questions to probability and statistics outcomes, adding direct links for 14 topics. The cumulative probability exercise specifies integer values of X so students can use P(X≤1) to find P(X≥2). The answer key also compares two distributions to show why E(X) alone cannot determine E(X²). Use the R487 graph and practice archives together.

R486 adds 100 senior English short answers for 50 terms in workplace reports. Students separate findings from recommendations, then choose terms for new records. For example, they distinguish latency from bandwidth using units and what was measured. Look up practice IDs in `english/vocabulary.csv` in the R486 graph pack. Students can first cross-check sources in Chinese, then explain in English which finding supports a recommendation.

R485 adds a basic and a transfer question for each of 30 junior English entries, with 32, 16 and 12 short answers in grades 7–9 respectively. Students identify visibility in a weather report and then turn visible into a noun in a new report. Question IDs link the nine-subject graph and practice packs. The R485 index had 968 senior entries without direct assessment.

R484 adds 52 primary English short answers, pairing basic and transfer tasks for 26 entries. Grades 3 through 6 gain 26, 16, 4 and 6 questions respectively. Students locate “am from” in an introduction and supply “is from” for Mia. Look up “be from” in `english/vocabulary.csv` to find both forms and exercise IDs. Counts cover the registered index. Verification across textbook editions remains open. Use the R484 graph and practice archives together.

R483 adds 10 primary and 8 junior English short-answer tasks, completing pairs for 18 entries. Students distinguish a usual drink from the one being consumed now. Both straight and curly apostrophes are accepted in holiday names. Use the R483 graph and practice archives together.

R482 adds 40 senior English short-answer exercises, completing 40 basic and transfer pairs. In one task, a hotel adds rooms while its garden shrinks by half. Students identify the four words expressing the trade-off. Look up `at the expense of` in the R482 graph file `english/vocabulary.csv` and use the last two IDs in the R482 practice archive.

R481 links 36 math, 27 history and 23 biology exercises to curriculum outcomes. These include first direct links for 29 topics. To count selections of three distinct numbers from 1 through 8 with a maximum of at least 7, students split the selections by whether the maximum is 7 or 8. Use the R481 graph with R471 practice files.

R480 links 68 history, 61 English and 46 biology exercises to 47 curriculum outcomes. In one English presentation, students explain why library entrance counts cannot establish who attended a writing club meeting. Use the R480 graph with R471 practice files.

R479 maps 121 history and 56 biology questions to curriculum outcomes. The English index links 37 entries to existing basic and transfer pairs. Of these, 32 also have lowercase entries. Entries retain their original capitalization and may share exercises. The 7,740 entries represent 7,571 case-insensitive spellings. Use the R479 graph with the unchanged R471 practice archive.

R478 links 90 English, 76 history and 57 biology questions to curriculum outcomes. These include the first direct links for 56 topics. In one English task, students infer a contrast between advertised seating and opening-day observations without an explicit connective. Use the R478 graph with R471 practice files.

R477 links 107 history, 39 biology and 22 math questions to curriculum outcomes, giving 90 topics their first direct links. For example, students check whether morning and afternoon counts on two tidal flats include the same bird twice. Use the R477 graph with R471 practice files.

R476 adds lookup routes by destination subject. In `routes/物理.csv`, filter the starting ID to `math.account-for-a-collection-baseline-when-extrapolating-a-flow`. From a math task on estimating flow, go back to equal increments of a linear function, then forward to a physics check on equal time intervals after unit conversion. The last two IDs locate exercises in the R471 practice archive.

`routes/summary.csv` covers 72 ordered subject pairs. Each of 25,822 topics has eight destinations, giving 206,576 routes, including 24,988 one-step routes. Routes minimize steps while changing subjects only on the final step. The longest takes 24 steps. Arrows indicate navigation order. For reverse steps, swap the IDs to find the original rationale in `relations.csv`. Use `required-practice.csv` for mandatory prerequisites.

R475 adds direct curriculum links for five math topics and links three grid reflection questions to page 33 of the 2025 edition while retaining the 2022 links. Both the 2025 and combined math counts now stand at 2,301 topics. Newly mapped questions from the review queue include 56 in history, 104 in biology and 11 in math. Pair the R475 graph with R471 practice files.

R474 links 181 history, 102 biology and 25 math questions to curriculum outcomes. The 15 newly linked math topics bring the 2025 count to 2,295. The combined count is 2,296 because `math.complete-reflection-on-grid-paired-offsets` is linked only to the 2022 edition. Pair the R474 graph with R471 practice files.

R473 maps 180 history, 86 biology and 67 Chinese exercises to 66 curriculum outcomes. For example, can a cropped photo establish low attendance throughout a meeting? Students check the full record. Use the R473 graph with R471 practice files.

In `standards-review.csv`, 25,740 topics have direct curriculum links and 82 await review. Nearby outcomes are leads only. The header-only `question-review.csv` means all questions without page references have been classified. Full curriculum coverage remains unverified.

R472 links 168 history, 108 biology and 39 math exercises to 76 curriculum outcomes. For example, if a population grows despite 20 births and 21 deaths, net migration must exceed one individual. Look up R472 graph IDs in the R471 practice archive.

R471 revises 25 grade 7 ordinal tasks using reverse order, tied rankings, cancellations and other changes of position. Both exporters check for prompts on the same topic that differ only in numbers. Use the R471 graph and practice archives together.

R471 linked 34 geography questions to outcomes. The graph archive lists questions with and without pages by subject in `question-evidence-counts.csv`. For questions without pages, use the ID to check the classification in `question-evidence.csv` and the answer in the R533 teacher files.

R470 maps 15 physics and 9 chemistry questions to curriculum outcomes. Students explain why one frequency cannot establish the width of a resonance peak or calculate single-pass and overall conversion from the same flow diagram. IDs match the R471 practice archive.

R469 links 30 senior English report exercises to four learning outcomes. For example, does a supplier accepting an order mean the chairs have arrived? Use the R469 graph with the R471 practice archive.

R468 adds 50 grade 7 short-answer questions on 25 English ordinals. Students spell an ordinal and then work out a new position from a change in rank, performance order or travel plans. Look up R533 exercise IDs in `english/vocabulary.csv` in the graph archive. Of 7,740 entries, 6,838 have both basic and transfer assessments and 902 appear only in context. The final columns prefer a pair on the same topic, then the closest grade for that term. They stay blank when no complete pair exists.

R464–R465 linked 175 [junior English exercises](content/standards/english.json) to curriculum outcomes across Grades 7, 8 and 9 (60, 70 and 45 questions respectively). This revision adds 72 questions across 32 outcomes. For example, students infer the meaning of “damp” and identify “a little wet” in the following sentence as the clue.

R461–R463 linked 251 existing [English exercises](content/standards/english.json) in Grades 3–6 to curriculum outcomes. This revision adds 73 questions across 23 outcomes. Four proofreading items check whether learners can spot errors such as missing spaces. Assess actual writing with student work samples.

R458–R460 linked 396 existing [primary and junior math](content/standards/math.json) exercises to 129 outcomes. This revision adds 113 primary and 28 junior questions across 53 outcomes. For example, students combine two groups of different sizes by reconstructing each total from the group mean and size before dividing the combined score by the total number of students.

R453–R457 linked 524 existing [history](content/standards/history.json) exercises to 104 learning outcomes. This revision adds 25 junior and 147 senior history questions across 20 outcomes. For example, students identify the purpose of Shang and Western Zhou records before comparing institutions. See `outcome-questions.csv` for IDs and outcomes. Textbook pages remain unverified.

The graph archive adds `required-practice.csv` for 4,370 targets with 4,731 required links. Of these targets, 200 involve another subject. Filter by `physics.buoyancy` to review displaced volume and density in either order before practicing Archimedes’ principle. Look up both exercise IDs per row in the R533 bank. The table excludes optional links and targets without recorded prerequisites.

Eighteen new links connect math to chemistry. For example, find the least common multiple of 2 and 3, then divide 6 by each electron count to obtain half-reaction multipliers of 3 and 2.

Fourteen new links connect math and physics. For example, test proportionality in a table, then check whether sliding friction divided by normal force stays constant. Find both sets of exercises in `cross-practice.csv`.

[Nine additional Grade 2 math exercise groups](content/textbooks/math-pep-two-lower-r447.md) give 13 existing questions their first textbook page links. Continue using the R533 practice bank.

In the graph archive, `question-evidence.csv` lists 17,094 questions without page links. Direct curriculum registrations account for 14,353 questions, documented independent assessments for 2,594, and original extensions for 66. [Four history answers](content/textbooks/history-archives.csv) were checked against archival documents. Their authorship sources remain unknown. For 77 web exercises (43 geography, 20 math, 14 biology), the exercise title and source URL match a single line in the linked project guide. Look up IDs in `review-pairs.csv`. This confirms the intended use only. Curriculum alignment does not establish a textbook page.

[Eight new biology questions](content/standards/biology.md) cover evidence in reports and food safety claims. Three citations now point to PDF page 58 of the EPA guide for the definition of a non-detect.

In the graph archive, `practice-sources.csv` lists source records by question ID. The deduplicated `practice-source-counts.csv` covers 151,347 questions. Of these, 134,003 have a page locator, 166 have only unpaginated links, 66 have exercise entries without source links and 17,112 have no registered exercise location. These include original exercises. The separate 90 pending checks count topic and volume combinations.

The practice bank’s `teacher/英语听力.csv` covers 3,809 questions and 3,757 recordings. Source notes supply text for 3,447 questions, two include scripts and 52 list letter sequences. This release adds [304 transcripts and four nonverbal sound descriptions](content/audio/english-listening-notes.csv) and corrects three explanations. Local speech recognition was supplemented by question checks and selective listening. Individual human review is pending. Keep the student folder next to the teacher folder.

The new `chinese/specials.csv` indexes 7,913 entries across 12 primary volumes, covering character reading, alternate pronunciations, handwriting, vocabulary, strokes and radicals. They reference 15,348 distinct questions in the R533 bank. For the 72 writing characters without a separate reading entry, use `chinese/oral-student.csv` for sentence reading, phrase reading and speaking. The companion `chinese/oral-teacher.csv` lists pronunciations and writing-list locations. These original classroom tasks are separate from online diagnostic counts.

The new `chinese/lessons.csv` links 2,921 sections and 2,335 page activities across 31 Chinese volumes to 2,541 topics and 8,381 distinct questions in the R533 practice bank. Filter by edition, volume and parent section. For 1,564 preparatory sections, use the classroom observation prompts to assess performance.

The [Chemistry Required 1](content/textbooks/chemistry-pep-required-one-page-guide.md) and [Selective 2](content/textbooks/chemistry-pep-structure-page-guide.md) introductions start on printed page 2 after the contents. Three new entries reuse six questions about material changes, pottery and evidence for microscopic structure.

Three new indexes link textbook positions to the R533 practice bank. Physics (`physics/practice.csv`) covers 1,558 exercise groups in nine volumes. Chemistry (`chemistry/practice.csv`) covers 1,499 groups in nine volumes. Checks start on page 2 for Chemistry Required 1 and Selective 2. Unnumbered end plates use electronic page numbers. The five-four civics index (`civics/five-four/practice.csv`) covers 667 groups across 13 volumes, some only in part. The Grade 8 Unit 2 opener reuses two Grade 7 exercises. Its position was inferred from adjacent pages.

The new `same-practice.csv` pairs exercises at both ends of 30,215 within-subject links, covering all 25,822 registered topics. Together with `cross-practice.csv`, it references 51,644 distinct questions. After adding 14 within-subject and 16 cross-subject links, reaching a different subject takes at most three steps when browsing in either direction.

Seven links connect mathematics to other subjects. For example, when clustering cities by temperature and rainfall, check whether changing millimetres to centimetres changes the groups before choosing scales and weights.

The graph archive now includes `cross-practice.csv`. Each of the 18,689 cross-subject links retains its direction and rationale. Both endpoints list a basic question and a transfer question from the same page. Look up the 42,242 distinct questions by subject and ID in the R547 bank. The endpoints may be taught in different grades.

The new `geography/practice.csv` covers four junior and five senior PEP geography volumes. Its 1,198 exercise groups link 977 topics to 2,262 distinct questions at 1,030 positions, including 11 chapter openers and two unnumbered maps. Export checks book identifiers, electronic page offsets and sequence gaps. These checks do not establish complete coverage of the concepts on each page.

Four original biology questions draw on the [elective module guidance](content/standards/biology.md). Page 37 supports comparing research outcomes across groups, and page 45 introduces stimulus and response through language tasks.

Four new geography links cover drought timing, stellar altitude, satellite reception and seabed habitats. All 26 geography topics in the source review now link directly to another core subject. The new `review-pairs.csv` lists 102 exercise groups for 90 pending source checks. Match topic, edition and volume with `practice-review.csv`, then look up both question types in the R533 practice bank. The recorded exercise locations do not establish page matches.

The history/senior-practice.csv index lists 1,669 distinct exercises for 101 numbered lessons and five activity lessons across five senior history books. Two further questions based on a UN document appear in history/senior-supplements.csv. The governance volume adds 82 questions, with paired exercises on all 112 pages.

The graph archive now indexes six junior history volumes. Each of the 134 numbered lessons in the [guide](content/textbooks/history-junior.md) has a basic and a transfer exercise at its listed page in history/lessons.csv. Including introductions and appendices, history/practice.csv contains 1,072 groups with 2,123 distinct questions across volumes.

Sixty-eight new links in Chinese, English and civics connect 1,049 previously separated topics. Each subject now forms one connected group when traversed in either direction. See subject-components.csv for groups and relations.csv for prerequisite direction. Export checks for disconnected subjects, duplicate links and directed cycles across all nine subjects.

### Offline practice bank

Run `python tests/export_core_practice.py . practice.zip` to build the separate practice bank (about 713 MiB). Extract before use and import CSV fields as text to preserve fractions and leading zeros. Match topic IDs with topics.csv from the graph archive and use question IDs to look up answers.

- `student/` contains subject sheets with 129,065 multiple-choice, 11,381 short-answer and 10,473 numerical questions. Keep the figures and audio directories with the sheets.
- `teacher/` provides keys, acceptable forms or numeric tolerances, hints and explanations. IDs may suggest concepts, so renumber questions before formal assessment.
- `summary.csv` lists subject totals. The bank includes 1,389 SVG figures and 3,767 WAV files for 3,819 audio questions. It excludes 14 previews.

### Graph and standards

The nine-subject archive now includes optional Grade 1–2 English classroom activities in `english-prep`. Thirteen Table 21 items have paired tasks. A separate weekly viewing log covers the final item. Six recordings, story cards and two narrated clips are included. Classroom observations are tracked separately from online questions.

Updated [page references](content/standards/math.md) for 33 primary math questions across 17 topics. In grade-coverage.csv, each outcome question counts once under the primary grade of its topic. The textbook grade may differ. See outcome-pages.csv for specific editions.

Four Grade 5 civics questions on family responsibilities and public access now have [page references and evidence notes](content/standards/civics.md).

Twenty exercises in Grade 6 PEP English (first semester, Unit 6) now support seven outcomes. Look up question IDs from outcome-questions.csv in outcome-pages.csv for the registered source pages of 80,941 questions. Another 14,353 questions lack a page in the same record. Page registration does not imply manual verification.

For Grade 1 mathematics, 26 existing exercises now connect 13 topics to four outcomes in the 2025 revision. The pairs address counting, addition and subtraction, classification and spatial descriptions. Each pair covers only the skill it tests.

Thirteen new links connect chemistry, geography and history to other subjects. Traversing the nine-subject graph in either direction, 21,121 topics reach another subject in one step, 4,110 in two, and 591 in three. Examples in relations.csv include conductivity curves and monotonicity, eclipses and light propagation, and archaeological context and stratigraphy.

All 34 registered topics in the new PEP Grade 6 English second semester volume have both an English link and a direct link to another core subject. Six new links cover communication, inquiry, cards, personal information, camp retelling and listening for programme details. The 20 page gaps remain open.

The nine-subject archive includes `practice-review.csv` with 90 source gaps across 87 topics. Of these, 89 lack a navigable page and one has a page without a paired exercise. The sources include 21 textbook entries, no standards entries and 69 supplementary entries. Each row lists a location and question IDs for the same topic in another source. Check grade suitability before use. Additional foreign languages are deferred.

The nine-subject graph covers Chinese, math, English, physics, chemistry, biology, history, geography and civics. All 25,822 registered topics have questions and same-subject links. Using only the 49,012 internal links, each topic reaches another subject within three steps. Reverse traversal is marked explicitly. This check does not establish textbook edition completeness.

R412 introduced outcomes.csv. As of R563 it lists 4,362 registered learning outcomes and their question counts. In standards-review.csv, 25,740 topics are explicitly referenced by topic or question. Nearby paths are suggestions for review only.

43 new same-subject links connect 388 previously isolated topics to paths toward registered outcomes.

Filter outcome-questions.csv by outcome and topic ID to review 116,911 mappings to 95,294 distinct question prompts. A question can support multiple outcomes.

R415 adds 37 questions across 20 topics in math, civics, geography and biology. See evidence-review.csv for the rationale. The 132 supplementary mappings awaiting review are excluded from direct coverage.

32 Chinese topics now link to their curriculum sections with one basic question and one transfer question each. Preparatory practice for whole-book reading still requires classroom observation.

All 140 distinct pages for the 132 supplementary items were checked against their text. See supplementary-pages.csv for 146 textbook placements, source hashes and notes on adjacent pages. Page review is counted separately from direct standards alignment. Five new Chinese links and three cross-subject links cover descriptive evidence, flowcharts and reported observations.

The nine subjects have 151,363 diagnostic questions and 14 separate preview examples. The full catalog contains 41,895 topics and developmental goals, 186,784 diagnostic questions and 73,380 links. See the [coverage tables](content/standards/STATUS.md).

`python tests/export_core_nine.py . core-nine.zip`

Knowhow is a curriculum knowledge base for Jenny, covering preschool through upper secondary school. The standalone Rust service includes knowledge points, prerequisite and cross-subject links, diagnostic questions, textbook references, and classroom activity guides. The learning interface supports browsing by subject, year, textbook edition, and unit. It saves diagnostic sessions in a local SQLite database.

## R410 Applying mathematics in grades 9–12

[249 worked exercises in Chinese](content/textbooks/cross-subject-practice-r410.md) connect 56 grade 9 and 193 senior high mathematics topics to other subjects. Among the same 25,822 topics in the nine-subject graph, 325 now have shorter routes to another subject. All registered core topics now have a route of at most four steps to another core subject. Textbook and curriculum coverage require separate review.

## R409 Applying mathematics in grades 7 and 8

[163 worked exercises in Chinese](content/textbooks/cross-subject-practice-r409.md) connect 43 grade 7 and 120 grade 8 mathematics topics to other subjects. Among the same 25,822 topics in the nine-subject graph, 205 now have shorter routes to another subject. The number requiring at least five steps fell from 414 to 249. Distance measures graph structure and does not indicate difficulty.

## R408 Chinese and elementary mathematics in context

[118 worked exercises in Chinese](content/textbooks/cross-subject-practice-r408.md) connect 51 Chinese language topics and 67 elementary mathematics topics to other subjects. Among the same 25,822 topics in the nine-subject graph, 136 now have shorter routes to another subject. The number requiring at least five steps fell from 532 to 414. Distance measures graph structure and does not indicate difficulty.

## R407 practice across nine subjects

[107 worked exercises in Chinese](content/textbooks/cross-subject-practice-r407.md) each add a helpful link between two subjects. Among the same 25,822 topics in the nine-subject graph, 146 now have shorter routes to another subject. The number requiring at least five steps fell from 668 to 532. Distance measures graph structure and does not indicate difficulty.

## R407 practice across nine subjects

[107 worked exercises in Chinese](content/textbooks/cross-subject-practice-r407.md) each add a helpful link between two subjects. Among the same 25,822 topics in the nine-subject graph, 146 now have shorter routes to another subject. The number requiring at least five steps fell from 668 to 532. Distance measures graph structure and does not indicate difficulty.

## R406 First textbook references

[Browse by subject and volume](handoff/windows/R406.md). For 60 previously unplaced topics, each page now links to an existing basic and transfer question. Across 17 subjects, 245 registered topics still have no textbook edition, down from 305.

## R405 Mathematics across subjects

[Browse 250 worked exercises](content/textbooks/cross-subject-practice-r405.md). Each new link connects a topic previously at least five steps from another subject to a direct learning partner in the 17-subject graph. These optional links leave diagnostic scores and question pools unchanged.

## R404 Mathematics and Chinese across subjects

[Browse 85 worked exercises](content/textbooks/cross-subject-practice-r404.md). Each new link connects a topic previously at least five steps from another subject to a direct learning partner in the 17-subject graph. These optional links leave diagnostic scores and question pools unchanged.

## R403 Cross-subject practice

[Browse 71 worked exercises](content/textbooks/cross-subject-practice-r403.md). Each new link connects a topic previously at least four steps from another subject to a direct learning partner in the 17-subject graph. These optional links leave diagnostic scores and question pools unchanged.

## R402 Practice by chapter

[Find 101 practice pairs by book and page](handoff/windows/R402.md). Each entry links an existing basic question and a transfer question. Question and graph counts are unchanged. Across 17 subjects, 877 registered topic–edition–volume combinations still lack page-linked practice, down from 973. Five technology topics gained their first textbook placement, leaving 305 topics without a registered edition.

## R401 Reviewing textbook coverage

A topic may have independent practice while still lacking exercises for a particular textbook. The [source inventory](handoff/windows/R401.md#english) separates these cases.

Of 28,327 registered topics across 17 subjects, 310 have no edition listed, 354 have no page-linked practice in any listed volume, and 437 have partial coverage. The remaining 27,226 have page-linked practice in every listed volume. The audit covers only the entries in this catalog.

## R400 Coverage across 17 subjects

Two rooms have separate lighting controls. Both go dark at once. Can a diagram of one room explain the change? [188 classroom tasks](content/textbooks/cross-subject-practice-r400.md) ask students to combine methods from different subjects and explain what evidence is still needed.

This update adds 48 independent questions in information technology, politics and science. The 17 subjects contain 28,327 registered topics, each with basic and transfer questions, a same-subject link and a directed path to or from another subject. [Scope and export](handoff/windows/R400.md)

## Checking coverage across nine core subjects

[Export grade summaries and individual records](handoff/windows/R399.md#english) to compare independent practice, textbook exercises and graph links. All 25,822 registered core topics have independent basic and transfer questions, a same-subject connection and a directed cross-subject path. Of these, 19,979 connect directly to another core subject and 5,843 use intermediate topics.

The audit cannot detect curriculum requirements absent from the catalog, verify textbook pages or assess student mastery.

## R398 Cross-subject practice

A motion record covers just three seconds. Why might the line representing its equation include extra points? [Eight classroom prompts](content/textbooks/cross-subject-practice-r398.md) connect Chinese, English, biology, mathematics and physics with worked explanations.

The new links give 16 more topics a direct cross-subject connection. Of 25,822 registered topics in the nine core subjects, 19,979 now have direct connections. The rest have paths through related topics. [Verification](handoff/windows/R398.md)

## R397 English surveys and evidence

Tom swims every Friday and says he loves chess. Which hobby did he name himself? Students distinguish observations from first-hand statements and reports by classmates.

The [practice index](content/textbooks/independent-r397.md) covers 121 Grade 5, 269 Grade 8 and 142 Grade 9 topics with 1,064 new questions. All 25,822 registered topics in the nine core subjects now have independent basic and transfer questions. Source-page verification and curriculum completeness checks continue. [Scope and verification](handoff/windows/R397.md)

## R396 English practice

Jo starts with a flower lantern in mind, then changes her plan. What will she and Mina make? The listening task asks learners to track who agreed to do what.

The [grade index](content/textbooks/independent-r396.md) covers 308 topics with 616 new questions, including eight that use existing recordings. Across the nine core subjects, 532 registered English topics still lack independent pairs. [Scope and verification](handoff/windows/R396.md)

## R395 History and chemistry practice

What can a pattern tell us about a porcelain vessel? What evidence would we need to trace where it travelled? The [grade index](content/textbooks/independent-r395.md) connects each topic to a related topic and a cross-subject path.

The 404 questions cover 171 history topics and 31 chemistry topics. Among the registered topics in nine core subjects, 840 English topics still lack independent question pairs. [Scope and verification](handoff/windows/R395.md)

## R394 Independent practice across seven subjects

An efficiency display reads 100%, but a device delivers 998 joules of useful work for 1,000 joules of input. How much was lost? The question supplies the data needed to check the rounded figure.

The [practice index and connections](content/textbooks/independent-r394.md) cover 257 topics with 514 new questions. Previously these topics had only textbook-specific practice. Within the nine core subjects, 1,042 registered topics still lack independent pairs, including 840 in English, 171 in history and 31 in chemistry. [Scope and checks](handoff/windows/R394.md)

## R393 English, geography and civics

A reading club opened after two schools met. Did the meeting bring it about? [Four worked examples](content/textbooks/cross-subject-practice-r393.md) use English timelines, geographic data and historical records to distinguish sequence, participation and outcomes.

The [page index](content/textbooks/five-four-r393.md) adds 169 pairs of original questions across 146 topics. Public previews cover second-term English in grade 4 (pages 1–41), geography in grade 7 (4–45), and civics in grades 8 (1–42) and 9 (1–44). [Scope and checks](handoff/windows/R393.md)

## R392 English, geography and physics by page

Does the location of an outfall tell us how cloudy the river is downstream? [Three worked examples](content/textbooks/cross-subject-practice-r392.md) distinguish sensations from readings, temperatures from differences and source locations from measured conditions.

The [page index](content/textbooks/five-four-r392.md) adds 168 pairs of original questions covering 159 topics. Public previews cover grade 4 English (first term, pages 1–40), grade 6 geography (second term, 1–44), and grades 8 and 9 physics (first term, 1–42 each) in the five-four school system. [Scope and checks](handoff/windows/R392.md)

## R391 Reading physics graphs with quadratic functions

If two curves differ by two grid squares at their peaks and troughs, has the whole curve shifted by two squares? [Four worked examples](content/textbooks/cross-subject-practice-r391.md) link variables, square ratios, vertical offsets and attainable maxima to physics.

The [page index](content/textbooks/five-four-r391.md) adds 170 pairs of original questions across 148 topics. The five-four school system previews cover Shanghai mathematics for grades 7 (second term), 8 and 9 (first term), pages 1–42 each, and Shandong Science and Technology biology for grade 6 (second term), pages 1–44. [Scope and checks](handoff/windows/R391.md)

## R390 Mathematics and biology by page

If a higher electricity rate applies only above 100 kWh, how do you check a bill for 110 kWh? [Five worked examples](content/textbooks/cross-subject-practice-r390.md) connect decimal calculations and averages to physics, English and biology.

The [page index](content/textbooks/five-four-r390.md) adds 166 sets with 332 original questions across 161 topics. The four first-semester previews cover Shanghai mathematics in grades 5 and 7 and biology in grade 8 (pages 1–42 each), plus Shandong Science and Technology biology in grade 6 (pages 1–40). [Scope and checks](handoff/windows/R390.md)

## R389 Reading evidence across nine subjects

A meeting had four women among its delegates. The next meeting had six. Did their share rise? Exercise 4 asks students to recover both denominators before interpreting the change.

[130 exercises with worked answers in Chinese](content/textbooks/cross-subject-practice-r389.md) directly connect 260 more topics to another core subject. Of 25,806 core topics, 19,944 have a direct connection and 5,862 follow a path through the same subject. [Selection and verification](handoff/windows/R389.md)

The development branch contains 41,879 topics and developmental goals, 181,825 diagnostic questions and 71,691 links, including 23,986 between subjects. Teacher-led exercises are counted separately.

## R388 Practice for four five-four school system textbooks

Can two places both be 18° from the equator and lie in opposite hemispheres? Students mark two positions the same distance from zero on a number line, then identify the missing information in a latitude reading. [Three worked connections](content/textbooks/cross-subject-practice-r388.md)

The [page index](content/textbooks/five-four-r388.md) adds 168 sets with 336 original questions covering 148 topics. The public previews cover grade 6 mathematics (pages 1–42), grade 3 English (1–40), grade 6 geography (1–44) and grade 9 civics (1–42). All four are first-semester volumes. For grade 6 in these books, select junior secondary school.

The 72 R386 supplementary questions are now restricted to their respective chapters. [Scope and checks](handoff/windows/R388.md)

## R387 Comparing equal time per group with equal time per speaker

Two groups each get twelve minutes. One has three members and the other six. In exercise 24, students work out each speaker’s time and revise the plan to keep the original promise of equal time per person.

[100 new exercises in Chinese](content/textbooks/cross-subject-practice-r387.md) give 200 more topics a direct connection to another core subject. Of 25,803 core topics, 19,680 now have direct links and 6,123 use paths through the same subject. This preview has 41,876 topics and developmental goals, 181,489 diagnostic questions and 71,555 links, including 23,853 across subjects. [Verification notes](handoff/windows/R387.md)

## R386 Supplementary exercises in mathematics, English and biology

Which rope is longer, a blue one measuring 1 m or a red one measuring 90 cm? In set 9, students convert the units and make the comparison in English.

[36 pairs of exercises with hints and learning paths](content/textbooks/supplement-386.md) add 72 original questions across 33 topics. Select the corresponding volume and look for 原创拓展. The 100 outstanding page or source checks across the nine core subjects remain open. [Verification notes](handoff/windows/R386.md)

## R385 One hundred new cross-subject exercises

Feed consumption rose from 400,000 to 450,000 tonnes. Why did its sector in a pie chart get smaller? Exercise 7 asks students to calculate the two angles and explain what happened to total demand.

[100 exercises and worked answers in Chinese](content/textbooks/cross-subject-practice-r385.md) give 200 topics their first direct link to another core subject. Of 25,803 topics across nine core subjects, 19,480 have direct connections and 6,323 reach another subject through a same-subject path. [Grade ranges and verification](handoff/windows/R385.md)

This preview contains 41,876 topics and developmental goals, 181,417 diagnostic questions and 71,455 links, including 23,753 across subjects. The additional exercises are for teacher-led practice and are counted separately.

## R384 Reasoning from partial evidence

[Find 150 pairs by textbook page](content/textbooks/five-four-r384.md) in mathematics (grade 3), English (grade 5), physics (grade 9) and geography (grade 7). Each page offers a basic question and a transfer question.

Can one visible acute angle prove that a triangle is acute? Cover two corners of a set square to find a counterexample. Each of the 20 new math topics connects to a math prerequisite and an application in another subject. [20 worked exercises in Chinese](content/textbooks/cross-subject-practice-r384.md) · [Scope and verification](handoff/windows/R384.md)

This preview includes 41,876 topics and developmental goals, 181,417 diagnostic questions and 71,355 links, including 23,581 across subjects. Practice matches 335 of 989 resource identifiers in the saved core catalog by subject. All four books have partial coverage.

## R383 Interpreting remainders and practicing across four subjects

[Find 141 pairs by textbook page](content/textbooks/five-four-r383.md) in mathematics (grade 2), English (grade 5), biology (grade 7) and civics (grade 8). Three unnumbered English unit openers are located using the contents and adjacent pages.

Each of the 17 new mathematics topics connects to another math topic and to a different subject. For example, a venue admits eight visitors per time slot. With 35 visitors, the remainder means three people need a fifth slot. [17 worked exercises in Chinese](content/textbooks/cross-subject-practice-r383.md) · [Paths and verification](handoff/windows/R383.md)

This preview includes 41,856 topics and developmental goals, 181,117 diagnostic questions and 71,315 links, including 23,633 across subjects. Practice matches 331 of 989 resource identifiers in the saved core catalog by subject. All four books have partial coverage.

## R382 Shopping budgets and pressure estimates

[Find 141 pairs by printed page](content/textbooks/five-four-r382.md) in mathematics (grade 2), English (grade 5), physics (grade 8) and geography (grade 7). Each page has a basic question and a transfer question. All four books have partial coverage.

The 17 new grade 2 math topics each have one link within math and one to another subject. Students can use successive subtraction to check a shopping list, then decide in civics whether a special offer leaves enough for essentials. [17 worked exercises in Chinese](content/textbooks/cross-subject-practice-r382.md) · [Paths and verification](handoff/windows/R382.md)

This preview includes 41,839 topics and developmental goals, 180,835 diagnostic questions and 71,281 links, including 23,616 across subjects. Practice matches 327 of 989 resource identifiers in the saved core catalog by subject. Identifiers do not measure full-book coverage.

## R381 reading clocks and practice in four subjects

[Find 118 pairs by printed page](content/textbooks/five-four-r381.md) in mathematics (grade 1), English (grade 4), biology and civics (grade 7). Each pair consists of a basic question and a transfer question. Coverage is partial in all four books.

The 11 new grade 1 mathematics topics include recognizing the clock hands, reading hours and half hours, and putting events in order. Each has a link within mathematics and a direct link to another core subject. [11 worked exercises in Chinese](content/textbooks/cross-subject-practice-r381.md) [Paths and verification](handoff/windows/R381.md)

This preview includes 41,822 topics and developmental goals, 180,553 diagnostic questions and 71,247 links, including 23,599 across subjects. Practice matches 323 of 989 resource identifiers in the saved core catalog by subject. Identifiers do not measure full-book coverage.

## R380 textbook practice for the five-four curriculum

[Page index in Chinese](content/textbooks/five-four-r380.md) covers selected pages of four books for grades 1 (mathematics), 3 (English), 8 (physics) and 7 (geography). Each of the 85 new entries has a basic question and a transfer question limited to the selected chapter.

A grade 6 topic can now use junior secondary placement when a five-four edition explicitly supplies both grade and stage. The default remains primary school.

The preview includes 41,811 topics and developmental goals, 180,317 diagnostic questions and 71,222 links. Within the saved core catalog, 319 of 989 resource identifiers match practice in the same subject. This does not establish whole-book coverage. For the nine priority subjects, 100 registered topic and volume combinations still lack page-specific practice. [Verification and integration](handoff/windows/R380.md)

## R379 graph preview

[497 worked exercises in Chinese](content/textbooks/cross-subject-practice-r379.md) address the remaining mathematics and Chinese gaps. All 25,738 registered core topics have same-subject links and a directed path to or from a different core subject. Paths may include same-subject steps. This does not establish complete textbook coverage.

Run `python tests/export_graph.py knowhow.zip` at the repository root to export GraphML, core routes and exercise references.

R378 · [223 worked exercises in Chinese](content/textbooks/cross-subject-practice-r378.md)

R377 · [254 worked exercises in Chinese](content/textbooks/cross-subject-practice-r377.md)

R376 · [301 worked mathematics exercises in Chinese](content/textbooks/cross-subject-practice-r376.md)

R375 · [170 worked exercises in Chinese](content/textbooks/cross-subject-practice-r375.md)

R374 · [115 worked exercises in Chinese](content/textbooks/cross-subject-practice-r374.md)

[Graph verification and release handoff](handoff/windows/R379.md)

R373 · [105 worked exercises in Chinese](content/textbooks/cross-subject-practice-r373.md)

R372 · [52 worked exercises in Chinese](content/textbooks/cross-subject-practice-r372.md)

R371 · [42 worked exercises in Chinese](content/textbooks/cross-subject-practice-r371.md)

R370 · [19 exercises with answers in Chinese](content/textbooks/cross-subject-practice-r370.md)

[Edit a class yearbook](content/textbooks/english-civics-yearbook-r369.md) · [Grade 6 English practice index](content/textbooks/english-alternate-practice-r369.md)

In the saved nine-subject directory, 315 of 989 resource IDs match at least one page-specific practice set. Multiple IDs can refer to one book, and a match may cover only part of a book. All 25,738 registered topics in these subjects have a same-subject link. Of these, 21,558 also have a direct link to another subject.

[Eight additional cross-subject exercises](content/textbooks/cross-subject-practice-r368.md)

This branch collects the R348–R379 textbook and graph changes. It contains 41,811 knowledge points and developmental goals, 180,147 diagnostic questions and 71,222 links, including 23,588 across subjects. R369 adds 433 practice entries for English, physics, biology and civic education.

The snapshot has passed offline catalog and graph checks. [Browse 88 guides and validation notes](handoff/windows/R369.md) or [open the verified R356 release](https://github.com/MkaliezZ/Knowhow/tree/be16b09164ec90a771e50133385172d7412fafa0).

## R347 baseline and update history

R347 had 36,821 knowledge points and developmental goals, 167,843 diagnostic questions, and 58,753 links across 23 domains. Of those links, 16,109 connect different subjects. The nine priority subjects have 100 registered topic and volume placements still awaiting paired questions.

The latest update adds 225 textbook and original-source practice entries in English, Chinese, physics, and civics. It includes 168 new knowledge points, 450 new diagnostic questions, and 334 graph links, including 166 across subjects. Web sections are verified separately and do not count as printed textbook pages.

All 20,748 cataloged points in the nine priority subjects have a link within their subject, and 14,777 also have a direct cross-subject link. The coverage ledger tracks the current catalog and remaining work across editions, volumes, and curriculum standards. A volume's page-anchored count includes registered knowledge points with both a foundational and a transfer question on the same source entry. Uncataloged curriculum and textbook material is reviewed against the originals. [Coverage ledger](content/standards/STATUS.md)

## Run locally

Install Rust and Cargo, then run these commands from the repository root.

```sh
cargo run --release --locked -- check
cargo run --release --locked -- coverage --enforce
cargo run --release --locked -- coverage --by-volume 数学
cargo run --release --locked -- serve knowhow.sqlite 8799
```

After starting the service, open the [local learning interface](http://127.0.0.1:8799/). The `check` command validates catalog entries, source references, questions, and prerequisite relationships. `coverage --enforce` checks the configured catalog targets and reports topics with no graph links. `coverage --by-volume` lists pending practice by registered edition and volume. Append a subject and year to narrow the list.

## Continue development

The repository stores [knowledge points, questions, and links](content/subjects), [curriculum references](content/standards), [textbook locations](content/textbooks), and [classroom activity guides](content/practice). Each textbook selector can specify the IDs of the foundational and transfer questions for its source entry. Activity guides indicate when a teacher should review work or observe performance. [Windows development handoff](handoff/windows/README.md)

Run format checks, tests, and Clippy before opening a pull request.

```sh
cargo fmt --check
cargo test --release --locked
cargo clippy --release --locked --all-targets -- -D warnings
```

## License

The original service, interface, and original resources distributed with the program are licensed under **AGPL-3.0-only**. The original questions, text, and audio may also be used independently under **CC BY-SA 4.0**. Earlier releases published under MIT remain available under that license. Linked curriculum standards and textbook materials are subject to their respective rights holders' terms. [AGPL license](LICENSE) · [Content license](content/LICENSE) · [Historical MIT license](LICENSE-MIT) · [Attribution](NOTICE.md)

The learning interface links to the corresponding source through `GET /source`. If you run a modified version as a network service, set `KNOWHOW_SOURCE_URL` to the complete source URL for the running version, such as a public commit link. [AGPL section 13](https://www.gnu.org/licenses/agpl-3.0.html#section13)
