// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const explorer894Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,person,tree}=projectLabKit('explorer894');
  const presets=[
    [R("经过",0,6,3,"s"),C("参照物",["朋友","乘客"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["岸边树","小船"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["站牌","客车"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["月亮","云"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["河岸","小船"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["站牌","车厢"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["站台","列车"],0)],
    [R("经过",0,6,3,"s"),C("参照物",["前车","后车"],0),R("前车速度",2,6,4,"m/s")],
    [R("经过",0,6,3,"s"),C("参照物",["接力乙","接力甲"],0),R("接力乙速度",2,6,5,"m/s")],
    [C("乙每秒",["东 3 格","东 2 格","西 3 格"],0),R("观察到",0,5,3,"秒")],
    [{"name":"时刻","min":8,"max":16,"start":11,"unit":"时","step":1,"ms":4500},C("变化方式",["平移","原地展宽"],0)],
    [R("帧序",0,100,83,"%"),C("片段",["共同右移","乙另向上"],1),C("视角",["原画面","锁定刻痕"],0)],
    [R("转角",0,360,90,"°",15),C("视角",["远处固定视角","随地面转动"],0)],
    [R("转角",0,360,90,"°",15),C("视角",["以太阳为中心","随地球平移"],0)],
    [R("旋转角",0,360,60,"°",10),C("跟踪",["叶尖","轴心"],0)],
    [R("转角",0,360,360,"°",15),R("外半径",3,8,6,"cm")],
    [R("帧",0,4,2),C("过程",["直接经过","中途折返"],0)],
    [C("轨迹",["直线","弯路","滚动"],1),R("位置",0,10,6,"格")],
    [C("轨迹",["直线","弯路","滚动"],2),R("位置",0,10,6,"格")],
    [R("照片数",2,9,2,"张"),C("实际路径",["直线","弯线"],1),C("显示",["仅照片","完整路径"],1)],
    [R("列（从左）",1,7,7),R("行（从上）",1,5,5)],
    [R("列（从左）",1,7,2),R("行（从上）",1,5,4)],
    [R("向上绕行",0,4,2,"格"),C("路线",["绕行","中途折返"],0)],
    [R("真实移动",2,10,6,"格"),C("起点",["车尾","车头"],0),C("终点",["车尾","车头"],1)],
    [R("时刻",0,16,3,"拍")],
    [R("累计转角",0,1080,360,"°",45)],
    [C("车轮",["可转动","被固定"],0),C("轮与车身",["留空","卡住"],0),R("尝试转动",0,360,80,"°",10)],
    [{"name":"试行时间","min":0,"max":4,"start":2,"unit":"秒","step":0.2,"ms":4500},C("右上轮",["装正","卡住"],0),C("前轴",["接上","缺失"],0)],
    [R("经过",1,8,4,"s"),C("起点",["相同","乙领先 10 m"],0)],
    [R("经过",1,8,8,"s"),C("起点",["相同","乙领先 10 m"],0)],
    [R("经过",1,8,6,"s"),C("起点",["相同","乙领先 10 m"],0)],
    [R("速度",1,40,5,"m/s"),C("时间尺度",["1 秒","1 分钟","1 小时"],0)],
    [R("速度",1,40,5,"m/s"),C("时间尺度",["1 秒","1 分钟","1 小时"],2)],
    [R("速度",1,40,20,"m/s"),C("时间尺度",["1 秒","1 分钟","1 小时"],1)],
    [R("路程",16,160,80,"m",8),R("总时间",5,40,20,"s")],
    [R("路程",20,200,100,"m",10),R("总时间",20,160,80,"s",4)],
    [R("全程",1,240,120,"m"),R("总时长",1,60,30,"s"),C("标注",["原量","计算值"],0)],
    [R("路程",1,120,60,"m"),R("运行时间",1,24,12,"s"),C("标注",["原量","计算值"],0)],
    [R("两线间距",1,100,50,"m"),R("计时",1,20,10,"s"),C("标注",["原量","计算值"],0)],
    [R("秒表",0,12,5,"秒"),C("记录",["30 米直道","同跑 12 秒","同跑 10 秒"],0)],
    [R("经过",1,6,3,"小时"),C("速度单位",["千米/时","米/秒"],0)],
    [R("中点时刻",1,8,4,"s"),C("计算段",["前 20 cm","后 20 cm"],0)],
    [C("路段",["第一段","第二段","第三段"],0),R("纵轴每格",1,5,2,"米")],
    [R("半分钟数",0,10,5,"格"),R("长针",0,29,12,"s")],
    [R("时间",0,1.2,0.4,"s",0.1),C("状态",["竖直上抛","自由下落"],0)],
    [R("时间",0,1.2,0.6,"s",0.1),C("状态",["竖直上抛","自由下落"],1)],
    [R("第几秒",1,9,5,"s")],
    [C("记录",["逐渐加速","逐渐减速","保持匀速"],0),R("时刻",1,5,3,"秒")],
    [C("记录",["逐渐加速","逐渐减速","保持匀速"],1),R("时刻",1,5,3,"秒")],
    [R("终点序号",2,5,4),C("起点",["相邻前点","第一点"],0)],
    [R("终点序号",2,5,3),C("起点",["相邻前点","第一点"],0)],
    [R("松手后",0,4,1,"s"),C("对象",["小车","静放的书"],0)],
    [R("经过时间",0,5,3,"s"),C("情境",["静止课桌","松杆后的球"],1)],
    [R("离脚后",0,4,2,"s",0.5),C("地面",["草地","理想无阻力"],0)],
    [{"name":"时间","min":0,"max":6,"start":3,"unit":"s","step":0.25,"ms":4500},R("减速大小",0,2,1,"m/s²",0.25)],
    [R("回升角度",0,75,30,"°",5)],
    [R("时刻",0,3,2.5,"s",0.1),C("参照",["地面","车体"],0)],
    [R("经过",0,0.5,0.3,"s",0.1),C("小车",["突然向右起步","向右行驶后停下"],0),C("参照物",["地面","小车"],0)],
    [R("停下后",0,100,60,"ms",10),R("起初速度",0,1,0.6,"m/s",0.1)],
    [R("变化后的时刻",0,5,2,"拍"),C("变化",["小车启动","小车停住"],0)],
    [C("情境",["悬挂招牌","球已离手"],0),R("所示力",1,8,4,"N")],
    [C("记录",["甲推乙","乙推甲","两句并看"],0)],
    [C("动作",["手推箱子","脚向后蹬地"],0),R("作用力大小",1,10,6,"N")],
    [C("研究对象",["车厢","车头"],0)],
    [R("按压力",0,20,15,"N"),C("研究对象",["手","桌面","同时看"],2)],
    [C("关注",["跑鞋","地面","两者"],2)],
    [C("来源",["地球吸引","蹦床回弹","桌面摩擦"],0)],
    [C("观察部位",["手","脚"],0)],
    [C("红色箭头",["钟受重力","钟压桌面"],0)],
    [C("受力对象",["灯","箱子"],0),C("图层",["两力","只看一个力"],0)],
    [R("水的质量",0,0.5,0.25,"kg",0.05)],
    [C("运动状态",["静止","匀速向上","匀速向下"],0),R("钩码重力",1,6,3,"N")],
    [C("受力者",["同一板","两辆车"],0),R("作用线间距",0,6,3,"cm")],
    [R("右拉力",1,6,4,"N"),R("错开距离",0,6,2,"cm")],
    [R("箭长格数",1,6,4),C("作用点",["中间","边缘"],0),C("方向",["右","左"],0)],
    [R("图上长度",0,7,3.5,"cm",0.5),C("每厘米表示",["4 N","5 N"],0)],
    [R("离轴距离",0.1,1,0.8,"m",0.1),R("推力",2,8,5,"N"),R("夹角",30,90,90,"°",15)],
    [R("附加质量",0,4,1,"份"),C("位置",["右边","左边"],0)],
    [C("人站在",["左侧","右侧"],0),C("车受力",["向右","向左"],0),R("力的大小",1,12,6,"N")],
    [C("站位",["左侧","右侧"],0),C("动作",["推","拉"],0)],
    [R("右向推力",0,12,11,"N"),R("左向推力",0,12,7,"N"),C("额外右推",["无","1 N"],0)],
    [R("已知向东拉力",1,10,9,"N"),R("合力",-8,8,4,"N")],
    [R("已知力",-9,9,-5,"N"),R("等效合力",-4,4,2,"N")],
    [R("向左阻力",2,16,9,"N"),R("第二个右向力",1,10,7,"N")],
    [R("向上阻力",0,8,4,"N")],
    [R("水平阻力",1,10,8,"N")],
    [R("甲牵引力",5,20,12,"N"),R("乙牵引力",0,25,19,"N")],
    [R("发动机推力",0,4,3," 格"),C("相对空气",["向右","向左"],0)],
    [R("回放进度",0,100,42,"%"),C("开口朝向",["向左","向右"],0),C("视野",["完整","缺气流图"],0)],
    [R("记录序号",1,4,2),C("相邻两极",["异名","同名"],0)],
    [C("时刻",["接触前","接触中","接触后"],1),C("结果",["接住球","等速反弹"],0)],
    [R("每侧推进",0,5,3,"cm")],
    [R("画面编号",0,4,2),C("观察",["起跑","落垫"],0)],
    [R("甲球看了",1,3,2,"拍"),R("乙球看了",1,3,1,"拍")],
    [R("下陷",0,8,4,"cm"),C("观察",["球受力","网受力","两者"],0)],
    [C("观察时刻",["加载前","加载时","卸载后"],1),C("观察材料",["甲","乙","丙"],0)],
    [R("相对原长",-6,6,4,"cm"),C("观察",["保持","恢复到原长"],0)],
    [R("相对原长",-6,6,-4,"cm"),C("观察",["保持","恢复到原长"],0)],
    [R("保持长度",8,12,11,"cm")],
    [R("指针格数",0,5,2,"格"),C("细分",["原始","每格再平分"],0)],
    [R("箱速",0,4,2,"m/s"),R("带速",0,5,3,"m/s")],
    [C("书相对桌面",["向右滑","向左滑"],1),R("摩擦力大小",1,5,3,"N")],
    [R("共同加速度",0,3,2,"m/s²",0.5),R("经历时间",0,1,0.5,"s",0.1)],
    [C("情形",["轻推盒子","放在斜面"],0),R("推力或沿坡分力",1,5,1,"N")],
    [R("水平推力",0,12,6,"N")],
    [R("水平推力",0,20,6,"N"),R("最大静摩擦力",4,18,10,"N")],
    [R("记录时刻",0,7,2,"s",0.5),C("绳方向",["水平","向上倾斜 30°"],0)],
    [C("第二次",["未加码","加码"],1)],
    [R("回放位置",0,100,30,"%"),C("载荷",["空载","加钩码"],0)],
    [R("测试进度",0,100,71,"%"),C("乙载荷",["与甲相同","增加"],0)],
    [C("支承",["直接滑动","滚筒","气垫"],1),R("示意转角",0,180,45,"°",15)],
    [C("轮轴",["发涩","转动顺畅"],0),C("支承方式",["滚动","拖底"],0)],
    [C("选部位",["把手","箱底"],0),C("把手",["光滑","有纹理"],1),C("箱底",["无轮","有轮"],1)],
    [C("关注部位",["轮缘","轮轴"],0),R("转角",0,180,30,"°",15)],
    [R("移动距离",1,5,3,"m")],
    [R("移动距离",0,6,2,"格"),C("轮子状态",["锁住","放开"],0)],
    [R("升高",0,0.9,0.45,"m",0.09),R("平移",0,3,1,"m",0.1)],
    [R("升高",0,1,0.5,"m",0.1),R("平移",0,3,1,"m",0.1),C("次序",["先上提","先平移"],0)],
    [R("升高",0,40,20,"m",4),R("线路水平投影",0,30,15,"km",0.1)],
    [R("升高",0,3,1.5,"m",0.3),R("平移",0,3,1,"m",0.1)],
    [R("受推",0,5,3,"m"),R("滑行",0,5,2,"m")],
    [R("之前空程",0,0.4,0.2,"m",0.05),C("计算区间",["稳定段","错把空程计入"],0)],
    [R("目标有用功",9,36,18,"J",1.8),R("最低效率",25,100,75,"%"),R("输入 / 有用",1,4,1.5,"倍",0.1)],
    [R("目标有用功",45,180,90,"J",9),R("最低效率",25,100,75,"%"),R("输入 / 有用",1,4,1.5,"倍",0.1)],
    [R("质量",1,4,3,"kg"),R("速度",0,5,3,"m/s"),R("阻力",1,5,2,"N")],
    [R("终点高度",3,8,6,"米"),R("零高度",0,2,1,"米")],
    [R("两段夹角",50,160,70,"°",5),C("剖面",["骨","支点","肌肉"],2)],
    [R("两段夹角",50,160,110,"°",5),C("剖面",["骨","支点","肌肉"],0)],
    [R("两段夹角",50,160,130,"°",5),C("剖面",["骨","支点","肌肉"],1)],
    [R("两段夹角",50,160,80,"°",5),C("剖面",["骨","支点","肌肉"],1)],
    [R("两段夹角",50,160,140,"°",5),C("剖面",["骨","支点","肌肉"],2)],
    [R("两段夹角",50,160,100,"°",5),C("剖面",["骨","支点","肌肉"],2)],
    [R("两段夹角",50,160,90,"°",5),C("剖面",["骨","支点","肌肉"],1)],
    [R("两段夹角",50,160,100,"°",5),C("剖面",["骨","支点","肌肉"],0)],
    [R("两段夹角",50,160,150,"°",5),C("剖面",["骨","支点","肌肉"],2)],
    [R("屈曲角",0,125,85,"°",5),C("关注",["屈曲侧","伸展侧","肘关节"],0)],
    [R("屈曲角",0,125,100,"°",5),C("关注",["屈曲侧","伸展侧","肘关节"],0)],
    [R("屈曲角",0,125,40,"°",5),C("关注",["屈曲侧","伸展侧","肘关节"],0)],
    [R("屈曲角",0,125,75,"°",5),C("关注",["屈曲侧","伸展侧","肘关节"],0)],
    [R("转角",-35,35,10,"°",5),C("突出",["关节面","软骨","关节囊","关节腔"],0)],
    [R("转角",-35,35,10,"°",5),C("突出",["关节面","软骨","关节囊","关节腔"],1)],
    [R("转角",-35,35,10,"°",5),C("突出",["关节面","软骨","关节囊","关节腔"],2)],
    [R("示意角度",0,65,35,"°"),C("观察层",["关节囊","关节腔","骨面"],0)],
    [R("屈曲程度",0,55,35,"°",5),C("图层",["姿态","量角"],0)],
    [R("翼的方向",-40,45,25,"°",5),C("突出",["支撑","动力"],0)],
    [R("弯折角",0,120,35,"°")],
    [R("沿路径",0,4,3),C("图层",["结构","信息"],0)],
    [R("沿路径",0,4,2),C("图层",["结构","信息"],0)],
    [R("沿路径",0,4,0),C("图层",["结构","信息"],0)],
    [R("沿路径",0,4,1),C("图层",["结构","信息"],0)],
    [R("裸眼会聚偏移",-1,1,-1,"格"),C("附加透镜",["无","凹透镜","凸透镜"],0)],
    [R("裸眼会聚偏移",-1,1,0,"格"),C("附加透镜",["无","凹透镜","凸透镜"],0)],
    [R("裸眼会聚偏移",-1,1,1,"格"),C("附加透镜",["无","凹透镜","凸透镜"],0)],
    [C("模型部件",["物体","凸透镜","光屏"],1),R("物体高度",10,45,30,"格",5)],
    [C("模型部件",["物体","凸透镜","光屏"],2),R("物体高度",10,45,30,"格",5)],
    [R("横向错开",-40,40,25,"格",5),C("端点",["有箭头","去掉箭头"],0)],
    [C("传声",["空气传声","骨传声"],0),R("跟踪段",0,4,1)],
    [C("传声",["空气传声","骨传声"],0),R("跟踪段",0,4,2)],
    [R("环节",1,4,2),C("声源",["近","远"],0)],
    [R("转动双耳",-2,2,0,"格"),C("铃声位置",["左边","正前","右边"],0)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],4),C("追踪",["整体","营养物质","氧"],0)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],0),C("追踪",["整体","营养物质","氧"],1)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],1),C("追踪",["整体","营养物质","氧"],2)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],2),C("追踪",["整体","营养物质","氧"],1)],
    [C("活动结构",["小肠","肺","心脏和血管","骨骼肌","神经系统"],3),C("追踪",["整体","营养物质","氧"],2)],
    [C("交换站",["肺泡","小肠","体组织","肾"],1),C("查物质",["氧","葡萄糖","尿素","残渣"],0)],
    [C("交换站",["肺泡","小肠","体组织","肾"],2),C("查物质",["氧","葡萄糖","尿素","残渣"],0)],
    [C("交换站",["肺泡","小肠","体组织","肾"],3),C("查物质",["氧","葡萄糖","尿素","残渣"],0)],
    [R("位置编号",0,6,0),C("切换图层",["看食物","看消化腺"],0)],
    [R("位置编号",0,6,4),C("切换图层",["看食物","看消化腺"],1)],
    [R("位置编号",0,6,4),C("切换图层",["看食物","看消化腺"],0)],
    [R("位置编号",0,6,3),C("切换图层",["看食物","看消化腺"],0)],
    [R("位置编号",0,6,2),C("切换图层",["看食物","看消化腺"],1)],
    [R("位置编号",0,6,5),C("切换图层",["看食物","看消化腺"],0)],
    [R("沿图走",0,5,1),C("通路",["空气","食物"],0)],
    [R("咬合",0,3,1),C("舌",["放松","推向咽"],0)],
    [R("咬合",0,3,1),C("舌",["放松","推向咽"],1)],
    [C("食物外形",["一整块","两小块","四小块"],1),C("分子示意",["长链","短链","单体"],0)],
    [C("食物外形",["一整块","两小块","四小块"],0),C("分子示意",["长链","短链","单体"],0)],
    [C("食物外形",["一整块","两小块","四小块"],2),C("分子示意",["长链","短链","单体"],0)],
    [R("褶起个数",1,7,4),R("高度",0,50,35,"格",5)],
    [R("取景层",1,4,1),R("层间距",0,8,3,"格"),C("辅助名称",["显示","隐藏"],0)],
    [R("取景层",1,4,3),R("层间距",0,8,3,"格"),C("辅助名称",["显示","隐藏"],0)],
    [R("标线终点",0,4,0),C("图层",["模拟视野","轮廓描图","图文叠加"],0),C("取景",["原位","平移视野"],0)],
    [R("标线终点",0,4,1),C("图层",["模拟视野","轮廓描图","图文叠加"],1),C("取景",["原位","平移视野"],0)],
    [C("细胞形态",["上皮细胞","肌细胞","神经细胞","白细胞"],0),C("结构",["完整外形","细胞核","细胞边界"],0),R("细节",1,3,2)],
    [C("细胞形态",["上皮细胞","肌细胞","神经细胞","白细胞"],1),C("结构",["完整外形","细胞核","细胞边界"],0),R("细节",1,3,2)],
    [C("细胞形态",["上皮细胞","肌细胞","神经细胞","白细胞"],3),C("结构",["完整外形","细胞核","细胞边界"],0),R("细节",1,3,2)],
    [C("细胞形态",["上皮细胞","肌细胞","神经细胞","白细胞"],2),C("结构",["完整外形","细胞核","细胞边界"],0),R("细节",1,3,2)],
    [C("尺度",["手臂","肌肉","肌细胞"],0)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],0),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],0),C("图层",["外缘","基质","内部结构"],0)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],2),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],3),C("图层",["外缘","基质","内部结构"],1)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],0),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],4),C("图层",["外缘","基质","内部结构"],2)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],3),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],0),C("图层",["外缘","基质","内部结构"],2)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],0),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],1),C("图层",["外缘","基质","内部结构"],0)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],3),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],5),C("图层",["外缘","基质","内部结构"],0)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],1),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],2),C("图层",["外缘","基质","内部结构"],2)],
    [C("切换对象",["叶肉","鳞片叶内表皮","有色果肉","动物细胞"],1),C("定位结构",["细胞核","细胞膜","细胞壁","液泡","叶绿体","线粒体","细胞质"],3),C("图层",["外缘","基质","内部结构"],2)],
    [C("取景部位",["绿色叶肉","鳞片叶内表皮","根尖非绿色区"],0),R("取景位置",1,6,2),C("观察层",["组织","放大细胞","分工示意"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],1),R("拉开间距",0,8,4,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],0),R("拉开间距",0,8,5,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],3),R("拉开间距",0,8,3,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],0),R("拉开间距",0,8,0,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("切面层",["上表皮","栅栏组织","海绵组织","下表皮"],2),R("拉开间距",0,8,3,"格"),C("观察窗",["组织","细胞","整片叶"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],2),R("阶段",0,4,2),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],1),R("阶段",0,4,2),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],3),R("阶段",0,4,2),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],2),R("阶段",0,4,4),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],1),R("阶段",0,4,3),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],0),R("阶段",0,4,0),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],0),R("阶段",0,4,3),C("计数层",["完整细胞","标出细胞核"],0)],
    [C("过程",["细胞分裂","细胞长大","细胞分化","细胞更新"],2),R("阶段",0,4,1),C("计数层",["完整细胞","标出细胞核"],0)],
    [R("示意阶段",1,3,3,"段"),C("查看",["肌细胞","神经细胞","根尖"],0)],
    [R("阶段",1,4,2),R("起始染色体数",2,6,4,"条",2),C("标记",["按来源","标着丝粒"],0)],
    [R("阶段",1,4,4),R("起始染色体数",2,6,4,"条",2),C("标记",["按来源","标着丝粒"],0)],
    [R("分裂轮数",0,4,2,"轮"),R("原细胞染色体",2,16,12,"条",2)]
  ];
  const routes={
    246: ["physics.jiaoke8-upper-platform","从站台与车厢解释相反的运动描述", 0],
    259: ["physics.jiaoke8-upper-review","用岸边景物的相对运动复查速度计算", 1],
    371: ["physics.relative-motion-pair","用同一对物体互换参照说明相对运动", 2],
    422: ["physics.sk8u-cloud-moon","交换云和月亮的参照关系再描述运动方向", 3],
    472: ["physics.sk8u-river-verse","把诗中的轻舟与山景改写成相对位置变化", 4],
    491: ["physics.sk8u-train-window","由车窗中的相对位置判断结论能说到哪一步", 5],
    508: ["physics.state-the-reference-object-before-claiming-an-object-moves-or-stays-still","说明相对哪个参照物后再判断位置是否变化", 6],
    2534: ["science.describe-position-and-motion-type","按时间和参照物描述位置与运动方式", 4],
    280: ["physics.jiaoke8-upper-together","用间距和方位判断相对静止", 7],
    468: ["physics.sk8u-relay-position","从接力队员的间距判断相对运动", 8],
    2814: ["science.relative-motion-from-paired-markers","用两个参照点说明位置改变", 8],
    3150: ["science.r863.011","相对静止要求两者的位置关系保持不变", 9],
    2495: ["science.cloud-movement-fixed-landmark","用不动的地面参照判断云在天空中的位置变化", 10],
    2777: ["science.prepared-micrograph-current-vs-independent-motion","用现成的水景显微影像区分共同漂移和独立运动", 11],
    115: ["physics.distinguish-geostationary-observation-from-a-circular-path-around-earth","区分地面看卫星不动与绕地球的圆周路径", 12],
    225: ["physics.jiaoke8-upper-frame","用不同参考对象描述地面建筑的运动", 12],
    451: ["physics.sk8u-joined-modules","用固定标记辨认共同运动中的相对静止", 12],
    604: ["physics.suke8-lower-sun","从参照中心辨认天文学说的区别", 13],
    42: ["physics.choose-which-part-of-an-everyday-device-a-physics-observation-needs-to-follow","观察生活装置时先确定要跟踪哪一部分", 14],
    377: ["physics.return-position-motion","用中间时刻的位置检验起终点相同是否代表静止", 15],
    482: ["physics.sk8u-snapshot-gap","用两张位置图限定对中间运动过程的判断", 16],
    2728: ["science.motion-mark-track-shape","由多个连续位置判断物体沿直线还是曲线运动", 17],
    2824: ["science.roll-body-translates-and-turns","用轮心和轮边标记区分滚动与只平移", 18],
    2861: ["science.side-push-redirects-moving-cart","用连续点迹判断侧向作用能否改变运动方向", 17],
    3078: ["science.r852.006","多留几帧才能看清弯曲的路径", 19],
    2755: ["science.path-length-bends-vs-endpoint-separation","区分走过的路线长度和起终点之间的直线距离", 20],
    2771: ["science.point-relative-to-reference","按固定参照说明物体在前后左右哪个位置", 21],
    3077: ["science.r852.005","位置相同，走过的路可以不同", 22],
    3026: ["science.r835.078","小车前端和后端的读数差", 23],
    3203: ["science.r864.039","摆动沿一段弧来回，转动可以沿整圈连续绕行", 24],
    628: ["physics.suke9-lower-commutator","从连续位置图读出换向的周期", 25],
    3015: ["science.r835.058","车轮要能转动", 26],
    2806: ["science.reassemble-a-toy-car-using-parts-and-order","按零件位置和顺序拆装玩具小车并试行", 27],
    69: ["physics.compare-motion-graph-steepness-only-on-the-same-distance-and-time-scales","在相同坐标刻度下用路程增量比较图线快慢", 28],
    76: ["physics.compare-runners-speeds-when-their-starting-positions-differ","用起始位置和计时区间判断领先者是否跑得更快", 29],
    250: ["physics.jiaoke8-upper-race","按赛跑条件选择比较快慢的方法", 30],
    427: ["physics.sk8u-convert-rates","把不同时间单位的速度统一再比较", 28],
    93: ["physics.convert-motion-units-by-carrying-both-the-distance-and-time-conversions","把路程和时间的单位同时换算后比较速度", 31],
    283: ["physics.jiaoke8-upper-units","将速度牌上的千米每时换成米每秒", 32],
    480: ["physics.sk8u-sign-speed","根据距离标牌和车速估算剩余行驶时间", 33],
    462: ["physics.sk8u-race-rate","把赛跑成绩换写为每秒通过的路程", 34],
    470: ["physics.sk8u-results-table","按赛程和计时单位复核成绩表的速度栏", 35],
    2515: ["science.compare-trip-speed-after-unit-conversion","按实际起止时刻比较平均速度", 36],
    2789: ["science.race-rules-and-speed-calculation","用公平规则比赛并计算速度", 37],
    2933: ["science.timer-defined-start-finish","为计时试验定义可观察的起点终点并同步测量", 38],
    2512: ["science.compare-speed-time-or-distance","用同距离的用时或同用时的距离比较快慢", 39],
    3063: ["science.r841.001","自行车、列车和客机的大致速度", 40],
    419: ["physics.sk8u-bubble-splits","由气泡的累计计时还原分段速度", 41],
    3151: ["science.r863.012","路程时间图的斜率表示快慢", 42],
    374: ["physics.resolve-a-mechanical-stopwatch-reading-from-both-dials","合读机械秒表的分针与两圈秒数", 43],
    359: ["physics.read-vertical-energy-cycle-at-turning-point","用时刻记录辨认竖直往返运动中的转折点", 44],
    415: ["physics.sk8u-apple-trace","从等时曝光照片辨认下落过程中的速度变化", 45],
    188: ["physics.infer-resultant-from-straight-train-stages","按列车直线行驶的阶段判断合力是否为零", 46],
    2987: ["science.r835.001","喷气推力与运动变化", 47],
    3019: ["science.r835.065","从滚动到停下", 48],
    2784: ["science.push-changes-speed-matched-span","用等时运动记录判断外加推力是否改变快慢", 49],
    2785: ["science.push-pull-changes-motion-direction","用受力前后记录判断推拉怎样改变运动", 50],
    116: ["physics.distinguish-inertia-from-a-force-in-motion-explanations","改写把惯性说成额外推力的解释", 51],
    175: ["physics.inertia","牛顿第一定律", 52],
    550: ["physics.suke8-lower-football","用足球离脚后的运动区分推力和惯性", 53],
    2622: ["science.infer-inertia-from-matched-release-trials","从同速对照推断无阻力时的运动", 54],
    185: ["physics.infer-horizontal-motion-from-a-flattened-return-ramp","由回升斜面逐渐放平的思想实验推断运动趋势", 55],
    154: ["physics.explain-inertia-with-frame-and-contact-change","分清参照物与先受力的部件，解释惯性现象", 56],
    528: ["physics.suke8-lower-cart","从地面和小车两种视角解释惯性现象", 57],
    556: ["physics.suke8-lower-habit","用教室里的惯性现象辨析因果说法", 58],
    3374: ["science.r882.057","小车速度突变时，车上物体相对车的偏移取决于原来的运动", 59],
    160: ["physics.force-agent-receiver-contact","先选研究对象，再指出谁对它施力", 60],
    163: ["physics.hand-push-subject","按受力对象改写推手记录", 61],
    167: ["physics.identify-reciprocal-force-participants-when-pushing-off","把主动施力和同时受到的反作用分写成两句话", 62],
    511: ["physics.suke8-lower-agent","从动作描述找施力物体和受力物体", 63],
    577: ["physics.suke8-lower-pair","交换两个对象找相互作用力", 64],
    586: ["physics.suke8-lower-run","分析跑步时脚和地面的作用方向", 65],
    617: ["physics.suke8-lower-types","按施力来源区分三种常见力", 66],
    774: ["physics.trace-wall-contacts-in-pause","从静止姿态图找出不同接触点的施力者", 67],
    108: ["physics.distinguish-balance-forces-from-action-reaction-by-object","用受力对象区分平衡力和相互作用力", 68],
    778: ["physics.two-force-balance-object","用同一受力物体判断平衡力", 69],
    619: ["physics.suke8-lower-vase","画静止花瓶的竖直受力关系", 70],
    565: ["physics.suke8-lower-lift","比较静止与匀速提升时的测力计读数", 71],
    533: ["physics.suke8-lower-collinear","检查两个力能否组成平衡力", 72],
    762: ["physics.test-two-force-balance-by-changing-one-condition","用轻质板的等拉力、错线和转动检验二力平衡", 73],
    197: ["physics.interpret-force-diagram-point-direction-magnitude","用箭头和标注核对力的大小、方向与作用点", 74],
    591: ["physics.suke8-lower-size","用同一比例尺比较力的示意箭头", 75],
    199: ["physics.isolate-the-point-of-application-by-matched-door-pushes","用成对的推门记录检验作用点的影响", 76],
    3300: ["science.r879.066","重力的等效作用点可以落在空心处", 77],
    2787: ["science.push-pull-toward-away-reference","用施力者与物体的相对位置区分推和拉", 78],
    3018: ["science.r835.063","同一只箱子上的推和拉", 79],
    327: ["physics.net-force","共线力的合力", 80],
    369: ["physics.recover-opposing-force-direction","从合力的朝向反推另一个共线力", 81],
    178: ["physics.infer-an-unknown-collinear-force-from-a-calibrated-equivalent-force","以同一效果标定等效力，反求未知共线力", 82],
    574: ["physics.suke8-lower-net","沿受力与运动关系图判断合力", 83],
    541: ["physics.suke8-lower-descent","根据下落状态判断向上的阻力与重力的关系", 84],
    600: ["physics.suke8-lower-steady","辨认静止和匀速直线运动的共同条件", 85],
    615: ["physics.suke8-lower-truck","从匀速阶段求阻力再判断改变后的合力", 86],
    2588: ["science.flight-diagram-air-forces-identify","在简图中区分飞行器的重力、升力、阻力和驱动力", 87],
    2442: ["science.air-release-direction-tethered-model","由固定轨道气球演示读出气流与模型开始运动的相对方向", 88],
    527: ["physics.suke8-lower-cars","从小车相向运动辨认非接触作用", 89],
    13: ["physics.ball-turn-deform","分开记录球的变形和转向", 90],
    161: ["physics.force-effect-shape-or-velocity","根据观察分辨形变与运动状态改变", 91],
    597: ["physics.suke8-lower-start","从起跑动作辨认力的来源与效果", 92],
    3338: ["science.r882.015","研究力的作用，可以从看得见的变化提出问题", 93],
    2567: ["science.elastic-force-returns-on-contact","从变形的弹性物体对接触物施力辨认弹力方向", 94],
    2786: ["science.push-pull-shape-recovery","观察力作用前后并检验去掉力后的形状变化", 95],
    2901: ["science.spring-extension-compare-equal-units","用同一弹簧的伸长量比较不同负载", 96],
    2902: ["science.spring-stored-motion-release-record","用形变与释放后的运动追踪弹性装置的能量变化", 97],
    509: ["physics.stationary-contact-effect","从接触处的变化判断静止物体是否受力", 98],
    588: ["physics.suke8-lower-scale","由测力计相邻数字和格数读力", 99],
    162: ["physics.friction-relative","滑动摩擦力的方向", 100],
    592: ["physics.suke8-lower-slide","判断滑动摩擦力所阻碍的相对运动", 101],
    125: ["physics.distinguish-static-and-sliding-friction-at-a-contact","从接触处是否相对滑动辨认静摩擦", 102],
    191: ["physics.infer-static-friction-from-the-tendency-to-slip","在未滑动时按相对滑动趋势判断静摩擦方向与大小", 103],
    599: ["physics.suke8-lower-static","用静止条件反推静摩擦力", 104],
    810: ["physics.r835.023","静摩擦力的大小与最大静摩擦力", 105],
    321: ["physics.measure-sliding-friction-at-constant-speed","用匀速拉力测滑动摩擦并排除起动峰值", 106],
    537: ["physics.suke8-lower-control","从对照数据区分压力和表面条件", 107],
    2511: ["science.compare-sliding-friction-after-changing-load-on-one-surface","在同一接触面上检验加载对滑动摩擦的影响", 108],
    2602: ["science.friction-surface-same-load","用同载荷的推拉试验比较不同表面的滑动阻碍", 109],
    123: ["physics.distinguish-rolling-supports-from-separating-the-contact-surfaces","用滚动接触或隔开表面分别解释减摩", 110],
    388: ["physics.select-traction-or-friction-reduction-by-function","按部位和任务判断应增大摩擦还是减小摩擦", 111],
    389: ["physics.select-traction-or-reduce-contact-drag","按使用目的区分需要增摩和减摩的接触处", 112],
    555: ["physics.suke8-lower-grip","按用途区分增大摩擦与减小摩擦", 113],
    623: ["physics.suke8-lower-wheels","从行李箱记录比较滚动和滑动阻力", 114],
    3373: ["science.r882.056","把滑动改为滚动，常能降低移动时的阻碍", 115],
    85: ["physics.compare-work-with-aligned-force-and-its-own-displacement","用对应的受力与同方向位移计算机械功", 116],
    135: ["physics.eight-lower-match-vertical-work-across-routes-with-the-same-load","从起终高度核对改走路线后竖直力所做的功", 117],
    497: ["physics.sk8u-water-lift","分清调水线路上的输水距离与提升高度", 118],
    710: ["physics.suke9-upper-lift-work","比较匀速提升同一物体所做的功", 119],
    752: ["physics.sum-the-work-of-one-agent-only-while-its-force-acts","把同一施力者的功按记录分段再合计", 120],
    320: ["physics.measure-pulley-efficiency-with-matched-travel-and-a-stable-pull","用同一匀速段的拉力、绳端路程和载荷高度测效率", 121],
    378: ["physics.reverse-a-mechanical-efficiency-target-into-an-input-work-limit","从机械效率目标反推允许的总功", 122],
    692: ["physics.suke9-upper-efficiency-reverse","用效率反查提升过程需要的总功", 123],
    2674: ["science.kinetic-energy-mass-and-speed","用撞击效果比较动能与质量速度", 124],
    3169: ["science.r863.066","比较重力势能要用共同的高度基准", 125],
    1539: ["biology.bnu-seven-lower-folio-116","区分运动中的支撑和动力", 126],
    1540: ["biology.bnu-seven-lower-folio-117","分清骨骼与运动系统的范围", 127],
    1545: ["biology.bnu-seven-lower-folio-121","把关节归入骨连结", 128],
    1547: ["biology.bnu-seven-lower-folio-123","用角度记录描述关节活动", 129],
    1551: ["biology.bnu-seven-lower-folio-127","区分骨骼肌的肌腹与肌腱", 126],
    1552: ["biology.bnu-seven-lower-folio-129","按位置和动作归类肌肉资料", 130],
    1554: ["biology.bnu-seven-lower-folio-130","用协作关系解释肘部动作", 131],
    1555: ["biology.bnu-seven-lower-folio-131","将肘关节对应到杠杆模型的支点", 132],
    1559: ["biology.bnu-seven-lower-folio-135","整理运动系统结构与作用的对应关系", 133],
    1644: ["biology.bone-joint-muscle-pull-and-lever","用骨的转动与相对肌群说明屈伸", 134],
    2613: ["science.human-joint-muscle-pulls-not-pushes","用可拉动的肌肉模型解释手臂屈伸需要相反方向的拉力", 135],
    2660: ["science.junior-muscle-joint-model","从附着点和支点说明骨骼肌如何产生运动", 136],
    2866: ["science.skeleton-joint-hinge-direction","用铰接模型判断哪些部位弯曲以及运动范围", 137],
    3041: ["science.r835.106","铰链模型能模拟肘关节的哪些动作", 138],
    1546: ["biology.bnu-seven-lower-folio-122","在关节图中配对凸面和凹面", 139],
    1557: ["biology.bnu-seven-lower-folio-133","用关节面的结构解释活动顺畅", 140],
    1929: ["biology.joint-support-and-stability","用关节结构解释灵活性与稳定性", 141],
    3380: ["science.r882.065","关节能稳固连接，也能让接触面灵活转动", 142],
    1558: ["biology.bnu-seven-lower-folio-134","从下蹲姿态图辨认膝部角度变化", 143],
    1696: ["biology.connect-bird-chest-support-and-muscle-to-wing-motion-by-reading-two-diagrams","联读鸟的胸骨、胸肌与翼图解释拍翼", 144],
    3367: ["science.r882.050","节肢动物的硬外骨骼与可动分节可以并存", 145],
    1524: ["biology.bnu-seven-lower-folio-100","区分眼球成像与视觉产生的地点", 146],
    1641: ["biology.bnu-seven-lower-folio-99","在眼球模型中定位视网膜", 147],
    1750: ["biology.eye-layer-match","把眼球剖面中的通光、折光和感光结构配对", 148],
    2404: ["biology.visual-path-optics-retina-brain","用三段路径解释眼球成像到视觉形成", 149],
    1525: ["biology.bnu-seven-lower-folio-101","比较眼球图中的焦点与视网膜位置", 150],
    1569: ["biology.bnu-seven-lower-folio-144","将眼球成像图与模型接收面对照", 151],
    1751: ["biology.eye-model-adjustable-focus-plan","用可调眼球模型检验成像位置和矫正方向", 150],
    2403: ["biology.vision-correction-focus-relative-retina","用焦点相对视网膜的位置辨认近视远视模型", 152],
    1532: ["biology.bnu-seven-lower-folio-108","识别视觉图中的物与像", 153],
    1752: ["biology.eye-screen-mapping","按成像任务对应眼球模型的部件", 154],
    1820: ["biology.illusion-check","用等长纸条复核视觉判断", 155],
    1527: ["biology.bnu-seven-lower-folio-103","在听觉路径中区分外耳中耳和内耳", 156],
    1805: ["biology.hearing-air-vibration-signal-route","沿外耳、中耳、内耳和脑追踪听觉", 157],
    1804: ["biology.hearing-aid-path","按接收、转换和传递解释听觉辅助装置图", 158],
    3327: ["science.r882.003","小兔把耳朵转向声音，和转动整个身体是两种动作", 159],
    1522: ["biology.bnu-seven-lower-folio-1","从一次投篮看多个系统配合", 160],
    1556: ["biology.bnu-seven-lower-folio-132","识别运动中能源与执行系统的配合", 161],
    1560: ["biology.bnu-seven-lower-folio-136","用一项活动串联人体不同系统", 162],
    1592: ["biology.bnu-seven-lower-folio-33","分清运输系统与其他系统的协作", 163],
    1976: ["biology.movement-coordination-supporting-systems","用动作与供氧图说明运动中的多系统协作", 164],
    1573: ["biology.bnu-seven-lower-folio-16","追踪淀粉消化的最终去向", 165],
    1617: ["biology.bnu-seven-lower-folio-72","连接消化呼吸和循环的能量任务", 166],
    1618: ["biology.bnu-seven-lower-folio-73","辨别代谢废物与消化道残渣", 167],
    1708: ["biology.digestive-site-and-nutrient-journey","按运输路径追踪典型营养物质的消化与吸收", 165],
    1523: ["biology.bnu-seven-lower-folio-10","辨认食物经过的连续管道", 168],
    1533: ["biology.bnu-seven-lower-folio-11","给消化腺和分泌物配对", 169],
    1574: ["biology.bnu-seven-lower-folio-17","在消化路线中定位主要吸收部位", 170],
    1587: ["biology.bnu-seven-lower-folio-29","按消化和吸收两类任务整理复习卡", 171],
    1709: ["biology.digestive-tract-versus-glands","分画食物通路和消化液进入消化道的路线", 172],
    2372: ["biology.swallowed-seed-route","区分未分解食物残渣的去向和营养物质的吸收", 173],
    1611: ["biology.bnu-seven-lower-folio-64","将气流路径与食物流向区分开", 174],
    1572: ["biology.bnu-seven-lower-folio-15","将牙齿和舌的机械作用分开", 175],
    1975: ["biology.mouth-task-split","根据动作词区分牙齿和舌在口腔中的分工", 176],
    1553: ["biology.bnu-seven-lower-folio-13","区分小碎块与小分子", 177],
    1564: ["biology.bnu-seven-lower-folio-14","辨别咀嚼感受和成分解释", 178],
    2155: ["biology.physical-digestion-versus-enzymatic-breakdown","用分子和颗粒的不同变化辨认消化方式", 179],
    1707: ["biology.digestive-absorption-villi","用小肠绒毛解释吸收效率", 180],
    1945: ["biology.locate-stomach-wall-tissues-by-their-position-relative-to-the-lumen","用胃壁图把靠近内腔的组织和外层位置对应起来", 181],
    2002: ["biology.north-r358-digestive-steps","按组成关系排列消化系统的结构层次", 182],
    2332: ["biology.suke-r356-oocyte-structure","用局部标注区别细胞的组成和器官名称", 181],
    1495: ["biology.animal-cell-layer-shape-evidence","从平展的动物细胞装片辨认基本结构", 183],
    2095: ["biology.pep7u-inside-cheek-cell","对照口腔上皮细胞图认清边界和内部", 184],
    1781: ["biology.form-vs-common","从细胞形态的差异提出结构共性问题", 185],
    1994: ["biology.north-r358-animal-cell-table","把动物细胞的外形差异与共有结构分栏", 186],
    2041: ["biology.north-r358-shared-and-varied","给细胞小结的多样性与统一性各配一例", 187],
    2113: ["biology.pep7u-shape-and-basic-parts","把动物细胞的形状和基本结构分栏比较", 188],
    2396: ["biology.varied-cells-shared-unit","从不同外形的细胞图找出共同的结构层次", 188],
    2102: ["biology.pep7u-muscle-caption-scale","依据图注判断同一生物的整体和局部", 189],
    1654: ["biology.cell-model-structure-position-check","用结构与位置核验可解释的细胞模型", 190],
    2013: ["biology.north-r358-inside-vacuole","把果实细胞中有色细胞液标到液泡里", 191],
    2022: ["biology.north-r358-model-legend","依据图例认清细胞模型中各形状的含义", 192],
    2025: ["biology.north-r358-nucleus-and-whole","按细胞核的作用理解“控制中心”", 193],
    2054: ["biology.north-r358-wall-and-membrane","以植物细胞壁为参照读细胞膜位置", 194],
    2078: ["biology.pep7u-cell-model-omission","说明细胞模型能展示的特点和省略的信息", 195],
    2162: ["biology.plant-cell-wall-mechanical-role","从细胞外缘辨认植物细胞壁及其支持作用", 196],
    2170: ["biology.plant-vacuole-cell-sap","用液泡位置解释有色细胞液的分布", 197],
    2007: ["biology.north-r358-green-granules","从黑藻叶细胞图中定位叶绿体", 198],
    2015: ["biology.north-r358-leaf-color","把叶片的绿色区域和叶绿体说明对应起来", 198],
    1955: ["biology.match-a-macro-leaf-organ-image-with-a-micrograph-of-its-tissue","用整体照片和显微图识别叶与叶肉细胞", 199],
    2032: ["biology.north-r358-protective-layer","把植物表面的保护组织与单个细胞分开", 200],
    2168: ["biology.plant-tissues-function-trace","从植株材料的任务辨认植物组织", 201],
    2381: ["biology.tissue-common-cells","从表皮细胞群认识组织这一层次", 202],
    2416: ["biology.r835.010","植物的保护组织、营养组织与输导组织", 203],
    1652: ["biology.cell-differentiation-function-evidence","从稳定的结构和功能变化识别细胞分化", 204],
    1653: ["biology.cell-division-versus-growth","根据计数和大小辨认分裂与细胞生长", 205],
    1996: ["biology.north-r358-balance-replacement","解释细胞总数不变时仍有细胞更新", 206],
    2001: ["biology.north-r358-differentiate","把增加数目和出现不同功能分开描述", 207],
    2023: ["biology.north-r358-more-cells","从象和鼠的比较区分细胞大小与数量", 208],
    2046: ["biology.north-r358-split-count","在连续分裂图中分轮数新细胞", 209],
    2081: ["biology.pep7u-development-cell-number","用细胞数量解释个体发育中的变化", 210],
    2216: ["biology.seedling-levels","区分幼苗变大和出现新层次这两类变化", 211],
    2640: ["science.junior-cell-differentiation","从结构与功能的持续差异识别细胞分化", 212],
    1731: ["biology.division-chromosome-copy-and-separate","用染色体图示追踪普通体细胞分裂", 213],
    2080: ["biology.pep7u-count-per-daughter","核对普通体细胞分裂后每个新细胞的染色体数", 214],
    2641: ["science.junior-cell-division-inventory","用细胞数及染色体分配辨认普通体细胞分裂", 215],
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
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="expl'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#expl'+i+q+')';
  const savedControls=new Map();
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    if([2495,2806,2622,2777,2512,2588,2442,2511,2602,2640].includes(i))savedControls.set(i,controls);

    lab(id,title||goal,'explorer894-'+id,prompt,controls,'核对原理',raw=>{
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
  const ear=(x,y,on=0,q=1)=>at(x,y,p('M-10 -14C-11 -34 24 -29 18 -7C16 6 5 7 4 19C1 30 -12 26 -10 12C-11 8 -14 4 -9 0Z',sand,ochre,2.4)+
    p('M-5 -11C-4 -19 10 -19 10 -8C10 1 0 1 -1 10M-8 -3Q3 -4 -3 4','none',ochre,2)+
    (on?p('M-19 4V-16C-20 -39 18 -37 23 -15','none',navy,5)+b(-24,-13,19,36,blue,6,navy,2)+b(-18,-10,9,30,aqua):''),q);
  const wheel=(x,y,a,s=1)=>at(x,y,d(0,0,21,navy)+d(0,0,15,ice,slate,2)+r(6,j=>at(0,0,l(0,0,14,0,j?slate:orange,3),1,60*j))+d(0,0,4,blue),s,a);
  const road=(x,y,train=false)=>at(x,y,b(-34,-16,67,34,train?ice:gold,8,navy,1.6)+
    (train?r(3,k=>b(-29+21*k,-10,16,12,blue,2)):p('M-22 -16L-9 -33H12L24 -16Z',ice,navy,2))+
    wheel(-18,18,0,.45)+wheel(19,18,0,.45)+l(-39,29,39,29,slate,2));


  // Motion is computed in a ground frame, then translated into the chosen
  // frame. Trail marks show events, not simultaneous copies of the object.
  const scaleX=(x,y,w,lo,hi,n,c=slate)=>l(x,y,x+w,y,c,1.5)+r(n+1,j=>l(x+j*w/n,y-3,x+j*w/n,y+4,c,1.4)+text(x+j*w/n,y+18,fmt(lo+j*(hi-lo)/n,1),43,c,12));
  const cast=(x,y,s,a=0)=>at(x,y,road(0,0),s,a);
  const arrowX=(x,y,z,c,scale=4)=>z?arrow(x,y,x+scale*z,y,c,3.6):d(x,y,4,c);
  const van=(x,y,s=1)=>at(x,y,b(-46,-19,92,32,teal,7,navy,1.3)+r(4,j=>b(-40+21*j,-14,17,13,paper,2))+r(2,j=>wheel(-29+58*j,13,0,.33)),s);
  const boat=(x,y,s=1)=>at(x,y,p('M-31 0H31L21 14H-20Z',orange,ochre,1.5)+p('M-5 -32L-5 -3H26Z',paper,blue,1.2)+l(-6,0,-6,-31,navy,2),s);
  const sign=(x,y)=>at(x,y,l(0,-12,0,12,navy,4)+b(-13,-20,26,14,blue,4)+l(-9,-13,9,-13,paper,2));
  const cloud=(x,y,s=1)=>at(x,y,d(-21,0,14,paper)+e(0,-5,24,20,paper)+d(23,0,14,paper)+e(3,6,24,11,paper),s);
  const labels=(i,n=0)=>presets[routes[i][2]][n].labels;
  const orig=(i,n=0)=>presets[routes[i][2]][n];
  const both=(i,h,k)=>tabs(h,k,labels(i,h));
  const pairRails=(a,bv,ia=0,ib=1)=>rail(ia,...a,177,24,133)+rail(ib,...bv,177,205,131);
  const ground=(x=0,y=120,w=360,c=slate)=>l(x,y,x+w,y,c,2)+r(Math.floor(w/12),j=>l(x+4+j*12,y+1,x+1+j*12,y+5,c,1.4));
  const newV=(v)=>v>0?'向右':v<0?'向左':'静止';
  const disc=(x,y,R,c,j=0)=>at(x,y,d(0,0,R,paper,c,3)+r(12,k=>at(0,0,l(R-4,0,R,0,slate,1),1,k*30))+d(0,0,5,c)+at(0,0,l(0,0,0,-R+6,c,3),1,j));

  for(const [i,V,W,prompt]of[
    [246,6,'东','让朋友留在站台，观察乘客。再把乘客固定在画面中央，朋友怎么动？'],
    [259,6,'北','图中向右为沿河向北。以船为参照，岸边的树向哪边移动？'],
    [371,6,'东','交换客车与站牌。保持经过时间相同，两次位移有什么联系？'],
    [422,-4,'右','短时间内把月亮当成静止的背景。示例只比较同一投影平面上的位置。'],
    [472,4,'东','先选河岸，再让画面跟随小船。两岸景物一定在向后行进吗？'],
    [491,5,'右','只看车窗内站牌相对车的移动，能断定站牌相对地面的速度吗？'],
    [508,6,'东','让观察位置随列车移动。列车相对站台、相对自身分别是什么状态？'],
    [2534,4,'东','先锁定河岸，拖动时间，再锁定小船。两次观察中的河岸向哪边移动？']
  ])add(i,'随参照物移动的镜头',prompt+' 虚影为起点。向右的方位以图中标记为准，取匀速直线运动。',[R('移动速度的大小',1,7,Math.abs(V),'m/s')],(n,k,v)=>{
    const S=V<0?-v:v,F=(k?-1:1)*n*S,A=labels(i,1),water=[259,472,2534].includes(i),night=i===422,
      base=night?navy:water?ice:pale,B=night?paper:ink,x=180+F*3.08;
    const sprite=(m,X)=>at(X,m?67:119,m?(night?cloud(0,0,.8):water?boat(0,0,.8):van(0,0,.72)):
      (night?d(0,0,16,ivory)+d(6,-5,13,navy):water?tree(0,8,.84):i===246?person(0,6,blue,.8):sign(0,-6)));
    return [frame(base)+(water?b(5,39,350,52,sea,9):night?r(24,j=>d(17+(67*j)%322,38+41*j%108,1,paper)):ground(12,129,336,muted))+
      text(177,22,'以'+A[k]+'为参照 · '+n+' s · '+W+' →',322,B)+l(180,32,180,135,muted,1.5,'3 4')+
      dim(sprite(1-k,180),.26)+tap(1,1-k,sprite(k,180)+sprite(1-k,x))+
      arrow(180,92,x,92,night?gold:ochre)+text(180,150,A[1-k]+'相对位移 '+mag(F)+' m',285,B)+
      rail(0,n,0,6,177,24,124)+tabs(1,k,A,177,170,183),
      '以'+A[k]+'为参照，'+A[1-k]+'经过 '+n+' s，'+(F?'向'+(F>0?W:({东:'西',北:'南',右:'左'})[W])+'移动 '+Math.abs(F)+' m。':'尚未发生位移。')+'相对速度 '+mag((k?-1:1)*S)+' m/s。',
      '相对速度＝观察对象速度−参照物速度。互换观察对象，大小相同、方向相反。'+(night?'图中的数值不是天体的真实速度。':'这两种描述使用不同的参照物。')];
  });
  for(const i of [280,468,2814,3150]){
    const grd=i===3150,car=i===280;
    add(i,car?'追踪两车的间距':'同一时刻的两份位置',grd?'甲每秒向东 3 格。换乙的方向和速度。只比较两个速度的大小足够吗？':'左右是东西方向。切换参照或改变速度，比较从开始到现在间距和相对位置的变化。两条轨道上下错开。',[R('初始横向间隔',0,5,car?3:0,grd?'格':'m')],(...u)=>{
      const t=grd?u[1]:u[0],j=grd?0:u[1],x=grd?[3,2,-3][u[0]]:u[2],y=grd?3:car?4:5,g=u[grd?2:3],unit=grd?'格':'m',
        labels0=grd?['乙','甲']:labels(i,1),delta=(x-y)*t+g,off=j?delta:-delta,z=car?155:183;
      return [frame()+text(180,20,labels0[1]+' '+mag(y)+' '+unit+'/s     '+labels0[0]+' '+mag(x)+' '+unit+'/s',340)+
        by(labels0,(s,q)=>{const X=z+(j===q?0:off*4),Y=53+59*q;return tap(grd?0:1,grd?(u[0]+1)%3:q,l(14,Y+16,346,Y+16,muted,2)+
          (car?cast(X,Y,.52):person(X,Y+14,q?orange:blue,.9))+(q===j?target(X,Y,20):''))})+
        l(z,83,z+off*4,83,teal,3)+text(181,149,'横向间隔 '+g+' → '+Math.abs(delta)+' '+unit,310)+
        rail(grd?1:0,t,0,grd?5:6,176,24,147)+(grd?tabs(0,u[0],['东3','东2','西3'],176,185,169):tabs(1,j,labels0,176,181,174)),
        t+' 秒，'+labels0[1-j]+'相对'+labels0[j]+'速度 '+mag(j?x-y:y-x)+' '+unit+'/s。横向间隔从 '+g+' 变为 '+Math.abs(delta)+' '+unit+'。',
        x===y?'速度大小和方向相同。本段位置关系不变，即使有间隔也相对静止。':'两者速度不同，即使某一时刻相遇或间隔大小相同，也不能说明相对静止。'];
    });
  }
  add(2495,'云影 · 中心与边缘','以山顶为固定参照。跟踪云的中心或边缘，观察云变宽时两个记号是否都移动。',[C('记号',['中心','右缘'])],(t,k,h)=>{
    const x=62+(k?0:t-8)*27,w=34+(k?3*(t-8):0),X=x+h*w;
    return [frame(ice)+r(9,j=>l(62+j*27,31,62+j*27,143,sea,1,'3 4'))+p('M0 142L62 104L148 136L235 89L328 135L360 112V154H0Z',leaf)+
      tap(1,1-k,at(x,69,cloud(0,0,w/36)))+tap(2,1-h,spot(X,70,orange,6)+l(X,78,X,134,coral,1.6))+
      text(179,22,t+' 时 · '+(k?'原地展宽':'平移'),298)+arrow(62+h*34,103,X,103,navy)+
      rail(0,t,8,16,176,26,153)+tabs(2,h,['中心','右缘'],176,211,140),
      t+' 时，'+(k?'云在原地展宽':'云整体向右平移')+'，'+(h?'右缘':'中心')+'移动约 '+fmt((X-62-h*34)/27,2)+' 格。',
      '轮廓改变时边缘会移动。一段时间内用固定地面标记核对云心，更便于区分平移和展宽。'];
  });
  add(2777,'显微记录 · 锁定背景','红色刻痕固定在画面所示材料上。点刻痕稳定画面，再找相对它出现不同方向变化的记录。',[],(u,h,k)=>{
    const off=88*u/100*(k?0:1),dy=h?Math.max(0,u-35)*1.1:0,left=h?Math.min(1,u/35)*26.4:0;
    return [frame(navy)+b(8,8,344,145,ice,18)+r(35,j=>d((j*91+off)%315+21,20+j*43%118,2,muted))+
      tap(2,1-k,l(53+off,48,53+off,92,blood,4)+l(39+off,70,70+off,70,blood,3))+
      pin(89+off,56,'甲',jade)+tap(1,1-h,l(185+off,119,185+off-left,119,ochre,2.4)+l(185+off-left,119,185+off-left,119-dy,ochre,2.4)+pin(185+off-left,119-dy,'乙',ochre))+
      text(170,142,k?'以刻痕为参照':'固定视野',224)+rail(0,u,0,100,177,27,133)+tabs(2,k,['原画面','锁定'],177,190,162),
      '回放 '+u+'%，'+(k?'已锁定刻痕。':'原视野。')+(h?'乙有附加运动，先相对左移 '+fmt(left/26.4,2)+' 格，再上移 '+fmt(dy/26.4,2)+' 格。':'甲乙与刻痕相对位置不变。'),
      '排除共同漂移后仍有相对运动，才提供独立运动的线索。不能单凭这一条线索判定某物一定是生物。'];
  });
  for(const i of [115,225,451,604]){
    const solar=i===604,vessel=i===451;
    add(i,solar?'改变坐标原点看公转':'固定镜头与跟转镜头',({
      115:'只看赤道平面内与地球同向、同角速度的圆轨道卫星。它在地面标志上方不动时，在空间中不动吗？',
      225:'以远处固定方向和地面两种基准观察红色建筑，比较它的位置。',
      451:'两艘已对接的飞船一起转动。换成跟随镜头比较两者的间隔。',
      604:'两种视角使用同一条公转记录。把原点移到地球，能否据此证明太阳以地球为中心公转？'
    })[i]+' 轨道与尺寸不按比例。',[C('轨迹',['标出上一刻','完整圆周'])],(a,k,h)=>{
      const A=solar?a:k?0:a,X=107+(solar&&k?-50*cos(A):0),Y=79+(solar&&k?50*sin(A):0),R=solar?50:62;
      const marker=(q)=>at(X,Y,at(0,0,solar?d(R,0,10,sea,blue):vessel?
        b(R-15,-6,15,12,orange)+b(R,-6,13,12,teal)+r(2,n=>b(R-13+n*17,-16,7,32,blue,1)):
        b(25,-5,10,10,orange,1)+(i===115?b(56,-5,12,10,gold)+l(62,-18,62,18,ice,4):''),1,-q));
      return [frame(navy)+r(27,j=>d((13+79*j)%330+10,(j*67)%116+15,1,paper))+
        (solar?d(X,Y,16,gold):d(107,79,28,sea,ice,2))+
        (h?d(107,79,i===225?29:R,'none',aqua,1.5):dim(solar&&k?d(107-50*cos(A-45),79+50*sin(A-45),16,gold):marker(k?0:A-45),.45))+
        marker(A)+tap(1,1-k,b(5,6,196,140,'transparent'))+panel(210,14,141,'记录转角',a+'°')+
        tabs(2,h,['前一刻','整圈'],105,201,153)+rail(0,a,0,360,175,24,123)+tabs(1,k,solar?['太阳','地球']:['固定','跟转'],175,174,178),
        a+'° · '+labels(i,1)[k]+'，'+(h?'查看轨迹。':'比较相隔 45° 的两帧。')+(solar?k?'地球保持在中心。':'太阳居中。':k?'标志相对跟转镜头固定。':'标志随转角移动。'),
        solar?'跟随地球平移可以改变画面中谁在动，不能只凭坐标中心判断真实的受力关系。':vessel?'对接的两部分相对彼此静止，相对其他物体仍可运动。':'相对地面位置不变和绕地轴运动可以同时成立。角度回到原位，也不能抹去中间的运动。'];
    });
  }



  const arcDots=(x,y,R,a,b0,c=teal,w=2)=>poly(ary(37,j=>[x+R*cos(a+(b0-a)*j/36),y+R*sin(a+(b0-a)*j/36)]),c,w);
  for(const i of [42,377]){
    const fan=i===42;
    add(i,'转过一圈又回到起点',fan?'点选叶尖或轴心。拖动转角，观察同一时刻两个标记走过的路程。取叶片半径 6 cm。':'外点与内点固定在同一个盘上，内半径 2 cm。转过完整一周后，哪一个距离变成零？',[C('辅助线',['首末连线','扫过路径'])],(a,k,h)=>{
      const R=fan?6:k,F=fan&&k?0:R,x=88+8.3*F*cos(a),y=79+8.3*F*sin(a);
      return [frame()+d(88,79,72,paper,slate,2)+
        (fan?r(4,j=>at(88,79,e(25,-5,25,10,sky,sea,1.4),1,a+j*90)):d(88,79,8.3*R,'none',sea,2))+
        tap(2,1-h,h?arcDots(88,79,8.3*F,0,a,orange,4):l(88+8.3*F,79,x,y,orange,2.5,'4 3'))+
        at(88,79,l(0,0,8.3*R,0,navy,3)+spot(0,0,teal)+(fan?'':spot(16.6,0,leaf,5))+spot(8.3*R,0,coral),1,a)+target(x,y,11)+
        panel(172,9,179,'沿圆周经过',fmt(F*rad(a),2)+' cm')+panel(172,72,179,'首末直线距离',fmt(2*F*sin(a/2),2)+' cm')+
        text(266,147,fan?(k?'轴心':'叶尖'):'内点 '+fmt(2*rad(a),2)+' cm',152)+rail(0,a,0,360,176,23,142)+
        (fan?tabs(1,k,['叶尖','轴心'],176,180,173):rail(1,k,3,8,176,206,122)),
        a+'°，查看'+(h?'路径':'首末连线')+'。标记半径 '+F+' cm，路程 '+fmt(F*rad(a))+' cm，两端相距 '+fmt(2*F*sin(a/2))+' cm。',
        '相同转角时，圆弧长与半径成正比。轴心不动，转一整圈的叶尖或盘上标记可以回到原位。'];
    });
  }
  add(482,'关键帧 · 是否折返','让两条记录从同一处出发，在相同位置结束。拖动帧号，或只保留首末记录。',[C('底片',['连续','只留首末'])],(n,k,h)=>{
    const pos=k?[0,4,8,5,10]:[0,2,5,7,10],x=q=>33+29*pos[q],m=h&&n<4?0:n;
    return [frame()+sign(149,79)+ground(12,103,334)+
      by(pos,(_,q)=>h&&q!==0&&q!==4?'':tap(0,q,dim(person(x(q),101,q===m?orange:blue,1.12),q===m?1:.35)))+
      r(5,j=>at(59+j*60,132,b(-21,-14,42,28,j===n?gold:paper)+text(0,5,h&&j>0&&j<4?'?':pos[j],30)))+
      text(178,26,'所选帧 '+n+' · '+(h?'只看首末':'按时间逐帧'),305)+rail(0,n,0,4,176,25,144)+tabs(1,k,['直达','折返'],176,182,173),
      '第 '+n+' 帧，'+(h&&m!==n?'中间底片被遮住。':'位置 '+pos[n]+' 格。')+'记录方案为'+(k?'折返。':'直达。')+(h?'只显示首末。':'显示连续底片。'),
      '首末位置相同的两次记录，路程可能不同。直达经过 10 格，折返经过 16 格。仅看首末无法确认中途是否返回。'];
  });
  for(const [i,q]of [[2728,'拖动进度比较直线与弯路。只看横向位移，能知道沿路走了多远吗？'],[2824,'在滚动状态下轮心向右，轮边一点的轨迹也一定是直线吗？'],[2861,'比较转弯前后相邻点的连线，判断速度方向有没有改变。']]){
    add(i,'连续点迹 · 轮心与轮边',q+' 每格 26 图示单位，滚动半径 20 单位，忽略打滑。',[C('跟踪',['中心','边缘'],i===2824?1:0)],(k,n,h)=>{
      const P=(v,a=h)=>[49+26*v+(a?20*sin(k===2?v*234/Math.PI:0):0),104-(k===1?52*sin(v*18):0)-(a?20*cos(k===2?v*234/Math.PI:0):0)];
      return [frame()+text(177,22,labels(i)[k]+' · '+(h?'边缘':'中心')+'轨迹',304)+ground(20,124,320)+
        poly(ary(81,q=>P(q/8,0)),muted,1.5,'4 2')+
        tap(2,1-h,wheel(...P(n,0),k===2?n*234/Math.PI-90:-90,20/21))+
        poly(ary(n*8+1,j=>P(j/8)),teal,2.5)+r(n+1,j=>tap(1,j,spot(...P(j),j===n?orange:blue,j===n?6:3.5)))+
        text(180,148,'横移 '+n+' 格 · '+(n+1)+' 个时点',249)+tabs(0,k,['直线','弯路','滚动'],177,5,177)+rail(1,n,0,10,177,210,120),
        labels(i)[k]+' · 选中'+(h?'边缘':'中心')+'。至第 '+n+' 格，轮心横移 '+26*n+' 单位。'+(k===2?'转角约 '+fmt(n*234/Math.PI,1)+'°。':'未转动。'),
        k===2?'轮心沿直线移动。边缘点既随中心移动，又绕轮心转动，二者轨迹不同。':'图中点距仅表示位置。弯路上运动方向在改变，这说明运动状态发生了变化。'];
    });
  }
  add(3078,'采样 · 两个点之间','拖动相机张数，遮住完整路径。查找足以区分两条示意路径的最少照片数。',[],(n,k,h)=>{
    const F=s=>[30+300*s,117-76*k*sin(180*s)];
    return [frame()+graph(13,82,334,68)+
      (h?poly(ary(51,j=>F(j/50)),teal,3):'')+
      r(n,j=>tap(2,1-h,spot(...F(j/(n-1)),j===0||j===n-1?blue:orange,8)))+
      text(181,27,n+' 张照片',175)+rail(0,n,2,9,176,24,129)+tabs(1,k,['直线','弯线'],176,181,171),
      '保留 '+n+' 张，'+(h?'完整路径可见。':'路径已遮住。')+'所选为'+(k?'弯线。':'直线。')+(n===2?'只凭照片无法排除另一种路径。':'本例可按中间位置区分。'),
      '两个端点不足以判定路径。更多中间帧可区分这里给出的两种路线，但有限照片不能排除所有其他路径。'];
  });
  for(const i of [2755,2771])add(i,'格点定位 · 两种走法',i===2755?'点格选列，点右边选行。从中心沿格线走与直达相比，哪种路程更短？每一格边长记一步。':'面向北方，从中心标记出发。先移列，再移行，确认左右与东西的对应。',[C('路线',['先横走','先竖走'])],(a,k,h)=>{
    const x=87+(a-1)*31,y=22+(k-1)*31,A=[180,84],D=Math.abs(a-4)+Math.abs(k-3),S=Math.hypot(a-4,k-3);
    return [frame()+b(44,5,272,157,paper)+r(7,j=>l(87+j*31,12,87+j*31,155,pale,1.6))+r(5,j=>l(54,22+j*31,304,22+j*31,pale,1.6))+
      poly([A,h?[180,y]:[x,84],[x,y]],teal,4)+l(180,84,x,y,ochre,2,'3 4')+
      r(35,j=>tap(0,j%7+1,d(87+(j%7)*31,22+Math.floor(j/7)*31,4,muted)))+spot(180,84,navy,8)+spot(x,y,orange,7)+
      arrow(20,70,20,30,jade)+text(20,22,'北',33)+r(5,j=>tap(1,j+1,pin(336,22+31*j,j+1,j+1===k?ochre:slate)))+
      rail(0,a,1,7,179,54,250)+
      tap(2,1-h,tag(21,116,h?'竖':'横',33)),
      '第 '+k+' 行第 '+a+' 列，'+(h?'先竖走':'先横走')+'。'+(a===4?'':a>4?'东 '+(a-4)+' 步，':'西 '+(4-a)+' 步，')+
      (k===3?'':k>3?'南 '+(k-3)+' 步，':'北 '+(3-k)+' 步，')+'沿格线 '+D+' 步，直达约 '+fmt(S,2)+' 步长。',
      '先后顺序不改变这两条折线的总长。橙色虚线表示两点直线距离。用下滑块选列，点右侧号码选行。'];
  });
  add(3077,'一对起终点 · 累加路程','横向八格，拖动绕行的高度，比较中途折返是否也要把回来的一段算进去。',[R('走过比例',0,100,65,'%')],(n,h,t)=>{
    const y=123-23*n,T=[[88,123],[134,123],[134,y],[h?134:226,y],[h?134:226,123],[272,123]];
    return [frame()+graph(88,77,184,46,8)+poly(T,teal,4)+l(88,132,272,132,ochre,2,'4 3')+track(T,t/100,orange)+
      r(5,j=>l(87,123-23*j,274,123-23*j,paper,.6,'2 3'))+grip(134,y,0,-23,true)+text(182,151,'横移 8 格 · 走了 '+fmt((8+2*n)*t/100)+' 格',286)+
      tabs(1,h,['绕行','折返'],176,7,159)+rail(2,t,0,100,176,195,136),
      (h?'折返':'绕行')+'高度 '+n+' 格，进度 '+t+'%。全程 '+(8+2*n)+' 格。',
      '两端始终相距 8 格。上行与下行各走 '+n+' 格。返回时走过的路程不会被扣掉。'];
  });
  add(3026,'车身哪一点通过标线','点车头或车尾。起终位置分别记一次数，比较两次读数差与车身平移量。',[],(n,a,h)=>{
    return [frame()+scaleX(22,82,312,0,13,13)+by([a,h],(k,j)=>{
      const x=22+24*(j?n:0),y=j?127:40;
      return tap(j+1,1-k,at(x,y,b(0,-10,72,20,j?teal:blue)+d(13,15,6,navy)+d(59,15,6,navy)+
        p('M51 -10L64 0L51 10Z',ice))+l(x+72*k,y,x+72*k,82,orange,2)+spot(x+72*k,y,gold))
    })+rail(0,n,2,10),
      '起点读'+(a?'车头':'车尾')+' '+3*a+' 格，终点读'+(h?'车头':'车尾')+' '+(n+3*h)+' 格。读数差 '+(n+3*(h-a))+' 格，真实移动 '+n+' 格。',
      a===h?'同一端点随车平移，读数之差反映真实移动。':'两次选点不同会引入一个车长的差异，甚至可能得到负的读数差。'];
  });
  add(3203,'来回摆动还是连续转动','拖动时刻，比较相邻两拍的轨迹。只看轨迹，不用作计时校准。',[C('留下记录',['最近两拍','从起点开始'])],(n,k)=>{
    const A=t=>48*sin(45*t),X=t=>[88+74*sin(A(t)),39+74*cos(A(t))],B=t=>45*t;
    return [frame()+tap(1,1-k,b(7,9,161,144,paper)+b(188,9,165,144,paper)+
      poly(ary(81,j=>X(j/10)),muted,2)+l(88,39,...X(n),navy,3)+spot(...X(n),orange,10)+d(88,39,5,navy)+
      wheel(271,74,B(n),2.37)+r(n+1,j=>(k||n-j<3)?spot(...X(j),gold,3)+spot(271+45*sin(B(j)),74-45*cos(B(j)),gold,4):'')+
      spot(271+45*sin(B(n)),74-45*cos(B(n)),coral,7))+
      text(87,143,'摆动',146)+text(270,143,'连续转动',151)+rail(0,n,0,16),
      '第 '+n+' 拍，'+(k?'保留全程':'仅标附近')+'，摆角 '+mag(A(n))+'°，转盘累计 '+B(n)+'°。',
      '摆锤在圆弧上交替换向，转盘始终朝同一方向转动。回到同一点不能单独证明中途轨迹相同。'];
  });
  add(628,'转角与换向次数','初始线圈两边水平。橙点到竖直位置时立即换向，过线一刻按换向后记。拖过三周。',[C('追踪边',['橙边','蓝边'])],(a,h)=>{
    const n=Math.floor((a+90)/180),q=(n+h)%2;
    return [frame()+tap(1,1-h,d(81,79,70,paper)+l(81,8,81,148,muted,2,'3 3')+at(81,79,l(-53,0,53,0,slate,6)+
       d(53,0,11,orange)+d(-53,0,11,blue)+target(h?-53:53,0,13),1,a))+
      panel(168,12,181,'已换向 '+n+' 次',q?'电流向里':'电流向外')+r(6,j=>spot(178+29*j,102,j<n?ochre:muted,8))+text(260,141,a+'°',155)+rail(0,a,0,1080),
      '跟踪'+(h?'蓝':'橙')+'边。累计 '+a+'°，过竖直线 '+n+' 次，电流与初始'+(n%2?'相反。':'相同。'),
      '理想单线圈电动机每半周换向一次。初始时橙边电流向外，蓝边相反。换向两次回到原方向。'];
  });
  add(3015,'车身与轮轴之间','点轮轴切换固定状态，点车身调整间隙。拖动尝试转角，对比车轮实际位置。',[],(k,v,a)=>{
    return [frame()+tap(1,1-v,b(10,8,171,v?31:15,teal,5)+r(3,j=>d(34+j*58,15,4,ivory)))+
      tap(0,1-k,wheel(95,86,v||k?0:a,2.48)+(k?b(79,69,32,34,slate,3):d(95,86,8,tan)))+
      panel(199,12,151,'尝试',a+'°')+panel(199,79,151,'实际转角',(v||k?0:a)+'°')+rail(2,a,0,360),
      (k?'轴固定':'轴可转')+'，'+(v?'车身卡住':'有间隙')+'。尝试 '+a+'°，实际 '+(v||k?0:a)+'°。',
      '轴的装配允许转动、车轮与车身又有间隙，才能按图转动。要分别检查连接与碰擦两方面。'];
  });
  add(2806,'俯视装配 · 沿导轨试行','点卡扣和车轴，逐项切换。取轮半径 8 格，车速 25 格每秒，接通、装正时滚动无打滑。',[],(t,k,m)=>{
    const s=k||m?0:t*25;
    return [frame()+r(2,j=>l(17,26+88*j,343,26+88*j,slate,4))+
      at(73+2.12*s,70,b(-39,-37,78,74,ice,6,blue,2)+tap(1,1-k,r(2,j=>at((j-.5)*54,0,
        l(0,-42,0,42,slate,5)+r(2,z=>b(-13,-49+88*z,26,14,navy,4)),1,k&&j?23:0)))+
        tap(2,1-m,m?d(0,0,15,'none',teal,2):d(0,0,16,teal)+l(-8,0,8,0,ivory,4)))+
      text(180,151,'已移动 '+fmt(s)+' 格 · 每轮 '+fmt(s/8*180/Math.PI,1)+'°',296)+rail(0,t,0,4),
      t+' 秒，'+(k?'转轴卡住':'轴装正')+'，'+(m?'连接缺失':'已经连接')+'。试行 '+fmt(s)+' 格。',
      '这里用滚动距离除以半径求转角弧度。要复核装回是否可靠，需比较相同条件下的试行记录。'];
  });


  // Straight tracks and graphs share one timeline. A head start translates
  // the position graph vertically but leaves each slope unchanged.
  const traceTrack=(x,y,w,n,c,actor=0)=>l(x,y,x+w,y,muted,4)+l(x,y,x+w*n,y,c,4)+l(x+w,y-15,x+w,y+5,slate,2)+
    (actor?cast(x+w*n,y-15,.47):person(x+w*n,y,c,.85));
  for(const [i,va,vb,q]of [[69,3,2,'在同一组坐标上看斜率。给乙加 10 m 起点优势，斜率会变吗？'],[76,6,5,'让乙领先起跑。拖到 8 秒，乙位置靠前，是否也跑得更快？'],[250,6,16/3,'同一时刻比路程。试找甲、乙各用多久能跑完 32 m。'],[427,8,7,'甲为 8 m/s，乙为 420 m/min。先统一单位，再用同一时间的增量验证。']])
    add(i,'起点、位置与路程',q+' 甲蓝乙橙，横轴从 0 到 8 秒，图中按同向匀速处理。',[C('纵轴',['位置','路程'])],(n,k,h)=>{
      const S=Math.max(8*va,8*vb+10),a=10*k;
      return [frame()+graph(9,76,163,62,8)+r(h?4:8,z=>l(7,138-(z+1)*118/(h?4:8),16,138-(z+1)*118/(h?4:8),slate,1.4))+
        by([vb,va],(v,j)=>{
          const c=j?blue:orange,y=j?0:a,y0=138-(h?0:y)*118/S,y1=y0-v*8*118/S;
          return tap(2,1-h,l(9,y0,172,y1,c,2.7)+spot(9+n*163/8,y0+(y1-y0)*n/8,c,5))+
            tap(1,1-k,l(199,76-j*61+49,334,76-j*61+49,muted,3)+l(199+135*y/S,125-j*61,199+135*(y+v*n)/S,125-j*61,c,4)+
              person(199+135*(y+v*n)/S,125-j*61,c,.7)+text(267,23+(1-j)*61,(j?'甲':'乙')+'走 '+fmt(v*n,2)+' m',141,c))
        })+text(91,155,(h?'路程':'位置')+' − 时间',159)+text(268,150,n+' s',146)+
        rail(0,n,1,8,179,24,134)+tabs(1,k,['同起点','乙领先'],179,181,174),
        (h?'路程图':'位置图')+' · '+n+' s，甲位置 '+va*n+' m，乙位置 '+fmt(a+n*vb,2)+' m。各自走了 '+va*n+' m、'+fmt(vb*n,2)+' m。',
        '本段甲速度 '+va+' m/s，乙速度 '+fmt(vb,2)+' m/s。位置要扣掉各自的起点。'+(i===250?'跑完 32 m，甲需约 5.33 s，乙需 6 s。':i===427?'乙 420 m/min ÷ 60 = 7 m/s。':'同一坐标标度下，较陡的直线对应较大的速度。')];
    });
  for(const [i,q]of [[93,'把 1 秒延长到 1 分钟和 1 小时。米换成千米时还要除以多少？'],[283,'将速度调到 72 km/h，观察对应的米每秒数。'],[480,'改变到目标的剩余路程，比较一段行驶时间足不足够。']])
    add(i,'沿公路校准速度单位',q+' 车速保持不变。上排给出能行驶的距离，车辆到终点后不再前进。',[R('目标距离',1,80,36,'km')],(v,k,F)=>{
      const T=[1,60,3600][k],D=v*T,frac=Math.min(1,D/(1000*F)),X=31+frac*293;
      return [frame()+panel(8,7,108,'米每秒',v)+panel(126,7,108,'千米每时',fmt(v*3.6,1))+panel(243,7,108,T+' s 可走',D>=1000?fmt(D/1000)+' km':D+' m')+
        ground(28,123,301)+sign(325,104)+cast(X,107,.57)+l(31,130,X,130,teal,4)+text(178,153,'终点 '+F+' km · 需 '+fmt(1000*F/v/60,2)+' 分',302)+
        rail(0,v,1,40,179,24,121)+tabs(1,k,['1 秒','1 分','1 时'],179,168,187),
        v+' m/s = '+60*v+' m/min = '+fmt(3.6*v)+' km/h。'+T+' s 最多行驶 '+D+' m，目标 '+F+' km，'+(frac===1?'能到达。':'未到达。'),
        '每秒到每小时乘 3600，米到千米除以 1000，即乘 3.6。匀速下到达用时＝路程÷速度。'];
    });
  for(const [i,q]of [[462,'固定用时，只改变赛程。每秒走过的平均路程如何变化？'],[470,'水道长度和秒表单位不同。拖动赛程或总用时，核算米每秒。'],[2515,'把停车也算入总时间。比较平均速度与只看移动时段的速度有什么差别。'],[2789,'固定赛道，只改变计时。与参照车同时间比较时，路程有何差异？'],[2933,'以前轮过线开始计时，同一前轮过终点结束。移动两线间距，再调整秒表。']]){
    const pause=i===2515,old=i>2000;
    add(i,'终点线和秒表',q+' 途中位置按匀速示意。',[pause?R('停留比例',0,80,20,'%',10):R('回放进度',0,100,62,'%')],(s,t,m,z)=>{
      const k=old?m:1,u=old?z:m,a=s/t,y=78,D=230*s/orig(i).max,f=u/100,
        X=pause?36+D:36+D*f,race=i===2789;
      return [frame()+b(7,9,346,110,i===470?ice:paper)+l(36,37,36,98,slate,2)+l(36+D,37,36+D,98,teal,3)+
        l(36,y,36+D,y,muted,2)+l(36,y,X,y,teal,3)+
        (pause?bar(35,91,240,9,jade)+bar(35,91,f*240,9,orange):
          i===470?e(X,71,16,5,blue)+d(X+13,69,5,orange)+r(3,j=>l(X-23+j*16,84,X-12+j*16,84,sea,2)):
          i===462?person(X,y,blue,.8):cast(X-8,y-10,.36))+
        (race?l(36,103,255,103,muted,2)+spot(36+Math.min(219,230*5*t*f/orig(i).max),103,ochre,5):'')+
        text(135,25,s+' m · '+t+' s',209)+disc(313,58,30,navy,pause?u*3.6:t*f*6)+
        text(314,107,pause?fmt(t*f)+' s':fmt(t*f,1)+' s',75)+
        tap(2,old?1-m:100-m,(k?arrow(43,140,60,140,teal):disc(44,140,13,teal,t*6))+tag(179,140,k?'平均 '+fmt(a)+' m/s':'总路程 '+s+' m · 总用时 '+t+' s',230))+
        pairRails([s,orig(i).min,orig(i).max],[t,orig(i,1).min,orig(i,1).max]),
        (k?'结果':'原量')+' · '+s+' m，'+t+' s，平均 '+fmt(a)+' m/s。'+(pause?'停留 '+u+'%，移动时段平均 '+fmt(a/(1-f))+' m/s。':'已回放 '+u+'%。'),
        '平均速度使用这一段的总路程除以对应用时。'+(pause?'橙色表示停留，即使没有移动也要计入总时间。':race?'橙色参照点取 5 m/s，超出图示范围时停在边界。':'只凭总量不能反推每一刻的实际快慢。')];
    });
  }
  add(2512,'同程还是同时','拖动秒表，换到另外一组。每组按匀速补出中间位置，到达其记录终点后停下。',[],(t,k)=>{
    const data=[[[30,7],[30,9]],[[8,12],[6,12]],[[1,10],[1.5,10]]][k],M=Math.max(...data.map(a=>a[0]));
    return [frame()+by(data,([D,T],j)=>tap(1,(k+1)%3,traceTrack(35,58+67*j,191,D/M*Math.min(1,t/T),j?orange:blue,k===2)+
      panel(252,12+j*67,101,(j?'乙':'甲')+' · '+T+' s',fmt(D*Math.min(1,t/T),2)+' m')))+
      text(175,148,t+' s · '+labels(2512,1)[k],288)+rail(0,t,0,12),
      '回放 '+t+' 秒。'+['同样 30 米，甲用 7 秒，乙用 9 秒。','同跑 12 秒，甲 8 米，乙 6 米。','同跑 10 秒，甲 1 米，乙 1.5 米。'][k],
      (k?'同时间比路程。':'同路程比用时。')+(k===2?'乙较快。':'甲较快。')+'不同时也不同程时应先求各自平均速度。'];
  });
  add(3063,'比较三个数量级','时间相同，按同一横轴量出三者的路程。点击图中轨道切换读数单位。取示意匀速。',[],(t,k)=>{
    const speeds=[15,300,900];
    return [frame()+by(speeds,(v,j)=>tap(1,1-k,at(10,28+j*49,b(0,-20,340,43,paper)+
      r(k?5:6,o=>l(73+(o+1)*164/(k?5:6),8,73+(o+1)*164/(k?5:6),15,slate,1))+text(33,4,['自行车','列车','客机'][j],64)+bar(73,-6,164*(v*t/5400),13,[teal,blue,orange][j])+
      spot(73+164*v*t/5400,0,[teal,blue,orange][j],4)+text(286,5,fmt(k?v/3.6:v,2)+(k?' m/s':' km/h'),98))))+
      rail(0,t,1,6),
      '经过 '+t+' h，三个路程分别为 '+speeds.map(v=>v*t).join('、')+' km。'+(k?'速度改用米每秒。':'速度用千米每时。'),
      '同一图内三者的横轴相同。'+(k?'每格 1080 km。':'每格 900 km。')+'换单位不改变真实运动，1 米每秒＝3.6 千米每时。'];
  });
  add(419,'气泡经过三条线','中间时刻为从起点起算的累计值。拖动回放时刻，让气泡先到中点，再到终点。各段内部按匀速画出。',[R('回放时刻',0,9,3,'s',.25)],(T,k,t)=>{
    const D=t<=T?t*20/T:20+20*(t-T)/(9-T),v=20/(k?9-T:T);
    return [frame()+b(21,56,316,35,ice,17,blue,2)+r(3,j=>l(33+146*j,44,33+146*j,102,slate,2)+text(33+j*146,32,[0,T,9][j]+' s',58))+
      l(k?179:33,99,k?325:179,99,orange,4)+spot(33+D*7.3,73,paper,12)+text(180,128,'气泡位置 '+fmt(D,2)+' cm',298)+
      tabs(1,k,['前段','后段'],154,130,111)+pairRails([T,1,8],[t,0,9],0,2),
      '中点 '+T+' s，回放 '+t+' s。'+(k?'后 20 cm':'前 20 cm')+' 用时 '+(k?9-T:T)+' s，平均 '+fmt(v)+' cm/s。',
      '后段用的是 9 − '+T+' = '+(9-T)+' s。全程平均为 40 ÷ 9 ≈ 4.44 cm/s，与中间时刻无关。'];
  });
  add(3151,'同样的折线 · 不同纵轴','点亮每个路段。竖向的格数不变，改动每格的米数，右边的小车示意同一段实际路程。',[],(h,k)=>{
    const points=[0,3,3,5],gap=(points[h+1]-points[h])*k;
    return [frame()+graph(43,79,166,58,3)+r(6,q=>l(38,137-23*q,209,137-23*q,pale,1)+text(21,141-23*q,q*k,38))+
      r(3,j=>tap(0,j,l(43+55*j,137-23*points[j],98+55*j,137-23*points[j+1],j===h?orange:blue,j===h?6:3)))+
      r(4,j=>text(43+55*j,155,j*2+' s',36))+panel(221,9,131,'每格 '+k+' m',fmt(gap/2)+' m/s')+
      traceTrack(241,126,83,gap/15,teal,1)+tabs(0,h,['一','二','三'],179,7,172)+rail(1,k,1,5,179,207,129),
      '第 '+(h+1)+' 段，纵轴每格 '+k+' 米。2 秒增加 '+gap+' 米，速度 '+fmt(gap/2)+' m/s。',
      '比较图线陡缓需要相同标度。第二段累计路程不增，说明有两秒没有移动。'];
  });
  add(374,'机械秒表 · 长针和小盘','拖长针或下方两个刻度。长针一圈是 30 秒，小盘记录完成的半分钟数。检查长针第二圈时应选哪一个数。',[],(m,n)=>{
    const all=m*30+n,sec=all%60;
    return [frame()+disc(85,79,70,navy,n*12)+r(30,j=>at(85,79,l(0,-63,0,-59,teal,1.3),1,j*12))+
      grip(85+60*sin(12*n),79-60*cos(12*n),1,5)+disc(250,56,46,teal,30*(m+n/30))+
      text(173,115,n+' / '+(n+30),61)+text(319,52,m+' 格',60)+tag(254,135,Math.floor(all/60)+' 分 '+sec+' 秒',146)+
      pairRails([m,0,10],[n,0,29]),
      '小盘 '+m+' 个半分钟，长针 '+n+' 秒。合计 '+all+' s，即 '+Math.floor(all/60)+' 分 '+sec+' 秒。',
      m%2?'小盘已走过半分钟，当前分钟内应选长针的第二圈秒数。':'小盘已过整分钟，当前分钟内用长针第一圈秒数。'];
  });


  // Position traces are sampled from the same functions as the instantaneous
  // velocity arrows. The dissipative examples stop, rather than reversing.
  for(const i of [359,415])add(i,'等时曝光 · 同一条竖线',i===359?'找出先后两次达到同一高度的时刻，比较速度方向。':'逐帧移动，看相同曝光间隔下的竖向间距。取 g = 10 m/s²，忽略阻力。',[C('曝光间隔',['0.1 秒','0.2 秒'],1)],(t0,k,h)=>{
    const H=t=>(k?7.2:6*t)-5*t*t,v=(k?0:6)-10*t0,sy=122/(k?7.2:1.8),Y=t=>145-H(t)*sy,gap=h?2:1;
    return [frame()+ground(9,145,110)+l(56,15,56,145,muted,2,'3 3')+r(12/gap+1,j=>tap(0,j*gap/10,d(56,Y(j*gap/10),4,blue)))+
      tap(1,1-k,spot(56,Y(t0),orange,9))+arrow(79,Y(t0),79,Y(t0)-v*2,berry)+graph(126,82,211,63,6)+
      trace(126,145,211,x=>H(x*1.2)*sy,blue)+r(12/gap+1,j=>tap(0,j*gap/10,spot(126+211*j*gap/12,Y(j*gap/10),teal,4)))+
      l(126+t0*211/1.2,19,126+t0*211/1.2,145,ochre,1.6,'3 2')+spot(126+t0*211/1.2,Y(t0),orange,6)+
      text(166,159,'高度随时间变化',171)+text(305,159,t0+' s',76)+rail(0,t0,0,1.2,180,25,216)+tabs(2,h,['0.1','0.2'],180,256,99),
      (k?'下落':'上抛')+' '+t0+' s，离地 '+fmt(H(t0))+' m，向上为正，速度 '+fmt(v)+' m/s。曝光间隔 '+gap/10+' s。',
      '竖线是实际路径，右图横轴是时间。'+(k?'点距增大，表示下落速度的大小在增加。':'在 0.6 s 达到最高点 1.8 m，此刻速度为零，重力仍然存在。')];
  });
  add(188,'列车速度与合力','点击速度曲线的一段。比较首末速度，改变列车示意质量，检验加速、匀速与减速各段。',[R('示意质量',10,100,40,'t',10)],(n,m)=>{
    const V=[1,2,3,4,4,4,4,8/3,4/3,0],F=m*(V[n]-V[n-1]),y=j=>134-26*V[j];
    return [frame()+graph(21,80,190,54,9)+r(9,j=>tap(0,j+1,l(21+21*j,y(j),42+21*j,y(j+1),j===n-1?orange:teal,j===n-1?7:4)+
      text(31+21*j,151,j+1,18)))+text(119,17,'速度（米/秒）',168)+panel(220,10,132,'合力 · kN',mag(F),F<0?berry:jade)+
      van(284,111,.65)+arrowX(284,79,F,berry,.44)+arrowX(259,141,V[n],blue,13)+pairRails([n,1,9],[m,10,100]),
      '第 '+n+' 秒速度 '+fmt(V[n-1])+' → '+fmt(V[n])+' m/s。'+m+' t 时水平合力 '+fmt(F)+' kN，'+(F?newV(F):'为零')+'。',
      '向右为正。红箭头是合力，蓝箭头是末速度。每段按匀变速示意，F = mΔv/Δt。向右运动时，合力也可能向左。'];
  });
  for(const i of [2987,3019])add(i,'等时刻 · 回放五帧',i===2987?'把喷气小车和匀速车并排观察。单凭点距能求出推力吗？':'比较每秒小车走的格数。让滚轮逐步减速，读出停下前一秒的路程。',[C('轨迹',['标记位置','逐段移齐'])],(k,n,h)=>{
    const D=j=>[j*j,j*(10-j),5*j][k],A=D(n-1),S=D(n)-A;
    return [frame()+b(8,8,344,147,paper)+ground(23,59,314)+r(26,j=>l(31+12*j,59,31+12*j,65,slate,1.4))+
      cast(31+12*D(n),43,.5)+(i===2987?e(20+12*D(n),21,12,7,orange):'')+r(5,j=>{
        const x=31+12*(h?0:D(j)),w=12*(D(j+1)-D(j)),y=h?76+j*17:96;
        return tap(1,j+1,bar(x,y,w-2,10,j+1===n?orange:teal)+d(x,y+5,4,blue));
      })+tap(2,1-h,panel(159,h?83:106,h?166:155,'第 '+n+' 秒',S+' 格'))+
      tabs(0,k,['加速','减速','匀速'],179,7,182)+rail(1,n,1,5,179,211,120),
      labels(i)[k]+'，'+(h?'各段左对齐':'沿原路标记')+'。第 '+n+' 秒从 '+A+' 到 '+D(n)+' 格，走 '+S+' 格。',
      '三种运动五秒都走 25 格。'+(k===0?'间距越来越大。':k===1?'间距越来越小。':'间距不变。')+(i===2987?'空气与车相互作用，位置记录不足以分离推力和阻力。':'这组减速按第五秒末速度降为零画出。')];
  });
  for(const i of [2784,2785])add(i,'等时记录 · 找到变化的区间',i===2784?'各段用时相同。把记录移到同一条路上，检查哪段走得更远。':'把各时刻速度箭头平移到同一起点，辨认增加、减少或不变。',[C('读法',['并排','叠合'])],(n,k,h)=>{
    const V=i===2784?[2,2,3,5,8]:[0,2,4,4,2],a=k?0:n-2,z=n-1,U=i===2784?' 格':' 格/秒',A=V[a],B=V[z],M=V.at(i===2784?4:2);
    return [frame()+r(5,j=>{
      const y=23+j*30,v=V[j]*130/M,c=j===a?blue:j===z?orange:muted;
      return (j?tap(0,j+1,pin(21,y,j+1,c)):pin(21,y,1,c))+l(43,y,173,y,paper,12)+
        (i===2784?bar(43,y-5,v,10,c):arrow(43,y,43+v,y,c,4))+text(187,y+4,V[j],20);
    })+tap(2,1-h,b(204,9,147,141,paper)+arrow(218,52,218+A*15,52,blue,5)+arrow(218,h?61:91,218+B*15,h?61:91,orange,5)+
      text(277,130,mag(B-A)+U,133,ink,16))+rail(0,n,2,5,179,25,113)+tabs(1,k,['与前点比','与首点比'],179,156,198),
      (h?'叠合':'并排')+'记录 '+(a+1)+' → '+n+'，'+A+' → '+B+'，净变化 '+fmt(B-A)+U+'。',
      (i===2784?'相同时间内路程越大，平均速度越大。推力影响还需同车同表面对照。':'相邻时刻比较更能定位速度改变的时段。')+'只看首尾差会遗漏中间变化。'];
  });
  for(const i of [116,175,550,2622])add(i,'撤去推力 · 保留已有的运动',({116:'将松手的小车与静止的书换位比较。红色箭头表示阻力方向。',175:'切换课桌和滑出的冰球。水平合力为零时，速度一定为零吗？',550:'同一只球离脚后，改变草地的阻碍，比较同一时刻向前的路程。',2622:'上方是无阻力的参照运动。下方改变减速大小，检查速度降为零之后位置是否还变。'})[i],
    [C('叠印间隔',['每秒','每半秒'])],(t,k,h)=>{
      const T=orig(i).max,v0=(i===116&&k||i===175&&!k)?0:4,a=i===2622?k:i===175||!v0||i===550&&k?0:1,S=262/(4*T),X=(q,z)=>{const u=z?Math.min(v0/z,q):q;return v0*u-z*u*u/2},v=Math.max(0,v0-a*t);
      return [frame()+by([0,a],(z,j)=>{
        const y=65+75*j,x=40+S*X(t,z),u=j?v:v0;
        return ground(26,y,306)+r(Math.floor((1+h)*t)+1,o=>d(40+S*X(o/(1+h),z),y-6,3.4,sea))+
          tap(2,1-h,(!v0?b(x-18,y-13,36,13,i===175?tan:blue):i===550?spot(x,y-12,j?orange:blue,11):i===175?e(x,y-5,12,5,navy):cast(x,y-14,.47)))+
          arrowX(x,y-31,u,blue,9)+(j&&u?arrowX(x,y-22,-z,berry,16):'')+text(179,y-44,(j?'本次：':'无阻力：')+fmt(X(t,z))+' m · '+fmt(u)+' m/s',300);
      })+rail(0,t,0,T,178,26,122)+(i===2622?rail(1,k,0,2,178,198,133):tabs(1,k,labels(i,1),178,171,183)),
      (i===2622?'减速大小 '+a+' m/s²':labels(i,1)[k])+'，'+t+' s 走 '+fmt(X(t,a))+' m，速度 '+fmt(v)+' m/s。'+(h?'半秒':'一秒')+'印一次。',
      '蓝箭头表速度。'+(v0?'撤去推力后仍在运动，惯性不是额外的力。':'静止物体也有惯性。')+(a?'匀减速模型在停止后保持静止。':'合力为零，原速度保持不变。')];
    });
  add(185,'回升斜面 · 从斜坡到水平','左端从 1 m 高处静止释放，不计损失。沿右坡试量距离，问哪一点与出发处等高？',[R('试量距离',0,12,1.5,'m',.1)],(a,s)=>{
    const L=a?1/sin(a):Infinity,H=Math.min(1,s*sin(a)),q=Math.min(92,206/Math.max(1,Math.min(12,L),s)),X=x=>121+x*q*cos(a),Y=x=>133-x*q*sin(a);
    return [frame()+l(17,133-q,343,133-q,teal,2,'5 4')+l(24,133-q,121,133,slate,5)+l(121,133,X(a?L:12),a?Y(L):133,slate,5)+
      l(121,133,X(Math.min(L,s)),Y(Math.min(L,s)),orange,4)+spot(24,127-q,blue,6)+spot(X(Math.min(L,s)),Y(Math.min(L,s))-6,orange,6)+
      text(182,20,'试量 '+s+' m · 实际回升 '+fmt(H,2)+' m',318)+text(181,153,a?'等高需 '+fmt(L)+' m':'理想水平面 · 继续前进',258)+pairRails([a,0,75],[s,0,12]),
      '坡角 '+a+'°。沿坡试量 '+s+' m，'+(a?'达到 1 m 需约 '+fmt(L)+' m，'+(s>=L?'已到回升极限。':'还差 '+fmt(L-s)+' m。'):'不可能回到原高。'),
      '纵横同标度，图随距离缩放。右坡逐渐放平，回升同一高度要走得越远。水平面上若无阻力，物体就一直匀速运动。'];
  });
  for(const i of [154,528,556,3374])add(i,'惯性 · 两个参照点',({154:'小车在第 2 秒突然停下，追踪泡棉与车上的黄线。',528:'车启动或停下的瞬间，上方物体未受水平冲量。暂不计后续接触。',556:'盒子突然停止，暂不计盒底阻力。对照盒子里橡皮停止前所在的位置。',3374:'地面格线和车上黄线同时显示。按拍检查木块相对黄线的偏移。'})[i],
    i===3374?[C('参照',['地面','小车'])]:i===556?[C('观察',['位置','与起点之差'])]:[],(t0,k,h)=>{
      const box=i===556,stop=box||i===154||k,U=box?k:i===3374?1:2,t=box?t0/1000:i===154?t0-2:t0,B=(stop?t:0)*U,V=(stop?Math.min(t,0):t)*U,
        S=box?1200:i===3374?11:i===154?31:55,f=i===154?k:box?0:h,x=box?106:i===154?208:161,X=x+(B-f*V)*S,Z=x+(1-f)*V*S,D=B-V,unit=box?'cm':i===3374?'格':'m';
      return [frame()+r(18,j=>l(10+j*20-(f*V*S)%20,40,10+j*20-(f*V*S)%20,140,muted,1))+
        text(181,21,box?['位置','与起点之差'][h]:(f?'随车观察':'地面观察')+' · '+(stop?'停车':'启动'),313)+
        (box?b(52,69,256,45,'none',7,slate,4)+dim(b(x-18,88,36,23,sea),.45):b(Z-72,108,144,11,teal)+r(2,j=>wheel(Z-42+j*84,129,(V*S)*5,.53)))+
        l(Z,54,Z,122,tan,4)+arrow(Z,59,X,59,berry,3)+b(X-15,83,30,25,orange,5,ochre,2)+
        (box&&h?scaleX(x,73,120,0,10,5):'')+ground(13,142,334)+rail(0,t0,0,orig(i).max,178,25,137)+
        (box?rail(1,k,0,1,178,203,126):tabs(1,k,labels(i,1),178,177,176)),
        t0+orig(i).unit+'，'+(box?'原速 '+k+' m/s · '+['位置','与起点之差'][h]:(stop?'停车':'启动')+' · '+(f?'车系':'地面系'))+'。相对黄线偏移 '+mag(D*(box?100:1))+' '+unit+'。',
        '向右为正。'+(box?'图中只看碰壁前，接触后将受到盒壁作用。':'先变速的是车。忽略摩擦等影响，物体短时保持原来的地面速度，换参照物并不改变两者的相对位移。')];
    });


  // Free-body diagrams. Separate the body in question from its surroundings
  // without moving a force arrow onto the other member of an interaction pair.
  const crate=(x,y,w=68,h=45,c=sand)=>at(x,y,b(-w/2,-h/2,w,h,c,5,ochre,1.5)+
    l(5-w/2,5-h/2,w/2-5,h/2-5,tan,2)+l(w/2-5,5-h/2,5-w/2,h/2-5,tan,2));
  const palm=(x,y,s=1,a=0)=>at(x,y,b(-60,-19,47,38,blue,5)+b(-23,-13,21,28,sand,4,ochre)+
    p('M-11 13Q-6 17 0 13V-26Q-1 -34 -6 -30L-12 -10L-14 -14Q-17 -20 -20 -14L-19 8Z',sand,ochre,1.5),s,a);
  const shoe=(x,y,s=1)=>at(x,y,p('M-34 -42H-7L3 -23L37 -16Q48 -10 44 -2H-33Q-37 -5 -34 -13Z',teal,navy,1.8)+
    b(-34,-38,27,8,ice,2)+b(-36,-7,81,7,paper,2,navy,1)+r(3,j=>l(-10+j*7,-16,-1+j*7,-22+j*2,paper,2)),s);
  const vase=(x,y,m=.25)=>at(x,y,p('M-19 0Q-38 -21 -14 -43L-16 -62H16L14 -43Q38 -21 19 0Z',ice,blue,2)+
    (m?b(-18,-2-57*m,36,57*m,aqua,2):'')+e(0,-62,16,4,paper,blue,1.5)+
    (m?e(0,-2-57*m,19+4*sin(400*m),3,aqua):'')+p('M-16 -9Q-21 -21 -15 -30','none',paper,3));
  const support=()=>b(42,119,239,13,teal,3)+b(55,132,15,23,navy)+b(254,132,15,23,navy);
  add(160,'力的来源 · 悬挂和离手','只突出一种力。拖动金点，标出这支力的大小。再隐去环境看箭尾属于谁。',[C('观察层',['周围物体','受力图'])],(k,F,h)=>{
    const y=k?80:56;
    return [frame()+(!h?(k?ground(36,149,145)+dim(palm(79,135,.62,-48),.8):l(70,16,188,16,navy,4)+l(124,16,124,56,slate,2)):'')+
      tap(0,1-k,k?spot(124,80,orange,20):b(65,56,118,60,teal,7)+text(124,92,'招牌',96,paper,19))+
      spot(124,y,blood,4)+arrow(124,y,124,y+(k?1:-1)*F*5,berry,4)+panel(218,42,128,k?'球受重力':'牌受拉力',F+' N')+
      tabs(0,k,['悬挂','离手'],177,8,135)+rail(1,F,1,8,177,170,160)+choice(2,h,h?'恢复环境':'只留物体',278,131),
      (h?'受力图':'情境图')+' · '+(k?'地球对球的重力向下':'钢丝对招牌的拉力向上')+'，大小 '+F+' N。',
      k?'离开手之后已经没有手的推力。即使球向上运动，重力也向下。':'静止时还要补上地球对招牌等大的向下重力。图中只显示钢丝的作用。'];
  });
  for(const i of [163,167,511,577,586]){
    const motor=i===511,down=i===577,hands=i===163,action=i===167;
    add(i,'互换施力者与受力者',({163:'甲在左，乙在右。点手掌，查看写进这只手的受力记录中的力。',167:'把箱与手换成鞋与地面，找出方向相反的那对力。',511:'列车向右行驶。选择受力车体，查看另一车通过连接装置给它的拉力。',577:'只看竖直按压。点手或桌面，核对这对力是不是同时出现。',586:'向右为前，比较脚向后蹬地和地面对脚的作用。'})[i]+' 蓝红箭头略微错开，以便观察。',
      action?[C('研究对象',['受力者甲','另一方','两者'],2)]:down?[]:[R('作用力',1,10,5,'N')],(a,b0,h)=>{
        const foot=i===586||action&&a,mode=down?b0:action?h:a,F=down?a:b0,which=action?2:down?1:0,slider=down?0:1,
          pair=hands?['乙手','甲手']:motor?['车厢','车头']:foot?['跑鞋','地面']:down?['手','桌面']:['木箱','手'],
          parts=down?[palm(180,90,.85,90),b(79,90,202,26,teal)+r(2,j=>b(95+156*j,116,14,28,navy))]:
          foot?[shoe(181,91,1.36),ground(58,91,240)+b(58,99,240,32,'#d6c4a4')]:
          motor?[van(114,89,1.2),van(246,89,1.2)]:[hands?palm(180,83,1.55,180):crate(223,83,86,68),palm(180,83,1.55)],
          arrows=down?[arrow(164,90,164,90-F*3,navy,4),arrow(196,90,196,90+F*3,blood,4)]:foot?
            [arrow(183,86,183+F*10,86,blue,4),arrow(183,110,183-F*10,110,blood,4)]:
            [arrow(180,61,180+F*11,61,blue,4),arrow(180,103,180-F*11,103,blood,4)],
          dir=down?['上','下']:['右','左'],desc=j=>pair[1-j]+'对'+pair[j]+'向'+dir[j];
        return [frame()+tag(180,17,mode===2?'同时 · 每支 '+F+' N':pair[mode]+'受力 '+F+' N',186)+
          (motor?l(159,93,201,93,slate,6):'')+
          by(parts,(part,j)=>tap(which,j,dim(part,j===mode||mode===2?1:.35)))+
          by(arrows,(ar,j)=>j===mode||mode===2?group(ar,'pointer-events="none"'):'')+
          text(180,151,mode===2?desc(0)+' · '+desc(1):desc(mode),314)+
          tabs(which,mode,motor?pair:[...pair,'同时'],179,6,187)+rail(slider,F,down?0:1,down?20:10,179,218,113),
          '观察'+(mode===2?'双方':pair[mode])+'。'+(F?(mode===2?desc(0)+'，'+desc(1):desc(mode))+'，大小 '+F+' N。':'接触力为零，不画箭头。'),
          '两力同时产生，等大反向，作用在不同物体上。'+(motor?'只有其中一支是选中车体受到的拉力。':foot?'这里取鞋底不打滑时的水平摩擦。':'互换施力者和受力者，不能将两力当成同一物体上的平衡力。')];
      });
  }
  add(617,'辨认重力、弹力和摩擦力','点图切换施力来源，打开作用之前的轮廓。只画正在研究的一支力。',[C('对照',['当前','叠加之前']),R('示意力',1,10,6,'N')],(k,h,f)=>{
    const x=k===2?149:109,y=82;
    return [frame()+tap(0,(k+1)%3,(k===2?ground(32,102,183)+crate(x,y,42,40)+arrow(112,39,187,39,teal):
      k?p('M21 73Q109 163 198 73','none',blue,4)+spot(x,y+13,orange,22):
      e(x,147,90,19,sea)+spot(x,y,orange,16))+
      (h?[d(x,42,16,'none',slate,2),l(21,73,198,73,slate,2,'3 3'),dim(crate(70,y,42,40),.4)][k]:'')+
      [arrow(x,y,x,y+5*f,blood),arrow(x,116,x,116-6*f,blood),arrow(x,101,x-f*8,101,blood)][k])+
      panel(218,33,133,['地球吸引','弹性网面','接触桌面'][k],['重力','弹力','摩擦力'][k])+choice(1,h,h?'移除对照':'看之前',281,124)+
      tabs(0,k,['下落','形变','滑动'],178,7,178)+rail(2,f,1,10,178,211,115),
      (h?'叠加之前':'当前')+' · '+['地球对球向下吸引','下陷网面对球向上托','桌面对向右滑的物块向左阻碍'][k]+'，示意 '+f+' N。',
      ['重力可以隔开距离发生。','网面有恢复形状的趋势。','摩擦力阻碍接触面间的相对滑动。'][k]+'轮廓只用于说明情境，不能由画面反推力的大小。'];
  });
  add(774,'接触处放大 · 岩角与岩台','选择接触处，再交换研究对象。不由姿态猜出力的数值。',[C('受力者',['人','岩石']),C('图层',['姿态','接触放大'])],(k,h,u)=>{
    const part=k?'脚':'手',rock=k?'岩台':'岩角',x=k?83:121,y=k?140:50;
    return [frame()+p('M152 6H192V151H58V140H142V60H120V45H152Z','#ad9478',slate,1.5)+
      poly([[121,50],[79,69],[65,99],[94,107],[83,140]],teal,11)+d(78,44,13,sand,ochre)+
      tap(0,0,spot(121,50,orange,9))+tap(0,1,shoe(83,140,.45))+target(x,y,17)+
      tap(2,1-u,at(272,80,b(-69,-69,138,139,paper,14)+
        (u?at(0,0,b(-43,0,86,37,h?tan:muted)+(k?shoe(0,0):palm(0,0,.95,90)),1,k?0:-60):
        b(-25,4,50,20,h?tan:muted)+(k?shoe(0,4,.5):palm(0,4,.5,90)))+
        arrow(-51,h?40:-35,-27,h?15:-11,berry)+text(0,57,'受力：'+(h?rock:part),114)))+
      tabs(0,k,['手','脚'],178,9,143)+tabs(1,h,['研究人','研究岩石'],178,160,191),
      (u?'放大':'姿态')+' · '+(h?'人的'+part+'作用于'+rock:rock+'作用于人的'+part)+'。',
      '左边圈出接触点，右边红色引线只标受力对象。完整受力还要考虑其他接触和重力。'];
  });
  for(const i of [108,778,619,565]){
    const lamp=i===778,weight=i===565,water=i===619,clock=i===108;
    add(i,'平衡 · 区分对象与状态',({108:'静止闹钟重 3 N。蓝箭头是桌对钟的力，红箭头换成钟对桌的力后还平衡吗？',778:'悬灯竖直方向、匀速箱子水平方向各画一次。切换显示其中一支和两支。',619:'花瓶质量 0.60 kg，取 g = 10 N/kg。向瓶内加水，再单看瓶和水组成的整体。',565:'只观察静止或竖直匀速的阶段。改变速度方向，不计空气阻力和测力计本身的质量。'})[i],
      lamp?[R('箱子拉力',1,6,4,'N')]:weight?[R('经过',0,2,1,'s',.2)]:[C('图层',['周围环境','受力对象'])],(k,h,a)=>{
        const box=lamp&&k,F=water?6+10*k:clock?3:weight?h:box?a:4,context=!weight&&!lamp&&!h,
          y=weight?86+(k===1?-1:k===2?1:0)*18*a:clock?94:box?98:82,
          scene=clock?disc(129,y,25,navy,45):water?vase(129,119,k):box?crate(129,y,81,43):weight?
            b(113,y-12,32,24,tan,4,ochre,2)+l(129,y-12,129,12,slate,2):
            l(129,13,129,65,slate,2)+p('M101 95L118 63H140L157 95Z',gold,ochre,2)+d(129,96,8,orange);
        const supportY=clock||water?119:weight?y-12:64;
        return [frame()+(context?support():box?ground(39,120,192):'')+
          tap(lamp||weight?0:1,lamp?1-k:weight?(k+1)%3:1-h,scene)+
          (box?arrowX(129,y,F,blue,13)+(h?'':arrowX(129,y,-F,blood,13)):
            arrow(122,supportY,122,supportY-F*(weight?6:5),blue,3.8)+(lamp&&h?'':arrow(136,clock&&k?119:y,136,(clock&&k?119:y)+F*5,blood,3.8)))+
          panel(218,15,131,box?'水平拉力':weight?'测力计读数':lamp?'悬绳拉力':'支持力',fmt(F)+' N',blue)+
          (weight&&k?arrow(63,y,63,y+(k===1?-33:33),teal,4):'')+
          text(281,93,water?'增量 '+fmt(10*k)+' N':weight?labels(i)[k]:lamp?(h?'仅标一力':'大小相等'):k?'钟与桌':'只看钟',130)+
          (weight?rail(2,a,0,2,126,237,94):lamp?rail(2,a,1,6,126,237,94):'')+
          (water?rail(0,k,0,.5,178,22,149):tabs(0,k,labels(i),178,5,192))+
          (weight?rail(1,h,1,6,178,220,109):tabs(1,h,lamp?['两力','单力']:['环境','对象'],178,197,158)),
          (water?'水 '+k+' kg':labels(i)[k])+' · '+(weight?a+' s':lamp?'箱拉力 '+a+' N，'+(h?'只标一力':'两力'):h?'受力对象':'含环境')+'。'+(box?'水平拉力与摩擦力':lamp||weight?'拉力与重力':clock&&k?'桌对钟与钟对桌的力':'支持力与重力')+'各 '+fmt(F)+' N。',
          clock&&k?'两力作用对象不同，不能互相平衡。':water?'支持力增加 '+fmt(10*k)+' N，等于增加的水重。液面高度仅示意。':weight?'匀速换方向前后，所选两段各自合力都为零。不包括换向的过程。':'选定一个物体，再检查同一直线上大小相等、方向相反的两个力。'];
      });
  }
  for(const i of [533,762])add(i,'错线拉力 · 平移与转动','俯视，左力为 4 N。移动作用线，检查两力和为零时，板是否仍有转动趋势。忽略摩擦。',[C('图层',['作用线','对中心的力臂'])],(k,a,h)=>{
    const cars=i===533&&k,F=i===533?4:k,H=5*a,M=(F+4)*a/2;
    return [frame()+(!cars?crate(180,81,146,90,ice):cast(109,81+H,.8)+cast(251,81-H,.8))+
      tap(2,1-h,(h?l(180,81-H,180,81+H,plum,4)+d(180,81,4,plum):r(2,j=>l(26,81+H*(j?1:-1),333,81+H*(j?1:-1),slate,1.7,'3 5'))))+
      arrowX(105,81+H,-4,blue,13)+arrowX(255,81-H,F,blood,13)+text(67,39,'4 N',66)+text(294,39,F+' N',66)+
      text(180,150,cars?'分别受力':'合力 '+mag(F-4)+' N · 力矩 '+fmt(M)+' N·cm',322)+
      (i===533?tabs(0,k,['一板','双车'],178,7,163):rail(0,k,1,6,178,24,128))+rail(1,a,0,6,178,209,122),
      (h?'力臂':'作用线')+' · 错开 '+a+' cm。'+(cars?'两辆车各受一个力。':'板上合力 '+mag(F-4)+' N，关于中心的力矩大小 '+fmt(M)+' N·cm。'),
      cars?'两支力不在同一物体上。':F!==4?'合力非零，不能平衡。':a?'合力为零，作用线却不重合，板仍有转动趋势。':'同体、等大、反向、共线，可以保持平衡。'];
  });
  add(197,'给力标上三个要素','每格 3 N。点橙点换作用点，点箭身换方向。箭尾跟随作用点。',[],(n,h,k)=>{
    const y=h?44:82,S=k?-1:1;
    return [frame()+crate(180,82,264,76,ice)+r(13,j=>l(54+21*j,30,54+21*j,131,muted,1,'4 5'))+
      tap(2,1-k,arrow(180,y,180+21*n*S,y,blue,5))+tap(1,1-h,spot(180,y,orange,9))+
      text(180,150,'每格 3 N × '+n+' 格 = '+3*n+' N',275)+rail(0,n,1,6,178,27,142)+tabs(2,k,['向右','向左'],178,189,166),
      '从'+(h?'边缘':'中间')+'向'+(k?'左':'右')+'，力的大小 '+n*3+' N。','沿中心线作用时，对中心的力臂为零。平移到边缘，大小和方向相同也可能产生不同的转动效果。'];
  });
  add(591,'标尺与箭长 · 35 N 在哪','横拖金点，让蓝箭头与同标尺下 35 N 的橙箭头等长。图中厘米指纸面标尺。',[],(s,k)=>{
    const N=4+k,goal=35/N;
    return [frame()+scaleX(28,92,302,0,9,9)+arrowX(28,53,s,blue,302/9)+arrowX(28,134,goal,orange,302/9)+
      text(176,27,s+' cm · '+fmt(s*N)+' N',290)+grip(28+302*s/9,72,0,302/9)+
      tabs(1,k,['每厘米 4 N','每厘米 5 N']),
      '图上 '+s+' cm × '+N+' N/cm = '+fmt(s*N)+' N。35 N 需要 '+fmt(goal)+' cm。',
      goal>7?'蓝箭头最多 7 cm，当前标尺画不完。':s===goal?'两箭头长度相同，表示同样大的力。':'保持标尺相同，力越大，箭头越长。'];
  });
  add(199,'推门 · 量出垂直力臂','俯视。横拖门上的施力点，蓝色虚线表示力的作用线，绿色线段是从门轴引出的垂线。角度从门板方向量起。',[],(x0,F,a)=>{
    const x=34+215*x0,y=128,L=x0*sin(a),X=34+215*L*sin(a),Y=y-215*L*cos(a);
    return [frame()+b(31,y-7,222,14,sand,2,ochre)+d(34,y,10,slate,paper,2)+
      l(X,Y,x,y,blue,2,'3 3')+l(34,y,X,Y,teal,3)+spot(X,Y,jade,4)+arrow(x,y,x+F*10*cos(a),y-F*10*sin(a),blue,4)+
      grip(x,y,0,215)+tag(270,22,'力臂 '+fmt(L)+' m',146)+text(63,25,'俯视 · 门轴',103)+pairRails([F,2,8],[a,30,90],1,2),
      '距轴 '+x0+' m，夹角 '+a+'°。力臂 '+fmt(L)+' m × 推力 '+F+' N，转矩约 '+fmt(F*L)+' N·m。',
      '角度固定、力相同时，作用点远离门轴使转矩增大。垂直施力时力臂才等于离轴距离。'];
  });
  add(3300,'空心圆环 · 重心与支点','环质量 4 份。点环交换配重位置，移动悬线试着使它穿过合成重心。',[R('支点位置',-50,50,0,'%R',5)],(m,k,f)=>{
    const q=k?-1:1,z=m*q/(4+m),x=104+z*57,P=104+f*.57;
    return [frame()+tap(1,1-k,d(104,81,57,paper,teal,13)+d(104,81,3,teal)+r(m,j=>spot(104+q*57,81+(j-(m-1)/2)*10,tan,6)))+
      l(x,81,x,153,berry,2,'5 3')+l(P,7,P,136,blue,2)+spot(x,81,blood,6)+
      panel(190,13,158,'重心偏移',mag(z)+' R')+panel(190,78,158,'重心与支点相差',mag(z-f/100)+' R')+
      rail(0,m,0,4,179,26,130)+rail(2,f,-50,50,179,206,124),
      '配重 '+m+' 份在'+(k?'左':'右')+'。重心偏移 '+mag(z)+' 倍半径，支点偏移 '+f+'% 半径。',
      '按配重集中在环边一点计算，向右为正。'+(Math.abs(z-f/100)<1e-5?'重力作用线通过支点。':z>f/100?'重心在支点右侧，右侧有下沉趋势。':'重心在支点左侧，左侧有下沉趋势。')];
  });
  for(const i of [2787,3018])add(i,'推离与拉近','点人换边，再换力的方向或动作。箭头表示箱子受到的水平力。',i===3018?[R('水平力',1,12,6,'N')]:[],(k,h,F)=>{
    const S=k?-1:1,U=i===3018?h?-S:S:h?-1:1,push=U===S,x=180-S*36;
    return [frame()+ground(20,134,320)+tap(0,1-k,person(180-S*108,132,teal,1.75))+
      l(180-S*107,89,x,93,push?orange:slate,push?7:2)+tap(1,1-h,crate(180,99,72,64))+
      arrow(x,82,x+U*8*F,82,blood,4)+spot(x,82,orange)+tag(184,28,(push?'推离':'拉近')+' · '+F+' N',154)+
      tabs(1,h,labels(i,1),178,10,152)+rail(2,F,1,12,178,199,126),
      '人在'+(k?'右':'左')+'，对箱子施加向'+(U>0?'右':'左')+'的 '+F+' N 水平力，表现为'+(push?'推。':'拉。'),
      '观察受力方向是背离人还是指向人。只靠这一个力还不能确定箱子是否已经开始运动。'];
  });


  // Signed force sums and inverse problems, with a common origin.
  for(const i of [327,369,178,574]){
    const inv=i===369||i===178;
    add(i,'共线力 · 走到合力的端点',({327:'观察作用在同一箱子上的三项水平力。点加力开关，使合力回到零。',369:'正向指东。先标出合力终点，再试着补上另一支力。',178:'把同一作用效果换成一支力。让已知力反向，保持合力不变，缺的一段如何改变？',574:'已有向右的 5 N。改变第二个右向力和向左的阻力，使物体保持匀速直线运动。'})[i],
      [C('画法',['首尾相接','共同起点'])],(a,z,j,h)=>{
        const k=i===327?h:j,V=inv?[a,z-a]:i===327?[a,-z,j]:[5,z,-a],sum=V.reduce((u,v)=>u+v,0),scale=inv?8:9,
          X=x=>180+scale*x,source=q=>k?0:V.slice(0,q).reduce((u,v)=>u+v,0);
        return [frame()+scaleX(39,17,282,-141/scale,141/scale,6)+l(180,14,180,151,slate,1.6,'3 3')+
          tap(i===327?3:2,1-k,by(V,(u,q)=>arrowX(X(source(q)),47+24*q,u,[blue,orange,teal][q],scale)+
            l(X(u+source(q)),47+24*q,X(u+source(q)),65+24*q,muted,1,'2 2'))+arrowX(180,120,sum,blood,scale))+
          text(i===327?117:179,151,'合力 '+V.map(x=>mag(x)).join(' ')+' ＝ '+mag(sum)+' N',i===327?222:318)+
          (i===327?choice(2,j,j?'移除 1 N':'加 1 N',289,146,101):'')+pairRails([a,orig(i).min,orig(i).max],[z,orig(i,1).min,orig(i,1).max]),
          (k?'共起点':'首尾相接')+' · 向右为正。'+(inv?'合力 '+z+' N 减去已知力 '+a+' N，另一力为 '+mag(z-a)+' N。':'各力 '+V.map(v=>mag(v)).join('、')+' N，合力 '+mag(sum)+' N。'),
          (sum?'合力'+newV(sum)+'，指示速度变化的方向。':'合力为零，静止或匀速直线运动都可能。')+'箭头沿竖直方向错开只为读图。'];
      });
  }
  add(541,'下降中 · 两支力与一支速度箭头','纸模型重 4 N，向下运动。只看这一瞬间，改变阻力和速度示意值，辨别速度方向与合力方向。',[R('下落速度',1,8,4,'m/s')],(F,v)=>{
    const A=4-F;
    return [frame()+p('M43 73L112 49L162 79L91 107Z',paper,blue,1.6)+arrow(92,77,92,125,blood,4)+
      arrow(112,77,112,77-F*8,blue,4)+arrow(180,56,180,56+v*10,teal,4)+panel(211,10,137,'重力 − 阻力',fmt(A)+' N')+
      arrow(277,111,277,111+A*9,plum,4)+text(105,152,'绿色表示下降速度',188)+pairRails([F,0,8],[v,1,8]),
      '向下为正。此刻速度 '+v+' m/s，合力 4 − '+F+' = '+fmt(A)+' N。',
      !A?'加速度为零。若平衡一直维持，速度才一直不变。':A>0?'重力大，速度正在增大。':'阻力大，向上合力使下落速度减小。'];
  });
  for(const i of [600,615]){
    const jar=i===600;
    add(i,'平衡阶段和变化瞬间',jar?'静止花瓶和匀速车都有平衡的力。改变车的阻力，同时调节牵引力维持匀速。':'甲车匀速。把反推的阻力用于乙段刚改变牵引力的一刻。两段取同样阻力。',[R('匀速段进度',0,100,50,'%')],(a,z,t)=>{
      const T=jar?z:t,F=jar?a:z;
      return [frame()+r(2,j=>{
        const y=45+j*75,x=111+T*.98,U=j?F:a;
        return jar&&!j?at(29,4,vase(114,68)+ground(51,68,119)+arrow(125,68,125,28,blue)+arrow(143,32,143,72,blood),.87)+
          panel(230,8,121,'花瓶静止','合力 0'):(ground(10,y+18,325)+cast(x,y,.59)+arrowX(x,y-5,U,blue,4)+arrowX(x,y+8,-a,blood,4)+
          text(172,y-27,(j?jar?'匀速车':'乙段':'甲段')+' · '+U+' − '+a+' = '+fmt(U-a)+' N',325));
      })+pairRails([a,orig(i).min,orig(i).max],[z,0,jar?100:25]),
        '进度 '+T+'%。阻力 '+a+' N，'+(jar?'匀速时牵引力也为 '+a+' N。':'乙牵引 '+F+' N，向右为正，合力 '+mag(F-a)+' N。'),
        jar?'静止与匀速运动都不需要非零合力来维持。车只标水平分力。':'同一位置截取乙段刚变力的瞬间。速度不会立刻跟着合力变向。'];
    });
  }
  add(2588,'四支力 · 飞行方向与阻力','只看相对空气水平飞行的瞬间，升力和重力各 4 格，阻力 2 格。点飞机切换水平与竖直方向。',[C('分量',['全部','水平','竖直'])],(F,k,h)=>{
    const S=k?-1:1,sum=(F-2)*S;
    return [frame(ice)+cloud(54,36,.63)+cloud(306,115,.7)+tap(2,(h+1)%3,at(181,86,p('M-64 -26H-51L-31 -8H43L68 4L52 10H-52Z',paper,blue,2)+
      p('M16 1L-25 26H-43L-19 1Z',sea,blue)+r(5,j=>d(j*9-11,-3,2,navy)),1,k?180:0))+
      (h===1?'':arrow(177,83,177,21,blue,4)+arrow(177,87,177,149,blood,4))+
      (h===2?'':arrowX(181,69,S*F,teal,25)+arrowX(181,103,-S*2,ochre,25))+
      arrowX(49,143,S,navy,32)+text(295,38,h===2?'上下平衡':'水平合力 '+mag(sum),118)+
      rail(0,F,0,4,179,24,130)+tabs(1,k,['向右飞','向左飞'],179,170,184),
      (['全部力','水平分量','竖直分量'][h])+' · 飞行'+newV(S)+'，推力 '+F+' 格，阻力 '+newV(-S)+'。水平向右为正，合力 '+mag(sum)+' 格。',
      '绿推力、橙阻力，蓝升力、红重力。短黑箭头是运动方向。本图不适用于倾斜飞行。'];
  });
  add(2442,'气球轨道 · 气流和运动方向','沿轨道横拖气球。点出气口调换两段录像。若删掉气流标记，还能从画面直接读出全部信息吗？',[],(v,k,h)=>{
    const S=k?1:-1,x=180-S*.98*v;
    return [frame()+l(15,45,344,45,navy,2)+l(180,25,180,146,slate,1.2,'4 4')+b(x-27,39,54,13,tan,2)+
      tap(1,1-k,b(x+S*42-11,76,22,19,ochre,5))+e(x,85,44,35,orange,blood,1.4)+e(x-8,68,20,7,sand)+
      (!h?r(4,j=>arrow(x+S*(55+j*5),70+j*11,x+S*(88+j*10+v*.2),70+j*11,blue,2)):'')+
      arrowX(x,139,-S,teal,49)+grip(x,45,0,-S*.98)+tabs(1,k,['向左出气','向右出气'],178,8,185)+tabs(2,h,['完整','缺图'],178,196,159),
      '回放 '+v+'%，开口'+newV(S)+'。'+(h?'气流图缺失，只能推测气流方向。':'空气'+newV(S)+'排出。')+'模型开始'+newV(-S)+'移动。',
      '绿色标气球，蓝色标气流。两者运动方向相反，箭长不表示力或速度的大小。'];
  });
  add(527,'隔空改变运动 · 两车之间','切换两车相对的磁极，拖过等时记录。比较车间空隙变化与磁力的方向。',[C('叠加',['仅本帧','和首帧对照'])],(n,k,h)=>{
    const X=t=>k?130-5*(t-1)**2:78+5*(t-1)**2,x=X(n);
    return [frame()+ground(24,140,314)+r(2,j=>{
      const q=j?360-x:x,a=j&&!k||!j;
      return (h?dim(cast(j?360-X(1):X(1),118,.76),.3):'')+cast(q,118,.76)+
        tap(1,1-k,by(a?['S','N']:['N','S'],(s,z)=>tag(q+40*z-20,79,s,39,s==='S'?blue:blood)))+
        arrowX(q,50,(k?-1:1)*(j?-1:1),teal,39);
    })+text(180,24,'磁体间隙 '+(280-2*x)+' 图格',259)+rail(0,n,1,4,179,25,140)+tabs(1,k,['异名极','同名极'],179,183,165),
      '第 '+n+' 帧。'+(h?'叠加首帧。':'只看本帧。')+(k?'同名极排斥，空隙增大。':'异名极相吸，空隙减小。'),
      '空隙还在，磁力已经能改变两车的运动状态。这里只展示记录趋势，箭长不表示真实的磁力大小。'];
  });
  add(13,'接触时刻 · 形变和运动','点下方三帧逐一放大，看球的外形与蓝色速度箭头是否同时变化。换成反弹重看。',[R('入射速率',1,6,4,'m/s')],(n,k,v)=>{
    const x=[73,218,k?86:209][n],V=[v,0,k?-v:0][n];
    return [frame()+b(240,17,k?21:36,125,teal)+e(x,78,n===1?22:31,n===1?41:31,orange,ochre,2)+
      arrowX(x,78,V,blue,11)+text(308,75,fmt(V),85)+text(308,98,'m/s',65)+tabs(0,n,['靠近','压扁','之后'],177,9,167)+rail(2,v,1,6,177,198,129)+choice(1,k,k?'改成接住':'改成反弹',124,139),
      labels(13)[n]+'，'+(k?'等速反弹':'被接住')+'。向右为正，初速 '+v+' m/s，图示时刻速度 '+fmt(V)+' m/s。',
      '压缩最大时，球心可瞬时停下。即使反弹前后速率相同，方向改变也是运动状态改变。'];
  });
  add(161,'固定中心也能变形','横拖夹板，追踪泡棉中的标记。再单独移动整套夹具，能只改变位置而不改变宽度吗？',[R('整体平移',-4,4,0,'cm')],(s,u)=>{
    const X=180+10*u,w=100-s*10;
    return [frame()+ground(17,131,324)+b(X-w,51,2*w,67,sand)+r(2,j=>b(X+(j?w:-w-10),33,10,98,teal))+
      r(7,j=>d(X+(j-3)*w/3,84,j===3?7:3,j===3?blood:ochre))+l(180,30,180,131,blue,2,'4 4')+
      grip(X+w+5,61,0,-10)+grip(X,110,1,10)+text(180,21,'当前宽度 '+(20-2*s)+' cm',217)+text(180,152,'中心偏移 '+mag(u)+' cm',212)+pairRails([s,0,5],[u,-4,4]),
      '两侧各推进 '+s+' cm，宽度共缩短 '+2*s+' cm。中心移动 '+mag(u)+' cm。','以原中心为零，向右为正。宽度变化可证明形变，中心移动可以反映整体位置变化。'];
  });
  add(597,'等间隔记录 · 位置和轮廓','点图转换起跑和落垫两段独立记录。叠加每隔一拍的标记，找出哪一处显示运动改变，哪一处显示形变。',[C('对照',['显示叠印','只留当前'])],(n,k,h)=>{
    const x=j=>46+16*j*j,H=[0,0,14,28,11][n];
    return [frame()+tap(1,1-k,k?p('M23 82Q117 82 180 '+(82+2*H)+'Q243 82 337 82V143H23Z',aqua,teal,2)+
      person(180,n===0?66:82+2*H,blue,1.2)+(!h?l(23,82,337,82,slate,2,'6 5'):''):
      ground(24,133,312)+(!h?r(n,j=>dim(person(x(j),133,teal,1.6),.31)):'')+person(x(n),133,blue,1.6)+
      arrowX(x(n),56,1,orange,41))+text(175,22,k?'记录垫面形状':'等时记录位置',218)+rail(0,n,0,4,178,26,148)+tabs(1,k,labels(597,1),178,198,149),
      (h?'只留当前':'叠加对照')+' · 第 '+n+' 帧，'+(k?'垫面中心下陷 '+2*H+' 图格。':'距起点 '+n*n+' 格。'),
      k?'下陷支持受力会引起形变，不能直接读出力的大小。':'相邻记录间距逐渐增大。起跑中，地面对脚向前的摩擦力有助于加速。'];
  });
  add(3338,'同时长才好比 · 两个球','两个球从同一位置开始，拖动标记使时间窗口相同，再比较走过的格数。',[C('标记',['终点','逐拍'])],(a,z,h)=>{
    return [frame()+by([a,z],(n,j)=>{
      const y=57+72*j,u=2+j;
      return l(34,y,313,y,muted,4)+r(10,o=>l(34+31*o,y-5,34+31*o,y+5,slate))+
        (h?r(n,o=>d(34+31*u*o,y,6,teal)):'')+spot(34+31*u*n,y,j?orange:blue,13)+text(150,y-24,(j?'乙':'甲')+' · '+n+' 拍 · '+n*u+' 格',236);
    })+pairRails([a,1,3],[z,1,3]),'甲 '+a+' 拍 '+2*a+' 格，乙 '+z+' 拍 '+3*z+' 格。'+(h?'逐拍记录。':'终点记录。'),
      a===z?'两球观察时间相同，乙走得更远。':'总格数不能直接判断快慢，先统一拍数再比较。'];
  });
  add(2567,'接触与恢复 · 弹性网面','拖动球改变下陷量。点网面或球，分别看它们在接触处受到的弹力。简化为无预紧，忽略网面自重。',[],(n,h)=>{
    const y=66+7*n;
    return [frame()+r(2,j=>b(17+317*j,40,9,108,slate))+l(23,66,338,66,muted,2,'4 3')+
      tap(1,1,r(4,j=>p('M22 '+(62+3*j)+'Q180 '+(62+14*n+3*j)+' 338 '+(62+3*j),'none',teal,1.9)))+
      tap(1,0,spot(180,y-25,orange,25))+grip(180,y-25,0,7,true)+
      (h!==1?arrow(165,y,165,y-4*n,blue,3):'')+(h!==0?arrow(195,y,195,y+4*n,blood,3):'')+
      text(86,26,'下陷 '+n+' cm',123)+tabs(1,h,labels(2567,1)),
      labels(2567,1)[h]+' · 下陷 '+n+' cm。'+(n?'球受到向上的弹力，网面受到向下的弹力。':'原形下示意弹力为零。'),
      '两力等大、反向，属于不同物体。箭头只表示方向，图中省略其他力。'];
  });
  add(2786,'卸载后再看 · 复原还是残留','切换三条同形材料，点不同阶段。摆放初始轮廓作为比较基准。',[C('对照',['原形','受力时形状'])],(k,a,h)=>{
    const shape=(u,c)=>u&&a===2?l(36,54,155,97,c,9)+l(205,106,324,54,c,9):p('M36 54Q180 '+(54+(u===1?154:u===2&&a===1?84:0))+' 324 54','none',c,9);
    return [frame()+dim(shape(h,slate),.31)+shape(k,teal)+(k===1&&a<2?arrow(180,52,180,125,blood,3):'')+
      r(3,j=>tap(1,j,pin(43+137*j,24,['甲','乙','丙'][j],a===j?ochre:slate)))+
      l(32,54,328,54,slate,1.5,'4 3')+tabs(0,k,labels(2786)),
      labels(2786,1)[a]+' · '+labels(2786)[k]+'，对照'+(h?'受力时形状。':'原形。'),
      k&&a===2?'丙已断裂，不能以此判定弹性大小。':!k?'三条初始形状相同。':k===1?'只看到弯曲，要等卸载才能判断恢复。':a?'仍有残余弯曲。':'恢复到初始形状。'];
  });
  const coil=(x,y,w,h=13)=>poly([[x,y],...ary(23,j=>[x+(j+1)*w/24,y+(j%2?h:-h)]),[x+w,y]],slate,2.5);
  for(const i of [2901,2902,509]){
    const hold=i===509;
    add(i,'形变 · 读出弹力和储能',hold?'横拖固定端旁的金点，使弹簧保持拉伸。静止时还会受力吗？':'原长 12 cm，在弹性限度内取劲度系数 100 N/m。拖端点，再点恢复，观察恢复到原长的瞬间。',
      hold?[R('劲度系数',50,150,100,'N/m',10)]:[C('观察层',['弹力','储能'])],(a,k,q)=>{
        const X=hold?8:12,u=hold?a-X:k?0:a,z=X+u,K=hold?k:100,F=-K*u/100,E=K*u*u/20000,x=34+z*15;
        return [frame()+l(34,38,34,127,navy,6)+l(34+15*X,36,34+15*X,128,orange,2,'4 4')+
          coil(34,88,x-34)+b(x,65,21,46,tan,3,ochre)+grip(x+10,89,0,15)+
          text(180,24,'原长 '+X+' cm · 当前 '+z+' cm',293)+
          (q?bar(35,46,148,9,muted)+bar(35,46,E*800,9,teal):arrowX(x+10,48,F,blood,13))+
          text(177,146,q?'弹性势能 '+fmt(E,4)+' J':'向右为正 · 弹力 '+fmt(F)+' N',278)+
          rail(0,a,orig(i).min,orig(i).max,179,27,134)+(hold?rail(1,k,50,150,179,204,124):tabs(1,k,['保持','恢复到原长'],179,175,177)),
          (hold?'保持长度 '+a+' cm，劲度系数 '+K+' N/m':(q?'储能':'弹力')+' · 初始偏移 '+a+' cm，'+(k?'恢复到原长':'保持形变'))+'。长度 '+z+' cm，弹力大小 '+fmt(Math.abs(F))+' N'+(F?newV(F):'')+'，弹性势能 '+fmt(E,4)+' J。',
          hold?'弹簧伸长时向左拉，若滑块保持静止，须有平衡它的力。':'弹力指向恢复原长的方向。储能为劲度系数乘形变量平方的一半。恢复原长时，原先储存的能量可转为动能等。'];
      });
  }
  add(588,'指针对准哪一格','沿指针拖动，保持向右数的格数，改用更细的分度。刻度从 2 N 起算。',[],(n,k)=>{
    const M=5*(k+1),X=30+300*n/M;
    return [frame()+b(8,34,344,110,paper,12,slate)+r(M+1,j=>l(30+300*j/M,94,30+300*j/M,j%(k+1)?110:119,blue,2))+
      l(30,94,330,94,blue,2)+text(30,137,2,43)+text(330,137,3,43)+arrow(X,54,X,92,blood,4)+grip(X,52,0,300/M)+
      text(180,21,'测力计 · '+fmt(2+n/M)+' N',260)+tabs(1,k,labels(588,1)),
      '每格 '+fmt(1/M)+' N。从 2 N 处向右数 '+n+' 格，读数 '+fmt(2+n/M)+' N。','两个整牛标记之间有 '+M+' 个间隔。相同格数在不同分度下表示的力不同。'];
  });


  // The belt speed is independent from the crate speed in the slipping case.
  // Below the static limit, friction balances the required horizontal force.
  for(const i of [162,125,592]){
    const stuck=i===125,book=i===592;
    add(i,'相对谁滑动',stuck?'质量 2 kg，从静止开始一起向右加速，假设带面能提供所需静摩擦。蓝绿箭头分别是两者的速度。':book?'台面不动，点书调转滑动方向。向右为正，红色摩擦力跟哪支箭头相反？':'蓝为箱速、绿为带速。红箭头表示箱所受的摩擦方向。带面与箱子都向右时，箱子能相对带面向左吗？',
      [stuck?C('图层',['地面坐标','随箱观察']):R('回放时间',0,1,.5,'s',.1)],(a,z,t)=>{
        const U=stuck?a*z:book?a?-2:2:a,V=book?0:stuck?U:z,S=stuck?2*a:book?a?z:-z:Math.sign(z-a),
          m=stuck?z:t,B=stuck?.5*a*z*z:t*U,w=stuck?42:book?50:31,
          X=book?180:92,x=X+w*(B-(stuck&&t?B:0)),delta=stuck?0:w*t*(V-U);
        return [frame()+b(20,90,318,29,book?tan:navy,12)+r(14,j=>l(30+(j*22+440+delta+x-X)%302,94,30+(j*22+440+delta+x-X)%302,114,book?sand:mint,2))+
          (book?tap(0,1-a,b(x-35,68,70,22,blue)+b(x-30,72,60,14,paper)):crate(x,68,59,44))+
          arrowX(x,34,U-(stuck&&t?U:0),blue,17)+arrowX(x,132,V-(stuck&&t?U:0),teal,17)+
          arrowX(x,89,S,blood,book?15:stuck?11:55)+l(X,19,X,120,slate,1.2,'3 4')+
          text(180,155,stuck?'相对静止 · '+fmt(S)+' N':'相对速度 '+fmt(U-V)+' m/s',290)+
          (book?tabs(0,a,labels(i),178,9,179):rail(0,a,0,orig(i).max,178,23,144))+rail(1,z,orig(i,1).min,orig(i,1).max,178,216,116),
          stuck?(t?'随箱观察':'地面坐标')+' · '+a+' m/s²，经过 '+z+' s，两者对地速度 '+fmt(U)+' m/s，静摩擦力 '+fmt(S)+' N。':
            m+' s · 相对速度 '+fmt(U-V)+' m/s。'+(book?'摩擦力 '+mag(S)+' N。':S?'箱子受到的滑动摩擦力'+newV(S)+'。':'没有相对滑动，不能单凭速度判定静摩擦大小。'),
          stuck?'水平合力来自静摩擦，F = 2a。相对带静止，不一定对地静止。':'滑动摩擦阻碍的是接触面间的相对滑动。图中运动按这段速度不变回放，其他力省略。'];
      });
  }
  add(191,'没有滑动 · 相对趋势','假定最大静摩擦足够。比较水平轻推和斜面静止，虚箭头指向没有摩擦时的趋势。',[C('观察',['趋势与摩擦','只留摩擦'])],(k,F,h)=>{
    return [frame()+at(174,94,ground(-155,24,310)+crate(0,0,70,47)+arrowX(0,22,k?F:-F,blood,18)+
      (h?'':l(0,-40,(k?-1:1)*F*18,-40,blue,2,'4 4')+arrowX((k?-1:1)*F*14,-40,k?-1:1,blue,4*F)),1,k?-17:0)+
      tag(93,21,(k?'沿坡向上':'水平向左')+' '+F+' N',159)+
      tabs(0,k,labels(191),178,8,189)+rail(1,F,1,5,178,217,118),
      (h?'只留摩擦。':'显示趋势。')+(k?'重力沿斜面的分量向下，静摩擦沿坡向上':'推力向右，静摩擦向左')+'，大小 '+F+' N。',
      '静摩擦抵抗相对滑动的趋势。物体仍静止，沿接触面的合力为零。'];
  });
  for(const i of [599,810]){
    const fixed=i===599;
    add(i,'静摩擦 · 达到上限以前',fixed?'从静止缓慢增大推力。最大静摩擦 10 N，滑动后本例取 7 N。':'从静止缓慢增大推力，移动虚线所示静摩擦上限。滑动后的摩擦大小未知。',
      [C('对照',['力的箭头','临界图线'])],(F,a,h)=>{
        const L=fixed?10:a,k=fixed?a:h,run=F>L,M=orig(i).max,f=run?fixed?7:null:F;
        return [frame()+graph(12,82,181,61,6)+l(15,138,15+170*L/M,138-108*L/M,blue,3)+
          (fixed?l(15+170*L/M,75,185,75,teal,3):'')+l(15+170*L/M,21,15+170*L/M,142,blood,2,'4 4')+
          (f==null?l(15+170*F/M,42,15+170*F/M,138,ochre,3):spot(15+170*F/M,138-108*f/M,orange,7))+
          text(105,159,'横轴推力 · 纵轴摩擦力',188,slate,12)+tap(fixed?1:2,1-k,k?
          panel(202,16,147,'距离上限',mag(L-F)+' N')+panel(202,78,147,'摩擦力',f==null?'未知':f+' N'):
          crate(269,75,66,57)+ground(208,104,139)+arrowX(268,64,F,blue,3.7)+(f==null?'':arrowX(268,102,-f,blood,3.4)))+
          text(277,150,run?'开始滑动':F===L?'恰好临界':'仍能静止',150)+rail(0,F,0,M,179,28,129)+
          (fixed?tabs(1,k,['受力','临界'],179,177,177):rail(1,L,4,18,179,213,117)),
          (k?'临界图':'受力图')+' · 推力 '+F+' N，上限 '+L+' N。'+(run?fixed?'已滑动，滑动摩擦为 7 N。':'已超过上限，不能继续套用静止条件。':'静摩擦力大小 '+F+' N。'),
          '达到上限而不超过时仍可能静止。零推力时本例也不需要静摩擦。'];
      });
  }
  add(321,'选中合适的读数区间','左图是拉力记录。速度记录确认 3 s 后匀速。斜拉仅比较同读数的水平分量，不能替代同条件的水平拉动。',[],(t,k)=>{
    const F=t<=2?1.5*t:t<3?3-.9*(t-2):2.1,x=23+t*24,y=132-31*F,H=F*cos(k*30);
    return [frame()+graph(23,76,168,56,7)+b(95,20,96,112,mint,2)+poly([[23,132],[71,39],[95,66.9],[191,66.9]],blue,3)+
      l(x,20,x,132,ochre,2)+spot(x,y,orange)+text(141,115,'匀速段',82)+text(108,152,t+' s · '+fmt(F)+' N',148)+
      tap(1,1-k,crate(241,91,45,43)+ground(207,113,132)+arrow(259,87,259+27*H,87-27*F*sin(k*30),blue,3)+
        l(259,94,259+27*H,94,orange,3))+text(276,36,'水平 '+fmt(H)+' N',153)+
      rail(0,t,0,7,179,26,144)+tabs(1,k,['水平','斜拉'],179,187,164),
      t+' s，拉力 '+fmt(F)+' N，水平分量 '+fmt(H)+' N。',
      k?'斜拉时还会改变正压力。':'水平拉动。'+(t<3?'当前包含起动过程，不能拿峰值代替匀速读数。':'此时滑动摩擦力为 2.1 N。')];
  });
  for(const i of [537,2511,2602]){
    const faces=i===2602,small=i===2511,kg=i===537;
    add(i,'匀速牵引 · 保持对照条件',faces?'点下排改变载荷。前 30% 读数波动。选择稳速段，比较甲光滑板与乙毛毡。':'同一水平板上匀速，点木块增减载荷。上排固定空载作对照，按刻度读出下排拉力。',
      kg?[R('回放进度',0,100,54,'%')]:[],(a,z)=>{
        const v=kg?z:a,k=kg?a:z,x=49+v*1.13,g=faces&&v<30?.18*sin(v*40):0,A=kg?2.4:small?.8:.6+g,B=kg?k?3.1:A:small?k?1.2:A:1.2+.4*k-g,unit=kg?.1:.2;
        return [frame()+by([A,B],(F,j)=>{
          const y=53+76*j,N=kg?33:10;
          return ground(10,y+2,204,j&&faces?ochre:slate)+
            (j&&faces?r(17,o=>l(12+12*o,y+2,21+12*o,y-2,ochre,2)):'')+
            crate(x,y-14,50,28)+(k&&j?b(x-14,y-33,28,6,navy)+d(x,y-36,4,navy):'')+
            arrowX(x+12,y-14,F,blue,kg?16:24)+
            b(230,y-37,117,58,paper)+r(N+1,o=>l(238+99*o/N,y+1,238+99*o/N,y+(o%5?6:10),slate,1))+
            arrow(238+99*F/unit/N,y-9,238+99*F/unit/N,y+1,blood,2)+text(286,y-18,fmt(F,2)+' N',117)+
            (j?tap(kg?0:1,1-k,b(x-26,y-41,52,42,'transparent')):'');
        })+grip(x,32,kg?1:0,1.13)+tabs(kg?0:1,k,kg?labels(i):labels(i,1)),
          v+'% · '+(k?'乙加载':'乙空载')+'，两次示数 '+fmt(A,2)+' N、'+fmt(B,2)+' N，每格 '+unit+' N。',
          faces?v<30?'起动读数仍在波动。':k?'载荷和表面都变了，不能只归因于材质。':'同载荷、同样匀速时，毛毡示数大 0.6 N。':
          k?'同一接触面上增加载荷，阻力增大 '+fmt(B-A)+' N。':'当前与空载基线相同。水平匀速时拉力大小等于摩擦力大小。'];
      });
  }
  add(123,'放大板底 · 滚动和分离','三种支承方式回放同一段平移。滚筒上下均无相对滑动时，中心走过距离是板的一半。',[],(k,a)=>{
    const s=20*rad(a);
    return [frame()+ground(18,137,324)+b(32+2*s,k===1?62:k?91:102,192,35,sand,4,ochre,2)+
      tap(0,(k+1)%3,k===1?r(3,j=>wheel(105+s+53*j,117,a,20/21)):k?r(12,j=>arrow(44+2*s+15*j,136,44+2*s+15*j,125,blue,2)):
      l(32+2*s,136,224+2*s,136,blood,3))+arrow(32,37,32+2*s,37,teal)+text(251,32,fmt(2*s,1)+' 图格',134)+
      rail(1,a,0,180,178,25,121)+tabs(0,k,['滑动','滚筒','气垫'],178,157,199),
      labels(123)[k]+' · 对应 '+a+'° 进程，板面平移 '+fmt(2*s)+' 图格。',
      ['直接接触，相对滑动。','滚筒半径 20 格，转动时中心前进 '+fmt(s)+' 格。','空气层把两表面隔开，减少直接接触。'][k]];
  });
  for(const i of [388,623,3373]){
    const axle=i===388,case0=i===623;
    add(i,'推行和拖行 · 阻力从哪里来',axle?'点轮轴改变转动情况。拖底后轮轴是否还影响总阻力？示意车匀速。':case0?'同一水平路、同载荷。先改变行李箱移动距离，再比较滚动与拖动所需的力和功。':'从同一条起点线出发。锁轮后轮面相对地面滑动，解锁后按纯滚动画出。匀速拉力取给定的示例记录。',
      axle?[R('前进距离',0,6,3,'格')]:case0?[C('轮子',['拖行','滚动'])]:[],(a,k,h)=>{
        const n=axle?h:a,roll=axle?!k:k,x=54+32*n,F=axle?k?19:a?4:9:case0?k?6:28:k?5:16,
          angle=roll?32*n*180/(13*Math.PI):0,drawW=roll||i===3373;
        return [frame()+ground(10,131,335)+r(7,j=>l(54+32*j,131,54+32*j,141,slate,2))+
          tap(1,1-k,crate(x,drawW?83:108,77,46)+arrowX(x,45,F,blue,3.4))+
          (drawW?r(2,j=>wheel(x-22+44*j,118,angle,13/21)):'')+
          (axle?tap(0,1-a,d(309,88,29,ice,blue,2)+d(309,88,a?9:16,a?teal:orange)+r(a?4:8,j=>at(309,88,l(0,17,0,24,slate,3),1,90*j))):'')+
          text(182,23,(roll?'滚动':'滑动')+' · '+F+' N'+(case0?' · '+F*n+' J':''),289)+
          rail(axle?2:0,n,case0?1:0,case0?5:6,179,26,139)+tabs(1,k,case0?['拖行','滚动']:labels(i,1),179,177,179),
          (axle?labels(i)[a]+' · ':'')+n+(case0?' m':' 格')+'，'+(roll?'滚动':'滑动')+'匀速时拉力 '+F+' N。',
          axle?k?'直接拖底，轮轴不参与。':'轴阻 '+(a?1:6)+' N 与其他滚阻 3 N 相加。':case0?'同距比较，少用 22 N，少做 '+22*n+' J 的功。':'锁住时 16 N，放开时 5 N。滚动仍有阻力。'];
      });
  }
  add(389,'两个接触点 · 两种要求','点把手或箱底，选材料纹理和支承方式。把手与底部需要同一种设计吗？',[],(a,k,h)=>{
    return [frame()+ground(17,139,178)+tap(0,0,b(68,24,78,56,'none',9,slate,8)+
      r(k?9:0,j=>l(76+j*8,18,80+j*8,30,navy,3)))+tap(0,1,b(41,h?48:70,129,68,tan,9)+
        (h?wheel(62,127,0,.57)+wheel(149,127,0,.57):l(43,137,169,137,berry,4)))+
      target(107,a?129:24,18)+panel(205,25,145,a?'底部支承':'握持表面',a?h?'滚轮':'拖行':k?'有纹理':'光滑')+
      text(277,114,a?'便于移动':'避免打滑',140)+tabs(1,k,['光滑','纹理'],178,8,165)+tabs(2,h,['无轮','有轮'],178,181,172),
      '关注'+(a?'箱底':'把手')+'。把手'+(k?'有纹理':'光滑')+'，底部'+(h?'有轮':'无轮')+'。','握持处需要足够的摩擦。底部常用滚动代替滑动来减小阻碍，效果还受材料、压力等影响。'];
  });
  add(555,'轮缘与轴 · 观察接触位置','点轮心或轮缘。金色标记随轮子转过，红圈追踪当前接触处。只看局部转动，不表示车身位置。',[],(k,a)=>{
    return [frame()+ground(21,145,160)+tap(0,0,wheel(101,83,a,2.95))+tap(0,1,d(101,83,13,slate,paper,2))+
      target(101,k?83:139,14)+tap(0,1-k,at(274,78,d(0,0,62,paper,muted,1.7)+(k?d(0,0,33,teal)+wheel(0,0,a,1.18):
      b(-44,0,88,15,slate)+r(7,j=>b(-41+j*12,-14,8,14,navy,2))+ground(-45,16,90))))+
      text(275,155,k?'轴部减少阻力':'轮缘保持抓地',150)+rail(1,a,0,180,178,22,149)+tabs(0,k,['轮缘','轮轴'],178,185,163),
      '转角 '+a+'°，关注'+labels(555)[k]+'。',k?'轴与轮的相对转动处，通常希望减小阻碍。':'轮缘与地面接触，需要足够的静摩擦来避免打滑。'];
  });


  // Work of a specified force. The route is drawn with independent horizontal
  // and vertical scales. Orange shows distance parallel to the force.
  for(const [i,F] of [[85,18],[135,30],[497,100],[710,40]]){
    const pipe=i===497;
    add(i,'只计算竖直力做的功',(pipe?'调水路线横轴为千米，纵轴为米。忽略损耗，只研究这一份水的提升。':'换一下先后顺序，再固定升高量，只改变平移距离。')+' 横纵比例不同。沿途示意竖直向上 '+F+' N 的力。',
      i===135?[]:[C('路线',['先提升','先平移'])],(H,S,k)=>{
        const x=42+180*S/orig(i,1).max,y=140-93*H/orig(i).max,px=k?x:42,py=k?140:y,w=pipe?'km':'m';
        return [frame()+l(42,140,x,140,slate,1.2,'3 4')+l(x,140,x,y,slate,1.2,'3 4')+
          l(42,py,x,py,blue,pipe?9:4)+l(px,140,px,y,orange,pipe?9:4)+tap(2,1-k,pipe?d(x,y,14,ice,blue,2):crate(x,y,31,24))+
          arrow(x,y,x,y-37,teal,3)+grip(px,140-(140-y)/2,0,-46.5/orig(i).max,true)+
          text(133,160,S+' '+w,93)+panel(245,16,105,'升高',H+' m')+panel(245,87,105,'对应功',fmt(F*H)+' J')+
          rail(1,S,0,orig(i,1).max,181,23,141)+tabs(2,k,['先上提','先平移'],181,186,169),
          (k?'先平移':'先提升')+' · 平移 '+S+' '+w+'，升高 '+H+' m。竖直力做功 '+F+' × '+H+' = '+fmt(F*H)+' J。',
          '水平位移与竖直力垂直，对这支力的功贡献为零。'+(pipe?'实际输水所需能量还取决于管路损耗等因素。':'不据此推断所有其他力的功都为零。')];
      });
  }
  add(752,'跟随施力者 · 撤力位置','横拖撤力处。再沿总路程逐步回放，看推力何时停止做功。',[R('回放进程',0,100,70,'%')],(a,z,v)=>{
    const s=(a+z)*v/100,x=36+28*s,W=4*Math.min(s,a);
    return [frame()+ground(14,132,329)+l(36,133,36+28*a,133,teal,5)+l(36+28*a,133,36+28*(a+z),133,orange,5,'4 4')+
      crate(x,111,45,41)+(s<a?arrowX(x,85,4,blue,12):'')+l(36+28*a,44,36+28*a,140,blood,2,'3 3')+grip(36+28*a,61,0,28)+
      text(180,24,'推力累计做功 '+fmt(W)+' J',298)+text(180,156,a+' m 受推 · '+z+' m 滑行',245)+pairRails([z,0,5],[v,0,100],1,2),
      '进度 '+v+'% · 累计 '+fmt(W)+' J。全程推力功为 4 × '+a+' + 0 × '+z+' = '+4*a+' J。',
      '撤力后虽然还在滑行，原推力已经不存在，不再贡献功。回放百分比指路程比例。'];
  });
  add(320,'对齐三条记录 · 别跨过空程','稳定段拉力 2.5 N，重物重 6 N。上轨是绳端位移，下轨是提升高度。同步回放，查看同一段的两个位移。',[R('稳定段进度',10,100,80,'%',10)],(s,h,q)=>{
    const n=q/100,u=.6*n,G=.2*n,E=100*6*G/(2.5*(h?s+u:u)),x=26+300*s;
    return [frame()+bar(26,45,s*300,18,h?orange:muted)+l(h?26:x,67,x+u*300,67,ochre,3)+bar(x,45,u*300,18,teal)+bar(x,100,G*300,18,blue)+
      l(x,23,x,132,slate,1.5,'3 4')+spot(x+300*u,54,orange)+spot(x+300*G,109,blue)+
      text(171,20,'空程 '+s+' m · 绳端有效段 '+fmt(u)+' m',302)+text(173,88,'上升 '+fmt(G)+' m',279)+
      tap(1,1-h,tag(182,143,(h?'误算':'同步')+' '+fmt(E,1)+'%',157))+pairRails([s,0,.4],[q,10,100],0,2),
      '空程 '+s+' m，回放 '+q+'%。'+(h?'误计空程，算得':'取同一段，效率')+' '+fmt(E,1)+'%。',
      '完整匀速段的有用功 6 × 0.20 = 1.2 J，总功 2.5 × 0.60 = 1.5 J，效率 80%。不把之前的空程算入。'];
  });
  for(const i of [378,692])add(i,'效率 · 输入上限与损耗','绿段是有用功，橙段是其余输入。拖动分界标记改变有用功，调节末端输入，使总功尽量接近且不超过蓝线。',[],(W,e,R0)=>{
    const M=orig(i).max*4,k=304/M,X=27+W*k,U=W*R0,L=W*100/e;
    return [frame()+bar(27,72,W*k,25,teal)+bar(X,72,(U-W)*k,25,orange)+l(27+L*k,42,27+L*k,120,blue,3)+
      grip(X,83,0,k)+grip(27+U*k,128,2,W*k)+text(181,25,'总功 '+fmt(U)+' J · 上限 '+fmt(L,2)+' J',309)+
      text(180,155,'实际效率 '+fmt(100/R0,1)+'% · '+(U>L+1e-8?'超限':'符合目标'),321)+rail(1,e,25,100),
      '有用功 '+W+' J，输入 '+fmt(R0)+' 倍，实际效率 '+fmt(100/R0,2)+'%。目标至少 '+e+'%，输入上限 '+fmt(L,2)+' J。',
      '最低效率＝有用功÷允许的最大总功。总功减去有用功为 '+fmt(U-W)+' J。'];
  });
  add(2674,'恒阻力区 · 停止距离','以水平滑块做简化模型。阻力恒定，滑块停止后不再移动。改变质量或速度，在同一标尺上量距离。',[R('经过制动过程',0,100,75,'%')],(m,v,F,u)=>{
    const K=m*v*v/2,D=K/F,t=u/100,w=v*(1-t),s=D*(2*t-t*t),x=35+5.75*s;
    return [frame()+ground(20,120,322)+b(x-12-2*m,98-5*m,24+4*m,21+5*m,tan,4,ochre,2)+
      l(35+5.75*D,57,35+5.75*D,132,slate,2,'4 3')+(w?arrowX(x,67,w,blue,5)+arrowX(x,114,-F,blood,5):'')+
      text(181,26,'剩余动能 '+fmt(m*w*w/2)+' J',310)+scaleX(35,136,287.5,0,50,5)+pairRails([v,0,5],[u,0,100],1,3),
      m+' kg、'+v+' m/s，动能 '+fmt(K)+' J。阻力 '+F+' N，制动用时的 '+u+'% 已走 '+fmt(s)+' m。停止距离 '+fmt(D)+' m。',
      '横轴为米。阻力做负功，停止时共做功 '+fmt(-K)+' J。同样质量和阻力，初速加倍，停止距离变为四倍。'];
  });
  add(3169,'改零点 · 同一段提升','箱子重 10 N，从 2 m 高处提升。上下拖箱子或零点，比较两个势能读数与它们的差。',[C('显示',['两处势能','势能之差'])],(H,z,h)=>{
    const Y=m=>145-16*m;
    return [frame()+r(9,j=>text(24,Y(j)+4,j,33)+l(41,Y(j),184,Y(j),muted,1))+
      l(38,Y(z),193,Y(z),teal,3)+grip(48,Y(z),1,-16,true)+dim(crate(129,Y(2),48,26),.33)+
      crate(129,Y(H),48,26)+grip(129,Y(H),0,-16,true)+
      (h?arrow(77,Y(2),77,Y(H),blood,3)+panel(205,47,141,'势能增加',10*(H-2)+' J'):
      panel(205,15,141,'起点',10*(2-z)+' J')+panel(205,82,141,'终点',10*(H-z)+' J'))+
      tabs(2,h,['比较起终点','算势能变化']),
      (h?'变化量':'两处读数')+' · 零点 '+z+' m。终点 '+H+' m，势能由 '+10*(2-z)+' J 到 '+10*(H-z)+' J。',
      '高度都从同一零点起算。势能增加量 10 × ('+H+' − 2) = '+10*(H-2)+' J，不随零点移动而变。'];
  });


  // Two rigid links joined at the elbow. Included angle + flexion = 180°.
  // Muscle thickness is a qualitative cue, not a measurement of force.
  const bone=(x,y,u,v,w=11)=>l(x,y,u,v,'#965d39',w+3)+l(x,y,u,v,ivory,w)+
    by([[x,y],[u,v]],([a,b0])=>d(a,b0,w*.71,ivory,ochre,1.3))+l(x,y-1,u,v-1,paper,w*.29);
  const fibres=(x,y,u,v,w,c)=>at(x,y,(()=>{
    const D=Math.hypot(u-x,v-y);
    return l(0,0,D,0,'#99794e',7)+l(0,0,D,0,ivory,4)+e(.5*D,0,D*.335,w,c)+
      r(5,j=>p('M'+D*.21+' 0Q'+D*.5+' '+((j-2)*w*.72)+' '+D*.79+' 0','none','#ffffff66',1.3))+
      d(0,0,2,ochre)+d(D,0,2,ochre);
  })(),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const socket=(x,y,s,k,a)=>at(x,y,
    p('M-26 -43Q-79 -15 -44 32Q-35 49 -15 54H15Q46 47 49 19Q65 -20 24 -45Z',ice,k===2?berry:sea,k===2?7:3)+
    p('M-42 1Q0 78 42 1L42 25L21 50L16 78H-16L-21 50L-42 25Z',ivory,ochre,2)+
    p('M-40 1Q0 76 40 1','none',k===1?teal:sea,6)+
    (k===3?p('M-29 9Q0 45 29 9Q0 56 -29 9Z',blue):'')+
    at(0,-4,b(-14,-64,28,61,ivory,4,ochre,2)+d(0,0,27,ivory,ochre,2)+e(-6,-4,15,18,sand)+
      arcDots(0,0,28,15,165,k===1?teal:sea,5)+l(-6,-51,-6,-32,paper,4),1,a)+
    (k===0?target(0,21,13):k===3?spot(0,31,blue,4):''),s);
  for(const [i,task,why] of [
    [1539,'从屈曲位把前臂放平，观察动力从哪里来。','骨起支撑作用。肌肉牵拉骨，骨本身不会随动作缩短。'],
    [1540,'在骨架与肌肉层间切换。哪一部分超出了骨骼的范围？','骨和骨连结构成骨骼。运动系统还包括骨骼肌。'],
    [1545,'保持上臂不动，辨认前臂围绕哪一处转动。','肘关节连接骨并允许相对运动，是活动的骨连结。'],
    [1547,'将夹角从 80° 调到 140°。用直角参照线复核变化。','所量的是肘指向肩、腕两条射线的夹角。80° 到 140° 增大 60°，表示伸展。'],
    [1551,'开肌肉层。比较鼓起的肌腹与连接骨的两端。','肌腹能够收缩，浅色肌腱把拉力传给骨。模型简化了形状和附着位置。'],
    [1552,'看前后两侧。把肌肉所在的一侧与主要动作联系起来。','肱二头肌在上臂前侧，参与屈肘。肱三头肌在后侧，参与伸肘。'],
    [1554,'屈肘和伸肘时主要主动肌一样吗？','屈肘时主要屈肌收缩，伸肘时主要伸肌收缩。其他肌肉也可协同稳定。'],
    [1555,'打开关节层，找到杠杆的转轴。','肘关节对应支点，前臂骨像杠杆，拉力经附着点传到骨。'],
    [1559,'分开观察骨、骨连结、肌肉，说明各自作用。','骨支撑，关节允许相对运动，肌肉收缩提供动力。'],
    [1644,'比较红蓝两侧。夹角变小时哪侧附着点靠近？','屈伸肌的作用相反，协同完成运动。肌腹粗细只示意相对变化，不能量出真实力量。'],
    [2613,'点两条牵引带，比较拉动方向。','肌肉只能主动拉，不能主动推。分别拉动两侧，能产生相反的转动效果。'],
    [2660,'沿浅色肌腱追踪附着点。骨段转动时两点距离如何变化？','跨关节的骨骼肌能把拉力传到不同的骨。作用点与拉力方向共同影响转动。'],
    [2866,'看连接处。两段硬条本身弯曲了吗？','角度改变发生在连接处。这里是单轴简图，不能代表所有关节的活动范围。'],
    [3041,'打开肘部放大图。铰链能说明动作的全部原因吗？','铰链只表示弯曲和伸直。仅有连接还不能说明肌肉怎样提供动力。']
  ]){
    const flex=i>2000,lim=orig(i),attach=i===1551||i===2660;
    add(i,'转动前臂 · 拆看骨、关节和肌肉',task+' 横拖黄色端点或下方刻度。大图中橙色为腕端，放大窗可点按切层。',[C('叠加',['单帧','直角参照'])],(n,h,q)=>{
      const A=flex?180-n:n,z=A-180,O=[113,110],end=t=>[113+t*cos(z),110+t*sin(z)],W=end(83),
        point=end(30),x=point[0]-5*sin(z),y=point[1]+5*cos(z),f=(180-A)/130,
        k=flex?h===2?1:2:h,ext=flex?h===1:i===1552||i===1644,
        muscle=fibres(34,100,x,y,7+4*f,blood)+fibres(35,121,116,123,11-4*f,blue)+
          p('M116 123Q132 127 '+(113+14*cos(z)-12*sin(z))+' '+(110+14*sin(z)+12*cos(z)),'none',slate,3),
        lens=k===0?bone(241,74,324,74,15)+d(245,73,6,sand)+r(6,j=>l(265+5*j,68,271+5*j,78,tan,.7)):
          k===1?socket(282,73,.65,0,(A-90)*.36):fibres(232,84,327,60,ext?18-5*f:12+6*f,ext?blue:blood)+
          (attach?target(326,60,12):arrow(327,96,245,117,ext?blue:blood,2.4));
      return [frame()+b(9,6,198,151,paper,14)+
        (q?l(113,22,113,114,slate,2,'4 3')+l(89,86,113,86,muted,2):'')+
        arcDots(...O,45,-180,z,teal,2.4)+tap(1,0,bone(28,110,...O,11)+bone(...O,...W,12))+
        (k===2?tap(1,flex?1-h:0,muscle):'')+tap(1,flex?2:1,d(...O,8,navy,paper,2)+d(...O,3,gold))+
        (k===1?target(...O,15):'')+grip(...W,0,flex?-1.3:1.3)+
        text(107,150,(flex?'屈曲 ':'夹角 ')+n+'°',172)+tap(1,(h+1)%3,b(214,7,139,150,ice,17)+lens+
          text(283,147,k===1?'关节面':k===0?'骨段不缩短':attach?'肌腱附着':ext?'蓝 · 伸肌':'红 · 屈肌',127))+
        rail(0,n,lim.min,lim.max,180,25,146)+tabs(1,h,labels(i,1),180,189,167),
        labels(i,1)[h]+' · '+(q?'有直角参照。':'观察当前姿态。')+'两段夹角 '+A+'°，相对伸直方向屈曲 '+(180-A)+'°。'+(k===2?'红为屈肌，蓝为伸肌。':''),
        why+'角度只用于图示比较。'];
    });
  }
  for(const i of [1546,1557,1929,3380]){
    const simple=i===3380;
    add(i,'打开关节 · 逐层对照','转动上方骨段，点击右侧放大窗切换层。观察凸面、凹面与外层连接。示意间隙已放大，角度不代表实际活动范围。',[C('放大',['对照剖面','局部细看'])],(a,h,q)=>{
      const k=simple?[2,3,0][h]:h,z=simple?a-32:a;
      return [frame()+tap(1,(h+1)%labels(i,1).length,socket(84,73,1,k,z))+
        tap(2,1-q,b(165,7,188,148,paper,16)+
          (q?at(258,74,[
            p('M-56 -36Q0 63 56 -36','none',ochre,8)+p('M-63 -15Q0 100 63 -15','none',sea,7),
            p('M-57 -35Q0 39 57 -35M-57 6Q0 85 57 6','none',teal,13)+r(7,j=>d(-48+16*j,-21+24*sin(30*j),4,ice,blue)),
            r(7,j=>p('M'+(-44+12*j)+' -45Q'+(-10+14*j)+' 0 '+(-47+12*j)+' 42','none',j%2?blood:orange,7)),
            b(-71,-31,142,64,ice,14)+r(21,j=>d(-64+j*71%123,-22+j*31%42,2.6,blue))+l(-65,-37,66,-37,teal,9)+l(-65,40,66,40,teal,9)
          ][k]):socket(259,68,.79,k,-z))+
          text(259,145,['凸面与凹面','覆盖表面的软骨','包围关节的囊','腔内少量滑液'][k],173))+
        rail(0,a,orig(i).min,orig(i).max,180,24,111)+tabs(1,h,labels(i,1),180,150,205),
        (q?'局部细看':'两侧转角对照')+' · '+labels(i,1)[h]+'，示意转角 '+a+'°。',
        ['关节头较凸，关节窝较凹，二者相对。','相对的骨面覆盖关节软骨，配合滑液有助减小摩擦。','关节囊包围关节并协助稳定。','关节腔内少量滑液可润滑关节面。'][k]];
    });
  }
  add(1558,'膝角 · 从足端向上量','固定足端。简化为两段等长、各偏离竖直相同角度。拖动观察姿态与量角图。',[R('段长',35,55,47,'格')],(a,h,L)=>{
    const x=106+L*sin(a),y=148-L*cos(a),H=148-2*L*cos(a);
    return [frame()+ground(22,150,171)+bone(106,148,x,y)+bone(x,y,106,H)+shoe(114,149,.69)+l(106,H,95,H-26,teal,11)+
      (h?l(x,21,x,157,slate,1.7,'4 4')+arcDots(x,y,29,90+a,270-a,orange,3):'')+
      panel(201,11,147,'膝内角',180-2*a+'°')+panel(201,77,147,'两段竖直高度',fmt(148-H,1)+' 格')+pairRails([a,0,55],[L,35,55],0,2),
      (h?'量角':'姿态')+' · 每段 '+L+' 格，各偏 '+a+'°，膝内角 '+(180-2*a)+'°。',
      '足端不移动，膝弯曲越明显，内角越小。只描述模型中的几何关系。'];
  });
  add(1696,'胸骨、胸肌与翼','点胸部切换观察层。把翼端移到肩部上方或下方，再观察对称两翼。单帧姿态不能说明运动方向。',[C('图层',['羽翼','骨架'])],(a,h,k)=>{
    const wing=at(0,0,(k?'':r(10,j=>at(5+10*j,10,e(4,2,14,8,ice,sea),1,22)))+
      bone(0,0,57,-7,6)+bone(57,-7,113,0,6)+spot(112,0,orange,5),1,a);
    return [frame()+e(180,88,39,53,paper,blue,2)+d(180,40,21,teal)+d(172,34,3,navy)+d(188,34,3,navy)+p('M169 40H191L180 57Z',gold)+
      tap(2,1-k,at(205,73,wing,.79)+group(at(155,73,wing,.79),'transform="translate(310 0) scale(-1 1)"'))+
      tap(1,1-h,bone(180,69,180,127,12)+(h?fibres(178,127,208,74,11,blood)+fibres(182,127,152,74,11,blood):''))+
      l(39,73,320,73,slate,1.3,'4 5')+text(180,157,a?a>0?'翼端低于肩':'翼端高于肩':'翼端和肩等高',194)+rail(0,a,-40,45,180,22,142)+tabs(1,h,['支撑','动力'],180,180,173),
      labels(1696,1)[h]+' · '+(k?'骨架':'羽翼')+'，翼方向 '+fmt(a)+'°。','胸骨等提供附着基础，胸肌收缩可牵动翼骨。图只显示位置关系，不以角度反推肌肉的力。'];
  });
  add(3367,'两节硬外层 · 保持长度','点击关节放大节间连接。观察弯折角变化时，硬节本身与水平伸出距离分别怎样改变。',[C('观察层',['完整附肢','连接处'])],(a,h)=>{
    const x=108+77*cos(a),y=109-77*sin(a),shell=at(0,0,b(2,-11,73,22,teal,11,navy,2)+r(6,j=>l(12+j*10,-7,16+j*10,6,aqua,2)));
    return [frame()+at(31,109,shell)+at(108,109,shell,1,-a)+tap(1,1-h,spot(108,109,orange,9))+l(x,y,x,143,blue,2,'3 5')+
      l(31,142,x,142,blue,3)+(h?at(273,75,d(0,0,62,paper)+at(-46,0,shell,.62)+at(0,0,shell,.62,-a)+d(0,0,13,gold,ochre,3)):
      panel(206,43,146,'水平伸出',fmt(x-31,1)+' 格'))+rail(0,a,0,120,176,26,146)+tabs(1,h,['整体','连接'],176,193,156),
      (h?'连接放大':'整体')+' · 弯折 '+a+'° 后，水平伸出 '+fmt(x-31,1)+' 格。',
      '两节仍各长 77 格。外骨骼能支持和保护身体，节间连接允许改变角度。'];
  });


  // Track light as far as the retina, then switch to a separate neural path.
  // Rays from the far point are parallel in the equivalent thin lens model.
  const brain=(x,y,s=1)=>at(x,y,e(0,13,23,16,coral,blood)+
    p('M-24 7Q-43 -5 -25 -18Q-9 -36 8 -26Q23 -26 24 -19Q42 -14 32 6Q28 22 -2 12Q-16 20 -24 7Z',rose,berry,2)+
    p('M-19 6Q-25 -11 -12 -11Q-16 -19 -6 -22M-6 6Q-8 -9 2 -4Q8 -18 17 -15M12 10Q10 1 22 0','none',coral,3),s);
  const retina=(x,y,s=1)=>at(x,y,r(8,j=>b(-43+11*j,-24,9,29,j%3?teal:orange,4)+
    d(-39+11*j,8,4,plum)+l(-39+11*j,11,-39+11*j,20,berry,1.9))+l(-45,21,42,21,blue,4),s);
  const optic=(x,y,s=1)=>at(x,y,e(0,0,76,65,paper,slate,4)+e(2,0,68,58,ice,coral,3)+
    p('M-60 -32Q-92 1 -60 32Z',sky,blue,2)+e(-51,0,12,37,paper,teal,2)+
    r(2,j=>l(-62,(j?1:-1)*12,-59,(j?1:-1)*31,navy,6))+
    p('M28 -52C86 -33 86 33 28 52','none',orange,5)+l(70,16,96,22,ochre,10)+
    e(-53,-8,4,17,ice),s);
  for(const [i,task] of [[1524,'把光投在视网膜上就形成视觉了吗？'],[1641,'从眼球后壁向内找感光层，再与晶状体的位置比较。'],[1750,'比较通光、折光和感光所在的位置。'],[2404,'沿光路找到像，再追踪神经信息去向。']]){
    const places=[[56,79],[68,79],[184,79],[212,100],[265,92]],names=['瞳孔','晶状体','视网膜','视神经','脑'];
    add(i,'从眼前到脑内 · 打开剖面',task+' 点结构或拖下方路径，右侧小窗放大选区。蓝线示意光，橙色表示信息传递。',[R('路径回放',0,100,63,'%')],(k,h,t)=>{
      const names2=['虹膜调节孔径','参与折光','感受光刺激','传递神经信息','形成视觉'],parts=[
        d(0,0,24,teal)+d(0,0,11,navy),e(0,0,11,27,ice,blue,2)+r(3,j=>l(-20,-15+j*15,18,0,teal,2)),
        retina(0,0,.59),r(6,j=>l(-20,-14+j*5,22,-8+j*5,tan,3)),brain(0,0,.72)
      ];
      return [frame()+optic(117,79,.97)+brain(253,92,.65)+l(209,100,233,95,ochre,6)+
        r(3,j=>poly([[12,69+10*j],[68,69+10*j],[184,79]],blue,1.6))+
        (h?poly(places.slice(2),orange,3)+track(places,t/100):track([[12,79],...places],t/100))+
        by(places,([x,y],j)=>tap(0,j,d(x,y,12,'transparent')))+target(...places[k],k===0?9:14)+
        tap(1,1-h,d(308,49,39,paper,muted,2)+at(308,49,parts[k]))+
        text(276,128,names[k],138,navy,16)+text(276,148,names2[k],148)+
        rail(0,k,0,4,178,23,125)+rail(2,t,0,100,178,188,146),
        labels(i,1)[h]+' · '+names[k]+'，'+names2[k]+'。路径回放 '+t+'%。',
        '光在视网膜上成像。感光细胞参与信号转换，经视神经传至脑，形成视觉。小窗是结构简图，位置和进程不按实际尺度。'];
    });
  }
  for(const [i,question] of [[1525,'平行光在接收面上是一个点还是一个斑？'],[1569,'将接收屏与视网膜比较。焦点和接收面重合时有何不同？'],[1751,'先让焦点偏到膜前，再选一片透镜检验会聚位置。'],[2403,'不加镜片时，比较近视模型与远视模型对远处光点的成像。']]){
    add(i,'光斑大小 · 会聚点与视网膜',question+' 等效薄透镜简图，镜片每次改变一格。拖动接收屏作对照，虚线是延长线。',[R('接收屏偏移',-2,2,0,'格')],(a,k,h)=>{
      const n=a+[0,1,-1][k],F=222+21*n,X=222+21*h,L=95,
        y=(j,x)=>79+(j-2)*14*(F-x)/(F-L),state=['聚在膜前','落在膜上','聚在膜后'][Math.sign(n)+1],w=Math.abs(y(0,X)-79);
      return [frame()+e(158,79,75,65,paper,sea,2)+l(222,32,222,122,orange,5)+e(L,79,12,48,ice,teal,1.7)+
        tap(1,(k+1)%3,b(54,35,21,89,'transparent')+(k===1?p('M51 39Q63 79 51 119H70Q58 79 70 39Z',sky,blue,2):
          k?e(61,79,8,40,sky,blue,2):l(61,35,61,122,muted,1.5,'3 6')))+
        r(5,j=>l(10,y(j,L),L,y(j,L),blue,1.3)+l(L,y(j,L),222,y(j,222),blue,1.7)+
          (Math.max(F,X)>222?l(222,y(j,222),Math.max(F,X),y(j,Math.max(F,X)),blue,1.4,'4 3'):''))+
        spot(F,79,ochre,4)+l(X,38,X,113,plum,1.8,'3 3')+grip(X,126,2,21)+
        d(310,68,36,navy)+d(310,68,2+w,gold)+text(310,24,'光屏',79)+text(307,125,state,95)+
        text(106,155,'橙线 · 视网膜',147)+rail(0,a,-1,1,179,26,100)+tabs(1,k,['无','凹透镜','凸透镜'],179,149,202),
        '裸眼偏移 '+mag(a)+' 格，镜片：'+labels(i,1)[k]+'。'+state+'。接收屏偏移 '+mag(h)+' 格，'+(h===n?'光斑最小。':'光斑散开。'),
        '远点放松调节时，膜前对应近视模型，膜后对应远视模型。凹透镜减弱会聚，凸透镜增强会聚。两片按等效镜组处理，光屏不会产生神经信号。本图不用于判断个人视力。'];
    });
  }
  for(const i of [1532,1752])add(i,'物、凸透镜与光屏','点亮物体顶端发出的不同光线。取物距与像距各为二倍焦距，虚线为光轴。拖动物体改变高度。',[C('光路',['过光心','平行光轴','两条叠合'],2)],(h,H,k)=>{
    const x=[39,179,319][h];
    return [frame()+l(14,82,343,82,slate,1.5,'4 5')+
      tap(0,1,e(179,82,12,62,ice,blue,2))+tap(0,2,l(319,19,319,146,slate,5))+
      (k!==1?l(39,82-H,319,82+H,blue,2):'')+(k!==0?poly([[39,82-H],[179,82-H],[319,82+H]],teal,2.4)+d(249,82,5,orange):'')+
      tap(0,0,arrow(39,82,39,82-H,berry,4))+arrow(319,82,319,82+H,orange,4)+grip(39,82-H,1,-1,true)+
      l(x-26,151,x+26,151,orange,5)+tabs(0,h,labels(i),178,5,195)+rail(1,H,10,45,178,218,113),
      labels(i)[h]+' · '+['过光心','平行光轴','两条光路'][k]+'，物高 '+H+' 格，像高 '+H+' 格，方向倒立。',
      ['橙色为顶端在屏上的像点，物与像分处镜的两侧。','凸透镜代表眼内折光系统。平行主光轴的光线折射后经过像方焦点。','光屏只模拟视网膜接收实像。实际远物在眼内通常成缩小像。'][h]];
  });
  add(1820,'去掉端部干扰再量','两线的真正端点用小点标明。横拖下段对齐，再遮去箭头，复核目测结果。',[C('参照',['裸线','加端线'])],(x,k,h)=>{
    return [frame()+r(2,j=>{
      const u=92+x*j,y=56+66*j;
      return tap(1,1-k,l(u,y,u+176,y,navy,4)+r(2,z=>at(u+176*z,y,d(0,0,4,orange)+
        (k?'':poly([[(j?1:-1)*(z?-19:19),-18],[0,0],[(j?1:-1)*(z?-19:19),18]],navy,3)))));
    })+(h?r(2,j=>l(92+176*j,26,92+176*j,151,teal,2,'4 4')):'')+grip(180+x,122,0,1)+
      rail(0,x,-40,40,179,26,130)+tabs(2,h,['裸线','端线'],179,175,181),
      (k?'已去箭头':'带箭头')+'，'+(h?'有端线':'无端线')+'。横向错开 '+fmt(x)+' 格。',
      '只量两标点间的主线，两段都是 176 格。周围线条可能影响主观长短判断。'];
  });
  const cochlea=(x,y,s=1)=>at(x,y,
    p('M-33 0C-35 -39 23 -32 27 -5C33 34 -21 36 -19 0C-17 -24 20 -18 13 5Q7 20 -5 7Q-9 0 -3 -3','none',teal,9)+
    p('M-33 0C-35 -39 23 -32 27 -5C33 34 -21 36 -19 0C-17 -24 20 -18 13 5Q7 20 -5 7Q-9 0 -3 -3','none',mint,2),s);
  for(const i of [1527,1805])add(i,'耳蜗之前与之后','点击耳部各段。把空气振动和颅骨振动分开回放，找共同的转换部位。圆窗放大当前结构。',[R('振动与信号进程',0,100,34,'%')],(k,n,t)=>{
    const names=k?['颅骨','骨振动传入','内耳','听神经','脑']:['外耳','中耳','内耳','听神经','脑'],
      P=k?[[40,28],[101,28],[155,82],[208,82],[259,82]]:[[37,82],[98,82],[155,82],[208,82],[259,82]],
      M=poly([[72,82],[85,68],[102,86],[113,68],[132,82]],ochre,5)+spot(85,68,gold)+spot(102,86,gold)+spot(113,68,gold);
    return [frame()+dim(ear(28,82,0,1.35)+l(41,81,72,81,ivory,15)+l(72,70,72,99,blood,3)+M,k?.24:1)+
      cochlea(156,82,.79)+l(181,82,234,82,tan,7)+brain(257,82,.75)+(k?bone(28,28,114,28,13)+l(114,28,155,82,teal,3):'')+
      target(...P[n],18)+track(P,t/100,orange)+by(P,([x,y],j)=>tap(1,j,d(x,y,18,'transparent')))+
      tap(0,1-k,d(318,43,36,paper,sea,1.6)+[k?bone(300,43,335,43,11):ear(318,43),k?wave(296,43,43,10,3):at(238,-20,M,.8),cochlea(318,43,.86),r(6,j=>l(297,32+j*4,335,32+j*4,tan)),brain(318,43,.71)][n])+
      text(178,134,names[n]+' · '+(n<2?k?'经骨振动':n?'鼓膜和听小骨':'收集并传入声音':['耳蜗参与转换','传递神经信号','形成听觉'][n-2]),291)+
      tabs(0,k,labels(i),179,7,167)+rail(1,n,0,4,179,201,131),
      labels(i)[k]+' · '+names[n]+'，回放 '+t+'%。',
      '骨传声可绕过外耳道和听小骨。两条通路都涉及耳蜗内的感受细胞，神经信息传入脑后才形成听觉。'];
  });
  add(1804,'拾音、处理和输出','点装置的三个模块与耳朵。改变声源位置或相对放大倍数，比较输入输出的无声波形示意。',[R('放大倍数',1,3,2,'倍')],(n,k,z)=>{
    const H=k?4:8;
    return [frame()+l(38,66,308,66,slate,2)+r(4,j=>tap(0,j+1,at(59+80*j,67,d(0,0,34,paper,j===n-1?orange:muted,j===n-1?4:2)+
      [wave(-22,0,44,H,2),b(-15,-16,30,32,teal,3)+r(z,o=>l(-9+o*9,-7,-9+o*9,7,paper,3)),wave(-22,0,44,H*z,2,blue),ear(0,0)][j]+
      text(0,58,['拾音','处理','输出','感受'][j],74))))+rail(0,n,1,4,179,26,129)+tabs(1,k,['近','远'],179,186,166),
      '第 '+n+' 环 · 声源'+(k?'远':'近')+'，波形按 '+z+' 倍示意。',
      '拾音器接收，处理器调整信号，输出端送出。放大信号不等同于已形成听觉。图示不代表真实设备参数。'];
  });
  add(3327,'耳朵朝向与身体朝向','点铃铛切换位置。拖动长耳朵，看看脸有没有跟着转。也可以单独转动身体。',[C('身体朝向',['左','正前','右'],1)],(n,k,h)=>{
    const x=178+(h-1)*10,S=2*(k-1);
    return [frame()+r(3,j=>tap(1,j,at(36+143*j,32,p('M-17 8L-13 1Q-14 -19 0 -19Q14 -19 13 1L17 8Z',j===k?gold:muted,ochre)+d(0,11,4,ochre))))+
      e(178,144,46,22,paper,muted)+r(2,j=>at(157+42*j,103,e(0,-29,13,33,paper,sea,2)+e(0,-29,6,24,rose),1,n*22))+
      e(178,120,49,32,paper,sea,2)+d(x-16,116,5,navy)+d(x+16,116,5,navy)+e(x,126,5,3,coral)+grip(178+n*19,69,0,19)+
      tabs(1,k,labels(3327,1)),'铃铛在'+labels(3327,1)[k]+'，耳朵偏 '+fmt(n)+' 格，身体朝'+['左','正前','右'][h]+'。',
      (n===S?'耳朵对准了示意方向。':'调整耳朵试着朝向铃铛。')+'耳朵能单独转动，不能凭转耳断定整个身体也动了。'];
  });


  // From an organ to a tissue field. Coloured tracks indicate a selected
  // transfer only, not a complete anatomical map or a real-time experiment.
  const heart=(x,y,s=1)=>at(x,y,p('M-6 -12C-6 -32 -24 -17 -19 1C-14 13 8 22 14 19C18 15 26 -16 7 -15Z',blood,berry,2)+
    p('M-8 -14Q-11 -22 -3 -26Q12 -32 11 -18M-7 -17L-15 -26','none',coral,6)+
    p('M-14 -4L0 6L9 15M1 6L3 -4L14 -7','none',rose,1.9),s);
  const lungs=(x,y,s=1)=>at(x,y,r(2,j=>at(j?14:-14,0,e(0,1,13,23,rose,blood,2)+
    l(j?-14:14,-9,0,3,slate,4)+r(3,n=>l(0,3,(n-1)*8,13,slate,1.8))))+l(0,-27,0,-9,slate,6),s);
  const intestine=(x,y,s=1)=>at(x,y,p('M-18 -19H14Q25 -19 25 -13Q25 -5 17 -5H-15Q-27 -5 -27 2Q-27 9 -14 9H15Q25 9 25 16Q25 23 12 23H-19','none',coral,8),s);
  const tissue=(x,y,s=1)=>at(x,y,r(6,j=>at(-17+17*(j%3),-9+18*Math.floor(j/3),e(0,0,9,9,rose,blood,1)+d(0,0,3,plum))),s);
  const kidney=(x,y,s=1)=>at(x,y,p('M13 -3C32 -9 21 -32 -4 -28C-32 -23 -31 16 -11 26Q11 34 14 17L7 6Q5 -1 13 -3Z',blood,berry,2)+
    p('M-7 -13L1 0L-9 12M1 0Q22 -1 24 18','none',sand,4),s);
  const lens=(x,y,body,s=1,c=paper)=>at(x,y,d(0,3,66,'#19395118')+d(0,0,66,c,muted,2)+body,s);
  const villi=(x,y,s=1)=>at(x,y,r(5,j=>at(18*j-36,0,b(-8,-27,16,57,sand,8,ochre,1.5)+
    p('M-4 30V-12Q0 -29 4 -12V30','none',blood,2)))+l(-46,30,46,30,blood,4),s);
  const organ=(k,x,y,s=1)=>[intestine,lungs,heart,fibresAt,brain][k](x,y,s);
  function fibresAt(x,y,s=1){return at(x,y,r(3,j=>fibres(-28,j*11-6,28,j*11-16,5,blood)),s)}
  for(const [i,q]of [[1522,'投篮的指令在哪里协调？谁直接牵拉骨？'],[1556,'跟踪营养物质的来路，再找执行动作的结构。'],[1560,'追踪从肺部进入血液的氧，到运动中的肌肉。'],[1592,'从消化系统到肌肉，靠什么完成长距离运输？'],[1976,'从爬台阶的肌肉反向追查氧来自哪里。']])
    add(i,'系统协作 · 点击追踪到局部',q+' 点器官放大。蓝线为神经调节，绿和橙分别示意营养物质和氧的运输。',[R('路径进程',0,100,52,'%')],(n,k,t)=>{
      const P=[[34,111],[34,45],[109,85],[184,104],[170,30]],routes0=[[4,3],[0,2,3],[1,2,3]],role=['吸收部分营养物质','肺泡与血液交换气体','血液循环承担运输','收缩可牵拉骨运动','协调身体活动'];
      return [frame()+by(routes0,(a,j)=>{
        const c=[blue,jade,ochre][j],v=a.map(z=>P[z]);
        return dim(poly(v,c,3,'4 5')+track(v,t/100,c),k&&j!==k?.19:1);
      })+by(P,([x,y],j)=>tap(0,j,organ(j,x,y,.79)))+
        target(...P[n],24)+tap(1,(k+1)%3,lens(285,69,n?organ(n,0,0,1.68):villi(0,0,1),.93))+
        text(285,149,labels(i)[n],137)+rail(2,t,0,100,179,23,99)+tabs(1,k,['协作','营养','氧'],179,140,214),
        labels(i)[n]+' · '+role[n]+'。'+labels(i,1)[k]+'进程 '+t+'%。',
        '营养物质被吸收，氧经肺泡进入血液，循环系统运送到组织。神经系统参与协调，骨骼肌执行动作。线路省略中间环节，回放不表示同时到达。'];
    });
  const alveolus=(x,y,s=1)=>at(x,y,r(8,j=>d(23*cos(j*45),23*sin(j*45),13,rose,blood,1.3))+d(0,0,16,ivory)+
    p('M-43 -12Q-37 50 14 40Q40 36 41 2','none',berry,4),s);
  for(const [i,q]of [[1573,'淀粉消化后的葡萄糖和未消化的残渣走哪条路？'],[1617,'对照氧、葡萄糖进入血液和到达组织的位置。'],[1618,'切换尿素和残渣，两类物质都要进入血液吗？'],[1708,'选择小肠，确认葡萄糖的吸收位置，再到组织处查看。']])
    add(i,'物质跨过哪道边界',q+' 点左侧站点，放大界面。下方红管代表血管，蓝点代表所选物质。',[R('移动进程',0,100,58,'%')],(n,k,t)=>{
      const M=[[1,0,0,0],[0,1,0,0],[-1,-1,1,0],[0,0,-1,0]][n][k],station=[alveolus,intestine,tissue,kidney],u=t/100;
      return [frame()+r(4,j=>tap(0,j,at(41+j%2*88,41+Math.floor(j/2)*75,
        b(-35,-33,70,70,j===n?paper:ice,10,j===n?teal:muted,1.4)+station[j](0,-6,j===0?.54:.72)+text(0,31,labels(i)[j],68))))+
        b(182,9,167,145,paper,12)+(n===1?villi(265,52,.89):station[n](265,51,.99))+
        bar(193,101,144,35,rose)+r(6,j=>e(203+(18*j+44*u)%119,119,9,5,blood))+
        arrow(218,144,313,144,blood,2.4)+
        (M?arrow(227,M>0?54:112,227,M>0?112:54,blue)+spot(262,M>0?54+58*u:112-58*u,blue,7):
          k===3&&n===1?arrow(199,17,335,17,ochre)+spot(199+136*u,17,ochre,6):'')+
        tabs(1,k,labels(i,1)),
        labels(i)[n]+' · '+labels(i,1)[k]+'，'+(M>0?'进入血液':M<0?'离开血液':k===3?'沿消化道排出':'此处不标该方向')+'。进程 '+t+'%。',
        ['氧从肺泡进入血液，从血液到组织。','淀粉经消化最终分解为葡萄糖，主要由小肠吸收，血液运到组织。','尿素是代谢废物，随血运送，主要由肾排出。','未消化的残渣留在消化道内，不走血液路线。'][k]+'只标当前教学路径。'];
    });
  const stomach=(x,y,s=1)=>at(x,y,p('M-14 -34H-2L1 -15C18 -32 36 -9 26 13Q15 39 -6 21Q-16 13 -25 31L-34 23Q-25 4 -9 8Q4 11 -14 -14Z',rose,blood,2)+
    p('M10 -8Q25 -6 14 13M4 -4Q16 2 8 14','none',coral,3),s);
  const gutPts=[[58,14],[93,20],[93,48],[116,79],[94,115],[150,124],[114,156]];
  const gut=(x,y,s=1)=>at(x,y,p('M57 14Q92 11 93 25V58','none',coral,11)+stomach(103,71,.66)+
    p('M83 88Q57 95 74 112','none',coral,6)+intestine(94,115,.65)+
    p('M79 131L46 131V95H149V141H114V156','none',ochre,9),s);
  const gland=()=>p('M23 51Q46 35 77 57L67 79L24 74Z','#a85942',berry,1.5)+e(47,26,14,7,orange)+e(98,90,20,5,tan)+
    arrow(52,23,63,14,teal)+arrow(54,65,77,92,teal)+arrow(99,89,79,94,teal);
  for(const [i,q]of [
    [1523,'沿连续的食物通路逐站观察。有没有经过肝和胰？'],[1533,'切到腺体。唾液腺、肝和胰的分泌物各流向哪一段？'],
    [1574,'沿胃向后找主要吸收部位。大肠还能吸收哪些物质？'],[1587,'把消化和吸收两类任务分开，找到两者都进行的地方。'],
    [1709,'区别食物流向和消化液的支路。'],[2372,'从小肠走到末端。观察未吸收的残渣去了哪里。']
  ]){
    add(i,'消化道与消化腺 · 打开局部',q+' 拖动到不同部位。右窗可单独切换组织细节和通路示意。',[C('放大窗',['位置','局部结构'],1)],(n,h,u)=>{
      const name=['口腔','咽','食管','胃','小肠','大肠','肛门'][n],role=['咀嚼、搅拌','食物通向食管','输送食团','暂存和初步消化','消化和吸收的主要部位','吸收部分水和无机盐','排出粪便'][n];
      const diagram=[e(0,0,38,24,rose,blood,2)+r(6,j=>b(-28+j*10,-21,9,11,paper,3,ochre))+e(4,10,28,11,coral),
        p('M-33 -18H15V35M20 -42V-18','none',coral,16)+arrow(-32,-18,12,-18,navy)+arrow(15,-13,15,26,navy),
        b(-17,-42,34,84,rose,9,blood)+spot(0,5,ochre,11)+arrow(31,-29,31,28,blue),stomach(0,0,1.37),villi(0,0),
        p('M-29 30V-33H32V30','none',ochre,19)+r(4,j=>arrow(33,-24+j*17,53,-24+j*17,blue,2)),
        b(-16,-38,32,64,rose,8,blood)+arrow(0,-17,0,42,ochre)][n];
      return [frame()+gut(0,0)+(h?gland():poly([[58,14],[93,20],[93,48],[111,73],[78,91],[94,115],[79,131],[46,131],[46,95],[149,95],[149,141],[114,141],[114,156]],navy,1.5,'3 3'))+
        by(gutPts,([x,y],j)=>tap(0,j,d(x,y,8,j===n?orange:blue,paper,1.4)))+target(...gutPts[n],12)+
        tap(2,1-u,lens(268,64,u?diagram:at(-54,-49,gut(0,0)+target(...gutPts[n],10),.63),.88))+
        text(264,139,name,158,navy,15)+text(263,156,role,175,slate,13)+
        rail(0,n,0,6,180,28,128)+tabs(1,h,labels(i,1),180,177,177),
        (u?'局部结构':'位置')+' · '+name+'，'+role+'。'+(h?'消化腺支路。':n===6?'通路末端。':'下一站是'+['咽','食管','胃','小肠','大肠','肛门'][n]+'。'),
        h?'唾液腺分泌唾液进入口腔。肝分泌的胆汁和胰分泌的胰液进入小肠。食物不必进入这些腺体。':'消化使大分子分解，吸收让物质越过消化道壁。食物残渣经大肠到肛门。'];
    });
  }
  add(1611,'侧面观察 · 咽之后的分流','图左是前方。拖动金点沿路径走，在咽切换食物和空气。食物通路到胃为止。',[C('显示',['单一路线','双路对照'])],(n,h,k)=>{
    const P=[[58,29],[142,68],[113,95],[113,117],[82,127],[58,138]],Q=[[69,68],[142,68],[187,105],[227,127]],
      m=h?Math.min(n,3):n,role=(h?['口腔','咽','食管','胃']:['鼻腔','咽','喉','气管','支气管','肺'])[m];
    return [frame()+p('M153 14H79L42 39H67L58 75L117 80V103','none',tan,9)+lungs(57,131,.8)+stomach(221,124,1)+
      (k||!h?poly(P,blue,7):"")+(k||h?poly(Q,orange,7):"")+
      by(h?Q:P,([x,y],j)=>tap(0,j,spot(x,y,teal,6)))+target(...(h?Q:P)[m],15)+text(290,54,role,116,navy,17)+
      choice(2,k,k?'看单路':'看双路',281,25)+rail(0,n,0,5,180,24,146)+tabs(1,h,labels(1611,1),180,187,165),
      (k?'双路':'单路')+' · 第 '+(n+1)+' 个记录位置：'+(h?'食物':'空气')+'走到'+role+'。'+(n>3&&h?'食物路线已到本图末端。':''),
      '咽是共同通道。空气由咽向喉、气管方向，食物由咽向食管。食管在气管后方。'];
  });
  for(const i of [1572,1975])add(i,'分开动作 · 牙齿与舌',i===1572?'固定舌的位置，比较咬合前后的块数，再只移动舌。':'先控制咀嚼，再点舌头查看推送。哪一个动作改变食团位置？',[R('观察进程',0,100,70,'%')],(n,k,t)=>{
    const X=94+k*t*1.74;
    return [frame()+p('M22 24H290Q334 24 334 78V153H292V106H21Z',rose,blood,2)+
      r(7,j=>b(35+22*j,25,20,26+n*4,paper,5,ochre,1.5))+
      tap(1,1-k,p('M26 113Q'+X+' '+(k?54:73)+' 294 100Q227 154 26 132Z',coral,blood,2))+
      r(2**n,j=>e(X-25+50*(j+.5)/2**n,76,27/2**n,11-n,tan,ochre))+
      text(237,43,'食团',76)+text(313,142,'咽',32)+
      rail(0,n,0,3,178,23,119)+rail(2,t,0,100,178,201,123),
      '咬合 '+n+'，示意为 '+2**n+' 小块。舌'+(k?'推向咽':'放松')+'，推送进程 '+t+'%。',
      '牙齿把食物分成小块，舌还可参与搅拌和推送。块数不表示分子数量。'];
  });
  for(const i of [1553,1564,2155])add(i,'食物碎块和分子链','点左边改变块数。右边单独展开一条模型链，试试只改变其中一项。',[C('跟踪',['整体','首个单元'])],(k,m,h)=>{
    const n=2**k,D=[8,4,1][m];
    return [frame()+tap(0,(k+1)%3,r(n,j=>b(14+145*j/n,55,144/n-3,61,tan,7,ochre,1.5)+r(4,s=>d(21+145*j/n+s*5,74+s*7,2,ivory))))+
      tap(1,(m+1)%3,lens(264,82,r(8,j=>{
        const x=42*sin(j*43),y=-42*cos(j*43);
        return (j%D?l(x,y,42*sin((j-1)*43),-42*cos((j-1)*43),blue,6):'')+d(x,y,h&&!j?14:10,j||!h?teal:orange,paper,2);
      }),1.09))+text(85,34,n+' 个食物块',131)+text(266,86,8/D+' 组',55)+tabs(1,m,labels(i,1)),
      (h?'跟踪首个单元':'整条链')+' · '+n+' 块食物。8 个示意单元分为 '+8/D+' 组。',
      '咀嚼可减小食物块，化学性消化能把大分子逐步分解。'+(i===1564?'甜味是感受，不能只凭口感确定成分与含量。':'小碎块不能直接等同于小分子。')];
  });
  add(1707,'铺开褶起后的边界','固定底宽 280 格。横拖改变褶起数，上下拖改变高度。各褶用等腰三角形近似，比较边界长度。',[C('参照',['平直底边','展开边长'])],(n,H,k)=>{
    const D=Math.hypot(280,2*n*H),len=280/D*280;
    return [frame()+poly(ary(2*n+1,j=>[40+140*j/n,95-(j%2)*H]),teal,4)+
      l(40,95,320,95,ochre,2,'3 4')+grip(40+140/n,95-H,1,-1,true)+
      text(180,20,'边界 '+fmt(D,2)+' 格 · '+fmt(D/280,2)+' 倍',320)+
      tap(2,1-k,bar(40,111,280,11,teal)+bar(40,127,k?len:280,10,orange)+text(180,153,k?'同标度比边长':'橙线为底宽',235))+
      rail(0,n,1,7,179,27,135)+rail(1,H,0,50,179,203,130),
      '褶起 '+n+' 个，高 '+H+' 格，'+(k?'展开后':'沿边量')+'长度 '+fmt(D,2)+' 格。',
      '固定底宽时，褶起可以增加接触边界。简图只比较一条线，不能直接当作小肠真实表面积或吸收量。'];
  });
  for(const i of [1945,2002,2332])add(i,'胃壁剖面 · 从内向外拆层','点左图胃壁上的选区。逐层展开，区分器官、组织和构成组织的细胞。分层是简图。',[],(n,w,h)=>{
    const names=['上皮','结缔组织','肌组织','外层轮廓'];
    return [frame()+tap(0,n%4+1,stomach(75,78,1.74)+target(111,88,16))+
      r(4,j=>{
        const y=27+j*(25+w);
        return tap(0,j+1,at(163,y,b(0,0,181,22,j===n-1?gold:paper,3)+[
          r(10,a=>b(5+17*a,2,14,18,rose,3,berry)+d(12+17*a,12,3,plum)),
          r(4,a=>wave(6,6+a*3,169,4,1.5,ochre,a*60)),
          r(3,a=>fibres(4+a*57,14,62+a*57,8,6,blood)),
          b(7,7,167,9,teal)
        ][j]));
      })+text(254,19,'胃腔',106)+(!h?tag(78,149,n+' · '+names[n-1],142):'')+
      rail(0,n,1,4,179,24,116)+rail(1,w,0,8,179,197,131),
      '层间距 '+w+' 格。'+(h?'隐藏':'显示')+'标注，从内向外第 '+n+' 层，'+names[n-1]+'。',
      ['一排紧密连接的上皮细胞覆盖内腔。','结缔组织等连接和支持其他结构。','肌组织可收缩。单个细胞、组织、整个胃分属不同层次。','外边界只作定位，不等同于胃的所有组织。'][n-1]+'胃由多种组织构成，是器官。'];
  });


  // Original schematic cell cutaways. The tissue view, organelle view and
  // simplified optical field have different scales, explicitly labelled.
  const stains=i=>defs(i,[['nu','#ece0ff','#9060b6'],['cy','#fff8d7','#efb578'],['vac','#f6fdff','#87d2df'],
    ['fruit','#ffd9e7','#b6598b'],['chl','#dff9a6','#58ac59'],['mito','#ffe4ad','#e68642'],['body','#fff4ec','#edac9e']]);
  const nucleus=(i,x,y,s=1,h=1)=>at(x,y,d(0,0,21,paint(i,'nu'),plum,2)+d(0,0,18,'none','#f4e7fe',1.2)+
    (h?r(11,j=>d(19.5*cos(j*33),19.5*sin(j*33),1.25,plum))+
      p('M-13 2Q-18 -9 -5 -11Q11 -13 7 -4Q0 3 13 6Q14 13 6 12Q-4 7 -8 14','none',plum,1.6):'')+
    d(-4,2,5.5,plum)+e(-5,0,2,1.3,lilac),s);
  const chloro=(i,x,y,s=1,a=0,h=1)=>at(x,y,e(0,0,28,16,paint(i,'chl'),pine,1.9)+e(0,0,25,13,'none',lemon,1.2)+
    (h?l(-20,1,20,1,pine,1)+r(3,j=>r(4,u=>b(-18+13*j,-7+u*3,10,2.6,pine,1.3,grass,.6))):e(-4,-3,13,5,grass)),s,a);
  const mito=(i,x,y,s=1,a=0,h=1)=>at(x,y,p('M-23 2C-28 -12 -8 -20 9 -14C33 -8 26 18 9 12Q-7 9 -14 13Q-24 13 -23 2Z',paint(i,'mito'),ochre,1.9)+
    (h?p('M-19 3C-23 -4 -13 -11 -13 -7V4Q-10 9 -9 2L-8 -9Q-4 -15 -3 -8L-2 2Q0 8 3 3L5 -8Q9 -11 10 -7L10 4Q14 11 18 2','none',berry,2):e(-6,-7,9,3,ivory)),s,a);
  const granules=(x,y,w,h,n=32,c='#9562488c')=>r(n,j=>d(x+(j*79.7)%w,y+(j*31.9)%h,.63+(j%4)*.28,c));
  const vac=(i,x,y,s=1,fruit=false,h=1)=>at(x,y,b(-39,-33,78,66,paint(i,fruit?'fruit':'vac'),21,fruit?berry:blue,1.4)+
    e(-13,-20,17,5,'#ffffff8c')+(h?granules(-28,-21,54,43,12,fruit?'#982e61aa':'#3984a761'):''),s);
  const membrane=(h=1)=>r(2,j=>r(11,q=>at(-40+8*q,(j?1:-1)*11,d(0,0,3.8,teal,paper,.8)+
    (h?l(-1,0,-2,j?-10:10,blue,1.2)+l(1,0,2,j?-10:10,blue,1.2):''))))+(h?b(-10,-18,19,36,plum,8)+l(-1,-20,-1,18,lilac,4):'');
  const wall=h=>b(-43,-31,86,62,lemon,10,pine,2)+r(6,j=>wave(-38,-23+9*j,75,3,1,j%2?leaf:pine,30*j))+
    (h?r(5,j=>l(-29+12*j,-28,-13+12*j,27,grass,2.4)):'');
  const microDetail=(i,n,k,h)=>[
    nucleus(i,0,0,2,h),membrane(h),wall(h),vac(i,0,0,1.12,k===2,h),chloro(i,0,0,1.61,-28,h),mito(i,0,0,1.76,-25,h),
    d(0,0,46,paint(i,'cy'))+granules(-30,-29,59,55,h?58:9)+(h?mito(i,7,6,.75,24):'')
  ][n];

  const cellShapes=[
    'M-51 6L-43 -29L-6 -40L39 -30L53 4L22 37L-31 33Z',
    'M-66 0Q-35 -4 -23 -12Q-2 -23 22 -13Q41 -5 66 0Q40 5 26 12Q2 27 -23 13Q-36 6 -66 0Z',
    'M-18 -12L-44 -42L-28 -32L-26 -47L-20 -29L-6 -16L8 -18L19 -36L23 -26L40 -36L19 -17L16 -4L60 -1L69 -11L66 0L75 9L60 4L16 6L10 17L22 38L7 24L-4 44L-2 18L-19 11L-50 29L-34 12L-57 6L-26 4Z'
  ];
  const animalShape=(i,j,k,v=2)=>((j<3?p(cellShapes[j],paint(i,'body'),k===2?blue:berry,k===2?5:2):d(0,0,38,paint(i,'body'),k===2?blue:berry,k===2?5:2))+
    (j===1?r(2*v,o=>l(-22+o*8,-8,-20+o*8,9,coral,1.4)):j===2?r(v,u=>l(14,1*u,48-4*u,1*u,berry,1.1)):granules(-23,-22,46,44,9*v))+
    nucleus(i,0,0,j===2?.49:j===1?.52:.74,v>1)+(k===1?target(0,0,j===2?14:20):''));
  for(const i of [1495,2095])add(i,'视野与图注 · 追踪五处标线',i===1495?'先找连续外缘，再看内侧较深的区域。点五处标记，比较轮廓和模拟视野。':'比较标线二和三，再平移视野。固定在版面的图注和随细胞一起移动的终点如何区分？',
    [C('放大窗',['选区','结构模式'])],(n,k,h,q)=>{
      const x=62-h*26,P=[[x,79],[x+41,65],[x+81,79],[x+66,98],[x+159,58]],z=[0,1,0,6,6][n],names=['细胞核','细胞边界附近','细胞核','细胞质区域','细胞质区域'];
      return [frame(navy)+stains(i)+clip(5,8,225,148,b(0,0,225,148,ice,12)+r(3,j=>at(x+81*j-5,71,k===1?p(cellShapes[0],paper,blue,2.4)+d(0,0,15,lilac,plum):animalShape(i,0,0,2),.78))+
        (k===2?l(x+75,65,x+111,23,plum,1.6)+tag(x+94,17,'核 A',67,plum):'')+
        by(P,([x0,y],j)=>tap(0,j,d(x0-5,y-8,10,'#fff2',teal,1.4)))+target(P[n][0]-5,P[n][1]-8,13))+
        tap(3,1-q,lens(291,74,q?microDetail(i,z,3,1):animalShape(i,0,z===0?1:z===1?2:0,2),.85))+
        text(291,151,names[n],124,paper)+rail(0,n,0,4,178,22,117)+tabs(1,k,['视野','轮廓','叠加'],178,155,202),
        '标线 '+(n+1)+' · '+names[n]+' · '+labels(i,1)[k]+'，'+(h?'平移':'原位')+'。右窗看'+(q?'结构模式':'对应细胞')+'。',
        '平移时结构和观察环共同移动。图例是示意，深浅不能证明真实颜色，也不能凭普通轮廓辨认膜的精细结构。'];
    });
  for(const [i,q]of [[1781,'依次高亮轮廓和核，有哪些结构在不同示例中都能找到？'],[1994,'固定边界层，对比扁平、梭形和多突起外形。'],[2041,'比较近球形和梭形细胞。各找一项区别与共性。'],[2113,'保持观察层不变，切换细胞。突起是否为所有细胞的特征？'],[2396,'沿神经细胞连续的边界追踪突起，能将它单独算成一个器官吗？']])
    add(i,'从外形到共有结构',q+' 点下方细胞类型，右窗切换对照对象。各图比例不同。',[C('对照',['上皮','肌细胞','神经','白细胞'],i===1781?2:0)],(n,k,v,h)=>{
      return [frame()+stains(i)+tap(1,(k+1)%3,lens(91,77,at(0,0,animalShape(i,n,k,v),n===2?.77:n===1?.9:1),1.1))+
        tap(3,(h+1)%4,lens(264,77,at(0,0,animalShape(i,h,k,v),h===2?.77:h===1?.9:1),1.1))+
        text(178,145,['外形','核','边界'][k],60)+tabs(0,n,['上皮','肌细胞','神经','白细胞'],179,5,236)+rail(2,v,1,3,179,267,66),
        labels(i)[n]+' 对照 '+labels(i)[h]+' · '+labels(i,1)[k]+'，细节 '+v+'。',
        ['示例为扁平的多边形上皮细胞。','选用梭形的平滑肌细胞。','神经细胞有多个突起，仍是细胞的一部分。','此处选近球形的含核白细胞。'][n]+'这些例子都画有细胞膜、细胞质和细胞核，不能把某一种外形当成共有特征。'];
    });
  add(2102,'连续放大 · 手臂里的肌细胞','点放大框，观察整段手臂、肌肉和骨骼肌纤维。用另一视窗独立保留前一层。',[C('对照层',['手臂','肌肉','肌细胞'],1)],(n,k)=>{
    const level=h=>h===0?bone(-36,-18,8,20)+bone(8,20,42,-33)+fibres(-40,-26,11,9,10,blood)+target(-17,-9,14):h===1?
      r(5,j=>fibres(-45,16-10*j,45,35-10*j,5,blood))+target(0,6,13):
      b(-51,-14,102,28,rose,10,berry,2)+r(16,j=>l(-46+j*6,-11,-46+j*6,11,coral,2))+r(3,j=>e(-24+21*j,j%2?10:-10,5,3,plum));
    return [frame()+by([n,k],(v,j)=>tap(j,(v+1)%3,lens(89+182*j,70,level(v))+text(89+j*182,154,labels(2102)[v],139)))+tabs(0,n,labels(2102)),
      '主窗看'+labels(2102)[n]+'，对照窗看'+labels(2102)[k]+'。','肌肉属于手臂的一部分。单条骨骼肌纤维是一种细长的肌细胞，不能当作整块肌肉。'];
  });
  const plantPoints=[[48,87],[179,67],[19,72],[105,89],[142,36],[86,37],[47,65]],
    animalPoints=[[65,80],[180,80],null,null,null,[133,52],[113,85]];
  const organelleNames=['细胞核','细胞膜','细胞壁','液泡','叶绿体','线粒体','细胞质'];
  function insetCell(i,k,h){
    const animal=k===3,center=h===2,clr=h?paint(i,'cy'):fog;
    let body=animal?tap(1,1,e(101,81,79,57,clr,teal,5)):
      tap(1,2,b(16,19,174,123,k===1?sand:k===2?'#deb48c':grass,[23,10,40][k],pine,4)+r(8,j=>l(41+j*17,21,44+j*17,25,leaf,1.4)))+
      (h?tap(1,1,b(26,28,154,105,clr,[17,6,34][k],teal,4)):b(24,26,158,108,fog,[17,8,35][k]));
    if(h)body+=tap(1,6,animal?e(101,81,74,52,'transparent')+granules(50,48,102,68):b(30,32,146,97,'transparent',14)+granules(35,41,137,80));
    if(center){
      if(!animal)body+=tap(1,3,vac(i,109,87,1.1,k===2));
      if(!k)body+=tap(1,4,chloro(i,140,40,.62,-11)+chloro(i,49,51,.54,26)+chloro(i,156,113,.63,-43)+chloro(i,54,119,.58,-9));
      body+=tap(1,0,nucleus(i,animal?65:50,animal?80:87,animal?1.18:.79))+
        tap(1,5,animal?mito(i,133,52,.91,-18)+mito(i,120,106,.7,35)+mito(i,77,40,.49):mito(i,87,40,.61,-14)+mito(i,162,75,.61,68));
    }
    return body;
  }
  for(const [i,ask] of [
    [1654,'从外缘向内打开。比较膜、壁和核的位置。'],[2013,'选有色果肉，寻找储存有色细胞液的结构。'],
    [2022,'尝试点击绿色和橙色小体，比较放大图中的内部结构。'],[2025,'选中细胞核，再与线粒体的作用对照。'],
    [2054,'保留植物细胞外缘，再打开基质层。壁和膜谁在外？'],[2078,'切换外缘、基质和内部。只凭简图里的空白可以下结论吗？'],
    [2162,'选植物细胞的外缘。承担保护和支持的部分在哪一侧？'],[2170,'换到有色果肉。比较两例液泡内的细胞液。']
  ]){
    const roles=['保存主要遗传信息','选择性控制物质进出','支持并保护细胞','含有细胞液','捕获光能，参与光合作用','参与呼吸作用','多种生命活动在这里进行'];
    add(i,'打开细胞 · 结构放大镜',ask+' 点细胞内的结构，右窗切换外形和内部示意。若结构被遮住，点圆窗打开内层。颜色和数量为教学示意。',
      [C('放大窗',['整体轮廓','内部示意'],1),R('放大比例',70,120,100,'%',5)],(k,n,h,a,z)=>{
        const P=k===3?animalPoints:plantPoints,exists=P[n]&&(n!==4||k===0),open=exists&&(h===2||n===2||n===1&&(k===3||h>=1)||n===6&&h>=1),
          coord=P[n]||[107,82],name=organelleNames[n];
        let detail=open?at(0,0,microDetail(i,n,k,a),z/100):at(0,-7,
          (a?r(h+1,j=>at(0,-11*j+10,p('M-36 0L0 -17L36 0L0 17Z',j===0?grass:j===1?sand:ice,pine,1.4))):at(0,-4,microDetail(i,n,k,0),.68))+
          text(0,41,!a?"图例轮廓":exists?'点开内层':'本例未画',108),z/100);
        return [frame()+stains(i)+insetCell(i,k,h)+
          (open?group(l(coord[0],coord[1],214,70,paper,3)+l(coord[0],coord[1],214,70,slate,1.2,'3 4'),'pointer-events="none"')+target(...coord,n===0?20:13):'')+
          tap(open?3:exists?2:0,open?1-a:exists?2:0,lens(278,71,detail,1.01))+
          text(279,154,name+' · '+(open?a?'内部':'外形':exists?'遮住':'未画'),150)+text(103,158,labels(i)[k],176)+
          tabs(2,h,['外缘','基质','内部结构'],179,4,216)+rail(4,z,70,120,179,246,87),
          labels(i)[k]+' · '+name+'，'+labels(i,2)[h]+'层。'+(open?'定位成功。'+roles[n]+'。':exists?'当前图层遮住了目标。':'本例未画这种结构。')+'放大窗 '+(a?'内部':'轮廓')+' '+z+'%。',
          open?(n===3?'液泡是结构，内部液体叫细胞液。有的水溶性色素使细胞液呈色。':n===1||n===2?'植物细胞壁位于膜外，动物细胞没有细胞壁。':'放大图是模型，不能把图示大小或颜色当作显微实测。'):exists?'当前显示不完整，换层定位。':'核对所选对象。动物细胞没有细胞壁和叶绿体。叶绿体也不能作为所有植物细胞的必备标志。'];
      });
  }
  const boxCell=(x,y,k,s=1)=>at(x,y,b(-27,-25,54,50,k?ivory:lemon,7,pine,1.7)+b(-22,-20,44,40,ice,6,teal,1.4)+
    d(-11,4,4,plum)+(k?'':r(8,j=>e(20*cos(j*45),17*sin(j*45),3.7,2.9,leaf,pine,.7))),s);
  for(const i of [2007,2015])add(i,'从六个细胞中打开一个','选择组织中的一个小格。点放大窗进入单细胞，再点一次看绿色结构。图例不能用作真实细胞器数量统计。',[R('放大窗',80,120,100,'%',5)],(k,n,h,v)=>{
    const j=n-1,X=39+59*(j%3),Y=50+58*Math.floor(j/3);
    return [frame()+stains(i)+r(6,a=>tap(1,a+1,boxCell(39+59*(a%3),50+58*Math.floor(a/3),k)))+b(X-29,Y-27,58,54,'none',9,orange,3)+
      tap(2,(h+1)%3,lens(276,73,at(0,0,h===0?r(6,a=>boxCell(-32+32*(a%3),-15+30*Math.floor(a/3),k,.55)):
        h===1?boxCell(0,0,k,1.53):k?nucleus(i,0,0,1.8):chloro(i,0,0,1.68,-23),v/100)))+
      text(100,153,'对象 '+n+' · '+(k?'未画叶绿体':'8 个绿色小体'),198)+tabs(2,h,['组织','单细胞','分工图'],179,6,191)+rail(1,n,1,6,179,222,112),
      labels(i)[k]+' · 取景 '+n+'，'+labels(i,2)[h]+' · '+v+'%。'+(k?'本例未画叶绿体。':'选定的模型细胞里有 8 个绿色小体。'),
      k?'非绿色区域不能靠寻找叶绿体给细胞计数。紫色标记是细胞核。':'在绿色叶肉或黑藻叶的示例中，一个细胞可含多个叶绿体。叶绿体参与光合作用，不是另一个细胞。'];
  });
  const leafRow=(j,w=165)=>at(0,0,j===2?r(6,z=>at(w*(z+.5)/6,6+z%2*10,e(0,0,11,8,grass,pine)+d(0,0,2,leaf))):
    r(8,z=>j===3&&(z===3||z===4)?e(w/2+(z===3?-7:7),10,4,9,grass,pine):
      b(w*z/8,0,w/8-1,j===1?32:18,j===1?grass:lemon,4,pine)+
      (j===1?r(4,u=>d(w*z/8+4+(u%2)*9,6+Math.floor(u/2)*16,2.6,leaf)):'')));
  for(const i of [1955,2032,2168,2381,2416])add(i,'拉开一片叶 · 组织与单细胞','点剖面某层，拖动层间距。点右窗在组织、细胞和整片叶之间切换，注意叶脉位置。',[],(n,s,k)=>{
    const Y=j=>20+[0,21,56,86][j]+s*j;
    return [frame()+r(4,j=>tap(0,j,at(22,Y(j),leafRow(j))))+e(109,Y(2)+11,24,11,sand,ochre,1.7)+r(6,j=>d(93+j*6,Y(2)+10,2,blue))+
      arrow(4,Y(n)+10,21,Y(n)+10,blood,3)+
      tap(2,(k+1)%3,lens(276,74,k===0?at(-58,-12,leafRow(n),.7):k===1?
        n===3?e(-14,0,11,26,grass,pine,2)+e(14,0,11,26,grass,pine,2):boxCell(0,0,!n,1.46):
        p('M-47 42Q-58 -45 46 -45Q57 54 -47 42Z',grass,pine,2)+l(-53,51,41,-41,pine,3)+r(4,j=>l(-30+j*17,28-j*17,-29+j*18,-4-j*11,leaf,2))))+
      text(276,155,labels(i)[n],151)+rail(1,s,0,8,179,26,118)+tabs(2,k,['组织','细胞','全叶'],179,164,188),
      labels(i)[n]+'，层间距 '+s+' 格，观察'+labels(i,2)[k]+'。'+['表皮细胞共同覆盖表面。','柱形细胞排列紧密。','细胞间隙较多。','点开可见气孔两侧的保卫细胞。'][n],
      '表皮起保护作用。叶肉是营养组织，叶脉含输导组织。多个细胞组成组织，整片叶属于器官。'];
  });


  // A conceptual count after each completed round. Comparison frames always
  // retain a common scale and an explicit fixed reference population.
  for(const [i,prompt] of [
    [1652,'对照细长型和多突起型。外形不同是否足以证明分工稳定？'],
    [1653,'保持观察时刻，切换长大与分裂。分别数外缘与核。'],
    [1996,'追踪蓝色新细胞。总数不变能说明没有更新吗？'],
    [2001,'比较发生新分工和数目增加这两种变化。'],
    [2023,'相同细胞数时，个体大小能否代表细胞数？再看同样大小的细胞增加。'],
    [2046,'从单个细胞开始，完成一轮后比较总数和净增数。'],
    [2081,'逐轮数出分裂后的细胞。切到长大时数量变化一样吗？'],
    [2216,'回看四类变化。要证明幼苗出现不同组织，还需要什么证据？']
  ])add(i,'并排观察 · 总数、外形与更替',prompt+' 左窗是第 0 阶段，可独立改到其他阶段。右窗随进度变化。', [R('对照阶段',0,4,0,'')],(k,n,h,v)=>{
    const count=t=>k===0?2**t:8;
    const cellField=(t,ix)=>{
      const c=count(t),cols=Math.min(c,4),rows=Math.ceil(c/cols);
      return at(90+ix*179,85,b(-84,-78,168,152,paper,12)+r(c,j=>{
        const changed=k===2&&j<t*2,moved=k===3&&j<t*2,scale=k===1?.53+.16*t:1;
        return at(38*(j%cols-(cols-1)/2),13+(rows===4?28:45)*(Math.floor(j/cols)-(rows-1)/2),
          (changed?at(0,0,animalShape(i,j%2?1:2,0,1),.213):
          d(0,0,13,moved?paint(i,'vac'):paint(i,'cy'),moved?blue:ochre,1.4)+nucleus(i,0,0,.23))+
          (h?target(0,0,7):''),scale);
      })+text(0,-57,'阶段 '+t+' · '+c+' 个',152)+
        (t?bar(-71,-50,t*35.5,3,ix?teal:blue):''));
    };
    return [frame()+stains(i)+tap(3,(v+1)%5,cellField(v,0))+tap(2,1-h,cellField(n,1))+pairRails([v,0,4],[n,0,4],3,1),
      labels(i)[k]+' · '+labels(i,2)[h]+'。对照阶段 '+v+' 有 '+count(v)+' 个，当前阶段 '+n+' 有 '+count(n)+' 个。'+(k>=2?'发生变化 '+2*n+' 个。':''),
      ['从一个细胞开始，每轮后数目加倍。净增 '+(count(n)-1)+' 个。','只改变直径。个体大小与细胞数和大小等都有关。','细长或多突起只是线索，分化还要求形态、结构和功能等出现稳定差异。组织判断还需要排列和分工的证据。','蓝色代表新细胞。出现和离开各 '+2*n+' 个，净变化为零。'][k]];
  });
  add(2640,'结构差异 · 追踪长期分工','点类型切换同源的动物细胞示例，或另看根尖的植物示例。比较外形变化与稳定的功能证据。',[C('跟踪',['轮廓','功能线索'])],(v,k,h)=>{
    const tube=t=>r(3,j=>b(-39+j*26,-41,25,82,lemon,4,pine)+r(t?6:1,a=>l(-37+26*j,-32+a*12,-16+26*j,-23+a*12,leaf,2)));
    const shape=v===1?k===2?boxCell(0,0,1,1.38):d(0,0,29,paint(2640,'cy'))+nucleus(2640,0,0,.49):
      k===2?tube(1):at(0,0,animalShape(2640,1+k,0,3),.82);
    return [frame()+stains(2640)+tap(2,1-h,lens(101,80,shape+(h&&v>1?[arrow(-48,-25,-14,-25,blue)+arrow(49,-25,13,-25,blue),
      arrow(5,13,49,13,teal),arrow(0,39,0,-38,blue)][k]:'')))+
      panel(182,21,163,'第 '+v+' 阶段',v===1?'起始形态':v===2?'形态差异':['收缩','传递信息','管状结构输导'][k])+
      rail(0,v,1,3,121,207,109)+tabs(1,k,labels(2640,1)),
      labels(2640,1)[k]+' · '+(h?'功能线索':'轮廓')+' · 第 '+v+' 阶段。',
      (v===3?['肌细胞具有收缩功能。','神经细胞适于接收和传递信息。','本例根尖区域乙的管状结构与输导有关。'][k]:'一次形态差异还不足以确定功能。')+'分化强调来自共同来源的细胞出现稳定的结构和功能差异。动植物分开理解。'];
  });
  const chromosome=(x,y,pair,c,mark,s=1)=>at(x,y,(pair?r(2,j=>l(j?6:-6,-11,j?-6:6,11,c,4)):l(0,-11,0,11,c,5))+
    d(0,0,mark?4.4:2.7,mark?gold:navy,paper,1),s);
  for(const i of [1731,2080])add(i,'普通体细胞分裂 · 逐个数着丝粒',i===1731?'比较复制前与复制后。数中央标记，X 形出现后条数是否已经变化？':'从两个子细胞回到分离阶段。数图中全部，再看单个细胞。',[C('计数范围',['全图','左半分配组'])],(n,c,h,k)=>{
    const separated=n>=3,total=c*(separated?2:1);
    return [frame()+stains(i)+(n===4?r(2,j=>e(90+j*180,76,80,60,paint(i,'body'),berry,2)):
      e(180,76,161,61,paint(i,'body'),berry,2))+
      (separated?l(180,23,180,126,slate,2,'4 4'):'')+
      r(separated?2:1,j=>at(separated?90+j*180:180,75,r(c,x=>chromosome((x%3-Math.min(2,c-1)/2)*(separated?35:49),c<=3?0:Math.floor(x/3)*40-20,n===2,h?plum:[blue,blood,plum,jade,ochre,navy][x],h,1.13))))+
      (k?e(separated?90:180,75,separated?70:114,52,'none',blue,2):'')+
      text(178,152,['复制前','复制后','姐妹染色单体已分离','两个子细胞'][n-1],308)+rail(0,n,1,4,179,21,131)+tabs(2,h,['来源','着丝粒'],179,175,178),
      '阶段 '+n+'，'+labels(i,2)[h]+'。起始 '+c+' 条，'+(k&&separated?'左组 '+c+' 条。':k?'尚未分组。':'全图 '+total+' 条。')+'当前 '+(n===4?2:1)+' 个细胞，每个 '+(n===3?2*c:c)+' 条。',
      ['以着丝粒计数，图形只作简化。','复制后每个 X 由两条姐妹染色单体相连而成，染色体条数不变。','分离后分别成为染色体。此处按细胞质尚未分开计数。','两个子细胞各有 '+c+' 条，与初始数相同。'][n-1]];
  });
  add(2641,'每一轮多几个 · 每个细胞有几条','拖动轮数。左图只计每轮完成后的细胞，右图放大其中一个，再切换到两组比较。',[C('核对',['一个细胞','对照起始'])],(n,c,k)=>{
    const N=2**n,cols=Math.min(4,N),rows=Math.ceil(N/cols);
    return [frame()+stains(2641)+r(N,j=>at(90+39*(j%cols-(cols-1)/2),82+37*(Math.floor(j/cols)-(rows-1)/2),d(0,0,16,paint(2641,'cy'),ochre)+nucleus(2641,0,0,.39)))+
      target(90-39*(cols-1)/2,82-37*(rows-1)/2,18)+
      tap(2,1-k,r(k?2:1,j=>at(262,k?43+74*j:80,e(0,0,80,k?34:65,paper,blue,2)+
      r(c,z=>chromosome(-55+(z%8)*16,Math.floor(z/8)*24-12,false,z%2?blue:plum,0,.73)))))+
      pairRails([n,0,4],[c,2,16]),'完成 '+n+' 轮，共 '+N+' 个细胞，每个 '+c+' 条，全图合计 '+N*c+' 条。'+(k?'上为起始，下为本轮产物之一。':'右图放大一个细胞。'),
      '按每个细胞每轮都完成一次普通有丝分裂计算。染色体先复制再均分，每个子细胞中的条数保持不变。'];
  });


  // Preserve the transport, offline voice and comparison tools from science
  // workbenches R874, R876 and R880. Use the normal project input events, so
  // replay and a direct manipulation always share one state.
  const node=(name,text='',style='')=>{const n=document.createElement(name);n.textContent=text;n.className=style;return n};
  const zoomArchive=(root,controls,source)=>{
    const box=root.querySelector('.science880'),stage=box.querySelector('.project-stage'),caption=box.querySelector('.project-legends'),check=box.querySelector('.project-check');
    const rows=[...box.querySelectorAll('.project-row')];
    const read=()=>rows.map(row=>row.querySelector('input')?.valueAsNumber??[...row.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const details=node('details','','h880-archive'),summary=node('summary','放大图像和对照记录');
    const button=(t,fn)=>{
      const b=node('button',t);b.type='button';b.onclick=fn;return b;
    };
    const still=node('div','','h880-still'),memo=node('p'),note=node('p'),bar=node('div','','h880-tools'),status=node('span');
    let held=null,zoom=1,px=.5,py=.5,shown=false,start=null;
    function crop(){
      const svg=still.firstElementChild;if(!svg)return;
      const w=360/zoom,h=200/zoom;
      px=clamp(px,.5/zoom,1-.5/zoom);py=clamp(py,.5/zoom,1-.5/zoom);
      svg.setAttribute('viewBox',[px*360-w/2,py*200-h/2,w,h].join(' '));
      status.textContent='放大 '+zoom+' 倍';still.classList.toggle('h880-panning',zoom>1);
    }
    const save=button('保留这一幅',()=>{
      held=read();shown=check.getAttribute('aria-expanded')==='true';
      const copy=stage.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      for(const item of copy.querySelectorAll('[data-control],[data-tap],[data-compass]')){item.removeAttribute('data-compass');item.removeAttribute('data-control');item.removeAttribute('data-tap')}
      still.replaceChildren(copy);bar.hidden=back.hidden=false;zoom=1;px=py=.5;crop();
      memo.textContent=controls.map((c,i)=>c.name+' · '+(c.labels?c.labels[held[i]]:held[i]+c.unit)).join('，');
      note.textContent=caption.textContent;summary.textContent='已保留一幅，改变上图进行对照';save.textContent='更新留图';
    });
    const back=button('恢复这一组',()=>{
      if(!held)return;
      rows.forEach((row,i)=>{
        const input=row.querySelector('input');
        if(input){input.value=held[i];input.dispatchEvent(new Event('input'))}
        else row.querySelectorAll('button')[held[i]].click();
      });
      if(shown!==(check.getAttribute('aria-expanded')==='true'))check.click();
    });
    back.hidden=bar.hidden=true;status.setAttribute('aria-live','polite');
    const pan=(x,y)=>{px+=x/zoom;py+=y/zoom;crop()};
    bar.append(button('放大',()=>{zoom=Math.min(4,zoom+1);crop()}),button('缩小',()=>{zoom=Math.max(1,zoom-1);crop()}),status);
    [['左',-.32,0],['右',.32,0],['上',0,-.32],['下',0,.32]].forEach(([dir,x,y])=>{
      bar.append(button('向'+dir+'看',()=>pan(x,y)));
    });
    still.onpointerdown=e=>{
      if(zoom===1||e.button!==0||start)return;
      still.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,px,py,e.pointerId];
    };
    still.onpointermove=e=>{
      if(!start||e.pointerId!==start[4])return;
      const r=still.getBoundingClientRect();
      px=start[2]-(e.clientX-start[0])/r.width/zoom;
      py=start[3]-(e.clientY-start[1])/r.height/zoom;crop();
    };
    still.onlostpointercapture=still.onpointercancel=still.onpointerup=()=>{start=null};
    details.append(summary,save,back,memo,still,bar,note);
    box.append(node('small','依据 · '+source,'h880-origin'),details);
  };


  // Step a single model parameter. Elapsed playback time is independent of
  // the simulation's physical time. Input events use the same path as the sliders.
  const playback=(root,controls)=>{
    const box=root.querySelector('.science880'),row=box.querySelector('.project-tools');
    const strips=[...row.querySelectorAll('.project-row')],stage=box.querySelector('.project-stage');
    const i=controls.findIndex(c=>c.ms);if(i<0)return;
    const {name,min,max,step,ms}=controls[i],range=strips[i].querySelector('input');
    const bar=node('div','','p880-play'),button=(t,fn)=>{const a=node('button',t);a.type='button';a.onclick=fn;return a};
    let timer=0,manual=false;
    const stop=()=>{
      if(timer)cancelAnimationFrame(timer);
      timer=0;go.textContent='播放';go.setAttribute('aria-pressed','false');
    };
    const set=v=>{
      range.value=Math.max(min,Math.min(max,v));
      range.dispatchEvent(new Event('input'));
    };
    const go=button('播放',()=>{
      if(timer){stop();return}
      const v=range.valueAsNumber;
      if(v>=max||!manual)set(min);
      const start=range.valueAsNumber,origin=performance.now(),frames=Math.round((max-min)/step);
      let frame=0;manual=true;
      go.textContent='暂停';go.setAttribute('aria-pressed','true');
      const advance=now=>{
        if(!box.isConnected||document.hidden){stop();return}
        const t=Math.min(frames,Math.floor((now-origin)*frames/ms));
        if(t>frame){frame=t;set(start+t*step)}
        if(range.valueAsNumber>=max){stop();return}
        timer=requestAnimationFrame(advance);
      };
      timer=requestAnimationFrame(advance);
    });
    go.setAttribute('aria-pressed','false');
    const jog=d=>{stop();manual=true;set(range.valueAsNumber+d*step)};
    const reset=button('复位',()=>{
      stop();manual=false;
      strips.forEach((el,j)=>{
        const s=controls[j],slider=el.querySelector('input');
        if(slider){slider.value=s.start;slider.dispatchEvent(new Event('input'))}
        else el.querySelectorAll('button')[s.start].click();
      });
      const check=box.querySelector('.project-check');if(check.getAttribute('aria-expanded')==='true')check.click();
    });
    bar.append(node('span',name+' · 慢放示意'),button('上一步',()=>jog(-1)),go,button('下一步',()=>jog(1)),reset);
    stage.after(bar);
    for(const ev of ['click','pointerdown','keydown','input'])box.addEventListener(ev,e=>{
      if(!bar.contains(e.target)&&(ev!=='input'||e.isTrusted)){
        stop();manual=true;
      }
    },true);
  };
  // Pause promptly on manual input. A local voice is the only speech source.
  const speakScience=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.explorer894'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      const button=(text,cb)=>{
        const node=document.createElement('button');
        node.type='button';node.textContent=text;node.addEventListener('click',cb);toolbar.append(node);return node;
      };
      let timer=0,utterance=null,observer=null,dispatching=false;
      const stopWatching=()=>{if(!timer&&!utterance){observer?.disconnect();observer=null;}};
      const watch=()=>{
        if(observer)return;
        observer=new MutationObserver(()=>{if(!box.isConnected){stopMotion();endVoice();}});
        observer.observe(document.body,{childList:true,subtree:true});
      };
      const stopMotion=()=>{
        clearTimeout(timer);timer=0;
        play.textContent='播放变化';play.classList.remove('active');stopWatching();
      };
      const endVoice=(cancel=true)=>{
        const active=utterance;utterance=null;
        if(active&&cancel)window.speechSynthesis?.cancel();
        listen.textContent='听当前讲解';listen.classList.remove('active');stopWatching();
      };
      const play=button('播放变化',()=>{
        if(timer){stopMotion();status.textContent='已暂停，可继续手动调整。';return;}
        endVoice();
        const lo=slider?first.min:0,hi=slider?first.max:choices.length-1,step=slider?first.step:1,total=Math.round((hi-lo)/step);
        const duration=Math.max(2200,Math.min(total*550,8500)),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const stride=Math.max(1,Math.ceil(total/(reduced?8:110))),delay=duration/Math.ceil(total/stride);
        let position=0;
        const tick=()=>{
          if(!box.isConnected||document.hidden){stopMotion();return;}
          dispatching=true;
          try {
            if(slider){
              slider.value=String(fmt(lo+position*step,7));
              slider.dispatchEvent(new Event('input',{bubbles:true}));
            }else choices[position].click();
          } finally {dispatching=false;}
          if(position>=total){stopMotion();status.textContent='已播放至最后一步。';return;}
          position=Math.min(position+stride,total);
          timer=window.setTimeout(tick,delay);
        };
        play.textContent='暂停播放';play.classList.add('active');
        status.textContent='按顺序演示“'+first.name+'”。可随时接手操作。';watch();tick();
      });
      const listen=button('听当前讲解',()=>{
        if(utterance){endVoice();status.textContent='已停止朗读。';return;}
        stopMotion();
        try{
          const synth=window.speechSynthesis,voices=synth?.getVoices()?.filter(a=>a.localService===true&&/^zh(?:[-_]|$)/i.test(a.lang))||[];
          const voice=voices.find(a=>/^zh[-_]CN/i.test(a.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          if(synth.speaking||synth.pending){status.textContent='本机语音占用中，请稍后重试。';return;}
          const msg=new window.SpeechSynthesisUtterance(speakScience(entry.title+'。'+result.textContent));
          msg.voice=voice;msg.lang=voice.lang;msg.rate=.93;
          const close=text=>{if(utterance===msg){endVoice(false);status.textContent=text;}};
          msg.onend=()=>close('已朗读本次讲解。');
          msg.onerror=()=>close('本机朗读失败，可直接阅读讲解。');
          utterance=msg;listen.textContent='停止朗读';listen.classList.add('active');watch();
          status.textContent='使用本机中文语音朗读。';synth.speak(msg);
        }catch{endVoice(false);status.textContent='设备暂无可用的本机中文语音，可直接阅读讲解。';}
      });
      const interrupt=e=>{
        if(dispatching||toolbar.contains(e.target))return;
        stopMotion();endVoice();status.textContent='';
      };
      for(const type of ['pointerdown','keydown','input','click'])box.addEventListener(type,interrupt,true);
      status.setAttribute('role','status');toolbar.append(status);stage.after(toolbar);
    };
  };

  const archived={
    2495:'人教/鄂教版（2017课标） · 四年级下册 · 印刷第9–10页',
    2806:'人教/鄂教版（2022课标） · 一年级上册 · 印刷第54–57页',
    2622:'浙江教育出版社《科学》（2022年版课程标准修订教材） · 科学八年级上册 · 印刷第68页'
  };
  for(const [i,controls] of savedControls){
    const [id]=routes[i],entry=labs[id],run=entry.run;
    entry.run=(root,result,id)=>{
      run(root,result,id);
      root.querySelector('.explorer894').classList.add(archived[i]?'science880':i===2588?'science874':'science876');
      if(archived[i]){
        playback(root,controls);
        zoomArchive(root,controls,archived[i]);
      }
    };
    if(!archived[i])withPlayback(entry,controls[0]);
  }
  return labs;
})();
