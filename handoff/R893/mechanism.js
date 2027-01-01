// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const mechanism893Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,person,tree}=projectLabKit('mechanism893');
  const presets=[
    [C("干预",["无","源头减弱","加屏障","接收端保护"],1),C("显示屏",["关闭","监测"],1),C("缝隙",["封好","有缝"],0)],
    [C("干预",["无","源头减弱","加屏障","接收端保护"],2),C("显示屏",["关闭","监测"],1),C("缝隙",["封好","有缝"],0)],
    [C("干预",["无","源头减弱","加屏障","接收端保护"],0),C("显示屏",["关闭","监测"],1),C("缝隙",["封好","有缝"],0)],
    [C("干预",["无","源头减弱","加屏障","接收端保护"],3),C("显示屏",["关闭","监测"],1),C("缝隙",["封好","有缝"],0)],
    [R("甲读数",30,90,65,"dB"),R("乙读数",30,90,58,"dB"),C("测点",["相同","改变位置"],0)],
    [R("甲读数",30,90,65,"dB"),R("乙读数",30,90,48,"dB"),C("测点",["相同","改变位置"],0)],
    [R("甲读数",30,90,50,"dB"),R("乙读数",30,90,62,"dB"),C("测点",["相同","改变位置"],0)],
    [R("甲读数",30,90,65,"dB"),R("乙读数",30,90,45,"dB"),C("测点",["相同","改变位置"],0)],
    [R("左侧",0,10,6,"格"),R("右侧",0,10,6,"格"),R("两侧距离",1,4,2,"m")],
    [R("左侧",0,10,6,"格"),R("右侧",0,10,3,"格"),R("两侧距离",1,4,2,"m")],
    [C("接收任务",["正在欣赏","听讲"],0),R("传入强度",0,10,6,"格")],
    [C("接收任务",["正在欣赏","听写"],1),R("传入强度",0,10,6,"格")],
    [R("测点",1,6,5,"号"),C("色标",["甲图","乙图"],0)],
    [R("测点",1,6,2,"号"),C("色标",["甲图","乙图"],0)],
    [R("接收距离",1,5,2,"米")],
    [R("乙频率",20,600,300,"Hz"),R("乙振幅",1,5,2,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,440,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,322,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,300,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,436,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,400,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("乙频率",20,600,320,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],1)],
    [R("乙频率",20,600,200,"Hz"),R("乙振幅",1,5,4,"格"),C("乙波形",["平滑","含三次谐波","含二次谐波"],0)],
    [R("有效长度",10,50,25,"cm"),R("相位",0,360,90,"°",15)],
    [R("自由段",4,8,6,"格"),C("振幅",["小","大"],0)],
    [C("松紧",["较松","较紧"],0),R("幅度",1,4,2,"格")],
    [R("每秒来回",1,5,3,"次"),R("记录时长",1,3,2,"秒")],
    [R("信号位置",0,6,3,"格")],
    [C("空气路径",["有空气","真空"],0),C("其他通路",["无","固体","水"],1),R("观察相位",0,360,60,"°",15)],
    [C("空气路径",["有空气","真空"],1),C("其他通路",["无","固体","水"],0),R("观察相位",0,360,60,"°",15)],
    [C("空气路径",["有空气","真空"],0),C("其他通路",["无","固体","水"],0),R("观察相位",0,360,60,"°",15)],
    [R("空气多少",0,4,3,"档"),C("固体连接",["没有","接通"],0)],
    [C("接收端",["连上杯底","脱开"],0),R("振源强弱",0,4,2,"格")],
    [C("区域",["空气","真空"],1),C("波",["声波","电磁波"],0)],
    [R("相位",0,720,45,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,180,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,225,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,270,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,135,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,360,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("相位",0,720,90,"°",15),C("状态",["振动","静止"],0),R("振幅",0,4,3,"格")],
    [R("振动相位",0,360,70,"°",5),C("声源",["吉他","竖笛","鼓"],0)],
    [R("方位",1,8,2,"号"),C("布置",["等距","右侧更远"],0)],
    [R("时间帧",0,12,2,"帧"),C("标记",["中间一团","右侧一团"],0)],
    [R("往返用时",0.01,1,0.5,"s",0.01),R("传播进度",0,100,65,"%"),C("声速",["340 m/s","1500 m/s"],0)],
    [R("树干距离",2,5,3,"格"),R("声音已走",0,10,2,"格")],
    [R("摄氏温度",0,30,12,"℃"),C("两地相距",["340 米","680 米"],0)],
    [R("传播进度",0,8,1,"格"),R("探头距底",1,5,3,"百米")],
    [R("基频",100,500,220,"Hz",10),R("载频",500,1500,1000,"kHz",10)],
    [R("频率",300,900,600,"MHz",50)],
    [R("振动相位",0,360,0,"°",15)],
    [R("输入相位",0,360,90,"°",15),C("输入",["交变电流","断开"],0)],
    [R("振动相位",0,360,45,"°",15),C("机械连接",["连在一起","脱开"],0)],
    [R("运动分格",0,8,1,"格"),C("振膜",["来回","停在前端"],0)],
    [R("转过四分之几周",0,24,3,"个四分之一周")],
    [R("轴相对外壳转角",0,180,40,"°",10),R("画面转角",0,180,0,"°",15)],
    [R("轴转过的角度",0,360,45,"°")],
    [R("电机转过",0,4,1,"周",0.25),C("传动带",["接合","分开"],0)],
    [C("环节",["电能 → 转动","转动 → 带动小车"],0),R("本段主输出",0,100,76,"%")],
    [C("供电",["断开","接通"],1),C("磁铁",["近","远","移走"],0),R("观察时刻",0,6,2,"格")],
    [R("离平衡位置",-45,45,0,"°",5),C("初始状态",["已经转动","静止释放"],0)],
    [R("起始角",0,90,15,"°",5),R("起转阻力矩",1,10,4),C("磁场",["正常","较弱"],0),C("接触",["导通","断开"],0)],
    [C("上方电流",["向外","向里"],0),C("磁场",["向上","向下"],0),R("两力作用线间距",0,8,6,"格")],
    [C("上方箭头",["向右","向左"],0),C("标注左端",["N","S"],1)],
    [C("绕向",["原绕向","反绕"],0),C("电流接入",["原方向","反向"],0),C("纸面",["原位","半圈"],0)],
    [C("已知相对端",["N 极","S 极"],0),C("待测物",["左端 N","左端 S","软铁块"],2)],
    [R("线圈匝数",40,160,80,"匝",20),R("电流",0,1,0.5,"A",0.1)],
    [C("左端磁极",["N 极","S 极"],0),C("观察工具",["只看铁屑","加入磁针"],0)],
    [C("观察电流",["断开","向北","向南"],1),C("外来磁场",["已移走磁扣","磁扣不固定"],0)],
    [C("测点",["左侧","左上","正上","右上","右侧","正下"],2),C("左端磁极",["N","S"],0),C("磁感线",["显示","隐藏"],0)],
    [R("右车所受力",0.2,1,0.6,"N",0.2)],
    [C("比较组",["甲与乙","甲与丙","乙与丙"],1)],
    [R("甲的磁偏角",-15,15,3,"°"),R("乙的磁偏角",-15,15,-5,"°")],
    [C("磁体状态",["移走","左端 N","左端 S"],1)],
    [C("导线",["断电","通电"],1),C("线圈旁磁体",["静止","靠近","远离"],0)],
    [C("图例北向",["上","右","下","左"],1),C("红端指向",["上","右","下","左"],2)],
    [R("每侧画线条数",2,6,3,"条"),C("左端磁极",["N","S"],0)],
    [R("观察位置",-3,3,-3,"格"),C("极性标记",["遮住","揭开"],0)],
    [C("中环上表面",["N","S"],1),C("顶环上表面",["N","S"],0)],
    [C("器件",["条形磁体","通电螺线管"],0),C("场线出口",["左端","右端"],0)],
    [C("甲向右端",["N","S"],0),C("乙向左端",["N","S"],0),R("间距",1,6,3,"格")],
    [C("轮廓",["条形","蹄形","环形"],0),R("转角",-45,45,10,"°",5)],
    [C("对比",["乙","丙","丁"],0)],
    [R("观察窗位置",0,8,2,"格"),C("画法",["疏画","加密"],0)],
    [C("示意",["雌花","雄花"],1),C("检查",["雄蕊","雌蕊"],0)],
    [C("示意",["两性花","雄花","雌花"],0),C("检查",["雄蕊","雌蕊"],0)],
    [C("部位",["花药","花丝","柱头","花柱","子房","胚珠","花瓣"],1),C("子房",["外观","打开剖面"],1)],
    [C("部位",["花药","花丝","柱头","花柱","子房","胚珠","花瓣"],5),C("子房",["外观","打开剖面"],1)],
    [C("追踪",["子房","子房壁","胚珠","受精卵"],0),C("连线",["发育","组成"],0)],
    [C("追踪",["子房","子房壁","胚珠","受精卵"],1),C("连线",["发育","组成"],0)],
    [C("追踪",["子房","子房壁","胚珠","受精卵"],3),C("连线",["发育","组成"],0)],
    [C("结构",["果皮","种皮","胚"],0),C("查看",["成熟","追溯来源"],0)],
    [C("阶段",["花期","幼果","成熟果实"],2),C("追踪",["子房壁","胚珠","花瓣"],0)],
    [C("阶段",["花期","幼果","成熟果实"],0),C("追踪",["子房壁","胚珠","花瓣"],0)],
    [C("寻找",["果皮","种子"],0),R("里面有",1,6,4,"粒")],
    [R("阶段",0,5,1,"步")],
    [R("阶段",0,5,2,"步")],
    [R("阶段",0,5,3,"步")],
    [R("阶段",0,5,0,"步")],
    [R("记录",1,4,2,"步"),C("观察",["花粉位置","内部剖面"],1)],
    [R("记录",1,4,1,"步"),C("观察",["花粉位置","内部剖面"],1)],
    [C("落点",["左花","右花"],0),C("媒介",["风","昆虫"],0),R("进度",0,10,6,"格")],
    [C("落点",["左花","右花"],1),C("媒介",["风","昆虫"],0),R("进度",0,10,6,"格")],
    [C("记录",["靠近","接触花药","转移途中","接触柱头"],0),C("柱头位置",["同花","另一株同种花"],1),C("携粉证据",["未见","已见"],1)],
    [C("记录",["靠近","接触花药","转移途中","接触柱头"],3),C("柱头位置",["同花","另一株同种花"],0),C("携粉证据",["未见","已见"],1)],
    [C("籽粒",["菜豆","玉米"],0),C("定位",["外层","子叶","主要储藏","胚轴一带"],1)],
    [C("籽粒",["菜豆","玉米"],1),C("定位",["外层","子叶","主要储藏","胚轴一带"],0)],
    [C("籽粒",["菜豆","玉米"],1),C("定位",["外层","子叶","主要储藏","胚轴一带"],2)],
    [C("籽粒",["菜豆","玉米"],0),C("定位",["外层","子叶","主要储藏","胚轴一带"],2)],
    [C("籽粒",["菜豆","玉米"],0),C("定位",["外层","子叶","主要储藏","胚轴一带"],0)],
    [C("籽粒",["菜豆","玉米"],0),C("定位",["外层","子叶","主要储藏","胚轴一带"],3)],
    [C("剖面",["表面","打开","看外层"],0),C("比较对象",["包衣","去包衣"],0)],
    [C("剖面",["表面","打开","看外层"],1),C("比较对象",["天然","人工"],1)],
    [C("剖面",["表面","打开","看外层"],2),C("比较对象",["天然","人工"],1)],
    [C("样本",["松","番茄"],0),C("视图",["外形","看种子","取出后"],1)],
    [C("样本",["松","番茄"],1),C("视图",["外形","看种子","取出后"],2)],
    [C("样本",["松","番茄"],0),C("视图",["外形","看种子","取出后"],0)],
    [C("样本",["松","番茄"],1),C("视图",["外形","看种子","取出后"],1)],
    [C("层级",["叶背","囊群","孢子囊","孢子"],1)],
    [C("发育结果",["叶芽","花芽","混合芽"],2),C("着生处",["顶端","侧面"],0),R("阶段",0,2,1,"步")],
    [C("发育结果",["叶芽","花芽","混合芽"],1),C("着生处",["顶端","侧面"],0),R("阶段",0,2,1,"步")],
    [R("阶段",0,4,4,"步"),C("追踪",["胚根","胚芽","子叶"],1)],
    [R("阶段",0,4,1,"步"),C("追踪",["胚根","胚芽","子叶"],2)],
    [R("记录",1,4,2,"次"),C("来源",["种子","块茎芽眼"],0),C("观察",["只看上方","完整记录"],1)],
    [R("记录",1,4,2,"次"),C("来源",["种子","块茎芽眼"],1),C("观察",["只看上方","完整记录"],1)],
    [C("阶段",["种子","根先伸出","幼芽伸长","展开幼叶"],1),C("光来自",["上方","左侧","右侧"],1),C("初态",["朝向一","朝向二"],0)],
    [C("阶段",["种子","根先伸出","幼芽伸长","展开幼叶"],3),C("光来自",["上方","左侧","右侧"],1),C("初态",["朝向一","朝向二"],0)],
    [C("阶段",["种子","根先伸出","幼芽伸长","展开幼叶"],2),C("光来自",["上方","左侧","右侧"],1),C("初态",["朝向一","朝向二"],0)],
    [C("观察处",["叶缘","主脉"],0),C("标记",["上表皮","叶肉","叶脉","下表皮"],1)],
    [C("观察处",["叶缘","主脉"],1),C("标记",["上表皮","叶肉","叶脉","下表皮"],1)],
    [C("视图",["网状脉","平行脉"],0)],
    [C("观察",["叶片","叶柄","叶脉"],0),R("观察高度",0,5,3,"格")],
    [C("观察",["叶片","叶柄","叶脉"],2),R("观察高度",0,5,3,"格")],
    [C("观察",["叶片","叶柄","叶脉"],1),R("观察高度",0,5,3,"格")],
    [R("开度示意",0,4,2),C("窗口",["单个气孔","等面积计数","扩大计数区"],0),C("样本",["叶片甲","叶片乙"],0)],
    [R("开度示意",0,4,2),C("窗口",["单个气孔","等面积计数","扩大计数区"],2),C("样本",["叶片甲","叶片乙"],0)],
    [R("开度示意",0,4,0),C("窗口",["单个气孔","等面积计数","扩大计数区"],0),C("样本",["叶片甲","叶片乙"],0)],
    [R("上层横移",0,100,45,"格",5)],
    [C("视图",["重叠","错开"],0)],
    [R("追踪",0,4,4,"站"),C("路线",["水分","增加水面","有机物"],0)],
    [R("追踪",0,4,4,"站"),C("路线",["水分","增加水面","有机物"],1)],
    [R("右图旋转",0,360,180,"°",15),C("标记",["叶尖","叶缘","靠近叶柄"],2)],
    [R("右图旋转",0,360,90,"°",15),C("标记",["叶尖","叶缘","靠近叶柄"],2)],
    [C("区域",["根冠","分生区","伸长区","成熟区"],1),C("放大图",["带根毛","隐藏根毛"],0)],
    [C("区域",["根冠","分生区","伸长区","成熟区"],2),C("放大图",["带根毛","隐藏根毛"],0)],
    [R("电子",4,8,6,"个"),R("中子",6,8,6,"个")],
    [R("电子",4,8,6,"个"),R("中子",6,8,8,"个")],
    [R("电子",4,8,5,"个"),R("中子",6,8,6,"个")],
    [R("电子",4,8,6,"个"),R("中子",6,8,7,"个")],
    [C("乙核",["6p 7n","7p 7n","6p 8n"],1)],
    [C("核子数",["23","19"],0),R("质子数",8,12,11)],
    [C("家族",["氢","碳"],0),R("比最轻示例多",0,2,1,"个中子")],
    [R("移出电子",0,2,0)],
    [C("层次",["原子结构","元素归类"],0),C("原子",["碳","氧"],0)],
    [C("核电荷",["+12","+9"],1),R("电子数",8,12,8)],
    [C("比较对象",["氧","碳"],1),R("乙多出的中子",0,2,2)],
    [C("质子数",["12","17"],0),R("电子数",10,18,10)],
    [C("元素",["钠","氯"],1),C("阶段",["原子","离子"],0)],
    [R("丙的质子数",6,8,6)],
    [C("原子",["钠失去 1 个","氯得到 1 个"],0),C("记录",["之前","之后"],0)],
    [C("图卡",["氧","镁"],0),C("观察",["原子核","最外层","核外合计"],1)],
    [C("原子",["钠","镁"],0),R("移出电子",0,2,0)],
    [R("甲失去",1,6,1,"个"),R("乙得到",1,6,2,"个")],
    [C("离子",["Na⁺","Ca²⁺"],0),R("粒子数",1,6,3)],
    [C("范围",["整图 A²⁺、B⁻","局部 Q⁺、R⁻"],0),R("框内负离子",1,5,4)],
    [C("卡片",["氖","铁","氮气","氧气"],0)],
    [R("图中组数",1,7,4)],
    [C("组成",["O₂","O₃"],0)],
    [R("图中组数",1,5,1),C("组的类型",["CO","CO₂"],0)],
    [R("图中组数",1,6,2)],
    [R("图中组数",1,8,5)],
    [R("图中组数",1,9,6),C("组的类型",["O₂","H₂"],0)],
    [R("图中组数",1,5,2),C("组的类型",["H","H₂","O₂"],0)],
    [R("氧原子",2,16,6,"个"),C("分子",["CO","CO₂"],0)],
    [C("图样",["两组 XY","XX 与 YY","交换配色"],0)],
    [C("式子",["Fe","He","O₂","H₂","N₂"],0),R("单元数",1,6,1,"份")],
    [C("式卡",["X₂Y","P₂Q₃"],0),C("层次",["宏观","微观"],0),C("关心",["种类","数量"],0)],
    [R("计数份数",1,5,2,"组")],
    [R("计数份数",1,4,3,"个分子")],
    [R("计数份数",1,6,4,"组")],
    [R("计数份数",1,5,3,"个分子")],
    [R("计数份数",1,5,3,"组")],
    [C("化学式",["Ca(OH)₂","Al₂(SO₄)₃"],0),C("展开",["整体","拆组"],1)],
    [C("组成",["H₂O₂","CO","CO₂"],0),C("读数",["原子个数","质量贡献"],1)],
    [C("组成",["H₂O","CO₂"],0),C("读数",["原子个数","质量贡献"],1)],
    [C("糖",["葡萄糖","蔗糖"],0),C("尺度",["个数","相对质量"],0)],
    [C("卡片",["Co","CO","NaCl"],0)],
    [C("卡片",["NaCl","Co","CO"],0)],
    [C("式子",["Co","CO","NaCl","CH₃COOH"],0),R("读到",1,7,2,"格")]
  ];
  const routes={
    50: ["physics.classify-noise-controls-by-whether-they-act-at-the-source-path-or-listener","把降噪措施按作用在声源、路径或受声处逐项分类", 0],
    155: ["physics.eight-upper-sound-distinguish-a-noise-display-from-an-intervention-that-reduces-the-noise","把记录噪声的设备和真正改变声音的措施分开", 1],
    216: ["physics.isolate-an-air-gap-in-a-model-by-sealing-it-without-changing-the-wall-material","在隔音模型中用封缝对照检查漏声路径", 1],
    277: ["physics.jiaoke8-upper-quiet","把减噪办法放回声音传播的不同环节", 0],
    362: ["physics.model-sound-requirement","把隔音需要写成能检验的模型目标", 1],
    503: ["physics.sk8u-meter-sign","区分记录噪声的设备和减少声音的措施", 2],
    506: ["physics.sk8u-noise-context","区分噪声来源和它对听者活动的影响", 0],
    543: ["physics.sk8u-train-noise","按车外和车内区分列车降噪材料的作用", 1],
    888: ["physics.r835.022","在声源、传播途径和接收处减弱噪声", 1],
    2925: ["science.noise-harm-and-control","从声源传播和人耳三处选择噪声控制办法", 0],
    2926: ["science.noise-source-path-listener-action","按声源、传播路径和接收者选择减噪做法", 1],
    2974: ["science.protect-sense-organ-from-observed-risk","按感觉器官和具体情境选择保护办法", 3],
    83: ["physics.compare-sound-level-readings-with-the-same-distance-settings-and-background","保持位置、运行状态与背景一致再比较分贝变化", 4],
    258: ["physics.jiaoke8-upper-levels","按分贝读数比较声音强弱等级", 5],
    474: ["physics.sk8u-decibel-row","读声音强弱表时核对数值单位", 6],
    2812: ["science.insulation-sound-box-controlled","用同一声源比较盒壁材料对传出声音的影响", 7],
    89: ["physics.compare-two-channel-records-before-inferring-a-perceived-sound-direction","核对双声道相同摆位下的左右强弱来读方向线索", 8],
    158: ["physics.eight-upper-sound-separate-source-amplitude-from-listener-distance","同时查声源振幅和接收距离，解释响度差异", 9],
    157: ["physics.eight-upper-sound-keep-waveform-regularity-apart-from-disturbance-in-an-environment","分别用波形和使用场景判断噪声的两种意思", 10],
    266: ["physics.jiaoke8-upper-noise","从听者任务判断声音是否形成干扰", 11],
    296: ["physics.jiaoke8-upper-soundmap","区分声源定位资料和隔音效果资料", 12],
    462: ["physics.sk8u-campus-noise-map","把校园声音记录标在同一张平面图上", 13],
    3597: ["science.r882.058","理想点声源的声强随距离的平方反比变化", 14],
    156: ["physics.eight-upper-sound-interpret-high-and-low-language-using-the-physical-quantity-in-context","从语境辨认高低指音调还是响度", 15],
    269: ["physics.jiaoke8-upper-octave","由同唱名的频率辨别是否同高", 16],
    303: ["physics.jiaoke8-upper-strings","用频率记录评价四弦琴的调音结果", 17],
    327: ["physics.keep-the-bell-fixed-when-comparing-the-pitches-of-two-recorded-notes","在同一件编钟的两条记录中分清敲击位置和所得音高", 18],
    535: ["physics.sk8u-standard-tone","按标准音比较琴弦频率的偏差", 19],
    2687: ["science.compare-sound-records-on-common-scales","用同标度振动记录判音调并检验降噪", 20],
    2950: ["science.pitch-and-loudness-change","区分声音的强弱和高低并联系振幅与振动快慢", 21],
    3097: ["science.sound-loudness-amplitude","从相同声源比较振幅与响度", 22],
    270: ["physics.jiaoke8-upper-pipes","按空气柱长度预测排箫音调", 23],
    271: ["physics.jiaoke8-upper-pitch","用橡皮筋比较音调时控制其余条件", 23],
    2608: ["science.air-column-length-low-volume-pitch","用同类管子的声响比较空气柱长度和音调", 23],
    2951: ["science.pitch-design-vibrating-length","在同一发声条带上改变自由振动长度来比较音调", 24],
    3421: ["science.r864.048","同一根弦的松紧能改变振动快慢和音高", 25],
    3487: ["science.r879.036","频率要数每秒完整振动了几次", 26],
    3488: ["science.r879.037","人听不见的振动可能太慢或太快", 27],
    159: ["physics.eight-upper-sound-separate-two-parallel-paths-before-discarding-a-medium","先查还开着哪条传声路径，再解释接收记录", 28],
    261: ["physics.jiaoke8-upper-medium","从纸杯电话辨别传声介质", 28],
    315: ["physics.jiaoke8-upper-vacuum","检查用声波测距的前提", 29],
    471: ["physics.sk8u-cup-phone","在纸杯电话图中标明振动的接收端", 28],
    502: ["physics.sk8u-medium-model","从钟罩里声音变弱区分观察和推论", 30],
    516: ["physics.sk8u-recorded-voice","分开现场听自己说话与收听录音的传声路径", 30],
    533: ["physics.sk8u-sound-path","按衣架与棉线图辨认传声路径", 28],
    558: ["physics.sound-medium","判断哪些情形需要传声介质", 28],
    3098: ["science.sound-needs-medium-to-travel","用抽气和固体液体实验说明声音传播需要物质", 29],
    3113: ["science.string-telephone-taut-path","通过拉紧、松弛和接触的对照判断棉线怎样传声", 28],
    3486: ["science.r879.035","声音越过一段空间需要有传声的物质", 31],
    3570: ["science.r882.027","线电话要把绳上的振动传给另一只杯子的底", 32],
    684: ["physics.suke9-lower-air","区分声音和电磁波对介质的要求", 33],
    298: ["physics.jiaoke8-upper-sources","由校园里的声响追问谁在振动", 34],
    317: ["physics.jiaoke8-upper-voices","由演奏动作辨认直接发声的部分", 35],
    489: ["physics.sk8u-glass-sound","从杯口发声现象分开原因与声音特点", 36],
    499: ["physics.sk8u-listening","分开声音来自哪里和声音有什么特点", 37],
    561: ["physics.sound-vibration","用振动解释发声", 38],
    723: ["physics.suke9-lower-reciprocate","从分时状态图识别往复运动", 39],
    2708: ["science.damped-vibration-source-localization","用单一阻尼对照辨认复合装置中主要发声部位", 38],
    3099: ["science.sound-produced-by-vibration","用转化法观察振动并说明声音由振动产生", 40],
    2810: ["science.instrument-types-and-vibration-source","按发声方式给乐器分类并找出发声的振动部分", 41],
    3100: ["science.sound-spreading-around-source","用多个位置或传感器检验声源可向不止一个方向传播", 42],
    3522: ["science.r879.071","声波向前传播，空气微团在原位附近往复", 43],
    560: ["physics.sound-reflection-delay","用回声往返时间估算距离", 44],
    3467: ["science.r879.016","有些蝙蝠靠返回的声音辨认前方物体", 45],
    3523: ["science.r879.072","空气温度会改变声速估计", 46],
    3524: ["science.r879.073","声呐回波走过的是往返距离", 47],
    687: ["physics.suke9-lower-carrier","辨别广播传输频率和节目音调", 48],
    869: ["physics.use-vacuum-wave-speed-to-relate-frequency-and-wavelength","在真空中用相同波速对应电磁波的频率和波长", 49],
    716: ["physics.suke9-lower-mic","追踪动圈话筒的声音输入与电信号输出", 50],
    736: ["physics.suke9-lower-speaker","追踪扬声器从电信号到振动的过程", 51],
    842: ["physics.trace-diaphragm-and-coil-motion-to-the-electrical-signal-in-a-dynamic-microphone","沿膜片和线圈的运动解释动圈式话筒如何产生电信号", 52],
    3499: ["science.r879.048","扬声器把电信号变成膜的往复运动", 53],
    706: ["physics.suke9-lower-generator","按线圈连续位置辨认发电机的周期变化", 54],
    115: ["physics.distinguish-a-rotating-component-from-a-fixed-frame-of-reference","以外壳为参照辨认电动机的转动部分和固定部分", 55],
    3582: ["science.r882.041","发电机的转子和定子，要看相对外壳谁在转", 56],
    717: ["physics.suke9-lower-mini-motor","从玩具车的运动判断电动机功能", 57],
    3247: ["science.r835.100","电动机的转动、发热和声音", 58],
    2917: ["science.motor-structure-and-speed","从电动机结构研究通电线圈转动和转速", 59],
    740: ["physics.suke9-lower-turning","线圈在平衡位置为何还能继续转动", 60],
    110: ["physics.diagnose-coil-motor-starting-by-separating-contact-balance-and-field","用分项试验排查低压线圈电机模型不能起转", 61],
    376: ["physics.predict-a-current-carrying-conductors-force-direction-after-field-or-current-reversal","比较单独反转电流或磁场时通电导体受力如何变", 62],
    32: ["physics.check-a-solenoid-pole-claim-with-an-external-field-arrow","用外部磁场箭头反查线圈端点标注", 63],
    109: ["physics.determine-solenoid-poles-from-current-circulation-not-drawing-orientation","沿线圈的实际电流绕行确定螺线管两端磁极", 64],
    129: ["physics.distinguish-magnetic-attraction-from-a-pole-identification","用排斥现象识别磁极并限制吸引证据", 65],
    162: ["physics.electromagnet-current-effect","判断电磁铁中哪些变化影响吸引", 66],
    173: ["physics.filings-pattern-limit","从铁屑排列辨认磁场分布与方向证据", 67],
    217: ["physics.isolate-current-caused-compass-deflection-with-off-and-reversed-controls","用断电与反向对照验证电流产生磁场", 68],
    341: ["physics.map-a-magnetic-field-with-a-compass-and-distinguish-a-diagram-from-physical-lines","用多点小磁针读局部磁场方向并检验磁感线示意", 69],
    351: ["physics.match-paired-forces-without-touching","用两辆磁性小车的图分辨隔空相互作用", 70],
    688: ["physics.suke9-lower-coil-data","从电磁铁资料中筛选匝数对照组", 71],
    697: ["physics.suke9-lower-declination","把磁针方向与地理南北方向比较", 72],
    703: ["physics.suke9-lower-field-evidence","用小磁针的偏转认识看不见的磁场", 73],
    711: ["physics.suke9-lower-induction-question","区分电流的磁效应和电磁感应问题", 74],
    713: ["physics.suke9-lower-local-arrow","在同一点用磁针北极标出磁场方向", 75],
    718: ["physics.suke9-lower-model","区分磁感线模型与磁场本身", 76],
    722: ["physics.suke9-lower-pole","从条形磁体两端辨认磁极", 77],
    730: ["physics.suke9-lower-ring","按相邻磁极推断环形磁体排列", 78],
    734: ["physics.suke9-lower-solenoid","把通电螺线管外部磁场与条形磁体类比", 79],
    2887: ["science.magnet-poles-test","用反复试验判断磁极关系", 80],
    2888: ["science.magnet-shapes-identify-before-testing","给条形、蹄形和环形磁铁配上形状标签", 81],
    3440: ["science.r864.071","电磁铁对照表里，改变一项才容易解释差别", 82],
    3603: ["science.r882.064","比较磁感线疏密要使用同一套绘图规则", 83],
    1891: ["biology.flower-fruit-forecast","从南瓜花的子房判断哪朵具有结果基础", 84],
    1893: ["biology.flower-sex-structure","按雄蕊和雌蕊判断花的组成", 85],
    2144: ["biology.north-r358-flower-parts","核对花的结构图中雄蕊与雌蕊各自的标注", 86],
    2153: ["biology.north-r358-inside-flower","在雌蕊内部图中区分外部标记与内部位置", 87],
    2166: ["biology.north-r358-model-feedback","用图示作品说明花与果实的发育关系", 88],
    2193: ["biology.north-r358-seed-and-wall","从子房壁和胚珠分别追踪果皮与种子的来源", 89],
    2228: ["biology.ovary-ovule-embryo-fate","用花与果实的连续图追踪子房、胚珠和受精卵", 90],
    2602: ["biology.r851.019","区分果皮、种皮与胚的来源", 91],
    2767: ["science.flower-and-fruit-structure","解剖花和果实并判断果实依据", 92],
    2835: ["science.junior-flower-to-fruit","从花的标记部位追踪果皮、种子与胚", 93],
    3228: ["science.r835.070","果实外面的果皮和里面的种子", 94],
    2177: ["biology.north-r358-pollen-arrival","按花粉到达的位置读懂传粉记录", 95],
    2178: ["biology.north-r358-pollination-order","在开花植物发育排序中确定传粉与种子形成的先后", 96],
    2333: ["biology.pollination-distinguished-from-fertilization","区分花粉到达柱头与生殖细胞结合", 97],
    2404: ["biology.separate-pollination-from-feeding-in-an-indirect-chain","把传粉作用和摄食关系分开追踪", 98],
    2585: ["biology.r835.012","花粉管与种子植物的陆地适应", 99],
    2586: ["biology.r835.014","传粉与受精的先后关系", 100],
    2596: ["biology.r843.001","自花传粉与异花传粉", 101],
    3209: ["science.r835.032","自花传粉与异花传粉", 102],
    2768: ["science.flower-visitor-pollen-route","观察访花动物怎样在花之间携带花粉", 103],
    2849: ["science.junior-pollination-path","从花粉起点与落点辨认传粉类型", 104],
    1823: ["biology.count-cotyledons-in-the-embryo-without-counting-endosperm","从胚中数子叶，区别子叶与胚乳", 105],
    1849: ["biology.distinguish-one-grain-count-from-the-whole-fruit-and-seed-relationship","根据果皮与种皮记录区分粮食颗粒的俗称和结构名称", 106],
    2136: ["biology.north-r358-cotyledons","查子叶数时不把胚乳另算一片", 107],
    2185: ["biology.north-r358-reserve-groups","按贮存成分和结构名称整理种子卡", 108],
    2194: ["biology.north-r358-seed-drawings","用菜豆种子图的内外位置区分种皮与子叶", 109],
    2237: ["biology.pep7u-cotyledon-shared-reserves","区别菜豆种子中的保护与储藏结构", 105],
    2379: ["biology.seed-coat-embryo-stored-food","从种子剖面追踪保护、幼体和营养储存", 110],
    1986: ["biology.jishao-eight-upper-seed-coat","辨别种子本身的种皮和额外包衣", 111],
    2169: ["biology.north-r358-name-versus-embryo","从“人工种子”读出名称与功能的联系", 112],
    2380: ["biology.seed-model-and-natural","比较人工种子示意与天然种子的对应部分", 113],
    1615: ["biology.angiosperm-gymnosperm-seed-cover","以果实包被关系区分裸子植物和被子植物", 114],
    1791: ["biology.classify-a-seed-from-the-fruit-boundary-before-opening-rather-than-its-later-exposure","按果实打开前的包被关系判断种子是否裸露", 115],
    2064: ["biology.keep-a-cone-scale-and-the-seed-labels-on-different-drawing-levels","读球果图时查清鳞片与种子标签对应哪一层", 114],
    2068: ["biology.keep-pine-leaf-shape-water-loss-and-seed-identity-as-separate-evidence","分别给针形叶与种子类群填写对应证据", 116],
    2272: ["biology.pep7u-seed-covered-evidence","依据种子外是否有果皮判断植物类别", 117],
    1843: ["biology.distinguish-fern-sorus-sporangium-and-spore-in-a-leaf-image","区分蕨叶背的孢子囊群、孢子囊和孢子", 118],
    1792: ["biology.classify-buds-by-observed-fate-separately-from-shoot-position","按萌发后的器官区分叶芽、花芽和混合芽", 119],
    1965: ["biology.jishao-eight-upper-bud-criteria","让枝条上一枚芽同时拥有位置和发育两种标签", 119],
    1977: ["biology.jishao-eight-upper-mixed-bud","根据同一枚芽后来的记录辨别混合芽", 119],
    2143: ["biology.north-r358-flower-bud","从花芽、花蕾到开花读成熟阶段", 120],
    2160: ["biology.north-r358-life-sequence","把开花植物的生活史事件排回时间线", 121],
    2175: ["biology.north-r358-panels-dated","按日期核对四格萌发绘图的顺序", 122],
    3221: ["science.r835.057","新芽长成了什么", 123],
    3246: ["science.r835.098","块茎上的芽与种子萌发", 124],
    2833: ["science.junior-evaluate-seed-germination","用时序与对照解释种子萌发的条件", 125],
    3038: ["science.seed-orientation-root-downward","用不同种子朝向的记录检验幼根生长方向", 125],
    3039: ["science.seed-structure-and-germination-parts","解剖种子并追踪各部分长成幼苗的哪部分", 125],
    3040: ["science.seedling-bend-light-direction-control","用只改变来光方向的对照判断幼苗生长方向变化", 126],
    3210: ["science.r835.033","胚根、胚芽与幼苗", 127],
    2091: ["biology.match-a-local-leaf-cross-section-window-to-the-whole-leaf","用叶片全图确定局部横切视野能说明什么", 128],
    2158: ["biology.north-r358-leaf-slice","以叶片两侧的表皮定位叶肉", 129],
    2351: ["biology.read-leaf-venation-from-the-pattern-of-connected-veins","从叶脉线条的走向和连接辨认网状脉与平行脉", 130],
    2797: ["science.identify-common-leaf-parts-across-samples","辨认叶片、叶柄和叶脉并归纳样本共同点", 131],
    2963: ["science.plants-leaf-feature-not-rank","按叶边、叶脉和叶柄记录同一叶片的可见特点", 132],
    3220: ["science.r835.054","顺着叶柄找叶片", 133],
    1925: ["biology.guard-cells-stoma-opening","根据保卫细胞形态判读气孔开闭与交换", 134],
    2201: ["biology.north-r358-stomata-density","把气孔总数换成同样面积中的数目", 135],
    2588: ["biology.r835.016","气孔开闭与水分散失", 136],
    2314: ["biology.photosynthesis-canopy-light-tradeoff","用分层叶片证据判断光照怎样影响作物光合作用", 137],
    2156: ["biology.north-r358-leaf-arrangement","把叶片怎样排列和有什么意义分成两句", 138],
    2256: ["biology.pep7u-leaf-spacing-inference","分辨叶片排列的描述与意义解释", 138],
    2554: ["biology.transpiration-upward-flow-and-cooling","用叶面数据解释蒸腾与水运输、降温的联系", 139],
    2209: ["biology.north-r358-vapor-source","按水汽从哪里出来区分蒸腾和蒸发", 140],
    2075: ["biology.leaf-zone-correspondence","在前后图中找回同一叶片的对应区域", 141],
    2192: ["biology.north-r358-same-leaf","在前后两幅叶片图中认准同一区域", 142],
    1983: ["biology.jishao-eight-upper-root-zones","从根尖资料中分清分生区和伸长区的贡献", 143],
    2189: ["biology.north-r358-root-tip-map","区分根尖这个区域和它内部的分区", 143],
    2371: ["biology.root-tip-cell-regions-and-growth","结合根尖各区的结构解释根怎样加长", 144],
    116: ["physics.distinguish-an-atomic-model-from-a-charge-transfer-sketch","用两张模型图区分原子的核外电子和摩擦时实际转移的粒子", 145],
    268: ["physics.jiaoke8-upper-nucleus","从结构图辨清原子核与核外电子", 146],
    600: ["physics.suke8-lower-electrons","按电子转移方向判断摩擦后的带电情况", 147],
    632: ["physics.suke8-lower-nucleon","从示意图数清质子和中子", 148],
    2673: ["science.compare-atomic-models-with-observations","根据观测结果检验原子模型", 148],
    3047: ["science.separate-nuclear-identity-and-electrons","用原子结构图核对电荷和元素身份", 145],
    904: ["chemistry.atomic-number-protons","用质子数识别元素", 149],
    974: ["chemistry.beijing-nine-upper-nuclear-count","由核内粒子总数和质子数求中子数", 150],
    978: ["chemistry.beijing-nine-upper-proton-identity","根据质子数和中子数辨认同种元素的不同原子", 151],
    1163: ["chemistry.compute-protons-neutrons-and-electrons-with-charge-consistent-particle-models","用核内计数和电荷补全原子结构图", 152],
    1249: ["chemistry.hujiao-nine-upper-folio-108","整理元素与原子的两层知识图", 153],
    1408: ["chemistry.hujiao-nine-upper-folio-87","从电荷平衡读中性原子", 154],
    1409: ["chemistry.hujiao-nine-upper-folio-88","由核内粒子总数还原中子数", 155],
    1412: ["chemistry.hujiao-nine-upper-folio-90","依据得失电子判断离子电荷", 156],
    1413: ["chemistry.hujiao-nine-upper-folio-91","对照电子层数值计算得失电子数", 157],
    1415: ["chemistry.hujiao-nine-upper-folio-93","用质子数给原子归类", 158],
    1438: ["chemistry.ion-charge-electrons","根据得失电子判断离子电荷", 159],
    1493: ["chemistry.read-electron-shell-populations-without-counting-the-nucleus","读电子层图时分开核内标数和各层电子数", 160],
    1582: ["chemistry.use-shell-diagrams-to-predict-which-electrons-change-when-an-ion-forms","用核外电子层示意解释简单离子形成", 161],
    968: ["chemistry.beijing-nine-upper-ion-pair","检查电子转移图中的得失总数", 162],
    1498: ["chemistry.read-ion-count-and-per-ion-charge-separately","分开读取离子符号前的个数和右上角的电荷", 163],
    1512: ["chemistry.reconcile-total-charge-only-for-a-complete-particle-panel","先核图的覆盖范围，再用有符号的离子计数复核净电荷", 164],
    902: ["chemistry.apply-elemental-substance-writing-conventions-to-mixed-cards","核对单质的化学式应写元素符号还是分子下标", 165],
    930: ["chemistry.beijing-nine-upper-bj-line","对照直线形模型辨认二氧化碳的原子排列", 166],
    971: ["chemistry.beijing-nine-upper-molecular-scope","用不同的分子组合解释同类原子的不同物质", 167],
    979: ["chemistry.beijing-nine-upper-ratio-law","用相同元素组成的不同物质检验原子比", 168],
    1111: ["chemistry.chemical-symbol-index","区分化学式下标和前面的系数", 169],
    1350: ["chemistry.hujiao-nine-upper-folio-28","从物质符号分别读取种类和个数", 170],
    1404: ["chemistry.hujiao-nine-upper-folio-83","按独立粒子组辨认分子数", 171],
    1421: ["chemistry.hujiao-nine-upper-folio-99","读清符号前数字与右下角数字", 172],
    933: ["chemistry.beijing-nine-upper-bj-oxides","按分子中氧原子数区分两种碳氧化物", 173],
    1497: ["chemistry.read-how-model-particles-are-grouped-when-atom-inventories-match","区分模型中的原子总数、分子种类和物质类别", 174],
    1591: ["chemistry.r835.004","单质化学式的书写", 175],
    1473: ["chemistry.pair-four-kinds-of-formula-statements-with-their-level-and-count-type","给化学式说明分别标宏观、微观、定性与定量", 176],
    1009: ["chemistry.beijing9-lower-coefficient","核对碳酸氢钠式中系数与角标", 177],
    1032: ["chemistry.beijing9-lower-indigo-formula","从靛蓝分子式辨认元素与原子数", 178],
    1035: ["chemistry.beijing9-lower-iron-index","追踪氧化铁化学式中的原子数", 179],
    1265: ["chemistry.hujiao-nine-upper-folio-128","用符号式数清铁原子个数", 177],
    1277: ["chemistry.hujiao-nine-upper-folio-139","从有机物式子统计元素和原子", 180],
    1374: ["chemistry.hujiao-nine-upper-folio-54","用化学式核对含氧原料的元素组成", 181],
    963: ["chemistry.beijing-nine-upper-group-index","用括号保护完整原子团的计数", 182],
    1096: ["chemistry.calculate-relative-formula-mass-by-counting-atoms-and-keeping-coefficients-out","从化学式各元素个数计算相对分子质量", 183],
    1245: ["chemistry.hujiao-nine-upper-folio-104","将相对原子质量按个数加权", 184],
    1098: ["chemistry.carbohydrate-atom-ratio","用糖类化学式核对氢氧原子个数比", 185],
    1351: ["chemistry.hujiao-nine-upper-folio-29","用大小写划出元素符号边界", 186],
    1474: ["chemistry.parse-element-symbols-at-capital-letters","按大小写把连续字母拆成元素符号", 187],
    1590: ["chemistry.r835.003","元素符号大小写与化学式分读", 188],
  };
  const navy='#163850',slate='#4c6d7e',pale='#eaf3f5',ice='#d9edf7',fog='#f4f8f9',aqua='#53c7c0',
    sea='#6aa6ce',muted='#b4cdd2',grass='#b3d884',pine='#387145',leaf='#629f40',lemon='#eef3b7',
    plum='#724987',lilac='#e6ddf5',rose='#fbe2de',blood='#bd3741',berry='#912a43',tan='#dda641',sand='#ffe3af';
  const fmt=(a,k=3)=>String(+a.toFixed(k)).replace('-','−');
  const by=(xs,fn)=>xs.map(fn).join(''),ary=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)),clamp=(x,a,h)=>Math.max(a,Math.min(h,x));
  const mag=x=>+x.toFixed(3)>0?'＋'+fmt(x):fmt(x);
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
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="mec'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#mec'+i+q+')';
  function add(i,title,prompt,extra,draw,prepare){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    if(prepare)prepare(controls);
    lab(id,title||goal,'mechanism893-'+id,prompt,controls,'核对原理',raw=>{
      const values=controls.map((a,j)=>+(raw[j]??a.start).toFixed(6));
      return draw(...values);
    });
  }



  // All waveforms are silent, schematic and generated from elementary
  // functions. A trace with a common time scale supports like-for-like comparisons.
  const rad=v=>v*Math.PI/180,sin=v=>Math.sin(rad(v)),cos=v=>Math.cos(rad(v));
  const graph=(x,y,w,h,cols=8)=>b(x,y-h,w,h*2,paper,7)+r(cols-1,j=>l(x+(j+1)*w/cols,y-h,x+(j+1)*w/cols,y+h,pale,1.2))+
    r(3,j=>l(x,y+(j-1)*h/2,x+w,y+(j-1)*h/2,j===1?muted:pale,1.4));
  const trace=(x,y,w,s,c=jade,n=64,width=2)=>p(ary(n+1,j=>(j?'L':'M')+(x+w*j/n).toFixed(2)+' '+(y-s(j/n)).toFixed(2)).join(''),'none',c,width);
  const wave=(x,y,w,amp,cycles,c,phase=0)=>trace(x,y,w,q=>amp*sin(phase+360*q*cycles),c,Math.ceil(26*Math.max(cycles,1)));
  const screen=(x,y,w,h,v,c=navy)=>b(x,y,w,h,c,7)+text(x+w/2,y+h/2+5,v,w-8,paper);
  const cone=(x,y,u=0,scale=1)=>at(x,y,b(-21,-16,18,32,slate,4)+p('M-10 -12L'+(16+u)+' -29V29L-10 12Z',blue,navy,1.7)+e(16+u,0,4,29,sky,navy,1.5)+e(16+u,0,2,15,teal),scale);
  const ear=(x,y,on=0,q=1)=>at(x,y,p('M-10 -14C-11 -34 24 -29 18 -7C16 6 5 7 4 19C1 30 -12 26 -10 12C-11 8 -14 4 -9 0Z',sand,ochre,2.4)+
    p('M-5 -11C-4 -19 10 -19 10 -8C10 1 0 1 -1 10M-8 -3Q3 -4 -3 4','none',ochre,2)+
    (on?p('M-19 4V-16C-20 -39 18 -37 23 -15','none',navy,5)+b(-24,-13,19,36,blue,6,navy,2)+b(-18,-10,9,30,aqua):''),q);
  const meter=(x,y,read,show=true)=>at(x,y,b(-35,-21,70,42,navy,6)+b(-30,-16,60,32,show?lemon:slate,3)+
    (show?text(0,5,read,54,pine,13):l(-10,0,10,0,muted,2)));
  const wheel=(x,y,a,s=1)=>at(x,y,d(0,0,21,navy)+d(0,0,15,ice,slate,2)+r(6,j=>at(0,0,l(0,0,14,0,j?slate:orange,3),1,60*j))+d(0,0,4,blue),s,a);
  const road=(x,y,train=false)=>at(x,y,b(-34,-16,67,34,train?ice:gold,8,navy,1.6)+
    (train?r(3,k=>b(-29+21*k,-10,16,12,blue,2)):p('M-22 -16L-9 -33H12L24 -16Z',ice,navy,2))+
    wheel(-18,18,0,.45)+wheel(19,18,0,.45)+l(-39,29,39,29,slate,2));
  const fanIcon=(x,y)=>at(x,y,b(-24,-27,48,58,sky,6,navy,2)+d(0,0,19,paper,blue,2)+r(4,j=>at(0,0,e(-6,-9,5,8,teal),1,j*90))+d(0,0,4,navy));
  const soundCases=[
    [50,'播放器','同一播放器能从哪些环节降低接收值？点图中的声源、隔板和耳侧。','调低声源时，隔板前后两段都随之改变。'],
    [155,'教室窗外','关掉显示屏，比较窗内和耳侧的波形。只监测能让教室变安静吗？','屏显只能帮助记录。隔声窗改变的是传播路径。'],
    [216,'箱体与盖板','保持输入相同，给箱体加屏障，点中间检查密封与缝隙两种状态。','只有屏障参与时，模型中的缝隙才形成漏声路径。'],
    [277,'桌脚碰撞','先改变桌脚撞击，再设隔板。比较从哪一点开始出现变化。','减小撞击减弱声源，和在传播中阻隔不同。'],
    [362,'教室到走廊','试着让接收值不超过 50 格。只关闭监测屏能达标吗？','评价目标是相同输入下接收端的示意读数，不能靠不记录来达标。'],
    [503,'路边监测','把措施全部撤去，只打开监测屏。接收端的波形变小了吗？','记录设备有助比较干预前后效果，本身不降低声级。'],
    [506,'道路鸣笛','切换路上声源与接收端的措施。哪一种还能让沿途其他位置的声音也减弱？','从源头降低发声有机会同时减少多个方向的影响。'],
    [543,'列车车厢','把中间当作车窗，右边看作车内。比较车外发声和车窗隔音。','在车体上阻隔传播与减小车外发声作用位置不同。'],
    [888,'环境声音','试试让耳侧的波形缩小，同时保持外部声源不变。','接收端措施只改变耳侧，外界路径上的波动仍然存在。'],
    [2925,'设备','点机器、隔板和耳侧。每次只启用一种措施，比较结果。','遮挡传播路径会改变到达接收处的声音。'],
    [2926,'道路','固定输入，比较沿路减弱、隔板阻隔和接收端衰减。','不能只根据耳侧结果反推干预位置。'],
    [2974,'喇叭','保持喇叭工作，切到接收端保护。再试试只打开显示屏。','本模型中的接收端措施针对听觉，不改变声源。']
  ];
  for(const [i,label,prompt,note]of soundCases){
    const art=[155,503,506,543,2926].includes(i)?road(42,92,i===543):
      i===277?b(16,54,47,10,ochre)+b(42,64,9,56,tan)+l(8,124,72,124,slate,4):
      [216,362,2925].includes(i)?fanIcon(41,88):cone(41,89);
    add(i,label+'的传播路径',prompt,[R('初始幅度',40,100,100,'格',5)],(k,on,g,A)=>{
      const src=A*(k===1?.6:1),past=src*(k===2?(g?.77:.45):1),end=past*(k===3?.45:1);
      const wall=k===2,marks=['无干预','声源','屏障','耳侧'];
      return [frame()+tag(67,19,label,122)+tap(1,1-on,meter(309,28,fmt(end,1),on))+
        text(206,24,on?'接收格数':'监测关闭',110,slate)+
        b(7,52,346,78,paper,10)+tap(0,k===1?0:1,art+(k===1?target(42,89,32):''))+
        wave(81,90,77,src*.28,2,blue)+wave(185,90,63,past*.28,2,jade)+wave(293,90,50,end*.28,1.5,ochre)+
        tap(0,k===3?0:3,ear(271,90,k===3))+
        tap(wall?2:0,wall?1-g:2,b(156,44,34,91,'transparent')+
          b(165,51,13,g?32:76,wall?navy:muted,2)+(g?b(165,98,13,29,wall?navy:muted,2):'')+
          (g&&wall?arrow(153,90,187,90,coral,3):''))+
        text(106,148,'输出 '+fmt(src,1),119,blue)+text(260,148,'到达 '+fmt(past,1),126,jade)+tabs(0,k,marks,178),
        marks[k]+'，初始 '+A+' 格，'+(g?'预留缝隙':'边界封好')+'。'+(on?'接收 '+fmt(end,2)+' 格。':'未显示接收数值。')+(i===362&&on?(end<=50?'达标。':'未达标。'):''),
        note+' 路径上依次为 '+fmt(src,2)+'、'+fmt(past,2)+'、'+fmt(end,2)+' 格。比例是课堂假设，不能当作分贝或实测降噪量。'];
    });
  }
  for(const [i,name,task]of[
    [83,'条件改变了吗','先保持位置，只改读数。再换掉一个测点，读数差还能单独归给设备吗？'],
    [258,'按分贝值排序','拖动两个测头，让较大的读数从甲换到乙。两数相同能否说明声源一定相同？'],
    [474,'测量单位与刻度','拖动两条分贝刻度，检查相差几分贝。能否把读数相除当成强度倍数？'],
    [2812,'两种盒壁的记录','甲、乙代表两种材料。检查声源和位置一致时，哪组外部记录较低？']
  ])add(i,name,task,[C('声源与背景',['同一条件','条件改变'])],(a,h,k,g)=>{
    const valid=!k&&!g;
    return [frame()+by([a,h],(v,j)=>at(0,12+72*j,
      b(7,0,346,64,paper,9)+cone(31,32,g&&j?5:0,.64)+l(51,34,111,34,muted,1.8,'4 4')+
      (i===2812?b(51,7,j?11:6,51,j?tan:blue,2):'')+
      tap(2,1-k,at(j&&k?114:81,32,b(-6,-4,12,28,navy,4)+d(0,-9,9,teal)))+
      text(150,19,(j?'乙 ':'甲 ')+v+' dB',90,navy)+l(143,43,328,43,muted,6)+
      r(7,q=>l(143+185*q/6,38,143+185*q/6,48,slate,1.5))+
      grip(143+185*(v-30)/60,43,j,185/60)))+
      tabs(3,g,['条件相同','声源或背景改变']),
      '甲 '+a+' dB，乙 '+h+' dB，差 '+Math.abs(a-h)+' dB。'+(k?'测点已移。':'位置不变。')+(g?'其他条件不同。':'声源与背景相同。'),
      (valid?'题设可比。'+(a===h?'两次读数相同。':a>h?'甲的记录较高。':'乙的记录较高。'):'条件混在一起，不能只归因于单一因素。')+' 分贝是对数刻度，不能将两个读数相除作为声强之比。'];
  });
  for(const i of [89,158])add(i,'两边到达的示意幅度',i===89?'保持左右距离相同，只改变声道幅度，再单独移远右侧。':'右侧发声幅度更大但它离听者更远时，还能只看发声幅度吗？',[R('右侧额外距离',0,3,0,'m')],(a,h,m,z)=>{
    const L=a/m,H=h/(m+z),delta=(H-L)/Math.max(1e-8,H+L),name=!L&&!H?'没有信号':L===H?'示意居中':L>H?'偏左':'偏右';
    return [frame()+b(6,7,348,107,paper,9)+cone(155-m*18,61)+at(205+(m+z)*18,61,cone(0,0),1,180)+
      wave(169-m*18,61,m*18,2*L,2,blue)+wave(191,61,(m+z)*18,2*H,2,jade)+ear(180,61,0,.82)+
      l(64,102,296,102,muted,4)+(L||H?spot(180+delta*114,102,gold,7):'')+
      text(90,137,'左 '+fmt(L)+' 格',127,blue)+text(260,137,'右 '+fmt(H)+' 格',127,jade)+
      rail(0,a,0,10,175,23,125)+rail(1,h,0,10,175,210,125),
      '左侧 '+a+' 格、'+m+' m，右侧 '+h+' 格、'+(m+z)+' m。示意幅度 '+fmt(L)+' 与 '+fmt(H)+'，'+name+'。',
      '用源振幅除以距离模拟自由场的幅度变化。金点只概括两路幅度差，真实定位还有到达时间等线索。'];
  });
  for(const i of [157,266])add(i,'相同信号，听者的任务变了','看蓝色波形。先把它当作目标，再叠加橙色目标。改变蓝色信号的规律性会改变听者任务吗？',[C('蓝色波形',['规则','不规则'])],(k,v,n)=>{
    const old=presets[routes[i][2]][0].labels[k];
    const points=trace(22,83,308,z=>v*3*(n?.57*sin(871*z)+.3*sin(2370*z)+.13*cos(3025*z):sin(1440*z)),blue,134);
    return [frame()+graph(22,83,308,54)+(k?wave(22,83,308,19,6,orange):'')+points+grip(22,83-v*3,1,-3,true)+
      tag(96,20,old,137)+tag(255,20,n?'不规则':'规则',141,k?ochre:blue)+tabs(2,n,['规则','不规则']),
      old+'，蓝色'+(n?'不规则':'规则')+'信号 '+v+' 格。'+(k?(v>=5?'已达示例干扰门槛。':'低于示例门槛。'):'蓝色信号为目标。'),
      '波形是否规则和是否妨碍当前任务是两个问题。此处只作情境示意，不能从单幅波形直接断定影响程度。'];
  });
  for(const i of [296,462])add(i,'把校园声级记录放在地图上',i===296?'点选测点，再切换色标。只看哪一区更亮，能证明某道墙隔音更好吗？':'记下同一时间窗内的六处读数。切换色标，再检查哪个点最高。',[C('查看',['分布图','与当前点比较'])],(m,k,h)=>{
    const a=[48,53,64,58,68,62],base=k?55:50;
    return [frame()+b(5,5,219,149,'#e2f2d6',12)+
      p('M5 83H224M85 5V153M151 5V153','none',paper,12)+b(99,98,39,45,orange,8)+b(104,105,29,31,pine,5)+
      by([[33,41],[121,47],[196,28],[47,116],[118,114],[181,121]],([x,y],j)=>tap(0,j+1,
        at(x,y,b(-19,-19,38,38,a[j]<base?blue:a[j]<base+10?jade:ochre,8)+text(0,5,j+1,24,paper)+(j===m-1?target(0,0,23):''))))+
      panel(233,8,120,m+' 号',a[m-1]+' dB')+l(241,67,247+4*(base-45),67,blue,4)+l(248+4*(base-45),67,286+4*(base-45),67,jade,4)+l(287+4*(base-45),67,345,67,orange,4)+text(293,84,'蓝 ＜ '+base,110,blue)+text(293,108,'橙 ≥ '+(base+10),110,ochre)+
      (h?r(6,j=>bar(237+19*j,143-(a[j]-40),13,a[j]-40,j===m-1?coral:teal)):text(293,137,'中间为绿',110,jade))+
      rail(0,m,1,6,176,24,175)+choice(2,h,h?'只看地图':'对比各点',292,176,120),
      m+' 号 '+a[m-1]+' dB。色标分界为 '+base+' 与 '+(base+10)+' dB。'+(h?'当前点比最高值低 '+(68-a[m-1])+' dB。':'显示各点位置。'),
      '改变分级只影响颜色。第 5 点始终最高，但单次区域分布不足以认定声源，也不能判定屏障降噪效果。'];
  });
  add(3597,'同样的能量摊开多大','分别拖动两个接收点，比较同一声源在两个距离的示意强度。把距离变为两倍，看看缩小到几分之几。',[R('另一测点',1,5,4,'米')],(a,h)=>{
    return [frame()+by([a,h],(m,j)=>at(90+180*j,77,
      d(0,0,59,paper,muted)+r(m,q=>d(0,0,11+q*11,'none',ice,2))+spot(0,0,tan,6)+
      b(-4-m*4,-4-m*4,8*m,8*m,'#81cabd70',1)+r(m+1,u=>l(-m*4+u*8,-4*m,-m*4+u*8,4*m,jade,1.4)+l(-4*m,-m*4+u*8,4*m,-4*m+u*8,jade,1.4))+
      drag(j,spot(11*m,0,j?teal:blue,7),11)+text(0,75,m+' m · 1/'+m*m,155)))+
      rail(0,a,1,5,178,29,122)+rail(1,h,1,5,178,209,122),
      '甲 '+a+' m，乙 '+h+' m。甲处声强约为乙的 '+fmt(h*h/a/a)+' 倍。',
      '各向均匀、无吸收的理想点声源，球面面积与距离平方成正比，声强与之成反比。方格只示意面积份数，1 m 处取 1。'];
  });


  // Harmonics are normalized to keep the plotted peak at the chosen
  // amplitude. They do not encode a tune or synthesize audio.
  const toneShape=(v,k)=>{
    const a=sin(v);
    if(k===1)return (a-.2*sin(3*v))/1.2;
    if(k===2){
      const c=(Math.sqrt(2.28)-1)/1.6;
      return (a+.2*sin(2*v))/(Math.sqrt(1-c*c)*(1+.4*c));
    }
    return a;
  };
  for(const [i,f,prompt,theme] of[
    [156,220,'让两条波的周期相同，只调高波峰。口语里的“高一点”这次是更快还是更强？','音调取决于频率，同条件下增大振幅通常更响。'],
    [269,220,'改变乙的频率，使它先是甲的两倍，再与甲相等。比较两个固定时间窗的完整周期。','唱名相同也可能隔着八度，频率不同就不等高。'],
    [303,330,'把一根弦的测量波形与 330 Hz 参考记录对齐，误差是正还是负？','只用这一目标频率判断该弦的偏差，不能据此断定其他弦也合适。'],
    [327,250,'把甲、乙当作同一件编钟两个敲击位置的独立记录。能否只凭振幅判定音调？','音调的证据是周期。两处可能激起不同振动状态。'],
    [535,440,'用 440 Hz 作参照，拖动乙频率，试着把两条记录的波峰对齐。','若频率偏低就要让振动变快，改变振幅不能补偿频率偏差。'],
    [2687,200,'先在同样标度下比振动快慢。只减小振幅时，周期数会跟着减少吗？','波形形状可标记音色差异。减弱振动不等于降低频率。'],
    [2950,200,'分别拖动频率、振幅。先让乙每秒往复更多次，再让乙峰更高。','横向疏密和纵向跨度是两条不同线索。'],
    [3097,200,'保持同一声源、频率、位置和传播条件。看振幅大小怎样影响接收强弱。','同等条件下振幅大通常更响，不能把频率差单独当作响度差。']
  ])add(i,'在同一时间窗比较两条波形',prompt,[C('时间窗',['10 ms','20 ms','5 ms'])],(v,a,k,m)=>{
    const len=[10,20,5][m],counts=[f*len/1000,v*len/1000],diff=v-f;
    return [frame()+by(counts,(n,j)=>at(0,40+j*73,
      graph(78,0,258,32,10)+trace(78,0,258,t=>(j?a:4)*5.3*toneShape(360*n*t,j?k:0),j?teal:blue,Math.max(55,Math.ceil(36*n)),2.2)+
      text(38,-4,j?'乙':'甲',55,j?jade:blue)+text(38,18,(j?v:f)+' Hz',68)+
      (j?grip(337,-a*5.3,1,-5.3,true):'')+
      r(Math.floor(n),u=>l(78+(u+1)*258/n,29,78+(u+1)*258/n,32,tan,4))))+
      rail(0,v,20,600,177,25,161)+tabs(3,m,['10','20','5'],177,208,143),
      '同为 '+len+' ms，甲 '+fmt(counts[0])+' 周期，乙 '+fmt(counts[1])+' 周期。乙偏差 '+mag(diff)+' Hz，峰值 '+a+' 格，'+['基本波形','含三次谐波','含二次谐波'][k]+'。',
      theme+' 金点数完整周期，乙的周期约 '+fmt(1000/v)+' ms。图示为同标度下的无声数学模型。'];
  });
  for(const i of [270,271,2608]){
    const tube=i!==271;
    add(i,tube?'空气柱长与振动频率':'固定两端的弦为何变调',
      tube?'横拖闭端位置。比较一端封闭和两端开放的理想管。相同长度时，基频是否相同？':'固定弦的两端和材料。缩短有效长度，再改变波速，哪次比较能只看长度？',
      [tube?C('另一端',['封闭','开放']):R('弦上波速',80,140,100,'m/s',10)],(m,a,n)=>{
        const open=tube&&n,c=tube?340:n,lambda=m*(tube&&!open?4:2),freq=c*100/lambda,w=4*m;
        const body=tube?
          l(22,47,22+w,47,blue,5)+l(22,105,22+w,105,blue,5)+(!open?l(22+w,47,22+w,105,navy,6):'')+
          r(18,j=>{const u=j/17,x=22+u*w+Math.min(5,m/6)*sin(a)*cos(u*(open?180:90));return l(x,58,x,93,j===6?ochre:sea,2.2)}):
          l(22,77,22+w,77,muted,1.5,'3 4')+trace(22,77,w,s=>29*sin(s*180)*sin(a),teal,42,4)+d(22,77,6,navy)+d(22+w,77,6,navy);
        return [frame()+text(125,23,tube?'空气微团位移放大':'弦的位移放大',196)+body+
          l(22,130,222,130,muted,3)+grip(22+w,130,0,4)+panel(239,13,113,'基频',fmt(freq,1)+' Hz')+
          panel(239,78,113,'波长',lambda+' cm')+(tube?'':arrow(248,147,248+c*.67,147,ochre))+rail(1,a,0,360,177,22,199)+text(291,182,m+' cm',100),
          '长度 '+m+' cm，波速 '+c+' m/s，'+(tube?open?'两端开放':'一端封闭':'弦的两端固定')+'，相位 '+a+'°，频率约 '+fmt(freq,2)+' Hz。',
          '理想基频模式下，波长为有效长度的 '+(lambda/m)+' 倍。按 f＝v/λ 求频率。'+(tube?'开口处位移最大，闭端处为零，忽略端部修正。':'两端位移为零，中部振幅最大。')];
      });
  }
  for(const i of [2951,3421])add(i,i===2951?'夹点移动后的振动':'拨得更用力就会升调吗',
    i===2951?'拖动夹持点，再比较自由段长短。改变振幅时，记录的快慢会变吗？':'拉紧程度和拨动幅度一次只改一个。看一段相同时间里有多少次完整往复。',
    [R('慢放进度',0,100,30,'%')],(k,a,u)=>{
      const clampEnd=i===2951,n=clampEnd?64.8/k/k:k?5:3,amp=clampEnd?(a?22:10):a*6;
      const v=amp*sin(3.6*n*u),w=clampEnd?36*k:300;
      return [frame()+b(9,4,341,78,paper,10)+l(21,43,339,43,muted,2,'4 4')+
        (clampEnd?b(15,13,322-w,60,sand,4)+trace(337-w,43,w,x=>v*x*x,teal,25,5)+grip(337-w,43,0,-36):
          trace(30,43,300,x=>v*sin(x*180),blue,45,4)+pin(31,43,'A')+pin(330,43,'B'))+
        graph(15,122,327,32)+wave(15,122,327,amp,n,jade)+l(15+3.27*u,91,15+3.27*u,151,slate,1.7)+spot(15+3.27*u,122-v,tan)+
        rail(2,u,0,100,177,21,178)+text(279,182,fmt(n,2)+' 次',119),
        (clampEnd?'自由段 '+k+' 格、'+(a?'大':'小')+'振幅':(k?'较紧':'较松')+'、振幅 '+a+' 格')+'，进度 '+u+'%，整段约 '+fmt(n,2)+' 次。',
        '仅按相同观察时长作无声比较。'+(clampEnd?'材料与截面固定时，用自由段长度平方的倒数近似快慢。':'同一根弦、相同有效长度下，拉紧通常使振动更快。')];
    });
  add(3487,'沿横轴截出一秒','点选记录时长，拖动一秒窗口。改变重复次数，比较频率与累计次数。',[R('取样位置',0,100,35,'%')],(f,t0,u)=>{
    const w=314/t0,x=22+(314-w)*u/100;
    return [frame()+graph(22,79,314,53,12)+b(x,26,w,106,'#66cdc634',5,teal,2)+
      wave(22,79,314,34,f*t0,blue)+r(f*t0,q=>d(22+(q+1)*314/(f*t0),124,3,ochre))+
      text(180,17,'1 秒 '+f+' 次，整段 '+t0*f+' 次',318)+rail(2,u,0,100,174,24,155)+tabs(1,t0-1,['1 秒','2 秒','3 秒'],174,197,157).replace(/data-value="(\d)"/g,(_,v)=>'data-value="'+(+v+1)+'"'),
      t0+' 秒共 '+t0*f+' 次，每秒 '+f+' 次。窗口位置 '+u+'%，起点 '+fmt((t0-1)*u/100)+' 秒。',
      '每次完整往复回到同一运动状态。频率等于总次数除以总时间。记录仅 1 秒时，取样窗占满全段。'];
  });
  add(3488,'在频率轴上找范围','点选两端或中段信号。切换均匀编号与对数坐标，观察频率间隔。',[C('横轴',['编号','对数频率'])],(m,k)=>{
    const vals=[8,15,20,440,20000,25000,40000],q=vals[m],x=i=>23+314*(k?Math.log(vals[i]/8)/Math.log(5000):i/6);
    return [frame()+b(13,49,334,60,paper,9)+b(x(2),49,x(4)-x(2),60,mint,0)+l(23,78,337,78,slate,2.5)+
      by(vals,(_,j)=>tap(0,j,spot(x(j),78,j===m?gold:blue,j===m?10:5)))+
      text(x(2),133,'20 Hz',75)+text(clamp(x(4),69,305),133,'20 000 Hz',99)+tag(180,23,q+' Hz',154)+
      rail(0,m,0,6,175,24,156)+choice(1,k,k?'看编号':'看对数轴',272,175,145),
      (k?'对数轴':'按编号')+' · '+q+' Hz。'+(m<2?'低于一般听觉范围。':m>4?'高于一般听觉范围。':'在教材给出的一般范围内。'),
      '图只比较频率，不是测听。20 和 20 000 Hz 是通用示意边界，实际可听性还受个体与声强影响。'];
  });


  const cup=(x,y,U,rev=false)=>at(x,y,
    p('M-23 -29L19 -17V17L-23 29',sand,ochre,2)+e(-23,0,6,29,ivory,ochre,2)+
    p('M19 -17Q'+(19+2*U)+' 0 19 17','none',blue,4)+spot(19+U,0,orange,4),1,rev?180:0);
  const airPart=(x,y,w,j,v,n=3)=>at(x,y,r(n,a=>r(18,h=>d(w*h/17+sin(v-h*32)*j,10*a-(n-1)*5,2.4,a===1?blue:sea))));
  const marks=(x,y,h,v,i=0)=>at(x,y,r(12,j=>d(30*cos(j*30),30*sin(j*30),j%3?1.2:2,slate))+
    l(0,0,24*cos(v),-24*sin(v),teal,2.3)+spot(24*cos(v),-24*sin(v),h?gold:tan,5)+d(0,0,3,navy));
  const paths=[
    [159,'两条传声通道','先去掉空气，再断开下面的连接。一次去掉一条能否判断另一条是否传声？'],
    [261,'纸杯之间还有什么','把下方设为棉线，再让空气通道中断。用棉线开关比较绷紧和脱离。'],
    [315,'沿原路能收到回声吗','只留下空隙中的真空时还能收到回波吗？把下方切换成水，对比物质通道。'],
    [471,'接收杯的底在动吗','分别切换空气、棉线和杯底接触，找出接收端随振源变化的条件。'],
    [502,'钟罩的两条潜在路径','移去空气，再切换基座连接。为什么需要同时考虑固体传声？'],
    [516,'人声与录音的通道','本人说话时可有空气和骨传导两路。把下方的固体通道去掉，模拟只经空气听录音。'],
    [533,'衣架与棉线','选固体通道，再比较拉紧、松弛和脱开。空气仍在时不能只凭接收到声音判断是哪条路。'],
    [558,'哪条路径还能传递振动','比较三种介质。图中一条路径是真空时，另一条仍可能传声吗？'],
    [3098,'声音靠什么到达接收端','让空气减少到理想真空。再选择水或固体。看哪一段仍能传递。'],
    [3113,'棉线接触与松紧','先把下方设为固体连接。只改变松紧与接触，观察杯底示意幅度，空气通路保持相同。']
  ];
  for(const [i,title,q]of paths){
    const phone=[261,471,3113].includes(i),string=phone||i===533;
    add(i,title,q,[C(string?'棉线状态':'固体状态',string?['拉紧','松弛','脱开']:['接触','接触较弱','脱开'])],(no,k,v,st)=>{
      const via=k===2||k===1&&st!==2,ok=!no||via,m=k===2?1:k===1?[1,.3,0][st]:0;
      const x=70+4*sin(v),end=290+(via?4*m*sin(v-95):0),cycle=4*sin(v);
      const source=phone?cup(51,99,cycle):i===533?at(42,99+cycle,p('M-26 8L0 -10L27 8ZM0 -10Q-8 -22 0 -22Q8 -22 5 -28','none',navy,2.8)):
        i===516?person(38,123,teal,1.65):cone(42,96,cycle);
      const right=phone?cup(309,99,290-end,true):i===315?b(304,34,19,102,slate,2):ear(318,87);
      const lower=k===2?b(70,86,221,29,ice,5)+airPart(74,100,212,4,v,2):
        k===1?p('M'+x+' 99Q180 '+(st===1?170:99)+' '+(st===2?258:end)+' 99','none',ochre,4)+
          r(7,j=>d(86+j*(st===2?26:32)+3*sin(v-j*28),99+(st===1?35*(1-((j-3)/3.5)**2):0),3,orange)):
          l(84,99,276,99,muted,2,'5 8');
      const connection=['完好','减弱','脱开'][st];
      return [frame()+b(7,9,346,139,paper,9)+
        tap(0,1-no,b(72,13,217,49,no?fog:ice,7)+(!no?airPart(83,37,193,4,v,3):text(180,42,'真空',120)))+
        (i===502?p('M9 139V47Q39 -13 68 47V139Z','none',sea,2.3):'')+
        source+right+tap(1,(k+1)%3,b(72,77,215,46,'transparent')+lower)+
        text(181,78,k===2?'水通道':k===1?(string?'线':'固体')+' · '+connection:'无下方通路',154,slate,12)+
        (i===315&&ok?arrow(290,125,74,125,teal):'')+
        bar(25,138,90*(1+sin(v))*.5,5,blue)+bar(246,138,90*(1+sin(v-95))*.5*(no?m:1),5,teal)+
        (k!==1?tap(3,(st+1)%3,at(157,138,r(2,j=>b(-17+j*(st===2?30:17),-4,st===1?12:17,7,muted,2))) ):'')+
        rail(2,v,0,360,177,22,145)+tag(263,177,ok?'可传递':'通路中断',166,ok?jade:slate),
        '相位 '+v+'°，'+(no?'真空':'空气')+'。下方'+['无通路','有固体','有水'][k]+'，固体连接设为'+connection+'。'+(ok?'仍有传声通路。':'两路都不传声。'),
        '上、下两条路径独立。'+(i===315?'声测距还要有反射面、返回通路和相应声速。':string?'固体与空气可能同时传声，断开线不一定完全无声。':'理想真空不传声，气体、液体和固体都可以传播声音。')+
        ' 中下部灰色短条预览固体接触状态，只有选用固体通路时才参与传声。'];
    });
  }
  add(3486,'空气变少时还有哪条路','点固体桥，在空气格数为零时寻找另一条通路。',[R('观察帧',0,12,4,'格')],(n,k,q)=>{
    const ok=n>0||k;
    return [frame()+b(8,12,344,133,paper,8)+cone(43,72,5*sin(q*30))+ear(319,70)+
      (n?airPart(85,65,194,4,q*30,n):text(181,68,'无空气',112))+
      tap(1,1-k,b(59,104,240,22,k?sand:fog,5)+l(67,115,k?289:180,115,ochre,4)+(k?spot(168+8*sin(q*30),115,orange):''))+
      text(181,32,'空气 '+n+' 档',140)+bar(295,139,ok?24+24*sin(q*30):0,5,teal)+
      rail(2,q,0,12,177,21,130)+choice(1,k,k?'拆掉连接':'接通固体',266,177,158),
      '第 '+q+' 帧，空气 '+n+' 档、固体'+(k?'连接':'断开')+'。'+(ok?'仍有可传递路径。':'无传递路径。'),
      '点的数目示意空气多少，不能当作声强数值。在空气之外，连通的固体也能传声。'];
  });
  add(3570,'一条棉线的两头','点接收杯，使线与杯底连上或脱开。拖动相位，观察两只杯底。',[R('相位',0,360,60,'°',15)],(k,a,v)=>{
    const x=2*a*sin(v),z=k?0:2*a*sin(v-50);
    return [frame()+b(5,6,350,140,paper,10)+cup(49,49,x)+tap(0,1-k,cup(311,49,-z,true))+
      l(68+x,49,k?252:292+z,49,ochre,3)+r(9,j=>d(79+j*(k?20:25)+a*sin(v-j*6),49,3,tan))+
      graph(15,112,148,25)+graph(193,112,148,25)+wave(15,112,148,5*a,2,blue,v)+wave(193,112,148,k?0:5*a,2,jade,v-50)+
      rail(2,v,0,360,176,25,130)+choice(0,k,k?'连上杯底':'让线脱开',262,176,157),
      '相位 '+v+'°，振源 '+a+' 格。'+(k?'接收杯脱开。':'接收杯已连接。')+(!a?'没有振动。':k?'只有线在传递。':'杯底随之振动。'),
      '只画线传声。左右波形分别是两只杯底，右侧的响应可以晚一些。'];
  });
  add(684,'通过空隙需要什么','先把间隙设为真空。比较声波与电磁波能否到达另一侧。',[R('图示进度',0,100,68,'%')],(k,h,u)=>{
    const passes=h||!k,x=62+u*2.3;
    return [frame()+b(5,8,350,138,paper,11)+(h?l(40,42,40,111,navy,4)+d(40,42,7,orange)+l(30,111,50,111,navy,4):cone(39,76))+b(72,26,213,100,k?navy:ice,7)+
      (!k?airPart(82,78,191,4,u*6):text(178,48,'真空',126,paper))+
      (h?wave(74,87,207,16,3,orange,-u*3.6):'')+
      spot(passes?x:64,77,tan,8)+d(320,77,15,passes&&u===100?gold:muted)+
      (passes?arrow(73,137,289,137,jade):'')+
      rail(2,u,0,100,176,24,142)+choice(1,h,h?'换声波':'换电磁波',266,176,157),
      (k?'真空':'空气')+' · '+(h?'电磁波':'声波')+'，示意进度 '+u+'%，'+(passes?'可通过。':'不能通过。'),
      '声波传播需要介质，电磁波在真空中也能传播。进度按各自传播时间归一，不用于比较速度。'];
  });


  // Exaggerate displacement while retaining the phase relation between the
  // moving part and the trace. A full revolution of phase is one cycle.
  const stringArt=(x,y,w,u)=>at(x,y,l(0,0,w,0,muted,2,'3 4')+
    trace(0,0,w,s=>u*sin(s*180),jade,45,4)+d(0,0,5,navy)+d(w,0,5,navy)+spot(w/2,-u,tan,6));
  const drum=(x,y,u)=>at(x,y,p('M-43 0V42Q0 69 43 42V0Z',orange,ochre,2)+
    r(4,j=>p('M'+(-38+19*j)+' 4l9 38 10 -38','none',ivory,1.8))+e(0,0,44,13,sand,ochre,2)+
    p('M-43 0Q0 '+(-2*u)+' 43 0','none',navy,2.4)+spot(0,-u,tan,6));
  const motionArt=(i,v)=>{
    if(i===317)return at(79,83,d(0,0,52,sand,ochre,3)+d(0,0,39,tan,ochre)+e(0,v,20,15,gold,ochre,2)+spot(0,v,teal,7));
    if(i===489)return at(79,90,p('M-25 40L'+(-37+v)+' -33H'+(37+v)+'L25 40Z',ice,slate,2)+e(v,-33,37,9,paper,blue,2)+spot(v+37,-33,gold));
    if(i===499)return at(79,34,l(-38,0,39,0,navy,5)+r(3,j=>at((j-1)*30,0,l(0,0,v,34,slate,2)+b(v-8,33,16,45+7*j,j===1?gold:sea,6,navy))));
    if(i===561)return stringArt(16,82,122,v);
    if(i===723)return l(24,83,137,83,slate,3)+l(81,33,81,133,muted,1,'4 3')+spot(81+2*v,83,orange,12);
    if(i===3099)return drum(80,76,v)+d(80,65-v,6,paper,ochre,2);
    return at(83,94,l(-60,36,55,36,slate,5)+b(-59,12,23,22,navy,4)+
      p('M-48 15Q-15 15 45 '+(-v*1.7)+'','none',blue,5)+spot(45,-v*1.7,tan,7)+
      (i===2708?l(-48,23,5,23,ochre,5):''));
  };
  for(const [i,part,task]of[
    [298,'铃片','点左边的铃片，比较振动和停止时右侧的位移记录。'],
    [317,'锣面','把锣面经过中间和完全停止的两个时刻对照。怎样从前一帧判断？'],
    [489,'杯壁','杯口附近的杯壁往复运动。改变幅度，再改变观察相位，哪个参数只决定看到的时刻？'],
    [499,'风铃','先确定发声部位，再观察振动幅度。改变幅度会让同一时间里的次数增加吗？'],
    [561,'橡皮筋','拖动游标，观察橡皮筋中点和两端。一段完整的往复包含几次过中点？'],
    [723,'标记点','把游标从零移到一整周。标记回到原位时，运动方向是否也相同？'],
    [2708,'发声片','保持底座不变，只把蓝色片的振动切换为静止，比较两份记录。'],
    [3099,'薄膜','用膜的起伏带动小标记，比较小标记与位移记录。哪个是直接观察到的线索？']
  ])add(i,part+'的慢放记录',task,[C('辅助线',['单帧','对照前四分之一周'])],(a,z,A,k)=>{
    const v=z?0:A*sin(a),X=166+a/4;
    const paint=v=>motionArt(i,4*v);
    return [frame()+b(6,9,144,143,paper,9)+text(78,24,part,119)+
      tap(1,1-z,(k?dim(paint(z?0:A*sin(a-90)),.29):'')+paint(v))+
      graph(166,75,180,42)+wave(166,75,180,z?0:A*8,2,jade)+l(X,33,X,117,slate,2)+
      drag(0,spot(X,75-v*8,tan,7),.25)+text(254,18,'位移 '+fmt(v,2)+' 格',164)+
      (k?bar(168,126,80,5,orange):'')+text(255,148,fmt(a/360)+' 周',133)+
      rail(0,a,0,720,177,24,143)+choice(3,k,k?'仅当前帧':'叠加前帧',263,177,161),
      part+'，'+(z?'静止':'振幅 '+A+' 格')+'，相位 '+a+'°，位移 '+fmt(v)+' 格。'+(k?'叠加对照。':'只看当前帧。'),
      '图用放大的相对位移，右图横向跨度为两个参考周期。'+(z||!A?'此时没有往复变化。':'单帧位移可以是零，比较前后位置才能识别振动。')];
  });
  add(2810,'找真正振动的部分','选择发声方式，点图中标记切换慢放对象。向前拖一个周期。',[R('位移倍率',1,4,2,'级')],(phase,k,g)=>{
    const a=4*g*sin(phase),name=['弦','管内空气','鼓面'][k];
    return [frame()+tap(1,(k+1)%3,b(7,8,150,145,paper,11)+
      (k===0?stringArt(23,83,119,a):k===1?at(81,87,b(-60,-23,120,46,ice,8,blue,2)+r(11,j=>d(-47+9*j+a*.33*cos(j*18),0,4,j===2?ochre:teal))):drum(80,77,a))+
      text(83,29,name,133))+graph(166,78,180,43)+wave(166,78,180,8*g,1,teal)+spot(166+phase/2,78-a*2,gold)+
      rail(0,phase,0,360,177,24,145)+text(266,181,'放大 '+g+' 级',114),
      '相位 '+phase+'°，观察'+name+'，位移放大 '+g+' 级。',
      ['拨动后主要是弦振动。','管中的空气柱振动，微团在平衡位置附近往复。','敲击让膜面振动。'][k]+' 图用于分辨振动来源，未模拟完整乐器声场。'];
  });
  add(3100,'相同的波前能到达几处','拖动波前，点选周围八个位置。只把右边测点移远，再观察到达次序。',[R('波前半径',0,8,5,'格',.5)],(n,k,u)=>{
    const radius=j=>j===2&&k?8:5,R=radius(n),num=(u>=5?7:0)+(u>=radius(2)?1:0);
    return [frame()+b(4,4,190,154,paper,10)+at(84,79,
      d(0,0,9*u,mint,teal,2)+d(0,0,45,'none',muted,1)+spot(0,0,orange,9)+
      r(8,j=>{const a=45*(j+1);return tap(0,j+1,at(radius(j+1)*9*sin(a),-radius(j+1)*9*cos(a),
        pin(0,0,j+1,u>=radius(j+1)?jade:slate)+(n===j+1?target(0,0,14):'')))}))+
      panel(204,11,143,n+' 号 · '+R+' 格',u>=R?'已到达':'还未到')+
      panel(204,82,143,'有记录的测点',num+' / 8')+rail(2,u,0,8,177,25,138)+choice(1,k,k?'恢复等距':'移远右侧',270,177,151),
      (k?'右侧较远':'测点等距')+'。声音到达 '+u+' 格，'+n+' 号距离 '+R+' 格，'+num+' 个测点可接收。',
      '理想均匀介质中，同一时刻脉冲可到达不同方向。到达时间相同，不足以证明接收强度也相同。'];
  });
  add(3522,'向前的是扰动','选择一个空气微团。逐帧跟踪红点，同时观察波形上相同状态向哪里移动。',[R('示意振幅',1,4,3,'格')],(v,k,a)=>{
    const origin=k?244:164,U=x=>a*1.55*sin((x-24)*360/136-v*30);
    return [frame()+b(8,9,344,79,paper,8)+
      r(31,j=>r(4,h=>d(24+10*j+U(24+10*j),23+16*h,2.9,sea)))+
      l(origin,13,origin,80,slate,1.5,'3 3')+spot(origin+U(origin),48,blood,6)+
      graph(24,124,310,31)+trace(24,124,310,t=>U(24+310*t)*4,teal,81)+spot(origin,124-4*U(origin),blood,5)+
      rail(0,v,0,12,176,24,144)+choice(1,k,k?'看中间':'看右侧',265,176,152),
      '第 '+v+' 帧，'+(k?'右侧':'中间')+'微团，振幅 '+a+' 格，位移约 '+fmt(U(origin)/1.55,2)+' 格。',
      '上图红点左右往复，下图纵坐标画同一位移。12 帧后扰动右移一个波长，微团恢复到原来的振动状态。'];
  });


  add(560,'回声 · 标记折返点','拖动下方传播进度，观察到达折返点的用时。两条线稍作错开，水平比例尺按介质调整。',[],(t,u,k)=>{
    const v=k?1500:340,H=v*t/2,x=47+225*t;
    return [frame(k?ice:ivory)+panel(8,7,107,'已过时间',fmt(t*u/100,4)+' s')+panel(126,7,102,'单程',fmt(H)+' m')+
      choice(2,k,k?'改为空气':'改为水中',292,32,109)+cone(26,104,0,.68)+b(x,71,16,75,slate,4)+
      arrow(46,87,x,87,blue)+arrow(x,126,46,126,teal)+track([[46,87],[x,87]],Math.min(1,u/50),u>50?muted:gold)+
      (u>50?track([[x,126],[46,126]],u/50-1):'')+grip(x+10,106,0,225)+
      r(k?5:3,j=>l(307+8*j,76,307+8*j,145,sea,3))+rail(1,u,0,100),
      '已走 '+fmt(v*t*u/100,4)+' m。'+v+' m/s × '+fmt(t)+' s ÷ 2 ＝ '+fmt(H)+' m。'+(u===50?'刚到反射面。':u<50?'去程。':'回程。'),
      '回声用时包括去、回两段。从发出至反射只过了 '+fmt(t/2)+' s。只改介质，比较同样往返时间对应的距离。'];
  });
  add(3467,'回声 · 夜色中的树','移动树干，再逐拍拖动声脉冲。去程与回程错开画，每拍传播一格。',[],(D,n)=>{
    const x=56+49*D;
    return [frame(navy)+d(316,29,17,sand)+d(322,24,14,navy)+r(12,j=>d(87+j*18,13+(j*41)%34,1,paper))+
      text(99,31,'第 '+n+' 拍 · '+(n>=2*D?'已收到':n>=D?'反射后':'向前传播'),165,paper)+
      p('M5 69Q19 61 26 80L30 69L36 79Q42 56 61 66Q50 72 53 91Q41 90 34 106Q26 86 13 93Q15 75 5 69Z',lilac)+
      tree(x+8,137,2)+l(55,140,304,140,sea,2)+r(6,j=>l(56+49*j,130,56+49*j,147,paper,2))+
      arrow(56,73,x,73,gold)+arrow(x,112,56,112,aqua)+
      spot(56+49*Math.max(0,D-Math.abs(n-D)),n<=D?73:112,orange,8)+grip(x,136,0,49)+rail(1,n,0,10),
      '树干距蝙蝠 '+D+' 格，第 '+D+' 拍反射，第 '+2*D+' 拍返回。现在'+(n>=D*2?'已经返回。':'还要 '+(D*2-n)+' 拍。'),
      '一些蝙蝠利用发出与接收的时间差估计距离。障碍物远一格，回声就迟两拍到达。'];
  });
  add(3523,'同程竞速 · 温度改变声速','同一时刻发出，拖动气温或观测时间。取 15 ℃ 时约 340 m/s，每升高 1 ℃ 约增加 0.6 m/s。',[R('观察时间',0,2.2,.9,'s',.01)],(T,k,t)=>{
    const v=340+.6*(T-15),s=k?680:340;
    return [frame()+by([340,v],(c,j)=>{const y=36+63*j,x=39+Math.min(1,c*t/s)*221;return text(145,y-11,(j?T:15)+' ℃ · '+fmt(c,1)+' m/s',235)+
      cone(22,y+9,0,.55)+l(39,y+9,260,y+9,muted,3)+l(39,y+9,x,y+9,j?ochre:blue,4)+spot(x,y+9,j?orange:blue,6)+
      tag(310,y+7,fmt(s/c)+' s',83,j?ochre:blue)})+tap(1,1-k,b(255,29,9,103,slate,4)+text(173,149,s+' m · 点击终点换路程',241))+rail(0,T,0,30,176,26,135)+rail(2,t,0,2.2,176,202,132)+
      r(k+1,j=>d(240+j*9,71,3,blue)),
      '观察 '+fmt(t)+' s，走 '+s+' m 需要 '+fmt(s/v,4)+' s。与 15 ℃ 相比，用时差 '+mag(s/v-s/340)+' s。',
      '相同距离下，用时＝路程÷速度。温度较高时，空气中声速通常较大。标出的时间是走完全程所需时间。'];
  });
  add(3524,'声呐 · 深度与双程','拖动海底，追踪向下和向上的声脉冲。水中声速按 1500 m/s。',[],(m,k)=>{
    const h=100*k,y=36+22*k,t=m*h/6000;
    return [frame(ice)+b(4,31,192,125,blue,6)+r(5,j=>l(6,58+22*j,180,58+22*j,sea,1,'3 4'))+
      p('M43 16H148L134 31H57Z',navy)+b(75,5,41,13,paper)+arrow(72,36,72,y,gold)+arrow(117,y,117,36,aqua)+
      spot(m<=4?72:117,36+22*k*(1-Math.abs(4-m)/4),orange,7)+p('M5 '+y+'H196V156H5Z',ochre)+grip(165,y,1,22,true)+
      panel(203,11,150,'探头至底面',h+' m')+panel(203,75,150,m===8?'收到回波':m===4?'刚到海底':m<4?'向下':'向上',fmt(t,4)+' s')+
      text(276,149,'全程 '+h*2+' m',137)+rail(0,m,0,8),
      '第 '+m+' 格，已走 '+m*h/4+' m，经过约 '+fmt(t,4)+' s。去、回共 '+2*h+' m。',
      '反射瞬间，声波走过的距离恰好等于探头距底 '+h+' m。接收时须把累计路程除以二才得到这个距离。'];
  });
  add(687,'频率 · 两把不同的时标','用不同的时间窗看两个独立正弦信号。拖动频率并点击时标，判断听到的音调由哪一条决定。无声示意。',[C('横轴时间窗',['原长','一半'])],(a,f,k)=>{
    const m=k?2:1;
    return [frame()+by([a,f],(v,j)=>{
      const y=35+96*j,cycles=v*(j?.004:.01)/m;
      return graph(7,y,231,54/2)+tap(2,1-k,wave(7,y,231,19,cycles,j?teal:orange)+b(7,y-25,231,50,'transparent'))+
        panel(244,y-27,108,j?'载频 · kHz':'基频 · Hz',v)+text(291,y+47,(j?4/m+' μs':10/m+' ms'),111)+
        (j?rail(1,v,500,1500,176,24,192):rail(0,v,100,500,80,24,192))
    }),'上窗 '+fmt(a*.01/m)+' 周期，下窗 '+fmt(f*.004/m)+' 周期。载频 '+f*1000+' Hz，声音基频 '+a+' Hz。',
      '1 ms 等于 1000 μs。上图是声音，下图是传递信息所用的高频载波。只改载频不会使这里的声音升调。'];
  });
  add(869,'电磁波 · 跟着波峰走','横轴为真空中的距离，拖动频率和时刻。波速按 3×10⁸ m/s。比较同一时刻相邻波峰的间隔。',[R('时刻',0,3,0,'ns',.05)],(f,t)=>{
    const L=300/f,x=18+105*.3*t,dx=105*L;
    return [frame()+graph(18,93,315,55,6)+wave(18,93,315,37,3/L,blue,90-f*.36*t)+
      arrow(x,39,x+dx,39,ochre,2)+spot(x,56,orange,6)+spot(x+dx,56,orange,6)+text(x+dx/2,26,fmt(L)+' m',91)+
      r(4,j=>text(18+105*j,143,j+' m',36,slate,12))+rail(0,f,300,900,176,24,147)+rail(1,t,0,3,176,213,121),
      '频率 '+f+' MHz，波长 300 ÷ '+f+' ≈ '+fmt(L,4)+' m。经过 '+t+' ns，标记波峰前进 '+fmt(.3*t)+' m。',
      '相同波速下，提高频率会缩短波长。改时间使波形沿横轴移动，波峰间距保持不变。'];
  });


  // Transducers: the coil moves with the diaphragm, while output is set by its speed.
  const winding=(x,y,w,h,n,colour=orange)=>at(x,y,r(n,j=>e((j+.5)*w/n,0,w/n*.56,h,'none',colour,2.5)));
  for(const [i,prompt] of [[716,'拖动振动相位，找膜片换向时刻。再找输出最大的时刻。'],[842,'点线圈切换连接。比较膜片仍在振动时，线圈能否相对磁体运动。'],[736,'在波峰切断输入，观察纸盆和空气。这里按低频近似，忽略惯性和相位延迟。'],[3499,'逐格拖动电信号。往复运动与留在前方对空气的影响有什么不同？']]){
    const sp=i===736||i===3499,steps=i===3499;
    add(i,sp?'剖开扬声器':'动圈话筒 · 膜片与感应电压',prompt+' 波形按峰值归一，竖线标示当前时刻。',i===716?[C('麦克风接线',['正接','反接'])]:[],(a,k)=>{
      const A=steps?a*45:a,stop=steps&&k,dis=stop?1:sp&&k?0:sin(A),coil=!sp&&k&&i===842?0:dis,
        u=sp?dis:i===842&&k?0:cos(A)*(k?-1:1),x=86+dis*10,h=77+coil*10,X=222+122*A/360;
      return [frame()+b(7,11,199,134,paper,6)+b(16,51,60,61,navy)+b(36,64,57,35,ice)+b(25,74,46,15,blood)+
        l(90,20,90,144,muted,2,'3 4')+(i===842&&k?'':l(h,82,x+5,82,slate,6))+
        (sp?p('M'+x+' 69l27 -36v97l-27 -36Z',blue,navy,2):'')+
        e(x+(sp?27:5),81,4,49,sea,blue,2)+tap(1,+!k,winding(h-35,81,35,15,6)+b(40,60,42,44,'transparent'))+
        airPart(131,82,66,steps&&k||sp&&k?0:4,A,6)+text(51,30,'磁体',81)+text(155,134,sp?'空气':'声输入',80)+
        text(283,26,sp?'输入电流':'感应电压',129)+graph(222,67,122,30)+
        trace(222,67,122,q=>22*(sp?k?stop?1:0:sin(q*360):i===842&&k?0:cos(q*360)*(k?-1:1)))+
        l(X,36,X,97,ochre,1.6)+spot(X,67-u*22,orange,5)+tag(282,123,mag(u),119)+rail(0,a,0,steps?8:360),
        (steps?'第 '+a+' 格。':'相位 '+A+'°。')+'膜片位移 '+mag(dis)+'，线圈位移 '+mag(coil)+'，'+(sp?'驱动电流 ':'输出电压 ')+mag(u)+'。'+(i===842&&k?'线圈脱开。':i===716&&k?'输出反接。':''),
        sp?'磁场对通电线圈的作用力随电流改变，带动纸盆推动空气。恒定偏移不能产生持续的振动。':'声波带动膜片。接合时线圈在固定磁场中运动，感应电压与速度成正比，中点处绝对值最大，两端瞬时为零。接线反向，读数变号。'];
    });
  }
  const rotor=(x,y,a,f=0,c=orange,size=1)=>at(x,y,
    d(0,0,58,navy)+r(12,j=>at(0,0,b(-4,-56,8,12,j===0?gold:slate,2),1,j*30+f))+
    d(0,0,42,paper)+at(0,0,b(-16,-37,32,73,c,10,navy,2)+d(0,-28,5,ivory)+d(0,0,12,navy)+d(0,0,5,muted),1,a),size);
  add(706,'转了几周 · 交流发电机','从线圈法线与磁场平行开始，拖过完整一周。电阻负载、理想双极模型。再改变转速，比较相同转角的用时。',[R('每秒转数',1,4,2,'周')],(n,v)=>{
    const x=143+8.25*n,y=85-9*v*sin(n*90);
    return [frame()+rotor(70,77,n*90)+graph(143,85,198,48,6)+wave(143,85,198,9*v,6,blue)+spot(x,y,orange,6)+
      text(239,22,'横轴从 0 到 6 周',199)+text(69,153,n*90+'°',96)+text(245,153,fmt(n/4/v)+' s',157)+rail(0,n,0,24),
      '已转 '+fmt(n/4)+' 周，用时 '+fmt(n/4/v)+' s。经过正负峰共 '+Math.floor((n+1)/2)+' 个。当前相对电流 '+mag(v*sin(n*90))+'。',
      '每周对应一个周期，半周后方向相反。相同转角下，增加匀速转动的速度，用时缩短，电流峰值也增大。'];
  });
  for(const i of [115,3582])add(i,'参照系 · 轴和外壳谁在转',i===115?'转动镜头，再单独转轴。对比壳上的黄色标记与轴上的白点。':'这台发电机由磁体随轴转动。转动输入轴，观察左右固定线圈。再整体旋转视野复核。',i===115?[]:[R('镜头角',0,180,0,'°',5)],(a,f)=>{
    const mag=i===3582;
    return [frame()+(mag?at(83,80,d(0,0,70,navy)+d(0,0,64,paper)+
      winding(-61,0,16,24,3)+winding(45,0,16,24,3)+at(0,0,b(-43,-13,44,26,blood)+b(0,-13,43,26,blue)+text(-26,5,'N',19,paper)+text(26,5,'S',19,paper)+d(0,0,6,slate),1,a)+d(0,-67,4,gold),1,f):rotor(83,80,a+f,f,orange,1.16))+
      panel(163,13,88,'机壳',f+'°')+panel(257,13,95,'转子',f+a+'°')+panel(163,77,189,'相对外壳',(f+a)+' − '+f+' = '+a+'°')+
      rail(0,a,0,mag?360:180,176,24,139)+rail(1,f,0,180,176,206,129),
      '机壳与镜头标记角 '+f+'°，转子累计 '+(a+f)+'°。转子相对机壳转过 '+a+'°。',
      '调整画面带来的共同角度相减抵消。'+(mag?'本例磁体随轴转，线圈相对机壳不动。':'相对机壳不动的部分叫定子，绕轴转动的是转子。')];
  });
  add(717,'轴带动车轮 · 传动比','点传动带接合或分开。理想传动，无打滑或惯性。电机轴每两周带动车轮一周。',[R('轮半径',2,5,3,'cm')],(n,k,a)=>{
    const s=k?0:n/2,r=20+5*a;
    return [frame()+rotor(53,76,n*360,0,orange,.71)+wheel(190,76,s*360,r/21)+d(53,76,11,muted,navy,2)+d(190,76,22,sky,navy,2)+
      l(190,76,190+20*sin(s*360),76-20*cos(s*360),orange,4)+tap(1,1-k,
        p(k?'M53 65L116 84L140 119M190 98L155 125':'M53 65L190 54A22 22 0 0 1 190 98L53 87A11 11 0 0 1 53 65','none',ochre,4)+b(73,55,89,48,'transparent'))+
        panel(244,19,107,'轮转',fmt(s)+' 周')+panel(244,86,107,'行驶',fmt(2*Math.PI*a*s,1)+' cm')+
        text(55,143,'电动机',96)+text(188,143,k?'已分离':'已接合',128)+rail(0,n,0,4),
        '轴转 '+n+' 周，轮转 '+s+' 周。半径 '+a+' cm，行驶约 '+fmt(2*Math.PI*a*s,2)+' cm。',
        '电动机将电能转化为机械能。接合时，行驶距离＝车轮周长 × 轴转数 ÷ 2。分开时这里的车轮保持静止。'];
  });
  add(3247,'能量分账 · 驱动与传动','以这一段输入为 100 份，点击切换所追踪的环节。粗细表示相对份额。',[R('本段输入',50,200,100,'J',10)],(k,v,Q)=>{
    const a=Q*v/100;
    return [frame()+l(20,80,135,80,tan,10+Q*.13)+tap(0,1-k,
      (k?wheel(120,80,45,1.35):rotor(120,80,90,0,orange,.64)))+
      (v?p('M146 82Q169 82 174 55T213 40','none',teal,v*.25):'')+(100-v?p('M146 82Q169 82 174 108T213 129','none',orange,(100-v)*.25):'')+
      text(57,39,k?'转动输入':'电能输入',94)+text(63,124,Q+' J',95)+panel(218,11,136,k?'带动小车':'转动输出',fmt(a)+' J',jade)+
      panel(218,102,136,'发热、声音等',fmt(Q-a)+' J',ochre)+rail(1,v,0,100),
      (k?'传动段':'电机段')+'输入 '+Q+' J，主输出占 '+v+'%，即 '+fmt(a)+' J，其他去向共 '+fmt(Q-a)+' J。',
      '每段分别记账。主输出与其他去向之和等于该段输入。这里的比例是用于练习的假设值。'];
  });
  add(2917,'电机 · 通电与磁体位置','拖动时刻并改变磁体位置。模型含换向器，忽略惯性。每格转角仅作相对示意。',[],(on,k,n)=>{
    const speed=on*[50,20,0][k],a=n*speed;
    return [frame()+tap(0,1-on,rotor(123,76,a,0,on?orange:slate,.84)+l(76,13,99,13,navy,3)+l(99,13,133,on?13:4,orange,4)+l(133,13,161,13,navy,3))+
      tap(1,(k+1)%3,r(2,j=>at(123+(2*j-1)*(k===2?98:69+22*k),76,k===2?d(0,0,14,'none',slate,2):b(-16,-26,32,52,j?blue:blood)+text(0,5,j?'S':'N',24,paper))))+
      panel(242,10,107,'每格',speed+'°')+panel(242,79,107,'累计',a+'°')+text(118,147,'第 '+n+' 格 · '+['近','远','已移走'][k],206)+rail(2,n,0,6),
      (on?'接通':'断开')+'，磁体'+['靠近','较远','移走'][k]+'。示意转速 '+speed+'°/格，第 '+n+' 格累计 '+a+'°。',
      '模型中通电线圈与外部磁场共同作用才能持续转动。通电并保持其余条件不变时，比较远近两组。'];
  });
  const conductor=(x,y,k)=>d(x,y,10,paper,navy,2)+(k?l(x-4,y-4,x+4,y+4,navy,2.2)+l(x-4,y+4,x+4,y-4,navy,2.2):d(x,y,3,navy));
  add(740,'刚过平衡位置','拖过中线，看两力作用线。磁场向右。正对转轴观察，点表示电流向外，叉表示向里。',[],(a,k)=>{
    const x=89+50*sin(a),y=78-50*cos(a);
    return [frame()+l(89,7,89,150,muted,2,'4 3')+l(x,y,178-x,156-y,blue,5)+d(89,78,7,navy)+
      r(2,j=>{const X=j?178-x:x,Y=j?156-y:y,inside=(a>0)!==!!j;return arrow(X,Y,X,Y+(inside?23:-23),coral)+conductor(X,Y,inside)})+
      panel(176,8,175,'力臂相对值',fmt(Math.abs(sin(a))))+tabs(1,k,['转动','静放'],93,173,180)+
      (k?d(265,134,6,muted):arrow(212,134,318,134,teal,5))+rail(0,a,-45,45),
      '偏离 '+a+'°，转矩大小按峰值归一为 '+fmt(Math.abs(sin(a)))+'。'+(k?'从此处静止释放。':'已带有转速。'),
      '平衡位置两力共线，瞬时转矩为零。正在转动的线圈可因惯性通过，从这里静止释放则没有启动转矩。过线换向维持转动趋势。'];
  });
  add(110,'起转条件 · 逐项排查','调节起始角和起转阻力矩。点线圈切换磁场，点右下角接通或断开。力矩采用相对单位。',[],(a,f,k,off)=>{
    const m=off?0:(k?5:10)*sin(a),go=m>f+1e-8;
    return [frame()+tap(2,1-k,d(79,77,63,paper)+r(k?2:5,j=>arrow(24,30+j*(k?88:22),133,30+j*(k?88:22),muted,2))+
      l(79,18,79,138,slate,1,'4 3')+at(79,77,b(-5,-49,10,98,blue)+d(0,0,9,navy),1,a))+
      by([m,f],(z,j)=>text(250,25+j*49,(j?'阻力 ':'驱动 ')+fmt(z,2),169)+l(175,42+j*49,331,42+j*49,muted,8)+
        (z?l(175,42+j*49,175+15.6*z,42+j*49,j?orange:teal,8):''))+grip(175+15.6*f,91,1,15.6)+tabs(3,off,['通路','断路'],133,164,186)+rail(0,a,0,90),
      a+'°，'+(k?'弱场':'正常磁场')+'，'+(off?'断开':'接通')+'。驱动 '+fmt(m)+'，阻力 '+f+'，'+(go?'能起转。':'不足以起转。'),
      '本例接通时驱动力矩＝'+(k?5:10)+' × sin(起始角)。必须超过起转阻力矩才能起动。两力矩相等时仍未超过阻力。'];
  });
  add(376,'从两条力臂看转动','点击导线或磁场箭头反向，拖动两作用线间距。上方导线的电流用点表示向外、叉表示向里。',[],(I,B,g)=>{
    const s=I===B?-1:1;
    return [frame()+tap(1,1-B,r(5,j=>arrow(22+j*38,B?18:143,22+j*38,B?143:18,sea,2))+b(9,6,166,140,'transparent'))+
      tap(0,1-I,r(2,j=>{const x=96+(g>1?0:j?17:-17),y=80+(j?1:-1)*g*7;return arrow(x,y,x+s*(j?-46:46),y,coral,4)+conductor(x,y,j?!I:I)}))+
      panel(197,12,155,'上方受力',s<0?'向左':'向右')+panel(197,83,155,'合力矩大小',g+' × F')+rail(2,g,0,8),
      '上方电流向'+(I?'里':'外')+'，磁场向'+(B?'下':'上')+'。间距 '+g+'，'+(g===0?'力矩为零。':s<0?'逆时针。':'顺时针。'),
      '只反转一项，两个力都反向。电流、磁场同时反向会恢复原来方向。力偶的转矩大小等于单个力大小乘以作用线间距。'];
  });


  const pole=k=>k?'S':'N',magnet=(x,y,k,q=1)=>at(x,y,
    b(-53,-15,106,30,k?blood:blue,5)+b(-53,-15,53,30,k?blue:blood,3)+
    text(-37,5,pole(k),23,paper)+text(37,5,pole(!k),23,paper)+b(k?23:-46,10,20,2,paper),q);
  const needle=(x,y,a,q=1)=>at(x,y,d(0,0,28,paper,slate,1.6)+r(8,j=>at(0,0,l(0,-24,0,-27,muted,2),1,j*45))+
    at(0,0,p('M-7 0L0 -23L7 0Z',blood)+p('M-7 0L0 23L7 0Z',blue),1,a)+d(0,0,3,paper,navy,1.5),q);
  function flux(n,k,filings=false){
    return r(2,m=>r(n,j=>{
      const h=(m?1:-1)*(34+j*40/(n-1)),w=85+j*58/(n-1);
      return p('M116 82C'+(180-w)+' '+(82+h*4/3)+' '+(180+w)+' '+(82+h*4/3)+' 244 82','none',filings?slate:teal,1.6)+
        (filings?'':arrow(k?188:172,82+h,k?172:188,82+h,jade,2));
    }));
  }
  for(const [i,prompt]of [[32,'先用右侧磁针红端读方向。点线圈换两端标注，核对上方箭头与标注是否一致。'],[718,'动笔时想多画几条线，P 点的场会变强吗？再翻转磁体，找出真正改变方向的操作。'],[734,'点中央器件比较条形磁体和通电螺线管。把磁感线出口换到另一侧，追踪红端如何偏转。'],[173,'先看模拟铁屑条纹，再在上方放入磁针。哪一种能给出磁场方向？磁极标记已遮住。'],[341,'点六个测点移动磁针。对照红端和该处曲线的切向，再隐藏磁感线，观察针是否仍指向原方向。']]){
    const scan=i===341,fil=i===173,inkLines=i===718;
    add(i,'沿磁体外部找方向',prompt+' 忽略地磁场，曲线仅示走向。',fil?[C('磁针位置',['上方','右侧'])]:[],(a,h,j)=>{
      const k=scan||inkLines||i===734?h:a,m=i===32?h:k,coil=i===32||i===734&&a,
        left=116*.75**3+3*66*.25*.75**2+3*294*.75*.25**2+244*.25**3,turn=Math.atan((3*(64-114)*.625+12*114*.1875)/108)*180/Math.PI,loc=[[33,82,-90],[left,41.5,turn],[180,28,90],[360-left,41.5,180-turn],[327,82,-90],[180,136,90]];
      const body=magnet(180,82,m,1.31)+(coil?winding(143,82,74,23,10,tan):'');
      let shape=frame()+(scan&&j?'':flux(inkLines?a:5,k,fil));
      if(fil)shape=frame()+r(2,u=>r(5,v=>r(17,z=>{
        const s=(z+1)/18,h=(u?1:-1)*(34+10*v),w=85+14*v,x=116*(1-s)**3+3*(180-w)*s*(1-s)**2+3*(180+w)*s*s*(1-s)+244*s**3,y=82+4*h*s*(1-s),
          dx=3*(64-w)*((1-s)**2+s*s)+12*w*s*(1-s);
        return at(x,y,l(-4,0,4,0,slate,1.7),1,Math.atan2(4*h*(1-2*s),dx)*180/Math.PI)
      })))+tap(0,1-a,b(102,60,156,44,navy)+text(180,87,'遮住两极',119,paper));
      else shape+=tap(i===734?0:1,+!(i===734?a:h),body);
      if(scan)shape+=by(loc,([x,y,a0],q)=>tap(0,q,q===a?needle(x,y,a0+180*k,.82):pin(x,y,q+1)));
      else if(fil)shape+=tap(2,1-j,h?needle(j?321:180,j?82:28,(j?-90:90)+k*180,.91):pin(j?321:180,j?82:28,'＋'))+
        tabs(1,h,['铁屑','放针'],178,7,193)+tabs(0,a,['原极性','翻转'],178,207,147);
      else shape+=needle(319,82,180*k-90)+(inkLines?text(318,45,'P',40)+rail(0,a,2,6,178):tabs(i===32?0:1,k,i===32?['上方向右','上方向左']:['左端出发','右端出发'],178));
      return [shape+(scan?tabs(2,j,['画出曲线','隐去曲线'],178):''),
        (scan?'第 '+(a+1)+' 点，'+(j?'已隐去':'已显示')+'曲线。':inkLines?'外部共画 '+a*2+' 条曲线。':fil?(j?'右侧':'上方')+(h?'有磁针。':'预留针位。'):(coil?'线圈':'条形磁体')+'左标 '+pole(m)+'。')+
        (fil&&!h?(a?'翻转后':'翻转前')+'的铁屑没有箭头。':'左端实际为 '+pole(k)+'。'+(i===32?m===k?'标注吻合。':'标注矛盾。':'红端表示局部方向。')),
        (fil?'铁屑大致沿磁场排列，翻转后仍不能从条纹本身读出方向。':inkLines?'换一种取线数量不会改变同一测点的磁场。':i===734?'外部方向和大致形状相似，不能推出磁场强弱处处相等。':'')+
        '外部磁感线从 N 极指向 S 极。静止磁针 N 端顺着当地磁感线的切向。'];
    });
  }
  add(109,'正对线圈端面','点绕线、电流或画面。始终看同一端，区分真的换向和只是图纸转了半圈。',[],(a,u,t)=>{
    const rev=a!==u;
    return [frame()+tap(2,1-t,at(91,85,d(0,0,71,paper)+r(5,j=>d(0,0,43+j*5,'none',tan,2))+
      r(3,j=>at(0,0,arrow(rev?-14:14,-53,rev?14:-14,-53,navy,5),1,j*120))+
      b(-63,-63,13,13,orange,2)+tag(0,0,pole(rev),52,rev?blue:blood),1,t*180))+
      text(257,25,rev?'顺时针':'逆时针',150)+tabs(0,a,['原绕向','反绕'],60,171,182)+tabs(1,u,['原电流','反向'],102,171,182)+
      tabs(2,t,['原画面','半圈'],145,171,182)+text(180,187,'观察端面 · '+(rev?'电流顺时针':'电流逆时针'),315),
      (a?'反绕':'原绕向')+'，'+(u?'反接':'原接法')+'，纸面转 '+180*t+'°。此端为 '+pole(rev)+' 极。',
      '四指沿常规电流方向弯曲，右手拇指指向 N 极。正看该端，逆时针对应 N 极。只转动图纸不会使实际绕行方向反转。'];
  });
  for(const i of [129,2887,351]){
    const cars=i===351;
    add(i,cars?'两车之间 · 一对磁力':'两极之间 · 排斥和吸引',cars?'右向为正。右车滑块给出力的大小。拖动它，比较两支箭头。再将中间极性改为相异。':'点击两端改变朝向。箭头只示作用趋势。'+(i===129?'换成软铁块，再看吸引是否足以说明对方是磁体。':'拖动间距，比较只改距离能否翻转作用方向。'),cars?[C('相对端',['同名','异名'])]:i===129?[R('示意间隔',1,6,4,'格')]:[],(a,k,n)=>{
      const A=cars?0:a,x=cars?82:117-7*n,s=A===k?1:-1,v=cars?a*57:43;
      return [frame()+by([A,k],(h,j)=>{const u=j?360-x:x,g=j?1:-1;
        return (cars?wheel(u-31,116,0,.79)+wheel(u+31,116,0,.79)+b(u-56,100,112,12,slate):'')+
          arrow(u,47,u+v*g*s,47,j?teal:ochre,4)+
          tap(cars?1:j,cars?1-k:h===0?1:0,h===2?b(u-53,69,106,32,slate)+text(u,90,'软铁',101,paper):magnet(u,85,j?h:!h))})+
        text(180,23,s>0?'相斥':'相吸',178)+text(180,149,cars?'左 '+mag(-s*a)+' N    右 '+mag(s*a)+' N':'相隔 '+n+' 格 · '+pole(A)+' 对 '+(k===2?'软铁':pole(k)),245)+
        (cars?rail(0,a,.2,1):i===129?tabs(1,k,['左端 N','左端 S','软铁块']):rail(2,n,1,6)),
        (cars?'右车 '+mag(a*s)+' N，左车 '+mag(-s*a)+' N。':'间距 '+n+' 格，'+pole(A)+' 极对'+(k===2?'软铁块':pole(k)+' 极')+'。')+(s>0?'相互排斥。':'相互吸引。'),
        cars?'磁力无需接触就能产生。两力同时作用在不同物体上，大小相同、方向相反。':'同名磁极相斥，异名磁极相吸。软铁也可能被吸引，仅凭吸引无法确定另一物体原先是否有磁性。'];
    });
  }
  add(162,'匝数和电流 · 安匝数','一圈示意 10 匝。拖动匝数和电流，看励磁量表。固定铁芯与长度，不考虑剩磁和饱和。',[],(N,I)=>{
    return [frame()+b(29,46,296,44,slate)+winding(45,68,265,37,N/10)+r(2,j=>l(48,116+8*j,48+I*243,116+8*j,blue,4))+
      text(179,20,N+' 匝 × '+I+' A',298)+text(182,148,'励磁 '+fmt(I*N)+' 安匝',305)+rail(0,N,40,160,177,26,136)+rail(1,I,0,1,177,210,124),
      N+' × '+I+' = '+fmt(I*N)+' 安匝。电流增加 0.1 A 可增加 '+fmt(N*.1)+' 安匝。',
      '固定匝数增大电流，或固定非零电流增加匝数，励磁作用都增大。安匝数不能直接换算为吸起物体的质量。'];
  });
  for(const i of [688,3440]){
    const z=i===688,D=z?[[50,'0.3 A','A',12],[100,'0.3 A','A',18],[100,'0.5 A','A',24]]:[[20,'低','A',5],[40,'高','A',12],[40,'低','A',8],[40,'低','B',9]];
    add(i,'电磁铁 · 哪一组可排除干扰','样例记录中，线圈画一圈代表十匝，底部每粒代表一枚同规格铁片。切换两份记录和比较指标，判断能否单独归因于匝数。',[C('强调',['匝数','供电','铁芯'])],(k,v)=>{
      const pair=z?[[0,1],[0,2],[1,2]][k]:[0,k+1],[a,h]=pair.map(j=>D[j]),lab=['匝数','供电','铁芯'];
      return [frame()+by(pair,(q,j)=>{const [n,s,w,N]=D[q];return at(8+175*j,7,
        b(0,0,168,120,paper)+text(84,19,'甲乙丙丁'[q]+' · '+n+' 匝 · '+s+' · 芯 '+w,160)+
        b(12,38,142,25,w==='A'?slate:plum)+winding(35,51,98,21,n/10)+r(N,u=>b(10+12*(u%12),78+Math.floor(u/12)*9,9,6,navy,2))+
        text(83,112,N+' 枚',130)+b([38,90,131][v],2,[49,37,34][v],24,'none',3,ochre,2))})+
        tabs(1,v,lab,145)+tabs(0,k,z?['甲与乙','甲与丙','乙与丙']:['甲与乙','甲与丙','甲与丁'],180),
        '比较'+lab[v]+'，'+a[v]+' 与 '+h[v]+'。吸起 '+a[3]+'、'+h[3]+' 枚，后者是前者的 '+fmt(h[3]/a[3],2)+' 倍。',
        (a[1]===h[1]&&a[2]===h[2]?'只有圈数不同，适合比较匝数的影响。':'无法单独归因于匝数。')+'发生改变的有'+lab.filter((q,j)=>a[j]!==h[j]).join('、')+'。'];
    });
  }
  add(217,'断电、正接与反接','直导线在磁针正上方，朝北为上。点三份记录，检查外来磁场是否保持一致。角度只示意趋势。',[],(k,h)=>{
    const A=[0,-39,39][k]+(h?[15,29,-31][k]:0);
    return [frame()+needle(91,82,A,2.18)+dim(l(91,14,91,149,blue,4),.44)+(k?arrow(118,k===1?110:52,118,k===1?52:110,teal,3):'')+
      tap(1,1-h,h?magnet(258,44,0,.82):b(201,23,114,44,'none',5,slate,2)+text(258,49,'已移走磁扣',110))+
      panel(174,80,172,'磁针红端',A?A>0?'偏东':'偏西':'朝北')+tabs(0,k,['断开','电流向北','电流向南']),
      ['断电','电流向北','电流向南'][k]+'，'+(h?'磁扣位置也有变化':'磁扣已移走')+'。红端'+(!A?'朝北':A>0?'偏东':'偏西')+'。',
      h?'同时改变了外来磁场与导线电流，无法单独解释偏转。':'在同一位置，断电与通电对照显示电流可产生磁场。电流反向，导线产生的磁场方向也反向。'];
  });
  add(697,'磁偏角 · 比较两地记录','地理北为零，偏东记正、偏西记负。让两地记录共用同一北向，比较二者的夹角。',[],(a,beta)=>{
    const v=Math.abs(a-beta);
    return [frame()+d(106,146,6,navy)+p('M49 32Q106 6 163 32','none',muted,2)+l(106,18,106,145,slate,1.5,'3 2')+
      by([a,beta],(A,j)=>arrow(106,146,106+sin(A)*(124-j*26),146-cos(A)*(124-j*26),j?blue:orange,4))+
      text(34,49,'西',38)+text(176,49,'东',36)+panel(211,12,138,'甲与乙',v+'°')+
      text(277,98,'甲 '+mag(a)+'°',128,ochre)+text(277,132,'乙 '+mag(beta)+'°',128,blue)+
      rail(0,a,-15,15,177,23,132)+rail(1,beta,-15,15,177,207,129),
      '甲 '+mag(a)+'°、乙 '+mag(beta)+'°，两方向夹角 '+v+'°。甲乙偏角大小分别为 '+Math.abs(a)+'°、'+Math.abs(beta)+'°。',
      '先统一参考方向，再将带符号的两个偏角相减后取绝对值。两地分别偏东、偏西时，两数的绝对值相加。'];
  });
  add(703,'测点 P · 看得见的偏转','地磁的水平分量指向上方。点磁体切换极性，或移走磁体。观察小磁针红端和两个分量的合成。',[R('磁体在 P 处的相对分量',1,4,2)],(k,h)=>{
    const n=[0,-h,h][k],a=Math.atan(n/2)*180/Math.PI;
    return [frame()+tap(0,(k+1)%3,k?magnet(67,89,k===2):b(10,73,106,31,'none',5,slate,2)+text(63,94,'放入磁体',95))+
      needle(170,87,a,1.45)+arrow(282,109,282,75,blue)+(k?arrow(282,75,282+15*n,75,ochre):'')+
      arrow(282,109,282+15*n,75,jade,2)+text(282,138,'分量合成',136)+text(173,23,'地磁北向 ↑',190)+
      tabs(0,k,['移走','左 N','左 S'],176,6,192)+rail(1,h,1,4,176,224,108),
      ['移走磁体','左端 N','左端 S'][k]+'，设磁体相对分量为 '+h+'，测点实际横向分量 '+mag(n)+'，磁针偏角约 '+mag(+a.toFixed(1))+'°。',
      '直接看到的是磁针方向改变。磁场用来解释这种偏转，磁针最终沿合磁场方向静止。'];
  });
  add(711,'两种电磁现象 · 并排对照','左侧只改变导线电流，右侧只改变磁体运动。磁体始终在闭合线圈同一侧。表针只表示有无电流及相对方向。',[],(k,h)=>{
    return [frame()+tap(0,1-k,b(8,7,135,142,paper)+needle(75,64,k?-45:0,1.35)+
      l(20,17,20,106,slate,4)+(k?arrow(20,79,20,45,orange):'')+text(76,132,'电流的磁效应',122))+
      tap(1,(h+1)%3,b(152,7,201,142,paper)+p('M222 63A36 36 0 0 1 294 63Z',ice,slate,2)+
      arrow(258,61,258+21*[0,1,-1][h],36,coral,2)+l(244,63,244,82,slate,2)+l(277,63,277,82,slate,2)+winding(240,96,46,17,6)+
      magnet(197,95,0,.61)+(h?arrow(h===1?178:218,69,h===1?218:178,69,jade):'')+text(257,135,'电磁感应',142))+
      tabs(0,k,['断电','通电'],177,5,140)+tabs(1,h,['静止','靠近','远离'],177,151,205),
      '左侧'+(k?'通电，针偏转':'断电，针回正')+'。右侧磁体'+['静止','靠近','远离'][h]+'，'+(h?'表针向'+(h===1?'右':'左')+'偏。':'无持续偏转。'),
      '电流能产生磁场。另一个问题是，穿过闭合线圈的磁通量变化才会引起感应电流，运动方向反转时表针反偏。'];
  });
  add(713,'磁针方向 · 转动北标','点左图改变图例北向，点右图改变磁针红端。用图例把纸面方向换成地理方向。',[],(a,h)=>{
    const name='北东南西'[(h-a+4)%4];
    return [frame()+tap(0,(a+1)%4,d(84,78,59,paper)+at(84,78,arrow(0,27,0,-39,navy,5),1,90*a)+
      text(84+50*sin(a*90),83-50*cos(a*90),'北',29))+
      tap(1,(h+1)%4,needle(266,78,h*90,2.01))+text(84,154,'图例',89)+text(266,154,'测点 P',140)+
      tabs(0,a,['上','右','下','左'],181,4,168)+tabs(1,h,['上','右','下','左'],181,186,169),
      '地理北朝'+ '上右下左'[a]+'，红端朝'+'上右下左'[h]+'，此处场指向地理'+name+'方。',
      '静止小磁针的 N 端所指为当地磁场方向。把图例北向依次顺时针转四分之一周，就是东、南、西。'];
  });
  add(722,'条形磁体 · 移动观察框','拖动方框比较中央和两端的铁屑条纹。再揭开标记，哪一条证据能判断南北极？',[],(x,k)=>{
    return [frame()+r(7,j=>r(2,q=>r(1+2*Math.abs(j-3),u=>at(43+46*j+15*cos(u*128),78+(q?1:-1)*(33+3*u),l(-5,0,5,0,slate,2),1,(j-3)*(q?16:-16)))))+
      tap(1,1-k,k?magnet(180,78,0,2.75):b(33,52,294,52,navy)+text(180,83,'点击揭开标记',190,paper))+
      b(158+46*x,15,44,124,'none',3,ochre,3)+rail(0,x,-3,3,176,42,276),
      '位置 '+mag(x)+'，条纹示意 '+(2+4*Math.abs(x))+' 条。'+(k?'已揭开，左 N 右 S。':'极性已遮住。'),
      '两端通常比中部吸引铁屑明显。两端都能吸引铁屑，单凭疏密无法分清 N、S。线条数量不代表磁场强度的单位。'];
  });
  add(730,'环形磁体 · 两处间隙','点顶环或中环翻面。支架固定磁环，观察相邻两面各有什么相互作用趋势。',[],(m,u)=>{
    const ns=[u,m,0],effects=[u!==m,m!==0];
    return [frame()+l(79,11,79,151,slate,9)+by(ns,(a,j)=>{
      const y=29+55*j,g=e(79,y+6,52,16,a?blood:blue)+e(79,y-4,52,16,a?blue:blood)+e(79,y-4,15,7,slate)+text(47,y+1,pole(a),25,paper)+text(96,y+18,pole(!a),25,paper);
      return j===2?g:tap(1-j,1-a,g)
    })+by(effects,(k,j)=>{const y=54+55*j;return r(2,q=>arrow(166,y+(q?11:-11),166,y+(q?1:-1)*(k?25:0),k?coral:jade,3))+
      tag(269,y,pole(!ns[j])+' 对 '+pole(ns[j+1])+' · '+(k?'斥':'吸'),145,k?ochre:jade)})+
      tabs(0,m,['中 N','中 S'],179,7,160)+tabs(1,u,['顶 N','顶 S'],179,184,170),
      '中环上端 '+pole(m)+'、顶环上端 '+pole(u)+'，上间隙'+(effects[0]?'相斥':'相吸')+'，下间隙'+(effects[1]?'相斥':'相吸')+'。',
      '每个磁环上、下两面极性相反。先看相邻的下表面和上表面是否同名，再分别判断两处趋势。'];
  });
  add(2888,'轮廓 · 旋转磁体','拖动观察角，对照浅色原位轮廓。闭合孔和开口如何帮助判断形状？',[],(k,a)=>{
    const P=[b(-98,-18,196,36,blue),p('M-47 -47V12A47 47 0 0 0 47 12V-47','none',blue,27),d(0,0,47,'none',blue,32)][k];
    return [frame()+dim(at(180,78,P),.22)+tap(0,(k+1)%3,at(180,78,P+d(k===1?-47:k===2?47:84,k===1?-39:0,6,gold),.85,a))+
      tabs(0,k,['条形','蹄形','环形'],175,5,179)+rail(1,a,-45,45,175,213,120),
      '转过 '+a+'°。'+['长直条，无中孔。','两臂之间有开口。','封闭的环，中央有孔。'][k],
      '转动改变朝向，轮廓特征仍保留。圆点只是跟踪位置的标志，未标示磁极。'];
  });
  add(3603,'等宽窗口 · 磁感线密度','拖动窗口，在同一幅图上数穿过窗中心横线的曲线。整图加密后，比较同一位置。',[],(x,k)=>{
    const n=k?40:20,X=40+35*x,xs=ary(n,q=>12+336*((q+.5)/n)**1.63),m=xs.filter(z=>Math.abs(z-X)<=25).length;
    return [frame()+b(8,9,344,127,paper)+by(xs,z=>l(z,14,z,130,teal,1.8))+
      b(X-25,19,50,102,'#ffc95044',5,ochre,2)+l(X-25,69,X+25,69,navy,2)+
      tag(X,139,m+' 条',61)+rail(0,x,0,8,177,30,173)+tabs(1,k,['疏画','加密'],177,228,125),
      '窗口 '+x+'，整图 '+n+' 条，当前穿过横线 '+m+' 条。',
      '图中左密右疏。同一套取线约定下可按疏密比较。只改变画线密度不会让真实磁场变强。'];
  });


  // A diagrammatic flower. Anatomy, section cuts and developmental stages
  // are separated so a view change is never presented as biological growth.
  const garden=i=>frame('#e9f3ea')+defs(i,[['p','#fff4d7','#fa9676'],['s','#f6fc9c','#a3c451'],['r','#ffa97a','#c84e3b'],['g','#e6f8ad','#659b49'],['d','#fffdc8','#d98a38']]);
  const grain=(x,y,c=tan)=>at(x,y,r(9,j=>d(5*cos(j*40),5*sin(j*40),1.7,c))+d(0,0,5,gold,ochre)+d(1,0,1.8,orange));
  const blossom=(i,x,y,s,male=true,female=true,open=true,mark=-1,control=-1,squash=false)=>{
    const hit=(q,body)=>control<0?body:tap(control,q,body),y0=squash?49:26;
    return at(x,y,l(0,26,0,70,pine,6)+p('M0 47Q-16 14 -58 15Q-24 52 0 51Q28 48 56 16Q25 16 0 47',leaf,pine,1)+
      hit(6,r(2,j=>group(p('M0 37Q-10 -29 -50 -56Q-61 -70 -68 -47Q-99 -54 -69 -16Q-52 20 0 37Z',paint(i,'p'),orange,1.3)+
        p('M-5 30Q-40 0 -58 -40M-6 31Q-50 8 -67 -25','none',orange,1.2),j?'transform="scale(-1 1)"':'')))+
      (male?r(2,j=>{const v=j?-1:1;return hit(1,p('M'+v*8+' 33Q'+v*35+' 16 '+v*34+' -27','none',ochre,4))+hit(0,at(v*34,-29,
        e(-4,0,5,14,gold,ochre)+e(4,0,5,14,tan,ochre)+r(4,z=>d(-4,-9+6*z,2,ivory)),1,v*17))}):'')+
      (female?hit(3,l(0,-47,0,y0,pine,10)+l(1,-46,1,y0,grass,6))+
        hit(2,e(0,-49,17,7,leaf,pine,1.6)+r(5,j=>d(-12+6*j,-54,3,grass,pine)))+
        hit(4,e(0,y0,23,25,paint(i,'g'),pine,2))+
        (open?e(0,y0,17,19,lemon,pine)+hit(5,r(3,j=>e((j===1?-1:1)*5,y0+(j-1)*10,6,5,ivory,ochre))) :''):'')+
      (mark<0?'':target(...[[-34,-30],[-30,-2],[0,-49],[0,-20],[0,y0],[5,y0-10],[-59,-20]][mark],mark===4?27:14)),s);
  };
  const parts=['花药','花丝','柱头','花柱','子房','胚珠','花瓣'];
  const detail=(i,a,open)=>[e(-7,0,8,22,gold,ochre,2)+e(7,0,8,22,tan,ochre,2)+(open?r(3,j=>grain(7,-14+j*14)):r(3,j=>grain(26,-17+j*17))),
    p('M-20 22Q0 17 1 -17','none',ochre,7)+e(1,-21,11,6,gold,ochre),l(0,0,0,24,pine,9)+e(0,0,31,9,grass,pine)+grain(7,-11),
    b(-13,-25,26,50,grass,7,pine,2)+l(0,-23,0,23,ivory,3),e(0,0,26,26,paint(i,'g'),pine,2)+(open?e(0,0,18,19,ivory,pine)+e(3,0,11,8,sand,ochre):''),
    open?e(0,0,25,21,ivory,ochre,2)+e(4,1,16,13,sand)+d(-6,5,4,orange):e(0,0,26,26,paint(i,'g'),pine,2),
    e(0,0,36,19,paint(i,'p'),coral)+p('M-33 0Q0 -18 26 -1M-33 0Q0 0 27 11','none',orange,2)][a];
  for(const i of [1891,1893])add(i,'花的两组结构',i===1891?'南瓜的雌花和雄花分开。点选雄蕊或雌蕊，核对花托下的膨大部分。':'比较同一朵花里能否同时找到雄蕊和雌蕊。查看对应部位的放大图。',[C('视野',['外观','切面'])],(k,a,h)=>{
    const m=i===1891?k:k!==2,f=k!==1,ok=a?f:m;
    return [garden(i)+tap(0,(k+1)%(i===1891?2:3),blossom(i,98,76,.97,m,f,h,a?4:0,-1,i===1891))+
      b(194,8,158,147,paper,12)+tabs(1,a,['雄蕊','雌蕊'],30,195,156)+tap(2,1-h,ok?at(272,87,detail(i,a?4:0,h),1.32):d(272,86,31,ice)+l(254,69,290,104,slate,3))+
      text(272,142,ok?a?h?'子房和胚珠':'可见子房':'花药内有花粉':'该组结构缺失',145)+tabs(0,k,i===1891?['雌花','雄花']:['两性花','雄花','雌花']),
      (m&&f?'两性花':m?'雄花':'雌花')+' · '+(h?'剖开':'外观')+'，'+(a?'雌蕊':'雄蕊')+(ok?'存在。':'缺失。'),
      i===1891?'雌花有子房，具备果实发育的结构基础。具有子房并不表示必然结出果实。':'同一朵花有雄蕊和雌蕊，属于两性花。只具备其中一类的称单性花。'];
  });
  for(const i of [2144,2153])add(i,'花的剖面 · 局部放大',i===2144?'点花上不同结构放大，找出共同组成雄蕊的两部分和组成雌蕊的三部分。':'点子房，打开剖面查看胚珠。再合上观察，分辨藏在里面和没有的区别。',[],(a,k)=>{
    const name=a<2?'雄蕊':a===6?'花冠':a===5?'子房内':'雌蕊',ex=['内有花粉','支撑花药','承接花粉','连接柱头和子房','包着胚珠',k?'位于子房内':'隔着子房壁','花冠的一部分'][a];
    return [garden(i)+blossom(i,96,82,1.05,true,true,k,a===5&&!k?4:a,0)+
      b(195,8,158,145,paper,9)+text(274,30,parts[a]+' · '+name,145)+tap(1,1-k,at(273,80,detail(i,a,k),1.32)+d(273,80,43,'transparent'))+
      text(273,142,ex,145)+tabs(1,k,['外观','打开剖面'],176,188,166)+tap(0,(a+1)%7,tag(92,176,'下一处 › '+parts[(a+1)%7],156)),
      (k?'剖面':'外观')+' · '+parts[a]+'，'+ex+'。'+(a===5&&!k?'请打开剖面。':''),
      a<2?'花药与支持它的花丝组成雄蕊。':a===6?'花瓣围在花蕊外，不能把它当成雄蕊的一部分。':'柱头、花柱和子房组成雌蕊。胚珠位于子房内部，外观未见不能说明没有。'];
  });
  const berryCut=(i,x,y,s,z,k=-1,idx=-1)=>{
    const mark=(a,g)=>idx<0?g:tap(idx,a,g);
    return at(x,y,(z===0?l(0,-65,0,-44,pine,10)+e(0,-62,14,4,grass,pine):l(0,-61,0,-44,pine,8))+
      mark(1,e(0,0,58,52,paint(i,z===2?'r':'g'),z===2?coral:pine,2))+
      mark(0,e(0,0,44,39,z===2?sand:lemon,ivory,3))+
      mark(2,e(0,0,23,30,z===2?tan:grass,ochre,2)+e(0,0,17,25,ivory))+
      mark(3,z===0?spot(0,14,orange,5):at(0,0,p('M-1 16Q-14 0 0 -10','none',pine,5)+e(5,-8,8,12,leaf)+e(-8,-8,6,11,grass),z===1?.62:1))+
      (k<0?'':k===0?target(0,0,61):target(...[[0,0],[50,0],[0,0],[0,z===0?14:0],[20,-4]][k],k===2?31:k===3&&z?20:11)),s);
  };
  const origin=['子房','子房壁','胚珠','受精卵','珠被'],later=['果实','果皮','种子','胚','种皮'];
  for(const [i,task] of [[2166,'选子房，再选胚珠。整体对应什么？内部的部分对应什么？'],[2193,'点右侧果皮与种子分别回溯，找出两个不同的起点。'],[2228,'从受精卵追踪到种子内部。它长成整个种子还是其中一部分？'],[2602,'观察包在种子外的种皮，再与包住整个果实的果皮比较。']]){
    const rev=i===2602;
    add(i,'剖面回溯 · 从里到外',task+' 以典型被子植物的正常发育为例，图中各层放大展示。',[R('右图发育阶段',1,2,2,'格')],(a,k,z)=>{
      const m=rev?[1,4,3][a]:a,reverse=rev&&k;
      return [garden(i)+berryCut(i,80,80,1.04,0,m,rev?-1:0)+berryCut(i,276,80,[.65,.84,1.04][z],z,m,rev?-1:0)+
        (reverse?arrow(212,80,150,80,ochre):k&&!rev?b(148,66,64,29,navy)+text(180,86,'看层次',59,paper):arrow(150,80,212,80,teal))+
        text(80,157,origin[m],129)+text(276,157,z===2?later[m]:z===1?'发育中':origin[m],129)+
        tabs(0,a,rev?['果皮','种皮','胚']:origin.slice(0,4),182,5,214)+rail(2,z,0,2,182,244,91),
        ['受精后','发育中','成熟时'][z]+'。'+(reverse?later[m]+' ← '+origin[m]:k&&!rev?['果实包括果皮和种子','果皮是果实的一部分','种子在果实内','胚在种子内'][m]:origin[m]+' → '+later[m])+'。',
        origin[m]+'通常发育为'+later[m]+'。发育去向看前后变化，组成关系看同一时刻各部分的位置。果皮在种子外，种皮是种子的一部分。'];
    });
  }
  for(const i of [2767,2835])add(i,'花后 · 追踪同一部位',i===2767?'查看三个时点。果实外层与花的哪一层连续？花瓣是否仍在？':'先在花期锁定胚珠，再切换到成熟记录。打开果实剖面寻找胚。',[C('熟果观察',['剖开','仅看外形'])],(a,q,h)=>{
    const name=q===2?a?'花瓣已脱落':'花瓣':a?later[q+1]:origin[q+1];
    return [garden(i)+tap(2,1-h,a?h?at(102,81,e(0,0,58,53,paint(i,a===1?'g':'r'))+l(0,-62,0,-47,pine,7),a===1?.78:1.16):berryCut(i,103,85,a===1?.8:1.13,a,q===2?-1:q+1):blossom(i,101,82,1.06,true,true,!h,[4,h?4:5,6][q]))+
      tabs(1,q,['壁','胚珠','花瓣'],42,188,168)+panel(196,68,155,['花期','幼果','成熟'][a],name)+
      (h?text(274,142,'只看外形',141):text(274,142,'剖面',141))+tabs(0,a,['花期','幼果','成熟果实']),
      '第 '+(a+1)+' 幅，'+(h?'仅看外形':'剖面')+'。所追踪的'+['子房壁','胚珠','花瓣'][q]+'，当前记录为'+name+'。'+(h&&q===1?'外形中看不到内部。':''),
      '此例花瓣脱落，子房壁发育成果皮，胚珠发育成种子，种子内的胚由受精卵发育而来。'];
  });
  add(3228,'豆荚里的果皮和种子','点豆粒或豆荚外壁，合上再打开。改变里面的颗数，外面有几个果实？',[C('观察方式',['打开','合上'])],(k,n,h)=>{
    return [garden(3228)+tap(0,0,p('M17 104Q54 16 318 39L346 21L334 79Q268 155 17 104Z',paint(3228,'g'),pine,k?2:4))+
      (!h?p('M32 98Q94 42 317 50Q270 124 32 98',lemon,pine,1.5)+r(n,j=>tap(0,1,at(56+241*(j+.5)/n,83-14*j/n,e(0,0,17,21,grass,pine,2)+e(-4,-7,6,9,lemon),1,27)))+
        (k?target(56+120.5/n,83,21):target(260,105,13)):r(n,j=>e(56+241*(j+.5)/n,83-14*j/n,16,20,'#88ac5070')))+
      text(178,147,h?'外壁遮住了豆粒':k?n+' 颗种子':'一个果实的果皮',285)+rail(1,n,1,6,176,26,148)+tabs(2,h,['打开','合上'],176,205,147),
      '一个豆荚，里面有 '+n+' 颗种子。正在'+(h?'合看':'剖看')+(k?'种子。':'果皮。'),
      '豆荚整体是一个果实，荚壁来自子房壁，里面的豆粒是种子。果实数与种子数可以不同。'];
  });


  const visitor=(x,y,s=1)=>at(x,y,e(-3,-11,13,7,ice,sea,1.5)+e(6,-11,10,6,paper,sea,1.2)+e(0,0,17,10,gold,navy,1.5)+
    r(3,j=>l(-10+j*7,-6,-10+j*7,6,navy,3))+d(15,0,7,navy)+d(17,-2,2,paper)+l(17,-6,23,-12,ink,1.6),s);
  const pistil=(i,x,y,q,open=true,seed=false)=>at(x,y,seed?berryCut(i,0,0,.9,2):
    b(-11,-54,22,77,grass,10,pine,2)+e(0,-53,29,8,leaf,pine,2)+e(0,23,44,37,paint(i,'g'),pine,2)+
    (open?e(0,23,38,31,lemon,pine)+e(3,24,24,21,ivory,ochre,2)+e(6,25,17,15,sand)+d(0,20,6,orange,ochre,1):'')+
    (open&&q?p('M0 -59L0 '+(q===1?-18:q===2?9:19),'none',plum,4)+spot(0,q===1?-18:q===2?9:20,q===3?blood:lilac,5):''));
  for(const [i,prompt]of [[2177,'让花粉离开花药。它停在哪里时才算完成传粉？'],[2178,'对比花粉刚落下与种子已形成的两幅记录，中间还发生了什么？'],[2333,'只看花粉落点，能否断定生殖细胞已结合？打开内部视图再核对。'],[2404,'访花者获得食物与花粉落到柱头上是同一件事吗？'],[2585,'检查花粉管在什么地方生长。它如何减少受精过程对外界水膜的依赖？'],[2586,'先记录柱头，再从内部复查。找出完成传粉和受精的不同证据。']]){
    const tube=i===2585||i===2586;
    add(i,'沿花柱追踪花粉管',prompt+' 紫色线为花粉管的局部示意，只追踪与卵细胞结合的一支证据。',tube?[]:[C('视图',['外部','内部'],1)],(m,h)=>{
      const a=tube?m+1:m,g=tube?m-1:[0,0,0,1,3,3][m],seed=!tube&&m===5,
        stage=tube?['柱头落粉','花粉管伸长','到达胚珠','受精卵形成'][m-1]:['花药上','转移中','到达柱头','花粉管伸长','受精卵形成','种子形成'][m],
        x=a===0?35:a===1?83:144,y=a===0?49:a===1?17:21;
      return [garden(i)+l(34,52,29,137,pine,5)+e(34,62,9,24,tan,ochre)+r(5,j=>grain(32+10*(j%2),53+6*j))+
        tap(1,1-h,pistil(i,144,86,g,h,seed)+(!seed&&a>=2?grain(x,y):''))+
        (a<2?target(x,y,11)+grain(x,y):'')+(i===2404&&!seed?visitor(x,y+(a===1?0:17),.7):'')+
        panel(209,8,144,'记录 '+m,stage)+tabs(1,h,['外部','内部'],88,204,151)+
        text(277,130,!h?'内部不在视野中':seed?'可见种子':g===3?'发生结合':a<2?'未到柱头':'尚未结合',148)+rail(0,m,tube?1:0,tube?4:5),
        stage+'。'+(h?'切面':'外观')+' · '+(a<2?'传粉尚未完成。':seed?'果实中已有种子。':g<3?'已传粉，尚未受精。':'本记录已受精。')+(h?'':'外观不能确认受精。'),
        (i===2404?'摄取花蜜不能单独证明完成传粉。':i===2585?'花粉管可把精子送到胚珠内，减少对外界水膜的依赖。':'')+
        '传粉看花粉到达柱头，受精看精子与卵细胞结合。花粉粒留在柱头，伸入花柱的是花粉管。'];
    });
  }
  for(const [i,task]of [[2596,'保持传播媒介不变，换落点。自花和异花的区别由什么决定？'],[3209,'保持右花为落点，比较换成另一种媒介会不会改变传粉类型。'],[2768,'点花改变落点。昆虫即使访问了两朵花，没有携粉证据时能下多强的结论？'],[2849,'先定位花药，再追踪花粉是否到达同一朵花的柱头。']]){
    const obs=i===2768||i===2849;
    add(i,'从花药到柱头 · 访花档案',task+' 左花是来源。两花来自同种的不同植株。',[],(u,v,w)=>{
      const a=obs?v:u,insect=obs||v,n=obs?[-1,0,.53,1][u]:w*.1,Y=112-49*.85,X=a?271:88,
        x=n<0?19:59+(X-59)*n,y=n<0?59:87+(Y-87)*n-40*sin(180*n),g=obs?w:1;
      return [garden(i)+r(2,j=>tap(obs?1:0,j,blossom(i,j?271:88,112,.85)+
        d(j?271:88,Y,15,'transparent')))+target(X,Y,13)+
        (insect?visitor(x,y-12,.84):arrow(x-15,y-13,x+11,y-13,blue,2))+
        (g&&n>=0?grain(x,y):'')+(obs?tap(2,1-w,tag(289,15,(w?'✓':'？')+' 携粉证据',113,w?jade:slate)+(w?grain(242,15):'')):'')+tag(180,136,n<0?'靠近':n===0?'花药上':n===1?'在柱头':'途中',78)+
        (obs?tabs(0,u,['靠近','碰花药','途中','碰柱头'],181):rail(2,w,0,10,181)),
        (obs?['靠近','接触花药','转移中','接触柱头'][u]+(g?'，有携粉记录':'，未见携粉'):(v?'昆虫':'风')+'，进度 '+w*10+'%')+
        '。目标为'+(a?'另株同种花':'同一朵花')+'，'+(n===1&&g?a?'有异花传粉证据。':'有自花传粉证据。':'尚不能确认已传粉。'),
        '看花粉的起点和落点。传播媒介与自花或异花是不同问题。仅凭访花记录或飞近柱头，不能确认传粉已经完成。'];
    });
  }


  const seedlingMark=(x,y,s=1)=>at(x,y,p('M-4 19Q7 13 1 -11','none',pine,4)+e(-3,-8,4,9,leaf,pine)+e(4,-11,5,9,grass,pine),s);
  function grainCut(i,x,y,s,k,m,split,control=-1){
    const hit=(a,g)=>control<0?g:tap(control,a,g);
    const off=split?13:0;
    return at(x,y,(k?
      hit(0,p('M-41 -54Q0 -73 44 -51L33 29Q22 62 -14 63Q-47 39 -41 -54Z',tan,ochre,2))+
      hit(2,p('M-35 -49Q0 -64 36 -47L29 26Q13 58 -8 52Q-41 18 -35 -49Z',ivory,orange,2)+r(22,j=>d(-23+j%5*11,-40+Math.floor(j/5)*10,3.2,sand)))+
      hit(1,at(-11-off,28,e(0,0,14,33,paint(i,'g'),pine,2),1,-16))+
      hit(3,seedlingMark(-26-2*off,28,1.16)):
      hit(0,e(0,0,59,56,tan,ochre,2))+
      r(2,j=>hit(1,at((j?1:-1)*(23+off),-5,e(0,0,27,43,paint(i,'s'),pine,1.5)+e(-4,-12,13,16,'#ffffff40'),1,(j?1:-1)*13)))+
      hit(3,seedlingMark(0,24,1.4)))+
      (m<0?'':target(...(k?[[-4,-57],[-6-off,29],[6,-23],[-26-2*off,28]]:[[0,-53],[-22-off,-19],[23+off,-16],[0,29]])[m],m===0?12:17)),s);
  }
  for(const [i,task] of [
    [1823,'点绿色子叶，分开展示。数胚里的子叶，能把白色的胚乳也算进去吗？'],
    [1849,'从玉米粒外侧开始。选外层查看剖开后仍包含哪些保护结构。'],
    [2136,'把观察圈先放在玉米粒的白色组织，再移到绿色子叶。它们属于同一结构吗？'],
    [2185,'在两种籽粒中分别定位主要营养储藏处。结构名字和储藏的物质是不是同一概念？'],
    [2194,'打开菜豆的种皮，比较包在外面的一层与里面两片肥厚的组织。'],
    [2237,'选菜豆，找较厚的储藏部位，再回到包住它们的保护层。'],
    [2379,'从外层到胚轴一带。用胚芽与胚根的位置判断幼体在哪里。']
  ])add(i,'籽粒剖开 · 从外层找到胚',task+' 局部分开图用于辨认，尺寸有放大。',[C('观察',['剖开','局部分离'])],(k,m,h)=>{
    const name=(k?['果皮和种皮','子叶','胚乳','胚轴一带']:['种皮','子叶','子叶','胚轴一带'])[m],v=k?'玉米粒':'菜豆种子';
    return [garden(i)+grainCut(i,91,78,1.02,k,m,h,1)+
      b(180,7,173,151,paper,14)+tabs(0,k,['菜豆','玉米'],28,181,171)+text(266,66,name,151)+
      at(266,103,[r(k?2:1,j=>p('M-39 '+j*9+'q39 -18 78 0','none',j?tan:ochre,6)),
        r(k?1:2,j=>e(k?0:j?15:-15,-1,12,22,grass,pine,1.5)),
        k?r(18,j=>d(j%6*12-30,Math.floor(j/6)*12-13,5,sand,tan)):r(2,j=>e(j?15:-15,-1,12,22,lemon,pine,1.5)),
        seedlingMark(0,0,1.12)][m])+
      text(266,144,['外层保护',k?'一片':'两片','主要储藏','胚芽与胚根之间'][m],154,jade)+tabs(2,h,['剖开','局部分离'],178,6,168)+
      tap(1,(m+1)%4,tag(267,178,'下一处 › '+['外层','子叶','储藏处','胚轴'][ (m+1)%4 ],162)),
      v+' · '+(h?'分离显示':'剖面')+'，当前是'+name+'。'+['起保护作用。',k?'一片，属于胚。':'两片，属于胚。','营养主要存于此处。','这里连接胚根和胚芽。'][m],
      (k?'玉米粒是果实，果皮和种皮紧密结合，主要储藏处为胚乳。胚乳不能算作子叶。':'菜豆种皮包住胚。两片肥厚子叶属于胚，储藏营养。')+
      (i===2185?'淀粉和蛋白质等是营养物质，不能用它们代替结构名。':'')];
  });
  for(const i of [1986,2169,2380]){
    const coated=i===1986;
    add(i,coated?'种皮以外还有哪一层':'天然种子与人工种子示意',coated?'点左侧查看移除蓝色包衣后的种子，再打开剖面。种皮有没有一同消失？':'切到剖开图。点两幅图选择对象，比较保护和发育功能各自由哪部分承担。',[],(k,h)=>{
      const type=coated?1-h:h;
      return [garden(i)+r(2,j=>{
        const x=90+179*j,model=!coated&&j,wrapper=coated&&j;
        return tap(1,coated?1-j:j,at(x,74,
          (wrapper?e(0,0,61,53,blue):'')+
          (model?d(0,0,54,sea,blue,2)+(k?d(0,0,46,ice)+seedlingMark(0,0,1.6):''):
            k?grainCut(i,0,0,.85,0,-1,0):e(0,0,51,46,tan,ochre,2)+e(-5,0,6,20,sand))+
          (k===2?target(0,wrapper||model?-51:-43,10):'')+
          (type===j?l(-43,79,43,79,ochre,3):'')+text(0,71,coated?j?'带包衣':'无包衣':j?'人工示意':'天然种子',153)))})+
          tabs(0,k,['表面','打开','看外层']),
        ['表面','剖开','观察外层'][k]+' · '+(coated?h?'包衣已去除，种皮仍在。':'蓝色包衣在种皮之外。':h?'蓝色人工外层保护内部发育单位。':'种皮保护胚。'),
        coated?'包衣是额外加上的材料。种皮是天然结构。':'“人工种子”是功能类比。外层承担保护作用，内部可发育的部分对应天然种子的胚，不能据名称推断结构完全相同。'];
    });
  }
  const pip=(x,y,a=0,s=1)=>at(x,y,e(0,0,8,13,sand,ochre,1.6)+e(-2,-3,3,6,ivory),s,a);
  const truss=(i,x,y,s,k,view)=>at(x,y,k?
    (view===2?pip(0,0,30,2):e(0,0,59,51,paint(i,'r'),coral,2)+
      (view?e(0,0,47,39,sand,ivory,3)+r(7,j=>pip(32*cos(j*360/7),24*sin(j*360/7),j*360/7,.68)):
        p('M0 -42L-38 -31L-15 -48L-28 -63L3 -53L31 -62L19 -45L43 -32Z',pine))) :
    (view===2?pip(0,0,25,2):view?p('M0 51Q-74 22 -53 -47Q0 -66 53 -47Q74 22 0 51Z',tan,ochre,2)+pip(-15,9,-25,1.2)+pip(15,9,25,1.2):
      l(-33,-11,-67,-62,pine,3)+r(7,j=>l(-38,-17,-72+9*j,-26-j*6,leaf,2))+
      e(0,0,35,52,ochre)+r(7,j=>r(3,q=>at((q-1)*(15+12*sin(30*j)),j*14-44,
        p('M-11 -6L0 -14L12 -6L9 3L0 7L-10 3Z',tan,ochre,2))))),s);
  for(const [i,task]of [[1615,'先看外观，再检查种子外有无果皮。'],[1791,'先取出两种种子，能直接判定原来是否被果皮包住吗？'],[2064,'从完整松球果进入单片鳞片，追踪淡色种子。'],[2068,'看松的针形叶，再看种子在鳞片上的位置。哪条证据直接支持分类？'],[2272,'将松的鳞片和番茄的果皮并排比较。包被关系是否一样？']])
    add(i,'松球果和番茄 · 回到原位',task+' 点图切换样本。',[],(k,a)=>{
      return [garden(i)+r(2,j=>tap(0,j,b(6+176*j,6,171,147,k===j?paper:'#f6fbf6',12,k===j?ochre:muted,k===j?2:1)+
        truss(i,92+j*176,75,.91,j,a)+text(92+j*176,143,a===2?j?'番茄种子':'松子':j?a?'果实剖面':'番茄果实':a?'松球果的鳞片':'球果与针形叶',152)))+tabs(1,a,['外形','看种子','取出后']),
        (k?'番茄':'松')+' · '+(a===2?'取出后只见种子。':a===1?k?'种子原先被果皮包被。':'种子在鳞片上，没有果皮。':k?'外面是果皮。':'可见针形叶和球果。'),
        '分类看取出前的包被关系。松的球果鳞片不是果皮，松是裸子植物。番茄的种子位于果实内，属于被子植物。'];
    });
  add(1843,'蕨叶的四层观察窗','点样本放大一层，点下方返回。分别记录叶背的褐点、聚集的小囊以及囊内的细粒。',[R('放大比例',80,112,100,'%')],(a,k)=>{
    const labels=['叶背','孢子囊群','孢子囊','孢子'];
    return [garden(1843)+tap(0,(a+1)%4,d(87,80,72,paper,jade,2)+at(87,80,[
      l(0,-56,0,56,pine,3)+r(5,j=>r(2,u=>at(0,j*20-35,e(21,0,22,8,leaf,pine)+r(3,v=>d(10+7*v,1,2.6,ochre)),1,u?210:-30))),
      r(11,j=>at(32*cos(j*137)*Math.sqrt(j/10),32*sin(j*137)*Math.sqrt(j/10),e(0,0,11,16,tan,ochre,2)+r(4,v=>d(2,-8+5*v,2.6,sand)),1,j*45)),
      l(0,34,0,55,ochre,5)+e(0,-5,35,44,sand,ochre,2)+r(16,j=>d(21*cos(131*j)*Math.sqrt(j/15),-4+31*sin(131*j)*Math.sqrt(j/15),4,ochre))+r(10,j=>d(37*cos(-120+j*21),-5+40*sin(-120+j*21),4.8,tan,ochre)),
      d(0,0,40,tan,ochre,3)+d(-11,-7,13,sand)+r(3,j=>at(0,0,l(0,0,0,-34,ochre,3),1,120*j))
    ][a],k/100))+panel(173,19,178,'第 '+(a+1)+' 层',labels[a])+text(263,101,'视图 '+k+'%',146)+rail(1,k,80,112,132,200,127)+tabs(0,a,labels),
      labels[a]+' · 视图 '+k+'%。'+['叶背可见褐点。','由多个孢子囊聚集。','囊中有许多孢子。','单个孢子的示意。'][a],
      '某些蕨的叶背褐点是孢子囊群。只放大图片不改变结构层次。孢子不是种子。'];
  });


  const blade=(i,x,y,s=1,a=0,parallel=false,pointer=false)=>at(x,y,
    l(0,37,0,64,pine,5)+p('M0 -64C18 -31 57 -18 40 20Q30 49 0 46Q-33 51 -42 16C-55 -20 -20 -32 0 -64Z',paint(i,'g'),pine,2)+
    l(0,46,0,-57,pine,2.5)+r(2,j=>{const q=j?1:-1;return parallel?r(3,m=>p('M0 43Q'+q*(14+17*m)+' 11 0 -55','none',pine,1.6)):
      r(4,m=>{const v=35-20*m;return p('M0 '+v+'Q'+q*(m===3?8:18)+' '+(v-5)+' '+q*[35,31,24,10][m]+' '+(v-24),'none',pine,1.4)+
        (m<2?p('M'+q*18+' '+(v-9)+'l'+q*3+' -13l'+q*8+' 4','none',pine,1.2):'')})})+(pointer?target(0,0,14):''),s,a);
  const bud=(i,x,y,s,k,z)=>at(x,y,l(0,0,0,-12-z*21,pine,5)+
    (k!==1&&z?r(2,j=>blade(i,(j?1:-1)*17*z,-10-16*z,.21*z,j?63:-63)):'')+
    (!z||k===0?e(0,-22-z*19,10,17,paint(i,'g'),pine,2):
      z===1?e(0,-44,15,17,paint(i,'p'),orange,1.5)+p('M-17 -45L0 -27L17 -46Q6 -18 0 -22Q-12 -24 -17 -45Z',pine):
        at(0,-62,r(6,j=>at(0,0,e(0,-15,11,19,paint(i,'p'),orange),1,j*60))+d(0,0,11,tan))),s);
  for(const [i,q]of [[1792,'拖到最后，分别找出现枝叶、花和两者兼有的芽。'],[1965,'只换着生位置，芽的发育类型是否跟着变？试找一枚侧生的混合芽。'],[1977,'展开前后的结果哪一幅足以支持混合芽的判断？'],[2143,'选花芽，停在花蕾出现时。再看花瓣展开时有哪些变化。']])
    add(i,'一枚芽的两个标签',q+' 点枝条可换位置。按典型发育示意。',[],(k,h,z)=>{
      const X=h?121:96,Y=h?104:91,label=['叶芽','花芽','混合芽'][k],st=z===2?['枝叶','花','枝叶和花'][k]:z?k?'出现花蕾':'幼叶初展':'未展开';
      return [garden(i)+tap(1,1-h,l(96,154,96,h?23:91,ochre,8)+blade(i,64,111,.55,-66)+
        (h?l(96,129,121,104,ochre,6)+blade(i,145,119,.45,70):'')+bud(i,X,Y,.9,k,z)+target(X,Y,10))+
        panel(204,13,146,h?'侧面 · 侧芽':'顶端 · 顶芽',label)+text(277,94,st,143)+rail(2,z,0,2,126,223,104)+tabs(0,k,['叶芽','花芽','混合芽']),
        (h?'侧芽':'顶芽')+' · '+label+'，第 '+(z+1)+' 幅为'+st+'。',
        '顶芽与侧芽按位置命名，叶芽、花芽、混合芽按发育结果区分。'+(k===2?'同一枚芽长出花和枝叶才支持后一判断。':'只凭未展开的外形，证据不足。')];
    });
  function young(i,x,y,z,dir,side,source=0,view=true){
    const sign=side?-1:1,D=[0,-1,1][dir],u=z>1?12*D*(z-1):0,H=z>1?13+13*(z-1):0;
    return at(x,y,
      (view?((z?p('M'+(sign*14)+' 0Q'+(sign*25)+' 16 5 '+(6*z+9)+'Q0 '+(10*z+12)+' 2 '+(12*z+12),'none',ochre,3)+
        (z>=2?r(z,j=>p('M4 '+(9*j+16)+'q-9 1 -12 6m12 -6q12 3 15 10','none',ochre,1.5)):''):'')+
      (source?e(0,2,34,17,tan,ochre,2)+r(5,j=>d(-22+11*j,4*cos(j*119),2,ochre))+d(0,-10,5,pine):
        at(0,0,e(0,0,22,13,sand,ochre,2)+d(sign*14,0,3,ochre),1,-sign*20))):'')+
      (z>=2?p('M0 -3Q0 '+(-H*.7)+' '+u+' '+(-H),'none',pine,4)+
        (z>=3?r(2,j=>blade(i,u+(j?1:-1)*14,-H-5,.27+(z-3)*.09,j?66:-66)):e(u,-H,6,11,grass,pine)):''));
  }
  for(const i of [2160,2175]){
    const life=i===2160;
    add(i,'从一枚种子回看幼苗',life?'拖到幼苗阶段，再看开花结果的后续记录，下一代种子出现在何处？':'按同一粒菜豆的连续记录拖动。哪张最先出现胚根伸出，哪张第一次看见幼叶？',life?[C('后续记录',['开花','结果','下一代种子'])]:[C('连续记录',['当前','与上一幅比较'])],(z,k,h)=>{
      const seq=['种子','胚根伸出','幼芽伸长','幼叶出现','幼苗'],part=['胚根','胚芽','子叶'][k],msg=['发育成根','发育成茎和叶','早期供养'][k];
      return [garden(i)+b(6,7,169,149,paper,12)+young(i,88,88,z,0,0)+target(...[[95,91+z*11],[88,80-Math.max(z-1,0)*14],[79,86]][k],k===2?14:10)+
        (life?tap(2,(h+1)%3,[blossom(i,273,64,.64),berryCut(i,273,64,.75,2),grainCut(i,273,64,.8,0,-1,0)][h]+text(273,136,'后续 · '+['开花','结果','新种子'][h],149)):
        h?young(i,268,82,Math.max(z-1,0),0,0)+text(268,149,z?'上一幅':'已到起点',132):panel(189,22,159,part,msg)+text(266,107,seq[z],157))+
        rail(0,z,0,4,178,23,129)+tabs(1,k,['胚根','胚芽','子叶'],178,178,178),
        seq[z]+'，关注'+part+'。'+(life?'后续记录为'+['开花','结果','新种子'][h]+'。':h?'对照'+seq[Math.max(0,z-1)]+'。':'只看当前。'),
        part+msg+'。'+(life?'种子萌发为幼苗，生长发育后开花，正常传粉、受精后形成果实和下一代种子。':'这组连续记录先见胚根突破种皮，后见幼芽伸长，幼叶展开。')];
    });
  }
  for(const i of [3221,3246])add(i,'同样的幼苗 · 起点在哪里',i===3221?'先只看地上部分，再点土层追踪同一颗芽下方。':'把种子来源换成块茎芽眼。什么时候需要回看芽最初连在哪里？',[],(z,k,v)=>{
    return [garden(i)+b(6,99,165,59,v?sand:tan)+young(i,88,98,z,0,0,k,!!v)+
      tap(2,1-v,v?target(88,103,k?26:18):b(6,92,165,66,ochre)+text(88,126,'打开下方记录',151,paper))+
      panel(180,11,172,'连续记录 '+z,z===1?'芽起点':z===2?'伸长':'叶片展开')+tabs(1,k,['种子','块茎'],92,180,174)+
      text(267,137,v?k?'可见芽眼':'可见种子':'来源被遮挡',148)+rail(0,z,1,4),
      '第 '+z+' 次，所选档案为'+(k?'块茎':'种子')+'。'+(v?'可见下部原来的连接位置。':'上方画面不足以判断来源。'),
      '马铃薯块茎属于茎，芽眼可长出新植株。种子中则有胚，早期幼苗的外观相似，追溯来源需要下方证据。'];
  });
  for(const [i,task]of [[2833,'保留甲记录，比较乙与甲的差别。来光与种子朝向同时改变，还能单独判断哪项影响萌发吗？'],[3038,'只换种子的初始朝向，观察最先伸出的根后来朝哪边。'],[3039,'沿种子追踪到根和幼芽。哪一处先突破种皮？'],[3040,'让种子初态相同，只把光从上方改为左侧或右侧。比较同一阶段的幼茎。'],[3210,'区分胚根和胚芽。来光方向变化后，根和茎是否一起转向？']])
    add(i,'两份连续记录 · 幼根与幼芽',task+' 左侧甲固定为上方来光、初态一，右侧乙可调。',[],(z,h,k)=>{
      const v=['上方','左侧','右侧'][h],step=['种子','根先伸出','幼芽伸长','幼叶展开'][z];
      return [garden(i)+r(2,j=>{
        const x=90+179*j,s=j?h:0;
        return tap(1,(h+1)%3,b(x-83,6,165,148,paper,10)+
          d(x+[0,-62,62][s],24,11,gold)+arrow(x+[0,-53,53][s],33,x+[0,-36,36][s],51,tan)+
          young(i,x,99,z,s,j?k:0)+text(x-60,144,j?'乙':'甲',32,slate))})+
          tabs(0,z,['种子','根先伸出','幼芽伸长','展开幼叶'],177),
        '乙为朝向 '+(k+1)+'、'+v+'来光。两图同看'+step+'阶段。'+(k&&h?'同时改了两项。':k||h?'只改一项。':'条件相同。'),
        i===2833?'这里两份都已具备萌发条件，不能据此断定光是萌发必需条件。归因时需单独控制一个因素，再比较同样材料的多条记录。':
          '记录中胚根先伸出，发育为幼根，逐渐向下。胚芽发育为茎和叶，本例幼茎向来光一侧弯曲。'];
    });


  const tissue=(x,y,w,h,n,m,c,green=false)=>at(x,y,r(n*m,j=>at(j%n*w/n,Math.floor(j/n)*h/m,
    b(0,0,w/n-.5,h/m-.5,c,Math.min(6,h/m*.38),pine,1.1)+(green?e(w/n*.34,h/m*.35,4,5,leaf)+e(w/n*.71,h/m*.67,4,3,pine):''))));
  for(const i of [2091,2158])add(i,'叶片 · 横切观察窗',i===2091?'点左图换取景位置。当前切片没拍到叶脉，能否判断整片叶没有叶脉？':'从上表皮向下追踪，比较主脉与旁边组织。',[],(q,k)=>{
    const label=['上表皮','叶肉','叶脉','下表皮'][k];
    return [garden(i)+tap(0,1-q,blade(i,69,80,1.08)+target(q?69:107,80,13))+l(q?83:120,80,151,80,ochre,2)+
      b(147,9,205,144,paper,9)+tap(1,0,tissue(154,21,190,17,8,1,lemon))+tap(1,1,tissue(154,38,190,39,10,1,grass,true)+
        r(13,j=>at(168+j%7*27,89+19*Math.floor(j/7),e(0,0,12,9,grass,pine)+d(-4,-1,3,leaf))))+
      tap(1,3,tissue(154,119,190,17,8,1,lemon))+
      (q?tap(1,2,e(245,81,31,37,sand,ochre,2)+r(7,j=>d(245+16*cos(j*51.43),81+20*sin(j*51.43),7,j<4?tan:sea,paper))) :'')+
      (k===2&&!q?tag(251,83,'此窗未见叶脉',148):target(k===2?245:302,[29,59,81,128][k],k===2?32:14))+
      tabs(1,k,['上表皮','叶肉','叶脉','下表皮']),
      (q?'切过主脉':'叶缘附近')+'，检查'+label+'。'+(k===2&&!q?'当前窗口未见。':'已定位。'),
      ['上表皮位于叶肉外侧。','叶肉位于上、下两层表皮之间。','叶脉中有输导结构。局部切片未见叶脉，不能推广到整片叶。','下表皮属于叶片的保护组织。'][k]];
  });
  add(2351,'描出叶脉走向','从叶柄处向叶尖追踪。点击左图切换叶脉类型，拖动描线进度，比较侧向分支与并行纹路。',[R('追踪',1,4,2,'段')],(k,n)=>{
    return [garden(2351)+tap(0,1-k,blade(2351,81,77,1.13,0,!!k))+
      at(246,79,b(-94,-70,188,140,paper)+l(0,59,0,-54,pine,3)+r(2,j=>{
        const s=j?-1:1;
        return k?r(4,m=>p('M0 57Q'+s*(42+m*36)+' 1 0 -56','none',m<n?ochre:muted,m<n?3:1.5)):
          r(4,m=>at(0,44-25*m,p('M0 0Q'+s*42+' -3 '+s*67+' -22M'+s*30+' -6l'+s*7+' -21l'+s*20+' 9','none',m<n?ochre:muted,m<n?2.7:1.3)))
      }))+tabs(0,k,['网状脉','平行脉'],176,4,177)+rail(1,n,1,4,176,211,124),
      (k?'平行脉':'网状脉')+'，沿两侧各描出 '+n+' 组示意线。',
      k?'多条主走向接近，沿叶片长轴伸展。平行脉也可有细小的横向联系。':'较粗的脉向侧方分支，再由细脉连接成网。'];
  });
  for(const [i,q]of [[2797,'拖动观察位置，找叶片、叶柄和叶脉。'],[2963,'从叶基移向叶尖，叶缘宽度和侧脉的走向是否有变化？'],[3220,'从枝条连接处沿叶柄向上追踪，到哪里开始看见展开的叶片？']])
    add(i,'沿叶柄找到叶片',q+' 圈指结构，横线指观察高度。',[],(k,v)=>{
      const y=141-24*v,w=[3,22,43,39,21,2][v],L=['叶片','叶柄','叶脉'][k];
      return [garden(i)+l(43,152,140,152,ochre,7)+blade(i,92,78,1.12)+
        tap(0,(k+1)%3,target(...[[120,85],[92,140],[92,60]][k],12)+l(26,y,152,y,navy,1.8,'4 2'))+
        grip(157,y,1,-24,true)+b(188,11,160,135,paper)+text(267,35,'第 '+v+' 格 · '+L,145)+
        b(268-w*1.6,67,2*w*1.6,23,grass,7,pine,1.5)+l(268,59,268,98,pine,4)+
        (v>0&&v<5?r(2,j=>l(268,90,268+(j?1:-1)*w*1.45,68,leaf,2.4)):'')+
        text(267,127,['叶柄处','叶基附近','下部','中上部','较窄','叶尖附近'][v],141)+tabs(0,k,['叶片','叶柄','叶脉']),
        '标注'+L+'。当前高度 '+v+' 格，'+(v?'本例为叶片不同部位。':'在叶柄处。'),
        ['叶片展开形成受光表面。一个样本不足以推断所有叶片的形状。','叶柄连接叶片和茎。','叶脉有支持和输导功能。'][k]];
    });
  const guard=(i,x,y,s,k,a)=>at(x,y,e(0,0,Math.max(1,k*6),46,k?navy:grass)+r(2,j=>
    group(p('M0 -55C-73 -57 -73 57 0 55Q0 49 0 45Q'+(-k*12)+' 0 0 -45Z',paint(i,'g'),pine,2)+
    p('M0 45Q'+(-12*k)+' 0 0 -45','none',pine,3)+
    r(5,h=>e(-38+Math.abs(2-h)*9,-34+h*17,4,6,leaf,pine,1))+
    d(-44,6,5,plum,ivory,1),'transform="scale('+(j?1:-1)+' 1)"'))+
    (k&&a?arrow(0,24,0,-32,aqua,3):''),s);
  for(const [i,task] of [[1925,'点开一个气孔，拖开度，分清两侧保卫细胞和中间孔隙。'],[2201,'统计甲的一格和乙的两格。若改用同样面积，多少关系是否改变？'],[2588,'从闭合拖到打开，追踪水汽通过的位置。开度会改变保卫细胞的数目吗？']])
    add(i,'叶表放大 · 一对细胞之间',task+' 点窗口换倍率。数量为示意记录，不能用开度直接计算交换速率。',[],(n,k,s)=>{
      const N=4-s,total=N*k,area=k||1;
      return [garden(i)+tap(1,(k+1)%3,k===0?
        b(8,6,177,146,paper,12)+r(6,j=>b(8+j%2*88,7+48*Math.floor(j/2),88,48,lemon,17,'#a6c093',1))+
        guard(i,96,79,1.09,n,true):r(2,j=>at(8+93*j,11,b(0,0,88,133,paper,6,leaf,1.5)+
          (j===1&&k===1?text(44,73,'未计入',73,slate):r(N,u=>guard(i,22+43*(u%2),34+Math.floor(u/2)*63,.36,n,false))))))+
        panel(199,11,153,k?area+' 面积单位':(n?'孔隙打开':'孔隙闭合'),k?total+' 个气孔':'2 个保卫细胞')+
        text(275,91,k?'密度 '+total+' ÷ '+area+' = '+N:'示意开度 '+n,142)+tabs(2,s,['叶甲','叶乙'],131,201,150)+
        rail(0,n,0,4,178,26,130)+tabs(1,k,['单个','一格','两格'],178,177,178),
        '样本'+(s?'乙':'甲')+'，开度 '+n+'。'+(k?'完整气孔 '+total+' 个，保卫细胞 '+2*total+' 个。密度为每面积单位 '+N+' 个。':n?'一对保卫细胞间有孔隙。':'两侧细胞仍在，孔隙闭合。'),
        (i===2201?'总数除以对应面积才是密度。':'气孔是气体交换和蒸腾散失水分的重要通路。')+'改变开度不改变保卫细胞数量。温度、湿度等也会影响水汽散失。'];
    });


  add(2314,'冠层侧面 · 光照投影','两层叶片各占水平 100 格。拖上层叶片，沿直射箭头看下层。忽略散射和透射。',[C('追踪',['下层受光','下层遮挡'])],(a,k)=>{
    const x=24+1.54*a;
    return [garden(2314)+r(20,j=>{const u=31.7+15.4*j;return arrow(u,14,u,u>=x&&u<x+154?47:u<178?106:126,tan,1.6)})+
      b(x,56,154,52,'#33535333',0)+b(24,107,154,12,pine,6)+bar(24+(k?1.54*a:0),107,(k?100-a:a)*1.54,12,k?slate:gold)+
      b(x,49,154,12,leaf,6,pine)+grip(x+77,55,0,1.54)+text(101,141,'下层叶',123)+tag(266,128,(k?'遮挡 ':'受光 ')+(k?100-a:a)+' 格',141)+
      tabs(1,k,['下层受光','下层遮挡']),
      '横移 '+a+' 格，下层'+(k?'遮挡 '+(100-a):'直接受光 '+a)+' 格，两部分共 100 格。',
      '相互遮挡少，下层能直接受光的范围增大，可能有利于光合作用。受光格数不能直接换算为光合速率。'];
  });
  for(const i of [2156,2256])add(i,'俯视 · 从重叠到错开',i===2156?'切换排列，再移开上层。原来被挡住的叶片在哪里？':'先记录伸出方向，再只看其中一层。什么是观察，什么是对意义的推断？',[C('层次',['叠看','只看下层','只看上层'])],(k,z)=>{
    return [garden(i)+tap(0,1-k,d(96,80,74,paper)+r(2,j=>z===2-j?'':r(4,m=>at(96,80,
      at(0,-36,e(0,0,18,32,j?leaf:grass,pine,1.4)+l(0,-25,0,34,j?lemon:pine,2)),1,m*90+j*(k?45:0))))+d(96,80,5,ochre)+
      (z?arrow(96,80,96+51*sin(k*45),80-51*cos(45*k),coral):''))+
      panel(179,16,171,'相邻两层偏转角',k?'45°':'0°')+tabs(0,k,['重叠','错开'],109,178,176)+tabs(1,z,['叠看','下层','上层']),
      ['共同俯视','仅下层','仅上层'][z]+'。两层叶片'+(k?'伸出方向错开。':'伸出方向一致。'),
      '方向和遮挡是可观察的特征，可能有助于更多叶片受光是功能解释，不能据此直接给出产量。'];
  });
  for(const i of [2554,2209])add(i,'水汽从哪里出发',i===2554?'从气孔沿蓝色路径倒推至根。切换有机物，起点和运输方向有何不同？':'把水面加进画面。两条水汽路径，哪条经过叶片？',[],(z,k)=>{
    const organic=k===2,A=organic?[[96,42],[112,63],[140,75],[143,110],[156,138]]:[[121,138],[135,115],[135,73],[103,62],[84,45]],
      labels=organic?['成熟叶','叶脉','韧皮部','茎下部','贮藏部位']:['土壤水','根','茎中木质部','叶脉','气孔'];
    return [garden(i)+b(8,111,197,43,sand,9)+l(140,120,140,42,pine,8)+blade(i,99,53,.74,-72)+blade(i,168,45,.56,61)+
      p('M140 111Q127 124 119 143M140 118L151 148','none',ochre,4)+
      poly(A,organic?ochre:blue,3)+by(A,([x,y],j)=>tap(0,j,spot(x,y,j===z?gold:paper,j===z?8:4)))+
      (!organic?arrow(84,37,74,11,blue):'')+
      panel(207,10,145,'第 '+(z+1)+' 站',labels[z])+(k===1?b(229,123,98,29,sea)+r(3,j=>arrow(244+32*j,119,244+32*j,84,blue)):text(277,112,organic?'从源至贮藏处':'沿植株向上',141))+
      rail(0,z,0,4),
      ['水分','水分和水面蒸发','有机物'][k]+'。第 '+(z+1)+' 站是'+labels[z]+'。',
      organic?'有机物可经韧皮部从成熟叶运往需用或贮藏部位，不一定总是向下。':'水由根吸收，经木质部到达叶，水汽主要通过气孔散出。汽化吸热，有助于降低叶温。水面直接蒸发不经过植物体。'];
  });
  for(const i of [2075,2192])add(i,'旋转视图 · 给同一部位作记号',i===2075?'先在左边标记叶柄附近，再拖右图半圈。观察位置与结构的变化。':'先点叶缘，再转动右图。用叶尖和叶柄辅助匹配，不用固定的屏幕方向猜测。',[],(a,k)=>{
    return [garden(i)+r(2,j=>at(88+183*j,79,blade(i,0,0,1.03)+by([[0,-59],[43,4],[0,51]],([x,y],z)=>tap(1,z,z===k?target(x,y,11)+spot(x,y,orange):spot(x,y,slate,6))),1,j?a:0))+
      rail(0,a,0,360,179,24,159)+tabs(1,k,['叶尖','叶缘','柄旁'],179,198,159),
      '右图顺时针转 '+a+'°。两图标注的都是'+['叶尖','叶缘','叶柄附近'][k]+'。',
      '转动改变屏幕上的位置，标记点与叶脉、叶柄、叶尖的相对关系没有改变。'];
  });
  for(const [i,task]of [[1983,'点开分生区与伸长区，比较细胞数量和长度分别怎样变化。'],[2189,'从最下端往上逐区观察。分生区能否代表整个根尖？'],[2371,'比较紧密的小细胞和明显拉长的细胞。两处如何协同促使根加长？']])
    add(i,'根尖切面 · 放大一段',task+' 典型分区简图，边界实际为渐变。',[C('局部对照',['起始','进一步变化'])],(k,h,v)=>{
      const z=['根冠','分生区','伸长区','成熟区'],msg=['保护','分裂增数','细胞伸长','吸收'][k];
      return [garden(i)+r(4,j=>tap(0,j,tissue(48,[122,97,53,8][j],68,[26,25,44,45][j],6,[3,3,2,2][j],[sand,grass,lemon,ivory][j])) )+
        tap(1,1-h,!h?r(8,j=>{const x=j%2?116:48;return p('M'+x+' '+(10+5*j)+'q'+(j%2?17:-17)+' 1 '+(j%2?24:-24)+' 10','none',ochre,2)}):l(31,13,31,52,muted,2,'3 3'))+
        b(43,[121,96,52,7][k],78,[29,27,46,47][k],'none',4,ochre,2.8)+b(152,7,201,146,paper,10)+text(253,29,z[k]+' · '+msg,174)+
        tap(2,1-v,tissue(176,k===2&&v?42:59,150,k===2&&v?88:52,5,k===1&&v?4:2,k===0?sand:k===1?grass:lemon)+
          (k===3&&!h?r(5,j=>p('M'+(190+30*j)+' 59l9 -16','none',ochre,3)):'')+
          (k===0&&v?arrow(254,135,254,114,ochre):k===3&&v?arrow(255,45,255,60,blue):''))+
        tabs(0,k,z),
        z[k]+'，'+(h?'隐藏根毛':'标出根毛')+'，'+(v?'进一步变化':'起始图')+'。主要作用为'+msg+'。',
        '根冠保护根尖，分生区通过分裂增加细胞数，伸长区细胞明显伸长，二者共同促使根生长。成熟区根毛有利于吸收。'];
    });


  // Particle ledgers. Rings label shell populations, never orbits. Arbitrary
  // counts in a ledger are not predictions of stable atoms or chemical species.
  const nameZ={1:'氢',6:'碳',7:'氮',8:'氧',9:'氟',10:'氖',11:'钠',12:'镁',17:'氯'};
  const shells=N=>[Math.min(N,2),clamp(N-2,0,8),Math.max(N-10,0)].filter(Boolean);
  const electron=(x,y,u=1)=>at(x,y,d(0,0,7,blue,paper,1)+l(-3,0,3,0,paper,1.6),u);
  const atomView=(x,y,z,N,s=1,k=2,button=-1)=>at(x,y,
    d(0,0,74,paper)+by(shells(N),(n,j)=>{
      const R=32+j*19,lit=k===2||k===1&&j===shells(N).length-1;
      const U=d(0,0,R,'none',lit?sea:muted,lit?1.7:1)+r(n,q=>electron(R*cos(q*360/n+(j===2?45:90)),R*sin(q*360/n+(j===2?45:90)),lit?1:.67));
      return button<0?U:tap(button,j===shells(N).length-1?1:2,U)
    })+(button<0?pin(0,0,'+'+z,k===0?coral:navy):tap(button,0,pin(0,0,'+'+z,k===0?coral:navy)))+
    (k===0?target(0,0,18):''),s);
  const nuclei=(x,y,z,n,s=1,sort=1)=>at(x,y,r(z+n,j=>{
    const a=sort?j%6*18:Math.sqrt(j)*11*cos(j*137)+45,v=sort?Math.floor(j/6)*18:Math.sqrt(j)*11*sin(j*137)+18;
    return spot(a,v,j<z?tan:sea,8)+(j<z?l(a-3,v,a+3,v,paper,1.4)+l(a,v-3,a,v+3,paper,1.4):'')
  }),s);
  const note='示意只用于计数，圆环表示电子分层，不表示运动轨道。';
  for(const [i,q,why]of [
    [116,'比较原子核与核外两处，哪类粒子能解释摩擦带电？','常见摩擦带电涉及电子转移。正常摩擦不会改变原子核中的质子数或中子数。'],
    [268,'点中心正号打开原子核，蓝色小球是否都在核外？','核内有质子和中子，核外是电子。核内蓝色无符号，核外蓝色有负号。'],
    [600,'把核外电子从 6 减至 5，再增到 7。判断带电符号。','失去电子，负电荷减少，显正电。得到电子，负电荷增加，显负电。'],
    [632,'点开原子核，数带正号与不带符号的小球。电子算进核子数吗？','核子数是质子数和中子数的和，电子在核外。'],
    [2673,'假如只观察到物体带了电，能否断定核子数也变了？固定一项试试。','模型要能解释观测。单独改变电子数已能解释带电，不需要改变原子核。'],
    [3047,'先改变中子，再改变电子。哪一个能使图中的碳元素变成氮？','元素由核内质子数决定。只改电子或中子数，6 个质子对应的仍是碳。']
  ])add(i,'打开碳核 · 两套计数',q+' '+note,[C('放大',['核内','核外'],i===600||i===116?1:0)],(N,n,k)=>{
    return [frame()+tap(2,1-k,atomView(83,78,6,N,.98,k?2:0))+
      b(165,7,188,143,paper,10)+text(259,30,k?'电子与正电荷相抵':'质子与中子',161)+tap(2,1-k,
        k?r(6,j=>pin(191+j*26,58,'+',ochre))+r(N,j=>electron(185+j*21,93,1.3)):nuclei(202,52,6,n,1.25))+
      text(259,136,k?'净电荷 '+mag(6-N)+' e':'核子 6 + '+n+' ＝ '+(6+n),174)+rail(0,N,4,8,177,23,127)+rail(1,n,6,8,177,206,126),
      (k?'核外':'核内')+'放大。6 个质子、'+n+' 个中子、'+N+' 个电子。核子共 '+(6+n)+'，净电荷 '+mag(6-N)+' e。',
      why+' 这里用假设计数，不预测粒子能否稳定存在。'];
  });
  for(const i of [904,978,1409,1249]){
    const labels=i===904?['6p 7n','7p 7n','6p 8n']:i===1249?['碳','氧']:i===978?['氢','碳']:['氧','碳'];
    add(i,'两份粒子清单 · 元素与原子',({904:'左边固定为碳原子，点选右边的核内记录。哪些属于同种元素？',978:'选择同一个家族，再增加中子。比较每一例原子的核子总数。',1409:'对照两核，扣去相同数目的质子。乙的核子差由谁贡献？',1249:'原子视图观察分层，元素视图比较不同中子数的原子为何归到一起。'})[i]+' p 为质子，n 为中子。',i===904?[C('视图',['核内','电子层'])]:[],(a,h)=>{
      const z=i===904?6:i===978?a?6:1:i===1249?h?8:6:a?6:8,n=z===1?0:z,Z=i===904&&a===1?7:z,N=i===904?a===2?8:7:i===1249?n+2:n+h,
        shell=i===904?h:i===1249?!a:false;
      return [frame()+by([[z,n],[Z,N]],([m,v],j)=>at(8+176*j,7,b(0,0,168,144,paper,10)+
        (shell?atomView(84,61,m,m,.77):nuclei(28,40,m,v,1.25))+
        text(83,133,nameZ[m]+' · '+m+'p '+v+'n · '+(m+v),151)))+
        (i===904||i===1249?tabs(i===904?0:1,i===904?a:h,labels):tabs(0,a,labels,179,5,168)+rail(1,h,0,2,179,210,117)),
        (shell?'查看电子分层。':'查看核内计数。')+'甲 '+nameZ[z]+'，乙 '+nameZ[Z]+'。甲有 '+(z+n)+' 个核子，乙有 '+(Z+N)+' 个核子，相差 '+(N+Z-z-n)+' 个。',
        (z===Z?'质子数相同，属于同一元素。两核的核子数差只来自中子数差。':'质子数不同，属于不同元素。')+' 中性原子的核外电子数与质子数相同。'];
    });
  }
  add(974,'拆开核内清单','点清单切换核子总数。拖动质子个数，再检查余下的中子数。金球有正号，蓝球不带电。仅作计数示意。',[],(k,z)=>{
    const n=k?19:23;
    return [frame()+b(8,9,176,143,paper)+nuclei(28,38,z,n-z,1.51)+tabs(0,k,['23 个','19 个'],35,190,161)+
      panel(195,69,156,'中子数',n+' − '+z+' = '+(n-z))+rail(1,z,8,12),
      '质子 '+z+'，核子 '+n+'，其余 '+(n-z)+' 个是中子。','核子总数＝质子数＋中子数。电子在核外，没有列入清单。'];
  });
  add(1415,'按质子数给三张记录归组','改变丙核。只按质子数比较，再只按中子数比较。本例各原子均为中性。',[C('对齐依据',['质子数','中子数'])],(z,v)=>{
    const zz=[6,8,z],nn=[6,8,7],A=v?nn:zz;
    return [frame()+r(3,j=>at(9+116*j,9,b(0,0,108,136,paper,8)+tag(54,20,'甲乙丙'[j]+' · '+nameZ[zz[j]],75,[jade,ochre,blue][A[j]-6])+
      nuclei(14,56,zz[j],nn[j],.87)+text(54,123,zz[j]+'p '+nn[j]+'n',96)))+
      rail(0,z,6,8,177,24,131)+tabs(1,v,['按质子','按中子'],177,182,171),
      '丙有 '+z+' 个质子，按'+(v?'中子':'质子')+'数分出 '+new Set(A).size+' 组，元素 '+new Set(zz).size+' 种。',
      '元素的分类标准为质子数。丙有 7 个中子，不能只据此判定它是氮。'];
  });


  for(const [i,task] of [[1163,'钠核有 23 个核子。移走核外电子，哪两个数保持不变？'],[1413,'比较转移前后各层数值。钠或氯的原子变为离子后，哪一层变了？'],[1438,'沿箭头比较得失一个电子的方向，观察净电荷数。'],[1493,'点击原子核、电子层或下方标签，区别核电荷、外层和所有电子。'],[1582,'移动电子。钠和镁何时都剩 10 个电子？这两个离子是否属于同一元素？']]){
    add(i,'电子层 · 逐层复核',task+' '+note,i===1163?[C('核内',['收起','看核内'])]:[],(a,k)=>{
      const Z=i===1163?11:i===1493?a?12:8:i===1582?a?12:11:a?17:11,
        N=Z+(i===1493?0:i===1163?-a:Z===17?k:-k),L=shells(N),Q=Z-N,
        u=i===1493?k:2;
      return [frame()+atomView(85,79,Z,N,.92,u,i===1493?1:-1)+
        (i===1163&&k?nuclei(208,41,11,12,1.48):panel(172,9,172,nameZ[Z]+' · 电子分层',L.join(' + ')+' = '+N)+
          (i===1493?r((k===1?L.at(-1):Z),j=>spot(185+j%8*20,80+20*Math.floor(j/8),k===0?tan:blue,6)):i===1163?text(258,82,'核子 23，质子 11',169):
            arrow(Z===17?277:148,82,Z===17?148:277,82,ochre)+electron(217,82,1.2))+
          tag(258,131,i===1493?['核电荷 +'+Z+' e','外层 '+L.at(-1),'核外 '+N][k]:'净电荷 '+mag(Q)+' e',164))+
        (i===1493?tabs(1,k,['原子核','最外层','核外合计']):i===1163?rail(0,a,0,2):i===1582?rail(1,k,0,2):tabs(1,k,['转移之前','转移之后'])),
        nameZ[Z]+'有 '+Z+' 个质子、'+N+' 个电子，净电荷为 '+mag(Q)+' e。'+(i===1493?['选中原子核。','外层 '+L.at(-1)+' 个电子。','核外合计 '+N+' 个。'][k]:i===1163&&k?'展开核内 11 个质子和 12 个中子。':'电子分层为 '+L.join('、')+'。'),
        i===1493?'中心标数是核电荷数。电子总数只加各电子层，不能再加中心数字。':i===1163?'中子数＝23−11＝12。得失电子不改变核内粒子数。':'得到电子净电荷数减小，失去电子则增大。'+(i===1582?'Na⁺ 与 Mg²⁺ 都有 10 个电子，质子数不同。':'原子核内质子数不因电子转移而改变。')];
    });
  }
  for(const i of [1408,1412])add(i,'电荷抵消 · 逐一配对',i===1408?'点击核电荷。拖到每个正号都与一个电子恰好相抵。':'固定核内正电荷，比较电子过多或不足时的净电荷。只练习算术配对，不代表各计数都能形成稳定离子。',[],(k,N)=>{
    const z=(i===1408?[12,9]:[12,17])[k],M=Math.min(z,N),Q=z-N;
    return [frame()+tap(0,1-k,tag(180,23,nameZ[z]+' · 核电荷 +'+z+' e',213))+
      r(M,j=>l(19+j*18.8,61,19+j*18.8,101,muted,3))+
      by([z,N],(n,j)=>r(n,u=>at(19+u*18.8,61+40*j,
        (u>=M?d(0,0,9,gold):'')+(j?electron(0,0,.97):d(0,0,7,ochre)+l(-3,0,3,0,paper)+l(0,-3,0,3,paper)))))+
      text(180,144,'+'+z+' − '+N+' ＝ '+mag(Q),273)+rail(1,N,i===1408?8:10,i===1408?12:18),
      '核内正电荷数 '+z+'，电子 '+N+'，抵消 '+M+' 对。净电荷 '+mag(Q)+' e。',
      Q?Q>0?'电子少于质子，净电荷为正。':'电子多于质子，净电荷为负。':'质子与电子数相同，整体电中性。'];
  });
  add(968,'两端能对上吗','仅有甲乙双方。左右独立标记失去和得到的电子。先核实数量，再确认转移。',[],(a,h)=>{
    return [frame()+text(73,24,'甲失去 '+a,114)+text(286,24,'乙得到 '+h,118)+
      r(Math.min(a,h),j=>arrow(106,43+20*j,254,43+20*j,teal,2))+
      by([a,h],(n,k)=>r(n,j=>electron(k?285:74,43+20*j,1.24)))+
      (a===h?'':r(Math.abs(a-h),j=>pin(179,43+20*(j+Math.min(a,h)),'?',ochre)))+
      rail(0,a,1,6,179,26,119)+rail(1,h,1,6,179,213,119),
      '失去 '+a+' 个，得到 '+h+' 个，得减失为 '+mag(h-a)+' 个。'+(h===a?'记录吻合。':'记录存疑。'),
      '只考虑甲乙两方，转移前后电子总数守恒。记录不符时优先回查两端数目和观察范围。'];
  });
  add(1498,'离子符号 · 两个数字','拖动前面的离子个数，看右上角电荷是否改变。点图切换离子。',[],(k,n)=>{
    const S=k?'Ca²⁺':'Na⁺';
    return [frame()+tap(0,1-k,tag(180,23,(n===1?'':n)+S,119)+r(n,j=>d(45+54*j,77,k?25:22,k?lilac:ice,k?plum:blue,2)+text(45+54*j,82,S,45)))+
      text(180,136,n+' × (+'+(1+k)+') ＝ +'+n*(1+k),284)+rail(1,n,1,6),
      '每个 '+S+' 带 +'+(k+1)+' e，'+n+' 个合计 +'+n*(k+1)+' e。','前面的系数表示粒子个数，右上角是每个离子的带电信息。'];
  });
  add(1512,'框内电荷 · 图是否完整','点边框切换整图与局部记录，再调整框内负离子。局部平衡足以说明整个样本吗？',[],(k,n)=>{
    const m=k+2,Q=m*(2-k)-n;
    return [frame()+tap(0,1-k,b(19,11,321,109,paper,8,k?ochre:jade,2)+
      r(m,j=>tag(95+j*84,39,k?'Q⁺':'A²⁺',59,jade))+r(n,j=>tag(55+j*62,91,k?'R⁻':'B⁻',49,blue))+
      (k?pin(20,66,'?',ochre)+pin(338,66,'?',ochre):''))+
      text(179,146,(k?'截取':'完整')+' · +'+m*(2-k)+' − '+n+' ＝ '+mag(Q),283)+rail(1,n,1,5),
      (k?'局部':'整图')+'有 '+m+' 个正离子、'+n+' 个负离子，框内净电荷 '+mag(Q)+' e。',
      k?'截取图以外的信息未知。不能直接把局部电荷当作整体电荷。':'本记录完整，两个 A²⁺ 合计 +4 e。每个 B⁻ 贡献 −1 e。'];
  });


  // Bonds in the following diagrams indicate membership in a single unit.
  // No atom is added or removed on a change of the display style.
  const marble=(x,y,name,z=1,swap=false)=>at(x,y,
    d(0,0,name==='H'?9.5:11,({C:navy,O:paper,H:ice,N:blue,Fe:slate,He:mint,Ne:sand,X:swap?teal:ochre,Y:swap?ochre:teal})[name]||lilac,slate,1.3)+
    d(-4,-6,2,'#ffffff66')+text(0,4.6,name,19,['H','O','He','Ne'].includes(name)?ink:paper,13),z);
  const unit=(x,y,u,s=1,split=0,swap=0)=>{
    const up=u==='O₃'||u==='H₂O',labels=({Fe:['Fe'],Ne:['Ne'],He:['He'],CO:['C','O'],'CO₂':['O','C','O'],'H₂O':['H','O','H'],'O₃':['O','O','O'],'N₂':['N','N'],'O₂':['O','O'],'H₂':['H','H'],H:['H'],XY:['X','Y'],XX:['X','X'],YY:['Y','Y']})[u],
     A=labels.map((_,j)=>[(j-(labels.length-1)/2)*(split?31:22),up?j===1?-9:5:0]);
    return at(x,y,(split?b(-labels.length*15,-18,30*labels.length,36,ice,7,sea,1.2):poly(A,slate,5))+by(A,([a,b],j)=>marble(a,b,labels[j],1,swap)),s);
  };
  for(const [i,formula,task,why] of [
    [930,['CO₂'],'每添一个碳球，画面补上哪些原子？比较成组和拆看。','二氧化碳分子中碳原子居中，氧原子分居两端，呈直线形。'],
    [979,['CO','CO₂'],'保持分子数不变，点一组切换物质。逐个核对其中的氧。','CO 与 CO₂ 都含碳、氧两种元素，但每个分子含氧原子数不同。'],
    [1111,['H₂O'],'把前面的数加倍。每个分子里 H 右下角的数字也要翻倍吗？','前面的系数数分子，下标数一个分子里的原子。'],
    [1350,['CO₂'],'先数元素的种类，再拖动分子数。哪项总数不变？','每增加一个分子，就增加三个原子，但碳、氧两种元素不变。'],
    [1404,['O₂','H₂'],'切换为氢气，调到原子总数恰为 18。比较有几组。','图中各分子都有两个原子。分子数是原子总数的一半。'],
    [1421,['H','H₂','O₂'],'比较两组 H 和一组 H₂。相同的原子总数能代表相同的粒子吗？','2H 是两个独立氢原子，H₂ 是一个氢分子，数字位置不同。']
  ])add(i,'分组计数 · 一组里有几个',task+' 拆看模式只为计数，不表示分解。',[C('看法',['成组','拆看'])],(n,v,k)=>{
    const S=formula.length>1?formula[v]:formula[0],h=formula.length>1?k:v,N=S==='H'?1:['CO₂','H₂O'].includes(S)?3:2,nn=S==='H'?'个原子':'个分子';
    return [frame()+tag(62,24,(n===1?'':n)+S,105)+text(187,30,n+nn,121)+
      tabs(formula.length>1?2:1,h,['成组','拆看'],24,245,108)+
      r(n,j=>tap(1,formula.length>1?(v+1)%formula.length:1-v,unit(67+113*(j%3),61+38*Math.floor(j/3),S,.87,h)))+
      rail(0,n,1,presets[routes[i][2]][0].max),
      (h?'拆看':'成组')+' · '+S+'，'+n+nn+'。每组 '+N+' 个原子，共 '+n*N+' 个。'+(S==='CO₂'?'其中有 '+n*2+' 个氧原子。':S==='H₂O'?'其中有 '+2*n+' 个氢原子。':''),
      why+' 连线只标分组，不表示具体化学键。'];
  });
  for(const i of [902,1591])add(i,'单质 · 符号与粒子',i===902?'点物质标签，检查氖原子、铁原子和双原子分子的写法。铁按局部阵列示意。':'拖动份数。元素符号与单质的化学式何时写法相同？按计数单位示意。',i===902?[R('记录个数',1,6,6)]:[],(a,n)=>{
    const choices=i===902?['Ne','Fe','N₂','O₂']:['Fe','He','O₂','H₂','N₂'],S=choices[a],di=S.includes('₂');
    return [frame()+tap(0,(a+1)%choices.length,r(n,j=>unit(S==='Fe'?60+j%3*27:43+68*(j%3),S==='Fe'?63+29*Math.floor(j/3):42+63*Math.floor(j/3),S,1.2)))+
      panel(223,14,129,di?'双原子分子':S==='Fe'?'金属阵列局部':'单原子气体',S)+text(286,101,'原子 '+n*(di?2:1)+' 个',117)+rail(1,n,1,6,136,243,89)+tabs(0,a,choices),
      S+'，'+n+' 份共 '+n*(di?2:1)+' 个原子。'+(di?'每个分子含两个同种原子。':'此处每份按一个原子计。'),
      '铁和稀有气体的化学式用元素符号表示。氢气、氧气、氮气由双原子分子构成，需写出下标 2。'];
  });
  add(971,'同样多的氧原子 · 两种分子','同一总数，分别每两个或每三个氧原子归组。比较完整分子数。分组图用于计数。',[R('氧原子总数',6,18,12,'个',6)],(k,n)=>{
    const f=k?'O₃':'O₂',m=n/(2+k);
    return [frame()+tap(0,1-k,r(m,j=>unit(46+89*(j%4),26+43*Math.floor(j/4),f,1)))+
      text(180,146,n+' 个氧原子 ÷ '+(k+2)+' ＝ '+m+' 个分子',309)+tabs(0,k,['O₂','O₃'],177,6,174)+rail(1,n,6,18,177,211,121),
      n+' 个氧原子分为 '+m+' 个 '+f+' 分子。若按另一方式则为 '+n/(3-k)+' 个。',
      '氧气与臭氧都只含氧元素。分子的组成不同，属于不同物质。两种分子都没有引入其他元素。'];
  });
  add(933,'按氧原子预算核对分子数','给定可用于模型的氧原子数，碳球充足。点选式子分组，再看是否剩下单独的氧球。只作计数。',[],(n,k)=>{
    const m=Math.floor(n/(1+k)),extra=n%(1+k),S=k?'CO₂':'CO';
    return [frame()+tap(1,1-k,r(m,j=>unit(36+63*(j%5),24+34*Math.floor(j/5),S,.87)))+
      (extra?marble(333,76,'O')+target(333,76,14):'')+
      text(177,149,m+' 组 '+S+'，余 '+extra+' 个氧球',301)+rail(0,n,2,16,176,24,184)+tabs(1,k,['CO','CO₂'],176,231,122),
      '氧 '+n+' 个，每组 '+(1+k)+' 个，可组成 '+m+' 组 '+S+'，剩余 '+extra+' 个氧球。',
      '同样的氧原子数，分组数受每组用量影响。完整组数取整数部分，余下的球不计成分子。'];
  });
  add(1497,'球的颜色还是连接关系','比较两种连接方式，再换颜色。每组仍按字母来认，颜色只帮助区分。',[C('视图',['看组合','逐个数'])],(v,k)=>{
    const S=v===1?['XX','YY']:['XY','XY'];
    return [frame()+by(S,(s,j)=>tap(1,1-k,unit(89+j*181,60,s,2.35,k,v===2)+text(89+j*181,134,s,93)))+
      tabs(0,v,['XY 与 XY','XX 与 YY','交换配色']),
      (k?'分开计数':'连线成组')+' · '+(v===2?'已换颜色。':'')+S.join('、')+'，共 4 个原子、'+new Set(S).size+' 种分子。',
      v===1?'两种分子各由同种原子组成，对应两种单质。':'两组 XY 是同一种化合物的分子。只换颜色不会改变这种关系。'];
  });
  add(1473,'用哪种角度读化学式','按题设的假想物质切换宏观或微观。点统计口径，观察哪些信息必须指明一个分子。',[],(a,k,h)=>{
    const X=a?'P':'X',Y=a?'Q':'Y',n=a?3:1,S=a?'P₂Q₃':'X₂Y';
    return [frame()+tap(0,1-a,tag(178,22,S,111+18*a))+
      (k?b(55,49,250,75,paper,24,teal,2)+(h?r(2+n,j=>pin(180+(j-(1+n)/2)*42,85,j<2?X:Y,j<2?blue:ochre)):pin(145,85,X,blue)+pin(215,85,Y,ochre)):
      by([X,Y],(s,j)=>at(24,59+43*j,pin(0,0,s,j?ochre:blue)+(h?bar(28,-8,(j?n:2)*92,16,j?tan:sea):text(160,5,s+' 元素',185,j?ochre:blue)))))+
      text(180,145,h?k?'一个分子中各有 2、'+n+' 个':'组成原子个数比 2∶'+n:'含 '+X+'、'+Y+' 两种'+(k?'原子':'元素'),313)+
      tabs(1,k,['宏观','微观'],176,5,164)+tabs(2,h,['种类','数量'],176,180,172),
      S+'，'+(k?'一个分子':'这种物质')+'。'+(h?k?'含 2 个 '+X+' 原子和 '+n+' 个 '+Y+' 原子。':'组成原子个数比为 2∶'+n+'。':'只列种类 '+X+'、'+Y+'。'),
      '定性说明由哪些元素组成，微观定量必须说清每个分子中有几个各类原子。宏观物质不能只说成含几个原子。'];
  });


  for(const [i,F,A,task] of [
    [1009,'NaHCO₃',{Na:1,H:1,C:1,O:3},'只盯住氧一行。前面的数乘到氧的下标时，氢和碳是否也跟着变？'],
    [1032,'C₁₆H₁₀N₂O₂',{C:16,H:10,N:2,O:2},'给靛蓝的氮原子加上计数框，比较氮的数目和元素种类数。'],
    [1035,'Fe₂O₃',{Fe:2,O:3},'逐份增加氧化铁单位，铁球与氧球总数的比值是否改变？'],
    [1265,'Fe₃O₄',{Fe:3,O:4},'点铁一行，检查每添一份多了几个铁原子。'],
    [1277,'C₂H₆O',{C:2,H:6,O:1},'拖动份数，核对每份合计和元素种数有何不同。'],
    [1374,'KMnO₄',{K:1,Mn:1,O:4},'点氧一行，再看 Mn。双字母符号算几种元素？']
  ]){
    const keys=Object.keys(A),M=keys.length,N=Object.values(A).reduce((a,b)=>a+b,0),limit=presets[routes[i][2]][0].max;
    add(i,'按元素展开 · 计数框',task+' 竖向色框分份，小圆点只表示个数。',[C('选中元素',keys,i===1032?2:i===1009||i===1374?M-1:0)],(n,k)=>{
      const K=keys[k],rows=112/M,dx=187/limit;
      return [frame()+tag(180,19,(n===1?'':n)+F+' · 共 '+n*N+' 个原子',253)+by(keys,(name,j)=>{
        const u=A[name],nc=Math.ceil(Math.sqrt(u)),step=Math.min(9,(rows-6)/nc,(dx-5)/nc);
        return tap(1,j,at(9,41+rows*j,b(0,0,342,rows-2,j===k?lemon:paper,6)+text(21,rows/2+3,name,36)+
          r(n,x=>at(46+x*dx,2,b(0,0,dx-4,rows-6,ice,4)+r(u,v=>d((dx-4)/2+(v%nc-(nc-1)/2)*step,(rows-6)/2+(Math.floor(v/nc)-(Math.ceil(u/nc)-1)/2)*step,step*.42,[blue,ochre,plum,jade][j]))))+
          text(285,rows/2+4,u+' × '+n+' = '+n*u,102,j===k?jade:navy)+(j===k?l(0,4,0,rows-5,leaf,4):'')))
      })+rail(0,n,1,limit),
      '每份有 '+N+' 个原子，'+M+' 种元素。'+K+' 每份 '+A[K]+' 个，'+n+' 份共 '+A[K]*n+' 个。',
      '系数乘到每一种元素。各行合计为 '+keys.map(x=>A[x]*n).join(' + ')+' = '+n*N+'。增加份数不会增加元素种类。'];
    });
  }
  add(963,'括号里的一整组','切换拆组，先数括号外有几份，再看氧这一行是否也乘了同一个数。',[C('追踪',['氧','另一种元素'])],(a,h,k)=>{
    const count=a?3:2,m=a?4:1,other=a?'S':'H';
    return [frame()+tap(0,1-a,tag(180,21,a?'Al₂(SO₄)₃':'Ca(OH)₂',178))+
      r(a+1,j=>pin(42,68+j*40,a?'Al':'Ca'))+
      r(count,j=>tap(1,1-h,at(76+92*j,48,b(0,0,84,100,h?paper:ice,10,h?muted:blue,1.8)+
        pin(42,23,other,k?ochre:slate)+(h?l(5,43,78,43,muted,1.5):'')+
        r(m,u=>marble(a?26+(u%2)*30:42,(a?59:72)+(h?3:0)+Math.floor(u/2)*23,'O',.91))+
        (k?target(42,23,15):b(9,46,66,50,'none',6,ochre,2)))))+tabs(1,h,['整体','拆组'],178,7,170)+tabs(2,k,['氧',other],178,188,164),
      (h?'拆开核对':'保留整体')+'。'+(k?other:'O')+' 每组 '+(k?1:m)+' 个，'+count+' 组合计 '+count*(k?1:m)+' 个。',
      '括号外下标乘到组内每一种原子。'+(a?'三个硫酸根对应 3 个硫和 12 个氧，铝为 2 个。':'两个氢氧根对应 2 个氧和 2 个氢，钙为 1 个。')];
  });
  for(const i of [1096,1245,1098]){
    const sugar=i===1098,forms=sugar?['C₆H₁₂O₆','C₁₂H₂₂O₁₁']:i===1096?['H₂O₂','CO','CO₂']:['H₂O','CO₂'];
    add(i,'从个数到相对质量',sugar?'只看糖分子中的氢和氧。只换统计依据，比较两者比值如何变化。碳不计入。':'点击两行切换统计口径。相对原子质量按 H 取 1，C 取 12，O 取 16。',[],(a,k)=>{
      const S=forms[a],c=S.startsWith('CO'),n=sugar?a?22:12:c?1:2,m=sugar?n/2:S.endsWith('₂')?2:1,
        X=c?'C':'H',U=k?(c?12:1)*n:n,V=k?m*16:m,M=Math.max(U,V,4);
      return [frame()+tap(0,(a+1)%forms.length,tag(99,21,S,169))+tabs(1,k,['个数','相对质量'],21,191,161)+
        by([U,V],(v,j)=>tap(1,1-k,at(31,69+53*j,marble(0,0,j?'O':X,1.22)+b(25,-14,235,28,paper)+
          bar(25,-12,235*v/M,24,j?orange:sea)+r((j?m:n)-1,q=>l(25+(q+1)*235*v/M/(j?m:n),-11,25+(q+1)*235*v/M/(j?m:n),11,paper,1.4))+
          text(292,5,v,44))))+
        text(181,177,sugar?'氢∶氧 = '+(k?'1∶8':'2∶1'):U+' + '+V+' = '+(U+V),258),
        S+'，统计'+(k?'相对质量贡献':'原子个数')+'，'+X+' 为 '+U+'，O 为 '+V+'。'+(sugar?'这里只比较氢氧。':'合计 '+(U+V)+'。'),
        sugar?'两种糖的氢氧原子个数比都为 2∶1，计入相对原子质量后，质量比都为 1∶8。':'相对分子质量＝'+n+' × '+(c?12:1)+' ＋ '+m+' × 16 ＝ '+((c?12:1)*n+m*16)+'。'];
    });
  }
  for(const i of [1351,1474,1590]){
    const forms=i===1351?['Co','CO','NaCl']:i===1474?['NaCl','Co','CO']:['Co','CO','NaCl','CH₃COOH'];
    add(i,'大小写 · 逐字划界',i===1590?'拖动阅读进度。大写字母另起一个符号，下标和小写字母接在前一个符号后。':'点式子，观察 Co 和 CO 的边界差异。逐字核对第二个字母大写或小写的意义。',i===1590?[]:[R('读到字符',1,4,4,'个')],(k,n)=>{
      const F=forms[k],s=F.slice(0,n),tokens=s.match(/[A-Z][a-z]?₃?/g),names=tokens.map(q=>q.replace('₃','')),M=new Set(names).size,
        desc={Co:'钴',C:'碳',O:'氧',Na:'钠',Cl:'氯',N:'氮',H:'氢'};
      return [frame()+tabs(0,k,forms,21)+by([...F],(t,j)=>tap(1,j+1,tag(180+(j-(F.length-1)/2)*42,69,t,34,j>=n?muted:/[A-Z]/.test(t)?blue:ochre)))+
        by(tokens,(u,j)=>at(180+(j-(tokens.length-1)/2)*52,115,b(-23,-19,46,50,paper,8)+text(0,0,u,41)+text(0,23,desc[names[j]],38,jade)))+
        rail(1,n,1,i===1590?7:4),
        F+' · 游标 '+n+'。已读 '+s+'，按 '+tokens.join(' | ')+' 分组。'+(s===F?tokens.length+' 个符号位置，'+M+' 种元素。':'下一字符可能与末字母组成完整符号。'),
        'Co 是钴，CO 含碳和氧。Na 与 Cl 都是双字母符号。大写字母表示一个新符号，下标不另计种类，同一符号多次出现也只算一种元素。'];
    });
  }

  return labs;
})();
