# R753 · 小学科学与高中地理

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R753/Knowhow-R753-handoff.zip) · [逐组核查表](review.csv) · [返回项目首页](../../README.md)

六年级科学 1 组、高三地理 5 组，每组各有一道基础题和一道迁移题。主练共 12 道新题。复习卷另选 22 道已有题，同科 6 组、跨科 5 组。

## 如何选练

1. 解压后用浏览器打开 `index.html`，按年级或组号筛选。六年级从 V205 开始，先读出实测线的三个低谷，再比较相邻两段时间。高三可从 V059 开始，先选测量工具，再确定鼓丘的测线和端点。
2. 点“打开本组复习卷”。例如 V058 先练沿样带记录植被，跨科再读生物样方图。四格面积相等，三个开阔格和一个林下格分别按 3/4 和 1/4 加权。
3. 给学生只发 `student` 文件夹。主练用 `index.html`，复习用 `review.html`，都能离线筛选和打印。教师用 `teacher/answers.csv` 和 `teacher/review-answers.csv` 批阅。`teacher/routes.csv` 列出复习题与主练的关联、年级、教材和课标。

## 页码与课堂证据

| 组号 | 资料与读图任务 | 印刷页 | PDF 页 | 课标条目与印刷页 |
| --- | --- | ---: | ---: | --- |
| V205 | [《風雲可測》第 4 章](https://www.hko.gov.hk/en/publica/gen_pub/files/WeatheringTheStorm-4.pdf#page=12)图 4.10，分清实测与理论潮位 | 255 | 12 | 科学第三学段，探究实践（2），第 12 页 |
| V037 | [《天文星象》学习笔记](https://www.phy.cuhk.edu.hk/astroworld/note.pdf#page=18)，沿天璇指向天枢的方向寻找北极星 | 18 | 18 | 地理选修 1，1.1，第 18 页 |
| V050 | [NIST 技术报告 2189](https://www.gps.gov/sites/default/files/2025-07/NIST.TN_.2189.pdf#page=56)表 8，核对卫星导航系统与信号 | 48 | 56 | 地理选修 8，8.9，第 26 页 |
| V058 | [AQA 野外实习指南](https://www.aqa.org.uk/files/resources.geography.AQA-7037-TG-F_PDF/321e34cfdabf67ffc6fb3ff6fb1accb2e3f7d8a5.pdf#page=33)，对齐沙丘样带上的坡形与植被记录 | 33 | 33 | 地理选修 9，9.4，第 27 页 |
| V059 | [AQA 野外实习指南](https://www.aqa.org.uk/files/resources.geography.AQA-7037-TG-F_PDF/321e34cfdabf67ffc6fb3ff6fb1accb2e3f7d8a5.pdf#page=30)，辨认鼓丘的长轴和最宽处 | 30 | 30 | 地理选修 9，9.5，第 27 页 |
| V060 | [艾奥瓦州地质调查局地貌指南](https://igs.iihr.uiowa.edu/igs/publications/uploads/2015-12-17_15-12-01_es-3.pdf#page=15)图 5，用 1868 年草图复原视点和朝向 | 9 | 15 | 地理选修 9，9.4，第 27 页 |

V205 取跨页右侧的图。2001 年 7 月 5 日 4 时、18 时与 6 日 5 时附近各有一次明显低谷，按图估读相隔约 14 小时和 11 小时。图注没有指定单一站名。V050 中两种信号的中心频率相同，判断接收机能否使用还需核对设备支持的系统与信号。

[各组资料与课标](alternates.json)及包内 `teacher/sources.csv` 分列页码、文件序号、链接和 SHA-256。[野外资料](field.json)和[潮位图出处](tide-sources.json)保留核对记录。高中地理使用 2017 年版 2025 年修订课标。[新增的两条跨科关联](links.json)从物理量具选择通向地理地貌测量，从科学潮位记录通向地理风暴潮。

## 潮位互动图

教师在首页点“V206 潮位互动图”，或直接打开 `tide.html`。这份活动另用香港鲗鱼涌站的 2023 年逐小时记录。水位单位为毫米，基准为站点零点。不能直接将这组数据与 V205 的 2001 年曲线相减。

1. 选择“原表 · 前 13 条”。点折线或拖动滑块，读出 UTC 和香港时间。6 月 1 日 11 时 UTC 前后三次读数依次为 1600、1680、1640 毫米，只有中间一项同时高于前后两项。
2. 换成“扩展记录 · 73 条”，勾选“圈出局部高点”。5 个高点之间依次相隔 11、15、10、15 小时。最后一条读数虽最高，缺少下一小时的读数，不能按同一规则判定。整点高点仅用于比较这段记录，不能据此预报高潮时间。
3. 展开“逐小时记录表”可保存[原始 CSV](tide.csv)。前 13 条包含在完整记录内。教师可展开参考答案或打印。该页含答案，请单独保管。

数据取自 [JASL/UHSLC 研究质量逐小时资料](https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_rqds/index.html)，站号 329，记录 3292，版本 B，从 2023 年 6 月 1 日 00:00 至 6 月 4 日 00:00 UTC（含两端）。Caldwell, P. C., M. A. Merrifield & P. R. Thompson (2015), *Joint Archive for Sea Level*, Version 5.5, NOAA NCEI, [DOI 10.7289/V5V40S7W](https://doi.org/10.7289/V5V40S7W)。[引用说明](https://uhslc.soest.hawaii.edu/datainfo/)及数据集许可适用于原始记录，资料可能有误，仅供教学。

## 指定来源待核事项

包内 `teacher/originals.csv` 保留原登记 227 处，已核 27 处，[其余 200 处](../R751/remaining.json)中有 43 处配有另册练习。本次 6 组页码均属于另册。人教版《宇宙与地球》网页图 59 可见图 2.28，未见印刷页脚。V206 的逐小时数据无印刷页。[V055 论文](paper.json)尚未见到排印原页。

[V036 积云观测](cloud.json)可按世界气象组织 2017 年版《国际云图集》第 2.3.9.8 节复核。[中译文](https://cloudatlas.wmo.int/zh-hans/explanatory-remarks-and-special-clouds-cumulus.html)与[英文原节](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html)均支持比较陆地和海面、区分云顶展平与稳定层推断。沿岸海陆风另见英文日变化第 3 项。[新版前言](https://cloudatlas.wmo.int/zh-hans/foreword-to-the-2017-edition.html)说明出版形式改为网站。不要套用 1975 年卷一的页码。

[V039–V042 海洋调查与灾情通报](marine.json)按事件、数据和原文分开核对。V039 的[另一篇报道](https://enfijournals.enfi.com.cn/zgksgc/article/pdf/20210123#page=2)第 83 页也记载试采总量和日均量，未列持续天数。V040 的断面站位、下潜次数、岩石块数和沉积物站位各有不同的计数单位。V041 和 V042 可对读[阜新市应急管理局转载](https://yjgl.fuxin.gov.cn/content/2026/1037722.html)的第二、三节，转载网页未标印刷页。

[V046–V049 环境资料](environment.json)登记了原文和转载的对应段落。重污染过程要按时间区分实况与预报，水质数据按季度和全年区分，空气质量数据按全国与区域分组。《内蒙古日报》2026 年 1 月 29 日第 4 版报道了同场发布会，未列 V049 需要的两组对比数据。

[V053 图莱里湖观测](tulare.json)可用 [NASA 原文](https://science.nasa.gov/earth/earth-observatory/tulare-lake-grows-151284/)的第一组图练习对照。先在两图找到同一块农田，再核对日期和图注。美国地质调查局的同区域记录显示，[2023 年 2 月 1 日](https://landsatlook.usgs.gov/stac-server/collections/landsat-c2l2-sr/items/LC09_L2SP_042035_20230201_20230311_02_T1_SR)为 Landsat 9，[4 月 30 日](https://landsatlook.usgs.gov/stac-server/collections/landsat-c2l2-sr/items/LC08_L2SP_042035_20230430_20230509_02_T1_SR)为 Landsat 8，轨道号和行号均为 042/035。原文没有列出制图产品号。第二组时序图来自 Aqua 卫星的 MODIS，不能与首组混用。

[V061 野外实习准备清单](field-checklist.json)见[英国皇家地理学会工具包](https://www.rgs.org/schools/fieldwork-in-schools/fieldwork-planning/fieldwork-planning-toolkit/preparation-checklist#richTextde3)第三个小标题，按活动前一周的第 6、8–11 项复核两题背景。[春季会刊](https://www.rgs.org/media/0hjh2eyg/rgs-ibg-spring-bulletin-2023.pdf#page=4)印刷第 5 页介绍了网站栏目，未刊载清单正文。

[数学与英语 21 处](../R749/priority.json)本次[复核](priority.json)仍保留。V109 为无固定分页的网页。V224–V243 需要对应版次的人教版 PEP 六年级下册学生活动正文，封面、目录和旧版材料不能确定这些活动的页码。两科题库未改。

在仓库根目录运行 `python3 -B handoff/R753/check_priority.py --online` 可重查上述 21 处涉及的 9 份资料。脚本只读比对国家平台目录及 4 个分片、数学原文、英语样本入口与两张书影。退出码 0 表示摘要一致，1 表示资料有变化，2 表示未取全、目录结构变化或解析失败。出现变化仍须核对版次与正文。省略 `--online` 可离线查看链接和摘要。

## 在仓库根目录复核

```sh
python3 -B handoff/R753/routes.py --check
python3 -B handoff/R753/build.py
python3 -B -m unittest discover -s tests -p 'test_r753*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r753_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

`build.py` 默认核对包内文件和公开核查表。加 `--write` 可以重新生成。交付 ZIP 的 SHA-256 为 `c30212a93a8e06487733d657c0f77dd77804c8b376212baa6b8ef92e06ffd626`。
