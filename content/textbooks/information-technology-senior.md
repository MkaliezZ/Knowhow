# 高中信息科技十个模块的教材来源

## R793 · 从目录查到正文

[64 处对照](../../handoff/R793/contents.csv)涉及 16 册教材、41 个知识点。表中保留原目录、正文印刷页、PDF 页、定位词和阅读提示。以粤教版《数据与数据结构》为例，5.2.2 从印刷第 116 页开始，十个元素的[二分查找过程](https://jks-ai.bdfz.net/pdf/ac0519aa-efbd-4ce8-b054-4965ec070377#page=127)在第 118 页。正文链接按示例实际位置给出。

[信息科技读本](../../handoff/R793/README.md)中的 IT395 可在沪科教版的撤销项目和粤教版的队列、栈对比活动之间切换。沪科教版 PDF 第 65 页是未标页码的项目扉页，目录列为第 58 页。两册都属于选择性必修，不能替代下面的两册选修教材。

## R790 · 沪科教社两个版本的选修教材

出版社公开的[《算法与程序设计》](https://www.sste.com/kj/resource/XINXIJISHUXUANXIU1.pdf#page=28)和[《多媒体技术应用》](https://www.sste.com/kj/resource/XINXIJISHUXUANXIU2.pdf#page=1)由应吉康主编，均标明高一、高二年级用。两份文件分别有 120 和 52 个文件页。前者止于印刷第 112 页，不能用第 7 个文件页的目录给后续章节配题。

[逐册核对](../../handoff/R790/it.json)后，V020 新增第一册印刷第 20 页的效率比较。第 9 页出现的秦九韶三斜求积与 V023 的多项式求值不同。郑骏主编的《算法初步》《移动应用设计》10 处仍须核到对应学生用书的正文。

## R787 · 复查应用的启动和操作记录

选择高三、College Board 2015 年 AP 计算机科学原理课程指南（教师用）、第 1 单元 [App Inventor Setup](https://apcentral.collegeboard.org/media/pdf/ap-comp-sci-principles-cppg-uche.pdf#page=13)。印刷第 10 页把连接设备、运行应用和确认显示分开。[V016 补充练习](../../handoff/R787/README.md)先看版本标记，再核对两个终端每一步的实际分数。

[印刷第 47 页](https://apcentral.collegeboard.org/media/pdf/ap-comp-sci-principles-cppg-uche.pdf#page=50)列出当年的课程站。教师指南没有给出测试应用的名称，现行学生网页仍以活动标题定位。

## R782 · 用教师讲义核对模拟器的测试范围

选择高三、Mobile CSP 高中计算机科学教师配套讲义、1.4 连接排障与测试记录，可做 V016 的基础题和迁移题。先按[学生版活动](https://runestone.academy/ns/books/published/mobilecsp/Unit1-Getting-Started/App-Inventor-Setup.html#learning-activities)逐步记录启动和点击结果，再查[教师排障讲义 PDF 第 1 页](https://docs.google.com/document/d/1oR6GE5Kr3m9IxvsZp-xrWbUkJVgqtEE0p8qVZ9zKX4o/export?format=pdf#page=1)。讲义提到的一种在线模拟环境无法播放声音，验收启动音需要在可发声的设备上补测。

[师生资料对照](../../handoff/R782/mobile.json)保留两个入口。讲义没有印刷页号，文件页仅用于定位教师材料。仍有 11 处待核，分别为学生网页 V016 和[沪科教版两册选修](../../handoff/R782/book.json)的 10 个项目。

## R775 · 从 Mobile CSP 学生网页查讲义

按高三、Runestone Academy 和“学生讲义”选练。[本课附件清单](../../handoff/R775/mobile.json)记录网页链接文字、Google 文档题名和导出文件摘要。原网页保留原有题号，四组新增题另按讲义定位。

| 组号 | 学生版章节与入口 | 讲义定位 | 核对内容 |
| --- | --- | --- | --- |
| V012 | 3.9 地图导览 · Text Tutorial | [印刷第 7 页，PDF 第 7 页](https://docs.google.com/document/d/1I01RYFHYLnNQZX9UN8Gc8dC2nAzAcXx9TLIkeEO8_Ug/export?format=pdf#page=7) | Delete Locations 在讲义为第 1 项，在网页为第 2 项。按任务名查找。 |
| V015 | 3.9 地图导览 · Text Tutorial | [印刷第 6 页，PDF 第 6 页](https://docs.google.com/document/d/1I01RYFHYLnNQZX9UN8Gc8dC2nAzAcXx9TLIkeEO8_Ug/export?format=pdf#page=6) | 启动时用不同标签读回两张表，缺少标签时采用相应的初始值。 |
| V013 | 7.6 云端投票 · text version | [PDF 第 7 页](https://docs.google.com/document/d/1ovmfYBEnTdLSD5JnVVEvmMrtJcONSaYdwLHgn6Rv-08/export?format=pdf#page=7)，无印刷页号 | GotValue 与 DataChanged 的触发条件不同，两个事件都传递标签和值。 |
| V014 | 7.5 数据地图 · text tutorial | [PDF 第 9 页](https://docs.google.com/document/d/1B7XFoyVv8Dk6Ek-xlYzNkZCfCfc4RQ4yFQq6pmpv9Ps/export?format=pdf#page=9)，无印刷页号 | 按图中路径先取 weather 列表的第一项，再读该项的 main。 |

V016 的 Other emulators 提供其他模拟器的使用说明，文档未标课号或 Welcome App 任务。配套模板能核对启动和点击响应，仍缺本课分页依据。连同沪科教版两册选修的 10 处，[信息科技仍有 11 处待核](../../handoff/R775/remaining.json)。

## R772 · 按沪科教版选修项目选练

[《算法初步》](https://www.sste.com/index.php/books1/2979.html)书介指明依据 2020 年修订课标，目录列出五个单元。V020 把第四单元的项目十二和十三放在一起，比较排序所需的操作次数与去重所需的辅助空间。V021–V026 涉及钱币支付、识别假币、秦九韶算法、爬楼梯与购物篮、四皇后和二叉树。

[《移动应用设计》](https://www.sste.com/books1/2388.html)书介指明依据 2017 年版课标。V027、V028、V029 分别对应项目七、一、六。目录起页为 106、2、81，尚缺同一版本的完整正文书页。选练采用课堂自拟条件，存取和分享只用虚构数据。

[离线包与版本依据](../../handoff/R772/README.md) · [七条课标的三版页码](../../handoff/R772/review.csv)

## R767 · 从学生任务找到教师说明

[师生版对照表](../../handoff/R767/mobile.json)列出两版源稿的固定版本、活动位置与题号。可按高三、Runestone Academy、Mobile CSP 查找网页练习。V014 和 V015 各补挂原有的基础题与迁移题，不增加教材记录。另册练习仍按高二《开源硬件项目设计》查找，页码不移给网页。

| 登记号 | 学生版活动 | 核对要点 |
| --- | --- | --- |
| V012、V015 | [3.9.2 地图与 TinyDB](https://runestone.academy/ns/books/published/mobilecsp/Unit3-Creating-Graphics-Images/Map-Tour-With-TinyDB.html#learning-activities) | 一组核对删除的是哪条记录，另一组检查重开应用后能否读回原记录。 |
| V013 | [7.6.2 CloudDB](https://runestone.academy/ns/books/published/mobilecsp/Unit7-Using-Analyzing-Data/Clicker-App-with-CloudDB-optional.html#learning-activities) | 分清数据变化通知和请求返回。 |
| V014 | [7.5.2 数据地图](https://runestone.academy/ns/books/published/mobilecsp/Unit7-Using-Analyzing-Data/Data-Map-App.html#learning-activities) | 对照第 4 项天气数据与第 1 项空值检查。 |
| V016 | [1.4.2 模拟器](https://runestone.academy/ns/books/published/mobilecsp/Unit1-Getting-Started/App-Inventor-Setup.html#learning-activities) | 用模拟器核对操作路径，振动效果另用实机确认。 |

## R765 · 二叉树的单元练习

沪科教版《选择性必修 1 数据与数据结构》[印刷第 90 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/97.jpg)的单元练习第 1、3 题分别涉及后序编码、先序空位标记与还原。按高二、沪科教版、第四单元筛选第 90 页，另有第 88 页的旧题可供比较。[原件记录](../../handoff/R765/alternates.json)分列封底、目录和相邻两幅书影。选修 1《算法初步》的原登记仍待核。

## R755 · 高三选修的另册来源

[下载离线练习包](../../handoff/R755/Knowhow-R755-handoff.zip)后解压，打开 `index.html` 搜索组号。按“教材”筛选时，V020、V022 在高二，V027 在高一。按“建议复习”筛选时，三组都在高三。两个版本都有印刷第 131 页，核对时请同时看册名和平台图号。

| 组号 | 实际教材 | 印刷页与国家平台图号 | 原页内容与题设 |
| --- | --- | --- | --- |
| V020 | 人教中图版《选择性必修1 数据与数据结构》 | [第 112 页，图 119](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8cac5778-82b9-4e9d-b6ed-c488da9d230b.t/zh-CN/1787291662557/transcode/image/119.jpg) | 4.1.3 区分运行时间和存储空间。题目另给操作次数和记录保留规则。 |
| V022 | 人教中图版《选择性必修1 数据与数据结构》 | [第 131 页，图 138](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8cac5778-82b9-4e9d-b6ed-c488da9d230b.t/zh-CN/1787291662557/transcode/image/138.jpg) | 4.3.2 用汉诺塔说明递归。教师打开 `tower.html` 可用三盘、四盘演示两次子任务之间的移动。 |
| V027 | 华东师大版《必修2 信息系统与社会》 | [第 131 页，图 140](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3c15ae63-4744-4983-afbd-1fd4f43ddc73.t/zh-CN/1772437685721/transcode/image/140.jpg) | 第四章第二节要求验证社交软件的访问控制。题目另给组员、访客的测试记录和本机旧副本。 |

人教中图版由人民教育出版社、中国地图出版社出版。[封面](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8cac5778-82b9-4e9d-b6ed-c488da9d230b.t/zh-CN/1787291662557/transcode/image/1.jpg)标明 2019 年审核通过，平台图 1–3 未见具体版次、印次。华东师范大学出版社的[版权页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/3c15ae63-4744-4983-afbd-1fd4f43ddc73.t/zh-CN/1772437685721/transcode/image/3.jpg)标明 2021 年 1 月第 1 版、2026 年 1 月第 9 次印刷，ISBN 978-7-5760-0548-6。

[三组题号和来源](../../handoff/R755/alternates.json)均按实际教材登记。沪科教版选修 1《算法初步》和选修 2《移动应用设计》的相应正文仍待核查。R755 时高中信息科技的 15 处原件缺口保留，其中两本选修册有 10 处，另有 [Mobile CSP 网页活动 5 处](../../handoff/R752/mobile.json)。

## 国家平台和出版社目录

广东教育出版社两本必修教材的版权页、目录和正文均可在国家中小学智慧教育平台的公开预览中核验。六本选择性必修教材也有同一版完整书目和可读页。上海科技教育出版社另有同社十册书目：前八册可读国家平台原页，两本选修可读出版社公开的书目、书介及项目目录。平台所列学科名是“信息技术”。本项目按 2025 年修订课程标准登记为“信息科技”，教材首版、重印与课标修订年份分别记录。

国家平台教材目录版本为 `493379552`，四个分片共 3,565 条。以十个模块名查书目，找到 48 条高中信息技术记录，全在第 101 分片。人教中图版、沪科教版、粤教版、浙教版、教科版、华东师大版各收必修 2 册、选择性必修 6 册。这个目录版本中未检出两本普通选修。[国家平台教材目录第 101 分片](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/part_101.json) · [湖南省教育厅教材用书目录](https://jyt.hunan.gov.cn/jyt/sjyt/xxgk/zcfg/gfxwj/202306/t20230627_1101106.html) · [上海科技教育出版社十册书目](https://www.sste.com/index.php/Tsub2.html?materials=2&orderway=desc)

## 粤教版八册的版本和可读页

下表的版次、印次和 ISBN 取自每一册国家平台公开版权页。目录定位使用书上印刷页码，链接中的图片序号是阅读器页序。两本必修的目录均在阅读页 6–9，第一章从阅读页 10（印刷第 1 页）开始。

| 模块与书名 | 版次与印次 | ISBN | 核到的目录与正文内容 | 国家平台证据 |
| --- | --- | --- | --- | --- |
| 必修 1《数据与计算》 | 2019 年 7 月第 1 版，2025 年 12 月第 14 次印刷 | 978-7-5548-2529-7 | 印刷第 5 页起讲数据特征，第 7 页起讲编码。后续可定位到第 48 页的算法描述、第 63 页起的程序设计、第 97 页起的数据处理与可视化、第 125 页起的人工智能。正文样页用多媒体作品安排数据采集和转换任务。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=513c3028-a60e-49c1-94a4-a6f3e442d445&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/3.jpg) · [目录一](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/6.jpg) · [目录二](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/7.jpg) · [目录三](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/8.jpg) · [目录四](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/9.jpg) · [正文例页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/513c3028-a60e-49c1-94a4-a6f3e442d445.t/zh-CN/1772437686538/transcode/image/12.jpg) |
| 必修 2《信息系统与社会》 | 2019 年 7 月第 1 版，2025 年 7 月第 13 次印刷 | 978-7-5548-2530-3 | 印刷第 1、29、57、87、111 页依次进入信息社会、系统组成与功能、网络组建、软件与应用、安全风险防范。正文样页说明怎样调查信息技术发展及其影响。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=427544e3-c3cf-429d-a7c8-ec5b9870c60d&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/3.jpg) · [目录一](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/6.jpg) · [目录二](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/7.jpg) · [目录三](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/8.jpg) · [目录四](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/9.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/427544e3-c3cf-429d-a7c8-ec5b9870c60d.t/zh-CN/1754905524908/transcode/image/12.jpg) |
| 选择性必修 1《数据与数据结构》 | 2019 年 12 月第 1 版，2022 年 12 月第 7 次印刷 | 978-7-5548-3027-7 | 目录从数据抽象进入顺序存储和链式存储，第 27 页起比较存储方式，第 107 页起讨论数据结构应用。正文样页以超市业务记录组织调查。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=ac0519aa-efbd-4ce8-b054-4965ec070377&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/3.jpg) · [目录一](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/6.jpg) · [目录二](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/7.jpg) · [目录三](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/8.jpg) · [目录四](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/9.jpg) · [正文例页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/12.jpg) |
| 选择性必修 2《网络基础》 | 2019 年 12 月第 1 版，2025 年 7 月第 12 次印刷 | 978-7-5548-3029-1 | 目录列出网络传输介质、设备与协议，印刷第 31 页起讨论网络组建和维护。正文样页要求观察校园网络的布局和设备。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=73d77674-3313-490c-a1ab-b6c764000e0e&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/3.jpg) · [目录一](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/6.jpg) · [目录二](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/7.jpg) · [目录三](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/8.jpg) · [目录四](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/9.jpg) · [正文例页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/73d77674-3313-490c-a1ab-b6c764000e0e.t/zh-CN/1754905524084/transcode/image/12.jpg) |
| 选择性必修 3《数据管理与分析》 | 2019 年 12 月第 1 版，2022 年 12 月第 7 次印刷 | 978-7-5548-3030-7 | 印刷第 23 页起进入需求分析与数据建模，第 38 页涉及关系数据模型，第 93 页进入数据处理。正文样页围绕学生膳食、运动的调查说明管理和分析任务。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=1db9db10-6807-4f35-a905-34b21ce4e4dc&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/3.jpg) · [目录一](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/6.jpg) · [目录二](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/7.jpg) · [目录三](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/8.jpg) · [目录四](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/9.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/12.jpg) |
| 选择性必修 4《人工智能初步》 | 2019 年 12 月第 1 版，2022 年 12 月第 7 次印刷 | 978-7-5548-3031-4 | 目录从人工智能概念和发展进入开发工具与启发式搜索，并列有应用实例。正文样页用翻译设备的演进组织调查。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=0e91ba88-beee-487b-b7da-c563a095daad&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/3.jpg) · [目录一](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/6.jpg) · [目录二](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/7.jpg) · [目录三](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/8.jpg) · [目录四](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/9.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e91ba88-beee-487b-b7da-c563a095daad.t/zh-CN/1688377942404/transcode/image/12.jpg) |
| 选择性必修 5《三维设计与创意》 | 2019 年 12 月第 1 版，2022 年 12 月第 7 次印刷 | 978-7-5548-3032-1 | 目录比较视觉设计和工业设计工具，接着安排作品赏析、应用影响与发展方向。正文样页以教育中的三维技术组织调查。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=c520b3d8-46db-43b5-947d-abb2f931acec&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/3.jpg) · [目录一](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/6.jpg) · [目录二](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/7.jpg) · [目录三](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/8.jpg) · [目录四](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/9.jpg) · [正文例页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/c520b3d8-46db-43b5-947d-abb2f931acec.t/zh-CN/1688378260189/transcode/image/12.jpg) |
| 选择性必修 6《开源硬件项目设计》 | 2019 年 12 月第 1 版，2022 年 12 月第 7 次印刷 | 978-7-5548-3033-8 | 目录从开源硬件的特征、发展和开发平台入手。正文样页列出辨认常用器件、理解平台与公开资料的学习活动。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=5e526aef-38db-4da6-b21a-89daa1ab0e4a&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/3.jpg) · [目录一](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/6.jpg) · [目录二](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/7.jpg) · [目录三](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/8.jpg) · [目录四](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/9.jpg) · [正文例页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5e526aef-38db-4da6-b21a-89daa1ab0e4a.t/zh-CN/1688378112924/transcode/image/12.jpg) |

## 沪科教版十个模块

上海科技教育出版社的八册国家平台正文与粤教版独立编排。下表列出的页码来自对应册目录，项目位置不能跨出版社沿用。前八册表中已核到编写人员页、目录页及正文样页。两本选修使用出版社图书详情，出版时间和 ISBN 可查，详情页没有填入版次与印次。

| 模块与书名 | 核验到的项目或内容 | 出处 |
| --- | --- | --- |
| 必修 1《数据与计算》 | 印刷第 69 页起讨论算法与程序设计，项目五借助洗衣流程说明算法控制结构；正文另见林地观测数据的活动。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=ace1b038-475b-4852-aecc-0ae8f2bd1b8f&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ace1b038-475b-4852-aecc-0ae8f2bd1b8f.t/zh-CN/1772437672031/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ace1b038-475b-4852-aecc-0ae8f2bd1b8f.t/zh-CN/1772437672031/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ace1b038-475b-4852-aecc-0ae8f2bd1b8f.t/zh-CN/1772437672031/transcode/image/10.jpg) |
| 必修 2《信息系统与社会》 | 印刷第 73 页的家庭系统网络项目包括测试环节，第 84 页进入智能花卉养护。正文以信息技术发展影响引入调查。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=8a1f197c-c148-4d49-a12c-75d2777171ad&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8a1f197c-c148-4d49-a12c-75d2777171ad.t/zh-CN/1772437677736/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8a1f197c-c148-4d49-a12c-75d2777171ad.t/zh-CN/1772437677736/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/8a1f197c-c148-4d49-a12c-75d2777171ad.t/zh-CN/1772437677736/transcode/image/10.jpg) |
| 选择性必修 1《数据与数据结构》 | 印刷第 64 页的文本编辑任务对应字符串操作；正文从气象数据的采集和处理引入。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=a9b4af5a-f005-479b-a5b2-ab2524954488&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/10.jpg) |
| 选择性必修 2《网络基础》 | 以家庭存储项目组织单元挑战，目录标注印刷第 68 页。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=b6a6c300-e688-4169-af20-c93dd70e3f0e&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/10.jpg) |
| 选择性必修 3《数据管理与分析》 | 数据库设计单元用年级作业评价数据库进行综合检验，目录标注印刷第 50 页。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=d5166e6c-cc89-40c2-b3de-6944a180eeda&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d5166e6c-cc89-40c2-b3de-6944a180eeda.t/zh-CN/1772437676914/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d5166e6c-cc89-40c2-b3de-6944a180eeda.t/zh-CN/1772437676914/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d5166e6c-cc89-40c2-b3de-6944a180eeda.t/zh-CN/1772437676914/transcode/image/10.jpg) |
| 选择性必修 4《人工智能初步》 | 智能车障碍物识别项目引入神经网络与深度学习，目录标注印刷第 70 页。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=752f8cd6-ca7e-402a-8f86-8c2186914b37&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/752f8cd6-ca7e-402a-8f86-8c2186914b37.t/zh-CN/1772437674397/transcode/image/3.jpg) · [目录](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/752f8cd6-ca7e-402a-8f86-8c2186914b37.t/zh-CN/1772437674397/transcode/image/7.jpg) · [正文例页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/752f8cd6-ca7e-402a-8f86-8c2186914b37.t/zh-CN/1772437674397/transcode/image/10.jpg) |
| 选择性必修 5《三维设计与创意》 | 印刷第 59 页进入三维动画的设计与创意，目录与正文可分别查阅。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=2e76340f-034a-40a9-8e3a-c14d68e8f3b5&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2e76340f-034a-40a9-8e3a-c14d68e8f3b5.t/zh-CN/1772437673680/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2e76340f-034a-40a9-8e3a-c14d68e8f3b5.t/zh-CN/1772437673680/transcode/image/7.jpg) · [正文例页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/2e76340f-034a-40a9-8e3a-c14d68e8f3b5.t/zh-CN/1772437673680/transcode/image/10.jpg) |
| 选择性必修 6《开源硬件项目设计》 | 印刷第 74 页的模型项目把测得数据与执行装置联系起来。 | [阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=a7c6605b-4247-4562-9506-7e30022b488e&catalogType=tchMaterial&subCatalog=tchMaterial) · [编写人员](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a7c6605b-4247-4562-9506-7e30022b488e.t/zh-CN/1772437672806/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a7c6605b-4247-4562-9506-7e30022b488e.t/zh-CN/1772437672806/transcode/image/7.jpg) · [正文例页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a7c6605b-4247-4562-9506-7e30022b488e.t/zh-CN/1772437672806/transcode/image/10.jpg) |
| 选修 1《算法初步》 | 郑骏主编，2022 年 9 月出版，ISBN 978-7-5428-7825-0。出版社目录列出五个单元，可核到以求最大公因数表达算法、二叉树遍历、动态规划以及时间与空间复杂度的项目；目录网页没有给出印刷页码。 | [出版社公开目录](https://www.sste.com/index.php/books1/2979.html) |
| 选修 2《移动应用设计》 | 郑骏主编，2020 年 10 月出版，ISBN 978-7-5428-7141-1。出版社目录列出四个单元，印刷第 30 页起有图形化开发环境项目，第 81 页起有数据存取项目，第 105 页起进入信息安全。 | [出版社公开目录](https://www.sste.com/books1/2388.html) |

本次核验可以支持上述书籍、版本、目录和样页位置。国家平台八册以公开课本页为依据，两本普通选修的证据到出版社的目录层级。粤教版版权页显示的是 2019 年首版教材，后续印次与课标于 2025 年修订是不同事件。新增的生成式人工智能等内容应另依据现行课标和具体教材页核实。


## 可用于知识点筛选的教材定位

126 个高中信息科技知识点均可按教材章节筛选，且各有至少一处正文或活动可查。共登记 471 条定位，包括 397 条正文或活动和 74 条目录。下表按知识点所属模块统计。一个知识点可以在不同版本、册次、课名或活动名下出现多次。分册覆盖表按版本、册次和知识点去重，两表计数口径不同。

[R757 高三算法与移动应用](../../handoff/R757/README.md)为算法初步增加三处正文定位，依次是清华大学出版社样章第 13 页、普林斯顿大学讲义第 20 页和斯坦福大学讲义第 6 页。移动应用设计的五组题沿用原来的阅读材料和课内题号。

[R754 三组高三复习](../../handoff/R754/README.md#背包与二叉树)增加沪科教版《选择性必修1 数据与数据结构》第 88、89 页和《必修2 信息系统与社会》第 37 页。普通选修国内同册的证据仍为出版社目录。粤教《数据与计算》和沪科教《数据管理与分析》另有 [27 项逐页选练](information-technology-senior-data-practice.md)，每组同时登记具体任务和原课名。

| 模块 | 知识点 | 已有教材定位 | 正文定位 | 目录定位 |
| --- | ---: | ---: | ---: | ---: |
| 数据与计算 | 13 | 13 | 40 | 5 |
| 信息系统与社会 | 13 | 13 | 37 | 10 |
| 数据与数据结构 | 12 | 12 | 47 | 11 |
| 网络基础 | 15 | 15 | 38 | 8 |
| 数据管理与分析 | 15 | 15 | 55 | 14 |
| 人工智能初步 | 8 | 8 | 24 | 3 |
| 三维设计与创意 | 11 | 11 | 28 | 6 |
| 开源硬件项目设计 | 10 | 10 | 30 | 7 |
| 算法初步 | 14 | 14 | 48 | 7 |
| 移动应用设计 | 15 | 15 | 50 | 3 |
| 合计 | 126 | 126 | 397 | 74 |

| 教材版本或补充读本 | 定位数 |
| --- | ---: |
| Antti Laaksonen 信息学奥赛拓展读本 | 4 |
| Lyra Logan 教材配套练习解答册（境外补充） | 2 |
| College Board 2015 年 AP 计算机科学原理课程指南（教师用） | 1 |
| Mobile CSP 高中计算机科学教师配套讲义 | 1 |
| Runestone Academy 高中计算机科学补充读本 | 9 |
| 义务教育信息科技教学指南（国家平台） | 2 |
| 人教A版普通高中课程标准实验教科书（历史版跨科） | 2 |
| 人教B版普通高中数学 | 2 |
| 人教中图版普通高中信息技术 | 72 |
| 人教版普通高中通用技术 | 2 |
| 华东师大版普通高中信息技术 | 15 |
| 吴邦一高中程序设计选修参考讲义（台北市立景美女中公开） | 6 |
| 沪科教版普通高中信息技术 | 160 |
| 沪科教版普通高中课程标准实验教科书（应吉康主编） | 1 |
| 浙教版普通高中信息技术 | 8 |
| 清华大学出版社创客教育读本 | 1 |
| 清华大学出版社高中补充读本 | 4 |
| 清华大学出版社（高三信息技术拓展阅读） | 1 |
| 普林斯顿大学课程讲义（高三信息技术拓展阅读） | 1 |
| 斯坦福大学课程讲义（高三信息技术拓展阅读） | 1 |
| 粤教版普通高中信息技术 | 176 |

[逐点教材数据](../subjects/information-technology-senior.json)列有印刷页或在线教材小节。`reference` 定位原页，`reader` 进入整册或课程。未指定单一年级的历史教材和竞赛读本沿用知识点的建议年级筛选。正文条目标明教材直接演示的操作，原创迁移题另给业务条件或数字。

## 粤教版选择性必修 1《数据与数据结构》逐页练习

选择高中、高二、粤教版普通高中信息技术和《选择性必修1 数据与数据结构》。本册已登记的15个知识点均配有同页基础题和迁移题。下列16个活动共用32道不同的题。4个算法知识点的建议年级为高三，也可在高二本册按原课名或活动名练习。

| 印刷页 | 原课 | 学习任务 |
| --- | --- | --- |
| [10](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/19.jpg) | 1.1.3 数据的价值和意义 | 判断持续更新的数据怎样支持多项服务 |
| [13](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/22.jpg) | 1.2.2 分析数据之间的关系 | 从目标查询选取字段并确定记录的先后关系 |
| [14](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/23.jpg) | 1.2.2 分析数据之间的关系 | 从唯一前驱与多向联系选择树或图 |
| [21](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/30.jpg) | 1.3.2 数据类型 | 由字段含义确定取值范围和可用操作 |
| [48](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/57.jpg) | 2.3.3 链表的基本操作 | 在前驱和后继之间插入并检查能否删除 |
| [51](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/60.jpg) | 2.4.1 数组与链表 | 区分数组腾位和单链表定位的代价 |
| [57](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/66.jpg) | 本章学业评价 | 按年份归并并保留同键记录 |
| [57](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/66.jpg) | 本章学业评价 · 情境题 | 核验两个子序列有序以后再合并 |
| [68](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/77.jpg) | 3.2.2 字符串的基本操作 | 按起点和长度取子串并修改指定位置 |
| [78](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/87.jpg) | 3.3.3 队列的实现 | 在循环队列中回绕并区分空和满 |
| [97](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/106.jpg) | 4.2.1 用抽象数据类型表示队列 | 在同一流程中分别追踪队头和栈顶 |
| [101](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/110.jpg) | 4.3.3 二叉树的抽象数据类型 | 按二叉树约定区分左右孩子与共享节点 |
| [103](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/112.jpg) | 4.3 用抽象数据类型表示二叉树 | 在中序与后序遍历中确定何时访问根 |
| [112](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/121.jpg) | 5.1.1 迭代 | 先用两项旧值计算新项，再滚动更新 |
| [117](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/126.jpg) | 5.2.2 二分查找 | 用闭区间更新二分查找的边界 |
| [126](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac0519aa-efbd-4ce8-b054-4965ec070377.t/zh-CN/1688378223646/transcode/image/135.jpg) | 5.3.3 快速排序 | 排除已就位的基准并缩小两个子区间 |

第57页的期刊归并保留同年的两本刊物；练习中另给同键左右段的先后约定，用以判断稳定性。按步骤判断题目结果能检验方法，程序运行及项目成品仍由课堂记录。

## 沪科教版选择性必修 1《数据与数据结构》逐页练习

选择高中、高二、沪科教版普通高中信息技术和《选择性必修1 数据与数据结构》。本节补齐 12 处同册原页题组，每组有基础题和迁移题，共 24 道不同题。
核验版本为2022年7月第1版、2025年12月第8次印刷，ISBN 978-7-5428-7732-1。表中印刷页比国家平台图序少7，题中新增的数字和记录用于纸面追踪。

| 教材印刷页 | 选练活动 | 书页依据 |
| --- | --- | --- |
| [第 5 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/12.jpg) | 沿气象记录追踪数据如何被加工并供各方使用 | 印刷第5页把气象观测、公众与行业需求、以及图1-5的生活气象指数放在一起，说明同一批观测可加工为多项服务。中断情境为题设。 |
| [第 21 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/28.jpg) | 区分记录的先后关系与存储位置 | 印刷第21页用表2-2演示连续地址如何表达记录的先后，并用讨论和后继地址说明数据的逻辑关系可以另行保存。 |
| [第 23 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/30.jpg) | 按字段的含义决定能否相加或只用于识别 | 印刷第23页用班级人数、学生成绩和姓名区分整数、实数及字符串，并把数据类型所允许的操作与取值集合相联系。 |
| [第 58 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/65.jpg) | 按队列取旧记录，按栈撤消最近操作 | 该项目扉页由当期目录明确标为印刷第58页，正文对照队列先进先出与栈后进先出，并用图3-6示意文本撤消。 |
| [第 67 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/74.jpg) | 按起点、长度和匹配规则处理连续子串 | 印刷第67页上半部安排按起点和长度删除若干字符，下半部的图3-17演示在表格中查找指定完整文字。 |
| [第 89 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/96.jpg) | 先检查组合的重量上限，再比较总价值 | 印刷第89页给出载重上限和多个物品的重量、价值。图4-12以放入或跳过物品为分支，题组用纸面候选组合比较约束和目标。 |
| [第 93 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/100.jpg) | 把下一条记录插入已排好的部分并保留同键次序 | 印刷第93页图5-2展示怎样从待处理部分取下一条记录，逐项后移较大项，并用星号区分两个同销量数据。题组检验保留两条同键记录的先后。 |
| [第 102 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/109.jpg) | 合并有序段时保住同键记录的原顺序 | 印刷第102页用两个同为二等奖的记录演示按等级排序可能改变相对次序。练习给出逐次取较小首项的合并规则，迁移本页的稳定性判据。 |
| [第 108 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/115.jpg) | 在迭代和递归写法中追踪同一个二分候选区间 | 印刷第108页活动9.2给出闭区间二分查找的上下界和迭代流程，讨论有序前提以及数组存放方式。递归写法的比较是题组迁移。 |
| [第 108 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/115.jpg) | 用候选区间收窄和判空解释查找退出 | 印刷第108页活动9.2流程图区分区间仍有候选、命中返回和区间为空返回失败，允许用纸笔记录每轮区间变化。 |
| [第 118 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/125.jpg) | 分别统计检查次数和输入之外的临时存储 | 印刷第118页把随数据量变化的执行次数与所需存储分别度量，举常量和线性关系。题目把输入之外的临时存储指定为统计口径。 |
| [第 119 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a9b4af5a-f005-479b-a5b2-ab2524954488.t/zh-CN/1772437676076/transcode/image/126.jpg) | 依靠子树的键顺序排除无关分支 | 印刷第119页给出二叉查找树左右子树的严格键顺序，图5-16逐步用比较确定左走或右走，题组据此区分普通二叉树与查找树。 |

## 沪科教版选择性必修 2《网络基础》逐页练习

选择高中、高二、沪科教版普通高中信息技术和《选择性必修2 网络基础》。本节补齐 7 处同册原页题组，每组有基础题和迁移题，共 14 道不同题。
原书为2022年7月第1版、2026年8月第9次印刷，ISBN 978-7-5428-7733-8。表中印刷页比国家平台图序少7。题设的网络图、记录和装置均为纸面实例。

| 教材印刷页 | 选练活动 | 书页依据 |
| --- | --- | --- |
| [第 15 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/22.jpg) | 按静态拓扑图和连接状态判断仍相连的端点 | 印刷第15页图1-9比较总线、星形和环形的连接关系，并说明星形各端点通过中央结点连接。题中只读给定维护状态。 |
| [第 17 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/24.jpg) | 按给定距离和干扰条件比较传输介质 | 印刷第17页对照双绞线、同轴电缆、光纤和无线介质的性质。活动2.3把设备、距离、速率和对干扰的敏感程度分列。 |
| [第 50 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/57.jpg) | 从纸面状态表区分终端问题和共享服务状态 | 印刷第50页活动5.1以同一终端可用一种通信服务但无法浏览网页的现象，要求分看连接、配置与观察依据。图2-8标明终端与各连接环节，题组仅使用题设的已知状态。 |
| [第 63 页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/70.jpg) | 按有效期和离线用途区分在线链接与已保存副本 | 印刷第63页比较普通邮件附件和云附件。图2-25区分预览与下载，正文说明云端下载链接一般设有时限。 |
| [第 77 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/84.jpg) | 把传输保护与保存后的文件保护对应到数据所处环节 | 印刷第77页先叙述重要信息在传输时可得到保护，并另行讨论文档及移动存储设备的保护。题组用环节表标记各项措施的适用对象。 |
| [第 77 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/84.jpg) | 区分设备静态加密和交付副本自身的保护 | 印刷第77页把对文档文件的保护与活动7.3的移动存储设备保护分别介绍。题组沿原件到副本的流转换位判断受保护对象。 |
| [第 116 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/b6a6c300-e688-4169-af20-c93dd70e3f0e.t/zh-CN/1787291659932/transcode/image/123.jpg) | 分辨近场触发的单次事件和连续更新的服务 | 印刷第116页从短距离通信说明近场交互，并用图4-17的贴近打印机案例展示一次触发。连续更新、时间戳和设备读数是题设。 |

## 粤教版选择性必修 3《数据管理与分析》逐页练习

选择高中、高二、粤教版普通高中信息技术和《选择性必修3 数据管理与分析》。本节补齐 8 处同册原页题组，每组有基础题和迁移题，共 16 道不同题。
核验版本为2019年12月第1版、2022年12月第7次印刷，ISBN 978-7-5548-3030-7。印刷页比国家平台图序少9。题中数据和表格为自编课堂材料。

| 教材印刷页 | 选练活动 | 书页依据 |
| --- | --- | --- |
| [第 28 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/37.jpg) | 把借阅需求写成可以用样例核对的规则 | 本页分别从用户与设计者角度调查对象、角色与所需功能。 |
| [第 37 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/46.jpg) | 给表格、标记记录和自由文本选择整理方式 | 原页以文档、图片和带编码说明的记录比较不同数据的组织形式。 |
| [第 43 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/52.jpg) | 用关联表记录一次报名对应的两方 | 原页用两个实体的关键字和联系属性组成新表，表达实体之间的联系。 |
| [第 73 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/82.jpg) | 先筛选记录，再按组核对统计结果 | 本页列出查询中的目标列、行条件、分组和排序子句。 |
| [第 78 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/87.jpg) | 按纸面版本日志判断能恢复到哪一天 | 原页比较完全、增量和差异备份的覆盖范围及恢复需要的记录。 |
| [第 95 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/104.jpg) | 用原始记录判断偏离值要不要改 | 原页指出异常值可能正是有意义的发现，处理前需检查来源。 |
| [第 103 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/112.jpg) | 用相同构成比较两组活动完成率 | 原页按学校与类别列出人数和组内平均值。原创题用两个难度层的完成记录比较不同构成。 |
| [第 107 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/1db9db10-6807-4f35-a905-34b21ce4e4dc.t/zh-CN/1688378019345/transcode/image/116.jpg) | 区分从资料中发现特点和检验预先提出的判断 | 原页区别探索性与验证性分析，并比较分组、平均和交叉分析的用途。 |

## 项目三中的接口数据流

沪科教版《开源硬件项目设计》印刷第 35 页用图 2-10 和串口说明呈现一次测距读数的输入、运算和输出。物理高三跨学科选练先要求从采集盒数据流中认出接口，再给出传输与运算两段耗时，让学生判断应优先比较哪一段。两段耗时是迁移题提供的数据。[印刷第 35 页的国家平台原图](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/a7c6605b-4247-4562-9506-7e30022b488e.t/zh-CN/1772437672806/transcode/image/42.jpg)

## 并行运算与一次任务的等待时间

沪科教版《人工智能初步》第16页用可并行的矩阵运算说明处理器与任务的关系。物理高二跨学科选练先辨认可并行的任务，再用同模型的题给数据区分整体处理量与一次响应时间。 [本册印刷第16页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/752f8cd6-ca7e-402a-8f86-8c2186914b37.t/zh-CN/1772437674397/transcode/image/23.jpg)

## GCSE 计算机系统中的存储器读写

英国国家计算教育中心手册第9页的自测题说明存储器数据寄存器的作用。物理高三选练要求在纸面模型里追踪两次读写，分别找访问的位置和传送的数值。 [印刷第 9 页](https://static.teachcomputing.org/CS_Accelerator_handbook.pdf#page=9)
