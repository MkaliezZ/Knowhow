# 生物跨册阅读和章首图版

[逐条登记、原图与题号](biology.json) · [离线复验](biology.py)

5 册共 16 个书页。22 处登记中，6 处只读，16 处保留原配题，共 32 道。这里按登记逐条列出跨册关系和页码依据，书页与 [R798 的初中原件](../R798/folios.csv)及 [R801 的高中原件](../R801/folios.csv)重合，不能再计作新增书页。

## 怎样找高三跨册阅读的原图

每行是同一知识点、同一页的两处登记。整册 PDF 用于阅读，平台书影关联两道题。点击表中数字可直达整册文件页，所有书影原址和题号见 `entries`。这里的 `grade=12` 表示高三选修使用，`book_grade` 表示课本所在年级，`topic_grade` 是知识点主年级。珙桐一行的知识点主年级为高二，其余五行为高三。

| 人教版用书 | 识别本页 | 书上实印 | PDF 页与图号 | 登记下标（只读／有题，从 0 起） |
| --- | --- | ---: | ---: | --- |
| 七上 | 物种学名 | 130 | [139](https://jks-ai.bdfz.net/pdf/405270eb-9f00-4bba-b0f6-da863340625f#page=139) | 1／4 |
| 七下 | 食品安全、“练习与应用” | 89 | [94](https://jks-ai.bdfz.net/pdf/75de4cf4-9cd3-4e70-8844-cb40ad7c318e#page=94) | 1／5 |
| 八上 | 耳和听觉 | 8 | [13](https://jks-ai.bdfz.net/pdf/5a29010d-b2f0-4bf0-9e05-e311168cd929#page=13) | 1／5 |
| 八上 | 免疫程序表 | 48 | [53](https://jks-ai.bdfz.net/pdf/5a29010d-b2f0-4bf0-9e05-e311168cd929#page=53) | 1／3 |
| 八上 | 呼救示意图 | 53 | [58](https://jks-ai.bdfz.net/pdf/5a29010d-b2f0-4bf0-9e05-e311168cd929#page=58) | 1／3 |
| 八下 | “复习与提高”中的珙桐 | 94 | [99](https://jks-ai.bdfz.net/pdf/f4e7eb1c-2a75-4bc5-8fb9-404a108e1b84#page=99) | 3／9 |

12 个原登记网址中，7 个已直接用作初中索引的键，另 5 个对应同页的 2 个 PDF 地址和 3 个图片地址。八上第 58 图的 [r1 书影](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5a29010d-b2f0-4bf0-9e05-e311168cd929.t/zh-CN/1787023040802/transcode/image/58.jpg)与 [r2 书影](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5a29010d-b2f0-4bf0-9e05-e311168cd929.t/zh-CN/1787023040802/transcode/image/58.jpg)的 SHA-256 相同。七下第 94 图和八下第 99 图未显示练习标题的底纹，核版式时请看整册。

## 浙科版《稳态与调节》没有印页码的十面

目录在 PDF [第 7 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=7)和[第 8 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=8)。目录先列章起页，再列第一节起页。两张章首图在书影和整册 PDF 上均看不到印刷页码，文件也没有自定义页标签或章节书签。下表前两个书中页号只表示位置，第二个由页序确定。原登记各自只引一面，因此 `continuation` 为空。

| 章名 | 目录所列章起页 | 第二面页序 | 第一节实印 | 两幅章首图及第一节的 PDF 页 |
| --- | ---: | ---: | ---: | --- |
| 内环境与稳态 | 1 | 2 | 3 | [9](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=9)、10、11 |
| 神经调节 | 17 | 18 | 19 | [25](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=25)、26、27 |
| 体液调节 | 43 | 44 | 45 | [51](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=51)、52、53 |
| 免疫调节 | 69 | 70 | 71 | [77](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=77)、78、79 |
| 植物生命活动的调节 | 95 | 96 | 97 | [103](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=103)、104、105 |

同册还有一处无原件链接的原创拓展。V133 的登记下标 0 和 4 已有[实印第 82 页、PDF 第 90 页](https://jks-ai.bdfz.net/pdf/2c09fb4f-c4cf-4e3c-b3d5-a7f101c8b7f2#page=90)的图 4-10 依据。下标 3 的两道原创题另设资料，图中未提供，仍不标原页，也未计入上表。

## 复核

仓库根目录运行 `python3.13 -B handoff/R808/biology.py`，仅使用标准库，按知识点和登记下标比对题库及两份历史书目、页表。加 `--sources target/R808` 可核对本地 `bio/` 里的 5 份整册和 17 份书影。文件名采用教材编号前八位加 `.pdf` 或 `-图号.jpg`，八上第 58 图默认放 r2，另存 r1 为 `mirror58.jpg`。脚本检查文件摘要，页码可见性按上表逐页目视。
