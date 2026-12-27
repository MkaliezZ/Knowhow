# R771 · 理科原件核查与哲学原典对读

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R771/Knowhow-R771-handoff.zip) · [理科原件核查表](science.csv) · [原典与课标对照表](review.csv) · [全科原册待核清单](remaining.csv)

本轮核查理科 12 处原件，新增高三思想政治 **5 组 10 题**。其中两组在已登记英译原典下补齐有印刷页的练习，另三组按原网页选练。全科待核由 154 处降到 **152 处**，涉及 9 科、83 个版本与册次组合、144 个知识点。英语和数学未改动。

## 理科原件

[12 处核查表](science.csv)逐项列出登记链接、复核入口和仍需取得的书页。[核查记录](science.json)保存 9 份来源文件的定位和 SHA-256。下列 12 处均保留待核。

| 登记号 | 已确认 | 仍需核对 |
| --- | --- | --- |
| V020–V026 | 上海科技教育出版社[《算法初步》](https://www.sste.com/index.php/books1/2979.html)，ISBN 9787542878250 | 同版版权页、五单元目录和对应正文 |
| V027–V029 | 同社[《移动应用设计》](https://www.sste.com/books1/2388.html)，ISBN 9787542871411 | 同版版权页、四单元目录和对应正文 |
| V055 | [美国地质调查局书目](https://pubs.usgs.gov/pubs-services/publication/70256048)列 14 页，[Crossref 登记](https://api.crossref.org/works/10.1111/gcb.17408)列文章编号 e17408 | 原刊中对应论述和图表所在页 |
| V205 | [千叶县立东部图书馆高中教材清单](https://www.library.pref.chiba.lg.jp/booklist/chinese_booklist02.html#high_school)第 201 项登记人教社 2005 年《宇宙与地球》，登记号 2102111121，索书号 37222-88-1 | 同一印次的版权页及图 2.28 所在整页 |

慧教云综合卷库可单独筛选书名和出版社。具体进入旧版选修 1、2 后，目录分别是程序设计和多媒体；进入 2019 版后，所见为必修及选择性必修。目录差异见[核查记录](science.json)。馆藏清单没有标明《宇宙与地球》的 ISBN，现有[图 2.28 书影](https://www.dljs.net/uploads/allimg/rjxx1/59.jpg)下沿没有页码。

理科共 92 处原册待核。其余 80 处为 31 条课标、48 处网页和 1 处观测数据。按网页和数据选题可用 [R770 理科练习包](../R770/README.md)。

## 课堂使用

1. 教师打开 `index.html`，选择“印本选练”或“网页选练”。也可按组号、书名或人物搜索。点击“核对所选”统计筛选范围内的答题情况。打印教师卷会展开答案。
2. 学生只需收到 `student` 文件夹。打开其中的 `index.html`，先读选段导读，再做基础题和迁移题。可以按组打印，在纸上写出支持判断的理由。答案与解析另存于 `teacher/answers.csv`。
3. 全部练习和导读均可离线使用。教师点击“对读原件与版本说明”可查印本和网页各自的依据。外部原件需联网，包内不含原书或扫描件。

## 同一译本的不同印次

两组练习都对应[高中思想政治课标第 35 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945054a3b52b/1766131018_2429_51743.pdf#page=38)选修 3 第 4.3 条。页码只用于新登记的[书影练习](pages.json)，旧网页仍以原节或段落定位。

| 组号 | 题目使用的印本 | 如何复核 |
| --- | --- | --- |
| V104 | 费尔巴哈《未来哲学原理》，Hanfi 英译，Verso 2012 年版，[第 243 页](https://archive.org/download/ludwig-feuerbach-zawar-hanfi-the-fiery-brook-selected-writings/Ludwig%20Feuerbach%20Zawar%20Hanfi%20%20The%20Fiery%20Brook%20Selected%20Writings.pdf#page=250) | 对读[第 54 节](https://www.marxists.org/reference/archive/feuerbach/works/future/future2.htm#54)，注意同页第 55 节转向什么问题。版权页列英译初版为 1972 年，未核初印页码。 |
| V108 | 黑格尔《精神现象学》序言，Baillie 英译，1931 年修订第二版，实查 1949 年第三印，[第 68 页](https://archive.org/download/phenomenologyofm31hege/phenomenologyofm31hege.pdf#page=74) | 两份书影中同一段分别在 PDF 第 74 和[第 66 页](https://archive.org/download/thephenomenologyofmind/The%20phenomenology%20of%20mind_text.pdf#page=66)。[网页](https://www.marxists.org/reference/archive/hegel/works/ph/phprefac.htm#m002)据 1967 年重印本，[美国国会图书馆书目](https://lccn.loc.gov/67008659/marcxml)可核重印关系，未核该印次的页码。 |

[版本比对记录](editions.json)区分正文和导言中的重复引文。去除排版、空白和标点差异后，费尔巴哈第 54 节和黑格尔花果比喻所选文字与所核印本一致。黑格尔整段另有英美拼写差别，扫描识别有一处受批注干扰。

## 网页与牛津版对读

V066 对应第 3.1 条，V067、V087 对应第 3.2 条。[网页练习](web.json)使用 MIT 原文，书影另作对读。[10 个选段](greek.json)中有 7 段用词和次序一致，3 段有差异。MIT 没有逐篇指明使用哪一印次。

- V066、V067 可查 Ross 英译《形而上学》1928 年第二版。印本沿用校勘编号。打开[PDF 第 32 页](https://archive.org/download/worksofaristotle0008wdro_z2x3/worksofaristotle0008wdro_z2x3.pdf#page=32)，与[网页字母例子](https://classics.mit.edu/Aristotle/metaphysics.1.i.html#330)比较。两者如何分别展示次序与位置？
- V087 可查 Jowett 英译《理想国》1892 年版[第 207–208 页](https://archive.org/download/b24750189_0003/b24750189_0003.pdf#page=451)，对读[网页卷六](https://classics.mit.edu/Plato/republic.7.vi.html#985)。区分具体美物与美本身，再看问答如何转入可见和可知。

## 复验

在仓库根目录运行。为构建脚本加 `--write` 可重建三张公开表和离线包。

```sh
python3 -B handoff/R771/build.py
python3 -B -m unittest discover -s tests -p 'test_r771*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r771_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

服务检查覆盖各组的选练年级、章节、重启续答和评分。交互测试需 Node.js 与 jsdom。可选的原件重放从 `R771_EVIDENCE` 下的 `main`、`greek` 和 `it` 目录读取本地快照，PDF 文字层对照用 pypdfium2。复验原书时可直接按表中版次、文件页序和页眉查找。
