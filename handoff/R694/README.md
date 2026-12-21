# R694 · 九下数学分册选练与六下英语课堂活动

## 九年级下册数学

[分册练习](Knowhow-R694-handoff.zip)新增 46 道基础题和 46 道迁移题。解压后，教师可在“原页与选练”按版本、册次和印刷页筛选，用题号查学生题和教师答案。各册原有的一组题继续可用。本批 46 个新页涉及 40 个知识点，6 个知识点有两套不同版本的练习，合计对应 24 个课标条目。

| 版本 | 新核印刷页 |
| --- | --- |
| 冀教 | 18、45、79、99 |
| 北京 | 26、46、66、103 |
| 沪科技 | 29、44、77、105 |
| 鲁教五四学制 | 22、54、69、99 |
| 北师大 | 3、8、22、42、79 |
| 浙教 | 20、34、63、66、79 |
| 苏科 | 24、54、70、81、107 |
| 华东师大 | 22、27、43、59、91 |
| 湘教 | 24、30、80、107、136 |
| 青岛 | 19、51、113、150、167 |

[关联练习](lessons.json)按册编排。MA9-L01 至 L10 请学生读英文材料，MA9-M01 至 M10 把同册两页联系起来。两套编号都能在[分年级题包](Knowhow-R694-grades-1-9.zip)的九年级数学目录中查到。以湘教版为例，L07 先问 each corner 表示几个剪口，M07 再问剩余纸板与无盖盒底面积相差多少。学生要指出相差的部分是四个侧面。20 项活动单独计数。

浙教版第 7 页图 1-7 从 30° 角的一边向另一边作垂线。用等边三角形的高得到同一个边比是练习采用的方法。校订保留原链接、原题号和原栏目记录。所引教材按[各册平台原图](pages.json)定位，课标按 2025 年修订本核对。课标列出第四学段的要求，具体学期依据各版教学安排。

## 英语与其他学科

人教 PEP 三年级起点六下 2024 年审定本有 14 个知识点已核到原页，另有 20 个继续使用课堂活动。此次更新 12 张活动卡和 4 项迁移任务。[教师表](pep-check/teacher.csv)按 EN6B 编号列主年级、选练年级、课标、同科与跨科联系及待核原因。[版本核对](pep-check/SOURCE.md)记录三份目录与目标版本的差异。高中生物学仍有一项教材出处待核。

[体育与健康](pe.md)新增 31 组题，其中 10 组依据学生册，21 组依据教师用书。观察提示供教师结合现场表现使用。二年级第 38 页包含两个任务，故共用 30 张原图。[信息科技](it.md)的 3 组高三选修题依据有印刷页码的补充材料，原有 Mobile CSP 网页练习继续保留。上海科技教育出版社选修教材的项目目录只能核到起始页。其他普通学科的[待配页题表](pending.json)由 126 项减至 92 项，均为体育与健康。

## 复核

分年级题包保留上版的 21,105 道题，录音链接需联网。新增 160 道教材限定题收在分册练习和本地题库。数英 8,472 个在库点中，5,961 个可直接查到其他学科，2,511 个需要两步。30 个数学点和 1 个英语点缩短了查阅路径。查阅可双向进行，先修按箭头方向。

本批鲁教版五四学制九下新增第 22、54、69、99 页四个入口。全九科五四学制共 22,236 条选练记录。核验脚本按教材、册次、栏目、印刷页、平台图号、题号和来源逐项检查这四条记录，并检查全部记录的同科和跨科路径。

在仓库根目录运行。可用 --sources 指向按 SHA-256 命名的原件目录，核对教材、课标、补充材料和网页源稿共 94 个文件。PEP 六下的校勘记录单独核查。

```sh
python3 handoff/R694/verify.py handoff/R694/Knowhow-R694-handoff.zip --routes handoff/R694/Knowhow-R694-grade-routes.zip --grades handoff/R694/Knowhow-R694-grades-1-9.zip --previous handoff/R693/Knowhow-R693-grade-routes.zip
python3 handoff/R694/pep-check/verify.py
mkdir -p target/recheck694
python3 tests/export_page_batch.py handoff/R694 target/recheck694/supplement.zip
python3 tests/export_grade_practice.py target/recheck694/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck694/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck694/senior.zip
python3 handoff/R694/verify.py target/recheck694/supplement.zip --routes target/recheck694/routes.zip --grades target/recheck694/offline.zip --previous handoff/R693/Knowhow-R693-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck694/core.zip
python3 tests/export_core_practice.py . target/recheck694/practice.zip
python3 tests/verify_core_release.py target/recheck694/core.zip target/recheck694/practice.zip --routes target/recheck694/routes.zip --grades target/recheck694/offline.zip --senior target/recheck694/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r694_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```

[进度与文件摘要](state.json)的顶层统计九科。其余学科增量列在 supplement，全部学科合计列在 all_subjects。下一批继续核对体育与健康 92 项、PEP 六下英语 20 项和高中生物学 1 项。
