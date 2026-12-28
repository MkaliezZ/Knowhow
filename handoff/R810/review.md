# 数学与英语的跨科必要先修复核

核查时，全库有 85 条跨科 `required` 关系涉及数学或英语。逐条对照两端学习目标、双方各一道基础题及终点一道迁移题。按完成终点目标所需的最小技能判断，关联案例相似不代表必须先学。其中 79 条保留为必要先修，6 条改为辅助。英语农田报告另将已有的单位量计算关系升为必要先修。逐条依据见[跨科复核表](cross-review.csv)。

| 原起点 → 终点 | 题目证据与教学提示 |
| --- | --- |
| `math.system-mix-by-conserving-component-and-total-mass` → `biology.regulation-salt-water-separate-inventory-and-concentration` | 生物 q3 先算剩余体积 100－20，再按 20÷80×100 算出每百格含盐 25 份。可用 `math.compare-unit-rate-choice-by-division` 代替混合溶液方程。 |
| `math.two-time-series-common-axes-comparison` → `biology.ecology-consumer-resource-lag-and-alternative-drivers` | 生物 q1 给出 6 月和 8 月两个峰值月份，q3 追问取食证据。保留共同时间轴为读图辅助。 |
| `math.compare-two-variable-unit-yields-by-dividing-normalized-quantities` → `english.farm-report-normalize-area-and-read-environmental-conditions` | 英语 q1 求每块平均产量，q3 比较每公顷产量，无需再求两个代数式的商。已把 `math.compare-unit-rate-choice-by-division` 改为必要先修。 |
| `math.ratio-order-normalize-units-simplify` → `history.qing-population-growth-and-land-per-person` | 历史 q3 比较 300 亩对应 100 人与 400 亩对应 200 人。改用 `math.compare-unit-rate-choice-by-division` 更贴合，保留“亩/人”这个单位。 |
| `math.two-time-series-common-axes-comparison` → `history.interpret-historical-statistics-with-units-and-context` | 历史 q2 追问连线上是否均有实测数据，q3 核对总量与人均量口径。可用 `math.line-chart-between-observations-unknown` 辅助读图。 |
| `math.vector-components-addition` → `physics.sum-signed-momenta-before-taking-a-system-magnitude` | 物理 q1 只需沿直线计算 6＋(−8)，q3 判断反向后的符号。优先采用 `math.signed-addition-net`，二维向量合成留作扩展。 |
