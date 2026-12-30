# R862 · 从花到果实，从微粒到地层

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R862/Knowhow-R862.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 截图 | 操作与观察 |
| --- | --- |
| [花朵外观](../../docs/screenshots/flower-outside.png) · [打开子房](../../docs/screenshots/flower-ovules.png) · [胚珠和种子](../../docs/screenshots/ovule-seed.png) | 点选花药和柱头，打开子房寻找胚珠。切换到发育图，追踪子房壁和胚珠分别形成的结构。 |
| [玉米剖面](../../docs/screenshots/corn-section.png) · [幼苗](../../docs/screenshots/seedling.png) · [根毛](../../docs/screenshots/root-hair.png) · [水分运输](../../docs/screenshots/water-route.png) | 对照菜豆和玉米，数胚中子叶的片数。拖动幼苗生长阶段，放大根毛区，沿导管找到叶脉。 |
| [呼吸作用](../../docs/screenshots/respiration.png) · [叶片遮挡](../../docs/screenshots/leaf-shade.png) | 选有机物，切换光合作用和有氧呼吸。移动上层叶片，观察下层直接受光的部分。 |
| [饱和](../../docs/screenshots/saturation.png) · [溶解度](../../docs/screenshots/solubility.png) · [盐田](../../docs/screenshots/salt-pan.png) · [一半溶液](../../docs/screenshots/half-solution.png) | 在给定温度和溶解度下，100 克水最多溶解 36 克示例溶质。加入 65 克时，未溶部分应为 29 克。再查曲线、蒸发后的晶体和取一半均匀溶液的结果。 |
| [望远镜](../../docs/screenshots/scope-resolution.png) · [热像](../../docs/screenshots/heat-map.png) · [测力计](../../docs/screenshots/force-angle.png) | 改变镜头的分辨能力，逐点核对温度色标，或转动测力计检查拉力方向。 |
| [光谱与温升](../../docs/screenshots/spectrum-end.png) · [微粒与体积](../../docs/screenshots/mixing-spaces.png) | 对比红端以外和参照探头的读数。把液面视图换成粒子类比，区分直接观察与解释。 |
| [圆柱视图](../../docs/screenshots/cylinder-top.png) · [圆锥体积](../../docs/screenshots/cone-volume.png) · [重排圆面](../../docs/screenshots/rearrange-circle.png) | 改变观察方向或调整对照体的底面与高。增加扇形份数，看拼成的形状怎样逐渐接近长方形。 |
| [平行四边形](../../docs/screenshots/diagonals.png) · [反弹角](../../docs/screenshots/bounce.png) | 改变夹角后核对两条对角线的长度和平方和。反弹图中分别以水平边和竖直边为参照。 |
| [地球剖面](../../docs/screenshots/earth-section.png) · [两颗恒星](../../docs/screenshots/two-stars.png) · [夏至昼长](../../docs/screenshots/summer-light.png) | 放大赤道半径和极半径的差值，回放同一时刻收到的两束星光，或在夏至图上改变纬度。 |
| [挤压](../../docs/screenshots/plates-push.png) · [张裂](../../docs/screenshots/plates-split.png) · [河流落差](../../docs/screenshots/river-height.png) · [风沙](../../docs/screenshots/wind-sand.png) | 切换板块相对运动的方向。比较河道的落差和海拔，再追踪被风带起的砂粒。 |

## 内容和依据

- [物理](physical.js)新增 165 个任务入口，含 92 类操作。原库物理 1,177 个主任务现均可按任务或题目进入互动。
- [数学](geometry.js)新增 247 个任务入口，涉及角、平行与垂直、四边形、圆和旋转体。
- [生物](plants.js)新增 212 个任务入口。剖面和连续画面用于辨认位置、过程和结构对应，图形与时间轴经过简化。生态记录为课堂示例。
- [化学](chem.js)新增 271 个任务入口，涉及物质分类、溶液、质量和变化证据。另修复了共用教具「静置后的三个观察窗」中取景框的描边。
- [科学](topics.js)新增 86 个要点、172 道原创计分题和 86 条可双向查看的关联。各条附浙教版教材印刷页和 PDF 定位，涉及 76 个教材页、36 条既有学段要求。年级依据教材册次，课标按第四学段对照。图解与配套题为另编内容。

## 覆盖和限制

新增 981 个互动入口，含 895 项原库主任务和 86 个新要点。多项任务可使用同一类模型。原题、既有课标登记和九科图谱数字不变。

| 原库主任务接入方式 | R861 | R862 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 7,232 | 8,127 |
| 使用所在卡片的共用教具 | 10,960 | 10,065 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R861 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R862/build.py
python3.13 -m zipfile -e handoff/R862/Knowhow-R862.zip target/r862-check
node tests/check_r849.cjs target/r862-check
node tests/check_r862_models.cjs
node tests/check_r833_ui.cjs target/r862-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860 861 862
do
  node tests/check_r${version}_ui.cjs target/r862-check/index.html
done
node tests/check_r849_coach.cjs target/r862-check
node tests/check_r854_coach.cjs target/r862-check
node tests/check_r854_controls.cjs target/r862-check
```

更改映射时，运行 `python3.13 handoff/R862/build.py --preview target/r862-check` 和 `node tests/check_r849.cjs target/r862-check --write`，再执行 `python3.13 handoff/R862/build.py --write`。解压到新目录后重跑核验。
