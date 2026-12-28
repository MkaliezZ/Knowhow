# R804 技术与工程原页选练

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R804/Knowhow-R804-handoff.zip) · [五册教材登记](editions.csv) · [课标逐条索引](standards.csv) · [教材原页核查](books.md) · [修订版题证](../../content/standards/technology-engineering.md)

## 先试一组

解压后打开 `index.html`。默认的 B108 对应《机器人设计与制作》[印刷第 82 页](https://jks-ai.bdfz.net/pdf/cf362a15-46a3-47c4-8392-69f1059bc193#page=89)。第一题判断一条连线封闭后还能走哪条路线，第二题根据小车偏离路线的现象选择需要核对的记录。展开“查本组题对应的课标要求”，点 S048。课标内容要求（6）从[第 27 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945042e6c1af/1766130734_4427_86771.pdf#page=30)延续到[第 28 页](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945042e6c1af/1766130734_4427_86771.pdf#page=31)。点教材登记可回到 B108。

| 想查什么 | 操作与核对方法 |
| --- | --- |
| 从教材续页进入 | 按教材查，印刷页输入 93，选 B045。《技术与设计2》的活动从第 92 页开始，两个链接对应文件第 99、100 页。 |
| 确认小节题名 | 搜 B102。《机器人设计与制作》第 65 页图 3-13 属于从第 64 页开始的《控制器通信接口》。第 82 页图 4-10 属于《机器人控制策略实例》。这两处均已同步更正长、短章名。 |
| 区分教材年级与知识点年级 | 按课标查 S105，选 B066。高二《电子控制技术》第 55 页提供传感器背景，高三的灌溉任务使用自拟数据。S105 有 4 道相关题，B066 只选其中 2 道。 |
| 只查直接证据 | 勾选“只看有题项”。互查按钮上标出当前组内对应的题序。课标只用到其中一题时，另一题保留在教材组中。筛选框可查题号，CSV 可查完整编号。 |

**给学生分发**时只复制 `index.html`、`reader.css`、`reader.js` 和 `data.js` 到同一目录。完整压缩包另有两张对照表、`teacher.html` 和 `keys.js`，后两项含答案入口与答案数据。学生页可作答、看提示和打印，不保存记录或自动判分。更改筛选或切换条目会清空作答。教师页显示答案、解析和题号。打开外部原件需要联网，若阅读器不自动跳页，可输入链接旁的 PDF 文件页。

## 哪些已经核实

- **教材。** [五册人教版通用技术学生书](books.md)的 149 处登记涉及 85 个原地址、80 个不同起始页。116 处可选练，按题号去重为 69 组、138 道题，33 处只读。75 张平台书影与整册比对。另 10 个原地址共用的旧 PDF 返回 403，已核同册正文，旧文件印次未知。
- **课标。** [浉河区教学教研信息化中心发布页](https://shjyxxzx.tianyuyun.com/index.php?r=space/org/content/view&sid=83b0fc096649400b87cdf4a44ae65da4&id=4417440&cid=552112)所附[修订本](https://whty-ypt-public-source-1256736654-cdn.huijiaoyun.com/999999/uploads/ue/2025/12/19/6945042e6c1af/1766130734_4427_86771.pdf)共 105 个文件页。核对第五部分印刷第 11–63 页的 16 个模块、125 条编号内容要求和 16 项模块学业要求。[模块表](../../content/textbooks/engineering-standard.json)保留原编号。S001–S141 是本包索引，8 条内容要求和 4 项学业要求跨页。
- **题证。** 51 项直接引用已有题号，含 46 条内容要求和 5 项学业要求。另 90 项有[查阅主题](reading.json)和原件位置。例如按课标查“低功耗”，可找到 S081 的智能家居设计要求。主题为检索用概括，不计入题证。按不同题号计 173 题，覆盖 61 个知识点，其中 89 道基础题、84 道迁移题。教材组和课标题有重合，不能把两个题数相加。按页练习使用原题，不代替作品、实作和过程评价。
- **复习建议。** 离线包从这 61 个知识点向外查一层，保留 74 条同科关系及 69 条与信息科技、物理、科学、化学、地理相连的关系。可按提示了解先后联系，跨科条目只列年级、标题和理由。
- **本地服务。** 在学习页按教材和年级选练，或从知识点查看课标。接口字段见[使用说明](../../docs/usage.md)。年级以教材登记为准。第 92 页和第 93 页共用同一条登记。

## 信息科技和地理

[信息科技](it.md)的 78 处登记可回查 17 册的 73 个印刷页，41 处在课节起页，37 处在课节内页。50 处有题，28 处只读。[高三地理](geography.md)补充 3 份只读资料的 8 页定位，包括湄公河协定第 8 条和运动章程第 6 条。另附 [V054 遥感读图](sensors.md)，可从 NASA 图稿对读联合国印本第 48–50 页。上述资料在仓库单独提供。

[原版页码待核表](../R792/remaining.csv)仍有 111 处。除英语和数学外有 76 处，其中理科 55 处包括 44 处网页、10 处目录或索引和 1 处观测资料。[两册沪科教版选修教材](it.md#沪科教版选修教材的版本核对)已核到国图书号与册页总数，仍缺同版正文。以上核查不抵扣这些登记，也未改动[原先 21 处](../R754/priority.csv)英语和数学登记。

## 复验

在仓库根目录用 Python 3.11 或更新版本运行。首行默认比对已发布的 CSV 和 ZIP 内容，增加 `--write` 可重建这三项。学生和教师界面测试另需 Node.js 和 jsdom。若本机缺少依赖，可先运行 `npm install --prefix target/R804/js --no-save jsdom@26.1.0` 并设置 `export NODE_PATH="$PWD/target/R804/js/node_modules"`。

```sh
python3 -B handoff/R804/build.py
python3 -B handoff/R804/verify_books.py
python3 -B handoff/R804/verify_modules.py
python3 -B handoff/R804/verify_it.py
python3 -B handoff/R804/verify_geography.py
python3 -B -m unittest discover -s tests -p 'test_r804_*.py'
node tests/check_r804_reader.js
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
node tests/check_r804_app.js target/release/jenny-knowledge
```

原件复验需要 pypdfium2、Pillow 和 NumPy。按[教材](books.md)、[信息科技](it.md)和[地理](geography.md)的相对路径准备本地原件，把修订课标保存为 `target/R804/main/tech.pdf`。四个 `verify_*.py` 脚本均可加 `--sources target/R804` 进行原件复验。仓库只收录索引、核查记录、练习和工具。

- 修订课标 SHA-256　`d0f386dfcadf30f57a33367a8b0fb5f4610c9da4270f8ed4d13a7bbfb4c58fee`
- [交接包](Knowhow-R804-handoff.zip) SHA-256　`271c50f5d1ec34f2dc7858ad7c4d06a1f4bf46899796212a3e9744d418dd8e17`
