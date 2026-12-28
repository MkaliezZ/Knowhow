# 站外资料对读 · 高中物理与 WHO 公众信息

这份附录独立于教材练习包。先在[核对表](outside.csv)中查编号或知识点，按“登记网址”定位原文件，按“阅读入口”查相关页面。阅读入口为空时直接用登记网址。查原件需要联网，表内保留原有题号，未新增习题。

| 编号 | 资料 | 登记数 | 其中有题 | 怎样读页码 |
| --- | --- | ---: | ---: | --- |
| P001–P144 | 高中物理课标 | 144 | 72 | 两个发布地址的文件摘要相同。印刷第 35–41 页对应文件第 38–44 页，只用于核对课程要求。 |
| P145–P211 | 物理拓展读物 | 67 | 52 | 55 处能读到书中页码，另外 12 处只标文件页。 |
| W01–W13 | 物理网页 | 13 | 5 | 7 个网址，按小标题、图注或段落查找。 |
| V124、V125、V129、V130 | WHO 公众信息 | 4 | 4 | 3 个网址，保留原登记的问答或正文锚点。 |

表中 228 处登记涉及 66 个知识点。133 处配题按基础、迁移两题的完整组合去重后为 99 组，单题去重后有 187 道。题号空白的行只供阅读。登记索引从 0 开始，同一题对可在不同章节入口出现。用书年级决定选练时查哪一册，主年级指知识点在库中的归属。例如 P001 属九年级知识点，这一条指向十二年级用书的课标。

16 个 PDF 地址中有两份同字节的课标。表中有 199 行列出书中页码，12 行只有 PDF 文件页，另 17 行是网页。跨页的链接打开首个文件页。补充读物按各自版本定位，所有这些页码都不用于给中学教材或无页网页补页。

## 物理课上怎样对读

| 选读 | 课堂提问 | 核对依据 |
| --- | --- | --- |
| [P184](https://assets.openstax.org/oscms-prodcms/media/documents/astronomy-2e_-_WEB.pdf#page=839) 与 [P190](https://peachf.org/images/Science/AstronomyTextOpenStax.pdf#page=824) | 两份《Astronomy 2e》为何不能只用页码互查水星的近日点？ | 对照第 24.3 节。数字版 ISBN 均为 978-1-951693-50-3，同段文字分别在印刷第 821、809 页，对应文件第 839、824 页。再查 P187 与 P196 的图 27.8，印刷页是 925 和 909，图旁正文也有差异。 |
| [W01](https://www.nibib.nih.gov/science-education/science-topics/computed-tomography-ct) 与 [P173](https://www.nibib.nih.gov/sites/default/files/2022-04/Fact-Sheet-Computed-Tomography.pdf#page=1) | 哪一段说明探测器接收穿过物体后的信号？哪一句说明不同材料对射线的阻挡不同？ | 查 How does CT work? 和 What is a CT contrast agent? 的开头。单个方向的透射强弱不能独立确定各层深度。 |
| W06 与 P183 | 目录能确认哪几课讲处理器、主存和辅助存储？哪一处材料能再核对存储器数据寄存器的作用？ | 目录列第 2、4、5 课。另查教师手册第 9 页第 3 题，手册的页码只属于手册。 |
| W07 与 P209 | 距离梯图列出的观测环节，能否同时代表微波背景给出的估计？ | P209 的独立图页显示距离梯的三个环节。微波背景与距离梯的比较要另查 W07 正文。 |

[CT 对照记录](ct.json)区分 2019 年 12 月简报和[官网资料包](https://www.nibib.nih.gov/sites/default/files/2020-09/Science_Topics_Fact_Sheets.zip)内的 `Fact-Sheet-CT-July-2025.pdf`。两份简报均查文件第 1 页，首页未印页码。按记录中的首尾短语归一比对，工作原理段的 470 个字母在网页和两份简报均连续匹配。材料衰减一句的 152 个字母在网页和 2025 年简报匹配，在 2019 年简报中未连续匹配。网址目录年份不能代替题头年月。

## 公众信息怎样核对

[WHO 对照记录](who.json)保存原登记、关联出版物和比对范围。4 条网页与 R797 留存的同址摘要一致，继续保留原有待核状态。

| 编号 | 课堂提问 | 核对依据 |
| --- | --- | --- |
| V124 | 第 3 问中，怎样分开已经知道的事实和仍不确定的部分？能据此断言两篇文字相同吗？ | 与[2018 年读物印刷第 44 页](https://iris.who.int/bitstreams/d638d1f8-68f2-4e78-adba-e4ad5990536d/download#page=41)左上首项对读。规范空白后最长连续相同片段有 281 个字符，首尾仍有改写。 |
| V125 | 第 1 问中的信息交换涉及哪些人？仅凭这一定义能划分法定审核职责吗？ | [2018 年自评表第 22 页](https://extranet.who.int/sph/sites/default/files/document-library/document/WHO-WHE-CPI-2018.16-eng.pdf#page=22)左栏首段的定义相近，个别词形与标点不同，不能由此推出具体权限。 |
| V129 | [2025 年 9 月 25 日消息](https://www.who.int/news/item/25-09-2025-updated-who-dashboard-offers-new-insights-on-antimicrobial-resistance-and-use)中的 141 怎样计数？能推断每年每项指标都有这么多报告方吗？ | 第 2 段统计 2016–2023 年的国家、领地及地区总数。各年份和指标仍要分别核对。可下载的地区资料页与本篇消息分开。 |
| V130 | 固定登记数 50，目标人数从 90 到 110，算出的比例怎样变化？ | [统计读本印刷第 2 页、文件第 9 页](https://cdn.who.int/media/docs/default-source/immunization/immunization-coverage/assessing-improving-accuracy-of-target-population-estimates-immunization-coverage.pdf.pdf?sfvrsn=6a61eef4_1&download=true#page=9)的表 1.1 用假设数说明分母变化。按整百分数取整，结果从约 56% 降至 45%。目录日期为 2022 年，文件封面标 2015 年 11 月修订工作稿。 |

## 本地复核

`python3 -B tests/test_r799_outside.py` 离线核对登记、页码、既有题号和对读关系。持有本次核对的原件时，可在仓库根目录运行 `R799_EVIDENCE="$PWD/target/R799" python3 -B tests/test_r799_outside.py`。表内“校验文件”和两份 JSON 的 `file` 都相对于这个原件目录。校验使用文件原始字节的 SHA-256，正文片段的核法另见 JSON。附录不分发原始文件。
