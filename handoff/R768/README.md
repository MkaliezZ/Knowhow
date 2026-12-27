# R768 · 科学同年级对读与运动反应

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R768/Knowhow-R768-handoff.zip) · [教材与课标对照表](review.csv) · [科学年级索引](grades.csv) · [理科原件表](sources.csv) · [全科原册待核清单](remaining.csv)

本轮新增 4 组 8 题。二年级体育 V007 配齐同册题组，原册待核从 164 处降至 163 处，涉及 10 科、88 个版本与册次组合、154 个知识点。英语和数学未改动。

## 课堂使用

- 解压后打开 `index.html` 查看四组新题、答案与出处。教师答案另存于 `teacher/answers.csv`。给学生单独发放 `student` 文件夹，打开其中的 `index.html` 作答。
- 打开 `grades.html`，按登记年级和教材来源学科筛选科学练习。例如选八年级、物理，可找到轮轴和小孔成像。用 [grades.csv](grades.csv) 查原页、课标和题号。练习可离线使用，查阅外部原件需联网。
- 科学索引共 31 组 62 题，其中 28 组沿用 [R760](../R760/README.md)，3 组与本轮主练重合。两处入口按题号去重后共 32 组 64 题。

## 四组新题

| 登记号 | 教材年级 / 知识点主年级 | 原页 | 课堂判断 |
| --- | --- | --- | --- |
| V007 | 2 / 2 | [沪教版五四学制体育与健康二年级第 34 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/thematic_course/b5a8e8f4-30e8-f2b1-fac5-8578755886c1.t/zh-CN/1755147126510/transcode/image/39.jpg) | 看见来球和指挥身体接球怎样分工？看牌游戏换规则后，动作为什么会变？ |
| V167 | 4 / 4 | [统编版五四学制道德与法治四下第 105 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/7c3e82d7-8c90-48ac-b0c0-17386be87d43.t/zh-CN/1772437098294/transcode/image/110.jpg) | 图标说明材料类别。回收点只收哪些物品，要再核对题目中的告示。 |
| V158 | 8 / 5 | [人教版物理八上第 90 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/e5618f17-c06e-4c4c-944e-0ee8ced25391.t/zh-CN/1787023118010/transcode/image/97.jpg) | 沿穿过小孔的两条直线找像点。红蓝两点、遮挡和移屏条件由题目给出。 |
| V157 | 8 / 6 | [人教版物理八下第 115 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/aec6de38-33d2-417a-bbdb-e39154a046a9.t/zh-CN/1772437563306/transcode/image/120.jpg) | 从门把手图辨认轮和轴。比较施力位置时，另设的门锁模型能否一次松、一次紧？ |

[体育同册练习](pages.json)取第五课第 34 页下半部关于大脑指挥动作的说明，只练器官名称与功能，不涉及生命孕育。原第二课第 10 页的生长发育入口保留。

[三组科学对读](alternates.json)按科学知识点主年级统计题量。V157 的八年级补充登记和六年级配题分别对应科学课标第 44、43 页，V158 分别对应第 38、36 页，V167 两者都在第 85 页。

## 登记与版本

V147–V177 每个登记号各选一组同知识点、与登记年级相同的国内学生用书练习。其中 28 组用科学教材，3 组借用物理或道德与法治教材。V161、V164、V166 选用按 2022 年课标编写的版本，其他入口仍可在 [R764 索引](../R764/grades.csv)查询。课标书影和教材页分别登记，31 处原课标补充均保留。

[原件核查表](audit.json)记录 13 份教材 PDF、12 张平台教材页和 19 张课标书影的 SHA-256。教材共定位 35 个印刷页，每页均标明文件页或图号及查找线索。多个题组引用相同文件时，文件只登记一次。按表中 `file` 字段在 `R768_EVIDENCE` 所指目录的 `main` 子目录放置副本，可单独运行 `python3 -B tests/test_r768_audit.py` 复核。

[原册清单](remaining.json)只从 [R767](../R767/remaining.json) 移出 V007，其余记录沿用原顺序、链接和理由。旧题保留原出处，新增页码只用于相应新题。[信息科技选修册](exclusions.json)排除了书名或书号不符的样张。[V205](tide.json)核到人教社旧站章节入口，仍未见图 2.28 与印刷页脚同框。

[理科原件表](sources.csv)保留 92 处原登记。另册参考按题号去重共 88 组，其中 31 组采用上面的科学年级索引。另有 5 条信息科技课程和 1 份潮位记录，沿用 [R767 原始资料定位](../R767/originals.csv)，与另册练习分栏。表末的复核文件可在此目录或包内 `teacher` 目录查阅。原件缓存不随包分发。

- [地理 V055](geography.json)核对美国地质调查局书目和期刊检索文本。摘要中的 8% 与正文的 7.8% 可以对读，尚缺可核查的原刊页图。
- [生物 V141、V142](biology.json)记录美国国家医学图书馆的发行变更和版本著录。发行公报的页码只用于查通知，不能移给词条或网络读物。

## 本地复核

在仓库根目录运行。默认比较离线包和四张公开表，需重建时运行 `python3 -B handoff/R768/build.py --write`。如有本地原件，可将 `R768_EVIDENCE` 指向对应缓存目录再运行单元测试。

```sh
python3 -B handoff/R768/build.py
python3 -B -m unittest discover -s tests -p 'test_r768*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r768_sessions.py target/release/jenny-knowledge
```
