# R889 · 基站换接、骨架试拼与行星距离

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R889/Knowhow-R889.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [基站覆盖](../../docs/screenshots/mobile-handover.png) · [载波与声音](../../docs/screenshots/broadcast-carrier.png) · [电路旁路](../../docs/screenshots/lamp-bypass.png) · [蓄电池充放电](../../docs/screenshots/battery-direction.png) | 把手机拖进相邻基站的覆盖区，查看终端接入的变化。切换载波和声音，追踪能量和信号。 |
| [平均速度](../../docs/screenshots/speed-segment.png) · [传播距离](../../docs/screenshots/light-path-compare.png) · [水轮路径](../../docs/screenshots/waterwheel-transfer.png) · [输电记录](../../docs/screenshots/grid-readings.png) | 比较不同时段的速度，变换传播介质。再查看水轮能量去向和输电两端的记录。 |
| [骨架试拼](../../docs/screenshots/fossil-fit.png) · [蚂蚁分部](../../docs/screenshots/ant-thorax.png) · [瓢虫色斑](../../docs/screenshots/ladybird-spots.png) · [长牙形态](../../docs/screenshots/tusk-curves.png) | 补入缺失的骨块，旋转关节方向。给蚂蚁安上三对足，比较昆虫的同一部位。 |
| [腺体与作用](../../docs/screenshots/hormone-map.png) · [氧的运输](../../docs/screenshots/oxygen-journey.png) · [反射路径](../../docs/screenshots/neural-direction.png) · [幼鸟比较](../../docs/screenshots/hatchling-contrast.png) | 切换局部和整体，比较腺体位置、氧的运输路径和反射弧方向。 |
| [萌发记录](../../docs/screenshots/sprouting-ledger.png) · [集热板](../../docs/screenshots/collector-test.png) · [太阳视运动](../../docs/screenshots/apparent-sun-track.png) · [图纸尺寸](../../docs/screenshots/design-length.png) | 比较同一批记录中不同条件下的观察结果，再改变结构图上的尺寸。 |
| [盐与溶液](../../docs/screenshots/carbonate-record.png) · [表面记录](../../docs/screenshots/surface-residue.png) · [元素来源](../../docs/screenshots/product-elements.png) · [光照条件](../../docs/screenshots/illumination-pair.png) | 区分物质组成、溶液性质和推断依据，核对铁器表面的记录和光照对照条件。 |
| [停站装卸](../../docs/screenshots/freight-peak.png) · [循环条件](../../docs/screenshots/loop-threshold.png) · [倒推验算](../../docs/screenshots/number-inverse.png) · [计算器估算](../../docs/screenshots/calculator-check.png) | 试一试先装再卸，比较中途和离站时的箱数。对照两种停止条件，调节输入观察验算结果。 |
| [二次项消去](../../docs/screenshots/quadratic-cancel.png) · [完全平方](../../docs/screenshots/signed-square-parts.png) · [再拆平方差](../../docs/screenshots/factor-twice.png) · [和与积](../../docs/screenshots/sum-product-tiles.png) | 移动等式右边的系数，查看哪些字母项消去。调整因式，再代入数值检验。 |
| [两线交点](../../docs/screenshots/pair-intersection.png) · [整箱限制](../../docs/screenshots/whole-boxes.png) · [约分条件](../../docs/screenshots/factor-cancel.png) · [唯一对应](../../docs/screenshots/function-exits.png) | 移动坐标点检查两条等式，比较纯代数解和可用的箱数，测试分母的取值限制。 |
| [分店比价](../../docs/screenshots/shop-matrix.png) · [购物组合](../../docs/screenshots/glue-budget.png) · [每箱个数](../../docs/screenshots/carton-products.png) · [数卡排列](../../docs/screenshots/rounding-cards.png) | 切换商店和预算，调节每箱数量，检查取近似数时哪些排法仍然可用。 |
| [时针夹角](../../docs/screenshots/dial-comparison.png) · [固定间隔](../../docs/screenshots/calendar-intervals.png) · [练习记录](../../docs/screenshots/running-notes.png) · [均分与装瓶](../../docs/screenshots/bottle-rounding.png) | 改变钟面和日期，核对不同记录。看均分时的取舍能否满足实际需要。 |
| [拼图推理](../../docs/screenshots/proof-square.png) · [同位角方向](../../docs/screenshots/corresponding-angles.png) · [绿地占比](../../docs/screenshots/campus-scale.png) · [比例交叉积](../../docs/screenshots/proportion-panels.png) | 改变直角边观察拼图，拖动同位角验证推理。把绿地一起放大或重排比例各项。 |
| [漏记与零](../../docs/screenshots/missing-weather.png) · [用水口径](../../docs/screenshots/water-period.png) · [固定界线](../../docs/screenshots/median-threshold.png) · [分类汇总](../../docs/screenshots/shoe-cross-table.png) | 给天气表试填缺失记录，移动分组界线，改变交叉格中的数量再看各项合计。 |
| [日距与行星间距](../../docs/screenshots/planet-separation.png) · [极圈与直射线](../../docs/screenshots/axial-limits.png) · [自转路径](../../docs/screenshots/rotation-parallels.png) · [斜射与面积](../../docs/screenshots/beam-footprint.png) | 移动行星，对照日距和行星间距。调节地轴倾角、纬度与光线入射方向，观察投影和受光面积。 |
| [海底浅脊](../../docs/screenshots/seabed-transects.png) · [分层设色](../../docs/screenshots/altitude-bands.png) · [承水口雨量](../../docs/screenshots/rainfall-opening.png) · [土层与入渗](../../docs/screenshots/infiltration-layers.png) | 在海底接起三条测线，再换一种设色高度。改变承水口和土层条件，对照同一场雨的记录。 |
| [树冠覆盖](../../docs/screenshots/canopy-union.png) · [花期接续](../../docs/screenshots/bloom-relay.png) · [海路绕行](../../docs/screenshots/gulf-detour.png) · [保留林带](../../docs/screenshots/forest-passage.png) | 把树冠相互遮住的部分只算一次，接续花期，比较两条海路，并给林地保留一条通道。 |
| [共用刻度](../../docs/screenshots/peak-scale.png) · [堤外走向](../../docs/screenshots/levee-crossing.png) · [流速与断面](../../docs/screenshots/flow-diversion.png) · [一秒输沙](../../docs/screenshots/sediment-second.png) | 把两条汛期曲线放上同一刻度，再切换到堤外剖面。改变河道宽窄和分流情况，比较流速与输沙量。 |

## 内容和依据

- [理科互动](nature.js)更新物理 66 项、科学 91 项、生物 73 项和化学 31 项，合计 261 项。把手机拖入相邻基站的覆盖区，检查连接记录。给骨架补入骨块，转动关节端，按照接触面的方向修正位置。
- [数学](math.js)更新 76 项。交换装卸顺序，分开看中途峰值和离站数量。更改输入，查看两种停止条件各自在第几步生效。
- [地理](topics.js)新增 24 个知识点、48 道原创题和 24 条关联，对照人教版七、八年级上下册的 24 处国家平台原图和[课标登记](../../content/standards/geography.json)的 20 条记录。转动简化轨道上的行星，区分日距和地球到行星的距离。课标附录的活动示例单列，不能算作配套题的原题直引。

## 范围与复核

[按登记条目倒查](register-coverage.csv)列出 13 科的 4,103 条现有义务教育登记，还有综合实践的 31 项活动和 125 个推荐主题。每行保留原任务和独立教具的统计，后半部分另列同目标加练、原清单之外的默认题组和实际打开的题号。表中数量按任务或题组计，不能跨条款相加当作新题数。

从「课标与原题」查条款时，先在所选年级内找有直接登记的题组。若只登记迁移题，点开就显示迁移题。原默认例题已有直接登记时继续沿用，手动选择和「部分」筛选保持原有顺序。

原清单按独立教具筛选会漏掉 502 条的原题对应。合并默认题组和同目标加练后，4,134 条课标或活动登记各有至少一道可直接核对的原题。全表去重得到 36,756 道登记原题。125 个推荐主题只作主题关联。核对使用[课标登记表](../../content/standards)、[科学逐题清单](../R848/questions.csv)及[文科更正表](../R848/corrections.csv)，同时检查撤回的对应。仅任务、学段和附录对照不算原题直引。仍保留其他原题各自的暂缓或证据说明。

原有 337 项沿用任务编号，新增 24 个补充入口。原题和九科图谱数字不变。本轮对 361 个模型检查了 21,790 组状态，并逐项检查了专项互动入口，仅有图片、音频或共用知识卡的条目不能通过。该检查不代表教材全部收齐或每个互动的教学质量相同。

| 原库主任务接入方式 | R888 | R889 |
| --- | ---: | ---: |
| 可直接打开专项互动 | 18,192 | 18,192 |
| 使用所在卡片的共用教具 | 0 | 0 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[分年级清单](grade-coverage.csv)按学习页年级列出 14 门学科的 92 组记录。另有补充入口 3,594 个，其中 3,594 个可打开专项互动，0 个未单独接入。

[加练规则](../R865/variants.js)按原任务编号、学习年级、标题和学习目标核对。1,400 组中，306 组已有独立专项互动。其余 1,094 组均可打开原任务的专用教具。加练保留自身的题目、资料和进度。复用数列在清单最后一栏，不计作新模型或新知识点。

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R888 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R889/build.py
python3.13 -m zipfile -e handoff/R889/Knowhow-R889.zip target/r889-check
node tests/check_r849.cjs target/r889-check
node tests/check_r889_models.cjs
node tests/check_r877_compare.cjs target/r889-check/index.html
node tests/check_r889_grades.cjs target/r889-check
node tests/check_r889_scope.cjs target/r889-check --check
node tests/check_r833_ui.cjs target/r889-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 865 866 867 868 869 870 871 872 873 874 875 876 877 878 879 880 881 882 883 884 885 886 887 888 889
do
  node tests/check_r${version}_ui.cjs target/r889-check/index.html
done
node tests/check_r849_coach.cjs target/r889-check
node tests/check_r854_coach.cjs target/r889-check
node tests/check_r854_controls.cjs target/r889-check
```

更改映射时，运行 `python3.13 handoff/R889/build.py --preview target/r889-check` 和 `node tests/check_r849.cjs target/r889-check --write`，再执行 `python3.13 handoff/R889/build.py --write`。解压到新目录后重跑核验。
