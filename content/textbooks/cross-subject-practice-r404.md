# 跨科任务 · 把数量和叙述放回具体情境

按题中给出的记录作答。每题都可展开核对参考答案及两种能力之间的关系。纸面材料用于分析记录，不能替代听力和实际操作测评。

## 1. 数学 → 信息科技 · 用一次答错改答对的分差还原答题数

答题游戏共10题，每题必答，对一题加3分，错一题扣1分。程序从全错开始，每轮把一道错题改成对题，总分小于18就继续。它第几轮停止？

<details>
<summary>参考答案与关联</summary>

初值为负10分，每轮增加4分。第6轮是14分，还要继续。第7轮是18分，条件不再成立，此时答对7题。

先算清一次替换的分差，再逐轮追踪循环停止的边界。

`math.account-for-both-gained-and-avoided-lost-points-in-a-score-swap` → `it.trace-branch-and-loop-exit`

</details>

## 2. 数学 → 道德与法治 · 先给另一类留一份再确定列表终点

社区阅览室有20个展示位。两组约定都参展，甲每件占3位，乙每件占4位。公约规定另留1位放公共说明。列举方案时甲最多列到几件？

<details>
<summary>参考答案与关联</summary>

先留公共说明1位和乙至少1件的4位，剩15位，甲最多5件。5件甲加1件乙和说明刚好占20位。

列举上限时同时保留公共规则和双方约定所需的空间，能检查方案是否真的可行。

`math.bound-the-shorter-enumeration-by-reserving-one-of-the-other-kind` → `civics.public-courtesy-and-promises`

</details>

## 3. 数学 → 劳动 · 工期变动时用原计划还原任务总量

劳动计划写“每天装订18册，做5天”。实际改用分组方式，3天完成同样数量，验收全部合格。如何填写计划、过程和成果三栏？

<details>
<summary>参考答案与关联</summary>

计划共90册，原定5天。过程记录改为分组、3天完成，平均每天30册。成果填验收合格90册。不能把平均30册写成每天实测都为30册。

任务总量不变可用于核对进度，但计划数、过程记录和验收数量要分栏保存。

`math.hold-total-work-fixed-when-the-completion-time-changes` → `labor.separate-a-work-plan-from-observed-outcomes-on-a-task-sheet`

</details>

## 4. 数学 → 道德与法治 · 比较整船组合的座位数和总租金

班级模拟租船，22人，大船8座80元，小船6座65元。班委先公布座位够用且总价最低的标准，直接选3艘大船，没有征求意见。请提出更省钱的组合并补全决策程序。

<details>
<summary>参考答案与关联</summary>

2大1小正好22座，费用225元。3大要240元，1大2小只有20座，4艘至少260元。应让各组提出方案、核对座位和总价，再公开说明选择理由。

列出整船组合能让事前公布的标准接受全班核查，算出低价也不能省略表达意见的机会。

`math.minimize-boat-hire-cost-with-spare-seats-and-whole-boats` → `civics.transparent-decision-before-announcing-result`

</details>

## 5. 数学 → 语文 · 有截止日期时用余数检查每天的最低计划量

为了给读书会找两位人物作比较，要在6天内读完故事和人物资料共83页。若每天最多安排13页够吗？前两天只读了23页，剩下四天每天至少要允许读多少页？

<details>
<summary>参考答案与关联</summary>

6天最多78页，不够。起初每日上限至少要14页。还剩60页，后四天每天要能安排15页，可在各天标出人物行动和对应资料供比较。

先根据余数核查截止日期，再用实际进度调整阅读安排，才能给比较任务留足材料。

`math.round-a-minimum-daily-plan-up-when-a-deadline-leaves-a-remainder` → `chinese.build-a-reading-plan-from-purpose-and-available-materials`

</details>

## 6. 数学 → 道德与法治 · 在分段计价中只把超出部分按计费单位进一

模拟车费规则为前3千米10元，超出部分每满1千米加2元，不足1千米也计1千米。里程单记4.2千米，发票只写交通费14元。金额吻合吗？只凭发票能还原确切里程吗？

<details>
<summary>参考答案与关联</summary>

超出1.2千米，按2千米加4元，吻合。超过4千米且不超过5千米都可能收14元，发票金额不能单独证明行驶了4.2千米。

分段计价会让一段里程对应同一个金额，因此核对交易金额和证明实际路程需要不同记录。

`math.charge-only-the-excess-distance-in-whole-fare-units` → `civics.distinguish-a-sales-invoice-from-a-tax-payment-record`

</details>

## 7. 数学 → 物理 · 在同一个算式里给同一字母始终代入同一个数

某人去程走了 x 米，返程沿原路回到出发点。全程共用100秒，取 x=120。能把平均速度写成 (120+100)÷100 吗？

<details>
<summary>参考答案与关联</summary>

不能。路程是 x+x，两处 x 都代120，100是时间数值。平均速度是240÷100=2.4米每秒。

同一个符号始终表示同一段距离，能防止把计时数据误代入返程路程。

`math.treat-the-same-letter-as-the-same-current-number-and-test-a-value-in-every-occurrence` → `physics.scalars-speed`

</details>

## 8. 数学 → 信息科技 · 各组上限不同时先相加再多取一件求保证量

抽签袋里红、蓝、黄签各有10张，不放回抽取。模型声称抽6张就一定有红签至少2张、蓝签至少3张或黄签至少4张，理由是颜色只有三种。给一个反例，再找最少保证张数。

<details>
<summary>参考答案与关联</summary>

1红、2蓝、3黄共6张，三条都没达到。这也是三类分别未达标时的最大总数。再取一张必有一类达标，所以要7张。

把模型说的“一定”改写成可以逐项核对的条件，用各类不同上限构造反例，再证明修正值足够。

`math.adjust-a-guaranteed-threshold-when-different-groups-have-different-limits` → `it.check-generated-reasoning-against-task-constraints`

</details>

## 9. 数学 → 语文 · 先数满额次数再与折扣价比较

表中同一批文具标价238元。甲店每满100元减18元，乙店全部打八五折。小报写“乙店打折，所有购物都比甲便宜”。请用金额改写。

<details>
<summary>参考答案与关联</summary>

甲店够两档，实付202元。乙店实付202.30元。这批文具在甲店少付0.30元，不能从一批文具推断所有订单。

先按档数算出可比的实付金额，再把结论限定到表中记录的这批商品。

`math.count-complete-spending-thresholds-before-comparing-a-percentage-discount` → `chinese.information-table-summary`

</details>

## 10. 数学 → 地理 · 用各盒容量的总和证明必有一盒超过限额

模拟区域甲、乙、丙在同一供水标准下最多分别支持2万、3万、4万人。若没有区外供水，安排90001人能否让每个区域都不超限？若提高单位用水量，原上限还能直接沿用吗？

<details>
<summary>参考答案与关联</summary>

不能。三个上限合计90000人，多出1人，无论怎样分配都至少一地超限。单位用水量提高后要重新核算各地上限。

把各地在同一资源标准下的容量相加可判断总体能否容纳，标准改变时要先更新容量。

`math.pep6a-pigeon-limit` → `geography.population-capacity-resource-bottleneck-and-assumptions`

</details>

## 11. 数学 → 物理 · 验算候选分解是否等价且有无明显可继续分解的因式

纸面小车模型质量为 4 千克，初速为每秒 3 米，末速为每秒 x 米。按合力总功等于末动能减初动能、动能等于质量乘速度平方的一半，某同学写总功为 2(x²−9) 焦。这是否等价且已在整数范围内完全分解？当 x＝5 时，若一项力做功 40 焦，余下唯一一项力做功多少？

<details>
<summary>参考答案与关联</summary>

总功为 2x²−18 焦，乘回可知原写法等价，但应继续分为 2(x−3)(x＋3)。代入 5 得合力总功 32 焦，另一项为 32−40＝−8 焦。

先乘回核实动能差的系数，再拆平方差，能准确求出合力总功，并由各力功的代数和辨认负功。

`math.audit-factored-result-for-remaining-common-factors-and-equivalence` → `physics.work-net-kinetic`

</details>

## 12. 地理 → 数学 · 延长中位线构造等长的对边

地块 △ABC 中 D、E 分别是 AB、AC 的中点，实地 DE 长 150 米。把 DE 向 E 外侧延长到 F，使 EF＝DE。说明 DF 和 BC 的关系。要将地块的东西跨度 BC 和南北跨度 200 米画入宽 12 厘米、高 9 厘米的地图框，比例尺 1∶2000、1∶2500、1∶3000 中最大可用的是哪个？

<details>
<summary>参考答案与关联</summary>

△ADE 与 △CFE 按边角边全等，得 AD 与 CF 平行且等长。又 AD＝DB，所以 DBCF 是平行四边形，DF 平行且等于 BC，均为 300 米。1∶2000 需 15×10 厘米，1∶2500 需 12×8 厘米，恰能放入且比 1∶3000 大，选 1∶2500。

先将中位线延长一倍并借助全等三角形还原实地跨度，再同时核对纸面宽、高两项限制，才能选出能容纳全图的最大比例尺。

`geography.choose-the-most-detailed-scale-that-fits-two-paper-dimensions` → `math.bnu-eight-lower-extension`

</details>

## 13. 数学 → 化学 · 用拼出的矩形反推面积因式

同种板材拼成正方形，图中有边长分别为 x 厘米和 2 厘米的正方形各一块，另有长 x 厘米、宽 2 厘米的长方形两块，互不重叠。各板厚 0.5 厘米，密度每立方厘米 2.7 克。把总面积写成边长乘积，并求 x＝4 时整板质量。

<details>
<summary>参考答案与关联</summary>

面积为 x²＋4x＋4＝(x＋2)(x＋2) 平方厘米。x＝4 时面积为 36 平方厘米，体积为 36×0.5＝18 立方厘米，质量为 18×2.7＝48.6 克。

从拼图中识别两块长方形贡献的中间项，能还原整板底面积，再用厚度连接面积和体积，最后按密度求质量。

`math.bnu-eight-lower-four-parts` → `chemistry.hujiao-nine-upper-folio-133`

</details>

## 14. 数学 → 物理 · 把反向的二项式统一成公共括号

两份独立的物体温度记录均无物态变化。甲的热容为每摄氏度 9 焦，从 b℃ 变为 a℃，乙的热容为每摄氏度 4 焦，从 a℃ 变为 b℃。吸热计正、放热计负，热量等于热容乘末温与初温之差。合计热量怎样化简？若 a＝28、b＝20，结果表示什么？

<details>
<summary>参考答案与关联</summary>

合计为 9(a−b)＋4(b−a)＝(9−4)(a−b)＝5(a−b) 焦。代入后甲吸热 72 焦，乙放热 32 焦，合计为正 40 焦，表示两份记录合计净吸热 40 焦。

把反向二项式统一为同一温差后，可保留吸热与放热的相反符号，避免把两份热量的大小直接相加。

`math.bnu-eight-lower-grouped` → `physics.calculate-sensible-heat-with-the-actual-temperature-change`

</details>

## 15. 地理 → 数学 · 辨认一次半转对应的两幅图

地图甲的北箭头朝纸面上方，车站在中心 O 的右上方，博物馆在 O 的正左方。乙图的北箭头朝下，车站在 O 的左下方，博物馆在正右方，各自到 O 的距离不变，车站所在方向恰为对角方向。乙图的标记是否符合一次半转？车站和博物馆相对 O 的实际方位变了吗？

<details>
<summary>参考答案与关联</summary>

符合。三个方向标记都反向，同一地点到 O 的距离保持不变。乙图中纸面下方是北，左方是东，车站仍在东北，博物馆仍在正西。

先用指向标读取旋转地图的实际方向，再检查图上各点是否移到关于中心的对面，就能辨认整幅图的一次半转。

`geography.map-orientation-arrow` → `math.bnu-eight-lower-halfturn`

</details>

## 16. 数学 → 物理 · 按最高次数组合最简公分母

某节点的纸面电流图只有一路流入、两路流出。稳定时两路流出电流按安计分别为 1/(6x²y) 和 1/(9xy³)，x、y 是正数且没有单位。求两式的最简公分母及流入电流。当 x＝2、y＝1 时，流入电流是多少？

<details>
<summary>参考答案与关联</summary>

系数取 6 和 9 的最小公倍数 18，字母各取最高次，公分母为 18x²y³。流入电流等于两路流出之和，为 (3y²＋2x)/(18x²y³) 安。代入得 7/72 安。

在分流点先确定哪些电流应相加，再用各因式的最高次数构造最简公分母，才能把不同形式的支路读数合成干路电流。

`math.bnu-eight-lower-least-den` → `physics.balance-branch-currents-at-splitting-and-merging-junctions`

</details>

## 17. 数学 → 物理 · 用三条平行线扩展等边图形

图纸甲为边长 4 厘米的等边三角形，过三个顶点各画一条与对应对边平行的直线，围成图纸乙的大三角形。两份样品档案中的金属丝长度各等于对应图形周长，均以直丝记录两端电阻。材料、粗细、温度相同，电阻与长度成正比。甲丝电阻 3 欧，乙丝电阻多少？

<details>
<summary>参考答案与关联</summary>

甲的三个顶点是乙三边的中点，乙边长为 8 厘米。甲乙周长分别为 12 和 24 厘米，乙丝长度加倍，其他条件相同，电阻为 6 欧。

平行线扩展给出两图周长之比。把这个比换成导线长度之比，再核实材料、粗细和温度，才能解释电阻差异。

`math.bnu-eight-lower-outer` → `physics.compare-conductor-resistance-by-isolating-length-area-and-material`

</details>

## 18. 道德与法治 → 数学 · 在相同预算下求数量与单价的变化

虚构班级采购有两张发票，第一次同款笔记本每本 8 元，第二次每本 6 元，两次都恰好花完 72 元且只买这一款。第二次另有一条“赠送 2 本”的记录。第二次比第一次多买几本？能否把赠品也记为按票面单价购买？

<details>
<summary>参考答案与关联</summary>

第一次买 72÷8＝9 本，第二次买 72÷6＝12 本，多买 3 本。另赠的 2 本增加实收数量，但不属于票面单价对应的购买量，不能算成多买 5 本。

分清发票上的交易数量和赠品数量，才能把固定预算除以单价得到的购买量与实际收到的数量分别核对。

`civics.distinguish-a-sales-invoice-from-a-tax-payment-record` → `math.bnu-eight-lower-shopping-budget`

</details>

## 19. 数学 → 物理 · 先化简再代入数值求和

纸面轨迹上一个点向东走 x 米，再向西走 (x²−1)/(x＋1) 米，全程共用 10 秒，x＞1。先化简全程的路程与有向位移，再算 x＝9 时的平均速率与平均速度，规定向东为正。

<details>
<summary>参考答案与关联</summary>

返程长度化为 x−1 米，路程为 x＋(x−1)＝2x−1 米，位移为 x−(x−1)＝1 米。代入 9，平均速率为每秒 1.7 米，平均速度为向东每秒 0.1 米。

先化简分式再与整式相加或相减，能在同一时间段内分别求路程总和与有向位移，避免混用平均速率和平均速度。

`math.bnu-eight-lower-simplify` → `physics.compare-a-combined-trip-average-velocity-with-average-speed-using-the-same-window`

</details>

## 20. 数学 → 物理 · 判定有一个六十度角的等腰三角形

两个大小均为 6 牛的共点力夹角为 120°。把第二个力的箭头平移到第一个箭头末端，方向保持不变。首尾相连的三角形在连接处的内角是多少？合力大小是多少？

<details>
<summary>参考答案与关联</summary>

连接处内角为 180°−120°＝60°。两条力边等长，夹角为 60° 的等腰三角形是等边三角形，首端到末端的合力大小为 6 牛，处于 0 到 12 牛的可能范围内。

识别等腰三角形中的 60° 角，可以用力的首尾相接图直接求合力，同时辨清原来两力的夹角与三角形内角。

`math.bnu-eight-lower-sixty` → `physics.bound-and-solve-a-resultant-from-vector-angle-and-component-information`

</details>

## 21. 数学 → 物理 · 通过半转拼合两个全等三角形

△ABC 绕 BC 中点 O 半转后与另一三角形拼合，A 的像为 A′。图中 AO＝3 厘米，A 和 A′ 各标一个等量正点电荷。已知单个正电荷在 O 的场强大小为 4 牛每库仑，方向从该电荷指向 O。求 AA′ 的长度及 O 的合场强。

<details>
<summary>参考答案与关联</summary>

半转使 B、C 互换，A、O、A′ 共线且 AO＝OA′，所以 AA′＝6 厘米。两个场强在 O 都为 4 牛每库仑，方向相反，合场强为零。

拼合全等三角形时先找到半转中心，能证明两个场源关于同一场点对称，从而确定场强矢量的相对方向。

`math.bnu-eight-lower-square-pair` → `physics.electric-field-vector-superposition`

</details>

## 22. 数学 → 物理 · 过中心的截线被中心平分

平行四边形纸图中 O 是两条对角线的交点，通过 O 的直线在两条对边上分别交于 E、F，OE＝4 厘米。两处各标一个等量正点电荷，O 处的正试探电荷受到每个场源的力均为 3 个单位。说明 OF 的长度，并判断只将 F 处电荷改为等量负电荷后合力怎样变化。

<details>
<summary>参考答案与关联</summary>

过中心的截线被 O 平分，所以 OF＝4 厘米。原来两力等大反向，合力为零。改号后 E 处的排斥力和 F 处的吸引力都指向 F，合力为 6 个单位，方向从 O 指向 F。

由中心截线被平分确定试探点与两场源等距，再分别核对电荷符号，能判断等大的作用力到底相消还是相加。

`math.bnu-eight-lower-transversal` → `physics.charge-middle-flip`

</details>

## 23. 数学 → 语文 · 沿各边所在直线观察其他顶点是否处在同一侧，找到能否否定凸性的反例边

有人断言“所有没有自交的五边形都是凸的”。一张核验卡记录某五边形不自交、无三点共线，沿其中一条边 AB 所在直线看，顶点 C、D 在左侧，E 在右侧。这是有效反例吗？能否进一步断言这类五边形全都不凸？

<details>
<summary>参考答案与关联</summary>

是有效反例。它满足不自交的前提，而 AB 两侧都有其余顶点，不满足凸多边形的同侧条件。一个反例只能推翻“全部是凸的”，不能证明“全部不凸”。

沿边检查凸性提供了具体反例。检查这个例子是否符合原前提、能推翻多强的结论，可训练议论中使用反例的准确性。

`math.classify-a-quadrilateral-as-convex-by-testing-the-lines-through-its-sides` → `chinese.counterexample-universal-claim`

</details>

## 24. 地理 → 数学 · 在已知夹角或两个底角时选择合适的尺规构造顺序

地图比例尺为 1∶5000，直线 AB 在图上长 4 厘米。要用原比例尺还原三角形地块，记录甲给出实地 AC 长 150 米和 ∠BAC 角样，记录乙只给 ∠BAC 与 ∠ABC 两个角样。两份记录均能确定非退化三角形。各应怎样从 AB 定位 C？

<details>
<summary>参考答案与关联</summary>

甲中 150 米换成 15000 厘米，图上 AC 长 3 厘米。在 A 复制夹角，沿新射线截取 3 厘米即得 C。乙在 AB 同侧从 A、B 分别复制两端角，两条射线交于 C。

按地图比例尺把实地距离转成图上边长，可以判断哪一份资料要在角边上截长，哪一份只需依靠两条方向线交会。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.construct-triangle-by-copying-included-angle-or-endpoint-angles`

</details>

## 25. 数学 → 信息科技 · 固定一条边，按贴着它的三角形分类清点凸多边形的不同剖法

流程图统计带编号凸多边形的三角剖分。固定边为首尾顶点连线，枚举紧贴该边的三角形的第三个顶点，两侧剖法数相乘后累加。退化为一条边及三角形时都返回 1。有份伪代码在每次循环时用本次乘积覆盖旧总数。以四边形和五边形核对，应怎样修改，递归为何会结束？

<details>
<summary>参考答案与关联</summary>

循环前总数置零，每轮都把本次乘积加到总数。四边形得到 1＋1＝2 种，五边形得到 2＋1＋2＝5 种。每个子问题顶点数都变少，最终遇到两点或三点的返回条件。

固定边的第三顶点把剖法分成互不重叠的类别。按这些类别跟踪累计值和子问题规模，就能检查流程图与伪代码的更新和停止条件。

`math.count-triangulations-by-the-unique-triangle-on-a-chosen-polygon-edge` → `it.senior-translate-and-check-a-bounded-algorithm`

</details>

## 26. 数学 → 物理 · 由矩形沿对角线折叠后的等角找等距离，再求折边与对边的交点

矩形纸面路径 ABCD 中，AB＝6 米、AD＝10 米。图形沿 BD 折叠，C 的像为 C′，射线 BC′ 交 AD 于 E。动画中的点从 A 经 E 到 B。用折叠关系求它的路程和位移大小。

<details>
<summary>参考答案与关联</summary>

折叠得 ∠EBD＝∠CBD，由 BC 平行 AD 得 ∠CBD＝∠BDE，故 BE＝DE。设 AE＝x，则 x²＋36＝(10−x)²，求得 x＝3.2，BE＝6.8。路程为 10 米，位移大小为起终点直线距离 6 米。

折叠保角与平行关系给出了未知路段的等长条件。求出折线路段后可与起终点距离比较，区分累计路程与位移大小。

`math.find-the-side-intersection-of-a-diagonally-folded-rectangle-from-equal-distances` → `physics.yue-it-systems-segment-rules`

</details>

## 27. 地理 → 数学 · 用三边都为原三边一半说明各小块全等，再推出周长与面积关系

模拟人口地图中，一个面积 16 平方千米、人口 8000 的三角形地区被三条中位线分成四块。中央一块有 2400 人。为什么能把四块看作等面积？中央一块的人口密度比全区平均值高多少？

<details>
<summary>参考答案与关联</summary>

每块三边分别为原三边的一半，四块按三边对应相等判定全等，故每块面积 4 平方千米。中央为每平方千米 600 人，全区为每平方千米 500 人，中央高出每平方千米 100 人。

人口密度比较必须先确定各区面积。由中位线证明小三角形全等，才能把面积四等分，避免把边长减半误当成面积减半。

`geography.population-density-denominator` → `math.partition-a-triangle-into-four-congruent-pieces-using-all-three-midsegments`

</details>

## 28. 数学 → 物理 · 检查扩分引入的额外限制

虚构电阻档案写明某定值电阻为 3 欧，模型用参数 x 记录电压 6x 伏、电流 2x 安。有人把 3/1 扩成 6x/(2x)，据此声称这条式子在 x＝0 时也能用电压除以电流求电阻。问题在哪里？

<details>
<summary>参考答案与关联</summary>

扩分时分子分母同乘 2x，要求 x≠0。x＝0 时电压和电流均为零，0/0 没有意义。档案仍给出电阻为 3 欧，但不能从这一组零读数单独算出阻值。

扩分新增的非零限制能解释欧姆定律变形的适用范围，避免把仪表读数无法作商误判为电阻为零。

`math.preserve-a-fraction-domain-when-introducing-a-variable-factor` → `physics.ohm-test-fixed-resistor`

</details>

## 29. 数学 → 物理 · 用截线与两条对边组成的一对三角形，结合已知对角线被平分推出两半截线相等

纸面杠杆沿 EF 放置，支点 O 是平行四边形 ABCD 的对角线交点，E 在 AB 上、F 在 CD 上，E、O、F 共线。已知 OE 为 5 厘米。请先用 △AOE 与 △COF 说明 OF 的长度。若 E、F 处有方向相同且垂直于杆的力，大小分别为 6 牛和 5 牛，忽略杆重，能平衡吗？

<details>
<summary>参考答案与关联</summary>

AO＝CO，两组角 ∠AOE 与 ∠COF、∠EAO 与 ∠FCO 分别由对顶角和平行线得相等，所以两三角形全等，OF 也是 5 厘米。两侧力与力臂的乘积分别为 30 和 25 牛厘米，不能平衡。

先从原对角线被平分推出新截线被平分，才能确定两侧力臂，比较力和力臂的乘积可检查杠杆平衡。

`math.prove-a-central-chord-through-a-parallelogram-diagonal-intersection-is-bisected` → `physics.suke9-upper-balance-table`

</details>

## 30. 数学 → 物理 · 把相邻整数乘积的倒数拆成两项差，再计算有限和

同一电荷依次经过四个位置，第 k 个位置的电势能为 12/k 焦，k 依次取 1、2、3、4。每段电势能减少量为 12/[k(k＋1)] 焦。请拆项相加，并判断若把各位置电势能统一改记为原值减 3 焦，总减少量会不会变。

<details>
<summary>参考答案与关联</summary>

每段拆成 12/k−12/(k＋1)，三段相加为 12−6＋6−4＋4−3＝9 焦。改选零点使每段两端同时减 3 焦，差值不变，总减少量仍是 9 焦。

将相邻分式写成差能看清中间位置为何抵消，也能解释同一电荷的电势能零点平移不改变两点间的差。

`math.telescope-adjacent-reciprocal-differences-and-check-finite-remainder` → `physics.reset-a-reference-for-a-potential-energy-table-without-changing-its-differences`

</details>

## 31. 数学 → 物理 · 在直角三角形斜边高图中认出整体和两个子三角形的顶点配对

斜面剖面 △ABC 在 C 处直角，AC 为水平底边长 4 米，BC 竖直长 3 米，斜面 AB 长 5 米。由 C 向 AB 作垂线交于 D。把 CD 当作斜面的法线，指出 △ACD 和 △CBD 分别与 △ABC 的对应顺序，并求重力为 50 牛的物体沿斜面与垂直斜面的重力分量大小。

<details>
<summary>参考答案与关联</summary>

两组对应为 △ACD∽△ABC、△CBD∽△ABC，小三角形的 D 都对应大三角形的 C。重力与指向斜面内的法线夹角等于坡角 A，故沿斜面分量为 50×3/5＝30 牛，垂直斜面分量为 50×4/5＝40 牛。

斜边高分出的两个直角三角形给出法线与竖直线的夹角，从而能在重力分解时选对正弦与余弦。

`math.align-the-three-similar-right-triangles-created-by-the-altitude-to-a-hypotenuse` → `physics.yue-required-one-slope-weight`

</details>

## 32. 数学 → 物理 · 用象限与一个函数值条件共同限制反比例系数

等温气体模型中绝对压强 p 与体积 V 满足 p＝k/V。体积单位为升，压强单位为千帕。图线在第一象限，V＝2 时表压在 20 与 30 之间，不含端点。当地大气压为 100，绝对压强等于表压加大气压。求 k 的范围，另一条 V＝4、绝对压强为 62 的记录是否相容？

<details>
<summary>参考答案与关联</summary>

第一象限要求 k 为正。V＝2 时绝对压强在 120 与 130 之间，所以 240＜k＜260，单位为千帕·升。另一条记录给出 k＝4×62＝248，在该范围内，两者相容。

利用象限和指定输入的函数值压缩反比例系数范围，再核对等温关系时必须先把表压换成绝对压强。

`math.bound-a-reciprocal-coefficient-by-a-point-in-a-given-quadrant` → `physics.pick-absolute-gas-pressure-and-test-an-isothermal-inverse-relation`

</details>

## 33. 地理 → 数学 · 在纸面拱形模型中用矩形的两顶角核对可通过条件

一张比例尺为 1∶100 的正视图上，拱线模型的实际高度为 h＝5−x²/4 米，x 为离拱心竖线的有向水平距离，单位为米。图中矩形宽 4 厘米、高 3 厘米，中心线向右偏 1 厘米，底边在地面上。两个顶角都在拱线下方吗？

<details>
<summary>参考答案与关联</summary>

图上 1 厘米表示实际 1 米。两顶角横坐标为 1−2＝−1 和 1＋2＝3，高度均为 3 米。对应拱高分别为 4.75 米和 2.75 米，右顶角超出 0.25 米，不能完全放入。

统一图上距离和模型实际距离后，才能用中心偏移与半宽确定两个顶角，逐处核对拱形的高度限制。

`geography.map-scale` → `math.check-an-idealized-rectangular-load-against-both-sides-of-an-arch`

</details>

## 34. 数学 → 体育与健康 · 构造通过球门两端与候选点的参考圆，以相切证明候选点取得最大值

足球战术图中球门 AB 长 6 米，M 为中点。跑位线与球门线平行，相距 3 米，过 M 的垂线与跑位线交于 C。为什么 C 处看两门柱的夹角最大？若同伴传球瞬间，C 处队员在对方半场，球和倒数第二名对手距球门线分别为 5 米、4 米，按“比两者都更近即处于越位位置”的图例，能仅凭站位判为越位犯规吗？

<details>
<summary>参考答案与关联</summary>

以 M 为圆心、3 米为半径的圆过 A、B、C，跑位线垂直于 MC，故与圆相切。C 处直径所对角为 90°，其余点在圆外，所对角更小。3 米小于 5 米和 4 米，队员处于越位位置，但还需判断是否参与实际比赛才能认定犯规。

用相切圆找出视角最大的位置后，再把同一位置放回传球瞬间的场地图，区分几何上的有利位置、越位位置和越位犯规。

`math.maximize-a-fixed-goal-angle-on-a-parallel-line-by-a-tangent-reference-circle` → `pe.senior-football-module-1-review`

</details>

## 35. 数学 → 化学 · 用对数换元后利用二次方程根与系数的关系

两张模拟水溶液卡上，氢离子浓度以摩尔每升计的数值x分别是方程(lg x)²+10lg x+21=0的两个正根。按稀溶液近似pH=−lg x，先不用逐根求解写出两个pH之和，再求两者的浓度比，大值在前。

<details>
<summary>参考答案与关联</summary>

令u=lg x，两根之和为−10，故两个pH之和为10。分解得(u+3)(u+7)=0，pH分别为3和7，浓度数值之比为10⁻³÷10⁻⁷=10000。

把浓度的对数换成二次方程的未知量，用根与系数的关系直接得到pH之和，再核对浓度相差的倍数。

`math.bnu-log-quadratic-coeff` → `chemistry.convert-between-ph-and-hydrogen-ion-concentration-using-a-base-ten-logarithm`

</details>

## 36. 数学 → 物理 · 用底数和真数的幂次比简化同源对数

某衰变模型中一个半衰期后未衰变比例为1/2。若大量原子核的预计未衰变比例为2⁻⁵，利用log₍₁/₂₎(2⁻⁵)求经过的半衰期数。能否断定某个指定原子核恰在此时衰变？

<details>
<summary>参考答案与关联</summary>

底数为2⁻¹，真数为2⁻⁵，指数之比为−5÷(−1)=5，故经过5个半衰期。该比例描述大量原子核的统计规律，不能预告单个核的衰变时刻。

将每期剩余倍数和累计剩余比例写成同底幂，可以反求经过的半衰期数，再说明总体比例的适用范围。

`math.bnu-power-base-log-scale` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 37. 数学 → 物理 · 逐步记录振幅频率和初相改变后的曲线

量纲约定为秒和厘米。模拟振动从y=sin(πt)开始，先把振幅改为3，再把频率加倍，最后把初相增加π/2。逐步写式。最后曲线从t=0到下一个波峰需要多久？

<details>
<summary>参考答案与关联</summary>

依次为3sin(πt)、3sin(2πt)、3sin(2πt+π/2)。角频率为2π弧度每秒，周期1秒。起点在波峰，下一波峰在1秒，0.5秒处只是反向极值。

按顺序调整振幅、角频率和初相，才能由同状态再次出现的间隔核对周期，避免把峰谷间隔读成一整周期。

`math.bnu-r2-cascade` → `physics.recover-amplitude-period-and-angular-frequency-from-a-calibrated-vibration-graph`

</details>

## 38. 物理 → 数学 · 从时针分针的转动比例换算弧度和弧长

钟面分针长12厘米、时针长6厘米。半小时内分针走半圈，时针每12小时一圈。两针各转多少弧度？针尖走过的弧长之比是多少？能否因为共用中心就认为转角相同？

<details>
<summary>参考答案与关联</summary>

分针转π弧度，时针转π/12弧度。弧长分别为12π厘米和π/2厘米，分针与时针之比为24比1。两针虽同中心却非固定同转，不能套用同轴刚性轮的等转角结论。

分清共用中心与固定同转的区别后，可分别按各针周期求角位移，再用半径乘转角比较针尖路程。

`physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle` → `math.bnu-r2-dial`

</details>

## 39. 数学 → 物理 · 由相邻关键点区分上下翻转和竖直平移

原振动位移为2cos t厘米。新记录以固定标尺记位置，t=0时在下端1厘米，t=π时在相邻上端5厘米。新图是只向上平移，还是先上下翻转再平移？求位置函数、平衡位置和振幅。

<details>
<summary>参考答案与关联</summary>

上下端的中点是3厘米，振幅为2厘米。原图从上端开始，新图从下端开始，须先上下翻转再上移3厘米，位置为3−2cos t厘米。只平移不会调换峰谷。

用相邻峰谷的先后识别翻转，再从位置上下限求中点和半差，能分清坐标平移和振幅改变。

`math.bnu-r2-reflected-cos` → `physics.find-the-equilibrium-midline-before-measuring-harmonic-displacement-amplitude`

</details>

## 40. 数学 → 信息科技 · 追踪平行截去锥尖后各类棱的变化

一个高60毫米的正四棱锥被平行底面的平面截去顶部20毫米。保留的台体底面边长50毫米、顶面边长小于50毫米。按底面水平且边与平台对齐放置，打印范围为55×55×45毫米，固定层高0.2毫米。保留体有几条棱？几何尺寸能否容纳，按净高度需几层？

<details>
<summary>参考答案与关联</summary>

原底边4条，侧棱各保留一段共4条，新截面增加4条，共12条。外包尺寸50×50×40毫米，未超过范围。净高40毫米除以0.2毫米得200层，棱数不等于切片层数。

追踪截去锥尖后的边界和高度，可得到台体的几何外包尺寸，再据打印范围与层高核对切片记录。

`math.bnu-r2-solid-frustum-edges` → `it.senior-distinguish-mesh-geometry-from-a-printer-slice-plan`

</details>

## 41. 数学 → 物理 · 将二次齐次三角式按余弦平方归一为正切分式

理想振子振幅A为正，位移为Acos θ，θ随时间增加。动能K=E sin²θ，势能U=E cos²θ，总能量E为正。某时刻θ在第一象限且tan θ=2。用正切化简(K−U)/(K+U)，并判断此刻振子在接近平衡位置还是远离，哪种能量增加？

<details>
<summary>参考答案与关联</summary>

约去E并同除以cos²θ，得(tan²θ−1)/(tan²θ+1)=3/5。此刻位移为正且逐渐减小，振子接近平衡位置，势能转为动能，动能增加。

用正切比求动能和势能的相对差，再结合位移变化判断能量转化方向，避免只看某刻能量大小就推断变化趋势。

`math.bnu-r2-t4-quadratic-tan` → `physics.predict-velocity-restoring-force-and-energy-at-key-points-of-an-ideal-oscillator`

</details>

## 42. 数学 → 物理 · 在不共线的两个基向量下比较系数比

同一地面系内，以不共线的a、b为基向量，两车动量按同一单位表示为p=2a−3b和q=−6a+9b。有人说方向相反就抵消。用系数检验并确定合动量的方向。

<details>
<summary>参考答案与关联</summary>

q与p的对应系数之比都是−3，即q=−3p，二者反向但大小不等。合动量p+q=−2p，沿q的方向，不为零。

在同一参考系和同一组基向量下比较系数比，可以同时判断动量方向和大小关系，防止把反向误当作抵消。

`math.bnu-r2-vec-common` → `physics.sum-signed-momenta-before-taking-a-system-magnitude`

</details>

## 43. 数学 → 物理 · 把括号外的负系数分配给每个向量

纸面模型中两小车起初一起静止，分离时系统所受外冲量忽略不计。地面系内甲车质量2千克，速度为a−2b，a和b是单位为米每秒的两个不共线速度向量。求乙车动量，把系数分配进括号，并说明两车动量方向。

<details>
<summary>参考答案与关联</summary>

初始总动量为零，乙车动量是甲车动量的相反向量。按题定单位，乙的动量数值向量为−2(a−2b)=−2a+4b，单位为千克米每秒。两车动量大小相等、方向相反。

零总动量给出整体负号，把带负号的系数逐项分配到速度分解式，才能正确写出反向动量的两个分量。

`math.bnu-r2-vec-distribute` → `physics.use-an-isolated-recoil-model-to-pair-opposite-momentum-changes`

</details>

## 44. 数学 → 物理 · 先移项再按非零系数还原未知向量

两只滑块在水平面上相互作用，合看时水平外冲量可忽略。按国际单位制，初始总动量为(8,2)，末态甲的动量为(2,4)，乙质量为2千克。以v表示乙末速度，列向量式解v。为什么不能单独把乙的动量视为不变？

<details>
<summary>参考答案与关联</summary>

两滑块合看有(2,4)+2v=(8,2)，移项得2v=(6,−2)，除以2得v=(3,−1)米每秒。单看乙时甲的作用属于外力，不能忽略它给乙的冲量。

先划定可用动量守恒的系统，再通过向量移项和除以非零质量还原未知速度。

`math.bnu-r2-vec-equation` → `physics.momentum-system-boundary`

</details>

## 45. 数学 → 艺术 · 用相对的分点方向识别平行线段

建筑立面实测轮廓ABCD是长方形，A、B、C、D依次为左下、右下、右上、左上。P在AB上且AP=AB/3，Q在CD上且CQ=2CD/3。仰视速写采用三点透视，PQ应与哪两条边的延长线共用竖直消失点？先在实物上证明。

<details>
<summary>参考答案与关联</summary>

从左向右读上边，DQ=DC/3，故P与Q在上下边的同一分率处。向量PQ等于AD，实物中PQ、AD、BC平行，画中三条直线应指向同一竖直消失点。

把相对两边的分点统一到同一方向，先证明实物中的平行关系，才能在仰视稿中选对检验第三消失点的线组。

`math.bnu-r2-vec-trisect` → `arts.senior-test-a-third-vanishing-point-against-a-buildings-verticals`

</details>

## 46. 数学 → 化学 · 从真数互为倒数证明变底对数曲线关于横轴对称

同一温度和活度约定下，正向反应的平衡常数K为8，反向方程式只对调两侧，系数不变。以x为可变对数底数，画正反两常数的对数值随x变化的曲线。写出定义域、两曲线的对称关系和x=2时的纵坐标。

<details>
<summary>参考答案与关联</summary>

反向常数为1/8。x大于0且不等于1时，logₓ(1/8)=−logₓ8，所以两图关于横轴对称。x=2时正向为3，反向为−3。

反写方程式使平衡常数互为倒数，取同一底数的对数后，这个关系转化为同一横坐标处纵坐标互为相反数。

`math.bnu-reciprocal-argument-curve` → `chemistry.transform-an-equilibrium-constant-when-reversing-or-scaling-the-equation`

</details>

## 47. 地理 → 数学 · 按固定成员和可选成员计算受限子集数

校园步行图要求能辨认校门和小路，禁止显示个人住址。全市图只标主干道，校园图能分辨各个出入口。图层有校门、步道、个人住址、绿地、建筑名、饮水点，后三层可独立选择。该用哪张底图？有几种不同图层组合？

<details>
<summary>参考答案与关联</summary>

用能辨认出入口的校园图。校门和步道必选，个人住址排除，余下三层各有选与不选两种，合计2³=8种，包含三层都不加的方案。

先根据覆盖范围和细节需要选底图、定图层，再按固定成员和自由成员区分受限子集。

`geography.choose-map-layer-scale-for-task` → `math.bnu-required-subsets`

</details>

## 48. 数学 → 物理 · 用保留区间的长度保证二分估计误差并计算步数

数字量具的零读数为+0.03毫米。模拟判读器从宽0.64毫米的示值区间出发，每次保留含目标示值的一半。取中点时，若只计二分误差并要求不超过0.01毫米，至少几次？此时中点若为5.17毫米，修正后的估值是多少？

<details>
<summary>参考答案与关联</summary>

做k次后误差上界为0.32÷2ᵏ毫米，4次为0.02，5次为0.01，至少5次。修正时减去正零偏，得5.14毫米。二分没有消除量具本身的零偏。

用区间半宽控制估计误差后，还须按符号修正零读数，才能把数字判读精度与量具偏差分开。

`math.bound-a-bisection-midpoint-error-and-calculate-enough-halving-steps` → `physics.select-a-length-tool-and-correct-a-signed-zero-offset-before-using-dimensions`

</details>

## 49. 物理 → 数学 · 顶点会移动时，用闭区间两端约束全域二次上界

同一弹性件在可恢复范围内，位置读数x和无形变位置m均以厘米计，储能为2(x−m)²毫焦。纸面模型规定2≤x≤8全段均可恢复。若全段储能不超过32毫焦，m能取哪些值？同形状但已经永久变形的另一个样件能照用吗？

<details>
<summary>参考答案与关联</summary>

需全段满足−4≤x−m≤4，最远处必在端点。由2和8两端分别得−2≤m≤6、4≤m≤12，交集为4≤m≤6。永久变形的样件不满足同一弹性模型的前提。

由可恢复形变量判断储能，能把储能上限转化为端点到可移动平衡位置的两条距离约束。

`physics.reason-about-elastic-potential-energy-only-from-recoverable-deformation` → `math.bound-a-moving-vertex-parameter-by-the-farthest-endpoint-of-a-fixed-domain`

</details>

## 50. 物理 → 数学 · 借换底公式消去对数乘积中的中间量

同一参考声强下，声强比r对应的声级差为10lg r分贝，lg表示十进对数。甲声强是乙的1000倍。记录将声级差写成10×lg 2×log₂1000。用换底公式核对，并指出哪一声级高。

<details>
<summary>参考答案与关联</summary>

log₂1000=lg 1000÷lg 2，因lg 2不为零，约去后得10×3=30分贝。甲比乙高30分贝，1000倍描述的是声强比。

先分清声强比与分贝差，才知道应核对哪个对数；消去中间底数能检验两种计量写法是否等价。

`physics.jiaoke8-upper-levels` → `math.cancel-an-intermediate-logarithm-base-in-a-chain-product`

</details>

## 51. 物理 → 数学 · 用转动中间位置的投影检验宽度限制

平行光垂直照向屏幕。模拟中一张长4厘米、宽3厘米的不透明矩形卡始终平行屏幕，绕中心转动。屏幕水平可用宽度为4.5厘米。卡片长边与水平夹角从0°转到90°，两端的影宽都能放下。转到45°时呢？

<details>
<summary>参考答案与关联</summary>

垂直平行光使影子保留卡片轮廓。45°时影宽为4cos45°+3sin45°=7√2/2厘米，约4.95厘米，超过4.5厘米。只看首尾会漏掉中间越界。

由平行光直线传播确定影子轮廓，再把两条相邻边的水平投影相加，才能检查转动中的宽度限制。

`physics.sk8u-shadow-model` → `math.check-a-corner-clearance-at-intermediate-orientations`

</details>

## 52. 数学 → 生物 · 在指数规则扩充时检查零底数和负底数的适用边界

模拟鸟群三个等间隔观察时点的数量依次为80、40、20。用N(t)=80bᵗ表示短期趋势，t可取实数。求b。若有人用b=0回推t=−1，或用b=−0.5估算t=0.5，分别有什么问题？

<details>
<summary>参考答案与关联</summary>

相邻比均为0.5，相邻减少量为40和20，故取b=0.5。零的负一次幂需要除以零，负数的平方根在实数内不存在。短期观察也不足以断言资源条件一直不变。

先检验实数指数幂对底数的要求，再用相邻数量比和相邻差筛选可解释短期变化的种群模型。

`math.check-real-power-boundaries-for-zero-and-for-negative-bases` → `biology.ecology-exponential-growth-ratio-and-short-window`

</details>

## 53. 数学 → 生物 · 比较同一指数下的不同正底数，并按指数正负翻转

模拟两群野鸟的短期数量模型分别为300×2ᵗ和300×3ᵗ，以共同观测日为t=0，前后各两期均适用。比较t=−1、0、1的两群数量，再求第二群从0到1期和1到2期各增加多少。

<details>
<summary>参考答案与关联</summary>

第一群与第二群之比为(2/3)ᵗ，依次为3/2、1、2/3，所以先多、相等、后少。第二群从300到900再到2700，两次增加600和1800，固定的是倍数。

用指数正负判断数量比在基准日前后的变化，再看相邻差，能区分固定增长倍数和固定新增量。

`math.compare-two-exponential-bases-at-a-shared-input-by-checking-its-sign` → `biology.j-curve-increments`

</details>

## 54. 数学 → 地理 · 把平方等于负实数的方程化为一对相反的纯虚根

方位图以正东为复数1，正北为i，箭头乘z代表一次相同的转向。连续两次后正东变正西，故z²=−1。另有同期图注，第一次转向后的磁方位为350°，真方位为磁方位加10°后按一周折算，方位从北顺时针计。求两根，选符合记录的一根并写出第一次转向所得方向的反方位。

<details>
<summary>参考答案与关联</summary>

z=±i，两者平方都为−1。350°加10°折算为真方位0°，即正北，应选i；−i指正南。第一次所得方向的反方位为180°。

两次转向的合成结果给出两个相反的纯虚根，只有把磁方位换到图上的真北基准，才能确定实际方向并核对反方位。

`math.complex-solve-a-complex-square-equation-with-negative-real-target` → `geography.field-azimuth-true-magnetic-grid-north-and-back-bearing`

</details>

## 55. 化学 → 数学 · 由正区间上对数函数的极差和单调方向确定底数

同温下，某图用y=−logₐx表示pH，x为氢离子浓度以摩尔每升计的正数值。x从10⁻⁶增到10⁻³时，y单调下降，极差为3。求a，比较两端的酸性，并判断能否据此推出体积比。

<details>
<summary>参考答案与关联</summary>

函数递减说明a大于1。两端差为logₐ(10⁻³÷10⁻⁶)=3，故a³=1000，a=10。两端pH为6和3，后者酸性更强，无法推出体积比。

同温比较酸性需要先弄清刻度方向。结合端点浓度比与pH极差可恢复底数，并排除把刻度差解释成体积差的误读。

`chemistry.compare-acidity-at-the-same-temperature-without-treating-ph-as-a-linear-amount` → `math.infer-the-base-from-a-logarithmic-range-on-a-positive-interval`

</details>

## 56. 数学 → 物理 · 比较先平移后伸缩与先伸缩后平移的结果

原波形为y=cos(πt/4)，t以秒计。甲先右移1秒再把横向宽度压到一半，乙先压到一半再右移1秒。写出两式，求共同周期及t=0后各自首个波峰的时间。乙比甲滞后多少相位？

<details>
<summary>参考答案与关联</summary>

甲为cos[π(2t−1)/4]，乙为cos[π(t−1)/2]。两者周期均为4秒，首峰分别在0.5秒和1秒。乙滞后0.5秒，占周期的1/8，滞后相位为π/4弧度。

把平移与横向压缩按次序代入函数后，才知道峰值时差是否被压缩，再用共同周期换算相位差。

`math.pepa-r1-s3-phase-order` → `physics.phase-lag-to-peak-delay`

</details>

## 57. 地理 → 数学 · 从独立事件的交集反求单项概率并检查除数

模拟全球抽点，先按地表等面积权重随机取一点，再独立决定是否给该点加星。加星概率为0.2，取到海洋且加星的概率为0.14。海陆哪类面积较大？若加星概率改成零，仅凭加星统计还能反推吗？

<details>
<summary>参考答案与关联</summary>

海洋概率为0.14÷0.2=0.7，等面积抽点使它对应面积占比，故海洋面积较大。若加星概率为零，联合概率恒为零，无法用它求海洋占比。

等面积抽样使海陆面积比例可以用抽中概率表示，再由独立事件乘法反求比例并检查除数。

`geography.global-land-water-area-from-equal-area-samples` → `math.prob-recover-a-marginal-from-independent-overlap`

</details>

## 58. 物理 → 数学 · 从纵坐标非零的对数图点恢复底数

一张音高图以频率与基准频率之比r为横轴，以y=logₐr为纵轴。基准声每秒振动200次，甲声每秒振动800次，甲对应纵坐标2。求a，并判断纵坐标为−1的乙声频率及音调相对基准的高低。

<details>
<summary>参考答案与关联</summary>

甲的频率比为4，由a²=4且a为正得a=2。乙的频率比为1/2，频率100赫兹，音调低于基准声。

由每秒振动次数得到频率比，才能还原对数图点并求底数；再把刻度换回频率可判断音调。

`physics.sound-pitch` → `math.recover-a-logarithmic-base-from-a-point-with-a-nonzero-ordinate`

</details>

## 59. 地理 → 数学 · 先由方程提取两个圆心和半径，再用圆心距比较并处理同心重合

两处图书驿站的服务边界在地图上画成圆，方程分别为x²＋y²－4x－5＝0和x²＋y²－14x＋45＝0。坐标单位为厘米，比例尺为1∶50000。两圆相交、相切还是相离？两站实际直线距离多少？

<details>
<summary>参考答案与关联</summary>

配方得(x－2)²＋y²＝9、(x－7)²＋y²＝4。圆心距5厘米等于半径之和3＋2，两圆外切。图上1厘米对应500米，两站相距2.5千米。

比例尺换算要求先找对地图上的测距端点。把服务圈方程配方，才可用圆心而非圆周测站距，并判定服务边界的接触方式。

`geography.map-scale` → `math.analytic-classify-two-coordinatized-circles-after-extracting-centers-and-radii-and-checking-degenerate-input`

</details>

## 60. 物理 → 数学 · 沿圆心到切点的射线定位外切圆的圆心

纸面传动图上，大轮圆心O(0,0)，与小轮外切于T(3,4)，小轮半径2厘米，坐标单位为厘米。轮缘接触处无滑动。若大轮每秒2转，小轮圆心在哪里，每秒几转？

<details>
<summary>参考答案与关联</summary>

大轮半径5厘米。小轮圆心在射线OT上越过T两厘米，故坐标为(21/5,28/5)。轮缘线速度大小相同，转频之比与半径成反比，小轮每秒5转，转向相反。

无滑动接触要比较两轮在同一切点的线速度。先沿圆心和切点的连线定位外切轮，才能确定半径比与转速关系。

`physics.apply-the-right-equality-for-no-slip-belt-rims-and-rigid-common-shafts` → `math.analytic-locate-an-externally-tangent-center-on-the-ray-beyond-a-given-contact`

</details>

## 61. 生物 → 数学 · 判断计数能否用二项模型

纸卡模拟中，双亲各有一张A卡和一张a卡，每轮各随机抽一张，组成一条记录。甲组每轮放回、各自重新洗匀且独立抽取，共做8轮。乙组第一轮后不放回，再抽一轮。两组记录中aa出现的次数各能否用二项分布描述？

<details>
<summary>参考答案与关联</summary>

甲组每轮可分aa与非aa，aa概率为1/2×1/2＝1/4，8轮相互独立，所以次数服从B(8,1/4)。乙组若第一轮为aa，下一轮必为AA，轮间不独立，不能直接套用。

核查配子纸卡是否等机会抽取和放回，可以确定二项模型所需的固定次数、相同概率及独立性是否成立。

`biology.inheritance-random-pairing-model-and-trial-audit` → `math.binomial-trials-conditions`

</details>

## 62. 物理 → 数学 · 由拱顶和对称落地点确定抛物线拱的参数，并核对中间位置的预测

纸面录像正对一段抛物线形水幕，标尺与水幕共面，50像素代表1米。以顶点正下方水面为原点，向上为正。顶点高200像素，两落点离原点各200像素。另测右侧距原点水平100像素处高150像素。求以米为单位的高度函数，并用这条独立记录检验。

<details>
<summary>参考答案与关联</summary>

顶点为(0,4)，落点为(±4,0)。设y＝4＋ax²，代入得a＝－1/4。当x＝2米，预测高3米，换回为150像素，与独立记录一致。

影像判读要先用同平面标尺把像素换成实际距离，再用未参与拟合的记录检验抛物线是否符合画面。

`physics.calibrate-video-coordinates-and-compare-projectile-fit-residuals` → `math.conic-choose-the-opening-orientation-for-a-parabolic-arch-and-recover-its-height-profile-from-measurements`

</details>

## 63. 物理 → 数学 · 比较截平面与轴的夹角和圆锥半顶角来判别截线

点光源正对不透明圆片，光源在圆片中心的法线上，经过圆片边缘的直线形成半顶角30°的影锥。三个不经过光源的理想屏面均截到圆片后方的影锥侧面，与轴的夹角分别为60°、30°、20°。忽略屏的大小，影子边界各属于哪类曲线？

<details>
<summary>参考答案与关联</summary>

圆片截去直射光，掠过边缘的光线限定影子边界。夹角大于半顶角的60°对应椭圆，相等的30°对应抛物线，小于半顶角的20°对应双曲线的一支。实际影锥只取背光一侧。

根据光沿直线传播先确定影子的边界由哪些光线限定，再比较屏面与影锥轴的夹角和半顶角，判断可见截线。

`physics.light-ray-occlusion` → `math.conic-classify-sections-of-a-double-cone-by-axis-plane-angle`

</details>

## 64. 物理 → 数学 · 用焦距和两焦半径之和求直角焦点三角形面积

椭圆轨道图以恒星为一个焦点F，另一焦点是G。天体的最近和最远星距分别为2和12个长度单位。某处P满足∠FPG＝90°。求焦距FG与三角形FPG的面积。

<details>
<summary>参考答案与关联</summary>

半长轴a＝(12＋2)/2＝7，中心到焦点的距离c＝(12－2)/2＝5，FG＝10。PF＋PG＝14，PF²＋PG²＝100，故PF×PG＝48，面积为24平方单位。

辨认恒星位于椭圆焦点，能把最近、最远星距转成焦距与两焦半径之和，再利用直角条件消去未知边长。

`physics.read-closest-and-farthest-orbital-points-from-the-focus-not-the-ellipse-center` → `math.conic-compute-the-area-of-a-right-focal-triangle-from-its-perimeter-and-focal-spacing`

</details>

## 65. 物理 → 数学 · 由渐近线只定轴比，再用一个非渐近线点同时锁定尺度和开口

净力恒定的纸面记录把质量和加速度分别除以1千克和1 m/s²，得数值m、a。换轴后u＝a＋m，v＝a－m。已知双曲线中心为原点，渐近线为v＝±u，经过(5,1)。求曲线方程、开口及a对1/m图线的斜率所代表的力。

<details>
<summary>参考答案与关联</summary>

设u²－v²＝C，代点得C＝25－1＝24，开口沿u轴。因u²－v²＝4am，故a＝6/m。原数值图中斜率为6，对应净力大小6牛。

固定净力时质量与加速度成反比。换轴后的渐近线只确定形状，须用实测点定尺度，再从反比图的斜率恢复净力。

`physics.linearize-inverse-mass-and-interpret-acceleration-plot-slopes-only-after-control` → `math.conic-determine-a-hyperbola-from-its-asymptote-pair-and-one-off-asymptote-point`

</details>

## 66. 物理 → 数学 · 把焦点弦长换成两个端点到准线的距离之和

纸面抛物线模型中，焦点F发出的两束声音沿同一条直线反向到达弦端A、B，再分别沿原路返回。A到准线的垂距为6米，B的回声往返用了0.012秒，声速按每秒340米计。求AB及B到准线的距离。

<details>
<summary>参考答案与关联</summary>

FB＝340×0.012÷2＝2.04米，故B到准线的距离也为2.04米。由抛物线定义FA＝6米。F在两端之间，故AB＝6＋2.04＝8.04米。

回声时间对应往返路程，先还原单程焦半径，再把弦端到准线的垂距与焦半径互换，就能合并求焦点弦长。

`physics.sound-reflection-delay` → `math.conic-find-a-focal-chord-length-from-the-sum-of-directrix-distances`

</details>

## 67. 地理 → 数学 · 由焦点方向列出两个分母的符号条件

旋转后的地图上，指北箭头指向纸面右方，x轴向右，y轴向上。两处声源东西相对，以它们为焦点的距离差绝对值恒定的双曲线写成x²/(m－4)＋y²/(m－1)＝1。焦点在哪条轴上？m取何范围？

<details>
<summary>参考答案与关联</summary>

纸面右为北，上为西，下为东，东西线沿y轴。要使双曲线沿y轴开口，须m－1＞0且m－4＜0，故1＜m＜4，端点使分母为零，不能取。

先按指北箭头把地理上的东西方向换成图上的坐标轴，才能确定哪一项分母应为正，避免按习惯把东直接当作纸面右方。

`geography.map-orientation-arrow` → `math.conic-intersect-denominator-sign-constraints-for-a-vertical-hyperbola`

</details>

## 68. 物理 → 数学 · 由双曲线方程的齐次二次部分得到两条渐近线

纸面小车模型中，牵引功率恒为24瓦，阻力恒为4牛。横轴v是正向速率，纵轴F是同向净力，单位分别为米每秒和牛。图线满足v(F＋4)＝24。求完整双曲线的渐近线和小车净力为零的速率，说明哪部分有物理意义。

<details>
<summary>参考答案与关联</summary>

取u＝v、w＝F＋4，中心在原坐标(0,－4)。令平移后的齐次二次项uw＝0，得v＝0和F＝－4。牵引力为24/v，抵消4牛阻力时v＝6米每秒。仅v＞0的分支符合模型。

把恒功率下的牵引力减去阻力才得到净力。这个差值决定图线中心的平移，从而决定渐近线的位置。

`physics.compare-traction-force-and-speed-in-a-constant-power-model-with-drag` → `math.conic-recover-the-two-asymptote-lines-of-a-hyperbola-from-its-homogeneous-quadratic-part`

</details>

## 69. 生物 → 数学 · 比较加权后的实际系数，判断最大值是否偏离中间

模拟遗传卡中，两方各自等可能提供A或a，且相互独立。含A的组合都显示圆形，aa显示方形。独立记录6次，以x的次数表示圆形次数。写出概率多项式，用相邻系数比判断圆形出现几次最可能。

<details>
<summary>参考答案与关联</summary>

AA、Aa、aA三种来源组合为圆形，概率3/4。多项式为(1＋3x)⁶/4⁶。第k次幂到下一次幂的系数比是3(6－k)/(k＋1)，k＝4时为6/5，k＝5时为1/2，故峰在5次。

先按显性关系合并不同来源的组合，再把表型概率放进二项展开式。若只看组合数，就会把峰误判为中间的3次。

`biology.inheritance-monohybrid-genotype-versus-phenotype-distribution` → `math.count-find-the-largest-weighted-expansion-coefficient-by-modifying-the-adjacent-ratio`

</details>

## 70. 化学 → 数学 · 由指定项的系数反求二项中的参数

某元素的两种稳定同位素相对质量近似为10和11。纸面模型中重、轻原子数之比为r∶1，独立抽取四个原子的相对权重用(1＋rx)⁴表示，x的次数记重原子数。已知x²系数为24。求r及样品的平均相对原子质量。

<details>
<summary>参考答案与关联</summary>

x²系数为6r²，故r＝±2。原子数之比不能为负，取2。重、轻丰度各为2/3和1/3，加权平均为(2×11＋10)/3＝32/3，约10.67。

由同位素丰度的非负性筛去偶次幂带来的负根，再将数目比转换为权重，才能计算样品的平均相对原子质量。

`chemistry.explain-why-tabulated-relative-atomic-mass-can-differ-from-isotope-mass-numbers` → `math.count-infer-an-unknown-binomial-parameter-from-a-coefficient-and-check-all-real-signs`

</details>

## 71. 生物 → 数学 · 用相邻二项式系数的比求出最大项的位置

纸面遗传模型中，Aa亲本每次等可能提供A或a，aa亲本只提供a，各次独立。分别记录4次、5次组合。设k为Aa出现的次数，用相邻二项式系数的比判断两份记录各以哪些k最可能。

<details>
<summary>参考答案与关联</summary>

每次得Aa和aa的机会相同，固定n时概率正比于C(n,k)。相邻比为(n－k)/(k＋1)。n＝4时从k＝2起比小于1，峰在2。n＝5时k＝2的比为1，峰在2和3。

先追踪每个亲本提供的版本，确认两种组合等可能，才可以直接用二项式系数的峰值判断最可能的次数。

`biology.allele-one-from-each-parent-trace` → `math.count-locate-the-largest-binomial-number-by-dividing-adjacent-entries-and-handling-middle-ties`

</details>

## 72. 物理 → 数学 · 联立极坐标方程后用角度范围筛选公共点

纸面转盘上半径2米的标记从θ＝0逆时针匀速转到π/2，用时3秒。图中另画曲线ρ＝4cosθ。标记在这段运动中经过哪个交点？用弧长求角速度和到达交点的时刻。

<details>
<summary>参考答案与关联</summary>

联立ρ＝2得cosθ＝1/2。限定在[0,π/2]只取π/3，交点极坐标为(2,π/3)。全段弧长π米，角速度为π÷2÷3＝π/6弧度每秒，到达用时2秒。

弧长除以半径给出实际转角。先据运动范围排除轨迹上没有走过的交点，再用角速度把交点方向换成时刻。

`physics.yue-required-two-radian-rate` → `math.curve-check-the-admissible-angle-after-eliminating-a-common-polar-radius`

</details>

## 73. 物理 → 数学 · 以焦点为极点把焦准距离比写成极坐标关系

理想轨道中，天体中心F是极点，准线为x＝12，轨道上任一点到F的距离等于到准线距离的一半，全轨道在准线左侧。写出极坐标方程。相同质量的卫星在θ＝0和π两点所受引力之比是多少？

<details>
<summary>参考答案与关联</summary>

由ρ＝(12－ρcosθ)/2得ρ＝12/(2＋cosθ)。两点中心距分别为4和12。引力与中心距平方成反比，故前者与后者之比为9∶1。

引力比较需要到天体中心的距离。将中心设为焦点和极点，把焦准距离比写成极径函数，便能直接取得不同方向的中心距。

`physics.gravitational-inverse-square` → `math.curve-derive-a-polar-conic-from-a-focus-and-a-vertical-directrix`

</details>

## 74. 物理 → 数学 · 在极坐标化简时单独检查被约去的极径零值

直线轨道沿极轴，两个停靠点恰是曲线ρ²＝4ρcosθ和非负x轴的全部交点，单位为米。模型车从离极点最近的一站出发，到另一站后原路返回。有人约去ρ后说只有一个站。请核对停靠点、全程路程和位移。

<details>
<summary>参考答案与关联</summary>

原式允许ρ＝0，故极点也是一站。正半轴上取θ＝0，非零解为ρ＝4。车从0到4再回0，路程8米，位移为0。直接约去ρ再只查θ＝0会漏站。

核算路程需要保留每段的端点，位移只比较首尾。对消去的零极径单独验算，可找回轨道的起终站。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.curve-restore-the-pole-after-cancelling-a-polar-radius-factor`

</details>

## 75. 物理 → 数学 · 将导数判号限制在定义域的各段

两段位置记录使用同一原点，位置单位为米。0≤t＜2时x＝t，2＜t≤4时x＝t－3，t以秒计，2秒处记录缺失。两段运动方向如何？能说全部有记录的时刻中，时间越晚位置坐标必越大吗？

<details>
<summary>参考答案与关联</summary>

两段斜率都为1米每秒，均沿正向运动。但x(1)＝1，x(3)＝0，后者更小。只能在各段内判断递增，不能据此推断缺口处发生了什么。

位置图像的斜率给出该段速度方向。把导数判号限制在连续记录的各段内，才不会将局部方向误写成全程位置次序。

`physics.position-graph-slope` → `math.diff-apply-monotonicity-separately-on-connected-intervals-of-a-disconnected-domain`

</details>

## 76. 物理 → 数学 · 用异号区间保护可能越界的牛顿步

模拟设备从零时刻起累计做功W＝t³焦，t以秒计。为求做功达到2焦的时刻，用f(t)＝t³－2，已知区间[0,2]。从0.1秒按t－f(t)/f′(t)试算一次，若越界则改用原区间中点。新区间和对应平均功率的范围是多少？

<details>
<summary>参考答案与关联</summary>

试算为0.1＋1.999/0.03，约66.73秒，越界。取中点1秒，f(1)＝－1，f(2)＝6，故根在(1,2)。平均功率为2/t瓦，介于1瓦和2瓦之间。

由累计功与经过时间计算平均功率需要可信的到达时刻。切线近乎水平时先用异号区间约束迭代，能防止越界估计扭曲功率判断。

`physics.power-work-rate` → `math.diff-guard-a-tangent-root-update-using-a-sign-changing-bracket-and-a-bisection-fallback`

</details>

## 77. 地理 → 数学 · 消去两圆方程的二次项定位公共弦

课堂平面模型忽略深度与分层，纵波、横波速率分别按每秒6千米和3千米计。两站位于(0,0)和(36,0)，坐标单位为千米。每站均记录到横波比纵波晚5秒。写出两条等距圆的公共弦所在直线，并说明两站数据能否唯一确定波源。

<details>
<summary>参考答案与关联</summary>

设站距波源为d，则d/3－d/6＝5，得d＝30。两圆为x²＋y²＝900和(x－36)²＋y²＝900，相减得x＝18。代回得y＝±24，两个候选点均符合，不能唯一定位。

两种波的到达时差可以换算为到各站的距离。把距离写成圆方程后，消去二次项可确定公共弦并保留全部可能位置。

`geography.pep-g1-arrival` → `math.pepa-s1-common-chord`

</details>

## 78. 物理 → 数学 · 分别标出多项式与指数函数乘积的零点和转折位置

模型车的位置函数为x(t)＝(t－1)e⁻ᵗ，t≥0，时间以秒计，位置以米计。它何时经过坐标原点，何时改变运动方向？请用位置图的切线斜率解释。

<details>
<summary>参考答案与关联</summary>

指数因子恒正，位置在t＝1时为零。导数为(2－t)e⁻ᵗ，在2秒前为正、2秒后为负，故2秒时切线水平且由升转降，车在此刻折返。经过原点时仍向正方向运动。

位置图上的零点对应经过原点，切线斜率的符号才表示运动方向。把乘积函数本身和导数分开判号，可避免混淆过零与折返。

`physics.read-local-velocity-from-tangents-on-a-curved-position-time-graph` → `math.pepa-s2-exponential-sketch`

</details>

## 79. 物理 → 数学 · 独立分量的方差可相加，有共同波动时先核对依赖

两段长度相加。模拟记录中，每段读数误差均等可能为＋1或－1毫米。甲表中两段误差独立，乙表中同一零点漂移让两段误差总是相同。两表的总误差方差分别是多少？若零点一直偏高1毫米，又有何不同？

<details>
<summary>参考答案与关联</summary>

甲表每项方差1，独立相加得2平方毫米。乙表总误差为等可能的±2毫米，方差4平方毫米。若两段始终各偏高1毫米，总误差恒为＋2毫米，方差为零仍有固定偏差。

测量时要区分随机波动与固定偏差，还要查明共用零点是否使两次误差联动，才能决定方差是否可以直接相加。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.rv-add-variances-for-independent-components-and-check-why-shared-variation-breaks-the-shortcut`

</details>

## 80. 物理 → 数学 · 用法向量成比例或数量积为零区分面面方向关系

纸上光路模型中，甲、乙、丙镜面分别在x＋y＝2、2x＋2y＝6、x－y＝0三个平面上。一条沿向量(1,0,0)的光线射向甲。乙、丙各与甲有什么位置关系？光在甲的反射角多大？

<details>
<summary>参考答案与关联</summary>

甲乙法向量成比例，但甲上点(2,0,0)不在乙上，故两面平行且不同面。甲丙法向量点积为1－1＝0，两面垂直。光线与甲法线所成锐角为45°，故反射角也为45°。

读反射图先找镜面的法线，把法线写成向量后，既能算入射角，也能通过比例和点积比较多个镜面的方向。

`physics.light-reflection-angle` → `math.svec-decide-plane-pair-parallelism-and-perpendicularity-through-normals`

</details>

## 81. 物理 → 数学 · 用一个面内点区分法向量平行的两个平面

静水示意图中z轴向上，以米计，水面为z＝5。两块水平薄片分别位于平面2z＝6和4z＝8。有人看法向量平行就说它们的水压相同。请用第一平面上一点检验，并比较两处水产生的压强。

<details>
<summary>参考答案与关联</summary>

点(0,0,3)满足第一式而不满足第二式，两面平行不重合。深度分别为5－3＝2米和5－2＝3米。同种静水产生的压强与深度成正比，第一处与第二处之比为2∶3。

静水压强取决于离液面的竖直深度，不能仅凭朝向判断。将一个面内点代入另一平面，能检查两个水平面是否处于同一高度。

`physics.predict-hydrostatic-pressure-from-vertical-depth-and-liquid-density` → `math.svec-distinguish-parallel-from-identical-planes-with-a-witness-point`

</details>

## 82. 物理 → 数学 · 用同一水平层的位移反求切变系数

纸面动画在t＝0与t＝2秒叠图，标志点均只沿水平方向匀速运动。高度y＝3米的一点在两帧中横坐标依次为1、5米，模型为x′＝x＋ky。求k及y＝－1.5米处的水平速度。能用该点第1秒末的位置代替末帧吗？

<details>
<summary>参考答案与关联</summary>

两秒内位移为4米，k＝4/3。另一点位移为－2米，水平速度为－1米每秒。不能直接代替，第1秒末只经历一半时间，位移仅为－1米。

将水平位置和纵坐标按同一时间窗配对，才能由一层的位移推定切变系数，再分清另一层的有向位移与速度。

`physics.combine-x-and-y-motion-using-the-same-time-origin-and-shared-event` → `math.infer-a-horizontal-shear-factor-from-level-and-displacement`

</details>

## 83. 语文 → 艺术 · 借一个鲜明的神话人物特点推动日常故事

校园短剧中大家想搬走挡住操场的纸箱，神话角色一着急就会变大。小组只写“他来了，纸箱搬走了”。怎样让变大推动一次转折？

<details>
<summary>参考答案与关联</summary>

他想一次抱走纸箱，变大后反而进不了器材室。伙伴把纸箱一个个递到门外，他用大手托着送走。试演时先用张臂表示变大，再用门框前的停步表现受阻。

把神话特点写成改变事件的原因，才能给舞台上的角色安排看得见的转折与反应。

`chinese.fit-a-myth-character-s-trait-into-an-everyday-event` → `arts.organize-a-small-musical-script-around-role-purpose-and-entry`

</details>

## 84. 语文 → 道德与法治 · 把民间故事人物的称呼和他平日做的事对起来

故事里的木匠常替村民补凳子，大家叫他“补凳师傅”。同学给一份作品写了两句评语：“凳面图漏画一条边”“作者就是个笨蛋”。故事称呼从哪来？两句评语怎样处理？

<details>
<summary>参考答案与关联</summary>

故事的称呼来自经常补凳子的行动。第一句可对照作品核查，第二句贬低人格，应删去并改为具体建议，如“请对照样图补齐轮廓”。

从人物行动追溯称呼的来历，再区分能查实的描述和伤害尊严的标签。

`chinese.infer-why-an-unnamed-folktale-character-receives-a-telling-nickname` → `civics.self-respect-and-specific-correction`

</details>

## 85. 道德与法治 → 语文 · 用变形前后的家庭处境比较两篇小说

两篇虚构小说开头都写家人靠主角的收入生活。甲篇主角变成小虫后家人各自找工作，却不再同他说话。乙篇主角变成鸟后，家人学会听他的鸣叫，一起商量谁承担哪些家务。比较两家的处境，能否只用“都换了分工”概括？

<details>
<summary>参考答案与关联</summary>

不能。甲家经济责任分散了，主角却被排除在沟通之外。乙家改变了沟通方式，让主角仍能参与分工。两家起点相同，变化后对成员需要和参与权的回应不同。

从成员需要、沟通和责任三个方面读变形前后的家庭细节，可避免只复述奇异情节。

`civics.family-role-and-dialogue` → `chinese.novel-change-comparison`

</details>
