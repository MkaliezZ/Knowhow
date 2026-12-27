# R788 · 六科原文阅读与练习

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R788/Knowhow-R788-handoff.zip) · [题组索引](review.csv) · [原文定位](readings.csv) · [课标对应](standards.csv) · [版本核查](editions.json)

## 先从一幅卫星图开始

解压后打开 `index.html`，搜索 `V052`。图上的植被为什么是红色的？先看近红外波段用什么颜色显示，再比较两组反射率，找出更可能有植被的像元。切到 `V053`，换一幅图，看看这次应该用什么证据判断积水范围。

- 学生可按学科、年级和关键词选题，也可以打印当前组。切换题组会保留本次选择，刷新后清空。只需分发同一目录下的 `index.html`、`reader.js`、`reader.css`。
- 教师打开 `teacher.html`，输入同一组号，查看答案、解析和两题共同对应的课标。点击“联网查看正文”可查原文。若浏览器未跳到指定段落，请按“原文定位”给出的小节或关键词在页内查找。
- 作答与打印可离线使用。原网站、存档和课标原件需要联网。完整压缩包含教师答案，请分开发放。

## 本批范围

[按版本待核的清单](../R785/remaining.csv)中，六科共有 64 处标为网页资料。每处配一道基础题和一道迁移题，合计 **64 组 128 题**，涉及 58 个知识点。理科 44 组均已核对原文位置。98 道题沿用原题号，30 道为本次新增。

| 学科 | 题组 | 可试的任务 |
| --- | ---: | --- |
| 地理 | 26 | V036 观察积云的垂直发展，V052–V054 读遥感影像和仪器说明 |
| 生物 | 13 | V142 用匿名课堂数据区分初筛结果和后续确认结果 |
| 化学 | 4 | V030 检查研究材料中的数据、方法与结论 |
| 信息科技 | 1 | V016 按可复现的点击路径验收模拟器原型 |
| 历史 | 1 | V034 检查历史论文的论证 |
| 思想政治 | 19 | V075 根据题设权重计算物价变化，V103 比较预算和决算 |

在[课标表](standards.csv)中，一行表示一组题共同对应的一条要求。64 组共 69 行，按课标和条款去重有 52 条。新题分布在 15 处高中思想政治资料中，高一 4 题、高三 26 题，共涉及 12 条要求。V103 可对照[财政部原表](https://yss.mof.gov.cn/2024zyjs/202507/t20250716_3967955.htm)第五项。教育支出决算比预算多 11.35 亿元，100.7% 和 105.7% 分别以当年预算和上年决算为基数。

## 原文位置与页码

[原文记录](anchors.json)列出 64 处登记网址、核验网址、正文链接、文件摘要与题号。40 处使用网页自带的定位标记，24 处使用短语定位。统计局的两篇资料在电脑和移动版中各显示同一段文字。V043 和 V057 已有对应链接，复核后沿用。[变更记录](changes.json)列出另外 62 处调整前后的登记。V076 保留原表格附件和说明页两个入口。

- V033 的[美国能源信息署原文](https://www.eia.gov/todayinenergy/detail.php?id=34432)与[同期转载](https://goldstar-energy.com/april-2018/)对读，功率、能量和时长的说明去除空白后 613 个字符一致。[美国国会报告第 4 页](https://www.govinfo.gov/content/pkg/CRPT-116hrpt504/pdf/CRPT-116hrpt504-pt1.pdf#page=4)在脚注 2 引用该文，页码仅属于报告。
- V052 的[原文图例](https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/#hds-sidebar-nav-5)说明波段和显示通道的关系。两组反射率由题目给出。
- V036 核对[世界气象组织《国际云图》积云说明](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html#printableArea)及其存档。打印按钮调用浏览器打印正文。旧印本的文字与次序有差异，详见[旧版对照](../R775/cloud.json)。
- V135 对照[福建省林业局答复](https://lyj.fujian.gov.cn/gzcy/tzxx/cjwt_12380/202310/t20231016_6273847.htm)与[泉州市政府知识库](https://www.quanzhou.gov.cn/hdzsk/lyj/202311/t20231120_2967816.htm)。从分类分级保护到查询指引，去除空白的 361 个字符一致，末尾咨询方式有别。两个网页均未提供固定印刷页。
- V142 核对[美国国家癌症研究所读本](https://www.cancer.gov/about-cancer/screening/patient-screening-overview-pdq#_53)与[美国国家医学图书馆打印视图](https://www.ncbi.nlm.nih.gov/sites/books/NBK66011/?report=printable#CDR0000453888__53)。七节正文按[比对记录](editions.json)中的规则处理后相同。打印视图仍为网页，未见出版方固定页码。

另查 V205。将[图 2.28 所在书影](https://www.dljs.net/uploads/allimg/rjxx1/59.jpg)与 [R785 记录](../R785/tide.json)比对，文件摘要相同。[原电子课本图像的存档查询](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.pep.com.cn%2Fimages%2F200503%2Fpic_259106.jpg&maxItems=10)本次未返回快照。[电子课本的页标 59](../R786/tide.json)仍待与印刷页核对。

课标页只用于查要求，网页按章节选练。按版本、册次和知识点去重，原版配题仍有 **143 处待核，其中理科 87 处**。沪科教版[《算法初步》](https://www.sste.com/index.php/books1/2979.html)与[《移动应用设计》](https://www.sste.com/index.php/books1/2388.html)只能确认书目与目录，V020–V029 共 10 处仍需内页，人教版《宇宙与地球》仍缺图 2.28 和页脚同框的书影，详见[上一轮的原件核查](../R787/source-checks.json)。英语和数学未改动。

## 本地核验

在仓库根目录运行。默认只检查现有交付物，给 `build.py` 追加 `--write` 可重建 CSV 和压缩包。

```sh
python3 -B handoff/R788/build.py
python3 -B -m unittest discover -s tests -p 'test_r788*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r788_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

交互测试需要 Node.js 能加载 `jsdom`。可选的原件复验读取环境变量 `R788_EVIDENCE` 所指的本地目录。按 `anchors.json` 和 `editions.json` 的 `file` 字段放置所核版本的文件，高中思想政治课标放在 `main/politics.pdf`。原件不随题包分发。未提供原件时跳过三项文件复验，仍可核对登记、题号、课标和离线包。
