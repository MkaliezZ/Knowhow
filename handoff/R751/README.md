# R751 · 高中生物、化学与地理

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R751/Knowhow-R751-handoff.zip) · [逐组核查表](review.csv) · [返回项目首页](../../README.md)

5 组主练各有一道基础题和一道迁移题。生物沿用 2 道原题，化学和地理新增 8 道题。复习卷另选 20 道在库题，每组主练各接一组同科和一组跨科题。

## 课堂使用

1. 教师解压后打开 `index.html`。查 `V132`，请学生分别比较覆盖和枯叶积累指标，再展开原刊说明，区分题设数据和研究依据。
2. 查 `V031`，先圈出反应器边界，再圈出全流程边界，分别判断哪些原料算作投入。点击“打开本组复习卷”，选跨科，讨论回用水能否再次算作新取水。两条[新增关联](links.json)也可从地理知识点进入化学。
3. 给学生只发 `student` 文件夹。用其中的 `index.html` 做主练，`review.html` 选复习题。两页均可离线筛选和打印。需要保留作答时，请在关闭前打印。
4. 教师用 `teacher/answers.csv` 和 `teacher/review-answers.csv` 分卷批阅。复习卷有 16 道单选和 4 道数值题，数值题的单位与允许误差见答案表。复习路径见 `teacher/routes.csv`。

## 版本、页码与课标

| 组号 | 建议复习 | 阅读材料 | 印刷页 | PDF 页 | 课标印刷页 | 学生任务 |
| --- | --- | --- | ---: | ---: | ---: | --- |
| V132 | 高二 | [Ecology 97 卷 9 期](https://doi.org/10.1002/ecy.1460) | 2293 | 1 | 25 | 分开判断两项功能是否接近参照值 |
| V031 | 高三 | 巴格达大学化工原理讲义第 12 章，图 12.3 | 134 | 4 | 53 | 为单程和全流程转化率选择分母 |
| V032 | 高三 | 同章例 12.2，图 E12.2 | 135 | 5 | 53 | 沿图识别反应、分离、外送和回流 |
| V033 | 高三 | [NREL 电网级电池储能问答](https://docs.nlr.gov/docs/fy19osti/74426.pdf#page=2) | 2 | 2 | 59–60 | 同时检查持续功率、所需电量和预留量 |
| V057 | 高三 | [联合国粮农组织蝗灾报告](https://www.fao.org/fileadmin/user_upload/emergencies/docs/Greater%20Horn%20of%20Africa%20and%20Yemen%20%20Desert%20locust%20crisis%20appeal%20%20May%202020.pdf#page=16) | 10 | 16 | 20 | 区分受影响面积、谷物损失、农户数与推算人数 |

高三各组是选修拓展。建议复习年级按课堂任务安排，讲义的大学一年级课程名称保留在资料栏中。课标页码对应各科 2017 年版 2025 年修订本。逐题出处和两题共同对应的条目见[核查表](review.csv)。完整链接、版页依据和文件校验值见包内 `teacher/sources.csv`。

## 哪些原件已经核到

**V132 补齐一处指定来源。** 论文原登记为 [Europe PMC 摘要](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID%3A27859077&resultType=core&format=json)。本次从公开阅读器取得期刊排版的 10 页 PDF，核对题名、11 位作者、卷期、连续页码 2293–2302 及末页 DOI。第 2293 页摘要与索引规范化后 1,472 个字符一致。保留原索引，另附[原刊定位](pages.json)。两道题补登生物学选择性必修 2 内容要求 2.3.1，用虚构数据比较指标，不能引用作论文的实测值。

[勘误记录](https://pubmed.ncbi.nlm.nih.gov/28146611/)另列。[OpenAlex 收录的摘要](https://api.openalex.org/works/W4229565852)指向两位作者同等贡献的致谢说明，未独立核验勘误印刷版面。[证据记录](evidence.json)保留核对方法与文件摘要值。期刊全文可能需要订阅，练习包不附原刊文件。

**其余 4 组使用[另册资料](alternates.json)。** 化学讲义与问答的页号只归相应出版物。地理使用 FAO 报告转述的 2020 年 4 月埃塞俄比亚评估，未独立核实脚注所引的初始调查。报告页号不移给原先的 Locust Watch 问答。

包内 `teacher/originals.csv` 从 227 处原登记逐项追踪，已配齐 27 处，[还待核 200 处](remaining.json)，其中 35 处可用另册选练。一至九年级数学和英语的 [21 处](../R749/priority.json)仍在待核清单，两科题库未改。按册核查时，换一册有题仍须保留原册的缺口。

## 在仓库根目录复核

```sh
python3 -B handoff/R751/routes.py --check
python3 -B handoff/R751/build.py
python3 -B -m unittest discover -s tests -p 'test_r751*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_r751_sessions.py target/release/jenny-knowledge
```

`build.py` 默认逐文件核对练习包和核查表，加 `--write` 可重新生成。此次发布的 ZIP 的 SHA-256 为 `420444bc3b588467c150f15d3cebc193b6193bd20315c6206867c5ede54e0a2a`。

如已取得与[证据记录](evidence.json)相同的原刊 PDF，可另存上方 Europe PMC 和 OpenAlex 两个 JSON 响应，使用安装了 `pypdfium2` 的 Python 在本地比对。此次核验使用 5.13.0。脚本先核文件长度与 SHA-256，再核逐页页码、书目信息、摘要和勘误关联。重新封装的 PDF 即使文字相同也会在文件校验时停止。

```sh
python3 -B handoff/R751/verify_article.py article.pdf europe-pmc.json openalex.json
```
