# 译林版小学英语六年级上册新版原页与诊断

依据译林出版社 2026 年 7 月第 1 版、第 1 次印刷，ISBN `978-7-5753-1340-7`。平台书影序号比印刷页码大 1。题证对照义务教育英语 2025 年修订课标。 [国家平台阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=32d2e60a-be5a-4c1c-92d6-8b99e00f6db3&catalogType=tchMaterial&subCatalog=tchMaterial) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/3.jpg) · [目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/7.jpg)

| 栏目 | 印刷页 | 入口 | 主要诊断内容 |
| --- | --- | ---: | --- |
| Unit 1 Try your best | 8–19 | 17 | 面对困难、匹配故事证据、过去式、ee |
| Unit 2 Honesty | 20–31 | 17 | 如实说明并补救、过去肯定与否定问答、日记、ea |
| Unit 3 Great people | 32–43 | 17 | 榜样行动、人物时间线、过去时疑问句、ar |
| Unit 4 Getting together | 44–55 | 17 | 重阳与家庭庆祝、较大序数、日期、感谢卡、er |
| Project 1 A better me | 56–57 | 4 | 个人品质事例、人物资料卡和可复查的成长报告 |
| Unit 5 Keeping our city clean | 58–69 | 17 | 叙述清洁行动、捡跑、will 陈述句、ir |
| Unit 6 Going green | 70–81 | 17 | 节约、地球一小时、will 问答、or |
| Unit 7 Old things, new life | 82–93 | 17 | 旧材料与成品部件、再用再生、感叹句、ur |
| Unit 8 Then and now | 94–105 | 17 | 同一对象今昔对照、访谈、两种时态及意群 |
| Project 2 A better home | 106–107 | 4 | 清洁、节约、旧物再用和主题演讲 |
| Learning tips | 108–109 | 8 | 积极练习、时间词、年份与日期、捡跑、节电、赞赏和技术条件 |

正文、项目和学习提示共 152 个入口，关联 42 个知识点、21 项现行课标和 304 道原创诊断题。每个入口有基础题、迁移题和课堂观察方法。八个单元各登记 17 项，包含每个导入、卡通、故事、语法和巩固编号活动，以及两个语音活动与自评。两项项目各 A–D，学习提示按八个单元逐条登记。60 段原创听辨覆盖语音、导入和巩固类听力，课堂演唱可独立观察。 [入口与题号](english-primary-yilin-grade6-upper.json) · [原创音频脚本](../audio/AUDIO-SOURCES.md#译林版小学英语六年级上册)

新增 12 个知识点和 20 条辅助关系，含 6 条跨学科。学生可从语文的日记记录练到使用英语过去时叙事，从艺术课的材料和连接观察练到说明旧物作品的部件，从科学的用电与废纸再生练到英语节约行动和材料处理说明。 [先修关系](../subjects/english-links.json)

印刷第 110–116 页的分单元词表和 A–Z 索引已核对为 158 个用法，其中 71 个为单元核心词项。印刷第 116 页专名表另有 14 项。附录逐项题组正在接入。 [分单元词表](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/111.jpg) · [A–Z](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/114.jpg) · [专名](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/32d2e60a-be5a-4c1c-92d6-8b99e00f6db3.t/zh-CN/1787282514003/transcode/image/117.jpg)

## 教材接口

`GET /api/practice/english-primary-yilin-grade6-upper` 返回版本、册次、印刷页、活动标签、题号、课标和课堂证据。发起两题诊断时，将 `edition`、`volume` 和 `lessons[].section` 分别填入 `scope.edition`、`scope.volume` 和 `scope.unit`，`subject` 填 `英语`、`band` 填 `小学`、`grade` 填 `6`。口头交流、实作和独立写作按入口列出的课堂证据观察。

本机通过 1,082 次 HTTP 请求。152 个入口分别完成答对和答错路径，共 580 次选择题与 28 次短文本作答。60 段音频核验了完整和分段读取，20 条新关系均从两端查询。词表版五下留下的 3 个未完成会话可继续答题。
