# R716 · 一至九年级英语、数学教材复核

2026 年 12 月 25 日核对[国家平台目录版本文件](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json)及四个分片。新快照 1779292744 中，数学仍有 175 条，英语由 378 条变为 377 条。[原始清单](../../content/textbooks/smartedu-core-493379552.csv)继续用于复现旧版。两次目录的版本文件、分片、抽查原图及七上全部在库原页链接的 SHA-256 见[核验清单](catalog.json)。

## 两批目录的差异

| 项目 | 493379552 | 1779292744 |
| --- | ---: | ---: |
| 平台完整目录记录 | 3,565 | 3,563 |
| 一至九年级数学与英语 | 553 | 552 |
| 标题包含英语、六年级和下册的记录（含其他学段和特殊教育） | 25 | 25 |
| 同时具有小学、英语、六年级、下册四个标签 | 17 | 17 |
| 其中由人民教育出版社提供 | 1 | 1 |

从 [R710 目录留档](../R710/pep-sources.json)开始，按资源编号对照原始分片，再核对标题、版本、学段、年级、册次和提供单位。新目录没有新增编号。保留的 552 条记录中，27,031 个预览地址有 18,097 个改变了图片服务器子域。统一 r1、r2、r3 后，预览路径逐项相符。比对地址不能证明每幅图的内容相同。

北师大版数学九下的排序及时间字段改变。外研社版英语七上还把 `has_hot_zone` 从真改为假。抽查两册的正文和人教六下封面，以下每组两张原图的文件摘要相同。

| 教材 | 旧快照 | 新快照 | 图中可核对的内容 |
| --- | --- | --- | --- |
| 北师大版数学九下 | [平台图 8](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/fafe7c85-616a-4932-94d3-d6287b346e6b.t/zh-CN/1737863681213/transcode/image/8.jpg) | [平台图 8](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/fafe7c85-616a-4932-94d3-d6287b346e6b.t/zh-CN/1737863681213/transcode/image/8.jpg) | 印刷第 3 页，正切定义和比较坡度的例题。 |
| 外研社版英语七上 | [平台图 7](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b7ca9536-ccd7-a4db-56b3-971645c54515.t/zh-CN/1756475802001/transcode/image/7.jpg) | [平台图 7](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b7ca9536-ccd7-a4db-56b3-971645c54515.t/zh-CN/1756475802001/transcode/image/7.jpg) | 印刷第 2 页，开学导语和整理书包的场景。 |
| 人教 PEP 英语六下 | [封面](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1417c7bc-52d9-4c4d-92fd-796a92a6d275.t/zh-CN/1772437794166/transcode/image/1.jpg) | [封面](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1417c7bc-52d9-4c4d-92fd-796a92a6d275.t/zh-CN/1772437794166/transcode/image/1.jpg) | 三年级起点，2013 年审定。 |

## 人教版英语七上如何选练

新目录缺少原资源 `33f98190-ed21-f303-9657-d29d792f27a9`。该资源在项目中有 204 条教材登记，覆盖 124 个知识点。其中 201 条列出基础题和迁移题，共 294 道去重题，另 3 条提供教材定位。全部登记的选练年级为七年级，包含主年级较低的复习点。本次逐一获取这 204 条登记涉及的 136 个不同原图地址，均返回 HTTP 200，校验 JPEG 首尾标记和文件摘要后共 127 张不同图片，覆盖平台第 10–136 图。图片当时可读，详情页及未来可用性未作保证。

三条记录的封面均标 2024 年审定，平台年度另列。印刷第 24 页都用人物帖子匹配照片，但细节不同。

| 平台年度 | 资源编号开头 | 原图 | 阅读时要注意 |
| --- | --- | --- | --- |
| 2026 | 33f98190 | [封面](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/33f98190-ed21-f303-9657-d29d792f27a9.t/zh-CN/1787125891397/transcode/image/1.jpg) · [第 24 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/33f98190-ed21-f303-9657-d29d792f27a9.t/zh-CN/1787125891397/transcode/image/33.jpg) | 帖子显示具体钟点，Peter 说与家人同住。 |
| 2024 | a795a3b3 | [封面](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a795a3b3-7150-e3ff-5eb8-d76684e53e3a.t/zh-CN/1750731259058/transcode/image/1.jpg) · [第 24 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a795a3b3-7150-e3ff-5eb8-d76684e53e3a.t/zh-CN/1750731259058/transcode/image/33.jpg) | 帖子显示几小时前发布，Peter 说与父母同住，并提到校乐队。 |
| 2025 | 68d46462 | [封面](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/68d46462-868d-ccd5-9ea0-c385214b76e6.t/zh-CN/1756475802163/transcode/image/1.jpg) · [第 24 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/68d46462-868d-ccd5-9ea0-c385214b76e6.t/zh-CN/1756475802163/transcode/image/33.jpg) | 同样显示相对时间，文中提及父母和校乐队。 |

保留[原书选练](../../content/textbooks/english-junior-pep-grade7-upper.md)及原编号。按教材页核对“根据上下文确定代词指代”或“把人物访谈的自述改写为准确的第三人称介绍”时，应使用对应记录的帖子。平台年份和审定年份都不能确定印次。

## 新版 PEP 六下的五条核查线索

1. 国家平台的 17 条普通小学记录中，仍只见上述 2013 年审定本。不能把它的页码用于新版。
2. [人教社新教材简介](https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html)说明六下由四个教学单元和一个总复习单元组成。简介可以核对结构，不能据此定位具体练习。
3. [11 月公开样本](https://www.yeyulingfeng.com/a/1392731.html)网页摘要与 [R712](../R712/pep-sources.json) 相同。沿用[前次逐项核查](../R712/pep.md)，能核到的正文为印刷第 2–7 页。本次没有据网页摘要推定所有外链图片未变。
4. [12 月 4 日发布的同名电子课本介绍](https://www.yeyulingfeng.com/a/1563088.html)展示的[封面](https://img.bim99.cn/img/10333/2026-12-04/10333_17963241498779.webp)标明 2013 年审定。发布日期不能证明所附教材的版次。
5. [六下寒假预习练习](https://zy.21cnjy.com/27396925)标为新教材配套资料，预览中的分层作业不能充当学生用书原页。

新版 34 个在库知识点中，14 个已有正文和同页题组。其余 20 个保留[待核条件](../R710/pep-review.json)及[跨版选练](../R714/README.md)，本次未新增指定版次的同页题组。

## 本地复核

在仓库根目录运行以下命令。默认检查历史清单、在库教材引用、题号统计和摘要之间的一致性，不依赖网络或本机缓存。

```sh
python3 -m unittest discover -s tests -p 'test_r716_catalog.py'
```

若两批目录原件和抽查文件均已保存，可再运行下列命令。每个目录快照含 `data_version.json`（或 `version`）和四个分片。将核验清单中 `grade6` 对应原件放在资料目录根部，将 `evidence` 和 `grade7.files` 对应原件按 `file` 放在其 `images` 子目录。两项参数可分开使用。历史原件没有随仓库分发，同一公开地址以后可能返回其他版本。

```sh
python3 tests/test_r716_catalog.py --catalogs catalog-493379552 catalog-1779292744 --sources saved-sources
```
