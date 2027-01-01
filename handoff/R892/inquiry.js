// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const inquiry892Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,person,tree}=projectLabKit('inquiry892');
  const presets=[
    [C("视野",["植物表皮","动物细胞","加入气泡"],0),R("观察列",1,5,3),C("显示",["边界","同时标出细胞核"],1)],
    [C("视野",["植物表皮","动物细胞","加入气泡"],1),R("观察列",1,5,3),C("显示",["边界","同时标出细胞核"],1)],
    [R("观察窗水平移",0,4,2,"格"),C("统计标记",["完整","边缘"],0)],
    [C("图例",["方案甲","方案乙","观察轮廓"],0),C("追踪",["细胞核","液泡"],0)],
    [C("结构",["液泡","细胞质","细胞壁"],0)],
    [C("追踪路线",["光合作用","有氧呼吸","遗传信息"],0),R("跟踪位置",1,3,1),C("光照记录",["有光","无光"],0)],
    [C("追踪路线",["光合作用","有氧呼吸","遗传信息"],2),R("跟踪位置",1,3,1),C("光照记录",["有光","无光"],0)],
    [C("追踪路线",["光合作用","有氧呼吸","遗传信息"],1),R("跟踪位置",1,3,3),C("光照记录",["有光","无光"],0)],
    [C("追踪路线",["光合作用","有氧呼吸","遗传信息"],2),R("跟踪位置",1,3,2),C("光照记录",["有光","无光"],0)],
    [C("追踪路线",["光合作用","有氧呼吸","遗传信息"],1),R("跟踪位置",1,3,1),C("光照记录",["有光","无光"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],4),C("过程",["光合作用","有氧呼吸"],1)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],4),C("过程",["光合作用","有氧呼吸"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],1),C("过程",["光合作用","有氧呼吸"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],2),C("过程",["光合作用","有氧呼吸"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],3),C("过程",["光合作用","有氧呼吸"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],0),C("过程",["光合作用","有氧呼吸"],0)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],2),C("过程",["光合作用","有氧呼吸"],1)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],1),C("过程",["光合作用","有氧呼吸"],1)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],3),C("过程",["光合作用","有氧呼吸"],1)],
    [R("光合固定",0,20,12,"份"),R("呼吸释放",0,15,5,"份"),C("记录",["二氧化碳","氧气"],0)],
    [C("环节",["光能 → 化学能","化学能 → 机械能"],0),R("本段主输出",0,100,76,"%")],
    [C("区域",["根冠","分生区","伸长区","成熟区"],3),C("放大图",["带根毛","隐藏根毛"],0)],
    [R("追踪",0,4,1,"站"),C("路线",["水分","增加水面","有机物"],0)],
    [R("外侧相对浓度",1,9,2,"格"),R("细胞液相对浓度",1,9,5,"格")],
    [R("外侧相对浓度",1,9,7,"格"),R("细胞液相对浓度",1,9,5,"格")],
    [C("器官",["根","茎","叶"],0),C("时段",["白天","夜间"],0)],
    [C("放大位置",["根","茎","叶"],1),R("追踪进度",0,10,4,"格")],
    [C("放大位置",["根","茎","叶"],2),R("追踪进度",0,10,4,"格")],
    [C("成分",["血浆","红细胞","白细胞","血小板"],1),C("观察方式",["放大","看作用"],0)],
    [C("成分",["血浆","红细胞","白细胞","血小板"],2),C("观察方式",["放大","看作用"],0)],
    [C("成分",["血浆","红细胞","白细胞","血小板"],0),C("观察方式",["放大","看作用"],0)],
    [C("成分",["血浆","红细胞","白细胞","血小板"],3),C("观察方式",["放大","看作用"],0)],
    [R("沿箭头的站号",0,9,2),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,0),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,5),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,3),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,4),C("图例",["看名称","看含氧量"],1)],
    [R("沿箭头的站号",0,9,8),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,6),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,9),C("图例",["看名称","看含氧量"],1)],
    [R("沿箭头的站号",0,9,1),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,6),C("图例",["看名称","看含氧量"],1)],
    [R("沿箭头的站号",0,9,7),C("图例",["看名称","看含氧量"],0)],
    [C("血流片段",["心室充盈","心室射血"],0),C("心脏一侧",["左侧","右侧"],0)],
    [C("放大位置",["通气","肺泡换气","组织换气"],0),C("追踪气体",["氧气","二氧化碳"],0)],
    [C("放大位置",["通气","肺泡换气","组织换气"],1),C("追踪气体",["氧气","二氧化碳"],0)],
    [C("放大位置",["通气","肺泡换气","组织换气"],2),C("追踪气体",["氧气","二氧化碳"],0)],
    [C("放大位置",["通气","肺泡换气","组织换气"],0),C("追踪气体",["氧气","二氧化碳"],1)],
    [C("位置",["动脉","毛细血管","静脉"],1),C("比较",["切面","流动"],1)],
    [C("方向",["不显示","分支","汇合"],0),R("观察位置",0,4,2)],
    [C("位置",["动脉","毛细血管","静脉"],2),C("比较",["切面","流动"],1)],
    [C("压差方向",["向心","反向"],0),C("瓣膜",["保留","移除"],0)],
    [C("位置",["动脉","毛细血管","静脉"],0),C("比较",["切面","流动"],0)],
    [C("位置",["动脉","毛细血管","静脉"],0),C("比较",["切面","流动"],1)],
    [R("端电压",0,6,1.2,"V",0.1),R("甲电阻",5,50,6,"Ω"),R("乙电阻",5,50,6,"Ω"),C("横轴",["电压","电阻"],0)],
    [R("长度",1,10,8,"格"),R("截面积",1,4,1,"格²"),C("材料",["甲","乙（两倍电阻率）"],0)],
    [R("长度",1,10,5,"格"),R("截面积",1,4,3,"格²"),C("材料",["甲","乙（两倍电阻率）"],0)],
    [R("电压",0,6,3.2,"V",0.1),R("电流",0,1,0.25,"A",0.01)],
    [R("电压",0,6,2.7,"V",0.1),R("电流",0,1,0.15,"A",0.01)],
    [R("电压",0,6,4,"V",0.1),R("电流",0,1,0.2,"A",0.01)],
    [R("电压",0,6,2,"V",0.1),R("电流",0,1,0.3,"A",0.01)],
    [R("电压",0,6,2.4,"V",0.1),R("电流",0,1,0.25,"A",0.01)],
    [R("电压",0,6,3,"V",0.1),R("电流",0,1,0.3,"A",0.01)],
    [C("挡位",["只接甲","串入乙"],1),R("电源",1,6,6,"V")],
    [R("电压",0,6,3,"V",0.1),R("电流",0,1,0,"A",0.01)],
    [R("实际电压",0,6,6,"V",0.1),C("查看",["额定","实际"],0)],
    [R("实际电压",0,3,3,"V",0.1),C("查看",["额定","实际"],0)],
    [R("第三次偏移",-1,1,0,"Ω",0.2),C("计算",["三次均值","仅前两次"],0)],
    [R("甲",1,40,8,"Ω"),R("乙",1,40,4,"Ω"),R("电源",0.2,6,3,"V",0.1),C("连接",["串联","并联"],0)],
    [C("连接",["串联","并联"],0),C("总开关",["断开","闭合"],1),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],0),C("甲开关",["断开","闭合"],0),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],1),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],0),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],1),C("甲开关",["断开","闭合"],0),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],0),C("总开关",["断开","闭合"],0),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],1)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],1),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],0)],
    [C("表的位置",["分流前","L₁ 前","L₂ 前","L₁ 后","汇合后"],1)],
    [C("端点",["A → B","B → C","A → C","B → A"],2)],
    [C("触点",["断开","闭合"],0),R("端电压",1,6,3.1,"V",0.1)],
    [C("故障",["正常","甲内部断路","乙内部断路"],1),R("电源",1,6,3,"V")],
    [R("功率",0,2000,1000,"W",100),R("每次时长",0,24,1,"h",0.1),R("次数",1,14,1,"次")],
    [R("功率",0,1600,800,"W",80),R("每次时长",0,24,2.5,"h",0.1),R("次数",1,14,1,"次")],
    [R("功率",0,120,60,"W",6),R("每次时长",0,24,1,"h",0.1),R("次数",1,14,1,"次")],
    [R("功率",0,2400,1200,"W",120),R("每次时长",0,12,6,"min"),R("次数",1,14,1,"次")],
    [R("功率",0,20,10,"W"),R("每次时长",0,40,20,"s"),R("次数",1,14,1,"次")],
    [R("功率",0,16,8,"W",0.8),R("每次时长",0,40,20,"s"),R("次数",1,14,1,"次")],
    [R("功率",0,600,300,"W",30),R("每次时长",0,40,20,"s"),R("次数",1,14,1,"次")],
    [R("功率",0,100,50,"W",5),R("每次时长",0,24,2,"h",0.1),R("次数",1,14,7,"次")],
    [R("功率",0,1200,600,"W",60),R("每次时长",0,24,0.5,"h",0.1),R("次数",1,14,1,"次")],
    [R("功率",0,4,2,"W",0.2),R("每次时长",0,24,15,"h",0.1),R("次数",1,14,7,"次")],
    [R("功率",0,3,1.5,"W",0.15),R("每次时长",0,120,60,"s"),R("次数",1,14,1,"次")],
    [R("功率",0,40,20,"W",2),R("每次时长",0,24,3,"h",0.1),R("次数",1,14,1,"次")],
    [R("甲时长",0,24,1,"h"),R("乙时长",0,24,20,"h")],
    [R("甲时长",0,24,1,"h"),R("乙时长",0,24,1,"h")],
    [R("输入",12,48,24,"J",2.4),R("有用占比",0,100,75,"%",0.1)],
    [R("燃料放热",120,480,240,"kJ",24),R("有用占比",0,100,30,"%",0.1)],
    [R("电能",30,120,60,"J",6),R("有用占比",0,100,80,"%",0.1)],
    [R("总功",100,400,200,"J",20),R("有用占比",0,100,99.6,"%",0.1)],
    [R("电能",40,160,80,"J",8),R("有用占比",0,100,25,"%",0.1)],
    [R("电能",40,160,80,"J",8),R("有用占比",0,100,90,"%",0.1)],
    [R("水流输入",100,400,200,"J",20),R("有用占比",0,100,75,"%",0.1)],
    [R("输入电能",50,200,100,"J",10),R("有用占比",0,100,25,"%",0.1)],
    [R("总功",50,200,100,"J",10),R("有用占比",0,100,60,"%",0.1)],
    [R("总功",40,160,80,"J",8),R("有用占比",0,100,75,"%",0.1)],
    [R("完成的功",4.8,48,24,"J",2.4),R("工作时长",1,6,3,"s"),R("停顿",0,12,5,"s")],
    [R("完成的功",24,240,120,"J",12),R("工作时长",1,12,6,"s"),R("停顿",0,12,0,"s")],
    [R("完成的功",18,180,90,"J",9),R("工作时长",1,20,10,"s"),R("停顿",0,12,0,"s")],
    [R("力",1,40,30,"N"),R("向右路程",0,6,0,"m"),C("力向",["向右","竖直","向左"],0)],
    [R("力",1,40,5,"N"),R("向右路程",0,6,3,"m"),C("力向",["向右","竖直","向左"],0)],
    [R("力",1,40,18,"N"),R("向右路程",0,6,5,"m"),C("力向",["向右","竖直","向左"],0)],
    [R("车速",1,6,2,"m/s"),R("输出功率",10,60,36,"W")],
    [R("输入功率",10,120,60,"W"),R("机械效率",0,100,80,"%"),R("运行",1,10,3,"s")],
    [R("动力臂",1,8,6,"cm"),R("阻力臂",1,6,3,"cm")],
    [C("模式",["直接拉","定滑轮","单动轮","三段组"],2),R("提升",0,30,8,"cm"),R("重物",2,90,30,"N",2)],
    [C("模式",["直接拉","定滑轮","单动轮","三段组"],1),R("提升",0,30,12,"cm"),R("重物",2,90,40,"N",2)],
    [C("模式",["直接拉","定滑轮","单动轮","三段组"],2),R("提升",0,30,10,"cm"),R("重物",2,90,40,"N",2)],
    [C("模式",["直接拉","定滑轮","单动轮","三段组"],3),R("提升",0,30,9,"cm"),R("重物",2,90,60,"N",2)],
    [C("模式",["直接拉","定滑轮","单动轮","三段组"],2),R("提升",0,30,12,"cm"),R("重物",2,90,60,"N",2)],
    [C("模型",["断开","接通","反接","永磁体"],1),R("线圈匝数",3,14,8,"匝")],
    [C("模型",["断开","接通","反接","永磁体"],0),R("线圈匝数",3,14,8,"匝")],
    [C("模型",["断开","接通","反接","永磁体"],3),R("线圈匝数",3,14,8,"匝")],
    [C("模型",["断开","接通","反接","永磁体"],2),R("线圈匝数",3,14,8,"匝")],
    [R("终点序号",2,5,3),C("起点",["相邻前点","第一点"],0)],
    [R("底盘转角",-90,90,0,"°"),C("测点",["基准","甲","乙"],0)],
    [R("底盘转角",-90,90,0,"°"),C("测点",["基准","甲","乙"],2)],
    [R("温度",20,40,40,"℃"),C("状态",["上限","饱和液质量分数"],0)],
    [R("温度",20,40,30,"℃"),C("状态",["上限","饱和液质量分数"],0)],
    [R("温度",20,40,20,"℃"),C("状态",["上限","饱和液质量分数"],0)],
    [R("温度",20,40,30,"℃"),C("状态",["上限","饱和液质量分数"],1)],
    [R("温度",20,40,25,"℃"),C("状态",["上限","饱和液质量分数"],0)],
    [R("温度",30,50,40,"℃"),C("状态",["上限","饱和液质量分数"],0)],
    [R("初始水量",30,150,60,"g",5),R("蒸发",0,25,20,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,70,"g",5),R("蒸发",0,25,15,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,70,"g",5),R("蒸发",0,25,10,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,100,"g",5),R("蒸发",0,25,10,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,100,"g",5),R("蒸发",0,25,15,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,50,"g",5),R("蒸发",0,25,10,"g"),R("后来补水",0,25,0,"g")],
    [R("初始水量",30,150,80,"g",5),R("蒸发",0,25,20,"g"),R("后来补水",0,25,0,"g")],
    [R("水量",10,150,50,"g",5),R("物质总量",0,80,15,"g"),R("给定溶解度",5,60,30,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,25,"g"),R("给定溶解度",5,60,21,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,32,"g"),R("给定溶解度",5,60,40,"g")],
    [R("水量",10,150,50,"g",5),R("物质总量",0,80,50,"g"),R("给定溶解度",5,60,45,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,35,"g"),R("给定溶解度",5,60,35,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,19,"g"),R("给定溶解度",5,60,30,"g")],
    [R("水量",10,150,95,"g",5),R("物质总量",0,80,5,"g"),R("给定溶解度",5,60,36,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,40,"g"),R("给定溶解度",5,60,36,"g")],
    [R("水量",10,150,100,"g",5),R("物质总量",0,80,35,"g"),R("给定溶解度",5,60,40,"g")],
    [R("水量",10,150,50,"g",5),R("物质总量",0,80,20,"g"),R("给定溶解度",5,60,30,"g")]
  ];
  // Local keys identify the reviewed rows. Each ID is bound explicitly.
  const routes={
    2980: ["science.junior-cell-parts-function","把细胞模型中边界与内部结构对应到功能", 0],
    3068: ["science.microscopy-cell-repeated-boundary","用重复边界识别显微图像中的细胞区域", 0],
    3120: ["science.plant-animal-cell-structure-and-model","比较动植物细胞结构并依据观察制作模型", 1],
    3748: ["science.r882.033","数显微图中的完整细胞，要先看轮廓是否被画面截断", 2],
    3749: ["science.r882.034","细胞模型中的配色可以是说明符号，并非观察到的真实颜色", 3],
    3763: ["science.r882.049","果肉细胞里储存汁液的大空间是液泡", 4],
    1895: ["biology.chloroplast-mitochondrion-energy-roles","按物质和能量去向区分叶绿体与线粒体的主要任务", 5],
    1993: ["biology.factory-analogy-limit","用分工与协作理解细胞像工厂的比方", 6],
    2265: ["biology.north-r358-energy-maps","给叶绿体和线粒体的能量说明配标题", 7],
    2367: ["biology.pep7u-cell-duty-connectors","在细胞分工图中辨别信息与能量转换", 8],
    2392: ["biology.pep7u-matter-energy-columns","分开描述细胞生活所需的物质与能量", 9],
    1838: ["biology.bnu-seven-lower-folio-62","区分呼吸作用的物质变化与释能", 10],
    2107: ["biology.jishao-eight-upper-sunlight-metaphor","把光合作用的比喻还原为物质和能量的说明", 11],
    2111: ["biology.jishao-eight-upper-two-conversions","分别说清光合作用中的物质变化和能量变化", 11],
    2301: ["biology.north-r358-photosynthesis-columns","把光合作用的原料、条件和产物列成不同问题", 12],
    2308: ["biology.north-r358-reaction-arrows","沿光合作用示意图分清消耗和生成", 13],
    2332: ["biology.north-r358-stored-energy","把有机物储能和呼吸释能连成两步", 14],
    2450: ["biology.photosynthesis-inputs-products-energy","按方向配对光合作用的物质输入、输出和能量", 15],
    2459: ["biology.plant-carbon-and-oxygen-systems","用物质流向解释植物参与碳氧平衡", 16],
    2502: ["biology.respiration-matter-energy","分开记录呼吸作用中的物质变化和能量释放", 17],
    2695: ["biology.trace-which-photosynthesis-product-can-support-respiration-in-a-comparison-table","在光合与呼吸对照表中追踪共同的有机物", 18],
    3005: ["science.junior-photosynthesis-matter-and-light","分别标注光合作用中的物质和能量", 19],
    2993: ["science.junior-food-energy-path","追踪光、食物及呼吸之间的能量传递", 20],
    2314: ["biology.north-r358-root-hair-zone","从根尖图找根毛较多的区域", 21],
    2318: ["biology.north-r358-root-to-leaf","在根到叶的运输路线中补出茎", 22],
    2345: ["biology.north-r358-water-direction","核对根毛细胞吸水示意中的比较方向", 23],
    2509: ["biology.root-external-solute-and-water-availability","用水分进出证据说明过量溶质如何妨碍根吸水", 24],
    2510: ["biology.root-hairs-exchange-surface","根据根毛和接触面积解释吸收", 21],
    2511: ["biology.root-respiration-soil","把根细胞呼吸与土壤孔隙中的空气联系起来", 25],
    3008: ["science.junior-plant-water-route","从根毛到气孔追踪水和无机盐的去向", 26],
    3011: ["science.junior-read-plant-organ-tissues","根据根、茎、叶结构追踪植物器官分工", 27],
    1732: ["biology.blood-cell-renewal-from-marrow","用造血过程解释血液成分如何不断更新", 28],
    1733: ["biology.blood-components-structure-roles","按血液成分分辨运输、防御和凝血", 29],
    1808: ["biology.bnu-seven-lower-folio-34","从血液组成图读出两大部分", 30],
    1810: ["biology.bnu-seven-lower-folio-36","辨认红细胞形状和运输作用", 28],
    1811: ["biology.bnu-seven-lower-folio-37","区分白细胞与血小板的主要任务", 31],
    1813: ["biology.bnu-seven-lower-folio-39","区分全血和血液成分的名称", 30],
    1815: ["biology.bnu-seven-lower-folio-40","以心脏为参照判定血管流向", 32],
    1819: ["biology.bnu-seven-lower-folio-44","按连接关系辨认心房和心室", 33],
    1820: ["biology.bnu-seven-lower-folio-45","按瓣膜方向排除倒流路线", 34],
    1823: ["biology.bnu-seven-lower-folio-48","追踪肺循环和体循环的连接点", 35],
    1824: ["biology.bnu-seven-lower-folio-49","分开读血管名称和血中含氧信息", 36],
    1832: ["biology.bnu-seven-lower-folio-56","由返回路径检验循环说法", 37],
    1883: ["biology.cardiovascular-word-scope","从学科名称辨认心脏与血管的共同范围", 38],
    2043: ["biology.harvey-circuit-inference","从循环这一结论辨认血液返回的必要环节", 39],
    2051: ["biology.heart-chambers-valves-directed-flow","按四心腔与瓣膜追踪心内血流", 40],
    2052: ["biology.heart-structure-function-question","分辨心脏结构问题与功能问题", 41],
    2053: ["biology.heart-vessel-flow-direction","以相对心脏的流向区分动脉静脉", 42],
    2675: ["biology.suke-r356-vessels-and-heart","从名称理解心血管一词指向哪些结构", 34],
    3780: ["science.r882.066","房室瓣和动脉瓣分别控制两道单向通路", 43],
    1697: ["biology.airflow-versus-gas-exchange-compartments","分开解释空气进出肺与气体跨肺泡壁", 44],
    1704: ["biology.alveolar-diffusion","用浓度差说明肺泡气体交换方向", 45],
    1845: ["biology.bnu-seven-lower-folio-69","根据浓度差判断氧的扩散方向", 45],
    1847: ["biology.bnu-seven-lower-folio-70","把组织换气与细胞耗氧相连", 46],
    1848: ["biology.bnu-seven-lower-folio-71","按交换两端区分肺通气和肺换气", 47],
    1816: ["biology.bnu-seven-lower-folio-41","比较管壁厚薄和交换任务", 48],
    1817: ["biology.bnu-seven-lower-folio-42","从血流示意区分汇合和分支", 49],
    1828: ["biology.bnu-seven-lower-folio-52","从血管分类图辨认三种名称", 50],
    2710: ["biology.venous-valves-flow-and-backflow","用单向流动证据解释静脉瓣的作用", 51],
    2712: ["biology.vessel-observation-description","区分血管图中的形态信息和血流信息", 52],
    2713: ["biology.vessel-wall-lumen-capillary-exchange","根据管壁、管腔与交换任务比较三类血管", 53],
    869: ["physics.suke9-upper-table-ohms","用不同组的电压电流比复核定值电阻", 54],
    59: ["physics.compare-conductor-resistance-by-isolating-length-area-and-material","分别控制材料、长度和横截面积，比较导体电阻", 55],
    811: ["physics.suke9-upper-cross-section","用粗细和长度解释导线电阻差异", 56],
    81: ["physics.compare-rated-and-actual-power-using-the-device-terminal-values","用实际端电压与实际电流分清额定和实际电功率", 57],
    378: ["physics.measure-resistance-from-paired-meter-readings-and-check-repeatability","用同工况伏安读数求电阻，并分辨异常与变阻", 58],
    429: ["physics.reconcile-a-power-display-and-a-paired-voltage-current-record","把功率表显示与同一时刻的电压电流配对复核", 59],
    757: ["physics.suke9-lower-pair-ui","把同一状态的电压和电流相乘", 60],
    808: ["physics.suke9-upper-controlled-variable","从调光问题辨认电流变化的可能原因", 61],
    837: ["physics.suke9-upper-lamp-resistance","对比灯丝两种发光状态下的电阻", 62],
    126: ["physics.distinguish-component-power-from-total-power-in-two-series-heating-modes","把换挡后一个电阻的功率和全回路功率分开", 63],
    149: ["physics.distinguish-voltage-labels-from-consumption-evidence","区分供电图上的电压标记和用电量记录", 64],
    754: ["physics.suke9-lower-nameplate","区分铭牌上的额定电压和额定功率", 65],
    878: ["physics.suke9-upper-voltage-label","区别电源电压与用电器的额定电压", 66],
    841: ["physics.suke9-upper-mean-resistance","按有效读数组数求电阻平均值", 67],
    46: ["physics.circuit-series-current","判断串联回路各处电流", 68],
    145: ["physics.distinguish-simultaneous-switching-from-connection-topology","区分同时亮灭的现象和串并联结构证据", 69],
    182: ["physics.evaluate-an-electricity-plan-against-two-stated-needs","把模型方案同时对照独立控制和集中关闭两项要求", 70],
    202: ["physics.identify-series-and-parallel-by-shared-endpoints-after-redrawing","改变图形布局后按端点判断串联和并联", 71],
    403: ["physics.predict-lamp-states-from-a-common-switch-and-branch-switches","从公共段与支路段位置预测多个开关的灯态", 72],
    444: ["physics.review-a-household-model-design-with-independent-control-and-fault-isolation","用低压分支模型检验独立控制、公共关闭与故障隔离", 71],
    712: ["physics.suke9-lower-branch","用家庭用电示意图辨认支路的独立性", 73],
    799: ["physics.suke9-upper-box-inference","根据灯的响应排除不符合的连接猜想", 74],
    800: ["physics.suke9-upper-branch-count","数电流路径区分串联与并联", 69],
    804: ["physics.suke9-upper-classroom-lights","从教室分组照明判断支路和开关范围", 75],
    855: ["physics.suke9-upper-separate-control","根据灯的独立工作情况核对支路", 73],
    2884: ["science.draw-diagram-check-electrical-nodes","用连接关系判断不同布线图是否代表同一低压电路", 69],
    199: ["physics.identify-an-ammeters-measured-part-from-its-place-on-the-path","沿所在路径标注电流表读到的是干路还是哪条支路", 76],
    235: ["physics.interpret-voltage-with-the-specified-terminal-pair","把电压读数归到图上实际对应的两个端点", 77],
    209: ["physics.identify-voltage-between-a-pair-of-nodes-without-assuming-current","用两个端点解释电压并区分开路电压与电流", 78],
    357: ["physics.locate-one-open-series-lamp-by-comparing-voltage-drops-in-a-low-voltage-model","串联两灯同时熄灭时用分段电压找出断点", 79],
    105: ["physics.convert-kilowatt-hours-to-joules-by-both-factors","同时换算功率与时间来核对千瓦时和焦耳", 80],
    174: ["physics.electric-energy-power-time","由电功率和使用时间求电能", 81],
    727: ["physics.suke9-lower-electricity-index","从索引中区分电能与电功率的双语条目", 82],
    743: ["physics.suke9-lower-kettle","按加热和保温时段核对总耗电", 83],
    747: ["physics.suke9-lower-map","在概念图中标出电功与电功率的关系", 84],
    756: ["physics.suke9-lower-pace","从单位时间电功辨认电功率", 85],
    760: ["physics.suke9-lower-pure-heat","区分纯电热器的输入功与发热量", 86],
    763: ["physics.suke9-lower-reduce","用家庭行动表估算可以减少的电能消耗", 87],
    779: ["physics.suke9-lower-stages","分段累加不同工作挡位的电功", 88],
    780: ["physics.suke9-lower-standby","把待机功率换成一周的用电量", 89],
    784: ["physics.suke9-lower-unit","从瓦秒关系换算千瓦时与焦耳", 80],
    790: ["physics.suke9-lower-work","按电能转化量说明电流做功", 90],
    929: ["physics.use-the-physics-index-to-locate-definitions-and-compare-units","借索引定位电学概念并回查单位", 91],
    178: ["physics.estimate-negligible-and-material-energy-savings-from-duty-cycle-records","用实际用时和待机占比排序不同节电措施", 92],
    731: ["physics.suke9-lower-estimate","按家电功率估计同时间用电差异", 93],
    744: ["physics.suke9-lower-lighting","按相同照明效果比较照明耗电", 93],
    53: ["physics.classify-useful-total-and-extra-work-from-the-stated-task","根据任务界定有用功、总功和额外功", 94],
    99: ["physics.compute-heat-engine-efficiency-for-the-same-system-and-load","以有效机械功除以同工况燃料能量评估热机效率", 95],
    130: ["physics.distinguish-electric-work-from-resistive-heating-in-a-motor","区分电动机消耗的电能和线圈发热量", 96],
    159: ["physics.eight-lower-reconcile-a-rounded-efficiency-record-with-mechanical-work-limits","核对显示为百分之百的记录和原始机械功", 97],
    728: ["physics.suke9-lower-energy-branch","依据有用输出读取能量分支图", 98],
    739: ["physics.suke9-lower-heating","按电热所起作用给用电器分类", 99],
    746: ["physics.suke9-lower-loop","计算循环图中每轮能量的缺口", 100],
    772: ["physics.suke9-lower-scarcity","解释能量总量不变时仍要节约能源", 101],
    833: ["physics.suke9-upper-index-mechanical","在索引中区分机械功与机械效率", 102],
    839: ["physics.suke9-upper-lifting-purpose","根据提升任务分出有用功和额外功", 103],
    100: ["physics.compute-power-over-a-stated-window-including-pauses","按明确的时间窗口处理瞬时工作与停顿中的平均功率", 104],
    817: ["physics.suke9-upper-duration-boundary","区分移动用时与全程平均功率", 105],
    782: ["physics.suke9-lower-symbols","借单位表分清功的符号与功率的单位", 106],
    882: ["physics.suke9-upper-work-conditions","同时检查有力和沿力方向移动两个条件", 107],
    884: ["physics.suke9-upper-work-unit","把同向力与移动距离换算为焦耳", 108],
    937: ["physics.work-aligned-force","判断某个力是否沿位移做功", 109],
    213: ["physics.infer-a-steady-traction-force-from-mechanical-output-power-and-speed","用同向牵引的机械功率和匀速速度反求牵引力", 110],
    851: ["physics.suke9-upper-quantities-map","用功梳理功率与机械效率的区别", 111],
    2781: ["science.axle-radius-effort-application","比较对同轴的大轮或小轴施力时的用力差异", 112],
    2832: ["science.compare-part-order-handle-input","从手的操作追踪生活工具哪一部位随之运动", 112],
    2902: ["science.engineering-design-process-and-drawing","按工程环节设计提升重物的省力装置", 113],
    2918: ["science.fixed-pulley-force-direction","解释定滑轮如何改变拉力方向", 114],
    3025: ["science.lever-support-effort-load-locate","在常见杠杆器具中定位支点、施力点和负载接触处", 112],
    3026: ["science.lever-types-and-balance","用支点动力点阻力点分析杠杆平衡和省力", 112],
    3084: ["science.moving-pulley-supported-strands","用承重绳段数解释动滑轮为何可以省力", 115],
    3144: ["science.pulley-systems-and-force","比较定滑轮动滑轮和滑轮组的力与方向", 116],
    3314: ["science.trace-evidence-for-tool-effort-and-travel","用承力段和移动路线比较省力代价", 117],
    3355: ["science.wheel-axle-torque","用轮半径和轴半径解释轮轴省力", 112],
    2896: ["science.electromagnet-magnetization-and-strength","制作电磁铁并研究磁极和磁力强弱", 118],
    2897: ["science.electromagnet-switch-temporary","用通断对照检验电磁铁何时具有明显磁性", 119],
    2898: ["science.electromagnet-vs-magnet-and-application","比较电磁铁和永磁铁并分析电能到磁能的应用", 120],
    3213: ["science.separate-current-direction-and-electromagnet-strength-controls","用反接和同条件比较区分磁场方向与强弱", 121],
    3442: ["science.r835-old.028","电磁铁的组成与磁力证据", 118],
    3050: ["science.magnet-poles-strongest-and-named","比较磁铁各处磁性并认识磁极和指向", 122],
    2843: ["science.compass-align-reference-map","用稳定磁针校准地图方向并排查附近干扰", 123],
    2958: ["science.infer-local-field-direction-from-compass-records","用多点小磁针记录画局部磁场方向", 124],
    1076: ["chemistry.beijing9-lower-common-range","在相同温区比较溶解度增量", 125],
    1081: ["chemistry.beijing9-lower-curve-point","比较交点前后两种物质的溶解度", 126],
    1133: ["chemistry.beijing9-lower-read-grid","从溶解度表读出同温数据", 127],
    1226: ["chemistry.compare-saturated-mass-fractions-at-a-solubility-intersection-and-check-sample-status","从溶解度交点比较饱和质量分数并核对样品状态", 128],
    1228: ["chemistry.compare-solubility-changes-over-the-same-temperature-interval","在相同温区比较两种固体的溶解度增量", 126],
    1290: ["chemistry.distinguish-tabulated-solubility-from-a-curve-estimate","分清表中溶解度记录与曲线估读值", 129],
    1557: ["chemistry.plot-solubility-points-from-one-solute-row","把同一溶质的温度和溶解度配成坐标点", 126],
    1568: ["chemistry.read-a-solubility-curve-and-predict-how-much-solid-crystallizes-on-cooling","从溶解度曲线读交点并计算降温析晶量", 130],
    1585: ["chemistry.read-solubility-trends-on-different-vertical-scales","按各图纵轴刻度判断固体溶解度怎样随温度变化", 126],
    1060: ["chemistry.beijing9-lower-balance","从海盐分流图核对盐的质量账", 131],
    1087: ["chemistry.beijing9-lower-field","解释盐田图中晶体与余液并存", 132],
    1142: ["chemistry.beijing9-lower-saltpond","从晒盐图追踪水量和溶液浓度", 133],
    1187: ["chemistry.choose-cooling-or-evaporation-crystallization-by-solubility-change-and-objective","按溶解度随温度的变化和目标选择结晶思路", 134],
    1514: ["chemistry.interpret-solar-salt-production-by-tracking-seawater-crystals-and-mother-liquor","从蒸发、析晶和母液记录解释海盐及海洋资源利用", 135],
    1649: ["chemistry.trace-constant-temperature-evaporation-before-and-after-saturation","按饱和前后两段核算同温蒸发的溶液与晶体", 136],
    1654: ["chemistry.trace-mother-liquor-as-resource","沿海盐流程图找到结晶后的两条物质去向", 137],
    1658: ["chemistry.track-dissolved-and-solid-inventories-across-water-loss-and-redissolution-records","用蒸发和复溶记录分开核算已溶与留存固体", 134],
    1095: ["chemistry.beijing9-lower-hundred-water","把饱和记录折成每百克水的数据", 138],
    1106: ["chemistry.beijing9-lower-limit","区分加入总量和实际溶解量", 139],
    1144: ["chemistry.beijing9-lower-sample-vs-limit","判断给定溶液与饱和上限的距离", 140],
    1315: ["chemistry.hold-temperature-and-solute-fixed-while-separating-solubility-from-capacity-as-water-amount-changes","定温水量变化时区分溶解度与实际溶质量", 141],
    1503: ["chemistry.identify-the-scope-of-a-saturation-label-when-temperature-or-water-mass-is-omitted","核查饱和标签是否遗漏温度或溶剂量", 142],
    1600: ["chemistry.route-a-solution-question-to-the-right-branch-of-a-concept-map","按问题所需信息选择溶液知识图中的分支", 143],
    1601: ["chemistry.salt-dissolved-portion","从食盐水中区分溶剂、溶质和未溶固体", 144],
    1638: ["chemistry.solubility-limit","在指定温度判断溶液是否饱和", 145],
    1640: ["chemistry.solution-unit-question-map","按溶液问题区分溶解限度与浓度资料", 146],
    1672: ["chemistry.use-solid-solubility-per-100-grams-of-solvent-to-find-an-upper-mass","把固体溶解度换算成给定水量的最大溶质量", 147],
  };
  const navy='#163850',slate='#4c6d7e',pale='#eaf3f5',ice='#d9edf7',fog='#f4f8f9',aqua='#53c7c0',
    sea='#6aa6ce',muted='#b4cdd2',grass='#b3d884',pine='#387145',leaf='#629f40',lemon='#eef3b7',
    plum='#724987',lilac='#e6ddf5',rose='#fbe2de',blood='#bd3741',berry='#912a43',tan='#dda641',sand='#ffe3af';
  const fmt=(a,k=3)=>String(+a.toFixed(k)).replace('-','−');
  const by=(xs,fn)=>xs.map(fn).join(''),ary=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),clamp=(x,a,h)=>Math.max(a,Math.min(h,x));
  const mag=x=>x>0?'＋'+fmt(x):fmt(x);
  const e=(x,y,u,v,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const group=(body,props)=>'<g '+props+'>'+body+'</g>',dim=(s,v)=>group(s,'opacity="'+v+'"');
  const clip=(x,y,w,h,body)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" overflow="hidden">'+body+'</svg>';
  const frame=(c=pale)=>b(0,0,360,200,c,0);
  const text=(x,y,s,w=335,c=ink,size=14)=>t(x,y,String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),c,
    Math.min(size,w/Math.max(1,[...String(s)].reduce((m,q)=>m+(q.charCodeAt(0)>255?1:.61),0))));
  const tag=(x,y,s,w=104,c=navy,f=paper,size=14)=>b(x-w/2,y-13,w,26,c,8)+text(x,y+5,s,w-8,f,size);
  const spot=(x,y,c,q=6)=>d(x,y+1,q,'#17334144')+d(x,y,q,c,paper,1.2)+d(x-q*.25,y-q*.27,q*.25,'#ffffff88');
  const arrow=(x,y,u,v,c=jade,w=2.7)=>Math.hypot(x-u,y-v)<.001?d(x,y,w,c):l(x,y,u,v,c,w)+at(u,v,p('M1 0L-8 -4L-8 4Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const poly=(a,c,w=2.4,dash='')=>by(a.slice(1),([x,y],j)=>l(a[j][0],a[j][1],x,y,c,w,dash));
  const track=(path,pct,colour=gold)=>{
    const lengths=path.slice(1).map(([x,y],j)=>Math.hypot(x-path[j][0],y-path[j][1]));
    let left=pct*lengths.reduce((a,b)=>a+b,0);
    for(let j=0;j<lengths.length;j++){
      const [x,y]=path[j],[u,v]=path[j+1];
      if(left<=lengths[j])return group(spot(x+(u-x)*left/(lengths[j]||1),y+(v-y)*left/(lengths[j]||1),colour,6),'pointer-events="none"');
      left-=lengths[j];
    }
    return '';
  };
  const panel=(x,y,w,s,v,c=navy)=>b(x,y+2,w,53,'#16385015',8)+b(x,y,w,53,paper,8)+text(x+w/2,y+17,s,w-8,slate,13)+text(x+w/2,y+40,v,w-9,c,17);
  const target=(x,y,q=16)=>group(d(x,y,q,'none',paper,4)+d(x,y,q,'none',ochre,2)+r(4,i=>at(x,y,l(q-3,0,q+5,0,ochre,2),1,i*90)),'pointer-events="none"');
  const pin=(x,y,s,c=navy)=>d(x,y,13,c,paper,1.4)+text(x,y+5,s,23,paper,14);
  const bar=(x,y,w,h,c)=>b(x,y,w,h,c,Math.min(w/2,h/2,4));
  const rail=(i,v,lo,hi,y=176,x=23,w=314)=>{
    const unit=w/(hi-lo),end=x+unit*(v-lo);
    return l(x,y,x+w,y,muted,5)+l(x,y,end,y,jade,5)+grip(end,y,i,unit);
  };
  const tabs=(i,k,ls,y=176,x=7,w=346)=>by(ls,(s,j)=>tap(i,j,at(x+(j+.5)*w/ls.length,y,
    tag(0,0,s,w/ls.length-5,k===j?gold:paper,ink)+(j===k?l(-11,11,11,11,ochre,2):''))));
  const choice=(i,k,s,x,y,w=115)=>tap(i,1-k,tag(x,y,s,w,navy,paper));
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="inq'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#inq'+i+q+')';
  function add(i,title,prompt,extra,draw,prepare){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    if(prepare)prepare(controls);
    lab(id,title||goal,'inquiry892-'+id,prompt,controls,'核对原理',raw=>{
      const values=controls.map((a,j)=>+(raw[j]??a.start).toFixed(6));
      return draw(...values);
    });
  }


  // The cell drawings use false colour. The whole specimen and the enlarged
  // organelle are different scales. They are not instructions for preparation.
  const palette=i=>defs(i,[['wall','#efffd9','#7bab5d'],['sap','#ebffff','#71c5c4'],['purple','#fff5fa','#bb73a5'],
    ['nuc','#f6dffd','#7950a1'],['bag','#fff7de','#e89451'],['green','#defd88','#439457'],['disc','#ffafa0','#b11e35'],
    ['soft','#fffbec','#f0bfae'],['shade','#fcffff','#b1d8e4']]);
  const granules=(w,h,num,c)=>r(num,j=>d((j*17.1)%w-w/2,(j*31.3)%h-h/2,.5+j%4*.36,c));
  const nu=(i,x,y,s=1)=>at(x,y,
    d(1,2,36,'#20343636')+d(0,0,36,paint(i,'nuc'),plum,1.5)+d(0,0,32,'none',lilac,1.7)+
    r(11,j=>at(0,0,b(-2,-37,4,6,lilac,2,plum,.7),1,j*32.73))+
    p('M-18 17Q-33 6 -21 -9T1 -13Q14 -27 20 -11T12 0Q-19 -11 -12 9Q-6 23 12 18','none',plum,2)+
    d(8,5,10,plum,'#fbdfec',1.4)+d(6,1,3,lilac)+granules(37,38,12,'#68447877'),s);
  const chl=(i,x,y,s=1,rot=0)=>at(x,y,
    e(1,1,51,29,'#143d262b')+e(0,0,50,28,paint(i,'green'),pine,2.3)+e(0,0,46,24,'none',lemon,1)+
    p('M-40 1Q-22 -8 2 3T42 4','none',pine,2)+
    r(4,j=>at(-30+20*j,j%2?3:-3,r(4,k=>b(-7,k*4-8,15,4,pine,1.8,grass,.65))))+
    e(-14,-16,6,3,'#f6ffd6b0'),s,rot);
  const mito=(i,x,y,s=1,rot=0)=>at(x,y,
    p('M-47 2C-45 -28 10 -37 38 -18C66 -1 39 27 20 20Q5 14 -17 22C-34 30 -51 21 -47 2Z',paint(i,'bag'),ochre,2.4)+
    p('M-43 2Q-42 -8 -31 -12C-24 -15 -35 12 -28 14C-22 16 -26 -15 -17 -18C-10 -21 -20 4 -12 6C-6 8 -7 -24 1 -23C8 -22 1 3 10 5C20 7 9 -22 18 -19C26 -18 19 -3 29 1Q38 4 32 -14Q50 -6 43 8T16 14Q3 10 -16 16T-43 2Z',ivory,coral,2),s,rot);
  const sap=(i,x,y,red=false,s=1)=>at(x,y,p('M-43 -28C-33 -49 -6 -32 13 -38Q47 -43 48 -12L46 18Q43 43 13 37L-20 38Q-55 35 -43 11Z',paint(i,red?'purple':'sap'),red?berry:jade,1.7)+
    e(-24,-23,10,4,'#ffffff7d')+granules(68,52,red?18:4,red?'#92295a99':'#23739162'),s);
  const ret=(x,y,i,n,z,curr,size=13)=>tap(i,n,d(x,y,Math.max(17,size),'transparent')+(curr===n?target(x,y,size):d(x,y,4,gold,navy,1)));
  const lens=(i,art,label,x=270,y=69,radius=58)=>at(x,y,d(1,3,radius+4,'#1d334124')+d(0,0,radius+3,navy)+
    d(0,0,radius,paint(i,'shade'),paper,2)+r(24,j=>at(0,0,l(radius-6,0,radius-2,0,sea,1),1,j*15))+art+
    tag(0,radius+13,label,156,navy,paper));
  const edge=(kind,level=1)=>by([0,1,2],j=>{
    const w=[22,6,48][j],x=[-40,-18,-12][j];
    return b(x,-34,w,68,[grass,teal,sand][j],2)+(j===kind?r(6,q=>d(x+w/2,-25+q*10,2.7,[pine,sky,ochre][j])):'');
  })+l([-29,-15,11][kind],-37,[-29,-15,11][kind],-45,navy,2*level);
  const shapeAnimal='M-78 -9Q-76 -53 -43 -48C-23 -67 -3 -48 21 -48Q73 -49 76 -14Q87 38 51 51Q21 61 3 55Q-21 64 -56 42Q-87 23 -78 -9Z';
  function specimen(i,kind=0,mode=0){
    const isPlant=kind!==1;
    return palette(i)+at(100,78,
      (isPlant?b(-88,-64,176,128,mode===2?paper:paint(i,'wall'),20,pine,3)+b(-78,-55,156,110,mode===2?paper:lemon,15,jade,3):
        p(shapeAnimal,paint(i,'soft'),teal,3))+granules(133,87,54,'#53887566')+
      (isPlant?sap(i,8,2,kind===3||mode===1,.97):'')+
      nu(i,isPlant?-49:-16,8,.48)+mito(i,37,40,.42,-9)+mito(i,-51,-31,.4,-24)+
      (kind===0?chl(i,44,-38,.45,23)+chl(i,-37,40,.41,2)+chl(i,66,11,.36,84):''),.97);
  }
  // Five independently selectable columns. The inset is a drawing of the
  // selected cell, not an assertion that each structure is optically resolved.
  for(const i of [2980,3068,3120]){
    const goals={
      2980:['找边界，再看内部','把取景框移到一列，点开右侧圆窗。哪些结构区分内外，哪一处保存主要遗传信息？'],
      3068:['重复轮廓还是气泡','移动取景列，再加入气泡。追踪下方连续的细胞壁，圆环经过几个相邻细胞？'],
      3120:['给两种细胞搭模型','在相同观察列切换植物与动物。先找细胞膜，打开细胞核标记，比较两图外缘。']
    }[i];
    add(i,...goals,[C('圆窗',['整细胞','边界剖面','核内示意'],i===2980?2:0),
        i===3068?R('气泡中心列',2,4,3):i===3120?C('比较层',['单一样本','两种样本']):C('边界标记',['最外层','细胞膜'])],(kind,v,h,z,u)=>{
      const animal=kind===1,x=22+(v-1)*36,compare=i===3120&&u,mark=i===2980&&u,artifact=i===3068?u:3;
      const focus=kind===2&&Math.abs(v-artifact)<=1;
      const local=compare&&v>=4?!animal:animal;
      const hint=i===3068?'气泡预设第 '+artifact+' 列，'+(kind===2?focus?'沿当前列看得到圆环。':'当前列没有圆环。':'选“加入气泡”再比较。'):
        compare?'右侧两列为另一种样本。':i===3120?'视野显示相同样本。':mark?'加粗细胞膜。':'加粗外缘。';
      const scene=r(15,j=>at(22+j%5*36,30+47*Math.floor(j/5),
        (compare&&j%5>=3?!animal:animal)?e(0,0,16,20,paint(i,'soft'),teal,mark?3:1.6):b(-17,-22,34,44,lemon,5,pine,mark ? .7 : 1.7)+b(-13,-18,26,36,paint(i,'sap'),4,jade,mark?2.9:1)+
        d(-10,j%2?-7:7,1,pine)))+
        (h?r(15,j=>{const a=compare&&j%5>=3?!animal:animal;return nu(i,22+j%5*36+(a?0:-10),30+47*Math.floor(j/5)+(a?0:j%2?-7:7),.15)}):'');
      const detail=z===2?nu(i,0,0,1.18):z===1?local?b(-19,-28,57,55,sand,6)+l(-19,-33,-19,33,teal,6)+target(-19,0,13):edge(mark?1:0):local?
        e(0,0,43,38,paint(i,'soft'),teal,3)+(h?nu(i,4,-3,.56):''):
        b(-43,-36,86,72,lemon,9,pine,3)+b(-38,-31,76,62,'none',7,teal,2)+sap(i,9,0,false,.48)+(h?nu(i,-23,5,.31):'');
      return [frame()+palette(i)+scene+(i===3068?l(22+36*(artifact-1),3,22+36*(artifact-1),13,ochre,4):'')+
        (kind===2?at(22+36*(artifact-1),84,d(0,0,32,'#ffffff48',slate,3)+d(0,0,28,'none',paper,3)+e(-13,-16,8,4,paper)):'' )+
        r(5,j=>tap(1,j+1,b(5+36*j,6,34,141,'transparent',5)))+
        drag(1,b(x-17,8,34,138,'#ffe14d18',5,ochre,2.5),36)+
        tap(3,(z+1)%3,lens(i,detail,[local?'动物细胞':'植物表皮细胞',local?'外侧 · 细胞膜':mark?'壁内 · 细胞膜':'细胞壁在外侧','细胞核 · 结构图'][z],274,67,57))+
        rail(1,v,1,5,176,22,144)+choice(2,h,h?'隐藏核标记':'加核标记',270,176,150),
        hint+(local?'动物细胞':'植物表皮')+(kind===2?' · 加气泡':'')+'，第 '+v+' 列有 3 个细胞。左侧'+(h?'标出细胞核':'侧重边界')+'，右窗看'+['整体','外缘','核内'][z]+'。',
        [local?'动物细胞没有植物细胞壁，细胞膜界定内外并控制物质进出。细胞核保存主要遗传信息。':'外侧的壁提供支持和保护。细胞膜紧贴壁内，控制物质进出。细胞核保存主要遗传信息。简图将它们分色放大。',kind===2?'气泡圆环可跨过相邻细胞，不能据此再计一个细胞。':'加入气泡后比较圆环下方的轮廓。','植物与动物的示例都有细胞膜、细胞质和细胞核。绘制模型时，不能把未标记当作不存在。'][i===2980?0:i===3068?1:2]];
    });
  }
  add(3748,'完整轮廓和边缘片段','左右移窗，看看同一列细胞何时被截断。切换标记范围，再改变观察窗宽度。',[R('窗宽',120,180,158,'格',2)],(k,j,w)=>{
    let full=0,edgeCount=0;
    const field=clip(0,0,w,137,r(7,i=>{
      const x=39*i-10*k+4,end=x+37;
      if(x>=w||end<=0)return '';
      const whole=x>=0&&end<=w;
      if(whole)full+=3;else edgeCount+=3;
      return r(3,q=>at(x,3+q*44,b(0,0,37,42,whole!==!!j?lemon:paper,4,pine,1.6)+nu(3748,12,19,.19)+(whole!==!!j?d(27,32,4,ochre):'')));
    }));
    return [frame()+palette(3748)+b(8,7,189,145,navy,8)+at(12,11,field)+grip(12+w,77,2,1)+
      panel(208,14,144,'完整轮廓',full,j?slate:jade)+panel(208,84,144,'边缘片段',edgeCount,j?ochre:slate)+rail(0,k,0,4,177,28,133)+
      choice(1,j,j?'查完整':'查边缘',272,176,138),
      '窗宽 '+w+' 格，左边界移动 '+10*k+' 格。完整 '+full+' 个，边缘 '+edgeCount+' 片。标记的是'+(j?'边缘片段。':'完整细胞。'),
      '先沿四边看轮廓有没有截断，再按列数。即使某片段能看到核，按本题的完整轮廓规则仍不计入。'];
  });
  add(3749,'同一细胞换色板','点图中圆点选核或液泡，保持选区，切换色板。哪一种证据在移去配色后仍成立？',[R('局部放大',70,110,93,'%')],(k,n,z)=>{
    const label=n?'液泡':'细胞核',q=z/100;
    const part=k===2?(n?e(0,0,42*q,33*q,paper,slate,2):d(0,0,35*q,paper,slate,2)):n?sap(3749,0,0,k===1,.88*q):nu(3749,0,0,1.08*q);
    return [frame()+(k===2?palette(3749)+b(14,16,172,124,paper,19,slate,3)+d(52,86,17,paper,slate,2)+e(108,80,44,35,paper,slate,2):specimen(3749,2,k))+ret(52,86,1,0,0,n)+ret(108,80,1,1,0,n,22)+
      tap(1,1-n,lens(3749,part,label+(k===2?'轮廓':'示意')))+rail(2,z,70,110,176,20,140)+tabs(0,k,['甲','乙','线图'],176,176,180),
      ['甲色板','乙色板','轮廓比较'][k]+'，追踪'+label+'，局部显示 '+z+'%。'+(n?'大空间在中部。':'较小的核靠近一侧。'),
      '保留的位置、相对大小和轮廓比颜色可靠。教材模型可以用颜色区分结构，不能仅凭示意色判断实际颜色。'];
  });
  add(3763,'果肉细胞的汁液在哪里','点果肉细胞的内部和边界打开局部。拖开两道边界，找出细胞质与储液区的相对位置。',[R('示意分层',0,8,3,'格'),C('液泡色素',['有色示例','无色示例'])],(n,j,k)=>{
    const i=3763,c=['液泡','细胞质','细胞壁'][n];
    const inset=[sap(i,0,0,!k,.87)+granules(52,43,16,'#ffffff77'),b(-33,-27,66,54,lemon,8)+mito(i,4,-3,.66,-18)+granules(45,45,14,ochre),edge(0)][n];
    return [frame()+palette(i)+at(99,76,b(-80-j,-57-j,160+2*j,114+2*j,grass,18,pine,3)+
      b(-74,-51,148,102,lemon,14,jade,2.5)+granules(121,75,31,'#68894988')+nu(i,-50,9,.4)+sap(i,11,-1,!k,.84-j*.024)+mito(i,32,38,.41,-12))+
      ret(110,72,0,0,0,n,21)+ret(125,117,0,1,0,n)+ret(20-j,52,0,2,0,n,11)+tap(0,(n+1)%3,lens(i,inset,c+' · 局部'))+
      rail(1,j,0,8,176,20,137)+choice(2,k,k?'换有色示例':'去掉色素',270,176,148),
      c+'，分层示意 '+j+' 格，'+(k?'无色':'有色')+'细胞液。'+['内部有细胞液。','包围液泡，含有其他结构。','包在细胞膜外侧。'][n],
      '成熟果肉细胞的大液泡储存细胞液。某些果实的水溶性色素可在其中。拉开的间距只帮助辨认层次。'];
  });
  const orgNames=['叶绿体','线粒体','细胞核'];
  const organ=(i,n,x,y,z=1)=>[()=>chl(i,x,y,z,-16),()=>mito(i,x,y,z,18),()=>nu(i,x,y,z)][n]();
  const orgTags=(j,k)=>ret(142,42,j,0,0,k,18)+ret(136,116,j,1,0,k,17)+ret(52,85,j,2,0,k,18)+
    tap(j,0,d(64,117,18,'transparent')+d(164,89,16,'transparent'))+tap(j,1,d(50,48,18,'transparent'));
  const lightRay=(x,y,h)=>at(x,y,h?d(0,0,11,navy)+d(5,-3,9,pale):d(0,0,10,gold,ochre)+r(8,i=>at(0,0,l(12,0,17,0,ochre,2),1,i*45)));
  const traces=[
    ['光照提供能量','叶绿体内进行光合作用','有机物中储存化学能'],
    ['有机物含化学能','线粒体是有氧呼吸的主要场所','释放能量供利用，部分散失'],
    ['细胞核内有遗传物质','核内遗传信息参与调控','影响细胞的结构与功能']
  ];
  for(const [i,title,prompt,lesson] of [
    [1895,'点开储能与释能的部位','在叶肉细胞上分别点开叶绿体和线粒体。跟踪到最后一段，再切换光照。','叶绿体利用光能制造有机物，线粒体参与有氧呼吸。二者作用不同。'],
    [1993,'“工厂”里谁在协作','点开图中三个部位，再切换光照。哪一条路线说明信息，哪两条涉及能量转换？','把各结构比作部门只说明分工。能量转换和遗传信息不能混作一种作用。'],
    [2265,'给局部图配一个标题','先查看路线终点，分别追溯到叶绿体和线粒体。哪一处适合用“释能”来描述？','标题用“储存化学能”和“释放能量”分别概括两个过程，不能只写“制造能量”。'],
    [2367,'遗传信息和能量分开追','先点带圆形边界的细胞核，再点具有折叠内膜的线粒体。比较两条路线的内容。','细胞核保存主要遗传信息。线粒体参与把有机物的化学能转为生命活动可利用的形式。'],
    [2392,'生活所需物质和能量','先追有氧呼吸的来源，再将追踪点送到光合作用的末端，看看有机物联系了什么。','有机物既是物质，也含化学能。细胞呼吸释放能量，绝非把物质直接变成能量。']
  ])add(i,title,prompt,[R('局部放大',65,106,91,'%')],(k,n,h,z)=>{
    const blocked=!k&&h,q=z/100;
    const note=blocked?'缺光，光合作用不能持续':traces[k][n-1];
    const part=organ(i,k,0,-2,q);
    const trace=at(0,39,l(-29,0,29,0,muted,2)+r(3,m=>d(-29+29*m,0,m===n-1?5.5:3,m===n-1?(blocked?coral:jade):slate,paper,1))+
      (blocked?l(-8,-8,8,8,blood,2.5):''));
    return [frame()+specimen(i)+orgTags(0,k)+lightRay(201,22,h)+
      tap(0,(k+1)%3,lens(i,part+trace,orgNames[k]+' · '+['来源','部位','去向'][n-1]))+
      rail(1,n,1,3,176,21,143)+choice(2,h,h?'打开光照':'移去光照',272,176,143),
      orgNames[k]+'的局部放大 '+z+'%，'+(h?'无光':'有光')+'，第 '+n+' 站。'+note+'。',
      lesson+' '+(blocked?'已有的有机物和氧供应充分时，细胞仍可能进行有氧呼吸。':traces[k].join(' → ')+'。')+'图中形状与配色是示意。'];
  });


  // The gas exchange model is a relative classroom ledger. Molecular icons
  // identify a substance; they do not count coefficients in an equation.
  const substance=['二氧化碳','水','氧气','有机物','能量'];
  const particle=(n,x,y,z=1)=>at(x,y,[
    spot(-9,0,blood,5)+spot(9,0,blood,5)+spot(0,0,slate,6),
    spot(0,-1,blue,7)+spot(-6,5,sky,4)+spot(6,5,sky,4),
    spot(-5,0,blood,6)+spot(5,0,blood,6),
    p('M-10 0L-5 -9H5L10 0L5 9H-5Z',sand,ochre,2)+d(-1,0,3,gold),
    p('M5 -12L-10 1H-2L-6 12L10 -2H2Z',gold,ochre,1.5)
  ][n],z);
  const leafArt=(x,y,z=1,rot=0)=>at(x,y,p('M-42 4Q-20 -42 44 -9Q18 39 -42 4Z',grass,pine,1.5)+
    p('M-42 4Q19 13 44 -9Q18 39 -42 4Z','#599449')+l(-48,5,35,-8,pine,2)+r(6,j=>at(-28+9*j,2-j*1.4,l(0,0,6,-10,pine,1)+l(0,0,8,8,pine,1))),z,rot);
  for(const [i,title,prompt,note] of [
    [1838,'有氧呼吸的输入和输出','跟着两种原料走向线粒体，再选能量。水和能量能写在同一类物质里吗？','氧气与有机物是这里的反应原料。释放能量描述变化，不是往产物中添一种物质。'],
    [2107,'绿叶的“车间”靠什么','点图中的光能和水。追踪它们经过的部位，比较末端去向。','光能是条件和能量来源。二氧化碳和水是物质原料。'],
    [2111,'物质和能量各走哪条线','找到叶绿体。点选有机物，再点能量，观察储存化学能的物质。','制造有机物是物质变化，光能转为化学能是能量变化。'],
    [2301,'谁提供原料，谁提供能量','在叶绿体图中切换水、氧气和光能。哪条折线特别标出能量方向？','把光照当作原料就混淆了条件和物质。'],
    [2308,'箭头朝里还是朝外','先选氧气，再选二氧化碳。沿着箭头看两者在光合作用中的方向。','光合作用利用二氧化碳，生成氧气。不能用两种气体在纸面上的先后判断方向。'],
    [2332,'有机物怎样联系两个过程','保留有机物标记，切换光合作用和有氧呼吸，比较箭头方向。','光合作用制造有机物并储存能量。分解有机物的过程可以释放能量。'],
    [2450,'叶绿体内外的两类变化','从二氧化碳开始，追踪一项原料、一项产物和一种能量变化。','原料与产物都属于物质，能量转换另外说明。'],
    [2459,'一片叶上的两组气体箭头','选择氧气，先观察叶绿体，再换到线粒体。它在两种过程中起同一种作用吗？','植物自身也要呼吸。两个过程的气体方向相反，净交换还要比较速率。'],
    [2502,'水与能量的去向','沿有氧呼吸追踪水和能量。哪一个属于物质产物？','水与二氧化碳是物质产物。释放的能量部分供生命活动利用，部分散失。'],
    [2695,'同一份有机物的两种角色','把游标移到有机物一端，保持标记不动，切换两种过程。','有机物可以是光合作用的产物，也是呼吸作用消耗的物质。']
  ])add(i,title,prompt,[R('沿箭头',0,6,3,'格')],(n,h,v)=>{
    const energy=n===4,input=energy?!h:(n<2)!==!!h;
    const end=energy?h?'释放并利用':'吸收并储存':input?'原料':'产物',pos=(input?v:6-v)/6;
    const layout=[[66,29],[66,97],[292,29],[292,97],[180,128]];
    const [sx,sy]=layout[n],dx=180-sx,dy=62-sy,x=sx+dx*.4,y=sy+dy*.4,u=sx+dx*.86,q=sy+dy*.86;
    return [frame()+palette(i)+d(180,62,49,paper,muted,2)+organ(i,h,180,62,.82)+
      by(layout,([x,y],j)=>tap(0,j,at(x,y,tag(0,0,j===4?(h?'能量释放':'光能'):substance[j],j===4?114:104,n===j?gold:paper,ink)+
        (n===j?l(-29,10,29,10,ochre,2):''))))+
      (input?arrow(x,y,u,q,energy?ochre:jade):arrow(u,q,x,y,energy?ochre:jade))+
      particle(n,x+(u-x)*pos,y+(q-y)*pos,1.12)+rail(2,v,0,6,176,21,153)+choice(1,h,h?'看光合作用':'看有氧呼吸',274,176,146),
      (h?'有氧呼吸':'光合作用')+' · '+substance[n]+' · '+end+'，示踪第 '+v+' 格。'+(energy?h?'有机物中的化学能释放。':'部分光能转为化学能。':input?'箭头指向过程中心。':'箭头从过程中心向外。'),
      note+' 图标只标记类别，线粒体是有氧呼吸的主要场所，箭头概括整个过程。'];
  });
  add(3005,'两类气体与能量去向','改变同一时段的两份记录。净气体交换为零时，叶绿体和线粒体都停下了吗？',[],(a,h,k)=>{
    const v=(a-h)*(k?-1:1),g=k?'氧气':'二氧化碳';
    return [frame()+palette(3005)+lightRay(30,28,0)+leafArt(78,77,1.23,-24)+
      chl(3005,177,38,.62,-12)+mito(3005,177,108,.57,15)+
      drag(0,bar(225,27,5.6*a,18,leaf)+spot(225+5.6*a,36,gold,9),5.6)+
      drag(1,bar(225,99,5.6*h,18,orange)+spot(225+5.6*h,108,gold,9),5.6)+
      text(275,65,'形成 '+a+' 份')+text(275,137,'消耗 '+h+' 份')+
      (v?arrow(65+(v>0?-35:35),136,65+(v>0?35:-35),136,v>0?jade:coral,2+Math.abs(v)*.27):d(65,136,8,muted))+
      tabs(2,k,['二氧化碳','氧气']),
      '按相对份数一一对应估算，光合 '+a+'，呼吸 '+h+'。'+g+(v?'净'+(v>0?'流入 ':'流出 ')+Math.abs(v)+' 份。':'净交换为零。'),
      '有机物净变化为 '+a+' − '+h+' ＝ '+fmt(a-h)+' 份。光能进入光合过程并转为化学能。净值为零也可能两个过程同时发生。'];
  });
  add(2993,'沿食物追踪能量','先给光能分配去向，再切换到食物支持运动的一段。哪一部分没有成为指定输出？',[],(k,n)=>{
    return [frame()+palette(2993)+(k?particle(3,36,56,1.9):lightRay(36,56,0))+arrow(63,56,114,56,ochre,7)+
      organ(2993,k,163,56,.77)+
      (n?arrow(219,50,282,30,teal,1+n*.12):'')+(!k?leafArt(314,30,.61):person(316,49,blue,1))+
      (100-n?arrow(219,66,282,93,orange,1+(100-n)*.12):'')+text(318,100,'其他',67)+
      tag(180,132,'主输出 '+n+' · 其他 '+(100-n),250)+rail(1,n,0,100),
      (k?'食物中的化学能 → 支持运动':'光能 → 有机物中的化学能')+'。假定输入 100 份，主输出 '+n+' 份。',
      '光合作用储存化学能。动物利用食物，呼吸释放的能量部分供运动。每段都要把其余 '+(100-n)+' 份列回总量。比例是练习假设。'];
  });

  const rootHair=(x,y,z=1,a=0)=>at(x,y,
    p('M-9 -39H25Q39 -39 40 -24L42 -9Q97 -8 104 -15Q116 -19 113 -8Q105 7 42 7L40 25Q38 40 18 40H-9Z',lemon,pine,3)+
    p('M-6 -36H23Q35 -36 36 -21L38 -5Q99 -4 110 -12Q96 4 38 3L36 19Q35 36 18 36H-6Z','none',jade,2)+
    e(13,0,15,29,sky,teal)+e(28,-21,5,7,plum),z,a);
  const rootTips=(n,h)=>at(77,9,
    p('M-27 0Q-29 106 -12 136Q0 156 12 136Q29 106 27 0',lemon,pine,2)+
    r(4,i=>l(-24+i*15,0,-15+i*10,116,teal,1))+
    by([18,38,58,79,98,105,112,119],(v,j)=>l(-25+j,v,25-j,v,pine,1))+
    (!h?r(4,j=>r(2,k=>at(22*(k?1:-1),8+j*14,p('M0 0q19 -7 35 -1t12 8','none',pine,2.5),1,k?0:180))):'')+
    p('M-17 120Q0 143 17 120Q0 174 -17 120',tan,ochre)+
    by([135,108,76,25],(v,j)=>ret(0,v,0,j,0,n,j===3?21:13)));
  for(const i of [2314,2510])add(i,i===2314?'移动根尖观察窗':'数一数根毛带来的接触边界',i===2314?'从尖端往上点看四个区域，找到长出细毛的一段。':'选中成熟区，比较保留与隐藏根毛两幅图的接触边界。',[R('观察倍幅',70,106,89,'%')],(n,h,v)=>{
    const name=['根冠','分生区','伸长区','成熟区'][n],part=n===3&&!h?rootHair(-36,0,.73):
      r(n===1?16:n===2?3:6,j=>at(n===1?-24+j%4*16:-22+j%3*22,n===1?-24+Math.floor(j/4)*16:n===2?0:-16+Math.floor(j/3)*29,
        b(n===1?-7:-10,n===1?-7:n===2?-34:-14,n===1?14:20,n===1?14:n===2?68:27,n===0?sand:lemon,3,pine)+d(0,0,3,plum)));
    return [frame()+palette(i)+rootTips(n,h)+lens(i,at(0,0,part,v/100),name+'局部',263,67,57)+
      choice(1,h,h?'显示根毛':'隐藏根毛',86,177,138)+rail(2,v,70,106,176,186,150),
      name+' · '+(h?'根毛层已隐藏':'根毛层可见')+'，窗口 '+v+'%。'+['靠近最尖端。','细胞小而密。','细胞向长轴方向伸长。','通常生有较多根毛。'][n],
      '根冠保护内部。根毛主要位于成熟区，是表皮细胞伸出的部分，能扩大与土壤接触的面积。隐藏图层只帮助比较。'];
  });
  for(const i of [2345,2509])add(i,i===2345?'根毛内外的水流':'外侧溶质过多会怎样','分别拖动两侧的相对值。只比较等压下同种、不易透膜的溶质，观察水的净移动。',[C('观察',['交换','净方向'])],(a,h,k)=>{
    const dx=h-a;
    return [frame()+palette(i)+b(6,4,348,147,ice,12)+rootHair(44,78,1.85)+
      tag(77,23,'内 '+h,110)+tag(283,23,'外 '+a,110)+
      r(h,j=>d(55+j%3*13,60+13*Math.floor(j/3),4,plum))+r(a,j=>d(293+j%3*14,60+13*Math.floor(j/3),4,slate))+
      (!k?arrow(202,57,202,98,teal)+arrow(230,98,230,57,teal):'')+
      (dx?arrow(250+(dx>0?30:-30),75,250+(dx>0?-30:30),75,navy,2+Math.abs(dx)):d(250,75,7,gold))+
      rail(1,h,1,9,176,20,133)+rail(0,a,1,9,176,207,133),
      (k?'净方向':'交换示意')+'。外侧 '+a+'，细胞液 '+h+'。'+(dx===0?'没有水的净移动。':dx>0?'水趋向进入根毛细胞。':'水趋向离开根毛细胞。'),
      '只讨论其他条件相同的简化模型，深色箭头表示净趋势，粗细不代表流量。内外相等时水分子仍可双向移动。'];
  });
  const sprout=(n,i,u,dye=blue)=>at(90,90,b(-84,13,169,54,sand,11)+r(30,j=>e(-71+(j*29)%145,21+j*17%37,2.5,1.8,tan))+
    p('M0 55L0 -52M0 -26Q34 -50 65 -36M0 -5Q-25 -32 -58 -28','none',pine,8)+
    r(4,j=>at(0,22+8*j,p('M0 0q16 -6 34 10M0 0q-14 2 -34 12','none',ochre,3)))+
    leafArt(39,-44,.89,-17)+leafArt(-43,-22,.8,32)+
    (i===null?'':ret(0,42,i,0,0,n)+ret(0,-5,i,1,0,n)+ret(40,-42,i,2,0,n))+spot(u>6?(u-6)*11:0,52-u*10,dye,6));
  const plantZoom=(i,n,air=false,wet=false,organic=false)=>lens(i,n===0?(air?
      (wet?e(0,0,38,36,ice,blue)+particle(1,13,0,.75):particle(2,12,0))+
      r(6,j=>d(-25+j%3*21,-23+Math.floor(j/3)*42,11,tan))+particle(2,-12,0,wet ? .46 : .87):rootHair(-38,0,.71)):
    n===1?r(3,j=>at(-21+21*j,0,b(-9,-39,18,78,j===1?ice:sand,6,pine,1.5)+(organic?arrow(0,-22,0,22,ochre):arrow(0,22,0,-22,j===1?blue:jade)))):
    i===3008?at(0,0,r(2,j=>at(0,0,p('M0 -28Q-45 -23 -37 8Q-30 35 -1 31C20 27 -19 7 -6 -12Q8 -31 0 -28',grass,pine,1.5)+
      r(3,a=>chl(i,-22,-12+14*a,.13)),1,180))+(wet?d(-8,36,4,ochre)+d(7,36,4,ochre):arrow(0,38,0,-43,blue,3)+particle(1,0,-23,.68))):
      r(3,k=>at(-26+26*k,0,e(0,0,12,36,lemon,pine,1.5)+r(4,z=>chl(i,1,-24+z*16,.17,16)))),['根部',organic?'茎内筛管':'茎内导管',i===3008?'气孔':'叶肉'][n]);
  for(const i of [3008,3011,2511])add(i,i===2511?'根周围的空气':i===3008?'水和无机盐会一起离开叶片吗':'一株植物的三处观察窗',
    i===2511?'点击根部，看土壤颗粒间的空隙。换到夜晚，根是否还需要氧？':i===3008?'先点叶片打开气孔示意图。拖动水分标记从根到叶，再追踪无机盐，看哪一种会随蒸腾离开。':'点击根、茎、叶放大局部。拖动水分标记，再看它怎样从根部到达叶脉。',
    i===2511?[C('孔隙',['有空气','积水较多'])]:[C('追踪对象',['水','无机盐'])],(n,v,h)=>{
      const air=i===2511,part=['根','茎','叶'][n];
      const name=air?h?'空气变少':'空气充足':h?'无机盐':'水';
      return [frame()+palette(i)+sprout(n,0,air?1:v,!air&&h?ochre:blue)+plantZoom(i,n,air,h)+
        (air?lightRay(27,28,v)+(h?b(6,112,168,42,'#428fbe80',6):'')+tabs(1,v,['白天','夜间']):rail(1,v,0,10,176,22,144)+choice(2,h,h?'改看水':'改看无机盐',264,176,156))+
        (!air&&h?r(3,z=>d(134+z*7,74,3,ochre)):'')+(!air&&!h&&v>=9?arrow(153,37,170,9,blue):''),
        part+'部局部。'+(air?(v?'夜间':'白天')+'，土壤孔隙内'+name+'。':name+'示踪第 '+v+' 格。'+['从土壤中吸收水和无机盐。','导管连接地下和地上部分。',i===3008?h?'无机盐不随蒸腾散出。':'部分水以水蒸气的形式通过气孔。':'叶脉把水和无机盐送到叶片。'][n]),
        air?'根的活细胞在白天和夜间都需要呼吸。土壤孔隙中的空气可提供氧气，积水较多时气体交换受限。':'水和溶解的无机盐可经导管向上运输。蒸腾主要散失水蒸气，无机盐并不随水蒸气一起散出。'];
    });
  add(2318,'从地下到叶脉的一条连续路线','拖动标记，留意连接根和叶的茎。切换到有机物，比较物质的来源和方向。',[],(n,k)=>{
    const j=k===2?4-n:n,h=j===0?0:j===4?2:1;
    return [frame()+palette(2318)+sprout(h,null,j*2.5,k===2?ochre:blue)+plantZoom(2318,h,false,false,k===2)+
      (k===1?b(10,141,158,13,sea,4):k===2?arrow(38,48,38,127,ochre):arrow(41,127,41,46,blue))+
      rail(0,n,0,4,176,21,316),
      ['水分上行','另有暴露水面','以叶为源、根为库的有机物运输'][k]+' · '+['根部','茎下段','茎中段','茎上段','叶脉'][j]+'。',
      '水和无机盐可从根经茎内导管到叶脉，裸露水面也能蒸发。图中有机物由叶经筛管运往根，两条路不能互换。'];
  });


  // Blood and circulation. Colour encodes relative oxygen content where
  // marked. The right side of the heart is at the viewer's left.
  const redCell=(i,x,y,q=1,a=0,cut=false)=>at(x,y,cut?
    p('M-36 0Q-36 -17 -15 -8Q0 -3 15 -8Q36 -17 36 0Q36 17 15 8Q0 3 -15 8Q-36 17 -36 0Z',paint(i,'disc'),berry,1.5):
    e(1,3,32,26,'#93333952')+e(0,0,32,26,paint(i,'disc'),berry,1.4)+e(0,0,17,13,'#a62f4b')+
    e(1,1,15,11,'#e2847d')+e(-4,-3,9,5,'#ffcdc484')+p('M-22 -12Q-14 -22 -3 -20','none','#fff4cecc',2.5),q,a);
  const whiteCell=(i,x,y,q=1)=>at(x,y,d(0,0,38,paint(i,'shade'),plum,1.6)+
    p('M-22 -19Q-4 -30 -2 -14Q-8 1 3 -2Q24 -21 26 2Q27 17 10 12Q-2 10 -4 21Q-22 29 -25 13Q-29 3 -14 1Q-27 -11 -22 -19Z',paint(i,'nuc'),plum,2.2)+
    granules(49,47,33,'#6c508876')+e(-12,-27,8,3,paper),q);
  const fragment=(x,y,q=1,a=0)=>at(x,y,p('M-9 -5Q-3 -13 0 -8Q12 -8 9 0L13 9Q2 4 -1 9L-12 6Z','#c99edc',plum,1.5)+d(-1,1,2.8,plum),q,a);
  const cellTag=['血浆','红细胞','白细胞','血小板'];
  const cellUse=['运载血细胞和多种溶质','血红蛋白参与运输氧','参与免疫防御','参与止血与凝血'];
  const bloodRole=(i,n,q,j)=>{
    if(!n)return at(0,0,e(0,0,41,40,sand,ochre)+granules(47,42,16,tan)+r(3,h=>particle(1,0,-15+15*h,.75))+(j?arrow(-36,0,36,0,blue):''),q);
    if(n===1)return at(0,0,redCell(i,0,-12,1.04,0)+redCell(i,0,25,.93,0,true)+(j?r(3,k=>particle(2,-29+k*29,4,.68)):''),q);
    if(n===2)return at(0,0,whiteCell(i,0,0,.99)+(j?arrow(43,-36,21,-20,plum,3):''),q);
    return at(0,0,(j?p('M-42 13L-7 24L33 -24M-8 -41L-17 4L16 39M-33 -24L8 17L38 -6','none',ochre,2):'')+
      r(5,k=>fragment(26*Math.cos(k*1.257),25*Math.sin(k*1.257),1.21,52*k)),q);
  };
  for(const [i,title,task,key] of [
    [1732,'组成和更新是两个问题','点开血细胞，再看作用。成熟红细胞没有细胞核，数量怎样得到补充？','成人骨髓中的造血细胞能产生新血细胞。成熟红细胞不会靠自身分裂补充。'],
    [1733,'从局部看运输、防御与凝血','先定位白细胞，再辨认另外两种有形成分。比较它们的形态与主要任务。','红细胞、白细胞和血小板都在血浆中，形态与主要任务不同。'],
    [1808,'液体和悬浮成分','点黄色间隙，比较它和圆盘、带核细胞及小碎片。图中哪一部分没有单个细胞轮廓？','全血包括血浆和有形成分。前者是液体，不能把所有空白区都当成空隙。'],
    [1810,'打开双凹圆盘','点红细胞，先看正面再看下方侧剖面。切到作用图，找出表示氧的标记。','人的成熟红细胞呈双凹圆盘状，通常无细胞核。浅色中心是薄处，并非通孔。'],
    [1811,'有核细胞与小碎片','切换白细胞与血小板。哪个例子可见分叶状细胞核，哪个属于细胞碎片？','图示白细胞是有分叶核的一种。血小板是细胞碎片，防御和凝血不可互换。'],
    [1813,'一处圆盘能代表全血吗','点击不同成分，缩小细节窗口后再看全图。说“全血”时还包括哪些部分？','全血不是某种成分的名称，不能用一枚细胞代表整体。']
  ])add(i,title,task,[R('细节倍率',60,110,94,'%'),...(i===1732?[C('左窗',['血液','骨髓示意'],1)]:[])],(n,j,q,marrow=0)=>{
    const points=[[142,43],[48,44],[70,114],[153,105]];
    const bone=at(99,75,p('M-64 -31Q-92 -36 -85 -51Q-79 -71 -60 -61Q-43 -74 -31 -58Q-18 -47 -35 -36H42Q25 -54 44 -62Q58 -70 66 -60Q86 -68 88 -45Q84 -24 62 -31H-64',sand,ochre,2)+
      b(-43,-51,94,16,rose,5,blood,2)+r(7,m=>d(-35+13*m,-44,4,m%2?blood:plum))+
      text(0,-10,'骨髓造血',126)+by([1,2,3],(a,m)=>tap(0,a,arrow(0,0,-56+56*m,23,slate,1.7)+
        d(-56+56*m,47,23,a===n?sand:paper,a===n?ochre:muted,2)+
        (a===1?redCell(i,-56,47,.49):a===2?whiteCell(i,0,47,.46):fragment(56,47)))));
    return [frame()+palette(i)+(marrow?b(8,7,181,144,paper,17,muted,1.4)+bone:b(8,7,181,144,'#f8dfab',17,ochre,1.4)+at(95,74,granules(151,123,36,'#be934b82'))+
      by([[48,44,20],[101,28,-19],[24,94,80],[142,77,-8],[119,130,19],[71,69,-35]],([x,y,a])=>tap(0,1,redCell(i,x,y,.51,a)))+
      tap(0,2,whiteCell(i,70,114,.73))+tap(0,3,fragment(153,105,.72)+fragment(168,117,.53,46)+fragment(144,119,.41,-12))+
      by(points,([x,y],v)=>ret(x,y,0,v,0,n,[15,18,30,15][v])))+
      tap(1,1-j,lens(i,bloodRole(i,n,q/100,j),cellTag[n]+' · '+(j?'作用':'局部'),275,67,57))+
      rail(2,q,60,110,176,20,148)+choice(1,j,j?'回到局部':'看作用',272,176,147),
      (marrow?(n?'骨髓可补充有形成分。':'血浆不在三种有形成分之内。'):'血液。')+cellTag[n]+'，窗口 '+q+'%。'+(j?cellUse[n]+'。':['液态部分。','正面与侧剖面。','本图示例可见细胞核。','小型不规则碎片。'][n]),
      key+' '+cellTag[n]+cellUse[n]+'。图中数量与局部大小不表示实际比例。'];
  });
  const bloodStops=['右心房','右心室','肺动脉','肺部交换','肺静脉','左心房','左心室','主动脉','组织交换','腔静脉'];
  const oxygenAt=['低','低','低','升高','高','高','高','高','降低','低'];
  const routeArt=(n,k,v)=>{
    const pts=[[86,62],[86,105],[27,75],[87,19],[155,19],[150,62],[150,105],[210,108],[121,145],[51,136]];
    const sections=[[],[[27,105]],[[27,19]],[],[[150,19]],[],[],[[210,145]],[[51,145]],[[51,62]]];
    const path=j=>[pts[j],...sections[j],pts[(j+1)%10]];
    const stroke=(j)=>j>=3&&j<8?blood:blue;
    const selected=[0,1,5,6].includes(n);
    const heart=p('M114 131Q55 121 62 68Q63 32 115 50Q173 28 177 75Q183 119 114 131Z',rose,berry,3)+
      p('M115 126Q69 115 67 84L65 66Q70 40 114 55Z',ice,slate,2)+
      p('M120 126Q173 117 171 78Q179 41 120 54Z','#e9a4a0',blood,3)+l(117,51,117,125,berry,4);
    const nodes=by(pts,([x,y],j)=>tap(0,j,
      d(x,y,j===n?15:k&&j>=4&&j<=7?14:12,j===n?gold:stroke(j),paper,1.6)+text(x,y+4,j,20,j===n?ink:paper,13)));
    return heart+r(10,j=>poly(path(j),paper,8)+poly(path(j),stroke(j),j===n?5:3))+
      r(10,j=>{const a=path(j),[x,y]=a[0],[u,z]=a[1],t=Math.hypot(u-x,z-y);return t>19?arrow(x+(u-x)*.48,y+(z-y)*.48,x+(u-x)*.65,y+(z-y)*.65,stroke(j),1.8):''})+
      (selected?l(70,83,104,78,berry,2)+l(133,78,166,83,berry,2):'')+track(path(n),v/4)+nodes+
      panel(233,7,119,'第 '+n+' 站',bloodStops[n],stroke(n))+
      panel(233,72,119,k?'血氧相对':'下一站',k?oxygenAt[n]:bloodStops[(n+1)%10],stroke(n))+
      (v?l(233,145,347,145,muted,2)+arrow(233,145,233+114*v/4,145,stroke(n),4):d(233,145,4,stroke(n)));
  };
  for(const [i,title,problem,summary] of [
    [1815,'离心和回心的两条肺血管','点 2、3、4 号站。肺动脉和肺静脉，哪一条离开心脏？','动脉把血送离心脏，静脉使血回到心脏。肺循环不能以氧含量给血管命名。'],
    [1819,'从静脉进入哪一腔','从第 9 或第 4 站沿箭头进入心脏。先进入心房还是心室？','腔静脉通右心房，肺静脉通左心房，心房与同侧心室之间有房室瓣。'],
    [1820,'心内箭头能反转吗','点第 0 和第 5 站，追踪房室之间的方向。把游标往回拖时箭头也反向吗？','回放可以后退，正常通过房室瓣的血液由心房进入心室。瓣膜有助防止倒流。'],
    [1823,'标出肺循环的两端','把游标停在肺部交换。往前、往后各找两站。','肺循环从右心室出发，经肺动脉、肺部毛细血管和肺静脉回到左心房。'],
    [1824,'两条静脉的氧含量一样吗','分别停在肺静脉和腔静脉，切换图例。','回到左心房的肺静脉血含氧较多，回到右心房的腔静脉血含氧较少。'],
    [1832,'从组织追查回路','从组织交换处接着走，找出静脉之后连接的心腔。','体循环里，血从左心室经体动脉到组织，再由体静脉回到右心房。'],
    [1883,'心脏和血管如何相接','点中央的心腔和外侧的大血管。判断二者如何连成整体。','心脏推动血流，血管提供通道。把二者与连通全身的循环回路联系起来。'],
    [2043,'最后一站还接到哪里','从 9 号站向前追踪到第 0 站，解释循环为何不止于组织。','组织交换后仍有静脉回流。返回心脏并接上下一段，血液才能持续循环。'],
    [2051,'四腔与单向通路','先对照 0→1 和 5→6 两段，再沿着两侧心室外的大血管看流向。','房室瓣使血从心房流向心室，动脉瓣位于心室与相连的大动脉之间。'],
    [2052,'连接与输送各问什么','点心室，先确认下一站名称，再查这条路径上的氧含量。','与什么相连是结构问题，把血送到哪里是功能问题。'],
    [2053,'看血流方向给血管命名','对比 7 号和 2 号站，二者的血氧不同，为什么都叫动脉？','主动脉和肺动脉都从心室将血送出。静脉的共同点是回心。'],
    [2675,'心血管系统的组成','选一个心腔和一条血管，沿箭头找它们的直接联系。','名称中的心与血管对应动力来源和运输通道。毛细血管网也是血管的一部分。']
  ])add(i,title,problem,[R('本段示踪',0,4,2,'格')],(n,k,v)=>{
    const from=bloodStops[n],to=bloodStops[(n+1)%10];
    const oxygen=n===3?'氧由肺泡进入血液，血中二氧化碳进入肺泡。':n===8?'氧进入组织，二氧化碳进入血液。':'血氧相对较'+oxygenAt[n]+'。';
    return [frame()+routeArt(n,k,v)+rail(0,n,0,9,178,18,188)+choice(1,k,k?'看名称':'看含氧量',291,178,124),
      from+' → '+to+'，本段 '+v+'/4。'+(k?oxygen:'按箭头走，'+(v===4?'到达'+to+'。':'示踪点还在本段。')),
      summary+' '+oxygen+' 蓝色表示相对低氧，红色表示相对高氧。图为路径示意，交叉处不相通。'];
  });
  const gate=(x,y,open,q=1)=>at(x,y,
    p('M-22 -7Q-17 -9 '+(open?'-15 16':'0 4')+'M22 -7Q17 -9 '+(open?'15 16':'0 4'),'none',navy,4)+d(-22,-7,3,ochre)+d(22,-7,3,ochre),q);
  add(3780,'哪道瓣膜正在开放','选择左心或右心，点任一瓣膜切换心室充盈与射血。两道瓣膜会同时开放吗？',[R('片段进度',0,5,3,'格')],(k,h,v)=>{
    const c=h?blue:blood,w=k?56-v*3:40+v*3;
    return [frame()+palette(3780)+(h?b(20,7,116,168,ice,28):b(9,7,137,168,rose,28))+e(78,38,40,29,h?ice:rose,c,4)+e(78,126,w,43,h?ice:rose,c,h?3:6)+
      p('M78 48V125Q166 137 166 69V18','none',c,38)+p('M78 48V125Q166 137 166 69V18','none',paper,30)+
      gate(78,77,!k,.8)+at(166,67,gate(0,0,!!k,.8),1,180)+
      (k?arrow(166,100,166,16,c,3)+redCell(3780,166,100-15*v,.32):arrow(78,42,78,138,c,3)+redCell(3780,78,41+17*v,.32))+
      tap(0,1-k,d(78,77,25,'transparent')+panel(202,9,145,'房室瓣',k?'关闭':'开放'))+
      tap(0,1-k,d(166,67,25,'transparent')+panel(202,76,145,'动脉瓣',k?'开放':'关闭'))+rail(2,v,0,5,174,205,133),
      (h?'右侧':'左侧')+'第 '+v+' 格。'+(k?'心室射血，房室瓣关闭。':'心室充盈，动脉瓣关闭。'),
      (k?'房室瓣关闭，动脉瓣开放，血从心室流向'+(h?'肺动脉。':'主动脉。'):'动脉瓣关闭，房室瓣开放，血从心房流入心室。')+'只示两段正常血流，不代表完整周期。'];
  });
  const alveolus=(x,y,z=1)=>at(x,y,
    b(-6,-45,12,35,rose,4,blood,2)+r(7,j=>at(0,0,e(0,24,14,19,rose,blood,1.3),1,48*j-142))+e(0,2,21,24,rose),z);
  const lungs=(x,y,q=1)=>at(x,y,
    p('M-7 -30Q-38 -19 -40 25Q-44 44 -6 28ZM7 -30Q38 -19 40 25Q44 44 6 28Z',rose,blood,2)+
    p('M0 -46V-6M-22 10L0 -6L22 10','none',navy,6)+r(6,j=>l(-4,j*5-43,4,j*5-43,sea,2)),q);
  for(const [i,title,prompt,note]of[
    [1697,'整体进出与跨壁扩散','点肺和肺泡，比较箭头两端。空气整体进出和氧跨过薄壁发生在同一位置吗？','肺通气联系外界与肺泡，肺换气联系肺泡和血液。'],
    [1704,'两种气体穿过同一薄壁','比较刚到达肺泡的血液和肺泡。选择氧或二氧化碳，看哪一侧分压较高。','气体各自沿分压差净扩散，两种气体可以向相反方向移动。'],
    [1845,'氧的净移动方向','先看肺泡交换，再换组织交换。血液在哪一站得到氧，在哪一站送出氧？','看同一种气体两侧的分压，不是比较两种气体谁更多。'],
    [1847,'从血液到组织','在组织端追踪氧，再切到二氧化碳。细胞的呼吸活动与两条路径怎样相连？','组织细胞利用氧进行有氧呼吸并产生二氧化碳，这有助于维持气体交换。'],
    [1848,'两类交换的端点','打开整体通气和肺部交换，指出箭头连接的两个区域。','通气是空气整体进出，肺换气是肺泡与血液之间的气体交换。']
  ])add(i,title,prompt,[R('跟随标记',0,8,3,'格')],(n,k,v)=>{
    const rev=n===0?false:!!(k^(n===2)),g=k?'二氧化碳':'氧气',x=128+(rev?8-v:v)*20;
    return [frame()+palette(i)+
      tap(0,0,lungs(44,35,.65))+tap(0,1,alveolus(44,89,.6))+tap(0,2,at(44,138,e(0,0,27,14,lemon,pine)+nu(i,-3,0,.24)))+
      target(44,[35,89,138][n],24)+b(93,7,259,143,paper,12)+
      (!n?waveAir()+lungs(293,81,.97):
        (n===1?alveolus(150,83,1.08):at(150,80,e(0,0,48,36,lemon,pine,2)+nu(i,-19,0,.4)+mito(i,14,12,.38)))+
        b(211,31,5,94,sand,2)+b(220,31,5,94,sand,2)+b(231,43,105,77,rose,15,blood,2)+r(3,j=>redCell(i,255+j*28,92+j%2*7,.4,-16)))+
      arrow(rev?293:127,74,rev?127:293,74,k?plum:jade,3)+particle(k?0:2,x,74)+
      text(147,26,['外界','肺泡','组织'][n],79)+text(298,26,n?'血液':'肺内',77)+text(220,140,n?(rev?'低 ← 高':'高 → 低')+' · 分压':'吸气示意',219)+
      rail(2,v,0,8,177,23,141)+choice(1,k,k?'追踪氧气':'追踪二氧化碳',264,177,165),
      ['通气','肺泡换气','组织换气'][n]+'第 '+v+' 格 · '+g+'。'+(!n?'吸入的空气含有这种气体。':rev?'从血液扩散到'+(n===1?'肺泡。':'组织。'):'从'+(n===1?'肺泡':'组织')+'扩散到血液。'),
      note+' 本图展示通常状态的净方向，进度只表示路径，不表示实际速率。'];
    function waveAir(){return r(3,j=>p('M111 '+(52+16*j)+'q18 -10 39 1t48 0','none',sea,3))}
  });

  const vessel=(i,x,y,group,n,mode)=>{
    const c=[blood,plum,blue][group],w=[15,2,6][group],radius=group===1?12:46;
    return at(x,y,(mode?b(-60,-radius,120,2*radius,c,4)+
      b(-60,-radius+w,120,2*(radius-w),rose,2)+
      r(group===1?1:3,j=>r(4,k=>redCell(i,-44+k*27+n*1.5,(j-(group===1?0:1))*19,.31,-14)))+
      arrow(-45,-radius-8,45,-radius-8,c):
      d(0,0,radius,c)+d(0,0,radius-w,rose,paper,1.4)+
      (group===1?redCell(i,0,0,.28):r(n+2,j=>redCell(i,19*Math.cos(j*6.28/(n+2)),18*Math.sin(j*6.28/(n+2)),.31,j*50))))+
      (group===1?by([-1,1],a=>r(3,j=>at(-35+j*35,a*41,e(0,0,15,11,lemon,pine)+d(4,1,4,plum)))):''));
  };
  for(const [i,title,task,note]of[
    [1816,'把管壁从外到内放大','比较同一观察窗中的三类血管。哪处的血液离周围组织最近？','毛细血管壁薄，主要为一层内皮细胞，利于物质交换。'],
    [1828,'沿分支找到交换网','逐次点开动脉、毛细血管和静脉，查看管腔与血流。','动脉将血送离心脏，静脉将血带回心脏，毛细血管网连接两端。'],
    [2712,'切面能读出血流方向吗','观察横切面，试判断哪边是上游。切到流动视图，再补充方向证据。','横切面显示壁厚和管腔，单凭一个切面不能判断物质流动的方向。'],
    [2713,'三种血管里的红细胞','改变流动帧，比较红细胞通过不同管腔的排列。','与相应静脉相比，动脉壁较厚。毛细血管管腔很细，红细胞常单行通过。']
  ])add(i,title,task,[R('示意帧',0,6,2)],(n,k,z)=>{
    const name=['动脉','毛细血管','静脉'][n];
    const trunk=l(20,73,49,73,blood,12)+l(121,73,151,73,blue,11)+r(5,j=>p('M49 73Q85 '+(j*47-22)+' 121 73','none',plum,2.5));
    return [frame()+palette(i)+trunk+by([31,85,137],(x,j)=>ret(x,73,0,j,0,n,16))+
      (k?arrow(21,126,151,126,slate,3):'')+vessel(i,265,76,n,z,k)+
      tag(85,17,name+(k?' · 流动':' · 横切'),145)+rail(2,z,0,6,176,24,139)+choice(1,k,k?'看横切面':'看流动',270,176,143),
      name+'，'+(k?'流动示意':'横切示意')+'第 '+z+' 帧。'+['管壁较厚。','红细胞可接近组织。','管腔较大，管壁较薄。'][n],
      note+' 颜色区分示例血管类型，不用于判断血氧。示意图不按实际比例。'];
  });
  add(1817,'同一条 Y 形管道有几种去向','只看 Y 形不能确定分支或汇合。先打开方向箭头，再拖动标记。',[C('追踪分路',['上支','下支'])],(k,v,n)=>{
    const end=n?129:35,a=k===2?4-v:v,x=31+74*a,y=a>2?80+(end-80)*(a-2)/2:80;
    return [frame()+by([35,129],z=>p('M31 80H179L327 '+z,'none',z===end?sea:muted,z===end?26:16))+
      (k?by([[44,80,148,80],[205,72,307,41],[205,89,307,122]],([x,y,u,z])=>k===2?arrow(u,z,x,y,navy):arrow(x,y,u,z,navy)):'')+
      drag(1,spot(x,y,k?gold:slate,11),k===2?-74:74)+tag(103,25,['方向隐藏','分支','汇合'][k],159)+
      tabs(0,k,['隐藏方向','分支','汇合']),
      '标记在第 '+v+' 格，选择'+(n?'下支':'上支')+'。'+['未给出流向。','粗干流向两条分路。','两条分路流回粗干。'][k],
      '流向要靠箭头、连续观测或与心脏连接的证据。手动移动观察标记本身不能证明血液的流向。'];
  });
  add(2710,'打开一段有瓣膜的静脉','切换作用方向，点瓣叶移除或恢复它。拖动示踪点，看哪个方向能通过。',[R('追踪进度',0,8,4)],(k,n,v)=>{
    const blocked=k&&!n,x=k?Math.max(blocked?221:39,321-35*v):39+35*v;
    return [frame()+palette(2710)+b(12,46,337,77,ice,9,blue,5)+
      (n?tap(1,0,d(181,85,34,'none',slate,1.2)+d(181,85,40,'transparent')):tap(1,1,at(181,85,gate(0,0,!k,1.57),1,-90)+d(181,85,45,'transparent')))+
      r(4,j=>redCell(2710,44+82*j,64+j%2*38,.43,12))+redCell(2710,x,85,.57,0)+target(x,85,17)+
      text(71,27,'静脉远端')+arrow(219,23,274,23,jade)+text(311,28,'回心端',68)+
      rail(2,v,0,8,174,24,151)+choice(1,n,n?'恢复瓣膜':'移除瓣膜',271,174,148),
      (k?'反向':'向心')+'示意第 '+v+' 格。'+(n?'已移除瓣膜。':blocked?'瓣叶合拢，阻碍倒流。':'瓣叶开放，可向心流动。'),
      '部分静脉中的静脉瓣有助于防止血液倒流。瓣膜的开闭与两侧压力有关，它本身不主动泵血。'];
  });


  // Low-voltage conceptual DC circuits. The meters are ideal. Filament
  // snapshots are readings, while the fixed-resistance models are calculated.
  const lamp=(x,y,q,scale=1)=>at(x,y,
    (q>0?d(0,0,19+q*9,'#ffc94c59')+r(8,j=>at(0,0,l(18,0,21+q*6,0,tan,2),1,j*45)):'')+
    d(0,0,15,q?gold:paper,navy,2.5)+l(-9,-9,9,9,navy,1.8)+l(9,-9,-9,9,navy,1.8),scale);
  const bat=(x,y)=>at(x,y,l(-6,-16,-6,16,navy,3)+l(6,-9,6,9,navy,4)+text(-22,-5,'＋',18,blood)+text(22,-5,'−',18,blue));
  const resistor=(x,y,v,c=navy)=>at(x,y,b(-25,-10,50,20,paper,1,c,2.5)+text(0,5,fmt(v)+' Ω',47,c,13));
  const contact=(x,y,i,k,caption)=>tap(i,1-k,at(x,y,b(-24,-16,48,32,'transparent')+
    d(-15,0,4,paper,slate,2)+d(15,0,4,paper,slate,2)+l(-15,0,15,k?0:-14,k?jade:coral,4)+
    (caption?text(0,20,caption,58,ink,12):'')));
  const net=(path,live=true,z=4)=>poly(path,live?jade:muted,z);
  const chart=(x,y,w,h,m,n)=>b(x,y-h,w,h,paper,5)+
    r(m,j=>l(x+w*(j+1)/m,y,x+w*(j+1)/m,y-h,pale,1.5))+
    r(n,j=>l(x,y-h*(j+1)/n,x+w,y-h*(j+1)/n,pale,1.5))+
    arrow(x,y,x,y-h-4,slate,1.6)+arrow(x,y,x+w+4,y,slate,1.6);
  const dial=(x,y,v,max,name,unit,c=teal)=>at(x,y,
    b(-51,-49,102,83,paper,9,muted)+r(11,j=>at(0,4,l(29,0,j%5?35:39,0,j%5?slate:navy,2),1,-160+j*14))+
    at(0,4,l(-4,0,31,0,c,3),1,-160+140*v/max)+d(0,4,4,navy)+text(0,-37,name,85,navy,12)+
    text(0,24,fmt(v,2)+' '+unit,93,c,14));
  const resistorTrack=(i,r,x,y,c)=>at(x,y,l(0,0,131,0,muted,4)+l(0,0,(r-5)*131/45,0,c,4)+grip((r-5)*131/45,0,i,131/45));
  add(869,'同一坐标上核验欧姆定律','同温定值电阻。横拖色点，用空心标记保留甲的一组参考值。再换横轴，检验固定电压时电流与电阻的关系。',[C('电源状态',['接通','断开']),R('甲参考电压',0,6,3,'V',.1)],(v,a,h,k,o,ref)=>{
    const u=o?0:v,ia=u/a,ib=u/h,x=n=>30+31*n,y=n=>126-84*n,rx=n=>30+186*(n-5)/45;
    const curves=k?poly(ary(46,j=>[rx(j+5),y(u/(j+5))]),jade,3):
      l(x(0),y(0),x(6),y(6/a),blue,3)+l(x(0),y(0),x(6),y(6/h),coral,2.5,'5 4');
    const refX=k?rx(a):x(ref),refY=y(ref/a);
    const comparison=l(refX,refY,refX,126,slate,1.5,'4 4')+l(30,refY,refX,refY,slate,1.5,'4 4')+
      (k?poly(ary(46,j=>[rx(j+5),y(ref/(j+5))]),slate,1.8,'3 4'):'')+
      (k?d(refX,refY,6,paper,slate,2):drag(5,d(refX,refY,8,paper,slate,2),31));
    const locations=by([a,h],(r,j)=>{const q=k?rx(r):x(u),z=y(u/r);return l(q,z,q,126,slate,1.2,'3 5')+
      drag(k?j+1:0,d(q,z,12,'transparent')+d(q,z,j?4.7:8,j?coral:blue,paper,1.4),k?186/45:31)});
    return [frame()+chart(30,126,186,101,6,4)+text(41,14,'I / A',70)+text(181,146,k?'R / Ω':'U / V',80)+
      text(32,145,k?'5':'0',38)+text(219,145,k?'50':'6',36)+curves+comparison+locations+
      panel(231,6,123,'甲 '+a+' Ω',fmt(ia)+' A',blue)+panel(231,65,123,'乙 '+h+' Ω',fmt(ib)+' A',coral)+
      tap(4,1-o,tag(295,138,o?'断开':'接通',109,o?slate:jade))+
      (k?resistorTrack(1,a,24,177,blue)+resistorTrack(2,h,203,177,coral):rail(0,v,0,6)),
      '设定 '+v+' V，'+(o?'断开':'接通')+'。甲 '+fmt(ia)+' A，乙 '+fmt(ib)+' A。'+(u?'甲的 U/I = '+a+' Ω。':'电流为零时不能用 U/I 反求。')+(k?'横轴为电阻。':'横轴为电压。')+' 甲参考值 '+ref+' V、'+fmt(ref/a)+' A。',
      '同温定值电阻满足 I＝U/R。伏安图中斜率是电阻的倒数。固定非零端电压时，电流与电阻成反比。灰线标记同一阻值下的参考记录。两组读数来自独立的理想负载。'];
  });
  for(const i of [59,811])add(i,i===59?'把一根导线与标准件比较':'粗细和长度能相互抵消吗',
    i===59?'标准件长 5 格、截面积 1 格，材料甲。只改变一项，再看长度、截面、材料分别怎样改变电阻。':'横拖导线末端可改变长度，再调截面积。设同温，能让较长导线的电阻与标准件相同吗？',
    [C('观察',['纵向','看截面'])],(n,s,k,j)=>{
      const factor=(1+k)*n/(s*5);
      return [frame()+by([1,s],(value,i)=>at(10,7+64*i,
        text(67,14,i?'试件 '+(k?'乙':'甲'):'标准件 甲',123)+
        (j?e(135,34,13*Math.sqrt(value),13*Math.sqrt(value),i&&k?sea:sand,slate,2)+
           r(value,m=>d(131+m%2*9,30+9*Math.floor(m/2),3,slate)):
           at(14,38,b(0,-6*Math.sqrt(value),19*(i?n:5),12*Math.sqrt(value),i&&k?sea:tan,1)+
           l(0,-3*Math.sqrt(value),19*(i?n:5),-3*Math.sqrt(value),paper,1.8)+(i?drag(0,e(19*n,0,11,16,"transparent")+e(19*n,0,5,6*Math.sqrt(value),k?ice:sand,slate),19):e(95,0,5,6,sand,slate))))+
        (i?bar(234,54,44*(1+k),5,k?sea:tan):'')+text(284,20,i?'相对电阻':'基准',112,slate)+text(284,45,i?fmt(factor)+' 倍':'1 倍',116,navy,18)))+
        rail(0,n,1,10,176,19,147)+choice(3,j,j?'纵向比较':'放大横截面',269,176,147),
        '试件长 '+n+'，截面积 '+s+'，电阻率为标准件的 '+(1+k)+' 倍。'+(j?'截面':'纵向')+'图，相对电阻 '+fmt(factor)+' 倍。',
        '同温同材料时，电阻随长度增加、随截面积增大而减小。电阻之比 ＝ '+(1+k)+' × '+n+' ÷ 5 ÷ '+s+' ≈ '+fmt(factor)+'。截面半径按面积平方根缩放。'];
    });
  const pairReadings=[
    [81,'额定和实际','铭牌 3 V、0.9 W。把表盘调到本次读数，比较实际功率偏差。',3,.3,'额定功率给出指定状态的功率。只有本次的端电压和电流配对相乘才是本次功率。'],
    [378,'伏安记录是否自洽','甲次记录为 3 V、0.15 A。改变乙次读数，排查零电流和两次静态电阻不一致的记录。',3,.15,'一次比值不同，需先检查单位、量程、温度和配对。不能仅凭这点断言电阻变化的原因。'],
    [429,'功率表与同时读数','功率表甲时刻示 0.6 W。核对电压和电流是否出自甲时刻，比较两个时间点。',3,.2,'甲记录的 3 V 必须配甲记录的 0.2 A，两次读数不能交叉相乘。'],
    [757,'用面积读实际功率','以电压为水平边、电流为竖直边。拖动矩形的两边，比较同一次记录的乘积。',3,.25,'直流情况下，P＝UI，1 V × 1 A＝1 W。矩形两边必须取自同一状态。'],
    [808,'调光时改变了什么','甲记录是 3 V、0.3 A。拿另一组记录和它比较，电流变化能否直接说明电阻改变？',3,.3,'电流变化可能由端电压变化引起，也可能和电阻变化有关。要按相同条件检查。'],
    [837,'灯丝两次的电阻相同吗','甲记录是 1.2 V、0.2 A。再改变另一组表盘读数，看两组 U/I 是否相同。',1.2,.2,'灯丝温度变化会影响电阻。此处可试填两组读数，并没有把灯丝假设为定值电阻。'],
    [149,'电压标记能给出耗电量吗','电源保持电压标记。调整负载电流和记录时长，比较电功率与累计电能。',3,.2,'仅凭电压不能确定耗电量，还需要知道电流、时间以及工作状态。']
  ];
  for(const [i,title,q,refU,refI,note] of pairReadings){
    const ratio=i===378||i===837||i===808,energy=i===149;
    add(i,title,q,[energy?R('通电时间',1,15,5,'秒'):C('右窗',ratio?['比电阻','看功率']:['读功率','与甲记录比'])],(v,a,k)=>{
      const x=149+v*30,y=130-109*a,delta=v*a-refI*refU,valid=v>0&&a>0;
      const q=ratio&&k===0&&valid?v/a:0;
      const label=energy?'电能 '+fmt(v*a*k)+' J':ratio&&!k?q?fmt(q)+' Ω':'核查读数':!k||ratio?'功率 '+fmt(v*a)+' W':'差 '+mag(delta)+' W';
      const compare=ratio&&!k?l(149,130,329,130-109*6*refI/refU,slate,1.6,'4 4'):k&&!energy?b(149,130-refI*109,refU*30,refI*109,'none',2,slate,2):'';
      const shape=ratio&&!k?l(149,130,x,y,teal,3):bar(149,y,v*30,a*109,'#58bda1b3');
      return [frame()+drag(0,dial(63,54,v,6,'U · 电压','V',blue),16)+drag(1,dial(63,151,a,1,'I · 电流','A',jade),100)+
        chart(149,130,180,109,6,4)+shape+compare+
        l(x,130,x,y,blue,1.6,'4 3')+l(149,y,x,y,teal,1.6,'4 3')+
        grip(x,130,0,30)+grip(149,y,1,-109,true)+spot(x,y,gold,5)+
        (energy?bar(153,148,11*k,7,orange):'')+
        tag(246,175,label,194),
        '乙记录 '+v+' V、'+a+' A，P＝UI＝'+fmt(v*a)+' W。'+
        (energy?k+' 秒用电 '+fmt(v*a*k)+' J。':ratio&&!k?'甲为 '+fmt(refU/refI)+' Ω；'+(valid?'乙为 '+fmt(v/a)+' Ω。':'乙缺有效正读数。'):label+'。'),
        note+' '+(!v&&a?'普通无源电阻端电压为零却记录了电流，需要复核。':!a?'电流为零不能计算 U/I。':valid?'该组静态电阻为 '+fmt(v/a)+' Ω。':'请核查读数。')];
    });
  }
  add(126,'两挡电热回路的分功率','两只电阻各为 6 Ω。甲始终保留，点乙切换参与状态。分别看甲发热功率和总功率。',[C('查看',['甲电阻','全回路'])],(k,u,m)=>{
    const r=6+6*k,a=u/r,v=a*a*6,total=u*a;
    return [frame()+net([[74,35],[15,35],[15,115],[169,115],[169,35],[86,35]])+bat(80,35)+resistor(52,115,6,blue)+
      tap(0,1-k,k?resistor(128,115,6,teal):tag(128,115,'旁路',53))+
      text(89,80,fmt(a)+' A',110)+text(125,54,u+' V',51)+
      panel(190,10,160,'甲功率',fmt(v)+' W',blue)+panel(190,79,160,'总功率',fmt(total)+' W',teal)+
      bar(193,143,(m?total:v)*25,8,m?teal:blue)+rail(1,u,1,6,176,23,143)+choice(0,k,k?'改为只接甲':'串入乙',268,176,144),
      '总阻值 '+r+' Ω，电流 '+fmt(a)+' A，'+(m?'全回路 '+fmt(total):'甲 '+fmt(v))+' W。',
      '甲功率是 I² × 6 Ω，总功率是 UI。串入乙时电流减半，甲功率成为原来的四分之一，总功率成为原来的一半。'];
  });
  for(const [i,un,pn]of [[754,6,3],[878,3,1.5]])add(i,'铭牌旁边的实测曲线',
    i===754?'铭牌给出一对数值，改变实际电压，额定功率会跟着变吗？':'理想电源只带一个负载。拖动端电压，何时达到铭牌状态？',
    [C('铭牌',['原负载','同额定电压、功率减半'])],(v,k,h)=>{
      const w=pn/(1+h),res=un*un/w,power=v*v/res;
      return [frame()+chart(19,131,173,105,5,5)+poly(ary(21,j=>[19+j*8.65,131-j*j/400*99/(1+h)]),blue,3)+
        l(19,131-99/(1+h),192,131-99/(1+h),coral,1.7,'4 5')+
        drag(0,spot(19+173*v/un,131-99*power/pn,gold,9),173/un)+text(100,18,'纵轴 · 功率 W',153)+text(126,151,'端电压 V',121)+
        panel(210,8,139,'额定',un+' V · '+w+' W')+panel(210,72,139,'实际功率',fmt(power)+' W')+
        b(209,k?71:7,141,55,"none",9,k?teal:coral,2)+bar(216,140,122*(k?power:w)/pn,9,k?teal:coral)+rail(0,v,0,un,176,22,154)+choice(1,k,k?'对照额定':'看实际',274,176,136),
        '等效电阻 '+fmt(res)+' Ω。'+(k?'实测':'铭牌')+'显示 '+fmt(k?power:w)+' W。实际端电压 '+v+' V。',
        '按定值电阻近似，R＝额定电压的平方÷额定功率，实际功率＝实际电压的平方÷R。只有实际电压与额定值相等时达到额定状态。'];
    });
  add(841,'漏掉一次读数会怎样','前两次电阻读数为 9.8 Ω 和 10.2 Ω。拖动第三次读数，切换参与平均的次数。',[R('共同偏移',-1,1,0,'Ω',.2)],(a,k,h)=>{
    const xs=[9.8+h,10.2+h,10+a+h],mean=10+h+(k?0:a/3),y=z=>75-24*(z-10);
    return [frame()+chart(17,133,197,110,4,5)+l(17,y(mean),214,y(mean),teal,3)+
      by(xs,(v,i)=>i===2?grip(177,y(v),0,-24,true):dotReading(i,v))+
      panel(225,9,125,'纳入 '+(3-k)+' 组',fmt(mean)+' Ω')+panel(225,78,125,'第三次',fmt(xs[2])+' Ω')+
      tabs(1,k,['三次均值','仅前两次']),
      '三次为 '+xs.map(v=>fmt(v)).join('、')+' Ω。按 '+(3-k)+' 组求平均得 '+fmt(mean)+' Ω。',
      '有效读数不能无故删掉。共同偏移 '+fmt(h)+' Ω 会保留在平均值中。取平均能减小一部分随机波动，不能消去系统偏差。'];
    function dotReading(i,v){return spot(57+60*i,y(v),blue,8)}
  });


  // Topology is a common-branch plus two-device graph. In series every
  // switch is on the same path; in parallel each branch has its own break.
  const networkTasks=[
    [145,'两灯同时熄灭就一定串联吗','只动总开关，然后只断开甲。哪次观察能排除一种接法？','compare'],
    [182,'一处总控，两处独控','要求总开关能同时关灯，甲单独断开时乙仍能亮。图中试一次，再检查三种预设状态。','proof'],
    [202,'折叠导线，接点还相同吗','点开关再折叠线路。比较两灯的两端是不是接回同一对节点。','layout'],
    [403,'从公共段进入分支','先开一条通路，逐个改变三个触点。选中待查的开关，预看它反向时两灯的状态。','predict'],
    [444,'一灯断路时另一灯会怎样','设置一个灯内部断路，再试开关。哪个接法能把故障限制在一条支路？','break'],
    [712,'从模型看独立支路','用两个低压指示灯代表两个房间。切换房间，观察各自灯和开关的关系。','room'],
    [799,'有了观察记录能否排除接法','对照说法和灯态，切换连接。一次两灯全亮能否区别两种接法？','evidence'],
    [800,'逐条沿着闭合路径走','用滑柄沿回路看一圈。串联时同一条路先后经过什么，并联时中间有几条分路？','trail'],
    [804,'教室分区照明模型','每灯代表一个照明区。改变靠窗区开关，检查走廊侧能不能独立照明。','class'],
    [855,'一组停用后，另一组呢','模拟某个负载断开，两只灯都不亮时，先看哪段开关？','isolate'],
    [2884,'把弯线拉直再判断','线条折回来会不会多出一条分支？保持开关状态，切换布局。','jog']
  ];
  const powered=(k,s,a,h)=>k?[!!s&&!!a,!!s&&!!h]:[!!(s&&a&&h),!!(s&&a&&h)];
  const lampNames=active=>active.map((on,j)=>(j?'乙':'甲')+(on?'亮':'灭')).join('、');
  for(const [i,title,task,mode]of networkTasks){
    const extra={
      compare:C('对照',['本接法','另一接法']),
      proof:C('验收',['都闭合','甲断开','总断开']),
      layout:C('导线',['直线','折叠']),jog:C('导线',['展开','绕行'],1),
      predict:C('如果改变',['总开关','甲开关','乙开关']),
      break:C('断路',['正常','甲内部','乙内部']),isolate:C('停用',['正常','甲内部','乙内部'],1),
      evidence:C('观察记录',['两灯亮','只甲亮','只乙亮']),
      room:C('房间',['甲室','乙室']),class:C('分区',['靠窗','走廊侧']),
      trail:R('追踪进度',0,12,4,'格')
    }[mode];
    add(i,title,task,[extra],(k,s,a,h,v)=>{
      const broken=mode==='break'||mode==='isolate',missing=broken?v:0,fold=(mode==='layout'||mode==='jog')&&v;
      const active=powered(k,s,a&&missing!==1,h&&missing!==2),any=active.some(Boolean),bright=k?1:.25;
      const root=net([[53,28],[13,28],[13,74]],any)+net([[13,74],[13,127]],active[1])+net([[65,28],[124,28]],any)+net([[154,28],[223,28],[223,74]],any)+net([[223,74],[223,127]],active[1])+bat(59,28)+contact(139,28,1,s,'总');
      const stop=(x,y,j)=>tap(4,missing?0:j+1,at(x,y,b(-16,-12,32,24,paper,1)+l(-12,-10,12,10,blood,3)+l(-12,10,12,-10,blood,3)));
      const bulb=(x,y,j)=>missing===j+1?stop(x,y,j):broken?tap(4,j+1,lamp(x,y,active[j]?bright:0)):lamp(x,y,active[j]?bright:0);
      const path=(j)=>{
        const y=j?127:74,x=fold?(j?108:132):68,light=fold?(j?176:63):161;
        if(fold&&j===0)return net([[13,y],[117,y]],active[j])+bulb(63,y,0)+contact(x,y,2,a,'甲')+
          net([[147,y],[188,y],[188,y-17],[223,y-17],[223,y]],active[j]);
        return net([[13,y],[x-15,y]],active[j])+contact(x,y,j+2,j?h:a,j?'乙':'甲')+net([[x+15,y],[223,y]],active[j])+bulb(light,y,j);
      };
      const dual=path(0)+path(1)+d(13,74,4,ink)+d(223,74,4,ink);
      const single=net([[13,74],[48,74]],any)+contact(63,74,2,a,'甲')+net(fold?[[78,74],[152,74],[152,98],[118,98],[118,127],[152,127]]:[[78,74],[118,74],[118,127],[152,127]],any)+
        contact(167,127,3,h,'乙')+net([[182,127],[223,127]],any)+bulb(99,74,0)+bulb(203,127,1);
      // In the one-path drawing only the upper part of the left return wire is used.
      const terminal=k?root:net([[53,28],[13,28],[13,74]],any)+net([[65,28],[124,28]],any)+net([[154,28],[223,28],[223,127]],any)+bat(59,28)+contact(139,28,1,s,'总');
      const serial=single;
      let sample=active,name='',reason='',layer='';
      if(mode==='compare'){
        sample=powered(v?1-k:k,s,a,h);name=v?'另一接法':'当前接法';
        reason='任意接法都可能同时亮灭。需要保持总闭合，分别断开一个灯的支路开关。';
      }else if(mode==='proof'){
        sample=powered(k,+(v!==2),+(v!==1),1);name=['全闭合','断甲试验','总断开'][v];
        reason=k?'并联可满足这两项要求。总开关在公共段，支路可单独断开。':'串联可以集中关闭，但不能让两个指示灯独立工作。';
      }else if(mode==='predict'){
        sample=powered(k,v===0?!s:s,v===1?!a:a,v===2?!h:h);name='改'+['总','甲','乙'][v]+'后';
        reason='只改变一个开关，用右栏预测结果与操作后的灯态核对。总开关断开时两条路都不完整。';
      }else if(broken){
        sample=powered(k,s,a,h);name='移除故障后';
        reason=['没有额外断路。','甲灯位置断路。','乙灯位置断路。'][v]+'串联任一点断开，全回路就断开，并联中其他支路仍可通电。';
      }else if(mode==='evidence'){
        sample=[[true,true],[true,false],[false,true]][v];name='观察记录';
        reason=(sample.every((a,j)=>a===active[j])?'当前图与记录一致。':'当前图与记录不同。')+(v?'理想单一路径不能只亮一灯。':'两灯全亮不能唯一确定接法。');
      }else if(mode==='room'||mode==='class'){
        name=(mode==='room'?['甲室','乙室']:['靠窗','走廊侧'])[v];
        layer=at(246,93,r(2,j=>b(j*52,0,48,49,active[j]?sand:ice,5,j===v?navy:muted,j===v?3:1)+r(2,t=>b(6+j*52,8+18*t,36,9,active[j]?gold:paper,2))));
        reason=name+'对应'+(v?'乙':'甲')+'灯。'+(k?'它受总开关及自己的开关控制。':'串在同一路上时，另一处断开也会受影响。');
      }else if(mode==='trail'){
        name=v+' / 12 格';
        const tracks=k?[[[14,28],[14,74],[223,74],[223,28]],[[14,28],[14,127],[223,127],[223,28]]]:[[[14,28],[14,74],[118,74],[118,127],[223,127],[223,28]]];
        layer=by(tracks,(p,j)=>active[j]?track(p,v/12):'')+bar(245,146,v*8,5,orange);
        reason='移动点仅标记外部路径，不表示真实电流传播速度。未闭合的通路上不显示移动点。';
      }else{
        name=fold?'导线绕行':'导线展开';
        reason='比较导线连接的节点，改变画法并不会改变串、并联。两只灯接回同一对分支节点才是并联。';
      }
      const twin=by(sample,(on,j)=>lamp(269+j*50,112,on ? .8 : 0,.73));
      const panelArt=layer&&mode!=='trail'?layer:twin+layer;
      const aux=extra.labels?tap(4,(v+1)%extra.labels.length,b(240,62,112,85,'transparent',4)+panelArt):panelArt;
      return [frame()+b(3,4,230,152,paper,9)+terminal+(k?dual:serial)+
        tag(296,22,k?'两条支路':'单一路径',114)+text(296,52,'实际 '+lampNames(active),119,navy,13)+
        text(296,79,name,115,slate,13)+aux+
        (mode==='trail'?rail(4,v,0,12):tabs(4,v,extra.labels)),
        (k?'并联':'串联')+'，总、甲、乙开关依次为'+[s,a,h].map(q=>q?'合':'断').join('、')+'，'+lampNames(active)+'。'+name+' · '+lampNames(sample)+'。',
        reason+' 同样的理想指示灯和电源，点图中触点可逆向检查。'];
    });
  }
  add(46,'三个电流位置，一对电阻','点甲、乙与公共段，分别读取电流。保持两只电阻不变，比较两种接法。',[C('取样',['公共','甲','乙'])],(a,h,v,k,j)=>{
    const vals=k?[v/a+v/h,v/a,v/h]:[v/(a+h),v/(a+h),v/(a+h)];
    return [frame()+net([[95,27],[20,27],[20,112],[207,112],[207,27],[107,27]])+bat(101,27)+
      (k?net([[20,72],[207,72]])+resistor(109,72,a,blue)+resistor(109,112,h,coral):
        resistor(70,112,a,blue)+resistor(154,112,h,coral))+
      by(k?[[20,44],[64,72],[163,112]]:[[20,44],[70,78],[154,78]],([x,y],i)=>tap(4,i,(i===j?d(x,y,16,"none",tan,2):"")+pin(x,y,['总','甲','乙'][i],i===j?ochre:navy)))+
      panel(226,9,126,'所选电流',fmt(vals[j])+' A')+panel(226,77,126,'电源端电压',v+' V')+
      bar(18,144,180*a/40,4,blue)+bar(18,151,180*h/40,4,coral)+rail(2,v,.2,6,177,18,162)+choice(3,k,k?'改为串联':'改为并联',268,177,153),
      (k?'并联':'串联')+' '+v+' V，甲 '+a+' Ω，乙 '+h+' Ω。所选'+['公共段','甲','乙'][j]+'电流约 '+fmt(vals[j])+' A。',
      '甲、乙两端电压约 '+fmt(vals[1]*a)+' V 和 '+fmt(vals[2]*h)+' V。'+(k?'两支路电流之和等于干路电流。':'各处电流相同，两电阻分压相加等于电源电压。')];
  });
  add(199,'沿支路移动电流表','一条支路为 0.4 A。改变另一条的电流，点选任一取样点。', [R('甲支路',.1,.5,.2,'A',.1)],(k,a)=>{
    const vals=[a+.4,a,.4,a,a+.4];
    return [frame()+net([[93,23],[16,23],[16,122],[210,122],[210,23],[105,23]])+bat(99,23)+net([[16,74],[210,74]])+
      lamp(115,74,a)+lamp(115,122,.4)+by([[16,47],[67,74],[67,122],[162,74],[210,47]],([x,y],j)=>tap(0,j,pin(x,y,k===j?'A':j+1,k===j?ochre:navy)))+
      dial(290,68,vals[k],1,'读数','A')+tag(290,132,['干路','甲灯前','乙灯前','甲灯后','干路'][k],117)+rail(1,a,.1,.5),
      '甲 '+a+' A，乙 0.4 A。第 '+(k+1)+' 点读数 '+fmt(vals[k])+' A。',
      '同一支路无新分叉，灯前后电流一样。分出之前与汇合之后均为 '+fmt(a+.4)+' A。'];
  });
  add(235,'点两端读电压','A、B、C 三点以 C 为参考。改变 B 的电势，再把测量顺序倒过来。',[R('B 电势',1,4,2,'V')],(k,z)=>{
    const pts=[[0,1],[1,2],[0,2],[1,0]][k],[s,h]=pts,vs=[5,z,0],y=q=>130-q*21;
    return [frame()+poly(vs.map((v,j)=>[36+90*j,y(v)]),muted,7)+by(vs,(v,j)=>tap(0,(k+1)%4,
      pin(36+j*90,y(v),'ABC'[j],j===s?blood:j===h?blue:slate)+text(36+j*90,y(v)+(j===0?33:-20),v+' V',44)))+
      arrow(271,y(vs[s]),271,y(vs[h]),s>h?blue:coral,4)+text(318,79,mag(vs[s]-vs[h])+' V',68)+
      tabs(0,k,['A B','B C','A C','B A']),
      '以 C 为零，B 为 '+z+' V。'+vs[s]+' − '+vs[h]+' ＝ '+fmt(vs[s]-vs[h])+' V。',
      '两端顺序颠倒，读数符号相反。A 到 B 和 B 到 C 的电压之和始终是 5 V。'];
  });
  add(209,'断开后哪里仍有电压','理想电源串联一个电阻和开关。点触点，再选择电源或负载两端。',[C('测量',['电源','负载','开关'])],(k,u,j)=>{
    const v=[u,k*u,(1-k)*u][j];
    return [frame()+net([[91,33],[22,33],[22,116],[204,116],[204,33],[159,33]],k)+net([[103,33],[129,33]],k)+bat(97,33)+contact(144,33,0,k,'')+
      resistor(108,116,10)+tag(105,76,fmt(k*u/10)+' A',97)+
      b([73,72,122][j],[10,96,10][j],[46,72,47][j],[46,40,46][j],'none',5,ochre,2)+
      dial(287,70,v,6,'所选两端','V')+bar(235,126,u*18,9,teal)+rail(1,u,1,6),
      '端电压 '+u+' V，开关'+(k?'闭合':'断开')+'。'+['电源','负载','开关'][j]+'两端 '+fmt(v)+' V。',
      '电流取决于闭合通路。开关断开时电源两端仍有电压，电阻中无电流，理想断点承受全部电源电压。'];
  });
  add(357,'两盏灯都灭了，哪一段不通','只读理想模型。点灯切换单处断路，保持电源不变，分别检查两只灯的电压。',[C('电压表',['甲两端','乙两端'])],(k,u,j)=>{
    const v=k?(k===j+1?u:0):u/2;
    return [frame()+net([[95,26],[21,26],[21,106],[206,106],[206,26],[107,26]],!k)+bat(101,26)+
      r(2,i=>tap(0,k===i+1?0:i+1,at(67+i*95,106,k===i+1?b(-16,-9,32,18,paper,2)+l(-14,0,14,-19,blood,3):lamp(0,0,k?0:.65))))+
      at(67+j*95,106,poly([[-29,0],[-29,-41],[29,-41],[29,0]],slate,2)+pin(0,-41,'V'))+
      dial(288,71,v,6,'所测电压','V')+bar(235,125,u*18,9,blue)+tabs(0,k,['正常','甲断路','乙断路']),
      '电源 '+u+' V，'+['两灯相同','甲断路','乙断路'][k]+'，'+(j?'乙':'甲')+'两端 '+v+' V。',
      '本模型只允许一处内部断路，电压表理想。断路时两灯都没有电流，全部电源电压落在断开的一段。'];
  });


  // The area of each step is one interval's contribution, using a single
  // power scale. The plotting window can zoom around a short run.
  const energySet=[
    [105,'电能表的一格有多大','设一次运行。调到 1 kW、1 h，读两种单位的电能。再把功率减半，试着恢复电能表的读数。','功率从瓦换为千瓦需除以 1000，小时换成秒则乘 3600。'],
    [174,'电能随运行时间积累','从 800 W 开始，横拖运行时间，比较单次与累计的读数。','每一次的工作状态相同，电表增量与运行次数成正比。'],
    [727,'Power 和 electrical energy','拖动纵轴查看铭牌功率，横拖改变使用时间。两次的功率能直接相加当能量吗？','Power 对应 W，electrical energy 可用 J 或 kWh。'],
    [784,'从瓦秒到度数','把每次时长改为半小时，再做两次，读瓦秒与千瓦时。','1 W＝1 J/s，所以 1 W·s＝1 J，1 kWh＝3 600 000 J。'],
    [929,'灯具上写的是哪一个量','先按铭牌功率稳定工作，再改时长。比较纵轴、图中面积和电表累计值各自对应的单位。','W 是功率单位。纵轴以 W 计，横轴以 h 计，所以单次面积以 Wh 计。'],
    [747,'一秒做的功和全部电功','框出单位时间的电功，再对照整块面积。反推需满足什么条件？','电功除以通电时间得到平均电功率，时间为零时不能相除。'],
    [756,'玩具电机输入电能','时间先设成一秒，试算多次。再改变时间，看每秒的输入会不会改变。','输入电功率描述电流做功的快慢，不能把输入的电能都算成电机对外做的机械功。'],
    [760,'纯电热器里的功和热','假设输入全部转化为热量，拖动横轴与纵轴，核对热量与输入电功的关系。','按纯电阻模型，产生的热量等于输入电功。物体吸收的热量还要看向周围散失了多少。'],
    [790,'灯亮了多久，转化了多少电能','保持灯的功率不变，把照明时间加倍。读出一个时段及全部时段的输入电功。','电流做的功等于转化的电能，包含灯向外发出的光和产生的热等。']
  ];
  for(const [i,name,prompt,note]of energySet){
    const [power,time]=presets[routes[i][2]],seconds=time.unit==='s',PM=power.max,TM=time.max;
    add(i,name,prompt,[C('时间窗',['全程刻度',seconds?'前 10 秒':'前 4 小时'],seconds?0:1)],(power,time,n,win)=>{
      const sec=time*(seconds?1:3600),joules=sec*power,unit=seconds?'s':'h',visible=win?(seconds?10:4):TM;
      const pos=27+174*Math.min(1,time/visible),top=131-power*98/PM,unitTime=Math.min(time,1)*174/visible;
      const input=seconds?fmt(joules*n)+' J':fmt(joules*n/3600000,7)+' kWh';
      return [frame()+chart(27,131,174,98,4,5)+bar(27,top,pos-27,131-top,aqua)+bar(27,top,unitTime,131-top,tan)+
        l(27,top,201,top,teal,2,'4 4')+grip(27,top,0,-98/PM,true)+grip(pos,131,1,174/visible)+
        text(104,17,fmt(power)+' W',145,teal)+text(122,154,'0 – '+visible+' '+unit+(time>visible?' · 已截取':''),171)+
        panel(216,6,137,i===760?'本次发热量':'一次电功',fmt(joules)+' J',blue)+panel(216,68,137,n+' 次合计',input,jade)+
        r(14,j=>b(216+j*9.7,131,7,15,j<n?teal:muted,2))+
        choice(3,win,win?'看全程':'放大开头',106,178,170)+rail(2,n,1,14,178,230,103),
        power+' W × '+fmt(sec)+' s × '+n+' ＝ '+fmt(joules*n)+' J，约 '+fmt(joules*n/3600,7)+' Wh，约 '+fmt(joules*n/3600000,9)+' kWh。'+
        '横轴窗口 '+visible+' '+unit+'，金色为第一个'+(seconds?'秒':'小时')+'内的部分。',
        note+(time?' 按总电功 ÷ 总时长得 '+power+' W。':' 零时长尚未用电。')+' 累计值始终按完整时长计算。'];
    });
  }
  for(const i of [743,779]){
    const warm=i===743,unit=warm?'min':'h',PM=warm?2400:1200,max=warm?12:24,dt=warm?60:3600;
    add(i,warm?'加热后还有保温':'换挡后怎样接着计量',
      (warm?'加热后进入保温段。':'前一挡结束后切换到另一挡。')+'横拖金色滑柄，试着让两段耗电相等。时长较短时，图会自动放大。',
      [R(warm?'保温时长':'后段时长',0,max,warm?8:2,unit,warm?1:.1),R('后段功率',0,warm?300:600,warm?60:200,'W',10)],
      (p1,t1,n,t2,p2)=>{
        const span=[4,8,12,24,48].find(m=>t1+t2<=m+1e-6),dx=302/span,x=26+dx*t1,z=x+dx*t2,y=111-p1*85/PM,w=111-p2*85/PM;
        const e1=p1*t1*dt/3600,e2=p2*t2*dt/3600;
        return [frame()+chart(26,111,302,85,8,4)+b(26,y,dx*t1,111-y,teal,1)+b(x,w,dx*t2,111-w,tan,1)+
          text(71,16,p1+' W',92,jade)+text(168,16,span+' '+unit,85)+text(270,16,p2+' W',100,ochre)+
          grip(26,y,0,-85/PM,true)+l(x,111,x,134,teal,1.5)+grip(x,134,1,dx)+grip(z,111,3,dx)+
          tag(74,176,fmt(e1,3)+' Wh',136,teal)+tag(214,176,fmt(e2,3)+' Wh',132,ochre)+bar(291,180-2*n,49,2*n,navy)+text(315,196,n+' 次',62,navy,12),
          '横轴满格 '+span+' '+unit+'。每次先 '+t1+' '+unit+'、'+fmt(e1)+' Wh，后 '+t2+' '+unit+'、'+fmt(e2)+' Wh。'+n+' 次共约 '+fmt(n*(e1+e2)/1000,6)+' kWh。',
          (p2>p1?'后段设定功率高于前段，请核对挡位名称。':'')+'两段时间不重叠。电能要分段用各自功率乘对应时间，再求和。'+(warm?'分钟要先除以 60 换成小时。':'')];
      });
  }
  for(const i of [763,780]){
    const light=i===763;
    add(i,light?'每晚少开灯的节电表':'一周的待机账单',
      light?'设每天少开一段照明。改变少开的时长和执行天数，估算实际节电。':'每天有一段待机时间。将待机功率降低一部分，累计七天，看还能省下多少。',
      [R(light?'原计划落实比例':'待机功率降幅',0,100,light?100:50,'%',5)],(w,h,n,f)=>{
        const E=w*h*n;
        return [frame()+b(5,6,211,152,paper,10)+r(14,j=>tap(2,j+1,at(12+29*(j%7),13+70*Math.floor(j/7),
          b(0,0,25,62,j<n?pale:fog,5,j<n?jade:muted)+bar(3,43-h*1.6,19,h*1.6,j<n?sea:muted)+
          (j<n?bar(3,43-h*1.6,19,h*1.6*f/100,teal):'')+text(12,57,j+1,22,j<n?ink:slate,12))))+
          panel(223,10,130,'每天 · '+h+' h',fmt(w*h)+' Wh')+panel(223,73,130,n+' 天可省',fmt(E*f/100,4)+' Wh',jade)+
          bar(230,135,116*w/(light?100:4),8,tan)+rail(1,h,0,24,178,24,175)+rail(3,f,0,100,178,238,93),
          '每天 '+w+' W × '+h+' h，'+n+' 天共计 '+fmt(E)+' Wh。按 '+f+'% 算，节电 '+fmt(E*f/100000,7)+' kWh。',
          '点日历确定天数，深绿为可省部分。'+(light?'每次代表一天，实际少开时长为 '+fmt(h*f/100)+' h。':'待机不是零功率。降低后仍有 '+fmt(w*(1-f/100))+' W。')];
      });
  }
  for(const [i,label,a,h,question]of[
    [178,['运行','待机'],80,5,'一台设备每天分两种状态。调整两个时长，检查能否放进一天，再比较各自可减少的用电。'],
    [731,['甲','乙'],50,800,'先让两个用电器工作同一时长，接着改变其中一个时长。观察哪个条件影响用电排序。'],
    [744,['甲灯','乙灯'],40,8,'设两灯照明效果相同。同一时长能节约多少？改变任一时长，再判断比较是否公平。']
  ])add(i,'两段记录的耗电对照',question,[C('换算',['各按原时长','两段都取甲时长'])],(m,n,k)=>{
    const X=m*a,Y=(k?m:n)*h,Q=Math.max(X,Y,1),plan=i===178;
    return [frame()+by([m,n],(v,j)=>at(0,8+75*j,
      text(82,16,label[j]+' · '+(j?h:a)+' W',140,j?blue:jade)+
      text(274,16,fmt(j?Y:X)+' Wh',129)+l(21,39,181,39,muted,7)+l(21,39,21+160*v/24,39,j?blue:jade,7)+
      grip(21+160*v/24,39,j,160/24)+bar(205,30,142*(j?Y:X)/Q,18,j?blue:jade)))+
      tabs(2,k,['照原记录','甲时长对照']),
      '原记录 '+m+'、'+n+' 小时。'+(k?'都按 '+m+' 小时。':'各按原用时。')+label[0]+' '+X+' Wh，'+label[1]+' '+Y+' Wh，差 '+Math.abs(X-Y)+' Wh。',
      (plan?(m+n>24?'两状态的原用时超过一天，先修订计划。':'原计划另有 '+(24-m-n)+' 小时不计能耗。'):(m===n||k?'已经对齐使用时长。':'时长不相同，不能只比较功率。'))+
      '左侧滑柄保留原始记录。右侧条按当前较大电能统一缩放。'];
  });


  // Split the input ribbon without discarding any energy. The width of
  // each branch is measured on its vertical end section.
  const splitData=[
    [53,'吊起货物，还是连筐也要提升','货物','假设额外功的一半用于提升空筐。把空筐改列为任务的一部分，再对照效率。','筐也算目标','只算货物'],
    [99,'热机输出轴的功去了哪里','轴功','同一工况下按燃料放热量核算。改变有用占比，看轴功与其余转移的能量。','看其余','看轴功'],
    [130,'电动机内部的几条去路','机械功','电功除机械功外，还有线圈发热与其他损耗。改变余量向线圈分配的比例。'],
    [159,'百分之百是假象吗','有用功','拖动占比到 99.6%，然后在显示器上切换精度。看额外功的数值，检查是否仍有额外功。','保留一位','取整数'],
    [728,'照明的能量去向','可见光','拖动输入电能和占比，分辨可见光和其他去向。','看其余','看光能'],
    [739,'热量是不是有用的','目标热量','把一台加热器的有用热转作环境散热，比较相同热量对不同任务的意义。','改变任务','只看加热'],
    [746,'水轮机带动水泵能回到原位吗','轴功','水轮机带动水泵。再让泵有一定损耗，算一轮后还差多少能量才能回到原位。'],
    [772,'照明目标相同时的能耗','有效光能','假定另一盏灯有一半输入转为所需光能。保持光能目标相同，比较两灯消耗。','与另一灯比较','查看本灯'],
    [833,'看清功与效率的单位','有用功','试着改变总功而保持占比，再反过来做。查看量纲，哪一个量用焦耳表示？','读机械效率','读机械功'],
    [839,'提升过程的功如何分','提货','改变额外功中克服摩擦的占比，看余下多少可用于提升吊具。']
  ];
  for(const [i,title,task,prompt,other,first]of splitData){
    const [energy]=presets[routes[i][2]],unit=energy.unit;
    const mode=other?C('比较',[first,other]):R(i===130?'余量中线圈发热占比':i===746?'水泵效率':'额外功中摩擦占比',0,100,i===746?80:50,'%',5);
    add(i,title,prompt,[mode],(input,f,k)=>{
      const goal=input*f/100,rest=input-goal;
      const show=v=>fmt(v,4)+' '+unit;
      let title=task,q=goal,label='其他去向',why='',branch='';
      const fraction=k/100;
      if(i===53){
        q+=k*rest/2;title=k?'连筐提升':'仅提升货物';
        why='提升筐用 '+show(rest/2)+'。改变任务边界可以改变有用功与额外功的划分，但不会改变输入总量。';
      }else if(i===99){
        label='其余能量';why='分母是该工况的燃料放热，分子是有效机械功。其余可能随废气或冷却过程向外转移。';
      }else if(i===130||i===839){
        const part=i===130?'线圈发热':'克服摩擦';
        branch=bar(244,150,102*fraction,6,coral);why=part+' '+show(rest*fraction)+'，'+(i===130?'其他损耗':'提升吊具')+' '+show(rest*(1-fraction))+'。'+
          (i===130?'仅知道电动机输入电能与机械功，不能唯一确定线圈热量。':'提升任务只计入货物增加的重力势能。');
      }else if(i===159){
        label='额外功';why='取整显示 '+Math.round(f)+'%，原始值 '+f+'%。'+(rest>1e-9?'仍有 '+show(rest)+' 的额外功。':'这是无损耗的理想边界。');
      }else if(i===728){
        why='总输入含可见光和其他去向。亮度还和光谱以及空间分布有关。';
      }else if(i===739){
        why=k?'如果任务改成输出机械功，这台纯电阻加热器没有目标机械输出。热量此时不计入有用输出。':'电热器为了传热给目标物体，散到周围环境的部分不计入有用热量。';
        if(k){title='机械输出';q=0;label='全部热量'}
      }else if(i===746){
        q=goal*fraction;title='回到水中';label='补足缺口';
        branch=bar(244,150,102*fraction,6,coral);
        why='轴功 '+show(goal)+'，水泵效率 '+k+'%，将 '+show(q)+' 传回。要恢复原状态仍需补 '+show(input-q)+'，未计其他损耗。';
      }else if(i===772){
        why='维持 '+show(goal)+' 的目标光能，50% 的灯需 '+show(2*goal)+' 输入，比本灯'+(2*goal>input?'多':2*goal<input?'少':'相差')+' '+show(Math.abs(2*goal-input))+'。其余能量仍在，但不再全可用于照明。';
      }else{
        label='额外功';why='机械功是能量转移的量度，单位是 J。效率是两项功的比值，无单位。总功改变而效率不变时，有用功成比例变化。';
      }
      const wide=104*input/energy.max,good=104*q/energy.max,lost=wide-good,y0=83-wide/2;
      const fork=(y,h,Y,c)=>h>1e-7?p('M22 '+y+'H99C155 '+y+' 155 '+Y+' 220 '+Y+'v'+h+'C155 '+(Y+h)+' 155 '+(y+h)+' 99 '+(y+h)+'H22Z',c):'';
      const detail=i===159?'显示 '+(k?fmt(f,1):String(Math.round(f)))+'%':i===833&&k?'效率 '+f+'%':i===772&&k?'另一灯 '+show(2*goal):'输入 '+show(input);
      const active=other&&k&&(i===728||i===99);
      return [frame()+fork(y0,good,12,teal)+fork(y0+good,lost,148-lost,tan)+
        tag(72,84,detail,132)+panel(229,8,125,title,show(q),jade)+panel(229,87,125,label,show(input-q),ochre)+
        (other?tap(2,1-k,b(227,active?85:6,129,57,'none',9,k?ink:blue,2)+
          l(270,75,314,75,muted,3)+d(292+(k?22:-22),75,6,navy)+b(228,8,125,129,'transparent')):branch)+
        rail(1,f,0,100,177,25,162)+(other?choice(2,k,k?first:other,282,176,140):rail(2,k,0,100,177,237,95)),
        '原有用占比 '+f+'%，输入 '+show(input)+'。'+(other?mode.labels[k]:mode.name+' '+k+'%')+'，'+title+' '+show(q)+'，'+label+' '+show(input-q)+'。'+detail+'。',
        why+' 输入和各去向在同一过程核算。100% 用来表示理想边界。'];
    });
  }
  for(const [i,prompt]of[
    [100,'设工作段功率恒定。拖动平台的终点，比较计入与不计入停顿时的平均功率。'],
    [817,'移动时累计做功，停在终点后不再增加。先找移动时间，再从出发时刻算到记录结束。'],
    [782,'沿纵轴读功 W，单位是焦耳。再看斜率，哪一个量用瓦特作单位？']
  ]){
    const [W,T]=presets[routes[i][2]],dx=184/(T.max+12),dy=99/W.max;
    add(i,'工作段与全程的平均功率',prompt,[C('比较线',['全程平均','工作段平均'])],(w,time,pause,k)=>{
      const end=22+dx*time,out=end+dx*pause,y=128-dy*w;
      return [frame()+chart(22,128,184,99,6,5)+text(109,15,'累计功 · J',138)+text(114,154,'时间 · s',134)+
        poly([[22,128],[end,y],[out,y]],teal,4)+l(22,128,k?end:out,y,coral,2.3,'4 5')+
        l(end,128,end,y,slate,1,'3 4')+grip(end,128,1,dx)+grip(out,y,2,dx)+
        panel(222,9,132,'工作 '+time+' s',fmt(w/time)+' W')+panel(222,80,132,'全程 '+(time+pause)+' s',fmt(w/(time+pause))+' W')+
        b(220,k?7:78,136,57,'none',9,coral,2)+tabs(3,k,['全程平均','工作段平均']),
        (k?'工作段':'全程')+'。工作 '+time+' s，停顿 '+pause+' s。'+w+' J ÷ '+(k?time:time+pause)+' s ≈ '+fmt(w/(k?time:time+pause))+' W。',
        '红虚线对应选定窗口的平均功率。停顿中目标功不增加。'+(pause?'停顿越长，同样的功在全程中摊得越薄。':'此时两个时间窗口重合。')];
    });
  }
  const trolley=(x,y)=>at(x,y,b(-21,-20,42,23,navy,4)+b(-19,-18,38,15,sand,3)+r(2,j=>d(-13+j*26,7,6,slate,navy,2)+d(-13+j*26,7,2,paper)));
  for(const [i,task]of[
    [882,'把力调大，先不让小车移动。接着横拖小车，检查力做功的两个条件。'],
    [884,'沿同一条轨道运动。保持力与位移同向，改变任一量，观察焦耳数怎样变化。'],
    [937,'让小车向右运动，点按下方三种力向。观察哪种方向下这支力不做功。']
  ])add(i,'只算这一支力做的功',task,[],(force,s,k)=>{
    const F=force*1.48,x=70+36*s,dx=1-k,work=force*s*dx;
    return [frame()+l(29,115,329,115,slate,4)+r(7,j=>l(70+j*36,115,70+j*36,124,slate,2)+text(70+j*36,142,j,28))+
      (s?dim(trolley(70,101),.28)+arrow(70,69,x,69,teal,3):'')+
      drag(1,trolley(x,101),36)+at(x,92,arrow(0,0,F*dx,k===1?-F:0,blood,4))+
      tag(82,17,force+' N',136,berry)+tag(277,17,fmt(work)+' J',137)+text(328,143,'m',34)+
      tabs(2,k,['同向','垂直','反向']),
      '向右 '+s+' m，力 '+force+' N '+['向右','竖直','向左'][k]+'，沿力方向的位移分量 '+fmt(dx*s)+' m，功 '+fmt(work)+' J。',
      (!s?'小车没有位移，力再大也不做功。':k===1?'垂直于位移，沿力方向没有位移。':k?'此力阻碍运动，所做功为负。':'力与位移同向，做正功。')+' 此处只研究所示力，不画其他力。'];
  });
  add(213,'定功率牵引的速度和力','横拖车速，红箭头表示牵引力。保持输出功率，观察一秒路程与牵引力的乘积。',[R('观察时长',1,5,1,'秒')],(v,w,time)=>{
    const F=w/v,x=39+v*33;
    return [frame()+b(8,5,344,89,paper,8)+l(19,79,339,79,slate,4)+trolley(x,65)+arrow(x,55,x+1.48*F,55,coral,4)+
      arrow(39,25,x,25,jade,3)+grip(x,78,0,33)+text(293,24,'一秒路程',94)+
      panel(9,100,157,'牵引力',fmt(F)+' N',coral)+panel(177,100,173,time+' 秒内的功',fmt(w*time)+' J',jade)+
      rail(2,time,1,5,177,28,300),
      '速度 '+v+' m/s，输出 '+w+' W，牵引力约 '+fmt(F)+' N。'+time+' s 通过 '+(v*time)+' m，牵引功 '+w*time+' J。',
      '匀速直线运动，牵引力与速度同向。P＝Fv，所以 F＝P/v。观察再久也不改变同一状态下的力。'];
  });
  add(851,'输入功率和有用功','每格表示一秒的能量，拖动计时条逐秒累加。改变效率后，比较输入功率和输出功率。',[],(w,f,time)=>{
    const goal=w*f/100;
    return [frame()+r(10,j=>tap(2,j+1,at(10+j*34,143,
      b(0,-113,27,113,paper,5)+b(1,-w*.9,25,w*.9,j<time?tan:muted,3)+bar(1,-goal*.9,25,goal*.9,j<time?jade:sea)+text(14,16,j+1,23))))+
      text(94,18,'输入 '+w+' W',150,ochre)+text(258,18,'输出 '+fmt(goal)+' W',168,jade)+rail(2,time,1,10,180),
      time+' s 输入 '+w*time+' J，效率 '+f+'%，完成有用功 '+fmt(goal*time)+' J。',
      '浅色格在所选时长之外，不计总量。每秒输入 '+w+' J，有用部分 '+fmt(goal)+' J。功率是每秒转移的能量，效率是有用部分占输入的比例。'];
  });


  // Ideal simple machines: radii and arms are measured from the axis;
  // work references the same lift and does not include wheel inertia.
  const wheel=(x,y,a,rad=15)=>at(x,y,d(0,0,rad,paper,slate,2)+d(0,0,rad-3,ice,blue,1.1)+
    r(4,j=>at(0,0,l(0,0,rad-3,0,j?sea:coral,2.7),1,a+j*90))+d(0,0,3,navy));
  for(const i of [2781,3355])add(i,i===2781?'手推大轮，还是推小轴':'轮和轴转过同一个角',
    '拖动两侧半径，看同轴的两个接触点转过相同角度时各走多远。可交换动力与负载的位置。',[
      C('施力处',['原动力臂','交换两臂']),R('转过角度',0,180,90,'°',15)],(a,c,k,turn)=>{
      const A=k?c:a,H=k?a:c,F=12*H/A,S=turn*Math.PI/180;
      const ring=(r,v)=>d(0,0,r,v,navy,1.5)+rays(r);
      function rays(q){return r(8,j=>at(0,0,l(0,0,q-1,0,paper,1.7),1,-turn+j*45))}
      const circles=at(92,81,(A>=H?ring(A*8,sea)+ring(H*8,tan):ring(H*8,tan)+ring(A*8,sea))+d(0,0,4,navy)+
        arrow(-A*8,0,-A*8,46,jade,3)+arrow(H*8,0,H*8,46,berry,3)+
        grip(-A*8,0,k?1:0,-8)+grip(H*8,0,k?0:1,8)+at(0,0,d(-A*8,0,4,jade)+d(H*8,0,4,blood),1,-turn));
      return [frame()+circles+panel(184,7,166,'动力臂 '+A+' cm',fmt(F)+' N',jade)+panel(184,68,166,'阻力臂 '+H+' cm','12 N',berry)+
        bar(187,129,5*A*S,7,teal)+bar(187,143,5*H*S,7,berry)+rail(3,turn,0,180,177,26,127)+choice(2,k,'交换两臂',266,178,157),
        (k?'两臂交换后，':'')+'动力约 '+fmt(F)+' N，转 '+turn+'°，两处弧长分别约 '+fmt(A*S)+' 与 '+fmt(H*S)+' cm。',
        '两处的力都沿切线，动力 × '+A+'＝12 × '+H+'。'+(A>H?'动力臂长，省力但移动较远。':A<H?'动力臂短，要用更大的力，手移动较近。':'力臂相同，两力大小相等。')+' 忽略摩擦，点表示轮缘的跟随标记。'];
    });
  for(const [i,title,q]of[
    [2832,'从手柄追踪工具另一端','把支架看成一只撬动工具。点压手柄与负载，看支点两边向哪里运动。'],
    [3025,'在杠杆上定位三个点','点开支点、手的施力点和重物的接触点。分别把两个力点向支点移一格。'],
    [3026,'把杠杆调整到平衡','改变两臂长度，再调手的力。找出两端正好平衡的位置。']
  ])add(i,title,q,[R('实际动力',1,72,i===2832?9:6,'N',.5),C('定位',['手','支点','负载'],i===3025?1:0)],(a,h,u,j)=>{
    const x=193-20*a,z=193+20*h,F=12*h/a,torque=u*a-12*h;
    return [frame()+tag(82,17,'实际 '+u+' N',149,teal)+tag(269,17,'平衡需 '+fmt(F)+' N',167)+
      p('M193 96L177 134H209Z',slate)+l(14,96,332,96,navy,9)+r(15,k=>d(33+k*20,96,2,paper))+
      l(193,54,193,92,slate,1.5,'3 4')+l(193,54,x,54,jade,3)+l(193,54,z,54,blood,3)+
      arrow(x,62,x,85,jade,3)+arrow(z,62,z,85,berry,3)+
      grip(x,96,0,-20)+grip(z,96,1,20)+d(193,96,6,paper,ochre,2)+
      (torque?arrow(37,126,37,torque>0?145:108,teal,3)+arrow(326,126,326,torque>0?108:145,berry,3):'')+
      text(104,142,a+' cm',83,jade)+text(274,142,h+' cm',83,berry)+
      target([x,193,z][j],96,15)+tabs(3,j,['手的施力点','支点','重物接点']),
      ['动力点','支点','阻力点'][j]+'。动力矩 '+fmt(a*u)+' N·cm，阻力矩 '+12*h+' N·cm。'+(torque?torque>0?'左端有下降趋势。':'右端有下降趋势。':'两侧平衡。'),
      '水平杆，负载 12 N，忽略自重和摩擦。力与杆垂直，动力 × '+a+' ＝ 12 × '+h+' 时平衡，所需动力约 '+fmt(F)+' N。'+
      (F<12?'动力臂更长，省力。':F>12?'动力臂更短，费力。':'两臂相等。')+' 图示起始趋势，不模拟持续加速。'];
  });
  const rigNames=['直接拉','定滑轮','单动轮','三段组'];
  for(const [i,name,prompt,focus]of[
    [2902,'工程方案能完成任务吗','给定 30 N 的最大拉力和 60 cm 行程。切换方案，检查力与行程能否同时满足要求。',2],
    [2918,'跟着轮心找改变的方向','看定滑轮中心。拖动重物，看绳端往哪边移动，再与直接拉比较。',0],
    [3084,'只数向上支承的绳段','对比直接拉和单动轮。描出和动轮一起走的部分，数一数有几段绳在支承它。',1],
    [3144,'改变绕法，跟踪同一段提升','切换装置，拖动吊重，比较绳端方向、行程和移动轮心。',0],
    [3314,'省下力，付出多少距离','让重物升高相同高度，核对输入功与提升功。再试试给定拉力与行程限制。',2]
  ])add(i,name,prompt,[C('图层',['看行程','看支承','看约束'],focus)],(k,h,G,layer)=>{
    const n=[1,1,2,3][k],F=G/n,s=n*h,work=G*h/100,down=k===1;
    const X=[76,56,80,103][k],Y=115-h,y=[105-h,58+h,102-2*h,108-3*h][k],x=[76,96,96,119][k];
    const rope=navy,flank=(x,a,h)=>l(x,a,x,h,rope,3),back='#abbbc3';
    const base=b(8,5,144,151,paper,10)+b(26,10,110,6,slate,2)+
      r(4,j=>l(14,147-j*10,21,147-j*10,j?muted:blue,1.8))+l(19,147,19,117,muted,1.3);
    let cable='';
    if(k===0)cable=flank(76,y,Y+17);
    if(k===1)cable=flank(76,15,38)+wheel(76,38,h*180/Math.PI/20,20)+p('M56 '+(Y+17)+'V38A20 20 0 0 1 96 38V'+y,'none',rope,3);
    if(k===2)cable=wheel(80,Y,-h*180/Math.PI/16,16)+p('M64 16V'+Y+'a16 16 0 0 0 32 0V'+y,'none',rope,3);
    if(k===3)cable=flank(71,15,38)+wheel(71,38,h*180/Math.PI/16,16)+wheel(103,Y,-2*h*180/Math.PI/16,16)+
      p('M103 '+Y+'H55V38A16 16 0 0 1 87 38V'+Y+'a16 16 0 0 0 32 0V'+y,'none',rope,3)+d(55,Y,4,blood);
    const cords=[[[58,Y+16]],[[43,97]],[[49,Y-3],[109,Y-3]],[[42,Y-3],[76,Y-3],[132,Y-3]]][k];
    const hint=layer===1?by(cords,([sx,sy])=>arrow(sx,sy,sx,sy-21,teal,3)):
      layer===0?l(142,[105,58,102,108][k],142,y,coral,3)+d(142,y,4,coral):l(17,127,30,127,coral,2);
    const ok=F<=30&&s<=60;
    const msg=layer===1?'共 '+n+' 段支承':layer===2?ok?'满足两项限制':'超出限制':down?'自由端向下':'自由端向上';
    return [frame()+base+cable+flank(X,Y,Y+17)+hint+drag(1,at(X,Y+25,b(-24,-9,48,18,blue,4)+bar(-20,-4,G*40/90,8,ice)),-1,true)+
      drag(1,spot(x,y,tan,7),down?1:-n,true)+
      text(252,19,msg,183,layer===2&&!ok?coral:navy)+
      panel(160,29,94,'拉力',fmt(F,2)+' N',jade)+panel(258,29,94,'行程',s+' cm',blue)+
      text(256,106,G+' N ↑ '+h+' cm',173)+tag(257,135,'功 '+fmt(work)+' J',176)+tabs(0,k,rigNames),
      rigNames[k]+'，'+msg+'，升高 '+h+' cm，需约 '+fmt(F)+' N，输入端移动 '+s+' cm，输入功和提升功均为 '+fmt(work)+' J。',
      '轻绳不伸长，忽略轮重和摩擦，匀速提升或静止。'+n+' 份拉力承担 '+G+' N，绳端行程是提升高度的 '+n+' 倍。'+
      (layer===2?'限制是 30 N 和 60 cm。'+(F>30?'用力过大。':'')+(s>60?'行程过长。':''):'金点是绳自由端。'+(k===1?'转轴固定，改变拉力方向。':k>1?'下轮与重物一起上升。':'直接向上拉。'))];
  });


  // Cardinal reference and local field are independent. The sign of
  // each rotation is clockwise in the plane of the diagram.
  const needle=(x,y,a,size=1)=>at(x,y,
    p('M0 -38L8 0H-8Z',blood)+p('M0 38L8 0H-8Z',blue)+d(0,0,4.5,navy,paper,1.5),size,a);
  for(const i of [2843,2958])add(i,i===2843?'先找参照，再对方位盘':'三个位置能共用一根箭头吗',
    i===2843?'上方是图北。转动刻度盘使北字与红针重合，再换到附近有磁场干扰的测点。':'点选图上的甲、乙与基准点，记录红端稳定后的方向。转动底盘，检查磁针是否跟着转。',
    [C('记录',['只看本点','叠加三点'])],(a,k,all)=>{
      const rot=[0,35,-60],name=['基准','甲','乙'],mag=rot[k],offset=mag-a;
      const compass=at(85,83,d(0,0,75,paper,slate,3)+r(36,j=>at(0,0,l(0,-70,0,j%9?-65:-57,j%9?muted:blue,2),1,j*10+a))+
        r(4,j=>{const angle=(a+90*j)*Math.PI/180;return text(52*Math.sin(angle),5-52*Math.cos(angle),'北东南西'[j],23,j?navy:blood,17)})+
        needle(0,0,mag));
      return [frame()+drag(0,compass,.74)+b(173,5,181,152,paper,10)+
        p('M175 62Q221 51 224 87T351 116','none',ice,21)+arrow(331,48,331,16,ink)+text(310,24,'北',26)+
        by([[206,92],[264,43],[305,104]],([x,y],j)=>tap(1,j,d(x,y,21,k===j?sand:pale,k===j?ochre:muted,2)+
          (all||k===j?needle(x,y,rot[j],.46):d(x,y,4,slate))+text(x,y+37,name[j],48)))+
        rail(0,a,-90,90,178,25,112)+choice(2,all,all?'看本点':'叠加三点',267,178,160),
        name[k]+'点示意针相对图北 '+fmt(mag)+'°。底盘 '+fmt(a)+'°，相对盘北 '+fmt(offset)+'°。'+(all?'现显示三点。':'仅显示本点。'),
        '顺时针为正。'+(k?'本点有干扰，调到红针与盘北重合也不能据此校准图北。':a?'基准点示意磁北与图北一致，需要再转 '+fmt(-a)+'°。':'基准点已经对齐。')+' 本图忽略磁偏角，分散的记录只能说明各点局部方向。'];
    });
  for(const [i,title,action]of[
    [2896,'同一铁芯，换几圈线','让电流保持同一档，改变匝数。再保持匝数，拖动电流档。'],
    [2897,'通电前后的可逆变化','在同样匝数下，点按铁芯使状态依次变化。断开与接通时有什么不同？'],
    [2898,'哪一种磁性可以按需开关','比较永磁体和电磁铁。图上方针的红端方向会怎样变？'],
    [3213,'反向能让磁场变强吗','固定匝数和电流大小，点接通与反接。先比较探针，再看相对强度。'],
    [3442,'谁提供电流，谁产生磁场','先辨线圈与铁芯，再用接通和断开的对照说明磁场的来源。']
  ])add(i,title,action+' 图仅表示两端的极性和外部局部方向，忽略地磁场。',[R('线圈电流设定档',1,4,2,'档')],(k,n,u)=>{
    const regular=k===1||k===2,rev=k===2,per=k===3,field=regular?n*u:0;
    const core=tap(0,(k+1)%4,b(42,71,133,32,per?navy:slate,6)+
      (per?b(42,71,68,32,blood,4)+b(110,71,65,32,blue,4):
        r(n,j=>e(68+j*81/(n-1),87,4,24,'none',regular?tan:muted,3)))+
      text(53,92,k?rev?'S':'N':'–',20,paper)+text(164,92,k?rev?'N':'S':'–',20,paper));
    const loops=per?3:Math.ceil(field/14);
    const lines=r(loops,j=>by([-1,1],sign=>{
      const y=87+sign*(32+j*10);
      return p('M43 87C12 87 12 '+y+' 81 '+y+'H139C206 '+y+' 206 87 175 87','none',teal,1.7)+
        arrow(rev?120:98,y,rev?98:120,y,teal,2);
    }));
    const left=k?(rev?'左 S · 右 N':'左 N · 右 S'):'忽略剩磁';
    return [frame()+lines+core+(k?needle(108,24,rev?-90:90,.58):d(108,24,7,'none',slate,1.5))+
      tag(283,20,left,134)+panel(216,45,136,per?'场源':'匝数 × 电流档',per?'永磁体':field,plum)+
      rail(1,n,3,14,119,232,103)+rail(2,u,1,4,149,232,103)+tabs(0,k,['断开','接通','反接','永磁体'],181),
      n+' 匝，电流预设 '+u+' 档。'+['断开，忽略剩磁。','接通，左端 N。','反接，左端 S。','永磁体不受线圈设定影响。'][k]+(regular?'相对指标 '+field+'。':''),
      '同一铁芯与几何形状、未饱和时，增加匝数或电流可增强磁场，反向改变极性。'+
      (per?'永磁体独立显示，两个滑柄只预设切回电磁铁时的参数。':'曲线数量分档示意，匝数与电流档的乘积不是真实测量值。')+
      ' 外部磁场由 N 指向 S，红色针端指向所在位置的磁场方向。'];
  });
  add(3050,'磁铁上五个取样区','点 2 至 5 号位置，比较记录中的吸起数。调换磁极后，看看对称记录能确定哪一端是 N 吗？',[C('磁体方向',['左 N','右 N'])],(q,k,rev)=>{
    const data=[8,4,1,4,8],j=k?0:q-2,n=q-1;
    return [frame()+b(17,15,163,42,rev?blue:blood,6)+b(180,15,163,42,rev?blood:blue,6)+
      arrow(rev?159:200,35,rev?200:159,35,paper,3)+text(47,42,rev?'S':'N',30,paper,21)+text(311,42,rev?'N':'S',30,paper,21)+
      by(data,(v,m)=>tap(m?0:1,m?m+1:1,at(46+67*m,96,
        b(-28,-37,56,91,m===n?sand:m===j?ice:paper,7)+
        r(v,o=>b(-19+21*(o%2),-28+11*Math.floor(o/2),16,7,'none',3,slate,1.7))+
        (m===n||m===j?l(m===n?-18:-11,43,m===n?18:11,43,m===n?ochre:blue,3):'')+text(0,35,v+' 件',49)+pin(0,-38,m+1,m===n?ochre:navy))))+choice(1,k,k?'相邻前点':'从第一点比',89,176,154)+
        choice(2,rev,'调换方向',267,176,154),
      '左端 '+(rev?'S':'N')+'。第 '+(j+1)+' 至 '+q+' 点，'+data[j]+' → '+data[n]+'，变化 '+mag(data[n]-data[j])+' 件。'+(k?'以第一点为准。':'与前点比。'),
      '同条件的示意记录显示两端比中间强，不能只凭吸起数分辨 N 和 S。自由转动且不受其他磁体干扰时，稳定指北的一端为 N。'];
  });


  // The three recorded points are retained. Interpolation is carried out
  // in solubility, never in mass fraction. The graph changes scale only
  // when the student explicitly changes its unit or scale setting.
  const commonSalt=[[34,37,40],[36,36.3,36.6]];
  const linesData=[
    [1076,'区间变化量不等于终点读数','拖动金点，再挪动起点。两条线都在同一个温区内比较。',[[22,30,37],[20,21,22]],'delta'],
    [1081,'在交点两边各读一次','先横拖金点找到同温同高处，再和另一温度的排序对照。',[[20,30,40],[27,30,33]],'rank'],
    [1133,'同一温度，沿列找数','点记录温度，选择要看的物质。切到饱和液的质量分数，读数还能直接照抄吗？',commonSalt,'pick'],
    [1226,'交点能说明实际浓度相同吗','拖到两线重合，再减少甲实际已溶质量。乙保持饱和，每份都以 100 g 水计。',[[22,30,40],[28,30,32]],'amount'],
    [1228,'在同温区对比两种盐','调起点和终点，观察两种盐各自的溶解度增量。',commonSalt,'delta'],
    [1290,'记录点还是线段估值','拖动金点，再隐藏连线。找出哪些温度能直接从表中查到。',commonSalt,'hide'],
    [1557,'把温度与质量配成一个点','先选择物质，再按三个记录温度标出点。看图时不要跳到另一行。',commonSalt,'pick'],
    [1568,'从交点到降温结晶','设两种溶液各自在 50 ℃ 饱和，降到所选温度。改变每份水的质量，比较晶体质量。',[[20,40,60],[35,40,45]],'cool'],
    [1585,'改变纵轴后趋势会反过来吗','改变刻度范围。两条线中有没有随升温而降低的一条？',[[10,12,14],[8,6,4]],'scale']
  ];
  for(const [i,title,task,rows,kind]of linesData){
    const tabulated=rows===commonSalt,lo=kind==='cool'?30:20;
    const extra={
      delta:R('比较起点',lo,lo+20,lo,'℃'),rank:R('对照温度',lo,lo+20,lo+18,'℃'),
      pick:C('追踪',['甲','乙']),amount:R('甲占饱和溶质量',0,100,65,'%',5),cool:R('每份水',25,200,100,'g',5),
      hide:C('图层',['连接估读','仅原点']),scale:C('纵轴',['局部','从零起'])
    }[kind];
    add(i,title,(tabulated?'表 9-1 节选，甲为氯化钾，乙为氯化钠。':'给定模拟数据。')+task,[extra],(T,k,u)=>{
      const atT=(A,q)=>{const f=(q-lo)/10;return A[0]+Math.min(f,1)*(A[1]-A[0])+Math.max(f-1,0)*(A[2]-A[1])};
      const A=atT(rows[0],T),B=atT(rows[1],T),selected=kind==='pick',isolated=kind==='hide'&&u,scale=kind==='scale'&&u;
      const level=s=>k?100*s/(100+s):s,unit=k?'%':' g',max=Math.ceil(level(Math.max(...rows.flat())))+1,min=scale?0:Math.max(0,Math.floor(level(Math.min(...rows.flat())))-1);
      const interval=kind==='delta'||kind==='rank',X=v=>42+8.6*(v-lo),Y=s=>126-95*(level(s)-min)/(max-min);
      const read=Number.isInteger((T-lo)/10),v=isolated&&!read?'表无此项':read?'记录点':'线段估读';
      const axis=chart(42,126,172,95,4,4)+text(130,14,k?'饱和液溶质占比 %':'溶解度 g',163)+text(22,36,max,33)+text(22,129,min,33)+
        r(3,j=>tap(0,lo+10*j,tag(42+86*j,149,(lo+10*j)+'℃',60,lo+10*j===T?navy:paper,lo+10*j===T?paper:ink,13)));
      const highlight=interval?b(Math.min(X(u),X(T)),31,Math.abs(X(T)-X(u)),95,'#f9ce6844',1)+l(X(u),31,X(u),126,slate,1.7,'2 5'):'';
      const linework=by(rows,(values,j)=>{
        const c=j?blue:coral,points=ary(21,z=>[X(lo+z),Y(atT(values,lo+z))]);
        return (isolated?'':poly(points,c,selected&&u!==j?1.6:2.7))+
          by(values,(value,z)=>tap(0,lo+z*10,d(42+86*z,Y(value),4.2,c,paper,1)))+
          (isolated&&!read?'':d(X(T),Y(j?B:A),j?4.8:7.8,'none',c,2));
      });
      const order=(a,h)=>Math.abs(a-h)<1e-7?'甲等于乙':a>h?'甲高于乙':'甲低于乙';
      let desc='',marks='',end='';
      if(interval){
        const a=atT(rows[0],u),h=atT(rows[1],u);
        desc=kind==='rank'?u+' ℃ 时'+order(a,h)+'，'+T+' ℃ 时'+order(A,B)+'。':
          '从 '+u+' ℃ 到 '+T+' ℃，甲、乙溶解度改变量分别为 '+mag(A-a)+'、'+mag(B-h)+' g。';
        end=rail(2,u,lo,lo+20,179,240,90);
      }else if(selected){
        desc='所选'+(u?'乙':'甲')+'对应坐标（'+T+'，'+fmt(level(u?B:A),2)+'）。';
        marks=b(228,u?65:6,126,57,'none',9,u?blue:coral,2.5);
        end=tabs(2,u,['甲','乙'],178,229,126);
      }else if(kind==='cool'){
        const a=(rows[0][2]-A)*u/100,h=(rows[1][2]-B)*u/100;
        desc='每份水 '+u+' g，50 ℃ 饱和液到 '+T+' ℃，分别析出约 '+fmt(a)+' 和 '+fmt(h)+' g。';
        marks=bar(236,152,110*a/80,4,coral)+bar(236,159,110*h/80,4,blue);
        end=rail(2,u,25,200,182,243,85);
      }else if(kind==='amount'){
        const m=A*u/100;
        desc='甲实际已溶为上限的 '+u+'%，质量分数约 '+fmt(100*m/(100+m),2)+'%，乙饱和约 '+fmt(100*B/(100+B),2)+'%。';
        marks=bar(236,153,110*u/100,8,coral);
        end=rail(2,u,0,100,182,243,85);
      }else if(kind==='hide'){
        desc=isolated?'仅显示三个表中温度。':'连线可估读，不能视为新增测量。';
        end=choice(2,u,u?'连线':'仅记录点',291,178,119);
      }else{
        desc='纵轴从 '+min+' 到 '+max+'，乙随温度增加而降低。';
        end=choice(2,u,u?'局部刻度':'从零起',291,178,119);
      }
      const shown=!(isolated&&!read);
      return [frame()+axis+highlight+linework+l(X(T),31,X(T),126,slate,1.5,'2 5')+drag(0,d(X(T),81,13,'transparent')+d(X(T),81,4.8,gold,navy,1.2),8.6)+
        panel(230,8,122,tabulated?'甲 · 氯化钾':'甲',shown?fmt(level(A),2)+unit:'—',coral)+
        panel(230,67,122,tabulated?'乙 · 氯化钠':'乙',shown?fmt(level(B),2)+unit:'—',blue)+
        text(291,141,v,116)+marks+rail(0,T,lo,lo+20,179,33,169)+end,
        T+' ℃ · '+v+'。'+(k?'饱和质量分数':'溶解度')+(shown?'约 '+fmt(level(A),2)+'、'+fmt(level(B),2)+unit+'。':'无法从该表直接读到。')+desc,
        '每 100 g 水计溶解度 S，饱和时质量分数为 S/(100＋S)。连接段采用溶解度的线性插值。'+
        (kind==='cool'?'假设溶剂不挥发，晶体不带水，析出质量为溶解度下降量乘水的质量再除以 100。':
          kind==='amount'?'交点只能保证两种饱和液质量分数相同。':shown?'同一温度下，'+order(A,B)+'。':'无记录时用连线只能估读。')];
    });
  }


  // Mass accounting only. Areas in the column charts represent masses,
  // never volume, density or a physical stratification of the solution.
  const phaseAt=(water,total,S)=>{
    const limit=water*S/100,dissolved=Math.min(total,limit),liquid=water+dissolved;
    return {water,total,S,limit,dissolved,liquid,solid:total-dissolved,room:limit-dissolved,fraction:dissolved*100/liquid};
  };
  const grams=v=>fmt(v,3)+' g',pct=v=>fmt(v,2)+'%';
  const saltPath=[
    [1060,'两条出口的盐还在吗',30,30,'从最左端开始就可能有固体。分开读晶体和液相，试着让液相里的盐量减半。','盐的总量包括原来就存在的晶体，不能把最后的晶体全部计作新析出的量。'],
    [1087,'盐田中的晶体与余液',36,25,'慢慢减少水量，找到初次留有固体的时刻。查看液体里还有多少盐。','晶体出现后，母液里仍有盐，母液质量包括水和已溶解的盐。'],
    [1142,'未到饱和与已经饱和',36,20,'改变蒸发量。什么时候仍在变浓？什么时候质量分数不再增加？','同温达到饱和以后，再蒸发水会增加晶体，平衡时的饱和浓度不再提高。'],
    [1187,'降温还是蒸发',30,30,'比较同一份样品的两个假设。切换到降温后溶解度较小的模型，再把蒸发设为零作对照。','若冷却后溶解度明显降低，降温也可能析晶。若几乎不变，减少水量更有效。'],
    [1514,'盐田遇到雨水',36,36,'先蒸发，再让模型补入等量雨水。画面中的晶体和液相分别怎样变化？','降雨补充溶剂，原有晶体可以重新溶解，溶质总量不变。'],
    [1649,'从饱和临界点继续蒸发',30,15,'把初始水量移到 50 g 两侧，比较同样蒸发量对应的新增晶体。','先核算初始状态。未饱和阶段蒸发的是水，达到饱和后继续蒸发才伴随析晶。'],
    [1654,'沿分流查找两种产物',36,28,'打开终态，把溶液部分和留下的固体分别核算。哪个出口仍带有溶质？','分出的母液带走部分盐。这个单一溶质模型不描述真实海盐中的其他组分。'],
    [1658,'析晶量与复溶量各是多少',20,24,'先看起始的留存量，再点中间记录。补水后哪些晶体又回到了液相？','新增晶体比较的是相邻两次固体质量，复溶的质量也需要和补水前对照。']
  ];
  const crystals=(x,y,z)=>at(x,y,r(Math.min(6,Math.ceil(z/6)),j=>at(-13+j%3*12,-4-Math.floor(j/3)*9,p('M0 -6L6 0L0 5L-6 0Z',sand,ochre,1.3))));
  for(const [i,name,S,M,q,note]of saltPath){
    const cold=i===1187;
    add(i,name,'单溶质模型。'+q+' 点三个阶段看质量账。柱高表示水的质量。',[
      C('查看阶段',['起始','失水后','补水后'],i===1087||i===1649?1:2),
      ...(cold?[C('第二段条件',['同温','同时降温，S 降到 18 g'])]:[])
    ],(water,loss,gain,k,temp=0)=>{
      const states=[phaseAt(water,M,S),phaseAt(water-loss,M,temp?18:S),phaseAt(water-loss+gain,M,temp?18:S)];
      const v=states[k],stage=['起始','失水后','补水后'][k],newly=states[1].solid-states[0].solid,redissolve=states[1].solid-states[2].solid;
      const pool=by(states,(z,j)=>{
        const x=8+j*72,h=z.water*.55;
        return tap(3,j,at(x,4,b(0,0,66,148,paper,8,k===j?navy:muted,k===j?2.3:1)+
          text(33,19,['起始','失水后','补水后'][j],60)+
          b(8,122-h,50,h,ice,2)+dim(b(8,122-h,50,h,aqua,2),Math.min(z.fraction/36,1))+
          poly([[8,25],[8,122],[58,122],[58,25]],slate,1.7)+l(8,122-h,58,122-h,blue,2)+
          crystals(33,120,z.solid)+text(33,139,grams(z.water),58,blue,13)));
      });
      return [frame()+pool+panel(228,5,126,'液相内的盐',grams(v.dissolved),teal)+
        panel(228,65,126,'固体',grams(v.solid),ochre)+
        text(291,139,pct(v.fraction),114)+bar(235,147,110*v.dissolved/M,7,teal)+bar(235+110*v.dissolved/M,147,110*v.solid/M,7,tan)+
        rail(0,water,30,150,178,22,76)+rail(1,loss,0,25,178,141,76)+rail(2,gain,0,25,178,260,76)+
        (cold?bar(10,157,temp?110:197,4,plum):''),
        '初水 '+water+' g，失水 '+loss+' g，补水 '+gain+' g。'+stage+' S＝'+v.S+' g，母液 '+grams(v.liquid)+'，质量分数约 '+pct(v.fraction)+'，固体 '+grams(v.solid)+'。'+(temp?'失水段同时降温。':''),
        '溶质总量 '+M+' g，初始 S＝'+S+' g。失水后新增晶体 '+grams(newly)+'，补水后又溶 '+grams(redissolve)+'。'+note+
        ' 不计溶质损失，晶体不带水。晶体图标仅示意。三个拖柄依次调初水、蒸发和补水。'];
    });
  }
  const massTasks=[
    [1095,'换回每百克水的基准','把水量改成 50 g 和 100 g。未饱和时，实际溶解量折算后能直接叫溶解度吗？','折算','仅在饱和时，按 100 g 水折算出的实际溶解量才等于溶解度。'],
    [1106,'加入了多少，真正溶了多少','把加入总量从上限以下拖到上限以上。观察总量条哪一段不再进入溶液。','总量','加入总量＝已溶＋未溶。未溶固体不并入溶液。'],
    [1144,'过量和不足各有多少','拖动总量，尝试让它刚好触到上限刻度。还可以继续溶多少？','余量','先算水量对应的上限，再和已经溶解的质量相减。'],
    [1315,'只改水量，溶解度会变吗','固定温度和溶质，保留给定溶解度。减少水量，看固体从哪里出现。','水量','同一种溶质、同一温度和溶剂，溶解度不因水量而改变，溶解上限与水量成正比。'],
    [1503,'一张饱和标签需要哪些条件','水量保持不变，改变由温度决定的给定溶解度。观察原来的标签还能否成立。','标签','一次判定只能对应题目指定的温度、溶质、溶剂和实际水量。不同条件下应重查 S。'],
    [1600,'从线索选限度或组成','若问题问能否再溶，找上限。若问溶液组成，切换到质量分数，观察分母。','限度','溶解度和水量给出上限，实际已溶的量与溶液质量共同给出质量分数。'],
    [1601,'杯中有几种质量','把水、已溶盐和未溶盐拆开看。假设只移走未溶盐，剩下的溶液质量是多少？','组成','本图以盐为溶质、水为溶剂。改变 S 代表改题设条件，不是食盐在任意温度的真实数据。'],
    [1638,'饱和一定能看见固体吗','拖动加入量，分别调到低于、等于、高于上限，看哪两种结果都可能是饱和液。','饱和','刚好达到上限也饱和。超过上限的部分在平衡时以固体留存。'],
    [1640,'限度和百分数不是一回事','把实际用水量设为 100 g，比较溶解度的数字和饱和质量分数。','浓度','溶解度用 100 g 溶剂作标准，质量分数的分母是溶液质量。'],
    [1672,'给一杯水换算最大溶质量','保留给定 S，改变每份的水量。将上限与百克水的基准对照。','换算','给定水量下的最大溶质量＝S × 水的质量 ÷ 100。']
  ];
  for(const [i,title,question,topic,note]of massTasks){
    add(i,title,'纸面平衡模型。'+question,[C('观察',['上限与余量','拆开质量'],i===1601||i===1640?1:0)],(water,total,S,k)=>{
      const v=phaseAt(water,total,S),A=v.dissolved,remain=v.solid,ratio=100*A/water;
      const name=total<v.limit?'未饱和':total===v.limit?'刚好饱和':'饱和有余';
      const top=i===1095?'百克水已溶':i===1601?'溶剂':i===1640?'饱和质量分数':'本杯上限';
      const value=i===1095?grams(ratio):i===1601?grams(water):i===1640?pct(100*S/(100+S)):grams(v.limit);
      const rec=panel(7,7,110,top,value,blue)+panel(124,7,110,'已溶',grams(A),teal)+panel(241,7,112,remain?'未溶':'还可溶',grams(remain||v.room),ochre);
      const masses=by([water,A,remain],(q,j)=>at(9,70+j*25,text(35,13,['水','已溶','未溶'][j],66)+bar(75,0,194*q/150,14,[blue,teal,tan][j])+text(308,13,grams(q),66)))+
        b(80,64,204,51,'none',4,jade,1.6);
      const bound=at(25,101,b(0,-14,306,28,paper,5)+bar(0,-10,v.limit*3.4,20,ice)+
        bar(0,-10,A*3.4,20,teal)+bar(3.4*A,-10,3.4*remain,20,tan)+l(3.4*v.limit,-20,3.4*v.limit,20,navy,3)+
        text(clamp(v.limit*3.4,30,278),-24,'上限',66,navy,12)+grip(3.4*total,0,1,3.4)+
        text(74,39,'加入 '+grams(total),130)+text(233,39,name,130));
      const describe=i===1095?'百克水实际已溶 '+grams(ratio):i===1640?'饱和占比 '+pct(100*S/(100+S)):name;
      return [frame()+rec+(k?masses:bound)+rail(0,water,10,150,176,21,80)+rail(2,S,5,60,176,135,75)+choice(3,k,k?'看上限':'拆开质量',292,176,121),
        '水 '+water+' g，加入 '+total+' g，S＝'+S+' g。溶液质量 '+grams(v.liquid)+'，质量分数 '+pct(v.fraction)+'。'+(k?'分项':'上限')+'图，'+describe+'。',
        '上限 '+grams(v.limit)+'，已溶 '+grams(A)+'，未溶 '+grams(remain)+'，还可溶 '+grams(v.room)+'。'+name+'。'+note+
        ' 拆开质量后，蓝、绿、金分别标水、已溶、未溶。底部滑柄依次调水量和 S。'];
    });
  }

  return labs;
})();
