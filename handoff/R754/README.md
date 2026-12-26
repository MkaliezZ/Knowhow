# R754 · 小学科学、高中生物与信息技术

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R754/Knowhow-R754-handoff.zip) · [逐组核查表](review.csv) · [一至九年级数学和英语核查表](priority.csv) · [返回项目首页](../../README.md)

主练 9 组，每组一道基础题、一道迁移题。科学新增 4 题，信息技术新增 6 题，生物 8 道已有题补齐原页和课标。复习卷另选 22 道已有题，同科 7 组、跨科 4 组。两卷共 40 道不同的题。

## 如何选练

1. 解压后在浏览器打开 `index.html`。建议先按复习年级筛选。选高二可看到 4 组生物，按教材年级选高二还会出现 2 组供高三复习的信息技术题。
2. 展开题组查看题目、答案、教材出处和课标。点击“打开本组复习卷”可直接跳到关联题。V136 只提供主练。教师页打印会展开所选答案，打印结束后恢复原来的展开状态。
3. 给学生只发 `student` 文件夹。打开 `student/index.html` 做主练，从页面上方进入复习卷。复习题可按主练组号和同科、跨科筛选。两页都可直接打印。
4. 阅卷使用 `teacher/answers.csv` 和 `teacher/review-answers.csv`。原页与课标证据在 `teacher/sources.csv`，关联方向与题号在 `teacher/routes.csv`。做题和演示均可离线，核对外部原件需要联网。

## 原页和适用年级

下表的“印刷页”取自书页上的页码。“文件页或图号”从 PDF 第一页或平台第一张图开始计数。复习年级同时考虑知识点主年级和教材年级。

| 组号 | 复习年级 | 材料 | 印刷页 | 文件页或图号 | 课堂任务 |
| --- | --- | --- | ---: | --- | --- |
| V179 | 一年级 | 人教/鄂教版一年级上册 | 23 | PDF 26 | 翻看动物小书，分开说出看见的事物和还需证实的猜想 |
| V178 | 二年级 | 人教/鄂教版一年级上册 | 42 | PDF 45 | 看成品筒口，判断原纸筒是否保留了形状 |
| V136 | 高二 | NHGRI · Electrophoresis | 7 | PDF 7 | 区分图上同一尺寸区间与身份判断 |
| V137 | 高二 | NHGRI · Cloning | 4 | PDF 4 | 区分来源标记和谱系起点 |
| V138 | 高二 | NHGRI · Phenotype | 19 | PDF 19 | 区分术语定义和个体观察记录 |
| V139 | 高二 | NHGRI · Gamete | 9 | PDF 9 | 依据图例说明材料来源 |
| V021 | 高三 | 沪科教版高二《选择性必修1 数据与数据结构》 | 89 | 图 96 | 比较限重下不同装法的总价值 |
| V026 | 高三 | 同上 | 88 | 图 95 | 按指定顺序访问二叉树节点 |
| V028 | 高三 | 沪科教版高一《必修2 信息系统与社会》 | 37 | 图 44 | 对照扫码点单和固定点餐机，找出仍需到场的环节 |

**小学科学**　[原册核查记录](primary.json)覆盖 12 份原件、17 处登记。两处来自教育部审定 2017 的一年级上册。第 23 页画有鸡窝，不能仅凭鸡窝断定当时有鸡在里面。第 42 页保留三个纸筒的开口，纸浆再加工记录由题目另给。两组分别对照课标第 9–10 页科学思维（2）和第 84 页 11.3②。两处旧的另册练习仍可用。剩下 15 处各列待核理由。

**高中生物**　[原词典](https://www.genome.gov/sites/default/files/media/files/2022-05/NHGRI-Talking-Glossary.pdf)封底标 April 2022。四个同名词条的英文定义在合并排版空白后与登记网页逐字一致。页码只适用于词典，网页的附加说明和题中的课堂图例各自独立。V136–V138 对照课标第 75 页科学思维水平 1，V139 对照第 28 页 4.1.2。[逐词条比对结果](glossary.json) · [另三处生物对读材料](comparisons.json)

## 背包与二叉树

教师打开 `choices.html`。先按“最轻优先”装入物品，再看学生能否在 10 千克内找到比 24 元更高的总价值。甲和丁共 25 元。改为 8 千克后，单件得分最高的丁得 16 分，乙和戊合计 23 分。可展开全部 32 种组合，检查学生提出的反例是否超重。

演示遍历时可切换先序、中序和后序，逐步观察何时记录根节点。交换左右子树后，让学生先预测哪一段会整体前移，再播放核对。树形和交换任务由题目给出。

三组信息技术题对照课标第 33 页的 1.5、1.4 和第 34 页的 2.1。页码归实际采用的[另册教材](alternates.json)。[指定选修册](electives.json)《算法初步》《移动应用设计》仍缺可核对的内页，不能把选择性必修或必修的页码填入选修册。

## 河流读图

教师打开 `river.html`，比较 2003 年 7 月 15 日清晨和傍晚的溶解氧。先看纵轴单位，再辨认浓度和饱和度。两道讨论题可逐题展开，打印只显示已展开的解答。讨论题不计入题库。

[美国地质调查局年报图 36](https://pubs.usgs.gov/wdr/WDR-NJ-03-3/pdf/raritan_river_basin.pdf#page=17)位于分册文件第 17 页、印刷第 227 页。曲线来自 01398000 站，与 [R752](../R752/README.md) 的汇总记录可对读。图中近似值不能当作精确极值。[读图记录](river.json)说明了日期、刻度和误差范围。该页仅涉及一次调查，V056 的 94 站总览网页仍保留原登记。

## 数学与英语原件核查

[21 处核查表](priority.csv)逐项列出原登记、活动代号和未填页码的原因。V109 的 [Ratio Sharing](https://www.mathsisfun.com/numbers/ratio-share.html) 可按 The 3-Step Method 和 The Plaster Mix 定位。[原站引用工具](ratio.json)按网页著录，未核到同版印刷页。

V224–V243 需要对应版次的人教版 PEP 六年级下册学生用书正文。[样本和课件比对](pep.json)发现，样本第 4 页的同伴是来自日本的 Akiko，课件标同一页段的人物为来自法国的 Emma。课件标第 10–11 页的项目是榜样海报，未能确认 V224 的社团招募任务。不能用课件自标页段、旧版书或同名单元替代活动原页。数学和英语题库、题号与关联未改。

[原册核查清单](remaining.json)从 200 处减至 194 处，包含上述 21 处。其中 44 处已能选用另册题组。包内 `teacher/originals.csv` 保留初始 227 处的原登记，已配题的 33 处中，28 处有印刷页，5 处按同版无印刷页号的文件定位。另册栏独立保存。

## 在仓库根目录复核

```sh
python3 -B handoff/R754/routes.py --check
python3 -B handoff/R754/check_glossary.py
python3 -B handoff/R754/build.py
python3 -B -m unittest discover -s tests -p 'test_r754*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r754_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

`check_glossary.py --online` 可联网比对 PDF 全文摘要和四个网页的定义摘要。网页其他部分有变化时单独提示。`python3 -B handoff/R753/check_priority.py --online` 可检查国家平台目录、数学原文和英语样本的变化。资料更新后仍须核对具体页和活动。

`build.py` 默认核对包内文件及两份公开表。加 `--write` 可重新生成。交付 ZIP 的 SHA-256 为 `81bde700b2a103f637f4f13be7558ff1d48ad90e4d81e61579c9da3c38f60bac`。
