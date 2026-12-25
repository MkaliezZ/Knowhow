# R722 · 一至九年级数学与英语

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R722/Knowhow-R722-grades-1-9.zip)按年级和学科分成 18 个目录，共 24,307 道去重题。主表 23,271 道，另有英语 928 道、数学 108 道分册补充题。听力录音需联网。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R722/Knowhow-R722-handoff.zip)含 450 组、900 道题和 1 幅配图。解压后把整个 `student` 目录交给学生，打开 `练习.html` 可按册次、题组或练习号筛选并打印。全部练习均可离线使用。
- [一至九年级查阅索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R722/Knowhow-R722-grade-routes.zip)覆盖 4,286 个数学和 5,269 个英语知识点。其中 7,691 个可直接查到年级适用的跨科知识点，1,864 个可经一步中转查到。关联路径供备课查阅。

## 教师选练

先在 `teacher/教材栏目.csv` 按年级、版本、册次和栏目找组号。487 行对应 450 组，多条标题指向同一组时只布置一次。再用 `teacher/教学索引.csv` 查教材证据、课标原文链接、课堂追问及同科和跨科关联。每组第 1 题查基础，第 2 题换情境迁移。在 `teacher/答案.csv` 查答案、提示和解析。

| 组号 | 教材与任务 | 课堂用法 |
| --- | --- | --- |
| E001–E128 | [PEP 三年级](english.md) | 从问候、物品、动物、字母和调查记录中寻找线索。标题不同、原页相同的同一活动合并选练。 |
| E129–E252 | [PEP 四年级](english.md) | 联系时间表、场景和说话对象选用表达。购物附录请查下册第 86 页。 |
| E253–E360 | [PEP 五年级](english.md) | 分清正在做的事、日常习惯和计划，核对人物特征与地点数量。 |
| E361–E409 | [PEP 六年级上册](english.md) | 从资料、计划和演讲中区分事实、推测与行动建议。 |
| M01–M41 | [人教版数学](math.md) | 按选练年级筛选。先说明图表、数量或图形中的依据，再检查迁移题改变的条件。 |

本批教学包有 888 道题也收在分年级包里，其中 52 道在主表、836 道在分册补充。合并使用时按教师答案表中的题号查重。另有 12 道数学复习题只在这两个包中的教学包里提供。

## 交接与验证

以 R721 为基线，保留全部 9,555 组同页选练、主表题与旧分册题。为 175 个已有知识点补充教材选练和课标对应，新增 818 道英语题、18 道数学题。[新增关联](links.json)含同科 1 条、跨科 31 条。教学包内每组均有直接同科与跨科关联，对端主年级不高于选练年级。课标条目按任务登记，主年级不随教材复习位置改变。

[英语记录](english.json)和[数学记录](math.json)保留改动前后的条目、来源与摘要。`hash_of` 指明校验对象为整本 PDF 或原页 JPEG。印刷页和 PDF 文件页分栏查阅，跨页任务的原页链接指向起始页。此次未新增其他学科题目。

R721 的 440 条 PEP 英语待核栏目已逐条处理。该清单只核对固定年级、指定版本和已记录的栏目。其他版本、单元级记录及同页异名记录仍需分别复查。[新版 PEP 六下英语 20 处与数学网页 1 处](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R718/catalog.md)仍缺指定版本的印刷页。外研五四制六下第 56 页的听力数量仍待同版录音或正式文字稿核实。

解压后可在教学包目录运行 `python3 verify.py ../Knowhow-R722-handoff.zip`。在仓库根目录可同时核对前版题号与教材页，并测试按版本、册次及栏目选题的结果。

```sh
python3.13 handoff/R722/verify.py handoff/R722/Knowhow-R722-handoff.zip --grades handoff/R722/Knowhow-R722-grades-1-9.zip --previous handoff/R721/Knowhow-R721-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r722*.py'
cargo build --release --locked
python3.13 tests/check_r722_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
