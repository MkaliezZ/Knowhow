# R659 · 四年级数学与鲁科版三年级英语原页选练

从 [R658 原图清单](../R658/review.json)中选取 12 条记录，各配一组基础题与迁移题。24 道题中 12 道新编，另 12 道复用同年级题目。新增 4 个知识点、5 条同科关联和 4 条语文关联。

按[逐册清单](pages.json)中的 book 选择资源，first 是该册首张预览，reference 是活动原图，printed 是印刷页码，slide 是平台图序。questions 依次给出基础题和迁移题编号，在 student 和 teacher 两个目录中按题号配对。new 标记新编题组。

## 数学

下表均为四年级教材，原图为国家平台第 10 图。课标页采用[数学课程标准日常修订版](https://tiesto-math.com/standard-2025.pdf#page=23)印刷页。

| 版本与册次 | 教材页 | 选练任务 | 学段与课标页 |
| --- | ---: | --- | --- |
| 冀教下 | 6 | 用字母表示重复的数量并代入求值 | 三，24 |
| 北京上 | 5 | 从个位起每四位分一级 | 二，20–21 |
| 北京下 | 4 | 比较同一数字在不同数位的值 | 二，21–22 |
| 苏教下 | 7 | 向亿级扩展数位表并辨认最高位 | 二，21–22 |
| 西南大学上 | 5 | 读写含零的大数 | 二，20–21 |
| 西南大学下 | 5 | 加括号改变先算的部分 | 二，21 |
| 青岛上 | 3 | 把角换成以元为单位的一位小数 | 二，21 |
| 青岛下 | 3 | 用计算器检验从几个乘积猜出的规律 | 二，21 |
| 青岛五四上 | 3 | 判断混合运算顺序，分别平均分两箱物品 | 二，21 |
| 青岛五四下 | 5 | 比较天平两边增加的总质量 | 三，24 |

冀教下和青岛五四下按本册提前接触第三学段内容，不作四年级统一达标要求。天平活动先确认原来平衡，再试着用两个小砝码替换一个大砝码。观察学生能否解释为什么两边增加的总质量相同即可。西南大学下和青岛五四上共用运算顺序知识点，分别配题。

## 英语

鲁科版五四学制三年级下册的两个资源均对应[英语课标表 15 一级表达性技能第 5 项](https://dfl.aku.edu.cn/__local/B/31/2B/86AB9C1C228B8511E819F5B9C2D_D2FD9F36_4F198AC.pdf#page=28)。

- 编号以 8b7b834d 开头的资源取第 10 图，印刷第 2 页。早餐时先表达自己不喜欢的食物，再说喜欢的食物。
- 编号以 ddd8b05c 开头的资源取第 14 图，印刷第 4 页。午餐时轮流询问是否喜欢鱼，并按自己的喜好回答。

两人各挑一张食物卡，换角色后再问一轮。听学生是否能独立换用 I 和 you，记录是否需要提示。选择题只检查对话理解。

## 复核与重建

解压后可用包内 verify.py 核验原交接 ZIP。若已保存原图，可追加 `--images 图片目录`，按 `资源编号-图序.jpg` 核对 24 张图片的 SHA-256。交接包不含教材扫描件。完整导出摘要见 [state.json](state.json)。在仓库根目录运行以下命令，导出与打包需使用新的输出路径。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R659/verify.py handoff/R659/Knowhow-R659-handoff.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R659
python3 tests/export_core_nine.py . target/R659/Knowhow-R659-core-nine.zip
python3 tests/export_core_practice.py . target/R659/Knowhow-R659-practice.zip
python3 handoff/R659/verify.py target/R659/Knowhow-R659-core-nine.zip target/R659/Knowhow-R659-practice.zip
python3 tests/export_handoff.py handoff/R659 target/R659/Knowhow-R659-core-nine.zip target/R659/Knowhow-R659-practice.zip target/R659/rebuilt.zip
python3 handoff/R659/verify.py target/R659/rebuilt.zip
```

## 后续核查

国家平台目录版本 493379552 的 1,050 条记录中，475 条已关联知识点，575 条待核，其中英语 281 条、数学 104 条。另有 21 条教材原页记录待核，两类可能重叠。一至四年级数学分别有 18、18、17、17 条记录，每条至少可选一组题，逐页覆盖仍待核查。继续处理 R658 剩余的 75 条三年级英语记录、五年级数学和其他学科。
