# V206 教师讲义 · 四列潮位，算几个观测时刻？

2023 年 6 月 1 日，香港鲗鱼涌站（Quarry Bay）。先请学生按行核对同一时刻，再沿一列观察潮位怎样变化。**协调世界时（UTC）加 8 小时就是香港时间**，例如 UTC 11:00 对应香港当天 19:00。

夏威夷大学海平面中心（UHSLC）的站号是 329。前两列潮位用记录号区分研究档 3292 和混合序列 3290。后两列取自 GESLA 数据集，站码 329 对应快速交付资料（UHSLC_FD），329B 对应研究质量资料（UHSLC_RQ）。

| UTC | 香港时间 | 3292（毫米） | 3290（毫米） | 329（米） | 329B（米） |
| --- | --- | ---: | ---: | ---: | ---: |
| 00:00 | 08:00 | 1960 | 1960 | 1.96 | 1.96 |
| 01:00 | 09:00 | 1720 | 1720 | 1.72 | 1.72 |
| 02:00 | 10:00 | 1470 | 1470 | 1.47 | 1.47 |
| 03:00 | 11:00 | 1240 | 1240 | 1.24 | 1.24 |
| 04:00 | 12:00 | 1100 | 1100 | 1.10 | 1.10 |
| 05:00 | 13:00 | 1090 | 1090 | 1.09 | 1.09 |
| 06:00 | 14:00 | 1200 | 1200 | 1.20 | 1.20 |
| 07:00 | 15:00 | 1320 | 1320 | 1.32 | 1.32 |
| 08:00 | 16:00 | 1430 | 1430 | 1.43 | 1.43 |
| 09:00 | 17:00 | 1540 | 1540 | 1.54 | 1.54 |
| 10:00 | 18:00 | 1600 | 1600 | 1.60 | 1.60 |
| 11:00 | 19:00 | 1680 | 1680 | 1.68 | 1.68 |
| 12:00 | 20:00 | 1640 | 1640 | 1.64 | 1.64 |

## 两道观察题

1. UTC 11:00，329 和 329B 各记了多少米？换成毫米，和另两列比一比。四列共有 52 个数，能算出几个不同的观测时刻？
2. 只读 3292 一列。香港时间 18:00 至 20:00，哪个整点比前后两个整点都高？它一定是当天最高的时刻吗？

## 教师核对

**第一题。** 两列都是 1.68 米。1 米等于 1000 毫米，1.68 × 1000 = 1680 毫米，正好与 3292、3290 同行的读数相符。其余各行也都相符。四列都来自 UHSLC，混合序列优先使用已发布的研究档。按站点和时刻核对，从 00:00 到 12:00 共 12 个一小时间隔，含首尾是 **13 个时刻**。不能因记录号不同就把同一行算成四次独立观测。

**第二题。** 19:00 是这三个整点中的高点。它比 18:00 高 1680 − 1600 = 80 毫米，比 20:00 高 1680 − 1640 = 40 毫米。表中 08:00 已有 1960 毫米。这里只列一天中的一段，整点之间还可能出现更高的水位，无法据此确定精确高潮时刻或预报次日潮位。

**跨来源比较要先核对零点。** 研究档以站零点为基准，GESLA 的基准字段未注明。香港天文台按香港时间发布海图基准面以上的潮高。即使某一行数字相同，也不能认定不同产品的基准和取样时段相同。不要移动时间来凑数，也不要直接相减。观测数据按时间和行号引用，说明文件的页码只用于查字段。

## 原始数据与核对方法

- [UHSLC 研究档 3292](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z)和[混合序列 3290](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_fast.csv?time,sea_level,quality,station_name,record_id,uhslc_id,gloss_id,ssc_id,reference_datum&uhslc_id=329&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z)各取 CSV 第 3–15 行。查[混合序列说明](https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_fast/index.csv)确认资料如何衔接。
- [GESLA 两条序列](<https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_gesla.csv?time,sea_level,flag1,flag2,station_name,agency_id,station_code,record_id&record_id=~%22hong_kong-329b?-hkg-uhslc_(fd%7Crq)%22&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z>)分别取第 3–15 行和第 16–28 行，按 UTC 配对。表内米数统一写成两位小数。另见 [GESLA 字段说明](https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_gesla/index.csv)和[香港天文台文件格式](https://data.weather.gov.hk/weatherAPI/hko_data/tide/File_layout_for_latest_tides_tc.pdf)。

感谢 [GESLA](https://gesla787883612.wordpress.com/downloads/) 与 JASL/UHSLC 提供资料。数据文献见 [Haigh 等（2026，预印本）](https://essd.copernicus.org/preprints/essd-2026-809/)、[Haigh 等（2023）](https://doi.org/10.1002/gdj3.174)、[Woodworth 等（2017）](https://doi.org/10.1002/gdj3.42)及 [Caldwell 等（2015）](https://doi.org/10.7289/V5V40S7W)。
