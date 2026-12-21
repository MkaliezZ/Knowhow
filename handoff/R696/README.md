# R696 · 三年级下册数学、英语与分学段体育选练

## 选择题包

[本次补充包](Knowhow-R696-handoff.zip)收录 41 组基础题和迁移题，共 82 道，另有 23 项数英关联练习。学生使用 student 目录。教师在 teacher 目录查答案、原页与选练、关联练习参考。数英的 46 道题和 23 项活动也收入[一至九年级分年级题包](Knowhow-R696-grades-1-9.zip)，两包重复内容只计一次。体育与健康的 36 道题按教材选练。

分年级题包分为 18 组，保留 R695 的全部题号，共 21,159 道去重题，覆盖数学 3,729 个、英语 4,770 个在库知识点。8,417 组同年级同页题的两题登记在同一课标条目下。另有 82 组一、二年级英语使用预备级课堂观察。下载版录音链接固定到 R695 提交，含录音的离线版可用下方命令生成。

## 三年级下册

[本次选页](new.json)按知识点给出原页、题号、课标及两条关联。[课堂活动](lessons.json)另设情境。每项先做同页基础题、迁移题，再请学生说出理由或完成作品。教师可按下表查活动编号。

| 教材 | 选页范围 | 课标依据 | 例举 |
| --- | --- | --- | --- |
| [北京版数学](math.md) | 八个单元和两个主题活动，MA3-L01 至 MA3-L10 | 第二学段第 21、29、46 页 | 比较靠墙围花圃的方案，再把墙长限制补进方法卡。 |
| [北京版英语](english.md) | 八个单元，EN3-L01 至 EN3-L13 | 一级第 18、25、26、32 页 | 从两张日历卡分别找出 tomorrow 指哪天，再把活动填到日历上。 |

[选练索引](Knowhow-R696-grade-routes.zip)中 6,062 个点一步可查到另一科，2,437 个点需要两步。新增的 23 个点各有同科关联和直接跨科关联，关联年级均不高于三年级。旧点中有 9 条记录的同科推荐或跨科路径随图谱更新，原课标题号和路径步数均保留。关联练习累计数学 869 项、英语 155 项。

## 体育与健康

[高山滑雪和轮滑](others.json)各 9 组，按三至四、五至六、七至九年级分为三段，每段各 6 组。小学和初中的四个阅读入口对应[两册教师用书](pe.md)。滑雪第 64 页和轮滑第 82 页在不同学段各用两次，合计 16 张不同的书影。学生只用图例或记录判断，实际运动表现由教师现场观察。选练年级按学习水平安排，知识点主年级单列。

## 继续核查

R695 列出的 18 个体育知识点均已有同页题组，[本批待配清单](pending.json)已清空。按在库知识点统计，九科和另外八科共 28,837 个点均已配对。按教材版本、册次和页码仍需逐项复核。下一批优先核查数学仅有网页小节的出处、[人教 PEP 六下的 20 项活动](../R695/pep-check/SOURCE.md)与高中生物学的 1 项待核出处，继续细分教材选点。旧版书影不能用来确认新版页码。

## 复核

[进度及文件摘要](state.json)的顶层统计九科，其他学科增量见 supplement，全库汇总见 all_subjects。在仓库根目录运行下列命令，导出路径须为新文件。verify.py 可另加 --sources 并指向按 SHA-256 命名的原件目录，核验 39 张不同教材书影和 3 份课标 PDF。交接包保留链接与校验值，不附第三方教材书影。

```sh
python3 handoff/R696/verify.py handoff/R696/Knowhow-R696-handoff.zip --routes handoff/R696/Knowhow-R696-grade-routes.zip --grades handoff/R696/Knowhow-R696-grades-1-9.zip --previous handoff/R695/Knowhow-R695-grade-routes.zip
mkdir -p target/recheck696
python3 tests/export_page_batch.py handoff/R696 target/recheck696/supplement.zip
python3 tests/export_grade_practice.py target/recheck696/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck696/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck696/senior.zip
python3 handoff/R696/verify.py target/recheck696/supplement.zip --routes target/recheck696/routes.zip --grades target/recheck696/offline.zip --previous handoff/R695/Knowhow-R695-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck696/core.zip
python3 tests/export_core_practice.py . target/recheck696/practice.zip
python3 tests/verify_core_release.py target/recheck696/core.zip target/recheck696/practice.zip --routes target/recheck696/routes.zip --grades target/recheck696/offline.zip --senior target/recheck696/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r696_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```
