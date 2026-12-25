# R718 · 一至九年级数学与英语

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R718/Knowhow-R718-grades-1-9.zip)按年级和学科分成 18 个目录。主表 23,167 题，分册补充 84 题，共 23,251 道去重题。录音需要联网，另可[导出离线版](https://github.com/MkaliezZ/Knowhow/blob/main/docs/usage.md#grades-1-9)。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R718/Knowhow-R718-handoff.zip)含 **46 组、92 道题**。解压后只发 `student/题目.csv`，学生按练习号填写答案，先做尾号 1 的基础题，再做尾号 2 的迁移题。本包可离线作答。教师在 `teacher/答案.csv` 按相同编号查答案、提示和解析。
- [同科和跨科关联索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R718/Knowhow-R718-grade-routes.zip)覆盖数学 4,261 个、英语 5,242 个知识点。7,606 个可以直接跨科查阅，1,897 个可先查一个同科点再跨科。关联仅作查阅建议，不规定教学顺序。

在 `teacher/教学索引.csv` 查 K01–K18，含 12 组新知识点和 6 组数学分册选练。按年级选课后，可直接查原页、课标、关联理由和追问。在 `teacher/词汇索引.csv` 查 W01–W28，先筛选所用版本和册次，再找单词。同一题组可能出现在多册或多个栏目，同组只需作答一次。字母表行未列语境时，可查同册同词的单元词表行。

两份下载的题量有重叠。教学包的 36 道 K 题和 2 道 W 题也收录在分年级题包中，另有 54 道 W 题供按教材选练。教师表保留库内题号，学生表用练习号，避免直接泄露单词答案。

## 教材与课标

- [数学](math.md)新增 4 个知识点，覆盖质量单位、周角、随机试验、同比与环比。筛查三至六年级主年级更高的 94 个带题入口，合并别名后有 80 组。本批按原页调整其中 6 组，另有 74 组尚未逐页复查。五四学制六年级按本册进度选用。
- [沪教英语六下](english.md)新增 8 个知识点。用节目单判断开场时间是否已给出，用零点比较两地气温，用名词短语判断百分数的统计范围。每组都能衔接英语和数学或语文练习。其中 5 组另列了五四学制内的复习建议。
- [六、七年级英语词表](words.md)核查九册教材的 74 个入口，涉及 26 词。28 组词义题中 19 组沿用、9 组新增。原有八年级动词形式题保留。外研五四六下第 56 页 Listen up 活动 3 第 4 条中的 dug out 与词表中的 dig 相印证。未核听配套录音，不能由印刷题干推断实际金币数量和听力判断题的答案。
- [教材版本复核](catalog.md)比对了人教六上同一教材编号下的不同图片批次。新版人教 PEP 六下英语 20 处和数学 Ratio Sharing 网页 1 处仍缺指定版本的印刷页依据。跨版题组可用，原页缺口仍保留。

在库 9,503 个知识点都有同年级教材同页题组，9,421 组两题对应同一课标条目，一、二年级英语另有 82 组预备级课堂观察。235 个点的常规选练和同页选练分属不同课标条目，使用时按所选题号查阅“年级与学段”表。

## 交接与验证

[本版状态](state.json)以 R717 为基线，新增 53 道入库题。其中 24 道配新知识点，11 道补数学分册，18 道补英语词义。分册题中有一道沿用原基础题。[新增关联](links.json)含同科 23 条和跨科 22 条。原有索引中，2 个知识点更换了同科推荐，18 条跨科查阅路径发生变化，其中两条缩短。后续继续核对其他跨年级题组的教材先后顺序和难度，复核尚缺的听力证据。

独立解压教学包后，若原 ZIP 位于上一级目录，可在解压目录运行 `python3.13 verify.py ../Knowhow-R718-handoff.zip`。以下完整验证在仓库根目录运行，示例使用 Python 3.13。仓库中的 [build.py](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R718/build.py) 可用课程数据和两版分年级题包重建本批教学包。

```sh
python3.13 handoff/R718/verify.py handoff/R718/Knowhow-R718-handoff.zip --grades handoff/R718/Knowhow-R718-grades-1-9.zip --previous handoff/R717/Knowhow-R717-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r718*.py'
cargo build --release --locked
python3.13 tests/check_r718_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
