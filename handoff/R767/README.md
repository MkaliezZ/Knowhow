# R767 · 原始记录与课堂判断

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R767/Knowhow-R767-handoff.zip) · [教材与课标对照表](review.csv) · [原文对照表](originals.csv) · [全科原册待核清单](remaining.csv)

本轮新增 4 组 8 题。另整理 6 组 12 道原题，其中 3 组首次关联到原始网页或数据记录。原册待核从 167 处降至 164 处，涉及 89 个版本与册次组合、155 个知识点。英语和数学未改动。

## 课堂使用

- 打开 `index.html` 查教材、课标和教师答案。全选打印 4 页，选练年级选 11 年级时打印 3 页。单独发放 `student` 文件夹，学生卷不含答案。教师答案另存于 `teacher/answers.csv`。
- 打开 `originals.html` 点选 13 个小时读数，切换时区、单位并核对原档行号。下方可展开 6 组原题及答案。练习可离线使用，访问外部原件需要联网。
- 查印刷页用 [review.csv](review.csv)，查原始数据和在线课程用 [originals.csv](originals.csv)。数据文件、课堂模拟记录和年报的页码各自独立。

## 四组新题

| 组号 | 选练年级 | 原件及印刷页 | 课堂判断 |
| --- | --- | --- | --- |
| V206 | 6 | [香港天文台 2023 年报第 16 页](https://www.hko.gov.hk/tc/publica/smo/files/SMO2023.pdf#page=16)及[第 126 页表 26(a)](https://www.hko.gov.hk/tc/publica/smo/files/SMO2023.pdf#page=126) | 小时平均值能否定位月内最高水位出现的分钟？ |
| V217 | 10–12 | [沪教版《艺术与文化》上册第 93、89 页](../../content/standards/arts-senior.md) | 从课堂排演记录判断声音和动作怎样提示时间、地点和心情。 |
| V098 | 11，建议 12 年级复习 | [《法律与生活》第 11 页](https://jks-ai.bdfz.net/pdf/acc5bf16-92b5-47c7-b57b-b7f4eb5f2199#page=16)及[第 90 页](https://jks-ai.bdfz.net/pdf/acc5bf16-92b5-47c7-b57b-b7f4eb5f2199#page=95) | 删除姓名后，哪些线索放在一起仍能识别个人？ |
| V220 | 11–12 | [沪教版《戏剧创编与表演》第 62、71 页](../../content/standards/arts-senior.md) | 用同一次排演的记录核对提示、转身和第一字的先后。 |

[三组同册练习](pages.json)各自列出两处原页、页序及文件摘要。拍点、动作时间、对照排演和课堂案例由题目另设。[年报阅读](alternates.json)独立登记。原始观测序列没有固定印刷页，继续保留 V206。

## 从时间戳查到原件

[鲗鱼涌站 329B](tide.json) 的 [13 条原始记录](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z)对应香港时间 2023 年 6 月 1 日 8 至 20 时。在 [JASL/UHSLC 年度研究档](https://uhslc.soest.hawaii.edu/rqds/pacific/hourly/h329b.zip)里打开 `i329b23.dat`，第 304 行列出前 12 次读数，第 305 行第 1 个读数是第 13 次。延长到 6 月 4 日 UTC 0 时，73 条均与研究档相符。

- 点选香港时间 13 时，切换为 UTC 5 时。两次指向第 304 行的第 6 个读数，109 厘米等于 1,090 毫米。这里只能确定它是 13 次读数中的最小值。
- 6 月的 720 个小时中有 1 条缺测，719 条有效。逐小时档中的最高读数为 2.58 米。年报按分钟资料统计，最高高潮为 6 日香港时间 8 时 48 分的 2.60 米。两个数对应不同的统计方法。
- 香港天文台实时历史快照与年度研究档分开保存，按标示时刻比对，不移时补值。来源、署名、缺测标记和逐项对照见 [tide.json](tide.json)。该活动只供课堂读表。

## 查原文与版本

[信息科技 V012–V016](mobile.json) 逐项列出 Mobile CSP 学生任务、教师说明、源稿行号、课标条目和题号。V014 的嵌套字段读取、V015 的同键保存各补入原题一对。V206 的观测入口也接上原有的两道图表题。这 6 道题已在题库中，不重复计入新增数。

[两项版本核查](comparisons.json)保留 V065 和 V079。新华社两条纪事可与《人民日报海外版》第 11 版核对，国际货币基金组织的专题页与汇编分篇也有对应内容。两处网页均未取得自身印刷页。[五科 92 处原册待核记录的对读索引](../R766/sources.csv)继续可查。

## 本地复核

在仓库根目录运行。默认比对离线包与三张表，加 `--write` 重建。原始下载文件不随包分发。指定 `R767_EVIDENCE` 可在原件缓存目录重放额外检查。交互测试需要安装 Node.js 和 jsdom。

```sh
python3 -B handoff/R767/build.py
python3 -B -m unittest discover -s tests -p 'test_r767*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r767_sessions.py target/release/jenny-knowledge
```
