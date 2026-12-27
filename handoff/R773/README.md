# R773 · 调查边界与原文对读

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R773/Knowhow-R773-handoff.zip) · [原件与课标](review.csv) · [全科原册待核清单](remaining.csv)

新增 **3 组 6 道原创题**。每组含基础题和迁移题，均挂在已有知识点和课标条目下。地理共 6,983 题，高中思想政治共 544 题。英语和数学未改动。

## 课堂选练

1. 解压后打开教师卷 `index.html`，点“调查区叠图”。分别看 1048 号和 1814 号，预测将两张图叠在一起后哪些线会重合。点“两条叠加”，再点“放大东侧”，检查预测。
2. 点“返回教师卷”进入 V055。点“重置筛选”恢复三组题，也可搜“高三”或组号。作答后点“核对所选”，展开单题的解析查看理由。打印时每组一页。
3. 学生只需 `student` 文件夹。题干、选项和打印答题区可离线使用。叠图、解析和 `teacher/answers.csv` 留给教师。原件与课标的外部链接需联网。

| 组号 | 年级与要求 | 材料定位 | 课标印刷页 / PDF 页 | 原登记 |
| --- | --- | --- | --- | --- |
| [V055](data.json) | 高三地理 · 选修 4 环境保护 4.6 | 作者图层记录 1048、1814 | 21 / 24 | 原刊待核 |
| [V069](pages.json) | 高一思想政治 · 必修 3 政治与法治 1.2 | 2022 年党章总纲第 16 页 | 18 / 21 | 补齐同版 |
| [V078](alternates.json) | 高三思想政治 · 选修 1 财经与生活 3.3 | 欧盟公报 L 237/45 | 34 / 37 | 基金会原版待核 |

## 地理调查的外接框

[原论文](https://doi.org/10.1111/gcb.17408)列出的支撑数据中，Evan Parker 的 [Species Studied Geography，2024 年第 1 版](https://doi.org/10.6084/m9.figshare.26122111.v1)含 1,919 条记录，8 条没有图形。按文件顺序从 1 计数。490 条记录的经纬度极值逐一相同，其中 391 条与第 1048 条的多边形编码相同，99 条与第 1814 条相同。两种边界分别有 445 和 424 个点，均含闭合点。

[课堂示意图数据](outline.json)保留极值和东侧局部线段，全景简化为 54 和 50 个点。用它比较调查范围，不能据此计算面积或推算物种迁移。迁移题里的山脊是模拟情境。另核了 [2023 年公开的图层](https://doi.org/10.6084/m9.figshare.22044812)，两个发布日期不代表同一调查的两期观测。原始文件校验值、读取方法与比较结果见[调查记录](survey.json)。

## 两种印本的处理

- **V069**　共产党员网的[网页全文](https://www.12371.cn/special/zggcdzc/zggcdzcqw/)和[同版 PDF](https://download.12371.cn/wenjian/2022/11/1/djcbesddz.pdf#page=16)均为 2022 年 10 月 22 日通过的修订本。去除空白与页脚后，从总纲首段至最后一条共 20,413 个字符，含标点，47 页逐页吻合。对读页脚 001、016 和 019，区分组织性质、宗旨和党员要求。[逐页记录](charter.json)保留正文偏移及摘要值。
- **V078**　用[欧盟 2023 年公报](https://publications.europa.eu/resource/cellar/882e51fa-5c06-11ee-9220-01aa75ed71a1.0006.01/DOC_1#page=45)第 18(b)、20(a) 段核对模拟收付款。第 18–20 段跨第 45–46 页，和[英国 2024 年采纳版第 8–9 页](https://media.endorsement-board.uk/documents/IAS_7_-_Statement_of_Cash_Flows_2024.pdf#page=8)规范化后相同。两份采纳文本的页码仅适用于各自版本。[对照记录](ias.json)保留基金会原网页及版本差异。

## 仍需查找的原件

[待核记录](remaining.json)由 152 处降至 **151 处**，涉及 9 科、82 个版本与册次组合、143 个知识点。理科 92 处中，31 处登记课标，48 处登记网页，1 处登记数据。其余 12 处优先查找下列原页。

- V020–V029　上海科技教育出版社《算法初步》《移动应用设计》两册的版权页及对应项目正文。已有[目录和三版课标对照](../R772/README.md)。
- V055　地理论文原刊版面。作者数据和[摘要](https://pubs.usgs.gov/publication/70256048#abstract)可独立核实，仍需原刊图文。
- V205　人教版 2005 年《宇宙与地球》图 2.28 所在整页。[桌面与移动端核查](tide.json)共比对 14 个网页，图像文件名中的 59 无法证明印刷页码。

## 可供对读的报纸原页

以下三份报纸均已核对版面。每个链接都指向 PDF 的第一张，印刷版次见表。三份报道与原登记材料来源有别，均未冲抵原页。

| 登记号 | 印刷版次 | 课堂核查 |
| --- | --- | --- |
| V038 | [香港文匯報 2025 年 5 月 6 日第 1 版](https://dw-media.tkww.hk/epaper/wwp-os/20250506/ph-p1-0506.pdf#page=1) | 右下方报道引述新华社，又合并了其他消息。比较[5 月 4 日原公告](https://www.mfa.gov.cn/wjdt_674879/sjxw_674887/202505/t20250504_11615424.shtml#News_Body_Txt_A)的发布时间、标题和发布机构。 |
| V146 | [生活报 2024 年 12 月 14 日第 02 版](http://epaper.hljnews.cn/shb/pc/att/202412/14/bd8593d1-0078-477b-89ba-21d26e8ee81c.pdf#page=1) | 左侧版面分别记述 3,000 块石碑、列入名单的 2,805 人和 195 块无名石碑。区分名单人数和石碑数量。 |
| V146 | [黑龙江日报 2024 年 12 月 14 日第 3 版](http://epaper.hljnews.cn/hljrb/pc/att/202412/14/8d1149e7-cb76-4c81-9786-697fd31e7d07.pdf#page=1) | 左下方报道提及 3,000 块石碑和特别展的 2,082 件材料。与[原登记报道](https://wlt.hlj.gov.cn/wlt/c114165/202412/c00_31793121.shtml)分别核对统计对象。 |

## 复核

在仓库根目录运行以下命令。构建脚本默认比对交付物，加 `--write` 可重建两张表和 ZIP。原件测试可通过 `R773_EVIDENCE` 指定核查时保存的文件目录，具体文件名见各测试。浏览器交互测试需 Node.js 和 jsdom。公开包只含练习、示意图与核查记录。

```sh
python3 -B handoff/R773/build.py
python3 -B -m unittest discover -s tests -p 'test_r773*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r773_sessions.py target/release/jenny-knowledge
```
