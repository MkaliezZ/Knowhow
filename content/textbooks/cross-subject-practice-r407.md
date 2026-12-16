# R407 九科练习 · 用一门课的方法解决另一门课的问题

先独立作答，再展开核对。箭头从用到的方法指向应用它的知识点。题中记录用于练习，不能替代实验、听力或实地考查。

## 1. 物理 → 数学 · 检查平行切出的台体能否还原出原锥体的共同顶点

点光源照着一块正方形遮片，在与遮片平行的屏上形成较大的正方形影子。有人仅据两个正方形相似就说它们围出一个四棱台。怎样用光路复核？

<details>
<summary>参考答案与关联</summary>

将遮片各顶点和对应影角连线，向遮片一侧延长。直线传播时四线应交于同一光源，且两底平行、对应边平行。若四线不共点，便不能按该点光源截出的四棱台处理。

把影子边界的直线光路当作侧棱，反向追到光源，就能检验两平行截面能否还原出一个锥体。

`physics.light-ray-occlusion` → `math.space-recognize-a-frustum-by-reconstructing-the-original-apex`

</details>

## 2. 物理 → 数学 · 按给定旋转轴辨认平面图形生成的旋转体及其半径

直角三角形两直角边分别长3厘米和4厘米，绕4厘米的边旋转一周。生成什么立体？离轴最远的顶点与斜边中点各走多远？

<details>
<summary>参考答案与关联</summary>

生成底面半径3厘米、高4厘米的圆锥。两点到轴的垂距分别为3厘米和1.5厘米，各走6π厘米和3π厘米。两点转过的角相同。

把同轴轮缘路程的比较移到旋转三角形上，按各点到轴的垂距辨认截面半径。

`physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle` → `math.space-generate-a-cylinder-cone-or-frustum-from-an-axial-rotation`

</details>

## 3. 物理 → 数学 · 按实体分界把组合体拆成可辨认的基本立体并标明共用面

实心圆柱半径2厘米、高5厘米，上接同轴同底半径、高3厘米的实心圆锥。总质量为48π克。有人说它必由密度为2克每立方厘米的同一种材料制成。怎样检查？

<details>
<summary>参考答案与关联</summary>

两部分共用半径2厘米的圆面，不重复计体积。总体积是20π加4π，即24π立方厘米，平均密度为2克每立方厘米。不同材料组合也可能得到同一平均值，不能断定材质。

从平均密度不足以唯一识别材料出发，先识别分界面，再分别核算可能使用不同材料的各段体积。

`physics.use-density-as-conditional-evidence-for-material-identity-and-test-voids-or-mixtures` → `math.space-decompose-a-composite-solid-at-interfaces-and-voids`

</details>

## 4. 数学 → 物理 · 密度是单位体积的质量

甲、乙两只长方体盒都盛满液体。甲盒内长宽高为10、5、4厘米，外长宽高为12、7、6厘米。乙盒内长宽高为10、5、6厘米。两份液体净质量分别为160克和270克。哪份密度大？

<details>
<summary>参考答案与关联</summary>

液体占据内腔，体积分别是200和300立方厘米。密度分别为0.8和0.9克每立方厘米，乙较大。外部尺寸包含盒壁，不能代入。

把盒内尺寸相乘得到的容量作为盛满时液体的体积，再按单位体积质量比较两份液体。

`math.cuboid-volume-interior-dimensions-capacity` → `physics.mass-per-volume`

</details>

## 5. 地理 → 数学 · 把轴截面一分为二，用半径与竖直高求母线或用母线反求高

同一地图上两座理想圆锥山的等高距相同，山脚到山顶均升高300米。甲的等高线较密，乙较疏。甲山脚直径800米，沿直母线到顶的路有多长？哪座山的对应路线更长？

<details>
<summary>参考答案与关联</summary>

甲的水平半径400米，与高度300米组成直角三角形，母线长500米。乙的等高线较疏，同样升高走过的水平距离更大，母线也更长。

先由等高线疏密比较相同高差下的水平距离，再把轴截面的一半还原为坡长计算所需的直角三角形。

`geography.contour-slope` → `math.derive-cone-slant-height-and-axial-section-area-from-radius-and-height`

</details>

## 6. 物理 → 数学 · 用同弦同侧作基准，再用三角形外角解释同侧圆内点和圆外点的视角大小

两灯A、B的光直达小孔。孔沿AB的垂直平分线在同侧移动，依次经过X、P、Y，距中点M越来越远。以AB为直径的圆过P。哪个位置两束光夹角最大？孔后保持同一距离、平行于AB的居中屏，在哪一处最容易漏掉光点？

<details>
<summary>参考答案与关联</summary>

在三角形AXP中，角AXM是P处内角APX与顶角XAP之和，故大于角APM。同理角APM大于角AYM。由对称性加倍可知X处夹角最大，超过P处的直角。出孔光线继续直行，X处两光点分得最开，最易超出屏面。

将小孔两条边缘光线画到屏上，把能否接住像的问题转化成同一条弦在圆内、圆上和圆外所张角的比较。

`physics.pinhole-map-ray-endpoints-to-the-limited-receiving-screen` → `math.compare-sight-angles-for-one-chord-using-a-reference-circle-and-an-exterior-angle`

</details>

## 7. 数学 → 物理 · 用账单中的用电量与单价核算电费

某月前100千瓦时每千瓦时0.5元，超过部分每千瓦时0.8元。账单仅收电费66元，月初电表为1280千瓦时。月末显示1400千瓦时是否相符？若账单刚好50元呢？

<details>
<summary>参考答案与关联</summary>

门槛费用50元。66元对应100加16除以0.8，共120千瓦时，电表差也是120千瓦时，相符。50元恰对应100千瓦时，月末应为1380千瓦时。

先从分档费用反推出同一计费时段的用量，再用累计电表的读数差独立核账。

`math.recover-usage-from-a-progressive-bill-by-comparing-the-charge-at-the-breakpoint` → `physics.suke9-lower-bill`

</details>

## 8. 数学 → 物理 · 从时标与位移刻度分别读周期和振幅，再计算角频率

一个简谐振子从正最大位移开始，每隔0.2秒记一次，相邻两个记录之间没有遗漏任何波峰、波谷或过零点，依次为正峰、零、负峰、零，随后重复。用虚数单位i的幂从i⁰起给这四个状态编码。1.8秒时编码和运动方向是什么？

<details>
<summary>参考答案与关联</summary>

周期为0.8秒，1.8秒经过9个采样间隔。9除以4余1，i⁹等于i，对应该周期内正峰后的首次过零，沿负方向运动。另一次过零的运动方向相反。

用虚数单位幂的四步循环标记相位，辨明位移同为零的两个采样点是否真正处于同一运动状态。

`math.complex-reduce-powers-of-i-using-the-four-step-cycle` → `physics.recover-amplitude-period-and-angular-frequency-from-a-calibrated-vibration-graph`

</details>

## 9. 数学 → 物理 · 受力面积与压强

直三棱柱的底面三边长3、4、5厘米，柱长10厘米。画展开图时三块侧面尺寸如何标？两个三角形贴在哪两端？若以最大侧面平放，向地面施压10牛，平均压强多大？

<details>
<summary>参考答案与关联</summary>

三块侧面长均为10厘米，宽依次为3、4、5厘米。沿匹配的边在侧面带两侧各接一个底面，分封两端。最大接触面积50平方厘米即0.005平方米，平均压强2000帕。

从展开图核准每块侧面与底边的配对，才能把平放时实际接触的那一块面积代入压强计算。

`math.triangular-prism-net-match-lateral-edges-and-two-ends` → `physics.pressure-contact`

</details>

## 10. 物理 → 数学 · 通过大、小圆锥侧面积之差求直圆台侧壳面积

直圆台灯罩上下底半径为2厘米和5厘米，母线长6厘米。现有质量为42π克、密度为2克每立方厘米的均匀薄片，厚0.5厘米。只比较面积，忽略接缝、裁切损耗及厚度对形状的影响，能否覆盖侧面？

<details>
<summary>参考答案与关联</summary>

薄片面积为42π除以2再除以0.5，即42π平方厘米。补成相似圆锥，两母线之比为2比5，差6厘米，故为4和10厘米。相减得侧面积50π减8π，恰为42π平方厘米，按面积刚好够。

把材料质量换成可覆盖面积，接着用补锥相减求出圆台侧壳的实际面积需求。

`physics.convert-a-known-material-mass-into-area-at-a-specified-layer-thickness` → `math.space-derive-circular-frustum-lateral-area-from-similar-cones`

</details>

## 11. 物理 → 数学 · 用相似锥体的体积差推导棱台和圆台的体积式

一实心不吸水直圆台高6厘米，两底面积为4π与16π平方厘米。由相似锥体的体积差求它完全浸没时应排水多少。若底部附着气泡，读数会如何偏离？

<details>
<summary>参考答案与关联</summary>

小锥与大锥的高度之比为1比2，高差6厘米，故高分别为6和12厘米。体积差为64π减8π，即56π立方厘米，也等于6除以3乘以两底面积与其几何平均数8π的和。气泡另占空间，排水读数偏大。

用排水法的完全浸没条件建立独立量值，再用相似锥体相减得到无气泡时的体积基准。

`physics.avoid-bubble-water-uptake-and-incomplete-immersion-bias-in-an-irregular-solid-density-measurement` → `math.space-establish-the-frustum-volume-formula-from-similar-cones`

</details>

## 12. 地理 → 数学 · 识别正投影后丢失的坐标信息

地形模型以东、北、高为三个坐标。沿固定东坐标的南北剖面投影矩阵为第一行0、1、0，第二行0、0、1。点甲为（2，5，7），乙为（8，5，7）。两点投影相同，能断定都在东坐标为2的剖面上吗？

<details>
<summary>参考答案与关联</summary>

不能。两点都映成（5，7），矩阵丢弃东坐标。剖面线还要求东坐标为2，只有甲满足。投影重合无法恢复选线时的条件。

把地形图上固定一条剖面线的操作写成坐标限制，再检验投影矩阵是否保留了这一限制所需的信息。

`geography.anchor-two-northeast-relief-profiles-to-map-transects` → `math.recover-the-shared-coordinate-and-lost-direction-in-a-planar-projection`

</details>

## 13. 数学 → 物理 · 分解斜抛初速度并用竖直方程筛选飞行时刻

一小球竖直高度的模型为h等于15t减5t²，t以秒计，h以米计。用求根公式算出高度为10米的全部时刻。若水平速度恒为每秒4米，小球在下降时到达这一高度已水平移动多远？

<details>
<summary>参考答案与关联</summary>

方程系数依次为负5、15、负10，判别式为25。把负15加或减5的整个结果除以负10，得1秒和2秒。顶点在1.5秒，下降时取2秒，水平移动8米。

求根时保留正负两支和分母的符号，才能在同一高度的两个时刻中按运动阶段筛选落点。

`math.evaluate-both-quadratic-formula-branches-with-signed-coefficients` → `physics.solve-oblique-projectile-events-with-component-initial-velocities-and-a-valid-time-root`

</details>

## 14. 数学 → 物理 · 排开液体的体积

一个不吸水的实心浮标模型由底面积30平方厘米、高8厘米的圆柱和同底高6厘米的圆锥拼成。柱在下，锥在上。水面恰到接缝和模型完全浸没时，分别排水多少？

<details>
<summary>参考答案与关联</summary>

水面到接缝时仅圆柱浸入，排水240立方厘米。完全浸没再加上圆锥的30乘6除以3，即60立方厘米，共排水300立方厘米。

把共用底面作为分段标记，根据水面位置决定组合体中究竟哪几部分计入排液体积。

`math.pep6b-stacked-volume` → `physics.displaced-volume`

</details>

## 15. 数学 → 物理 · 用欧姆定律联系电压电流和电阻

记录表称某定值电阻两端电压为零时电流也为零。有人把电流写成x安、电压写成6x伏，再由6x除以x等于3求出x为零，声称电阻为3欧。指出错误，并用另一组6伏、1安的数据核对。

<details>
<summary>参考答案与关联</summary>

原分式要求x不为零，去分母后所得零解应舍弃。零伏和零安不能用相除的方法测电阻。另一组数据给出6除以1等于6欧，与非零时分式值一致。

先排除让分母为零的候选读数，再用同一工况下非零电流和对应电压求电阻。

`math.fraction-equation-extraneous` → `physics.ohm-test-fixed-resistor`

</details>

## 16. 数学 → 物理 · 用连续减半计算未衰变比例，区分总体半衰期与单个核的寿命

一组衰减记录中，余量比例为八分之一。甲知道经过3个等长时段，求每段相同的保留比例。乙知道每段减半，求经过几段。两人各应求什么未知量？能据此预告某一个粒子的变化时刻吗？

<details>
<summary>参考答案与关联</summary>

甲求底数，对八分之一开立方得二分之一。乙求指数，以二分之一为底取八分之一的对数，得3。减半描述大量粒子的总体规律，不能确定单个粒子的变化时刻。

通过区分未知的保留因子与未知的时段数，把连续减半的总体模型对应到开方和对数两种逆运算。

`math.choose-the-unknown-in-a-power-before-selecting-an-inverse` → `physics.estimate-remaining-undecayed-fraction-after-whole-half-lives-and-explain-randomness`

</details>

## 17. 数学 → 地理 · 按地图比例尺区分直线距离与河道里程

图上1厘米代表实地100米。一段直河岸图长8厘米，中间2厘米改为绕过一个深1厘米的矩形小湾。另一个方案是在直角岸角两边各截去1厘米，用与原两边平行、各长1厘米的两段折线接回。两种改法各使岸线长度改变多少？

<details>
<summary>参考答案与关联</summary>

小湾替掉2厘米直线，新增1加2加1共4厘米，岸线增加2厘米即200米。岸角方案去掉和新增均为2厘米，长度不变。两方案都要沿实际边界量取。

先记录消失与新增的边界，再把沿岸折线的净变化按比例换算，避免把端点直线距离当岸线长度。

`math.cut-edge-replacement-exterior-length` → `geography.distinguish-straight-map-distance-and-a-canal-route`

</details>

## 18. 数学 → 物理 · 用力臂判断杠杆平衡

一根空杆已调平，刻度每格2厘米。支点左边第6格挂2枚相同棋子，右边挂3枚同样棋子，均竖直向下拉。右边应挂第几格？若每枚重0.1牛，用实际力臂核对。

<details>
<summary>参考答案与关联</summary>

左侧2乘6等于12，右侧3乘4也等于12，应挂第4格。水平时两力臂分别为12和8厘米，0.2乘12与0.3乘8均为2.4牛厘米，转向相反。

把棋子个数和格数分别换算成力与到作用线的垂直距离，就能检验简化乘积是否代表相等的力矩。

`math.compare-count-times-arm-length-on-a-balanced-beam-with-equal-weights` → `physics.lever-perpendicular-arm`

</details>

## 19. 数学 → 生物 · 审核性状分离模拟的抽样规则和偏差

模拟一方配子时，袋中有两张A卡、两张a卡。连抽两轮，每轮一张并记下字母。放回混匀与不放回两种规则下，至少一次抽到A的概率各是多少？哪种适合模拟该亲本独立的两次等机会抽样？

<details>
<summary>参考答案与关联</summary>

放回时两次全为a的概率为二分之一乘二分之一，至少一次为A的概率为四分之三。不放回时全为a的概率为二分之一乘三分之一，所求为六分之五。放回混匀能恢复初始比例，适合独立模拟。

比较两种规则下全未命中的路径概率，检查模拟配子时上一轮结果有没有改变下一轮的抽取机会。

`math.count-at-least-one-hit-by-listing-the-all-miss-paths` → `biology.inheritance-random-pairing-model-and-trial-audit`

</details>

## 20. 数学 → 语文 · 概括主张时保留改变结论的限定条件

A、B是场地上两个固定标记。观察路线垂直穿过线段AB的中点M，允许站在线上任意靠近M的位置，唯独M禁止停留。简报称“这条路线的最大视角是180度”。怎样改写才准确？如果允许站在M呢？

<details>
<summary>参考答案与关联</summary>

应写成“视角可任意接近180度，但没有最大值”。离开M的点与A、B构成三角形，视角小于平角，继续向M靠近还能增大。若M允许停留，两个方向恰好相反，最大值才是180度。

把几何上取得平角的位置与场地实际允许的位置分开，转述结论时保留决定最大值能否取得的例外条件。

`math.distinguish-an-attained-straight-view-angle-from-a-limit-when-a-route-crosses-the-goal-interior` → `chinese.summarize-a-main-claim-with-its-qualification`

</details>

## 21. 数学 → 地理 · 从俯视图和侧视图读行星轨道结构

用直三棱柱演示观察方向。它的三条侧棱都竖直，底面是三角形。俯视与水平侧视哪一种能看出底面的真实形状？再把一条圆形轨道模型水平放置，为什么侧视成一段线也不能据此说轨道是直线？

<details>
<summary>参考答案与关联</summary>

沿竖直侧棱俯视时底面正对观察方向，能看到真实三角形。水平侧视会把水平面中的一个方向压掉，圆轨道的正投影只剩直径长的线段。需对照俯视图辨认轨道形状。

用直棱柱验证沿不同方向观察会丢失哪一维，再把这种判断迁移到行星轨道的俯视图与侧视图。

`math.recognize-a-right-prism-by-the-direction-of-its-bases` → `geography.planet-orbit-structure-from-plan-and-edge-views`

</details>

## 22. 数学 → 语文 · 在引用材料时保留对象、条件和出处

校报拟引用园艺组《遮光记录》。同一品种、相同水肥下，遮光率为20%、40%、60%时，七天平均增高分别为3、5、4厘米。请改写“所有幼苗在40%遮光下长得最快”，并说明补测什么能挑战现有判断。

<details>
<summary>参考答案与关联</summary>

可写“据园艺组《遮光记录》，该品种在相同水肥下，三组中遮光40%的一组七天平均增高最多，为5厘米。”可在相同条件下补测35%或45%，若超过5厘米，就说明40%并非全范围最优。

把离散记录中的最大值限定在已测组内，引用时同时保留出处、对象、观测时段和比较指标。

`math.distinguish-the-best-tested-setting-from-a-continuous-optimum` → `chinese.citation-context-boundary`

</details>

## 23. 数学 → 物理 · 用合力—时间图的有向面积求冲量和动量改变

取向东、向北为坐标正向。两段恒力依次作用，第一段力为（2，0）牛，持续3秒，第二段为（1，1）牛，持续2秒。把总冲量写成斜基（1，0）和（1，1）的线性组合，并说明为什么不能把两个系数直接当成东、北分量。

<details>
<summary>参考答案与关联</summary>

两段冲量分别为（6，0）和（2，2）牛秒，合成（8，2）牛秒。若系数为a、b，则a加b等于8，b等于2，故a为6。第二个基向量也贡献向东分量，回代得到（8，2）。

用斜基系数还原两个直角方向的分量，可以检验分段力与时间的乘积相加后是否给出正确的总冲量。

`math.vector-solve-components-in-an-oblique-basis` → `physics.compute-signed-impulse-from-piecewise-force-versus-time-and-check-cancellation`

</details>

## 24. 数学 → 物理 · 把分段记录合成总路程和总用时，并用局部值识别变速

小车先以每秒3米走4秒，再以每秒5米走4秒。小孟把3乘4加5乘4写成（3加5）乘4，说这是乘法结合律。请辨认运算律，并求全程平均速度。若第二段改走6秒，还能直接照抄这个简式吗？

<details>
<summary>参考答案与关联</summary>

这是乘法分配律的逆用，两项共有因数4。总路程32米，总用时8秒，平均速度每秒4米。改后两段用时不同，不能照抄，应以12加30所得的42米除以10秒，得每秒4.2米。

把分配律中提取的公因数还原为共同用时，发现用时不等时就要分别累计路程与时间。

`math.identify-an-operation-law-in-a-letter-equality` → `physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments`

</details>

## 25. 英语 → 语文 · 由反复呼告辨认唱词中的倾诉对象

短剧节目单写着“观众为本校学生”。歌者唱“摆渡人啊，请等一等，弟弟在后头。摆渡人啊，请留半张凳。”英译两次用“Boatman, please…”。歌者在向谁倾诉？能确定两人是亲戚吗？

<details>
<summary>参考答案与关联</summary>

两次呼告都对着摆渡人，请求也都与渡船有关。弟弟是被提及的人，学生是台下观众。称呼表明职业，不能据此确定亲属关系。

把英语请求句里的称呼和具体请求配对，可以在唱词中识别受话人，区分台上的倾诉对象和台下观众。

`english.conversation-register-and-role-evidence` → `chinese.dou-refrain-appeal`

</details>

## 26. 物理 → 语文 · 由定格动作和持续的声音解读戏剧结尾

剧末写“女孩举起手中的票，定住。幕后车轮声越来越远，直到落幕。”同学说“她肯定错过了车”。哪些是可观察的舞台事实？声音和动作放在一起有什么效果？

<details>
<summary>参考答案与关联</summary>

举票定格和车轮声渐远可以直接观察。人停而声音继续，拉长了犹疑或失落的一刻。没有交代她要乘哪班车，误车只是可能的解释。

区分观察与成因猜想，能让戏剧解读先说明舞台声画的关系，再给人物遭遇留下证据边界。

`physics.observation-inference-pair` → `chinese.frozen-gaze`

</details>

## 27. 语文 → 英语 · 读懂英语家乡描写中先比较再肯定的语气

“外乡的桥比村桥宽，可我总惦记那两块会响的旧木板。”英译为“The bridge here is wider, but I miss the two boards that creak back home.” 哪座桥更让人牵挂？用两种语言里的转折说明。

<details>
<summary>参考答案与关联</summary>

牵挂的是故乡的村桥。宽度上外乡桥占优，“可”和 but 却把重点转到故乡木板的响声，惦记的是熟悉的生活细节。

先在中文里找作者对两地景物的不同态度，再定位英文转折后的情感重心，可以避免把比较级误读为偏爱。

`chinese.compare-familiar-and-distant-scenes-to-read-attachment` → `english.fltrp-seven-lower-distinct-countryside-choice`

</details>

## 28. 语文 → 英语 · 按英文词表区分 worth 的价值和 be well worth 的推荐语气

甲说“这出戏端的好看”，乙说“这唱腔端的动人”。把两处“端的”换成现代词，再为海报选一句相近的英文推荐语。A. The show is well worth seeing. B. The ticket is worth ten yuan. 说明理由。

<details>
<summary>参考答案与关联</summary>

两处都可换成“确实”，两人都在肯定戏的表现。选 A，well worth seeing 表示很值得一看。B 给出的是票的价值，没表达这种赞许。

把旧词换成现代词来确认评价力度，能帮助辨认英文中强调推荐的说法和单纯标价的区别。

`chinese.infer-a-colloquial-intensifier-from-a-pairs-agreement-on-the-same-point` → `english.yilin-seven-lower-distinct-worth-entry`

</details>

## 29. 语文 → 英语 · 根据英文读者反馈修改家乡旅行折页

英文家乡折页只写“Visit the old mill.” 读者甲问从哪里出发，乙问周几能进。核实记录为村口向东走五分钟，周六开放。补写两句英文，再逐条说明改到了哪里。

<details>
<summary>参考答案与关联</summary>

可写“Walk east for five minutes from the village entrance. The mill is open on Saturdays.” 第一句给甲起点、方向和时间，第二句答乙开放日。

把两份读者意见各自改成一项能回查的信息要求，可使英文导览修订有明确的验收依据。

`chinese.revise-a-draft-from-two-specific-reader-recalls-and-retest-the-center` → `english.yilin-seven-lower-distinct-visitor-guide`

</details>

## 30. 道德与法治 → 语文 · 依据参与者和材料介绍一项文化实践

校志记“端午，老艺人带学生编彩绳”。今年社团把手法拍成慢放视频，收回的十张意见卡中七张写“能跟着编了”。写两句介绍，交代参与者、场合和新做法的作用，避免夸大。

<details>
<summary>参考答案与关联</summary>

端午，老艺人带学生编彩绳，今年社团又用慢放视频示范手法。十份反馈中有七份说能跟着编，说明视频对部分学习者有帮助，尚不能断言全校都会了。

用作品变化和受众反馈判断传承方式的作用，能使文化实践介绍既写明参与者，也保留评价的适用范围。

`civics.cultural-adaptation-and-audience` → `chinese.introduce-a-cultural-practice-with-participants-account`

</details>

## 31. 英语 → 语文 · 《再别康桥》用首尾呼应与声音变化写告别

读仿写的英文告别诗“By the gate I call your name. Across the yard the last bell rings. By the gate I wave in silence.” 哪个意象出现了两次？借鉴《再别康桥》的首尾照应手法，说明声音怎样写出告别。

<details>
<summary>参考答案与关联</summary>

两次都是校门。开头喊名字，中间只闻铃声，结尾在原处无声挥手。地点照应，声音由呼喊退到沉默，让告别从急于说出转为默默不舍。

先在英文诗中对照同一意象两次出现的语境，再看首尾的声响变化，能解释相同景物如何承载变化中的情感。

`english.sh8-help-explain-a-repeated-image-within-an-english-kindness-poem` → `chinese.xu-zhimo-cambridge-match-refrain-and-rising-falling-sound`

</details>

## 32. 道德与法治 → 语文 · 联系结尾的背影和泪水理解题目里的舟

短文题为《那条舟》。结尾写“父亲把唯一的干垫塞到我身下，转身撑篙。我盯着他湿透的背，眼泪落在舟板上。”为什么题目里的舟不只是一件交通工具？

<details>
<summary>参考答案与关联</summary>

父亲让孩子坐干处，自己湿着背撑船。孩子从背影看见这份体贴，眼泪落在舟上。舟承载着父亲的照顾，也留住孩子懂得这份心意的瞬间。

从家人的动作辨认谁的需要得到照顾，可以把结尾的背影和泪水连起来，解释题目中物件的情感分量。

`civics.identify-care-in-an-everyday-family-action` → `chinese.remembered-back`

</details>

## 33. 语文 → 物理 · 用已知质量核对重复一致的称量读数

小林第一次称一块石头恰好答对了。后来用同一台秤称已知质量为50克的标准物，三次都显示52克。他说“我能重复做对了”。请改写学习记录，区分一次答对、重复一致和结果准确。

<details>
<summary>参考答案与关联</summary>

第一次答对还说不清原因。三次读数相同只说明这次重复性好，每次都比已知值高2克。应检查调零与操作，说明原因后再按同样条件复测并与已知值比较。

把学习故事里的偶然成功和可复现表现分开，再引入已知质量作独立核对，才能判断稳定的读数是否准确。

`chinese.explain-repeatable-success-by-checking-its-cause` → `physics.check-a-stable-reading-against-an-independent-mass-reference`

</details>

## 34. 语文 → 英语 · 用英语友情小诗中反复出现的行动概括人物品质

中文歌末复唱“你为我留灯，今夜我也要留灯，明夜我也要留灯”。英文友情诗写“You wait for me in rain. You wait for me in snow.” 两段重复分别写出谁的什么特点？

<details>
<summary>参考答案与关联</summary>

中文从赞美对方转到“我也要”，连续两个夜晚的承诺突出回报朋友的决心。英文两次都是你在不同天气里等我，写出朋友一贯的可靠。

从复唱中的人称和行动辨认承诺者，再比较英文诗行里谁反复做同一件事，可以用多处证据说明人物品质。

`chinese.refrain-to-pledge` → `english.yilin-eight-upper-distinct-friend-poem`

</details>

## 35. 英语 → 语文 · 从声音重新进入叙述读出注意力转移

“我沿峡谷数着石阶，忽然又听见溪响。我停下数数，侧耳听水。”补全“I stopped ___ the steps and stopped ___ to the stream.” 用 count 和 listen 各一次。能据此说溪水刚刚开始流吗？

<details>
<summary>参考答案与关联</summary>

填 counting 和 to listen。前一个动作终止，后一个是停下来要做的事。溪声重新进入叙述标志注意力从台阶移到溪水，不能确定水流何时开始。

用两种 stop 结构还原动作的中止和新目的，能辨出声音重现时发生变化的是人物的注意力。

`english.fltrp-seven-upper-distinct-stop-purpose` → `chinese.canyon-hearing-return`

</details>

## 36. 英语 → 语文 · 用重返地面的动作解释人物如释重负

英文故事写“On the climbing wall, I held my breath. Once both feet touched the ground, I let out a long breath and loosened my grip.” 一名同学译完只说“我到了地面”。请补出心情变化的依据。

<details>
<summary>参考答案与关联</summary>

在墙上屏息，双脚落地后才长长呼气、松开紧握的手。呼吸和手部动作前后相反，支持从紧张到如释重负的判断。

连续追踪英文故事里的身体动作，能让中文赏析把落地这一转折和情绪缓解的依据写在一起。

`english.fltrp-seven-upper-distinct-action-feeling` → `chinese.relieved-footsteps`

</details>

## 37. 数学 → 语文 · 依据学习提示整理事实与一般结论

学习提示要求“先摘录事实，再概括共同点”。本周四年级午间阅读登记表显示，一班30人中18人读科普，二班32人中17人读科普。摘出两条事实，写一句能成立的概括。

<details>
<summary>参考答案与关联</summary>

两班读科普的人数分别为18人和17人，登记人数分别为30人和32人。18超过15，17超过16，所以本周这两个班的午间阅读登记中，读科普的都超过半数。不能推广到全校或全年。

核对统计标题、时间和样本范围后再概括两条事实，可以避免一般结论越过原始材料的边界。

`math.statistics-context-scope-bounded-claim` → `chinese.cosmos-evidence`

</details>

## 38. 道德与法治 → 语文 · 用可回忆的经历写出选择的真实理由

人物自述草稿是“我选择回乡，因为我热爱家乡”。访谈还记着“小时候奶奶托人进城借书。回乡第一年我跟邻居整理旧书，后来连续三年和伙伴轮流送书到村口”。改写成两句，交代选择的缘由和行动。

<details>
<summary>参考答案与关联</summary>

小时候奶奶要托人进城借书，我一直想让村里人借书方便些，便选择回乡。第一年我和邻居整理旧书，后来又和伙伴轮流送书到村口，一送就是三年。

从历年的具体行动辨认受益人和同伴的角色，能让第一人称自述用亲历的需要解释选择，并准确写出个人贡献。

`civics.pep-eight-upper-contribution` → `chinese.letter-action`

</details>

## 39. 数学 → 语文 · 区分现象的排列和由材料引出的结论

三所学校的点图按“学生人数，图书借阅册数”标出三个点，分别是（100，200）、（200，400）、（300，600）。小报写“规模越大，学生越爱读书”。分别写出观察到的排列和材料支持的结论。

<details>
<summary>参考答案与关联</summary>

点从左下向右上排列，三校学生人数多的学校借阅总册数也多。但各校人均都是2册，仅人数增加就能形成这个排列，不能推出个人更爱阅读。

先看点图的关联方向，再计算人均值检验另一种解释，可以把材料中的排列趋势和作者追加的因果判断分开。

`math.trend-point-pattern-describes-association-not-cause` → `chinese.list-to-law`

</details>

## 40. 英语 → 语文 · 先校准立意再修改读书报告的细节

读书报告要说明主人公如何守信。原书写“She promised to return the book by noon. It rained hard. She arrived at eleven with the book.” 草稿却用整段介绍当地雨季。请先重写中心句，再选出应保留的两个关键细节。

<details>
<summary>参考答案与关联</summary>

中心句可写“她在大雨中仍兑现了还书承诺”。关键细节是她答应中午前归还和十一点就带书赶到。大雨可简写作困难背景，雨季常识不能证明她是否履约。

让英文段落主旨与直接细节一一对应，可以用来检查读书报告的立意，决定哪些材料应详写或删减。

`english.match-an-eating-texts-main-idea-with-the-paragraph-evidence` → `chinese.report-revision`

</details>

## 41. 英语 → 语文 · 用一天的行程表把同事的概括写具体

同事说“她总比大家早准备一步”。英文采访中她说“I check the tools at 7 a.m. The team starts at 8 a.m. At 5 p.m. I pack the kits for tomorrow.” 用英语第三人称列出她的两项行动，再用中文写一句话印证同事的评价。

<details>
<summary>参考答案与关联</summary>

She checks the tools at 7 a.m. and packs the kits for the next day at 5 p.m. 她早上七点就为八点开工检查工具，下午五点又把次日要用的工具包备好。

把职业采访转述成保留早晚时点的个人行程，能为同事的一句概括补出可以核对的先后关系。

`english.pep-seven-upper-distinct-job-report` → `chinese.timetable-evidence`

</details>

## 42. 物理 → 语文 · 《人的正确思想是从哪里来的？》区分从经验形成认识与回到实践

看见两把纸伞中较大的那把落得较慢，有人说“伞面面积会影响下落时间”。借《人的正确思想是从哪里来的？》中认识与实践的关系，指出从观察到猜想的一步，再设计回到实践的一步。

<details>
<summary>参考答案与关联</summary>

由一次快慢差异提出面积可能影响下落时间，是从经验形成初步认识。再问“总质量、伞形、释放高度和方式相同时，不同伞面面积的纸伞落地用时有何差别”，分别多次计时，根据结果修正猜想。

把由经验概括的判断改写成可记录的对照问题，可以具体说明认识怎样回到实践接受检验。

`physics.jiaoke8-upper-parachute` → `chinese.mao-correct-ideas-distinguish-two-movements-between-practice-and-knowledge`

</details>

## 43. 语文 → 生物 · 识别分类依据是形态结构还是生活习性

戏班说明“本剧戴尖耳面具的都是山林信使”。甲乙面具有尖耳，甲白天出场，乙夜间出场。两者角色是什么？若改做动物观察卡，按耳形分和按昼夜活动分各用了哪种依据？

<details>
<summary>参考答案与关联</summary>

按本剧约定，两者都是山林信使。耳形属于形态结构，昼夜活动属于生活习性。两张面具凭共同外形归为一类，不能凭这种舞台约定推断真实动物的习性。

明确面具上哪项共同特征提示身份，可以帮助区分生物观察中按外形分类和按行为分类的两套依据。

`chinese.mask-code-and-character` → `biology.classify-traits-habit`

</details>

## 44. 语文 → 英语 · 用英语导图区分动作、说话人用意和听众反应

朗诵者说“I raised my hand to ask for silence.” 现场记录写“The children stopped whispering. One leaned forward.” 分出动作、本人用意和听众反应，再说明哪条记录可以侧面写出朗诵的吸引力。

<details>
<summary>参考答案与关联</summary>

动作是举手，用意是请大家安静。孩子们停止低语，有人向前倾身，是听众反应。前倾像是想听得更清楚，比单写举手更能从侧面表现吸引力，但不能断言全场都深受感动。

把侧面描写里的听众行为单列出来，有助于填写英文导图时分清朗诵者想达到的效果与听众实际反应。

`chinese.audience-stillness` → `english.sh8-body-sort-a-gesture-its-intended-message-and-a-listeners-response`

</details>

## 45. 地理 → 语文 · 让游记插入的地方资料回应现场提出的疑问

游记写“雨越下越大，我仰头看着村里陡陡的草屋顶。屋顶为什么搭得这样斜？”资料甲说当地多雨，坡陡利于迅速排水，附近盛产长草。资料乙说集市每周三开。选一份紧接疑问补两句。

<details>
<summary>参考答案与关联</summary>

选甲。可接“这里雨多，把屋顶搭得陡些，雨水就容易顺坡流走。屋面铺的长草就取自村边。”坡度回应雨水疑问，取材解释眼前的草屋，集市日期与问题无关。

从气候和取材条件解释屋顶形态，能让插入游记的地方资料恰好回答眼前景物引出的疑问。

`geography.grass-hut-feature-climate` → `chinese.eight-lower-travel-insert-sourced-local-history-where-it-answers-a-field-question`

</details>

## 46. 英语 → 语文 · 梳理从文字到意境再到读者收获的过程

英文小诗写“One lamp still burns beside the gate. My wet shoes find the path again.” 作者注写“作于周三”。从诗中选词，写出你联想到的画面和身为读者的一点体会。

<details>
<summary>参考答案与关联</summary>

“still burns”和“wet shoes”让人想到归来的人鞋已湿透，门旁仍有灯照着回家的路。我从这幅画面感到，给晚归者留一点光也能带来安慰。周三只是写作时间，不能证明这种体会。

先从英语诗句和作者注中筛出正文证据，再连起画面和个人体会，可以把阅读感受的来由说清。

`english.sh8-help-match-an-english-poem-theme-to-text-instead-of-an-author-biography-note` → `chinese.reading-experience-chain`

</details>

## 47. 地理 → 语文 · 用相同用途与不同形式解释建筑的可译性

两地民居资料写“甲地多雨，屋顶坡陡，便于排水。乙地少雨，屋顶较平，常用来晒谷”。若把两种屋顶当成两种建筑语言，哪些意思可以互译？哪一层不能照搬？

<details>
<summary>参考答案与关联</summary>

两者都在房屋上方遮护室内，这一共同用途可以互译。甲的陡坡适于排水，乙的平顶还可晒谷，形式和附加用途受降水、生活方式影响，不能把平顶晒谷的做法直接套到甲地。

把民居的共同用途与因地制宜的结构分开，有助于说明建筑之间可以对应的功能和不能照搬的形式。

`geography.asia-regional-housing-environment-and-cultural-choices` → `chinese.building-translation-scope`

</details>

## 48. 道德与法治 → 语文 · 用接连追问的具体对象表现牵挂

朋友请假后发来消息“原因暂时不想说，校刊明天就要交了”。把“怎么了？到底怎么了？”改成两个连续的问句，用具体对象表现牵挂，同时给朋友保留隐私。

<details>
<summary>参考答案与关联</summary>

可写“校刊那页插图还要我帮你扫描吗？明天交稿要不要我替你跑一趟？”两问紧扣插图和交稿，既注意到朋友的难处，也把是否接受帮助的决定留给对方。

先判断朋友愿意谈什么，再把连续追问落到对方关心的具体事务上，就能用语言细节表现体贴并尊重隐私。

`civics.care-without-demand` → `chinese.questions-portrait`

</details>

## 49. 数学 → 物理 · 改变图形布局后按端点判断串联和并联

一张方格电路图上，两盏灯各有一端接节点甲，另一端接节点乙。整图绕甲顺时针转90°，原在甲正东三格的乙移到哪里？两灯连接方式有变化吗？

<details>
<summary>参考答案与关联</summary>

乙移到甲正南三格。各灯两端仍分别接甲、乙，都是并联。旋转没有改变导线接点。

绕同一中心旋转时追踪对应点，再比较各灯端点是否仍重合在同一对节点上。

`math.rotate-on-grid-center-direction-quarter-turn` → `physics.identify-series-and-parallel-by-shared-endpoints-after-redrawing`

</details>

## 50. 语文 → 物理 · 从服务呼叫模型识别信号来源

阅读餐厅记录“客人按下三桌按钮，总台显示三号，服务员前往三桌”。把按钮、显示屏和服务员串成流程，给两条箭头各写一个动作。呼叫信号最先从哪发出？

<details>
<summary>参考答案与关联</summary>

三桌按钮发出电信号，显示屏显示桌号提示服务员。信号源是三桌按钮，屏幕负责呈现信息。

在流程箭头旁标明发出和提示两个动作，能分清呼叫起点与显示位置。

`chinese.match-each-explanation-arrow-with-the-verb-that-justifies-it` → `physics.suke9-upper-numbered-display`

</details>

## 51. 数学 → 化学 · 按能级组的间隔识别分组，再与电子层编号分开

示意能级从低到高为3p、4s、3d、4p，相邻间隔依次为8、1、2个单位。间隔大于5就断组。写出4s所在组、图中第三电子层的集合及二者交集。

<details>
<summary>参考答案与关联</summary>

4s所在组是{4s，3d，4p}，第三层在图中有{3p，3d}，交集只有3d。分组看间隔，电子层看首位数字。

用两个集合分别表达能量接近和层号相同，取交集可检验两种划分是否重合。

`math.sets-union-intersection` → `chemistry.infer-a-periodic-energy-band-from-large-gaps-rather-than-a-matching-shell-number`

</details>

## 52. 生物 → 化学 · 在需求表中区分结构解释、性质预测与实测栏

某材料卡写着“模型中链间有氢键，预计较难拉开，样条实测断裂力为18牛”。把三项分入结构解释、预测和实测栏。能否据此认定氢键是唯一原因？

<details>
<summary>参考答案与关联</summary>

链间氢键属结构解释，较难拉开属预测，18牛属实测。一次测量没有排除样条粗细等影响，不能断言唯一原因。

沿用观察记录中分开现象与解释的做法，将仪器读数和据模型提出的判断分别登记。

`biology.observation-note-versus-claim` → `chemistry.distinguish-a-material-structure-hypothesis-from-a-documented-property-result`

</details>

## 53. 数学 → 化学 · 分清近似能级组和电子层

某同学把“和4s能量差不多”作为分组标准。现规定在给定示意图中，相邻能级差不超过2格就连在一组。4s、3d、4p依次在10、11、13格。三者同组吗？同层吗？

<details>
<summary>参考答案与关联</summary>

相邻差为1格、2格，按约定同组。4s、4p属第四层，3d属第三层。规则须说清比较相邻项及边界是否包括2格。

把模糊的接近关系改成可逐项判定的间隔规则，再独立按主量子数核对层号。

`math.test-whether-a-set-description-determines-membership` → `chemistry.sstp-structure-folio-17`

</details>

## 54. 地理 → 物理 · 区分信号形式与约定的含义

气象屏上东北风指风从东北吹来。通信屏用同一个东北向箭头，图例却写着“箭头指向接收站”。通信中的接收站在哪边？为什么不能照搬风向读法？

<details>
<summary>参考答案与关联</summary>

接收站在东北。风向名称说明来向，通信箭头约定表示去向。相同方位标记要结合各自的编码规则解释。

先确认风向符号表达来向还是去向，再用同样的核对步骤解释通信信号。

`geography.weather-forecast-window-symbols-and-wind-direction` → `physics.suke9-lower-gesture`

</details>

## 55. 地理 → 物理 · 辨认有线传讯的发送端与接收端

供气管线从西站通向东站。东站沿另一条有线通道把用量回传西站，中途经过中继点。按顺序列出这次数据传输的三个位置，并指出两端角色。

<details>
<summary>参考答案与关联</summary>

东站、中继点、西站。东站发送用量数据，西站接收。天然气的输送方向与这次数据传输方向相反。

沿管线追踪起点、过境点和终点时先认清所追踪的对象，换成数据后重新判断发送和接收方向。

`geography.pipeline-links` → `physics.suke9-lower-wired`

</details>

## 56. 数学 → 化学 · 对齐锈蚀样品的观察时刻

甲铁片8时45分开始观察，9时20分拍照。乙铁片9时05分开始，照片分别摄于9时20分和9时40分。比较相同暴露时长的锈斑应选乙的哪张？

<details>
<summary>参考答案与关联</summary>

甲到整点经过15分钟，再过20分钟，共35分钟。乙在9时40分也经过35分钟，应选后一张。两张9时20分的照片暴露时长不同。

把拍照时刻减去各自开始时刻，才能按相同暴露时间配对观察。

`math.elapsed-time-clock` → `chemistry.hujiao-nine-upper-folio-184`

</details>

## 57. 语文 → 化学 · 逐行追踪成果图中可核资料和待补声明

校园化学展板写“甲样品导电，乙样品比甲更耐热”。原始表只有甲接入测试时指示灯亮的记录，未比较耐热性。请逐条改写并给出出处或待补项。

<details>
<summary>参考答案与关联</summary>

第一条可写“据本组导电测试表，甲样品在本次测试条件下使指示灯亮”。第二条标为“耐热性排序待核”，需补同条件下两种样品的耐热数据。

把公共表达中的逐句核实和标明出处用于成果图，避免让一项测试替另一项性质背书。

`chinese.verify-attribution-and-correction-in-a-public-statement` → `chemistry.trace-each-line-in-a-material-report-to-a-matching-record-and-keep-unsupported-claims-open`

</details>

## 58. 数学 → 物理 · 数电流路径区分串联与并联

电源正端经甲灯到接点P，随后可分别经乙灯或丙灯到负端。写出两条完整路径，并指出哪盏灯是两条路径都经过的。

<details>
<summary>参考答案与关联</summary>

正端经甲、P、乙到负端，或经甲、P、丙到负端。甲在干路，乙与丙并联，甲与这个并联部分串联。

按路线逐段列出公共段和分岔后的不同段，就能区分干路元件与并联支路元件。

`math.primary-route-follow-reverse-directions` → `physics.suke9-upper-branch-count`

</details>

## 59. 语文 → 物理 · 从教室分组照明判断支路和开关范围

模型中总开关合上后，前排、后排灯各由并联支路上的一个开关控制。请写出判断后排灯是否亮的两步规则。前排开关断开会改变判断吗？

<details>
<summary>参考答案与关联</summary>

先查总开关，断开则后排不亮。总开关闭合再查后排开关，闭合才亮。元件正常时，前排开关只影响前排。

把先后检查写成条件分支，能找出总开关和局部开关各自约束的路径。

`chinese.show-an-observed-process-with-steps-and-a-branch` → `physics.suke9-upper-classroom-lights`

</details>

## 60. 数学 → 化学 · 区分同周期元素的最高正价和常见负价

第三周期的硫和氯最高正价依次为+6、+7，常见负价依次为−2、−1。在数轴上比较从硫到氯两栏的数值变化。哪一栏的绝对值减小？

<details>
<summary>参考答案与关联</summary>

两栏数值都向右移动1个单位。负价栏从−2变到−1，绝对值从2减到1。最高正价栏的绝对值从6增到7。

按数轴上的左右次序比较带符号的价态，再用到原点的距离判断绝对值的变化。

`math.integer-axis` → `chemistry.period-high-valence`

</details>

## 61. 生物 → 化学 · 用周期表位置预测陌生主族元素的性质并设计核验

主族元素X在氧的正下方，Y在X同周期的左邻。已知同周期主族元素从左到右非金属性一般增强。提出一项关于X与Y的预测和一项关于X与氧的预测，各说出可查的核验资料。

<details>
<summary>参考答案与关联</summary>

预计X比Y非金属性强，可比较同一标度的电负性数据。预计X像氧一样最外层有6个电子，可查基态原子电子排布。两条均须分别核对。

把行内比较与同族相似拆成两项假设，为每项单独指定可核验的记录。

`biology.plant-project-hypothesis-check-after-confounding` → `chemistry.predict-an-unfamiliar-main-group-elements-properties-and-list-separate-testable-expectations`

</details>

## 62. 数学 → 化学 · 从空间模型辨认直线形和折线形分子

两个三原子分子模型都以中间原子为顶点，甲的两条键方向相反，乙的夹角为105°。把乙的一根模型杆延长一倍会使它变成直线形吗？

<details>
<summary>参考答案与关联</summary>

甲夹角180°，是直线形。乙为折线形，沿原方向延长杆不改变105°的开口，仍是折线形。

对齐中心与一条键方向后比较开口，排除模型杆长对空间形状判断的干扰。

`math.angle-size-opening-rays-length-irrelevant` → `chemistry.read-simple-molecular-shape-from-a-three-dimensional-model-not-just-its-formula`

</details>

## 63. 数学 → 化学 · 从原子排布定位后用周期表反查

某中性原子各层电子数为2、8、7。简化表先列主族序号再列周期数，格甲为（7，3），格乙为（3，7）。应查哪一格？反查原子序数应是多少？

<details>
<summary>参考答案与关联</summary>

有三层，最外层7个电子，属第三周期第ⅦA族，应查甲。电子合计17个，中性原子核电荷数为17，反查应为17号。

把周期和主族分别绑定到行与列，按约定顺序定位后再用电子总数反查。

`math.ordered-pair-grid-column-row-natural-position` → `chemistry.shell-position-roundtrip`

</details>

## 64. 生物 → 化学 · 从时间序列和对照辨认铁的氢氧化物转化

两份相同的新制氢氧化亚铁沉淀起初都近白色。甲接触空气后逐渐变为红褐色，乙隔绝氧气后同期未见红褐色。已知氢氧化铁呈红褐色。如何解释甲的先后变化？乙有什么用？

<details>
<summary>参考答案与关联</summary>

甲起初是氢氧化亚铁，后来被氧气氧化生成红褐色氢氧化铁。乙提供相同时间下缺氧的对照，支持氧气参与变化，不能把末态当成初产物。

借用萌发对照中固定观察时长、只改变供氧条件的思路，分开初始现象与后续转化。

`biology.germination-oxygen-water-temperature` → `chemistry.trace-ferrous-hydroxide-change-in-air-with-time-matched-reference-records`

</details>

## 65. 物理 → 化学 · 用层内与层间作用解释层状固体的方向差异

层状固体的电子沿层容易移动，跨层较困难。两块同质试样的电流方向分别沿层和垂直层面，预测哪块电阻较小。为比较方向效应，应如何控制尺寸和温度？

<details>
<summary>参考答案与关联</summary>

预计沿层电阻较小。两块试样沿电流方向的长度和垂直电流的截面积要分别相等，温度、接触条件和测量方法也须相同。

控制导体长度和截面积后再改变晶层朝向，才能把电阻差异与电子移动方向联系起来。

`physics.compare-conductor-resistance-by-isolating-length-area-and-material` → `chemistry.compare-direction-dependent-properties-of-layered-solids-using-within-layer-and-between-layer-interactions`

</details>

## 66. 数学 → 化学 · 写清水中表现适用的温度栏及未测区间

某固体在20℃、40℃的溶解度记录分别为每100克水溶解12克和18克。宣传页写“20℃至40℃每升高1℃都增加0.3克”。请保留数据支持的部分并注明缺口。

<details>
<summary>参考答案与关联</summary>

两次测量相差6克，按每100克水计，区间平均每升高1℃增加0.3克。两端之间没有测量，逐度增量是否相同尚不清楚。

先界定图表实际记录的温度点，再区分两端平均变化和各小段的局部变化。

`math.statistics-context-scope-bounded-claim` → `chemistry.qualify-a-solubility-table-claim-by-temperature-and-bracket-the-range-left-unmeasured`

</details>

## 67. 生物 → 物理 · 用粒子间隔示意图辨认气体

同一比例的两幅粒子示意图中，甲的粒子紧密排列，乙的粒子相距很远且散布全箱。哪幅更符合气体？能否凭圆点颜色判断气体的真实颜色？

<details>
<summary>参考答案与关联</summary>

乙更符合气体，依据是粒子间隔大且分散。示意图中的颜色可能只是标记，不能充当实物颜色的观测记录。

先区分模式图为表达结构而保留的特征与绘图约定，再从相对间隔识别物态。

`biology.picture-type-vs-object` → `physics.suke8-lower-states`

</details>

## 68. 数学 → 物理 · 用多轮启动记录评价电动机模型的稳定性

同一负载下，两台电动机分两轮启动。甲每轮10次，各成功9次。乙每轮20次，分别成功20次和14次。哪台总成功率更高且两轮表现更一致？

<details>
<summary>参考答案与关联</summary>

甲成功18次，分母为20，成功率90%。乙成功34次，分母为40，成功率85%。甲两轮均为90%，乙为100%与70%，本次甲更稳定。

把每轮启动总数作为分母，再比较总成功率和轮间波动，避免只看成功次数。

`math.percent-original-price` → `physics.compare-motor-model-performance-by-repeatable-motion`

</details>

## 69. 地理 → 物理 · 在民用发电框图中辨认发电机输出

海岸甲地风力稳定，乙地日照充足但常年微风。只考虑风资源，哪地更适合风电场？在“风吹动叶片、转轴带动发电机、线路向外输送”中，发电机输出什么形式的能量？

<details>
<summary>参考答案与关联</summary>

甲地风资源更合适。转轴向发电机输入机械能，发电机向线路输出电能。乙地日照优势不能直接代替风力条件。

从选址所依靠的自然资源出发，沿能量转化链定位发电机的输入端和输出端。

`geography.renewable-site-constraints` → `physics.suke9-lower-grid`

</details>

## 70. 生物 → 物理 · 从玩具车的运动判断电动机功能

遥控玩具车收到前进指令后，电池供电，电动机轴旋转，车轮转动。哪一项传递控制信息？哪一部件把电能转化为机械能？

<details>
<summary>参考答案与关联</summary>

前进指令传递控制信息。电动机把电能转化为轴旋转的机械能，车轮由传动机构带动。指令不承担驱动车轮所需的主要供能。

沿用细胞分工图中区分信息和能量的读图方法，分别追踪控制指令与驱动能量。

`biology.pep7u-cell-duty-connectors` → `physics.suke9-lower-mini-motor`

</details>

## 71. 数学 → 物理 · 从元件集成解释电子设备的小型化

同一功能模块用分立元件时占板面积为4平方厘米，集成后为80平方毫米。新模块占原面积几分之几？为什么不能据此说整机也缩至相同比例？

<details>
<summary>参考答案与关联</summary>

4平方厘米等于400平方毫米，80除以400得五分之一。集成减少元件间的板上连线和占位，屏幕、电池等却未必同步缩小。

统一平方单位后比较模块占位，把面积缩减的结论限定在实际比较的部件上。

`math.convert-area-units` → `physics.suke9-upper-integrated-circuit`

</details>

## 72. 语文 → 物理 · 从数据表选取能检验速度影响的两组

小车每组重复三次，质量、速度和木块平均移动距离依次为甲100克、1米每秒、2厘米，乙200克、1米每秒、4厘米，丙100克、2米每秒、8厘米。其他条件相同，选两组写一句检验速度影响的报告。

<details>
<summary>参考答案与关联</summary>

选甲、丙。小车均为100克，每组重复三次，速度从1增至2米每秒时，木块平均移动距离从2增至8厘米。本次较快的小车推动木块更远。

按实验报告中条件、重复次数与结果的顺序核对数据，先排除质量不同的比较组。

`chinese.write-an-experiment-report-with-conditions-and-a-supported-claim` → `physics.suke9-upper-kinetic-control`

</details>

## 73. 语文 → 物理 · 按信号测量或能量作用区分医学射线技术的用途

科普展要说明“读取信号”和“把能量送到目标区域”的差别。甲图画探测器收到穿过组织的X射线并重建图像，乙图画治疗区域的能量沉积分布。各图应配什么用途标签？超声成像也依靠电离射线吗？

<details>
<summary>参考答案与关联</summary>

甲标为成像，重点画出探测器接收的信号。乙标为放射治疗，重点标出目标区域的能量沉积。超声成像利用声波，不依靠电离射线。

根据说明目的选择信号路径图或能量分布图，从图中需要读出的量辨别技术用途。

`chinese.choose-expository-methods-that-make-a-feature-clear` → `physics.distinguish-ionizing-radiation-imaging-from-therapy-by-purpose-and-evidence`

</details>

## 74. 语文 → 历史 · 用创建者、地点和开放对象核对博物馆史中的“最早”

馆史记录中，甲城私藏馆1890年成立，只接待会员。乙城公立馆1902年由市政府创办，当年向所有人开放。能否据此称甲是两城最早面向公众的公立馆？

<details>
<summary>参考答案与关联</summary>

不能。甲成立早，但属私藏且只接待会员。两条记录中只有乙符合公立及向公众开放两项条件。

核对消息的适用范围时，把地点、创办者和开放对象都列出来，才能确定年代比较的对象。

`chinese.check-a-local-message-by-source-date-and-scope` → `history.compare-museum-firsts-with-their-founder-and-public-scope`

</details>

## 75. 语文 → 历史 · 用展览面向公众的活动与作品检验教育目标

展览宣称学生学会了分辨原件和复制品。参观人数、讲解次数和学生写有辨别理由的展签，哪项更能支持这个判断？举例。

<details>
<summary>参考答案与关联</summary>

展签更直接。例如学生指出展品标有现代翻制年份，不能当作出土原件。人数和次数只说明活动规模。

先把教育目标写成学生能做的事，再挑能呈现这种表现的作品作论据。

`chinese.support-an-opinion-and-respond-to-a-different-view` → `history.distinguish-a-museum-education-plan-from-visitor-learning-evidence`

</details>

## 76. 语文 → 道德与法治 · 辨认游戏约定并说明大家为什么要先听懂

新游戏要先把手放在桌上，听到鼓声才拿卡。小禾只听见“拿卡”。怎样让大家都能按约定开始？

<details>
<summary>参考答案与关联</summary>

先停下，请大家复述两个动作并试做一轮。等大家明白要听到鼓声才拿卡再开始，避免有人抢先。

听全两步指令并复述，能查出大家对游戏开始信号的理解是否一致。

`chinese.read-and-follow-a-kept-order-in-a-spoken-task` → `civics.game-rule-meaning`

</details>

## 77. 数学 → 历史 · 说明指南针使用如何帮助宋元航海

宋代海船在阴天失去日影参照。若已辨明指南针指向南的一端，面向该端时东在何侧？这件工具解决了什么问题？

<details>
<summary>参考答案与关联</summary>

东在左侧。指南针给出基本方向，便于辨别航向，不能单凭它知道船距港口还有多远。

从已知方向推定其余方位，能说明磁针怎样帮助航海者在看不到日月时辨向。

`math.cardinal-directions-anchor-and-opposites` → `history.song-navigation-compass-observation`

</details>

## 78. 数学 → 地理 · 检查公转示意图中地轴的指向

同一张平面公转图上，春秋两个位置的地轴都标了北端。延长两条轴线发现相交。图有什么问题？若改成平行还要核对什么？

<details>
<summary>参考答案与关联</summary>

公转一周内地轴指向近似不变，图上两轴应平行。还要核对北端朝同一侧，避免画反。

延长直线检验平行后再核对有向端点，可以区别倾斜方向一致和仅倾角数值一致。

`math.plane-straight-lines-extend-before-classify` → `geography.gded7-upper-tilt`

</details>

## 79. 语文 → 地理 · 用标明年份的巴西大豆分布资料判断产区扩展

同口径地图中巴西大豆种植区2000年集中在南部，2020年在中西部也出现大片色块。能说每年都连续向北扩张吗？

<details>
<summary>参考答案与关联</summary>

只能说两期对比显示种植区扩展到中西部。没有逐年资料，不能推断每年连续扩张。

保留观察时间和资料范围，能避免把两个年份的空间差异写成逐年变化。

`chinese.preserve-qualifiers-when-restating-an-observation` → `geography.limit-crop-expansion-claims-to-mapped-cultivation-areas-and-dates`

</details>

## 80. 语文 → 地理 · 从沉积、抬升和侵蚀的证据排地貌形成顺序

请把三个片段按先后排成一句话。河流切穿已露出水面的岩层，海底沙泥沉积成层，地壳抬升使岩层出露。

<details>
<summary>参考答案与关联</summary>

海底沙泥先沉积成层，后来地壳抬升使岩层出露，河流再下切侵蚀。切穿的对象必须先存在。

从动词和动作对象识别前后条件，可以把地貌形成证据整理成有根据的顺序。

`chinese.trace-a-nature-sentences-stimulus-and-visible-trace-with-its-verbs` → `geography.order-deposition-uplift-and-erosion-using-their-separate-landscape-traces`

</details>

## 81. 语文 → 地理 · 把玉米带材料分别配到生长、机械化和市场

美国玉米带资料卡写着夏季温暖、地块连片、附近有饲料厂。按作物生长、大型机械作业和销售分别配对并说明。

<details>
<summary>参考答案与关联</summary>

温暖有利于生长，连片地块便于机械连续作业，饲料厂提供购买需求。三项各说明一个环节。

按用途整理材料能把农业生产条件和市场条件分开，防止把所有优势都写成气候。

`chinese.classify-a-reading-event-checklist-by-what-each-item-helps-the-volunteer-do` → `geography.sort-corn-belt-evidence-by-growing-conditions-machinery-and-market`

</details>

## 82. 语文 → 地理 · 用企业分工和联系解释科技园集聚

科技园里甲设计零件，乙试制，丙检测后当天把问题送回甲。说明三家靠近的一项好处。

<details>
<summary>参考答案与关联</summary>

样件在设计、试制、检测之间往返路程短，检测结果能更快用于下一轮修改。

沿分工顺序追踪物件与消息的去向，能具体解释企业邻近为何有利于协作。

`chinese.several-hands-split` → `geography.gded8-upper-cluster`

</details>

## 83. 数学 → 地理 · 按受影响对象整理台风期间的交通记录

台风期间记录三件事，客轮停航、货车绕行、公交停运。先按水陆分，再按客货分，核对总数。

<details>
<summary>参考答案与关联</summary>

水运1件、陆运2件。客运2件、货运1件。两次都是3件，公交与客轮在第二次同组。

同一批交通事件可按运输方式或服务对象重新分组，合计不变能帮助检查漏记。

`math.category-switch-criterion-same-set` → `geography.gded8-upper-impact`

</details>

## 84. 语文 → 地理 · 用资源、产业与环境三类材料比较地区发展

甲乙两地矿石年产量分别为20和10万吨，加工企业分别为3和8家，河流水质达标月份分别为8和11个月。用三句话比较，能断定污染原因吗？

<details>
<summary>参考答案与关联</summary>

甲矿石年产量较大。乙加工企业较多。乙水质达标月份较多。表中没有污染来源资料，无法断定原因。

把表格每列改写成有指标和单位的比较句，便于区分资源产出、产业和环境证据。

`chinese.information-table-summary` → `geography.resources-and-development`

</details>

## 85. 数学 → 地理 · 用坡度与土层资料检验峰丛山地利用建议

峰丛山区某示例项目只选坡度不超过15度、土层厚度至少40厘米的地块。甲为15度和40厘米，乙为12度和32厘米。写出范围并判断。

<details>
<summary>参考答案与关联</summary>

坡度在0至15度之间，含两端，厚度大于或等于40厘米。甲符合，乙的土层太薄。

逐项表示含边界的取值范围，再取同时满足两项的地块，能发现只看坡度的遗漏。

`math.two-sided-inequality-match-bounds-and-endpoint-inclusion` → `geography.pep-g1-peaks`

</details>

## 86. 数学 → 地理 · 用碎屑粒度和固结证据判别沉积岩样品

班级把碎屑分成小于2毫米和至少2毫米两组。甲多为恰好2毫米的松散砾粒，乙多为3毫米的胶结圆砾。哪份更支持砾岩判断？

<details>
<summary>参考答案与关联</summary>

两者主要颗粒都进第二组，乙另有胶结成岩证据。甲只有松散颗粒，尚不能据此称岩石。

先用互斥区间判断粒度，再检查是否固结，能分清颗粒分类和岩石鉴定。

`math.survey-response-interval-options-no-overlap-no-gaps` → `geography.classify-clastic-rock-samples-with-grain-size-and-cementation`

</details>

## 87. 语文 → 地理 · 用切过弯曲岩层的错断关系判断构造先后

剖面上原本连续的弯曲岩层被一条断层切开，弯曲轮廓在两侧错开。只据这次错断，写一句有证据的先后判断。

<details>
<summary>参考答案与关联</summary>

岩层先弯曲，后发生所示错断，因为断层切开并移动的是已经弯曲的轮廓。

把观察事实和解释分开写，能说明构造先后的依据是切割关系而非画面高低。

`chinese.explain-open-ended-evidence` → `geography.order-folding-and-later-faulting-with-cross-cutting-evidence`

</details>

## 88. 语文 → 地理 · 在洪涝演练中核对通知送达、协助对象与返回条件

洪涝演练通知只写“下午到礼堂”。演练表规定三班14时到礼堂，组长联系缺席者，协助员陪同行动不便者，统一通知后返回。补全通知并写出送达检查方式。

<details>
<summary>参考答案与关联</summary>

三班同学14时到礼堂，协助员陪同行动不便者，收到统一返回通知后再返回。组长按名单核对回复并联系未回复者。

写清对象、时间、地点和事项后，再逐一核对送达和协助安排，便于发现遗漏。

`chinese.formal-notice-required-fields` → `geography.community-flood-drill-confirmation-accessible-assistance-and-return`

</details>

## 89. 语文 → 地理 · 用上游汇水与地质预警判断山地路线安全

山地研学预案规定上游无强降雨预警且沿线地质预警解除后才可申请复评。当地晴天，上游仍有预警。能把预案简写成“天晴即可走”吗？

<details>
<summary>参考答案与关联</summary>

不能。当地天晴不能代表上游无预警。应保留两项条件和申请复评这一步，现有信息不支持出发。

压缩预案时保留条件和程序，才能分清局部天气、上游汇水风险和复评权限。

`chinese.shorten-a-technical-account-without-dropping-verifiable-conditions` → `geography.tourism-mountain-rainfall-catchment-and-route-safety-decisions`

</details>

## 90. 语文 → 生物 · 对照两类动物资料检查能否把一方特点套给另一方

资料只写燕子有羽毛、蝙蝠有毛发，两者都会飞。小作者写“这两种动物都有羽毛”。请根据材料修订。

<details>
<summary>参考答案与关联</summary>

两者都会飞。材料分别记录了燕子的羽毛和蝙蝠的毛发，不能把燕子的特征写给两者。

写动物介绍时给每个特征标明资料对象，能阻止从共同运动方式推出相同体表结构。

`chinese.write-an-animal-profile-with-checked-source-details` → `biology.frog-lizard-claim`

</details>

## 91. 语文 → 生物 · 分清蝗虫取食结构与运动结构

蝗虫图卡写着口器咬碎叶片，后足蹬地跳起，翅在飞行时扇动。按取食和运动归类，并解释为什么后足与翅同组。

<details>
<summary>参考答案与关联</summary>

口器用于取食，后足和翅用于运动。后两者动作不同，都能帮助改变位置。

从动作产生的效果确定分类依据，可以把外形不同但同属运动功能的结构放在一起。

`chinese.classify-a-reading-event-checklist-by-what-each-item-helps-the-volunteer-do` → `biology.locust-feed-motion`

</details>

## 92. 历史 → 生物 · 按化石部位和年代辨认人类演化的多条线索

模拟化石记录甲距今80万年，保存下肢骨。乙距今30万年，保存颅骨。哪份更早？能否凭此证明脑容量随时间增加？

<details>
<summary>参考答案与关联</summary>

甲更早。甲缺少颅骨，不能比较两者脑容量，更不能据这两份资料推出变化趋势。

按距今年数排序后还要核对遗存部位，时间关系不能代替同一指标的比较。

`history.early-human-sites-map` → `biology.human-evolution-mosaic-trait-evidence`

</details>

## 93. 语文 → 生物 · 用分支关系解释人类与现代类人猿的联系

示意树显示共同祖先的一支通向现代人，另一支通向现代黑猩猩。把“人和黑猩猩有共同祖先”改为“人从现代黑猩猩变来”是否准确？

<details>
<summary>参考答案与关联</summary>

不准确。两者都在分支末端，分叉处才表示共同祖先。可简写为“两支同祖”。

精简科学说明时要保留分支关系，不能把并列的两个末端改成先后相生。

`chinese.shorten-a-technical-account-without-dropping-verifiable-conditions` → `biology.pep8l-ancestor-tree-tips`

</details>

## 94. 语文 → 生物 · 区分可能适居的环境线索与生命存在证据

某行星报告称发现液态水可能存在的线索，作者提出那里或有生命。请将发现和推测分栏。

<details>
<summary>参考答案与关联</summary>

发现栏写可能存在液态水的线索。推测栏写或有生命。前者只涉及环境条件，尚未发现生命本身。

区分报告中观察到的现象与提出的假说，有助于判断证据能支持多强的结论。

`chinese.keep-a-proposed-explanation-separate-from-reported-facts` → `biology.separate-habitability-clues-from-direct-evidence-of-life-in-a-planet-report`

</details>

## 95. 数学 → 生物 · 读现成的示意条带和参照，区分尺寸线索与分子身份

一张现成示意图上，甲乙条带与同一参照线齐平。有人说“同一种会等高，所以等高就一定是同一种”。指出推理问题。

<details>
<summary>参考答案与关联</summary>

把原命题倒过来需要另证。图中同高度只能支持尺寸相近，两个身份不同但尺寸相近的对象也可能等高。

检查逆命题是否成立，有助于区分图上尺寸信息与唯一身份判断。

`math.converse-swap-hypothesis-conclusion-test-counterexample` → `biology.biotech-gel-readout-migration-and-identity-uncertainty`

</details>

## 96. 道德与法治 → 英语 · 把英文网络建议里的限制和准许对象同时填入表内

阅读“Only team leaders may view the list. Do not post it online.”表格中的可查看者和禁止行为分别填什么？

<details>
<summary>参考答案与关联</summary>

可查看者为组长，禁止行为为把名单发到网上。组长也受发布限制。

把个人信息的查看权限与传播权限分开，能读准英语建议中only和禁止句各自限定的内容。

`civics.private-info` → `english.fltrp-eight-upper-distinct-advice-table`

</details>

## 97. 语文 → 英语 · 分辨英文艺术报道中材料本身与它扮演的形象

读“The artist turned wire into a flock of birds. The silver lines look like wings.”材料、形象和比喻里的相似点分别是什么？

<details>
<summary>参考答案与关联</summary>

材料是金属丝，表现的是鸟群，银色线条的形状像翅膀。作品没有使用真的鸟翼。

从比喻中分清被描写的材料和借来的形象，可以准确理解英文艺术报道。

`chinese.compare-personification-metaphor` → `english.fltrp-wusi-eight-upper-distinct-material-role`

</details>

## 98. 语文 → 英语 · 用英语把画作的线条特征和观看感受联系起来

同学只写“The painting feels restless.”画上有短促且反复转折的黑线。用一句英语补出看得见的理由。

<details>
<summary>参考答案与关联</summary>

The short black lines turn sharply again and again, so the painting feels restless to me. 短线和急转是可见特征，感受属于观看者。

把笼统的评价改成可观察的细节，能让英文观画感受有具体依据。

`chinese.replace-a-vague-adjective-with-two-observed-details` → `english.fltrp-wusi-eight-upper-distinct-painted-movement`

</details>

## 99. 语文 → 英语 · 从英语谈话和资料区分艺术形式、片种线索及制作证据

读“I love this cartoon. The team moved clay figures a little and took a photo each time.”分别找出评价、片种和制作线索。

<details>
<summary>参考答案与关联</summary>

I love表达喜爱，cartoon提示动画片，逐次移动泥偶并拍照是定格制作线索。喜爱本身不能证明制作方法。

把可核对的动作记录与个人评价分栏，能从英语访谈中提取制作证据。

`chinese.fact-opinion-language-evidence` → `english.compare-art-form-and-production-claims-from-english-descriptions`

</details>

## 100. 生物 → 英语 · 从英文动物说明中辨认信息传递者、内容和接收者

读“A bird calls to warn its chicks of danger. They hide.”用英语列出发信者、内容和接收者。hide属于哪一项？

<details>
<summary>参考答案与关联</summary>

A bird，danger，its chicks。hide是雏鸟的反应，不是警报内容。

先把信号与接收后的动作分开，能避免把动物的反应译成传递的信息。

`biology.sense-response` → `english.fltrp-wusi-nine-distinct-animal-distance`

</details>

## 101. 语文 → 英语 · 在英文用途清单中区分文中提及与另找例子

阅读“Paper is used for books, bags and more.”书、袋子和纸灯中，哪两项可标为原文列举？其余一项怎样标？

<details>
<summary>参考答案与关联</summary>

books和bags是文中例子。纸灯可列为自己补充的用途，and more表示还有其他用途但未逐项点名。

识别列举未尽的提示语，可以把材料中明确出现的用途和读者补充的例子分开。

`chinese.use-an-ellipsis-to-indicate-more-examples-of-one-kind` → `english.mark-which-satellite-uses-are-explicitly-mentioned-before-giving-new-examples`

</details>

## 102. 数学 → 英语 · 在英语健康手记中用可核对的记录说明习惯改变

两周各记录七天步行时间，合计84分钟和105分钟。用英文写一句含日均值的对比，不推断每天都增加。

<details>
<summary>参考答案与关联</summary>

I walked for an average of 12 minutes a day in week one and 15 in week two. 两个总数各除以7，不能由平均数推知逐日变化。

用相同天数换算日均值，能让英语习惯手记里的变化有可复核的依据。

`math.mean-by-equal-sharing-redistribution` → `english.wellness-entry-compare-habit-evidence-and-a-reviewable-change`

</details>

## 103. 语文 → 英语 · 用观察位置与动作时序写英语比赛片段

你从终点旁看见选手先回头，再冲线，最后举手。用英语写出观察点和动作顺序，不猜测内心。

<details>
<summary>参考答案与关联</summary>

From beside the finish line, I saw the runner look back, cross the line and then raise a hand. 句中没有推测回头的原因。

从观察位置筛选确实能看到的动作，再按次序组织英语比赛片段，能区分见闻和猜测。

`chinese.write-a-scene-from-a-single-picture-with-inference-marked` → `english.sport-scene`

</details>

## 104. 道德与法治 → 语文 · 用有代表性的事例表现人物稳定的特点

说小青乐于助人，选“她有一顶红帽子”还是“她扶起摔倒的同学”？还想知道什么？

<details>
<summary>参考答案与关联</summary>

选扶起同学。这个动作表现了帮助别人。还可以问她平时怎样帮助大家。

先选能看出品质的行动，再积累其他事例，能让人物介绍有根据。

`civics.pep-one-lower-example-story` → `chinese.select-a-representative-incident-to-write-a-character`

</details>

## 105. 道德与法治 → 语文 · 由一连串分工读出大家想帮忙的急切

三人一起布置教室，小林搬书，小安摆书，你贴标签。你没来又没有告诉大家，谁可能多做事？怎样改进？

<details>
<summary>参考答案与关联</summary>

搬书或摆书的同伴还得贴标签。应提前告诉大家，商量换工或约好补做。

顺着每个人的分工读出少做的一步会落到谁身上，能看清个人参与对集体的影响。

`civics.labor-fair-share` → `chinese.several-hands-split`

</details>

## 106. 数学 → 道德与法治 · 用活动前后变化说明共同规则的作用

试行排队取球前后，每天同样观察十分钟，争抢从7次变成2次。少了几次？可以怎样描述变化？

<details>
<summary>参考答案与关联</summary>

少了5次。试行后这段时间争抢较少，还要再观察几天才能知道变化能否保持。

用相同观察时长下的差数说明规则实施前后的变化，比只说秩序好了更清楚。

`math.pep2b-sum-or-gap` → `civics.rule-and-effect`

</details>

## 107. 道德与法治 → 语文 · 用实物或记录介绍习俗和人物的一件事

班级图书角里，你把借走的书放回原位并登记。怎样用一条记录向同学说明自己尽了什么责任？

<details>
<summary>参考答案与关联</summary>

可以展示写有归还日期和书名的登记行，说明按时还书并放回原处，方便别人找到。

用具体记录介绍一件已经完成的小事，让共同生活中的责任有可查的行动依据。

`civics.shared-life-contribution` → `chinese.connect-a-local-custom-or-role-model-to-a-documented-action`

</details>
