# R789 · 七册地理选修原页与理科练习

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R789/Knowhow-R789-handoff.zip) · [按题组选练](review.csv) · [按知识点查出处](readings.csv) · [书影与印刷页](folios.csv) · [课标对应](standards.csv)

## 同一页课本，两个年级怎么读

解压后打开 `index.html`，搜索 `V205`。潮位曲线有几个波峰，横轴却没有标明钟点。学生先判断能从曲线读出什么，再比较两天各自的最高与最低读数之差。数值由题目给出。切换到 `G1-59-1`，改读同一页上方的月相观察表，判断什么时段适合观察月亮。

教师打开 `teacher.html`，搜索相同编号，查看答案、解析和原件。输入“印刷59”“PDF59”或“书影59”可分别检索三种编号。学校网站可能直接下载 PDF，打开后请输入表中所列的 **PDF 文件页**。只向学生分发同一目录里的 `index.html`、`reader.css`、`reader.js`。作答和打印可以离线进行，外部资料需要联网。完整压缩包含教师答案。

## 七册课本的页码

从内蒙古师范大学地理科学学院的[精品课程目录一](https://geo.imnu.edu.cn/rcpy/jpkc/1.htm)和[目录二](https://geo.imnu.edu.cn/rcpy/jpkc/2.htm)取得公开附件。逐页对照旧书影、正文、图表和印刷页脚，记录文件页序号。[原件记录](originals.json)包含附件地址、文件摘要及书影比对位置。交接包不含教材扫描件。

| 人教版高中地理实验教材 | 文件页数 | 入库书影（含补充） | 对应到 PDF 整页 | 更新定位 |
| --- | ---: | ---: | ---: | ---: |
| [选修 1 宇宙与地球](https://geo.imnu.edu.cn/info/1070/1936.htm) | 94 | 50 | 50 | 56 |
| [选修 2 海洋地理](https://geo.imnu.edu.cn/info/1070/1935.htm) | 87 | 55 | 55 | 70 |
| [选修 3 旅游地理](https://geo.imnu.edu.cn/info/1070/1934.htm) | 84 | 49 | 47 | 65 |
| [选修 4 城乡规划](https://geo.imnu.edu.cn/info/1070/1933.htm) | 90 | 47 | 47 | 52 |
| [选修 5 自然灾害与防治](https://geo.imnu.edu.cn/info/1070/1932.htm) | 86 | 19 | 18 | 32 |
| [选修 6 环境保护](https://geo.imnu.edu.cn/info/1070/1931.htm) | 96 | 20 | 20 | 28 |
| [选修 7 地理信息技术应用](https://geo.imnu.edu.cn/info/1070/1930.htm) | 98 | 18 | 18 | 28 |
| 合计 | 635 | 258 | 255 | 331 |

205 张入口图中 203 张核到 PDF 整页，53 张补充图中核到 52 张。此前 62 张入口图可见纸本页脚，本轮新增 194 张带页脚的定位，现有 256 张能核对印刷页。[331 处变更](changes.json)涉及 188 个知识点，含 330 处地理和 1 处科学。原有章节和地理题号均保留。

- **选修 1** 的 PDF 从第一章开始。第 59 页的“历法”栏、图 2.28 和图题与[旧书影](https://www.dljs.net/uploads/allimg/rjxx1/59.jpg)相符，页脚写明第三节和页码 59。该文件没有版权页，无法据此判定具体印次。
- **选修 3** 的 PDF 第 68、69 页分别是印刷第 64、67 页，第 77、78 页分别是印刷第 75、77 页。[原册目录与节首标题](tour.json)支持“设计旅游活动”始于 66、“参与旅游环境保护”始于 76。对应书影未见页脚，两条只填目录起页。书影 76 对应的四处定位沿用原链接。
- **选修 5** 的第 63 张书影保留了印刷页脚 63，但 PDF 从印刷第 61 页跳到 64 页。该处保留[原书影](https://www.dljs.net/uploads/allimg/rjxx5/63.jpg)。印刷第 73、77 页分别对应文件第 73、77 页，第 83 页对应文件第 82 页。

## 题目与课程要求

原有 204 组地理练习沿用 405 道不同题目。[新题](pages.json)每组各有一道基础题和一道迁移题。全包合计 **207 组，414 个出题位置，411 道不同题目**。两道题没有共同课标条款的 5 组按各题实际关系标注。

| 编号 | 来源与年级 | 练习 |
| --- | --- | --- |
| V205 | 高中地理选修 1 印刷第 59 页，知识点主年级为六年级 | 科学课标第三学段探究实践（2），查印刷第 12 页。读图判断反复涨落，区分示意和实测。 |
| V051 | [美国国家干旱综合信息系统报告](https://www.drought.gov/sites/default/files/2020-09/NIDIS_LL_FlashDrought_2017_Final_6.6.2019.pdf#page=15)印刷第 13 页，十二年级 | 对照当地常年降水和供水情况，判断水文与农业干旱能否同时出现。高中地理选修 3 第 3.3 条，课标印刷第 20 页。 |
| V135 | [济南版生物学八下](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/419f1199-3dfc-48fd-816f-76c465725d09.t/zh-CN/1772437403356/transcode/image/129.jpg)印刷第 120 页，平台第 129 图 | 辨认迁地保护，在湿地调查中分开记录观察、推断和建议。生物学课标 2.4.2，印刷第 13 页。 |

[按原登记版本复查](remaining.csv)仅移除 V205。V051 和 V135 新增的另册原页没有替代原登记网页。V206 香港鲗鱼涌站逐小时观测资料也独立保留。[沪科教版两册信息技术选修书](it.json)补查公开课程目录和书目，仍需学生用书内页。当前剩 142 处，涉及 9 科、77 个版本与册次组合、136 个知识点。理科 86 处中有 44 处网页、31 处课标补充、10 处目录和 1 处观测数据。英语和数学未改动。

## 本地核验

在仓库根目录运行。给 `build.py` 加上 `--write` 可重建练习索引、课标表和压缩包。

```sh
python3 -B handoff/R789/build.py
python3 -B -m unittest discover -s tests -p 'test_r789*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r789_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

交互测试需要 Node.js 能加载 `jsdom`。可选的原件复验使用 `R789_EVIDENCE` 指向本地资料目录，按上面各 JSON 中的 `file` 和 `catalog_file` 字段放置对应版本。文件摘要按原始字节计算。图像比对使用 Python 的 Pillow、NumPy 和 pypdfium2，读取每个 PDF 整页图像，在登记的左上角坐标处按原书影大小裁取，复算灰度相关系数。选修 2 的书影 2 与整页色调有差异，另核标题和图 1.1、1.2。页码依据来自整页页脚。
