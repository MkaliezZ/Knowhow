# R859 · 配方、英语钟面、建筑与双轮小车

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R859/Knowhow-R859.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 学科与截图 | 操作 | 观察 |
| --- | --- | --- |
| 数学 · [补齐缺角](../../docs/screenshots/complete-square.png) | 找到「把 8x 分成两条，角上还缺多少？」拖动边长，再点右下角方块。 | 原来的正方形边长改变时，缺角的面积会变吗？ |
| 数学 · [两个实根](../../docs/screenshots/both-roots.png)、[天平](../../docs/screenshots/equal-pans.png) | 在曲线上分别找到 −1 和 7。再试同时从天平两端拿走 14 克与只拿一边。 | 为什么同一个平方有两种可能？哪种操作保留等式？ |
| 英语 · [报时](../../docs/screenshots/read-clock.png)、[日历](../../docs/screenshots/first-monday.png) | 在「同时看长针和短针，再用一句英语报时」点钟面数字 6。再翻到 2026 年 5 月的练习日历。 | 九点半的短针在哪里？本月第一个星期一是哪一天？ |
| 英语 · [日程](../../docs/screenshots/free-slot.png)、[座位](../../docs/screenshots/class-seats.png) | 对照两人的空闲色带。换到座位图，把讲台从上方移到下方。 | 哪个时间格双方都有空？同一排相对 Jo 的前后关系改变了吗？ |
| 艺术 · [发声部件](../../docs/screenshots/instrument-parts.png)、[列柱](../../docs/screenshots/colonnade.png)、[横画](../../docs/screenshots/brush-strokes.png) | 分别比较发声部位、空间围合、横画长短和笔画连带。 | 只凭一个局部能否确定乐器家族、建筑用途或书体名称？ |
| 综合实践 · [圆底企鹅](../../docs/screenshots/penguin.png)、[程序花圃](../../docs/screenshots/petal-loop.png)、[双轮小车](../../docs/screenshots/turning-wheels.png) | 在 `practice.r859.003` 改变重心，在 `.017` 试 45° 和 90°，在 `.030` 只改右轮路程。 | 松手时玩具有何趋势？为什么循环八次看不到八片花瓣？哪一轮走内圈？ |

## 内容和依据

- [数学](algebra.js)覆盖位值、笔算、方程和判别式等 254 个原库主任务。修正 `math.recognize-a-quadratic-equation-after-collecting-terms.q1` 的[解析](quadratic.txt)。正确选项仍为 4x²−3x=7。新解析直接按式子说明未知数与平方项，题库、离线包和本机服务同步，历史包保持原样。
- [英语](timetable.js)覆盖 50 个日程任务、38 个日期与时刻任务和 45 个空间位置任务。钟表、日历和活动安排为另编练习情境。
- [艺术](artsmore.js)为 150 个原库主任务加入自绘的无声比较模型，观察器物、材料与表现方式。无声示意不代替真实聆听和现场体验。
- [综合实践活动](learn.js)依照[教育部指导纲要及附件 2 至 6](https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/t20171017_316616.html)，选取 36 个尚无独立练习的推荐主题，另编 36 项互动、72 道题和 36 条可双向查看的关联。卡内提供附件原名、表内位置、活动材料及观察要点。年级为学习建议，推荐主题和课标要求分别记录。
- 一至九年级的 125 个综合实践推荐主题中，原有 27 个和本轮 36 个合计 63 个已有独立练习，其余 62 个仍使用原活动说明。练习不能替代实际活动记录。

## 覆盖和限制

573 个互动对应 537 项原库主任务和 36 个新增要点。艺术原库 296 项已按具体任务或题目接入。九科图谱和教材原题数字不变。

| 原库主任务接入方式 | R858 | R859 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 3,753 | 4,290 |
| 使用所在卡片的共用教具 | 14,439 | 13,902 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R858 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R859/build.py
python3.13 -m zipfile -e handoff/R859/Knowhow-R859.zip target/r859-check
node tests/check_r849.cjs target/r859-check
node tests/check_r859_models.cjs
node tests/check_r833_ui.cjs target/r859-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859
do
  node tests/check_r${version}_ui.cjs target/r859-check/index.html
done
node tests/check_r849_coach.cjs target/r859-check
node tests/check_r854_coach.cjs target/r859-check
node tests/check_r854_controls.cjs target/r859-check
```

更改映射时，运行 `python3.13 handoff/R859/build.py --preview target/r859-check` 和 `node tests/check_r849.cjs target/r859-check --write`，再执行 `python3.13 handoff/R859/build.py --write`。解压到新目录后重跑核验。
