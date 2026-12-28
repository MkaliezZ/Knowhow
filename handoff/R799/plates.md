# 高中化学 · 卷末元素周期表

这五册人教版高中化学教材各有一张卷末元素周期表。五张图版都没有印刷页码，均在整册 PDF 的倒数第二页。下表的页数从 PDF 第一页开始计，国家平台图号与文件页序相同。若浏览器打开整册后没有跳页，请手动输入表中的文件页。

| 编号 | 教材 | PDF 文件页 / 总页数 | 国家平台书影 | 课堂核对 |
| --- | --- | --- | --- | --- |
| C01、C02 | 必修第一册 | [138 / 139](https://jks-ai.bdfz.net/pdf/5cd19072-e40d-4a73-8580-7b7ada5d4005#page=138) | [第 138 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5cd19072-e40d-4a73-8580-7b7ada5d4005.t/zh-CN/1787023188651/transcode/image/138.jpg) | 先看图例，再比较同一周期与同一主族中的两个元素格。 |
| C03 | 必修第二册 | [138 / 139](https://jks-ai.bdfz.net/pdf/07f7d663-a867-4eb6-ad39-03b55dbd4a65#page=138) | [第 138 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/07f7d663-a867-4eb6-ad39-03b55dbd4a65.t/zh-CN/1787023189490/transcode/image/138.jpg) | 找到 Na、Mg、K，说明比较时要保持什么条件相同。 |
| C04 | 选择性必修 1 化学反应原理 | [138 / 139](https://jks-ai.bdfz.net/pdf/3502fe81-b23e-4f68-aa3d-7921e7932ec9#page=138) | [第 138 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3502fe81-b23e-4f68-aa3d-7921e7932ec9.t/zh-CN/1787023189994/transcode/image/138.jpg) | 辨认表中记录的原子信息与题设给出的离子信息。 |
| C05 | 选择性必修 2 物质结构与性质 | [114 / 115](https://jks-ai.bdfz.net/pdf/b82cefe7-d631-4bde-baf9-352ca033cba4#page=114) | [第 114 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b82cefe7-d631-4bde-baf9-352ca033cba4.t/zh-CN/1787023190566/transcode/image/114.jpg) | 在表中找出第三周期两个相邻元素，比较价层电子排布。 |
| C06 | 选择性必修 3 有机化学基础 | [162 / 163](https://jks-ai.bdfz.net/pdf/c561d8ee-7c06-4cb1-9a4d-e34036f02d53#page=162) | [第 162 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c561d8ee-7c06-4cb1-9a4d-e34036f02d53.t/zh-CN/1787023191014/transcode/image/162.jpg) | 对照表中的相对原子质量和题给近似值，按题设取值计算。 |

## 教师使用

六组复用库中已有的 12 道题，C01、C02 共用必修第一册图版。请学生在核对答案前先说清哪些信息能从图上直接读出。以 C01 为例，第三周期的 Mg 和 Al 按原子序数相邻，长表中的两格之间留有空白。C03 的图版可用于核对元素位置，原子半径的递变规律需要结合所学知识，图中没有列出半径测量值。

[登记及课标对照表](plates.csv) 分列知识点主年级和教材用书年级。C01、C06 复习九年级知识，C04 复习高一知识。基础题和迁移题分别按题号查课标，共 10 题有直接登记。C01、C06 的迁移题保留“未登记题号”，不套用同组基础题的条款。课标条目中的页码只指课标原件。

## 复核方法

表中的“登记索引”从 0 开始，指向知识点的教材列表。每册分别保留原登记、平台入口、平台书影和元数据链接，另列整册 PDF、书影及元数据的 SHA-256。四册书影字节相同，选择性必修 2 的书影摘要不同，图例与本组所需的元素格均可读。按教材编号分别核对五册，不能根据书影相同推断它们属于同一册。

在仓库根目录运行 `python3.13 -B tests/test_r799_plates.py` 可离线核对题库与课标。复核原件时，设置 `R799_EVIDENCE` 指向证据根目录，需在其 `plates/` 下提供以教材编号命名的 `.json`、`.pdf` 及以“教材编号-图号”命名的 `.jpg`。原件无需放入练习包。
