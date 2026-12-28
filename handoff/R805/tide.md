# V206 · 鲗鱼涌逐时潮位怎样引用？

[NOAA 国家环境信息中心的归档说明](https://www.ncei.noaa.gov/metadata/granule/geoportal/rest/metadata/item/JIMAR-JASL.0308688/html)列出归档号 `0308688`。[同一记录的 ISO 19115-2 元数据](https://www.ncei.noaa.gov/metadata/granule/geoportal/rest/metadata/item/JIMAR-JASL.0308688/xml)中，`fileIdentifier` 为 `JIMAR-JASL.0308688`，发布记录标明 **v1.1，2025 年 11 月 25 日**。这与 [R803 核查表](../R803/tide.json)采用的归档号、版本和日期相符。

在 XML 中查找 `CI_PresentationFormCode`，其 `codeListValue` 为 `tableDigital`（数字表格）。摘要说明数据文件为文本格式。复核时取得的 XML 共 85,718 字节，SHA-256 为 `7d8b65529770f82e3c34a3589758ba507b7b2f39dfb6697d5e302408926473bf`。该摘要仅用于核对元数据文件。

查 [V206 原登记的 13 个整点](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C=2023-06-01T12%3A00%3A00Z)，可按 [R803 的读表方法](../R803/tide.md)定位到 [329 站 B 段的 2023 年档](https://www.ncei.noaa.gov/data/oceans/archive/arc0237/0308688/1.1/data/0-data/2025/hourly/i329b23.dat)第 304 行的 12 个读数和第 305 行的首个读数，覆盖 6 月 1 日 UTC 00:00 至 12:00。这份正式归档没有固定印刷页码，行号只用于定位数据，V206 仍不计入已核印刷页。
