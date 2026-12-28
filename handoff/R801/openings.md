# 高中生物学 · 第一章从哪一页开始？

[四册图源与 SHA-256](openings.json) · [R684 章首原图记录](../R684/review.json) · [R685 目录对照](../../content/textbooks/biology-senior-chapter-openings.md) · [复核脚本](openings.py)

**北师大版选必三应按平台第 6 图或整册 PDF 第 6 页查阅。** 阅读器可显示页标签 **1**。章首画面未印页码，目录也未列章起页，因此保留实印页号待核。该页只供查阅，未加入 R801 的 774 个教材页面。

## 三处证据

1. [版权页，第 3 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dff90ad3-175f-4c7d-acd4-1a7edb8becf7.t/zh-CN/1787023665187/transcode/image/3.jpg)列北京师范大学出版社，2019 年 12 月第 1 版、2026 年 7 月第 8 次印刷，ISBN 978-7-303-25209-1。与[整册 PDF 第 3 页](https://jks-ai.bdfz.net/pdf/dff90ad3-175f-4c7d-acd4-1a7edb8becf7#page=3)相符。
2. [目录，第 4 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dff90ad3-175f-4c7d-acd4-1a7edb8becf7.t/zh-CN/1787023665187/transcode/image/4.jpg)把数字 2 列在第一节后。[章首，第 6 图](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dff90ad3-175f-4c7d-acd4-1a7edb8becf7.t/zh-CN/1787023665187/transcode/image/6.jpg)未见页号。[第一节，第 7 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/dff90ad3-175f-4c7d-acd4-1a7edb8becf7.t/zh-CN/1787023665187/transcode/image/7.jpg)左下角实印 2。
3. [整册 PDF](https://jks-ai.bdfz.net/pdf/dff90ad3-175f-4c7d-acd4-1a7edb8becf7#page=6)共 137 页。文件内的 `/PageLabels` 在从零计数的索引 5 处重新开始十进制编号。文件前五页标签为 A1 至 A5，第 6、7 页的标签为 1、2。这一证据直接来自文件，未用第一节页号倒推。书签中没有第一章入口。

## 为什么要分开记页标签和书上页码

| 版本和册次 | 目录图号 | 目录章起页 | 章首图号与 PDF 文件页 | 章首页标签 | 第一节图号和实印页 |
| --- | ---: | ---: | ---: | ---: | --- |
| 北师大版 选必三 | 4 | 未列 | [6](https://jks-ai.bdfz.net/pdf/dff90ad3-175f-4c7d-acd4-1a7edb8becf7#page=6) | 1 | 第 7 图，实印 2 |
| 沪科技版 必修二 | 4 | 1 | [6](https://jks-ai.bdfz.net/pdf/3a133cab-78f3-4359-83e8-72aaf9dba364#page=6) | 3 | 第 7 图，实印 2 |
| 沪科技版 选必三 | 4 | 1 | [6](https://jks-ai.bdfz.net/pdf/72db80ff-063e-4afc-a027-f2e0d9ecc26d#page=6) | 3 | 第 7 图，实印 2 |
| 浙科版 选必三 | 7 | 1 | [9](https://jks-ai.bdfz.net/pdf/4c47b88f-6049-4c7a-a201-c540188f7bbb#page=9) | 无 | 第 11 图，实印 3 |

两册沪科技版的第一章书签都跳到文件第 6 页。其标签从目录所在的文件第 4 页开始编号，章首显示 3。浙科版未设页标签和章首书签。后三册均沿用目录列明的章起页 1，已列入[原有定位表](folios.csv)。四张章首的实印页字段 `printed` 都留空。

## 怎样复查

在项目根目录运行 `python3.13 -B handoff/R801/openings.py`，比对旧记录中的四张封面、四张章首和四张目录的地址与摘要，并与本轮书目、定位表交叉核对。

本地已有原件时，将 `R801_EVIDENCE` 指向按 [openings.json](openings.json) 中 `file` 路径存放原件的目录，重新运行可核 4 份 PDF 与 20 张书影的摘要。另有 `pypdf` 和 `pypdfium2` 时，脚本分别读取标签编号规则以及各页标签和章首书签。`label_runs` 的三项依次为从零计数的起始索引、前缀和起始数字。图号、文件页均从 1 起算。书上有没有印数字，仍以原图为准。
