# R690 · 数学与英语关联练习及三科教材选练

## 一至九年级数学与英语

解压[分年级题包](Knowhow-R690-grades-1-9.zip)，先选年级和学科。把 student 里的“关联练习”发给学生，在 teacher 的“关联练习参考”中按编号找教师准备、参考回答、关联理由和课标题号。三至九年级英语共 68 项，其中 12 项听辨由教师读，56 项读写由学生读。一年级数学 19 项可以口述或摆物。例如从 4 出发，右移一格加 1，下移一格加 3，交换顺序后请孩子说说两条路为什么都到 8。这 87 项是自编课堂任务，单独统计。

[一至九年级索引](Knowhow-R690-grade-routes.zip)有 8,472 个知识点，18 组学生和教师资料共 21,105 道去重题。下载版录音需联网。教师按“同页选练”找同年级教材和基础题、迁移题，再用“同页课标”和“课标查阅”看证据。8,390 组两题登记在同一条目，82 组一、二年级英语配预备级课堂观察。[高中索引](Knowhow-R690-senior-routes.zip)另列 3,066 个知识点。

| 到达另一科的步数 | 数学 | 英语 | 合计 |
| --- | ---: | ---: | ---: |
| 一步 | 1,554 | 4,165 | 5,719 |
| 两步 | 1,339 | 590 | 1,929 |
| 三步 | 824 | 0 | 824 |

[关联任务清单](routes.json)列出原需三步的全部英语及一年级数学知识点。每项保留题号、教材定位、原页文件摘要、课标入口以及有方向的关联。按 R688 存档的课标原件复核英语 53 条和数学 11 条，共 24 个条目起始页。起始页指整条或全表的开头，具体分项可能在续页。教师可双向查阅，不跨到更高年级。另有两个数学知识点也因此少走了一步，共 89 条路径缩短，其余均未变长。外研版五四制六下英语第 18 页是单元导入，第 20 页列体育常见问题，第 21 页提供答案。选练表采用第 20 页，得分条件属于迁移情境。

国家平台目录版本 493379552 的九科 1,050 条记录均有至少一组原页练习。[本轮出处复查](source-review.json)覆盖目录四个分片及封面。人教版吴欣主编六下英语仍只查到 2013 年审定本，[新版 20 项](../R689/pep-check/README.md)继续待核。浙科版高中生物学选择性必修 1 第 82 页图 4-10 支持概念辨析，未找到原拓展题所需资料。共 21 处指定版本出处待核。

## 三科补充包

解压[交接包](Knowhow-R690-handoff.zip)。按 teacher/原页与选练.csv 的教材年级、版本及栏目筛选，再从 student 取题。教师答案与提示按题号查找。选练年级跟随具体教材，主年级沿用题库记录。跨册迁移须结合教学进度。下列 [94 组原页题](pages.json)共 188 道原创题，均有同条课标依据和同科、跨科关联。涉及 36 条教材或读本记录、85 个不同原页链接。

| 学科 | 组数 | 教材与证据 |
| --- | ---: | --- |
| 体育与健康 | 38 | 沪教五四制 [球类](../../content/textbooks/physical-education-shanghai-ball.md) 26 组和[传统体育](../../content/textbooks/physical-education-shanghai-traditional.md) 12 组。第一个适用年级起即可查阅关联。龙舟只做纸面判断或观摩。 |
| 艺术 | 30 | [小学美术 22 组、音乐 8 组](../../content/textbooks/arts-primary-r690.md)。课标以既有印刷页记录和公开转录复核，本次摘要对应转录网页。 |
| 信息科技 | 26 | [高中教材与读本](../../content/textbooks/information-technology-senior-r690.md)含国家平台 21 组、补充或跨科读本 5 组。 |

体育动作、艺术创作及表演需另外观察。信息科技另有 [3 项网页拓展](web.json)，从 teacher/网页与选练.csv 查小节，沿用 6 道已有题。Runestone 学生页返回 403，核到课程团队公开源稿，保留版本和行号，删除地点练习按 3.9.2 小节选取，不计印刷页。

## 复核

使用 Python 3.11 或以上版本。导出到空目录。可在验证命令后加 `--sources 目录`，按 SHA-256 文件名复核本批来源。教材原件不随包分发。
```sh
python3 handoff/R690/verify.py handoff/R690/Knowhow-R690-handoff.zip --routes handoff/R690/Knowhow-R690-grade-routes.zip --grades handoff/R690/Knowhow-R690-grades-1-9.zip --previous handoff/R689/Knowhow-R689-grade-routes.zip
mkdir -p target/recheck690
python3 tests/export_page_batch.py handoff/R690 target/recheck690/supplement.zip
python3 tests/export_grade_practice.py target/recheck690/offline.zip --page-pairs
python3 tests/grade_nine_routes.py target/recheck690/routes.zip
python3 tests/grade_nine_routes.py --senior target/recheck690/senior.zip
python3 handoff/R690/verify.py target/recheck690/supplement.zip --routes target/recheck690/routes.zip --grades target/recheck690/offline.zip --previous handoff/R689/Knowhow-R689-grade-routes.zip
python3 tests/export_core_nine.py . target/recheck690/core.zip
python3 tests/export_core_practice.py . target/recheck690/practice.zip
python3 handoff/R688/verify.py target/recheck690/core.zip target/recheck690/practice.zip --routes target/recheck690/routes.zip --grades target/recheck690/offline.zip --senior target/recheck690/senior.zip
python3 -m unittest discover -s tests
cargo fmt --check
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_r690_sessions.py target/release/jenny-knowledge
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
```

[进度与摘要](state.json)顶层按九科统计，三科增量单列。下一批继续核查数英等各科教材、逐册缺口及 21 处待核出处。九科以外八门普通学科的 2,505 个在库知识点中，2,161 个有同页题组，尚缺体育与健康 191 个、艺术 150 个、信息科技 3 个。逐册口径见[全科覆盖表](../../content/standards/STATUS.md)。
