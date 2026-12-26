# R745 · 分册原页核查与选练

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R745/Knowhow-R745-handoff.zip) · [逐项核查表](review.csv) · [已配题的 9 处](pages.json) · [待核的 218 处](remaining.json)

本次从 [R740 的 227 处缺口](../R740/remaining.json)出发，核查了其他学科 192 处，另只读核对一至九年级数学和英语的 21 处。高中数学 14 处沿用原记录。**9 处补齐同一版本、同一册次、同一页支持的基础题和迁移题**，其中 12 道题新增，6 道复用。数学、英语的主库、题目、课标和关联均未改动。最新正式下载仍为 [R744](https://github.com/MkaliezZ/Knowhow/releases/tag/R744)。

## 直接使用

1. 解压练习包。只分发 `student` 文件夹。打开 `student/index.html`，按教材年级、学科或组号筛选。可离线作答，也可按组打印。页面不含答案，不自动判分。
2. 教师在 `teacher/原页与答案.csv` 查题干、选项、答案、讲解、课标和题设边界。按组号与学生页对应。V017、V099、V144 的教材年级比知识点主年级高一年，课堂使用以教材年级为准。
3. 在 `teacher/分册核查.csv` 搜索原来的 V 编号。`teacher/出处.csv` 单列书页、课标、网页及对照版本。缺少文件摘要的记录不能据此确认原件。网络链接供查证，包内不分发教材扫描件。

[科学教师选练表](science/README.md)另列 31 个原来只登记课标的知识点。打开 `teacher/科学选练.html` 可在其他教材中查找共 62 道题和 3 幅配图。25 组有一条共同课标登记，6 组仅按知识点对照。表格与打印件含答案。另有[六年级潮位观测](tides/README.md)，用 73 条逐时记录识别反复涨落。

## 本次配题的原页

| 组号 | 教材年级 | 学科与册次 | 印刷页 | 文件页或图序 | 课堂核对重点 |
|---|---|---|---:|---|---|
| V203 | 四 | 科学 · 人教/鄂教四上 | 11 | [PDF 16](https://jks-ai.bdfz.net/pdf/dc128ba8-658e-4b17-bdc9-f1de1b81d211#page=16) | 六个萌发阶段能否证明种子摆向对根尖方向没有影响 |
| V202 | 六 | 科学 · 人教/鄂教六上 | 69 | [PDF 74](https://jks-ai.bdfz.net/pdf/6782eaa6-91c5-4dd7-925e-a8be66aff00e#page=74) | 地表面积和水量分别以什么为整体 |
| V017 | 八 | 信息科技 · 物联网实践与探索教学指南 | 145 | [平台图 146](https://basic.smartedu.cn/tchMaterial/detail?contentType=thematic_course&contentId=167cf7ca-4827-0c39-aa65-e338569f9e46&catalogType=tchMaterial&subCatalog=tchMaterial) | 哪些人能收到文件，哪些人有条件读到原内容 |
| V144 | 十二 | 生物 · FDA 消费者图解 | 1 | [PDF 1](https://www.fda.gov/media/135274/download?attachment#page=1) | 苹果切面颜色可以支持什么结论 |
| V099 | 十一 | 思想政治 · 选择性必修 2《法律与生活》 | 40 | [PDF 45](https://jks-ai.bdfz.net/pdf/acc5bf16-92b5-47c7-b57b-b7f4eb5f2199#page=45) | 电梯安装报价是否计入邻楼受到的影响 |
| V082 | 十二 | 思想政治 · 康德《纯粹理性批判》第二版导言 | 41 | [PDF 63](https://aakashl.com/wp-content/uploads/2024/07/kant-first-critique-kemp-smith.pdf#page=63) | 经验作为起点，能否证明它是全部来源 |
| V107 | 十二 | 思想政治 · 《马克思恩格斯选集》英文本卷一 | 13 | [第二印 PDF 10](https://www.marxists.org/archive/marx/works/sw/progress-publishers/sw-v1.pdf#page=10) | 直观、人的活动与实践检验 |
| V215 | 十至十二 | 艺术 · 沪教必修 1《艺术与生活》 | 33 | PDF 38 | 透视线索与展出位置能分别解释什么 |
| V216 | 十至十二 | 艺术 · 沪教必修 2《艺术与文化》上册 | 46 | PDF 51 | 八卦图式、山势、村落布局和排水推断 |

[逐组证据](pages.json)收录每一组的原页直达链接、课标依据、书页与文件页、文件 SHA-256、主年级、教材年级和两道题号。V082、V107、V144 沿用原题。各题新增的课堂条件由题干给出。

- V203 的原图没有比较六种初始摆法。V202 的面积分布图和空表由学生依题意绘制，不据教材推算淡水储量。
- V017 的指南给出内容保护成立的条件。代转人、接收人和凭据交接均为题设。其余 8 组已核对应课标原页。V017 核对了[修订版转录](https://www.kebiao.org/standards/IT-S4-IN-04)及 2022 年原件，2025 年修订本原页仍待复核。
- V144 只将 [FDA 网页的苹果段](https://www.fda.gov/food/agricultural-biotechnology/gmo-crops-animal-food-and-beyond)对应到图解右侧 APPLE 栏。V099 的评分办法由题目另设。
- V082 的[课程摘选](https://web.stanford.edu/class/history34q/readings/Kant/CritiquePreface.html#selection2)标出 P 041，与 1929 年英译本书影的上栏及分界相合。V107 的[原网页](https://www.marxists.org/archive/marx/works/1845/theses/theses.htm)列 1969 年版，实际核了 1973 年第二印和 [1976 年第三印](https://michaelharrison.org.uk/wp-content/uploads/2022/04/Marx-Engels-SW-in-three-volumes.-Vol.-1.pdf#page=14)。篇首未排页码，由目录和下一页页眉 14 交叉定位。未见首印，译者署名只据网页。
- V215 左下角的两个数字重叠，核对 PDF 页脚文字对象后确认 33。V216 第三课的俯视图不含实测高程，不能推断雨水必然流向村中心。

## 还缺哪些资料

待核的 **218 处**涉及 11 科、122 个分册组合和 200 个知识点。一处按学科、版本、册次、知识点计数，多个章节或年级重复登记只计一次。某一册缺少同页题组时，其他册的练习仍可使用。

| 核查结果 | 处数 | 下一份有效证据 |
|---|---:|---|
| 网页未见分页 | 84 | 与原文可对读的同版印刷材料 |
| 正文依据不足 | 42 | 能支撑该知识点两种设问的同页图文 |
| 仅课标对照 | 31 | 独立标出真实教材的版本和对应课次 |
| 新版样本未覆盖 | 20 | 新版六下版权页及所需活动正文 |
| 仅目录或索引 | 15 | 可核版次、篇目与页脚的原件 |
| 高中数学沿用原登记 | 14 | 本次范围外，未复核 |
| 学段不符 | 9 | 符合目标学段的同版材料 |
| 原始资料待核 | 1 | V205 书影页脚 |
| 同名异册待核 | 1 | V079 网页与专题汇编的版本和分页关系 |
| 仅观测数据 | 1 | V206 保留站点、时间和数据记录编号 |

**一至九年级的 21 处**仍保留原编号。V109 的 [Ratio Sharing](https://www.mathsisfun.com/numbers/ratio-share.html) 是网页，浏览器打印序号不能当作出版页码。V224–V243 需要人教 PEP 三年级起点六下新版原件。按学段、学科、年级和册次重筛[国家平台目录](https://s-file-2.ykt.cbern.com.cn/zxx/ndrs/resources/tch_material/version/data_version.json)，17 条中唯一的人教版为 2013 年审定本。[新版样本](https://www.yeyulingfeng.com/a/1392731.html)可确认封面、目录、人物页及正文第 2–7 页。[样本核查清单](samples.json)列出版本号、文件地址和摘要。[待核清单](remaining.json)逐项说明还缺什么活动证据。

**生物词条**　V143 已核 [NCI 英文词条](https://www.cancer.gov/publications/dictionaries/cancer-terms/def/cell-culture)及[官方数据](https://webapis.cancer.gov/glossary/v1/Terms/cancer.gov/Patient/en/556412)。词条说明细胞培养的含义和用途，未提供培养物身份的判定依据，也没有印刷页码。

**潮汐资料勘误**　[两条修订记录](corrections.json)保留新旧定位。V205 的[网页图 59](https://www.dljs.net/uploads/allimg/rjxx1/59.jpg)下方是图 2.28，未显示印刷页脚。主库已撤下原来声称的第 60–62 页。V206 采用[站点字段](https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?time,station_name,record_id,uhslc_id,version&record_id=3292&time=2023-06-01T00%3A00%3A00Z)，329 是站号，3292 是 B 段记录编号。两处均保留待核。

## 复建与验收

在仓库根目录使用 Python 3.13 和 Rust 工具链。默认离线比对。重建时先对 `science/build.py` 再对 `build.py` 添加 `--write`。核查原始来源时按各 JSON 中的文件类型比对摘要。压缩包内的课标 PDF 与外层压缩包分别列值。

```sh
python3 -B handoff/R745/science/build.py
python3 -B handoff/R745/tides/check_tides.py
python3 -B handoff/R745/build.py
python3 -B -m unittest discover -s tests -p 'test_r745*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r745_sessions.py target/release/jenny-knowledge
```

离线练习包 SHA-256 为 `cd08aad8d299ffc870d73705863e4e477aa5d48460e55f45a2d0b930750341ef`。
