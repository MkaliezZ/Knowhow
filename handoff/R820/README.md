# R820 · 从一道题查到同册和跨册原页

[地理练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R796/Knowhow-R796-handoff.zip) · [10 道地理题](questions.csv) · [14 条关联](relations.csv) · [本地使用](../../docs/usage.md) · [返回首页](../../README.md)

## 直接看教材

| 任务 | 原页与读法 |
| --- | --- |
| 都江堰怎样把水引到农田 | [八上第 82 页](https://jks-ai.bdfz.net/pdf/4e916d49-8495-4606-9a97-672ba6489eb8#page=87)的导语提到都江堰，表 1 示例是郑国渠。看[八下第 50 页](https://jks-ai.bdfz.net/pdf/f02521c3-69db-4125-ab18-16e2232863ea#page=55)图 8.4，先找岷江，再顺着水流方向找分水处。 |
| 巴西工业中心能说明人口分布吗 | [七下第 98 页](https://jks-ai.bdfz.net/pdf/8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac#page=103)图 10.9 标出城市、地形和河流。[第 99 页](https://jks-ai.bdfz.net/pdf/8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac#page=104)讲人口总量与构成。[第 102 页](https://jks-ai.bdfz.net/pdf/8bc3c0a8-5f4b-4d80-8427-e5d35a8669ac#page=107)列举三座工业中心。G0827 让学生标出它们的位置。判断人口分布还需人口资料。 |
| 化石能源为什么难以补给 | 九年级化学[下册第 103 页](https://jks-ai.bdfz.net/pdf/1998204c-f017-4f49-9000-0ba0b93d2a4d#page=108)回顾开发利用与环境影响。[上册第 169 页](https://jks-ai.bdfz.net/pdf/8c419b19-b3a9-4dbf-a8b4-546b7d337528#page=176)讲来源和不可再生性。要比较形成与消耗的时间，另读物理[第 189 页](https://jks-ai.bdfz.net/pdf/ed5f6a59-0cc5-47e9-adc3-0033711700ea#page=196)和[第 190 页](https://jks-ai.bdfz.net/pdf/ed5f6a59-0cc5-47e9-adc3-0033711700ea#page=197)。 |
| 单位努力渔获量能否代表鱼群数量 | [联合国粮农组织统计指南第 19 页](https://www.fao.org/4/x2465e/x2465e00.pdf#page=27)给出指标，[第 20 页](https://www.fao.org/4/x2465e/x2465e00.pdf#page=28)说明要核对渔具、季节和区域。 |
| 怎样提高整条生产线的产能 | [运营管理第 117 页](https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/2312/2/Fundamentals-of-Operations-Management-1724770083.pdf#page=133)比较三个环节的产能。[第 118–119 页](https://openlibrary-repo.ecampusontario.ca/jspui/bitstream/123456789/2312/2/Fundamentals-of-Operations-Management-1724770083.pdf#page=134)用手提袋生产比较换设备和增员。 |

复核了都江堰和巴西两组任务相连的 14 条关系。以下两条改为辅助，其余 12 条保留。

- **季节性供需与都江堰**　读分水路线可以直接沿箭头追踪来水和渠道。比较丰水期与枯水期的引水效果时再引入供需差异。
- **巴西区域差异与迁都**　城市分布有助于理解迁都背景。比较修路后的通达变化，可以直接查各市镇与新道路的位置关系。

## 覆盖范围

本地学习页在原有教材登记旁显示链接。物理 230 处、化学 128 处、生物 380 处、地理 344 处、科学 7 处。合计 **1,089 处**。其中 1,068 处只读。21 处有原题组，18 处可以按页练习，3 处科学跨科资料保留题号，未开放按页练习。

[逐页索引](../../content/textbooks/reading-ranges.json)去重后有 1,943 个位置。41 份 PDF 中核到 1,936 个实印页码。另有两个位置按相邻页确认，地理选择性必修 2 第 55 页的号码被图片遮住，物理单摆的第 49 页未印号码。五年级信息科技教学指南的 5 张书影按实印页码和平台图号对照。

- [物理缺页](physics.json) · [跨册与补读](companions.json) · [物化配题](practice.json) · [科学](science.json) · [地理拓展读物](overseas.json)
- [原 21 项](../R754/priority.csv)单列。[英语六下 20 项](../R814/english.csv)仍缺能覆盖整项活动的同版原页。数学 [V109](https://www.mathsisfun.com/numbers/ratio-share.html) 按网页小节定位，没有已核实的印刷页。

## 复验

在仓库根目录运行。界面测试需 Node.js 和 jsdom。

```sh
python3 -B handoff/R820/ranges.py
python3 -B handoff/R820/review.py
node tests/check_r820_ui.js
cargo build --locked
python3 -B tests/check_r820_lessons.py target/debug/jenny-knowledge
```

如有原件，安装 pypdfium2 后运行 `python3 -B handoff/R820/ranges.py --sources 目录`。整册按 `教材编号.pdf` 存放。旧版九年级物理、渔业统计和运营管理分别用 `old2.pdf`、`fao.pdf`、`operations.pdf`。无对应整册的教学指南书影按 `教材编号-平台图号.jpg` 存放。脚本检查文件摘要和页面边缘的页码。数字被遮住或未印的两页单独核对前后页。
