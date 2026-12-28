# 高三地理 · 用原站编号查正文和图像

[六项原件核对表](earth.json)记录原有 12 个题号、正文定位、文件摘要和比对方法。六项仍按网页引用。本次核到的是文章、媒体和网页节点的标识，未取得六篇原文的同版印刷页。

## NASA 两篇文章怎样复核

先从原站短链接打开正文，再打开同编号的公开文章记录。记录中的 `link` 指向正文，`content.rendered` 保存页面内容。下表时间采用记录中的 UTC 日期，段序按本次内容中 `p` 标签从 1 起算。

| 登记 | 原文和原站记录 | 发布 / 修改 | 核对位置 |
| --- | --- | --- | --- |
| V052 | [假彩色影像](https://science.nasa.gov/?p=1029518) · [文章 1029518](https://science.nasa.gov/wp-json/wp/v2/posts/1029518) | 2014-03-14 / 2025-12-08 | [第五节](https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/#hds-sidebar-nav-5)第 31、33 段分别交代两种配色。结合第 16、17 幅图注核对阿尔及利亚两图。 |
| V053 | [图莱里湖](https://science.nasa.gov/?p=1062560) · [文章 1062560](https://science.nasa.gov/wp-json/wp/v2/posts/1062560) | 2023-05-05 / 2026-01-31 | 第 3 段说明首组 Landsat 影像，第 4 段另讲 Aqua 卫星的 MODIS 序列。记录的 `migration_source_url` 指向旧站影像条目 151284。 |

V052 从开篇到署名的 43 段中，第 14 段结尾一处双引号形状不同，其余文字和 19 条图注经规范化后相同。原站旧版与现站显示日期的区别见 [R792 待核记录](../R792/remaining.json)。V053 从影像时段到署名共 11 段，另有 4 条图注，逐段对照相同。两文分别署名 Holli Riebeek、Emily Cassidy。嵌入卡片的账号字段分别为 Kevin Ward 和 NASA Migrate，引用时应读正文署名。

## 图像编号能核实什么

- **V052**　[1030523](https://science.nasa.gov/wp-json/wp/v2/media/1030523) 把近红外显示为红色，[1030539](https://science.nasa.gov/wp-json/wp/v2/media/1030539) 显示为绿色。两图颜色不同，不能单凭颜色判定植被随时间变化。
- **V053**　2023 年 2 月 1 日的 Landsat 9 影像对应 1062545 和[大图 1062543](https://science.nasa.gov/wp-json/wp/v2/media/1062543)，4 月 30 日的 Landsat 8 影像对应 1062549 和[大图 1062547](https://science.nasa.gov/wp-json/wp/v2/media/1062547)。媒体记录登记于 2025 年，拍摄日要查图注及 [USGS 场景记录](../R753/tulare.json)。

本次下载的四幅原尺寸资源与 [R770 原图](../R770/imagery.json)逐一核得相同 SHA-256。媒体接口给出的动态图片另有摘要，图莱里湖大图的动态地址实际返回 1280 × 1155 像素，原尺寸资源为 1741 × 1572 像素。

## 其余网页怎样找回原段

| 登记 | 定位与核查结果 |
| --- | --- |
| V050 | [GPS.gov 节点 209](https://www.gps.gov/node/209)是网页声明的短链接。正文北斗、伽利略两段分别说明系统及服务范围。 |
| V051 | [Drought.gov 节点 56](https://www.drought.gov/node/56#types-of-drought)对应五类干旱。前两行的节点链接分别跳转到原登记网址，所取网页与各自原址的 SHA-256 相同。 |
| V054 | [NASA Earthdata 存档](https://web.archive.org/web/20251213090523/https://www.earthdata.nasa.gov/learn/earth-observation-data-basics/remote-sensing)内的节点号为 9566。网页元数据记 2021-05-18 发布、2025-12-03 修订。查 Passive and Active Instruments 首段和紧随的图注。 |
| V056 | [USGS 存档](https://web.archive.org/web/20260207191210id_/https://www.usgs.gov/centers/new-jersey-water-science-center/science/diurnal-variations-water-quality-surface-water#overview)内的节点号为 288022。新泽西水科学中心署名行标 2022-06-29。源文件第 6–8 和 10–12 段文字相同，概述列出的 94 站不能重复相加。 |

后两项按公开存档中的 `currentPath` 核对节点号。原站本次直接访问均返回 403，不能据此确认现行页面仍与存档一致。
