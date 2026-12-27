# R787 · 科学与信息科技对读练习

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R787/Knowhow-R787-handoff.zip) · [题组索引](review.csv) · [教材页与课堂设例](readings.csv) · [课标对应](standards.csv) · [原件核查](source-checks.json)

## 从一个问题开始

解压后打开 `index.html`，搜索 `V158`。针孔前有上下两个光点。遮住下方的灯，屏上哪个亮点会消失？先做基础题，再用遮挡记录检验自己的解释。

教师用 `teacher.html` 核对两题、看解析和出处，或打印当前组。切换题组会保留本次作答，刷新即清空。分发学生版时只需同一目录下的 `index.html`、`reader.css` 和 `reader.js`。做题和打印可离线使用，打开原书链接需要联网。

共 **15 组 30 道新题**，每组含一道基础题、一道迁移题。表中两列页码对应同一份文件。另见[课标原件及条款](standards.csv)。

| 组号 | 用书与活动 | 印刷页 | PDF 页 |
| --- | --- | ---: | ---: |
| V016 | College Board 高中教师指南 · 模拟器验收 | 10 | 13 |
| V157 | 武汉版科学八下 · 杠杆平衡与轮轴 | 59 | 66 |
| V158 | 武汉版科学八下 · 光的传播与针孔像 | 23 | 30 |
| V159 | 大象社版科学四上 · 调查计划 | 56 | 61 |
| V160 | 苏教版科学四上 · 鸟类的共同特征 | 12 | 17 |
| V161 | 湘科版科学四上 · 认识呼吸器官 | 29 | 36 |
| V162 | 大象社版科学四上 · 季节与迁徙 | 57 | 62 |
| V163 | 沪科技版科学四上 · 红绿灯模型 | 36 | 41 |
| V164 | 湘科版科学四上 · 运动与能量 | 54 | 61 |
| V165 | 大象社版科学四上 · 减弱噪声 | 97 | 102 |
| V166 | 沪科技版科学四上 · 家庭用水调查 | 80 | 85 |
| V167 | 沪科技版科学四上 · 矿产保护与分类回收 | 77 | 82 |
| V168 | 沪科技版科学四上 · 矿产资源与制品 | 76 | 81 |
| V169 | 湘科版科学四上 · 陶泥变形 | 3 | 10 |
| V170 | 沪科技版科学四上 · 地表水与地下水 | 79 | 84 |

## 核对原件与课堂延伸

- V157 和 V158 的教材年级为八年级，知识点主年级分别是六年级和五年级。武汉版用书给出[杠杆平衡条件](https://jks-ai.bdfz.net/pdf/750548ab-df89-4eba-889d-c7900607a4df#page=66)与[直线光路](https://jks-ai.bdfz.net/pdf/750548ab-df89-4eba-889d-c7900607a4df#page=30)。课堂另设轮轴和光屏。可对读[沪科技版四上第 10 页的小孔成像盒](https://jks-ai.bdfz.net/pdf/4fe1b58b-39b7-31f8-ce8a-1bab871f3a1f#page=15)。V169 用四年级教材复习三年级知识。
- 沪科技版使用五四学制。V167 从[保护矿产资源](https://jks-ai.bdfz.net/pdf/4fe1b58b-39b7-31f8-ce8a-1bab871f3a1f#page=82)引出回收问题。分类要求见[科学课标第 85 页](https://img.bim99.cn/ssd/ssd4/103/2026-03-24/103_17743120399977.webp)。[教育部“做中学”指南](https://www.moe.gov.cn/srcsite/A29/202608/t20260803_1445982.html)附件的“探究资源的‘变废为宝’”要求四至六年级学生调查废弃物的种类、数量和来源。可用[福建省教育厅的同一附件](https://jyt.fujian.gov.cn/xxgk/zywj/202609/P020260902582609600030.docx)查首表第 7 行。[苏州市教育局指南](https://www.suzhou.gov.cn/szsrmzf/bmwj/202612/196cea42ee1f4f1a9000329f5eb59f6d.shtml)附件 2 列有四分类图示、废旧塑料瓶和废纸。题目给出的校园接收规则只适用于本练习。
- V016 使用 [2015 年教师指南](https://apcentral.collegeboard.org/media/pdf/ap-comp-sci-principles-cppg-uche.pdf#page=13)。要验收的版本和计分规则由课堂设定。[现行学生网页](https://runestone.academy/ns/books/published/mobilecsp/Unit1-Getting-Started/App-Inventor-Setup.html)继续按活动定位。

[原页清单](pages.json)保存书名、封面、页码、资料摘要、文件 SHA-256 和题号。原书未随练习包分发。科学 14 处课标补充与 1 处学生网页均另保留原登记。[按版本核查的清单](../R785/remaining.csv)仍为 143 处，其中理科 87 处。

[本次补查](source-checks.json)记录 18 项的 41 条来源记录。沪科教版《算法初步》和《移动应用设计》核到书目、ISBN 与封面，仍缺内页。人教版地理《宇宙与地球》仍缺图 2.28 连同页脚。化学课程网页和地理假彩色影像的同题刊文也未取得同版印刷页。

## 本地核验

在仓库根目录运行下列命令。运行时测试需要先构建命令行程序。

```sh
python3 -B handoff/R787/build.py
python3 -B -m unittest discover -s tests -p 'test_r787*.py'
cargo build --release --locked
python3 -B tests/check_r787_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

给构建命令加 `--write` 可重新生成三个 CSV 和 ZIP。浏览器交互测试使用 Node.js 与 jsdom。设置 `R787_EVIDENCE` 指向本地原件目录后可核验摘要，安装 pypdfium2 后还可重查正文。文件名见两份 JSON 的 `file` 字段，课标另用 `main/std{印刷页}.webp` 和 `main/itstd.pdf`。外部网页会变动，哈希对应核查时保存的文件。
