# R776 · 野外测量与资料核对

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R776/Knowhow-R776-handoff.zip) · [原件与课标](review.csv) · [待核清单](remaining.csv)

**11 组 22 题。** 高三地理新增 10 题，高一生物新增 2 题。另有 10 道原网页配题，沿用题库中的题号。每组含基础题与迁移题。英语、数学和原有知识点关联未改动。

## 先在剖面上量两次

解压后打开 `index.html`，进入“冰斗剖面实验”。冰斗是冰川侵蚀形成的山地凹地。试着回答一个问题，量冰斗后壁时，为什么同一个壁顶能得到两种高差？

| 选点 | 海拔 | 垂直高差 | 水平距离 |
| --- | --- | ---: | ---: |
| A 壁顶、B 壁脚 | 1,700 米与 1,400 米 | 300 米 | 200 米 |
| A 壁顶、C 底部样点 | 1,700 米与 1,360 米 | 340 米 | 500 米 |

再次点击 B 取消选择，保留 A，改选 C。两次读数都由同一高程基准算出，只有第一次的两个端点在后壁上。实验采用课堂模拟数据，与题目用的读数不同。点“返回 V059”可以单独完成测量题。

- **教师**　打开 `index.html`。按学科、资料类型或题组号筛选，点“核对所选”统计答对、答错和未答题数。打印时每组一页并展开解析。答案表见 `teacher/answers.csv`。
- **学生**　单独发送整个 `student` 文件夹。学生卷不带答案。练习和实验均可离线使用，查看外部资料需要联网。
- **对读**　重置后搜索 V038，分别看原公告题与报纸题。对照 V043 时，按每份资料的发布者和日期分别记录其表述。报纸转述一份公告，不能因此多算一次现场观测。

## 六组另册新题

[题号与章节](alternates.json)分别绑定到下列资料。同一材料没有可见的印刷页号时，按 PDF 文件页查找。各条课标页均按 2017 年版 2025 年修订本的印刷页列出。

| 题组 | 年级与要求 | 资料位置 | 核对任务 |
| --- | --- | --- | --- |
| V038 | 高三地理 2.11，第 19 页 | [《文匯報》菲律宾版 2025 年 5 月 6 日第 1 版](https://dw-media.tkww.hk/epaper/wwp-os/20250506/ph-p1-0506.pdf#page=1)右下方 | 分开标注原公告日期、转述来源和报纸刊登日 |
| V058 | 高三地理 9.4，第 27 页 | [Field Studies 印刷第 3 页图 3](https://cdn.fieldstudiescouncil.net/fsj/fs2016_weston.pdf#page=3) | 区分实测位置与插值结果，比较丘顶与洼地 |
| V059 | 高三地理 9.5，第 27 页 | [Glaciated Landscapes 文件第 3 页](https://www.eduqas.co.uk/media/ikad5hmy/glaciation-wjec-eduqas-nea.pdf#page=3) | 在同一基准上量后壁高度，按同一横断面复测宽度 |
| V060 | 高三地理 9.4，第 27 页 | [同一讲义文件第 5 页](https://www.eduqas.co.uk/media/ikad5hmy/glaciation-wjec-eduqas-nea.pdf#page=5) | 在地图上标出视点、方向与照片范围，区分观察与成因假设 |
| V061 | 高三地理 9.1，第 27 页 | [皇家地理学会河流讲义文件第 20 页](https://www.rgs.org/media/3qfgmhmn/riverprocessesandmanagementriversfieldwork.pdf#page=20) | 评阅虚构档案中的降雨记录和简报版本，仅做纸面练习 |
| V142 | 高一生物 3.3.6，第 18 页 | [美国国家癌症研究所患者版旧文件第 2 页](https://cancertherapycentres.com/wp-content/uploads/2018/09/Cancer-Screening-Overview-NCI.pdf#page=2) | 使用虚构匿名记录，区分初筛与独立核实，保留“未核实” |

## 原件核查记录

- [地理报道与公告](china.json)逐段记录报纸转述、原消息与发言主体。V038 可对读[中国外交部公告](https://www.mfa.gov.cn/wjdt_674879/sjxw_674887/202505/t20250504_11615424.shtml)，V043 对应[日本外务省新闻稿存档](https://web.archive.org/web/20251101104317id_/https://www.mofa.go.jp/press/release/pressite_000001_01228.html#maincontents)。
- [沙丘与河流材料](cases.json)保留两处来源差异。沙丘文章题名下署 E. Weston，页眉作 PHILLIPS (2016)。原沙丘网页链接的 OPAL 折页讲土壤质地，不能用它来证明原题的样带站位。[冰川地貌讲义](field.json)的两个发布站点提供了字节相同的文件。
- [生物读本核对](biology.json)保留 2017 年 4 月 25 日与 [2023 年 10 月 20 日](https://www.cancer.gov/about-cancer/screening/patient-screening-overview-pdq#_53)两个更新日期。旧文件末页列更新日。两段标题及所附正文去除空白后各有 255 和 238 个字符，与现网页分别一致。旧文件第 2 页只能定位旧版本。
- [化学 V031、V032](chem.json)复核 [LearnChemE 原讲解](https://learncheme.com/quiz-yourself/interactive-self-study-modules/recycle-mass-balances/recycle-mass-balances-screencasts/)和同模块例题。例 1 与例 4 的配图分别涉及蒸发结晶和咖啡豆处理，编号不能作原讲解的页码。
- [历史 V034](history.json)对照[罗格斯大学现版指南](https://history.rutgers.edu/academics/undergraduate/writing-historical-essays)、2005 年旧版网页和两份官方打印版存档。关于论点与证据、初稿、脚注的三段内容分别一致。打印版也是连续网页，示例脚注里的页码属于被引用的作品。

[五组已有题](web.json)和六组新题涉及 **10 个不同登记号**，其中 V038 兼有两套题。原网页和另册分开登记。本轮未取得这些原网页自身的固定页码。[全科待核清单](remaining.csv)与 [R775](../R775/remaining.csv) 相同，仍有 **146 处**，其中理科 **88 处**。

## 复核

在仓库根目录运行。构建脚本默认核对已有文件，加 `--write` 重建 ZIP 和两张 CSV。交互测试使用 Node.js 和 jsdom。若保留了本次来源文件，可安装 pypdf、pypdfium2，将 `R776_EVIDENCE` 指向包含 `main`、`field`、`china`、`chem` 子目录的原件目录。具体文件名见各测试。外部资料原件不随包分发。

```sh
python3 -B handoff/R776/build.py
python3 -B -m unittest discover -s tests -p 'test_r776*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r776_sessions.py target/release/jenny-knowledge
```
