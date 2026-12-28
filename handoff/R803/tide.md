# 鲗鱼涌的 13 个整点怎样复核？

香港时间 2023 年 6 月 1 日 08:00 至 20:00 的记录，可从 [NOAA 的 2023 年档](https://www.ncei.noaa.gov/data/oceans/archive/arc0237/0308688/1.1/data/0-data/2025/hourly/i329b23.dat)和[夏威夷大学的整站 CSV](https://uhslc.soest.hawaii.edu/data/csv/rqds/pacific/hourly/h329b.csv)分别查出。与 [V206 原登记](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z)逐时核对，**13 个读数全部一致**。两条检索路径通往同一批观测。文件按行定位，仍无印刷页。

## 先找站，再找时刻

[研究档目录](https://uhslc.soest.hawaii.edu/data/rq.html#000329b)列出站号 329、B 段、Quarry Bay。香港天文台提供这一段的记录。[字段说明](https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_rqds/index.csv)中的 `record_id` 标识站与段的组合，3292 对应 329 站的 B 段。B 是站点记录分段，不能当作出版版本。站点说明将 A 段列为北角，两处不能直接拼成一条共用零点的曲线。

1. 读年档第 304 行。日期后的 1 表示当天前 12 小时，依次为 UTC 00 至 11 时。第 305 行的 2 表示后 12 小时，首个读数就是 UTC 12 时。把 UTC 加 8 小时，即得香港时间。
2. 整站 CSV 没有表头，每行依次为年、月、日、UTC 小时、毫米值。查第 327961–327973 行。再核对[同站 NetCDF](https://uhslc.soest.hawaii.edu/data/netcdf/rqds/pacific/hourly/h329b.nc)的 `sea_level[0,327960:327973]`，这里下标从 0 开始，末端不含。
3. 让学生先读第 304 行最后一格和第 305 行第一格，再回答香港时间 19 时至 20 时潮位怎样变化。19 时为 1680 毫米，20 时为 1640 毫米，下降 40 毫米。整点记录不足以确定精确高潮时刻。完整逐行索引见[核查表](tide.json)。

| UTC | 香港时间 | NOAA 年档 | 整站 CSV | 毫米 |
|---|---|---|---|---|
| 00–05 时 | 08–13 时 | 304 行第 1–6 格 | 327961–327966 行 | 1960、1720、1470、1240、1100、1090 |
| 06–11 时 | 14–19 时 | 304 行第 7–12 格 | 327967–327972 行 | 1200、1320、1430、1540、1600、1680 |
| 12 时 | 20 时 | 305 行第 1 格 | 327973 行 | 1640 |

## 课上再问，完整度写 100% 就一定没有缺测吗？

[站点质控摘要](https://uhslc.soest.hawaii.edu/rqds/metadata_yaml/329Bmeta.yaml)将 2023 年完整度列为 100%。请学生另查 6 月 26 日 08 时 UTC（香港 16 时）。年档第 354 行第 9 格是 9999，整站 CSV 第 328569 行是 −32767，NetCDF 用后者作填充值，[研究档查询](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id,uhslc_id,version,reference_datum&record_id=3292&time%3E=2023-06-26T07%3A00%3A00Z&time%3C=2023-06-26T09%3A00%3A00Z)显示 NaN。这个时刻应记为缺测，不能画成潮峰、负水位或零水位。全年 8760 个时刻中有 8759 个有效值，比例约为 99.989%，取整可显示为 100%。这一天在本次 13 个时刻之外。

## 教师核查与引用

- [年档格式](https://www.ncei.noaa.gov/data/oceans/archive/arc0237/0308688/1.1/data/0-data/2025/hourly_format.txt)规定文件头第 70 字节为取值方式。NOAA 年档填 3，标作点读数。[UHSLC 压缩档](https://uhslc.soest.hawaii.edu/rqds/pacific/hourly/h329b.zip)中同名文件填 1，标作滤波。两份文件的站名写法也不同，逐项核对全年日期、时段和读数则一致。仅凭这些字段无法还原实际取样过程。
- 两份年档的基准偏移字段均为 00000，参考码 R。整站数据给出站零点 `station zero`。没有据此建立与天文台实时产品海图基准面的换算关系。[香港天文台年表](../R749/tides.json)用于查月度摘要，页码不适用于逐时数据。
- 引用本次子集可写为 Genz、Thompson、Widlansky（2025），[NCEI 0308688 v1.1](https://www.ncei.noaa.gov/archive/accession/0308688)，JASL 329B，2023-06-01 00–12 UTC，小时潮位，毫米，访问日期 2026-12-28。所属集合为 Caldwell、Merrifield、Thompson 的 [JASL 数据集](https://doi.org/10.7289/V5V40S7W)。[UHSLC 引用示例](https://uhslc.soest.hawaii.edu/datainfo/)提到的[旧档 0019568](https://www.ncei.noaa.gov/archive/accession/0019568)只覆盖到 2019 年，不能用其 5.5 版本号标记本次记录。

离线检查用 `python3.13 -B tests/test_r803_tide.py`。把核查表中的原件按相对路径放好后，运行 `R803_EVIDENCE=target/R803 python3.13 -B tests/test_r803_tide.py` 核对文件摘要、时间及逐时值。安装了 h5py 的解释器还会逐项比对完整 NetCDF 和 CSV。
