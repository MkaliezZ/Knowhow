# R746 · 分册原页与复习年级

[下载离线练习包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R746/Knowhow-R746-handoff.zip) · [核查表](review.csv) · [本次六组](pages.json) · [剩余清单](remaining.json)

从 [R745 待核的 218 处](../R745/remaining.json)中补齐六处。科学和高中思想政治各三组，每组新增一道基础题和一道迁移题。核查表沿用 R740 的 227 个编号，末列标记练习包版本。[R745 的九组](../R745/README.md)保留在原包中。正式版仍为 [R744](https://github.com/MkaliezZ/Knowhow/releases/tag/R744)。

## 怎么用

1. 解压后只向学生分发 `student` 文件夹。用浏览器打开其中的 `index.html`。选“建议复习年级”五年级，会同时出现 V184 和 V190。再选“教材年级”三年级，只剩 V184。点击“清除筛选”恢复全部六组。每组可单独打印，页面不含答案，不自动评分。
2. 教师按组号查 `teacher/原页与答案.csv`。课标登记跟随知识点主年级。教材年级按册次确定，用于程序选题。建议复习年级取两者中较晚者，供安排复习时参考。V184 和 V185 另列较低学段的教学对照。
3. 在 `teacher/分册核查.csv` 按组号查版本和册次，在 `teacher/出处.csv` 分别核对印刷页、PDF 文件页和对照资料。校验值对应源文件，网页内容可能更新。查证外部资料需要联网，包内不含教材扫描件。

## 每组能用原页说明什么

| 组号 | 教材年级 | 主年级 | 印刷页 | PDF 页 | 原页与课堂设问 |
|---|---:|---:|---:|---:|---|
| V185 | 2 | 4 | 44 | 47 | [科学二上《改进小船》](../../content/textbooks/science-pep-hubei-grade2-upper-legacy.md)展示不同船形，要求测试平稳漂浮。纸张用量、装载和折法对照由题目提供。 |
| V184 | 3 | 5 | 51 | 53 | [科学三下《玩小球》](../../content/textbooks/science-pep-hubei-grade3-lower-2019.md)用折线和箭头表示弹跳。甲乙丙是重画的位置示意。只有迁移题另给等时间隔和侧推条件。 |
| V190 | 5 | 4 | 47 | 50 | [科学五上《光的传播》](../../content/textbooks/science-pep-hubei-grade5-upper-legacy.md)比较小孔对齐时能否看到光。传感器和三组读数均为模拟记录，练习排除遮挡对远近比较的影响。 |
| V068 | 10 | 10 | 106 | 109 | [2018 年宪法特刊](../../content/standards/politics.md)第 104 页列出修正沿革，第 106 页序言说明建国前后的历史顺序。展览照片和展签由题目另设。 |
| V097 | 10 | 12 | 104 | 109 | [《政治与法治》](https://jks-ai.bdfz.net/pdf/507cf8b4-327e-41ad-9f6d-babb59f5eef1#page=109)区分程序和结果。用模拟审判比较双方能否回应同一材料，不据此页判断法定回避事由。 |
| V102 | 11 | 11 | 3 | 69 | [《联合国宪章》签署本](https://treaties.un.org/doc/Publication/CTC/uncharter-all-lang.pdf#page=69)中文页脚为“三”。第一、二条涉及宗旨和主权平等，第四条区分安理会推荐与大会决定。 |

V068 的公报镜像与全国人大网原件 SHA-256 相同。V102 只用[修正清单](https://treaties.un.org/Pages/Treaties.aspx?id=1&subid=A&clang=_en)未列为修正对象的三条。[联合国图书馆问答](https://ask.un.org/zh/faq/189945)和[联合国文件 A/CN.4/629 第 66 段](https://documents.un.org/api/symbol/access?l=zh&s=A%2FCN.4%2F629&t=pdf#page=23)仅用于对读，后一份报告的第 23 页不能写成宪章页码。

## 仍待核实的原件

剩余 **212 处**涉及 11 科、118 个版本与册次组合、195 个知识点。计数按学科、版本、册次、知识点去重。84 处是未见同版分页的网页，38 处的正文依据不足，31 处仅有课标，20 处只有新版样本，13 处仅有目录或索引，14 处高中数学沿用原登记，9 处学段不符。另有书影页脚、同名异册、观测数据各一处。

- **一至九年级的 21 处**保持原记录。V109 的 [Ratio Sharing](https://www.mathsisfun.com/numbers/ratio-share.html)可按栏目检索，未见印刷页码。V224–V243 需要人教 PEP 三年级起点六下新版版权页及对应活动原文。[公开样本核对记录](../R745/samples.json)只确认到正文第 2–7 页。配套资源、教辅和单元目录未用来推算活动页。两科主库未改。
- **地理 V036**　[世界气象组织 2017 年版前言](https://cloudatlas.wmo.int/en/foreword-to-the-2017-edition.html)说明旧卷与现行图集的关系。旧卷一[印刷第 48 页](https://cloudatlas.wmo.int/docs/wmo_407_en-v1.pdf#page=72)谈到陆地日变化和海陆风。该页不能作为[现行积云条目](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cumulus.html)的印刷页。
- **地理 V041、V042、V048**　查阅[应急管理部公报](https://www.mem.gov.cn/gk/tzgg/yjglbgg/)2025 年第 12 期及 2026 年第 1–4 期目录，未查到所需的[全国自然灾害情况发布稿](https://www.mem.gov.cn/xw/yjglbgzdt/202601/t20260116_592135.shtml)。[地表水通报](https://www.mee.gov.cn/ywdt/xwfb/202601/t20260128_1142768.shtml)的图表可按网页定位。年度公报与月报均另有统计范围。
- **思想政治 V065**　[《人民日报海外版》2021 年 6 月 28 日第 11 版](https://paper.people.com.cn/rmrbhwb/images/2021-06/28/11/rmrbhwb2021062811.pdf#page=1)与[新华网原稿](https://www.xinhuanet.com/politics/2021-06/28/c_1127603399.htm)可以对读 1949 年和 1956 年的三条纪事。未直接取得原登记网站全文，报纸版号不能回填。见[独立对读记录](compare.json)和包内 `teacher/报刊对读.txt`，所附两道题供课堂讨论，不计入主库 12 道新增题。

## 复建与验收

在仓库根目录使用 Python 3.13 和 Rust 工具链。离线重建沿用 R745 的表格和排版逻辑。给第一条命令加 `--write` 可重写 ZIP 和核查表。服务检查使用临时数据库，实际选择每组的教材年级，在基础题后重启服务，再提交迁移题。

```sh
python3 -B handoff/R746/build.py
python3 -B -m unittest discover -s tests -p 'test_r746*.py'
cargo build --release --locked
target/release/jenny-knowledge check
target/release/jenny-knowledge coverage --enforce
python3 -B tests/check_coverage_tables.py target/release/jenny-knowledge
python3 -B tests/check_r746_sessions.py target/release/jenny-knowledge
python3 -B tests/check_r745_sessions.py target/release/jenny-knowledge
```

离线包 SHA-256 为 `25dbff474f6a3cff01fc2720f09d755fe29db002a3a5898d22629ebe2dded517`。
