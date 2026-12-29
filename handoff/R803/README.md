# R803 四科课标原页选练

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R803/Knowhow-R803-handoff.zip) · [逐条查页](rules.csv) · [105 项来源记录与校验值](originals.csv) · [课标页码对照](../../content/textbooks/standard-pages.json) · [返回首页](../../README.md)

## 从续页找条款

解压后双击 `index.html`，在课标中选择“普通高中化学”，输入印刷页 `16`，搜索 `2.7`。条款列表可选总条目和第三项。总条目链接[印刷第 15 页](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=18)和[第 16 页](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf#page=19)。标题及前两项在前一页，第三项在后一页的“教学提示”之前。三个分项各自只链接所在页。

再试试[信息科技](it.md)。清空筛选，输入 `ykt8-p145`，选择七年级，查看第 2、4 题的原登记。七年级是知识点的编排年级，题目使用八年级指南第 145 页，课标要求在第四学段印刷第 35 页。筛选知识点年级不会改变教材和课标的年级。

- 学生页可选择、填写、查看提示或打印当前题组。切换条款或知识点时清空当前作答。练习不联网、不记录分数，打开原件需要联网。
- 教师页 `teacher.html` 同时显示答案、解析与题号。**整包含答案**。给学生只发同目录下的 `index.html`、`reader.css`、`reader.js`、`data.js`。
- `rules.csv` 列出原登记名称、已核印刷页和 PDF 页序。包内 `teacher/questions.csv` 列出每条要求在各知识点上直接引用的基础题与迁移题。题号可粘贴到选练包搜索框中，选中后展示该知识点在这条要求下的整组题。题号与册名组合搜索时必须匹配同一条配题登记。
- 本地学习页可从知识点展开“查看课标原页”。[接口说明](../../docs/usage.md)列出 `standard_pages` 字段。原登记名称保留当时的页码，实查以校核后的 `pages` 为准。

## 六份 2025 年修订课标

| 教育部制定的课标 | 登记条目 | 不同印刷页 | 跨页条目 | 整册 PDF 页数 |
| --- | ---: | ---: | ---: | ---: |
| [义务教育物理](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ca7abb7/1766131402_5026_48431.pdf) | 115 | 27 | 9 | 67 |
| [普通高中物理](https://cdn.zizzs.com/zixunzhan/%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E7%89%A9%E7%90%86%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%E6%97%A5%E5%B8%B8%E4%BF%AE%E8%AE%A2%E7%89%88%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%891762761470592.pdf) | 171 | 34 | 9 | 74 |
| [义务教育化学](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506aa3f5dc/1766131370_2595_20436.pdf) | 87 | 24 | 10 | 83 |
| [普通高中化学](https://www.hxzxs.cn/uploads/soft/%EF%BC%882017%E5%B9%B4%E7%89%882025%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E5%8C%96%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86.pdf) | 219 | 57 | 18 | 108 |
| [义务教育信息科技](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/69450661cb7f4/1766131297_8334_24048.pdf) | 174 | 28 | 6 | 70 |
| [义务教育科学](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/694506ead1b32/1766131434_8588_36483.pdf) | 516 | 68 | 12 | 189 |
| 合计 | 1,282 | 238 | 64 | 591 |

印刷页按册计数。六份文件的页脚和 PDF 页序均相差 3 页。浏览器若停在封面，请在阅读器输入文件页序。不要把这一换算用于教材或其他 PDF。

物理、化学、义教信息科技共 766 条，原表中的 115 条初中物理记录已有 PDF 首页链接，其余 651 条从本版索引可直达原页。义教信息科技使用[浉河区教学教研信息化中心公布的扫描件](https://shjyxxzx.tianyuyun.com/index.php?r=space/org/content/view&sid=83b0fc096649400b87cdf4a44ae65da4&id=4417455&cid=552112)，与凤溪中学旧文件的摘要不同，逐页核过本次使用的版本。高中物理直链副本与[木里藏族自治县中学汇编附件 8](https://www.scmlzx.cn/news/202511/497838942620618752.html)逐字节相同。科学 516 条原有书影，已将 67 个起始页及第 25 页续页逐一对照整册，见[科学书影核对](science.md)。

## 题目与原始出处

六份对照表直接引用 **4,956 个知识点、13,269 道不同的已有题目**，包括 6,605 道基础题和 6,664 道迁移题。其中 161 道带图。1,282 条要求按知识点拆成 6,947 组，6,821 组同时含两类题，48 组只引基础题，78 组只引迁移题。一题可被多条要求引用。

10,823 道题还有 7,117 处教材或资料登记。只有登记中的配题号与当前题相符，才显示该入口。每处登记独立保留年级、版本、册次和来源位置。课标、书影、正文、目录、网页和数据分别引用，不把这些登记数计作新增教材页。

R817 重建时同步了[高中化学第 54 页的课标对应](../R813/standards.csv)。选修系列 1《实验化学》学业要求 1 现在直引 15 题，含材料性能验收的迁移题。该题此前已收录，去重后的题目数不变。离线包也同步了汽车速率题的题干和解析，以及物理 30 处、科学 3 处教材定位说明。

R818 更新了 5 道化学题的题干、提示和解析，涉及原电池的电流方向、位置异构、溶解度表和孤电子对。科学温度计迁移题的教师解析改用量程和分度值说明选择依据。题号、答案和课标索引均未变。

| 原登记 | 本次核到哪里 | 未能确认的内容 |
| --- | --- | --- |
| [V016 · Mobile CSP](mobile.md) | 2025 年网页存档与学生源稿中对应的 75 行，另对照两个版本的模拟器与排障段 | 网页构建提交和纸页 |
| [V020–V029 · 沪科教版选修](books.md) | 两册目标书号与两份误标试读的内页书号 | 学生用书具体正文页 |
| [V036 · 国际云图](cloud.md) | WMO 2017 年版第 2.3.9.8 节、前后节及发布资料 | 同版印刷页 |
| [V206 · 鲗鱼涌潮位](tide.md) | 13 个整点、年档行号、整站 CSV 和 NetCDF，另查 NOAA 存档版本 | 数据档按行及时刻定位，无固定纸页 |

[原先 21 处](../R754/priority.csv)均属英语和数学，本次未改。[全库待核表](../R792/remaining.csv)保留 111 处，其中另外 76 处包含 55 处理科登记。可配合 [R802 原件与另册对读](../R802/README.md)查阅。

## 复核方式

在仓库根目录运行。前两行只用 Python 3.10 及以上版本的标准库。第一条命令加 `--write` 可重建 CSV 和离线包。界面检查使用 Node.js、jsdom 和 Python 的 zipfile。若本地没有 jsdom，可运行 `npm install --prefix target/R803/js --no-save jsdom@26.1.0` 并设置 `export NODE_PATH="$PWD/target/R803/js/node_modules"`。

```sh
python3 -B handoff/R803/build.py
python3 -B handoff/R803/verify_science.py
python3 -B -m unittest discover -s tests -p 'test_r803_*.py'
node tests/check_r803_reader.js
cargo build --release --locked
node tests/check_r803_app.js target/release/jenny-knowledge
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

105 项来源记录对应 104 个不同的 SHA-256 值。NOAA 与夏威夷大学海平面中心提供的同站元数据文件逐字节一致。

原件复验时，按[原件清单](originals.csv)的相对路径保存文件到 `target/R803`。按上表六个链接取文件，物理、化学各自放在 `physics`、`chemistry` 子目录，初中名为 `junior.pdf`，高中名为 `senior.pdf`。其余两份放在 `information-technology/junior.pdf` 与 `science/junior.pdf`。将 [68 张科学书影](science.json)按印刷页命名为 `science/7.webp` 等，另按 [V016](mobile.json)、[V036](cloud.json)、[V206](tide.json) 所列文件名保存原件。原件重放使用 pypdfium2、Pillow、NumPy 及 h5py。后者用于全量核对 NetCDF。

```sh
python3 -B handoff/R803/build.py --sources target/R803
python3 -B handoff/R803/verify_science.py --sources target/R803
R803_EVIDENCE=target/R803 python3 -B -m unittest discover -s tests -p 'test_r803_*.py'
```

Windows PowerShell 可将 `python3` 换成 `python`，可执行文件用 `target/release/jenny-knowledge.exe`。测界面前设置 `$env:PYTHON="python"`、`$env:PYTHONUTF8="1"`。若按上述位置安装 jsdom，设置 `$env:NODE_PATH=(Resolve-Path target/R803/js/node_modules).Path`。重放全部原件时，先设置 `$env:R803_EVIDENCE="target/R803"`，再运行单元测试。

离线包 SHA-256 为 `6651cfaafa4916ba1bad289d6ce267adfad4a0a84de203fafedc315baeeb6a5e`。
