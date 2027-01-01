# R874 · 海面遮挡、大气辐射与劳动设计

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R874/Knowhow-R874.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [海面遮挡](../../docs/screenshots/sail-horizon.png) · [弧长测量](../../docs/screenshots/arc-mileage.png) · [轨道中心](../../docs/screenshots/orbit-centers.png) · [脉冲记录](../../docs/screenshots/sky-pulses.png) · [视角与距离](../../docs/screenshots/disk-angle.png) | 保持观察点不变，拖船从远处驶近。看帆顶和船体何时分别露出，再改成平面做比较。 |
| [山脊通视](../../docs/screenshots/ridge-sightline.png) | 回看地理中的山脊通视。拖动山脊改变阻挡，再和帆船实验比较。 |
| [飞机转向](../../docs/screenshots/aircraft-forces.png) · [撞击坑](../../docs/screenshots/sand-impact.png) · [杯子离桌](../../docs/screenshots/cup-contact.png) · [鼓面振动](../../docs/screenshots/drum-pulse.png) · [磁选颗粒](../../docs/screenshots/sweep-iron.png) · [电路通断](../../docs/screenshots/circuit-breaks.png) | 改变推力或方向，检查重力箭头。把杯子移离桌面，再分别辨认接触力与重力。 |
| [辐射传热](../../docs/screenshots/radiation-vacuum.png) · [电子共享](../../docs/screenshots/electron-bond.png) · [罩内火焰](../../docs/screenshots/belljar-observe.png) · [过滤前后](../../docs/screenshots/salt-filter.png) · [冰与水](../../docs/screenshots/ice-particles.png) | 拖动观察进度，找出加热、溶解和分离时哪些物质改变了位置。 |
| [岩石裂缝](../../docs/screenshots/rock-cracks.png) · [山谷海拔](../../docs/screenshots/paired-valleys.png) · [两地气温](../../docs/screenshots/season-samples.png) · [雨后观察](../../docs/screenshots/weather-birds.png) · [水沟分流](../../docs/screenshots/branch-gate.png) · [水力装置](../../docs/screenshots/wheel-drive.png) | 改变山谷的海拔，比较相对高度。再打开分水口，观察两条水沟的流向。 |
| [草履虫观察](../../docs/screenshots/paramecium-track.png) · [消化路径](../../docs/screenshots/digestive-journey.png) · [水禽划水](../../docs/screenshots/webbed-toes.png) · [追索地层](../../docs/screenshots/strata-follow.png) · [东池观察](../../docs/screenshots/pond-edges.png) · [林地通道](../../docs/screenshots/forest-link.png) · [幼株来源](../../docs/screenshots/plant-origin.png) · [黄花细节](../../docs/screenshots/petal-lens.png) · [蚯蚓洞道](../../docs/screenshots/soil-tunnel.png) · [泥水沉降](../../docs/screenshots/soil-cup.png) | 在一个草履虫上连续追踪活动，切换到洋葱表皮再比较。拖开水禽的趾，观察脚蹼形状。 |
| [大气辐射](../../docs/screenshots/infrared-paths.png) · [光伏电表](../../docs/screenshots/panel-meter.png) · [水质与输入](../../docs/screenshots/river-nutrients.png) · [人均用水](../../docs/screenshots/water-audit.png) · [材料展开](../../docs/screenshots/orbit-panels.png) · [植物用碳](../../docs/screenshots/fixed-carbon.png) | 调节地表红外光路，看穿过与被吸收的数量如何一起变化，分清吸收、发射和反射。 |
| [量具读数](../../docs/screenshots/mark-precision.png) · [双图读数](../../docs/screenshots/sensor-axes.png) · [海水排序](../../docs/screenshots/sea-elements.png) · [对照读数](../../docs/screenshots/controls-paired.png) · [瓶内位置](../../docs/screenshots/bottle-depth.png) · [指示剂比色](../../docs/screenshots/indicator-tint.png) · [表面水膜](../../docs/screenshots/water-film.png) | 比对体积和温度记录，切换横轴单位、批次和取样位置，判断能否把两张图上的点连起来。 |
| [金属样品](../../docs/screenshots/alloy-compare.png) · [表面与内部](../../docs/screenshots/section-metal.png) · [拉丝与轧片](../../docs/screenshots/wire-form.png) · [部件拆分](../../docs/screenshots/parts-explode.png) · [火炬火焰](../../docs/screenshots/torch-lens.png) · [材料筛选](../../docs/screenshots/metal-filter.png) · [扎染纹样](../../docs/screenshots/indigo-fold.png) · [塑料标识](../../docs/screenshots/plastic-codes.png) · [营养去向](../../docs/screenshots/nutrients-path.png) | 拆开制品，沿每件部件的记录查材料。给扎染纹样增加重复次数，再单独改变标签上的总质量。 |
| [分段消息](../../docs/screenshots/message-parts.png) · [像素方格](../../docs/screenshots/pixel-banner.png) · [感应灯](../../docs/screenshots/corner-light.png) · [计数器](../../docs/screenshots/counter-route.png) · [闸机回放](../../docs/screenshots/gate-playback.png) · [气温走势](../../docs/screenshots/trends-mean.png) · [亮点迁移](../../docs/screenshots/moving-bit.png) · [动画电梯](../../docs/screenshots/cabin-inputs.png) · [转角回拨](../../docs/screenshots/turn-indicator.png) · [再次确认](../../docs/screenshots/restart-belt.png) | 重排消息分段，观察编号和到达顺序的区别。逐步重放计数、闸机和电梯，找出第一次偏差。 |
| [样例划分](../../docs/screenshots/sample-split.png) · [位置权重](../../docs/screenshots/clue-weights.png) · [温度采样](../../docs/screenshots/temp-sampling.png) · [灰度滑窗](../../docs/screenshots/gray-window.png) · [负数归零](../../docs/screenshots/hinge-output.png) · [纽扣分类](../../docs/screenshots/button-distance.png) · [预测误差](../../docs/screenshots/estimate-residual.png) | 调整线索权重、采样温度和分类参照。把实测点移离预测线，读出误差。 |
| [接力交接](../../docs/screenshots/relay-order.png) · [书签对折](../../docs/screenshots/fold-bookmark.png) · [展厅通道](../../docs/screenshots/cart-passage.png) · [试插卡片](../../docs/screenshots/pocket-slot.png) · [失物查找](../../docs/screenshots/found-items.png) | 试排接力棒顺序、翻折书签、移动展台。检查小车到达最窄处时还差多少宽度。 |
| [拉链收纳](../../docs/screenshots/pack-zip.png) · [机翼对称](../../docs/screenshots/paper-wings.png) · [纸船展开](../../docs/screenshots/paper-hull.png) · [泥兔塑形](../../docs/screenshots/clay-ears.png) · [透明片观察](../../docs/screenshots/layer-dots.png) · [贺卡正反](../../docs/screenshots/greeting-open.png) · [灯笼弯曲](../../docs/screenshots/lantern-curve.png) · [蝴蝶停留](../../docs/screenshots/garden-clock.png) · [扇面遮挡](../../docs/screenshots/fan-curtain.png) | 移动纸飞机两端，比较机翼倾角。打开纸船、改变灯笼条带的弯曲程度，观察正面和侧面的变化。 |
| [互锁玩具](../../docs/screenshots/sliding-joint.png) · [杯口分段](../../docs/screenshots/cup-segments.png) · [行李箱放置](../../docs/screenshots/case-packing.png) · [三条饰带](../../docs/screenshots/ribbon-cross.png) · [纹样分色](../../docs/screenshots/dye-boundary.png) · [盖板轨迹](../../docs/screenshots/lid-sweep.png) · [托盘圆角](../../docs/screenshots/rounded-tray.png) · [升降停靠](../../docs/screenshots/lift-stops.png) · [新站覆盖](../../docs/screenshots/service-overlap.png) | 移动互锁块，检查先后次序。转动盖板，找出中途会碰到的挡点。放大托盘圆角，检查方片能否放入。 |
| [倾斜水杯](../../docs/screenshots/tilt-water.png) · [鞋盒摆放](../../docs/screenshots/pair-shoes.png) · [分数分布](../../docs/screenshots/vote-stars.png) · [缩尺排板](../../docs/screenshots/scale-board.png) · [书亭转场](../../docs/screenshots/kiosk-transfer.png) | 往一边倾斜杯子，观察哪一侧先到杯口。看两桌评价相同的平均分下藏着几种不同意见。 |

## 内容和依据

- [科学](science.js)重做 86 项。拖船改变观察距离，切换球面与平面对照帆顶和船体。拖动记录进度，跟踪草履虫的活动。示意图的比例和时间仅便于比较。
- [化学](chemistry.js)重做 94 项。改变被吸收的红外光路条数，区分直接穿过、吸收和再次发射。光路条数用作示意。比色、传感器和材料比较使用题设记录。
- [加练](practice.js)为信息科技 40 组、体育与健康 1 组、劳动 2 组和综合实践 6 组加上独立操作。可以重放闸机状态、比较采样温度、翻折书签、试走展台通道。
- [劳动](topics.js)新增 99 个一至九年级要点、198 道新编题和 99 条关联。情境参照 2022 年版课标 26 个印刷页，按库内 2025 年修订版的 37 条学段要求另作对照。年级是学段内建议。每个年级安排 11 项，其中共 50 项附济宁地方清单供比较。实际操作能力仍需结合作品与劳动记录评价。

## 覆盖和限制

原有 229 项沿用任务或加练编号，新增 99 个补充入口。原题和九科图谱数字不变。表中计入了按题目接入的媒体和语境配对。它只反映入口覆盖，不能证明所有教材内容都已收录或所有交互深度相同。

| 原库主任务接入方式 | R873 | R874 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 18,192 | 18,192 |
| 使用所在卡片的共用教具 | 0 | 0 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[分年级清单](grade-coverage.csv)按学习页年级列出 14 门学科的 92 组记录。另有补充入口 2,491 个，其中 2,491 个按任务或题目接入，0 个未单独接入。

[加练规则](../R865/variants.js)按原任务编号、学习年级、标题和学习目标核对。1,400 组中，306 组已有按任务或题目接入的内容。其余 1,094 组均可打开原任务的专用教具。加练保留自身的题目、资料和进度。复用数列在清单最后一栏，不计作新模型或新知识点。

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R873 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R874/build.py
python3.13 -m zipfile -e handoff/R874/Knowhow-R874.zip target/r874-check
node tests/check_r849.cjs target/r874-check
node tests/check_r874_models.cjs
node tests/check_r874_grades.cjs target/r874-check
node tests/check_r833_ui.cjs target/r874-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 865 866 867 868 869 870 871 872 873 874
do
  node tests/check_r${version}_ui.cjs target/r874-check/index.html
done
node tests/check_r849_coach.cjs target/r874-check
node tests/check_r854_coach.cjs target/r874-check
node tests/check_r854_controls.cjs target/r874-check
```

更改映射时，运行 `python3.13 handoff/R874/build.py --preview target/r874-check` 和 `node tests/check_r849.cjs target/r874-check --write`，再执行 `python3.13 handoff/R874/build.py --write`。解压到新目录后重跑核验。
