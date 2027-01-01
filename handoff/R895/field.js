// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const field895Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,person,tree}=projectLabKit('field895');
  const presets=[
    [R("计入份数",2,20,10,"份",2),R("累计量",3,12,6,"m",0.6)],
    [R("计入份数",2,100,50,"份",2),R("累计量",2.5,10,5,"mm",0.5)],
    [R("计入份数",2,40,20,"份",2),R("累计量",6.5,26,13,"m",1.3)],
    [R("计入份数",2,160,80,"份",2),R("累计量",4,16,8,"mm",0.8)],
    [R("计入份数",2,20,10,"份",2),R("累计量",8,32,16,"s",1.6)],
    [R("计入份数",2,80,40,"份",2),R("累计量",16,64,32,"g",3.2)],
    [R("计入份数",2,20,10,"份",2),R("累计量",6,24,12,"s",1.2)],
    [R("左端",0,15,1.2,"cm",0.01),R("右端",15,30,25.8,"cm",0.01)],
    [R("左端",0,2.5,0,"cm",0.01),R("右端",2.5,5,2.7,"cm",0.01)],
    [R("左端",0,2.5,0,"cm",0.01),R("右端",2.5,5,4,"cm",0.01)],
    [R("左端",0,5,2,"cm",0.01),R("右端",5,10,7,"cm",0.01)],
    [R("块长",1,6,3,"cm"),R("数量",1,16,8,"块"),C("标注",["原量","计算值"],0)],
    [R("图片长度",1,48,24,"mm"),R("放大倍数",1,8,4,"倍"),C("标注",["原量","计算值"],0)],
    [R("指针格数",0,10,3,"格"),C("细分",["原始","每格再平分"],0)],
    [R("指针格数",0,5,4,"格"),C("细分",["原始","每格再平分"],0)],
    [R("指针格数",0,5,3,"格"),C("细分",["原始","每格再平分"],0)],
    [R("指针格数",0,10,6,"格"),C("细分",["原始","每格再平分"],0)],
    [R("第三次偏移",-0.5,0.5,0,"g",0.1),C("计算",["三次均值","仅前两次"],0)],
    [R("第三次偏移",-0.5,0.5,0,"cm",0.1),C("计算",["三次均值","仅前两次"],0)],
    [R("第三次偏移",-0.05,0.05,0,"cm",0.01),C("计算",["三次均值","仅前两次"],0)],
    [R("第三次偏移",-2,2,0,"格",0.4),C("计算",["三次均值","仅前两次"],0)],
    [R("第三次偏移",-1,1,0,"格",0.2),C("计算",["三次均值","仅前两次"],0)],
    [R("第三次偏移",-2,2,0,"秒",0.4),C("计算",["三次均值","仅前两次"],0)],
    [R("初始总质量",158,316,158,"g"),R("剩余总质量",0,158,103,"g")],
    [R("初始总质量",0.17,0.34,0.17,"kg",0.01),R("剩余总质量",0,0.17,0.12,"kg",0.01)],
    [R("初始总质量",286,572,286,"g"),R("剩余总质量",0,286,278,"g")],
    [R("初始总质量",145,290,145,"g"),R("剩余总质量",0,145,49,"g")],
    [R("游码",0,5,2.5,"g",0.1),C("托盘",["左物右码","左码右物"],0)],
    [R("游码",0,5,1,"g",0.5),R("平衡偏置",-2,2,-1,"格")],
    [R("游码",0,5,2,"g",0.5),R("平衡偏置",-2,2,-1,"格")],
    [R("初始水量",10,80,70,"mL"),R("物体体积",5,40,18,"cm³"),R("浸入比例",0,100,100,"%")],
    [R("初始水量",10,80,52,"mL"),R("物体体积",5,40,21,"cm³"),R("浸入比例",0,100,100,"%")],
    [R("初始水量",10,80,48,"mL"),R("物体体积",5,40,15,"cm³"),R("浸入比例",0,100,100,"%")],
    [R("质量",24,72,48,"g",4.8),R("体积",8,24,16,"cm³",1.6),C("取样",["全部","均匀减半"],0)],
    [R("质量",60,180,120,"g",12),R("体积",100,300,200,"cm³",20),C("取样",["全部","均匀减半"],0)],
    [R("体积",0.01,0.05,0.02,"m³",0.001),R("选取密度",2400,2600,2500,"kg/m³",10)],
    [R("截面积",50,200,100,"cm²",10),R("体积",0.1,0.4,0.2,"cm³",0.02)],
    [R("截面积",0.1,0.4,0.2,"cm²",0.02),R("体积",0.06,0.24,0.12,"cm³",0.012)],
    [R("截面积",100,400,200,"cm²",20),R("体积",0.05,0.2,0.1,"cm³",0.01)],
    [R("截面积",1.5,6,3,"mm²",0.3),R("体积",1200,4800,2400,"mm³",240)],
    [R("截面积",0.25,1,0.5,"cm²",0.05),R("体积",0.025,0.1,0.05,"cm³",0.005)],
    [R("体积",15,60,30,"cm³",3),R("复测体积",15,60,45,"cm³",3)],
    [R("体积",5,20,10,"cm³"),R("复测体积",5,20,15,"cm³")],
    [R("体积",2.5,10,5,"L",0.5),R("复测体积",2.5,10,7.5,"L",0.5)],
    [R("质量",0.2,4,0.4,"kg",0.2),C("重力系数",["地球 9.8","月面 1.6","地球估算 10"],0)],
    [R("质量",0.2,4,1,"kg",0.2),C("重力系数",["地球 9.8","月面 1.6","地球估算 10"],1)],
    [R("质量",0.2,4,2,"kg",0.2),C("重力系数",["地球 9.8","月面 1.6","地球估算 10"],2)],
    [R("质量",0.2,4,2,"kg",0.2),C("重力系数",["地球 9.8","月面 1.6","地球估算 10"],0)],
    [C("速度",["上升","最高点","下落"],0),R("质量",1,5,2,"kg")],
    [C("速度",["上升","最高点","下落"],1),R("质量",1,5,2,"kg")],
    [C("速度",["上升","最高点","下落"],2),R("质量",1,5,2,"kg")],
    [R("倾角",-30,30,22,"°"),C("标记",["悬线","表面法线","两者"],2)],
    [R("倾角",-30,30,5,"°"),C("标记",["悬线","表面法线","两者"],2)],
    [R("倾角",0,45,24,"°"),R("乙重心高度",3,9,7,"格")],
    [C("第一悬点",["左孔","右孔"],0),C("第二悬点",["未悬挂","左孔","右孔"],0)],
    [R("甲高度",0,2.4,0.5,"m",0.1),R("乙高度",0,2.4,1.2,"m",0.1),R("零面",0,2.4,0.3,"m",0.1)],
    [R("甲高度",0,4,1,"m",0.1),R("乙高度",0,4,2,"m",0.1),R("零面",0,4,0,"m",0.1)],
    [R("甲高度",0,60,0,"m"),R("乙高度",0,60,30,"m"),R("零面",0,60,30,"m")],
    [R("初动能",0,10,5,"J"),R("碰撞损失",0,100,40,"%")],
    [R("质量",1,4,2,"kg"),R("速度",0,5,2,"m/s"),R("阻力",1,5,2,"N")],
    [R("相对原长",-6,6,-2,"cm"),C("观察",["保持","恢复到原长"],0)],
    [R("相对原长",-6,6,-3,"cm"),C("观察",["保持","恢复到原长"],0)],
    [R("相对原长",-6,6,4,"cm"),C("观察",["保持","恢复到原长"],0)],
    [R("下陷",0,8,4,"cm"),C("观察",["球受力","网受力","两者"],0)],
    [R("下陷",0,8,4,"cm"),C("观察",["球受力","网受力","两者"],2)],
    [R("每端力",0,6,2,"N"),C("观察对象",["整个弹簧","右端拉环"],0)],
    [R("配重",0,45,15,"N"),R("补偿上限",0,15,12,"N")],
    [R("轮半径",6,18,15,"cm"),R("轴半径",1,6,3,"cm")],
    [R("进度",0,100,50,"%")],
    [R("进度",0,100,30,"%")],
    [R("进度",0,100,0,"%")],
    [C("状态",["原状","加载","卸载"],2),R("峰值形变",2,12,8,"mm"),C("样件",["可恢复","部分恢复"],0)],
    [C("状态",["原状","加载","卸载"],2),R("峰值形变",2,12,8,"mm"),C("样件",["可恢复","部分恢复"],1)],
    [R("物体密度",600,1300,900,"kg/m³",50),R("液体密度",800,1400,1200,"kg/m³",50),C("观察",["完全浸没释放","平衡判断"],1)],
    [R("物体密度",600,1300,1000,"kg/m³",50),R("液体密度",800,1400,1200,"kg/m³",50),C("观察",["完全浸没释放","平衡判断"],0)],
    [R("水中读数",0,3.2,2,"N",0.1),R("排水重量",0,3.2,1,"N",0.1)],
    [R("深度",0,30,12,"cm"),R("密度",800,1300,1000,"kg/m³",50),C("薄膜朝向",["左","上","右"],0)],
    [R("内压",0,100,0,"kPa"),R("投影面积",1,10,2,"cm²")],
    [R("内压",0,100,20,"kPa"),R("投影面积",1,10,2,"cm²")],
    [R("压力",1,80,40,"N"),R("承重面积",1,400,200,"cm²"),C("标注",["原量","计算值"],0)],
    [R("液柱长",75,150,80,"cm")],
    [R("右侧截面积比",1,3,2,"倍"),R("趋稳进度",0,100,20,"%")],
    [C("闸室连通",["都不通","低池","高池"],1),R("初始水位",0,30,18,"cm"),R("趋稳进度",0,100,100,"%")],
    [C("闸室连通",["都不通","低池","高池"],2),R("初始水位",0,13,8,"m"),R("趋稳进度",0,100,100,"%")],
    [R("总压力",0,40,20,"N"),R("面积",1,8,2,"m²")],
    [R("杯面减管内",0,1.8,0.8,"kPa",0.1)],
    [C("运动",["向右","向左"],0),C("磁场",["向纸内","向纸外"],0)],
    [R("磁扣距离",1,6,2,"格"),C("附近磁扣",["保留","移走"],0)],
    [C("状态",["磁体靠近","保持静止","同向同速","磁体远离"],0),R("观察进度",0,10,4,"格")],
    [C("第二次",["断电","通电"],1),C("针的位置",["保持不变","移到远处"],0)],
    [C("瞬时运动",["向右","向上","向下","向左"],0),C("回路",["闭合","断开"],0)],
    [R("甲示数",-6,6,-4,"μA"),R("乙示数",-6,6,3,"μA")],
    [C("电流",["保持","反向"],0),C("磁场",["保持","反向"],0),R("力的大小",1,6,3,"mN")],
    [C("甲受力",["向左","向上"],0),C("乙与甲相比",["电流反向","磁场反向","二者反向"],0)],
    [C("观察端",["左端","右端"],0),C("左端所见",["逆时针","顺时针"],0)],
    [R("结束正峰编号",2,5,5),R("峰间距",0.4,0.8,0.5,"s",0.1)],
    [C("控制开关",["断开","闭合"],1),C("触点",["常开","常闭"],0),C("负载电源",["可用","无输出"],0)],
    [R("底盘转角",-90,90,0,"°"),C("测点",["基准","甲","乙"],1)],
    [R("带电程度",0,5,3,"格"),R("距离",1,4,1,"格")],
    [R("带电程度",0,5,3,"格"),R("距离",1,4,2,"格")],
    [R("元件电阻",250,1750,750,"Ω",50),C("表面单位",["kΩ","Ω"],0)],
    [C("测量对象",["通过灯的电流","灯两端电压"],0),R("模拟电源",1,6,3,"V")],
    [R("偏过格数",0,30,19,"格"),C("使用接点",["3 V","15 V"],0)],
    [C("量程",["0.6 A","3 A"],0),R("正偏格数",0,30,12,"格"),C("记录状态",["正偏","反偏示意"],0)],
    [R("L₁ 电流",100,700,300,"mA",50),C("突出显示",["汇合后","第一支路","第二支路"],0)],
    [R("从零偏过",0,30,11,"格"),C("满刻度",["0.6 A","3 A"],1)],
    [R("共同基准",0,4,2,"格"),R("甲比乙高",0,4,3,"格")],
    [R("指针格数",0,30,18,"格")],
    [R("起点偏移",0,4,2,"格"),R("测量记录",5,30,16,"格")],
    [C("红端",["A","B","C","D"],0),C("黑端",["A","B","C","D"],3),R("电源",1,6,2,"V")],
    [C("红端",["A","B","C","D"],0),C("黑端",["A","B","C","D"],1),R("电源",1,6,6,"V")],
    [R("指针格数",0,30,12,"格"),C("细分",["原始","每格再平分"],0)],
    [R("长度",1,10,5,"格"),R("截面积",1,4,1,"格²"),C("材料",["甲","乙（两倍电阻率）"],0)],
    [R("沿图走",0,5,4),C("通路",["空气","食物"],0)],
    [R("沿图走",0,5,0),C("通路",["空气","食物"],0)],
    [R("沿图走",0,5,1),C("通路",["空气","食物"],0)],
    [R("沿图走",0,5,2),C("通路",["空气","食物"],0)],
    [R("每排肺泡数",1,5,2),C("隔层",["薄","较厚"],0),C("邻接",["全部","一排"],0)],
    [R("每排肺泡数",1,5,4),C("隔层",["薄","较厚"],0),C("邻接",["全部","一排"],0)],
    [C("比较成分",["氧","二氧化碳"],0),C("量程",["统一至 25%","局部放大"],0)],
    [R("一个周期",0,8,0,"格"),C("图层",["看膈肌","看气流"],0)],
    [R("一个周期",0,8,4,"格"),C("图层",["看膈肌","看气流"],0)],
    [R("20 秒内的完整周期",2,6,4),R("一次起伏",300,700,500,"mL",100)],
    [C("放大位置",["通气","肺泡换气","组织换气"],2),C("追踪气体",["氧气","二氧化碳"],1)],
    [R("底膜下移",0,4,1,"格"),C("瓶身",["密封","侧壁敞开"],0)],
    [C("方向",["吸气","呼气"],0),C("显示",["通路","读记录"],0)],
    [C("图表",["相对量","百分比"],0),C("读数",["肌肉","全部"],0)],
    [C("阶段",["舒张充盈","收缩射血"],1),R("每搏量",40,90,60,"mL",10),R("每分钟次数",50,100,75,"次",5)],
    [C("阶段",["舒张充盈","收缩射血"],0),R("每搏量",40,90,60,"mL",10),R("每分钟次数",50,100,75,"次",5)],
    [C("追踪部位",["主动脉","冠状动脉","心肌","冠状静脉"],1),C("看哪一层",["表面","心腔"],0)],
    [C("追踪部位",["主动脉","冠状动脉","心肌","冠状静脉"],0),C("看哪一层",["表面","心腔"],0)],
    [C("交换站",["肺泡","小肠","体组织","肾"],0),C("查物质",["氧","葡萄糖","尿素","残渣"],0)],
    [C("交换站",["肺泡","小肠","体组织","肾"],2),C("查物质",["氧","葡萄糖","尿素","残渣"],0)],
    [R("沿箭头的站号",0,9,3),C("图例",["看名称","看含氧量"],0)],
    [R("沿箭头的站号",0,9,2),C("图例",["看名称","看含氧量"],1)],
    [C("计时长度",["15 秒","30 秒","60 秒","120 秒"],1),C("记录",["记录甲","记录乙"],0)],
    [C("计时长度",["15 秒","30 秒","60 秒","120 秒"],3),C("记录",["记录甲","记录乙"],0)],
    [C("计时长度",["15 秒","30 秒","60 秒","120 秒"],2),C("记录",["活动前","结束时","休息后"],0)],
    [C("计时长度",["10 秒","20 秒","30 秒"],0),C("记录",["记录甲","记录乙"],0)],
    [C("计时长度",["15 秒","30 秒","60 秒","120 秒"],0),C("记录",["记录甲","记录乙"],0)],
    [C("沿途位置",["组织液","淋巴管","静脉"],1),C("显示",["所在部位","回流方向"],0)],
    [C("刺激",["气味","味道","轻触","凉意"],0),C("放大",["感受部位","传入信息"],0)],
    [C("刺激",["气味","味道","轻触","凉意"],1),C("放大",["感受部位","传入信息"],0)],
    [C("刺激",["气味","味道","轻触","凉意"],2),C("放大",["感受部位","传入信息"],0)],
    [C("刺激",["气味","味道","轻触","凉意"],3),C("放大",["感受部位","传入信息"],0)],
    [C("部位",["脑","大脑皮层","脊髓","周围神经"],0),C("标色",["选一处","分区"],0)],
    [R("信号位置",0,10,6),C("标注",["结构","分工"],0)],
    [C("部位",["脑","大脑皮层","脊髓","周围神经"],1),C("标色",["选一处","分区"],0)],
    [C("部位",["脑","大脑皮层","脊髓","周围神经"],3),C("标色",["选一处","分区"],0)],
    [R("信号位置",0,10,0),C("标注",["结构","分工"],0)],
    [C("调节方式",["激素","神经"],1),R("信号位置",0,8,4,"格")],
    [C("案例",["生来具有","约定铃声"],0),C("铃声规则",["未学过","已学过"],0)],
    [C("案例",["生来具有","约定铃声"],1),C("铃声规则",["未学过","已学过"],0)],
    [R("向右修正",0,8,3,"格"),C("阶段",["发现偏差","发出指令","重新观察"],2)],
    [C("查看",["中段骨干","表面骨膜","骨髓腔","骨端"],0),C("剖面",["表面","打开"],1)],
    [C("查看",["中段骨干","表面骨膜","骨髓腔","骨端"],1),C("剖面",["表面","打开"],1)],
    [C("查看",["无机盐","胶原蛋白","共同作用"],2),C("剖面",["表面","打开"],1)],
    [C("方向",["正面","侧面"],0),C("部位",["中轴","四肢"],0)],
    [C("来源",["外分泌部","胰岛"],0)],
    [R("体表记录",200,800,400,"mL",50),C("单位",["毫升","升"],0)],
    [R("体表记录",200,800,400,"mL",50),C("单位",["毫升","升"],1)],
    [R("站号",1,4,1),C("看哪侧",["图左","图右"],0)],
    [R("站号",1,4,2),C("看哪侧",["图左","图右"],0)],
    [R("滤过",80,120,100,"份",10),R("重吸收占比",90,99,98,"%")],
    [R("第三次计时",100,300,240,"ms",10),C("读数",["单次","平均"],0)],
    [R("下沿刻度",5,25,16,"cm"),C("读数",["下沿","上沿"],0)],
    [C("分散状态",["均一分散","微小油滴","固体悬浮"],2),R("静置",0,10,6,"格")],
    [C("分散状态",["均一分散","微小油滴","固体悬浮"],0),R("静置",0,10,6,"格")],
    [C("分散状态",["均一分散","微小油滴","固体悬浮"],1),R("静置",0,10,6,"格")],
    [R("孔径",2,45,15,"nm"),C("阶段",["分离前","分离后"],1)],
    [R("孔径",2,45,20,"nm"),C("阶段",["分离前","分离后"],1)],
    [R("孔径",2,45,7,"nm"),C("阶段",["分离前","分离后"],1)],
    [R("孔径",2,45,12,"nm"),C("阶段",["分离前","分离后"],1)],
    [R("相对分压",0.5,2,1,"倍",0.25),R("温度档",1,4,1,"档")],
    [R("相对分压",0.5,2,1,"倍",0.25),R("温度档",1,4,3,"档")],
    [R("相对分压",0.5,2,0.5,"倍",0.25),R("温度档",1,4,1,"档")],
    [R("总量",50,200,100,"g",10),R("X占比",0,100,12,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",75,300,150,"g",15),R("糖占比",0,100,12,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",40,160,80,"g",8),R("氧占比",0,100,40,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",45,180,90,"g",9),R("有效成分占比",0,100,90,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",250,1000,500,"g",50),R("甲金属占比",0,100,8,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",50,200,100,"t",10),R("铁占比",0,100,60,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",50,200,100,"g",10),R("铜占比",0,100,65,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",50,200,100,"kg",10),R("元素甲占比",0,100,8,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("总量",75,300,150,"g",15),R("P占比",0,100,12,"%"),C("取样",["全份","半份","四分之一"],0)],
    [R("乙总量",50,200,100,"g",10),R("乙占比",0,100,12,"%"),C("记录",["对照","合并"],0)],
    [R("乙总量",100,400,200,"g",20),R("乙占比",0,100,5,"%"),C("记录",["对照","合并"],0)],
    [R("乙总量",150,600,300,"g",30),R("乙占比",0,100,20,"%"),C("记录",["对照","合并"],0)],
    [R("乙总量",25,100,50,"g",5),R("乙占比",0,100,0,"%"),C("记录",["对照","合并"],1)],
    [R("乙总量",150,600,300,"g",30),R("乙占比",0,100,2,"%"),C("记录",["对照","合并"],1)],
    [R("溶质",0,30,8,"g"),R("溶剂",20,150,72,"g"),C("称量",["净液","连杯"],0)],
    [R("溶质",0,30,12,"g"),R("溶剂",20,150,48,"g"),C("称量",["净液","连杯"],1)],
    [R("溶质份额",1,8,4,"格"),C("取样",["整杯","一半","四分之一"],0)],
    [R("目标占比",1,50,20,"%"),R("溶解度",5,60,20,"g")],
    [R("目标占比",1,50,25,"%"),R("溶解度",5,60,25,"g")],
    [R("样品",10,100,50,"g"),R("氧化铁占比",0,100,80,"%")],
    [R("密度",1,1.5,1.25,"g/mL",0.05),R("溶质",1,20,5,"g")],
    [C("记录",["纯金属","合金","各自分开"],1),R("锌原子示意数",1,12,5,"个")],
    [C("记录",["纯金属","合金","各自分开"],1),R("乙金属原子示意数",1,12,5,"个")],
    [C("记录",["纯金属","合金","各自分开"],1),R("铝原子示意数",1,12,5,"个")],
    [R("总体积",50,500,200,"mL",10),R("氧气份额",1,99,30,"%"),C("余项",["仅氮气","氮气及另 1% 其他气体"],0)],
    [R("总体积",50,500,100,"mL",10),R("氧气份额",1,99,60,"%"),C("余项",["仅氮气","氮气及另 1% 其他气体"],0)],
    [R("总体积",50,500,300,"mL",10),R("氧气份额",1,99,21,"%"),C("余项",["仅氮气","氮气及另 1% 其他气体"],1)],
    [R("温度",-205,-175,-194,"℃")],
    [R("温度",-205,-175,-181,"℃")],
    [R("温度",-205,-175,-198,"℃")]
  ];
  const routes={
    138: ["physics.estimate-unmeasured-lengths-and-times-with-a-calibrated-everyday-reference","用已校准的步长或节拍估测长度和时间", 0],
    166: ["physics.infer-one-small-length-from-several-identical-parts-without-counting-gaps","把多个同样的小长度合起来测量，再折算一个", 1],
    243: ["physics.jiaoke8-upper-stride","由总步数换算每两步的平均距离", 2],
    413: ["physics.sk8u-paper-stack","从整叠纸的厚度反推单张厚度", 3],
    435: ["physics.sk8u-swing-period","从多个完整摆动估算一次往返用时", 4],
    471: ["physics.suke8-lower-clips","把成组称量换算为单枚平均质量", 5],
    677: ["physics.time-a-pendulum-by-counting-complete-returns-to-the-same-state","用同一方向的返回事件数准摆的完整周期", 6],
    234: ["physics.jiaoke8-upper-ruler","从非零刻度起量课本边长", 7],
    338: ["physics.retain-the-estimated-zero-digit-when-transcribing-a-length-scale-reading","保留长度读数末尾代表估读位的零", 8],
    424: ["physics.sk8u-ruler-edge","从毫米尺起止刻度读出带估读位的长度", 9],
    2625: ["science.ruler-offset-endpoint-length","从尺上两个端点的刻度差求长度", 10],
    2345: ["science.count-equal-tiles-to-measure-length","用等长的小方块首尾相接表示一段长度", 11],
    2629: ["science.same-size-picture-scale-clue","用同一参照判断近照中看着大的东西实际多大", 12],
    190: ["physics.jiaoke8-upper-cylinder","从量筒标记读分度值和液体体积", 13],
    236: ["physics.jiaoke8-upper-scale","按分度值和零点位置读温标", 14],
    534: ["physics.suke8-lower-ticks","用刻度间距评价密度计的分辨能力", 15],
    2413: ["science.force-meter-unit-zero-reading","在正确方向用调零后的刻度读取力", 16],
    31: ["physics.check-a-stable-reading-against-an-independent-mass-reference","用已知质量核对重复一致的称量读数", 17],
    228: ["physics.jiaoke8-upper-repeat","审查多次测量的均值和异常读数", 18],
    420: ["physics.sk8u-repeat-length","检查多次测量的平均值和遗漏读数", 19],
    2476: ["science.junior-report-conflicting-observations","在研究报告中记录不一致的观察并设计复核", 20],
    2613: ["science.repeated-trials-unusual-reading","识别重复数据中的异常读数并决定何时复测", 21],
    2720: ["science.test-measure-and-improve-powered-car","测量动力小车并依据异常和改进复测", 22],
    220: ["physics.jiaoke8-upper-portion","将转移的液体体积与质量差配对", 23],
    246: ["physics.jiaoke8-upper-tare","从空杯和总质量求杯中水的净质量", 24],
    509: ["physics.suke8-lower-portion","用称量差核对取出的质量", 25],
    514: ["physics.suke8-lower-residue","检查杯壁残留是否导致质量和体积不对应", 26],
    2515: ["science.mass-balance-comparison","用天平平衡比较物体质量", 27],
    118: ["physics.distinguish-zero-adjustment-from-weighing-on-a-beam-balance","分清空载调平和有物称量时调整的部件", 28],
    369: ["physics.set-a-tray-balance-to-zero-before-loading-then-read-weights-and-rider-together","用托盘天平先调零后称量，并加总砝码和游码读数", 29],
    9: ["physics.avoid-bubble-water-uptake-and-incomplete-immersion-bias-in-an-irregular-solid-density-measurement","用完全浸没和液位差测不规则固体体积，排查气泡或吸水", 30],
    192: ["physics.jiaoke8-upper-displace","用量筒前后体积差求不规则小石块的体积", 31],
    516: ["physics.suke8-lower-rise","由量筒液面变化求石块体积", 32],
    2516: ["science.match-density-mass-and-displaced-volume","把天平与量筒的读数配成同一样品的密度", 33],
    2646: ["science.separate-effects-of-mass-and-volume-in-floating-model-balls","从空心球的两组比较区分总质量和外部体积", 34],
    19: ["physics.bound-an-indirect-mass-estimate-using-a-given-density-interval","用材料密度范围给间接质量估计取上下限", 35],
    161: ["physics.infer-average-foil-thickness-from-mass-density-and-area","用质量、密度和平面面积反推均匀铝箔厚度", 36],
    370: ["physics.size-a-hydrometer-stem-from-displaced-volume-and-required-mark-spacing","用刻度最小可辨间距确定密度计标度杆的截面积", 37],
    486: ["physics.suke8-lower-foil","从金箔的厚度变化区分延展性和密度", 38],
    543: ["physics.suke8-lower-wire","从金属丝体积和截面积反推长度", 39],
    697: ["physics.use-matched-fill-lines-to-pair-displaced-water-mass-and-sample-mass","用相同液面基准配对两个质量差求固体密度", 40],
    751: ["chemistry.beijing-nine-upper-bj-density","在相同体积条件下解释密度差异", 41],
    860: ["chemistry.beijing9-lower-mass-volume","同体积金属的质量从密度表读取", 42],
    1083: ["chemistry.hujiao-nine-upper-folio-133","利用密度信息衔接质量与体积", 43],
    1285: ["chemistry.read-a-pure-metal-property-without-assigning-it-to-every-alloy","把金属数据表的密度值留给对应材料", 42],
    163: ["physics.infer-gravity-per-kilogram-from-measurements","通过重力与质量的成对记录检验同地正比例", 44],
    279: ["physics.mass-vs-weight-location","区分质量和重力随地点的变化", 45],
    487: ["physics.suke8-lower-glossary","在索引续表辨清质量、重力和重心", 46],
    490: ["physics.suke8-lower-gravityratio","由同地重力和质量记录求比例系数", 47],
    359: ["physics.separate-gravity-from-descent","根据施力来源判断物体上升时是否仍受重力", 48],
    458: ["physics.suke8-lower-arrow","由重心和竖直方向标出重力箭头", 49],
    542: ["physics.suke8-lower-weight","辨认重力的来源和方向", 50],
    2423: ["science.gravity-after-support-removed","用撤去支撑后物体下落解释地球能不接触地吸引", 50],
    274: ["physics.locate-vertical-with-a-plumb-line-on-an-incline","用静止悬线找当地竖直，分辨坡面法线", 51],
    540: ["physics.suke8-lower-vertical","用悬线与物边的相对方向判断竖直", 52],
    79: ["physics.compare-tilting-stability-at-fixed-support-width","在支撑面相同时比较重心高低对稳定性的影响", 53],
    673: ["physics.test-center-of-gravity-with-two-suspensions","用两个不同悬点的铅垂线定位薄片重心", 54],
    344: ["physics.select-a-common-reference-for-gravitational-potential-and-compare-mass-height","先统一高度基准，再比较质量和高度改变的重力势能", 55],
    623: ["physics.suke9-upper-height-benchmark","比较重力势能前统一高度基准", 56],
    635: ["physics.suke9-upper-potential-reference","改变参照面后重新描述重力势能", 57],
    2343: ["science.control-mechanical-energy-trials-and-account-for-losses","用统一指标解释动能势能和阻力损耗", 58],
    2538: ["science.moving-object-evidence-of-energy","从运动物体造成的可见改变识别动能", 59],
    107: ["physics.distinguish-force-indication-from-elastic-return-in-spring-devices","区分弹簧在示值和复位装置中的任务", 60],
    325: ["physics.reason-about-elastic-potential-energy-only-from-recoverable-deformation","用可恢复形变解释弹性势能的储存与释放", 61],
    522: ["physics.suke8-lower-spring","用恢复原状的趋势判断弹力", 62],
    150: ["physics.identify-the-deformed-body-exerting-a-restoring-force","从恢复形状的趋势找出弹力由谁施加", 63],
    515: ["physics.suke8-lower-restore","据回弹现象辨认储存的弹性势能", 64],
    356: ["physics.separate-balanced-motion-from-elastic-deformation","判断合力为零时弹簧能否发生形变", 65],
    123: ["physics.eight-lower-intersect-two-counterweight-effort-limits-in-a-two-phase-model","把空载与满载两阶段的推拉上限合成取值范围", 66],
    662: ["physics.suke9-upper-wheel-axle-ratio","用内外半径之比比较轮轴的力", 67],
    130: ["physics.eight-lower-use-a-motion-reversal-to-infer-a-hidden-elastic-store","从同一侧斜面上的反向记录推断形变储能", 68],
    610: ["physics.suke9-upper-elastic-return","从回力车运动追踪弹性势能的释放", 69],
    658: ["physics.suke9-upper-toy-source","比较玩具车运动前的储能方式", 70],
    883: ["chemistry.beijing9-lower-reason-map","按材料、性质与用途组织解释", 71],
    889: ["chemistry.beijing9-lower-rubber-origin","把橡胶的来源和弹性分开判断", 72],
    1027: ["chemistry.distinguish-post-load-recovery-from-surface-wear-in-a-rubber-record","分别用卸载后尺寸和磨耗记录判断橡胶表现", 72],
    165: ["physics.infer-liquid-density-from-the-submerged-fraction-of-the-same-floating-object","用漂浮体的浸入比例反求液体密度", 73],
    308: ["physics.predict-initial-floating-or-sinking-from-full-immersion-force-comparison","从竖直受力比较判断放手后上浮、下沉或悬浮", 74],
    2297: ["science.buoyancy-upward-from-release","用释放后的运动识别水可对物体施加向上的作用", 73],
    2690: ["science.solid-sink-float-equal-size-test","用相同水域和实心等大小的样品比较材料沉浮", 74],
    2719: ["science.test-buoyancy-by-displacement-and-scale","用排水和示数差核查浮力", 75],
    2327: ["science.compare-hydrostatic-pressure-using-controlled-depth","用竖直深度和液体密度比较压强", 76],
    2398: ["science.explain-air-pressure-from-liquid-level-differences","用连通液柱和气压差读环境变化", 77],
    2549: ["science.observe-paper-holding-water-in-an-inverted-cup","记录倒扣杯口的纸片能否托住水", 78],
    2582: ["science.predict-contact-pressure-from-load-and-footprint","用实际承重面积核算压强", 79],
    473: ["physics.suke8-lower-column","辨认大气压对应的液柱竖直高度", 80],
    305: ["physics.predict-connected-liquid-levels-from-equal-pressure-reference","在连通器共同水平面比较压力并解释液面趋同", 81],
    311: ["physics.predict-water-level-and-pressure-difference-in-a-lock-chamber-model","从闸室模型的连通状态判断水位和挡板两侧压差", 82],
    504: ["physics.suke8-lower-lock","用闸室水位解释船闸分段通航", 83],
    506: ["physics.suke8-lower-metric","按附录辨认物理量、符号和单位", 84],
    491: ["physics.suke8-lower-hemisphere","用半球内外压强差解释难以分离", 78],
    672: ["physics.test-air-pressure-only-explanation-against-a-force-upper-bound","用压力上限检验大气压的单独解释", 77],
    525: ["physics.suke8-lower-straw","用杯面和管内气压差解释液柱升高", 85],
    61: ["physics.compare-induced-current-polarity-using-motion-and-field-reversal-in-a-generator-demo","用单一反向对照判断感应电流方向变化", 86],
    99: ["physics.distinguish-a-compass-reading-of-earths-field-from-a-local-disturbance","移动局部磁源复测指南针，区分地磁方向与近处干扰", 87],
    156: ["physics.induction-flux-change","用磁通变化解释感应电流", 88],
    550: ["physics.suke9-lower-current-field","从通电前后的记录判断电流磁效应", 89],
    552: ["physics.suke9-lower-cut-lines","用运动方向筛选感应电流记录", 90],
    554: ["physics.suke9-lower-deflection","用指针偏转的正负和幅度读感应电流", 91],
    556: ["physics.suke9-lower-double-reverse","用两次方向变换检验力的判断", 92],
    560: ["physics.suke9-lower-force-sign","从反向对照表判断通电导体的受力方向", 93],
    576: ["physics.suke9-lower-reverse-coil","用绕行方向判断螺线管端面极性", 94],
    586: ["physics.suke9-lower-wave","从感应电流图计算重复变化的周期", 95],
    680: ["physics.trace-a-relays-control-circuit-and-separate-switched-load-path","沿电磁继电器区分控制回路与受控负载回路", 96],
    2338: ["science.compass-structure-use-and-improve","认识指南针结构并设计制作改进", 97],
    94: ["physics.decide-whether-to-retain-or-dissipate-static-charge-for-a-purpose","按用途判断应保留静电吸附还是及时移走电荷", 98],
    455: ["physics.suke8-lower-amber","将古籍中的吸屑描写对应到静电现象", 99],
    2700: ["science.static-charge-neutral-paper-near","用有无摩擦的对照辨认带电物体可吸引小纸片", 99],
    281: ["physics.match-a-digital-meter-range-to-the-reported-quantity","读数字表资料时同时核对功能、量程和单位", 100],
    292: ["physics.meter-series-parallel","按被测量选择电表的连接方式", 101],
    318: ["physics.read-a-voltmeter-and-check-the-same-node-pair-under-load","由电压表量程、接点和负载状态读出可比较的电压", 102],
    319: ["physics.read-an-ammeter-using-its-selected-range-and-stable-deflection","按有效端子、量程和刻度读取电流表", 103],
    589: ["physics.suke9-upper-ammeter-branch","辨认电流表对应干路还是支路", 104],
    590: ["physics.suke9-upper-ammeter-scale","从满刻度值和小格数求电流表分度值", 105],
    660: ["physics.suke9-upper-voltage-analogy","用水压类比理解电压的两端含义", 106],
    661: ["physics.suke9-upper-voltmeter-grid","核对双量程电压表的刻度与示数", 107],
    665: ["physics.suke9-upper-zero-mark","辨认电流表读数记录的起点偏差", 108],
    290: ["physics.merge-zero-drop-test-points-before-comparing-voltage-measurement-pairs","用同电势点替换表笔端点，核对读数是否相同", 109],
    327: ["physics.recheck-voltmeter-polarity-when-moving-between-adjacent-series-voltage-drops","测量相邻串联元件时核对公共点在表笔的哪一侧", 110],
    624: ["physics.suke9-upper-index-meter","按中英文索引核对电流表与电压表", 111],
    663: ["physics.suke9-upper-wire-control","从材料长度和横截面积表挑选对照组", 112],
    2447: ["science.isolate-resistance-factors-and-active-wire-length","用控制变量和接入长度判断电阻变化", 112],
    1398: ["biology.airway-classification-tree","核对呼吸系统概念图中的上下级关系", 113],
    1399: ["biology.airway-route-and-conditioning","追踪空气经过的呼吸道及其处理作用", 114],
    1461: ["biology.bnu-seven-lower-folio-20","在食物通路中排除呼吸道结构", 115],
    2075: ["biology.shared-pharynx-air-food-and-epiglottis","在咽部示意图上分清食物和空气走向", 115],
    2232: ["biology.voice-vibration-structure","区分气流经过的通路和发声时振动的结构", 116],
    1404: ["biology.alveoli-structure-short-diffusion-path","用肺泡数量、壁厚和毛细血管解释交换效率", 117],
    1492: ["biology.bnu-seven-lower-folio-65","用肺泡的数量和薄壁解释交换", 118],
    1491: ["biology.bnu-seven-lower-folio-63","从气体成分表比较呼出和吸入", 119],
    1493: ["biology.bnu-seven-lower-folio-66","从模型读胸廓活动的相对位置", 120],
    2226: ["biology.ventilation-pressure-volume-chain","用胸廓体积和气压的先后变化解释吸呼气", 121],
    2230: ["biology.vital-capacity-label","区分肺活量记录与呼吸次数统计", 122],
    1483: ["biology.bnu-seven-lower-folio-53","区分循环系统和呼吸系统的职责", 123],
    1809: ["biology.lung-volume-curve-cycle","在肺容量曲线上区分波动幅度和完整周期数", 122],
    2206: ["biology.test-a-diaphragm-model-for-leaks-before-interpreting-lung-balloon-motion","用密封对照解释呼吸运动模型中的气球变化", 124],
    1521: ["biology.breath-path-branch","沿单向箭头辨认两瓶石灰水对应的气流", 125],
    1430: ["biology.blood-flow-chart-parts","从堆叠柱形图分别读取肌肉血流量和总量", 126],
    1477: ["biology.bnu-seven-lower-folio-43","解释心脏被比作泵的依据", 127],
    1479: ["biology.bnu-seven-lower-folio-47","从每搏量估算一分钟输出量", 128],
    1484: ["biology.bnu-seven-lower-folio-54","说明心肌自身也需要物质运输", 129],
    1571: ["biology.coronary-vessels-supply-heart-muscle","从冠脉支路解释心肌本身也需要供血", 130],
    1540: ["biology.circulation-oxygen-nutrients-waste-systems","比较循环图上气体、营养和废物的不同交换站", 131],
    1460: ["biology.bnu-seven-lower-folio-2","把营养物质的去向连成线索", 132],
    2145: ["biology.suke-r356-heart-and-lung-language","从词语中辨清心与肺所指的器官", 133],
    2177: ["biology.suke-r356-respiration-index","按呼吸与循环两条线索查找复习材料", 134],
    1478: ["biology.bnu-seven-lower-folio-46","换算心脏搏动记录的时间基准", 135],
    1481: ["biology.bnu-seven-lower-folio-50","对齐脉搏次数记录的时长", 136],
    1482: ["biology.bnu-seven-lower-folio-51","读运动前后的脉搏变化顺序", 137],
    1668: ["biology.heartbeat-time-base","把水蚤心跳记录换算到同一时长", 138],
    2146: ["biology.suke-r356-heart-rate-versus-count","区分心率与一段时间内的总次数", 139],
    1485: ["biology.bnu-seven-lower-folio-55","在淋巴回流图中寻找汇入点", 140],
    1433: ["biology.bnu-seven-lower-folio-104","比较嗅觉和味觉感受部位", 141],
    1434: ["biology.bnu-seven-lower-folio-105","解读职业资料中的嗅觉描述", 142],
    1435: ["biology.bnu-seven-lower-folio-106","依据刺激类别整理皮肤感觉", 143],
    1518: ["biology.bnu-seven-lower-folio-98","把不同环境信息与感受器配对", 144],
    1508: ["biology.bnu-seven-lower-folio-87","确认脑与脊髓所属的系统分区", 145],
    1509: ["biology.bnu-seven-lower-folio-88","用箭头区分神经元各部分的作用", 146],
    1515: ["biology.bnu-seven-lower-folio-94","把大脑皮层放回神经系统层级", 147],
    1516: ["biology.bnu-seven-lower-folio-95","用图例解读大脑皮层功能区", 147],
    1836: ["biology.neural-system-central-peripheral-roles","按信息处理和通路区分中枢与周围神经系统", 148],
    1837: ["biology.neuron-structure-signal-flow","根据神经元结构图追踪信息传递", 149],
    1440: ["biology.bnu-seven-lower-folio-113","比较神经调节与激素调节的关键词", 150],
    1507: ["biology.bnu-seven-lower-folio-86","分清人体调节任务的两条线索", 150],
    1513: ["biology.bnu-seven-lower-folio-92","用是否需要学习区分两类反射", 151],
    1514: ["biology.bnu-seven-lower-folio-93","解释后天反应与环境经验的联系", 152],
    1689: ["biology.innate-and-conditioned-reflex-evidence","从前后行为证据辨别先天与习得的反射", 152],
    2084: ["biology.ski-feedback","用滑行动作的前后变化辨认调节反馈", 153],
    1442: ["biology.bnu-seven-lower-folio-118","在长骨图中辨认骨干和两端", 154],
    1443: ["biology.bnu-seven-lower-folio-119","给骨膜和骨髓配对结构位置", 155],
    1445: ["biology.bnu-seven-lower-folio-120","区分骨的硬度和韧性描述", 156],
    1446: ["biology.bnu-seven-lower-folio-124","在人体骨架中区分中轴与四肢", 157],
    1447: ["biology.bnu-seven-lower-folio-125","从弯曲形态理解人体支撑结构", 157],
    1438: ["biology.bnu-seven-lower-folio-111","区分胰腺两类分泌物的去向", 158],
    1497: ["biology.bnu-seven-lower-folio-75","以共同单位汇总水分的多种去向", 159],
    1506: ["biology.bnu-seven-lower-folio-85","将水分排出途径归入不同器官", 160],
    1500: ["biology.bnu-seven-lower-folio-79","按尿液行进顺序连接器官", 161],
    2217: ["biology.urinary-organs-route-and-functions","从尿液去向区分产生、输送、储存和排出", 162],
    1502: ["biology.bnu-seven-lower-folio-80","用滤过与重吸收核对简化水量账", 163],
    1512: ["biology.bnu-seven-lower-folio-90","比较反应时间数据的平均值", 164],
    2093: ["biology.standardize-the-reading-edge-in-a-ruler-catch-observation","统一抓尺时的读数边缘，辨别观察规则造成的系统差异", 165],
    834: ["chemistry.beijing9-lower-concept-tree","选择回答溶液问题的知识分支", 166],
    863: ["chemistry.beijing9-lower-miscibility","把液体外观与溶解结论对应起来", 167],
    906: ["chemistry.beijing9-lower-uniform","以均一性和稳定性核查液体分类", 166],
    994: ["chemistry.dispersion-evidence","按分散物的状态和静置结果区分三类混合物", 168],
    1005: ["chemistry.distinguish-a-suspension-from-an-emulsion-by-the-dispersed-state","根据过程记录和取样位置区分乳浊液与悬浊液", 168],
    1015: ["chemistry.distinguish-emulsified-droplets-from-dissolved-substances-using-separation-evidence","用分层和液滴证据区分乳化与溶解", 168],
    1018: ["chemistry.distinguish-limewater-and-lime-milk","从同一成分的两种分散状态区分石灰水与石灰乳", 166],
    1153: ["chemistry.hujiao-nine-upper-folio-20","从分散状态辨别白色粉末", 166],
    1190: ["chemistry.hujiao-nine-upper-folio-62","描述浑水静置前后的分层", 166],
    1226: ["chemistry.identify-solute-and-solvent-from-a-stable-uniform-mixture","从均一稳定的混合物记录识别溶质和溶剂", 167],
    1256: ["chemistry.match-settling-filtration-and-adsorption-to-distinct-water-quality-problems","按杂质去向区分沉降、过滤和吸附的作用", 166],
    786: ["chemistry.beijing-nine-upper-filter-branches","对照不溶颗粒与溶解物的不同去向解释滤液组成", 169],
    795: ["chemistry.beijing-nine-upper-membrane-cutoff","按粒径范围判断理想膜模型的适用边界", 170],
    976: ["chemistry.compare-two-desalination-diagrams-by-which-component-reaches-the-product","比较两张淡化图中进入产品支路的是哪一类粒子", 171],
    1191: ["chemistry.hujiao-nine-upper-folio-63","判断滤后清液还能含有什么", 172],
    845: ["chemistry.beijing9-lower-gas","辨认气体溶解曲线的温度趋势", 173],
    1026: ["chemistry.distinguish-poor-gas-solubility-from-zero-solubility","把不易溶于水和完全不溶区分开", 174],
    1047: ["chemistry.explain-dissolved-gas-loss-with-temperature-and-gas-pressure-matched","用温度和气体分压解释给定气体的溶解变化", 175],
    782: ["chemistry.beijing-nine-upper-element-denominator","识别元素含量图中百分数所指的整体", 176],
    844: ["chemistry.beijing9-lower-fraction","从质量分数反求组分质量", 177],
    1060: ["chemistry.hujiao-nine-upper-folio-105","由组成质量分数求元素实际质量", 178],
    1082: ["chemistry.hujiao-nine-upper-folio-132","由样品纯度换算实际反应量", 179],
    1120: ["chemistry.hujiao-nine-upper-folio-168","解读地壳金属元素的质量分布", 180],
    1124: ["chemistry.hujiao-nine-upper-folio-171","区分流程图中的原料总量和铁量", 181],
    1148: ["chemistry.hujiao-nine-upper-folio-195","解读黄铜样品的组成比例", 182],
    1221: ["chemistry.hujiao-nine-upper-folio-97","给元素含量图找对参照整体", 183],
    1307: ["chemistry.recover-a-missing-component-from-the-total-and-a-stated-percent-in-a-label","根据给定总质量和标称百分比补齐缺失质量栏", 184],
    819: ["chemistry.beijing9-lower-basis","把浓度比较归到相同的溶液总量", 185],
    843: ["chemistry.beijing9-lower-fixed","从两张标签判断溶质质量是否不变", 186],
    914: ["chemistry.calculate-a-recovered-target-from-two-remaining-mass-and-fraction-records","用余样质量和余样分数核对目标量的减少", 187],
    944: ["chemistry.combine-garment-fabric-content-only-with-mass-weights","按层重合并服装面料、里料的纤维含量", 188],
    1262: ["chemistry.mix-solutions-of-the-same-solute-by-adding-component-masses-before-dividing","将同种溶质的两份溶液按各自质量加权合并", 189],
    856: ["chemistry.beijing9-lower-ledger","用总质量检查纸面组成表", 190],
    919: ["chemistry.check-a-reported-mass-fraction-with-an-explicit-total-from-a-ledger","先从台账合成液相总质量，再核算质量分数", 191],
    857: ["chemistry.beijing9-lower-many-solutes","在多组分水溶液中确认溶剂", 192],
    984: ["chemistry.convert-a-target-mass-fraction-to-a-solute-per-water-demand-before-checking-saturation","把目标质量分数换成每百克水的需求再判断是否可达", 193],
    1003: ["chemistry.distinguish-a-solubility-denominator-from-a-mass-fraction-denominator","分清每百克水与每百克溶液的分母", 194],
    1362: ["chemistry.trace-purity-factors-for-ore","用两层质量分数从矿石总量追到铁元素质量", 195],
    1371: ["chemistry.use-density-to-turn-a-solute-per-volume-label-into-a-mass-fraction","用溶液密度把每百毫升的含量换成质量分数", 196],
    864: ["chemistry.beijing9-lower-model-bound","合金结构示意图可以说明什么", 197],
    989: ["chemistry.decide-what-an-alloy-components-card-does-and-does-not-support","用成分卡确认合金类别并保留未知的性能", 198],
    1131: ["chemistry.hujiao-nine-upper-folio-178","从合金成分识别复合材料误标", 197],
    1160: ["chemistry.hujiao-nine-upper-folio-27","从镁合金用途辨别材料类别", 199],
    796: ["chemistry.beijing-nine-upper-membrane-share","从分离前后的组分表核对剩余份额", 200],
    1181: ["chemistry.hujiao-nine-upper-folio-52","区分富氧气流的浓度与氧气量", 201],
    1207: ["chemistry.hujiao-nine-upper-folio-79","辨别气体含量的体积口径", 202],
    789: ["chemistry.beijing-nine-upper-gas-boiling-order","从沸点表解释组分挥发的先后", 203],
    1179: ["chemistry.hujiao-nine-upper-folio-50","按沸点资料判断分离是否生成新物质", 204],
    1324: ["chemistry.separate-air-fractionation-from-oxygen-formation","按分离前是否已有氧气区分分离和生成", 205],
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
  const tabs=(i,k,ls,y=176,x=7,w=346)=>by(ls,(s,j)=>tap(i,j,at(x+(j+.5)*w/ls.length,y,
    tag(0,0,s,w/ls.length-5,k===j?gold:paper,ink)+(j===k?l(-11,11,11,11,ochre,2):''))));
  const choice=(i,k,s,x,y,w=115)=>tap(i,1-k,tag(x,y,s,w,navy,paper));
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="fld'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#fld'+i+q+')';
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'field895-'+id,prompt,controls,'核对原理',raw=>{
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
  const scaleX=(x,y,w,lo,hi,n,c=slate)=>l(x,y,x+w,y,c,1.5)+r(n+1,j=>l(x+j*w/n,y-3,x+j*w/n,y+4,c,1.4)+text(x+j*w/n,y+18,fmt(lo+j*(hi-lo)/n,1),43,c,12));
  const cast=(x,y,s,a=0)=>at(x,y,road(0,0),s,a);
  const boat=(x,y,s=1)=>at(x,y,p('M-31 0H31L21 14H-20Z',orange,ochre,1.5)+p('M-5 -32L-5 -3H26Z',paper,blue,1.2)+l(-6,0,-6,-31,navy,2),s);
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
  const countTool=(x,y,n,z,u,c=teal)=>panel(x,y,144,n,fmt(z,4)+' '+u,c);
  const dash=(x,y,u,v,c=slate)=>l(x,y,u,v,c,1.5,'4 4');
  const coil=(x,y,w,h=13)=>poly([[x,y],...ary(19,j=>[x+(j+1)*w/20,y+(j%2?h:-h)]),[x+w,y]],slate,2.5);
  const block=(x,y,w=42,h=35,c=sand)=>at(x,y,b(-w/2,-h/2,w,h,c,4,ochre,1.5)+l(4-w/2,4-h/2,w/2-4,h/2-4,tan,2)+l(w/2-4,4-h/2,4-w/2,h/2-4,tan,2));
  const ruler=(x,y,w,n,u=1)=>l(x,y,x+w,y,slate,2)+r(n+1,j=>l(x+j*w/n,y,x+j*w/n,y+(j%u?6:12),navy,j%u?1:1.6));
  const beaker=(x,y,w,h,z,c=sea)=>at(x,y,b(0,h-z,w,z,c,2)+e(w/2,h-z,w/2,Math.min(3,z*.45),sky,blue,1)+p('M0 0V'+h+'H'+w+'V0','none',navy,2)+
    r(11,j=>l(w-(j%5?6:11),j*h/10,w,j*h/10,slate,1.5))+l(5,7,5,h-7,paper,2));
  const footprint=(x,y,s)=>at(x,y,e(1,0,6,3,teal)+d(-6,0,2.4,blue),s);
  for(const i of [138,243])add(i,'从一段路估测步长',i===138?'用已知总长校准每步的平均距离，再估计另一段。':'分别数单步和左右脚一对步。每两步平均多远？',[R('另走步数',1,20,i===243?2:18,'步')],(n,D,v)=>{
    const S=D/n;
    return [frame()+text(178,24,'校准段 '+D+' m · '+n+' 步',284)+r(n,j=>footprint(23+(j+.5)*310/n,j%2?63:45,Math.min(1,17/n)))+
      ruler(23,74,310,n,2)+b(19,98,322,54,paper)+text(89,120,'平均 '+fmt(S)+' m',140)+text(87,141,'两步 '+fmt(S*2)+' m',136)+
      bar(163,111,8*v,12,teal)+text(249,142,v+' 步约 '+fmt(S*v)+' m',157)+twin(i,n,D),
      '每步 '+D+' ÷ '+n+' ≈ '+fmt(S,4)+' m，另走 '+v+' 步约 '+fmt(S*v)+' m。',
      '先量一段路，再除以对应步数。保持同样的平均步长才能据此估计。图上每一对脚印表示两步。'];
  });
  for(const i of [166,413,471]){
    const mass=i===471,U=mass?'g':'mm';
    add(i,mass?'扣除空盒 · 每枚质量':'叠厚 · 排除额外间隔',mass?'盒与回形针一起称。改变盒质量，核对先扣除还是先平均。':'整叠示数包含可能的额外间隔。试着把间隔移除，再分摊到每一张。',
      [R(mass?'盒质量':'额外间隔总厚',0,mass?10:2,0,U,.1)],(n,V,gap)=>{
        const M=orig(i,1).max,k=91/(M+(mass?10:2)),H=V*k,h=gap*k;
        return [frame()+(mass?b(18,27,164,95,ice,9,blue,2)+r(n,j=>at(27+j%10*16,34+10*Math.floor(j/10),b(-5,-3,10,6,'none',3,slate,1.6)+l(-3,0,3,0,teal,1.4)))+
          b(19,123,164,11+h,slate,3):r(n,j=>b(25,131-(j+1)*(H+h)/n,145,Math.max(.28,H/n),j%2?sand:tan,.2))+
          dash(18,131-H,180,131-H,berry)+ground(21,132,152))+
          countTool(205,16,mass?'称量示数':'整叠示数',V+gap,U)+countTool(205,80,mass?'每枚平均':'每张平均',V/n,U,blue)+
          text(99,155,n+(mass?' 枚':' 张'),128)+twin(i,n,V),
          '累计净量 '+V+' '+U+'，额外 '+gap+' '+U+'。共 '+n+' 份，平均约 '+fmt(V/n,5)+' '+U+'。',
          '未扣除就直接除，平均会多算 '+fmt(gap/n,5)+' '+U+'。'+(mass?'同组重复称量应保持样品一致。':'累积法要求同规格、紧密排列且不压缩。')];
      });
  }
  for(const i of [435,677])add(i,'同向过线 · 算完整周期','图中取简谐摆动示意。中心向右经过记一次。拖动回放，数经过次数和间隔数。',[R('回放进度',0,100,75,'%')],(n,t0,v)=>{
    const x=n*v/100,a=32*sin(360*x),T=t0/n;
    return [frame()+l(71,20,71+87*sin(a),20+87*cos(a),navy,3)+spot(71+87*sin(a),20+87*cos(a),orange,12)+
      dash(71,20,71,133)+d(71,20,5,navy)+arrow(52,135,91,135,blue)+graph(142,67,201,47,n)+
      wave(142,67,201,31,n,blue)+spot(142+2.01*v,67-31*sin(360*x),orange,6)+
      text(242,137,'同向第 '+(Math.floor(x+1e-7)+1)+' 次 · '+fmt(T)+' s/次',198)+grip(142+2.01*v,67,2,2.01)+twin(i,n,t0),
      '回放 '+v+'%。'+n+' 个完整周期共 '+t0+' s，每次完整往返约 '+fmt(T,4)+' s。',
      '起点也算一次同向过线。'+(n+1)+' 次同向经过只有 '+n+' 个间隔，反向经过不能再算一次完整周期。'];
  });
  for(const i of [234,338,424,2625])add(i,'尺上读数 · 放大末端',i===234?'从非零刻度开始。拖动两端，观察靠右读数何时等于物体长度。':'拖动两个端点。下方是所选端点附近的毫米刻线，估读到 0.01 cm，记录末尾的零。',[C('放大',['左端','右端'],1)],(a,z,h)=>{
    const M=orig(i,1).max,k=306/M,X=x=>27+k*x,u=h?z:a,o=clamp(Math.floor(u*10)/10-.2,0,M-.5);
    return [frame()+b(X(a),19,k*(z-a),22,teal,2)+ruler(27,48,306,M,1)+
      grip(X(a),30,0,k)+grip(X(z),30,1,k)+text(180,78,(z-a).toFixed(2)+' cm',166)+
      b(11,88,338,66,paper)+ruler(39,106,282,5)+r(6,j=>text(39+j*56.4,141,(o+j*.1).toFixed(1),53))+
      arrow(39+564*(u-o),90,39+564*(u-o),111,berry,3)+tabs(2,h,['放大左端','放大右端']),
      (h?'右':'左')+'端局部放大。'+z.toFixed(2)+' − '+a.toFixed(2)+' = '+(z-a).toFixed(2)+' cm。',
      '上方总尺只画厘米主线。下方每小格 1 mm。末位的零也保留，表示已经估读到对应数位。'];
  });
  add(2345,'单位块 · 首尾相接','比较方块本身的总长与摆放后的跨度。把间隔调到零，再改动单块长度。',[R('间隔',0,3,0,'cm')],(s,n,k,g)=>{
    const w=s*2.08,v=(n-1)*g;
    return [frame()+r(n,j=>b(25+j*(w+2.08*g),85-w/2,w,w,j%2?gold:sand,.3,ochre,.7))+
      arrow(25,113,25+2.08*s*n,113,teal)+dash(25+2.08*(s*n+v),67,25+2.08*(s*n+v),135)+
      tap(2,1-k,tag(177,35,k?s*n+' cm':s+' cm × '+n+' 块',k?135:188))+
      text(180,148,'总跨度 '+(s*n+v)+' cm',202)+twin(2345,s,n),
      (k?'计算值':'原量')+' · '+s+' cm × '+n+' 块 = '+s*n+' cm，间隔另占 '+v+' cm。',
      '中间共有 '+(n-1)+' 个间隔。等长单位块只有首尾紧贴时，跨度才等于各块长的和。'];
  });
  add(2629,'照片标尺 · 同倍率还原','移动照片上的长度标记。把图片和参照线按相同比例放大，比较实际长度。',[],(s,m,k)=>{
    return [frame()+r(2,j=>{
      const y=48+68*j,x=s*5/(j?m:1);
      return tap(2,1-k,text(45,y+5,j?'实物':'图像',72)+bar(89,y-12,x,22,j?teal:blue)+ruler(89,y+15,240,k?12:6));
    })+text(178,20,k?fmt(s/m)+' mm':s+' mm ÷ '+m,258)+twin(2629,s,m),
      (k?'还原后':'照片上')+' · 图片长 '+s+' mm，倍率 '+m+'，实长约 '+fmt(s/m)+' mm。',
      '已知是等比放大，实长＝图长÷倍数。两行标尺范围相同，读数模式改变分格密度。'];
  });
  for(const [i,A,B,N,U,name]of [[190,40,60,10,'mL','量筒'],[236,-10,0,5,'℃','温标'],[534,1,1.1,5,'g/cm³','密度计'],[2413,0,5,10,'N','测力计']])
    add(i,'局部刻度 · '+name,'只画出两个已知值之间的局部。等分后从 '+A+' 数起，保持格数不变再细分，比较指针对应读数。',[C('显示',['刻度原图','标记分格'])],(n,k,h)=>{
      const m=N*(k+1),F=A+(B-A)*n/m,X=27+306*n/m;
      return [frame()+b(8,12,344,143,paper,11)+ruler(27,80,306,m,k+1)+
        r(m+1,j=>j===0||j===m||h&&j%Math.max(1,Math.ceil(m/6))===0&&j<m-1?
          text(27+306*j/m,113,fmt(A+(B-A)*j/m),48):'')+
        (h?r(m,j=>d(27+(j+.5)*306/m,87,1.6,teal)):'')+
        (i===190?bar(27,51,X-27,17,sea):i===236?d(27,58,14,blood)+bar(27,54,X-27,9,blood):
        i===534?bar(27,51,306,16,ice)+e(X,59,10,15,tan):coil(27,56,X-27,8))+
        arrow(X,57,X,80,orange,3)+grip(X,40,0,306/m)+text(180,141,name+' · '+fmt(F,4)+' '+U,314)+tabs(1,k,labels(i,1)),
        (h?'分格标注':'原图')+' · 每格 '+fmt((B-A)/m,4)+' '+U+'。从 '+A+' 起数 '+n+' 格，读数 '+fmt(F,4)+' '+U+'。',
        '两标记间的差除以 '+m+' 个间隔得到分度值。'+(i===534?'真实密度计的整体刻度不一定均匀，图示只用于比较这段等分刻度。':'本图横向展开局部，不代表仪器真实摆放方向。')];
    });
  for(const [i,M,err,task]of [[31,100,.1,'已知质量 100 g。核对三次称量，加入共同偏差还能靠平均消除吗？'],[228,15.2,.1,'改变第三次的偏离程度，决定是否需要复测。'],[420,8.13,.01,'试着暂去第三次。即使均值相近，能否省略原始记录？'],[2476,12.2,.2,'让第三次与前两次不一致，保留读数再设计复核。'],[2613,8.1,.1,'比较偏离较大的记录和小幅波动。'],[2720,8.1,.1,'保持小车起止标记相同，比较三次用时。']])
    add(i,'重复观测 · 单次偏移与共同偏差',task+' 横轴读数，虚线是共同偏差为零时前两次的均值。',[R('共同偏差',-2,2,0,'小格')],(z,k,q)=>{
      const u=orig(i).unit,B=M+err*q,X=t=>180+(t-M)*135/(orig(i).max+2*err),A=B+(k?0:z/3);
      return [frame()+b(9,8,342,146,paper)+dash(180,9,180,152)+by([B-err,B+err,B+z],(t,j)=>{
        const y=30+j*36;
        return tap(1,1-k,l(29,y,331,y,muted,2)+spot(X(t),y,j===2&&k?muted:teal,6)+text(79,y-7,fmt(t,3)+' '+u,123,slate,12));
      })+l(X(A),16,X(A),119,berry,2)+text(186,143,'均值 '+fmt(A,4)+' '+u,274)+
        rail(0,z,-orig(i).max,orig(i).max,178,24,126)+tabs(1,k,['三次','前两次'],178,178,178),
        labels(i,1)[k]+' · 第三次偏移 '+fmt(z)+' '+u+'，共同偏差 '+mag(q*err)+' '+u+'，均值 '+fmt(A,4)+' '+u+'。',
        '前两条记录以 '+M+' '+u+' 为无偏参照。平均可以减小部分随机波动，不能消除共同偏差。保留异常记录，核对测量方法后再复测。'];
    });


  // Mass readings keep the same tare at both times. A laboratory drawing
  // can show unmatched portions explicitly before density is calculated.
  for(const [i,task]of [[220,'把转移质量与量筒中同一份液体配对。'],[246,'右边视为空杯，左边含杯和水。为什么要相减？'],[509,'取用之后再称。调节剩余读数，观察取用量。'],[514,'先称整杯，再称转移后的杯。检查附在原杯内的液体是否被误算进量筒。']]){
    const kg=i===246,solid=i===509,U=kg?'kg':'g',limit=orig(i).max,beakerSize=kg?200:100;
    add(i,'称量前后 · 对齐同一份',task+' 秤盘为示意读数，杯的质量相同。非空杯的初始与剩余读数须包括杯重。',solid||kg?[C('比较',['总质量','取出部分'])]:[R('量筒读数',10,200,beakerSize,'mL',5)],(a,z,h)=>{
      const m=a-z,base=solid||kg;
      return [frame()+by([a,z],(M,j)=>{
        const x=68+130*j,H=68*M/limit;
        return at(x,84,b(-54,0,108,38,navy,8)+text(0,25,M+' '+U,100,paper,16)+b(-44,-5,88,5,slate)+
          (solid?block(0,-6-H/2,68,Math.max(7,H)):beaker(-30,-76,60,70,kg?(j?0:m*189):H))+
          text(0,59,j?kg?'空杯':'剩余':'初始',94));
      })+at(300,83,base?bar(-26,-m*187/limit/3,52,m*187/limit/3,h?teal:sea)+
        (h?arrow(0,-67,0,-17,orange,3):dash(-29,-68,29,-68)):beaker(-26,-79,52,80,h*.36))+
        text(299,109,base?'差量':h+' mL',94)+text(299,133,fmt(m)+' '+U,99)+twin(i,a,z),
        a+' − '+z+' = '+fmt(m)+' '+U+'。'+(base?h?'比较取出量。':'保留两次读数。':'若量筒 '+h+' mL 与这份样品相同，密度约 '+fmt(m/h)+' g/mL。'),
        i===514?'两次称量相减，留在杯内的部分不会计入转移量。若转移另有损失，不能直接配对。':'两次读数中相同的容器质量相消，不能把总质量直接当作净量。'];
    });
  }
  const beam=(n,a,k=0,U=20,loaded=true)=>{
    const tilt=clamp(a*2,-11,11);
    return p('M148 149L180 76L212 149Z',slate)+arcDots(180,77,56,-117,-63,muted,12)+
      r(9,j=>at(180,77,l(0,-62,0,-54,j===4?berry:slate,2),1,(j-4)*6))+
      at(180,77,l(-128,0,128,0,navy,5)+l(0,0,0,-56,blood,3)+r(2,j=>at(j?114:-114,0,p('M-34 44L0 0L34 44Z','none',slate,1.7)+
        l(-36,44,36,44,teal,5)+(loaded?(j===k?block(0,29,36,29):b(-23,20,46,24,navy)+text(0,37,U+' g',43,paper,13)):''),
        1,-tilt))+
      ruler(-67,0,134,10,2)+grip(-67+26.8*n,0,0,26.8),1,tilt)+d(180,77,5,blue,paper,1.6);
  };
  add(2515,'等臂天平 · 调到平衡','样品固定为 22.5 g。换托盘和右侧等效游码。试着找出秤盘两侧等量时的组合。',[R('砝码总量',18,26,20,'g',.5)],(n,k,m)=>{
    const delta=(k?-1:1)*(m-22.5)+n;
    return [frame()+beam(n,delta,k,m)+text(76,24,delta?delta>0?'右盘偏重':'左盘偏重':'平衡',122)+
      tabs(1,k,labels(2515,1),178,6,182)+rail(2,m,18,26,178,211,119),
      labels(2515,1)[k]+'，砝码 '+m+' g，游码 '+n+' g。'+(delta?'右侧减左侧 '+fmt(delta)+' g。':'两侧平衡，样品质量 22.5 g。'),
      '游码等效作用在右侧。左物右码时样品质量等于砝码加游码。左码右物时应从砝码中减去游码。'];
  });
  for(const i of [118,369])add(i,'天平 · 调零与称量分开','先看空盘，把游码移到零后调偏置。再看已完成调平的称量图，固定样品 22 g 和砝码 20 g。两图独立。',[C('记录',['空载调平','有物称量'])],(n,z,k)=>{
    const D=k?n-2:n+z;
    return [frame()+beam(n,D,0,20,k)+
      tag(76,26,k?D?'调游码':'已平衡':n?'游码先归零':z?'调平衡螺母':'零点正确',126)+
      text(281,28,k?'调平后再称':'偏置 '+mag(z)+' 格',114)+rail(1,z,-2,2,179,26,119)+tabs(2,k,['空盘','称量'],179,168,186),
      '游码 '+n+' g，空载偏置 '+z+' 格。'+(k?D?'称量未平衡。':'平衡，20 + 2 = 22 g。':n?'游码应先归零。':z?'还需调平。':'空载已调平。'),
      k?'本幅按调平完成后画，不能用调平螺母代替游码。':'只有空载并将游码归零后，指针位置才用于判断该不该调平。'];
  });
  for(const i of [9,192,516])add(i,'排水法 · 哪部分进了水',i===9?'给定样品质量 63 g。拖动浸入比例，再模拟残留气泡，观察排水法测得的密度。':'假设石块不吸水、不溶解。把浸入程度调到一半再完全浸没，比较两次读数差。形状按等截面块简化。',
    [R('附着气泡体积',0,5,0,'mL')],(w,V,q,g)=>{
      const H=(V+g)*q/100,Z=w+H,Y=142-Z,T=Y-V*(1-q/100);
      return [frame()+by([w,Z],(v,j)=>at(23+111*j,10,beaker(0,1,80,131,v)+text(40,148,fmt(v)+' mL',102)))+
        b(151,T,37,V,ochre,4)+r(g,j=>d(193,Y-3+j*4,3,ice,blue,1.4))+
        dash(20,142-w,220,142-w)+dash(137,Y,216,Y,teal)+panel(225,13,127,'液面上升',fmt(H)+' mL')+
        text(287,93,'浸入 '+q+'%',113)+rail(2,q,0,100,124,242,93)+twin(i,w,V),
        '水量 '+w+' → '+fmt(Z)+' mL，固体 '+V+' cm³，浸入 '+q+'%，附着气体 '+g+' mL。'+(i===9&&H?'直接用读数差得到 '+fmt(63/H)+' g/cm³。':''),
        q!==100?'尚未完全浸没。这里按固体与附着气泡等比例入水示意。':g?'气泡也排水，读数差偏大，直接算出的密度偏小。':'完全浸没且无气泡，体积差等于样品体积。吸水会破坏这一前提。'];
    });
  for(const i of [2516,2646])add(i,'同一份样品 · 质量和体积',i===2516?'把量筒和称量读数配成同一份，再把均匀样品减半。斜率改变吗？':'以球的外部体积求平均密度。图中等比例缩小两量作比较，再只改变其中一量，观察沉浮趋势。',[C('参照',['同体积','原始点'])],(m,V,k,h)=>{
    const a=k?.5:1,x=26+V*149/orig(i,1).max,y=140-m*115/orig(i).max,z=m/V,
      R=31*Math.cbrt(V*a/orig(i,1).max);
    return [frame()+graph(26,82,151,58,4)+
      dash(h?26:x,140,x,y)+l(26,140,x,y,blue,3)+d(x,y,6,muted)+spot(26+(x-26)*a,140-(140-y)*a,orange,7)+
      text(100,15,'质量 / g',146)+text(105,156,'体积 / cm³',144)+
      tap(2,1-k,i===2516?beaker(222,17,78,101,V*a*4)+text(260,146,fmt(m*a)+' g',138):
        b(201,61,145,90,sea,6)+d(275,z>1?150-R:z===1?101:61,R,sand,ochre,3)+d(275,z>1?150-R:z===1?101:61,R*.65,paper))+
      tag(270,22,fmt(z)+' g/cm³',148)+twin(i,m,V),
      labels(i,2)[k]+' · '+(h?'标原始点':'体积投影')+'，'+fmt(m*a)+' g ÷ '+fmt(V*a)+' cm³，密度 '+fmt(z)+' g/cm³，约 '+fmt(1000*z)+' kg/m³。',
      i===2516?'质量、体积同比例变化，密度不变。只量部分体积却用整份质量会使结果偏大。':'以水密度 1 g/cm³ 比较，忽略其他影响，球'+(z>1?'下沉。':z===1?'可悬浮。':'可漂浮。')+'画面只标沉浮状态，不表示精确浸入深度。'];
  });
  add(19,'密度区间 · 质量能估到多准','密度下界 2400、上界 2600 kg/m³。拖体积与密度。比较相同密度范围为何对应不同的质量误差。',[C('标尺',['总量','放大区间'])],(V,rho,k)=>{
    const m=V*rho,A=2400*V,B=2600*V,X=s=>28+300*(k?(s-A)/(B-A):s/130);
    return [frame()+scaleX(28,107,300,k?A:0,k?B:130,5)+bar(X(A),65,X(B)-X(A),28,mint)+l(X(m),47,X(m),100,berry,3)+
      grip(X(m),47,1,k?1.5:300*V/130)+text(178,22,'估计质量 '+fmt(m)+' kg',284)+text(180,151,'范围 '+fmt(A)+' ～ '+fmt(B)+' kg',238)+
      rail(0,V,.01,.05,179,22,135)+tabs(2,k,['总量','放大'],179,177,171),
      (k?'区间放大':'总量轴')+' · '+V+' m³ × '+rho+' kg/m³ = '+fmt(m)+' kg，范围宽 '+fmt(B-A)+' kg。','密度区间不变，质量范围的宽度与体积成正比。'];
  });
  for(const [i,q]of [[161,'铝箔的单面面积增大，材料总体积固定时厚度怎样变化？'],[370,'相同的排液体积差，在较细的标度杆上能否看得更清？'],[486,'同一份金箔摊开后，平均厚度变了，密度也变了吗？'],[543,'线材的截面和体积都用毫米作基础单位，读出对应长度。'],[697,'液面须回到同一条标线。以水密度为 1 g/cm³，比较排水质量差与固体质量差。']]){
    const m=i===543,foil=i===161||i===486,rod=i===370||i===697;
    add(i,'同一体积 · 沿哪个方向展开',q+' 各方向使用不同的放大比例。',i===697?[R('样品质量差',.1,.8,.4,'g',.1)]:[C('对照',['原示意','等体积双倍面积'])],(S,V,k)=>{
      const A=k&&i!==697?2*S:S,L=V/A,h=L/(orig(i,1).max/orig(i).min),w=50*Math.sqrt(A/orig(i).max);
      return [frame()+b(9,9,174,145,paper)+tap(i===697?0:2,i===697?orig(i).start:1-k,
        foil?at(92,103,p('M-'+w+' 0V-'+(h*68)+'H'+w+'V0Z',tan,ochre)+p('M-'+w+' -'+(h*68)+'l14 -15h'+(2*w)+'l-14 15Z',sand,ochre,1.5)):
        rod?at(91,129,b(-w/2,-104,w,111,ice,6,navy)+b(-w/2,-96*h,w,96*h,sea,0)+l(-52,0,52,0,slate,2)+l(-53,-h*96,53,-h*96,orange,3)):
        b(24,79-w*.39,141*h,w*.78,sand,5,ochre,1.7)+e(24+141*h,79,10,w*.39,tan,ochre,1.6))+
        panel(194,13,154,rod?'标线间距':foil?'平均厚度':'总长度',fmt(L*(m?1:10),5)+' mm')+
        panel(194,84,154,i===697?'固体密度':'实际截面积',i===697?fmt(k/V)+' g/cm³':fmt(A)+(m?' mm²':' cm²'))+(i===697?bar(205,141,k*160,7,teal):'')+twin(i,S,V),
        '原截面积 '+S+'，体积 '+V+'，'+(i===697?'样品质量差 '+k+' g，排水质量差 '+V+' g。':k?'面积改为两倍。':'原图。')+'对应长度 '+fmt(L*(m?1:10),5)+' mm。',
        i===697?'当质量差确实取自同一样品及其排水时，密度为质量差之比乘水的密度，即 '+fmt(k/V)+' g/cm³。细杆让同样的液量更容易辨认。':'长度＝体积÷实际截面积。体积一定、面积加倍，长度减半。材料质量和体积不变时密度不变。'];
    });
  }
  for(const [i,name,rho] of [[751,'蜡块',.9],[860,'铝',2.7],[1083,'气体样品',1.2],[1285,'钛',4.5]]){
    const U=orig(i).unit;
    add(i,'同温同条件 · 两次取样','左列取'+name+'密度 '+rho+' g/'+U+'。改变复测体积，或另换一种材料做同体积对照。示意质量不含容器。',[C('复测样品',['同材料','密度翻倍'])],(a,z,k)=>{
      return [frame()+by([a,z],(V,j)=>{
        const q=rho*(1+j*k),m=V*q,H=V*78/orig(i).max;
        return tap(2,1-k,at(90+j*177,18,beaker(-43,7,86,87,H,j&&k?teal:sea)+
          text(0,0,V+' '+U,136)+bar(-68,105,136*m/(2*orig(i).max*rho),10,j?orange:blue)+text(0,135,fmt(m)+' g',144)));
      })+twin(i,a,z),
      '两次体积 '+a+'、'+z+' '+U+'，质量 '+fmt(a*rho)+'、'+fmt(z*rho*(k+1))+' g。两次密度 '+rho+'、'+fmt(rho*(k+1))+' g/'+U+'。',
      '取样量变化不改变同种均匀材料在相同条件下的密度。'+(k?'同体积可直接比较质量，不同体积要先求质量体积比。':'质量和体积成正比。')];
    });
  }

  // Coordinates of force vectors are in the laboratory frame.
  for(const i of [163,279,487,490])add(i,'测重台 · 斜率与地点','拖动横轴质量，对照两组点。点按地点，同一物体的重力箭头和斜率怎样改变？',[R('对照质量',.2,4,3,'kg',.2)],(m,k,M)=>{
    const g=[9.8,1.6,10][k],G=m*g,F=M*g,moon=k===1,X=122+52*m,Y=131-2.4*G;
    return [frame()+graph(109,80,239,75)+l(122,28,122,131,navy,2)+scaleX(122,131,208,0,4,4)+
      text(134,22,'G / N',50)+text(309,116,'m / kg',50)+trace(122,131,208,v=>v*9.6*g,blue,4)+
      dash(X,Y,X,131)+dash(122,Y,X,Y)+spot(122+52*M,131-F*2.4,orange,7)+grip(X,Y,0,52)+
      at(53,61,d(0,0,41,moon?muted:sky)+r(6,j=>d(24*cos(60*j),23*sin(60*j),4+j%3,moon?slate:grass)))+
      block(53,49,26+6*m,26+6*m)+arrow(53,49,53,49+G*1.7,blood,3)+d(53,49,3,navy)+tag(53,137,fmt(G)+' N',94)+tabs(1,k,['地球','月面','地球近似']),
      '蓝线斜率 '+g+' N/kg。绿点 '+m+' kg 对应 '+fmt(G)+' N，橙点 '+M+' kg 对应 '+fmt(F)+' N。',
      'G = mg。同地同一模型下，两组 G/m 相等。改变地点不会改变质量。均匀方块的重心在中心，红箭头表示重力。'];
  });
  const sphere=(x,y,R,c=teal)=>d(x,y,R,c,navy,1.4)+e(x-.25*R,y-.36*R,.43*R,.22*R,'#ffffffaa');
  for(const i of [359,458,542,2423])add(i,'竖直运动 · 分离力与速度','观察同一小球在三个时刻的快照，点球选时刻，红箭头从重心出发，蓝箭头表示速度。忽略空气作用。',[R('距最高点时间差',.2,1,.7,'s',.1)],(k,m,t0)=>{
    const y=29+57*t0*t0,v=(1-k)*10*t0;
    return [frame(ice)+cloud(45,17,.53)+cloud(306,49,.63)+ground(0,151)+r(3,j=>{
      const x=60+j*120,h=j===1?29:y;
      return tap(0,j,dash(x,21,x,145)+dim(sphere(x,h,13+m)+arrow(x,h,x,h+12*m,blood,3.2)+
        (j===1?d(x+28,h,4,blue):arrow(x+28,h,x+28,h+50*(j-1)*t0,blue,3)),j===k?1:.45)+(j===k?target(x,h,17+m):''));
    })+tag(180,126,10*m+' N ↓',89,blood)+tabs(0,k,labels(i)),
    'g 取 10 N/kg。'+labels(i)[k]+'时速度 '+mag(v)+' m/s（向上为正），重力 '+10*m+' N。另侧快照与最高点相隔 '+t0+' s。',
    '抛出后只有地球的吸引，方向始终竖直向下。最高点瞬时速度为零，重力仍使速度继续向下改变。'];
  });
  for(const i of [274,540])add(i,'找竖直 · 铅垂与坡面','拖动坡角。让物边沿着坡面法线，和自由静止的铅垂线比。',[C('物边',['沿法线','竖直物边'])],(a,k,v)=>{
    const X=119,Y=124;
    return [frame()+at(X,Y,ground(-101,0,202)+(!v?p('M-36 0V-85H-24V0Z',sand,ochre,1.5):'')+
      (k!==0?l(0,0,0,-109,teal,4)+p('M0 -12H12V0','none',teal,1.6):''),1,a)+
      (v?b(89,36,10,Y-12*cos(a)-36,sand,2,ochre,1.5):'')+
      (k!==1?l(X,13,X,Y,berry,2.4)+p('M110 102H128L119 125Z',blood,berry,1.5):'')+
      panel(231,10,122,'夹角',Math.abs(a)+'°')+tabs(1,k,['悬线','法线','两者'],91,222,131)+choice(2,v,v?'竖直物边':'沿法线',287,136,117)+rail(0,a,-30,30),
      '倾角 '+a+'°，显示'+labels(i,1)[k]+'。铅垂线与法线相差 '+Math.abs(a)+'°，物边偏离竖直 '+(v?0:Math.abs(a))+'°。',
      '悬线静止时沿竖直方向。物边与悬线平行，才可判断物边竖直。图中红色表示铅垂，绿色表示法线。'];
  });
  add(79,'平衡边界 · 支撑面不变','缓慢倾斜且无滑动。拖动坡角，比较红色作用线与底边的交点。临界以后保留原姿态。',[],(a,h)=>{
    const v=H=>H*Math.tan(rad(a)),state=H=>v(H)>26/9?'越界':'未越界';
    return [frame()+by([4,h],(H,j)=>at(86+178*j,111,at(0,0,ground(-60,0,132)+b(-26,-88,52,88,j?ice:sand,4,slate,2)+
      arrow(0,-9*H,9*v(H),0,blood)+l(-26,0,26,0,teal,5)+spot(0,-9*H,navy)+spot(9*v(H),0,blood),.89,a)+
      tag(-45,-86,(j?'乙':'甲')+state(H),75,state(H)==='越界'?blood:teal)))+twin(79,a,h),
      '倾角 '+a+'°。甲偏移 '+fmt(v(4))+' 格，乙高 '+h+' 格，偏移 '+fmt(v(h))+' 格。',
      '支撑半宽约 2.89 格。偏移量为重心高度乘倾角的正切。甲'+state(4)+'，乙'+state(h)+'，越界才有翻倒趋势。'];
  });
  add(673,'两次悬挂 · 找出交点','点左孔或右孔自由悬挂。把两次迹线叠回同一个薄片，观察交点。',[],(j,k)=>{
    const line=j=>l(j?49:-49,-36,j?-49:49,36,j?blood:blue,2.7),card=b(-65,-49,130,98,sand,5,ochre,1.6)+r(2,q=>tap(0,q,d(q?49:-49,-36,8,q===j?navy:paper,navy,2)));
    return [frame()+at(87,85,card+line(j),.83,(j?-1:1)*Math.atan2(49,36)*180/Math.PI)+
      at(264,84,card+line(j)+(k?line(k-1):'')+(k&&k-1!==j?target(0,0,9):''))+
      text(87,19,'自由静止',132)+text(264,19,'叠回原图',132)+tabs(1,k,['无第二次','叠左孔','叠右孔']),
      '首次取'+labels(673)[j]+'，第二次'+labels(673,1)[k]+'。'+(k&&k-1!==j?'交点给出重心。':'只有一条独立迹线。'),
      '静止时悬点和重心在同一条竖直线上。换到另一个悬点，才会得到两条不平行的迹线。'];
  });
  for(const i of [344,623,635])add(i,'重力势能 · 共同零面','用两个相等质量的物体。拖动块改变高度，拖黄色虚线改变势能零点。',[R('每块质量',1,4,1,'kg')],(a,z,h,m)=>{
    const A=10*m*(a-h),B=10*m*(z-h),q=108/orig(i).max,Y=143-q*h;
    return [frame()+p('M0 138L104 36L145 82L173 21L242 138Z',mint)+ground(0,146,195)+
      by([a,z],(v,j)=>at(51+81*j,143-q*v,b(-21,-14,42,28,j?sand:ice,5,slate)+grip(0,0,j,-q,true)+text(0,-19,j?'乙':'甲',46)))+
      drag(2,l(5,Y,197,Y,ochre,3,'6 4'),-q,true)+grip(189,Y,2,-q,true)+panel(215,9,136,'甲',fmt(A)+' J')+panel(215,74,136,'乙',fmt(B)+' J')+
      tag(278,151,mag(B-A)+' J',135)+rail(3,m,1,4,181),
      '各 '+m+' kg，零面 '+h+' m。甲 '+a+' m，对应 '+fmt(A)+' J。乙 '+z+' m，对应 '+fmt(B)+' J。乙减甲 '+fmt(B-A)+' J。',
      '以质心计高度，重力势能＝质量 × 10 N/kg × 相对高度。两物体质量相等，改变共同零面不改变势能差。'];
  });
  add(2343,'落地与回弹 · 能量账本','初动能可调的球向下经过 1 m 处，比较落地前后和回弹最高处。忽略空气阻力。',[C('快照',['初始','触地前','碰撞后','最高点'],3)],(E,P,k)=>{
    const A=E+10,L=A*P/100,B=A-L,h=[1,0,0,B/10][k],K=[E,A,B,0][k];
    return [frame()+ground(4,146,150)+r(5,j=>dash(7,135-j*26,145,135-j*26))+
      arrow(30,83,30,128,blue)+arrow(126,135,126,135-B*5.2,teal)+sphere(78,135-h*52,11,k<2?blue:teal)+
      by([[10*h,'势能',teal],[K,'动能',tan],[k>=2?L:0,'损耗',blood]],([v,s,c],j)=>text(219,30+j*49,s+' '+fmt(v)+' J',127)+bar(171,37+j*49,8.5*v,9,c))+
      tabs(2,k,['初始','触地前','碰撞后','最高点']),
      '初动能 '+E+' J，触地前 '+A+' J，碰撞损失 '+P+'%（'+fmt(L)+' J）。当前高度 '+fmt(h)+' m，动能 '+fmt(K)+' J。',
      '质量 1 kg，g 取 10 N/kg。碰撞后 '+fmt(B)+' J 动能全部转为重力势能时，反弹高度 '+fmt(B/10)+' m。'];
  });
  add(2538,'制动轨道 · 动能转移','水平轨道上的恒定阻力做负功。拖动滑行进度看动能逐段减少，下面的刻度表示米。',[R('已走距离比例',0,100,50,'%')],(m,v,F,k)=>{
    const K=m*v*v/2,D=K/F,U=K*k/100,X=43+D*k*.055;
    return [frame()+scaleX(43,125,275,0,50,5)+l(43,118,43+D*5.5,118,muted,6)+l(43,118,X,118,teal,6)+
      cast(X,96,.7)+grip(X,91,3,Math.max(.25,D*.055))+tag(90,29,'初动能 '+fmt(K)+' J',154)+tag(269,29,'剩余 '+fmt(K-U)+' J',154)+
      bar(20,51,K*6.4,8,muted)+bar(20,51,(K-U)*6.4,8,gold)+rail(3,k,0,100),
      m+' kg 小车初速 '+v+' m/s，恒阻力 '+F+' N。进度 '+k+'%，阻力做功 '+fmt(-U)+' J。',
      '初动能 ½mv² = '+fmt(K)+' J。停止距离等于初动能除以阻力，为 '+fmt(D)+' m。速度加倍，初动能变为四倍。'];
  });
  for(const i of [107,325,522])add(i,i===107?'按键复位与示值':'弹簧 · 力与储能','拖动端头跨过虚线，左右观察回复力和储能曲线。可切回原长比较。',[C('曲线',['弹性势能','回复力'])],(x,k,j)=>{
    const v=k?0:x,X=42+8*(12+v),Y=84+(j?v*8:52-v*v*3);
    return [frame()+b(24,34,18,96,slate)+dash(138,27,138,142)+coil(42,82,X-42)+block(X,82,24,i===107?65:37)+
      arrow(X,53,X-9*v,53,blood,3.3)+grip(X,82,0,8)+spot(138+8*x,130,teal)+graph(218,83,131,67,6)+
      trace(229,84,108,t=>j?48-96*t:(12*t-6)**2*3-52,plum)+spot(283+v*9,Y,orange)+
      tap(2,1-j,tag(281,19,j?fmt(-v)+' N':fmt(v*v/200)+' J',112))+tabs(1,k,['保留形变','恢复原长']),
      '设定形变 '+mag(x)+' cm。'+labels(i,1)[k]+'时，长 '+(12+v)+' cm，向右为正，回复力 '+fmt(-v)+' N，'+(j?'力图':'能量图')+'对应储能 '+fmt(v*v/200)+' J。',
      '原长 12 cm，劲度系数 100 N/m，伸长与压缩都能储能。'+(i===107?'复位利用回弹，示值利用形变大小。':'在弹性限度内，回复力指向原长位置。')];
  });
  for(const i of [150,515])add(i,'球与网 · 放大接触面','拖动小球改变网面下陷，比较两个物体间的弹力。箭头只标接触力。',[R('等效劲度',1,4,2,'N/cm')],(D,k,K)=>{
    const y=75+D*6,F=D*K;
    return [frame()+r(2,j=>b(24+296*j,64,16,90,slate))+ground(13,155,332)+dash(36,75,324,75)+
      r(5,j=>p('M33 '+(72+j*2)+'Q80 '+(72+j*2)+' 138 '+(y-2+j*2)+'H222Q280 '+(72+j*2)+' 327 '+(72+j*2),'none',jade,1.4))+
      sphere(180,y-23,23,sand)+(k!==1?arrow(156,y-3,156,y-3-F*2.3,blue,3.6):'')+(k!==0?arrow(210,y+3,210,y+3+F*1.15,blood,3.6):'')+
      tag(71,27,F+' N',107,blue)+tag(288,27,fmt(.005*D*F)+' J',115,plum)+bar(242,45,21*K,6,plum)+
      grip(180,y-23,0,6,true)+tabs(1,k,['网对球','球对网','两者']),
      labels(i,1)[k]+' · 下陷 '+D+' cm，等效劲度 '+K+' N/cm。接触弹力大小 '+F+' N，网面储能 '+fmt(.005*D*F)+' J。',
      '模型把网当作线性弹簧。网对球向上，球对网向下，两个力大小相等，分别作用在不同物体上。箭长按各自区域缩放。'];
  });
  add(356,'两端平衡 · 弹簧仍会变长','拖动每端力，分别圈出整个弹簧和右端轻环。缓慢拉伸，忽略重力。',[R('劲度',1,4,1,'N/cm')],(F,k,K)=>{
    const s=F/K,q=45+6*s;
    return [frame()+b(k?165+q:160-q,44,k?32:40+2*q,75,'none',9,teal,2.4)+coil(190-q,82,2*q-20)+
      r(2,j=>d(180+(j?1:-1)*q,82,10,paper,slate,3))+
      arrow(k?170+q:170-q,82,(k?170+q:170-q)-8*F,82,k?blue:blood)+arrow(190+q,82,190+q+8*F,82,blood)+
      tag(180,23,'合力 0 N',117)+text(180,148,'伸长 '+fmt(s)+' cm',170)+rail(0,F,0,6,177,25,149)+tabs(1,k,['整体','轻环'],177,199,154),
      labels(356,1)[k]+'平衡，各端 '+F+' N，劲度 '+K+' N/cm，伸长 '+fmt(s)+' cm。张力 '+F+' N。',
      '同一物体上，两端拉力大小相等、方向相反。合力为零说明运动状态不变，形变仍可存在。'];
  });
  add(123,'等臂配重 · 交集在哪里','拖动配重移过两条允许区间，改变补偿上限，观察共同部分何时消失。',[],(w,k)=>{
    const a=30-k,z=10+k,W=31+6.6*w;
    return [frame()+by([10,30],(v,j)=>text(88+j*180,18,j?'满载 30 N':'空载 10 N',143)+
      bar(31+6.6*Math.max(0,v-k),35+40*j,Math.min(k,v)*6.6+6.6*k+.5,19,j?sea:aqua)+spot(31+6.6*v,45+40*j,navy))+
      (a<=z?b(31+6.6*a,31,Math.max(2,(z-a)*6.6),68,'#fec43555',3,ochre):'')+scaleX(31,120,297,0,45,9)+
      l(W,28,W,120,blood,2)+grip(W,120,0,6.6)+twin(123,w,k),
      '配重 '+w+' N。空载需补偿 '+Math.abs(w-10)+' N，满载需 '+Math.abs(w-30)+' N，上限 '+k+' N。'+(w>=a&&w<=z?'两阶段都允许。':'至少一段超限。'),
      a>z?'两个允许区间没有交集。补偿上限至少达到 10 N 才可能有解。':'两段的共同区间为 '+a+' 至 '+z+' N，包含端点。'];
  });
  add(662,'轮轴 · 省力与距离','比较同轴的两条绳在转动中经过的距离。匀速转动且忽略摩擦，蓝绳下端带 30 N 负载。',[R('转角',0,360,90,'°',15)],(A,B,k)=>{
    const F=30*B/A,D=k*Math.PI/180;
    return [frame()+disc(103,77,3.6*A,slate,k)+d(103,77,3.6*B,sand,ochre,2)+at(103,77,l(0,0,3.6*B,0,ochre,2),1,k)+
      arrow(103-3.6*A,77,103-3.6*A,77+2*F,blood,3)+arrow(103+3.6*B,77,103+3.6*B,137,blue,3)+
      panel(199,7,151,'轮缘力',fmt(F)+' N')+text(275,81,'绳端位移 / cm',133)+bar(199,94,1.27*A*D,12,blood)+bar(199,123,1.27*B*D,12,blue)+twin(662,A,B),
      '轮半径 '+A+' cm，轴半径 '+B+' cm。转 '+k+'°，轮缘绳移 '+fmt(A*D)+' cm，轴绳移 '+fmt(B*D)+' cm。',
      '轮缘力 × '+A+' = 30 × '+B+'，轮缘力为 '+fmt(F)+' N。力臂增大更省力，手也要走过更长的距离。'];
  });
  for(const i of [130,610,658])add(i,i===130?'斜面往返 · 弹簧收放':'回力车 · 储能与行程','拖进度逐段阅读能量条，比较同一位置或不同初始储能。进度只表示过程顺序，忽略损耗。',[R('机械能',5,15,10,'J')],(n,E)=>{
    const ramp=i===130,s=ramp?1-Math.abs(n-50)/50:n/100,K=ramp?E*s*(1-s):E*s,U=ramp?E*(1-s):0,A=E-K-U,
      x=36+202*s,y= (ramp?36+41*s:84);
    return [frame()+l(6,ramp?51.6:107,278,107,slate,5)+ground(278,107,77)+
      (ramp?at(x+26,y+6,coil(0,0,(316-x)*1.02,10),1,11.5)+b(342,70,7,43,navy):coil(264,59,42+45*s,9))+
      cast(x,y,.71,ramp?12:0)+(K<1e-6?'':arrow(x-10,y-28,x+(ramp&&n>50?-30:18),y-28,blue))+
      bar(12,119,336*U/15,11,teal)+bar(12+336*U/15,119,336*A/15,11,plum)+bar(12+336*(A+U)/15,119,336*K/15,11,tan)+
      text(180,150,'重力 '+fmt(U,2)+' · 弹性 '+fmt(A,2)+' · 动能 '+fmt(K,2)+' J',335)+rail(0,n,0,100),
      '进度 '+n+'%，总机械能 '+E+' J。重力势能 '+fmt(U)+' J，弹性势能 '+fmt(A)+' J，动能 '+fmt(K)+' J。',
      ramp?'同位置的往返能量相同。中点最大形变时动能为零，弹簧储能最多。图为能量分配示意。':'回力车将弹性势能逐步转为动能。弹簧小图给出从压缩到释放的过程示意。'];
  });
  for(const i of [883,889,1027])add(i,'材料回弹 · 卸载后再量一次','比较原长、峰值和残余。轻触样条切换恢复情况，核对哪些性质能由尺寸判断。',i===1027?[R('磨耗质量',0,6,2,'g')]:[],(k,x,z,m)=>{
    const r0=z?x/2:0,V=[0,x,r0][k],W=144+10*V;
    return [frame()+ruler(43,43,260,26,2)+dash(183,30,183,122)+dash(183+10*x,30,183+10*x,122,blood)+
      tap(2,1-z,b(39,69,W,30*144/W,teal,7,navy,2)+r(10,j=>l(45+j*W/10,70,45+j*W/10,68+30*144/W,mint,2)))+
      bar(183,110,10*r0,7,blood)+tag(180,139,'形变 '+V+' mm · 恢复 '+(z?50:100)+'%',223)+
      (i===1027?r(m,j=>d(314+(j%2)*13,75+11*Math.floor(j/2),4,slate)):'')+tabs(0,k,labels(i)),
      '峰值形变 '+x+' mm，'+labels(i)[k]+'时形变 '+V+' mm。卸载后残余 '+r0+' mm，恢复 '+(z?50:100)+'%。'+(i===1027?'另有磨耗记录 '+m+' g。':''),
      i===1027?'相同磨耗条件下才能用损失质量比较耐磨性。回弹好不能代替磨耗记录。':i===889?'样条的尺寸恢复能说明弹性表现，天然或合成的来源还要查原料记录。':'可恢复形变说明弹性表现，选作复位件时还要考虑承载范围与使用条件。'];
  });
  // For pressure and buoyancy, take g = 10 N/kg.
  for(const i of [165,308,2297,2690])add(i,'沉浮水槽 · 排液与受力','点画面底部切换完全浸没释放和最终平衡。红色重力与蓝色浮力使用同一比例，假设无吸附，水可进入底部间隙。',[R('物体体积',50,200,150,'cm³',10)],(A,B,k,V)=>{
    const w=54*Math.cbrt(V/150),f=k?Math.min(1,A/B):1,F=f*B*V/1e5,G=A*V/1e5,N=k?Math.max(0,G-F):0,
      Y=k&&A!==B?A<B?60+w*(f-.5):148-w/2:98,
      s=A===B?'悬浮':A<B?k?'漂浮':'上浮':k?'沉底':'下沉';
    return [frame()+beaker(10,14,174,138,92,sky)+block(91,Y,w,w)+
      dim(b(91-w/2,Math.max(60,Y-w/2),w,w*f,teal,2),.35)+dash(9,60,185,60)+
      arrow(78,Y,78,Y-19*F,blue,3.2)+arrow(105,Y,105,Y+19*G,blood,3.2)+
      (N?arrow(123,148,123,148-19*N,pine):'')+panel(200,9,147,'排开液体',fmt(V*f)+' cm³')+
      bar(199,75,F*50,8,blue)+bar(199,91,G*50,8,blood)+tag(275,129,s+' · '+fmt(100*f,1)+'%',149)+
      tabs(2,k,['浸没后放手','最终平衡']),
      '物体 '+A+' kg/m³，液体 '+B+' kg/m³，体积 '+V+' cm³。'+labels(i,2)[k]+'，浮力 '+fmt(F)+' N，重力 '+fmt(G)+' N，'+s+'。'+(N?'底部支持力 '+fmt(N)+' N。':''),
      '浮力等于排开液体所受重力。'+(A<B?'完全浸没时浮力更大，漂浮时两力相等，浸入比例为物体与液体的密度比。':A>B?'沉底也受浮力，重力与浮力之差由底部支持力平衡。':'两种密度相同，完全浸没时两力平衡。')];
  });
  add(2719,'双记录 · 浮力核账','拖动两条独立记录，左边来自示数差，右边来自排水重量。核对两侧是否相符。',[R('允许偏差',0,.3,.1,'N',.1)],(F,G,s)=>{
    const A=3.2-F,v=A-G;
    return [frame()+beaker(20,56,107,81,60,sky)+l(73,7,73,84,navy,2)+b(62,6,22,47,paper,4,slate)+
      at(73,9,coil(0,0,12+8*F,6),1,90)+block(73,98)+beaker(240,18,93,118,G*33)+
      bar(151,136-A*32,19,A*32,teal)+bar(192,136-G*32,19,G*32,sea)+dash(132,136-A*32,228,136-A*32)+
      b(186,136-(A+s)*32,32,Math.max(1,64*s),'none',1,ochre,1.7)+text(77,154,fmt(A)+' N',112)+text(282,154,G+' N',112)+twin(2719,F,G),
      '空气读数 3.2 N，水中 '+F+' N，差值 '+fmt(A)+' N，排水重 '+G+' N。偏差 '+fmt(v)+' N，'+(Math.abs(v)<=s+1e-8?'在':'超出')+'所设 '+s+' N 范围。',
      '静止悬挂、无其他接触时，浮力等于读数差。对照独立的排水重记录，超差时先复核记录条件。'];
  });
  add(2327,'液体压强 · 转动测头','上下拖测头并切换薄膜朝向，压强只计液体本身。横条表示相对大小。',[],(h,rho,k)=>{
    const P=rho*h/10,Y=38+3.3*h;
    return [frame()+beaker(11,12,168,139,113,sky)+dash(12,Y,184,Y)+
      tap(2,(k+1)%3,at(92,Y,b(-17,-16,35,32,paper,5,navy,2)+l(-18,-14,-18,14,blood,4)+
        arrow(-24-P/98,0,-20,0,blue,3),1,k*90))+
      grip(157,Y,0,3.3,true)+panel(197,11,148,'液体压强',fmt(P)+' Pa')+bar(197,74,P*.038,10,blue)+
      panel(197,97,148,'竖直深度',h+' cm')+tabs(2,k,['朝左','朝上','朝右']),
      '深度 '+h+' cm，密度 '+rho+' kg/m³，薄膜朝'+labels(2327,2)[k]+'。液体压强 '+fmt(P)+' Pa。',
      'p = ρgh，深度要用米。静液体中同一点各方向压强相等，改变薄膜朝向不改变读数。'];
  });
  const bowl=(x,y,w,H,k=sky)=>b(x,y-H,w,H,k,0)+e(x+w/2,y-H,w/2,2,paper,blue);
  for(const i of [2398,2549,491,672])add(i,({2398:'液柱压差 · 等效水头',2549:'倒扣的杯口 · 纸片受力',491:'两个半球 · 压力合力',672:'大气压能否承担载荷'})[i],
    '外压取 100 kPa。拖动内压和投影面积，比较内外压力差。'+(i===2549?'内压指水面上方气压，忽略纸重和边缘作用。':'按投影面积计算一侧的合力。'),
    i===2549?[R('水深',0,30,12,'cm')]:i===672?[R('载荷',5,100,25,'N',5)]:[],(P,A,H)=>{
    const F=(100-P)*A/10,W=15*Math.sqrt(A),D=100-P;
    let scene='',s='';
    if(i===491||i===672){
      scene=d(97,80,W,paper,slate,5)+d(97,80,W-5,ice)+l(97,80-W-5,97,85+W,navy,4)+
        r(2,j=>{const q=j?1:-1;return arrow(97+q*(W+7+.33*F),80,97+q*(W+6),80,blood,3)+
          (H?arrow(97+q*(W+5),65,97+q*(W+6+.33*H),65,teal):'');})+bar(34,140,1.3*P,8,blue);
      s=H?'载荷 '+H+' N。'+(H>F?'超过当前压差能提供的力。':'理想压差足够。'):'半球每侧受到的合力大小相同。';
    }else if(i===2549){
      const N=F-H*A/100;
      scene=b(99-W,14,2*W,107,ice,3,slate,2)+b(99-W,121-2.9*H,2*W,2.9*H,sky,0)+
        b(86-W,N>=-1e-9?121:135,26+2*W,5,ochre,1)+arrow(85,155,85,126,blue)+arrow(112,118-P*.48,112,118,blood)+
        l(98-W,29,98-W+P*.25,29,blue,4);
      s='水深 '+H+' cm，扣除水重后向上合力 '+fmt(N)+' N，'+(N>=-1e-9?'有支撑条件。':'支撑不足。');
    }else{
      scene=bowl(31,140,22+W,66-D*.5)+bowl(108,140,22+W,66+D*.5)+b(31,132,99+W,12,sky)+
        poly([[31,10],[31,144],[130+W,144],[130+W,10]],navy)+poly([[53+W,10],[53+W,132],[108,132],[108,10]],navy)+
        dash(8,74-D*.5,190,74-D*.5)+dash(8,74+D*.5,190,74+D*.5);
      s='右侧接内压，左侧接外压。静止时等效水柱高差 '+fmt(D/10)+' m。';
    }
    return [frame()+scene+panel(198,10,151,'外压减内压',D+' kPa')+panel(198,81,151,'压差提供的力',fmt(F)+' N')+twin(i,P,A),
      '内压 '+P+' kPa，投影 '+A+' cm²，压差 '+D+' kPa，力 '+fmt(F)+' N。'+s,
      '1 kPa × 1 cm² 对应 0.1 N。内部为真空时，在此面积上大气最多提供 '+10*A+' N。'+(i===2549?'纸边漏气会减小压差，不能仅凭一次现象推断所有杯口。':'')];
  });
  for(const i of [2582,506])add(i,'实际接触面 · 读出单位面积压力','拖动压力和接触面积。观察表面压力箭头和单位面积的受力，示意图不按真实长度比例。',i===506?[C('显示',['原量','压强'])]:[],(F,A,k)=>{
    const W=150*Math.sqrt(A/orig(i,1).max),P=F*(i===506?1:10000)/A,Y=48-35*F/orig(i).max,U=i===506?'m²':'cm²';
    return [frame()+ground(6,119,187)+block(100,84,W,64)+arrow(100,Y,100,50,blood,4)+
      r(Math.ceil(W/15),j=>arrow(100-W/2+(j+.5)*W/Math.ceil(W/15),120,100-W/2+(j+.5)*W/Math.ceil(W/15),120+32*P/(P+100/orig(i,1).max),teal,2))+
      tap(2,1-k,panel(205,24,143,k?'p = F / S':'F 与 S',k?fmt(P)+' Pa':F+' N ÷ '+A+' '+U)+bar(205,93,141*(k?P/(P+(i===506?5:2000)):F/orig(i).max),12,k?blue:teal)+
      tag(276,139,k?'显示原量':'显示压强',k?113:121))+twin(i,F,A),
      (k?'压强':'原量')+' · '+F+' N ÷ '+fmt(A/(i===506?1:10000),4)+' m² = '+fmt(P)+' Pa。',
      '1 Pa 是每平方米承受 1 N 的压力。面积 '+A+' '+U+'。相同压力下，接触面积加倍，压强减半。'];
  });
  add(473,'气压计 · 沿管长和竖直高差','拖动斜管的长度，核对液柱顶端与槽中液面的竖直距离。这里只研究示意图。',[C('追踪',['竖直高度','管内长度'])],(L,k)=>{
    const X=47+1.48*Math.sqrt(L*L-75*75);
    return [frame()+beaker(8,101,87,53,22,sky)+l(47,132,X,21,navy,17)+l(47,132,X,21,sky,12)+
      dash(X,21,326,21)+dash(56,132,326,132)+l(313,21,313,132,k?slate:blood,k?2:4)+
      tap(1,1-k,l(47,132,X,21,k?ochre:blue,k?4:1.3)+tag(237,83,k?L+' cm':'75 cm',99,k?ochre:blue))+
      rail(0,L,75,150),'沿管 '+L+' cm，竖直高差 75 cm。正在标出'+(k?'管内长度。':'竖直高度。'),
      '外界气压与竖直高差对应。斜管变长时水平距离为 '+fmt(Math.sqrt(L*L-75*75),1)+' cm，液面高度差不变。'];
  });
  add(305,'连通器 · 看体积守恒','拖动进度，观察两边是否同时到达红色虚线。右侧管宽表示相对截面积。',[],(A,k)=>{
    const h=(9+3*A)/(1+A),L=9+(h-9)*k/100,H=3+(h-3)*k/100;
    return [frame()+bowl(31,142,58,12*L)+bowl(150,142,58*A,12*H)+b(31,141,119+58*A,14,sky,0)+
      poly([[31,20],[31,155],[150+58*A,155],[150+58*A,20]],navy)+poly([[89,20],[89,141],[150,141],[150,20]],navy)+
      dash(10,142-12*h,347,142-12*h,blood)+text(60,20,fmt(L)+' cm',72)+text(150+29*A,20,fmt(H)+' cm',100)+
      arrow(93,148,93+50*(1-k/100),148,blue)+twin(305,A,k),
      '面积比 1∶'+A+'，进度 '+k+'%，左高 '+fmt(L)+' cm，右高 '+fmt(H)+' cm。相差 '+fmt(L-H)+' cm。',
      '两面都通大气，同种液体静止时必须等高。水量不变，共同高度为 (9＋3×'+A+') ÷ (1＋'+A+') = '+fmt(h)+' cm。'];
  });
  for(const i of [311,504])add(i,'船闸 · 室内水位联动','点选与闸室连通的水池。拖动趋稳进度，比较同一底面处任一闸门两侧的水位差。',[],(k,h,t0)=>{
    const H=i===311?30:13,L=i===311?18:8,U=i===311?'cm':'m',Z=h+([h,L,H][k]-h)*t0/100,q=82/H;
    return [frame(ice)+by([H,Z,L],(v,j)=>b(6+116*j,145-q*v,112,q*v,sea,0)+tag(62+116*j,19,fmt(v,1)+' '+U,93))+
      ground(6,145,344)+r(2,j=>b(113+j*116,39,13,106,slate,2)+(k===2-j?b(108+j*116,132,23,10,aqua,1):''))+
      dash(129,145-q*h,229,145-q*h)+boat(178,136-q*Z,.62)+bar(9,151,t0*3.42,5,teal)+tabs(0,k,['隔离','通低池','通高池']),
      labels(i)[k]+'，由 '+h+' '+U+' 开始，进度 '+t0+'%。室内 '+fmt(Z)+' '+U+'，左、右水位差分别为 '+fmt(H-Z)+'、'+fmt(Z-L)+' '+U+'（左减右）。',
      '只连通一侧，稳定后与该侧齐平。两池视为足够大。隔离时水位不变。进度表示高度变化的比例。'];
  });
  add(525,'吸管 · 压差托起液柱','拖动压差，量出管内液面高出杯面的距离。换一种液体后在相同压差下再读一次。',[R('液体密度',800,1200,1000,'kg/m³',100)],(P,D)=>{
    const h=P*10000/D,Y=111-4*h;
    return [frame()+beaker(13,73,183,82,44,sky)+b(84,Y,37,143-Y,sky,1)+r(2,j=>l(84+37*j,11,84+37*j,146,navy,3))+
      dash(55,Y,197,Y)+dash(55,111,197,111)+arrow(46,101-36*P,46,108,blue)+panel(212,28,137,'液面高差',fmt(h)+' cm')+
      panel(212,91,137,'内外压差',P+' kPa')+pairRails([P,0,1.8],[D,800,1200]),
      '杯面气压比管内高 '+P+' kPa，液体密度 '+D+' kg/m³，静止时液面相差 '+fmt(h)+' cm。',
      '用 Δp = ρgh 得 h。减小管内压强，外部气压就能把液柱推得更高。这里忽略毛细现象。'];
  });
  // Magnetic fields in plan view. Dots point out, crosses in.
  const axisMark=(x,y,z,c=navy,R=12)=>d(x,y,R,paper,c,2)+(z===0?'':z>0?d(x,y,R*.32,c):at(x,y,l(-R*.5,0,R*.5,0,c,2)+l(0,-R*.5,0,R*.5,c,2),1,45));
  const gauge=(x,y,n,unit='G',R=58)=>at(x,y,b(-67,-66,134,103,paper,10,slate)+arcDots(0,8,R,210,330,muted,9)+
    r(13,j=>at(0,8,l(0,-R-5,0,-R+(j%3?4:9),slate,j%3?1.3:2.3)+
      (j%6?'':at(0,-R+17,text(0,4,j===0?'−':j===6?'0':'＋',17),1,60-10*j)),1,-60+j*10))+
    at(0,8,l(0,5,0,-R-3,blood,2.7),1,n*10)+spot(0,8,navy,4)+text(0,29,unit,106));
  const compass=(x,y,a,z=0,q=1)=>at(x,y,d(0,0,71,paper,slate,2)+d(0,0,48,pale,muted,1)+
    at(0,0,r(36,j=>at(0,0,l(0,-47,0,j%3?-44:-41,slate,1.5),1,10*j))+
      r(4,j=>at(0,0,text(0,-52,'北东南西'[j],25,j?ink:blood,16),1,90*j)),1,z)+
    at(0,0,p('M0 -42L9 0H-9Z',blood)+p('M0 42L9 0H-9Z',blue),1,a)+spot(0,0,gold,5),q);
  const magnet=(x,y,k=0)=>at(x,y,b(-36,-13,72,26,blue,2,navy)+b(k?0:-36,-13,36,26,blood,2)+
    text(-18,5,k?'S':'N',23,paper)+text(18,5,k?'N':'S',23,paper));
  add(61,'闭合导轨 · 反向对照','点磁场和导体运动方向，比较红色电流箭头。拖动活动导体的位置，磁场均匀且仅活动段在运动。',[R('活动边位置',0,8,4,'格')],(v,k,x)=>{
    const X=140+9*x,u=v===k?-1:1;
    return [frame()+b(18,35,224,107,paper,6)+r(12,j=>axisMark(45+54*(j%4),55+33*Math.floor(j/4),k?1:-1,teal,8))+
      poly([[231,33],[18,33],[18,143],[231,143]],navy,4)+l(X,27,X,151,ochre,7)+arrow(X,87-35*u,X,87+35*u,blood,3.6)+
      arrow(X,16,X+(v?-30:30),16,blue,3)+grip(X,142,2,9)+
      tag(297,48,'I '+(u>0?'向下':'向上'),96,blood)+tag(297,97,'第 '+x+' 格',96)+
      tabs(0,v,['向右','向左'],176,5,166)+tabs(1,k,['场向里','场向外'],176,173,182),
      '第 '+x+' 格，导体'+labels(61)[v]+'运动，磁场'+labels(61,1)[k]+'，感应电流向'+(u>0?'下。':'上。'),
      '运动方向或磁场单独反转，电流方向反转。二者同时反转，感应电流方向保留。'];
  });
  add(99,'罗盘 · 局部场叠加','拖动磁扣，点击移走后比较针的位置。以向北的地磁场为一个单位，局部场向东，采用距离三次方反比示意。',[R('相对磁性',1,4,2,'格')],(x,k,m)=>{
    const y=k?0:4*m/x**3,a=Math.atan(y)*180/Math.PI,X=171+x*21;
    return [frame()+compass(81,82,a)+arrow(81,82,81,46,teal)+arrow(81,46,81+Math.min(55,36*y),46,blood)+
      tag(257,24,'偏东 '+fmt(a,1)+'°',162)+dim(magnet(X,88,1),k?.14:1)+bar(186,119,m*31,7,tan)+
      grip(X,143,0,21)+tabs(1,k,['保留磁扣','移走复测']),
      '距离 '+x+' 格，磁性 '+m+' 格，'+labels(99,1)[k]+'后，局部场 '+fmt(y)+' 单位。红针偏东约 '+fmt(a,1)+'°。',
      '地磁场和局部场合成后决定指向。图中分量箭头限长。移走近旁磁源后再比较同一位置，可检验干扰。'];
  });
  add(2338,'指南针 · 转盘与指针','拖动方位盘，不要把盘面“北”和指针混在一起。点击测点模拟附近磁场变化。',[C('观察',['整机','分开外壳'])],(a,k,v)=>{
    const n=[0,35,-60][k];
    return [frame()+compass(92,81,n,a)+
      tap(2,1-v,d(92+v*112,81,v?34:74,'#ffffff16',teal,2)+e(79+v*112,49+v*19,v?12:17,4,'#ffffffaa'))+
      panel(241,22,110,'针相对盘面',mag(n-a)+'°')+tabs(1,k,['基准','甲','乙'],119,230,125)+rail(0,a,-90,90),
      labels(2338,1)[k]+' · '+(v?'分开外壳':'整机')+'。针向 '+n+'°，盘面转 '+a+'°，相对刻度差 '+mag(n-a)+'°。',
      '罩壳保护内部，支架允许指针转动，方位盘帮助读数。旋转底盘不会改变外部磁场。基准点的红针才对着图上方。'];
  });
  add(550,'通电前后 · 同一位置吗','点按右针切换通电状态。保持方位盘不动，比较针和导线的间距是否也发生变化。',[C('电流方向',['向南','向北'])],(k,z,v)=>{
    const a=(v?-1:1)*k*(z?12:45);
    return [frame()+by([0,a],(u,j)=>at(83+j*176,88,(j?tap(0,1-k,compass(0,0,u,0,.83)):compass(0,0,u,0,.83))+
      (j?arrow(62+(z?19:0),v?39:-39,62+(z?19:0),v?-39:39,k?blood:muted):l(62,-39,62,39,muted,3))+
      text(0,-66,j?labels(550)[k]:'首次断电',125)))+tabs(1,z,['同一测点','移到远处']),
      '第二次'+labels(550)[k]+'，电流方向设为'+(v?'向北':'向南')+'，'+labels(550,1)[z]+'，模型偏角 '+mag(a)+'°。',
      '导线在针上方，右侧箭头示意电流方向。'+(z?'测点也变了，不能只用通断解释。':k?'同一测点通断前后指向不同，支持电流能产生磁场。':'还未比较通电。')];
  });
  add(156,'线圈与磁体 · 看相对间距','选运动方式后拖动观察进度。表针只表示当下方向，点磁体切换近端极性。',[C('磁极',['S 极靠线圈','N 极靠线圈'])],(k,n,v)=>{
    const X=48+4*[n,4,n,10-n][k],Z=186+4*(k===2?n:0),gap=(Z-X-52)/4,M=[1,0,0,-1][k]*(v?-1:1);
    return [frame()+tap(2,1-v,magnet(X,65,v))+b(X+37,57,4*gap,16,v?rose:ice)+
      r(6,j=>e(Z-14+5*j,65,6,26,'none',ochre,2))+l(14,96,248,96,slate,2)+
      at(298,67,gauge(0,0,4*M),.78)+bar(16,110,139/(1+(gap/20)**2),8,plum)+
      text(92,139,'间隔 '+fmt(gap)+' 格',152)+rail(1,n,0,10,130,189,144)+tabs(0,k,['靠近','静止','同速','远离']),
      labels(156)[k]+'，进度 '+n+' 格，'+(v?'N':'S')+' 极近线圈，间隔 '+fmt(gap)+' 格。表针'+(M>0?'正偏。':M<0?'反偏。':'不偏。'),
      '闭合线圈内磁通量变化就有感应电流。间距和姿态不变的同向同速运动不会在本例中产生感应电流。'];
  });
  add(552,'导体运动 · 闭合与切割','磁场竖直向上，直导体垂直纸面。点运动方向，比较断开与闭合情况下是否有持续电流。',[R('运动示意',1,4,3,'格')],(k,h,u)=>{
    const s=h?0:[1,0,0,-1][k],a=[0,-90,90,180][k];
    return [frame()+r(5,j=>arrow(28+j*40,141,28+j*40,12,teal))+
      at(108,76,arrow(0,0,15+9*u,0,orange,4),1,a)+axisMark(108,76,s,navy,15)+
      gauge(275,79,1.4*u*s)+choice(1,h,h?'断开':'闭合',275,137)+tabs(0,k,labels(552)),
      labels(552)[k]+'运动 '+u+' 格，回路'+labels(552,1)[h]+'。'+(s?'感应电流向纸'+(s>0?'外。':'内。'):'无持续感应电流。'),
      '导体横向切割磁感线且回路闭合才有持续感应电流。点表示向纸外，叉表示向纸内。'];
  });
  add(554,'零点两侧 · 感应电流读数','两台相同的电流表，每格 1 μA。先对照方向，再看绝对值和带符号的变化。',[],(a,z)=>[
    frame()+by([a,z],(v,j)=>gauge(90+180*j,75,v,mag(v)+' μA')+bar(90+180*j+Math.min(0,v)*10,132,10*Math.abs(v),10,j?teal:blue))+twin(554,a,z),
    '甲 '+mag(a)+' μA，乙 '+mag(z)+' μA，乙减甲 '+mag(z-a)+' μA。',
    '偏转幅度分别为 '+Math.abs(a)+'、'+Math.abs(z)+' 格，'+(a*z<0?'方向相反。':a*z>0?'方向相同。':'零位没有偏转方向。')]);
  const fieldFace=(x,y,I,B,F,rot=0)=>at(x,y,r(5,j=>arrow(-48+24*j,B?51:-51,-48+24*j,B?-51:51,teal,1.9))+
    arrow(0,0,(I===B?-1:1)*(15+F*8),0,blood,4)+axisMark(0,0,I?1:-1,ink,15),1,rot*90);
  add(556,'磁场力 · 两次反向','点两组方向开关，红箭头代表导体受力，向右为正。圆点电流向外，叉向里。',[],(I,B,F)=>[
    frame()+fieldFace(97,82,!!I,!B,F)+panel(199,12,146,'水平力',mag((I===B?1:-1)*F)+' mN')+
    tabs(0,I,['电流入','电流出'],97,185,172)+tabs(1,B,['场向上','场向下'],136,185,172)+rail(2,F,1,6),
    '电流向'+(I?'纸外':'纸内')+'，磁场向'+(B?'下':'上')+'。水平力 '+mag((I===B?1:-1)*F)+' mN。',
    '单独反转电流或磁场，力反向。反转两次，方向回到起点。']);
  add(560,'两组对照 · 力的方向','点甲组转换整体朝向，点底部改变乙组的条件。圆点代表电流向外，叉向里，绿色表示磁场。',[R('力箭头长度',1,5,4,'格')],(a,k,F)=>{
    const S=a?['上','下']:['左','右'];
    return [frame()+tap(0,1-a,fieldFace(91,73,true,true,F,a)+tag(91,143,'甲 · 向'+S[0],104))+
      fieldFace(269,73,k===1,k===0,F,a)+tag(269,143,'乙 · 向'+S[k===2?0:1],104)+tabs(1,k,labels(560,1)),
      '甲受力向'+S[0]+'，乙'+labels(560,1)[k]+'后向'+S[k===2?0:1]+'。箭头 '+F+' 格。',
      '控制相同的摆放方向，单独反向才会得到相反的受力。'];
  });
  add(576,'线圈端面 · 对面会看到什么','按左端所见方向设电流，选择观察端。拖动标记点观察绕行方向。',[R('沿电流追踪',0,360,60,'°',15)],(k,v,a)=>{
    const h=k===v,s=h?-1:1;
    return [frame()+at(92,81,d(0,0,59,paper,slate,2)+arcDots(0,0,46,-90,-90+s*a,ochre,4)+
      at(0,0,arrow(-8*s,-46,9*s,-46,orange,3),1,s*a)+pin(0,0,h?'N':'S',h?blood:blue))+
      tap(1,1-v,r(11,j=>e(209+j*11,70,10,25,'none',ochre,2.6))+pin(k?330:198,70,h?'N':'S')+
      tag(263,129,h?'逆时针':'顺时针',130))+tabs(0,k,['从左端看','从右端看']),
      '左端所见'+labels(576,1)[v]+'，切到'+labels(576)[k]+'，追踪 '+a+'°，看到'+(h?'逆时针，N 极。':'顺时针，S 极。'),
      '同一线圈，换到对面观察时端面极性和绕行方向同时相反。单独反转电流可改变同一端极性。'];
  });
  add(586,'峰到峰 · 周期校准','首个正峰在 0.2 s。拖动光标选末峰，比较同段时间内的完整间隔数。',[R('幅度',1,4,3,'格')],(n,T,A)=>{
    const dx=89*T,X=31+(n-1)*dx;
    return [frame()+graph(9,77,342,62)+trace(13.2,77,330,q=>A*12*cos(360*(330*q/89-.2)/T),teal,180)+
      r(5,j=>spot(31+j*dx,77-12*A,j<n?berry:slate,4))+dash(X,21,X,138,blood)+
      l(31,137,X,137,ochre,4)+grip(X,137,0,dx)+text(175,156,'0.2 s 至 '+fmt(.2+(n-1)*T)+' s',250)+twin(586,n,T),
      '首峰至第 '+n+' 峰经过 '+fmt((n-1)*T)+' s。振幅 '+A+' 格，周期 '+T+' s。',
      '总时间除以 '+(n-1)+' 个完整间隔。振幅不影响本示意图中的周期。'];
  });
  const lamp=(x,y,on=1,q=1)=>at(x,y,(on?r(8,j=>at(0,0,l(0,-17,0,-23,ochre,2),1,j*45)):'')+
    d(0,0,14,on?gold:paper,navy,1.8)+p('M-9 -9L9 9M9 -9L-9 9','none',navy,1.7),q);
  const cell=(x,y,c=ink)=>at(x,y,l(-11,-13,-11,13,c,3)+l(-3,-7,-3,7,c,5)+l(-28,0,-11,0,c,2)+l(-3,0,21,0,c,2));
  add(680,'继电器 · 两回路独立供电','点控制开关和受控电源。虚线表示机械联动。切换常开、常闭，先看线圈未通电时的触点。',[],(k,v,z)=>{
    const closed=k!==v,on=closed&&!z;
    return [frame()+poly([[40,36],[17,36],[17,135],[43,135]],navy)+cell(70,135)+poly([[91,135],[141,135],[141,36],[97,36]],navy)+
      tap(0,1-k,l(40,36,97,k?36:13,teal,4)+spot(40,36,navy)+spot(97,36,navy)+tag(72,83,k?'线圈通电':'控制断开',108))+
      at(141,87,b(-8,-25,16,50,k?gold:muted,3)+r(7,j=>e(0,-21+7*j,16,5,'none',ochre,1.6)))+
      dash(158,86,257,closed?36:20)+poly([[222,36],[191,36],[191,135],[233,135]],navy)+
      poly([[281,135],[329,135],[329,36],[271,36]],navy)+l(222,36,271,closed?36:14,teal,4)+spot(271,36,navy)+
      lamp(328,84,on)+tap(2,1-z,cell(260,135,z?muted:ink)+(z?l(238,121,275,150,blood,3):'')+tag(249,86,z?'无输出':'能供电',86))+
      tabs(1,v,['常开触点','常闭触点']),
      '控制'+labels(680)[k]+'，'+labels(680,1)[v]+'触点'+(closed?'闭合':'断开')+'，受控电源'+labels(680,2)[z]+'，灯'+(on?'亮。':'灭。'),
      '线圈改变机械触点，触点控制另一路电流。即使触点闭合，受控电源也必须能供电。'];
  });
  for(const i of [94,455,2700])add(i,'静电吸引 · 轻屑对照','左侧中性物体，右侧带电量可调，颗粒仍电中性。拖动距离比较吸引趋势，放大图仅示意电荷偏移。',[C('局部',['观察轻屑','放大一片'])],(Q,h,k)=>{
    const z=Q/h;
    return [frame()+r(2,j=>at(76+138*j,0,b(-47,116-19*h,94,22,j?teal:slate,6)+r(j?Q:0,u=>text(-36+18*u,132-19*h,'−',16,paper,16))+
      ground(-54,140,108)+r(6,u=>at(-38+15*u,134-(j?z*(1+u%3*.4):0),b(-5,-4,10,8,i===455?grass:sand,1,ochre),1,8*u))+
      text(0,18,j?'测试组':'对照组',77)))+
      tap(2,1-k,d(312,82,k?41:30,paper,blue,2)+text(312,78-z*2,'＋',19,blood,17)+text(312,96+z*2,'−',19,navy,17))+
      twin(i,Q,h),'带电 '+Q+' 格，距离 '+h+' 格。'+(k?'放大轻屑。':'整体观察。')+(Q?'带电量越大或距离越小，吸引趋势越明显。':'与对照组相同。'),
      '中性轻屑内部的正负电荷分布可以略微错开，近侧吸引更明显。'+(i===455?'古籍吸屑记载可与这种现象相互参照。':i===94?'收集轻屑可利用静电，有些环境要减少电荷积累。':'对照时保持碎屑、距离和气流一致。')];
  });
  // Meter drawings are independent, idealised readings, not wiring instructions.
  for(const i of [318,319,590,661,665,624]){
    const volt=i===318||i===661,unit=volt?'V':'A',zero=i===665,split=i===624;
    add(i,zero?'起点偏移 · 两针相减':split?'电流表 · 同一段刻度再细分':'扇形刻度 · 两排数字共用指针',
      zero?'蓝针记录正零偏，红针记录测量值。先校准起点再读红针。':'拖动小格数，点右侧量程。每次代表独立的示值记录。'+(i===319?'反偏示意只识别异常。':''),
      i===661?[C('所读量程',['3 V','15 V'])]:[],(x,y,k)=>{
      const n=i===319||zero?y:x,h=i===319?x:y,z=zero?x:0,N=split&&h?60:30,A=volt?3:.6,B=A*5,
        top=zero||split?A:h?B:A,U=top/N,v=(n-z)*U;
      return [frame()+at(133,147,b(-125,-142,250,150,paper,8)+arcDots(0,0,97,210,330,muted,4)+
        r(N+1,j=>at(0,0,l(0,-95,0,j%(N/6)?-102:-109,navy,1.5),1,j*120/N-60))+
        r(7,j=>at(0,0,at(0,-123,text(0,4,fmt(A*j/6),38,teal,13),1,60-20*j)+
          (split||zero?'':at(0,-77,text(0,4,fmt(B*j/6),29,blue,12),1,60-20*j)),1,20*j-60))+
        (zero?at(0,0,l(0,0,0,-107,blue,4),1,-60+4*z):'')+
        at(0,0,l(0,0,0,-109,blood,2.4),1,k?-66-n*.39:-60+120*n/N)+spot(0,0,navy)+text(0,-16,unit,31))+
        (zero?panel(260,6,98,'正零偏',fmt(z*U)+' A'):tap(i===319?0:1,1-h,tag(305,35,split?N+' 格':fmt(top)+' '+unit,h?103:92,h?blue:teal)))+
        panel(258,88,99,'读数',k?'反偏':fmt(v)+' '+unit)+
        (zero?twin(i,x,y):rail(i===319?1:0,n,0,30)),
        '满刻度 '+fmt(top)+' '+unit+' 分 '+N+' 格，每格 '+fmt(U)+' '+unit+'。'+(k?'模拟反偏，原记录 '+n+' 格，不能按正向刻度读取。':'第 '+n+' 格，'+(zero?'扣除起点 '+z+' 格，':'')+'读数 '+fmt(v)+' '+unit+'。'),
        zero?'本例只有恒定的零点误差。真实示数＝测量记录减起点偏移。':split?'电流表 ammeter 读安培，电压表 voltmeter 读伏特。相同量程再平分，单位格对应的数值减半。':'同一正向刻度的两种记录分别为 '+fmt(n*A/30)+' '+unit+' 与 '+fmt(n*B/30)+' '+unit+'，须核对所选量程。'];
    });
  }
  add(281,'数字表 · 同一电阻换单位','拖动电阻，再点显示屏切换单位，对比两次指示的量程占比。',[],(Q,z)=>[
    frame()+b(41,12,278,139,navy,16)+tap(1,1-z,b(54,22,252,60,mint,5)+text(180,62,z?Q+' Ω':fmt(Q/1000)+' kΩ',213,ink,29)+
      bar(67,72,Q*.112,4,teal)+disc(92,116,25,slate,z?45:-45)+text(223,122,z?'2000 Ω':'2 kΩ',136,paper,17))+rail(0,Q,250,1750),
    '量程 '+(z?'2000 Ω':'2 kΩ')+'。电阻 '+fmt(Q/1000)+' kΩ = '+Q+' Ω，占满量程 '+fmt(Q/20)+'%。',
    '1 kΩ = 1000 Ω。读数、单位和量程需一起记录，换显示单位不改变元件本身的电阻。']);
  const dialMark=(x,y,s,k=1)=>d(x,y,k?18:15,k?mint:paper,k?teal:slate,2)+text(x,y+5,s,28);
  add(292,'看电表所在的路径','点电表改变测量目标。沿支路追踪路径，拖动模拟电压。仅为理想电路图。',[R('灯的等效电阻',5,20,10,'Ω',5)],(k,V,Q)=>{
    const I=V/Q;
    return [frame()+poly([[90,132],[25,132],[25,61],[208,61],[208,132],[138,132]],navy)+cell(118,132)+
      lamp(133,61,1)+arrow(41,61,41+32*I,61,blood)+tag(126,96,Q+' Ω',60)+
      tap(0,1-k,k?poly([[81,61],[81,21],[182,21],[182,61]],teal)+dialMark(132,21,'V'):dialMark(83,61,'A'))+
      panel(223,24,129,k?'灯两端电压':'通过灯的电流',k?V+' V':fmt(I)+' A')+bar(223,99,Q*6,10,blue)+
      rail(1,V,1,6),'电源 '+V+' V，等效电阻 '+Q+' Ω，'+(k?'电压表并联，读 '+V+' V。':'电流表串联，读 '+fmt(I)+' A。'),
      '灯支路电流 I = U/R = '+fmt(I)+' A。理想电压表只测两端电势差。'];
  });
  add(589,'分流与汇合 · 追踪表的位置','点按三块表，拖动分配给第一支路的电流。两支路电流之和固定为 0.8 A。',[],(I,k)=>{
    const v=[800,I,800-I];
    return [frame()+r(2,j=>poly([[39,82],[39,33+96*j],[207,33+96*j],[207,82]],k===j+1?teal:slate,1+v[j+1]/112)+
      lamp(99,33+96*j)+tap(1,j+1,dialMark(158,33+96*j,'A'+(j+1),k===j+1)))+
      arrow(6,82,39,82,blue,5)+l(207,82,336,82,blue,5)+tap(1,0,dialMark(251,82,'A',!k))+
      tag(285,30,v[k]+' mA',121)+tag(285,132,fmt(v[k]/1000)+' A',121)+rail(0,I,100,700),
      labels(589,1)[k]+'读数 '+v[k]+' mA。两支路 '+I+' ＋ '+(800-I)+' = 800 mA。',
      '电流在分流点不积累。汇合后读数是两支路之和，800 mA 等于 0.8 A。'];
  });
  add(660,'两点之差 · 两份独立读数','两个水槽类比两点的电势差，只对照相对高低，图中的格数和伏特没有换算关系。',[],(h,D)=>[
    frame()+by([h+D,h],(v,j)=>beaker(12+82*j,21,62,124,14*v,sky)+text(43+j*82,15,j?'乙':'甲',48)+
      l(223+j*85,145,223+j*85,18,slate,2)+spot(223+j*85,145-v*14,j?teal:orange)+text(223+j*85,132-v*14,v+' V',50))+
      dash(223,145-h*14,308,145-h*14)+arrow(263,145-h*14,263,145-(h+D)*14,blood)+twin(660,h,D),
    '甲 '+(h+D)+' V，乙 '+h+' V，电势差 '+D+' V。液面差 '+D+' 格。',
    '电势同时增加相同数值，差保持不变。电压反映两点的电势差。']);
  for(const i of [290,327])add(i,'红黑表端 · 等势与公共点','点两排接点，分别移动红端和黑端。输入模拟电源电压，核对带符号的代数差。',[],(a,z,V)=>{
    const U=[V,i===290?V:2*V/3,0,0],X=j=>44+90*j;
    return [frame()+l(44,95,314,95,navy,3)+r(2,j=>i===327||j?b(67+90*j,85,44,20,sand,1,ink):'')+
      l(151,46,X(a),95,blood,3)+l(209,46,X(z),95,ink,3)+
      r(4,j=>spot(X(j),95,slate)+text(X(j),77,'ABCD'[j],32)+text(X(j),120,fmt(U[j],2)+' V',66))+
      tag(180,34,mag(U[a]-U[z])+' V',123)+tabs(0,a,labels(i),142,0,360)+tabs(1,z,labels(i),178,0,360)+
      bar(8,9,V*10,7,blood),
      '电源 '+V+' V，红端 '+labels(i)[a]+' 为 '+fmt(U[a])+' V，黑端 '+labels(i)[z]+' 为 '+fmt(U[z])+' V，读数 '+fmt(U[a]-U[z])+' V。',
      i===327?'串联两段阻值比为 1∶2。测 A 到 B 与 B 到 C，公共点 B 对应的表端不同。':'AB、CD 分别由理想导线相连，各段内等势。交换两表端，读数变号。'];
  });
  for(const i of [663,2447])add(i,'均匀导线 · 展开横截面','拖动导线长度和横截面积，点材料切换电阻率。基准为甲材、长 5 格、横截面积 1 格²，保持同温。',[],(L,A,k)=>{
    const R0=(k+1)*L/(A*5),q=Math.sqrt(A),c=k?sea:tan;
    return [frame()+r(2,j=>at(18,44+j*76,b(0,j?-10*q:-10,20*(j?L:5),j?20*q:20,j?c:tan,1)+
      e(20*(j?L:5),0,5,j?10*q:10,paper,ochre,1.5)+d(290,0,j?13*q:13,j?c:tan,navy,1.5)))+
      grip(18+20*L,120,0,20)+tag(205,44,fmt(R0)+' 倍',119)+tabs(2,k,['甲','乙 · 电阻率翻倍']),
      '材料'+(k?'乙':'甲')+'，长 '+L+' 格，截面积 '+A+' 格²，电阻为基准 '+fmt(R0)+' 倍。',
      '电阻与电阻率、长度成正比，与横截面积成反比。只改变一项，才能判断这一项的影响。'];
  });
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
  const zoomAir=(i,v,k)=>{
    if(k)return v===0?e(0,9,39,18,paint(i,'p'),berry)+r(7,j=>spot(-30+10*j,3,ochre,3)):
      v===3?p('M-15 -40V-22C-40 -28 -42 15 -12 29Q39 45 37 -5C30 -35 3 -12 -3 -27V-40Z',paint(i,'p'),berry,2)+p('M-24 0Q-21 19 3 20','none',rose,4):
      b(-14,-39,28,78,rose,10,berry,2)+e(0,0,12,15,paint(i,'n'),ochre,1.4)+arrow(0,17,0,34,blood);
    if(v===0)return p('M-33 29Q-39 -20 9 -30Q38 -25 38 15Q0 2 -33 29Z',rose,berry,2)+
      r(5,j=>l(-23+10*j,13-j*2,-24+10*j,-4-j*2,berry,2))+r(5,j=>d(-26+j*10,3-j*5,3,ochre));
    if(v===1)return poly([[-26,-30],[0,-12],[0,10],[-21,34]],sky,14)+poly([[-29,-4],[0,0],[21,32]],sand,10)+spot(0,0,berry);
    if(v===2)return e(0,0,31,40,paint(i,'p'),berry,2)+p('M0 -26L-14 26H14Z',navy,paper,4)+
      l(-6,2,0,2,gold,2)+l(6,2,0,2,gold,2);
    if(v===3)return b(-16,-40,32,80,sky,6,slate,2)+r(7,j=>b(-20,-36+11*j,40,6,pale,3,slate));
    if(v===4)return lungs(0,4,i,.98);
    return r(8,j=>d(24*cos(45*j),24*sin(45*j),13,paint(i,'p'),berry))+arcDots(0,0,39,2,230,blood,5);
  };
  for(const i of [1398,1399,1461,2075,2232])add(i,i===2232?'发声与通气 · 找到喉':'咽部岔口 · 空气和食物',
    '拖动路径位置，点击通路切换。对照右侧放大视图，观察共用的咽和分开的去向。',[C('图层',['内部结构','突出当前通路'])],(n,k,h)=>{
      const V=k?[['口腔','咀嚼和搅拌'],['咽','两条路线经过'],['食管','位于气管后方'],['胃','继续消化']]:
        [['鼻腔','清洁温暖湿润'],['咽','两条路线经过'],['喉','声带在这里'],['气管','气体的通道'],['支气管','分别进入肺'],['肺','气体交换器官']],
        j=Math.min(n,V.length-1),f=[[43,57],[103,55],[133,83],[141,132]],a=[[51,37],[103,55],[89,77],[89,102],[74,123],[60,140]],A=k?f:a;
      return [tissue(i)+p('M26 45L43 19Q82 0 119 16Q150 30 142 64L135 94L154 111H77V81L43 71L40 47Z','#f7ceb4',ochre,1.6)+
        lungs(88,132,i,.83)+e(146,135,16,19,paint(i,'p'),berry,2)+
        poly(f,sand,11)+poly(a,sky,11)+poly([[89,102],[110,126]],sky,8)+poly(A,k?ochre:blue,h?8:3)+
        by(A,([x,y],v)=>tap(0,v,spot(x,y,v===j?orange:navy,v===j?8:4)))+target(...A[j],11)+
        tap(2,1-h,lens(266,64,53,zoomAir(i,j,k),h?teal:navy)+tag(266,141,V[j].join(' · '),174))+
        rail(0,n,0,5,177,22,153)+tabs(1,k,['空气','食物'],177,188,164),
        '第 '+n+' 格，'+(h?'追踪':'结构')+' · '+V.slice(0,j+1).map(a=>a[0]).join(' → ')+'。'+V[j][1]+'。'+(k&&n>3?'本图食物通路止于胃。':''),
        i===2232?'喉内的声带在发声时随气流振动，通气时不一定发声。':k?'食物经咽入食管，不通过气管。':'呼吸道将空气送入肺。鼻腔能清洁、温暖和湿润吸入空气，肺是气体交换的主要器官。'];
    });
  for(const i of [1404,1492])add(i,'肺泡群 · 放大交换界面','点右侧切面比较跨壁距离。切换毛细血管覆盖，计数真正邻接的位点。',[C('追踪',['氧气','二氧化碳'])],(n,t0,k,v)=>{
    const L=t0?16:5;
    return [tissue(i)+r(2,j=>at(19,42+76*j,r(n,m=>at(38*m,0,d(0,0,16,paint(i,'p'),berry,1)+
      d(0,0,14-t0*4,paper,rose,1)))+(j&&k?'':capillary(-12,21,36*n,13))))+
      tap(1,1-t0,lens(274,73,65,d(0,-18,32,paper,rose,L)+capillary(-43,18+L/2,86)+
      arrow(0,v?26+L/2:-17,0,v?-17:26+L/2,v?orange:blue,4)))+
      text(272,154,'邻接 '+n*(k?1:2)+' 处',138)+rail(0,n,1,5,179,21,129)+tabs(2,k,['两排','一排'],179,174,181),
      '每排 '+n+' 个，邻接 '+(k?'一排':'两排')+'，共 '+n*(k?1:2)+' 个示意位点。隔层'+labels(i,1)[t0]+'，'+(v?'二氧化碳移入肺泡。':'氧气进入血液。'),
      '其他条件相同，交换面越大、跨壁距离越短，气体越容易交换。示意位点数不能直接当作交换量。'];
  });
  add(1491,'一口空气 · 体积分数','选气体，点图上量程放大。拖动取样体积，用相同气量重算各自所占体积。',[R('每份总体积',100,1000,500,'mL',100)],(k,h,V)=>{
    const [A,B]=k?[.04,4]:[21,16],M=h?(k?5:22):25;
    return [tissue(1491)+by([A,B],(w,j)=>at(60,52+59*j,text(-30,5,j?'呼出':'吸入',48)+b(0,-10,214,20,muted)+bar(0,-10,w*214/M,20,j?blood:blue)+
      text(255,6,w+'%',76)+bar(0,17,w*214/M*V/1000,7,ochre)))+choice(1,h,'量程 0–'+M+'%',181,18,171)+tabs(0,k,['氧气','二氧化碳']),
      '量程 '+M+'%，示例中 '+V+' mL 吸入气的'+labels(1491)[k]+'占 '+A+'%，约 '+fmt(A*V/100)+' mL。呼出气占 '+B+'%，约 '+fmt(B*V/100)+' mL。',
      '细橙线为该气体体积相对 1000 mL 同份额的示意。呼出气含氧较少，仍然含氧。更换量程时需看数值。'];
  });
  for(const i of [1493,2226,2206])add(i,i===2206?'瓶内模型 · 密封条件':'呼吸一周 · 膈顶高度',
    '拖动底部位置，比较膈顶或底膜与肺或气球大小的联系。图中变化只表方向。',[C('图层',['原位对照','只看当前'])],(n,h,v)=>{
      const vessel=i===2206,z=n<=4?n:8-n,G=vessel&&h?0:z,U=n>4?-1:1,H=94+8*z;
      const cover=w=>p('M25 138Q104 '+(2*w-138)+' 183 138','none',ochre,4);
      return [tissue(i)+(!v?dim(cover(94)+(vessel?e(104,61,26,28,rose,berry):lungs(104,64,i,.89)),.34):'')+
        p('M25 138V57Q25 33 64 28L93 22V10M115 10V22L148 28Q183 32 183 57V'+(vessel&&h?78:138),'none',slate,4)+
        (vessel&&h?arrow(198,108,169,108,teal,3):'')+cover(H)+
        (vessel?l(104,6,104,53,navy,8)+e(104,61+4*G,26+7*G,28+6*G,paint(i,'p'),berry,2):lungs(104,64+4*G,i,.89+.14*G))+
        (!vessel&&h&&z&&z!==4?arrow(136,27-18*U,136,27+18*U,blue,3):'')+
        panel(210,12,140,vessel?'底膜下移':'膈顶下降',z+' 格')+
        tap(2,1-v,tag(279,88,v?'只看当前':'叠加原位',v?107:124))+
        tabs(1,h,labels(i,1),134,200,156)+rail(0,n,0,vessel?4:8),
        '第 '+n+' 格 · '+labels(i,1)[h]+'，'+(v?'当前图':'原位叠图')+'。'+(vessel?'底膜下移 '+z+' 格，气球'+(G?'膨大。':'大小近似不变。'):n%4===0?'气流转折，暂时停止。':U>0?'吸气时膈肌收缩下降，胸廓扩大。':'呼气时膈肌舒张上升，胸廓缩小。'),
        vessel?'密封时底膜下移使瓶内气压降低，外界气体进入气球。敞开侧壁会减小压差。模型不能还原肋骨运动。':'胸廓扩大时，肺随之扩张，肺内气压暂低于外界，空气进入。安静呼气过程相反。'];
    });
  for(const i of [2230,1809])add(i,'肺容量曲线 · 读横轴和纵轴','拖动时间光标，纵向对照一次起伏，横向数完整周期。示例只画相对变化。',[R('光标',0,20,5,'s',.5)],(n,H,t0)=>{
    const f=x=>H*(1-cos(n*x*18))/2;
    return [tissue(i)+graph(23,85,314,62)+trace(23,133,314,x=>f(x*20)*.14,teal,132)+scaleX(23,136,314,0,20,4)+
      dash(23,133-H*.14,339,133-H*.14)+l(23+15.7*t0,22,23+15.7*t0,134,blood,1.7)+grip(23+15.7*t0,133-f(t0)*.14,2,15.7)+
      text(179,17,n+' 周期 · 起伏 '+H+' mL',265)+twin(i,n,H),
      t0+' s 处相对波谷约高 '+fmt(f(t0),1)+' mL。20 秒内 '+n+' 周期，合 '+3*n+' 次/分。峰谷差 '+H+' mL。',
      '波形的高度差与周期数是两个量。一次平静呼吸的起伏不能直接当成肺活量。'];
  });
  add(1483,'气体运输 · 在哪里换气','切换通气、肺泡和组织，点放大图切换气体。拖动箭头上的追踪点，比较扩散与空气整体流动。',[R('追踪进度',0,10,4,'格')],(k,v,n)=>{
    const up=k===1?'肺泡':k===2?'组织':'外界',dn=k?'血液':'肺泡',down=(k!==2)!==!!v,c=v?ochre:blue,Y=k?down?53:118:31;
    return [tissue(1483)+tabs(0,k,labels(1483),21)+
      tap(1,1-v,(k?b(76,41,177,57,k===2?mint:ice,20)+capillary(76,104,177,32)+
        r(2,j=>r(j===+down?3:10,z=>d(89+16*(z%5),55+18*Math.floor(z/5)+j*60,4,c,paper)))+
        arrow(208,Y,208,171-Y,c,4)+track([[208,Y],[208,171-Y]],n/10,gold):
        lungs(169,99,1483,1.18)+arrow(98,56,98,132,c)+arrow(241,132,241,56,c)+
        track([[98,56],[98,132]],n/10)+track([[241,132],[241,56]],n/10))+
        tag(300,83,labels(1483,1)[v],v?94:83))+
      text(37,67,up,65)+text(37,120,dn,65)+rail(2,n,0,10),
      '进度 '+n+' · '+labels(1483)[k]+'。'+labels(1483,1)[v]+(k?'从'+(down?up:dn)+'净扩散到'+(down?dn:up)+'。':'在吸入气和呼出气中都有。'),
      k?'气体分压差决定净扩散的方向。循环系统运送血液，肺部和组织处的氧气净扩散方向相反。':'通气时，气压差使空气整体进出肺。'];
  });
  add(1521,'双瓶资料 · 读出单向气流','只对照教材气流图和已给记录。点瓶追踪箭头，虚线表示另一时相。',[R('沿箭头追踪',0,10,4,'格')],(k,h,n)=>{
    const route=[[18,55],[82,55],[82,120],[126,95],[126,55],[180,55],[233,55],[233,120],[277,95],[277,55],[340,55]];
    return [tissue(1521)+by([52,203],(x,j)=>tap(0,j,beaker(x,77,103,64,43,h&&j?muted:sky)+
      text(x+51,24,j?'乙 · 呼出':'甲 · 吸入',121)+
      (h?r(j?14:2,m=>d(x+12+m%7*12,118+11*Math.floor(m/7),4,paper)):'')+
      poly(route.slice(j*5,j*5+3),k===j?teal:slate,k===j?4:2,k===j?'':'5 4')+poly(route.slice(j*5+3,j*5+6),k===j?teal:slate,k===j?4:2,k===j?'':'5 4')+r(3,t=>d(x+37+t*11,115-t*6,2,blue))+
      arrow(23+j*280,55,49+j*280,55,k===j?teal:slate)))+
      tag(180,82,'口端',48)+track(route.slice(k*5,k*5+6),n/10,orange)+rail(2,n,0,10,175,25,140)+tabs(1,h,['通路','读记录'],175,186,165),
      (k?'呼气由口端经过乙瓶到外界。':'吸气从外界经过甲瓶到口端。')+'第 '+n+' 格，'+labels(1521,1)[h]+'。',
      '乙瓶较快变浑浊，支持呼出气二氧化碳较多。图中只比较已有资料，不进行实际操作。'];
  });
  // Paired circulation and section views.
  const heart=(i,x,y,open=1,q=1,k=0)=>at(x,y,
    p('M-22 -20V-48M-22 22V44M-4 -15Q-14 -49 22 -45','none',blue,10)+
    p('M8 -12Q13 -45 27 -35Q42 -33 33 -8M12 -22L52 -20','none',blood,10)+
    p('M0 -33C-60 -53 -60 19 9 56Q43 44 44 -2Q43 -43 0 -33Z',paint(i,'p'),berry,2)+
    (open?by([[0,-21,-13,'v'],[1,-12,16,'v'],[0,20,-13,'a'],[1,15,16,'a']],([u,a,z,c])=>
      at(a,z,e(0,0,u?13:15,u?(k?13:18):11,paint(i,c),paper,1.5),1,u&&a<0?-29:8))+
      r(2,j=>at(-18+j*36,0,l(-9,0,k?1:-4,k?0:8,berry,3)+l(9,0,k?-1:4,k?0:8,berry,3))):
      p('M20 -32Q22 -14 -4 -6Q-16 5 6 42M12 -13Q38 -8 31 6M-4 -5L-28 -20M-6 3L-29 5M0 24L-14 17','none',blood,3)+
      p('M-28 -33Q-32 -9 -12 -4Q-6 6 10 13L12 41M10 13L29 9','none',blue,2.7)),q);
  for(const i of [1477,1479])add(i,'心室 · 充盈与射血','点心脏切换两个时相，观察房室瓣与心室大小。十个小柱各代表十次，红色面积表示每分钟输出量。射血箭头分别指向肺动脉与主动脉。',[],(k,V,N)=>{
    const Q=V*N;
    return [tissue(i)+tap(0,1-k,heart(i,88,79,1,1.31,k))+
      (k?poly([[72,102],[79,90],[79,46]],blue,4)+arrow(79,46,79,19,blue,4)+poly([[110,102],[97,90],[97,46]],berry,4)+arrow(97,46,97,25,berry,4)+bar(15,146,V*1.55,6,blood):r(2,j=>arrow(61+52*j,62,61+52*j,74+.35*V,j?blood:blue,4)))+
      panel(183,8,168,'一侧每分钟输出',fmt(Q/1000)+' L')+r(10,j=>bar(187+j*16,104-V*.39,11,V*.39,muted)+bar(187+j*16,104-V*.39*clamp(N/10-j,0,1),11,V*.39*clamp(N/10-j,0,1),blood))+
      tabs(0,k,['充盈','射血'],135,179,173)+pairRails([V,40,90],[N,50,100],1,2),
      labels(i)[k]+' · 每搏 '+V+' mL × '+N+' 次/分 = '+Q+' mL/min，即 '+fmt(Q/1000)+' L/min。',
      '充盈时血由心房进入心室，射血时房室瓣关闭，心室把血压入动脉。两侧心室分属串接的两段循环，不把两个输出相加。'];
  });
  for(const i of [1484,1571])add(i,'心肌供血 · 打开心腔','点心脏在表面和剖面间切换，沿冠状血管追踪一条支路。对比远端分支与心腔的位置。',[C('放大',['血管','心肌'])],(n,k,v)=>{
    const pts=[[120,32],[111,72],[77,93],[59,51]];
    return [tissue(i)+tap(1,1-k,heart(i,90,79,k,1.3)+target(...pts[n],13))+
      tap(2,1-v,lens(260,70,60,(v?r(5,j=>at(-36+j*18,0,b(-8,-35,16,70,paint(i,'p'),7,berry,.7)+
        r(6,y=>l(-6,10*y-26,6,10*y-26,rose,1.2))+e(0,0,3,8,berry),1,-10)):
        d(0,0,38,n===3?blue:blood)+d(0,0,n===1?21:27,rose)+r(5,j=>e(14*cos(72*j),14*sin(72*j),5,4,blood)))))+
      text(255,151,(k?'心腔':'表面')+' · '+labels(i)[n],152)+tabs(0,n,labels(i)),
      labels(i)[n]+' · '+labels(i,1)[k]+'，放大'+(v?'心肌。':'血管。')+['主动脉发出冠状动脉。','血管沿心肌分支。','心肌细胞也需氧和养料。','静脉收集回流的血液。'][n],
      '心腔中的血不能直接满足整层心肌的需要。冠状循环经细小血管与心肌交换物质。'];
  });
  for(const i of [2145,2177])add(i,'两环相接 · 追踪一滴血','点环路上的节点，或沿下方轨道前进。按人体正面标左右。红表示相对富氧，蓝表示含氧较少。',[C('观察层',['路线','交换放大'])],(n,k,h)=>{
    const names=['右心房','右心室','肺动脉','肺部交换','肺静脉','左心房','左心室','主动脉','组织交换','腔静脉'],
      path=[[100,73],[105,98],[34,37],[118,26],[197,37],[130,73],[126,98],[213,114],[118,146],[21,105]],u=(n+1)%10,
      s=n===3?'获得氧':n===8?'送出氧':n>3&&n<8?'富氧':'含氧较少';
    return [tissue(i)+heart(i,115,83,1,.74)+lungs(118,25,i,.52)+tissueCells(118,146,i,6,.48)+
      by(path,([x,y],j)=>{const [a,z]=path[(j+1)%10],c=j>=3&&j<8?blood:blue;
        return l(x,y,a,z,c,j===n?6:2.5)+arrow(x,y,.44*x+.56*a,.44*y+.56*z,c,2.2);})+
      by(path,([x,y],j)=>tap(0,j,spot(x,y,j>=4&&j<8?blood:blue,n===j?10:6)))+target(...path[n],13)+
      tap(2,1-h,h?lens(288,55,45,capillary(-33,-8,66,16)+(n===3||n===8?arrow(0,n===8?0:-32,0,n===8?-32:0,blue):arrow(-30,19,30,19,slate))):heart(i,289,56,1,.77))+
      tabs(1,k,['名称','含氧'],114,223,133)+tag(288,148,k?s:names[n],k?103:111)+rail(0,n,0,9),
      '第 '+n+' 站 · '+labels(i,1)[k]+'，'+names[n]+' → '+names[u]+'，'+s+'。'+(h?n===3||n===8?'小窗为氧的交换方向示意。':'小窗为血液经过，无主要交换箭头。':'显示心脏剖面。'),
      '第 3 站肺部交换获得氧，第 8 站体组织交换送出氧。肺动脉从右心室出发，肺静脉回到左心房。'];
  });
  for(const i of [1540,1460])add(i,'运输站 · 哪一侧得到物质','切换局部器官，点选物质，拖动追踪点。只标本题的主要交换，虚线表示未追踪。',[R('追踪进度',0,10,6,'格')],(n,k,u)=>{
    const s=[[1,0,0,0],[0,1,0,0],[-1,-1,1,0],[0,0,-1,0]][n][k],Y=s===1?68:123,c=[blue,ochre,plum,slate][k];
    return [tissue(i)+tabs(0,n,labels(i),21)+
      [lungs(62,82,i,.75),at(61,80,p('M-35 24V-12Q-36 -28 -19 -26Q-6 -25 -7 -15V8Q-6 20 4 10V-17Q2 -32 19 -27Q32 -23 29 -10V24','none',coral,13)),tissueCells(60,79,i),kidney(i,61,82,.92)][n]+
      capillary(23,121,305,24)+text(292,78,s===1?'进血液':s?'离开血液':'未追踪',103)+
      (s?arrow(164,Y,164,191-Y,c,4)+track([[164,Y],[164,191-Y]],u/10,c):dash(106,84,224,84,c)+spot(106+u*10,84,c))+
      tabs(1,k,labels(i,1)),
      labels(i)[n]+' · '+labels(i,1)[k]+' · 第 '+u+' 格。'+(s===1?'进入血液。':s?'离开血液。':'本图未标此处交换。'),
      ['肺泡将氧提供给血液，体组织得到氧。','葡萄糖由小肠吸收，经血液运输。','尿素主要随血到肾排出。','食物残渣留在消化道，不作为营养物质入血。'][k]];
  });
  for(const i of [1478,1481,1482,1668,2146])add(i,i===1668?'水蚤录像 · 统一时长':'节律记录 · 每分钟计数','从给定记录换算到同一时长，观察每个点代表一次计数。点右图切换原记录与每分钟。',[C('换算',['原长','一分钟'])],(k,h,v)=>{
    const T=parseInt(labels(i)[k]),N=(i===1668?[180,210]:i===1482?[72,100,80]:[72,80])[h],M=T*N/60,W=v?N:M;
    return [tissue(i)+disc(74,80,51,teal,T*6)+tag(74,142,T+' 秒',106)+
      tap(2,1-v,b(140,12,212,144,paper,9)+r(W,j=>d(149+9.6*(j%21),24+10.8*Math.floor(j/21),3,j%10===9?blood:teal))+
        tag(247,141,W+(v?' 次/分':' 次'),v?120:103))+tabs(1,h,labels(i,1)),
      labels(i,1)[h]+' · '+T+' 秒共有 '+M+' 次。'+(v?'换算后':'原记录')+'显示 '+W+' 次。'+M+' ÷ '+T+' × 60 = '+N+' 次/分。',
      i===1482?'这些记录显示计数先升高、休息后回落。这里只比较教材样例。':'总次数同时受时长和频率影响，应按同一时长比较。'];
  });
  add(1430,'堆叠柱 · 重新找分母','点图中肌肉或整柱，拖动活动时的模拟肌肉量，其余部分保持 6 单位。',[R('活动肌肉血流',4,12,9,'单位')],(k,h,N)=>{
    const A=[2,N],M=[6,N+6],q=j=>k?112/M[j]:6;
    return [tissue(1430)+by(A,(a,j)=>at(62+108*j,0,tap(1,1,b(-31,138-M[j]*q(j),62,M[j]*q(j),sky))+
      tap(1,0,b(-31,138-a*q(j),62,a*q(j),teal))+
      b(-32,138-(h?M[j]:a)*q(j),64,(h?M[j]:a)*q(j),'none',4,navy,2)+
      text(0,18,k?fmt((h?1:a/M[j])*100,1)+'%':h?M[j]:a,80)+text(0,156,j?'活动':'安静',80)))+
      panel(227,34,124,h?'整柱总量':'肌肉部分',h?M.join(' → '):A.join(' → '))+choice(1,h,h?'只读肌肉':'读整柱',290,116,106)+tabs(0,k,['相对量','百分比']),
      labels(1430)[k]+' · '+labels(1430,1)[h]+'。肌肉量 2 → '+N+'，总量 6 → '+(N+6)+'。活动时肌肉占 '+fmt(N*100/(N+6),2)+'%。',
      '肌肉部分是整柱的一部分。按百分比重新作图后，每柱均为 100%，无法单凭占比复原总量。'];
  });
  add(1485,'组织间隙 · 回流方向','点各个位置，拖动示意粒子，从组织间隙追到静脉。',[R('沿途进度',0,10,3,'格')],(n,k,x)=>{
    const path=[[32,92],[98,112],[163,94],[229,67],[294,67],[321,120]];
    return [tissue(1485)+tissueCells(62,62,1485,5,.96)+tissueCells(96,122,1485,5,.76)+
      poly(path.slice(1,5),jade,17)+poly(path.slice(1,5),mint,13)+poly([[277,22],[294,67],[321,120]],blue,27)+
      (k?by(path.slice(1),([u,v],j)=>arrow(...path[j],u,v,j>3?paper:teal)):spot(...path[3],teal))+
      by([0,2,4],(j,h)=>tap(0,h,d(...path[j],14,'#ffffff52',slate)))+target(...path[[0,2,4][n]],19)+track(path,x/10,orange)+
      text(180,19,labels(1485)[n],118)+rail(2,x,0,10,173,19,134)+tabs(1,k,['部位','方向'],173,169,185),
      labels(1485)[n]+' · '+labels(1485,1)[k]+'，追踪 '+x+' 格。'+['组织液分布在细胞之间。','部分组织液进入毛细淋巴管。','淋巴最终流入静脉。'][n],
      '当前金色标记显示沿途进度。组织液的一部分经淋巴管汇入静脉，重新进入血液循环。'];
  });
  const brain=(i,x,y,q=1)=>at(x,y,p('M-31 4C-50 -31 -5 -41 23 -30Q48 -18 34 8Q30 24 -2 13Q-28 24 -31 4Z',paint(i,'p'),berry,2)+
    e(21,19,16,10,paint(i,'p'),berry)+p('M1 14Q10 30 13 32L22 31L13 14Z',sand,ochre)+
    p('M-28 -22Q-9 -17 -18 1T-2 12M-2 -30Q-8 -22 -1 -10T3 5M23 -24Q4 -27 14 -13T13 12M27 -14Q37 -9 23 1M-24 -9L-18 -5M4 -21L11 -22','none',berry,1.8),q);
  const neuron=(x,y,q=1)=>at(x,y,p('M-52 -39L-20 -20L-10 0L-19 21L-53 32M-30 -26L-34 -42M-21 17L-27 39M-28 24L-47 20M-53 -7L-22 1L-44 10M-27 1L0 0H146L181 -28M143 0L176 32M161 -11L183 -7M159 15L180 10','none',plum,3.4)+
    d(0,0,18,lilac,plum,2)+d(0,0,8,plum)+r(4,j=>b(23+30*j,-7,24,14,mint,7,jade,1.5))+
    by([[181,-28],[176,32],[183,-7],[180,10]],a=>d(...a,4,plum)),q);
  for(const i of [1433,1434,1435,1518])add(i,'感觉通路 · 打开感受部位','切换刺激类型，点局部对照感受器与传入方向。拖动追踪点，比较刺激和信息所在的位置。',[R('追踪进度',0,10,5,'格')],(k,h,v)=>{
    const s=['鼻腔嗅区','舌等处味蕾','皮肤触觉感受器','皮肤温度感受器'][k],Y=k===1?98:65,skin=k>=2;
    return [tissue(i)+tap(1,1-h,lens(83,84,70,skin?b(-50,-24,100,55,rose,6)+b(-50,-32,100,15,paint(i,'p'))+
      (k===2?arrow(0,-58,0,-28,navy)+r(4,j=>e(0,0,16-3*j,25-4*j,'none',plum,2)):r(3,j=>at(20*j-17,-44,p('M-7 0H7M0 -7V7M-5 -5L5 5M-5 5L5 -5','none',blue,1.7)))+
        p('M-16 -16Q-23 7 0 17L7 -19M0 17L21 -8','none',plum,3)):
      p('M-47 -19L-28 -42Q32 -49 38 -6V38L-31 27L-36 2Z',sand,ochre,1.5)+
      p('M-38 -21L8 -30Q23 -23 13 -5V17L-30 16V5H5V-15H-37Z',rose,berry)+e(-8,11,23,7,coral)+
      r(4,j=>spot(-20+7*j,k?4:-22,plum,3))+target(-11,k?7:-20,13)))+
      brain(i,283,64,.97)+poly([[133,Y],[190,92],[236,67]],plum,h?5:2)+track([[133,Y],[190,92],[236,67]],v/10)+
      tag(251,135,s,185)+tabs(0,k,labels(i)),
      labels(i)[k]+'由'+s+'接收。'+labels(i,1)[h]+' · 进度 '+v+' 格。',
      '感受器接受相应刺激，信息经神经传入中枢，产生相应感觉。'+(k===0?'气味成分可刺激嗅觉感受器。':k===1?'味觉与嗅觉会共同影响进食体验。':'同在皮肤中，不同感受器可感受不同刺激。')];
  });
  const spine=(x,y,c)=>at(x,y,l(0,-1,0,72,c,9)+r(8,j=>p('M-31 '+(12*j-8)+'L0 '+9*j+'L31 '+(12*j-8),'none',ochre,2.6)));
  for(const i of [1508,1515,1516,1836])add(i,'中枢与周围 · 分层查看','点击结构名放大局部，再点放大镜看分区。脑的侧面视图中，左侧是前方，色块仅标相对位置。',[C('皮层示例',['前部运动相关区','后部视觉相关区'])],(k,h,v)=>{
    const s=['脑是中枢的一部分','大脑表层灰质','中枢内的脊髓','中枢外的神经'][k];
    return [tissue(i)+spine(86,68,h?plum:tan)+brain(i,76,40,.83)+target(...[[61,41],[66,20],[86,99],[117,111]][k],15)+
      tap(1,1-h,lens(245,63,57,k<2?brain(i,0,3,1.04)+(k===1?arcDots(0,2,39,v?301:215,v?369:278,plum,5):''):
        k===2?d(0,0,35,sand,ochre,2)+r(4,j=>at(0,0,e(0,13,7,15,plum),1,45+90*j)):
          r(3,j=>at(0,-20+j*20,p('M-37 1Q0 -12 37 1','none',tan,7)+l(-37,1,37,1,slate,1))))+
        tag(245,140,h?k===3?'周围神经系统':'中枢神经系统':s,h?122:148))+
      (k===1?'':spot(53+v*44,28,plum,4))+tabs(0,k,labels(i)),
      labels(i)[k]+' · '+labels(i,1)[h]+'，'+s+'。紫色皮层示例'+(v?'为后方视觉相关区。':'为前部运动相关区。'),
      '脑和脊髓组成中枢部分，周围神经联系身体各处。大脑皮层是大脑表面的灰质，局部功能有分工，也要协作。'];
  });
  for(const i of [1509,1837])add(i,'神经元 · 放大信号经过的部位','沿轴突拖动信号，左图点击分支，右图放大对应细节。动点标进程，不能当成物质流动。',[C('放大镜',['局部','局部标记'])],(n,k,v)=>{
    const q=n<2?0:n<3?1:n<9?2:3,x=[30,59,82,102,123,144,165,186,205,224,243][n]*.86,Y=[60,71,90,90,90,90,90,90,90,77,66][n],
      title=['树突','胞体','轴突','末梢'][q],s=['接收信息','整合信号','向远端传导','传向下一个细胞'][q];
    return [tissue(i)+neuron(70,90,.78)+
      by([[38,65],[70,90],[123,90],[207,68]],([u,w],j)=>tap(0,[0,2,5,10][j],d(u,w,15,'#ffffff15',q===j?teal:muted,1.5)))+
      arrow(24,29,198,29,plum,2)+spot(x,Y,orange,7)+
      tap(2,1-v,lens(287,78,59,[p('M32 23L-2 1L-23 -34M-2 1L-32 11L-40 25M-14 -18L-37 -15','none',plum,7),
        d(0,0,36,lilac,plum,2)+d(0,0,15,plum)+spot(-5,-3,rose),
        l(-45,0,45,0,plum,6)+r(2,j=>b(-39+j*44,-10,34,20,mint,9,jade,2)),
        l(-44,0,-14,0,plum,7)+d(-14,0,15,lilac,plum,2)+l(13,-31,13,31,teal,7)+r(4,j=>d(4,6*j-9,2,plum))][q]+
        (v?target(0,0,20):'')))+tag(112,139,k?s:title,k?158:95)+rail(0,n,0,10),
      '第 '+n+' 格 · '+labels(i,1)[k]+' · '+title+'，'+s+'。'+(v?'放大图中已圈出局部。':'查看局部。'),
      '典型神经元中，树突多接收信息，细胞体参与整合，轴突传导信号，末梢向后续细胞传递信息。'];
  });
  for(const i of [1440,1507])add(i,'两路信号 · 哪条依靠血液','点按血管或神经元，追踪信号，再放大末端。两行的示意长度不代表速度。',[C('末端',['全图','局部放大'])],(k,n,v)=>[
    tissue(i)+tap(0,0,capillary(35,31,209,26)+tissueCells(33,46,i,5,.66))+
    tap(0,1,neuron(78,118,.85))+b(9,11+71*k,232,66,'none',12,teal,2)+
    spot(35+23*n,44+73*k,orange,7)+tap(2,1-v,lens(297,77,v?55:45,
      k?l(-36,0,-13,0,plum,7)+d(-13,0,13,lilac,plum,2)+l(15,-25,15,25,teal,5):
        tissueCells(0,0,i,4,.85)+spot(1,6,orange)))+
    text(300,148,k?'神经末梢':'靶细胞',105)+rail(1,n,0,8),
    labels(i)[k]+' · '+(v?'局部放大':'全图')+' · 第 '+n+' 格。'+(k?'神经冲动沿神经纤维传导。':'激素可随血液到达靶细胞。'),
    '神经调节依靠神经系统传递信息。内分泌细胞释放的激素随体液运输，仅相应靶细胞能作出特定反应。']);
  for(const i of [1513,1514,1689])add(i,'经验对照 · 含义从哪里来','选天生的吸吮反射或约定铃声。点切换有无经验，沿记录比较听见与理解约定。',[C('追踪',['刺激','识别','反应'],1)],(k,v,n)=>{
    const knows=!k||v;
    return [tissue(i)+tap(0,1-k,k?at(53,70,p('M-31 17Q-23 10 -22 -13Q-16 -38 0 -36Q22 -36 24 -15Q24 8 33 17Z',gold,ochre,2)+d(0,22,6,ochre)):
      e(53,68,30,21,rose,berry,2)+p('M25 68Q55 54 81 68Q50 85 25 68Z',coral))+
      brain(i,177,65,.88)+tap(1,1-v,b(240,24,107,v?74:68,paper,6,teal,2)+text(294,63,v?'有过学习':'未学习',92)+
      (v?l(263,79,326,79,teal,3):''))+
      poly([[50,119],[173,119],[299,119]],muted,4)+arrow(50,119,n?[0,173,299][n]:50,119,knows?teal:ochre)+
      spot([50,173,299][n],119,knows?teal:ochre,6)+text(64,148,k?'约定铃声':'口部接触',116)+text(282,148,k?knows?'可按约定反应':'尚不知约定':'吸吮反射',134)+
      tabs(2,n,['刺激','识别','反应']),
      ['刺激','识别','反应'][n]+' · '+labels(i)[k]+'，'+labels(i,1)[v]+'。'+(k?knows?'可根据已知信号反应。':'听见了也未必了解约定。':'吸吮反射无须学过铃声含义。'),
      '是否需要生活经验是本例的判断依据。图示为行为证据的顺序，没有定位具体反射中枢。'];
  });
  add(2084,'反馈回路 · 偏差越小越好吗','初始向左偏 5 格。向右拖动修正目标，点最后阶段重新观察，分清修正量和剩余偏差。',[],(n,k)=>[
    frame(ice)+r(12,j=>l(15+j*30,19,15+j*30,149,paper,1.8))+l(195,9,195,147,blue,3,'6 4')+
    arrow(45,102,45+n*30,102,ochre,3)+grip(45+n*30,103,0,30)+
    at(45+(k===2?n*30:0),68,person(0,1,teal,1)+l(-22,4,22,4,slate,4))+tag(180,141,k===2?'离标线 '+Math.abs(n-5)+' 格':labels(2084,1)[k],143)+
    tabs(1,k,labels(2084,1)),
    '阶段 · '+labels(2084,1)[k]+'。向右修正 '+n+' 格，'+(k===2?n===5?'回到标线。':'还向'+(n<5?'左':'右')+'偏 '+Math.abs(n-5)+' 格。':'等待复查结果。'),
    '修正后重新观察才获得反馈。修正不足会保留原偏差，超过 5 格则偏向另一侧。']);
  const kidney=(i,x,y,q=1,flip=1)=>at(x,y,group(
    p('M11 -10C33 -17 20 -43 -4 -36C-42 -32 -39 32 -6 36C23 41 31 13 12 8Q2 0 11 -10Z',paint(i,'a'),berry,2)+
    p('M16 0Q-12 4 -13 -18M0 1L-19 14M-5 -3L-22 -7','none',sand,4),
    'transform="scale('+flip+' 1)"'),q);
  const bone=(i,cut)=>at(95,83,
    p('M-57 -23Q-36 -14 46 -19C77 -50 100 -7 77 1C94 21 70 48 43 20Q-35 14 -53 27C-81 40 -94 15 -78 0C-99 -26 -74 -42 -57 -23Z',sand,ochre,2)+
    p('M-50 -19Q-8 -12 43 -17','none',berry,4)+
    (cut?b(-58,-11,117,22,paint(i,'n'),9,ochre,2)+
      r(2,j=>r(6,z=>d((j?63:-63)+6*cos(60*z),11*sin(60*z),3.4,ochre))):l(-69,7,66,4,ivory,6)),1,-20);
  for(const i of [1442,1443,1445])add(i,'长骨 · 从表面到切面','点长骨切换表面和剖面，选择观察部位。放大视图按结构示意，骨内成分以符号表示。',[C('放大层',['原区','局部细节'])],(n,k,z)=>{
    const material=i===1445,s=(material?['有助于硬度','有助于韧性','兼有硬度和韧性']:['中段呈管状','覆盖大部分外表','骨干内部','两端较膨大'])[n],w=z?38:31;
    return [tissue(i)+tap(1,1-k,bone(i,k)+target(...(material?[108,79]:[[72,107],[70,73],[125,73],[159,60]][n]),13))+
      tap(2,1-z,lens(269,70,62,material?
        (n!==0?r(6,j=>wave(-37,-27+j*11,74,z?5:2,1.4,berry,j*40)):'')+
        (n!==1?r(10,j=>b(-32+17*(j%4),-25+20*Math.floor(j/4),z?13:10,9,tan,2,ochre)):''):
        n===3?r(5,j=>r(4,h=>l(-32+j*16,-32+h*16,-32+(j%4+1)*16,-16+h*16,ochre,2.4))):
        d(0,0,w,sand,n===1?berry:ochre,n===1?7:2)+d(0,0,w*.56,paint(i,'n'),ochre,2)+
        (n===2?r(5,j=>d(10*cos(72*j),10*sin(72*j),3,blood)):'')))+
      text(270,152,s,162)+tabs(0,n,labels(i)),
      labels(i)[n]+' · '+labels(i,1)[k]+'，'+(z?'局部细节':'原区')+'。'+s+'。',
      material?'曲线表示胶原纤维，方片表示无机盐。骨的性质由多种成分与结构共同决定。':'看表面才能定位骨膜，剖开后可见骨干内的骨髓腔。骨端的疏松结构与骨干不同。'];
  });
  for(const i of [1446,1447])add(i,'骨架 · 旋转正面与侧面','点图切换正侧视图，比较脊柱的弯曲与四肢位置。右侧摘出一组结构放大。',[C('特写',['脊柱','肋骨','四肢'])],(k,h,z)=>{
    const c=h?slate:berry,t0=h?teal:muted,
      axis=p(k?'M-2 0Q-14 12 -3 21Q10 36 -3 53Q-10 64 0 74':'M0 0V74','none',c,6)+
        r(7,j=>e(k?-8:0,21+j*4,k?17:24-j*.7,5,'none',c,1.8)),
      legs=r(2,j=>at(0,0,poly([[0,12],[j?26:-26,15],[j?34:-34,42],[j?39:-39,68]],t0,5)+
        poly([[0,68],[j?13:-13,73],[j?15:-15,99],[j?17:-17,124]],t0,6),1,k?(j?9:-12):0));
    return [tissue(i)+tap(0,1-k,at(93,36,e(k?-7:0,-12,14,16,sand,c,2)+axis+legs))+
      tap(2,(z+1)%3,lens(261,76,66,z===0?at(0,-50,axis,1.4):z===1?at(0,-36,axis,1.2):at(0,-55,legs,.9)))+
      text(263,155,['脊柱与胸廓','肋骨','四肢'][z],144)+tabs(1,h,['中轴骨','四肢骨']),
      labels(i)[k]+' · '+labels(i,1)[h]+'，放大'+['脊柱','肋骨','四肢'][z]+'。'+(h?'四肢骨连接到躯干。':'脊柱和肋骨属于中轴骨。'),
      '人体脊柱从侧面可见生理性弯曲。图中只选部分骨骼，曲线和数量均作简化。'];
  });
  add(1438,'胰腺 · 导管与血管','点两条不同通路，拖动分泌物标记，放大观察分泌部位。',[R('追踪进度',0,10,5,'格'),C('放大',['结构','输出方向'])],(k,n,v)=>{
    const P=k?[[109,64],[109,117],[197,117]]:[[76,84],[39,84],[39,116]];
    return [tissue(1438)+p('M38 21C-5 50 17 121 47 129Q54 136 67 134','none',coral,19)+
      p('M40 92C29 31 152 31 198 31C189 61 104 76 67 96Q46 106 40 92Z',paint(1438,'n'),ochre,2)+
      tap(0,0,p('M173 43L75 84H24','none',navy,5)+tissueCells(72,69,1438,5,.54))+
      tap(0,1,capillary(82,106,122)+l(109,59,109,110,blood,4)+d(109,62,16,paint(1438,'p'),berry))+
      poly(P,k?blood:navy,3)+track(P,n/10,blue)+
      tap(2,1-v,lens(276,76,60,tissueCells(0,0,1438,6,1.2)+(v?arrow(0,0,k?0:-36,k?40:0,k?blood:navy,4):d(0,0,10,k?rose:ice))))+
      rail(1,n,0,10,174,19,122)+tabs(0,k,['外分泌部','胰岛'],174,157,198),
      labels(1438)[k]+' · 第 '+n+' 格，'+(v?'突出方向。':'查看结构。')+(k?'胰岛分泌的激素进入血液。':'胰液经导管流入小肠。'),
      '同一胰腺含两类组织。外分泌有导管，胰岛是内分泌部分。'];
  });

  for(const i of [1497,1506])add(i,'水分去向 · 统一时长与单位','点每条分流查看对应器官。右侧计入全部失水记录，注意区分排泄与食物残渣排出。',[C('器官',['皮肤','肺','肾','消化道'])],(q,k,n)=>{
    const A=[q,300,1100,100],F=v=>k?fmt(v/1000)+' L':v+' mL';
    return [tissue(i)+by(A,(v,j)=>tap(2,j,at(0,25+j*37,text(39,4,['体表','呼气','尿液','粪便'][j],66)+
      bar(72,-8,v*.099,14,j===n?teal:sea)+text(217,4,F(v),70)+(n===j?l(7,13,253,13,ochre,2):''))))+
      [r(4,j=>at(272+23*j,41,p('M0 -12Q14 4 0 7Q-14 4 0 -12Z',blue))),lungs(304,48,i,.81),
        kidney(i,306,51,.88),wave(265,48,79,21,2,blood)][n]+
      choice(1,k,F(q+1500),302,112,k?91:99)+rail(0,q,200,800),
      ['体表经皮肤','呼气经肺','尿液由肾形成','粪便经消化道排出'][n]+' · '+F(A[n])+'。同一时段总量 '+F(q+1500)+'。',
      '课堂虚构记录。1 L = 1000 mL。计入水分去向时可合计，谈排泄概念还要区别排遗。'];
  });
  for(const i of [1500,2217])add(i,'两侧汇合 · 尿液的路径','选左侧或右侧，从肾出发向下追踪。点结构对照形成、输送、储存和排出。',[C('局部',['外形','尿液流向'])],(n,k,h)=>{
    const x=k?157:44,X=k?122:78;
    return [tissue(i)+r(2,j=>tap(1,j,kidney(i,j?157:44,42,.8,j?-1:1)+poly([[j?157:44,42],[j?122:78,50],[j?122:78,104],[100,124]],j===k?ochre:tan,j===k?6:3)))+
      tap(0,4,l(100,131,100,157,ochre,9))+tap(0,3,e(100,122,32,20,paint(i,'p'),berry,2))+
      tap(0,2,d(X,77,13,'#ffffff33',teal))+target(...[[x,42],[X,77],[100,122],[100,150]][n-1],12)+
      tap(2,1-h,lens(269,72,58,[kidney(i,274,72,1.2),b(257,26,24,88,paint(i,'n'),8,ochre),
        e(269,72,42,31,paint(i,'p'),berry),l(269,44,269,103,tan,12)].map(s=>at(-269,-72,s))[n-1]+
        (h?arrow(0,-21,0,21,blue,4):'')))+text(269,152,['肾 · 形成','输尿管 · 输送','膀胱 · 储存','尿道 · 排出'][n-1],156)+rail(0,n,1,4),
      labels(i,1)[k]+' · '+(h?'尿液流向':'外形')+'。'+['肾形成尿液。','输尿管输送尿液。','膀胱暂存尿液。','尿液从尿道排出。'][n-1],
      '两侧尿液各经一条输尿管，汇入同一膀胱。尿道是最后共同的出口。'];
  });
  add(1502,'水量收支 · 肾单位简图','拖动滤过总量与重吸收比例。点小管切换水量条，观察返回血液的部分与余下部分。',[C('读量',['重吸收','余量'])],(q,h,v)=>{
    const U=q*h/100;
    return [tissue(1502)+capillary(17,17,175,20)+d(53,66,29,sand,ochre,3)+r(8,j=>d(53+11*cos(j*45),63+11*sin(j*45),7,rose,blood,1.6))+
      tap(2,1-v,p('M55 93H107V132H154V74H194','none',tan,12)+arrow(153,74,153,39,blue,4)+arrow(174,73,205,73,teal,3))+
      panel(211,24,140,v?'余下':'重吸收',fmt(v?q-U:U)+' 份')+
      bar(214,87,q*1.09,14,muted)+bar(214,87,(v?q-U:U)*1.09,14,teal)+twin(1502,q,h),
      '滤过 '+q+' 份，重吸收率 '+h+'%。'+(v?'余下 '+fmt(q-U):'重吸收 '+fmt(U))+' 份。',
      '重吸收的水回到血液。简化水量账中 '+q+' − '+fmt(U)+' = '+fmt(q-U)+' 份，物质类别不同不能套相同比例。'];
  });
  add(1512,'反应时间 · 三次记录','拖第三次计时，点图切换总平均与单次的参考线。读数单位为毫秒。',[],(n,k)=>{
    const avg=(390+n)/3,X=25+(k?avg:n);
    return [frame()+by([180,210,n],(v,j)=>bar(25,22+j*40,v,19,[teal,sea,tan][j])+text(12,36+j*40,j+1,19))+
      dash(X,12,X,125,blood)+tap(1,1-k,tag(178,143,k?'平均 '+fmt(avg,2)+' ms':'第三次 '+n+' ms',k?148:163))+rail(0,n,100,300),
      '记录为 180、210、'+n+' ms。'+(k?'平均值为 '+fmt(avg,2):'第三次 '+n)+' ms。','三次计时之和 '+(390+n)+' ms 除以 3，平均为 '+fmt(avg,2)+' ms。'];
  });
  add(2093,'同一次抓尺 · 取哪条边','横向旋转读图，下沿在左。拖动读数框后切换边缘，观察记录相差多少。',[],(n,k)=>[
    frame()+b(14,77,332,52,sand,4,ochre)+ruler(24,79,312,30,5)+scaleX(24,101,312,0,30,6)+
    b(24+n*10.4,61,31.2,75,'#329da33d',1,teal,2)+arrow(24+(n+3*k)*10.4,45,24+(n+3*k)*10.4,78,blood,3)+
    tag(178,24,n+3*k+' cm',111)+rail(0,n,5,25,175,22,153)+tabs(1,k,['下沿','上沿'],175,193,158),
    '下沿 '+n+' cm，上沿 '+(n+3)+' cm。以'+labels(2093,1)[k]+'记录 '+(n+3*k)+' cm。',
    '两种规则总相差 3 cm，来自读数边缘变化。比较反应时间前须先统一规则。']);
  // Dispersions: point counts describe a model distribution only.
  const granule=(x,y,k,z=1)=>at(x,y,k===2?p('M-6 -2L-3 -6L3 -5L6 2L0 6L-5 5Z',ochre,navy,1):
      k?spot(0,0,tan,6):d(0,0,3.3,teal,paper),z);
  for(const [i,s,lesson] of [
    [834,'泥水','判断是不是溶液，先看均一性和稳定性。溶解度与组成计算还需要其他资料。'],
    [863,'均匀与分层','一时透明或均匀都不足以证明形成了溶液，还需了解分散状态与稳定性。'],
    [906,'泥沙','有固体沉积的样品不符合均一稳定的条件。'],
    [994,'三种分散状态','难溶固体小颗粒悬浮与不相溶液体分散形成微滴，不属于同一种状态。'],
    [1005,'微滴与颗粒','同样的取样位置和时段下，再结合液滴或固体的形态判断。'],
    [1015,'油水','乳化可延缓液滴聚集分层，液滴仍存在，不能把延缓分层当作形成溶液的证据。'],
    [1018,'澄清液与沉积','澄清石灰水中有溶解的氢氧化钙，石灰乳还含未溶颗粒。油滴仅作其他样品对照。'],
    [1153,'粉末残留','相似外观的白色粉末在水中可能有不同表现，单凭颜色不能认定成分。'],
    [1190,'浑水','出现沉积时上部可变清，清液中仍可能存在溶解的物质。'],
    [1226,'气体溶于水','气体也可作溶质，溶解后的粒子分散在水中。另两类样品作对照。'],
    [1256,'沉降','沉降看颗粒位置，过滤看孔隙阻隔，吸附看表面作用，三者不能互相替代。']
  ])add(i,'静置与取样 · '+s,'拖动静置进度，点样品上、下半区放大。每种样品追踪 24 个标记，放大图按所选区域的点数重排。',[C('取样位置',['上部','下部'],[834,906,1018,1153,1190,1256].includes(i)?1:0)],(k,n,h)=>{
    const y=j=>k===0?46+25*Math.floor(j/6):k===1?37+(1-n/10)*(9+25*Math.floor(j/6)):130-(1-n/10)*(7+25*Math.floor(j/6)),
      T=ary(24,j=>y(j)).filter(w=>w<83).length,N=h?24-T:T;
    return [frame()+beaker(12,15,139,127,113,ice)+r(24,j=>granule(26+21*(j%6)+(Math.floor(j/6)-1.5)*3,y(j),k,.73))+
      (i===1018&&k===2?r(10,j=>granule(34+18*(j%5),53+51*Math.floor(j/5),0,.8)):'')+
      dash(14,83,151,83)+spot(168,h?112:55,teal)+r(2,j=>tap(2,j,b(13,29+54*j,137,j?58:54,'#ffffff09',5,h===j?teal:'none',2)))+
      tap(2,1-h,lens(269,66,55,r(N,j=>granule(-35+14*(j%6),-24+16*Math.floor(j/6),k,.95))))+
      text(268,143,(h?'下部':'上部')+' · '+N+' 个',147)+tabs(0,k,['均一','油滴','悬浮'],177,4,213)+rail(1,n,0,10,177,237,101),
      '静置进度 '+n+'，上部 '+T+' 点，下部 '+(24-T)+' 点。选'+(h?'下部':'上部')+'。'+['分布均匀，未见分层。','微小油滴趋向上层。','固体颗粒逐渐下沉。'][k],
      lesson+(i===1018&&k===2?'绿色为另示的溶解部分，不计入悬浮颗粒数。':'')];
  });
  for(const i of [786,795,976,1191])add(i,'膜的切面 · 逐种追踪','点选粒子，拖动孔径。按刚性球直径严格小于孔径才通过，比对分离前后。图中为尺寸筛分模型。',[C('放大粒径',['5 nm','13 nm','28 nm','40 nm'],1)],(Q,k,n)=>{
    const D=[5,13,28,40],N=D.filter(v=>v<Q).length,S=D[n],pass=Q>S;
    return [frame()+by(D,(v,j)=>at(0,21+37*j,
      l(114,-18,114,-Q*.36,slate,6)+l(114,Q*.36,114,18,slate,6)+dash(16,0,193,0)+
      tap(2,j,d(k&&v<Q?182:56,0,v*.36,v<Q?teal:tan,navy)+d(k&&v<Q?182:56,0,16,'#ffffff12',n===j?berry:'none',2))))+
      lens(277,66,59,l(0,-51,0,-Q,slate,6)+l(0,Q,0,51,slate,6)+d(0,0,S,pass?'#20967a88':'#e99d3888',navy,1.5))+
      text(277,146,S+' nm · '+(pass?'能通过':'会截留'),147)+rail(0,Q,2,45,179,21,135)+tabs(1,k,['分离前','分离后'],179,179,173),
      '孔径 '+Q+' nm，放大 '+S+' nm，'+(pass?'能通过。':'截留。')+(k?'通过 '+N+' 种，截留 '+(4-N)+' 种。':'尚未分流。'),
      i===795?'只有最大粒径也严格小于孔径，整组才都能通过。真实分离还受其他条件影响。':i===976?'产品支路只有能通过的标记。真实淡化膜不能单凭本图的粒径判定。':'清液中仍可有多种溶解成分。每个标记代表一种直径，不表示真实数量。'];
  });
  for(const i of [845,1026,1047])add(i,'气体溶解 · 移动平衡点','固定水量，拖动温度档与相对分压。按图中的假想气体曲线，比较初始溶解量和新的平衡容量。',[R('初始已溶',2,12,8,'份')],(P,T,M)=>{
    const A=16*P/(1+T),q=Math.max(0,M-A),X=171+(T-1)*52;
    return [frame()+beaker(12,12,122,139,86,sky)+r(Math.floor(Math.min(A,M)),j=>spot(28+j%4*27,84+22*Math.floor(j/4),teal,4))+
      r(Math.ceil(q),j=>d(27+19*(j%6),23+19*Math.floor(j/6),j===Math.ceil(q)-1?3+(q-j)*4:7,paper,blue))+
      graph(147,75,202,66,4)+trace(171,130,156,x=>16*P/(2+x*3)*6,teal,36)+
      dash(154,130-M*6,338,130-M*6,blood)+grip(X,130-A*6,1,52)+text(249,155,'容量 '+fmt(A)+' 份',168)+twin(i,P,T),
      '分压 '+P+' 倍，温度第 '+T+' 档，平衡容量 '+fmt(A)+' 份，原已溶 '+M+' 份，最多析出 '+fmt(q)+' 份。',
      '红线是原有量，蓝绿曲线只示意趋势。'+(i===1026?'容量较小也不等于零。':'分压提高使给定气体溶解量增大，本例中升温使其减小。')];
  });
  // Component accounting: bars encode mass, circles encode fraction.
  const massDial=(x,y,w,R=45,c=teal)=>at(x,y,d(0,0,R+6,paper,slate,1.5)+arcDots(0,0,R-5,-90,270,muted,11)+
    (w?arcDots(0,0,R-5,-90,-90+w*3.6,c,11):'')+text(0,5,fmt(w,2)+'%',R*1.63,navy,15));
  const pairMass=(x,y,W,u,v,c=teal)=>bar(x,y,W,16,muted)+bar(x,y,W*u/v,16,c);
  for(const [i,name,sub,other,lesson] of [
    [782,'岩样','X','其余','总量不同，百分数相同也不保证实际质量相同。'],
    [844,'糖水','糖','水','糖的百分数相对整份糖水。极端份额只作组成计算，不代表都能溶解。'],
    [1060,'化合物','氧','其余','每个百分数对应一种假设组成，同一种纯化合物中氧的质量分数固定。'],
    [1082,'原料','有效成分','杂质','若杂质不参与，只能用有效质量计算相应的参与量。'],
    [1120,'地壳样本','甲金属','其余','地壳元素的分布看质量分数，不按颗粒个数比较。'],
    [1124,'工业原料','铁','其余','在流程图中追踪的是铁元素的去向，不能把原料总质量当作铁量。'],
    [1148,'铜锌样品','铜','锌','只含铜和锌时，锌份额是铜份额的补数。端点表示纯金属。'],
    [1221,'地壳模型','元素甲','其余','地壳与人体的元素含量要分别认定整体。此处数值为模拟比例。'],
    [1307,'液相模型','P','其余','已知总量和百分数后，可以反推成分质量。']
  ])add(i,name+' · 从整份到分样','圆环表示目标成分的占比，点按可看余项。四条质量条各表示原样四分之一，调取样比例核对分母。',[C('追踪',[sub,other])],(m,x,k,v)=>{
    const n=2**k,U=orig(i).unit,P=v?100-x:x,M=m/n,A=M*P/100,c=v?ochre:teal,
      T=m/orig(i).max,s=(v?other:sub);
    return [frame()+tap(3,1-v,massDial(79,72,P,51,c))+
      by(ary(4,j=>j),j=>at(149,17+j*27,dim(pairMass(0,0,186*T,P,100,c),j<4/n?1:.18)+
        (j<4/n?spot(190,7,c,4):'')))+
      text(79,147,s,133)+tag(244,143,fmt(A)+' / '+fmt(M)+' '+U,191)+tabs(2,k,['全份','半份','¼ 份'],177,4,177)+
      rail(1,x,0,100,177,204,132),
      '整份 '+m+' '+U+'，'+sub+'占 '+x+'%。'+labels(i,2)[k]+'总量 '+fmt(M)+' '+U+'，其中'+s+' '+fmt(A)+' '+U+'。',
      '均匀分样，'+s+'所占 '+P+'% 不变，取出质量＝所取总质量 × 份额。'+lesson];
  });
  for(const [i,M,A,s,title] of [[819,100,8,'糖','统一到每百克'],[843,100,10,'糖','稀释前后'],[914,500,100,'A','余样前后'],[944,100,40,'棉','面料和里料'],[1262,100,10,'溶质','两份溶液']])
    add(i,title+' · 质量加权','拖乙的总量和占比。上图比较各份，切换合计后查目标成分质量。百分比端点只作数学对照。',[C('条长基准',['实际质量','各自百分比'])],(m,x,k,v)=>{
      const B=m*x/100,S=M+m,T=A+B,P=100*T/S,c=i===944?plum:teal,max=M+orig(i).max;
      return [frame()+(k?tap(3,1-v,massDial(78,76,P,55,c)+pairMass(165,29,v?178:178*S/max,T,S,c)+
          text(253,69,fmt(T)+' / '+S+' g',172)+bar(165,85,178*M/S,12,sea)+bar(165+178*M/S,85,178*m/S,12,tan)):
        by([[M,A],[m,B]],([u,a],j)=>tap(3,1-v,pairMass(15,28+60*j,v?203:203*u/max,a,u,c)+
          text(281,40+60*j,fmt(a)+' / '+u+' g',121)+text(281,60+60*j,fmt(a*100/u,2)+'%',112))))+
        text(176,144,s+' · '+(v?'按百分比':'按质量')+' · 差 '+fmt(Math.abs(B-A))+' g',311)+
        tabs(2,k,['对照','合计'],177,4,160)+rail(0,m,orig(i).min,orig(i).max,177,189,144),
        '甲 '+M+' g，乙 '+m+' g，乙中'+s+'占 '+x+'%。'+(v?'按各自百分比':'按实际质量')+'读条。'+(k?'合计 '+T.toFixed(2)+' g，约占 '+fmt(P,2)+'%。':'甲含 '+A+' g，乙含 '+fmt(B)+' g。'),
        i===914?'余样与原样的目标质量变化为 '+mag(B-A)+' g。两时点合计只作数学对照，不能当作实际余量。':i===843?'糖的质量'+(A===B?'相同。':'不同。')+'只有糖量不变、总量增加，才符合单纯加水的质量关系。':
          '合计时，分子取两份'+s+'质量之和，分母取两份总量之和。'+(i===1262?'本题假定无反应、无损失、溶质全溶。':'不直接把两个百分数平均。')];
    });
  for(const i of [856,919])add(i,'容器边界 · 质量账本','拖动两份组分，点称量台切换去皮与连杯读数。假设溶质完全溶解，标记仅示意份额。',[R('杯重',50,150,100,'g',10)],(A,B,k,W)=>{
    const M=A+B;
    return [frame()+tap(2,1-k,beaker(30,9,121,106,M*.53,sky)+r(A,j=>d(43+((j*37)%93),112-(j+.5)*M*.48/Math.max(1,A),1.8,teal))+
      b(15,117,151,34,navy,6)+text(90,140,M+(k?W:0)+' g',115,paper,18))+
      massDial(263,61,100*A/M)+pairMass(192,123,M*.83,A,M)+bar(192,145,W*.95,k?9:5,tan)+twin(i,A,B),
      '溶质 '+A+' g，溶剂 '+B+' g，杯重 '+W+' g。'+labels(i,2)[k]+'示数 '+(M+(k?W:0))+' g，溶质质量分数 '+fmt(100*A/M,2)+'%。',
      '净液质量 '+M+' g。杯重即使计入秤盘示数，也不能进入溶液质量分数的分母。'];
  });
  add(857,'糖与盐 · 两种溶质共用一种溶剂','拖糖盐总份额，点选均匀水溶液的一部分。改变两种溶质之间的份额时，观察总质量分数。',[R('溶质中糖占比',25,75,50,'%',25)],(n,k,h)=>{
    const f=2**(-k),Q=n*4*f;
    return [frame()+beaker(18,9,127,137,125,sky)+r(4,j=>r(n,u=>d(29+14*u,37+30*j,5,orange)+arcDots(29+14*u,37+30*j,3,-90,h*3.6-90,teal,3.8)))+
      dim(b(19,18,125,125-125*f,paper,0),.77)+panel(166,8,184,'溶剂 · 水',80*f+' 份')+panel(166,74,184,'糖 ＋ 食盐',fmt(Q*h/100)+' ＋ '+fmt(Q*(100-h)/100)+' 份')+
      pairMass(168,133,180,h,100)+rail(0,n,1,8,175,24,98)+tabs(1,k,['整杯','一半','¼ 份'],175,140,212),
      '设 '+n+' 格，所取水 '+80*f+' 份，溶质共 '+Q+' 份，其中糖占 '+h+'%。总溶质质量分数 '+fmt(n*100/(20+n),2)+'%。',
      '水为溶剂，糖和食盐为溶质。点的颜色表示比例，均匀分样时各组成质量同比例减少。'];
  });
  for(const i of [984,1003])add(i,'换分母 · 从 100 g 溶液到 100 g 水','拖动目标占比和给定温度下的溶解度。点左右两栏，在两种分母间换算。',[C('配比依据',['100 g 溶液','100 g 水'],1)],(w,S,v)=>{
    const water=v?100:100-w,F=w*water/(100-w),cap=S*water/100,remainder=Math.max(0,F-cap),H=100*S/(100+S);
    return [frame()+tap(2,1-v,beaker(16,15,107,134,1.18*water,sky)+r(Math.ceil(remainder/5),j=>granule(26+10*(j%9),142-10*Math.floor(j/9),2,.68)))+
      bar(145,26,F*1.92,17,teal)+bar(145,72,cap*1.92,17,ochre)+dash(145+1.92*cap,12,145+1.92*cap,96,blood)+
      text(243,60,'需求 '+fmt(F,2)+' g',181)+text(243,106,'上限 '+fmt(cap,2)+' g',181)+
      tag(243,138,remainder>1e-8?'超出上限':'可达到',140,remainder>1e-8?berry:teal)+twin(i,w,S),
      '目标 '+w+'%，溶解度 '+S+' g。按'+(v?'每 100 g 水':'每 100 g 目标溶液')+'计，水 '+water+' g，需要 '+fmt(F)+' g，超过上限 '+fmt(remainder)+' g。',
      '每 100 g 水需要 '+fmt(100*w/(100-w))+' g 溶质，饱和质量分数 '+fmt(H,2)+'%。超过上限时，加入的溶质有一部分不能溶解。'];
  });
  add(1362,'两级含量 · 从矿石到铁元素','点开第二层看氧化铁中的铁份额，其他组分在本例中不含铁。按 Fe₂O₃ 中铁质量分数 70% 计算。',[C('读取',['氧化铁','铁元素'])],(m,w,k)=>{
    const M=m*w/100,F=M*.7;
    return [frame()+massDial(70,81,w,50,ochre)+tap(2,1-k,by([[m,'矿石'],[M,'氧化铁'],[F,'铁元素']],([v,s],j)=>
      at(145,23+j*49,bar(0,0,v*1.97,14,[slate,ochre,teal][j])+text(94,32,s+' '+fmt(v)+' g',182)+
      (j===k+1?d(-7,7,5,blood):''))))+twin(1362,m,w),
      '样品 '+m+' g，氧化铁占 '+w+'%，读出'+(k?'铁 '+fmt(F):'氧化铁 '+fmt(M))+' g。铁占矿石 '+fmt(.7*w)+'%。',
      '氧化铁 '+fmt(M)+' g，其中铁元素 '+fmt(F)+' g。两级百分比连乘，不能相加。'];
  });
  add(1371,'100 mL 标签 · 从体积转质量','拖密度和溶质标签。点瓶身改变所取均匀溶液的体积，核对质量分数。',[C('取量',['半份','一份','双份'],1)],(D,m,k)=>{
    const V=[50,100,200][k],M=V*D,s=m*V/100;
    return [frame()+tap(2,(k+1)%3,beaker(26,12,123,126,.57*V,ice)+tag(88,104,V+' mL',97,teal))+
      massDial(261,67,m/D)+bar(172,132,M*.58,10,sea)+bar(172,132,s*.58,10,tan)+twin(1371,D,m),
      '密度 '+D+' g/mL，每百毫升 '+m+' g 溶质。取 '+V+' mL，溶液质量 '+fmt(M)+' g，含溶质 '+fmt(s)+' g。',
      '质量分数 '+fmt(s)+' ÷ '+fmt(M)+' × 100% ≈ '+fmt(m/D,2)+'%。不能把毫升数直接放在质量分数的分母。'];
  });
  for(const [i,a,z,lesson] of [
    [864,'铜','锌','示意图支持多种原子混在同一种金属材料中的解释。'],
    [989,'甲','乙','成分表能帮助判断材料类别，实际硬度和耐蚀性仍需性能资料。'],
    [1131,'铜','锌','铜锌黄铜属于合金，不能因为列出两种金属就认定是复合材料。'],
    [1160,'镁','铝','用镁和铝作组成示例，判断用途还要核对材料的具体性质。']
  ])add(i,'金属结构 · 打开局部晶格','点阵列中的标记查看周边。改变第二成分的数量后，对照分开放置与均匀混合的示意。',[R('放大位置',1,24,6,'号')],(k,n,h)=>{
    const X=j=>23+j%6*29,Y=j=>23+Math.floor(j/6)*31,
      Z=j=>k===1?(7*j+1)%24<n:k===2&&j>=24-n,
      atom=j=>d(0,0,Z(j)?10:12,paint(i,Z(j)?'v':'n'),Z(j)?blue:ochre,1.3),
      u=h-1;
    return [tissue(i)+r(24,j=>tap(2,j+1,at(X(j),Y(j)+(k===2&&Z(j)?9:0),atom(j))))+
      target(X(u),Y(u)+(k===2&&Z(u)?9:0),14)+
      lens(271,64,57,r(24,j=>j!==u&&Math.abs(X(j)-X(u))<31&&Math.abs(Y(j)-Y(u))<32&&
        (k!==2||Z(u)===Z(j))?at(X(j)-X(u),Y(j)-Y(u),atom(j),.81):'')+at(0,0,atom(u),1.36))+
      text(270,143,h+' 号 · '+(Z(u)?z:a),142)+rail(1,n,1,12,145,23,136)+tabs(0,k,labels(i)),
      labels(i)[k]+' · '+z+'设定 '+n+' 个，当前 24 个标记中有 '+(k?n:0)+' 个'+z+'。第 '+h+' 号为'+(Z(u)?z:a)+'。',
      lesson+'位置仅示意，标记数量比例不能直接当作质量分数。'];
  });
  for(const i of [796,1181,1207])add(i,'气体份额 · 从总体积拆出各组分','拖动给定气体总体积和氧气体积分数，点击成分条只追踪其中一项。同一温压下比较。',[C('追踪',['氧气','氮气','其他'])],(V,w,k,n)=>{
    const A=[w,100-w-k,k],C=[teal,blue,ochre],values=A.map(x=>x*V/100);
    return [frame()+b(12,16,335,37,paper,6,slate)+by(A,(x,j)=>tap(3,j,b(14+3.31*A.slice(0,j).reduce((a,bv)=>a+bv,0),18,x*3.31,33,C[j],1)))+
      by(values,(u,j)=>tap(3,j,at(15,72+31*j,text(26,5,['氧','氮','其余'][j],49)+bar(57,-5,.34*u,12,C[j])+
        text(280,6,fmt(u)+' mL',106)+(n===j?l(231,10,326,10,C[j],2):''))))+
      twin(i,V,w),'总量 '+V+' mL，氧气 '+w+'%，其他 '+k+'%。追踪'+['氧气','氮气','其他'][n]+'，占 '+A[n]+'%，体积 '+fmt(values[n])+' mL。',
      '氧气 '+fmt(values[0])+' mL，氮气 '+fmt(values[1])+' mL，其他 '+fmt(values[2])+' mL。'+(w===21&&k?'接近常用干空气近似组成。':'这是自定组分。浓度较高的一份不一定含有更多氧气。')];
  });
  for(const i of [789,1179,1324])add(i,'两种物质 · 查沸点表','同压下比较两份纯物质，温度滑块仅用于查资料。点开粒子图，看分子身份与间距。',[C('放大',['氮分子','氧分子'])],(T,k)=>{
    const temp=[-196,-183],name=['氮','氧'],state=j=>T===temp[j]?'在沸点':T>temp[j]?'高于沸点':'低于沸点',
      gas=T>temp[k],eq=T===temp[k];
    return [tissue(i)+by(temp,(v,j)=>tap(1,j,at(16,41+j*77,l(0,0,188,0,muted,6)+
      spot((v+205)*6.26,0,j?blood:blue,j===k?9:6)+arrow((T+205)*6.26,-27,(T+205)*6.26,-4,navy)+
      text(98,23,name[j]+' · '+fmt(v)+' ℃ · '+state(j),194))))+
      lens(282,71,63,r(9,j=>{
        const high=gas||eq&&j<3,y=high?-31+31*Math.floor(j/3):8+13*Math.floor(j/3);
        return at((j%3-1)*(high?31:21),y,d(-4,0,5,paint(i,k?'a':'v'))+d(4,0,5,paint(i,k?'a':'v')),1,high?j*67:14);
      }))+
      text(281,153,fmt(T)+' ℃',114)+rail(0,T,-205,-175),
      '当前 '+fmt(T)+' ℃，氮'+state(0)+'，氧'+state(1)+'。放大'+name[k]+'分子。',
      '沸点相差约 13 ℃。氮沸点较低。分离过程中原有分子身份不变，图中只对照纯物质沸点，不给出混合物气液比例。'];
  });
  return labs;
})();
