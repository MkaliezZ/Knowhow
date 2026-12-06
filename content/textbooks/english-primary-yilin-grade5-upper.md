# 译林版小学英语五年级上册原页与诊断

按国家中小学智慧教育平台的修订版书影核对。译林出版社 2026 年 7 月第 1 版、第 1 次印刷，ISBN `978-7-5753-1341-4`。目录和原页分别来自新版书影 7–8 和 9–117，平台书影序号比印刷页码大 1。 [新版封面](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180/transcode/image/1.jpg) · [新版版权页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180/transcode/image/3.jpg) · [新版目录](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180/transcode/image/7.jpg)

国家平台 2026 年 10 月 3 日的公开目录同时指向两套预览。旧书影版权页登记 2014 年第 2 版、2024 年 7 月第 11 次印刷，ISBN `978-7-5447-2931-4`。此清单统一使用新版路径 `06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180`，教学诊断对照义务教育英语 2025 年修订课标。 [国家平台阅读入口](https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=06631d69-0865-4694-baf9-dccf22bff2fd&catalogType=tchMaterial&subCatalog=tchMaterial) · [公开目录数据](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/part_100.json) · [旧书影版权页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/assets_document.t/zh-CN/1725005578348/transcode/image/3.jpg) · [课标题证](../standards/english.json)

## 选练范围

| 栏目 | 印刷页 | 入口 | 主要诊断内容 |
| --- | --- | ---: | --- |
| Unit 1 | 8–19 | 8 | 日常习惯、证据比较、第三人称单数肯定句、词首 `bl` |
| Unit 2 | 20–31 | 7 | 情绪及原因、按顺序复述、第三人称单数否定句、词首 `cl` |
| Unit 3 | 32–43 | 7 | 兴趣与社团、询问爱好、家庭兴趣调查、词首 `br` |
| Unit 4 | 44–55 | 7 | 校园与泳池情境、`should` 与 `shouldn’t`、词首 `gr` |
| Project 1 | 56–57 | 2 | 快乐生活海报的构思与表达 |
| Unit 5 | 58–69 | 8 | 周末活动和频率词、`the UK`、词首 `tr` |
| Unit 6 | 70–81 | 7 | 互助与协商、六尺巷叙事、`Why not`、词首 `dr` |
| Unit 7 | 82–93 | 7 | 单件和成组询价、购物清单与预算、`ing` 词尾 |
| Unit 8 | 94–105 | 7 | 节日介绍与比较、时间介词、词首 `sk`、`sp`、`st` |
| Project 2 | 106–107 | 2 | 构思节日活动并制作邀请卡 |
| Learning tips | 108–109 | 8 | 学习计划、词义、习作提纲、导图、续写、查阅、购物和节日资料 |
| 单元词表与 A–Z | 110–116 | 20 | 10 个优先词项的双索引，两处入口引用同一题组 |
| 附录专名 | 116 | 13 | 3 个人名、10 个节日或节庆时点 |

共 103 个选练入口，关联 29 个知识点、21 项现行课标要求和 186 道原创诊断题。八个语音栏目合计 16 段听辨。第 16 页按第三人称单数的实际用法登记 `do → does`、`go → goes`、`have → has`。本册词表之后是后记，过去式及过去分词的附表题证沿用现行课标与已核教材的独立索引。附录普通词表其余词项、正文栏目内的分活动练习待继续细化。 [新版第 16 页](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/06631d69-0865-4694-baf9-dccf22bff2fd.t/zh-CN/1787282467180/transcode/image/17.jpg) · [题号与课堂证据](english-primary-yilin-grade5-upper.json) · [听辨脚本](../audio/AUDIO-SOURCES.md#译林版小学英语五年级上册)

新增 6 个知识点及 4 条辅助关系，其中 3 条跨学科。先做数量与总价核算、辨别需要和促销条件，可以支撑英语购物计划的说明。先识别共享场所的具体危险，可以支撑英语安全提醒。英文一般现在时的肯定句与 `be` 的主谓一致均用主语的人称和数量确定动词形式。 [先修关系](../subjects/english-links.json)

## 教材接口

`GET /api/practice/english-primary-yilin-grade5-upper` 返回版本、册次、印刷页、题号和课堂观察方法。发起两题诊断时，将返回的 `edition`、`volume` 和 `lessons[].section` 分别填入 `scope.edition`、`scope.volume` 和 `scope.unit`，并设置 `subject` 为 `英语`、`band` 为 `小学`、`grade` 为 `5`。课堂另收集学生独立朗读、实作作品及同伴交流记录。

Windows 本机 1,286 次 HTTP 请求通过。103 个入口分别走完两题全对和两题全错的会话，16 段 WAV 均校验了完整与分段读取，4 条新增关系均从两端查询。四下基线留下的 3 个未完成 SQLite 会话可用开发版续答。
