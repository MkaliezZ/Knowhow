// Movable models of structure and function. The colours are conventions, not literal blood colours.
// Values in the diagrams illustrate textbook relationships and do not describe individuals.
const humanLabs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip,tree,person,card}=projectLabKit('human861');
  const topics={
    '2.0':['biology.bnu-seven-lower-folio-3',"从餐盘图区分食物名与营养成分"],
    '2.1':['biology.food-nutrient-columns',"将食物名称和营养物质分栏"],
    '2.2':['biology.balanced-meal-diversity-and-pattern',"用食物组和长期饮食模式评价均衡"],
    '2.3':['biology.bnu-seven-lower-folio-21',"分清膳食资料中的单次和长期观察"],
    '2.4':['biology.bnu-seven-lower-folio-23',"按膳食结构图合并同类食物"],
    '2.5':['biology.bnu-seven-lower-folio-24',"从图层名称读出多种食物并列关系"],
    '2.6':['biology.bnu-seven-lower-folio-25',"从每百克数值换算记录份量"],
    '2.7':['biology.bnu-seven-lower-folio-26',"按表中同一成分汇总不同餐次"],
    '2.8':['biology.bnu-seven-lower-folio-30',"解读谷物豆类成分表的缺测记号"],
    '2.9':['biology.bnu-seven-lower-folio-31',"同一蔬果在两种份量下的成分换算"],
    '2.10':['biology.bnu-seven-lower-folio-32',"用比例核对奶类成分折算"],
    '2.11':['biology.bnu-seven-lower-folio-4',"读懂营养成分表的符号图例"],
    '2.12':['biology.bnu-seven-lower-folio-5',"对齐成分表的行列再读结果"],
    '2.13':['biology.bnu-seven-lower-folio-58',"区分储存能量的食物与利用者"],
    '2.14':['biology.bnu-seven-lower-folio-59',"从每克能量表换算整份数值"],
    '2.15':['biology.bnu-seven-lower-folio-6',"按是否供能整理六类营养物质"],
    '2.16':['biology.bnu-seven-lower-folio-7',"从分类表找到维生素的位置"],
    '2.17':['biology.bnu-seven-lower-folio-9',"按同一质量比较食物成分"],
    '2.18':['biology.comparing-food-energy-questions',"区分一种食物的能量数值与不同食物的比较问题"],
    '2.19':['biology.fiber-category-scope',"区分膳食纤维这一类别与其中一种成分"],
    '2.20':['biology.food-groups-versus-items',"区分食物品名的数量和类别的数量"],
    '2.21':['biology.food-label-nutrient-per-portion',"把每百克营养标签换成实际食用份量"],
    '2.22':['biology.food-table-multiple-units',"从常见食物成分表中为数值配回正确单位"],
    '2.23':['biology.plan-actual-revision',"区分家庭膳食项目里的计划、实际记录与修订理由"],
    '2.24':['biology.pyramid-legend-daily-scope',"读膳食宝塔图时保留图注中的对象与时段"],
    '2.25':['biology.six-nutrients-energy-or-body-roles',"把六类营养物质按主要作用归纳"],
    '2.26':['biology.trace-dash-zero',"区分食物成分表中未测定、痕量和零值"],
    '2.27':['biology.vitamin-table-headings',"分辨维生素表中的物质名称与食物来源"],
    '2.28':['biology.diet-days-denominator',"统一膳食记录的天数和数量单位"],
    '2.29':['biology.taste-versus-diet',"识别口味调查不能回答的膳食问题"],
    '3.0':['biology.north-r354-portrait-to-achievement',"把循环研究和遗传物质结构研究归给相应人物"],
    '3.1':['biology.bnu-seven-lower-folio-47',"从每搏量估算一分钟输出量"],
    '3.2':['biology.bnu-seven-lower-folio-54',"说明心肌自身也需要物质运输"],
    '3.3':['biology.vessel-wall-lumen-capillary-exchange',"根据管壁、管腔与交换任务比较三类血管"],
    '3.4':['biology.venous-valves-flow-and-backflow',"用单向流动证据解释静脉瓣的作用"],
    '3.5':['biology.bnu-seven-lower-folio-40',"以心脏为参照判定血管流向"],
    '3.6':['biology.bnu-seven-lower-folio-41',"比较管壁厚薄和交换任务"],
    '3.7':['biology.bnu-seven-lower-folio-42',"从血流示意区分汇合和分支"],
    '3.8':['biology.bnu-seven-lower-folio-43',"解释心脏被比作泵的依据"],
    '3.9':['biology.bnu-seven-lower-folio-44',"按连接关系辨认心房和心室"],
    '3.10':['biology.bnu-seven-lower-folio-45',"按瓣膜方向排除倒流路线"],
    '3.11':['biology.bnu-seven-lower-folio-48',"追踪肺循环和体循环的连接点"],
    '3.12':['biology.bnu-seven-lower-folio-49',"分开读血管名称和血中含氧信息"],
    '3.13':['biology.bnu-seven-lower-folio-52',"从血管分类图辨认三种名称"],
    '3.14':['biology.bnu-seven-lower-folio-56',"由返回路径检验循环说法"],
    '3.15':['biology.bnu-seven-lower-folio-57',"区分血流史料与现代结构解释"],
    '3.16':['biology.cardiovascular-word-scope',"从学科名称辨认心脏与血管的共同范围"],
    '3.17':['biology.circulation-oxygen-nutrients-waste-systems',"比较循环图上气体、营养和废物的不同交换站"],
    '3.18':['biology.coronary-vessels-supply-heart-muscle',"从冠脉支路解释心肌本身也需要供血"],
    '3.19':['biology.harvey-circuit-inference',"从循环这一结论辨认血液返回的必要环节"],
    '3.20':['biology.heart-chambers-valves-directed-flow',"按四心腔与瓣膜追踪心内血流"],
    '3.21':['biology.heart-structure-function-question',"分辨心脏结构问题与功能问题"],
    '3.22':['biology.heart-vessel-flow-direction',"以相对心脏的流向区分动脉静脉"],
    '3.23':['biology.placenta-umbilical-exchange-path',"用胎盘和脐带模型追踪胎儿与母体物质交换"],
    '3.24':['biology.pulmonary-systemic-loops-trace',"连读体循环与肺循环的闭合路径"],
    '3.25':['biology.vessel-observation-description',"区分血管图中的形态信息和血流信息"],
    '3.26':['biology.suke-r356-vessels-and-heart',"从名称理解心血管一词指向哪些结构"],
    '8.0':['biology.visual-path-optics-retina-brain',"用三段路径解释眼球成像到视觉形成"],
    '8.1':['biology.bnu-seven-lower-folio-100',"区分眼球成像与视觉产生的地点"],
    '8.2':['biology.bnu-seven-lower-folio-101',"比较眼球图中的焦点与视网膜位置"],
    '8.3':['biology.bnu-seven-lower-folio-102',"读视觉资料调查中的人数与比例"],
    '8.4':['biology.bnu-seven-lower-folio-103',"在听觉路径中区分外耳中耳和内耳"],
    '8.5':['biology.bnu-seven-lower-folio-104',"比较嗅觉和味觉感受部位"],
    '8.6':['biology.bnu-seven-lower-folio-105',"解读职业资料中的嗅觉描述"],
    '8.7':['biology.bnu-seven-lower-folio-106',"依据刺激类别整理皮肤感觉"],
    '8.8':['biology.bnu-seven-lower-folio-108',"识别视觉图中的物与像"],
    '8.9':['biology.bnu-seven-lower-folio-144',"将眼球成像图与模型接收面对照"],
    '8.10':['biology.bnu-seven-lower-folio-98',"把不同环境信息与感受器配对"],
    '8.11':['biology.bnu-seven-lower-folio-99',"在眼球模型中定位视网膜"],
    '8.12':['biology.eye-layer-match',"把眼球剖面中的通光、折光和感光结构配对"],
    '8.13':['biology.eye-model-adjustable-focus-plan',"用可调眼球模型检验成像位置和矫正方向"],
    '8.14':['biology.eye-screen-mapping',"按成像任务对应眼球模型的部件"],
    '8.15':['biology.hearing-aid-path',"按接收、转换和传递解释听觉辅助装置图"],
    '8.16':['biology.hearing-air-vibration-signal-route',"沿外耳、中耳、内耳和脑追踪听觉"],
    '8.17':['biology.illusion-check',"用等长纸条复核视觉判断"],
    '8.18':['biology.sense-response',"把比赛信号、感受器与应答动作分开记录"],
    '8.19':['biology.vision-correction-focus-relative-retina',"用焦点相对视网膜的位置辨认近视远视模型"],
    '9.0':['biology.bnu-seven-lower-folio-135',"整理运动系统结构与作用的对应关系"],
    '9.1':['biology.movement-parts',"把接球过程拆成判断来向与骨骼运动"],
    '9.2':['biology.connect-bird-chest-support-and-muscle-to-wing-motion-by-reading-two-diagrams',"联读鸟的胸骨、胸肌与翼图解释拍翼"],
    '9.3':['biology.blood-flow-chart-parts',"从堆叠柱形图分别读取肌肉血流量和总量"],
    '9.4':['biology.bnu-seven-lower-folio-116',"区分运动中的支撑和动力"],
    '9.5':['biology.bnu-seven-lower-folio-117',"分清骨骼与运动系统的范围"],
    '9.6':['biology.bnu-seven-lower-folio-121',"把关节归入骨连结"],
    '9.7':['biology.bnu-seven-lower-folio-122',"在关节图中配对凸面和凹面"],
    '9.8':['biology.bnu-seven-lower-folio-123',"用角度记录描述关节活动"],
    '9.9':['biology.bnu-seven-lower-folio-127',"区分骨骼肌的肌腹与肌腱"],
    '9.10':['biology.bnu-seven-lower-folio-129',"按位置和动作归类肌肉资料"],
    '9.11':['biology.bnu-seven-lower-folio-130',"用协作关系解释肘部动作"],
    '9.12':['biology.bnu-seven-lower-folio-131',"将肘关节对应到杠杆模型的支点"],
    '9.13':['biology.bnu-seven-lower-folio-133',"用关节面的结构解释活动顺畅"],
    '9.14':['biology.bnu-seven-lower-folio-134',"从下蹲姿态图辨认膝部角度变化"],
    '9.15':['biology.bone-joint-muscle-pull-and-lever',"用骨的转动与相对肌群说明屈伸"],
    '9.16':['biology.jishao-r357-neck-comparison',"用跨时期骨骼证据提出长颈鹿演化问题"],
    '9.17':['biology.joint-support-and-stability',"用关节结构解释灵活性与稳定性"],
    '12.0':['biology.animal-levels-organ-versus-system',"依据组成与任务区分动物的器官和系统"],
    '12.1':['biology.bnu-seven-lower-folio-1',"从一次投篮看多个系统配合"],
    '12.2':['biology.bnu-seven-lower-folio-132',"识别运动中能源与执行系统的配合"],
    '12.3':['biology.bnu-seven-lower-folio-136',"用一项活动串联人体不同系统"],
    '12.4':['biology.bnu-seven-lower-folio-33',"分清运输系统与其他系统的协作"],
    '12.5':['biology.classification-parent-check',"按同一层级检验生物概念间的包含关系"],
    '12.6':['biology.flowering-plant-organ-levels',"从根茎叶花果实种子辨识开花植物结构层次"],
    '12.7':['biology.north-r358-animal-plant-evidence',"区别学说史中的交流事件和著作发表"],
    '12.8':['biology.north-r358-circulation-as-system',"从共同任务解释多个器官为什么归到一个系统"],
    '12.9':['biology.north-r358-levels-compared',"在两条层次图中核对系统所在的位置"],
    '12.10':['biology.pep7u-muscle-caption-scale',"依据图注判断同一生物的整体和局部"],
    '12.11':['biology.pep7u-parallel-organ-levels',"辨别动植物结构层次中相同的名称"],
    '12.12':['biology.plant-animal-level-gap',"对读结构层次图时核实两条路径经过的层次"],
    '12.13':['biology.puberty-structure-location',"分清青春期生理变化涉及的器官和局部结构"],
    '12.14':['biology.jishao-r357-organ-and-cell',"把卵巢和卵细胞分别填入器官与细胞栏"],
    '12.15':['biology.movement-coordination-supporting-systems',"用动作与供氧图说明运动中的多系统协作"],
    '12.16':['biology.suke-r356-cell-not-organ',"区分生殖系统、器官和细胞名称"],
    '13.0':['biology.digestive-site-and-nutrient-journey',"按运输路径追踪典型营养物质的消化与吸收"],
    '13.1':['biology.bnu-seven-lower-folio-10',"辨认食物经过的连续管道"],
    '13.2':['biology.bnu-seven-lower-folio-11',"给消化腺和分泌物配对"],
    '13.3':['biology.bnu-seven-lower-folio-13',"区分小碎块与小分子"],
    '13.4':['biology.bnu-seven-lower-folio-14',"辨别咀嚼感受和成分解释"],
    '13.5':['biology.bnu-seven-lower-folio-15',"将牙齿和舌的机械作用分开"],
    '13.6':['biology.bnu-seven-lower-folio-16',"追踪淀粉消化的最终去向"],
    '13.7':['biology.bnu-seven-lower-folio-17',"在消化路线中定位主要吸收部位"],
    '13.8':['biology.bnu-seven-lower-folio-29',"按消化和吸收两类任务整理复习卡"],
    '13.9':['biology.bnu-seven-lower-folio-64',"将气流路径与食物流向区分开"],
    '13.10':['biology.bnu-seven-lower-folio-72',"连接消化呼吸和循环的能量任务"],
    '13.11':['biology.bnu-seven-lower-folio-73',"辨别代谢废物与消化道残渣"],
    '13.12':['biology.digestive-absorption-villi',"用小肠绒毛解释吸收效率"],
    '13.13':['biology.digestive-tract-versus-glands',"分画食物通路和消化液进入消化道的路线"],
    '13.14':['biology.mouth-task-split',"根据动作词区分牙齿和舌在口腔中的分工"],
    '13.15':['biology.physical-digestion-versus-enzymatic-breakdown',"用分子和颗粒的不同变化辨认消化方式"],
    '13.16':['biology.swallowed-seed-route',"区分未分解食物残渣的去向和营养物质的吸收"],
    '22.0':['biology.airflow-versus-gas-exchange-compartments',"分开解释空气进出肺与气体跨肺泡壁"],
    '22.1':['biology.vital-capacity-label',"区分肺活量记录与呼吸次数统计"],
    '22.2':['biology.alveolar-diffusion',"用浓度差说明肺泡气体交换方向"],
    '22.3':['biology.alveoli-structure-short-diffusion-path',"用肺泡数量、壁厚和毛细血管解释交换效率"],
    '22.4':['biology.bnu-seven-lower-folio-63',"从气体成分表比较呼出和吸入"],
    '22.5':['biology.bnu-seven-lower-folio-65',"用肺泡的数量和薄壁解释交换"],
    '22.6':['biology.bnu-seven-lower-folio-66',"从模型读胸廓活动的相对位置"],
    '22.7':['biology.bnu-seven-lower-folio-68',"联系胸廓扩张与气流方向"],
    '22.8':['biology.bnu-seven-lower-folio-69',"根据浓度差判断氧的扩散方向"],
    '22.9':['biology.bnu-seven-lower-folio-70',"把组织换气与细胞耗氧相连"],
    '22.10':['biology.bnu-seven-lower-folio-71',"按交换两端区分肺通气和肺换气"],
    '22.11':['biology.ventilation-pressure-volume-chain',"用胸廓体积和气压的先后变化解释吸呼气"],
    '38.0':['biology.reflex-arc-order-and-broken-link',"用反射弧顺序解释反应或中断"],
    '38.1':['biology.bnu-seven-lower-folio-89',"按信息传递路线排列反射弧"],
    '38.2':['biology.bnu-seven-lower-folio-92',"用是否需要学习区分两类反射"],
    '38.3':['biology.bnu-seven-lower-folio-93',"解释后天反应与环境经验的联系"],
    '38.4':['biology.bnu-seven-lower-folio-97',"辨别反射弧比喻中的信息环节"],
    '38.5':['biology.reflex-boundary',"给反射弧各环节标明信号交接对象"],
    '38.6':['biology.reflex-record',"从反射观察中区分直接现象和机制解释"],
    '38.7':['biology.ski-feedback',"用滑行动作的前后变化辨认调节反馈"],
    '39.0':['biology.airway-route-and-conditioning',"追踪空气经过的呼吸道及其处理作用"],
    '39.1':['biology.airway-classification-tree',"核对呼吸系统概念图中的上下级关系"],
    '39.2':['biology.bnu-seven-lower-folio-20',"在食物通路中排除呼吸道结构"],
    '39.3':['biology.bnu-seven-lower-folio-53',"区分循环系统和呼吸系统的职责"],
    '39.4':['biology.breath-path-branch',"沿单向箭头辨认两瓶石灰水对应的气流"],
    '39.5':['biology.shared-pharynx-air-food-and-epiglottis',"在咽部示意图上分清食物和空气走向"],
    '39.6':['biology.test-a-diaphragm-model-for-leaks-before-interpreting-lung-balloon-motion',"用密封对照解释呼吸运动模型中的气球变化"],
    '39.7':['biology.voice-vibration-structure',"区分气流经过的通路和发声时振动的结构"],
    '42.0':['biology.movement-system-links',"同一运动情景中区分几个系统的表现"],
    '42.1':['biology.bnu-seven-lower-folio-115',"说明调节和执行在整体活动中的配合"],
    '42.2':['biology.bnu-seven-lower-folio-2',"把营养物质的去向连成线索"],
    '42.3':['biology.body-needs-systems',"按生活情境中的问题区分人体各系统的任务"],
    '42.4':['biology.systems-joint-transport',"从单元概念图辨认多个系统的共同联系"],
    '42.5':['biology.regulation-map',"按结构和调节方式整理人体生命活动概念图"],
    '42.6':['biology.suke-r356-heart-and-lung-language',"从词语中辨清心与肺所指的器官"],
    '42.7':['biology.suke-r356-respiration-index',"按呼吸与循环两条线索查找复习材料"],
    '48.0':['biology.bnu-seven-lower-folio-39',"区分全血和血液成分的名称"],
    '48.2':['biology.blood-cell-renewal-from-marrow',"用造血过程解释血液成分如何不断更新"],
    '48.3':['biology.blood-components-structure-roles',"按血液成分分辨运输、防御和凝血"],
    '48.4':['biology.bnu-seven-lower-folio-34',"从血液组成图读出两大部分"],
    '48.5':['biology.bnu-seven-lower-folio-36',"辨认红细胞形状和运输作用"],
    '48.6':['biology.bnu-seven-lower-folio-37',"区分白细胞与血小板的主要任务"],
    '49.0':['biology.endocrine-gland-hormone-target-map',"用腺体、激素与典型功能核验调节图"],
    '49.1':['biology.bnu-seven-lower-folio-113',"比较神经调节与激素调节的关键词"],
    '49.2':['biology.bnu-seven-lower-folio-111',"区分胰腺两类分泌物的去向"],
    '49.3':['biology.bnu-seven-lower-folio-109',"沿血液路线追踪激素信息"],
    '49.4':['biology.bnu-seven-lower-folio-114',"确认激素含量与作用描述的边界"],
    '49.5':['biology.bnu-seven-lower-folio-86',"分清人体调节任务的两条线索"],
    '49.6':['biology.hormone-blood-route-versus-nerve',"从信号载体与路径区分激素调节和神经调节"],
    '58.0':['biology.neuron-structure-signal-flow',"根据神经元结构图追踪信息传递"],
    '58.1':['biology.bnu-seven-lower-folio-88',"用箭头区分神经元各部分的作用"],
    '58.2':['biology.bnu-seven-lower-folio-87',"确认脑与脊髓所属的系统分区"],
    '58.3':['biology.bnu-seven-lower-folio-94',"把大脑皮层放回神经系统层级"],
    '58.4':['biology.assistive-arm',"区分仿生手臂接收的信号和产生的动作"],
    '58.5':['biology.neural-system-central-peripheral-roles',"按信息处理和通路区分中枢与周围神经系统"],
    '70.0':['biology.urine-data-comparing-fluid-spots',"比较血浆、原尿和尿液的组成线索"],
    '70.1':['biology.bnu-seven-lower-folio-78',"在肾单位图中分清结构层级"],
    '70.2':['biology.bnu-seven-lower-folio-80',"用滤过与重吸收核对简化水量账"],
    '70.3':['biology.dialysis-membrane-model-vs-nephron',"从示意图比较透析膜选择性和肾单位两个过程"],
    '70.4':['biology.glomerular-filtration-versus-reabsorption',"用肾单位分区图辨认滤过与重吸收"],
    '73.0':['biology.bnu-seven-lower-folio-84',"区分汗液中的物质和排出结构"],
    '73.1':['biology.bnu-seven-lower-folio-74',"归纳人体排出的主要代谢产物"],
    '73.2':['biology.bnu-seven-lower-folio-75',"以共同单位汇总水分的多种去向"],
    '73.3':['biology.bnu-seven-lower-folio-83',"把皮肤中的不同腺体与分泌物对应"],
    '73.4':['biology.bnu-seven-lower-folio-85',"将水分排出途径归入不同器官"],
    '77.0':['biology.bnu-seven-lower-folio-125',"从弯曲形态理解人体支撑结构"],
    '77.1':['biology.bnu-seven-lower-folio-118',"在长骨图中辨认骨干和两端"],
    '77.2':['biology.bnu-seven-lower-folio-119',"给骨膜和骨髓配对结构位置"],
    '77.3':['biology.bnu-seven-lower-folio-120',"区分骨的硬度和韧性描述"],
    '77.4':['biology.bnu-seven-lower-folio-124',"在人体骨架中区分中轴与四肢"],
    '78.0':['biology.suke-r356-heart-rate-versus-count',"区分心率与一段时间内的总次数"],
    '78.1':['biology.bnu-seven-lower-folio-46',"换算心脏搏动记录的时间基准"],
    '78.2':['biology.bnu-seven-lower-folio-50',"对齐脉搏次数记录的时长"],
    '78.3':['biology.bnu-seven-lower-folio-51',"读运动前后的脉搏变化顺序"],
    '78.4':['biology.heartbeat-time-base',"把水蚤心跳记录换算到同一时长"],
    '109.0':['biology.bnu-seven-lower-folio-79',"按尿液行进顺序连接器官"],
    '109.1':['biology.urinary-organs-route-and-functions',"从尿液去向区分产生、输送、储存和排出"],
    '122.0':['biology.pupil-light-adjustment-versus-lens-focus',"区分瞳孔改变进光量与晶状体调整焦点"],
    '122.1':['biology.bnu-seven-lower-folio-145',"从光路示意中区分物体和接收面"],
    '132.0':['biology.bnu-seven-lower-folio-90',"比较反应时间数据的平均值"],
    '132.1':['biology.standardize-the-reading-edge-in-a-ruler-catch-observation',"统一抓尺时的读数边缘，辨别观察规则造成的系统差异"],
    '141.0':['biology.bnu-seven-lower-folio-95',"用图例解读大脑皮层功能区"],
    '145.0':['biology.excretion-versus-egestion-body-routes',"按废物来源区分排泄和排遗"],
    '146.0':['biology.separate-air-and-bone-transmission-in-perception-of-ones-own-voice',"用两条传声路径解释自己说话与听回放的音色差异"],
    '148.0':['biology.bnu-seven-lower-folio-55',"在淋巴回流图中寻找汇入点"],
    '149.0':['biology.blood-pressure-two-values-and-state',"按收缩与舒张阶段解释课堂血压记录的两个读数"],
    '150.0':['biology.lung-volume-curve-cycle',"在肺容量曲线上区分波动幅度和完整周期数"],
    '152.0':['biology.innate-and-conditioned-reflex-evidence',"从前后行为证据辨别先天与习得的反射"],
  };
  const red='#bb3c41',redbg='#ffe1d4',navy='#2d5684',aqua='#368eae',pale='#f5fbfa',brown='#954436',rose='#e8a096',violet='#654b85';
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e5f1ef')=>b(0,0,360,200,c,0);
  const ellipse=(x,y,rx,ry,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const mark=(x,y,w,s,on=false,c=gold)=>b(x-w/2,y-15,w,30,on?c:paper,7,on?ink:'#aacdc5')+fit(x,y+5,s,w-9,ink,14);
  const tabs=(i,n,a,y=177)=>a.map((s,j)=>tap(i,j,mark(10+(j+.5)*340/a.length,y,340/a.length-5,s,j===n))).join('');
  const rail=(n,i,lo,hi,y=176,x=37,w=286)=>{
    const step=w/(hi-lo),count=Math.min(10,Math.round(hi-lo));
    return l(x,y,x+w,y,'#b8cecb',5)+r(count+1,j=>d(x+w*j/count,y,3,teal))+grip(x+step*(n-lo),y,i,step)+fit(x-(lo>999?30:20),y+4,lo,31,ink,12)+fit(x+w+(hi>999?30:20),y+4,hi,31,ink,12);
  };
  const arrow=(x,y,u,v,c=jade,w=2)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8-4L-8 4Z',c,c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const flow=(s,c,w=8,active=false)=>p(s,'none',c,w)+(active?'<path class="flow-pulse" d="'+s+'" fill="none" stroke="white" stroke-linecap="round" stroke-width="'+(w*.34)+'" stroke-dasharray="6 12"/>':'');
  const chevron=(x,y,angle=0,c=ink)=>at(x,y,p('M-4-5L2 0L-4 5','none',c,2.7),1,angle);
  const fmt=x=>String(Math.round(x*100)/100);
  const add=(key,prompt,controls,view)=>{
    const [id,title]=topics[key];
    if(labs[id])throw Error('Duplicate biology task '+id);
    lab(id,title,'body861-'+key.replace('.','-'),prompt,controls,key.startsWith('2.')?'核对记录与依据':'对照结构与过程',(v,show)=>view(...v,show));
  };
  const lungShape=(x,y,s=1)=>at(x,y,
    p('M-4-18Q-19-20-25 3Q-33 30-6 16L-3 8Z',rose,brown,1.5)+p('M4-18Q18-20 25 3Q31 27 9 17L4 9Z',rose,brown,1.5)+
    p('M0-26V-5L-17 6M0-5L15 6M-11 2V12M10 2V11','none',ivory,3),s);
  // Follow the loop from the patient's right heart (on the left of the screen).
  const heartSteps=['右心房','右心室','肺动脉','肺部交换','肺静脉','左心房','左心室','主动脉','组织交换','腔静脉'];
  const bloodNotes=[
    '上下腔静脉送回的血先进入右心房。','三尖瓣使血从右心房进入右心室。','离心的肺动脉把含氧较少的血送往肺。','血中二氧化碳进入肺泡，肺泡中的氧进入血液。',
    '回心的肺静脉把含氧较多的血送进左心房。','左心房从肺静脉接收血液。','二尖瓣使血从左心房进入左心室。',
    '左心室将血射入主动脉，进入体循环。','在图示体组织处，氧进入组织，二氧化碳进入血液。','腔静脉中的血返回右心房，循环闭合。'];
  function heartView(n,k,show){
    const tubes=[
      ['M146 79V111',blue],['M146 111H84V27H153',blue],['M207 27H273V79H214',red],['M214 79V111',red],
      ['M214 111H310V146H209',red],['M151 146H48V79H146',blue]];
    const current=[0,1,1,1,2,3,4,4,5,5][n];
    const pts=[[146,79],[146,111],[84,44],[180,26],[273,44],[214,79],[214,111],[310,111],[180,146],[48,79]];
    const c=n===3||n===8?jade:n>3&&n<8?red:blue;
    const art=bg(pale)+tubes.map(([s,col],j)=>flow(s,col,9,j===current)).join('')+
      l(69,79,100,79,pale,16)+flow('M65 79H102',blue,9,current===5)+
      [[84,62,-90],[126,27,0],[235,27,0],[273,59,90],[310,131,90],[264,146,180],[100,146,180],[48,109,-90],[107,79,0],[249,79,180]].map(([x,y,a])=>chevron(x,y,a,paper)).join('')+
      b(110,58,140,72,'#f6b8a5',18,brown,2)+b(176,61,8,66,ivory)+r(4,j=>{
        const h=[0,1,5,6][j],x=pts[h][0],y=pts[h][1];
        return b(x-28,y-14,56,27,n===h?gold:j<2?sky:redbg,8,ink)+fit(x,y+5,heartSteps[h],50,ink,14);
      })+r(2,j=>at(146+68*j,94,p('M-9-3L0 3L9-3','none',brown,2.6)))+
      lungShape(180,27,1)+r(3,j=>ellipse(162+j*18,146,11,8,j===1?mint:sky,jade))+
      fit(226,17,'肺',20,ink,13)+fit(180,150,'组织',50,jade,11)+
      (k?r(4,j=>fit([49,308,48,311][j],[19,19,61,94][j],['低氧','富氧','低氧','富氧'][j],50,j===0||j===2?blue:red,13)):
        fit(42,19,'肺动脉',70,blue,13)+fit(312,19,'肺静脉',70,red,13)+fit(44,61,'腔静脉',70,blue,13)+fit(313,94,'主动脉',70,red,13))+
      r(10,j=>{
        const [x,y]=pts[j];
        return tap(0,j,(j===n?ellipse(x,y,j===3||j===8?31:[0,1,5,6].includes(j)?30:14,j===3?22:j===8?12:15,'none',ochre,3):'')+d(x,y,16,'transparent'));
      })+rail(n,0,0,9);
    return [art+(show?d(pts[n][0]+(n===8?32:14),pts[n][1]-8,4,c,paper):''),n+' · '+heartSteps[n]+' → '+heartSteps[(n+1)%10]+'。'+bloodNotes[n]];
  }
  for(const [key,n,k,prompt,reason] of [
    ['3.5',2,0,'先点靠近肺的两条血管。沿箭头走，哪条离开心脏？','按离心或回心命名，与图上上下方向无关。'],
    ['3.9',0,0,'从两侧静脉各走两步。先到心房还是心室？','静脉接心房，心室连动脉。左、右按人体自身区分。'],
    ['3.10',5,0,'沿心房与心室间的瓣膜前进。回看记录时，瓣膜方向会反转吗？','房室瓣允许血流由心房进入心室，动脉瓣防止血液由动脉倒流回心室。'],
    ['3.11',3,0,'在肺部交换前后沿环路各走两步，找出肺循环起点和终点。','右心室到左心房是肺循环，左心室到右心房是体循环。'],
    ['3.12',4,1,'切换血管名和含氧量。比较两条回心血管的含氧情况。','肺静脉与腔静脉均回心，但在此图中前者含氧较多，后者较少。红蓝仅为示意。'],
    ['3.14',8,0,'从组织出发，沿回流血管检查一条循环叙述。','经腔静脉回到右心房，再入右心室。没有从组织直接连到左心房的这条路线。'],
    ['3.16',6,0,'轮流点心腔和心外的大血管，找出心血管系统的两个组成部分。','心脏推动血液，血管组成相连的运输通路。'],
    ['3.19',9,1,'把标记移到最后一站，再回到第 0 站。怎样才算走完一圈？','血液必须能返回起点，一次离心输送本身不能证实闭合路径。'],
    ['3.20',1,0,'逐个点心腔，比较房室瓣的方向和两侧心室接入的动脉。','右心室经肺动脉瓣送血，左心室经主动脉瓣送血。两条路径由肺和体组织的血管网连接。'],
    ['3.21',6,1,'把“与哪条管相连”和“把血送往哪里”分别回答一遍。','前者看结构连接，后者沿血流方向解释功能。'],
    ['3.22',7,0,'从左心室开始，比较主动脉和肺动脉的共同方向。','两者都由心室离心，不能按含氧量给血管命名。'],
    ['3.24',0,1,'沿箭头走一整圈。哪两站发生氧含量的明显改变？','第 3 站肺部摄取氧，第 8 站向体组织供氧。两条循环首尾相连。'],
    ['3.26',5,0,'从“心血管”的两个部分各找一个例子，说明它们如何相接。','心房、心室是心脏的结构。动脉、静脉和毛细血管属于血管。'],
    ['42.6',3,0,'点肺和任一心腔。哪处发生气体交换，哪处推动血液？','肺提供气体交换表面，心肌收缩为血流提供动力。'],
    ['42.7',2,1,'在肺和肺动脉之间切换。气流和血流分别要查哪套系统？','肺泡通气查呼吸系统，心室与肺之间的血流查循环系统。']
  ]){
    add(key,prompt+' 点图或拖游标逐站看。',[R('沿箭头的站号',0,9,n),C('图例',['看名称','看含氧量'],k)],(step,mode,show)=>[...heartView(step,mode,show),reason]);
  }
  const rbc=(x,y,s=1,a=0)=>at(x,y,ellipse(0,0,13,9,'#dd5753',red,1.5)+ellipse(0,0,7,4,'#ff9890'),s,a);
  const white=(x,y,s=1)=>at(x,y,d(0,0,13,ivory,violet,1.5)+r(3,j=>at(0,0,d(0,5,5,violet),1,120*j)),s);
  const clot=(x,y,s=1)=>at(x,y,r(6,j=>at(0,0,p('M-4-4L-1-10L4-7L4-1Z',ochre,ivory),1,60*j)),s);
  for(const [key,focus,prompt,reason] of [
    ['48.0',0,'分别选液体、圆盘和碎片，哪些能代表全血？','全血包括血浆和有形成分。单独的血浆或一种血细胞都不是全血。'],
    ['48.2',1,'从骨髓一侧看更新箭头，再选成分，哪些有形成分在不断更新？','红骨髓造血产生血细胞等有形成分。更新与血液在体内循环指不同过程。'],
    ['48.3',2,'正对同一片示意视野，逐项分配运输、防御和止血任务。','红细胞主要运输氧，白细胞参与防御，血小板参与止血和凝血。血浆也承担运输。'],
    ['48.4',0,'切换着色层，对照淡黄色背景与其中的有形成分。','常分成血浆和血细胞两大部分。教材中的血细胞包括红细胞、白细胞和血小板。'],
    ['48.5',1,'点红细胞。将正面示意换成侧面，观察两面中间的凹陷。','成熟的人红细胞呈双面凹的圆盘状，富含血红蛋白。中央颜色浅不表示有洞。'],
    ['48.6',3,'在大而有核的细胞与小碎片之间切换。哪个与止血有关？','白细胞主要参与防御，血小板是较小的细胞碎片，参与止血和凝血。']
  ]){
    const names=['血浆','红细胞','白细胞','血小板'];
    add(key,prompt+' 颜色与比例均为示意。',[C('成分',names,focus),C('观察方式',['放大','看作用'])],(k,mode,show)=>{
      const zoom=[r(8,j=>d(-27+j%4*18,-11+21*(j>>2),j%2?4:6,orange)),p('M-39 0Q-40-22-15-12Q0-6 15-12Q40-22 39 0Q40 22 15 12Q0 6-15 12Q-40 22-39 0Z',red,ink)+ellipse(0,0,16,5,rose),white(0,0,2.8),clot(0,0,3.6)][k];
      const funcs=[['运输','养料等'],['运氧','血红蛋白结合氧'],['防御','不同类型分工'],['止血','参与凝血']][k];
      const art=bg()+tap(0,0,d(91,81,73,'#fce6a3',k===0?ochre:ink,3))+r(7,j=>{
        const [x,y]=[[59,41],[105,30],[143,88],[59,111],[107,97],[117,130],[41,77]][j];
        return tap(0,1,rbc(x,y,1.35,j*25)+(k===1?d(x,y,20,'none',brown,1):'')+d(x,y,18,'transparent'));
      })+tap(0,2,white(84,70,1.4)+d(84,70,22,'transparent',k===2?blue:'none',2))+
        tap(0,3,clot(127,58,1)+clot(116,67,.64)+d(124,60,19,'transparent',k===3?ochre:'none',2))+
        arrow(172,80,193,80)+card(202,12,146,139)+fit(275,36,key==='48.2'&&k?'红骨髓 → '+names[k]:names[k],137,jade,16)+
        tap(1,1-mode,d(275,83,43,k?redbg:ivory)+at(275,83,mode?fit(0,6,funcs[0],84,jade,21):zoom))+
        fit(275,143,mode?funcs[1]:['溶解成分示意','侧面观察','细胞核示意','小碎片示意'][k],138,ink,13)+tabs(0,k,names);
      return [art,names[k]+' · '+(mode?funcs.join('，'):'图中数量不表示实际比例。'),reason];
    });
  }
  for(const [key,focus,prompt] of [
    ['3.3',0,'比较管壁、管腔和红细胞的通过方式，再看哪种血管适合物质交换。'],
    ['3.6',1,'放大毛细血管。切换横切面，找出细胞与血液之间的短距离。'],
    ['3.13',2,'从离心端走到回心端。对照粗干、微小网格和回路。'],
    ['3.25',0,'试着只从横切面读流向，再打开流动箭头，区分形态与流动证据。']
  ]){
    const types=['动脉','毛细血管','静脉'];
    add(key,prompt,[C('位置',types,focus),C('比较',['切面','流动'],key==='3.25'?0:1)],(k,j,show)=>{
      const col=[red,jade,blue][k],w=[18,2,8][k],inside=[21,10,32][k],outer=w+inside;
      const art=bg()+b(10,9,340,57,paper,10)+flow('M22 36H105',red,13,k===0)+flow('M255 36H337',blue,15,k===2)+
        r(5,h=>flow('M105 36Q142 '+(h*11+14)+' 180 '+(h*11+14)+'T255 36',k===1?jade:teal,3,k===1&&h===2))+
        r(3,h=>tap(0,h,b(13+h*112,12,110,48,'transparent',7,k===h?ochre:'none',2)+(j?chevron(66+h*112,36,0,h===1?ink:paper):'')))+
        d(65,112,outer,col)+d(65,112,inside,ivory)+rbc(65,112,.8)+
        b(132,111-outer,210,2*outer,col)+b(132,111-inside,210,2*inside,ivory)+
        r(k===1?5:7,h=>rbc(153+(h%(k===1?5:4))*43,111+(k===1?0:h<4?-9:10),.92,h*17))+
        (j?arrow(139,111,330,111,ink,2):'')+(j&&k===1?r(4,h=>arrow(166+h*44,92,166+h*44,73,jade)):'')+tabs(0,k,types);
      return [art,types[k]+' · '+['管壁相对厚，弹性好。','管腔细，图中红细胞排成单行。','与相应动脉相比，管壁较薄、管腔较大。'][k],j?'本例中血由动脉进入毛细血管网，再汇入静脉。薄壁缩短交换距离。':'同一比例下可以比较结构。判断流向还要找心脏位置或流动箭头。'];
    });
  }
  add('3.4','比较来自两端的推力，观察静脉瓣的瓣叶。移除瓣膜会怎样？',[C('压差方向',['向心','反向']),C('瓣膜',['保留','移除'])],(k,v,show)=>{
    const stop=k&&!v;
    return [bg()+b(25,44,310,105,blue,26)+b(25,57,310,79,sky,24)+r(2,j=>v?'':'<g transform="translate(169 '+(j?136:57)+') scale(1 '+(j?-1:1)+')">'+p(stop?'M-9 0Q17 3 31 39L36 39Q42 3-9 0Z':'M-9 0Q20 1 40 9Q20 20-9 0Z',ivory,blue,2)+'</g>')+
      r(5,j=>rbc(stop?225+j%3*31:58+j*58,83+26*(j%2),1.05,j*10))+
      (k?arrow(315,96,stop?213:48,96,blue,4):arrow(48,96,315,96,blue,4))+t(57,30,'组织侧')+t(302,30,'心脏侧')+tabs(0,k,['向心压差','反向压差']),
      stop?'瓣叶合拢，反向血流受阻。':k?'缺少瓣膜，反向压差可造成回流。':'沿静脉回心方向通过。','静脉瓣帮助防止倒流，本身不提供推动血液的能量。'];
  });
  add('3.7','先只看管道，再加上流动方向。相同的 Y 形能支持几种解释？',[C('方向',['不显示','分支','汇合']),R('观察位置',0,4,2)],(k,n,show)=>{
    const col=[teal,red,blue][k],art=bg()+r(2,j=>flow('M37 83H161L318 '+(j?137:29),col,25,k===1))+
      (k?r(2,j=>at(244,j?112:54,chevron(0,0,k===1?0:180,paper),1,j?19:-19))+chevron(89,83,k===1?0:180,paper):'')+
      (n<=2?rbc(42+56*n,83):r(2,j=>rbc(161+74*(n-2),83+(j?26:-26)*(n-2))))+rail(n,1,0,4);
    return [art,['暂时只看形态。','一条流入，两条流出。','两条流入，一条流出。'][k],'判断汇合还是分支要以流向为准。游标只改变观察位置。'];
  });
  for(const [key,j,prompt] of [
    ['3.1',0,'改变每搏量和每分钟次数。能让次数不同的两次读数有相同的分钟输出量吗？'],
    ['3.8',1,'把心室看成改变容量的泵。切换舒张充盈与收缩射血，检查进、出口方向。'],
    ['149.0',1,'在示意波形上比较一次心动周期的峰与谷。哪一个数写在血压记录的前面？']
  ]){
    const pressure=key==='149.0';
    add(key,prompt,[C('阶段',['舒张充盈','收缩射血'],j),...(pressure?[]:[R('每搏量',40,90,60,'mL',10),R('每分钟次数',50,100,75,'次',5)])],(...args)=>{
      const [k,v,h]=args,amount=pressure?60:v,s=k?26:26+amount*.26;
      const art=bg()+b(14,14,151,138,paper,12)+flow('M43 27V82H91V116',red,20,!k)+flow('M92 105L129 81V25',red,18,k)+
        ellipse(86,101,s+9,s+5,rose,brown,2)+ellipse(86,101,s,s-4,redbg,red)+
        (k?arrow(127,74,127,29,red,4)+l(29,56,56,56,ink,5):arrow(43,30,43,73,red,4)+l(116,56,140,56,ink,5))+
        fit(86,108,k?'射血':'充盈',66,ink,15)+card(175,14,173,138)+
        (pressure?t(260,35,'示例 · mmHg',blue,14)+p('M185 108C213 108 211 51 229 51S244 86 258 78Q265 72 272 83Q308 106 335 108','none',red,3)+
          d(k?229:335,k?51:108,6,gold,ink)+fit(258,136,k?'峰值 112':'低值 74',145,ink,16):
          fit(261,39,amount+' mL × '+h,154,ink)+r(9,i=>b(192+16*i,115,12,5,i<amount/10?teal:sky))+
          b(220,53,80,49,sky)+b(220,102-49*amount*h/9000,80,49*amount*h/9000,teal)+fit(261,142,fmt(amount*h/1000)+' L/min',148,blue,18))+
        tabs(0,k,['舒张充盈','收缩射血']);
      return [art,pressure?'课堂记录 112 / 74 mmHg。':amount+' × '+h+' = '+amount*h+' mL/min。',pressure?'示意动脉压波形中，收缩压写在前，舒张压写在后。数值仅用于识图。':'一个心室每搏射出的体积乘每分钟次数，得到每分钟输出量。不要把左右心室相加。'];
    });
  }
  for(const [key,start,prompt] of [
    ['78.0',0,'相同的频率，观察时间加倍。记录的总次数和每分钟次数哪一项会变？'],
    ['78.1',1,'把半分钟的计数换到一分钟。再改成四分之一分钟检验。'],
    ['78.2',3,'比较两分钟和半分钟的记录，先换成相同的时间基准。'],
    ['78.3',2,'切换活动阶段，比较开始前、结束时和休息后的示例记录。'],
    ['78.4',0,'只读水蚤心跳的示例记录。统一为一分钟后再比两段录像。']
  ]){
    const animal=key==='78.4',staged=key==='78.3',times=animal?[10,20,30]:[15,30,60,120],phases=staged?['活动前','结束时','休息后']:['记录甲','记录乙'];
    add(key,prompt,[C('计时长度',times.map(s=>s+' 秒'),start),C('记录',phases)],(i,j,show)=>{
      const rate=(animal?[180,210]:staged?[72,100,80]:[72,80])[j],n=times[i]*rate/60,a=times[i]/60*Math.PI*2;
      const art=bg()+d(82,80,64,paper,ink,2)+r(12,h=>at(82,80,l(0,-50,0,-59,blue,2),1,30*h))+
        arrow(82,80,82+45*Math.sin(a),80-45*Math.cos(a),red,3)+d(82,80,5,red)+fit(82,112,times[i]+' 秒',84,ink,16)+
        card(162,14,184,132)+fit(254,40,phases[j]+' · '+n+' 次',162,jade,16)+
        r(5,h=>at(178+h*30,76,p('M0 0H5L10-7L15 18L20-20L24 0H30','none',red,2)))+
        fit(254,127,show?rate+' 次/分':'换成每分钟 ？',163,blue,18)+tabs(1,j,phases);
      return [art,times[i]+' 秒记录 '+n+' 次，波形图只表示节律。',n+' ÷ '+times[i]+' × 60 = '+rate+' 次/分。'+(staged?'先升高，休息后下降。':'时间长短不同，不能只比计数。')];
    });
  }
  for(const [key,k,prompt] of [
    ['3.2',1,'点心腔，再点心肌表面分支。哪条路径让氧到达心肌？'],
    ['3.18',0,'从主动脉根部出发，选向心肌供血的分支，再看静脉回流。']
  ]){
    const labels=['主动脉','冠状动脉','心肌','冠状静脉'];
    add(key,prompt,[C('追踪部位',labels,k),C('看哪一层',['表面','心腔'])],(n,z,show)=>{
      const art=bg()+flow('M144 78V47Q144 20 115 25Q90 27 86 46V134',red,19,n===0)+
        p('M148 139Q47 82 98 52Q127 35 144 65Q184 30 207 70Q222 103 148 139Z',rose,brown,3)+
        (z?p('M148 118Q120 64 172 61Q211 79 148 118',redbg,red,2)+fit(151,89,'心腔',45,brown,14):
          flow('M144 47L150 68L127 88L120 115M150 68L183 85L169 107M127 88L107 82M183 85L194 70',red,5,n===1)+
          flow('M149 124L159 88L125 76L110 60L110 30',blue,5,n===3))+
        r(4,j=>{
          const [x,y]=[[89,37],[180,85],[138,116],[110,53]][j],right=j===1||j===2,xx=right?282:40,yy=[21,48,126,108][j];
          if(z&&(j===1||j===3))return '';
          return tap(0,j,l(x,y,xx,yy,ink,1)+d(x,y,5,j===n?gold:paper,ink)+mark(xx,yy,right?110:76,labels[j],n===j));
        })+tabs(1,z,['心肌表面','剖开心腔']);
      return [art,z?'剖面突出心腔，表面血管已隐藏。':labels[n]+' · '+['向全身供血，也发出冠状动脉。','沿心肌分支。','心肌也要消耗氧和营养物质。','汇集心肌回流的血。'][n],
        '心腔内的血不能直接完成对整个心肌的供氧。冠状动脉把血送到心肌附近的毛细血管，再经静脉回流。'];
    });
  }
  for(const [key,station,prompt] of [
    ['3.17',0,'在同一条血管上换站。氧、吸收的营养和代谢废物进入或离开血液的地点一样吗？'],
    ['13.0',1,'点小肠，换到其他组织。追踪消化后吸收的葡萄糖怎样到达远处。'],
    ['13.6',1,'把淀粉分解的终产物追踪到组织，再比较未消化残渣的去向。'],
    ['13.10',2,'比较氧与营养到达组织之前各自经过的站。运输必须依靠哪个系统？'],
    ['42.2',2,'把小肠吸收、血液运输和细胞利用按物质去向连起来。'],
    ['13.11',3,'同样说排出，尿素排出和未消化残渣排出走的是同一条路吗？']
  ]){
    const stations=['肺泡','小肠','体组织','肾'];
    add(key,prompt,[C('交换站',stations,station),C('查物质',['氧','葡萄糖','尿素','残渣'])],(n,k,show)=>{
      const grid=[[1,0,0,0],[0,1,0,0],[-1,-1,1,0],[0,0,-1,0]],change=grid[n][k],sel=['氧','葡萄糖','尿素','残渣'][k];
      const tag=change>0?'进血液':change<0?'离开血液':k===3?'留在消化道':'此图不标';
      const art=bg()+r(4,j=>tap(0,j,b(9+j*86,10,83,50,j===n?gold:paper,8)+fit(50+j*86,40,stations[j],69)))+
        b(14,109,332,41,redbg,10,red,2)+r(6,j=>rbc(32+57*j,131,.9,23))+arrow(25,130,334,130,red,3)+
        fit(54,91,sel,75,ink,15)+fit(284,91,tag,110,jade,16)+
        (change?r(3,j=>arrow(135+32*j,change>0?66:119,135+32*j,change>0?119:66,blue,3)):l(130,89,199,89,blue,3,'4 5'))+
        tabs(1,k,['氧','葡萄糖','尿素','残渣']);
      return [art,stations[n]+' · '+sel+' · '+tag+'。红箭头是血流方向。',[
        '氧经肺泡进入血液，在体组织处供细胞利用。',
        '淀粉等消化后形成的葡萄糖可由小肠吸收，随血运送到组织。',
        '代谢产生的尿素随血运送，主要由肾排出。',
        '未消化残渣继续通过消化道排出。'][k]+' 虚线表示本简图不追踪这一站的该项交换。'];
    });
  }
  for(const [key,focus,prompt] of [
    ['3.23',0,'点母体和胎儿两侧，再切换物质。哪些箭头跨过了交换界面？'],
    ['148.0',1,'从组织液开始追踪淋巴。回流管道最终汇入哪里？']
  ]){
    const lymph=focus===1,labels=lymph?['组织液','淋巴管','静脉']:['母体侧','胎盘','胎儿侧'];
    add(key,prompt,[C('沿途位置',labels,focus),C('显示',lymph?['所在部位','回流方向']:['氧与养料','二氧化碳'])],(k,j,show)=>{
      const art=bg()+r(3,h=>tap(0,h,mark(64+h*116,24,104,labels[h],h===k)))+
        (lymph?r(6,h=>ellipse(29+h%3*32,67+60*(h>>2)+h%2*21,12,11,mint,jade))+
          flow('M34 103Q138 132 200 71Q245 45 293 93',jade,14,j)+flow('M293 49V144',blue,25)+
          chevron(152,101,-21,paper)+chevron(250,65,8,paper)+chevron(293,120,90,paper)+
          d([43,185,293][k],[99,82,92][k],9,gold,ink,2):
          flow('M15 58H106Q146 58 146 93T106 130H15',red,17,!j)+flow('M343 128H244Q214 128 214 92T244 55H343',blue,17,!!j)+
          b(168,49,24,95,ivory,10,ochre,1)+r(3,h=>arrow(j?216:145,69+h*24,j?145:216,69+h*24,j?blue:jade,3))+
          fit(63,100,'母体血流',94,red,14)+fit(292,100,'脐带血管',94,blue,14))+
        tabs(1,j,lymph?['看部位','追踪回流']:['氧与养料','二氧化碳']);
      return [art,lymph?labels[k]+' · 部分组织液进入毛细淋巴管。':labels[k]+' · '+(j?'胎儿侧向母体侧传递。':'母体侧向胎儿侧传递。'),
        lymph?'淋巴沿管道回流，最终汇入静脉。':'正常情形下，两侧血液各自流动。图中用颜色区分两侧，物质通过胎盘交换，脐带血管连接胎儿与胎盘。'];
    });
  }
  for(const [key,k,prompt] of [
    ['3.0',0,'翻两张研究卡，按研究对象归档。哪一张适合放在哈维的资料下？'],
    ['3.15',1,'查看单向流动记录。把现象和说明现象的结构分开，哪一张能解释倒流受阻？']
  ]){
    const cards=k?['观察记录','结构解释']:['流动的血','遗传物质'];
    add(key,prompt,[C('资料卡',cards),C('比较目标',k?['看到的','解释的']:['循环','结构'])],(v,j,show)=>{
      const art=bg()+card(18,12,324,135)+fit(180,37,cards[v],264,blue,19)+
        (k&&v?b(44,57,272,60,sky)+p('M116 57Q155 56 168 87Q121 85 116 57M116 117Q155 118 168 87Q121 89 116 117',ivory,blue,2)+arrow(287,87,177,87,red,3):
         !k&&v?r(19,h=>{const x=60+13*h,u=Math.sin(h*.54)*28;return l(x,88+u,x,88-u,ink,1)+d(x,88+u,5,teal)+d(x,88-u,5,orange)}):
         flow(k?'M49 89H306':'M71 88Q71 52 180 52T289 88Q289 125 180 125T71 88',red,14,true)+chevron(k?270:175,k?89:52,0,paper))+
        tabs(1,j,k?['看到的','解释的']:['血液循环','分子结构']);
      return [art,cards[v]+' · '+(show?(v===j?'和所选目标相符。':'再检查资料的研究对象。'):'找出资料里的直接线索。'),k?'观察到有方向的血流是证据，瓣叶合拢能阻挡倒流是结构解释。':'哈维研究血液循环，另一幅示意遗传物质的空间结构。'];
    });
  }
  // The direction of airflow describes a moving phase. At the turning points pressures balance.
  for(const [key,n,ask,reason] of [
    ['22.6',0,'对照虚线与实线，找到肋骨所在的胸廓和下方膈肌。哪一处向下移动？','安静吸气时，膈肌收缩，膈顶下降，胸廓扩大。'],
    ['22.7',2,'拖过一个呼吸周期，在胸廓还在变大时读箭头。转折点还有同样的气流吗？','胸廓扩大使肺容积增加，吸气过程中肺内气压略低于外界，空气进入。'],
    ['22.11',4,'从吸气末开始，沿时间向后拖。先看胸廓容积，再比较气压和气流。','安静呼气时，胸廓和肺容积变小，肺内气压暂时高于外界。气流停止时压差消失。'],
    ['39.6',1,'比较密封与漏气的瓶子。相同地拉低底膜，为什么一个气球变化更明显？','瓶身模拟胸廓，底膜模拟膈，气球口与外界相通。另一漏口可使瓶内外压差减小。']
  ]){
    const bottle=key==='39.6';
    add(key,ask,[R(bottle?'底膜下移':'一个周期',0,bottle?4:8,n,'格'),C(bottle?'瓶身':'图层',bottle?['密封','侧壁敞开']:['看膈肌','看气流'],key==='22.7'?1:0)],(step,k,show)=>{
      const air=bottle?(step&&!k?1:0):step%4===0?0:step<4?1:-1;
      const v=step<=4?step:8-step,wide=60+(bottle?0:v*4),deep=104+7*v,h=16+(bottle&&k?0:5*v);
      const outline='M74 24Q'+(100-wide)+' 24 '+(100-wide)+' 66V143H'+(100+wide)+'V66Q'+(100+wide)+' 24 126 24Z';
      const curve='M'+(100-wide)+' 141Q100 '+(deep*2-141)+' '+(100+wide)+' 141';
      const art=bg()+p(outline,paper,ink,2.5)+p('M40 141Q100 67 160 141','none','#b4c9c5',2)+
        (bottle?flow('M100 5V58',teal,10)+ellipse(100,55+h,h*.93,h,rose,red,2)+
          (k?l(160,63,160,89,paper,9)+arrow(181,75,143,75,blue,3):''):
          r(2,j=>{
            const side=j?1:-1,x=100+side*(25+v*2);
            return ellipse(x,67+v*3,19+v*2,28+v*4,redbg,brown,2)+flow('M100 6V53L'+x+' 74',teal,8)+
              r(4,f=>l(x+side*(19+v*2),49+17*f,x+side*(27+v*2),56+17*f,ochre,4));
          }))+
        p(curve,'none',!k||bottle?red:blue,4)+
        (!bottle&&air?arrow(100,air===1?5:46,100,air===1?46:5,blue,3):'')+
        (bottle&&v?arrow(100,deep+1,100,150,ink,2):'')+card(196,11,151,139)+
        fit(272,37,bottle?'底膜下降 '+v+' 格':step===0||step===8?'呼气末':step===4?'吸气末':air===1?'吸气中':'呼气中',135,jade,16)+
        fit(272,75,bottle?(k?'侧壁敞开':'瓶身密封'):k?'相对大气压':'膈顶位置',135,ink,15)+
        fit(272,108,bottle?(k?'气球近原状':v?'气球膨大':'尚未下拉'):k?(air===0?'相等':air===1?'略低':'略高'):v?'下降 '+v+' 格':'起始高度',133,red,18)+
        fit(272,136,bottle?'示意，非比例':'空气'+(!air?'暂不流动':air===1?'进入肺':'离开肺'),132,blue,13)+rail(step,0,0,bottle?4:8);
      return [art,bottle?'底膜位置与气球容积要分别观察。':'第 '+step+' 格 · '+(air?(air===1?'胸廓正在扩大。':'胸廓正在缩小。'):'气流方向的转折点。'),reason];
    });
  }
  for(const [key,n,j,prompt] of [
    ['22.0',0,0,'在全肺与交换面之间切换。空气整体移动与氧跨壁移动各在哪里？'],
    ['22.2',1,0,'比较肺泡和刚到达肺部的血液。氧向哪边扩散？再切换为二氧化碳。'],
    ['22.8',1,0,'点血管一侧，读两端氧分压的相对高低。箭头为什么指向这一侧？'],
    ['22.9',2,0,'跟踪氧到达组织后的方向，再追踪组织产生的二氧化碳。'],
    ['22.10',0,1,'比较箭头的两个端点。外界到肺泡与肺泡到血液是同一类过程吗？'],
    ['39.3',2,1,'从血液运输切回通气，再点肺泡换气，哪一步需要心脏泵血？']
  ]){
    const views=['通气','肺泡换气','组织换气'];
    add(key,prompt,[C('放大位置',views,n),C('追踪气体',['氧气','二氧化碳'],j)],(k,v,show)=>{
      const top=k===1?'肺泡':k===2?'组织':'外界',bottom=k?'血液':'肺泡',gas=v?'二氧化碳':'氧气',down=(k!==2)!==!!v;
      const dots=(y,more,col)=>r(more?15:5,h=>d(137+h%5*27,y+Math.floor(h/5)*11,3.7,col,paper,.7));
      const c=v?ochre:blue;
      const art=bg()+r(3,h=>tap(0,h,mark(65+h*115,21,109,views[h],k===h)))+
        (k?b(16,43,328,52,k===2?mint:sky,20)+b(16,98,328,52,redbg,20)+r(2,h=>rbc(49+h*31,134,.81))+
          fit(61,75,top,80,jade,18)+fit(61,117,bottom,80,red,16)+dots(58,down,c)+dots(112,!down,c)+
          arrow(190,down?81:115,190,down?114:81,c,3)+fit(299,75,down?'较高':'较低',70,c,15)+fit(299,128,down?'较低':'较高',70,c,15):
          lungShape(169,105,1.8)+fit(57,64,'外界',83,blue,17)+fit(57,132,'肺泡',83,jade,17)+
          arrow(100,54,100,136,blue,3)+arrow(237,136,237,54,ochre,3)+fit(284,94,'呼气',78,ochre,15)+fit(54,98,'吸气',65,blue,15)+
          fit(174,48,'空气整体',91,ink,13))+
        tabs(1,v,['氧气','二氧化碳']);
      return [art,k?gas+'分压 · '+(down?top:bottom)+'较高，净扩散向'+(down?bottom:top)+'。':'空气整体进出，吸入和呼出的空气中都含有'+gas+'。',
        k?'比较的是示意交换面的气体分压。'+(k===2?'组织细胞消耗氧并产生二氧化碳。':'流入肺部的血液在此获得氧并释放二氧化碳。'):'通气由气压差推动空气整体流动。心脏负责维持血流，气体跨壁扩散还要看分压差。'];
    });
  }
  for(const [key,k,q] of [
    ['22.3',2,'改变肺泡数量和与毛细血管相邻的比例。哪种排列留下的有效交换面较多？'],
    ['22.5',4,'比较相同数目的肺泡，增加隔层厚度，再比较示意的扩散距离。']
  ])add(key,q,[R('每排肺泡数',1,5,k),C('隔层',['薄','较厚']),C('邻接',['全部','一排'])],(n,wall,supply,show)=>{
    const gap=wall?9:2,sites=n*(supply?1:2);
    const art=bg()+r(2,j=>r(n,h=>{
      const x=64+h*58,y=43+j*76,live=!supply||!j;
      return d(x,y,21,sky,blue,2)+d(x,y,13,ivory)+
        (live?p('M'+(x-24)+' '+y+'a'+(24+gap/2)+' '+(21+gap)+' 0 0 0 '+(48+gap)+' 0','none',red,5)+arrow(x,y+10,x,y+21+gap,jade,2):'');
    }))+rail(n,0,1,5);
    return [art,sites+' 个示意交换位点，跨壁距离'+(wall?'较长。':'较短。'),'其余条件相同时，交换面积更大、阻隔更薄都利于扩散。示意位点数不等于实际气体交换量。'];
  });
  add('22.4','切换气体种类，分别读吸入气和呼出气的示例体积分数。横轴量程也会变化。',[C('比较成分',['氧','二氧化碳']),C('量程',['统一至 25%','局部放大'])],(v,j,show)=>{
    const values=v?[.04,4]:[21,16],max=v&&j?5:j?22:25;
    const art=bg()+fit(180,21,'课堂近似值 · 量程 0–'+max+'%',310,jade,15)+r(2,h=>fit(40,61+h*59,h?'呼出':'吸入',62)+
      b(73,43+h*59,208,26,paper,2)+b(73,43+h*59,208*values[h]/max,26,h?orange:blue,1)+fit(316,62+h*59,values[h]+'%',66,ink,15))+
      l(73,139,281,139,ink,1)+tabs(0,v,['氧气','二氧化碳']);
    return [art,'呼出气中'+(v?'二氧化碳比例上升。':'氧的比例下降，但仍含氧。'),'两行要比较同一种气体的比例。约数用于说明变化方向，未列其余气体。'];
  });
  for(const [key,i] of [['22.1',0],['150.0',1]]){
    add(key,i?'保持每次起伏幅度不变，拖动周期数。再保持周期数不变，改动深度。':'比较相同时间内的呼吸次数和一次起伏的毫升数。这能直接测出肺活量吗？',
      [R('20 秒内的完整周期',2,6,4),R('一次起伏',300,700,500,'mL',100)],(n,a,show)=>{
        const art=bg()+fit(181,19,'肺容量变化 · 20 秒示例',297,jade,15)+
          b(45,32,272,105,paper,4)+r(5,j=>l(45+j*68,32,45+j*68,137,sky,1))+l(45,131-a*.13,317,131-a*.13,teal,1,'4 4')+
          p('M'+Array.from({length:241},(_,j)=>(45+j*272/240)+' '+(131-a*.065*(1-Math.cos(2*Math.PI*j*n/240)))).join('L'),'none',blue,2.8)+
          arrow(327,131,327,131-a*.13,coral)+fit(23,134-a*.13,a,40,coral,12)+
          r(5,j=>t(45+68*j,152,j*5,ink,12))+rail(n,0,2,6);
        return [art,n+' 个完整周期，换算为 '+n*3+' 次/分。波峰比波谷高 '+a+' mL。',i?'相同时间内的完整周期数反映频率，单次峰谷差反映呼吸深度。':'普通呼吸曲线的起伏不是肺活量。肺活量指尽力吸气后能呼出的最大气体量，不能从频率推得。'];
      });
  }
  const airway=['鼻腔','咽','喉','气管','支气管','肺'];
  for(const [key,start,prompt] of [
    ['39.0',0,'沿鼻腔到肺逐站前进。在哪儿开始对空气进行过滤、温暖和湿润？'],
    ['39.1',4,'追踪到支气管再进入肺，比较通道与交换器官所属的层级。'],
    ['39.2',1,'停在共同通路，再切到食物，检查从哪一处开始分开。'],
    ['39.5',1,'在咽部切换空气与食物两条路径。气管与食管分别位于哪一侧？'],
    ['39.7',2,'停在喉部找声带。呼气通过这里就一定发声吗？'],
    ['13.9',1,'在图中把口腔、咽、食管连成食物通路，再对照鼻腔吸入的路线。']
  ]){
    const food=['口腔','咽','食管','胃'];
    add(key,prompt,[R('沿图走',0,5,start),C('通路',['空气','食物'])],(n,k,show)=>{
      const points=k?[[72,61],[141,54],[171,103],[183,135]]:[[76,38],[141,54],[116,77],[116,109],[99,130],[76,136]],j=Math.min(n,points.length-1);
      const label=(k?food:airway)[j],route=k?'M71 61L142 61L171 86V130L187 137':'M75 38H141V62L116 77V115L94 135M116 115L132 135';
      const art=bg()+p('M155 15Q91-5 79 23L60 44L74 50V67Q72 85 104 84V116H175V75Q205 14 155 15Z','#f7d6b6',ochre,2)+
        flow('M75 38H141V61H71',paper,11)+flow('M141 61L116 77V115L94 135M116 115L132 135',aqua,12)+
        ellipse(79,134,21,20,rose,brown)+ellipse(133,134,19,20,rose,brown)+flow('M141 61L171 86V130L187 137',ochre,10)+ellipse(188,137,20,15,gold,ochre)+
        flow(route,k?ochre:blue,6,true)+d(...points[j],7,gold,ink,2)+
        card(218,14,132,132)+fit(284,42,k?'食物通路':'气流通路',121,jade,15)+fit(284,83,label,112,ink,24)+
        fit(284,123,k?j===3?'示意到胃为止':'消化道':j===5?'气体交换器官':'呼吸道',120,blue,14)+rail(n,0,0,5);
      return [art,(k?food:airway).slice(0,j+1).join(' → ')+(k&&n>3?' · 此图只追到胃。':''),
        key==='39.7'?'声带位于喉内。发声需要气流带动声带振动，安静呼吸时不必发声。':k?'在这幅侧面示意中，咽是共同通道，食管位于气管后方。':'鼻腔能过滤、温暖和湿润空气。呼吸道连接肺和外界，肺是主要气体交换器官。'];
    });
  }
  add('39.4','读纸面模型中的箭头。吸气与呼气时各是哪一瓶有气体从液体中经过？',[C('方向',['吸气','呼气']),C('显示',['通路','读记录'])],(k,q,show)=>{
    const art=bg()+r(2,j=>{
      const x=82+j*196;
      return at(x,0,b(-43,67,86,81,paper,13,ink,2)+b(-40,97,80,48,j===1&&q?'#c6cfc8':sky)+
        l(-19,42,-19,123,ink,5)+l(19,42,19,79,ink,5)+r(j===k?6:0,h=>d(-15+h%3*10,135-h*6,3,paper,blue))+
        fit(0,25,j?'乙':'甲',65,jade,16));
    })+flow('M20 42H63V122M101 79V42H180V88',blue,4,!k)+flow('M180 88V42H259V122M297 79V42H342',ochre,4,!!k)+
      chevron(k?237:38,42,0,ink)+fit(180,108,'口端',65)+tabs(0,k,['吸气','呼气']);
    return [art,k?'由口端经过乙瓶后排出。':'外界气体先经过甲瓶，再到口端。','课堂记录中乙瓶较快变浑浊，支持呼出气含较多二氧化碳。示意仅供读图，不接触或吸入实验液体。'];
  });
  // In a reduced eye, incoming parallel rays trace one distant point. The retina
  // is a fixed screen. Only the dashed continuation behind it is hypothetical.
  for(const [key,f,ask,explain] of [
    ['8.2',-1,'把会聚点移到接收面两侧。哪一次光束在接收面上最窄？','图中模拟远处一点发来的光。聚在视网膜平面上时，光斑最小。'],
    ['8.9',0,'拖动会聚位置，对照实验光屏和眼球后壁。光屏需要移到哪里才清楚？','光屏只模拟视网膜接收像的位置。光屏不会产生神经信号。'],
    ['8.13',-1,'先让远处平行光会聚在视网膜前。尝试加不同透镜，哪一片能把会聚点后移？','简化模型将两片透镜等效合并。凹透镜减弱会聚，凸透镜增强会聚。'],
    ['8.19',1,'先不加镜片，辨认会聚在视网膜前和视网膜后的远物模型，再比较修正方向。','远物且放松调节时，近视模型会聚在前，远视模型会聚在后。这张示意图不用于判断个人视力。'],
    ['122.0',0,'只调孔径，对比能通过的光线条数。然后保持孔径，移动会聚位置。','瞳孔调节进光量。模型中会聚点由等效折光能力决定，缩小孔径不能使会聚点迁回视网膜。']
  ]){
    const aperture=key==='122.0';
    add(key,ask,[R('裸眼会聚偏移',-1,1,f,'格'),C(aperture?'孔径':'附加透镜',aperture?['小','中','大']:['无','凹透镜','凸透镜'],aperture?1:0)],(a,k,show)=>{
      const shift=a+(aperture?0:[0,1,-1][k]),x=238+shift*28,opening=aperture?(k+1)*12:36,width=shift<0?16:shift>0?8:12;
      const art=bg()+ellipse(175,81,82,68,ivory,navy,3)+p('M113 41Q81 81 113 121',sky,navy,2)+
        l(238,39,238,123,red,5)+l(12,81,326,81,'#8caaa7',1,'5 5')+ellipse(133,81,width,43,sky,blue,2)+
        r(2,j=>at(110,81,l(0,-38,0,-opening,jade,5),1,j*180))+
        r(7,j=>{
          const h=(j-3)*11,y=81+h,hit=Math.abs(h)<=opening-3;
          return l(13,y,hit?133:107,y,hit?ochre:'#adbdb9',1.4)+
            (hit?l(133,y,238,y-h*105/(x-133),ochre,1.7)+(x>238?l(238,y-h*105/(x-133),x,81,ochre,1.4,'3 3'):''):'');
        })+d(x,81,5,red,paper,1.5)+
        fit(181,28,'视网膜',67,red,13)+l(207,26,238,39,red,1.4)+fit(60,23,'远处来光',86,ink,13)+
        fit(292,140,shift===0?'落在膜上':shift<0?'聚在膜前':'聚在膜后',110,shift?brown:jade,16)+
        fit(96,142,aperture?(k*2+1)+' 条光线通过':k?['','叠加凹透镜','叠加凸透镜'][k]:'仅看眼球',152,blue,14)+rail(a,0,-1,1);
      return [art,(x===238?'平行光恰好聚在膜上。':x<238?'到视网膜时光束已经散开。':'光束到视网膜时仍在会聚。虚线为假想延长。'),explain];
    });
  }
  for(const [key,n,q] of [
    ['8.8',1,'把发光箭头变高。看哪组线来自物体顶端，在接收面的什么位置相交。'],
    ['8.14',2,'用凸透镜、光屏搭成简化模型。点收光的一端，对应眼内什么结构？'],
    ['122.1',0,'选物体与接收面。光线从哪一端出发，像在哪一端形成？']
  ])add(key,q,[C('模型部件',['物体','凸透镜','光屏'],n),R('物体高度',10,45,30,'格',5)],(j,h,show)=>{
    const art=bg()+l(12,84,340,84,ink,1,'4 5')+b(297,32,7,110,navy,2)+ellipse(172,84,12,58,sky,blue,2)+
      r(3,z=>{
        const y=84+(z-1)*h;
        return l(44,84-h,172,y,ochre,1.6)+l(172,y,300,84+h,ochre,1.6);
      })+arrow(44,84,44,84-h,jade,4)+arrow(300,84,300,84+h,red,4)+
      r(3,z=>tap(0,z,mark(49+127*z,17,87,['物','折光','成像'][z],z===j)))+rail(h,1,10,45);
    return [art,['物体发出或反射光。','凸透镜对应眼内的折光系统。','光屏对应视网膜的接收位置。'][j],'此处物距和像距相同，得到倒立等大的实像。实际看远物时眼内的像通常缩小，屏也不能模拟感光细胞。'];
  });
  for(const [key,n,ask] of [
    ['8.0',1,'把光路、成像和脑的识别分开。点不同结构，哪里开始传递神经信息？'],
    ['8.1',3,'对照眼球内的像和视觉的形成。仅把光投到屏上，能完成视觉吗？'],
    ['8.11',2,'沿光的方向寻找眼球内壁的感光层。与晶状体在位置上有什么不同？'],
    ['8.12',0,'点瞳孔、晶状体和视网膜，分辨通光、折光和感光。']
  ]){
    const stages=['瞳孔','晶状体','视网膜','视神经','视觉中枢'];
    add(key,ask,[R('沿路径',0,4,n),C('图层',['结构','信息'])],(k,j,show)=>{
      const x=[74,101,195,240,302],roles=['控制进光','参与折光','感受光','传递信息','形成视觉'];
      return [bg()+ellipse(135,90,74,60,ivory,navy,3)+p('M82 46Q53 90 82 134',sky,navy,2)+ellipse(101,90,11,38,sky,blue,2)+
        l(76,61,76,78,jade,4)+l(76,102,76,119,jade,4)+p('M178 45Q232 90 178 135','none',red,6)+
        p('M13 80H101L204 90L101 100H13','none',ochre,2)+flow('M207 90Q228 75 270 91',violet,13,k===3)+
        r(7,h=>d(289+19*(h%3),73+18*Math.floor(h/3),17,'#d5b6cd',violet))+p('M269 95Q292 115 332 94M295 55Q285 79 301 82T300 121','none',violet,2)+
        r(5,h=>tap(0,h,at(x[h],90,d(0,0,h===k?14:7,h===k?gold:ivory,ink,1.4)+d(0,0,19,'transparent'))))+
        fit(180,19,stages[k]+' · '+roles[k],310,jade,17)+rail(k,0,0,4)+(j?fit(278,144,k<2?'光线':k===2?'光 → 信号':'神经信号',144,violet,13):''),
        stages[k]+' → '+roles[k]+'。','光在视网膜上形成像。感光细胞参与产生的信号经视神经传向脑，视觉在脑内形成。'];
    });
  }
  add('8.17','先目测两条线段。拖到中间让端点对齐，再遮住箭头。哪一段更长？',[R('横向错开',-40,40,25,'格',5),C('端点',['有箭头','去掉箭头'])],(u,k,show)=>{
    const art=bg()+r(2,j=>at(180+(j?u:0),50+67*j,l(-88,0,88,0,ink,4)+
      (k?d(-88,0,4,red)+d(88,0,4,red):r(2,h=>at(h?88:-88,0,p('M-21-18L0 0L-21 18','none',blue,3),1,180*(h===j))))))+
      ((show||u===0)?r(2,j=>l(92+176*j,18,92+176*j,145,red,1.5,'4 4')):'')+rail(u,0,-40,40);
    return [art,'下段相对上段移动 '+u+' 格。','只比较两个端点之间的主线段，两段都是 176 格。箭头方向可以影响目测结果。'];
  });
  for(const [key,focus,prompt] of [
    ['8.4',1,'从耳郭沿通路走，找出耳道、听小骨和耳蜗分别位于哪一区。'],
    ['8.16',2,'跟随传入信号到脑。在哪一段从机械振动转为神经信号？'],
    ['146.0',0,'切换空气传声与经颅骨的振动。哪条路径绕过了外耳道与听小骨？']
  ]){
    const modes=['空气传声','骨传声'],names=['外耳','中耳','内耳','听神经','脑'];
    add(key,prompt,[C('传声',modes),R('跟踪段',0,4,focus)],(via,h,show)=>{
      const k=via&&h<2?2:h;
      const art=bg()+p('M65 109Q30 143 29 94C-2-19 99 13 81 61Q67 75 64 102Z',rose,brown,2)+
        p('M41 90Q18 41 52 38Q76 38 55 67L76 79','none',brown,5)+flow('M54 75H119',ivory,18)+l(119,58,126,95,red,4)+
        p('M122 77L137 57L151 76L164 64L178 83','none',ochre,5)+r(3,j=>d(137+j*14,[57,76,64][j],5,gold,ochre))+
        p('M175 83C205 25 247 107 201 108C164 108 191 55 210 81Q218 98 197 94','none',teal,8)+
        flow('M219 86H277',violet,9,k>=3)+r(5,j=>d(293+j%3*16,74+(j>2?20:0),17,'#d5b6cd',violet))+
        (via?flow('M43 21Q152 1 197 62',blue,5,true)+fit(151,13,'骨振动',78,blue,12):arrow(10,75,113,75,blue,3))+
        d([66,150,201,253,310][k],83,[34,29,32,16,32][k],'none',ochre,2.8)+
        fit(180,146,names[k]+' · '+['耳郭与外耳道','鼓膜传到听小骨','耳蜗感受振动','传入信号','形成听觉'][k],320,blue,16)+rail(h,1,0,4);
      return [art,modes[via]+' → '+names[k]+(k!==h?'，跳过外耳与中耳通路。':'。'),'两种路径都能使内耳有关结构振动，耳蜗中的感受细胞参与信号转换。自己说话时两条通路都参与，听录音时以空气传声为主。'];
    });
  }
  const nerve=(x,y,s=1)=>at(x,y,p('M-46-23L-24-17L-7 1L-28 19L-48 16M-24-17L-20-32M-26 18L-34 33M-42-5L-6 0L-38 4M9 0H142L170-25M139 0L166 18L177 16M159-15L179-7','none',violet,3)+
    d(0,0,18,'#d7c2e2',violet,2)+d(0,0,7,violet)+r(4,j=>b(22+29*j,-7,24,14,mint,6,jade)),s);
  for(const [key,k,ask] of [
    ['58.0',0,'沿神经元示意图追踪一次信号。短而分枝的部分和长突起分别在哪里？'],
    ['58.1',2,'把接收、整合和发出信号对应到图里的不同结构。']
  ]){
    const tags=['树突','胞体','轴突','末梢'];
    add(key,ask,[R('信号位置',0,10,k*3),C('标注',['结构','分工'])],(n,j,show)=>{
      const h=n<2?0:n<3?1:n<9?2:3,x=[36,59,80,99,123,151,179,207,232,261,287][n];
      const art=bg()+nerve(80,87,1.18)+arrow(34,25,301,25,violet,2)+d(x,n===0?64:n===1?73:n===9?78:n===10?62:87,8,gold,ink,2)+
        r(4,z=>tap(0,[0,2,5,10][z],mark(47+88*z,140,81,j?['接收','整合','传导','传出'][z]:tags[z],h===z)))+rail(n,0,0,10,180);
      return [art,tags[h]+' · '+['接收信息','与信号整合有关','将信息向远端传递','向下一个细胞传递信息'][h]+'。','这是一种典型神经元的信息传递示意，圆点标记进程，不是物质沿突起移动。'];
    });
  }
  const reflexPath=['感受器','传入神经','神经中枢','传出神经','效应器'];
  for(const [key,s,q] of [
    ['38.0',1,'在图中选择一个信号无法继续传递的位置。哪部分还有输入，哪部分收不到？'],
    ['38.1',0,'沿箭头拖动信号。能从感受器直接跳到肌肉吗？'],
    ['38.4',2,'把接收、送入、处理、传出和执行五张接力卡贴回图中。'],
    ['38.5',3,'点神经中枢的前一站和后一站，分别说明信息交给了谁。'],
    ['38.6',4,'查看小腿摆动记录。哪一环是能看见的动作，哪几环需要模型解释？'],
    ['8.18',0,'从比赛信号到手臂动作，先定位接收信号的部位，再找执行动作的结构。'],
    ['58.4',2,'按输入、处理、输出三个功能把仿生手臂与神经调节模型对读。'],
    ['9.1',4,'面对来球，先接收信息，再判断来向，最后由肌肉带动骨完成接球动作。'],
    ['42.1',2,'定位调节与执行环节。传出信号到达哪一站，才能出现肌肉动作？']
  ]){
    const brain=key==='9.1'||key==='8.18',bot=key==='58.4',path=bot?['传感器','输入线路','控制器','输出线路','执行机构']:reflexPath;
    add(key,q,[R('看第几站',1,5,s+1),C('信号线路',['完整','传入中断','传出中断'])],(v,j,show)=>{
      const k=v-1,last=j===1?0:j===2?2:4,hit=k<=last;
      const pts=[[51,42],[167,42],[284,81],[167,121],[51,121]];
      const art=bg()+flow('M61 42H246Q284 42 284 80',j===1?'#a5b6b7':blue,9,!j||j===2)+
        flow('M284 82Q284 121 246 121H61',j?'#bfc3c3':red,9,j===0)+chevron(215,42,0,paper)+chevron(109,121,180,paper)+
        r(5,h=>{
          const [x,y]=pts[h],col=h<=last?ink:'#6c8483';
          const sketch=bot?b(-21,-18,42,36,h===2?navy:teal)+t(0,5,h+1,paper):
            [r(3,i=>l(-12+i*12,-15,-8+i*8,9,blue,2)+d(-12+i*12,-15,4,teal)),
             nerve(0,0,.22),brain?r(5,i=>d(-15+i%3*15,-7+14*(i>>2),11,'#d1b6d5',violet)):
               d(0,0,23,ivory,violet)+p('M0-4Q-30-23-11 0Q-26 22 0 4Q28 23 11 0Q30-24 0-4',violet),
             at(0,0,nerve(0,0,.22),1,180),ellipse(0,0,last===4?19:27,last===4?14:8,rose,brown)][h];
          return tap(0,h+1,d(x,y,26,k===h?gold:paper,col,k===h?2.5:1)+at(x,y,sketch)+
            fit(x+(h===2?18:0),y+(h<2?39:h===2?52:36),path[h],103,col,13));
        })+(j?at(j===1?113:226,j===1?42:121,d(0,0,11,red)+p('M-4-4L4 4M4-4L-4 4','none',paper,3)):'')+rail(v,0,1,5,181);
      return [art,'第 '+v+' 站 · '+path[k]+'，'+(hit?'信号可达。':'信号在前一段已中断。'),(bot?'这里只比较输入、处理和输出职责。':brain?'这条图概括感觉、判断与运动，接球需要脑参与。':key==='38.6'?'观察能直接记录动作先后，图中的神经活动属于机制解释。':'完整的反射活动需要各环节协同。')+' '+path.join(' → ')+'。'];
    });
  }
  for(const [key,n,q] of [
    ['38.2',0,'吸吮反射与听到约定铃声后做出学过的反应，哪一个不依赖学习？'],
    ['38.3',1,'比较初次听到铃声和已经知道铃声含义的人，能从声音本身读出规则吗？'],
    ['152.0',1,'对照先天反射和学过的信号。改变以往经验，哪个反应的解释要改变？']
  ]){
    add(key,q,[C('案例',['生来具有','约定铃声'],n),C('铃声规则',['未学过','已学过'])],(i,j,show)=>{
      const art=bg()+card(14,12,332,135)+(i?at(69,68,p('M-23 17Q-17 10-16-4C-15-34 15-34 16-4Q17 10 23 17Z',gold,ochre)+d(0,19,6,ochre)+
        r(3,h=>p('M'+(25+h*8)+'-14q11 12 0 24','none',blue,2))):d(68,62,26,'#e9ae80')+d(64,57,2,ink)+ellipse(54,73,6,3,ivory,brown))+
        fit(69,128,i?'铃声':'吸吮反射',96)+arrow(122,62,194,62,j||!i?jade:'#9ba8aa',3)+
        fit(262,71,!i?'先天反射':j?'知道含义':'含义未知',126,jade,18)+fit(258,122,i?(j?'已知信号':'首次接触'):'无须学铃声规则',148,ink,14)+tabs(1,j,['首次接触','有过学习']);
      return [art,i?(j?'有过学习，可按约定作出反应。':'听得见也未必知道约定。'):'这里的先天反射无需学习铃声规则。','判断依据是反应形成是否依赖经验，不能只比快慢。'];
    });
  }
  for(const [key,s,q] of [
    ['58.2',0,'点脑、脊髓和通向四肢的神经。哪些结构一起组成中枢部分？'],
    ['58.3',1,'从整个神经系统向内看，找到大脑表面的皮层。它与大脑平级吗？'],
    ['58.5',3,'在中枢与周围之间切换，哪一类结构把身体各部分和中枢相连？'],
    ['141.0',1,'把语言活动的有关功能定位到大脑皮层，再与通向四肢的线路比较。']
  ]){
    const names=['脑','大脑皮层','脊髓','周围神经'];
    add(key,q,[C('部位',names,s),C('标色',['选一处','分区'])],(k,j,show)=>{
      const center=j?blue:violet;
      const art=bg()+d(115,32,26,ivory,teal,1.4)+
        p('M108 58L79 67L37 113L54 119L82 94L82 126L90 150H106L115 121L124 150H140L148 126V94L178 119L193 113L151 67L122 58Z',ivory,teal)+
        r(2,h=>at(115,0,'<g transform="scale('+(h?1:-1)+' 1)">'+p('M0 70L31 77L66 114M0 92L12 109L18 143M0 84L26 95','none',j?jade:k===3?red:ochre,k===3?4:2)+'</g>'))+
        l(115,38,115,111,k===2?red:center,7)+r(5,h=>d(104+(h%3)*11,25+(h>2?9:0),11,k===0?rose:'#d7bfd8',k===1?red:center,k===1?3:1))+
        r(4,h=>tap(0,h,mark(274,26+34*h,141,names[h],k===h)+d(...[[112,31],[129,16],[115,73],[59,101]][h],9,h===k?gold:'transparent',h===k?ink:'none')))+
        tabs(1,j,['点选部位','区分中枢与周围']);
      return [art,names[k]+' · '+['组成中枢的一部分。','属于大脑表面的灰质。','位于椎管内，属于中枢。','连接中枢与身体各处。'][k],key==='141.0'?'语言活动依赖大脑皮层相关区域协同。简图没有表示细分功能区。':'脑和脊髓构成中枢部分。脑、脊髓发出的神经等属于周围部分，示意只画出部分线路。'];
    });
  }
  for(const [key,start,ask] of [
    ['8.5',0,'把感受部位放回鼻腔和口腔。气味与味道的感受位置有什么不同？'],
    ['8.6',1,'观察闻香师的描述。气味进入鼻腔后，直接接收刺激的部分在哪里？'],
    ['8.7',2,'观察不同接触，区分皮肤能感受的压力与温度变化。'],
    ['8.10',3,'切换环境线索，看首先接收相应刺激的部位如何变化。']
  ]){
    const labels=['气味','味道','轻触','凉意'],organs=['鼻腔嗅区','舌等处味蕾','皮肤触觉感受器','皮肤温度感受器'];
    add(key,ask,[C('刺激',labels,start),C('放大',['感受部位','传入信息'])],(k,j,show)=>{
      const art=bg()+card(10,8,340,140)+
        (k<2?p('M125 132Q132 116 143 98Q165 23 111 21Q67 16 56 41L40 69L55 73L53 91L60 114L88 114L91 132',ivory,ochre,2)+
          p('M53 64Q97 33 111 62V86H55','none',rose,9)+p('M53 90Q71 72 103 91Q78 101 53 90',rose,brown)+
          r(4,h=>d(68+9*h,k?87:50-h%2*3,4,red))+arrow(26,k?90:52,58,k?90:52,blue):
          b(26,72,138,58,redbg)+b(26,63,138,15,rose,3)+r(4,h=>p('M'+(45+h*31)+' 124v-28l-6-14m6 14l6-15','none',violet,2))+
            (k===2?arrow(94,26,94,62,ink,4):r(3,h=>d(60+h*33,46,11,sky,blue))))+
        (j?flow('M122 76L203 76',violet,4,true)+d(208,76,5,gold,ink):'')+
        fit(268,47,labels[k],109,jade,18)+fit(269,90,j?'传向中枢':organs[k],140,blue,16)+fit(271,125,j?'形成相应感觉':'接收刺激',130,ink,14)+tabs(0,k,labels);
      return [art,labels[k]+' → '+organs[k]+'。','感受器接收刺激并引发相应信号，大脑参与感觉形成。食物的风味可同时受到味觉和嗅觉影响。'];
    });
  }
  add('8.15','点击设备的三个功能模块。哪里收声，哪里处理信号？设备输出后还需要什么？',[R('环节',1,4,2),C('声源',['近','远'])],(n,k,show)=>{
    const a=['拾音','处理','输出','感受'],bodies=[d(0,-3,19,ink)+l(0,10,0,25,ink,5)+r(3,j=>l(-9,-8+j*6,9,-8+j*6,paper)),
      b(-19,-19,38,38,teal,2)+r(4,j=>at(0,0,l(-8,-19,-8,-26,ink)+l(6,-19,6,-26,ink),1,90*j)),
      p('M-20-10H-8L10-23V23L-8 10H-20Z',blue)+p('M15-12Q24 0 15 12','none',ink,2),d(0,0,22,rose,brown)+p('M-11 0Q0-18 14 0Q14 14-5 9','none',brown,3)];
    return [bg()+r(4,j=>tap(0,j+1,at(49+87*j,70,b(-38,-48,76,117,n===j+1?ivory:paper,9,n===j+1?ochre:'none')+
      bodies[j]+fit(0,52,a[j],65)+(!j?r(k?1:3,h=>d(-29,-23+h*12,3,teal)):'')+(j<3?chevron(44,0):''))))+rail(n,0,1,4),
      '第 '+n+' 环 · '+a[n-1]+'。','拾音器接收声音，处理器转换或调整信号，输出端把信号送出。人体仍需接收和处理信息。'];
  });
  add('8.3','同样的调查人数，改变报告某现象的人数，再换一组总人数。比较人数与比例。',[R('记录人数',0,20,12),C('调查人数',['20 人','40 人'])],(n,k,show)=>{
    const m=k?40:20;
    return [bg()+r(m,h=>d(26+h%10*25,39+26*Math.floor(h/10),9,h<n?teal:paper,ink))+fit(295,54,n+' / '+m,92)+
      fit(295,91,fmt(n*100/m)+'%',94,jade,21)+fit(287,129,'模拟调查',116,ink,13)+rail(n,0,0,20),'分子 '+n+' 人，分母 '+m+' 人。','比例 = 所选人数 ÷ 这组总人数。样本比例不能直接代替其他群体的比例。'];
  });
  for(const [key,j] of [['132.0',0],['132.1',1]]){
    add(key,j?'同一张抓尺图改用不同的读数边缘。记录差异来自动作还是读数规则？':'拖动第三次计时，比较一组数据的平均值与单次结果。',[R(j?'下沿刻度':'第三次计时',j?5:100,j?25:300,j?16:240,j?'cm':'ms',j?1:10),C('读数',j?['下沿','上沿']:['单次','平均'])],(n,k,show)=>{
      const a=[180,210,n],avg=fmt((390+n)/3);
      const art=bg()+(j?b(26,51,303,40,ivory,3,ochre)+r(31,h=>l(28+h*10,51,28+h*10,h%5?62:73,ink,1.4)+(h%5?'':t(28+h*10,85,h,ink,12)))+
        b(28+n*10,32,30,88,'#e19a63',10)+l(28+n*10+30*k,24,28+n*10+30*k,123,red,3)+fit(182,148,(n+3*k)+' cm',180):
        r(3,h=>b(40+62*h,133-a[h]*.35,40,a[h]*.35,teal)+t(60+h*62,150,h+1))+(k?l(27,133-avg*.35,223,133-avg*.35,red,3):'')+
        fit(283,60,k?'三次平均':'第三次',114)+fit(283,94,(k?avg:n)+' ms',124,blue,19))+rail(n,0,j?5:100,j?25:300);
      return [art,j?'这张图旋转为横向，下沿在左，上沿在右。':'记录 180、210、'+n+' 毫秒。',j?'同一动作换读数边缘会相差 3 厘米，应在比较前统一规则。':'三次相加再除以三，平均值约 '+avg+' 毫秒。'];
    });
  }
  // The elbow pivot stays fixed. The hand follows a circular arc, not a straight interpolation.
  const bone=(x,y,u,v,w=11)=>l(x,y,u,v,ochre,w+3)+l(x,y,u,v,ivory,w)+d(x,y,w*.68,ivory,ochre,1.5)+d(u,v,w*.68,ivory,ochre,1.5);
  const muscle=(x,y,u,v,c,width)=>at(x,y,(()=>{
    const len=Math.hypot(u-x,v-y);
    return l(0,0,len,0,ochre,4)+l(0,0,len,0,paper,2)+ellipse(len/2,0,len*.33,width,c,brown,1);
  })(),1,Math.atan2(v-y,u-x)*180/Math.PI);
  for(const [key,start,focus,q,reason] of [
    ['9.0',100,0,'逐层打开骨、关节、骨骼肌。单看骨的位置能解释弯曲的动力吗？','骨起支撑和杠杆作用，关节允许骨之间发生相对运动，骨骼肌收缩提供动力。'],
    ['9.4',70,2,'从屈曲位把前臂放平。哪些结构起支撑作用，哪些结构提供拉力？','肌肉以拉力作用于骨。骨的位置变化不表示骨本身缩短。'],
    ['9.5',110,0,'打开肌肉层，再返回骨架。哪一层体现了运动系统比骨骼多出的结构？','骨和骨连结组成骨骼。运动系统还包括骨骼肌。'],
    ['9.6',130,1,'保持上臂固定，改变前臂位置。哪一个点既连接两骨又允许转动？','关节是活动的骨连结。模型用单个固定支点简化肘关节。'],
    ['9.8',80,1,'把手臂两段夹角从 80° 调到 140°。记录所用参照边和角度变化。','本图量的是从肘指向肩和手的两条射线所成夹角，变大表示伸展。'],
    ['9.9',70,2,'寻找红色较厚的肌腹和两端连接骨的浅色肌腱，比较屈伸两种状态。','肌腹能够收缩，两端肌腱传递拉力。模型只示意附着与长度变化。'],
    ['9.10',140,2,'换到肌肉层比较上臂前后两侧。把位置名称与促成的动作对应。','上臂前侧的肱二头肌参与屈肘，后侧的肱三头肌参与伸肘。'],
    ['9.11',100,2,'来回改变夹角。屈肘与伸肘主要是哪一侧的肌肉发力？','简化到主要主动肌看，屈肘时屈肌收缩，伸肘时伸肌收缩。实际运动还会协同稳定。'],
    ['9.12',90,1,'沿前臂找转动支点。拖动角度，哪一处保持不动？','肘关节对应支点，前臂骨相当于杠杆，肌肉通过附着点施力。'],
    ['9.15',150,2,'跟踪图中弧线。夹角变小时，屈肌和伸肌两侧的变化相同吗？','相对肌群协同完成屈伸。图中肌肉粗细只用来突出两侧的相对变化。'],
    ['42.0',100,2,'活动前臂时定位转动的骨、连接处和发力的肌肉。单图还看不到哪些系统？','画面记录运动系统。运动调节涉及神经系统，供氧涉及呼吸和循环系统。']
  ]){
    const layers=['骨','支点','肌肉'];
    add(key,q,[R('两段夹角',50,160,start,'°',5),C('剖面',layers,focus)],(n,k,show)=>{
      const rad=(180-n)*Math.PI/180,c=Math.cos(rad),s=Math.sin(rad),x=159,y=126,X=x+101*c,Y=y-101*s,a=(160-n)/110;
      const art=bg()+p('M260 126A101 101 0 0 0 94 49','none','#95b5b1',1.5)+
        p('M125 126A34 34 0 0 1 '+(x+34*c)+' '+(y-34*s),'none',blue,2.6)+
        bone(29,y,x-2,y,13)+bone(x,y,X,Y,11)+at(x,y,l(8,9,96,8,ochre,6)+l(8,9,96,8,ivory,4),1,n-180)+
        (k===2?muscle(44,108,x+26*c-8*s,y-26*s-8*c,red,6+a*7)+muscle(45,143,x-9*c,y+8+7*s,blue,13-a*7):'')+
        d(x,y,9,k===1?gold:paper,ink,2)+d(X,Y,9,gold,ink,1.6)+
        fit(299,38,n+'°',90,blue,24)+fit(296,66,n<90?'锐角':n===90?'直角':'钝角',93,jade,16)+
        fit(52,22,k===2?'屈肌示意':k===1?'肘为支点':'上臂',91,k===2?red:ink,14)+
        (k===2?l(47,28,75,85,red,1.5):'')+rail(n,0,50,160,180);
      return [art,'夹角 '+n+'°。'+(k===2?'红色标出屈肌，蓝色标出伸肌。':'黄色端点随前臂转动。'),reason];
    });
  }
  for(const [key,k,ask] of [
    ['9.7',0,'转动上方的骨。哪一侧是凸出的关节头，哪一侧是相对凹入的关节窝？'],
    ['9.13',1,'放大两骨相对的表面。在表面与间隙之间切换，什么结构有助于减少摩擦？'],
    ['9.17',2,'点开关节囊和关节腔，再改变转角。各结构怎样兼顾活动和稳定？']
  ]){
    const labels=['关节面','软骨','关节囊','关节腔'];
    add(key,ask,[R('转角',-35,35,10,'°',5),C('突出',labels,k)],(n,v,show)=>{
      const art=bg()+at(121,72,
        b(-64,-49,128,117,'#d7edeb',47,v===2?red:teal,v===2?5:2)+
        p('M-52 34Q0 91 52 34L18 65V81H-18V65Z',ivory,ochre,2)+
        p('M-52 31Q0 87 52 31','none',v===1?red:teal,7)+
        at(0,0,b(-14,-61,28,66,ivory,8,ochre,2)+d(0,0,39,ivory,ochre,2)+p('M-39 5Q0 75 39 5','none',v===1?red:teal,6),1,n)+
        (v===3?p('M-50 13Q0 83 50 13','none',blue,5):''))+
        r(4,j=>tap(1,j,mark(280,26+j*35,133,labels[j],j===v)))+fit(121,77,'关节头',61,brown,13)+
        fit(121,148,'关节窝',56,ink,12)+rail(n,0,-35,35,177);
      return [art,labels[v]+' · '+['关节头较凸，关节窝较凹。','软骨覆盖相对的关节面。','关节囊包围关节。','腔内有少量滑液。'][v],'关节软骨和滑液帮助减少摩擦，关节囊等结构有助稳定。图中间隙已放大，转角不代表人体活动范围。'];
    });
  }
  add('9.14','让模型逐渐下蹲，比较大腿和小腿的夹角。脚的位置有没有移动？',[R('屈曲程度',0,55,35,'°',5),C('图层',['姿态','量角'])],(n,k,show)=>{
    const a=n*Math.PI/180,x=139,y=148,X=x+51*Math.sin(a),Y=y-51*Math.cos(a),hip=y-102*Math.cos(a);
    const fig=bg()+l(47,151,220,151,jade,3)+l(x-6,y,x+29,y,ink,7)+l(x,y,X,Y,blue,10)+l(X,Y,x,hip,ink,12)+
      l(x,hip,x+16,hip-26,teal,16)+d(x+21,hip-37,9,ochre)+l(x+15,hip-21,x+50,hip-18,ochre,5)+d(X,Y,7,gold,ink,2)+
      (k?p('M'+(X-24*Math.sin(a))+' '+(Y-24*Math.cos(a))+'A24 24 0 0 0 '+(X-24*Math.sin(a))+' '+(Y+24*Math.cos(a)),'none',red,2):'')+
      fit(278,58,'膝内角',101,ink,16)+fit(278,92,(180-2*n)+'°',118,blue,25)+rail(n,0,0,55);
    return [fig,'相邻两段等长，足端固定。夹角 '+(180-2*n)+'°。','模型中膝弯曲越明显，所画夹角越小。屈曲程度按两段各自偏离竖直的角度表示。'];
  });
  add('9.2','切换抬翼与下拍，跟踪胸骨、胸肌和翼的位置。',[R('翼的方向',-40,45,25,'°',5),C('突出',['支撑','动力'])],(n,k,show)=>{
    const art=bg()+r(2,j=>at(180,81,'<g transform="scale('+(j?-1:1)+' 1)">'+at(19,0,p('M0 0L129-6Q121 16 90 16L77 26L62 18L31 27L0 12Z',ivory,ochre)+
      bone(0,0,62,2,6)+bone(62,2,118,0,4),.88,n)+'</g>'))+
      ellipse(180,87,33,52,ivory,ink,2)+d(180,42,22,blue)+p('M172 45L180 58L188 45Z',gold)+
      r(2,j=>ellipse(165+30*j,95,13,29,k?red:rose,brown))+l(180,70,180,130,k?ochre:blue,5)+
      fit(64,n<0?143:21,k?'胸肌提供动力':'骨骼支撑翼',116,ink,14)+rail(n,0,-40,45,178);
    return [art,n>0?'翼端低于肩部。':n<0?'翼端高于肩部。':'翼端接近肩高。','发达的胸肌以胸骨等为附着基础，牵动翼骨。姿态只给位置，不单独证明正向哪边运动。'];
  });
  add('9.3','点两根堆叠柱，分别读肌肉部分与整柱的量。切换到占比后还能直接比较总量吗？',[C('图表',['相对量','百分比']),C('读数',['肌肉','全部'])],(mode,k,show)=>{
    const a=[[2,4],[9,6]];
    return [bg()+r(2,h=>{
      const [v,t0]=a[h],total=v+t0,scale=mode?105/total:7;
      return b(44+124*h,139-total*scale,76,t0*scale,sky,2)+b(44+124*h,139-v*scale,76,v*scale,teal,2)+
        fit(82+124*h,129-total*scale,mode?fmt((k?total:v)/total*100)+'%':k?total:v,74,ink,14)+t(82+124*h,155,h?'活动':'安静',ink,12);
    })+fit(302,48,'浅蓝 其他',92,blue,13)+fit(302,88,'绿色 肌肉',92,jade,13)+tabs(1,k,['只读肌肉','读整柱']),
      '教学模拟 · '+(mode?'每柱合计 100%。':'两根柱共用相同刻度。'),'示例中肌肉由 2 增至 9，整柱由 6 增至 15。百分比图显示构成，不能恢复总量。'];
  });
  add('9.16','按时间切换两组假想化石资料。将测量位置改为同一块骨后，可以追问什么？',[C('资料',['较早','较晚']),C('测量',['相同部位','不同部位'])],(k,j,show)=>{
    const art=bg()+r(2,h=>b(16,17+67*h,328,62,k===h?gold:ivory,7)+
      r(4,z=>at(50+61*z,47+67*h,at(0,0,bone(-14,0,h?18:11,0,9),1,7*z-8)))+fit(295,51+67*h,h?'较晚':'较早',66,ink,15))+
      tabs(1,j,['相同部位','不同部位']);
    return [art,j?'部位未对齐，不能直接比长度。':'在同一部位比较早晚样本。','可提出“不同年代的同一类颈椎长度分布有何差异”。还要核对年代与样本代表性。仅凭两组模型不能推得演化原因。'];
  });
  for(const [key,n,q] of [
    ['77.1',0,'转动放大选择，观察长骨中段与两端的形状差异。'],
    ['77.2',1,'打开长骨剖面。哪一层靠近骨外表，哪一部分藏在内部？'],
    ['77.3',2,'对照组成与性质。把硬度和韧性分开，为什么不能只保留其中一种？']
  ]){
    const names=key==='77.3'?['无机盐','胶原蛋白','共同作用']:['中段骨干','表面骨膜','骨髓腔','骨端'];
    add(key,q,[C('查看',names,n),C('剖面',['表面','打开'],1)],(k,z,show)=>{
      const material=key==='77.3';
      const art=bg()+p('M42 39Q12 50 31 80Q12 111 42 123Q61 132 87 106H273Q298 135 322 119Q349 101 329 81Q350 43 315 38Q291 33 273 57H87Q66 32 42 39Z',ivory,brown,2)+
        (z?b(75,71,205,20,rose,10,red)+r(2,h=>r(12,j=>d(45+h*245+9*(j%4),61+17*Math.floor(j/4),3,ochre))):'')+
        (!material?[l(99,111,261,111,blue,3),l(90,57,271,57,jade,5),ellipse(180,81,86,14,'none',red,3),d(57,81,41,'none',jade,3)][k]:
        k===1?r(4,j=>p('M106 '+(64+j*10)+'q25 4 45 0t90 0','none',teal,2)):k===0?r(9,j=>d(111+17*j,82,5,blue)):'')+
        fit(179,25,names[k],222,ink,17)+tabs(0,k,names);
      return [art,names[k]+' · '+(material?['与硬度有关。','与韧性有关。','硬度与韧性并存。'][k]:['中段呈长管状。','覆盖骨的大部分外表面。','内有骨髓。','两端常较粗大。'][k]),
        material?'无机盐主要支持硬度，有机成分使骨具有一定韧性。两类物质在骨组织中共同存在。':'骨膜与生长、修复有关，红骨髓具有造血功能。图示位置和比例已简化。'];
    });
  }
  for(const [key,q] of [['77.0','切到侧面比较脊柱曲线和足弓。观察承重结构的弯曲特点。'],['77.4','点躯干或肢体，区分中轴骨和四肢骨。']]){
    add(key,q,[C('方向',['正面','侧面']),C('部位',['中轴','四肢'])],(j,k,show)=>{
      const art=bg()+at(113,79,d(0,-53,17,ivory,ochre,2)+p(j?'M0-37Q-24-22 0-7T0 31':'M0-37V31','none',k?ochre:blue,7)+
        r(4,h=>ellipse(0,-22+9*h,j?21:27,12,'none',k?ochre:blue,2))+
        r(2,h=>at(0,0,'<g transform="scale('+(h?1:-1)+' 1)">'+l(4,-32,27,-25,k?red:ochre,5)+l(27,-25,42,3,k?red:ochre,6)+l(42,3,46,23,k?red:ochre,5)+l(0,21,11,33,k?red:ochre,5)+l(11,33,14,54,k?red:ochre,6)+l(14,54,20,72,k?red:ochre,5)+'</g>')))+
        b(192,19,149,124,paper,11)+fit(266,47,j?'足弓侧面':k?'四肢骨':'中轴骨',128,ink,17)+
        (j?p('M213 104Q239 56 266 81T322 104','none',ochre,9)+l(208,110,327,110,ink):fit(266,92,k?'上肢与下肢':'如脊柱和肋骨',138,k?red:blue,15))+tabs(1,k,['中轴','四肢']);
      return [art,'示意只选取部分骨骼，重点比较形态。','侧面脊柱有生理弯曲，足弓也呈弧形。正面图突出躯干与四肢的分区，不能用它代替侧面观察。'];
    });
  }
  add('38.7','模拟滑行时向左偏离。调整回转量，再读一次和标线之间的距离。哪条信息算反馈？',[R('向右修正',0,8,3,'格'),C('阶段',['发现偏差','发出指令','重新观察'],2)],(n,k,show)=>{
    const x=180+20*(n-5),current=k===0?80:x;
    return [bg(sky)+p('M110 12H249L337 151H23Z',paper)+l(180,17,180,150,teal,3,'5 4')+
      l(80,48,current,119,blue,3,'4 4')+person(current,119,orange,1.1)+l(current-14,122,current+17,125,ink,3)+
      (k===2&&x!==180?arrow(current,135,180,135,red,2):'')+fit(180,28,k===2?'离标线 '+Math.abs(n-5)+' 格':k?'右移 '+n+' 格':'向左偏 5 格',186,ink,14)+rail(n,0,0,8),
      ['发现向左偏。','改变姿态的指令。','根据修正后的实际位置重新判断。'][k],'重新观察提供反馈。右移 5 格能回到标线上，更多或更少仍需调整。'];
  });
  const gutNames=['口腔','咽','食管','胃','小肠','大肠','肛门'];
  function gutRoute(n,j){
    const stations=[[89,20],[114,31],[114,53],[141,80],[109,116],[57,119],[101,157]];
    const tube='M85 20H110Q114 20 114 31V64Q124 87 144 83Q148 89 140 95L75 101Q59 112 81 112H129Q143 122 128 124H80Q71 133 101 135L61 140L57 93H158V136Q157 144 122 144H101V157';
    return bg()+flow('M85 20H110Q114 20 114 31V66',brown,11)+
      p('M112 63Q128 76 138 55Q169 48 158 72Q146 104 106 86L89 96Q79 63 112 63',rose,brown,2)+
      b(56,94,101,50,redbg,9)+flow('M61 140L57 93H158V136Q157 144 122 144H101V157',ochre,12)+
      flow('M145 90L75 101Q59 112 81 112H129Q143 122 128 124H80Q71 133 101 135L61 140',rose,9)+
      (j?p('M28 56Q64 35 101 49L101 71L49 86Q22 84 28 56',brown)+
        flow('M66 68Q86 74 85 97',jade,4,true)+b(96,88,43,7,gold)+arrow(105,91,85,98,blue,2)+
        d(72,30,9,gold,ochre)+arrow(72,22,85,20,blue):flow(tube,red,3,true))+
      r(stations.length,h=>tap(0,h,d(...stations[h],h===n?9:5,h===n?gold:paper,ink)+d(...stations[h],11,'transparent')))+
      card(192,12,155,139)+fit(269,40,'第 '+(n+1)+' 站',124,jade,14)+fit(269,77,gutNames[n],124,ink,22)+
      fit(269,108,['咀嚼搅拌','共同通道','输送食团','暂存和初步消化','消化吸收的主场','吸收部分水等','排出残渣'][n],141,brown,14)+
      fit(269,136,j?'支线示分泌物':'虚线示食物路径',142,blue,12)+rail(n,0,0,6,181);
  }
  for(const [key,start,isGland,q,why] of [
    ['13.1',0,0,'沿食物经过的管道前进，注意经过哪些器官，再打开消化腺图层。','食物依次通过消化道，消化腺可用导管输送消化液，食物不必进入肝或胰。'],
    ['13.2',4,1,'区分黄色的胰、棕色的肝和口腔附近的唾液腺。消化液分别进入哪一段？','唾液流入口腔。肝产生的胆汁和胰分泌的胰液进入小肠。胆汁不含消化酶。'],
    ['13.7',4,0,'从胃向后走。哪一段是主要的吸收位置？大肠还有哪些任务？','小肠是主要的吸收部位，大肠也能吸收部分水、无机盐等。'],
    ['13.8',3,0,'消化与吸收是同一步吗？沿管道把两种作用分别定位。','消化把大分子食物成分转为可吸收的小分子。吸收是物质经消化道壁进入体内的过程。'],
    ['13.13',2,1,'在主通路和消化液支路之间切换，哪几段能接到另一器官的分泌物？','图中用支路表示分泌物去向，主通路表示食物移动。两条线进入小肠的物质不相同。'],
    ['13.16',5,0,'把滑块从小肠推到末端。未消化残渣与吸收的物质还会走同一条路吗？','被吸收的物质通过消化道壁。留下的残渣才继续沿通道排出。']
  ])add(key,q,[R('位置编号',0,6,start),C('切换图层',['看食物','看消化腺'],isGland)],(n,k,show)=>[gutRoute(n,k),'当前位置 · '+gutNames[n]+'。'+(n===6?'到达通路末端。':'下一站是'+gutNames[n+1]+'。'),why]);
  for(const [key,k,q] of [
    ['13.3',1,'把一块食物逐渐分成小块。改变块数时，里面的分子链是否一定断开？'],
    ['13.4',0,'对比“嚼碎了”和“有甜味”两条课堂记录。哪一步是观察，哪一步需解释？'],
    ['13.15',2,'先分小块，再模拟淀粉逐步消化。两次操作改变的对象一样吗？']
  ])add(key,q,[C('食物外形',['一整块','两小块','四小块'],k),C('分子示意',['长链','短链','单体'])],(v,m,show)=>{
    const n=[1,2,4][v],len=[8,4,1][m];
    return [bg()+fit(178,24,'食物块大小',200,brown,15)+r(n,h=>b(36+h*288/n,34,278/n,36,gold,4,ochre))+
      fit(178,96,'只放大看其中一条链',250,blue,15)+r(8,h=>(h%len?l(60+(h-1)*34,125,60+h*34,125,ink,3):'')+d(60+h*34,125,11,teal,ink))+
      tabs(1,m,['长链','短链','单体']),n+' 块食物。选中链分成 '+(8/len)+' 组。','牙齿能把食物分小。化学性消化可把淀粉等大分子逐步分解。'+(key==='13.4'?'甜味是感受，不能仅凭口感就断定成分与数量。':'图中的圆点是简化的糖单元。')];
  });
  for(const [key,j] of [['13.5',0],['13.14',1]])add(key,'分别控制咬合与舌的推送。哪种动作能改变食物所在的位置？',[R('咬合',0,3,1),C('舌',['放松','推向咽'],j)],(n,k,show)=>{
    const art=bg()+p('M47 35H303V133H47Q20 82 47 35',redbg,brown,2)+
      r(7,h=>b(49+h*31,35,29,26+n*6,paper,7,ochre)+b(49+h*31,104,29,28,paper,7,ochre))+
      p(k?'M49 122Q125 49 280 102L245 128Z':'M49 124Q101 91 265 114L232 129Z',rose,brown,2)+
      r(n+1,h=>b((k?228:81)+h*(60/(n+1)),81,53/(n+1),22-n*3,gold,4,ochre))+
      arrow(130,147,k?275:176,147,teal,3)+t(301,93,'咽',brown,14)+tabs(1,k,['舌放松','舌推送']);
    return [art,'牙齿把食物分成小块，舌协助搅拌和推送。','“切断、磨碎”对应牙齿，“搅拌、推送”主要对应舌。这个侧面图只示意分工。'];
  });
  add('13.12','保持底边宽度不变，改变绒毛数量和高度。比较接触边界的长度。',[R('褶起个数',1,7,4),R('高度',0,50,35,'格',5)],(n,h,show)=>{
    const len=fmt(2*n*Math.hypot(140/n,h));
    return [bg()+fit(180,25,'固定底宽 280 格',266,ink,17)+b(40,107,280,22,rose)+
      r(n,j=>at(40+j*280/n,106,p('M0 0L'+140/n+' '+(-h)+'L'+280/n+' 0',rose,brown,2)+l(140/n,14,140/n,-h*.64,red,3)))+
      fit(180,149,'边界约 '+len+' 格',309,blue,16)+rail(n,0,1,7),'剖面边界约为平直边界的 '+fmt(+len/280)+' 倍。','小肠绒毛等能增加吸收表面积。这里用二维锯齿边长类比，没有计算真实三维面积。'];
  });
  for(const [key,i,prompt] of [
    ['70.0',0,'选血浆、原尿和尿液，追踪蛋白质、葡萄糖等在简图里的位置。'],
    ['70.1',1,'从滤过处沿肾小管走，找出肾小球、肾小囊和肾小管的对应位置。'],
    ['70.3',0,'比较单层选择性屏障和有后续重吸收的肾单位，哪个过程不能由一层膜代表？'],
    ['70.4',2,'先看进入肾小囊的方向，再看肾小管周围返回血流的方向。']
  ]){
    const names=['血浆','原尿','尿液'];
    add(key,prompt,[C('读哪一处',names,i),C('追踪物质',['水','大分子蛋白','葡萄糖','尿素'])],(n,k,show)=>{
      const found=!(n>0&&k===1)&&!(n===2&&k===2);
      const art=bg()+flow('M18 48H83Q107 39 105 68Q76 103 54 73Q56 55 90 68V19H311V98',red,9,true)+
        p('M37 49Q14 122 122 86L128 50','none',ochre,6)+flow('M84 96Q88 143 145 125C170 110 129 58 181 63C226 67 181 126 225 124Q264 118 270 74V137H324',ochre,9,true)+
        r(3,j=>arrow(156+j*50,j===1?90:61,156+j*50,28,teal,3))+arrow(74,72,74,94,blue,2)+
        r(3,j=>tap(0,j,d([24,105,314][j],[49,116,136][j],n===j?11:6,n===j?gold:paper,ink)))+
        fit(306,57,'回流',62,ink,13)+fit(74,144,'囊腔 → 小管',133,ink,13)+tabs(0,n,names);
      return [art,names[n]+' · '+['水','大分子蛋白','葡萄糖','尿素'][k]+'，在课堂简表中'+(found?'列为有。':'未列为有。'),
        key==='70.3'?'滤过后还有选择性重吸收等环节。单纯的膜分隔不能代表完整的肾单位。':'肾小球与肾小囊参与滤过，肾小管把大部分水等重吸收回血液。教学简图忽略痕量与个体差异。'];
    });
  }
  add('70.2','用一段时间内的示意量做收支账。把滤过的水和重新进入血液的水相减。',[R('滤过',80,120,100,'份',10),R('重吸收占比',90,99,98,'%')],(a,pct,show)=>{
    const v=fmt(a*pct/100),out=fmt(a*(100-pct)/100);
    const art=bg()+r(3,j=>fit(62,39+46*j,['滤过','重吸收','余下'][j],101)+b(116,22+46*j,168,21,paper,2)+
      b(116,22+46*j,1.4*[a,v,out][j],21,[blue,jade,orange][j],1)+fit(318,39+46*j,show||j<2?[a,v,out][j]:'?',58,ink,15))+rail(pct,1,90,99);
    return [art,'滤过 '+a+' 份，重吸收 '+v+' 份。','扣除重吸收后余下 '+out+' 份。仅模拟水量的收支关系。'];
  });
  for(const [key,n] of [['109.0',1],['109.1',2]])add(key,'沿两侧输尿管向下追，区分产生、输送、暂存与排出。',[R('站号',1,4,n),C('看哪侧',['图左','图右'])],(v,j,show)=>{
    const k=v-1,art=bg()+r(2,h=>at(179,0,'<g transform="scale('+(h?1:-1)+' 1)">'+
      p('M59 43C41 27 71 6 91 24C108 45 88 78 65 68Q50 64 59 43Z',rose,brown,2)+
      flow('M60 45Q40 49 43 70T9 106',ochre,7,h===j)+'</g>'))+
      ellipse(179,114,32,23,redbg,brown,2)+flow('M179 135V151',ochre,7,k>2)+
      d([179+(j?1:-1)*76,179+(j?1:-1)*43,179,179][k],[40,70,114,145][k],9,gold,ink,2)+
      r(4,h=>tap(0,h+1,mark(42,27+36*h,76,['肾','输尿管','膀胱','尿道'][h],k===h)))+rail(v,0,1,4);
    return [art,['肾形成尿液。','输尿管把尿液送向膀胱。','膀胱暂时储存。','经尿道向外排出。'][k],'输尿管连接肾与膀胱，尿道从膀胱通往体外。'];
  });
  for(const [key,i,q] of [
    ['73.0',0,'分清皮肤上开口的结构和从开口排出的物质。'],
    ['73.1',1,'对照汗液、呼气和尿液。哪种排出物在这三条路径中都可以找到？'],
    ['73.3',0,'点皮肤剖面的两个腺体。哪一个通向皮肤表面，哪一个与毛囊相连？'],
    ['145.0',2,'从排出物查来源，分清代谢产物和消化道内的残渣。']
  ]){
    const glands=key==='73.3',options=glands?['汗腺','皮脂腺']:['汗液','呼气','尿液','未消化残渣'];
    add(key,q,[C('位置',options,i),C('标注',['名称','去向'])],(k,j,show)=>{
      const a=bg()+b(12,26,336,120,redbg)+b(12,26,336,21,rose,2)+
        p('M114 115Q94 138 80 110T115 98Q136 117 95 126T104 84V25','none',blue,5)+
        p('M261 118L231 10','none',brown,5)+ellipse(248,69,21,13,gold,ochre,2)+
        fit(181,14,'皮肤表面',105,ink,12)+d(104,23,6,aqua)+
        fit(44,64,'汗腺',50,blue,15)+l(47,73,88,101,blue,1.5)+fit(298,111,'皮脂腺',80,ochre,14)+l(273,97,255,75,ochre,1.5);
      const art=(glands||k===0?a+ellipse(k?245:106,k?68:105,k?29:39,k?20:33,'none',red,2):bg()+card(20,16,320,130)+
        (k===1?lungShape(81,81,1.6):k===2?ellipse(81,81,26,42,rose,brown):flow('M45 39H100V124H55V65H83',ochre,14))+
        arrow(126,83,193,83,teal,3)+fit(258,87,options[k],128,ink,17))+tabs(0,k,options);
      return [art,options[k]+' · '+(glands?(k?'分泌皮脂，常开口于毛囊。':'汗液排到体表。'):[j?'经皮肤排出':'含水和无机盐等',j?'由肺排出':'含二氧化碳和水蒸气',j?'经泌尿系统排出':'含水、无机盐和尿素等',j?'随粪便排出':'主要来自消化道残留'][k]),
        glands?'皮脂腺与汗腺的开口和分泌物都不同。':'排泄与排遗要分开。尿素等代谢废物随排泄途径离开，未消化残渣主要通过排遗离开。'];
    });
  }
  for(const [key,j] of [['73.2',0],['73.4',1]])add(key,'把四条水分去向换成同一单位，观察改动其中一项时总量怎样变化。',[R('体表记录',200,800,400,'mL',50),C('单位',['毫升','升'],j)],(n,k,show)=>{
    const vs=[n,300,1100,100],unit=v=>k?fmt(v/1000)+' L':v+' mL';
    return [bg()+r(4,h=>fit(44,28+h*36,['体表','呼气','尿液','粪便'][h],72)+b(84,12+h*36,165,20,paper,2)+b(84,12+h*36,vs[h]*.15,20,h?teal:blue,2)+fit(302,28+h*36,unit(vs[h]),95))+rail(n,0,200,800),
      '虚构记录，各项都按相同的时段统计。','共计 '+unit(n+1500)+'。1 L 等于 1000 mL，换单位不会改变实际总量。'];
  });
  // Fictional tables for reading units and evidence. Records describe samples only.
  const bars=(rows,limit,caption)=>bg()+fit(180,25,caption,320,jade,16)+rows.map(([title,val,unit],i)=>{
    const y=54+i*38,w=162*val/limit;
    return fit(50,y+5,title,86,ink,14)+b(99,y-11,162,22,paper)+b(99,y-11,w,22,[teal,orange,blue][i])+
      fit(307,y+5,fmt(val)+unit,82,ink,15);
  }).join('');
  for(const [key,name,factor,unit,portion,base,task] of [
    ['2.6','蛋白质',8,'克',75,100,'从 75 克改为 125 克，和基准相比各相差多少？'],
    ['2.9','维生素 C',24,'毫克',25,100,'把蔬菜样品从 25 克增加到 50 克，观察毫克数。'],
    ['2.10','奶样蛋白质',3,'克',200,100,'先看 200 克是否为基准的两倍，再试半份。'],
    ['2.14','样品能量',16,'千焦',5,1,'每增加一克，总能量就多多少千焦？'],
    ['2.17','谷物糖类',70,'克',50,100,'把质量调到 100 克，使两条色带一样长，再折半。'],
    ['2.21','标签蛋白质',8,'克',75,100,'标签按每百克列示。把食物减半，哪一条保持不变？']
  ]){
    const max=base===1?10:250,step=base===1?1:25;
    add(key,task,[R('样品质量',0,max,portion,'克',step),C('图层',['实际含量','份量比'])],(n,m)=>{
      const v=n*factor/base;
      return [bars([['基准',m?base:factor,m?'克':unit],['样品',m?n:v,m?'克':unit]],m?max:max*factor/base,
        '模拟记录 · '+(m?'质量对照':name))+fit(180,139,n+' ÷ '+base+' = '+fmt(n/base)+' 倍',300,navy)+rail(n,0,0,max),
        '样品 '+n+' 克，'+name+' '+fmt(v)+unit+'。','按基准折算，'+factor+' × '+fmt(n/base)+' = '+fmt(v)+'（'+unit+'）。'];
    });
  }
  add('2.7','选中同一列后，改变午餐份数。合计行怎样随之改变？',[R('午餐份数',0,3,1,'份'),C('汇总列',['糖类','蛋白质'])],(n,j)=>{
    const u=[45,11][j],v=[60,13][j]*n;
    return [bars([['早餐',u,'克'],['午餐',v,'克'],['两餐合计',u+v,'克']],j?50:225,'模拟记录 · '+['糖类','蛋白质'][j])+rail(n,0,0,3),u+' 克 + '+v+' 克 = '+(u+v)+' 克。','逐餐换成实际量，并按同一成分、同一单位相加。'];
  });
  add('2.18','甲乙两份样品，哪份能量较多？改变甲的质量，怎样比较每克能量？',[R('甲的质量',2,20,14,'克'),C('比较方式',['实际量','同为 10 克'])],(n,k)=>{
    const a=k?10:n;
    return [bars([['甲 '+a+' 克',a*16,'千焦'],['乙 10 克',200,'千焦']],320,'课堂样品 · 甲每克 16，乙每克 20 千焦')+rail(n,0,2,20),
      a===10?'质量已统一，乙高出 40 千焦。':'质量不同，整份的能量由质量和每克能量共同决定。','比较每克能量时，取相同质量，或用各自的总能量除以质量。'];
  });
  add('2.28','一份记录按天，另一份按多天。先统一单位，再统一天数。',[R('乙的天数',1,7,4,'天'),C('展示',['累计克数','平均每天'])],(n,m)=>{
    const a=200,c=m?600/n:600;
    return [bars([['甲 · 1 天',a,'克'],['乙 · '+n+' 天',c,'克']],600,'水果记录 · '+(m?'按天折算':'乙共 0.6 千克'))+rail(n,0,1,7),
      '乙平均每天 '+fmt(600/n)+' 克。'+(n===3?'和甲相同。':n<3?'高于甲。':'低于甲。'),'先把 0.6 千克换为 600 克。记录天数不同时，累计量的大小不能说明每日平均量的大小。'];
  });
  const tableLab=(key,ask,cols,rows,x,y,unit,legend)=>add(key,ask,[C('资料行',rows.map(a=>a[0]),y),C('资料列',cols,x)],(i,j)=>{
    const v=rows[i][1+j],w=250/cols.length;
    const read=unit[j]||'',note=Array.isArray(legend)?legend[j]:legend[v];
    return [bg()+r(cols.length,k=>tap(1,k,mark(99+w*(k+.5),23,w-5,cols[k],k===j)))+
      rows.map(([label,...vals],u)=>tap(0,u,mark(50,60+u*35,88,label,u===i))+
        vals.map((s,k)=>tap(1,k,b(101+k*w,45+u*35,w-5,30,k===j&&u===i?gold:k===j||u===i?mint:paper)+fit(99+w*(k+.5),65+u*35,s,w-10,ink,15))).join('')).join('')+
      b(9,154,342,38,navy,6)+fit(180,179,rows[i][0]+' · '+cols[j]+'　'+v+read,326,paper),
      rows[i][0]+'的'+cols[j]+'栏记录为 '+v+read+'。'+note,'先对齐行名和列名，再按这张表的单位与图例读数。'+note];
  });
  const signs={'—':'未测定，不能按零计算。','Tr':'检出痕量。','0':'本表的零值记录。','＋':'表中记为有。','−':'表中记为无。'};
  tableLab('2.8','找出谷物和豆类样品中的缺测格。它能当成 0 吗？',['指标甲','指标乙','指标丙'],[['谷物','Tr','—','0'],['豆类','0','Tr','—']],1,0,[],signs);
  tableLab('2.26','分别追踪 Tr、横线和 0。能把哪些格子合并记作零？',['甲','乙','丙'],[['样品一','—','0','Tr'],['样品二','Tr','—','0'],['样品三','0','Tr','—']],0,1,[],signs);
  tableLab('2.11','切换行和列，找出两份样品都有的成分。加号能说明多少吗？',['甲成分','乙成分','丙成分'],[['样品一','＋','＋','−'],['样品二','−','＋','＋']],1,0,[],signs);
  tableLab('2.12','在同质量样品中，先查乙的糖类，再切换到丙的水分。',['糖类','水分','蛋白质'],[['甲',12,75,6],['乙',26,55,10],['丙',4,89,3]],0,1,[' 克',' 克',' 克'],['读取糖类所在列。','读取水分所在列。','读取蛋白质所在列。']);
  tableLab('2.22','模拟表中哪个量要用千焦？观察切换表头时下方读数的单位。',['可食部占比','水分','能量'],[['甲样',82,71,390],['乙样',75,85,211]],2,0,['%',' 克',' 千焦'],['占比用百分数。','水分质量以克计。','这张表用千焦记能量。']);
  const vitaminRows=[['第一条','维生素 C','水溶性','甜椒'],['第二条','维生素 B1','水溶性','全谷物'],['第三条','维生素 A','脂溶性','动物肝脏']];
  for(const [key,i,j,ask] of [['2.16',0,1,'找出与维生素 C 同属水溶性的一行，再查看它的名称。'],['2.27',1,2,'从食物来源列出发，横向读回相应的维生素名称。']])
    tableLab(key,ask,['名称','溶解特点','来源举例'],vitaminRows,j,i,[],['此处为物质名称。','这里按溶解特点归类。','这里只举出一种来源。']);
  const forkArt=i=>[
    ellipse(0,0,26,15,ivory,ochre)+p('M-26 0Q0 5 26 0Q20 31 0 26Q-20 31-26 0',navy,ink)+r(8,h=>ellipse(h%4*9-14,Math.floor(h/4)*8-10,3,1.5,gold)),
    p('M-21 24Q-28-14 0-21Q26-17 21 24Z',ivory,ochre,2)+p('M-6-16L-1-9M4-17L8-13','none',gold,3),
    ellipse(0,1,21,27,ivory,ochre,2)+ellipse(0,6,12,13,gold,orange),
    p('M-14-16H15L12 26H-11Z',paper,navy,2)+ellipse(0,-16,14,4,sky,navy)+l(-6,-8,-5,16,sky,3),
    p('M-16-3Q-5-25 15-10Q30-2 8 21Q0 27-15 14Z',red,brown)+l(1,-7,5,-19,ochre,3)+ellipse(-4,-17,8,4,teal)
  ][i];
  const dishes=['米饭','馒头','鸡蛋','牛奶','苹果'],groups=['谷物','谷物','蛋类','奶类','水果'];
  for(const [key,n,initial,prompt] of [
    ['2.0',3,0,'点餐盘中的食物，再看右侧成分。哪些食物都含有蛋白质？'],
    ['2.1',2,1,'先按名称定位，再翻到成分栏。牛奶和鸡蛋有哪些相同的成分？'],
    ['2.4',1,2,'在谷物组来回切换，看看图中还有哪个品名与米饭同类。']
  ])add(key,prompt,[C('食物',dishes,n),C('阅读栏',['品名','成分举例','食物组'],initial)],(i,j)=>{
    const contents=[['淀粉','蛋白质'],['淀粉','蛋白质'],['蛋白质','脂肪'],['蛋白质','乳糖'],['糖类','水']];
    const vals=[ [dishes[i]],contents[i],[groups[i]] ][j];
    return [bg()+d(100,82,75,paper,teal,2)+d(100,82,64,pale,'#d1dfdd')+
      dishes.map((name,u)=>{
        const x=100+47*Math.sin(2*Math.PI*u/5),y=82-47*Math.cos(2*Math.PI*u/5);
        return tap(0,u,d(x,y,23,u===i?gold:j===2&&groups[i]===groups[u]?mint:'transparent')+at(x,y,forkArt(u),.7));
      }).join('')+arrow(174,81,202,81)+card(210,13,139,134)+fit(280,42,dishes[i],119,ink,19)+
      l(222,54,337,54,mint)+vals.map((v,u)=>mark(279,81+u*38,114,v,true,j===1?sky:mint)).join('')+tabs(1,j,['品名','成分举例','食物组']),
      dishes[i]+'，归入'+groups[i]+'组。'+(j===1?'列举了两种成分。':'点击下方另一栏再观察。'),
      '一种食物可含多种成分。同属'+groups[i]+'的图中食物有'+dishes.filter((_,u)=>groups[u]===groups[i]).join('、')+'。'];
  });
  add('2.20','依次放入五张食物卡。哪一次品名增加，组数不变？',[R('放入卡片',1,5,3,'张')],n=>{
    const count=new Set(groups.slice(0,n)).size;
    return [bg()+r(5,i=>tap(0,i+1,b(9+69*i,10,64,95,i<n?paper:'#d3e3de')+at(41+69*i,44,forkArt(i),.86)+fit(41+i*69,90,i<n?groups[i]:'待放入',60,i<n?jade:navy,14)))+
      fit(180,138,n+' 个品名　→　'+count+' 个食物组',324,ink,19)+rail(n,0,1,5),
      '已放入'+dishes.slice(0,n).join('、')+'。','米饭和馒头同属谷物制品。同组增加一个品名，组数不变。'];
  });
  for(const [key,first,prompt] of [['2.5',1,'选中奶类所在层，沿横向读出并列的三项。换层时观察项目个数。'],['2.24',0,'读出示意图的适用对象和时段。盖住图注后，哪些信息随之丢失？']])
    add(key,prompt,[C('示意层',['上','中','下'],first),C('图注',['显示','遮住'])],(i,j)=>{
      const tiers=[['油','盐'],['奶类','大豆','坚果'],['谷物','薯类']];
      return [bg()+fit(180,21,j?'图注已遮住':'简化示意 · 某组成人的每日平均记录',325,navy,14)+
        tiers.map((a,u)=>tap(0,u,b(99-u*40,32+u*40,162+u*80,35,i===u?gold:paper,6,teal)+a.map((v,k)=>fit(180+(k-(a.length-1)/2)*78,55+u*40,v,74)).join(''))).join('')+
        tabs(1,j,['显示图注','遮住图注']),
        '本层并列 '+tiers[i].length+' 项。'+(j?'缺少对象和时段。':'示例记录以日为单位。'),'同层项目并列，图中宽度未按数量绘制。引用数字还要保留原图的适用范围。'];
    });
  const weekGroups=['谷物','蔬菜','水果','蛋类','奶类'];
  for(const [key,n,prompt] of [['2.2',7,'把窗口从一天扩展到一周，检查是否每天都出现相同的食物组。'],['2.3',1,'先看周一，再逐天展开样例记录。哪一天才第一次出现水果？'],['2.29',3,'只看偏好和展开记录，会得到相同的每日食物种类吗？']])
    add(key,prompt,[R('记录天数',1,7,n,'天'),C('资料',['一周记录','口味问卷'],key==='2.29'?1:0)],(u,k)=>{
      const data=['1111111','1101111','0010110','1101011','1011001'];
      const sizes=data.map(s=>s.slice(0,u).split('1').length-1);
      return [bg()+r(7,j=>tap(0,j+1,fit(106+j*37,19,'一二三四五六日'[j],28,j<u&&!k?ink:teal,13)+
        r(5,i=>b(90+j*37,27+i*25,31,22,k||j>=u?'#cadad7':data[i][j]==='1'?teal:paper,4))))+
        r(5,i=>fit(44,44+i*25,weekGroups[i],76,ink,14))+
        (k?card(122,55,198,67)+fit(221,83,'偏好问卷',160,navy)+fit(221,109,'喜欢面食',148,jade,18):'')+rail(u,0,1,7),
        k?'问卷只记录喜欢的食物。':'绿色为有记录，白格为未出现。所选时段出现 '+sizes.filter(v=>v>0).length+' 组。',
        k?'改变天数无法从偏好还原每日记录。':'其中水果有 '+sizes[2]+' 天。判断搭配是否合适还需要食用量等资料。'];
    });
  add('2.23','把记录贴到对应栏，判断它描述了事前安排、实际发现，还是修改的理由。',[C('记录',['甲','乙','丙']),C('栏目',['计划','观察','修订理由'],1)],(i,j)=>{
    const notes=['周末再检查一次剩余量','因为三次都有剩余，需调整计划','本周三次观察到主食剩余'],names=['计划','观察','修订理由'],ok=[0,2,1][i]===j;
    return [bg()+tabs(0,i,['甲','乙','丙'],24)+card(16,53,328,62)+fit(180,90,notes[i],302)+arrow(180,120,67+j*113,156,navy)+tabs(1,j,names),
      ok?'已贴入相应栏目。':'当前栏目和记录意图不符。','这条记录属于'+names[[0,2,1][i]]+'。注意时间词和因果关系。'];
  });
  add('2.13','从食物追踪到细胞。哪一处是储能物质，哪一处利用释放的能量？',[C('追踪位置',['食物','细胞','活动'])],i=>{
    const labels=['食物中的有机物','细胞呼吸','肌肉活动'];
    return [bg()+r(3,j=>tap(0,j,card(8+j*119,27,106,108)+
      at(61+j*119,66,[forkArt(0),ellipse(0,0,39,24,mint,jade,2)+ellipse(12,-5,13,9,teal),person(0,20,orange,1.2)][j])+
      fit(61+j*119,116,labels[j],98,ink,13)))+r(2,j=>arrow(102+119*j,67,138+119*j,67,i===j+1?orange:navy,3))+tabs(0,i,labels),
      ['有机物储存化学能。','细胞呼吸释放能量。','肌肉活动需要能量。'][i],'人体利用食物中有机物储存的化学能。图中箭头表示能量联系。'];
  });
  const nutrients=['糖类','脂肪','蛋白质','水','无机盐','维生素'];
  for(const [key,n,ask] of [['2.15',3,'点选六种成分，试找出全部能直接提供食物能量的成分。'],['2.25',2,'找出既能提供能量又可为组织修复提供材料的一项。']])
    add(key,ask,[C('成分',nutrients,n),C('透视',['供能','作用举例'])],(i,j)=>{
      const notes=['主要能源物质','重要储能物质','参与组织构建和修复','运输物质的介质','钙盐参与骨的构成','参与多种生理活动'];
      return [bg()+r(6,k=>tap(0,k,mark(64+116*(k%3),25+Math.floor(k/3)*38,109,nutrients[k],k===i)))+
        b(12,91,336,58,navy)+fit(180,127,j?notes[i]:i<3?'可供能':'不直接供能',310,paper,20)+tabs(1,j,['供能','作用举例']),
        nutrients[i]+'，'+notes[i]+'。','糖类、脂肪和蛋白质可供能。其他三类同样有生理作用。'];
    });
  add('2.19','点选外框或框内的两个例子，判断“所有膳食纤维都是纤维素”是否成立。',[C('层次',['膳食纤维','纤维素','果胶'])],i=>{
    const a=['膳食纤维','纤维素','果胶'];
    return [bg()+tap(0,0,b(16,12,328,136,i===0?mint:paper,24,teal,2)+fit(180,47,a[0],275,jade,19))+
      r(2,j=>tap(0,j+1,ellipse(107+j*145,97,62,33,i===j+1?gold:ivory,ochre)+fit(107+j*145,103,a[j+1],110)))+tabs(0,i,a),
      i?a[i]+'属于膳食纤维。':'外框是一类物质，内部仅举两例。','纤维素是其中一种，果胶提供了一个反例。'];
  });
  const muscleArt=(x,y,s=1)=>at(x,y,p('M-38 1Q-15-9-7-16C10-24 22-2 37-1Q14 7 8 14C-5 27-25 4-38 1Z',red,brown,1.5)+r(4,j=>p('M-22 0Q-5 '+(j*9-15)+' 23 0','none',rose,1.5)),s);
  const heartIcon=(x,y,s=1)=>at(x,y,p('M2 23Q-29 5-19-14Q-10-24 0-12Q11-24 20-12Q29 7 2 23Z',red,brown,2)+p('M0 10V-3L-10-14','none',rose,3),s);
  const intestine=(x,y,s=1)=>at(x,y,b(-21,-20,42,40,rose,12,brown,2)+flow('M-14-24V-11H12V0H-12V10H12V24',ivory,6),s);
  const learningPath=['小肠','肺','心脏和血管','骨骼肌','神经系统'];
  const sportsArt=(i,k)=>{
    const coords=[[55,39],[55,115],[180,79],[305,115],[305,39]];
    const flowArt=flow('M100 39H119V67H150',k?teal:'#bfd3d1',6,k===1)+flow('M100 115H119V92H150',k?blue:'#bfd3d1',6,k===2)+
      flow('M216 79H243V115H266',red,7,i===2||i===3)+arrow(305,65,305,87,navy,3)+chevron(132,67,0,jade)+chevron(132,92,0,blue)+chevron(253,115,0);
    const icons=[intestine(0,0,.59),lungShape(0,0,.64),heartIcon(0,0,.62),muscleArt(0,0,.72),ellipse(0,0,18,13,rose,brown)+p('M-9-7Q8 4 0-10M-6 11Q-6-4 10 3','none',brown,2)];
    return bg()+flowArt+coords.map(([x,y],j)=>tap(0,j,b(x-45,y-30,90,60,i===j?gold:paper,9,i===j?ochre:teal)+at(x,y-10,icons[j])+fit(x,y+21,learningPath[j],84,ink,13))).join('')+
      fit(180,174,['小肠吸收营养物质','肺部完成气体交换','血液循环承担长距离运输','骨骼肌收缩，牵拉骨运动','神经系统协调运动'][i],320,jade);
  };
  for(const [key,n,k,prompt,note] of [
    ['12.1',4,0,'投篮时，点出发出动作指令和执行动作的两处。','骨骼肌收缩牵拉骨，神经系统负责协调。'],
    ['12.2',0,1,'随绿色虚线找能源物质的来路，再找直接执行动作的结构。','营养物质可提供能量，骨骼肌产生拉力。'],
    ['12.3',1,2,'追踪一次呼吸获得的氧，沿图到达运动中的肌肉。','呼吸系统和循环系统合作完成氧的获取和输送。'],
    ['12.4',2,1,'点亮营养线。消化系统到肌肉间还需要谁运输？','营养物质吸收后可随血液运输。'],
    ['12.15',3,2,'爬台阶时，找到拉动骨的结构，再逆向找供氧路径。','活动需要多个系统配合，心跳、呼吸和动作各自计数。'],
    ['42.3',0,0,'归类夏令营的问题。食物怎样被吸收？吸入气体在哪里交换？','小肠是吸收营养物质的主要场所，肺泡与血液间发生气体交换。'],
    ['42.4',2,2,'轮流跟踪葡萄糖和氧这两条路线，找出汇合点。','小肠与肺得到的物质可通过血液循环运到组织。']
  ])add(key,prompt,[C('活动结构',learningPath,n),C('追踪',['整体','营养物质','氧'],k)],(i,j)=>[sportsArt(i,j),learningPath[i]+' · '+['整体协作','从小肠追踪','从肺部追踪'][j]+'。',note]);
  const hierarchy=['细胞','组织','器官','系统','个体'];
  function levels(n,k){
    const col=[jade,navy];
    const sequence=[['心肌细胞','心肌组织','心脏','循环系统','人体'],['叶肉细胞','叶肉组织','叶','略过','开花植物体']];
    const miniCell=j=>j?b(-15,-13,30,26,mint,3,jade,2)+ellipse(6,-1,5,8,teal):
      p('M-23-4H-13L-3-11L6-4H21V5H4L-3 12L-14 5H-23Z',rose,brown)+ellipse(0,0,5,4,red);
    const icon=(j,i)=>[
      miniCell(j),r(6,u=>at(u%3*12-12,Math.floor(u/3)*12-6,miniCell(j),.38)),
      j?p('M-15 14Q-25-20 16-19Q22 14-15 14Z',teal,jade,2)+l(-19,18,11,-14,paper):heartIcon(0,0,.76),
      flow('M-8-14H-21V15H-7',blue,4)+flow('M7-14H21V15H7',red,4)+heartIcon(0,0,.52),
      j?tree(0,19,.9):person(0,18,blue,.86)
    ][i];
    return bg()+r(2,j=>r(4,i=>arrow(65+i*70,44+j*72,83+i*70,44+j*72,col[j]))+
      r(5,i=>{
        const x=40+i*70,y=43+j*72;
        if(j&&i===3)return l(x-32,y,x+32,y,col[j])+fit(x,y+22,'直接相连',61,navy,11);
        return tap(0,i,b(x-30,y-33,60,66,n===i?gold:paper,7,col[j])+at(x,y-8,icon(j,i))+
          fit(x,y+25,k?sequence[j][i]:hierarchy[i],56,col[j],13));
      }))+tabs(0,n,hierarchy);
  }
  for(const [key,n,k,prompt] of [
    ['12.0',2,1,'点心脏，再点循环系统，比较单个器官与多个器官的共同任务。'],
    ['12.5',1,0,'先圈定同一层级，再显示实例。叶和心脏能归入同一栏吗？'],
    ['12.8',3,1,'从心脏连到循环系统，观察心脏与血管共同参与的任务。'],
    ['12.9',3,0,'沿两行从器官向右追踪，哪一行单列了系统？'],
    ['12.11',2,1,'切到层级图，看心脏和叶的名称如何归到相同层级。'],
    ['12.12',4,0,'从最右端向左逐级追踪，找出只有上排经过的一级。']
  ])add(key,prompt,[C('定位',hierarchy,n),C('标签',['层级','实例'],k)],(i,j)=>[levels(i,j),['结构和功能的基本单位。','同类细胞与相关物质构成组织。','多种组织共同构成器官。','心脏推动血液，血管提供通路。','对照人体与开花植物体。'][i],
    '教材层次图中，心脏和叶都是器官。人体图中列出系统，绿色开花植物从器官直接连到个体。']);
  add('12.6','在图中逐一找到六类器官。切换到功能图，哪些参与繁殖？',[C('部位',['根','茎','叶','花','果实','种子']),C('标注',['器官','主要功能'])],(i,j)=>{
    const loc=[[109,161],[109,108],[62,72],[110,31],[166,89],[170,111]],names=['根','茎','叶','花','果实','种子'],job=['吸收水和无机盐','支持和运输','光合作用','有性繁殖','保护和传播种子','发育为新植株'];
    return [bg()+b(0,137,208,63,'#ebd3ae')+flow('M109 139V30M109 95L61 71M109 65L166 48V68',jade,6)+
      p('M109 137L88 170L56 181M109 139L109 186M109 144L133 163L150 190M109 152L91 190','none',brown,4)+
      at(60,70,ellipse(0,0,33,15,teal,jade)+l(-28,0,36,0,paper),1,25)+r(6,k=>at(110,31,ellipse(0,-13,9,13,rose,brown),1,k*60))+d(110,31,11,gold)+ellipse(166,93,33,36,orange,brown)+ellipse(166,93,25,28,ivory)+ellipse(170,111,5,8,brown)+
      loc.map(([x,y],u)=>tap(0,u,d(x,y,14,'transparent',i===u?ink:'none',3))).join('')+
      card(219,17,130,164)+fit(284,51,names[i],115,jade,21)+fit(284,95,j?job[i]:'器官',117)+fit(284,151,i<3?'营养器官':'生殖器官',120,navy),
      names[i]+'属于'+(i<3?'营养':'生殖')+'器官。','根、茎、叶、花、果实、种子都属于器官层次，图中并列展示不同生长阶段。'];
  });
  add('12.7','移动年份，把研究交流和著作发表分别放在时间线上。',[R('年份',1837,1839,1837,'年')],n=>[
    bg()+l(40,116,320,116,teal,4)+r(3,i=>tap(0,1837+i,d(40+i*140,116,8,n===1837+i?orange:ink)+fit(40+i*140,143,1837+i,64)))+
    card(61,12,238,81)+fit(180,44,['研究者交流','本题未列此年事件','施旺发表著作'][n-1837],220,navy,17)+fit(180,77,n+' 年',220)+rail(n,0,1837,1839,176,55,250),
    n===1838?'留空并不说明没有其他事件。':n===1837?'资料将交流记在 1837 年。':'发表晚于交流两年。','对齐事件动词和时间，不能把交流、发现与发表合并为同一事件。']);
  add('12.10','沿放大框深入手臂。从肌肉再向里一层可见什么？',[C('尺度',['手臂','肌肉','肌细胞'])],i=>[
    bg()+r(3,k=>tap(0,k,card(7+k*119,22,107,118)+at(60+k*119,80,[
      p('M-33-10H22V-42H41V10H-33Z',redbg,brown,2)+muscleArt(-8,0,.55),muscleArt(0,0,1.1),
      ellipse(0,0,42,10,rose,brown)+r(9,h=>l(7*h-28,-6,7*h-28,6,brown,1))+ellipse(9,-6,4,3,navy)
    ][k])+(i===k?b(8+k*119,22,105,118,'none',7,ochre,3):'')))+arrow(101,81,139,81)+arrow(221,81,253,81)+tabs(0,i,['手臂','肌肉','肌细胞']),
    ['定位手臂的局部。','一块骨骼肌含多种组织。','示意一条放大的肌细胞。'][i],'被放大的结构仍是整体中的局部。图形大小不能用来判断结构层级。']);
  for(const [key,n,prompt] of [
    ['12.13',1,'在剖面图中切换外形和内层，内膜位于哪个器官内部？'],
    ['12.14',2,'放大卵巢中的圆点，切换器官和单个细胞的名称。'],
    ['12.16',3,'从系统定位到卵巢，再观察卵细胞，核对三个层级。']
  ])add(key,prompt,[C('定位',['系统','子宫内膜','卵巢','卵细胞'],n)],i=>{
    const names=['女性生殖系统','子宫内膜','卵巢','卵细胞'];
    return [bg()+flow('M89 55Q27-5 31 71M126 55Q184-5 182 71',brown,7)+p('M69 55Q106 28 144 55Q152 83 117 108V138H96V108Q63 80 69 55Z',rose,brown,2)+
      p('M81 60Q103 71 132 60L107 108Z',ivory,i===1?jade:red,i===1?7:3)+r(2,j=>ellipse(44+j*125,82,18,12,i>=2&&!j?gold:ivory,brown,2))+
      d(45,82,5,teal)+card(215,12,134,135)+fit(282,43,names[i],123,jade)+
      (i===3?d(282,89,29,ivory,teal,3)+d(280,91,10,rose,brown):fit(282,90,['系统','子宫的一部分','器官'][i],118,navy))+
      fit(282,134,i===3?'单个细胞':'结构示意',110,ink,13)+tabs(0,i,['系统','子宫内膜','卵巢','卵细胞']),
      ['图中为部分器官。','子宫内膜是子宫的一部分。','卵巢属于器官层次。','卵细胞属于细胞层次。'][i],
      '卵巢与卵细胞分属器官和细胞层次，子宫内膜位于子宫内部。放大图未按比例绘制。'];
  });
  for(const [key,n,prompt] of [
    ['49.1',1,'沿有分支的线路与血流各走一次，哪条经过神经纤维？'],
    ['49.3',0,'沿血流追踪小圆点。哪些结构可以响应这种激素？'],
    ['49.4',0,'小圆点只表示信号。沿途看一看，能由图中数量推出作用大小吗？'],
    ['49.5',1,'来回切换两张图，辨认信号从何处出发，经过什么通路。'],
    ['49.6',0,'切换激素和神经冲动，比较两种信号到达响应部位的路径。'],
    ['42.5',0,'将内分泌腺与激素连起来，箭头上该用哪个动词？再看神经通路。']
  ])add(key,prompt,[C('调节方式',['激素','神经'],n),R('信号位置',0,8,4,'格')],(i,pos)=>{
    const x=56+31*pos;
    return [bg()+fit(180,23,i?'神经纤维上传导神经冲动':'内分泌腺分泌激素，经血液运输',329,navy)+
      (i?flow('M32 51L56 81L27 107M56 81H271L311 62M271 81L311 99M271 81H312',navy,4)+
        d(56,81,18,teal,navy)+d(56,81,7,sky)+r(6,j=>b(79+j*32,72,24,18,sky,6,navy))+d(x,81,8,gold,ink):
        b(29,60,305,42,redbg,21,red,2)+r(7,j=>ellipse(78+33*j,91,8,5,rose,brown))+r(3,j=>d(41+j*13,67,13,teal,jade))+
        r(3,j=>d(x+6*j-7,77-j%2*8,4,navy))+flow('M279 102V113H307V102',jade,5))+
      fit(60,141,i?'神经元':'内分泌腺',100)+fit(296,141,i?'神经末梢':'靶部位',100)+rail(pos,1,0,8),
      (i?'神经冲动在神经纤维上传导。':'能识别相应信号的靶部位才响应。')+'当前为路径示意。',
      '两种方式能协同。点的数量和移动速度不代表实际浓度、作用强度或传递时间。'];
  });
  add('49.0','在定位图上选择不同腺体，对照其分泌物和作用举例。',[C('部位',['甲状腺','肾上腺','胰岛'])],i=>{
    const x=[93,74,114][i],y=[62,106,120][i],list=['甲状腺激素','肾上腺素','胰岛素'];
    return [bg()+d(93,32,23,ivory,ink)+p('M81 52V63L45 74L57 148H129L141 74L105 63V52',ivory,ink,2)+
      r(2,j=>ellipse(87+j*12,62,6,9,rose,brown)+ellipse(74+j*39,108,7,5,red))+ellipse(97,120,24,6,gold,ochre)+
      d(x,y,13,'none',jade,3)+arrow(x+18,y,171,y)+card(178,22,166,120)+fit(261,66,list[i],150,jade,20)+fit(261,106,['参与生长和代谢','参与应激反应','参与血糖调节'][i],154)+tabs(0,i,['甲状腺','肾上腺','胰岛']),
      '高亮处为'+list[i]+'的来源示意。','分泌部位和作用部位应分开记录。身体各部位的大小和位置已经简化。'];
  });
  add('49.2','切开胰腺示意图，切换两种分泌物，哪一条路线需要导管？',[C('来源',['外分泌部','胰岛'])],i=>[
    bg()+ellipse(81,78,64,39,gold,ochre)+r(5,j=>ellipse(41+j*21,66,13,12,rose,brown))+ellipse(86,94,13,11,teal,jade)+
    flow('M61 66H177V42H256',i?'#d0d9cf':ochre,6,!i)+flow('M86 94H177V119H254',i?red:'#d0d9cf',8,!!i)+intestine(285,42,.85)+b(252,106,80,27,rose,12,brown)+
    fit(214,27,'导管',77)+fit(292,90,'小肠',75)+fit(214,145,'血液',77)+tabs(0,i,['外分泌部','胰岛']),
    i?'胰岛分泌的激素经体液运输。':'胰液沿导管进入小肠。','同一个器官包含不同的分泌结构。判断路径时，先看分泌物名称。']);
  for(const [id] of Object.values(topics))if(!labs[id])throw Error('Missing human biology entry '+id);
  return labs;
})();
