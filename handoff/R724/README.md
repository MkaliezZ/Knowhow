# R724 · 提前选练的课标依据与适龄课堂题

## 下载与使用

- [下载 R724 离线分册练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R724/Knowhow-R724-handoff.zip)。完整解压，将整个 `student` 目录发给学生，打开 `练习.html`。可按组号、册次和学科查找，选中一组即可打印。含 **6,345 道去重诊断题、68 道课堂简答题、195 段录音和 11 幅配图**。
- [分年级题包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R723/Knowhow-R723-grades-1-9.zip)与[一至九年级索引](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R723/Knowhow-R723-grade-routes.zip)沿用 R723。分年级包收录 **24,321 道去重题**，其中 448 道也在分册包。两包合用时按题库题号去重。
- [最新正式版 R715](https://github.com/MkaliezZ/Knowhow/releases/latest)另提供含离线录音的分年级题包。R724 是开发版。

## 怎样选练

| 组号 | 从教材出发 | 课堂使用 |
| --- | --- | --- |
| M0061 | 人教数学一下第 2 页 | 先在涂色图例中认出绿色平行四边形，再用钉板仿摆。把两组对边的方向说清楚即可。 |
| E0217 | 外研五四制六上第 58 页 | 从采访笔记写人物介绍。先辨明说话人、过去的活动和频率，再核对人称。课标参考七年级的表达性技能。 |
| M0045 → M0295 | 人教数学八下第 107 页 | 给定一个横坐标，检查折线上有几个对应点。迁移题换成地图上的两段小路，分别从两个方向读图。 |
| E7364 → E7388 | 沪教五四制六上 | 从确认信息的对话入手，按主语选择 do 或 does。此处只练一般疑问句。 |

搜索原组号可同时找到对应的适龄练习。只需基础和迁移两题时，输入右侧新组号。按 Q 号到 `teacher/答案.csv` 查解释，按组号查 `teacher/关联.csv` 的同科与跨科复习点及两条路径的理由。新增 12 组均附这两类关联。

## 核对范围

分册包共 7,688 个组号，保留 R723 的全部原组号和练习号。不同册次可能使用相同题目。提前选练表示教材选练年级早于知识点主年级，年级区间逐年计数。

| 学科 | 提前选练入口 | 全组题号同条登记 | 其中本次补齐 | 高中拓展入口 | 新编适龄题组 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 数学 | 283 | 277 | 11 | 6 | 4 |
| 英语 | 7,289 | 7,263 | 1,542 | 26 | 8 |
| 合计 | 7,572 | 7,540 | 1,553 | 32 | 12 |

- `teacher/选练核对.csv` 列出本次复核的 **1,585 个入口**。结合[数学原页记录](math.md)、[数学题号](math.json)及[英语题号](english.json)查核对理由和教学提示。同组题号可能多于两个，表内“同条登记”要求全部题号和知识点共用一个条目。
- `teacher/分册选练.csv` 分列教材年级、主年级和课标用途。按查阅编号在 `teacher/课标查阅.csv` 查概括、印刷页和原文链接，按练习号在 `teacher/逐题课标.csv` 查所有登记。词表、语法附录和跨级条目按教学提示使用，不能推定本册必考。
- `teacher/同页参照.csv` 列出 32 个高中拓展入口的复核结果。6 个数学入口与 [16 个英语入口](english-pages.json)有同页的适龄参照。其余 10 个英语入口保留样本或任务差异说明。全部 32 个入口都可另选[适龄课堂题](lessons.md)。[24 道新编题](lessons.json)独立计为课堂任务，课标仅作备课参考。
- 从已有教材位置补录 114 处明确页码，数学 43 处、英语 71 处。目录推算、无页脚章首和单独的文件页序保留原有说明。两组 read 读音题 E5810、E5811 现优先显示语音知识，逐题表仍可查不规则动词附录。
- [待核的 21 处版本出处](../R718/catalog.md)包括新版 PEP 六下 20 处及 Ratio Sharing 网页 1 处。[外研五四制六下第 56 页](../R720/six.md)仍需同版录音确认具体数量。E0087 为独立原创练习，未填写教材原页。

## 开发与核验

本次向英语 105 条、数学 6 条已有条目分别补登 1,792 和 19 处题号。英语还增加 45 处知识点对应。原始课标登记供分册包使用，[提前选练清单](../../content/practice/early-question-sections.json)按“题号与条目”标记新增登记。主年级导出仅排除这些组合，保留同一题号其他已有依据。E0217 两道题更新了题干与提示，保留旧题记录、选项、答案和题号。

在本次提交的仓库根目录执行以下命令。分册导出和校验复用 R723 的脚本与练习页模板。[文件校验值](state.json)随教学包提供。

```sh
python3.13 -B handoff/R724/verify.py
python3.13 -B -m unittest discover -s tests -p 'test_r724*.py'
python3.13 -B handoff/R724/build.py
cargo build --release --locked
target/release/jenny-knowledge check
python3.13 -B tests/check_r724_sessions.py target/release/jenny-knowledge
python3.13 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```
