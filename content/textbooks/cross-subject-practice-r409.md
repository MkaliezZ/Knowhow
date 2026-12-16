# R409 九科练习 · 七、八年级数学的跨科应用

先独立作答，再展开核对。箭头从用到的方法指向应用它的知识点。题中记录用于练习，不能替代实验、听力或实地考查。

## 1. 数学 → 物理 · 根据串联结构求等效电阻

有2欧和3欧电阻各若干只，两类都要用，串联总电阻为18欧，最多用7只。列出全部组合。

<details>
<summary>参考答案与关联</summary>

设两类各用x、y只，2x加3y等于18。y只能取2或4，对应x为6或3。前者共8只超限，故只能用3只2欧和4只3欧。

串联电阻相加给出等式，元件数的整数条件和上限决定哪些搭配真的可用。

`math.underdetermined-system-enumerate-bounded-integer-solutions` → `physics.series-resistance-equivalent`

</details>

## 2. 数学 → 地理 · 用地图、问卷和实测制定社区环境方案

社区步道网每格50米，只能沿格线行走。从（0，0）到（4，0），经横坐标2的路口时纵坐标必须至少为1。画出最短可行路线，并说还要实地核对什么。

<details>
<summary>参考答案与关联</summary>

先向北1格，向东4格，向南1格，在（2，1）通过。必须横走至少4格且上去再下来至少2格，最短300米。还要实查路口能否通行。

从社区图中找必经列并逐段核对通行条件，可以把路线长度下界与实地调查对应。

`math.check-every-segment-of-a-grid-route-against-an-obstacle` → `geography.china-local-environment-survey-sampling-and-action-evidence`

</details>

## 3. 数学 → 物理 · 用路程与时间求平均速度

两段路各长x千米，前段时速4千米，后段时速6千米，途中停1小时，共6小时。列式去分母并求全程平均速度。

<details>
<summary>参考答案与关联</summary>

x除以4加x除以6再加1等于6。各项乘12得3x加2x加12等于72，x为12。共24千米，含停留平均时速4千米。

去分母时休息时间也要同乘公倍数，否则总时间会与平均速度使用的时间范围不符。

`math.bnu-seven-upper-clear` → `physics.scalars-speed`

</details>

## 4. 数学 → 语文 · 根据空间、流程和逻辑关系理解说明段落的顺序

有人写“把三个长方形沿同高的边接成带，再把两个全等三角形都接在带的上沿，就能封成直三棱柱”。找错并按空间关系改写。

<details>
<summary>参考答案与关联</summary>

上沿折起后只围出一个端口，两个三角形会重叠而下端敞开。应在带的上沿和下沿各选一条与三角形对应边等长的边，分别接一个三角形，再围合。

先跟踪展开图每条边折叠后的去向，才能用明确的方位词说明封口过程。

`math.bnu-seven-upper-covers` → `chinese.exposition-structure-relationship`

</details>

## 5. 数学 → 物理 · 用合力的总功解释动能变化

质量2千克的小车由每秒x米加速到每秒（x加3）米，x为正。净功的焦耳数等于（x加3）的平方减x的平方。它是二次式吗？取x为2检验。

<details>
<summary>参考答案与关联</summary>

两个平方项相消，得到6x加9，是一次式。代入2得21焦耳，动能从4焦耳变为25焦耳，差也是21焦耳。

由动能变化计算合力功时，先展开并合并初末速度平方中的同类项才能判断功怎样随初速度变化。

`math.bnu-seven-upper-degree` → `physics.work-net-kinetic`

</details>

## 6. 数学 → 物理 · 密度是单位体积的质量

空瓶质量18克，装液体后总质量m克，液体体积40立方厘米。有人写密度为m减18除以40。用括号改正，并用m等于50核对。

<details>
<summary>参考答案与关联</summary>

应写成（m减18）除以40，先求净质量32克，再除以40，得每立方厘米0.8克。

密度公式中的分子是两次称量结果的差，两项必须作为整体参与除法。

`math.bnu-seven-upper-numerator` → `physics.mass-per-volume`

</details>

## 7. 数学 → 语文 · 用概图、步骤和示例说明复杂过程

给同伴写一条能重复使用的消元说明，并用“2x加3y等于13，x加y等于5”示范如何消去x。

<details>
<summary>参考答案与关联</summary>

把两式按同类项对齐，整式两边同乘合适的非零数使目标系数相同，再整式相减。第二式乘2得2x加2y等于10，用第一式减去它得y为3，回代得x为2。

把消元中的固定顺序和随系数变化的倍数分开写，示例才便于迁移到新方程组。

`math.describe-an-elimination-algorithm-with-a-stop-test` → `chinese.explain-a-complex-process-for-a-reader-to-reconstruct`

</details>

## 8. 数学 → 地理 · 对比中国冬夏气温图中的南北差异与高地例外

冬季同月两地平均气温分别比共同参照温度高6℃和低4℃。两地摄氏温度读数之比为3比1，且均为正。求参照值。仅据此能说夏季温差也相同吗？

<details>
<summary>参考答案与关联</summary>

设参照值为t，t加6等于3乘（t减4），得t为9。两地为15℃和5℃，相差10℃。尚需同两地的夏季资料才能比较季节差异。

把相对同一参照的正负偏差还原成同期读数，可避免把冬季的局部差异推广到全年。

`math.recover-a-common-threshold-from-opposite-offsets-and-a-ratio` → `geography.china-winter-summer-temperature-and-altitude-zones`

</details>

## 9. 数学 → 地理 · 用区域和季节两种尺度判断中国水资源供需

某地每月前10立方米水每立方米2元，超出部分每立方米3元。旱季某月水费38元，无其他费用。实际用了多少水？能否只凭账单判断当地供水充裕？

<details>
<summary>参考答案与关联</summary>

首档20元，超出部分花18元，对应6立方米，共16立方米。用量只反映这一户当月需求，还要核对当地同期可供水量。

把分档费用换回实际用水量，才能把需求与当季可供量放到相同单位下比较。

`math.recover-use-from-a-tiered-water-bill` → `geography.china-water-resources-total-seasonal-and-per-person-balance`

</details>

## 10. 数学 → 物理 · 用合力的总功解释动能变化

质量2千克的滑块从静止开始，牵引力做功45焦耳，摩擦力做功负9焦耳，其余力不做功。末速度可沿同一直线的任一方向。取向右为正，若末速度数值用x减2表示，求x的所有可能值。

<details>
<summary>参考答案与关联</summary>

合力功为45减9即36焦耳，末动能为36焦耳，故（x减2）的平方等于36。整体开方得正6或负6，x为8或负4。功只确定速率，不能判断方向。

对速度表达式整体开方保留两种符号，有助于看清相同动能可以对应相反的运动方向。

`math.restore-shifted-unknown-after-taking-both-roots` → `physics.work-net-kinetic`

</details>

## 11. 数学 → 物理 · 用力臂判断杠杆平衡

水平轻杆上相距60厘米的两个挂点受竖直向下的力，左4牛、右6牛。支点在两点之间，距左点多远才能平衡？

<details>
<summary>参考答案与关联</summary>

设距左点x厘米，则4x等于6乘（60减x），解得36厘米。两边力矩均为144牛厘米。

两段力臂共用一段总距离，用同一未知数表示才能确定支点位置。

`math.solve-balance-arm-with-fixed-span` → `physics.lever-perpendicular-arm`

</details>

## 12. 数学 → 物理 · 用垂直接触力和实际受力面积求压强

圆形支脚半径从5厘米减到4厘米，完全接触地面且压力不变。接触面积减少多少？新压强是原来的几倍？

<details>
<summary>参考答案与关联</summary>

减少的圆环面积是（25减16）π即9π平方厘米。新面积是原来的25分之16，压强变为原来的25/16倍。

半径变化对应的面积差要用两个平方之差计算，面积的反比才给出压强变化。

`math.annulus-by-shrinking-radius` → `physics.calculate-pressure-using-normal-force-and-actual-contact-area`

</details>

## 13. 数学 → 生物 · 用分母和时间范围核对校园疾病统计

校报想比较两个年级同一周的因病缺勤学生比例。现有各年级请假条总张数，够吗？还应收集什么，怎样展示？

<details>
<summary>参考答案与关联</summary>

不够，一人可能有多张请假条。需同一周内各年级因病缺勤的去重人数和各年级总人数，分别求比率并用同尺度条形图展示。

先明确比较的是学生比例，才能选对计数对象、时间范围及分母。

`math.bnu-seven-upper-f-data-route` → `biology.public-health-counts-denominator`

</details>

## 14. 数学 → 地理 · 用产业增加值和就业结构区分增长与占比变化

三个产业就业人数占比的扇形图已标出72度和126度。余下产业占多少？能据此说它的增加值占比相同吗？

<details>
<summary>参考答案与关联</summary>

余角为360减72再减126，得162度，占45%。图中分母是就业总人数，不能推出增加值占比。

圆心角合计能检查同一整体现有份额是否完整，解释时还要辨明图中整体是哪一种总量。

`math.bnu-seven-upper-f-rounding` → `geography.sector-composition-share-level-and-employment-divergence`

</details>

## 15. 数学 → 物理 · 按量程、分度值和形状选长度测量工具

一根无伸缩细绳对折一次，折后的长度比弯曲路线长8厘米。将原绳平分为三段，一段比路线短12厘米。路线多长？怎样复核？

<details>
<summary>参考答案与关联</summary>

原绳的六分之一为20厘米，原长120厘米。路线长60减8即52厘米。可用细绳贴合曲线标出两端，拉直后用量程足够的刻度尺复核。

从不同折法恢复同一段曲线的长度，再用能贴合曲线的工具验证。

`math.bnu-seven-upper-folded` → `physics.pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape`

</details>

## 16. 数学 → 物理 · 沿同一回路累加串联各段电压并定位漏量

三个串联元件两端电压之和为12伏，第一段3伏，第二段为x伏，第三段5伏。写出不省略步骤的移项过程。

<details>
<summary>参考答案与关联</summary>

3加x加5等于12，两边同减3得x加5等于9，再同减5得x等于4。回加3、4、5正好12伏。

每次从总电压扣掉已知分段，都对应等式两边同时减去相同的量。

`math.bnu-seven-upper-transpose` → `physics.sum-series-voltage-drops-along-a-specified-path`

</details>

## 17. 数学 → 物理 · 根据串联结构求等效电阻

两只电阻串联为18欧，甲比乙大4欧。设阻值为x和y。分别说明怎样消去y和怎样消去x。

<details>
<summary>参考答案与关联</summary>

x加y等于18，x减y等于4。两式相加消去y得2x等于22，两式相减消去x得2y等于14。甲11欧，乙7欧。

总阻值与差值中两个电阻的符号组合不同，消元运算也应随之选择。

`math.choose-addition-or-subtraction-from-signed-coefficients` → `physics.series-resistance-equivalent`

</details>

## 18. 数学 → 物理 · 由电功率和使用时间求电能

灯两端实际电压12伏，电流0.5安，连续使用3小时。先由电压和电流求功率，再把结果用到下一步，算出耗电量。

<details>
<summary>参考答案与关联</summary>

12乘0.5得6瓦，换成0.006千瓦，乘3小时得0.018千瓦时。

将上一式输出的功率连同单位代入下一式，能避免把瓦和千瓦混用。

`math.compose-two-stage-input-rule` → `physics.electric-energy-power-time`

</details>

## 19. 数学 → 物理 · 用欧姆定律联系电压电流和电阻

电阻值为7欧，电流每增加1安，电压增加7伏。目标电压10伏。用1.4安和1.5安试算，说明准确电流在哪里。

<details>
<summary>参考答案与关联</summary>

分别得到9.8伏和10.5伏。因电阻不变且为正，电压随电流增大，所求电流严格位于1.4安与1.5安之间，等于七分之十安。

用试算结果夹住目标值时，固定正电阻提供了电压随电流单调变化的依据。

`math.estimate-linear-equation-solution-by-trial-values` → `physics.ohm-test-fixed-resistor`

</details>

## 20. 数学 → 物理 · 排开液体的体积

两个实心圆锥底面积都是24平方厘米，高分别为6厘米和9厘米。完全浸没且没有气泡时，后者多排开多少水？

<details>
<summary>参考答案与关联</summary>

体积差为24乘（9减6）再除以3，即24立方厘米，排水量也多24立方厘米。

固定底面积后高度差与体积差成正比，完全浸没时可用排水量复核。

`math.fixed-radius-cone-increment` → `physics.displaced-volume`

</details>

## 21. 数学 → 语文 · 识别限定词怎样改变论断强度

从1至20的整数中等可能抽取一个。通知中“超过15”改成“不少于15”，符合条件的概率如何变化？

<details>
<summary>参考答案与关联</summary>

超过15有5个，概率四分之一。不少于15还包括15，共6个，概率十分之三。只增加了取到15的那一种情况。

把限定词翻译成具体的取值集合，能看清一个端点如何改变整条规则。

`math.integer-cutoff-random-outcomes` → `chinese.argument-qualifier-strength`

</details>

## 22. 数学 → 物理 · 根据串联结构求等效电阻

三只电阻两两串联，读得总阻值分别为9、11、14欧。三只全串联的阻值是多少？为什么不能把三项直接相加？

<details>
<summary>参考答案与关联</summary>

各电阻在两两组合中各出现两次，总和34欧是三只全串联阻值的两倍，故为17欧。

逐个标记元件在不同组合中出现的次数，能排除合并测量结果时的重复计数。

`math.solve-three-pairwise-totals-by-counting-each-twice` → `physics.series-resistance-equivalent`

</details>

## 23. 数学 → 化学 · 根据溶质和溶液质量计算质量分数

表格A2为溶质质量12克，B2为水质量48克，全部溶解。另在A3、B3分别填入10和40。写出C2的质量分数公式并向下填充到C3，设为百分比格式后各显示什么？

<details>
<summary>参考答案与关联</summary>

在C2输入公式“=A2/(A2+B2)”，C3变为“=A3/(A3+B3)”。12除以60与10除以50都显示20%。若只除以B2，算到的是溶质与水的质量比。

先明确质量分数分母包含的两项，再检查公式引用的是哪两格。

`math.translate-polynomial-into-a-cell-formula` → `chemistry.concentration-fraction`

</details>

## 24. 数学 → 物理 · 由速度图像的有向面积求位移

速度随时间均匀增加，4秒内初末速度均为正，相差每秒6米，位移28米。画出的速度图与时间轴之间是梯形，求两端速度。

<details>
<summary>参考答案与关联</summary>

两底之和为28乘2除以4，即14。末速度比初速度大6，所以初速度每秒4米，末速度每秒10米。

将速度图的面积还原成两底之和，再用速度变化量区分初末两端。

`math.bnu-seven-upper-averagebase` → `physics.velocity-graph-signed-area`

</details>

## 25. 数学 → 物理 · 由速度变化判断加速度方向

某物体沿正方向运动，3秒内速度变化为每秒负12米，变化均匀。求加速度，并用乘法核对方向。

<details>
<summary>参考答案与关联</summary>

加速度为每二次方秒负4米。负4乘3还原为负12，表明加速度指向负方向。不能只凭变化量说末速度为负。

用有符号的商乘回时间，能检查是否把减速误写成正向加速。

`math.bnu-seven-upper-divide` → `physics.acceleration-direction`

</details>

## 26. 数学 → 物理 · 把多个同样的小长度合起来测量，再折算一个

20张同样厚的卡纸紧密叠起，测得厚度共16毫米。设单张厚度为x毫米，怎样解方程？为什么叠起来测？

<details>
<summary>参考答案与关联</summary>

20x等于16，两边同时除以20得x为0.8。累积厚度比一张更容易用普通刻度尺读出。

等厚是把总厚度写成相同单份之和的条件，同时除以张数才能还原单份量。

`math.bnu-seven-upper-divideboth` → `physics.infer-one-small-length-from-several-identical-parts-without-counting-gaps`

</details>

## 27. 数学 → 化学 · 区分化学式下标和前面的系数

桌上有两张H原子卡和一张O原子卡。每张只用一次。能摆出H₂O还是2HO？两种写法各要多少张？

<details>
<summary>参考答案与关联</summary>

H₂O用两张H和一张O，恰好够。2HO表示两组HO，需两张H和两张O，少一张O。

逐张检查使用次数，可以看清下标只约束一种原子而前面的系数作用于整组。

`math.bnu-seven-upper-game` → `chemistry.chemical-symbol-index`

</details>

## 28. 数学 → 地理 · 用灾前灾后影像与地面样点检验洪水制图

九格等面积影像中，每格新淹面积相加共18公顷，已知三行合计相同。第一行前两格分别为1和3公顷。第三格多少？实地复核时应查什么？

<details>
<summary>参考答案与关联</summary>

每行6公顷，第三格为2公顷。要用灾前同位置影像和地面样点确认新增水面，避免把原有水塘也算进去。

行总量约束能核对影像分类统计的算术一致性，地面样点才能进一步检查分类是否正确。

`math.bnu-seven-upper-grid` → `geography.flood-mapping-multi-date-observation-and-error-checks`

</details>

## 29. 数学 → 物理 · 按量程、分度值和形状选长度测量工具

木柜正面宽2.4米，四扇等宽门之间有三条各2毫米的缝，两端无缝。求单扇宽度并说明测量门缝适合什么尺。

<details>
<summary>参考答案与关联</summary>

总宽2400毫米，扣6毫米后四等分得598.5毫米。量门缝宜用能分辨毫米且起点清晰的小量程尺，不用仅有厘米刻线的尺。

从总宽扣掉每道缝再等分时，细小长度的分度值直接影响所得单扇宽度。

`math.bnu-seven-upper-panels` → `physics.pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape`

</details>

## 30. 数学 → 物理 · 受力面积与压强

两个实心底板的矩形底面周长均为40厘米，一个长12厘米，另一个是正方形。两板给地面相同压力并完全接触。哪个压强更大？

<details>
<summary>参考答案与关联</summary>

第一块宽8厘米，面积96平方厘米。正方形面积100平方厘米。第一块受力面积较小，压强是第二块的25/24倍。

周长不变不代表支承面积相同，压强比较必须重新计算每种围法的面积。

`math.bnu-seven-upper-perimeters` → `physics.pressure-contact`

</details>

## 31. 数学 → 物理 · 用合力的总功解释动能变化

质量为2千克的小车从静止变为每秒负3米。求合力做功，解释为什么速度平方要加括号。

<details>
<summary>参考答案与关联</summary>

初动能为零，末动能为二分之一乘2再乘（负3）的平方，即9焦耳，合力做正功9焦耳。若把负号留在平方外就错算成负9。

速度分量可能为负，平方的对象包含整个有符号数，动能不因此变负。

`math.bnu-seven-upper-priority` → `physics.work-net-kinetic`

</details>

## 32. 数学 → 地理 · 用同季节湖泊面积和进出水资料分析调蓄

同季节对比一座湖，连续5天每天入水30万立方米、出水38万立方米，忽略其他收支。湖水量改变多少？能否断定水面面积也按同一比例改变？

<details>
<summary>参考答案与关联</summary>

每天净变化为负8万立方米，5天共减少40万立方米。还缺湖盆形状和水位资料，不能直接推出水面面积变化比例。

用有符号的日差乘天数计算累计水量，可避免把水量收支误读成面积变化。

`math.bnu-seven-upper-ratechange` → `geography.china-lakes-storage-connectivity-and-seasonal-area`

</details>

## 33. 数学 → 物理 · 用矢量叠加求同一点的合场强

三个场源在同一点产生的电场强度分别为向东（x加3）、向西x、向东2，数值单位为牛每库仑，x为正。若x为18，先化简再求合场强。

<details>
<summary>参考答案与关联</summary>

向东为正，x加3减x再加2，含x的项抵消，合场强为向东5牛每库仑。代入18得21减18再加2，仍为5。

先统一方向符号再合并相反项，能看出哪些场强分量无论取值多少都会抵消。

`math.bnu-seven-upper-restore` → `physics.electric-field-vector-superposition`

</details>

## 34. 数学 → 地理 · 用地图、问卷和实测制定社区环境方案

社区空地长90米宽42米。图上跑道由两段长50米的直道和两段内半径15米的半圆组成，共4道，每道宽1米。四周各留2米，跑道长边平行场地长边。能放下吗？

<details>
<summary>参考答案与关联</summary>

外半径19米，含空地宽需38加4即42米，长需50加38再加4即92米。宽刚好，长差2米，按该方向放不下。

将道路外缘和留空区一起标在场地图上，才能分别核对长宽约束。

`math.check-a-sports-field-layout-against-the-entire-available-width-and-length` → `geography.china-local-environment-survey-sampling-and-action-evidence`

</details>

## 35. 数学 → 道德与法治 · 依据参与机会、公开标准与复核程序判断公平

公布规则规定，5份记录中至少八成不加收费用，限额以内含本数，仅超出部分每单位2元。记录为9、4、7、7、6。最低整数限额是多少？逐项复核谁付费。

<details>
<summary>参考答案与关联</summary>

排序为4、6、7、7、9，第四项是7，故限额取7。两项7都不付费，只有9超出2个单位，应付4元。

将公开的覆盖率换算为位次，再按含端点的规则重查同值记录，能复核收费是否一致。

`math.choose-the-smallest-inclusive-usage-limit-covering-a-target-sample-share-and-check-ties` → `civics.check-opportunity-and-procedure-for-fairness`

</details>

## 36. 数学 → 生物 · 用表面积与体积缩放解释细胞变大的交换负担

长方体细胞模型原为各边1厘米的立方体。长、宽、高分别变为原来的2、3、1倍。表面积和体积各变成几倍？单位体积可用的表面积如何变化？

<details>
<summary>参考答案与关联</summary>

三类面的面积倍率为6、2、3，各有两面，表面积由6变22平方厘米，为原来的三分之十一。体积变为6倍。表面积与体积的比由6降为三分之十一，单位为每厘米。

分别计算三个方向的面，能说明非等比变大时不能把体积倍率直接当成交换面积倍率。

`math.compare-cuboid-surface-material-by-the-two-scale-factors-of-each-face` → `biology.cell-surface-volume-exchange-scaling`

</details>

## 37. 数学 → 化学 · 区分化学式下标和前面的系数

模型工坊有14份原料，每份只能做3个H球或2个O球。若要全部配成H₂O模型且不剩球，怎样分配？

<details>
<summary>参考答案与关联</summary>

设x份做H球，另14减x份做O球，要求3x等于4乘（14减x）。解得x为8，另6份做O球，得到24个H球和12个O球，配成12组。

每个模型所需球数由下标决定，原料投入还受不同产出率和整份限制。

`math.linear-pairing-model-allocate-input-to-matching-outputs` → `chemistry.chemical-symbol-index`

</details>

## 38. 数学 → 地理 · 对齐坐标参考时检查经纬轴、单位和坐标转换

地图网格规定先写向东的列号再写向北的行号。空位在第2列第5行，记录员标成（5，2）。图上应怎样改？若转交经纬坐标还缺什么？

<details>
<summary>参考答案与关联</summary>

应标（2，5）。若需经纬度还须知道网格与经纬坐标的对应关系及单位，不能把两个格号直接写成度数。

核对数对顺序能修正行列颠倒，也提醒读图者不能混用网格编号与经纬坐标。

`math.locate-a-missing-light-in-a-numbered-formation` → `geography.coordinate-reference-with-axis-units-assignment-and-transform`

</details>

## 39. 数学 → 物理 · 根据串联结构求等效电阻

电阻依次排成一行，阻值是3欧、未知、6欧、2欧。下一行记录相邻两只串联的阻值，依次为8欧、11欧、8欧。反查破损标签并复核整行。

<details>
<summary>参考答案与关联</summary>

第一项减3得5欧，第二项减6也得5欧。最后6加2得8欧，三项相符。

相邻电阻的串联和共用中间元件，用两个方向反算能发现标签或记录中的错误。

`math.reconstruct-missing-pascal-entry` → `physics.series-resistance-equivalent`

</details>

## 40. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

有人断言“三角形另两顶点为原点和（3，4），第三点在坐标轴上，面积为6，足以断定第三点是（3，0）”。列出全部可能并评价。

<details>
<summary>参考答案与关联</summary>

第三点在横轴时，高为4，底长3，横坐标可为正3或负3。在纵轴时高为3，底长4，纵坐标可为正4或负4。共有四个可能，条件不足以唯一确定。

将一个结论所需的条件逐一反查，再列出满足同一前提的其他情形，可以检验充分性。

`math.recover-axis-vertices-from-triangle-area-and-both-axis-cases` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 41. 数学 → 语文 · 用反例和证据不足处限定研究结论

展示板写“知道三角形三个角的大小就能确定用纸面积”。请用放大法构造反例，并把结论改到证据能支持的程度。

<details>
<summary>参考答案与关联</summary>

直角边为3和4的直角三角形等比放大两倍，三个角不变，面积却由6变为24平方单位。三个角能确定形状，不能独自确定面积。

反例保留全部给定条件而改变待证结果，能明确原论断中需要删去的绝对判断。

`math.rule-out-angles-only-copy` → `chinese.set-a-research-conclusion-beside-a-competing-explanation`

</details>

## 42. 数学 → 物理 · 用垂直接触力和实际受力面积求压强

将四片长8厘米宽3厘米的矩形垫片贴着边围成外边长11厘米的方框，相邻片互相垂直且不重叠。中心方孔边长和总接触面积各是多少？承受96牛时平均压强多大？

<details>
<summary>参考答案与关联</summary>

中心边长为8减3即5厘米。接触面积为121减25即96平方厘米，也等于四片面积之和。压强为96除以0.0096即10000帕。

用四片面积和与外方扣内孔互相核对，避免把空隙计入支承面积。

`math.square-frame-four-tiles` → `physics.calculate-pressure-using-normal-force-and-actual-contact-area`

</details>

## 43. 数学 → 物理 · 密度是单位体积的质量

一张均匀纸质量64克、厚度不变，每次将手中一片对半裁开，只留一半继续裁。三次后所留部分质量和密度怎样变化？

<details>
<summary>参考答案与关联</summary>

面积为原来的八分之一，体积也为八分之一，质量为8克。质量和体积同比缩小，密度不变。

连续对半的面积变化能解释同种均匀材料的质量为什么随体积一起变，而单位体积的质量不变。

`math.track-area-after-successive-paper-halvings` → `physics.mass-per-volume`

</details>

## 44. 地理 → 数学 · 用总平方差等于组内加组间解释两种分组判优等价

某路段四次有效行车速度依次为10、10、10、30千米每小时，另有一辆停在车位内的车，未计入。甲按时段分为前三次和最后一次，乙按方向分为前两次和后两次。哪种分组的组内离差平方和更小？为何也能用组间离差平方和判断？

<details>
<summary>参考答案与关联</summary>

停车记录不代表过路速度。四次均值为15，总离差平方和为300。甲组内为0，组间为3乘25加1乘225，得300。乙组内为200，组间为2乘25加2乘25，得100。两者用同一批数据，总量固定且等于组内加组间，故甲组内最小也对应组间最大。

先按定位与停留记录排除无关样本，再固定同一组行车数据并按组人数加权，才能比较两种路况分组的解释力。

`geography.separate-navigation-position-fixes-from-aggregated-traffic-map-estimates` → `math.decompose-total-squared-deviation-into-within-and-between-groups`

</details>

## 45. 数学 → 物理 · 用半径确定半圆玻璃曲面的法线

半圆玻璃的直径AB长10厘米，中点为O。测得曲面上的P点满足三角形APB在P处为直角。求PO，并说明沿PO射入玻璃的光在曲面处是否偏折。反过来，若图纸只标PO为5厘米且P不在AB上，能否确认角APB为直角？

<details>
<summary>参考答案与关联</summary>

PO是斜边中线，等于AB的一半即5厘米。曲面在P处的法线沿半径PO，光沿法线入射，方向不变。反过来，中线长等于所在边长的一半，可判角APB是直角。

在直径中点和曲面点之间定位半径，便能识别曲面处的法线，避免直接套用平直面上的法线方向。

`math.right-triangle-hypotenuse-median-half-and-converse` → `physics.use-the-radial-normal-at-the-curved-face-of-a-semicircular-glass-model`

</details>

## 46. 数学 → 语文 · 用反例和证据不足处限定研究结论

小组报告称“只要正多边形的边长相同，任选一种就可以单独铺满平面”。限定砖块边对边拼接、不能重叠。请用正五边形检验论断，再以正三角形为例，把结论改写到证据能支持的范围。

<details>
<summary>参考答案与关联</summary>

正五边形内角108度，三块合计324度，四块合计432度，普通顶点无法闭合。正三角形每角60度，六块可围成一周，且两块能拼成菱形，菱形平移即可逐行铺满。因此可写“等边三角砖能单独铺满平面，同边长的正五边形砖不能按此规则铺满”。

用角和给出否定全称判断的反例，再用可重复的拼法支撑肯定结论，把局部试拼与整面铺满分开表述。

`math.screen-a-single-regular-polygon-tile-by-its-vertex-angle-and-covering-pattern` → `chinese.set-a-research-conclusion-beside-a-competing-explanation`

</details>

## 47. 数学 → 化学 · 按同一有用热量比较燃料消耗和排放

甲燃料每千克排放2千克二氧化碳，放热40兆焦，供热效率为二分之一。乙对应为3千克、50兆焦和四分之三。有人按“排放量除以放热量再乘效率”比较。怎样改写括号和分式，才能按每兆焦有用热量比较？只计使用阶段。

<details>
<summary>参考答案与关联</summary>

设对应数据为m、q、η，所求为m÷（qη），即m÷q÷η，不能写成m÷q×η。甲每兆焦排放2除以20即0.10千克，乙为3除以37.5即0.08千克。同样有用热量下，乙的使用阶段排放较少。

认清除号后是整个有用热量，才能把分母内的效率改写为第二个除数，按同样供热效果比较燃料。

`math.simplify-multiply-divide-rational-expression-chains-by-original-order` → `chemistry.compare-fuels-by-useful-energy-not-equal-fuel-mass-alone`

</details>

## 48. 数学 → 物理 · 分别为镜面对称的力分量做抵消核对

等腰三角形OAB中OA和OB相等，分别表示从O出发、大小为10牛的两个力。D、E分别为OA、OB的中点。先用对称性比较AE和BD，再判断沿底边AB和沿顶角平分线的两组力分量能否分别抵消。

<details>
<summary>参考答案与关联</summary>

对称轴使A与B互换、D与E互换，故AE与BD等长。沿AB的分量等大反向，互相抵消。沿顶角平分线的分量等大同向，彼此相加，合力并不为零。

确定轴对称下的对应点和对应线段后，再看各力在平行和垂直对称轴的方向上是否反向，避免把等长误判为相消。

`math.transfer-isosceles-axis-symmetry-to-corresponding-side-cevians` → `physics.check-which-force-components-cancel-when-mirror-charge-magnitudes-change`

</details>

## 49. 数学 → 物理 · 根据测点、转动半径和坐标轴解释手腕传感器读数

转动模型中，以O为转轴在图上的投影，三角形OAB的中线OM长18厘米。腕部传感器放在三角形重心G，指尖标记在M。若两点绕O以相同角速度转动，求OG、GM，并比较两处径向加速度大小。

<details>
<summary>参考答案与关联</summary>

从顶点O起，OG与GM之比为2比1，所以OG为12厘米，GM为6厘米。径向加速度等于角速度平方乘转动半径，G与M的加速度大小之比为12比18，即2比3。

用重心分段比例定位传感器，再从转轴量取各自半径，避免把传感器到指尖的间隔当成转动半径。

`math.triangle-centroid-divides-median-two-to-one-from-vertex` → `physics.radial-acceleration-sensor-position-and-axis`

</details>

## 50. 数学 → 语文 · 用排除式推理前先查备选是否穷尽

凸五边形ABCDE的顶点依次排列。沿对角线剖成三角形。一位同学说“贴着AB的三角形若不是ABC，就只能是ABE”。请列出互斥且完整的备选，核算剖法总数，并说明原推理缺在哪里。

<details>
<summary>参考答案与关联</summary>

第三个顶点可为C、D或E，固定AB只能贴一个三角形。选C或E各剩一个四边形，各有2种剖法。选D留下两个三角形，只有1种。共5种剖法，每种都含3块三角形。原话漏掉了ABD，排除ABC还不够。

固定一条边后检查各备选能否并存、是否穷尽，再判断排除一个选项能不能唯一确定结论。

`math.count-triangulations-by-the-unique-triangle-on-a-chosen-polygon-edge` → `chinese.reason-from-options-only-after-checking-exhaustiveness`

</details>

## 51. 数学 → 语文 · 用概图、步骤和示例说明复杂过程

给同学写一段凸七边形模型的斜撑安装说明。只允许连接不相邻的顶点，撑杆在内部不交叉，最后各区都是三角形。写清从哪儿连、连几条、怎样验收，并解释为什么只报杆数不够。

<details>
<summary>参考答案与关联</summary>

给顶点依次标A至G，从A连到C、D、E、F，避开邻点B和G。数得4根不同的斜撑，分出5个三角形，分别符合七减三和七减二。核对各杆仅在端点相接，重复安装或内部交叉即使杆数够也不合格。

把多边形分割规律改写成带标号的操作顺序，并列出可观察的终检条件和容易失败的例外。

`math.triangulate-a-hinged-polygon-frame-with-nonintersecting-interior-braces` → `chinese.explain-a-complex-process-for-a-reader-to-reconstruct`

</details>

## 52. 数学 → 物理 · 由斜面倾角计算沿面的等效重力加速度

一直斜面与水平面夹角30度，斜边长8米。求斜面两端的竖直高度差。若物体只受重力和光滑斜面的支持力，重力加速度取10米每二次方秒，沿斜面向下的加速度多大？

<details>
<summary>参考答案与关联</summary>

高度差是直角三角形里30度角所对的边，为斜边的一半，即4米。沿斜面的重力分量占重力的比例等于高度差与斜长之比，故加速度为10乘二分之一，即5米每二次方秒。

用直角三角形中30度所对边的半长关系确定坡高与斜长之比，再用同一角度求沿坡方向的重力分量。

`math.bnu-eight-lower-half` → `physics.incline-effective-gravity-sine`

</details>

## 53. 数学 → 物理 · 按所选直角坐标分解力并检验分量能否重合成

一根斜撑向右上方顶住连接点，其轴线与竖直线成60度。斜撑对该点的力沿轴线向右上，大小为80牛。取向右、向上为正，图中的30度应标在哪里？求两个分量并核对。

<details>
<summary>参考答案与关联</summary>

水平与竖直互相垂直，斜撑与向右水平线夹角为30度。向上分量为40牛，向右分量为40√3牛，两者皆正。分量平方和为6400平方牛，开方得80牛，与原力一致。

先从斜撑与竖线所夹的角还原相对水平轴的角度，再按直角三角形的对边和邻边选取力的分量。

`math.bnu-eight-lower-support` → `physics.resolve-force-along-chosen-axes-and-check-components-recombine`

</details>

## 54. 数学 → 物理 · 以有效机械功除以同工况燃料能量评估热机效率

甲、乙装置的机械输出和燃料输入分别记为a、b和c、d，均用焦耳计。比较效率时，有人直接把（a除以b）除以（c除以d）改写成ad除以bc。要保留哪些非零条件？若甲为30和100，乙为0和80，可以说甲的效率是乙的几倍吗？

<details>
<summary>参考答案与关联</summary>

两个输入b、d必须非零，作为除式的乙效率也必须非零，所以c不能为零。甲效率为30%，乙为0，能说甲高30个百分点，不能给出倍数。改写后即使d在分子，原来对d的限制仍要保留。

先确认各自输入能量有意义，再检查用作比较基准的机械输出是否为零，决定效率差与效率比哪些可以报告。

`math.bnu-eight-lower-reciprocate` → `physics.compute-heat-engine-efficiency-for-the-same-system-and-load`

</details>

## 55. 地理 → 数学 · 用共同海岸线和互余视角比较离岸距离

地图上直海岸AB长6厘米，比例尺为1比50000。海上两点P、Q与A、B各构成一个以AB为斜边的直角三角形，角PAB为30度，角QAB为60度。比较两点到岸线的垂直距离，并把AB的实际长度算出来。

<details>
<summary>参考答案与关联</summary>

角PBA为60度，角QBA为30度。两直角三角形交换A、B后两角和夹边分别相等，故全等，对斜边的高相同，两点离岸一样远。AB实长为300000厘米，即3千米，它是海岸基线长度，不能当作离岸距离。

用统一比例尺辨明两点共用的海岸基线，再将互余的观测角对应起来，通过全等比较垂直距离。

`geography.map-scale` → `math.recover-equal-offshore-distances-from-complementary-sight-angles`

</details>

## 56. 数学 → 物理 · 沿平行界面逐层判断光线向法线靠近或远离

透明板截面ABCD的四个内角依次为70、110、70、110度。光线从空气斜射入AB面，再由CD面回到空气，板内均匀且折射率大于空气。怎样由角度确认两界面关系？出射线与入射线一定重合吗？

<details>
<summary>参考答案与关联</summary>

相邻角A和D互补，故AB平行CD；角A和B互补，故AD平行BC。两光学界面的法线平行。入板向法线偏，出板远离法线，两侧介质相同使出射方向恢复，但斜入射时光线会发生侧移。

先用两组相等对角推出相邻角互补，确定界面和法线的平行关系，才能逐层比较光线方向与位置。

`math.bnu-eight-lower-angle-rule` → `physics.trace-the-direction-of-refraction-across-a-stack-of-parallel-layers`

</details>

## 57. 数学 → 物理 · 由波阵面定波线，再沿界面法线核对反射方向

在平面波的入射图和反射图上，分别用波线、对应波阵面和同一直线界面围成三角形。两图中波线都垂直波阵面，两波阵面与界面所成的锐角均为35度。分别求波线与界面的锐角，并判断相对于法线的入射角与反射角。

<details>
<summary>参考答案与关联</summary>

两个三角形都有90度和35度两个角，第三角均为55度，即波线与界面的夹角。界面法线与界面垂直，所以入射角和反射角均为35度。图中还应核对入射波指向界面，反射波离开界面。

把波线垂直波阵面作为共同直角，用另一个相等角确定第三角，再将相对界面的角换成相对法线的角。

`math.bnu-eight-lower-angles` → `physics.recover-wave-rays-and-their-mirror-from-a-pictured-wave-front-and-normal`

</details>

## 58. 数学 → 语文 · 在自然语言论证中识别偷换概念

有人写“x²减4已改写为x（x减1）加（x减4），式中出现乘积，所以已经分解成因式”。请找出句中被混用的两个概念，验算等式并写出真正完成的结果。

<details>
<summary>参考答案与关联</summary>

展开右边得x²减x加x减4，等式成立。但“含有乘积”不等于“整个式子写成因式的乘积”。原改写最后一步仍是相加。按平方差公式可写成（x减2）（x加2）。

核查最外层运算可以提供明确的判别标准，揭示论证怎样把局部含有乘法偷换成整体已经分解。

`math.bnu-eight-lower-complete` → `chinese.keep-one-referent-to-detect-equivocation`

</details>

## 59. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

辩手说“把2代进方程x²等于4能成立，这就足以证明全部实数解只有2”。对方说“负2代入也成立”。请分别说明代入验算证明了什么、反例否定了什么，再补全解答。

<details>
<summary>参考答案与关联</summary>

代入只能证明2是一个解。负2也是解，直接推翻“只有2”，并未否定2本身。移项得（x减2）（x加2）等于零，至少一个因式为零，所以全部实数解为2和负2。

把单个候选满足等式与列出全部解分成两个命题，检查一个反例究竟反驳了哪一步充分性主张。

`math.bnu-eight-lower-membership` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 60. 数学 → 物理 · 用电压相同与支路电流和求并联等效电阻

两个相同的正电阻并联，每个阻值记为x欧，总电阻为3欧。根据支路电流相加可列1除以x加1除以x等于三分之一。有人两边乘3x²得到x²等于6x，认为0和6都行。怎样回代排查？

<details>
<summary>参考答案与关联</summary>

原式要求x不为零。x为0时分母为零，不能接受。x为6时两个六分之一相加等于三分之一，符合条件。两个6欧电阻并联后为3欧，小于每个支路的阻值。

先保留并联电阻倒数式的定义条件，再将去分母后的候选逐个带回，防止把无意义的支路参数留在答案里。

`math.bnu-eight-lower-reject` → `physics.parallel-resistance-equivalent`

</details>

## 61. 语文 → 数学 · 用平行线把三角形内角移到同一顶点

请给同学写一段可在纸上复现的作图说明，用平行线把三角形ABC的角B、角C移到顶点A，再说明怎样一眼检查三角形内角和。

<details>
<summary>参考答案与关联</summary>

先画三角形ABC。过A作平行于BC的直线，依次标D、A、E，使射线AD与CB同向。由内错角相等，角DAB等于角B，角CAE等于角C。检查这两角和角BAC依次拼成角DAE，合为180度。

把操作顺序和作图完成标志写清楚，能保证两个底角移到顶点后没有重叠或漏角，平角才可作为验证依据。

`chinese.write-reproducible-instructions-with-checkable-results` → `math.bnu-eight-lower-straight`

</details>

## 62. 数学 → 化学 · 根据溶质和溶液质量计算质量分数

账册中x表示某杯中食盐的克数，另有90克水，盐全部溶解。另一只空杯中食盐和水均为零。第一杯的食盐质量分数在什么情况下为零？可以把空杯也记成零浓度吗？

<details>
<summary>参考答案与关联</summary>

第一杯的分数是x除以（x加90），x为0时分子为零且分母为90，食盐所占比例为零。空杯总质量为零，得到的是零除以零，不能定义质量分数。

先把溶质与全部液体质量分别放入分子和分母，再用分式为零的两个条件区分没有溶质和没有样品。

`math.bnu-eight-lower-zero-test` → `chemistry.concentration-fraction`

</details>

## 63. 数学 → 物理 · 用同一效果位置和同一标尺验证力的合成

合力作图中以O为公共起点，把四边形OACB的OA、OB作为两个分力，角O等于角C，角A等于角B。怎样证明能把OC当作合力图的对角线？若每厘米表示2牛，OC长3.5厘米，另一次用单力使橡皮条端点回到同一位置，测得7牛且方向沿OC，两者是否相符？

<details>
<summary>参考答案与关联</summary>

四角和为360度，两组对角相等，故角O加角A、角O加角B都为180度。分别得OB平行AC、OA平行BC，满足平行四边形作图条件。OC代表7牛，与同一效果下测得的单力大小和方向一致。

用两次同旁内角互补核准作图的两组平行边，再以统一力标尺和相同端点位置核对作图合力与实测等效力。

`math.derive-two-parallel-side-pairs-from-equality-of-both-opposite-angle-pairs` → `physics.design-a-force-resultant-test-with-the-same-reference-endpoint-and-vector-scale`

</details>

## 64. 数学 → 地理 · 用中国空气监测资料区分区域均值和重污染天数

两地各有四天的同口径监测值，甲为6、7、13、14，乙为5、10、10、15，单位相同。把中部跨度定义为从小到大排序后第三项减第二项，另把达到15记为一次课堂预警。比较两组的均值、按四天计算的方差、中部跨度和预警天数。

<details>
<summary>参考答案与关联</summary>

两组均值都为10。甲的离差平方和为16加9加9加16，乙为25加0加0加25，均为50，方差都为12.5。中部跨度甲为6、乙为0，预警天数甲为0、乙为1。仅凭四天资料不能推断长期改善趋势。

即使均值和方差相同，中部和尾端也可能分布不同，需按相同阈值逐日核查监测记录。

`math.exhibit-distinct-middle-spreads-despite-equal-means-and-variances` → `geography.china-heavy-air-pollution-metrics-regional-and-temporal-comparison`

</details>

## 65. 地理 → 数学 · 作出可测的全等三角形来转移不可直测的线段

河岸上A、M、C依次共线，AM等于MC。对岸树B位于过A的岸线垂线上。过C向陆地作岸线垂线，与BM向陆地的延长线交于D。测得CD为80米。推断河宽AB，并核对比例尺1比2000的图上AB是否应画成4厘米。

<details>
<summary>参考答案与关联</summary>

角BAM和角DCM都是直角，角BMA与角DMC为对顶角，夹边AM与CM相等，故三角形ABM与CDM全等。AB对应CD，河宽80米。图上4厘米代表8000厘米，即80米，吻合。

先将图上直线长度按比例尺统一为实地单位，再用岸上可测的全等三角形对应边复核难以直测的河宽。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.measure-inaccessible-segment-by-constructed-congruent-copy`

</details>

## 66. 数学 → 生物 · 用随机结合模型核对等位基因与基因型比例的关系

某随机结合模型中，两种等位基因的频率分别为p和q，总和为1。杨辉三角从第0行的1开始。怎样由第1行得到第2行并展开（p加q）的平方？若p为0.6，q为0.4，杂合子的期望比例是多少？

<details>
<summary>参考答案与关联</summary>

第1行为1、1，两端写1，中间把相邻两项相加，得1、2、1。展开为p²加2pq加q²。两种来源次序分别给出pq和qp，故杂合子占2乘0.6乘0.4，即48%。这是模型期望，有限样本未必恰好达到。

用二项式中间项的系数记录两种结合次序，能解释为什么杂合子比例要合并两个等概率项。

`math.read-yanghui-triangle-coefficients-for-small-binomial-powers` → `biology.evolution-hardy-weinberg-baseline-versus-observed-genotypes`

</details>

## 67. 数学 → 物理 · 用对称绳的竖直分量判断绳角与拉力

水平横梁上A、B两点以等长绳悬挂重10牛的小灯P。连接P和AB中点M。两绳与横梁的锐角都从45度变为30度。分别用两个直角三角形的内角和求变化前后的角APB，比较每根绳的拉力。

<details>
<summary>参考答案与关联</summary>

PM垂直AB。起初两个小三角形在P处各为45度，夹角90度。后来各为60度，夹角120度。两绳水平分量抵消，各承担5牛竖直分量。每根拉力从5√2牛增至10牛，因为绳与水平夹角变小。

将悬点夹角拆到两个直角三角形中，先确定变化的是哪个角，再用竖直分量不变解释绳的拉力变化。

`math.bnu-eight-lower-compare` → `physics.infer-tensions-in-a-symmetric-hanging-assembly-and-test-angle-limits`

</details>

## 68. 数学 → 物理 · 分别固定电阻或其端电压，检验电流的两种关系

研究电阻对电流的影响，计划把端电压固定为6伏。三行记录按电阻、实际电压、填入电流排列，单位为欧、伏、安，分别是（3，6，2）、（6，6，0.5）、（12，3，0.25）。用电流等于电压除以电阻逐行核对，哪一行还须重测？

<details>
<summary>参考答案与关联</summary>

第一行6除以3得2，正确。第二行6除以6应为1，所填数不符，须复核原始读数。第三行3除以12确为0.25，但电压未固定为6伏，须调回6伏再测，定值电阻模型下应为0.5安。

逐格核算分式输出能区分数值填错与输入条件偏离，检查控制变量时两类问题需分别处理。

`math.bnu-eight-lower-machine` → `physics.build-two-fair-experiments-to-separate-voltage-and-resistance-from-current`

</details>

## 69. 数学 → 物理 · 用矢量夹角和三角界核对合力大小

两力首尾相接作成三角形OAB，第一力从O指向A，第二力从A指向B。角O、角A、角B的比为1比3比2。两力平移到同一起点后夹角多大？若两力大小分别为3√3牛和3牛，合力多大？

<details>
<summary>参考答案与关联</summary>

角度总份数为6，最大角A占3份，是90度。两力同起点时的夹角为角A的补角，也为90度。合力大小是27加9之和的平方根，即6牛，介于两力大小之差与和之间。

先由角度比确定力三角形中的最大角，再区分首尾接续处内角与共点力夹角，选择合力计算方法。

`math.bnu-eight-lower-ratio` → `physics.bound-and-solve-a-resultant-from-vector-angle-and-component-information`

</details>

## 70. 数学 → 语文 · 概括主张时保留改变结论的限定条件

学习卡写着“当x既不等于2也不等于负2时，（x²减4）除以（x²减4x加4）可以化成（x加2）除以（x减2）。”同学概括为“约去公因式后，任何实数都可代入”。请区分原卡的限定和分式本身必须保留的限制。

<details>
<summary>参考答案与关联</summary>

分子是（x减2）（x加2），分母是（x减2）的平方。约去一个（x减2）后仍须排除2。概括原卡时应保留原卡限定的两个例外。若独立求原式定义域，负2使分母为16，原式为0，数学上不必排除。

核对原分母和材料给出的范围，能区分转述时不得擅自扩大主张与独立推导时可以放宽的条件。

`math.bnu-eight-lower-reduced` → `chinese.summarize-a-main-claim-with-its-qualification`

</details>

## 71. 地理 → 数学 · 通过星形顶点核查共同平移量

同一地点两张星空记录都含固定方位标记。第二张的标记比第一张右移2格、上移1格。星形图案中对应顶点A、B、C在第一张为（1，1）、（3，4）、（5，1），第二张为（3，2）、（5，5）、（7，3）。可以只平移就使全部对应点重合吗？

<details>
<summary>参考答案与关联</summary>

先按固定标记对齐。A、B都右移2格上移1格，C却右移2格上移2格。C仍有1格竖直偏差，不能用同一次平移解释全部记录。还应核对时间、星体身份及记录尺度，再解释偏差。

先用地平参照和同名星确认对应关系，再逐点比较坐标增量，避免只看两个顶点就认定整幅图是平移。

`geography.register-two-night-sky-observations-against-a-fixed-horizon` → `math.bnu-eight-lower-star`

</details>

## 72. 数学 → 物理 · 在受力图上找谁提供径向合力

水平匀速转台上某物块相对转台静止，转轴在坐标原点。某时刻物块坐标为（√3，√5）米，质量1千克，角速度每秒1弧度。水平方向只有静摩擦力，求它的大小和方向。还要再画一支向心力吗？

<details>
<summary>参考答案与关联</summary>

转动半径为3加5之和的平方根，即2√2米。径向合力为质量乘角速度平方再乘半径，大小为2√2牛，方向由物块指向原点。静摩擦力已经提供这项合力，不应重复画向心力。

把根式坐标作为直角边求到轴的距离，再用实际半径计算径向合力，核清是哪一种相互作用提供了它。

`math.bnu-eight-upper-axis` → `physics.identify-which-real-forces-supply-the-required-inward-resultant`

</details>

## 73. 数学 → 物理 · 先合并并联块，再求干路电阻的电流与电压

电路中3欧与6欧并联，再串联1欧，电源电压为9伏。设3欧和6欧支路电流分别为x、y安。检验两组候选（2，1）和（1，0.5），哪组既满足并联电压相同，又满足全回路电压和？

<details>
<summary>参考答案与关联</summary>

并联要求3x等于6y，两组都满足。串联段电流为x加y，总电压为3x加（x加y）。第一组得9伏，第二组仅4.5伏，所以只有（2，1）是公共解。

逐条检验方程组能把并联块内部的等压要求与串联段的总电压约束同时落实，排除只符合局部关系的候选值。

`math.bnu-eight-upper-common` → `physics.reduce-an-identifiable-parallel-block-and-series-element-in-mixed-circuits`

</details>

## 74. 英语 → 数学 · 用坐标顺序复原折线图案

英语导览说“Start at the gate. Go east to the library, then north to the lab. Walk west to the garden.” 取向东为横坐标正向、向北为纵坐标正向。四处坐标打乱为（1，4）、（3，0）、（0，0）、（3，4），校门在原点。请按行走顺序复原折线，并标明花园。

<details>
<summary>参考答案与关联</summary>

先从校门（0，0）沿水平方向到图书馆（3，0），再到实验室（3，4），最后往西到花园（1，4）。按此顺序连线，第二段只改纵坐标，最后一段只减小横坐标。

用英文导览中的起点和方位词确定地标次序，再按每段应变化的坐标检查折线是否走对方向。

`english.school-tour-write-space-order-not-visit-time` → `math.bnu-eight-upper-connect`

</details>

## 75. 生物 → 数学 · 把鸡兔同笼的两个总数写成条件

观察册中只记录了鸡和兔。甲组有羽毛和喙，乙组有毛发和门齿，均按正常个体计。给两组各配上名称。若共18个头、50只脚，设甲有x只、乙有y只，应写出哪两个条件？能只按名称中是否有“毛”字分组吗？

<details>
<summary>参考答案与关联</summary>

甲是鸡，乙是兔。按头数有x加y等于18，按足数有2x加4y等于50，解得鸡11只、兔7只。分组应依据可观察的结构特征，名字中的字不能代替实际特征。

先用稳定的结构特征划分记录对象，再把各组每只动物的头数和足数作为系数，避免给两类对象套错数量关系。

`biology.classify-shared-traits` → `math.bnu-eight-upper-countheads`

</details>

## 76. 数学 → 化学 · 将同种溶质的两份溶液按各自质量加权合并

两份同种糖的溶液质量分别为x克、y克，糖的质量分数分别为10%和25%。合并后共300克，含糖60克，无损失。先从系数为1的项入手求两份的质量，再说明能否把两个百分数直接平均。

<details>
<summary>参考答案与关联</summary>

由x加y等于300得x等于300减y。代入0.10x加0.25y等于60，得30加0.15y等于60，故y为200，x为100。合并后糖占20%，两份质量不相等，不能直接平均得17.5%。

借总质量方程中的单位系数先消去一个未知量，再用各份溶质质量之和核准混合后的加权比例。

`math.bnu-eight-upper-isolate` → `chemistry.mix-solutions-of-the-same-solute-by-adding-component-masses-before-dividing`

</details>

## 77. 生物 → 数学 · 通过头数与足数反求鸡的只数

饲养记录中只有鸡和兔，共26个头、74只脚，动物肢体均完整。记录员把“不曾飞起”的一只鸡也算作兔。仅凭这条行为记录能改类吗？用头足数反推鸡的只数。

<details>
<summary>参考答案与关联</summary>

不能，是否观察到飞行并非认定鸟类的必要条件，应核对羽毛等结构。若26只全为兔应有104只脚，比实数多30只。每换成一只鸡少2只脚，因此鸡15只，兔11只，合计74只脚。

先区分鸟类共有结构与一时观察到的运动方式，再以每只动物的足数差校验分类记录中的鸡数。

`biology.pep7u-bird-majority-scope` → `math.bnu-eight-upper-legs`

</details>

## 78. 数学 → 化学 · 从化学式各元素个数计算相对分子质量

课堂用X、Y表示两种元素，设它们的相对原子质量为x、y。两种分子的化学式为X₂Y和XY₂，相对分子质量分别为28和32。怎样根据系数省步求x、y？把X₂Y写成2X₂Y会改变单个分子的相对分子质量吗？

<details>
<summary>参考答案与关联</summary>

按下标得2x加y等于28，x加2y等于32。相加得x加y等于20，从第一式减去这个和得x为8，进而y为12。前面的2表示两个分子，单个分子的相对分子质量仍是28。

把化学式下标读成方程中的系数，利用两式对称性求出原子质量，再区分式前系数与分子内原子计数。

`math.bnu-eight-upper-method` → `chemistry.calculate-relative-formula-mass-by-counting-atoms-and-keeping-coefficients-out`

</details>

## 79. 数学 → 物理 · 用两个方向的合力同时为零检验共点力平衡

结点受两条绳拉力和一个竖直向下的12牛拉力。两绳拉力的水平、竖直分量分别为（x，x）牛和（负y，2y）牛，向右、向上为正。要使结点平衡，怎样用相反系数相加消元？求出分量后回查。

<details>
<summary>参考答案与关联</summary>

水平方向x减y等于0，竖直方向x加2y等于12。把第一式写成负x加y等于0，与第二式相加得3y等于12，故y与x都为4。水平分量4减4为零，竖直分量4加8减12也为零。

把两个垂直方向的平衡分别列式，利用相反系数相加消元，最后独立核验两个方向是否都闭合。

`math.bnu-eight-upper-opposite` → `physics.check-concurrent-force-equilibrium-by-two-independent-component-sums`

</details>

## 80. 数学 → 物理 · 根据串联结构求等效电阻

三个定值电阻分别标A、B、C。相同温度下两两串联的等效阻值为AB共7欧、BC共9欧、AC共8欧。把三者全部串联，等效阻值是多少？若回路电流为0.5安，三者总电压是多少？

<details>
<summary>参考答案与关联</summary>

两两串联阻值之和为24欧，每只电阻被计算两次，故总阻值为12欧。各段电流相同，总电压为各段电压之和，即0.5乘12得6伏。

从两两相加的记录恢复只计算一次的总阻值，再用串联电流相同、各段电压相加检查总电压。

`math.bnu-eight-upper-pairs` → `physics.series-resistance-equivalent`

</details>

## 81. 数学 → 英语 · 读英语文化调查短句时核对抽选范围

两校英语文化节调查注明“We measured only the first ten volunteers at each school.” 两校各10人的身高已按从矮到高排列。甲校第7、8、9名分别为161、164、166厘米，乙校为160、162、167厘米。按人数乘百分比后向上取整确定名次，第75百分位相差多少？能推广到全校吗？

<details>
<summary>参考答案与关联</summary>

10乘75%得7.5，向上取整为第8名。甲校样本为164厘米，乙校为162厘米，甲高2厘米。英文说明只测了各校最先报名的十名志愿者，不能把样本差距直接当成两校全体学生的差距。

先把英文抽选说明限定的人群和人数读准，再用统一名次规则比较同一百分位，避免把样本位置差说成总体差。

`math.bnu-eight-upper-percentile-compare` → `english.pep-diverse-cultures-interpret-a-diversity-survey-description-with-its-sampling-scope`

</details>

## 82. 英语 → 数学 · 把多人分一份写成分数系数

英语菜单写着“One pot of tea for every three adults. One pot for every two children.” 成人和儿童各自坐满一桌才点一壶，每桌恰好按菜单人数坐满。共30人点12壶，设成人x人、儿童y人。为什么不能列成3x加2y等于12？各有多少人？

<details>
<summary>参考答案与关联</summary>

pot是壶，一个人平均对应的是一壶的三分之一或二分之一。应列x加y等于30，x除以3加y除以2等于12。第二式乘6得2x加3y等于72，减去第一式的两倍得y为12，故x为18，正好6壶加6壶。

读清英文点单中茶与计量单位的关系，把每壶服务的人数倒过来换成每人对应的份数，才能正确列出分数系数。

`english.food-order-count-a-serving-versus-mass-food` → `math.bnu-eight-upper-portions`

</details>

## 83. 数学 → 物理 · 由位置图像的斜率读出速度

同一直线上两车的位置随时间变化，甲为s等于2t加1，乙为s等于13减t，t以秒计，s以米计。把两式联立的解写成横轴为时间、纵轴为位置的图象上的点。两车在这里的速度也相同吗？

<details>
<summary>参考答案与关联</summary>

令2t加1等于13减t，得t为4，s为9。共同点为（4，9），表示第4秒末两车都在9米处。两直线斜率分别为2和负1，速度分别为2米每秒和负1米每秒，方向相反。

把方程组的公共解放回位置与时间坐标系，再分开读取交点的位置和各条直线表示速度的斜率。

`math.bnu-eight-upper-solutions` → `physics.position-graph-slope`

</details>

## 84. 数学 → 地理 · 从人口密度设色中保留区间与无人区图例

人口密度图的实测值为0、1、3、7、9人每平方千米，0单列无人区。其余按不超过2或不超过5这两种切点分低、高两档。各档内求与本档均值之差的平方和，合计较小的方案是哪种？仅看低档颜色能否读出精确值？

<details>
<summary>参考答案与关联</summary>

切在2，均值为1和19/3，合计0＋56/3。切在5，均值为2和8，合计2＋2＝4。选5。低档表示大于0且不超过5，不能读出精确值，也不能把无人区并入低档。

按人口密度图例先排除需要单列的零值，再用每档自己的均值衡量组内差异，能使分级目标和图例含义一致。

`math.bnu-eight-upper-split-loss` → `geography.pep-population-read-a-density-class-without-inventing-a-point-estimate`

</details>

## 85. 地理 → 数学 · 用三角形的边长关系核查绕行记录

地形图上甲乙直线相距8厘米，规定必须经过不在直线甲乙上的补给站。经丙两直段长3、5厘米，经丁长5、6厘米，经戊长4、5厘米，但戊到乙封闭。哪条记录在几何上有误？哪条可用？

<details>
<summary>参考答案与关联</summary>

经丙两段之和等于8厘米，三点只能共线，与题设矛盾。经戊虽满足三角形边长条件，却有封闭路段。经丁满足1小于8小于11，两段可走，应选经丁。

先用三角形边长关系核查非共线绕行数据，能防止把错误的短路线纳入必经点和通行条件的比较。

`geography.check-a-fictional-campus-route-against-required-stops-before-comparing-distance` → `math.compare-detour-to-direct-edge-in-a-triangle`

</details>

## 86. 地理 → 数学 · 用给定底边和两圆交点尺规构造三边已知的三角形

比例尺为1∶50000的图上，甲乙相距6厘米。想标出到甲2千米、到乙1.5千米的营地，用尺规怎样确定？若到乙改成1千米或0.5千米，还能与甲乙构成三角形吗？

<details>
<summary>参考答案与关联</summary>

图上1厘米对应实地0.5千米。分别以甲、乙为圆心，取4、3厘米为半径作圆，两个交点都可选。改成1千米时两半径之和为6厘米，外切点共线。改成0.5千米时和为5厘米，两圆不交。

先按比例尺把实地距离化为图上半径，再用两圆相交、相切或相离判断三个站点能否构成三角形。

`geography.map-scale` → `math.construct-triangle-with-compass-intersect-two-circles-for-three-sides`

</details>

## 87. 数学 → 化学 · 根据溶质和溶液质量计算质量分数

纸面记录有食盐x克、水4x克，x为正数。甲报食盐质量分数为1/5，乙报1/4。分别列分式方程，去分母后说明哪些x能使各报告成立。

<details>
<summary>参考答案与关联</summary>

溶液质量为5x克。甲式x/(5x)＝1/5化为5x＝5x，全部正数都可。乙式x/(5x)＝1/4化为4x＝5x，只会给出被排除的0，故无解。乙误用了水的质量作分母。

先确认质量分数的分母包含全部溶液，再区分对所有允许质量成立的等式与只在分母为零时才可能成立的等式。

`math.interpret-cleared-rational-equation-as-identity-or-contradiction-on-domain` → `chemistry.concentration-fraction`

</details>

## 88. 地理 → 数学 · 在合法的两处切点组合中选组内平方差最小的三组

海拔100、102、103、105米的四点要按高度连续分成三个非空色带，每带以均值代表。用各点与本带均值之差的平方和选分法。若先选误差最小的两带再细分，能否同样好？请给最优三带写出分界。

<details>
<summary>参考答案与关联</summary>

三带中恰有一对相邻点同带。并前两点、中间两点、后两点的误差依次为2、0.5、2。选中间两点，可用101、104米作界，低于101、从101到不足104、104及以上各一色。先分两带的三种误差依次为14/3、4、14/3，最优先切在102与103之间，之后细分只能得2。

在地形设色中逐一核对两个海拔分界组合，可以看出先固定最佳单个分界会拆散应当同色的相邻点。

`geography.gded7-upper-colors` → `math.optimize-three-adjacent-groups-by-evaluating-pairs-of-cut-points`

</details>

## 89. 英语 → 数学 · 绕两条对角线的交点旋转半周

一张长方形英文地图上北下南，四边中点从上方顺时针标 N、E、S、W。以两条对角线的交点为中心，将整张图顺时针转半周。N、E各到纸面哪边？再从新位置的N顺时针读出四个方向。

<details>
<summary>参考答案与关联</summary>

交点平分两条对角线，转半周后对角顶点互换，对边中点也互换。N到下边，E到左边。从下边顺时针读仍是N、E、S、W，纸面朝上的是S。

跟着指向标核对英文方位的顺时针次序，再用中心对称追踪对边中点，能区分地图转动和方位次序变化。

`english.apply-clockwise-cardinal-order-with-a-labelled-start` → `math.bnu-eight-lower-center-turn`

</details>

## 90. 语文 → 数学 · 用等距的传递性检验第三条角平分线

三角形纸样ABC内，P在A、B两角的内角平分线上。制作图注只写了“P到三边一样远”。请把它补成可复核的作图和推理说明，解释为何不用再作第三条角平分线来找交点。

<details>
<summary>参考答案与关联</summary>

由P向AB、BC、CA分别作垂线，垂足标为D、E、F。由A角平分线得PD＝PF，由B角平分线得PD＝PE，因此PF＝PE。P在C角内部，到角两边等距，故CP平分C角。

把图注拆成垂足标记、两次等距和最后判定，能让同伴沿图复查等距关系怎样传到第三个角。

`chinese.turn-a-process-text-into-a-verifiable-demonstration` → `math.bnu-eight-lower-centreline`

</details>

## 91. 数学 → 物理 · 由电功率和使用时间求电能

两台设备功率分别为3x²y瓦和6xy²瓦，工作时间分别为2xy小时和3x小时，x、y为正的无量纲参数。写出合计耗电量的千瓦时表达式，按字母最低次数提取两项的最大公因式。

<details>
<summary>参考答案与关联</summary>

先算瓦时，得6x³y²＋18x²y²。x的最低次数为2，y也为2，提取6x²y²得6x²y²(x＋3)瓦时，除以1000为0.006x²y²(x＋3)千瓦时。

先让每个功率与自身工作时间相乘，再核对两个耗电项中的最低指数，可以在统一单位后正确提取公共倍率。

`math.bnu-eight-lower-common` → `physics.electric-energy-power-time`

</details>

## 92. 数学 → 物理 · 用矢量叠加求同一点的合场强

电场矢量图只剩三个顶点A(0,0)、B(3,0)、C(0,4)，第四点和箭头丢失。若三个点在平行四边形中的顺序未定，列出第四点的可能坐标。后来查明同一点的两个分场分别画成向量AB、AC，每格1牛每库。合场强多大？

<details>
<summary>参考答案与关联</summary>

取A、B、C依次作两邻边公共端点，第四点分别为B＋C－A＝(3,4)、A＋C－B＝(−3,4)、A＋B－C＝(3,−4)。分场同起点为A，合场指向(3,4)，大小为√(3²＋4²)＝5牛每库。

先枚举三种邻边配对，再根据分场矢量的共同起点确定求和对角线，可以避免把场强差误认作合场强。

`math.bnu-eight-lower-grid-fourth` → `physics.electric-field-vector-superposition`

</details>

## 93. 生物 → 数学 · 解释至少一个数达到平均值

记录四只家蚕的体长，平均为36毫米。小明断定“至少一只长36毫米”，小晴说“至少一只不短于36毫米”。哪句话一定成立？请给出证明和反例。

<details>
<summary>参考答案与关联</summary>

小晴的话一定成立。总长为144毫米，若每只都短于36毫米，总长就不足144毫米。取34、35、37、38毫米，总长仍为144毫米，却没有一只恰好36毫米。

区分个体读数与家蚕样本均值，再用总量反证，可以说明必有个体达到或超过平均水平，却未必恰等于均值。

`biology.silk-average-individual` → `math.bnu-eight-lower-least`

</details>

## 94. 英语 → 数学 · 按笔画位置检验字母形状的对称性

字母卡有H、F、h、f。大写H的两竖等长、上下对齐，横画连两竖中点。大写F只有左竖和从它向右伸出的顶横、中横。先给大小写配对，再判断两个大写字母各有没有水平或竖直对称轴。

<details>
<summary>参考答案与关联</summary>

H配h，F配f。H沿横画所在直线翻折上下重合，沿两竖正中的竖线翻折左右重合。F水平翻折后顶横缺少对应的底横，竖直翻折后左竖缺少右竖，所以这两种轴都没有。

先把同一英文字母的大小写认准，再按指定大写字形逐笔核对镜像位置，可防止把字母名称当作对称性的依据。

`english.alphabet-match-upper-and-lower` → `math.bnu-eight-lower-letters`

</details>

## 95. 数学 → 物理 · 分别为镜面对称的力分量做抵消核对

等腰三角形ABC满足AB＝AC，D、E分别是AB、AC中点。把从C到D、从B到E的两条中线分别平移到同一起点，作为两个等大力的方向。解释中线为何等长，再说明哪些力分量抵消、哪些相加。

<details>
<summary>参考答案与关联</summary>

沿顶角A的平分线翻折，B与C互换，D与E互换，所以CD与BE等长。两力关于该轴镜面对称，垂直于轴的分量等大反向而抵消，沿轴的分量同向相加，合力沿轴朝向A所在的一侧。

先由两腰的中点在镜面下互换确定两条中线的方向对应，再逐轴检查等大力的分量，能避免误判两力整体抵消。

`math.bnu-eight-lower-medians` → `physics.check-which-force-components-cancel-when-mirror-charge-magnitudes-change`

</details>

## 96. 地理 → 数学 · 借公共解集的两端还原参数

工业图把产量x万吨分级。甲图某级为a≤x＜90，乙图某级为20≤x＜b。同属这两级的完整区间是40≤x＜65。求a、b，并判断65万吨能否算入两级重叠部分。

<details>
<summary>参考答案与关联</summary>

下端点为a与20中较大的数，等于40，所以a＝40。上端点为90与b中较小的数，等于65，所以b＝65。乙级不含65，重叠部分也不含65。

从工业地图图例读准分级边界是否包含端点，才能用区间交集的左右两端分别恢复缺失的分级参数。

`geography.industry-scale` → `math.bnu-eight-lower-recover`

</details>

## 97. 语文 → 数学 · 由不变的公共解集反推参数上界

展品征集原文写“纸条长度x厘米，12≤x＜20，且x必须大于a厘米”。转述稿只留“12≤x＜20”。若长度可取实数，求转述不改变合格范围时a的全部可能值，并说明a＝12时能否这样删。

<details>
<summary>参考答案与关联</summary>

必须让最短的12厘米纸条也满足x大于a，所以a＜12。这个条件也保证其余合格长度全部满足原限制。a＝12时原文不收12厘米，转述却收，不能删。

检查转述省略的条件会不会改变最短合格长度，可以把语言中的限制词转成参数的严格上界。

`chinese.spoken-summary-retain-terms` → `math.bnu-eight-lower-weaker`

</details>

## 98. 数学 → 物理 · 沿同一回路累加串联各段电压并定位漏量

同一串联回路按顺序有三段，电压分别为x、y、z伏。测得全程12伏，后两段合计9伏，末段5伏。依次消去x、y后，按反向次序回代。若有人只把首末两段相加，会漏掉多少伏？

<details>
<summary>参考答案与关联</summary>

保留全程式x＋y＋z＝12，不含x的后段式为y＋z＝9，再只看末段得z＝5。反向回代得y＝9−5＝4，x＝12−4−5＝3。首末两段合计8伏，比全程少中段的4伏。

把串联回路中逐渐收窄的测量范围写成只剩末段未知量的方程组，再倒序回代能定位总电压核算中漏掉的区段。

`math.bnu-eight-upper-backsolve` → `physics.sum-series-voltage-drops-along-a-specified-path`

</details>

## 99. 道德与法治 → 数学 · 按选拔目标区分突破高度和稳定达标

跳高选拔记录为甲三次150、162、147厘米，乙三次155、156、155厘米。请把“甲跳过162厘米”“三次均达到154厘米才算稳定达标”分入事实栏和评价依据栏。按冲击最高成绩与稳定达标两种目标，分别推荐谁？

<details>
<summary>参考答案与关联</summary>

甲跳过162厘米是事实，三次都达154厘米是评价依据。冲击最高成绩选甲，162高于156。稳定达标选乙，乙最低155，甲有两次低于154。

把成绩记录和评价标准分栏，可以在同一组选拔数据上区分单次突破能力与持续达到门槛的表现。

`civics.property-case-source-check` → `math.bnu-eight-upper-cutoff-goal`

</details>

## 100. 数学 → 物理 · 由速度图像的有向面积求位移

小车从t＝0到t＝5秒的速度为v＝6−2t米每秒。先求速度直线与两轴交点及它和坐标轴围成的面积，再用有向面积求全程位移和路程。

<details>
<summary>参考答案与关联</summary>

交点是(0,6)和(3,0)，围成三角形面积为3×6÷2＝9，对应正向位移9米。第5秒末速度为−4米每秒，轴下方面积为2×4÷2＝4。总位移9−4＝5米，路程9＋4＝13米。

从直线截距定位速度变号的时刻，能把坐标轴围出的面积和反向运动的面积分开，再分别求位移与路程。

`math.bnu-eight-upper-intercept` → `physics.velocity-graph-signed-area`

</details>

## 101. 数学 → 物理 · 用对称绳的竖直分量判断绳角与拉力

两根长5米的轻绳从同高、相距6米的两端点对称悬住重80牛的物体，静止时物体视作一点。以端点连线中点为原点，向右向上为正，求物体坐标和每根绳的拉力。若端点间距扩大到8米，拉力怎样变？

<details>
<summary>参考答案与关联</summary>

端点为(−3,0)、(3,0)，悬点在纵轴负半轴，高差√(25−9)＝4米，坐标(0,−4)。水平分量抵消，2T×4/5＝80，得T＝50牛。间距8米时高差3米，得T＝200/3牛，拉力增大。

以等腰三角形底边中点建系可直接读出绳的竖直投影，进而说明绳长不变时增大间距为何会增加拉力。

`math.bnu-eight-upper-midpoint` → `physics.infer-tensions-in-a-symmetric-hanging-assembly-and-test-angle-limits`

</details>

## 102. 数学 → 地理 · 在模拟总体规划底图上核对三条控制线和候选地块

模拟规划图沿直线按千米标位置x。候选段为0≤x≤10。按题设先限在城镇开发边界内的2≤x≤9，再排除生态保护红线区4≤x≤5和永久基本农田保护红线区8≤x≤10。逐步写出余下位置，说明x＝5和x＝8能否保留。

<details>
<summary>参考答案与关联</summary>

先剩2≤x≤9。排除第一处后剩2≤x＜4或5＜x≤9。再排除第二处后剩2≤x＜4或5＜x＜8。5和8都落在题设排除区的边界上，不能保留。

将规划底图中的限入和排除条件依次化为集合的交与差，有助于看清每条控制线怎样改变候选位置和端点。

`math.bnu-eight-upper-refine` → `geography.development-boundary-and-protection-lines-screening-parcels`

</details>

## 103. 数学 → 物理 · 用同向通过和多周期计时减小单摆的触发误差

同一摆在相同小振幅下，每次从向右经过最低点开始，数到第10次再次向右经过最低点为止。三次总用时为19.7、20.0、20.3秒。求三次单周期估计的均值、方差和标准差，方差除以3。为何方向也要一致？

<details>
<summary>参考答案与关联</summary>

同向再次通过才算一个整周期，反向通过只过半周期。三次各计10个周期，单周期为1.97、2.00、2.03秒。均值2.00秒，离差平方和0.0018秒²，方差0.0006秒²，标准差约0.0245秒。

先统一摆的同向计时和整周期个数，再统计单周期估计的离散程度，才能区分方差的平方单位与标准差的时间单位。

`math.bnu-eight-upper-variance-units` → `physics.measure-a-pendulums-period-over-counted-same-direction-crossings`

</details>

## 104. 地理 → 数学 · 由同角的补角相等推得对顶角相等

风向示意图中东北风沿东北到西南的直线吹，另一条直线为南北线。东北来向与正北成45°。飘带顺风飘向哪里？请用同角的补角相等证明飘带方向与正南的夹角也是45°。

<details>
<summary>参考答案与关联</summary>

东北风从东北吹来，飘带指向西南。正北与西南的夹角为135°，东北与正北的夹角、正南与西南的夹角都与它互补，故这两个对顶角相等，都是45°。

先按风名确定来向和去向是两条相反射线，再利用对顶角的共同补角核查移动方向与南北线的夹角。

`geography.pep-seven-upper-wind-source` → `math.bnu-eight-upper-vertical-proof`

</details>

## 105. 语文 → 数学 · 遇到外角平分线时分清被平分的角和延长线形成的角

请把下面的画角任务改成同伴能照做并自查的说明。三角形ABC中A角40°、B角60°。把AB越过B延至D，平分外角CBD，平分线交AC延长线于E。求角CEB，用三角形BCE的外角关系验图。

<details>
<summary>参考答案与关联</summary>

备好直尺和量角器，先按给定两角画三角形，再沿A到B的方向延长至D。外角CBD为120°，从BC朝BD量60°作BE，交AC越过C的延长线于E。角BCA为80°，是三角形BCE的外角，等于60°加角CEB，所以验图时角CEB应为20°。

把延长方向、量角起边和验图角度写成有次序的说明，能避免把内角当成外角平分，或认错小三角形的外角。

`chinese.write-reproducible-instructions-with-checkable-results` → `math.combine-an-exterior-angle-bisector-and-the-extended-opposite-side-in-angle-chasing`

</details>

## 106. 道德与法治 → 数学 · 用平方差比较两次涨价率之和相同的两次调价

同款商品原价100元。甲店两次各涨10%，周四到货。乙店先涨5%再涨15%，周六到货。两店都包邮，周五前必须收到。用平方差比较总价，再结合日期选店。

<details>
<summary>参考答案与关联</summary>

甲店周四到，价格100×1.1²＝121元。乙店周六到，价格100×(1.1−0.05)(1.1＋0.05)＝121−0.25＝120.75元。乙便宜0.25元但来不及，应选甲。

把两次涨幅相对平均涨幅的偏差写成相反数，能用平方差核算实际总价，再和到货期限一起判断购物方案。

`civics.compare-online-orders-with-deadline` → `math.compare-successive-markups-with-equal-average-rates`

</details>

## 107. 数学 → 物理 · 追踪直径误差怎样经面积平方传到电阻率

某圆导线的直径基准值为0.25毫米，误录为0.35毫米。用(10n＋5)²推出末位为5的正整数平方算法，算出两个直径平方。若电阻和长度都正确，按电阻率等于电阻乘截面积再除以长度计算，结果偏大百分之几？

<details>
<summary>参考答案与关联</summary>

展开得100n(n＋1)＋25，即前段写n(n＋1)，末两位写25。25²＝625，35²＝1225。直径各除100，平方各除10000，得0.0625和0.1225平方毫米。面积和电阻率同乘1225/625＝1.96，故偏大96%，超过直径本身的40%偏差。

保留整数平方末两位并还原小数位值，能准确追踪直径误差经截面积平方关系传入电阻率的放大幅度。

`math.derive-and-use-square-pattern-for-integers-ending-in-five` → `physics.propagate-a-wire-diameter-bias-through-area-and-resistivity`

</details>

## 108. 地理 → 数学 · 在长宽比不变的前提下写两个等值比，用开平方得到正的比例

矩形场地长200米，沿两条长边中点的连线切开，分成两个相同的小矩形。小矩形旋转后与原场地长宽比相同。求原长宽比及其倒数。图框长21厘米、宽14厘米，按长对长放置，在1∶1000和1∶1250中选能完整放下的最大比例尺。

<details>
<summary>参考答案与关联</summary>

设宽w米，200/w＝w/100，故w＝100√2米。长宽比√2约1.414，倒数√2/2约0.707，乘积约1。按1∶1000绘制约20厘米乘14.14厘米，宽超框。按1∶1250约16厘米乘11.31厘米，两边都放得下，选后者。

用对半分割前后的相同比值求出未知宽度，再把长宽同时按比例换算，能发现只核对长边会遗漏的超框问题。

`geography.choose-the-most-detailed-scale-that-fits-two-paper-dimensions` → `math.derive-the-golden-rectangle-ratio-from-removing-a-square-and-preserving-shape`

</details>

## 109. 数学 → 物理 · 把端点位移与沿途路程分开，并检查坐标方向

沿东西直路向东取正，钟表以中午为零时刻。小车在−2至3分钟内的位置满足y＝2x−2，x为相对中午的分钟数，y以米计。按两轴交点划分图线所在象限，再求全程位移和路程。

<details>
<summary>参考答案与关联</summary>

交点为(0,−2)、(1,0)。x为负时在第三象限，0＜x＜1时在第四象限，x＞1时在第一象限，轴上两点不属任何象限。位置从−6米增至4米，位移向东10米，路程10米。经过原点位置并未掉头。

把时间正负和位置正负分开看，可以从图线跨越坐标轴的过程区分位置变号与运动反向，进而核对位移和路程。

`math.determine-affine-line-quadrants-using-signs-and-axis-crossings` → `physics.compare-signed-displacement-and-path-length-after-a-direction-change`

</details>

## 110. 语文 → 数学 · 核对候选方案的组数与约束，解释单纯细分为何会降低组内平方差

给活动记录1、3、7、9画分组流程，要求按大小连续分两组，每组至少两项，再比较组内离差平方和。有人提出甲分为(1,3)(7,9)，乙分为(1)(3)(7,9)，丙分为(1)(3,7,9)。写出判断分支，说明为何不能直接选误差小的乙。

<details>
<summary>参考答案与关联</summary>

先查恰为两组，否则退回，乙不合格。再查每组至少两项，否则退回，丙不合格。甲两组均值为2和8，合计平方和4。乙把前组拆为两个单项组，各自离差归零，合计降至2，但多用了一组。

把组数和最低容量放在评分之前作为流程分支，能避免因细分自动降低组内误差而选中不合格方案。

`chinese.show-an-observed-process-with-steps-and-a-branch` → `math.keep-the-number-of-groups-and-comparison-rules-fixed`

</details>

## 111. 数学 → 生物 · 比较纸面模拟的平均水平与波动

纸面种群模拟甲的五轮个体数为2、4、4、6、9，乙为4、4、5、5、5。甲删去一次最高和一次最低后，重算均值及方差。乙同样处理后比较两组平均水平和波动。方差都除以保留的数据个数。

<details>
<summary>参考答案与关联</summary>

甲剩4、4、6，均值14/3，方差为(4/9＋4/9＋16/9)÷3＝8/9。乙只删一个4和一个5，剩4、5、5，均值14/3，方差2/9。两组处理后均值相等，乙波动较小。这个比较只针对各自留下的三轮。

按同一删值规则重新确定模拟记录和均值，能避免把重复极值全部删掉，也能在平均水平相同的情况下比较波动。

`math.recompute-mean-and-variance-after-trimming-one-extreme-at-each-end` → `biology.sample-repeat-spread`

</details>

## 112. 语文 → 数学 · 从全等角中扣掉实际重叠的角验证剩余角相等

图中从O引出的射线按同一转向依次为OA、OB、OC、OD，都在同一平角内。两全等三角形的对应角AOC和BOD均为70°，角BOC为25°。有人写“扣去那个角，两侧就一样了”。请保留必要条件，把这句话改成可核验的简短说明并算出两侧角度。

<details>
<summary>参考答案与关联</summary>

按射线顺序，两个70°的对应角共同覆盖的是角BOC。各减去角BOC的25°，分别剩角AOB和角COD，均为45°。

精简说明时用具体射线和角名替换模糊指代，可以准确标出两个全等对应角共同覆盖的部分，避免扣错角。

`chinese.shorten-a-technical-account-without-dropping-verifiable-conditions` → `math.remove-the-same-overlapping-angle-from-two-congruent-corner-angles`

</details>

## 113. 地理 → 数学 · 将同一长度用两种方式表示，构造平方等式消去同类平方项

剖面图上A、B两点海拔均为100米，相距6米，C在B正上方。测得斜段AC的米数恰好等于C相对海拔98米的标志点的高度米数。设BC长h米，求h和C的海拔，再核对两种长度。

<details>
<summary>参考答案与关联</summary>

C海拔为100＋h米，相对标志点高h＋2米，所以AC＝h＋2米。勾股关系给出(h＋2)²＝h²＋36，消去h²后4h＝32，得h＝8。C海拔108米，斜长√(36＋64)＝10米，与108−98＝10相符。

用同一海拔基准把斜段给定的长度条件换成相对高度表达式，可以与直角三角形的另一种表示联立并消去平方项。

`geography.relative-elevation-from-common-sea-level-datum` → `math.solve-an-unknown-break-height-or-water-depth-by-cancelling-squared-terms`

</details>

## 114. 地理 → 数学 · 把未知角写成同一个变量的多项式，代入角和并检查各角小于平角

凸四边形地块ABCD按顺时针描边，内角依次为x、x＋20°、2x、2x−20°。求各角。图上北箭头向右，AB也向右，沿AB到B后转向BC需顺时针转多少度，BC大致指向哪个地理方向？

<details>
<summary>参考答案与关联</summary>

四内角和360°给出6x＝360°，x＝60°。各角为60°、80°、120°、100°，都在0°与180°之间。B点转角为180°−80°＝100°。AB指北，顺时针转100°后BC指向东偏南10°。

先用凸四边形内角和核查每个角的范围，再把内角换成转向角，才能随地图指向标确定下一段边的真实方位。

`geography.gded7-upper-rotate` → `math.solve-quadrilateral-angles-from-a-shared-variable-and-check-convexity`

</details>

## 115. 英语 → 数学 · 把因式代值后排序，并由因式间的固定差恢复缺项

英语展览清单规定“List the three factor values from smallest to largest.” 将x³−4x分解成三个首项系数为1的一次因式，代入x＝7，填写first、second、third。另一张同规则清单只剩“third — 14”，恢复前两项和x。

<details>
<summary>参考答案与关联</summary>

分解为(x−2)x(x＋2)，所以first为5、second为7、third为9。三项依次差2，third代表最大因式值x＋2，不是总量。若它为14，则second为12，first为10，x＝12。

按英文序数定位从小到大排列的因式值，能在反推缺项时用固定差锁定指定位置，而不把第三项当成三项总和。

`english.written-ordinal-rank-and-sequence` → `math.sort-evaluated-polynomial-factors-and-use-their-differences-to-recover-a-missing-value`

</details>

## 116. 数学 → 物理 · 由波阵面定波线，再沿界面法线核对反射方向

平面上两条反射边界为x＝0和x＝6。波线从A(2,1)出发，先碰左界再碰右界，最后到B(4,6)。将A、B分别向各自接触的边界作镜像，求两个反射点和最短折线长，并说明反射角如何核对。

<details>
<summary>参考答案与关联</summary>

镜像为(−2,1)和(8,6)，连线斜率1/2，依次交左界于(0,2)、右界于(6,5)，次序符合要求。首尾反射段等长展开成直线，最短总长√(10²＋5²)＝5√5。波线垂直波阵面，两界法线均水平，每次反射前后波线斜率绝对值都是1/2，与法线夹角相等。

按反射次序展开两段折线并检查交点顺序，能把波线方向与相对界面法线的等角条件逐次核对。

`math.unfold-two-ordered-boundary-contacts-and-check-crossing-order` → `physics.recover-wave-rays-and-their-mirror-from-a-pictured-wave-front-and-normal`

</details>

## 117. 数学 → 物理 · 用电压相同与支路电流和求并联等效电阻

两电阻分别为(x−1)欧和(x＋1)欧，x＞1，先并联再串联1欧。利用并联支路电压相同、总电流等于支路电流和，写出总电阻，化简后减去x/2欧。为何不能把x＝1代入原计算？

<details>
<summary>参考答案与关联</summary>

并联块电导为1/(x−1)＋1/(x＋1)＝2x/(x²−1)，取倒数得(x²−1)/(2x)欧。所求差为1＋(x²−1)/(2x)−x/2＝1−1/(2x)欧。原式要求x不为±1且电导和非零，即还须排除0。题设x＞1均满足，x＝1会使第一项分母为零。

从同压分流得到倒数和，再按括号、取倒数、加减的顺序处理，能在约分后保留各支路最初的取值限制。

`math.use-parentheses-and-operations-order-in-mixed-rational-expressions` → `physics.parallel-resistance-equivalent`

</details>

## 118. 英语 → 数学 · 把不同砖型的接点角相加，检查邻接边配套及局部图案能否继续扩展

展签写“Mei made this pattern for a harvest fair. To her, it means sharing.” 图案用边长相同的正三角形和正方形铺成，一处有三个三角和两个方角。另一处已围了三个方角和一个三角。转述图案寓意的来源和场合，再判断能否按现状无缝延伸。

<details>
<summary>参考答案与关联</summary>

据展签，梅为丰收集市制作图案，分享是她赋予的寓意。第一处3×60°＋2×90°＝360°，边长也相配。另一处已用330°，余下30°放不下任一种整砖。因此按边对边、不裁切的方式不能延伸，更不能由一个接点推断全图。

先区分展签给出的作者解释与图案本身的结构证据，再逐处验边验角，能避免把作品寓意或单个示范点当作全图可铺的证明。

`english.use-craft-description-with-symbolic-meaning-and-its-source` → `math.verify-mixed-polygon-tile-junctions-before-claiming-a-global-tiling`

</details>

## 119. 地理 → 数学 · 由角内一点到两边等距反推它位于角平分线

村庄规划图中，两条直路在O处形成小于180°的夹角，拟设站点P在角内。图上P到两条路的垂足M、N都落在路段内，且PM＝PN。证明OP平分该角，再提出两个能带到现场核实的问题。

<details>
<summary>参考答案与关联</summary>

直角三角形OMP和ONP有公共斜边OP，直角边PM与PN等长，由斜边直角边判定全等，故角MOP等于角PON。现场可问“两个垂足是否都落在实际路段内”“实测两段垂直距离是否相等”。

把规划图上的等距标记转成现场能复测的垂线段，可以核查角平分线证明所需的内部位置和等距条件。

`geography.village-plan` → `math.angle-interior-equidistant-point-implies-internal-bisector`

</details>

## 120. 数学 → 物理 · 用垂直投影面积计算匀强磁场的磁通

四块直角边为1和2厘米的三角片加一块边长1厘米的正方片拼成方形线框围出的区域。外框相邻两边位移为(2,1)、(−1,2)厘米，另两边与它们分别反向等长。四块三角片以斜边贴外框、直角朝内，依次同向旋转90°。核验拼图，再求0.4特斯拉匀强磁场与框面法线成60°时的磁通量。

<details>
<summary>参考答案与关联</summary>

总面积4×1＋1＝5平方厘米，目标边长√5厘米。外框四边均长√5且相邻方向互相垂直。相邻片从外框同一顶点伸出的长短直角边在同一射线上重合1厘米，长度差1，中央余下边长1的正方形，恰由正方片补齐。面积为0.0005平方米，磁通量为0.4×0.0005×cos60°＝0.0001韦伯。

用方格跨度、拼片边界和面积守恒确认线框围成的面积，才能正确换算为平方米并取垂直磁场方向的投影。

`math.audit-an-equal-area-square-dissection-using-grid-steps-and-area-conservation` → `physics.magnetic-flux-oriented-area`

</details>

## 121. 数学 → 物理 · 认准界面法线和来光介质，再用折射定律计算

光线从空气射到平直界面的O点。作图时以O为圆心，在界面上截得A、B，再分别以A、B为圆心用相同且大于AB一半的半径画弧，交于界面外的P。为什么OP可作法线？若入射线与界面成30°，空气折射率取1，第二介质折射率为√3，求折射角。

<details>
<summary>参考答案与关联</summary>

OA＝OB且PA＝PB，O、P都在AB的垂直平分线上，所以OP垂直界面。入射角相对法线为60°。由sin60°＝√3 sin r，得sin r＝1/2，折射角为30°，折射线偏向法线。

用同一圆弧的两个截点和等半径交弧确定界面垂线，可以把与界面的夹角换成折射定律真正使用的法线角。

`math.bnu-eight-lower-chord` → `physics.identify-interface-normals-and-use-snell-ratios-with-the-right-incidence-order`

</details>

## 122. 数学 → 物理 · 用路程差占整波长的份数判断干涉明暗

同一均匀介质中，A、B是同频同相的相干点光源，偏振相同。不同两点P、Q满足PA＝PB、QA＝QB。在连线所在平面内，为什么整条直线PQ上的点都等距？这里干涉增强还是减弱？其他地方路程差恰好一个波长时呢？

<details>
<summary>参考答案与关联</summary>

P、Q都在AB的垂直平分线上，两点确定唯一直线，所以PQ就是该中垂线，其上任一点到两源等距。路程差为0，是波长的零倍，干涉增强。差一个波长也增强，因此不能从增强反推一定等距。

从两个等距点恢复整条中垂线能找出零路程差的位置，再比较非零整数倍波长的情况可以辨明亮纹与等距的关系。

`math.bnu-eight-lower-converse-mid` → `physics.coherent-path-integer-half`

</details>

## 123. 地理 → 数学 · 判断两块等边拼片的外轮廓

校园图上两块边长2厘米的等边三角形绿地沿一整条边拼接，第三个顶点分居公共边两侧。外轮廓是什么图形？比例尺1∶500，先换算外轮廓的底与相应高，再求绿地实地面积。

<details>
<summary>参考答案与关联</summary>

公共边成为内部线段，外轮廓四边都长2厘米，内角交替为60°和120°，所以是菱形。图上以一条外边为底，高为√(2²−1²)＝√3厘米。实地底10米、高5√3米，面积为50√3平方米。

从等边拼片识别菱形外边和垂直高度，能在按比例尺换算两条长度时避开把斜边当高的面积错误。

`geography.convert-both-map-dimensions-before-estimating-campus-green-area` → `math.bnu-eight-lower-diamonds`

</details>

## 124. 数学 → 物理 · 从力的作用线确定力臂

支点P在两条力作用线构成的角的平分线上。P到第一条线的垂线段长3厘米，P到该线上施力点的斜线段长5厘米。另一力的作用线为第二条线。两力的力臂各是多少？

<details>
<summary>参考答案与关联</summary>

两力臂均为3厘米。力臂是支点到作用线的垂距，角平分线上的点到两边等距。5厘米连到施力点却没有垂直，不能当作力臂。

用角平分线的等距性质找出两段垂线，把施力点与支点的连线同实际力臂区分开。

`math.bnu-eight-lower-distance` → `physics.suke9-upper-perpendicular-arm`

</details>

## 125. 生物 → 数学 · 把角平分线上的等距转为面积比

校园两条小径交于O，P在夹角平分线上，A、B分居两条射线，OA为4米，OB为6米。两组三角样地OAP、OBP同日各观察十分钟，分别数到8株和12株同种草。哪块单位面积株数更多？

<details>
<summary>参考答案与关联</summary>

P到两条底边所在直线的高相等，面积比为4比6即2比3，株数比也为2比3，单位面积株数相等。比较还应保持观察对象与计数规则一致。

把观察总数除以可比的取样面积，利用角平分线保证等高，避免把样地大小误认为分布差异。

`biology.survey-comparable-campus-count` → `math.bnu-eight-lower-heights`

</details>

## 126. 道德与法治 → 数学 · 用交点划分两种费用的高低

印刷社甲收20元制版费再收每份2元，乙免制版费每份3元。相同质量、不限份数。多少份时同价？班级需印24份，预算70元，能选哪家？

<details>
<summary>参考答案与关联</summary>

20加2x等于3x得x为20。少于20份乙便宜，超过20份甲便宜。24份时甲68元，乙72元，只有甲符合预算。

把固定费用和按份计费都计入消费方案，从交点两边的价格关系筛出满足实际需求和预算的选项。

`civics.budget-for-need-before-promotion` → `math.bnu-eight-lower-ordering`

</details>

## 127. 数学 → 物理 · 沿平行界面逐层判断光线向法线靠近或远离

透明板截面中A、O、C与B、O、D分别依次共线，AO等于CO，BO等于DO，两线交于O。证明界面AB与CD平行。光从空气斜入玻璃再经另一界面回到空气，折射方向怎样变化？

<details>
<summary>参考答案与关联</summary>

两对边及夹角即对顶角分别相等，三角形AOB与COD全等。角BAO等于角DCO，内错角相等故AB与CD平行。光入玻璃向法线偏，出玻璃离法线偏，两法线平行且外侧介质相同，出射方向恢复，位置可侧移。

先证明界面平行，才能用平行法线核对两次折射的角度关系。

`math.bnu-eight-lower-parallel-test` → `physics.trace-the-direction-of-refraction-across-a-stack-of-parallel-layers`

</details>

## 128. 数学 → 物理 · 用沿位移的恒力分量判断做功大小和正负

小车向右移动x米，x为正。同时受水平向左4牛阻力和水平向右6牛拉力。要使阻力做功不低于负12焦且拉力做功至少12焦，x在什么范围？

<details>
<summary>参考答案与关联</summary>

阻力功为负4x焦，负4x不小于负12，两边除以负4后得x不大于3。拉力功为6x焦，6x不小于12得x不小于2，故2至3米含端点。

按力与位移的相对方向给功写出符号，再由系数正负判断求位移范围时是否反向。

`math.bnu-eight-lower-quotient` → `physics.calculate-signed-work-from-a-constant-force-component-along-displacement`

</details>

## 129. 数学 → 化学 · 用正六边形的旋转核对苯环标记位置是否等价

苯环简化为正多边形，每个内角120°。先求边数。将顶点顺时针连续编号，标记对1、3与标记对4、6能否只靠绕中心旋转重合？

<details>
<summary>参考答案与关联</summary>

外角60°，360°除以60°得6条边。每个顶点前进三格即旋转180°，1到4、3到6，两组标记位置等价。

由环上内角求每次转过一个位置的角度，再逐一追踪两个标记检验位置等价。

`math.bnu-eight-lower-regular` → `chemistry.pep-organic-ring-turn`

</details>

## 130. 数学 → 物理 · 按能量流向给热量与功标记正负

约定传入热量和外界对系统做功为正。甲乙系统分别向外做功3焦和5焦，又各吸热8焦。比较向外做功的大小、带符号的功和内能增量的次序。

<details>
<summary>参考答案与关联</summary>

向外做功量甲小于乙。改记外界对系统做功，两数同乘负1，负3大于负5。再同加8，增量甲5焦仍大于乙3焦。

由能量流向确定记账符号，分清改换正负约定和加入相同热量对比较顺序的不同作用。

`math.bnu-eight-lower-rules` → `physics.thermodynamic-first-law-signs`

</details>

## 131. 数学 → 物理 · 用矢量夹角和三角界核对合力大小

两共点力及合力用同一比例画成首尾连接的力三角形，以两分力和合力代表线段为边的正方形面积分别为9、16、25平方厘米。每厘米代表2牛。两分力垂直吗？合力合理吗？

<details>
<summary>参考答案与关联</summary>

9加16等于25，由勾股逆定理知两分力代表线段垂直，平移后仍垂直。分力为6牛和8牛，合力为10牛，符合垂直合成且在2牛至14牛之间。

把按相同比例绘制的力矢量长度还原为正方形面积的平方根，核查分力夹角与合力范围。

`math.bnu-eight-lower-squares` → `physics.bound-and-solve-a-resultant-from-vector-angle-and-component-information`

</details>

## 132. 数学 → 地理 · 用服务门槛、顾客出行范围和竞争解释服务网点布局

社区维修点每月固定成本900元，每单耗材10元、收费25元。甲址直线半径内有90户，但按道路可达且有需求的仅56户，乙址对应有70户。每户每月一单，哪个点能超过收支平衡门槛？

<details>
<summary>参考答案与关联</summary>

收入25x与成本900加10x在60单相交。甲按56单亏60元，乙按70单盈150元。只有乙超过门槛，不能把直线范围内全部住户当成顾客。

先由成本线和收入线确定最低客流，再用实际道路可达的需求判断服务网点位置。

`math.bnu-eight-upper-break` → `geography.consumer-service-threshold-range-and-catchments`

</details>

## 133. 英语 → 数学 · 以矩形中心为原点标顶点

英文校园图北箭头直指纸面上方，矩形操场东西长80米、南北宽40米。以中心为原点，向东为横轴正向，向北为纵轴正向。按 Start at the northwest corner and go clockwise. 写出四个顶点的坐标。

<details>
<summary>参考答案与关联</summary>

东西半长40米，南北半宽20米。由西北顺时针依次为西北（−40，20）、东北（40，20）、东南（40，−20）、西南（−40，−20）。

先依据英文起点和旋转方向排好方位，再由中心到各边的距离确定坐标的数值与符号。

`english.apply-clockwise-cardinal-order-with-a-labelled-start` → `math.bnu-eight-upper-corners`

</details>

## 134. 数学 → 英语 · 为英语作品配图写能定位对象和证据的说明

八班一分钟跳绳次数的最小值、下四分位数、中位数、上四分位数、最大值依次为60、85、100、115、150。竖直箱线图按最小值和最大值画须端。标出箱体和中线，并用英文图注写明对象、范围和一个可见特征。

<details>
<summary>参考答案与关联</summary>

下须端60，上须端150，箱底85，箱顶115，中间横线100。可写 Class 8 recorded 60 to 150 jumps in one minute. The median was 100 jumps. 图注保留时间、单位和中线信息。

把五个数逐一对应到竖轴上的图形部位，再从可定位的中线与须端提取英文说明的证据。

`math.bnu-eight-upper-labelled-box` → `english.write-image-caption-title-scope-and-visual-evidence`

</details>

## 135. 数学 → 物理 · 用垂直投影面积计算匀强磁场的磁通

方格纸上正方形线圈的一边从（1，1）到（4，5），每格边长1厘米。匀强磁场为0.2特斯拉，初始方向与选定的线圈法线同向。求磁通量，再将线圈绕一条边翻转180°，原选定法线随之翻转，磁通量如何变化？

<details>
<summary>参考答案与关联</summary>

边长平方为3²加4²等于25，面积25平方厘米即0.0025平方米。初始磁通量为0.0005韦伯，翻转后法线与磁场反向，磁通量为负0.0005韦伯。

用斜边的格点位移直接求正方形面积，换算后再按法线方向确定磁通量符号。

`math.bnu-eight-upper-lattice` → `physics.magnetic-flux-oriented-area`

</details>

## 136. 数学 → 化学 · 区分电池逐台平均时长与容量均值之比

四台储能设备按满功率放电至耗尽的续航时长分组，2至4小时组有3台各1千瓦，6至8小时组有1台3千瓦。按组中值估算逐台平均时长和总可用电量除以总功率的值。

<details>
<summary>参考答案与关联</summary>

组中值为3和7小时。逐台平均为（3×3加7）除以4等于4小时。总电量估为3×1×3加3×7即30千瓦时，总功率6千瓦，相除为5小时。后者给高功率设备更大权重。

先用组中值代替每台未知的实际时长，再区分按台数和按功率加权的两种统计口径。

`math.bnu-eight-upper-lifetime-midpoint` → `chemistry.distinguish-average-battery-duration-from-the-ratio-of-capacity-means`

</details>

## 137. 英语 → 数学 · 按规定次序解读票面数对

剧场票面注明 Each pair gives the row first and the seat second. 小队依登记顺序拿到（2，5）、（5，2）、（2，6）。The second guest 是谁的座位？若交换数对中的两个数，会误认成第几位的票？

<details>
<summary>参考答案与关联</summary>

second 指登记清单第二位，对应（5，2），即第5排第2座。若颠倒成（2，5）就会误认成第一位的票。

先区分英文序数词指清单位置还是字段次序，再按票面约定读取两个坐标。

`english.written-ordinal-rank-and-sequence` → `math.bnu-eight-upper-order`

</details>

## 138. 语文 → 数学 · 将三边半圆化为同一倍数的平方

展板表格列出直角三角形三边长度为6、8、10厘米，各以一边为直径画半圆。有人读表说“最长边的半圆面积比另两个之和大”。请带上单位和比较对象改写结论。

<details>
<summary>参考答案与关联</summary>

以直径d画半圆，面积为πd²除以8。三项依次为4.5π、8π、12.5π平方厘米。就表中这个三角形而言，以10厘米边为直径的半圆面积等于另外两个半圆面积之和。

统一表格中的直径和面积单位，再把比较结果写成保留对象、数值与范围的结论。

`chinese.information-table-summary` → `math.bnu-eight-upper-semicircle`

</details>

## 139. 数学 → 语文 · 把研究兴趣变成可取证的小问题和计划

本周一至周五，两支朗读队每天各完成一次同难度练习，计时单位为秒。甲记录为58、60、62、59、61，乙为50、60、70、55、65。各提出一个关于典型用时和波动的问题，并限定结论。

<details>
<summary>参考答案与关联</summary>

可问“本周哪队日均用时较短”“哪队本周用时极差较小”。两队平均都为60秒，极差甲4秒、乙20秒。依据本周五次记录，甲按极差看更稳定，不能推及整个学期。

把笼统的队伍表现拆成两个可取证的研究问题，明确观察时段、统计量和证据边界。

`math.bnu-eight-upper-team-centres` → `chinese.plan-a-small-inquiry-from-question-to-check`

</details>

## 140. 数学 → 英语 · 按用途和场地条件比较两份英语建筑方案

阅览室有20块面积各1平方米的地板，要求全部无缝拼成一片。甲案写 A square with a whole-number side length in metres. 乙案写 A four-by-five-metre rectangle. 房间净空4米乘5米，出入口在外侧。哪案面积和尺寸可行？还需核实什么？

<details>
<summary>参考答案与关联</summary>

4²为16，5²为25，20在两者之间，正方形边长不可能是整数米。乙案面积20平方米且两边吻合。仍要核实地板形状、拼接方式以及摆放书架后能否保留通道。

从英文方案抽取整米边长和场地限制，先排除不可能的尺寸，再区分面积合格与使用条件齐备。

`math.bnu-eight-upper-tiles` → `english.compare-building-proposals-by-use-and-site-constraints`

</details>

## 141. 数学 → 物理 · 在模拟欧姆挡识别反向非等距刻度与倍率

异形计时容器0、1、2、3分钟的水位依次为0、4、7、9厘米。应怎样标刻？若第4分钟又读到7厘米，还能凭这个水位确定时间吗？另有模拟欧姆表从左到右标20、10、5、0，调零后用×10挡指在5，读多少？

<details>
<summary>参考答案与关联</summary>

按0、4、7、9厘米分别标0至3分钟，间距为4、3、2厘米。若7厘米重复出现，就可能是第2或第4分钟。电阻表从右端零欧读起，5乘10为50欧，换挡须重新调零。

从校准记录建立位置与读数的对应，读反向非等距表盘时也要先找零点、标值和倍率。

`math.calibrate-nonuniform-water-height-marks-against-time` → `physics.read-an-analog-ohmmeter-scale-with-range-multiplier-and-rezeroing`

</details>

## 142. 数学 → 语文 · 用辩论材料区分必要条件和充分条件，判断反驳是否成立

两圆心相距8厘米，圆规开口同为r。甲说“两个整圆有两个交点的充要条件是r大于4厘米”。乙以开口恰为4厘米时只有一个交点反驳。乙成功了吗？

<details>
<summary>参考答案与关联</summary>

没有。两个不同圆心的等半径圆有两个交点当且仅当2r大于8。r等于4时相切，条件与结论都不成立。要否定充分性须举出r大于4却没有两个交点的情形。

把辩论主张分成条件与结论，利用圆的相交界限核实反例能否否定其中一个方向。

`math.choose-a-compass-span-for-two-bisector-intersections` → `chinese.test-necessary-and-sufficient-claims-in-debate`

</details>

## 143. 地理 → 数学 · 把多个等距离要求写成轨迹并求符合限制的交点

校园底图上两栋楼入口A（−3，0）、B（3，0），两处水源C（0，0）、D（0，4），单位米。花箱中心要到两入口等距且到两水源等距。图中纵坐标从1至3米为通行带，南侧另有积水区。能按这些条件安放吗？

<details>
<summary>参考答案与关联</summary>

AB中垂线为横坐标0的直线，CD中垂线为纵坐标2的直线，唯一交点（0，2）落在通行带。即使排水良好也不能占道，应调整等距要求后重选。

把两条等距轨迹叠加在校园通行与排水图上，检验几何候选点是否满足实际限制。

`geography.campus-mapping-drainage-and-access-layout` → `math.choose-feasible-intersection-for-multiple-equal-distance-constraints`

</details>

## 144. 地理 → 数学 · 用一条对角线作两块三角形的公共底，另一条对角线合出两高，再反求一个尺寸

一块菱形绿地面积2400平方米，长对角线在比例尺1比1000的图上长8厘米。求短对角线的实长与图长，并解释面积公式中为何有二分之一。

<details>
<summary>参考答案与关联</summary>

长对角线实长80米。把它作公共底，两侧三角形的高之和是短对角线全长，所以短对角线长2×2400÷80即60米，图上长6厘米。

用同一比例尺在图上长度与实际长度间双向换算，确保两个三角形共用的底和合高采用同一单位。

`geography.map-scale` → `math.compute-rhombus-area-from-full-diagonals-and-recover-missing-dimensions`

</details>

## 145. 语文 → 数学 · 用垂线与斜边圆弧交点构造指定的直角三角形

写一段同桌能照做的尺规说明，以AB为6厘米直角边、AC为10厘米斜边，在AB上方作直角三角形。怎样自查？若AC只能取5厘米呢？

<details>
<summary>参考答案与关联</summary>

备好直尺、圆规和三角尺，画AB长6厘米，在B作AB的垂线。以A为圆心、10厘米为半径画弧，取垂线上方交点C，连接AC。检查角B为直角，BC应为8厘米。若半径5厘米，小于圆心到垂线的距离6厘米，作不成。

按作图依赖排列说明步骤，把圆心、取点侧和可行条件写清，让读者能独立复核成图。

`chinese.write-reproducible-instructions-with-checkable-results` → `math.construct-right-triangle-from-known-leg-and-hypotenuse`

</details>

## 146. 数学 → 语文 · 在自然语言论证中识别偷换概念

树形拼图以面积100的正方形为母块，第一代两块面积36和64，第二代分别分成9与27、16与48。相邻代按直角三角形三边上的正方形构成。第二代有两块重叠5个面积单位，无别的重叠。评论说“总面积保持，所以第二代覆盖100”。错在哪里？

<details>
<summary>参考答案与关联</summary>

36加64为100，9加27为36，16加48为64，各处分支符合勾股面积关系。第二代逐块相加仍为100，实际覆盖为95。评论把含重复计数的面积和换成了不重复的覆盖面积。

先分支核算名义面积，再为同一个总面积说法补上计数规则，找出推理中改变的含义。

`math.derive-nominal-generation-area-in-a-pythagorean-tree-construction` → `chinese.keep-one-referent-to-detect-equivocation`

</details>

## 147. 数学 → 英语 · 用 if 和 because 区分行动条件与已有原因

不等边三角形ABC和另一全等三角形贴在公共底AB两侧。记录证实A、B的对应点分别为B、A。补入 if 或 because 并说明变换。The fit is a half-turn ____ the endpoints were swapped. It would be a reflection ____ each endpoint stayed fixed.

<details>
<summary>参考答案与关联</summary>

第一空填because，第二空填if。已知端点互换，绕AB中点旋转180°把一个三角形送到另一个。若端点各自固定且第三点在另一侧，变换就是关于AB的轴对称。

区分实际记录和假设分支，再选择表示已有原因或待满足条件的连词。

`math.distinguish-reflection-and-half-turn-when-joining-congruent-triangles-at-a-side` → `english.compare-an-english-condition-with-a-stated-reason`

</details>

## 148. 数学 → 语文 · 用反例和证据不足处限定研究结论

调查卡甲记录菱形四边均为5厘米，内角依次为60°、120°、60°、120°。乙记录矩形长6厘米、宽4厘米。丙只量了四边都约5厘米。有人说“等边或等角只要满足一项就是正多边形”。请据卡片修订。

<details>
<summary>参考答案与关联</summary>

甲等边不等角，乙等角不等边，各自反驳一种单独条件。正多边形须各边相等且各内角相等。丙还缺角度数据，近似边长也不能证明严格相等，暂不判定。

把反驳主张的实测反例与未测条件分开，明确证据能否支持分类结论。

`math.distinguish-regular-polygons-from-equal-side-only-or-equal-angle-only-shapes` → `chinese.set-a-research-conclusion-beside-a-competing-explanation`

</details>

## 149. 数学 → 物理 · 用合力的总功解释动能变化

质量2千克的小车沿直线加速，初末速率分别为u、v米每秒。已知v加u为10，v减u为4。若牵引力做功50焦，只有阻力还做了功，求合力功和阻力功，不必先求两速率。

<details>
<summary>参考答案与关联</summary>

合力功等于动能增量，为质量的一半乘以速度平方差，即1×（v加u）×（v减u）等于40焦。阻力功为40减50等于负10焦。

把动能变化中的平方差改写为已知的和与差相乘，再按各力功的代数和求未知功。

`math.evaluate-by-factoring-to-match-a-given-sum-or-difference` → `physics.work-net-kinetic`

</details>

## 150. 数学 → 语文 · 核对影音转成文字时是否保留关键条件

视频中正方形ABCD边长8厘米，AB水平向右，AD竖直向上。折痕过A，将B折到纸内P，字幕只写“P离AB为4厘米”，漏掉画面中的“P在A右上方”。求角BAP和折痕与AB的夹角，并补写定位信息。

<details>
<summary>参考答案与关联</summary>

AP等于AB即8厘米，P到AB的垂距为其一半。在右上方，角BAP是30°，折痕平分此角，夹角为15°。可补“P在A右方4√3厘米、上方4厘米”，两坐标均在纸内，可排除向左的另一个圆上候选点。

把画面中的取点方向和半高条件都写进转述，用折叠保距和角平分关系检查候选位置。

`math.explain-the-thirty-degree-rectangle-fold-using-a-half-height-image-and-an-angle-bisector` → `chinese.check-a-cross-media-accessibility-summary-against-the-source`

</details>

## 151. 数学 → 英语 · 在英语短议论中找出主张、理由和证据之间的联系

英文短论写 The triangle is right-angled because the two smaller semicircles together have the same area as the largest. 三个半圆分别以三边为直径，面积依次为9π、16π、25π平方厘米。补出理由到结论之间的推理，并指出直角位置。

<details>
<summary>参考答案与关联</summary>

面积数据支持9π加16π等于25π。半圆面积均为直径平方乘π除以8，消去共同系数便得两短边平方和等于长边平方。由勾股逆定理，最大半圆所对直径的对角为直角。

辨认英文论点和理由后补上共同系数与逆定理，说明面积证据为什么能判定三角形的角。

`math.infer-a-right-angle-from-area-relations-among-side-diameter-semicircles` → `english.trace-a-short-written-argument-from-claim-to-evidence`

</details>

## 152. 数学 → 语文 · 用研究问题和方法限度评价论著结论

甲报告的等宽直方图从0至50分五组，人数依次为1、7、10、1、1。乙报告两幅候选箱线图均按极值画须，五数分别为（2，15，22，28，49）和（2，25，35，40，49）。组界左闭右开。哪幅可能对应甲？能断定是同一批样本吗？

<details>
<summary>参考答案与关联</summary>

前两组累计8人，前三组累计18人。第10、11名都在20至30之间，第二幅中位数35不可能。第一幅的极值、中位数及较长的右须均相容。分组丢失具体数值，箱线图也未给各组人数，不能证明同源。

比较两种统计方法保留的范围、中心和尾部信息，区分排除矛盾与证实样本相同。

`math.match-a-histogram-and-boxplot-using-supported-distribution-features` → `chinese.review-research-claim-method-and-inference`

</details>

## 153. 数学 → 英语 · 比较英语发明说明中的样机取舍和适用条件

样杯A标签 First cup 12 cm, each extra cup adds 2 cm. 样杯B标签 First cup 9 cm, each extra cup adds 3 cm. 柜内净高27厘米，需叠放8只同款杯子。选哪款？还要核实什么尺寸？

<details>
<summary>参考答案与关联</summary>

A高12加7×2等于26厘米，B高9加7×3等于30厘米，按高度选A，还须核实柜内宽深和杯子最大直径。A的式子为2n加10，只对正整数杯数成立，常数10不是空柜里杯子的高度。

按英文测试字段区分首件高度与每增一件的净增量，用柜体限制筛选样机并标注尚未实测的尺寸。

`math.model-a-nested-stack-by-its-first-height-and-overlap` → `english.invention-brief-compare-prototypes-under-stated-constraints`

</details>

## 154. 数学 → 语文 · 找出论据通往结论所依赖的隐含前提

正方形边长8厘米，沿边界顺时针走，在每条边离起点3厘米处作标记，依次连成四边形。小组报告写“四个角部三角形全等，所以内部四边形等边，必为正方形”。指出隐含前提并补证。

<details>
<summary>参考答案与关联</summary>

报告默认等边四边形必为正方形，普通斜菱形可反驳。四角直角三角形的直角边均为3和5，故全等，内边都是相等的斜边。每个标记处两边邻接的锐角互余，从平角扣除它们得90°，因此内形确为正方形。

识别从边长信息跳到图形分类所缺的前提，用一致的取点方向补上内角证明。

`math.prove-a-rotated-inner-square-by-equal-edge-offsets-and-complementary-corner-angles` → `chinese.argument-unstated-assumption`

</details>

## 155. 数学 → 语文 · 概括主张时保留改变结论的限定条件

讲稿把“正数与其倒数之和至少为2”缩成“数与倒数之和至少为2”。请找出丢失的限定，证明正负两种情形，注明等号条件。

<details>
<summary>参考答案与关联</summary>

须保留正数条件。x为正时，和减2为（x−1）²除以x，非负，x为1时取等。x为负时，和加2为（x加1）²除以x，非正，故和至多为负2，x为负1时取等。零没有倒数。

把主张按分母符号分段，用等号与例外核对压缩后的说法有没有扩大适用范围。

`math.prove-signed-bounds-for-a-number-plus-its-reciprocal` → `chinese.summarize-a-main-claim-with-its-qualification`

</details>

## 156. 数学 → 物理 · 用两侧力与力臂的乘积核对平衡表

杠杆支点P到力的作用线上A、B两点的距离分别为6、8厘米，角APB为直角。沿AB的力为5牛，与另一侧力臂6厘米的4牛力产生相反转动效果。忽略其他力矩，是否平衡？

<details>
<summary>参考答案与关联</summary>

AB为10厘米。三角形面积为6×8÷2即24平方厘米，又等于10乘斜边高再除以2，所以力臂4.8厘米。两边力矩大小均为24牛厘米，方向相反，平衡。

同一三角形改换底边求出支点到力作用线的高，再检验两侧力与力臂的乘积。

`math.recover-the-altitude-to-a-right-triangle-hypotenuse-by-equating-areas` → `physics.suke9-upper-balance-table`

</details>

## 157. 英语 → 数学 · 用勾股平方关系比较三个半圆，再分别扣掉共有的弓形部分

直角三角形两直角边为6和8。以斜边为直径向直角顶点一侧画半圆，以两直角边为直径向三角形外画半圆。按 Compare the areas before removing the shared segments. Once they are removed, name what remains. 求两个月牙形面积之和。

<details>
<summary>参考答案与关联</summary>

先比较半圆，两个小半圆面积和为π乘（36加64）除以8，等于大半圆的100π除以8。再从两边扣掉夹在两直角边与大圆弧之间的两块公共弓形。小半圆剩两个月牙，大半圆剩三角形，总面积为24。

依据英文先后提示确定比较和扣除的顺序，追踪同一对弓形在等式两边各出现一次。

`english.procedure-sequence-dependencies` → `math.relate-two-lune-areas-to-a-right-triangle-by-subtracting-shared-circular-segments`

</details>

## 158. 地理 → 数学 · 先从一个直角三角形求公共高，再在另一侧求投影，并按垂足位置相加或相减

比例尺1比10000的图上，P到直路AB的垂足H在A、B之间。PA长5厘米，AH长3厘米，PB长5厘米。求AB实长。若垂足在延长线上，底边恢复时应怎样运算？

<details>
<summary>参考答案与关联</summary>

公共高PH为4厘米，HB为3厘米。H在两端之间，AB长6厘米，对应60000厘米即600米。若两端同在H一侧，应取两投影长度之差的绝对值。本题两投影相等，放在同侧会使端点重合。

先判断地图垂足的位置以还原底边，再统一图上和实地的单位换算距离。

`geography.convert-a-numeric-map-scale-to-ground-distance-with-the-same-units` → `math.reuse-a-perpendicular-altitude-in-two-right-triangles-and-track-foot-position`

</details>

## 159. 地理 → 数学 · 对三个边长用同一个正倍率解释平方关系保持，并检查何时仍满足整数条件

直角场地两直角边90米和120米，斜边150米。短边沿纸宽，长直角边沿纸长，纸面可用宽10厘米、长13厘米。比例尺1比800、1比1000、1比2000中哪种最大且放得下？另说明最后一种是否保留整数勾股数。

<details>
<summary>参考答案与关联</summary>

1比800时两边11.25和15厘米，放不下。1比1000时为9和12厘米，斜边15厘米，能放下且比例尺最大。1比2000时为4.5、6、7.5厘米，同乘正倍率仍保留平方关系，但以厘米计已不是三个正整数。

把实际三边按同一倍率缩放，分别核查纸面限制、直角条件和整数要求。

`geography.choose-the-most-detailed-scale-that-fits-two-paper-dimensions` → `math.scale-pythagorean-integer-triples-and-check-the-integer-requirement`

</details>

## 160. 数学 → 英语 · 简写英语从句时保留动作执行者、时间和条件

指令写 Before you simplify the fraction, you must rule out x = 3. 把首个从句改成介词短语，保留检查时机。再求（x²−9）除以（x−3）在x为5时的值。化简后能补填x为3吗？

<details>
<summary>参考答案与关联</summary>

可写 Before simplification, you must rule out x = 3. 原分母不能为零，先排除3。分子为（x−3）（x加3），约分得x加3，代入5得8。原式在3处无定义，不能补填。

检查英语缩写是否保留执行者和先决步骤，防止在约分后漏掉原分母限制。

`math.simplify-rational-expression-before-substituting-to-avoid-redundant-calculation` → `english.shorten-a-clause-without-changing-role-time-or-condition`

</details>

## 161. 数学 → 物理 · 列平衡式前统一两段力臂单位

杠杆两侧的辅助三角形PAB与PCD按字母次序全等，P是支点，AB和CD分别为两力的作用线。P到AB的高为12厘米，记录表给另一力臂0.12米。两侧力为6牛和5牛，转动方向相反，能平衡吗？

<details>
<summary>参考答案与关联</summary>

全等叠合时P对应P，AB对应CD，垂足也对应，所以两高相等。12厘米就是0.12米，记录无误。两力矩分别为0.72与0.60牛米，忽略其他力矩时不能平衡。

按三角形的顶点和底边对应关系核对力臂，再把两段垂距换成同一单位比较力矩。

`math.transfer-congruence-to-corresponding-medians-or-altitudes` → `physics.suke9-upper-arm-conversion`

</details>

## 162. 语文 → 数学 · 添加一个数据后重新定中心，比较离差平方和

5月6日东园三株苗高度表为2、4、6厘米。图注甲写“同日东园第四株40毫米”，图注乙写“次日西园第四株8厘米”。应合入哪条？重算均值和离差平方和。若核实第四株实际为8厘米又如何？

<details>
<summary>参考答案与关联</summary>

选甲，40毫米即4厘米。原均值4厘米，离差平方和为4加0加4等于8平方厘米。加4后均值与平方和不变。若同日东园第四株为8厘米，新均值为5厘米，平方和为9加1加1加9等于20平方厘米。

先按图注核实日期、地点和单位，合入同口径记录后重新定中心，避免对旧均值求新离差。

`chinese.match-caption-table-and-scope` → `math.update-centered-sum-of-squares-after-appending-one-observation`

</details>

## 163. 英语 → 数学 · 用单项修订量更新均值，并核对改动是否改变中间秩

英文问卷记录五名受访者每周阅读时数为1、2、3、4、5，复核发现2应为7。更新平均数和中位数，用一句英文概括结果，不外推到全校。

<details>
<summary>参考答案与关联</summary>

原均值3，修订量为5，均值增加5除以5即1，变为4。重排为1、3、4、5、7，中位数由3变为4。可写 For the five students surveyed, both the mean and the median were four hours of reading per week.

修订单条记录后分别检查总量变化与排序位置，英文陈述保留受访人数和每周统计口径。

`english.fltrp-wusi-six-upper-distinct-survey` → `math.update-mean-and-check-median-after-a-single-record-correction`

</details>
