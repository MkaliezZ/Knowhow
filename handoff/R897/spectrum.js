// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const spectrum897Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('spectrum897');
  const presets=[
    [R("灯",0,8,4,"盏"),R("风扇",0,5,2,"台")],
    [R("格数",0,25,18,"格"),C("读出",["表和灯","仅灯"],0)],
    [C("信号方向",["正向","反向","无电流"],0),C("观察",["反向双灯","只看甲"],0)],
    [C("信号方向",["正向","反向","无电流"],1),C("观察",["反向双灯","只看甲"],0)],
    [C("甲",["断开","闭合"],1),C("乙",["断开","闭合"],1),C("丙",["断开","闭合"],1),R("公共上限",0.1,1.5,0.8,"A",0.05)],
    [C("甲",["断开","闭合"],1),C("乙",["断开","闭合"],1),C("丙",["断开","闭合"],1),C("丁",["断开","闭合"],1),R("公共上限",0.1,1.5,0.8,"A",0.05)],
    [C("甲",["断开","闭合"],1),C("乙",["断开","闭合"],0),C("丙",["断开","闭合"],1),R("公共上限",0.1,1.5,0.8,"A",0.05)],
    [R("乙开始",7,12,9,"时"),R("乙时长",1,3,2,"h")],
    [C("电源",["左正右负","左负右正"],0),C("电路",["断开","闭合"],1)],
    [C("电源",["左正右负","左负右正"],1),C("电路",["断开","闭合"],1)],
    [C("触点",["断开","闭合"],1),C("视图",["器件轮廓","电路图"],0)],
    [C("触点",["断开","闭合"],0),C("视图",["器件轮廓","电路图"],1)],
    [C("触点",["断开","闭合"],1),C("视图",["器件轮廓","电路图"],1)],
    [C("触点",["断开","闭合"],0),C("视图",["器件轮廓","电路图"],0)],
    [C("连接",["串联","并联"],1),C("总开关",["断开","闭合"],1),C("甲开关",["断开","闭合"],1),C("乙开关",["断开","闭合"],0)],
    [R("节数",1,4,3,"节"),R("单节",1,1.5,1.5,"V",0.1)],
    [C("甲",["正","负","中性"],0),C("乙",["正","负","中性"],0),R("间距",1,4,2,"格")],
    [C("甲",["正","负","中性"],0),C("乙",["正","负","中性"],1),R("间距",1,4,2,"格")],
    [C("甲",["正","负","中性"],1),C("乙",["正","负","中性"],1),R("间距",1,4,2,"格")],
    [R("端电压",0,6,2,"V",0.1),R("甲电阻",5,50,10,"Ω"),R("乙电阻",5,50,20,"Ω"),C("横轴",["电压","电阻"],0)],
    [R("甲阻值",2,12,6,"Ω"),R("乙阻值",2,12,3,"Ω"),R("公共电阻",1,8,4,"Ω")],
    [R("温度",0,40,25,"℃"),C("特性",["升温电阻增大","升温电阻减小"],0)],
    [R("水位",0,50,24,"cm"),R("阈值",5,45,30,"cm")],
    [R("温度",0,50,26,"℃"),R("阈值",5,45,30,"℃")],
    [R("电流",0,2,0.4,"A",0.1),R("电阻",1,12,5,"Ω"),R("时长",1,20,10,"s")],
    [C("甲向右端",["N","S"],1),C("乙向左端",["N","S"],0),R("间距",1,6,3,"格")],
    [R("功率",0,240,120,"W",12),R("每次时长",0,24,2,"h",0.1),R("次数",1,14,1,"次")],
    [R("计量期",1,31,28,"天"),R("总量",0,300,196,"kWh")],
    [R("原读数",1.2,4.8,2.4,"kΩ",0.24),C("显示",["kΩ","Ω"],0)],
    [R("原读数",0.2,0.8,0.4,"A",0.04),C("显示",["A","mA"],0)],
    [R("材料密度",0.5,4,2,"kg/L",0.1),R("计划装入",1,8,5,"L",0.1)],
    [C("路径",["直线","半圆"],1),C("快慢",["等速","加快"],0),R("时刻",0,6,3,"s")],
    [C("路径",["直线","半圆"],0),C("快慢",["等速","加快"],0),R("时刻",0,6,3,"s")],
    [C("路径",["直线","半圆"],0),C("快慢",["等速","加快"],1),R("时刻",0,6,3,"s")],
    [R("次数",1,4,2,"次"),R("时窗",2,8,4,"s",0.4)],
    [R("原读数",0.15,0.6,0.3,"s",0.03),C("显示",["s","ms"],0)],
    [R("厚度",0.01,0.1,0.05,"cm",0.01)],
    [C("观察时刻",["加载前","加载时","卸载后"],1),C("观察材料",["甲","乙","丙"],2)],
    [C("观察时刻",["加载前","加载时","卸载后"],1),C("观察材料",["甲","乙","丙"],1)],
    [R("共同速度",0,90,56,"km/h"),C("动能资料",["显示质量","隐藏质量"],0)],
    [R("A 尺",0.2,1.8,0.84,"m",0.01),R("B 尺",0.2,1.8,1.39,"m",0.01)],
    [R("区间",1,3,1,"段"),C("标记",["折线连接","只看测点"],0)],
    [R("路程",2.4,24,12,"m",1.2),R("总时间",1,8,4,"s",0.2)],
    [R("经过",0,4,2,"分钟"),C("假设",["匀速","先慢后快"],0)],
    [R("附加质量",0,100,0,"%"),R("配重横坐标",0,100,80,"%")],
    [R("单力",0,10,3,"N"),R("两个同向力之和",0,10,6,"N")],
    [R("指针格数",0,4,3,"格"),C("细分",["原始","每格再平分"],0)],
    [R("长",1,4,2,"m",0.2),R("宽",0.75,3,1.5,"m",0.15),R("厚",0.1,0.4,0.2,"m",0.02)],
    [R("长",1.5,6,3,"m",0.3),R("宽",1,4,2,"m",0.2),R("厚",0.25,1,0.5,"m",0.05)],
    [R("原读数",0.8,3.2,1.6,"t",0.16),C("显示",["t","kg"],0)],
    [R("原读数",4,16,8,"g",0.8),C("显示",["g","mg"],0)],
    [R("补入水量",0,500,220,"mL",10)],
    [R("单边数量",1,12,10,"个"),C("观察",["一层","全部"],0)],
    [R("抬角",25,65,40,"°"),R("每侧竖直分量",100,400,300,"N",10)],
    [R("圆心角",30,180,120,"°",5),C("读法",["沿弧","拉直"],0)],
    [R("路程",1,12,6,"格"),R("乙速度",1,6,2,"格/s")],
    [R("共同路程",165.5,662,331,"m",33.1),R("乙速度",336,356,346,"m/s")],
    [R("上行",12000,48000,36000,"km",1000),R("下行",12000,48000,36000,"km",1000),R("进度",0,100,25,"%")],
    [R("上行",12000,48000,36000,"km",1000),R("下行",12000,48000,36000,"km",1000),R("进度",0,100,75,"%")],
    [R("单程",3,12,6,"m",0.6),C("计入",["单程","往返"],1)],
    [R("单程",200,800,400,"格",40),C("计入",["单程","往返"],1)],
    [R("入射角",0,80,32,"°")],
    [R("时刻",0,20,8,"格"),C("关注",["发声片","介质","接收膜"],2)],
    [R("乙钟偏快",1,40,15,"s"),C("状态",["校准前","同步后"],0)],
    [R("屏距",1,5,3,"格"),C("观察",["展开","重新叠加","只看红紫"],0)],
    [R("镜面倾角",52,82,65,"°"),R("目标高度",0,110,72,"格")],
    [R("入射角",0,75,30,"°"),C("光路",["反射","折射","两者"],2)],
    [C("光学模型",["小孔成像","形成影子"],1),R("左段距离",6,12,10,"格"),R("右段距离",4,12,9,"格")],
    [R("物距",1,30,15,"cm"),R("候选像距",1,30,10,"cm")],
    [R("转角",0,360,90,"°",15),C("视角",["以太阳为中心","随地球平移"],0)],
    [C("模型部件",["物体","凸透镜","光屏"],0),R("物体高度",10,45,30,"格",5)],
    [R("裸眼会聚偏移",-1,1,0,"格"),C("孔径",["小","中","大"],1)],
    [C("传声",["空气传声","骨传声"],0),R("跟踪段",0,4,0)],
    [R("记录序号",1,5,2,"条")],
    [R("记录序号",1,3,2,"条")],
    [R("记录时刻",0,14,4,"min"),C("过程",["持续吸热","持续放热"],1),R("平台终点",4,13,10,"min")],
    [R("记录时刻",0,14,6,"min"),C("过程",["持续吸热","持续放热"],0),R("平台终点",4,13,11,"min")],
    [R("相对高度",0,8,4,"格")],
    [R("温度",0,60,40,"℃"),R("压强",85,120,101.3,"kPa",0.1)],
    [R("时间",0,10,6,"min"),C("情景",["标准气压","较低气压"],0),R("吸热强度",1,3,1,"档")],
    [R("下游面积 / 上游",0.5,2,0.5,"倍",0.1),R("上游静压",2,5,4,"kPa")],
    [R("甲初温",0,90,72,"℃"),R("乙初温",0,90,24,"℃"),R("平衡进度",0,100,10,"%")],
    [R("液柱格数",0,10,8,"格"),C("视线",["平视","俯视","仰视"],0),R("每格",1,5,1,"℃")],
    [R("液柱格数",0,10,6,"格"),C("视线",["平视","俯视","仰视"],1),R("每格",1,5,2,"℃")],
    [R("冲程序号",1,40,1,"次")],
    [R("杯的倾角",-35,35,22,"°"),C("参照",["墙面水平线","杯底方向"],0)],
    [C("状态",["固态","液态","气态"],0),R("容器宽度",110,284,180,"格",2)],
    [C("状态",["固态","液态","气态"],2),R("容器宽度",110,284,180,"格",2)],
    [R("时刻",0,10,3,"min"),R("甲的完成时刻",2,10,4,"min"),C("查看",["累计量","全段平均"],0)],
    [R("观测时刻",0,16,4,"格"),C("条件",["左热右冷","温度均匀"],0)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],3),C("栏目",["结构","繁殖","裁去下部"],1)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],2),C("栏目",["结构","繁殖","裁去下部"],0)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],0),C("栏目",["结构","繁殖","裁去下部"],0)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],2),C("栏目",["结构","繁殖","裁去下部"],2)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],1),C("栏目",["结构","繁殖","裁去下部"],1)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],1),C("栏目",["结构","繁殖","裁去下部"],0)],
    [C("样本",["松","番茄"],0),C("视图",["外形","看种子","取出后"],0)],
    [C("样本",["海带","葫芦藓","蕨","松","番茄"],1),C("栏目",["结构","繁殖","裁去下部"],2)],
    [C("部位",["花药","花丝","柱头","花柱","子房","胚珠","花瓣"],6),C("子房",["外观","打开剖面"],1)],
    [C("部位",["花药","花丝","柱头","花柱","子房","胚珠","花瓣"],0),C("子房",["外观","打开剖面"],1)],
    [C("追踪",["子房","子房壁","胚珠","受精卵"],2),C("连线",["发育","组成"],0)],
    [C("示意",["显眼花瓣","隐藏花瓣"],1),C("检查",["雄蕊","雌蕊"],0)],
    [R("阶段",0,4,3,"步"),C("追踪",["胚根","胚芽","子叶"],1)],
    [R("阶段",0,4,2,"步"),C("追踪",["胚根","胚芽","子叶"],0)],
    [C("放大位置",["根","茎","叶"],1),R("追踪进度",0,10,4,"格")],
    [C("放大位置",["根","茎","叶"],0),R("追踪进度",0,10,4,"格")],
    [C("放大位置",["根","茎","叶"],2),R("追踪进度",0,10,4,"格")],
    [C("阶段",["种子","根先伸出","幼芽伸长","展开幼叶"],2),C("光来自",["上方","左侧","右侧"],1),C("初态",["朝向一","朝向二"],0)],
    [R("下层右移",0,12,6,"格"),C("上层",["存在","去掉"],0)],
    [C("记录",["靠近","接触花药","转移途中","接触柱头"],2),C("柱头位置",["同花","另一株同种花"],1),C("携粉证据",["未见","已见"],1)],
    [R("光合固定",0,20,12,"份"),R("呼吸释放",0,15,5,"份"),C("记录",["二氧化碳","氧气"],0)],
    [R("光合固定",0,20,12,"份"),R("呼吸释放",0,15,5,"份"),C("记录",["二氧化碳","氧气"],1)],
    [R("流出量",0,100,55,"克",5),R("吸收量",0,100,75,"克",5)],
    [R("乙段天数",3,20,8,"天"),C("比较",["总量","日均量"],1)],
    [R("末值",12,24,21,"克")],
    [R("时刻",0,8,5,"格")],
    [R("乙段天数",3,20,12,"天"),C("比较",["总量","日均量"],1)],
    [C("资料卡",["观察记录","结构解释"],0),C("比较目标",["看到的","解释的"],0)],
    [R("一个周期",0,8,2,"格"),C("图层",["看膈肌","看气流"],1)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],0),C("追踪",["整体","营养物质","氧"],0)],
    [R("两段夹角",50,160,100,"°",5),C("剖面",["骨","支点","肌肉"],2)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],2),C("追踪",["整体","营养物质","氧"],2)],
    [C("沿途位置",["母体侧","胎盘","胎儿侧"],0),C("显示",["氧与养料","二氧化碳"],0)],
    [R("底膜向下位移",-4,4,2,"格"),C("容器",["密封","漏气"],0)],
    [C("形状",["薄刃","宽面"],0),R("压合",0,5,3,"格")],
    [R("褶数",1,8,4,"个"),R("褶高",0,6,3,"格")],
    [R("起始位置",1,9,4,"格"),R("片段长度",2,6,4,"格")],
    [C("视野",["植物表皮","动物细胞","加入气泡"],2),R("观察列",1,5,3),C("显示",["边界","同时标出细胞核"],1)],
    [C("对象",["蚕","蛙","鸡"],1),C("位置",["第一","第二","第三","第四"],1)],
    [C("对象",["蚕","蛙","鸡"],0),C("位置",["第一","第二","第三","第四"],1)],
    [C("任务",["近处细小物","远处目标"],0),C("观察段",["物镜","中间实像","目镜"],0)],
    [R("起始列",1,5,4),R("列数",1,4,2,"列"),C("标记",["全部","已取样"],0)],
    [R("起始列",1,5,1),R("列数",1,4,2,"列"),C("标记",["全部","已取样"],0)],
    [R("起始列",1,5,2),R("列数",1,4,2,"列"),C("标记",["全部","已取样"],0)],
    [R("铜",0,12,7,"g"),R("锌",0,12,4,"g")],
    [R("结束点序号",2,4,2,"点"),C("范围",["上一点起","首点起"],0)],
    [R("结束点序号",2,3,2,"点"),C("范围",["上一点起","首点起"],0)],
    [R("结束点序号",2,4,3,"点"),C("范围",["上一点起","首点起"],0)],
    [R("结束点序号",2,5,3,"点"),C("范围",["上一点起","首点起"],0)],
    [C("关系",["并列","结合","只看基体"],1),R("增强条数",1,8,5,"根")],
    [C("关系",["并列","结合","只看基体"],0),R("增强条数",1,8,5,"根")],
    [R("每百克含量",0,240,120,"mg",12),R("一份",10,200,100,"g",10),C("信息",["完整含量表","仅成分字样"],0)],
    [R("每百克含量",0,0.24,0.12,"g",0.012),R("一份",10,200,100,"g",10),C("信息",["完整含量表","仅成分字样"],0)],
    [R("每百克含量",0,4,2,"mg",0.2),R("一份",10,200,100,"g",10),C("信息",["完整含量表","仅成分字样"],1)],
    [R("每百克含量",0,200,100,"μg",10),R("一份",10,200,100,"g",10),C("信息",["完整含量表","仅成分字样"],0)],
    [R("每百克含量",0,160,80,"mg",8),R("一份",10,200,100,"g",10),C("信息",["完整含量表","仅成分字样"],1)],
    [R("重复位置",2,12,4),C("片段",["相同","两类交替"],0)],
    [R("原样",7.5,30,15,"g",1.5),R("有效成分",0,100,100,"%")],
    [R("原样",90,360,180,"g",18),R("有效成分",0,100,100,"%")],
    [R("原样",40,160,80,"g",8),R("有效成分",0,100,10,"%")],
    [R("原样",4.5,18,9,"g",0.9),R("有效成分",0,100,100,"%")],
    [C("时刻",["原始","收拢","恢复后"],2),R("残余偏角",0,35,10,"°")],
    [C("第一轮",["未记","可逆软化"],1),C("第二轮",["未记","可逆软化"],0)],
    [R("观察位置",0,10,6,"格"),C("外层",["完整","有缺口"],0)],
    [R("观察位置",0,10,6,"格"),C("外层",["完整","有缺口"],1)],
    [R("读数",0,14,6,"",0.1),C("显示",["原始分栏","重叠区"],0)],
    [R("读数",0,14,6.8,"",0.1),C("显示",["原始分栏","重叠区"],0)],
    [R("读数",0,14,5.1,"",0.1),C("显示",["原始分栏","重叠区"],0)],
    [R("读数",0,14,7,"",0.1),C("显示",["原始分栏","重叠区"],0)],
    [R("读数",0,14,6.5,"",0.1),C("显示",["原始分栏","重叠区"],0)],
    [R("需溶质量",36,38,37,"g",0.1)],
    [R("照片序号",1,5,2),R("首次可见帧",2,5,2),C("时标",["登记","遮挡"],1)],
    [R("照片序号",1,5,2),R("首次可见帧",2,5,2),C("时标",["登记","遮挡"],0)],
    [R("照片序号",1,5,3),R("首次可见帧",2,5,3),C("时标",["登记","遮挡"],0)],
    [R("吸水质量",0,6,2,"g"),C("表面记录",["未查","未见液相","确认自身溶液"],0)],
    [R("吸水质量",0,6,2,"g"),C("表面记录",["未查","未见液相","确认自身溶液"],2)],
    [R("含碳粒子数",2,12,9,"个"),C("阶段",["仅示意溶解","少量反应"],0)],
    [R("含碳粒子数",2,12,9,"个"),C("阶段",["仅示意溶解","少量反应"],1)],
    [R("甲体积",1,9,4,"L"),R("乙体积",1,9,4,"L"),C("柱高",["总质量","每升质量"],0)],
    [R("甲体积",1,9,1,"L"),R("乙体积",1,9,1,"L"),C("柱高",["总质量","每升质量"],0)],
    [R("甲体积",1,9,3,"L"),R("乙体积",1,9,3,"L"),C("柱高",["总质量","每升质量"],0)],
    [R("甲体积",1,9,2,"L"),R("乙体积",1,9,2,"L"),C("柱高",["总质量","每升质量"],0)],
    [R("表内位置",1,5,3),C("计数",["全部位置","只数金属"],0)],
    [R("表内位置",1,3,2),C("计数",["全部位置","只数金属"],0)],
    [R("表内位置",1,6,4),C("计数",["全部位置","只数金属"],0)],
    [R("读数",10,20,16,"mL"),C("等分数",["5 格","10 格"],0)],
    [R("读数",10,20,14,"mL"),C("等分数",["5 格","10 格"],1)],
    [R("复核值",0,100,13,"格"),C("复核状态",["待核","有订正依据","有排除依据"],0)],
    [R("复核值",0,100,18,"格"),C("复核状态",["待核","有订正依据","有排除依据"],1)],
    [R("可用关系",1,2,2,"条"),C("核对对象",["甲 与 乙","乙 与 丙","丙 与 甲"],0)],
    [R("可用关系",1,2,2,"条"),C("核对对象",["甲 与 乙","乙 与 丙","丙 与 甲"],2)],
    [R("可用关系",1,2,2,"条"),C("核对对象",["甲 与 乙","乙 与 丙","丙 与 甲"],1)],
    [R("可用关系",1,3,3,"条"),C("核对对象",["W 与 X","X 与 Y","Y 与 Z","Z 与 W"],3)],
    [R("中心读数",20,90,30,"℃"),R("误差半宽",0,8,1,"℃")],
    [R("中心读数",-220,-186,-200,"℃"),R("误差半宽",0,8,0,"℃")],
    [R("中心读数",-10,110,20,"℃"),R("误差半宽",0,8,0,"℃")],
    [R("时刻",0,10,4,"min"),R("甲的完成时刻",2,10,4,"min"),C("查看",["累计量","全段平均"],0)],
    [R("时刻",0,10,3,"min"),R("甲的完成时刻",2,10,5,"min"),C("查看",["累计量","全段平均"],0)],
    [R("时刻",0,10,5,"min"),R("甲的完成时刻",2,10,9,"min"),C("查看",["累计量","全段平均"],0)],
    [R("时刻",0,10,2,"min"),R("甲的完成时刻",2,10,3,"min"),C("查看",["累计量","全段平均"],0)],
    [R("每份总质量",60,200,120,"g"),C("图示",["原含水量","析晶量"],1)],
    [R("甲偏高",0,2,0.5,"mL",0.1),R("乙偏高",0,2,0.5,"mL",0.1)],
    [R("呼吸燃烧",0,14,7,"份"),R("光合吸收",0,20,10,"份"),C("突出显示",["呼吸燃烧","光合吸收"],1)],
    [R("末端捕集",0,24,20,"份"),R("附加损失",0,10,0,"份")],
    [R("已收集",0,18,12,"kg"),R("附加损失",0,10,0,"kg")],
    [R("甲路",0,20,13,"份"),R("附加损失",0,10,0,"份")],
    [R("回收再用",0,50,35,"kg"),R("附加损失",0,10,0,"kg")]
  ];
  const routes={
    4: ["physics.appliance-table-watts","用台数和单台铭牌值计算总额定功率", 0],
    11: ["physics.bound-a-binary-indicator-claim-by-the-information-it-shows","从亮灭两种提示判断仪表能提供多少信息", 1],
    15: ["physics.bound-current-direction-evidence-from-a-single-led-indicator","用单只指示灯的亮与不亮判断电流方向证据", 2],
    131: ["physics.infer-source-current-reversal-with-oppositely-wired-indicators","用反向并联的两个指示灯检验电流是否换向", 3],
    18: ["physics.budget-the-simultaneous-load-in-a-rated-low-voltage-supply-model","用同时工作的载荷总量核对供电额定上限", 4],
    90: ["physics.distinguish-overload-short-circuit-and-leakage-protection-in-a-diagram","从低压示意图区分过载、短路与漏电保护", 4],
    420: ["physics.suke9-lower-aggregate","解释为什么多台用电器要合计负荷", 4],
    434: ["physics.suke9-lower-parallel-count","按支路数量核对干路电流变化", 5],
    455: ["physics.suke9-upper-branch-test-cases","用多种输入核对独立指示灯的表现", 6],
    82: ["physics.distinguish-appliance-count-from-simultaneous-load","用设备工作时段还原负载重叠的区间", 7],
    116: ["physics.follow-conventional-current-and-electron-motion-in-a-metallic-dc-path","分清常规电流方向与金属电子定向移动方向", 8],
    463: ["physics.suke9-upper-current-convention","区分约定电流方向与电子移动方向", 9],
    249: ["physics.preserve-terminal-connections-when-abstracting-a-circuit-picture","把实物图转为电路符号时保留端点连接", 10],
    425: ["physics.suke9-lower-diagram","从电路示意图中辨认通路状态", 11],
    466: ["physics.suke9-upper-diagram-shape","从实物图提取元件之间的连接关系", 10],
    501: ["physics.suke9-upper-supply-load","区分电源和使用电能的器件", 12],
    508: ["physics.suke9-upper-torch-function","在手电筒示意中识别电路功能部件", 13],
    523: ["physics.trace-the-conducting-path-in-a-cutaway-diagram","从剖面图中区分导电通路和外壳轮廓", 10],
    1854: ["science.branch-circuits-independent-controls","用完整支路解释两个小灯能否独立控制", 14],
    1874: ["science.circuit-picture-to-symbolic-path","把低压教具的连接关系画成电路图", 10],
    2205: ["science.simple-circuit-closed","用完整回路解释小灯是否发亮", 13],
    2255: ["science.switch-bridge-open-gap","用开关触点改变同一回路的通断", 12],
    492: ["physics.suke9-upper-series-cells","由单节电压估计串联电池组的电压", 15],
    132: ["physics.infer-static-charge-from-repulsion-with-a-known-test-object","用已知电荷和排斥区分静电证据", 16],
    375: ["physics.suke8-lower-charged","从两个轻球的偏转辨别带电相互作用", 17],
    405: ["physics.suke8-lower-sign","用电荷正负约定判断另一带电体", 18],
    2282: ["science.use-charge-transfer-and-test-charge-repulsion","以转移电子和排斥证据判断电性", 16],
    2261: ["science.test-ohms-law-with-paired-voltage-current-data","从可比电压电流记录区分欧姆定律的两种检验", 19],
    263: ["physics.reduce-an-identifiable-parallel-block-and-series-element-in-mixed-circuits","先合并并联块，再求干路电阻的电流与电压", 20],
    272: ["physics.select-a-temperature-sensitive-resistor-from-the-direction-of-a-fixed-voltage-current-reading","让电流读数按指定方向随温度变化，选择合适材料", 21],
    422: ["physics.suke9-lower-control","把环境信息传递分成检测、判断和执行", 22],
    436: ["physics.suke9-lower-relay","从功能图区分控制信号与受控输出", 23],
    470: ["physics.suke9-upper-float-indicator","读液面位置和电表示数对应表", 22],
    491: ["physics.suke9-upper-sensor-input","从生活情境辨认自动开关的输入条件", 23],
    2190: ["science.separate-current-resistance-time-in-electric-heating","用决定电热的三个量比较不同接法", 24],
    2063: ["science.magnet-pole-interaction-and-maglev","用预测和记录归纳同极相斥异极相吸", 25],
    1864: ["science.check-energy-meter-difference-against-device-runtime","对齐计量时段核对用电量与功率", 26],
    421: ["physics.suke9-lower-bills","把家庭账单换成日均用能记录", 27],
    72: ["physics.convert-resistance-prefixes-before-comparing-samples","先统一欧、千欧和兆欧再比较电阻", 28],
    464: ["physics.suke9-upper-current-range","统一电流单位后比较工作状态", 29],
    34: ["physics.choose-the-binding-mass-or-volume-limit-before-rounding-load-count-up","按质量和空间的较紧上限求最少整批次数", 30],
    36: ["physics.classify-a-motion-route-from-intermediate-points-instead-of-just-its-endpoints","从实际经过的中间点辨认直线与曲线路径", 31],
    344: ["physics.sk8u-straight-criteria","把运动方向和快慢作为两个判断条件", 32],
    374: ["physics.suke8-lower-change","区分速率改变和速度方向改变", 33],
    416: ["physics.suke8-lower-track","用速度和方向辨认运动状态的变化", 31],
    43: ["physics.compare-complete-swing-times-before-extending-a-pendulum-observation","先核同一摆的完整用时，再判断结论能推多远", 34],
    45: ["physics.compare-duration-scales-before-choosing-a-timing-resolution","统一时间尺度后判断计时记录能区分的差异", 35],
    70: ["physics.convert-a-known-material-mass-into-area-at-a-specified-layer-thickness","由质量、密度和给定厚度估算能覆盖的面积", 36],
    89: ["physics.distinguish-material-recovery-permanent-change-and-brittle-failure-in-matched-records","用加载、卸载和断裂记录区分材料的三种表现", 37],
    518: ["physics.test-elastic-limit-by-unloading","用撤力后的形状判断弹性恢复和超限", 38],
    100: ["physics.eight-lower-separate-a-vehicle-category-rule-from-a-kinetic-energy-ranking","读分类限速示意并说明动能比较缺少的条件", 39],
    114: ["physics.find-and-chain-ground-elevation-differences-from-a-common-horizontal-sight-line","用共同水平视线反算并接续两地高差", 40],
    124: ["physics.identify-uniform-straight-line-motion-by-equal-distance-in-equal-time-and-constant-direction","同时核对直线方向和等时段路程来判断匀速直线运动", 41],
    144: ["physics.jiaoke8-upper-change","从等时位置与速度表识别变速运动", 41],
    346: ["physics.sk8u-track-splits","用赛道累计数据比较等时段的图线增量", 41],
    199: ["physics.jiaoke8-upper-uniform","根据等时段的路程判断匀速直行", 42],
    213: ["physics.label-an-unobserved-distance-on-a-motion-graph-as-a-model-estimate","区分里程碑原始记录与模型给出的中间位置", 43],
    221: ["physics.locate-the-center-of-gravity-of-a-uniform-symmetric-body","用质量分布的对称性判断规则物体的重心", 44],
    229: ["physics.match-the-endpoint-and-direction-in-a-force-equivalence-trial","核对两次拉伸的起点、终点和方向", 45],
    384: ["physics.suke8-lower-equivalent","依据相同形变判断合力的等效性", 45],
    253: ["physics.read-a-spring-dynamometer-in-the-measuring-direction","在测量方向上调零，按量程和分度读弹簧测力计", 46],
    192: ["physics.jiaoke8-upper-stone","从长宽厚与样本密度估算石材质量", 47],
    368: ["physics.suke8-lower-block","从长方体尺寸估算石材质量", 48],
    167: ["physics.jiaoke8-upper-kg","按质量单位的进率换写大物体和小物件的读数", 49],
    225: ["physics.mass-unit-plausibility","用熟悉物品的质量范围检查单位是否合适", 50],
    180: ["physics.jiaoke8-upper-refill","从恢复水位的补水量推回球体体积", 51],
    380: ["physics.suke8-lower-cube","由方糖单边粒子数估算整块粒子数", 52],
    404: ["physics.suke8-lower-shape","用可见支撑结构给桥梁照片分类", 53],
    1907: ["science.curved-line-flexible-length","用柔性媒介把曲线长度转成可读的直线长度", 54],
    51: ["physics.compare-light-travel-times-across-equal-paths-with-different-media","统一路段长度后按介质速度比较光的传播用时", 55],
    105: ["physics.eight-upper-sound-use-the-medium-and-temperature-columns-before-comparing-travel-time","先用介质、温度选表格行，再比较同程用时", 56],
    108: ["physics.estimate-satellite-link-delay-from-the-complete-signal-path","用卫星上、下行完整路径估计传播延时", 57],
    437: ["physics.suke9-lower-relay-time","从卫星通信图合计信号传播路程", 58],
    126: ["physics.infer-a-uniform-loop-length-from-a-given-round-trip-resistance","用均匀导线的往返总长度换算单程距离", 59],
    513: ["physics.take-half-the-total-propagation-length-when-a-return-time-covers-two-legs","从传播往返总长还原单程距离", 60],
    183: ["physics.jiaoke8-upper-return","核对反射记录并用往返时差估距离", 61],
    535: ["physics.use-motion-at-a-separate-receiver-as-evidence-of-transferred-sound-energy","用接收端出现的运动解释声波能够传递能量", 62],
    338: ["physics.sk8u-same-clock","区分统一授时和记录一段用时", 63],
    2132: ["science.prism-white-light-spread","用不同颜色在棱镜后的空间分离说明白光可分解", 64],
    2159: ["science.reflect-light-route-mirrors","沿镜面反射的路径预测光斑是否到达目标", 65],
    2192: ["science.separate-reflection-refraction-and-mirror-image-evidence","用法线、介质和对称位置辨认三种光学证据", 66],
    2196: ["science.shadow-blocking-path-start","用灯、遮挡物和白屏解释影子何时出现", 67],
    2079: ["science.mirror-image-depth-symmetric-model","以镜面为界比较物体与像的对应位置", 68],
    2093: ["science.nested-moon-earth-sun-path","用逐层参照说明月球绕地球同时随地球绕太阳", 69],
    1150: ["biology.bnu-seven-lower-folio-145","从光路示意中区分物体和接收面", 70],
    1613: ["biology.pupil-light-adjustment-versus-lens-focus","区分瞳孔改变进光量与晶状体调整焦点", 71],
    1652: ["biology.separate-air-and-bone-transmission-in-perception-of-ones-own-voice","用两条传声路径解释自己说话与听回放的音色差异", 72],
    267: ["physics.review-a-single-off-plateau-boiling-temperature-entry-against-neighboring-times","用相邻读数核对沸腾记录中的孤立低值", 73],
    314: ["physics.sk8u-fridge-layers","给冰箱分层测温记录加上位置和温差", 74],
    330: ["physics.sk8u-probe-slopes","用相同时间段解读传感器的降温曲线", 74],
    312: ["physics.sk8u-flat-interval","从冷却过程的水平段辨认凝固放热", 75],
    2151: ["science.read-phase-change-records-with-heat-flow","从时间序列判断物态变化和热量方向", 76],
    361: ["physics.suke8-lower-altitude","由气压记录辨别海拔变化趋势", 77],
    1830: ["science.air-thermal-expansion-and-wind","用装住的空气和风模型说明气体热胀冷缩", 78],
    1883: ["science.compare-boiling-plateaus-at-different-pressures","在不同气压下比较沸点", 79],
    1894: ["science.compare-static-pressure-at-two-flow-sections","比较水平稳定流动两处的流速与静压", 80],
    1998: ["science.insulation-and-heat-dissipation-design","用减少和加快热传递解释保温与散热设计", 81],
    2048: ["science.liquid-thermal-expansion-and-thermometer","用液面变化说明液体热胀冷缩并读温度计", 82],
    2176: ["science.scale-view-angle-parallax-check","用改变视线后指针表观位移识别读数视差", 83],
    2144: ["science.read-a-four-stroke-engine-as-an-energy-history","从气门和活塞状态判读动力机的能量转换", 84],
    2163: ["science.resting-water-surface-level","在倾斜容器中判断静止水面仍接近水平", 85],
    2233: ["science.solid-liquid-gas-shape-volume","用形状和占用空间的改变比较常见物态", 86],
    2242: ["science.states-shape-volume-mass-compare","比较三种状态的形状体积质量和压缩性", 87],
    2262: ["science.thermal-conduction-materials-and-kettle","用金属杆和材料片比较热传导与导热性", 88],
    2291: ["science.warm-fluid-convection-tracer","用可见示踪路径解释流体对流传热", 89],
    1197: ["biology.check-shared-fern-structures-across-different-leaf-outlines","叶形不同的资料先按共同结构归类", 90],
    1216: ["biology.compare-plant-classification-keys-by-the-traits-each-keeps-visible","用同列特征比较四种植物类群", 91],
    1239: ["biology.distinguish-a-seaweed-holdfast-from-a-root-using-the-illustrated-body-plan","把固着器和叶状体同真正根叶区分", 92],
    1427: ["biology.mark-a-hidden-fern-organ-as-unobserved-when-the-photo-omits-its-location","区分蕨类器官没拍进照片与植株没有这个器官", 93],
    1444: ["biology.moss-fern-vascular-and-spore-evidence","比较苔藓与蕨类的结构分化和孢子繁殖", 94],
    1619: ["biology.read-moss-capsule-and-rhizoid-by-location","按着生位置辨认苔藓孢蒴和假根", 95],
    1643: ["biology.seed-plant-reproduction-water-independence","以花粉与种子的作用解释种子植物的陆地繁殖", 90],
    1651: ["biology.separate-a-plant-use-label-from-its-taxonomic-evidence","分开裸子植物展签的用途、外形与类群标签", 96],
    1786: ["biology.use-bark-attachment-records-without-inferring-that-moss-feeds-on-a-tree","区分苔藓附着的位置与它从哪里取得资源", 97],
    1277: ["biology.flower-pointer-job","分清花的部位名称和功能说明", 98],
    1278: ["biology.flower-structure-reproduction-map","在花的结构图中定位参与生殖的各部分", 99],
    1620: ["biology.read-part-of-and-developed-from-links-in-a-flower-map","按连线含义区分花的组成和花果发育关系", 100],
    1787: ["biology.use-labelled-flower-parts-when-colour-and-scent-are-unremarkable","从水稻花的标注和外形辨认不显眼的花", 101],
    1297: ["biology.germination-embryo-sequence","按连续观察追踪胚发育成幼苗", 102],
    1336: ["biology.jishao-eight-upper-embryo-mapping","把胚中的结构与幼苗中的对应部位连起来", 103],
    2121: ["science.plant-organs-evidence-positions","依据生长位置和连接关系辨认常见植物的器官", 104],
    2123: ["science.plant-root-anchorage","用根的位置和形态解释植物怎样固定", 105],
    2124: ["science.plant-similar-flower-part-location","在完整植株照片里用连接位置寻找同一个部位", 106],
    2169: ["science.root-stem-structure-and-function","从根茎结构和实验说明吸收运输支撑", 105],
    2244: ["science.stem-dye-channel-location","用茎横切面的着色位置判断水经哪些通道上行", 104],
    2245: ["science.stem-support-load-without-roots","从茎连接位置和受弯后的表现判断它的支承作用", 104],
    2122: ["science.plant-responses-to-light-gravity-and-touch","从连续记录区分植物对光、重力和接触的反应", 107],
    2038: ["science.leaf-arrangement-light-access","比较叶片排列对接受光照的影响", 108],
    2089: ["science.mutual-benefit-plants-flower-visitors","用横跨两种生物的记录判断访花双方得到什么", 109],
    2011: ["science.junior-crop-carbon-balance","用形成与消耗的差额比较种植方案", 110],
    2113: ["science.photosynthesis-requirements-and-products","用实验证据说明光合作用的原料和产物", 111],
    2268: ["science.trace-carbon-and-oxygen-in-a-school-ecosystem-diagram","沿碳和氧的去向补全生态图", 111],
    1112: ["biology.account-for-plant-water-input-output-and-change-in-stored-water","把植物吸收的水分别计入外流和体内水量变化", 112],
    1222: ["biology.compare-total-and-daily-crop-water-use-across-growth-stages","按各发育期的天数比较作物日均需水量", 113],
    1352: ["biology.jishao-eight-upper-water-record","根据前后质量读植物材料中水分的净变化", 114],
    1463: ["biology.north-r358-curve-loss","由相同起点的质量曲线比较减少量", 115],
    1510: ["biology.north-r358-water-time","区分一株植物的日均需水量和一生总量", 116],
    1170: ["biology.bnu-seven-lower-folio-57","区分血流史料与现代结构解释", 117],
    1176: ["biology.bnu-seven-lower-folio-68","联系胸廓扩张与气流方向", 118],
    1185: ["biology.body-needs-systems","按生活情境中的问题区分人体各系统的任务", 119],
    1446: ["biology.movement-system-links","同一运动情景中区分几个系统的表现", 120],
    1775: ["biology.systems-joint-transport","从单元概念图辨认多个系统的共同联系", 121],
    1593: ["biology.placenta-umbilical-exchange-path","用胎盘和脐带模型追踪胎儿与母体物质交换", 122],
    1856: ["science.breathing-model-moving-boundary","用瓶内气球和可移动膜解释吸气和呼气的相反变化", 123],
    1918: ["science.digestion-breakdown-model-limits","区分把食物分成小块与把复杂物质转成可吸收成分", 124],
    2259: ["science.teeth-shape-cut-versus-crush","用模型中牙齿形状和接触结果解释切断与磨碎的差别", 124],
    2252: ["science.surface-fold-absorption-area-model","用展开面积模型解释小肠褶皱为何增加接触表面", 125],
    2007: ["science.junior-chromosome-dna-gene","解释染色体、DNA和基因的关系", 126],
    2013: ["science.junior-drawing-evidence-from-slide","用洋葱装片记录区分气泡并检查生物图", 127],
    2009: ["science.junior-compare-animal-life-stages","用阶段证据比较蛙、昆虫和鸟的发育", 128],
    2041: ["science.life-cycle-metamorphosis-stage","按连续观察证据识别有明显形态转换的生长阶段", 129],
    2204: ["science.silkworm-growth-molt-cocoon","从蜕皮吐丝结茧和蚕蛾辨认蚕的生长变化", 129],
    2065: ["science.magnify-same-sample-details","用同一样品对照放大镜能显示哪些细节", 130],
    1905: ["science.count-individuals-on-branch-photo","给观察图片中的对象逐一做记号以避免漏数重数", 131],
    2131: ["science.preselect-grid-to-reduce-location-bias","先选可复现的取样格再调查空间分布", 132],
    2177: ["science.school-waste-sampling-category","用一致分类和取样范围解释废弃物调查", 133],
    905: ["chemistry.hujiao-nine-upper-folio-196","用合金总质量检查成分分析结果", 134],
    606: ["chemistry.beijing-nine-upper-climate-timescale","分辨长期气候资料和单次气温记录", 135],
    700: ["chemistry.beijing9-lower-segment","根据图线分段辨认读数变化", 136],
    782: ["chemistry.describe-a-discrete-ph-series-without-inventing-between-reading-values","用相邻时点的 pH 记录区分下降、持平与未测", 137],
    787: ["chemistry.distinguish-a-dissolution-temperature-peak-from-its-later-stable-reading","从同一条温度曲线区分峰值、末值与起点差", 135],
    872: ["chemistry.hujiao-nine-upper-folio-157","辨别长期升温和单次测温的证据", 135],
    873: ["chemistry.hujiao-nine-upper-folio-158","分清排放峰值与净排放为零", 136],
    878: ["chemistry.hujiao-nine-upper-folio-163","归纳双碳目标时保留时间范围", 138],
    652: ["chemistry.beijing9-lower-composite","按构成关系识别复合材料", 139],
    797: ["chemistry.distinguish-an-integrated-composite-from-loose-components-in-a-display-record","读结构示意图区分整合的复合件和只是同箱的零件", 140],
    623: ["chemistry.beijing-nine-upper-nutrition-element","分清成分标签里的元素量和化合物量", 141],
    838: ["chemistry.hujiao-nine-upper-folio-110","统一食品成分表中的克和毫克", 142],
    967: ["chemistry.hujiao-nine-upper-folio-98","辨别营养标签与宣传范围", 143],
    976: ["chemistry.ingredient-vs-nutrient-units","在营养标示中比较毫克与微克", 144],
    1023: ["chemistry.read-fortification-claim-and-amount","分开读取强化食品标识和每份元素含量", 145],
    1027: ["chemistry.read-repeat-unit-count-separately-from-repeat-unit-identity","从高分子图例分开读重复片段类别和重复个数", 146],
    597: ["chemistry.beijing-nine-upper-bj-ratio","分清反应中各物质的固定质量关系与剩余量", 147],
    603: ["chemistry.beijing-nine-upper-bj-units","先统一反应质量表的单位再求未知量", 148],
    770: ["chemistry.compute-active-reactant-in-a-solution-before-applying-a-balanced-mass-ratio","先求溶液中的实际反应物再计算生成物质量", 149],
    852: ["chemistry.hujiao-nine-upper-folio-131","由给定质量关系求同比例参与量", 150],
    969: ["chemistry.identify-shape-recovery-from-matched-start-and-end-records","对照同件合金的首末图，判断是否恢复原形", 151],
    729: ["chemistry.choose-a-plastic-category-using-only-a-second-cycle-observation-record","比较第二轮的形态记录来区分两类塑料", 152],
    649: ["chemistry.beijing9-lower-coating","辨认金属制品表面的隔离层", 153],
    686: ["chemistry.beijing9-lower-polymer-use","把塑料制品的性能与任务配对", 153],
    929: ["chemistry.hujiao-nine-upper-folio-48","根据覆盖状况分析铁制品防护", 153],
    995: ["chemistry.metal-conductivity-purposes","从材料性质解释导线内外层选材", 153],
    1014: ["chemistry.read-a-barrier-diagram-by-where-a-path-is-interrupted","用图例看防护边界是否连续", 154],
    650: ["chemistry.beijing9-lower-colour-bound","用颜色区间审查恰好中和的判断", 155],
    653: ["chemistry.beijing9-lower-crop-band","核对作物适宜范围的边界", 156],
    725: ["chemistry.check-whether-a-reported-mass-fraction-difference-is-resolved-by-the-record","用记录精度判断两份质量分数能否区分", 157],
    727: ["chemistry.check-which-acidity-classes-a-reading-interval-can-support","用读数范围判断酸、碱或中性是否能确认", 158],
    779: ["chemistry.crop-ph-overlap","比较作物适宜酸碱范围的重叠部分", 159],
    714: ["chemistry.bracket-a-dissolving-threshold-with-tabulated-solubility-values","用相邻表列数据限制盐样完全溶解所需温度", 160],
    631: ["chemistry.beijing-nine-upper-timeline-caption","给连续变化的画面补上时间信息", 161],
    654: ["chemistry.beijing9-lower-crystal-time","按观察时刻限定晶体出现时间", 162],
    715: ["chemistry.bracket-the-onset-of-a-visible-change-from-timestamped-observations","用最后未见与首次看见的时间限定现象开始的区间", 163],
    1015: ["chemistry.read-a-first-visible-crystal-as-a-bound-rather-than-an-exact-start-time","用离散观察夹定首次可见结晶的时间范围", 163],
    712: ["chemistry.beijing9-lower-word-bound","辨别吸收水分与潮解的描述边界", 164],
    1064: ["chemistry.separate-moisture-uptake-and-deliquescence","按表面状态区分吸收水分和已经潮解的证据", 165],
    583: ["chemistry.beijing-nine-upper-bj-dissolve","区分二氧化碳溶解和碳酸的形成", 166],
    862: ["chemistry.hujiao-nine-upper-folio-144","区分二氧化碳溶解与形成碳酸", 167],
    582: ["chemistry.beijing-nine-upper-bj-criteria","把密度与溶解性分作两类判断依据", 168],
    800: ["chemistry.distinguish-density-and-solubility-columns-on-a-gas-data-sheet","分栏核对气体的密度和溶解情况", 169],
    861: ["chemistry.hujiao-nine-upper-folio-143","同条件比较二氧化碳与空气密度", 170],
    870: ["chemistry.hujiao-nine-upper-folio-153","从溶解性和密度读取气体差别", 171],
    701: ["chemistry.beijing9-lower-series","把活动性顺序中的氢当作参照", 172],
    895: ["chemistry.hujiao-nine-upper-folio-183","从活动性顺序读出相对关系", 173],
    1091: ["chemistry.use-hydrogen-as-order-marker","在活动性顺序中分清参照位置与金属种类", 174],
    909: ["chemistry.hujiao-nine-upper-folio-200","按量筒图的最小分度读数", 175],
    1042: ["chemistry.select-a-liquid-volume-measurement-by-meniscus-range-and-resolution","按液面、量程和分度读取液体体积", 176],
    981: ["chemistry.keep-an-unexpected-observation-visible-while-a-data-exclusion-is-reviewed","保留不合预期的观察并用复核记录决定是否计入统计", 177],
    1078: ["chemistry.trace-a-reported-correction-back-to-the-labelled-source-row-and-recompute-the-summary","保留修订痕迹并从原始记录复算报告", 178],
    681: ["chemistry.beijing9-lower-partial-order","用有限记录区分可排与待定的次序", 179],
    971: ["chemistry.infer-a-partial-metal-activity-order-from-displacement-of-metal-ions","用金属和盐溶液的置换证据建立相对活动性顺序", 180],
    973: ["chemistry.infer-incomplete-metal-order","把金属比较资料能确定的次序与待定次序分开", 181],
    1074: ["chemistry.test-a-complete-metal-order-against-each-independent-record","逐条用已归纳的纸面约束校验材料排序", 182],
    744: ["chemistry.compare-a-temperature-interval-with-a-tabulated-melting-point","用温度记录的范围判断能否越过物性表的熔点", 183],
    925: ["chemistry.hujiao-nine-upper-folio-41","在低温刻度定位液氮沸点", 184],
    972: ["chemistry.infer-a-pure-substances-stable-phase-from-tabulated-transition-temperatures","用熔点、沸点和给定温度判断稳定物态", 185],
    748: ["chemistry.compare-catalysed-and-uncatalysed-rate-with-matched-endpoints","用速率曲线和对照辨认催化剂在反应中的作用", 186],
    788: ["chemistry.distinguish-a-faster-dissolving-process-from-a-larger-equilibrium-solubility","用达到平衡前后的记录区分溶解速率和溶解度", 187],
    804: ["chemistry.distinguish-material-efficiency-from-reaction-speed","把催化研究中的反应速度与原料利用率分开", 188],
    1068: ["chemistry.separate-the-equation-total-relationship-from-time-based-comparisons","补上时间记录再比较同一方程式对应的反应快慢", 189],
    749: ["chemistry.compare-crystal-loss-from-equal-solution-masses-after-rebasing-each-water-mass","等质量饱和液先各算水质量，再比较图上的析晶量", 190],
    1032: ["chemistry.recompute-a-volume-difference-only-after-checking-both-reading-offsets","用两次体积读数的基准核对净变化量", 191],
    1079: ["chemistry.trace-carbon-and-oxygen-through-photosynthesis-respiration-and-combustion","沿光合作用、呼吸和燃烧追踪碳与氧在不同形态间转移", 192],
    764: ["chemistry.compare-source-prevention-and-end-treatment-with-a-chemical-material-balance","用物料衡算比较污染源头减量和末端治理", 193],
    812: ["chemistry.distinguish-total-plastic-discard-from-unaccounted-subset-after-collection","把废弃总量和已收集量放回同一张材料台账", 194],
    932: ["chemistry.hujiao-nine-upper-folio-51","依据分流记录追踪氧气总量", 195],
    1016: ["chemistry.read-a-material-life-cycle-diagram-with-recovered-stream-and-final-residue-separately","沿产品循环图分别记再用材料和最终处置量", 196],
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
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="sp897'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#sp897'+i+q+')';
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'spectrum897-'+id,prompt,controls,'核对原理',raw=>{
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
  add(4,'','点灯和风扇逐台选入，拖动下方轨道改变台数。核对额定功率之和。',[R('同时工作',1,8,2,'h')],(a,z,h)=>[
    plate()+r(8,j=>tap(0,j+1===a?a-1:j+1,lit(26+j*44,31,j<a,0,.82)))+
      r(5,j=>tap(1,j+1===z?z-1:j+1,dim(fan(33+j*44,88,j<z?30:0,.68),j<z?1:.29)))+
      panel(235,59,119,'总额定功率',a*9+z*40+' W')+rail(2,h,1,8,138)+twin(4,a,z),
    '灯 '+a*9+' W，风扇 '+z*40+' W。工作 '+h+' h，耗电 '+h*(a*9+z*40)+' Wh。','灯每盏 9 W，风扇每台 40 W。这里假设均按额定功率同时工作。']);
  add(11,'','拖动输入。点仪表盖住读数，观察刚好等于阈值时灯的状态。',[],(u,k)=>[
    plate()+tap(1,1-k,b(12,10,197,138,paper)+gauge(108,112,u/25,1.6)+
      text(109,136,fmt(u*.02)+' A',163)+(k?b(16,14,189,128,navy)+text(109,86,'仪表遮住',163,paper):''))+
      lit(278,71,u>15,0,1.85)+text(278,135,'阈值 0.30 A',129)+rail(0,u,0,25),
    label(11,k,1)+' · '+u+' 格，灯'+(u>15?'亮':'灭')+'。'+(k?'仅凭灯光无法读出具体数值。':'电流 '+fmt(u*.02)+' A。'),
    '每格 0.02 A。只有超过 0.30 A 才亮，等于阈值时不亮。']);
  for(const i of [15,131])add(i,'','点右边遮片，比较一盏与两盏提供的线索。拖动进度观察当前支路中的电流方向。',[R('示踪',0,100,33,'%')],(n,k,h)=>{
    return [plate()+r(2,j=>{
      const y=42+j*63,on=j===n;
      return l(27,y,212,y,on?jade:slate,3)+arrow(j?105:58,y,j?58:105,y,on?teal:muted,3)+
        lit(161,y,on,1)+pin(25,y,j?'乙':'甲')+(on?track([[j?200:54,y],[j?54:200,y]],h/100):'');
    })+(k?b(7,77,225,57,slate)+text(116,110,'乙支路已遮挡',189,paper):'')+
      choice(1,k,k?'打开乙':'只看甲',297,72,107)+rail(2,h,0,100,146)+tabs(0,n,labels(i),181),
      label(i,n)+' · '+label(i,k,1)+' · '+h+'%。'+(k&&n?'甲灭，不能定向。':['甲亮，对应正向。','乙亮，对应反向。','两灯均灭。'][n]),
      '图中两灯反向并联，只表示理想响应。甲灭可能为反向或无电流。'];
  });
  for(const [i,A] of [[18,[.22,.18,.25]],[90,[.3,.4,.25]],[420,[.2,.2,.2]],[434,[.3,.3,.3,.3]],[455,[.1,.1,.1]]])
    add(i,'','点各支路触点，观察电流表。拖动右侧红线改变公共上限，试着找刚好不超的组合。',[],(...v)=>{
      const limit=v.pop(),m=A.length,amps=+A.reduce((sum,u,j)=>sum+v[j]*u,0).toFixed(3),rows=v.map((_,j)=>32+j*116/(m-1));
      return [plate()+l(14,32,14,174,slate,3)+l(213,32,213,174,slate,3)+l(14,174,213,174,slate,3)+
        cell(102,174,1,3,.61)+by(A,(u,j)=>at(0,rows[j],l(14,0,37,0,v[j]?teal:navy,3)+
          l(71,0,213,0,v[j]?teal:navy,3)+lit(112,0,v[j],1,.76)+tag(173,0,fmt(u)+' A',69,paper,navy)+gate(54,0,j,v[j],.9)))+
        panel(226,10,126,'干路',fmt(amps)+' A',amps>limit?berry:jade)+b(242,76,41,106,paper)+bar(247,178-65*amps,31,65*amps,teal)+
        l(231,178-limit*65,311,178-limit*65,blood,3)+grip(327,178-limit*65,m,-65,true),
        '闭合 '+v.reduce((a,u)=>a+u,0)+' 路 · 合计 '+fmt(amps)+' A，限值 '+fmt(limit)+' A。'+(amps>limit?'超过。':'未超过。'),
        (i===90?'正常支路合计超限也会过载，不能仅凭一个读数判断短路或漏电。':i===455?'各灯由所在支路独立控制。':'并联干路电流为各支路实际电流之和。')+'电源理想恒压，标注为各支路闭合时电流。'];
    });
  add(82,'','拖乙的两个端点，观察重叠时长。拖读时针逐时看同时运行的台数。',[R('读时',7,15,9,'时')],(a,t0,h)=>{
    const X=n=>24+39*(n-7),m=Math.max(0,Math.min(10,a+t0)-Math.max(8,a)),run=(s,d)=>+(s<=h&&h<s+d);
    return [plate()+chip(180,23,h+' 时',run(8,2)+run(a,t0)+' 台')+
      bar(X(8),51,78,28,blue)+bar(X(a),92,39*t0,28,teal)+b(X(Math.max(a,8)),51,39*m,69,'#ffbe4d77',0)+
      l(X(h),42,X(h),149,navy,2)+grip(X(a),106,0,39)+grip(X(a+t0),106,1,39)+scaleX(24,135,312,7,15,8)+grip(X(h),179,2,39),
      '甲 8–10 时，乙 '+a+'–'+(a+t0)+' 时。重叠 '+m+' h，至少一台运行 '+(2+t0-m)+' h。'+h+' 时运行 '+(run(8,2)+run(a,t0))+' 台。','起点计入，结束时刻不再计入。合并时间区间时扣除一次重叠部分。'];
  });
  for(const i of [116,463])add(i,'','点两端交换极性。拖动时间，比较电子和约定电流的方向，再试试断开。',[R('示意时间',0,100,38,'%')],(k,on,h)=>{
    const dir=k?-1:1;
    return [plate()+tap(0,1-k,pin(24,84,k?'−':'+',k?blue:blood)+pin(337,84,k?'+':'−',k?blood:blue))+
      (on?arrow(179-dir*82,31,179+dir*82,31,orange,4):dash(99,31,261,31))+
      b(44,53,271,63,ice,17,blue)+r(9,j=>at(57+((j*29+260-(on?dir*h*.6:0))%260),84+9*sin(128*j+4*h),d(0,0,9,blue)+l(-4,0,4,0,paper,2)))+
      text(180,140,on?'橙箭头是约定电流':'电子仍有无规则运动',219)+rail(2,h,0,100,174,19,151)+tabs(1,on,labels(i,1),174,181,172),
      label(i,k)+' · '+label(i,on,1)+' · '+h+'%。'+(on?'约定电流向'+(k?'左':'右')+'，电子漂移向'+(k?'右':'左')+'。':'没有持续定向移动。'),
      '箭头表示金属外电路的一段。负电荷定向移动的方向与约定电流相反，不按实际速率绘制。'];
  });
  for(const i of [249,425,466,501,508,523,1874,2205,2255])
    add(i,'','点开关接通或断开，点负载切换实物与符号。沿线路拖动指针，找出两图对应的接触位置。',[R('线路指针',0,100,37,'%')],(on,k,h)=>{
      const motor=i===501,torch=i===508||i===523,route=[[100,130],[39,130],[39,46],[257,46],[257,130],[150,130]],c=on?jade:slate;
      return [plate()+(!k&&torch?b(13,9,273,155,'#539ba023',27,slate,2)+p('M284 10L326 3V164L284 158Z',muted,slate):'')+
        wire(route.slice(0,3).concat([[100,46]]),on)+wire([[138,46],...route.slice(3)],on)+
        cell(125,130,k,3,.91)+gate(119,46,0,on)+
        tap(1,1-k,lit(257,87,on,motor?2:k,1.3)+(on&&motor?fan(314,86,2*h,.8):''))+
        tag(129,81,on?'通路':'断路',90,on?teal:slate)+track(route,h/100,on?gold:orange)+
        rail(2,h,0,100,181,21,128)+tabs(1,k,labels(i,1),181,161,194),
        label(i,k,1)+' · 指针 '+h+'%。'+(on?'触点闭合，'+(motor?'电动机工作。':'灯亮。'):'触点分开，无持续电流。'),
        (torch?'外壳轮廓不代表导电路径。':'电源、开关和负载需要构成完整回路。')+'指针用来查线，不代表移动电荷。'];
    });
  add(1854,'','点三处开关。保持开关状态不变再切换接法，比较哪个开关能够同时控制两灯。',[],(k,main,a,z)=>{
    const On=h=>main&&(k?h:a&&z),A=On(a),B=On(z);
    return [plate()+wire([[51,47],[51,144],[210,144]],A||B)+wire([[244,144],[311,144],[311,47]],A||B)+cell(122,144,1,3,.63)+gate(227,144,1,main,.9)+
      (k?by([a,z],(s,j)=>at(0,47+48*j,l(51,0,94,0,slate,3)+l(132,0,311,0,slate,3)+gate(113,0,j+2,s)+lit(229,0,On(s),1,.85)+pin(338,0,j?'乙':'甲'))):
        by([a,z],(s,j)=>at(51+130*j,47,l(0,0,16,0,slate,3)+l(54,0,130,0,slate,3)+gate(35,0,j+2,s)+lit(95,0,A,1,.9)+pin(95,52,j?'乙':'甲'))))+
      tabs(0,k,labels(1854),183),'总开关'+(main?'闭合':'断开')+'，分控'+(a?'通':'断')+'、'+(z?'通':'断')+'。甲灯'+(A?'亮':'灭')+'，乙灯'+(B?'亮':'灭')+'。',
      k?'并联各支路独立，还受总开关控制。':'串联只有一条通路，任何一处断开都使两灯熄灭。'];
  });
  add(492,'','拖动电池节数和单节电压。点末节改变方向，再看合计是否等于单节电压乘节数。',[C('末节方向',['同向','反向'])],(n,z,k)=>{
    const u=(n-2*k)*z;
    return [plate()+r(n,j=>tap(2,1-k,at(52+85*j,49,j===n-1&&k?group(cell(0,0,0,z).replace(/<text[^>]+>[^<]*<\/text>/g,''),'transform="scale(-1 1)"')+text(-16,-20,'−',16)+text(16,-20,'+',16)+text(0,32,fmt(z)+' V',60):cell(0,0,0,z))))+
      l(26,120,334,120,muted,3)+arrow(180,120,180+u*23,120,u>=0?teal:berry,5)+tag(180,150,fmt(u)+' V',101)+twin(492,n,z),
      '共 '+n+' 节，每节 '+z+' V，末节'+(k?'反向':'同向')+'，合计 '+fmt(u)+' V。',
      '只读符号模型。按原方向计正值，反向的那节用减法，负值表示极性相反。'];
  });
  const chargeName=n=>['+','−','0'][n];
  for(const i of [132,375,405,2282])add(i,'','点球改变电性，拖动间距。再切换局部放大，看中性小球靠近带电球时的电荷偏移。',[C('观察',['偏转','电荷'])],(a,z,u,k)=>{
    const none=a===2&&z===2,push=a===z&&!none,g=(none?0:push?1:-1)*14/u;
    return [plate()+l(27,13,333,13,navy,4)+by([a,z],(s,j)=>{
      const m=j?1:-1,x=180+m*(57+u*12),b1=x+m*g,c=[berry,blue,slate][s];
      return tap(j,(s+1)%3,l(x,13,b1,91,navy,2)+d(b1,91,35,paper,c,2)+
       (k?r(8,v=>{
         const side=v<4?-1:1,q=s===2?(none?side*(v%2?1:-1):side*m*(a===1||z===1?-1:1)):s===0?(v>5?-1:1):v>5?1:-1;
         return text(b1+side*12,72+16*(v%4),q===1?'+':'−',17,q===1?blood:blue,12);
       }):text(b1,98,chargeName(s),53,c,24))+(none?'':arrow(b1,137,b1+m*(push?1:-1)*(15+29/u),137,c)));
    })+rail(2,u,1,4,176,24,132)+tabs(3,k,['偏转','电荷'],176,180,175),
      chargeName(a)+' 与 '+chargeName(z)+'，间距 '+u+' 格 · '+(k?'电荷分布':'偏转')+'。'+(none?'本图无偏转。':push?'同号相斥。':'相互吸引。'),
      '示意不按力值比例。'+(i===2282?'失去电子带正电，得到电子带负电。':'')+'中性物体也可能受吸引，不能单凭吸引判定异号。'];
  });
  add(2063,'','点任一磁条换向，先预测相邻两极的作用，再打开记录。',[C('记录',['预测','显示方向'],1)],(a,z,n,k)=>{
    const push=a===z;
    return [plate()+by([a,z],(s,j)=>{
      const x=180+(j?1:-1)*(13+9*n),c=(j?s:1-s)?blue:blood;
      return tap(j,1-s,at(x+(j?0:-108),62,b(0,0,54,45,c)+b(54,0,54,45,c===blue?blood:blue)+
        text(26,28,c===blue?'S':'N',44,paper,17)+text(82,28,c===blue?'N':'S',44,paper,17)))+
        (k?arrow(x,129,x+(j?1:-1)*(push?1:-1)*24,129,teal):'');
    })+rail(2,n,1,6,171,25,160)+choice(3,k,k?'先预测':'看方向',277,171,125),
      '相邻极 '+label(2063,a)+'、'+label(2063,z,1)+'，间距 '+n+' 格。'+(k?push?'同名磁极相斥。':'异名磁极相吸。':'方向待显示。'),
      '比较两条磁体彼此靠近的一端。条内两极始终相反。'];
  });
  add(2261,'','拖电压或甲乙阻值。点击坐标窗切换横轴，比较同阻值和同电压两种实验。',[],(u,A,B,k)=>{
    const X=x=>20+(x-(k?5:0))*201/(k?45:6),Y=y=>137-94*y;
    return [plate()+tap(3,1-k,graph(16,77,210,124/2)+
      (k?trace(X(5),137,201,q=>94*u/(5+45*q)):by([A,B],(v,j)=>l(X(0),137,X(6),Y(6/v),j?orange:blue,3)))+
      by([A,B],(v,j)=>spot(X(k?v:u),Y(u/v),j?orange:blue,j?5:7))+
      text(125,153,k?'R / Ω':'U / V',138))+
      panel(235,10,118,'甲 · I / A',fmt(u/A),blue)+panel(235,72,118,'乙 · I / A',fmt(u/B),ochre)+
      rail(0,u,0,6,179,20,88)+rail(1,A,5,50,179,132,88)+rail(2,B,5,50,179,252,88),
      '横轴 '+label(2261,k,3)+' · '+u+' V，甲 '+A+' Ω、'+fmt(u/A)+' A，乙 '+B+' Ω、'+fmt(u/B)+' A。',
      (u?'I＝U/R。':'电压为零时电流为零，不能用 0/0 求电阻。')+(k?'固定电压看电流与电阻。':'分别保持电阻不变，电流随电压成正比。')];
  });
  add(263,'','拖动三个阻值。点并联块看等效替换，观察总电流及公共电阻分压如何改变。',[C('支路',['展开','等效'])],(a,z,r0,k)=>{
    const eq=a*z/(a+z),I=12/(eq+r0),U=r0*I;
    return [plate()+p('M36 '+(k?80:30)+'V128H303V80H36','none',navy,2)+cell(106,128,0,12,.74)+
      tap(3,1-k,(k?b(62,62,104,36,mint,5,jade)+text(114,86,fmt(eq)+' Ω',97):
      l(36,30,191,30,slate,2)+l(191,30,191,80,navy,2)+by([a,z],(v,j)=>tag(113,30+j*50,v+' Ω',80,j?jade:blue))))+
      tag(246,80,r0+' Ω',65)+tag(267,30,fmt(I)+' A',144)+chip(242,128,'分压',fmt(U,2)+' V',157)+
      rail(0,a,2,12,177,21,83)+rail(1,z,2,12,177,139,83)+rail(2,r0,1,8,177,256,82),
      (k?'等效':'展开')+' · '+a+' Ω 与 '+z+' Ω 并联得 '+fmt(eq)+' Ω，串联 '+r0+' Ω，干路 '+fmt(I)+' A。','总电阻 '+fmt(eq+r0)+' Ω。公共电阻分压 '+fmt(U)+' V，两条支路电压均为 '+fmt(12-U)+' V。'];
  });
  add(272,'','拖动温度，点曲线换材料。保持 3 V 不变，观察两条趋势在哪一点相交。',[],(n,k)=>{
    const R=(s,h)=>h?60-s:20+s,z=R(n,k);
    return [plate()+graph(15,77,212,64)+by([1-k,k],h=>trace(17,148,207,u=>2100/R(40*u,h),h===k?jade:muted,42,h===k?3:2))+
      tap(1,1-k,b(15,15,213,126,'transparent'))+spot(17+n*5.175,148-2100/z,orange)+panel(236,13,118,'元件阻值',z+' Ω')+
      panel(236,79,118,'电流',fmt(3000/z,1)+' mA')+grip(17+n*5.175,163,0,5.175)+text(291,163,n+' ℃',105),
      n+' ℃，'+z+' Ω，电流 '+fmt(3000/z,1)+' mA，升温时电流'+(k?'增大。':'减小。'),
      '示例特性分别为 R＝20＋t 和 R＝60−t，t 取摄氏温度数值。端电压恒定，I＝U/R。'];
  });
  for(const i of [422,470,436,491])add(i,'','拖蓝色输入端和右侧阈值。让两个数恰好相等，检查执行器是否启动。',[C('显示',['信号','映射图'])],(n,t0,k)=>{
    const water=i===422||i===470,Y=x=>139-x*2.22,on=n>=t0,u=water?' cm':' ℃';
    return [plate()+(water?beaker(26,21,84,118,2.22*n,sea):b(42,17,39,128,paper,18,slate)+bar(53,Y(n),16,n*2.22,blood)+d(61,138,16,blood))+
      l(27,Y(t0),127,Y(t0),orange,2.2,'3 4')+grip(26,Y(n),0,-2.22,true)+grip(123,Y(t0),1,-2.22,true)+
      tap(2,1-k,k?graph(152,85,91,43)+l(152,128,243,42,blue,2)+spot(152+1.82*n,128-1.72*n,tan):
        chip(196,71,'信号',fmt(n*.1)+' V',112)+arrow(159,111,233,111,teal))+
      fan(304,79,on?n*9:0,.94)+(on?r(3,j=>arcDots(304,79,35,120*j,120*j+69,teal,2)):'')+
      text(305,133,on?'启动':'等待',91)+text(72,180,n+u,127)+tabs(2,k,['信号','映射图'],176,154,199),
      (k?'映射图':'信号')+' · 被测 '+n+u+'，输出 '+fmt(n*.1)+' V。阈值 '+t0+u+'，'+(on?'启动。':'不启动。'),
      '本题每单位对应 0.1 V。达到阈值即触发，传感器信号负责控制，执行器另有供能。'];
  });
  add(2190,'','拖动电流和电阻，再调时间。点热量条切换为同条件双倍电流的理论对照。',[C('对照',['原值','电流加倍'])],(I,R0,h,k)=>{
    const W=I*I*R0,Q=W*h,scale=Math.max(10,10**Math.ceil(Math.log10(Math.max(.1,4*Q))));
    return [plate()+coil(30,46,170,14)+tap(3,1-k,b(23,69,185,63,paper,7)+
      bar(25,75,Q/scale*180,14,orange)+
      (k?bar(25,102,4*Q/scale*180,14,blood):text(111,118,'Q＝I²Rt',153))+
      text(114,150,'满刻度 '+scale+' J',164))+
      tap(3,1-k,panel(224,12,128,'原功率',fmt(W)+' W')+panel(224,80,128,k?'双倍电流':'原热量',fmt(k?4*Q:Q)+' J',ochre))+
      rail(0,I,0,2,177,20,90)+rail(1,R0,1,12,177,135,90)+rail(2,h,1,20,177,248,88),
      I+' A，'+R0+' Ω，'+h+' s，Q＝'+fmt(Q)+' J。'+(k?'双倍电流 '+fmt(4*Q)+' J。':'原值。'),
      '其余条件相同，电流加倍，热量为原来的 4 倍。两条共用同一刻度，量程会随热量变化。'];
  });
  add(1864,'','拖动铭牌功率和单次时长，点格子选择工作次数。比较累计电量的三种表示。',[],(w,h,n)=>{
    const Q=w*h*n;
    return [plate()+r(14,j=>tap(2,j+1,at(19+(j%7)*46,17+48*(j>=7?1:0),b(0,0,41,42,paper)+
      (j<n?b(2,40-w/240*37,37*h/24,37*w/240,teal):'')+text(20,28,j+1,35,navy))))+
      chip(99,134,n+' 次',fmt(Q)+' Wh',187)+chip(273,134,'折合',fmt(Q/1000,5)+' kWh',159)+twin(1864,w,h),
      w+' W × '+h+' h × '+n+' = '+fmt(Q)+' Wh = '+fmt(Q/1000,5)+' kWh = '+Math.round(Q*3600)+' J。',
      '矩形的高表示功率，宽表示时长，累计面积与电能成正比。'];
  });
  add(421,'','点格子选计量期，右下调总量。切换一个月总量和日均量的读数。',[C('读表',['日均','累计'])],(n,v,k)=>[
    plate()+r(31,j=>tap(0,j+1,at(21+25*(j%8),30+31*Math.floor(j/8),b(-11,-14,23,27,j<n?ice:paper)+text(0,5,j+1,22)+
      (j<n?bar(-10,7,20,4,blue):''))))+tap(2,1-k,panel(220,34,134,k?'计量期':'日均',fmt(k?v:v/n)+' kWh')+
      bar(223,104,125*(k?v:v/n)/300,13,teal))+twin(421,n,v),
    '计量 '+n+' 天，共 '+v+' kWh · '+(k?'累计量':'日均约 '+fmt(v/n)+' kWh/天')+'。','日均为总量除以天数，不能说明每天实际消耗都相同。']);
  for(const [i,unit,s,feature] of [[45,'s','ms','时间'],[72,'kΩ','Ω','电阻'],[464,'A','mA','电流'],[167,'t','kg','质量'],[225,'g','mg','质量']])
    add(i,'','拖动测量值，点倍率盘换单位。比较同一个量的指针位置与数值位数。',[],(x,k)=>{
      const h=x/orig(i).max;
      return [plate()+gauge(90,99,h,1.52)+tag(90,133,fmt(x*(k?1000:1))+' '+(k?s:unit),159)+
        tap(1,1-k,at(251,71,d(0,0,60,paper,muted,2)+text(0,0,k?'÷ 1000':'× 1000',99)+text(0,22,k?unit:s,90)+
        r(4,j=>spot(-27+j*18,-25,k?j===0?blue:muted:j===3?blue:muted,k?9-j:6+j))))+
        rail(0,...span(i,x),178,22,165)+tabs(1,k,labels(i,1),178,196,160),
        feature+' · '+fmt(x)+' '+unit+' = '+fmt(x*1000)+' '+s+'。当前显示 '+(k?s:unit)+'。',
        '换单位不改变实际大小。'+(i===72?'1 MΩ 也可写作 1000 kΩ。':i===45?'能否分辨细小差异还取决于原始精度。':'同一标度下指针位置不变。')];
    });
  for(const i of [36,344,374,416])add(i,'','点路径与快慢标签，再拖动时刻。观察等时间位置和切线速度方向。',[],(k,v,t0)=>{
    const f=t=>v?t*t/36:t/6,X=t=>k?180-101*cos(f(t)*180):79+202*f(t),Y=t=>k?132-101*sin(f(t)*180):105,
      a=k?180*f(t0)-90:0,w=v?t0*6:18;
    return [plate()+(k?arcDots(180,132,101,180,360,slate,3):l(79,105,281,105,slate,3))+
      r(7,j=>tap(2,j,spot(X(j),Y(j),teal)))+
      at(X(t0),Y(t0),d(0,0,11,gold,navy,2)+arrow(0,0,w*1.25,0,berry,3),1,a)+
      tabs(0,k,labels(i),26,4,120)+tabs(1,v,labels(i,1),26,235,120)+rail(2,t0,0,6),
      label(i,k)+' · '+label(i,v,1)+' · 第 '+t0+' 秒，已走全程 '+fmt(f(t0)*100,1)+'%。',
      (k?'方向不断变化。':'方向不变。')+(v?'同样时间内路程增大。':'等时路程相同。')+'只有速率、方向都不变，才是匀速直线运动。'];
  });
  add(43,'','拖动完整次数与总时窗。再拖回放指针核对相邻两个同相位置相隔多久。',[R('回放',0,100,35,'%')],(n,t0,h)=>{
    const a=36*cos(360*n*h/100);
    return [plate()+at(75,29,d(0,0,8,navy)+at(0,0,l(0,0,0,95,slate,3)+d(0,95,12,teal),1,a))+
      graph(155,64,189,47)+wave(155,64,189,34,n,blue,90)+spot(155+1.89*h,64-34*cos(360*n*h/100),orange)+
      grip(155+1.89*h,136,2,1.89)+twin(43,n,t0),
      n+' 次 / '+t0+' s · 频率 '+fmt(n/t0)+' Hz，周期 '+fmt(1000*t0/n,2)+' ms，回放 '+h+'%。','曲线为同一摆的简化位置记录。应按完整往返计数，不能把单程当一周期。'];
  });
  add(34,'','拖动密度和待装体积，检查体积与载荷两道界线。点厢体查看最少批次分装。',[C('分装',['一次尝试','按上限分装'])],(a,z,k)=>{
    const cap=Math.min(6,8/a),n=Math.ceil(z/cap-1e-9),part=k?Math.min(cap,z):z;
    return [plate()+tap(2,1-k,r(k?n:1,j=>at(40+78*j,33,b(-28,0,56,55,paper,4,slate)+b(-26,51-(k?Math.min(cap,z-j*cap):z)*6,52,(k?Math.min(cap,z-j*cap):z)*6,teal)+
      wheel(-17,57,0,.42)+wheel(17,57,0,.42)+l(-27,15,27,15,blood,2))))+
      (k?'':panel(87,29,121,'容积上限 6 L',fmt(part)+' L',part>6?blood:blue)+panel(218,29,131,'载荷上限 8 kg',fmt(part*a)+' kg',part*a>8?blood:blue))+
      chip(96,132,'首批',fmt(part)+' L',156)+chip(264,132,'质量',fmt(part*a)+' kg',164)+twin(34,a,z),
      (k?'按上限分装':'一次尝试')+' · '+z+' L × '+a+' kg/L＝'+fmt(a*z)+' kg，'+(z>6?'容积超出。':'容积符合。')+(z*a>8?'载荷超出。':'载荷符合。')+'一次最多 '+fmt(cap)+' L，至少 '+n+' 批。','每次同时满足 6 L 与 8 kg 两个上限。分装数按未舍入容量向上取整。'];
  });
  add(70,'','拖动厚度，点图切换正方形俯视与等宽铺层。核对面积变化。',[C('视角',['俯视','截面'])],(h,k)=>{
    const m=30/h,u=Math.sqrt(m)*2.4;
    return [plate()+tap(1,1-k,b(10,7,151,149,paper)+(k?b(17,138-1050*h,1.37/h,1050*h,teal):b(85-u/2,81-u/2,u,u,teal)))+
      panel(170,17,182,'均匀厚度',fmt(h)+' cm')+panel(170,88,182,'可覆盖',fmt(m)+' cm²')+rail(0,h,.01,.1),
      (k?'等宽截面':'俯视')+' · 30 cm³ ÷ '+fmt(h)+' cm ≈ '+fmt(m)+' cm²。','体积一定，厚度减半可覆盖面积加倍。截面竖向已放大。'];
  });
  for(const i of [89,518])add(i,'','点下方切换材料。按加载前、加载时、卸载后的顺序读图，再拖动竖线找永久变形。',[R('观察位置',0,100,50,'%')],(k,a,v)=>{
    const broken=k&&a===2,q=k===0||k===2&&a===0?0:k===1?68:38,u=v/100,x=42+276*u;
    return [plate()+tabs(0,k,labels(i),24)+l(42,68,318,68,slate,1.6,'5 4')+
      (broken?l(42,68,155,119,berry,8)+l(198,105,318,68,berry,8):trace(42,68,276,t=>-4*q*t*(1-t),teal,60,7))+
      (k===1?arrow(180,47,180,broken?91:119,orange,3):'')+l(x,51,x,145,navy,1.4)+
      (broken?'':spot(x,68+4*q*u*(1-u),navy))+grip(x,151,2,2.76)+tabs(1,a,labels(i,1),182),
      label(i,a,1)+' · '+label(i,k)+' · '+v+'% 位置。'+(broken?'已断裂。':!k?'初始直条。':k===1?'加载弯曲。':q?'仍有残余弯曲。':'恢复原形。'),
      '要拿撤力后和加载前对照。图中弯曲程度为示意，不能凭断裂给出弹性大小。'];
  });
  add(100,'','同速比较两车，拖动速度越过各自图示标牌。点车辆隐藏质量，再判断能否比较动能。',[],(v,k)=>{
    const E=.5*(v/3.6)**2;
    return [plate()+by([70,50],(h,j)=>at(0,45+77*j,ground(10,21,339)+l(29+h*2.3,-32,29+h*2.3,24,blood,2,'3 3')+
      tap(1,1-k,at(29+2.3*v,1,road(0,0,!!j),.62))+tag(303,-13,'限 '+h,83,v>h?berry:teal)+
      (k?b(262,3,83,23,paper):'')+text(302,16,k?'质量未知':(j?2:1)+' t',83)))+rail(0,v,0,90),
      v+' km/h · '+(k?v?'缺质量，不能仅按限速比较动能。':'两车均静止，动能为零。':'动能约 '+fmt(E)+' 与 '+fmt(E*2)+' kJ。'),
      '本题标牌是教学示例。'+(v?'同速时动能与质量成正比。':'静止时两车动能均为零。')];
  });
  add(114,'','竖拖两根尺的下端，保持视线水平。核对读数较大的地方是高还是低。',[],(a,z)=>[
    plate()+l(12,29,350,29,berry,2,'4 3')+l(81,29+72*a,282,29+72*z,tan,4)+
      by([a,z],(v,j)=>at(j?282:81,0,b(-9,14,18,15+72*v,paper,1,navy)+r(1+Math.floor(v*10),h=>l(-7,29+72*v-7.2*h,h%5?0:7,29+72*v-7.2*h,slate,1.2))+
        ground(-69,29+72*v,126,ochre)+grip(0,29+v*72,j,72,true)+text(0,192,(j?'B ':'A ')+fmt(v)+' m',120))),
    'A '+a+' m 减 B '+z+' m，B 相对 A 高差 '+mag(a-z)+' m。','视线固定，读数越大，地面位置越低。']);
  for(const [i,L,t0,unit] of [[124,[2,5,8,11],1,'cm'],[144,[0,4,10,18],1,'m'],[346,[0,12,28,42],2,'m']])
    add(i,'','点相邻记录，拖动区间指针。从累计值中减去起点值，再比较各段的平均速度。',[],(n,k)=>{
      const P=L.map((v,j)=>[29+j*71,125-v/L[3]*101]),delta=L[n]-L[n-1];
      return [plate()+graph(7,73,247,125/2)+tap(1,1-k,b(P[n-1][0],11,71,124,ice,2)+(!k?poly(P,slate):'')+
        l(P[n][0],P[n][1],P[n][0],P[n-1][1],orange,4))+
        by(P,([x,y],j)=>tap(0,j||1,spot(x,y,blue)+text(x,j===0||j<3?y-11:y+20,L[j],42)))+
        panel(258,18,97,'增量',delta+' '+unit)+panel(258,84,97,'间隔',t0+' s')+
        rail(0,n,1,3,178,24,126)+tabs(1,k,labels(i,1),178,167,190),
        '第 '+n+' 段 · '+label(i,k,1)+' · '+L[n]+' − '+L[n-1]+' = '+delta+' '+unit+'，段平均 '+fmt(delta/t0)+' '+unit+'/s。',
        '连线只辅助读趋势。'+(i===124?'还需要路径方向不变，才支持匀速直线运动。':'等时增量不同，不支持全程匀速。')];
    });
  add(199,'','拖动总时间和路程，切换等分段数逐段核对相同时间内走过的距离。',[R('等分段数',2,6,4,'段')],(m,t0,h)=>[
    plate()+ground(12,92,335)+r(h+1,j=>dim(cast(32+m*12*j/h,75,.54),j===h?1:.46))+
      chip(94,27,'每段',fmt(m/h)+' m',157)+chip(263,27,'用时',fmt(t0/h)+' s',157)+
      rail(2,h,2,6,132)+twin(199,m,t0),
    m+' m ÷ '+t0+' s ≈ '+fmt(m/t0)+' m/s。分成 '+h+' 段。','本模型假设匀速直行，每个车影相隔同样长的时间。']);
  add(213,'','拖累计里程读点，点图切换插值模型，检查两模型实测端点是否相同。',[],(n,k)=>{
    const f=x=>k?x*x/4:x;
    return [plate()+tap(1,1-k,graph(17,79,219,61,4)+trace(21,131,208,x=>26*f(4*x),blue)+spot(21,131,teal)+spot(229,27,teal))+
      l(21+52*n,131,21+52*n,131-f(n)*26,orange,2)+spot(21+52*n,131-26*f(n),orange)+
      panel(242,29,112,'10:0'+n,fmt(14+f(n))+' km')+text(297,122,n%4?'推算':'实测')+
      rail(0,n,0,4,176,22,125)+tabs(1,k,labels(213,1),176,163,191),
      '10:0'+n+' · '+label(213,k,1)+' · '+fmt(14+f(n))+' km。'+(n%4?'模型推算。':'端点实测。'),
      '两模型用同样的起点 14 km 与终点 18 km，缺少中间记录时，不能唯一确定运动过程。'];
  });
  add(221,'','沿板宽拖动配重，调整其相对质量，观察整体重心和几何中心怎样分开。',[],(n,x)=>{
    const c=(5000+n*x)/(100+n);
    return [plate()+b(33,21,294,122,sand,3,ochre,2)+l(33,21,327,143,tan,2)+l(33,143,327,21,tan,2)+
      drag(1,spot(33+2.94*x,60,navy,4+Math.sqrt(n)*1.7),2.94)+target(33+2.94*c,82,11)+
      tag(180,123,'重心 '+fmt(c,2)+'%',152)+twin(221,n,x),
      '配重为板重的 '+n+'%，从左起 '+x+'%。整体横向重心位于 '+fmt(c,2)+'%。',
      '均匀矩形薄板的重心在对角线交点。配重沿水平中线移动，图中黑点向上错开以便操作。'];
  });
  for(const i of [229,384])add(i,'','分别拖两行弹性绳的末端，让它们的伸长重合。点合力图换成两个同向分量。',[C('下行表示',['合计','等分的两力'])],(a,z,k)=>[
    plate()+r(2,j=>{
      const m=j?z:a,x=82+22*m,y=46+72*j;
      return l(18,y-26,18,y+25,navy,5)+coil(18,y,x-18,11)+grip(x,y,j,22)+tag(49,y-24,m+' N',74)+
        tap(2,1-k,!m?'':j&&k?r(2,h=>arrow(x+13,y+12*h-6,x+14+2*m,y+12*h-6,blue)):arrow(x+13,y,x+14+4*m,y,orange));
    })+dash(82+a*22,46,82+a*22,143)+tabs(2,k,['合计','两分量']),
    '单力 '+a+' N，合计 '+z+' N。'+(k?'每个 '+fmt(z/2)+' N。':'合力图。')+'末端相差 '+Math.abs(z-a)+' 格。',
    a===z?'同一起点、同一方向、相同形变，支持等效。':'设每 1 N 伸长一格。对齐原长后还要对齐末端。']);
  add(253,'','拖动弹簧指针。点刻度换分度，格数相同时读数是否一样？',[],(n,k)=>{
    const step=.25/(1+k),x=33+294*n*step;
    return [plate()+tap(1,1-k,ruler(33,104,294,4*(k+1),4*(k+1))+text(33,134,'1 N',55)+text(327,134,'2 N',55))+
      coil(8,61,x-8,14)+arrow(x,65,x,102,blood)+grip(x,61,0,294*step)+
      tag(180,20,fmt(1+step*n)+' N',100)+tabs(1,k,labels(253,1)),
      '每格 '+fmt(step)+' N，从 1 N 起数 '+n+' 格，读数 '+fmt(1+n*step)+' N。','相邻标注相差 1 N，格数翻倍后分度值减半。'];
  });
  for(const i of [192,368])add(i,'','横拖前棱调长，竖拖侧面调厚。拖动右下轨改变宽，观察质量随三维尺寸变化。',[],(a,z,h)=>{
    const x=135*a/orig(i).max,w=50*z/orig(i,1).max,H=69*h/orig(i,2).max,V=a*z*h;
    return [plate()+at(28,84,p('M0 0L'+w+' '+(-w*.73)+'h'+x+'l-'+w+' '+w*.73+'Z',sand,ochre)+
      b(0,0,x,H,tan,0,ochre)+p('M'+x+' 0l'+w+' '+(-w*.73)+'v'+H+'l-'+w+' '+w*.73+'Z',ochre)+
      grip(x,0,0,135/orig(i).max)+grip(0,H,2,69/orig(i,2).max,true))+
      panel(220,10,133,'体积',fmt(V,5)+' m³')+panel(220,76,133,'质量',fmt(2500*V)+' kg')+
      text(85,183,'宽 '+z+' m',134)+chartRail(i,z,178,166,167,1),
      a+' × '+z+' × '+h+' = '+fmt(V,5)+' m³，质量 '+fmt(2500*V)+' kg。','按题给密度 2500 kg/m³。图上各轴按原始尺寸分别缩放。'];
  });
  add(180,'','拖动补水水面回到虚线。点左图切换取球前后，再核对液量差。',[C('原记录',['球浸没','取出后'])],(n,k)=>{
    const y=124-.18*n;
    return [plate()+tap(1,1-k,beaker(27,27,118,114,k?17:81.8)+(k?'':d(85,99,32,tan,ochre,2)))+
      beaker(208,27,126,114,141-y)+l(8,59.2,346,59.2,blood,2,'4 5')+
      grip(270,y,0,-.18,true)+tabs(1,k,['球浸没','取出后'],179,8,187)+tag(277,179,n+' mL',128),
      (k?'已取球。':'球完全浸没。')+'补入 '+n+' mL，'+(n===360?'恰好恢复，球体积为 360 cm³。':n>360?'超过标线。':'未达标线。'),
      '只在原标线对齐，无溢出且取出不带水时，补水体积才等于球的体积。'];
  });
  add(380,'','拖单边个数，点方块在一层和整个立方体之间切换。逐层检查排列。',[],(n,k)=>{
    const z=k?n:1;
    return [plate()+tap(1,1-k,at(23,11,r(z,j=>r(n,h=>r(n,g=>d(10*g+3*h,10*(z-1-j)+3*h,3.8,j===z-1?tan:teal,paper,.6))))))+
      panel(184,13,165,'一层',n*n+' 个')+panel(184,79,165,'所选 '+z+' 层',n*n*z+' 个')+
      rail(0,n,1,12,179,24,133)+tabs(1,k,labels(380,1),179,176,177),
      '每边 '+n+' 个，所选 '+n*n*z+' 个。完整方块 '+n**3+' 个。','先算每层 n × n，再乘层数。投影可能遮挡，不能只数外表面。'];
  });
  add(404,'','拖动缆绳仰角，改变每侧竖直分量，再点桥面分解拉力。',[C('示意',['拉力','分解'],1)],(a,V,k)=>{
    const T=V/sin(a),H=T*cos(a),y=104-82*sin(a);
    return [frame(ice)+tap(2,1-k,b(58,102,244,13,slate,2)+
      r(2,j=>{
        const x=180+(j?1:-1)*82*cos(a),dir=j?1:-1;
        return l(x,y-15,x,137,navy,6)+l(180,103,x,y,slate,2)+
          (k?arrow(180,101,180+dir*H*.062,101,blue)+arrow(180+dir*H*.062,101,180+dir*H*.062,101-V*.062,teal):
          arrow(180,101,180+dir*H*.062,101-V*.062,orange));
      })+arrow(180,108,180,108+.124*V,berry))+
      chip(251,147,'每侧',fmt(T,1)+' N',126)+twin(404,a,V),
      (k?'分解图':'拉力图')+' · 仰角 '+a+'°，每侧竖直 '+V+' N，拉力约 '+fmt(T,1)+' N。','理想对称双缆承重，水平分量抵消，桥重 '+2*V+' N。外形归类还应核对支撑与传力结构。'];
  });
  add(1907,'','拖动弧的角度，再点右边换成拉直的量带。对照端点直线距离。',[],(a,k)=>{
    const D=10*sin(a/2),m=5*rad(a),x=115-67*cos(a),y=102-67*sin(a);
    return [plate()+d(115,102,2,navy)+arcDots(115,102,67,180,180+a,k?muted:teal,5)+dash(48,102,x,y,blood)+spot(48,102,navy)+spot(x,y,navy)+
      tap(1,1-k,panel(208,12,144,'沿弧',fmt(m,2)+' cm')+panel(208,78,144,'直线',fmt(D,2)+' cm'))+
      (k?l(32,143,32+m*13.4,143,teal,5):'')+rail(0,a,30,180,179,22,143)+tabs(1,k,labels(1907,1),179,183,170),
      label(1907,k,1)+' · '+a+'° 弧长约 '+fmt(m,2)+' cm，端点距离约 '+fmt(D,2)+' cm。','半径 5 cm。量带需沿曲线贴合，拉直时保持长度不变。'];
  });
  for(const i of [51,105])add(i,'','令两个信号同时出发，移动下方时钟。看谁先到达，再比较两行的总用时。',[R('慢者全程',0,100,83,'%')],(m,u,h)=>{
    const v=i===51?3:331,t=Math.max(m/v,m/u)*h/100,w=m/orig(i).max*219;
    return [frame()+by([v,u],(s,j)=>at(18,10+58*j,b(0,0,325,51,paper)+
      l(8,24,w+8,24,muted,3)+l(w+8,5,w+8,42,slate,2)+
      (i===51?spot(8+w*Math.min(1,s*t/m),24,j?teal:orange,8):at(8+w*Math.min(1,s*t/m),24,r(3,k=>arcDots(-6,0,6+k*5,-53,53,j?blue:orange,2))))+
      text(276,30,fmt(m/s,4)+' s',92)))+rail(2,h,0,100,141)+twin(i,m,u),
      '路程 '+m+'，甲速 '+v+'，乙速 '+u+'，回放 '+h+'%。'+(i===51?'乙用时为甲的 '+fmt(v/u)+' 倍。':'相差 '+fmt(Math.abs(m/v-m/u),5)+' s。'),
      '同程用时＝路程÷速度。'+(i===51?'图上速度为比较比例，不是实际光速。':'按原表对应的介质、温度选速度。')];
  });
  const satellite=(x,y)=>at(x,y,b(-37,-10,74,20,blue,1,sky,2)+b(-10,-14,20,28,orange,3,navy)+d(0,0,6,lemon),.81,-18);
  for(const i of [108,437])add(i,'','拖两段距离，再沿总时轴移动小点。比较到达中继站的时刻和一半总时间。',[],(a,z,h)=>{
    const Q=a+z,U=Q*h/100,top=[180,29],A=[180-136*a/48000,125],B=[180+136*z/48000,125],up=U<=a;
    return [skyBoard()+poly([A,top,B],aqua,3)+satellite(...top)+pin(...A,'A')+pin(...B,'B')+
      track(up?[A,top]:[top,B],up?U/a:(U-a)/z)+tag(57,32,fmt(a/3e5,4)+' s',100)+tag(302,32,fmt(z/3e5,4)+' s',100)+
      l(24+309*a/Q,135,24+309*a/Q,155,orange,3)+rail(2,h,0,100,145,24,309)+twin(i,a,z),
      '上行 '+a+' km，下行 '+z+' km。总时间 '+fmt(Q/3e5,5)+' s，'+h+'% 处'+(up?'还在上行或到站。':'已下行。'),
      '真空传播速度近似 300000 km/s。上、下行时间相加，忽略转发装置耗时。示意路径不按比例。'];
  });
  for(const i of [126,513])add(i,'','点右端展开返回线，拖进度点追踪一段与两段。',[R('指针',0,100,30,'%')],(a,k,h)=>{
    const x=23+310*a/orig(i).max,u=i===126?'m':'格',P=k?[[23,51],[x,51],[x,107],[23,107]]:[[23,51],[x,51]];
    return [plate()+tap(1,1-k,poly(P,slate,5)+b(x-4,38,12,k?83:29,orange)+
      (i===126?l(23,51,23,107,blue,4):r(2,j=>arcDots(19,50,11+8*j,-56,56,blue,2))))+
      track(P,h/100)+rail(2,h,0,100,145)+chartRail(i,a)+tabs(1,k,labels(i,1),177,176,179),
      '单程 '+a+' '+u+'，往返 '+fmt(2*a)+' '+u+'。'+label(i,k,1)+'，示意进度 '+h+'%。',
      '去、回两段等长，折返位置画开便于阅读，不计连接处的额外长度。'+(i===126?'比较电阻时要核对整段导线长度。':'已知往返总长，单程取一半。')];
  });
  add(183,'','改变入射角，点光路查看回波时差。调整传播时间以比较路径角度与测距记录。',[R('往返时间',1,10,4,'ms'),C('依据',['方向','回波'])],(a,z,k)=>{
    const x=180-117*sin(a),y=142-117*cos(a);
    return [plate()+l(16,143,344,143,blue,4)+dash(180,10,180,142)+
      tap(2,1-k,arrow(x,y,180,142,teal)+arrow(180,142,360-x,y,orange)+arcDots(180,142,37,270-a,270+a,ochre,3))+
      (k?bar(25,153,30*z,6,blue):'')+twinExtra(a,z),
      '入射角和反射角均为 '+a+'°，夹角 '+2*a+'°。'+(k?'回波':'方向')+'示例往返 '+z+' ms。',
      '法线为角度基准。另按声速 340 m/s 且沿原方向返回的测距示例，单程 '+fmt(z*.17)+' m，不由入射角直接算距离。'];
  });
  const twinExtra=(a,z)=>pairRails([a,0,80],[z,1,10]);
  add(535,'','拖动时刻看疏密脉冲。点三种位置，观察接收端何时才开始响应。',[],(n,k)=>{
    const f=x=>Math.max(0,1-Math.abs(17*n-x)/49)*sin(6*(x-17*n)),x=[25,170,334][k];
    return [frame()+b(x-21,24,42,104,sand)+r(2,j=>b(18+j*312+7*f(j?334:25),28,8,98,blue))+
      r(35,j=>r(5,v=>d(37+j*8.4+4*f(37+j*8.4),43+v*17,j===16?3.6:2.4,j===16?blood:jade)))+
      rail(0,n,0,20,143)+tabs(1,k,labels(535,1),181),'时刻 '+n+' · '+label(535,k,1)+'。'+(17*n<285?'脉冲前沿未达接收膜。':'接收膜已响应。'),
      '红色标出同一小团介质，它在原处附近往复。接收端的响应说明振动传递了能量。'];
  });
  add(338,'','横拖乙钟的偏差，点表盘校准。再拖动计时段，区分读时刻和求用时。',[R('起点后经过',0,20,10,'s')],(z,k,h)=>{
    const t=v=>'12:'+String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
    return [plate()+r(2,j=>tap(1,1-k,at(89+182*j,67,disc(0,0,49,j?teal:blue,(h+(j&&!k?z:0))*6)+
      text(0,71,t(h+(j&&!k?z:0)),121))))+pairRails([z,1,40],[h,0,20],0,2),
      '乙钟原快 '+z+' s。'+label(338,k,1)+'相差 '+(k?0:z)+' s，均经过 '+h+' s。','对时确定统一时刻，计时要看相同起止事件。'];
  });
  const bands=[blood,orange,gold,leaf,aqua,blue,plum];
  add(2132,'','拖动屏距，点棱镜观察红紫两端或重新叠加。核对屏上色带怎样随距离展开。',[],(n,k)=>{
    const x=158+n*33;
    return [skyBoard()+p('M66 124L123 18L180 124Z','#b4deeb66',ice,2)+l(11,54,104,54,paper,6)+
      by(bands,(c,j)=>k===2&&j!==0&&j!==6?'':poly([[104,54],[151,69+j*1.25],[x,k===1?99:69+j*1.25+n*(3+j*1.82)]],c,2.4))+
      (k===1?l(x,99,347,99,paper,5):'')+tap(1,(k+1)%3,b(67,29,109,88,'transparent'))+
      l(x,37,x,154,paper,2)+grip(x,38,0,33)+tabs(1,k,labels(2132,1)),label(2132,k,1)+' · 屏距 '+n+' 格。'+(k===1?'示意各色光按原比例重新会合。':'屏越远，红紫两端距离越大。'),
      '色散图用七条线代表连续光谱。叠加只比较最终颜色，图中省略会聚装置。'];
  });
  add(2159,'','拖左屏上的目标，再拖右侧镜面倾角。观察镜面转动一度时反射方向改变几度。',[],(a,h)=>{
    const th=180-2*a,m=95*Math.tan(rad(th)),L=Math.min(95/cos(th),125/sin(th)),y=140-h;
    return [plate()+b(121,30,9,110,slate,2)+arrow(22,140,221,140,ochre,3)+
      at(221,140,l(-21,0,46,0,blue,6)+dash(0,-64,0,40),1,-a)+arrow(221,140,221-L*cos(th),140-L*sin(th),blood,3)+
      grip(221+46*cos(a),140-46*sin(a),0,-.7)+target(126,y,7)+grip(100,y,1,-1,true)+panel(231,13,121,'相对左向',th+'°')+rail(0,a,52,82,180),
      '镜面 '+a+'°，目标 '+h+' 格，向左抬高 '+th+'°。'+(m>110?'超过屏幕范围。':Math.abs(m-h)<=7?'进入目标圈。':'相差 '+fmt(Math.abs(m-h),1)+' 格。'),
      '入射方向固定。转动镜面 1°，反射光方向变化 2°。图中光束到屏的水平距离是 95 格。'];
  });
  add(2192,'','拖动入射角，切换观察路径。以竖直法线为准比较水中偏折与空气中反射。',[R('折射率 ×100',100,160,133)],(a,k,n)=>{
    const ref=Math.asin(100*sin(a)/n)*180/Math.PI;
    return [frame()+b(0,85,360,73,sky,0)+dash(180,6,180,155)+
      arrow(180-77*sin(a),85-77*cos(a),180,85,teal,2.6)+
      (k!==1?arrow(180,85,180+77*sin(a),85-77*cos(a),ochre)+arcDots(180,85,28,270,270+a,ochre):'')+
      (k!==0?arrow(180,85,180+67*sin(ref),85+67*cos(ref),blue)+arcDots(180,85,28,90-ref,90,blue):'')+
      tap(1,(k+1)%3,tag(46,40,a+'°',72)+tag(306,126,k?fmt(ref,1)+'°':'水面',86))+
      rail(0,a,0,75,178,20,123)+rail(2,n,100,160,178,217,119),
      label(2192,k,1)+' · 入射 '+a+'°，反射 '+a+'°，折射约 '+fmt(ref,1)+'°。折射率比 '+fmt(n/100)+'。',
      '介质比 1.33 模拟空气射向水。'+(ref<a-1e-8?'折射方向更靠近法线。':'垂直入射或两侧折射率相等时不改变方向。')];
  });
  add(2196,'','拖动挡板到光源的距离，再移动屏。点挡板切换小孔成像，核对上下端点。',[],(k,a,z)=>{
    const x=17+13*a,X=x+13*z,m=k?(a+z)/a:z/a;
    return [skyBoard()+l(X,12,X,158,ice,5)+
      (k?d(17,85,7,gold):arrow(17,107,17,63,gold))+
      r(2,j=>poly([[17,k?85:j?107:63],[x,k?j?107:63:85],[X,85+(k?1:-1)*(j?22:-22)*m]],j?orange:aqua,2.4))+
      tap(0,1-k,k?b(x-5,62,10,46,paper,1)+l(X,85-22*m,X,85+22*m,slate,7):
        l(x,18,x,82,paper,5)+l(x,88,x,145,paper,5)+arrow(X,85-22*m,X,85+22*m,gold,5))+
      grip(x,145,1,13)+grip(X,27,2,13)+tabs(0,k,labels(2196),180),
      '左 '+a+' 格，右 '+z+' 格 · '+label(2196,k)+'。屏上高度为原物的 '+fmt(m)+' 倍。',
      k?'点光源到遮挡物端点的延长线给出影子边界。':'上下端点的光线在小孔处交叉，形成倒立实像。'];
  });
  add(2079,'','拖物点和候选像点，使虚线两边等长。点镜面叠加对称参考。',[C('校验',['隐藏','参考位置'])],(a,z,k)=>[
    plate()+tap(2,1-k,b(176,18,9,126,slate,1)+r(8,j=>l(184,22+15*j,192,29+15*j,slate,1)))+
      dash(180-5*a,86,180+5*z,86)+arrow(180-5*a,100,180-5*a,48,teal,5)+
      dim(arrow(180+5*z,100,180+5*z,48,orange,5),.74)+(k?target(180+5*a,49,14):'')+
      grip(180-5*a,113,0,-5)+grip(180+5*z,134,1,5)+tabs(2,k,['隐藏参考','标出参考']),
    '物距 '+a+' cm，像距候选 '+z+' cm，'+(k?'参考已展开。':'参考已隐藏。')+(a===z?'位置符合。':'需向'+(a>z?'右':'左')+'移 '+Math.abs(a-z)+' cm。'),
    '平面镜的虚像与物体关于镜面对称，物像连线垂直于镜面。']);
  add(2093,'','分别调地球绕日和月球绕地角度。点图切换参照，比较两次独立改变。',[R('月球相对地球',0,360,45,'°',15)],(a,k,m)=>{
    const [x,y]=k?[181-43*cos(a),83+43*sin(a)]:[181,83],X=x+43*cos(a),Y=y-43*sin(a);
    return [skyBoard()+tap(1,1-k,d(x,y,43,'none',slate,1)+d(x,y,18,gold,orange,2)+
      d(X,Y,10,blue,sky,1.6)+d(X,Y,23,'none',muted,1)+d(X+23*cos(m),Y-23*sin(m),5,ice)+
      tag(57,25,k?'地球居中':'太阳居中',96))+pairRails([a,0,360],[m,0,360],0,2),
      label(2093,k,1)+' · 地球转 '+a+'°，月球相对地球转 '+m+'°。','地球绕太阳，月球绕地球且随地球绕太阳。两个角度独立设置，不表示周期比，距离和大小不按比例。'];
  });
  add(1150,'','竖拖物体顶端，点图定位物体、透镜与接收屏。改变物高后比较两侧。',[C('光线',['主光轴两侧','过光心'])],(k,h,z)=>{
    const y=81-h,Y=81+h;
    return [frame()+dash(13,81,344,81)+tap(0,2,b(309,13,8,134,slate,2))+
      tap(0,1,e(174,81,13,64,ice,blue,2))+tap(0,0,arrow(35,81,35,y,blue,4))+
      (z?'':poly([[35,y],[174,y],[313,Y]],teal,2.1)+poly([[35,y],[174,Y],[313,Y]],teal,2.1))+
      l(35,y,313,Y,orange,2)+arrow(313,81,313,Y,berry,4)+target([35,174,313][k],[y,81,Y][k],15)+
      grip(35,y,1,-1,true)+tabs(0,k,labels(1150)),label(1150,k)+' · 物高 '+h+' 格，像高 '+h+' 格。'+(z?'查看过光心的光。':'对照三条光。'),
      ['物体发出或反射光。','简化凸透镜将光线会聚。','光屏接收倒立等大的实像。'][k]+'此处物距、像距都等于两倍焦距，光屏不模拟感光细胞。'];
  });
  add(1613,'','点虹膜切换瞳孔大小，再拖动焦点，观察改变孔径能否单独移动焦点。',[],(n,k)=>{
    const x=278+41*n;
    return [tissue(1613)+e(210,83,95,71,rose,berry,2)+e(158,83,17,50,ice,blue,1.6)+
      l(278,31,278,135,berry,5)+r(2,j=>tap(1,(k+1)%3,l(124,83+(j?1:-1)*(9+16*k),124,83+(j?56:-56),teal,7)))+
      r(5,j=>{
        const y=83+(j-2)*16;
        return Math.abs(j-2)>k?l(17,y,120,y,tan,1.4):poly([[17,y],[158,y],[x,83],[333,83+(83-y)*(333-x)/(x-158)]],ochre,2);
      })+spot(x,83,navy)+grip(x,138,0,41)+tabs(1,k,labels(1613,1)),
      '瞳孔'+label(1613,k,1)+'，示意透过 '+(1+2*k)+' 条光。焦点'+(n===0?'在视网膜上。':n<0?'偏前。':'偏后。'),
      '瞳孔影响进光量。图中焦点由等效折光能力决定。视网膜后侧的线只表示几何延长。'];
  });
  add(1652,'','拖动路径标记，点耳廓或骨传导标签切换。看两条路径从哪里开始重合。',[],(k,h)=>{
    const j=k&&h<2?2:h,L=['外耳','中耳','内耳','听神经','脑'],P=[[49,82],[117,82],[185,82],[248,82],[309,82]];
    return [tissue(1652)+b(7,34,344,102,paper)+tap(0,0,p('M54 113Q22 121 17 65C15 23 79 39 73 70L66 91Z',paint(1652,'p'),berry,2))+
      b(55,72,45,20,rose)+l(97,65,99,101,blood,3)+poly([[97,79],[114,63],[124,88],[139,63],[151,84]],ochre,5)+
      d(185,83,27,sand,ochre,3)+arcDots(185,83,17,11,288,ochre,4)+d(185,83,7,tan)+
      r(3,g=>l(212,75+7*g,287,64+16*g,tan,3))+r(9,g=>d(309+19*cos(40*g),83+22*sin(40*g),16,paint(1652,'p'),berry))+
      (k?arrow(100,131,172,105,blue,4):arrow(10,91,73,86,blue,3))+target(...P[j],19)+
      tag(181,20,L[j],108)+tabs(0,k,labels(1652),177,3,187)+rail(1,h,0,4,177,207,130),
      label(1652,k)+' · 标记 '+h+' → '+L[j]+'。'+(j!==h?'跳过外耳与中耳传声。':''),
      '自己说话时，空气传声和骨传声都能使内耳有关结构振动。听录音时以空气传声为主。'];
  });
  for(const [i,A,t0,dt] of [[267,[99,99,97,99,99],3,1],[314,[5,4,2],1,1],[330,[68,59,54],0,.5]])
    add(i,'','拖读数标，点显示窗比较相邻差和相对起点的总变化。',[C('参照',['前一条','起点'])],(n,k)=>{
      const j=n-1,g=k?0:Math.max(j-1,0),m=Math.min(...A),D=Math.max(...A)-m,step=174/(A.length-1),
        P=A.map((v,j)=>[33+j*step,118-80*(v-m)/D]);
      return [plate()+graph(10,79,216,61,A.length-1)+
        (i===314?by(P,([x,y],h)=>bar(x-13,y,26,135-y,sea)):poly(P,blue,3))+
        by(P,([x,y],h)=>tap(0,h+1,spot(x,y,teal)+text(x,y-19,A[h],34)))+
        target(...P[j],10)+l(P[g][0],P[g][1],P[j][0],P[g][1],orange,2)+
        tap(1,1-k,panel(233,12,120,(t0+j*dt)+(i===314?' 层':' min'),A[j]+' ℃')+
        panel(233,80,120,k?'比起点':'比前一条',n===1&&!k?'无前值':mag(A[j]-A[g])+' ℃')+(k?d(248,91,4,orange):''))+
        grip(P[j][0],168,0,step)+choice(1,k,k?'改看相邻':'改比起点',290,172,122),
        '第 '+n+' 条 '+A[j]+' ℃，'+(k?'相对起点':'相比前一条')+(n===1&&!k?'无数据。':mag(A[j]-A[g])+' ℃。'),
        i===267?'孤立低点先查时间和读数，不直接删改。':i===314?'此图按测点层位比较，不是时间曲线。':'两个等长时间段分别下降 9 ℃ 和 5 ℃。'];
    });
  for(const i of [312,2151])add(i,'','拖蓝线读当前时刻，移动橙色平台终点。点相图让过程反向。观察温度和液体比例的变化。',[],(n,k,z)=>{
    const T=i===312?20:0,w=k?-1:1,X=t=>22+14*t,U=t=>t<3?t-3:t>z?t-z:0,Y=t=>82-5*w*U(t),
      v=clamp((n-3)/(z-3),0,1),q=k?1-v:v;
    return [plate()+graph(8,79,223,63,7)+b(X(3),17,X(z)-X(3),125,'#93d8be55')+
      poly([0,3,z,14].map(t=>[X(t),Y(t)]),teal,3)+l(X(n),16,X(n),156,blue,2)+
      spot(X(n),Y(n),blue)+grip(X(n),155,0,14)+l(X(z),32,X(z),83,orange,2)+grip(X(z),25,2,14)+
      tap(1,1-k,b(245,51,99,76,paper,3,slate)+b(245,127-q*76,99,q*76,sea,1)+r(4,j=>b(252+j*22,59,15,58*(1-q),ice,1))+
        tag(293,27,(T+2*w*U(n))+' ℃',117)+text(296,148,'液体 '+fmt(q*100,1)+'%',127))+
      tabs(1,k,labels(i,1),181,226,131),
      n+' min，'+label(i,k,1)+'，平台 3～'+z+' min。温度 '+(T+2*w*U(n))+' ℃，液体约 '+fmt(100*q)+'%。',
      '恒压理想晶体，平台中段固液共存。'+(k?'持续放热时凝固。':'持续吸热时熔化。')+'色块只表示比例。'];
  });
  add(361,'','拖观察点登高。点山体切换到空气柱，看同一高度上方的示意负荷。',[C('比较',['山地','空气柱'])],(n,k)=>{
    const y=148-14*n;
    return [frame(ice)+cloud(85,41,.75)+tap(1,1-k,k?r(9,j=>b(23,15+j*15,120,14,j<9-n?sea:paper)):
      p('M0 152L121 24L248 152Z',slate)+p('M93 54L121 24L150 57L114 43Z',paper))+
      l(14,y,250,y,berry,2,'4 4')+grip(219,y,0,-14,true)+
      r(9-n,j=>b(269,18+14*j,60,13,blue,2))+tabs(1,k,['山地','空气柱']),
      '相对高度 '+n+' 格 · '+(k?'气柱':'山地')+'示意。','高度增加，上方空气柱通常变短，气压一般降低。分层颜色仅示方向，不把气压与高度关系当作线性。'];
  });
  add(1830,'','分别改变温度和压强。拖动两条轨道后对照相同质量空气占据的容积。',[],(a,z)=>{
    const q=(273.15+a)*101.3/(273.15*z),x=24+156*q;
    return [plate()+b(24,62,x-24,74,ice,0,blue)+r(15,j=>spot(28+(j%5+.45)*29*q,78+21*Math.floor(j/5)+4*sin(j*46+3*a),teal,4))+
      l(x,99,325,99,navy,6)+b(x-6,59,12,80,slate)+dash(180,47,180,148)+
      tag(90,24,'相对体积 '+fmt(q),163)+tag(269,24,fmt(1.29/q)+' kg/m³',158)+twin(1830,a,z),
      a+' ℃，'+z+' kPa。密度约 '+fmt(1.29/q)+' kg/m³，活塞相对位移 '+mag(100*(q-1))+'%。',
      '初态 0 ℃、101.3 kPa，理想气体体积随绝对温度升高而增大需保持压强相同。'];
  });
  add(1883,'','拖动时间观察水温。点气压标签，再调吸热强度，比较升温快慢与平台高度。',[],(n,k,u)=>{
    const T=k?90:100,h=(T-70)/(5*u),v=Math.min(T,70+5*n*u),Y=t=>136-3.3*(t-70);
    return [plate()+graph(11,82,191,129/2,5)+poly([[20,Y(70)],[20+17*h,Y(T)],[190,Y(T)]],blue,3)+spot(20+n*17,Y(v),orange)+
      tap(1,1-k,beaker(241,49,90,89,60)+(v===T?r(6*u,j=>d(251+13*j%65,89+((j+n)*13)%39,4,paper)):d(267,128,3,paper)))+
      tag(284,26,v+' ℃',124)+grip(20+17*n,151,0,17)+rail(2,u,1,3,178,22,129)+tabs(1,k,labels(1883,1),178,166,190),
      n+' min · '+label(1883,k,1)+' · '+u+' 档。水温 '+v+' ℃，'+(v===T?'已达沸点。':'仍在升温。'),
      '本图低压情形举例 90 ℃。平台温度不直接表示汽化速率。'];
  });
  add(1894,'','拖动变径处的提钮或下方入口压力，比较同一高度的两根测压管。',[],(a,z)=>{
    const v=1/a,h=(1-v*v)/2,g=z+h,u=14*Math.sqrt(a);
    return [frame()+b(0,108,360,49,ice,0)+by([z,g],(m,j)=>at(64+232*j,118,
      b(-12,-81,24,81,paper,1,slate)+b(-11,-13*m,22,13*m,sea,1)+r(6,k=>l(-12,-13*k,-6,-13*k,slate,1))+
      tag(0,-99,fmt(m)+' kPa',105,j?jade:blue)+text(0,36,fmt(j?v:1)+' m/s',95)))+
      p('M0 104H136L202 '+(118-u)+'H360V'+(118+u)+'H202L136 132H0Z',sky,blue,2)+
      by([1,v],(s,j)=>r(3,k=>arrow(8+j*202+46*k,118,8+j*202+46*k+22*s,118,blue,2)))+
      grip(202,118+u,0,7,true)+twin(1894,a,z),
      '入口 '+z+' kPa。下游速度 '+fmt(v)+' m/s；相对入口静压变化 '+mag(h)+' kPa。','理想稳定水流，入口为 1 m/s。面积乘速度守恒；忽略摩擦与高度差时，流速大处静压小。'];
  });
  add(1998,'','拖动两杯的初温，沿下方轨道回放趋向热平衡的过程。',[],(a,z,q)=>{
    const h=(a-z)*q/200,u=a-h,v=z+h;
    return [frame()+by([a,z],(m,j)=>{
      const n=j?v:u,x=67+226*j;
      return beaker(x-34,44,68,85,63,'hsl('+(209-2.2*n)+',70%,69%)')+tag(x,21,fmt(n)+'℃',101)+
        l(x-47,129,x-47,39,paper,7)+l(x-47,129,x-47,129-n,coral,5)+grip(x-47,129-m,j,-1,true)+
        text(x,148,(j?'乙':'甲')+' 初温 '+m+'℃',124);
    })+(u===v?d(180,90,18,mint):arrow(180-50*Math.sign(u-v),90,180+50*Math.sign(u-v),90,blood,2+Math.abs(u-v)/10))+
      tag(180,57,'相差 '+fmt(Math.abs(u-v))+'℃',114,slate)+rail(2,q,0,100),
      '甲 '+fmt(u)+'℃，乙 '+fmt(v)+'℃。'+(u===v?'已达热平衡。':'热量从'+(u>v?'甲传向乙':'乙传向甲')+'。'),
      '假设两杯热容相等、整体绝热。共同终温 '+fmt((a+z)/2)+'℃。改变导热快慢只影响达到相同进度所需时间。'];
  });
  for(const i of [2048,2176])add(i,'','拖动红色柱顶。切换观察位置，看视线穿过前方刻线的高度。',[],(n,k,q)=>{
    const h=141-12*n,a=[0,-1,1][k],v=h+a*18;
    return [frame()+b(120,13,14,138,paper,7,slate)+d(127,150,10,blood)+b(123,h,8,151-h,blood,3)+
      r(11,j=>l(74,141-12*j,92,141-12*j,slate,j%5?1:2)+(j%5?'':text(52,146-12*j,(j-5)*q+'℃',49)))+
      e(12,v,10,7,paper,navy)+d(17,v,4,blue)+l(19,v,127,h,ochre,2)+spot(84,h+a*18*43/108,orange,4)+
      grip(127,h,0,-12,true)+panel(169,20,178,'实际液柱顶端',fmt((n-5)*q)+'℃')+
      tag(258,103,['视线水平','表观偏高','表观偏低'][k],142,k?ochre:jade)+
      text(258,141,'前刻度  ·  后液柱',149)+tabs(1,k,labels(i,1),178,8,170)+chartRail(i,q,178,202,131,2),
      '第 '+n+' 格，实际 '+fmt((n-5)*q)+'℃。'+label(i,k,1)+'时'+['读数准确。','视线在刻度处偏高。','视线在刻度处偏低。'][k],
      '视差方向取决于刻度和液柱的前后位置。这里刻线在靠近眼睛的一侧，两者间距已放大。'];
  });
  add(2144,'','切换冲程后拖动曲柄，观察气门开闭、活塞方向与飞轮转数。',[R('本冲程进度',0,100,100,'%')],(n,q)=>{
    const k=(n-1)%4,a=180*((n-1)%2+q/100),x=87+21*sin(a),y=145-21*cos(a),h=y-Math.sqrt(78**2-(x-87)**2)-9,
      turns=(n-1+q/100)/2,jobs=Math.floor((2*turns+1)/4);
    return [frame()+b(45,14,84,99,paper,4,slate,3)+b(47,16,80,h-16,[ice,sand,orange,muted][k],1)+
      by([0,3],(m,j)=>at(63+j*48,15+(k===m?11:0),l(0,-13,0,0,navy,3)+l(-10,0,10,0,slate,6)))+
      l(x,y,87,h+9,slate,8)+b(46,h,82,18,slate,3)+l(47,h+5,127,h+5,paper,2)+d(87,145,21,'none',teal,3)+l(87,145,x,y,teal,6)+
      arrow(24,k%2?87:46,24,k%2?46:87,blue)+grip(x,y,1,k%2?-.42:.42,true)+
      tag(254,21,['吸气','压缩','做功','排气'][k]+' · 第 '+n+' 冲程',177)+panel(158,46,192,['进气门开','两门关闭','两门关闭','排气门开'][k],fmt(turns)+' 圈')+
      text(251,128,'已完成 '+jobs+' 次做功',179)+rail(0,n,1,40,175,154,181),
      '本冲程 '+q+'%，飞轮共转 '+fmt(turns)+' 圈。完成 '+Math.floor(turns/2)+' 个循环。',[
        '活塞下行，气体进入气缸。','活塞上行，对气体做功。','高温气体膨胀，对活塞做功。','活塞上行，废气排出。'][k]+' 四冲程理想化示意，忽略气门提前或延迟。'];
  });
  add(2163,'','拖动杯底，切换对齐墙面或杯底。比较虚线和自由液面。',[],(a,k)=>{
    const h=40*sin(a)/cos(a),A=k?a:0;
    return [frame()+r(5,j=>l(10,21+31*j,350,21+31*j,muted,1.5))+
      at(116,83,p('M-40 '+h+'L40 '+(-h)+'V56H-40Z',sky)+p('M-40 -56V56H40V-56','none',navy,4),1,a)+
      l(116-40/cos(a),83,116+40/cos(a),83,blue,3)+at(116,83,dash(-95,0,95,0,ochre),1,A)+
      grip(116-56*sin(a),83+56*cos(a),0,-1)+panel(211,24,139,'两线夹角',fmt(Math.abs(A))+'°')+
      tabs(1,k,labels(2163,1),112,204,151)+rail(0,a,-35,35),
      '杯底倾角 '+a+'°，液面与'+label(2163,k,1)+'夹角 '+Math.abs(A)+'°。',
      '重力下静止水的自由表面近似水平。杯子装半杯水，本范围内不溢出。'];
  });
  for(const i of [2233,2242])add(i,'','拖动右壁改变可用空间，观察同样数量的粒子在不同状态下如何分布。',[],(k,w)=>{
    const a=k?w:92,h=[60,5520/w,106][k],x=25+(w-a)/2;
    return [frame()+b(25,37,w,106,paper,3,navy,2)+b(x,143-h,a,h,[lemon,ice,fog][k],2)+
      r(40,j=>spot(x+(j%8+.5+(k?.23*sin(53*j):0))*a/8,143-(.5+Math.floor(j/8)+(k?.21*cos(133*j):0))*h/5,[leaf,blue,plum][k],Math.min(4,h/12)))+
      grip(25+w,83,1,1)+text(178,22,'同一份物质 · '+label(i,k)+' · 宽 '+w+' 格')+tabs(0,k,labels(i)),
      ['固体保持形状。','液体随容器变宽而变浅。','气体充满封闭空间。'][k]+'容器宽 '+w+' 格，截面宽 '+a+' 格，高约 '+fmt(h,1)+' 格。',
      '忽略温度和相变引起的体积差。固定截面厚度，气体较易压缩，粒子数不因容器改变。'];
  });
  add(2262,'','沿杆拖动读数时刻，改动甲的到达时刻。切换到全段平均，核对起点到终点的比值。',[],(q,z,k)=>{
    const amount=h=>16*Math.min(1,q/h),data=h=>k?16/h:amount(h);
    return [frame()+by([z,8],(h,j)=>at(22,36+j*63,
      b(0,0,307,22,muted,5)+bar(0,0,307*amount(h)/16,22,j?tan:blue)+r(17,u=>l(307*u/16,0,307*u/16,6,navy,1))+
      tag(53,-16,(j?'乙':'甲')+' · '+h+' min',107)+tag(246,-16,fmt(data(h),2)+(k?' 格/min':' 格'),119,k?plum:jade)+
      (k?l(0,26,data(h)*38,26,plum,3):'')))+
      chartRail(2262,q,151,23,141)+chartRail(2262,z,151,202,130,1)+tabs(2,k,labels(2262,2),184),
      q+' min 时甲 '+fmt(amount(z))+'、乙 '+fmt(amount(8))+' 格。'+(k?'各自全段平均 '+fmt(16/z)+'、2 格/min。':'两者上限均为 16 格。'),
      '同规格、相同起点和条件下比较到达同一标记所需时间。线性累计仅是读表练习，不代表真实导热随时间匀速推进。'];
  });
  add(2291,'','拖动时钟追踪标记。比较温差存在和温度均匀时，是否还有同向循环。',[],(n,k)=>{
    const route=[[65,128],[65,47],[184,47],[184,128],[65,128]];
    return [frame()+beaker(31,16,186,134,124,ice)+by([coral,blue],(c,j)=>b(47+119*j,138,36,9,k?slate:c,3))+
      (k?'':r(4,j=>arrow(...route[j],...route[j+1],teal)))+track(route,k?0:n/16,orange)+
      disc(282,68,41,blue,22.5*n)+text(282,138,'时刻 '+n+' 格',106)+tabs(1,k,labels(2291,1),178,170,188)+chartRail(2291,n),
      '时刻 '+n+' 格，'+(k?'无温差驱动的定向循环。':n===16?'标记回到出发处。':'标记沿左升右降的路径移动。'),
      '通常热区的流体密度较小而上升，冷区流体下降补位。轨迹和一圈时长只是模型设定。'];
  });
  // Stem and leaf profiles are silhouettes for identifying structures, not to scale.
  const leaflet=(x,y,q,a=0,c=leaf)=>at(x,y,p('M0 0Q-33 -21 0 -51Q34 -21 0 0Z',c,pine,1.3)+
    p('M0 3V-43M0 -10L10 -21M0 -14L-11 -25M0 -23L8 -32','none',lemon,1.8),q,a);
  const roots=(x,y,q=1,part=2)=>at(x,y,r(part===1?11:7,j=>{
    const X=(j-(part===1?5:3))*14,H=46-.59*Math.abs(X);
    return p('M0 0Q'+X*.2+' '+H*.7+' '+X+' '+H,'none',ochre,part===1?1.4:part===0?6:3)+
      (part===2?p('M'+X*.5+' '+H*.68+'l-8 5m9 -5l9 1','none',tan,2):'');
  }),q);
  const seed=(x,y,q=1,a=0)=>at(x,y,e(0,0,12,17,sand,ochre,2)+p('M5 5Q-12 8 -5 -5L0 -11','none',leaf,4),q,a);
  const cone=(x,y,q=1)=>at(x,y,e(0,0,15,24,ochre)+r(4,j=>at(0,-15+10*j,e(-6,0,8,5,tan,ochre)+e(6,0,8,5,tan,ochre))),q,-28);
  const tomato=(x,y,q=1,section=false)=>at(x,y,d(0,0,25,coral,blood,2)+
    (section?r(2,j=>at(j?10:-10,0,e(0,0,9,17,rose,blood)+r(3,h=>seed(0,h*9-9,.22,38)))):
      p('M-19 -14L-9 -20L-15 -27L0 -22L15 -27L10 -19L19 -14L0 -18Z',pine)),q);
  const specimen=(k,x,y,q=1)=>at(x,y,b(-64,39,128,9,k===0?sea:sand,4)+roots(0,40,k===1?.5:.66,Math.min(k,2))+
    [p('M0 40C-47 4 8 14 -44 -34Q-5 -20 -2 11Q-9 -31 4 -60Q22 -34 7 6Q23 -17 37 -30C46 -7 20 24 0 40Z',leaf,pine,2),
     p('M0 40L0 -43Q1 -55 14 -47','none',pine,3)+e(18,-43,8,14,ochre)+r(8,j=>leaflet(0,34-6*j,.48,(j%2?1:-1)*61)),
     p('M0 42Q-16 5 0 -57','none',pine,4)+r(14,j=>leaflet(-6,28-5.5*j,.8-.03*j,(j%2?1:-1)*63)),
     l(0,43,0,-46,ochre,7)+r(3,j=>r(2,h=>at(0,23-27*j,l(0,0,0,-39,pine,3)+r(9,k=>l(0,-k*4,19*(k%2?1:-1),-22-k*4,leaf,2)),1,h?61:-61)))+cone(27,-11,.79),
     l(0,42,0,-38,pine,4)+r(4,j=>leaflet(0,26-19*j,.77,j%2?-68:58))+tomato(23,-7,.75)][k],q);
  const spore=(x,y)=>at(x,y,e(0,-4,17,26,tan,ochre,2)+r(10,j=>d((j%3-1)*8,-17+9*Math.floor(j/3),3,lemon))+l(0,22,0,34,pine,5));
  const traits=['比较松和番茄，叶形虽异，都以种子繁殖。','限定同一栏目，再逐项比对多条证据。','固着器主要用于附着，不能直接等同于蕨的根。','画幅外的根在完整图中仍可找到。','葫芦藓和蕨都可用孢子繁殖，但只有后者有真正的根。','孢蒴在蒴柄顶端，假根在植株基部。','花粉传递与生殖有关的结构，种子有种皮并含有胚。','附着位置本身无法证明从附着处取得营养。'];
  [1197,1216,1239,1427,1444,1619,1643,1786].forEach((i,m)=>
    add(i,'','点植株上部看繁殖结构，点下部复原基部。也可以切换画幅，对比同一栏中的两种植物。',[C('对比对象',['葫芦藓','蕨','松','番茄'],[3,2,1,0,1,1,1,1][m])],(k,h,z)=>{
      const what=(u,g)=>[['固着器','假根','根、茎、叶','根、茎、叶','根、茎、叶'][u],['孢子','孢蒴 · 孢子','孢子囊群','裸露种子','果实内种子'][u],'基部在图外'][g];
      const detail=u=>h===0?roots(0,-16,.57,Math.min(u,2)):h===2?at(0,0,specimen(u,0,0,.33)+b(-27,12,54,13,slate,2)):
        u<=1?spore(0,0):u===2?leaflet(0,28,1.12)+r(10,j=>d((j%2?1:-1)*6,13-8*Math.floor(j/2),3,tan,ochre)):
        u===3?e(0,8,27,12,tan,ochre)+seed(0,-5,.85,-32):tomato(0,0,1.1,true);
      return [tissue(i)+at(76,69,specimen(k,0,0,.87)+(h===2?b(-58,29,116,35,pale,1)+dash(-58,29,58,29):'')+
        tap(1,1,b(-53,-61,106,74,'transparent'))+tap(1,0,b(-53,13,106,46,'transparent')))+
        target(76+(h===1?[0,16,19,24,21][k]:0),h===1?[54,32,53,59,61][k]:113,13)+
        by([k,z+1],(u,j)=>at(187+j*111,62,text(0,-42,(j?'对照 · ':'')+label(i,u),100)+
          tap(j?2:1,j?(z+1)%4:(h+1)%3,lens(0,0,34,detail(u),j?slate:jade))+text(0,55,what(u,h),108)))+
        tabs(1,h,labels(i,1),141,32,296)+tabs(0,k,labels(i),179),
        label(i,k)+'与'+label(i,z+1)+' · '+label(i,h,1)+'。'+what(k,h)+' / '+what(z+1,h)+'。',traits[m]];
    }));
  add(1651,'','点植株查看种子位置，取出种子后还能单凭外形判断类群吗？',[],(k,h)=>{
    return [tissue(1651)+tap(0,1-k,specimen(3+k,88,73,1.04))+target(115,64,23)+
      tap(1,(h+1)%3,lens(255,68,50,h===2?seed(0,0,1.8,32):k?tomato(0,0,1.46,h===1):h?
        e(0,14,41,17,ochre,tan)+seed(-5,-3,1.16,32):cone(0,0,1.55)))+
      text(250,146,h===2?'原着生位置缺失':h?k?'种子在果皮内':'种子着生在鳞片上':k?'果实':'针叶与球果',197)+tabs(1,h,labels(1651,1)),
      label(1651,k)+' · '+label(1651,h,1)+'。'+(h===2?'需查取出前记录。':k?'番茄果皮包被种子。':'松的种子外无果皮包被。'),
      '针形叶是外形特征，松木用途是生活联系。判断本例的类群要查种子着生位置。'];
  });
  const blossom=(x,y,z,h,q=1)=>at(x,y,
    (h?r(2,j=>at(0,22,e(0,-42,21,46,rose,coral,2),1,j?49:-49)):'')+
    l(0,33,0,66,pine,6)+r(2,j=>at((j?1:-1)*31,-14,l(0,-11,0,43,tan,4)+e(0,-15,7,12,tan,ochre,2)))+
    l(0,16,0,-44,pine,7)+e(0,-44,12,5,leaf,pine)+e(0,24,22,26,z?lemon:leaf,pine,4)+
    (z?seed(0,25,.71,38):''),q);
  for(const i of [1277,1278,1787])add(i,'','点轮廓与标记查看花的结构，切换外形，核对遮挡处和可见处。',[],(k,h)=>{
    const rice=i===1787,g=rice?h*2:k,cut=rice||h,coords=[[-31,-29],[-31,5],[0,-44],[0,-14],[17,29],[0,25],[55,-21]],
      [u,v]=coords[g],name=['花药','花丝','柱头','花柱','子房','胚珠','花瓣'][g],fn=['产生花粉','支持花药','接受花粉','连接柱头与子房','含胚珠','可发育成种子','可吸引传粉者'][g];
    return [tissue(i)+at(92,74,blossom(0,0,cut,!rice||!k)+target(u,v,12)+by(coords,([x,y],j)=>rice&&j!==0&&j!==2?'':tap(rice?1:0,rice?j/2:j,d(x,y,12,'transparent'))))+
      tap(rice?0:1,1-(rice?k:h),lens(256,63,40,[e(0,0,15,26,tan,ochre)+r(10,j=>d(17+j%4*3,-21+j*4,2,ochre)),l(0,31,0,-23,tan,5)+e(0,-22,8,10,tan,ochre),
       e(0,-8,24,11,leaf)+r(6,j=>d(-14+j*6,-19,3,tan))+l(0,2,0,29,pine,8),l(0,-31,0,31,pine,14)+dash(0,-29,0,29,paper),
       e(0,0,22,27,cut?lemon:leaf,pine,4)+(cut?seed(0,0,.7):''),cut?seed(0,0,1.48):e(0,0,29,29,leaf),e(0,0,18,32,rose,coral)][g]))+
      text(255,122,name+' · '+(!cut&&g===5?'外部看不到':fn),190)+tabs(1,h,labels(i,1),144,172,181)+tabs(0,k,labels(i),180),
      label(i,k)+' / '+label(i,h,1)+'。'+name+'可'+fn.replace(/^可/,'')+'。',
      rice?'只改变花瓣显眼程度的简图。水稻花外形不显眼，可根据花蕊等结构识别。':'花药和花丝构成雄蕊，柱头、花柱和子房构成雌蕊。胚珠位于子房内部。'];
  });
  add(1620,'','点左侧结构，切换“发育”和“组成”两种连线，留意右图表达的是哪个时期。',[],(k,h)=>{
    const tagA=label(1620,k),tagB=(h?['雌蕊','子房','子房','胚珠']:['果实','果皮','种子','胚'])[k];
    const ov=g=>e(0,0,44,52,g?rose:lemon,g?blood:pine,8)+seed(0,1,1.59)+d(0,11,6,plum);
    return [tissue(1620)+by([0,1],j=>at(79+204*j,70,ov(j&&!h)+target(...(j&&h?[[0,0,57],[0,0,49],[0,0,49],[0,0,23]]:[[0,0,49],[43,-5,10],[0,0,24],[0,11,9]])[k])+
      (j?'':by([[0,-46],[44,-6],[0,-9],[0,12]],([x,y],a)=>tap(0,a,d(x,y,13,'transparent'))))+text(0,78,j?tagB:tagA,134)))+
      tap(1,1-h,arrow(145,71,215,71,h?blue:ochre)+tag(180,44,h?'位于':'发育为',77)+(h?d(147,71,6,blue):''))+
      tabs(0,k,labels(1620),178),
      tagA+(h?'属于或位于':'发育成')+tagB+'。','简图只画一枚胚珠。先看连线描述的是同一时刻的从属位置，还是受精前后的发育联系。'];
  });

  const plantPhase=(x,y,n,u=0,z=0)=>at(x,y,
    (n?p('M'+(z?15:-15)+' 0Q'+(z?2:-3)+' 11 0 '+(5+n*9),'none',ochre,4)+
      (n>1?r(2,j=>l(0,n*6,13*(j?1:-1),7+n*6,tan,2)):''):'')+
    (n>=2?p('M0 0Q0 -20 '+u+' '+(8-17*n),'none',pine,5)+
      r(2,j=>leaflet(u,8-17*n,[0,0,.2,.49,.73][n],j?64:-64)):'')+
    at(0,0,r(2,j=>at((j?1:-1)*(4+n),0,e(0,0,8-n,16-1.5*n,n>2?grass:sand,ochre,1.5),1,(j?1:-1)*(10+15*n))),1,z?66:0));
  for(const i of [1297,1336,2122])add(i,'','沿阶段轨道追踪胚的变化。点图中局部核对'+(i===2122?'来光与种子方向。':'胚与幼苗的连接。'),
    i===2122?[]:[C('视图',['幼苗全貌','胚的部位'])],(n,k,h)=>{
      const light=i===2122,m=light&&n===3?4:n,u=light&&m>=2?[0,-29,29][k]:0,q=light?0:h,g=light?0:k;
      const Q=[[0,m?m*8:9],[0,m>1?8-m*17:-8],[13,1]][g];
      return [tissue(i)+b(0,106,360,51,sand,0)+tap(2,1-h,plantPhase(100,109,m,u,light?h:0))+
        (light?tap(1,(k+1)%3,spot([100,33,168][k],18,tan,13)+arrow([100,34,166][k],33,[100,55,141][k],46,orange)+
          lens(260,70,49,at(0,0,seed(0,0,1.57,h?66:0)+d(h?15:-6,13,5,teal)))):target(100+Q[0],109+Q[1],13)+
          tap(1,(k+1)%3,lens(260,70,48,q?seed(0,0,2.1,-23)+target(...[[-8,15],[0,-18],[11,1]][g],11):
            at(0,10,plantPhase(0,0,4)+target(...[[0,32],[0,-59],[14,0]][g],15),.65))))+
        text(258,145,light?'初始 · '+label(i,h,2):['胚根 → 根','胚芽 → 茎和叶','子叶 · 储存养分'][k],178)+
        (light?tabs(0,n,['种','根','芽','叶'],177,6,143):rail(0,n,0,4,177,24,116))+tabs(1,k,labels(i,1),177,158,196),
        (light?label(i,n)+' · 光从'+label(i,k,1)+'来，种子'+label(i,h,2):'第 '+n+' 步，'+label(i,k,1)+' · '+(q?'追溯到胚':'追踪至幼苗'))+'。',
        light?'本组根向下延伸，幼茎趋向光源；方向性生长与短时间接触反应的速度不同。':'示例为双子叶种子，先辨认根的出口，再追踪子叶间伸出的芽。'];
    });
  const stemNotes=['由根、茎、叶的连接关系定位器官。','根分支扩大与土壤的接触，帮助固定。','局部照片不能只比颜色，也要看相邻部位。','根吸收水和矿物质，茎连接根和叶。','切面只有部分区域着色，说明水沿特定通道移动。','茎向侧方弯时，上部叶的支撑位置也随之改变。'];
  [2121,2123,2124,2169,2244,2245].forEach((i,j)=>add(i,'','点根、茎、叶打开局部。拖动水分示踪点，切换'+(i===2245?'茎的受弯状态。':'纵切和横切视角。'),
    [C('局部',i===2245?['直立','受弯']:['正面','切面'],i===2244?1:0)],(k,n,g)=>{
      const h=i===2245&&g?39:0,x=76+h,path=[[76,113],[76,82],[x,49],[x+26,29]];
      const detail=[
        g?r(6,a=>at(-29+a*11,0,b(-5,-25,10,43,mint,4,pine)+l(0,18,a-3,33,leaf,2))):
          roots(0,-25,.87),
        g?tissueCells(0,0,i,7,1.12)+r(7,a=>d(22*cos(360*a/7),22*sin(360*a/7),6,n>=4?blue:paper,jade)):
          r(4,a=>b(-31+a*16,-31,14,62,a===2&&n>=4?sea:mint,6,pine)+dash(-24+a*16,-30,-24+a*16,30,pine)),
        g?r(3,a=>at(0,-22+a*22,e(-11,0,9,10,grass,pine)+e(11,0,9,10,grass,pine)+e(0,0,3,8,sky))):
          leaflet(0,39,1.48)
      ][k];
      return [tissue(i)+b(0,111,175,48,sand,0)+tap(0,0,roots(76,110,1))+tap(0,1,poly(path.slice(0,3),pine,9))+
        tap(0,2,leaflet(x,49,1,57)+leaflet(x,49,.78,-53))+poly(path,blue,2)+track(path,n/10,blue)+
        target(...[[76,132],[76+h/2,68],[x+25,32]][k],18)+
        tap(2,1-g,lens(263,59,46,detail))+tag(263,131,label(i,k)+' · '+(i===2245?g?'受弯':'直立':g?'切面':'正面'),139)+
        rail(1,n,0,10,177,23,126)+tabs(0,k,labels(i),177,168,185),
        label(i,k)+'，'+(i===2245?g?'茎受弯':'茎直立':g?'切面观察':'正面观察')+'。蓝点走过 '+n+' 格。',stemNotes[j]+' 示踪仅表示主要路径，不表示运输速率。'];
    }));
  add(2038,'','拖下层叶片错开两层投影。点上层叶片，比较移去遮挡前后的总受光宽度。',[],(n,k)=>{
    return [frame(ice)+r(24,j=>arrow(25+13*j,22,25+13*j,!k&&j<12?65:j<n||j>=n+12?145:114,tan,2))+
      (!k?b(19,78,156,62,'#14315325'):'')+tap(1,1-k,e(97,72,78,11,k?'none':grass,pine,2)+dash(19,72,175,72))+
      drag(0,e(97+n*13,123,78,11,leaf,pine)+l(19+n*13,123,175+n*13,123,lemon,2),13)+grip(97+n*13,123,0,13)+
      ruler(19,153,312,24,4)+tag(270,74,'受光 '+(k?12:12+n)+' 格',142)+tabs(1,k,labels(2038,1),181,96,168),
      '错开 '+n+' 格，下层被遮 '+(k?0:12-n)+' 格，总受光宽 '+(k?12:12+n)+' 格。','每片宽 12 格，只考虑垂直入射平行光，不计散射。'];
  });
  const honey=(x,y,g)=>at(x,y,e(0,-10,14,10,paper,slate)+e(0,1,20,12,gold,ochre)+r(3,a=>l(-11+a*8,-8,-11+a*8,10,navy,3))+d(16,-1,3,navy)+(g?r(6,j=>spot(-7+5*j,14+j%2*4,tan,3)):''));
  add(2089,'','点传粉者推进访花记录。选择目的地并查看携粉证据，再判断有无到达柱头。',[],(n,k,h)=>{
    const x=[28,61,167,87+179*k][n],y=[36,64,27,50][n];
    return [tissue(2089)+tap(1,1-k,blossom(87,107,0,1,.79)+(k?blossom(266,107,0,1,.79):'')+dash(65,63,87+179*k,65))+
      tap(0,(n+1)%4,honey(x,y,h&&n))+choice(2,h,h?'已见携粉':'未见携粉',281,20)+tabs(0,n,['靠近','花药','途中','柱头']),
      label(2089,n)+' · '+label(2089,k,1)+'，携粉记录'+label(2089,h,2)+'。'+(h&&n===3?'与传粉相符。':'不足以确认已传粉。'),
      '花蜜可为访花者提供食物。携粉、到达相应柱头和后续结实需分别查证。'];
  });
  for(const i of [2011,2113,2268,1112])add(i,'','拖动两条轨道，比较进出两支箭头。点植株切换'+(i===1112?'读数形式。':'气体。'),
    i===1112?[C('读数',['流量','净变化'])]:[],(a,z,k)=>{
      const water=i===1112,u=water?z:k?z:a,v=water?a:k?a:z,unit=water?' 克':' 份',q=water?.9:4.5;
      return [tissue(i)+tap(2,1-k,leaflet(178,116,1.4,21)+leaflet(178,116,1.3,-26)+roots(178,116,.7))+
        tag(178,20,water?k?'水量变化':'水分进出':label(i,k,2),147)+
        by([u,v],(s,j)=>at(0,61+j*42,(s?arrow(j?218:135-s*q,0,j?218+s*q:135,0,j?orange:blue,2+s*q/22):'')+
          tag(j?280:75,-18,(j?'出 ':'入 ')+s+unit,93,j?ochre:blue)))+
        l(180,143,180+q*(u-v),143,k?plum:jade,k?9:4)+d(180,143,5,navy)+text(274,134,'净 '+mag(u-v)+unit,137)+twin(i,a,z),
        (water?k?'净变化':'水量':'光合 '+a+'、呼吸 '+z+'，'+label(i,k,2))+' · '+u+' − '+v+' = '+fmt(u-v)+unit+'。',
        water?'同一时期吸收减流出。负值表示体内水量减少。':'本图取简化的一一对应量。光合固定二氧化碳、释放氧气，呼吸相反。有机物净积累示意值 '+fmt(a-z)+' 份。'];
    });
  for(const i of [1222,1510])add(i,'','拖动乙的记录日数。点任意水杯在总量与日均量间切换，观察水位。',[],(n,k)=>{
    return [frame()+by([10,n],(h,j)=>at(23+j*175,0,
      tag(65,21,(j?'乙':'甲')+' · '+h+' 天',108)+tap(1,1-k,beaker(0,47,55,97,k?257/h:86,sea)+
      text(103,85,fmt(k?240/h:240,2),79)+text(103,108,k?'毫升/天':'毫升',79))+
      r(h,m=>b(64+(m%10)*8,125+Math.floor(m/10)*9,6,7,teal,2))))+rail(0,n,3,20),
      '乙 '+n+' 天，'+label(i,k,1)+'分别为 '+(k?24:240)+' 与 '+fmt(k?240/n:240,2)+' 毫升。',
      '两段总量均为 240 毫升。日均量用总量除以天数，不能代表每天实际用量。各模式分别定标。'];
  });
  for(const i of [1352,1463])add(i,'','拖观察点对齐读数，点图切换剩余质量与相对初始质量的差。',[C('纵轴',['质量','变化量'])],(n,k)=>{
    const A=i===1352,q=A?(n-12)/12:n/8,m=A?n:80-n,v=A?18:80-13*n/7,start=A?18:80;
    return [frame()+graph(12,81,202,62)+by([m,v],(u,j)=>{
      const a=A?u=>137-8*(u-12):u=>29+6*(80-u),x=26+173*q,y=a(u)-(k?13:0);
      return (A?bar(45+j*83,Math.min(y,k?a(start)-13:137),44,Math.abs((k?a(start)-13:137)-y),j?blue:tan):
        l(26,a(start)-(k?13:0),199,a(j?80-13*8/7:72)-(k?13:0),j?blue:tan,3)+spot(x,y,j?blue:orange));
    })+dash(12,(A?89:29)-(k?13:0),214,(A?89:29)-(k?13:0))+
      by([m,v],(u,j)=>tap(1,1-k,panel(222,21+62*j,129,(A?j?'期初':'期末':j?'乙':'甲')+(k?' 变化':' 质量'),fmt(u-(k?start:0),2)+' 克',j?blue:ochre)))+
      rail(0,n,A?12:0,A?24:8),(k?'变化量':'质量')+' · '+(A?'期末 '+n+' 克，净变化 '+mag(n-18)+' 克。':'第 '+n+' 格，甲减少 '+n+' 克，乙减少 '+fmt(13*n/7,2)+' 克。'),
      A?'假设只有含水量发生变化。净变化不能区分过程中每次进出量。':'同一时刻比较，初始值均为 80 克，剩余越少，减少量越大。'];
    });

  add(1170,'','切换观察与结构两种图层。点血流箭头模拟正向流动和逆向趋势，辨认直接记录的内容。',[C('压力方向',['正向','逆向趋势'])],(k,h,g)=>{
    const q=(k+h)>0;
    return [tissue(1170)+capillary(18,62,323,55)+
      (q?r(2,j=>p(j?'M139 117Q176 102 183 '+(g?88:111):'M139 62Q176 76 183 '+(g?88:68),'none',teal,6)):'')+
      tap(2,1-g,g?arrow(323,89,209,89,blue,5)+d(204,89,6,blood):arrow(27,89,297,89,blood,4))+
      tag(180,27,label(1170,k)+' · '+(g?'逆向受阻':'正向通过'),198)+
      tag(180,137,h?(g?'瓣叶合拢':'瓣叶张开'):(g?'未见逆向通过':'有方向的流动'),138,h?jade:slate)+
      tabs(0,k,labels(1170),178,8,170)+tabs(1,h,labels(1170,1),178,181,174),
      label(1170,k)+' · '+label(1170,h,1)+'，'+(g?'逆向受阻':'正向通过')+'。','观察流动方向属于记录，瓣叶开闭是用结构解释现象。图为有瓣膜血管的模型。'];
  });
  for(const i of [1176,1856])add(i,'','拖动下方轨道观察气流，点左图切换'+(i===1176?'膈肌和气流。':'密封和漏气。'),[],(n,k)=>{
    const bot=i===1856,f=bot?n:2-2*cos(45*n),air=bot?k?0:Math.sign(n):n===0||n===4||n===8?0:n<4?1:-1,
      z=bot?k?0:n:f,h=bot?121+8*n:118+8*f;
    return [tissue(i)+tap(1,1-k,p('M88 17H123V34Q179 30 179 78V123H30V78Q30 30 88 34Z',ice,slate,3)+
      (bot?e(105,66,32+4*z,24+5*z,paint(i,'p'),berry,2)+l(105,13,105,46,slate,10)+(k?b(171,78,19,20,paper):''):
        lungs(105,78+3*z,i,1+.11*z))+
      p('M30 123Q105 '+(2*h-123)+' 179 123','none',k?slate:blood,k?4:8)+
      (air?arrow(105,air>0?8:50,105,air>0?50:8,blue,5):d(105,19,7,navy)))+
      panel(197,28,155,bot?'气球 · '+label(i,k,1):'相对大气压',bot?k?'变化不明显':z>0?'膨大':z<0?'变小':'原状':air>0?'略低':air<0?'略高':'相等')+
      tag(273,111,air>0?'空气进入':air<0?'空气流出':'无净气流',131,air?blue:slate)+
      tabs(1,k,labels(i,1),177,176,178)+chartRail(i,n),
      (bot?'从原位到 '+n+' 格':'第 '+n+' 格')+'，'+label(i,k,1)+'。'+(air?air>0?'吸气方向。':'呼气方向。':'此时无净气流。'),
      bot?'密封模型中底膜下移，腔体容积增大。漏气时两侧压差易消失。':'吸气时膈肌收缩下降，肺内气压略低于大气压。转折时容积最大或最小，气流短暂停止。'];
  });
  const gut=(x,y)=>at(x,y,b(-27,-25,55,49,rose,9,coral,2)+p('M-8 -30V-15H10Q26 -10 10 -5H-12Q-27 0 -12 5H11Q26 10 11 15H0V29','none',berry,5));
  const heart=(x,y,q=1)=>at(x,y,p('M0 31C-72 -18 -18 -39 0 -16C22 -42 63 -7 0 31Z',blood,berry,2)+l(0,9,0,-28,rose,4),q);
  for(const i of [1185,1775])add(i,'','点器官查看分工。选营养物质或氧，沿路径拖动标记，追踪它们在何处汇合。',[R('追踪',0,10,4,'格')],(k,h,g)=>{
    const nodes=[[51,49],[51,125],[166,87],[284,119],[284,49]],road=[[166,87],[223,87],[284,119]];
    return [tissue(i)+by(nodes.slice(0,2),([x,y],j)=>arrow(x,y,166,87,h===2-j?muted:blue,4))+poly(road,blood,4)+
      dash(284,49,284,119,plum)+by([gut(51,49),lungs(51,125,i,.66),heart(166,87,.87),
       e(284,119,34,15,paint(i,'p'))+r(5,j=>l(261,111+4*j,307,111+4*j,berry,1)),
       tissueCells(284,49,i,5,.66)+r(3,j=>l(267+j*14,44,251+j*14,20,teal,2))],(u,j)=>tap(0,j,u))+
      target(...nodes[k],31)+by(h?[h-1]:[0,1],j=>track([nodes[j],...road],g/10,j?blue:gold))+
      tag(166,19,label(i,k),129)+rail(2,g,0,10,177,23,112)+tabs(1,h,labels(i,1),177,149,206),
      label(i,h,1)+' · 第 '+g+' 格。'+label(i,k)+['是营养吸收的主要部位。','承担气体交换。','承担长距离输送。','利用营养物质和氧。','协调调节。'][k],
      '箭头表示主要物质的运输关系，虚线表示调节作用。路径长度和进度不表示血流速度。'];
  });
  add(1446,'','纵向拖动前臂末端，比较屈伸时肌肉两端的距离。点支点、骨或肌肉查看运动角色。',[],(n,k)=>{
    return [tissue(1446)+at(132,83,b(-9,-70,18,78,ivory,6,ochre,2)+at(0,0,b(-8,-74,16,81,ivory,5,ochre,2),1,n))+
      tap(1,2,poly([[115,22],[105,62],[116,93]],blue,9)+l(151,22,132+26*sin(n),83-26*cos(n),blood,14))+
      tap(1,1,d(132,83,10,sky,navy,2))+tap(1,0,at(132,83,b(-12,-62,24,23,'transparent'),1,n))+
      arcDots(132,83,36,-90,n-90,jade,2)+grip(132+77*sin(n),83-77*cos(n),0,1,true)+target(...[[132+49*sin(n),83-49*cos(n)],[132,83],[149,42]][k],14)+
      panel(226,32,123,'两段夹角',n+'°')+tag(287,112,label(1446,k,1),101)+tabs(1,k,labels(1446,1)),
      n+'°，'+label(1446,k,1)+'。'+['前臂骨绕肘关节转动。','肘关节为转动支点。','红为屈肌示意，蓝为伸肌示意。'][k],'神经调节和供氧也参与运动，单张骨骼肌图无法显示全部过程。'];
  });
  add(1593,'','拖动物质标记，看它在哪里跨越界面。点击两侧血管或胎盘，切换传递方向。',[R('标记位置',0,12,5,'格')],(k,h,g)=>{
    const route=[[28,79],[144,79],[198,79],[328,79]];
    return [tissue(1593)+tap(0,0,capillary(17,64,145,30))+tap(0,2,b(194,64,151,30,ice,14,blue,2)+r(5,j=>e(207+j*28,78,8,5,blue)))+
      tap(0,1,b(163,26,29,101,mint,9,jade)+r(6,j=>e(177,36+16*j,11,7,paint(1593,'c'))))+
      by([0,1,2],j=>tap(0,j,tag(63+j*117,137,label(1593,j),103,k===j?jade:navy)))+
      target([74,177,284][k],79,26)+arrow(h?301:49,47,h?49:301,47,ochre)+track(route,h?1-g/12:g/12,gold)+
      text(71,23,'母体血流',117)+text(285,23,'脐带血管',117)+rail(2,g,0,12,178,22,113)+tabs(1,h,labels(1593,1),177,149,207),
      label(1593,k)+' · '+label(1593,h,1)+'第 '+g+' 格，'+(h?'由胎儿侧向母体侧。':'由母体侧向胎儿侧。'),
      '示意胎盘中的物质交换，标记跨界并不表示两侧血液直接混合。'];
  });
  for(const i of [1918,2259])add(i,'','竖直拖动牙面示意。换成另一种形状观察接触面，再点右侧放大镜比较碎块内部。',[C('局部',['外形','内部组成'])],(k,n,h)=>{
    const y=62+14*n;
    return [tissue(i)+ground(20,135,157)+(k?r(9,j=>block(39+j*15+(j-4)*n,120+2*n,13,30-4*n,gold)):
      by([-1,1],u=>block(97+u*(25+2*n),114,50,38,gold)))+
      tap(0,1-k,at(97,y,k?b(-41,-43,82,40,ivory,8,ochre,3):p('M-31 -39H31L4 0H-4Z',ivory,ochre,3)))+grip(97,y-23,1,14,true)+
      tap(2,1-h,lens(267,80,54,h?r(3,j=>at(0,-22+j*22,l(-22,0,22,0,ochre,2)+r(4,a=>d(a*14-21,0,6,paint(i,'n'),ochre)))):block(0,0,53,44,gold)))+
      text(267,152,h?'分子结构不变':'局部放大',155)+tabs(0,k,labels(i),178),
      label(i,k)+' · 压合 '+n+' 格，'+(h?'分子结构不变。':k?'宽面适于压碎。':'薄刃适于切断。'),
      '块变小只表示物理分散。把大分子转为较小、可吸收的物质还涉及化学消化。'];
  });
  add(2252,'','拖动褶尖调高低，改变褶数。点折带，沿尺把它展平，与相同底长对照。',[C('放置',['折叠','铺开'])],(n,h,k)=>{
    const D=2*Math.hypot(12,h*n),q=k?2.9:11.5,P=ary(2*n+1,j=>[24+j*(k?D:24)*q/(2*n),123-(j%2&&!k?h*q:0)]);
    return [tissue(2252)+tap(2,1-k,r(2*n,j=>p('M'+P[j].join(' ')+'L'+P[j+1].join(' ')+'l8 -14L'+(P[j][0]+8)+' '+(P[j][1]-14)+'Z',j%2?rose:coral,berry,1.3))+
      poly(P,blood,3))+grip(...P[1],1,-11.5,true)+ruler(24,136,24*q,24,4)+tag(94,21,'底长 24 格',143)+tag(268,21,fmt(D,2)+' 格',147,jade)+
      rail(0,n,1,8,177,24,126)+tabs(2,k,['折叠','铺开'],177,167,190),
      n+' 褶高 '+h+' 格，'+(k?'铺开':'折叠')+'带长 '+fmt(D,2)+' 格，相对面积 '+fmt(D/24,2)+' 倍。',
      '折带总长为 2 × 褶数 × 每段斜长。带宽不变时面积比等于长度比。尺随视图变换；模型只表示增大接触面。'];
  });
  add(2007,'','拖动色带左端定位，右端调节长度。点染色体看层次，核对首尾两格是否都计入。',[C('视图',['染色体','DNA 和蛋白质'])],(n,q,h)=>{
    const x=25+(n-1)*22;
    return [tissue(2007)+tap(2,1-h,at(61,45,h?r(3,j=>d(-21+21*j,0,13,plum))+wave(-39,0,78,16,2.5,blue):
      l(-16,-27,16,27,plum,13)+l(16,-27,-16,27,plum,13)+d(0,0,6,blue)))+
      tag(234,30,(h?'DNA 和蛋白质':'染色体')+' · 示意',203)+text(233,68,'选择第 '+n+' 至 '+(n+q-1)+' 格',186)+
      b(x,85,q*22,53,sand,7,ochre)+r(14,j=>at(36+j*22,111,l(0,-16*sin(j*49+24),0,16*sin(j*49+24),slate,2)+text(0,42,j+1,21)))+
      wave(25,111,308,16,49*14/360,blue)+wave(25,111,308,16,49*14/360,berry,180)+
      grip(x,174,0,22)+grip(x+q*22,174,1,22)+l(x+15,174,x+q*22-15,174,teal,4),
      (h?'DNA 和蛋白质':'染色体')+' · 第 '+n+' 至 '+(n+q-1)+' 格，共 '+q+' 格。',
      '染色体主要由 DNA 和蛋白质组成。基因通常是有遗传效应的 DNA 片段；任意截取一段不一定就是基因。图中没有实际序列。'];
  });
  add(2013,'','轻点细胞打开对应列。点放大区切换核标记，观察跨过多个细胞的暗圈是否应画作细胞。',[C('焦点',['整列','单个细胞'])],(k,n,h,g)=>{
    const cellFace=(j,a,u=1)=>at(0,0,(k===1?e(0,0,13,16,paint(2013,'p'),berry,1.3):b(-15,-18,30,36,lemon,3,pine,2)+b(-12,-15,24,30,mint,3,leaf)+
      b(-7,-14,17,25,ice,4))+(h?e(k===1?3:-8,5*sin(j*38+a*65),k===1?6:4,5,plum,navy,1):''),u);
    return [tissue(2013)+r(5,j=>tap(1,j+1,at(23+31*j,78,r(3,a=>at(0,37*(a-1),cellFace(j,a)))))+
      (n===j+1?b(8+j*31,21,30,114,'none',2,ochre,3):''))+
      (k===2?group(d(85,57,25,'#ffffff22',navy,5)+arcDots(85,57,20,200,291,paper,2),'pointer-events="none"'):'')+
      tap(2,1-h,lens(257,72,58,g?cellFace(n-1,1,2.32):r(3,j=>at(0,34*(j-1),cellFace(n-1,j,.9))),
        k===1?berry:jade))+
      text(258,151,(g?'单个 · ':'整列 · ')+(h?'标出细胞核':'看边界'),177)+
      tabs(0,k,['植物表皮','动物细胞','气泡干扰'],179,6,227)+tabs(3,g,['列','单个'],179,234,121),
      label(2013,k)+' · 第 '+n+' 列，'+label(2013,h,2)+'。'+(g?'单独观察中央细胞。':'整列共 3 个示意细胞。'),
      k===2?'跨越相邻边界的粗暗圆圈是气泡干扰。放大区为去掉干扰后的示意。':'生物图按可见结构描绘，示意图颜色不代表实际染色情况。'];
  });
  const lifeForm=(x,y,k,n,s=1)=>at(x,y,n===0?(k===1?r(5,j=>at(14*cos(j*72),14*sin(j*72),d(0,0,10,ice,slate)+d(0,0,4,navy))):e(0,0,k===2?17:10,k===2?22:12,ivory,ochre,2)):
    k===0?n===1?r(6,j=>d(-22+9*j,4*sin(56*j),7,j===5?tan:lemon,pine,1.3))+d(25,-7,2,navy):
      n===2?e(0,0,19,28,ivory,tan,3)+e(0,0,11,22,ochre,berry)+r(4,j=>l(-10,-5+6*j,10,-5+6*j,tan,2)):
        r(2,j=>at(j?13:-13,0,e(0,0,12,21,ivory,tan,1.6),1,j?36:-36))+e(0,0,6,19,tan,ochre)+p('M-10 -25L0 -14L10 -25','none',ochre,2):
    k===1?n===1?p('M-3 0Q-5 -17 -31 -5Q-9 -7 -8 8L0 7Z',teal,pine)+e(7,6,16,12,leaf,pine)+d(14,4,3,navy):
      at(0,0,(n===2?p('M-13 13L-36 19L-13 7Z',leaf):'')+r(2,j=>at(j?15:-15,7,e(0,0,8,13,leaf,pine)))+e(0,0,17,20,leaf,pine)+r(2,j=>at(j?11:-11,-15,d(0,0,8,grass,pine)+d(0,0,3,navy))),n===2?.68:1):
    n===1?e(0,0,17,23,ivory,ochre,2)+p('M-7 1Q2 -21 9 0Q7 6 -5 11','none',coral,6):
      at(0,0,e(0,4,20,15,n===2?gold:ivory,ochre)+d(14,-10,12,gold,ochre)+p('M24 -14L33 -9L24 -6Z',orange)+d(18,-12,3,navy)+
        (n===3?r(3,j=>d(8+j*5,-21,4,blood)):'')+r(2,j=>l(-6+j*10,16,-6+j*10,28,orange,2)),n===2?.73:1),s);
  for(const i of [2009,2041,2204])add(i,'','点阶段缩略图，在上方对齐两幅局部。点右图，比较不同阶段或同阶段的另一种动物。',[C('对照',['相邻阶段','另一动物'])],(k,n,h)=>{
    const names=[['卵','幼虫','蛹','成蛾'],['受精卵','蝌蚪','幼蛙','成蛙'],['受精卵','胚胎发育','雏鸡','成鸡']],a=h?(k+1)%3:k,z=h?n:n===3?2:n+1;
    return [tissue(i)+by([k,a],(j,u)=>at(93+177*u,47,tap(2,1-h,lens(0,0,39,lifeForm(0,0,j,u?z:n,1.18),u?slate:jade))+
      text(0,58,label(i,j)+' · '+names[j][u?z:n],143)))+
      r(4,j=>tap(1,j,b(8+87*j,111,81,48,n===j?lemon:paper,8,n===j?jade:muted)+lifeForm(48+j*87,135,k,j,.73)))+
      tabs(0,k,labels(i),181),label(i,k)+' · 第 '+(n+1)+' 阶段为'+names[k][n]+'。对照'+label(i,a)+'的'+names[a][z]+'。',
      ['幼虫蜕皮生长，成熟后吐丝结茧。丝茧是外壳，蛹是发育阶段。','蝌蚪经变态发育成幼蛙，幼蛙的尾逐渐消失。','鸡的胚胎在卵内发育，没有蛹期。'][k]];
  });
  add(2065,'','点物镜、实像和目镜逐段检查成像顺序。拖动下方滑块调整局部显示比例。',[R('局部图示大小',1,4,2,'档')],(k,n,u)=>{
    const marker=(x,y,q)=>at(x,y,arrow(0,12,0,-12,blood,4)+r(3,a=>l(0,a*5-4,7,a*5-4,blue,2)),Math.abs(q),q<0?180:0);
    return [frame()+l(9,74,212,74,slate)+marker(25,74,k?.65:.85)+
      by([76,137,197],(x,j)=>tap(1,j,(j===1?marker(x,74,-1.4):e(x,74,j?8:11,j?32:38,ice,blue,2))+text(x,136,label(2065,j,1),64)))+
      target(76+61*n,74,24)+lens(283,74,52,marker(0,0,(n===0?1:-1)*(.6+u*.6)))+
      tag(105,18,k?'折射式望远镜':'复合显微镜',149)+rail(2,u,1,4,178,23,117)+tabs(0,k,labels(2065),178,159,197),
      label(2065,k)+' · '+label(2065,n,1)+'，局部 '+u+' 档。'+['物镜接收目标的光。','中间实像相对物体倒立。','目镜进一步放大中间像。'][n],
      '示意两种正透镜组合的成像顺序。图示放大只改变显示大小；物体本身大小不变。'];
  });
  for(const i of [1905,2131,2177])add(i,'','拖动取样框起点和宽度，再点小格移到对应列。切换显示范围，比较样本与全图的比例。',[],(s,n,h)=>{
    let m=0;
    const area=r(32,j=>{
      const a=j%8+1,u=a>=s&&a<s+n,has=j%3===0||a>=7;
      if(has&&u)m++;
      return tap(0,Math.min(5,a),at(22+27*(a-1),30+31*Math.floor(j/8),
        b(-12,-14,24,28,u?lemon:paper,3,muted)+(has&&(u||!h)?i===1905?r(6,k=>d(5*cos(60*k),5*sin(60*k),3,coral))+d(0,0,4,gold):
          i===2177?b(-6,-7,12,15,sea,3,blue)+l(-7,-7,7,-7,navy,3):leaflet(-4,8,.4,26):'')));
    });
    return [frame()+area+b(9+27*(s-1),15,n*27,123,'none',3,teal,3)+grip(9+27*(s-1),154,0,27)+grip(9+27*(s-1+n),154,1,27)+
      panel(231,14,121,'取样 '+m+' / '+4*n,fmt(m*25/n,2)+'%')+panel(231,79,121,'全图 16 / 32','50%',slate)+tabs(2,h,labels(i,2),182,90,253),
      '第 '+s+' 列起，'+label(i,h,2)+'。取样 '+4*n+' 格，标记 '+m+' 个，占 '+fmt(m*25/n,2)+'%。','统一分类和格数后才可比较。全图占格率为 50%，个别取样范围不一定代表整体。'];
  });
  add(905,'','拖动两种组分质量，观察 12 g 容量槽。点对照条切换缺口或超量的单独读数。',[C('比较',['合计','差额'])],(a,z,k)=>{
    const h=a+z-12;
    return [plate()+tag(180,22,'铜锌两项 · '+(k?'差额 '+mag(h):'合计 '+(a+z))+' g',218)+
      r(24,j=>b(12+14*j,62,12,42,j<a?tan:j<a+z?slate:paper,2))+
      tap(2,1-k,dash(180,38,180,143,blood)+b(12,111,168,14,mint,1,jade)+
        (k?bar(180+Math.min(h,0)*14,130,14*Math.abs(h),10,h>0?blood:blue):arrow(12,136,12+(a+z)*14,136,navy)))+twin(905,a,z),
      '铜 '+a+' g，锌 '+z+' g，'+(k?'差额 '+mag(h):'合计 '+(a+z))+' g。'+(h?'需核对原记录。':'与样本总量相符。'),
      '假设这两种成分构成整份 12 g 合金；总量一致是必要条件，不能单凭总量证明分项都正确。'];
  });
  // Time series retain the printed points. The dotted aids are comparisons,
  // never observations at unrecorded times.
  for(const [i,A,u,caption,note] of [
    [606,[14.1,14.2,14.4,14.3],'℃','分期均温','区域分期均值和某天某地单次温度不能替用。'],
    [700,[6,6,5],'pH','水样序号','点为不同水样，序号不表示时间。'],
    [782,[6,5.8,5.8,5.5],'pH','9 时后 / 分','相邻两个时刻数值相同，不能断定中间一直不变。'],
    [787,[21,25,23,22],'℃','测量序号','比较最高值与末值时应核对两者所在的记录。'],
    [872,[13,13.5,13.2,13.8],'℃','分期均温','长期变化中可能出现局部反向变化，局部下降不等于长趋势反转。'],
    [873,[30,36,33],'万吨','年份序号','排放总量从峰值回落不等于排放与吸收的净差为零。'],
    [878,[23,33,30,26,24],'万吨','年份序号','这里只能判断本组年份的峰值，净排放还需要相应时期的吸收记录。']
  ])add(i,'','拖动终点，切换比较起点。点击图表在原始读数与差值图之间切换。',[C('纵轴',['读数','相对起点'])],(n,k,h)=>{
    const j=n-1,z=k?0:j-1,min=Math.min(...A),max=Math.max(...A),v=A[j]-A[z],dx=172/(A.length-1),
      x=g=>34+dx*g,y=a=>h?82-44*(a-A[z])/(max-min):125-81*(a-min)/(max-min),P=A.map((a,g)=>[x(g),y(a)]);
    return [plate()+tap(2,1-h,graph(9,79,221,70,A.length-1)+b(x(z)-5,16,x(j)-x(z)+10,124,'#86d2cf38')+
      (h?by(P,([u,w])=>bar(u-9,Math.min(w,82),18,Math.abs(w-82),w<82?teal:coral)):
        i===700?'':poly(P,blue,2,'4 4'))+dash(14,y(A[z]),223,y(A[z]),slate))+
      by(P,([u,w],g)=>(g?tap(0,g+1,spot(u,w,g===j?orange:blue)):spot(u,w,slate))+text(u,w-10,fmt(A[g]-(h?A[z]:0)),40,ink,13)+text(u,160,i===782?g*5:g+1,40))+
      grip(x(j),180,0,dx)+panel(235,13,118,caption,h?'差 '+mag(v):A[j]+' '+u)+
      panel(235,76,118,'最高 / 最低',max+' / '+min)+choice(1,k,k?'改比相邻':'改比首点',293,157,115)+
      (k?l(256,178,331,178,blue,3):l(287,178,331,178,teal,3)),
      '第 '+n+' 点 · '+label(i,k,1)+' · '+(h?'差值':'读数')+'。从 '+A[z]+' 至 '+A[j]+'，改变 '+mag(v)+' '+u+'。',note+' 图中数值为示例，纵轴局部放大。'];
  });
  for(const i of [652,797])add(i,'','点材料切换组合方式，拖动增强条根数。从端面或侧面核对两部分是否共同构成整体。',[C('视角',['侧面','端面'])],(k,n,h)=>{
    const x=k===0?181:44;
    return [plate()+tap(0,(k+1)%3,at(12,27,b(0,0,k===0?132:322,107,ice,7,blue,1.7)+
      r(26,j=>i===652?d(8+j*71%(k===0?112:297),9+j*j*29%91,4+j%3,muted):dash(8+j*71%(k===0?112:297),9+j*j*29%91,18+j*71%(k===0?112:297),15+j*j*29%91,muted))+
      (k===2?'':r(n,j=>h?d(x+31*(j%4),35+40*Math.floor(j/4),11,slate,paper,2):l(x,13+11*j,k===0?311:293,13+11*j,slate,i===652?7:4)))))+
      tag(164,16,i===652?'钢筋与混凝土':'纤维与连续基体',164)+
      (k===2&&h?l(12,134,334,134,slate,8):'')+chartRail(i,n,177,24,113,1)+tabs(0,k,labels(i),177,151,205),
      n+' 根，'+(h?'端面':'侧面')+'。'+['两部分独立，仍为并列。','增强部分在连续基体内。','只有基体可见。'][k],
      '同箱放置不能说明构成复合材料；结构图也不能直接给出实际强度。'];
  });
  for(const [i,name] of [[623,'钙元素'],[838,'钙'],[967,'含铁'],[976,'成分 X'],[1023,'钙强化']])add(i,'','拖含量与份量轨道。点标签遮住数字，再核对每百克与每份的换算前提。',[C('换算',['毫克','微克'])],(a,z,k,h)=>{
    const {max,unit}=orig(i),m=a*z/100*(unit==='g'?1000:unit==='μg'?.001:1),s=fmt(m*(h?1000:1),5)+(h?' μg':' mg');
    return [plate()+tap(2,1-k,b(12,12,151,128,paper,8,slate)+tag(88,35,name+' · '+z+' g',131)+
      text(87,73,k?'仅成分字样':'每百克 '+a+' '+unit,139)+text(87,108,k?'每份未知':'每份 '+s,141)+
      (!k?l(24,88,151,88,slate,1.4):''))+
      tap(3,1-h,tag(261,30,k?'假设值 · '+s:'换算 · '+s,167,h?jade:navy)+
        b(185,59,150,17,paper,3)+bar(185,59,150*z/200,17,sea)+r(h?10:5,j=>l(185+150*j/(h?10:5),59,185+150*j/(h?10:5),66,slate))+
        b(185,88,150,17,paper,3)+bar(185,88,150*a*z/(max*200),17,tan)+text(261,133,'上 份量 · 下 含量',164))+twin(i,a,z),
      (k?'标签未给出数值，以下仅为假设。':'依据模拟标签，')+a+' '+unit+' × '+z+' ÷ 100，得 '+s+'。',
      '元素质量不能直接当作化合物质量。1 g = 1000 mg，1 mg = 1000 μg。两条图按各自最大值缩放。'];
  });
  add(1027,'','拖动链尾控制片段数。点任意片段改为交替排列，点击括号检查完整重复单元。',[C('框选',['单个片段','最短重复单元'])],(n,k,h)=>{
    const q=h&&k?2:1;
    return [plate()+tag(180,24,(k?'甲乙交替':'同类片段')+' · '+n+' 个',200)+
      r(Math.ceil(n/q),j=>b(10+28*j*q,46,28*q-2,82,'none',h?7:0,h?teal:slate,1))+
      l(23,87,23+28*(n-1),87,navy,4)+r(n,j=>tap(1,1-k,at(23+28*j,87,k&&j%2?b(-10,-10,20,20,coral,4,berry):d(0,0,11,sea,blue))))+
      grip(23+28*(n-1),148,0,28)+tabs(2,h,['逐段框选','重复单元'],180),
      n+' 个片段，'+(k+1)+' 类。'+(h?'完整单元 '+Math.floor(n/q)+' 个，余 '+n%q+' 段。':'逐段显示。'),
      '此处按图形的最短重复模式分组。不能仅凭一条长链判断材料是天然还是合成。'];
  });
  for(const [i,q,m] of [[597,3,2],[603,3,5],[770,2,3],[852,3,2]])
    add(i,'','拖动左侧样品总量和右侧有效比例。点右图切换单位，以同一个质量比核对对应质量。',[C('输出单位',['克','毫克'])],(a,z,h)=>{
      const {max}=orig(i),s=172*a/max,j=s*z/100,u=a*z/100,v=u*m/q;
      return [plate()+tag(88,20,'原样 '+a+' g',143)+tap(2,1-h,tag(261,20,'比值 '+q+' ∶ '+m,137)+
        b(21,44,s,34,muted,3)+bar(21,44,j,34,teal)+r(q+1,t=>l(21+j*t/q,44,21+j*t/q,78,paper,2))+
        tag(303,62,z+'%',66)+(j?arrow(34,82,34,105,navy):'')+bar(21,113,j*m/q,29,orange)+
        r(m+1,t=>l(21+j*t/q,113,21+j*t/q,142,paper,2))+tag(257,96,fmt(v*(h?1000:1),5)+(h?' mg':' g'),151)+
        (h?r(10,t=>l(23+21*t,154,23+21*t,147,slate)):l(23,154,231,154,slate)))+twin(i,a,z),
        '有效 '+fmt(u,5)+' g，未计入 '+fmt(a-u,5)+' g。对应 '+fmt(v*(h?1000:1),5)+(h?' mg。':' g。'),
        '按给定质量比 '+q+' ∶ '+m+' 折算。先用原样质量乘有效比例，再乘 '+m+' / '+q+'。两条只对比指定两种成分，其他反应物未画出。'];
    });
  add(969,'','点末态切换原始、收拢与恢复。竖直拖动右端，和蓝色原始位置叠合。',[],(k,n)=>{
    const u=[0,160,n][k],P=a=>[157+117*cos(a),64+117*sin(a)];
    return [frame()+tap(0,(k+1)%3,l(31,64,157,64,slate,8)+l(157,64,...P(u),teal,6)+
      dash(157,64,287,64,blue)+dash(157,64,...P(n),ochre)+arcDots(157,64,38,0,u,orange,2.5)+d(157,64,8,navy))+
      grip(...P(n),1,1.8,true)+tag(78,21,label(969,k)+' '+u+'°',130)+tag(273,21,'末态 '+n+'°',117,jade)+tabs(0,k,labels(969)),
      label(969,k)+' · 当前偏角 '+u+'°，末态偏角 '+n+'°。'+(n?'未完全恢复。':'末态与原始位置重合。'),
      '观察相同参照方向和同一件样品。橙线是末态记录，蓝线是起点。一次接近原形不能证明所有条件下都能恢复。'];
  });
  add(729,'','点各轮档案补入或移除记录。拖放时间线，比较两轮的形态转变是否都有完整记录。',[R('回放',0,8,4,'格')],(a,z,n)=>{
    const w=Math.min(n,8-n)/4;
    return [plate()+by([a,z],(v,j)=>at(91+178*j,0,tap(j,1-v,tag(0,21,'第 '+(j+1)+' 轮',117)+
      b(-72,42,144,79,paper,8)+(v?r(5,t=>p('M-52 '+(55+t*10)+'q52 '+52*w+' 104 0','none',t%2?teal:blue,5)):
      r(6,t=>dash(-48+t*16,60,-37+t*16,97,muted)))+text(0,146,v?'可逆变化':'无记录',141))))+
      rail(2,n,0,8), '回放 '+n+' 格，第一轮'+label(729,a)+'，第二轮'+label(729,z,1)+'。'+(a&&z?'满足本档案规则。':'证据未齐。'),
      '给定档案要求有两轮可逆软化记录。空白处不能推断出现过不可逆变化。'];
  });
  for(const [i,name] of [[649,'搪瓷杯'],[686,'塑料包覆层'],[929,'涂层铁件'],[995,'导线模型'],[1014,'防护边界']])
    add(i,'','拖扫描点查看局部。点剖面加入缺口，点放大区切换外观和截面，查找暴露位置。',[C('放大区',['截面','外表面'])],(n,k,h)=>{
      const cord=i===995||i===686,c=cord?tan:slate,z=k&&n===6;
      return [tissue(i)+tag(110,23,name+' · 第 '+n+' 格',181)+
        tap(1,1-k,b(16,70,195,63,c,cord?26:4)+r(5,j=>l(31,91+j*7,193,91+j*7,paper,1.2))+
          b(16,64,k?108:195,23,teal,4)+(k?b(141,64,70,23,teal,4):'')+(cord?b(16,120,195,24,teal):''))+
        arrow(24+n*18,45,24+n*18,z?93:64,blood)+tap(2,1-h,lens(285,84,56,h?d(0,0,51,teal)+(z?b(-12,-34,24,68,c,5):''):
          b(-43,0,86,31,c,3)+b(-43,-17,z?31:86,17,teal,2)+(z?b(12,-17,31,17,teal,2):'')+arrow(0,-42,0,z?1:-17,berry)))+
        rail(0,n,0,10,178,24,179)+tabs(1,k,labels(i,1),178,220,134),
        '第 '+n+' 格 · '+label(i,k,1)+'，'+(h?'表面':'截面')+'此处'+(z?'有缺口。':'有覆盖。'),
        cord?'铜芯导电，外层塑料通常用于绝缘。局部有覆盖不能代表整段完好。':'外层能隔离介质，图中只有第 6 格可能中断，不能据此直接判断使用寿命。'];
    });
  for(const [i,A,Z,desc] of [[650,[5,7],[4,8],'无色范围与样品'],[653,[5.5,7],[5.5,6.5],'小麦与番茄'],[725,[5,5.2],[5.1,5.3],'质量分数 / %'],[727,[6.9,7.1],[6,7],'读数与中性边界'],[779,[6,7],[6,8],'水稻与甘蔗']])
    add(i,'','拖动全量程标记，再点局部尺查看共同范围。对齐边界时，端点也计入。',[],(n,k)=>{
      const lo=Math.min(A[0],Z[0]),hi=Math.max(A[1],Z[1]),a=Math.max(A[0],Z[0]),z=Math.min(A[1],Z[1]),
        x=q=>39+281*(q-lo)/(hi-lo),m=+A.every((v,j)=>j?n<=v:n>=v)+ +Z.every((v,j)=>j?n<=v:n>=v);
      return [frame()+tag(105,21,desc,176)+tag(271,21,'读数 '+n,136)+tap(1,1-k,b(8,42,344,106,paper,9)+
        by([A,Z],([u,v],j)=>at(0,68+j*48,bar(x(u),-9,x(v)-x(u),18,k?muted:j?blue:teal)+
          (k?bar(x(a),-9,x(z)-x(a),18,ochre):'')+text(x(u),-13,u,51)+text(x(v),-13,v,51)))+
        (n>=lo&&n<=hi?l(x(n),62,x(n),79,berry,3)+l(x(n),110,x(n),127,berry,3):arrow(n<lo?52:300,90,n<lo?19:337,90,blood)))+
        rail(0,n,0,14,175,22,312),
        '读数 '+n+'，落入 '+m+' 栏。'+label(i,k,1)+' · 重叠区 '+a+'～'+z+'。',
        i===725?'记录精度范围重叠，不能只看中心值判断真实值不同。':i===650||i===727?'无色或包含 7 的范围都不足以单独锁定恰为中性，更不能单凭颜色断定恰好完全反应。':'两段记录均含端点，取下限中的较大值、上限中的较小值。'];
    });
  add(714,'','拖动所需质量，点击数据点切换到各点的余量。表中两个相邻温度能限定到多窄？',[C('纵轴',['表值','余量'])],(m,k)=>{
    return [plate()+graph(8,84,208,61,4)+by([36.6,37.3],(u,j)=>{
      const v=u-m,x=51+119*j,y=k?82-26*v:135-50*(u-36);
      return tap(1,1-k,bar(x-16,Math.min(y,k?82:136),32,Math.abs((k?82:136)-y),j?teal:blue)+spot(x,y,j?teal:blue)+text(x,y-11,fmt(k?v:u),55)+text(x,159,(40+j*20)+'℃',75));
    })+dash(11,k?82:135-50*(m-36),211,k?82:135-50*(m-36),blood)+panel(223,28,128,'每 100 g 水',m+' g')+
      tabs(1,k,['表值','余量'],116,220,132)+rail(0,m,36,38,181),
      '需 '+m+' g，'+(k?'余量':'表值')+'。'+(m<=36.6?'40℃ 已满足。':m>37.3?'60℃ 仍不足。':m===37.3?'首次满足在 60℃。':'首次满足严格介于 40℃ 与 60℃。'),
      '每 100 g 水可溶氯化钠分别为 36.6 g 和 37.3 g。假定这段连续递增，不把两点间的变化强行当成直线。'];
  });
  for(const [i,a,w,u] of [[631,0,3,'秒'],[654,1,2,'周'],[715,8,4,'秒'],[1015,8,2,'时']])
    add(i,'','点照片检查画面。拖动橙色标记改变首次出现帧，再遮住时标，区分先后顺序和实际时长。',[],(n,m,k)=>{
      const T=j=>a+(j-1)*w,X=j=>41+(j-1)*69,h=i===631||i===715;
      return [frame()+tag(180,22,(h?'气泡':'晶体')+' · 第 '+n+' 帧'+(n>=m?'已见':'未见'),198)+
        r(5,j=>tap(0,j+1,at(X(j+1),79,b(-31,-34,62,83,paper,7,n===j+1?teal:muted,n===j+1?3:1)+
          beaker(-21,-27,42,48,36,ice)+(j+1<m?'':r(3,l0=>h?d(-13+l0*12,12-10*(l0%2),5,paper,blue):at(-12+l0*10,13,b(-4,-4,8,8,teal,1),1,l0*21)))+
          text(0,41,k?'#'+(j+1):T(j+1)+u,54))))+
        l(X(m-1),145,X(m),145,ochre,5)+grip(X(m),145,1,69)+
        (k?'':r(5,j=>l(X(j+1),129,X(j+1),139,slate,2)))+tabs(2,k,labels(i,2),181),
        '第 '+n+' 帧'+(n>=m?'已见':'未见')+'，首次见于第 '+m+' 帧。'+(k?'缺时标，只知先后。':'出现时刻大于 '+T(m-1)+u+'，不晚于 '+T(m)+u+'。'),
        '本记录假设现象出现后持续可见，画面完整未漏记。首次拍到不等于恰好在拍照时发生。'];
    });
  for(const i of [712,1064])add(i,'','拖动吸水量，点放大区查看表面证据。把质量恢复到起点，检查两项记录能否同时成立。',[],(n,k)=>{
    const wet=n&&k===2;
    return [tissue(i)+beaker(23,52,140,87,wet?16+n*6:0,sea)+
      r(18,j=>at(37+(j%6)*21,131-12*Math.floor(j/6),b(-7,-5,14,11,sand,2,ochre),1,j*35))+
      r(n,j=>spot(31+23*j,80+j%2*7,blue))+tag(93,24,(20+n)+' g',118)+
      tap(1,(k+1)%3,lens(267,72,53,k===0?text(0,8,'?',52,navy,34):
        wet?d(0,0,48,ice)+r(22,j=>d(35*cos(j*121),31*sin(j*93),2,teal)):r(9,j=>block(j%3*21-21,Math.floor(j/3)*20-20,19,17,sand))))+
      chartRail(i,n,178,19,104)+tabs(1,k,['未查','无液相','有自身溶液'],178,132,225),
      '吸水 '+n+' g，'+label(i,k,1)+'。'+(wet?'支持潮解。':k===2?'两项记录冲突。':'不足以确定潮解。'),
      '原固体 20 g。质量增加可以支持吸水；判断潮解还需有吸水后形成自身溶液的证据。'];
  });
  const carbonGroup=(h,q=1)=>at(0,0,(h?by([0,120,240],(a,j)=>at(0,0,
      l(0,0,22,0,slate,3)+d(22,0,8,coral,berry)+(j?l(22,0,36,7,slate,2)+d(36,7,5,paper,navy):''),1,a)):
      l(-20,0,20,0,navy,4)+r(2,j=>d(j?20:-20,0,8,coral,berry)))+d(0,0,9,navy,slate),q);
  for(const i of [583,862])add(i,'','点第一个粒子比较溶解与形成碳酸，拖动总数，点放大区核对含碳粒子和碳原子。',[C('放大',['组成','只看碳'])],(n,k,h)=>{
    return [frame(ice)+beaker(14,13,186,137,122,sky)+
      r(n,j=>tap(1,1-k,at(39+45*(j%4),50+36*Math.floor(j/4),carbonGroup(!j&&k,.57))))+
      target(39,50,19)+tap(2,1-h,lens(279,72,55,h?d(0,0,17,navy):carbonGroup(k,1.15),blue))+
      text(272,149,h?'1 个碳原子':k?'H₂CO₃':'CO₂',136)+chartRail(i,n,179,19,105)+tabs(1,k,labels(i,1),179,136,220),
      (h?'只看碳 · ':'组成 · ')+'CO₂ '+(n-k)+' 个，H₂CO₃ '+k+' 个，共 '+n+' 个碳原子。',
      '计数模型只展示两种含碳粒子，不代表真实反应比例。溶解与生成新物质需要分别判断。'];
  });
  for(const [i,a,z] of [[582,1.3,1.7],[800,1.2,1.5],[861,3,2],[870,1.5,1.1]])
    add(i,'','分别拖动气样体积。点柱图切换总质量和每升质量，检查比较轻重时是否控制了体积。',[],(m,n,k)=>{
      const u=k?'g/L':'g';
      return [plate()+tap(2,1-k,by([a,z],(h,j)=>at(16,11+j*77,
        b(0,0,328,66,paper,6)+text(56,21,(j?'乙 ':'甲 ')+(j?n:m)+' L',91)+
        r(j?n:m,t=>b(9+11*t,32,9,21,j?teal:blue,3))+
        text(239,22,fmt((k?1:j?n:m)*h)+' '+u,119)+bar(124,31,(k?1:j?n:m)*h*199/(Math.max(a,z)*(k?1:9)),22,j?teal:blue)+
        ruler(124,55,199,k?3:9,k?1:3))))+twin(i,m,n),
        label(i,k,2)+' · 甲 '+m+' L，乙 '+n+' L。密度差 '+fmt(Math.abs(a-z))+' g/L，质量差 '+fmt(Math.abs(m*a-n*z))+' g。',
        '仅作同温同压的虚拟读表练习，不是真实气体密度表。质量除以体积求密度；溶解情况需另查资料。'];
    });
  for(const [i,A] of [[701,['Zn','Fe','H','Cu','Ag']],[895,['锌','铁','铜']],[1091,['Fe','Sn','Pb','H','Cu','Hg']]])
    add(i,'','拖动表内位置，点击另一个方格比较活动性顺序。切换计数口径，观察氢的位置。',[R('对比位置',1,A.length,A.length,'项')],(n,k,z)=>{
      const x=j=>10+(j-.5)*340/A.length,g=A.includes('H');
      return [frame()+arrow(26,38,326,38,teal,3)+text(54,22,'较强',90)+text(302,22,'较弱',90)+
        by(A,(u,j)=>tap(2,j+1,at(x(j+1),82,tag(0,0,u,310/A.length,u==='H'?ochre:j+1===n?blue:navy)+
          (k&&u==='H'?dash(-18,31,18,31,berry):k?d(0,30,5,jade):text(0,34,j+1,35)))))+
        grip(x(n),140,0,340/A.length)+target(x(z),81,20)+tabs(1,k,labels(i,1),177),
        '第 '+n+' 项 '+A[n-1]+' 与第 '+z+' 项 '+A[z-1]+(n===z?'相同。':n<z?'，前者在先。':'，后者在先。')+
          (k?'金属 '+(A.length-Number(g))+' 种。':'表内共 '+A.length+' 项。'),
        g?'H 是非金属参照，保留位置但不计入金属种数。':'只比较相对次序，间距不表示实际活动性差值。'];
    });
  for(const i of [909,1042])add(i,'','拖动凹液面最低处，点刻度切换分度值。放大镜中读数是对齐刻线还是介于两线之间？',[],(n,k)=>{
    const y=148-(n-10)*12,r0=1+k;
    return [frame()+b(92,15,86,149,paper,5,slate,2)+p('M94 '+(y-9)+'Q135 '+(y+9)+' 176 '+(y-9)+'V162H94Z',sea)+
      tap(1,1-k,r(5*r0+1,j=>at(87,148-24*j/r0,l(-12,0,26,0,slate,j%r0?1:2)+(j%r0?'':text(-36,5,10+2*j/r0,42)))))+
      dash(88,y,203,y,blood)+grip(135,y,0,-12,true)+
      lens(268,74,54,p('M-34 -10Q0 10 34 -10L29 30H-29Z',sea)+
        by(ary(5*r0+1,j=>10+2*j/r0).filter(j=>Math.abs(j-n)<2),(u)=>l(-32,25*(n-u),0,25*(n-u),navy,2))+dash(-41,0,42,0,blood))+
      tag(268,150,n+' mL',113)+tabs(1,k,labels(i,1),183),
      '分度值 '+2/r0+' mL，液面最低处 '+n+' mL，'+(!k&&n%2?'介于两线之间。':'落在刻线上。'),
      '量筒局部为 10～20 mL，分度值用相邻标值差除以间隔数。平视凹液面最低处。'];
  });

  for(const [i,A] of [[981,[7,8,7,13]],[1078,[19,21,20,81]]])
    add(i,'','拖动复核读数。点末项切换处理依据，对照原记录与汇总横线，核对分母。',[],(n,k)=>{
      const total=A[0]+A[1]+A[2]+[A[3],n,0][k],count=k===2?3:4,avg=total/count;
      return [plate()+graph(9,75,217,62,5)+by(A,(x,j)=>at(32+47*j,132,
        bar(-15,-x,16,x,slate)+text(-7,-x-6,x,39)+
        (j===3?tap(1,(k+1)%3,bar(1,-n,18,n,k===1?teal:muted)+(k===2?l(-24,-55,26,-17,blood,4):'')):'')+
        text(0,19,j===3?'末项':'#'+(j+1),48)))+dash(15,132-avg,216,132-avg,blood)+grip(211,132-n,0,-1,true)+
        panel(233,18,119,'纳入 '+count+' 项',total+' 格')+panel(233,85,119,'平均',fmt(avg,2)+' 格')+
        tabs(1,k,labels(i,1),181),
        '复核 '+n+' 格，'+label(i,k,1)+'。按 '+count+' 项合计 '+total+' 格，均值 '+fmt(avg,2)+'。',
        '深色为原始记录，浅色为复核值。只有具备订正或排除依据时才改动统计，仍应保留原始记录。'];
    });
  for(const [i,A,L] of [[681,'甲乙丙',[[0,2],[1,2]]],[971,'甲乙丙',[[0,1],[1,2]]],
    [973,'甲乙丙',[[0,1],[0,2]]],[1074,'WXYZ',[[1,2],[2,3],[0,1]]]]){
    const perm=xs=>xs.length<2?[xs]:xs.flatMap(x=>perm(xs.filter(v=>v!==x)).map(z=>[x,...z])),orders=perm([...A]);
    add(i,'','点一对标记比较先后，拖动证据数。点右下角切换所有可行的先后顺序，检查两者是否互换过。',[R('候选编号',1,A.length===4?12:3,1,'号')],(n,k,h)=>{
      const valid=orders.filter(P=>L.slice(0,n).every(([a,z])=>P.indexOf(A[a])<P.indexOf(A[z]))),j=(h-1)%valid.length,P=valid[j],a=A[k],z=A[(k+1)%A.length],
        D=new Set(valid.map(q=>q.indexOf(a)<q.indexOf(z))),x=u=>43+273*u/(A.length-1);
      return [frame()+by(L,([u,v],g)=>at(0,17+g*19,(g<n?arrow(x(P.indexOf(A[u]))+14,0,x(P.indexOf(A[v]))-14,0,teal):
          dash(x(P.indexOf(A[u]))+14*Math.sign(P.indexOf(A[v])-P.indexOf(A[u])),0,x(P.indexOf(A[v]))-14*Math.sign(P.indexOf(A[v])-P.indexOf(A[u])),0,muted))+
        text(x(P.indexOf(A[u])),4,A[u],28)+text(x(P.indexOf(A[v])),4,A[v],28)))+
        by(P,(u,g)=>tap(1,A.indexOf(u),at(x(g),86,pin(0,0,u,a===u?blue:z===u?plum:slate)+(a===u?target(0,0,16):''))))+
        tag(92,125,a+' 与 '+z+' · '+(D.size===2?'待定':D.has(true)?'前者先':'后者先'),145)+
        tap(2,h%(A.length===4?12:3)+1,tag(255,125,'候选 '+(j+1)+' / '+valid.length,140,jade))+
        rail(0,n,1,L.length,175,22,113)+rail(2,h,1,A.length===4?12:3,175,183,153),
        n+' 条证据，编号 '+h+' 显示 '+P.join(' → ')+'。'+a+' 与 '+z+'，'+(D.size===2?'目前先后待定。':D.has(true)?'前者在先。':'后者在先。'),
        '只保留满足全部已用约束的排列，共 '+valid.length+' 种。候选编号超出种数时循环。虚线为未加入的约束，不能据其决定次序。'];
    });
  }
  for(const [i,a,z,s] of [[744,30,80,'虚拟物性表'],[925,-210,-196,'常压下的氮'],[972,0,100,'约 101 kPa 的水']])
    add(i,'','拖动读数和误差棒末端。切换到粒子层，查看可能涉及几种状态。',[C('视图',['温标','粒子'])],(n,h,k)=>{
      const {min,max}=orig(i),x=v=>14+332*(v-min+8)/(max-min+16),zones=[[14,x(a)],[x(a),x(z)],[x(z),346]],lo=n-h,hi=n+h,
        phase=hi<a?0:lo>z?2:lo>a&&hi<z?1:-1;
      return [frame()+tag(180,19,s+' · '+n+' ± '+h+' ℃',210)+
        by(zones,([u,v],j)=>tap(2,1-k,at(u,54,b(0,0,v-u,55,[ice,mint,sand][j],2)+
          (k?r(9,t0=>d((v-u)*(.2+.3*(t0%3)+(j?.08*sin(12*t0):0)),(j===2?10:24)+Math.floor(t0/3)*(j===2?16:10)+(j?2*cos(t0*134):0),Math.max(1.8,Math.min(4,(v-u)/12)),[blue,teal,ochre][j])):
          text((v-u)/2,34,['固','液','气'][j],v-u)))))+
        text(x(a),48,fmt(a),62)+text(x(z),48,fmt(z),62)+dash(x(n),53,x(n),110)+grip(x(n),111,0,x(1)-x(0))+
        l(x(lo),144,x(hi),144,blood,5)+grip(x(hi),144,1,x(1)-x(0))+
        tabs(2,k,['温标','粒子'],178,17,141)+tag(257,178,phase<0?'触及或跨过分界':['固态区','液态区','气态区'][phase],166),
        (k?'粒子':'温标')+' · '+fmt(lo)+'～'+fmt(hi)+'℃。'+(phase<0?'触及或跨界，不能锁定单一状态。':'全段处在'+['固','液','气'][phase]+'态区。'),
        '同压、纯物质的平衡示意。左界熔点 '+fmt(a)+'℃，右界沸点 '+fmt(z)+'℃，到达界值需补充相变进度证据。'];
    });
  for(const [i,cap,T,u,note] of [[748,24,8,'mL','相同原料量和测量条件下可比较到达相同终值的时间；判断催化剂还需要其自身性质和质量的证据。'],
    [788,20,8,'g','同温同溶剂时，更快达到同一平衡终值不代表溶解度变大。'],[804,30,5,'g','同投入同产量时，提前完成不代表原料利用率提高。'],
    [1068,12,6,'g','同一个方程式给出数量关系，不能代替完成所需的时间记录。']])
    add(i,'','拖动时刻和蓝线拐点，比较相同时间的累计量。点右侧读数改看各自全程平均。',[],(n,m,k)=>{
      const a=h=>cap*Math.min(1,n/h),value=h=>k?cap/h:a(h),x=s=>27+s*18,y=h=>125-90*a(h)/cap;
      return [plate()+graph(11,76,212,61,10)+by([m,T],(h,j)=>{
        const q=j?ochre:blue;
        return poly([[27,125],[x(h),35],[207,35]],q,j?2:4,j?'6 5':'')+
          spot(x(n),y(h),q,j?4:7)+tap(2,1-k,at(230,18+70*j,
            panel(0,0,120,(j?'乙 ':'甲 ')+h+' min',fmt(value(h),2)+' '+u+(k?'/min':''),q)+
            bar(3,53,value(h)*114/(k?cap/2:cap),5,q)));
      })+l(x(n),18,x(n),151,slate,1.6)+grip(x(n),151,0,18)+grip(x(m),35,1,18)+tabs(2,k,labels(i,2),182),
        n+' min · 甲用 '+m+' min，乙用 '+T+' min。'+label(i,k,2)+'分别为 '+fmt(value(m),2)+'、'+fmt(value(T),2)+' '+u+(k?'/min。':'。'),
        note+' 折线为简化示例，两组终值都是 '+cap+' '+u+'。'];
    });
  add(749,'','改变等质量样本的大小。点击杯壁切换原含水量和析晶量，留意两份水量是否相同。',[],(n,k)=>{
    const w=n/1.2,v=n/1.5;
    return [frame()+by([w,v],(m,j)=>tap(1,1-k,at(55+178*j,0,
      beaker(0,39,87,102,m*.54,ice)+(k?r(9,t0=>at(14+t0%3*28,132-12*Math.floor(t0/3),
        b(-5,-5,10,10,tan,2,ochre),Math.sqrt(m*(j?.25:.1)/31),t0*31)):'')+
      tag(47,20,(j?'B ':'A ')+fmt(k?m*(j?.25:.1):m,2)+' g',134))))+
      rail(0,n,60,200,178,23,117)+tabs(1,k,labels(749,1),178,153,201),
      '每份 '+n+' g。'+label(749,k,1)+'各 '+fmt(k?w*.1:w,2)+'、'+fmt(k?v*.25:v,2)+' g。',
      '水量不变，A 每百克水溶解度由 20 降至 10，B 由 50 降至 25。充分达到新平衡。蓝柱表示水量，晶粒总面积示意析晶量。'];
  });
  add(1032,'','分别拖动两液面偏差。点击容器对照原记录和校正读数，观察净变化是否抵消。',[C('比较',['原始读数','校正后'],1)],(a,z,h)=>{
    const m=14-a,n=20-z;
    return [frame()+by([a,z],(u,j)=>at(14+j*173,0,
      tap(2,1-h,beaker(28,29,92,120,6*((j?20:14)-h*u),sea)+dash(24,149-6*(j?20:14),130,149-6*(j?20:14),blood))+
      tag(75,15,((j?20:14)-h*u).toFixed(1)+' mL',131)+
      rail(j,u,0,2,177,12,123))),
      '甲偏高 '+a+'，乙偏高 '+z+' mL。'+(h?'校正后净增加 '+(n-m).toFixed(1):'原始差 6.0')+' mL。',
      '校正量分别为 14.0 − 甲偏高量、20.0 − 乙偏高量。'+(a===z?'相同偏差在作差时抵消。':'偏差不等，作差后仍有影响。')];
  });
  add(1079,'','拖动两种活动的份数，点植株或排放区切换追踪方向，判断大气中碳的净变化。',[],(a,z,k)=>{
    return [frame(ice)+cloud(178,45,1.32)+text(178,49,'大气碳')+tap(2,1,leaflet(56,142,1.51,18)+leaflet(56,142,.61,-51))+
      tap(2,0,b(262,103,72,39,slate)+b(271,74,13,32,slate)+r(3,j=>d(280+j*11,62-j*7,5+j*2,muted)))+
      by([a,z],(u,j)=>at(0,0,(u?arrow(j?145:265,j?56:86,j?86:221,j?99:59,j?teal:ochre,2+u/2):'')+
        tag(j?132:225,132,u+' 份',76,j===k?jade:navy)+(j===k?target(j?76:279,j?92:73,14):'')))+twin(1079,a,z),
      '追踪'+label(1079,k,2)+' · '+a+' − '+z+' = '+fmt(a-z)+' 份。',
      '呼吸和燃烧向大气释放二氧化碳，光合固定碳并释放氧气。这里只记给定时段的大气碳收支。'];
  });
  for(const [i,desc,other] of [[764,'每批副产物','剩余排放'],[812,'废弃塑料','未收集'],[932,'氧气去向','乙路'],[1016,'材料返回','最终处置']])
    add(i,'','拖动第一支流和损失量。点总量图切换分流箭头和收支对照，检查是否超出来源。',[C('图示',['分流','合账'])],(n,m,k)=>{
      const {name,max,unit}=orig(i),rem=max-n-m;
      return [plate()+tap(2,1-k,tag(74,24,desc+' '+max+unit,136)+
        (k?b(16,57,171,24,paper,3)+bar(16,58,116*n/max,21,blue)+bar(16+116*n/max,58,116*m/max,21,ochre)+
          bar(16,105,116,21,teal)+dash(132,47,132,137,blood):
          by([n,m,Math.max(0,rem)],(v,j)=>v?arrow(38,91,172,25+j*56,[blue,ochre,teal][j],2+v*12/max):'')+d(38,91,16,navy))+
        by([n,m,rem],(v,j)=>tag(267,25+56*j,[name,'损失',other][j]+' '+(v<0?'超出 '+(-v):v)+unit,163,v<0?berry:[blue,ochre,jade][j])))+
        twin(i,n,m), (k?'合账':'分流')+' · '+name+' '+n+unit+'，损失 '+m+unit+'。'+(rem<0?'多记 '+(-rem)+unit+'。':other+' '+rem+unit+'。'),
        '把同批来源扣除已知支流和损失，再记剩余去向。若超出来源，应复核分类与重复记录，不能填负流量。'];
    });
  return labs;
})();
