# R650 · 名册与正负数

## 课堂选练

- **三年级英语**。出示一份三人小组的英文名册，请学生听教师读出号码，或者直接读题，指出对应的人。再给一张按姓名排序的运动会检录卡，让学生从姓名反查号码。学生若按行数猜答案，请他用手指沿同一行从编号移到姓名。两题均为纸面选练，没有新增音频。
- **七年级数学**。根据巡查日志中一条向南的记录，推断向北的量怎样写。迁移题换用下降为正的升降台，检查学生能否从样例还原方向约定。若答成两次位移之差，请学生标出哪条是符号示例、哪条才是本次记录。

## 逐页证据

人教大同版英语三上，ISBN 978-7-5233-0033-6，2024 年 8 月第 1 版。三次印刷的版权页分别标明印次。下列链接均为 Starter A 印刷第 2 页、国家平台第 7 图，名册用英文数词、姓名和头像帮助学生辨认人物。三份原图 SHA-256 均为 `9284d7430b1f4f72371b3857cd31d3fc79d2e58dee6cea6853c7eb47a92d3d72`。三条记录共用两题，本次核对只涉及这项活动。

| 2024 年 8 月第 1 印 | 2025 年 8 月第 2 印 | 2026 年 8 月第 3 印 |
|---|---|---|
| [第 7 图](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f38f12ef-f856-54dc-0064-af0a6441a88b.t/zh-CN/1750313199705/transcode/image/7.jpg) | [第 7 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/85abe93c-f91e-0b0a-0afa-ebe2655e03a0.t/zh-CN/1759025261071/transcode/image/7.jpg) | [第 7 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/be006a8b-9219-af51-5af4-659a04a2baae.t/zh-CN/1787989283688/transcode/image/7.jpg) |

[英语课标印刷第 25 页，PDF 第 28 页](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=28)表 15 一级理解性技能第 3 项要求学生按任务提取并梳理信息。

冀教版数学七上，河北教育出版社，2024 年审核通过。[印刷第 3 页，国家平台第 8 图](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/bd6e3358-ba9e-455d-8042-53a9780287da.t/zh-CN/1787023098892/transcode/image/8.jpg)图 1.1-2 与页下表格涉及收支、气温、方向等相反意义的量。原图 SHA-256 为 `e24686a7a4c8c7ba204a67d17a96efbc3ad993ceb5d8d01480a9ba6eb94103f1`。[数学课标印刷第 54 页，PDF 第 57 页](https://tiesto-math.com/standard-2025.pdf#page=57)第四学段有理数第 ① 项涉及负数的意义。

## 目录核查

[平台目录版本信息](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json)仍为 493379552。将版本文件和它列出的四个分片按原文件名放入同一目录，执行 `python3.13 -B tests/verify_smartedu_catalog.py <目录> <新文件.csv>`。逐个编号核对书名及五项标签，结果见 [catalog-review.csv](catalog-review.csv)。按资源编号与 [原始清单](../../content/textbooks/smartedu-core-493379552.csv) 关联书名。平台提供单位取自 provider_list，出版单位仍须核对版权页。101 组共 227 个编号共享学科、学段、版本、年级、册次和提供单位。分组仅用于安排复核顺序，不合并记录。

从图谱包 review/smartedu.csv 筛选“同编号知识点数”为零的记录，剩余英语 328、数学 153、地理图册 61、生物学 41、物理 39、地理 35、化学 19、道德与法治 3、思想政治 1。最后两科的四条均为学生读本，需与教科书分开。review/textbooks.csv 的 21 条原页缺口继续单列。PEP 英语六下尚未取得新版正文，不用旧版、试教稿或课件代替。

## 在本次提交上复核

输出目录应为空。原包可在最后一步加 `--exact` 核对 SHA-256。重建包按内容核对，ZIP 时间戳可变。

```sh
python3.13 -B -m unittest discover -s tests
python3.13 -B tests/audit_core.py --head HEAD --enforce
mkdir -p target/R650-rebuild
python3.13 -B tests/export_core_nine.py . target/R650-rebuild/Knowhow-R650-core-nine.zip
python3.13 -B tests/export_core_practice.py . target/R650-rebuild/Knowhow-R650-practice.zip
python3.13 -B handoff/R650/verify.py target/R650-rebuild
```

## 回归检查

[人教版数学四下第 75 页第 7 题](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/aa00ab9d-b343-4542-b16d-9c3900b3444b.t/zh-CN/1772437369798/transcode/image/80.jpg)要求学生按轮次比较累计得分。题库中的同分处理顺序是原创规则。单元仍按教材归入“小数的加法和减法”，章节标明原创迁移练习。旧版与 2011 课标两个目录名引用同源原页和同一组题。

Rust 只读目录测试复用一次载入的图谱，需修改内容的测试仍各自构建。原页练习允许同一页有追加题，首两题须依次为基础题与迁移题，载入时逐题校验知识点、题号去重和非预览属性。一上数学按页复习仍须每页恰好一组。

沪教版九上原页专练和同页原创迁移题分别计数，迁移题必须能回查同单元同页的原页专练。R517 补充的三条概念参考页须与原有原创拓展题号一致，仍保留 36 组、72 道独立原创题。

## 下一批已核实的来源

四册《习近平新时代中国特色社会主义思想学生读本》按[教育部公布的分册安排](https://www.moe.gov.cn/jyb_xwfb/s5147/202110/t20211011_571186.html)核对年级。[青岛西海岸新区 2026 年用书文件第 2 页](https://www.xihaian.gov.cn/zwgk/bmgk/jyty/gkml/gsgg/202609/P020260702490965049785.pdf#page=2)列出了当地的上学期安排。平台四条记录的提供单位均为人民教育出版社。初中、高中两册版权页列明人民出版社出版发行，选练时应分别记录。

| 分册 | 年级 | 版权页 | 出版单位和版本信息 |
|---|---|---|---|
| 小学低年级 | 三年级 | [平台第 3 图](https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/4e249fec-bc76-4efa-94dc-64117a8e662b.t/zh-CN/1787022986075/transcode/image/3.jpg) | 人民教育出版社，未见版次 |
| 小学高年级 | 五年级 | [平台第 3 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/34cf9a26-a2c3-4b4c-9a45-3d3999d5e072.t/zh-CN/1787022986684/transcode/image/3.jpg) | 人民教育出版社，未见版次 |
| 初中 | 八年级 | [平台第 4 图](https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets/0e2eee03-e1cd-4b1a-9816-f1f558fd2bce.t/zh-CN/1787023646256/transcode/image/4.jpg) | 人民出版社，2021 年 7 月第 1 版，ISBN 978-7-01-023532-5 |
| 高中 | 高一 | [平台第 4 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/ac2acabd-ec0a-47be-bf73-b7e64a9cf856.t/zh-CN/1787023680641/transcode/image/4.jpg) | 人民出版社，2021 年 7 月第 1 版，ISBN 978-7-01-023531-8 |

中图版地理七上（王民主编），[版权页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/808cddb1-7e8d-4902-8440-3331fb7b04ba.t/zh-CN/1787023051136/transcode/image/4.jpg)为中国地图出版社 2024 年 6 月第 1 版，ISBN 978-7-5204-4103-2。[印刷第 6 页，平台第 10 图](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/808cddb1-7e8d-4902-8440-3331fb7b04ba.t/zh-CN/1787023051136/transcode/image/10.jpg)标明行星图不按真实比例绘制。可考查学生能否区分图中可读出的行星顺序与不能直接量取的距离。以上五条仍保留在待配题清单中。
