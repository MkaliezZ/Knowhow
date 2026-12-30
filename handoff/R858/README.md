# R858 · 水中的力、测距探头与比赛判读

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R858/Knowhow-R858.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 学科与截图 | 操作 | 观察 |
| --- | --- | --- |
| 物理 · [浮力曲线](../../docs/screenshots/buoyancy-plot.png) | 在「浮力曲线在哪一格变平？」将物块从第 2 格拖到第 4 格，再到第 6 格。选择密度 1.0。 | 浮力从 2 N 增至 4 N，为什么接下来两格读数不变？ |
| 物理 · [压载](../../docs/screenshots/ballast.png)、[球的水线](../../docs/screenshots/ball-waterline.png) | 增减船上载荷，再把同一只球放到不同密度的液体里。 | 比较浸入体积与物体高度，球的两种比值相同吗？ |
| 物理 · [平衡点](../../docs/screenshots/fulcrum.png)、[斜向拉力](../../docs/screenshots/moment-arm.png) | 把右侧砝码移到第 4 格。另一个模型中，保持杆长 30 cm，依次试 90°、30° 和 0°。 | 为抵消 0.6 N·m，垂直拉和斜拉各需多大力？沿杆拉呢？ |
| 物理 · [水柱](../../docs/screenshots/water-jet.png)、[压差计](../../docs/screenshots/liquid-probe.png)、[脚印](../../docs/screenshots/footprint.png) | 调水位、改变探头深度或改变鞋底边界格的计数方式。 | 哪些是直接读数，哪些是条件给定后的估计值？ |
| 信息科技 · [测高](../../docs/screenshots/range-sensor.png) | 将顶面空隙调到 40 cm。把测量架从 100 cm 换成 120 cm。 | 空隙不变，为什么物体高度变了？ |
| 信息科技 · [词元合并](../../docs/screenshots/token-merge.png)、[分类](../../docs/screenshots/split-rule.png) | 逐轮检查相邻单位，再比较按形状和按颜色分组的差别。 | 原来的邻接关系还在吗？当前样本的分类效果能代表新样本吗？ |
| 体育与健康 · [球印](../../docs/screenshots/first-contact.png) | 拖动起量点，分别看首次落地和滚动停止。 | 题中规定的零点和落点各在哪里？ |
| 劳动 · [花带](../../docs/screenshots/fabric-band.png)、[绣片](../../docs/screenshots/embroidery.png)、[遮帘控制器](../../docs/screenshots/curtain-control.png) | 在 `labor.r858.008`、`.010`、`.018` 改变留白、绣片比例或开合界线。 | 怎样让两端等宽、保持原样比例或减少临界值附近的反复开合？ |

## 内容和依据

- [物理](mechanics.js)覆盖排液与浮力 27 项、杠杆平衡 22 项、液体压强 14 项、压力与面积 13 项。数值为课堂设定，涉及重力换算时取 g＝10 N/kg。理想模型和示意图不能作为真实设备的设计参数。关系核对参考 OpenStax《College Physics 2e》的[力矩](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium)、[压强](https://openstax.org/books/college-physics-2e/pages/11-3-pressure)、[静水压强](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid)与[阿基米德原理](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle)。图形与例题均另编。
- [信息科技](itplus.js)为 203 个原库主任务补入本地模拟，使用合成记录。[体育与健康](sportmore.js)覆盖剩余 152 个主任务。规则、边线和测量值用于给定情境。
- [初中劳动](expand.js)在七至九年级各新增 9 个要点，共 27 个教具、54 道原创题和 27 条可双向查看的关联。情境参考[教育部劳动课标](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf)的任务群，另对照库内修订版第四学段条目。卡内标明印刷页、PDF 页及课标编号。年级为教学建议，屏幕活动不替代现场体验和劳动评价。

## 覆盖和限制

458 个新互动对应 431 项原库主任务和 27 个新增要点。原库体育与健康 387 项、信息科技 245 项均已有按任务或题目接入的入口。九科图谱和教材原题数字不变。

| 原库主任务接入方式 | R857 | R858 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 3,322 | 3,753 |
| 使用所在卡片的共用教具 | 14,870 | 14,439 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R857 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R858/build.py
python3.13 -m zipfile -e handoff/R858/Knowhow-R858.zip target/r858-check
node tests/check_r849.cjs target/r858-check
node tests/check_r858_models.cjs
node tests/check_r833_ui.cjs target/r858-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858
do
  node tests/check_r${version}_ui.cjs target/r858-check/index.html
done
node tests/check_r849_coach.cjs target/r858-check
node tests/check_r854_coach.cjs target/r858-check
node tests/check_r854_controls.cjs target/r858-check
```

更改映射时，运行 `python3.13 handoff/R858/build.py --preview target/r858-check` 和 `node tests/check_r849.cjs target/r858-check --write`，再执行 `python3.13 handoff/R858/build.py --write`。解压到新目录后重跑核验。
