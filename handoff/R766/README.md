# R766 · 材料能证明什么

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R766/Knowhow-R766-handoff.zip) · [教材与课标对照表](review.csv) · [理科原件索引](sources.csv) · [全科原册待核清单](remaining.csv)

4 组新练习，每组 1 道基础题和 1 道迁移题。全科原册待核从 170 处降至 167 处，涉及 158 个知识点。3 组有同册依据，另 1 组用期刊补充阅读。英语和数学未改动。

## 发卷与查证

1. 解压后打开 `index.html`，按用书年级选题，展开看题目、答案和原页依据。单独发送 `student` 文件夹即可让学生离线练习。答案另存于 `teacher/answers.csv`。
2. 全选打印时师生各 4 页。用书年级选 10 年级，或清空后把复习年级选为 12 年级，都能打印两页《经济与社会》的练习。这两个知识点在高三选修课复习。
3. 打开 `sources.html`，在“选练范围”选“本轮补入”。V134 和 V143 原先指向不同的网页，现在共用同一组期刊阅读题。可离线检索全部 92 条记录和题号。原件链接需联网，往期题目可按来源版本查找。

| 组号 | 用书年级 | 原页 | 对应课标印刷页 | 要学生分清什么 |
| --- | ---: | --- | --- | --- |
| V008 | 6 | [沪教版五四学制《体育与健康》第 30 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/f862b68f-fbfc-90d1-e6f7-ab93f48513b0.t/zh-CN/1754905628320/transcode/image/35.jpg)，平台第 35 图 | [水平三长拳，第 81 页](../../content/standards/physical-education.md) | 原表比较南拳与太极拳的审美特征。长拳展示按题中班级约定分项观察。 |
| V093 | 10 | [《经济与社会》第 46 页](https://jks-ai.bdfz.net/pdf/e36cf7c0-c787-4b34-ba7a-84a78baac331#page=51)，PDF 第 51 页 | [财经与生活 3.2，第 33 页](../../content/standards/politics.md) | 教材列举财产性收入。按另给的模拟账单核对同一日期能取出的点数。 |
| V096 | 10 | [《经济与社会》第 8 页](https://jks-ai.bdfz.net/pdf/e36cf7c0-c787-4b34-ba7a-84a78baac331#page=13)，PDF 第 13 页 | [财经与生活 3.3，第 34 页](../../content/standards/politics.md) | 利润总额和现金收付分别需要哪些记录？题目另给预收款及确认条件。 |
| V134、V143 | 11 | [《PLOS Biology》e2001438 第 4 页图 1](https://journals.plos.org/plosbiology/article/file?id=10.1371/journal.pbio.2001438&type=printable#page=4)，PDF 第 4 页 | [科学思维水平 1，第 75 页](../../content/standards/biology.md) | 按图例和纵轴读出文章篇数。多篇报道可能沿用同一份记录，不能据此推算独立核查的次数。 |

[同册依据](pages.json)和[期刊依据](alternates.json)分别记录页脚、电子文件页序、原件链接、文件摘要和题设范围。期刊的印刷页只用于本篇论文。原来的 [V134](https://www.cellosaurus.org/CVCL_1906) 和 [V143](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/cell-culture) 网页都没有可核实的固定印刷页。

## 五科原件进度

| 学科 | 原登记待核 | 已有对读材料 |
| --- | ---: | ---: |
| 科学 | 33 | 33 |
| 地理 | 27 | 27 |
| 信息科技 | 15 | 15 |
| 生物 | 13 | 13 |
| 化学 | 4 | 4 |
| 合计 | 92 | 92 |

92 处对应 88 组不同的练习。V015 与 V029、V038 与 V043、V134 与 V143、V205 与 V206 各共用一组。选“共用题组”可查这 8 条登记。

原登记包含 48 处未见分页的网页、31 处课标补充、11 处目录或索引、1 处待核图页和 1 处观测数据。仍需核查的同版正文包括[《宇宙与地球》图 2.28](../R765/tide.json)、[《算法初步》](https://www.sste.com/index.php/books1/2979.html)和[《移动应用设计》](https://www.sste.com/books1/2388.html)。[原始清单](remaining.json)保留原登记次序和待核理由。

[福建省教育厅用书目录第 94 页](https://jyt.fujian.gov.cn/xxgk/zywj/202005/W020200522336411089579.pdf#page=94)列有人教版和中国地图出版社两个版本的《宇宙与地球》选修 1。同名书查图时须核对出版社。第 94 页属于目录，不能用来确定 V205 所在教材的印刷页，也不能据此判断印次。

## 本地复核

在仓库根目录运行以下命令。`build.py` 默认比对压缩包和三张 CSV 表，添加 `--write` 可重建。原件缓存不随包分发。设置 `R766_EVIDENCE` 可复验原始下载文件的 SHA-256，所需路径见[体育和生物测试](../../tests/test_r766_workbook.py)与[思想政治测试](../../tests/test_r766_politics.py)。

```sh
python3 -B handoff/R766/build.py
python3 -B -m unittest discover -s tests -p 'test_r766*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r766_sessions.py target/release/jenny-knowledge
```
