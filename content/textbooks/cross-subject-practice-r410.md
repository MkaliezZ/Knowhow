# R410 九科练习 · 九至十二年级数学的跨科应用

先独立作答，再展开核对。箭头从用到的方法指向应用它的知识点。题中记录用于练习，不能替代实验、听力或实地考查。

## 1. 物理 → 数学 · 用两次平行四边形合成解释平行六面体的体对角线

从同一顶点出发的三条棱向量分别为（2，0，0）、（1，2，0）、（0，1，2）。用它们表示三个力，分两次画平行四边形求合力，并检查大小是否超过各力大小之和。

<details>
<summary>参考答案与关联</summary>

前两力合成（3，2，0），再与第三力合成体对角线（3，3，2）。合力大小为根号22，小于2加2倍根号5。

把一个面的对角线作为第二次合成的邻边，可以用力的三角不等式检查空间合成结果。

`physics.bound-and-solve-a-resultant-from-vector-angle-and-component-information` → `math.svec-construct-a-spatial-diagonal-with-the-parallelepiped-sum-rule`

</details>

## 2. 物理 → 数学 · 由空间闭合条件反求跨层路线的漏记位移

机器人从原点出发，三段已记位移依次为（2，1，0）、（0，3，2）、（负1，0，负1）米，漏了一段后恰回原点。补记并说明路程能否为零。

<details>
<summary>参考答案与关联</summary>

已记合位移为（1，4，1），漏记（负1，负4，负1）米。起终点相同使位移为零，但实际移动过，路程为正。

位移只由端点确定，闭合时各坐标增量分别抵消，走过的长度则不能抵消。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.svec-locate-the-missing-leg-of-a-three-dimensional-loop-in-a-parallel-plane`

</details>

## 3. 物理 → 数学 · 在斜基底中按能单独定系数的分量逐层求解三维坐标

三个场源在同一点贡献的电场分别是（1，0，0）、（1，1，0）、（0，1，1）的未知倍数，合场为（5，6，2）。按分量逆推各倍数。

<details>
<summary>参考答案与关联</summary>

第三分量只来自末项，末项系数为2。第二项系数为6减2得4，第一项系数为5减4得1。三项相加还原合场。

用电场叠加逐个列分量式，能从只有一个未知量的方向开始还原斜基底系数。

`physics.electric-field-vector-superposition` → `math.svec-recover-spatial-coefficients-in-a-nonorthogonal-basis-from-a-triangular-system`

</details>

## 4. 物理 → 数学 · 用线性代入追踪只更换一个空间基向量时的系数变化

位移记为2a加3b减c。换用a、b和d，其中d等于c加a。有人保持原三个系数，说物体没有移动就不用改。请复核。

<details>
<summary>参考答案与关联</summary>

c等于d减a，代入得3a加3b减d。若沿用原数会少一个a。端点不变，但表示同一位移的系数可变。

区分实际位移与坐标记录后，替换基向量时可用同一端点检验新表示。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.svec-track-which-spatial-basis-coordinates-survive-a-single-basis-vector-change`

</details>

## 5. 物理 → 数学 · 用一点与两个不共线方向写平面的参数表示

水平平台经过（1，2，3），允许沿（1，1，0）和（1，负1，0）方向移动。写出任意可达点，判断竖直支持力对任意一次直线移动是否做功。

<details>
<summary>参考答案与关联</summary>

可达点为（1加s加t，2加s减t，3），其中s和t为实数。两方向不共线，张成整个平台，所有位移竖直分量为零，支持力不做功。

用两个独立方向表示平面内全部位移，可以一次检验力与各位移是否垂直。

`physics.work-aligned-force` → `math.svec-represent-a-spatial-plane-with-two-independent-directions-from-an-anchor`

</details>

## 6. 语文 → 数学 · 判断已知点、方向、截距或距离是否足以唯一确定平面直线

有人说“直线离原点2个单位，就足以确定这条直线”。列出两个例子检验，并给出另一组能唯一确定直线的条件。

<details>
<summary>参考答案与关联</summary>

x等于2和x等于负2都符合，距离条件不充分。规定经过（2，0）且平行于纵轴，则只有x等于2。

用符合前提而结论不同的例子，可以把一项限制与一组充分条件区分开。

`chinese.preserve-conditional-direction-in-a-complex-sentence` → `math.analytic-recognize-when-position-and-direction-data-determine-exactly-one-planar-line`

</details>

## 7. 语文 → 数学 · 对圆的一般式同时配两个平方，并把退化点与空集区分开

展板写“x²加y²减4x加6y加k等于0总是圆”。改写成带完整范围的说明。

<details>
<summary>参考答案与关联</summary>

配方得（x减2）²加（y加3）²等于13减k。k小于13时为圆，等于13时只有点（2，负3），大于13时没有实点。

将全称词换成明确的参数范围，读者就能分辨圆、单点与空集。

`chinese.argument-qualifier-strength` → `math.analytic-complete-two-squares-in-a-circle-equation-and-classify-the-zero-radius-and-empty-cases`

</details>

## 8. 地理 → 数学 · 将直线参数式代入圆方程，用实根数判断公共点并代回求坐标

地面调查沿直线（t，3）行进，坐标单位为千米。遥感图圈出x²加y²不大于25的区域。求进出点，说明怎样核对实际边界。

<details>
<summary>参考答案与关联</summary>

代入边界得t²等于16，故两端为（负4，3）、（4，3）。可在边界两侧选地面样点，利用卫星定位比对影像分类。

计算路线与影像边界的交点能指导样点布置，实地定位才能核实制图结果。

`geography.geospatial-tools-rs-gnss-gis-roles-and-limits` → `math.analytic-substitute-a-line-parameter-into-a-circle-and-match-distinct-roots-to-geometric-points`

</details>

## 9. 语文 → 数学 · 解释线圆判别式的符号为何与平方半径减垂距平方相同

报告从“判别式大于零”直接跳到“圆心到路线的距离小于半径”。设直线为y等于mx加b，圆心为原点、半径为r，补上推理。

<details>
<summary>参考答案与关联</summary>

代入圆方程得系数依次为1加m²、2mb、b²减r²。判别式为4倍的（1加m²）乘（r²减d²），其中d²等于b²除以（1加m²）。前两因子为正，所以d小于r。

在论据与结论之间补出恒正因子，能说明代数判别和几何判别为何等价。

`chinese.explain-example-by-contrast` → `math.analytic-derive-the-line-circle-discriminant-threshold-from-perpendicular-and-along-line-components`

</details>

## 10. 地理 → 数学 · 用圆心垂足作为弦中点，沿单位线方向向两侧恢复弦端点

图中圆心为原点，半径5厘米，公路中心线为y等于4厘米。图上1厘米代表200米，求路段在圆内的两个端点及实长。

<details>
<summary>参考答案与关联</summary>

垂足（0，4）是弦中点，半弦长3厘米。沿单位向量（1，0）向两边各走3厘米，端点为（负3，4）和（3，4）。实长1200米。

由垂距先恢复图上弦长，再按比例尺换算，能避免把到道路的距离当成路段长度。

`geography.map-scale` → `math.analytic-recover-line-circle-chord-endpoints-from-the-foot-and-the-unit-line-direction`

</details>

## 11. 地理 → 数学 · 用离心率和一项长度观测逆推椭圆的两个半轴

一颗卫星沿以行星为一个焦点的椭圆轨道运行，离心率为0.6，近端到行星中心距离4000千米。求两半轴，并说明这里描述的是哪一级绕行。

<details>
<summary>参考答案与关联</summary>

近端距离为长半轴乘0.4，长半轴为10000千米，半焦距6000千米，短半轴8000千米。所给轨道是卫星绕行星的轨道。

先认清绕行中心位于焦点，才能把观测距离换成半轴与半焦距之差。

`geography.celestial-systems-scale-and-orbital-evidence` → `math.conic-recover-ellipse-semiaxes-from-a-given-eccentricity-and-a-length-measurement`

</details>

## 12. 地理 → 数学 · 用拟合椭圆求开口在指定横向位置的净空

社区调查把拱门上缘拟合为椭圆上半部，水平半轴5米，竖直半轴4米，地面经过中心。中心两侧各3米处的高度能否容下宽6米高3.3米的居中矩形画板？

<details>
<summary>参考答案与关联</summary>

两边缘净高均为4乘根号（1减9除以25），即3.2米。比画板低0.1米，模型下不能通过。应实测边缘并检查拟合误差。

把调查图上的开口换成指定横坐标处的高度，比单查拱顶更能判断实际通行空间。

`geography.china-local-environment-survey-sampling-and-action-evidence` → `math.conic-compute-vertical-clearance-inside-a-fitted-elliptical-opening-at-a-specified-offset`

</details>

## 13. 语文 → 数学 · 用离心率比较同向双曲线的开口形态，并保持对尺度的独立

有人说“横轴双曲线离心率越大，两顶点相距就越远”。甲的实半轴为4、虚半轴为3，乙分别为1和2。用数据反驳并说明哪个量能比较开口。

<details>
<summary>参考答案与关联</summary>

甲离心率为1.25，乙为根号5，但顶点距离从8降到2。乙的渐近线斜率绝对值为2，大于甲的0.75，开口更宽。

用尺度减小而形状参数增大的反例，可以检验有关形状与实际长度的混合判断。

`chinese.set-a-research-conclusion-beside-a-competing-explanation` → `math.conic-compare-hyperbola-opening-shape-by-eccentricity-without-confusing-axis-orientation`

</details>

## 14. 英语 → 数学 · 把同中心轴平行的椭圆和双曲线联立成两个坐标平方的方程

英文提示写着“First solve for the squares. Only then restore the signs.”求椭圆x²除以8加y²除以4等于1与双曲线x²除以3减y²除以3等于1的交点，说明第二步为何不能省。

<details>
<summary>参考答案与关联</summary>

得x²加2y²等于8，x²减y²等于3，所以y²为三分之五，x²为三分之十四。两坐标各可取正负平方根，独立组合共四点。

识别first和only-then所规定的顺序，能避免把平方变量的唯一解误当成唯一交点。

`english.procedure-sequence-dependencies` → `math.conic-solve-an-ellipse-hyperbola-intersection-by-treating-the-two-squared-coordinates-as-unknowns`

</details>

## 15. 语文 → 数学 · 用两项的间隔指数解公比，按偶次和奇次区分符号信息

实等比数列第一项为2，第三项为8。能推出公比一定为2吗？若第四项另记为负16呢？

<details>
<summary>参考答案与关联</summary>

前两条证据仅给出公比平方为4，公比可正可负。第四项给出公比立方为负8，此时只能是负2。

逐条说明证据排除了哪种可能，能看清偶数次幂丢失的符号信息怎样被奇数次幂补回。

`chinese.match-deductive-inductive-and-analogical-inferences-to-their-claims` → `math.seq-infer-a-geometric-ratio-from-separated-terms-and-classify-even-and-odd-power-ambiguity`

</details>

## 16. 语文 → 数学 · 插入等比中项时检验端点符号及实数平方根的两个候选

审核断言“首尾两个非零实数同号，就能唯一确定夹在中间的实等比中项”。分别取端点2和8、2和负8检验。

<details>
<summary>参考答案与关联</summary>

中项平方等于端点乘积。第一组得到4和负4两种，第二组没有实数解。非零端点同号是实中项存在的充要条件，但不保证唯一。

把存在和唯一两个结论分开，可以准确评价条件能支持哪一步推理。

`chinese.preserve-conditional-direction-in-a-complex-sentence` → `math.seq-insert-real-geometric-means-and-check-the-sign-and-nonzero-conditions`

</details>

## 17. 生物 → 数学 · 用有限等比和区分首次命中恰在某轮与指定轮数内已经命中

模拟抽签每轮独立，成功概率四分之一。首次成功恰在第三轮与前三轮至少成功一次的概率各是多少？能否据此断言四轮内一定成功？

<details>
<summary>参考答案与关联</summary>

前者为四分之三的平方乘四分之一，即9/64。后者为1/4加3/16加9/64，即37/64。四轮全失仍有正概率。

逐项列出首次成功的互斥情形，能把概率模型与某一次必然出现的结果区分开。

`biology.sex-chromosome-model-independent-events` → `math.seq-use-a-finite-geometric-sum-to-compare-first-hit-by-a-deadline-and-first-hit-at-an-exact-trial`

</details>

## 18. 物理 → 数学 · 记清正弦和余弦的导数符号，并识别弧度规定

匀速圆周运动位置为（3cos2t，3sin2t）米，角用弧度。写出速度和起始加速度，说明弧度约定的作用。

<details>
<summary>参考答案与关联</summary>

速度为（负6sin2t，6cos2t）米每秒。起始加速度为（负12，0）米每二次方秒，指向圆心。正余弦的标准求导公式以弧度为自变量，用度数要另乘换算因子。

利用向心加速度方向可以核对正余弦导数符号和角速度因子。

`physics.circular-acceleration-direction` → `math.diff-differentiate-sine-and-cosine-with-a-radian-input-and-separate-their-sign-patterns`

</details>

## 19. 物理 → 数学 · 从导数因式重数判断零点两侧是否变号

直线运动的位置导数为（t减1）²乘（t减3），观察0至4秒。何时瞬时速度为零，何时真正掉头？

<details>
<summary>参考答案与关联</summary>

1秒和3秒均为零。1秒处是偶重根，前后速度均负。3秒处是单根，速度由负转正，仅此处掉头。

位置曲线的水平切线说明瞬时速度为零，根的重数有助于判断运动方向是否改变。

`physics.position-graph-slope` → `math.diff-use-factor-multiplicity-to-check-whether-the-derivative-crosses-zero-or-only-touches-zero`

</details>

## 20. 物理 → 数学 · 区分孤立水平切线和整段常值

甲的位置为（t减2）³，乙在1至3秒的位置恒为5。二者在2秒时的切线都水平，能说二者在这段时间都静止吗？

<details>
<summary>参考答案与关联</summary>

不能。甲的导数为3乘（t减2）²，只在2秒为零，1秒到3秒位置从负1变为1。乙整段斜率为零，位置不变。

将瞬时斜率与区间内的位置变化对照，能分辨短暂停顿和整段静止。

`physics.position-graph-slope` → `math.diff-distinguish-strict-increase-through-isolated-horizontal-points-from-a-constant-interval`

</details>

## 21. 物理 → 数学 · 用二次导函数的最小值限定三次函数的单调参数

某车在0至4秒的位置模型为t³减6t²加kt。要让路程等于向正方向的位移，k至少多大？

<details>
<summary>参考答案与关联</summary>

导数为3乘（t减2）²加k减12。最小值在2秒取得，k至少为12才不会出现负速度区间。

直线运动没有反向路段时路程才等于正向位移，导数的最小值可检查整个时段。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.diff-find-a-parameter-range-for-a-cubic-to-be-increasing-by-checking-the-minimum-of-its-derivative`

</details>

## 22. 语文 → 数学 · 用差函数的导数找不等式的下界

测试模型的能耗指标为x加4除以x，其中x为正。只试了x取1、2、4，得到5、4、5。能否由试验直接断言全域下界为4？补出证明。

<details>
<summary>参考答案与关联</summary>

三次试验仅支持三个测点。取差函数x加4除以x再减4，导数为1减4除以x²，先负后正，x为2时最小值为零。故原式下界为4。

把实测结论与模型证明分别写清，能说明样本最小值何时才可推广到全域。

`chinese.write-an-experiment-report-with-conditions-and-a-supported-claim` → `math.diff-prove-a-bound-by-using-derivatives-to-locate-the-minimum-of-the-difference`

</details>

## 23. 物理 → 数学 · 跟踪参数让驻点进入或离开固定区间

位置曲线为（t减a）²，只记录0至5秒。讨论a变化时最低位置出现在哪一刻。

<details>
<summary>参考答案与关联</summary>

导数为2乘（t减a）。a小于零时取0秒，a在0至5之间含端点时取a秒，大于5时取5秒。

位置图的水平切点若落在观测时段外，记录中的极值就要从端点判断。

`physics.position-graph-slope` → `math.diff-track-a-moving-cubic-critical-point-against-the-boundaries-of-a-fixed-interval`

</details>

## 24. 语文 → 数学 · 从各条边的正长度得到剪角盒体积的定义域

长30厘米宽18厘米的纸板四角各剪边长x的正方形折成盒子。摘要称“只要x为正即可”。写出体积并修订条件。

<details>
<summary>参考答案与关联</summary>

体积为x乘（30减2x）乘（18减2x）。三个长度都要为正，因此x大于0且小于9厘米。等于9时底宽为零。

摘要必须保留使实体能够形成的条件，不能只记录剪角边长本身的符号。

`chinese.summarize-a-main-claim-with-its-qualification` → `math.diff-derive-the-physical-input-domain-of-an-open-box-volume-model-from-every-positive-dimension`

</details>

## 25. 地理 → 数学 · 在抛物线限高里优化矩形面积

调查中拱廊上缘按y等于12减x²建模，地面为横轴，单位米。求居中的矩形展架在此模型下的最大正面面积。

<details>
<summary>参考答案与关联</summary>

设半宽x，高至多12减x²。面积上限24x减2x³，导数24减6x²，在正半宽2米处由正变负。宽4米、高8米，最大32平方米。现场还要复测实际开口。

用调查获得的剖面图约束边缘高度，能同时考虑宽度和高度对可用面积的影响。

`geography.china-local-environment-survey-sampling-and-action-evidence` → `math.diff-maximize-the-area-of-a-symmetric-rectangle-under-a-parabolic-height-constraint`

</details>

## 26. 地理 → 数学 · 比较边际收益与边际成本以优化净收益

某模拟林区年补给量为6个单位。年取用量x在0到6之间，收益为14x减x²，成本为4x。求净收益最大时的取用量，并核对补给限制。

<details>
<summary>参考答案与关联</summary>

净收益导数为14减2x再减4，x为5时由正变负。此时净收益25，取用量低于年补给上限6。

先用补给量限定可行区间，再对比边际收益与边际成本，能避免只看短期产出。

`geography.renewable-stock-vs-flow` → `math.diff-optimize-net-benefit-by-locating-where-the-marginal-benefit-and-marginal-cost-cross`

</details>

## 27. 生物 → 数学 · 用总体概率反求一支未知参数并核对可行范围

在一批种子的模拟档案中，甲来源占六成，乙占四成。已知甲发芽率80%，随机抽到发芽记录的总体概率为72%。推算乙的发芽率。若有人把总体写为95%，合理吗？

<details>
<summary>参考答案与关联</summary>

由0.6乘0.8加0.4乘p等于0.72，得p为0.6。若改成0.95则p为1.175，超过1，不可行。

按来源比例合成同批发芽记录的总体频率，能检验倒推出的分组结果是否合法。

`biology.germination-vigor-sample-rate` → `math.rv-solve-for-one-missing-rate-or-source-weight-by-inverting-a-total-probability-equation`

</details>

## 28. 生物 → 数学 · 用总概率为一解表中参数，并逐项核验符号

Aa与Aa的简化组合表把AA、Aa、aa的概率依次记为p、2p、p。由归一化求p并核对显性表型比例。

<details>
<summary>参考答案与关联</summary>

4p等于1，所以p为四分之一，三项均非负。完全显性时前两项相加为四分之三。

组合表中互斥的基因型要先配成合法分布，才能按表型归并概率。

`biology.mendel-cross-genotype-versus-phenotype-ratios` → `math.rv-recover-a-parameterized-mass-table-using-total-mass-and-check-each-entry-for-feasibility`

</details>

## 29. 语文 → 数学 · 按不等号筛选分布列，区分恰好、至多和至少

每次迟到的分钟数只取0、1、2、3，概率依次为0.4、0.3、0.2、0.1。把“至多2分钟”改为“至少2分钟”或“恰好2分钟”会怎样？

<details>
<summary>参考答案与关联</summary>

至多2分钟合计0.9，至少2分钟为0.3，恰好2分钟为0.2。前两种说法都包含2，所取方向不同。

逐个圈出限定词涵盖的数值，可以检验通知改写是否改变适用对象。

`chinese.argument-qualifier-strength` → `math.rv-obtain-event-and-tail-probabilities-by-selecting-values-with-the-correct-strict-boundaries`

</details>

## 30. 生物 → 数学 · 用新规则变换已有分布列并合并可能相撞的取值

完全显性模型下，AA、Aa、aa的概率依次为0.36、0.48、0.16。把有显性性状记为1，其余记为0，写出新分布。

<details>
<summary>参考答案与关联</summary>

1的概率为0.36加0.48即0.84，0的概率为0.16，两项合计为1。

同一表型对应多个基因型时，要将映射到同一取值的概率相加。

`biology.dominant-heterozygote` → `math.rv-construct-the-distribution-of-a-transformed-variable-by-relabeling-and-merging-old-values`

</details>

## 31. 生物 → 数学 · 比较取值及其概率，检验两个机制产生的分布是否相同

一个模型按A与a各半独立随机结合，另一个模型直接等可能抽取AA、Aa、aa三种卡。比较得到的基因型分布。

<details>
<summary>参考答案与关联</summary>

首个模型的三种概率依次为1/4、1/2、1/4，因为Aa有两种次序。第二个模型均为1/3。取值集合相同，概率不同。

识别随机过程的基本结果能防止把三种基因型误认为天然等可能。

`biology.evolution-hardy-weinberg-baseline-versus-observed-genotypes` → `math.rv-show-that-different-random-mechanisms-can-produce-the-same-finite-distribution`

</details>

## 32. 语文 → 数学 · 从离散累计图读阈值概率，并用跳量还原单点质量

报表列出不超过1本、2本、3本的借书人数比例依次为30%、65%、90%。有人说“65%的人恰好借两本”。请修正并给出至少三本的比例。

<details>
<summary>参考答案与关联</summary>

恰好两本占65%减30%即35%。至少三本占1减65%也是35%。65%是截至两本的累计比例。

准确转述累计表要保留阈值方向，单点人数对应相邻两个累计值之差。

`chinese.information-table-summary` → `math.rv-read-a-discrete-cumulative-step-graph-as-probability-below-a-cut-and-recover-mass-from-jumps`

</details>

## 33. 地理 → 数学 · 将总量分解为若干贡献，用期望相加求总均值

一地模拟雨季的三个自然月平均降水分别为80、120、100毫米。三个月雨量常一起偏多。平均累计降水还能相加吗？能说每年都下这么多吗？

<details>
<summary>参考答案与关联</summary>

平均累计为300毫米。总量的期望等于各月期望之和，不要求独立。具体年份的月雨量会波动，合计也可能不同。

月降水是可累加的量，区分逐月合计与多年平均有助于解释气候统计。

`geography.precipitation-total-seasonal-concentration-and-missing-months` → `math.rv-use-linearity-to-add-expected-contributions-even-when-the-components-are-dependent`

</details>

## 34. 历史 → 数学 · 按不同来源所占比例加权合成总体均值

某历史运输统计按货物件数分组，水运占七成，单件平均耗时8天，陆运占三成，平均3天。求全部货物的平均用时，能否直接推断哪种方式速度快？

<details>
<summary>参考答案与关联</summary>

加权平均为6.5天。缺少两组里程和停留条件，不能仅凭用时论证运输速度。

确认史料中的权重是件数而非运量，才能还原总体均值并限定比较结论。

`history.interpret-historical-statistics-with-units-and-context` → `math.rv-aggregate-conditional-means-using-source-weights-and-distinguish-the-overall-target-population`

</details>

## 35. 生物 → 数学 · 按两组各取多少计算超几何分布的一项

某地十张调查卡中四张记录林地，六张记录草地。不放回等可能选三张，恰有两张林地卡的概率是多少？这三张能直接代表两地物种丰富度吗？

<details>
<summary>参考答案与关联</summary>

有利选法为从四张取二再从六张取一，共36种。总选法120种，概率0.3。还需核对调查范围与物种清单，不能按卡数比较丰富度。

识别抽样单位和样地类别后，可以把样本构成的概率与生态指标分开。

`biology.species-richness-count-and-sampling-effort` → `math.rv-compute-a-hypergeometric-mass-by-choosing-separately-from-two-finite-population-groups`

</details>

## 36. 生物 → 数学 · 用每次抽取的边际目标率解释超几何均值

一份含20张种子记录的档案中有15张标为已发芽。打乱后不放回抽4张。为什么每个位置抽到已发芽记录的概率都相同？期望抽中几张？

<details>
<summary>参考答案与关联</summary>

洗匀后每张记录出现在任一指定位置的机会相同，各位置概率均为15/20。四个指示量的期望相加得到3张。

利用样本顺序的对称性计算期望，无需假定不放回抽取相互独立。

`biology.germination-vigor-sample-rate` → `math.rv-derive-the-mean-of-a-hypergeometric-count-using-equal-marginal-target-probabilities-at-each-draw`

</details>

## 37. 生物 → 数学 · 用中心对称转移正态区间概率，并成对计算两侧尾部

某性状测量值按均值50的正态分布建模。估计落在40至50之间的概率为0.34。求50至60的概率和40至60以外的总概率。能否排除出现65以上的记录？

<details>
<summary>参考答案与关联</summary>

对称区间概率也为0.34，两侧尾部合计0.32，各为0.16。不能排除更大的观测值。

考察整个性状分布时，中心附近的比例不能代替两端的变异范围。

`biology.variation-distribution-and-environment-comparison` → `math.rv-use-normal-symmetry-to-transfer-equal-length-reflected-intervals-and-pair-the-two-tails`

</details>

## 38. 物理 → 数学 · 用一、二、三个标准差估计中心区间覆盖概率

某长度的重复读数用均值100毫米、标准差2毫米的正态模型描述。估计落在98至102、96至104、94至106毫米内的比例。若标准件实际长105毫米，能否因读数集中就说测量准确？

<details>
<summary>参考答案与关联</summary>

三段约为68.3%、95.4%、99.7%。读数围绕100集中，但与标准件相差5毫米，仍要排查系统偏差。

用标准差描述重复测量的波动后，还要独立检查分布中心是否偏离基准。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.rv-apply-the-normal-one-two-three-sigma-coverage-rule-to-centered-intervals`

</details>

## 39. 语文 → 数学 · 用均值基线计算决定系数并解释拟合改善

某模型用同一组三次观测计算拟合优度。用均值预测的残差平方和是50，改用模型后为10。报告写“未来预测准确率80%”。计算决定系数并改写。

<details>
<summary>参考答案与关联</summary>

决定系数为1减10除以50，即0.8。可写“在本组数据上，相对均值基线，残差平方和降低了80%”。未来表现需另用数据检验。

写明实验条件、比较基线和数据范围，可以避免把样本拟合程度换成未来命中率。

`chinese.write-an-experiment-report-with-conditions-and-a-supported-claim` → `math.paired-compute-and-interpret-a-coefficient-of-determination-relative-to-a-mean-only-baseline`

</details>

## 40. 生物 → 数学 · 逐格计算观测减期望的平方与期望之比

模拟记录中三种基因型观察数分别为24、52、24，组合表预测比例为1比2比1。按各项观测与期望之差的平方除以期望再求和。能否仅据差值非零宣布模型失效？

<details>
<summary>参考答案与关联</summary>

期望数为25、50、25，三项为0.04、0.08、0.04，总和0.16。不能只凭非零就拒绝模型，还需适用的检验条件和判据。

将配子组合表的理论比例换成同样本量的期望数，才能逐格衡量偏离。

`biology.inheritance-monohybrid-genotype-versus-phenotype-distribution` → `math.paired-compute-the-pearson-independence-statistic-by-summing-cellwise-observed-expected-discrepancies`

</details>

## 41. 地理 → 数学 · 统一数据分量的含义和顺序后计算多维向量

某地气候图中甲月按气温、降水记录为（12，80），乙月按降水、气温写成（50，18）。温度单位为摄氏度，降水为毫米。按甲月的顺序求乙减甲。

<details>
<summary>参考答案与关联</summary>

乙月应重排为（18，50），差向量为（6，负30），表示气温升6℃、降水少30毫米。

先依据气候图不同坐标轴识别变量，才能让向量各分量按相同物理含义相减。

`geography.climate-graph-months` → `math.align-corresponding-components-for-arithmetic-on-data-vectors`

</details>

## 42. 语文 → 数学 · 把几何假设与待证结论分别写成多项式条件

平面上A为原点，B为（a，b），C为（c，d），B、C都不在原点。将“若AB垂直AC，则BC²等于AB²加AC²”分成假设和结论，用多项式核验。

<details>
<summary>参考答案与关联</summary>

假设为ac加bd等于0。结论是（a减c）²加（b减d）²减a²减b²减c²减d²等于0，左式化成负2乘（ac加bd），由假设成立。

把条件句的前件和后件分列，能检查代数论证有没有偷用待证结论。

`chinese.preserve-conditional-direction-in-a-complex-sentence` → `math.translate-geometric-hypotheses-and-conclusions-into-polynomial-conditions`

</details>

## 43. 地理 → 数学 · 区分中点正方形面积的逐层累加与实际覆盖面积

一张遥感图上面积64平方千米的正方形内，连续两次连接边中点得到两层小正方形。若把三层都记作同一时刻的积水区，逐层相加和去重面积分别多少？

<details>
<summary>参考答案与关联</summary>

面积依次为64、32、16，合计112平方千米。后两层全在第一层内，覆盖面积只有64平方千米。

叠加影像图斑时先核对包含关系，避免把重复标注计成新淹区域。

`geography.flood-mapping-multi-date-observation-and-error-checks` → `math.separate-repeated-square-area-sums-from-the-area-of-their-union`

</details>

## 44. 地理 → 数学 · 先排除退化情形再用截距计算三角形面积

地图上直线2x加3y等于12，坐标每单位为1厘米，图上1厘米代表100米。它与两轴围出的实地三角形面积是多少？常数改成0还能这样算出非退化三角形吗？

<details>
<summary>参考答案与关联</summary>

两截距6和4，图上面积12平方厘米，实地面积120000平方米。常数为零时两截点同在原点，三角形退化。

先检查边界能否围成区域，再按比例尺的平方还原面积。

`geography.map-scale` → `math.test-axis-intercepts-before-using-their-product-as-a-triangle-area`

</details>

## 45. 物理 → 数学 · 用两个法向量的数量积求垂直条件中的未知系数

两平面法向量为（1，2，负1）与（k，1，4）。若平面垂直，求k。若一恒力沿前者，位移沿后者，力做功吗？

<details>
<summary>参考答案与关联</summary>

数量积为k加2减4，令其为零得k为2。此时力与位移垂直，做功为零。

法向量的垂直条件与机械功中的正交判据相同，可用一个数量积检验两个结论。

`physics.work-aligned-force` → `math.solve-for-a-line-coefficient-by-making-two-normals-orthogonal`

</details>

## 46. 地理 → 数学 · 从等腰直角三角形面积找全两轴上的有向截距

指北图的正上方为北，正右方为东。直线与两轴围成面积18的等腰直角三角形。列出有向截距组合。若两截点分别在西侧和北侧，应选哪一组？

<details>
<summary>参考答案与关联</summary>

两截距绝对值均为6，组合为（6，6）、（6，负6）、（负6，6）、（负6，负6）。西北条件选（负6，6）。

用地图指向把东西南北转换为正负号，才能从面积相同的图形中定位实际边界。

`geography.map-orientation-arrow` → `math.enumerate-intercept-signs-for-isosceles-right-triangles-on-the-axes`

</details>

## 47. 英语 → 数学 · 利用割线交点的根积求圆方程参数并核对交点数

英文说明写“Use the product first, then check for two distinct intersections.”圆x²加y²加6x加k等于0与横轴交点横坐标之积为5。按步骤求参数并核对。

<details>
<summary>参考答案与关联</summary>

令y为0得一元二次方程，根积k等于5。判别式为36减20等于16，两交点横坐标为负1和负5，确实不同。

按first和then区分求参步骤与存在性复核，防止只由根积推断一定存在两个交点。

`english.procedure-sequence-dependencies` → `math.analytic-recover-a-circle-parameter-from-a-secant-root-product-and-verify-distinct-intersections`

</details>

## 48. 语文 → 数学 · 在直径圆上筛出过定圆外点的割线弦中点

半径为3的圆心在O（0，0），圆外点P（5，0）。有人称“以OP为直径的圆上每一点都是过P的割线所截弦的中点”。举反例并给出筛选条件。

<details>
<summary>参考答案与关联</summary>

P本身就在直径圆上却在原圆外。直径圆上还应满足OM小于3。对非O点有OM垂直PM，故直线PM截得的弦以M为中点。O对应过圆心的直径。

由垂直关系推得的轨迹方程只给出必要条件，还要用弦确实存在检验充分性。

`chinese.preserve-conditional-direction-in-a-complex-sentence` → `math.analytic-restrict-an-exterior-secant-midpoint-locus-to-the-open-disk`

</details>

## 49. 语文 → 数学 · 用有理化解释双曲线与渐近线的纵向间隙

稿件写“当x增大时，双曲线上支y等于根号（x²加4）最终与直线y等于x重合”。限定x为正，用有理化修订。

<details>
<summary>参考答案与关联</summary>

纵向差为4除以（根号（x²加4）加x），任一有限正x处均大于零。应写成纵向间隙随x增大趋于零，不能说已经重合。

把间隙写成始终为正的表达式，能判断“趋近”和“达到”是否可以互换。

`chinese.argument-qualifier-strength` → `math.conic-bound-a-vertical-gap-to-an-asymptote-by-rationalizing`

</details>

## 50. 语文 → 数学 · 判断两组互相垂直的焦点是否共圆

甲椭圆焦点在（正负4，0），乙椭圆焦点在（0，正负3）。讲解者说两条焦点连线垂直，所以四点共圆。判断并补上共圆所需条件。

<details>
<summary>参考答案与关联</summary>

两条连线的垂直平分线相交于原点。到两组焦点的距离分别为4和3，不能共圆。在这种同中心对称布局下，还要两组半焦距相等。

区分已知方向关系和仍需证明的距离关系，可以检验推理是否跳步。

`chinese.match-deductive-inductive-and-analogical-inferences-to-their-claims` → `math.conic-test-concyclicity-of-two-perpendicular-hyperbola-focus-pairs`

</details>

## 51. 地理 → 数学 · 由极径与余弦的关系确定过极点的圆

一张正上方指北的地图，极轴指东，角度从正东逆时针量起，距离以千米计。边界满足极径等于6cosθ。求圆心方位和最远东界。

<details>
<summary>参考答案与关联</summary>

两边乘极径得x²加y²等于6x，故圆心在原点正东3千米处，半径3千米，最东达6千米，原点也在圆上。

先读清极轴和图上方位的关系，化成直角坐标后才能把圆心坐标译成实际方向。

`geography.map-orientation-arrow` → `math.curve-recognize-a-diameter-circle-in-the-polar-equation-r-equals-k-cosine`

</details>

## 52. 物理 → 数学 · 按极角的增量求等速螺线相邻两圈的径向间距

转盘每秒转半圈，记录笔沿半径每秒匀速向外移动3毫米。以弧度写出从中心起笔时半径与转角的关系，相邻两圈相差多少？

<details>
<summary>参考答案与关联</summary>

角速度为π弧度每秒，半径为3θ除以π毫米。相邻圈转角差2π，径向间距为6毫米。

匀速的是转盘的角运动，按一周用时计算径向进给量可以检验螺线的圈距。

`physics.sh2-arcs` → `math.curve-read-turn-spacing-from-a-constant-rate-polar-spiral`

</details>

## 53. 物理 → 数学 · 检查两次垂直测量能否证明线面垂直

一块平面镜上画了两条平行直线。某方向与两条直线都垂直，能认定它就是镜面法线方向吗？应怎样改测？

<details>
<summary>参考答案与关联</summary>

不能，镜面内也有同时垂直于两条平行线的方向。应在入射点取镜面内两条相交直线，验证候选方向均与之垂直，再以该法线测入射角。

光路作图要求法线垂直整个镜面，两次测量必须约束两个独立方向。

`physics.light-reflection-angle` → `math.svec-audit-an-orthogonality-proof-for-two-independent-test-directions`

</details>

## 54. 生物 → 数学 · 用面对角线端点的系数找长方体面心

细胞模型用长方体框架定位，三棱向量为a、b、c，底角为原点。展签说顶面中心是（a加b加c）除以2。用顶面对角线端点复核。

<details>
<summary>参考答案与关联</summary>

顶面对角线端点是c和a加b加c，中点为a的一半加b的一半再加c。原式指向体心，不能表示顶面中心。

核对三维模型标记时，先选目标面上的两个端点，能发现把内部位置误作表面位置的错误。

`biology.cell-structure-model-fidelity-and-limitations` → `math.svec-find-a-box-face-center-by-averaging-opposite-endpoint-coefficients`

</details>

## 55. 物理 → 数学 · 区分投到坐标轴和投到坐标平面的垂足

以东、北、竖直向上为三轴，终点相对起点坐标为（3，4，12）米。求投到地面和东向坐标轴的垂足。两种投影长度能否当成原位移大小？

<details>
<summary>参考答案与关联</summary>

地面垂足为（3，4，0），轴上垂足为（3，0，0）。投影分别长5米和3米，原位移大小13米，均不能替代。

只保留所需分量能区分水平位移、某一方向的位移与实际空间位移。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.svec-distinguish-the-foot-on-an-axis-from-the-foot-on-a-coordinate-plane`

</details>

## 56. 地理 → 数学 · 由棱锥体积反求高再确定侧棱倾角

等比例缩小的正四棱锥模型底边6厘米，体积72立方厘米。模型与原物长度比为1比100。求实际高度及侧棱与底面所成角的正切。

<details>
<summary>参考答案与关联</summary>

模型高为3乘72除以36得6厘米，实际高6米。底面中心到底面一角的距离为3倍根号2厘米，故正切为根号2。

等比模型的长度按比例尺变化，角度可由同一比例下的高和水平投影之比直接求出。

`geography.map-scale` → `math.svec-infer-pyramid-height-from-volume-before-finding-an-inclination`

</details>

## 57. 物理 → 数学 · 用异面面对角线的垂直条件反求箱高

箱长6、宽4、高h米。相对侧面上两条异面斜线方向为（6，0，h）和（6，0，负h）。恒力平行第一条，物体沿第二条移动，力不为零且做功为零。求箱高。

<details>
<summary>参考答案与关联</summary>

方向向量数量积为36减h²。功为零且有位移，两方向垂直，故h为6米，负值舍去。

将异面直线的方向平移到同一点，可以用力和位移的正交条件反推箱体尺寸。

`physics.work-aligned-force` → `math.svec-determine-a-box-height-by-cancelling-face-diagonal-products`

</details>

## 58. 物理 → 数学 · 用每个内项的中点等式反推数列是否等差

每隔1秒测得同一直线上物体的速度为2、5、8、11米每秒。逐个检查中点等式。这能否证明采样间每一刻加速度都相同？

<details>
<summary>参考答案与关联</summary>

2加8等于两倍5，5加11等于两倍8，因此记录成等差数列。只能确认等时间间隔的速度增量相同，采样之间还可能有波动。

用中点等式检查相邻增量，能把离散记录符合模型与连续过程确属该模型区分开。

`physics.yue-required-one-equal-time-change` → `math.seq-characterize-an-arithmetic-progression-by-all-interior-midpoint-identities`

</details>

## 59. 物理 → 数学 · 用公比的绝对值判断无穷等比和是否存在

理想化弹跳记录显示每次反弹后机械能是碰前的0.64倍，首个反弹高度1.6米。所有反弹高度相加是否有限？若无损失呢？

<details>
<summary>参考答案与关联</summary>

同一物体在最高点的势能与高度成正比，公比为0.64，和为1.6除以0.36，即40/9米。无损失时公比为1，正项累加无有限和。

由反弹前后的机械能比例确定高度公比，才能判断无限次反弹的累计高度是否收敛。

`physics.account-for-initial-kinetic-energy-when-a-ball-rebounds-above-its-release-height` → `math.seq-check-absolute-ratio-before-summing-an-infinite-geometric-series`

</details>

## 60. 物理 → 数学 · 拆出不循环部分，再按循环节长度确定公比

有人把计算结果0.1后无限重复6写成“仪器精确读数0.1666…”。先用级数求精确分数，再说明这样报告有什么问题。

<details>
<summary>参考答案与关联</summary>

拆成0.1与首项0.06、公比0.1的级数，和为1/10加1/15，即1/6。计算模型可给出精确分数，实测读数仍受分度值和误差限制。

识别无限循环来自数学运算，有助于防止把计算位数当成测量精度。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.seq-split-the-fixed-decimal-prefix-before-summing-a-repeating-tail`

</details>

## 61. 地理 → 数学 · 区分连续连接正方形各边中点时的周长比和面积比

两张正方形地图同样大小，第二张显示原区域四边中点所围正方形。若不裁掉新区的任何边且把它旋正铺满图幅，图上每厘米代表的实长与原来相比如何？实际范围面积呢？

<details>
<summary>参考答案与关联</summary>

新正方形边长和周长均为原来的根号2除以2，面积为原来的一半。相同图幅下每厘米代表的实长也变成原来的根号2除以2。

选择地图比例尺时要区分线性覆盖范围与面积，不能把面积倍率直接当长度倍率。

`geography.choose-map-layer-scale-for-task` → `math.seq-distinguish-perimeter-and-area-ratios-in-nested-midpoint-squares`

</details>

## 62. 地理 → 数学 · 从第一层实际计入的三角形开始求面积和

影像判读显示第一次新增积水呈三角形，底12千米、高4千米，以后三期每次新增面积为上次一半。已核对各新增区互不重叠，原有水面10平方千米。四期累计新增多少？

<details>
<summary>参考答案与关联</summary>

首次新增24平方千米，四期为24、12、6、3，合计45平方千米。原有10平方千米不在新增量内。

用前后影像划清首次新增区与原有水面，才能选对等比求和的首项。

`geography.flood-mapping-multi-date-observation-and-error-checks` → `math.seq-index-an-infinite-midpoint-triangle-sum-from-the-first-included-layer`

</details>

## 63. 物理 → 数学 · 辨别逐项相乘与相邻两项相加的等比条件

某系列灯第n款的功率为2的n次方瓦，每天使用3的n次方小时，仅比较n为0、1、2三款。日耗电量是否等比？相邻两款功率之和是否也按同一倍率变化？

<details>
<summary>参考答案与关联</summary>

耗电量为1、6、36瓦时，公比6。相邻功率和为3和6瓦，倍率为2。前者是两列逐项乘积，后者是同一列的相邻和。

功率和时间要逐项相乘才能得到电能，不能把功率相加时保留的倍率套给耗电量。

`physics.electric-energy-power-time` → `math.seq-multiply-two-geometric-sequences-termwise-and-audit-zero-sums`

</details>

## 64. 物理 → 数学 · 用半径的公比求半圆弧长的累计值

一辆模型车连续走过半径8、4、2米的三个半圆弧，弧间无额外路段，全程用时7秒。求累计路程与平均速率。

<details>
<summary>参考答案与关联</summary>

弧长依次为8π、4π、2π米，合计14π米。用总路程除以7秒，得每秒2π米。

半圆弧长随半径等比缩小，分段求和才能得到计算全程平均速率所需的路程。

`physics.scalars-speed` → `math.seq-transfer-a-radius-ratio-to-semicircle-arc-sums`

</details>

## 65. 地理 → 数学 · 利用点阵新增的一圈辨认相邻项之差

调查点组成以中心点为起点的方阵，每圈向四周扩一格，点数依次为1、9、25、49。给第n圈新增点数公式。要记录新增点的准确位置应用哪类工具？

<details>
<summary>参考答案与关联</summary>

第n圈前后边长点数为2n减1和2n加1，两平方之差为8n，n从1计。可用卫星定位设备记录坐标，遥感影像可用于选区。

由相邻方阵点数差安排新增采样点，再按调查目的选择定位工具。

`geography.geospatial-tools-rs-gnss-gis-roles-and-limits` → `math.seq-count-point-array-growth-by-adding-a-border-once`

</details>

## 66. 物理 → 数学 · 由几项累加值列待定系数方程

小车的累计位移s按at²加bt建模。1秒时位移5米，2秒时12米，求a和b，再用速度图核对前2秒位移。

<details>
<summary>参考答案与关联</summary>

a加b等于5，4a加2b等于12，得a为1、b为4。速度为2t加4，首末为4与8米每秒，梯形面积为12米。

用累计位移反求模型系数后，可以用速度图的有向面积独立核对。

`physics.velocity-graph-signed-area` → `math.seq-build-a-coefficient-system-from-early-partial-sums`

</details>

## 67. 历史 → 数学 · 从末项下标还原起步时求和的实际项数

档案每年记一笔全年运量。2018年为20万吨，此后每年增2万吨。求2018年至2023年含首尾的合计。若表中数字其实是历年累计量，还能这样加吗？

<details>
<summary>参考答案与关联</summary>

共6项，末项30万吨，合计150万吨。若是历年累计值，再加会重复计入先前年份。

先核对史料的时间单位和累计口径，才能从首末年份确定实际项数。

`history.interpret-historical-statistics-with-units-and-context` → `math.seq-match-expanded-endpoints-to-the-base-case-of-a-shifted-sum`

</details>

## 68. 英语 → 数学 · 把根式方程改写成带平移的倒数迭代

读“Add two to the current estimate, then take the reciprocal and add one.”用它迭代求根式方程x等于根号（3减x）的正根。从1出发算前两次并验证不动点方程。

<details>
<summary>参考答案与关联</summary>

递推为下一项等于1加1除以（当前项加2），得到4/3和13/10。不动点满足（x减1）乘（x加2）等于1，展开得x²加x减3等于0，正根满足原方程。

识别英文步骤中先平移后取倒数的操作对象，能防止把括号放错。

`english.procedure-sequence-dependencies` → `math.seq-rearrange-a-positive-root-equation-as-one-plus-a-reciprocal-and-iterate`

</details>

## 69. 物理 → 数学 · 对分式递推取倒数得到等差数列

每次把一个6欧电阻并到已有电路两端。最初只有一个6欧电阻。用倒数写出递推，求总共5个时的等效电阻。

<details>
<summary>参考答案与关联</summary>

并联各支路电压相同，电流相加，等效电阻倒数每次增加1/6。五个时为5/6，故等效电阻6/5欧。

利用并联支路的电流叠加，把阻值的分式递推转为倒数的等差递推。

`physics.parallel-resistance-equivalent` → `math.seq-convert-a-fractional-recurrence-into-equal-increments-of-reciprocals`

</details>

## 70. 语文 → 数学 · 用各轮新增面积的公比解释雪花面积有界

有人断言“雪花图案每轮都增加面积，所以总面积无界”。已知原面积9，第一轮新增3，每轮新增小三角形数变为上轮4倍，每个面积变为上轮九分之一。检验断言。

<details>
<summary>参考答案与关联</summary>

总新增量公比为4/9，小于1。新增面积总和趋于27/5，连同原面积趋于72/5。每轮增加与存在上界并不矛盾。

用增量始终为正而总量有界的具体例子，可反驳将增长直接等同于无界的论断。

`chinese.set-a-research-conclusion-beside-a-competing-explanation` → `math.seq-bound-a-snowflake-area-while-its-perimeter-grows`

</details>

## 71. 物理 → 数学 · 从数据点位于直线上下方判断残差符号

校准图以标准长度为横轴，实测为纵轴，拟合线在某点预测20.2毫米，实测19.9毫米。按实测减拟合求残差。能否说仪器必定系统性偏低？

<details>
<summary>参考答案与关联</summary>

残差负0.3毫米，点在直线下方。单个残差不能说明对真实值有系统偏差，还要查同一标准的多次读数与基准。

残差反映读数与拟合值的差异，区别于读数相对标准值的测量误差。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.pepa-s3-sign`

</details>

## 72. 地理 → 数学 · 按时间顺序检查预测偏差能否相互抵消

四个月降水预报的实际减预测依次为负20、负20、20、20毫米。累计偏差为零，是否说明各月都报准？

<details>
<summary>参考答案与关联</summary>

合计为零但每个月都偏20毫米。前两个月预报偏多，后两个月偏少，时间顺序揭示了方向改变。

年内降水分配与累计总量是两个问题，保留月份顺序才能发现相互抵消的误差。

`geography.precipitation-total-seasonal-concentration-and-missing-months` → `math.pepa-s3-time`

</details>

## 73. 地理 → 数学 · 统一观测向量的字段次序后再相减

甲表按东经、北纬记某点为（110，25），乙表按北纬、东经记另一点为（27，108），均用度。按甲表顺序求乙点相对甲点的坐标变化。能否把分量直接当成千米？

<details>
<summary>参考答案与关联</summary>

乙应重排为（108，27），差为（负2，2），表示向西2度、向北2度。角度不是地面长度，不能直接改成千米。

从经纬字段识别方向和单位，能避免把不同轴相减造成虚假的位置变化。

`geography.match-a-coordinate-pair-across-tables-that-order-the-axes-differently` → `math.pepa-s1-feature-order`

</details>

## 74. 物理 → 数学 · 求固定点和圆上动点的中点轨迹半径

一个点沿半径8厘米的圆匀速转动，另一个固定点在圆外。每隔相同时间标出两点的中点。求中点轨迹的圆心、半径和相等时间内的弧长关系。

<details>
<summary>参考答案与关联</summary>

新圆心为固定点与原圆心的中点，半径4厘米。中点相对新圆心的向量是原半径向量的一半，转角相同，相等时间内各段弧长相等且为原来的一半。

用中点关系确定轨迹缩放后，再用等时弧长检验匀速圆周运动的性质。

`physics.sh2-arcs` → `math.pepa-s1-midpoint-orbit`

</details>

## 75. 数学 → 语文 · 概括主张时保留改变结论的限定条件

讲义写“当a非零时，方程ax²−4x加1等于0有两个不同实根的条件是a小于4”。摘要只剩“a小于4就有两个不同实根”。求完整范围，并指出摘要漏了什么。

<details>
<summary>参考答案与关联</summary>

判别式16−4a须为正，同时二次项不能消失。故a小于4且不为0。摘要漏掉非零限制，a为0时只有一次方程的根四分之一。

把主张中的对象限定和判别依据分列，检查删去参数限制会不会使结论失效。

`math.combine-the-quadratic-condition-with-the-discriminant-when-a-parameter-varies` → `chinese.summarize-a-main-claim-with-its-qualification`

</details>

## 76. 语文 → 数学 · 根据二次方程保留的形式决定合适的降次方法

给解题卡补上“先观察，若出现某种形式就采用相应方法”的分支。依次处理（x−1）²等于9、x²−5x等于0、x²−5x加6等于0以及x²加x−1等于0。

<details>
<summary>参考答案与关联</summary>

若平方单独出现，直接开方得4或−2。若有公因式，提取x得0或5。若能整系数分解，拆成两因式得2或3。最后一式难作整数分解，用公式得（−1±√5）除以2。

把观察到的式子结构写成分支条件，避免把四种方法误记为必须依次执行的步骤。

`chinese.show-an-observed-process-with-steps-and-a-branch` → `math.choose-a-quadratic-solution-method-from-the-equations-structure`

</details>

## 77. 地理 → 数学 · 以全长为一建立黄金分割关系并保留正的比例根

比例尺1比2000的公园图中，笔直步道图长5厘米。将全长看作1，长段占比x，短段与长段之比等于长段与全长之比。求实际长段长度，保留到米。

<details>
<summary>参考答案与关联</summary>

实长5×2000厘米即100米。（1−x）除以x等于x，得x²加x−1等于0。取介于0与1之间的根（√5−1）除以2，长段约62米。

统一图上与实地单位，将无量纲的黄金分割比例用于换算后的直线长度。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.derive-the-golden-section-ratio-from-equal-part-to-part-and-part-to-whole-ratios`

</details>

## 78. 地理 → 数学 · 建立三边围栏的面积函数，并在可行尺寸内选最优

校园北墙可借用30米，另用40米围栏围长方形三边。向南超过8米就会占用通行带，西侧地块积水，东侧排水好且两块都够长。在哪里怎样围，既避开积水又使面积最大？

<details>
<summary>参考答案与关联</summary>

选东侧。设向南宽x米，沿墙长40−2x米，墙长和通行限制给出5至8米。面积为200−2（x−10）²，在此范围随x增加而增加。取宽8米、长24米，面积192平方米。

先把底图中的通道和排水条件转为选址及尺寸限制，再在可行区间内比较面积。

`geography.campus-mapping-drainage-and-access-layout` → `math.optimize-a-three-sided-enclosure-with-an-additional-width-limit`

</details>

## 79. 物理 → 数学 · 利用互补偏移与勾股关系求旋转内正方形的最小面积

边长10厘米的正方形板内，沿四边顺时针各从起点量x厘米，连接四个标记得到正方形接触垫。只有垫接触桌面，垂直压力恒为100牛。何时平均压强最大？

<details>
<summary>参考答案与关联</summary>

垫面积为x²加（10−x）²，即2（x−5）²加50平方厘米。x为5厘米时面积最小，为0.005平方米，平均压强最大，为20000帕。

从旋转后垫边的两个垂直偏移求实际接触面积，压力固定时面积最小给出最大压强。

`physics.pressure-contact` → `math.model-the-area-of-an-rotated-inner-square-from-complementary-offsets`

</details>

## 80. 道德与法治 → 数学 · 先求对角线上按模型计算的像素数，再区分英寸和厘米的分母

两款屏幕都标1600×1200，像素等距且为正方形。甲对角线10英寸，乙对角线30.48厘米。设计课要求每英寸至少180像素，1英寸为2.54厘米。应买哪款？能只看分辨率吗？

<details>
<summary>参考答案与关联</summary>

对角线像素数为2000。乙为12英寸，甲每英寸200像素，乙约166.7像素，应买甲。分辨率相同还须核对尺寸单位，只有分辨率固定时密度才按2000除以英寸数计算。

把选购要求转成可比的标签指标，先核对尺寸单位再判断宣传的分辨率能否满足用途。

`civics.check-product-labels-against-a-specific-buying-need` → `math.derive-diagonal-pixel-density-using-a-fixed-resolution-and-a-length-unit`

</details>

## 81. 语文 → 数学 · 从顶点配对与对角线中点核验四边形能否半转重合

报道说“风筝形展板两条对角线中，有一条被交点平分，所以能绕交点半转重合”。顶点依次为（−2，0）、（0，3）、（2，0）、（0，−1）。这些数据支持报道吗？

<details>
<summary>参考答案与关联</summary>

不支持。水平对角线中点为（0，0），竖直对角线中点为（0，1）。绕交点半转，上顶点移到（0，−3），不能与下顶点重合。须两对顶点共享中点。

把报道依据落实到每一对顶点，检查一项局部证据能否支持整个图形的结论。

`chinese.claim-evidence` → `math.identify-central-symmetry-in-quadrilaterals-from-diagonal-midpoints`

</details>

## 82. 数学 → 语文 · 检查裁剪和配文是否改变图片可支持的结论

海报裁图只留圆形标牌和左右等距的两个等大圆孔，配文称“完整标牌旋转180°仍重合”。原图另有左上与右下两枚等大向上箭头。配文可靠吗？怎样改图才能成立？

<details>
<summary>参考答案与关联</summary>

外圆和两孔半转后重合，左上箭头转到右下时朝下，与原来朝上的箭头不同。配文超出了裁图证据。把右下箭头改为向下，并确保与左上箭头绕圆心成对，才可成立。

把裁剪掉的有向标记补回画面，逐项比对半转像，检验配文是否把局部特征扩大到全图。

`math.check-half-turn-symmetry-of-a-motif-including-holes-and-oriented-marks` → `chinese.image-crop-context-effects`

</details>

## 83. 数学 → 地理 · 用不同面积与统计尺度解释人口分布

一处中心对称街区扣除一对关于中心对称的湖泊后，陆地共12平方千米。过中心的直路分开两侧，路宽忽略。两侧各住9000人和3000人。为何两边陆地等大却不能用全区密度代表各侧？

<details>
<summary>参考答案与关联</summary>

半转把陆地和湖泊分别配对，并把路的一侧送到另一侧，所以各有6平方千米陆地。两侧密度为每平方千米1500人和500人，全区平均1000人，掩盖了聚集差异。

先用中心对称证明可比的面积分母，再比较分区与整体统计尺度下的人口密度。

`math.prove-that-a-line-through-a-half-turn-center-bisects-area` → `geography.population-distribution-density-and-aggregation`

</details>

## 84. 生物 → 数学 · 分别平分两个中心对称组成部分，再合并面积

两块互不重叠的长方形和圆形样地分别为40与20平方米，中心不同。两组沿通过两个中心的同一条直线分区。每组各得多少面积？如何公平比较两侧某种草的株数？

<details>
<summary>参考答案与关联</summary>

每块绕自身中心半转都把两侧配对，故每组得到20加10即30平方米。约定同日下午同时观察同样时长，按同一识别标准计株，边界株只归一组，再比较每平方米株数。

分别平分两类生境后合并，可以保持样地组成一致，再控制观察时间和计数规则。

`biology.survey-comparable-campus-count` → `math.choose-a-common-area-bisector-through-the-centers-of-two-pieces`

</details>

## 85. 语文 → 数学 · 构造直角三角形的外接圆并快速求其半径

同桌要用直尺和圆规画出直角三角形ABC的外接圆。已知角C为直角，AC为6厘米，BC为8厘米。请写出可照做的步骤和验收标准，解释为何不能随便取一边中点。

<details>
<summary>参考答案与关联</summary>

先求AB长10厘米，作AB的中垂线取中点O，再以O为圆心、5厘米为半径画圆。直角三角形斜边中点到三顶点等距，圆应通过A、B、C，三点不共线所以外接圆唯一。任一直角边中点均不满足三点等距。

依据作图所需的先后关系组织说明，把通过三顶点作为可观察的完成标准。

`chinese.write-reproducible-instructions-with-checkable-results` → `math.locate-a-right-triangles-circumcenter-at-the-hypotenuse-midpoint`

</details>

## 86. 数学 → 语文 · 用满足前提而结论不成立的例子驳倒全称断言

有人断言“三角形外心一定严格在内部”。取A（−2，0）、B（2，0）、C（0，1）。请用中垂线复核它是否为反例，并说明这个反例能否证明外心总在外部。

<details>
<summary>参考答案与关联</summary>

AB的中垂线为横坐标0的直线。设外心为（0，y），等距给出4加y²等于（1−y）²，解得y为−1.5，确在外部。该钝角三角形反驳了原断言，但锐角三角形外心在内部，直角三角形外心在斜边上。

先核实反例属于原命题的对象范围，再区分推翻全称断言和建立相反全称断言。

`math.classify-a-triangles-circumcenter-position-by-its-largest-angle` → `chinese.counterexample-universal-claim`

</details>

## 87. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

甲说“直线过圆心且过弦中点就足以推出垂直于弦”。乙举例，取水平直径为弦，过圆心作与它夹30°的直线。乙的反驳有效吗？补什么条件能修正主张？

<details>
<summary>参考答案与关联</summary>

有效。直径中点就是圆心，斜线同时满足两项条件却不垂直。须限定弦非直径，此时圆心与中点不同，两点确定的直线正是弦的垂直平分线。

逐一核查反例是否满足全部前提，找出将一个点误当作两个不同点造成的充分性漏洞。

`math.check-the-nondiameter-condition-when-reversing-the-perpendicular-chord-theorem` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 88. 数学 → 物理 · 核对速度、磁场和电荷条件后用弧半径比较粒子质荷比

两种带电粒子以相同速率垂直进入同一匀强磁场，只受磁力，速度远低于光速。甲的圆弧弦长8厘米，短弧拱高2厘米，乙的半径10厘米。已知半径等于速率乘质量再除以电荷量绝对值与磁场强度的乘积，能判定乙质量更大吗？

<details>
<summary>参考答案与关联</summary>

甲满足（r−2）²加4²等于r²，得半径5厘米。乙的质量与电荷量绝对值之比是甲的2倍，若电荷量绝对值未知，不能单独比较质量。

从短弧拱高复原半径，再用相同速率和场强限定弯曲轨迹能支持的物理结论。

`math.recover-a-circle-radius-from-a-chord-and-the-minor-arch-rise` → `physics.interpret-mass-spectrometer-curvature-under-fixed-speed-field-and-charge-conditions`

</details>

## 89. 数学 → 语文 · 找出论据通往结论所依赖的隐含前提

同学据“甲弦长8厘米，乙弦长6厘米”断言甲离圆心更近。找出隐含前提，在半径均为5厘米时核算，再把甲所在圆半径改为10厘米检验。

<details>
<summary>参考答案与关联</summary>

前提是同圆或等圆。弦心距的平方是半径平方减半弦长平方，同半径时甲为3厘米、乙为4厘米，等弦也必等距。甲半径改为10厘米，距离变为√84厘米，反而更远。

保持原论据只改变未明说的半径条件，用计算检验结论依赖的隐含前提。

`math.compare-chord-lengths-with-their-center-distances-in-a-fixed-circle` → `chinese.argument-unstated-assumption`

</details>

## 90. 数学 → 物理 · 用垂直投影面积计算匀强磁场的磁通

半径2米的圆由一条弦截出圆心角90°的小弓形，大弓形装有单匝线圈，线圈沿大弧与弦闭合。匀强磁场0.5特斯拉与选定法线同向，求磁通量和线圈翻转180°使法线反向后的值。

<details>
<summary>参考答案与关联</summary>

小扇形面积为π，扣去两半径夹成的三角形面积2，小弓形为π−2平方米。大弓形面积为3π加2平方米，磁通量为（1.5π加1）韦伯，翻转后取相反数。

先由导线的闭合边界确认哪一块面积参与计算，再按面积法线与磁场的方向确定磁通量符号。

`math.calculate-minor-and-major-circular-segment-areas-from-sector-minus-triangle` → `physics.magnetic-flux-oriented-area`

</details>

## 91. 英语 → 数学 · 计算环形扇面的面积与边界，区分内外弧及两条径向短边

纸扇为内半径1分米、外半径3分米的90°环形扇面。报价写 Paper costs 2 yuan per square decimetre. Trim costs 1 yuan per decimetre. 纸面和全周滚边各要多少材料？总价多少？

<details>
<summary>参考答案与关联</summary>

纸面面积为π乘（9−1）除以4，即2π平方分米。两弧共2π分米，两条径向边共4分米。纸费4π元，滚边费2π加4元，合计6π加4元。

把英文报价里的面积单价和长度单价分别对应到环形扇面的用纸量与滚边量。

`english.match-quoted-unit-prices-to-quantities-in-a-checkout-dialogue` → `math.compute-annular-sector-area-and-boundary-with-two-radii-and-one-angle`

</details>

## 92. 数学 → 语文 · 比较两篇材料时分别核对论点、证据与前提

凸四边形ABCD中，甲报告称角A为80°、角C为100°就能判定四点共圆。乙报告只知角A为80°、角B为100°也作相同判断。比较两份证据，举例说明较弱的一份缺什么。

<details>
<summary>参考答案与关联</summary>

甲用对角互补满足圆内接四边形的逆定理。乙只给邻角互补，取内角交替为80°和100°的平行四边形便满足乙的条件，但对角之和为160°或200°，四点不共圆。

并列两份材料所用的角和所在位置，检验相同数值是否真的支持同一个结论。

`math.test-four-concyclic-vertices-in-a-convex-quadrilateral-with-the-opposite-angle-converse` → `chinese.compare-two-claims-by-evidence-and-assumptions`

</details>

## 93. 数学 → 物理 · 用空间轨迹的切线及经过顺序判断瞬时速度方向

小球在以O为圆心的水平圆轨道上逆时针运动，T是最右端。候选直线过T，其上下各有A、B，TA等于TB，且OA等于OB。证明此线是切线，并判断小球到T时的速度方向。

<details>
<summary>参考答案与关联</summary>

O到A、B等距，T是AB中点，所以OT垂直AB。T在圆上，AB就是切线。逆时针经过最右端时速度沿切线向上，沿OT向右只是位置方向。

先以等距条件识别轨迹切线，再用经过顺序从切线的两个方向中确定瞬时速度方向。

`math.establish-tangency-by-proving-the-right-angle-at-a-known-circle-point` → `physics.read-instantaneous-velocity-from-a-spatial-trajectory-tangent`

</details>

## 94. 数学 → 语文 · 用概图、步骤和示例说明复杂过程

为半径5厘米的圆编写“从P点作切线”流程说明。用OP分别为3、5、8厘米示范，说明应先比较什么，为什么不能每次都直接过P作OP的垂线。

<details>
<summary>参考答案与关联</summary>

先比较OP与5。3厘米时过P的线到圆心距离至多3厘米，无切线。5厘米时过P作OP垂线，唯一。8厘米时以OP为直径作圆，与原圆交于两点，连接P与两点得两条切线。外点P本身不是切点。

把点的位置作为流程入口，每个分支给出原因、动作和示例，突出只有圆周点可直接作半径垂线。

`math.count-tangents-through-a-fixed-point-inside-on-or-outside-a-circle` → `chinese.explain-a-complex-process-for-a-reader-to-reconstruct`

</details>

## 95. 数学 → 地理 · 用 GIS 计算有道路约束的公共服务覆盖

两个服务站按直线距离分别画5千米和3千米服务圆。站距为0、1、2、4、8、9千米时，两圆边界各是什么关系？站距4千米时，某格网在两圆内部，但沿路到两站分别要25和22分钟，按20分钟标准是否覆盖？

<details>
<summary>参考答案与关联</summary>

依次为同心内含、异心内含、内切、相交、外切、外离。比较阈值为2和8千米，同心且等半径才重合。该格网到两站的道路时间都超限，未被覆盖。

用圆心距识别直线服务区的关系，再在同一底图上按实际路网时间核实覆盖缺口。

`math.classify-two-circles-using-their-center-distance-and-radius-thresholds` → `geography.gis-urban-service-catchments-and-population-overlap`

</details>

## 96. 地理 → 数学 · 用三点共线和距离加减定位两圆的唯一切点

比例尺1比50000的图上，大圆中心O在原点，半径5厘米，小圆半径2厘米，中心P在正东。若OP分别为7厘米和3厘米，切点各在P哪边？切点到O实地直线距离多少？

<details>
<summary>参考答案与关联</summary>

7厘米时外切，切点在P西侧2厘米。3厘米时内切，切点在P东侧2厘米。两次都在O正东5厘米，换算为250000厘米，即2.5千米。

用半径和与差确定切点在中心连段内还是延长线上，再按统一比例尺定位实地距离。

`geography.map-scale` → `math.locate-external-and-internal-circle-contact-along-the-line-of-centers`

</details>

## 97. 数学 → 化学 · 用正六边形的旋转核对苯环标记位置是否等价

简化苯环模型的六个碳位在圆上顺时针等分编号1至6。标记1、3、5得到什么图形？能否旋转到2、4、6？若画十二等分外圈，每条小弧怎样处理，会增加碳位吗？

<details>
<summary>参考答案与关联</summary>

隔一个点就跨120°，得到正三角形。顺时针转60°三个标记分别重合，故两组等价。将每段60°弧平分成两段30°弧可画正十二边形，新增分点只是辅助刻度，不是碳位。

由等分弧确定旋转角度，逐一核对苯环标记位置，同时区分作图分点与模型中的原子。

`math.derive-an-inscribed-equilateral-triangle-or-dodecagon-from-six-division-points` → `chemistry.pep-organic-ring-turn`

</details>

## 98. 物理 → 数学 · 以直角等腰三角形建模，从边长参数求正八边形的切去量和面积

边长10厘米、厚1厘米的均匀方板四角各切去相同的等腰直角三角形，余下正八边形质量为800（√2−1）克。求每角切去的直角边长和材料密度。

<details>
<summary>参考答案与关联</summary>

设直角边长x厘米，10−2x等于√2乘x，得x为5（2−√2）厘米。剩余面积100−2x²等于200（√2−1）平方厘米。厚1厘米，质量除以体积得每立方厘米4克。

用正八边形的等边条件扣除四块角料，按剩余质量所对应的实际体积求密度。

`physics.mass-per-volume` → `math.derive-a-regular-octagon-by-equating-cut-edges-with-remaining-square-edges`

</details>

## 99. 数学 → 语文 · 用研究问题和方法限度评价论著结论

甲文只比较周长12米的正三角形、正方形、正六边形，称正六边形面积最大。乙文加入同周长的圆，称圆最大。核算两文结果，能否据此断言任意形状的最优解已经证明？

<details>
<summary>参考答案与关联</summary>

三种正多边形边长分别为4、3、2米，面积为4√3、9、6√3平方米。圆半径6除以π米，面积36除以π平方米，约11.46平方米，大于6√3。两文在各自范围内成立，有限枚举没有证明任意形状的结论。

核对两文控制的周长和各自的候选集合，用复算区分结论变化与方法适用范围变化。

`math.compare-enclosed-areas-of-specified-regular-shapes-under-the-same-perimeter` → `chinese.review-research-claim-method-and-inference`

</details>

## 100. 物理 → 数学 · 用重复测量核对真实作品，再说明理想图形要怎样证明为正五边形

纸制五边形五边第一次读数为30、30、31、30、30毫米，五角为108°、108°、107°、109°、108°。复查发现第三边尺端磨损，读数多算1毫米。修正后能证明它是正五边形吗？

<details>
<summary>参考答案与关联</summary>

修正后五边记录均为30毫米，第三边的已知偏差应从完整刻线重新测量核实。角度仍有差异，应平放后复测并检查纸张变形与读数波动。实测近似不能证明严格相等，理想图形还需证明五边等长、五角均为108°。

把可纠正的量具偏差和重复测量波动分开，辨明实物检验与几何证明的证据要求。

`physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error` → `math.evaluate-a-paper-strip-pentagon-by-separating-measurement-variation-from-geometric-proof`

</details>

## 101. 英语 → 数学 · 将长方体商品的不同棱长分配到盒的三个方向，并把朝向限制作为过滤条件

包装卡写 Two layers, three boxes in each row and two rows in each layer. 每件长宽高为6、4、3厘米，必须保持3厘米高。内箱长宽高为12、12、6厘米。整齐同向摆放时怎样转动才装得下？用英文报告总件数。

<details>
<summary>参考答案与关联</summary>

每行沿箱长排3件，每层2行。把4厘米边沿箱长、6厘米边沿箱宽，外包尺寸正好12、12、6厘米。若沿箱长排6厘米边则需18厘米。There are twelve boxes altogether.

先分清英文中的每行、每层与总数，再把每个方向的件数乘以该方向实际占用的棱长。

`english.count-each-group-versus-total-in-scene-description` → `math.test-allowed-rectangular-product-orientations-before-optimizing-a-packing-grid`

</details>

## 102. 道德与法治 → 数学 · 区分两侧各留的空隙、合计间隙、成品内径和外径

合同示例写“乙方周五向甲方交付内装60厘米宽展板的木箱，左右各留1厘米，左右箱板各厚2厘米”。甲方货架净宽65厘米。请核对交付责任，并判断能否按原约定放入货架。

<details>
<summary>参考答案与关联</summary>

乙方须在周五向甲方交付装板木箱。内宽60加2等于62厘米，外宽再加4为66厘米，超出货架1厘米。应核对外宽要求，不能把两侧各留1厘米解释成合计1厘米。

先找合同约定的交付物与两侧留量，再分开核算容纳货品所需内宽和货架限制的外宽。

`civics.match-contract-fields-to-specified-promises-and-delivery` → `math.convert-tight-fit-packing-dimensions-to-inner-and-outer-dimensions-with-clearance`

</details>

## 103. 数学 → 语文 · 在引用材料时保留对象、条件和出处

《纸盒试验表》只测试底边和为10厘米、高2厘米的长方体，底边分别为2与8、4与6。报道引作“4乘6的底一定最优”。请准确转述，另检验底边可任取正数时的最优值，并核对一条边至多4厘米时的结果。

<details>
<summary>参考答案与关联</summary>

据《纸盒试验表》，已测两款中底边4与6厘米的体积48立方厘米较大。一般体积为50−2（x−5）²，最大50立方厘米，底边均为5厘米。若指定一边至多4厘米，顶点不可取，边界4与6厘米时最大48立方厘米。

按来源标明抽样范围，用未测的顶点方案和新增限制下的边界方案分别复核最优主张。

`math.write-an-auditable-optimization-result-with-a-defined-feasible-set-and-an-independent-check` → `chinese.citation-context-boundary`

</details>

## 104. 物理 → 数学 · 在理想小孔图中用类似三角形建立像高与物高的比

理想小孔左侧60厘米处竖放高12厘米的箭头，箭尾在水平轴上，箭尖向上。孔右侧30厘米处的屏从轴上方2厘米延伸到轴下方4厘米。完整像多高？屏能看到原箭头的哪一段？

<details>
<summary>参考答案与关联</summary>

过孔光线构成的相似三角形给出像高与物高之比为30比60。完整像高6厘米，箭尖位于轴下6厘米，接不到。屏下方4厘米接到从箭尾向上8厘米那段的倒像。

用同一个孔作相似中心，先求各光线的实际落点，再与屏面上下界逐点比较。

`physics.pinhole-map-ray-endpoints-to-the-limited-receiving-screen` → `math.derive-pinhole-projection-size-and-inversion-from-two-similar-triangles`

</details>

## 105. 物理 → 数学 · 将斜边与锐角换成互相垂直的两条腿再求面积

支架的直角三角形底脚斜边长20厘米，一个锐角30°。实测只有这个底脚承受垂直压力30牛，且底脚完全接触水平面。求该处平均压强，能否直接代入整架重力90牛？

<details>
<summary>参考答案与关联</summary>

两直角边为20乘30°的正弦和余弦，即10与10√3厘米。接触面积50√3平方厘米，折合0.005√3平方米。压强为2000√3帕。该脚分担30牛，不能用整架重力。

由斜边和角还原真实接触面的两条垂直边，再把该处的受力与面积配对。

`physics.calculate-pressure-using-normal-force-and-actual-contact-area` → `math.compute-right-triangle-area-from-a-hypotenuse-and-one-acute-angle`

</details>

## 106. 语文 → 数学 · 按标号和方向核对直棱柱展开图的两端接缝

直三棱柱下底为ABC，上底对应点为D、E、F。侧面沿AD剪开，底边按AB、BC、CA排成一条。试折时工人把左端A对准右端D，发现上底无法闭合。请为操作指南补上检查步骤。

<details>
<summary>参考答案与关联</summary>

先核对三段上边依次为DE、EF、FD。左右缝边均应下端为A、上端为D，合拢时同名端点对齐。若A碰到D，说明上下端错接，先展开恢复方向，再检查上底三边能否依次闭合。

把展开图的边序和端点配对转成可观察的检查动作，用闭合失败定位接缝错误。

`chinese.turn-an-operation-effect-and-a-failure-clue-into-a-check` → `math.carry-oriented-prism-cap-markings-around-a-net`

</details>

## 107. 生物 → 数学 · 在完整记录中按首次成功位置筛选路径

某遗传模拟每轮独立等可能抽到甲或乙，抽后放回，共做4轮。把抽到甲记为成功。完整记录中第一次成功在第3轮的有几条？前两轮均为乙，是否可说第3轮必为甲？

<details>
<summary>参考答案与关联</summary>

路径为乙乙甲甲、乙乙甲乙，末轮不受限制。16条等可能记录中有2条符合，概率为八分之一。已知前两轮均为乙，第3轮为甲仍是二分之一，连续抽到乙也可能。

把独立抽取拆为先前全失败、指定轮成功和后续不限，区分完整路径概率与下一轮概率。

`biology.sex-chromosome-model-independent-events` → `math.count-first-success-at-a-fixed-step-while-allowing-later-outcomes`

</details>

## 108. 生物 → 数学 · 区分样本中零次发生和规则上不可能发生

一批100粒种子中随机抽10粒，在同一条件观察7天，以胚根露出为萌发。样本里没有一粒萌发。“样本发芽率为零”“未抽到的种子绝不会萌发”“这10粒中有11粒萌发”分别怎样判断？

<details>
<summary>参考答案与关联</summary>

样本发芽率为0除以10，即0%。未抽到的90粒仍可能有能萌发的，零次观察不能排除这种合法情形。10粒中有11粒萌发超出样本容量，才是规则上不可能。

把一致观察期内的样本计数和试验允许的结果集合分开，避免由零频数推出总体不可能。

`biology.germination-vigor-sample-rate` → `math.distinguish-zero-observed-hits-from-an-impossible-event`

</details>

## 109. 物理 → 数学 · 用分段取值画出分母带绝对值的倒数图象

直路两端相距12米，每次单程匀速走完，用带符号的速度x表示方向与快慢，单位米每秒。画用时函数，列出x取−6、−3、3、6时的点。去程每秒3米，回程每秒6米，全程平均速率多少？

<details>
<summary>参考答案与关联</summary>

x为正时用时12除以x，为负时用时−12除以x，零不可取。描点（−6，2）、（−3，4）、（3，4）、（6，2），两支在横轴上方，关于纵轴对称。往返24米用6秒，平均速率每秒4米。

将方向与速率分开，取绝对值求每段正用时，再用总路程和总时间求平均速率。

`physics.scalars-speed` → `math.draw-reciprocal-graphs-with-an-absolute-value-in-the-denominator`

</details>

## 110. 数学 → 物理 · 在恒功率模型中区分牵引力、阻力和净力

模型车保持18瓦牵引功率，阻力大小为2v牛，v是正速率，单位米每秒。比较直线y等于2v与双曲线y等于18除以v的全部交点和实际稳定速率。若直线换成y等于−2v呢？

<details>
<summary>参考答案与关联</summary>

原方程给出v²为9，数学交点为（3，6）与（−3，−6）。实际速率取正，故每秒3米时两力大小均为6牛，净力为零。改成负斜率后v²为−9，无实交点。

先由两个系数的符号判断交点，再按功率和阻力的物理定义域筛选平衡状态。

`math.determine-when-a-proportional-line-meets-a-reciprocal-curve` → `physics.compare-traction-force-and-speed-in-a-constant-power-model-with-drag`

</details>

## 111. 数学 → 物理 · 用洛伦兹力提供向心作用求圆轨道半径和周期

某非相对论带电粒子垂直进入匀强磁场，只受磁力。记录弧上三点（0，0）、（6，0）、（6，8），单位厘米。复原圆心和半径。若入射速率加倍，粒子与磁场均不变，半径和周期怎样变？

<details>
<summary>参考答案与关联</summary>

前后两条弦的中垂线分别为横坐标3、纵坐标4，圆心（3，4），半径5厘米。由电荷量绝对值乘速率和场强等于质量乘速率平方除以半径，半径正比于速率，新半径10厘米。周期为周长除以速率，保持不变。

先从轨迹格点恢复物理半径，再由磁力提供向心力的条件检验半径与周期的变化。

`math.recover-a-circular-arcs-radius-from-three-grid-points` → `physics.derive-radius-and-period-for-perpendicular-orbits-in-a-uniform-magnetic-field`

</details>

## 112. 数学 → 物理 · 从磁通—时间图的斜率和匝数求感应电动势

长10米的细导线弯成单匝闭合扇形，两条半径各2米。匀强磁场垂直线圈平面，方向不变，0.5秒内由0.1特斯拉均匀增至0.4特斯拉。求扇形面积和感应电动势大小。

<details>
<summary>参考答案与关联</summary>

弧长为10减4即6米，扇形面积为弧长乘半径的一半，即6平方米。磁通量由0.6增至2.4韦伯，感应电动势大小为1.8除以0.5即3.6伏，单匝不再另乘匝数。

守恒的是导线全长，须先扣掉两条半径才能算出闭合面积，再据磁通变化率求电动势。

`math.preserve-wire-length-while-reshaping-a-square-into-a-sector` → `physics.estimate-induced-emf-from-a-flux-versus-time-slope-and-account-for-turn-count`

</details>

## 113. 物理 → 数学 · 复合两次反比例关系时保留被排除的零点

两台车都在同向牵引力下匀速运动，甲乙机械输出功率分别为120瓦与180瓦。调节负载使两车牵引力大小相同。甲速率为x，先求牵引力，再求乙速率关于x的式子。能取x为0吗？

<details>
<summary>参考答案与关联</summary>

牵引力为120除以x牛，乙速率为180除以该力，即1.5x米每秒。须有x为正。虽然化简式在0处有值，原式除数不能为0，有限牵引力在静止时也不提供120瓦机械输出。

连续使用机械输出功率与牵引力、速率的关系，消去共同的力后仍保留原来排除的零点。

`physics.infer-a-steady-traction-force-from-mechanical-output-power-and-speed` → `math.compose-two-reciprocal-functions-and-retain-the-excluded-zero`

</details>

## 114. 物理 → 数学 · 把先后关于两条垂直坐标线的反射合成为绕交点半转

俯视两面相互垂直的理想平面镜，镜面分别在直线x等于2和y等于1上。点光源在（5，3），先关于第一面镜成像，再将此像关于第二面镜成像。写出两次像点，用中点核验最终变换，并判断能否用屏接到最终像。

<details>
<summary>参考答案与关联</summary>

第一次像点为（−1，3），第二次为（−1，−1）。原光源与末像的中点为（2，1），正是两镜交点，等效于绕交点半转。两次平面镜成像都是虚像，不能在像点放屏接到实像。

按两次物像到镜面的等距关系计算坐标，再由原像连线中点验证半转中心。

`physics.mirror-virtual-image` → `math.compose-reflections-in-perpendicular-axes-as-a-half-turn-about-their-intersection`

</details>

## 115. 道德与法治 → 数学 · 按不同单价合并圆盘与等宽圆环的成本函数

圆桌垫内盘半径r分米，外加10厘米宽圆环。内盘每平方分米2元，圆环每平方分米3元，整件优惠5元。预算90元，需内盘半径至少3分米。用π约为3.14判断够不够。

<details>
<summary>参考答案与关联</summary>

环宽1分米，实付为2πr²加3π乘（2r加1）再减5元。正半径越大价格越高，取最低要求3分米已需39π减5，约117.46元，预算不足。

按实际面积拆开两种单价，最后只扣一次整件优惠，再用需求下限检查预算。

`civics.budget-for-need-before-promotion` → `math.weight-an-inner-disk-and-its-border-at-different-unit-area-rates`

</details>

## 116. 语文 → 数学 · 分别求涨价与降价两种需求规则下的最优整数价格

售卖记录表以10元为基准价，日销30件，单位成本6元。模型规定每涨1元少卖4件，每降1元多卖2件。只考虑6至17元的整数价。分别求两段最高日利润，注明结论范围。

<details>
<summary>参考答案与关联</summary>

涨x元的日利润为120加14x减4x²，顶点在1.75，比较涨1元的130元与涨2元的132元，选12元。降y元的日利润为120减22y减2y²，含原价时最高120元，严格降价则降1元得96元。给定范围内12元最优。

以基准价为界读取表中变化率，按整元和每日单位检验两段顶点或边界，避免把模型结论外推。

`chinese.information-table-summary` → `math.compare-optimal-integer-price-changes-under-different-upward-and-downward-demand-rates`

</details>

## 117. 物理 → 数学 · 区分求根公式的精确值与近似值

直棒的设计长度x以厘米计，满足x²−4x−1等于0。请给出正根的精确值和保留到0.01厘米的近似值。希望直接读到0.01厘米，现有量程5厘米、分度值0.01厘米的卡尺和量程20厘米、分度值1毫米的直尺，选哪件？

<details>
<summary>参考答案与关联</summary>

公式法得x为2±√5，负根不符合长度要求。精确长度为（2加√5）厘米，约4.24厘米。卡尺量程足够且分度值符合要求，直尺一格为0.1厘米，较粗。

先把数学精确根转成测量任务要求的精细程度，再检查量具可读的最小刻度与量程。

`physics.pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape` → `math.test-the-rounding-of-an-irrational-quadratic-root-against-the-original-equation`

</details>

## 118. 数学 → 物理 · 用初位置、初速度和加速度写同一时段的位置式

小球自地面竖直上抛，初速度每秒20米，向上为正，忽略空气阻力，重力加速度大小取每二次方秒10米。写出回到地面前含两端的高度式，判断15米、20米和25米各能达到几次。

<details>
<summary>参考答案与关联</summary>

高度为20t−5t²，即20−5（t−2）²米，时间从0至4秒。顶点在2秒，高20米。15米在1秒和3秒各达到一次，20米仅在2秒达到，25米不能达到。

从有符号的初速度与加速度写出高度函数，再把顶点和交点限制在实际飞行时段内。

`math.distinguish-a-vertex-value-from-the-number-of-horizontal-line-intersections` → `physics.separate-initial-position-and-displacement-in-a-constant-acceleration-quadratic`

</details>

## 119. 数学 → 物理 · 统一转数、周期、角速度与线速度的计量

六枚完全相同的叶片等角分布，叶轮每分钟匀速转120圈，半径0.2米。忽略标记时外观首次重合与跟踪某一片回到原位分别需多久？求叶尖速率。

<details>
<summary>参考答案与关联</summary>

每秒转2圈，单片周期0.5秒。外观转60°就重合，首次需十二分之一秒。角速度为每秒4π弧度，叶尖速率为每秒0.8π米。

将图形重复所需角度与物质点转一整周分开，求实际叶尖速率必须使用真实转速。

`math.distinguish-a-rotor-pattern-period-from-a-marked-blade-period` → `physics.convert-cycle-count-period-angular-speed-and-tangential-speed-consistently`

</details>

## 120. 数学 → 语文 · 在自然语言论证中识别偷换概念

同一批卡片中按“有四个直角”数出12张矩形，按“四边相等”数出9张菱形，其中有4张正方形。解说先用上述定义，随后又说“矩形不含正方形，所以一共21张不同卡片”。请纠正并指出概念变化。

<details>
<summary>参考答案与关联</summary>

同时满足两种定义的正是4张正方形，至少属于一类的有12加9减4即17张。后一句把矩形换成非正方形的矩形，若用新口径就要把原来的12改成8。

沿用首次计数的类别定义检查交集，找出换用狭义概念却保留原数字造成的重复统计。

`math.count-overlap-of-rhombi-and-rectangles` → `chinese.keep-one-referent-to-detect-equivocation`

</details>

## 121. 物理 → 数学 · 连接菱形中心到各顶点的中点判断内图边长

菱形密封框两条对角线为12厘米与16厘米。将中心到四个顶点的四条线段各取中点，顺次连成内框。其内部就是垂直于拉开方向的有效面积。外压100千帕、内压80千帕，求内框边长和仅由压强差产生的阻力。

<details>
<summary>参考答案与关联</summary>

原菱形边长为√（6²加8²）即10厘米，内框各边是对应三角形的中位线，长5厘米。内框对角线为6和8厘米，面积24平方厘米即0.0024平方米。阻力为20000乘0.0024即48牛。

先用中位线确定内框实际尺度，再把内外压强差作用于有效投影面积而非整个外框。

`physics.compute-an-air-pressure-separation-force-from-a-projected-opening` → `math.halve-rhombus-radii-to-build-inner-copy`

</details>

## 122. 数学 → 语文 · 核对影音转成文字时是否保留关键条件

折纸视频第一段画面是非正方形矩形，第二段是非正方形菱形。旁白分别说“沿对边中点连线对折”和“沿对角线对折”，两次都完全重合。字幕却写“两种纸片任选这两种折法都重合”。怎样校订？

<details>
<summary>参考答案与关联</summary>

应标明矩形沿任一对边中点连线可以重合，沿对角线不能。菱形沿任一对角线可以重合，沿对边中点连线不能。字幕还应保留非正方形限制，正方形两类折法都行。

对齐视频中的图形身份、折痕与旁白，检查文字合并两个片段时是否删去了决定结论的条件。

`math.distinguish-diagonal-and-midline-mirrors` → `chinese.check-a-cross-media-accessibility-summary-against-the-source`

</details>

## 123. 英语 → 数学 · 从裁后正方形还原矩形两边并列方程

英文订单写 Six identical rectangular sheets, 48 square centimetres each. Carton size pending. 每片沿长边方向裁短2厘米，宽度不变，余下正方形。求原片尺寸及六片原总面积，能填运输箱尺寸吗？

<details>
<summary>参考答案与关联</summary>

设正方形边长x厘米，原长x加2、宽x，两边乘积48。分解得（x加8）（x−6）等于0，取x为6。原片8厘米乘6厘米，六片总面积288平方厘米。pending 表示箱尺寸未确认，还缺厚度、排放及留量信息。

先识别订单中每片而非整批的面积，逆推裁切前的尺寸，并将推得的数据同待确认字段分开。

`english.check-that-an-english-order-specifies-the-serving-unit` → `math.reconstruct-rectangle-from-trimmed-square`

</details>

## 124. 物理 → 数学 · 在拼图配方中确定缺角的面积和边长

一块正方形接触垫由3块各20平方厘米的拼片和一个正方形角块无重叠拼成，总面积100平方厘米。移走角块后其余三块仍完全接触桌面，垂直压力变为原来的四分之三。求角块边长及新旧平均压强之比。

<details>
<summary>参考答案与关联</summary>

角块面积为100减60即40平方厘米，边长为2√10厘米。新面积为原来的0.6，压力变为原来的0.75，压强比为0.75除以0.6即1.25，增加25%。

用拼图的面积守恒还原缺角尺寸，再分别计算受力与有效接触面积改变的倍率。

`physics.choose-a-pressure-control-when-both-force-and-area-change` → `math.supply-missing-corner-in-geometric-completion`

</details>

## 125. 数学 → 地理 · 用服务门槛、顾客出行范围和竞争解释服务网点布局

两处服务点每天固定成本均为120元，每名顾客一单。甲每单毛利8元，路网内预计30人购买。乙每单毛利5元，地图圆圈里有60人，但道路时间达标且愿购买的只有48人。先判断两点能否保本，若净利润相同优先服务更多人，应选哪处？

<details>
<summary>参考答案与关联</summary>

甲须15单保本，乙须24单，两点均过门槛。甲净利润为8×30减120即120元，乙为5×48减120也为120元。应选乙，可多服务18人，不能把圆圈内60人都当作订单。

用实际可达顾客量核算保本门槛，在利润相同后再按服务人数作第二次比较。

`math.choose-higher-volume-from-equal-profit-roots` → `geography.consumer-service-threshold-range-and-catchments`

</details>

## 126. 语文 → 数学 · 在叠放图中用角度识别不同大小的等腰直角三角形

三张三角形透明片叠在一起，甲和乙的锐角均为45°、45°，斜边分别为4厘米和8厘米。丙的两锐角为30°、60°。要给低年级读者解释哪些是等腰直角三角形，应只列边长还是画分层标角图？说明理由。

<details>
<summary>参考答案与关联</summary>

选分层标角图。甲乙的第三角均为90°，两个锐角相等所以各自有两边相等，大小不同仍属同一类型。丙也有直角但两锐角不同。只列斜边长无法说明形状。

以读者需要辨认的角关系为依据选择说明方法，用分层图消除重叠和尺寸差异的干扰。

`chinese.choose-expository-methods-that-make-a-feature-clear` → `math.recognize-overlaid-right-isosceles-triangles`

</details>

## 127. 语文 → 数学 · 在同顶点的平行截线图中不重复地数相似三角形对

三角形ABC中有三条平行于BC的内部截线，两端分别在AB、AC上。只考虑以A为顶点、以上述平行线段或BC为底的三角形。请按从小到大的顺序编号，再按固定第一个编号的顺序说明共有多少对相似三角形。

<details>
<summary>参考答案与关联</summary>

从A向外依次编号1至4。因底边平行且顶角相同，任意两个都相似。先列1与2、3、4，再列2与3、4，最后列3与4，共6对。先按空间位置编号，再按编号递增配对，可避免反向重复。

区分空间排列和逻辑枚举两层说明顺序，使读者能检查相似图形配对是否重漏。

`chinese.exposition-structure-relationship` → `math.count-similar-triangle-pairs-in-parallel-stack`

</details>

## 128. 地理 → 数学 · 从平行截线的长度反求三角形内接正方形的边长

等腰三角形场地底边60米、高40米。内接正方形底边在场地底边上，上方两顶点各在一腰。按底边水平绘制整块场地，可用图幅宽15厘米、高10厘米。在1比300、1比400、1比500中选最大可用比例尺，并求正方形图上边长。

<details>
<summary>参考答案与关联</summary>

设实际边长x米，截线相似比给出x除以60等于（40−x）除以40，得x为24。1比300时底宽20厘米超限，1比400时底宽15厘米、高10厘米刚好，为最大可用比例尺。正方形图上边长6厘米。

先用平行截线求内接图形实长，再按整块场地宽高选比例尺，统一换算局部长度。

`geography.choose-the-most-detailed-scale-that-fits-two-paper-dimensions` → `math.pep9b-old-inset`

</details>

## 129. 数学 → 地理 · 对齐坐标参考时检查经纬轴、单位和坐标转换

一幅地理数据表的控制点坐标为东经120°30′、北纬30°30′。导入栏按经度、纬度排列，要求十进制度且参考系与原表相同。有人输入120.30和30.30。请更正，并说明要计算该纬度正弦时如何设计算器。

<details>
<summary>参考答案与关联</summary>

每度60分，30′等于0.5°。应填120.5和30.5。参考系相同，只需转换角度写法并核对控制点位置。计算器设为度数模式，输入30.5求正弦，约0.5075。

把坐标轴顺序、度分单位与参考系分别核对，防止误将角分直接写到小数点后。

`math.pep9b-old-minute` → `geography.coordinate-reference-with-axis-units-assignment-and-transform`

</details>

## 130. 数学 → 物理 · 用穿透后强度解释 X 射线投影对比及层叠

边长4厘米的均匀正方体竖直放置，平行光束水平照射，记录屏垂直光束。先正对一个侧面，再绕竖直轴转45°。求两次正投影宽高。若同一材料越厚透过越少，且透过越少显示越暗，转后投影中央与靠边处哪里较暗？

<details>
<summary>参考答案与关联</summary>

正对时宽高均为4厘米。转45°后宽为底面对角线4√2厘米，高仍为4厘米。穿过中央的水平光路沿另一条对角线，厚度大于靠边处，所以中央较暗。相同材料的明暗差也可能来自穿透厚度变化。

从正方体朝向同时读出投影外形和内部光程，区分图像宽度与同一像素对应的穿透厚度。

`math.pep9b-old-cube` → `physics.interpret-x-ray-projection-contrast-as-transmitted-intensity-through-overlapping-materials`

</details>

## 131. 物理 → 数学 · 用非负乘积界判断逐项相乘所得不等式和等号

同一批小灯的额定值是6伏、0.5安。测得甲、乙两个工作点满足0≤U甲≤U乙、0≤I甲≤I乙。证明实际功率的大小关系。若只有电压严格增大，功率一定严格增大吗？再算乙在5伏、0.4安时的功率。

<details>
<summary>参考答案与关联</summary>

由非负性，U甲I甲≤U乙I甲≤U乙I乙。若两电流都为零，即使电压严格增大，两功率也都为零。乙的实际功率为5×0.4＝2瓦，额定功率6×0.5＝3瓦不能替代实际值。

用工作点实测值组成两个非负乘积，能逐项比较实际功率，同时检查零电流是否使严格大小关系失效。

`physics.compare-rated-and-actual-power-using-the-device-terminal-values` → `math.multiply-nonnegative-inequalities-and-test-strictness-at-zero`

</details>

## 132. 数学 → 物理 · 比较闭合电路的内耗、负载功率及能量交付比例

理想化电源电动势6伏、内阻1欧，取电流数值0≤x≤6。端电压为6−x伏。求负载功率等于、大于、小于9瓦的各自范围。端电压比最大功率时高就能输出更多功率吗？

<details>
<summary>参考答案与关联</summary>

功率x(6−x)＝9−(x−3)²瓦。等于9只在x＝3，大于9无解，小于9为0≤x＜3或3＜x≤6。重根两侧差值都为负。比如x＝2时端电压4伏比3伏高，功率却只有8瓦。

把负载功率和峰值之差写成负平方，可以解释重根两侧功率都下降，以及高端电压不能单独保证高输出。

`math.solve-quadratic-inequalities-with-one-distinct-double-root-without-a-sign-flip` → `physics.compare-how-load-changes-affect-terminal-voltage-current-and-internal-loss`

</details>

## 133. 物理 → 数学 · 二次式无实根时，用开口或配方判定全程符号

两只电阻的阻值模型为甲(x²−4x＋8)欧、乙3欧，x为实数。先证明阻值差全程同号，再判断相同时间内串联和并联时哪只发热多，电源电压非零，忽略温度影响。

<details>
<summary>参考答案与关联</summary>

甲减乙为x²−4x＋5＝(x−2)²＋1，恒正，判别式也为−4。串联同电流，按I²Rt知甲多。并联同电压，按U²t/R知乙多。

用配方证明电阻次序在所有参数下不变，再确定电路中保持相同的量，才能正确比较两种情况下的发热量。

`physics.separate-fixed-current-and-fixed-voltage-heating-comparisons` → `math.read-a-constant-nonzero-quadratic-sign-when-there-are-no-real-roots`

</details>

## 134. 数学 → 语文 · 用同一对象、时间与范围检验自相矛盾

同一场测试中，甲断言“存在实数x使(x−2)(x−a)＜0”，乙说“没有这样的x”。将a视为同一个固定实数，分情况写出解集。若甲用a＝3、乙用a＝2，两句实测报告还矛盾吗？

<details>
<summary>参考答案与关联</summary>

a＜2时为a＜x＜2，a＞2时为2＜x＜a，a＝2时平方不能为负，解集为空。同一参数下两断言互相否定。改用不同参数时两句都能为真，缺少同一条件，不能判为自相矛盾。

按两个根的次序和重合情况列出解集，可为辨别同一条件下的矛盾与更换条件后的不同结论提供可核实例证。

`math.compare-which-of-two-symbolic-roots-comes-first-when-a-parameter-varies` → `chinese.check-matched-time-and-scope-before-claiming-contradiction`

</details>

## 135. 物理 → 数学 · 随参数检查首项符号和退化，并保留原不等式

同一时段装置输入200焦，有用输出100焦，其他输出为100−ax²＋2x焦，其中−1≤a≤1、0≤x≤3。没有其他能量交换。要求装置储能不减少，按a的符号求可用的x。

<details>
<summary>参考答案与关联</summary>

储能变化为200−100−(100−ax²＋2x)＝ax²−2x，须非负。a＜0时正x都不行，只有0。a＝0时退化为−2x≥0，也只有0。a＞0时除0外还需x≥2/a，故0＜a＜2/3时仍只有0，2/3≤a≤1时再加闭区间[2/a,3]。

在相同时间窗内先扣除两类输出得到储能差，再按最高次系数正负和退化情况求解，可以保留原始能量约束与控制范围。

`physics.balance-energy-input-output-and-storage-over-a-chosen-interval` → `math.classify-a-parameterized-leading-coefficient-before-solving-a-quadratic-inequality`

</details>

## 136. 数学 → 语文 · 结合上下文解释长句里的否定范围和语气

报告写“对任意实数x，指标x²−6x＋m都不会低于零”。编辑改成“任何时候都不等于零且不低于零”。两个说法分别要求m满足什么条件？举一个能看出改动的例子。

<details>
<summary>参考答案与关联</summary>

指标为(x−3)²＋m−9，开口向上，最低点在x＝3。原句允许最低值为零，要求m≥9。改句排除零，要求m＞9。m＝9、x＝3时原句成立，改句不成立。

找出顶点处的临界值，能精确检查否定词究竟排除负值还是连零也排除，防止改写扩大否定范围。

`math.set-a-quadratic-all-real-sign-condition-using-opening-and-vertex-height` → `chinese.resolve-negation-and-scope-in-a-complex-sentence`

</details>

## 137. 物理 → 数学 · 把二次不等式的多段解集转成可用整数而不重计

模拟低压电源限额为50瓦，控制器只接受同时总功率严格低于50瓦的整数挡位n，0≤n≤10。两支路同时工作，功率分别为20瓦和39−(n−5)²瓦。两支路单独工作都合格，哪些挡位能同时用？

<details>
<summary>参考答案与关联</summary>

合计59−(n−5)²＜50，故(n−5)²＞9，得n＜2或n＞8。与挡位范围相交得到0、1、9、10，共4挡。2和8恰好50瓦，按题设剔除。单支路合格不能代替并发核算。

先合计同时工作的负载，再把严格二次不等式的两段解分别转成挡位编号，能避免误收边界挡位。

`physics.budget-the-simultaneous-load-in-a-rated-low-voltage-supply-model` → `math.turn-separated-quadratic-solution-intervals-into-feasible-integer-inputs`

</details>

## 138. 数学 → 地理 · 从同基准水位表判断风暴潮与天文高潮叠加

某海湾同基准记录0、1、2、3、4时的天文潮位分别为1、2、1、2、3米，气象增水为0、1、1、0.5、0.2米，两列均按相邻时刻线性插值。总水位在1时出现局部峰值，是否也是这四小时最高值？

<details>
<summary>参考答案与关联</summary>

两列相加得到1、3、2、2.5、3.2米。各段线性，比较转折和两端即可。1时的3米高于相邻两值，但4时端点的3.2米更高。气象增水最大时并不必然达到最高总水位。

把同一基准的天文潮和增水逐时叠加，再检查每段端点，能区分局部潮峰、气象增水峰值与全时段最高水位。

`math.compare-interior-turning-peaks-with-all-candidate-values-for-a-global-extreme` → `geography.storm-surge-astronomical-tide-and-inland-exposure`

</details>

## 139. 数学 → 物理 · 用振荡衰减包络解释有损 LC 回路的能量去向

无外部驱动的有损振荡模型中，相邻同向峰间隔恒为2毫秒，第n个间隔后的峰值与初始峰值之比为t＝2^(−n)。某时满足2t²＋t−1＝0。求经过的间隔数和时间，并说明峰值降低是否表示周期缩短。

<details>
<summary>参考答案与关联</summary>

因式分解得(2t−1)(t＋1)＝0。指数幂恒正，舍去−1，保留t＝1/2。故n＝1，用时2毫秒。峰值衰减反映能量耗散，题设同向峰间隔未变，周期没有缩短。

用非负时间对应的正指数幂表示衰减比，能排除不可能的代数根，并把包络变化同周期读数区分开。

`math.solve-an-exponential-equation-by-substituting-a-strictly-positive-new-variable` → `physics.diagnose-damped-lc-oscillations-from-waveform-envelope-and-energy-loss`

</details>

## 140. 数学 → 物理 · 用参考点标定传感器的灵敏度与偏置，并查线性范围和分辨率

某位移传感器在线性段内，0毫米读2.000伏，100毫米读2.010伏。目标读数为2.008伏。试算50毫米时读数只差0.003伏，能说位移误差小于1毫米吗？再用79和81毫米给出夹住目标的依据。

<details>
<summary>参考答案与关联</summary>

灵敏度为0.0001伏每毫米，零点偏置2伏。目标对应80毫米，50毫米相差30毫米。79和81毫米分别读2.0079和2.0081伏，残差异号，线性递增保证根在两者之间。

由两点标定的灵敏度可把电压残差换回位移误差，避免把数值很小的输出差当成输入已接近目标的证明。

`math.distinguish-a-small-equation-residual-from-a-certified-input-error` → `physics.use-two-point-sensor-calibration-and-check-linear-range-offset-and-resolution`

</details>

## 141. 数学 → 生物 · 用相邻倍数检验种群的短期指数增长

等时间记录某种群数量为12、24、48。假定短期内资源条件保持不变，按相邻倍数延续到第4期，最初记为第0期。第一次至少96和第一次严格超过96分别在哪一期？

<details>
<summary>参考答案与关联</summary>

相邻比都为2，相邻差为12、24，故采用12×2ⁿ。第2期48，第3期96，第4期192。连续边界是n＝3，至少96取第3期，严格超过取第4期。不能据三个观测值断定长期都翻倍。

先依据相邻倍数选择短期增长模型，再代回整数周期核对是否允许相等，可区分达到与越过数量门槛。

`math.round-a-continuous-threshold-time-to-the-first-valid-integer-period` → `biology.ecology-exponential-growth-ratio-and-short-window`

</details>

## 142. 数学 → 地理 · 比较同一自转时间内不同纬线上的转角和路程

用自转一周24小时的模型比较半径分别为R和R/2的两条纬线。在各自纬线所在平面，半径在6小时内扫过多大扇形面积？同时比较两地随自转走过的弧长。

<details>
<summary>参考答案与关联</summary>

转角同为2π×6/24＝π/2，属于一整周以内。面积占整圆的θ/(2π)，所以S＝θr²/2。两面积为πR²/4与πR²/16，弧长分别为πR/2与πR/4。角速度相同，路程比为2，面积比为4。

同一自转时段提供相同圆心角，可对照弧长随半径一次变化和扇形面积随半径平方变化的不同规律。

`math.trig-radian-sector-area` → `geography.compare-rotation-distance-at-equal-time-on-different-parallels`

</details>

## 143. 物理 → 数学 · 用二倍角正切式并区分原角与二倍角的缺失位置

入射光方向固定，镜面在入射平面内转x，且转动过程中光始终落在反射面上。已知反射方向的转角为2x。若tan x＝1/2，求转角的正切。作为纯角度核对，x＝45°或90°时能否直接用同一分式？

<details>
<summary>参考答案与关联</summary>

法线随镜面转x，入射方向固定，按法线对称得到反射方向转2x。代入2tan x/(1−tan²x)得4/3。45°时分母为零，tan90°无定义。90°时tan x无定义，但直接看tan180°＝0。

把镜面转角与反射方向的转角分开，可以分别检查原角正切和二倍角正切的存在条件。

`physics.predict-output-motion-from-a-rotated-plane-mirror-with-a-fixed-incident-ray` → `math.trig-double-tangent-and-undefined-values`

</details>

## 144. 数学 → 物理 · 同时核对相位与振幅，判断减弱点能否完全相消

两列波在同一点的位移为3sin(ωt＋π/3)和3sin(ωt−π/3)毫米。用平均相位与半相位差求合振幅。若另一次两波恰好反相而振幅分别为3、2毫米，会完全静止吗？

<details>
<summary>参考答案与关联</summary>

平均相位ωt，半差π/3。展开正弦和后余弦项相消，合位移6sin(ωt)cos(π/3)＝3sin(ωt)毫米，振幅3毫米。另一次反相但振幅相差1毫米，合振幅仍有1毫米。

把两列波写成平均相位加减半差，可以看出相位差怎样改变叠加幅度，也能说明反相之外仍需等幅才会完全相消。

`math.trig-sum-to-product-via-mean-and-half-gap` → `physics.use-phase-and-amplitude-together-to-distinguish-attenuation-from-perfect-cancellation`

</details>

## 145. 数学 → 物理 · 从正弦电压式同时读峰值与首次峰值时刻

电压u＝−3sin(2πt)＋4cos(2πt)伏，t以秒计且从0开始。写成5sin(2πt＋φ)，取0≤φ＜2π。求峰值和首次达到正峰值的时刻，注意初相象限。

<details>
<summary>参考答案与关联</summary>

展开得cosφ＝−3/5、sinφ＝4/5，故φ＝π−arctan(4/3)，在第二象限。峰值为5伏。初相已过π/2，下一次正峰对应5π/2，所以t＝(5π/2−φ)/(2π)≈0.898秒。

由正弦、余弦系数的符号确定初相，能避免只用锐角反算而把已经过去的电压峰值误作下一次峰值。

`math.trig-combine-shared-frequency-sine-cosine-into-one-wave` → `physics.sine-ac-instant`

</details>

## 146. 物理 → 数学 · 用三顶点位置向量平均证明三条中线经过同一点

均匀三角薄片顶点位置向量为a、b、c。已知该薄片的重心在各条中线上。证明向量g＝(a＋b＋c)/3给出的点同时在三条中线上。演示中若从两个不同顶点分别悬挂，应怎样核验？

<details>
<summary>参考答案与关联</summary>

令m＝(b＋c)/2，则g＝a＋2(m−a)/3，位于A到对边中点的中线上。轮换a、b、c同理，三线共点。分别悬挂并在薄片上描出过悬点的铅垂线，两线应交在g处。一次悬挂只能确定一条线。

把三个顶点的位置平均改写为每条中线上的分点位置，能为两次悬挂得到的重心交点提供独立的几何核验。

`physics.test-center-of-gravity-with-two-suspensions` → `math.vector-triangle-centroid-by-averaging-three-position-vectors`

</details>

## 147. 数学 → 物理 · 用辐照、集热面积和有效日照时长核算可用热量

三棱柱形集热模型的两个底面均为直角边3米、4米的直角三角形，三个侧面以3、4、5米边为底，对应面内高分别为2.5、2.5、2.9米。只在三个侧面铺集热片。求总表面积和铺片面积。若每个侧面平均接收200瓦每平方米，利用率50%，2小时收热多少千瓦时？

<details>
<summary>参考答案与关联</summary>

侧面逐块求得7.5、10、14.5平方米，合计32平方米。两底共12平方米，总表面积44平方米。面内高不同不能用底周长乘同一高。铺片接收功率32×200＝6400瓦，收热6.4×0.5×2＝6.4千瓦时。

逐面核对棱柱的面内高和实际覆盖范围，能给辐照功率计算选对受光面积，避免把未铺设的底面也计入。

`math.space-find-a-prism-surface-area-by-summing-congruent-bases-and-side-faces` → `physics.accumulate-solar-thermal-energy-from-irradiance-area-effective-hours-and-efficiency`

</details>

## 148. 生物 → 数学 · 根据实际记录计算均值上下一个标准差内的样本占比

同一批六只家蚕的体长依次为28、28、30、30、32、32毫米。以6作方差分母，求落在均值上下一个标准差闭区间内的实测比例。能直接写约68%吗？

<details>
<summary>参考答案与关联</summary>

均值30毫米，方差16/6平方毫米，标准差约1.63毫米。闭区间约为[28.37,31.63]毫米，只有两只30毫米的落入，比例2/6＝1/3。实测分布未给出正态假设，不能套固定比例。

家蚕体长的均值不能替代每只个体的观测值，逐条核对区间才能得到这组记录真正覆盖的比例。

`biology.silk-average-individual` → `math.stat-count-observed-records-in-a-mean-plus-or-minus-standard-deviation-band`

</details>

## 149. 数学 → 生物 · 比较纸面模拟的平均水平与波动

两轮同规模的纸面种群模拟，甲三次记录为8、10、12，乙为9、10、11。甲报告方差8/3，软件却给4。复核差异，再统一用有效次数作分母比较波动。

<details>
<summary>参考答案与关联</summary>

甲均值10，离差平方和8，除以3是8/3，按样本方差校正除以2则为4。乙均值也为10，离差平方和2，除以3为2/3。同用3作分母时甲波动较大。

先查模拟中的有效重复次数和方差分母，能区分软件约定造成的数值差异与两组记录实际波动的差异。

`math.stat-reconcile-the-n-and-n-minus-one-variance-conventions-in-software-reports` → `biology.sample-repeat-spread`

</details>

## 150. 英语 → 数学 · 用同一组权重重新比较分层比率来定位合计反转

英文调查页的“yes / surveyed”按初中、高中列出，A校为9/10、40/80，B校为64/80、4/10。逐组与合计比较，再按两学段各占一半重算，写一句范围准确的英文结论。

<details>
<summary>参考答案与关联</summary>

初中A为90%、B为80%，高中A为50%、B为40%。合计A为49/90，低于B的68/90，因B的初中样本占比更高。等权后A为70%、B为60%。可写“With equal weights for the two groups, support was higher at A among the students surveyed.”

给英文调查表中的赞成人数配回各自分母，再固定学段权重，能区分样本构成造成的合计反转和组内差异。

`english.comparative-survey-report-preserve-group-base` → `math.stat-account-for-composition-reversals-by-holding-stratum-weights-fixed`

</details>

## 151. 物理 → 数学 · 根据系统通过条件选择交集模型或对立事件模型

纸面电路模型中两个开关独立闭合的概率分别为0.8和0.6，其余连接完好。图甲从M经第一开关到K，再经第二开关到N，别无支路。图乙两开关各自跨接M、N。分别求M、N之间导通的概率。

<details>
<summary>参考答案与关联</summary>

甲只有一条路径，串联要求两者都闭合，概率0.8×0.6＝0.48。乙两支路共用两端，并联时至少一条闭合即可，概率1−0.2×0.4＝0.92。

按节点复原串并联关系，可以判断导通事件要取两个条件的交集，还是取两条路径都失败的对立事件。

`physics.identify-series-and-parallel-by-shared-endpoints-after-redrawing` → `math.prob-compare-all-required-success-with-at-least-one-sufficient-success-in-reliability`

</details>

## 152. 生物 → 数学 · 用变化的阶段成功率计算固定位置的首次成功概率

遗传概率纸牌游戏每轮独立，从本轮四张等可能的卡中抽一张。前三轮目标标记卡分别有1、2、3张，第四轮另换一套。首次抽到目标卡恰在第三轮的概率多大？前两轮落空能否保证第三轮一定中？

<details>
<summary>参考答案与关联</summary>

前两轮都落空再在第三轮命中，概率为3/4×2/4×3/4＝9/32。第四轮结果不限。第三轮的条件概率仍为3/4，没有必中保证。各轮卡片构成不同，不能把前三轮都按同一成功率处理。

从每轮等可能的组合卡片数读出本轮概率，可以把阶段条件的改变和前几轮偶然结果的影响分开。

`biology.sex-chromosome-model-independent-events` → `math.prob-calculate-first-hit-probabilities-in-independent-stages-with-varying-rates`

</details>

## 153. 数学 → 语文 · 用可成立的异议检验并修订原论证

原稿断言“任意两件事相互独立，三件事同发的概率就等于三个概率的乘积”。四个等可能结果为甲乙丙丁，A含甲乙，B含甲丙，C含甲丁。用数据指出推理漏洞并改写原句。

<details>
<summary>参考答案与关联</summary>

三事件概率均为1/2，任意两者交集都只有甲，概率1/4，故两两独立。三者交集仍为甲，概率1/4而非1/8。反例否定由两两独立推到三者联合乘积的步骤。应改为“三事件相互独立时，同发概率等于三个概率的乘积”。

用有限结果表先保留原论证前提再检验结论，可以准确指出异议攻击的是推理步骤，并据此收紧表述。

`math.prob-show-that-pairwise-independence-does-not-fix-a-triple-intersection` → `chinese.revise-an-argument-by-testing-a-fair-objection`

</details>

## 154. 生物 → 数学 · 把不同概率条件的预期次数分别算出再汇总

两个批次分别随机抽取40粒、60粒种子，按同一观察期限与萌发标准记录。模型给两批的萌发概率分别为0.9、0.6，实测分别萌发34粒、38粒。比较各批和合计的预期与实测，能据合计相同认定每批吻合吗？

<details>
<summary>参考答案与关联</summary>

甲预期36粒，实测少2粒，样本发芽率85%。乙预期36粒，实测多2粒，样本发芽率约63.3%。合计预期与实测都是72粒，两批偏差方向相反。合计相等不能证明各批概率都准确，抽样也会有波动。

先在每个批次内按有效粒数估计发芽率，再按各批机会次数汇总预期，可以发现总体相符掩盖的分组差异。

`biology.germination-vigor-sample-rate` → `math.prob-sum-separate-model-expected-counts-when-repeat-batches-have-different-rates`

</details>

## 155. 生物 → 数学 · 按记录编号核查统计软件的放回选项

藻类相册中01号样本有正、侧两张图，02号样本有一张图，三个视图的长度栏都写20微米。软件声明“按样本编号不放回选两个”。若输出01正、01侧，哪里出了问题？若输出01正、02正，能凭长度相同判错吗？

<details>
<summary>参考答案与关联</summary>

第一组是两个视图却只有一个样本编号，违反样本不重复的约定，应检查是否误按图片抽取或允许放回。第二组编号不同，长度相同不构成重复抽中。仅凭这次不重复也不能证明软件一定关闭了放回。

给多视图记录找回原样本编号，能把观测值相同、图像不同和同一个体被重复选中三种情况区分开。

`biology.count-unique-algal-records-by-sample-id-across-image-views` → `math.audit-sampling-software-by-record-id-and-replacement-setting`

</details>

## 156. 道德与法治 → 数学 · 把均匀随机小数等分映射成连续编号

班会公布等机会抽签规则，四名候选人编号00到03。从[0,1)均匀抽取u，取4u向下取整。u为0、0.249、0.25、0.999时各选谁？有人要把00作废重抽，是否符合公示规则？

<details>
<summary>参考答案与关联</summary>

依次为00、00、01、03。四段各长1/4，左闭右开，00有同样的机会。把00作废会取消第一人的机会，应保留原始随机数与名单，按已公布的边界复核。

把平等参与的要求落实到等长区间和端点归属上，可以检验编号从零开始时每名候选人是否真正拥有同等机会。

`civics.check-opportunity-and-procedure-for-fairness` → `math.map-a-uniform-decimal-to-equal-probability-integer-registry-ids`

</details>

## 157. 化学 → 数学 · 把两项观测作为一对，与带标签的类别参照一起核对

相同条件下的材料参照表给出密度和熔点闭区间，单位分别为克每立方厘米和摄氏度。甲为2.5至2.8、640至665，乙为2.7至3.0、660至680，丙为2.5至2.8、700至730。观测(2.7,662)和(2.6,710)各支持哪些候选？

<details>
<summary>参考答案与关联</summary>

第一对在甲、乙的两个区间内，丙的熔点不符，不能唯一指定。第二对的密度与甲、丙相容，熔点只与丙相容，故在题给范围内仅支持丙。不能把不同材料的两个区间拼为一条参照。

以同一候选材料为单位联合核对两项物性，能减少单指标重叠带来的歧义，并保留仍无法唯一判别的情况。

`chemistry.narrow-a-stated-substance-candidate-set-with-discriminating-physical-properties` → `math.compare-a-two-feature-observation-with-labeled-reference-regions`

</details>

## 158. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

辩手说“关于x的方程x²−4x＋a＝0的实解集恰有两个子集，当且仅当a＝4”。对方用a＝3时有两个不同实根反驳。请分别核查必要性、充分性和反驳是否成立。

<details>
<summary>参考答案与关联</summary>

有n个元素的有限集有2ⁿ个子集，两个子集要求恰有一个不同实根，空集只有一个子集。故判别式16−4a＝0，必有a＝4。反过来a＝4时仅有根2，确有两个子集。a＝3时有根1、3，子集有四个，不是反例。

先把“两个子集”准确还原为一个元素，再分别验证条件的两个方向，可以判断辩论中所举情形是否真的推翻主张。

`math.recover-a-singleton-solution-set-from-exactly-two-subsets` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 159. 历史 → 数学 · 比较移动的上下限并检验重合时有没有解

模拟史料年表以某年为第0年，甲档记政策从第a＋2年开始实施，乙档记另一政策实施至第10−a年结束，其余端点均足够远。a为0至6的整数。若两端年份都算，哪几个a能使两政策有共同实施年份？若乙在第10−a年年初已终止呢？

<details>
<summary>参考答案与关联</summary>

两端都算时需a＋2≤10−a，即a取0至4。a＝4时仅第6年重合。若乙在所记年年初已终止，则须a＋2＜10−a，a只能取0至3。年表应把终止事件和实际实施区间分栏。

把档案中记载的事件年份和实际有效年份分开，可以通过上下限重合时是否计入来判断并行年表有无交叠。

`history.build-historical-chronologies-with-parallel-strands` → `math.test-feasibility-of-a-moving-linear-window-at-equal-endpoints`

</details>

## 160. 数学 → 地理 · 读国内旅游统计中的出游人次、花费与每人次均值

景区模拟表中，调价x次后，每人次门票收入为20＋2x元，购票量为100−5x人次，x为0到20的整数。总门票收入至少2160元时x可取哪些值？能否由每人次门票收入提高推出全地区旅游收入必增？

<details>
<summary>参考答案与关联</summary>

总额(20＋2x)(100−5x)＝2000＋100x−10x²。要求(x−2)(x−8)≤0，所以x取2至8共7个整数。每人次票款上升时人次在降，而且地区总收入还要核算其他景区和其他消费项目。

以人次而非人数为乘数合成门票总额，可以揭示单位收入和人次反向变化的限制，也能界定景区样本的解释范围。

`math.combine-unit-return-and-a-falling-count-with-integral-price-limits` → `geography.china-domestic-tourism-trips-spending-and-per-trip-indicators`

</details>

## 161. 数学 → 地理 · 按真实步行路线与服务时段评价社区生活圈

一条可双向通行的直街上，两处住地在里程2和8百米处。服务点可设在任意实数位置x，两户沿街步行，每百米2分钟。先找总步行时间最小的所有位置。若4至5百米整段含两端没有可用入口，且其余入口都在服务时段开放，结果如何？

<details>
<summary>参考答案与关联</summary>

总时间为2乘以x到2和8两点的距离之和，最少12分钟，在2≤x≤8处全部取得。去掉无入口段后仍能达到12分钟，位置为2≤x＜4或5＜x≤8。只选中点会漏掉同样好的位置。

在真实步行路线和入口条件下核查距离和的等号范围，能把几何最优位置集合转化为实际可达的服务点集合。

`math.identify-every-minimizer-of-a-two-point-distance-sum` → `geography.community-life-circle-network-time-and-facility-hours`

</details>

## 162. 数学 → 化学 · 用十进对数换算两份水样的氢离子浓度比

按稀溶液近似，甲、乙水样的氢离子浓度比r＝甲除以乙，且r大于10。已知log₁₀r＋logᵣ10＝5/2。求浓度比和乙的pH比甲高多少。

<details>
<summary>参考答案与关联</summary>

令t＝log₁₀r，因r大于10，t＞1。换底得logᵣ10＝1/t，故2t²−5t＋2＝0，根为2或1/2，取2。浓度比为100，pH乙−pH甲＝log₁₀r＝2。

把互换底数与真数的两项归到同一个非零对数上，再用浓度比的方向和大小排除不符的pH差。

`math.reduce-a-logarithm-and-its-reciprocal-to-a-quadratic-with-an-excluded-zero` → `chemistry.pep-principles-ph-ratio`

</details>

## 163. 数学 → 物理 · 用连续减半计算未衰变比例，区分总体半衰期与单个核的寿命

三个模型为甲f(x)＝x²，乙g(x)＝(1/2)^x，丙h(x)＝log₀.₅x。按x的位置分类。若x代表经过的半衰期数，哪个模型给出大量未衰变原子的预计剩余比例？反求比例为1/8时的周期数用哪个？

<details>
<summary>参考答案与关联</summary>

甲的变量在底数，是幂函数。乙的变量在指数，是指数函数，给出逐期减半的剩余比例。丙的变量在真数，是对数函数，h(1/8)＝3，表示经过三个半衰期。这个比例模型不能指定单个原子的衰变时刻。

标出变化的是时间还是剩余比例，可以辨认半衰期模型的指数关系和反求时间的对数关系，避免把逐期减半误写成幂函数。

`math.classify-models-by-where-the-input-appears-in-power-and-log-rules` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 164. 数学 → 化学 · 用十进对数在 pH 与氢离子浓度之间换算

一份稀溶液模拟表将氢离子浓度的数值写成10⁻⁵×(x−2)/(x−5)，单位为摩尔每升。只从pH＝−lg[H⁺]的数学定义判断x的允许范围，另求x＝1时的pH。不能把这一范围当成实际模型都有效的理由是什么？

<details>
<summary>参考答案与关联</summary>

真数须为正，x−2与x−5同号，所以x＜2或x＞5。2使真数为零，5使分母为零。x＝1时浓度为2.5×10⁻⁶，pH＝6−lg2.5≈5.60。数学上为正仍须另查稀溶液近似是否适用。

把氢离子浓度的正值要求落实到分式符号上，可以同时找出同负与同正的区间，并区分数学定义域与近似模型的适用条件。

`math.find-the-domain-of-a-logarithm-of-a-rational-expression-by-sign` → `chemistry.convert-between-ph-and-hydrogen-ion-concentration-using-a-base-ten-logarithm`

</details>

## 165. 数学 → 地理 · 用观测点横距和高程绘制景观剖面

地形剖面的两坡从同一高程出发，在山顶相接。左右两侧水平距离为200、300米，高差均为100米。按横纵同尺度算两底角A、B的正切，再由内角和求顶角C的正切，验证三个正切的和与积。若作图纵向放大两倍，底角正切怎样变？

<details>
<summary>参考答案与关联</summary>

两底角正切为1/2、1/3。tan(A＋B)＝(1/2＋1/3)/(1−1/6)＝1，故tan C＝−1。三者和与积均为−1/6。纵向放大两倍后图上底角正切成为1和2/3，不能直接当作实地坡度。

用同一高程基准和一致比例取得真实的坡角正切，才能利用三角形内角和复核顶角并辨明绘图夸大的影响。

`math.derive-the-tangent-sum-product-relation-for-three-triangle-angles` → `geography.field-profile-chainage-elevation-and-vertical-exaggeration`

</details>

## 166. 地理 → 数学 · 用和角公式表达绕原点旋转后的一般点

地图原来上北右东，景点相对图心坐标为(x,y)。把整张图绕图心逆时针旋转θ，纸面坐标轴固定。用和角公式写出新坐标。若景点原在(3,4)，图转90°后景点和北箭头各在纸面什么方向？

<details>
<summary>参考答案与关联</summary>

设原坐标为(r cosα,r sinα)，展开α＋θ得(x cosθ−y sinθ,x sinθ＋y cosθ)，原点也符合此式。转90°后景点在(−4,3)，即纸面左上。北箭头向左，东向上，景点相对图心仍在地理东北方向。

对景点和指向标施加同一个旋转公式，能把纸面坐标变化与地图上实际方位保持不变这两件事分开。

`geography.gded7-upper-rotate` → `math.rotate-a-general-coordinate-pair-by-a-given-angle`

</details>

## 167. 数学 → 物理 · 用相位和过中线方向辨认振动状态及下一个关键时刻

匀速逆时针转动的单位圆点从(1,0)出发，每秒转θ，0＜θ＜π，两秒后横坐标为−1/2。横坐标作为简谐位移。若第一秒末位移为正，求此时点的坐标、位移变化方向及首次过零时刻。

<details>
<summary>参考答案与关联</summary>

cos2θ＝−1/2给出cos²θ＝1/4，正位移选cosθ＝1/2。由范围知θ＝π/3，第一秒末点为(1/2,√3/2)。点在第一象限继续逆时针，横坐标减小。首次过零时转角π/2，用时1.5秒。

从两次相同转动后的投影恢复中间相位，再核对位移符号和转向，可以判断简谐运动的变化方向与下一次过零时刻。

`math.infer-the-first-unit-circle-point-from-a-doubled-turn` → `physics.read-harmonic-state-and-next-event-from-phase-in-a-displacement-time-trace`

</details>

## 168. 地理 → 数学 · 用高和已知边划分非夹角问题的解数

比例尺1∶100000的图上AC长6厘米，从A作与AC成30°的指定射线，村庄B在射线上且不与A重合。若实地BC直线距离分别为2、3、4、6千米，每种距离各有几个候选点？

<details>
<summary>参考答案与关联</summary>

图上1厘米代表实地1千米。C到射线的高为6sin30°＝3厘米，垂足在射线上。半径2无交点，3相切有1个，4在高与AC之间有2个。半径6时一个交点为A，舍去后只剩1个。

把实地距离折算成图上圆半径，再与垂距及已知边比较，可以解释相同方向资料为何有时仍不能唯一定位。

`geography.map-scale` → `math.count-ssa-triangles-by-comparing-a-side-with-altitude`

</details>

## 169. 数学 → 物理 · 先判电源连接状态，再比较平行板间距变化

平行板的两个内表面位于平面3x＋4y＝0与3x＋4y＝10上，坐标单位毫米。证明从第一平面任一点量到第二平面的垂距相同。若将间距加倍，面积和介质不变，恒压与断开电源且不漏电两种情况下电荷量、电压如何改变？

<details>
<summary>参考答案与关联</summary>

任一点满足3x＋4y＝0，代入距离式得绝对差10除以√(9＋16)，即2毫米。间距加倍使平行板电容减半。恒压时电压不变、电荷量减半。断开且不漏电时电荷量不变、电压加倍。

从任一点得到同一法向间距，能排除用斜线长度代入平行板电容关系的错误，再按电源状态选择不变量。

`math.space-measure-the-separation-of-parallel-planes-with-one-normal-segment` → `physics.predict-capacitor-changes-with-voltage-held-or-charge-isolated`

</details>

## 170. 物理 → 数学 · 通过相似三角形还原直三棱柱容器内的液面高度

封闭直三棱柱容器长20厘米，转动后长棱水平，端面下尖上宽，底尖到顶边高12厘米、顶边宽8厘米。水有240立方厘米，底尖处比液面处多承受多大液体压强？取水密度1000千克每立方米，g为10牛每千克。

<details>
<summary>参考答案与关联</summary>

水的端面积为240÷20＝12平方厘米，整端面积48平方厘米。相似三角形面积比1/4，高度比1/2，所以水深6厘米即0.06米。压强差1000×10×0.06＝600帕。用总体积占比直接乘总高会误得3厘米。

先由转动前后水量不变求出液面下的小三角形面积，再以相似比恢复竖直深度，才能正确计算静水压强差。

`physics.predict-hydrostatic-pressure-from-vertical-depth-and-liquid-density` → `math.space-conserve-liquid-volume-when-a-triangular-prism-is-set-upright`

</details>

## 171. 物理 → 数学 · 利用平行移动中的等底等高求不变体积

均质三棱锥以三角形底面完整贴在水平桌上。底边长8厘米，其对顶点沿距底边6厘米的平行线移动，锥高保持9厘米，材料密度为2克每立方厘米。重心投影始终在底面内，取g为10牛每千克。体积和平均压强是否改变？

<details>
<summary>参考答案与关联</summary>

底面高保持6厘米，面积24平方厘米。锥体积24×9÷3＝72立方厘米，质量144克，压力1.44牛。接触面积0.0024平方米，平均压强600帕。移动后底面积和锥高都不变，所以体积及平均压强都不变。

沿平行线移动顶点保持底面积和体积不变，结合完整接触与静止条件，可以分别核实平均压强中的受力面积和压力。

`physics.calculate-pressure-using-normal-force-and-actual-contact-area` → `math.space-hold-a-pyramid-volume-fixed-while-a-base-vertex-slides`

</details>

## 172. 物理 → 数学 · 用统一的面积缩放比比较等底等高三棱锥

两只不同形状的实心三棱锥底面积均为48平方厘米，高12厘米。用外力使它们尖端向下，底面与水面平行，尖端在水下6厘米。求各自水面截面积和排水体积，比较浮力，完全浸没后浮力变为原来几倍？

<details>
<summary>参考答案与关联</summary>

从尖端量起的高度比为1/2，截面积比为1/4，水面截面积都为12平方厘米。水下小锥体积为12×6÷3＝24立方厘米，排水相同，所以浮力相同。全锥体积为192立方厘米，完全浸没后浮力为原来的8倍。

同一高度比给出相同的截面积缩放比，再求实际浸入体积，能把局部浸入的浮力与全浸没时的浮力区分开。

`physics.compare-buoyancy-using-density-and-displaced-volume-ratios` → `math.space-check-equal-height-sections-of-pyramids-by-a-common-area-factor`

</details>

## 173. 物理 → 数学 · 从底面三角剖分累加多棱锥体积

甲为实心五棱锥，凸五边形底面从一个顶点剖成面积为6、8、10平方厘米的三角形，锥高9厘米，质量180克。乙为体积60立方厘米、质量156克的实心块。哪件材料的密度大？

<details>
<summary>参考答案与关联</summary>

三个小锥共用9厘米高，体积依次为18、24、30立方厘米，合计72立方厘米。甲密度180÷72＝2.5克每立方厘米，乙密度156÷60＝2.6克每立方厘米。甲质量较大，密度却是乙较大。

对不规则凸多边形底面先作无重叠的三角剖分，可以取得正确的总体积，再用单位体积质量比较不同大小的材料。

`physics.mass-per-volume` → `math.space-sum-triangular-pyramid-volumes-from-a-triangulated-base`

</details>

## 174. 物理 → 数学 · 切去正方体角部时核对每块小锥的体积与重叠

棱长6厘米的均质实心立方体，在八个角各沿三条相邻棱截取2厘米切下一只三棱锥。判断这些小锥是否重叠。余块质量308克，求材料密度并换成千克每立方米。

<details>
<summary>参考答案与关联</summary>

每只小锥都在对应角的2厘米小立方体内，2＋2小于6，不同角的小块不重叠。每只体积为(2×2÷2)×2÷3＝4/3立方厘米。余体积216−32/3＝616/3立方厘米。密度1.5克每立方厘米，因1克为0.001千克、1立方厘米为0.000001立方米，故为1500千克每立方米。

先核实八个角的切除体积能否直接相加，再以同一余块的质量和体积求密度，避免漏算立方单位的换算倍率。

`physics.convert-density-units-by-scaling-both-mass-and-cubed-length` → `math.space-find-a-truncated-cube-volume-by-removing-disjoint-corners`

</details>

## 175. 物理 → 数学 · 比较同口径圆锥杯容量与半球形物体体积

口半径3厘米、高8厘米的圆锥杯用来接溢出的水。把半径3厘米的实心半球完全没入另一只已装满水的容器，忽略气泡和损失。杯能接下所有溢水吗？同口半径时杯高至少多少才刚好够？

<details>
<summary>参考答案与关联</summary>

半球全浸没排水体积为2π×3³/3＝18π立方厘米。杯容量为π×3²×8/3＝24π立方厘米，能接下。约去共同因子πr²/3，要求杯高不小于2r，临界高度6厘米。

全浸没时把溢水量对应到半球体积，再比较同半径两种几何体的共同因子，能得到与口径匹配的最小杯高。

`physics.displaced-volume` → `math.space-check-a-conical-cups-capacity-against-a-hemisphere`

</details>

## 176. 道德与法治 → 数学 · 核对伪随机抽样的初始状态和名单顺序

班会按公开规则从甲乙丙丁中抽两人。算法和初始状态固定时输出第2、4位。复核者把名单按丁丙乙甲录入，只因结果不同就说原抽取不公平。请写出两次人选，说明怎样在相同条件下复核。

<details>
<summary>参考答案与关联</summary>

原名单选乙、丁，倒排后选丙、甲。编号序列没有变，改变的是编号对应的人。应核对原名单顺序、算法版本、初始状态及抽取前已运行的步骤，再按公布程序重放。结果不同本身不足以指责任何人。

把复核时必须一致的条件落实到名单顺序和伪随机过程的起点，能区分程序改变与人员编号改变，避免草率归责。

`civics.apply-the-same-rule-to-the-same-relevant-circumstances` → `math.stats-replay-pseudorandom-sample-with-seed-and-order`

</details>

## 177. 数学 → 生物 · 用随机样方、边界规则和分层权重减少密度偏差

草地三类生境面积比为5∶3∶2，共抽7个等面积样方。按面积比例先取整数部分，再按余数从大到小补齐。各层随机样方平均每平方米有2、5、8株。求名额和按面积加权的总体密度。

<details>
<summary>参考答案与关联</summary>

理论名额为3.5、2.1、1.4，先取3、2、1，还差1个，给余数最大的第一层，得4、2、1共7个。总体密度按面积算为0.5×2＋0.3×5＋0.2×8＝4.1株每平方米。取整后的名额比不能直接替代面积比。

把分层调查的整数样方名额与总体估计所用的面积权重分开，可以同时守住样方总数和不同生境的代表性。

`math.stats-reconcile-rounded-stratum-quotas-with-fixed-total` → `biology.ecology-quadrat-random-placement-boundary-and-strata`

</details>

## 178. 生物 → 数学 · 用同一图例分别读取背靠背茎叶图的两侧

背靠背茎叶图记录两组每分钟呼吸次数，茎为十位。茎1左叶8、6，右叶5、9，茎2左叶1，右叶0。用相同图例还原两组数据并比较中位数。能否将肺活量表中的2100毫升去掉两个零后记到图里？

<details>
<summary>参考答案与关联</summary>

左组为16、18、21，右组为15、19、20，中位数分别为18和19次每分钟。肺活量是体积，2100毫升不能删零改成每分钟21次。两侧必须记录同一种量并共用图例。

先辨明呼吸次数与肺活量的记录单位，再按同一茎叶位值还原两边数据，可以防止把数字相近而含义不同的记录混入统计。

`biology.vital-capacity-label` → `math.stats-compare-two-stem-leaf-sides-with-a-common-key`

</details>

## 179. 数学 → 物理 · 用同一端电压和通过电荷量分段核电功

四个时段的端电压都为5伏，通过电荷量依次为1、3、2、4库。只统计第2至4段，每段另有相同的1焦损耗。用求和式Σ(5qᵢ−1)表示这三段的有用能量，写出上下限并展开。

<details>
<summary>参考答案与关联</summary>

下限i＝2，上限4。展开为(5×3−1)＋(5×2−1)＋(5×4−1)＝14＋9＋19＝42焦。电功为5×(3＋2＋4)＝45焦，损耗常数应扣三次，第1段不参与。

把同一端电压下各段电功和分段损耗一一配对，可以检查求和下标覆盖的时间段以及常数项实际出现的次数。

`math.stats-read-sigma-limits-and-distribute-a-constant` → `physics.pair-electric-work-with-the-matching-charge-and-potential-window`

</details>

## 180. 地理 → 数学 · 当阈值落在组内时给出比例的可能范围

工业图中20座工厂按年产量分级，低于10万吨有4座，10万吨及以上且不足20万吨有9座，至少20万吨有7座。产量达到15万吨的工厂占比能确定吗？给出紧的上下界，并说明两端能否实现。

<details>
<summary>参考答案与关联</summary>

最高档7座必达标，最低档4座必不达标，中间9座无法确定。下界7/20＝35%，上界16/20＝80%。中间一档全部为12万吨或全部为16万吨时分别达到两端，图例无法区分这两种分布。

把产量门槛放回分级图例，可以找出确定达标、确定未达标和被门槛切开的组，避免从分组地图虚构精确比例。

`geography.industry-scale` → `math.stats-bound-a-threshold-share-when-a-bin-is-split`

</details>

## 181. 英语 → 数学 · 由两端分别排除的比例估计设计区间的覆盖范围

英文问卷写“Last week, 200 students reported their daily reading time. Ten others did not reply.” 记录中低于设计下限的占5%，高于上限的占10%，两端相等者计入。估计闭区间覆盖人数，用一句英语注明范围，能否断言210人都满足这一比例？

<details>
<summary>参考答案与关联</summary>

两端互斥，覆盖率为1−5%−10%＝85%，即170人。可写“Last week, 170 of the 200 respondents reported daily reading times within the range.” 另10人未回答，不能确定全部210人的覆盖率。

先从英文调查说明确定时段、日读时长和有效回答人数，再扣除两个不重叠的尾部比例，可以使区间覆盖人数有明确的分母。

`english.report-a-lifestyle-sample-with-its-measure-and-denominator` → `math.stats-combine-tail-allowances-for-design-coverage`

</details>

## 182. 数学 → 地理 · 按地点和时段设计城乡实地调查样本

社区调查把公交站早高峰和公园傍晚的受访名单分开，各按01到30编号，每处不放回抽2人。规定跨行连续每两位一组，00、超界和本层重复都跳过。首行数字为031，次行为2033107。按先站点后公园且不重置读数位置的规则选谁？

<details>
<summary>参考答案与关联</summary>

跨行读成03、12、03、31、07。站点取03、12，公园取03、07，31越界跳过。两层的03对应不同名单，可以分别入选。记录应保留地点和时段，不能把样本直接推作全天所有居民。

把随机数位宽和名单所属地点时段一起保留，可以避免跨行补位错误，也能防止把不同调查层的同号记录当成同一个人。

`math.stats-maintain-random-table-block-width-across-line-wraps` → `geography.urban-rural-survey-design-strata-and-response-record`

</details>

## 183. 英语 → 数学 · 按含端点的满减规则选取优惠率分段

英文广告写“Save ¥20 on books when you spend ¥100 or more. Today only. No other coupons.” 今天购买原价x元的书和15元文具，x为正。写出按整单原价算的优惠率分段式，比较x＝99和x＝100时的实付金额。

<details>
<summary>参考答案与关联</summary>

只有书款达到100元才减20元。0＜x＜100时优惠率为0，x≥100时为20/(x＋15)。书款99元时实付114元，100元时实付95元。文具计入整单原价，不计入书款门槛，且不能叠券。

先从广告确定适用商品和含端点的金额门槛，再区分达标金额与优惠率分母，能避免把整单金额误作参加满减的书款。

`english.read-shopping-offers-with-eligibility-and-final-payment` → `math.assign-the-threshold-order-to-the-correct-coupon-rate-branch`

</details>

## 184. 数学 → 物理 · 用有效摆长和小角条件比较单摆周期

同一地点，理想单摆在小角度下的周期为常数k乘以摆长L的平方根。分别从1米、4米起把摆长增加1米，哪一次周期增加较多？用根式有理化说明一般规律。

<details>
<summary>参考答案与关联</summary>

增加量为k乘以√（L加1）与√L的差，有理化后为k除以两根式之和。摆长越大，分母越大，等量延长带来的周期增量越小。因此从1米起增加较多，比较时应保持重力加速度不变。

把相同地点的周期规律代入相邻摆长的差，再用有理化判断增量，区分周期变长与周期增量变大。

`math.compare-a-radical-gap-by-rationalising-a-fixed-numerator` → `physics.check-small-angle-pendulum-conditions-and-compare-period-by-length-and-gravity`

</details>

## 185. 物理 → 数学 · 把累计量作为优化目标并检查耗时能否替代它

两个程序可完成同一打印任务。甲全程900瓦，用时12分钟。乙先以600瓦运行10分钟，再以150瓦运行12分钟。只考虑运行耗电，应选哪个？能否以后直接按总用时最短选择？

<details>
<summary>参考答案与关联</summary>

甲用电0.9乘0.2，得0.18千瓦时。乙用电0.6乘六分之一加0.15乘0.2，得0.13千瓦时。乙虽耗时较长却省电。若各程序全程功率相同且恒定为正，就能直接按总用时比较。

分时段把功率与时长换成电能累加，检验耗时能否单独代表真实优化目标。

`physics.electric-energy-power-time` → `math.choose-an-accumulated-quantity-rather-than-duration-as-the-objective`

</details>

## 186. 英语 → 数学 · 比较连续计价与重新起算的分段费用

订票页写着“Saturday 2 pm. First two tickets: 30 yuan each. Additional tickets: 20 yuan each. Service fee: 5 yuan per order.” 同场余票充足，每单重新计价。买5张票，一单买齐或分成2张和3张两单，各付多少？

<details>
<summary>参考答案与关联</summary>

一单前两张60元，其余三张60元，加每单服务费5元，共125元。分单分别付65元和85元，共150元。分单多付25元，其中20元来自两张票重新按首档计费，5元来自多一单服务费。

辨明英文票价中每张与每单的计费单位，再逐单重置优惠门槛，分清单价变化和订单费的影响。

`english.read-an-english-ticket-list-for-a-session-and-total-charge` → `math.compare-one-continuous-charge-with-a-restarted-piecewise-tariff`

</details>

## 187. 英语 → 数学 · 区分路线规划中的费用限制与优化目标

行程表给出“A: 45 yuan, 32 min, two changes. B: 58 yuan, 39 min, one change. C: 50 yuan, 45 min, direct.” 约束为费用不超过60元、最多换乘一次，目标是尽快到达。选哪条？若目标换成费用最低呢？

<details>
<summary>参考答案与关联</summary>

A虽最快却换乘两次，不合要求。B与C都合格，按用时选39分钟的B，按费用选50元的C。direct表示直达，并不表示用时最短。

先把英文行程表中的换乘次数和票价作为筛选条件，再在可行集合内分别按耗时或费用排序。

`english.travel-option-tradeoff-time-cost-and-change` → `math.separate-a-route-budget-constraint-from-the-criterion-being-minimized`

</details>

## 188. 英语 → 数学 · 由同一优惠率反推各档可能的金额并验回区间

购物卡规定原价满80元不足150元减12元，满150元减20元，两档不叠加。小雨说“I paid 90% of the original price.” 她的原价可能是多少？分别用cost和paid写出两种情况，说明谁作主语。

<details>
<summary>参考答案与关联</summary>

优惠占原价10%。原价可能为12除以0.1得120元，或20除以0.1得200元，都落在对应区间。可写The goods originally cost 120 yuan. I paid 108 yuan. 或The goods originally cost 200 yuan. I paid 180 yuan. 物品作cost的主语，付款人作paid的主语。

先分清商品原价与顾客实付额，才能将同一优惠率分别还原为各档原价，并回查每个金额的适用区间。

`english.money-choose-save-spend-cost-pay-roles` → `math.recover-and-check-all-order-amounts-for-a-given-discount-rate`

</details>

## 189. 英语 → 数学 · 在能实际组成的订单中重新比较理论最高优惠率

价签写着“Juice: 18 yuan a bottle. Nuts: 26 yuan a bag.” 每种至多买两件，订单满50元一次减10元。有人说最高优惠率是20%。若只买这里的商品，实际能达到的最高优惠率是多少？

<details>
<summary>参考答案与关联</summary>

按瓶和袋分别算，原价可达到门槛的有52、62、70、88元，50元凑不出。减免固定为10元，合格订单中原价最小的两袋坚果优惠率最高，10除以52约为19.23%，低于理论值20%。

按英文商品单位和整件数量列出可结账的总价，再在离散金额中复核连续模型的优惠率上限。

`english.match-quoted-unit-prices-to-quantities-in-a-checkout-dialogue` → `math.compare-discrete-feasible-baskets-to-a-continuous-discount-optimum`

</details>

## 190. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

辩手说“只要集合甲是集合乙的真子集，就不可能与乙一一配对”。用正偶数和正整数检验。有人只写出把n送到2n，这还应补充什么才能完成反驳？

<details>
<summary>参考答案与关联</summary>

甲取正偶数，乙取正整数。正整数n配正偶数2n，任一正偶数m又能唯一回到正整数m除以2。两种顺序往返都回到原数。甲是真子集却可以一一配对，足以否定对所有集合都成立的主张。

先明确辩论中声称的充分条件，再用双向对应核实反例同时满足前提和否定结论所需的条件。

`math.bnu-pair-countable-sets` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 191. 地理 → 数学 · 固定画面面积时按四边留白优化纸张尺寸

校园图的绘图区必须是面积200平方厘米的长方形，左右各留2厘米，上下各留1厘米。怎样选绘图区长宽使整张纸面积最小？若实地范围东西400米、南北200米，东西向横放，能放入的最大比例尺是多少？

<details>
<summary>参考答案与关联</summary>

设绘图区宽x厘米、高200除以x厘米。整纸面积为208加2x加800除以x，后两项在x等于20时相等且和最小。绘图区为20厘米乘10厘米，整纸为24厘米乘12厘米。实地两边各换成厘米后与绘图区相比，均得1比2000。

把留白排除在制图范围之外，用最小用纸方案得到的两条净边分别核对实地尺度，避免只拿纸张总面积定比例尺。

`geography.choose-the-most-detailed-scale-that-fits-two-paper-dimensions` → `math.bnu-poster-margin-optimum`

</details>

## 192. 语文 → 数学 · 用不同底数的例子检验对指数函数的概括

校刊根据2的零次、一次和二次幂分别为1、2、4，写道“所有指数函数都随自变量增大而增大”。请换一个合法底数检验，并分清举反例与证明一般规律各能做什么。

<details>
<summary>参考答案与关联</summary>

取底数二分之一，对应值为1、二分之一、四分之一，足以否定原句。对正底数且底数不为1的指数函数，底数大于1时递增，介于0与1时递减。几个算例能反驳全称判断，但不能单独证明所有底数都符合分类规律。

先检查报道把哪一类样本扩大到了整体，再改变底数而保留同一组自变量，构造有针对性的反例。

`chinese.set-a-research-conclusion-beside-a-competing-explanation` → `math.bnu-counterexample-base-selection`

</details>

## 193. 语文 → 数学 · 用正数示例检验对数能否拆开真数的和

同学说“乘积的对数可以写成对数之和，所以和的对数也能写成对数之和”。请准确指出推理跳跃处。用底数2和两个相同的正数检验，说明为什么不能只挑两个2。

<details>
<summary>参考答案与关联</summary>

对数把乘法转成加法，不能据此把真数内部的加法也拆开。取1和1，左边是2的以2为底的对数，即1，右边是0加0。取2和2时和与积碰巧都为4，等式偶然成立，无法检验推广的有效性。

先复述从乘积推广到和的具体一步，再选和与积不同的正数核查这一推理，排除偶然吻合的例子。

`chinese.choose-a-rebuttal-target-by-reconstructing-the-other-argument` → `math.bnu-log-sum-error`

</details>

## 194. 化学 → 数学 · 用两次复合检验一对指数与对数规则是否互逆

同温的两个理想稀溶液用正数a表示氢离子相对活度，pH记为−lg a。有人用10的负p次幂从读数p恢复a。用两个方向的复合验证。若p从5降到3，a怎样变化？

<details>
<summary>参考答案与关联</summary>

对正数a，10的（lg a）次幂回到a。反过来，−lg（10的负p次幂）等于p。两条规则互逆。p从5降到3，a从10的负五次幂增到10的负三次幂，增为100倍，不能据此说溶液体积也改变了100倍。

用酸碱性读数与相对活度的双向转换检验指数和对数的互逆关系，解释读数差为何对应倍率。

`chemistry.compare-acidity-at-the-same-temperature-without-treating-ph-as-a-linear-amount` → `math.bnu-inverse-pair-composition`

</details>

## 195. 数学 → 生物 · 用相邻倍数检验种群的短期指数增长

等长时段内某种群记录为80、120、180只。若短期相邻倍率恒为x，达到初始数的4倍所需时段数写成以x为底的4的对数。这个式子对x有何要求？实际从现在向后增长还需什么条件？

<details>
<summary>参考答案与关联</summary>

相邻差为40、60，倍率却都为1.5。作对数底数时x须为正且不等于1。要在未来达到4倍还须x大于1。若只在整数时段末计数，1.5的三次方不足4，四次方超过4，首次达到或超过在第4段末，前提是该倍率能维持。

先由等时记录识别乘法增长，再区分对数式的数学定义域与种群向前增长的实际条件。

`math.bnu-variable-base-domain` → `biology.ecology-exponential-growth-ratio-and-short-window`

</details>

## 196. 数学 → 物理 · 用合力—时间图的有向面积求冲量和动量改变

合力随时间的图线上，前2秒恒为正6牛，随后4秒恒为正3牛。把一条竖线从左移向右，定义差值为左侧图下面积减右侧图下面积。差值在哪个时刻过零？为何这里也把冲量平分？

<details>
<summary>参考答案与关联</summary>

两段面积分别为12和12牛秒。起点差为负24牛秒，终点为正24牛秒。力始终为正，差值连续且严格增加，在第2秒末恰为零。两段有向面积同为正，各给出12牛秒冲量；若出现负力，不能直接以无符号面积代替。

把移动分界线两侧的有向面积解释为分段冲量，通过面积差的符号和单调性核对等分位置。

`math.bnu-balance-area-sweep` → `physics.compute-signed-impulse-from-piecewise-force-versus-time-and-check-cancellation`

</details>

## 197. 物理 → 数学 · 按允许的档位核对一次函数反解出的规格

教学电路仿真中，电源电压6伏，固定电阻10欧，与可调部分串联。可调部分每升一档增加5欧，从0档起，档位为0至6的整数。若电流不得超过0.25安，最小可用档位是多少？固定电阻分得多少电压？

<details>
<summary>参考答案与关联</summary>

总阻值至少为6除以0.25即24欧。由10加5n等于24反解n为2.8，不能直接设该档。第2档电流为0.30安，第3档为0.24安，故选第3档。固定电阻电压为0.24乘10即2.4伏。

用电流上限反推总阻值门槛，再在一次关系允许的整数档位内回验，区分电源电压和局部电压。

`physics.bound-a-safe-current-by-comparing-candidate-simple-circuit-resistances` → `math.bnu-invert-discrete-scale`

</details>

## 198. 物理 → 数学 · 利用卧式圆柱的对称性补出液深与体积对照表

一只水平放置的圆柱罐直径2米，容积1000升。液深从底部量起，0.4米时约装水142升。补出液深1米和1.6米的装量，并比较0.4米与1.6米时罐底由水产生的压强之比。

<details>
<summary>参考答案与关联</summary>

过轴水平面平分圆柱，1米时是500升。1.6米时上部空缺与0.4米水区对称，约装水858升。罐底水压按相同液体的竖直深度比较，为1比4，并不按142比858变化。

先区分决定静水压的液深和表示存量的体积，再利用圆截面对称补表，检查两种量是否真的成正比。

`physics.predict-hydrostatic-pressure-from-vertical-depth-and-liquid-density` → `math.bnu-complement-cylinder-depth`

</details>

## 199. 语文 → 数学 · 检查二分流程中的精确命中和提前停止分支

改写一条含糊的算法说明“不断取中点，差不多就停”。用二分法在0到4之间找x²等于4或5的正根，区间宽度不大于0.5时允许停。列出精确命中和近似停止的先后次序，并分别试走。

<details>
<summary>参考答案与关联</summary>

先取中点，平方等于目标就直接返回，否则用大小关系保留含根的一半。新区间宽度不大于0.5时给出区间及其中点，否则重复。目标4在中点2精确命中；目标5依次试2、3、2.5，保留2至2.5，返回近似值2.25。

把说明文中的操作次序和终止标志分开写，再用一个精确例子和一个提前停止例子检查分支是否完整。

`chinese.write-reproducible-instructions-with-checkable-results` → `math.bnu-audit-bisection-flow`

</details>

## 200. 道德与法治 → 数学 · 将频率表中的各组份额换算成直方图的柱高

办事大厅从零起画等待时长直方图，横轴单位为分钟。100人中，前5分钟办完的有40人，接下来的15分钟办完的有60人。若以柱形面积表示频率，两柱应画多高？能否按柱高直接说第一组人数更多？

<details>
<summary>参考答案与关联</summary>

两组频率为0.4和0.6，分别除以组宽5和15，柱高为每分钟0.08和0.04。第一柱高为第二柱的两倍，但人数只有第二组的三分之二。纵轴应标频率密度，人数比较须还原面积。

先检查公共统计图的纵轴名称、单位和零点，遇到不等宽分组时用柱面积还原份额，避免把密度当作人数。

`civics.read-public-statistical-bars-with-their-axis-origin-and-unit` → `math.bnu-normalize-frequency-heights`

</details>

## 201. 地理 → 数学 · 把两次取色相同拆成按颜色互斥的交事件

地形图图例规定海拔不足200米涂绿，200米起至不足500米涂黄，500米及以上涂褐。标记点海拔依次为80、150、200、350、490、500米。每次等可能取一点，取后放回。两次同色的概率是多少？

<details>
<summary>参考答案与关联</summary>

绿、黄、褐分别有2、3、1点。同色分成两绿、两黄、两褐三个互斥事件，概率为（2除以6）的平方加（3除以6）的平方加（1除以6）的平方，得7除以18。同色只说明同档，不保证同高。

按海拔图例先处理分界点的归属，再把两次取样的同色事件按颜色分开，避免漏计或重复计数。

`geography.shade-hypsometric-bands-by-legend-instead-of-assigning-one-height-to-a-color` → `math.bnu-same-colour`

</details>

## 202. 数学 → 生物 · 用相同面积或体积基准比较种群密度

四份各2升的随机水样中某小动物的计数为0、2、4、2，检测均有效。假设样水有代表性，估算200升水中的个体总数。有人以四份中三份出现过为由，直接算200乘四分之三。错在哪里？

<details>
<summary>参考答案与关联</summary>

8升共8只，平均每升1只，估计200升约有200只。零计数也占取样体积。四分之三是含有该动物的样本频率，乘总体积仍是体积，不能换成个体数。

把观察单位分成有无出现、个体个数与取样体积，只有个数除以体积得到的密度才能据总体积推算总数。

`math.bnu-sample-volume` → `biology.ecology-density-standardize-area-or-volume-and-zero`

</details>

## 203. 道德与法治 → 数学 · 用错排和对立事件求至少一人拿回自己物品的概率

三人各交一张署名作品卡，打乱后每人领一张互评，六种发法等可能。至少一人领回自己作品的概率多大？若规则要求不得自评，怎样让分配有同等机会且可复核？

<details>
<summary>参考答案与关联</summary>

无人领回自己的只有甲领乙、乙领丙、丙领甲和反向轮转两种。所求为1减2除以6，即三分之二。可事先公开两种合格轮转方案，等概率抽一种，留下分配记录并准许核对是否自评。

用错排计数衡量普通抽签违反回避规则的可能，再把合格结果列明，检查每名参与者是否都有平等机会。

`civics.check-opportunity-and-procedure-for-fairness` → `math.bnu-returned-names`

</details>

## 204. 英语 → 数学 · 从两组等级频率估计独立抽取时一方等级较高的概率

英语调查写着“Group A: 20 replies, 4 low, 10 medium, 6 high. Group B: 10 replies, 5 low, 3 medium, 2 high.” 从各组回复中分别独立等概率抽一份，估计A的等级严格高于B的概率，并说明结论范围。

<details>
<summary>参考答案与关联</summary>

A中等且B低的概率为10除以20乘5除以10，得0.25。A高且B低或中等的概率为6除以20乘8除以10，得0.24。合计0.49，仅针对两组已收到的回复，不代表全部未回复者。

分别用各组英文调查中给出的回复总数作分母，再按高于对方的互斥情况组合，不能直接比较两组各等级人数。

`english.comparative-survey-report-preserve-group-base` → `math.bnu-ordinal-samples`

</details>

## 205. 数学 → 地理 · 用双向流量辨认区域联系的方向、强度和依赖

共享单车站甲清晨有36辆。7至8时从乙流入18辆、从丙流入6辆，流向乙30辆、流向丙8辆。没有调度车，记录完整。8时余车多少？甲对乙的净流出与双向总流量分别是多少？

<details>
<summary>参考答案与关联</summary>

余车为36加18加6减30减8，得22辆。甲向乙净流出12辆，双向总流量48辆。乙占甲全部流入的18除以24即75%，但仅此不能断言没有替代来源。

把区域联系中的双向流量分列成站点的入账与出账，既能还原库存，也能区分净变化与交往强度。

`math.bnu-bike-flow-inventory` → `geography.regional-connectivity-flow-asymmetry-and-interdependence`

</details>

## 206. 地理 → 数学 · 用同一条高消去中间量

同一幅图上，甲乙两条直坡道都从100米等高线升至160米等高线。甲的水平投影长120米，乙的水平投影长180米。以高差与水平距离之比表示坡度，比较坡度之比。若把等高线标高遮住，只知道两道跨过同一对等高线，结论还成立吗？

<details>
<summary>参考答案与关联</summary>

甲坡度为60除以120，乙为60除以180。作比时共同高差约去，得3比2，甲更陡。只要两端确在同一对不同高度的等高线上，且用相同比例尺量水平距离，不知具体高差仍可作比。

从等高线确定两条路线共享同一竖直高差，把它从两条坡度表达式中消去，留下可直接测量的水平距离比。

`geography.contour-slope` → `math.pepa2-common-height`

</details>

## 207. 数学 → 生物 · 用随机样方、边界规则和分层权重减少密度偏差

草甸分成20个相同面积的候选样方，编号1至20。用从0起、不含1的均匀随机数等可能选一个样方。给出编号规则，并判断0、0.049、0.050和0.999各选哪一个。若遇到没有目标植物的样方就换到旁边，会怎样？

<details>
<summary>参考答案与关联</summary>

将随机数乘20，向下取整后加1。每段宽0.05，左端算入、右端不算，四个数依次得到1、1、2、20。空样方须如实记零，擅自换到有植物的位置会破坏等机会抽样并可能高估密度。

把等面积候选样方映射到等宽随机数区间，同时保留零记录，才能让抽样规则与现场执行一致。

`math.pepa2-random-bins` → `biology.ecology-quadrat-random-placement-boundary-and-strata`

</details>

## 208. 数学 → 生物 · 用年龄结构预测种群趋势并保留条件

某动物年龄直方图按周岁分组，前一组从0岁到不足2岁，占30%，后一组从2岁到不足5岁，占30%。若把这两组合成幼龄组，纵轴仍表示每岁的频率密度，新柱多高？能凭幼龄占比断言下一年数量一定增长吗？

<details>
<summary>参考答案与关联</summary>

原柱高分别为每岁0.15和0.10，面积相加为0.60。合并后宽5岁，高为每岁0.12。幼龄个体较多可提示潜在增长，但死亡、迁移和繁殖条件仍会改变结果。

用柱面积合并不同宽度的年龄组，先得到口径一致的年龄份额，再讨论它对种群趋势能提供多大支持。

`math.pepa2-merge-bars` → `biology.ecology-age-structure-projection-and-assumptions`

</details>

## 209. 数学 → 物理 · 由入射角和折射角的正弦配对拟合，核对折射率和零点误差

以折射角正弦为横轴、入射角正弦为纵轴，记录了三对第一象限数据（0.2，0.3）、（0.6，0.9）、（0.7，1.05）。光从折射率近似为1的空气进入同一材料。三点虽共线，哪条必须退回复核？其余两条估出的折射率是多少？

<details>
<summary>参考答案与关联</summary>

单位圆上纵坐标最多为1，1.05不可能是入射角正弦。前两点的纵横比都是1.5，由折射定律得到材料折射率约1.5。共线性无法替代每项数值的可行性检查。

用单位圆坐标范围先筛除不可能的正弦值，再根据两轴的物理含义解释图线斜率。

`math.bnu-r2-bound` → `physics.infer-refractive-index-from-a-sine-plot-and-diagnose-offset-errors`

</details>

## 210. 数学 → 物理 · 用同向通过和多周期计时减小单摆的触发误差

计时员每逢摆球从左向右经过平衡位置就打点。从第一个点到最后一个点共记录11点，历时18秒。若把前后两组各5个周期分开记录，各有几个点？为何合起来不能算成12个？

<details>
<summary>参考答案与关联</summary>

每组5个周期有6个端点，两组共用第6个点，合并为11个点、10个周期。周期为18除以10，即1.8秒。若把反向经过也记入，就不能直接把相邻点当成一个周期。

用同位置、同方向界定完整周期，再把相邻计时窗口共享的端点去重，避免周期数与打点数混淆。

`math.bnu-r2-sine-zeros` → `physics.measure-a-pendulums-period-over-counted-same-direction-crossings`

</details>

## 211. 物理 → 数学 · 用正弦曲线的等距采样设计旋律起伏

按等时间间隔依次取相位0、π除以2、π、3π除以2、2π，让每拍音高由频率公式440加110sinθ赫兹决定，每拍内保持该频率。写出五拍的频率，描述旋律走向，并说明能否据此判断哪一拍最响。

<details>
<summary>参考答案与关联</summary>

各拍依次为440、550、440、330、440赫兹，先升高，回到原音，再降低后返回。第二拍音调最高，第四拍最低。这里只规定音高，未给声波振幅等响度信息。

把正弦曲线的等距取样值转换为每拍的声音频率，利用频率与音调的关系听辨起伏，避免把音高当响度。

`physics.sound-pitch` → `math.bnu-r2-melody`

</details>

## 212. 数学 → 物理 · 沿指定方向核对外冲量，并从总动量残差反查外部作用

在同一时间窗内，系统总动量的改变量用两条不平行的单位方向e、f表示为3e加2f牛秒。已记录的外冲量为2e加f牛秒，漏记的支座冲量设为ae加bf牛秒。列出两个系数方程。若有人说支座只能沿e作用，记录是否自洽？

<details>
<summary>参考答案与关联</summary>

按动量定理，2加a等于3，1加b等于2，故a与b均为1。不平行使分解唯一。若支座只沿e，则b应为0，与记录冲突，还需查找其他外部作用或测量误差。

用不共线方向上的分解唯一性核对动量收支，能指出哪一个方向仍有未解释的外冲量。

`math.bnu-r2-vec-match` → `physics.test-momentum-conservation-along-one-axis-and-locate-the-external-impulse`

</details>

## 213. 数学 → 物理 · 用沿电场的有向投影求匀强场电势差

三角形OAB中，P从O向A走全长的三分之一，Q从B向O走全长的三分之二。匀强电场沿A到B方向，场强每米60伏，AB长0.9米。证明PQ平行AB，并求电势差U_PQ。

<details>
<summary>参考答案与关联</summary>

从O看，P、Q分别到达OA、OB的三分之一处，所以向量PQ为向量AB的三分之一，同向且长0.3米。沿场方向投影为正0.3米，U_PQ为18伏，反过来U_QP为负18伏。

先把方向相反的分点说明换到同一起点，才能确定线段相对电场的平行方向及有向投影符号。

`math.bnu-r2-vec-trisect` → `physics.use-a-signed-displacement-projection-to-calculate-potential-drop-in-a-uniform-field`

</details>

## 214. 数学 → 物理 · 用多角度投影约束内部位置，理解 CT 重建切片

简化投影模型中，两个未知格值x、y对两次读数的贡献列分别为（1，2）和（1，2）。读数为（3，6）或（3，7）时，各有多少组非负实数解？若换个角度使第二列变为（1，1），读数为（3，5），能分清两格吗？

<details>
<summary>参考答案与关联</summary>

前两列相同，只能生成第二分量为第一分量两倍的向量。读数（3，6）只要求x加y等于3，有无穷多解；（3，7）无解。换角度后两列独立，由x加y等于3、2x加y等于5，唯一得到x为2、y为1。

通过两列贡献向量能覆盖的读数范围，判断新的观测角度是否真的提供独立约束，分清原始投影和重建结果。

`math.bnu-r2-vec-system` → `physics.explain-ct-reconstruction-using-multiple-projections-and-distinguish-a-slice-from-a-photograph`

</details>

## 215. 数学 → 物理 · 用相位和过中线方向辨认振动状态及下一个关键时刻

简谐振动满足x等于5cosθ厘米，相位θ随时间增加。此时x为3厘米且正在减小。求sinθ并判断终边象限。若位移同为3厘米却正在增大，结果怎样改？

<details>
<summary>参考答案与关联</summary>

余弦为五分之三，正弦有正负五分之四两支。位移减小时速度为负，因速度与负sinθ同号，取正五分之四，终边在第一象限。位移增大时取负五分之四，终边在第四象限。

将同一位置的运动方向转成正弦符号条件，再从平方关系得到的两支中选出符合实际相位的一支。

`math.bnu-r2-t4-sign-branches` → `physics.read-harmonic-state-and-next-event-from-phase-in-a-displacement-time-trace`

</details>

## 216. 数学 → 物理 · 从容器剖面中的直角三角形读折射角正弦

容器剖面中，折射光相对竖直法线偏转θ，光程为L，水平位移为3厘米，竖直深度为4厘米。把两段长度的和与差之比（cosθ加sinθ）除以（cosθ减sinθ）改用正切表示并求值。在哪个锐角处原比值失效？

<details>
<summary>参考答案与关联</summary>

L为5厘米，sinθ为五分之三，cosθ为五分之四。分子分母同除以非零的cosθ，得（1加tanθ）除以（1减tanθ），代入四分之三得7。θ为45度时原分母为零，不能计算。

先以法线作邻边还原折射三角形，再用水平与竖直位移的比代替正切，检查两段相等时分母是否消失。

`math.bnu-r2-t4-divide-cos` → `physics.refraction-angle-side-ratio`

</details>

## 217. 数学 → 物理 · 用相位差和周期换算峰值的时差

甲信号为sinθ，乙信号为（sinθ cosα加cosθ sinα）cosβ加（cosθ cosα减sinθ sinα）sinβ。θ随时间均匀增加，两信号周期都是12秒，α为30度、β为60度。先合并括号，再判断乙的对应峰提前还是滞后几秒。

<details>
<summary>参考答案与关联</summary>

两括号分别是sin（θ加α）和cos（θ加α），继续合并得sin（θ加α加β）。乙相位超前90度，对应峰相对甲提前四分之一周期，即3秒。

按嵌套次序配对正弦余弦乘积，有助于读出总相位差，再以相位差占整周的份额换算峰值时差。

`math.bnu-r2-t4-match-products` → `physics.phase-lag-to-peak-delay`

</details>

## 218. 数学 → 物理 · 解释磁通量的正负、零值和选定法线之间的关系

直径为10厘米的圆内接一个矩形线框，矩形对角线与长边夹角θ。匀强磁场垂直纸面向外，磁感应强度为2特斯拉，选向外为正法线。什么形状能使磁通量最大？若只翻转法线会怎样？

<details>
<summary>参考答案与关联</summary>

矩形面积为100sinθ cosθ，即50sin（2θ）平方厘米。θ为45度时取最大值50平方厘米，线框为正方形。换算为0.005平方米，磁通量为0.01韦伯。翻转法线后同一线框通量变为负0.01韦伯，绝对值不变。

先在固定直径约束下用二倍角求出最大受场面积，再分开处理磁通的大小和由法线决定的符号。

`math.bnu-r2-t4-saw-section` → `physics.interpret-oriented-magnetic-flux-sign-and-zero-without-confusing-it-with-the-field`

</details>

## 219. 数学 → 物理 · 用临界角估两种介质折射率的比值并识别边界情形

光从折射率较高的介质射向较低的介质。临界角C为30度，所求仅是低折射率与高折射率之比。有人先求两种介质各自的折射率再作比。请用折射定律给出不绕路的推导，并判断入射角恰为30度时的情形。

<details>
<summary>参考答案与关联</summary>

临界时折射角为90度，由高折射率乘sin C等于低折射率乘sin90度，直接得低与高之比为二分之一。仅凭临界角不能分别确定两值。入射角等于30度是折射光沿界面的临界情形，超过它才进入全反射区。

从目标比值逆查所需公式，把临界条件直接代入折射定律，略去既无依据又不必要的独立参数求解。

`math.bnu-r2-t4-formula-path` → `physics.invert-a-critical-angle-measurement-to-a-refractive-index-ratio`

</details>

## 220. 数学 → 物理 · 同时核对相位与振幅，判断减弱点能否完全相消

九列同频、同振幅的波在一点相遇，相邻两列相位依次多四分之一周。用复数1、i、i²直到i⁸表示各列相对振幅。合振幅是多少倍单列振幅？若只把第一列振幅加倍呢？

<details>
<summary>参考答案与关联</summary>

每四项中1与负1相消，i与负i相消。前八项和为零，余下i⁸等于1，合振幅为单列的1倍。第一列加倍后多出一个1，合振幅为2倍。相位相反的波只有振幅相等时才能完全抵消。

把连续四个相位写成虚数单位的幂，成对检查反相分量的大小，识别振幅改变后留下的未抵消部分。

`math.bnu-r2-cx-block` → `physics.use-phase-and-amplitude-together-to-distinguish-attenuation-from-perfect-cancellation`

</details>

## 221. 数学 → 物理 · 在明确观察方向后判断直导线周围磁场环绕方向

纸面向右为复数1、向上为i。一根垂直纸面的直导线中，约定电流指向纸内。在导线正右方的点，局部磁场方向应由向右的半径乘以负i，还是连续两次乘以i得到？若只把电流反向呢？

<details>
<summary>参考答案与关联</summary>

右手拇指指向纸内，四指顺时针环绕，正右方的磁场向下，即1乘负i。连续两次乘i得到负1，指向左方，是半周转动。观察面不变而电流反向时，磁场改为向上，即i。

先用约定电流判定磁场环绕的方向，再把从半径到切线的转角编码为复数乘法，区分顺转四分之一周和半周。

`math.bnu-r2-cx-reverse-turn` → `physics.predict-the-field-circulation-around-a-straight-current-with-a-consistent-viewing-side`

</details>

## 222. 数学 → 物理 · 由振幅包络和外界供能记录区分自由衰减与受迫振动

无持续驱动的振动模型中，用复数的模记录振幅、辐角记录相位。初值为8，每个相等时间步都乘以（3除以4）i。两步与四步后的复数分别是什么？比较初始与四步后的同向峰值，振幅是否保持？

<details>
<summary>参考答案与关联</summary>

每步振幅乘四分之三，相位增加90度。两步后为负4.5，四步后为81除以32的正实数。相位回到原方向，振幅从8降至约2.53。结合无持续驱动的条件，符合自由衰减的记录。

将复乘的模缩放与辐角累加分别追踪，挑出相同相位的峰值比较，避免把正负变化误读为衰减。

`math.bnu-r2-cx-product-angle` → `physics.free-damped-and-driven-oscillation-energy-audit`

</details>

## 223. 数学 → 物理 · 用路程差占整波长的份数判断干涉明暗

两路同相出发、同频等振幅的波，路程差为Δ，波长为λ。用z等于模为2、辐角为2πΔ除以λ的复数表示一路波。若z³等于8，求所有可能的z，并判断哪些对应两波同相加强。

<details>
<summary>参考答案与关联</summary>

模为8的立方根2，辐角取0度、120度、240度，故三根为2、负1加√3i、负1减√3i。路程差除以波长的小数部分分别为0、三分之一、三分之二。只有第一种同相，后两种既非同相也非反相。

把路程差换成一周内的相位，求立方根时补齐相差整周的可能，才能筛出真正同相的传播路径。

`math.bnu-r2-cx-root-circle` → `physics.coherent-path-integer-half`

</details>

## 224. 数学 → 物理 · 用频率和相对相位稳定性判断是否有固定干涉图样

同一水平面上三个不共线的同相、同频点波源A、B、C在均匀介质中发波。接收点P在平面上方且到三源距离相等，垂足为H。H应标在三角形何处？若其中一源的频率略有漂移，原几何条件还能保证P持续同相加强吗？

<details>
<summary>参考答案与关联</summary>

由HA²等于PA²减PH²，另两边同理，得HA、HB、HC相等，H是外心。原条件下传播时间相等，三波到达时同相。若一源频率漂移，相对相位随时间变化，等路程也不能保证持续加强。

把三条等长斜线投影到同一平面，定位等路程的接收位置，再核对形成稳定干涉所需的频率条件。

`math.bnu-r2-solid-equidistant` → `physics.diagnose-why-two-mechanical-sources-do-or-do-not-form-stationary-interference`

</details>

## 225. 物理 → 数学 · 以完全浸没球体的体积换算圆柱内液面升幅

圆柱形量器内半径6厘米，水深12厘米，容器足够高。一颗半径3厘米的实心球完全浸没，无气泡也不吸水。用球体体积公式求水面升高多少。若球只浸入一半体积，升幅还一样吗？

<details>
<summary>参考答案与关联</summary>

球体积为三分之四乘π乘3的立方，即36π立方厘米。量器横截面积36π平方厘米，完全浸没升高1厘米。若只浸入一半体积，排水量减半，升幅为0.5厘米。

先根据浸入状态确定参与排水的球体体积，再用圆柱恒定的横截面积换算液面变化。

`physics.displaced-volume` → `math.bnu-r2-solid-water-rise`

</details>

## 226. 生物 → 数学 · 从星体模型的直径倍数分别推算面积和体积倍数

展览中有两个球形星体模型，大球直径是小球的3倍。求大球的表面积、体积和表面积与体积之比分别是小球的多少倍。若换成长宽高各扩大到3倍的方块细胞模型，单位体积外表面积的倍数变化是否相同？

<details>
<summary>参考答案与关联</summary>

半径同样变为3倍，表面积变为9倍，体积变为27倍，面积与体积之比变为三分之一。方块的每个面也变为9倍，体积变为27倍，故每单位体积对应的外表面积同样只剩三分之一。

用球形模型中二次与三次缩放的差别解释细胞变大后单位体积可用外表面积的变化，并明确模型假设。

`biology.north-r358-area-volume` → `math.bnu-r2-solid-sphere-scale`

</details>

## 227. 物理 → 数学 · 用同高截面比较半球与柱内去锥后的剩余部分

半径R的实心半球平底在下。另一实体用半径和高度均为R的圆柱挖去一只同轴圆锥，锥顶在底心、锥底为顶面。比较距底面h处的水平截面积。两实体被完全浸入同一液体，凹处不存气泡，浮力是否相等？

<details>
<summary>参考答案与关联</summary>

半球截面半径平方为R²减h²，面积为π乘（R²减h²）。圆锥在该高度的半径为h，圆柱剩余截面积也是π乘（R²减h²）。同高处面积处处相等，实体体积相同，完全浸没排液体积相同，故浮力相等。

用各高度截面比较确定两种实体排开的体积，再在液体密度相同且不困气的前提下比较浮力。

`physics.compare-buoyancy-using-density-and-displaced-volume-ratios` → `math.bnu-r2-solid-equal-slices`

</details>

## 228. 数学 → 物理 · 用连续减半计算未衰变比例，区分总体半衰期与单个核的寿命

某大量粒子的理论余量模型为初始数量乘以（1除以2）的（t除以6）次幂，其中t以小时计。余量为初始的三十二分之一时，经过多久？能否由这个时刻预告某一个粒子恰好发生变化？

<details>
<summary>参考答案与关联</summary>

三十二分之一等于二分之一的五次幂，因此t除以6等于5，经过30小时。模型给出五段半衰期后的总体余量比例，不能据此指定单个粒子的变化时刻。

由总体倍率反求指数中的时间，分清模型描述的统计比例和单个对象的随机经历。

`math.pepa-r1-exp-inverse` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 229. 物理 → 数学 · 由扇形边界还原弧长再求弧度和面积

两只同轴轮一起转动，大轮半径8厘米，在纸上扫出的扇形周长为28厘米，小轮半径5厘米。求大轮转角的弧度数和扇形面积，再求小轮边缘同期走过的弧长。

<details>
<summary>参考答案与关联</summary>

周长中有两条半径，故大轮弧长为28减16即12厘米。转角为12除以8即1.5弧度，面积为8乘12的一半即48平方厘米。小轮转角相同，弧长为5乘1.5即7.5厘米。

从扇形边界中剔除直线段，再用共同转角把大轮边缘的路程转换为小轮边缘的路程。

`physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle` → `math.pepa-r1-s3-sector-path`

</details>

## 230. 数学 → 物理 · 用偏振片旋转与对照辨认光的横向选择性

理想偏振片模型中，某一偏振方向的归一化响应为cos²θ。记录员用比值（sinθ cos²θ）除以（sinθ cosθ）检查数据，直接简化成cosθ后又填入0度与90度的比值。哪两处应删除？最暗位置是否仍能由原响应判断？

<details>
<summary>参考答案与关联</summary>

原分母要求sinθ和cosθ均非零，所以0度和90度的比值都应删除。原响应cos²θ另有定义，0度为1、90度为0。理想模型的最暗位置仍能判断，真实装置还可能有漏光。

把仪器响应和由它构造的比值分开，逐一保留分母中被约去的因子限制，避免把比值无定义误读成没有光学记录。

`math.pepa-r1-s3-valid-domain` → `physics.use-two-polarizers-and-rotation-controls-to-evidence-a-transverse-light-property`

</details>

## 231. 数学 → 物理 · 逐位置核对叠加位移，区分瞬时零和分开后的脉冲

某时刻两列相遇的脉冲在重叠区内的位移分别为cos（x加60度）和cos（x减60度）厘米，x为位置对应的相位。测得某点合位移为0.4厘米，求cos x。若另一点合位移为零，能否说两脉冲从此消失？

<details>
<summary>参考答案与关联</summary>

两式相加，正弦乘积抵消，剩2cos x乘cos60度，即cos x，因此所求为0.4。另一点合位移为零只表示该时刻位移相抵，脉冲继续传播后可分离。

逐点相加得到实际可观察的合位移，再用和差角恒等式还原共同因子，区别瞬时为零和波消失。

`math.pepa-r1-s3-sum-back` → `physics.separate-a-locally-zero-superposition-from-the-later-pulse-record`

</details>

## 232. 数学 → 物理 · 从正弦电压式同时读峰值与首次峰值时刻

从0秒开始记录电压，u等于3sin（100πt）加3√3cos（100πt）伏。请把它写成一个正弦函数，读出峰值并求首次达到正峰的时刻。

<details>
<summary>参考答案与关联</summary>

提取6后两个系数为二分之一和二分之√3，分别对应cos60度与sin60度，故u为6sin（100πt加π除以3）伏。正峰为6伏，首次相位达到π除以2时，t等于1除以600秒。

把正弦项和余弦项的系数还原为同一个特殊角的余弦与正弦，才能从单个波形中读取峰值及初始相位。

`math.pepa-r1-s3-matched-coefficients` → `physics.sine-ac-instant`

</details>

## 233. 物理 → 数学 · 先求和角正切再求二倍和角的正切

在同一平面内入射方向固定，镜面向同一方向先转锐角α再转锐角β，tanα为五分之一，tanβ为七分之一。两次转动中光始终照到镜面正面。求法线总转角和反射光总偏转角各自的正切值。

<details>
<summary>参考答案与关联</summary>

法线随镜面转过α加β，正切为（五分之一加七分之一）除以（1减三十五分之一），得6除以17。由入射线与反射线关于法线对称，反射光偏转两倍总转角，其正切为（2乘6除以17）再除以（1减36除以289），即204除以253。

固定入射方向后由反射对称性确定角度加倍，再先合并两次镜面转角的正切，最后计算反射光偏转的正切。

`physics.predict-output-motion-from-a-rotated-plane-mirror-with-a-fixed-incident-ray` → `math.pepa-r1-s3-double-sum`

</details>

## 234. 数学 → 物理 · 从磁通—时间图的斜率和匝数求感应电动势

十匝线圈的每匝磁通为cosθ毫韦伯。相隔0.02秒的两个时刻相位分别为α减β与α加β，测得磁通分别为0.8和0.2毫韦伯。用和差角公式求sinα sinβ，并求这段平均感应电动势的大小。

<details>
<summary>参考答案与关联</summary>

前值减后值时cosα cosβ抵消，得到2sinα sinβ等于0.6，故乘积为0.3。每匝磁通变化量的绝对值是0.6毫韦伯，平均电动势大小为10乘0.0006再除以0.02，得0.3伏。

用和差相位处的磁通读数消去公共项，再把每匝磁通的差按时间和匝数换算为平均电动势。

`math.pepa-r1-s3-identity-filter` → `physics.estimate-induced-emf-from-a-flux-versus-time-slope-and-account-for-turn-count`

</details>

## 235. 数学 → 物理 · 辨认匀速转动线圈的磁通极值与电动势峰值

线圈在匀强磁场中匀速转动，正法线与磁场初始同向。令θ从0均匀增加，归一化磁通为cosθ，按选定正向归一化电动势为sinθ。草图让两者都从最大值开始。用0、四分之一周和半周的数据修正草图。

<details>
<summary>参考答案与关联</summary>

三个角依次为0、π除以2、π。磁通对应1、0、负1，电动势对应0、1、0。磁通最大时变化率为零，电动势应从零开始并向上，首次正峰比磁通正峰晚四分之一周。

按转过的周数确定角度，再由函数值逐个核对图象的过零点和峰值，检查磁通与感应电动势的相位关系。

`math.pepa-r1-s3-concept-network` → `physics.distinguish-flux-extrema-from-induced-emf-peaks-in-a-rotating-coil`

</details>

## 236. 地理 → 数学 · 用区间在支持集里占的长度求连续均匀分布的概率

同一趟出行，铁路方案两端接驳共25分钟，进出站共15分钟，车程50分钟，等待时间在5至25分钟之间连续均匀分布。直达班车门到门固定108分钟。铁路更快的概率是多少？若班车只需92分钟呢？

<details>
<summary>参考答案与关联</summary>

铁路除等待外共90分钟，要胜过108分钟须等候不足18分钟。与5至25分钟取交集，概率为（18减5）除以20，即65%。要胜过92分钟须等候不足2分钟，与取值区间无交集，概率为零。

先按门到门口径补齐接驳和进出站耗时，再把剩余时间与等待时间的实际取值范围相交，防止算出负概率。

`geography.china-high-speed-rail-door-to-door-accessibility` → `math.elective-calculate-uniform-interval-probabilities-from-length-proportions-and-check-support`

</details>

## 237. 生物 → 数学 · 用样本矩匹配理论矩估计一个分布参数

四次独立的种群模拟在相同时刻给出同体积计数8、10、12、10。其中第一次的画面又被复读两遍，仍是8。设每次独立计数的理论均值为20p，p在0和1之间。用一阶样本矩估计p，复读的两个8要不要加入？

<details>
<summary>参考答案与关联</summary>

四次独立模拟的均值为10，令20p等于10，得到p为0.5，符合范围。复读只核对同一画面，不构成新的独立模拟。若另加两次8，第一次模拟就会被赋予过大权重。

先对齐计数体积和观察时刻，剔除同一画面的重复读数，再用独立样本的平均值匹配模型均值。

`biology.ecology-population-time-series-replicates-and-sampling-aperture` → `math.elective-estimate-an-unknown-distribution-parameter-by-equating-a-population-moment-with-a-sample-moment`

</details>

## 238. 历史 → 数学 · 用收入与支出相等求简化均衡并解释边际消费乘数

两份模拟史料分别记载“本季增拨道路工程款，雇用临时工”和“建立今后失业时按条件领取保障金的制度”。简化模型中消费C等于20加0.75Y，原外生支出为30，均衡时收入Y等于消费加外生支出。若本季工程支出另增5，均衡收入如何变化？第二份材料能否直接作同额处理？

<details>
<summary>参考答案与关联</summary>

原均衡满足0.25Y等于50，得200。工程支出增加后收入为55除以0.25，即220，增加20，模型乘数为4。第二份材料是未来风险保障安排，缺少当期支出记录，不能直接算成同额工程采购。

按政策对象和发生时间识别可进入本期支出的数字，再用均衡方程估算模型响应，避免把制度承诺误记为已经支付的工程款。

`history.new-deal-public-works-relief-and-social-security` → `math.elective-solve-a-simple-income-expenditure-equilibrium-and-explain-its-marginal-multiplier`

</details>

## 239. 地理 → 数学 · 用画面上收束的深度边定位灭点并判断投影的量度限制

校园照片中两条实际平行的路沿分别过画面点（0，0）、（2，2）和（8，0）、（6，2）。把它们延长，灭点在哪里？能否据照片上两边越来越近，在平面导览图上把实际道路也画成越来越窄？

<details>
<summary>参考答案与关联</summary>

两直线分别满足y等于x和y等于8减x，交在（4，4）。这是该方向的灭点，其他方向未必共用它。照片中的收束不代表实际变窄，平面图应根据实测宽度和地标位置绘制，保留入口等提示。

先把校园照片中的相对位置与透视形变分开，再用直线交点解释为何不能直接量取实地宽度。

`geography.replace-photo-detail-with-map-symbols-without-changing-relative-position` → `math.elective-locate-a-vanishing-point-from-parallel-depth-lines-and-distinguish-image-geometry-from-world-geometry`

</details>

## 240. 英语 → 数学 · 用轮转配对编排单循环赛并核对轮空

校赛最新公告写着“Each team plays every other team once. One match at most per team per round.” 同学转述为“每队每轮都必须上场”。现有A、B、C、D、E五队，给出符合公告的轮转表，并说明转述的问题。

<details>
<summary>参考答案与关联</summary>

可依次排为第一轮BE与CD，第二轮CA与DE，第三轮DB与EA，第四轮EC与AB，第五轮AD与BC。轮空队依次为A、B、C、D、E，十种配对各一次。公告中at most表示至多，允许轮空，转述增加了原文没有的要求。

把正式英文规则转为每轮最多一次的约束，用奇数队轮空安排检查同学转述能否成立。

`english.choose-current-rule-by-source-and-notice-scope` → `math.elective-schedule-a-single-round-robin-by-rotating-team-pairs-and-handle-byes`

</details>

## 241. 物理 → 数学 · 把转弯弧长差与并道斜线路程合并计算起点补偿

两名跑者先跑半圆，再各自沿直线到同一汇合点。内外弯同心，半径为20米、25米。内道直线长12米；外道沿前进方向12米并横移5米，走一条斜线。为让实际路程相同，应让外道起点沿跑道前移多少？

<details>
<summary>参考答案与关联</summary>

外道多跑的弧长为5π米，斜线长为13米，又比内道多1米。外道起点应沿弧前移（5π加1）米，补偿后两路都长20π加12米。比较的是逐段路程，不能用起点到汇合点的位移替代。

先分清路径长度和端点位移，再将弯道差与并道直线差相加，核对起点补偿后的总路程。

`physics.compare-signed-displacement-and-path-length-after-a-direction-change` → `math.elective-equalize-a-lane-merge-using-arc-and-diagonal-distance`

</details>

## 242. 物理 → 数学 · 检验带饰的最短平移周期与反射对称

水平饰带上每隔1厘米放一个箭头，偶数位置是红色右箭头，奇数位置是蓝色左箭头，向两侧无限重复。最短平移周期是多少？若以过0点的竖线为平面镜的位置，镜中图案能与原图另一侧完全重合吗？

<details>
<summary>参考答案与关联</summary>

平移1厘米使颜色与方向都不符，平移2厘米才全部重合，最短周期为2厘米。镜像与物点到镜面等距，正2厘米的红色右箭头在负2厘米处成红色左箭头，而原图那里向右，故不重合。

用平面镜像的等距与朝向翻转检查每个标记，区别保色保向的平移周期与镜面反射对称。

`physics.mirror-virtual-image` → `math.elective-test-a-repeated-frieze-by-its-shortest-preserving-translation`

</details>

## 243. 英语 → 数学 · 按同项成绩的单位、样本和波动比较运动表现

英语成绩表记录相同条件下三次100米跑。A为12.0、12.2、12.4秒，B为11900、12200、12500毫秒。教练说“A was faster on average and more consistent.” 以平均用时和极差为准，哪些部分成立？

<details>
<summary>参考答案与关联</summary>

B换为11.9、12.2、12.5秒，两人平均都是12.2秒。A的极差为0.4秒，B为0.6秒。A在这三次中更稳定，平均并不更快。可改为A was more consistent, but both had the same average time. 不能由此概括其他项目。

先由英文项目辨认用时越短才越快，统一秒和毫秒后分别核对代表值与离散程度。

`english.read-opposite-score-directions-in-an-event-table` → `math.elective-compare-like-for-like-repeated-sports-results-and-their-spread`

</details>

## 244. 物理 → 数学 · 检查矩估计给出的分布上界能否容纳已观测的最大值

一种量具分辨率为0.1毫米，闭合时显示正0.2毫米。三个样件读数为1.2、1.2、8.2毫米，均在量程内。先修正零误差，再假设真实长度在0至未知上界b之间均匀分布，理论均值为b的一半。矩估计是否容得下全部记录？

<details>
<summary>参考答案与关联</summary>

先减0.2毫米，得1、1、8毫米，均值为10除以3毫米。矩估计上界为20除以3毫米，约6.67毫米，小于实测最大值8毫米。该拟合不能覆盖样本，需要复核模型或估计方法，不能据此擅自删除8毫米。

先排除已知仪器零偏，再将均值推导的分布边界和最大观测值比较，区分测量修正与模型失配。

`physics.select-a-length-tool-and-correct-a-signed-zero-offset-before-using-dimensions` → `math.elective-test-a-moment-estimated-upper-endpoint-against-the-sample-maximum`

</details>

## 245. 物理 → 数学 · 对照上下两行图案，区分单独反射与沿带轴的滑动反射

沿透明玻璃板建立水平坐标轴，上排距轴1格，偶数列放红圆、奇数列放蓝方。下排同样距轴1格，奇数列放红圆、偶数列放蓝方，两排无限延伸。把下排当作上排镜像的替代物，能否逐个重合？反射后还要怎样移动？连续做两次会怎样？

<details>
<summary>参考答案与关联</summary>

镜像在同列等距处，颜色和形状不变，但下排同列恰是另一种标记，换观察位置也不会逐一重合。反射后整体向右平移1格可对齐，反向也可。每次都反射后向右移1格，做两次竖直位置复原，水平向右平移2格。

用镜像替代物的同列等距条件找出错位，再检查所有标记是否能用同一水平位移修正，从而识别滑动反射。

`physics.locate-a-plane-mirror-image-experimentally-with-a-matching-object-behind-clear-glass` → `math.elective-test-a-frieze-glide-reflection-by-composing-a-flip-and-a-half-period-shift`

</details>

## 246. 物理 → 数学 · 分别读取两个坐标方向的伸缩倍数

平抛录像中，运动平面内的一把横尺和一把竖尺各长20厘米，画面分别占80和60像素，坐标轴方向与尺一致。用对角矩阵表示从厘米到像素的映射。若某点相对原点偏右40像素、向下45像素，实际坐标是多少？

<details>
<summary>参考答案与关联</summary>

取右和下为正，两个对角元分别是4和3，非对角元为零。横坐标40除以4得10厘米，纵坐标45除以3得15厘米。回代得到（40，45）像素。若两向都按4换算，会把下落量低估为11.25厘米，应先核查画面比例。

把录像的同平面标尺分轴标定，利用对角矩阵的两个独立倍数识别画面拉伸，避免把比例误差解释成运动改变。

`physics.calibrate-video-coordinates-and-compare-projectile-fit-residuals` → `math.infer-axis-stretch-factors-from-a-diagonal-planar-map`

</details>

## 247. 地理 → 数学 · 用原点对称确定半周旋转的像

地图原本上北右东，以图心为原点，向右、向上为正。车站位于（3，负2），将地图和指北针一起绕图心旋转180度。新坐标是多少？从图心看，车站的实际方向变了吗？

<details>
<summary>参考答案与关联</summary>

半周旋转使两个坐标同时变号，车站落在（负3，2）。此时图上向下为北、向左为东，车站仍在图心的东南方。若继续把上方当北方，就会误读成西北。

用指向标保持实地方向不变，再以原点对称核对图面坐标，分开地图旋转和地点实际移动。

`geography.map-orientation-arrow` → `math.pep-a42-span-half-turn`

</details>

## 248. 物理 → 数学 · 区分竖向切变与竖向伸缩

材料表面原有三点O（0，0）、A（2，0）、B（0，1）。加载后O不动，A到（2，1），B不动。候选模型一是纵坐标乘2，模型二是纵坐标加横坐标的一半，横坐标都不变。哪个模型相符？这是整体平移吗？

<details>
<summary>参考答案与关联</summary>

模型一会把B移到（0，2）且保持A不动，不符合。模型二把A上移1，B和O保持原位，是竖向切变。原来OA与OB垂直，后来不再垂直，形状发生变化，不能用整体平移解释。

用不同标记点的相对位置判断是否形变，再检验竖向改变量依赖原高度还是横坐标，分清伸缩与切变。

`physics.force-effect-shape-or-velocity` → `math.pep-a42-span-vertical-shear`

</details>

## 249. 物理 → 数学 · 用单位矩阵的一行反求逆矩阵元素

两种基准力分别为（2，1）牛和（1，1）牛，倍数为a、b，合力分量以牛为单位，写成x等于2a加b、y等于a加b。设逆变换第一行为（u，v），即a等于ux加vy。利用单位矩阵第一行求u、v，并在合力为（7，4）牛时核对两项力系数。

<details>
<summary>参考答案与关联</summary>

代入得a等于（2u加v）a加（u加v）b，对照单位矩阵第一行有2u加v等于1、u加v等于0，故u为1、v为负1。于是a为3，b由y减a得1。回代得（2乘3加1，3加1），确为（7，4）牛。

将力的分解和重新合成视为互逆操作，利用单位矩阵中保留一个系数、消去另一个系数的那一行求逆。

`physics.resolve-force-along-chosen-axes-and-check-components-recombine` → `math.pep-a42-span-inverse-row`

</details>
