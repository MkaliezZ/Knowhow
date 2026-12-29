# R814 · 教材与资料原页查证

[下载教师查证包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R814/Knowhow-R814.zip) · [九科知识提要](../R812/README.md) · [物理原页练习](../R799/README.md) · [原 21 项](../R754/priority.csv)

教师解压后打开 `index.html`。可离线搜编号、图号和知识点，按学科和定位状态筛选。展开例题能看到解法，适合备课。查原件时需要联网，若浏览器未跳页，可手动输入 PDF 页序。包内只含查证页，未收录原书或论文全文。

## 从一个问题开始

- **K001　单摆周期公式在哪一页？** 人教版物理选择性必修第一册[实印第 48 页](https://jks-ai.bdfz.net/pdf/346c3c04-1663-472c-849e-ff876dcf293f#page=53)图 2.4-4 下方有公式。[下一面](https://jks-ai.bdfz.net/pdf/346c3c04-1663-472c-849e-ff876dcf293f#page=54)介绍计时，按相邻正文记为书中页序 49。
- **K014、K041　同一张水质教学单能回答哪些问题？** [第 2 页](https://www.epa.gov/system/files/documents/2021-07/parameter-factsheet_do.pdf#page=2)图 2 比较季节分层，图 3 画出昼夜变化。生物课可追踪耗氧的证据，地理课可对照同一地点不同时刻的氧量。
- **V225　两根绳子哪根更长？** 先把 1 米换成 100 厘米，与 90 厘米比较。再选较长的蓝绳作主语，用 longer than 引出红绳。这条数学关联帮助解决例题，不能据此推定英语原书页码。

## 核了哪些原件

107 项都取自已有任务。相同任务的多个版本、相同原页的不同练习合并展示。任务状态按可用证据标记，每个链接仍单列定位方式。39 项至少有一处实印编号，30 项按相邻正文确定书中页序，17 项按文件页定位。另 21 项见下表。

| 范围 | 登记和原页 | 配套练习 |
|---|---|---|
| [物理 36 项](physics.csv) | 6 册书的 44 处订正涉及 32 个书页。5 个有实印页码，27 个按相邻页确定。单摆公式另列前一页 | 33 组 66 题，另 11 处只读 |
| [地理 31 项、生物 17 项、科学 2 项](entries.csv) | [38 份文件](documents.json)的 [76 页](pages.csv)中，48 页可见页码或版号，28 页按文件页定位 | 87 处配题登记合为 60 组，去重后 119 题，另 39 处只读 |

物理的 39 处登记改写了页序说明，6 处订正章名，两者重合 1 处。动量守恒定律归入第一章。H1244 区分书上举的缓冲实例和基础题里的接球情境。[R799 练习包](../R799/Knowhow-R799-handoff.zip)已同步。其他三科校正 16 处定位说明，例如 d16 的摘要在文件第 2 页，引言从文件第 4 页即实印第 2 页开始。d31 的 02 是报纸版号，不能移给报道引用的公报。

## 仍缺的原版页码

| 条目 | 已核结果 | 可以使用的定位 |
|---|---|---|
| [英语 V224–V243](english.md) | 20 个完整活动仍待核。六年级下册样本第 2–7 页中，V226、V227、V235、V238 可示范部分步骤 | [对读页、题号和证据限度](english.csv)分列。20 张原创卡对应 21 组、42 道不同题 |
| [数学 V109](../R754/ratio.json) | [Ratio Sharing](https://www.mathsisfun.com/numbers/ratio-share.html) 按网页发布，无固定页码 | 按 The 3-Step Method 和 Example: The Plaster Mix 两个小标题定位 |

数学[首次登记](https://github.com/MkaliezZ/Knowhow/blob/9cb433967a0d0ed7206f23bf5ce60af65faae02e/content/subjects/math.json#L350-L359)只有一条原网页引用。[后加的两个入口](https://github.com/MkaliezZ/Knowhow/blob/0a13fc92c67fc5ed9030ff681a7ddef6ccfc8a7b/content/subjects/math.json#L823-L855)仍指向同一网址，共用 q3、q4。原站页面和引用工具的四个文件摘要与原记录相符。上述 21 项本次回填 **0 项**。R814 当时未改英语、数学主库。

## 关联如何核对

[R822](../R822/README.md) 已移除 6 条存疑关联。当前 [核对脚本](review.py) 检查 681 条关联，同科 424 条、跨科 257 条。其中原 21 项涉及 222 条，同科 146 条、跨科 76 条。教师包未收录被移除的关系。

R814 当时从主库提取这 107 项连出的和指向它们的 687 条关联，检查方向、重复或反向冲突、年级先后、理由和两端基础题与迁移题。425 条同科、262 条跨科。其中原 21 项涉及 147 条同科和 81 条跨科，均为辅助关联。

最初从中选了 **95 条**对照具体题干和解法。箭头从提供知识或方法的任务指向应用任务。题干已给出相应结果，或可直接用其他方法作答时，该关联按本题的辅助理解处理。

[R821 复核](../R821/README.md)已逐题核查原 21 项的全部 228 条关联。保留原来的 21 道示例，精选 20 道延伸题，展开前可见目标题的年级和学科。搜 **V237**，查看如何用同一种方法辨别事件与公告的时间。V227 没有指向其他任务的关联，仅保留原例题。间接或存疑的关系未选入教师包。

- [理科关联表](relations.csv)保留 74 条示例。R820 复核后，主库中 72 条为必要先修，2 条为辅助关联。巴西城市分布有助于理解迁都背景，判断道路通达变化时可直接查交通资料。另一条是指向标与往返方位的联系。题中已给出真方位 25°，在同一基准下回看只需加 180°，得到 205°。全表 49 条使用本批登记的题，25 条用应用任务的其他题。按具体解法判断，42 条在所选题中必需，32 条可辅助理解。
- [英语与数学例题](examples.csv)每项选一条辅助关联，9 条同科、12 条跨科。课本片段和解题建议分开标示。同一关联若在两端任务都展示，统计时只计一次。

## 复验

在仓库根目录使用 Python 3.11 或更高版本。第一条命令核对题库、原页登记、关联和压缩包内容。界面测试需要 Node.js 和 jsdom。

```sh
python3 -B handoff/R814/guide.py
node tests/check_r814_reader.js
cargo build --locked
target/debug/jenny-knowledge check
node tests/check_r813_ui.js --field target/debug/jenny-knowledge
python3 -B tests/check_r814_sessions.py target/debug/jenny-knowledge
```

原件另存时，可分别核对文件 SHA-256。按 [文件编号](documents.json)命名为 `d01.pdf` 等，运行 `field.py --originals 目录`。物理按 [教材编号](../R799/books.csv)命名为 `编号.pdf`，运行 `physics.py --originals 目录`。英语按 [B2–B7](../R749/priority.json) 命名为 `B2.webp` 等，运行 `english.py --originals 目录`。数学按 [sources](../R754/ratio.json) 顺序保留原始字节，命名为 `ratio0.html` 至 `ratio3.html`，运行 `guide.py --ratio-originals 目录`。文件摘要校验版本，页脚与图文对应由人工判读。

更新登记后用 `python3 -B handoff/R814/field.py --write` 重建应用索引。更新查证包用 `python3 -B handoff/R814/guide.py --write`。

教师包 SHA-256 为 `d44b4aa1eb9c0f7646fdf1e92da0ee969b46b6ac37569ef1581ae6a3d0199c87`。
