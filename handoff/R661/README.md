# R661 · 五年级数学原页选练与四年级英语预核

在 [R660](../R660/README.md) 的待核清单中，五年级数学有 12 条，四年级英语有 52 条。数学已配 10 组不同的基础题和迁移题，20 道题中 10 道新编。新增 5 个知识点、5 条同科关联和 6 条语文关联。英语仅完成教材原图预核，尚未计入配题覆盖。

## 五年级数学

按[逐册清单](pages.json)的 book 选择资源，first 是首张预览，reference 是正文，printed 是印刷页，slide 是国家平台图序。questions 先列基础题，再列迁移题，在 student 和 teacher 目录按题号配对。new 表示本批编题，两册可以使用同一组题。

下表列出印刷页，所有教材原图均为平台第 10 图。课标页按[义务教育数学课程标准日常修订版](https://tiesto-math.com/standard-2025.pdf#page=26)第三学段标注。

| 版本 | 上册任务（教材页） | 下册任务（教材页） | 课标页（上、下） |
| --- | --- | --- | --- |
| 冀教 | 从单循环赛规则推算比赛场数（5） | 跟踪同一点数出平移格数（6） | 50、33 |
| 北京 | 根据速度和小数时间算路程（4） | 按长宽高给十二条棱分组（4） | 24、32–33 |
| 苏教 | 用小船上的对应点确定平移距离（2） | 对等式两边做相同变换（7） | 33、24 |
| 西南大学 | 用百格图解释小数单位（5） | 从个位判断二和五的倍数（5） | 23–24、24 |
| 青岛 | 用数位表核对小数单位的个数（3） | 确定温度与海拔的零点和正方向（2） | 23–24、49 |
| 青岛五四学制 | 把不同分母的分数通分再加减（3） | 由直径确定圆规开口（4） | 24、32 |

五四上册先看分数表示的整体是否相同，再核对通分前后的份额。下册画圆后量一条经过圆心且两端都在圆上的线段，检查直径是否为半径的两倍。两册均可在 routes/five-four/placements.csv 按资源编号找到选练入口。

冀教上册可让学生列出四队单循环赛程，检查是否把同一场比赛按两队各算了一次。青岛普通版下册可让学生在图上指出平均海平面，比较向上移动与处于海平面上方的区别。两项分别对应[综合与实践主题活动 3 和 1](https://tiesto-math.com/standard-2025.pdf#page=52)，还需观察实际操作与口头解释。

## 四年级英语

[原图清单](english-review.json)保留 19 个版本标签下的 52 个资源编号、上下册、首图、正文、图像指纹和活动观察。第 10 图对应的印刷页从 1 到 6 不等。同名册次按编号分开，例如北师大版上册两条记录分别是校园设施和课程对话。人教版苗兴伟主编下册的图片编号与目录编号不同，按平台返回的完整链接核验。

后续按一级要求核对任务，先区分擅长的运动与喜欢的运动，再看课程、活动和时间是否匹配。涉及听力、连读或押韵的页面需另核音频或课堂表现。

## 复核与重建

解压后可用包内 verify.py 核验交接 ZIP。若已保存原图，追加 `--images 图片目录`，按 `资源编号-图序.jpg` 核验 128 张图片的 SHA-256。交接包不含教材扫描件。完整导出摘要见 [state.json](state.json)。以下命令在仓库根目录运行，导出和打包需使用新的输出路径。

```sh
python3 -B -m unittest discover -s tests
python3 handoff/R661/verify.py handoff/R661/Knowhow-R661-handoff.zip
cargo test --release --locked
cargo build --release --locked
target/release/jenny-knowledge check
python3 tests/check_coverage_tables.py target/release/jenny-knowledge
mkdir -p target/R661
python3 tests/export_core_nine.py . target/R661/Knowhow-R661-core-nine.zip
python3 tests/export_core_practice.py . target/R661/Knowhow-R661-practice.zip
python3 handoff/R661/verify.py target/R661/Knowhow-R661-core-nine.zip target/R661/Knowhow-R661-practice.zip
python3 tests/export_handoff.py handoff/R661 target/R661/Knowhow-R661-core-nine.zip target/R661/Knowhow-R661-practice.zip target/R661/rebuilt.zip
python3 handoff/R661/verify.py target/R661/rebuilt.zip
```

## 后续核查

目录版本 493379552 中，一至五年级数学依次有 18、18、17、17、17 条记录，均有原页题组。九科 1,050 条目录记录中 562 条已关联知识点，488 条待核，其中英语 206 条、数学 92 条。另有 21 条教材原页记录待核，两类清单可能重叠。接续四年级英语、六年级数学和其他学科。每条记录有题组不能证明全册逐页覆盖。
