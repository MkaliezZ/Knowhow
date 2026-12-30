# R857 · 接球、山水画、木版印刷与通分

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R857/Knowhow-R857.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 学科与截图 | 操作 | 观察 |
| --- | --- | --- |
| 体育与健康 · [传球空档](../../docs/screenshots/passing-lane.png) | 找到 `pe.football-level-3-technique`，把绿色接球队员沿纵向从 −4 格拖到 0 格。 | 传球线是否穿过任一防守圈？直线通过还不能预测动态球赛的结果。 |
| 体育与健康 · [反弹传球](../../docs/screenshots/bounce-pass.png) | 在篮球的第三学段技术示意中比较直线与反弹路线。 | 两条轨迹各从哪里经过遮挡物？ |
| 艺术 · [高远](../../docs/screenshots/high-distance.png)、[深远](../../docs/screenshots/deep-distance.png)、[平远](../../docs/screenshots/level-distance.png) | 在「从山脚看到山后」选择三种视线，保持远山用色不变。 | 人物与山峰的位置、近山遮挡、留白各怎样影响观察？ |
| 艺术 · [色环](../../docs/screenshots/wheel-leaf.png)、[透视](../../docs/screenshots/perspective.png)、[逐帧运动](../../docs/screenshots/frames.png) | 只改变背景色。另两幅图里比较前后物体、相邻画格。 | 哪些关系随视点或间隔改变？ |
| 劳动 · [木版印刷](../../docs/screenshots/fish-print.png) | 在 `labor.r857.019` 把月亮移到第 1 列，鱼头朝左，再点「翻开印样」。 | 纸上鱼头和月亮在哪一边？ |
| 劳动 · [织造](../../docs/screenshots/loom.png)、[窗花](../../docs/screenshots/paper-flower.png)、[分层](../../docs/screenshots/step-layers.png)、[轮轴](../../docs/screenshots/axle.png) | 比较经纬交错、纸面连通和层厚。再把右座孔移到第 3 格。 | 两孔中心对齐时，轮轴一定能穿过吗？ |
| 数学 · [公分母尺](../../docs/screenshots/common-ruler.png) | 在 `math.r857.025` 选 1/4 和 1/6，先分 8 格，再试 12 和 24 格。 | 哪两次所有分数刻度都对齐？哪一种用了最少的格子？ |

## 内容与依据

- [小学劳动与数学](primarymore.js)新增 25 个学习要点、50 道原创题、25 条可双向查看的关联。劳动 24 个，情境依据[教育部劳动课标原件](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582367012450.pdf)的任务群，另对照库内修订版条目。年级为教学建议。五年级数学 1 个，教材见[北京版五年级下册印刷第 72 页](https://r1-ndr.ykt.cbern.com.cn/edu_product/esp/assets/5514a06c-772f-4923-92f5-738c6ab01afb.t/zh-CN/1737863403021/transcode/image/78.jpg)。各自的原件、印刷页和课标编号可在知识卡查看。
- [劳动](laborplus.js)为 40 个原库主任务补上现场示意、交接和测量模型。课堂模拟不能替代实际操作、现场指导和劳动评价。
- [体育与健康](sportplus.js)为 234 个主任务提供位置、节奏、分段、路线和规则图。示意距离与分区只用于题设场景。
- [艺术](artsplus.js)覆盖 138 个主任务与 132 项加练。使用自绘图形和无声动作示意。未引入音轨、美术原作或影视片段。

## 覆盖和限制

569 个新互动包含 412 个原库主任务、132 项加练、25 个新增要点。劳动的 42 项原库主任务均已有按任务或题目接入的入口。九科图谱和教材原题数字不变。

| 原库主任务接入方式 | R856 | R857 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 2,910 | 3,322 |
| 使用所在卡片的共用教具 | 15,282 | 14,870 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R856 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R857/build.py
python3.13 -m zipfile -e handoff/R857/Knowhow-R857.zip target/r857-check
node tests/check_r849.cjs target/r857-check
node tests/check_r857_models.cjs
node tests/check_r833_ui.cjs target/r857-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857
do
  node tests/check_r${version}_ui.cjs target/r857-check/index.html
done
node tests/check_r849_coach.cjs target/r857-check
node tests/check_r854_coach.cjs target/r857-check
node tests/check_r854_controls.cjs target/r857-check
```

更改映射时，运行 `python3.13 handoff/R857/build.py --preview target/r857-check` 和 `node tests/check_r849.cjs target/r857-check --write`，再执行 `python3.13 handoff/R857/build.py --write`。解压到新目录后重跑核验。
