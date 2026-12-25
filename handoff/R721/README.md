# R721 · 一至九年级数学与英语

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R721/Knowhow-R721-grades-1-9.zip)按年级和学科分成 18 个目录，共 23,471 道去重题。主表 23,271 道，数学分册补充 90 道，英语分册补充 110 道。录音需联网，也可[导出离线版](https://github.com/MkaliezZ/Knowhow/blob/main/docs/usage.md#grades-1-9)。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R721/Knowhow-R721-handoff.zip)含 195 组、390 道题和 3 幅配图。解压后把整个 `student` 目录发给学生。离线打开 `student/练习.html`，按册次、题组或练习号筛选，打印或在纸上作答。也可填写 `student/题目.csv`，配图在同目录的“配图”文件夹。
- [一至九年级查阅索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R721/Knowhow-R721-grade-routes.zip)覆盖 4,286 个数学和 5,269 个英语知识点。7,673 个点可直接跨科查阅，1,882 个先查一次同科再跨科。[高中索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R721/Knowhow-R721-senior-routes.zip)保留高中题号。

## 教师选练

在 `teacher/教学索引.csv` 按版本、册次和栏目查组号。每组第 1 题查基础，第 2 题换情境迁移。按练习号在 `teacher/答案.csv` 查参考答案、提示与解析。关联标为“教师参考”时，只用于备课。跨科途经同科知识点时，先看途经理由，再读跨科理由。

| 组号 | 教材与任务 | 课堂用法 |
| --- | --- | --- |
| K01–K04 | [人教版八下及旧版九上数学](math.md) | 分别检查函数的唯一性、方差、二次函数预测和中垂线作图。对应 6 个涉及高中主点的入口，初中优先选这 4 组。 |
| K05–K12 | [青岛版八下数学](math.md) | 用平行线、对角线和三角形说明四边形中的角与线段关系。 |
| E01–E23 | [四年级与初中英语](english.md) | 看题干和教材语境，找出支持选项的词句。涉及“仅理解”的语法条目只要求辨认。 |
| E24–E39 | [PEP 四至六年级英语](pep46.md) | 结合原页线索和课堂追问，核对文字、图表或对话中的信息。 |
| E40–E49 | [PEP 三年级英语](pep3.md) | 先读文字选答案，再用实物或角色扮演练习。长短标题共用题号时布置一次即可。 |
| M001–M134 | [七至九年级数学分册复核](math-review.md) | 先核对学制和册次。章首可先观察，计算留到学过相应方法后再做。 |

`teacher/数学分册.csv` 把 137 条教材入口对应到 134 组练习。6 条跨学段入口分别列出初中课标、原题登记条目和替代组号。其余入口按本册进度选用。复核中修订 15 道旧题，为 129 组题补登 255 个课标题号。

`teacher/英语栏目.csv` 列出 87 个恢复选练的原有入口，含三年级 84 处及五上、五下、六上各一处跨页阅读。按表内题号在 Knowhow 选练。三年级字母页有 12 道备选题。另有 49 组新英语题，覆盖 59 条分册入口，其中 10 组各有两种栏目标题。

教学包与分年级题包有 132 道题重合，请按题号去重。分年级包中，9,555 个在库知识点都可查同年级教材页。9,473 组基础与迁移题同条登记，另 82 组为一、二年级英语预备级课堂观察。235 个知识点的常规题和同页题需分条查阅。

## 交接与验证

以 R720 为基线，新增 12 个数学知识点、24 道数学题和 98 道英语题。[新增关联](links.json)含同科 13 条、跨科 14 条。分年级包保留上一版全部题号、答案和同页选练。新增的 100 道分册补充题含 98 道新英语题和 2 道已有的七上数学题。[本版状态及文件校验值](state.json) · [生成脚本](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R721/build.py)

沿用前版书目快照，[新版 PEP 六下英语 20 处与数学网页 1 处](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R718/catalog.md)仍缺指定版本的印刷页。外研五四制六下第 56 页的听力数量仍待同版录音或正式文字稿核实。按英语固定年级教材入口逐项查找，仍有 440 个 PEP 栏目未直接匹配到同页题组。后续按原图、栏目与活动内容区分可复用题组和需新编的题目。此项统计与未核实的书目引用口径不同。本批未扩充其他学科。

解压后可在教学包目录中运行 `python3 verify.py ../Knowhow-R721-handoff.zip`。在仓库根目录可同时比对前版题号与教材页，检查按版本、册次及栏目选题的结果。

```sh
python3.13 handoff/R721/verify.py handoff/R721/Knowhow-R721-handoff.zip --grades handoff/R721/Knowhow-R721-grades-1-9.zip --previous handoff/R720/Knowhow-R720-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r721*.py'
cargo build --release --locked
python3.13 tests/check_r721_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
