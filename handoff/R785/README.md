# R785 · 化学原页与理科读图

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R785/Knowhow-R785-handoff.zip) · [题组索引](review.csv) · [阅读页与配题页](readings.csv) · [课标对应](standards.csv) · [待核清单](remaining.csv)

## 怎样判断调查是否覆盖物种分布的两端

解压后打开 `edges.html`，选择“三端示例”。现在低纬端、高纬端和低海拔端都有调查记录。试着选中高海拔端，观察哪一项判断发生变化。两个维度的四个端点可以来自不同地点。点选只改变这个模拟物种的调查记录。

[原刊第 8 页](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/gcb.17408#page=8)第 3.4 节按物种统计。约 33% 的物种在纬度和海拔两维都有边缘调查记录，其中两维的高低两端都被覆盖的物种占全部研究物种的 7.8%。不能把两项比例相加。[公开摘要](https://pubs.usgs.gov/publication/70256048#abstract)将 7.8% 取整到 8%。

教师打开 `teacher.html#V055` 可查看两道新题的答案，或进入演示。第一题判断两个比例的包含关系。第二题要求补足一个遗漏的边缘。新增样线能补全当前调查，却不能说明过去该处有没有这一物种。

## 按教材或读本选题

学生只需 `index.html`、`reader.js` 和 `reader.css`。离线作答不需要账号。刷新或关闭页面会清空记录。教师版可以查看依据、核对答案并打印当前题组。外部原件需要联网。

| 组号 | 阅读任务 | 定位 |
| --- | --- | --- |
| C9U-03 | 查元素组成，再区分纯净物的类别 | 人教化学九上第 72 页，国家平台第 79 图。配题在第 94 页。 |
| C11-13 | 根据氧化、还原的位置画出外电路中的电子流向，再用反向箭头表示约定电流。 | 人教选择性必修 1 [第 97 页](https://jks-ai.bdfz.net/pdf/3502fe81-b23e-4f68-aa3d-7921e7932ec9#page=102)。R818 更新了迁移题，L、R 是题设的电极标记。 |
| C11-16 | 联系化学能与电能之间的转化 | 人教选择性必修 1 第 104 页，配题在第 99 页。 |
| CA-02 | 比较等电子离子半径 | Chemistry 2e 印刷第 326 页。删节文件中请打开 PDF 第 286 页。 |
| BA-13 | 区分形态、功能与亲缘关系 | AP 生物学第 20.2 节第 819 页。物种形成的配题在第 18.2 节第 735 页。 |
| PA-01 | 从探头接收的回波比较传播时间 | AP 物理第 17.7 节图 17.42，印刷第 810 页，PDF 第 828 页。 |

全包共 65 组 130 道不同题，含 110 道选择题和 20 道数值题。化学 29 组、生物 27 组、地理 7 组、物理 2 组。53 组阅读和配题的印刷页相同，12 组在同册的不同页。16 组的用书年级高于知识点主年级，教师可在题组索引中分开查看。课标索引区分整组题、单题、知识点和其他学段的关联。只有课标文件链接的条款保留章节说明，按条款号查找。

## 原件复核

- [64 条原位置与新位置](locations.json)涵盖 26 个人教化学教材入口和 38 个拓展读本入口。其中 49 处直接支持阅读任务，15 处只作背景。保留已有题号和配题页。
- [31 份原件记录](sources.json)包括国家平台的 20 张书影、1 份高中化学教材和 10 份拓展 PDF。书影包括封面、目录和相邻说明页。表中保留链接与 SHA-256，练习包不分发原书。
- [V055 地理原刊](journal.json)按刊方提供的分页 PDF 全文核对题名、DOI、节号和相邻页标。第 1 页页脚为“1 of 14”，第 8 页页眉为“8 of 14”。e17408 是文章编号。直接下载返回 HTTP 403，未取得整份原刊文件，未列文件校验值。原有作者摘要及配套数据入口均保留。
- [V205 潮汐图](tide.json)另核对了三组章节首页和目标图，共 7 张书影。三节首页分别印有 38、49、56。对照页下方包含页脚的区域在节选图中缺失。图 2.28 所在图片的文件名为 59.jpg，未见该页印刷页码，仍保留待核。

[原版配题待核清单](remaining.json)只移除 V055，剩 143 处，涉及 9 科、78 个版本与册次组合、136 个知识点。理科 87 处，包括 44 处网页、31 处课标补充、10 处沪科教版信息技术选修教材目录、1 张潮汐图和 1 组观测数据。英语和数学未变。

## 本地验收

ZIP 的 SHA-256 为 `9700d56a30201de6527a6bc7bd5d5f60836b400fc6dda67e3d1139e7eef32ef3`。

在仓库根目录运行，Windows 下给可执行文件加 `.exe`。

```sh
python3 -B handoff/R785/build.py
python3 -B -m unittest discover -s tests -p 'test_r785*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r785_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

默认检查发布文件，加 `--write` 重建 ZIP 和三份题组对照表。浏览器交互测试需要 Node.js 和 jsdom。原件复核另需 Pillow、pypdfium2 和本地证据目录。将 `R785_EVIDENCE` 指向原件根目录，教材按 `sources.json` 的 `file` 相对路径放置，潮汐书影按 `tide.json` 的文件名放在该目录下的 `tide/` 中。
