# R691 · 低年级数英课堂任务与体育、艺术教材选练

## 一至九年级数学与英语

解压[分年级题包](Knowhow-R691-grades-1-9.zip)，按年级和学科取用。18 组资料共 21,105 道去重题，下载版录音需联网。学生只用 student 文件夹。教师按“同页选练”选教材和题号，按“同页课标”和“课标查阅”核对登记依据。8,390 组基础题和迁移题对应同一课标条目。82 组预备级英语另外记录课堂表现。

- [二、三年级数学](routes.json)增加 48 项和 49 项“关联练习”。例如同是 12 粒豆，摆成 3、4、5 粒或三堆各 4 粒，哪种摆法能表示平均分？教师按编号查“关联练习参考”，请学生先指出依据，再看能否用图示或实物验证。连同 [R690](../R690/README.md)，一至三年级数学和三至九年级英语共 184 项关联练习。
- [一、二年级英语](english.json)逐项核对人教新起点四册 63 个原页，新增教师表“预备级观察记录”。先按首次用语和准备栏组织活动，记下学生说的话或做的动作，再换角色、物品或顺序进行第二次观察。保留提示和条件变化，未观察到的项目留空。所有角色、姓名与情境均可虚构。听懂、指认、开口表达和拼写按任务分别记录。课前题分数不能代替课堂观察。
- [课标依据](standards.json)列出数学 42 条的起始页，以及英语预备级表 21 听做、说唱、玩演共 11 项要求。使用 R688 复核的课标原件，电子页比印刷页大 3。教材原页用于定位教学内容，课堂用语与习题为自编。北师大版数学三下编者寄语图中为草莓，原件无印刷页码，按 PDF 第 3 页查找。

[一至九年级索引](Knowhow-R691-grade-routes.zip)中原需三步的二、三年级数学 97 项与六年级数学 1 项缩短到一至两步。其余路径均未变长。按主年级过滤，查阅可双向进行，先修仍有方向。

| 到达另一科的步数 | 数学 | 英语 | 合计 |
| --- | ---: | ---: | ---: |
| 一步 | 1,561 | 4,165 | 5,726 |
| 两步 | 1,430 | 590 | 2,020 |
| 三步 | 726 | 0 | 726 |

[高中索引](Knowhow-R691-senior-routes.zip)另列 3,066 个数学与英语知识点。国家平台九科 1,050 条目录记录各有至少一组原页练习。人教版吴欣主编六下英语新版 20 项和浙科版高中生物学 1 项继续[单列待核](../R690/README.md)。

## 体育与艺术补充包

解压[交接包](Knowhow-R691-handoff.zip)，从 teacher/原页与选练.csv 按建议年级、版本和栏目找题，按题号查 student 的题面与 teacher 的答案。主年级与教材选练范围分列。纸笔题考查理解与应用。课堂动作、表演、创作及协作按每组“课堂观察”另行记录。

[204 组练习](pages.json)含 408 道原创题。每组的基础题和迁移题均指向同一原页和课标条目，附同科、跨科联系及理由。涉及 63 条教材记录、179 个不同原页链接。部分链接展示双页，核对到 181 个印刷页。

| 材料 | 组数 | 查阅与取证 |
| --- | ---: | --- |
| [义教体育与健康](../../content/textbooks/physical-education-r691.md) | 54 | 沪教五四制 10 册、39 页、47 条课标要求。教师用书按前言和所在单元选择年级，涉及安全的内容在教室读图或观摩。 |
| [义教艺术](../../content/textbooks/arts-compulsory-r691.md) | 87 | 小学 14 组、初中 73 组。34 册 79 个印刷页。按已登记的 2025 年修订版页码与公开转录核对 80 条学业要求。部分作品和跨地区工艺是延伸情境。 |
| [普通高中艺术](../../content/textbooks/arts-senior-r691.md) | 63 | 15 册 63 页。18 组建议高一起、45 组建议高二起。按教育部 2020 年修订版 28 条内容要求核对，2025 年修订版正式条款待核。 |

高中艺术课标原件在教育部 ZIP 中。教师表附 PDF 文件名、印刷页和电子页，打开第 13 份文件，电子页比印刷页大 8。义教艺术本次复核的摘要对应公开转录网页，未重新取得课标 PDF。教材原件不随包分发。

## 复核

使用 Python 3.11 或以上版本，导出到空目录。可在本批验证命令后加 `--sources 目录`，按文件的 SHA-256 名核对来源。

```sh
python3 handoff/R691/verify.py handoff/R691/Knowhow-R691-handoff.zip --routes handoff/R691/Knowhow-R691-grade-routes.zip --grades handoff/R691/Knowhow-R691-grades-1-9.zip --previous handoff/R690/Knowhow-R690-grade-routes.zip
mkdir -p target/recheck691
python3 tests/export_page_batch.py handoff/R691 target/recheck691/supplement.zip
python3 tests/export_grade_practice.py target/recheck691/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck691/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck691/senior.zip
python3 handoff/R691/verify.py target/recheck691/supplement.zip --routes target/recheck691/routes.zip --grades target/recheck691/offline.zip --previous handoff/R690/Knowhow-R690-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck691/core.zip
python3 tests/export_core_practice.py . target/recheck691/practice.zip
python3 handoff/R688/verify.py target/recheck691/core.zip target/recheck691/practice.zip --routes target/recheck691/routes.zip --grades target/recheck691/offline.zip --senior target/recheck691/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r691_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```

[进度与摘要](state.json)顶层按九科统计，体育与艺术单列。艺术 609 个在库知识点均有同页题组。九科以外的八门普通学科仍有 140 点待配，含体育与健康 137 点、信息科技 3 点。[待配清单](pending.json)按知识点去重。体育与健康 126 点待查教材，7 点已有册次，4 点有原页但仍需核对课标题证。信息科技 3 点已有网页题组，印刷页仍待核。下一批继续核对数英课内细分内容、课标、指定版本和逐册缺口。[全科覆盖](../../content/standards/STATUS.md)
