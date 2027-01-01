// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const motion899Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('motion899');
  const presets=[
    [R("甲读数",7.5,30,15,"km",1.5),R("乙读数",10,40,20,"mm",2),C("统一为",["km","mm"],0)],
    [R("甲读数",40,160,80,"nm",8),R("乙读数",0.25,1,0.5,"μm",0.05),C("统一为",["nm","μm"],0)],
    [C("工具",["尺","天平","温度计"],0),C("样品",["小块","两块相同样品"],0)],
    [R("第一项",1,4,2,"m"),R("第二项",0,99,8,"cm")],
    [R("甲单位",10,30,25,"cm"),R("乙单位",10,30,20,"cm"),C("标尺",["各自尺度","统一 10 cm"],0)],
    [R("棱长",5,18,10,"cm"),C("维度",["面积","体积"],1)],
    [R("第一项",0.1,1,0.32,"kg",0.01),R("第二项",0,500,75,"g"),R("第三项",0,1000,400,"mg",10)],
    [R("边缘偏移",0,5,2,"mm"),R("记录次数",1,6,3,"次")],
    [C("计算",["速度","电阻"],0),R("路程 / 电压",1,12,6),R("时间 / 电流",1,4,2)],
    [R("长度指数",-12,10,-10),R("时间指数",-12,10,7)],
    [C("计算",["速度","电阻"],1),R("路程 / 电压",1,12,6),R("时间 / 电流",1,4,2)],
    [R("指针格数",0,10,6,"格"),C("细分",["原始","每格再平分"],0)],
    [R("经过",1,5,3,"段"),C("流量",["稳定","逐渐变小"],0)],
    [R("长度",6,24,18,"格"),R("一单位",1,6,3,"格")],
    [R("下方起点",0,5,3,"格"),R("下方长度",2,8,5,"格"),C("标记",["右端","完整长度"],0)],
    [R("记录次数",1,50,36,"次"),R("观察",10,120,30,"秒",10),C("口径",["本段","折合每分钟"],0)],
    [R("记录次数",1,50,15,"次"),R("观察",10,120,30,"秒",10),C("口径",["本段","折合每分钟"],0)],
    [R("发现次数",1,48,24,"次"),R("时长",1,12,6,"分钟"),C("标注",["原量","计算值"],0)],
    [C("主来源",["煤","光伏","水能","风能"],0),R("主来源供电",0,10,8,"份"),C("其余来源",["煤","光伏"],1)],
    [R("取前几次",1,10,5,"次"),C("方案",["原型","改进"],0),R("达标值",1,10,1,"转")],
    [R("新用量",0,100,68,"t"),R("其中回用比例",0,100,20,"%")],
    [R("经过",0,60,30,"min"),C("资料",["仅两端","增加中点记录"],0)],
    [R("时间",0,8,3,"秒"),C("车铃",["静止","振动"],1),C("入射灯",["关","开"],1),C("追踪",["位置","声源","光路"],0)],
    [R("记录用时",0,8,3,"h"),C("状态",["尚未实施","得到实测记录"],0)],
    [R("取前几次",1,10,5,"次"),C("方案",["原型","改进"],0),R("达标值",1,10,10,"枚")],
    [C("尺度",["原子结构","太阳系"],1),C("观察",["中心","外围"],0)],
    [R("内容物",0,1500,1180,"g",10),R("衬层",0,200,0,"g",10)],
    [C("显示",["记录","叠加模型"],0),R("轨迹编号",1,8,6,"号")],
    [C("样片",["透明","磨砂","遮光"],1),R("入射照度",0,200,120,"lx",10)],
    [R("经过",0,10,6,"min"),C("样品",["甲","乙","丙"],0)],
    [R("上年",1,20,12,"亿度"),R("本年",1,20,17,"亿度")],
    [C("主来源",["煤","光伏","水能","风能"],2),R("主来源供电",0,10,8,"份"),C("其余来源",["煤","光伏"],0)],
    [R("观察位置",0,8,2,"格"),C("外层",["完整示意","裂口示意"],0)],
    [C("主来源",["煤","光伏","水能","风能"],1),R("主来源供电",0,10,8,"份"),C("其余来源",["煤","光伏"],0)],
    [R("甲",0.05,0.5,0.2,"A",0.01),R("乙",0.05,0.5,0.15,"A",0.01),R("总表偏移",-0.04,0.04,0,"A",0.01)],
    [C("接点",["不同接点","一处未接"],1),C("开关",["闭合","断开","闭合移到下方"],0),C("触点",["导体","绝缘体"],0)],
    [C("接点",["不同接点","一处未接"],0),C("开关",["闭合","断开","闭合移到下方"],1),C("触点",["导体","绝缘体"],0)],
    [C("接点",["不同接点","一处未接"],0),C("开关",["闭合","断开","闭合移到下方"],0),C("触点",["导体","绝缘体"],1)],
    [C("磁体",["环形","片形"],0),C("安装",["穿轴","平槽"],0),R("可用宽",3,8,5,"格")],
    [R("空气",0,6,3,"份"),C("观察",["看外形","加上记号"],0)],
    [C("部位",["内芯","外层"],0),C("样本",["导体在内","交换材料"],0)],
    [C("材料",["空气","水"],0),C("记录",["密闭","有漏出"],0),R("变化阶段",0,5,3,"格")],
    [R("有效长度",3,12,8,"格"),C("其他条件",["相同","也改变了"],0)],
    [R("带电程度",0,5,3,"格"),R("距离",1,4,2,"格")],
    [C("甲支路",["断路","完好"],1),C("乙支路",["断路","完好"],1),C("公共段",["断路","完好"],1)],
    [R("冻融",0,6,4,"次"),C("乙岩缝",["无水","有水"],0)],
    [C("形状",["杯","板","珠"],0),C("材料",["铝合金","玻璃","铜"],0),R("材料体积",5,40,10,"cm³")],
    [C("状态",["原状","加载","卸载"],2),R("峰值形变",2,12,8,"mm"),C("样件",["可恢复","部分恢复"],0)],
    [C("形状",["杯","板","珠"],2),C("材料",["铝合金","玻璃","铜"],1),R("材料体积",5,40,10,"cm³")],
    [R("甲初温",0,90,75,"℃"),R("乙初温",0,90,23,"℃"),R("平衡进度",0,100,10,"%")],
    [R("列（从左）",1,7,2),R("行（从上）",1,5,2)],
    [C("位置",["春分","夏至","秋分","冬至"],3),C("标示",["地轴","轨道"],0)],
    [R("经度",-180,180,115,"°",5),R("纬度",-90,90,35,"°",5)],
    [R("可用宽度",1,30,24,"cm"),R("部件宽度",1,30,19,"cm"),R("所需空隙",0,8,4,"cm")],
    [C("朝向",["北","东","南","西"],1),C("相对方向",["前","右","后","左"],0)],
    [R("太阳高度",25,80,40,"°",5),R("杆高",1,3,2,"格",0.5)],
    [R("甲经度",-180,180,170,"°",10),R("乙经度",-180,180,-160,"°",10)],
    [R("乙消耗",1,40,18,"升"),R("乙服务量",1,10,4,"份")],
    [R("上层份数",0,20,11,"份"),C("下层接头",["接通","中断"],0),C("查看",["线路","出水比较"],0)],
    [C("样本",["沙质土","壤土","黏质土"],0),C("关注",["排出","暂留"],0),C("时段",["相同","不同"],0)],
    [R("中心横坐标",1,11,5,"格"),R("半径",1,3,2,"格")],
    [C("剖面",["平坦","隆起","多峰","中间低"],0),R("基准海拔",0,1000,100,"米",100)],
    [R("再利用",0,60,49,"kg"),R("附加损失",0,10,0,"kg")],
    [R("再生纸",0,50,42,"g"),R("附加损失",0,10,0,"g")],
    [R("查看第几行",1,3,1)],
    [R("矿物中镁",2,16,8," g")],
    [R("累计前几项",1,3,1)],
    [C("表头",["相对质量","体积"],1),R("体积数值",5,30,25,"cm³",5)],
    [R("乙总质量",100,500,300," g",50)],
    [C("范围",["第二、三周期","加上第一周期"],0)],
    [C("记录",["每盒 20 g","每盒 30 g"],0)],
    [C("物质",["水","铁","氯化钠晶体"],0),C("问题",["组成元素","构成粒子"],1)],
    [C("盒内记录",["XY 与 XY₂","八个 PQ","两类各四个"],0)],
    [C("观察层次",["物质","组成","计数"],0)],
    [R("Al 个数",1,4,2),R("O 个数",1,6,2)],
    [C("线索",["正负相抵","C∶H＝1∶2"],0),R("倍数",1,4,1)],
    [R("查看第几行",1,5,1)],
    [R("水体积",0,600,230," mL",10)],
    [R("窗口位置",0,5,3)],
    [C("观察层次",["组成","构成"],0)],
    [C("配色",["蓝黄","黄蓝"],0),C("排列",["XYXY","XXYY"],0)],
    [R("明显偏转",0,8,4)],
    [R("查看第几行",1,5,2)],
    [C("观察层次",["元素","一个分子"],0)],
    [R("下限",3,5,4,"",0.1)],
    [C("组合",["A—A","A—B","A 和 B"],0)],
    [C("部位",["传热面","隔热柄"],0),R("示例温度",50,260,120,"℃",10),C("材料",["甲","乙","丙"],0)],
    [C("式子",["乙醇 C₂H₅OH","CO₂","水 H₂O"],0),R("单元数",1,6,1,"份")],
    [R("镁",1,6,1,"个"),R("氯",1,6,2,"个")],
    [R("氢",1,6,2,"个"),R("氧",1,6,2,"个")],
    [R("乙总量",25,100,50,"g",5),R("乙占比",0,100,20,"%"),C("记录",["对照","合并"],1)],
    [R("反应组数",1,4,2,"组"),R("每组36份水对应氧气",1,64,32,"份"),C("标注",["原量","计算值"],0)],
    [R("水量",10,150,80,"g",5),R("物质总量",0,80,27,"g"),R("给定溶解度",5,60,30,"g")],
    [R("经过",0,10,4,"格"),R("乙完成时间",3,10,5,"格")],
    [R("B₂ 组数",1,5,3),C("记录",["只列名称","同时列系数"],0)],
    [R("H⁺ 份数",1,10,8),R("OH⁻ 份数",1,10,6),C("标记",["原始清单","配对后"],1)],
    [R("记录位置",0,10,0)],
    [C("产物记法",["A₂B₂","AB"],0),R("产物系数",1,3,1)],
    [R("变化进度",0,10,0)],
    [C("记录",["甲","乙","丙","示例"],0)],
    [C("记录",["第一步","第二步","未知类别"],0)],
    [R("离开容器",0,10,3," g"),C("称量范围",["仅容器与剩余物","加上逸出气体"],0)],
    [C("记录",["甲","乙","残缺记录"],0)],
    [C("记录",["液滴","气体未鉴别","气体已鉴别"],0)],
    [C("档案",["物质抄错","已知量错栏"],0),R("看到第几层",1,3,2)],
    [C("已知",["产物总量与甲消耗","投入量与甲剩余"],0),R("甲消耗或剩余",0,18,15," g")],
    [R("第几次",1,4,2),C("读数序列",["45、42、39、39","68、64、61、61"],0)],
    [C("状态",["全部进入产品","三栏追踪"],1),R("副产物含铁",0,9,6," 吨")],
    [R("转移量",0,10,4," g")],
    [R("查看记录",1,3,1)],
    [R("合计格数",3,60,54,"格",3)],
    [R("H⁺ 份数",1,10,6),R("OH⁻ 份数",1,10,6),C("标记",["原始清单","配对后"],1)],
    [C("记录",["合成","拆开","两边各二"],0)],
    [R("第几次",1,3,2),C("读数序列",["90、88、88","66、61、61"],0)],
    [C("产物记录",["仅水符合条件","气体和水","有沉淀"],0)],
    [R("H⁺ 份数",1,10,4),R("OH⁻ 份数",1,10,6),C("标记",["原始清单","配对后"],1)],
    [C("档案",["难溶固体","气体已鉴别"],0),C("阶段",["空白","新记录"],1)],
    [C("追踪对象",["A 失氧","R 得氧"],0),C("记录",["前","后"],0)],
    [R("留在甲的氧",0,6,2)],
    [C("记录",["分解","合成"],0),C("气体身份",["未知","已鉴别"],1)],
    [R("H⁺ 份数",1,10,5),R("OH⁻ 份数",1,10,6),C("标记",["原始清单","配对后"],1)],
    [R("倍数",1,6,2,"倍"),C("口径",["分子数","相对质量"],0)],
    [R("溶质质量分数",1,20,10,"%"),R("剩余溶质",0,15,2,"g")],
    [R("总量",50,200,100,"g",10),R("HCl占比",1,35,15,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("光合固定",0,20,12,"份"),R("呼吸释放",0,15,5,"份"),C("记录",["二氧化碳","氧气"],0)],
    [C("外形",["翅状","带钩"],1),C("证据",["只看外形","回放记录"],1),R("位置",0,5,3,"格")],
    [R("结果株数",1,10,6,"株"),R("每株果数",1,5,3,"个"),C("展示",["单株","全区","数量"],1)],
    [C("追踪",["二氧化碳","水","氧气","有机物","能量"],4),C("过程",["光合作用","有氧呼吸"],1)],
    [C("部位",["根","茎","叶","花","果实","种子"],0),C("标注",["器官","主要功能"],0)],
    [C("样本",["菠菜","马铃薯","胡萝卜","番茄"],2)],
    [C("视图",["叶片","看末端"],0)],
    [R("观察时段",0,4,4,"格"),C("显示",["读数","相对起点的变化"],0)],
    [R("吸收",0,10,3,"格"),R("释放",0,10,4,"格")],
    [C("跟踪",["水中的氧","二氧化碳中的碳","光能"],0)],
    [R("根幅",6,24,16,"厘米",2),R("株高",8,18,13,"厘米"),R("叶片与果实对数",1,4,3,"对"),C("标注",["根幅","根深","株高与叶片","果实"],3)],
    [C("外形",["翅状","带钩"],0),C("证据",["只看外形","回放记录"],1),R("位置",0,5,3,"格")],
    [R("份数",1,6,2,"份")],
    [C("器官",["根","茎","叶"],2),C("时段",["白天","夜间"],0)],
    [R("水量",0,20,5,"克"),R("每克吸热",2200,2500,2400,"焦",50)],
    [R("根幅",6,24,16,"厘米",2),R("株高",8,18,13,"厘米"),R("叶片与果实对数",1,4,3,"对"),C("标注",["根幅","根深","株高与叶片","果实"],2)],
    [C("图层",["光照记录","给定显色"],0),C("遮挡处",["左侧","右侧"],0)],
    [R("吸收",0,10,4,"格"),R("释放",0,10,4,"格")],
    [R("完整生长轮",1,6,3,"轮"),R("单轮宽度",6,11,9,"格")],
    [R("共同记录时长",0,10,4,"小时")],
    [R("共同记录时长",0,10,8,"小时")],
    [R("根幅",6,24,16,"厘米",2),R("株高",8,18,13,"厘米"),R("叶片与果实对数",1,4,3,"对"),C("标注",["根幅","根深","株高与叶片","果实"],1)],
    [R("乙组总数",8,24,10,"个"),R("乙组结果数",0,8,8,"个")],
    [C("样本",["菠菜","马铃薯","胡萝卜","番茄"],3)],
    [C("器官",["根","茎","叶"],0),C("时段",["白天","夜间"],0)],
    [R("末值",46,58,49,"克")],
    [R("植株增量",100,1000,200,"克",50),R("土壤减量",0,100,20,"克",5)],
    [C("产品",["米饭","牛奶","木材","浆糊"],2),C("追踪",["产品来路","原料与能量"],0)],
    [C("产品",["米饭","牛奶","木材","浆糊"],1),C("追踪",["产品来路","原料与能量"],0)],
    [C("产品",["米饭","牛奶","木材","浆糊"],0),C("追踪",["产品来路","原料与能量"],0)],
    [R("观察阶段",0,4,3,"步"),C("单侧光",["左侧","右侧"],0)],
    [C("记录",["叶片甲","叶片乙"],0),C("栏目",["叶长","面积","质量"],1)],
    [R("追踪",0,4,2,"站"),C("路线",["水分","增加水面","有机物"],0)],
    [R("完整生长轮",1,6,5,"轮"),R("单轮宽度",6,11,9,"格")],
    [R("根幅",6,24,16,"厘米",2),R("株高",8,18,13,"厘米"),R("叶片与果实对数",1,4,3,"对"),C("标注",["根幅","根深","株高与叶片","果实"],0)],
    [R("追踪",0,4,0,"站"),C("路线",["水分","增加水面","有机物"],0)],
    [R("结果株数",1,10,6,"株"),R("每株果数",1,5,3,"个"),C("展示",["单株","全区","数量"],2)],
    [C("样本",["菠菜","马铃薯","胡萝卜","番茄"],1)],
    [R("植株增量",100,1000,800,"克",50),R("土壤减量",0,100,20,"克",5)],
    [C("阶段",["花期","幼果","成熟果实"],1),C("追踪",["子房壁","胚珠","花瓣"],0)],
    [R("下层右移",0,12,4,"格"),C("上层",["存在","去掉"],0)],
    [R("上层份数",0,20,7,"份"),C("下层接头",["接通","中断"],0),C("查看",["线路","出水比较"],0)],
    [R("吸收",0,10,6,"格"),R("释放",0,10,4,"格")],
    [C("坡面",["裸地","草地","林地"],2),R("统一降水",0,100,60,"格",5),C("季节",["有叶","少叶"],0)],
    [C("坡面",["裸地","草地","林地"],0),R("统一降水",0,100,60,"格",5),C("季节",["有叶","少叶"],0)],
    [C("坡面",["裸地","草地","林地"],1),R("统一降水",0,100,60,"格",5),C("季节",["有叶","少叶"],0)],
    [R("有记录的格数",1,8,1,"格"),R("每格记录数",1,6,3,"个")],
    [R("重合数",0,2,1,"种"),C("统计",["分组","合并"],0)],
    [R("有记录的格数",1,8,3,"格"),R("每格记录数",1,6,3,"个")],
    [C("生境",["隔开","有廊道"],1),R("跟踪记录",0,6,0,"次")],
    [C("起点",["草","蝗虫","蛙"],0),C("终点",["草","蝗虫","蛙"],1),C("箭头",["从起点指向终点","反向"],0)],
    [R("时刻",8,18,12,"时",2),C("记录项",["温度","相对湿度"],0)],
    [C("对比维度",["低地","高地"],0),C("时相",["初期","中期","后期"],1)],
    [R("有记录的格数",1,8,5,"格"),R("每格记录数",1,6,3,"个")],
    [R("总数",1,12,8,"个"),R("种数上限",1,4,2,"种"),C("统计",["个体","物种"],1)],
    [R("有记录的格数",1,8,6,"格"),R("每格记录数",1,6,3,"个")],
    [C("生境",["隔开","有廊道"],0),R("跟踪记录",0,6,0,"次")],
    [R("甲出现格数",1,12,4,"格"),R("甲每格四等份占",1,4,1,"份")],
    [R("有记录的格数",1,8,2,"格"),R("每格记录数",1,6,3,"个")],
    [R("甲出现格数",1,12,9,"格"),R("甲每格四等份占",1,4,1,"份")],
    [R("总数",1,12,8,"个"),R("种数上限",1,4,3,"种"),C("统计",["个体","物种"],1)],
    [R("甲出现格数",1,12,5,"格"),R("甲每格四等份占",1,4,1,"份")],
    [R("追踪",0,4,3,"站"),C("路线",["水分","增加水面","有机物"],1)],
    [R("终点序号",2,5,5),C("起点",["相邻前点","第一点"],1)],
    [R("样品质量",0,250,75,"克",25),C("图层",["实际含量","份量比"],0)],
    [R("午餐份数",0,3,1,"份"),C("汇总列",["糖类","蛋白质"],0)],
    [R("样品质量",0,250,25,"克",25),C("图层",["实际含量","份量比"],0)],
    [R("样品质量",0,250,200,"克",25),C("图层",["实际含量","份量比"],0)],
    [C("资料行",["甲","乙","丙"],1),C("资料列",["糖类","水分","蛋白质"],0)],
    [R("样品质量",0,10,5,"克"),C("图层",["实际含量","份量比"],0)],
    [R("样品质量",0,250,50,"克",25),C("图层",["实际含量","份量比"],0)],
    [R("乙的天数",1,7,4,"天"),C("展示",["累计克数","平均每天"],0)],
    [R("呼吸次数",1,64,32,"次"),R("时长",1,4,2,"分钟"),C("标注",["原量","计算值"],0)],
    [R("底膜向下位移",-4,4,2,"格"),C("容器",["密封","漏气"],0)],
    [R("记录人数",0,20,12),C("调查人数",["20 人","40 人"],0)],
    [C("资料行",["甲样","乙样"],0),C("资料列",["可食部占比","水分","能量"],2)]
  ];
  const routes={
    22: ["physics.choose-a-length-unit-for-the-scale-and-convert-before-comparing","按空间尺度选长度单位并统一数值比较", 0],
    41: ["physics.compare-microscopic-and-astronomical-scales-after-unit-conversion","先统一量纲和单位，再比较微观物体与天体的尺度", 1],
    133: ["physics.jiaoke8-upper-kit","为长度质量温度选择对应仪器", 2],
    136: ["physics.jiaoke8-upper-metre","把长度单位的进率用于实物估计", 3],
    153: ["physics.jiaoke8-upper-standard","从木工用尺说明统一长度标准的作用", 4],
    160: ["physics.jiaoke8-upper-unit-table","在单位表中分清面积和体积的进率", 5],
    187: ["physics.normalize-mixed-mass-units-before-checking-an-estimate","先统一质量单位，再核对纸面估计值", 6],
    223: ["physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error","区分测量误差、读数波动和可纠正的操作错误", 7],
    242: ["physics.sk8u-desk-standard","为估测桌子的尺寸选择可复核的标准", 4],
    278: ["physics.sk8u-unit-columns","读附录时配对物理量名称与速度单位", 8],
    292: ["physics.suke8-lower-axes","分开读取空间尺度轴与时间尺度轴", 9],
    399: ["physics.suke9-upper-symbol-index","区分物理量符号和单位符号", 10],
    428: ["physics.use-table-headings-to-separate-a-physics-quantity-symbol-from-its-unit","分栏查找物理量符号、单位符号和换算关系", 8],
    1781: ["science.read-temperature-scale","按最小分度读取温度", 11],
    1924: ["science.r835.003","水钟的刻度与流量", 12],
    1932: ["science.r835.016","测量单位越长，所需个数越少", 13],
    1943: ["science.r835.052","摆放的位置和物品的长短", 14],
    1955: ["science.r835.086","不同时长的计数比较", 15],
    1963: ["science.r835.107","观察时长与每分钟发现次数", 16],
    1733: ["science.observation-count-per-equal-effort","把不同观察时长的发现数换成相同时长再比较", 17],
    30: ["physics.classify-primary-energy-and-carriers-by-origin-and-replenishment","从来源与补给时间区分一次能源、载体和可再生性", 18],
    42: ["physics.compare-motor-model-performance-by-repeatable-motion","用多轮启动记录评价电动机模型的稳定性", 19],
    149: ["physics.jiaoke8-upper-saving","将节水记录与水的循环利用区别开", 20],
    170: ["physics.label-a-between-hour-air-temperature-from-a-line-segment-as-an-estimate","从时点折线估读气温并标注未实测", 21],
    185: ["physics.motion-sound-light","从同一场景分出运动、声音和光", 22],
    211: ["physics.report-a-saving-estimate-separately-from-follow-up-measurement","在节能展示中分列预计值、实测值与差异说明", 23],
    253: ["physics.sk8u-hypothesis-talk","把探究交流中的猜想和观察证据分开", 24],
    289: ["physics.suke8-lower-analogy","说清太阳系和原子结构示意图的类比边界", 25],
    297: ["physics.suke8-lower-box","用温度和携带限制评价保温方案", 26],
    306: ["physics.suke8-lower-evidence","区分粒子偏转记录与原子结构模型", 27],
    319: ["physics.suke8-lower-property","由使用目的反推所需物理属性", 28],
    331: ["physics.suke8-lower-thermal","区分耐高温与阻碍热量传递的要求", 29],
    337: ["physics.suke9-lower-curve","用等长时段比较可再生能源发电增量", 30],
    338: ["physics.suke9-lower-engines","分清能源更迭中的设备与能源", 31],
    343: ["physics.suke9-lower-housing","根据剖面图区分导电材料和绝缘外壳", 32],
    346: ["physics.suke9-lower-resupply","用补给所需时间判断能源能否再生", 18],
    349: ["physics.suke9-lower-source","辨别多种发电方式的原始能源", 33],
    352: ["physics.suke9-lower-watercycle","沿水循环图寻找水能与太阳的联系", 31],
    1618: ["science.follow-nodes-to-place-meters-and-combine-readings","按公共节点接表并核对支路读数", 34],
    1928: ["science.r835.008","小灯泡的两个连接点", 35],
    1929: ["science.r835.009","开关触点与通路", 36],
    1930: ["science.r835.012","开关中的导体与绝缘体", 37],
    1933: ["science.r835.017","磁铁的外形与安装", 38],
    1934: ["science.r835.018","透明、半透明与不透明", 28],
    1945: ["science.r835.061","空气占地方的证据", 39],
    1947: ["science.r835.072","导线里外两层的材料分工", 40],
    1951: ["science.r835.079","密闭空气的体积变化", 41],
    1954: ["science.r835.085","自制乐器的音高校准", 42],
    1957: ["science.r835.090","摩擦与吸引轻小物体", 43],
    1960: ["science.r835.101","干路开关和支路开关的控制范围", 44],
    1965: ["science.r835.113","岩缝中的水与冻融破裂", 45],
    285: ["physics.sort-material-examples-by-composition-and-use","把制品用途和材料类别分开记录", 46],
    294: ["physics.suke8-lower-bike","按自行车部件的功能核对材料标签", 47],
    318: ["physics.suke8-lower-object","分开记录制品和组成它的材料", 48],
    1583: ["science.distinguish-energy-conservation-from-spontaneous-direction","区分总量守恒与自发传递的方向", 49],
    1617: ["science.follow-and-check-a-campus-treasure-route","把校园寻宝提示画成多段路线并排查走错的一段", 50],
    1654: ["science.junior-annual-solar-markers","根据周年变化定位节气", 51],
    1664: ["science.junior-grid-address","用经纬线读出观测点的位置和半球", 52],
    1742: ["science.organize-items-for-space-and-easy-retrieval","按物品的形状和取用需要安排收纳", 53],
    1785: ["science.record-cardinal-directions-at-a-fixed-place","从已知方位标出操场四向并按图走到指定地点", 54],
    1817: ["science.shadow-observation","通过影长记录太阳位置变化", 55],
    1937: ["science.r835.030","跨越180°经线的经度差", 56],
    1958: ["science.r835.093","淡水份额与节水选择", 57],
    1968: ["science.r835.120","种植架灌溉均匀度的复测", 58],
    1971: ["science.r835-old.021","沙质土、黏质土和壤土", 59],
    1976: ["science.r843.003","沙尘暴影响哪些地方", 60],
    1977: ["science.r843.004","从海拔和起伏认地形", 61],
    1717: ["science.mineral-resources-and-products","追踪矿产到制品并说明节约利用", 62],
    1746: ["science.paper-fiber-water-reform","用纸纤维模型解释旧纸可以重新形成一张纸", 63],
    541: ["chemistry.beijing9-lower-scrap","按元素符号整理电子废弃物资源清单", 64],
    549: ["chemistry.beijing9-lower-trace","在多来源图中追踪镁元素的记录", 65],
    552: ["chemistry.body-element-chart","读人体元素质量分数图时区分元素与物质", 66],
    560: ["chemistry.chem-quantity-unit-columns","分清附表的物理量符号、单位与无量纲比值", 67],
    573: ["chemistry.combine-unequal-rock-sample-masses-using-the-element-amounts","合并岩样时先加同一元素质量和样本总质量", 68],
    575: ["chemistry.compare-element-categories-across-periods-and-check-exceptions","从多个周期的分类记录辨认重复特点和例外", 69],
    577: ["chemistry.compare-equal-sample-masses-by-the-composition-mass-ratio","等质量样品先用元素质量比分配份额，再比较", 70],
    612: ["chemistry.distinguish-constituent-particles-from-elements-in-material-diagrams","区分组成物质的元素和构成物质的粒子", 71],
    620: ["chemistry.distinguish-two-molecular-kinds-in-a-model-with-the-same-two-elements","在元素集合相同的粒子图里数清物质种类", 72],
    636: ["chemistry.hujiao-nine-upper-folio-100","分层解读水的化学式", 73],
    637: ["chemistry.hujiao-nine-upper-folio-102","从公倍数找到最简原子比", 74],
    638: ["chemistry.hujiao-nine-upper-folio-103","区分式子形式与存在依据", 75],
    675: ["chemistry.hujiao-nine-upper-folio-173","核对常见金属名称与符号卡片", 76],
    708: ["chemistry.hujiao-nine-upper-folio-36","确认看似空瓶中的空气占有空间", 77],
    715: ["chemistry.hujiao-nine-upper-folio-5","从花香传播推测微粒运动", 78],
    736: ["chemistry.hujiao-nine-upper-folio-81","给物质构成提纲分宏观和微观层", 79],
    739: ["chemistry.hujiao-nine-upper-folio-86","区分原子图像证据与模型配色", 80],
    741: ["chemistry.hujiao-nine-upper-folio-92","用少数反常轨迹审视旧模型", 81],
    742: ["chemistry.hujiao-nine-upper-folio-94","识读双字母元素符号", 82],
    775: ["chemistry.organize-element-and-particle-relations-by-description-level","在构成关系图里区分元素组成与粒子构成", 83],
    784: ["chemistry.read-a-metal-property-table-with-a-separate-range-and-typical-row","从范围值和物性表列筛出确实满足条件的样件", 84],
    830: ["chemistry.sort-elemental-and-combined-particle-models-by-which-symbols-are-bonded","区分单质图、化合物图和仅仅同框出现", 85],
    844: ["chemistry.r835.001","导热性与器具的选材", 86],
    856: ["chemistry.r841.002","酒精作燃料时的碳去向", 87],
    1516: ["science.balance-valences-in-a-neutral-formula","由正负化合价确定最简原子数比", 88],
    1563: ["science.count-formula-units-before-summing-relative-masses","按化学式计数再求相对质量", 89],
    1540: ["science.close-the-solution-mass-balance-before-labelling","核算配制和转移后的溶质质量分数", 90],
    1779: ["science.read-mass-ratios-from-balanced-formulas","从已配平的方程式换算质量比", 91],
    1882: ["science.track-filtrate-crystals-and-mother-liquor","跟踪过滤、蒸发和结晶后的物质去向", 92],
    1941: ["science.r835.047","溶解的快慢与最终能溶的量", 93],
    466: ["chemistry.beijing-nine-upper-bj-symbols","比较文字和符号对反应信息的表达", 94],
    520: ["chemistry.beijing9-lower-neutral-label","用反应类别核对中和标签", 95],
    536: ["chemistry.beijing9-lower-replace-pattern","用物质类别识别置换反应的表达", 96],
    559: ["chemistry.check-reaction-identities-as-well-as-atom-balance","同时核对反应事实和原子守恒再接受化学方程式", 97],
    562: ["chemistry.classify-a-displacement-reaction-by-tracking-elemental-and-compound-roles","按单质与化合物的角色识别置换反应", 98],
    564: ["chemistry.classify-a-symbolic-reaction-by-the-particle-types-on-both-sides","按两边的物质类型辨认抽象反应模式", 99],
    569: ["chemistry.classify-reaction-records-with-substance-count-and-role-by-step","逐步核对物质种数和类别，再判断反应类型", 100],
    595: ["chemistry.conservation-open-system","从系统边界解释称量变化", 101],
    625: ["chemistry.evaluate-a-reaction-type-claim-using-both-sides-rather-than-one-substance","用式子两侧的类型查验分类结论", 102],
    628: ["chemistry.evaluate-water-composition-by-pairing-decomposition-and-formation-evidence","用分解与形成的独立记录检验水的组成结论", 103],
    632: ["chemistry.find-the-first-disagreement-among-reaction-representations-and-records","按观察、方程式和数量三层定位最早的记录错位", 104],
    646: ["chemistry.hujiao-nine-upper-folio-125","从完整产物质量还原参与量", 105],
    655: ["chemistry.hujiao-nine-upper-folio-140","读质量记录中的稳定段", 106],
    674: ["chemistry.hujiao-nine-upper-folio-170","从含铁物质追踪铁元素收支", 107],
    685: ["chemistry.hujiao-nine-upper-folio-185","从铁器增重追踪外界物质参与", 108],
    714: ["chemistry.hujiao-nine-upper-folio-49","从反应示意式数生成物种类", 109],
    717: ["chemistry.hujiao-nine-upper-folio-55","用变化前后物质种数识别分解", 109],
    721: ["chemistry.hujiao-nine-upper-folio-59","从水分解记录查两种气体体积比", 110],
    747: ["chemistry.infer-neutralization-and-excess-from-the-reaction-evidence-and-amounts","用盐和水的生成与剩余组分判断中和进程", 111],
    748: ["chemistry.infer-the-reactant-or-product-pattern-needed-to-classify-combination-and-decomposition","按化学式两端的纯物质种类判断化合与分解", 112],
    762: ["chemistry.match-an-open-system-mass-graph-to-an-exit-interval","将敞口称量曲线分为质量下降段和稳定段", 113],
    767: ["chemistry.metathesis-product-evidence","按沉淀、气体和水整理反应成立的依据", 114],
    771: ["chemistry.neutralization-definition-check","同时核对反应物和生成物再判定中和", 115],
    780: ["chemistry.predict-whether-ion-exchange-in-water-has-a-precipitate-gas-or-water-evidence","按交换成分及生成条件判断常见复分解反应", 116],
    786: ["chemistry.read-an-abstract-oxygen-bookkeeping-diagram-without-predicting-a-method","用含氧粒子模型辨认氧的转移方向", 117],
    835: ["chemistry.trace-oxygen-transfer-between-labeled-particle-models","用前后配对的模型追踪氧从哪种物质转移出来", 118],
    843: ["chemistry.water-history-evidence","从水的分解与合成记录追溯元素来源", 119],
    846: ["chemistry.r835.007","中和反应中发生变化的离子", 120],
    847: ["chemistry.r835.010","化学方程式中的分子数比和质量比", 121],
    848: ["chemistry.r835.012","用溶液质量计算反应物质量", 122],
    854: ["chemistry.r835.029","氯化氢、盐酸与溶质质量", 123],
    942: ["biology.co2-plants","区分光合作用与呼吸作用", 124],
    948: ["biology.compare-fruit-dispersal-outlines-with-confirmed-movement-records","分开记录果实外形线索与实际散布", 125],
    960: ["biology.crop-density-total","把单株产量和单位面积产量分开比较", 126],
    975: ["biology.distinguish-heat-lost-from-total-energy-released-in-seed-records","把萌发记录中的散热与释放的总能量分开", 127],
    1009: ["biology.flowering-plant-organ-levels","从根茎叶花果实种子辨识开花植物结构层次", 128],
    1029: ["biology.harvest-organ-task","从日常蔬果名称回到植物器官的任务", 129],
    1044: ["biology.identify-a-modified-leaf-from-its-continuous-attachment-in-two-views","用连续连接确认形态特殊的结构仍属叶", 130],
    1056: ["biology.jishao-eight-upper-axis-respiration","读植物呼吸强度图时核对纵轴和单位", 131],
    1057: ["biology.jishao-eight-upper-carbon-flow","沿生物圈示意图辨认二氧化碳的来处和去处", 132],
    1076: ["biology.jishao-eight-upper-trace-symbol","按标记图例追踪光合作用中氧元素的去向", 133],
    1097: ["biology.jishao-r357-fruit-traits","区分单株结果数和单果长度两种指标", 134],
    1151: ["biology.match-fruit-outlines-to-movement-labels-in-a-given-diagram","把果实外形标记与给定图中移动途径配对", 135],
    1176: ["biology.north-r358-carbon-oxygen-ratio","按教材的质量关系核对二氧化碳和氧气", 136],
    1178: ["biology.north-r358-different-organs","从植物各器官的资料核对呼吸作用范围", 137],
    1183: ["biology.north-r358-heat-record","把每克水汽化的吸热量换成总量", 138],
    1184: ["biology.north-r358-height-width","从植物记录表中区分株高、叶宽和叶片数", 139],
    1190: ["biology.north-r358-light-and-starch","辨别光与淀粉在光合作用结论中的角色", 140],
    1193: ["biology.north-r358-oxygen-readout","区分氧气变化的记录与呼吸作用的解释", 131],
    1198: ["biology.north-r358-relative-balance","读出大气碳氧平衡中“相对”的含义", 141],
    1200: ["biology.north-r358-rings","把完整年轮与同一轮内的深浅纹带分开计数", 142],
    1201: ["biology.north-r358-root-length","用两次根长记录解释增加量", 143],
    1202: ["biology.north-r358-root-rate","按相同时长比较根段伸长量", 144],
    1203: ["biology.north-r358-roots-in-profile","从根系剖面分清向下深度和横向范围", 145],
    1204: ["biology.north-r358-rubric-check","分清果实个数与结实率的证据", 146],
    1205: ["biology.north-r358-six-organs","按主要任务把六种开花植物器官分成两组", 147],
    1208: ["biology.north-r358-three-processes","在复习题中区分气体利用和水分吸收", 148],
    1211: ["biology.north-r358-warming-record","对齐起始温度再看呼吸与放热资料", 131],
    1213: ["biology.north-r358-water-change","从前后质量记录读出净变化", 149],
    1214: ["biology.north-r358-willow-mass","比较柳树增量和土壤减量能否相互抵消", 150],
    1216: ["biology.north-r358-wood-story","将木材中的物质和能量分别追溯来源", 151],
    1221: ["biology.organic-food-chain-source","从食物来源追到植物制造的有机物", 152],
    1222: ["biology.organic-matter-source","从绿叶到食物追踪有机物的来源", 153],
    1295: ["biology.plant-growth-direction","从连续图辨认幼苗朝向的改变", 154],
    1299: ["biology.plant-unit-dimensions","按测量对象分清叶长、叶面积和质量单位", 155],
    1300: ["biology.plant-water-route-tracer-evidence","用染料踪迹定位植物内的水运输路线", 156],
    1312: ["biology.read-annual-wood-increments-as-stem-thickening","从年轮和同高横断面读出木本茎的加粗", 157],
    1324: ["biology.respiration-oxygen-loss","用配对氧气读数判断呼吸的消耗", 131],
    1329: ["biology.root-extent-vs-height","比较根系分布与地上株高", 158],
    1330: ["biology.roots-leaves-support","用根和叶的分工解释成语中的联系", 159],
    1369: ["biology.strawberry-denominator","分清结果株数与果实个数", 160],
    1467: ["biology.unusual-organ-label","依据变形器官的图注辨认原来的器官类别", 161],
    1468: ["biology.use-plant-and-soil-mass-records-to-limit-a-source-claim","用植物和土壤的干质量记录限制增重来源判断", 162],
    1628: ["science.fruit-origin-follow-flower-part","用标记和时序证据追踪花后膨大的部位", 163],
    1936: ["science.r835.022","叶片排列与受光", 164],
    1967: ["science.r835.119","植物工厂图中的供水路线", 165],
    924: ["biology.carbon-impact-emissions-versus-sinks","用同时间基准区分减排和增汇的作用", 166],
    944: ["biology.compare-campus-plant-canopy-and-season-data-with-a-labelled-site-plan","用校园图和四季记录核对绿化方案的遮阴目标", 167],
    945: ["biology.compare-campus-vegetation-proposals-with-the-same-site-constraints","用同一校园地点资料比较纸面绿化方案", 168],
    953: ["biology.compare-shared-erosion-services-with-matched-evidence","用同口径资料比较森林和草原的水土保持", 169],
    958: ["biology.conservation-priority-endemism-threat-distinction","区分分布有限、当地稀少和受威胁指标", 170],
    959: ["biology.count-new-species-names-only-once-when-class-lists-merge","合并小组物种清单时只计入尚未登记的物种", 171],
    967: ["biology.distinguish-a-mapped-wildlife-range-from-the-number-of-individuals","将野生动物分布范围图和个体数记录分别读出", 172],
    977: ["biology.distinguish-one-elephant-groups-route-timeline-from-a-population-trend","区分一次象群迁移的时间线和区域种群趋势", 173],
    984: ["biology.distribution-vs-universal","区别在多地有记录和任何地点都有相同记录", 172],
    1011: ["biology.food-chain","按取食关系画食物链", 174],
    1028: ["biology.habitat-fragmentation-corridor-outcomes","按栖息地连接和迁移资料评价廊道", 173],
    1064: ["biology.jishao-eight-upper-greenhouse-data","区分大棚内外温度记录与原因推断", 175],
    1082: ["biology.jishao-r354-line-graph-compare-same-hour","在同一时刻比较两种植被地段的气温记录", 175],
    1087: ["biology.jishao-r354-vegetation-not-the-clock","把山上的植被带顺序与同一地点的季节变化区分开", 176],
    1108: ["biology.jishao-r357-paired-temperature","按相同时刻读取环境温度记录", 175],
    1158: ["biology.microclimate-log","设计可比较的植被与温湿度记录表", 175],
    1164: ["biology.normalize-sighting-records-by-observer-effort","用相同观察努力解释动物目击数变化", 177],
    1182: ["biology.north-r358-forest-reservoir","用森林蓄水作用解释“绿色水库”的比喻", 167],
    1223: ["biology.organisms-alter-microclimate-evidence","用匹配地点比较植被改变局地温湿的作用", 175],
    1227: ["biology.park-species-tally","看清国家公园资料中种数与个体数的区别", 178],
    1233: ["biology.pep7u-distribution-scope-phrasing","从多地记录理解分布广泛的含义", 179],
    1313: ["biology.read-connection-symbols-and-later-sightings-as-two-types-of-corridor-evidence","把图上的生境连线与后续动物出现的记录分别解读", 180],
    1314: ["biology.read-forest-coverage-by-survey-period-without-inventing-annual-trends","按调查时段读取森林覆盖率变化", 181],
    1339: ["biology.separate-a-habitat-protection-record-from-evidence-of-population-change","把栖息地图与物种数量变化记录分开审阅", 177],
    1348: ["biology.separate-low-local-density-small-geographic-range-and-decline-when-reading-rarity","把分布窄、单位范围内数量低和持续变化分开比较", 182],
    1349: ["biology.separate-moss-occupied-plot-frequency-from-moss-surface-cover","用苔藓记录分别比较出现的格数和覆盖面积", 183],
    1361: ["biology.slope-restoration","用坡面照片和泥沙记录评价退耕还林还草", 169],
    1367: ["biology.species-richness-count-and-sampling-effort","在可比调查范围内统计物种丰富度", 184],
    1458: ["biology.survey-comparable-campus-count","设计可比较的校园生物观察范围", 185],
    1465: ["biology.trace-several-sources-of-water-vapor-in-a-diagram-without-inventing-shares","沿水循环图找出多个水汽来源并辨认份额缺证", 186],
    1471: ["biology.vegetation-water-cycle-runoff-evidence","从雨后记录分析植被对径流和水循环的影响", 168],
    1655: ["science.junior-biodiversity-monitor","用种群与生境连续记录评价保护效果", 187],
    898: ["biology.bnu-seven-lower-folio-25","从每百克数值换算记录份量", 188],
    899: ["biology.bnu-seven-lower-folio-26","按表中同一成分汇总不同餐次", 189],
    904: ["biology.bnu-seven-lower-folio-31","同一蔬果在两种份量下的成分换算", 190],
    905: ["biology.bnu-seven-lower-folio-32","用比例核对奶类成分折算", 191],
    908: ["biology.bnu-seven-lower-folio-5","对齐成分表的行列再读结果", 192],
    910: ["biology.bnu-seven-lower-folio-59","从每克能量表换算整份数值", 193],
    919: ["biology.bnu-seven-lower-folio-9","按同一质量比较食物成分", 194],
    965: ["biology.diet-days-denominator","统一膳食记录的天数和数量单位", 195],
    1017: ["biology.food-label-nutrient-per-portion","把每百克营养标签换成实际食用份量", 188],
    1892: ["science.vital-capacity-record-interpreted","在给定仪器表上分辨呼出气体总量与呼吸频率", 196],
    1961: ["science.r835.102","呼吸模型的底膜和小气球", 197],
    881: ["biology.bnu-seven-lower-folio-102","读视觉资料调查中的人数与比例", 198],
    1019: ["biology.food-table-multiple-units","从常见食物成分表中为数值配回正确单位", 199],
  };
  const navy='#163850',slate='#4c6d7e',pale='#eaf3f5',ice='#d9edf7',fog='#f4f8f9',aqua='#53c7c0',
    sea='#6aa6ce',muted='#b4cdd2',grass='#b3d884',pine='#387145',leaf='#629f40',lemon='#eef3b7',
    plum='#724987',lilac='#e6ddf5',rose='#fbe2de',blood='#bd3741',berry='#912a43',tan='#dda641',sand='#ffe3af';
  const fmt=(a,k=3)=>String(+a.toFixed(k)).replace('-','−');
  const by=(xs,fn)=>xs.map(fn).join(''),ary=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),clamp=(x,a,h)=>Math.max(a,Math.min(h,x));
  const mag=x=>+x.toFixed(3)>0?'＋'+fmt(x):fmt(x);
  const e=(x,y,u,v,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const group=(body,props)=>'<g '+props+'>'+body+'</g>',dim=(s,v)=>group(s,'opacity="'+v+'"');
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
  const tabs=(i,k,ls,y=176,x=7,w=346,offset=0)=>by(ls,(s,j)=>tap(i,j+offset,at(x+(j+.5)*w/ls.length,y,
    tag(0,0,s,w/ls.length-5,k===j?gold:paper,ink)+(j===k?l(-11,11,11,11,ochre,2):''))));
  const choice=(i,k,s,x,y,w=115)=>tap(i,1-k,tag(x,y,s,w,navy,paper));
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="mo899'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#mo899'+i+q+')';
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'motion899-'+id,prompt,controls,'核对原理',raw=>{
      const values=controls.map((a,j)=>+(raw[j]??a.start).toFixed(6));
      return draw(...values);
    });
  }



  // Angles use degrees. Audio-related examples are silent diagrams.
  const rad=v=>v*Math.PI/180,sin=v=>Math.sin(rad(v)),cos=v=>Math.cos(rad(v));
  const graph=(x,y,w,h,cols=8)=>b(x,y-h,w,h*2,paper,7)+r(cols-1,j=>l(x+(j+1)*w/cols,y-h,x+(j+1)*w/cols,y+h,pale,1.2))+
    r(3,j=>l(x,y+(j-1)*h/2,x+w,y+(j-1)*h/2,j===1?muted:pale,1.4));
  const trace=(x,y,w,s,c=jade,n=64,width=2)=>p(ary(n+1,j=>(j?'L':'M')+(x+w*j/n).toFixed(2)+' '+(y-s(j/n)).toFixed(2)).join(''),'none',c,width);
  const wave=(x,y,w,amp,cycles,c,phase=0)=>trace(x,y,w,q=>amp*sin(phase+360*q*cycles),c,Math.ceil(26*Math.max(cycles,1)));
  const wheel=(x,y,a,s=1)=>at(x,y,d(0,0,21,navy)+d(0,0,15,ice,slate,2)+r(6,j=>at(0,0,l(0,0,14,0,j?slate:orange,3),1,60*j))+d(0,0,4,blue),s,a);
  const road=(x,y,train=false)=>at(x,y,b(-34,-16,67,34,train?ice:gold,8,navy,1.6)+
    (train?r(3,k=>b(-29+21*k,-10,16,12,blue,2)):p('M-22 -16L-9 -33H12L24 -16Z',ice,navy,2))+
    wheel(-18,18,0,.45)+wheel(19,18,0,.45)+l(-39,29,39,29,slate,2));


  // Motion is computed in a ground frame, then translated into the chosen
  // frame. Trail marks show events, not simultaneous copies of the object.
  const scaleX=(x,y,w,lo,hi,n,c=slate)=>l(x,y,x+w,y,c,1.5)+r(n+1,j=>l(x+j*w/n,y-3,x+j*w/n,y+4,c,1.4)+text(x+j*w/n,y+18,fmt(lo+j*(hi-lo)/n,3),43,c,12));
  const cast=(x,y,s,a=0)=>at(x,y,road(0,0),s,a);
  const cloud=(x,y,s=1)=>at(x,y,d(-21,0,14,paper)+e(0,-5,24,20,paper)+d(23,0,14,paper)+e(3,6,24,11,paper),s);
  const labels=(i,n=0)=>presets[routes[i][2]][n].labels;
  const orig=(i,n=0)=>presets[routes[i][2]][n];
  const pairRails=(a,bv,ia=0,ib=1)=>rail(ia,...a,177,24,133)+rail(ib,...bv,177,205,131);
  const ground=(x=0,y=120,w=360,c=slate)=>l(x,y,x+w,y,c,2)+r(Math.floor(w/12),j=>l(x+4+j*12,y+1,x+1+j*12,y+5,c,1.4));
  const disc=(x,y,R,c,j=0)=>at(x,y,d(0,0,R,paper,c,3)+r(12,k=>at(0,0,l(R-4,0,R,0,slate,1),1,k*30))+d(0,0,5,c)+at(0,0,l(0,0,0,-R+6,c,3),1,j));



  const arcDots=(x,y,R,a,b0,c=teal,w=2)=>poly(ary(37,j=>[x+R*cos(a+(b0-a)*j/36),y+R*sin(a+(b0-a)*j/36)]),c,w);

  // Scale readings use nominal instrument units, independent of screen size.
  const span=(i,x,j=0)=>[x,orig(i,j).min,orig(i,j).max];
  const twin=(i,a,z)=>pairRails(span(i,a),span(i,z,1));
  const dash=(x,y,u,v,c=slate)=>l(x,y,u,v,c,1.5,'4 4');
  const coil=(x,y,w,h=13)=>poly([[x,y],...ary(19,j=>[x+(j+1)*w/20,y+(j%2?h:-h)]),[x+w,y]],slate,2.5);
  const block=(x,y,w=42,h=35,c=sand)=>at(x,y,b(-w/2,-h/2,w,h,c,4,ochre,1.5)+l(4-w/2,4-h/2,w/2-4,h/2-4,tan,2)+l(w/2-4,4-h/2,4-w/2,h/2-4,tan,2));
  const ruler=(x,y,w,n,u=1)=>l(x,y,x+w,y,slate,2)+r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+(j%u?6:12),navy,j%u?1:1.6));
  const beaker=(x,y,w,h,z,c=sea)=>at(x,y,b(0,h-z,w,z,c,2)+e(w/2,h-z,w/2,Math.min(3,z*.45),sky,blue,1)+p('M0 0V'+h+'H'+w+'V0','none',navy,2)+
    r(11,j=>l(w-(j%5?6:11),j*h/10,w,j*h/10,slate,1.5))+l(5,7,5,h-7,paper,2));
  // Anatomy is diagrammatic. The zoom lens has its own scale, independent of
  // the overview. Trace markers identify stages, not transit times or rates.
  const tissue=i=>frame('#f6f3ee')+defs(i,[['p','#ffeae3','#db7069'],['a','#ffcfbf',blood],['v',sky,blue],['n','#ffeda9',tan],['c','#daf4eb','#59a9a3']]);
  const lens=(x,y,R,body,c=navy)=>at(x,y,d(0,3,R+3,'#173b4c24')+d(0,0,R,paper,c,4)+body+
    arcDots(0,0,R-5,210,250,muted,2.2));
  const tissueCells=(x,y,i,n=5,q=1)=>at(x,y,r(n,j=>at(21*cos(360*j/n),21*sin(360*j/n),
    e(0,0,13,10,paint(i,'c'),jade)+e(2,1,4.8,3.4,teal,navy,.7),1,360*j/n)),q);
  const capillary=(x,y,w,h=21,c=rose)=>b(x,y,w,h,c,h/2,blood,1.4)+
    r(Math.floor(w/28),j=>at(x+14+28*j,y+h/2,e(0,0,8,5,blood)+e(0,0,5,2,'#f7958b'),1,28*(j%3-1)));
  const lungs=(x,y,i,q=1)=>at(x,y,r(2,j=>group(
    p('M5 -22C11 -42 38 -23 39 24Q39 34 25 29L6 22Q1 11 5 -22Z',paint(i,'p'),berry,1.6)+
    p('M0 -14L22 1L32 1M16 -3V14L11 17M16 7L27 18M23 1L27 -10','none',paper,3.2),
    'transform="scale('+(j?1:-1)+' 1)"'))+l(0,-44,0,-14,slate,7)+r(7,j=>l(-4,-43+4*j,4,-43+4*j,paper,1.6)),q);
  const label=(i,k,j=0)=>labels(i,j)[k];
  const chartRail=(i,n,y=177,x=22,w=135,j=0)=>rail(j,...span(i,n,j),y,x,w);
  const skyBoard=()=>frame('#122d47')+r(35,j=>d(6+173*j%345,5+227*j*j%189,j%3?.7:1.1,pale));
  const plate=()=>frame('#e9eff1')+r(10,j=>r(5,k=>d(18+j*36,24+38*k,.95,muted)));
  const chip=(x,y,s,value,w=135)=>b(x-w/2,y-13,w,28,paper,6)+text(x-w*.23,y+6,s,w*.47,slate,13)+text(x+w*.24,y+6,value,w*.48,navy,15);
  const wire=(points,on,w=3)=>poly(points,on?jade:slate,w);
  const lit=(x,y,on,mode=0,q=1)=>at(x,y,
    (on?d(0,0,25,'#ffdd654f')+r(8,j=>at(0,0,l(18,0,23,0,tan,2),1,j*45)):'')+
    (mode===2?d(0,0,14,on?sand:paper,navy,2)+text(0,5,'M'):mode===1?
    d(0,0,13,on?gold:paper,navy,2)+l(-9,-9,9,9,navy,2)+l(-9,9,9,-9,navy,2):
    d(0,-4,13,on?lemon:paper,ochre,2)+p('M-6 11L-4 -5L0 0L4 -5L6 11','none',on?orange:slate,2)+b(-8,8,16,9,navy)),q);
  const gate=(x,y,j,on,q=1)=>tap(j,+!on,at(x,y,b(-30,-27,60,42,on?'#b3edcd77':'#ffcfb074',9)+
    l(-19,0,on?19:10,on?0:-22,on?jade:berry,4)+spot(-19,0,navy,4)+spot(19,0,navy,4),q));
  const cell=(x,y,mode=0,v=3,q=1)=>at(x,y,(mode?b(-25,-19,50,38,'#ffffffcc')+l(-5,-18,-5,18,navy,2)+
    l(6,-10,6,10,navy,5)+l(-26,0,-5,0,navy,2)+l(6,0,26,0,navy,2):
    b(-29,-6,5,12,ochre)+b(-25,-13,50,26,blue)+b(-23,-13,11,26,tan,2))+
    text(-16,-20,'+',16,navy)+text(16,-20,'−',16,navy)+text(0,32,fmt(v)+' V',61),q);
  const fan=(x,y,a,q=1)=>at(x,y,d(0,0,29,paper,slate,2)+r(3,j=>at(0,0,p('M0 2C-10 -13 3 -30 12 -17Q13 -7 0 2Z',teal),1,a+120*j))+d(0,0,5,navy),q);
  const gauge=(x,y,u,q=1,c=teal)=>at(x,y,arcDots(0,0,43,-165,-15,muted,9)+arcDots(0,0,43,-165,-165+150*u,c,8)+
    r(11,j=>at(0,0,l(31,0,39,0,slate,1.6),1,-165+j*15))+at(0,0,arrow(0,0,44,0,blood,2),1,-165+150*u)+d(0,0,6,navy),q);
  const trackR=(i,j,v,y=177,x=21,w=318)=>rail(j,...span(i,v,j),y,x,w);
  const stripR=(i,vs,y=177)=>by(vs,(v,j)=>rail(j,...(orig(i,j)?span(i,v,j):[v,0,100]),y,20+j*360/vs.length,360/vs.length-40));
  const meters=(xs,y=16)=>by(xs,([s,v,c],j)=>panel(8+j*348/xs.length,y,344/xs.length,s,v,c||navy));
  const ohm=(x,y,val,c=blue,w=77)=>at(x,y,b(-w/2,-13,w,26,paper,3,c,2)+text(0,5,val+' Ω',w-4,c));
  const markerV=(x,y)=>d(x,y,14,paper,teal,2)+text(x,y+5,'V',16,jade);
  const markerA=(x,y)=>d(x,y,14,paper,blue,2)+text(x,y+5,'A',16,blue);
  // Keep length, time and mass scales distinct. Log axes carry labelled powers.
  const exponent=n=>'10'+String(n).replace(/[-0-9]/g,s=>'⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(s)]);
  const powerAxis=(x,y,lo,hi,w,step)=>at(x,y,
    l(0,0,w,0,slate,2)+r(hi-lo+1,j=>at(w*j/(hi-lo),0,
      l(0,-4,0,j%step?4:9,slate,1.6)+(j%step?'':text(0,25,exponent(lo+j),43,navy,13)))));
  for(const i of [22,41])add(i,'','分别拖动两个读数轴，点图换显示单位。核对标记间的距离与两个长度的比值。',[C('观察',['数量级','各自取景'])],(a,z,k,h)=>{
    const tiny=i===41,x=tiny?a:a*1e6,y=tiny?z*1000:z,den=k?(tiny?1000:1):(tiny?1:1e6),u=label(i,k,2),
      low=tiny?1:0,hi=tiny?3:8,pos=v=>26+(Math.log10(v)-low)*306/(hi-low),
      names=tiny?['微粒','孔径']:['站距','纸宽'];
    return [plate()+tap(3,1-h,h?
      by([a,z],(v,j)=>at(87+184*j,60,b(-77,-45,154,97,paper,8)+
        (tiny?d(0,0,37*v/orig(i,j).max,j?ice:teal,j?navy:jade,j?4:1):
          j?b(-v,-33,2*v,66,ice,5,blue,2):l(-57,0,-57+3.8*v,0,teal,3)+spot(-57,0,orange)+spot(-57+3.8*v,0,orange)))) :
      b(8,9,344,108,paper)+powerAxis(26,48,low,hi,306,tiny?1:2)+
        by([x,y],(v,j)=>at(pos(v),0,l(0,21,0,98,j?teal:blue,2)+spot(0,j?90:28,j?teal:blue,7))))+
      tap(2,1-k,l(k?187:7,155,k?342:162,155,ochre,2)+by([x,y],(v,j)=>tag(88+181*j,137,names[j]+' '+fmt(v/den,8)+' '+u,171,j?jade:blue)))+
      twin(i,a,z),
      '甲 '+fmt(x/den,8)+' '+u+'，乙 '+fmt(y/den,8)+' '+u+'。长的是短的约 '+fmt(Math.max(x/y,y/x),3)+' 倍。'+(h?'局部单独放大。':'按 '+(tiny?'nm':'mm')+' 取对数刻度。'),
      tiny?'1 μm = 1000 nm。两者都是长度。刻度每跨一大格增长十倍，换显示单位不改变比值。':'1 km = 1000000 mm。各自取景窗口不能直接比较画面长度，数量级轴每一小格相差十倍。'];
  });
  add(292,'','在两条对数轴上分开拖拽标记，点图切换相邻刻度。指数一样时能否把两个量直接相加？',[C('视野',['全轴','附近'])],(x,z,k)=>{
    return [frame()+tap(2,1-k,by([x,z],(v,j)=>at(0,37+76*j,
      b(6,-32,348,72,paper)+powerAxis(29,3,k?v-2:-12,k?v+2:10,302,k?1:4)+
      tag(180,-17,(j?'周期 ':'长度 ')+exponent(v)+(j?' s':' m'),145,j?jade:blue)+
      spot(k?180:29+302*(v+12)/22,4,j?teal:blue))))+
      twin(292,x,z),
      '长度 '+exponent(x)+' m，周期 '+exponent(z)+' s。'+(k?'放大相邻指数。':'对照全轴。')+(x===z?'指数相同但量纲不同。':'两种量纲不同。'),
      '各轴相邻指数相差 1，数值相差十倍。米是长度单位，秒是时间单位，不能把二者当作同一种量来比较大小。'];
  });
  add(136,'','点整米段切换单位，沿末段拖动厘米标记，再把两段首尾相接。',[C('记录',['厘米','米'])],(a,z,k)=>{
    const n=a*100+z;
    return [plate()+tap(2,1-k,b(12,15,336,132,paper)+
      r(a,j=>b(26+61*j,56,60,32,teal,3))+bar(26+61*a,56,z*.61,32,orange)+
      ruler(26,98,305,k?5:50,k?1:10)+text(170,134,a*100+' cm + '+z+' cm',245)+
      tag(179,34,k?fmt(n/100)+' m':n+' cm',146))+
      grip(26+.61*n,72,1,.61)+twin(136,a,z),
      '两段合计 '+(k?fmt(n/100)+' m':n+' cm')+'。原记录 '+a+' 米 '+z+' 厘米。',
      '1 m = 100 cm，先统一单位再相加。小格表示 10 cm，末段可落在两条小刻线之间。'];
  });
  // Instrument boards keep a common origin, even when the sample moves.
  const scaleTool=(x,y,q,c=sky)=>at(x,y,b(-8,0,16,104,paper,7,slate)+d(0,105,13,c,slate,1.6)+
    bar(-4,100-q*95,8,8+q*95,c)+r(11,j=>l(8,100-j*9.5,j%5?14:21,100-j*9.5,navy,1.5)));
  const deck=(x,y,s)=>at(x,y,b(-71,0,142,9,slate,4)+b(-60,8,120,42,navy)+
    b(-48,15,96,27,mint,4)+text(0,34,s,88,navy,16));
  add(133,'','点样品增加一块，再点工具依次核对长度、质量、温度。把两块排成一列或叠放。',[C('摆法',['并排','叠放'])],(k,n,h)=>{
    const x=k===0?85:179-(n&&!h?45:0),y=k===0?109:99;
    return [plate()+tap(1,1-n,r(1+n,j=>at(x+90*j*(1-h),y-42*j*h,
        b(-45,-42,90,42,j?sea:rose,5,slate)+b(-43,-40,23,38,j?ice:paper)+l(-17,-40,-17,-2,slate))))+
      tap(2,1-h,k===0?scaleX(40,110,270,0,9,9)+dash(40,48,40,107)+dash(40+90*(1+n*(1-h)),48,40+90*(1+n*(1-h)),107):
        k===1?deck(179,99,12*(1+n)+' g'):scaleTool(308,22,.55,blood)+tag(160,132,'22 ℃'))+
      tabs(0,k,labels(133),178,5,200)+tabs(2,h,['并排','叠放'],178,208,146),
      (1+n)+' 块'+(h?'叠放':'并排')+'。'+['水平长度 '+3*(1+n*(1-h))+' cm。','总质量 '+12*(1+n)+' g。','温度均为 22℃。'][k],
      '每块的长度 3 cm、质量 12 g，温度相同。并排总长度或总质量可以相加，温度不相加。'];
  });
  for(const i of [153,242])add(i,'','拖两把标尺改变单位，末段不足一格时照实际长度算。点桌面换成同一把标准尺。',[C('标记',['全长','标出余段'])],(a,z,k,h)=>{
    const div=[a,z].map(n=>k?10:n);
    return [plate()+tap(2,1-k,b(17,56,326,54,sand,3,ochre,2)+l(35,104,35,122,ochre,7)+l(326,104,326,122,ochre,7)+
      text(175,87,'桌长 100 cm',106,ochre,16)+
      by([a,z],(m,j)=>at(70+j*212,86,i===153?
        b(-m,-6,m*2,20,tan,7)+r(4,v=>b(-m+v*m*.5,-20+(v-1.5)**2*2,m*.45,23,ochre,4)):
        poly([[-m,-13],[-m*.6,3],[0,7],[m*.6,-12],[m,-13]],ochre,3)+l(-m,13,m,13,orange,2))))+
      by(div,(m,j)=>at(17,j?126:29,tap(3,1-h,r(Math.ceil(100/m),v=>{
        const w=Math.min(m,100-v*m);
        return b(v*m*3.26,0,3.26*w,17,v%2?ice:mint,2,slate,1)+
          (h&&w<m?bar(v*m*3.26,0,3.26*w,17,orange):'');
      })+text(158,j?34:-9,(j?'乙 ':'甲 ')+m+' cm × '+fmt(100/m,2)+' 格',248))+
      (h?l(0,1,0,16,blood,3):'')))+twin(i,a,z),
      (i===153?'掌宽 ':'一拃 ')+a+'、'+z+' cm。甲每格 '+div[0]+' cm，乙每格 '+div[1]+' cm。'+(h?'余段 '+div.map(m=>100%m).join('、')+' cm。':'共约 '+div.map(m=>fmt(100/m,2)).join('、')+' 格。'),
      '格数要乘每格长度，还要计入不足整格的部分。统一单位时两把尺均按 10 cm 分格。'];
  });
  add(1932,'','拖物体长度，再拖一个单位的长度。点有余数的铺排图，看最后一个单位还缺多少。',[C('末段',['只看已有','补足整格'])],(n,a,k)=>{
    const z=Math.floor(n/a),s=n%a,x=23+n*11;
    return [frame()+tap(2,1-k,ruler(23,29,264,24,4)+bar(23,52,n*11,24,teal)+
      r(z,j=>b(23+j*11*a,89,a*11,26,ice,2,blue,1.4))+
      (s?bar(x-11*s,89,s*11,26,orange):'')+
      (k?b(23+11*z*a,87,11*a,30,'none',2,ochre,2):'')+
      text(175,150,n+' ÷ '+a+' = '+z+' 余 '+s))+
      grip(x,64,0,11)+grip(23+11*a,105,1,11)+tabs(2,k,['按实际长度','补足末格'],179),
      '完整 '+z+' 份，余 '+s+' 格。'+(k?(s?'补 '+(a-s)+' 格成为整份。':'刚好整除，无需补。'):'每单位 '+a+' 格。'),
      '固定总长度时，单位越长，所需单位数越少。单位数可以带不足一份的余量。'];
  });
  add(1943,'','沿格线拖下条两端，先比较右端位置。点图将两条左端对齐，再比较实际长度。',[C('摆放',['原位','左对齐'])],(x,n,k,h)=>{
    const z=h?0:x;
    return [frame()+graph(22,75,312,60,13)+by([[0,6],[z,n]],([u,v],j)=>at(22+24*u,43+56*j,
      tap(2,1-k,b(0,-12,24*v,24,j?teal:blue)+text(v*12,5,k?v:u+v,40,paper,16))))+
      (k?dash(22+z*24,76,22+z*24,143):dash(166,18,166,141))+
      ruler(22,126,312,13,1)+grip(22+24*x,143,0,24)+grip(22+(z+n)*24,99,1,24)+tabs(3,h,['原位','左对齐'],179),
      (h?'对齐后':'原位置')+'，下条从第 '+z+' 格到第 '+(z+n)+' 格。'+(k?'全长 '+n+' 格，'+(n<6?'上条更长。':n>6?'下条更长。':'一样长。'):'只看右端位置。'),
      '上条长 6 格。长度等于终点减起点，移动整条不改变长度。左对齐时下方把手保留原始起点。'];
  });
  add(223,'','拖零位刻线改变边缘偏移，点样品按零刻度摆正。多记几次，观察哪一类偏差依然存在。',[C('对齐位置',['塑料边','零刻度'])],(z,n,k)=>{
    const s=21+5.8*z,q=k?s:21;
    return [plate()+tap(2,1-k,b(21,74,320,43,sand,4,ochre)+ruler(s,75,290,50,5)+
      r(11,j=>text(s+29*j,106,j*5,27,navy,12))+b(q,33,232,32,teal)+text(q+116,54,'40 mm',142,paper)+
      dash(q+232,66,q+232,107,blood))+
      grip(s,76,0,5.8)+r(n,j=>tap(1,j+1,tag(42+54*j,139,40-z*(1-k),47)))+
      trackR(223,1,n,178,25,142)+tabs(2,k,['塑料边','零刻度'],178,190,164),
      (k?'从零位':'贴边')+'，记录 '+n+' 次均为 '+(40-z*(1-k))+' mm。零线距边缘 '+z+' mm。',
      '重复读数不能消除共同偏差。测量时先校对零刻度，或用两端位置相减。'];
  });
  add(160,'','沿方块右侧拖动棱长，点面切到立方体。观察一厘米网格的行数与层数。',[C('显示',['整块','分一层'])],(n,k,h)=>{
    const w=5.55*n,face=(x,y,z)=>at(x,y,b(0,0,w,w,z,1,navy,1.5)+r(n-1,j=>l((j+1)*5.55,0,(j+1)*5.55,w,paper,.93)+l(0,(j+1)*5.55,w,(j+1)*5.55,paper,.93)));
    return [plate()+tap(1,1-k,at(25,146-w,
      (k?r(n,j=>at((n-1-j)*2.3,(j-n+1)*2.1,b(0,0,w,w,sea,1,navy,.8))):'')+
      face(h?-10:0,h?4:0,k?teal:sea)))+
      grip(25+w,149,0,5.55)+tap(2,1-h,panel(191,20,160,k?'体积':'单面面积',n**(k?3:2)+(k?' cm³':' cm²'))+
      panel(191,90,160,k?'密度 kg/m³':'换成 m²',fmt(k?2e6/n**3:n*n/1e4,4)))+
      trackR(160,0,n,178,21,142)+tabs(1,k,labels(160,1),178,180,175),
      '棱长 '+n+' cm，'+(k?'体积 '+fmt(n**3/1e6,6)+' m³，密度约 '+fmt(2e6/n**3,2)+' kg/m³。':'一个面 '+fmt(n*n/1e4,4)+' m²。')+
      (h?'单层有 '+n*n+' 小格。':'看完整网格。'),
      '质量固定为 2 kg。长度换算倍数 100 对面积要平方，对体积要立方。'];
  });
  add(187,'','拖三个独立砝码的读数，点天平切换 g 和 kg。用毫克放大尺核对小数部分。',[C('统一到',['g','kg'])],(a,z,n,k)=>{
    const vals=[a*1000,z,n/1000],total=vals.reduce((x,y)=>x+y,0);
    return [plate()+tap(3,1-k,deck(98,99,fmt(k?total/1000:total,6)+(k?' kg':' g'))+
      by(vals,(v,j)=>block(54+44*j,96-(v*[.045,.08,46][j]+9)/2,35,v*[.045,.08,46][j]+9,[sand,mint,ice][j]))+
      (k?l(39,134,49,134,teal,2):''))+
      by(vals,(v,j)=>at(184,28+j*48,chip(81,0,[a+' kg',z+' g',n+' mg'][j],fmt(v)+' g',161)+bar(2,17,v*[.16,.32,160][j],5,[tan,teal,blue][j])))+
      stripR(187,[a,z,n]),'合计 '+fmt(k?total/1000:total,6)+(k?' kg':' g')+'。末项为 '+fmt(n/1000)+' g。',
      '1 kg = 1000 g，1 g = 1000 mg。三根短尺按各自量程绘制，不能直接用线长相加。'];
  });
  for(const i of [278,399,428])add(i,'','切换物理量，拖输入与分母。点右侧读数窗，对照物理量符号与单位符号。',[C('对照',['表达式','代数值'])],(k,n,a,h)=>{
    const u=k?'Ω':'m/s',v=fmt(n/a),x=22+14*n;
    return [plate()+tap(0,1-k,k?p('M25 43H190V121H25Z','none',navy,3)+cell(110,121,1,n,.88)+
        ohm(110,43,v,teal)+markerA(25,80)+tag(110,82,a+' A',80):
      ground(16,108,194)+cast(x,84,.74)+dash(x,110,x,142)+ruler(22,131,168,12,3)+
        disc(58,38,26,slate,a*45)+text(124,44,a+' s',66))+
      tap(3,1-h,panel(220,16,132,h?'代入':k?'电阻':'速度',h?n+' ÷ '+a:k?'R = U / I':'v = s / t')+
        panel(220,87,132,i===428?'换算后':i===399?'单位符号':'读数',i===428?(k?fmt(n/a/1000,6)+' kΩ':fmt(3.6*n/a)+' km/h'):v+' '+u)+(h?l(235,78,335,78,ochre,3):''))+
      (i===428?ruler(229,145,116,10,5):i===399?l(244,123,261,123,orange,3):'')+
      tabs(0,k,labels(i),179,4,117)+rail(1,n,1,12,179,142,74)+rail(2,a,1,4,179,253,78),
      (k?'电压 '+n+' V，电流 '+a+' A。R':'路程 '+n+' m，用时 '+a+' s。v')+' = '+v+' '+u+'。'+(i===428?(k?'换算为 '+fmt(n/a/1000,6)+' kΩ。':'换算为 '+fmt(3.6*n/a)+' km/h。'):'')+(h?'已代入数值。':'以符号表达。'),
      k?'R 表示电阻，单位为欧姆，符号 Ω。这里假设只有一个电阻和理想仪表。':'v 表示平均速度，m/s 是米每秒。用总路程除以所用时间。'];
  });
  add(1781,'','拖指针，再点上方读数轴把每格平分。对照相同格数和相同位置分别对应多少度。',[C('比较',['同格数','同位置'])],(n,k,h)=>{
    const x=27+30.6*n/(h?1:1+k),a=n*(h?1+k:1),T=10+a/(k+1);
    return [plate()+tap(1,1-k,b(8,7,344,149,paper)+ruler(27,99,306,10*(1+k),k+1)+
        text(29,139,'10 ℃',55)+text(329,139,'20 ℃',55)+text(176,138,'每小格 '+1/(1+k)+' ℃',181))+
      arrow(x,53,x,99,orange,3)+grip(x,45,0,30.6/(h?1:1+k))+
      tag(clamp(x,57,304),19,T+' ℃',93)+
      tabs(1,k,['原始','每格平分'],177,4,169)+tabs(2,h,['同格数','同位置'],177,175,181),
      (h?'同位置':'同格数')+' · 每小格 '+1/(1+k)+' ℃，从 10℃ 起数 '+a+' 格，对应 '+T+' ℃。',
      '10 到 20 之间差 10 ℃。等分为 10 格或 20 格，每格分别为 1 ℃ 或 0.5 ℃。'];
  });
  add(1924,'','拖过相同时间段，比较水面与右边的分段柱。点容器，对照等距刻度和等时刻度。',[C('标线',['等体积','等时间'])],(n,k,h)=>{
    const m=k?[0,30,55,75,90,100]:[0,20,40,60,80,100],v=m[n],dv=v-m[n-1];
    return [frame()+tap(2,1-h,beaker(27,21,104,125,1.25*v)+
      r(6,j=>l(h?8:15,146-1.25*(h?m[j]:20*j),32,146-1.25*(h?m[j]:20*j),h?ochre:navy,2)))+
      r(5,j=>tap(0,j+1,at(171+38*j,136,bar(-15,-3.5*(m[j+1]-m[j]),30,3.5*(m[j+1]-m[j]),j+1===n?teal:sea)+
        text(0,18,j+1,29)+(j+1===n?l(-16,1,16,1,ochre,3):''))))+
      text(250,22,'本段 '+dv+' · 累计 '+v,189)+trackR(1924,0,n,179,24,118)+tabs(1,k,labels(1924,1),179,161,195),
      '第 '+n+' 段增加 '+dv+' 份，累计 '+v+' 份。'+(h?'按等时间分格。':'等体积刻度。')+(k?'后段流量更小。':'每段增量相同。'),
      '等截面容器中，只有在流量不变时，等距刻度才表示相同的时间间隔。'];
  });
  // Sample counts are classroom records; the axis is elapsed time.
  for(const i of [1955,1963,1733])add(i,'','拖动观察时长和计数。点图切换到统一时间，用手柄比较相同时长下的折算值。',[R('对照时长',1,5,1,'分')],(n,a,k,h)=>{
    const min=i===1733?a:a/60,v=n/min,x=min=>19+min*(i===1733?16:40),z=x(k?h:min),H=Math.max(k?v*h:n,1);
    return [plate()+tap(2,1-k,graph(10,84,214,67,5)+poly([[19,138],[z,32]],teal,2.8)+
      by(ary(1+Math.floor(k?h:min),j=>j),(w,j)=>d(x(j),138-106*j/(k?h:min),4,sea))+
      spot(z,32,orange,6)+text(79,24,fmt(H,2)+' 次',109)+panel(231,18,121,'每分钟',fmt(v,2)+' 次')+
      panel(231,93,121,'对照 '+h+' 分',fmt(v*h,2)+' 次'))+
      twin(i,n,a)+grip(x(h),144,3,i===1733?16:40),
      (i===1955?'课堂次数记录':'发现记录')+' · '+n+' 次，用时 '+a+(i===1733?' 分钟':' 秒')+'。'+(k?'按相同时间比较。':'按原观察时长。')+
      '平均 '+fmt(v,2)+' 次/分，按 '+h+' 分折算为 '+fmt(v*h,2)+' 次。',
      '纵向按当前总数缩放，直线只表示平均速度。折算值不等于另一次实际记录，观察范围、方法与条件也要一致。'];
  });
  for(const i of [42,253])add(i,'','拖虚线改变达标标准，点任一柱截取截至该次的记录。切换方案，比较前后达标次数。',[C('对照',['展开','叠上另一组'])],(n,k,v,h)=>{
    const tables=i===42?[[9,8,0,7,0,0,9,8,8,0],[7,8,9,7,9,8,9,9,8,8]]:[[8,10,9,7,9,10,8,9,9,9],[10,10,9,10,10,10,10,8,10,10]],
      m=tables[k],a=m.slice(0,n).filter(z=>z>=v).length;
    return [plate()+tap(3,1-h,graph(11,87,335,65,10))+
      r(10,j=>tap(0,j+1,at(29+30*j,142,
        b(-13,-109,26,113,j<n?'#f2fbfb66':'#dbe4e488',3)+
        bar(-10,-10*m[j],20,10*m[j],j>=n?muted:m[j]>=v?teal:orange)+
        (h?l(-10,-10*tables[1-k][j],10,-10*tables[1-k][j],plum,4):'')+text(0,16,j+1,29))))+
      l(17+30*n,32,17+30*n,142,teal,1.2)+dash(13,142-10*v,326,142-10*v,berry)+grip(334,142-10*v,2,-10,true)+
      text(174,19,'达标 '+a+'/'+n+' · '+fmt(100*a/n,1)+'%',251)+
      tabs(1,k,labels(i,1),181,5,127)+tabs(3,h,['本组','叠加另一组'],181,134,218),
      label(i,k,1)+' · 前 '+n+' 次有 '+a+' 次至少 '+v+(i===42?' 转。':' 枚。')+
      '达标率 '+fmt(100*a/n,1)+'%。'+(h?'紫线为另一组。':'仅看本组。'),
      i===42?'使用同样供能和相同的达标标准比较。一次启动不能说明连续表现。':'预估容量是待检验的猜想。图中记录是另外一组证据，不能把猜想登记成实测结果。'];
  });
  add(170,'','沿时间轴拖光标，加入中点记录，检查曲线是否还沿原来的直线。点图显示差值。',[C('辅助',['仅原线','着色差值'])],(n,k,h)=>{
    const x=26+3.6*n,q=26+n/15,y=q-k*(1-Math.abs(n-30)/30),fy=a=>136-(a-26)*25;
    return [plate()+tap(2,1-h,graph(9,84,251,70,6)+
      (h?p('M26 136L134 111L242 36Z',sand):'')+dash(26,136,242,36)+
      (k?poly([[26,136],[134,111],[242,36]],teal)+spot(134,111,teal):'')+
      spot(26,136,blue)+spot(242,36,blue)+l(x,21,x,151,orange,1.8)+
      panel(264,19,91,'13 时后',n+' 分')+panel(264,92,91,'图读数',fmt(y,1)+' ℃'))+
      grip(x,fy(y),0,3.6)+tabs(1,k,['两端','加中点'],178,7,178)+tabs(2,h,['原线','差值'],178,190,165),
      n+' 分 · '+fmt(y,2)+' ℃，'+(n===0||n===60||k&&n===30?'记录点。':'图线插值。')+(k?'中点新增记录为 27℃。':'中点按两端线性估计 28℃。')+
        (h?'着色为假设加点后的偏差。':'看折线。'),
      '模拟记录从 13 时 26℃ 到 14 时 30℃。两点间连线不是各时刻的实测值。'];
  });
  add(211,'','调节每天少用的时长。点记录窗切换预计和实施记录，展开与原计划的差。',[C('记账',['累计','差额'])],(n,k,h)=>{
    const u=n-4;
    return [plate()+tap(1,1-k,meters([['计划少用','4 h'],[k?'时长记录':'假设时长',n+' h'],['节电估计',fmt(.1*n)+' kWh']],10))+
      tap(2,1-h,b(15,72,332,78,paper)+
        (h?arrow(180,99,180+u*34,99,teal,5)+text(177,140,'比计划 '+mag(.1*u)+' kWh'):
        r(n,j=>at(47+38*j,99,lit(0,0,true,0,.65)))+ruler(28,125,304,8,4)))+
      grip(28+38*n,122,0,38)+tabs(1,k,['假设','有时长记录'],178,4,196)+tabs(2,h,['合计','差额'],178,204,150),
      label(211,k,1)+' · 少用 '+n+' 小时，估计节电 '+fmt(n*.1)+' kWh。'+(h?'比计划 '+mag(u*.1)+' kWh。':'计划为 0.4 kWh。'),
      '题设设备功率 100 W。即使有时长记录，仍要将计算结果与电表记录区分。'];
  });
  const sun=(x,y,z=1)=>at(x,y,r(10,j=>at(0,0,l(17,0,23,0,tan,2),1,j*36))+d(0,0,13,gold,orange,2)+d(-4,-4,5,sand),z);
  const rain=(x,y,s=1)=>at(x,y,cloud(0,0)+r(6,j=>l(j*8-19,23,j*8-23,34,blue,2)),s);
  const windmill=(x,y,a,s=1)=>at(x,y,l(0,0,0,43,navy,3)+r(3,j=>at(0,0,p('M0 0L17 -5L30 -1L16 2Z',paper,blue,1.2),1,a+j*120))+spot(0,0,tan),s);
  const energyIcon=(k,n)=>[()=>at(0,-3,b(-22,5,45,23,slate)+r(4,j=>block(-15+j*10,2+4*(j%2),12,11,navy))+
      p('M0 -4Q-15 -11 0 -28Q0 -18 9 -13Q13 -1 0 -4Z',orange,ochre)),
    ()=>at(0,0,sun(-14,-17,.84)+at(7,18,b(-33,-13,66,26,blue,2)+r(5,j=>l(-24+j*12,-12,-24+j*12,12,ice,1.4)),1,14)),
    ()=>rain(0,-12,.8)+wave(-33,24,66,4,2,blue,38*n),()=>windmill(0,-7,25*n)][k]();
  for(const i of [30,338,346,349,352])add(i,'','拖动分配标记，点两种来源进行替换。按能源来源和发电装置分开比较。',[C('观察',['供电分配','可再生份数'])],(k,n,h,g)=>{
    const total=(k?n:0)+(h?10-n:0),amounts=[n,10-n],notes=['煤的形成需很长时间。','光伏板将太阳辐射转成电能。','太阳辐射促进蒸发，降水汇流形成水能。','大气运动提供风能。'];
    return [frame(ice)+by([k,h],(v,j)=>at(68+j*222,53,tap(j?2:0,j?1-h:(k+1)%4,
       energyIcon(v,amounts[j])+text(0,53,label(i,v)+' · '+amounts[j]+' 份',109))))+
      tap(3,1-g,at(180,41,i===338?(k===1?energyIcon(1,n):fan(0,0,n*16,.91)):
        i===352&&k===2?sun(-13,-17,.73)+arrow(-7,23,-7,-2,blue,2)+rain(15,-3,.43)+wave(-23,28,49,3,2,blue):
        i===346?disc(0,0,25,k?jade:ochre,k?32:313):lit(0,0,true,0,1))+arrow(104,55,147,45,jade,2+n*.5)+arrow(252,55,213,45,blue,7-n*.5)+
      text(180,92,g?'可再生 '+total:'合计 10',106)+
      r(10,j=>at(40+31*j,131,b(-13,-12,26,24,j<n?teal:blue,4)+
        ((j<n?k:h)?d(0,0,5,grass):l(-6,4,6,-4,paper,2))))+
      (g?bar(26,149,30.8*total,6,leaf):''))+
      grip(24+31*n,117,1,31)+tabs(0,k,labels(i),180,4,213)+tabs(2,h,labels(i,2),180,220,134),
      label(i,k)+' '+n+' 份，'+label(i,h,2)+' '+(10-n)+' 份。'+(g?'单列':'合看')+'可再生 '+total+' 份。'+(i===338?'主设备示意为'+['汽轮机','光伏板','水轮机','风轮'][k]+'。':i===346?'时钟仅示补给快慢。':'')+notes[k],
      '电是能量载体，设备本身不是能源。每格只表示供电量的一份，斜线为煤，圆点表示本题的可再生来源。'];
  });
  add(149,'','拖动校园用水量，再调回用份额。点水箱将用水总量与另外取用的水量分开。',[C('观察',['总用量','扣除回用'])],(a,z,k)=>{
    const v=a*z/100;
    return [plate()+tap(2,1-k,beaker(39,28,105,111,1.11*a,ice)+b(40,139-v*1.11,103,v*1.11,teal,1)+
      dash(24,50.2,166,50.2,ochre)+
      (k?poly([[145,130],[174,130],[174,20],[94,20],[94,45]],teal,2+z/30)+arrow(94,24,94,42,teal):'')+
      panel(188,19,164,k?'另取':'总用量',fmt(k?a-v:a)+' t')+panel(188,89,164,'回用量',fmt(v)+' t'))+
      grip(35,139-a*1.11,0,-1.11,true)+twin(149,a,z),
      '总用量改变 '+mag(a-80)+' t，回用比例 '+z+'%，共 '+fmt(v)+' t。'+(k?'另取 '+fmt(a-v)+' t。':'看全部。'),
      '原日用水量为 80 t。总量的减少和回用水量要分开记录，回用比例提高时总量未必降低。'];
  });
  add(337,'','拖柱顶调节两年数据，点标记切换增加量和相对变化。交换高低关系，观察分母是哪一年。',[C('比较',['增量','增幅'])],(a,z,k)=>{
    const f=100*(z-a)/a;
    return [plate()+graph(7,84,207,69,4)+by([a,z],(w,j)=>at(61+101*j,140,bar(-25,-5.6*w,50,5.6*w,j?teal:sea)+
      text(0,17,j?'本年':'上年',75)+grip(0,-5.6*w,j,-5.6,true)))+
      tap(2,1-k,dash(16,140-a*5.6,216,140-a*5.6,ochre)+arrow(110,140-a*5.6,110,140-z*5.6,ochre)+
      panel(223,27,130,k?'增幅':'增量 · 亿度',k?mag(f)+'%':mag(z-a))+
      (k?b(34,140-a*5.6,54,a*5.6,'none',6,ochre,2):'')+text(287,125,a+' → '+z,121))+
      tabs(2,k,['增加量','相对变化'],180),
      '上年 '+a+'、本年 '+z+' 亿千瓦时。'+(k?'相对变化 '+fmt(f,1)+'%。':'增加 '+mag(z-a)+' 亿千瓦时。'),
      '比较时段长度一致。增量是本年减上年，相对变化用这一差额除以上年的记录。'];
  });
  add(185,'','拖动车让它在直线道路上前进。点铃铛和车灯，再分层对照位置、发声与入射光。',[],(n,h,g,k)=>{
    const x=45+n*29;
    return [frame(ice)+ground(9,127,336)+cast(x,102,.87)+tap(1,1-h,
      at(x,52,p('M-16 6Q-9 -17 0 -14Q10 -16 16 6Z',gold,ochre,2)+d(0,8,4,ochre)+
        (h?by([20,26,32],R=>arcDots(0,0,R,-40,40,blue,2)):'')))+
      tap(2,1-g,lit(333,48,g,0,.87)+(g?arrow(320,58,x+27,98,orange)+arrow(x+27,98,318,86,teal):''))+
      ruler(45,134,232,16,2)+(k===0?arrow(45,151,x,151,teal,3):target(k===1?x:x+27,k===1?51:98,17))+
      text(137,18,'车离起点 '+n*2+' m',201)+trackR(185,0,n,179,23,129)+tabs(3,k,labels(185,3),179,170,185),
      n+' 秒，车离起点 '+n*2+' m。铃铛'+(h?'振动':'静止')+'，入射灯'+(g?'开':'关')+'。'+label(185,k,3)+'层。',
      '同一画面中要分清车相对路面的位置变化、铃铛振动和光的传播。声波和光路仅示方向，图示无声。'];
  });
  // Comparison of two symbolic models does not assign orbits to electrons.
  add(289,'','点外圈和中心，再切换模型。拖动图例间距，检验哪些信息不因画法改变。',[R('外围半径',34,64,52,'图格')],(k,h,n)=>{
    const count=k?8:6;
    return [(k?skyBoard():plate())+tap(0,1-k,d(102,84,n,k?'none':ice,k?slate:muted,1.5)+
      (k?sun(102,84,1.13):r(8,j=>spot(102+10*cos(135*j),84+10*sin(135*j),j%2?blood:slate,7))))+
      r(count,j=>tap(1,1,at(102+n*cos(360*j/count),84+n*sin(360*j/count),
        spot(0,0,k?[slate,sand,sea,orange,tan,muted,aqua,blue][j]:teal,h?9:6)+(!k?l(-4,0,4,0,paper,1.3):''))))+
      (h?target(102+n,84,14):target(102,84,23))+
      panel(199,17,152,'中心',k?'太阳':'原子核')+panel(199,91,152,'外围',count+(k?' 颗行星':' 个电子'))+
      rail(2,n,34,64,178,24,132)+tabs(1,h,labels(289,1),178,176,177),
      label(289,k)+' · '+(h?'外围 '+count+' 个标记。':k?'中心为太阳。':'中心为原子核。')+'图示半径 '+n+' 格。',
      '只比较中心与外围的关系。圆线标出排布范围，不表示电子绕核的实际路径，更不能据此推断二者遵循同一种运动模型。'];
  });
  add(306,'','沿左侧选择轨迹，点中央叠加待检验的结构图。拖动进度，分开观察记录和解释。',[R('轨迹进度',0,100,72,'%')],(k,n,h)=>{
    const Y=j=>22+j*17,path=j=>[[38,Y(j)],[156,Y(j)],j===4?[53,153]:[316,j===3?24:Y(j)]];
    return [plate()+tap(0,1-k,k?d(175,86,60,ice,sea)+d(175,86,12,orange,ochre):b(37,9,288,143,paper))+
      r(8,j=>tap(1,j+1,poly(path(j),j===n-1?blood:slate,j===n-1?3:1.4)+
        d(...path(j)[2],j===n-1?6:3,j===n-1?blood:teal)))+
      track(path(n-1),h/100,gold)+grip(20,Y(n-1),1,17,true)+
      tabs(0,k,labels(306),179,4,177)+rail(2,h,0,100,179,201,134),
      '记录 '+n+' · '+(n===5?'明显折返。':n===4?'发生偏转。':'近似直行。')+(k?'叠加模型。':'只看轨迹。')+'追踪 '+h+'%。',
      '虚拟记录只作方向比较。中心核示意用于解释散射，不是测得的核图像，线条数量不代表真实比例。'];
  });
  add(297,'','拖动内容物和衬层两段，点容器切换到承重检查。找出装运上限对应的最大装载量。',[C('比较',['分层','总质量'])],(a,z,k)=>{
    const m=a+320+z;
    return [plate()+tap(2,1-k,b(21,21,147,123,slate,7)+b(28,27,133,110,sand,6)+
      b(29+z*.05,28+z*.05,131-z*.1,108-z*.1,paper,5)+
      b(30+z*.05,135-z*.05-a/1500*(106-z*.1),129-z*.1,a/1500*(106-z*.1),sea,3)+
      panel(183,17,169,'合计',m+' g',m>1500?blood:teal)+
      panel(183,84,169,'内容物上限',1180-z+' g')+
      (k?bar(23,149,m*.163,8,m>1500?blood:teal)+l(267.5,145,267.5,160,navy,2):''))+
      twin(297,a,z),
      '空盒 320 g，内容物 '+a+' g，衬层 '+z+' g。'+(k?'核对总质量。':'分开观察。')+(m>1500?'超 '+(m-1500)+' g。':'余 '+(1500-m)+' g。'),
      '1500 g 是本题运输限制。这里只验证质量条件，衬层厚度与填充高度作示意，不代替保温记录。'];
  });
  for(const i of [319,1934])add(i,'','拖入射照度，点样片切换材料。点击接收屏，在条纹和光线图之间切换。',[C('观察',['条纹','光线'])],(k,n,h)=>{
    const v=[.9,.65,0][k]*n;
    return [skyBoard()+tap(0,(k+1)%3,b(14,29,118,116,k===2?slate:k===1?muted:ice,8,sky,2)+
      dim(r(7,j=>b(23+15*j,47,8,81,navy,2)),n/200)+text(73,18,'入射 '+n+' lx',130,paper))+
      arrow(144,83,183,83,gold,2+n*.02)+
      tap(2,1-h,b(196,24,152,128,navy,8,muted)+
        (h?by(n?[0,1,2,3,4]:[],j=>l(203,52+17*j,230,52+17*j,gold,1+n/100)+
          (v?r(k===1?3:1,m=>l(230,52+17*j,335,52+17*j+(k===1?20*(m-1):0),gold,1+v/180)):'')):
          dim(k===1?r(5,j=>e(230+20*j,87,27,42,'#ffffff44')):r(7,j=>bar(210+j*19,47,9,81,ice)),v/180))+
        text(275,18,'出射 '+fmt(v)+' lx',144,paper))+
      bar(201,140,137*v/180,5,teal)+tabs(0,k,['透明','磨砂','遮光'],179,3,177)+trackR(i,1,n,179,204,123),
      label(i,k)+' · '+n+' lx 入射，示例出射约 '+fmt(v)+' lx。'+(h?'看光路。':'看条纹。')+
      (!n?'没有入射光。':k===1?'能透光但细节模糊。':k?'被遮挡。':'可以辨认条纹。'),
      '透过的光量与能否清晰辨别图样是两种证据。这里的比例是同厚样片的一组假设记录。'];
  });
  add(331,'','拖过相同时长，点样片切换记录。分开对照外形偏移与背面温升。',[C('重点',['外形','背面温度'])],(n,k,h)=>{
    const z=k===2&&n>4?6*(n-4):0,u=n*[3,.8,.6][k],s=v=>v*[3,.8,.6][k];
    return [plate()+tap(1,(k+1)%3,b(25,36,24,92,coral)+r(4,j=>arrow(54,49+22*j,69,49+22*j,orange))+
      dash(79,23,79,139)+p('M79 23H111Q'+(111+z*2)+' 79 111 139H79Q'+(79+z*2)+' 79 79 23Z',sand,ochre,2))+
      tap(2,1-h,graph(167,67,178,52,5)+trace(178,112,153,v=>h?s(v*10)*3:Math.max(0,v*10-4)*(k===2?15:0),h?blood:teal)+
        spot(178+n*15.3,112-(h?3*u:2.5*z),orange)+text(254,145,h?'背面 '+fmt(20+u)+'℃':'偏移 '+z+' 格',151))+
      trackR(331,0,n,177,22,136)+tabs(1,k,labels(331,1),177,178,178),
      label(331,k,1)+' · '+n+' 分钟。'+(h?'看温升。':'看外形。')+'外形偏移 '+z+' 格，背面升温 '+fmt(u)+'℃。',
      '同厚度示例，初温 20℃。形状保持和隔热能力分别观察。外形线是放大示意，不代表实际形变量。'];
  });
  const lead=(x,y,w,h,k)=>at(x,y,b(0,-h,w,2*h,blue,h*.4,navy,1.5)+b(0,-5,w,10,tan,2)+
    (k?p('M'+(.61*w-8)+' '+(-h-2)+'l7 6 -5 4 12 '+(h-11)+' 8 -7 -2 -7 3 '+(15-h)+'Z',paper,blood,2):''));
  add(343,'','沿图中模拟导线拖动观察窗。点外层对照完整与缺口两幅资料，检查边界。',[C('截面',['横切','局部'])],(n,k,h)=>{
    const x=21+n*21,open=n===5&&k;
    return [frame()+tap(1,1-k,lead(12,80,186,24,k)+ruler(21,122,168,8))+
      b(x-11,47,22,65,'none',3,ochre,2)+grip(x,130,0,21)+
      tap(2,1-h,lens(281,75,62,h?lead(-45,6,90,31,open):d(0,0,45,blue,navy)+
        (open?p('M-5 -12L-24 -45H16L5 -9Z',paper,blood,2):'')+d(0,0,17,tan,ochre,2)))+
      text(278,155,open?'缺口':'标记未见缺口',146)+
      tabs(1,k,['完整','裂口'],178,6,177)+tabs(2,h,['横切','局部'],178,186,167),
      '第 '+n+' 格 · '+(h?'局部':'横切')+'，'+(open?'外层缺口。':'当前未标出缺口。')+(k?'整图有异常。':'示例外层连续。'),
      '导体在内部，外层绝缘材料隔开内外。单一局部示意不能确定整件设备状态，本活动只读图。'];
  });
  add(1947,'','点剖面对调观察层，比较记录的材料性质。切换剖切方向，核查交换两种材料后内外位置的变化。',[C('窗口',['端面','侧剖'])],(n,k,h)=>{
    const c=k?tan:blue,a=k?blue:tan,v=n===k;
    return [frame()+tap(0,1-n,at(92,82,h?b(-71,-35,142,70,c,7)+b(-71,-14,142,28,a,2)+
        target(0,n?-27:0,11):d(0,0,64,c,navy)+d(0,0,27,a,ochre)+target(0,n?-44:0,15)))+
      tap(1,1-k,panel(183,16,166,label(1947,n),v?'容易导电':'不易导电')+
        l(198,110,228,110,slate,3)+l(301,110,339,110,slate,3)+b(229,98,71,24,n?c:a)+
        (v?arrow(195,138,340,138,jade,4):dash(195,138,340,138,blood)))+
      tabs(0,n,labels(1947),178,4,141)+tabs(1,k,labels(1947,1),178,149,205),
      (h?'纵向':'横向')+'剖面，'+label(1947,n)+(v?'容易导电。':'不易导电。')+(k?'材料位置已交换。':'内导电，外绝缘。'),
      '课堂模型只比较材料和位置。内芯承担导电作用，外层用于隔离，二者不能互换。'];
  });
  for(const i of [1928,1929,1930])add(i,'','点灯座、开关和接触片。拖动查线标记，找出灯灭时最先遇到的断点。',[R('沿线检查',0,100,67,'%')],(a,n,k,z)=>{
    const top=n!==2,off=n===1||k,on=!a&&!off,
      points=[[74,126],[29,126],[29,39],[86,39],...(off&&top?[]:[[128,39],[221,39],[221,68]]),
        ...(a||off&&top?[]:[[221,105],[221,126],[142,126],...(off?[]:[[74,126]])])];
    return [plate()+p('M74 126H29V39H86M128 39H221V68','none',navy,3)+
      l(221,a?116:96,221,126,navy,3)+l(221,126,142,126,navy,3)+
      l(74,126,80,126,navy,3)+l(121,126,126,126,navy,3)+(top?l(142,126,126,126,navy,3):'')+
      tap(1,(n+1)%3,at(107,39,l(-21,0,21,n===1?-22:0,top&&k?tan:navy,5)+spot(-21,0,blue,4)+spot(21,0,blue,4)))+
      tap(0,1-a,lit(221,85,on)+target(221,105,11))+
      tap(2,1-k,tag(295,44,k?'绝缘体':'导体',97,k?ochre:jade)+
        (k?b(top?97:127,top?33:120,17,12,orange,3,berry):''))+
      cell(100,126,1,3,.83)+(n===2?l(124,126,142,126,k?tan:navy,4)+spot(143,126,navy,4):'')+
      tag(294,105,on?'通路':'有断点',91,on?jade:navy)+
      track(points,z/100,orange)+tabs(1,n,['上闭','断开','下闭'],178,4,185)+rail(3,z,0,100,178,209,127),
      (a?'缺一接点。':'两端均接。')+label(i,n,1)+' · '+label(i,k,2)+'，'+(on?'灯亮。':'灯灭。')+'核查 '+z+'%。',
      '只有灯泡的两个不同接点都接好并且其余各段也导通，才形成完整通路。查线顺序不代表电流速度。'];
  });
  const splitCircuit=(i,x,z,k,h)=>{
    const load=i===1960,q=[x,z],M=x+z,read=M+(load?0:k);
    return plate()+p(load?'M57 39H29V138H57M95 39H204V138H95M29 88H57M95 88H204':'M29 39H204V138H29ZM29 88H204','none',navy,2.5)+
      (!load?l(48,151,48+700*k,151,k===0?jade:ochre,3):'')+
      by(q,(v,j)=>at(0,39+49*j,(load?gate(76,0,j,v>0?1:0):markerA(76,0))+
        lit(164,0,v>0&&(!load||k),1,.78)+
        (v>0&&(!load||k)?r(Math.round(3+v*9),w=>d(103+w*47/(3+v*9),0,2.5,j?orange:teal)):'')))+
      (load?gate(76,138,2,k):markerA(76,138))+cell(156,138,1,6,.73)+
      by([x,z,load&&k===0?0:read],(v,j)=>tap(3,j,at(283,35+j*47,
        tag(0,0,['甲','乙','总'][j]+' '+fmt(load&&!k?0:v)+' A',126,h===j?jade:navy)+
        (h===j?l(-44,17,44,17,ochre,2.2):''))));
  };
  add(1960,'','点两条支路和公共段的开关，查看支路电流与总电流。再点击电流标签切换观察位置。',[C('读数',['甲','乙','总'],2)],(a,z,k,h)=>{
    const I=[a*k,z*k*.5,(a+z*.5)*k];
    return [splitCircuit(1960,a,z*.5,k,h)+tabs(3,h,['甲','乙','总'],180),
      '甲'+(a?'完好':'断路')+'，乙'+(z?'完好':'断路')+'，公共段'+(k?'完好':'断路')+'。'+['甲','乙','总'][h]+'电流 '+I[h]+' A。',
      '理想电源为 6 V。支路电阻分别为 6 Ω 和 12 Ω。公共开关断开后，两条支路都没有持续电流。'];
  });
  add(1618,'','拖两条支路读数和总表偏移值。点击读数标签定位，检查干路和支路之和的差。',[C('定位',['甲','乙','总'],2)],(a,z,k,h)=>{
    return [splitCircuit(1618,a,z,k,h)+stripR(1618,[a,z,k]),
      '支路和 '+fmt(a+z)+' A，干路显示 '+fmt(a+z+k)+' A。'+['甲','乙','总'][h]+'表 · 偏移 '+mag(k)+' A，'+(Math.abs(k)<=.01?'在允许范围。':'超出范围。'),
      '理想干路电流等于两支路电流之和。本图将总表示值误差单列，按 ±0.01 A 核查读数。'];
  });
  for(const i of [285,318])add(i,'','点物体切换形状，拖体积改变用料。点天平对照相同材料的密度与不同制品的质量。',[C('对照',['等质量','等体积'],1)],(k,a,v,h)=>{
    const rhos=[2.7,2.5,8.9],m=rhos[a]*v,rx=Math.cbrt(v/12),
      part=k===0?p('M-26 -23H26L21 23Q0 30 -21 23Z',sand,ochre,2)+e(0,-23,26,6,paper,ochre,2):
        k===1?p('M-34 3L-9 -16L32 -11V-3L10 17L-34 11Z',mint,jade,2)+l(-34,3,10,10,jade,1):
        d(0,0,23,paint(i,'v'),blue,1.5)+e(-8,-7,5,3,ice);
    return [tissue(i)+tap(0,(k+1)%3,at(86,63,part,rx))+
      tap(3,1-h,deck(86,107,fmt(m)+' g'))+
      by(rhos,(z,j)=>tap(1,j,at(187,30+j*47,text(23,5,label(i,j,1),55)+
        bar(61,-10,(h?v*z:m/z)*.24,19,a===j?teal:sea)+
        (a===j?d(54,0,4,ochre):'')+text(111,23,fmt(h?v*z:m/z,2)+(h?' g':' cm³'),88,slate,12))))+
      tabs(0,k,labels(i),179,4,152)+trackR(i,2,v,179,180,157),
      label(i,k)+' · '+label(i,a,1)+'，材料体积 '+v+' cm³，质量 '+fmt(m)+' g。'+(h?'三种材料按等体积比较质量。':'按等质量比较材料体积。'),
      '示例密度依次为 2.7、2.5 和 8.9 g/cm³。材料体积指实体部分，区别于杯的容量。不同形状不改变同种材料的密度。'];
  });
  add(294,'','点坐垫依次查看形变过程。用虚线标注原状，拖动峰值，检查撤去载荷后是否回到原位。',[C('辅助',['原状','峰值'])],(k,n,a,h)=>{
    const z=k===0?0:k===1?n:n*a/2,y=49+4*z;
    return [plate()+tap(0,(k+1)%3,at(110,117,b(-14,0,28,32,slate)+l(-70,0,70,0,navy,6))+
      b(28,y,164,115-y,sea,9,navy)+l(35,y+6,185,y+6,ice,4)+
      (k===1?arrow(110,13,110,y-2,blood,5):''))+
      tap(3,1-h,dash(16,49+4*h*n,215,49+4*h*n,ochre)+
      panel(218,18,137,'偏移量',z+' mm')+panel(218,88,137,'卸载后恢复',k===2?(100-50*a)+'%':'尚未卸载'))+
      grip(201,49+4*n,1,4,true)+tabs(0,k,labels(294),178,5,163)+tabs(2,a,['恢复','部分恢复'],178,171,185),
      label(294,k)+' · 峰值 '+n+' mm，'+label(294,a,2)+'样件，当前 '+z+' mm。'+(h?'参照峰值。':'参照原状。'),
      '题设两种坐垫的恢复比例分别为 100% 和 50%。评估能否恢复需有撤力后的尺寸记录。'];
  });
  add(1933,'','调槽宽。点磁体切换外形，点底座检查孔位，再对照合并后的安装图。',[C('视图',['试放','分开'])],(k,a,n,h)=>{
    const w=k?4:6,magnet=k?b(-36,-33,72,66,sea,6,blue,2):d(0,0,54,sea,blue,2)+d(0,0,18,paper,navy,2),
      ok=n>=w&&(a||!k);
    return [plate()+tap(1,1-a,b(90-9*n,16,18*n,127,ice,6,navy,2)+ruler(90-9*n,145,18*n,n)+
       (a?'':d(90,79,13,slate)))+
      tap(0,1-k,at(h?255:90,79,dim(magnet,.82)))+
      tap(3,1-h,h?tag(241,147,'叠合检查',130):panel(193,27,157,'槽宽 '+n+' 格',ok?'形状、尺寸合适':!a&&k?'缺孔':'空间不够')+
        text(272,128,'外宽 '+w+' 格',146))+
      grip(90+9*n,143,2,9)+tabs(1,a,labels(1933,1),179,4,168)+tabs(3,h,['试放','分开'],179,177,175),
      label(1933,a,1)+' · '+label(1933,k)+'宽 '+w+' 格，槽宽 '+n+' 格。'+(h?'分开测量。':'叠合核查。')+(ok?'满足条件。':k&&!a?'片形没有孔。':'尺寸不足。'),
      '只按本例的形状和槽宽核查安装要求，不能根据这幅图推断磁性强弱。'];
  });
  add(1945,'','拖动袋子边缘改变图上的空气份数。点袋子加标记，叠加空袋作比较。',[C('轮廓',['当前','对照空袋'])],(n,k,h)=>{
    const bag=q=>p('M33 84Q87 '+(76-q*13)+' 162 '+(78-q*10)+'Q226 '+(76-q*13)+' 274 84Q226 '+(93+q*13)+' 164 '+(91+q*10)+'Q87 '+(93+q*13)+' 33 84Z',ice,blue,2);
    return [frame()+tap(1,1-k,bag(n)+p('M274 84L311 61V107Z',ice,blue,2)+
        (k?r(n,j=>spot(76+j*30,84+sin(j*73)*6,teal,7)):'')+(h?dim(bag(0),.47):''))+
      text(161,20,'空气 '+n+' 份',136)+grip(154,91+10*n,0,10,true)+
      tabs(1,k,['轮廓','标记'],180,4,151)+tabs(2,h,['当前','对照空袋'],180,158,196),
      n+' 份空气 · '+(k?'用点作记号。':'看外形。')+(h?'叠加空袋。':'只看当前。')+(n?'袋子鼓起。':'袋子扁下。'),
      '空气看不见，也占据空间。小点是标记份数的图例，不是实际的空气分子。'];
  });
  add(1951,'','拖动阶段，点管壁切换密闭和有漏出。比较同样体积读数下，图内代表材料的点数是否相同。',[C('叠加',['当前','起始'])],(k,a,n,h)=>{
    const z=k&&!a?10:10-n,m=a?10-n:10;
    return [frame()+tap(1,1-a,b(24,52,300,65,paper,4,slate,2)+b(25,54,30*z-2,61,k?sea:ice,3)+
      r(m,j=>spot(24+30*z*(j+.5)/m,84,blue,6))+
      (a?r(n,j=>spot(47+j*24,27,slate,5))+arrow(35,73,35,23,teal,3):'')+
      b(24+30*z,43,9,85,tan,3,ochre)+ruler(24,133,300,10,5))+
      tap(3,1-h,(h?r(10,j=>d(39+30*j,103,5,'none',teal,1.6)):'')+tag(247,22,'容积 '+z+' 格',112))+
      tabs(0,k,labels(1951),180,5,143)+trackR(1951,2,n,180,175,159),
      label(1951,k)+' · '+label(1951,a,1)+'，阶段 '+n+'，体积 '+z+' 格。'+(h?'叠加起始记录。':'看当前。')+(a?'有漏出。':'保留全部点。'),
      '密闭时本图的空气可占更小空间，水近似不变。若材料漏出，不能把读数减小全部归因于压缩。'];
  });
  add(1954,'','沿桌边拖动钢尺有效长度。移动振动快照，比较和基准尺的相对快慢，图示无声。',[R('时间进度',0,100,44,'%')],(n,k,t0)=>{
    return [plate()+by([6,n],(z,j)=>at(0,44+j*75,
      b(11,-3,44,28,tan,3)+b(11,-12,45,8,slate)+
      trace(55,-3,z*21,q=>q*q*24*sin(t0*3.6*(k&&j?2:1)*(6/z)**2),j?teal:blue,24,4)+
      text(38,-21,j?'比较':'基准',61)+ruler(55,26,252,12,3)+text(331,4,z+' 格',47)))+
      grip(55+21*n,147,0,21)+tabs(1,k,['其他相同','也改变了'],179,4,176)+rail(2,t0,0,100,179,207,127),
      '有效长度 '+n+' 格，进度 '+t0+'%。'+(k?'其他条件也改变了，不能只归因于长度。':n===6?'与目标相同。':n<6?'较短，振动较快。':'较长，振动较慢。'),
      '同材质同截面钢尺，用理想悬臂梁基频随长度平方反比作近似。另一条件只模拟不同的频率比例，不对应曲谱。'];
  });
  add(1957,'','拖带电体改变距离，点它改变电子转移标记。核对轻屑两侧电荷符号及运动趋势。',[C('观察',['吸引','局部'])],(n,z,k)=>{
    const y=22+13*(4-z),q=11*n/z;
    return [plate()+tap(0,(n+1)%6,b(19,y-10,218,22,ice,8,blue)+r(n,j=>text(39+j*43,y+5,'−',16,blue,18)))+
      tap(2,1-k,r(7,j=>at(36+30*j,144-q*(.5+.5*cos(j*66)),b(-9,-4,18,9,paper,2,slate),1,j%2?-23:12))+
        lens(296,98,48,k?b(-28,-32,56,64,sand,8)+by([-1,1],a=>r(3,j=>text(-15+15*j,a*(10+1.8*n)+4,a>0?'−':'+',16,a>0?blue:blood,16))):
          at(0,26,arrow(0,0,0,-q,teal,3)+b(-17,4,35,8,paper,2,slate))))+
      grip(227,y,1,-13,true)+ground(19,151,218)+twin(1957,n,z),
      '标记 '+n+' 格，距离 '+z+' 格。'+(k?'局部正负等量。':'看吸引趋势。')+(n?'带电物体可吸引中性轻屑。':'没有净电荷标记。'),
      '轻屑整体可保持电中性。局部用异号靠近带电体作示意，仅比较趋势，不按高度推算力的大小。'];
  });
  add(1965,'','点两条岩缝作对照，拖动冻融轮次。切换冻结和融化，辨认水体变化和裂缝的累积变化。',[C('阶段',['融化','冻结'],1)],(n,k,h)=>{
    return [frame()+r(2,j=>{
      const a=!j||k,z=a?3+2*n:3,w=z+(a&&h?4:0);
      return at(92+j*177,78,tap(1,1-k,b(-79,-50,156,111,sand,8,ochre,1.5)+
        p('M'+(-w)+' -49L'+(-w-15)+' -11L'+(-w+8)+' 5L-4 44L'+(w+13)+' 6L'+(w-5)+' -14L'+w+' -49Z',a?h?ice:sea:paper,slate,1.5)+
        (h&&a?arrow(-14,-12,-42,-12,blue)+arrow(9,-12,36,-12,blue):'')+
        text(0,80,(j?'乙':'甲')+(a?' · 有水':' · 无水'),139)));
    })+trackR(1965,0,n,181,24,137)+tabs(2,h,['融化','冻结'],181,178,177),
      '已记录 '+n+' 次。'+(h?'冻结':'融化')+' · 甲有水，乙'+(k?'也有水。':'无水。'),
      '岩缝中的水结冰时体积增大，重复冻融可能使裂缝扩大。示意变化经过放大，不表示每次产生的确切宽度或破裂阈值。'];
  });
  const compass=(x,y,q=1,a=0)=>at(x,y,d(0,0,33,paper,slate,2)+
    r(4,j=>text(24*sin(90*j),5-24*cos(90*j),'北东南西'[j],16,navy,12))+
    at(0,0,p('M0 -17L-7 4L0 1L7 4Z',blood)+p('M-7 4L0 1L7 4L0 16Z',sea),1,a),q);
  const signedGeo=(n,lat=false)=>fmt(Math.abs(n))+'°'+(!n||!lat&&Math.abs(n)===180?'':n>0?lat?'N':'E':lat?'S':'W');
  const sceneTree=(x,y,q=1)=>at(x,y,b(-4,-24,8,28,ochre,2)+
    by([[-9,-20],[9,-20],[0,-34]],([a,z],j)=>d(a,z,13,j===2?leaf:pine)),q);
  const house=(x,y,s=1)=>at(x,y,b(-16,-19,32,19,ivory,2,ochre)+p('M-21 -19L0 -38L21 -19Z',coral)+b(-4,-12,9,12,ochre,1),s);
  add(1617,'','点格点选择目的列，拖行和列。换行走顺序，把经过的转角和总步数分开比较。',[C('第一段',['东西向','南北向'])],(a,z,k)=>{
    const X=22+31*(a-1),Y=20+31*(z-1),x=115,y=82,U=k?x:X,V=k?Y:y;
    return [frame()+b(7,7,217,150,paper,8)+r(7,j=>l(22+31*j,20,22+31*j,144,muted,1))+
      r(5,j=>l(22,20+j*31,208,20+j*31,muted,1))+
      at(115,82,d(0,0,10,jade)+d(0,0,5,paper))+house(177,51,.68)+sceneTree(53,113,.54)+
      dash(x,y,X,Y)+arrow(x,y,U,V,blue,3)+arrow(U,V,X,Y,teal,3)+spot(U,V,orange,5)+
      r(7,j=>r(5,v=>tap(0,j+1,d(22+31*j,20+31*v,5,'#42728433'))))+
      grip(X,Y,0,31)+grip(231,Y,1,31,true)+compass(301,48,1)+panel(252,96,99,'总步数',Math.abs(4-a)+Math.abs(3-z))+
      tabs(2,k,['先东西','先南北'],179,51,260),
      '第 '+z+' 行第 '+a+' 列，'+(k?'先南北。':'先东西。')+
      [(a>4?'东':'西')+Math.abs(4-a)+' 步',(z>3?'南':'北')+Math.abs(3-z)+' 步'][k]+'，'+
      [(z>3?'南':'北')+Math.abs(3-z)+' 步',(a>4?'东':'西')+Math.abs(4-a)+' 步'][k]+'，合计 '+(Math.abs(4-a)+Math.abs(3-z))+' 步。',
      '中心为第 3 行第 4 列，每格一步。图中虚线是直达位移，转角改变可以不改变总步数。'];
  });
  add(1785,'','点罗盘方位改变面向，再点相对方向。拖动步数，看终点位于哪里。',[R('步数',1,4,3,'步')],(a,k,n)=>{
    const v=(a+k)%4,z=90*v,u=90*a,x=112+15*n*sin(z),y=84-15*n*cos(z);
    return [frame()+graph(24,84,176,70,8)+by([0,1,2,3],j=>tap(0,j,at(112+82*sin(j*90),84-69*cos(j*90),pin(0,0,'北东南西'[j],j===a?teal:navy))))+
      at(112,84,arrow(0,0,0,-33,orange,5),1,u)+arrow(112,84,x,y,blue,2.2)+
      r(n,j=>spot(112+15*(j+1)*sin(z),84-15*(j+1)*cos(z),blue,4))+target(x,y,9)+
      tap(0,(a+1)%4,compass(274,59,1.27,u))+text(275,130,'到达 '+label(1785,v)+'方',129)+
      tabs(1,k,labels(1785,1),178,4,179)+rail(2,n,1,4,178,207,125),
      '面朝'+label(1785,a)+'，'+label(1785,k,1)+'方为'+label(1785,v)+'，走 '+n+' 步。顺时针转 '+k*90+'°。',
      '上北下南，橙箭头表示当前朝向。相对的左右随面向改变，地理方位不跟着改变。'];
  });
  add(1664,'','水平拖经线，竖拖纬线。切换标记层，区分本初子午线与东西半球分界。',[C('分界',['经纬零线','半球界'])],(a,z,k)=>{
    const x=v=>28+v*.83+149.4,y=v=>80-v*.65,
      ew=a===-20||a===160?'东西半球分界':a>-20&&a<160?'东半球':'西半球';
    return [frame()+tap(2,1-k,b(28,21.5,298.8,117,ice,3,navy)+
       (k?b(x(-20),21.5,149.4,117,mint,1):'')+
       r(13,j=>l(x(-180+j*30),21.5,x(-180+j*30),138.5,muted,1))+
       r(7,j=>l(x(-180),y(j*30-90),x(180),y(j*30-90),muted,1))+
       by(k?[-20,160]:[0],v=>l(x(v),21.5,x(v),138.5,teal,2.4))+l(x(-180),y(0),x(180),y(0),blue,2))+
      dash(x(a),21.5,x(a),138.5,ochre)+dash(28,y(z),326.8,y(z),ochre)+
      grip(x(a),y(z),0,.83)+grip(342,y(z),1,-.65,true)+
      tag(86,175,signedGeo(a)+' · '+signedGeo(z,true),149)+tabs(2,k,['零线','半球界'],175,164,187),
      signedGeo(a)+'、'+signedGeo(z,true)+'。'+(Math.abs(z)===90?'极点各经线相交。':ew+'。')+
      (z>0?'北半球。':z<0?'南半球。':'位于赤道。')+(k?'西经 20° 和东经 160° 分界。':'突出经纬零线。'),
      '矩形经纬网，横向读经度，纵向读纬度。东西半球分界与东西经分界不同，±180° 表示同一条经线。'];
  });
  add(1937,'','拖两条经线，点圆图切换直接差和小弧。试着将乙移到甲的对面。',[C('观察',['较小差','直接差'])],(a,z,k)=>{
    const d0=Math.abs(a-z),q=k||d0<=180?z-a:(z-a+540)%360-180,other=a>=0?a-180:a+180,
      point=v=>[103+61*sin(v),83+61*cos(v)];
    return [plate()+tap(2,1-k,d(103,83,72,ice,blue,2)+r(12,j=>l(103,83,...point(30*j),j===6?blood:muted,1.4))+
      l(103,83,...point(a),navy,2.6)+l(103,83,...point(z),ochre,2.6)+
      arcDots(103,83,46,90-a,90-a-q,k?orange:teal,4)+spot(...point(a),navy)+spot(...point(z),orange)+
      text(103,43,'180°',40)+text(103,136,'0°',39))+
      panel(191,16,156,k?'直接差':'较小差',Math.abs(q)+'°')+tap(1,other,panel(191,84,156,'点选甲的对面',signedGeo(other)))+
      twin(1937,a,z),
      '甲 '+signedGeo(a)+'，乙 '+signedGeo(z)+'。'+(k?'直接差 '+d0:'较小经度差 '+Math.abs(q))+'°，距相对位置还差 '+Math.abs(d0-180)+'°。',
      '从北极上空看，图中 0° 朝下，东经向右。若两数之差大于 180°，应取其与 360° 的差来表示较小经度差。'];
  });
  add(1583,'','拖两支温标设置起点，沿斜线拖进度。交换冷热两端再观察。',[],(a,z,t0)=>{
    const u=a+(z-a)*t0/200,v=z+(a-z)*t0/200,Y=m=>140-1.24*m,x=86+t0*1.88;
    return [frame()+graph(86,84,188,61)+dash(86,Y((a+z)/2),274,Y((a+z)/2))+
      by([a,z],(m,j)=>{const X=j?326:34,h=j?v:u,c=j?blue:coral;return b(X-11,23,22,117,paper,10,slate)+
        bar(X-7,Y(h),14,140-Y(h),c)+d(X,141,11,c)+text(X,15,fmt(h)+'°',60,c)+
        l(86,Y(m),274,Y((a+z)/2),c,2)+spot(x,Y(h),c)+grip(X,Y(m),j,-1.24,true)})+
      l(x,21,x,142,navy,1.6)+grip(x,56,2,1.88)+tag(180,174,u===v?'达到平衡':(u>v?'甲 → 乙':'乙 → 甲')+' · '+fmt(Math.abs(u-v))+' ℃',207),
      '甲 '+a+'→'+fmt(u)+' ℃，乙 '+z+'→'+fmt(v)+' ℃。进度 '+t0+'%，温差 '+fmt(Math.abs(u-v))+' ℃。'+
        (u===v?'无净热传递。':u>v?'热量从甲传向乙。':'热量从乙传向甲。'),
      '两物体热容相等、无相变且对外绝热。总能量不变，平衡温度为 '+fmt((a+z)/2)+' ℃。横轴表示趋近平衡的程度，不表示实际时间。'];
  });
  add(1654,'','点选轨道上的地球，再切换观察层。看北极偏向太阳还是背向太阳。',[C('半球',['北半球','南半球'])],(k,h,z)=>{
    const x=j=>108-78*sin(90*j),y=j=>83-54*cos(90*j),season=['昼夜大致等长','白昼较长','昼夜大致等长','白昼较短'][(k+2*z)%4];
    return [frame(navy)+e(108,83,78,54,'none',slate,2)+sun(108,83,1.25)+
      r(4,j=>tap(0,j,at(x(j),y(j),d(0,0,14,blue,ice,1.5)+
        at(0,0,p('M-13 0A13 13 0 0 1 13 0Z',aqua),1,180-90*j)+
        (h?at(0,0,arrow(0,-20,-18,-12,gold,2),1,-90*j):at(0,0,l(-9,20,9,-20,paper,2)+spot(z?-9:9,z?20:-20,orange,4)))+
        (j===k?target(0,0,22):''))))+
      tap(2,1-z,panel(211,17,139,z?'南半球':'北半球',season))+
      tabs(1,h,labels(1654,1),96,208,147)+tabs(2,z,['北','南'],135,209,147)+tabs(0,k,labels(1654),178),
      label(1654,k)+'，'+(z?'南':'北')+'半球'+season+'。'+(h?'下一站为'+label(1654,(k+1)%4)+'。':'地轴方向近似不变。'),
      '公转俯视示意，日照面朝太阳。图中的上下方向只是轨道投影。春分后北半球白昼变长，秋分后变短，南半球相反。'];
  });
  add(1742,'','拖绿盒和红色边框，在最右端调节手指空间。比较“装得下”和“拿得出”。',[],(n,w,g)=>{
    const x=20+w*8,end=20+8*n,u=x+8*g;
    return [plate()+b(16,15,n*8+8,127,ivory,5,tan,3)+bar(20,44,8*w,78,teal)+
      b(x,44,8*g,78,sand,0,orange)+l(end,24,end,147,blood,3,'5 4')+
      dash(u,44,u,147,orange)+ruler(20,148,304,38,5)+grip(end,25,0,8)+grip(x,79,1,8)+grip(u,128,2,8)+
      tag(310,47,w>n?'过宽':w+g>n?'难取':'合适',76,n>=w+g?jade:blood)+
      tag(180,181,w+' + '+g+' = '+(w+g)+' cm，余 '+fmt(n-w-g)+' cm',275),
      '需求 '+(w+g)+' cm，可用 '+n+' cm。'+(w>n?'物品过宽 '+(w-n)+' cm。':w+g>n?'可放入，但取用还缺 '+(w+g-n)+' cm。':'预留空隙后还余 '+(n-w-g)+' cm。')+'盒宽 '+w+' cm，空隙 '+g+' cm。',
      '先比较部件宽度和可用宽度，再检查手指活动的空隙。图中只比较宽度。'];
  });
  add(1817,'','拖杆顶改高度，拖角度尺改太阳高度。点地面切换光照方向。',[C('光从',['左侧','右侧'])],(a,h,k)=>{
    const w=h*cos(a)/sin(a),s=k?-1:1,x=k?256:104,y=139-h*30,tip=x+30*w*s,u=x-32*s*cos(a),v=y-32*sin(a);
    return [frame(ice)+tap(2,1-k,b(0,139,360,23,grass,0)+ground(0,139,360)+r(11,j=>l(30+j*30,139,30+j*30,147,slate,1.4)))+
      p('M'+x+' 139V'+y+'L'+tip+' 139Z','#64718842')+l(x,y,x,139,navy,6)+
      arrow(u,v,tip,139,orange,2.4)+sun(u,v,.65)+l(x,139,tip,139,slate,6)+
      grip(x,y,1,-30,true)+spot(tip,139,ochre,5)+tag(k?74:286,26,fmt(w,2)+' 格',117)+
      trackR(1817,0,a,179,22,180)+tabs(2,k,['左照','右照'],179,224,130),
      '光从'+(k?'右':'左')+'侧照来。杆高 '+h+' 格，太阳高度 '+a+'°，水平影长约 '+fmt(w,2)+' 格。',
      '横截面中假定地面水平、光线平行。影长 = 杆高 ÷ 太阳高度角的正切。水平和竖直方向同一比例。'];
  });
  add(1958,'','点任一量筒换算成每份，再拖动乙的总量或服务份数。',[C('刻度',['总量','每份'])],(a,z,k)=>{
    const w=a/z;
    return [frame()+by([k?4:20,k?w:a],(v,j)=>tap(2,1-k,at(26+j*174,19,
      beaker(0,0,51,130,v*3,j?teal:sea)+text(104,27,j?'乙':'甲',66)+
      r(j?z:5,n=>b(68+n%5*15,49+Math.floor(n/5)*17,12,14,j?teal:sea,2))+
      tag(104,110,fmt(v,2)+' 升',86))))+twin(1958,a,z),
      (k?'每份用水':'总用水')+'。甲 20 ÷ 5 = 4 升/份，乙 '+a+' ÷ '+z+' ≈ '+fmt(w,2)+' 升/份。乙每份'+(w===4?'相同。':w>4?'更多。':'更少。'),
      '假定服务质量相同。服务量不同时，比较每份所需的淡水，才能区分规模差别与用水效率。'];
  });
  add(1968,'','拖分流阀，点下路接头改变连通状态。点右侧切换线路与量的比较。',[],(a,k,h)=>{
    const n=k?0:20-a;
    return [plate()+beaker(14,17,52,113,100)+
      by([a,n],(v,j)=>at(68,37+81*j,
        tap(1,1-k,l(0,0,43,0,v?blue:slate,6)+l(43,0,80,j&&k?-25:0,navy,5)+spot(43,0,orange)+
        l(80,0,103,0,v?blue:slate,5)+(h?'':r(v,m=>d(103+m*8.5,0,3,blue))))+
        tap(2,1-h,b(109,-25,170,53,paper,8,muted)+
        (h?bar(113,1,v*8,18,teal):r(4,m=>sceneTree(131+m*40,23,.46)))+
        text(195,-6,(j?'下':'上')+'层 '+v+' 份',125))))+
      chartRail(1968,a,177,20,132)+tabs(2,h,labels(1968,2),177,171,183),
      (h?'出水比较':'线路')+'。上 '+a+'、下 '+n+' 份，差 '+Math.abs(a-n)+' 份。'+
      (k?'下路中断，另有 '+(20-a)+' 份未送达。':'两路连通，送达 20 份。'),
      '同时检查送达总量和同一时段两路的差。水量相等也可能是两路都没水，要先排查中断。'];
  });
  add(1971,'','点土柱读出记录，切到暂留层。点下方的计时条件判断能否公平比较。',[],(k,h,m)=>{
    const q=j=>h?5+5*j:15-5*j;
    return [frame()+r(3,j=>tap(0,j,at(64+j*116,25,b(-52,-19,104,145,j===k?lemon:paper,8,j===k?ochre:muted,1.5)+
      (j===k?l(-24,4,24,4,ochre,2):'')+text(0,-2,label(1971,j),93)+b(-39,8,78,41,[sand,'#b89472','#cc9169'][j],2)+
      r(4+j*2,u=>r(2+j,v=>d(-28+u*(56/(3+2*j)),19+v*19/(1+j),7-2*j,ochre)))+
      beaker(-37,57,38,60,q(j)*3,h?jade:blue)+text(20,107,q(j)+' 格',48)+disc(18,75,14,navy,m?90*j:0))))+
      tabs(1,h,labels(1971,1),177,6,168)+tabs(2,m,['同时','异时'],177,181,172),
      label(1971,k)+label(1971,h,1)+' '+q(k)+' 格。'+(m?'读数时刻不同，不能由这组记录公平排序。':'同体积、同时段，可以比较记录。'),
      '示例每柱原有 20 格水，未计其他损失。暂留量等于 20 减排出量。选择土壤还要考虑具体植物的需水特点。'];
  });
  add(1976,'','拖动影响圈中心，点边界预设或拖半径。逐站查看中心距离。',[C('测距',['道路','农田','村庄'])],(a,n,k)=>{
    const sites=[[3,4,'道路'],[6,2,'农田'],[9,4,'村庄']],dist=j=>Math.hypot(sites[j][0]-a,sites[j][1]-3),
      x=v=>50+v*21,y=v=>13+v*21,inArea=sites.filter((s,j)=>dist(j)<=n).map(s=>s[2]);
    return [frame('#ebf1d8')+b(0,87,360,20,muted,0)+dash(0,97,360,97,paper)+r(13,j=>l(x(j),13,x(j),139,'#97b49c88',1))+
      r(7,j=>l(50,y(j),302,y(j),'#97b49c88',1))+
      r(5,j=>b(156+10*j,33,8,39,leaf,1))+house(236,97,.8)+house(260,85,.56)+
      d(x(a),y(3),21*n,'#d9813955',ochre,2)+dash(x(a),y(3),x(sites[k][0]),y(sites[k][1]))+
      by(sites,([u,v,s],j)=>tap(2,j,spot(x(u),y(v),dist(j)<=n?blood:pine,8)+(k===j?target(x(u),y(v),11):'')+
        tag(x(u),v===2?19:131,s,55,j===k?navy:slate)))+
      grip(x(a),y(3),0,21)+tabs(1,n-1,['1 格','2 格','3 格'],177,4,173,1)+tag(265,177,sites[k][2]+' '+fmt(dist(k),2)+' 格',166),
      '中心 ('+a+', 3)，半径 '+n+' 格。'+sites[k][2]+'距离约 '+fmt(dist(k),2)+' 格。'+(inArea.length?'影响 '+inArea.join('、')+'。':'无中心点受影响。'),
      '格网中每格等长。距离不超过半径的中心点计入，边界也算。在影响区里，沙尘会使能见度下降。'];
  });
  add(1977,'','点剖面上的峰谷，竖拖左侧整体升高，看绝对高度与相对高度的变化。',[R('剖面点',1,7,3,'')],(k,h,n)=>{
    const a=[[0,12,33,14,22,6,10],[0,57,214,133,260,125,12],[22,660,110,930,430,690,0],[820,405,74,44,90,510,860]][k],
      min=Math.min(...a)+h,max=Math.max(...a)+h,kind=k===0?(h>=500?'高原':h<200?'平原':'较平坦的地面'):['','丘陵式起伏','山地式起伏','盆地'][k],
      X=j=>53+45*j,Y=v=>149-v*.064,pts=a.map((v,j)=>[X(j),Y(v+h)]);
    return [frame(ice)+r(5,j=>dash(20,Y(j*500),341,Y(j*500),muted))+
      p('M53 149L'+pts.map(u=>u.join(' ')).join('L')+'V149Z',grass,pine,2)+
      dash(40,Y(min),340,Y(min),teal)+dash(40,Y(max),340,Y(max),ochre)+
      by(pts,([x,y],j)=>tap(2,j+1,d(x,y,12,'transparent')+spot(x,y,orange,j===n-1?9:5)))+
      grip(21,Y(h),1,-.064,true)+tag(177,18,kind+' · 点 '+n+' 海拔 '+(a[n-1]+h)+' 米',236)+tabs(0,k,labels(1977),180),
      kind+'。海拔 '+min+'~'+max+' 米，起伏 '+(max-min)+' 米。点 '+n+' 高 '+(h+a[n-1])+' 米。',
      '相同尺度的剖面示意。整体抬升不改变起伏。盆地还需从平面图确认四周高，不能只凭一条剖面定论。'];
  });
  for(const i of [1717,1746])add(i,'','拖分流量，点图像追踪材料形态。再补记损失，核查清单是否超过投入。',[C('形态',['原料','制品'])],(n,h,k)=>{
    const steel=i===1717,t0=steel?60:50,u=steel?'kg':'g',left=t0-n-h;
    return [plate()+tap(2,1-k,steel?
      k?cast(48,79,1):r(3,j=>at(44,61+17*j,b(-30,-7,61,14,muted,2,slate)+l(-26,-3,26,-3,paper,2))):
      (k?b(12,40,72,73,ivory,3,ochre):'')+r(14,j=>at(30+31*(j%2),52+(j%7)*8,l(-14,0,14,0,ochre,2),1,k?j%2*43-16:j*71)))+
      by([n,Math.max(0,left),h],(v,j)=>at(95,30+j*50,
        poly([[0,50-j*50],[18,50-j*50],[34,0],[52,0]],[jade,blue,orange][j],1+v/t0*21)+
        bar(58,-11,148*v/t0,22,[jade,blue,orange][j])+text(227,5,(j===1?fmt(left):v)+u,62,j===1&&left<0?blood:navy)))+
      text(47,139,t0+u,82)+twin(i,n,h),
      (steel?k?'钢制品':'旧钢材':k?'再生纸':'旧纸纤维')+'。投入 '+t0+u+'，产出 '+n+u+'，附加损失 '+h+u+'。'+
        (left<0?'合计超出投入 '+(-left)+u+'，记录矛盾。':(steel?'余量 ':'其余损失 ')+left+u+'。'),
      steel?'只统计旧钢材的去向，未添加新钢。回收能够减少对新矿石资源的需求。':'图中只统计干纤维，不含水。旧纸纤维可以重新连成纸片，和直接在旧纸背面书写不同。'];
  });
  const chemTag=(x,y,s,c=blue,w=13)=>spot(x,y,c,w)+text(x,y+4,s,2*w-1,paper,12);
  const subscript=n=>n===1?'':String(n).replace(/\d/g,j=>'₀₁₂₃₄₅₆₇₈₉'[+j]);
  const gcd=(m,n)=>n?gcd(n,m%n):m;
  const ratio=(a,z)=>a/gcd(a,z)+'∶'+z/gcd(a,z);
  const elementRows={H:['氢',1,1],He:['氦',2,4],C:['碳',6,12],N:['氮',7,14],O:['氧',8,16],Na:['钠',11,23],Mg:['镁',12,24.3],Al:['铝',13,27],Cl:['氯',17,35.5],Ca:['钙',20,40],Fe:['铁',26,56],Co:['钴',27,59],Cu:['铜',29,64],Zn:['锌',30,65],Pd:['钯',46,106.4],Ag:['银',47,108],Au:['金',79,197]};
  // The list is a lookup table, not a reconstructed periodic table.
  for(const [i,ls,focus,hint] of [
    [541,['Ag','Au','Pd'],['符号','序数','相对质量'],'电子废弃物清单中，Ag 与 Au 首字母相同，第二个字母不同，分别是银和金。'],
    [675,['Cu','Fe','Al','Ag','Zn'],['符号','旧标签','校正'],'检查“铁 Fe、铝 Al、银 Au、锌 Zn”。银应写 Ag，金才写作 Au。'],
    [742,['H','He','C','Ca','Na'],['全部','单字母','双字母'],'双字母符号是一个整体，首字母大写，第二个字母小写。如 He 和 Ca。']
  ])add(i,'','点选清单中的行，切换下方栏目。高亮线只标出当前栏对应的符号或数字。',[C('查验栏',focus)],(n,k)=>{
    const s=ls[n-1],[name,num,mass]=elementRows[s],old=s==='Ag'?'Au':s,active=i===742&&k?s.length===k:true;
    return [frame()+b(17,17,139,129,paper,12,teal,2)+text(42,44,num,41)+text(93,i===675&&k?66:86,s,85,navy,i===675&&k?26:38)+text(130,45,name,27)+text(88,132,'≈ '+mass,100)+
      (i===541?[l(62,95,124,95,ochre,3),l(28,50,56,50,ochre,3),l(53,136,120,136,ochre,3)][k]:
        i===742&&k?r(k,j=>l(63+j*32,97,86+j*32,97,active?teal:blood,3)):
        i===675&&k?tag(86,99,k===1?old:s,62,k===1&&s!==old?blood:jade):target(92,73,33))+
      by(ls,(a,j)=>tap(0,j+1,at(180,20+j*30,b(0,-12,168,26,j+1===n?sand:paper,6)+text(42,6,elementRows[a][0],43)+
        text(107,6,i===675&&k===1&&a==='Ag'?'Au':a,55)+
        (i===742&&a.length===k||i===675&&a==='Ag'&&k?spot(144,0,k===1?orange:jade):'')+
        (j+1===n?arrow(-12,0,13,0):''))))+tabs(1,k,focus,179),
        '第 '+n+' 行 '+s+' · '+name+'，'+focus[k]+'。'+(i===675&&k?'旧标签 '+old+(s===old?' 正确。':' 误写，核对为 Ag。'):i===742?(active?'符合当前筛选。':'不符合当前筛选。'):'原子序数 '+num+'，相对原子质量约 '+mass+'。'),
        hint];
  });
  add(575,'','把第一周期加回来，点格子检查首、末元素的类别。',[C('对照位置',['开头','末尾'])],(k,h)=>{
    const rows=[['氢 H','氦 He'],['锂 Li','氖 Ne'],['钠 Na','氩 Ar']];
    return [frame()+r(3,j=>!j&&!k?dash(38,32,337,32):at(0,32+j*49,pin(27,0,j+1)+
        l(138,0,246,0,slate,2,'4 5')+r(2,m=>tap(1,m,at(100+185*m,0,
          tag(0,0,rows[j][m],103,m?blue:j?jade:ochre)+(m===h?l(-39,17,39,17,orange,3):''))))))+
        tabs(0,k,['周期 2、3','周期 1~3'],178),
        (k?'第一至三周期':'第二、三周期')+'的'+(h?'末尾均为稀有气体。':k?'开头包括非金属氢，不全是金属。':'开头均为金属。'),
        '只显示各行首尾，间隔不代表元素个数。氢的存在限定了从第二、三周期概括出的说法适用范围。'];
  });
  const stack=(x,y,total,part,scale,highlight,c=teal)=>at(x,y,b(0,-14,scale*total,28,ice,3,slate,1.3)+
    b(0,-14,scale*part,28,c,3)+l(scale*(highlight?part:0),17,scale*(highlight?total:part),17,ochre,3));
  add(549,'','拖矿物中镁的记录，点汇流箭头把来源记录并到一起。',[C('加总',['分列来源','合并镁'])],(z,k)=>{
    const n=12+z;
    return [frame()+tap(1,1-k,beaker(25,19,46,47,33)+p('M25 138L36 91L63 83L83 125L61 147Z',slate)+
      by([12,z],(v,j)=>at(90,44+j*69,
        r(v,m=>spot(m%8*10,Math.floor(m/8)*13,j?ochre:blue,4))+
        arrow(90,0,129,(1-2*j)*28,teal,3)))+
      (k?r(n,j=>spot(230+j%7*15,52+Math.floor(j/7)*18,j<12?blue:ochre)):r(4,j=>l(232,52+j*17,330,52+j*17,muted,2))))+
      tag(280,137,k?'Mg '+n+' g':'待汇总',109)+trackR(549,0,z),
      '海水中镁 12 g，矿物中镁 '+z+' g。'+(k?'合计 Mg '+n+' g。':'两处都有 Mg。'),
      '一个圆点表示题设的 1 g 镁，颜色只区别来源。共同含镁元素不能证明含有同一种化合物。'];
  });
  add(552,'','点选累计到哪一项，再点圆图比较已选部分和其余部分。',[C('关注',['累计','其余'])],(n,k)=>{
    const names=['氧','碳','氢','其他'],s=[0,61,84,94,100],v=s[n];
    return [frame()+tap(1,1-k,r(4,j=>arcDots(92,83,(j<n)!==!!k?56:50,-90+3.6*s[j],-90+3.6*s[j+1],(j<n)!==!!k?[blue,teal,ochre,plum][j]:muted,29))+
      text(92,90,(k?100-v:v)+'%',70,navy,22)+l(92,83,92,47,slate,1.5)+spot(92+72*sin(3.6*v),83-72*cos(3.6*v),orange))+
      by(names,(u,j)=>at(261,27+j*36,tag(0,0,u+' '+(s[j+1]-s[j])+'%',142,(j<n)!==!!k?[blue,jade,ochre,plum][j]:slate)))+
      tabs(0,n-1,['氧','再加碳','再加氢'],178,7,346,1),
      '前 '+n+' 项累计 '+v+'%。当前关注'+(k?'其余 '+(100-v):'累计 '+v)+'%。',
      '这里统计人体样本中的元素质量分数。氧元素可以存在于水等多种物质中，不能把它读成氧气占比。'];
  });
  add(560,'','拖方格改变总体积。点示意图切换体积换算与相对质量栏目。',[C('示例元素',['碳','氧'])],(k,n,h)=>{
    const m=h?16:12;
    return [frame()+tap(0,1-k,r(n,j=>b(19+j%6*23,127-Math.floor(j/6)*23,21,21,k?teal:muted,3,paper))+
      text(88,17,n+' cm³ = '+n+' mL',131)+b(184,19,154,125,paper,8)+
      r(m,j=>spot(204+j%4*36,47+Math.floor(j/4)*19,k?muted:orange,7))+
      text(261,129,(h?'氧':'碳')+' · 相对质量约 '+m,146))+
      tabs(0,k,labels(560),177,4,151)+chartRail(560,n,177,183,83,1)+choice(2,h,h?'看碳':'看氧',319,177,71),
      (k?'体积保留单位。':'相对质量是比值。')+n+' cm³ = '+n+' mL。'+(h?'氧':'碳')+'相对原子质量约 '+m+'。',
      '左侧每格记 1 cm³，右侧小点代表相对质量单位数的近似整数。两栏物理量不同。'];
  });
  add(573,'','拖乙的质量改变权重，点对照线查看简单平均与合并值。',[C('参照',['合并值','简单平均'])],(z,k)=>{
    const m=100+z,u=40+z/2,v=u*100/m;
    return [frame()+by([[100,40],[z,z/2],[m,u]],([a,h],j)=>text(36,33+44*j,['甲','乙','合计'][j],54)+stack(75,28+44*j,a,h,.44,0,j===2?blue:teal))+
      tap(1,1-k,scaleX(36,145,286,40,50,5)+spot(179,145,ochre,6)+spot(36+(v-40)*28.6,145,jade,6)+
        tag(253,27,k?'简单平均 45%':'合并 '+fmt(v,2)+'%',149)+arrow(36+((k?45:v)-40)*28.6,125,36+((k?45:v)-40)*28.6,141))+
      trackR(573,0,z,185),
      '乙 '+z+' g，合并含氧 '+u+' g，总质量 '+m+' g，占 '+fmt(v,2)+'%。'+(k?'简单平均为 45%。':'按样品质量加权。'),
      '甲为 100 g、含氧 40%，乙含氧 50%。只有两份质量相同，简单平均才等于合并值。'];
  });
  add(577,'','切换两盒的等质量值，点图选 X 或 Y，数同一份所含克数。',[C('元素',['X','Y'])],(k,h)=>{
    const m=k?30:20,a=m/5;
    return [frame()+by([1,2],(q,j)=>at(18,46+j*73,
      text(18,4,j?'乙':'甲',29)+r(5,u=>tap(1,+(u>=q),at(43+u*47,0,
        b(0,-18,43,36,u<q?teal:ice,6)+r(a,n=>d(9+n%3*12,-7+14*Math.floor(n/3),4,u<q?paper:blue))+
        ((u<q)!==!!h?l(0,22,43,22,ochre,3):''))))+text(313,5,(h?5-q:q)*a+' g',53)))+
      tabs(0,k,labels(577),178),
      '每盒 '+m+' g，每份 '+a+' g。'+(h?'Y 在甲、乙中分别有 '+4*a+' g 和 '+3*a:'X 在甲、乙中分别有 '+a+' g 和 '+2*a)+' g。',
      '两种元素的质量比分别为 1∶4 和 2∶3，两盒各分 5 份。点数代表质量克数，不代表原子数。'];
  });
  const waterM=(x,y,s=1,j=0)=>at(x,y,l(-24,15,0,-4,navy,6)+l(24,15,0,-4,navy,6)+
    chemTag(0,-4,'O',j===1?slate:blood,17)+r(2,k=>chemTag(k?24:-24,15,'H',j===2?slate:blue,12)),s);
  const moleculeBox=(n,k)=>r(n,j=>waterM(50+j%3*73,44+Math.floor(j/3)*66,.85,k));
  for(const i of [612,636,736,775])add(i,'','点图切换宏观与微观，再点右侧切换强调的元素。结构图只显示局部。',
    [C('强调',['左标记','右标记'])],(...args)=>{
      const m=i===612?args[0]:0,h=args.at(-1),k=args.at(-2),name=['水','铁','氯化钠晶体'][m],
        names=[['氢','氧'],['铁','铁'],['钠','氯']][m],q=m===1?0:h,
        micro=i===636?k===2:k===1,atom=m===0?(q?'O':'H'):m===1?'Fe':q?'Cl⁻':'Na⁺',
        mode=i===636&&!k?'物质':micro?'构成粒子':'组成元素',highlight=h+1;
      const art=!m?moleculeBox(6,highlight):
        r(4,j=>r(5,v=>{const alt=(j+v)%2;return chemTag(37+38*v,29+34*j,m===1?'Fe':alt?'Cl⁻':'Na⁺',
          m===1?slate:alt===q?(q?jade:plum):slate,15)}));
      return [plate()+tap(i===612?1:0,(k+1)%(i===636?3:2),b(9,8,222,147,paper,9)+art+
        (micro?target(!m?50:37+(m===2?q:0)*38,!m?44:29,m?19:31):'')+
        (mode==='物质'?b(12,12,216,139,'none',4,blue,2):''))+
        tap(args.length-1,1-h,b(239,9,112,146,navy,8)+text(295,31,mode,107,paper)+
          (micro&&!m?waterM(295,75,1.38,highlight):chemTag(295,78,atom,h?jade:blue,29))+
          text(295,140,m===1?h?'看铁原子':'看铁元素':names[q]+'元素',106,paper)+l(h?300:251,147,h?339:290,147,gold,3))+
        tabs(0,args[0],labels(i),179),
        name+' · '+mode+'。'+(m===1?h?'观察铁原子。':'突出铁元素。':'突出'+names[q]+'。')+
        (mode==='物质'?'H₂O 表示水这种物质。':micro?['一个水分子含两个氢原子和一个氧原子。','铁由铁原子构成。','晶体中钠离子与氯离子数比为 1∶1。'][m]:
          ['水由氢、氧两种元素组成。','铁由铁元素组成。','氯化钠由钠、氯两种元素组成。'][m]),
        '组成回答物质含什么元素，构成回答由什么粒子组成。球的颜色和大小只是模型编码。'];
    });
  const stringMol=(x,y,s,q=1,c=0)=>at(x,y,l(9*(1-s.length),0,9*(s.length-1),0,slate,4)+
    by([...s],(a,j)=>chemTag((j-(s.length-1)/2)*18,0,a,('AXDHP'.includes(a)!==!!c)?blue:ochre,10.5)),q);
  add(620,'','点分子所在行，放大比较上下两行的同类分组。',[C('查看',['上行','下行'])],(k,h)=>{
    const groups=k===0?['XY','XYY']:k===1?['PQ','PQ']:['PPQ','PQQ'];
    return [frame()+by(groups,(s,j)=>tap(1,j,at(14,44+j*72,b(0,-32,237,63,j===h?lemon:paper,8)+
      r(k?4:2-j,m=>stringMol(k?31+m*58:70+96*m,0,s,k?1:1.3))+
      (j===h?arrow(227,0,245,0):''))))+
      stringMol(300,77,groups[h],1.55)+text(301,124,groups[h],85)+tabs(0,k,labels(620),179),
      label(620,k)+'，'+(h?'下':'上')+'行是 '+groups[h]+'。整盒两种元素，'+(k===1?'一种物质。':'两种物质。'),
      '按题设，相同分组表示同类分子。元素种类相同，不保证物质种类相同。'];
  });
  for(const i of [637,1516,1563])add(i,'','拖两种原子数，点分组条在个数与贡献之间切换。',[C('图层',['每个原子','逐个累加'],1)],(a,z,h)=>{
    const [s,t0,q,u]=i===637?['Al','O',3,-2]:i===1516?['Mg','Cl',2,-1]:['H','O',1,16],v=a*q+z*u,g=gcd(a,z),f=s+subscript(a)+t0+subscript(z);
    return [plate()+by([a,z],(n,j)=>tap(2,1-h,at(40,40+54*j,chemTag(-15,0,j?t0:s,j?blood:blue,18)+
      r(n,m=>at(20+37*m,0,b(-15,-19,33,38,paper,5,muted)+
        (h?r(Math.abs(j?u:q),k=>d(-10+(k%4)*7,-10+Math.floor(k/4)*7,2.8,j?blood:blue)):spot(0,0,j?blood:blue,8))))+
      text(273,5,mag(n*(j?u:q)),66))))+tag(180,139,f+' · 合计 '+mag(v),212)+twin(i,a,z),
      f+'，'+(h?'逐个累加':'按原子分组')+'。'+a+'×'+q+' + '+z+'×('+fmt(u)+') = '+fmt(v)+'。'+
      (u>0?'按假设组成求相对质量。':v?'化合价未相抵。':'正负相抵，最简比 '+ratio(a,z)+'，'+s+subscript(a/g)+t0+subscript(z/g)+'。'),
      u>0?'H、O 的相对原子质量分别取 1、16。式子计数只用于计算，不能说明一定有这种分子。':'正负化合价总和为零，离子化合物的式子取最简整数比。图中点表示化合价的单位数。'];
  });
  add(638,'','切换两个档案，把同样的个数比放大，再点图把分组并在一起。',[C('分组',['按倍数','合并计数'])],(k,n,h)=>{
    const m=k?2:1,y=k?'H':'Y',x=k?'C':'X';
    return [plate()+tap(2,1-h,r(n,j=>at(37+78*j,28,
      b(-17,0,69,102,h?'transparent':paper,9,h?'none':muted)+
      chemTag(18,25,x,blue,15)+r(m,v=>chemTag(18+(2*v+1-m)*15,79,y,ochre,13))))+
      (h?b(12,24,332,53,'none',7,navy,2)+b(12,82,332,53,'none',7,teal,2):''))+
      text(180,151,x+subscript(n)+y+subscript(n*m)+' · '+(k?'个数比 1∶2':'化合价和 0'))+
      tabs(0,k,labels(638),178,3,184)+chartRail(638,n,178,211,128,1),
      (h?'合并计数':'分 '+n+' 组')+'。'+x+' '+n+' 个，'+y+' '+n*m+' 个。'+(k?'原子比 1∶2。':'分别取 +2、−2，正负相抵。'),
      '组成比不能单独确定分子中原子的总数。形式相抵，不提供存在的依据。'];
  });
  add(708,'','直接拖动液面，点瓶子关注不同部分。用空瓶和装满的极限做核对。',[C('读数',['空气','水'])],(n,h)=>{
    const u=600-n,y=165-.23*n;
    return [frame()+tap(1,1-h,b(34,24,118,144,paper,11,navy,3)+bar(38,y,110,165-y,aqua)+
      r(13,j=>l(36,27+11.5*j,j%2?46:58,27+11.5*j,slate,1.4))+
      r(Math.floor(u/20),j=>d(70+16*(j%5),28+23*Math.floor(j/5),3,muted))+
      l(162,h?y:27,162,h?165:y,ochre,4))+
      grip(93,y,0,-.23,true)+panel(184,46,155,h?'水':'空气',(h?n:u)+' mL')+text(260,142,'容量 600 mL',136),
      '水 '+n+' mL，空气 '+u+' mL。'+(h?'读水所占体积。':'读空气所占体积。'),
      '容积固定，不计瓶壁。空气可进出，看似空的瓶子中空气也占据空间。'];
  });
  add(715,'','拖黄框移动观察点，点花切换点云快照。观察点只是解释模型。',[C('快照',['近处集中','范围扩展'])],(n,h)=>{
    const x=66+n*49,pts=ary(46,j=>[45+((j*139)%289)*(h?1:.39),40+((j*j*47)%105)]);
    return [frame(ice)+bar(0,151,360,49,grass)+tap(1,1-h,l(33,150,28,88,pine,5)+
      r(6,j=>d(28+15*cos(60*j),88+15*sin(60*j),9,coral))+d(28,88,10,gold))+
      by(pts,([u,v])=>d(u,v,3,plum))+b(x-22,25,44,122,'#ffcc3340',4,orange,2)+
      grip(x,149,0,49)+tabs(1,h,['近花','较远也有'],179,89,191),
      '位置 '+n+'，'+(h?'范围扩展':'近处集中')+'。窗口内模型点 '+pts.filter(([u])=>Math.abs(u-x)<=22).length+' 个。',
      '微粒运动及空气流动可使花香传播。模型不代表实测浓度、传播时间或具体路径。'];
  });
  add(739,'','点大球切换配色，另换排列，拖标尺读取对应字母。',[R('位置',1,4,2,'')],(k,n,h)=>{
    const seq=label(739,n,1),tone=a=>a==='X'!==!!k?blue:ochre;
    return [plate()+tap(0,1-k,by([...seq],(a,j)=>at(56+j*82,58,chemTag(0,0,a,tone(a),26)+
      (tone(a)===blue?d(0,0,30,'none',blue,2):b(-28,-28,56,56,'none',7,ochre,2)))))+
      grip(56+(h-1)*82,112,2,82)+text(180,147,'第 '+h+' 位 · '+seq[h-1])+
      tabs(0,k,labels(739),178,3,170)+tabs(1,n,labels(739,1),178,186,170),
      '图例 '+label(739,k)+'，按图例还原为 '+seq+'，第 '+h+' 位为 '+seq[h-1]+'。',
      '颜色只用于区分图例。图例和配色同步改变时，排列可以保持不变。'];
  });
  add(741,'','点射束叠加旧假设，拖异常条数。比较轨迹和统计比例。',[C('对照',['仅记录','叠加全部直行'])],(n,h)=>{
    return [skyBoard()+tap(1,1-h,bar(151,13,5,134,tan)+r(10,j=>{
      const y=37+j*10;return l(20,y,153,y,mint,1.6)+(h?dash(154,y,341,y,muted):'')+
        (j<n?arrow(154,y,j%2?82:327,j%2?142-j*2:12+j*3,gold,2):l(154,y,341,y,aqua,2))}))+
      tag(180,156,n+' / 10000 · '+fmt(n*.01)+'%',206)+trackR(741,0,n,182),
      '记录 10000 条，明显偏转 '+n+' 条，其余 '+(10000-n)+' 条。'+(h?'加虚线对照。':'只看代表轨迹。')+'占比 '+fmt(n*.01)+'%。',
      '图面放大了异常样本的比重。只要有可靠反例就需要重新审视全部直行的假设。未见反例也不能证明永远没有例外。'];
  });
  add(784,'','拖竖线移动严格下限，点样件检查整个区间。特别试下限等于端点。',[C('样件',['甲','乙','丙'])],(v,k)=>{
    const lo=[3,4.2,3.8],hi=[4,4.6,4.5],X=n=>54+(n-3)*133;
    return [frame()+r(3,j=>tap(1,j,at(0,27+j*43,text(26,5,'甲乙丙'[j],25)+
      l(X(lo[j]),0,X(hi[j]),0,lo[j]>v?jade:orange,11)+spot(X(lo[j]),0,navy)+spot(X(hi[j]),0,navy)+
      (j===k?target(X(lo[j]),0,13):''))))+
      scaleX(54,138,266,3,5,4)+l(X(v),12,X(v),143,blood,2)+grip(X(v),65,0,133)+
      tag(179,182,'甲乙丙'[k]+'  '+lo[k]+' ~ '+hi[k]+'，严格大于 '+v+' ？',276),
      '要求 > '+v+'，'+"甲乙丙"[k]+'下端点 '+lo[k]+(lo[k]>v?' 符合':' 不符合')+'。共 '+lo.filter(x=>x>v).length+' 件满足。',
      '记录是范围，不能只看最大值或平均值。下端点恰等于门槛时，并未严格超过。'];
  });
  add(830,'','点粒子切换组合，把同样的粒子复制到多格。独立字母不自动连在一起。',[R('重复',1,4,2,'组')],(k,n)=>{
    return [frame()+tap(0,(k+1)%3,b(13,16,334,107,paper,9)+r(n,j=>at(55+83*j,70,
      k===2?chemTag(-15,-14,'A',blue,15)+chemTag(15,14,'B',ochre,15):stringMol(0,0,k?'AB':'AA',1.63))))+
      tabs(0,k,labels(830),179,4,344)+rail(1,n,1,4,140,55,249),
      label(830,k)+'，重复 '+n+' 组。'+['同元素原子成组。','两种元素在同一粒子中。','两种元素同框但没有成组。'][k],
      '题设字母标示元素，连线圈定同一粒子。单质可由同种元素的多个原子成组，是否为化合物要确认元素种类和分组。'];
  });
  add(844,'','点锅底或手柄选位置，拖温度标记。逐项比较导热和温度上限。',[],(k,t0,n)=>{
    const limit=[300,90,180][n],fit=!!n===!!k,valid=t0<=limit,X=t=>180+t*.5;
    return [frame()+tap(0,0,p('M10 56H111L100 103H27Z',k?muted:orange,navy,2)+r(4,j=>arrow(33+20*j,139,33+20*j,k||n?123:104,coral)))+
      tap(0,1,bar(106,51,58,13,k?teal:slate)+r(3,j=>l(123+12*j,48,123+12*j,68,k&&!n?blood:navy,2)))+
      by([300,90,180],(v,j)=>tap(2,j,at(180,30+j*43,bar(0,-9,v*.5,18,j===n?teal:muted)+
        text(74,4,'甲乙丙'[j]+' '+v+' ℃',131,navy)+(j===n?spot(0,0,orange):''))))+
      l(X(t0),11,X(t0),140,blood,2)+grip(X(t0),141,1,.5)+tabs(0,k,labels(844),179,4,168)+tabs(2,n,labels(844,2),179,177,179),
      label(844,k)+'选'+label(844,n,2)+'，导热'+(n?'慢':'快')+(fit?'符合':'不符')+'。'+t0+' ℃'+(valid?'未超过':'超过')+limit+' ℃。'+(fit&&valid?'两项均合适。':'需重新选择。'),
      '课堂材料表，温度仅为示例值。传热面需要传热快，手柄则需要慢，且不能超过材料标注的上限。'];
  });
  add(856,'','切换燃料与产物，点元素行追踪每个化学式中的原子总数。',[C('追踪',['C','H','O'])],(k,n,h)=>{
    const arr=[[2,6,1],[1,0,2],[0,2,1]][k].map(x=>n*x);
    return [plate()+by(arr,(v,j)=>tap(2,j,at(30,28+42*j,
      chemTag(0,0,'CHO'[j],[navy,blue,blood][j],14)+r(n,m=>at(44+m*39,0,r(v/n,t0=>d(t0%3*10,-5+Math.floor(t0/3)*11,4,[navy,blue,blood][j]))))+
      (j===h?target(0,0,19):'')+text(289,6,v,48))))+chartRail(856,n,142,74,199,1)+tabs(0,k,['乙醇','二氧化碳','水'],178),
      n+' 份 '+label(856,k)+' 含 C '+arr[0]+'、H '+arr[1]+'、O '+arr[2]+'。追踪 '+"CHO"[h]+'。',
      '按化学式分组，点数不是空间结构。乙醇完全燃烧的碳进入二氧化碳，1 个乙醇分子里的碳对应 2 个二氧化碳分子。'];
  });
  const liquid=(x,y,m,a,scale,w=69,c=sea)=>at(x,y,b(0,-114,w,114,paper,4)+bar(1,-m*scale,w-2,m*scale,c)+
    p('M0 -114V0H'+w+'V-114','none',navy,2)+l(w+6,-m*scale,w+6,0,muted,5)+l(w+6,-a*scale,w+6,0,ochre,5));
  add(1540,'','拖乙的总量和浓度。点量杯比较合并前后，旁边金线只记溶质。',[],(m,v,k)=>{
    const q=m*v/100,n=80+m,a=8+q;
    return [frame()+tap(2,1-k,liquid(18,128,80,8,.62,57)+liquid(104,128,m,q,.62,57,teal)+
      arrow(185,68,215,68)+liquid(235,128,k?n:0,k?a:0,.62,78,blue))+
      text(52,151,'甲 8 g',74)+text(132,151,'乙 '+fmt(q)+' g',90)+text(276,151,k?fmt(100*a/n,2)+'%':'合并预览',99)+twin(1540,m,v),
      '乙 '+m+' g × '+v+'% = '+fmt(q)+' g，'+(k?'合并后 '+fmt(a)+' g / '+n+' g ≈ '+fmt(100*a/n,2)+'%。':'与甲的溶质质量相差 '+fmt(Math.abs(q-8))+' g。'),
      '采用假设质量账，甲为 80 g、溶质占 10%。假定无损失且不发生反应。100% 仅作组分质量的边界。'];
  });
  add(1779,'','拖反应组数，再拖每组氧气的假设质量。点矩形检查结果与方程式是否一致。',[],(n,m,k)=>{
    return [frame()+tap(2,1-k,by([36,m],(v,j)=>at(17,45+64*j,
      text(29,6,j?'氧气':'水',53)+r(n,t0=>bar(64+t0*(k?v:65),-14,v-.35,28,j?teal:blue))+
      r(n,t0=>dash(64+(t0+1)*(j?32:36),-19,64+(t0+1)*(j?32:36),19,ochre)))))+
      text(180,151,k?'氧气合计 '+m*n+' 份':'每组水 36 份 · 氧气 '+m+' 份')+twin(1779,n,m),
      n+' 组 × '+m+' 份，'+(k?'氧气合计 '+m*n+' 份。':'对应水 '+n*36+' 份。')+
      (m===32?'符合方程式质量比。':'假设不符合，氧气应为 '+32*n+' 份。'),
      '水分解的质量账中，每 2×18 = 36 份水对应 32 份氧气和 4 份氢气。虚线是按此比例累计的边界。'];
  });
  add(1882,'','调水量、投入量与给定溶解度，点杯分离滤液和固体。',[C('形态',['分离前','分离后'])],(m,n,s,k)=>{
    const cap=m*s/100,q=Math.min(n,cap),left=n-q;
    return [plate()+tap(3,1-k,liquid(24,144,m+q,q,.49,88)+
      r(Math.ceil(left),j=>b((k?194:28)+j%10*8,(k?143:137)-Math.floor(j/10)*4,7,3,tan,1))+
      (k?l(184,148,285,148,navy,3)+arrow(129,137,172,137):'')+
      chip(234,29,'上限',fmt(cap),164)+chip(234,66,'已溶',fmt(q),164)+chip(234,103,k?'滤渣':'未溶',fmt(left),164))+
      stripR(1882,[m,n,s]),
      '水 '+m+' g，投入 '+n+' g，给定溶解度 '+s+' g。'+(k?'滤渣':'未溶物')+' '+fmt(left)+' g。溶液质量 '+fmt(m+q)+' g，溶质占 '+fmt(100*q/(m+q),2)+'%。'+(n>=cap?'饱和。':'未饱和。'),
      '平衡时上限 = 水量 × 溶解度 ÷ 100。点状物表示固相，不计入溶液质量。改变水量或给定溶解度可观察析出条件。'];
  });
  add(1941,'','拖曲线上的读数线，点杯子切到未溶量，比较两杯到达终点的时间。',[C('读图',['已溶','未溶'])],(n,v,k)=>{
    const Q=(u,t0)=>k?Math.max(0,1-u/t0):Math.min(1,u/t0),x=22+19*n;
    return [frame()+graph(22,80,190,63,10)+by([8,v],(t0,j)=>at(0,0,
      trace(22,138,190,t=>116*Q(10*t,t0),j?teal:blue,50)+spot(x,138-116*Q(n,t0),j?teal:blue)+
      tap(2,1-k,liquid(231+j*65,130,10*Q(n,t0),0,10,44,j?teal:blue)+text(253+j*65,151,(j?'乙 ':'甲 ')+fmt(10*Q(n,t0),1),62))))+
      grip(x,78,0,19)+twin(1941,n,v),
      '经过 '+n+' 格，'+(k?'尚余':'已溶')+'甲 '+fmt(10*Q(n,8),2)+'、乙 '+fmt(10*Q(n,v),2)+' 份。甲 8 格完成，乙 '+v+' 格完成。',
      '每杯共十份，直线仅表示示例趋势，杯形条表示糖量。完成时间能比较快慢，不能确定最多能溶多少。'];
  });
  add(466,'','拖 B₂ 组数，点任一分子切换是否列系数。比较分子和原子各有多少。',[C('点数',['分子','原子'])],(n,k,h)=>{
    return [frame()+by([2,n],(v,j)=>tap(1,1-k,at(42,44+j*68,
      text(0,6,(k&&v>1?v:'')+(j?'B₂':'A₂'),58)+r(v,m=>at(54+51*m,0,stringMol(0,0,j?'BB':'AA')+
        (h?l(-17,18,-3,18,ochre,3)+l(3,18,17,18,ochre,3):l(-18,18,18,18,ochre,3))))+
      (k?b(31,-27,v*51-5,54,'none',6,teal,2):''))))+
      chartRail(466,n,177,24,145)+tabs(2,h,['分子','原子'],177,188,164),
      (k?'列出系数。':'只列名称。')+(h?'两类原子个数分别为 4 和 '+2*n:'分子数比为 2∶'+n)+'。',
      '图中每个分子都由两个同类原子组成。先看连线再计数，文字名称没有说明分子的个数。'];
  });
  add(559,'','点产物切换身份，拖产物系数，比较两端原子计数和档案要求。',[C('追踪',['A','B'])],(k,n,h)=>{
    const q=n*(k?1:2);
    return [frame()+tag(87,24,'A₂ + B₂',143)+tag(265,24,(n===1?'':n)+label(559,k),153)+
      r(2,j=>tap(2,j,stringMol(74,68+j*40,j?'BB':'AA',1.35)+(j===h?target(74,68+j*40,22):'')))+
      arrow(120,87,179,87)+tap(0,1-k,r(n,j=>stringMol(260,87+(j-(n-1)/2)*33,k?'AB':'AABB',1.25)))+
      text(180,151,'AB'[h]+' 原子 · 左 2  右 '+q)+tabs(0,k,labels(559),180,4,151)+chartRail(559,n,180,183,152,1),
      label(559,k)+' 系数 '+n+'，'+'AB'[h]+' 左 2 右 '+q+'。'+(q===2?'两种原子都守恒。':'计数尚未相等。')+(k?'产物符合档案。':'产物与档案冲突。'),
      '档案确认产物是 AB。A₂B₂ 即使原子数相同也不符合身份，需写成 A₂ + B₂ → 2AB。'];
  });
  for(const i of [536,562])add(i,'','拖动记录条到两端，点两种元素追踪其由单质到化合物或相反的变化。',[C('目标',i===536?['C','A']:['Fe','Cu'])],(v,k)=>{
    const [a,z,u]=i===536?['C','A','B']:['Fe','Cu','SO₄'],names=[a,z],formula=a+'＋'+z+u+' → '+a+u+'＋'+z;
    return [frame()+tag(180,25,formula,278)+b(202,51,137,87,paper,11,muted)+chemTag(306,92,u,plum,23)+
      by(names,(s,j)=>{const t0=j?1-v/10:v/10,x=62+176*t0,y=93+(j?36:-36)*sin(t0*180);
        return tap(1,j,(t0===1?l(x,y,306,92,slate,4):'')+chemTag(x,y,s,j?ochre:blue,23)+(j===k?target(x,y,28):''))})+
      trackR(i,0,v,173),
      formula+'。位置 '+v+'。'+names[k]+(v===0||v===10?((v===0)===!!k?' 在化合物中。':' 以单质形式出现。'):' 正在比较前后归属。'),
      '只把两端当作物质记录。中间图用于追踪归属，不表示反应途径。'+a+' 进入化合物，'+z+' 成为单质。'];
  });
  for(const [i,data] of [
    [564,[['D E','DE','化合'],['FG','F G','分解'],['J KL','JL K','置换'],['A BC','AC B','置换']]],
    [569,[['甲 乙','丙','化合'],['丙','丁 戊','分解'],['A B','C D','缺少类别']]],
    [625,[['A B','AB','化合'],['C DE','CE D','置换'],['? ?','? 单质','缺少类别']]],
    [748,[['A B','C','化合'],['C','A B','分解'],['A B','C D','两端均有两种']]]
  ])add(i,'','点左右两端分别清点，再切换记录。用分组和物质类别核查结论。',[C('核对',['反应物','生成物'])],(k,h)=>{
    const [a,z,kind]=data[k],sets=[a.split(' '),z.split(' ')],detailed=i===564||i===625;
    return [frame()+by(sets,(s,j)=>tap(1,j,at(80+j*199,77,b(-67,-62,134,131,h===j?paper:ice,11,slate)+
      by(s,(v,u)=>at(0,(u-(s.length-1)/2)*49,
        detailed&&/^[A-Z]+$/.test(v)?stringMol(0,0,v,1.55)+(v.length>1?e(0,0,42,23,'none',teal,2):''):
        chemTag(0,0,v,j?teal:blue,21)))+
        (j===h?l(-52,62,52,62,ochre,4):''))))+arrow(154,79,205,79)+tabs(0,k,labels(i),178),
        label(i,k)+'。'+(h?'生成物':'反应物')+' '+sets[h].length+' 种。'+a+' → '+z+'，'+kind+'。',
        detailed?'单个大写字母指元素。两种单质生成一种化合物属于化合。判断置换还要看变化前后的成分归属。':
          (i===569?'前一步的丙就是后一步的起点。':'每个字母代表一种纯物质。')+'多种变一种为化合，一种分成多种为分解。两端各有两种不足以断定置换。'];
  });
  for(const i of [714,717])add(i,'','点记录行追踪物质种类，再切换为整组筛选。圆点代表一种物质。',[C('标记',['单条','筛选全部'])],(n,k)=>{
    const arr=i===714?[[2,1],[2,2],[2,1]]:[[1,3],[2,1],[1,2]],[a,z]=arr[n-1],goal=i===714?'化合':'分解';
    return [frame()+by(arr,([m,h],j)=>tap(0,j+1,at(32,32+49*j,
      b(-20,-22,335,43,n===j+1?lemon:paper,5,muted)+pin(0,0,'甲乙丙'[j])+r(m,q=>spot(50+33*q,0,blue,11))+
      arrow(106,0,156,0)+r(h,q=>spot(182+33*q,0,teal,11))+
      (k&&j!==1?target(288,0,11):'')+(j===n-1?l(0,19,250,19,ochre,2):''))))+chartRail(i,n)+tabs(1,k,['单条','筛选'],177,178,174),
      '甲乙丙'[n-1]+'为 '+a+' → '+z+'，'+(n===2?'不符合':'符合')+goal+'。'+(k?'甲、丙都符合。':'只看所选行。'),
      i===714?'化合要求有多种反应物且生成一种物质。':'分解要求单一反应物分成多种产物。'];
  });
  // Paper bookkeeping only. One paired marker is one equivalent of water.
  for(const [i,task] of [
    [520,'先确认酸、碱身份。不是所有盐的生成都属于中和。'],
    [747,'盐与水已经形成时仍可能有酸或碱过量，需核对剩余离子。'],
    [771,'不能只凭生成盐和水认定中和，必须确认反应物是酸与碱。'],
    [846,'氢离子和氢氧根配对，钠离子和氯离子仍留在溶液中。']
  ])add(i,'','拖两条计数尺，点离子配对，点下方切换对照。每格表示同等物质的量。',
    [C('对照',['剩余离子','钠和氯'],+(i===846))],(a,z,k,h)=>{
    const m=k?Math.min(a,z):0,w=Math.min(a,z);
    return [plate()+tap(2,1-k,b(8,7,344,89,paper,8)+
      r(10,j=>at(29+j*33,51,j<m?b(-13,-35,26,70,ice,9,teal)+waterM(0,0,.39):
        (j<a?chemTag(0,-20,'+',blood):'')+(j<z?chemTag(0,20,'−',blue):''))))+
      tap(3,1-h,h?
       by([z,a],(v,j)=>text(34,116+26*j,j?'Cl⁻':'Na⁺',41)+r(v,u=>spot(72+27*u,111+26*j,j?plum:jade,7))):
       by([a-m,z-m],(v,j)=>text(34,116+26*j,j?'OH⁻':'H⁺',41)+bar(61,103+26*j,26*v,15,j?blue:blood)+text(340,116+26*j,v,27)))+
      twin(i,a,z),
      'H⁺ '+a+' 份，OH⁻ '+z+' 份。'+(k?'已配 '+m+' 对，剩余 H⁺ '+(a-m)+' 份，OH⁻ '+(z-m)+' 份。':'尚未配对，可配 '+w+' 对。')+
      (h||i===846?'Na⁺ '+z+' 份、Cl⁻ '+a+' 份总数分别不变。':'显示当前剩余离子。')+(h?'对照钠和氯。':'核对 H⁺ 和 OH⁻。'),
      task+' 这里只看盐酸与氢氧化钠溶液的简化记录，忽略水自身电离。H⁺ 与 OH⁻ 按 1∶1 配对。'];
  });
  const bubbles=(x,y,n=7)=>r(n,j=>d(x+12*cos(151*j),y-j*9,2+j%4,ice,blue,1.5));
  const evidenceCup=(x,y,j)=>at(x,y,beaker(-35,-49,70,91,63)+
    [waterM(0,5,.68),bubbles(0,24),r(15,n=>d(-25+n%6*10,36-7*Math.floor(n/6),3,ochre)),''][j]);
  add(767,'','点产物栏核对记录 A 的归类。切换档案，检查独立记录与标签个数。',[C('复核',['水','气体','沉淀'])],(k,h)=>{
    const mask=[[0],[0,1],[2]][k];
    return [frame()+r(3,j=>tap(1,j,at(66+113*j,78,evidenceCup(0,0,mask.includes(j)?j:3)+
      text(0,66,['水','气体','沉淀'][j],78)+(mask.includes(j)?pin(37,-51,'A',jade):'')+
      (h===j?b(-43,-55,86,104,'none',9,ochre,2):''))))+tabs(0,k,['有水','气体和水','有沉淀'],178),
      label(767,k)+'。A 归入 '+mask.length+' 栏，'+['水','气体','沉淀'][h]+(mask.includes(h)?'栏有 A。':'栏没有 A。')+'独立反应仍是一条。',
      '三栏为同一反应的不同产物标签，示意图只标注记录类别。按档案号去重能避免重复计数。'];
  });
  add(780,'','点右杯显示或撤去新记录，切换预期产物，再展开交换关系。',[C('关系',['原组合','交换后'])],(k,n,h)=>{
    return [frame()+tap(2,1-h,stringMol(53,51,h?'AD':'AB',1.47)+stringMol(53,105,h?'CB':'CD',1.47)+
      (h?poly([[71,51],[97,76],[71,105]],orange,3):dash(94,51,94,105)))+
      evidenceCup(159,81,3)+tap(1,1-n,evidenceCup(282,81,n?2-k:3))+
      text(159,145,'空白',89)+text(282,145,n?k?'气体':'沉淀':'待记录',88)+
      tabs(0,k,['难溶固体','气体'],178,5,172)+tabs(1,n,['空白','新记录'],178,181,173),
      (h?'纸面交换后。':'纸面原组合。')+'预期'+label(780,k)+'。'+(n?k?'新档案已鉴别气体。':'新档案出现沉淀。':'空白不能作新产物证据。'),
      '字母表示两组可交换的成分。形式上交换成分后还需核对反应发生的依据，如有沉淀、气体或水生成。'];
  });
  for(const i of [628,843])add(i,'','点左右档案追踪物质身份，沿箭头核对起点与终点。对比两份方向相反的记录。',
    i===628?[C('对照方向',['分解','形成'])]:[C('追踪',['氢','氧'])],(...s)=>{
    const k=i===628?s[1]:s[0],known=i===628?s[0]===2:!!s[1],h=i===628?0:s[2],drop=i===628&&!s[0];
    return [plate()+tap(i===628?1:0,1-k,b(14,10,118,135,paper,8)+
      (drop?p('M68 30Q20 106 71 106Q122 106 68 30Z',ice,blue,2):waterM(72,72,1.35,h+1))+
      text(74,132,drop?'外壁液滴':'水',110)+arrow(k?213:146,75,k?146:213,75))+
      by(['氢气','氧气'],(v,j)=>tap(i===628?0:2,i===628?(known?1:2):j,at(285,42+j*74,b(-63,-32,126,63,paper,8)+
        (known?stringMol(-20,0,j?'OO':'HH',1.2)+text(33,5,v,44):text(0,5,drop?'无气体记录':'未鉴别',104))+
        (i===843&&j===h?l(-41,24,41,24,orange,3):''))))+
      tabs(0,s[0],i===628?['液滴','未鉴别','已鉴别']:labels(i),178),
      (k?'形成':'分解')+'方向。'+(i===843?'追踪'+(h?'氧':'氢')+'。':'')+
        (drop?'仅有液滴，来源和身份不明。':known?'水与氢气、氧气的身份明确。':'气体未鉴别，不能确认组成。'),
      '形成和分解的已鉴别资料可相互核对，前提是已排除其他元素来源。图只说明物质关系，没有给出数量比。'];
  });
  add(595,'','拖气体离开量，点边框把离开部分也纳入。切换前后两张快照。',[C('快照',['原来','当前'],1)],(n,k,h)=>{
    const q=h?n:0,m=50-(k?0:q);
    return [frame()+tap(1,1-k,b(19,18,k?319:122,125,paper,10,teal,3)+
      beaker(42,35,76,84,50-q)+r(10,j=>spot(j<q?202+(j%5)*27:54+13*(j%5),j<q?50+20*Math.floor(j/5):58-14*Math.floor(j/5),j<q?orange:blue))+
      text(79,134,(50-q)+' g',75)+arrow(127,63,178,63))+
      tap(2,1-h,tag(251,105,'称量 '+m+' g',126))+chartRail(595,n)+tabs(2,h,['原来','当前'],177,187,171),
      '记录离开 '+n+' g。'+(h?'当前':'起始')+'，'+(k?'完整体系':'容器与剩余物')+'合计 '+m+' g。',
      '初始 50 g。只统计容器和剩余物时减少的恰好是已离开部分。外逸气体的质量仍要计算在完整体系中。'];
  });
  add(685,'','拖动转移量，看铁件和旁边的记录等量增减。点击边框改看局部。',[C('称量',['只看铁件','全体系'],1)],(v,h)=>{
    return [plate()+tap(1,1-h,b(13,14,h?332:180,126,paper,9,teal,3)+
      at(38,83,b(0,-16,119,31,slate,5)+b(19,-31,81,62,muted,6)+
        r(v,j=>spot(30+14*(j%5),j<5?-13:14,ochre,7)))+
      arrow(218,71,175,71)+r(15-v,j=>spot(234+j%5*19,43+26*Math.floor(j/5),ochre,7))+
      text(94,132,'铁件 '+(45+v)+' g',120)+text(269,132,'其余 '+(15-v)+' g',115))+trackR(685,0,v),
      '铁件增重 '+v+' g，其他部分剩 '+(15-v)+' g。'+(h?'全体系 60 g。':'只看铁件 '+(45+v)+' g。'),
      '简化密闭记录中，铁件从 45 g 开始，增量来自系统其他部分的等量转移，总质量不变。'];
  });
  add(632,'','点选档案，逐层展开。再点符号列和质量列，找出最先脱离原始记录的一栏。',[C('核对',['产物身份','质量归属'])],(k,n,h)=>{
    const err=k?3:2;
    return [plate()+r(3,j=>tap(1,j+1,at(14,31+j*47,b(0,-20,330,41,j<n?paper:ice,6)+pin(22,0,j+1)+
      (j<n?tap(2,1-h,text(80,4,'A + B',77)+arrow(114,0,154,0)+
        chemTag(184,0,!k&&j?'D':'C',!k&&j?blood:teal,15)+
        text(265,5,j===1?'未列数量':!j?'12 g C':'12 g '+(k?'A':'D'),110)+l(h?222:165,17,h?303:199,17,orange,3)):'')+
      (j+1===err&&j<n?b(2,-20,326,41,'none',5,blood,2):''))))+
      tabs(0,k,labels(632),178,4,182)+chartRail(632,n,178,209,128,1),
      label(632,k)+'。第 '+n+' 层，核对'+(h?'质量归属':'物质身份')+'。'+(n<err?'尚未出现冲突。':'第 '+err+' 层最先出错。'),
      '原始资料是 A 和 B 生成 12 g C。D 与 C 身份冲突，把 12 g 移到 A 栏也不成立。'];
  });
  add(646,'','选择已知条件，拖甲的数值。点堆叠条分开查看投入、消耗和剩余。',[C('图层',['合计','分列'])],(k,n,h)=>{
    const a=k?18-n:n,z=k?12:38-n;
    return [frame()+tap(2,1-h,
        bar(30,44,a*7,30,blue)+bar(30+(h?0:7*a),h?84:44,7*z,30,teal)+
        (k?bar(30+7*a,14,n*7,18,orange):'')+
        l(30,124,30+(a+z)*7,124,navy,5)+
        text(85,147,'甲 '+a+' g',100)+text(181,147,'乙 '+z+' g',84)+text(291,147,'产物 '+(a+z)+' g',105))+
        tabs(0,k,['给总产物','给剩余量'],177,4,189)+chartRail(646,n,177,214,125,1),
        (k?'甲 18 g 剩 '+n+' g。':'甲消耗 '+n+' g。')+(h?'分列':'合计')+'，甲耗 '+a+' g，乙耗 '+z+' g，产物 '+(a+z)+' g。',
        k?'甲从投入量扣除剩余，乙 12 g 全部参加。':'总产物 38 g，扣除甲消耗量，得到参与的乙质量。'];
  });
  for(const [i,sets] of [[655,[[45,42,39,39],[68,64,61,61]]],[762,[[90,88,88],[66,61,61]]]])add(i,'','点折线或拖动读数点，切换相邻比较和累计比较。',[C('起算',['上一次','第一次'])],(n,k,h)=>{
    const a=sets[k],j=n-1,u=h?0:Math.max(0,j-1),w=184/(a.length-1),y=v=>32+(a[0]-v)*14;
    return [frame()+graph(27,78,184,63,a.length-1)+poly(a.map((v,m)=>[27+m*w,y(v)]),teal,3)+
      by(a,(v,m)=>tap(0,m+1,spot(27+w*m,y(v),blue,7)+text(27+m*w,y(v)-12,v,36)))+
      l(27+w*u,y(a[u]),27+w*j,y(a[u]),ochre,2,'4 4')+grip(27+w*j,y(a[j]),0,w)+
      panel(240,30,110,'减少',(a[u]-a[j])+' g')+tabs(2,h,['邻','始'],117,235,120)+
      tabs(1,k,['记录一','记录二'],177,8,343),
      '记录'+(k?'二':'一')+'，第 '+n+' 次 '+a[j]+' g。相对'+(h?'起点':'上次')+'减少 '+(a[u]-a[j])+' g。'+(!j?'起点未发生变化。':a[j]===a[j-1]?'相邻读数相同。':'相邻读数下降。'),
      '横轴表示次数。敞口称量若只有气体逸出，减少量才等于逸出的气体质量。平台只说明相邻记录没有变化。'];
  });
  add(674,'','拖动副产物栏，查找 100 吨铁的去向。点清单切换全回收与分栏记录。',[],(k,v)=>{
    return [frame()+tap(0,1-k,r(100,j=>at(19+j%20*16,23+16*Math.floor(j/20),
        j<91||!k?b(-6,-6,12,12,teal,1):j<91+v?d(0,0,6,orange):b(-5,-5,10,10,paper,2,blood)))+
      text(181,117,k?'成品 91 · 副产物 '+v+' · 待查 '+(9-v):'成品全收 100 吨')+
      bar(30,131,300,11,muted)+bar(30,131,v*300/9,11,orange))+
      tabs(0,k,['全回收','三栏'],177,4,167)+chartRail(674,v,177,195,140,1),
      '副产物候选 '+v+' 吨。'+(k?'成品 91 吨，待查 '+(9-v)+' 吨。':'当前铁全部进入产品，待查 0 吨。'),
      '每格为 1 吨铁元素，金属制品的总质量另计。下方是副产物候选量的放大条，去向待查不等于元素消失。'];
  });
  add(721,'','拖动已鉴别气体的总体积，点两管把三等份叠到刻度上。',[C('对齐',['按体积','按份'])],(v,h)=>{
    const n=v/3;
    return [frame()+tap(1,1-h,by([2*n,n],(m,j)=>at(48+j*162,21,beaker(0,0,63,126,3*m,j?teal:sea)+
      (h?dash(-6,126-3*n,69,126-3*n,ochre):'')+text(98,49,j?'O₂':'H₂',50)+text(100,83,m+' 格',65))))+
      trackR(721,0,v),
      '总共 '+v+' 格，氢气 '+2*n+' 格、氧气 '+n+' 格。'+(h?'一份 '+n+' 格。':'体积比 2∶1。'),
      '只读档案，条形高度为同温同压下气体的体积刻度。水的分解产物体积比不等于两种气体质量比。'];
  });
  for(const i of [786,835])add(i,'','点氧原子追踪归属，核对前后氧的总数。圆框表示账面分组。',
    [R('追踪编号',1,i===786?2:6,1,'')],(...args)=>{
    const k=i===786,h=k?args[0]:0,n=k?2:6,v=k?2-2*args[1]:args[0],u=args.at(-1),names=k?['A','R']:['甲','乙'];
    return [plate()+by([v,n-v],(m,j)=>at(90+j*179,79,b(-73,-65,146,130,paper,16,j===h&&k?orange:muted,j===h&&k?3:1)+
      tap(k?0:1,k?j:j?n:1,chemTag(0,-33,names[j],j?teal:blue,18))+
      r(m,q=>{const a=1+q+(j?v:0);return tap(args.length-1,a,at(-39+q%3*39,4+33*Math.floor(q/3),
        chemTag(0,0,'O',blood,12)+(u===a?target(0,0,15):'')))})))+
      (k?tabs(1,args[1],['前','后'],179):trackR(i,0,v)),
      (k?label(i,h)+'，'+label(i,args[1],1)+'。':'甲留 '+v+'，乙得 '+(n-v)+'。')+'第 '+u+' 个氧归 '+names[+(u>v)]+'。总计 '+n+' 个。',
      '氧原子只改变分组。'+names[0]+' 最初带 '+n+' 个氧，转出的数量等于 '+names[1]+' 得到的数量。图中不表示真实空间结构。'];
  });
  add(847,'','拖放大倍数，点柱形切换分子数和相对质量，检查两端合计。',[C('读图',['分列','合并左端'])],(m,k,h)=>{
    const a=[k?4:2,k?32:1,k?36:2],q=k?1.4:19;
    return [frame()+tap(1,1-k,by(a,(v,j)=>at(29,31+j*43,text(17,5,['H₂','O₂','H₂O'][j],56)+
        r(m,n=>bar(46+n*v*q*.74,-11,v*q*.74-1,22,[blue,teal,ochre][j]))+text(303,5,v*m,44))))+
      (h?bar(75,142,(a[0]+a[1])*m*q*.74,7,navy):'')+
      chartRail(847,m)+tabs(2,h,['分列','合并'],177,174,181),
      m+' 倍下的'+(k?'质量比':'分子数比')+'为 '+a.map(u=>u*m).join('∶')+'。'+(h?'左端合计 '+(a[0]+a[1])*m+'。':'分列三项。'),
      '2H₂ + O₂ → 2H₂O，分子数按系数比。质量比再乘以 2、32、18，得 4∶32∶36，反应前后总质量相等。'];
  });
  add(848,'','拖投放量与剩余量，点图切换反应物和产物，排查不可能的库存。',[C('核算',['参与量','产物'])],(v,n,k)=>{
    const m=v-n,y=58.5*m/40;
    return [frame()+liquid(21,132,100,v,1.08,67)+tap(2,1-k,
      by([v,n,Math.max(0,k?y:m)],(a,j)=>at(106,32+49*j,text(22,4,['溶质','剩余',k?'NaCl':'参与'][j],48)+bar(50,-11,a*6.3,22,[teal,blue,ochre][j])+
      (m<0&&j===2?text(135,5,'记录冲突',95,blood):'')))+
      (k?arrow(333,61,333,111):dash(151+v*6.3,15,151+v*6.3,144)))+twin(848,v,n),
      '100 g × '+v+'% = '+v+' g，剩 '+n+' g。'+(k?'核算产物。':'核算参与量。')+(m<0?'剩余超过投放，不能换算。':'实际参与 '+m+' g，氯化钠 '+fmt(y,3)+' g。'),
      '按题设 40 份氢氧化钠对应 58.5 份氯化钠。只用消耗的溶质质量按比例换算。'];
  });
  add(854,'','点取整份、半份或四分之一，拖总量及标签占比，比较组成。',[],(m,n,k)=>{
    const q=m/2**k,a=q*n/100;
    return [frame()+by([m,q],(v,j)=>tap(2,(k+1)%3,at(17+j*176,129,liquid(0,0,v,v*n/100,.54,65)+
      text(117,-88,(j?'取样':'整份'),87)+text(117,-56,fmt(v)+' g',86)+text(117,-21,fmt(v*n/100)+' g',92,ochre))))+
      text(180,152,'金线 · 溶质 HCl',150)+twin(854,m,n),
      '整份 '+m+' g，取'+label(854,k,2)+'，HCl '+fmt(a)+' g，其余 '+fmt(q-a)+' g，质量分数 '+n+'%。',
      '盐酸是氯化氢的水溶液。按题设均匀分样，溶质和整份溶液质量都按同一比例缩小，质量分数不变。'];
  });
  // Plant anatomy. A specimen and the enlarged detail do not share a scale.
  const habitat=i=>frame('#ecf3e6')+defs(i,[['l','#ddf2a7','#62a43d'],['r','#ffb48f','#ba332a'],['y','#ffedaf','#c07634'],['w','#bcebf5','#4983ae']]);
  const lamina=(i,x,y,q=1,a=0)=>at(x,y,p('M0 0Q20 -35 66 -6Q32 24 0 0Z',paint(i,'l'),pine,1.5)+
    p('M0 0L65 -6M16 -1L21 -11M22 -2L32 8M32 -3L43 -13M41 -4L49 3','none',pine,1.5),q,a);
  const blossom=(x,y,q=1)=>at(x,y,r(5,j=>at(0,0,e(0,-12,7,12,'#fff5ef',coral),1,72*j))+spot(0,0,gold,8),q);
  const berryPic=(i,x,y,s=1,k=false)=>at(x,y,e(0,0,22,19,paint(i,'r'),berry,1.6)+
    (k?e(0,0,16,14,rose,blood)+r(6,j=>at(0,0,e(0,9,2,4,ivory,ochre),1,j*60)):p('M0 -14L-13 -12L-4 -18L-7 -23L0 -19L8 -25L5 -18L16 -13Z',pine)),s);
  const rootNet=(x,y,w,h,c=ochre)=>at(x,y,l(0,0,0,h,c,3)+r(2,m=>r(4,j=>{
    const dir=m?1:-1,u=dir*w*(1-.19*j)/2,v=h*(.35+j*.17);
    return p('M0 '+(.18*h*j)+'Q'+u+' '+(.18*h*j)+' '+u+' '+v,'none',c,2)+l(.78*u,v-h*.24,.8*u,v,c,1.5)
  })));
  const stemPlant=i=>bar(0,115,210,85,'#ecd2b0')+rootNet(89,115,96,55)+
    p('M89 115V37M89 70L52 46M89 57L154 45','none',pine,5)+
    lamina(i,89,79,1.2,22)+lamina(i,89,90,1,202)+blossom(89,33,.97)+berryPic(i,49,44,.78)+berryPic(i,155,43,.91,true);
  add(1009,'','点植株任一器官放大局部。再点放大镜查看器官的任务。',[R('放大倍率',1,2,1,'倍',.25)],(k,h,q)=>{
    const spots=[[89,143],[88,62],[134,93],[89,32],[47,45],[155,43]],names=['吸收水和无机盐','支持和运输','光合作用','参与生殖','保护种子','发育为新植株'];
    const body=[rootNet(0,-24,54,46),l(0,24,0,-24,pine,14)+arrow(0,19,0,-17,sky),lamina(1009,-26,4,.82),
      blossom(0,0),berryPic(1009,0,0,.97,true),e(0,0,14,22,ivory,ochre,2)+p('M-7 11Q-6 -17 6 -11L6 6Z',grass,leaf)][k];
    return [habitat(1009)+stemPlant(1009)+by(spots,([x,y],j)=>tap(0,j,d(x,y,17,'transparent')+(j===k?target(x,y,18):'')))+
      tap(1,1-h,lens(282,70,59,at(0,0,body,q))+(h?arrow(210,74,226,74):''))+
      tag(281,151,h?names[k]:label(1009,k)+' · '+(k<3?'营养':'生殖'),143)+rail(2,q,1,2,183,208,126),
      label(1009,k)+' · '+q+' 倍，'+(h?names[k]:k<3?'营养器官':'生殖器官')+'。',
      '根、茎、叶、花、果实和种子都属于器官层次。图中把不同阶段并列，果实剖面中的浅色颗粒是种子。'];
  });
  const edible=(i,k,h)=>[
    lamina(i,-43,8,1.4,-8)+(h?target(0,-2,12):''),
    e(0,0,42,28,paint(i,'y'),ochre,2)+r(6,j=>at(-21+j%3*22,-10+17*Math.floor(j/3),d(0,0,3,ochre)+(h?lamina(i,0,0,.25,-60):''))),
    p('M-20 -26Q0 -42 20 -26Q18 12 0 45Q-24 4 -20 -26Z',orange,ochre,2)+
      lamina(i,0,-29,.45,-28)+(h?p('M-7 -25L0 31L8 -25Z',gold):r(4,j=>l(-14+j*3,-11+j*9,-5+j*3,-11+j*9,ochre,2))),
    berryPic(i,0,0,1.85,h)][k];
  for(const i of [1029,1205,1467])add(i,'','点蔬果查看特征，再点右侧镜头放大局部。从连接和结构推断所属器官。',
    [C('细节',['整体','结构'],+(i===1467)),R('放大',1,1.4,1.15,'倍',.05)],(k,h,q)=>{
    const parts=['叶片','块茎','肉质根','果实'],features=['叶脉','芽眼','主根膨大','包裹种子'],kind=['叶','茎','根','果实'];
    return [habitat(i)+tap(1,1-h,at(80,71,edible(i,k,!!h),1.23))+
      tap(1,1-h,lens(268,76,68,at(0,0,edible(i,k,true),q)))+dash(141,72,198,72,teal)+
      tag(76,143,h?features[k]:parts[k],120)+tabs(0,k,labels(i),179),
      label(i,k)+' · '+(k===3?'果实':parts[k]+'属于'+kind[k])+'，'+(k<3?'营养':'生殖')+'器官。'+(h?'特征 '+features[k]:'整体对照')+'，放大 '+q+' 倍。',
      ['菠菜的主要食用部位为叶。','马铃薯块茎上的芽眼是茎的线索。','胡萝卜的食用部分主要为膨大的根。','番茄的果实保护种子。'][k]];
  });
  add(1044,'','点卷须两端或沿记录尺移动标记，追踪从叶片到囊状末端的连续部分。',
    [R('追踪',0,100,45,'%'),C('局部',['轮廓','剖面'])],(k,n,h)=>{
    const a=[[12,110],[99,58],[127,28],[173,26],[199,59],[195,96],[176,111],[165,108]];
    return [habitat(1044)+tap(0,0,lamina(1044,12,110,1.51,-26))+poly(a.slice(1),pine,3)+
      tap(0,1,p('M132 74Q119 148 155 147Q187 151 169 74Z',paint(1044,'l'),pine,2)+
        e(151,74,19,6,rose,berry,3)+lamina(1044,141,71,.4,-90))+
      track(a,n/100,coral)+target(k?151:66,k?105:83,k?32:25)+
      tap(2,1-h,lens(283,80,62,k?
        p('M-23 -36Q-47 49 0 44Q45 51 20 -36Z',h?lemon:grass,pine,3)+
        (h?p('M-26 6H23Q11 63 -20 27Z',ice):e(0,-35,22,7,rose,blood)):
        lamina(1044,-49,4,1.5)+(h?l(-37,4,42,-3,orange,4):'')))+rail(1,n,0,100),
        (k?'囊状末端':'叶片')+'，沿连续路径 '+n+'%。观察'+(h?'剖面':'轮廓')+'。',
        '题图展示特化叶。叶片经延长部分连续连到囊状末端，形状改变不足以把末端认作花或果实。'];
  });
  add(942,'','拖光合和呼吸记录，点叶片换气体。调至收支相等后再比较两股流。',[C('展示',['分开','净量'])],(a,z,k,h)=>{
    const net=(a-z)*(k?-1:1),flow=(x,u,y,v,c)=>v>0?arrow(x,y,u,y,c,2+v*.69):dash(x,y,u,y,muted);
    return [habitat(942)+sun(40,31,1)+tap(2,1-k,lamina(942,111,99,2.04,-10)+tag(178,33,label(942,k,2),126))+
      tap(3,1-h,h?flow(net<0?130:9,net<0?9:130,88,Math.abs(net),net>0?blue:orange):
        flow(k?124:12,k?12:124,90,a,blue)+flow(k?345:238,k?238:345,72,z,orange))+
      by([a,z],(v,j)=>at(21+191*j,114,text(61,24,(j?'呼吸 ':'光合 ')+v+' 份',127)+bar(0,32,v*6,6,j?orange:blue)))+
      twin(942,a,z),label(942,k,2)+(net?'净流'+(net>0?'入 ':'出 ')+Math.abs(net)+' 份。':'净交换为零。')+
      (h?'净量':'分开记录')+'。光合 '+a+'、呼吸 '+z+'，有机物净积累示意值 '+fmt(a-z)+' 份。',
      '相同时间内，以简化的相对单位一一对应。光下两过程可同时进行，净变化为零不代表两个过程都停止。'];
  });
  add(975,'','点物质或能量端，点叶片切换光合与有氧呼吸，观察能量与物质路径。',[C('能量去向',['生命活动','散热'])],(k,h,n)=>{
    const src=(k<2)!==!!h;
    return [tissue(975)+habitat(975)+tap(1,1-h,h?lens(177,83,41,tissueCells(0,0,975)):lamina(975,131,90,1.48))+
      by(labels(975),(s,j)=>{const x=[55,55,300,300,177][j],y=[42,119,42,119,18][j],a=[j===4?177:x+(j<2?51:-51),y],b0=[j===4?177:177+(j<2?-44:44),j===4?40:y>70?102:66];
        return tap(0,j,tag(x,y,s,j===4?99:92,k===j?ochre:navy)+
          arrow(...((!!h!==[2,3].includes(j))?b0:a),...((!!h!==[2,3].includes(j))?a:b0),j===4?tan:j===k?teal:muted,j===k?4:2))})+
      tap(2,1-n,arrow(177,128,n?214:140,151,orange,3)+text(176,186,h?(n?'热散失':'生命活动'):'光能 → 化学能',165)),
      label(975,h,1)+'，'+label(975,k)+(k===4?h?' · 释放能量。':' · 光能转为化学能。':src?'是反应原料。':'是生成物。')+'呼吸释放的能量可'+(n?'以热散失。':'供生命活动。'),
      '温度只反映放热记录的一部分，不能由温升读出释放的全部能量。箭头区分两过程的总体物质和能量变化。'];
  });
  add(1076,'','选一条线索，拖动滑杆带着星标从来源追到相应去向。比较物质与能量。',[R('追踪',0,100,33,'%')],(k,h)=>{
    const ls=[['水','氧气'],['二氧化碳','有机物'],['光能','化学能']];
    return [habitat(1076)+lamina(1076,105,103,2.2)+by(ls,([a,z],j)=>tap(0,j,at(0,32+j*50,
      tag(59,0,a,103,k===j?jade:slate)+tag(301,0,z,104,k===j?jade:slate)+
      arrow(117,0,242,0,j===k?orange:muted,j===k?4:2)+
      (j===k?drag(1,pin(117+h*1.25,0,'★',ochre),1.25):''))))+rail(1,h,0,100),
      label(1076,k)+' · '+ls[k].join(' → ')+'。追踪 '+h+'%。',
      '图中只标明选定线索。释放的氧气来自水，二氧化碳提供碳，部分光能转为储存在有机物中的化学能。'];
  });
  add(1176,'','拖每组质量份额的组数，点图在整段质量和逐份比较间切换。',[C('计量',['分别累计','按组拆开'])],(n,h)=>{
    return [frame()+by([44,32],(v,j)=>tap(1,1-h,at(10,43+68*j,
      text(32,6,j?'O₂':'CO₂',60)+r(n,k=>bar(67+40*k,-17,v*.87,34,j?jade:blue)+
      (h?text(67+v*.43+40*k,5,v,30,paper):''))+
      (h?'':l(67,21,67+40*n-3,21,ochre,2))+text(320,5,v*n+' g',52))))+trackR(1176,0,n),
      n+' 份，吸收 '+44*n+' 克二氧化碳，对应释放 '+32*n+' 克氧气。'+(h?'每组相差 12 克。':'两项相差 '+12*n+' 克。'),
      '按教材给出的 44∶32 计算。完整的光合作用还涉及水和有机物，这两项质量不能单独作收支平衡。'];
  });
  for(const i of [1178,1208])add(i,'','点根、茎或叶看局部，点天空切换昼夜，再区分水和氧。',[C('追踪',['氧气','水'],+(i===1208))],(k,h,n)=>{
    const [x,y]=[[87,142],[89,65],[136,89]][k];
    return [tissue(i)+habitat(i)+(h?b(0,0,360,115,navy,0):'')+stemPlant(i)+
      tap(1,1-h,h?d(20,24,15,ivory)+d(26,18,13,navy):sun(22,26,.89))+
      by([[87,142],[89,65],[136,89]],([u,v],j)=>tap(0,j,d(u,v,18,'transparent')))+target(x,y,17)+
      tap(2,1-n,lens(282,74,58,n?
        [rootNet(0,-23,76,47)+arrow(-29,28,-18,3,blue),bar(-18,-40,36,80,ice)+arrow(0,35,0,-32,blue),lamina(i,-39,22,1.3,-20)+arrow(13,-9,10,-40,blue)][k]:
        tissueCells(4,2,i)+chemTag(-28,-22,'O₂',blue,13)+arrow(-19,-15,-2,-2,navy,2)))+
      text(282,155,n?['吸收水','输水','散失水汽'][k]:'有氧呼吸',127)+tabs(0,k,labels(i),182,201,155),
      (h?'夜间':'白天')+' · '+label(i,k)+'。'+(n?['根可吸收水分。','茎内导管运输水。','叶可通过蒸腾散失水汽。'][k]:'活细胞进行有氧呼吸会消耗氧气。'),
      '正常条件下根、茎、叶的活细胞昼夜都能呼吸。水分吸收和氧气利用属于不同过程，光下绿色部分还可进行光合作用。'];
  });
  for(const [i,task] of [[1097,3],[1184,2],[1203,1],[1329,0]])add(i,'','横拖根幅，竖拖株高。点测量对象，换算长度或核对果实个数。',
    task===2?[R('叶宽',1,3,2,'厘米',.5)]:task===3?[R('单果长',1.5,3,2,'厘米',.5)]:[R('根深',6,14,12,'厘米')],(w,h,n,k,v)=>{
    const dep=task<2?v:12,len=task===3?v:2,breadth=task===2?v:2,y=94-4*h,x=109+w*2,u=94+4*dep;
    return [habitat(i)+b(0,94,360,106,'#ebd6b7',0)+rootNet(109,94,4*w,dep*4)+l(109,94,109,y,pine,4)+
      r(n,j=>at(109,94-(j+1)*4*h/n,tap(3,2,e(-18,0,18,breadth*2,paint(i,'l'),pine))+
        tap(3,3,l(0,0,20,0,pine,1.5)+e(21,2,5,len*2,paint(i,'r'),blood))))+
      [l(109-w*2,99,x,99,teal,3),l(48,94,48,u,teal,3),l(48,y,48,94,teal,3),target(130,y+2,12)][k]+
      grip(180,y,1,-4,true)+grip(x,112,0,2)+
      panel(204,11,148,label(i,k,3),[w+' cm',dep+' cm',h+' cm · '+n+' 叶',n+' 果'][k])+
      tap(3,task,lens(279,114,40,task===3?berryPic(i,0,0,.5*len):task===2?
        e(0,0,31,breadth*7,paint(i,'l'),pine):rootNet(0,-20,w*2,dep*3)))+tabs(3,k,['根幅','根深','株高','果实'],179),
      label(i,k,3)+'。根幅 '+w+' 厘米，根深 '+dep+' 厘米，株高 '+h+' 厘米。'+n+' 片叶、'+n+' 个果实。叶宽 '+breadth+' 厘米，单果长 '+len+' 厘米。',
      ['横向根幅和地上高度分别读数，不能互推。','根深从地表垂直量到最深处，不能沿弯曲支根量。','株高、叶宽是长度，叶片数按片记录。','个数增加不表示单果长度改变。'][task]+' 图中每叶配一果只是便于计数。'];
  });
  for(const i of [960,1369])add(i,'','点选田块各位置设定株数，再拖单株果数。切换到单株放大和全区清点。',
    [R('每个果实质量',20,100,50,'克',10)],(n,a,k,m)=>{
    return [habitat(i)+b(8,8,221,140,'#d5c299',9)+r(10,j=>tap(0,j+1,at(32+43*(j%5),46+67*Math.floor(j/5),
      e(0,4,16,17,j<n?pine:ivory)+
      (j<n?r(a,q=>d(10*cos(q*72),4+10*sin(q*72),4.8,paint(i,'r'),rose)):'')+(k===0&&!j?target(0,4,20):''))))+
      (k===0?lens(291,62,47,r(a,q=>berryPic(i,24*cos(72*q),24*sin(72*q),.56))):
        k===1?panel(238,39,115,'全区质量',a*n*m+' g'):r(n,j=>bar(239,11+j*11,a*21,9,coral)))+
      text(294,143,(k?n*a:a)+' 个',112)+bar(240,151,m,5,ochre)+chartRail(i,a,175,23,104,1)+tabs(2,k,labels(i,2),175,145,211),
      label(i,k,2)+'。'+n+' 株 × '+a+' 个 = '+n*a+' 个，假定单果 '+m+' 克，全区 '+n*a*m+' 克。',
      '示例田块面积相同，每株结果数相同。以个数或质量比较总产量要用一致口径。'];
  });
  add(1204,'','拖乙的开花总数与结果数。点花丛切换到同样长的比例尺。',[C('对照',['实际数量','结果率'])],(n,v,k)=>{
    return [habitat(1204)+by([[10,8],[n,v]],([a,z],j)=>tap(2,1-k,at(8+175*j,15,b(0,0,168,134,paper,8)+
      r(a,t0=>at(19+t0%6*26,17+24*Math.floor(t0/6),t0<z?berryPic(1204,0,0,.48):blossom(0,0,.5)))+
      (k?bar(10,103,148,13,muted)+bar(10,103,z*148/a,13,teal):'')+text(83,131,(j?'乙 ':'甲 ')+(k?fmt(z*100/a,2)+'%':z+' / '+a),137))))+twin(1204,n,v),
      (k?'结果率':'实际数量')+'。甲 8/10 = 80%，乙 '+v+'/'+n+' ≈ '+fmt(v*100/n,2)+'%。',
      '同一组中分母是开花总数。已结果的花以果实代替，因此分母要数上两种图标。'];
  });
  add(1295,'','拖记录阶段查看幼苗顶部，点太阳改变光源所在侧。点茎线叠加前一张记录。',[C('参照',['起始','上一记录'])],(n,k,h)=>{
    const X=m=>180+(k?1:-1)*m*23,Y=m=>53-m*5,
      path=m=>'M180 143Q180 72 '+X(m)+' '+Y(m);
    return [habitat(1295)+tap(1,1-k,sun(k?324:36,43,1.32))+
      tap(2,1-h,dash(180,143,180,16)+p(path(h?Math.max(0,n-1):0),'none',tan,5)+
        p(path(n),'none',pine,6)+lamina(1295,X(n),Y(n),.76,-21)+lamina(1295,X(n),Y(n),.82,195)+
        target(X(n),Y(n),15))+b(0,141,360,15,'#d7ae78',2)+trackR(1295,0,n),
        '第 '+n+' 步，光从'+(k?'右':'左')+'侧来。与'+(h?'前一记录':'起始')+'比较，'+(n?'茎尖向光源一侧弯曲。':'起点竖直。'),
        '橙线为参照，虚线为最初竖直方向。图示采用连续记录来比较茎尖朝向，不给出真实增长速度。'];
  });
  for(const i of [1200,1312])add(i,'','拖完整生长轮数和轮宽，点树干看径向条和同高横切。比较颜色条数与生长轮数。',[C('放大',['轮带','半径'],+(i===1312))],(n,w,h)=>{
    const v=n*w;
    return [habitat(i)+tap(2,1-h,d(93,83,v+8,ochre)+r(n,j=>d(93,83,(n-j)*w+4,ochre)+d(93,83,(n-j-.29)*w+4,sand))+
      d(93,83,4,berry)+l(93,83,93+v,83,navy,2)+
      (h?r(2,j=>l(93+v*j,72,93+v*j,93,navy,2)):r(n,j=>spot(97+(j+.8)*w,83,teal,3))))+
      text(263,29,h?'同高剖面':'沿半径读',151)+r(n,j=>at(186+j*(h?2.35*w:26),51,
        b(0,0,h?2.35*w:24,43,sand,0)+b(h?1.6*w:17,0,h?.75*w:7,43,ochre,0)))+
      tag(264,128,h?'加粗 '+v+' 格':n+' 对深浅带',152)+twin(i,n,w),
      (h?'半径增量':'轮带')+'。'+n+' 个整轮，'+2*n+' 条深浅带，单轮 '+w+' 格，径向加粗 '+v+' 格。',
      '图中的同高度剖面，每年形成一个完整年轮，深浅合计一对。现实中还应检查局部缺轮或不完整轮。'];
  });
  for(const i of [1201,1202])add(i,'','拖同一时间线，点根段切换总长或仅新增段。查找两段一样长的时刻。',[C('对齐',['起点','新生段'],+(i===1202))],(n,k)=>{
    const a=10+n,z=5+2*n;
    return [habitat(i)+by([10,5],(v,j)=>tap(1,1-k,at(83+j*183,0,
      text(0,18,(j?'乙 ':'甲 ')+(v+(j+1)*n)+' mm',105)+
      l(-34,30,-34,144,slate,1)+r(6,u=>l(-40,30+u*22,-29,30+u*22,slate,1))+
      (k?'':l(0,30,0,30+v*4.4,ochre,13))+
      at(0,30+(k?0:v*4.4),l(0,0,0,(j+1)*n*4.4,leaf,10)+
        r(n,j0=>l(0,4.4*j0*(j+1),15,4.4*j0*(j+1)+8,pine,1.4))+
        dash(-22,0,28,0,teal)+spot(0,n*(j+1)*4.4,teal)))))+
      trackR(i,0,n),
      n+' 小时，'+(k?'按新增段对齐。':'按起点对齐。')+'甲 '+a+' 毫米，乙 '+z+' 毫米。增加 '+n+'、'+2*n+' 毫米。',
      '已给记录甲起始 10 毫米、乙起始 5 毫米。比较相同时长内的增加量，不能把总长当作伸长量。'];
  });
  add(1299,'','点叶片换样本，切换标尺、面积格与质量记录。逐项核对配套单位。',[C('对照',['单片','加上另一片'])],(k,n,h)=>{
    const vals=[[9,20,2],[12,26,3]],u=['cm','cm²','g'][n],v=vals[k][n],m=v+(h?vals[1-k][n]:0);
    return [habitat(1299)+tap(0,1-k,lamina(1299,13,65,vals[k][0]/6,-5))+
      tap(2,1-h,n===0?ruler(13,97,vals[k][0]*11,vals[k][0]):
        n===1?r(v,j=>b(16+j%7*15,110+Math.floor(j/7)*12,13,10,teal,1)):
          r(v,j=>block(34+j*45,120,28,26)))+
      (h?lamina(1299,161,140,.69,-56):'')+panel(228,35,123,label(1299,n,1),v+' '+u)+
      (h?chip(288,117,'合计',m+u,126):'')+tabs(0,k,labels(1299),182,3,143)+tabs(1,n,labels(1299,1),182,148,209),
      label(1299,k)+'的'+label(1299,n,1)+'为 '+v+' '+u+'。'+(h?'两片相同指标合计 '+m+' '+u+'。':'只看单片。'),
      '同一片叶可有不同物理量。长度用厘米，面积用平方厘米，质量用克。格块仅表示给定面积记录。'];
  });
  add(1190,'','点叶片两侧对照相同位置，再点上方图层在光照与已有显色记录间切换。',[C('叠图',['单层','左右对照'])],(k,v,h)=>{
    return [frame()+by([0,1],j=>tap(1,j,group(p('M180 19Q38 69 180 153Z',k?j?'#445795':sand:j?grass:slate,pine,2)+
      r(4,n=>l(180,52+n*23,142,51+n*17,k?muted:pine,1.3)),'transform="translate('+(j?360:0)+' 0) scale('+(j?-1:1)+' 1)"')))+
      tap(0,1-k,h?tag(60,46,k?'未检出':'遮挡',94)+tag(300,46,k?'检出':'受光',94):tag(180,16,k?'结果图':'条件图',116))+
      target(v?214:146,87,22)+tabs(0,k,['光照','显色'],178,4,154)+tabs(2,h,['单层','对照'],178,169,188),
      label(1190,v,1)+'，'+(h?'对照':'单层')+(k?v?'检出淀粉。':'未检出淀粉。':v?'受光。':'遮挡。'),
      '仅解读给定档案。假定原有淀粉已减少且其他条件一致，受光区检出淀粉支持光参与淀粉形成。'];
  });
  // Consecutive coordinates in the teaching records are equally spaced.
  const samples=(series,j,idx,center=false)=>{
    const m=Math.min(...series.flat()),M=Math.max(...series.flat()),y=v=>129-94*(v-m)/(M-m||1),w=184/(series[0].length-1),x=u=>26+u*w;
    return graph(26,82,184,62,series[0].length-1)+by(series,(a,v)=>poly(a.map((z,u)=>[x(u),y(z)]),v?orange:teal,v===j?3.5:2)+
      by(a,(z,u)=>spot(x(u),y(z),v?orange:teal,v===j?4.6:3)))+
      (center?dash(26,y(0),211,y(0),slate):'')+l(x(idx),16,x(idx),146,navy,1.5)+target(x(idx),y(series[j][idx]),10);
  };
  for(const [i,series,name,u,why] of [
    [1056,[[4,6,7,9,10],[4,5,5,6,6]],'呼吸强度','格','相对值不表示叶片数量。'],
    [1193,[[20,19.5,19,18.5,18],[20,20,20,20,20]],'氧气占比','%','占比下降是记录，呼吸消耗氧气是结合其他条件提出的解释。'],
    [1211,[[19,20,21,21.5,22],[22,22,22,22.5,23]],'温度','℃','甲升温幅度更大，即便其末温低于乙。温升不能直接当成全部放热量。'],
    [1324,[[30,28,27,25,24],[30,30,29,29,28]],'氧气量','单位','减少量等于起点减去末值，负的变化量表示记录下降。']
  ])add(i,'','沿折线拖动同一时刻的游标，点左右记录比较起点差异，切到变化量。',[C('重点',['甲','乙'])],(n,k,j)=>{
    const data=series.map(a=>a.map(v=>v-(k?a[0]:0))),unit=i===1193&&k?'个百分点':u,values=data.map(a=>fmt(a[n])+unit);
    return [frame()+samples(data,j,n,k)+grip(26+46*n,83,0,46)+by(values,(v,h)=>tap(2,h,panel(228,18+h*73,125,'甲乙'[h]+name,v,h?ochre:jade)))+
      (k?l(228,79,351,79,orange,3):'')+tabs(1,k,['原读数','相对起点'],179),
      '时段 '+n+'，'+(k?'相对起点':'原读数')+'，甲 '+values[0]+'、乙 '+values[1]+'。重点看'+'甲乙'[j]+'，起点 '+series[j][0]+u+'。',
      '曲线按已有模拟数值连线。'+why];
  });
  add(1183,'','拖水量和每克对应的吸热量。点叶片切换焦和千焦刻度。',[C('量程',['焦','千焦'])],(m,q,k)=>{
    return [habitat(1183)+tap(2,1-k,lamina(1183,25,111,2.35,-9)+r(m,j=>spot(35+j%5*28,16+Math.floor(j/5)*15,blue,4))+
      ruler(29,147,302,k?10:50,k?1:5)+bar(29,130,302*q*m/50000,13,teal))+
      panel(202,19,142,'吸热量',fmt(m*q/(k?1000:1))+(k?' 千焦':' 焦'))+
      r(3,j=>arrow(221+40*j,116,221+40*j,111-(q-2190)*.1,orange,3))+twin(1183,m,q),
      m+' × '+q+' = '+m*q+' 焦。当前 '+fmt(m*q/(k?1000:1))+(k?' 千焦。':' 焦。'),
      '每克水汽化的吸热量按题给值计算。汽化吸热，1000 焦 = 1 千焦。'];
  });
  add(1213,'','拖期末刻度穿过期初线，点量杯区分剩余质量与净变化。',[C('基准',['总量','变化'])],(v,h)=>{
    const x=179+(v-52)*23;
    return [plate()+tap(1,1-h,beaker(25,13,72,86,(h?Math.abs(v-52)*10:v*1.3),v<52?sea:teal)+
      panel(143,28,186,h?'净变化':'期末',(h?mag(v-52):v)+' 克'))+
      scaleX(41,134,276,46,58,6)+dash(179,92,179,138)+arrow(179,114,x,114,orange)+grip(x,115,0,23)+text(177,184,'期初 52 克'),
      '期末 '+v+' 克，'+(h?'净变化':'核对')+' '+v+' − 52 = '+fmt(v-52)+' 克。'+(v>52?'净增加。':v<52?'净减少。':'相等。'),
      '只考虑水分质量变化。净值记录收支的差，不能独立还原期间吸收与散失的全部过程。'];
  });
  for(const i of [1214,1468])add(i,'','拖两条干质量记录，点植株与土壤切换到抵消层。',[C('对照',['分列','抵消'],+(i===1468))],(m,n,k)=>{
    return [habitat(i)+tap(2,1-k,sceneTree(59,102,.87+m/870)+b(8,109,103,32,sand,4)+rootNet(59,109,82,29)+
      bar(125,38,m*.217,27,pine)+bar(125,k?38:97,n*.217,27,orange)+
      text(207,27,'植株 +'+m+' g',156)+text(212,145,k?'差额 '+(m-n)+' g':'土壤 −'+n+' g',136)+
      (k?l(125+n*.217,71,125+m*.217,71,jade,4):''))+twin(i,m,n),
      (k?'抵消':'分列')+'。植株增加 '+m+' 克，土壤减少 '+n+' 克，差额 '+(m-n)+' 克。'+(m>n?'土壤减量不足以解释全部增量。':'相等仍不能确定来源。'),
      '这里只比较干质量记录。还需考虑植物从空气等外部获得的物质，质量差不能单独证明具体来源。'];
  });
  for(const [i,focus] of [[924,1],[1057,0],[1198,2]])add(i,'','拖吸收和释放记录，点大气与植物切换收支视角。先调平，再同时增大交换量。',[C('重点',['植物储存','大气','两路平衡'],focus)],(a,z,h)=>{
    const net=a-z;
    return [frame(ice)+bar(0,128,225,33,grass)+tap(2,1,cloud(115,32,1.3)+text(115,37,'CO₂',58))+
      tap(2,0,sceneTree(112,130,1.46))+tap(2,2,
      (a?arrow(62,35,62,119,teal,a*1.3):dash(62,35,62,119))+(z?arrow(172,119,172,35,orange,z*1.3):dash(172,119,172,35))+
      text(35,88,a,42)+text(200,88,z,42))+
      by([net,-net],(m,j)=>at(287,42+71*j,
        text(0,-8,(j?'大气 ':'植株 ')+mag(m),116)+l(-55,14,55,14,muted,3)+
        l(0,14,m*5,14,m>0?teal:coral,7)+(h===j||h===2?target(5*m,14,9):'')))+twin(i,a,z),
      ['植物储存','大气记录','两路平衡'][h]+'。吸收 '+a+'、释放 '+z+' 格，植物净储碳 '+fmt(net)+' 格，大气净变化 '+fmt(-net)+' 格。',
      ['只追踪给定两股通量，净储碳为吸收减释放。','同一时间内，减少释放与增加吸收作用于不同箭头。','收支相等时净变化为零，两股通量各自仍可很大。'][focus]];
  });
  for(const i of [948,1151])add(i,'','拖动记录格，点图在结构与轨迹间切换。再点放大镜检视翅或钩。',[R('局部放大',1,1.5,1.1,'倍',.1)],(k,h,n,q)=>{
    const x=25+32*n,y=k?74:117-13*n,seed=(x0,y0,s)=>at(x0,y0,
      e(0,0,8,12,paint(i,'y'),ochre,1.3)+(k?r(5,j=>at(0,0,p('M0 -10V-19Q6 -26 8 -17','none',ochre,2),1,j*72)):
        p('M3 -8Q27 -31 35 -12Q35 3 7 4Z',lemon,pine)),s);
    return [habitat(i)+tap(1,1-h,(h?k?r(16,j=>l(4+j*13,117,22+j*13,68+j%2*8,ochre,4)):
       r(3,j=>arrow(9,31+j*28,84,15+j*28,sea)):dash(18,125,199,125))+
      (h?poly(ary(n+1,j=>[25+j*32,k?74:117-j*13]),teal,3):'')+
      seed(h?x:92,h?y:73,h?.79:1.8))+
      tap(0,1-k,lens(284,75,60,seed(k?0:-16,3,q)))+
      ruler(25,145,160,5)+grip(x,145,2,32)+tabs(1,h,['外形','记录'],176,217,139),
      label(i,k)+' · 放大 '+q+' 倍。游标 '+n+' 格，'+(h?k?'记录显示附在动物毛上。':'记录显示随风移动。':'只有外形，无法确定实际去向。'),
      '翅状或带钩的形态提示可能的传播途径，判断真实方向与距离需要轨迹记录。'];
  });
  for(const [i,stage] of [[1216,2],[1221,1],[1222,0]])add(i,'','点路径各站看来源。再切到原料与能量，辨别物质和光能的不同作用。',[R('追踪',0,2,stage,'站')],(k,h,n)=>{
    const a=h?['光能','水与 CO₂','有机物']:[['水稻','稻米','米饭'],['牧草','奶牛','牛奶'],['树叶','有机物','木材'],['绿叶','淀粉','浆糊']][k];
    const pic=j=>h?(j===0?sun(0,0,1.34):j===1?waterM(-13,-8,.71)+chemTag(17,10,'CO₂',jade,16):tissueCells(0,0,i)):
      j===0?lamina(i,-33,4,1):k===1?(j===1?e(0,0,26,24,paper,slate)+e(0,11,18,11,rose,ochre)+
        r(2,v=>e(v?26:-26,-17,9,5,ochre)+d(v?11:-11,-7,3,ink)):beaker(-20,-29,40,53,42,ivory)):
      k===2&&j===2?r(3,v=>e(0,14-v*14,31,8,sand,ochre)):r(9,v=>e(-15+v%3*15,-12+Math.floor(v/3)*12,7,5,j===2?paper:gold,ochre));
    return [tissue(i)+habitat(i)+by(a,(s,j)=>tap(2,j,at(59+119*j,66,b(-48,-52,96,133,paper,10,muted)+pic(j)+
      text(0,66,s,89)+(j===n?target(0,0,38):''))))+
      (h?arrow(96,22,262,22,orange):arrow(99,74,135,74))+arrow(218,74,256,74)+tabs(0,k,labels(i),179),
      label(i,k)+'。'+(h?'物质和能量来源':'产品来路')+'，第 '+(n+1)+' 站 '+a[n]+'。'+(h?'原料是水和二氧化碳，光提供能量。':a.join(' → ')+'。'),
      ['水稻用光合作用形成有机物，稻米经加工成为米饭。','奶牛利用牧草中的有机物。食物链中的有机物可追溯至生产者。','木材的有机物和其中的化学能要分别追溯物质原料和光能。','淀粉可以追溯到植物制造的有机物。'][k]];
  });
  for(const i of [1300,1330,1465])add(i,'','点路线的各站打开局部观察。换水面蒸发与有机物路线，看起点和去向。',[R('放大',1,1.45,1.25,'倍',.05)],(n,k,q)=>{
    const path=[[38,137],[85,94],[128,65],[162,61],[176,38]],sugar=[[162,61],[128,65],[96,83],[96,116],[76,138]],
      a=k===2?sugar:path,pos=a[n],name=k===2?['叶肉','叶脉','茎的筛管','根的筛管','根部'][n]:['根毛','茎内导管','叶脉','叶肉','气孔'][n];
    const closeup=k===2||n===1||n===2?
      r(3,j=>at(-21+21*j,0,b(-9,-27,18,54,k===2?sand:ice,4,k===2?ochre:blue,1.2)+
        (k===2?r(4,u=>d(0,-20+12*u,3,ochre)):arrow(0,22,0,-22,blue)))):
      n===0?r(5,j=>p('M-20 '+(-21+10*j)+'q30 0 38 -9','none',ochre,3)):
      n===3?tissueCells(0,0,i,5,.88):r(2,j=>e(j?13:-13,0,9,26,grass,pine,2))+arrow(0,33,0,-31,blue);
    return [tissue(i)+habitat(i)+bar(0,116,208,43,'#ddbb98')+rootNet(87,116,103,38)+
      l(87,116,87,67,pine,15)+lamina(i,89,69,1.57,-6)+
      (k===1?bar(129,127,75,32,sea)+r(3,j=>arrow(142+21*j,127,142+21*j,94,blue)):'')+
      poly(a,k===2?ochre:blue,3)+by(a,([x,y],j)=>tap(0,j,spot(x,y,j===n?orange:k===2?ochre:blue,9)))+
      target(...pos,14)+lens(282,70,58,at(0,0,closeup,q))+tag(281,151,name,121)+tabs(1,k,labels(i,1),180),
      label(i,k,1)+'第 '+(n+1)+' 站 · '+name+'。局部 '+q+' 倍。'+(k===1?'另有水面蒸发。':''),
      [i===1330?'根吸收水，茎中导管输水，叶脉分配水分，部分水经气孔散失。':'水可经导管到达叶脉，叶肉细胞表面水分汽化后可通过气孔散失。',
      '植物蒸腾和水面蒸发都能提供水汽。箭头只表示路径，不能读出份额。','图中有机物从叶经筛管到根，和向上输水的导管分开。'][k]];
  });
  add(1628,'','点三个时期的花和果实，点中要追踪的部位，再拖切面显示内部。',[R('展开剖面',0,100,70,'%')],(n,k,q)=>{
    const names=[['子房壁','胚珠','花瓣'],['幼果果皮','发育中种子','已脱落'],['果皮','种子','已脱落']];
    return [habitat(1628)+r(3,j=>tap(0,j,at(57+118*j,79,b(-52,-61,104,133,j===n?lemon:paper,8)+
      (!j?blossom(0,-17,1.65):'')+l(0,46,0,13,pine,5)+
      e(0,4,19+11*j,24+8*j,paint(1628,j===2?'r':'l'),pine,2)+
      (q?e(0,4,(14+10*j)*q/100,18+8*j,rose,ochre)+r(2,h=>e(0,h?13:-5,(6+2*j)*q/100,6+j*2,ivory,ochre)):'')+
      (j===n?k===2&&!j?target(0,-37,14):k===2?l(-35,-39,38,-39,blood,2,'4 4'):target(k?0:19+10*j,k?13:4,10):'')+
      text(0,61,label(1628,j),86))))+tabs(1,k,labels(1628,1),179,6,207)+rail(2,q,0,100,179,234,101),
      label(1628,n)+'，追踪'+label(1628,k,1)+'，对应'+names[n][k]+'。展开 '+q+'%。',
      '典型被子植物资料，子房壁通常发育为果皮，胚珠发育为种子。花瓣多已凋落，虚线表示不再可见。'];
  });
  add(1936,'','拖下层叶片横移，点上层切换是否遮挡，再看地面投影。',[C('观察',['光线','阴影'])],(x,k,h)=>{
    const n=k?0:12-x;
    return [habitat(1936)+r(24,j=>l(42+12*j,16,42+12*j,!k&&j<12?68:j>=x&&j<x+12?119:149,tan,h?1:3))+
      (h?bar(36,69,k?0:144,52,'#3c513a3f'):'')+tap(1,1-k,k?dash(36,69,180,69):bar(36,63,144,10,pine))+
      bar(36+12*x,112,144,12,grass)+bar(36+12*x,112,n*12,12,slate)+grip(108+12*x,117,0,12)+
      ruler(36,149,288,24,4)+tabs(1,k,['有上层','去掉'],181,5,157)+tabs(2,h,['光线','阴影'],181,171,184),
      (h?'阴影层':'光线层')+'。下层右移 '+x+' 格，受遮挡 '+n+' 格。合计直接受光宽度 '+(k?12:24-n)+' 格。',
      '两片投影各宽 12 格。只计算竖直方向直射光，不计散射，不能由此直接换算光合速率。'];
  });
  add(1967,'','拖阀门分配 20 份水，点下方接头查中断，再点种植槽看两层的分配。',[],(n,k,h)=>{
    const m=k?0:20-n;
    return [habitat(1967)+beaker(13,17,49,126,94)+
      by([n,m],(v,j)=>at(0,44+80*j,
        tap(1,1-k,l(61,0,111,0,blue,6)+l(111,0,146,j&&k?-22:0,slate,6)+spot(111,0,orange))+
        tap(2,1-h,b(146,-17,197,44,paper,6,slate)+bar(149,7,v*9.4,17,sea)+
          (h?text(243,-2,v+' 份',77):r(5,z=>sceneTree(171+36*z,4,.54))))))+
      trackR(1967,0,n),
      (h?'出水比较':'线路')+'。上层 '+n+'，下层 '+m+' 份。'+(k?'下路中断，尚有 '+(20-n)+' 份未送达。':'接通，共 20 份。'),
      '把水箱、两条管线和出水口逐一对应。连通时才按开度分配水量，中断的那一路不能按原份数计入。'];
  });
  // Count individuals and species separately. Empty plots indicate missing
  // sightings in these examples; they cannot prove absence.
  const fauna=(x,y,j,q=1)=>at(x,y,j<2?e(0,2,19,12,j?blue:ochre)+d(12,-8,10,j?sea:tan)+d(14,-10,2.6,ink)+
    p('M21 -11L31 -7L21 -4Z',orange)+p('M4 4Q-10 18 -23 -6Z',j?navy:berry)+l(-2,11,0,20,slate,3):
    j===2?r(2,v=>at(-7+13*v,-15,e(0,0,6,17,paper,slate,2)+e(0,-2,3,9,rose),1,v?10:-10))+
      e(0,3,18,14,paper,slate,2)+d(7,0,3,navy)+d(13,6,2,coral):
      e(0,5,21,15,grass,pine,2)+r(2,v=>d(v?12:-12,-7,7,ivory,pine)+d(v?12:-12,-7,4,ink))+arcDots(0,2,10,30,150,pine),q);
  const faunaNames=['鸟甲','鸟乙','野兔','蛙'];
  add(959,'','拖两组清单的重合数，点动物查找同一物种，再合并名单。',[C('定位',faunaNames,1)],(n,h,k)=>{
    const a=[[0,1],[2-n,3-n]];
    return [frame()+by(a,(v,j)=>at(37,43+j*74,text(0,6,j?'乙组':'甲组',53)+
      by(v,(u,m)=>tap(2,u,at(73+m*87,0,fauna(0,-3,u,.8)+text(0,29,faunaNames[u],72)+
       (u===k?target(0,-3,23):'')+(h&&j&&u<2?l(-23,-21,21,14,blood,3):''))))))+
      tap(1,1-h,r(h?4-n:4,j=>fauna(298,25+j*39,h?j:a.flat()[j],.67)))+
      chartRail(959,n)+tabs(1,h,labels(959,1),178,177,177),
      (h?'合并后 '+(4-n)+' 种。':'每组两种。')+'重复 '+n+' 种，乙新增 '+(2-n)+' 种。'+faunaNames[k]+' 在 '+a.filter(v=>v.includes(k)).length+' 组出现。',
      '对照图例，合并相同物种只算一次。目击了几个个体需要单独记录。'];
  });
  for(const i of [1227,1367])add(i,'','点图例截取到这一条记录，拖种数上限。对照逐个计数和图例去重。',[C('背景',['国家公园','样方'],+(i===1367))],(n,m,h,k)=>{
    return [habitat(i)+(k?r(12,j=>b(14+j%4*58,6+Math.floor(j/4)*49,57,48,paper,1,muted)):
      p('M4 12Q146 5 202 26Q248 77 221 143Q48 180 4 93Z',grass)+sceneTree(258,136,1.13))+
      r(n,j=>tap(0,j+1,at(43+j%4*58,33+Math.floor(j/4)*49,fauna(0,0,j%m,.62)+
      (h&&j<m||!h?target(1,-1,20):''))))+
      tap(2,1-h,r(Math.min(m,n),j=>fauna(311,23+j*39,j,.66)))+twin(i,n,m),
      (k?'样方':'公园')+'中的记录 '+n+' 个，种数上限 '+m+'，实际 '+Math.min(n,m)+' 种。当前按'+label(i,h,2)+'计数。',
      '同一图例的每个符号代表一个个体。物种丰富度比较还要保证范围、方法和调查投入可比。'];
  });
  for(const [i,focus,why] of [
    [958,0,'分布范围小，不代表局部数量少。判断受威胁程度还缺趋势等证据。'],
    [967,1,'总个体记录数等于各格之和，分布变广时总数不一定增加。'],
    [984,2,'未标记的格只表示没有记录，不能认定不存在。'],
    [1164,3,'不同调查的面积、时间及观测投入可比时才可比较目击数。'],
    [1233,0,'用有记录的格数描述分布范围，不能用某一格的数量替代。'],
    [1339,2,'一次生境地图与种群数量变化是两种证据，趋势需要可比的连续记录。'],
    [1348,3,'出现格少、局部密度低、长期减少是三种不同判断。']
  ])add(i,'','点地图格改变出现范围。拖每格个数，再切换汇总层，注意平均数的分母。',
    [C('指标',['出现范围','总数','未记录格','全区平均'],focus)],(n,m,h)=>{
      const values=[n+' / 8',n*m,(8-n)+' 格',fmt(n*m/8,2)],cap=['出现','合计','未记录','全区平均'];
      return [habitat(i)+r(8,j=>tap(0,j+1,at(36+j%4*53,43+69*Math.floor(j/4),
        b(-25,-32,50,64,j<n?grass:paper,5,muted)+
        (j<n?r(m,v=>fauna(-11+22*(v%2),-16+v%3*17,i%4,.3)):'')+
        ((j<n&&h===0)||(j>=n&&h===2)?b(-22,-29,44,58,'none',5,ochre,2):''))))+
        tap(2,(h+1)%4,panel(235,18,114,cap[h],values[h])+r(8,j=>bar(238+j*14,143-(j<n?m*9:1),11,j<n?m*9:1,teal))+
          (h===3?dash(233,143-9*n*m/8,350,143-9*n*m/8,blood):h===1?l(234,148,346,148,navy,3):''))+
        twin(i,n,m),cap[h]+' '+values[h]+'。出现 '+n+' 格，每个出现格 '+m+' 个。共 '+n*m+' 个，八格平均 '+fmt(n*m/8,2)+' 个。',
        why+' 示例各格等大，出现格内记录数相同。'];
    });
  for(const i of [977,1028,1313])add(i,'','点水道切换连通，再拖单个体的记录进度。叠加路线，找首次到达对侧的证据。',[C('证据',['仅定位','经过点'],+(i!==1313))],(k,n,h)=>{
    const X=j=>66+(k?38:4)*j,Y=j=>78+sin(90*j)*7;
    return [habitat(i)+bar(136,0,87,157,sea)+r(2,j=>e(69+j*222,77,62,68,grass)+sceneTree(62+j*225,50,.73))+
      tap(0,1-k,k?b(91,60,180,38,grass,4,pine):b(111,66,139,28,'#ffffff22',3))+
      tap(2,1-h,(h?dash(66,78,X(n),Y(n))+r(n+1,j=>spot(X(j),Y(j),navy,4)):'')+
        (i===977?at(X(n),Y(n),e(0,0,19,12,slate)+d(11,-4,10,muted)+p('M19 -4Q24 17 30 6','none',slate,5)+d(14,-4,2,ink)):fauna(X(n),Y(n),i===1028?2:0,.78))+
        target(X(n),Y(n),21))+trackR(i,1,n),
      label(i,k)+'，第 '+n+' 次，'+(h?'叠加经过点。':'只看定位。')+(k&&n>=5?'本次已到对侧。':'还没有完整穿越证据。'),
      '摘取个体记录。连通不代表一定迁移，一次通过也不能判断整个区域种群的变化趋势。'];
  });
  add(1011,'','点生物选择起点，再点下方终点。点箭头核对能量传递方向。',[R('标记位置',0,100,40,'%')],(a,z,k,h)=>{
    const x=j=>56+124*j,u=k?z:a,v=k?a:z;
    return [habitat(1011)+r(3,j=>tap(0,j,at(x(j),60,
      j===2?fauna(0,0,3,1.46):j?e(0,0,31,11,grass,pine)+d(22,-8,10,leaf)+d(25,-10,3,navy)+
        poly([[-25,16],[-5,-6],[6,18]],pine,3):r(5,m=>lamina(1011,0,19,.76,-132+22*m))+
      text(0,49,label(1011,j),78)+(a===j?target(0,-3,40):''))))+
      tap(2,1-k,arrow(x(u),123,x(v),123,u+1===v?teal:blood,4)+
        spot(x(u)*(1-h/100)+x(v)*h/100,123,orange,8))+
      tabs(1,z,labels(1011),152)+rail(3,h,0,100,186,45,270),
      (k?'反向':'正向')+'，'+label(1011,u)+' → '+label(1011,v)+'，标记 '+h+'%。'+(v===u+1?'符合记录。':'没有这条直接取食记录。'),
      '题设蝗虫吃草，蛙吃蝗虫。箭头由被取食者指向取食者，表示物质和能量的传递。'];
  });
  for(const [i,focus] of [[1314,1],[1349,0],[1458,2]])add(i,'','点格子设置甲出现的格数，拖每格覆盖份额。分清总面积、出现格数与覆盖比例。',[C('比较',['格数','面积','范围'],focus)],(a,n,h)=>{
    return [habitat(i)+by([[a,n],[6,2]],([m,q],j)=>at(18+176*j,14,
      r(12,u=>at(u%4*39,Math.floor(u/4)*36,
        tap(j?2:0,j?(h+1)%3:u+1,b(0,0,36,33,paper,2,muted)+
          (u<m?r(q,v=>b(v%2*17+1,Math.floor(v/2)*15+1,16,15,i===1349?leaf:pine,1)):'')+
          (h===0&&u<m?target(18,16,10):''))))+
      (h===1?bar(0,110,m*q*3,7,leaf):h===2?b(-3,-3,159,111,'none',2,ochre,2):'')+
      text(74,138,(j?'乙 ':'甲 ')+[m+' 格',fmt(m*q/4)+' 格面积',fmt(m*q*100/48,2)+'%'][h],136)))+twin(i,a,n),
      ['出现','面积','全区'][h]+'。甲 '+a+' 格，每格占 '+n+'/4，覆盖 '+fmt(a*n/4)+' 格，占 '+fmt(a*n/48*100,2)+'%。乙占 25%。',
      ['出现的格数多不一定实际覆盖面积更大。','若为两个时期的记录，应比较相同区域内的覆盖率。','两图都取 12 个等大格子，记录范围和单位必须相同。'][focus]];
  });
  for(const [i,mode,hint] of [[944,2,'比较遮阴需查看同一地点不同季节的树冠投影。'],[945,2,'同一校园方案中，遮阴、径流和泥沙是不同指标。'],
    [953,1,'在相同降雨量下，对照草地、林地的泥沙记录。'],[1182,0,'降水只有一部分成为径流，另一部分暂时滞留。'],
    [1361,1,'泥沙指数只表示课堂比较，不能代替当地坡面的实测。'],[1471,0,'比较前要核对前期雨量、面积和地形等条件。']])
    add(i,'','拖雨量，点坡面选裸地、草地或林地。点右侧读数切换蓄水、泥沙与树荫。',
      [C('查看',['蓄水','泥沙','树荫'],mode)],(k,n,h,f)=>{
      const a=n*[.2,.45,.65][k],z=n-a,soil=z*[.6,.3,.12][k],shade=k===2?h?13:74:0,
        value=[a,soil,shade][f];
      return [frame(ice)+tap(0,(k+1)%3,p('M0 68L221 132V161H0Z',k?grass:'#d9b17e')+
        (k===2?r(4,j=>sceneTree(22+j*45,73+j*13,h?.44:.95)):
          k===1?r(14,j=>l(10+j*14,71+4.1*j,15+j*14,60+4.1*j,pine,3)):'')+
        r(n/5,j=>l(8+j%10*20,5+19*Math.floor(j/10),4+j%10*20,16+19*Math.floor(j/10),blue,2))+
        (n?arrow(11,88,183,139,blue,1+z*.09):'')+
        (f===2?bar(6,149,shade*2,10,navy):f===1?r(Math.round(soil),j=>d(166+(j*17)%59,150-j%4*4,2.1,ochre)):
          r(Math.floor(a),j=>d(13+j%15*9,150-Math.floor(j/15)*7,2.2,blue))))+
        tap(3,(f+1)%3,panel(224,9,129,['滞留','泥沙指数','树荫'][f],fmt(value)+(f===2?'%':''))+
          chip(288,89,'径流',fmt(z),122)+bar(231,116,112,11,muted)+bar(231,116,n*1.12,11,blue)+bar(231,116,a*1.12,11,teal)+
          l(230,136+f*6,344,136+f*6,ochre,2))+
        chartRail(i,n,180,24,142,1)+tabs(2,h,labels(i,2),180,182,173),
        label(i,k)+'，'+label(i,h,2)+'。雨量 '+n+' 格，径流 '+fmt(z)+' 格，滞留 '+fmt(a)+' 格。泥沙指数 '+fmt(soil)+'，树荫 '+shade+'%。关注'+['蓄水','泥沙','树荫'][f]+'。',
        hint+' 等面积坡地模拟滞留 20%、45%、65%。季节只影响示例树荫。'];
    });
  add(1655,'','拖终点，点折线选择从第一点还是前一个点起算。再换观察重点。',[C('观察',['鸟种数','调查区'])],(n,k,h)=>{
    const data=[6,7,9,10,12],j=k?0:n-2;
    return [habitat(1655)+tap(1,1-k,samples([data],0,n-1)+l(26+j*46,139,26+(n-1)*46,139,ochre,5))+
      tap(2,1-h,(h?e(282,73,57,51,sea)+sceneTree(263,70,.8)+fauna(309,76,0,.8):
        r(data[n-1],v=>fauna(244+v%4*31,39+38*Math.floor(v/4),v%2,.48))))+
      text(286,149,'记录 '+data[n-1]+' 种',121)+trackR(1655,0,n),
      '第 '+(j+1)+' 至 '+n+' 点，'+data[j]+' → '+data[n-1]+'，净增加 '+(data[n-1]-data[j])+' 种。查看'+(h?'调查区。':'记录种数。'),
      '图标每个记一种，图案不代表实际物种。连续的同月资料还要核对调查范围及生境，不能仅据数字增多断定保护措施的因果效果。'];
  });
  for(const [i,sites,hint] of [[1064,['棚内','棚外'],'内外有差异是读数结果，原因需要光照和通风等资料。'],
    [1082,['草地','树荫'],'沿同一时刻的竖线读数，差值会随时刻变化。'],
    [1108,['草地','树荫'],'相同时刻比较，正午和傍晚不能互相替代。'],
    [1158,['树荫','裸地'],'两地点的温度和相对湿度应分栏，记录时刻、单位和地点。'],
    [1223,['树荫','裸地'],'判断植被的作用，还需核查两地除植被外的差异。']
  ])add(i,'','沿图拖动时刻，点右侧切换地点。对齐同一竖线再比较温差或相对湿度差。',
    [C('位置',sites,+(i===1108||i===1223))],(n,k,h)=>{
    const series=k?[[78,71,65,60,63,72],[72,62,54,51,54,62]]:[[19,22,25,28,26,21],[19,24,30,32,28,22]],
      idx=(n-8)/2,[a,z]=series.map(s=>s[idx]),u=k?'%':'℃';
    return [frame()+samples(series,h,idx)+grip(26+36.8*idx,83,0,18.4)+
      by(sites,(name,j)=>tap(2,j,at(236,44+73*j,b(-9,-33,126,65,j===h?lemon:paper,9)+
        bar(-1,12,46,9,name==='裸地'?sand:grass)+
        (name==='棚内'?p('M0 12V-8L21 -26L44 -8V12Z',ice,blue,2):
          name==='树荫'?sceneTree(22,12,.79):name==='草地'?r(5,v=>l(9*v,11,9*v+4,0,pine,2)):sun(18,-9,.68))+
        text(81,-8,name,56)+text(81,15,series[j][idx]+u,59,j?ochre:jade))))+
      text(74,180,n+' 时',104)+tabs(1,k,labels(i,1),178,138,216),
      n+' 时，'+sites[0]+' '+a+u+'、'+sites[1]+' '+z+u+'。相差 '+Math.abs(a-z)+(k?' 个百分点':' ℃')+'。突出'+sites[h]+'。',
      '课堂模拟记录。'+hint];
  });
  add(1087,'','点山坡的两个地点，切换同一地点的不同时相，再点记录栏固定空间或时间。',[C('对照',['同一时期','同一地点'])],(k,n,h)=>{
    const X=j=>j?175:68,Y=j=>j?54:121;
    return [frame(ice)+p('M0 130L83 115L163 44L199 20L246 150L0 150Z',grass)+
      r(2,j=>tap(0,j,sceneTree(X(j),Y(j),.45+n*.2)+
        (j===k?target(X(j),Y(j)-12,23):'')))+
      tap(2,1-h,h?r(3,j=>sceneTree(283,37+j*49,.42+j*.17)+(j===n?target(283,26+j*49,19):'')):
        r(2,j=>sceneTree(281,56+j*71,.45+n*.2)+text(325,48+j*71,label(1087,j),43)))+
      tabs(1,n,labels(1087,1),179),label(1087,k)+' · '+label(1087,n,1)+'，'+(h?'同地比较三个时期。':'同时比较两个地点。'),
      '示意图用树冠大小区分不同时相。在空间上换地点，和留在原地观察时间变化是不同的比较。'];
  });
  // Illustrative label arithmetic. The numbers do not specify diets.
  for(const [i,name,val,u] of [[898,'蛋白质',8,'克'],[904,'维生素 C',24,'毫克'],[905,'奶样蛋白质',3,'克'],
    [910,'能量',16,'千焦'],[919,'谷物糖类',70,'克'],[1017,'标签蛋白质',8,'克']])
    add(i,'','拖样品量，点基准和样品图对齐份量比。切到刻度层读取每格换算。',[C('刻度',['连续','分份'])],(n,k,h)=>{
    const per=i===910?1:100,step=per===1?1:25,z=n/per;
    return [frame()+by([per,n],(m,j)=>tap(2,1-h,at(13,39+67*j,
      text(27,5,j?'样品':'基准',51)+
      (h?r(m/step,v=>bar(59+v*17,-15,15,31,j?teal:blue)):bar(59,-15,m/step*17,31,j?teal:blue))+
      text(284,5,k?fmt(m/per)+' 倍':fmt(m/per*val)+' '+u,91))))+
      (k?dash(72+17*per/step,16,72+17*per/step,134,ochre):ruler(72,135,170,10))+
      chartRail(i,n,180,23,125)+tabs(1,k,labels(i,1),180,168,188),
      name+'。每 '+per+' 克含 '+val+u+'，样品 '+n+' 克。'+(k?'份量比 '+fmt(z)+' 倍。':'含量 '+fmt(val*z)+u+'。')+(h?'每格 '+step+' 克。':'连续标尺。'),
      '标签换算只改变样品质量，不改变每份基准值。'+name+'的单位是'+u+'，图中采用模拟记录。'];
  });
  add(899,'','点午餐盘改变份数，再按同一个成分列把每日记录合并。',[C('统计',['分餐','累计'])],(n,k,h)=>{
    const a=k?11:45,z=k?13:60,scale=k?5:1.18;
    return [frame()+r(4,j=>tap(0,j,at(54+j*83,44,d(0,0,31,paper,muted,2)+
      (j<=n?r(j?8:6,v=>spot(13*cos(v*45),13*sin(v*45),k?coral:tan,5)):dash(-19,0,19,0))+
      text(0,52,j?'午 '+j:'早餐',64))))+
      tap(2,1-h,bar(34,109,a*scale,18,blue)+r(n,j=>bar(34+(j*z+(h?a:0))*scale,h?109:134,z*scale-1,18,teal)))+
      tabs(1,k,labels(899,1),179,5,182)+tag(275,179,(a+n*z)+' 克',128),
      label(899,k,1)+'，午餐 '+n+' 份。'+a+' 克 + '+n*z+' 克 = '+(a+n*z)+' 克。'+(h?'累计':'分餐')+'显示。',
      '第一个盘是早餐，点它表示午餐零份。两餐按同一种成分相加。盘子示意份数，质量读下方色带。'];
  });
  for(const [i,records,units] of [[908,[[12,75,6],[26,55,10],[4,89,3]],['克','克','克']],[1019,[[82,71,390],[75,85,211]],['%','克','千焦']]])
    add(i,'','点表头，再切换样品行，点柱形对比同一列。注意纵向比较时单位是否相同。',[C('对照',['当前行','同列'])],(a,z,k)=>{
      const max=Math.max(...records.map(s=>s[z]));
      return [plate()+tabs(1,z,labels(i,1),23,70,277)+by(records,(s,j)=>tap(0,j,at(8,59+j*37,
       tag(28,0,label(i,j),48,j===a?jade:slate)+by(s,(v,m)=>at(108+93*m,0,b(-43,-16,86,32,m===z&&j===a?sand:paper,4)+
        (m===z&&(k||j===a)?bar(-39,9,78*v/max,5,blue):'')+text(0,3,v,78))))))+
        tap(2,1-k,tag(180,179,label(i,a)+' · '+label(i,z,1)+' '+records[a][z]+units[z],247)+
          (k?l(73,195,295,195,ochre,2):'')),
        label(i,a)+'的'+label(i,z,1)+'为 '+records[a][z]+units[z]+'。'+(k?'同列对照。':'只看本行。'),
        '横向核对成分与单位，纵向比较同一栏的记录。蓝线表示相对该列最大记录的比例。'];
    });
  add(965,'','拖乙记录的天数，用等分条核对每日平均。点下方切换克和千克。',[C('单位',['克','千克'])],(n,k,h)=>{
    const s=v=>h?fmt(v/1000,4)+' 千克':fmt(v,2)+' 克';
    return [frame()+tap(1,1-k,by([200,600],(m,j)=>at(25,35+j*73,
      text(38,6,j?'乙':'甲',54)+r(j&&!k?n:1,v=>bar(80+v*m*.34/n,-16,j?m*.34/n-1:m*.34,31,j?jade:blue))+
      text(168,40,s(j&&k?m/n:m),145))))+
      (h?ruler(105,86,204,6):dash(173,13,173,124,ochre))+
      chartRail(965,n,178,19,129)+tabs(2,h,['克','千克'],178,172,181),
      '乙 '+n+' 天共 '+s(600)+'，平均每天 '+s(600/n)+'。按'+label(965,k,1)+'比较。'+(n===3?'两者日均相同。':n>3?'乙日均低于甲。':'乙日均高于甲。'),
      '甲为 1 天 200 克，乙总计 0.6 千克即 600 克。日均量必须按各记录的天数换算。'];
  });
  add(1892,'','拖次数和时长，点图切换整段记录和每分钟平均次数。',[C('观察',['次数','时间轴'])],(n,z,k,h)=>{
    const f=n/z;
    return [frame()+tap(2,1-k,graph(25,77,309,62)+r(z+1,j=>l(25+j*309/z,21,25+j*309/z,134,j?slate:blue,1.7))+
      r(n,j=>at(25+309*(j+.5)/n,h?81:49+16*(j%4),k&&j>=f?d(0,0,2.3,muted):l(0,-12,0,12,teal,3)))+
      (k?b(25,22,309/z,111,'none',2,ochre,2):''))+
      text(180,155,k?fmt(f)+' 次/分':n+' 次 · '+z+' 分钟')+twin(1892,n,z),
      n+' 次 ÷ '+z+' 分钟 = '+fmt(f)+' 次/分。'+(k?'一分钟均值。':'原始计数。')+(h?'时间轴':'次数分行')+'示意。',
      '次数均匀排列仅便于理解换算，不表示实际呼吸节律。呼吸频率是次数除以时间，不能当成以升或毫升表示的体积。'];
  });
  add(1961,'','上下拖底膜，点瓶壁切换密封情况。点放大镜对比原位和当前气球。',[C('参照',['气流','原位大小'])],(n,k,h)=>{
    const v=k?0:n,y=146+8*n,r0=25+v*2.9;
    return [tissue(1961)+tap(1,1-k,p('M88 27H66L32 60V146H192V60L155 27H136','none',navy,4)+
      (k?l(32,84,32,112,'#f6f3ee',8)+(n?arrow(n<0?59:9,98,n<0?8:59,98,blue,3):''):'')+
      bar(79,23,65,10,slate)+bar(106,4,12,90-r0*1.11,muted)+
      e(112,91,r0,r0*1.11,paint(1961,'p'),berry,2))+
      p('M32 146Q112 '+(146+16*n)+' 192 146','none',teal,5)+grip(112,y,0,8,true)+
      tap(2,1-h,lens(278,81,63,e(0,0,r0*1.2,r0*1.3,paint(1961,'p'),berry,2)+
        (h?e(0,0,30,32.5,'none',navy,2):v?arrow(0,v>0?-53:-11,0,v>0?-11:-53,blue,3):dash(-23,0,23,0))))+
      tabs(1,k,labels(1961,1),180,205,150),
      '从原位起，底膜位移 '+fmt(n)+' 格，'+label(1961,k,1)+'。'+(k?'假设侧孔充分通气，气球大小不随底膜明显改变。':!n?'保持基准大小。':n>0?'瓶内空间增大，气体进入气球。':'瓶内空间减小，气体排出气球。')+
        (h?'对照原位轮廓。':'观察气流。'),
      '教学模型中气球通过管与外界相通，底膜表示膈的运动。气球大小定性表示变化，模型不展示氧气进入血液。'];
  });
  add(881,'','拖人数，点图切换样本量。把两组读数换成同样长的百分尺。',[C('标记',['人数','比例'])],(n,k,h)=>{
    const m=k?40:20,v=n*100/m;
    return [frame()+tap(1,1-k,r(m,j=>at(25+34*(j%10),21+29*Math.floor(j/10),
      d(0,-5,5,j<n?teal:muted)+b(-8,1,16,11,j<n?jade:muted,6))))+
      tap(2,1-h,bar(25,136,310,15,paper)+bar(25,136,310*n/(h?m:40),15,teal)+ruler(25,153,310,h?10:40,h?1:5))+
      chartRail(881,n,182,22,169)+tag(274,182,h?v+'%':n+' / '+m,119),
      '分子 '+n+' 人，分母 '+m+' 人，比例 '+v+'%。'+(h?'百分尺。':'人数尺上限 40 人。'),
      '模拟调查仅说明该组样本的比例。分子相同而分母不同，百分比可能不同，不宜外推到其他群体。'];
  });
  return labs;
})();
