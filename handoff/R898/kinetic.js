// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const kinetic898Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('kinetic898');
  const presets=[
    [R("乙下限",140,260,180,"mA"),C("单位",["mA","μA"],0)],
    [R("温度",50,300,80,"K",5)],
    [C("材料",["导体","半导体","绝缘体"],1),R("电压",1,3,2,"V")],
    [C("来源",["甲","乙","丙"],0),C("指示",["共用灯","独立灯"],0)],
    [C("关系",["串联","并联"],0),C("A",["断开","闭合"],1),C("B",["断开","闭合"],0)],
    [C("甲支路",["断路","完好"],1),C("乙支路",["断路","完好"],1),C("公共段",["断路","完好"],1)],
    [C("图例",["串联正常","甲被旁路","电源短路"],0),C("查电压",["甲","乙"],0)],
    [R("乙电阻",2,30,15,"Ω"),C("电压表",["跨甲","跨乙"],0),R("甲电阻",2,30,10,"Ω")],
    [R("乙电阻",0,30,15,"Ω"),C("电压表",["跨甲","跨乙"],0)],
    [R("电压",2,8,6,"V"),R("已有电阻",5,30,12,"Ω"),R("追加",0,40,15,"Ω",5)],
    [R("长度倍数",1,4,2,"倍",0.25),R("端电压",1,6,4,"V")],
    [R("待测电阻",2,40,10,"Ω"),C("仪表范围",["电流表读两路","电压表读两段"],0)],
    [R("电压",3,12,6,"V"),C("挡位",["串联","只用甲","并联"],0)],
    [C("线圈",["释放","吸合"],0),C("接入",["常开","常闭"],0),C("另一路供电",["无","有"],1)],
    [R("零点",0,10,4,"格"),R("读数",0,34,16,"格")],
    [C("触点",["断开","闭合"],0),C("视图",["器件轮廓","电路图"],1)],
    [R("甲电流",0,6,4,"格"),R("乙电流",0,6,3,"格"),C("位置",["干路","甲支路","乙支路"],0)],
    [C("运动",["靠近","远离","同速共移"],0),C("回路",["闭合","断开"],0),R("进程",0,10,4,"格")],
    [C("连接",["串联","并联"],0),R("乙电阻",5,30,20,"Ω",5),C("表位",["跨甲","跨乙","电源"],0)],
    [C("规则",["暗且有声","暗或有声"],0),R("测试行",1,4,3)],
    [R("电压记录行",1,3,2),R("电流记录行",1,3,2)],
    [R("电压",1,5,3,"伏"),C("元件",["甲","乙"],1)],
    [R("偏角",-45,45,20,"°"),R("拉力",1,10,5,"N")],
    [R("浸入",0,100,60,"%",5),R("液体密度",800,1300,1000,"kg/m³",50)],
    [R("样品体积",1,10,5,"cm³"),R("读数偏差",-1,1,0.5,"g",0.1)],
    [R("初始水量",10,80,35,"mL"),R("物体体积",5,40,25,"cm³"),R("浸入比例",0,100,100,"%")],
    [R("乙净质量",10,100,60,"g",5),R("乙体积",10,50,30,"cm³",10),C("显示",["整份","单位体积"],0)],
    [R("竖直深度",0,100,60,"厘米",5),R("液体密度",800,1200,1000,"kg/m³",50),C("容器",["直壁","斜壁"],1)],
    [R("压力",10,120,60,"N",5),R("接触面积",1,8,4,"dm²")],
    [R("样品质量",0,200,90,"g",5),C("显示",["总质量","去皮后"],1)],
    [R("半径比",1,4,2,"倍"),R("周期比",1,8,2,"倍")],
    [C("表面",["紧密贴合","接触不充分"],0),R("拉力",0,10,3,"N")],
    [R("混合后",70,90,77,"mL"),C("尺度",["液面","粒子类比"],0)],
    [R("左减右",-600,600,300,"Pa",50),R("密度",800,1200,1000,"kg/m³",50)],
    [R("内外压差",0,1800,1000,"Pa",100),C("管壁",["完好","漏气后等压"],0)],
    [R("竖直深度",0,100,40,"厘米",5),R("液体密度",800,1200,1000,"kg/m³",50),C("容器",["直壁","斜壁"],0)],
    [R("下游面积 / 上游",0.5,2,0.5,"倍",0.1),R("上游静压",2,5,4,"kPa")],
    [C("状态",["水","木块漂浮","重块","两块浸没"],3),R("木块体积",4,20,12,"cm³",2)],
    [C("砝码合计",["10 克","15 克","20 克"],1),R("游码",0,5,1,"克",0.5),C("蓝盒",["甲","乙","丙"],0)],
    [R("横轴取值",1,6,4),C("横轴",["体积","质量"],0)],
    [R("温度",0,8,3,"℃")],
    [R("底面深度",0,7,3,"格"),C("密度",["1 kg/L","1.2 kg/L"],0)],
    [R("乙速度",120,360,180,"m/min",10),R("时长",0,60,30,"s")],
    [R("初速度",0,6,4,"m/s"),R("阻力",1,5,2,"N")],
    [R("快照",0,6,4,"s"),C("运动",["运行","第 3 秒后停住"],0)],
    [R("转动阶段",0,10,7,"格"),R("最大抬高",10,50,30,"厘米",5)],
    [C("中间轮",["无","加入"],0),R("输入转角",0,360,45,"°",5)],
    [R("车长",2,8,6,"米",2),R("已过",0,10,6,"秒")],
    [R("移动",0,5,3,"米"),C("路径",["水平","上升"],0),C("选中力",["向上托力 20 N","向右推力 10 N"],0)],
    [R("前段",1,6,3,"米"),R("后段",1,6,4,"米")],
    [R("乙功率",10,40,30,"瓦",5),R("乙运行",1,8,3,"秒"),R("第几秒",0,8,5)],
    [R("上升高度",0,5,3,"米"),R("拉力",40,60,50,"牛",5)],
    [R("乙滑行",1,8,4,"米"),R("乙阻力",1,5,3,"牛")],
    [R("摆角",-48,48,0,"°",6),C("经过方向",["向右","向左"],0)],
    [R("右坡底边",3,10,6,"格"),R("起始高度",2,6,5,"格")],
    [R("轨道位置",0,360,90,"°",15),R("偏心率",1,6,4," / 10")],
    [C("成分",["纯冰","含杂质样品"],0),C("外压",["标准气压","其他气压"],0)],
    [C("通道",["金属棒","流体循环","辐射"],0),R("进程",0,8,3,"格")],
    [R("测点",1,6,4,"号"),C("探测",["接收辐射","接触电阻"],1)],
    [R("乙质量",0.1,0.8,0.5,"kg",0.1),R("共同温度",10,40,20,"℃")],
    [R("时刻",0,10,4,"min"),R("温度",20,60,35,"℃")],
    [R("测点",1,6,4,"号"),C("探测",["接收辐射","接触电阻"],0)],
    [R("温升",1,8,4,"℃"),C("初态",["冰 −10℃","水 20℃"],0)],
    [R("乙下限",20,50,35,"%"),R("乙跨度",1,12,10,"百分点")],
    [R("计划",0,30,12,"轮"),R("每轮",3,15,6,"J")],
    [R("入射辐射",50,200,100,"J",10),R("有用占比",0,100,20,"%",0.1)],
    [R("净吸热",-60,60,20,"格"),C("视图",["质量组成","相变状态"],0)],
    [R("阶段",1,3,2,"段"),C("观察",["物态","热量"],0)],
    [R("吸热",-300,300,-60,"J",10),R("外界做功",-300,300,120,"J",10)],
    [R("吸热",-300,300,100,"J",10),R("外界做功",-300,300,-40,"J",10)],
    [C("环节",["机械能 → 电能","电能 → 光能"],0),R("本段主输出",0,100,76,"%")],
    [C("环节",["动能 → 电能","电能 → 内能"],1),R("本段主输出",0,100,76,"%")],
    [C("环节",["水能 → 机械能","机械能 → 电能"],1),R("本段主输出",0,100,76,"%")],
    [C("环节",["化学能 → 内能","内能 → 机械能","机械能 → 电能"],1),R("本段主输出",0,100,76,"%")],
    [C("记录",["开始","受热","冷却后"],1),R("尺子错开",0,3,1,"格")],
    [C("环节",["流水 → 轮轴转动","轮轴转动 → 电能"],0),R("本段主输出",0,100,76,"%")],
    [C("环节",["车轮转动 → 轮胎内能","轮胎内能 → 周围空气"],0),R("本段主输出",0,100,76,"%")],
    [C("环节",["流动 → 轮转","轮转 → 带动物体"],0),R("本段主输出",0,100,76,"%")],
    [R("两线间距",50,100,80,"毫米",10),R("相对零线",-20,50,25,"毫米",5)],
    [R("继续吸热",0,20,8,"份")],
    [C("过程",["持续吸热","持续放热"],0),R("时刻",0,8,4)],
    [R("加热时长",0,16,10,"格"),R("乙沸点",60,100,85,"℃",5)],
    [R("观察窗",1,3,2),C("画面",["外观","叠加水的标记"],0)],
    [R("每轮补充",0,8,2,"份"),R("尝试运行",0,12,6,"轮")],
    [R("墙外示意值",0,10,3,"格"),R("室内回波",0,10,8,"格")],
    [C("测点",["中心","边侧"],0),R("记录线数",2,8,5,"条")],
    [R("记录序号",1,5,4,"帧"),C("叠加",["原图","位置刻度"],0)],
    [C("受光",["右半","全圆","左半"],0),R("乙清晰度",1,5,5,"格")],
    [C("结构",["单透镜","理想反射镜"],0),C("位置",["地面","空间"],0),R("帧号",1,9,3,"帧")],
    [R("记录序号",1,5,2,"帧"),C("叠加",["原图","位置刻度"],0)],
    [C("照明",["阳光","遮住阳光"],0),C("观察路径",["通畅","遮挡"],0)],
    [R("全程",100,4000,3000,"万 km",100),R("单次最大",1,40,5,"万 km")],
    [C("系统",["手机与基站","地面站与卫星"],0),C("位置",["说话处","无线段","播放处"],1),C("介质",["空气","设为真空"],0)],
    [C("模型",["焦点偏前","恰在屏上","焦点偏后"],0),C("附加镜片",["凹透镜","无","凸透镜"],1)],
    [C("通道",["可见光谱","红外探测","射电记录"],2),R("读点",1,6,3,"号")],
    [C("光源",["发光","熄灭"],0),C("通道",["畅通","遮住入射","遮住返回"],0)],
    [R("次序",1,8,4),C("标记",["所选行星","相邻行星"],0)],
    [R("影线方向",-50,50,10,"°",5),C("底盘",["原位","转过20°"],0)],
    [R("影线方向",-50,50,20,"°",5),C("底盘",["原位","转过20°"],0)],
    [C("图层",["轨道次序","相对大小"],0),C("行星",["金星","地球","木星"],1)],
    [R("周期位置",0,8,4,"格"),C("查看",["时间顺序","亮面比较"],0)],
    [R("有效长度",3,12,8,"格"),C("其他条件",["相同","也改变了"],0)],
    [R("周期位置",0,8,6,"格"),C("查看",["时间顺序","亮面比较"],0)],
    [C("记录",["春分","夏至","秋分","冬至"],0),C("条件",["当地正午","换了时刻"],0)],
    [C("环境",["水中","金属条","真空间隙"],0),R("前沿",0,12,6,"格")],
    [R("一年内进度",0,52,7,"/52"),C("对照",["太阳居中","跟随地球"],0)],
    [R("次序",1,8,3),C("标记",["所选行星","相邻行星"],0)],
    [R("周期位置",0,8,2,"格"),C("查看",["时间顺序","亮面比较"],0)],
    [R("物距",5,30,15,"厘米",2.5),C("视图",["物像","光线"],1)],
    [R("目标距离",20,100,60,"米",10),C("计时方式",["对面接收","原处收回波"],1),R("计时进度",0,100,70,"%",10)],
    [R("标线",1,4,3),C("颜色层",["图例色","灰度"],0),C("图签",["显示","暂时隐藏"],0)],
    [C("模型",["选择性膜","简化多孔片"],0),C("对象",["小圆","大圆","三角"],0),R("通过进度",0,8,5)],
    [C("对象",["长形细胞","红细胞","白细胞"],1),C("显示倍率",["1 倍","1.5 倍","2 倍"],2),R("测量跨度",10,170,75,"图格"),C("单位",["μm","nm"],0)],
    [R("旋转",0,360,0,"°",10),C("表面",["半透明","只看内部","前半剖开"],0),C("追踪",["核","线粒体","小泡"],0)],
    [C("取景部位",["绿色叶肉","鳞片叶内表皮","根尖非绿色区"],0),R("取景位置",1,6,2),C("观察层",["组织","放大细胞","分工示意"],0)],
    [R("图样左右",-4,4,4,"格"),R("图样上下",-4,4,-1,"格"),C("对照",["正向","上下颠倒","半周旋转"],2)],
    [R("阶段",1,4,1),R("起始染色体数",2,6,4,"条",2),C("标记",["按来源","标着丝粒"],0)],
    [C("标记",["目镜","物镜","调焦部件","载物台","镜座"],1),C("图型",["直筒示意","斜筒示意"],0),C("标注",["只看引线","核对功能"],0)],
    [C("模型",["选择性膜","简化多孔片"],1),C("对象",["小圆","大圆","三角"],0),R("通过进度",0,8,5)],
    [C("对象",["长形细胞","红细胞","白细胞"],0),C("显示倍率",["1 倍","1.5 倍","2 倍"],1),R("测量跨度",10,170,75,"图格"),C("单位",["μm","nm"],0)],
    [C("标记",["目镜","物镜","调焦部件","载物台","镜座"],2),C("图型",["直筒示意","斜筒示意"],0),C("标注",["只看引线","核对功能"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],0),R("阶段",0,4,2),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("对象",["长形细胞","红细胞","白细胞"],2),C("显示倍率",["1 倍","1.5 倍","2 倍"],1),R("测量跨度",10,170,75,"图格"),C("单位",["μm","nm"],1)],
    [R("开度示意",0,4,3),C("窗口",["单个气孔","等面积计数","扩大计数区"],1),C("样本",["叶片甲","叶片乙"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],1),R("拉开间距",0,8,3,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("追踪",["纤毛","口沟与食物泡","伸缩泡","细胞核"],2),R("连续快照",0,12,4),C("观察层",["完整个体","局部放大"],0)],
    [C("取景部位",["绿色叶肉","鳞片叶内表皮","根尖非绿色区"],1),R("取景位置",1,6,2),C("观察层",["组织","放大细胞","分工示意"],0)],
    [C("追踪",["纤毛","口沟与食物泡","伸缩泡","细胞核"],1),R("连续快照",0,12,4),C("观察层",["完整个体","局部放大"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],2),R("拉开间距",0,8,1,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("标记",["目镜","物镜","调焦部件","载物台","镜座"],0),C("图型",["直筒示意","斜筒示意"],0),C("标注",["只看引线","核对功能"],0)],
    [C("追踪",["纤毛","口沟与食物泡","伸缩泡","细胞核"],3),R("连续快照",0,12,4),C("观察层",["完整个体","局部放大"],0)],
    [R("标线终点",0,4,2),C("图层",["模拟视野","轮廓描图","图文叠加"],2),C("取景",["原位","平移视野"],0)],
    [R("图样左右",-4,4,1,"格"),R("图样上下",-4,4,-1,"格"),C("对照",["正向","上下颠倒","半周旋转"],2)],
    [C("细胞形态",["上皮细胞","肌细胞","神经细胞","白细胞"],1),C("结构",["完整外形","细胞核","细胞边界"],0),R("细节",1,3,2)],
    [R("阶段",1,4,2),R("起始染色体数",2,6,4,"条",2),C("标记",["按来源","标着丝粒"],0)],
    [R("已完成轮次",0,3,2),C("显示大小",["小图","大图"],0),C("计数",["逐个描边","只看整体"],0)],
    [C("对象",["长形细胞","红细胞","白细胞"],0),C("显示倍率",["1 倍","1.5 倍","2 倍"],0),R("测量跨度",10,170,75,"图格"),C("单位",["μm","nm"],1)],
    [C("追踪",["纤毛","口沟与食物泡","伸缩泡","细胞核"],0),R("连续快照",0,12,4),C("观察层",["完整个体","局部放大"],0)],
    [C("对象",["长形细胞","红细胞","白细胞"],0),C("显示倍率",["1 倍","1.5 倍","2 倍"],0),R("测量跨度",10,170,75,"图格"),C("单位",["μm","nm"],0)],
    [R("褶皱数量",1,6,2),R("褶皱高度",0,6,4,"格"),C("放大窗",["上皮与绒毛","几何展开"],0)],
    [R("褶皱数量",1,6,4),R("褶皱高度",0,6,4,"格"),C("放大窗",["上皮与绒毛","几何展开"],0)],
    [C("追踪物",["水和无机盐","运输中的有机物"],0),C("图层",["整株","横切","纵切"],0),R("路径进度",0,10,4)],
    [C("追踪物",["水和无机盐","运输中的有机物"],1),C("图层",["整株","横切","纵切"],0),R("路径进度",0,10,4)],
    [C("视角",["横切面","纵切面","壁的局部"],1),R("观察层",1,3,1),C("方向标记",["显示","隐藏"],0)],
    [R("取景层",1,4,2),R("层间距",0,8,3,"格"),C("辅助名称",["显示","隐藏"],0)],
    [C("对象",["水螅俯视","涡虫背面"],0),R("切面方向",0,150,30,"°",30)],
    [C("对象",["家蚕","蝗虫","蛙"],0),R("节点",1,4,2,"格"),C("材料",["形态","特点"],0)],
    [C("对象",["家蚕","蝗虫","蛙"],2),R("节点",1,4,2,"格"),C("材料",["形态","特点"],0)],
    [C("起点",["右心房","右心室","肺静脉","左心室"],0),R("前行",0,12,3,"站"),C("图层",["路线","含氧变化"],0)],
    [R("原尿中水",10,20,18,"份"),R("重吸收",8,20,16,"份")],
    [C("观察",["沿通道","穿过边界"],0),R("进度",0,10,5,"格")],
    [C("观察",["氧和营养物质","代谢废物","脐带血流"],0),R("进度",0,10,5,"格")],
    [C("起点",["右心房","右心室","肺静脉","左心室"],2),R("前行",0,12,3,"站"),C("图层",["路线","含氧变化"],0)],
    [R("褶数",1,8,4,"个"),R("褶高",0,6,3,"格")],
    [C("起点",["右心房","右心室","肺静脉","左心室"],3),R("前行",0,12,3,"站"),C("图层",["路线","含氧变化"],0)],
    [C("起点",["右心房","右心室","肺静脉","左心室"],1),R("前行",0,12,3,"站"),C("图层",["路线","含氧变化"],0)],
    [C("乙图比例尺",["缺失","和甲相同","放大两倍"],0)],
    [C("物质",["CO₂","H₂CO₃"],0),R("碳的候选正价",1,5,3)],
    [R("整倍数",1,5,1)],
    [R("查看第几行",1,4,3)],
    [C("方向",["同一行","同一列"],0)],
    [C("档案",["仅预测","后来测量","另一测量"],0)],
    [R("明显偏转",0,8,4)],
    [C("候选式",["XO₂","Y₂O₃"],0),R("正价",1,5,4)],
    [C("物质",["Ca(OH)₂","Mg(OH)₂"],0),R("份数",1,4,3)],
    [C("样品",["盐水","糖水"],0),R("示意时刻",0,5,2)],
    [R("配对数",0,5,2)],
    [C("图组",["两种酸","两种碱"],0),C("图层",["全体","只看共有"],0)],
    [R("查看第几行",1,5,2)],
    [C("记录",["甲图","乙图","倒序记录"],0)],
    [C("组成",["XY","X₂Y₃","X₂Y"],0),R("X 正价",1,3,2)],
    [R("C₆₀ 笼数",1,7,3),R("C₇₀ 笼数",1,7,6)],
    [R("单位数",1,5,3)],
    [C("模型",["无内部结构","包含电子"],0),C("证据",["固定组成","发现电子"],1)],
    [C("记录",["CO₂ 中的氧","纯成分中 E"],0),R("纯成分占比",10,100,100,"%",10)],
    [C("粒子",["分子","离子"],1),R("示意时刻",0,6,3,"格")],
    [C("反应物",["A 和氧气","两者都非氧气"],0),C("生成物",["只有 C","C 和 D"],1)],
    [C("元素",["C","O"],0),C("索引",["原子序数","相对原子质量"],0)],
    [R("画面序号",0,5,2),C("右图照明",["相同","更亮"],0)],
    [C("形式",["P(QR₂)ₙ","Q₂(PQ₃)ₙ"],0),R("括号外 n",1,4,3)],
    [C("未知项",["H₂O 中 O","CO₂ 中 C"],0),R("绝对值",1,5,2)],
    [C("材料",["水","金刚石","氯化钠"],1)],
    [C("比对",["23 与 1","48 与 16"],0)],
    [C("放大",["序数","符号","相对质量"],0)],
    [C("最简比",["1∶1","2∶1"],0),R("整倍数",1,4,2)],
    [C("档案",["档案一","档案二"],0),C("时点",["之前","之后"],0)],
    [C("元素",["铝","氧","氦"],0)],
    [C("对照",["等质量、体积变大","质量体积都翻倍"],0)],
    [R("同一时刻",0,5,3),C("右图",["静置","有整体流动"],0)],
    [C("X 价",["+3","+2"],0),R("X 个数",1,4,2),R("Y 个数",1,6,2)],
    [R("外部转入",0,5,2.3," g",0.1)],
    [R("甲剩余",0,18,5," g"),C("账目",["只看甲","乙也减少 6 g"],0)],
    [C("档案",["单份 20 g","两份 54 g"],0),R("氧的质量",2,18,6," g")],
    [C("档案",["80 g 样品","百克报告"],1),R("填报铁量",50,90,80," g")],
    [C("A、B、C 质量比",["3∶2∶5","2∶4∶6"],0),R("B 库存",2,20,8," g")],
    [C("记录",["6、9、15","8、10、18","12、16、30"],0)],
    [C("纯成分含铁率",["65%","70%"],0),R("矿物占比",0,100,80,"%",5)],
    [C("比较量",["分子个数","相对质量"],0),R("比例组数",1,3,1)],
    [R("末读数",50,60,56," g")],
    [R("乙总质量",20,120,60," g",5)],
    [R("乙增加",0,6,4," g")],
    [C("记录",["容器加样品","标准物"],0),R("固定偏差",-2,3,0," g")],
    [R("进入",0,8,5," g"),R("离开",0,8,2," g")],
    [R("提纲层次",1,3,1)],
    [C("档案",["单批 40 吨","两批各 20 吨"],0),R("末批占比",60,100,90,"%",5)],
    [C("档案",["200 g 单份","100 g 与 80 g"],1),R("末份含铁率",25,90,75,"%",5)],
    [R("序号",1,3,2)],
    [R("体积差",1,20,7,"格")],
    [C("氢气体积",["28 mL","40 mL"],1),R("氧气实测",10,24,18," mL")],
    [C("记录",["90 g 样本","60 g 样本"],0),R("扣除比例",0,100,100,"%",25)],
    [C("档案",["A 耗 9，C 得 12","A 耗 12，C 得 18"],1),R("D 生成量",0,10,6," g")],
    [C("末态范围",["整套","只计样品"],0),R("外壁附着",0,1,0.3," g",0.1)],
    [R("矿石总量",40,160,80," kg",10),R("氧化铁占比",10,100,50,"%",10)]
  ];
  const routes={
    37: ["physics.compare-current-magnitude-ranges-after-aligning-unit-prefixes","统一安、毫安和微安后再比较电流区间", 0],
    229: ["physics.restrict-a-material-property-claim-to-its-temperature-range","给材料电阻性质的结论保留温度条件", 1],
    396: ["physics.suke9-upper-conductivity-materials","按导电能力区别半导体和绝缘体", 2],
    417: ["physics.suke9-upper-numbered-display","从服务呼叫模型识别信号来源", 3],
    473: ["physics.r835.001","串联开关与并联开关", 4],
    474: ["physics.r835.002","并联支路断路的特征", 5],
    475: ["physics.r835.003","局部短路与电源短路", 6],
    476: ["physics.r835.005","串联分压与电阻之比", 7],
    477: ["physics.r835.006","滑动变阻器与两表示数变化", 8],
    478: ["physics.r835.007","串联限流电阻的最小值", 9],
    479: ["physics.r835.008","导线拉长后电阻的变化", 10],
    480: ["physics.r835.009","伏安法中电表内阻引起的偏差", 11],
    481: ["physics.r835.010","定值电阻的电功率与多挡加热", 12],
    482: ["physics.r835.011","继电器的常开触点与常闭触点", 13],
    483: ["physics.r835.013","传感器的零点与量程换算", 14],
    1779: ["science.flashlight-parts-and-bulb-battery","从手电筒结构说明小灯泡的闭合回路", 15],
    2113: ["science.r835.038","干路电流与支路测点", 16],
    2114: ["science.r835.039","闭合电路与感应电流", 17],
    2172: ["science.r843.005","串联分压与并联等压", 18],
    2258: ["science.r863.059","同时满足两个触发条件才执行的控制逻辑", 19],
    2267: ["science.r863.077","直流用电器的实际电功率可由同一时刻的电压和电流求出", 20],
    2268: ["science.r863.079","从弯曲的电流电压图判断不同工作点的电阻", 21],
    3: ["physics.align-the-spring-axis-with-the-force-being-measured","核对测力计轴线与被测拉力的方向", 22],
    16: ["physics.buoyancy","阿基米德原理与浮力", 23],
    22: ["physics.check-mass-volume-scatter-against-a-ratio-and-flag-one-inconsistent-row","用给定误差范围判断质量体积表中的不一致记录", 24],
    69: ["physics.displaced-volume","排开液体的体积", 25],
    193: ["physics.mass-per-volume","密度是单位体积的质量", 26],
    207: ["physics.pattern-liquid-depth","液体压强随深度变化", 27],
    216: ["physics.pressure-contact","受力面积与压强", 28],
    232: ["physics.scale-tare","用去皮法测液体质量", 29],
    235: ["physics.select-indirect-mass-evidence-for-objects-outside-a-balance-range","辨认无法直接称量时可用的间接证据", 30],
    328: ["physics.suke8-lower-cohesion","从分开物体所需的力推断分子间引力", 31],
    339: ["physics.suke8-lower-grain","从混合总体积的变化提出微粒间隙假说", 32],
    486: ["physics.r835.025","液面高度差与上方气压差", 33],
    487: ["physics.r835.026","吸管中的液柱与大气压", 34],
    2111: ["science.r835.036","液体压强中的竖直深度", 35],
    2112: ["science.r835.037","截面变化与流体静压", 36],
    2243: ["science.r863.006","漂浮物完全浸没的体积要扣除辅助物", 37],
    2248: ["science.r863.017","砝码质量与游码读数共同表示平衡质量", 38],
    2249: ["science.r863.018","质量体积图中过原点直线的斜率对应密度", 39],
    2250: ["science.r863.021","水在约4℃时密度最大", 40],
    2256: ["science.r863.040","浮力取决于排开液体的重力", 41],
    49: ["physics.compare-reported-rates-only-after-matching-the-counting-unit-and-time-unit","对照两份速率标签时统一每次所数的量与时间单位", 42],
    148: ["physics.jiaoke8-upper-motion","把运动现象和能量变化配成问题", 43],
    285: ["physics.sk8u-machine-observation","从参观任务中选出可以记录的机械变化", 44],
    415: ["physics.suke9-upper-machine-purpose","用动作与效果说明机械的作用", 44],
    491: ["physics.r843.004","水碓怎样利用流水舂米", 45],
    2097: ["science.r835.007","中间齿轮与传动方向", 46],
    2247: ["science.r863.015","在限定时间内能否到达要比较可走路程与所需路程", 47],
    2259: ["science.r863.061","判断一个力是否做功要看沿这个力方向的位移", 48],
    2260: ["science.r863.062","沿恒力方向直线移动时，功等于力与路程的乘积", 49],
    2261: ["science.r863.063","功率表示每单位时间完成多少功", 50],
    2262: ["science.r863.064","提升功要用物体上升的高度，不能直接套用拉绳距离", 51],
    2263: ["science.r863.065","用阻力做功估计运动物体原来的动能", 52],
    2264: ["science.r863.067","理想摆两次经过同一点时速率相同、方向相反", 53],
    2265: ["science.r863.068","理想斜面上升高度受初始能量限制", 54],
    2266: ["science.r863.069","椭圆轨道的近地点与远地点有不同能量分配", 55],
    45: ["physics.compare-melting-point-claims-only-under-the-stated-composition-and-pressure","给熔点读数保留成分和压强条件", 56],
    80: ["physics.distinguish-three-heat-transfer-mechanisms-by-the-presence-of-matter-and-bulk-motion","根据介质和整体运动区分传导、对流与辐射", 57],
    195: ["physics.match-a-thermometer-card-to-its-temperature-sensitive-quantity","按温度敏感量给不同温度计分组", 58],
    239: ["physics.separate-average-particle-motion-from-total-internal-energy","区分温度、样品多少和内能总量", 59],
    262: ["physics.sk8u-cooling-table","将冷却表中的时间和温度放到正确的轴上", 60],
    275: ["physics.sk8u-fridge-map","对照色标读冰箱外壳的温度分布", 61],
    315: ["physics.specific-heat-row-by-state","按物态选择比热容数据并预测温升", 62],
    375: ["physics.suke9-lower-interval","用热机效率区间判断能否直接排序", 63],
    376: ["physics.suke9-lower-never","用收支差核查无限供能的断言", 64],
    384: ["physics.suke9-lower-sun-index","按索引续表把能源名称与守恒规律分别定位", 65],
    488: ["physics.r835.028","冰水共存时的吸热与放热", 66],
    490: ["physics.r843.002","青铜器铸造中的两次物态变化", 67],
    1676: ["science.balance-input-output-and-storage-in-a-device","给连续运行模型记输入、输出与储能账", 68],
    1719: ["science.compare-work-and-heat-at-the-same-system-boundary","从同一系统边界辨认做功、传热及热量", 69],
    1762: ["science.energy-chain-device-outputs","按输入与多个输出说明常见装置中的能量变化", 70],
    1763: ["science.energy-transfer-and-conversion-examples","用生活实例说明能量转化和物体间传递", 71],
    1802: ["science.hydropower-generator-energy-conversion","沿流水涡轮发电机追踪水能到电能", 72],
    2049: ["science.trace-energy-forms-from-primary-sources","从一次能源到设备输出追踪不同形式的能量", 73],
    2122: ["science.r835.068","金属条变长后还能缩回", 74],
    2147: ["science.r835.116","水轮机与发电机的能量传递", 75],
    2153: ["science.r835-old.009","摩擦时动能转化为内能", 76],
    2155: ["science.r835-old.013","风和流水也有动能", 77],
    2244: ["science.r863.007","两端已知温度能标定中间刻度", 78],
    2251: ["science.r863.025","晶体到达熔点后还需要吸热才能继续熔化", 79],
    2252: ["science.r863.026","同一纯晶体的熔点和凝固点在相同压强下相同", 80],
    2253: ["science.r863.028","同一压强下的沸点差能帮助判断何时开始沸腾", 81],
    2254: ["science.r863.029","可见白雾与不可见的水蒸气不是同一物态", 82],
    2269: ["science.r863.081","循环装置初始储能不能冒充持续供能", 83],
    77: ["physics.distinguish-reduced-sound-transmission-from-reduced-reverberation","区分外侧传播减弱与内部反射减弱两种证据", 84],
    88: ["physics.eight-upper-sound-check-source-and-listener-positions-in-an-acoustic-reflection-diagram","沿反射图辨认哪一个位置得到更强的声音", 85],
    175: ["physics.jiaoke8-upper-wonder","从现象中提炼需要解释的问题", 86],
    179: ["physics.keep-a-lunar-phase-record-separate-from-instrument-revealed-surface-detail","把月相时序与影像中可见的表面细节分别记载", 87],
    245: ["physics.separate-lens-colour-fringing-and-atmospheric-blur-in-telescope-comparisons","比较望远镜材料时分别注明色差来源和大气干扰", 88],
    259: ["physics.sk8u-colour-record","从泡膜色彩的观察中提出比较问题", 89],
    302: ["physics.sk8u-sunlight","从阳光下看到的景物提出光路问题", 90],
    344: ["physics.suke8-lower-jumps","用每次前进距离估算天文行程次数", 91],
    489: ["physics.r841.002","移动通信与卫星通信的无线段", 92],
    1866: ["science.locate-lens-images-and-correct-focus-on-a-fixed-screen","从成像位置选择透镜与视力矫正方向", 93],
    1876: ["science.match-electromagnetic-bands-to-sensors","按电磁波谱给观测仪器选合适频段", 94],
    2107: ["science.r835.023","反光标志与照明方向", 95],
    2108: ["science.r835.026","八颗行星的排列顺序", 96],
    2135: ["science.r835.092","日晷刻度的核对与改进", 97],
    2138: ["science.r835.096","日晷影线与时刻估计", 98],
    2143: ["science.r835.109","行星轨道图和大小图的读法", 99],
    2151: ["science.r835-old.003","月相的盈亏周期", 100],
    2152: ["science.r835-old.006","空气柱长度与公平比较", 101],
    2154: ["science.r835-old.011","看见发光物体与不发光物体", 95],
    2156: ["science.r835-old.015","半圆月亮前后的变化", 102],
    2159: ["science.r835-old.022","同一根竖杆的四季正午影长", 103],
    2160: ["science.r835-old.023","水中和固体中的传声路线", 104],
    2161: ["science.r835-old.030","日地月模型中的两层绕行", 105],
    2162: ["science.r835-old.031","月球模型中的入射光与反射光", 95],
    2164: ["science.r841.003","地球在太阳系中的位置", 106],
    2165: ["science.r841.005","新月、上弦月、满月和下弦月", 107],
    2173: ["science.r843.007","凸透镜何时成放大的像", 108],
    2242: ["science.r863.004","回波测距的计时覆盖往返两段", 109],
    981: ["biology.artificial-color-legend","看图注分辨单细胞生物照片的人工设色", 110],
    998: ["biology.bnu-seven-lower-folio-12","区分膜模型中的通过与阻隔", 111],
    1021: ["biology.bnu-seven-lower-folio-35","用同一比例尺比较血细胞图", 112],
    1029: ["biology.bnu-seven-lower-folio-67","分清模型中的对应和简化", 113],
    1075: ["biology.connect-an-organ-and-a-cell-structure-when-reading-photosynthesis-evidence","把叶片的主要作用与细胞里能捕获光的结构连起来", 114],
    1174: ["biology.inverted-microscope-slide-motion","用倒像的位移找回视野边缘的目标", 115],
    1214: ["biology.jishao-r357-count-by-pairs","把体细胞染色体图中的对数换成条数", 116],
    1262: ["biology.label-line-scope","靠指示线末端确认仪器图各处名称", 117],
    1276: ["biology.membrane-inspiration","分辨人工膜借鉴的功能和天然细胞膜的身份", 118],
    1277: ["biology.membrane-selective-exchange","从内外物质变化解释细胞膜的选择性", 111],
    1283: ["biology.microscope-estimate-size-from-scale-bar","用显微图标尺估算单个细胞的长度", 119],
    1284: ["biology.microscope-focus-key","从显微镜部件图分清放大和调焦", 120],
    1318: ["biology.north-r358-meristem","用保持分裂能力识别植物分生组织", 121],
    1319: ["biology.north-r358-micrometre","用统一单位比较微米级的细胞长度", 122],
    1322: ["biology.north-r358-pair-at-pore","按成对关系核对保卫细胞计数", 123],
    1323: ["biology.north-r358-palisade-sponge","借栅栏和海绵的比喻辨认叶肉排列", 124],
    1335: ["biology.north-r358-single-living-unit","从草履虫事例看一个细胞能否独立生活", 125],
    1338: ["biology.north-r358-specimen-caption","把植物名称和细胞取自的部位写在一起", 126],
    1339: ["biology.north-r358-structure-jobs","将草履虫的结构和活动配回对应栏", 127],
    1345: ["biology.north-r358-two-leaf-faces","用叶肉结构差异解释同一片叶的深浅", 128],
    1369: ["biology.pep7u-euglena-whole-parts","用眼虫模型区分细胞内结构与完整个体", 110],
    1379: ["biology.pep7u-label-endpoint-limit","依据图中标线辨认显微镜图的共同部分", 129],
    1388: ["biology.pep7u-paramecium-map-branches","沿概念图把不同生命活动连回同一个细胞", 130],
    1398: ["biology.pep8l-accessible-color-key","识别只用颜色传递信息的局限", 110],
    1441: ["biology.printed-symbol-vs-cell","辨清视野里的文字标记与生物结构", 131],
    1472: ["biology.rotated-letter","用半周转动检验方向图里的上下与左右", 132],
    1501: ["biology.single-cell-outline-name","用形状词概括教材画出的几种基本轮廓", 133],
    1517: ["biology.suke-r354-color-key-not-an-extra-letter","用图例区分染色体字母和颜色标记", 134],
    1550: ["biology.suke-r356-division-count-and-size","区分胚胎发育图中的细胞数与图像大小", 135],
    1600: ["biology.suke-r356-units-for-pictures","用计量附录统一长度单位后比较记录", 136],
    1614: ["biology.unicellular-whole-life-functions","由独立生命活动识别单细胞生物", 137],
    1638: ["biology.r835.035","不同显微图中的实际长度比较", 138],
    1007: ["biology.bnu-seven-lower-folio-18","用褶皱和绒毛解释接触面积", 139],
    1008: ["biology.bnu-seven-lower-folio-19","比较平面和折叠肠壁模型的展开面积", 140],
    1317: ["biology.north-r358-linked-paths","把不同器官的管道连成一条运输路线", 141],
    1337: ["biology.north-r358-source-to-route","把有机物的制造、运输和利用连成三段", 142],
    1463: ["biology.reproductive-diagram-view","从图名和指示线辨认同一系统的不同视角", 143],
    1560: ["biology.suke-r356-leader-line-inset","借引线把局部放大图放回人体示意图", 144],
    1631: ["biology.r835.009","辐射对称与两侧对称的检索", 145],
    1632: ["biology.r835.015","有机物的制造部位与储藏部位", 142],
    1633: ["biology.r835.018","蛹期与昆虫的两类变态发育", 146],
    1634: ["biology.r835.019","蝌蚪到成蛙的呼吸与运动", 147],
    1635: ["biology.r835.023","心脏四腔与相连的大血管", 148],
    1636: ["biology.r835.026","原尿水量、重吸收量与尿量", 149],
    1637: ["biology.r835.032","管内流动与跨壁交换的图例", 150],
    1639: ["biology.r835.036","胎盘交换物质与脐带输送血液", 151],
    1640: ["biology.r851.001","从任意一站补全一圈血流", 152],
    1644: ["biology.r851.017","用同样宽的两段内壁比较实际接触面", 153],
    1645: ["biology.r851.020","判断血液含氧量变化要跨过交换部位", 154],
    2167: ["science.r841.009","肺循环与体循环的路线", 155],
    502: ["chemistry.beijing-nine-upper-atomic-image","分清仪器记录和原子结构示意图", 156],
    505: ["chemistry.beijing-nine-upper-bj-carbonvalence","比较二氧化碳和碳酸中的碳化合价", 157],
    520: ["chemistry.beijing-nine-upper-bj-qualitative","从符号信息中区分物质种类与数量", 158],
    533: ["chemistry.beijing-nine-upper-element-row","按符号复核元素名称与数据的同行关系", 159],
    538: ["chemistry.beijing-nine-upper-grid-direction","由行列位置核对周期表的阅读方向", 160],
    546: ["chemistry.beijing-nine-upper-periodic-forecast","区分元素排列表的预测和后来的验证", 161],
    547: ["chemistry.beijing-nine-upper-scattering-evidence","用少数异常轨迹检验模型预测", 162],
    552: ["chemistry.beijing-nine-upper-valence-check","把候选化合价代回式子验证", 163],
    561: ["chemistry.beijing9-lower-bracket","按括号理解碱的组成单位", 164],
    565: ["chemistry.beijing9-lower-charge","从粒子图辨别溶液中的移动电荷", 165],
    583: ["chemistry.beijing9-lower-ion-account","从中和粒子图中找成对变化的离子", 166],
    596: ["chemistry.beijing9-lower-particle-key","从微粒示意图中找同类共有粒子", 167],
    616: ["chemistry.beijing9-lower-table","按元素符号查相对原子质量表", 168],
    631: ["chemistry.check-fixed-composition-by-reducing-counts-from-differently-sized-particle-models","用同一元素顺序比较不同批次模型的组成比", 169],
    635: ["chemistry.choose-a-valence-from-a-multiple-value-row-using-the-specific-compound","用具体化合物从多价表中确定所用的价", 170],
    649: ["chemistry.compare-carbon-cage-counts-with-equal-atom-inventories","用碳笼分子数和每个笼的原子数核对总量", 171],
    651: ["chemistry.compare-carbonate-and-bicarbonate-atoms","按同样多的化学式单位比较两种盐的原子计数", 172],
    667: ["chemistry.compare-successive-atomic-models-by-which-observations-each-can-explain","比较原子模型能解释哪些证据，以及为何需要修订", 173],
    671: ["chemistry.compute-an-element-mass-fraction-from-formula-mass-and-check-label-denominators","用化学式计算指定元素质量分数并核对标签分母", 174],
    673: ["chemistry.conductivity-evidence-scope","从导电对照判断溶液中能否有移动电荷", 175],
    700: ["chemistry.distinguish-oxidation-from-combination-by-independent-tests","用反例区分氧化反应和化合反应的判断标准", 176],
    703: ["chemistry.distinguish-relative-mass-column-from-periodic-table-order","把相对原子质量表与周期表中的同一元素对齐", 177],
    706: ["chemistry.distinguish-visible-spread-and-quantitative-concentration-in-a-diffusion-image-series","用扩散图说明颜色范围变化并限制浓度结论", 178],
    715: ["chemistry.expand-a-parenthesized-formula-group-before-counting-element-mass","展开括号组后再按元素核对相对质量", 179],
    724: ["chemistry.hujiao-nine-upper-folio-101","按化合价代数和反推未知数值", 180],
    835: ["chemistry.hujiao-nine-upper-folio-82","给典型物质配构成粒子", 181],
    839: ["chemistry.hujiao-nine-upper-folio-89","按共同参照比较相对原子质量", 182],
    888: ["chemistry.read-an-element-cell-and-track-atomic-number-across-a-period","按周期表单元格核对符号、原子序数和相对原子质量", 183],
    937: ["chemistry.test-whether-a-reduced-count-ratio-alone-identifies-a-particle","辨认相同最简原子比能确定什么、还缺什么", 184],
    943: ["chemistry.track-unaffected-particle-cards-separately-from-changed-cards","逐栏核对变化前后仍保留的粒子标签", 185],
    947: ["chemistry.use-chinese-element-name-radicals-as-limited-category-clues","用元素名称的偏旁作分类线索并核对例外", 186],
    948: ["chemistry.use-equal-mass-volume-records-to-infer-relative-spacing-of-the-same-molecules","用等质量同种物质的体积比较分子平均间距", 187],
    949: ["chemistry.use-paired-diffusion-observations-to-infer-motion-without-confounding-flow","用扩散对照区分自发粒子运动和液体整体流动", 188],
    954: ["chemistry.write-a-neutral-formula-from-two-given-valences-in-the-simplest-integer-ratio","按已知化合价求化学式中的最简整数比", 189],
    522: ["chemistry.beijing-nine-upper-bj-rust","把铁器增重与外界物质参与联系起来", 190],
    525: ["chemistry.beijing-nine-upper-bj-system","分清参与变化的质量与整份样品质量", 191],
    545: ["chemistry.beijing-nine-upper-oxide-mass","关联金属增重与参与变化的氧元素质量", 192],
    563: ["chemistry.beijing9-lower-carrier","分开核算铁矿石和其中铁元素的质量", 193],
    629: ["chemistry.check-a-reaction-output-upper-bound-against-both-input-ledgers","同时核对两项已知库存能支持的产出上限", 194],
    633: ["chemistry.check-whether-reacted-mass-ledger-rows-share-one-equation-scale","用统一缩放倍数复核反应质量账本", 195],
    662: ["chemistry.compare-ore-percent-and-element-limit","用纯成分的含铁比例检查矿石报告的上限", 196],
    677: ["chemistry.convert-balanced-equation-particle-ratios-into-mass-ratios-before-scaling","用系数与相对质量把粒子数比换成反应质量比", 197],
    697: ["chemistry.distinguish-mass-conservation-hypothesis-from-a-single-trial","把质量守恒猜想改写为可核对的预测", 198],
    727: ["chemistry.hujiao-nine-upper-folio-107","对齐等元素质量的两份样品", 199],
    735: ["chemistry.hujiao-nine-upper-folio-122","对照反应前后完整质量清单", 200],
    736: ["chemistry.hujiao-nine-upper-folio-123","对照固定容器核查称量结果", 201],
    737: ["chemistry.hujiao-nine-upper-folio-124","根据边界解释表中质量变动", 202],
    746: ["chemistry.hujiao-nine-upper-folio-138","将质量守恒放入反应知识提纲", 203],
    765: ["chemistry.hujiao-nine-upper-folio-166","扣除石灰石中的非目标成分", 204],
    769: ["chemistry.hujiao-nine-upper-folio-172","根据含铁率比较矿物记录", 205],
    827: ["chemistry.hujiao-nine-upper-folio-72","把水组成探究转成连续数据表", 206],
    828: ["chemistry.hujiao-nine-upper-folio-73","按总体积分配两侧的水分解气体", 207],
    833: ["chemistry.hujiao-nine-upper-folio-80","比较水组成记录与理论比例的偏差", 208],
    896: ["chemistry.rebase-element-mass-fraction-after-accounting-for-water","扣除水分后重新计算剩余部分的元素质量分数", 209],
    899: ["chemistry.recover-a-participating-mass-from-a-complete-reaction-ledger","由完整产物账本反求实际参加反应的质量", 210],
    935: ["chemistry.test-mass-conservation-with-a-closed-boundary-and-the-balance-resolution","用整套系统称量和仪器分度核验质量守恒", 211],
    940: ["chemistry.trace-iron-from-ore-to-metal-and-account-for-non-iron-mass","沿铁元素去向解释炼铁中矿石质量和铁产量的区别", 212],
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
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="ki898'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#ki898'+i+q+')';
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'kinetic898-'+id,prompt,controls,'核对原理',raw=>{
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
  add(37,'','拖动乙的范围，点尺换单位。检验只有一个公共端点时两处读数是否相同。',[C('对照',['分列','交集'])],(n,k,h)=>{
    const a=Math.max(200,n),z=Math.min(240,n+30),x=v=>22+(v-140)*2.1,u=k?1000:1;
    return [frame()+tap(1,1-k,b(9,10,342,121,paper,8)+
      by([[200,240],[n,n+30]],([v,w],j)=>at(0,40+47*j,
        bar(x(v),-4,x(w)-x(v),13,j?sea:teal)+text(clamp(x(v),31,324)-2,-11,u*v,46)+text(clamp(x(w),31,324)+2,-11,u*w,46)))+
      ruler(22,111,315,k?30:15,5))+
      (h&&a<=z?b(x(a)-2,36,x(z)-x(a)+4,61,'#f9aa4744',3,orange,2):'')+grip(x(n),89,0,2.1)+
      tabs(1,k,labels(37,1),176,9,152)+tabs(2,h,['分列','交集'],176,164,188),
      '乙 '+n*u+'～'+(n+30)*u+' '+label(37,k,1)+'。'+(h?'交集':'两组对照')+' · '+(a>z?'无交集。':a===z?'仅 '+a*u+'。':a*u+'～'+z*u+'。'),
      '甲为 0.20～0.24 A，乙宽 30 mA。两个区间都含端点。1 mA = 1000 μA。'];
  });
  add(229,'','沿温标拖动观测线，点图放大临界区。对照临界温度前后的电阻。',[R('对照温度',50,300,90,'K',5),C('横轴',['全程','临界区'])],(a,z,k)=>{
    const x=u=>k?clamp(26+(u-70)*4.85,26,220):26+.776*(u-50),y=u=>u<90?134:86-(u-90)*.3;
    return [plate()+tap(2,1-k,graph(10,82,222,69,6)+poly([[26,134],[x(90),134],[x(90),86],[220,y(k?110:300)]],teal,3))+
      by([a,z],(v,j)=>at(x(v),0,dash(0,13,0,140,j?ochre:blue)+spot(0,y(k?clamp(v,70,110):v),j?orange:blue)))+
      by([a,z],(v,j)=>panel(236,18+65*j,117,v+' K',v<90?'零电阻':'非零电阻',j?ochre:blue))+
      text(113,158,k?'局部 70～110 K':'全程 50～300 K',198)+pairRails([a,50,300],[z,50,300]),
      '蓝 '+a+' K，橙 '+z+' K。'+(k?'局部':'全程')+' · '+([a,z].filter(v=>v<90).length)+' 个读数在零电阻区。','虚拟材料，温度严格低于 90 K 时电阻为零。局部视图之外的标记停在边缘，不对其他材料作推断。'];
  });
  add(396,'','点三种材料，拖动电压。点击读数盘切换到电阻，留意不同数量级。',[C('比较',['电流','电阻'])],(k,v,g)=>{
    const m=10**(6-3*k)*v,z=1e9*v/m,j=g?z:m;
    return [plate()+tap(2,1-g,gauge(101,113,Math.log10(j)/10,1.68)+tag(99,134,j+(g?' Ω':' nA'),167))+
      tag(271,26,'同温 · '+v+' V',136)+r(3,q=>tap(0,q,at(270,58+31*q,b(-64,-10,128,21,q===k?lemon:paper,4,slate)+
        r((3-q)*5,h=>spot(-51+108*h/((3-q)*5-1),0,blue,3)))))+
      trackR(396,1,v,177,23,109)+tabs(0,k,labels(396),177,143,213),
      label(396,k)+' · '+v+' V，'+(g?'电阻 '+z+' Ω':'电流 '+m+' nA')+'。',
      '同形状、同温示例。指针采用十进对数，点阵仅区分材料。比较电流应使用同一电压。'];
  });
  add(417,'','点呼叫位置，点灯区改用独立灯或共用灯。拖动追踪点检查一条请求的路径。',[R('追踪',0,100,45,'%')],(n,k,q)=>{
    return [plate()+by(labels(417),(u,j)=>at(0,0,tap(0,j,tag(47,39+j*54,u,65,j===n?gold:paper,ink))+
      poly([[81,39+j*54],[143,39+j*54],[204,k?39+j*54:93],[281,k?39+j*54:93]],j===n?teal:muted,3)))+
      track([[81,39+n*54],[143,39+n*54],[204,k?39+n*54:93],[281,k?39+n*54:93]],q/100)+
      tap(1,1-k,r(k?3:1,j=>lit(291,k?39+j*54:93,!k||j===n,0,.94)))+
      rail(2,q,0,100,179,24,115)+tabs(1,k,labels(417,1),179,151,201),
      label(417,n)+'呼叫 · 标记 '+q+'%。'+(k?'可从对应独立灯定位来源。':'仅凭共用灯有 3 个可能来源。'),'高亮线是当前请求路径。多路产生同样输出时，不能从输出唯一反推输入。'];
  });
  add(473,'','点两个开关。保持状态不变，切换连接方式，再沿通路检查灯是否亮。',[],(k,a,z)=>{
    const on=k?a||z:a&&z;
    return [plate()+wire([[44,42],[44,139],[303,139],[303,42],[193,42]],on)+cell(114,139,1,3,.7)+lit(244,42,on,1)+
      (k?r(2,j=>at(0,42+49*j,l(44,0,95,0,slate,3)+gate(114,0,j+1,j?z:a)+l(133,0,193,0,slate,3)+text(71,-10,j?'B':'A',21)))+l(193,42,193,91,navy,3):
        r(2,j=>at(44+75*j,42,l(0,0,18,0,slate,3)+gate(37,0,j+1,j?z:a)+l(56,0,75,0,slate,3)+text(37,33,j?'B':'A',21))))+
      tag(247,103,on?'灯亮':'灯灭',79,on?jade:slate)+tabs(0,k,labels(473),181),
      label(473,k)+' · A '+label(473,a,1)+'，B '+label(473,z,2)+'。灯'+(on?'亮。':'灭。'),
      k?'两开关并在同两点间，至少一路闭合。':'串联仅一条通路，两个开关必须都闭合。'];
  });
  add(474,'','点击两支路及公共段的触点。移动电流表，检查一支路断路后另一支路的读数。',[C('读表',['甲','乙','干路'],2)],(a,z,g,k)=>{
    const currents=[a*g,.5*z*g,g*(a+z*.5)],name=['甲','乙','干路'];
    return [plate()+l(20,33,20,142,slate,3)+l(220,33,220,142,slate,3)+
      by([a,z,g],(u,j)=>at(0,[33,86,142][j],
        l(20,0,43,0,slate,3)+l(81,0,220,0,slate,3)+gate(62,0,j,u)+
        (j===2?cell(124,0,1,6,.61):lit(125,0,currents[j]>0,1,.9))+
        tap(3,j,k===j?markerA(179,0):pin(179,0,name[j][0],slate))))+
      panel(231,20,122,name[k]+'的电流',currents[k]+' A')+
      bar(239,91,currents[k]*68,18,blue)+tabs(3,k,name,182),
      '甲 '+currents[0]+' A，乙 '+currents[1]+' A。干路 '+currents[2]+' A。'+name[k]+'读数 '+currents[k]+' A。'+(g?'公共段完好。':'公共段断路。'),
      '图为 6 V 理想电源。公共段断路两灯都灭，单支断路不影响另一支路两端电压。'];
  });
  add(475,'','只读理想线路示意。点负载选择电压表所在位置，再对比两种旁路的影响。',[],(k,n)=>{
    const v=k===2?'无效':(k?6*n:3)+' V';
    return [plate()+wire([[58,75],[58,133],[289,133],[289,75],[58,75]],k!==2)+
      (k===2?b(135,115,94,37,rose,4,blood)+text(182,139,'停止计算',91,blood):cell(180,133,1,6,.76))+
      (k?poly([[58,75],[58,20],[k===1?171:289,20],[k===1?171:289,75]],blood,4):'')+
      by([0,1],j=>tap(1,j,at(112+121*j,75,lit(0,0,k!==2&&(k===0||j),1,.94)+
        (j===n?target(0,0,21):'')+text(0,38,j?'乙':'甲',25))))+
      tag(180,44,v,93)+tabs(0,k,labels(475),181),
      label(475,k)+' · '+label(475,n,1)+' '+v+'。'+(k===2?'电源直接被旁路，退出理想电流计算。':''),
      '两只相同负载。甲被旁路时两端接近等电位，乙分得电源电压。仅作读图推理。'];
  });
  for(const i of [476,477,2172])add(i,'','点击电阻切换表位，沿滑片改变乙。对照两个电压和电源读数。',[],(a,z,g)=>{
    const A=i===476?g:10,B=i===2172?z:a,k=i===2172?a:0,j=i===2172?g:z,v=k?6:6*A/(A+B),w=k?6:6-v,
      current=k?6/A+6/B:6/(A+B);
    return [plate()+p('M19 34H199V133H19Z','none',navy,2)+cell(107,133,1,6,.65)+
      (k?l(19,82,199,82,navy,2):'')+
      by([A,B],(q,h)=>tap(i===2172?2:1,h,at(k?110:66+88*h,k?34+h*48:34,ohm(0,0,q,h?teal:blue)+
        (j===h?b(-42,-17,84,34,'none',3,tan,2):''))))+
      (j===2?target(107,133,20):'')+markerV(222,38)+panel(243,12,111,['甲','乙','电源'][j],fmt([v,w,6][j])+' V')+
      panel(235,77,119,'干路',fmt(current)+' A')+
      (k?'':bar(25,72,167*v/6,14,blue)+bar(25+167*v/6,72,167*w/6,14,teal))+
      (i===476?pairRails([B,2,30],[A,2,30],0,2):i===477?rail(0,B,0,30):trackR(i,1,B,177,23,126)+tabs(0,k,labels(i),177,168,185)),
      (k?'并联':'串联')+' · '+A+' Ω、'+B+' Ω。甲 '+fmt(v)+' V，乙 '+fmt(w)+' V，'+(k?'各等于 6 V。':'合计 6 V。')+'表位 '+['甲','乙','电源'][j]+'。',
      '总电流 '+fmt(current)+' A。'+(k?'支路电压相等，电流分别为 '+fmt(6/A)+'、'+fmt(6/B)+' A。':'串联电流相同，电压按电阻比分配。')];
  });
  add(478,'','拖电压和已有电阻，再点不同追加电阻。找出第一档不超过红线的读数。',[],(u,z,h)=>{
    const I=u/(z+h),a=Math.max(0,5*u-z),s=5*Math.ceil(a/5);
    return [plate()+meters([['总阻值',(z+h)+' Ω'],['电流',fmt(I)+' A',I>.2?berry:teal],['上限','0.20 A']])+
      b(15,85,330,15,paper)+bar(15,85,I*200,15,blue)+l(55,79,55,108,blood,3)+
      r(9,j=>tap(2,5*j,tag(23+39*j,130,j*5,36,h===j*5?gold:paper,ink)+(h===j*5?d(23+39*j,146,3,navy):'')))+
      pairRails([u,2,8],[z,5,30]),
      u+' V、已有 '+z+' Ω、另加 '+h+' Ω。电流 '+fmt(I,4)+' A，'+(I>.2?'超出上限。':'在上限内。'),
      '至少需要 '+a+' Ω。按 5 Ω 一档向上取整，最小候选为 '+s+' Ω。'];
  });
  add(479,'','拖动导线末端。点端面观察截面积的变化，再改端电压，看电流变成多少。',[C('观察',['外部','端面'])],(a,v,k)=>{
    const h=36/Math.sqrt(a),w=49*a,R0=2*a*a;
    return [plate()+tag(95,22,'长度 × '+a,142)+tag(268,22,'截面 ÷ '+a,142)+
      tap(2,1-k,b(25,87-h,49*a,2*h,tan,3)+e(25+w,87,10,h,sand,ochre,2)+
        lens(285,96,46,k?d(0,0,h,tan,ochre):e(0,0,10,h,tan,ochre)))+
      grip(25+w,87,0,49)+text(114,144,fmt(R0)+' Ω · '+fmt(v/R0)+' A',199)+
      trackR(479,1,v,177,20,139)+tabs(2,k,['外部','端面'],177,171,179),
      '长度 × '+a+'，'+(k?'端面':'外部')+'。电阻 '+fmt(R0)+' Ω，'+v+' V 下电流 '+fmt(v/R0)+' A。',
      '同温、同材料且总体积不变。长度乘 a，截面积除以 a，电阻变为原来的 a² 倍。'];
  });
  add(480,'','点电表比较接法，拖动待测电阻，判断哪个表多读了一部分。',[],(n,k)=>{
    const I=k?3/(n+1):3/n+.03,m=3/I;
    return [frame()+wire([[13,92],[205,92]],true)+poly([[k?24:84,92],[k?24:84,30],[185,30],[185,92]],slate)+
      tap(1,1-k,markerA(52,92)+markerV(118,30)+ohm(135,92,n))+tag(114,139,fmt(I,4)+' A',134)+
      panel(218,12,135,'读数 3 V',fmt(m)+' Ω')+panel(218,82,135,'相对真实值',mag(m-n)+' Ω',ochre)+
      trackR(480,0,n,177,20,87)+tabs(1,k,['电流表读两路','电压表读两段'],177,120,237),
      '真实 '+n+' Ω，'+label(480,k,1)+'。电流 '+fmt(I,4)+' A，测得 '+fmt(m)+' Ω。',
      k?'把电流表 1 Ω 一并计入，结果偏大 1 Ω。':'电压表内阻 100 Ω，分流 0.03 A。电流表示数偏大，比值偏小。'];
  });
  add(481,'','点连接模式，拖动电压，比较两负载分得的功率。柱长共用 24 W 量程。',[],(v,k)=>{
    const A=k?v:v/3,B=k===2?v:k?0:v*2/3,P=A*A/6,Q=B*B/12;
    return [plate()+by([P,Q],(u,j)=>at(20,63+55*j,ohm(43,0,j?12:6,j?teal:blue)+
      b(97,-13,213,25,paper)+bar(97,-13,u*8.8,25,j?teal:blue)+text(241,-18,fmt(u,2)+' W',116)))+
      tag(180,16,'合计 '+fmt(P+Q,2)+' W',183)+trackR(481,0,v,177,22,105)+tabs(1,k,labels(481,1),177,145,206),
      v+' V · '+label(481,k,1)+'，甲 '+fmt(A)+' V，乙 '+fmt(B)+' V。合计 '+fmt(P+Q,2)+' W。',
      '按每段实际电压代入 P＝U²/R。只用甲时乙没有参与。'];
  });
  add(482,'','点左侧线圈，观察动触点。更改输出端与受控侧电源，核对什么时候灯会亮。',[],(k,z,h)=>{
    const on=k!==z&&h;
    return [plate()+tap(0,1-k,coil(15,94,72,23)+tag(51,40,label(482,k),81,k?jade:slate))+
      l(113,84,203,k?119:49,navy,5)+r(2,j=>tap(1,1-j,tag(164,22+125*j,j?'常开':'常闭',83,z!==j?blue:slate)+
        l(203,49+70*j,245,49+70*j,slate,3)+spot(203,49+70*j,tan,7)))+
      poly([[245,z?49:119],[321,z?49:119],[321,176],[112,176],[112,84]],on?teal:slate)+
      lit(282,z?49:119,on,1)+tap(2,1-h,(h?spot(173,176,gold):b(164,173,18,7,paper))+tag(245,174,h?'有电源':'无电源',98,h?jade:slate))+
      spot(113,84,orange),label(482,k)+' · '+label(482,z,1)+' · '+label(482,h,2)+'受控侧电源。灯'+(on?'亮。':'灭。'),
      '常开和常闭按线圈释放时的状态命名。触点闭合还需有受控侧电源。'];
  });
  add(483,'','拖动零点和测量指针，比较落在标定边界时与越界时的读数。',[],(n,z)=>{
    const x=q=>25+9*q,u=(z-n)/2,ok=u>=0&&u<=10;
    return [frame()+tag(179,25,ok?u+' kg':'超出标定区',158,ok?jade:berry)+
      b(x(n),70,180,41,mint,3,teal)+ruler(25,89,306,34,2)+
      arrow(x(n),63,x(n),88,blue)+arrow(x(z),134,x(z),103,orange)+grip(x(n),56,0,9)+grip(x(z),142,1,9)+
      chip(91,178,'零点',n+' 格',147)+chip(265,178,'读数',z+' 格',147),
      '零点 '+n+' 格，读数 '+z+' 格。'+(ok?'质量 '+u+' kg。':'落在标定范围以外。'),
      '空载读数给零点。每 2 格对应 1 kg，标定范围为 0～10 kg。'];
  });
  add(1779,'','点开关与外壳，沿手电筒内部的接触位置拖动查线点。',[R('追踪',0,100,60,'%')],(n,k,q)=>{
    const L=[[157,133],[46,133],[46,49],[282,49],[282,133],[201,133]];
    return [plate()+tap(1,1-k,b(27,15,268,141,k?paper:ice,27,slate,2)+(k?'':p('M297 33L344 12V151L297 133Z',muted,slate)))+
      wire(L.slice(0,3).concat([[110,49]]),n)+wire([[148,49],...L.slice(3)],n)+gate(129,49,0,n)+
      cell(179,133,k,3,.72)+lit(282,87,n,k)+track(L,q/100)+tag(159,88,n?'通路':'断路',97)+
      rail(2,q,0,100,180,24,113)+tabs(1,k,labels(1779,1),180,150,204),
      label(1779,n)+' · '+label(1779,k,1)+'，查线 '+q+'%。'+(n?'灯亮。':'没有持续电流。'),
      '闭合路径包含电源和灯。查线点可经过断开处，它表示指认位置。'];
  });
  add(2113,'','点甲、乙或干路的测点。拖两条支路的读数，比较上限内和超量程时能读到什么。',[],(a,z,k)=>{
    const m=[a+z,a,z][k];
    return [plate()+poly([[20,86],[96,86],[96,42],[302,42]],slate,4)+l(96,86,96,131,slate,4)+l(96,131,302,131,slate,4)+
      by([[63,86],[148,42],[148,131]],([x,y],j)=>tap(2,j,pin(x,y,['干','甲','乙'][j],k===j?jade:slate)+(k===j?target(x,y,18):'')))+
      gauge(267,91,Math.min(1,m/6),.85)+tag(267,111,m>6?'超量程':fmt(m/10)+' A',112,m>6?berry:blue)+
      by([a,z],(v,j)=>r(v,h=>spot(192+21*h,42+89*j,j?orange:teal,6)))+twin(2113,a,z),
      fmt(a/10)+' + '+fmt(z/10)+' = '+fmt((a+z)/10)+' A，'+label(2113,k,2)+' '+fmt(m/10)+' A。'+(m>6?'超过给定上限。':'可读。'),
      '每格 0.1 A。超过 0.6 A 的读数由模型计算，不能从有限量程的表头读出。'];
  });
  add(2114,'','拖动相对运动的进程，点线圈切换通断。让线圈和磁体同速移动，比较表针。',[],(k,h,n)=>{
    const X=k===0?55+9*n:k===1?145-9*n:55+7*n,x=k===2?206+7*n:218,s=h||k===2?0:k?-1:1;
    return [plate()+b(X-39,64,39,34,blue,4)+b(X,64,39,34,blood,4)+text(X-20,86,'S',20,paper)+text(X+21,86,'N',20,paper)+
      r(3,j=>e(X,81,63+j*21,26+j*12,'none',muted,1))+
      tap(1,1-h,r(5,j=>e(x+j*8,81,11,36,'none',ochre,3))+tag(x+19,134,h?'断开':'闭合',94))+
      gauge(280,45,.5+.34*s,.77)+trackR(2114,2,n,179,23,117)+tabs(0,k,labels(2114),179,151,205),
      label(2114,k)+' · '+label(2114,h,1)+'，进程 '+n+' 格。'+(s?'运动中出现示意偏转。':'无持续感应电流。'),
      '此图仅比较磁通变化和电路通断；同速共移时相对位置不变。表针方向按相同接线约定，偏角不表示实际强度。'];
  });
  add(2258,'','点窗户改变亮暗，点声源开关，逐行验证两种灯的控制规则。',[],(k,n)=>{
    const a=n>2,z=n%2===0,f=(x,u)=>k?x||u:x&&u;
    return [frame()+tap(1,a?n-2:n+2,b(20,16,123,93,a?navy:ice,5,slate)+d(81,55,20,gold)+(a?d(91,48,19,navy):'')+
      l(21,92,142,92,slate,4))+tap(1,z?n-1:n+1,b(21,117,122,32,paper,6)+text(82,138,z?'有声':'无声'))+
      lit(190,70,f(a,z),0,1.44)+r(4,j=>tap(1,j+1,at(286,25+38*j,b(-47,-16,94,32,j+1===n?lemon:paper,5)+
        text(-12,5,(j>1?'暗':'明')+(j%2?'有声':'无声'),55)+lit(26,0,f(j>1,j%2===1),1,.5))))+tabs(0,k,labels(2258)),
      '第 '+n+' 行，'+label(2258,k)+' · 灯'+(f(a,z)?'亮。':'灭。'),'仅有一项成立的第 2、3 行可以区分两条规则。'];
  });
  add(2267,'','点电压和电流读数配对。切换功率图，检查两数是否来自同一条记录。',[C('视图',['配对','功率'])],(n,k,h)=>{
    const u=[2,3,5],a=[600,300,200],Q=u[n-1]*a[k-1]/1000;
    return [plate()+r(3,j=>at(0,34+45*j,tap(0,j+1,tag(59,0,u[j]+' V',78,n===j+1?blue:slate))+
      tap(1,j+1,tag(191,0,a[j]+' mA',89,k===j+1?teal:slate))+(h?bar(239,-9,a[j]*u[j]*.08,19,tan):text(279,6,'记录 '+(j+1),78))))+
      l(98,34+45*(n-1),146,34+45*(k-1),n===k?teal:blood,4)+tabs(2,h,['配对','功率图']),
      (h?'功率图':'读数配对')+' · 电压记录 '+n+'，电流记录 '+k+'。'+(n===k?'实际功率 '+Q+' W。':'不同记录，不能搭配。'),
      '同一次记录的电压乘电流，电流单位需从毫安换为安。条长表示每行自身的功率。'];
  });
  add(2268,'','拖动工作点，点击曲线切换图线。看原点连线与该点的比值关系。',[C('连线',['原点连线','两线比较'])],(n,k,h)=>{
    const A=[[0,100,200,300,400,500],[0,100,160,200,230,250]],x=20+36*n,v=A[k][n],y=138-v*.22;
    return [plate()+graph(11,81,201,66,5)+by(h?[1-k,k]:[k],q=>tap(1,1-k,poly(A[q].map((u,j)=>[20+j*36,138-u*.22]),q===k?teal:muted,3)))+
      (h?l(x,y,x,138-A[1-k][n]*.22,orange,3):dash(20,138,x,y,orange))+spot(x,y,blood)+grip(x,147,0,36)+
      panel(219,19,133,n+' V / '+v+' mA',fmt(1000*n/v,2)+' Ω')+tabs(1,k,labels(2268,1),107,220,129)+tabs(2,h,['原点连线','比较两条'],181),
      label(2268,k,1)+' · '+(h?'两线':'原点')+'，工作点 '+n+' V、'+v+' mA。对应 '+fmt(1000*n/v,2)+' Ω。',
      '电阻为电压除以电流。该图纵轴电流、横轴电压，过原点连线的斜率与电阻成反比。'];
  });
  add(3,'','拖力箭头转动角度，改拉力。点虚线分解沿轴和偏离方向的两个分量。',[C('图示',['沿轴','分解'])],(a,F,k)=>{
    const x=115+10*F*sin(a),y=39+10*F*cos(a),f=F*cos(a);
    return [frame()+tap(2,1-k,at(115,6,coil(0,0,33,8),1,90)+l(96,6,134,6,slate,4)+dash(115,39,115,153)+
      arrow(115,39,115,y,teal,5)+(k?arrow(115,y,x,y,blue):dash(115,y,x,y)))+
      arrow(115,39,x,y,orange,3)+grip(x,y,0,1.5)+panel(212,17,140,'沿轴 / N',fmt(f))+
      panel(212,87,140,k?'垂直于轴 / N':'轴线夹角',k?fmt(F*sin(a)):a+'°')+twin(3,a,F),
      F+' N，偏角 '+a+'°。沿轴投影约 '+fmt(f)+' N。'+(k?'分解示意。':'只看沿轴。'),
      '测力计应沿力的方向使用。偏角为零时，整个力都沿轴线。投影值是理想化分解结果。'];
  });
  for(const i of [16,2256])add(i,'','拖动直柱下端，看浸入体积和竖直浮力的变化。点右图比较排液的重力。',[C('观察',['液体重力','浮力'])],(h,z,k)=>{
    const a=i===16,v=a?h/50:Math.min(h,4),m=a?z:z?1200:1000,F=m*v/100,q=a?.64:16,y=76+h*q,H=64;
    return [frame()+b(6,76,161,124,ice,0)+b(50,y-H,67,H,sand,1,ochre,2)+
      b(50,Math.max(76,y-H),67,Math.min(h*q,H),sea,0)+r(3,j=>l(50,y-16*(j+1),117,y-16*(j+1),paper,1.4))+
      l(7,76,164,76,blue,2)+grip(132,y-5,0,q,true)+
      (v?arrow(84,y-6,84,y-6-F*1.42,k?jade:navy,4):'')+
      tap(2,1-k,tag(265,22,'排开 '+fmt(v)+' L',150)+beaker(179,49,80,82,v*(a?38:19),sea)+
        (v?arrow(301,k?130:53,301,k?130-F*1.42:53+F*1.42,k?jade:ochre,4):'')+
        text(264,153,(k?'浮力 ':'重力 ')+fmt(F)+' N',160))+
      (a?trackR(i,1,z,180,186,149):tabs(1,z,labels(i,1),180,162,197)),
      (a?'浸入 '+h+'%。':'底面深度 '+h+' 格。')+m+' × 10 × '+fmt(v/1000,5)+' = '+fmt(F)+' N。'+(k?'柱受浮力。':'排液受重力。'),
      '同一密度下，浮力只与排液体积相关。'+(a?'柱体体积 2 L。':'每格 1 L，完全浸入后再向下移动，浮力不再增大。')+'取 g = 10 N/kg。'];
  });
  add(69,'','竖拖右侧浸入标记，比较前后液面升高。调初始量和物体体积，判断何时能读出整个物体的体积。',[],(a,v,h)=>{
    const m=h*v/100,Y=149-.86*(a+m);
    return [frame()+by([a,a+m],(n,j)=>at(42+j*170,0,beaker(0,42,105,107,.86*n,ice)+
      tag(54,22,fmt(n)+' mL',132)))+
      b(239,Y-(.86*v+5)*(1-h/100),49,.86*v+5,slate,4)+dash(40,Y,335,Y,teal)+dash(40,Y+.86*m,335,Y+.86*m,blue)+
      l(318,52,318,147,slate,2)+grip(318,52+.95*h,2,.95,true)+stripR(69,[a,v,h]),
      '液面由 '+a+' mL 到 '+fmt(a+m)+' mL，排开体积 '+fmt(m)+' cm³。体积 '+v+' cm³，浸入 '+h+'%。',
      '石块不溶、不吸水，忽略溢出和气泡。'+(h===100?'完全浸没，液面差代表物体总体积。':'液面差只对应浸入的部分。')+'物体图标不按比例。'];
  });
  add(22,'','改变体积，用横向偏差放大尺检查实测点是否处在允许区间内。',[C('比较',['质量图','偏差尺'])],(v,h,k)=>{
    const x=31+28*v,y=143-5*(v*2+h);
    return [plate()+tap(2,1-k,k?b(21,75,318,46,paper,6)+b(105,75,150,46,mint,3)+
      by([-.5,0,.5],u=>text(180+150*u,66,mag(u)+' g',69))+arrow(180+150*h,127,180+150*h,84,orange):
      graph(17,88,315,60,10)+l(31,143,311,43,sea,4)+spot(x,y,orange)+dash(x,y,x,144,ochre))+
      tag(103,18,v+' cm³ · '+fmt(v*2+h)+' g',173)+tag(273,18,Math.abs(h)>.5?'偏差超出':'范围内',133,Math.abs(h)>.5?berry:jade)+twin(22,v,h),
      (k?'偏差尺':'质量图')+' · 参考 '+v*2+' g，偏差 '+mag(h)+' g。'+(Math.abs(h)>.5?'超出范围。':'符合范围。'),'按 2 g/cm³ 的参考值比较。允许绝对偏差不超过 0.5 g，包含端点。'];
  });
  add(193,'','拖乙的质量和体积。点任意一组，比较整份质量和相同体积下的质量。',[],(m,v,k)=>{
    return [plate()+by([20,v],(q,j)=>tap(2,1-k,at(11,21+64*j,
      r(q/10,u=>block(15+30*u,23,26,34,j?sky:sand))+
      bar(168,12,165*(j?m:40)/(k?q/.1:100),23,j?teal:ochre)+
      tag(252,48,(j?'乙 ':'甲 ')+(k?fmt((j?m:40)/q)+' g/cm³':(j?m:40)+' g'),145))))+
      twin(193,m,v), label(193,k,2)+' · 乙 '+m+' ÷ '+v+' ≈ '+fmt(m/v)+' g/cm³。'+(m/v===2?'与甲密度相同。':m/v>2?'大于甲。':'小于甲。'),
      '每块体积 10 cm³。甲质量 40 g，体积 20 cm³。每种视图中两条均使用同一比例尺。'];
  });
  for(const i of [207,2111])add(i,'','拖测点改变竖直深度。点容器换成斜壁，再拖密度，比对同一深度的压强。',[],(n,z,k)=>{
    const Y=32+n*1.12,v=z*n/10,X=k?193-n*.38:193;
    return [frame()+tap(2,1-k,p('M25 17V148H'+(k?154:193)+'L'+(k?198:193)+' 17','none',navy,4)+
      p('M27 32H191L'+(k?153:191)+' 146H27Z',ice)+l(25,32,193,32,blue,2))+
      dash(71,32,71,Y,blood)+dash(71,Y,X,Y,blood)+grip(X,Y,0,1.12,true)+
      text(110,22,n+' cm',91)+panel(219,26,133,'附加压强',fmt(v/1000)+' kPa')+
      gauge(287,138,v/12000,1.05)+trackR(i,1,z,177,21,134)+tabs(2,k,labels(i,2),177,174,177),
      label(i,k,2)+' · '+n+' cm，'+z+' × 10 × '+fmt(n/100)+' = '+fmt(v)+' Pa。','液体静止，表面压强相同。按自由液面至测点的竖直高度计算，不能代入斜边长度。'];
  });
  add(216,'','下拉压力箭头，改变接触格数。点接触面展开每格分得的压力。',[C('箭头',['总压力','每格'])],(F,n,k)=>{
    return [plate()+ground(13,133,191)+tap(2,1-k,r(n,j=>at(96+(j-(n-1)/2)*21,111,
      b(-10,-22,20,44,sand,2,tan)+(k?arrow(0,-23,0,-23+Math.min(40,1+F/n),blood):''))))+
      arrow(96,84-F*.51,96,86,blood,4)+grip(96,84-F*.51,0,-.51,true)+panel(208,18,143,'平均压强',fmt(F*100/n,1)+' Pa')+
      panel(208,83,143,'每格 1 dm²',fmt(F/n,2)+' N')+rail(1,n,1,8),
      (k?'分格':'总力')+' · '+F+' N ÷ '+fmt(n/100)+' m² ≈ '+fmt(F*100/n,2)+' Pa。','示意均匀受压面。力相同时，受力面积减半，平均压强加倍。'];
  });
  add(232,'','拖蓝色液面，点秤盘切换去皮。对照容器在秤上时的实际总载荷。',[],(m,k)=>{
    return [plate()+beaker(39,16,136,99,m*.45,sea)+grip(98,115-m*.45,0,-.45,true)+
      tap(1,1-k,b(19,115,174,41,navy,7)+tag(105,136,m>145?'超量程':(k?m:m+55)+' g',125,m>145?blood:jade)+
        (k?spot(180,134,gold,7):''))+
      panel(206,13,142,'容器','55 g')+panel(206,79,142,'实际总载荷',m+55+' g',m>145?berry:teal)+tabs(1,k,labels(232,1)),
      label(232,k,1)+' · 样品 '+m+' g，实际总载荷 '+(m+55)+' g。'+(m>145?'超出量程。':'显示 '+(k?m:m+55)+' g。'),
      '去皮扣除显示的容器质量，秤的承载上限仍为 200 g。样品最多 145 g。'];
  });
  add(235,'','拖动半径与周期比，沿同一时标追踪两颗卫星。查看半径增倍与周期增倍对质量估计的不同影响。',[R('共同时刻',0,100,25,'%')],(a,z,h)=>{
    return [skyBoard()+by([1,a],(u,j)=>at(85+177*j,83,d(0,0,16*u,'none',sea,1.6)+d(0,0,9,j?tan:blue,ice)+
      spot(16*u*cos(3.6*h/(j?z:1)),16*u*sin(3.6*h/(j?z:1)),gold,5)))+
      rail(2,h,0,100,152,130,98)+twin(235,a,z),
      '跟踪 '+h+'%。中心质量比 '+a+'³ / '+z+'² ≈ '+fmt(a**3/z**2)+'。',
      '采用圆轨道近似，忽略卫星质量。共同时刻按左侧卫星的一个周期计，中心天体符号大小不表示质量。'];
  });
  add(328,'','点接触面切换贴合条件，拖拉力至刚好分开。点放大镜查看微观解释的示意。',[C('观察',['材料','微观'])],(k,n,h)=>{
    const g=n>=(k?2:7),m=g?22:0;
    return [plate()+tap(0,1-k,by([-1,1],u=>at(106+(34+m)*u,79,b(-32,-34,64,68,ice,2,slate)+
      (k?r(3,j=>d(-33*u,-23+j*24,6,sea)):l(-32*u,-35,-32*u,35,teal,3))+
      (n?arrow(0,0,n*u*3.1,0,blood):''))))+
      tap(2,1-h,lens(277,78,56,by([-1,1],u=>at(u*(12+m),0,h?r(5,j=>d((k&&j%2?9:0)*u,-32+16*j,7,sea,blue)):
        b(-8,-31,16,62,mint,3,teal)))))+
      text(182,151,(k?'不充分':'紧密')+' · '+(g?'已分离':'仍贴合'))+trackR(328,1,n),
      label(328,k)+' · '+(h?'微观':'材料')+'，'+n+' N，'+(g?'已分离。':'仍贴合。'),
      '本例分离阈值 '+(k?2:7)+' N。分离所需拉力是记录值，分子间作用是解释，图不能当作直接观察到的粒子。'];
  });
  add(339,'','拖动混合后液面，再点右图打开粒子类比。比较与原始 80 mL 的差。',[],(n,k)=>{
    return [frame()+by([80,n],(v,j)=>at(27+165*j,0,tag(66,20,(j?'后 ':'前 ')+v+' mL',120)+
      beaker(0,36,132,112,1.14*v,j?sea:ice)+
      (k?r(28,u=>spot(11+18*(u%7),139-v*.29*Math.floor(u/7),j?u%2?gold:blue:u<14?gold:blue,6)):'')))+
      dash(20,56.8,333,56.8,blood)+grip(308,148-1.14*n,0,-1.14,true)+tabs(1,k,labels(339,1)),
      label(339,k,1)+' · 混合前后相差 '+mag(n-80)+' mL。', '总体积变化支持提出微粒间隔发生变化的假设。彩点只是类比，不能把体积变化直接当作粒子数变化。'];
  });
  add(486,'','竖拖左液面，把压差从正调到负。更换液体密度，再测两液面的高度差。',[],(n,z)=>{
    const h=10*n/z;
    return [plate()+p('M50 19V115Q50 153 108 153Q166 153 166 115V19','none',slate,32)+
      p('M50 19V115Q50 153 108 153Q166 153 166 115V19','none',paper,28)+
      p('M50 '+(77+4*h)+'V115Q50 153 108 153Q166 153 166 115V'+(77-4*h),'none',sea,26)+
      by([-1,1],u=>dash(29,77-u*4*h,204,77-u*4*h))+
      grip(50,77+h*4,0,40/z,true)+panel(215,15,133,'左减右',fmt(n)+' Pa')+panel(215,81,133,'高度差',fmt(Math.abs(h))+' cm')+twin(486,n,z),
      '压差 '+fmt(n)+' Pa，密度 '+z+' kg/m³，高度差 '+fmt(Math.abs(h))+' cm。'+(n===0?'液面齐平。':n>0?'左侧气压大，液面低。':'右侧气压大，液面低。'),
      '取 g = 10 N/kg。U 形管内同一种静止液体，高度差取两液面竖直距离。'];
  });
  add(487,'','竖拖设定压差线，再点管壁模拟两侧等压，比较液柱与杯面。',[],(n,k)=>{
    const y=k?128:128-n*.06;
    return [frame()+beaker(22,87,158,86,45,sea)+b(78,11,32,145,paper,1,slate,2)+
      b(79,y,30,156-y,sea,0)+(k?b(104,30,16,16,pale,0):'')+dash(17,128,190,128,blood)+
      arrow(49,68,49,115,teal)+grip(145,128-.06*n,0,-.06,true)+tap(1,1-k,b(70,10,50,120,'transparent'))+
      panel(193,18,159,'实际压差',(k?0:n)+' Pa')+panel(193,82,159,'高出杯面',(k?0:n/100)+' cm')+
      tabs(1,k,labels(487,1),180,178,179),
      '设定 '+n+' Pa，'+label(487,k,1)+'。实际压差 '+(k?0:n)+' Pa，液柱高 '+(k?0:n/100)+' cm。',
      '外界气压高于管内时可以推动液体上升。按静止水柱压强差计算，忽略毛细作用。'];
  });
  add(2112,'','拖调变径口和左侧测压柱，对照等高两处的流速与静压。',[R('跟踪点',0,100,35,'%')],(n,z,h)=>{
    const v=1/n,D=.5*(1-v*v),w=14*Math.sqrt(n),q=h/100;
    return [plate()+by([z,z+D],(u,j)=>at(61+238*j,0,
      b(-14,35,28,96,paper,1,slate)+b(-12,131-16*u,24,16*u,sea,0)+tag(0,19,fmt(u)+' kPa',99)+text(0,164,fmt(j?v:1)+' m/s',113)))+
      p('M0 117H135L201 '+(131-w)+'H360V'+(131+w)+'H201L135 145H0Z',ice,blue,2)+
      r(2,j=>r(3,u=>spot(10+218*j+123*((u/3+q*(j?v:1))%1),131,j?orange:blue,5)))+
      grip(61,131-16*z,1,-16,true)+grip(201,131+w,0,7,true)+rail(2,h,0,100,183),
      '入口 '+z+' kPa，截面比 '+n+'。跟踪 '+h+'%，出口 '+fmt(v)+' m/s，静压变化 '+mag(D)+' kPa。',
      '理想稳定水流，同高度、同一流线，入口 1 m/s。流量不变，速度随截面减小而增大；测压柱对应静压。'];
  });
  add(2243,'','点四种容器。拖木块体积，对照只有重块和两块全浸时刻度相差多少。',[],(k,n)=>{
    const A=[40,40+n/2,50,50+n];
    return [plate()+by(A,(v,j)=>tap(0,j,at(15+86*j,0,b(-6,7,81,148,k===j?lemon:paper,7)+
      beaker(6,36,54,101,v*1.35,ice)+(j>=2?block(31,125,28,19,slate):'')+
      (j===1||j===3?block(32,j===1?137-v*1.35:93,31,n*1.6+5):'')+
      text(31,28,v+' mL',70)+(k===j?l(4,151,57,151,teal,4):''))))+trackR(2243,1,n),
      label(2243,k)+' · '+A[k]+' mL。完全浸没的两次记录作差 '+(50+n)+' − 50 = '+n+' cm³。',
      '都从 40 mL 水开始，木块漂浮示例仅浸入一半。模型中重块与木块的图形不表示精确体积。'];
  });
  add(2248,'','点蓝盒和右侧砝码。拖动橙色游码，调至天平平衡后读取合计。',[],(k,n,h)=>{
    const m=[18,11.5,24][h],z=10+5*k+n,a=Math.sign(z-m)*6;
    return [plate()+dash(18,85,342,85)+p('M180 85L148 147H212Z',slate)+
      at(180,85,l(-139,0,139,0,navy,6)+tap(2,(h+1)%3,b(-138,-39,58,38,blue)+text(-109,-15,label(2248,h,2),44,paper))+
        tap(0,(k+1)%3,r(k+2,j=>b(70+18*j,-27,15,25,tan,3,ochre)))+
        b(-39+13*n,-13,12,26,orange,3),1,a)+
      text(70,134,a?a>0?'右重':'左重':'平衡',94)+text(281,134,z+' g',81)+rail(1,n,0,5),
      '蓝盒 '+label(2248,h,2)+'，右侧 '+(10+k*5)+' + '+n+' = '+z+' g。'+(a?(a>0?'应减少 ':'应增加 ')+Math.abs(m-z)+' g。':'已平衡。'),
      '游码读数也算在右侧。横梁倾角只表示哪边重。'];
  });
  add(2249,'','拖动读数线，点击材料直线以互换坐标轴。比较同一横坐标时的纵坐标。',[],(n,k)=>{
    const val=q=>k?n/q:n*q;
    return [plate()+tap(1,1-k,graph(12,78,210,68,6)+by([2,4],(m,j)=>{
      const S=k?40:5,X=25+n*30,Y=137-S*val(m);
      return l(25,137,205,137-6*S*(k?1/m:m),j?teal:blue,3)+spot(X,Y,j?teal:blue)+
        panel(231,15+66*j,122,j?'乙':'甲',fmt(val(m))+(k?' cm³':' g'));
    }))+dash(25+n*30,12,25+n*30,145)+grip(25+n*30,156,0,30)+tabs(1,k,labels(2249,1),173,222,134),
      '横轴为'+label(2249,k,1)+'，取 '+n+'。甲 '+fmt(val(2))+'，乙 '+fmt(val(4))+'。','甲乙密度分别为 2、4 g/cm³。横轴改为质量后，斜率是密度的倒数。'];
  });
  add(2250,'','拖温度标记，点量柱在体积和密度趋势之间切换。两条趋势在同一处转折吗？',[C('纵轴',['体积','密度'])],(n,k)=>{
    const Y=x=>k?83+3*(x-4)**2:130-4*(x-4)**2,side=h=>h>4?.78:1;
    const y=x=>Y(4)+(Y(x)-Y(4))*side(x);
    return [frame()+graph(11,82,214,70,8)+poly(ary(9,j=>[21+j*24,y(j)]),teal,3)+spot(21+n*24,y(n),blood)+
      grip(21+n*24,151,0,24)+tap(1,1-k,beaker(259,40,72,96,31+2.7*(n-4)**2*side(n),sea)+
      tag(295,20,n+' ℃',106)+text(295,151,'体积示意',118))+
      tabs(1,k,['体积','密度'],177,215,142),
      n+' ℃，观察'+(k?'密度':'体积')+'。'+(n===4?'密度最大，体积最小。':n<4?'向 4℃ 升温，体积缩小。':'向 4℃ 降温，体积缩小。'),
      '液态水质量固定，约 4℃ 时密度最大。差异已放大，仅表示趋势。'];
  });
  add(49,'','拖速度和时间。点轨道切换两种单位的读数，对照同一时刻的位置。',[C('速度读数',['米 / 秒','米 / 分'])],(v,h,k)=>{
    return [frame()+by([4,v/60],(s,j)=>tap(2,1-k,at(22,37+79*j,
      ground(0,18,316,slate)+cast(5+s*h*.83,0,.55)+tag(230,-16,fmt((k?60:1)*s)+(k?' m/min':' m/s')+' · '+fmt(s*h)+' m',169)+
      r(k?6:12,u=>l(24*u*(k?2:1),19,24*u*(k?2:1),26,slate,1)))))+twin(49,v,h),
      h+' s，乙 '+fmt(k?v:v/60)+(k?' m/min':' m/s')+'，甲走 '+4*h+' m，乙走 '+fmt(v*h/60)+' m。','两段按相同路程比例尺绘制。统一速度单位后，用速度乘时间求路程。'];
  });
  add(148,'','给定初速度和恒定阻力，拖动进程观察滑行过程和剩余动能。',[R('已过时间占比',0,100,35,'%')],(v,F,h)=>{
    const q=h/100,E=.5*v*v,D=E/F,x=30+16*D*q*(2-q),K=E*(1-q)**2;
    return [plate()+meters([['总滑程',fmt(D)+' m'],['动能',fmt(K)+' J'],['已耗',fmt(E-K)+' J']])+
      ground(15,143,330)+dash(30+16*D,91,30+16*D,143)+block(x,127,36,30,sea)+
      (K?arrow(x,90,x+8*v*(1-q),90,blue)+arrow(x,127,x-5*F,127,blood):'')+stripR(148,[v,F,h]),
      '初速 '+v+' m/s，阻力 '+F+' N。经过 '+h+'% 的制动时间，动能 '+fmt(K)+' J，最终共滑 '+fmt(D)+' m。',
      '质量 1 kg，初动能等于阻力做功的大小。理想匀减速，经过一半制动时间时已走四分之三。'];
  });
  for(const i of [285,415])add(i,'','拖动传送带上的箱子回放，点轨道切换运行计划，核对完整 6 秒中的平均速度。',[C('视图',['机械传动','位移图'])],(n,k,h)=>{
    const q=Math.min(k?3:6,n);
    return [plate()+tap(1,1-k,h?graph(12,86,215,64,6)+poly([[18,140],[117,88],[216,k?88:36]],teal,3)+spot(18+33*n,140-52*q/3,blood):
      b(19,92,198,38,muted,17,navy)+r(6,j=>wheel(40+31*j,111,40*q,.69))+block(35+28*q,73,39,38,sand))+
      panel(233,21,119,n+' s',fmt(q*.5)+' m')+panel(233,84,119,'全段平均',(k?.25:.5)+' m/s')+
      trackR(i,0,n,171,21,137)+tabs(2,h,['机械','图线'],172,169,185),
      (h?'位移图':'传动')+' · '+label(i,k,1)+'，第 '+n+' s 移动 '+fmt(.5*q)+' m，全段平均速度 '+(k?.25:.5)+' m/s。',
      '只按箱子中心记位置。暂停时位移不再增加，计算全段平均仍应把暂停时间计入。'];
  });
  add(491,'','拖水轮阶段，升起碓头后让它落下。更改最大提升高度，比较落下时势能的减少。',[],(n,h)=>{
    const y=h*(n<=6?n/6:1-((n-6)/4)**2),v=(n<=6?0:(h-y)/2);
    return [frame(ice)+b(0,109,125,44,sea,1)+r(4,j=>dash(11,114+8*j,111,114+8*j,paper))+
      at(68,80,r(12,j=>at(0,0,l(0,0,39,0,ochre,5)+b(34,-10,9,20,tan,3),1,j*30))+d(0,0,12,navy),1,36*n)+
      p('M122 142L145 69L166 142Z',slate)+l(94,49+y*.5,200,99-y*.56,navy,6)+
      l(200,99-y*.56,200,136-y,slate,7)+block(200,139-y,38,20,tan)+ground(161,150,72)+
      panel(231,19,121,'势能',fmt(y/2,2)+' J')+panel(231,87,121,'下落动能',fmt(v,2)+' J')+twin(491,n,h),
      '阶段 '+n+'，最大提升 '+h+' cm，当前势能 '+fmt(y/2,2)+' J，下落动能 '+fmt(v,2)+' J。',
      '取质量 5 kg，g = 10 N/kg。按抬升和自由下落两段回放；第 10 格为撞击前一刻。水轮传动结构简化。'];
  });
  add(2097,'','拖输入角，看轮上的标记。点中间位置增减一只过渡轮，对比末轮转向。',[R('输出轮齿数',8,20,12,'齿',2)],(k,a,z)=>{
    const gear=(x,n,t,c)=>at(x,81,d(0,0,2.85*n,ice,c,3)+r(n,j=>at(0,0,b(2.85*n-2,-4,6,8,c,1),1,j*360/n))+
      l(0,0,2.6*n,0,c,4)+spot(2.1*n,0,orange,6),1,t),v=a*12/z;
    return [frame()+gear(54,12,a,teal)+tap(0,1-k,(k?gear(126,12,15-a,slate):'')+
      gear(54+(k?108:36)+3*z,z,(k?v:-v)+180/z,blue))+
      tag(278,19,'转过 '+fmt(v,1)+'°',133)+tag(276,139,k?'同向':'反向',125)+
      pairRails([a,0,360],[z,8,20],1,2),
      '输入 '+a+'°，啮合 '+(k+1)+' 次。末轮 '+z+' 齿，转过 '+fmt(v,1)+'°，方向'+(k?'相同。':'相反。'),
      '等齿距外啮合，每啮合一次反向。单个中间齿轮不改变输入轮与末轮的角速度比。图中齿形只表示数量。'];
  });
  add(2247,'','拖车头回放，调车长。点隧道切换透明剖面与外观，看车尾何时通过出口。',[C('视图',['剖面','外观'])],(n,h,k)=>{
    const x=105+h*23,u=12+n-2*h;
    return [frame(ice)+ground(10,127,339)+b(105,63,138,64,slate,4)+
      at(x,103,b(-11.5*n,-21,11.5*n,36,gold,5)+r(n/2,j=>wheel(-11.5-23*j,15,35*h,.41)))+
      tap(2,1-k,dim(b(105,k?63:114,138,k?65:14,navy,4),k?1:.16)+dash(243,40,243,135,blood))+
      tag(172,24,'隧道长 12 m',158)+twin(2247,n,h),
      (k?'外观':'剖面')+' · 车长 '+n+' m，车头走过 '+2*h+' m。'+(u>0?'车尾还差 '+u+' m。':u===0?'车尾刚到出口。':'车尾已通过。'),
      '从车头到入口时计时，速度 2 m/s。车尾到出口需要整车通过隧道，路程等于车长加隧道长。'];
  });
  add(2259,'','选力再选路径。拖箱子比较同向位移和垂直位移对这个力做功的影响。',[],(n,k,h)=>{
    const x=52+(1-k)*n*28,y=134-k*n*19,F=h?10:20;
    return [plate()+dash(52,134,192,134)+dash(52,134,52,39)+dim(block(52,134),.4)+
      drag(0,block(x,y,36,32,tan),k?-19:28,!!k)+tap(2,1-h,arrow(x,y,x+21*h,y-36*(1-h),blood,4)+panel(221,19,131,F+' N · '+n+' m',(h!==k?F*n:0)+' J'))+
      panel(221,91,131,'力与位移',n?h!==k?'同向':'垂直':'未移动')+
      trackR(2259,0,n,177,24,151)+tabs(1,k,labels(2259,1),177,191,162),
      label(2259,h,2)+' · '+label(2259,k,1)+'移动 '+n+' m。此力做功 '+(h!==k?F*n:0)+' J。',
      '只画选中的力。位移为零，或力与位移垂直时，这个力做功为零。'];
  });
  add(2260,'','拖动两段的宽度，点矩形切换为累积功。每小格 1 m × 1 N。',[C('坐标',['力和路程','累积功'])],(x,y,k)=>{
    return [plate()+tap(2,1-k,graph(15,79,228,118/2,12)+(k?poly([[15,138],[15+19*x,138-12*x],[15+19*(x+y),138-12*x-6*y]],jade,3):
      r(x+y,j=>r(j<x?6:3,u=>b(16+19*j,119-19*u,17,17,j<x?teal:blue,2)))))+
      panel(250,22,101,'前段',x*6+' J')+panel(250,86,101,'后段',y*3+' J')+twin(2260,x,y),
      (k?'累积功':'矩形面积')+' · 6 × '+x+' + 3 × '+y+' = '+(x*6+y*3)+' J。',
      '两段恒力方向都与位移一致。阶段内累计功随路程线性增加，折线斜率等于力。'];
  });
  add(2261,'','沿竖线移动时刻。拖乙的停止时刻和功率，看停止后为什么图线变平。',[],(W,n,h)=>{
    return [plate()+graph(10,82,207,66)+by([6,n],(z,j)=>{
      const m=j?W:20,Q=m*Math.min(z,h);
      return poly([[18,145],[18+24*z,145-.38*m*z],[210,145-.38*m*z]],j?blue:teal,3)+
        spot(18+h*24,145-Q*.38,j?blue:teal)+panel(224,17+67*j,131,(j?'乙 ':'甲 ')+m+' W',Q+' J');
    })+dash(18+h*24,18,18+h*24,147,blood)+stripR(2261,[W,n,h]),
      h+' s · 甲 '+20*Math.min(6,h)+' J。乙功率 '+W+' W，最多工作 '+n+' s，此时 '+W*Math.min(n,h)+' J。',
      '功率是单位时间做的功。甲最多完成 120 J，乙最多完成 '+W*n+' J。'];
  });
  add(2262,'','竖拖货箱，看两倍绳距。点箱体切换能量账，调节拉力检查输入与有用功之差。',[C('观察',['机构','能量'])],(n,F,k)=>{
    const y=142-10*n,u=54+20*n;
    return [frame()+tap(2,1-k,k?by([2*n*F,80*n],(v,j)=>b(42+j*81,20,47,125,paper)+bar(42+j*81,145-v/5,47,v/5,j?teal:blue)):
      b(26,16,172,9,slate)+wheel(99,41,88*n,.62)+p('M60 25V'+(y-24)+'a13 13 0 0 0 26 0V41a13 13 0 0 1 26 0V'+u,'none',navy,2.5)+
      wheel(73,y-24,44*n,.58)+l(73,y-24,73,y-10,slate,4)+drag(0,block(73,y,45,25,tan),-10,true)+arrow(112,u-13,112,u,blood)+l(154,54,154,u,teal,3)+dash(112,u,154,u))+
      panel(215,18,139,'输入 · '+2*n+' m',2*n*F+' J',blue)+panel(215,88,139,'有用 · '+n+' m',80*n+' J',teal)+
      grip(131,y,0,-10,true)+trackR(2262,1,F,177,23,150)+tabs(2,k,['机构','能量'],177,188,164),
      (k?'能量':'机构')+' · 拉力 '+F+' N，上升 '+n+' m，损失 '+(2*F-80)*n+' J。','物重 80 N。理想绳长约束，货物升高 h 时自由端下移 2h。输入功用绳端位移，有用功用货物高度。'];
  });
  add(2263,'','调乙的滑程与阻力，拖进度同步查看两段制动距离，比较停下时阻力做功。',[R('滑程进度',0,100,60,'%')],(n,F,q)=>{
    return [plate()+by([6,n],(m,j)=>at(0,65+j*68,ground(18,19,213)+dash(31+23*m,-22,31+23*m,18)+
      at(31+23*m*q/100,0,block(0,0,25,26,j?sky:sand)+(q<100?arrow(0,0,-(j?F:2)*6,0,blood):''))+
      panel(236,-36,117,(j?'乙 ':'甲 ')+(j?F:2)+' N',fmt(m*(j?F:2)*(100-q)/100)+' J')))+
      stripR(2263,[n,F,q]),'走过 '+q+'%，乙 '+F+' N × '+n+' m。初动能甲 12 J，乙 '+F*n+' J。','面板表示剩余动能。忽略其他能量变化，初动能等于全程克服阻力所做的功。'];
  });
  add(2264,'','横拖摆球，点方向切换经过同一位置的另一时刻。对照切线箭头长度与能量分配。',[],(n,k)=>{
    const x=105+108*sin(n),y=23+108*cos(n),u=100*(1-cos(n))/(1-cos(48)),v=(k?-1:1)*4*Math.sqrt(Math.max(0,100-u));
    return [frame()+arcDots(105,23,108,42,138,muted,3)+l(105,23,x,y,navy,2)+d(105,23,6,slate)+
      at(x,y,arrow(0,0,v,0,blood,4),1,-n)+grip(x,y,0,1.59)+
      by([100-u,u],(m,j)=>at(211,16+j*68,panel(0,0,139,j?'势能':'动能',fmt(m,1)+' 份')+bar(0,53,m*1.39,5,j?blue:teal)))+
      tabs(1,k,labels(2264,1)),fmt(n)+'° · '+label(2264,k,1)+'阶段，动能 '+fmt(100-u,2)+' 份，势能 '+fmt(u,2)+' 份。',
      '理想摆最大摆角为 48°，总机械能为 100 份。两次通过同一点的速率相同、方向相反，端点瞬时速度为零。'];
  });
  add(2265,'','调整右坡的底边与起始高度，沿路径拖动小球，检查哪一项决定右坡最高点。',[R('路径位置',0,100,75,'%')],(n,h,q)=>{
    const P=[[29,143-16*h],[141,143],[141+16*n,143-16*h]],H=h*Math.abs(q-50)/50;
    return [frame()+poly(P,slate,4)+dash(...P[0],...P[2],teal)+track(q<50?P.slice(0,2):P.slice(1),q<50?q/50:(q-50)/50,orange)+drag(2,d(q<50?29+112*q/50:141+16*n*(q-50)/50,143-16*H,15,"transparent"),1.12+.16*n)+
      tag(89,20,'当前高 '+fmt(H)+' 格',158)+tag(267,20,'最高 '+h+' 格',149,jade)+stripR(2265,[n,h,q]),
      '右坡底 '+n+' 格，起高 '+h+' 格，位置 '+q+'%，当前高 '+fmt(H)+' 格。',
      '忽略阻力，静止释放时最终能升回原高度。左右各用一半进度，横纵等比例，进度不代表时间。'];
  });
  add(2266,'','点近地点或远地点，拖位置参数角。再改变偏心率，核对焦点位置及相对速率。',[],(a,k)=>{
    const h=k/10,s=Math.sqrt(1-h*h),x=111+73*cos(a),y=83-73*s*sin(a),u=111+73*h,D=1-h*cos(a),v=Math.sqrt(2/D-1);
    return [skyBoard()+e(111,83,73,73*s,'none',sea,2)+d(u,83,12,blue,sky,1.5)+dash(x,y,u,83,ice)+
      by([0,180],t=>tap(0,t,d(111+73*cos(t),83,10,'#fff3',gold)))+
      at(x,y,arrow(0,0,v*17,0,orange,3)+spot(0,0,aqua,6),1,Math.atan2(-s*cos(a),-sin(a))*180/Math.PI)+
      panel(212,18,137,'相对距离',fmt(D))+panel(212,86,137,'相对速率',fmt(v))+twin(2266,a,k),
      '参数角 '+a+'°，偏心率 '+h+'，相对距离 '+fmt(D)+'，相对速率 '+fmt(v)+'。',
      '地球在一焦点。距离以半长轴为单位，速度以该半径的圆轨道速度为单位。位置按参数角取样，不表示等时间。'];
  });
  add(45,'','点击成分和气压条件，与纯冰的基准记录比较。滑动观察线，判断能否直接套用熔点。',[R('对照温度',-5,5,0,'℃')],(k,h,n)=>{
    return [tissue(45)+tap(0,1-k,r(16,j=>at(43+j%4*27,51+26*Math.floor(j/4),b(-11,-11,23,23,ice,4,sea)+(j%3||!k?'':spot(8,8,tan,6)))))+
      tap(1,1-h,r(h?6:3,j=>arrow(35+j*(h?18:36),10,35+j*(h?18:36),35,slate,2)))+
      panel(171,24,175,'改变的条件',k+h+' 项')+tag(257,104,k||h?'另查记录':n<0?'低于熔点':n?'高于熔点':'到达熔点',153)+
      text(254,147,'对照 '+fmt(n)+' ℃',132)+rail(2,n,-5,5),
      label(45,k)+'，'+label(45,h,1)+'，对照 '+fmt(n)+' ℃。'+(k||h?'不能直接套用基准。':'熔点约 0℃。'),
      '箭头仅标记压力条件的切换。比较单一因素时，另一项应保持相同。'];
  });
  add(80,'','拖动进程，分别追踪固体各点、流体小团和辐射方向。',[],(k,n)=>{
    const q=n/8,P=[[56,113],[56,40],[277,40],[277,113],[56,113]];
    return [frame()+tag(175,19,['热传导','对流','热辐射'][k],129)+
      (k===0?b(24,57,301,44,muted)+r(9,j=>spot(40+33*j,78,j<=n?coral:slate,j<=n?13:10)):
       k===1?beaker(23,21,299,106,92,ice)+poly(P,teal,4)+track(P,q,orange):
       spot(48,79,gold,22)+r(5,j=>arrow(68,79,78+216*q,79+(j-2)*24*q,orange,2))+b(303,33,17,85,slate))+
      rail(1,n,0,8,143)+tabs(0,k,labels(80),180),
      label(80,k)+' · 进程 '+n+' / 8。'+['各处温度变化，棒整体不迁移。','标记随流体整体运动。','能量可通过真空传播。'][k],
      '示意图强调传热方式，不比较实际速度或温度。'];
  });
  for(const i of [195,275])add(i,'','选热图中的测点，调换探测方式。查看同一温度在两种仪器中的表示。',[],(n,k)=>{
    const T=[25,26,27,32,33,34][n-1],X=49+58*((n-1)%3),Y=n<4?54:112;
    return [plate()+r(6,j=>tap(0,j+1,at(49+58*(j%3),j<3?54:112,b(-26,-24,52,48,[blue,sea,teal,tan,orange,blood][j])+text(0,6,j+1,26,paper))))+
      target(X,Y,19)+(k?l(X,Y,225,27,navy,3):r(3,j=>arcDots(211,48,15+8*j,145,212,orange,2)))+
      panel(213,32,139,k?'电阻式':'辐射式',T+' ℃')+tag(280,115,k?(100+T)+' Ω':'热辐射',131)+
      rail(0,n,1,6,177,19,124)+tabs(1,k,labels(i,1),177,151,206),
      '第 '+n+' 点 · '+label(i,k,1)+'，模型读数 '+T+' ℃。'+(k?'示例电阻 '+(100+T)+' Ω。':'颜色经标定表示温度。'),
      '两组测点分别覆盖 25～27℃ 与 32～34℃。图中颜色并非实物本身的颜色。'];
  });
  add(239,'','同温比较水量，点容器切换温度与从 0℃ 升至该温度需要吸收的热量。',[C('读数',['吸热','温度'])],(m,n,k)=>{
    return [plate()+by([.1,m],(u,j)=>tap(2,1-k,at(15+175*j,0,beaker(0,42,62,97,112*u,sea)+
      text(30,27,u+' kg',57)+panel(66,15,94,k?'末温':'吸热',k?n+' ℃':fmt(4200*n*u)+' J')+
      bar(68,116,k?2*n:2.5*u*n,16,tan))))+twin(239,m,n),
      (k?'温度':'吸热')+' · 同为 '+n+'℃，乙 '+m+' kg，两份吸热比 1 ∶ '+fmt(m*10)+'。','液态水按 c＝4200 J/(kg·℃)，以 0℃ 同状态为起点。同温不能断定内能总量相同。'];
  });
  add(262,'','拖图中的分时、温度标记，复原 6 min、42℃ 的点。对照虚线检查两个方向的偏差。',[],(n,T)=>{
    const x=26+n*21,y=140-2.75*(T-20);
    return [plate()+graph(13,84,230,66,10)+dash(26,79.5,152,79.5)+dash(152,79.5,152,143)+target(152,79.5,8)+
      spot(x,y,blood)+grip(x,171,0,21)+grip(254,y,1,-2.75,true)+
      panel(272,26,83,'时间',n+' min')+panel(272,91,83,'温度',T+'℃'),
      '当前 ('+n+', '+T+')，与记录差 '+Math.abs(n-6)+' min、'+Math.abs(T-42)+' ℃。','时间为横轴，温度为纵轴，两项都吻合才是同一条记录。'];
  });
  add(315,'','点样品选择状态，拖动温升。再改质量，对照两份吸热量。',[R('质量',1,3,1,'kg')],(t0,k,m)=>{
    const initial=k?20:-10,c=k?4200:2100;
    return [frame()+tap(1,1-k,k?beaker(30,38,104,109,m*32,sea):r(m,j=>block(81,129-31*j,96,30,ice)))+
      panel(155,16,190,initial+' ℃ → '+fmt(initial+t0)+' ℃',c*t0*m+' J')+
      by([2100,4200],(q,j)=>bar(158,92+j*22,q*t0*m/560,16,j?blue:teal))+
      pairRails([t0,1,8],[m,1,3],0,2),
      label(315,k,1)+'，'+m+' kg 升温 '+t0+' ℃，吸热 '+c*t0*m+' J。','蓝条为水，绿条为冰。只算状态不变时的温升，Q＝cmΔt。'];
  });
  add(375,'','横拖下端，调节范围宽度。点图标出重合区，观察只相交于一点时的结论。',[C('标记',['区间','交集'])],(a,w,k)=>{
    const x=n=>23+(n-20)*7.4,L=Math.max(30,a),H=Math.min(42,a+w);
    return [plate()+tap(2,1-k,by([[30,42],[a,a+w]],([u,v],j)=>at(0,40+59*j,
      text(154,-12,(j?'乙 ':'甲 ')+u+'%～'+v+'%',175)+bar(x(u),1,x(v)-x(u),17,j?teal:blue)))+
      (k&&H>=L?b(x(L)-2,40,x(H)-x(L)+4,77,'#ffc75f77',2,orange):''))+
      grip(x(a),125,0,7.4)+grip(x(a+w),155,1,7.4)+tabs(2,k,['区间','标出交集'],183),
      (k?'交集':'区间')+' · 乙 '+a+'%～'+(a+w)+'%。'+(L<=H?'两区间有重合。':a>42?'乙均大于甲。':'甲均大于乙。'),
      '上限较高不能保证每一台都高于另一组。要比较一组的下限和另一组的上限。'];
  });
  for(const i of [376,2269])add(i,'','拖动计划轮数和每轮收支，点储能格切换到运行记录。查看哪一轮开始缺少能量。',[C('观察',['余额','轮次'])],(a,z,k)=>{
    const fixed=i===376,n=fixed?a:z,C=fixed?90:48,D=fixed?z:8-a,u=D?Math.min(n,Math.floor(C/D)):n,B=C-u*D;
    return [plate()+tap(2,1-k,b(10,15,173,126,paper,9)+
      (k?r(n,j=>at(29+j%6*27,33+Math.floor(j/6)*22,spot(0,0,j<u?teal:orange,8))):
        r(C,j=>b(21+j%10*15,122-Math.floor(j/10)*12,13,10,j<B?teal:pale,2))))+
      panel(194,18,158,'完成',u+' / '+n+' 轮')+panel(194,84,158,'剩余',B+(fixed?' J':' 份'))+twin(i,a,z),
      (k?'轮次':'余额')+' · 每轮净耗 '+D+'，计划 '+n+' 轮，完成 '+u+' 轮，剩 '+B+'。',fixed?
        '初始储能 90 J，不补充时最多完整运行 '+Math.floor(90/D)+' 轮。':'初始 48 份，每轮先补充再对外做功 6 份、损失 2 份。只结算完整轮次。'];
  });
  add(384,'','调输入和有用电能占比，点光伏板放大去向分岔，检查最后一焦耳如何记账。',[C('比较',['能量','百分数'])],(n,a,k)=>{
    const Q=a*n/100;
    return [frame(ice)+spot(41,39,tan,21)+arrow(53,65,96,89,orange,2+n*.04)+tap(2,1-k,at(121,108,
      b(-55,-16,110,32,blue)+r(6,j=>l(-49+j*18,-15,-49+j*18,15,paper)),1,28))+
      by([a,100-a],(s,j)=>at(186,49+72*j,
        bar(0,-12,s*(k?1.6:n*.008),24,j?tan:teal)+tag(85,-26,(j?'其余 ':'电能 ')+fmt(k?s:n*s/100)+(k?'%':' J'),152)))+
      twin(384,n,a),n+' J 的 '+a+'% 为 '+fmt(Q)+' J。'+(k?'百分比':'能量账')+' · 其余 '+fmt(n-Q)+' J。','输入能量分为输出电能和其他去向，换算百分数时分母是总输入。'];
  });
  for(const i of [488,2251])add(i,'','拖动能量指针，把纯冰、冰水共存和全水的临界点对齐。点样品查看质量比例或温度趋势。',i===488?[]:[C('观察',['样品','温度'])],(n,k)=>{
    const q=i===488?n+50:5*n,g=clamp(q,0,100),f=q>100?'水升温':q<0?'冰降温':'保持 0℃';
    return [frame()+tap(1,1-k,b(11,15,192,135,paper,8,slate)+
      (k?poly([[26,114],[47,81],[163,81],[186,47]],blue,3)+spot(47+g*1.16+(q-g)*2.1,81-(q-g)*3.2,orange):
      r(20,j=>at(18+j%5*36,119-Math.floor(j/5)*31,b(0,0,32,25,ice,3,blue)+
        bar(0,0,32*clamp((g-j*5)/5,0,1),25,teal)))) )+
      panel(212,21,141,'液态水',g+'%')+tag(282,108,f,129)+trackR(i,0,n,179,23,134)+tabs(1,k,(i===488?labels(i,1):['样品','温度']),179,173,179),
      n+' 格 · '+(k?'温度':'质量')+'，已熔化 '+g+'%，冰占 '+(100-g)+'%。'+f+'。',
      (i===488?'开始时总量 1 kg，各半。':'每格为 5%，从熔点开始吸热。')+'相变中持续吸热，温度可保持不变。'];
  });
  add(490,'','拖动时间轴，对比初态和终态的外形。点材料切换能量箭头，标出熔化和凝固的方向。',[],(n,k)=>{
    return [plate()+tap(1,1-k,by([0,1,2],j=>at(60+j*118,90,(j===0?block(0,0,68,40,tan):j===1?beaker(-31,-45,62,76,45,tan):
      p('M-31 -40H31L17 -21Q46 25 19 33H-19Q-46 25 -17 -21Z',tan,ochre,2))+
      (k&&j!==2?arrow(j?0:19,-53,j?33:53,-53,j?blue:orange):'')+text(0,58,j===1?'液态':'固态',98))))+
      target(60+(n-1)*118,89,49)+trackR(490,0,n,178,21,117)+tabs(1,k,labels(490,1),179,158,197),
      '第 '+n+' 段 · '+label(490,k,1)+'。'+['初始固体。','先熔化吸热，液态可流动。','后凝固放热，成形为固体。'][n-1],
      '两次改变物态。这里只追踪同一材料的形态和热量变化。'];
  });
  for(const i of [1676,1719])add(i,'','拖动热量和功，点系统边界比较外界做功与系统做功两种记号。',[C('记号',['外界对系统','系统对外界'])],(q,w,k)=>{
    return [plate()+tag(180,23,'内能变化 '+mag(q+w)+' J',193)+
      tap(2,1-k,b(116,61,128,79,ice,4,slate)+
        b(119,64,122,73,sky,2)+r(15,j=>d(126+22*(j%5),79+21*Math.floor(j/5),3,teal))+
        l(180,102,180+(q+w)*.081,102,teal,k?9:4))+
      by([q,w],(m,j)=>at(0,0,tag(58+243*j,48,mag(j&&k?-m:m)+' J',103)+
        (m?arrow(m>0?26+308*j:119+122*j,99,m>0?119+122*j:26+308*j,99,j?blue:orange,2+Math.abs(m)/28):'')))+
      twin(i,q,w),(k?'系统对外':'外界对系统')+'做功 '+fmt(k?-w:w)+' J，吸热 '+fmt(q)+' J，内能变化 '+fmt(q+w)+' J。',
      '只记传热和做功两条途径。采用外界对系统做功为正的约定时，ΔU = Q + W。'];
  });
  const energyNode=(s,n)=>{
    switch(s){
    case '光能': return lit(0,0,n>0,0,1.1);
    case '电能': return cell(0,0,0,3)+bar(-24,19,n*.48,4,teal);
    case '水能':case '流水':case '流动':return r(4,j=>wave(-33,-21+j*13,66,4,2,blue,n*3.6));
    case '轮胎内能':case '内能':return r(3,j=>at(-20+20*j,22,wave(0,0,47,4,2,coral,n*3.6),1,-90));
    case '周围空气':return cloud(0,0,.8);
    case '带动物体':return block(0,10-.28*n,42,29);
    case '动能':return cast(0,0,.79);
    case '化学能':return r(3,j=>at(0,0,l(0,0,22,0,slate,4)+spot(22,0,j?blood:blue,9),1,120*j));
    default:return wheel(0,0,2*n,1.2);
    }
  };
  for(const i of [1762,1763,1802,2049,2147,2153,2155])add(i,'','点两端图标切换环节。调主输出占比，拖小点分别追踪有用输出和其他去向。',[R('追踪点',0,100,47,'%')],(k,n,q)=>{
    const [a,z]=label(i,k).split(' → '),P=[[83,89],[153,89],[244,47]],Q=[[83,89],[153,89],[244,132]];
    return [frame()+tap(0,(k+1)%labels(i).length,at(50,80,energyNode(a,q))+text(52,139,a,97)+at(294,50,energyNode(z,n))+
      text(293,98,z,127))+
      by([P,Q],(v,j)=>{const h=j?100-n:n;return (h?poly(v,j?tan:teal,1+.08*h)+track(v,q/100,j?orange:blue):'')+tag(172,j?141:29,h+' 份',95,j?ochre:jade)})+
      text(290,137,'其他去向',106)+pairRails([n,0,100],[q,0,100],1,2),
      label(i,k)+' · 追踪 '+q+'%，主输出 '+n+' 份，其他 '+(100-n)+' 份。','每次只核算当前一段的 100 份输入。不同阶段需衔接真实能量，不能把各段百分数直接相加。位置标记不表示实际时间。'];
  });
  add(2122,'','拖动尺子使零线对准起点，再点金属条按顺序比较长度。',[],(n,k)=>{
    return [plate()+tap(0,(n+1)%3,b(53,47,213+(n===1?33:0),32,n===1?orange:slate,7)+
      r(7,j=>l(55+(n===1?39:34)*j,49,63+(n===1?39:34)*j,77,paper,1)))+
      dash(53,20,53,147,blood)+dash(266,21,266,147,blood)+
      at(53+15*k,97,b(0,0,250,32,sand,2,ochre)+ruler(0,0,240,16,4)+text(9,28,0,20)+grip(0,47,1,15))+
      tabs(0,n,labels(2122),181),
      label(2122,n)+'，零点右偏 '+k+' 格。'+(n===1?'金属条变长。':'模型恢复起始长度。'),
      '对齐同一端再比较另一端。图中伸长已放大，虚线始终标记开始时的两端。'];
  });
  add(2244,'','竖拖零点上方的基准与液柱标记，比较同样位移在不同刻度上的温度。',[],(q,n)=>{
    return [plate()+b(71,21,16,142,paper,8,slate)+d(79,154,10,blood)+b(75,128-n,8,26+n,coral,2)+
      r(11,j=>l(88,128-j*q/10,98,128-j*q/10,slate,1.5))+grip(110,128-q,0,-1,true)+grip(63,128-n,1,-1,true)+
      text(147,132,'0℃',51)+text(153,132-q,'100℃',57)+panel(188,19,162,'每毫米',fmt(100/q)+'℃')+
      panel(188,85,162,'读数',fmt(100*n/q,2)+'℃')+twin(2244,q,n),
      '间隔 '+q+' mm，距零线 '+fmt(n)+' mm，对应 '+fmt(100*n/q,2)+'℃。','按相同管径，长度与温度变化成正比的示例。低于零线用负数。'];
  });
  add(2252,'','拖动时间标记，点图切换吸放热，比较晶体与非晶体的曲线。',[],(k,n)=>{
    const q=k?8-n:n,A=[1,2,3,3,3,3,3,4,5],B=[1,1.8,2.4,2.8,3,3.2,3.6,4.2,5];
    return [plate()+by([A,B],(U,j)=>tap(0,1-k,at(10+j*177,0,graph(0,93,161,57)+tag(81,18,j?'非晶体':'纯晶体',120)+
      dash(8,91,151,91,blood)+poly(ary(9,h=>[9+18*h,145-U[k?8-h:h]*18]),j?ochre:teal,3)+
      spot(9+n*18,145-U[q]*18,navy))))+trackR(2252,1,n),
      label(2252,k)+'第 '+n+' 格，纯晶体'+(q>=2&&q<=6?'位于平台。':'温度随过程变化。'),
      '同压下同一纯晶体的熔点与凝固点相同。虚线只给参考高度，右边曲线不出现同样的平台。'];
  });
  add(2253,'','拖动加热时间，再拖乙的沸点。比较气泡出现的时刻及两条水平虚线。',[],(n,k)=>{
    return [plate()+by([55,k],(m,j)=>at(12+175*j,0,graph(0,90,161,61)+dash(8,152-m,149,152-m,blood)+
      poly([[9,132],[9+8.5*(m-20)/5,152-m],[145,152-m]],j?blue:teal,3)+spot(9+8.5*n,152-Math.min(m,20+5*n),navy)+
      tag(81,17,(j?'乙 ':'甲 ')+Math.min(m,20+5*n)+'℃',127)+
      (20+5*n>=m?r(4,h=>d(90+15*h,131-h%2*8,4,ice,blue)):'')))+twin(2253,n,k),
      n+' 格，乙沸点 '+k+'℃。甲 '+Math.min(55,20+n*5)+'℃，乙 '+Math.min(k,20+n*5)+'℃。',
      '相同升温速率示例。甲在第 7 格到沸点，乙在第 '+(k-20)/5+' 格。液体在沸腾前也可蒸发。'];
  });
  add(2254,'','沿三扇观察窗比较可见白雾和透明区域。点放大镜打开图例，找出水滴所在位置。',[],(n,k)=>{
    return [frame(navy)+by(['刚流出','已冷却','混合后'],(s,j)=>tap(0,j+1,at(62+j*117,0,
      b(-49,25,98,107,'#213e50',8,n===j+1?gold:slate,2)+
      r([0,9,3][j],u=>dim(cloud(0+16*sin(u*65),45+u*8,.72),.14))+
      (k?r(14,u=>d(-32+67*(u*13%17)/17,38+(u*23)%85,j===1?6:3,j===1?sea:gold,paper,.6)):'')+
      text(0,152,s,105,paper))))+tap(1,1-k,lens(116*n-54,78,23,k?spot(0,0,n===2?sea:gold,n===2?11:6):d(0,0,16,n===2?muted:navy)))+
      tabs(1,k,labels(2254,1),180),
      '第 '+n+' 窗 · '+label(2254,k,1)+'。'+(n===2?'可见白雾主要是小液滴。':'透明处也可以有水蒸气。'),
      '蓝圈标液滴，黄点标气态水。每窗仅标主要对象，水蒸气本身不可见。'];
  });
  // Sound • pathways are qualitative except for the specified travel speed.
  add(77,'','拖两支记录笔，先固定一个读数。点按波形对照两次记录。',[C('观察',['墙外','室内'])],(v,u,k)=>{
    return [plate()+by([u,v],(a,j)=>at(10+j*195,12,tap(2,j?0:1,
        b(0,0,145,139,j===1-k?ice:paper,8,j===1-k?blue:muted)+
        (j===1-k?l(35,29,110,29,j?jade:blue,2):'')+text(73,22,(j?'墙外传播':'室内回波')+' · '+a+' 格',130)+
        graph(9,83,127,50)+wave(9,83,127,4*a,3,j?teal:blue)+arrow(j?10:132,40,j?132:10,40,j?teal:blue))))+
      b(163,11,34,141,muted,4)+r(7,j=>l(166,19+j*20,194,19+j*20,slate,2))+
      pairRails([u,0,10],[v,0,10],1,0),
      '室内 '+u+' 格，墙外 '+v+' 格。'+(k?'回波示意值反映室内反射。':'外侧读数反映传出情况。'),
      '两次独立观察的示意格数，不相加。外面安静，室内仍可能有明显回声。'];
  });
  add(88,'','点选两个测点，沿一条线追踪反射。增加其他方向的记录，哪个点的记录也变多？',[R('追踪',0,100,62,'%',1)],(k,n,t0)=>{
    const X=93,Y=86,L=69,angs=ary(n,j=>j*180/n);
    return [plate()+d(X,Y,L,paper,navy,5)+by(angs,(a,j)=>at(X,Y,l(-L,0,L,0,j?sea:coral,j?1.8:3)+d(L,0,3,j?blue:orange),1,a))+
      tap(0,0,spot(X,Y,teal))+tap(0,1,spot(X+44,Y,teal))+target(X+k*44,Y,14)+
      track([[X,Y],[X+L,Y],[X-L,Y]],t0/100,orange)+panel(182,17,167,k?'边侧测点':'中心测点',(k?1:n)+' 条')+
      tabs(0,k,labels(88),97,185,162)+text(267,143,'往返追踪 '+t0+'%',155)+pairRails([n,2,8],[t0,0,100],1,2),
      label(88,k)+'经过 '+(k?1:n)+' 条。中心 '+n+' 条，右侧 1 条。沿水平线已走 '+t0+'%。',
      '各线代表同份额反射记录，垂直射向圆壁的线沿原路返回。这里只比较记录数，不能据此求分贝。'];
  });
  add(2152,'','拉长下管，对照等长时间内的波形。点管口改动另一条件，重新检查能否公平比较。',[C('视图',['等时','管长'])],(a,h,g)=>{
    const q=h?3/a:6/a;
    return [frame()+by([6,a],(z,j)=>at(11,40+75*j,
      text(50,-16,j?'试管 '+a+' 格':'基准 6 格',97)+tap(1,1-h,b(0,0,147,30,paper,4)+
        b(2,4,z*11,22,sky,2)+l(2,2,z*11+2,2,slate,3)+l(2,28,z*11+2,28,slate,3)+
        (j&&h?l(2,1,2,29,navy,6):'')+r(z,k=>l(13+k*11,19,13+k*11,25,teal,1.2)))+
      tap(2,1-g,graph(161,5,174,29)+(g?trace(161,5,z*14,t=>21*(j&&h?sin(90*t):cos(180*t)),j?jade:blue):wave(161,5,174,21,j?q*3:3,j?jade:blue)))+
      (j?grip(z*11+2,15,0,11):'')))+
      tabs(1,h,['同为两端开','下管封一端'],178,4,207)+tabs(2,g,['等时','管长'],178,214,140),
      a+' 格 · '+(h?'开口条件也改变，不能单独归因于长度。':a===6?'等长同频。':a<6?'管短，振动较快。':'管长，振动较慢。')+
      (g?'图示空气位移最大值的包络线。':'等时基频比约 '+fmt(q,2)+'。'),
      '忽略管口修正。两端开管的基频波长约为管长的两倍，一端封闭时约四倍。封闭端位移为零。'];
  });
  add(2160,'','拉动前沿，沿着不同路线寻找接收端。点探头切换到侧方。',[C('接收位置',['正前','侧方'])],(k,n,h)=>{
    const a=h?-34:0,ok=!k||k===1&&!h,q=k===2?Math.min(6,n):n,x=84,y=89;
    return [frame()+(!k?b(9,12,215,145,ice,13)+r(8,j=>arcDots(x,y,Math.max(0,n*7-11*j),-56,56,blue,2))+
      by([-34,0,34],z=>at(x,y,arrow(0,0,7*n,0,teal),1,z)):
      b(42,73,k===2?84:159,32,muted)+
      (k===2?b(155,73,46,32,muted)+text(141,131,'真空间隙',99):'')+r(1+q,j=>l(84+7*j,75,84+7*j,103,slate,2)))+
      spot(x,y,orange,12)+by([-34,0],z=>tap(2,z?1:0,spot(x+84*cos(z),y+84*sin(z),z===a&&ok&&n===12?jade:slate,10)))+
      target(x+84*cos(a),y+84*sin(a),15)+panel(228,30,125,label(2160,k),ok?n===12?'已到达':'传播中':'不连通')+
      tabs(2,h,['正前','侧方'],119,226,128)+tabs(0,k,['水中','金属','间隙'],177,6,200)+trackR(2160,1,n,177,222,112),
      '前沿设定 '+n+' 格，'+(h?'侧方':'正前')+(ok?n===12?'收到信号。':'尚未收到。':k===2?'被真空间隙隔断。':'不在金属条上。'),
      '水中可向不同方向传声。这里只追踪条内路线，忽略周围其他介质，不比较速度。'];
  });
  add(2242,'','拖目标或时间标记，切换接收端。沿两段相同长度的路径逐次核对计时。',[],(s,k,t0)=>{
    const x=43+s*2.7,n=s*(1+k),q=t0/100,a=k&&q>.5,trail=[[43,72],[x,72],...(k?[[43,72]]:[])];
    return [plate()+chip(86,23,'相距',s+' m',147)+chip(264,23,'计时',fmt(n*q/100)+' s',161)+
      b(x-3,47,8,64,navy)+d(43,72,14,sea,navy,2)+arrow(43,58,x,58,teal)+
      (k?arrow(x,93,43,93,orange):'')+track(trail,q,orange)+grip(x,107,0,2.7)+
      ruler(43,128,270,10,2)+text(175,154,(a?'返回':'去程')+' · 已走 '+fmt(n*q)+' m',272)+
      tabs(1,k,['对面接收','原处收回波'],177,4,193)+trackR(2242,2,t0,177,216,119),
      '计时终点共走 '+n+' 米，需 '+fmt(n/100)+' 秒。此时计时 '+fmt(q*n/100)+' 秒。','示例信号速度 100 m/s。回波走过两倍距离，用全程用时乘速度后要折半。'];
  });
  const planetNames=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  const planet=(x,y,R,j)=>at(x,y,
    d(0,0,R,[muted,tan,blue,coral,'#e8a575',sand,aqua,sea][j],paper,1)+
    (j===5?at(0,0,e(0,0,1.57*R,.4*R,'none',sand,1.9),1,-23):j===2?
      at(0,0,p('M-8 -1Q-4 -10 5 -6L2 -2L7 2L1 5L-1 8L-3 1Z',grass),R/10):
      j===4?r(4,k=>e(0,(k-1.5)*R*.39,R*(k%3?.89:.66),R*.108,k%2?sand:ochre)):'')+
    e(-.3*R,-.43*R,.29*R,.13*R,'#ffffff6e'));
  const sol=(x,y,z)=>at(x,y,r(14,j=>at(0,0,l(18,0,22,0,gold,2.2),1,j*360/14))+d(0,0,15,gold,orange,2)+d(-4,-4,6,sand),z);
  const moon=(x,y,R,k)=>at(x,y,d(0,0,R,'#344d65',muted,.9)+
    (k===0||k===8?'':p('M0 '+(-R)+'A'+R+' '+R+' 0 0 '+(k>4?0:1)+' 0 '+R+
      ([2,6].includes(k)?'Z':'A'+Math.abs(R*cos(45*k))+' '+R+' 0 0 '+([1,6,7].includes(k)?k===1?0:1:k>4?0:1)+' 0 '+(-R)+'Z'),ivory)));
  const phaseLabels=['新月','峨眉月','上弦','盈凸月','满月','亏凸月','下弦','残月','新月'];
  const moonPct=n=>Math.round(50*(1-cos(n*45)));
  for(const i of [2151,2156,2165])add(i,'','拖下方月历，看同一朝向的月面。点击前后两张影像，把它们放到中间观察。',[R('相邻间隔',1,3,i===2151?2:1,'格')],(k,h,m)=>{
    const seq=[(k+8-m)%8,k,(k+m)%8],direction=k<4?'增大':'减小';
    return [skyBoard()+by(seq,(n,j)=>at(64+116*j,64,tap(0,n,
      moon(0,0,j===1?42:30,n)+text(0,57,h?moonPct(n)+'%':phaseLabels[n],100,paper)+
      (h?bar(-46,65,92,9,slate)+bar(-46,65,.92*moonPct(n),9,gold):
      text(0,79,j===1?'本次':(j?'后':'前')+m+' 格',95,sky,13)))))+
      tabs(1,h,['时序','亮面'],178,3,111)+r(9,j=>tap(0,j,d(132+25*j,177,8,j===k?gold:slate)))+grip(132+25*k,177,0,25),
      phaseLabels[k]+'，'+(h?'可见亮面占月盘约 '+moonPct(k)+'%。':'下一格亮面将'+direction+'。')+
      '相隔 '+m+' 格，前后依次约 '+moonPct(seq[0])+'%、'+moonPct(seq[2])+'%。',
      '一轮约一个月，图上八等分。上弦到满月渐盈，下弦后渐亏。两端表示相邻两次新月。'];
  });
  add(179,'','点月面同步切换朝向，拖动清晰度。数亮面环纹，勿把细节增多看作月相变化。',[],(k,n)=>{
    const counts=[1,n].map(z=>k===1?2*z:z);
    return [skyBoard()+by(counts,(z,j)=>at(90+177*j,75,tap(0,(k+1)%3,
      moon(0,0,57,[2,4,6][k])+r(z,u=>{
        const [x,y,q]=[[19,19,9],[29,-22,12],[43,2,5],[12,-10,5],[12,-39,4]][u%(k===1?z/2:z)];
        return d((k===2||k===1&&u>=z/2?-1:1)*x,y,q,muted,slate,1)+d((k===2||k===1&&u>=z/2?-1:1)*x-1,y+1,q*.65,pale);
      }))+text(0,77,(j?'乙':'甲')+' · '+z+' 处',140,paper)))+
      tabs(0,k,labels(179),177,4,191)+trackR(179,1,n,177,220,116),
      label(179,k)+'同一月相。乙示意环纹比甲多 '+(counts[1]-counts[0])+' 处。','两张图在同一时刻记录。环纹的数量只表示图像中能分辨的细节，位置与大小均为示意。'];
  });
  for(const i of [2108,2164])add(i,'','拖动轨道指示，点行星直接定位。切换相邻层，观察轨道前后。',[C('辅助线',['次序尺','绕日弧'])],(n,k,h)=>{
    const js=ary(8,j=>j).filter(j=>Math.abs(j+1-n)===k);
    return [skyBoard()+text(179,25,(k?'邻轨':'第 '+n+' 轨')+' · '+js.map(j=>planetNames[j]).join('和'),317,paper,17)+sol(20,88,1.2)+
      (h?r(8,j=>arcDots(20,88,40+39*j,-Math.min(65,2520/(40+39*j)),Math.min(65,2520/(40+39*j)),slate,1.5)):
        arrow(23,88,347,88,muted))+
      r(8,j=>at(60+39*j,88,tap(0,j+1,planet(0,0,10,j)+text(0,48,j+1,28,paper)+
        (js.includes(j)?target(0,0,17):''))+(n===j+1?l(0,24,0,32,gold,3):'')))+
      grip(60+39*(n-1),151,0,39)+tabs(1,k,labels(i,1),179,5,180)+tabs(2,h,['次序尺','绕日弧'],179,190,162),
      '第 '+n+' 轨是'+planetNames[n-1]+'。'+(k?'相邻':'选中')+' · '+js.map(j=>planetNames[j]).join('、')+'。'+(h?'弧线只示绕日关系。':'顺序从太阳向外。'),
      '地球是八颗行星中距太阳由近到远的第三颗。太阳和月球不计入八颗行星，图标大小、轨道间距不按比例。'];
  });
  add(2143,'','点选行星，再点图层。观察同一行星在两幅图中能比较哪些量。',[],(k,n)=>{
    const u=[.95,1,11];
    return [skyBoard()+(k?text(179,22,'直径比较 · 地球为 1',300,paper):sol(24,83,1.3)+arrow(30,83,341,83,gold))+
      by([1,2,4],(j,q)=>at(84+99*q,79,tap(1,q,
        planet(0,0,k?u[q]*4.15:14,j)+text(0,66,k?'× '+u[q]:'第 '+(q+1)+' 个',95,paper)+
        (n===q?target(0,0,k?u[q]*4.15+7:24):''))))+
      tabs(0,k,['次序','直径'],177,4,140)+tabs(1,n,labels(2143,1),177,149,204),
      label(2143,n,1)+(k?'直径约是地球的 '+u[n]+' 倍。':'在所列三颗行星中由近到远排第 '+(n+1)+'。'),
      '只在直径图按统一比例比较大小。次序图省略其他行星，间距不代表距离。'];
  });
  add(2161,'','沿时间轴移地球，点选参照中心。展开轨迹，对照两层绕行。',[C('轨迹',['当前','最近四格'])],(n,k,h)=>{
    const a=q=>360*q/52,orbit=q=>[cos(a(q))*82,-sin(a(q))*45],m=q=>[cos(q*90)*28,-sin(q*90)*17],
      [cx,cy]=orbit(n),[mx,my]=m(n),tx=k?-cx:0,ty=k?-cy:0,
      trail=ary(33,j=>{const q=n-4+j/8,[u,v]=orbit(q),[x,y]=m(q);return [x+(k?0:u),y+(k?0:v)]});
    return [skyBoard()+at(181,81,at(tx,ty,e(0,0,82,45,'none',slate,1.5)+sol(0,0,1.26))+
      (h?poly(trail,gold,1.8,'4 2'):'')+
      at(cx+tx,cy+ty,tap(1,1-k,e(0,0,28,17,'none',muted,1.5)+planet(0,0,10,2))+
        tap(2,1-h,spot(mx,my,ivory,6))))+text(49,24,n+' / 52',94,paper)+
      tabs(1,k,['日心','随地'],178,3,120)+trackR(2161,0,n,178,139,193),
      '地球绕日 '+n+'/52 圈，示意月球已绕地 '+fmt(n/4)+' 圈。'+(k?'跟随地球看月球。':'以太阳为参照。')+(h?'虚线回看四格。':'仅示当前位置。'),
      '一年示意绕地约 13 圈，月球绕行的中心也在公转。大小、距离和椭圆轨道投影为示意。'];
  });
  for(const i of [2135,2138])add(i,'','拖动杆影找已知时刻。试着转动底盘，观察原来的三条标线还能否用来估时。',[C('辅助',['标线','分区'])],(a,k,h)=>{
    const ticks=[-50,-10,50],j=ticks.indexOf(a),u=k?20:0;
    return [frame()+at(180,144,tap(2,1-h,
        arcDots(0,0,94,-150,-15,sand,41)+
        (h?by([0,1],v=>arcDots(0,0,94,ticks[v]-90+u,ticks[v+1]-90+u,v?sea:teal,30)):'')+
        by(ticks,(v,q)=>l(0,0,114*sin(v+u),-114*cos(v+u),navy,2)+tag(133*sin(v+u),-133*cos(v+u),(9+q)+'时',47)))+
      l(0,0,106*sin(a),-106*cos(a),ochre,7)+d(0,0,7,navy)+grip(106*sin(a),-106*cos(a),0,1.6))+
      text(34,27,a+'°',63)+tabs(1,k,['原位','转20°'],178,5,179)+tabs(2,h,['标线','分区'],178,189,165),
      '影线 '+a+'°。'+(k?'朝向改变，需重新校准。':j>=0?'对应 '+(j+9)+' 时。':a<-10?'估在 9 至 10 时。':'估在 10 至 11 时。')+(h?'两段角宽分别为 40°、60°。':'用已知标线比对。'),
      '影线角度相对于原方向。固定地点和朝向，实测多个时刻作标记，不能默认角度平分就是时间平分。'];
  });
  add(2159,'','点日期，拖影长尺向右比对杆脚到影尖的距离。换时刻后重新判断。',[R('量尺',0,14,5,'格')],(k,h,n)=>{
    const z=[7,3,7,12][k],a=120-72,hx=91+z*17;
    return [frame()+ground(7,120,345)+(!h?l(91,115,hx,115,slate,8)+
      l(91-3.4*z,34,hx,118,orange,2)+sol(91-3.4*z,34,1)+l(91,120,91,a,navy,5):l(91,120,91,a,navy,5))+
      ruler(91,134,238,14,2)+l(91,130,91+17*n,130,teal,4)+grip(91+17*n,131,2,17)+
      panel(206,20,141,label(2159,k),h?'时刻不同':z+' 格')+
      tabs(0,k,labels(2159),178,5,203)+tabs(1,h,['正午','换时刻'],178,213,141),
      label(2159,k)+'，量尺 '+n+' 格。'+(h?'时刻不同，无法套用正午记录。':'影长 '+z+' 格，量尺'+(n===z?'正好。':n<z?'还差 '+(z-n)+' 格。':'多 '+(n-z)+' 格。')),
      '北回归线以北某地示例。同一根杆在同一水平地面的当地正午比较，夏至影短，冬至影长。'];
  });
  add(344,'','调节总路程和单次上限。点最后一段，观察余数为零与不足一段时如何计数。',[C('区段',['总览','末次'])],(s,m,k)=>{
    const n=Math.ceil(s/m),rem=s%m,q=rem?rem/m:1;
    return [skyBoard()+meters([['全程 · 万 km',s],['单次上限',m],['至少',n+' 次']],11)+
      tap(2,1-k,b(26,91,304,20,slate)+bar(26,91,k?304*q:304*(s-rem)/s,20,teal)+
        (k?'':bar(26+304*(s-rem)/s,91,304*rem/s,20,gold))+
        spot(k?26+304*q:330,101,gold,9)+ruler(26,116,304,20,5))+
      text(179,152,k?'末次 '+(rem||m)+' 万 km · 容量 '+fmt(q*100,1)+'%':'整次 '+Math.floor(s/m)+' 次 · 余 '+rem+' 万 km',329,paper)+twin(344,s,m),
      '至少 '+n+' 次。'+(k?'末次使用 '+fmt(q*100,1)+'% 容量。':'余 '+rem+' 万 km。')+
      (rem?'余数非零，仍需一次。':'恰好整除。'),'每次最多前进给定路程。最少次数是全程除以上限再向上取整。'];
  });
  const eyeMark=(x,y)=>at(x,y,p('M-17 0Q0 -19 17 0Q0 19 -17 0Z',paper,navy,2)+d(0,0,7,jade)+d(0,0,4,navy)+d(-2,-2,1.8,paper));
  for(const i of [302,2107,2154,2162])add(i,'','点光源控制亮灭，点分段光路加遮挡。拖光点追踪到眼睛，看它停在哪里。',[R('追光',0,100,77,'%')],(k,h,t0)=>{
    const lunar=i===2162,sign=i===2107,bench=i===302,A=[40,50],B=[181,120],Z=[sign?46:316,sign?94:50],
      on=k===0,first=!bench&&h===1,second=bench?h: h===2,U=[108,84],V=[(Z[0]+181)/2,(Z[1]+120)/2],through=on&&!first&&!second,
      trail=first?[A,U]:second?[A,B,V]:[A,B,Z],name=bench?'石凳':sign?'反光标志':lunar?'月球模型':'书页';
    return [(lunar?skyBoard():frame())+
      text(193,23,name+' · '+(through?'反射光到眼睛':'光路未通'),262,lunar?paper:ink,15)+
      tap(0,1-k,bench&&on?sol(...A,1.2):lit(...A,on))+
      (lunar?moon(180,135,22,on&&!first?6:0):sign?b(170,69,25,73,on&&!first?gold:slate,3,navy,2)+r(3,j=>l(172,76+j*22,193,89+j*22,paper,4)):
        bench?b(139,119,87,15,muted,3,slate)+b(151,134,12,19,slate)+b(202,134,12,19,slate):
          p('M133 113L181 122L226 113L218 141L181 149L138 140Z',paper,navy,2)+l(181,122,181,149,slate,2))+
      tap(1,bench?1-h:first?0:1,l(...A,...B,'transparent',12)+dash(...A,...B))+
      tap(1,second?0:bench?1:2,l(...B,...Z,'transparent',12)+dash(...B,...Z))+
      (on?arrow(...A,...(first?U:B),orange,3)+(first?'':arrow(...B,...(second?V:Z),teal,3)):'')+
      by([U,V],([x,y],j)=>tap(1,bench?1-h:h===j+1?0:j+1,
        (j?second:first)?b(x-4,y-17,8,34,navy,2,paper):d(x,y,8,paper,j?jade:ochre,2)))+
      (on?track(trail,t0/100,gold):'')+eyeMark(...Z)+
      tabs(1,h,bench?labels(i,1):['畅通','挡入射','挡返回'],177,6,195)+rail(2,t0,0,100,177,222,113),
      (through?'有一条通路。':!on?'无照明。':first?'光未到物体。':'反射光被挡。')+label(i,h,1)+' · 追光进度 '+t0+'%。',
      name+'本身不发光。'+(sign?'标志可向接近来光的方向返回较多光。':'只有反射光进入眼睛，才能沿这条路径看到它。')+'追踪只示意路径，不表示用时。'];
  });
  add(1866,'','点眼球切换会聚能力，点附加镜。对齐固定的视网膜，再比较光斑宽度。',[R('入射光束半宽',9,35,22,'格')],(a,k,h)=>{
    const x=118+145/(1+.15*(k-a)),w=h*(1-145/(x-118));
    return [tissue(1866)+tap(0,(a+1)%3,e(191,85,74,66,rose,berry,2)+
      e(117,85,13,45,ice,sea,2)+l(263,47,263,122,blood,4))+
      tap(1,(k+1)%3,k===1?dash(90,45,90,126):k===2?e(90,85,9,45,sky,blue,2):p('M80 40H100Q83 85 100 130H80Q97 85 80 40Z',ice,blue,2))+
      dash(12,85,345,85)+by([-1,1],z=>poly([[12,85+h*z],[118,85+h*z],[x,85],[Math.max(x,263),85+(x<263?w*z:0)]],ochre))+
      spot(x,85,orange,5)+l(264,85-w,264,85+w,gold,4)+grip(34,85+h,2,1,true)+
      text(55,23,'平行光',97)+text(297,30,'固定屏',95)+
      tabs(0,a,['偏前','恰好','偏后'],177,5,166)+tabs(1,k,['凹镜','无','凸镜'],177,175,180),
      '焦点'+(k===a?'恰在屏上。':k>a?'落在屏前，需减弱会聚。':'落在屏后，需加强会聚。')+'光束半宽 '+h+' 格，屏上宽度 '+fmt(2*Math.abs(w),1)+' 格。',
      '把附加镜和眼球的折光作用合成一片薄镜。凹透镜减弱、凸透镜增强会聚，仅说明原理。'];
  });
  add(2173,'','拖动红色物箭头，比较焦点内、外及焦点处的光路。紫箭头标示像，虚线为反向延长。',[R('物高',1,4,2,'cm',.5)],(u,k,h)=>{
    const s=3.24,f=10,x=167,y=89,A=x-u*s,H=h*s,v=u===f?0:u*f/(u-f),B=x+v*s,Y=y+H*v/u,far=u===f?44:v<0?21:v,
      U=x+s*far;
    return [frame()+graph(9,86,342,71,10)+l(13,y,348,y,navy,1.6)+
      e(x,y,6,63,ice,blue,2)+by([-2,-1,1,2],a=>d(x+s*f*a,y,3,navy))+
      text(x-s*f,y+18,'F',22)+text(x+s*f,y+18,'F′',22)+
      (k?poly([[A,y-H],[x,y-H],[U,y-H+H*far/f]],teal,1.9)+l(A,y-H,U,y+H*far/u,ochre,2)+
        (v<0?dash(B,Y,x,y-H,jade)+dash(B,Y,A,y-H,ochre):''):'')+
      (v?arrow(B,y,B,Y,plum,4):text(284,39,'出射平行',114))+
      arrow(A,y,A,y-H,blood,4)+l(A,y,A,139,blood,1.3,'4 4')+grip(A,140,0,-s)+
      text(264,151,'u = '+u+' cm',118)+tabs(1,k,labels(2173,1),177,6,144)+rail(2,h,1,4,177,175,154),
      '物高 '+h+' cm。'+(k?'追踪两条光线。':'只比较物像。')+(v?'像距大小 '+fmt(Math.abs(v))+' cm，像高 '+fmt(h*Math.abs(v/u))+' cm，'+fmt(Math.abs(v/u))+' 倍，'+
        (v<0?'同侧正立虚像。':'异侧倒立实像。'):'出射光平行，无有限距离的像。'),
      '理想薄透镜 f = 10 cm。物距与焦距不等时 v = uf / (u − f)，放大率大小取 |v/u|，实像可用屏承接。'];
  });
  for(const i of [175,259])add(i,'','拖动帧号，点泡膜叠加刻度。再移动横向标记，逐条核对能直接看到的变化。',[R('定位',0,100,53,'%')],(a,k,h)=>{
    const n=a+3,x=118,y=81,R=68,ys=j=>y-R+(j+.5)*2*R/n,v=y-R+h*1.36;
    return [skyBoard()+tap(1,1-k,d(x,y,R,navy,pale,1.4)+r(n,j=>{
        const z=ys(j),w=Math.sqrt(R*R-(z-y)**2)-7;
        return p('M'+(x-w)+' '+z+'q'+w+' '+(5*cos(31*a))+' '+2*w+' 0','none',[sea,aqua,lilac,gold,coral,tan,rose,sky][j],86/n)+
          (k?l(x+w,z,207,z,muted)+text(215,z+4,j+1,15,paper,12):'');
      })+arcDots(x,y,R-5,211,251,paper,4))+
      dash(24,v,194,v,paper)+grip(23,v,2,1.36,true)+panel(231,17,123,'第 '+a+' 帧',n+' 条')+
      tabs(1,k,['原图','刻度'],105,229,126)+text(290,145,'位置 '+h+'%',114,paper)+trackR(i,0,a),
      '第 '+a+' 帧可见 '+n+' 条示意带。'+(k?'叠加刻度':'仅看原图')+' · 定位在 '+h+'%。',
      '条数、位置、颜色变化可以直接记录。为什么出现条带需要另外解释，颜色不对应实测波长。'];
  });
  add(245,'','拖时间轴看星点，点光学组件和观测场地，分别检查彩边和中心位置的变化。',[C('历史位置',['不叠加','叠加'])],(k,h,n,g)=>{
    const offset=j=>h?0:9*sin(j*71),u=offset(n),xy=j=>[100+4*offset(j),80+offset(j*2)];
    return [skyBoard()+tap(3,1-g,d(100,80,69,'#233e5c',slate,3)+dash(35,80,165,80,pale)+dash(100,15,100,145,pale)+
      (g?r(n,j=>d(...xy(j+1),3.2,gold)):'')+
      at(...xy(n),k?spot(0,0,paper,7):d(-5,0,8,sea)+d(5,0,8,coral)+d(0,0,5,paper)))+
      panel(190,14,160,'第 '+n+' 帧',fmt(u,1)+' 格')+
      tabs(0,k,['单透镜','反射镜'],94,188,165)+tabs(1,h,labels(245,1),134,188,165)+trackR(245,2,n),
      '帧 '+n+' · 横向偏移约 '+fmt(u,1)+' 格，'+(k?'无透镜色差。':'单透镜有彩边。')+
      (h?'空间无大气扰动。':'地面有大气扰动。')+(g?'叠加已过各帧。':'显示单帧。'),
      '理想反射镜避免透镜色差，但地面观测仍受大气影响。图中位移与色斑大小都是示意。'];
  });
  add(1876,'','拖读点，比较三个观测窗口。点图切换记录形式，先辨横轴的单位。',[C('记录',['曲线','分栏'])],(k,n,h)=>{
    const a=[[7,8,3,9,6,5],[6,5,4,5,6,8],[2,4,8,3,1,5]][k],u=['nm','μm','s'][k],f=j=>[400+50*j,8+j,j][k],
      xy=j=>[26+38*j,125-11*a[j]];
    return [plate()+tap(2,1-h,graph(7,74,228,124/2,6)+
      (h?by(a,(z,j)=>bar(18+38*j,125-11*z,16,11*z,j===n-1?orange:sea)):poly(ary(6,xy),blue,2.5)))+
      by(a,(z,j)=>tap(1,j+1,spot(...xy(j),j===n-1?orange:teal,5)+text(26+38*j,150,f(j),36)))+
      grip(...xy(n-1),1,38)+panel(241,17,112,k===2?'时刻':'波长',f(n-1)+' '+u)+panel(241,82,112,'相对响应',a[n-1]+' 格')+
      tabs(0,k,labels(1876),178),
      label(1876,k)+' · 横轴 '+f(n-1)+' '+u+'，示意响应 '+a[n-1]+' 格。'+(h?'分栏比较各点。':'折线只连接所示数据。'),
      '这里可见光与红外按波长记录，射电通道按时间记录。不能拿不同横轴的峰位直接比较。'];
  });
  add(489,'','点选通信环节，把选中段的介质切换成真空。沿信号线观察哪里能继续传递。',[R('选段进度',0,100,50,'%')],(k,h,v,n)=>{
    const y=k?37:72,can=h===1||!v,paths=[[[20,109],[74,109]],[[80,109],[178,y],[280,109]],[[286,109],[340,109]]];
    return [skyBoard()+by(paths,(z,j)=>tap(1,j,poly(z,j===h?gold:slate,5)+
       text([43,178,316][j],143,['声音','电磁波','声音'][j],66,paper)))+
      tap(0,1-k,k?at(178,y,b(-15,-9,30,18,muted)+b(-47,-12,28,24,blue)+b(19,-12,28,24,blue)+r(6,j=>l(-45+13*j,-10,-45+13*j,10,pale))):
        p('M155 113L178 72L201 113ZM161 101H195','none',sky,3)+d(178,72,6,coral))+
      (v?'':r(17,j=>d(35+j*18,36+((j*27)%65),1.2,muted)))+tag(54,31,k?'卫星通信':'手机通信',99)+tap(2,1-v,tag(306,31,v?'真空':'空气',77,v?berry:blue))+
      by([74,282],x=>b(x-9,92,18,32,pale,4,sea,2)+d(x,118,2,slate))+
      (can?track(paths[h],n/100,orange):at(h?313:46,109,l(-8,-11,8,11,coral,4)+l(-8,11,8,-11,coral,4)))+
      tabs(1,h,['说话','无线','播放'],178,7,198)+rail(3,n,0,100,178,225,107),
      label(489,k)+' · '+label(489,h,1)+'，'+(v?'真空':'空气')+' · 设定 '+n+'%，'+(can?'可传播。':'没有传声介质。'),
      '说话处与播放处由声波传递。无线段由电磁波携带信息，在真空也能传播。只对所选段作介质比较。'];
  });
  // Paired overview and inspection windows. Magnification and artificial
  // colour in these drawings affect the view, never the represented units.
  const nuc=(i,x,y,q=1,c=plum)=>at(x,y,d(0,0,16,lilac,c,2)+
    r(9,j=>e(9*cos(40*j),9*sin(40*j),1.6,2.4,c))+d(2,1,5,c)+d(-4,-7,2.4,paper),q);
  const chl=(x,y,q=1,a=0,shade=false)=>at(x,y,e(0,0,17,9,shade?'#ddd':grass,shade?'#555':pine,1.5)+
      by([-8,0,8],v=>r(4,j=>l(v-2,-3+j*2,v+2,-3+j*2,shade?'#666':pine,1.2)))+e(-6,-5,4,1,paper),q,a);
  const mito=(i,x,y,q=1,a=0)=>at(x,y,e(0,0,21,11,paint(i,'n'),ochre,2)+
      p('M-15 0Q-13 -8 -10 -5T-7 3T-3 2T1 -4T5 2T9 6T13 -3T16 0','none',berry,2),q,a);
  const crop=(i,name,shape,body)=>{
    const key='ki898'+i+'clip'+name;
    return '<defs><clipPath id="'+key+'">'+shape+'</clipPath></defs>'+group(body,'clip-path="url(#'+key+')"');
  };
  const micro=(i,x,y,R,body,q=1,c=navy)=>lens(x,y,R,crop(i,'inset',d(0,0,R-2,paper),at(0,0,body,q)),c);
  const bioPin=(x,y,v,j,active)=>tap(j,v,pin(x,y,v,active?teal:navy));
  const dots=(x,y,w,h,c=slate,n=26)=>r(n,j=>d(x+(37*j%89)*w/89,y+(47*j%79)*h/79,j%3*.3+.5,c));
  for(const i of [981,1369,1398])add(i,'','点引线编号打开局部。调观察窗倍率，隐藏名称，切到灰度后还能凭轮廓和位置辨认吗？',[R('观察窗倍率',1,4,2,'倍',.5)],(v,k,h,q)=>{
    const names=['鞭毛','眼点','细胞核','叶绿体'],t0=v-1,col=k?'#545454':pine,m=k?'#aaa':leaf,w=k?'#eee':lemon,
      body=p('M-51 -16C-37 -43 21 -36 82 0C16 26 -48 45 -67 6Q-73 -8 -51 -16Z',w,col,2)+
        dots(-50,-18,92,34,m)+
        p('M-54 -10C-111 -18 -27 -48 -89 -56','none',col,2.3)+
        by([[-35,12,15],[6,-20,5],[14,13,-8],[39,0,14],[-21,-16,-15]],([x,y,a])=>chl(x,y,.78,a,k))+
        d(-46,-5,6,k?'#555':blood)+e(-53,5,8,6,k?paper:ice,col,1)+
        (k?d(-6,1,12,'#aaa','#555',2)+d(-6,1,5,'#444'):nuc(i,-6,1,.74)),
      pos=[[-69,-42],[-46,-5],[-6,1],[39,0]],pins=[[26,23],[49,145],[118,21],[178,142]],[x,y]=pos[t0];
    return [tissue(i)+b(5,7,194,151,paper,12)+at(103,83,body)+
      by(pos,([u,z],j)=>tap(0,j+1,d(u+103,z+83,11,'transparent')+
          l(u+103,z+83,...pins[j],j===t0?orange:slate,j===t0?2:1.2)+pin(...pins[j],j+1,j===t0?teal:navy)))+
      target(x+103,y+83,12)+tap(3,q<4?q+.5:1,micro(i,277,75,61,at(-x,-y,body),q))+
      text(278,154,h?'编号 '+v:names[t0],129)+tabs(1,k,['图例色','灰度'],178,4,135)+tabs(2,h,['名称','隐藏'],178,141,120)+rail(3,q,1,4,178,279,57),
      '眼虫 · 一个个体。第 '+v+' 条引线'+(h?'，先看轮廓。':'指向'+names[t0]+'。')+label(i,k,1)+' · 局部 '+q+' 倍。',
      '图例色用于区分结构。即使去掉颜色，也能用引线、边界和相对位置复核，局部并未增加个体数。'];
  });
  for(const i of [998,1276,1277])add(i,'','点选图形，拖动它的行进位置。切换膜模型，再放大边界，比较同一形状的去向。',[C('观察层',['表面','切面'])],(k,j,n,h)=>{
    const ok=k?j===0:j!==1,x=30+(ok?22*n:Math.min(j===1?47:50,22*n)),y=45+j*47;
    const mark=(u,v,z)=>at(u,v,z===2?p('M0 -10L-10 8H10Z',gold,ochre,2):d(0,0,z?14:7,z?plum:blue,paper,2));
    const sheet=b(95,23,35,142,k?muted:ice,6)+
      r(3,v=>{
        const open=v===0||!k&&v===2,z=45+47*v;
        return (k?'':r(2,a=>r(6,t0=>at(94+37*a,z+7.5*t0-18,l(0,0,a?-14:14,0,tan,1.6)+d(0,0,3.2,grass,pine,1)))))+
          (open?b(92,z-12,41,24,paper,3)+(k?'':r(2,a=>b(90,z-18+a*30,45,6,teal,3,jade))):'');
      });
    return [tissue(i)+b(6,21,212,145,paper,7)+text(47,19,'甲侧',68)+text(176,19,'乙侧',68)+sheet+
      by([0,1,2],v=>v===j?'':tap(1,v,mark(31,45+47*v,v)))+
      dash(30,y,206,y)+target(112,y,18)+drag(2,mark(x,y,j)+d(x,y,15,'transparent'),22)+
      tap(3,1-h,micro(i,290,79,60,at(-112,-y,sheet+mark(x,y,j)),h?2.3:1.15))+
      text(290,155,ok?'本例开放':'本例阻隔',120)+tabs(0,k,['选择性膜','多孔片'],183,3,158)+rail(2,n,0,8,183,183,153),
      label(i,j,1)+' · '+(ok?n<3?'尚在甲侧。':n<=5?'通过中。':'到达乙侧。':n<3?'接近阻隔。':'停在甲侧。')+'进度 '+n+'/8。'+(h?'细看切面。':'看通路全貌。'),
      k?'多孔片只按示例尺寸筛分。它能借鉴一种功能，但并非天然细胞膜。':'此选择性膜对小圆和三角形开放，大圆受阻。符号只代表三类对象，不能据形状推断真实膜通透性。'];
  });
  add(1029,'','转动半透明细胞，在俯视图找对应的点。点核、线粒体或小泡，再剖去前半部分，看哪些会消失。',[R('切面位置',-30,30,0,'格',5)],(a,k,n,h)=>{
    const points=[[0,-33,7,-35],[1,16,1,65],[1,-63,-42,7],[1,27,45,-31],[2,18,-33,-42],[2,64,20,3],[2,-14,43,54]]
      .map(([z,x,y,v],j)=>({z,j,y,x:x*cos(a)+v*sin(a),w:v*cos(a)-x*sin(a)})).sort((v,u)=>v.w-u.w),
      sel=points.find(q=>q.j===[0,1,4][n]),visible=q=>k!==2||q.w<=h+.0001;
    const icon=z=>z===0?nuc(1029,0,0,1.4):z===1?mito(1029,0,0,.84,-27):d(0,0,13,ice,blue,2)+d(-4,-4,3,paper);
    return [tissue(1029)+at(105,78,tap(1,(k+1)%3,e(0,0,94,68,k===1?paper:paint(1029,'p'),berry,2))+
      by(points,q=>visible(q)?tap(2,q.z,at(q.x,q.y,icon(q.z),.92+q.w/640)):'')+
      (k===0?group(e(0,0,90,64,'#ffcede44'),'pointer-events="none"'):'')+
      (visible(sel)?target(sel.x,sel.y,sel.z===0?24:17):''))+
      at(278,80,d(0,0,66,paper,slate,2)+dash(-62,h*.78,62,h*.78,ochre)+
        by(points,q=>tap(2,q.z,spot(q.x*.78,q.w*.78,visible(q)?[plum,orange,blue][q.z]:muted,q===sel?8:4)))+
        target(sel.x*.78,sel.w*.78,10))+
      text(278,15,'俯视 · 下方为前',150)+grip(342,80+h*.78,3,.78,true)+
      trackR(1029,0,a,177,22,150)+tabs(2,n,labels(1029,2),177,192,163),
      a+'° · '+label(1029,n,2)+'标记位于切面'+(Math.abs(sel.w-h)<.001?'上':sel.w>h?'前':'后')+
      '。'+label(1029,k,1)+' · '+(visible(sel)?'保留':'剖去')+'，参考切面 '+h+' 格。',
      '横线为俯视图中的切面。观察者在下方，剖开时位于横线下方的结构被省略。模型只表达位置，不代表实际大小。'];
  });
  const tissueBlock=(i,x,y,w,h,k=0,n=8)=>at(x,y,b(-w/2,-h/2,w,h,k===1?ivory:k===2?rose:lemon,5,pine,2.5)+
    b(-w/2+3,-h/2+3,w-6,h-6,k===2?rose:paint(i,'c'),4,jade,1)+
    e(w*.08,0,w*.28,h*.27,ice,sea,.8)+nuc(i,-w*.25,h*.05,Math.min(w,h)/96)+
    (k?'':r(n,j=>chl(w*.374*cos(45*j),h*.375*sin(45*j),Math.min(w,h)/124,45*j+90))));
  for(const i of [1021,1283,1319,1600,1638])add(i,'','拖右标线到细胞边界，点标尺换单位。改变显示倍率后重新校准，检查估计值。',[C('辅助',['目测','右缘参考'])],(k,m,a,h,t0)=>{
    const z=1+.5*m,S=[2,7,7][k]*z,L=[80,56,84][k]*z,U=h?' nm':' μm',F=h?1000:1,ref=k?5:10,
      x=23,w=.8*L,u=x+.8*a,read=fmt(F*a/S,2)+U;
    return [tissue(i)+b(6,7,179,149,paper,9)+
      tap(1,(m+1)%3,at(x+w/2,79,k===0?tissueBlock(i,0,0,w,w*.57,1):k===1?
        e(0,0,w*.5,w*.37,paint(i,'a'),berry,1)+e(0,0,w*.29,w*.18,rose,blood,2):
        d(0,0,w*.5,paint(i,'p'),berry,1)+dots(-w*.31,-w*.3,w*.6,w*.6,plum)+r(3,j=>d((j-1)*w*.16,j%2?w*.1:0,w*.123,plum))))+
      tap(4,1-t0,panel(191,10,161,a+' 格',read)+panel(191,73,161,'标尺 '+ref*F+U,ref*S+' 格'))+
      tap(3,1-h,l(207,145,207+.8*ref*S,145,navy,4)+l(207,137,207,153,navy,2)+l(207+.8*ref*S,137,207+.8*ref*S,153,navy,2))+
      l(x,20,x,148,jade,2)+(t0?dash(x+w,15,x+w,149,jade)+arrow(175,138,x+w,138,jade):'')+
      l(u,19,u,149,blood,2)+dash(x,39,u,39)+grip(u,31,2,.8)+tabs(0,k,labels(i),178,6,225)+tabs(3,h,['μm','nm'],178,236,118),
      label(i,k)+' · '+z+' 倍。当前估计 '+read+'，'+(t0?a===L?'标线对齐。':a<L?'还差 '+(L-a)+' 格。':'多了 '+(a-L)+' 格。':'跨度为标尺的 '+fmt(a/(ref*S),2)+' 倍。'),
      '长度等于所量图格数除以本图标尺的图格数，再乘标尺代表的实际长度。1 μm = 1000 nm。'];
  });
  for(const i of [1174,1472])add(i,'','拖左图的两条定位轴，点对照图改变方向。用坐标和到中心的距离检查半周旋转。',[C('参照',['网格','轨迹半径'])],(a,z,k,h)=>{
    const u=k===2?-1:1,v=k?-1:1,q=Math.hypot(a,z);
    const view=(x,s,m,n)=>at(x,84,tap(s?2:3,s?(k+1)%3:1-h,lens(0,0,68,
      (h?d(0,0,8*q,'none',muted,1.5):r(9,j=>l(8*j-32,-41,8*j-32,41,pale,1.3)+l(-41,8*j-32,41,8*j-32,pale,1.3)))+
      dash(-60,0,60,0)+dash(0,-60,0,60)+
      arrow(0,0,8*a*m,-8*z*n,sea)+at(8*a*m,-8*z*n,group(d(0,0,4,blood)+
        p('M9 7V-8H20M9 0H17','none',navy,3),'transform="scale('+m+' '+n+')"')))));
    return [frame()+view(83,0,1,1)+view(275,1,u,v)+grip(83+8*a,149,0,8)+grip(149,84-8*z,1,-8,true)+
      text(179,23,h?'半径':'网格',56)+text(179,147,fmt(q,2),50)+tabs(2,k,labels(i,2),180),
      '原图 ('+a+', '+z+') → '+label(i,k,2)+' ('+a*u+', '+z*v+')。'+(h?'半径':'中心偏移')+' '+fmt(q,2)+' 格。',
      '复合显微镜常见的倒像相当于半周旋转，上下和左右都相反，到中心的距离不变。'];
  });
  for(const i of [1262,1284,1379])add(i,'','点编号观察各部件，试着拨动调焦轮，再改变图型，看哪个部件的位置随之变化。',[R('调焦轮位置',-4,4,1,'格')],(k,a,h,n)=>{
    const x=a?161:115,y=71+n*1.6,z=23+n*1.6,pts=[[x,z],[115,y+13],[64,86],[137,104],[96,146]],
      names=['再次放大','形成放大像','改变清晰度','支持观察对象','稳定仪器'],pins=[[202,21],[199,71],[18,78],[189,119],[25,153]];
    return [tissue(i)+p('M67 141Q22 47 112 55','none',slate,14)+b(47,137,126,17,navy)+
      tap(0,0,l(115,y,x,z,slate,21)+l(x-6,z,x+7,z,navy,16))+
      tap(0,1,b(98,y-5,34,10,navy)+b(107,y+2,16,17,blue,2)+l(113,y+19,113,100,teal,2,'3 3'))+
      tap(0,3,b(70,103,81,9,navy,2)+b(96,98,38,5,sea))+
      tap(0,2,wheel(64,86,n*28,.9))+
      by(pts,([u,v],j)=>tap(0,j,l(u,v,...pins[j],j===k?ochre:slate,j===k?2.4:1)+pin(...pins[j],j+1,j===k?teal:navy)))+
      target(...pts[k],13)+
      tap(2,1-h,lens(287,65,52,dim(r(7,j=>nuc(i,(j%3-1)*21,Math.floor(j/3)*20-13,.55)),1-Math.abs(n)*.17)+
        (n?d(0,0,30+2*Math.abs(n),'#fff5'):''))+
      (h?dash(215,72,237,72)+arrow(215,72,235,72,teal):'')+text(287,143,h?names[k]:'引线 '+(k+1),129))+
      tabs(1,a,['直筒','斜筒'],179,4,137)+rail(3,n,-4,4,179,165,166),
      label(i,k)+' · '+(h?names[k]:'参照第 '+(k+1)+' 条引线')+'。'+label(i,a,1)+'，调焦轮 '+n+' 格，'+(n?'偏离清晰位置。':'轮廓最清楚。'),
      '本模型用镜筒的微小升降表示调焦。调焦改变清晰度，目镜和物镜共同决定总放大倍数。'];
  });
  for(const i of [1075,1338])add(i,'','点取景格，再点观察窗打开单个细胞或进一步查看内部。换到另一部位，核对绿色小体。',[C('标记',['细胞核','绿色小体'],1)],(k,n,h,g)=>{
    const x=39+(n-1)%3*59,y=60+49*Math.floor((n-1)/3),s=j=>tissueBlock(i,0,0,54,44,k),
      body=h===0?r(6,j=>at(((j%3)-1)*39,(Math.floor(j/3)-.5)*33,s(j),.73)+(j===n-1?b((j%3-1)*39-18,(Math.floor(j/3)-.5)*33-16,37,32,'none',3,orange,2):'')):
        h===1?tissueBlock(i,0,0,98,78,k)+(!g?target(-24,4,15):!k?target(37,0,12):''):
        !g?nuc(i,0,0,2.3):k?tissueBlock(i,0,0,117,104,k):chl(0,0,2.6,-20);
    return [tissue(i)+tap(0,(k+1)%3,tag(96,18,label(i,k),175))+
      r(6,j=>tap(1,j+1,at(39+(j%3)*59,60+49*Math.floor(j/3),s(j))))+
      b(x-28,y-23,56,46,'none',5,orange,3)+dash(x+29,y,212,88,orange)+
      tap(2,(h+1)%3,micro(i,278,80,69,body))+
      text(97,153,'第 '+n+' 个 · '+(g?k?'未画绿色小体':'8 个绿色小体':'1 个核'),188)+
      tabs(2,h,['组织','细胞','内部'],179,5,180)+tabs(3,g,['核','绿色小体'],179,188,167),
      label(i,k)+'，第 '+n+' 个细胞。'+label(i,h,2)+' · '+(g?k?'此处未画叶绿体。':'叶绿体捕获光能。':'细胞核含遗传物质。'),
      '几个叶绿体可以同属一个细胞。比较观察图时要注明器官和取景部位，不能用非绿色部位推断整株植物。'];
  });
  const stalk=(i,x,y,w,h,k,q=1)=>at(x,y,
      k===1?b(-w/2,-h/2,w,h,grass,6,pine)+e(0,0,w*.28,h*.29,ice,sea,1)+
        r(6,z=>chl((z%2?1:-1)*w*.33,h*(Math.floor(z/2)-1)*.29,w/67,85)):
      k===2?e(0,0,w*.46,h*.41,lemon,pine,1.4)+r(4,z=>chl(w*.3*cos(z*90),h*.26*sin(z*90),w/88,z*90+90)):
        b(-w/2,-h/2,w,h,ivory,5,jade,1)+e(0,0,w*.34,h*.37,ice,sea,1),q)+nuc(i,x,y,Math.min(h,w)/106*q);
  for(const i of [1323,1345])add(i,'','拉开叶片四层，逐层点选。点圆窗对照细胞和整片叶，观察间隙与绿色小体。',[C('突出',['排布','间隙'])],(k,a,h,g)=>{
    const Y=[22,56,95,125].map((y,j)=>y+a*j),ht=[19,46,30,19],desc=['紧贴的保护层','排列紧密，绿色小体较多','细胞疏松，间隙较多','保护层，可见气孔'],
      row=v=>b(-89,-ht[v]/2,178,ht[v],g?sky:paper,3)+
        r([6,9,5,6][v],j=>stalk(i,-74+j*[29.6,19.3,37,29.6][v],v===2?3*sin(j*130):0,[29.6,19,30,29.6][v],ht[v],v))+
        (g&&v===2?by([-55,-18,18,55],z=>d(z,1,4,blue,paper,1)):'')+(v===3?e(0,0,9,9,grass,pine)+d(0,0,4,navy):'');
    return [tissue(i)+by(Y,(y,j)=>tap(0,j,at(100,y,row(j)+(j===k?b(-91,-ht[j]/2-2,182,ht[j]+4,'none',3,ochre,2):''))))+
      dash(191,Y[k],212,80,ochre)+
      tap(2,(h+1)%3,micro(i,278,76,64,h===0?at(0,0,row(k),1.67):h===1?stalk(i,0,0,k===1?50:92,k===1?96:53,k):
        p('M-44 37Q-69 -39 47 -44Q56 42 -44 37Z',k>1?grass:leaf,pine,2)+l(-48,42,42,-40,lemon,3)+
        r(5,z=>at(z*13-30,27-z*12,l(0,0,-3,-23,lemon,2)+l(0,0,22,3,lemon,2)))+target(17,-6,13)))+
      text(276,155,label(i,k),142)+trackR(i,1,a,180,23,122)+tabs(2,h,['组织','细胞','整叶'],180,165,190),
      label(i,k)+' · '+desc[k]+'。'+label(i,h,2)+'，示意层间距 '+a+' 格，'+(g?'蓝底突出间隙。':'比较排列。'),
      '叶片正面和背面的深浅可与栅栏组织、海绵组织的细胞排列和叶绿体分布联系。拉开的层不是天然缝隙。'];
  });
  for(const i of [1335,1339,1388,1614])add(i,'','点纤毛、口沟与食物泡、伸缩泡或核，打开局部窗。拖连续快照，看运动和内部结构如何同时改变。',[R('局部倍率',1,3,2,'倍',.5)],(k,n,h,q)=>{
    const f=[[22,79],[23,63],[21,49],[19,34],[16,25],[10,16],[2,11],[-16,13],[-33,8],[-52,11],[-47,26],[-23,26],[-6,27]][n],
      positions=[[0,-37],f,[-43,-6],[9,-13]],x=102+n*1.35,y=65,w=(n%6)*1.6+4,
      icon=p('M-80 9C-85 -39 -16 -47 42 -31C95 -24 84 16 43 30Q24 36 13 45Q-55 54 -80 9Z',paint(i,'c'),jade,2)+
        dots(-47,-16,104,38,teal,31)+r(49,j=>{
          const a=j*360/49;return at(80*cos(a),40*sin(a)+4,l(-6,0,6,sin(60*n-17*j)*6,jade,1.4),1,a);
        })+p('M33 35Q10 44 1 12Q12 11 21 19Q25 28 33 35Z',ice,blue,1.5)+
        at(-43,-6,r(8,j=>at(0,0,p('M0 -3L-2 -16L2 -6Z',ice,blue,.9),1,j*45))+d(0,0,w,ice,blue,1.5))+
        e(9,-13,20,13,plum,navy,1)+d(25,4,5,lilac,plum)+
        (n>=6?d(...f,9,sky,teal,1.5):'')+d(...f,4.5,tan,ochre,1.3),
      [u,v]=positions[k];
    return [tissue(i)+b(7,8,198,150,paper,8)+at(x,y,icon+
        by(positions,([xx,yy],j)=>tap(0,j,d(xx,yy,15,'transparent')))+target(u,v,13))+
      tap(2,1-h,micro(i,282,73,60,h?at(-u,-v,icon):icon,h?q:.66))+(h?'':d(282,73,58/q,'none',ochre,1.5))+
      text(282,154,label(i,k),138)+tabs(0,k,['纤毛','摄食','伸缩泡','核'],179,3,181)+trackR(i,1,n,179,203,132),
      label(i,k)+' · 快照 '+n+'/12，'+(h?'局部':'完整')+'，局部倍率 '+q+'。'+
        ['体表细小突起在摆动。',n<6?'颗粒接近口沟。':'颗粒被食物泡包围。',n%6?'星状结构中心逐渐扩大。':'星状结构中心缩小。','核在细胞内部。'][k],
      '一个草履虫就是一个细胞。纤毛参与运动和摄食，食物泡与消化有关，伸缩泡调节水分，核调控细胞活动。'];
  });
  const pore=(x,y,q,n)=>at(x,y,r(2,j=>group(
      p('M0 -22C-25 -22 -29 23 0 22Q'+(-3.3*n)+' 0 0 -22Z',grass,pine,1.5)+
      by([-12,0,12],v=>chl(v?-9:-15,v,.29,v?0:90)),'transform="scale('+(j?-1:1)+' 1)"'))+
      (n?e(0,0,1.3*n,15,sky,blue,.8):l(0,-16,0,16,pine,1.6)),q);
  add(1322,'','拖动开度，点左图改变计数区，右窗跟随观察一对保卫细胞。先统一面积再数。',[C('计数对象',['气孔','保卫细胞'])],(n,k,j,h)=>{
    const count=4-j,t0=k===0?1:k===1?count:count*2;
    return [tissue(1322)+tap(1,(k+1)%3,k===0?pore(106,79,2.8,n):r(2,z=>at(9+100*z,22,
      b(0,0,96,98,k===2||z===0?paper:pale,8,teal,2)+dim(r(count,v=>pore(25+v%2*46,25+Math.floor(v/2)*48,.87,n)),z&&k===1?.22:1)))+
      text(105,150,k?k===1?'计左边一个单位':'共两个单位':'单个气孔',174))+
      tap(3,1-h,lens(280,69,54,pore(0,0,1.88,n)+(h?spot(-25,0,gold)+spot(25,0,gold):target(0,0,11)))+
      text(280,149,(h?'保卫细胞 ':'气孔 ')+t0*(1+h)+' 个',145))+
      trackR(1322,0,n,178,22,99)+tabs(1,k,['单个','等面积','扩大'],178,144,211),
      label(1322,j,2)+' · 开度 '+n+'。'+t0+' 个气孔对应 '+2*t0+' 个保卫细胞。'+(h?'按细胞数。':'按孔数。')+
        (k?'每单位面积 '+count+' 个气孔。':'单个观察不推算密度。'),
      '开度改变时数量不变。在同面积内按完整的气孔计数，每对保卫细胞之间有一个孔。'];
  });

  for(const i of [1214,1517])add(i,'','沿下方阶段拖动，点染色体核对着丝粒。选中一对标记，观察分离前后的去向。',[C('追踪',['全部','第一对'])],(n,v,h,k)=>{
    const stage=['复制前','复制后','姐妹染色单体分离','两个子细胞'][n-1],z=n===3?2*v:v,
      members=x=>r(v,j=>at(x+(j%2?17:-17),89+29*(Math.floor(j/2)-v/4+.5),
        tap(2,1-h,dim(l(-4,-10,4,10,j%2?plum:blue,5)+(n===2?l(4,-10,-4,10,j%2?plum:blue,5):'')+
          d(0,0,h?5:2.2,h?gold:paper,navy,1.4),k&&j>1?.19:1))))+
        (k?b(x-33,89+29*(.5-v/4)-13,66,26,'none',6,ochre,1.4):'');
    return [tissue(i)+tap(3,1-k,n<3?e(113,89,85,58,paint(i,'c'),teal,2):n===3?
      e(113,89,105,58,paint(i,'c'),teal,2)+arrow(108,89,96,89)+arrow(118,89,130,89):
      e(61,89,50,58,paint(i,'c'),teal,2)+e(165,89,50,58,paint(i,'c'),teal,2))+
      (n<3?members(113):members(61)+members(165))+text(113,22,stage,212)+
      panel(227,19,126,'每个细胞',z+' 条')+
      panel(227,88,126,'模型总数',z*(1+(n===4?1:0))+' 条')+
      tabs(0,n-1,['复制前','复制后','分离','分裂后'],177,3,252,1)+trackR(i,1,v,177,275,61),
      stage+' · '+(n===4?2:1)+' 个细胞，每个 '+z+' 条。'+label(i,h,2)+' · '+(k?'跟踪第一对。':'显示全部。'),
      '普通体细胞分裂。染色体数按着丝粒计，颜色只示来源。X 形是两条姐妹染色单体连成的一条染色体，分离后各算一条。'];
  });
  add(1318,'','拖阶段，点组织切换核的标记。比较数量、大小、形态或新旧标记，哪些变化能支持细胞分裂？',[C('视图',['当前','对照起点'])],(k,n,h,g)=>{
    const N=k===0?2**n:8;
    const batch=(v,m)=>r(v,j=>{
      const w=Math.min(4,v),r0=Math.ceil(v/w),x=((j%w)-(w-1)/2)*42,y=(Math.floor(j/w)-(r0-1)/2)*34,a=k===1?.5+m*.12:1,active=j<m*2;
      return at(x,y,(k===2&&active?e(0,0,19,8,grass,pine,1.4):b(-20,-16,40,32,k===3&&active?sand:mint,4,pine,1.4))+
        nuc(1318,0,0,.37)+(h?target(0,0,8):''),a);
    });
    return [tissue(1318)+tap(2,1-h,at(101,82,batch(N,n)))+
      tap(3,1-g,g?at(274,82,batch(k?8:1,0),.79):
        panel(198,20,152,'模型计数',N+' 个细胞')+panel(198,86,152,'阶段 '+n,label(1318,k)))+
      (g?text(271,134,'起点 '+(k?8:1)+' 个',139):'')+
      tabs(0,k,['分裂','长大','分化','更新'],178,4,219)+trackR(1318,1,n,178,242,95),
      label(1318,k)+' · 第 '+n+' 阶段，'+N+' 个。'+(h?'标记核。':'看细胞。')+
        (g?'已对照起点。':'当前模型。')+['每轮数量加倍。','数量不变，体积增大。','形态发生变化。','黄色表示替代旧细胞的新细胞。'][k],
      '分生组织保持分裂能力。这里只分开比较不同变化，组织更新也可能包含细胞分裂和分化。'];
  });
  add(1550,'','点图中各阶段，更改图像显示大小。遮住内部边界，再检查能不能只凭外形数细胞。',[C('对照',['首轮之前','上一步'])],(n,k,h,g)=>{
    const diagram=(z,x,y,q)=>at(x,y,d(0,0,50,paint(1550,'p'),berry,2)+
      (h?'':r(2**z,j=>at(0,0,(z?l(0,0,50,0,ivory,2.4):'')+
        nuc(1550,z?31*cos(180/(2**z)):0,z?31*sin(180/(2**z)):0,.49),1,j*360/(2**z)))),q),
      j=g?Math.max(0,n-1):0;
    return [tissue(1550)+tap(1,1-k,diagram(n,96,75,k?1.21:.78))+
      tap(3,1-g,diagram(j,267,75,.76))+
      text(96,154,'第 '+n+' 轮 · '+(h?'隐藏边界':2**n+' 个'),162)+text(267,154,'对照第 '+j+' 轮',146)+
      tabs(0,n,['0','1','2','3'],178,3,188)+tabs(2,h,['描边','整体'],178,197,157),
      '第 '+n+' 轮 · '+(k?'大图。':'小图。')+(h?'只看整体，不能据外周数出内部细胞。':'本图 '+2**n+' 个，对照 '+2**j+' 个。')+(g?'回看上一步。':'对照起点。'),
      '早期分裂的等分示意，细胞数量每轮翻倍，外轮廓和图像显示大小不等于细胞数量。'];
  });
  add(1441,'','点视野里的终点，切换图文层，再平移。图注的位置是否和细胞结构一起改变？',[R('观察窗倍率',1,3,2,'倍',.5)],(n,k,h,q)=>{
    const points=[[64,77],[106,63],[148,76],[162,97],[205,69]],desc=['细胞核','细胞边界附近','细胞核','细胞质','细胞质'],
      [u,v]=points[n],off=-28*h,
      body=r(3,j=>at(65+81*j,76,
        p('M-44 -16L-27 -34L15 -38L42 -12L28 31L-12 40L-37 19Z',k===1?paper:paint(1441,'p'),k===0?rose:berry,1.8)+
        (k===1?d(0,0,10,'none',plum,2):dots(-23,-20,44,43,blood)+nuc(1441,0,0,.67))));
    return [tissue(1441)+b(6,7,222,151,paper)+crop(1441,'area',b(6,7,222,151,paper),at(off,0,body))+
      by(points,([x,y],j)=>tap(0,j,d(x+off,y,11,'transparent')))+target(u+off,v,12)+
      (k===2?l(140,23,u+off,v,slate,1.4)+pin(140,23,'A')+tag(119,137,desc[n],130):'')+
      tap(1,(k+1)%3,micro(1441,293,71,55,at(-u,-v,body),q))+
      text(292,151,'终点 '+(n+1),100)+trackR(1441,0,n,178,22,141)+tabs(2,h,['原位','平移'],178,181,173),
      '终点 '+(n+1)+' · '+desc[n]+'。'+label(1441,k,1)+'，'+label(1441,h,2)+'，局部 '+q+' 倍。','A 是固定的读图标记，核和细胞质随视野平移。这里描出的边界不表示实际厚度。'];
  });
  add(1501,'','点形状词，切换核与边界。拖动细节等级，观察局部纹理能否改变外轮廓的判断。',[C('观察窗',['内部','边缘'])],(k,h,n,j)=>{
    const forms=['M-76 -16L-21 -44L66 -27L84 26L22 49L-56 31Z','M-87 6Q-27 -43 84 -8Q-9 40 -87 6Z',
        'M-24 -5Q-31 -12 -58 -40L-27 -20L-21 -48L-13 -21Q11 -23 24 -8L83 -18L31 0L69 22L24 9Q12 18 -6 23L-28 44L-18 17L-69 29Z'],
      c=h===2?blood:berry,xx=[66,52,49,37][k],yy=[-27,-6,-8,-20][k],
      body=(k===3?d(0,0,45,paint(1501,'p'),c,h===2?4:2):p(forms[k],paint(1501,'p'),c,h===2?4:2))+
        dots(-23,-9,43,17,plum,8*n)+(k===3?r(3,j=>nuc(1501,-14+14*j,j===1?8:-4,.71)):nuc(1501,0,0,k===1?.6:.9));
    return [tissue(1501)+tap(1,(h+1)%3,at(102,80,body+
        (h===1?target(0,0,20):h===2?target(xx,yy,15):'')))+
      tap(3,1-j,micro(1501,276,72,62,at(j?-xx:0,j?-yy:0,body),n*.6+1.1))+
      text(274,155,label(1501,k),129)+tabs(0,k,['扁平','梭形','突起','近球形'],178,5,232)+trackR(1501,2,n,178,259,80),
      label(1501,k)+' · '+label(1501,h,1)+'，细节 '+n+' 级，'+(j?'边缘':'内部')+'。'+
        ['示例细胞轮廓宽而扁。','两端渐细，长轴明显。','胞体伸出突起。','本例画出分叶的核。'][k],
      '观察整条轮廓与内部结构。这里的画幅不同，不能按屏幕大小比较实际大小，也不能用一种形状代替该类所有细胞。'];
  });
  for(const i of [1007,1008,1644])add(i,'','拖褶高和褶数，点折面展开。把高度降到零，再沿斜边对照平面。',[...(i===1644?[C('比较',['局部','展开'])]:[]),C('辅助',['指示线','斜边'])],(n,h,k,g)=>{
    const a=12/n,z=Math.hypot(a,h),w=2*n*z,x=19+150/n,y=113-12.5*h;
    return [tissue(i)+tap(2,1-k,b(8,10,344,134,paper,9)+b(19,114,300,21,rose,2)+
      r(n,j=>at(19+300*j/n,113,p('M0 0L'+(150/n)+' '+(-h*12.5)+'L'+(300/n)+' 0',rose,blood,2)+
        (k?'':r(8,u=>at(300/n*(u+.5)/8,-h*12.5*(1-Math.abs((u+.5)/4-1)),e(0,-3,1.7,5,sand,ochre,1))))))+
      (g?l(19,113,x,y,teal,4)+dash(x,y,x,113,slate)+l(19,113,x,113,blue,2):ruler(19,124,300,n*2,2))+
      (k?bar(19,19,300*24/100,9,sea)+bar(19,32,300*w/100,9,teal):'')+
      text(181,155,g?'半底 '+fmt(a,2)+' · 斜边 '+fmt(z,2):'展开 '+fmt(w,2)+' · 平面 24',298))+
      grip(x,y,1,-12.5,true)+trackR(i,0,n,180,22,125)+tabs(3,g,['指示线','斜边'],180,169,184),
      n+' 褶，高 '+h+' 格。'+(k?'展开':'折面')+'面积约 '+fmt(w,2)+' 平方格，是平面的 '+fmt(w/24,2)+' 倍。'+(g?'突出半个褶。':'宽度固定。'),
      '取底长 24 格、带宽 1 格。每个褶的两边等长，斜边长由半底与高度算出。绒毛只提示实际结构，不另计入折带面积。'];
  });
  const sprig=(x,y,w,q)=>at(x,y,p('M0 0Q-3 -41 51 -48Q49 -1 0 0Z',grass,pine,2)+
    l(0,0,41,-38,pine,1.8)+r(3,j=>at(9+10*j,-9-9*j,l(0,0,-2,-11,pine,1.3)+l(0,0,12,3,pine,1.3))),w,q);
  for(const i of [1317,1337,1632])add(i,'','拖动路径标记，点茎切换横切和纵切。沿颜色找同一条通道，点节点快速跳转。',[C('定位',['整束','目标通道'])],(k,h,n,g)=>{
    const ns=k?['成熟叶','韧皮部','贮藏根']:['根吸收','木质部','叶片'],j=n<3?0:n<8?1:2,c=k?orange:blue,z=k?1-n/10:n/10,
      route=k?[[110,141],[98,106],[98,49],[140,25]]:[[50,141],[88,106],[88,53],[52,24]],
      section=d(0,0,56,grass,pine,2)+d(0,0,49,lemon,pine)+d(0,0,19,ivory,tan)+r(10,v=>at(0,0,
        e(0,-31,8,9,!k||!g?sea:muted)+d(0,-44,5,k||!g?orange:muted),1,36*v))+target(0,k?-44:-31,10),
      long=b(-42,-52,84,104,lemon,8,pine)+r(4,v=>at(-31+21*v,0,
          b(-9,-48,18,96,k===(v>=2?1:0)||!g?v>=2?sand:ice:muted,5,slate)+r(5,a=>l(-8,-34+a*17,8,-34+a*17,v>=2?ochre:blue,1.6,v>=2?'2 3':''))))+
        arrow(k?31:-31,k?-39:39,k?31:-31,k?39:-39,c,3)+spot(k?31:-31,40-80*z,gold,6);
    return [tissue(i)+b(5,107,171,48,sand,5)+
      tap(0,1-k,sprig(95,58,.94,10)+group(sprig(-87,58,.93,6),'transform="scale(-1 1)"')+
        p('M89 105Q60 118 48 142M91 105L79 145M95 106L151 145','none',ochre,3)+at(108,131,e(0,0,11,22,tan,ochre),1,-25))+
      tap(1,(h+1)%3,b(81,48,24,62,grass)+poly(route,c,4)+track(route,z,gold)+
        (h?target(93,79,15):''))+
      tap(3,1-g,at(264,72,h===1?section:h===2?long:by(ns,(s,j0)=>tap(2,[0,5,10][j0],tag(0,40*j0-41,s,127,j===j0?c:navy)))))+
      (g?l(223,137,307,137,c,3):'')+text(264,154,ns[j],155)+
      trackR(i,2,n,179,22,131)+tabs(1,h,['整株','横切','纵切'],179,175,179),
      ns.join(' → ')+'，第 '+n+' 格在'+ns[j]+'。'+label(i,h,1)+' · '+(g?'定位单条。':'比较整束。'),
      '示例用导管等结构将水和无机盐运往叶片，用韧皮部把有机物运向贮藏根。有机物运输方向取决于制造、利用和储存的位置。'];
  });
  const epithelium=(i,x,y,n=10,w=16,h=24)=>at(x,y,r(n,j=>at(w*j,0,b(.6,0,w-1.2,h,paint(i,'p'),3,berry,1)+
    e(w/2,.67*h,w*.23,.19*h,plum)+r(4,v=>l(2+v*w/4,0,v*w/4,-8,slate,1.2)))));
  add(1463,'','点图改变切面方向，依次选从管腔向外的三层结构，打开右侧局部窗核对。',[R('局部倍率',1,3,2,'倍',.5)],(k,n,h,q)=>{
    const names=['纤毛侧','上皮','深层组织'],section=b(-80,-70,160,65,ice)+epithelium(1463,-80,0)+b(-80,25,160,43,sand)+dots(-79,28,158,36),
      cut=d(0,0,68,sand,ochre)+d(0,0,53,rose,berry)+d(0,0,37,ice,blue)+r(32,j=>at(0,0,l(0,-37,0,-30,jade,1.6)+e(0,-46,3,5,plum),1,j*11.25)),
      body=k?section+(k===1?group(epithelium(1463,-80,0)+b(-80,25,160,43,sand),'transform="translate(0,-42) scale(1 -1)"'):''):cut,
      y=k?[0,-4,14,39][n]:-[0,35,45,61][n],off=k===1?95:83;
    return [tissue(1463)+at(100,off,tap(0,(k+1)%3,crop(1463,'outer',b(-86,-off+8,172,145,paper),body))+target(0,y,13))+
      tap(2,1-h,micro(1463,275,75,65,at(0,-y,body),q)+(h?'':arrow(240,136,261,108,teal)))+
      text(276,155,h?'第 '+n+' 层':names[n-1],136)+tabs(0,k,['横切','纵切','局部'],178,4,195)+trackR(1463,1,n,178,224,108),
      label(1463,k)+' · '+(h?'第 '+n+' 层':names[n-1])+'，局部 '+q+' 倍。',
      '气管图中浅蓝色区域是管腔。纤毛朝向管腔，上皮在内侧，横切的内圈对应纵切的两条内边。'];
  });
  add(1560,'','点右侧断面沿内腔向外探查。拉开各层，点左图从整体进入选区观察。',[C('左窗',['胃','局部'])],(n,a,h,q)=>{
    const ys=[34,60,86,112].map((u,j)=>u+j*a),names=['上皮','结缔组织','肌组织','外层轮廓'],i=1560,
      each=j=>j===0?r(9,v=>at(18*v+9,0,b(-8,-11,17,22,paint(i,'p'),5,berry)+e(0,4,4,5,plum))):
        j===1?b(0,-11,162,22,sand)+r(5,w=>p('M0 '+(w*4-9)+'Q80 '+(9-w*4)+' 162 '+(w*4-7),'none',w%2?blue:blood,1.3)):
        j===2?r(8,v=>at(v%4*39+21,v<4?-6:6,e(0,0,20,6,paint(i,'p'),berry)+e(0,0,4,2,plum))):
        b(0,-6,162,12,ivory,5,berry,1.5);
    return [tissue(i)+tap(3,1-q,q?micro(i,86,80,64,at(-81,0,each(n-1)),2.5):at(89,89,
      p('M-22 -78V-26Q-22 5 -3 5C2 -73 78 -61 65 4C56 59 1 72 -35 39Q-43 31 -64 54L-78 38Q-56 9 -38 23Q-43 8 -43 -78Z',paint(i,'p'),blood,2)+
      p('M-32 -72V-12C-32 49 39 33 43 -13','none',rose,6)+target(22,35,14)))+
      l(128,122,181,ys[n-1],slate,1.6)+text(260,18,'内腔',132)+by(ys,(y,j)=>tap(0,j+1,at(181,y,each(j)+
        (n===j+1?b(-3,-13,168,26,'none',5,ochre,2):''))))+
      tabs(2,h,['显示','隐藏'],178,4,105)+text(160,184,h?'第 '+n+' 层':names[n-1],91)+trackR(i,1,a,177,228,105),
      (q?'局部':'胃')+' · 从内向外第 '+n+' 层，'+(h?'隐去名称。':names[n-1]+'。')+'间距 '+a+' 格。', '胃壁由多种组织构成。此图简化层次，上皮只是黏膜的一部分。层间距只为便于观察，不代表实际厚度。'];
  });
  for(const i of [1635,1640,1645,2167])add(i,'','点任一血管定位，再沿下方标尺追踪一圈。打开含氧层，比较经过心腔与交换区的差别。',[C('右窗',['下一站','通路'])],(a,n,k,h)=>{
    const names=['右心房','右心室','肺动脉','肺毛细血管','肺静脉','左心房','左心室','主动脉','全身动脉','组织毛细血管','全身静脉','腔静脉'],
      s=[0,1,4,6][a],v=(s+n)%12,next=(v+1)%12,lung=v>=1&&v<=4,
      high=j=>j>=3&&j<9,col=j=>k?(high(j)?blood:blue):(j>=1&&j<5?teal:plum),
      xy=[[81,67],[81,100],[31,47],[114,18],[188,42],[140,67],[140,100],[187,118],[190,150],[115,150],[25,150],[25,83]],
      paths=[[],[[45,100],[31,80]],[[31,18]],[[188,18]],[[188,67]],[],[[162,118]],[],[],[],[],[[55,67]]],
      edge=j=>[xy[j],...paths[j],xy[(j+1)%12]],desc=v===3?'在肺部升高':v===9?'在组织处降低':high(v)?'含氧较多':'含氧较少';
    return [tissue(i)+lungs(114,34,i,.52)+
      p('M111 57C91 28 52 52 58 80Q64 112 113 132Q162 105 162 72C162 48 128 39 111 57Z',rose,berry,1.3)+
      r(12,j=>poly(edge(j),col(j),j===v?5:2.4))+(k?by([3,9],j=>at(...xy[j],e(0,0,22,8,'none',col(j),2))):'')+
      by([0,1,5,6],j=>at(...xy[j],b(-18,-13,36,26,j<2?ice:rose,9,slate)+
        text(0,5,names[j][0]+names[j][2],30,navy,12)))+
      by(xy,([x,y],j)=>tap(1,(j-s+12)%12,
        ([0,1,5,6].includes(j)?d(x,y,16,'transparent'):spot(x,y,j===s?gold:col(j),6))+
        (j===v?target(x,y,15):'')))+track(edge(v),.5,gold)+
      tap(2,1-k,panel(216,10,137,k?desc:'前行 '+n+' 站',names[v],col(v)))+
      tap(3,1-h,panel(216,74,137,h?'下一段归属':'下一站',h?v===0||v===5?'房到室':lung?'肺循环':'体循环':names[next])+
        (h?arcDots(286,102,50,25,155,col(v),3):arrow(265,140,305,140,col(v),3)))+
      tabs(0,a,['右房','右室','肺静脉','左室'],181,4,197)+trackR(i,1,n,181,219,118),
      names[s]+'出发，'+n+' 站到'+names[v]+'。'+(h?(v===0||v===5?'从心房到心室。':lung?'沿肺循环。':'沿体循环。'):'再到'+names[next]+'。')+
      (k?desc+'。':'金点标示后续方向。'),
      '肺循环从右心室到左心房，体循环从左心室到右心房。含氧变化主要发生在肺和组织的交换区。节点只表示顺序。'];
  });
  add(1636,'','拖原尿和重吸收的份数，点总量图展开两条去向。试着设成重吸收超过原尿，检查是否成立。',[C('视图',['去向','水量格'])],(n,a,k)=>{
    const rem=n-a,ok=rem>=0;
    return [tissue(1636)+tap(2,1-k,k?r(20,j=>at(26+j%10*34,53+Math.floor(j/10)*40,
      b(-14,-15,28,31,j<n?j<a?rose:sky:paper,6,j<n?navy:muted,1.2)+
      (j>=n&&j<a?l(-7,-8,7,8,blood,3)+l(-7,8,7,-8,blood,3):''))):
      b(21,39,116,51,ice,12,blue,2)+dots(24,43,108,39,blue,n)+
      arrow(144,60,217,39,blood,a*.41)+arrow(144,72,217,98,ok?blue:slate,Math.max(.8,rem))+
      capillary(224,25,118,24)+(ok?b(224,88,118,21,sky)+dots(230,90,106,17,blue,rem):tag(284,100,'超出总量',123,berry)))+
      text(65,146,'原尿 '+n,99)+text(180,146,'回血 '+a,99,blood)+text(292,146,ok?'排出 '+rem:'不成立',96,ok?blue:berry)+
      twin(1636,n,a),
      (k?'水量格':'去向')+' · 原尿 '+n+' 份，重吸收 '+a+' 份。'+(ok?'随尿排出 '+rem+' 份。':'超出 '+(-rem)+' 份，条件不成立。'),
      '假设同一时段的简化水量账目。原尿中的水量等于重吸收与排出之和。份数不用作生理判断。'];
  });
  for(const i of [1637,1639])add(i,'','点图层选择流动或交换。拖标记对照两条血流与交换界面，注意跨壁转移的对象。',[C('标注',['方向','放大观察'])],(k,n,h)=>{
    const placenta=i===1639,flow=placenta?k===2:k===0,reverse=placenta&&k===1,
      a=flow?[24,120]:[114,reverse?120:42],z=flow?[214,120]:[114,reverse?42:120],
      u=a[0]+(z[0]-a[0])*n/10,v=a[1]+(z[1]-a[1])*n/10,art=
      (placenta?capillary(15,25,204,37):e(114,40,97,30,ice,sea,2)+dots(48,24,135,32,blue))+
      capillary(15,103,206,33,rose)+l(16,82,224,82,slate,1.8,'4 4')+
      arrow(...a,...z,flow?blue:ochre,3)+spot(u,v,gold,7);
    return [tissue(i)+art+drag(1,d(u,v,17,'transparent'),flow?19:reverse?-7.8:7.8,!flow)+
      tap(2,1-h,h?micro(i,290,83,57,at(-u,-v,art),1.65):
        panel(232,12,121,'上层',placenta?'母体一侧':'肺泡')+panel(232,91,121,'下层',placenta?'胎儿一侧':'血液'))+
      text(121,156,flow?'沿通道':'跨越交换界面',213)+
      tabs(0,k,placenta?['氧和营养','废物','脐带血流']:['流动','交换'],180,3,208)+trackR(i,1,n,180,229,106),
      (h?'放大局部。':'核对方向。')+'第 '+n+' 格。'+(flow?placenta?'脐带内血流连接胎儿和胎盘。':'血液沿管内移动。':
        reverse?'代谢废物可从胎儿一侧转移至母体一侧。':placenta?'氧和营养物质可由母体一侧转移。':'示意氧从肺泡向血液转移。'),
      placenta?'正常情况下母体和胎儿的血液分开流动，血管内的血流与胎盘处物质转移要分别标注。':'沿管道的血流和跨壁的物质交换是不同过程，箭头不表示真实距离和速率。'];
  });
  add(1631,'','转动拟定的对称轴，点图叠加镜像。检查眼点、头尾和触手是否一起重合。',[C('检验',['原形','叠加镜像'])],(k,a,h)=>{
    const body=k?p('M0 61Q-24 33 -21 -34L-27 -55Q-15 -52 0 -60Q15 -52 27 -55L21 -34Q24 33 0 61Z',sand,ochre,2)+
      r(2,j=>d(j?-11:11,-39,5,navy)+d(j?-12:12,-40,2,paper))+e(0,5,7,19,ivory,tan):
      r(6,j=>at(0,0,p('M-7 -13Q-6 -63 0 -60Q6 -63 7 -13Z',grass,pine,2),1,60*j))+
        d(0,0,23,paint(1631,'c'),pine,2)+d(0,0,8,lemon,pine,2),yes=!k||a===0;
    return [tissue(1631)+at(104,83,tap(2,1-h,d(0,0,74,paper,muted,2)+body+
      (h?dim(at(0,0,group(body,'transform="scale(-1 1)"'),1,2*a),.51)+arcDots(0,0,69,-90,-90+2*a,orange,2):''))+
      at(0,0,l(0,-72,0,72,blood,2,'6 4'),1,a))+
      panel(197,21,154,'候选切面',a+'°')+tap(2,1-h,tag(273,114,h?yes?'轮廓重合':'轮廓不同':'叠加镜像',145))+
      tabs(0,k,labels(1631),178,5,187)+trackR(1631,1,a,178,214,118),
      label(1631,k)+' · '+a+'°。'+(h?'按镜像复核。':'看原来轮廓。')+(yes?'两侧匹配。':'位置不匹配。'),
      '俯视示意取六条等距触手，每隔 30° 选一个过中心切面。水螅示意图有多条对称轴，涡虫只有一条纵向对称轴。'];
  });
  const morph=(k,v,i)=>{
    if(v===0)return r(5,j=>at((j%3-1)*20+(j>2?10:0),j>2?11:-10,d(0,0,10,ivory,tan)+d(-2,-3,4,k===2?slate:sand)));
    if(k===2)return (v===3?'':p(v===1?'M-10 -7Q-41 -19 -66 11Q-35 2 -10 9Z':'M-11 -9Q-27 -14 -40 7L-11 8Z',grass,pine))+
      (v>1?by([-1,1],s=>poly([[-3,0],[-28,22*s],[-45,4*s],[-61,12*s]],pine,6)):'')+
      e(3,0,27,v===3?21:16,paint(i,'c'),pine,2)+r(2,j=>d(21,j?-9:9,4,navy));
    if(k===1)return at(0,0,by([-1,1],s=>poly([[-7,0],[-33,24*s],[-44,11*s]],pine,5))+
      e(0,0,39,12,grass,pine,2)+(v===3?e(-13,0,32,7,ice,jade,2):'')+d(32,0,11,grass,pine)+
      d(36,-2,4,navy)+l(34,-6,50,-18,pine,2),.4+v*.22);
    if(v===2)return e(0,0,34,18,sand,ochre,2)+r(6,j=>e(j*8-20,0,3,13,tan));
    if(v===1)return r(7,j=>d(-40+13*j,7*sin(50*j),10,j===6?tan:ivory,ochre,1.5));
    return r(2,j=>e(-6,j?-19:19,33,16,ivory,ochre,2))+e(0,0,30,6,sand,ochre)+d(31,0,7,navy);
  };
  for(const i of [1633,1634])add(i,'','点不同阶段，再点局部窗查看特点。对照两格，观察蛹期和蝌蚪发育在形态上的区别。',[C('对照',['前一格','末格'])],(k,n,h,j)=>{
    const names=[['卵','幼虫','蛹','成虫'],['卵','若虫','若虫','成虫'],['卵','早期蝌蚪','变态阶段','成蛙']][k],
      desc=[['发育起点','取食生长','蛹期','成虫期'],['发育起点','若虫蜕皮','若虫长大','不经蛹期'],['发育起点','鳃与尾摆','长肢、尾退化','肺和皮肤']][k],
      v=n-1,z=j?3:Math.max(0,v-1);
    return [tissue(i)+by([v,z],(m,r0)=>at(93+175*r0,67,tap(r0?3:2,r0?1-j:1-h,
      lens(0,0,55,at(0,0,morph(k,m,i),.74))+
      (h?arcDots(0,0,59,-90,-90+90*(m+1),orange,3):'')+text(0,82,(r0?'对照 · ':'')+(h?desc[m]:names[m]),167))))+
      tabs(0,k,labels(i),178,5,166)+tabs(1,v,k===2?["卵","蝌蚪","变态","成蛙"]:names,178,172,184,1),
      label(i,k)+' · 第 '+n+' 格，'+(h?desc[v]:names[v])+'。'+(j?'对照末格':'对照前一格（首格停留）')+'。'+
      (k===1?'两格同属若虫。':k===2?'早期蝌蚪主要用鳃，成蛙主要用肺。':'完全变态有蛹期。'),
      '格数表示观察顺序，不表示历时。家蚕有四阶段，蝗虫为卵、若虫、成虫三个阶段，蛙的变态发育没有蛹期。'];
  });
  // Abstract chemistry counters stand for formula bookkeeping, not samples.
  const chemTag=(x,y,s,c=blue,w=13)=>spot(x,y,c,w)+text(x,y+4,s,2*w-1,paper,12);
  const subscript=n=>n===1?'':String(n).replace(/\d/g,j=>'₀₁₂₃₄₅₆₇₈₉'[+j]);
  const gcd=(m,n)=>n?gcd(n,m%n):m;
  const ratio=(a,z)=>a/gcd(a,z)+'∶'+z/gcd(a,z);
  const Edata={He:['氦',2,4],C:['碳',6,12],O:['氧',8,16],Mg:['镁',12,24.3],Al:['铝',13,27],Ca:['钙',20,40],Fe:['铁',26,56],Co:['钴',27,59],Cu:['铜',29,64]};
  const elementCard=(x,y,s,h=-1,j=-1,index=0)=>{
    const [name,N,m]=Edata[s];
    return at(x,y,b(-57,-65,114,130,paper,10,teal,2)+by([N,s,m],(u,k)=>{
      const v=at(0,[-43,-9,44][k],(k===h?b(-48,-14,96,28,mint,4,jade):'')+
        text(0,6,u,90,k===h?jade:navy,k===1?23:17));
      return j<0?v:tap(j,index===1&&k===2?1:k,v);
    })+text(0,22,name,87,ochre,16));
  };
  for(const i of [533,616])add(i,'','沿着高亮行拖动读数窗，点元素卡切换数据栏。比较同一行的序数和相对原子质量。',[C('读栏',['序数','相对质量'],+(i===616))],(n,k)=>{
    const list=i===533?['C','O','Fe','Co']:['C','Ca','Co','Cu','Fe'],s=list[n-1],y=41+(n-1)*27;
    return [plate()+b(8,7,195,156,paper)+by(list,(u,j)=>tap(0,j+1,
      at(95,41+27*j,(j===n-1?b(-80,-13,158,25,mint,5):'')+
        text(-55,5,u,42)+text(0,5,Edata[u][0],40)+text(56,5,Edata[u][k+1],47))))+
      text(147,22,k?'相对质量':'序数',94,slate,12)+grip(191,y,0,27,true)+elementCard(280,84,s,2*k,1,1)+
      tabs(1,k,['序数','相对原子质量'],181),
      '第 '+n+' 行 · '+s+' '+Edata[s][0]+'，'+(k?'近似相对原子质量 ':'原子序数 ')+Edata[s][1+k]+'。',
      i===533?'同一行的符号和数据配套。铁的原子序数为 26，下一行钴的原子序数为 27。':'按字母排序，首字母相同再看第二字母。Ca、Co、Cu 均为双字母符号。'];
  });
  add(703,'','点原子序数或相对质量。拖动倍率，比较同种原子个数增加时应按哪一栏相加。',[R('原子数',1,6,3,'个')],(k,h,n)=>{
    const s=k?'O':'C',v=Edata[s][1+h];
    return [plate()+elementCard(73,82,s,h*2,1,1)+r(n,j=>at(173+31*j,43,chemTag(0,0,s,k?blood:slate)+
      text(0,31,v,31)))+panel(154,94,193,h?'相对质量贡献':'核内质子合计',n*v)+tabs(0,k,['C','O'],178,5,121)+rail(2,n,1,6,178,148,187),
      n+' 个 '+s+' 原子。'+(h?'相对质量贡献':'质子数合计')+'为 '+n+' × '+v+' = '+n*v+'。','核对符号和表头。计算相对分子质量时用相对原子质量，不能把原子序数代进去。'];
  });
  add(888,'','点镁的单元格。拖计数环，看看原子序数与相对质量哪个能用整数个质子核对。',[R('质子标记',8,16,10,'个')],(k,n)=>{
    return [plate()+elementCard(75,83,'Mg',k,0)+at(241,72,d(0,0,59,ice,sea)+
      r(n,j=>chemTag(43*cos(j*360/n),43*sin(j*360/n),'+',blood,9))+
      text(0,5,[12,'Mg',24.3][k],52,blue,18))+
      text(244,156,'标记 '+n+' 个',146)+tabs(0,k,labels(888),179,5,199)+rail(1,n,8,16,179,225,108),
      label(888,k)+' · '+['12','Mg','24.3'][k]+'。标出 '+n+' 个，'+(n===12?'与镁原子序数相符。':'与镁原子序数不符。'),
      '原子序数等于质子数。Mg 的第二个字母小写，相对原子质量约为 24.3，不能当作粒子个数。圆环只为点数。'];
  });
  add(947,'','点两个名称作对照。先按偏旁归类，再比较元素类别，看看能否仅凭气字头判定稀有气体。',[C('对照',['铝','氧','氦'],2),C('观察',['偏旁','类别'])],(k,n,h)=>{
    const names=['金属','非金属、非稀有气体','稀有气体'],radical=['金字旁','气字头','气字头'],s=['Al','O','He'];
    return [plate()+by([k,n],(j,v)=>at(91+178*v,0,tap(v,(j+1)%3,
      at(0,66,elementCard(0,0,s[j],h?-1:1),.85)+tag(0,146,h?names[j]:radical[j],163,h?jade:navy))))+
      (k===n||!h&&k&&n?l(150,68,206,68,teal,3):l(159,75,198,57,orange,3))+
      tabs(0,k,labels(947),177,4,196)+tabs(2,h,['偏旁','类别'],177,204,148),
      label(947,k)+'与'+label(947,n)+' · '+(h?names[k]+' / '+names[n]:radical[k]+' / '+radical[n])+'。',
      '偏旁可提供线索。氧和氦都有气字头，只有氦是稀有气体，分类需要查表。'];
  });
  add(538,'','把光标拖至甲，点击乙或丙，逐行或逐列核查对齐关系。这里使用抽象网格。',[R('经过第几行',1,4,2),R('经过第几列',1,5,3)],(k,y,x)=>{
    const pos=[[3,2],[3,3],[4,2]],result=pos.flatMap(([u,v],j)=>((k?u===x:v===y)?['甲乙丙'[j]]:[]));
    return [plate()+r(4,j=>r(5,q=>at(29+39*q,24+35*j,b(-17,-15,34,30,(k?q+1===x:j+1===y)?mint:paper,5))))+
      by(pos,([u,v],j)=>tap(0,j===0?1-k:j===1?1:0,pin(29+39*(u-1),24+35*(v-1),'甲乙丙'[j])))+
      grip(224,24+35*(y-1),1,35,true)+grip(29+39*(x-1),152,2,39)+
      panel(245,13,106,k?'第 '+x+' 列':'第 '+y+' 行',result.join('、')||'无标记')+text(297,104,'('+y+', '+x+')',97)+tabs(0,k,labels(538),181,61,250),
      '光标第 '+y+' 行第 '+x+' 列，'+label(538,k)+'有 '+(result.join('、')||'零个标记')+'。','甲与丙同行，甲与乙同列。周期表横行表示周期，不能因同列判成同周期。'];
  });
  add(502,'','拖乙图标线对齐圆斑左右缘，点标尺切换比例。观察同样 60 格的圆斑能表示多宽。',[R('测量跨度',15,90,47,'格')],(k,n)=>{
    return [skyBoard()+defs(502,[['spot',paper,sea]])+by([40,60],(w,j)=>at(86+172*j,61,
      b(-78,-51,156,137,'#234460',10)+d(0,0,w/2,paint(502,'spot'))+
      l(-w/2,-36,-w/2,40,teal,2)+l(-w/2+(j?n:40),-36,-w/2+(j?n:40),40,orange,2)+
      (j?grip(n-30,-33,1,1):'')+
      (j&&k===0?text(0,70,'标尺缺失',130,paper):ruler(j&&k===2?-40:-20,51,j&&k===2?80:40,1)+text(0,81,'1 单位',115,paper))))+
      tabs(0,k,['缺标尺','同倍率','双倍'],179),
      '乙量得 '+n+' 格，'+(k?'按标尺换算为 '+fmt(n/(40*k))+' 单位。':'缺少比例尺，无法换算。')+(n===60?'已对齐。':'请对齐右缘。'),
      '甲的 40 图格对应 1 实际单位。乙的换算还需要乙图本身的标尺，图上的颜色不说明材料结构。'];
  });
  add(546,'','拖动示例容差，点档案打开后来测量结果。检查预测是否落在允许差值内。',[R('示例容差',0,3,.2,'',.1)],(k,n)=>{
    const x=z=>20+39*z,v=[0,5.1,8][k];
    return [frame()+graph(9,82,343,67,8)+b(x(5-n),30,78*n,88,mint,0)+l(x(5),18,x(5),131,blue,2)+
      text(92,38,'预测 5.0',131)+grip(x(5+n),71,1,39)+
      (k?spot(x(v),101,orange,9)+text(83,106,'测量 '+v,116):text(92,106,'尚无实测',126))+
      scaleX(20,132,312,0,8,8)+tabs(0,k,labels(546),180),
      '假设容差 ±'+n+'。'+(k?'测量与预测相差 '+fmt(v-5)+'，'+(v-5<=n+1e-9?'落在范围内。':'超出范围。'):'未测量，预测仍待验证。'),
      '同条件同单位的虚拟数据，只核查这一项性质。符合假设范围不代表所有预测成立。'];
  });
  add(547,'','拖异常记录数，点图比较全部直行的假设和允许偏转的模型。追踪代表轨迹。',[C('假设',['全部直行','允许偏转']),R('进度',0,100,65,'%')],(n,k,t0)=>{
    const path=j=>[[23,33+j*13],[138,33+j*13],j<n?[203,j%2?149:14]:[215,33+j*13]];
    return [plate()+tap(1,1-k,b(7,9,216,149,paper)+b(128,13,18,137,sand)+
      r(9,j=>dash(23,33+13*j,215,33+13*j)+poly(path(j),j<n?orange:blue,2)+track(path(j),t0/100,j<n?orange:teal))+
      (k?arcDots(138,85,31,-74,74,teal,3):arrow(151,85,198,85,teal)))+
      panel(227,19,127,'偏转占比',fmt(n/20)+'%')+panel(227,88,127,'其他记录',2000-n)+
      pairRails([n,0,8],[t0,0,100],0,2),
      '2000 条中有 '+n+' 条明显偏转，比例 '+fmt(n/20)+'%。进度 '+t0+'%。'+(k?'允许偏转仍需检验。':n?'与全部直行假设冲突。':'暂未发现反例。'),
      '轨迹只选代表线，数量比例用记录总数计算。少量可靠反例也能否定“全部直行”。'];
  });
  add(667,'','点模型看内部，再对照两种证据。拖开同类粒子组，检查组成和内部结构是不是同一个问题。',[R('观察尺度',1,4,2,'级')],(k,n,h)=>{
    const body=d(-22,0,23,sky,blue,1.7)+d(20,0,19,sand,ochre,1.7)+
      (k?by([-22,20],z=>at(z,0,d(0,0,5,blood)+r(z<0?2:3,j=>at(14*cos(j*120),14*sin(j*120),d(0,0,5,blue)+l(-2,0,2,0,paper,1.6))))):'');
    return [tissue(667)+tap(0,1-k,micro(667,88,80,70,body,h*.48))+
      tap(1,1-n,b(172,18,177,129,paper)+
        (n?by([0,1,2],j=>chemTag(210+49*j,76,'−',blue,17)):r(3,j=>at(212+j*48,76,body,.49)))+
        text(260,42,label(667,n,1),148)+text(260,129,n&&!k?'模型需修订':'可相容',154))+
      tabs(0,k,labels(667),179,6,200)+rail(2,h,1,4,179,228,110),
      label(667,k)+' · 观察尺度 '+h+'，'+label(667,n,1)+(n&&!k?'与本模型冲突。':'与本模型可相容。'),
      '图中配对只表示固定的组成比例，内部符号只示意存在电子。发现电子要求修订没有内部结构的原子模型。'];
  });
  add(839,'','沿较重一行拖动测量窗。让窗宽等于较轻一行，数上面能容纳几个完整窗口。',[R('窗宽',1,24,8,'格')],(k,n)=>{
    const a=k?48:23,z=k?16:1,u=Math.floor(a/n);
    return [frame()+by([a,z],(v,j)=>at(33,31+j*58,text(0,15,v,42)+r(v,q=>b(30+5.8*q,0,5,21,j?teal:blue,1))))+
      r(u,j=>b(62+j*5.8*n,26,n*5.8,31,'none',2,ochre,1.3))+grip(62+n*5.8,71,1,5.8)+text(181,148,'完整窗口 '+u+' · 余 '+a%n+' 格')+
      tabs(0,k,labels(839),178),
      '窗口宽 '+n+' 格。'+a+' ÷ '+z+' = '+a/z+'。'+(n===z?'窗宽恰与下行相等。':'调整到 '+z+' 格作对照。'),
      '比较相对质量时两行用同一基准，基准在相除时约掉。倍数没有质量单位。'];
  });
  // Valence ladders. One tile for each signed unit; a shared zero
  // allows cancellation to be checked without implying free ions.
  const ladder=(n,z,h)=>by([n,z],(m,j)=>at(40,53+53*j,
    r(m,v=>at(19*v,0,b(-8,-13,16,26,j?ice:rose,3,j?blue:blood)+text(0,5,j?'−':'+',16)))+
    text(260,5,(j?'−':'+')+m,67,j?blue:blood,17)))+
    (h?r(Math.min(n,z),v=>l(40+19*v,66,40+19*v,93,jade,1.7))+
      text(179,148,'可配 '+Math.min(n,z)+' 对 · 余 '+mag(n-z),307):text(179,148,'代数和 '+mag(n-z),320));
  for(const i of [505,552,635,724])add(i,'','点化学式切换组成。拖未知价的大小，配对正负贡献，寻找代数和为零的候选值。',[C('核对',['逐项','配对'])],(k,v,h)=>{
    const form={505:['CO₂','H₂CO₃'],552:['XO₂','Y₂O₃'],635:['XY','X₂Y₃','X₂Y'],724:['H₂O','CO₂']}[i][k],
      [a,n,t0]=i===505?[v+2*k,k?6:4,'H 的贡献为 +'+2*k]:i===552?[v*(1+k),4+2*k,'O 按 −2']:i===635?
        [v*(k?2:1),k===1?6:2,'Y 按 −2']:k?[v,4,'O 按 −2']:[2,v,'H 按 +1'],
      value=i===724&&!k?-v:v;
    return [plate()+tap(2,1-h,b(8,8,344,150,paper)+text(179,28,form+' · '+t0,311)+ladder(a,n,h))+
      tabs(0,k,i===724?['H₂O','CO₂']:labels(i),178,4,185)+trackR(i,1,v,178,207,129),
      form+' · 候选 '+mag(value)+'，正价合计 '+a+'，负价合计 −'+n+'。'+(h?'配对核查。':'逐项核查。')+
      (a===n?'代数和为零。':'代数和 '+mag(a-n)+'。'),
      '每种元素的化合价乘原子个数后相加。中性化合物的化合价代数和为零，图中格子不代表游离电荷。'];
  });
  add(954,'','点 X 的价，拖动 X、Y 数量。让两排格子对齐，再把同时扩大过的比约简。',[C('核验',['逐项','配对'])],(k,x,y,h)=>{
    const u=3-k,a=x*u,n=2*y,m=gcd(x,y);
    return [plate()+tap(3,1-h,b(7,9,346,150,paper)+text(184,28,'X'+subscript(x)+'Y'+subscript(y)+' · X 为 +'+u)+ladder(a,n,h))+
      tabs(0,k,labels(954),178,5,93)+rail(1,x,1,4,178,119,80)+rail(2,y,1,6,178,241,95),
      'X∶Y = '+x+'∶'+y+'，X 取 +'+u+'。'+(h?'配对。':'逐项。')+
      (a===n?'相抵，'+(m===1?'已经最简。':'需约简为 '+ratio(x,y)+'。'):'未相抵，代数和 '+mag(a-n)+'。'),
      'X 的正价总量必须等于 Y 的负价总量。求最简整数比还需检查公因数。'];
  });
  add(561,'','拖动份数，点任一组 OH 拆开。核对哪些下标要乘括号里的全部元素。',[C('观察',['OH 整组','分开核对'])],(k,n,h)=>{
    const s=k?'Mg':'Ca';
    return [plate()+r(n,j=>at(180+(j-(n-1)*.5)*85,21,tap(2,1-h,b(-40,-12,80,119,paper,8)+
      chemTag(0,9,s,k?blue:teal,17)+r(2,v=>at(0,46+31*v,h?chemTag(-14,0,'O',blood)+chemTag(14,0,'H',slate):tag(0,0,'OH',54,jade))))))+
      text(179,153,n+' × '+s+'(OH)₂ · O、H 各 '+2*n+' 个')+tabs(0,k,labels(561),179,7,183)+trackR(561,1,n,179,212,124),
      n+' 份 '+s+'(OH)₂ 有 '+2*n+' 组 OH。'+(h?'O、H 各 '+2*n+' 个。':'每份含两个氢氧根。'),
      '括号后的下标乘整个括号组，不能只乘最后的 H。这里按组成计数，不表示晶体的空间结构。'];
  });
  add(715,'','点展开栏，在个数和相对质量贡献间切换。拖动 n，观察括号外的 Q 是否同步增加。',[C('记录',['个数','相对质量'])],(k,n,h)=>{
    const v=[k?n:1,k?2+3*n:n,k?0:2*n],w=[5,6,2],m=v.reduce((z,u,j)=>z+u*w[j],0);
    return [plate()+tap(2,1-h,b(7,7,346,150,paper)+text(177,28,(k?'Q₂(PQ₃)':'P(QR₂)')+subscript(n)+' · '+(h?'质量贡献':'按个数'))+
      by(v,(a,j)=>at(30,53+j*38,text(0,5,'PQR'[j],27)+
        r(a,z=>b(24+15*z,-(h?w[j]*2:10),13,h?4*w[j]:20,k&&j===1&&z<2?gold:[teal,sea,plum][j],3))+
        text(276,5,h?a+'×'+w[j]+'='+a*w[j]:a,77))))+
      tabs(0,k,labels(715),178,6,194)+trackR(715,1,n,178,222,113),
      'n = '+n+'。'+(h?'相对质量贡献':'P、Q、R 的个数')+'依次为 '+v.map((a,j)=>a*(h?w[j]:1)).join('、')+'，总相对质量 '+m+'。',
      'P、Q、R 为纸面占位符，相对质量分别约定为 5、6、2。括号外的 Q₂ 不随 n 变化。'];
  });
  add(651,'','拖单位数，点各元素的列，逐一比较两种盐。切换差值，核对哪些列一直相同。',[C('追踪',['Na','H','C','O']),C('显示',['计数','差值'])],(n,k,h)=>{
    const vals=[[2,0,1,3],[1,1,1,3]],delta=[1,-1,0,0][k]*n;
    return [plate()+tap(2,1-h,b(8,8,345,148,paper)+by(['Na₂CO₃','NaHCO₃'],(s,j)=>text(53,61+j*50,s,88)))+
      by(['Na','H','C','O'],(s,j)=>tap(1,j,at(130+63*j,24,(k===j?b(-28,-13,56,135,pale,5,teal,1.5):'')+text(0,5,s,45)+
        r(2,w=>at(0,31+49*w,text(0,0,vals[w][j]*n,41)+
          r(vals[w][j]*n,z=>b(-23+10*(z%5),4+Math.floor(z/5)*7,8,5,j>1?teal:w?orange:blue,1))))+
        (h?text(0,122,mag([1,-1,0,0][j]*n),45):''))))+
      trackR(651,0,n,179,21,145)+tabs(2,h,['计数','差值'],179,187,166),
      n+' 个化学式单位。'+['Na','H','C','O'][k]+(h?' 之差为 '+mag(delta)+'。':' 分别为 '+vals[0][k]*n+'、'+vals[1][k]*n+' 个。'),
      '第一式减第二式。每个单位钠多一个、氢少一个，碳和氧原子数量分别相同。'];
  });
  add(520,'','拖动整倍数，点击粒子图改成一列一组。再数两类符号，数量改变会引入新种类吗？',[C('排布',['分两行','成组'])],(n,k)=>{
    return [plate()+tap(1,1-k,b(8,12,344,138,paper)+
      r(n,j=>at(180+(j-(n-1)/2)*63,69,
        (k?b(-28,-47,56,91,pale,7,muted):'')+chemTag(0,-21,'A',teal,16)+
        by([-1,1],v=>chemTag(v*15,21,'B',blue))))+
      text(179,141,n+'∶'+2*n+' = 1∶2'))+
      trackR(520,0,n,178,24,149)+tabs(1,k,['分行','成组'],178,196,156),
      '共 '+3*n+' 个分子，A、B 两类。'+(k?'每组 1 个 A 和 2 个 B。':'比例不随整倍数变化。'),
      '抽象符号指代两种不同分子。种类、总数和个数比是三个不同的量。'];
  });
  add(631,'','点选记录，用分组线每次分出相同数量的圆片和方片。先确认题目要求的记录顺序。',[R('拟分成',1,6,3,'组'),C('顺序',['指定','反过来'])],(k,n,h)=>{
    const a=k===2?8:12,z=[6,8,12][k],u=k===2?'X':'H',v=k===2?'Y':'O',A=h?z:a,B=h?a:z;
    return [frame()+tap(2,1-h,b(5,8,350,147,paper)+by([a,z],(w,j)=>at(15,38+45*(h?1-j:j),text(13,5,j?v:u,29)+
      r(w,t0=>at(42+25*t0,0,j?b(-8,-8,16,16,sand,2,ochre):d(0,0,8,ice,blue)))+
      r(n-1,t0=>l(29+(t0+1)*25*w/n,-14,29+(t0+1)*25*w/n,14,teal,1.8,'4 2'))))+
      text(176,137,(h?v+'∶'+u:u+'∶'+v)+' = '+A+'∶'+B+' = '+ratio(A,B)))+
      tabs(0,k,['甲','乙','倒序'],178,4,169)+rail(1,n,1,6,178,196,139),
      (h?'反序':'指定顺序')+' · '+A+'∶'+B+' = '+ratio(A,B)+'。分成 '+n+' 组'+
        (a%n||z%n?'会切到整片。':'每类都能整分。'),
      k===2?'这条记录先报 Y，按 X∶Y 写为 8∶12。':'总数满足 2∶1 只是一个条件，还要看粒子如何组合，不能只凭总数断言都是水分子。'];
  });
  add(649,'','拖两种碳笼数量，点图切换到原子总数。试着让两栏碳原子数相等。',[C('比较',['笼数','原子数'])],(a,z,k)=>{
    const cage=(x,y,q)=>at(x,y,e(0,0,14,q?18:14,ice,blue,1.4)+
      r(5,j=>at(0,0,l(0,-6,0,-13,slate,1.3)+d(0,-13,2.1,navy),1,72*j))+
      p('M0 -6L6 -2L4 6H-4L-6 -2Z',paper,slate,1));
    return [plate()+tap(2,1-k,by([a,z],(n,j)=>at(0,42+j*67,b(6,-28,348,58,paper)+text(35,4,j?'C₇₀':'C₆₀',52)+
      (k?r(n,v=>b(67+v*(j?31.5:27),-13,j?30:25,26,j?teal:sea,3)):r(n,v=>cage(86+31*v,0,j)))+
      text(322,5,n*(k?60+10*j:1),46)))+
      text(177,156,'原子数之差 '+mag(a*60-z*70)))+twin(649,a,z),
      (k?'按碳原子数':'按笼数')+'比较。'+a+' 笼 C₆₀ 有 '+60*a+' 个碳原子，'+z+' 笼 C₇₀ 有 '+70*z+' 个。',
      '每个笼图标代表一个分子，不按线条交点计数。两类分子都只含碳元素，原子数按分子数乘每笼原子数。'];
  });
  add(937,'','拖倍数，点图切换计数方式。将粒子总数与额外条件 6 对照，观察最简比能排除哪些候选。',[C('对照',['只看比例','另知总数 6'])],(k,n,h)=>{
    const a=(k+1)*n,z=a+n;
    return [frame()+tap(2,1-h,r(n,v=>at(177+75*(v-(n-1)*.5),60,
        b(-33,-41,66,83,paper,9,teal)+chemTag(0,19,'Y',blue)+r(k+1,j=>chemTag((j-k*.5)*29,-16,'X',teal))))+
        (h?r(z,j=>d(45+24*j,125,8,j<6?teal:orange))+dash(177,108,177,139):'')+
        text(176,151,'X'+subscript(a)+'Y'+subscript(n)+' · '+z+' 个原子'))+
      tabs(0,k,labels(937),178,4,144)+trackR(937,1,n,178,171,161),
      a+'∶'+n+' = '+ratio(a,n)+'，共 '+z+' 个。'+(h?z===6?'符合总数条件。':'与 6 个不符。':'比例不足以唯一确定总数。'),
      '最简比不随整倍数改变。额外给出总数等条件，才能在本组候选中确定原子个数。'];
  });
  add(943,'','点粒子标签，比较前后清单。切换档案，检查相同标签的数量是否真的没变。',[C('追踪',['A','B','其余'])],(k,n,h)=>{
    const cards=k?['AAABBC','AAABBD']:['AABBCD','AABBW'],on=s=>h===2?!'AB'.includes(s):s==='AB'[h],list=s=>[...s].filter(on).join('')||'无';
    return [plate()+by(cards,(s,v)=>at(0,41+59*v,tap(1,v,b(6,-27,348,54,n===v?ice:paper,8,v===n?blue:muted)+text(40,6,v?'之后':'之前',57)+(n===v?l(17,16,62,16,blue,2):''))+
      by([...s],(c,j)=>tap(2,'AB'.includes(c)?'AB'.indexOf(c):2,at(95+44*j,0,
        chemTag(0,0,c,on(c)?jade:slate,14)+(on(c)?target(0,0,17):''))))))+
      text(174,150,list(cards[0])+' → '+list(cards[1]))+tabs(0,k,labels(943),178,4,160)+tabs(1,n,labels(943,1),178,172,181),
      label(943,k)+' · '+label(943,n,1)+'追踪 '+list(cards[n])+'。'+(list(cards[0])===list(cards[1])?'前后标签及个数相同。':'前后标签发生变化。'),
      '标签代表整张粒子卡，不代表元素。即使前后个数相同也要核对标签种类，不能仅根据未变就断定具体作用。'];
  });
  for(const i of [565,673])add(i,'','沿时间轴移动粒子。点电极切换电场方向，在同一时刻对照离子和中性分子的定向位移。',[C('电场',['向右','向左'])],(k,n,h)=>{
    const ion=i===565?!k:k,u=h?-1:1,steps=i===565?5:6;
    return [plate()+tap(2,1-h,b(17,36,326,110,paper,8)+arrow(180-127*u,21,180+127*u,21,ochre)+
      by([-1,1],m=>at(180-150*m*u,90,b(-11,-50,22,100,m===1?blood:blue)+text(0,6,m===1?'+':'−',20,paper,19))))+
      tap(0,1-k,r(6,j=>{
        const v=j<3?1:-1,y=j<3?63:113,x=113+67*(j%3),off=ion?u*v*n*8:0;
        return d(x,y,14,'none',muted,1)+dash(x,y,x+off,y)+
          (ion?chemTag(x+off,y,i===565?v>0?'Na⁺':'Cl⁻':v>0?'+':'−',v>0?blood:blue,18):chemTag(x,y,'分子',teal,19));
      }))+
      tabs(0,k,labels(i),178,4,139)+rail(1,n,0,steps,178,170,161)+
      l(170,153,170+161*n/steps,153,teal,2),
      label(i,k)+' · 时刻 '+n+'，电场向'+(h?'左':'右')+'。'+(ion?'正离子向负侧、负离子向正侧，示意位移各 '+n+' 格。':'未显示定向迁移。'),
      '带电粒子定向迁移可形成电流。这里省略无规则运动和溶剂影响，只比较电场引起的定向位移趋势。'];
  });
  const water=(x,y,q=1)=>at(x,y,l(-12,-9,12,-9,'transparent',1)+l(-12,-9,0,4,navy,3)+l(12,-9,0,4,navy,3)+
    chemTag(0,4,'O',blood)+chemTag(-14,-9,'H',slate,10)+chemTag(14,-9,'H',slate,10),q);
  add(583,'','沿下方拖动配对数或点成对的列，追踪每配成一个水分子时哪些离子同时减少。',[C('观察',['组合','分开核对'])],(n,h)=>{
    return [plate()+r(7,j=>at(38+47*j,42,tap(0,Math.min(5,j+(j<n?0:1)),b(-22,-26,44,111,paper,6)+
      (j<n&&!h?water(0,29,.91):chemTag(0,0,'H⁺',blood,15)+(j<5?chemTag(0,58,'OH⁻',blue,18):''))+
      (j<n&&h?b(-20,-22,40,104,'none',6,teal,2)+l(0,18,0,38,jade,2):''))))+
      text(178,150,'剩 H⁺ '+(7-n)+' · OH⁻ '+(5-n)+' · 已配 '+n)+
      trackR(583,0,n,179,24,145)+tabs(1,h,['组合','拆分'],179,187,162),
      (h?'核对离子。':'合并表示水。')+n+' 对，剩 H⁺ '+(7-n)+' 个、OH⁻ '+(5-n)+' 个。',
      '纸面计数只显示参与配对的种类，略去其他离子。H⁺ + OH⁻ → H₂O，每对各用一个。'];
  });
  add(596,'','拖动两张卡的叠合距离。点离子层过滤不同部分，检查共有的带电粒子。',[R('对齐进度',0,100,40,'%',5)],(k,h,n)=>{
    const a=k?'OH⁻':'H⁺',b0=k?['Na⁺','K⁺']:['X⁻','Y⁻'];
    return [plate()+tap(1,1-h,r(2,j=>at(0,45+j*68,b(10,-29,340,58,paper)+text(34,5,j?'乙':'甲',35)+
      r(2,v=>at(82+137*v+(j?1:-1)*(100-n)*.22,0,chemTag(0,0,a,teal,18)+
        (h?'':chemTag(67,0,b0[j],plum,18))))))+
      r(2,v=>dash(82+137*v,9,82+137*v,149,ochre)))+
      tabs(0,k,labels(596),177,5,157)+rail(2,n,0,100,177,185,150),
      label(596,k)+' · 对齐 '+n+'%，'+(h?'共有部分':'完整记录')+'中都能找到 '+a+'。',
      '这两种酸的简化粒子图都有 H⁺，这两种碱的图都有 OH⁻。X⁻、Y⁻ 表示两个不同的一价阴离子，水略去。'];
  });
  add(835,'','点选局部，拖动放大倍数。观察成组分子、相连的原子和交替排列的正负离子。',[R('局部倍率',1,3,1.5,'倍',.5),C('标记',['图形','符号'],1)],(k,a,h)=>{
    const blob=(x,y,s,c)=>h?chemTag(x,y,s,c,13):spot(x,y,c,12);
    const art=k===0?r(6,j=>at(-54+j%3*52,-20+Math.floor(j/3)*45,h?water(0,0,.96):
      spot(0,0,blood,12)+spot(12,-11,slate,8)+spot(-12,-11,slate,8))):
      k===1?by([-1,1],u=>by([-1,1],v=>l(0,0,41*u,27*v,slate,4)+l(41*u,27*v,74*u,42*v,slate,4)+blob(41*u,27*v,'C',slate)))+
        blob(0,0,'C',slate):r(15,j=>blob(j%5*29-58,Math.floor(j/5)*29-29,j%2?'Na⁺':'Cl⁻',j%2?plum:jade));
    return [tissue(835)+tap(2,1-h,at(95,78,art+target(0,k===0?-20:0,21)))+
      tap(1,a===3?1:a+.5,micro(835,278,79,67,at(0,k===0?20:0,art.replace(/<text[^>]*>[^<]*<\/text>/g,"")),a))+
      tabs(0,k,labels(835),177,3,192)+rail(1,a,1,3,177,216,118),
      label(835,k)+' · '+a+' 倍，'+(h?'显示符号。':'只看图形。')+'构成粒子为'+['水分子','碳原子','钠离子与氯离子'][k]+'。',
      '晶体只展示局部，连接或排列可向图外继续。图中颜色不代表物质真实颜色。'];
  });
  add(700,'','逐格切换是否有氧气和产物种类。点右侧判断图，将当前条件放入二维分类。',[C('高亮',['看氧气','看产物'])],(k,n,h)=>{
    return [plate()+tap(0,1-k,chemTag(49,50,'A',blue,18)+text(85,55,'+')+
      (k?chemTag(120,50,'B',slate,20):chemTag(110,50,'O',blood,14)+chemTag(136,50,'O',blood,14)))+
      arrow(85,75,85,99,jade)+tap(1,1-n,chemTag(n?52:85,126,'C',jade,20)+(n?text(85,130,'+')+chemTag(120,126,'D',plum,20):''))+
      r(4,j=>tap(1,j%2,at(214+91*(j%2),46+67*Math.floor(j/2),
        b(-42,-29,84,58,j===k*2+n?gold:paper,6,muted)+text(0,-4,j>1?'无氧气':'有氧气',76)+
        text(0,17,j%2?'两种产物':'一种产物',76))))+
      tap(2,1-h,h?b(170+91*n,13,88,133,'none',6,teal,3):b(169,13+k*67,181,65,'none',6,teal,3))+
      tabs(0,k,['有氧气','无氧气'],178,5,164)+tabs(1,n,['一种产物','两种产物'],178,170,184),
      (h?'看产物。':'看氧气。')+(k?'无氧气参与，':'氧气参与，')+(n?'不属于化合反应。':'符合化合反应的条件。'),
      '只按本题“与氧气反应”的口径看氧化，化合还要求多种物质生成一种物质。符号只作分类示意。'];
  });
  add(671,'','拖蓝段代表的纯成分占比。点分母框，从纯成分切换到整份样品，比较橙段比例。',[C('分母',['纯成分','整份'],1)],(k,n,h)=>{
    const x=25,a=k?.2:32/44,z=n*a,w=h?100:n;
    return [plate()+tap(2,1-h,b(9,10,343,146,paper)+text(180,31,'纯成分占 '+n+'%')+
      bar(x,49,310,27,pale)+bar(x,49,3.1*n,27,sea)+bar(x,49,3.1*z,27,orange)+
      b(x,44,3.1*w,37,'none',4,jade,2)+
      bar(x,97,310,16,muted)+bar(x,97,310*z/w,16,orange)+
      text(180,143,(k?'E':'氧')+' 占'+(h?'整份':'纯成分')+'约 '+fmt(z/w*100,2)+'%'))+
      grip(x+3.1*n,63,1,3.1)+tabs(0,k,['CO₂ 中的氧','纯成分中 E'],179,4,198)+tabs(2,h,['纯成分','整份'],179,205,150),
      '纯成分占 '+n+'%。按'+(h?'整份样品':'纯成分')+'计算，指定元素占 '+fmt(z/w*100,2)+'%。',
      '假定其他成分不含指定元素。纯成分中'+(k?'E 占 20%':'氧占 32/44')+'，整样比例还要乘纯成分质量分数。'];
  });
  for(const i of [706,949])add(i,'','拖动时间轴看两组点云。移动探测线，分别数左右两图落在线左边的点，再改变对照条件。',[R('探测线',0,100,51,'%')],(n,k,h)=>{
    const light=i===706,counts=[];
    const art=r(2,j=>{
      const values=ary(30,v=>12+(((v*47)%31)/31)*(.15+.85*n/5)*(light?135:104)+(k&&j&&!light?n*6:0)),
        brighter=light&&j&&k,num=values.filter(x=>x<=h*1.58).length;counts.push(num);
      return at(12+j*177,18,tap(1,1-k,b(0,0,158,104,brighter?'#f1ffff':ice,8,blue)+
        by(values,(x,v)=>d(x,9+((v*19)%31)*2.87,3.7,brighter?sea:blue))+
        (brighter?sol(138,17,.6):'')+
        text(79,132,(j?light?k?'更亮':'同光':k?'流动':'静置':'参照')+' · '+num+' 个',137))+
        l(h*1.58,0,h*1.58,104,ochre,2)+grip(h*1.58,100,2,1.58));
    });
    return [frame()+art+trackR(i,0,n,179,25,152)+tabs(1,k,labels(i,1),179,202,153),
      '第 '+n+' 帧，探测线 '+h+'% 处，左侧点数 '+counts.join('、')+'。右图'+label(i,k,1)+'。',
      '两幅图各有 30 个点，点位仅示意分布范围，不是单个粒子的运动轨迹。'+
        (light?'照明会改变显示深浅，仅凭亮度无法比较浓度。':'静置也可扩散。整体流动会使点云随液体一起移动。')];
  });
  add(948,'','拖动右侧边界，点计数窗切换粒子数。将容积调成原来的两倍，数一格内有多少点。',[R('容积倍数',1.2,2,2,'倍',.1),C('窗口',['全图','同面积'])],(k,m,h)=>{
    const W=92,N=k?12:6;
    return [plate()+by([1,m],(a,j)=>at(j?146:21,32,
      tap(2,1-h,b(0,0,a*W,82,sky,4,blue,2)+
        r(j?N:6,v=>{
          const columns=j?N/2:3;
          return spot((.5+v%columns)*W*a/columns,21+Math.floor(v/columns)*40,teal);
        })+(h?b(0,0,W,82,'#f3ca4122',4,ochre,2):'')+
        text(a*W/2,110,(j?N:6)+' 点 · '+a+' 倍',123))))+
      grip(146+W*m,72,1,W)+tabs(0,k,['等质量','质量翻倍'],178,4,182)+tabs(2,h,['全图','同面积'],178,188,165),
      '右侧 '+N+' 个点、容积 '+m+' 倍。'+(h?'按同面积对照。':'比较全图。')+'单位体积点数为左侧的 '+fmt(N/6/m,2)+' 倍。',
      '面积类比体积，同种物质的点数代表质量。调到两倍容积时，只增加体积则平均间距变大，粒子数也翻倍则单位体积点数相同。'];
  });
  // Measure the same system at both ends. Dials use classroom records.
  const massScale=(x,y,M,art)=>at(x,y,art+b(-59,-6,118,7,slate,3)+b(-53,1,106,34,navy)+b(-44,6,88,23,mint,4)+
      text(0,23,fmt(M)+' g',79,navy,15));
  const tank=(h,g=false)=>b(-38,-61,76,54,ice,7,blue,2)+b(-35,-7-h,70,h,sea,3)+
    r(7,j=>l(32,-12-6*j,38,-12-6*j,slate,1.3))+(g?b(-42,-67,84,8,slate):'');
  for(const i of [522,737])add(i,'','拖动边界两侧的记录。点图切换为称量前，比较转入、转出与净变化。',[...(i===522?[R('另设脱落',0,2,0,' g',.1)]:[]),C('阶段',['末态','初态'])],(a,z,k)=>{
    const m=i===522?50:80,v=k?0:a-z,u=m+v;
    return [plate()+tap(2,1-k,massScale(180,109,u,
        i===522?b(-38,-42,76,34,slate,3)+b(-38,-42-Math.max(0,4*v),76,Math.max(0,4*v),ochre,1):
        tank(29+v*2))+
        (k?l(109,24,251,24,teal,4):b(111,23,138,127,'none',9,muted,2)))+
      by([a,z],(n,j)=>at(57+245*j,44,
        text(0,-17,(j?'脱离 ':'进入 ')+n,102)+arrow(-39,22,-39+78*n/orig(i,0).max*(j&&i===522?2.5:1),22,j?orange:teal,6)+
        text(0,66,j?'转出 g':'转入 g',89)))+
      pairRails(span(i,a),i===522?[z,0,2]:span(i,z,1)),
      (k?'初态 '+m:'末态 '+fmt(u))+' g，净变化 '+mag(a-z)+' g。'+(i===522&&z?'另设脱落对照。':'核对称量边界。'),
      i===522?'只有外部物质转入且没有脱落时，铁器增重等于转入质量。脱落条只作另外的比较。':'边界内的质量变化等于转入量减转出量，内部变化不改变整套质量。'];
  });
  add(697,'','先拖动预测值，再点示值查看记录。移动末读数，区分检验猜想与修改猜想。',[R('预测末质量',50,60,55,'g'),C('显示',['两者','仅预测'])],(a,z,k)=>{
    const x=v=>27+30*(v-50);
    return [plate()+tap(2,1-k,massScale(88,73,55,tank(34,true))+massScale(273,73,k?z:a,tank(34,true))+
      text(178,42,k?'预测':'末态',57)+arrow(156,70,200,70,blue))+
      scaleX(27,135,300,50,60,5)+l(177,116,177,142,navy,2)+
      grip(x(z),125,1,30)+(k?'':grip(x(a),180,0,30)+dash(x(a),142,x(a),166,ochre)),
      '预测 '+z+' g。'+(k?'暂不读末态。':'记录 '+a+' g，记录与预测差 '+mag(a-z)+' g。'),
      '起始整套 55 g。若没有物质进出，守恒预测为 55 g。读数不一致还要检查称量范围、精度和记录。'];
  });
  add(736,'','调每次都出现的偏差，点标准物复核。再对照只去皮和校正后去皮的结果。',[C('处理',['直接读','扣偏差'])],(k,n,h)=>{
    const z=k?100:152,v=z+n;
    return [frame()+tap(0,1-k,massScale(81,92,v,k?block(0,-31,66,48,gold):tank(28)))+
      tap(2,1-h,r(3,j=>at(171,29+47*j,text(17,6,'#'+(j+1),29)+
        bar(43,-8,(h?3:3+n)*10,16,teal)+l(73,-12,73,12,navy,1.4)+(h?target(73,0,10):'')+
        text(142,6,(v-h*n)+' g',68))))+
      tabs(0,k,['容器加样品','标准物'],179,6,175)+trackR(736,1,n,179,208,123),
      label(736,k)+' · 三次读数均为 '+v+' g，偏差 '+mag(n)+' g。'+(h?'校正后':'未校正')+
        (k?'标准物计 '+(v-h*n):'再扣容器，样品计 '+(v-h*n-100))+' g。',
      '标准物与容器分别为 100 g。重复读数一致不代表准确。偏差是示值减实际值，校正时要减去偏差。'];
  });
  add(935,'','点称量范围，拖水滴质量。查看 0.1 g 的放大分度，比较末态读数和扣除外来水后的结果。',[C('核对',['原记录','扣外来水'])],(k,n,h)=>{
    const z=k?50:150,v=z+(k||h?0:n);
    return [plate()+tap(0,1-k,massScale(81,95,v,
      (k?block(0,-27,61,36,sea):tank(33,true))+(k?'':r(Math.round(n*10),j=>spot(-43+9*j,-75,blue,3.5)))))+
      tap(2,1-h,panel(166,12,185,'同范围起点',z+' g')+ruler(179,99,157,10,5)+
        arrow(179+157*(v-z),74,179+157*(v-z),98,blood,3)+
        text(254,139,h?'扣外来水':'原记录',155))+
      tabs(0,k,['整套','只计样品'],178,6,163)+trackR(935,1,n,178,195,141),
      '外壁附着 '+n+' g。'+(h?'扣除外来水。':'原记录。')+label(935,k)+'计 '+fmt(v)+' g，同范围差 '+mag(v-z)+' g。',
      '初始整套 150 g，其中容器 100 g，样品 50 g。不能把只称样品的读数和整套起点直接比较，小差异还需考虑不确定度。'];
  });
  const splitBand=(x,y,w,m,v,c,labelA,labelB)=>at(x,y,
    b(0,0,w,26,muted,5)+bar(0,0,w*v/m,26,c)+l(w*v/m,-3,w*v/m,29,navy,1.8)+
      text(w*.22,46,labelA,w*.46)+text(w*.76,46,labelB,w*.46));
  add(525,'','拖走甲剩余的部分，点第二条加入乙的减少量，再用参与量拼合丙的增加量。',[C('去向',['参与量','汇合'])],(n,k,h)=>{
    const z=18-n;
    return [plate()+tap(2,1-h,(h?arrow(45,77,43,94,teal):'')+splitBand(26,21,308,18,z,teal,'甲参与 '+z,'甲余 '+n))+
      tap(1,1-k,bar(26,97,308,28,paper)+bar(26,97,z*12,28,teal)+
        (k?bar(h?26+12*z:255,97,72,28,sea):'')+
        text(176,149,k?'丙增 '+(z+6)+' g':'甲原有 18 g',287))+
      grip(26+z*308/18,36,0,-308/18)+trackR(525,0,n,178,24,163)+tabs(2,h,['参与量','汇合'],178,208,145),
      '甲参与 18 − '+n+' = '+z+' g。'+(k?'乙也减少 6 g，则丙增加 '+(z+6)+' g。':'只核算甲。')+(h?'拼合观察。':'分开观察。'),
      '计算实际参加变化的质量先扣除未反应部分。各栏无其他交换，减少量的总和等于增加量的总和。'];
  });
  add(545,'','拖动氧的质量，点总量条按份分开。同一份中金属与氧的和是多少？',[C('范围',['合并','每份'])],(k,n,h)=>{
    const m=k?54:20,z=m-n,N=1+k;
    return [plate()+tap(2,1-h,text(173,25,'总量 '+m+' g · '+N+' 份')+
      splitBand(26,39,307,m,z,teal,'金属 '+z,'氧 '+n)+
      r(h?N:1,j=>at(26+j*158,105,
        b(0,0,h?149:307,22,muted,3)+bar(0,0,(h?149:307)*z/m,22,teal)+
        text(h?74:151,43,'金属 '+fmt(z/(h?N:1))+' g',142))))+
      grip(26+307*z/m,52,1,-307/m)+tabs(0,k,['一份','两份'],179,4,150)+tabs(2,h,['合并','每份'],179,157,197),
      '氧 '+n+' g。'+(h?'每份':'整批')+'原金属 '+fmt(z/(h?N:1))+' g。每份为 '+fmt(z/N)+' g。',
      '假设产物只含金属和氧，金属没有剩余。原金属总质量为固体总质量减氧质量，两份等分时再除以二。'];
  });
  add(735,'','从甲减少的六份中分给乙，点最后一栏对照丙能补的份数。拖丙的记录核查总账。',[R('丙试填',0,6,2,'g')],(n,z)=>{
    const T=55+n+z-6;
    return [plate()+by([6,n,z],(v,j)=>at(17,25+j*45,text(31,15,['甲少','乙增','丙增'][j],52)+
      r(6,q=>tap(j===1?0:1,q+1,b(61+q*25,0,22,23,q<v?[slate,teal,orange][j]:paper,4)))))+
      panel(238,17,114,'末态试算',T+' g')+tap(1,6-n,panel(238,84,114,'点按补齐',6-n+' g'))+
      pairRails([n,0,6],[z,0,6]),
      '甲少 6 g，乙增 '+n+' g，丙试填 '+z+' g。'+(T===55?'合计 55 g，守恒。':'试算 '+T+' g，丙应增 '+(6-n)+' g。'),
      '完整封闭体系中，甲减少量等于乙和丙的增加量之和。所有栏的变化量相加为零。'];
  });
  add(746,'','点选关系层，拖动两份实际参与量。先核对总量，再看加法关系和倒推结果。',[R('甲参与',1,12,7,'g'),R('乙参与',1,12,5,'g')],(n,a,z)=>{
    return [frame()+tap(0,n===3?1:n+1,b(7,11,346,145,paper)+
      bar(33,25,12*a,23,teal)+bar(33+12*a,25,12*z,23,orange)+bar(33,112,12*(z+a),23,blue)+
      dash(33+12*(z+a),47,33+12*(z+a),112)+
      (n===1?arrow(171,58,171,102):n===2?l(28,78,90,78,teal,3):arrow(110,94,37,95,orange))+
      text(206,84,n===1?'总量守恒':n===2?a+' + '+z+' = '+(a+z):(a+z)+' − '+a+' = '+z,190))+
      tabs(0,n-1,['规律','加法','倒推'],179,5,142,1)+rail(1,a,1,12,179,166,69)+rail(2,z,1,12,179,268,67),
      '层次 '+n+' · 甲 '+a+' g 与乙 '+z+' g 全部生成丙 '+(a+z)+' g。'+(n===1?'核总量。':n===2?'参与量相加。':'知道丙和甲可求乙。'),
      '抽象账本只记录质量收支，不预设某个化学反应的比例。具体方程式还须核对物质种类与反应比例。'];
  });
  add(899,'','拖生成量 D，点上方产物条打开消耗对照。试着从 B 的投入中划出未参与部分。',[R('试填剩余 B',0,20,8,'g')],(k,n,q)=>{
    const a=k?12:9,c=k?18:12,z=c+n-a,r0=20-z;
    return [plate()+tap(2,r0,splitBand(33,17,10*(c+n),c+n,c,blue,'C '+c,'D '+n)+
      splitBand(33,94,10*(a+20),a+20,a,teal,'A '+a,'B 试算 '+(20-q))+
      bar(33+a*10,94,10*(20-q),26,orange)+dash(33+(a+z)*10,45,33+(a+z)*10,93,ochre))+
      grip(33+(a+20-q)*10,107,2,-10)+tabs(0,k,['A9 C12','A12 C18'],177,5,178)+trackR(899,1,n,177,204,129),
      '生成 '+(c+n)+' g，B 参与 '+z+' g，剩 '+r0+' g。试填 '+q+' g，'+(q===r0?'对齐。':'未对齐。'),
      'A 和 B 是全部参与者，C 和 D 是全部生成物。先用生成总量减 A 的消耗量，再同 B 的投入 20 g 作比较。'];
  });
  add(629,'','拖右侧 B 库存，按比例换算两种原料支持的最大产量。点图打开剩余条，找出限制项。',[C('核查',['产量','余料'])],(k,n,h)=>{
    const a=k?2:3,z=k?4:2,m=a+z,u=18/a,v=n/z,q=Math.min(u,v),C0=q*m;
    return [plate()+tap(2,1-h,b(8,7,344,153,paper)+
      by([u,v],(r0,j)=>at(0,44+j*63,text(38,3,j?'B':'A')+bar(68,-13,4.45*m*r0,28,muted)+
        bar(68,-13,4.45*C0,28,j?teal:sea)+text(119,34,h?'余 '+fmt((r0-q)*(j?z:a))+' g':'支持 '+fmt(m*r0)+' g',163)))+
      dash(68+4.45*C0,18,68+4.45*C0,142)+
      (h?l(68,146,68+4.45*C0,146,teal,2):'')+tag(290,145,'上限 '+fmt(C0)+' g',115))+
      grip(68+4.45*m*v,107,1,4.45*m/z)+tabs(0,k,labels(629),179,3,183)+tabs(2,h,['产量','余料'],179,190,164),
      'B 库存 '+n+' g，C 至多 '+fmt(C0)+' g。'+(u===v?'恰好用完。':u<v?'受 A 限制。':'受 B 限制。')+
      (h?'A 余 '+fmt(18-q*a)+' g，B 余 '+fmt(n-q*z)+' g。':'取两上限中较小者。'),
      '甲库存固定 18 g。按 A∶B∶C 质量比换算，假定只有一个产物、反应完全。'];
  });
  add(633,'','移动统一倍率标记，检查 A、B 和 C 的三条线能否同时对齐。切换另一份记录验证。',[R('统一倍率',1,3,2,'倍',.1)],(k,m)=>{
    const a=[[6,9,15],[8,10,18],[12,16,30]][k],z=[4,6,10],ok=a.filter((v,j)=>v===z[j]*m).length;
    return [plate()+b(9,7,342,148,paper)+by(a,(v,j)=>at(18,23+42*j,
      text(33,15,'ABC'[j]+' '+v+'÷'+z[j],69)+bar(80,0,64*v/z[j],23,m===v/z[j]?teal:sea)+text(299,15,fmt(v/z[j]),55)))+
      l(98+64*m,10,98+64*m,149,ochre,2)+grip(98+64*m,140,1,64)+tabs(0,k,labels(633),180),
      '试用 '+m+' 倍，'+ok+' 项对齐。各自倍率 '+a.map((v,j)=>fmt(v/z[j])).join('、')+'。',
      '同一基准质量比为 4∶6∶10。只比较总和不足以说明比例正确，三项应由同一倍数得到。'];
  });
  add(677,'','拖动组数，点击粒子切换为质量贡献。观察两个氢分子和一个氧分子如何换算。',[C('核对',['整组','逐份'])],(k,n,h)=>{
    const A=n*(k?4:2),Z=n*(k?32:1);
    return [plate()+tap(0,1-k,b(7,8,346,149,paper)+by([A,Z],(a,j)=>at(0,42+56*j,
      text(37,5,j?'O₂':'H₂',47)+(k?r(n,v=>b(75+v*83,-10,j?80:10,20,j?orange:blue,3)):
        r(n*(j?1:2),v=>at(81+(j?82:42)*v,0,chemTag(-7,0,j?'O':'H',j?ochre:blue,11)+chemTag(10,0,j?'O':'H',j?ochre:blue,11))))))+
      (h?r(n,v=>b(61+v*83,16,87,105,'none',5,teal,1.3)):'')+
      text(180,145,A+'∶'+Z+' = '+ratio(A,Z)))+
      tabs(0,k,labels(677),178,4,174)+trackR(677,1,n,178,198,136),
      n+' 组，'+label(677,k)+'比 '+A+'∶'+Z+' = '+ratio(A,Z)+'。'+(h?'一框一组。':'合计比较。'),
      '只在纸面核对 2H₂ + O₂ → 2H₂O。氢、氧的相对原子质量取 1 和 16。分子个数比 2∶1，质量比 4∶32 = 1∶8。'];
  });
  add(727,'','拖乙样品的总质量，再切换到铁含量放大图。让两条铁量线对齐，比较样品总量。',[C('比较',['整样','铁量'])],(n,k)=>{
    return [plate()+tap(1,1-k,b(7,7,346,151,paper)+by([100,n],(a,j)=>at(39,34+65*j,text(0,14,j?'乙':'甲',45)+
      (k?'':bar(30,-4,a*2.2,26,muted))+bar(30,-4,a*(j?.25:.2)*(k?8.8:2.2),26,j?teal:blue)+
      text(141,42,'总量 '+a+' g · 铁 '+a*(j?.25:.2)+' g',220)))+
      dash(69+20*(k?8.8:2.2),25,69+20*(k?8.8:2.2),122,ochre))+
      grip(69+n*2.2,106,0,2.2)+tabs(1,k,['整样','铁量'],178),
      '乙 '+n+' g，含铁 '+n/4+' g，较甲 '+mag(n/4-20)+' g。'+(k?'放大铁量。':'比较整样。'),
      '甲含铁 100 × 20% = 20 g。乙含铁率为 25%，相同铁量需要 20 ÷ 25% = 80 g。'];
  });
  const stock=(x,y,w,m,a,c,s)=>at(x,y,text(24,17,s,62)+bar(65,0,w,23,paper)+bar(65,0,w*a/m,23,c)+text(99+w,17,fmt(a,2),57));
  add(563,'','点样品切换记录，拖动报告的铁量标记，与实际可能含铁的部分对照。',[C('核查',['分栏','叠合'])],(k,n,h)=>{
    const a=k?100:80,z=k?n:48;
    return [plate()+tap(2,1-h,stock(9,12,210,100,a,muted,'样品')+
      stock(9,63,210,100,k?70:48,teal,k?'成分':'含铁')+
      (h?dash(74+2.1*z,14,74+2.1*z,141,ochre):stock(9,116,210,100,z,k&&z>70?blood:orange,'铁量'))+
      (k?dash(221,43,221,143,blue):''))+
      (k?grip(74+n*2.1,123,1,2.1):text(172,149,'样品含铁 60%',131))+
      tabs(0,k,['80 g 样品','百克报告'],178,4,200)+tabs(2,h,['分栏','叠合'],178,205,150),
      label(563,k)+' · '+(h?'叠合。':'分栏。')+'铁 '+z+' g。'+(k?z>70?'超出含铁成分质量。':'未超过上限，还须核实含铁率。':'80 × 60% = 48 g。'),
      '铁元素的质量不能超过全部含铁成分的质量。填报滑块只用于百克报告，不能拿样品总质量当作铁量。'];
  });
  add(662,'','点纯矿物含铁率，拖矿物占比。把报告标记移到整份含铁率，检查是否超出纯矿物上限。',[R('报告值',0,100,74,'%')],(k,n,a)=>{
    const v=k?70:65,z=v*n/100;
    return [plate()+stock(9,17,210,100,v,blue,'纯矿物')+
      stock(9,65,210,100,z,teal,'整样')+stock(9,113,210,100,a,a>v?blood:tan,'报告')+
      dash(74+v*2.1,12,74+v*2.1,151,ochre)+grip(74+a*2.1,127,2,2.1)+
      tabs(0,k,labels(662),178,3,146)+trackR(662,1,n,178,171,163),
      v+'% × '+n+'% = '+fmt(z)+'%。报告 '+a+'% '+(a>v?'超过矿物本身的上限。':a===z?'与整样相符。':'与整样不同。'),
      '其他成分不含铁。即使矿物占比达到 100%，整份样品的含铁率也不能高于纯矿物的含铁率。'];
  });
  for(const i of [765,769])add(i,'','拖末批占比，点批次图拆分或合并。核对依据是本批总量还是所有批次之和。',[C('观察',['分开','合并'])],(k,n,h)=>{
    const lime=i===765,m=lime?40:k?180:200,f=k?lime?20:100:0,z=m-f,
      v=k?lime?16:60:0,x=z*n/100,unit=lime?' 吨':' g',w=310/m;
    return [plate()+tap(2,1-h,b(8,9,344,148,paper)+
      by(h?[[m,v+x]]:k?[[f,v],[z,x]]:[[m,x]],([a,u],j)=>at(24,23+53*j,
        bar(0,0,w*a,20,muted)+bar(0,0,w*u,20,j?teal:blue)+
        text(144,41,fmt(u)+' / '+a+unit,244)))+
      (h?bar(24,86,w*v,18,blue)+bar(24+w*v,86,w*x,18,teal)+text(170,140,'合计 '+fmt(v+x)+unit,244):'')+
      (!k&&!h?text(179,118,'其他成分 '+fmt(z-x)+unit,235):''))+
      tabs(0,k,lime?['单批','两批']:['单份','两份'],178,3,139)+trackR(i,1,n,178,167,169),
      (lime?'碳酸钙':'铁')+' · '+label(i,k)+'，末份 '+z+unit+' × '+n+'% = '+fmt(x)+unit+
      '。'+(h?'合计':'分开核算后合计')+' '+fmt(v+x)+unit+'。',
      (k?'首批 '+f+unit+'，占比 '+(lime?80:60)+'%。':'只有一批。')+'不同批次先按本批质量计算目标成分，再按同一单位相加。'];
  });
  add(896,'','拖扣除比例，点含氧层。观察扣走的水和随水扣走的氧，计算剩余样品的含氧率。',[C('对照',['样品','扣除'])],(k,n,h)=>{
    const m=k?60:90,v=m*.6*n/100,z=(k?38:57)-v*8/9,w=m-v;
    return [plate()+tap(2,1-h,b(9,8,342,147,paper)+
      by([[w,v],[z,v*8/9]],([a,d0],j)=>at(22,20+j*59,
        bar(0,0,315*(a+d0)/m,21,ice)+bar(0,0,315*a/m,21,j?teal:blue)+
        (h?bar(315*a/m,0,315*d0/m,21,orange):'')+
        text(150,42,(j?'氧':'样品')+' · 余 '+fmt(a)+' g，扣除 '+fmt(d0)+' g',268)))+
      text(174,150,'剩余含氧 '+fmt(z/w*100,2)+'%'))+
      tabs(0,k,labels(896),178,4,174)+trackR(896,1,n,178,203,127),
      label(896,k)+'，'+(h?'突出扣除。':'看剩余。')+'扣水 '+fmt(v)+' g，随水扣氧 '+fmt(v*8/9)+' g。剩余含氧 '+fmt(z/w*100,2)+'%。',
      '水占原样质量 60%，水中氧占 8/9。原样氧分别为 57 g 和 38 g。扣除水后，含氧率的分子、分母都要改。'];
  });
  add(940,'','拖矿石总量与氧化铁比例，点图展开组成，沿颜色追踪理论铁量。',[C('分解',['分列','叠合'])],(n,k,h)=>{
    const a=n*k/100,z=a*.7;
    return [plate()+tap(2,1-h,stock(9,21,210,160,n,muted,'矿石')+
      stock(9,70,210,160,a,teal,'氧化铁')+stock(9,119,210,160,z,orange,'铁')+
      (h?by([[a,teal],[z,orange]],([u,c],j)=>bar(74,21+j*8,u*210/160,8,c))+
        bar(74,70,z*210/160,8,orange)+dash(74+z*210/160,19,74+z*210/160,145,ochre):''))+
      twin(940,n,k),
      '矿石 '+n+' kg，氧化铁 '+a+' kg，理论铁量 '+fmt(z)+' kg。'+(h?'叠合查看来源。':'各层单列。'),
      '其他成分不含铁，氧化铁中铁占 70%。理论铁量是矿石质量乘氧化铁占比再乘 70%，不等于所得块体全部质量。'];
  });
  add(827,'','拖时间点和记录间隔。点折线切换到分段图，观察相同增量是否一定意味着相同速率。',[R('后段耗时',1,4,2,'格'),C('图层',['总量','分段'])],(n,a,h)=>{
    const xs=[34,130,130+48*a],v=[3,9,15],u=n-1,pts=xs.map((x,j)=>[x,140-v[j]*8]);
    return [plate()+tap(2,1-h,graph(10,82,340,71,7)+
      (h?by([0,1],j=>b(xs[j]+1,140-21*6/(j?a:2),xs[j+1]-xs[j]-2,21*6/(j?a:2),j?sea:mint,3))+
        text(80,127,'3',68)+text((xs[1]+xs[2])/2,133,fmt(6/a),42):poly(pts,teal,3))+
      by(pts,([x,y],j)=>tap(0,j+1,spot(x,y,j===u?orange:teal,7)+text(x,157,j+1,25)))+
      target(...pts[u],12))+
      tabs(0,u,['3 mL','9 mL','15 mL'],180,5,187,1)+rail(1,a,1,4,180,216,116),
      '第 '+n+' 次 '+v[u]+' mL。'+(h?'按每格计算。':'按累计体积观察。')+
      '前段 2 格，后段 '+a+' 格。两段平均速率'+(a===2?'相同。':'不同。'),
      '三次示例记录在同一侧。两段增加量都是 6 mL，平均速率要分别除以对应的时间间隔。点示总量，柱示分段平均速率。'];
  });
  for(const i of [828,833])add(i,'','拖右侧记录，点图叠加理论分界。对照同条件氢气和氧气的总体积、体积差以及预计值。',[C('对照',['读数','理论线'])],(...v)=>{
    const first=i===828,s=first?2*v[0]:v[0]?40:28,z=first?v[0]:v[1],k=v.at(-1),u=first?'格':'mL',y=n=>135-2.8*n;
    return [plate()+tap(first?1:2,1-k,by([s,z],(n,j)=>at(26+91*j,0,
      b(0,17,63,119,paper,5,slate)+b(2,y(n),59,2.8*n,j?sea:teal,2)+
      r(9,q=>l(54,y(5*q),62,y(5*q),slate,1.5))+text(31,155,(j?'O₂ ':'H₂ ')+n,82)))+
      (k?dash(12,y(s/2),197,y(s/2),ochre)+l(22,y(s),22,y(s/2),ochre,3):'')+
      panel(218,18,132,'合计',s+z+' '+u)+panel(218,89,132,first?'相差':'实测 − 预计',first?z+' 格':mag(z-s/2)+' mL'))+
      grip(179,y(z),first?0:1,-2.8,true)+
      (first?trackR(i,0,z,179,22,142):tabs(0,v[0],labels(i),179,4,177))+
      tabs(first?1:2,k,['读数','理论线'],179,183,171),
      (k?'理论线':'原记录')+' · 氢气 '+s+' '+u+'，氧气 '+z+' '+u+'。'+(first?'合计 '+3*z+' 格。':'实测与预计之差 '+mag(z-s/2)+' mL。'),
      '同温同压下的水分解记录只作数据比较，理论体积比为 2∶1。若两份严格符合比例，则相差的量等于较小的一份。'];
  });
  return labs;
})();
