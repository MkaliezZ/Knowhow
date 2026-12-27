# R778 · 水质图表与财经阅读

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R778/Knowhow-R778-handoff.zip) · [原件与课标](review.csv) · [水质图表](water.json) · [待核清单](remaining.csv)

**新增高三地理和思想政治各 2 题，另收录高一思想政治已有练习 4 题。** 原册待核从 146 处降至 145 处，涉及 9 科、80 个版本与册次组合、138 个知识点。理科仍有 88 处。英语和数学未改动。

## 从两条相同的比例开始

解压后打开 `index.html`，点击“比较流域与湖库”。教师卷可按学科、资料类型或组号筛选，核对答案或打印。只给学生发送 `student` 文件夹。师生卷均可离线练习，访问来源链接需要联网。

1. 选择“珠江流域”和“西南诸河”。2025 年两者的Ⅰ至Ⅲ类断面都占 96.2%。比较劣Ⅴ类的比例，再找出剩下的Ⅳ、Ⅴ类占多少。两个区域的断面总数不一定相同。
2. 选择“滇池”，逐列比较两年营养状态指数和水质类别。把它换成“太湖”，看看两项指标的变化能否互相替代。
3. 返回选练，搜 `V048`。两道题都用全年数据。重点湖库水质评价和营养状态评价分别覆盖 209 和 204 个湖库，不能混用两个分母。

[生态环境部原通报](https://www.mee.gov.cn/ywdt/xwfb/202601/t20260128_1142768.shtml)共核对 8 张图片，包括两份跨图的附表。练习使用[图 2](https://www.mee.gov.cn/ywdt/xwfb/202601/W020260128402069560142.jpg)和[表 1](https://www.mee.gov.cn/ywdt/xwfb/202601/W020260128403870526544.jpg)。图表编号可用于查找原件，V048 仍缺同版印刷页。

## 从哪一页查题

| 组号 | 学习任务 | 练习依据 | 课标印刷页 / PDF 页 |
| --- | --- | --- | --- |
| V048 | 比较水质断面占比和湖库指标 | 原通报图 2、表 1 | 地理选修 4 第 4.3 条，21 / 24 |
| V078 | 用直接法、间接法核对同一组模拟收付 | 2021 年版 IAS 7 第 18 段，A1042 / 8 | 财经与生活第 3.3 条，34 / 37 |
| V065 | 分辨事件时间与地域范围 | 《人民日报海外版》2021 年 6 月 28 日第 11 版 | 中国特色社会主义第 2.1 条，见[对照表](review.csv) |
| V074 | 分开会议决策和工程动工的日期 | 《人民日报海外版》2021 年 6 月 29 日第 4 版 | 中国特色社会主义第 2.3 条，见[对照表](review.csv) |

**V078 补齐的是基金会 IAS 7 原册练习。** 原登记未限定年度，保留[基金会简介](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/)，同册增设[基金会 2021 年版 A 部分第 A1042 页](https://moodle2.units.it/pluginfile.php/855480/mod_resource/content/1/ias-7-statement-of-cash-flows.pdf#page=8)，由的里雅斯特大学提供阅读。第 18(a) 段的列举与简介相同，18(b) 只有一处逗号差异。第 20 段在下一页 A1043。练习只用该版口径，未把网页历史说明中 2024 年的后续修订套入旧版。

[里斯本大学所存文件](https://fenix.iseg.ulisboa.pt/downloadFile/563083097448665/ias-7-statement-of-cash-flows.pdf#page=8)中第 18 至 20 段相同，页脚却为 A1046、A1047。两份 PDF 在合并空白、统一连字符与引号、恢复段号后，所比对的 2,030 个字符与 [R773 的采纳文本](../R773/ias.json)也一致。[逐段核查记录](ias.json)保留两套版面、文件摘要和网页差异。上述页码均未写到网页上。

**两组纪事沿用海外版配题。** 对读[国内版 6 月 28 日第 7 版](https://paper.people.com.cn/rmrb/images/2021-06/28/07/rmrb2021062807.pdf)和[6 月 29 日第 6 版](https://paper.people.com.cn/rmrb/images/2021-06/29/06/rmrb2021062906.pdf)。前两则所核纪事与新华社通稿逐字一致，后一则只有日期连接符不同。V065 未取得原转载页的完整正文，V074 网页为选载。两处均保留待核，详见[版本与段落记录](events.json)。

## 本地复核

在仓库根目录运行以下命令。离线包默认只校验，加 `--write` 可重建。网页交互测试使用 Node.js 和 jsdom，本地原件回放使用 pypdfium2。包内不分发教材、报纸或准则全文。

```sh
python3 -B handoff/R778/build.py
python3 -B -m unittest discover -s tests -p 'test_r778*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r778_sessions.py target/release/jenny-knowledge
```
