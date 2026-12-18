# R655 · 一年级数学多版本选练

接续 [R654](../R654/README.md)。本批为 14 条教材记录各定位一页。加上人教、沪教上下册，国家平台目录快照 493379552 中的 18 条一年级数学记录均有原页题组。每册有题可选，后续仍需逐单元核对。

在[逐页清单](pages.json)中按版本、学制和册次查找。先打开 cover 看封面，再用 reference 查看选练原图。questions 依次列出基础题和迁移题。在 student 和 teacher 目录用同一题号配对。交接包不含教材扫描件。

## 逐册对照

页码按印刷页 / 国家平台图序列出。最后一列为[义务教育数学课程标准 2025 年修订本](https://tiesto-math.com/standard-2025.pdf)第一学段的印刷页。题目只检查其中一项能力。

| 教材 | 上册页码及选练 | 下册页码及选练 | 上册、下册课标页 |
| --- | --- | --- | --- |
| 冀教 | 6 / 11，萝卜与小象逐一配对 | 5 / 9，按类别整理图书 | 18、37 |
| 北京 | 6 / 10，配对后比较人数 | 4 / 10，先减到十再减余数 | 18、18 |
| 北师大 | 6 / 11，检查拔河两队人数 | 6 / 10，整条不动只算散块 | 42–43、18 |
| 苏教 | 3 / 10，按报数取物后点数检查 | 3 / 10，拆出一给九凑十 | 12、18 |
| 西南大学 | 5 / 10，理直绳子并对齐一端 | 5 / 10，补齐减法表的一列 | 28、19 |
| 青岛 | 3 / 10，选积木的面盖章 | 3 / 10，由总数和已知部分求另一部分 | 28、19 |
| 青岛五四学制 | 3 / 10，选积木的面盖章 | 3 / 10，九十九添一后连续换珠 | 28、18 |

青岛两种学制的上册第 3 页图片 SHA-256 相同，封面不同。下册同页同图序的图片内容不同，题组各自独立。本批 10 处复用 20 道题，4 处使用 6 道新题，合计 26 道不同的题。新增 3 个知识点，各有一条同科关联和一条语文关联。

课标印刷第 12 页明确，一年级第一学期入学适应期的 20 以内加减法不含退位减法。北京版先减到十和西南大学版减法表均放在下册。上表所引课标页依次可在 PDF 第 15、21、22、31、40、45、46 页复查（按印刷页从小到大排列）。本次 PDF 的 SHA-256 为 `01f4a577f991c4a5c63eaeeed22008c0e99172d0d8771b3636efcacea7e4d601`。

比较绳长时只需实际摆一摆，不要求认读厘米或换算单位。盖章时可让学生先预测，再换一个面试印，记录能否说清印迹为何改变。拔河题只检查约定的人数条件。选择题答对不能代替实际操作和说明。

## 复核

在仓库根目录运行以下命令。解压交接包后，也可直接用其中的 verify.py 检查原交接 ZIP。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R655/verify.py handoff/R655/Knowhow-R655-handoff.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R655
python3 tests/export_core_nine.py . target/R655/Knowhow-R655-core-nine.zip
python3 tests/export_core_practice.py . target/R655/Knowhow-R655-practice.zip
python3 handoff/R655/verify.py target/R655/Knowhow-R655-core-nine.zip target/R655/Knowhow-R655-practice.zip
```

目录原始分片保存在本地时，运行 `python3 tests/check_smartedu_previews.py 目录分片所在目录` 比对封面、原图和图序。将原图按 `资源编号-图序.jpg` 保存后，追加 `--math-images 图片目录` 可分别校验 一年级 14 组及二年级 12 组封面和原图的 SHA-256。完整导出摘要见 [state.json](state.json)。

## 后续核查

[二年级数学候选表](grade2-candidates.json)记录剩余 12 册封面和第 10 图的指纹、观察结果及备选题号。青岛版上册两种学制的图分别讲分类和乘法，下册分别讲有余数的除法和算盘。四页印刷页码均为 3。候选表未写入知识点的教材入口，未计入已覆盖数。重点复查冀教下册选时间单位与换算时长的区别，以及北京下册除法竖式中间乘积的适用范围。

平台 1,050 条记录有 431 条关联知识点，619 条待核，其中数学 138 条、英语 291 条。另有 21 条教材原页记录待复核，可能与平台清单重叠。下一批按 review/smartedu.csv 继续核对二年级数学和英语其他版本，再查其余学科。五四学制道法一上、三下、五下继续保留逐课选练检查。
