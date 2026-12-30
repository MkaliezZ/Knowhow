# R860 · 地轴、分式、图注和活动方框

[完整离线包](https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/R860/Knowhow-R860.zip) · [校验值](SHA256SUMS.txt) · [逐卡清单](interaction-coverage.csv) · [定制活动和自备 API](../R854/README.md#定制互动) · [开源依赖](../../NOTICE.md)

完整解压后打开 `index.html`。首页与导航保留原有布局和 R833 标识。从知识库进入具体任务，也可以在「课标与原题」查编号。先操作、再展开解释，原有共用教具可在下方展开。教具不计分，配套题按原流程判分。仅查看外部原件和可选的在线生成需要联网。

## 试一试

| 学科与截图 | 操作 | 观察 |
| --- | --- | --- |
| 地理 · [地轴](../../docs/screenshots/tilt-orbit.png)、[黄河](../../docs/screenshots/river-sections.png)、[梯田](../../docs/screenshots/terraced-slope.png) | 把地轴偏离垂线的角度调到 23.5°，切换地球位置。沿黄河找两处分界点，或改变梯田段数。 | 与轨道面夹角为 66.5°。河流图表达站点次序，坡面图表达分段高差。 |
| 地理 · [气候图](../../docs/screenshots/rainfall-month.png)、[地形雨](../../docs/screenshots/upslope.png)、[锋面雨](../../docs/screenshots/weather-front.png) | 移动月份指针，再比较不同抬升原因与水汽条件。 | 同一个月的气温和降水要分别读数。空气抬升后还要看水汽条件。 |
| 地理 · [分水岭](../../docs/screenshots/rain-basin.png)、[坡面覆盖](../../docs/screenshots/hillside-cover.png)、[化石](../../docs/screenshots/rock-drift.png) | 追踪河道，保持雨量不变切换植被，移动两侧模拟地块。 | 对照山脊、泥沙去向和同类化石的位置。 |
| 数学 · [分式](../../docs/screenshots/cancelled-hole.png)、[剪角](../../docs/screenshots/cut-corners.png)、[乘负数](../../docs/screenshots/multiply-negative.png) | 在约分模型把 x 调到 3。在剪角模型把 x 调到 2.5。 | 原分式分母为零，另一边仍可代入。剪角模型中四个角的总面积是 25。 |
| 英语 · [图注](../../docs/screenshots/moon-caption.png)、[找鱼](../../docs/screenshots/fish-colour.png)、[邮票](../../docs/screenshots/stamp-price.png)、[温度](../../docs/screenshots/english-thermometer.png) | 翻到下一幅并更换图注，按颜色点选对象，增加邮票张数或调整温度。 | 核对文字能否由这幅图支持。四张 25 美分的邮票合计一美元，20°C 对应 68°F。 |
| 综合实践 · [活动方框](../../docs/screenshots/frame-shear.png)与[加固后](../../docs/screenshots/braced-frame.png) | 在 `practice.r860.036` 横向移动上边，保持计划横移量不变，加入定长对角杆。 | 比较计划与实际位移，解释三角形怎样限制变形。 |
| 综合实践 · [古亭](../../docs/screenshots/pavilion-year.png)、[相册比例尺](../../docs/screenshots/album-scale.png)、[年代间隔](../../docs/screenshots/spaced-years.png) | 分别打开 `practice.r860.008`、`.048`、`.055`。 | 分清构件年代与始建时间，借比例尺校正放大倍数，再比较等距排版与真实时间间隔。 |

## 内容和依据

- [地理](geoplus.js)增加 733 个任务入口，共 203 类操作。示意图用于解释空间关系，数值示例用于比较条件。实际地名、位置和统计值以对应原件为准。
- [数学](numbers.js)增加 459 个任务入口，涉及不等式、函数、方程组、分式和数轴等。
- [英语](englishmore.js)增加 470 项，含 90 个数字与单位任务、167 个分类与信息提取任务、129 个读图任务和 84 个时序任务。情境与插图由本库另编，口述线索用文字呈现，保留原题已有的音频与图片。
- [综合实践活动](practicemore.js)根据[教育部指导纲要和附件 2 至 6](https://hudong.moe.gov.cn/srcsite/A26/s8001/201710/t20171017_316616.html)新增 62 个要点、124 道原创题、62 条可双向查看的关联。一至九年级 125 个不同推荐主题均有对应的独立练习。推荐主题按学段登记，具体练习年级为教学建议，仍需保留实际活动记录与现场评价。

## 覆盖和限制

新增 1,724 个互动入口，含 1,662 项原库主任务和 62 个新增要点。地理原库 1,248 项都能按任务或题目进入互动。不同任务可共享绘图逻辑。九科图谱和教材原题数字不变。

| 原库主任务接入方式 | R859 | R860 |
| --- | ---: | ---: |
| 按任务或题目接入教具、语境配对或媒体 | 4,290 | 5,952 |
| 使用所在卡片的共用教具 | 13,902 | 12,240 |
| 没有内置教具 | 0 | 0 |
| 合计 | 18,192 | 18,192 |

[原库主任务](../R849/coverage.csv)包含资料，同一知识点可能有多个任务。多项任务也可以用同一模型探索不同条件。是否已接入不能代替逐项教学审查，年级和教材覆盖仍在补查。[缺件记录](../R848/README.md)

## 核验

构建脚本固定使用 R859 底包。以下命令在仓库根目录执行，浏览器测试需要 Node、Playwright 和 Chrome。

```sh
python3.13 handoff/R860/build.py
python3.13 -m zipfile -e handoff/R860/Knowhow-R860.zip target/r860-check
node tests/check_r849.cjs target/r860-check
node tests/check_r860_models.cjs
node tests/check_r833_ui.cjs target/r860-check/index.html --r848
for version in 849 850 851 852 853 854 855 856 857 858 859 860
do
  node tests/check_r${version}_ui.cjs target/r860-check/index.html
done
node tests/check_r849_coach.cjs target/r860-check
node tests/check_r854_coach.cjs target/r860-check
node tests/check_r854_controls.cjs target/r860-check
```

更改映射时，运行 `python3.13 handoff/R860/build.py --preview target/r860-check` 和 `node tests/check_r849.cjs target/r860-check --write`，再执行 `python3.13 handoff/R860/build.py --write`。解压到新目录后重跑核验。
