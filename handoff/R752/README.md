# R752 · 高中地理与信息技术资料核查

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R752/Knowhow-R752-handoff.zip) · [逐组核查表](review.csv) · [返回项目首页](../../README.md)

地理主练新增 4 道高三选修题，每组各含基础题和迁移题。复习卷从原题库另选地理 4 题、生物 2 题。信息技术部分供教师查阅活动位置，未增加试题。

## 如何选练

1. 解压后用浏览器打开 `index.html`。输入 `V051`，请学生分别画出降水、根区水分与流量恢复的时间线，再判断三条线能否相互替代。
2. 输入 `V056`。请学生在两组记录中分别圈出同一站号，再对齐各自的读数。点“打开本组复习卷”，选择跨科，复习植物的光合作用与呼吸。最后讨论只在白天取样会漏掉什么。
3. 给学生只发 `student` 文件夹。主练用 `index.html`，复习用 `review.html`，可离线筛选和打印。教师可用 `teacher/answers.csv` 和 `teacher/review-answers.csv` 分别批阅。`teacher/routes.csv` 列出原题与复习题的关系、册次、年级和课标。

## 页码与课堂证据

| 组号 | 主练资料 | 印刷页 | PDF 页 | 高中地理课标（2017 年版 2025 年修订） |
| --- | --- | ---: | ---: | --- |
| V051 | [Drought and Outdoor Recreation](https://www.drought.gov/sites/default/files/2020-09/drought-and-outdoor-recreation-report-9-16-20.pdf#page=7) | 6 | 7 | 选修 3 自然灾害与防治，3.3，第 20 页 |
| V056 | [USGS 新泽西州 2003 水年水资源资料第 3 卷](https://pubs.usgs.gov/wdr/WDR-NJ-03-3/pdf/section_1.pdf#page=30) | 18 | 30 | 选修 4 环境保护，4.1，第 21 页 |

**V051**　[原网页](https://www.drought.gov/what-is-drought/drought-basics#types-of-drought)介绍五类干旱。[科罗拉多州议会讲稿第 37 文件页](https://content.leg.colorado.gov/sites/default/files/images/state_of_colorados_climate_0.pdf#page=37)保留了这段截图和网页链接，画面上没有印刷页号。对照了标题、导言和五类图卡。主练另用科罗拉多大学项目报告第 6 页，选取其中关于气象、农业和水文干旱的解释。恢复月份由题目虚构，不能由这次记录推断固定滞后期。

**V056**　[原网页](https://www.usgs.gov/centers/new-jersey-water-science-center/science/diurnal-variations-water-quality-surface-water#overview)跨多个水年汇总 94 站。年报第 18 页讨论 2003 水年的 12 站，每站连续监测 3 日。01398000 站在最高值名单排第一、最低值名单排第二，饱和度分别为 201% 和 53%。这些百分数不能直接作为浓度，也不能单独确定低值出现的时刻。

[逐项证据](evidence.json)与包内 `teacher/sources.csv` 保留原网页、报告与课标的定位。两份报告的页码只归报告，讲稿文件页也只归讲稿。包内 `teacher/originals.csv` 从 227 处原登记追踪，27 处已补齐，[待核的 200 处](../R751/remaining.json)中有 37 处另配练习。一至九年级数学和英语的 [21 处](../R749/priority.json)保持原状。

## 信息技术活动定位

打开 `teacher/mobile.csv` 可在已锁定的[课程源码版本](https://github.com/MobileCSP/MobileCSP/tree/a2a17347b9619df8728594b17bb83af2a78a7d1e)核对任务。[五条记录](mobile.json)列出活动、源稿行号与 SHA-256。该版本的两份 PDF 都是 AP 考试参考表。未查到同版分页教材。

| 组号 | 课内定位 | 核对重点 |
| --- | --- | --- |
| V012 | 3.9.2 拓展第 2 项 | 按同一序号删除地点和坐标，再写回 TinyDB |
| V013 | 7.6.2 拓展第 3 项和自检 mcsp-7-6-3 | 区分请求、事件和显示更新，连续请求编号由课堂另设 |
| V014 | 7.5.2 拓展第 4 项 | 对照天气请求和查找配对值的插图 |
| V015 | 3.9.1 目标 2 和活动 3.9.4.5 | 比较变量与持久存储中的数据 |
| V016 | 1.4.2 模拟器第 1–3 步 | 从启动模拟器到检查界面与交互 |

## 在仓库根目录复核

```sh
python3 -B handoff/R752/routes.py --check
python3 -B handoff/R752/build.py
python3 -B tests/test_r752_workbook.py
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r752_sessions.py target/release/jenny-knowledge
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
```

`build.py` 默认核对每个包内文件及公开核查表。加 `--write` 可以重新生成。交付 ZIP 的 SHA-256 为 `f0a156eed59ef66c4e50b9b42aada258dba581d922870151d9f00fc787da5fdf`。
