# R720 · 一至九年级数学与英语

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R720/Knowhow-R720-grades-1-9.zip)含 18 个年级学科目录，共 23,347 道去重题。主表 23,247 道，数学分册补充 88 道，英语分册补充 12 道。听力录音需要联网，也可[自行导出含录音的离线版](https://github.com/MkaliezZ/Knowhow/blob/main/docs/usage.md#grades-1-9)。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R720/Knowhow-R720-handoff.zip)含 50 组练习、100 道题和 15 段录音。解压后只把 student 目录发给学生，保留里面的录音文件夹。打开 `student/练习.html`，按册次、题组或练习号筛选并打印，也可在 `student/题目.csv` 中作答。两种方法均可离线使用。
- [一至九年级查阅索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R720/Knowhow-R720-grade-routes.zip)覆盖 4,274 个数学和 5,269 个英语知识点。7,659 个点可直接跨科查阅，1,884 个先查一次同科再跨科。[高中索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R720/Knowhow-R720-senior-routes.zip)保留高中原题号。

## 教师选练

在 `teacher/教学索引.csv` 中按年级和版本选组，按练习号到 `teacher/答案.csv` 查解析。每组第 1 题为基础题，第 2 题换情境。每组各列一条同科和跨科关联，并注明关联知识点的主年级。P08、P09、P13 的关联仅供教师备课，学生按三年级题干作答。答案按 Knowhow 原创题给出。教学包有 71 道题也收在分年级题包中，请按题号去重。

| 组号 | 教材与任务 | 教师使用 |
| --- | --- | --- |
| K01–K05 | [外研五四制六下英语](six.md) | 五四制六年级属于初中。本组参照二级要求，用书面记录练习区分发现总数和挖出的数量。 |
| K06–K13 | [青岛版七下数学](math.md) | 读抽签名单、分类表和统计图，说明每个数代表谁、分母如何确定。 |
| K14–K27 | [九年级英语](nine.md) | 人教、外研五四制和沪教五四制。先核对原页的表达任务，再用本年级题组练习。 |
| P01–P23 | [三至六年级英语分册选练](placements.md) | 29 个原先会跳过的入口复用这 23 组题。按本册活动提前选用，保留知识点主年级。 |

`teacher/提前选练.csv` 逐条列出 39 个入口，组号留空的 10 个原先已能通过同名栏目或单元进入。多条记录共用一组题时，以表内各自的版本、栏目和使用说明为准。另有 [9 组题补登了 17 个课标题号](alignment.json)。部分条目供教师了解后续学习内容，请勿据此提高低年级达标要求。

`teacher/年级对照.csv` 列出 [28 个借用高中主题的英语入口](bridge.json)。先用相同教材页的本年级任务，再视需要选择拓展。六、八年级的配套题见 [R719 教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R719/Knowhow-R719-handoff.zip)，九年级见本批 K 组。两种年级对照表都保留了原入口。

分年级包中，9,543 个在库数英知识点都能查到同年级教材页上的一对练习。9,461 组两题同条登记，另 82 组为一、二年级英语预备级课堂观察。235 个知识点的常规题和同页题需分条查阅。请结合“年级与学段”表使用。

## 交接与验证

以 R719 为基线，新增 27 个知识点和 54 道题，保留原分年级包中的题号、答案与同页选练。[新增关联](links.json)共 59 条，其中同科 29 条、跨科 30 条，含两条连接信息科技的关联。九科导出计入其中 57 条。[本版状态及文件校验值](state.json) · [生成脚本](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R720/build.py)

沿用前版书目快照，仍缺[新版 PEP 六下英语 20 处与数学网页 1 处](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R718/catalog.md)指定版本的印刷页。外研五四六下第 56 页的听力数量仍待同版录音或正式文字稿核实。包内 15 段录音只配 P 组练习。后续需继续核对跨年级语法和数学选练的教材依据，区分原页与单元拓展。本批未扩充其他学科。

独立核验时解压教学包，在解压目录运行 `python3.13 verify.py ../Knowhow-R720-handoff.zip`。在仓库根目录可与上版题包对照，并验证按版本、册次和栏目选题的结果。

```sh
python3.13 handoff/R720/verify.py handoff/R720/Knowhow-R720-handoff.zip --grades handoff/R720/Knowhow-R720-grades-1-9.zip --previous handoff/R719/Knowhow-R719-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r720*.py'
cargo build --release --locked
python3.13 tests/check_r720_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
