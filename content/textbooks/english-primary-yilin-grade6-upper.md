# 译林版小学英语六年级上册新版原页与诊断

依据译林出版社 2026 年 7 月第 1 版、第 1 次印刷，ISBN `978-7-5753-1340-7`。平台书影序号比印刷页码大 1。题证对照义务教育英语 2025 年修订课标。 [国家平台阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=32d2e60a-be5a-4c1c-92d6-8b99e00f6db3&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/7.jpg)

| 栏目 | 印刷页 | 入口 | 主要诊断内容 |
| --- | --- | ---: | --- |
| Unit 1 Try your best | 8–19 | 17 | 面对困难、匹配故事证据、过去式、ee |
| Unit 2 Honesty | 20–31 | 17 | 如实说明并补救、过去肯定与否定问答、日记、ea |
| Unit 3 Great people | 32–43 | 17 | 榜样行动、人物时间线、过去时疑问句、ar |
| Unit 4 Getting together | 44–55 | 18 | 重阳与家庭庆祝、较大序数、日期、感谢卡、er |
| Project 1 A better me | 56–57 | 4 | 个人品质事例、人物资料卡和可复查的成长报告 |
| Unit 5 Keeping our city clean | 58–69 | 17 | 叙述清洁行动、捡跑、will 陈述句、ir |
| Unit 6 Going green | 70–81 | 17 | 节约、地球一小时、will 问答、or |
| Unit 7 Old things, new life | 82–93 | 17 | 旧材料与成品部件、再用再生、感叹句、ur |
| Unit 8 Then and now | 94–105 | 17 | 同一对象今昔对照、访谈、两种时态及意群 |
| Project 2 A better home | 106–107 | 4 | 清洁、节约、旧物再用和主题演讲 |
| Learning tips | 108–109 | 8 | 积极练习、时间词、年份与日期、捡跑、节电、赞赏和技术条件 |
| 分单元词表与 A–Z | 110–116 | 316 | 158 个用法可从两套词表进入同一题组 |
| 附录专名 | 116 | 14 | 人物、故事名称、历史时期与环保纪念活动 |

全册 483 个入口，关联 86 个知识点、24 项现行课标和 650 道去重诊断题，其中原创 470 道、复用 180 道。正文、项目及学习提示有 153 个入口。原有八个单元各 17 项编号活动保留，Unit 4 另增 1 项原页选练；原编号活动包含每个导入、卡通、故事、语法和巩固编号活动，以及两个语音活动与自评。两项项目各 A–D，学习提示按八个单元逐条登记。60 段原创听辨覆盖语音、导入和巩固类听力，课堂演唱可独立观察。 [入口与题号](english-primary-yilin-grade6-upper.json) · [原创音频脚本](../audio/AUDIO-SOURCES.md#译林版小学英语六年级上册)

新增 12 个知识点和 20 条辅助关系，含 6 条跨学科。学生可从语文的日记记录练到使用英语过去时叙事，从艺术课的材料和连接观察练到说明旧物作品的部件，从科学的用电与废纸再生练到英语节约行动和材料处理说明。 [先修关系](../subjects/english-links.json)

分单元词表第 110–112 页分别有 49、55、54 项。A–Z 第 113–116 页分别有 44、44、48、22 项。两套词表中的 158 个用法保留正文出处 `first_printed_page` 和核心词标记 `unit_core`，其中核心词项 71 个。附录另有 14 个专名。新写 68 个词项与 14 个专名的双题，另外 90 个词项复用经语境核对的题组。将第 10 页的 `last`（上一个的）和第 75 页的 `last`（持续）分别选练，`colour` 配英美两种拼写的情境题。 [分单元词表](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/111.jpg) · [A–Z](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/114.jpg) · [专名](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/117.jpg)

## 教材接口

`GET /api/practice/english-primary-yilin-grade6-upper` 返回版本、册次、印刷页、活动标签、题号、课标和课堂证据。发起两题诊断时，将 `edition`、`volume` 和 `lessons[].section` 分别填入 `scope.edition`、`scope.volume` 和 `scope.unit`，`subject` 填 `英语`、`band` 填 `小学`、`grade` 填 `6`。口头交流、实作和独立写作按入口列出的课堂证据观察。

本机通过 1,082 次 HTTP 请求。152 个入口分别完成答对和答错路径，共 580 次选择题与 28 次短文本作答。60 段音频核验了完整和分段读取，20 条新关系均从两端查询。词表版五下留下的 3 个未完成会话可继续答题。

接入双词表和专名后，本机通过 3,062 次 HTTP 请求。482 个入口均实测答对和答错路径，共 1,584 次选择题与 344 次短文本作答。60 段音频再次通过完整和分段读取，20 条新关系均从两端查到。六上正文版留下的 3 个未完成会话可继续答题。

## 第46页：节名、日期与个人计划分栏

原 Cartoon time A 的历法与人物计划题、两个词表入口保持原样。新增一个独立选练，先从短语中选出节日名称，再把原页农历日期与原创个人计划放进英文日历的不同栏目。两题均为选择题，只在本页精确入口出现，不进入既有默认题池。正文仍指向[印刷第46页](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/47.jpg)。

正式审定版名和此前登记的“三年级起点·新教材”版名都可进入同一原页题组，实际活动只计1项。本轮关闭的是后者原有1处册次缺口；正式索引增加1个可达目标，不另计旧缺口关闭。两条辅助关系分别连接英语日期表达与语文节日图文中的具体活动提取。纸面判断通过不等于学生已完成真实送礼、家务或制作活动。
