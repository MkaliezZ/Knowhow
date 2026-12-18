# R657 · 三年级数学和北京版英语原页选练

接续 [R656 预核清单](../R656/grade3-review.json)。12 条数学和 5 条英语记录均已配题。按题号去重后共 24 道，其中 12 道为本批新题。新增 3 个数学知识点、2 个英语知识点、7 条同科关联和 6 条语文关联。

在[选练清单](pages.json)按学制、版本、册次和资源编号选书。cover 是封面，reference 是本册原图。所有选练图均为国家平台第 10 图，印刷页码分别记录。按 questions 中的基础题和迁移题编号，在 student 和 teacher 目录配对。new 指本批新题，不表示所有教材入口都对应新知识点。

## 数学

括号内为印刷页码。末列列出[数学课标日常修订版](https://tiesto-math.com/standard-2025.pdf)第二学段的印刷页，具体条款见清单。

| 版本 | 上册任务 | 下册任务 | 课标页（上、下） |
| --- | --- | --- | --- |
| 冀教 | 比较克与千克（5） | 从句意区分月份和月亮（6） | 46、46 |
| 北京 | 拆分两位数，分别乘一位数（5） | 解释第二个部分积从十位写起的原因（4） | 22、22 |
| 苏教 | 分清每份价钱与合计金额，先乘后加（2） | 固定两端，比较直路与绕行路线（3） | 22、29 |
| 西南大学 | 固定一个乘数，观察积的变化（5） | 检验沿直线对折能否重合（5） | 22、30 |
| 青岛 | 按十厘米分段，读出几分米几厘米（3） | 根据已知的积推算整十数相乘的结果（3） | 29、22 |
| 青岛五四学制 | 从折纸中找对称轴（3） | 按两个端点给线段命名，排除重复（3） | 30、29 |

北京版上下册共用部分积知识点，分别配题。下册题把十位上的 1 解释为一个十，并要求学生在排椅子的情境里辨认漏算的排数。五四学制上册从正方形与长方形的关系进入折纸活动，下册从角的顶点与直边进入线段命名。选择题只检查判断依据，折纸和测量仍需实际操作。

## 英语

北京版上、下册均为印刷第 3 页。上册 3 条记录保留 Show and tell 与 Make and act 两种活动标题，用同一组题辨认轮流报姓名时的说话人。下册 2 条记录分别保留 Play and talk 和 Play and ask，选练 in 和 on 以及物品位置变化后的回答。

上册对应[英语课标表 15 一级表达性技能第 4 项](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=28)，下册对应[表 11 一级语法知识第 3 项](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=24)。建议让同伴交换角色，再把铅笔从盒内移到盒盖上，观察学生能否独立改变回答。

## 复核与重建

解压后可用包内 verify.py 核验原交接 ZIP。若已保存教材图片，按 `资源编号-图序.jpg` 命名，在核验命令末尾追加 `--images 图片目录`，分别复查封面与选练图指纹。交接包不含教材扫描件。

在仓库根目录运行以下命令。打包脚本需要新的输出路径。完整导出的本次摘要见 [state.json](state.json)。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R657/verify.py handoff/R657/Knowhow-R657-handoff.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R657
python3 tests/export_core_nine.py . target/R657/Knowhow-R657-core-nine.zip
python3 tests/export_core_practice.py . target/R657/Knowhow-R657-practice.zip
python3 handoff/R657/verify.py target/R657/Knowhow-R657-core-nine.zip target/R657/Knowhow-R657-practice.zip
python3 tests/export_handoff.py handoff/R657 target/R657/Knowhow-R657-core-nine.zip target/R657/Knowhow-R657-practice.zip target/R657/rebuilt.zip
python3 handoff/R657/verify.py target/R657/rebuilt.zip
```

## 后续核查

目录快照 493379552 中一至三年级数学分别有 18、18、17 条记录，每条至少有一组原页题。全目录 1,050 条中有 463 条关联知识点，587 条待核，其中英语 283 条、数学 114 条。另有 21 条教材原页记录待复核，可能与目录清单重叠。继续核对其他三年级英语版本、四年级数学和其余学科。单页选练不能证明逐页覆盖或课堂达标。
