# R719 · 一至九年级数学与英语

## 下载与使用

- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R719/Knowhow-R719-grades-1-9.zip)含 18 个年级学科目录，共 23,293 道去重题。主表 23,193 道，数学分册补充 88 道，英语分册补充 12 道。听力录音需要联网，也可[自行导出含录音的离线版](https://github.com/MkaliezZ/Knowhow/blob/main/docs/usage.md#grades-1-9)。
- [本批教学包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R719/Knowhow-R719-handoff.zip)含 87 组、174 道题和 5 幅图。解压后只把 student 目录发给学生。打开 `student/练习.html` 按年级和册次或练习号筛选，打印所选题组，答案写在纸上。也可在 `student/题目.csv` 填写答案，保留旁边的配图目录。两种方式均可离线使用。
- [一至九年级查阅索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R719/Knowhow-R719-grade-routes.zip)覆盖 4,266 个数学和 5,250 个英语知识点。7,632 个点可直接跨科查阅，1,884 个先查一次同科再跨科。[高中索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R719/Knowhow-R719-senior-routes.zip)随关联更新了两条查阅路径，题号未变。

教师先看 `teacher/教学索引.csv`。K01–K13 是新增知识点，M01–M74 是主年级高于选练年级的数学复核题。按版本、学段、册次和印刷页找组号。每组尾号 1 为基础题，2 为迁移题。用同一练习号查 `teacher/答案.csv` 中的提示、答案和解析。年级题包与本批教学包有 83 道题重合，教师可按库内题号去重。

## 教材与课标

[数学说明](math.md)列出 5 个新点及 [74 组分册核验](audit.json)。R718 筛查 94 条入口，合并同页别名后共 80 组，已核 6 组。本批核完余下 87 条入口对应的 74 组。38 组保留，28 组有教学引导，[8 组改题](pairs.json)收入分册补充。四年级先认指定底边再找高。沪教五四制六上属于初中，34 组有理数练习按本册进度选用，五步混算需拆开引导。

[英语说明](english.md)按 9 张教材原图列出 8 个新点和两处页码更正。沪教五四六上练习核对信息和回应请求。译林八上练习读季节诗、核对电话中的安排、区分文章段落作用和报告节气调查。每组附课堂追问。

9,516 个在库数英知识点都能在同年级教材页上找到成对练习。其中 9,434 组两题同条登记，另 82 组为一、二年级英语预备级课堂观察。235 个知识点的常规题和同页题需分条查阅。教材所列任务和知识点主年级可能不同，见“年级与学段”表。关联用于辅助查阅，不规定教学顺序。

## 交接与验证

以 R718 为基线，新增 13 个知识点、36 道入库题，修订 7 道旧题，[新增关联](links.json)含 29 条同科、62 条跨科。分年级包保留原有题号与答案，原木盒题补明长方体条件。新增 26 道主表题和 16 道分册题。另有 13 条原有一至九年级跨科路径缩短。[本版状态及文件校验值](state.json) · [生成脚本](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R719/build.py)

目前仍缺[新版 PEP 六下英语 20 处与数学网页 1 处](https://github.com/MkaliezZ/Knowhow/blob/main/handoff/R718/catalog.md)指定版本的印刷页。外研五四六下第 56 页听力题的实际数量仍待核听。后续继续区分其他教材中的复习、分册提前选练和超出本年级的语法拓展。本批未扩充其他学科。

独立核验时解压教学包，在解压目录运行 `python3.13 verify.py ../Knowhow-R719-handoff.zip`。要和前版分年级题包一起核对，可在仓库根目录执行以下命令。

```sh
python3.13 handoff/R719/verify.py handoff/R719/Knowhow-R719-handoff.zip --grades handoff/R719/Knowhow-R719-grades-1-9.zip --previous handoff/R718/Knowhow-R718-grades-1-9.zip
python3.13 -m unittest discover -s tests -p 'test_r719*.py'
cargo build --release --locked
python3.13 tests/check_r719_sessions.py target/release/jenny-knowledge
python3.13 tests/check_coverage_tables.py target/release/jenny-knowledge
```
