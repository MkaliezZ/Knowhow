# 六年级科学延伸练习 · 怎样看出海水反复涨落

人教/鄂教版（2022 课标）六年级上册第 8 课《水力发电》，[印刷第 37 页，PDF 第 42 页](https://jks-ai.bdfz.net/pdf/6782eaa6-91c5-4dd7-925e-a8be66aff00e#page=42)左下图把潮汐能和海水反复涨落联系起来。下列观测来自香港鲗鱼涌站，供同一知识点的课堂延伸。教材没有这张观测表，站点数据也没有印刷页码。

## 给学生的任务

先看折线图，再用[逐小时记录](quarry-bay.csv)核对读数。原表第一列为 UTC，换成香港时间要加 8 小时，过了午夜记到下一天。第二列为水位，单位是毫米。记录覆盖香港时间 2023 年 6 月 1 日 08:00 至 6 月 4 日 08:00，含首尾共 73 次，跨度 72 小时。

![鲗鱼涌站逐小时水位折线图，横轴为香港时间，纵轴为毫米](levels.svg)

1. 把比前一小时和后一小时都高的点圈起来。第一个点在什么时候？末次读数 2440 毫米是这段记录中最高的，也能圈起来吗？
2. 相邻两个圈相隔几小时？如果只有一张浪花拍上台阶的照片，能作出同样的判断吗？

## 教师核对

| 香港时间 | 前一小时（毫米） | 本小时（毫米） | 后一小时（毫米） | 距上个圈（小时） |
| --- | ---: | ---: | ---: | ---: |
| 6月1日 19:00 | 1600 | 1680 | 1640 | — |
| 6月2日 06:00 | 2120 | 2150 | 2130 | 11 |
| 6月2日 21:00 | 1520 | 1550 | 1420 | 15 |
| 6月3日 07:00 | 2200 | 2210 | 2170 | 10 |
| 6月3日 22:00 | 1510 | 1520 | 1380 | 15 |

能指出首个圈的读数高于两侧，并说出末次缺少后一小时的记录，第一问即答对。第二问看学生能否算出四个间隔，并说明同站连续记录显示水位多次先升后降，单张照片看不出这种变化。相邻高点的间隔并不完全相同。逐小时采样无法确定精确的高潮时刻，也不能据此预报下一次高潮。

## 数据与复核

[站点字段](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,station_name,record_id,uhslc_id,version&record_id=3292&time=2023-06-01T00%3A00%3A00Z)中，鲗鱼涌的站号为 329（uhslc_id），资料版本为 B，记录编号为 3292（record_id）。

[夏威夷大学海平面中心原始查询](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-04T00%3A00%3A00Z)选取 JASL/UHSLC 研究质量逐小时数据集中的 Quarry Bay 序列，`record_id=3292`。据[数据集许可](https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_rqds/index.html)可免费使用和再分发，提供方不保证准确性或完整性，数据不用于法律用途。课堂练习不作航行或临水安全指引。

按[提供方的引用说明](https://uhslc.soest.hawaii.edu/datainfo/)标注 Caldwell、Merrifield 和 Thompson（2015），Joint Archive for Sea Level，版本 5.5，NOAA NCEI，[DOI 10.7289/V5V40S7W](https://doi.org/10.7289/V5V40S7W)。

在练习包解压目录运行 `python3 -B tides/check_tides.py`，或在仓库根目录运行 `python3 -B handoff/R745/tides/check_tides.py`，可离线核对文件摘要、时刻、单位、站点、折线图各点以及表中各项。追加 `--fetch` 可从上方链接复取数据比对，不覆盖本地文件。
