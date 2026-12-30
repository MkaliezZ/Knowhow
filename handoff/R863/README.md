# R863 · 从线圈转动到英文接话

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R863/Knowhow-R863.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [接通小灯](../../docs/screenshots/loop-contact.png) · [电动机](../../docs/screenshots/motor-spin.png) · [移走磁铁](../../docs/screenshots/motor-removed.png) | 按触点接通小灯。换到电动机，拖动时间，再移走磁铁，对比两次转角。模型用每格转角说明趋势，不预测实物的转速。 |
| [滑轮组](../../docs/screenshots/pulley-lift.png) · [波形](../../docs/screenshots/tone-shape.png) · [空气柱](../../docs/screenshots/gas-heating.png) · [流速和压强](../../docs/screenshots/flow-pressure.png) | 选三段承重的滑轮组，提升 60 牛的物体 22 厘米。理想模型中需拉绳 66 厘米，拉力为 20 牛。再试试改变波形、温度或管道截面。 |
| [花粉转移](../../docs/screenshots/pollen-flight.png) · [细胞分裂](../../docs/screenshots/division-count.png) · [蛙的发育](../../docs/screenshots/frog-stages.png) | 让访花动物接触花药，再移到另一株同种花的柱头。改变分裂阶段，核对每个细胞分到的染色体。换成蛙的生长过程，找出不同阶段的形态特征。 |
| [水循环](../../docs/screenshots/coast-water.png) · [斜撑](../../docs/screenshots/rigid-frame.png) · [摆的方向](../../docs/screenshots/swing-direction.png) · [椭圆轨道](../../docs/screenshots/ellipse-velocity.png) | 追踪水滴经过海岸线的次数，给四边形装上斜撑。切换摆经过同一点时的运动方向，再沿椭圆轨道比较经过不同位置的快慢。 |
| [量筒](../../docs/screenshots/volume-marks.png) · [碳循环](../../docs/screenshots/carbon-change.png) · [温室效应](../../docs/screenshots/surface-rays.png) | 改变量筒分度，对齐凹液面最低处。调节呼吸和光合两项收支，或打开辐射图找证据。 |
| [两张曲线](../../docs/screenshots/two-curves.png) · [两种钠盐](../../docs/screenshots/soda-formula.png) · [仪器图例](../../docs/screenshots/gear-table.png) | 先在第 2 分钟读出 26 ℃ 和 pH 7，故意把下图取点移到第 3 分钟。两个数还能写进同一时刻的记录吗？化学式的球按元素排列，只表示计数。 |
| [英文线索](../../docs/screenshots/find-dishes.png) · [指代](../../docs/screenshots/him-them.png) · [物品归属](../../docs/screenshots/coat-owner.png) · [因果](../../docs/screenshots/cause-trace.png) | 先选要查的内容，点支持这条记录的原句，再填一项。看连线查明哪一步需要重读。 |
| [轮流问答](../../docs/screenshots/turn-taking.png) · [分工](../../docs/screenshots/swap-duties.png) · [家庭成员](../../docs/screenshots/family-jobs.png) | 拖动黄色钮，交换两张记录。切换原句，找出谁提出帮忙、谁被请求开门。 |
| [地球运动](../../docs/screenshots/reply-orbit.png) · [天气对话](../../docs/screenshots/reply-weather.png) | 先切换对话情境，换一句回复，再看关键词。地球自转的参照是地轴，绕行的参照是太阳。天气对话要结合窗外的图标作答。 |
| [纸框周长](../../docs/screenshots/frame-path.png) · [铺砖](../../docs/screenshots/tile-spaces.png) · [拼正方形](../../docs/screenshots/square-join.png) | 沿四边走完一周。把两块正方形沿整边拼拢，找出哪些线段不再属于外边界。铺砖时检验余下的窄条能否容下一块。 |
| [帆的面积](../../docs/screenshots/sail-share.png) · [放大](../../docs/screenshots/plan-scale.png) · [高在外侧](../../docs/screenshots/height-outside.png) · [水渠深度](../../docs/screenshots/ditch-depth.png) | 用最小三角形作面积单位。把图纸边长放大三倍，再比较面积。将顶点移出底边正对范围，观察垂足落在哪里。 |
| [长度单位](../../docs/screenshots/micro-scale.png) · [一升](../../docs/screenshots/litre-stack.png) · [纸旗](../../docs/screenshots/flag-base.png) · [照片间隔](../../docs/screenshots/photo-spacing.png) | 换放大窗口，或用一立方厘米的小块搭一升。纸旗实验要排除底座振动，运动照片要同时核对点距和时间间隔。 |
| [调平](../../docs/screenshots/beam-mass.png) · [体积拐点](../../docs/screenshots/density-turn.png) · [熔化](../../docs/screenshots/ice-plateau.png) · [白雾](../../docs/screenshots/vapour-marks.png) | 拖游码调平横梁，移动温度标记找出等质量水的体积最小处。继续给冰水混合物供热，比较同一温度下的冰水比例。打开气态水和液滴标记，分辨白雾与透明区。 |

## 内容和依据

- [科学](discovery.js)新增 621 个原库任务入口，涉及力、电、声、光、热、生命和地球。原库科学 708 个主任务均有按任务或题目接入的互动。图表以课堂示意为主，条件和量纲见题面。
- [化学](chemistry.js)新增 312 个原库任务入口。原库化学 784 个主任务均有按任务或题目接入的互动。
- [英语](reading.js)新增 519 个任务入口，有 237 组原句取证、143 组换位分工和 139 组情境接话。短文和对话为另编练习，提示词与判定不依赖网络。
- [数学](maths.js)新增 437 个任务入口，包括周长、面积、倍数、乘除法、余数、购物和单位换算。
- [科学新课](topics.js)新增 81 个要点、162 道原创计分题和 81 条可双向查看的关联，涉及 77 个教材页、29 条既有学段要求。年级按浙教版教材册次，课标按第四学段对照。教材链接同时标注印刷页和 PDF 页码。

## 覆盖和限制

新增 1,970 个互动入口，含 1,889 项原库主任务和 81 个新要点。互动中的练习材料不改动原题。既有课标登记和九科图谱数字不变。

| 原库主任务接入方式 | R862 | R863 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 8,127 | 10,016 |
| 使用所在卡片的共用教具 | 10,065 | 8,176 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R862 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R863/build.py
python3.13 -m zipfile -e handoff/R863/Knowhow-R863.zip target/r863-check
node tests/check_r849.cjs target/r863-check
node tests/check_r863_models.cjs
node tests/check_r833_ui.cjs target/r863-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863
do
  node tests/check_r${version}_ui.cjs target/r863-check/index.html
done
node tests/check_r849_coach.cjs target/r863-check
node tests/check_r854_coach.cjs target/r863-check
node tests/check_r854_controls.cjs target/r863-check
```

更改映射时，运行 `python3.13 handoff/R863/build.py --preview target/r863-check` 和 `node tests/check_r849.cjs target/r863-check --write`，再执行 `python3.13 handoff/R863/build.py --write`。解压到新目录后重跑核验。
