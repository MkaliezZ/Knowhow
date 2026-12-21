# R697 · 八年级下册数学、英语与英文数据阅读

## 选择题包

[本次补充包](Knowhow-R697-handoff.zip)收录数学 9 组、英语 8 组基础题与迁移题，共 34 道。另有 29 项关联练习，含 12 项既有英语知识点的数据阅读任务。解压后学生使用 student 目录。教师从 teacher 目录查原页、课标、答案、听读材料和活动参考。

[一至九年级分年级题包](Knowhow-R697-grades-1-9.zip)按年级和学科分成 18 组，包含补充包中的数英练习。保留 R696 的全部题号，去重后共 21,193 道。数学 3,738 个、英语 4,778 个在库点均有同年级、同页的基础题和迁移题。8,434 组的两题登记在同一课标条目下，另有 82 组一、二年级英语通过预备级课堂观察取证。下载版录音固定到 R696 提交。

## 八年级下册选页

[新增题组](new.json)按知识点列出原图链接、课标页、题号、同科和跨科关联。先按印刷页查原任务，再使用练习另设的条件。每项另配[课堂活动](lessons.json)。

| 教材 | 活动号 | 教学建议 |
| --- | --- | --- |
| [北京版数学](math.md) | MA8-B01 至 MA8-B09 | 先按逐站票价表找出连续同价区间。统计题更改分组前，先核对原始人数。 |
| [沪外教版英语](english.md) | EN8-B01 至 EN8-B08 | 每单元一项。核对志愿申请里正式请求的事项，或检查问卷选项能否让每名受访者恰好选一项。 |

北京版第十六章按八年级下册实页安排。其他教材中安排在九年级的内容保留原有年级。学生在当前版本未学相关内容时，可按教师版标注的同科知识点先复习。

## 用英语解释数据

[EN8-D01 至 EN8-D12](english.json)复核八上和八下 12 组既有原页题，每组补一条直接联系数学的路径和一项活动。第 6 项把地图集合点、行列变化和时限放在同一段口头指令里，也让数学的棋盘移动知识点可以一步查到英语。第 10 项先辨认调查图表的分母，再报告人数，未交问卷的人不计入已知回答。

[选练索引](Knowhow-R697-grade-routes.zip)共有 6,092 个知识点可直接查到另一科，2,424 个需要两步。既有知识点中英语 12 个、数学 1 个由两步缩短为一步。分年级题包的关联练习累计数学 878 项、英语 175 项。

## 教材版本核查

[六下英语版本补查](pep-check/SOURCE.md)再次核对目标本封面、目录和两张书影，并查阅另外 14 份资料。人教社早期多媒体产品中同名栏目对应的场景与新版不同。本批没有为 2024 年审定本增加页码，14/34 项已定位，20 项继续使用原创活动。高中生物学 1 项出处仍待核。下一批继续按教材原页细分选点，并检查尚需两步查阅的同年级数英联系。

## 复核

[进度及文件摘要](state.json)的顶层统计九科，其他学科增量见 supplement，全库汇总见 all_subjects。在仓库根目录运行下列命令，导出路径须为新文件。verify.py 可另加 --sources 并指向按 SHA-256 命名的原件目录，核验 29 张教材书影、2 份课标 PDF 和 18 份 PEP 版本核验材料。交接包保留链接与校验值，不附第三方教材书影。

```sh
python3 handoff/R697/verify.py handoff/R697/Knowhow-R697-handoff.zip --routes handoff/R697/Knowhow-R697-grade-routes.zip --grades handoff/R697/Knowhow-R697-grades-1-9.zip --previous handoff/R696/Knowhow-R696-grade-routes.zip
mkdir -p target/recheck697
python3 tests/export_page_batch.py handoff/R697 target/recheck697/supplement.zip
python3 tests/export_grade_practice.py target/recheck697/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck697/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck697/senior.zip
python3 handoff/R697/verify.py target/recheck697/supplement.zip --routes target/recheck697/routes.zip --grades target/recheck697/offline.zip --previous handoff/R696/Knowhow-R696-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck697/core.zip
python3 tests/export_core_practice.py . target/recheck697/practice.zip
python3 tests/verify_core_release.py target/recheck697/core.zip target/recheck697/practice.zip --routes target/recheck697/routes.zip --grades target/recheck697/offline.zip --senior target/recheck697/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r697_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```
