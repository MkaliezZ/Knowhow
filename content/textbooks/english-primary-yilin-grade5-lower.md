# 译林版小学英语五年级下册在架版原页与诊断

依据教育部 2013 年审定、译林出版社 2014 年 11 月第 2 版、2025 年 12 月第 12 次印刷，ISBN `978-7-5447-2495-1`。正文和附录的书影序号比印刷页码大 3。题证对照义务教育英语 2025 年修订课标。 [国家平台阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=d3324da8-fe96-4a0d-9259-e60794e27491&catalogType=tchMaterial&subCatalog=tchMaterial) · [审核封面](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d3324da8-fe96-4a0d-9259-e60794e27491.t/zh-CN/1772437816145/transcode/image/1.jpg) · [版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d3324da8-fe96-4a0d-9259-e60794e27491.t/zh-CN/1772437816145/transcode/image/3.jpg)

| 栏目 | 印刷页 | 入口 | 主要证据 |
| --- | --- | ---: | --- |
| Unit 1 Cinderella | 6–15 | 11 | 情节和物件证据、Why 和 Because、童话选读、dr |
| Unit 2 How do you come to school? | 16–25 | 11 | 通学方式、住处、Do 和 Does、调查和 tr |
| Unit 3 Asking the way | 26–35 | 11 | 问路与换乘、图上指路、英美卫生间标识、sh |
| Unit 4 Seeing the doctor | 36–45 | 11 | 在角色对话中记录不适和明确安排、should、温标和 ch |
| Project 1 Around our city | 46–47 | 4 | 绘制地图、标记设施、介绍上学路线和公共场所路线 |
| Unit 5 Helping our parents | 48–57 | 11 | 按时段核对家务、进行时、动作描述和 ing 听辨 |
| Unit 6 In the kitchen | 58–67 | 12 | 进行时一般疑问句、食材数量、饮食图注和 qu |
| Unit 7 Chinese festivals | 68–77 | 11 | 节庆月份、习俗和食品、月份缩写、th 的 /θ/ |
| Unit 8 Birthdays | 78–87 | 12 | 生日和活动日期、序数位置、生日卡和 th 的 /ð/ |
| Project 2 My important days | 88–89 | 4 | 访问记录、写图注与展示重要日子 |
| Learning tips | 90–91 | 8 | 短剧、交通工具、问路短语、动词搭配、ing 拼写、动作游戏、节日、生日写作 |
| 分单元词表与 A–Z | 92–98 | 306 | 153 个用法从两套词表进入同一题组 |
| 两套项目模板 | 99、101 | 2 | 城区图和重要日子图文卡的独立制作 |

全册 414 个入口关联 71 个知识点、19 项现行课标和 522 道去重诊断题。其中 320 道为本册原创题，202 道复用已核对的同义项或同用途题组。每个入口有基础题、迁移题与课堂观察方法。26 段合成音频覆盖八个语音栏目、两个歌曲栏目的原创节奏口令，以及就诊角色对话、家务和生日日期的听辨。 [入口与题号](english-primary-yilin-grade5-lower.json) · [原创音频脚本](../audio/AUDIO-SOURCES.md#译林版小学英语五年级下册)

新增 11 个知识点和 16 条辅助关系，其中 3 条跨学科。学生可先用科学课的温度计读数核对英文温标，用数学课的月历确定生日的具体日，再用英语序数表达。读懂固定位置的英文提示后，可继续练习初中的排序与位置。 [先修关系](../subjects/english-links.json)

印刷第 92–94 页分单元词表分别有 47、51、55 个条目。第 95–98 页 A–Z 索引按实际印刷行分别为 37、38、38、39 项。第 96 页的一行 `game` 对应第六单元的比赛和第八单元的游戏，按两种用法分别选练。每个附录入口保留本册出处 `source_unit`。双索引的 153 个用法中，101 个复用既有题组，52 个配新题组。 [单元词表起始页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d3324da8-fe96-4a0d-9259-e60794e27491.t/zh-CN/1772437816145/transcode/image/95.jpg) · [A–Z 起始页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/d3324da8-fe96-4a0d-9259-e60794e27491.t/zh-CN/1772437816145/transcode/image/98.jpg)

## 教材接口

`GET /api/practice/english-primary-yilin-grade5-lower` 返回版本、册次、印刷页、题号、课标和课堂证据。发起两题诊断时，将返回的 `edition`、`volume` 和 `lessons[].section` 填入 `scope.edition`、`scope.volume` 和 `scope.unit`，并设置 `subject` 为 `英语`、`band` 为 `小学`、`grade` 为 `5`。独立朗读、角色扮演、地图和图文卡作品可结合课堂观察记录验收。

本机通过 742 次 HTTP 请求。108 个入口分别完成答对和答错路径，共 394 次选择题作答及 38 次短文本作答。26 段音频均验证完整与分段读取，16 条新增关系可从两端查询。上一版写入的 3 个未完成五上会话可继续答题。

补齐词表后通过 2,578 次本机 HTTP 请求。414 个入口均完成答对和答错路径，共 1,422 次选择题作答和 234 次短文本作答。3 个由正文版本写入的五下未完成会话可继续答题。
