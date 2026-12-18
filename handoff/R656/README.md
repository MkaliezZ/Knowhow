# R656 · 二年级数学与英语下册选练

从 [R655 候选表](../R655/grade2-candidates.json)逐页核对二年级数学 12 册，另为英语 3 条平台记录各登记一页。共 15 组基础题和迁移题，复用 28 道题，新增 2 道。新增 1 个数学知识点、2 条数学同科关联及 1 条语文关联。

[选练清单](pages.json)以 book 区分平台记录，cover 和 reference 分别指向封面与原页。按 questions 顺序在 student 目录查基础题、迁移题，在 teacher 目录按同一编号查答案。交接包不含教材扫描件。

## 二年级数学

下表所选均为平台第 10 图，括号内是印刷页码。请先按版本、学制和册次选书。课标页码见[数学课标日常修订版](https://tiesto-math.com/standard-2025.pdf)第一学段，具体条款在清单的 section 字段。

| 版本 | 上册任务 | 下册任务 | 课标印刷页（上、下） |
| --- | --- | --- | --- |
| 冀教 | 用角币凑元（5） | 为不同活动选择计时单位（6） | 43、43 |
| 北京 | 估计物品长度再测量（5） | 用不超过总数的最大口诀积试商（4） | 28、19 |
| 苏教 | 从每组同样多理解乘法（2） | 解释量同一张桌子时次数为何不同（3） | 18、28 |
| 西南大学 | 连续减去两笔支出（5） | 把整十数换成几个十再跨百加减（5） | 19、18 |
| 青岛 | 换分类标准后核对总数（3） | 圈完整组并记录余数（3） | 37、19 |
| 青岛五四学制 | 分辨哪些连加可以直接写成乘法（3） | 按档位读靠梁的算珠（3） | 18、18 |

与候选表相比，冀教、北京、西南大学、青岛普通版下册各更换一组题。前两册分别从换算时长、解释竖式中间乘积改为选单位、试商。西南大学版改用第 3 题的整十数口算，迁移题检查能否把卷数还原成张数。青岛版下册先让学生说出圈了几组、剩几个，再解释商和余数。五四学制算盘题与沪教版的单档读数相连，保留学制内选练。

## 英语

三对资源的封面和第 10 图分别查看。新旧记录所选图片的文件指纹均不同，按页内任务匹配。只核对所列活动，未判断其余页面是否一致。

| 版本 | 印刷页 | 选练 | [英语课标](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf) |
| --- | --- | --- | --- |
| 译林七下 | 9 | 对照家庭资料，判断哪些特点有证据 | 表 17 理解性技能 8，PDF 第 30 页 |
| 冀教三下 | 3 | 按姓名记录同伴的食物喜好 | 表 15 理解性技能 3，PDF 第 28 页 |
| 人教 PEP 三下 | 5 | 从介绍中提取人物身份和来源地 | 表 8 语篇类型 4，PDF 第 21 页 |

译林和冀教旧记录的图片服务器与目录不同。两条旧链接各自与目录链接的资源路径一致，分别下载后 SHA-256 也一致。用 comparison 查对照册编号，避免把图片路径里的资源编号当成教材编号。表 8 用于辨认语篇类型，不能据选择题推断学生能独立作口头介绍。

## 复核

在仓库根目录运行以下命令。使用解压后的交接包时，直接用其中的 verify.py 检查原交接 ZIP。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R656/verify.py handoff/R656/Knowhow-R656-handoff.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R656
python3 tests/export_core_nine.py . target/R656/Knowhow-R656-core-nine.zip
python3 tests/export_core_practice.py . target/R656/Knowhow-R656-practice.zip
python3 handoff/R656/verify.py target/R656/Knowhow-R656-core-nine.zip target/R656/Knowhow-R656-practice.zip
python3 tests/export_handoff.py handoff/R656 target/R656/Knowhow-R656-core-nine.zip target/R656/Knowhow-R656-practice.zip target/R656/rebuilt.zip
python3 handoff/R656/verify.py target/R656/rebuilt.zip
```

打包脚本按题号抽取学生题、教师答案和配套媒体，并保留五四学制路线与两份核查表。输出文件必须是新路径。state.json 记录的是本次完整导出的摘要。

目录快照 493379552 的四份分片与 data_version.json 在本地时，可运行 `python3 tests/check_smartedu_previews.py 分片目录`。追加 `--math-images 数学图片目录 --english-images 英语图片目录` 可核对原图指纹。数学沿用 R655 的两批图片。英语需本批封面、原页及对照册原页。用 `资源编号-图序.jpg` 命名，服务器不同的两条旧链接另存为 `对照册编号-10-stored.jpg`。完整导出摘要见 [state.json](state.json)。

## 三年级预核记录

[17 条待配题记录](grade3-review.json)包含 12 册数学和 5 条北京版英语记录。已查看封面和平台第 10 图，尚未完成课标、年级及题号核对，仍列在待核清单中。北京版英语三上第 3 页有两种不同的末项活动标题，三下第 3 页的游戏指令也有差别。请按资源编号复核。

## 后续核查

一、二年级数学共 36 条平台记录都有原页题组，仍需逐单元和课堂核验。目录中 446 条记录已关联知识点，604 条待核，其中数学 126 条、英语 288 条。另有 21 条原页记录待核，两类清单可能重叠。继续查三年级数学和英语，再查其余学科。保留五四学制道法三册 40 课回归检查。
