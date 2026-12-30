# R861 · 闭合电路、追踪血流和改变采样精度

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R861/Knowhow-R861.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 怎么操作 | 看什么 |
| --- | --- | --- |
| [手电筒](../../docs/screenshots/flashlight-on.png)与[电路图](../../docs/screenshots/flashlight-wiring.png) · [电流曲线](../../docs/screenshots/voltage-ratio.png) | 闭合开关，隐去外壳。再打开定值电阻图，将电压调到 3 V。 | 切换视图时电路连接保持不变。6 Ω 和 15 Ω 电阻对应 0.5 A 和 0.2 A。 |
| [小车计时](../../docs/screenshots/cart-time.png) · [重垂线](../../docs/screenshots/plumb-line.png) · [回声](../../docs/screenshots/echo-path.png) | 改变结束计时的标志，转动斜面，调整声音往返用时。 | 看同一标记的位移、竖直与垂直的区别、声音的单程与总路程。 |
| [凝固](../../docs/screenshots/freeze-plateau.png) · [密度计](../../docs/screenshots/hydrometer.png) | 把时刻移到平台中段，再对比不同密度的液体。 | 放热时温度可以暂时不变，同一支密度计漂浮时排开液体的体积随密度变化。 |
| [定长框架](../../docs/screenshots/fixed-lengths.png) · [旋转与平方和](../../docs/screenshots/rotate-squares.png) · [中位线](../../docs/screenshots/midsegment.png) | 改变夹角、移动直角顶点或改变中位线长度。 | 区分变形时保持不变的边长、面积关系和倍数。 |
| [圆周角](../../docs/screenshots/chord-angle.png) · [直线与圆](../../docs/screenshots/circle-line.png) | 拖动同一段弧上的顶点。再调节圆心到直线的距离。 | 检查同弧所对圆周角，观察交点从两个变为一个再消失的临界值。 |
| [血液循环](../../docs/screenshots/blood-loop.png) · [静脉瓣](../../docs/screenshots/vein-valve.png) · [红细胞](../../docs/screenshots/blood-disc.png) | 点肺部再走一格，或切换到瓣膜图反转压差。点血细胞看侧面。 | 肺静脉运回含氧较多的血，静脉瓣限制倒流，红细胞两面凹陷。颜色用来区分状态。 |
| [吸气](../../docs/screenshots/breath-in.png) · [近视模型](../../docs/screenshots/focus-plane.png) · [肘关节](../../docs/screenshots/elbow-motion.png) | 切换气流图层、叠加凹透镜或屈伸前臂。 | 观察气压相对变化、光线会聚位置和两组肌肉的配合。 |
| [结构层次](../../docs/screenshots/levels-heart.png) · [消化道](../../docs/screenshots/digestive-path.png) · [食物分组](../../docs/screenshots/food-groups.png) | 对齐心脏和叶的层级、逐站查看消化道、逐张放入食物卡。 | 对照器官和系统、食物路径和消化液来源、品名数和类别数。 |
| [拼小车](../../docs/screenshots/cart-parts.png) · [月牙采样](../../docs/screenshots/moon-samples.png) · [混色](../../docs/screenshots/colour-channels.png) | 在信息科技 `it.r861.010`、`.040`、`.041` 改变零件、采样网格或三色通道。 | 比较两个轮子的接地点、重新采样与放大旧图的差别、叠加后的颜色。 |
| [配对求和](../../docs/screenshots/sum-by-pairs.png) · [传感器](../../docs/screenshots/sensor-gap.png) · [排队分配](../../docs/screenshots/queue-share.png) | 在 `it.r861b.003`、`.051`、`.063` 倒转点阵、移除读数或重新分配时段。 | 观察配对后的等长行、缺测与低值的区别、空闲与排队能否同时发生。 |

## 内容和依据

- [物理](physics.js)为 700 个八、九年级任务增加了 190 类操作。模型中的控制变量与理想条件以教具说明为准。
- [数学](maths.js)为 363 个任务增加几何操作，含三角形、四边形、圆与旋转体。拖动用于提出或检验猜想，配套解释给出几何依据。
- [生物](human.js)为 217 个任务增加示意图和课堂数据。路径与结构可对照 [NHLBI 心脏血流](https://www.nhlbi.nih.gov/health/heart/blood-flow)、[呼吸系统](https://www.nhlbi.nih.gov/health/lungs/respiratory-system)、[气体交换](https://www.nhlbi.nih.gov/health/lungs/breathing-benefits)、[NEI 眼球成像](https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work)和 [NIDCD 听觉](https://www.nidcd.nih.gov/health/how-do-we-hear)。图形比例、时间和颜色作了简化。
- 信息科技[一至四年级](topics.js)和[五至九年级](itextra.js)合计新增 114 个要点、228 道原创计分题和 114 条可双向查看的关联。各条附国家平台教学指南页图，共涉及 112 个印刷页、44 条既有学段要求。年级表示建议安排，九年级人工智能内容也可在七、八年级穿插。学段对照与逐条课标直接登记分开计算。

## 覆盖和限制

增加 1,394 个互动入口，含 1,280 项原库主任务和 114 个新增要点。同类任务可共享绘图和交互逻辑。九科图谱与教材原题数量不变。

| 原库主任务接入方式 | R860 | R861 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 5,952 | 7,232 |
| 使用所在卡片的共用教具 | 12,240 | 10,960 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R860 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R861/build.py
python3.13 -m zipfile -e handoff/R861/Knowhow-R861.zip target/r861-check
node tests/check_r849.cjs target/r861-check
node tests/check_r861_models.cjs
node tests/check_r833_ui.cjs target/r861-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861
do
  node tests/check_r${version}_ui.cjs target/r861-check/index.html
done
node tests/check_r849_coach.cjs target/r861-check
node tests/check_r854_coach.cjs target/r861-check
node tests/check_r854_controls.cjs target/r861-check
```

更改映射时，运行 `python3.13 handoff/R861/build.py --preview target/r861-check` 和 `node tests/check_r849.cjs target/r861-check --write`，再执行 `python3.13 handoff/R861/build.py --write`。解压到新目录后重跑核验。
