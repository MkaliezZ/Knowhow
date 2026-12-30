// Interactive botanical illustrations. Measurements belong to the displayed example.
const plantsLabs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip,tree,person,card}=projectLabKit('flora862');
  const topics={
    '0.10':['biology.follow-plant-and-animal-branches-before-comparing-classification-labels',"顺着单元概念图的树枝比较植物和动物类群"],
    '0.14':['biology.keep-a-plant-use-column-separate-from-its-taxonomic-group',"把植物用途与类群的证据分开录入"],
    '0.20':['biology.pep7u-sign-field-category',"区分植物标牌的类群、分布和用途信息"],
    '0.23':['biology.pep7u-spore-shared-limits',"用共同特征检验关于植物类群的判断"],
    '1.0':['biology.jishao-eight-upper-sunlight-metaphor',"把光合作用的比喻还原为物质和能量的说明"],
    '1.1':['biology.plant-storage-ventilation-respiration-tradeoff',"用呼吸速率解释植物收获物储藏条件"],
    '1.2':['biology.bnu-seven-lower-folio-62',"区分呼吸作用的物质变化与释能"],
    '1.3':['biology.distinguish-heat-lost-from-total-energy-released-in-seed-records',"把萌发记录中的散热与释放的总能量分开"],
    '1.4':['biology.north-r358-carbon-oxygen-ratio',"按教材的质量关系核对二氧化碳和氧气"],
    '1.5':['biology.north-r358-different-organs',"从植物各器官的资料核对呼吸作用范围"],
    '1.6':['biology.north-r358-food-chain-origin',"按是否经过动物区分食品与植物的联系"],
    '1.7':['biology.north-r358-light-and-starch',"辨别光与淀粉在光合作用结论中的角色"],
    '1.8':['biology.north-r358-named-factor',"读题目找出光合作用资料中的目标因素"],
    '1.9':['biology.north-r358-oxygen-readout',"区分氧气变化的记录与呼吸作用的解释"],
    '1.10':['biology.north-r358-photosynthesis-columns',"把光合作用的原料、条件和产物列成不同问题"],
    '1.11':['biology.north-r358-reaction-arrows',"沿光合作用示意图分清消耗和生成"],
    '1.12':['biology.north-r358-relative-balance',"读出大气碳氧平衡中“相对”的含义"],
    '1.13':['biology.north-r358-stored-energy',"把有机物储能和呼吸释能连成两步"],
    '1.14':['biology.north-r358-three-processes',"在复习题中区分气体利用和水分吸收"],
    '1.15':['biology.north-r358-warming-record',"对齐起始温度再看呼吸与放热资料"],
    '1.16':['biology.north-r358-wood-story',"将木材中的物质和能量分别追溯来源"],
    '1.17':['biology.organic-food-chain-source',"从食物来源追到植物制造的有机物"],
    '1.18':['biology.organic-matter-source',"从绿叶到食物追踪有机物的来源"],
    '1.19':['biology.photosynthesis-canopy-light-tradeoff',"用分层叶片证据判断光照怎样影响作物光合作用"],
    '1.20':['biology.photosynthesis-inputs-products-energy',"按方向配对光合作用的物质输入、输出和能量"],
    '1.21':['biology.photosynthesis-starch-test-light-comparison',"用叶片明暗对照和显色检验新形成的淀粉"],
    '1.22':['biology.plant-carbon-and-oxygen-systems',"用物质流向解释植物参与碳氧平衡"],
    '1.23':['biology.respiration-matter-energy',"分开记录呼吸作用中的物质变化和能量释放"],
    '1.24':['biology.respiration-oxygen-loss',"用配对氧气读数判断呼吸的消耗"],
    '1.25':['biology.root-respiration-soil',"把根细胞呼吸与土壤孔隙中的空气联系起来"],
    '1.26':['biology.starch-source-versus-use',"区分淀粉的形成来源和产品用途"],
    '1.27':['biology.trace-which-photosynthesis-product-can-support-respiration-in-a-comparison-table',"在光合与呼吸对照表中追踪共同的有机物"],
    '1.28':['biology.jishao-eight-upper-axis-respiration',"读植物呼吸强度图时核对纵轴和单位"],
    '1.29':['biology.jishao-eight-upper-trace-symbol',"按标记图例追踪光合作用中氧元素的去向"],
    '1.30':['biology.jishao-eight-upper-two-conversions',"分别说清光合作用中的物质变化和能量变化"],
    '5.0':['biology.harvest-organ-task',"从日常蔬果名称回到植物器官的任务"],
    '5.1':['biology.jishao-eight-upper-seed-coat',"辨别种子本身的种皮和额外包衣"],
    '5.2':['biology.classify-buds-by-observed-fate-separately-from-shoot-position',"按萌发后的器官区分叶芽、花芽和混合芽"],
    '5.3':['biology.count-cotyledons-in-the-embryo-without-counting-endosperm',"从胚中数子叶，区别子叶与胚乳"],
    '5.4':['biology.distinguish-one-grain-count-from-the-whole-fruit-and-seed-relationship',"根据果皮与种皮记录区分粮食颗粒的俗称和结构名称"],
    '5.5':['biology.identify-a-modified-leaf-from-its-continuous-attachment-in-two-views',"用连续连接确认形态特殊的结构仍属叶"],
    '5.6':['biology.match-a-local-leaf-cross-section-window-to-the-whole-leaf',"用叶片全图确定局部横切视野能说明什么"],
    '5.7':['biology.north-r358-cotyledons',"查子叶数时不把胚乳另算一片"],
    '5.8':['biology.north-r358-flower-bud',"从花芽、花蕾到开花读成熟阶段"],
    '5.9':['biology.north-r358-leaf-slice',"以叶片两侧的表皮定位叶肉"],
    '5.10':['biology.north-r358-life-sequence',"把开花植物的生活史事件排回时间线"],
    '5.11':['biology.north-r358-name-versus-embryo',"从“人工种子”读出名称与功能的联系"],
    '5.12':['biology.north-r358-reserve-groups',"按贮存成分和结构名称整理种子卡"],
    '5.13':['biology.north-r358-root-tip-map',"区分根尖这个区域和它内部的分区"],
    '5.14':['biology.north-r358-seed-drawings',"用菜豆种子图的内外位置区分种皮与子叶"],
    '5.15':['biology.north-r358-six-organs',"按主要任务把六种开花植物器官分成两组"],
    '5.16':['biology.pep7u-cotyledon-shared-reserves',"区别菜豆种子中的保护与储藏结构"],
    '5.17':['biology.plant-opening-question-scale',"区分一株植物的生活史问题和自然界中的作用问题"],
    '5.18':['biology.plant-water-route-tracer-evidence',"用染料踪迹定位植物内的水运输路线"],
    '5.19':['biology.rice-stage-and-role',"从稻田图分开读生长阶段和生态作用"],
    '5.20':['biology.root-tip-cell-regions-and-growth',"结合根尖各区的结构解释根怎样加长"],
    '5.21':['biology.seed-model-and-natural',"比较人工种子示意与天然种子的对应部分"],
    '5.22':['biology.unusual-organ-label',"依据变形器官的图注辨认原来的器官类别"],
    '5.23':['biology.jishao-eight-upper-root-zones',"从根尖资料中分清分生区和伸长区的贡献"],
    '5.24':['biology.jishao-r357-nickname-and-leaf',"从落地生根的别称中分出想象和实物特征"],
    '6.8':['biology.separate-an-inventory-of-living-resources-from-the-reasons-to-conserve-them',"先分清本地有哪些生物，再说明保护它们需要什么证据"],
    '6.9':['biology.compare-shared-erosion-services-with-matched-evidence',"用同口径资料比较森林和草原的水土保持"],
    '6.18':['biology.pep8l-elephant-environment',"从亚洲象实例区分物种和栖息地两个层面"],
    '6.22':['biology.separate-a-dominant-desert-tree-description-from-the-reserve-community-list',"分开记录胡杨这一树种和保护地的生物清单"],
    '7.0':['biology.separate-a-plant-use-label-from-its-taxonomic-evidence',"分开裸子植物展签的用途、外形与类群标签"],
    '7.1':['biology.distinguish-fern-sorus-sporangium-and-spore-in-a-leaf-image',"区分蕨叶背的孢子囊群、孢子囊和孢子"],
    '7.2':['biology.read-leaf-venation-from-the-pattern-of-connected-veins',"从叶脉线条的走向和连接辨认网状脉与平行脉"],
    '7.3':['biology.angiosperm-gymnosperm-seed-cover',"以果实包被关系区分裸子植物和被子植物"],
    '7.4':['biology.check-shared-fern-structures-across-different-leaf-outlines',"叶形不同的资料先按共同结构归类"],
    '7.5':['biology.choose-comparable-reproductive-structures-for-flowering-plant-classification',"为被子植物分类选取可比较的花、果实和种子记录"],
    '7.6':['biology.classify-a-seed-from-the-fruit-boundary-before-opening-rather-than-its-later-exposure',"按果实打开前的包被关系判断种子是否裸露"],
    '7.7':['biology.compare-plant-classification-keys-by-the-traits-each-keeps-visible',"用同列特征比较四种植物类群"],
    '7.8':['biology.distinguish-a-seaweed-holdfast-from-a-root-using-the-illustrated-body-plan',"把固着器和叶状体同真正根叶区分"],
    '7.9':['biology.interpret-moss-air-quality-signs-without-estimating-pollutant-levels',"用苔藓状况提出空气质量线索，区分观察和测量"],
    '7.10':['biology.keep-a-cone-scale-and-the-seed-labels-on-different-drawing-levels',"读球果图时查清鳞片与种子标签对应哪一层"],
    '7.11':['biology.keep-pine-leaf-shape-water-loss-and-seed-identity-as-separate-evidence',"分别给针形叶与种子类群填写对应证据"],
    '7.12':['biology.keep-site-and-time-comparable-before-explaining-a-moss-habitat-difference',"先对齐林地记录的条件再解释苔藓差异"],
    '7.13':['biology.mark-a-hidden-fern-organ-as-unobserved-when-the-photo-omits-its-location',"区分蕨类器官没拍进照片与植株没有这个器官"],
    '7.14':['biology.moss-fern-vascular-and-spore-evidence',"比较苔藓与蕨类的结构分化和孢子繁殖"],
    '7.15':['biology.pep7u-seed-covered-evidence',"依据种子外是否有果皮判断植物类别"],
    '7.16':['biology.read-moss-capsule-and-rhizoid-by-location',"按着生位置辨认苔藓孢蒴和假根"],
    '7.17':['biology.seed-plant-reproduction-water-independence',"以花粉与种子的作用解释种子植物的陆地繁殖"],
    '7.18':['biology.separate-moss-occupied-plot-frequency-from-moss-surface-cover',"用苔藓记录分别比较出现的格数和覆盖面积"],
    '7.19':['biology.use-bark-attachment-records-without-inferring-that-moss-feeds-on-a-tree',"区分苔藓附着的位置与它从哪里取得资源"],
    '7.20':['biology.use-habitat-specific-records-to-explain-why-different-plant-life-strategies-can-coexist',"用分栖息地的现成记录解释种子植物与不结种子植物共存"],
    '14.0':['biology.north-r358-pollination-order',"在开花植物发育排序中确定传粉与种子形成的先后"],
    '14.1':['biology.pep8l-pear-swallow-stages',"说明开花植物结果与鸟类孵化所处的阶段"],
    '14.2':['biology.flower-sex-structure',"按雄蕊和雌蕊判断花的组成"],
    '14.3':['biology.flower-fruit-forecast',"从南瓜花的子房判断哪朵具有结果基础"],
    '14.4':['biology.flower-structure-reproduction-map',"在花的结构图中定位参与生殖的各部分"],
    '14.5':['biology.north-r358-flower-parts',"核对花的结构图中雄蕊与雌蕊各自的标注"],
    '14.6':['biology.north-r358-inside-flower',"在雌蕊内部图中区分外部标记与内部位置"],
    '14.7':['biology.north-r358-model-feedback',"用图示作品说明花与果实的发育关系"],
    '14.8':['biology.north-r358-pollen-arrival',"按花粉到达的位置读懂传粉记录"],
    '14.9':['biology.north-r358-rubric-check',"分清果实个数与结实率的证据"],
    '14.10':['biology.north-r358-seed-and-wall',"从子房壁和胚珠分别追踪果皮与种子的来源"],
    '14.11':['biology.ovary-ovule-embryo-fate',"用花与果实的连续图追踪子房、胚珠和受精卵"],
    '14.12':['biology.pollination-distinguished-from-fertilization',"区分花粉到达柱头与生殖细胞结合"],
    '14.13':['biology.read-part-of-and-developed-from-links-in-a-flower-map',"按连线含义区分花的组成和花果发育关系"],
    '14.14':['biology.use-labelled-flower-parts-when-colour-and-scent-are-unremarkable',"从水稻花的标注和外形辨认不显眼的花"],
    '14.15':['biology.flower-pointer-job',"分清花的部位名称和功能说明"],
    '14.16':['biology.separate-pollination-from-feeding-in-an-indirect-chain',"把传粉作用和摄食关系分开追踪"],
    '16.0':['biology.park-species-tally',"看清国家公园资料中种数与个体数的区别"],
    '16.1':['biology.species-richness-count-and-sampling-effort',"在可比调查范围内统计物种丰富度"],
    '16.2':['biology.count-new-species-names-only-once-when-class-lists-merge',"合并小组物种清单时只计入尚未登记的物种"],
    '16.3':['biology.distinguish-a-mapped-wildlife-range-from-the-number-of-individuals',"将野生动物分布范围图和个体数记录分别读出"],
    '16.6':['biology.north-r354-many-kinds-on-one-plate',"分清一版照片展示的不同类群与全部种类"],
    '16.10':['biology.separate-a-habitat-protection-record-from-evidence-of-population-change',"把栖息地图与物种数量变化记录分开审阅"],
    '16.14':['biology.jishao-r357-variation-description',"用一个观察标准整理同种个体间的差异"],
    '17.11':['biology.jishao-eight-upper-carbon-flow',"沿生物圈示意图辨认二氧化碳的来处和去处"],
    '18.0':['biology.sexual-asexual-offspring',"从生殖细胞参与判断繁殖方式"],
    '18.4':['biology.vegetative-origin-organs',"按幼株与原植株的连接部位区分来源"],
    '18.5':['biology.vegetative-vs-seed-evidence',"从枝段与幼苗的起始资料判断繁殖类型"],
    '18.7':['biology.asexual-offspring-similarity-limits',"用无性繁殖解释后代相似并保留环境差异"],
    '18.8':['biology.jishao-r357-new-individual',"从繁殖事例中找新个体出现的证据"],
    '18.9':['biology.jishao-r357-origin-of-shoot',"从天竺葵记录中找新株的起点"],
    '18.10':['biology.jishao-r357-self-review-proof',"为区分两种生殖方式的自评选择作品"],
    '18.11':['biology.jishao-r357-similar-not-identical',"给无性繁殖后代相似的概括保留限度"],
    '18.12':['biology.jishao-r357-tuber-and-seed',"把块茎和种子对应到不同的来源栏"],
    '18.13':['biology.suke-r356-gamete-fusion',"用有无生殖细胞结合区分繁殖方式"],
    '18.15':['biology.vegetative-origin-root-stem-leaf',"按新株发生部位判断营养繁殖的来源"],
    '21.0':['biology.germination-oxygen-water-temperature',"按对照证据判断种子萌发的环境条件"],
    '21.1':['biology.jishao-eight-upper-germination-share',"把种子统计中的已萌发粒数写成百分率"],
    '21.2':['biology.jishao-eight-upper-embryo-mapping',"把胚中的结构与幼苗中的对应部位连起来"],
    '21.3':['biology.compare-the-effect-of-light-on-germination-within-each-listed-species',"在各物种内部比较有光和无光的发芽率"],
    '21.4':['biology.dormancy-versus-death-evidence',"用恢复记录辨别休眠与失去活力"],
    '21.5':['biology.germination-embryo-sequence',"按连续观察追踪胚发育成幼苗"],
    '21.6':['biology.hypothesis-or-report',"从种子萌发材料分清问题、假设和已知事实"],
    '21.7':['biology.north-r358-panels-dated',"按日期核对四格萌发绘图的顺序"],
    '21.8':['biology.north-r358-seed-questions',"把种子自身的问题和环境问题分开"],
    '21.9':['biology.respiration-germinating-seeds-evidence',"用成组观测核验萌发种子的呼吸作用"],
    '21.10':['biology.seed-coat-embryo-stored-food',"从种子剖面追踪保护、幼体和营养储存"],
    '21.11':['biology.separate-late-germination-from-confirmed-seed-death-in-a-cohort',"读多年萌发记录时区分尚未萌发和已经死亡"],
    '26.0':['biology.transpiration-upward-flow-and-cooling',"用叶面数据解释蒸腾与水运输、降温的联系"],
    '26.1':['biology.north-r358-root-hair-zone',"从根尖图找根毛较多的区域"],
    '26.2':['biology.north-r358-root-to-leaf',"在根到叶的运输路线中补出茎"],
    '26.3':['biology.north-r358-vapor-source',"按水汽从哪里出来区分蒸腾和蒸发"],
    '26.4':['biology.north-r358-water-direction',"核对根毛细胞吸水示意中的比较方向"],
    '26.5':['biology.plant-english-index',"按英文全词和页码区分呼吸与蒸腾"],
    '26.6':['biology.root-external-solute-and-water-availability',"用水分进出证据说明过量溶质如何妨碍根吸水"],
    '26.7':['biology.root-hairs-exchange-surface',"根据根毛和接触面积解释吸收"],
    '26.8':['biology.trace-several-sources-of-water-vapor-in-a-diagram-without-inventing-shares',"沿水循环图找出多个水汽来源并辨认份额缺证"],
    '26.9':['biology.vascular-xylem-phloem',"比较导管和筛管运输任务"],
    '26.10':['biology.vegetation-water-cycle-runoff-evidence',"从雨后记录分析植被对径流和水循环的影响"],
    '33.0':['biology.pep7u-distribution-scope-phrasing',"从多地记录理解分布广泛的含义"],
    '33.1':['biology.distribution-vs-universal',"区别在多地有记录和任何地点都有相同记录"],
    '41.0':['biology.separate-small-mineral-requirement-from-absence-of-biological-effect',"用植物发育记录说明需要量少的无机盐也可能不可缺少"],
    '41.1':['biology.hydroponic-root-support-versus-nutrition',"区分无土栽培中根的支撑与营养来源"],
    '41.2':['biology.mineral-nutrient-growth-control',"用生长记录检验特定无机盐是否限制植株"],
    '41.3':['biology.mineral-symptom-scope',"把叶片外观线索与缺素判断分开"],
    '41.4':['biology.north-r358-dissolved-and-visible',"读懂无机盐溶在水中这一状态说明"],
    '41.5':['biology.north-r358-read-mineral-table',"把无机盐表中的作用与缺乏表现分栏"],
    '41.6':['biology.north-r358-water-and-minerals',"识别“需要水”和“只需要水”的差别"],
    '41.7':['biology.north-r358-without-soil',"从“无土”的含义辨别植物仍需的物质"],
    '44.0':['biology.separate-low-local-density-small-geographic-range-and-decline-when-reading-rarity',"把分布窄、单位范围内数量低和持续变化分开比较"],
    '44.4':['biology.conservation-priority-endemism-threat-distinction',"区分分布有限、当地稀少和受威胁指标"],
    '44.5':['biology.distinguish-one-elephant-groups-route-timeline-from-a-population-trend',"区分一次象群迁移的时间线和区域种群趋势"],
    '51.0':['biology.root-extent-vs-height',"比较根系分布与地上株高"],
    '51.1':['biology.horticulture-season-form',"比较园艺资料中花期和株形两类信息"],
    '51.2':['biology.north-r358-height-width',"从植物记录表中区分株高、叶宽和叶片数"],
    '51.3':['biology.north-r358-roots-in-profile',"从根系剖面分清向下深度和横向范围"],
    '51.4':['biology.north-r358-tomato-traits',"分别记录番茄的株高和果实特点"],
    '51.5':['biology.plant-unit-dimensions',"按测量对象分清叶长、叶面积和质量单位"],
    '51.6':['biology.jishao-r357-fruit-traits',"区分单株结果数和单果长度两种指标"],
    '61.0':['biology.leaf-bud-maps-to-shoot',"把叶芽内部结构与新枝的组成对应"],
    '61.1':['biology.jishao-eight-upper-bud-criteria',"让枝条上一枚芽同时拥有位置和发育两种标签"],
    '61.2':['biology.identify-terminal-and-lateral-buds-by-position-on-the-same-shoot',"按芽在同一枝条上的着生位置区分顶芽和侧芽"],
    '61.3':['biology.jishao-eight-upper-branch-record',"把树冠照片中的可见分枝和生长解释分开"],
    '61.4':['biology.jishao-eight-upper-bud-and-shoot',"沿着叶芽发育方向分清幼叶和芽轴的去向"],
    '61.5':['biology.jishao-eight-upper-mixed-bud',"根据同一枚芽后来的记录辨别混合芽"],
    '66.0':['biology.jishao-r354-line-graph-compare-same-hour',"在同一时刻比较两种植被地段的气温记录"],
    '66.1':['biology.north-r358-heat-record',"把每克水汽化的吸热量换成总量"],
    '66.2':['biology.jishao-eight-upper-greenhouse-data',"区分大棚内外温度记录与原因推断"],
    '66.3':['biology.jishao-r357-paired-temperature',"按相同时刻读取环境温度记录"],
    '66.4':['biology.microclimate-log',"设计可比较的植被与温湿度记录表"],
    '66.5':['biology.organisms-alter-microclimate-evidence',"用匹配地点比较植被改变局地温湿的作用"],
    '75.0':['biology.account-for-plant-water-input-output-and-change-in-stored-water',"把植物吸收的水分别计入外流和体内水量变化"],
    '75.1':['biology.compare-total-and-daily-crop-water-use-across-growth-stages',"按各发育期的天数比较作物日均需水量"],
    '75.2':['biology.north-r358-curve-loss',"由相同起点的质量曲线比较减少量"],
    '75.3':['biology.north-r358-water-time',"区分一株植物的日均需水量和一生总量"],
    '75.4':['biology.jishao-eight-upper-water-record',"根据前后质量读植物材料中水分的净变化"],
    '98.0':['biology.roots-leaves-support',"用根和叶的分工解释成语中的联系"],
    '98.1':['biology.north-r358-leaf-arrangement',"把叶片怎样排列和有什么意义分成两句"],
    '98.2':['biology.pep7u-leaf-spacing-inference',"分辨叶片排列的描述与意义解释"],
    '99.0':['biology.crop-density-total',"把单株产量和单位面积产量分开比较"],
    '99.1':['biology.strawberry-denominator',"分清结果株数与果实个数"],
    '99.2':['biology.suke-r354-two-photos-yield-limit',"区分作物照片显示的样子与成批产量"],
    '102.0':['biology.north-r358-forest-reservoir',"用森林蓄水作用解释“绿色水库”的比喻"],
    '102.1':['biology.slope-restoration',"用坡面照片和泥沙记录评价退耕还林还草"],
    '102.2':['biology.watershed-integrated-conservation-priorities',"用流域联系确定山地、田地和水域的保护重点"],
    '103.0':['biology.read-forest-coverage-by-survey-period-without-inventing-annual-trends',"按调查时段读取森林覆盖率变化"],
    '105.0':['biology.north-r358-willow-mass',"比较柳树增量和土壤减量能否相互抵消"],
    '105.1':['biology.north-r358-water-change',"从前后质量记录读出净变化"],
    '105.2':['biology.use-plant-and-soil-mass-records-to-limit-a-source-claim',"用植物和土壤的干质量记录限制增重来源判断"],
    '106.0':['biology.bnu-seven-lower-folio-38',"按血型图例划分互斥类别"],
    '114.0':['biology.north-r358-rings',"把完整年轮与同一轮内的深浅纹带分开计数"],
    '114.1':['biology.read-annual-wood-increments-as-stem-thickening',"从年轮和同高横断面读出木本茎的加粗"],
    '119.0':['biology.match-fruit-outlines-to-movement-labels-in-a-given-diagram',"把果实外形标记与给定图中移动途径配对"],
    '119.1':['biology.compare-fruit-dispersal-outlines-with-confirmed-movement-records',"分开记录果实外形线索与实际散布"],
    '120.0':['biology.north-r358-root-rate',"按相同时长比较根段伸长量"],
    '120.1':['biology.north-r358-root-length',"用两次根长记录解释增加量"],
    '125.0':['biology.habitat-fragmentation-corridor-outcomes',"按栖息地连接和迁移资料评价廊道"],
    '125.1':['biology.read-connection-symbols-and-later-sightings-as-two-types-of-corridor-evidence',"把图上的生境连线与后续动物出现的记录分别解读"],
    '126.0':['biology.seasonal-growth-cohort',"分开记录草地的季节变化和单株植物的经历"],
    '126.1':['biology.jishao-r354-vegetation-not-the-clock',"把山上的植被带顺序与同一地点的季节变化区分开"],
    '127.0':['biology.compare-campus-plant-canopy-and-season-data-with-a-labelled-site-plan',"用校园图和四季记录核对绿化方案的遮阴目标"],
    '127.1':['biology.compare-campus-vegetation-proposals-with-the-same-site-constraints',"用同一校园地点资料比较纸面绿化方案"],
    '135.0':['biology.normalize-sighting-records-by-observer-effort',"用相同观察努力解释动物目击数变化"],
    '139.0':['biology.plant-growth-direction',"从连续图辨认幼苗朝向的改变"],
    '155.0':['biology.carbon-impact-emissions-versus-sinks',"用同时间基准区分减排和增汇的作用"],
    '156.0':['biology.survey-comparable-campus-count',"设计可比较的校园生物观察范围"],
    '159.0':['biology.germination-vigor-sample-rate',"用同批随机样本估计种子发芽率"],
  };
  const red='#bb3c41',redbg='#ffe1d4',navy='#2d5684',aqua='#368eae',pale='#f5fbfa',brown='#954436',rose='#e8a096',violet='#654b85';
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e5f1ef')=>b(0,0,360,200,c,0);
  const ellipse=(x,y,rx,ry,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const mark=(x,y,w,s,on=false,c=gold)=>b(x-w/2,y-15,w,30,on?c:paper,7,on?ink:'#aacdc5')+fit(x,y+5,s,w-9,ink,14);
  const tabs=(i,n,a,y=177)=>a.map((s,j)=>tap(i,j,mark(10+(j+.5)*340/a.length,y,340/a.length-5,s,j===n))).join('');
  const rail=(n,i,lo,hi,y=176,x=37,w=286)=>{
    if(hi>999&&x<55){x=55;w=250;}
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
    lab(id,title,'flora862-'+key.replace('.','-'),prompt,controls,'查看依据',(v,show)=>view(...v,show));
  };
  const leaf=(x,y,s=1,a=0,c=teal)=>at(x,y,p('M0 0Q3-35 63-29Q56 11 0 0Z',c,jade,1.2)+l(-6,3,58,-27,ivory,1.4)+r(4,j=>p('M'+(7+11*j)+' '+(-3-5*j)+'l2-'+(10-j*1.4)+'m-2 '+(10-j*1.4)+'l12 3','none',mint,1.3)),s,a);
  const bloom=(x,y,s=1,c=rose)=>at(x,y,r(5,j=>at(0,0,ellipse(0,-17,13,18,c,brown),1,j*72))+d(0,0,11,gold,ochre)+r(7,j=>at(0,0,d(0,7,1.6,ochre),1,j*360/7)),s);
  const fruit=(x,y,s=1,seeds=3,open=true)=>at(x,y,p('M0-27L4-42','none',jade,4)+leaf(3,-35,.37)+ellipse(0,0,29,32,orange,red,2)+
    (open?ellipse(0,0,21,24,ivory,red)+r(seeds,j=>at(0,0,ellipse(0,-12,4,7,brown,ochre),1,j*360/seeds)):ellipse(-12,-12,5,8,rose)),s);
  const sprout=(x,y,h=60,s=1)=>at(x,y,p('M0 0Q-6-22 0-'+h,'none',jade,4)+leaf(0,-h,.57,4)+leaf(-3,-h+10,.53,211)+p('M0 0L4 30M1 14L-15 26M3 19L16 27','none',brown,2),s);
  const pin=(x,y,i,n,u=0,w=14)=>tap(u,i,d(x,y,w,'transparent',i===n?navy:'none',3)+d(x,y,19,'transparent'));
  const sideBox=(head,sub,info,colour=jade)=>card(210,11,139,133)+fit(279,43,head,122,colour,19)+l(228,57,332,57,mint)+fit(279,83,sub,125,ink,16)+fit(279,118,info,125,navy,15);
  const petals=()=>at(110,134,r(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+p('M0 0Q-56 8-90-86Q-93-114-63-102Q-12-76 0 0Z','#ffe0d5',brown,1.6)+'</g>'));
  const flowerPart=['花药','花丝','柱头','花柱','子房','胚珠','花瓣'];
  const flowerJob=['产生花粉','支持花药','承接花粉','连接柱头和子房','含胚珠','子房内部','可吸引访花者'];
  const flowerXY=[[57,58],[65,92],[110,32],[110,63],[79,123],[113,121],[177,85]];
  const section=(i,open=true,mode=0,grain=-1)=>{
    const org=mode!==1,stam=mode!==2;
    return flow('M110 136V152',jade,7)+petals()+
      (stam?r(2,j=>{
        const x=j?163:57;
        return p('M'+x+' 60Q'+x+' 94 99 133','none',ochre,4)+ellipse(x,57,12,18,gold,ochre,2)+l(x,44,x,70,ochre)+
          r(5,k=>d(x+(k%2?5:-5),44+k*5,2,orange));
      }):'')+
      (org?flow('M110 37V104',teal,12)+ellipse(110,31,21,8,'#a9cf65',jade,2)+ellipse(110,119,35,26,teal,jade,2)+
        (open?ellipse(110,119,27,20,ivory,jade,2)+r(3,j=>ellipse(94+16*j,118+5*(j%2),6,9,gold,ochre,1.6)):''):'')+
      (grain>=0?d([57,83,110,110,110][grain],[34,13,20,67,121][grain],5,gold,ochre,2):'')+
      (i<0?'':flowerXY.map(([x,y],j)=>j===5&&!open?'':pin(x,y,j,i,0,j===5?12:14)).join(''));
  };
  for(const [key,n,prompt,answer] of [
    ['14.4',0,'点花药再点柱头。哪边产生花粉，哪边接受花粉？','花粉由花药产生，传到柱头才算传粉。'],
    ['14.5',1,'轮流点花丝和花药，在右侧核对共同的上级名称。','花药和花丝组成雄蕊。柱头、花柱和子房组成雌蕊。'],
    ['14.6',5,'合上剖面，观察胚珠还能看见吗？再次打开并定位它。','柱头在顶端，胚珠位于子房内，外表看不见内部不表示缺少它。'],
    ['14.15',6,'先找出能吸引访花者的花瓣，再寻找花粉的来源。','名称描述部位，功能描述它在开花植物中的作用。花瓣与花药承担不同任务。']
  ])add(key,prompt,[C('部位',flowerPart,n),C('子房',['外观','打开剖面'],1)],(i,k)=>{
    const hidden=!k&&i===5;
    return [bg()+section(i,k)+sideBox(flowerPart[i],i<2?'雄蕊':i===6?'花冠':'雌蕊',hidden?'打开剖面定位':flowerJob[i])+
      (hidden?ellipse(110,119,36,28,'none',navy,2):'')+tabs(1,k,['外观','打开剖面']),
      flowerPart[i]+' · '+(hidden?'位于子房内部。':flowerJob[i]+'。'),answer];
  });
  for(const [key,n,prompt] of [['14.2',0,'隐藏一组花蕊。对照有无花药、柱头和子房，辨认单性花与两性花。'],['14.3',1,'按南瓜的两种单性花示意，找出具有子房的一种。'],['14.14',2,'把醒目的花瓣隐去。判断是否开花还可以依据哪些结构？']]){
    const rice=key==='14.14',a=rice?['显眼花瓣','隐藏花瓣']:key==='14.3'?['雌花','雄花']:['两性花','雄花','雌花'];
    add(key,prompt,[C('示意',a,rice?1:n),C('检查',['雄蕊','雌蕊'])],(j,i)=>{
      const mode=rice?0:key==='14.3'?(j?1:2):j,found=mode!==(i?1:2);
      let art=section(-1,true,mode);
      if(rice&&j)art=art.replace(petals(),p('M87 139Q15 90 26 16Q51 132 89 135M132 139Q210 90 197 16Q170 132 132 135',mint,jade,2));
      const label=i?'雌蕊':'雄蕊';
      return [bg()+art+(found?ellipse(i?110:56,i?117:57,i?37:17,i?29:23,'none',navy,3):'')+sideBox(a[j],label+(found?'可见':'未画出'),mode===1?'无子房':'有子房')+tabs(0,j,a),
        '蓝圈检查'+(i?'子房':'花药')+'。'+(found?'示意图中可见。':'本图未画出该结构。'),rice?'这是删去显眼花瓣的简图。水稻花外形不显眼，辨认时可看花蕊等结构。':'雌蕊的子房是形成果实的基础。两性花有雄蕊和雌蕊。'];
    });
  }
  for(const [key,n,prompt] of [
    ['14.0',2,'沿时间线把花粉移到柱头，观察这一刻离种子形成还差哪些阶段。'],
    ['14.8',1,'花粉已经离开花药就算完成传粉吗？停在它到达柱头的时刻。'],
    ['14.12',3,'往返移动两个阶段，区分花粉到达和生殖细胞结合。'],
    ['14.16',0,'访花昆虫取得了花蜜。再沿花粉路径走，何时才有传粉证据？']
  ])add(key,prompt,[R('阶段',0,5,n,'步')],u=>{
    const stage=['花药上','转移途中','柱头上','花粉管生长','受精','种子形成'][u];
    return [bg()+(u===5?fruit(108,85,1.75):section(-1,true,0,Math.min(u,2)))+
      (u===3||u===4?flow(u===3?'M110 29V77':'M110 29V90Q110 108 111 118',navy,4)+d(110,u===3?77:118,4,navy):'')+
      (u<2&&key==='14.16'?at(52+u*31,22,ellipse(-7,-5,8,6,sky,navy)+ellipse(5,-6,7,6,sky,navy)+ellipse(0,2,14,7,gold,ink)+l(-2,-4,-2,7,ink,4)): '')+
      sideBox(stage,u<2?'传粉未完成':'已完成传粉',u<4?'受精前':u===4?'生殖细胞结合':'胚珠发育成种子')+rail(u,0,0,5),
      '第 '+u+' 步 · '+stage+'。'+(u===3?'花粉粒留在柱头。':''),
      '典型有性生殖过程中，花粉到达柱头完成传粉。生殖细胞的结合发生得更晚。昆虫取得花蜜并不能单独证明传粉。'];
  });
  const beforeFruit=['子房','子房壁','胚珠','受精卵'],afterFruit=['果实','果皮','种子','胚'];
  for(const [key,n,prompt] of [
    ['14.7',0,'同时观察花后和果实剖面，点不同层，比较整体与内部的去向。'],
    ['14.10',1,'从果皮向前追踪，再点种子，找到各自的来源。'],
    ['14.11',3,'在种子内部找胚，再反向追踪到受精后的起点。'],
    ['14.13',2,'把箭头从发育切换到组成。为什么同一对名称不能随意换连线？']
  ])add(key,prompt,[C('追踪',beforeFruit,n),C('连线',['发育','组成'])],(i,k)=>{
    const start=beforeFruit[i],end=k?['雌蕊','子房','子房','胚珠内部'][i]:afterFruit[i];
    const ovary=(x,y,s,c)=>at(x,y,ellipse(0,0,38,42,c,jade,2)+ellipse(0,0,28,31,ivory)+ellipse(0,0,16,22,gold,ochre,2)+
      ellipse(3,-1,6,10,brown)+ellipse([0,0,0,3][i],0,[43,33,19,8][i],[47,36,24,13][i],'none',navy,3),s);
    return [bg()+ovary(77,67,.92,teal)+arrow(133,67,216,67)+fit(173,53,k?i===3?'位于':'属于':'发育为',78,navy,14)+
      (k?b(217,21,132,91,paper)+fit(283,76,end,119,ink,18):ovary(278,67,1.19,orange))+
      fit(77,144,start,126,jade)+fit(278,144,k?'结构层级':end,132,navy)+tabs(0,i,beforeFruit),
      start+(k?i===3?'位于':'是':'发育成')+end+(k&&i!==3?'的一部分':'')+'。','子房发育成果实，子房壁发育成果皮，胚珠发育成种子，受精卵发育成胚。只画一个胚珠，颜色帮助对照。'];
  });
  add('14.1','推进两条平行时间线。把开花植物结果与鸟从卵中出壳分别定位。',[C('观察',['早期','发育','后期'])],i=>{
    const items=['开花','花后发育','果实成熟'],bird=['鸟卵','胚胎发育','雏鸟出壳'];
    return [bg()+r(3,j=>tap(0,j,b(12+115*j,9,105,143,i===j?gold:paper,12)+[bloom(64,39,.68),fruit(179,44,.53,2,false),fruit(294,43,.7)][j]+
      (j<2?ellipse(64+115*j,108,18,24,ivory,brown,2)+(j?ellipse(185,106,9,14,rose):''):
        d(292,100,17,orange)+d(296,95,2,ink)+p('M307 94L317 100L305 103Z',ochre)+p('M268 112L282 118L295 110L314 115Q291 157 268 112',ivory,brown))+
      fit(64+115*j,78,items[j],95,jade,13)+fit(64+115*j,145,bird[j],95,navy,13)))+tabs(0,i,['早期','发育','后期']),
      items[i]+'与'+bird[i]+'。','同列用于比较先后位置。两行的过程和所需时间不同，鸟卵到雏鸟出壳称为孵化。'];
  });
  const pct=(a,n)=>n?fmt(100*a/n)+'%':'无分母';
  const ratioRow=(title,x,y,a,n,c)=>fit(x+41,y+4,title,80,ink,13)+b(x+86,y-9,143,19,paper)+b(x+86,y-9,n?143*a/n:0,19,c)+fit(x+277,y+5,pct(a,n),85,c);
  for(const [key,text,noun,start] of [
    ['14.9','两组结果数量相同，开花总数改变后，结果比例还相同吗？','结果',10],
    ['21.1','保留 8 粒已萌发的记录，改变总粒数，读出百分率。','萌发',12],
    ['159.0','比较同一批种子的两组随机样本，样本的大小和比例如何变化？','萌发',16]
  ])add(key,text,[R('乙组总数',8,24,start,'个'),R('乙组'+noun+'数',0,8,8,'个')],(n,x)=>[
    bg()+fit(180,26,noun+'数 ÷ '+(noun==='结果'?'开花总数':'总粒数')+' × 100%',309,navy)+
    ratioRow('甲 8/10',14,56,8,10,jade)+ratioRow('乙 '+x+'/'+n,14,95,x,n,blue)+
    r(n,j=>d(180+(j-(n-1)/2)*13,135,5,j<x?teal:paper,jade))+rail(n,0,8,24),
    '乙为 '+x+' ÷ '+n+'，'+noun+'率为 '+pct(x,n)+'。',key==='159.0'?'样本比例是估计值，需有代表性的随机样本、相同观察期限和统一的计数标准。':'计数相同也要核对总数。比较比例时，两组分子和分母都要采用一致的定义。']);
  const seedArt=(maize,sel,closed=false,coat=false)=>{
    const shell=maize?'M36 35Q64 11 137 25Q185 36 175 66L139 135Q124 152 81 143L35 71Q21 52 36 35Z':'M52 30Q105 4 145 29Q204 86 145 133Q85 163 40 119Q5 75 52 30Z';
    return bg()+p(shell,closed?brown:ivory,coat?blue:maize?orange:brown,coat?17:maize?12:8)+
      (coat||maize?p(shell,closed?brown:ivory,brown,6):'')+
      (closed?ellipse(42,82,5,13,ivory):
        maize?p('M43 44Q92 18 160 44Q179 60 130 122L96 122L80 85L46 62Z',sel===2?gold:'#efe2a3',ochre,2)+
          p('M59 63Q103 72 102 132Q70 108 59 63Z',sel===1?teal:mint,jade,2):
        r(2,i=>ellipse(75+59*i,81,30,50,sel===1?gold:'#eddca1',ochre,1.4)))+
      (closed?'':at(maize?61:105,maize?87:75,
        p('M0 33Q-7 9 2-12','none',jade,6)+ellipse(-6,-12,6,10,teal,jade)+ellipse(7,-13,6,10,mint,jade),.86))+
      (sel===0?p(shell,'none',navy,3):'')+(sel===3&&!closed?ellipse(maize?61:105,maize?89:80,16,28,'none',blue,3):'');
  };
  for(const [key,n,m,ask,why] of [
    ['5.3',1,0,'打开两种籽粒的剖面，比较胚中子叶的数目。','菜豆的胚有两片子叶，玉米的胚只有一片。'],
    ['5.4',0,1,'从外向里读玉米粒。若标签包括果皮，应该叫种子还是果实？','玉米籽粒的果皮与种皮紧贴，完整籽粒属于果实。'],
    ['5.7',2,1,'先点玉米粒的胚乳，再换成子叶。可以把两者合计成两片吗？','子叶是胚的一部分，胚乳不属于胚，不能作为子叶计数。'],
    ['5.12',2,0,'切换两种籽粒，找出主要储藏营养的结构。','淀粉等是储藏成分，子叶和胚乳是结构。'],
    ['5.14',0,0,'从菜豆外层进入子叶，观察保护结构相对于子叶的位置。','种皮包在外侧，胚的两片子叶位于种皮以内。'],
    ['5.16',1,0,'对照种皮和子叶的位置。哪一层包裹其他部分，哪一层较肥厚？','菜豆的种皮保护内部，肥厚子叶中储有营养。'],
    ['21.10',3,0,'在两种剖面分别找保护结构、幼体及其主要储藏部位。','种皮起保护作用，胚是新植株的幼体。主要储藏部位随例子而异。']
  ])add(key,ask,[C('籽粒',['菜豆','玉米'],m),C('定位',['外层','子叶','主要储藏','胚轴一带'],n)],(j,i)=>{
    const names=[j?'果皮和种皮':'种皮','子叶',j?'胚乳':'子叶','胚轴一带'],info=['外侧保护',j?'一片':'两片','储藏营养','连着胚芽和胚根'];
    return [seedArt(j,i===2&&!j?1:i)+sideBox(j?'玉米籽粒':'菜豆种子',names[i],info[i])+tabs(1,i,['外层','子叶','主要储藏','胚轴一带']),names[i]+' · '+info[i]+'。',why+' 图中把紧贴的结构分开表示。'];
  });
  for(const [key,n,ask,why] of [
    ['5.1',0,'移除外加的蓝色包衣，哪些部分仍属于原来的种子？','额外包衣和种子本身的种皮有不同来源。'],
    ['5.11',1,'把天然结构换成模拟结构，按保护和发育功能比较。','人工种子的名称来自部分功能相似，结构来源有别。'],
    ['5.21',2,'同时打开两个剖面，找出天然种皮在人工示意中的对应部分。','人工外层有类似保护作用，不能直接标成天然种皮。']
  ])add(key,ask,[C('剖面',['表面','打开','看外层'],n),C('比较对象',key==='5.1'?['包衣','去包衣']:['天然','人工'],key==='5.1'?0:1)],(i,j)=>{
    const natural=key==='5.1'||!j,coat=key==='5.1'&&!j;
    return [(natural?seedArt(false,i===2?0:-1,!i,coat):
      bg()+d(105,80,63,i?sky:aqua,navy,9)+(i?ellipse(105,80,36,22,mint,jade,2)+ellipse(113,76,10,9,jade):''))+
      sideBox(coat?'包衣种子':natural?'天然种子':'模拟结构',coat?'外加包衣':natural?'种皮':'人工外层',natural?'内部有胚':'功能对照')+tabs(0,i,['表面','打开','看外层']),
      coat?'蓝色为外加包衣。':natural?'棕色外层为原有种皮。':'蓝色外层起保护作用。',why];
  });
  function growing(u,k){
    const y=[92,92,88,65,54][u],len=[0,12,31,67,95][u];
    return bg()+b(0,98,195,102,'#e7c698',0)+l(9,98,184,98,ochre)+
      (u?flow('M98 '+y+'q-7 19 0 '+len,k===0?blue:brown,5)+r(Math.max(0,u-1),j=>p('M98 '+(y+len-12-j*10)+'l-14 10m14-10l12 11','none',brown,2)): '')+
      (u>1?p('M98 '+y+'Q106 '+(y-10)+' 100 '+(y-12*(u-1)),'none',teal,5):'')+
      (u>2?leaf(99,y-12*(u-1),.46+.12*(u-3),10,k===1?jade:teal)+leaf(98,y-10*(u-1),.41+.14*(u-3),205,k===1?jade:teal):'')+
      r(2,j=>ellipse(98+(j?1:-1)*(11+u*1.45),y,12,15,k===2?orange:gold,ochre,1.8))+
      (u===0?ellipse(98,y,27,21,'none',brown,5):'')+sideBox(['种子','胚根伸出','幼根延长','幼叶展开','幼苗'][u],['胚根 → 根','胚芽 → 茎和叶','子叶'][k],['向下伸长','幼叶展开','早期供养'][k])+rail(u,0,0,4);
  }
  for(const [key,n,k,ask,note] of [
    ['21.2',2,0,'拖动时间并切换追踪结构，找到幼根的起点。','胚根发育成根，胚芽发育成茎和叶。'],
    ['21.5',3,1,'从幼苗往回拨，哪一部分最早突破种皮？','本例先见胚根伸出，幼叶随后展开。'],
    ['21.7',1,2,'从种皮完整到幼叶可见，把四个连续画面排好顺序。','相邻画面以阶段排列，间隔不代表相同天数。'],
    ['5.10',4,1,'从幼苗倒推到起始的种子，试说出接下来的开花、结果阶段。','开花植物通常经历萌发、生长、开花和结果等阶段。']
  ])add(key,ask,[R('阶段',0,4,n,'步'),C('追踪',['胚根','胚芽','子叶'],k)],(u,j)=>[growing(u,j),'第 '+u+' 步，'+['看蓝色标出的根部。','关注胚芽一侧。','看两片子叶的位置。'][j],note]);
  const plantRecord=(key,prompt,subjects,cols,vals,notes,u,v)=>add(key,prompt,[C('记录',subjects,u),C('栏目',cols,v)],(i,j)=>{
    const w=242/cols.length,h=117/subjects.length;
    return [bg()+r(cols.length,c=>tap(1,c,mark(109+w*(c+.5),21,w-3,cols[c],c===j)))+
      subjects.map((a,r)=>tap(0,r,mark(56,40+h*(r+.5),99,a,i===r))+
        vals[r].map((q,c)=>tap(1,c,b(110+c*w,41+r*h,w-4,h-4,c===j&&r===i?gold:c===j||r===i?mint:paper)+fit(109+(c+.5)*w,44+(r+.5)*h,q,w-9,ink,14))).join('')).join('')+
      fit(180,182,subjects[i]+' · '+cols[j]+' · '+vals[i][j],326,jade,16),subjects[i]+'的'+cols[j]+'为'+vals[i][j]+'。',notes[j]];
  });
  for(const [key,n,ask] of [
    ['21.0',0,'比较甲和乙，核对两行有哪些条件相同，哪一项不同。'],
    ['21.3',1,'先按物种分组，再核对明暗两列。两个物种的变化方向一致吗？'],
    ['21.4',2,'读到初次未萌发就能判断失去活力吗？展开后续记录。'],
    ['21.6',3,'切换提出的问题、事前推测和已有记录，哪项是观察到的？'],
    ['21.8',4,'把种子本身的状态和周围环境的资料分开看。'],
    ['21.9',5,'比较起止读数与参照，怎样判断氧气减少的幅度？'],
    ['21.11',6,'比较三期档案。哪一行能反驳“当时没萌发，以后也不会”？']
  ]){
    const sets=[
      [['批次','水分记录','萌发数'],[['同批','充足','17 / 20'],['同批','不足','2 / 20']],['核对种子来源。','示例仅此项不同。','差异支持水分条件会影响萌发。']],
      [['明处','暗处','总粒数'],[['70%','25%','20'],['30%','60%','20']],['物种间不可直接合并。','明暗差异方向相反。','比较比例时确认分母。']],
      [['初次','后续','判断'],[['未萌发','萌发','仍有活力'],['未萌发','无记录','待定']],['最初现象相同。','后续活动提供新证据。','仅凭未萌发不能断定已失去活力。']],
      [['问题','假设','观察'],[['光有影响吗','明处较多','明处 14 粒'],['水有影响吗','缺水较少','缺水 2 粒']],['问题有待检验。','假设是暂定的回答。','观察只记录已经出现的现象。']],
      [['种子','环境','类别'],[['胚受损','相同','自身'],['同批完好','水分不同','外界']],['胚的状况属于自身条件。','水分属于外界条件。','需要分别核对两类条件。']],
      [['期初氧读数','期末氧读数','减少量'],[['21','17','4'],['21','20','1']],['两组起点一致。','数值为课堂模拟相对读数。','萌发组减少量较多，读数与呼吸消耗氧的解释相符。']],
      [['早期','中期','后期'],[['未萌发','未萌发','萌发'],['未萌发','未记录','未记录']],['早期不能代替全部时段。','未记录不代表零。','一次观察只能描述当时状态。']]
    ];
    const [cols,vals,notes]=sets[n];
    plantRecord(key,ask,n===5?['萌发组','参照组']:n===1?['甲种','乙种']:['记录甲','记录乙'],cols,vals,notes,0,1);
  }
  const rootZone=['根冠','分生区','伸长区','成熟区'],zoneJobs=['保护幼嫩组织','细胞分裂','细胞伸长','根毛吸收水分'];
  for(const [key,n,ask,note] of [
    ['5.13',1,'沿整段根尖由下向上移动观察窗，根尖和分生区范围相同吗？','根尖包括从尖端到生有根毛的一段，内含多个区域。'],
    ['5.20',2,'比较细胞数量增加和细胞变长两处。它们怎样一起让根加长？','分生区产生新细胞，伸长区细胞明显变长。'],
    ['5.23',1,'交替点选排列紧密的小细胞和较长的细胞，比较作用。','分生区以分裂为主，伸长区以伸长为主。'],
    ['26.1',3,'定位根毛密集处，再向下移动，哪一区最接近尖端？','根毛密集在成熟区，根冠位于尖端。'],
    ['26.7',3,'改变根毛图层，根毛给根与土壤的接触带来什么变化？','根毛是部分表皮细胞向外的突起，可扩大吸收面积。']
  ])add(key,ask,[C('区域',rootZone,n),C('放大图',['带根毛','隐藏根毛'])],(i,k)=>{
    const y=[133,100,65,23],h=[28,32,38,45];
    return [bg()+b(54,0,72,120,ivory)+p('M54 116Q90 175 126 116Z',gold,ochre)+
      r(3,q=>{
        const j=q+1,ny=[0,4,2,3][j];
        return r(6,col=>r(ny,row=>b(54+12*col,y[j]-h[j]/2+row*h[j]/ny,12,h[j]/ny,i===j?gold:mint,2,jade,.75)));
      })+(!k?r(10,j=>p('M54 '+(5+4*j)+'q-16 3-31 0M126 '+(5+4*j)+'q19-4 30 0','none',teal,1.7)):'')+
      r(4,j=>tap(0,j,b(47,y[j]-h[j]/2,86,h[j],'transparent',5,j===i?navy:'none',3)))+
      arrow(139,y[i],192,y[i],navy)+card(197,6,154,141)+fit(273,29,rootZone[i],130,navy,17)+
      (i===3?b(220,49,52,42,mint,8,jade,2)+(k?'':p('M270 57Q318 65 332 56L332 68Q299 77 270 70',mint,jade,2))+d(236,72,8,teal):
        r(i===1?5:3,j=>r(i===2?1:3,u=>b(217+j*(i===1?22:36),44+u*20,i===1?21:35,i===2?60:19,i?mint:gold,4,teal))))+
      fit(273,131,zoneJobs[i],137,jade,15)+tabs(0,i,rootZone),rootZone[i]+' · '+zoneJobs[i]+'。',note];
  });
  for(const [key,n,ask] of [
    ['5.2',2,'依次展开三种芽，观察最终出现的是枝叶、花还是两者。'],
    ['5.8',1,'由花芽向后拖动，在花蕾和花瓣展开时分别停下。'],
    ['61.0',0,'打开叶芽，跟随绿色部分与芽轴分别看枝条和叶的形成。'],
    ['61.1',2,'轮流改变着生位置和发育结果。两个标签能同时成立吗？'],
    ['61.2',0,'切换顶端与叶腋的位置，位置改变会直接决定将来长出什么吗？'],
    ['61.3',0,'观察可见枝条，再回到芽期。单张树冠图能说明全部过程吗？'],
    ['61.4',0,'把枝顶的芽展开。幼叶与芽轴各对应什么结构？'],
    ['61.5',2,'先看未展开的芽，再推进。哪一种结果支持它是混合芽？']
  ])add(key,ask,[C('发育结果',['叶芽','花芽','混合芽'],n),C('着生处',['顶端','侧面']),R('阶段',0,2,1,'步')],(i,j,k)=>{
    const x=j?135:83,y=j?93:84,s=.38+.3*k;
    return [bg()+flow('M83 156V'+(j?28:84)+'M83 119L135 93',jade,7)+leaf(84,121,.6,205)+leaf(135,93,.58,28)+
      (j?leaf(83,37,.46):'')+d(x,y,6,gold,ochre)+flow('M'+x+' '+y+'v-'+(8+k*19),teal,5)+
      (!k?ellipse(x,y-14,13,18,mint,jade,2):
        (i!==1?leaf(x,y-k*17,s,17)+leaf(x,y-k*17,s*.88,205):'')+(i===0?'':k===2?bloom(x,y-55,.73):ellipse(x,y-37,14,18,rose,brown,2)))+
      sideBox(j?'侧芽':'顶芽',['叶芽','花芽','混合芽'][i],k?i===0?'枝叶':i===1?k===1?'花蕾':'花':'枝叶和花':'尚未展开')+rail(k,2,0,2),
      (j?'侧面':'顶端')+' · '+['叶芽','花芽','混合芽'][i]+'。'+(k===0?'分类依据来自后续观察。':'查看发育结果。'),
      '位置与发育类型描述不同方面。叶芽的幼叶发育成叶，芽轴发育成茎。判断混合芽需要同时出现枝叶和花的证据。'];
  });
  const sun=(x,y,s=1)=>at(x,y,d(0,0,13,gold,ochre)+r(10,j=>at(0,0,l(0,-18,0,-23,ochre,2.5),1,j*36)),s);
  const waterRows=['根毛','茎内导管','叶脉','叶肉','气孔'];
  function pipeline(n,z){
    const pts=[[49,138],[105,98],[146,59],[164,51],[169,25]];
    const water=flow('M48 138Q103 132 105 98V73L147 59L164 51',blue,5,z===0)+chevron(105,86,-90,paper)+chevron(129,65,-23,paper)+
      flow('M164 48Q143 43 169 25',aqua,4,n===4)+chevron(167,26,-62,aqua);
    return bg(sky)+b(0,116,202,84,'#d6aa75',0)+r(9,j=>d(13+j*22,131+(j%2)*15,5,blue))+sun(36,35,.96)+
      flow('M106 121V35',jade,13)+leaf(106,78,1.37)+leaf(106,84,1.15,208)+leaf(105,36,.69,7)+
      p('M105 116Q75 139 24 140M105 116L105 158M105 116L154 147M89 125L79 151','none',brown,5)+
      (z===2?flow('M161 51L111 77V120L148 143',ochre,5,true)+chevron(111,103,90,ivory):water)+
      (z===1?flow('M192 128V53',aqua,4,true)+chevron(192,55,-90,navy):'')+
      (z===2?'':r(5,j=>pin(...pts[j],j,n,0,10)))+
      sideBox(z===2?'筛管':z===1?'水面蒸发':waterRows[n],z===2?'有机物':z===1?'水汽来自水面':['吸收水分','向上输水','分配水分','水分汽化','水汽逸出'][n],
        z===2?'叶到需用部位':z===1?'另看植株蒸腾':n<3?'液态水':'水汽')+
      b(0,160,360,40,pale,0)+(z===2?fit(180,185,'示例路线 · 从叶到根',326,ochre):rail(n,0,0,4,179));
  }
  for(const [key,n,k,prompt,note] of [
    ['26.0',4,0,'沿蓝线倒推气孔中水汽的来源。水分汽化时还会带走什么？','蒸腾有助于导管内的水向上运输，汽化带走热量。'],
    ['26.2',1,0,'从根毛拖到叶脉，哪段通路穿过茎？','根吸收的水和无机盐经茎内导管运往叶等器官。'],
    ['26.3',4,1,'切换到水面箭头，再回看叶片。两路水汽起点有何不同？','直接来自水面的过程是蒸发，来自植物体内的水汽散失是蒸腾。'],
    ['26.8',3,1,'打开两种水汽来源，图中箭头能量出各自占比吗？','水面蒸发和植物蒸腾都能提供水汽，定量比较需要测量数据。'],
    ['26.9',1,2,'切换两条运输线，判断哪一种可把叶中制造的有机物运往根。','导管运水和无机盐，筛管运有机物。图中仅示范一种运输方向。'],
    ['5.18',2,0,'沿蓝色标记从根移到叶，茎中哪条连续路径出现标记？','蓝线模拟有色水留下的踪迹，对应导管运输路线。'],
    ['98.0',0,0,'把“根深叶茂”拆成水的吸收、输送与使用三个环节。','根吸收水和无机盐，茎运输，叶利用水参与光合作用。']
  ])add(key,prompt,[R('追踪',0,4,n,'站'),C('路线',['水分','增加水面','有机物'],k)],(i,j)=>[
    pipeline(i,j),j===2?'褐线展示从叶向根运输有机物。':'第 '+(i+1)+' 站 · '+waterRows[i]+'。'+(j===1?'右侧另画水面蒸发。':''),note]);
  for(const [key,n,prompt] of [['26.4',2,'拖动外侧的溶质数，与根毛细胞液相同的时候还有净流动吗？'],['26.6',7,'从外侧较稀调到较浓，观察蓝色净流动箭头何时改向。']])
    add(key,prompt,[R('外侧相对浓度',1,9,n,'格'),R('细胞液相对浓度',1,9,5,'格')],(a,c)=>{
      const dir=a===c?'进出平衡':a<c?'净流入':'净流出';
      return [bg()+b(13,10,155,112,sky,8)+b(192,10,155,112,mint,8,jade,2)+
        fit(90,35,'土壤溶液 '+a,141,navy)+fit(269,35,'细胞液 '+c,141,jade)+
        [a,c].map((v,u)=>r(v,j=>d(41+u*201+j%5*19,j<5?57:101,5,ochre))).join('')+
        arrow(137,74,221,74,blue,a<c?6:2)+arrow(221,86,137,86,blue,a>c?6:2)+fit(180,147,'水 · '+dir,261,navy,18)+rail(a,0,1,9),
        '外侧 '+a+'，内侧 '+c+'，水'+dir+'。','模型假设两侧压强相近、溶质不透膜、溶质种类相同，点数按相同体积比较。水分子可以双向移动。'];
    });
  plantRecord('26.5','在模拟索引中，核对词首、全词和对应页码，再追踪水汽散失。',['词条甲','词条乙'],['英文','含义','例页'],[['respiration','呼吸作用','22'],['transpiration','蒸腾作用','37']],['两词尾部相似，起始字母不同。','蒸腾指水分以水汽形式散失。','页码属于模拟索引。'],1,0);
  const balance=(top,labels,values,unit,n,min,max)=>{
    const scale=Math.max(1,...values.map(Math.abs));
    return bg()+fit(180,21,top,335,navy,15)+r(3,j=>{
      const y=48+38*j,w=130*Math.abs(values[j])/scale;
      return fit(58,y+5,labels[j],106,ink,14)+b(119,y-11,130,22,paper)+b(119,y-11,w,22,[teal,orange,blue][j])+
        fit(301,y+6,fmt(values[j])+unit,95,ink,15);
    })+rail(n,0,min,max);
  };
  add('75.0','改变流出量，观察它超过吸收量时，植株内水量怎样变化。',[R('流出量',0,100,55,'克',5),R('吸收量',0,100,75,'克',5)],(a,c)=>[
    balance('模拟水量账 · 长度表示数量大小',['吸收','流出','体内净变化'],[c,a,c-a],' 克',a,0,100),
    c+' − '+a+' = '+(c-a)+' 克。','同一时段内，吸收减去流出等于体内净变化。负号表示体内水量减少。']);
  for(const [key,n,text] of [['75.1',8,'两段各需水 240 毫升。改变第二段的天数，再查看日均量。'],['75.3',12,'总量固定时，改变记录天数会怎样影响日均量？']])
    add(key,text,[R('乙段天数',3,20,n,'天'),C('比较',['总量','日均量'],1)],(u,j)=>{
      const a=j?24:240,c=j?240/u:240;
      return [balance('需水记录 · '+(j?'每天平均值':'全段合计'),['甲 10 天','乙 '+u+' 天','相差'],[a,c,Math.abs(c-a)],' 毫升',u,3,20),
        '乙段平均每天约 '+fmt(240/u)+' 毫升。','总量除以天数得到日均量，实际每天用量可以不同。'];
    });
  add('75.2','两条质量线从相同位置出发。移动竖线，在同一时刻比较减少量。',[R('时刻',0,8,5,'格')],n=>[
    bg()+l(27,20,27,149)+l(27,149,235,149)+l(28,25,228,81,jade,3)+l(28,25,228,129,orange,3)+
      l(28+25*n,16,28+25*n,149,navy,1.6,'4 4')+r(2,i=>d(28+n*25,25+n*(i?13:7),6,i?orange:jade,paper))+
      fit(291,30,'起点 80 克',108)+fit(291,73,'甲 '+(80-n)+' 克',102,jade)+fit(291,110,'乙 '+fmt(80-13*n/7)+' 克',110,ochre)+rail(n,0,0,8),
      '甲减少 '+n+' 克，乙减少约 '+fmt(13*n/7)+' 克。','相同起点、相同测量时刻，剩余质量越小，减少量越大。']);
  for(const [key,start,first,prompt] of [
    ['75.4',21,18,'把末值分别移到初值的两侧，核对净变化的符号。'],
    ['105.1',49,52,'模型只记录前后质量。能从净变化推回期间全部进入量吗？']
  ])add(key,prompt,[R('末值',first-6,first+6,start,'克')],v=>[
    balance('仅计水分变化 · 长度表示绝对值',['期初','期末','净变化'],[first,v,v-first],' 克',v,first-6,first+6),
    v+' − '+first+' = '+(v-first)+' 克。'+(v>first?'净增加。':v===first?'无净变化。':'净减少。'),'差量只说明净变化，期间可能既有进入又有流出。']);
  for(const [key,n,prompt] of [['105.0',200,'在模拟柳树记录中，比较树增加量与土壤减少量是否相抵。'],['105.2',800,'把树苗和土壤换到同一干质量口径，找出尚不能解释的差额。']])
    add(key,prompt,[R('植株增量',100,1000,n,'克',50),R('土壤减量',0,100,20,'克',5)],(x,y)=>[
      balance('课堂干质量记录',['植株增加','土壤减少','差额'],[x,y,x-y],' 克',x,100,1000),
      '差额 '+(x-y)+' 克。'+(x>y?'土壤减少量不足以解释全部增量。':'数值相等也不证明全部来源。'),
      '还要追踪水和空气中二氧化碳等物质的输入。差额只能检验一种解释能否成立。']);
  for(const [key,n,ask] of [
    ['120.0',8,'起点不同。调节记录时长，在相同时间内比较两段各伸长多少。'],
    ['120.1',4,'把时刻调回零，观察末值里哪一段是新增加的。']
  ])add(key,ask,[R('共同记录时长',0,10,n,'小时')],n=>{
    const val=[10+n,5+2*n];
    return [bg()+r(2,j=>{
      const x=82+185*j,y=35+(j?5:10)*4;
      return fit(x,22,j?'乙 · 起点 5 mm':'甲 · 起点 10 mm',154)+flow('M'+x+' 35V'+y,ochre,8)+
        (n?l(x,y,x,35+val[j]*4,teal,9):'')+fit(x+47,54,'+'+(j?2:1)*n,60,jade,17)+fit(x,154,val[j]+' mm',130,navy);
    })+rail(n,0,0,10),'绿色增量，甲 '+n+' 毫米，乙 '+2*n+' 毫米。','伸长量为末长减初长。比较时采用相同时间段。数值是等速示例。'];
  });
  for(const [key,n,text] of [['114.0',3,'拖动年数，沿半径计数。每增加一圈为什么出现两种色带？'],['114.1',5,'在同一高度比较木质部剖面。改变每轮宽度和年数，半径怎么变？']])
    add(key,text,[R('完整生长轮',1,6,n,'轮'),R('单轮宽度',6,11,9,'格')],(n,k)=>{
      return [bg()+d(102,80,n*k+9,brown)+r(n,j=>d(102,80,(n-j)*k+5,ochre)+d(102,80,(n-j)*k+5-k*.31,'#edc48a'))+
        d(102,80,5,brown)+l(102,80,102+n*k+5,80,brown)+r(n,j=>d(107+k*(j+1),80,3,sky,navy))+
        sideBox(n+' 个整轮',n*2+' 条深浅带','加粗 '+n*k+' 格')+rail(n,0,1,6),
        '从髓心向外数到 '+n+' 对深浅带。','图示环境下每年形成一个完整年轮。比较同一高度的木质部，深浅两部分合计一轮。'];
    });
  add('139.0','把光源从左侧换到右侧，再向前推进观察，比较茎尖朝向。',[R('观察阶段',0,4,3,'步'),C('单侧光',['左侧','右侧'])],(n,j)=>{
    const x=180+(j?1:-1)*n*18;
    return [bg(sky)+sun(j?310:50,40,1.3)+b(126,112,108,42,'#bb7254')+b(115,105,130,13,brown)+
      l(180,110,180,35,blue,1.5,'3 4')+p('M180 106Q180 69 '+x+' '+(39+n*3),'none',jade,6)+leaf(x,39+n*3,.61)+leaf(x,39+n*3,.54,208)+
      fit(46,124,'虚线',75,navy,14)+fit(46,143,'初始方向',86,navy,14)+rail(n,0,0,4),
      n?'本组示意茎尖逐渐向'+(j?'右':'左')+'弯曲。':'初始方向竖直。','连续记录显示向光弯曲。图形只表示方向变化，不能据此求出生长速率。'];
  });
  for(const [key,n,ask] of [
    ['5.6',0,'把观察窗口从叶缘移到主脉。一个窗口没拍到叶脉，能否推及整片叶？'],
    ['5.9',1,'在两层表皮之间定位叶肉，再沿切面找到叶脉。'],
    ['5.5',2,'查看叶片与囊状端部的连接，哪些连续部分仍属于同一片叶？'],
    ['7.2',3,'从叶柄方向追踪线路，比较交织成网和近似平行两种排列。'],
    ['98.1',4,'旋转上方叶片，比较从上向下看时叶片彼此遮挡的范围。'],
    ['98.2',4,'先记录叶片伸出方向，再打开解释，核对观察与推断。']
  ]){
    const shape=n>=2;
    add(key,ask,shape?[C('视图',n===4?['重叠','错开']:n===2?['叶片','看末端']:['网状脉','平行脉'])]:[C('观察处',['叶缘','主脉'],n),C('标记',['上表皮','叶肉','叶脉','下表皮'],1)],(i,j)=>{
      if(n===4)return [bg()+r(4,k=>leaf(175,80,.99,55+k*(i?90:16),[jade,teal,'#8cb970','#c6d66b'][k]))+d(175,80,6,ochre)+tabs(0,i,['重叠','错开']),
        i?'观察到叶片向多个方向伸出。':'叶片在俯视图中重合较多。','错开排列有利于减少相互遮挡。排列是观察结果，受光意义属于解释。'];
      if(n===3)return [bg()+ellipse(180,81,127,58,mint,jade,2)+l(39,81,306,81,jade,3)+r(3,k=>r(2,v=>{
        const x=101+56*k,s=v?1:-1;
        return i?p('M55 81Q180 '+(81+s*(27+k*24))+' 305 81','none',jade,1.8):
          p('M'+x+' 81l41 '+s*41+'m-14 '+(-s*14)+'l19 0m-35 '+(-s*16)+'v'+s*19,'none',jade,2);
      }))+tabs(0,i,['网状脉','平行脉']),i?'多条叶脉沿长轴方向延伸。':'主脉向侧方分支，再细分。','辨认脉序时看整体走向与连接，单条线段不够。'];
      if(n===2)return [bg()+leaf(54,103,1.95,1)+p('M169 55Q221 14 254 51','none',jade,4)+
        (i?p('M249 51Q221 138 267 139Q306 128 279 51Z',mint,jade,3)+ellipse(264,51,24,7,teal,jade,3):d(252,51,10,teal))+
        arrow(69,121,166,77,navy)+tabs(0,i,['叶片','看末端']),'叶片与末端由同一段连续结构相接。','根据图注和连接关系判断，囊状部分仍由叶的一部分特化而来。'];
      return [bg()+leaf(16,123,2.1)+b(i?61:80,i?72:49,33,26,'none',3,orange,3)+arrow(136,68,170,68)+card(177,9,171,138)+
        r(2,q=>r(8,k=>b(184+k*20,18+q*87,19,15,j===q*3?gold:mint,3,jade)))+
        r(18,k=>ellipse(196+k%6*26,45+Math.floor(k/6)*23,10,10,j===1?gold:mint,teal))+
        (i?ellipse(264,69,32,31,ivory,jade)+r(4,k=>d(249+k%2*29,56+24*Math.floor(k/2),9,j===2?gold:navy)):'')+
        fit(261,138,j===2&&!i?'此处未见叶脉':['上表皮','叶肉','叶脉','下表皮'][j],145,jade,14)+tabs(1,j,['上表皮','叶肉','叶脉','下表皮']),
        i?'切过主脉，能看到输导结构。':'当前切面在叶缘附近。','叶肉位于上下表皮之间。局部视野不能代表整片叶，未见不表示不存在。'];
    });
  }
  const photoNames=['二氧化碳','水','氧气','有机物','能量'];
  function exchange(i,j){
    const input=j?[3,2]:[0,1],output=j?[0,1]:[2,3];
    const chipAt=(k,x,y)=>tap(0,k,mark(x,y,102,photoNames[k],i===k));
    const tag=i===4?(j?'释放能量':'吸收光能'):input.includes(i)?'原料':'产物';
    return [bg()+b(117,42,126,89,j?sky:mint,26,j?navy:jade,2)+
      (j?ellipse(180,86,46,24,rose,brown,2)+p('M140 87Q148 53 160 86T180 85T200 85T219 86','none',brown,3):leaf(145,100,1.12,2))+
      r(2,k=>chipAt(input[k],58,59+54*k)+arrow(108,59+54*k,133,70+33*k,teal,3)+
        chipAt(output[k],302,59+54*k)+arrow(227,70+33*k,250,59+54*k,orange,3))+
      (j?arrow(178,47,178,31,ochre):arrow(178,32,178,51,ochre))+
      tap(0,4,b(108,4,142,25,i===4?gold:paper)+fit(179,22,j?'用于活动与散热':'光能',133,ochre,14))+
      fit(180,148,(j?'有氧呼吸':'光合作用')+' · '+tag,299,navy,14)+tabs(0,i,photoNames),tag];
  }
  for(const [key,n,k,q,why] of [
    ['1.0',4,0,'点光能，再点进入绿叶的两种物质。“制造车间”里各有什么角色？','光提供能量，二氧化碳和水提供物质，生成有机物并释放氧气。'],
    ['1.2',4,1,'点出有氧呼吸消耗的两类物质。能量会和它们走同样的路径吗？','细胞分解有机物释放能量，能量与生成的二氧化碳、水分开记录。'],
    ['1.3',4,1,'沿能量箭头找两种去向。只看温度变化能求出全部释放量吗？','释放的部分能量用于生命活动，部分以热形式散失。'],
    ['1.10',1,0,'逐项点亮水、氧气和能量，试把原料、产物与能量条件分开。','水是原料，光是能量条件，氧气属于产物。'],
    ['1.11',2,0,'从右侧逆向追踪氧气，再看二氧化碳。二者的方向相同吗？','光合作用消耗二氧化碳和水，生成有机物并放出氧气。'],
    ['1.13',3,0,'保持选中有机物，切换过程。为何它从右边移到了左边？','光合作用把能量储存在有机物中，呼吸作用分解有机物并释放能量。'],
    ['1.20',0,0,'按箭头配对物质进出与能量变化。哪一项单独列在顶部？','光能转化为储存在有机物中的化学能。'],
    ['1.22',2,1,'选中氧气，交替观察两个过程，判断何时消耗、何时生成。','植物既能通过光合作用放出氧气，又会在有氧呼吸中消耗氧气。'],
    ['1.23',1,1,'选择水，再选择能量。有氧呼吸的物质产物和能量变化怎样区分？','在简化模型中，有氧呼吸生成水和二氧化碳，同时释放能量。'],
    ['1.27',3,1,'把有机物作为共同线索，沿两个过程各走一遍。','两个过程中的有机物角色相反，两个过程的发生条件也不同。'],
    ['1.30',4,0,'先标出能量的来路，再核对制造有机物的原料。','物质方面由二氧化碳和水合成有机物等。能量方面把光能转为化学能。']
  ])add(key,q,[C('追踪',photoNames,n),C('过程',['光合作用','有氧呼吸'],k)],(i,j)=>{
    const [svg,tag]=exchange(i,j);
    return [svg,photoNames[i]+' · '+tag+'。'+(i===4&&!j?'部分光能转化为化学能。':''),why];
  });
  add('1.29','切换氧元素和碳元素的标记。哪些星号会随释放出的气体出现？',[C('跟踪',['水中的氧','二氧化碳中的碳','光能'])],i=>{
    const labels=[['水','氧气'],['二氧化碳','有机物'],['光能','化学能']][i],c=[blue,ochre,jade][i];
    return [bg()+leaf(143,94,1.24)+arrow(103,78,148,78,c,3)+arrow(212,78,257,78,c,3)+
      r(2,j=>card(9+j*250,22,92,108)+fit(55+j*250,65,i===2?'☀':'★',74,c,28)+fit(55+j*250,104,labels[j],84,c,15))+tabs(0,i,['水中的氧','二氧化碳中的碳','光能']),
      labels[0]+' → '+labels[1]+'。'+(i===2?'太阳图标表示能量联系。':'星号仅标出当前追踪线索。'),
      '光合作用释放的氧气来自水，二氧化碳为合成有机物提供碳。图中只追踪指定路径，未列出完整反应式。'];
  });
  add('1.4','按资料中的简化质量关系放大两倍、三倍。两条质量带总是一样长吗？',[R('份数',1,6,2,'份')],x=>[
    balance('二氧化碳与氧气 · 质量比 44 ∶ 32',['吸收二氧化碳','释放氧气','两项相差'],[44*x,32*x,12*x],' 克',x,1,6),
    '吸收 '+44*x+' 克二氧化碳，对应释放 '+32*x+' 克氧气。','这两项质量不能单独作收支平衡，完整反应还有水与有机物。']);
  for(const [key,n,prompt] of [['1.7',0,'把条件图翻到结果图。光照和淀粉各属于哪一栏？'],['1.8',0,'切换叶片两侧的光照记录。资料要比较的因素是什么？'],['1.21',1,'先读同一片叶的两半各受什么光照，再查看给定的显色结果。']])
    add(key,prompt,[C('图层',['光照记录','给定显色'],n),C('遮挡处',['左侧','右侧'])],(k,j)=>{
      const flag=u=>u===j;
      return [bg()+r(2,i=>at(180,81,'<g transform="scale('+(i?1:-1)+' 1)">'+p('M0-61Q123-9 0 56Z',k?flag(i)?'#c59756':violet:flag(i)?ink:teal,jade,2)+'</g>'))+
        l(180,21,180,144,mint,3)+r(2,i=>fit(46+i*266,88,k?flag(i)?'黄褐':'蓝紫':flag(i)?'遮挡':'受光',77,flag(i)?ochre:navy)+(!k&&!flag(i)?sun(46+i*266,43,.7):''))+
        tabs(0,k,['光照记录','显色结果']),k?'本图蓝紫区域表示检出淀粉。':'同一片叶两侧的光照条件不同。','示意资料设原有淀粉已经减少，其他条件一致。受光区检出淀粉，支持光参与这里的淀粉形成。'];
    });
  for(const [key,n,ask] of [
    ['1.1',0,'阅读两种条件下的相对速率，判断哪条曲线中储藏物质消耗更快。'],
    ['1.9',1,'只读图上的氧气数据，再展开解释，分清读到的变化与成因。'],
    ['1.15',2,'两组末温不同。将图层切到净变化，末温较高的一定升温更多吗？'],
    ['1.24',3,'沿相同时间窗口读取两组氧气减少量。哪一组减少得更多？'],
    ['1.28',0,'同一纵轴只表示一种指标。拖动读数，看看是否能直接得到叶片数。']
  ])add(key,ask,[R('观察时段',0,4,4,'格'),C('显示',['读数','相对起点的变化'])],(x,k)=>{
    const series=[
      [[4,6,7,9,10],[4,5,5,6,6]],[[20,19.5,19,18.5,18],[20,20,20,20,20]],
      [[19,20,21,21.5,22],[22,22,22,22.5,23]],[[30,28,27,25,24],[30,30,29,29,28]]
    ][n],unit=['格',k?'个百分点':'%','℃','单位'][n],name=['呼吸强度（相对值）','氧气占比','温度','氧气量'][n],
      values=series.map(a=>a.map(v=>v-(k?a[0]:0))),[v,w]=values.map(s=>s[x]),
      low=Math.min(...values.flat())-1,hi=Math.max(...values.flat())+1,py=z=>137-91*(z-low)/(hi-low);
    return [bg()+fit(180,23,'模拟记录 · '+name+(k?'变化':''),330,navy)+b(16,36,210,112,paper)+
      r(5,j=>l(29+45*j,41,29+45*j,143,j===x?ink:mint,1.4,'4 4'))+
      values.map((a,i)=>p(a.map((z,j)=>(j?'L':'M')+(29+j*45)+' '+py(z)).join(' '),'none',i?orange:jade,3)+d(29+45*x,py(a[x]),6,i?orange:jade,ivory)).join('')+
      fit(292,77,'甲 '+v+' '+unit,118,jade,15)+fit(292,117,'乙 '+w+' '+unit,118,ochre,15)+rail(x,0,0,4),
      '甲 '+v+unit+'，乙 '+w+unit+'。'+(k?'已减各自的初值。':'当前为读数。'),
      ['相同时间内呼吸越强，通常消耗的有机物越多。纵轴没有记录叶片数量。','氧气比例下降属于读数结果。呼吸消耗氧气是解释，需要结合其他条件。','比较温度变化应扣除起点。温升不能直接等同于释放的全部能量。','同一时间段，初值减末值得到减少量。'][n]];
  });
  for(const [key,n,ask] of [
    ['1.5',2,'轮流选叶、茎和根，切换到夜间，哪一种生命活动仍然持续？'],
    ['1.14',0,'追踪根部进入的水和利用的氧，它们参加的是同一过程吗？'],
    ['1.25',0,'点土壤一侧。根从周围的孔隙中能获得什么气体？']
  ])add(key,ask,[C('器官',['根','茎','叶'],n),C('时段',['白天','夜间'])],(i,j)=>{
    const c=j?'#24415a':sky,[x,y]=[[100,133],[100,86],[123,48]][i];
    return [bg(c)+b(0,115,200,85,'#e0c49e',0)+sprout(100,114,61)+(j?d(40,37,17,ivory)+d(46,32,14,c):sun(40,37,.8))+
      r(5,k=>ellipse(25+k*38,134+(k%2)*14,8,4,ivory,ochre))+
      arrow(31,y,x-22,y,j?gold:blue,3)+ellipse(x,y,21,16,'none',j?gold:navy,3)+sideBox(['根','茎','叶'][i],'活细胞呼吸',i===0?'还可吸收水分':i===2&&!j?'可进行光合作用':'消耗氧气')+tabs(0,i,['根','茎','叶']),
      '箭头示意氧气的利用。'+(i===0?'孔隙内的空气可供应氧气。':'叶和茎也有活细胞。'),'有氧呼吸消耗氧，植物的活细胞昼夜都可以进行呼吸作用。根对水的吸收属另一过程。'];
  });
  for(const [key,n,ask] of [
    ['1.6',0,'比较米饭和牛奶的来路，哪一条多经过一类动物？'],
    ['1.16',2,'观察木材的来路。把路径切换到能量与物质来源。'],
    ['1.17',1,'从牛奶倒着找，经过奶牛之后能追到哪一种生产者？'],
    ['1.18',0,'沿箭头从绿叶走到食物，再反向解释有机物的最初来源。'],
    ['1.26',3,'淀粉可以做浆糊，能据此判断淀粉最早形成在哪里吗？']
  ])add(key,ask,[C('产品',['米饭','牛奶','木材','浆糊'],n),C('追踪',['产品来路','原料与能量'])],(i,k)=>{
    const path=k?['光能','水、二氧化碳','有机物']:[['水稻','稻米','米饭'],['牧草','奶牛','牛奶'],['树叶','有机物','木材'],['绿叶','淀粉','浆糊']][i];
    return [bg()+r(3,j=>card(10+j*118,20,101,118)+fit(61+j*118,117,path[j],95,ink,14)+at(61+j*118,62,j===0?k?sun(0,0,1.35):leaf(-33,16,1.1):
      !k&&j===1&&i===1?ellipse(0,0,27,24,ivory,brown)+ellipse(0,11,18,11,rose,brown)+r(2,h=>d(-11+h*22,-9,4,ink)+ellipse(-24+h*48,-15,9,6,brown)):
      k&&j===1?d(-12,-8,15,sky,blue)+d(10,7,15,mint,jade):
      !k&&j===2&&i===2?r(3,h=>ellipse(0,14-h*14,31,8,ochre,brown)):
      r(7,h=>ellipse(h%3*18-17,Math.floor(h/3)*15-11,8,6,h%2?gold:ivory,ochre))))+
      (k?arrow(90,48,258,48)+arrow(219,78,255,78):arrow(99,67,137,67)+arrow(218,67,255,67))+
      tabs(0,i,['米饭','牛奶','木材','浆糊']),k?'光提供能量，水和二氧化碳提供物质。':path.join(' → ')+'。',
      '植物光合作用制造有机物并储存化学能。用途中出现的产品与形成过程需分别说明。'];
  });
  for(const [key,n,prompt] of [
    ['1.12',4,'改变本期吸收量。两个方向都发生变化时，净变化可以等于零吗？'],
    ['17.11',3,'追踪进入和离开大气的两条碳流，找到收支恰好相抵的位置。'],
    ['155.0',6,'只看光合吸收就能判断净储碳量吗？固定吸收再调整释放。']
  ])add(key,prompt,[R('吸收',0,10,n,'格'),R('释放',0,10,4,'格')],(a,c)=>{
    const net=a-c;
    return [bg()+b(19,10,322,36,sky)+fit(180,33,'大气 · 二氧化碳',201,navy,16)+tree(180,148,2.1)+
      (a?arrow(90,52,90,142,jade,1+a):'')+(c?arrow(270,142,270,52,orange,1+c):'')+
      fit(43,100,'吸收 '+a,71,jade,14)+fit(313,100,'释放 '+c,72,ochre,14)+fit(180,58,'净储碳 '+net,124,ink,13)+rail(a,0,0,10),
      '本期植物净储碳 '+net+' 格，模型中大气净变化 '+(-net)+' 格。','简化为两个通量，净变化为零仍可发生交换。现实还有其他碳源和碳汇。'];
  });
  add('1.19','把叶片从错开调到重叠。哪一层的直接受光范围随之缩小？',[R('上层横移',0,100,45,'格',5)],n=>[
    bg()+r(7,j=>arrow(53+j*29,16,53+j*29,8+j*29>=n&&8+j*29<=100+n?59:108,gold,4))+
    b(45,112,100,13,teal)+b(45+n,61,100,13,jade)+b(45+n,112,100-n,13,navy)+fit(292,69,'上层叶',90,jade)+fit(292,120,'下层叶',90,teal)+fit(180,148,'下层被遮挡 '+(100-n)+' 格',310,navy)+rail(n,0,0,100),
    '不计散射光，下层直接受光 '+n+' 格。','同面积的叶片重合越多，下层能直接接收的光越少。示意只讨论光的到达，未计算光合速率。']);
  // Compare the same structures across groups. The drawings omit scale.
  const coneScale=(x,y,s=1,raised=0)=>at(x,y,p('M0 16Q-36 4-22-21Q-8-27 0-22Q33-30 29-10Q21 13 0 16Z','#c29162',brown,2)+r(2,j=>at(j?10:-10,-6-raised,ellipse(0,-5,7,14,ivory,ochre)+ellipse(0,4,5,7,gold,ochre),1,j?17:-17)),s);
  for(const [key,n,k,q,note] of [
    ['7.0',0,0,'读松树展签时，哪一层是类群证据？请比较叶片、种子和用途。','针形叶描述外形，松木的用途属于生活联系。比较种子有无果皮才能判断本例的类群。'],
    ['7.3',0,1,'先看两种外形，再打开果实和球果鳞片。种子外面是否都有果皮？','裸子植物种子外没有果皮包被，被子植物的种子有果皮包被。'],
    ['7.6',1,2,'把已经露出的种子放回原来的位置。打开之后看得见的种子都是裸露的吗？','判断依据是打开前是否有果皮包被，不能只看打开后的状态。'],
    ['7.10',0,1,'从完整球果追踪到单片鳞片，再定位种子。哪一层属于种子？','松的球果有鳞片，种子着生在鳞片上。鳞片不等于果皮。'],
    ['7.11',0,0,'查看树叶形状，再把资料切换为种子所在的结构。哪项支持分类？','叶形是外部特征，归入裸子植物还要核对没有果皮包被的种子。'],
    ['7.15',1,1,'保持剖面打开，比较橙色果皮和棕色鳞片的关系。','松的种子外没有果皮，番茄种子被果皮包围。'],
    ['0.23',1,0,'对照两种能产生种子的植物，所有种子外都有果皮吗？','松是反例。共同产生种子不能推出全部都有果皮。']
  ])add(key,q,[C('样本',['松','番茄'],n),C('视图',['外形','看种子','取出后'],k)],(i,j)=>{
    const art=i?fruit(102,91,1.78,4,j===1)+(j===2?ellipse(175,113,6,11,brown,ochre):''):
      j?coneScale(106,99,2.3,j===2?15:0):
      r(4,u=>r(u<2?3:2,v=>coneScale(70+v*36+(u>=2?16:0),127-u*23,.87)))+
      r(5,u=>l(102,43,28+u*30,12,teal,2.8));
    return [bg()+art+sideBox(i?'番茄':'松',j?[i?'有果皮':'没有果皮','已取出'][j-1]:i?'果实':'鳞片和针形叶',
      j===2?'回看原结构':i?'被子植物':'裸子植物')+tabs(1,j,['外形','看种子','取出后']),
      i?'番茄开花、结果，种子在果实中。':'松树的针形叶和球果分别提供不同线索。',note];
  });
  const fernArt=(x,y,s=1,spots=true)=>at(x,y,flow('M0 55V-54',jade,3)+
    r(5,j=>r(2,i=>at(0,28-j*17,'<g transform="scale('+(i?1:-1)+' 1)">'+leaf(1,0,.76-j*.061,2)+(spots?r(3,k=>d(10+k*9,-6-4*k,2.2,ochre)):'')+'</g>'))),s);
  add('7.1','逐级放大蕨叶背面的褐点。每个褐点是一粒孢子吗？',[C('层级',['叶背','囊群','孢子囊','孢子'],1)],i=>{
    const art=[fernArt(100,79,1.2),r(8,k=>at(103,78,ellipse(0,-37,16,24,gold,brown,2),1,k*45)),
      ellipse(102,77,48,59,ivory,ochre,4)+r(9,k=>d(80+k%3*22,53+Math.floor(k/3)*24,8,orange,brown)),
      d(102,78,42,gold,brown,3)+r(3,k=>at(102,78,l(0,0,0,-26,brown,3),1,k*120))][i];
    return [bg()+art+sideBox(['叶背','孢子囊群','孢子囊','孢子'][i],['可见褐点','多个孢子囊','内含孢子','单个放大'][i],'分级示意')+tabs(0,i,['看叶背','放大囊群','打开囊','单个孢子']),
      '第 '+(i+1)+' 层。'+['褐点示意孢子囊群。','由多个孢子囊聚集。','可在囊内见到许多孢子。','单个孢子是繁殖单位。'][i],'图上各层比例不同，不能用大小直接比较真实尺寸。'];
  });
  const moss=(x,y,s=1)=>at(x,y,flow('M0 33V-16Q0-61 17-51',jade,3)+
    at(20,-52,ellipse(0,0,9,15,ochre,brown),1,40)+
    r(4,j=>r(2,i=>leaf(0,30-j*10,.34,i?-15:235)))+
    p('M0 33L-17 53M0 34L2 55M1 34L16 52','none',brown,2),s);
  const kinds=['海带','葫芦藓','蕨','松','番茄'];
  const grassView=i=>[
    r(3,j=>at(102,119,p('M0 0Q-28-15-10-53T-11-99Q20-90 10-59T0 0',teal,jade,2),1,(j-1)*29))+
      p('M74 139L101 119L127 139M102 119L88 138M102 119L115 140','none',brown,4),
    moss(100,85,1.08),fernArt(103,69,.87)+flow('M69 119H140',brown,7)+r(7,j=>l(81+j*8,119,73+j*10,139,brown,2)),
    coneScale(104,84,2.35),fruit(102,89,1.65)
  ][i];
  for(const [key,n,k,q,note] of [
    ['7.4',3,1,'松和番茄的叶形不同。切换到繁殖一栏，找出共同点。','松和番茄同属种子植物，叶形不能替代繁殖结构。'],
    ['7.7',2,0,'保持同一栏目不变，在苔藓、蕨、松与番茄之间切换。','比较时逐项核对同一特征，多项证据共同限定类群。'],
    ['7.8',0,0,'点海带底部附着处再切到蕨，形似根的部分都是真根吗？','海带的固着器主要用于附着，与蕨的根不能按外形直接等同。'],
    ['7.13',2,2,'裁去地下部分，再恢复全图。没拍到根等同于没有根吗？','裁去地下部分仅改变画幅。完整资料中的蕨有根、茎、叶。'],
    ['7.14',1,1,'先看葫芦藓和蕨共同用什么繁殖，再比较有无真正的根。','两者都可以用孢子繁殖。葫芦藓有假根，蕨具有真正的根。'],
    ['7.16',1,0,'在葫芦藓上定位顶端的孢蒴和底部的假根。','孢蒴位于蒴柄顶端，假根在基部。'],
    ['7.17',3,1,'比较蕨和松的繁殖结构。种子内部保护着什么？','花粉传递相关的生殖结构，种子有种皮并含有胚，有助于适应陆地生活。'],
    ['7.19',1,2,'复原基部附着处。长在树皮上的苔藓一定从树体吸取养分吗？','附着位置只能定位，不能仅凭位置认定营养来自所附着的植物。'],
    ['0.10',2,0,'沿植物分支找孢子和种子两类证据，植物个例如何落到相应分支？','先辨认共同特征，再沿分支判断所属类群。'],
    ['0.14',4,1,'同样可供人利用的松和番茄，繁殖结构有什么不同？','用途不能代替种子外有无果皮的证据。'],
    ['0.20',3,0,'选择松的结构、繁殖和局部图层。哪项能支持类群判断？','分布和用途各有专栏，种子外无果皮才是本图的分类依据。']
  ])add(key,q,[C('样本',kinds,n),C('栏目',['结构','繁殖','裁去下部'],k)],(i,j)=>{
    const morph=['固着器','假根','根茎叶','球果鳞片','有果皮'],breed=['可有孢子阶段','孢子','孢子','种子','种子'];
    return [bg()+tap(1,(j+1)%3,grassView(i))+(j===2?b(9,108,182,47,navy,3)+fit(100,137,'画面外',154,paper,15):'')+
      sideBox(kinds[i],j===2?'局部示意':j?breed[i]:morph[i],['藻类','苔藓植物','蕨类植物','裸子植物','被子植物'][i])+tabs(0,i,kinds),
      kinds[i]+' · '+(j===2?'当前只看局部。':j?breed[i]:morph[i])+'。点图切换栏目。',note];
  });
  plantRecord('7.5','沿同一栏比较花、果实和种子。为什么不能拿花瓣颜色直接对照果实形状？',['豌豆','番茄'],['花','果实','种子'],[['蝶形花冠','荚果','数粒'],['黄色花冠','浆果','多粒']],['核对花部特征。','核对果实结构。','种子数为例示。'],0,1);
  const coverageView=(a,c)=>{
    const count=(i,n,amount)=>r(12,j=>b(15+i*177+j%4*39,35+34*Math.floor(j/4),36,31,paper,3,jade)+
      (j<n?b(16+i*177+j%4*39,36+34*Math.floor(j/4),34*amount,29,teal,1):''));
    return bg()+fit(90,23,'甲 · '+a+' 格出现',155)+fit(268,23,'乙 · 6 格出现',157)+count(0,a,c/4)+count(1,6,.5)+fit(180,153,'覆盖面积　甲 '+fmt(a*c/4)+' 格　乙 3 格',336,navy,14)+rail(a,0,1,12);
  };
  for(const [key,n,prompt] of [
    ['7.9',3,'切换苔藓出现格数和格内覆盖比例。图中能直接读出空气成分吗？'],
    ['7.12',6,'让两块样地出现格数相同。比较时还要核对光照和湿度吗？'],
    ['7.18',9,'把甲改为 12 格、每格四分之一。出现格数不同，覆盖面积能相同吗？'],
    ['103.0',4,'将两次同面积记录对读，甲的覆盖面积何时超过乙？'],
    ['156.0',5,'只选择有绿色的格子会怎样影响对整片区域的判断？']
  ])add(key,prompt,[R('甲出现格数',1,12,n,'格'),R('甲每格四等份占',1,4,1,'份')],(x,c)=>[
    coverageView(x,c),'同为 12 格，甲覆盖率 '+pct(x*c,48)+'，乙为 25%。',
    key==='7.9'?'苔藓的记录可以提供环境线索，不能替代空气质量测量。':key==='156.0'?'仅用出现格会漏掉空白区。样本要能代表整片区域。':'出现格数与覆盖面积是两个指标。比较不同记录需保留日期、地点、面积和环境条件。']);
  plantRecord('7.20','按同一生境横向核对两类植物。出现种子植物能排除其他类群吗？',['林下','林缘','溪边'],['种子植物','不结种子植物'],[['灌木','苔藓'],['松','蕨'],['柳','苔藓']],['记录显示当地存在种子植物。','同一地点还可有其他植物。'],0,1);
  const vegTitles=['叶片','块茎','肉质根','果实'];
  const organPic=i=>[leaf(44,109,1.75),ellipse(103,88,60,38,'#d8b172',ochre,2)+r(6,k=>d(73+k%3*30,73+Math.floor(k/3)*26,4,brown))+leaf(102,76,.63),
    p('M69 55Q107 27 136 55L99 147Z',orange,brown,2)+leaf(101,53,.63)+leaf(102,53,.67,209),fruit(102,88,1.54)][i];
  for(const [key,n,q] of [['5.0',2,'切开蔬果看它属于哪种器官。都是蔬菜就承担同样任务吗？'],['5.15',3,'把叶、茎和根与果实对比，哪一类还包括花和种子？'],['5.22',1,'看马铃薯的芽眼和胡萝卜的主根。两者都在地下就都属于根吗？']])
    add(key,q,[C('样本',['菠菜','马铃薯','胡萝卜','番茄'],n)],i=>[bg()+organPic(i)+sideBox(vegTitles[i],i===3?'生殖器官':'营养器官',['制造有机物','茎上可见芽眼','储藏有机物','保护种子'][i])+tabs(0,i,['菠菜','马铃薯','胡萝卜','番茄']),
      vegTitles[i]+'属于'+['叶','茎','根','果实'][i]+'。','形态和连接等证据能帮助识别变形的器官。叶、茎、根为营养器官，花、果实和种子为生殖器官。']);
  const miniPlants=['叶缘','枝条','块茎','种子'];
  for(const [key,n,prompt] of [
    ['5.24',0,'逐级放大叶缘的小植株。为什么“落地生根”这个名字只提示了一部分特征？'],
    ['18.0',3,'从新株回到起点，哪一幅典型事例经过生殖细胞结合？'],
    ['18.4',0,'找到小植株与母体相连的位置，再切换为块茎。'],
    ['18.5',1,'对照来源已知的两棵幼株，是来自枝条还是种子？'],
    ['18.7',2,'同一来源换到不同环境后，图示叶片大小不同，能直接判断来源改变吗？'],
    ['18.8',0,'从只有叶片的记录切到出现小植株的记录，找出新个体的证据。'],
    ['18.9',1,'比较天竺葵枝段记录与种子记录，辨认新植株的起点。'],
    ['18.10',3,'用两张来源明确的图，分别举出两类繁殖方式。'],
    ['18.11',1,'在相同来源下切换外形记录，怎样给后代相似的说法保留限度？'],
    ['18.12',2,'从有芽眼的块茎和种子分别追溯新株，二者来源相同吗？'],
    ['18.13',3,'用来源记录核对生殖细胞有没有结合，再判断繁殖方式。'],
    ['18.15',0,'在叶、茎、块茎之间切换，找小植株出现的位置。']
  ])add(key,prompt,[C('新株起点',miniPlants,n),C('档案',['初期','后期甲','后期乙'],1)],(i,j)=>{
    const pts=[[114,79],[104,93],[104,84],[102,114]],[x,y]=pts[i];
    return [bg()+[leaf(35,126,2.25,4),flow('M104 49V139M104 93L67 71',brown,8)+leaf(67,71,.54,214),
      ellipse(105,112,58,34,'#d7ad65',brown)+d(104,84,5,ochre)+d(65,119,4,ochre),ellipse(103,121,27,15,gold,ochre)][i]+
      (j?sprout(x,y,52,j===1?.88:.58):'')+d(x,y,13,'none',navy,2)+
      sideBox(miniPlants[i],j?'有幼株记录':'早期记录',i===3?'本例经受精':'营养器官来源')+tabs(0,i,miniPlants),
      i===3?'本例种子由有性生殖产生。':'本例源自母体营养器官，属于无性繁殖。',
      '蓝圈标明起点。甲、乙是示意外形，形态受环境等因素影响，仅凭大小不能断定繁殖方式。'];
  });
  for(const [key,n,ask] of [
    ['5.17',0,'同一片稻田，切换单株阶段与生态功能。哪条线索回答生长问题？'],
    ['5.19',1,'把分蘖与抽穗归入生长记录，再看田间生物的栖息线索。'],
    ['126.0',2,'从一株草的记录切换到地块概况，能用同一株代表整片草地吗？'],
    ['126.1',2,'保持季节不变，读取两个海拔地段。再固定海拔查看季节变化。']
  ])add(key,ask,[C('对比维度',n===2?['低地','高地']:['单株','栖息地'],n===1?1:0),C('时相',['初期','中期','后期'],1)],(i,j)=>{
    const rise=n===2?i*32:0,u=[.5,1,1.15][j];
    return [bg(sky)+sun(48,35,.8)+b(0,126-rise,360,74+rise,n===2?'#aabf79':aqua,0)+r(i||n===2?9:1,k=>{
      const x=i||n===2?25+38*k:174;
      return at(x,135-rise,p('M-12-54L0 0L10-46M0 0V-61','none',jade,3)+(j===2?r(6,o=>ellipse(3+o,-61+o*3,3,5,gold,ochre)):''),
        u*(n===2&&i?.65:1));
    })+(i&&n!==2?ellipse(180,146,17,6,ivory,navy)+p('M161 145L152 138V151Z',ivory,navy):'')+
      fit(229,27,n===2?(i?'高地':'低地')+' · '+['初期','中期','后期'][j]:i?'田间生境':j===2?'抽穗示意':'稻株生长',208,navy)+tabs(1,j,['初期','中期','后期']),
      n===2?'改变一项，查看记录的空间或时间差异。':i?'切换到田间小动物与水域。':'正在观察单株生长。',
      n===2?'不同海拔同一时间是空间比较。同一地点不同时间是时序比较，不能从单株推断全体。':'个体生长过程与为其他生物提供栖息条件属于不同观察问题。'];
  });
  for(const [key,n,ask] of [
    ['119.0',0,'比较翅状与带钩两种外形。核对图中记录的移动途径。'],
    ['119.1',1,'隐藏实测轨迹，只留外形。还能知道实际移动了多远吗？']
  ])add(key,ask,[C('外形',['翅状','带钩'],n),C('证据',['只看外形','回放记录'],1),R('位置',0,5,3,'格')],(i,j,k)=>{
    const x=54+(j?42*k:0);
    return [bg()+b(0,131,360,20,'#95bb73',0)+
      (j?arrow(42,42,311,42,navy,2):'')+at(x,90,i?
        ellipse(0,0,23,23,ochre,brown)+r(9,h=>at(0,0,p('M0-20V-29q-7-9-7 0','none',brown,2),1,h*40))+(j?r(4,w=>l(-43,21+w*4,43,21+w*4,navy,2)):''):
        ellipse(0,0,9,15,ochre,brown)+at(0,0,ellipse(24,-18,28,8,mint,jade),1,-15))+
      fit(180,22,j?i?'记录 · 附在动物毛上':'记录 · 随风移动':'只显示外形',323,navy)+rail(k,2,0,5),
      j?'轨迹第 '+k+' 格。':'仅能提出可能途径。','翅状或带钩结构提示可能的传播途径，实际方向和距离需要移动证据。'];
  });
  for(const [key,i,q] of [
    ['41.1',0,'点选支架，再点水中的标记。固定植株与提供物质能互相替代吗？'],
    ['41.4',1,'从透明外观切到放大示意。水看起来透明能否说明没有其他成分？'],
    ['41.6',2,'轮流看水和无机盐，哪些能经根部进入植物体？'],
    ['41.7',1,'示意图没有土壤。分别打开支架和液体图层，哪些功能还在？']
  ])add(key,q,[C('图层',['支架','液体外观','放大示意'],i)],u=>[
    bg()+b(41,96,115,49,sky,0)+p('M40 77V147H157V77','none',blue,2)+
    b(31,77,137,12,!u?gold:navy,5,ink)+sprout(100,80,46,1.17)+
    (u===2?r(17,j=>d(52+j%6*18,108+Math.floor(j/6)*15,3.2,orange)):'')+
    sideBox(['支架','液体','放大表示'][u],['提供支撑','水溶液','溶解的无机盐'][u],u?'可经根吸收':'帮助固定')+tabs(0,u,['看支架','液体外观','放大示意']),
    u===0?'金色部件起固定作用。':u===1?'透明只描述外观。':'圆点象征溶解的成分。','无土不等于无水或不需要无机盐。支撑结构和物质供应应分别判断。']);
  for(const [key,n,ask] of [
    ['41.0',0,'只看株高能排除发育差异吗？切换到结果记录。'],
    ['41.2',1,'检查两个条件栏，哪一组比较同时改变了两项？'],
    ['41.3',2,'两行记录都有黄叶，仅凭外观能把原因定在哪一项？'],
    ['41.5',3,'在哪一栏查作用，又在哪一栏查缺少时可能出现的表现？']
  ]){
    const a=[
      [['株高','开花','结果'],[['相近','已开花','多'],['相近','已开花','少']],['高度只是一项指标。','开花不等于已经结果。','有些需要量很小的无机盐也与正常发育有关。']],
      [['矿质条件','光照','可比性'],[['不同','相同','可继续核对'],['不同','不同','有混杂']],['这是待查的差异。','其他条件也要可比。','同时改变光照会妨碍判断。']],
      [['叶色','根部','光照'],[['泛黄','待查','有变化'],['泛黄','待查','未测']],['现象相同也可能有多种原因。','还需核对根部状态。','需要更多证据才能判断是否缺少某种成分。']],
      [['成分','作用举例','缺乏线索'],[['含钾的盐','茎秆健壮','茎秆软弱'],['含氮的盐','枝叶生长','叶片发黄']],['这里记录成分类别。','此栏表示作用。','这是可能的表现，不能单凭一项表现判定原因。']]
    ][n];
    plantRecord(key,ask,['记录甲','记录乙'],...a,0,n===0?2:0);
  }
  for(const [key,n,q] of [
    ['51.0',0,'保持地上高度不变，改变横向分布。能根据株高算出根的宽度吗？'],
    ['51.3',1,'根系向下最深处与左右两端之间的距离，应该沿哪条线测量？'],
    ['51.2',2,'切换测量对象，哪项以片计数，哪项以厘米计量？'],
    ['51.4',3,'保持株高不变，改变结果个数。株高能代表果实个数吗？'],
    ['51.6',3,'同一植株上增加一个果实，单果长度会随之增加吗？']
  ])add(key,q,[R('根幅',6,24,16,'厘米',2),R('株高',8,18,13,'厘米'),R('叶片与果实对数',1,4,3,'对'),C('标注',['根幅','根深','株高与叶片','果实'],n)],(width,h,count,i)=>{
    const y=96-4.5*h;
    return [bg()+b(0,98,209,102,'#ddbd91',0)+l(99,98,99,y,jade,4)+
      r(count,j=>leaf(100,y+12*j,.53,j%2?213:5)+fruit(100+(j%2?24:-24),y+9+13*j,.25,0,false))+
      r(7,j=>p('M99 98Q95 118 '+(99+(j-3)*width*1.02)+' '+(151-6*Math.abs(j-3)),'none',brown,2))+
      (i===0?l(99-3.06*width,157,99+3.06*width,157,navy,3):i===1?l(156,98,156,151,navy,3):i===2?l(38,y,38,98,navy,3):'')+
      sideBox(['根幅','根深','株高','单株果实'][i],[width+' 厘米','12 厘米',h+' 厘米',count+' 个'][i],['横向长度','垂直深度',count+' 片叶','单果长不变'][i])+tabs(3,i,['根幅','根深','株高与叶片','果实']),
      '根幅 '+width+' 厘米，株高 '+h+' 厘米，样例画有 '+count+' 片叶和 '+count+' 个果实。','根幅和根深分开量，长度和个数单位不同。示例按一果一叶排布，实际数量需分别记录。'];
  });
  plantRecord('51.1','在同一株花的记录里，只查花期和只查株形分别要点哪一列？',['甲花','乙花'],['花期','株形','株高'],[['春季','直立','28 厘米'],['秋季','匍匐','9 厘米']],['时间信息。','生长形态。','长度记录。'],1,1);
  plantRecord('51.5','叶长、叶面积和质量的数值相近，换列时单位怎样变化？',['叶片甲','叶片乙'],['叶长','面积','质量'],[['9 cm','20 cm²','2 g'],['12 cm','26 cm²','3 g']],['长度用厘米。','面积用平方厘米。','质量用克。'],0,1);
  for(const [key,n,q] of [
    ['99.0',1,'保持田块面积相同。若每株产量下降，单位面积总产一定降低吗？'],
    ['99.1',2,'把结果株数与每株果数分别改变一次，观察总数。'],
    ['99.2',0,'先看一株示意，再展开全部记录，哪一层可用于计算本区域总数？']
  ])add(key,q,[R('结果株数',1,10,6,'株'),R('每株果数',1,5,3,'个'),C('展示',['单株','全区','数量'],n)],(a,c,i)=>{
    const num=i?a:1;
    return [bg()+r(num,j=>{
      const x=38+j%5*70,y=70+Math.floor(j/5)*60;
      return flow('M'+x+' '+y+'v-43',teal,4)+leaf(x,y-14,.35,215)+r(c,k=>d(x+(k%2?1:-1)*11,y-42+7*k,6,red,ochre));
    })+fit(180,149,i?a+' 株 × '+c+' 个 = '+a*c+' 个':'一株有 '+c+' 个果实',330,navy,15)+rail(a,0,1,10),
      '同面积样例中总数 '+a*c+' 个，平均每株 '+c+' 个。','此处简化为每株果数相同。以质量比较产量还需要果实质量资料。'];
  });
  const landscape=(k=0)=>bg(sky)+sun(321,31,.86)+p('M0 94L46 33L106 82L169 22L248 84L302 50L360 86V200H0Z','#a6c5ac')+
    p('M0 76Q94 62 173 94T360 103V200H0Z','#91bb75')+r(7,j=>tree(20+j*48,92+j%3*10,.74))+
    p('M0 124Q81 92 176 130Q253 160 360 124V200H0Z',k?mint:aqua);
  const fishIcon=(x,y,s=1,c=gold)=>at(x,y,p('M-11 0L-23-9V9Z',c,ink)+ellipse(0,0,16,10,c,ink)+d(7,-2,2,ink)+p('M0-9L-8-14V-9',c,ink),s);
  const birdIcon=(x,y,s=1,c=navy)=>at(x,y,p('M-21 3L-12-3L-16-11Q-7-10 0-3Q15-18 16-4L23 0L15 2Q3 18-12 5Z',c,ink)+ellipse(-3,1,8,4,sky)+d(10,-5,2,paper),s);
  const hare=(x,y,s=1)=>at(x,y,d(-14,0,5,paper,brown)+ellipse(-2,0,13,10,ivory,brown)+ellipse(8,-14,4,11,ivory,brown)+ellipse(14,-14,4,11,ivory,brown)+d(12,-4,8,ivory,brown)+d(15,-5,2,ink),s);
  const frog=(x,y,s=1)=>at(x,y,ellipse(0,0,16,10,'#97bf53',jade)+r(2,i=>d(i*16-8,-9,6,ivory,jade)+d(i*16-8,-9,3,ink)),s);
  const species=['鸟甲','鸟乙','野兔','蛙'];
  const speciesIcon=(i,x,y,s=.86)=>[birdIcon(x,y,s,navy),birdIcon(x,y,s,orange),hare(x,y,s),frog(x,y,s)][i];
  function meadow(count,k,j){
    const kinds=Math.min(count,k);
    return bg()+b(9,9,342,117,'#cbe0af',12)+r(count,u=>tap(0,u+1,speciesIcon(u%kinds,37+57*(u%6),43+Math.floor(u/6)*52,.98)))+
      fit(180,149,j?'不同图例 '+kinds+' 种':'出现 '+count+' 个个体',325,navy)+rail(count,0,1,12);
  }
  for(const [key,n,k,ask,why] of [
    ['16.0',1,2,'固定物种图例，逐个增加数量。哪种情形只改变个体数？','一个物种可对应多个个体。'],
    ['16.1',1,3,'在同一个样方内保持总数相同，再切换物种数上限。','调查范围和力度可比时才适合比较丰富度。'],
    ['16.6',0,3,'看同一幅图，切换到图例计数。图中可见种数就是全部种数吗？','这幅图只记录可见样本。'],
    ['16.14',0,1,'仅保留鸟甲，逐个添加观察记录。增加一只就会增加一种吗？','要区分种内差异和物种差异，图例在本题中已约定。'],
    ['6.8',1,4,'把样方内出现的种类和个体数分别列出，保护判断还缺哪些材料？','还需生境、威胁和长期变化等证据。'],
    ['6.22',1,2,'比较一张物种图例与一份区域清单。哪种计数与一个树种同级？','物种图例按种分，保护地的完整清单需要更大范围的资料。'],
    ['106.0',0,2,'切换个体和图例，数量变多能直接说明种类增多吗？','类别数与各类数量分别记录。']
  ])add(key,ask,[R('总数',1,12,8,'个'),R('种数上限',1,4,k,'种'),C('统计',['个体','物种'],n)],(a,c,j)=>[
    meadow(a,c,j),'当前 '+a+' 个个体，'+Math.min(a,c)+' 种图例。点选一个图例可截取到该位置。',why+' 图例为示意，调查结论限于已记录范围。']);
  add('16.2','合并两份动物清单。把乙组的重复项去掉，能新增几种？',[R('重合数',0,2,1,'种'),C('统计',['分组','合并'])],(n,j)=>{
    const a=[0,1],c=[2-n,3-n],both=[...new Set([...a,...c])];
    return [bg()+r(2,i=>fit(39,47+62*i,i?'乙组':'甲组',66)+[a,c][i].map((v,k)=>at(135+k*112,42+62*i,
      b(-46,-22,92,44,j&&i&&v<2?gold:paper)+speciesIcon(v,-21,3,.75)+fit(19,5,species[v],44,navy,14))).join(''))+
      fit(180,149,j?'去重后 '+both.length+' 种':'两组各有 2 种',300,navy)+rail(n,0,0,2),
      '重复 '+n+' 种，乙新增 '+(2-n)+' 种。','合并时同一种只记一次。图中不同图例代表不同物种。'];
  });
  const zoneGrid=(a,c,n)=>{
    const w=320/a;
    return bg()+fit(180,22,'同样大小的格子 · '+a+' 格',315,navy)+
      r(a,i=>b(20+i*w,35,w-3,78,i<c?'#b3d499':paper,6,jade))+
      r(c,i=>r(n,k=>d(18+(i+.5)*w+(k%2?7:-7),49+Math.floor(k/2)*22,5.2,k%2?navy:brown,ink)))+
      fit(180,140,'记录 '+c+' 格　共 '+c*n+' 个　每个出现格 '+n+' 个',324,navy,14)+rail(c,0,1,a);
  };
  for(const [key,n,q,why] of [
    ['16.3',3,'令出现格数增加，再把每格记录数调低。分布更广一定总数更多吗？','出现范围和个体总数要各自统计。'],
    ['16.10',5,'把出现格和每格个体数分开改变，再看总数。','栖息地图与个体数量变化需要不同资料。'],
    ['33.0',6,'从两格扩展到六格，哪一项说明多个地点有记录？','广泛只说明多地有记录，不保证每处都有。'],
    ['33.1',3,'将范围逐渐增大，检查仍为空白的格子。空白就表示不存在吗？','空白只表示示例没有记录到。'],
    ['44.0',2,'把分布集中在少数格中，再提高局部密度，区分范围和密度。','一次分布图不能说明持续变化。'],
    ['44.4',1,'让一种动物分布很窄但局部密度很高，能据此定威胁等级吗？','还要核对持续时间、数量趋势等资料。'],
    ['135.0',5,'比较全区平均密度与有记录格内密度，分母是否一致？','全区平均密度要用整个区域面积。']
  ])add(key,q,[R('有记录的格数',1,8,n,'格'),R('每格记录数',1,6,3,'个')],(c,k)=>[
    zoneGrid(8,c,k),'八格共 '+c*k+' 个，平均每格 '+fmt(c*k/8)+' 个。',why+' 示例按每个出现格相同数量绘制。']);
  for(const [key,n,ask] of [
    ['125.0',1,'连接两块生境，暂停在尚无穿越记录的时刻。何时才有迁移证据？'],
    ['125.1',0,'打开廊道，再逐次加入监测记录。通道建成和动物通过分别看什么？'],
    ['6.18',1,'看个体和两块生境，为什么只数动物不能说明生境已经连通？'],
    ['44.5',1,'跟踪一个移动标记。它从左向右移动能说明整个地区数量增加吗？']
  ])add(key,ask,[C('生境',['隔开','有廊道'],n),R('跟踪记录',0,6,0,'次')],(i,j)=>{
    const x=i?66+j*38:66+j*4;
    return [bg('#d5b484')+b(142,0,76,200,sky,0)+r(2,k=>ellipse(70+220*k,80,62,66,'#95be75')+tree(59+220*k,57,.8)+tree(88+220*k,130,.72))+
      (i?b(87,66,182,31,'#95be75',9):'')+
      (j?l(66,81,x,81,navy,2,'4 4')+r(j+1,k=>d(66+k*(x-66)/j,81,4,sky,navy)):'')+
      d(x,81,13,orange,ink,2)+fit(180,151,i?j>=5?'已有对侧记录':j?'仍在跟踪':'只有起点':'画面内无通道',250,ink,14)+b(0,162,360,38,pale,0)+rail(j,1,0,6),
      '橙点代表同一个体。'+(i&&j>=5?'记录显示这一次通过。':'当前还没有完整穿越证据。'),
      '连线表示生境连接。迁移取决于跟踪记录，一次通过也不能据以判断全区种群趋势。'];
  });
  for(const [key,n,q] of [
    ['102.0',2,'让模拟降雨保持不变，比较地表水的去向。蓄水量变化后径流如何变化？'],
    ['102.1',1,'同等降雨下对照裸地、草地和林地的模拟泥沙记录。'],
    ['102.2',2,'从山坡追踪到下游水域。上坡覆盖变化会怎样改变下游的记录？'],
    ['26.10',0,'保持降雨一样，核对植被覆盖与地表径流的联系。'],
    ['6.9',1,'把草地与林地放在同样雨量下对读，注意哪些条件需要一致。'],
    ['127.0',2,'切换树木和草地，遮阴目标要查树冠还是泥沙量？'],
    ['127.1',0,'为同一段校园坡地选择不同绿化方案，比较树荫和径流。']
  ])add(key,q,[C('坡面',['裸地','草地','林地'],n),R('统一降水',0,100,60,'格',5),C('季节',['有叶','少叶'])],(i,v,j)=>{
    const a=[.2,.45,.65][i],net=v*(1-a),shade=i===2?j?13:74:0;
    return [bg(sky)+p('M0 58L207 131V200H0Z',i?'#89b664':'#c79d69')+b(183,132,177,68,aqua,0)+
      r(Math.floor(v/5),k=>l(6+18*(k%10),10+24*Math.floor(k/10),2+18*(k%10),20+24*Math.floor(k/10),blue,2))+
      (i===2?r(4,k=>tree(28+43*k,68+15*k,j?.55:1.2)):i===1?r(12,k=>l(16+13*k,62+4.6*k,19+13*k,55+4.6*k,jade,3)):'')+
      (v?arrow(16,91,181,147,navy,1+net/13):'')+card(197,7,153,121)+fit(273,32,'径流 '+fmt(net)+' 格',136,navy)+
      fit(273,60,'滞留 '+fmt(v-net)+' 格',139,jade)+fit(273,86,'泥沙指数 '+fmt(net*[.6,.3,.12][i]),134,brown,14)+fit(273,113,'树荫 '+shade+'%',130,ink,15)+
      b(0,157,360,43,pale,0)+rail(v,1,0,100),
      '模拟雨量 '+v+' 格，其中径流 '+fmt(net)+' 格。当前季节只改变树荫示意。',
      '课堂模型统一面积、地形和时长，假定三种坡面分别滞留 20%、45%、65%。示意数值不能替代实测。'];
  });
  const weatherLabels=['草地','树荫','裸地'];
  for(const [key,n,ask] of [
    ['66.0',0,'锁定同一时刻，比较两条温度记录。切换时刻后温差是否保持不变？'],
    ['66.2',1,'对照棚内外两条温度曲线。读数差异和成因解释应怎样分栏？'],
    ['66.3',0,'把时间线先移到中午再移到傍晚，在同一条竖线上读两地温度。'],
    ['66.4',2,'交替打开温度与湿度记录。同一时刻、同样单位的数据才能比较什么？'],
    ['66.5',2,'在同一时间对照树荫和裸地，再看其他时刻有无相同差异。']
  ])add(key,ask,[R('时刻',8,18,12,'时',2),C('记录项',['温度','相对湿度'])],(u,k)=>{
    const names=n===1?['棚内','棚外']:n===2?['树荫','裸地']:['草地','树荫'];
    const a=k?[[78,71,65,60,63,72],[72,62,54,51,54,62]]:[[19,22,25,28,26,21],[19,24,30,32,28,22]];
    const unit=k?'%':'℃',index=(u-8)/2,py=v=>139-(v-(k?48:18))*(k?3:7);
    return [bg()+fit(180,22,'模拟记录 · '+u+' 时',300,navy)+b(12,36,217,113,paper)+l(25+39*index,37,25+39*index,148,ink,1.5,'4 3')+
      r(2,j=>p(a[j].map((v,w)=>(w?'L':'M')+(25+39*w)+' '+py(v)).join(' '),'none',j?orange:jade,3)+
        d(25+39*index,py(a[j][index]),6,j?orange:jade,paper)+fit(291,68+39*j,names[j]+' '+a[j][index]+unit,111,j?ochre:jade,15))+
      rail(u,0,8,18),u+' 时两点相差 '+Math.abs(a[0][index]-a[1][index])+(k?' 个百分点。':'℃。'),
      '时刻、仪器、测量高度等条件需要一致。示例反映同一时刻的差异，单凭曲线无法确认全部原因。'];
  });
  add('66.1','每克水汽化吸收的热量已给出，改变水量，观察总吸热量。',[R('水量',0,20,5,'克'),R('每克吸热',2200,2500,2400,'焦',50)],(a,c)=>[
    bg()+leaf(21,135,2.25)+r(a,k=>d(32+15*(k%10),54-21*Math.floor(k/10),4,aqua,navy))+
    sideBox(a+' 克',c+' 焦/克',fmt(a*c/1000)+' 千焦')+rail(a,0,0,20),
    a+' × '+c+' = '+a*c+' 焦。','用同一条件下每克吸热量乘水量，再按 1 千焦 = 1000 焦换算。']);
  for(const [id] of Object.values(topics))if(!labs[id])throw Error('Missing plants biology entry '+id);
  return labs;
})();
