# 跨科任务 · 用数学解释测量、图像和数据

按题中给出的记录作答。每题都可展开核对参考答案及两种能力之间的关系。纸面材料用于分析记录，不能替代听力和实际操作测评。

## 1. 数学 → 信息科技 · 合并后再判断整式的次数

某程序用 (x²+3x+5)−(x²−2x+1) 表示两种方案的操作次数差，并据两个括号都含平方项断言差值是二次式。化简后判断次数。可用 x=2 的原始计数怎样核对程序？

<details>
<summary>参考答案与关联</summary>

平方项相消，差为5x+4，是一次式。取 x=2，原始计数为15与1，差14，与化简式相符。单个输入只能核对一次输出，次数判断还要靠合并同类项。

先独立推导预期工作量，再拿实际计数核对程序，可以避免用一次运行代替一般性证明。

`math.bnu-seven-upper-degree` → `it.senior-validate-an-algorithm-against-independent-expected-results`

</details>

## 2. 数学 → 物理 · 反推使两项式只剩一项的加数

约定向右为正，某物体已知的两个共线力合计为 (5x−3) 牛，x 为正数。第三个力的带号数值是一个单项式，加入后合力只保留 5x 牛。它的方向和大小是什么？若 x＝2，合力为多少？

<details>
<summary>参考答案与关联</summary>

应补上正 3 牛以抵消负 3 牛，即向右 3 牛。x＝2 时合力为向右 10 牛。

先反推哪一项需要被抵消，再按共线力的正方向解释加数的符号，能把代数结果还原为力的方向。

`math.cancel-one-term-to-obtain-a-monomial` → `physics.net-force`

</details>

## 3. 数学 → 语文 · 用仍在集合内的较小数检验最小正数的说法

记录表中最小的正数是 0.01。报告据此写“0.01 是所有正有理数中最小的一个”。请分别说明表内结论和数学结论的证据范围，并给出适用于任意正有理数的检验。

<details>
<summary>参考答案与关联</summary>

表内只能说已列正数中 0.01 最小，0.005 已是对全体正有理数说法的反例。任取正有理数 a，a/2 仍为正有理数且更小，所以不存在最小正有理数。

在原集合内找更小的数，可以区分研究报告中只覆盖样本的证据和足以推翻总体断言的反例。

`math.disprove-a-least-positive-real-with-a-smaller-positive-witness` → `chinese.set-a-research-conclusion-beside-a-competing-explanation`

</details>

## 4. 数学 → 物理 · 用两种位置的消耗率安排等量使用

模拟展览有两台相同的显示器，各工作 8 小时。主展位功率为 60 瓦，副展位为 20 瓦。甲先在主展位，乙先在副展位，期间只交换一次。要两台耗电相同，开场多久交换？每台耗电多少千瓦时？

<details>
<summary>参考答案与关联</summary>

设 x 小时后交换，甲用电 60x＋20(8−x) 瓦时，乙为 20x＋60(8−x) 瓦时。令二者相等得 x＝4，每台耗电 320 瓦时，即 0.32 千瓦时。

交换位置会改变两台设备各自的功率。按分段功率乘时间建立两份电能记录，才能安排等量使用。

`math.equalize-two-position-usage-by-swapping-roles` → `physics.electric-energy-power-time`

</details>

## 5. 数学 → 物理 · 在未知项完全抵消时辨认全体实数或空解集

接力动画中两人的位置以米计，分别是 4t＋2 和 4t＋5。把 t 看成实数，先问两人位置何时相等，再问第二人何时恰好领先 3 米。两种方程分别有什么解？动画时段内两人相对运动吗？

<details>
<summary>参考答案与关联</summary>

位置相等会得 2＝5，无解。领先 3 米会得 5＝5，全体实数都是解。在动画时段内两人间距恒为 3 米，彼此相对静止。

未知项抵消后区分恒等与矛盾，就能辨明间距不变和位置重合是两种不同的运动描述。

`math.inequality-constant-true-false-after-variables-cancel` → `physics.sk8u-relay-position`

</details>

## 6. 数学 → 物理 · 区分零作为乘数和零作为除数

动画车先用 3 秒行进 12 米，随后以每秒 0 米停留 2 秒。记录员用 0×2 算停留期间的路程，又用 0÷0 表示停留时间。哪一步有问题？全程平均速率是多少？

<details>
<summary>参考答案与关联</summary>

0×2＝0 米正确，0÷0 无意义，不能借它反推停留时间。题给停留 2 秒，总时间为 5 秒，平均速率为每秒 2.4 米。

零速率乘时间能给出零路程，却不能把零速率当除数。分清两种角色后才能正确累计全程时间。

`math.locate-zero-before-shortening-a-product-chain` → `physics.scalars-speed`

</details>

## 7. 数学 → 语文 · 用最简分数和奇偶性解释根号二不能写成整数比

一段论证先假设“√2 能写成最简整数比 p/q”，得到 p²＝2q²。请补全矛盾，并判断把“p² 为偶数就能推出 p 为偶数”改成“只有 p² 为偶数，p 才是偶数”是否仍明确给出所需方向。

<details>
<summary>参考答案与关联</summary>

奇数平方仍为奇数，故 p 为偶数。令 p＝2m，则 q²＝2m²，q 也为偶数，与最简矛盾。改句只明说 p 偶推出 p² 偶，论证需要反向，宜写“若 p² 为偶数，则 p 为偶数”。

追踪最简整数比证明中的关键一步，可检验条件句改写是否保留了推理方向。

`math.sqrt-two-irrational-reduced-fraction-parity` → `chinese.preserve-conditional-direction-in-a-complex-sentence`

</details>

## 8. 数学 → 物理 · 用不断变长的数字间隔排除小数最终循环

纸面信号编码约定短音记 0、长音记 7。序列从一个长音开始，两次长音之间的短音数依次为 1、2、3、4，之后每次增加一个。写出前四个长音及其间短音组成的数码串。若将无限串放到小数点后，能从某位起固定循环吗？

<details>
<summary>参考答案与关联</summary>

前四个长音及间隔写为 7070070007。不能最终循环。若循环节长为 L，由于后面不断有 7，循环节中必有 7。足够靠后却会出现超过 L 位的连续 0，与固定周期矛盾。

按音长顺序还原编码，才会保留逐段加长的间隔，这正是排除固定循环节的证据。

`math.use-unbounded-digit-gaps-to-rule-out-a-repeating-decimal-tail` → `physics.suke9-lower-code`

</details>

## 9. 艺术 → 数学 · 借两组对角相等推出两组对边平行

壁画重复使用凸四边形单元，按顺序四个角是70°、110°、70°、110°。说明两组对边为何平行。若相邻单元交替使用深浅色，如何描述它的重复节奏？

<details>
<summary>参考答案与关联</summary>

两组对角分别相等，四角和360°，因此相邻角和180°。用两次同旁内角互补判定两组对边平行。形状按同一方向重复，色彩则每两块完成一次深浅循环。

几何判定说明哪些轮廓方向保持一致，颜色证据说明实际画面按多长的单元重复。

`arts.compare-formal-choices-and-give-evidence-for-an-art-critique` → `math.bnu-eight-lower-angle-rule`

</details>

## 10. 数学 → 艺术 · 判断两块等边拼片的外轮廓

把纸沿一条直线对折，折后保留一个边长4厘米的等边三角形，其中一条边完整落在折痕上且没有剪断。展开后外轮廓是什么？若把折痕上这条边也完全剪断，结果如何？

<details>
<summary>参考答案与关联</summary>

展开得到两个共边的等边三角形，外轮廓为四边等长的菱形，周长16厘米。共边是内部折痕。若把它剪断，两片不再相连。

判断折剪作品的连通性要区分保留的折边和外轮廓，计算周长也不能重复计入内部接缝。

`math.bnu-eight-lower-diamonds` → `arts.senior-predict-the-bridges-in-a-folded-paper-cut`

</details>

## 11. 数学 → 物理 · 从外角中扣去一个远内角

棱镜三角形截面在 C 点的外角为112°，顶角 A 为48°。入射光与底边平行，照到经过 B 的斜面 AB。求 B 角和光线与 AB 法线的锐角。

<details>
<summary>参考答案与关联</summary>

由外角等于两个不相邻内角之和，B=112°−48°=64°。光线平行底边，与 AB 的锐角64°，所以入射角26°。

把棱镜外角换成光线与界面的夹角，才能转成折射定律需要的法线角。

`math.bnu-eight-lower-exterior` → `physics.identify-interface-normals-and-use-snell-ratios-with-the-right-incidence-order`

</details>

## 12. 数学 → 物理 · 先去公因式再识别完全平方

两辆质量都为4千克的小车在同一参考系中速率分别为 x+3 和 x 米每秒，x≥0。甲车动能写作 2x²+12x+18 焦耳。先提公因式再还原平方，检查是否与第一辆车相符，并比较两车动能。

<details>
<summary>参考答案与关联</summary>

提2得2(x²+6x+9)=2(x+3)²，符合第一辆车。第二辆为2x²，前者多12x+18焦耳。

从动能式中先分离质量的一半，再检查剩余部分是不是同一参考系下的速率平方。

`math.bnu-eight-lower-extract` → `physics.compare-kinetic-energies-by-mass-and-speed-squared-in-the-same-frame`

</details>

## 13. 科学 → 数学 · 用三十度角找到斜边的一半

两条直坡道抬升同样高度。甲坡长8米，与水平面夹30°，乙坡长10米。求抬升高度并比较哪条更缓。能否说更缓的那条路程更短？

<details>
<summary>参考答案与关联</summary>

甲坡是直角三角形的斜边，30°所对直角边长4米。乙也升高4米却要走10米，坡更缓、路程更长。

用30°确定共同抬升高度后，才能在相同条件下比较坡度和移动距离。

`science.ramp-effort-distance-tradeoff` → `math.bnu-eight-lower-half`

</details>

## 14. 地理 → 数学 · 求三角形三边中点围成的周长

在1∶2000的平面图上，三角形步道的三边分别长5、6、7厘米。连接三边中点形成新环线。若道路均为直线段，新环线实地一周多长？

<details>
<summary>参考答案与关联</summary>

三条中位线分别为对应边的一半，图上周长为9厘米。图上1厘米代表20米，故一周180米。

利用中点关系得到图上总长，再统一厘米与米进行比例尺换算。

`geography.map-scale` → `math.bnu-eight-lower-inner`

</details>

## 15. 地理 → 数学 · 比较三角形内部张角与原顶角

景区用大比例尺平面图比较两个观景点。A、B 是同一段直墙的端点，P 在三角形 ABC 内部，C 为原观景点。哪一点看 AB 的张角更大？若要判断树木是否遮挡，还需什么资料？

<details>
<summary>参考答案与关联</summary>

P 处更大。三角形 PAB 在 A、B 处的角分别小于 CAB、CBA，所以余下的 APB 大于 ACB。判断遮挡还需植被位置、高度和地形资料。

地图可以支持平面张角的比较，视线是否通畅则要补充相应图层。

`geography.choose-map-layer-scale-for-task` → `math.bnu-eight-lower-inside`

</details>

## 16. 数学 → 艺术 · 利用对称性比较两腰上的中线

海报上等腰三角形 ABC 满足 AB=AC，D、E 分别是 AB、AC 的中点。设计者把 CD 和 BE 画作两条装饰线。能否由对称性判断它们等长？若只把 CD 加粗，整幅图仍关于原轴镜像对称吗？

<details>
<summary>参考答案与关联</summary>

沿顶角平分线反射，B 与 C、D 与 E 分别互换，CD 对应 BE，故等长。只加粗一条后两侧线宽不再对应，不能说整幅图仍镜像对称。

数学反射可核对装饰线的位置和长度，艺术判断还要检查线宽、明暗等视觉要素。

`math.bnu-eight-lower-medians` → `arts.senior-distinguish-reflection-from-perceived-visual-balance`

</details>

## 17. 数学 → 技术与工程 · 先用全等再由内错角相等判平行

零件的俯视轮廓为凸四边形 ABCD，图上 AB=CD、BC=DA。连接 AC，证明 AB 与 CD 在此图中平行。单凭俯视图能否证明实物的这两条边也平行？

<details>
<summary>参考答案与关联</summary>

由三边对应相等，三角形 ABC 与 CDA 全等，所以 BAC 角与 DCA 角相等。内错角相等推出 AB 平行 CD。若两边的高度变化未知，需查正视或侧视图才能判断实物。

先从尺寸证明投影中的平行关系，再判断图样省略的高度是否会影响空间结论。

`math.bnu-eight-lower-parallel-test` → `tech.choose-and-read-a-view-for-the-information-to-be-built`

</details>

## 18. 地理 → 数学 · 把直线在横轴上方的部分转成解集

一段连续气温曲线近似为 T=−2t+6，0≤t≤5，横轴为起算后的小时数，纵轴为摄氏温度。图中另有降水柱。哪段时间气温严格高于0℃？降水柱是否参与判断？

<details>
<summary>参考答案与关联</summary>

解 −2t+6>0 得 t<3，与记录范围相交得0≤t<3。3小时处温度为0，不能计入。降水柱使用另一种量和单位。

在气候图中先选对表示气温的曲线，再把横轴上方的部分翻译成时间区间。

`geography.climate-graph-months` → `math.bnu-eight-lower-positive`

</details>

## 19. 数学 → 技术与工程 · 借公共解集的两端还原参数

模型支架高度 h 以厘米计，两项硬约束是 h−2≥a、2h+b<30。设计表列出的全部可行高度为 8≤h<12，且没有其他限制。求 a、b，并判断12厘米的方案是否能进入成本比较。

<details>
<summary>参考答案与关联</summary>

下端 a+2=8，所以 a=6。上端 (30−b)/2=12，所以 b=6。12没有包含在内，要先排除，不参加成本比较。

从可行区间恢复两项独立门槛时，要同时读出端点数值与能否取等。

`math.bnu-eight-lower-recover` → `tech.screen-designs-by-hard-constraints-then-weigh-tradeoffs`

</details>

## 20. 艺术 → 数学 · 用每个内角的度数反推正多边形

拼贴作品以同一种正多边形反复排列，每个内角120°，相邻块共边。它有几条边？在内点恰好拼满一周需要几块？若把其中一块改为深色，哪些特征重复，哪处形成对比？

<details>
<summary>参考答案与关联</summary>

外角60°，边数360÷60=6。三个120°拼成一周。六边形和排列方式重复，单块深色与周围浅色形成明暗对比。

从角度确认重复的形状和排列，再用颜色变化说明视觉焦点。

`arts.compare-formal-choices-and-give-evidence-for-an-art-critique` → `math.bnu-eight-lower-regular`

</details>

## 21. 地理 → 数学 · 用同向垂线段构造矩形

校园图中 AB 长5厘米，在同侧分别从 A、B 作垂线，取 AD=BC=3厘米。连 CD 得到一块绿地。说明它为何是矩形，按1∶500计算实际面积。

<details>
<summary>参考答案与关联</summary>

两条垂线平行且同向等长，四边形 ABCD 是平行四边形，又有直角，所以是矩形。实长25米、宽15米，面积375平方米。

先由作图条件确认相邻两边正是长和宽，再分别换算，避免只给面积乘一次比例尺倍数。

`geography.convert-both-map-dimensions-before-estimating-campus-green-area` → `math.bnu-eight-lower-same-height`

</details>

## 22. 数学 → 技术与工程 · 用平行线把三角形内角移到同一顶点

三角形支架 ABC 的两个底角 B、C 分别为52°和63°，顶点 A 的载荷沿两根斜杆传到底部。过 A 作底边平行线，求两杆夹角，并指出图上载荷传向哪两个支点。

<details>
<summary>参考答案与关联</summary>

借内错角把52°和63°移到 A 两侧，三角组成平角，所以顶角为65°。按题设两条路径为 A 经 AB 到 B、A 经 AC 到 C。夹角本身不能给出每条路径的载荷大小。

用平行线还原两根斜杆的相对方向，再按支撑连接追踪载荷。

`math.bnu-eight-lower-straight` → `tech.trace-load-through-a-structure-and-its-supports`

</details>

## 23. 数学 → 技术与工程 · 从斜撑示意图提取三十度条件

支架正视图里斜撑与竖柱夹60°，柱脚和斜撑下端在同一水平底座上。斜撑在图示平面内，实际长120厘米。求支撑点高度。若斜撑向图面后方伸出，能沿用原推算吗？

<details>
<summary>参考答案与关联</summary>

斜撑与水平线夹30°，支撑点高度为斜撑长度一半，即60厘米。若斜撑不在正视平面内，需另查投影长度或侧面尺寸，不能把实长直接代入原图。

识别图中的30°后，还要核对实物与投影是否等长。

`math.bnu-eight-lower-support` → `tech.choose-and-read-a-view-for-the-information-to-be-built`

</details>

## 24. 数学 → 化学 · 辨别化简后只含一次未知项的不等式

纸面标签显示溶液100克，其中溶质12克。若总质量因增加水量变为 (100+x) 克，溶质质量不变，x≥0。要求质量分数不超过8%。化简后是否为一元一次不等式？

<details>
<summary>参考答案与关联</summary>

由12/(100+x)≤0.08，分母为正，同乘得12≤8+0.08x，即 x≥50。化简后只含 x 的一次项，满足要求的最小增加量是50克。

先用溶质质量和溶液总质量写出比例，确认分母为正后才可保持不等号方向。

`math.bnu-eight-lower-type` → `chemistry.concentration-fraction`

</details>

## 25. 数学 → 物理 · 把内错角相等转化为同位角相等

玻璃砖剖面图中，砖内光线横截上下两条界面。在两交点测得的一对内错角均为62°。先转成同位角证明两界面平行，再求砖内光线与界面法线的锐角。

<details>
<summary>参考答案与关联</summary>

取第二个内错角的对顶角，它也为62°，与第一个角同位。同位角相等，界面平行。砖内光线与法线夹角为90°−62°=28°，不能把62°直接当作与法线的夹角。

判定两面的方向关系后，再区分砖内光线与外部光线以及界面角与法线角。

`math.bnu-eight-upper-alternate-test` → `physics.trace-front-and-back-glass-interfaces-with-pin-or-ray-records-before-estimating-index`

</details>

## 26. 语文 → 数学 · 根据两张行李账单求免费额度

虚构票据表的两行都属于甲舱且已超额。22 千克收费 18 元，27 千克收费 48 元，按超过免费额度的部分每千克同价收费，无固定费。求免费额度，并把表格结论转述成一句话，说明能否推广到乙舱。

<details>
<summary>参考答案与关联</summary>

两行相差 5 千克、30 元，单价为每千克 6 元。免费额度为 22−18÷6＝19 千克，另一行也有 27−48÷6＝19 千克。可写“该表甲舱免费额度为 19 千克，超出部分每千克 6 元”，乙舱无资料。

从同列账单差值求出费率和起算点后，还要保留表格中的舱位、单位与适用范围，才能准确转述。

`chinese.information-table-summary` → `math.bnu-eight-upper-baggage`

</details>

## 27. 数学 → 物理 · 比较列式与消元的不同任务

同一时刻的串联电压示意表中，三段电压依次为 x、y、z 伏。全段 12 伏，前两段合计 7 伏，后两段合计 9 伏。小组把 7 与 9 直接相加得到 16。请先列三元方程组，再说明消元如何找出重复段并核验全段值。

<details>
<summary>参考答案与关联</summary>

列式为 x＋y＋z＝12，x＋y＝7，y＋z＝9。后两式相加再减第一式得 y＝4，故 x＝3、z＝5。两组局部读数重复包含中段，去掉多算的 4 伏才得 12 伏。

列式要根据电压表覆盖的区段表达记录，消元则把共同的重叠区段单独求出，二者分别完成建模和检验。

`math.bnu-eight-upper-choose` → `physics.sum-series-voltage-drops-along-a-specified-path`

</details>

## 28. 数学 → 语文 · 化简后清点有理数

小评论写“有人说凡带根号的数都是无理数。可是 √49 和 √(9/16) 明明都能化为分数。”若例数表另有 √8、√2×√8，四个数中有几个有理数？评论怎样用例子反驳？

<details>
<summary>参考答案与关联</summary>

√49＝7，√(9/16)＝3/4，√2×√8＝4，只有 √8 为无理数，所以有 3 个有理数。评论先摆出笼统说法，再以具体反例否定它，并未说所有根式都表示有理数。

化简根式能验证例子是否真的推翻异议，也能看出先列异议后举例反驳的论证结构。

`math.bnu-eight-upper-count` → `chinese.create-objection`

</details>

## 29. 生物 → 数学 · 由三类作物的束数建立三元式

农业档案中甲、乙、丙三类作物每束产量分别为 x、y、z 千克，每类作物的每束都含 10 株。三块地的束数按甲乙丙依次为 (2,1,1)、(1,2,1)、(1,1,2)，总产量分别为 17、18、19 千克。列出三元方程组。若三块地面积分别为 10、12、20 平方米，哪块平均每株产量最高，哪块单位面积产量最高？

<details>
<summary>参考答案与关联</summary>

方程组为 2x＋y＋z＝17，x＋2y＋z＝18，x＋y＋2z＝19。每地 40 株，第三块平均每株 19÷40＝0.475 千克最高。每平方米依次为 1.7、1.5、0.95 千克，第一块最高。

把各类束数作为产量方程系数，还能从总束数还原株数，从而区别按株和按面积比较时的分母。

`biology.crop-density-total` → `math.bnu-eight-upper-harvest`

</details>

## 30. 数学 → 物理 · 用相反的函数值反求输入

一维动画向东为正，用带号参数 x 表示速度，v＝3x 米每秒。初始 x＝2，4 秒后速度是初速度的相反数。求末时刻的 x 和平均加速度方向。有人说速率相同就没有速度变化，对吗？

<details>
<summary>参考答案与关联</summary>

初速度为每秒正 6 米，末速度为每秒负 6 米，所以末时刻 x＝−2。平均加速度为 (−6−6)÷4＝−3 米每二次方秒，向西。两次速率相同，速度方向却不同。

正比例函数的相反输出对应相反输入，恢复速度符号后才能由速度变化量判断加速度方向。

`math.bnu-eight-upper-infer` → `physics.acceleration-direction`

</details>

## 31. 数学 → 语文 · 在印刷预算内确定最多整份数

校刊印制预算 260 元，固定排版费 53 元，每份印费 4 元。若按预算印到最多，送到教室 45 份，有 32 名同学明确登记已阅读。能否写成“至少 51 人已阅读”？请分开列印制、送达和阅读证据。

<details>
<summary>参考答案与关联</summary>

余款 207 元，最多印 51 份，花费 257 元，52 份需 261 元。送达有 45 份记录，确认阅读的有 32 人。印数不等于读者数，现有证据不足以说至少 51 人已读。

先由固定费和单价求印数上限，再把复制、流通和实际阅读拆开，能防止用生产数量替代传播效果。

`math.bnu-eight-upper-print` → `chinese.trace-print-circulation-from-reproduction-to-evidence-of-reading`

</details>

## 32. 数学 → 语文 · 用单位正方形的对角线检验整数比

同学说“边长为 1 的正方形对角线经测量约为 1.414，所以它恰好等于 707/500”。先概括他的推理，再用平方和整数奇偶性指出问题。

<details>
<summary>参考答案与关联</summary>

他把测量近似值当作精确整数比。实际对角线平方为 2，而 (707/500)²＝499849/250000，不等于 2。若最简比 p/q 满足 p²＝2q²，则 p 为偶数，代回又得 q 为偶数，与最简矛盾。

由单位正方形检验整数比，可以把反驳准确落在“近似即相等”这一步，同时说明为何换一个最简比也不行。

`math.bnu-eight-upper-ratio` → `chinese.choose-a-rebuttal-target-by-reconstructing-the-other-argument`

</details>

## 33. 数学 → 化学 · 将三元方程逐步化成二元关系

虚构糖水账本中，两份质量分数为 10% 和 20% 的糖水分别重 x、y 克，另记入纯水 z 克。总质量 300 克，糖共 20 克，且纯水比第一种糖水多 50 克。没有物质损失。先从总质量式消去 z，再求各质量并复核糖的总量。

<details>
<summary>参考答案与关联</summary>

x＋y＋z＝300，0.1x＋0.2y＋0z＝20，z−x＝50。用 z＝300−x−y，余下 x＋2y＝200 和 2x＋y＝250，解得 x＝100、y＝50、z＝150。糖共 10＋10＝20 克。

按总质量与溶质质量分别登记，能看出纯水在糖量式中的系数为零，消元时不会把加水量误算为糖量。

`math.bnu-eight-upper-reduce` → `chemistry.calculate-dilution-with-conserved-solute-mass-and-a-changing-total`

</details>

## 34. 生物 → 数学 · 由两次观测推估初始高度

同一株苗在第 2 天高 0.16 米，在第 6 天高 24 厘米。若只在第 0 至 6 天按每天等量增长估计，第 0 天高多少？能否把估计值写作同批所有样株的实测初始高度？

<details>
<summary>参考答案与关联</summary>

0.16 米是 16 厘米，每天估计增加 (24−16)÷4＝2 厘米，第 0 天估计为 16−2×2＝12 厘米。这是单株模型推算值，不能写成全批实测值。

先统一株高记录单位，再反推一次函数的起始值，有助于区分个体实测与外推结果。

`biology.compare-measured-moss-and-fern-heights-with-sample-limits` → `math.bnu-eight-upper-seed`

</details>

## 35. 地理 → 数学 · 以同一基准边的两个直角检验平行

校园图一块四边形绿地的左右边从同一条底边向上伸出，均与底边成直角且图长都是2厘米。底边图长3厘米，比例尺1∶1000。证明两侧平行并计算实地面积。

<details>
<summary>参考答案与关联</summary>

同一平面内两边都垂直于底边，所以平行。两侧同向等长，上边也平行于底边，得到矩形。实际长30米、宽20米，面积600平方米。

先验证地块能按矩形计算，再把两个方向的图长分别换为实长。

`geography.convert-both-map-dimensions-before-estimating-campus-green-area` → `math.bnu-eight-upper-straightedge-check`

</details>

## 36. 数学 → 物理 · 由同旁内角互补推出可判平行的等角

平行板电容器的理想剖面图中，两条板边被一条线截得同旁内角分别为87°、93°。能否按平行板处理？若板与电源始终连接，增大间距时哪一个量由电源保持？

<details>
<summary>参考答案与关联</summary>

93°的邻补角是87°，与另一处87°构成相等的内错角，板边平行。理想电源保持板间电压不变，不能把电荷量也当作固定。

先用图中角度核对平行板模型的几何前提，再按连接状态判断控制量。

`math.bnu-eight-upper-supplementary-test` → `physics.predict-capacitor-changes-with-voltage-held-or-charge-isolated`

</details>

## 37. 地理 → 数学 · 比较拼图外框与中央留白

一张等面积示意图的外框是边长 10 厘米的正方形，四角各有一个直角边为 6 与 4 厘米的全等三角形，互不重叠，表示陆地，中央留白表示水面。该区水面占多少？若另一张图对高纬区域有明显面积放大，能直接照搬这种量图办法吗？

<details>
<summary>参考答案与关联</summary>

外框面积 100 平方厘米，四角合计 4×6×4÷2＝48 平方厘米，水面占 52%。若地图面积比例随纬度改变，图上面积占比不能直接代表实地占比。

先用外框减去角部求留白比例，再核查地图是否等面积，才能决定该比例有没有实际地理意义。

`geography.global-land-water-area-from-equal-area-samples` → `math.bnu-eight-upper-window`

</details>

## 38. 数学 → 物理 · 按每步增加一条单位垂直边的规则，用递推关系解释斜边平方每次加一

动画点先向东走 1 米到 P，此后每段走 1 米，方向均由原点到当前点的连线逆时针转 90° 得到。第二段结束时合位移朝哪？共走四段后，路程和位移大小各是多少？

<details>
<summary>参考答案与关联</summary>

第二段向北，前两段合位移向东北。每段新位移垂直于此前合位移，所以合位移大小的平方从 1 依次变为 2、3、4。最终路程 4 米，位移大小 2 米。

合成垂直位移的勾股关系可反复使用，但每次都要对准已有合位移，不能把相邻两段当作必然垂直。

`math.build-a-root-spiral-by-adding-a-unit-leg-perpendicular-to-the-current-radius` → `physics.find-the-resultant-displacement-from-two-perpendicular-legs`

</details>

## 39. 地理 → 数学 · 在同一三角形内用较大角和较长对边互相比较

比例尺 1∶25000 的地图上，三角形 ABC 的 AB 长 3 厘米、BC 长 4 厘米，实地直线 AC 长 900 米。哪个顶点的内角最大？

<details>
<summary>参考答案与关联</summary>

图上 1 厘米对应实地 250 米，AB、BC 实长分别为 750 米和 1000 米。最长边 BC 对着 A，所以 ∠A 最大。

先用比例尺统一三条边的长度单位，再在同一三角形中按对边长短比较角，避免把最长边的端点当作最大角顶点。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.compare-triangle-sides-and-opposite-angles-within-one-triangle`

</details>

## 40. 数学 → 物理 · 把直线的方向和截距要求转成参数约束

模拟伏安图横轴是电压 U，纵轴是电流 I，候选直线为 I＝(m−1)U＋m−3，U 用伏，I 用安。定值电阻要求图线递增并通过原点。求 m 和电阻值。

<details>
<summary>参考答案与关联</summary>

递增要求 m−1＞0，过原点要求 m−3＝0，合得 m＝3。此时 I＝2U，斜率是电阻的倒数，电阻为 0.5 欧。

把方向与截距分别变成参数条件，再结合伏安图两轴认清斜率含义，可以避免把电流对电压的斜率当成电阻。

`math.convert-increase-and-intercept-requirements-to-parameter-constraints` → `physics.use-an-origin-line-and-axis-units-to-interpret-an-iu-plot`

</details>

## 41. 数学 → 物理 · 把内点连至所有顶点生成 n 块，区分边界内角与内点的一圈角

凸六边形内一点 O 连至六个顶点。指针从一条射线起依逆时针依次扫过各射线，回到起始射线，恰转一周。若起始刻度为 350°，累计角位移是多少？据此用六个三角形的角和求六边形内角和。

<details>
<summary>参考答案与关联</summary>

即使终点仍在 350°，累计角位移也是正 360°，不是零。六个三角形角和 1080° 中须扣除 O 周围的 360°，内角和为 720°。

区分起止刻度与实际转过的角度，就能识别三角形角和中多算的内点一周。

`math.derive-polygon-interior-angle-sum-from-an-interior-point-and-subtract-a-full-turn` → `physics.unwrap-a-sequence-of-angles-with-a-fixed-positive-direction-and-a-turn-bound`

</details>

## 42. 数学 → 物理 · 按题设的系数范围判断二次式能否继续分成一次因式

质量 2 千克的模型从静止开始，合力做功 2 焦。由动能定理得到末速数值 v 满足 v²−2＝0，单位为米每秒。这个二次式能在有理数范围分解为一次因式吗？换成实数范围后，物理上取哪个根？

<details>
<summary>参考答案与关联</summary>

√2 是无理数，所以在有理数范围不能这样分解。实数范围可写为 (v−√2)(v＋√2)。末速是大小，只取每秒 √2 米。

系数范围决定代数式能分解到哪一步，动能与速率的关系又要求从实根中筛出非负的速率。

`math.distinguish-rational-and-real-quadratic-factorizations` → `physics.sh2-solve`

</details>

## 43. 地理 → 数学 · 把多项式的每一项除以同一个非零单项式

虚构地区分两片，人口分别为 600x² 人和 240x 人，总面积为 3x 平方千米，x 为正整数。求全区人口密度的一般式。x 从 1 变为 2 时，人口密度也翻倍吗？

<details>
<summary>参考答案与关联</summary>

总人口除以总面积，逐项除得 200x＋80 人每平方千米。两次分别为 280 和 480 人每平方千米，后者不满前者两倍。

人口总量要先除以相应面积才能比较密度，分子各项都须除以同一个面积因子。

`geography.population-density-denominator` → `math.divide-each-polynomial-term-by-the-same-nonzero-monomial`

</details>

## 44. 数学 → 语文 · 拖动动态几何图检验全等猜想时保持所给条件

同学声称“两边均为 4 的三角形一定全等”。拖动记录甲保持两边长不变，夹角从 60° 变到 90°。记录乙把第一边也改成了 5。哪条可以反驳原话？能否说满足原条件的三角形永远不全等？

<details>
<summary>参考答案与关联</summary>

甲可反驳，夹角变化使第三边由 4 变为 4√2，三边不再相同。乙已改变前提。一个反例只能否定“一定全等”，相同的三角形仍可全等。

检验全等猜想时要锁定已知条件，这也是判断反例是否真正针对原论断的依据。

`math.dynamic-geometry-test-congruence-while-preserving-given-constraints` → `chinese.counterexample-universal-claim`

</details>

## 45. 数学 → 物理 · 在有限输入范围内，先列可能的完全平方被开方数再反解

一个 2 千克的模型由静止出发，合力做功为 2n＋1 焦，n 取 0 至 15 的整数。动能为质量乘速率平方的一半。哪些 n 能使末速为整米每秒？

<details>
<summary>参考答案与关联</summary>

末速数值为 √(2n＋1)。1 到 31 的平方数为 1、4、9、16、25，其中奇数为 1、9、25，对应 n＝0、4、12，速率分别为每秒 1、3、5 米。

合力做功确定动能后，先枚举允许范围内的完全平方数，可不遗漏地筛选整数速率。

`math.enumerate-integer-inputs-by-matching-a-bounded-radicand-to-square-values` → `physics.sh2-solve`

</details>

## 46. 数学 → 物理 · 轮流将每个给定点作为两已知边的共同顶点，据此得到三种不同的候选

方格图给出 A(0,0)、B(4,0)、C(0,2)，每格 1 米。这三点是平行四边形的三个顶点。依次以 A、B、C 为两邻边共同顶点，列出第四点。动画另记从 A 出发，终点的水平位移是向左 4 米，向右取正。哪一候选符合？若改向左为正，水平位移怎样记？

<details>
<summary>参考答案与关联</summary>

第四点依次为 (4,2)、(−4,2)、(4,−2)，分别用另外两点坐标之和减共同顶点坐标得到。只有第二个符合。改向左为正，水平位移记为正 4 米，实际终点不变。

轮换共同顶点能列全平行四边形的可能位置，再用终点减起点的有向坐标差匹配运动记录。

`math.enumerate-the-three-parallelogram-completions-for-unordered-noncollinear-points` → `physics.compare-signed-displacement-and-path-length-after-a-direction-change`

</details>

## 47. 数学 → 物理 · 对分解后仍出现的平方差继续使用公式

模拟小车质量为 2 千克，初速每秒 4 米，末速每秒 x² 米，x 为正数。按动能等于质量乘速率平方的一半，合力功等于末动能减初动能。将合力功在整数系数下分解到底。x＝3 时若一个力做功 70 焦，另一个力做功多少？

<details>
<summary>参考答案与关联</summary>

合力功为 x⁴−16＝(x²＋4)(x²−4)＝(x²＋4)(x−2)(x＋2) 焦。x＝3 得 65 焦，另一个力做功 65−70＝−5 焦。

动能差里还可能含第二层平方差，完整分解可核查合力做功的符号和大小。

`math.factor-nested-differences-of-squares-and-retain-stopping-domain` → `physics.work-net-kinetic`

</details>

## 48. 数学 → 物理 · 先用中心到顶点等距形成等腰三角形，再用底角与直角余量计算侧边夹角

矩形 ABCD 的对角线交于 O，∠AOB＝120°。纸面力沿 AO 从 A 指向 O，大小 10 牛，物体沿 AD 从 A 移动 4 米。求力与位移的夹角和该力做的功。已知 cos60°＝1/2，cos30°＝√3/2。

<details>
<summary>参考答案与关联</summary>

OA＝OB，故 ∠OAB＝30°，与 AD 的夹角为 60°。沿位移分力为 10×1/2＝5 牛，做功 5×4＝20 焦。

先由矩形半对角线等长求底角，再取直角的余角，能为斜拉功选定真正的力与位移夹角。

`math.find-rectangle-side-diagonal-angles-from-the-central-angle-with-isosceles-triangles` → `physics.sh2-project`

</details>

## 49. 数学 → 物理 · 重排和分组使各组具有相同的整式因子

两块同种材料比热容均为 c，质量分别为 m、n，均从温度 a 升至 b，没有物态变化。热量记录为 cmb−cma＋cnb−cna。怎样分组恢复总吸热公式？若 c 为每千克每摄氏度 400 焦，质量为 2、3 千克，温度从 15℃ 到 20℃，共吸热多少？

<details>
<summary>参考答案与关联</summary>

按质量分组得 cm(b−a)＋cn(b−a)＝c(m＋n)(b−a)。两块材料温升相同，总吸热 400×5×5＝10000 焦。

分组提取相同温差，能看清何时可把两物体的质量相加计算吸热量。

`math.group-terms-to-create-repeatable-polynomial-factors` → `physics.calculate-sensible-heat-with-the-actual-temperature-change`

</details>

## 50. 地理 → 数学 · 对每个端点分别确认它平分哪条边，区分连接两个边中点与连接顶点、对边中点

地图比例尺 1∶20000，三角形 ABC 中 D、E 是 AB、AC 中点，F 是 BC 中点，图上 BC 长 6 厘米。有人说 DE 与 AF 都是中位线，实地都长 600 米。判断并改正。

<details>
<summary>参考答案与关联</summary>

DE 连两边中点，图长为 3 厘米，实地为 600 米。AF 从顶点到对边中点，是中线，不能用 BC 的一半算其长度。

地图测距前要确认所量线段的两个端点，区分中位线和中线能避免把错误的图上长度带入比例尺。

`geography.map-scale` → `math.identify-a-triangle-midsegment-by-two-side-midpoints-and-distinguish-medians`

</details>

## 51. 数学 → 物理 · 对式中所有被开方数各列条件并求共同取值

两段互不相关的匀变速运动记录共用位移参数 x 米。甲初速度每秒 2 米、加速度每二次方秒 1 米，乙初速度每秒 4 米、加速度每二次方秒负 2 米。按 v²＝v₀²＋2ax，只检查两个末速大小的根式是否有实数值，求 x 的共同范围。仅凭根式能否确定两个速度方向？

<details>
<summary>参考答案与关联</summary>

两式依次要求 4＋2x≥0 和 16−4x≥0，交集为 −2≤x≤4。算术平方根给速率，非零时还需时刻或运动方向记录才能确定速度符号。

对每个根式单独检查条件，能排除无法同时描述两段运动的参数，再把速率大小与方向分开。

`math.intersect-nonnegative-conditions-from-multiple-radicals` → `physics.choose-a-time-free-kinematic-relation-and-resolve-velocity-sign-with-context`

</details>

## 52. 数学 → 化学 · 通过分解和检查因式的重数判断分式是否最简

展品系列中，x＞1，某件质量为 3(x−1)³(x＋2) 克，体积为 (x−1)²(x＋2) 立方厘米。有人只约掉一个 x−1 和一个 x＋2 就说密度式已最简。请核对并求 x＝4 时的密度。

<details>
<summary>参考答案与关联</summary>

分子分母还有公因式 x−1，一共应约去两个 x−1 和一个 x＋2。质量除以体积得 3(x−1) 克每立方厘米，代入 4 得每立方厘米 9 克。

用密度连接质量和体积时要把重复出现的公共尺寸因子约尽，剩余因子才表示密度的变化。

`math.judge-a-rational-expression-reduced-by-checking-whole-common-factors` → `chemistry.hujiao-nine-upper-folio-133`

</details>

## 53. 数学 → 物理 · 在固定射线上由底角的大小定位第三顶点

平面图中 AC 从 A 向东，B 在 A 正北，点 P 沿射线 AC 移动。已知 AC＝6 米，∠ABP 大于 ∠ABC。以 C 为原点、向西为正，每单位 1 米。位置记录为正 2、0、负 3，哪一个符合？

<details>
<summary>参考答案与关联</summary>

从 B 看，P 沿射线向东远离 A 时，∠ABP 增大。给定角大于 ∠ABC，P 已越过 C。向西为正，所以应取负 3，即 C 以东 3 米。

由同一起边的角度变化定位射线上的点，再按选定原点和正方向把图形位置写成一维坐标。

`math.locate-a-moving-ray-point-from-the-order-of-base-end-angles` → `physics.locate-a-point-with-a-declared-axis-origin-direction-and-unit`

</details>

## 54. 数学 → 语文 · 从要证的边或角反找可用三角形并核对前提与结论

四边形 ABCD 有 AB＝AD，AC 平分 ∠BAD。讲稿要证明 BC＝DC，却写“因为 BC＝DC，所以两三角形全等”。请指出问题并改写论据和结论间的连接句。

<details>
<summary>参考答案与关联</summary>

原稿把待证结论当作论据。比较 △ABC、△ADC，由 AB＝AD、AC 公共、∠BAC＝∠DAC 得边角边全等，所以对应边 BC＝DC。

从待证边反找两个三角形，再核对独立的全等条件，能在论证稿中发现并修正循环论证。

`math.plan-congruence-proof-from-target-and-check-conditions-vs-results` → `chinese.explain-a-material-to-claim-connection-and-check-exceptions`

</details>

## 55. 数学 → 物理 · 展开前由两个首项预判一元整式乘积的次数和首项

资料表用无量纲参数 x 表示几种工作状态，电压为 (2x＋1) 伏，电流为 (3x²＋x) 安。实际电功率 P＝UI。无需展开，判断功率多项式的次数与首项。x＝1 时，写铭牌功率 20 瓦能否代替实际值？

<details>
<summary>参考答案与关联</summary>

首项为 2x 乘 3x²，即 6x³，次数为 3。x＝1 时电压 3 伏、电流 4 安，实际为 12 瓦，不能直接抄 20 瓦。

预判多项式乘积的首项，有助于识别电压和电流都随状态变化时实际功率的变化关系。

`math.predict-product-degree-and-leading-coefficient-before-expanding` → `physics.compare-rated-and-actual-power-using-the-device-terminal-values`

</details>

## 56. 数学 → 物理 · 把相邻两个整数平方的差写成一次式，证明一族根式值为整数

模型车质量为 2 千克，动能数值等于速率数值的平方，单位分别为焦和米每秒。初速为每秒 n 米，n 是非负整数。若动能增加 2n＋1 焦，证明末速数值总为整数。能否把这个结论直接套给质量 4 千克的车？

<details>
<summary>参考答案与关联</summary>

末速为每秒 √(n²＋2n＋1)＝n＋1 米，因为相邻两平方之差为 2n＋1。质量变为 4 千克时动能是速率平方的两倍，同样增量不再保证末速为整数，例如 n＝0 时末速为每秒 √(1/2) 米。

把相邻平方的差配成完全平方，能揭示动能与速度关系中的质量系数为什么不能省略。

`math.prove-a-square-root-number-pattern-by-completing-the-next-integer-square` → `physics.sh2-factor`

</details>

## 57. 数学 → 语文 · 把折叠得到的等角接到外角严格不等式

△ABC 中 AB＞AC，将 AC 折到射线 AB 上，C 落在 D，折痕交 BC 于 E。稿件称“只要 AB≥AC，D 就在 AB 内部，可用 △BDE 的外角证明 ∠ACB＞∠ABC”。改正条件并说明等号为何不行。

<details>
<summary>参考答案与关联</summary>

应改为 AB＞AC。此时 AD＝AC，D 在 AB 内部，折叠得 ∠ACB＝∠ADE。外角 ∠ADE＞∠DBE＝∠ABC。若 AB＝AC，D 与 B 重合，△BDE 退化，两个底角反而相等。

检查外角论证能否成立，能识别“只要”引出的充分条件是否被不当放宽到等号情形。

`math.prove-a-strict-opposite-angle-comparison-with-a-reflected-angle-and-an-exterior-angle` → `chinese.preserve-conditional-direction-in-a-complex-sentence`

</details>

## 58. 地理 → 数学 · 用表格的固定行列步长证明对角位置乘积差为常数

同一海拔基准的方格图向右一步升高 3 米、向下一步升高 5 米。相邻四点的海拔数值按行是 x、x＋3 和 x＋5、x＋8。若改用低 10 米的统一基准，两条对角线上数值的乘积之差会变吗？请用右上乘左下减左上乘右下。

<details>
<summary>参考答案与关联</summary>

原差为 (x＋3)(x＋5)−x(x＋8)＝15。基准下移后四点读数都加 10，相对高差仍为 3 米和 5 米，代入 x＋10 后乘积差仍为 15。

地图相对高度取决于共同基准下的高差。把起点改写为变量，就能证明固定行列高差决定的乘积差不随基准变动。

`geography.relative-elevation-from-common-sea-level-datum` → `math.prove-calendar-block-product-difference-from-row-and-column-steps`

</details>

## 59. 数学 → 物理 · 连接筝形顶点用全等证明角被平分

凸筝形 ABCD 满足 AB＝AD、CB＝CD，∠BAD＝100°。光路图把 A 当作界面上的点，AC 为朝入射介质一侧的法线，光从 B 射向 A。入射介质折射率较大，临界角为 42°。是否满足全反射条件？

<details>
<summary>参考答案与关联</summary>

△ABC 与 △ADC 由三边对应相等而全等，AC 平分 ∠BAD，入射角 ∠BAC＝50°。光从高折射率一侧射向低折射率一侧，50° 大于 42°，满足条件。

先用全等确定入射线与法线的夹角，再检查介质顺序和临界角，避免把整个筝形顶角当成入射角。

`math.prove-kite-diagonal-bisects-a-vertex-angle-by-sss` → `physics.optics-total-internal-reflection`

</details>

## 60. 数学 → 物理 · 用相等半对角线、公共半对角线和直角构造相邻三角形全等，得到一组邻边相等

平行四边形 ABCD 的两对角线在 O 垂直相交。材料卡中甲、乙两段直导线长度分别等于 AB、AD，温度与材料相同，甲横截面积是乙的两倍。先证两线等长，再按电阻与长度成正比、与横截面积成反比比较阻值。

<details>
<summary>参考答案与关联</summary>

OB＝OD，AO 公共，∠AOB 和 ∠AOD 都为直角，两三角形按边角边全等，故 AB＝AD。两线等长，甲的横截面积加倍，电阻为乙的一半。

先用全等排除长度差异，才能从横截面积单独解释导线电阻的差别。

`math.prove-perpendicular-diagonals-force-a-parallelogram-to-be-a-rhombus-via-sas` → `physics.suke9-upper-cross-section`

</details>

## 61. 数学 → 物理 · 找出由相等邻边围成的等腰三角形及对角线交点的中点事实

菱形 ABCD 的对角线相交于 O，AC 长 12 厘米。力的作用线是 BD，转轴在 A。说明为什么 AO 是力臂，若力为 4 牛，力与力臂的乘积为多少牛米？

<details>
<summary>参考答案与关联</summary>

AB＝AD，O 是 BD 中点，等腰三角形 ABD 的底边中线 AO 垂直 BD。O 又是 AC 中点，故力臂为 6 厘米即 0.06 米，乘积为 0.24 牛米。

证明对角线垂直并互相平分，可以找到转轴到力的作用线的最短距离，避免误用斜边或整条对角线。

`math.prove-rhombus-diagonals-perpendicular-from-an-isosceles-triangle-median` → `physics.suke9-upper-perpendicular-arm`

</details>

## 62. 信息科技 → 数学 · 用杨辉三角邻和规则读取小次数二项式展开系数

通信卡把每条消息固定为四位，0 表示短音，1 表示长音，顺序不同就是不同消息。把短音记作 a、长音记作 b。用杨辉三角从第三行 1、3、3、1 推出第四行，判断恰有两个长音的消息有多少种。只传长音个数能否还原原消息？

<details>
<summary>参考答案与关联</summary>

相邻相加并补两端得 1、4、6、4、1。展开式 a²b² 的系数为 6，共六种。0011 和 0101 就不同，只传个数无法还原顺序。

按二项式系数清点编码中同一类符号的排列，可判断传输摘要是否丢掉还原消息所需的位置信息。

`it.protocol-encode-order-reassemble` → `math.read-yanghui-triangle-coefficients-for-small-binomial-powers`

</details>

## 63. 数学 → 语文 · 把五角星各尖角与中央五边形联系起来，求五个尖角的和

同学断言“普通五角星只要五个尖角不相等，尖角和就一定大于 180°”。一张五角星图由五条直线段交成，中央为凸五边形，其中两个尖角实测不同。怎样利用中央五边形的外角给出反例？

<details>
<summary>参考答案与关联</summary>

中央五边形外角和为 360°，每个外角在相邻尖角三角形的底角中各出现两次。五个尖角和为 5×180°−2×360°＝180°。这张图的尖角并不全等，却没有超过 180°，故足以反驳原断言。

利用星形中不依赖等角条件的角度关系，可检验反例既符合原话前提又否定其结论。

`math.recover-the-five-tip-angle-sum-of-an-irregular-pentagram` → `chinese.confidence-counter`

</details>

## 64. 地理 → 数学 · 先检验分式方程的根再核查实际条件

某线路全程 300 千米，设计时速 300 千米。模拟时刻表中第一段 120 千米用 x 小时，第二段 180 千米用 2−x 小时，不停站。若两段平均速度相等，求 x 并检验实际条件。全程平均速度等于设计时速吗？

<details>
<summary>参考答案与关联</summary>

120/x＝180/(2−x)，整理得 x＝0.8。代回两段均为每小时 150 千米，两段用时均为正且分母不为零。全程 300÷2＝150 千米每小时，不能用设计时速代替。

解分式方程后要排除零分母和不可能的用时，才能从完整行程判断实际平均速度与线路指标的差别。

`geography.separate-a-rail-lines-design-speed-from-a-whole-trip-average` → `math.separate-equation-solutions-from-feasible-answers`

</details>

## 65. 数学 → 物理 · 把对角线端点上的完整角与两个半角区分，使用等腰三角形或镜像证明等分

力图中两条对称拉力沿菱形 ABCD 的 AB、AD 从 A 向上，AC 竖直，∠BAD＝120°。两拉力大小相等，竖直合力为 30 牛。求每条力与竖直方向的夹角及大小，已知 cos60°＝1/2。

<details>
<summary>参考答案与关联</summary>

两侧三角形关于 AC 对称，所以 AC 平分 120°，每条力与竖直方向成 60°。水平分量抵消，设每力为 F，则 2F×1/2＝30，故每力为 30 牛。

菱形对角线把两力的完整夹角分成两个半角，计算竖直分量时使用的是半角。

`math.use-rhombus-diagonals-to-bisect-their-endpoint-angles-with-correct-labels` → `physics.infer-tensions-in-a-symmetric-hanging-assembly-and-test-angle-limits`

</details>

## 66. 地理 → 数学 · 用同旁内角和定位两直线相交的一侧

一张旋转地图上北箭头朝纸面右侧。两条直路被第三条直路截出两组同旁内角，纸面上方一组为 82° 和 91°。道路按图示直线延伸，交点在截线哪一侧？换成实际方位怎样说？

<details>
<summary>参考答案与关联</summary>

上侧两角和为 173°，下侧为 360°−173°＝187°，两直路向上侧延伸相交。北在纸面右方，纸面上方代表西方，所以交点在西侧。

用同旁内角和判定图上相交的一侧，再根据指向标转换成实际方向，不能把纸面上方直接说成北。

`geography.map-orientation-arrow` → `math.use-the-sum-of-interior-angles-to-locate-the-intersection-side-of-a-transversal`

</details>

## 67. 数学 → 物理 · 从根式、平方等非负项的和为零推断每项都为零

同一时段某模型输入 20 焦、有效输出 16 焦、储能增加 4 焦。其余能量只可能流向两项非负输出，数值分别为 √(x−1) 和 (y＋2)²，单位为焦。若账目平衡，x、y 各是多少？

<details>
<summary>参考答案与关联</summary>

其他输出合计为 20−16−4＝0 焦。两个非负量都只能为零，故 x＝1，y＝−2。

先从能量账中扣除有效输出和储能增加量，才可用非负项之和为零反推两个参数。

`math.use-the-zero-sum-of-nonnegative-radicals-and-squares` → `physics.balance-energy-input-output-and-storage-over-a-chosen-interval`

</details>

## 68. 数学 → 思想政治 · 在利润相同的两种方案中选择销量较大的方案

模拟商店每件成本 6 元，现价 16 元能卖 20 件。每降 1 元增加 4 件销量，降价额为 0 至 10 元的整数，无其他成本。要利润恰好 224 元且尽量多卖，选什么价格？列出销售收入和成本复核。

<details>
<summary>参考答案与关联</summary>

设降 x 元，(10−x)(20＋4x)＝224，解得 x＝2 或 3，对应 28 或 32 件。选降 3 元，售价 13 元，收入 416 元，成本 192 元，利润 224 元。

同一利润可能对应不同销量。把收入和成本分别复算，能验证降价清库存时是否仍达成利润目标。

`math.choose-higher-volume-from-equal-profit-roots` → `politics.compare-output-revenue-cost-and-profit`

</details>

## 69. 数学 → 思想政治 · 分别求涨价与降价两种需求规则下的最优整数价格

模拟集市中每件成本 4 元，原价 10 元，能卖 60 件。整数售价限 8 至 14 元，涨价每元少卖 6 件，降价每元多卖 8 件，均按原价计算。哪个售价的总利润最大？能从这份销量规则认定涨价是成本上涨造成的吗？

<details>
<summary>参考答案与关联</summary>

涨 x 元时利润为 (6＋x)(60−6x)＝384−6(x−2)²，x＝2 时为 384 元。降 1、2 元时利润分别为 340、304 元，原价利润 360 元。最高在 12 元。成本给定不变，销量规则不能证明成本上涨。

分段比较价格与销量能选出模拟利润最大的方案，区分模型中的调价和现实价格成因则需要独立的成本、供需证据。

`math.compare-optimal-integer-price-changes-under-different-upward-and-downward-demand-rates` → `politics.price-signal-vs-cost`

</details>

## 70. 数学 → 物理 · 用直径圆中弦的一半求斜边高并比较两段的均值

圆周动画中，P 将水平直径分成 4 米与 9 米两段，过 P 的垂直弦上端为 Q，圆心为 O。求 PQ 并比较它与两段长度的算术平均值。若点沿圆周匀速运动经过 Q，向心加速度是指向 P 还是 O？

<details>
<summary>参考答案与关联</summary>

半径为 6.5 米，OP 为 2.5 米，PQ＝√(6.5²−2.5²)＝6 米，等于 √(4×9)，小于算术平均值 6.5 米。向心加速度指向 O，因为 P 并非圆心。

区分半弦与半径既可比较几何平均数和算术平均数，也能避免把弦的中点误作向心加速度所指的圆心。

`math.compare-the-altitude-and-the-geometric-mean-of-the-two-hypotenuse-segments` → `physics.circular-acceleration-direction`

</details>

## 71. 物理 → 数学 · 由 OP、半径和切线长中的两个量求第三个

声学动画把发声点 P 到标记点 T 再原路返回的总时间标为 0.10 秒，声速为每秒 340 米。平面图上 PT 是圆在 T 处的切线，半径 OT 为 8 米。求 PT 与 PO。

<details>
<summary>参考答案与关联</summary>

声波往返共 34 米，单程 PT＝17 米。半径与切线垂直，所以 PO＝√(17²＋8²)＝√353 米。

把回声总路程折半得到单程切线长度，再利用圆心、切点和外点组成的直角三角形还原中心距离。

`physics.sound-reflection-delay` → `math.compute-the-external-tangent-segment-length-with-a-right-triangle`

</details>

## 72. 地理 → 数学 · 用边的统一倍率求相似多边形的周长比

两幅地图显示同一座岛，两图的海岸轮廓简化成相似多边形。甲图比例尺 1∶50000，乙图为 1∶20000。甲图沿轮廓量得周长 18 厘米，求乙图周长与所代表的实地轮廓长度。能否用两个港口的直线距离替代沿岸距离？

<details>
<summary>参考答案与关联</summary>

乙图对应边是甲图的 2.5 倍，周长也是 2.5 倍，故为 45 厘米。实地简化轮廓长 18×50000 厘米，即 9 千米。直线连接港口不会跟随海岸转折，不能代替沿岸距离。

相似图形的各段按同一倍率变动，故整条折线按同一倍率换算，但地图上仍要分清所量的是路线还是端点直距。

`geography.distinguish-straight-map-distance-and-a-canal-route` → `math.derive-a-perimeter-ratio-from-one-scale-on-corresponding-sides`

</details>

## 73. 数学 → 物理 · 由外接圆半径推算正六边形顶点的坐标

半径 4 米的圆以 O 为坐标原点，正六边形的第一个顶点 A 为 (4,0)。动画点从 A 逆时针沿圆周运动到下一个顶点 B。求 B 的坐标，并判断经过 B 时瞬时速度指向左上还是右上。

<details>
<summary>参考答案与关联</summary>

相邻半径夹角 60°，△OAB 为等边三角形，B 的横坐标为 2，纵坐标为 √(16−4)＝2√3。半径 OB 指向右上，逆时针切向速度指向左上，不能拿弦 AB 代替切线。

由外接圆半径定位正六边形顶点，再结合半径方向和经过顺序，才能确定圆周轨迹上的有向切线。

`math.derive-a-regular-hexagon-vertex-height-from-its-circumradius` → `physics.read-instantaneous-velocity-from-a-spatial-trajectory-tangent`

</details>

## 74. 数学 → 地理 · 以各边为底、共同边心距为高，把面积写成周长与边心距乘积的一半

虚拟人口地图中，某正多边形区域周长 40 千米，边心距 5 千米。整块图例为人口密度每平方千米至少 100 人且少于 150 人。邻区未设色，图例注明“缺资料”。估计正多边形人口范围，能否据此把邻区记为无人区？

<details>
<summary>参考答案与关联</summary>

连接中心和各顶点，面积为 40×5÷2＝100 平方千米。人口至少 10000 人且少于 15000 人。邻区缺资料，不能按零人口计算。

把共同边心距作为各小三角形的高求得面积后，才能将人口密度图的分级区间换成人数范围，并保留图例的缺测含义。

`math.derive-area-of-a-regular-polygon-from-perimeter-and-apothem` → `geography.pep-population-read-a-density-class-without-inventing-a-point-estimate`

</details>

## 75. 地理 → 数学 · 从层高表画指定高度的水平层并按层清点

分层设色地形模型以海平面为零，每层代表 100 米，图例注明绿、黄、褐分别表示恰好 100、200、300 米。北排从西到东为绿、褐、黄，南排为黄、绿、褐。哪些格在第二层有方块？整图共几块？

<details>
<summary>参考答案与关联</summary>

第二层包括北排中、东两格和南排西、东两格。三层占位数分别是 6、4、2，总数 12 块。300 米的格子也占第二层。

地形设色表示地面高度，转换成立体分层后，判断某层是否被占用要比较高度下限，不能只挑恰好标为该高度的格子。

`geography.xiang8-upper-national-terrain-colours` → `math.derive-horizontal-layer-footprints-from-column-heights`

</details>

## 76. 数学 → 物理 · 用 m·n·k=N 枚举层数和每层行列组合，再比较三维尺寸与用料

四件实心圆柱纪念品半径 1 厘米、高 4 厘米，密度每立方厘米 2 克。装入无空隙余量的长方体外箱模型，每层 m 行 n 列，共 k 层，均直立，允许交换行列。列出所有尺寸，比较封闭外箱用料最少的方案，再核算四件产品总质量。忽略箱厚。

<details>
<summary>参考答案与关联</summary>

令 m≤n，mnk＝4。箱长宽高的数值组合为 2×8×4、4×4×4、2×4×8、2×2×16，单位厘米。表面积分别为 112、96、112、136 平方厘米，选 4×4×4。四件总质量为 4×π×1²×4×2＝32π 克，不能按整箱体积算。

按整层行列枚举箱子尺寸后，还须分清外箱包络体积与实心纪念品体积，才能用密度正确复核质量。

`math.enumerate-cylinder-packing-layers-and-keep-the-vertical-factor-distinct` → `physics.yue-it-systems-souvenir-mass`

</details>

## 77. 数学 → 物理 · 根据辅助射线在角内还是角外安排加法或减法证明

圆上 P 点的直径射线 PD 位于 ∠APB 外侧，射线次序为 PD、PA、PB。∠DPB＝45°，∠DPA＝15°。已知这两角对应的弧均从 D 同向起算且圆心角各为圆周角的两倍。指针沿弧 AB 从刻度 340° 朝增大方向转动，终点刻度是多少？

<details>
<summary>参考答案与关联</summary>

PD 在角外，应相减，∠APB＝30°，所对圆心转角为 90°−30°＝60°。340° 加 60° 得 400°，越过零刻度后终点为 40°。

借助直径分清弧段相加还是相减，才能确定指针实际转角，再将跨零的转动换回刻度读数。

`math.extend-the-inscribed-angle-proof-by-adding-or-subtracting-angles-along-a-diameter` → `physics.unwrap-a-sequence-of-angles-with-a-fixed-positive-direction-and-a-turn-bound`

</details>

## 78. 地理 → 数学 · 以任意内部候选圆心分割三角形，把允许半径转化成三个下界约束

草场记录拟用相同半径的圆形样区比较覆盖率。甲地为三边 6、8、10 米的直角三角形，面积 24 平方米。乙地已能容纳半径 3 米的圆。若两地都取半径 2.2 米，能否完整放入？用任意圆心到三边的垂距说明，再给出同季比较方案。

<details>
<summary>参考答案与关联</summary>

若甲能容纳半径 r 的圆，三垂距都至少为 r，分割面积得 24≥(6＋8＋10)r/2，故 r≤2。2.2 米不行。甲的内切圆半径为 2 米，可两地同季同取半径 2 米的圆，用相同口径记录覆盖率。

面积与垂距给出的上限能检验取样面积是否可比，防止一地取完整圆、另一地被边界截去一块。

`geography.separate-pasture-scenery-from-comparable-forage-observations` → `math.justify-the-largest-inside-triangle-circle-using-a-distance-weighted-area-bound`

</details>

## 79. 生物 → 数学 · 用两个同时变化的因子建立总量并限定整数范围

虚构农业资料给出同一品种在固定面积内的估计模型。原有 20 株，每株产量 40 克，每多 1 株，平均单株产量少 1 克，模型只对增加 0 至 15 株有效。增加几株时总产量最大？能否由此认定该品种的高产来自某项遗传技术？

<details>
<summary>参考答案与关联</summary>

设增加 x 株，x 为 0 到 15 的整数，总产量为 (20＋x)(40−x)＝900−(x−10)² 克。增加 10 株时最大为 900 克。资料只比较密度，没有给出遗传技术来源或品种对照，不能据此判断。

同时追踪株数与单株产量可以识别密度对总量的影响，避免把栽植条件带来的变化当成遗传技术的证据。

`biology.genetic-technology-claim-evidence-scope` → `math.model-total-output-using-two-changing-linear-factors-and-a-feasible-count`

</details>

## 80. 物理 → 数学 · 从梯形平行底与对角线交点识别一对相似三角形

梯形 ABCD 的 AD 平行 BC，AD 长 4 厘米、BC 长 8 厘米，两对角线交于 P。模型中的两个平面垫片分别呈 △APD 和 △CPB 的形状，受到相同的垂直压力。哪块平均压强大，是多少倍？

<details>
<summary>参考答案与关联</summary>

由对顶角和平行线可得 △APD∽△CPB，边长比 1∶2，面积比 1∶4。压力相同，压强与面积成反比，△APD 的压强是另一块的 4 倍。

压强比较需要的是受力面积之比，对角线分出的相似三角形提供边长比，须先平方。

`physics.pressure-contact` → `math.pair-the-crossing-diagonal-triangles-in-a-trapezoid-and-propagate-the-base-ratio`

</details>

## 81. 物理 → 数学 · 先验证同圆同外点及两处直角，再根据公共斜边与等半径证明全等

圆外点 P 引出的两条直线分别在 A、B 与同一圆相切。动画中声音从 P 分别到 A、B 的标记后原路返回，声速均为每秒 340 米。A 的往返记录为 0.20 秒，B 的标签写单程 68 米。用三角形全等判断标签是否相符。

<details>
<summary>参考答案与关联</summary>

OA⊥PA，OB⊥PB，两个直角三角形共用斜边 OP，半径 OA＝OB，故 PA＝PB。PA＝340×0.20÷2＝34 米，B 的单程也应为 34 米。

同圆同外点的切线长相等可作为两条单程距离的校验条件，帮助发现回声记录中漏除以二的问题。

`physics.sk8u-echo-time` → `math.prove-equality-of-two-tangent-segments-from-the-same-external-point`

</details>

## 82. 数学 → 物理 · 借助圆心垂距和唯一交点推出切点就是垂足

圆形动画轨迹的圆心为 O，直线 l 只有一个公共点 T，T 在 O 的正东。设 H 是 O 到 l 的垂足。先说明 H 为什么就是 T，再判断点沿圆周逆时针经过 T 时，瞬时速度朝向哪里。

<details>
<summary>参考答案与关联</summary>

若 H 与 T 不同，则 OH＜OT，直线到圆心的距离小于半径，必有两个交点，与题意矛盾。故 H＝T，切线垂直于东西方向的 OT。逆时针经过东端时速度向北。

证明切线与半径垂直可确定速度所在直线，轨迹经过的先后顺序再从两个可能方向中选出一个。

`math.prove-the-radius-to-the-tangent-point-perpendicular-by-uniqueness-of-contact` → `physics.read-instantaneous-velocity-from-a-spatial-trajectory-tangent`

</details>

## 83. 数学 → 物理 · 由图点向坐标轴投影求面积并保留 k 的符号

图卡一中，P 在 y＝k/x 的第四象限，向两轴作垂线形成的矩形被对角线分成两个面积均为 6 的三角形。另一张恒速图用相同坐标值，横轴为时间（秒），纵轴为速度（米每秒），从零时刻到 P 所在时刻速度保持为 P 的纵坐标。求 k、这段位移和路程。

<details>
<summary>参考答案与关联</summary>

矩形面积为 12，故 k 的绝对值为 12。第四象限给出 k＝−12。恒速图位于时间轴下方，有向面积为负，位移为 −12 米，路程为 12 米。

反比例函数投影矩形的面积只给出乘积大小，结合象限保留符号后才能把速度图有向面积解释为位移。

`math.read-the-absolute-reciprocal-constant-as-a-rectangle-or-half-rectangle-area` → `physics.velocity-graph-signed-area`

</details>

## 84. 数学 → 物理 · 从三个不同的输入输出关系确定二次式或发现退化

模拟下落轨迹以米和秒计，三组 (t,s) 为 (0,0)、(1,5)、(2,20)。按 s＝at²＋bt＋c 还原公式，并用非零时刻的比值核对从静止自由下落的 s 与 t² 成正比关系。

<details>
<summary>参考答案与关联</summary>

代入得 c＝0、a＋b＝5、4a＋2b＝20，故 a＝5、b＝0，s＝5t²。两个非零时刻的 s/t² 都是 5，符合模型。t＝0 时不可拿零作除数。

三组记录能确定二次式各项，随后用非零时刻的比值检查是否真的只含时间平方项。

`math.recover-a-quadratic-rule-from-three-distinct-inputs` → `physics.yue-required-one-fall-fit`

</details>

## 85. 数学 → 物理 · 用半边、边心距和外接半径的勾股关系求未知量

正方形转盘边长 6 厘米，中心到边的距离为 3 厘米。它绕中心每分钟转 30 圈。用半边和边心距求外接圆半径，再求顶点线速度大小，以厘米每秒计。

<details>
<summary>参考答案与关联</summary>

外接半径为 √(3²＋3²)＝3√2 厘米。每秒半圈，角速度为每秒 π 弧度，顶点速率为每秒 3√2π 厘米。

用中心到边的垂线和半边确定顶点的运动半径，才能在角速度相同的转盘上算出顶点线速度。

`math.solve-regular-polygon-side-length-or-apothem-from-a-half-center-triangle` → `physics.convert-cycle-count-period-angular-speed-and-tangential-speed-consistently`

</details>

## 86. 英语 → 数学 · 核对优惠券模型的适用条件并给出反例

券面写 Saturday only. ¥20 off orders of at least ¥100 in sportswear. 甲说只要购物总额x≥100元，就能用x－20计算实付。请给一个总额达标但不能用券的例子，并补全条件。

<details>
<summary>参考答案与关联</summary>

周六买80元运动服和30元书，总额110元，运动服只有80元，不能减。须在周六且运动服金额至少100元，在没有其他折扣和附加费时才能从总额减20元。

英文券面的时间和品类决定公式的适用范围。构造总额达标而指定品类不足的订单，可以检验简化模型。

`english.read-shopping-offers-with-eligibility-and-final-payment` → `math.audit-the-range-of-a-coupon-model-when-rules-change`

</details>

## 87. 地理 → 数学 · 比较等式与不等式两边同乘一个数时的差别

课堂山地模型取每升高100米气温降低0.6℃。相对山脚的高度为h米，温差取山上减山脚。两点高度满足h甲＝300、h乙＞300。同时乘－0.006时等式和不等式各怎样变化？

<details>
<summary>参考答案与关联</summary>

甲的温差等于－1.8℃。乙的温差小于－1.8℃，比甲更冷。等式两边乘同一负数仍相等，不等式须反向。

把高度增加写成负的温差变化，能解释为何较高地点对应较小的温差数值，同时区分等号与不等号。

`geography.pep-seven-upper-altitude-estimate` → `math.bnu-equality-order-contrast`

</details>

## 88. 化学 → 数学 · 把方程的零点与不等式的分界位置联系起来

纸面溶解度表显示某温度下每100克水最多溶解30克物质。设有x克水和24克该物质，x＞0。哪条方程的零点划分有无剩余固体的范围？若水为60克，饱和液质量多少？

<details>
<summary>参考答案与关联</summary>

令f(x)＝0.3x－24，零点为80。0＜x＜80时有剩余，x≥80时全溶，等号恰好饱和。60克水溶18克，剩6克固体，饱和液重78克。

从每100克水的溶解上限建立容量差，零点就是恰好全溶的边界，判断剩余时要处理好等号。

`chemistry.use-solid-solubility-per-100-grams-of-solvent-to-find-an-upper-mass` → `math.bnu-equation-boundary-map`

</details>

## 89. 艺术 → 数学 · 固定画面面积时按四边留白优化纸张尺寸

给校友的图文信正文区固定200平方厘米，宽x厘米。左右各留1厘米，上下各留2厘米。有人想把装饰图压在字上节省纸。若保留留白，哪种纸张尺寸最省面积？装饰放在哪里更适合阅读？

<details>
<summary>参考答案与关联</summary>

总面积为(x＋2)(200/x＋4)＝208＋4x＋400/x，x＝10时最小。正文10×20厘米，纸张12×24厘米。装饰可放在页边留白处，避免花纹遮住文字。

从收信人的阅读需要确定图文边界，再将不同方向的留白分别计入纸张尺寸，才能在保证易读的前提下优化用纸。

`arts.compose-an-illustrated-letter-around-readable-words` → `math.bnu-poster-margin-optimum`

</details>

## 90. 艺术 → 数学 · 用模开方与方向等分定位复数的全部立方根

纹样草图把花心放在复平面原点，三个同形花瓣的中心取z³＝8i的全部解。求各中心到花心的距离和方向角，再说明为何有旋转重复感。只画主值能体现吗？

<details>
<summary>参考答案与关联</summary>

模长为2，方向角为(90°＋360°k)/3，即30°、150°、270°。三个中心等距且相邻相差120°，若花瓣也同步转动，转120°可重合。只画一个中心缺少三向重复。

用可见的等距和角度间隔说明纹样的重复规律，能提示求复数根时保留所有等分方向。

`arts.compare-formal-choices-and-give-evidence-for-an-art-critique` → `math.bnu-r2-cx-root-circle`

</details>

## 91. 物理 → 数学 · 先从扇形周长中扣除两条半径再求弧度和面积

一块平底扇形模型的半径为0.2米，周长为0.7米，整个扇形底面均匀承受60牛的垂直压力。求圆心角的弧度数、实际接触面积和压强。

<details>
<summary>参考答案与关联</summary>

弧长0.7－2×0.2＝0.3米，角为0.3/0.2＝1.5弧度。面积0.2×0.3÷2＝0.03平方米，压强60÷0.03＝2000帕。

压强的分母要用真实接触面，扇形周长包含两条直边，须先还原弧长再算面积。

`physics.calculate-pressure-using-normal-force-and-actual-contact-area` → `math.bnu-r2-perimeter`

</details>

## 92. 地理 → 数学 · 将整半周与相反角分开处理

俯视地球自转示意图，24小时转一周，逆时针为正。某标记半径起初方向角为－30°。经过36小时后，单位圆坐标是多少？请分开处理整半周与初始负角。

<details>
<summary>参考答案与关联</summary>

36小时转过540°，即3个半周。－30°的坐标为(√3/2,－1/2)，奇数个半周使两分量都反号，得(－√3/2,1/2)。

把自转时长转成半周数，再独立处理初始角方向，能避免把负角与反向自转混为一谈。

`geography.gded7-upper-daily` → `math.bnu-r2-tangent-parity`

</details>

## 93. 地理 → 数学 · 从补角候选中过滤不成立的三角形

比例尺1∶50000的地图上，三角形中角A＝45°，对边a实长1千米，角B的对边b图长√2厘米。用正弦定理列出并筛选B角候选。

<details>
<summary>参考答案与关联</summary>

a换成图长2厘米，sinB＝√2×sin45°/2＝1/2。候选30°和150°中，150°与45°之和超过180°，故只取30°。

先按比例尺把实地长度和纸上长度统一，再按三角形内角和排除补角解，避免把反正弦主值当成唯一依据。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.bnu-r2-vec-ambiguous`

</details>

## 94. 物理 → 数学 · 用共同中点补出平行四边形的缺失顶点

镜线为横轴，物点A(1,2)、B(5,2)，B的像为C(5,－2)。若A、B、C、D依次组成平行四边形，用共同中点求D，再核对它是不是A的镜像。

<details>
<summary>参考答案与关联</summary>

AC中点为(3,0)，故D＝2(3,0)－(5,2)＝(1,－2)。A与D到镜线等距，连线垂直镜线，D正是A的虚像位置。

平行四边形的对角线互相平分给出缺失点，用平面镜的等距和垂直条件可独立核对它是否为像点。

`physics.mirror-virtual-image` → `math.bnu-r2-vec-common-mid`

</details>

## 95. 物理 → 数学 · 由边和对角求外接圆直径与半径

纸面声学示意图上，A向B发声，B处的回声沿原路返回A，往返用0.1秒。声速340米每秒。C与A、B不共线，∠ACB＝30°。三点的外接圆直径和半径是多少？

<details>
<summary>参考答案与关联</summary>

单程AB＝340×0.1÷2＝17米。按正弦定理，外接圆直径为17/sin30°＝34米，半径17米。

声波往返记录给出的是双程路程，必须先还原对角所对应的单程边长，才能反求外接圆。

`physics.sound-reflection-delay` → `math.bnu-r2-vec-diameter`

</details>

## 96. 地理 → 数学 · 从三边反算指定角并检查最大角

比例尺1∶20000的地图上，AB长3厘米，AC长4厘米。另知BC实地直线长1千米。求A角并判断它是否为最大角。

<details>
<summary>参考答案与关联</summary>

图上1厘米对应200米，BC图长5厘米。cosA＝(3²＋4²－5²)/(2×3×4)＝0，故A为90°。BC最长，所对A角最大。

地图长度和实地长度先要放到同一尺度，才能用三边关系反算角并用最长边复核。

`geography.map-scale` → `math.bnu-r2-vec-inverse`

</details>

## 97. 地理 → 数学 · 先补齐内角再按指定角配对边长

河网图上A、B是两处码头，C为岸边观测点。∠A＝45°，∠B＝105°，BC实地直线长2千米。求AB直线距离。能否直接把它填成弯曲航道的里程？

<details>
<summary>参考答案与关联</summary>

∠C＝30°，BC对45°，AB对30°。AB＝2sin30°/sin45°＝√2千米。航道里程还要沿实际河道量取并按比例尺换算。

正弦定理求的是两码头之间的直线段。地图判读还要分清连线与沿河路线，明确计算结果可填在哪一栏。

`geography.distinguish-straight-map-distance-and-a-canal-route` → `math.bnu-r2-vec-third`

</details>

## 98. 物理 → 数学 · 用两个输入的乘积判断倒数和式的增减

纸面并联模型两支路电阻的数值分别为x和16/x，单位欧，x＞0，公共电压4伏。比较x由2增到6、由3增到8时总电流的变化。用两个输入的乘积解释。

<details>
<summary>参考答案与关联</summary>

总电流I＝4/x＋x/4安。若b＞a＞0，I(b)－I(a)＝(b－a)(ab－16)/(4ab)。2×6＜16，电流减小。3×8＞16，电流增大。

先用同电压下的欧姆定律分别求支路电流，合计后形成倒数和式，可用两个输入的乘积比较变化。

`physics.ohm-test-fixed-resistor` → `math.bnu-reciprocal-turn`

</details>

## 99. 地理 → 数学 · 计入共用隔栏后求沿墙围栏的最大面积

模型雨水收集场沿足够长的直墙围两个并排矩形，墙侧不用围，中间共用一条垂直墙的隔栏。栏总长48米。一次降水量为25毫米，忽略损失和栏宽。怎样安排总面积最大？能接多少水？

<details>
<summary>参考答案与关联</summary>

若进深为x米，总面宽48－3x米。面积为－3(x－8)²＋192，进深8米、总宽24米时最大。25毫米相当于0.025米水层，可接192×0.025＝4.8立方米。

把降水量理解为单位面积上的累计水深，才能把接水量最大转为面积最大，共用隔栏只占一份进深。

`geography.read-precipitation-as-accumulated-water-depth-for-a-stated-time-period` → `math.bnu-wall-partitions`

</details>

## 100. 数学 → 物理 · 用夹住无理指数的有理数区间夹住幂值

某统计衰变模型在t个半衰期后预计未衰变比例为(1/2)ᵗ。已知1.41<√2<1.42，用两个有理指数夹住t=√2时的预计比例。能否据此预报单个核的衰变时间？

<details>
<summary>参考答案与关联</summary>

底数小于1，故(1/2)^1.42小于目标，目标又小于(1/2)^1.41。这只是大量核的预计比例，不能预报单个核的时刻。

减半规律决定指数底数小于1，夹逼指数时必须反转不等号，并分清统计比例与单个事件。

`math.bound-a-real-exponent-power-by-comparing-two-rational-exponent-approximations` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 101. 数学 → 物理 · 用权重正负决定联合读数界限来自哪个端点

同一电势零点下，A点电势在4至6伏，B点在−2至1伏，端点均可独立取到。按U_AB=φ_A−φ_B求最小值和最大值，若交换端点顺序呢？

<details>
<summary>参考答案与关联</summary>

最小为4−1=3伏，最大为6−(−2)=8伏，都可取。交换后范围为−8至−3伏。

有向电势差确定两项系数的符号，负系数一项在求上界时要选自身下端点。

`math.bound-a-signed-weighted-sum-from-independent-measurement-ranges` → `physics.switch-potential-difference-order-and-check-shared-reference-in-data`

</details>

## 102. 数学 → 物理 · 逐个穿过一次因子的零点并按重数核对变号

模拟合力按秒、牛顿取数值，F(t)=(t−1)(t−2)²，0≤t≤3。图中0至1秒、1至3秒与时间轴所围几何面积分别为17/12和2/3牛顿秒。在哪个零点改变方向？求动量变化。

<details>
<summary>参考答案与关联</summary>

1秒的一次因子使力从负转正，2秒的二重零点只接触横轴，前后均为正。冲量为−17/12+2/3=−3/4牛顿秒，动量沿负方向改变0.75千克米每秒。

按零点重数辨别曲线所在半平面，才能给各段几何面积配正负号并算出净冲量。

`math.carry-a-sign-chart-through-three-linear-factors-and-repeated-roots` → `physics.compute-signed-impulse-from-piecewise-force-versus-time-and-check-cancellation`

</details>

## 103. 物理 → 数学 · 用正倒数项的变化在给定速度范围内找最小值

某纸面运输模型中，匀速行进12千米，速度v在4至10千米每小时之间。耗电功率为(36＋v²)瓦，v取上述单位的数值。求全程耗电最少的速度和电能。

<details>
<summary>参考答案与关联</summary>

时间为12/v小时，电能为12(v＋36/v)瓦时。正数和至少为12，等号在v＝6时成立，落在可行范围。最少耗电144瓦时，即0.144千瓦时。

路程固定时功率与用时同时改变。用功率乘时间得到含正倒数的能耗函数，才能在规定速度范围内找最小值。

`physics.electric-energy-power-time` → `math.compare-a-constant-plus-reciprocal-on-a-bounded-speed-interval`

</details>

## 104. 数学 → 生物 · 在真数相同时比较不同底数的对数值

两个虚构鸟群初始数量相同，短期内预计每期分别乘1.5和2。假设连续指数模型适用，达到初始数量的3倍各需多少期？用换底比较。若实际记录趋于稳定，还能一直套用吗？

<details>
<summary>参考答案与关联</summary>

分别为lg3/lg1.5和lg3/lg2。分子相同且为正，前者分母较小，所需时间更长。若记录显示趋稳，要重新检验固定倍数假设。

选择短期固定倍数模型后，才能用相同真数比较达到同一增长比例所需的时间。

`math.compare-logarithm-bases-at-a-fixed-argument-on-the-correct-side-of-one` → `biology.population-formula-versus-curve`

</details>

## 105. 道德与法治 → 数学 · 用各档最低可用金额比较满减优惠率的最大值

班级周五前要收到材料。甲店周四到，商品满60元减9元、满100元改减18元，另收运费6元。乙店周六到，商品满80元减20元，包邮。各档按商品金额算的最大优惠率是多少？需要恰好100元商品时该怎样比较？

<details>
<summary>参考答案与关联</summary>

每档减额固定，最低达标金额对应最大优惠率。甲两档分别为15%、18%，乙为25%。买100元商品甲共付88元，乙付80元但迟到，只有甲符合时限。

读购物比较表要同时看时限和运费，才不会把各档最高优惠率直接当成实际可用的最低总价。

`civics.compare-online-orders-with-deadline` → `math.compare-the-lowest-eligible-order-in-each-fixed-reduction-band`

</details>

## 106. 数学 → 物理 · 用配方后的平方等式求判别式为负的一对复根

一份无外部驱动的振动模拟给出特征方程z²+2z+5=0，约定根的实部a决定振幅包络A₀e^(at)，虚部绝对值是角频率数值，时间以秒计。用配方求根，判断包络变化和振动类型。

<details>
<summary>参考答案与关联</summary>

配方得(z+1)²=−4，根为−1±2i。实部为−1，包络为A₀e^(−t)，角频率为2弧度每秒。无外部驱动且振幅递减，属于自由衰减。

把负判别式对应的根分成实部和虚部，就能按模型分别读取振幅衰减与振动频率，并结合驱动记录判型。

`math.complex-find-nonreal-quadratic-roots-by-completing-a-discriminant-square` → `physics.free-damped-and-driven-oscillation-energy-audit`

</details>

## 107. 地理 → 数学 · 用半周长和三边之差计算三角形面积

比例尺1∶10000的地图上，一块平坦三角形草地的三边长5、5、6厘米。先判断能否围成三角形，再用海伦公式求实际面积，单位为公顷。

<details>
<summary>参考答案与关联</summary>

两短边之和10大于6。图上半周长为8厘米，面积为√(8×3×3×2)＝12平方厘米。图上1厘米对应100米，1平方厘米对应1公顷，实际为12公顷。

读地图时长度和面积的换算倍率不同。三条图上边长先确定三角形面积，再按比例尺的平方换算。

`geography.map-scale` → `math.compute-area-from-three-sides-with-the-semiperimeter`

</details>

## 108. 地理 → 数学 · 按指定锐角区分余切的分子与分母

剖面图上两地海拔为320米、470米，使用同一高程基准，水平间距600米。设连线与水平面的锐角为α。求cotα。若改取连线与竖直方向的锐角，余切怎样变化？

<details>
<summary>参考答案与关联</summary>

相对高度为470－320＝150米。α的邻边是600米，故cotα＝4。换成另一锐角后邻边和对边互换，余切为1/4。

先由海拔差还原直角三角形的竖直边，再根据指定角决定余切的分子，避免误把海拔当高差。

`geography.relative-elevation-from-common-sea-level-datum` → `math.compute-cotangent-from-the-two-legs-relative-to-a-specified-angle`

</details>

## 109. 数学 → 物理 · 借助斜线的非零正投影，在面内作垂线

匀强电场方向斜交水平面，正投影沿正东方向且非零。要从面内一点A向面内另一点B画一段非零位移，使U_AB=E乘以沿场方向的有向投影等于零。可沿什么方向画？若电场垂直水平面呢？

<details>
<summary>参考答案与关联</summary>

沿南北方向画。面内位移与场方向的水平投影垂直，也与竖直分量垂直，所以沿场投影为零。若场垂直水平面，面内任意方向都可以。

利用斜线的非零投影在面内确定垂直方向，可直接找到有向电势差为零的位移，并解释退化情形。

`math.construct-an-in-plane-perpendicular-to-a-slanted-line-using-its-projection` → `physics.use-a-signed-displacement-projection-to-calculate-potential-drop-in-a-uniform-field`

</details>

## 110. 物理 → 数学 · 交换分量并改一个符号构造垂直单位向量

纸面镜线的方向向量是(3,4)，从反射点指向光源的单位向量为(0,1)。构造指向光源所在一侧的单位法向量，并求入射角的余弦。

<details>
<summary>参考答案与关联</summary>

交换分量并改一个符号，取(－4,3)/5。与镜线点积为零，长度为1，纵分量为正。它与指向光源的单位向量点积为3/5，即入射角余弦。

反射定律中的角从法线量起。由镜线方向生成单位法向量，还要选对朝向，才能读出正确的锐角。

`physics.light-reflection-angle` → `math.construct-both-perpendicular-unit-directions-in-the-plane`

</details>

## 111. 物理 → 数学 · 在直角三角形中把转角参数换成半径参数

纸面杠杆图中支点O到受力点P长50厘米，力竖直向下、大小20牛。杆OP与竖直方向夹锐角θ，P到过O的竖直线的水平距离记作r。把力矩大小从θ的函数改写为r的函数。若竖直高差为40厘米，力矩是多少？

<details>
<summary>参考答案与关联</summary>

力臂是到力的作用线的垂距，r＝50sinθ厘米。力矩为10sinθ牛米，即0.2r牛米，r取厘米数。勾股计算得r＝30厘米，力矩6牛米。

用支点到作用线的垂距确定有效旋转半径，才能把角度参数换成长度参数，并避免拿整段杆长当作力臂。

`physics.lever-perpendicular-arm` → `math.convert-a-right-triangle-angle-model-to-a-radius-model`

</details>

## 112. 数学 → 化学 · 把底数和真数各自相对1的位置合起来判对数正负

同温模拟卡规定同一反应式下，Q<K时净变化向正向，Q>K时向逆向。已知Q=2，K=8，记录员取y=log_(0.5)(Q/K)。求y的符号及方向。若换成底数2，净变化会改变吗？

<details>
<summary>参考答案与关联</summary>

Q/K=1/4，底数0.5小于1，y=2为正。底数2时读数为−2，两次都有Q<K，净变化均向正向。

以同温同反应的商与常数之比为真数，先辨底数方向，才能从带符号的对数读数还原变化方向。

`math.decide-the-sign-of-a-logarithm-from-the-base-and-argument-relative-to-one` → `chemistry.predict-net-reaction-direction-by-comparing-an-instantaneous-quotient-with-the-matching-k`

</details>

## 113. 物理 → 数学 · 用等腰三角形的底角求顶角三角比

反射图中两点A、B分别在入射和反射光线上，离反射点O一样远。三角形OAB的底角均为30°。求顶角的正弦和余弦，再判断入射角。

<details>
<summary>参考答案与关联</summary>

顶角为180°－2×30°＝120°，正弦为√3/2，余弦为－1/2。法线平分两条从O指向光源和接收点的射线所夹的角，入射角为60°。

等距离标记让光路构成等腰三角形，先用底角恢复顶角，再按法线而非镜面量入射角。

`physics.light-reflection-angle` → `math.deduce-an-apex-ratio-from-one-base-angle-in-an-isosceles-triangle`

</details>

## 114. 数学 → 物理 · 从已知的剩余比例反推减半周期

某理想衰变曲线在18小时后预计剩余初始量的12.5%。求半衰期，并判断“这批核中每个原子核都能存在恰好一个半衰期”是否成立。

<details>
<summary>参考答案与关联</summary>

12.5%=1/8=(1/2)³，18小时包含三个半衰期，每个6小时。这个时间描述总体剩余比例，不规定单个核的寿命。

把剩余比例还原为减半次数，可反推统计模型的时间尺度并辨别个体寿命误读。

`math.derive-the-halving-period-from-an-exponential-remainder-ratio` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 115. 数学 → 物理 · 按底数方向把带开闭端点的输入区间映到指数值域

电容记录注明电流从正极板流向外部，端电压为U=8×2^(−t)伏。只看1<t≤3秒的记录，这是充电还是放电？电压范围包含1伏和4伏中的哪一个？

<details>
<summary>参考答案与关联</summary>

电流流出且端电压下降，属于放电。递减函数把3秒映为1伏，1秒映为4伏，故1≤U<4伏。

用电流方向和电压趋势识别放电，再按递减性把时间区间两端的开闭对应到电压端点。

`math.derive-the-range-of-an-exponential-rule-on-an-open-or-closed-input-interval` → `physics.interpret-transient-capacitor-charging-and-discharging-readings`

</details>

## 116. 语文 → 数学 · 分清通用根式公式、个别方程的精确根和数值近似

读书会上有人说“既然一般五次方程没有通用根式公式，每一道五次方程都只能给近似根”。用x⁵=2写一条含反例的回应，说明1.149和五次根式的区别。

<details>
<summary>参考答案与关联</summary>

没有对所有五次方程都适用的根式公式，不等于每个特例都不能用根式。x⁵=2的实根为2的五次方根，代回恰得2；1.149只是保留三位小数的近似值。

识别把“没有通用办法”偷换成“每例都不行”的断言，能用具体精确根作反例，并分清精确式与数值近似。

`chinese.confidence-counter` → `math.distinguish-a-general-radical-formula-from-an-individual-equation-solution`

</details>

## 117. 数学 → 物理 · 区分函数的零点、横轴交点和零点处的函数值

简谐振子的位移x(t)=4cos(πt)厘米，t以秒计。写出首次经过平衡位置时函数的零点、图上的交点和该时刻的函数值。此刻回复力为零，动能也为零吗？

<details>
<summary>参考答案与关联</summary>

首个非负零点为0.5秒，交点是(0.5,0)，函数值为0厘米。经过平衡位置时回复力为零，速率最大，动能也最大。

把零点当作时刻而把零函数值当作位移，才能正确对应振动状态，避免把位移为零误读为静止。

`math.distinguish-a-zero-input-value-from-its-graph-intersection-and-ordinate` → `physics.predict-velocity-restoring-force-and-energy-at-key-points-of-an-ideal-oscillator`

</details>

## 118. 道德与法治 → 数学 · 把优惠金额、优惠率和实付金额分成三个问题

实物是两本各40元的画册和一盒20元的卡片。小票却记三本画册、一盒卡片。整单满100元减15元，不重复。核对数量后，正确的优惠金额、优惠率和实付各是多少？错票多算了多少实付？

<details>
<summary>参考答案与关联</summary>

正确原价100元，减15元，优惠率15%，实付85元。错票原价140元，实付125元，多算40元。

对照实物与小票先纠正数量，才能确定优惠率的分母，并把少付的金额和最后支付的金额分开。

`civics.record-purchase-details-at-counter` → `math.distinguish-coupon-savings-from-relative-discount-and-outlay`

</details>

## 119. 数学 → 生物 · 按每个成员的取舍列全有限集合的子集

模拟林地首次鸟类名录为甲、乙，复查只考虑甲、乙、丙三种，三者可分别出现或缺席。按固定顺序列全复查名录。哪些名录数量未变但发生替换？

<details>
<summary>参考答案与关联</summary>

依次为空集、甲、乙、丙、甲乙、甲丙、乙丙、甲乙丙。甲丙与乙丙均保留一种、少见一种、新见一种，总数仍为二。

列全候选物种的子集后逐项对照旧名录，能识别丰富度不变却有组成更替的情形。

`math.enumerate-subsets-by-independent-include-or-exclude-decisions` → `biology.track-retained-lost-and-new-taxa-through-community-change`

</details>

## 120. 英语 → 数学 · 先筛出可用优惠再按互斥规则确定减免额

英文结账页列出 A: ¥15 off books over ¥80. B: 10% off all items. C: ¥25 off orders of ¥150 or more. Choose one offer only. 买90元书和50元文具，应选哪张券？若书款改成80元呢？

<details>
<summary>参考答案与关联</summary>

原单140元，A减15元，B减14元，C未达标。选A实付125元。改后书款正好80元，不满足over，只有B可用，实付117元。

读清over与or more的边界差异，先按商品和金额筛券，再在互斥方案中比较减免额。

`english.read-shopping-offers-with-eligibility-and-final-payment` → `math.filter-ineligible-discounts-before-selecting-one-reduction`

</details>

## 121. 物理 → 数学 · 倒数和的取等点不可选时，用作差找真正可达的最小值

纸面模型中两支路都接在A、B之间，AB电压为1伏。电阻数值分别为x和10−x欧，2≤x≤4。按I=U/R求总电流的最小值，说明为什么不能取两电阻相等的情形。

<details>
<summary>参考答案与关联</summary>

两支路电压相同，总电流为10/[x(10−x)]安。分母与24之差为(x−4)(6−x)≤0，故最小电流为5/12安，在x=4时取得。等阻需x=5，超出范围。

认出并联支路共用电压才能写出倒数和，取等点受限时用作差找到可用范围内的最小值。

`physics.circuit-parallel-voltage` → `math.find-a-constrained-reciprocal-sum-optimum-when-the-equality-point-is-outside`

</details>

## 122. 物理 → 数学 · 用反解输入的方法推导值域并排除不可能的值

6伏恒压的串联模型有2欧固定电阻和x欧可变电阻，0<x≤4。反解I=6/(2+x)的输入，判断哪些电流可达到，3安可不可以？

<details>
<summary>参考答案与关联</summary>

I为正，反解x=6/I−2，由0<x≤4得1≤I<3安。3安要求x=0，不许可。

串联总电阻决定电流，将电流反解回电阻才能检验每个端点是否对应允许的状态。

`physics.suke9-upper-slider-current` → `math.find-an-output-range-by-solving-for-a-real-input-in-the-stated-domain`

</details>

## 123. 物理 → 数学 · 从底数变化求两条对数曲线的纵向缩放比例

音高图按频率比r标刻度，甲用log₂r，乙用log₄r。怎样把甲的纵坐标换成乙的？若基准频率为150赫兹，甲标3的声音在乙标多少，实际音调有变化吗？

<details>
<summary>参考答案与关联</summary>

换底得log₄r=(log₂r)/2，乙标1.5。r=8，对应1200赫兹。改换刻度不改变振动频率，音调不变。

区分物理频率和音高图刻度，能用换底系数解释纵向压缩而不误认为声音降低。

`physics.sound-pitch` → `math.find-the-constant-vertical-scale-between-two-logarithmic-graphs`

</details>

## 124. 物理 → 数学 · 比较实部判断两点间的位移是否平行于虚轴

俯视图用复数表示点，实轴是镜线，单位厘米。物点从2＋3i移到2＋5i。像点的位移平行于虚轴吗？物像间距增大多少？

<details>
<summary>参考答案与关联</summary>

像点从2－3i移到2－5i，实部相同且位移为－2i，非零并平行于虚轴。物像间距从6厘米到10厘米，增大4厘米。

平面镜对称保留沿镜面的坐标，改变法向坐标的符号。用复数的实部和虚部能同时检查移动方向与物像间距。

`physics.mirror-virtual-image` → `math.identify-a-vertical-complex-displacement-by-matching-real-parts`

</details>

## 125. 数学 → 生物 · 由相邻端点的指数函数值之差反求底数

虚构鸟群短期模型为N(t)=50aᵗ，a>1。第1到第2期的最大、最小预计数量相差100只。求a并检查第0到第1期也增加100只吗？

<details>
<summary>参考答案与关联</summary>

递增使差为50a²−50a=100，即(a−2)(a+1)=0，取a=2。第0至第1期从50到100，只增加50只，固定的是相邻倍数。

利用增长方向确定区间两端的大小，再由差求增长因子，可以检验固定倍数和固定增加量是否混淆。

`math.infer-an-exponential-base-from-the-output-spread-at-two-adjacent-inputs` → `biology.j-curve-increments`

</details>

## 126. 英语 → 数学 · 解释优惠率图像在新门槛处的跳变

广告写 Books only. Save ¥10 at ¥80 or ¥25 at ¥120. Offers cannot be combined. 书款从119元增加到120元，另有文具10元。按书款计算的优惠率为何跳变？新订单共付多少？

<details>
<summary>参考答案与关联</summary>

文具不计入门槛。书款119元减10元，优惠率约8.40%。书款120元可改用减25元，优惠率约20.83%。两档不能叠加，新订单共付105元。

读懂英文中的商品范围与不可叠加限制，才能在分段图上把新门槛画为切换减免额的跳点。

`english.read-shopping-offers-with-eligibility-and-final-payment` → `math.interpret-a-jump-in-the-coupon-rate-at-the-next-threshold`

</details>

## 127. 物理 → 数学 · 用限制定义域使函数可逆

同一弹性件在可恢复区间−2≤x≤2厘米内，压缩记负，伸长记正，储能E=3x²毫焦。能否由12毫焦唯一还原x？只保留伸长及原长状态后写出反函数。

<details>
<summary>参考答案与关联</summary>

12毫焦对应±2厘米，不能确定形变方向。限定0≤x≤2后，x=√(E/3)，输入为0到12毫焦，含两端。

区分压缩和伸长能解释同一储能为何有两个原像，限定形变方向才能反查位置。

`physics.reason-about-elastic-potential-energy-only-from-recoverable-deformation` → `math.inverse-function-domain`

</details>

## 128. 物理 → 数学 · 用二倍角确定半圆内接矩形的最大面积

纸面承压模型只允许使用半径10厘米的半圆内接矩形作接触面，底边在直径上，上顶点在弧上。压力恒为100牛，垂直且均匀分布。设圆心到右上顶点的线段与水平线夹角为θ，求最小平均压强。

<details>
<summary>参考答案与关联</summary>

宽20cosθ，高10sinθ，面积为100sin2θ平方厘米。0°＜θ＜90°时最大值100平方厘米在45°取得。接触面积为0.01平方米，最小压强为10000帕。

固定压力时最低压强由最大实际接触面积决定，必须优化矩形而非直接代入半圆的名义面积。

`physics.calculate-pressure-using-normal-force-and-actual-contact-area` → `math.maximize-an-inscribed-semicircle-rectangle-via-double-angle`

</details>

## 129. 地理 → 数学 · 把不同宽度的边道面积化成带权边长之和

矩形教学楼占地长30米、宽20米。外侧沿两条长边分别留2米和3米边道，沿两条短边各留1米，四角均补齐成矩形。新增边道面积多少？若楼有四个相同楼层，能否把该面积加到楼面面积？

<details>
<summary>参考答案与关联</summary>

外围长32米、宽25米。边道面积为32×25−30×20=200平方米，其中包含四角共10平方米。四层楼面共2400平方米，室外边道只计地面用地，不能加进楼面。

分清地面用地与各层楼面后，再按不同方向边道宽度扩大外框，能避免遗漏角块或重复叠加楼层。

`geography.distinguish-built-footprint-and-floor-area-under-one-land-total` → `math.minimize-an-uneven-border-by-expanding-the-outer-rectangle`

</details>

## 130. 物理 → 数学 · 对趋近固定基线的指数模型，用超出基线的差做倍率运算

模拟冷却曲线的环境温度为20℃，物体初温60℃，5分钟后40℃，每5分钟超出环境的温差按同一倍率变化。质量0.5千克，比热容800焦每千克摄氏度，物态不变。求第10分钟温度与前10分钟放热量。

<details>
<summary>参考答案与关联</summary>

超出环境的温差由40降为20，再变成10℃，故温度为30℃。总降温30℃，放热量为800×0.5×30=12000焦。模型只会逼近20℃。

先扣除环境温度求衰减倍率，再加回基线求实际温度，才能用真实降温量算放热。

`physics.calculate-sensible-heat-with-the-actual-temperature-change` → `math.model-exponential-decay-toward-a-nonzero-baseline-by-tracking-the-gap`

</details>

## 131. 物理 → 数学 · 按输入位于0与1之间或大于1比较幂函数的高低

同种均匀材料制成的正方体，密度2克每立方厘米。棱长相对1厘米样块变为x倍，x>0。表面积倍率与质量倍率在0<x<1和x>1时谁大？x=2时质量是多少千克？

<details>
<summary>参考答案与关联</summary>

面积倍率x²，质量倍率随体积为x³。x小于1时x²较大，大于1时x³较大。棱长0.02米，密度2000千克每立方米，质量0.016千克。

同密度把质量比较化成体积比较，结合立方单位换算可以检验面积与质量倍率的反转。

`physics.convert-density-units-by-scaling-both-mass-and-cubed-length` → `math.order-the-five-standard-power-values-on-either-side-of-input-one`

</details>

## 132. 化学 → 数学 · 从中点的符号确定下一轮区间

纸面溶解度曲线连续且严格上升，20、30、40℃时每100克水的溶解上限分别为24、32、42克。50克水中原有15克物质全部溶解，水量不变。从40℃降温，怎样用中点把刚好饱和的温度区间缩小一半？到20℃析出多少？

<details>
<summary>参考答案与关联</summary>

目标为每100克水30克。取溶解度减30，20℃为－6，40℃为12，中点30℃为2，故根在20至30℃之间。20℃只能溶12克，析出3克。

先按不变的水量把实际配比化到曲线单位，才能用中点的符号定位饱和边界，再核对降温后的溶解上限。

`chemistry.read-a-solubility-curve-and-predict-how-much-solid-crystallizes-on-cooling` → `math.pepa-r1-exp-bisect`

</details>

## 133. 物理 → 数学 · 在倒数底数下夹出无理指数幂

声波图的振幅按模型A＝8×(1/2)^t变化，时间t以秒计，每个周期一直是0.005秒。已知1.41＜√2＜1.42，夹出√2秒时的振幅范围。能由此说音调降低吗？

<details>
<summary>参考答案与关联</summary>

底数在0与1之间，故8×(1/2)^1.42＜A＜8×(1/2)^1.41。振幅衰减，但周期未变，频率仍为200赫兹，不能说音调降低。

读声波时需分开振幅和周期，先用倒数底数的单调性估计振幅，再看周期是否改变。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.pepa-r1-exp-bound`

</details>

## 134. 物理 → 数学 · 用一个等式连起指数运算和对数运算

纸面声波图甲的周期为8毫秒，乙为1毫秒。若每升一个八度频率变为原来2倍，乙比甲高几个八度？用指数和对数各写一次同一关系。

<details>
<summary>参考答案与关联</summary>

甲频率125赫兹，乙1000赫兹，比值8。令高度差为n个八度，2ⁿ＝8等价于n＝log₂8＝3。

由波形周期求频率后，两个音的频率比给出指数式的幂值，要求翻倍次数就要用对数反查指数。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.pepa-r1-exp-map`

</details>

## 135. 物理 → 数学 · 偶次方根与根号表示的数

纸面记录中一个4欧电阻的实际功率为36瓦，按所定正方向U＝4I，P＝UI。求所有可能的带符号电流。为什么电流大小只能写成√9安而不能说√9有两个值？

<details>
<summary>参考答案与关联</summary>

由4I²＝36得I²＝9，带方向的电流可为3安或－3安，对应电压为12伏或－12伏。大小是非负的√9＝3，两个值是方程的根。

同一参考方向下电压和电流同时反号，功率不变。由功率反求电流时要区分方程的两个解与表示大小的算术平方根。

`physics.compare-rated-and-actual-power-using-the-device-terminal-values` → `math.pepa-r1-exp-roots`

</details>

## 136. 物理 → 数学 · 从图像穿越或贴近横轴判断变号

纸面电流曲线一个周期内，0时起为正，1毫秒处穿过零线变负，2毫秒处只碰零线仍负，3毫秒处穿回正侧，4毫秒时重复起始状态。每个零点都换向吗？连续5个周期换向几次？

<details>
<summary>参考答案与关联</summary>

1和3毫秒处两侧异号，属于换向。2毫秒处两侧同负，没有换向。每周期换向2次，5周期共10次。

判断电流方向要看正负号，故图像与横轴相交时还要检查两侧符号，不能把零点数当作换向次数。

`physics.count-current-direction-changes-from-complete-ac-cycles` → `math.pepa-r1-exp-touch`

</details>

## 137. 地理 → 数学 · 将不同周期内的角移到同一单调区间比较大小

俯视自转模型，以一天24小时转360°计，标记从单位圆最右点逆时针转动。第26小时和第53小时的纵坐标哪一个较大？请把两角移到同一单调区间比较。

<details>
<summary>参考答案与关联</summary>

每小时15°，两角为390°和795°。分别减去一圈、两圈得30°和75°。正弦在0°到90°递增，故第53小时纵坐标较大。

由自转周期找出整圈后对应的方向，再在同一四分之一圈内比较正弦，不能直接按累计角度大小判断高度。

`geography.gded7-upper-daily` → `math.pepa-r1-s3-compare-turns`

</details>

## 138. 物理 → 数学 · 以正弦图的相邻关键点确定余弦图的平移方向

声波图甲为y＝2sin(500πt)，t以秒计，起点从零向上，1毫秒后首次达峰。要得到乙图y＝2cos(500πt)，按最短距离把甲图往哪边移？两图音调、振幅是否改变？

<details>
<summary>参考答案与关联</summary>

把甲图向左移1毫秒，使第一个峰落到零时刻。500π×0.001＝π/2。两图周期均4毫秒，音调相同，振幅均为2。

波形的相邻过零点与峰值相隔四分之一周期，用对应峰的位置可判断平移方向，并区分相位与音调变化。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.pepa-r1-s3-cos-shift`

</details>

## 139. 物理 → 数学 · 从互余的两个复合角恢复未知函数值并用范围选根

镜面图中入射角为3x＋10°，入射光线与镜面的锐角为2x＋5°。已知x＞0，两个角都小于90°。求x、反射角及cos(3x＋10°)，写出用平方关系选根时的依据。

<details>
<summary>参考答案与关联</summary>

两角互余，5x＋15°＝90°，故x＝15°，入射角与反射角均55°。sin55°＝cos35°，所以cos55°＝√(1－cos²35°)＝sin35°，取正根因55°为锐角。

法线垂直镜面，保证两个复合角互余，也给出角的范围。恢复余弦时可据此排除负根。

`physics.light-reflection-angle` → `math.pepa-r1-s3-coupled-angles`

</details>

## 140. 物理 → 数学 · 用正弦叠加寻找全域最值并复核角度限制

两条同频声波在同一位置的有向读数为3sinθ和4cosθ，合成读数为两者之和。求整周期最大与最小读数。若只截取0≤θ≤π/6的一段，能看到最高峰吗？

<details>
<summary>参考答案与关联</summary>

合成式为5sin(θ＋φ)，其中cosφ＝3/5，sinφ＝4/5，φ为锐角。全周期极值为±5。峰值对应θ＝arctan(3/4)约36.87°，超过30°。截取段内最大为3/2＋2√3，小于5。

波形读数相加要保留相位差。用合成正弦求振幅后，还要检查记录时段能否覆盖真实波峰。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.pepa-r1-s3-peak-test`

</details>

## 141. 物理 → 数学 · 从函数括号内常数反推水平位移并找最近的最高点

纸面摆动高度记录为h＝5＋2cos(πt－π/3)厘米，t以秒计。它相对5＋2cos(πt)水平移动多少？离零时刻最近的未来最高点在何时？从首次到第四次最高点共过多久？

<details>
<summary>参考答案与关联</summary>

写成5＋2cos[π(t－1/3)]，即右移1/3秒。最高点满足t＝1/3＋2k，k为整数，首次在1/3秒。四次最高点之间有三个完整周期，共6秒。

先按括号中时间的系数恢复真实延迟，再找相同状态下的最高点。按峰之间的间隔计时，可避免多算一个周期。

`physics.time-a-pendulum-by-counting-complete-returns-to-the-same-state` → `math.pepa-r1-s3-phase-amount`

</details>

## 142. 物理 → 数学 · 把互补到直角的两项配对求三角平方和

纸面记录中两只电阻的实际电压分别为6sinθ伏和6sin(90°－θ)伏，电流分别为2sinθ安和2sin(90°－θ)安，0≤θ≤90°。总功率随角度变化吗？能否把两个电压相加再乘电流之和？

<details>
<summary>参考答案与关联</summary>

各自电压乘对应电流再相加，得12[sin²θ＋sin²(90°－θ)]＝12瓦，恒定。把两组总数相乘会混入不同电阻的交叉乘积，不能这样算。

实际功率需要把同一元件的电压和电流配对。配对后出现互余角的正弦平方，恰可化成平方和。

`physics.compare-rated-and-actual-power-using-the-device-terminal-values` → `math.pepa-r1-s3-square-sequence`

</details>

## 143. 物理 → 数学 · 用半圈平移同时检查正切的取值与断点

薄透镜纸面图以光心为原点、主轴为横轴。一条近轴光线通过光心，方向角5°，延长线反向角185°。两方向斜率相同吗？用同一半圈平移检查90°和270°有无斜率。能把不过光心的光线也一律直线延长吗？

<details>
<summary>参考答案与关联</summary>

tan185°＝tan5°。90°和270°的余弦都为零，正切均无定义。等斜率只说明方向关系，薄透镜模型中直接穿过光心的近轴光线可直延，其余不能据此类推。

光心光线的直线延长提示同一直线有相反方向。正切以半圈为周期，但两端都要排除竖直方向。

`physics.trace-a-ray-through-the-optical-center-of-a-thin-lens` → `math.pepa-r1-s3-tan-period`

</details>

## 144. 物理 → 数学 · 利用终边所在直线和单位圆切线的交点表示正切

纸面图上点光源在原点，单位圆在(1,0)处的切线是x＝1。该处竖着从地面到(1,2)的挡板。经过板顶的边界光线与横轴正向夹角为θ。求tanθ，并判断屏x＝3上高度5的点能否收到直射光。

<details>
<summary>参考答案与关联</summary>

终边与切线交于(1,2)，故tanθ＝2。边界光线到屏时高6。通往(3,5)的光线在x＝1处高5/3，低于板顶，会被挡住。

影子边界由掠过板顶的直线确定。在单位圆切线上读出交点纵坐标，就能把正切值转成屏上的遮光范围。

`physics.light-ray-occlusion` → `math.pepa-r1-s3-tangent-ray`

</details>

## 145. 物理 → 数学 · 利用三角形内角和把两角之和转成第三角的函数

纸面光路中A为光源，O为反射点，B为接收点。三角形AOB中∠A＝40°，∠B＝60°。求cos(∠A＋∠B)与cos∠O的关系，再说明怎样确定镜面方向。

<details>
<summary>参考答案与关联</summary>

∠O＝80°，故cos(∠A＋∠B)＝cos(180°－∠O)＝－cos∠O。法线取OA与OB的内角平分线，入射角40°，镜面过O且垂直法线。

由入、出光路确定法线前要恢复反射点的夹角。内角和关系同时决定两端角之和的余弦符号。

`physics.set-a-plane-mirror-orientation-from-the-incident-and-required-outgoing-rays` → `math.pepa-r1-s3-triangle-reduce`

</details>

## 146. 物理 → 数学 · 仅由原角正切确定二倍角的正弦和余弦

纸面反射图中入射方向固定，镜面和法线一起逆时针转锐角α，前后光线均在同一平面且照到同一反射面，tanα＝1/2。反射光方向转过多少个α？求这一转角的正弦和余弦。

<details>
<summary>参考答案与关联</summary>

法线每转α，反射方向作为固定来光方向关于法线的对称方向，转过2α。sin2α＝2tanα/(1＋tan²α)＝4/5，cos2α＝(1－tan²α)/(1＋tan²α)＝3/5。

固定入射光时先用对称关系确定反射方向的转角，再用原角正切求双角函数，避免把镜面转角直接当作出光转角。

`physics.predict-output-motion-from-a-rotated-plane-mirror-with-a-fixed-incident-ray` → `math.pepa-r1-s3-twice-from-tan`

</details>

## 147. 地理 → 数学 · 用坐标求平行四边形对角线上的分割比例

公园图中北箭头指向纸面左方，横轴向右，纵轴向上。平行四边形ABCD的A、B、D坐标为(0,0)、(6,0)、(0,3)。E为BC中点，DE与AC交于P。求AP与PC的比，并说出从A看P的实际方位。

<details>
<summary>参考答案与关联</summary>

C为(6,3)，E为(6,1.5)。联立y＝x/2和y＝3－x/4得P(4,2)，故AP∶PC＝2∶1。图上右为南，上为东，所以P在东南方向。

读旋转地图时先用坐标定位交点和分段比例，再按指北箭头还原实际方位，不能把图上的右上直接当东北。

`geography.map-orientation-arrow` → `math.pepa2-diagonal-split`

</details>

## 148. 数学 → 物理 · 用幂指数判断正输入放大后输出乘几倍

点电荷场强大小与电量绝对值成正比、与距离平方成反比。若距离变为原来的3倍，电量绝对值变为原来的6倍，场强变为几倍？要保持原场强需把电量变为几倍？

<details>
<summary>参考答案与关联</summary>

距离因子为3⁻²=1/9，合并电量因子得6/9=2/3。保持原场强要把电量变为9倍。

用负幂求距离缩放倍数，再乘电量的变化倍数，可同时核对两种因素对场强的作用。

`math.predict-the-output-multiplier-when-a-positive-power-model-input-is-rescaled` → `physics.compare-point-source-field-strength-when-charge-and-distance-both-change`

</details>

## 149. 物理 → 数学 · 用平方关系证明倒数恒等式并保留除数限制

竖杆高h，平地上影长s，平行光与地面夹角为α。根据杆顶掠过的光线说明为什么1＋(s/h)²＝1/sin²α。光线平行于地面时还能套用吗？

<details>
<summary>参考答案与关联</summary>

直线传播使杆顶到影端的连线沿光线方向，故s/h＝cotα。将sin²α＋cos²α＝1同除以sin²α即得。光平行地面时sinα＝0，也没有有限的影端。

影子边界给出实际边长比，三角恒等式的除数限制恰能解释水平光下模型失效的原因。

`physics.light-ray-occlusion` → `math.preserve-excluded-axis-angles-in-reciprocal-square-identities`

</details>

## 150. 物理 → 数学 · 拆开偶次幂的对数时保留负输入可用的分支

在相同位置、工况和背景下，传声器显示相对声压的带符号比值x，模型只按其平方算声级差D=10lg(x²)。写出实数定义域和化简式，比较x=−2和x=2的读数。

<details>
<summary>参考答案与关联</summary>

要求x²>0，即x≠0。D=20lgabs(x)，两次均为20lg2分贝。负号不改变平方，若换了距离就不能只据这个对照判断声源变化。

相同测量条件下，带符号读数经平方给出同一等级。化简时保留绝对值才能覆盖两个方向。

`physics.compare-sound-level-readings-with-the-same-distance-settings-and-background` → `math.preserve-the-domain-of-a-logarithm-when-removing-an-even-power`

</details>

## 151. 信息科技 → 数学 · 用变化的阶段成功率计算固定位置的首次成功概率

生成式写作课堂保持训练数据不变，只调整抽样设置。独立三轮中，同一个少见候选词被抽到的概率依次为0.1、0.2、0.3。它首次在第三轮出现的概率是多少？能据此说第三轮内容更准确吗？

<details>
<summary>参考答案与关联</summary>

前两轮都未出现、第三轮出现，概率为0.9×0.8×0.3=0.216。候选词概率改变体现抽样分布发生变化，不足以证明事实更准确。

区分生成设置与训练数据，才能按各轮不同的候选概率计算首次出现事件，并避免把多样性解释为准确性。

`it.isolate-decoding-temperature-from-training-data-and-prompt` → `math.prob-calculate-first-hit-probabilities-in-independent-stages-with-varying-rates`

</details>

## 152. 数学 → 地理 · 用已知完整总体的四格计数检验独立

社区交通问卷收回110份，剔除6份重复后，4份缺答交通题。其余每人一份，甲区步行24人、非步行16人，乙区步行36人、非步行24人。等概率抽一份有效交通答卷，甲区与步行是否独立？能推广到全市吗？

<details>
<summary>参考答案与关联</summary>

有效答卷100份，甲区占0.4，步行占0.6，交集占0.24，等于乘积，所以在这些答卷中独立。没有全市代表性资料，不能推及全市。

清理重复和单题缺答后用四格计数检验独立，结论范围取决于实际调查总体。

`math.prob-check-independence-in-an-exact-two-by-two-count-model` → `geography.audit-survey-returns-and-valid-item-responses-before-mapping-results`

</details>

## 153. 信息科技 → 数学 · 根据系统通过条件选择交集模型或对立事件模型

校园展览传输模拟里，两段链路的可用性独立，各自可用的概率为0.9和0.8。甲方案须依次通过两段，乙方案把它们作两条任选其一的备用路线。若通信规则一致，两方案成功率各多少？若两端规则不兼容，单加备用路线能解决吗？

<details>
<summary>参考答案与关联</summary>

甲须同时可用，概率0.9×0.8=0.72。乙只在两条都失败时失败，成功率1−0.1×0.2=0.98。备用路线增加连通机会，不能替代共同的通信规则。

先识别路径之间的串接和备选关系才能选择交集或对立事件，通信兼容性则决定模型是否适用。

`it.explain-network-interchange-and-alternative-paths` → `math.prob-compare-all-required-success-with-at-least-one-sufficient-success-in-reliability`

</details>

## 154. 英语 → 数学 · 比较一局定胜负与三局两胜的胜率

赛后采访中，记者说 I saw Lin win six of ten games. 队友说 I think Lin will win the match. 若仅作假设，每局独立且林的胜率恒为0.6，一局定胜负和三局两胜哪种胜率更高？采访能证明这个假设吗？

<details>
<summary>参考答案与关联</summary>

一局胜率0.6。三局两胜为0.6²＋2×0.6×0.4×0.6＝0.648，较高。记者亲见的是十局战绩，队友表达的是推测，都不能证明以后每局独立同概率。

按说话人区分现场观察和预测，可以把历史频率与假设胜率分开，再按赛制枚举互斥获胜路径。

`english.sh8-imagine-rebuild-a-fictional-interview-by-keeping-each-witnesss-observation-and-inference-in-its-own-turn` → `math.prob-compare-best-of-three-with-one-game`

</details>

## 155. 数学 → 地理 · 用正概率与零概率两种情形辨别互斥和独立

模拟空气质量月报有30天，2天缺测，其他天每天只记一个等级，其中优10天、良18天、其余等级0天。从有效记录中等概率抽一天。优与良是否独立？优与某个零频等级呢？

<details>
<summary>参考答案与关联</summary>

分母为28。优和良互斥，交集概率为0，但两概率之积为10×18/28²>0，不独立。优与零频等级的交集和概率乘积均为0，在此总体中既互斥又独立。

先核对有效天数和互斥等级，才能在同一总体中区分正频与零频事件的独立性。

`math.prob-distinguish-disjointness-from-independence-in-positive-and-zero-cases` → `geography.compare-monthly-air-quality-band-frequency-after-checking-observed-days`

</details>

## 156. 英语 → 数学 · 辨认相同概率数值背后的模型、记录与个人判断

英文预报写 It may rain in East Park tomorrow morning. Chance of rain: 50%. 说明栏称50%来自预报模型。另有同类天气20次中10次下雨，小林凭印象也估计一半。三处50%各是什么依据？能说全城明天必下雨吗？

<details>
<summary>参考答案与关联</summary>

依次是模型预测、记录频率10/20和个人判断。英文只说东园明早可能降雨，既不能扩大到全城全天，也不能说一定发生。

转述预报要保留地点、时段和不确定性，再查概率数字来自模型、实测频率还是个人判断，避免只看数值。

`english.weather-report-preserve-uncertainty-time-and-location` → `math.prob-distinguish-model-frequency-and-personal-judgement-behind-equal-numbers`

</details>

## 157. 生物 → 数学 · 在同一池两次抽取中用乘积判据辨认复位的作用

模拟配子符号的纸卡有2张A、2张a。若从同一袋均匀抽两次，比较每次放回混匀与不放回时两次都为A的概率。哪一种符合两袋各半且彼此独立的课堂模型？

<details>
<summary>参考答案与关联</summary>

放回时为1/2×1/2=1/4，等于边际概率乘积；不放回时为1/2×1/3=1/6，虽第二次边际仍为1/2，却不独立。放回混匀符合独立模型。

通过抽卡后的剩余组成算联合概率，能检验复位规则是否真正保留两次选择的独立性。

`biology.representation-gamete-random-union-fair` → `math.prob-evaluate-how-restoring-the-pool-changes-independence-of-two-draws`

</details>

## 158. 数学 → 生物 · 用共同最小份额把不等权完整路径化成等可能小格计数

模拟草地分层图中甲区占面积3/4，乙区占1/4。先按面积选区，再在区内等概率选一个等面积样格，甲有两个候选格，乙有四个。只有甲一、乙一见到目标草种。用等权小格法求抽中有记录样格的概率。

<details>
<summary>参考答案与关联</summary>

甲区每条末端路径占3/8，乙区每条占1/16。用16格表示，甲各占6格，乙各占1格。有记录的共7格，概率7/16，不能直接算2/6。

分层调查要保留生境面积权重，把不同路径折成统一份额后才可合计有记录的概率。

`math.prob-refine-unequal-branch-weights-into-equal-micro-outcomes-with-a-common-grid` → `biology.ecology-quadrat-random-placement-boundary-and-strata`

</details>

## 159. 数学 → 物理 · 用根式作差或平方的保向性证明平方根严格递增

简摆小角度模型中，T²对摆长L的直线过原点，斜率为4秒²每米，理论斜率为4π²/g。求g，并用根式作差说明摆长从u增至v时周期是否严格变长，0<u<v。

<details>
<summary>参考答案与关联</summary>

g=π²米每二次方秒。按秒和米取数值，T=2√L，差为2(v−u)/(√v+√u)>0，分母为正，故严格变长。

由周期平方图读取斜率并核对截距，才可取周期的正根，用根差证明随摆长的变化方向。

`math.prove-square-root-monotonicity-by-rationalizing-two-valid-outputs` → `physics.fit-pendulum-period-squared-to-effective-length-and-interpret-g-and-offset`

</details>

## 160. 物理 → 数学 · 把余弦的单调区间换回递减的内部角所对应的自变量区间

同刻度声波图甲为y＝cos(2π－500πt)，乙每8毫秒重复一次。求甲从t＝0开始的首个完整递减区间，再比较两者音调，t以秒计。

<details>
<summary>参考答案与关联</summary>

内部角从2π减到π时余弦由1降到－1，解π≤2π－500πt≤2π得0≤t≤0.002秒。甲周期4毫秒，频率250赫兹，高于乙的125赫兹。

读出峰到谷的时间需要在内部角递减时正确反解不等式，再把半周期还原成整周期比较音调。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.pull-back-a-cosine-monotone-interval-with-a-reversing-inner-angle`

</details>

## 161. 数学 → 物理 · 由指数函数图像读出正值范围及逼近零却不取零

振动记录无外部周期驱动，同向峰值按Aₙ=8×0.75ⁿ毫米衰减，n为从0起的整数。第几次峰值会恰好为零？若表格只显示整数毫米，出现0如何解释？

<details>
<summary>参考答案与关联</summary>

任意有限n都有Aₙ>0，随n增加趋近零。显示0可能是舍入到整数的结果。无持续供能且峰值递减，符合自由衰减的特征。

从供能记录与同向峰值识别衰减后，指数曲线的正值性可以区分显示为零与振幅真正消失。

`math.read-the-positive-range-and-unattained-zero-boundary-of-an-exponential-graph` → `physics.free-damped-and-driven-oscillation-energy-audit`

</details>

## 162. 物理 → 数学 · 读出标准对数图像的正输入、全实数输出及共同点

相对声强r与声级差D的关系为D/10=lg r，D的单位为分贝。图中D为零和负数分别说明什么？在这个理想模型中能否取r=0，能否表示任意实数D？

<details>
<summary>参考答案与关联</summary>

D为零时r=1，表示与参考声强相同。D为负时0<r<1。r=0无定义；任意实数D都对应正数r=10^(D/10)。

用声强比解释对数图的共同点和正输入范围，可分清零分贝差、负分贝差与零声强。

`physics.jiaoke8-upper-levels` → `math.read-the-standard-logarithm-graph-domain-range-and-common-axis-anchor`

</details>

## 163. 数学 → 信息科技 · 从解集恰有两个子集反推方程只能有一个不同的实根

验收一款图形标注工具时，需求规定每个不同实零点可独立显示或隐藏，含全隐藏状态。测试函数x²−6x+c恰有两种显示组合。求c。若系统把重根当两个标记，会产生几种组合，能通过验收吗？

<details>
<summary>参考答案与关联</summary>

n个不同实根对应2ⁿ种组合，只有两种说明n=1。配方为(x−3)²+c−9，故c=9。错设两个独立开关会产生4种开关组合，不符合每个不同零点一个标记的需求。

把显示选择表述为实根集合的子集，可由验收样例反推唯一实根条件，再检验数据去重规则。

`math.recover-a-singleton-solution-set-from-exactly-two-subsets` → `it.senior-translate-a-business-question-into-an-auditable-data-plan`

</details>

## 164. 物理 → 数学 · 用半圈的奇偶次序列出余弦的全部极值位置

纸面摆动记录x＝3cos(πt)厘米，t以秒计。在0≤t≤6内分别列出最右和最左位置的时刻。若从第一个最右点数到最后一个最右点，共几个完整周期？

<details>
<summary>参考答案与关联</summary>

πt为偶数个π时最右，即0、2、4、6秒。奇数个π时最左，即1、3、5秒。4次到达最右位置之间有3个完整周期。

将整半圈按奇偶拆开，能分清摆动的两个端点，再用同端点之间的间隔数出完整往返次数。

`physics.time-a-pendulum-by-counting-complete-returns-to-the-same-state` → `math.recover-all-cosine-maxima-and-minima-from-half-turns`

</details>

## 165. 数学 → 化学 · 由同底对数相等还原真数并检验原式

两份模拟稀溶液卡用pH=−lg c，c为氢离子浓度以摩尔每升计的数值。甲乙的c依次为10⁻⁵(x²−1)、10⁻⁵(x+1)。当pH相等时，x取什么值？共同pH是多少？

<details>
<summary>参考答案与关联</summary>

同底对数相等要求x²−1=x+1，解得2或−1。−1使两真数为零，排除。x=2时均为3×10⁻⁵，共同pH为5−lg3。

先还原相同pH对应的浓度，再代回两项原式，能发现浓度为零导致对数读数失效的代数根。

`math.recover-equal-positive-arguments-from-equal-logs-with-the-same-base` → `chemistry.convert-between-ph-and-hydrogen-ion-concentration-using-a-base-ten-logarithm`

</details>

## 166. 物理 → 数学 · 把正弦和余弦之和换成乘积并检查符号

同刻度的两条声波图分别为A＝sinθ、B＝cosθ，θ每4毫秒匀速增加2π。某时刻两条曲线的纵坐标之和为0.6。两读数的乘积与符号关系是什么？此刻读数不同能说明音调不同吗？

<details>
<summary>参考答案与关联</summary>

由0.6²＝1＋2AB得AB＝－0.32，所以读数异号。两图的周期都是4毫秒，频率均为250赫兹，音调相同。

读声波图需区分某时刻的有向读数和整周期。平方和关系能检验两读数的符号，重复间隔才决定频率。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.recover-the-sine-cosine-product-from-their-sum`

</details>

## 167. 数学 → 生物 · 用x取相反数解释互为倒数的底数对应的镜像图像

模拟鸟群在t=−1、0、1三个时点分别记50、100、200只，间隔相同。用100×2ᵗ拟合后，若把日期轴正向改为向过去，写出新函数及原图点(1,200)的对应点。

<details>
<summary>参考答案与关联</summary>

相邻比均为2，增加量却为50和100。令新时间s=−t，数量为100×(1/2)ˢ，原图上的点对应(−1,200)，两图关于纵轴对称。

时间反向使相邻倍数互为倒数，可以用输入取反解释同一批种群记录的两种指数图像。

`math.relate-exponential-graphs-with-reciprocal-bases-by-horizontal-reflection` → `biology.ecology-exponential-growth-ratio-and-short-window`

</details>

## 168. 物理 → 数学 · 用输出取反解释倒数底数的对数图像如何镜像

相对同一基准音，某声每秒振动次数是基准的4倍。图甲按频率比r记log₂r，图乙记log_(0.5) r。两个读数各是多少？图乙的负读数能否说明音调更低？

<details>
<summary>参考答案与关联</summary>

读数分别为2与−2。换底得log_(0.5) r=−log₂r，两图关于横轴对称。实际频率较高，音调较高，读数变号只因刻度方向相反。

借频率比判断实际音调，再用倒数底数的对数关系解释图像翻转，避免误读音高。

`physics.sound-pitch` → `math.relate-logarithm-graphs-with-reciprocal-bases-by-vertical-reflection`

</details>

## 169. 数学 → 生物 · 把不同指数底数统一后求等式或不等式

模拟两群动物在短时段内的预计数量为20×4ᵗ与80×2ᵗ，t取0到3的整数。第一群何时首次不少于第二群？第一群每期新增数相同吗？

<details>
<summary>参考答案与关联</summary>

化为2^(2t)≥2^(t+2)，得t≥2，首次在第2期，两群均为320。第一群由20到80再到320，增加60和240，每期固定的是4倍。

把两个短期增长模型化成同底幂可找出交会时点，再由前两段增量识别固定倍数的含义。

`math.rewrite-distinct-exponential-bases-on-a-common-base-before-solving` → `biology.j-curve-increments`

</details>

## 170. 地理 → 数学 · 绕原点转四分之一圈时保留原有半径

图纸坐标向右为x正向，向上为y正向。原图北向上，从站点到桥的向量是(3,4)厘米。整张地图绕站点逆时针转90°。桥的新坐标是多少？桥在站点的实际方位变了吗？

<details>
<summary>参考答案与关联</summary>

以站点为原点，新坐标为(－4,3)，距离仍为5厘米。北箭头转到左边，东指向上方，所以桥仍在东北方向。

按指北箭头判读旋转地图，需要让位置向量与指北箭头一起转动，保留实际距离和地理方位。

`geography.map-orientation-arrow` → `math.rotate-a-nonunit-point-through-a-quarter-turn-about-the-origin`

</details>

## 171. 数学 → 生物 · 用对数从连续指数模型中反解首次达到目标的时刻

模拟观鸟记录在等间隔的第0、1、2年依次为100、150、225。若这段短期内采用连续指数模型，预计数量首次达到200的时刻与首次记录到至少200的整数年份是否相同？

<details>
<summary>参考答案与关联</summary>

相邻比均为1.5，可设N=100×1.5ᵗ。首次达到200为t=lg2/lg1.5，约1.71年。按整年记录首次为第2年，两者不同。

先用等时数量比核查增长模型，再以对数反解阈值，能区分模型时刻和实际记录时点。

`math.solve-a-continuous-exponential-time-threshold-by-taking-a-valid-logarithm` → `biology.ecology-exponential-growth-ratio-and-short-window`

</details>

## 172. 数学 → 化学 · 合并同底对数求解后逐个代回原真数约束

模拟稀溶液记录中，甲乙氢离子浓度按摩尔每升取数值，分别为0.001x与0.001(x−1)。按pH=−lg c，已知两者pH之和为6−lg2。求x并指出哪份pH较小。

<details>
<summary>参考答案与关联</summary>

原式要求x>1，合并得x(x−1)=2，根为2或−1。负根使两真数均为负，舍去。取2时甲的浓度为乙的2倍，甲的pH较小。

把两份浓度分别转成pH后才能列出对数和，合并后仍需回到每份浓度核查正值条件。

`math.solve-a-logarithmic-equation-with-combined-terms-and-recheck-each-original-argument` → `chemistry.convert-between-ph-and-hydrogen-ion-concentration-using-a-base-ten-logarithm`

</details>

## 173. 物理 → 数学 · 消去含变量的公因子前，保留公因子为零的分支

模拟两件元件的端电压同为U伏，0≤U≤4，电流分别为0.2U安和0.1U²安。在哪些电压下实际功率相等？直接约去U²会遗漏什么？

<details>
<summary>参考答案与关联</summary>

用P=UI得0.2U²=0.1U³。U=0时两者均为零；非零时约分得U=2，两者均为0.8瓦。直接约分会遗漏零功率状态。

先据实际工作点求功率，再保留公因子为零的分支，避免漏掉两元件都没有电流的状态。

`physics.compare-rated-and-actual-power-using-the-device-terminal-values` → `math.solve-products-with-a-possibly-zero-factor-by-preserving-the-zero-case`

</details>

## 174. 化学 → 数学 · 用对数的同底单调性解不等式，并保留正真数交集

同温下两份模拟数据的氢离子浓度数值分别为10⁻⁴(x−1)和10⁻⁴(5−x)。按pH=−lg c，求甲的pH严格低于乙时x的范围，能据此比较两者体积吗？

<details>
<summary>参考答案与关联</summary>

两真数为正得1<x<5。负对数递减，甲的浓度更高要求x−1>5−x，即x>3，合并得3<x<5。甲酸性较强，体积无法判断。

同温酸性比较需按负对数的方向翻转不等号，还要同时保留两份浓度为正的条件。

`chemistry.compare-acidity-at-the-same-temperature-without-treating-ph-as-a-linear-amount` → `math.solve-same-base-logarithmic-inequalities-and-retain-all-positive-argument-constraints`

</details>

## 175. 地理 → 数学 · 从正棱锥顶点的垂足求侧棱长

地形模型把山体简化为正四棱锥。底面四角海拔200米，山顶海拔260米，底边长80米。模型中山顶到一个底角的直线距离是多少？

<details>
<summary>参考答案与关联</summary>

共同基准下竖直高为60米。顶点垂足是正方形中心，到底角距离为40√2米。侧棱长为√(60²＋2×40²)＝20√17米。

地形图给出的是海拔，立体模型需要相对高度。先做差再定位底面中心，才不会把底边或海拔直接当作直角边。

`geography.relative-elevation-from-common-sea-level-datum` → `math.space-calculate-a-regular-pyramid-edge-from-an-apex-over-the-base-center`

</details>

## 176. 物理 → 数学 · 由底面外接圆与半高求直三棱柱外接球半径

一只密闭球形浮标的外球面经过一个直三棱柱的全部顶点。底面为直角三角形，斜边6厘米，柱高8厘米。图示浮标恰有一半体积浸在水中且漂浮，水密度1克每立方厘米。求球半径和浮标总质量。

<details>
<summary>参考答案与关联</summary>

底面外接圆半径3厘米，球心在两底面外心的中点，半高4厘米，故球半径5厘米。排水体积为250π/3立方厘米，漂浮时质量等于排水质量，即250π/3克。

浮力判断需要的是球形外壳排开水的体积，先由内接棱柱的外心和半高确定球半径，不能把柱体积当作排水体积。

`physics.buoyancy` → `math.space-circumscribe-a-sphere-about-a-right-triangular-prism`

</details>

## 177. 数学 → 艺术 · 由正棱台上下底周长与共同斜高求侧面积

正四棱台形展座上下底周长分别24和40厘米，四个侧梯形斜高均为5厘米。只在侧面环绕一圈传统连续纹样，每面放两组，上下边分别等分。求覆盖面积和每组上、下边宽度。为什么不用等宽长条直接排？

<details>
<summary>参考答案与关联</summary>

侧面积为(24+40)×5÷2=160平方厘米。共8组，上边每组3厘米，下边每组5厘米。上下周长不同，等宽长条难同时对齐两圈接缝。

由棱台侧梯形确定展开面积和两边长度，才能调整环绕纹样的宽度，让各面交接处连续。

`math.space-compute-regular-frustum-lateral-area-by-summing-trapezoids` → `arts.senior-adapt-decorative-spacing-to-a-curved-container`

</details>

## 178. 数学 → 信息科技 · 按实体分界把组合体拆成可辨认的基本立体并标明共用面

数字展台模型下部是长方体，上部为半径2厘米的直圆柱，柱底完全贴在台面内部。如何分别用矩形草图生成两部分？标出共用面形状和面积，核算外表面积时要怎样处理？

<details>
<summary>参考答案与关联</summary>

下部将底面矩形垂直拉伸，上部可将宽2厘米、高等于柱高的矩形绕一条竖边旋转一周。共用圆面面积4π平方厘米，两体表面积直接相加后应减去8π平方厘米。

沿实体接合面分解能确定草图该拉伸还是旋转，同时识别外表面积中重复计入的接触面。

`math.space-decompose-a-composite-solid-at-interfaces-and-voids` → `it.senior-choose-extrusion-or-revolution-from-the-required-solid`

</details>

## 179. 物理 → 数学 · 从两相互垂直的平面推出其中一面内垂直交线的直线垂另一面

纸面光学图中，观察屏平面与镜面垂直，交线为l。屏内过入射点O的直线n垂直l。为何n是镜面法线？入射线在原屏内，反射侧半屏绕n转开后不再接到反射光，能说反射消失了吗？

<details>
<summary>参考答案与关联</summary>

两平面垂直，屏内垂直交线的n垂直镜面。反射线仍在入射线和法线确定的原平面内，转开的半屏没有接到它，不能据此说反射消失。

用面面垂直的性质找到折屏轴所对应的法线，再根据光线共面关系解释屏上光迹的变化。

`physics.test-coplanarity-in-a-reflection-experiment-by-folding-one-half-of-the-observation-screen` → `math.space-derive-a-line-perpendicular-to-one-of-two-orthogonal-planes-from-their-intersection`

</details>

## 180. 物理 → 数学 · 用等角射线的投影确定平面角的内角平分线

两条地面线从O出发构成60°角。点光源P的地面垂足H在角内，OP与两条边所成角相等。一根竖直短杆立在O，杆顶低于P。OH与两边各成几度？杆影是否就在这个内角里？

<details>
<summary>参考答案与关联</summary>

OP在两边方向上的投影相等，竖直分量对两边投影均为零，所以OH与两边等角，各30°。光从P经过杆顶向外延伸，杆影沿OH的反向，落在角外。

先用投影定位光源在地面的方位，再按光线直线传播判断背光方向，能分清角平分线和实际影子所在的射线。

`physics.light-ray-occlusion` → `math.space-derive-an-angle-bisector-from-the-projection-of-an-equiangular-ray`

</details>

## 181. 物理 → 数学 · 用半球底面中心到内接正方体顶点的距离建模

半球形透明罩内放着实心正方体，下底中心与半球底面中心重合，上面四顶点都接触罩面。半球半径为3√6厘米。若图示另一个水槽中仅把这个方块完全浸没，水不溢出，排开多少水？

<details>
<summary>参考答案与关联</summary>

设棱长a，中心到上顶点的距离平方为a²＋2(a/2)²＝54，得a＝6厘米。只有方块浸水，排开体积为216立方厘米。

排液体积取决于实际浸入部分。先从半球中心到方块顶点的距离反求棱长，才能排除透明罩体积的干扰。

`physics.displaced-volume` → `math.space-find-a-hemisphere-radius-from-a-cube-on-its-base`

</details>

## 182. 数学 → 艺术 · 按棱柱底面、侧面逐块合计表面积并判断能否简化

仿刻草图的前视图是水平、竖直直角边分别为3和4厘米的直角三角形，侧视与俯视图共同标明轮廓沿垂直前面的方向直伸8厘米。完整直三棱柱的毛坯至少要保留哪些方向的尺寸？六面盒料切成棱柱后，棱柱全部表面积是多少？

<details>
<summary>参考答案与关联</summary>

包围盒按三角形两直角边和纵深预留3×4×8厘米。第三边5厘米，两底面积共12，侧面为3×8、4×8、5×8，合计108平方厘米。

把前视轮廓与其他视图中的纵深配准，才能判断各侧面是否共用同一高，进而核算仿刻体各面。

`math.space-find-a-prism-surface-area-by-summing-congruent-bases-and-side-faces` → `arts.senior-reserve-carving-stock-by-aligning-animal-views`

</details>

## 183. 地理 → 数学 · 比较斜线与平面内不同方向所成的角

水平平台海拔300米，塔顶P海拔330米，P在平台上的正投影H距观察点A有40米。视线AP与AH以及与过A垂直AH的平台直线各成多大角？哪一个表示仰角？

<details>
<summary>参考答案与关联</summary>

高差为30米，AP长50米。与AH的角为arctan(3/4)，约36.9°，即仰角。另一条线垂直于水平投影也垂直于AP，夹角90°。前者是各方向夹角的最小值。

从海拔差取得真实竖直高度后，还要选用视线正投影所在的水平方向，才能量出仰角。

`geography.relative-elevation-from-common-sea-level-datum` → `math.space-minimize-the-angle-with-a-plane-by-taking-the-projection-direction`

</details>

## 184. 物理 → 数学 · 找出面内两条相交直线并分别证明垂直于待证线

在平面镜上的O点画两条相交直线，过O的直线n与两条线都垂直。能把n当作镜面法线吗？若入射光与镜面成30°，反射角是多少？

<details>
<summary>参考答案与关联</summary>

两参照线同在镜面且相交，n与二者均垂直，故n垂直镜面。入射角按法线量为60°，反射角也为60°。

反射角要从法线起算，先用面内两条相交直线检验法线，才能把与镜面的夹角正确换算。

`physics.light-reflection-angle` → `math.space-prove-line-plane-perpendicularity-with-two-intersecting-in-plane-lines`

</details>

## 185. 物理 → 数学 · 用距锥顶的高度比换算平行截面面积比

点光源前有一张与屏平行的不透明三角卡片，卡片面积12平方厘米，距光源垂直距离20厘米。屏距光源50厘米。影子完整落在屏上，按直线传播模型求影子面积。有人说面积只需乘2.5，对吗？

<details>
<summary>参考答案与关联</summary>

光源和卡片轮廓确定一个锥体，两个平行截面的线性比为50/20＝2.5，面积比为6.25。影子面积75平方厘米，只乘2.5把长度比误作面积比。

从挡光物轮廓引出影子的边界光线，就能把影子看成同一锥体的平行截面，解释面积放大的平方关系。

`physics.sk8u-shadow-model` → `math.space-relate-a-parallel-cone-section-area-to-height-from-the-apex`

</details>

## 186. 物理 → 数学 · 用三垂线定理在斜线和正投影之间转移垂直关系

图中竖杆顶A在地面上的垂足为O，斜射的平行光经过A到地面B，OB为杆影。过B的地面线l垂直OB。它与光线AB是否垂直？反过来能否据此找出影子的方向线？

<details>
<summary>参考答案与关联</summary>

直线传播使AB的正投影正是OB。由三垂线定理，l垂直OB就垂直AB。若已知地面线l垂直AB，逆定理给出OB垂直l，实际影子还要取背光的一侧。

把光线与杆影识别为斜线和正投影，可将空间垂直条件转回地面图，并用背光条件定向。

`physics.light-ray-occlusion` → `math.space-transfer-perpendicularity-between-an-inclined-line-and-its-projection`

</details>

## 187. 数学 → 物理 · 按两个变号点分段求绝对值之和的解集

同一参考零点下，A、B、C三点电势分别为2、x、6伏。要求AB和BC两段电势差绝对值之和不超过6伏。求x范围，并说明为什么不能直接以U_AC代替这个和。

<details>
<summary>参考答案与关联</summary>

所求为｜2−x｜+｜x−6｜。x<2时为8−2x，2≤x≤6时为4，x>6时为2x−8，合得1≤x≤7。有向和U_AC恒为−4伏，绝对值之和不允许反向抵消。

先按端点顺序写出电势差，再按两项变号位置分段，才能区分路径上的累计幅度与有向净差。

`math.split-a-sum-of-absolute-affine-expressions-at-both-breakpoints` → `physics.switch-potential-difference-order-and-check-shared-reference-in-data`

</details>

## 188. 物理 → 数学 · 把行程按各档里程切开再累加费用

纸面线路表中，甲站9时出发，累计里程12千米，乙站9时30分到，累计里程30千米。乘客仅坐这段。前5千米共6元，接着10千米每千米1元，超过15千米部分每千米0.5元。求该段平均速度和票价。

<details>
<summary>参考答案与关联</summary>

区间里程30－12＝18千米，用时0.5小时，平均速度36千米每小时。票价为6＋10＋3×0.5＝17.5元。

先把到发时刻与累计里程对应成同一段行程，再按实际乘坐的里程分档，能避免将终点累计值误作计费路程。

`physics.sk8u-train-table` → `math.split-a-trip-at-each-distance-threshold-before-adding-fares`

</details>

## 189. 物理 → 数学 · 展开离均平方得到平方均值减均值平方并用它复算方差

重复读数为9、10、11毫米，量具存在固定的+1毫米零偏。按总体方差，先把离均平方展开，用平方均值减均值平方复算。扣除零偏后均值和方差怎样变？

<details>
<summary>参考答案与关联</summary>

展开后交叉项平均为−2倍均值平方，合并得方差=平方均值−均值平方。原均值10，方差302/3−100=2/3平方毫米。修正后均值9毫米，方差仍为2/3平方毫米。

离均量消去共同平移，因此用方差衡量波动时，不能把波动小误认为固定测量偏差也小。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.stat-derive-and-check-the-mean-of-squares-minus-square-of-mean-variance-identity`

</details>

## 190. 道德与法治 → 数学 · 先按入围人数计算追加名额上限再检查临界并列

校展有60人报名，24人入围。预先公布的规则是追加展示名额最多为入围人数的20%，依次看得分，临界同分者须同进同退。候选得分为99、97、94、91、91、88。最多追加几人？能由负责人直接挑一名91分者吗？

<details>
<summary>参考答案与关联</summary>

上限为24×20%＝4.8人，最多取整到4人。两名91分者同进会有5人，故按规则本次只能追加3人。不能私选一人，应公开计算和并列处理依据并听取核对意见。

程序公平要遵守事先公开的标准。先查清分母和整数上限，再核对临界并列，才能说明名额为何可能用不满。

`civics.transparent-decision-before-announcing-result` → `math.stats-apply-a-nested-award-cap-and-review-cutoff-ties`

</details>

## 191. 数学 → 物理 · 用坐标交换连接同底指数图像和对数图像

衰变图以已经过的半衰期数t为横轴、预计剩余比例r=(1/2)ᵗ为纵轴，t≥0。若改用r查t，原图点(3,1/8)变成什么？写出新图定义域、值域和这个点的含义。

<details>
<summary>参考答案与关联</summary>

新图为t=log_(0.5) r，点变成(1/8,3)，两图关于y=x对称。输入0<r≤1，输出t≥0。预计剩余八分之一对应三个半衰期，不能预报某个核何时衰变。

用总体减半规律建立正向图，再交换坐标，能正确限制反查的剩余比例和时间范围。

`math.swap-coordinates-to-relate-the-exponential-and-logarithmic-graphs-with-one-base` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 192. 物理 → 数学 · 根据对称轴与区间中点的相对位置确定较高端点

弹性模型在可恢复区间内储能为E=2(x−m)²毫焦，x为位置读数，m为自然位置，均以厘米计。观测区间为[2,10]。m=4和m=7时各在哪端储能较大？哪一个m会使两端相等？

<details>
<summary>参考答案与关联</summary>

区间中点是6。m=4时右端更远，储能72毫焦；m=7时左端更远，储能50毫焦。m=6时两端距自然位置同为4厘米，均储能32毫焦。

由弹性件相对自然位置的形变量确定对称轴，再和观测区间中点比较，可确定哪端储能较多。

`physics.reason-about-elastic-potential-energy-only-from-recoverable-deformation` → `math.switch-the-maximizing-endpoint-as-a-parabola-axis-moves-across-the-midpoint`

</details>

## 193. 物理 → 数学 · 先合并由同一变量决定的量，再求能达到的界

串联模型的总电压恒为12伏，前两段压降分别为x伏和(8−x)伏，2≤x≤5。有人把两段各自最大值相加得11伏。这个上界能达到吗？第三段压降是多少？

<details>
<summary>参考答案与关联</summary>

两段之和恒为8伏。第一段最大要求x=5，第二段最大要求x=2，不能同时达到。第三段为12−8=4伏。

沿同一回路相加时，各段必须对应同一状态，先合并共同变量可找出真正可达的压降。

`physics.sum-series-voltage-drops-along-a-specified-path` → `math.tighten-an-interval-bound-by-substituting-a-dependence-between-inputs`

</details>

## 194. 数学 → 物理 · 跟随区间端点的移动判断最小值能否取到固定顶点

模拟电源电动势6伏、内阻1欧，电流为I安时，输入功率6I瓦、内耗I²瓦。要使负载功率与理论最大值的差最小，只能在闭区间[a,a+1]选电流，0≤a≤4。哪些a能使差为零？a=4时呢？

<details>
<summary>参考答案与关联</summary>

负载功率为9−(I−3)²瓦，差为(I−3)²。区间含3时差为零，即2≤a≤3。a=4时在I=4安最接近顶点，最小差1瓦，负载功率8瓦。

用能量账求负载功率并配方后，可以判断移动的工作区间何时覆盖最优电流，何时只能取端点。

`math.track-the-minimum-as-the-end-of-an-interval-passes-a-fixed-vertex` → `physics.compare-how-load-changes-affect-terminal-voltage-current-and-internal-loss`

</details>

## 195. 物理 → 数学 · 分别判断内部角与外部负号对单调方向的影响

某声波图写成y＝－2sin(π－100πt)，t以秒计。在0.005至0.015秒内纵坐标怎样变化？另一图y＝sin(100πt)与它的音调和振幅有何异同？

<details>
<summary>参考答案与关联</summary>

内部角从π/2减至－π/2，正弦由1减至－1，外负号使y从－2增到2。两者周期均为0.02秒，音调相同，前图振幅为后图两倍。

读波形要看有向纵坐标的变化，又要区分振幅和周期。内部角倒走及外部负号共同决定曲线走向。

`physics.separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms` → `math.track-two-sign-reversals-in-the-monotonicity-of-a-sine-composition`

</details>

## 196. 物理 → 数学 · 从反向对应推导反函数的单调性与奇性

纸上定值电阻模型取正负方向一致，I＝U/5，电压U和电流I都允许正、零、负。若换成从电流反查电压，严格递增和奇性还在吗？用±0.4安核对。

<details>
<summary>参考答案与关联</summary>

电阻固定为5欧。若I₁＜I₂而U₁≥U₂，原式就会推出I₁≥I₂，矛盾。原式中换成－U恰得－I，故反查也保持奇性。±0.4安分别对应±2伏。

定值电阻的伏安关系给出双向唯一对应，用带方向的读数可检验反查时次序和相反数关系。

`physics.ohm-test-fixed-resistor` → `math.transfer-order-and-odd-symmetry-to-an-inverse-function`

</details>

## 197. 数学 → 物理 · 把标准正弦的单调区间和对称位置反解到带参数图象

模拟位移s=3sin(2t−π/2)厘米。求从t=0开始的首个完整递增区间和随后峰顶的对称轴。t=π/3与2π/3秒的位移记录是否应相同？

<details>
<summary>参考答案与关联</summary>

内部角从−π/2增至π/2，得0≤t≤π/2。峰顶对称轴为t=π/2。两时刻关于它对称，位移均为1.5厘米，运动方向却相反。

反解相位区间可定位振动的递增时段和峰值，再用成对时刻的位移复核模型。

`math.trig-extend-sinusoid-properties-through-affine-phase` → `physics.sine-model-sampled-displacement`

</details>

## 198. 数学 → 物理 · 以正振幅和正角频率重写等价正弦相位

某振子位移为y=−2sin(−3t+π/6)厘米，t以秒计。用正振幅和正角频率改写，并判断t=0后第一次过平衡位置的时刻和方向。

<details>
<summary>参考答案与关联</summary>

由正弦奇性得y=2sin(3t−π/6)。初相为−π/6，首次到相位0时t=π/18秒，从负位移向正位移通过。

把内外负号一起处理后，相位的增加方向才清楚，可区分同样过中线时的两种运动方向。

`math.trig-normalize-negative-frequency-and-amplitude` → `physics.read-harmonic-state-and-next-event-from-phase-in-a-displacement-time-trace`

</details>

## 199. 数学 → 物理 · 约分三角表达式后保留原式禁用的输入

折射记录横轴为sin r，纵轴为sin i，拟合直线过原点，斜率1.5，i和r分别为入射角和折射角。将sin i/sin r化成1.5时对r有何限制？垂直入射的原点能单独求出这个比值吗？

<details>
<summary>参考答案与关联</summary>

要求sin r≠0。在0°至90°范围要排除r=0°。原点满足直线方程，但比值为0/0，无定义，不能单凭它确定折射率比。

用正弦坐标图求斜率时，直线方程与约分后的单点比值适用范围不同，原点必须另查。

`math.trig-preserve-domain-in-trig-cancellation` → `physics.infer-refractive-index-from-a-sine-plot-and-diagnose-offset-errors`

</details>

## 200. 数学 → 物理 · 结合内部极值与开闭端点求截段三角函数的值域

振子位置y=4+3sin t厘米，t为秒，只截取0<t≤2π/3。求此段位置范围。能否把这段记录的最大值与下界的平均数认作完整振动的平衡位置？

<details>
<summary>参考答案与关联</summary>

t=π/2时取7厘米，左端只趋近4厘米，右端高于4，故4<y≤7。完整上下限为7和1厘米，平衡位置4厘米，振幅3厘米。片段下界并非完整下端。

截段值域要比较内部峰值和端点，再分辨记录窗口是否覆盖两个极限位置，才能从图上判断振幅。

`math.trig-restricted-trig-range` → `physics.find-the-equilibrium-midline-before-measuring-harmonic-displacement-amplitude`

</details>

## 201. 物理 → 数学 · 先还原指数项的正值条件，再解平移后函数的阈值

某物体在20℃环境中温度模型为T=20+16×(1/2)ᵗ，t为非负小时数。何时首次降至22℃？有限时间可否降到19℃？模型中热量自发传向哪一侧？

<details>
<summary>参考答案与关联</summary>

等于22℃要求(1/2)ᵗ=1/8，即3小时。指数项始终为正，物体始终高于20℃，达不到19℃，热量由物体传向环境。

先识别指数项的正值限制，再比较物体与环境温度，才能同时判断阈值是否可达和传热方向。

`physics.temperature-thermal-transfer` → `math.undo-vertical-shifts-before-solving-an-exponential-level-condition`

</details>

## 202. 数学 → 物理 · 把两个平方和的积与配对和平方的差写成一个平方

纸面匀强电场的分量为(a,b)伏每米，一段位移为(x,y)米，电势差数值U=ax+by。用平方恒等式说明U²不会超过(a²+b²)(x²+y²)。当场为(3,4)、位移为(4,−3)时，求U并解释。

<details>
<summary>参考答案与关联</summary>

两式之差为(ay−bx)²≥0，等号要求ay=bx。例中U=12−12=0伏，位移与场方向垂直，尽管位移长度是5米，沿场投影仍为零。

电势差只取决于有向投影，展开平方差可说明场强与位移长度给出的上界何时能达到。

`math.use-a-cross-product-square-to-check-a-two-term-cauchy-bound` → `physics.use-a-signed-displacement-projection-to-calculate-potential-drop-in-a-uniform-field`

</details>

## 203. 物理 → 数学 · 把原函数的值域写成反函数的定义域

容器与材料合计质量m=30+2V克，V为材料体积的立方厘米数，0≤V<50。写出材料密度、反查体积的函数和它的定义域。总质量130克能否在该图上反查？

<details>
<summary>参考答案与关联</summary>

斜率给出密度2克每立方厘米，截距30克是空容器质量。V=(m−30)/2，定义域30≤m<130。130克对应被排除的50立方厘米，不能反查。

由质量体积图分清容器质量和材料密度，先求实际总质量范围，才能给反函数设定合法输入。

`physics.read-density-from-mass-versus-volume-slope-and-distinguish-an-empty-container-offset` → `math.use-the-original-range-as-the-domain-of-an-inverse-rule`

</details>

## 204. 地理 → 数学 · 只比较最长边平方与其余两边平方和判定三角形类型

比例尺1∶50000的平面图上三处标志间的直线距离分别为3、4、6厘米。换算实际直线距离，并据最长边判断三点围成哪种三角形。

<details>
<summary>参考答案与关联</summary>

每厘米表示0.5千米，三边为1.5、2、3千米。短边和大于最长边，且3²>1.5²+2²，故为钝角三角形。

先用统一比例尺把图距换为同一单位的实距，再比较最长边平方与另两边平方和，可判断站点布局中的最大角。

`geography.map-scale` → `math.vector-classify-triangle-angles-by-the-largest-side-square`

</details>

## 205. 数学 → 化学 · 由根指数与分子奇偶性核对幂图像的原点对称性

热量图以千焦为单位、吸热为正，体系与环境的有向热量数值互为相反数。为压缩大数值，备选纵轴变换为f(x)=x^(3/9)和g(x)=x^(2/3)，均先约分再取实根。体系吸收8千焦时两种变换怎样显示双方？哪种保留方向？

<details>
<summary>参考答案与关联</summary>

原读数为8和−8。f的指数约分后为1/3，实立方根给出2和−2，图像关于原点对称。g给出4和4，丢失正负。须用f才能保留吸放热方向。

体系和环境的热量符号相反，纵轴变换须对负数有定义且保持奇性，因此要检查根指数与分子奇偶性。

`math.verify-origin-symmetry-by-checking-both-signs-of-a-rational-power` → `chemistry.heat-boundary-exchange`

</details>

## 206. 数学 → 物理 · 顶点被开区间排除时，区分极值可逼近和能取到

电源模型给出电流0<I<2安，输入功率为4I瓦，内耗为I²瓦。负载功率能否达到4瓦？3瓦能否达到？

<details>
<summary>参考答案与关联</summary>

负载功率为4I−I²=4−(I−2)²瓦。I趋近2时可逼近4瓦，但取不到。I=1安时正好3瓦。

从输入扣除内耗得到负载功率，再用开区间判断理论峰值和实际工作点的区别。

`math.verify-the-equality-threshold-on-an-open-interval-with-an-excluded-vertex` → `physics.compare-how-load-changes-affect-terminal-voltage-current-and-internal-loss`

</details>

## 207. 地理 → 数学 · 用两条邻边向量的半和表示中线向量

地图比例尺1∶50000。从营地A到两站B、C的图上向量为(2,4)、(6,2)，单位厘米。两站连线中点M到A的实地直线距离是多少？说明为什么可用向量半和。

<details>
<summary>参考答案与关联</summary>

MB与MC方向相反且等长，相加抵消，因此AM向量为AB与AC向量的半和(4,3)，图上长5厘米，实际为2500米。

找两站正中的位置要平均有方向的坐标，不能平均两段路程。得到图上中线长度后才可按比例尺换算。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.write-a-median-as-half-the-sum-of-two-side-vectors`

</details>

## 208. 地理 → 数学 · 用半圈周期写全正切方程的解

从北极上方俯视的地球模型每24小时逆时针转一周。标记半径起初沿x正向，过t小时与x正向的转角为θ。写出tanθ＝1的全部角，并列出首日0≤t＜24的时刻。

<details>
<summary>参考答案与关联</summary>

θ＝45°＋180°k，k为整数。模型每小时转15°，故第3和第15小时满足，相反的两条半径在同一直线上。

把地球转动时间换成有向角，再用正切的半圈周期，能找全一次自转中方向相反而斜率相同的时刻。

`geography.gded7-upper-daily` → `math.write-all-tangent-solutions-using-a-half-turn-period`

</details>

## 209. 物理 → 数学 · 比较两式在同一输入下的高低来构造逐点最大或最小函数

模拟电源有60瓦时可用能量，输出功率上限20瓦。连续供电t小时且功率恒定，t>0。求最大可用功率随t的分段式，并报出2小时和5小时各能用多大功率。

<details>
<summary>参考答案与关联</summary>

功率同时不超过20瓦与60/t瓦，分界为3小时。0<t≤3时取20瓦，t>3时取60/t瓦。2小时为20瓦，5小时为12瓦。

能量和瞬时输出是两个独立约束，选逐点较小值才能判断不同供电时长下的可用功率。

`physics.size-a-storage-energy-window-separately-from-output-power` → `math.write-the-pointwise-minimum-or-maximum-of-two-rules-as-a-piecewise-function`

</details>

## 210. 物理 → 数学 · 从参数区间确定圆上实际走过的弧

点在圆上运动，位置为 (2cos t,2sin t)，0≤t≤π/2，时间按秒计。实际经过哪段弧？到终点时速度和加速度分别朝哪边？

<details>
<summary>参考答案与关联</summary>

从(2,0)沿逆时针走第一象限的四分之一圆，到(0,2)。终点速度沿切线向左，加速度指向圆心，向下。

完整圆方程并不说明实际走过哪一段。由参数范围和顺序确定终点，才能判断切向和向心方向。

`physics.circular-acceleration-direction` → `math.curve-distinguish-the-covered-arc-from-its-full-parametric-circle`

</details>

## 211. 物理 → 数学 · 在横坐标重复时找齐参数值并逐一核对纵坐标

两台相机已对齐时钟，小车在 0≤t≤4 秒时有 x=(t−2)²、y=3t，坐标单位为米。横坐标为1米时可能在哪？记录 (1,6) 能由同一时刻得到吗？

<details>
<summary>参考答案与关联</summary>

t=1或3秒，对应 (1,3)、(1,9)。y=6 需要 t=2，此时 x=0，所以不能把两次记录拼成 (1,6)。

同一横坐标能对应多个时刻，必须用每个时刻分别核对另一分运动。

`physics.combine-x-and-y-motion-using-the-same-time-origin-and-shared-event` → `math.curve-enumerate-all-parameters-for-a-repeated-horizontal-coordinate`

</details>

## 212. 物理 → 数学 · 由中点坐标反求动端点再代回原曲线

点光源固定在 (2,0)，平面镜沿 x 轴方向平移或上下移动，镜面始终水平。虚像坐标满足 x=2、−6≤y≤−2。设光源与虚像的中点为 (u,v)，由中点反求虚像，确定镜面高度范围。

<details>
<summary>参考答案与关联</summary>

虚像为(2u−2,2v)。代入得 u=2、−3≤v≤−1。中点在镜面上，镜面高度即 v。水平移动镜面不会改变这条高度关系。

平面镜两侧物像对称，物像连线的中点落在镜面上，虚像的坐标范围因此转化成镜面的位置条件。

`physics.mirror-virtual-image` → `math.curve-invert-a-midpoint-map-to-recover-the-moving-endpoint`

</details>

## 213. 物理 → 数学 · 将极径投影成带正负号的直角坐标

平面力大小为10牛，相对正 x 轴逆时针转120°。求直角坐标分量，用大小和象限复核。若把横分量写成正数，合力方向会怎样？

<details>
<summary>参考答案与关联</summary>

分量为(−5,5√3)牛，模长为10牛，位于第二象限。若横分量取正，方向会变成第一象限的60°。

极径投影要保留符号，分量合成时仅核对大小会漏掉朝向错误。

`physics.resolve-force-along-chosen-axes-and-check-components-recombine` → `math.curve-project-a-polar-radius-onto-signed-cartesian-axes`

</details>

## 214. 物理 → 数学 · 用两项贡献计算乘积的导数，区分常数倍和两个同时变化的因子

一段模拟用电记录给出电压 U=6+t 伏、电流 I=2−0.1t 安，0≤t≤3，时间按秒计。第2秒末功率和功率变化率各是多少？

<details>
<summary>参考答案与关联</summary>

此时 U=8、I=1.8，实际功率14.4瓦。P′=U′I+UI′，代入为1.8−0.8=1瓦每秒。只算电压的贡献会高估变化率。

实际功率来自同一时刻的电压和电流，两个读数都变时要把两项贡献相加。

`physics.compare-rated-and-actual-power-using-the-device-terminal-values` → `math.diff-apply-the-product-rule-and-check-a-case-where-multiplying-derivatives-gives-the-wrong-result`

</details>

## 215. 物理 → 数学 · 按单调分支和值域数水平线交点

沿直线运动的位置为 x=(t−2)² 米，0≤t≤5 秒。物体到过 x=0、1、9 米的位置各几次？全程位移是多少？

<details>
<summary>参考答案与关联</summary>

前段位置从4降至0，后段从0升至9。0米在2秒时只计一次，1米在1秒、3秒时共两次，9米只在5秒出现。位移为9−4=5米。

同一位置可能被多次经过，转向点只算一次。位移仍只看起点和终点。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.diff-count-level-set-solutions-by-matching-levels-to-monotone-branches-with-shared-endpoints`

</details>

## 216. 物理 → 数学 · 由切线的横轴交点算牛顿法下一步

位置模型 s=t²−5 米，求小车到达坐标原点的时刻。先从 t=2 秒处用切线估计下一步，再检查该时刻是否已精确到达。

<details>
<summary>参考答案与关联</summary>

此时 s=−1，斜率为4米每秒。切线 s=−1+4(t−2) 与横轴交于2.25秒。代回原式得0.0625米，说明这是近似值。

位置图切线等价于在当前速度下做局部匀速估计，切线过零和真实运动过零要分别核实。

`physics.position-graph-slope` → `math.diff-derive-a-newton-update-from-the-tangent-x-intercept-and-apply-it-to-a-root-estimate`

</details>

## 217. 物理 → 数学 · 求过给定点的切线时，把接触点留作未知并逐个核验

位置图 s=t² 只记录 0≤t≤4 的运动，单位为秒和米。图上哪些切线的延长线经过 (2,3)？求接触时刻与当时速度。

<details>
<summary>参考答案与关联</summary>

在 t=a 处切线为 s=2at−a²。代入得 a²−4a+3=0，a=1 或3，都在记录范围内。两直线 s=2t−1、s=6t−9 均过给定点，速度分别为2和6米每秒。

位置图上的速度属于切点时刻，不能把延长线经过的点当作接触点。

`physics.position-graph-slope` → `math.diff-find-tangents-through-an-external-point-by-solving-for-the-unknown-contact-coordinate`

</details>

## 218. 物理 → 数学 · 用给定斜率条件反求多项式参数，检查还需哪些原函数约束

小车位置用 s(t)=at²+bt+1 表示，单位为米和秒。已知 t=2 时速度为7米每秒。能唯一确定 a、b 吗？若还测得此时位置9米呢？

<details>
<summary>参考答案与关联</summary>

s′=2at+b，只有4a+b=7，无法唯一确定。位置又给出4a+2b=8，解得 b=1、a=1.5。代回位置和斜率都符合。

位置读数和图线斜率提供两种不同的约束，只有速度记录时不一定能恢复轨迹。

`physics.position-graph-slope` → `math.diff-infer-unknown-coefficients-from-derivative-constraints-without-confusing-height-and-slope-information`

</details>

## 219. 技术与工程 → 数学 · 用差函数的导数找不等式的下界

纸盒样品的材料用量模型为 A(x)=x+16/x，2≤x≤8，单位为平方分米。任务书要求用量不超过7.9平方分米。用 A(x)−8 的导数核查是否存在可行尺寸。

<details>
<summary>参考答案与关联</summary>

差函数导数为1−16/x²，在4左侧为负、右侧为正。最小差值为0，仅 x=4 取得。至少要8平方分米，现有要求下无解。

在比较方案优劣之前，要先把硬约束与所有可选尺寸下的理论下界比较。

`tech.screen-designs-by-hard-constraints-then-weigh-tradeoffs` → `math.diff-prove-a-bound-by-using-derivatives-to-locate-the-minimum-of-the-difference`

</details>

## 220. 物理 → 数学 · 判断开端点处的界是否能在定义域内取到

模拟电源可输出的总能量为12瓦时，输出上限6瓦。设备恒定功率可在 2<P≤6 瓦内选择，恰好耗尽时能运行多久？最短和最长时长都能取到吗？

<details>
<summary>参考答案与关联</summary>

时长为12/P 小时，在允许范围内递减。最短2小时可取，时长可逼近6小时却不能等于6小时，所以没有最大值。

能量决定时长表达式，功率的开放边界决定估算上限是否真的可达。

`physics.size-a-storage-energy-window-separately-from-output-power` → `math.diff-test-whether-a-bound-is-attained-when-an-endpoint-of-the-domain-is-open`

</details>

## 221. 物理 → 数学 · 用商法则求导，核对分子减法次序和分母平方

一段行程从计时开始累计的路程为 s(t)=2t+t² 米，0<t≤5，t 按秒计。从起点至 t 的平均速率如何变化？算出 t=3 时平均速率和它的变化率。

<details>
<summary>参考答案与关联</summary>

平均速率为 s/t，第3秒末为5米每秒。变化率为 (s′t−s)/t²，代入为(8×3−15)/9=1米每二次方秒。也可先化简为2+t复核。

先分清累计路程和对应时间，才能确定商法则中的分子次序，避免把平均速率当瞬时速度。

`physics.scalars-speed` → `math.diff-use-the-quotient-rule-with-the-correct-numerator-order-and-original-nonzero-denominator`

</details>

## 222. 物理 → 数学 · 按单项式总次数判断曲线方程是否为二次方程

忽略空气阻力，某平抛运动以抛出点为原点，竖直向下为正，给定 x=4t、y=5t²。消去时间后判断轨迹方程的次数。若有人改写成 xy=5x³/16，能否直接称它为原来的二次方程？

<details>
<summary>参考答案与关联</summary>

由共同时间得16y−5x²=0，最高总次数为2，实际取 x≥0。乘上 x 后最高次数为3，且在 x=0 时会放进任意 y，不再等价。

由两个分运动得到的轨迹要保留原点和时间范围，按单项式总次数和解集都能发现多乘因子的错误。

`physics.horizontal-projectile-components` → `math.distinguish-total-degree-two-from-having-two-separate-squared-variables`

</details>

## 223. 物理 → 数学 · 找全过定点且与已知直线成指定夹角的两条直线

镜面截线为 y=x，入射点在原点。光线与法线的夹角为45°。求经过原点的两条可能光路所在直线。若入射光从 (−1,0) 走向原点，反射光朝哪里？

<details>
<summary>参考答案与关联</summary>

法线为 y=−x，与它夹45°的直线是 y=0 和 x=0。入射方向向右，反射后沿 y 轴正向，仍在镜面同侧。只列有限斜率会漏掉竖直线。

反射角相对法线测量。数学上先找全两条直线，再由入射方向和镜面所在位置选定射线。

`physics.light-reflection-angle` → `math.enumerate-both-lines-through-a-point-at-a-prescribed-angle-including-vertical`

</details>

## 224. 生物 → 数学 · 用期望比较随机计分方案，同时读出负结果机会

遗传模型卡规定某性状每轮出现的概率为1/4。方案甲每轮固定得1分，乙出现时得8分，未出现扣1分。比较单轮期望和负分机会。乙连做4轮一定会出现一次该性状吗？

<details>
<summary>参考答案与关联</summary>

甲期望1分，负分概率0。乙期望为8/4−3/4=1.25分，负分概率3/4。即使各轮独立，4轮全不出现的概率仍为(3/4)⁴。

模型给出的概率可以用来加权计分，却不能指定少数几轮中的出现次数。

`biology.sex-chromosome-model-independent-events` → `math.rv-compare-a-random-score-with-a-fixed-choice-by-expected-net-score-and-disclose-the-objective`

</details>

## 225. 物理 → 数学 · 用概率加权的离均平方计算随机变量方差

同一长度的模拟读数相对标准值偏离 −1、0、2 毫米的概率依次为1/4、1/2、1/4。求平均偏差和方差。读数是否只表现为围绕零的波动？

<details>
<summary>参考答案与关联</summary>

平均偏差为0.25毫米。方差为(−1.25)²/4+(−0.25)²/2+1.75²/4=1.1875平方毫米。存在正的平均偏差，还要核查测量条件。

用带号均值描述偏移，用离均平方的加权和描述波动，两者回答不同问题。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.rv-compute-model-variance-as-a-probability-weighted-squared-distance-from-the-model-mean`

</details>

## 226. 地理 → 数学 · 用两个左尾概率的差计算任意正态区间面积

某站同一天最高与最低气温之差近似服从均值10、标准差2的正态分布，单位为摄氏度。已知标准正态左尾 Φ(−1)=0.1587、Φ(1.5)=0.9332。日较差在8至13之间的概率是多少？

<details>
<summary>参考答案与关联</summary>

两端标准化得−1与1.5，区间概率约0.9332−0.1587=0.7745。这里比较同一天的极值，不能换成年内最热月和最冷月的平均温差。

温差指标先要对齐时间尺度，随后才能标准化并将两个左尾面积相减。

`geography.temperature-variation-daily-annual-ranges` → `math.rv-estimate-a-noncentered-normal-area-by-subtracting-or-combining-standard-left-tail-probabilities`

</details>

## 227. 地理 → 数学 · 利用二阶矩条件反求分布概率，并用独立算式复核

气候统计练习把随机一日降水量 X 简化为0、2、4毫米三档。已知均值2毫米，方差2平方毫米。求三档概率，并说明能否把这些数字直接读作三个月的降水量。

<details>
<summary>参考答案与关联</summary>

二阶矩为2+2²=6。若中、高档概率为 p、q，有2p+4q=2，4p+16q=6，故三档概率为1/4、1/2、1/4。直接算离均平方得4/4+4/4=2。概率不是月累计降水量。

先分清气候图中降水量的统计时段和单位，才能用日数据的均值、方差反推概率。

`geography.climate-graph-months` → `math.rv-infer-a-missing-weight-or-check-a-reported-distribution-with-a-second-moment-constraint`

</details>

## 228. 体育与健康 → 数学 · 将正态阈值换成离均值的标准差倍数

两场跳远的有效成绩分别近似正态。甲场均值5.8米、标准差0.2米，乙场均值6米、标准差0.1米。甲场6.1米和乙场6.2米各高出本场均值几个标准差？无效试跳能否记成0米并入？

<details>
<summary>参考答案与关联</summary>

甲场为(6.1−5.8)/0.2=1.5，乙场为(6.2−6)/0.1=2。乙在本场的相对位置更高。无效试跳应按判罚单列，不能伪作有效丈量值。

比较不同场次的相对表现之前，先核查有效试次和丈量口径，再统一到标准差尺度。

`pe.senior-long-jump-module-3-review` → `math.rv-standardize-a-normal-threshold-and-compare-relative-positions-on-a-common-scale`

</details>

## 229. 地理 → 数学 · 用带符号的线性换算直接变换数学期望

在同一海拔基准下随机选测点，海拔 X 的期望为760米。若以海拔1000米的平台为基准，定义向下为正的带号高差 D，求其期望。能据此说所有点都低于平台吗？

<details>
<summary>参考答案与关联</summary>

D=1000−X，期望为1000−760=240米。平均为正不能排除某些点高于平台。

先定高差基准和正方向，再按带负号的线性关系变换期望。

`geography.relative-elevation-from-common-sea-level-datum` → `math.rv-transform-expectation-with-a-signed-scale-and-a-shift-without-changing-the-underlying-probabilities`

</details>

## 230. 地理 → 数学 · 利用两端式子的对称性求等差中项

同一坡面的三个测站纬度相近，海拔每站升高300米。给定模型为气温随海拔等量递减，低站18℃、高站14.4℃。用首尾对称关系求中站温度。若中站位于另一纬度带，还能仅凭这两项记录照搬吗？

<details>
<summary>参考答案与关联</summary>

模型下中站是等差中项，2T=18+14.4，得16.2℃。跨纬度带后还要检查影响气温的其他条件，不能只把差异归给海拔。

在纬度等条件相近且降温率固定时，等高差才对应等温差。

`geography.tropical-altitude-temperature` → `math.seq-cancel-symmetric-terms-in-an-arithmetic-mean-of-two-expressions`

</details>

## 231. 物理 → 数学 · 从绝对值式的零点两侧找最小项

校准记录中，参考长度为10.4厘米，编号 n 的读数为 8+0.7n 厘米，n 从1到6。哪次绝对偏差最小？能否单凭最接近的一次说全部读数都可靠？

<details>
<summary>参考答案与关联</summary>

偏差为绝对值 |0.7n−2.4|，零点在3与4之间。第3次差0.3厘米，第4次差0.4厘米，两侧更远，故选第3次。其余记录仍有明显变化，不能只报最接近的一次。

找出与标准值最接近的单项后，还要查看整组读数，区分个别吻合与整体稳定。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.seq-find-the-positive-integer-indices-nearest-an-absolute-value-zero`

</details>

## 232. 艺术 → 数学 · 从第一层实际计入的三角形开始求面积和

海报用一块面积64平方厘米的三角形作定位底稿，不涂色。从第一层起每层新增一个互不重叠的相似色块，边长为上一层的一半。前三层共涂多大面积？怎样用具体画面说明重复中有变化？

<details>
<summary>参考答案与关联</summary>

面积按四分之一递减，首次涂色是16平方厘米，随后为4和1，共21平方厘米。可指出三个色块轮廓相同而大小逐层缩小，不把底稿算成第一块。

数清画面上真正重复的单元，能确定数列首项，也能给出支持视觉判断的具体证据。

`arts.compare-formal-choices-and-give-evidence-for-an-art-critique` → `math.seq-index-an-infinite-midpoint-triangle-sum-from-the-first-included-layer`

</details>

## 233. 信息科技 → 数学 · 从末项下标还原起步时求和的实际项数

程序遍历编号0到12的记录，只有编号为3、5、7、9、11的五次采样有效。每次的值是编号的2倍。写出筛选后的求和项数和平均值，说明为什么不能拿11当除数。

<details>
<summary>参考答案与关联</summary>

首项下标3、步长2、末项下标11，项数为(11−3)/2+1=5。和为6+10+14+18+22=70，平均14。程序应在通过筛选时同时累加和计数，末项编号不是计数。

从采样下标恢复实际项数，可以独立核对筛选程序的计数器。

`it.senior-implement-a-filtered-accumulator-from-a-data-rule` → `math.seq-match-expanded-endpoints-to-the-base-case-of-a-shifted-sum`

</details>

## 234. 信息科技 → 数学 · 把根式方程改写成带平移的倒数迭代

要用循环估算 √5，令 x=√5−2。由 (x+2)²=5 改写成 x=1/(x+4)。从 x=0 开始做两次更新，输出 √5 的估计值。若程序在计数器等于2时仍先更新再退出，会多算几次？计数器初值0，每次更新后加1。

<details>
<summary>参考答案与关联</summary>

展开得 x²+4x=1，正根满足所给迭代式。两次依次为1/4、4/17，输出2+4/17=38/17。应在计数器小于2时才更新，否则会多一次。

把方程变成可重复执行的更新规则，还要按计数器检查循环边界和输出时的平移量。

`it.senior-translate-and-check-a-bounded-algorithm` → `math.seq-rearrange-a-positive-root-equation-as-one-plus-a-reciprocal-and-iterate`

</details>

## 235. 技术与工程 → 数学 · 用两个法向量的数量积求垂直条件中的未知系数

零件俯视图里，两条槽的中心线为 2x+y=5、x+ky=3。图纸要求两槽在俯视投影中垂直。k 应是多少？仅凭此图能否确定槽深？

<details>
<summary>参考答案与关联</summary>

法向量为(2,1)、(1,k)，点积2+k为0，得 k=−2。俯视图只能确认投影夹角，深度还要查尺寸标注或剖视图。

先选能显示夹角的视图，再用法向量检验垂直要求。平面投影无法独立回答深度问题。

`tech.choose-and-read-a-view-for-the-information-to-be-built` → `math.solve-for-a-line-coefficient-by-making-two-normals-orthogonal`

</details>

## 236. 技术与工程 → 数学 · 判断一次测量能否代表整条直线到平面的距离

模型图以 z=0 表示底板。一根直杆的轴线过 (0,0,5)，俯视投影沿 x 轴。能凭这个点就说整根轴线离底板5厘米吗？若侧面尺寸注明另一端为 (8,0,7) 呢？坐标单位为厘米。

<details>
<summary>参考答案与关联</summary>

俯视投影未显示高度变化。由另一端可得方向 (8,0,2)，与底板法向 (0,0,1) 点积为2，故不平行。杆端离板分别为5和7厘米，一次测量不代表全杆。

选择能呈现高度变化的尺寸视图，才有依据判断直线是否与平面等距。

`tech.choose-and-read-a-view-for-the-information-to-be-built` → `math.svec-check-when-one-sample-represents-a-whole-line-to-plane-clearance`

</details>

## 237. 物理 → 数学 · 用两个面内非共线方向求平面的非零法向量

线圈平面内有两个方向 (1,0,1)、(0,1,1)。求一条非零法向量并验算。若匀强磁场沿 (1,1,−1)，线圈面积为 S，磁感应强度大小为 B，磁通量的绝对值是多少？

<details>
<summary>参考答案与关联</summary>

设法向量为 (a,b,c)，有 a+c=b+c=0。取 c=−1 得 (1,1,−1)，与两方向点积均为0。磁场沿法线，磁通量绝对值为 BS。

磁通量计算使用场与面积法线的夹角，先由面内两个独立方向确定法线，才能判断投影。

`physics.magnetic-flux-oriented-area` → `math.svec-compute-a-plane-normal-by-solving-two-independent-orthogonality-equations`

</details>

## 238. 技术与工程 → 数学 · 用异面面对角线的垂直条件反求箱高

透明模型箱底面为6厘米×4厘米，高为 h 厘米。正面一条对角线从左下到右上，背面一条从左上到右下。底面长边沿 x 轴，高沿 z 轴。装配图要求两条异面线方向垂直。求高度，并说明正视图中交叉是否代表两线相接。

<details>
<summary>参考答案与关联</summary>

方向向量可取 (6,0,h) 与 (6,0,−h)，点积36−h²=0，故 h=6。正视图压掉了前后4厘米的距离，投影相交不表示实体相接。

先用俯视和正视图区分所在平面，再从实际尺寸写方向，才能检查空间垂直。

`tech.choose-and-read-a-view-for-the-information-to-be-built` → `math.svec-determine-a-box-height-by-cancelling-face-diagonal-products`

</details>

## 239. 物理 → 数学 · 换起点后重写三角形重心的位置向量

均匀三角形薄片的顶点为 A(1,1)、B(7,1)、C(1,4)，重心是三顶点坐标的平均。第一次悬挂所得铅垂线为 x=3。改以 B 为原点写出重心向量。只凭这一次悬挂能独立验证位置吗？

<details>
<summary>参考答案与关联</summary>

原重心为(3,2)，以 B 为起点的向量为(−4,1)，也等于向量 BA 与 BC 之和的三分之一。一次悬挂只能验证重心在一条直线上，还需另一条不平行的铅垂线。

改换坐标起点时要把几何预测与实测直线放在同一坐标系中，再看实验能否唯一定位重心。

`physics.test-center-of-gravity-with-two-suspensions` → `math.svec-rewrite-a-triangle-centroid-displacement-when-moving-the-origin-to-a-vertex`

</details>

## 240. 技术与工程 → 数学 · 用区间中心和宽度解释连续均匀分布的均值与方差

模拟传感器读数误差均匀分布在 [−1,3] 毫米内。标定时读数统一减去1毫米。用区间宽度平方除以12求修正前后方差，再说明还需独立检验什么。

<details>
<summary>参考答案与关联</summary>

均值从1毫米变成0，区间移至 [−2,2]，方差均为16/12平方毫米。要用未参与标定的参考点比较读数与真实值，核对偏移是否消除、剩余波动是否达标。

校正均值不会缩小误差区间，标定后的独立检验要同时看偏差和波动。

`tech.verify-a-sensor-with-known-inputs-and-repeat-observations` → `math.elective-calculate-uniform-distribution-mean-and-variance-by-tracking-shifts-and-scales`

</details>

## 241. 化学 → 数学 · 用顶点、棱和面计数核对球面型多面体在细分下的欧拉示性数

立方晶胞示意图只在八个顶点画粒子。制图时把一条棱从中点分段，又在一个未改动的面上加一条对角线。核对 V−E+F，并说明每胞粒子数会不会因此增加。

<details>
<summary>参考答案与关联</summary>

原来8−12+6=2。分段后9−13+6=2，分面后9−14+7=2。新增点只是绘图标记，没有新增粒子。实际顶点粒子仍按8×1/8计为1个。

图形细分改变顶点和棱的计数，晶胞粒子数则取决于实际粒子的位置与共享份额。

`chemistry.count-effective-crystal-unit-cell-particles-with-vertex-edge-face-and-interior-sharing` → `math.elective-check-the-euler-characteristic-of-a-sphere-like-polyhedral-surface-under-edge-subdivision`

</details>

## 242. 体育与健康 → 数学 · 按同项成绩的单位、样本和波动比较运动表现

同场同规则的跳远有效成绩，甲为4.10、4.20、4.30米，乙为418、420、422厘米。另有一次乙踩线判无效。比较有效成绩的均值和极差，能否说乙最好一跳更远？

<details>
<summary>参考答案与关联</summary>

换成厘米后两人均值都是420，甲极差20，乙极差4。乙在这三次更稳定，但最好一跳422厘米短于甲的430厘米。无效试次单列。

先统一项目、单位和判罚口径，再分开回答平均水平、波动和最佳表现。

`pe.senior-long-jump-module-3-review` → `math.elective-compare-like-for-like-repeated-sports-results-and-their-spread`

</details>

## 243. 语文 → 数学 · 固定对象和措辞后区分排中律与矛盾律

校刊讨论同一份稿件在今天中午是否“已提交”。甲说“已提交或未提交”，乙说“不能既已提交又未提交”，丙说“既已提交又未通过审核”。甲乙各用什么规律？丙有矛盾吗？

<details>
<summary>参考答案与关联</summary>

甲用排中律，乙用矛盾律。丙没有矛盾，通过审核与提交是不同事件。若把未通过审核换成未提交，就偷换了判断内容。

先把对象、时刻和谓词固定，才能区分互相否定的判断与措辞相近的两个概念。

`chinese.keep-one-referent-to-detect-equivocation` → `math.elective-distinguish-the-law-of-excluded-middle-from-the-law-of-noncontradiction-by-making-the-statement-precise`

</details>

## 244. 物理 → 数学 · 把三元方程组的所有解写为一个特解加齐次方向

平面模型中三股力分别为 (x,0)、(0,y)、(z,z) 牛，另有固定力 (−6,−4) 牛。物体保持静止。写出所有实数解，若 x、y、z 均表示沿指定方向的非负分量，还要加什么限制？

<details>
<summary>参考答案与关联</summary>

两方向平衡给出 x+z=6、y+z=4。取特解 (6,4,0)，齐次方向为(−1,−1,1)，所有解为 (6,4,0)+t(−1,−1,1)。两式中的 t 均抵消。非负要求0≤t≤4。

分别沿两个方向列平衡条件，能看出三项未知分量还保留一个自由度。

`physics.check-concurrent-force-equilibrium-by-two-independent-component-sums` → `math.elective-separate-a-particular-solution-from-the-kernel-directions`

</details>

## 245. 物理 → 数学 · 先检查系数行列式，再用克拉默法则替换对应列

平面受力图中三股力的分量以牛为单位，分别为 (x,x)、(y,−y) 和 (−8,−2)。物体静止，用克拉默法则求 x、y。

<details>
<summary>参考答案与关联</summary>

按两个方向列 x+y=8、x−y=2。系数行列式为−2，替换第一列得−10，替换第二列得−6，所以 x=5、y=3。两方向相加均为0。

平衡条件给出两行方程。按未知量替换整列前，还要核实两个方向的方程足以唯一确定解。

`physics.check-concurrent-force-equilibrium-by-two-independent-component-sums` → `math.elective-solve-square-linear-systems-with-cramer-determinants-when-the-system-determinant-is-nonzero`

</details>

## 246. 艺术 → 数学 · 对照上下两行图案，区分单独反射与沿带轴的滑动反射

无限长花边上排的向上箭头位于 (2k,1)，下排同色向下箭头位于 (2k+1,−1)，k 为整数。关于横轴反射能否完全重合？若反射后向右平移1格呢？连续做两次后怎样？

<details>
<summary>参考答案与关联</summary>

单独反射的横坐标奇偶不合。反射后右移1格，上排落在下排，下排落在下一组上排。做两次相当于右移2格。

看似均衡的两行未必有水平镜轴，要逐个核对位置，才能发现错位形成的滑动反射。

`arts.senior-distinguish-reflection-from-perceived-visual-balance` → `math.elective-test-a-frieze-glide-reflection-by-composing-a-flip-and-a-half-period-shift`

</details>

## 247. 艺术 → 数学 · 检验带饰的最短平移周期与反射对称

带饰每隔1厘米放一枚竖直箭头，依次为红上、蓝下、红上、蓝下，无限重复。最短平移周期是多少？过红箭头中心的竖直轴和带饰水平中线，哪些是镜轴？套在周长9厘米的圆筒上能否无缝衔接？

<details>
<summary>参考答案与关联</summary>

周期2厘米。竖直轴反射保持颜色与朝向，水平中线反射使箭头上下翻转，不符合。9不是2的整数倍，原间距下接缝会破坏交替。

环绕设计的重复单元要同时保留形状、色彩和朝向，接缝长度必须容纳整周期。

`arts.senior-adapt-decorative-spacing-to-a-curved-container` → `math.elective-test-a-repeated-frieze-by-its-shortest-preserving-translation`

</details>

## 248. 技术与工程 → 数学 · 沿两条异面直线的共同法向计算最短距离

装配图用毫米标注两条无限延伸的中心线，分别过 (0,0,0)、(1,2,6)，方向为 (1,0,0)、(1,1,0)。装配要求最短轴距至少6.2毫米。可用两标注点的直线距离验收吗？

<details>
<summary>参考答案与关联</summary>

不可以。方向外积为 (0,0,1)，连接向量在单位公法向上的投影绝对值为6毫米，低于要求。两标注点相距√41毫米，会给出错误的合格判断。

装配门槛约束的是最小距离，任取两点计算长度会掩盖最靠近处的不足。

`tech.improve-assembly-and-manufacture-with-explicit-acceptance-criteria` → `math.elective-use-a-common-normal-for-the-distance-between-skew-lines`

</details>

## 249. 艺术 → 数学 · 分别读取两个坐标方向的伸缩倍数

把海报上以中心为原点的坐标左乘对角矩阵 diag(2,3)，原点右上方一处标记为 (4,2)。新坐标是多少？横向和纵向各长4厘米的标志还能保持原比例吗？

<details>
<summary>参考答案与关联</summary>

标记变成(8,6)。水平方向放大2倍，竖直方向放大3倍，标志由4×4变为8×12，比例改变。

布局比较要选用相同测点，分开核对两个方向的倍数才能判断是否等比。

`arts.senior-use-proportion-as-a-measurable-design-choice` → `math.infer-axis-stretch-factors-from-a-diagonal-planar-map`

</details>

## 250. 地理 → 数学 · 从矩阵符号判定绕原点的转向

一张地图原来上北右东，以原点为中心，把图上列向量左乘矩阵 [[0,−1],[1,0]]。原来点 (3,1) 变到哪里？指北箭头原向 (0,1)，旋转后哪边是东？

<details>
<summary>参考答案与关联</summary>

点变为(−1,3)，指北箭头变为(−1,0)，说明图面逆时针转90°。原东方向(1,0)变为(0,1)，现在图面上方是东。

把地点和指北箭头放进同一个旋转变换，就不会把纸面上方固定当作北方。

`geography.map-orientation-arrow` → `math.read-counterclockwise-planar-rotation-from-its-two-by-two-matrix`

</details>
