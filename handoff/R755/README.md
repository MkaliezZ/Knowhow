# R755 · 科学、信息科技、化学、生物与地理

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R755/Knowhow-R755-handoff.zip) · [逐组核查表](review.csv) · [原件与另册对照](source-check.csv) · [指定来源待核清单](../R754/remaining.json)

主练新增 **10 组、20 道题**。每组一道基础题、一道迁移题，两题均对应同一资料页和课标条款。复习卷从已有题库选出 8 组同科题和 2 组跨科题，两卷合计 40 道不同的题。

## 如何选练

1. 解压后打开 `index.html`。按“教材”年级找课本，按“建议复习”年级安排练习。选择高三复习，可看到 3 组信息科技、1 组化学、2 组地理。
2. 展开一组查看答案、讲解和出处。点“打开本组复习卷”跳转到相关题目。V161 和 V020 暂无同时符合年级、页码、课标要求的关联题，只提供主练。
3. 给学生只发 `student` 文件夹。`index.html` 是主练，`review.html` 是复习。两页均可离线作答或打印，每组一页。教师打印首页时会展开筛选出的答案，打印后恢复。
4. 教师用 `teacher/answers.csv` 和 `teacher/review-answers.csv` 核对答案，`teacher/routes.csv` 列出复习方向。`teacher/sources.csv` 收录版本、印刷页、PDF 文件页或平台图号、课标和文件摘要。访问原文链接需要联网。

## 原页和适用年级

表中页码只属于所列的另册资料。科普读物、报告、公众读本和论文的年级由本项目按题目难度安排。教材保留原册年级。

| 组号 | 建议复习 | 资料与印刷页 | PDF 页或平台图号 | 练习任务 |
| --- | --- | --- | --- | --- |
| V149 | 二年级 | 人教/鄂教版科学二上（2017 课标）第 46 页 | PDF 49 | 标明驾驶室位置，比较修补前后的试水记录 |
| V161 | 四年级 | 人教/鄂教版科学三上（2017 课标）第 45 页 | PDF 48 | 沿气管、支气管和肺追踪空气进出方向 |
| V201 | 六年级 | Vigyan Prasar 儿童读物 [Pumps from the Dump](https://www.indiascienceandtechnology.gov.in/sites/all/themes/vigyan/pdf_file/books/english/Pumps-From-The-Dump.pdf#page=8) 第 4 页 | PDF 8 | 对照两个方向的通水记录，判断是否挡住回流 |
| V142 | 高一 | 英国 NHS [公众读本](https://phescreening.blog.gov.uk/wp-content/uploads/sites/152/2021/02/BSP01-plain-text-A4-PDF-Feb-2021.pdf#page=3) 2021 年 2 月版第 3 页 | PDF 3 | 辨认人数的包含关系，选对比较比例的分母 |
| V020 | 高三 | 人教中图版高二《数据与数据结构》第 112 页 | 平台图 119 | 分开估算运行时间与辅助空间 |
| V022 | 高三 | 同册第 131 页 | 平台图 138 | 拆分汉诺塔任务，找出两段之间漏掉的一步 |
| V027 | 高三 | 华东师大版高一《信息系统与社会》第 131 页 | 平台图 140 | 核对查看、下载权限和旧副本的范围 |
| V030 | 高三 | 美国国家科学院等 [研究报告摘要](https://nap.nationalacademies.org/resource/25303/R%26R.pdf#page=2) 第 2 页 | PDF 2 | 比较复算原始数据与独立验证 |
| V046 | 高三 | Ansari 等（2021）[第 4475 页](https://acp.copernicus.org/articles/21/4471/2021/acp-21-4471-2021.pdf#page=5)图 4 及正文 | PDF 5 | 区分各地排放日期与受影响地点的观测时间 |
| V047 | 高三 | 同篇论文[第 4480 页](https://acp.copernicus.org/articles/21/4471/2021/acp-21-4471-2021.pdf#page=10)正文 | PDF 10 | 固定一项减排条件，比较另一项的模拟效果 |

## 两个教师演示

**汉诺塔的中间一步**　打开 `tower.html`，选三个盘，点“跳到上层搬完”。先问学生最大的盘还在哪里，再按“下一步”。三盘示范需要 3＋1＋3＝7 步。改为四个盘，两次移动上层各需 7 步，中间还要移动底盘，共 15 步。键盘 1、2、3 选柱，Esc 取消或暂停。

**减排效果能直接相加吗？**　打开 `air.html`，固定电力部门的减排比例，再比较交通减排 60% 前后的结果。电力排放不变时，北京 PM₂.₅ 日均浓度从 343 降到 323。电力先减排 20% 时，从 327 降到 300。两次分别下降 20 和 27 微克/立方米。把两部门各自单独减排时的降幅相加得 36，联合情景下降 43，相差 7。四个浓度均为 **2014 年 10 月 24 日的模拟值**。原登记网页讨论 2020 年 2 月的污染过程，不能把这组数值写进当年的实测记录。

## 还缺哪些原件

本轮复核五科 21 处登记。[原件对照表](source-check.csv)列出其中配上另册练习的 10 处。其余 11 处包括小学科学相邻原页 6 处、化学网页 3 处、生物教材和潮位记录各 1 处。`teacher/originals.csv` 保留最初 227 处登记的全部原册字段，另册栏新增 10 组。**仍有 194 处待核，其中 54 处已直接列出另册练习**。数学、英语题库和正式版 R744 均未改动。

- V149、V161 的原链接指向科学课标页。V201 原六上第 95、96 页讲水的回流通道，无法由此判断单向门的开合。另查[六组相邻原页](adjacent.json)，覆盖四册共 22 个不同页面，逐项说明还缺哪种图示或比较条件。V182 和 V199 同属一个知识点，六年级复习可共用 [R749 的 V199](../R749/README.md) 教科版四上第 46 页，只计一组。
- V020、V022、V027 的沪科教版选修教材能核到出版社目录和[两册封面](electives.json)，未见相应正文。另册的高一、高二书页只登记在各自版本下。跨科复习从 V022 连到化学，从 V027 连到道德与法治，均沿用已有关系。
- V030、V142、V046、V047 的原链接是网页。[化学另三处核查](chemistry.json)还记录了 V031、V032 的教学模块和 V033 的能源资料。教师可用 2020 年报告第 17 页表 1 追问为什么平均能量除以平均功率与表列平均时长不同。这道口头追问不计入题库。
- V133 复核浙科版选择性必修 1《稳态与调节》。[第 73–74 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=81)介绍免疫系统和白细胞，[第 82–83 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=90)可读抗体的特异性与作用，[第 88 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=96)讲免疫异常。仍缺该拓展题要求的参照结果图。
- [V206 潮位记录](tide.json)按站号、版本、时间、单位和参考零点复核 [R753 的数据](../R753/tide.csv)。13 条逐时记录与原登记一致。站点身份和采样时间可核，仍无对应的印刷页。

## 复核与重建

从仓库根目录运行。`build.py` 默认只读核对。显式加 `--write` 可按固定顺序重新生成 ZIP 和两张公开 CSV。

```sh
python3 -B handoff/R755/routes.py --check
python3 -B handoff/R755/build.py
python3 -B -m unittest discover -s tests -p 'test_r755*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r755_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

离线包 SHA-256 为 `bb17bbc68295591d833eea98927f70244bb48318ccc33f8b1e328ac162657e67`。
