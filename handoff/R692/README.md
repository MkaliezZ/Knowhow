# R692 · 四至六年级数学、六下英语和高中体育

## 一至九年级数学与英语

解压[分年级题包](Knowhow-R692-grades-1-9.zip)，按年级和学科选择。学生只用 student 目录。教师按“同页选练”查教材和题号，在“同页课标”和“课标查阅”核对依据。18 组资料仍有 21,105 道去重题。8,390 组基础题和迁移题登记在同一课标条目下，一、二年级英语另有 82 组课堂观察。下载版录音需联网，含录音的离线版见下方导出命令。

[数学关联练习](routes.json)新增四年级 117 项、五年级 90 项、六年级 81 项。例如四年级要给菜地围栏和摆花盆，先指出靠墙的边，再分别计算围栏长度和种植面积。教师按 MA 编号查“关联练习参考”。每项列出教学建议、解答、关联理由和课标题号。结合 [R690](../R690/README.md) 和 [R691](../R691/README.md)，一至六年级数学有 404 项，三至九年级英语有 68 项。活动不计入诊断题数。

本次核对 283 个不同的教材原页链接、80 条数学课标要求及示例。人教版五上“多边形的面积”扉页未见页码，按国家平台第 77 图和相邻第 71、73 页推定为第 72 页。清单保留两张相邻页的链接和摘要。苏教四上第 121 页只提供厘米方格纸，MA4-R75 的 12 个小方格及教材定位中 24 平方厘米的条件均为自编。人教六下第 57 页展示放大与缩小的生活实例，MA6-R64 的比例核对是延伸练习。[数英课标依据](standards.json)沿用 R688 复核的原件，电子页比印刷页大 3。

[分年级索引](Knowhow-R692-grade-routes.zip)按主年级过滤。数学新增 189 条同科关联、99 条直接跨科关联，英语新增一条通往语文的关联。数学 293 个点和英语 3 个点缩短了查阅路径。五项练习选用的同科知识点和索引显示的第一步不同，两条路线均可在两步内到另一科。查阅可双向进行，先修仍按箭头方向。

| 到达另一科的步数 | 数学 | 英语 | 合计 |
| --- | ---: | ---: | ---: |
| 一步 | 1,660 | 4,168 | 5,828 |
| 两步 | 1,624 | 587 | 2,211 |
| 三步 | 433 | 0 | 433 |

七、八、九年级数学分别还有 134、176、123 个点需要三步。[高中索引](Knowhow-R692-senior-routes.zip)另列 3,066 个数英知识点。九科国家平台目录 1,050 条记录均至少有一组原页练习，逐册核验仍在继续。

## 六下英语和高中体育

解压[补充包](Knowhow-R692-handoff.zip)。学生使用 student，教师保留 teacher。两科各自按题号查答案。下方所称印刷页都附原文链接，教材原件需另行查阅。

- [人教 PEP 六下](english.json)用新版 Unit 1 Happy together 第 2–7 页选练。教师先看“英语六下原页与课标”，再按题号查“英语六下”。按不同题号重排 22 组已有基础题和迁移题，共 44 道，含 14 段自编离线录音。解压时保留 audio 子目录。16 组主年级为六年级，6 组复习三至五年级知识。图注、相遇与告别、调查人数三组补入一级表 13 或表 15 的题证。课标附录中的教学案例按案例登记。活动 HT-01 至 HT-14 为新增跨科任务，HT-08 和 HT-12 由教师朗读。第 6 页海报追问先看调查表中有无依据，不能凭空补出获奖信息。
- [高中体育与健康](pages.json)按“原页与选练”查华东师大、粤教两版 14 页。新增 14 组、28 道原创题，对应 13 条课标要求及案例。高一 13 组，高三 1 组。纸笔题不代替动作和安全表现。[教材出处与年级说明](../../content/textbooks/physical-education-r692.md)

[教材复查](../../content/textbooks/english-primary-pep-grade6-lower.md)保留 20 项新版六下英语待核，另有浙科高中生物学 1 项待核。[其他八门普通学科待配清单](pending.json)按知识点去重，体育 123 个、信息科技 3 个。逐版逐册缺口另见[全科统计](../../content/standards/STATUS.md)。

## 复核

在仓库根目录运行。可用 --sources 指向按 SHA-256 命名的本地原件目录，核对教材、相邻页及三份课标共 258 个文件摘要。普通下载无需另取这些原件。

```sh
python3 handoff/R692/verify.py handoff/R692/Knowhow-R692-handoff.zip --routes handoff/R692/Knowhow-R692-grade-routes.zip --grades handoff/R692/Knowhow-R692-grades-1-9.zip --previous handoff/R691/Knowhow-R691-grade-routes.zip
mkdir -p target/recheck692
python3 tests/export_page_batch.py handoff/R692 target/recheck692/supplement.zip
python3 tests/export_grade_practice.py target/recheck692/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck692/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck692/senior.zip
python3 handoff/R692/verify.py target/recheck692/supplement.zip --routes target/recheck692/routes.zip --grades target/recheck692/offline.zip --previous handoff/R691/Knowhow-R691-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck692/core.zip
python3 tests/export_core_practice.py . target/recheck692/practice.zip
python3 handoff/R688/verify.py target/recheck692/core.zip target/recheck692/practice.zip --routes target/recheck692/routes.zip --grades target/recheck692/offline.zip --senior target/recheck692/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r692_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```

[进度与文件摘要](state.json)顶层统计九科，体育补题和英语单元另列。下一批继续复核初中数学与英语的具体栏目、课标和年级适配，同时核查其他学科逐册缺口。
