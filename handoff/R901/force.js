// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const force901Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('force901');
  const presets=[
    [R("两周合计",40,180,100,"个",10),C("右列",["两周合计","每周平均"],1)],
    [R("面板块数",1,8,5,"块"),R("拟计替代",0,24,9,"kWh"),C("材料",["只有安装图","附本期电表","另附替代记录"],1),C("估算条件",["未附排放因子","假设每度减 0.4 kg"],0)],
    [R("乙采购费",20,100,40,"元",10),R("乙用水",0,20,15,"L"),R("乙排放量",0,10,6,"kg"),C("关注指标",["采购费","用水","排放"],1)],
    [R("甲流量",300,1200,750,"mL/min",50),C("乙记录",["48 L/h","10 mL/s"],0)],
    [R("同海区第二次 pH",7.6,8.4,8,"",0.1),C("珊瑚记录",["本月缺测","找回记录"],0)],
    [R("资料阶段",1,3,2,"段"),R("复测示例",1,10,5,"mg/L"),C("点位",["同一处","另一处"],0),C("凭证",["只附规划","附检测记录"],1)],
    [R("模拟 pH",3,10,6,"",0.1),C("目标",["酸碱性","污染物"],0)],
    [R("输出能量",20,100,60,"kJ",10),R("排放记录",2,10,6,"g"),C("右图每大格",["2 g","4 g"],0),C("图例",["隐藏单位","显示单位"],1)],
    [R("月内可供水",1,10,5,"格"),R("当月用量",1,10,7,"格"),C("用量资料",["本区当月","邻区当月","本区上月"],0),C("查看",["积雪存量","月供水"],1)],
    [R("服务份数",1,6,2,"份"),C("案例",["供热 40","杯 10 次","供热 100","供暖投入"],0)],
    [R("甲厚度",0.03,0.24,0.045,"μm",0.005),C("乙厚度",["60 nm","80 nm","90 nm","120 nm","240 nm"],2)],
    [R("已再用",0,60,36,"千克"),C("台账",["本月","地区对照"],0)],
    [R("乙组面积",1,8,6,"m²"),R("乙组电量",1,20,10,"kWh"),C("乙记录时段",["同月","两个月累计"],0),C("证据",["只看布置","附电表记录"],1)],
    [R("第一年月份",1,12,1,"月"),C("对照",["同月","相隔半年","指标不同"],0)],
    [R("乙区人口",1,8,5,"千人"),C("人口资料",["可见","缺失"],0)],
    [R("内循环",0,8,4,"份"),C("范围",["甲室","整厂"],0)],
    [R("使用后回收",0,80,50,"只",5),C("查凭据",["完好架转交","报废架回收"],0)],
    [R("时期",1,3,2,"期"),C("入水记录",["氮","磷"],0),C("水质记录",["原观测点","另一地点"],0),C("查阅",["输入","水质","并读"],2)],
    [R("统计周数",1,8,4,"周"),C("显示",["前后用纸","少用纸张"],0)],
    [R("用于材料",0,10,4,"份"),R("燃料使用指数",1,5,3,"/份"),C("核算范围",["只计燃料使用","含两路加工"],0)],
    [C("记录",["两家工厂","新旧工艺"],1),R("显示口径",0,1,0)],
    [R("末次浓度",0,30,9,"毫克每升"),C("末次断面",["原位","下游"],0)],
    [R("柱高",0,8,4,"格"),C("右图",["两年产量","核查原因"],0)],
    [R("另访未更换户",0,6,0,"户"),C("条件",["换器具","换用途","对齐服务"],0)],
    [R("乙的位置",0,1,1),C("采样",["8 时和 15 时","同为 8 时"],0)],
    [R("乙日人数",40,160,80,"人",10),C("案例",["两周对照","两日人均"],1)],
    [R("第二年产品数",50,200,150,"件",5),C("指标",["塑料用量","用水量"],0)],
    [R("登记点",1,3,2),C("记录",["7 月同面积","改为冬季","扩大面积"],0)],
    [R("本期用水",100,800,400,"L",50),R("本期人日",50,200,75,"人日",25),C("证据",["仅有海报","附两期水表","另附人日数"],1)],
    [R("首例回用水",0,300,90,"吨",10),C("资料",["300 吨","500 吨"],0)],
    [R("天然来源年产指数",40,150,100,"",10),C("织物资料",["织法不同","同织法同厚度"],0)],
    [R("次年总量",40,160,150,"份",10),C("资料",["用量","排放","单年"],0)],
    [R("终温",15,35,26,"℃"),C("栏目",["读数","推断"],0)],
    [R("图号",1,2,1),C("标号",["A","B"],0)],
    [R("视点高度",-24,24,16),C("图卡",["量筒","试管夹"],0)],
    [R("扣除质量",0,45,34,"克"),C("称量单",["甲 57 g","乙 51 g"],1)],
    [C("图版",["名称","体积对照"],0),R("记录页",1,2,1)],
    [R("温标",160,260,180,"℃"),C("档案",["合金","纯金属"],0)],
    [R("乙的 pH",3,11,8),C("核查",["读数","配方资料"],0)],
    [C("视图",["元素质量排序","离子举例"],0),R("查看序号",1,5,1,"项"),C("水分子",["收起","展开"],1)],
    [R("标签数值",0,100,40,"%"),C("分母",["总体积","总质量"],0)],
    [R("示例原值",5.5,7.9,6.8,"",0.1),C("输出",["四舍五入","整数色卡"],0)],
    [R("甲片透光率",10,90,40,"%",5),R("乙片透光率",10,90,65,"%",5),C("记录表",["只记明暗","附仪表读数"],0),C("比较",["定性描述","定量差值"],1)],
    [R("温标",0,1500,800,"℃",10),C("栏目",["两项温度","溶液酸碱性"],0)],
    [R("乙图遮光",0,85,42,"%"),C("乙杯",["红茶","清水"],0)],
    [R("末温",20,50,42,"℃"),C("第二份资料",["仅峰值","随时间记录"],1)],
    [R("录像计时起点",0,19,5,"秒"),C("材料",["甲与乙","甲与丙","规格不同"],0)],
    [R("乙的千份数",0,30,8),C("范围",["同一总体","另查矿样"],0)],
    [R("水样沸点记录",94,104,98,"℃"),C("条件",["都未核","只核压强","同压纯水"],0)],
    [R("体积",100,1000,250,"毫升",50),C("对象",["镁元素","含钙化合物"],0)],
    [R("甲图时刻",0,20,10,"秒",5),R("乙图体积",0,16,8,"mL",2),C("同步记录",["未附","打开"],1),C("批次",["同一组","两组独立"],0)],
    [R("选择通道",1,3,2,"路"),C("台账",["仅示意图","另附样品登记","另附独立检测"],0),C("检测指向",["第一路","第二路","第三路"],1)],
    [C("记录",["乙 24","甲 18","乙 16","缺一项"],0),C("时点",["同步","延时"],0)],
    [R("图号",1,3,2),C("位置",["A","B","C"],0)],
    [R("合金卡",520,720,580,"℃",10),C("压强",["相同","不一致"],0)],
    [R("维护后月报损",0,14,9,"件"),C("核对",["报损","使用寿命"],0)],
    [R("样品质量",15,30,22,"克"),C("砝码",["20 g","20＋5 g"],1)],
    [R("试管数",2,6,6,"支"),C("位置",["原顺序","交换 1 与 2"],0)],
    [R("体积减少量",0,75,52,"毫升"),C("初读数",["250 mL","150 mL"],0)],
    [R("银的参照",50,100,100,"",5),C("资料",["铜","铝","甲"],0)],
    [R("pH",0,14,4),C("参照",["甲5 乙8","甲8 乙11 丙5"],0)],
    [R("示意刻度",3,10,7,"格"),C("资料",["同一时刻","两幅坐标"],0),C("关注",["pH","温度"],0)],
    [R("乙溶质质量",1,10,4,"g"),R("乙溶液质量",50,200,100,"g",10),C("乙照片",["正常","画面偏暗"],1),C("查阅资料",["只看照片","附两份质量记录"],1)],
    [R("分子行程",0,100,55,"%"),C("对照",["分离原理","另题沸点"],0)],
    [R("层次",1,3,2),C("化学性质",["略去","补入"],1)],
    [C("证据",["只见终点","另有 Y","另有 Z"],0),C("追踪",["甲路径","乙路径"],0)],
    [R("回收量",0,80,52,"份"),C("二氧化碳",["液态","气态"],0)],
    [R("甲的分散度",0,100,52,"%"),C("聚焦",["甲 · 间距","乙 · 重组"],0)],
    [R("阅读方向",1,2,1),C("档案",["组成分析","液滴史料"],0)],
    [R("揭开比例",0,100,65,"%"),C("关注",["俗称","组成"],0)],
    [R("标签展开",0,100,80,"%"),C("对照",["白色晶体","胆矾"],1)],
    [R("配料行号",1,2,2),C("商品",["食醋","饮料"],0)],
    [C("栏目",["离子","颜色"],0),C("档案",["甲","乙"],1)],
    [R("碳酸钙示意占比",65,99,89,"%"),C("标本",["贝壳","海带","珊瑚"],0)],
    [C("档案",["赤铁矿","含铜矿石"],0),C("放大",["元素","形式"],1)],
    [C("物质",["氧化铁","氯化铁"],1),C("标记",["Fe","O","Cl"],0)],
    [R("指针",0,100,47,"%"),C("关系",["资源","类别"],0)],
    [C("查看",["食盐","主成分","盐类"],0),C("抽屉",["氯化钠","碳酸钠","碳酸氢钠"],0)],
    [R("产生乙",1,8,6,"份"),R("消耗乙",0,8,4,"份"),C("查看方式",["分步记账","抵消同列"],1)],
    [R("乙含碳档",1,8,3,"档"),R("乙韧性",1,5,4,"级"),C("档案",["只有组分","另有韧性"],1)],
    [C("样品",["甲","乙","丙","丁"],2),C("资料",["课内四卡","混合反例"],0)],
    [R("图中氮气分子",0,8,1,"个"),C("观察窗",["显示粒子","只看外观"],0)],
    [R("分解距离",0,5,4,"格"),C("部件",["框架","护片","布面"],1),R("已查部件",0,3,2,"件")],
    [C("照片",["甲","乙"],0),C("资料",["仅照片","加鉴别"],0)],
    [R("显示进度",0,100,83,"%"),C("档案",["同温同水量","俗名"],0)],
    [C("行号",["第一项","第二项","第三项"],0),C("摘录",["糖与盐","复合调味品"],0)],
    [C("生活资料",["食醋","熟石灰","食盐"],0),C("成分框",["名称","化学式"],0)],
    [C("档案",["密度","导电性","锈蚀"],2),R("记录页",1,2,1)],
    [R("凝入液滴",0,20,15,"个")],
    [R("样品体积",1,5,2,"L"),R("排放记录",1,4,3,"期"),C("比较",["样品质量","单位体积质量"],0)],
    [R("已升华",0,60,25,"克")],
    [C("变化",["升华","压缩","形成碳酸","光合作用"],0),C("时点",["之前","之后"],1)],
    [R("已读卡片",1,6,6,"张"),C("突出显示",["只变形","只变物态","有新物质"],1)],
    [R("正负离子组数",0,3,2,"组"),C("模式",["外观","成分"],1)],
    [R("检查到第几张",1,3,2,"张"),C("补充卡",["收起","加入 CaCO₃"],0)],
    [C("索引行",["displacement reaction","neutralization reaction"],0),C("正文位置",["本册第 14 页","本册第 88 页"],1),R("图解进度",1,3,2,"步")],
    [R("确认同一物质",0,8,6,"条"),C("凸显",["同一","有新物质","缺资料"],2)],
    [R("左栏条目",1,3,1,"项"),C("查阅方向",["酸名 → 用途","产品 → 成分"],0),C("连线",["当前条目","全部条目"],0)],
    [R("已整理",0,6,4,"张"),C("重点",["无机物","有机物"],0)],
    [R("资料节点",1,3,2),C("内容",["合金边框","铁制品"],0)],
    [R("杂质占比",0,30,10,"%"),C("总质量",["80 克","60 克"],0)],
    [R("旋转视角",0,180,25,"°",5),C("结构主张",["直线","折线"],1),C("资料层",["球棍示意","另列组成式","另附结构证据"],1)],
    [R("观察时点",1,3,3),C("假设",["未鉴别","前后相同","前后不同"],0)],
    [R("转动视角",-60,60,19,"°"),C("显示",["原子","连接"],1)],
    [R("翻开标签",0,100,74,"%"),C("包装",["食用碱","果汁"],0)],
    [R("分类标准",1,2,2),C("卡片",["糖类","油脂","蛋白质","维生素"],3)],
    [C("符号列",["▼ 固体","△ 气体"],0),C("现象栏",["遮挡","有固体","发光"],0)],
    [R("资料展开",0,100,80,"%"),C("封闭记录",["甲 · 融化","乙 · 转化"],0)],
    [C("电源",["储能电池","燃料电池","光伏"],1),R("用电时段",1,6,2,"段"),C("外供反应物",["中断","持续"],1),C("光照",["无光","有光"],0)],
    [R("分开距离",0,45,28),C("材料",["纸","玻璃","陶瓷"],0),C("恢复外观的另例",["甲","乙"],0)],
    [R("资料层次",1,3,1,"层"),C("样件报告",["记录甲","记录乙"],0),C("前后样件号",["可追溯","无法对应"],0)],
    [R("含硫、含氮一栏",0,6,2,"格"),R("二氧化碳一栏",0,6,5,"格"),C("追踪",["降水酸性","温室效应"],0),C("对照",["只看本期","与上期比"],1)],
    [C("画面",["灯泡","燃烧图","锈迹"],0),R("画面亮度",1,10,8)],
    [R("读到阶段",1,3,2,"段"),C("结构草图",["X 在两端之间","X 在一端"],0),C("分析归属",["对应调查对象","另一个对象"],0)],
    [C("图卡",["限制","位置"],0),R("说明展开",0,100,100,"%")],
    [C("样品",["导电塑料","可降解袋"],0),C("查看",["导电","降解"],0)],
    [R("硬度对照标",1,7,4),C("用途",["比硬度","选轻强板材"],0)],
    [R("插图大小",70,120,90,"%",5),C("展品",["甲","乙"],0),C("成分报告",["未附","甲检出锡","乙未检出锡"],0)],
    [R("记录位置",1,3,2,"处"),R("档案时段",1,3,2,"次"),C("选层",["远景","另有 pH 数据"],1)],
    [R("查看标本",1,4,4),C("栏目",["观察","归纳"],0)],
    [R("乙图深色区域",1,12,6,"处"),C("查看样品",["铜片甲","铜片乙"],1),C("成分资料",["未附","只有甲","两片均已鉴别"],0)],
    [R("金属行",1,3,2,"行"),R("溶液列",1,4,3,"列"),C("右下角复核",["空白","明记未见变化"],0)],
    [R("后期田块",2,8,6,"块"),R("后期总产",6,24,15,"份"),C("证据",["只有文字","附总产","另有面积"],2)],
    [R("部位",1,3,2,"处"),C("展品",["甲","乙"],0),C("统计资料",["只有材料","对照表 A","对照表 B"],0)],
    [R("长度倍率",1,6,3,"倍"),C("制品",["圆丝","等宽薄片"],0),C("剖面",["只看金属","查看导线"],0)],
    [R("定位对象",1,4,3,"处"),C("档案层",["只看位置","另查组成"],1),C("显示",["环境剖面","局部细节"],0)],
    [R("定位支架",1,5,3,"号"),R("要求指标",1,8,5,"格"),C("材料档案",["仅有外景","列出材料","另有同号测试"],2)],
    [C("视图",["完整设备","铜部件"],0),R("记录页",1,2,1)],
    [R("吸收的水",0,1.5,0.9,"克",0.1),C("记录",["两路来源","只有总量"],0)],
    [R("回放时标",1,6,3,"段"),C("记录类型",["亮度","产物检验信号"],1),C("乙亮度",["明显","微弱"],0)],
    [C("位置",["拱肋","吊杆","桥面"],0),R("耐久要求",1,8,5,"格"),C("面漆",["红色","蓝色"],0),C("资料",["只看图","含同号档案"],1)],
    [R("损耗上限",1,6,3),R("最低弯曲次数",200,800,500,"次",100),C("样本",["甲","乙","丙","丁"],2)],
    [R("显示增益",1,5,2,"倍"),C("对照资料",["只看照片","附同号鉴别"],0),C("画面",["原图","放大火焰"],0)],
    [R("原标签所列",1,5,2,"类"),R("引用列出",1,5,3,"类"),C("限定语",["保留仅限","删除仅限"],0)],
    [R("玻璃件数",0,12,9),C("显示",["材料边框","只看透明"],0)],
    [R("最低导电评级",1,5,3,"级"),R("最低拉丝评级",1,5,3,"级"),C("丙档案",["缺拉丝记录","找回记录"],0)],
    [R("读到时段",1,6,4,"段"),C("温度栏",["相同","不同"],0),C("规格栏",["相同","乙片较小"],0)],
    [R("暗色等级",1,5,4,"级"),C("分析资料",["未附","仅有参考样分析","另有原件分析"],0),C("资料时段",["原记述期间","后期修复后"],0)],
    [R("承重下限",4,10,8),R("耐磨下限",4,10,7),C("材料",["甲","乙","丙","丁"],1)],
    [R("资料展开",0,100,85,"%"),C("资料",["钢材硬度","金属颜色"],0)],
    [R("修好再用",0,100,36,"件"),C("查看",["继续使用","材料回收"],1)],
    [C("材料",["甲","乙","丙"],2),R("拉丝示意",0,100,68,"%")],
    [R("项目",1,3,3),C("资料",["金属样品","另例"],0)],
    [R("原编号",1,4,2,"号"),C("相片位置",["原序","倒序"],0),R("已补记录",0,2,1,"格")],
    [R("已利用",0,120,70,"kg",10),R("其他去向",0,120,20,"kg",10),C("其他凭证",["同批且未重计","批号不符"],0)],
    [R("复核列数",1,6,4,"列"),R("后图覆盖",0,24,12,"格"),C("编号",["同一铜片","另一铜片"],0)],
    [R("录像帧",1,5,3,"帧"),C("计数层",["绿色区域","可见气泡"],0),C("气体鉴别",["未附","同号确认 CO₂","另一样品确认 CO₂"],0)],
    [R("延展示意",0,100,58,"%"),C("另查",["导热","导电","铜绿"],0)],
    [R("前九年已查",1,9,6,"年"),C("访谈出处",["缺少日期","有对象与日期"],0),C("末年资料",["只是访谈","另有同口径台账"],0)],
    [C("查看",["空气","自然水体","成品"],0),R("资料页",1,2,1)],
    [R("资料层",1,2,2),C("档案",["有氧呼吸","迅速氧化"],0)],
    [R("图上位置",1,3,2,"层"),R("资料索引",1,3,2,"号"),C("附页",["图注","另有年代说明","另有成分资料"],0)],
    [C("用途要求",["性质较稳定","稳定且无色"],0),C("查证",["稳定性","颜色"],0)],
    [R("检视样品",1,2,1,"号"),C("组成资料",["只见白色","显示元素清单"],0),C("阅读目标",["文学表达","样品成分"],1)],
    [R("替换氧气",0,4,2,"格"),C("核对",["包装气氛","氩气材料资料"],0),C("应用条件",["原条件 A","新条件 B"],0)],
    [R("镜头位置",0,100,79,"%"),C("查阅",["第 6.1 节","第 22 页起"],1)],
    [R("累计时段",1,4,2,"段"),C("已确认氢气",["均未鉴别","只有甲","甲和乙"],1),C("样品状态",["规格相同","形态不同"],0)],
    [R("工艺档案",1,3,2,"步"),C("成分资料",["仅照片","附鉴别"],0),C("来源",["同一批次","不同批次"],0)],
    [R("有记录的展示次数",1,6,2,"次"),R("再生材料比例",0,100,40,"%",10),C("可重复展示标记",["未列 A","列 A"],1)],
    [C("记录",["色泽","光泽","耐擦"],0),R("追踪",1,2,1)],
    [R("记录顺序",1,4,2,"期"),C("资料",["仅表面","含内部检查"],1),C("两件环境",["相同","不同"],0)],
    [C("线索",["溶解成分","潮流","鱼类"],0),R("箭头位置",0,100,57,"%")],
    [R("回放",1,5,3,"帧"),C("乙材料",["照片","完整回放"],1),C("试样宽度",["相同","乙更窄"],0)],
    [C("活动性资料",["甲在乙前","乙在甲前"],0),R("开放记录",0,2,1,"栏"),C("独立报告",["检出乙","未检出乙"],0)],
    [C("栏目",["导电","划痕","新物质"],0),R("导电参照",1,2,1)],
    [R("年代相对次序",1,4,2,"期"),R("锡质量份额",0,20,9,"%"),C("成分资料",["只有图注","模拟检测"],1)],
    [R("查看份数",1,4,3),C("第 4 份",["同条件","条件未给"],0)],
    [C("报告",["确认含氢","确认含碳"],1),C("候选",["仅甲","仅乙","都有"],2)],
    [R("样点",1,2,1),C("问题",["样品记录","水的组成"],0)],
    [R("气相剩余",2,11,7,"份"),C("解释",["有溶解","另见新物质"],0)],
    [R("已有事例",1,5,3,"例"),C("对新样品预测",["也变色","无变化"],0),C("新记录",["未公开","可见变色","未见变色"],0)],
    [C("乙记录",["样品不同","时刻不同","都不同"],2),R("乙班色阶分界",1,5,4)],
    [R("已查花材",1,3,1,"种"),C("展开溶液",["只看甲液","甲乙两液","另查酸碱性"],1),C("镜头",["初始","随后"],1)],
    [R("阅读窗",1,3,1,"列"),C("附页",["未附","附水中溶解情况"],0),C("研究对象",["外观","溶解性"],1)],
    [R("比色位置",2,10,6,"pH"),C("观察颜色",["粉红","紫","蓝绿"],1),C("参照来源",["同批","不同批"],0)],
    [R("记录轮次",1,4,2),C("查看",["空白","已知样","未知样"],1)],
    [R("回放",1,3,2,"帧"),C("乙记录",["上部","下部"],1),C("乙初始",["与甲相同","较大"],0),C("成分资料",["未附","乙下部已检出 CO₂"],0)],
    [R("读取帧",1,5,3,"帧"),R("乙预测出现",2,5,4,"帧"),C("原始记录",["不看","查看","画面缺角"],0)],
    [R("留在原系统",0,12,4,"毫升"),C("统计",["只看外部","合看两区"],0)],
    [R("样区",1,5,5,"区"),C("资料",["分区图","两盆对比"],0),C("水分",["不同","一致"],0)],
    [R("可辨位数",0,3,1,"位"),R("照片",1,4,2,"号"),C("顺序",["登记顺序","逆序陈列"],0)],
    [R("后图横向位置",-20,20,10,"格",5),R("新增点数",0,4,2,"个"),C("成分记录",["未附","同处检出新氧化物"],0)],
    [R("已读记录",1,4,4),C("时间",["有标签","第 4 项缺失"],0)],
    [R("检查位置",1,5,3,"区"),R("不连续区",0,5,2,"区"),C("查看",["局部","整面"],0)],
    [R("后测浑浊度",0,12,3,"单位"),C("观察",["悬浮物","钙镁离子"],0)],
    [R("展开报告",0,100,92,"%"),C("高亮",["甲","乙"],0)],
    [R("已核条件",1,6,3,"组"),R("报告涵盖",1,6,5,"组"),C("首组结果",["发生变化","未见变化"],0)],
    [C("条件一",["相同","不同"],1),C("条件二",["相同","不同"],0),C("条件三",["相同","不同"],0),C("条件四",["相同","不同"],0)],
    [C("温度档",["一致","有差"],0),C("材料档",["一致","有差"],0),C("时长档",["一致","有差"],0),C("观察档",["一致","有差"],0)],
    [R("核查到",1,5,3,"行"),C("记录附件",["只看假设和结论","展开现象"],1),C("原表状态",["第二行留空","找到第二行原记录"],0),C("计数口径",["明确有变化","有观察记录"],1)],
    [C("栏目",["组成","导电比较"],0),R("乙线图长",1,4,3,"格")],
    [R("找回缺项",0,3,0,"条"),C("记录",["一","二","三","四","五"],2)],
    [R("记录针位置",0,2,1,"区"),C("图例顺序",["A 在上","C 在上"],0),C("资料注明",["瓶口","瓶中","瓶底"],2)],
    [R("报告栏目",1,3,2),C("显示",["提问","资料"],1)],
    [R("原页样品",1,3,2,"号"),R("副本样品",1,3,2,"号"),C("副本式子",["CO","CO₂"],0)],
    [R("资料展开",0,100,100,"%"),C("气体",["氧气","二氧化碳"],1)],
    [R("录像时段",1,4,2,"段"),R("分析时段",1,4,3,"段"),C("资料",["录像","另有氧含量"],1)],
    [R("乙的经过时间",1,5,5,"分钟"),C("起始颜色",["相同","不同"],0)],
    [R("时钟",0,70,48,"秒"),C("条件",["仅材料不同","温度也不同"],0)],
    [R("末态色阶",0,8,2,"级"),C("显示",["颜色","盐分栏"],0)],
    [R("乙读数",50,150,85,"",5),C("时刻",["相同","不同"],0)],
    [C("净化目标",["只看泥粒","两项都降"],1),C("资料",["原样","处理后"],1)],
    [R("聚焦行",1,3,2,"行"),C("第三行编号",["清晰","模糊","与首行重复"],0),C("次序",["原表","前两行互换"],0)],
    [R("明显变化",0,9,4,"份"),R("拟标未见",0,9,2,"份"),C("模拟整理",["留空待查","把空白误归未见"],0)],
    [R("乙的体积",150,350,250,"毫升",25),C("原水",["同批同浊度","乙另取"],0)],
    [R("经过时间",8,12,12,"秒"),C("照片",["灰片蓝光","灰片白光","黄色序列"],0)],
    [C("记录",["甲样","另一表"],0),C("栏目",["颗粒","其他指标","标签"],0)],
    [R("查看照片",1,5,3,"张"),C("测量",["无标尺","附毫米刻度"],0),C("身份资料",["未附","附独立鉴别"],0)],
    [C("档案",["铁与铝","两液体","三种样品"],0),C("采用",["第一列","第二列","两列"],2)],
    [R("观察部位",1,3,1,"处"),C("光照资料",["未知","一致","不同"],0),C("水分资料",["未知","一致","不同"],0)],
    [C("样品编号",["完整","缺失"],0),C("来源路径",["独立","存在共用"],0),C("空白记录",["未见异常","出现异常"],0),R("保留原样",0,3,1,"份")],
    [C("核对",["原有空气","新物质 X","来源未查"],1),C("图层",["组成报告","录像"],0)],
    [R("成分展开",0,100,85,"%"),C("记录",["纯碱","食盐"],0)],
    [R("取样位置",0,100,81,"%"),C("身份记录",["仅照片","报告 P","报告 Q"],0)],
    [R("第二期 pH",5,7,5.8,"",0.1),C("结构假设",["较松","紧实"],0)],
    [R("模拟量",0,10,3,"格"),R("报告门槛",1,10,5,"格"),C("样品批号",["一致","不符"],0),C("记录条件",["相符","不同"],0)],
    [R("从上到下",1,3,2,"点"),C("记录",["只有中部","三处检出","参照失效"],0)]
  ];
  const routes={
    317: ["chemistry.beijing-nine-upper-bj-classaction","为班级低碳公约选择可复查的成效指标", 0],
    327: ["chemistry.beijing-nine-upper-bj-policy","区分低碳设施建设与实际减排记录", 1],
    332: ["chemistry.beijing-nine-upper-bj-trade","区分经济成本与环境影响的评价指标", 2],
    337: ["chemistry.beijing-nine-upper-demand-units","按统一单位核读设备资料中的流量", 3],
    376: ["chemistry.beijing9-lower-impact","同时核对资源利用与生态影响", 4],
    394: ["chemistry.beijing9-lower-process-eval","区分水质治理方案和实际成效", 5],
    409: ["chemistry.beijing9-lower-target","把工业废水问题分成指标与目标", 6],
    429: ["chemistry.compare-energy-and-emission-bars-by-their-own-axes","分别读取能量图与排放图的纵轴和单位", 7],
    430: ["chemistry.compare-freshwater-availability-and-use-with-a-shared-place-and-time-window","按地点、年份和可用口径比较淡水资源与用水量", 8],
    431: ["chemistry.compare-fuels-by-useful-energy-not-equal-fuel-mass-alone","按同一有用热量比较燃料消耗和排放", 9],
    432: ["chemistry.compare-length-scales-after-converting-micrometers-and-nanometers","把微米与纳米统一单位后再比较长度", 10],
    436: ["chemistry.compare-mineral-resource-options-with-stock-flow-and-recovery-records","用储量、年产量和实际回收量分别解释金属资源保护", 11],
    437: ["chemistry.compare-photovoltaic-installations-by-matched-output-period-and-area","按同一时段和面积比较光伏发电记录", 12],
    438: ["chemistry.compare-same-month-air-pollutant-records-before-attributing-an-emission-change","对齐月份和监测口径比较大气污染物浓度", 13],
    449: ["chemistry.derive-a-total-water-comparison-from-per-person-values-and-population","补齐人口后再从人均水量判断总量", 14],
    469: ["chemistry.distinguish-returning-streams-from-external-inputs-at-a-process-boundary","在流程图上分清返回物流和厂外新投入", 15],
    470: ["chemistry.distinguish-waste-prevention-direct-reuse-and-material-recovery","沿校园物品的去向区分源头减废、直接再用和材料回收", 16],
    478: ["chemistry.field-runoff-indicators","区分水体污染的输入线索和水质变化", 17],
    510: ["chemistry.hujiao-nine-upper-folio-162","为低碳行动设置可复查的指标", 18],
    536: ["chemistry.hujiao-nine-upper-folio-23","对照资源用途与环境代价", 19],
    559: ["chemistry.hujiao-nine-upper-folio-67","统一产出后比较用水效率", 20],
    560: ["chemistry.hujiao-nine-upper-folio-68","用前后证据评估水污染治理", 21],
    571: ["chemistry.hujiao-nine-upper-folio-9","读粮食产量图检验单因解释", 22],
    576: ["chemistry.interpret-a-household-fuel-transition-with-matched-service-constraints-and-evidence","用访谈和同服务数据解释家用燃料为何变化", 23],
    577: ["chemistry.interpret-school-air-sensor-data-with-colocation-time-and-pollutant-scope","用同地校对和同一时窗判断校园空气监测差异", 24],
    584: ["chemistry.low-carbon-scope","按同一统计范围比较校园减量记录", 25],
    585: ["chemistry.map-chemistry-goals-to-evidence","把化学应用的社会目标转成可核对的指标", 26],
    587: ["chemistry.match-a-marine-use-claim-to-evidence-with-compatible-time-and-site","按地点和时段匹配一条利用主张与环境资料", 27],
    599: ["chemistry.pair-a-water-conservation-message-with-a-record-that-could-check-it","把节水提示与能核实效果的纸面记录对应", 28],
    602: ["chemistry.place-waste-reduction-actions-at-their-material-cycle-stage","按资源、产品与废弃物的流向归类减废措施", 29],
    608: ["chemistry.read-equal-mass-production-comparisons-without-assuming-equivalent-products","区分合成材料产量对照、功能替代与环境影响", 30],
    612: ["chemistry.read-share-changes-in-a-multi-year-energy-chart","从能源构成图分开读份额变化和总量变化", 31],
    321: ["chemistry.beijing-nine-upper-bj-evidence","分开记录温度变化与热量流向的推断", 32],
    338: ["chemistry.beijing-nine-upper-diagram-labels","从装置示意图中辨认标号的指向", 33],
    346: ["chemistry.beijing-nine-upper-inventory-tags","复核仪器清单中的名称和类别", 34],
    352: ["chemistry.beijing-nine-upper-tare-difference","从称量表中扣除容器质量", 35],
    353: ["chemistry.beijing-nine-upper-vessel-role","按图例区分容器名称与实际用途", 36],
    357: ["chemistry.beijing9-lower-alloy-point","按熔点数据辨别合金的性质变化", 37],
    364: ["chemistry.beijing9-lower-claim","用pH资料核查日用品描述", 38],
    368: ["chemistry.beijing9-lower-element-list","辨认海水含量排序的统计对象", 39],
    380: ["chemistry.beijing9-lower-label-unit","根据标签单位区分质量与体积口径", 40],
    391: ["chemistry.beijing9-lower-ph-resolution","辨别酸碱读数的有效精度", 41],
    396: ["chemistry.beijing9-lower-qualitative","区分定性描述和定量记录", 42],
    403: ["chemistry.beijing9-lower-same-name","对照物性表分辨同名栏目中的单位", 43],
    410: ["chemistry.beijing9-lower-tea","比较茶汤色泽与浓度所需的条件", 44],
    412: ["chemistry.beijing9-lower-warming","区分锈蚀中的热量和温度读数", 45],
    434: ["chemistry.compare-material-timing-records-only-when-the-reading-rule-matches","只比较采用同一终点和同样条件的材料计时记录", 46],
    435: ["chemistry.compare-mineral-content-records-with-unit-and-denominator-aligned","把含量比例和主要成分式分开读", 47],
    441: ["chemistry.compare-tabulated-boiling-points-under-matching-pressure","在相同压强条件下比较物性表中的沸点", 48],
    447: ["chemistry.convert-mineral-label-figures-between-compound-and-element","按瓶装体积和标签计量对象核算指定元素质量", 49],
    451: ["chemistry.different-sensor-axes","核对横轴再关联两张中和曲线", 50],
    460: ["chemistry.distinguish-an-apparatus-diagram-from-test-result-evidence","从装置示意图中区分设计信息与实测结果", 51],
    473: ["chemistry.evaluate-a-model-water-filter-by-paired-inlet-and-outlet-measurements","用进出水配对测量评价模型滤水器并限定结论", 52],
    506: ["chemistry.hujiao-nine-upper-folio-154","用字母和引线核对玻璃仪器图", 53],
    519: ["chemistry.hujiao-nine-upper-folio-179","按熔点表检验合金性质的概括", 54],
    524: ["chemistry.hujiao-nine-upper-folio-187","用维护前后数据评估金属防护", 55],
    531: ["chemistry.hujiao-nine-upper-folio-197","从常用仪器图识别称量任务", 56],
    532: ["chemistry.hujiao-nine-upper-folio-198","根据器材图注区分单件与组合", 57],
    546: ["chemistry.hujiao-nine-upper-folio-38","用体积差估计气体减少比例", 58],
    580: ["chemistry.keep-observed-metal-properties-and-reference-ratios-separate","把金属物性表中的相对数与有单位的实测值分开读", 59],
    600: ["chemistry.ph-relative-neutral","用 pH 区分常温下溶液的酸碱性", 60],
    625: ["chemistry.sensor-evidence-channels","区分中和曲线中的酸碱读数和温度读数", 61],
    630: ["chemistry.separate-a-visual-concentration-clue-from-a-reported-mass-fraction","区分颜色线索和质量分数证据", 62],
    636: ["chemistry.separate-distillation","按挥发性差异选择蒸馏", 63],
    304: ["chemistry.acid-base-review-map","沿复习图从粒子组成追到性质和应用", 64],
    311: ["chemistry.avoid-reversing-a-many-to-one-chemistry-map-from-a-shared-product","在物质关系图中识别同一产物对应的多条来路", 65],
    318: ["chemistry.beijing-nine-upper-bj-cool","区分制冰过程中的状态变化与能量回收", 66],
    322: ["chemistry.beijing-nine-upper-bj-flow","从生产流程图判断物质是否改变身份", 67],
    339: ["chemistry.beijing-nine-upper-evidence-direction","对照史料判断水在推理中的角色", 68],
    356: ["chemistry.beijing9-lower-alkali-name","解释纯碱俗称中的碱字", 69],
    366: ["chemistry.beijing9-lower-colour-salt","从不同晶体图修正盐的外观印象", 70],
    367: ["chemistry.beijing9-lower-daily-acids","从熟悉的食品名称检索所含酸", 71],
    373: ["chemistry.beijing9-lower-generalize","把酸的个别性质和共同性质分开", 72],
    382: ["chemistry.beijing9-lower-marine-life","对照海洋生物图和壳体成分说明", 73],
    385: ["chemistry.beijing9-lower-ore","从矿物名称回到金属元素存在形式", 74],
    388: ["chemistry.beijing9-lower-oxide-elements","用元素清单读铁锈资料中的物质名称", 75],
    402: ["chemistry.beijing9-lower-salt-summary","按资源、组成和变化整理海盐概念图", 76],
    408: ["chemistry.beijing9-lower-table-salt","分辨食盐、氯化钠和盐类三个名称", 77],
    415: ["chemistry.cancel-a-transient-species-when-reading-a-net-reaction","从分步变化图中识别先出现又消失的中间物质", 78],
    420: ["chemistry.classify-a-metal-product-from-composition-and-a-separate-property-card","用碳含量栏目判样品组，再单独核对性能", 79],
    423: ["chemistry.classify-oxides-by-purity-two-elements-and-oxygen","按纯净物、两种元素和含氧三个条件识别氧化物", 80],
    424: ["chemistry.classify-pure-mixture","依据成分区分纯净物和混合物", 81],
    425: ["chemistry.classify-separate-product-parts-by-their-own-material-records","按各部件的组成记录分别分类而不从一个部件推及整件", 82],
    427: ["chemistry.co2-visibility-limits","分清反应发生与出现可见沉淀", 83],
    443: ["chemistry.compare-two-common-alkalis-by-distinguishing-solubility-from-characteristic-reactions","从溶解情况和反应记录区分氢氧化钠与氢氧化钙", 84],
    444: ["chemistry.condiment-component-class","在调味品资料中按具体成分辨别有机物", 85],
    448: ["chemistry.daily-product-component","区分日用品名称和其中的酸碱盐成分", 86],
    455: ["chemistry.distinguish-a-physical-property-measurement-from-a-chemical-property-test","从测量是否涉及生成新物质区分物理性质和化学性质", 87],
    482: ["chemistry.hujiao-nine-upper-folio-109","追踪物态变化中不变的粒子", 88],
    497: ["chemistry.hujiao-nine-upper-folio-141","把二氧化碳的性质和环境议题分开", 89],
    498: ["chemistry.hujiao-nine-upper-folio-142","由干冰和气体判断状态变化", 90],
    511: ["chemistry.hujiao-nine-upper-folio-164","按二氧化碳的变化类型整理资料卡", 91],
    543: ["chemistry.hujiao-nine-upper-folio-33","从变化清单找物质身份不同的一项", 92],
    556: ["chemistry.hujiao-nine-upper-folio-61","区分纯水和天然水样", 93],
    573: ["chemistry.hujiao-nine-upper-folio-96","用两重条件核对氧化物", 94],
    575: ["chemistry.index-reaction-terms","从双语反应词条区分置换与中和的查阅位置", 95],
    586: ["chemistry.mark-an-unchecked-product-identity-as-missing-in-a-change-record","在前后物质记录中区分未核身份与未发现新物质", 96],
    590: ["chemistry.match-one-acid-and-many-uses","从用途表区分一种物质有多种用途和一种产品含多种物质", 97],
    597: ["chemistry.nutrition-organic-inorganic","在营养物质分类中分清有机类与无机类", 98],
    619: ["chemistry.route-a-metal-material-claim-to-the-right-section-of-a-concept-map","把材料、化学变化和资源问题归入概念图不同分支", 99],
    620: ["chemistry.salt-formula-vs-source","区分碳酸钙的化学式与含它的天然材料", 100],
    623: ["chemistry.select-a-material-theoretical-or-symbolic-model-for-a-chemistry-question","按问题选择实物模型、理论模型或符号模型", 101],
    626: ["chemistry.separate-a-color-reversal-from-a-complete-composition-reversal","把颜色恢复与全部物质恢复区分开", 102],
    634: ["chemistry.separate-composition-structure-and-change-questions","把化学研究问题分成组成、结构、性质和变化", 103],
    638: ["chemistry.separate-familiar-name-and-formula-card","从生活用语中的酸和碱回到具体成分", 104],
    644: ["chemistry.separate-nutrient-category-and-energy","用两种标准整理营养物质类别和供能作用", 105],
    647: ["chemistry.separate-the-observed-phenomenon-column-from-the-equation-column","用现象和符号两栏核查物质变化记录", 106],
    651: ["chemistry.test-what-conserved-total-mass-can-establish-about-new-substances","从相同总质量的记录判断有无生成新物质的证据", 107],
    653: ["chemistry.trace-energy-conversion-and-material-flows-in-cells-without-confusing-fuel-and-storage","沿输入与输出分辨电池、燃料电池和光伏的能量链", 108],
    659: ["chemistry.use-unchanged-identity-to-classify-an-irreversible-change-of-shape","用物质身份判断难以恢复原形的变化", 109],
    316: ["chemistry.beijing-nine-upper-bj-chapter","从科技应用资料中分离事实与解释", 110],
    320: ["chemistry.beijing-nine-upper-bj-emissions","区分酸雨来源与温室效应增强的证据", 111],
    341: ["chemistry.beijing-nine-upper-flame-versus-glow","判断明亮发光能否单独证明发生了燃烧", 112],
    343: ["chemistry.beijing-nine-upper-history-evidence","分开标注古籍线索和现代研究证据", 113],
    351: ["chemistry.beijing-nine-upper-sign-purpose","从标识的说明文字辨认信息类别", 114],
    370: ["chemistry.beijing9-lower-exception","用导电塑料修正绝对判断", 115],
    374: ["chemistry.beijing9-lower-hardness","检查硬度比较是否支持材料选择", 116],
    375: ["chemistry.beijing9-lower-history","古代金属资料里的实物和文献证据", 117],
    379: ["chemistry.beijing9-lower-industry","从章首工业场景提出可核实的化学问题", 118],
    384: ["chemistry.beijing9-lower-metal-record","区分金属样品的观察值与归纳结论", 119],
    389: ["chemistry.beijing9-lower-oxide-note","报告中把表面现象与解释分栏", 120],
    398: ["chemistry.beijing9-lower-record-grid","按两个对象追溯金属比较记录", 121],
    399: ["chemistry.beijing9-lower-record-history","把制盐历史中的记述与推算分开", 122],
    400: ["chemistry.beijing9-lower-resin-mark","读懂塑料标识与垃圾分类标识", 123],
    401: ["chemistry.beijing9-lower-role","由金属制品反推关键物理性质", 124],
    404: ["chemistry.beijing9-lower-seabed","按位置和组成整理海底矿产资料", 125],
    406: ["chemistry.beijing9-lower-steel-frame","从场馆图追问金属构件的选材依据", 126],
    407: ["chemistry.beijing9-lower-streams","区分废金属和电子废弃物的去向", 127],
    464: ["chemistry.distinguish-inward-moisture-and-carbon-dioxide","区分固体吸湿增重与空气中物质参与反应的增重", 128],
    466: ["chemistry.distinguish-oxidation-evidence-from-intensity-and-identify-one-product-check","从氧化产物和反应条件分辨氧化现象", 129],
    467: ["chemistry.distinguish-performance-and-material-label-in-bridge","用桥梁照片和材料记录分别回答造型与选材问题", 130],
    483: ["chemistry.hujiao-nine-upper-folio-11","由光纤用途倒推选材要求", 131],
    486: ["chemistry.hujiao-nine-upper-folio-114","区分火炬图片的直接证据和成分推断", 132],
    488: ["chemistry.hujiao-nine-upper-folio-120","阅读消防器材说明的适用范围", 133],
    491: ["chemistry.hujiao-nine-upper-folio-13","用透明材料检验唯一性说法", 134],
    515: ["chemistry.hujiao-nine-upper-folio-174","按导电性和延展性筛选金属用途", 135],
    517: ["chemistry.hujiao-nine-upper-folio-176","为金属活动性比较保留条件", 136],
    518: ["chemistry.hujiao-nine-upper-folio-177","区分古籍记述与现代成分判定", 137],
    521: ["chemistry.hujiao-nine-upper-folio-181","用钢材应用图匹配性能资料", 138],
    522: ["chemistry.hujiao-nine-upper-folio-182","检验关于钢材性能的绝对说法", 139],
    525: ["chemistry.hujiao-nine-upper-folio-188","将可回收金属与可直接复用物品分开", 140],
    526: ["chemistry.hujiao-nine-upper-folio-189","从多种金属性质记录挑选导线", 141],
    527: ["chemistry.hujiao-nine-upper-folio-19","识别需要化学变化才能表现的性质", 142],
    528: ["chemistry.hujiao-nine-upper-folio-190","将金属观察数据关联到原样品", 143],
    529: ["chemistry.hujiao-nine-upper-folio-193","为再生金属写可核查的去向说明", 144],
    537: ["chemistry.hujiao-nine-upper-folio-24","将铜绿观察变成可查证的问题", 145],
    538: ["chemistry.hujiao-nine-upper-folio-25","将铜绿变化的证据填入对应栏目", 146],
    541: ["chemistry.hujiao-nine-upper-folio-31","分栏整理铜的两类性质", 147],
    544: ["chemistry.hujiao-nine-upper-folio-34","让地方化学生产调查可追溯", 148],
    545: ["chemistry.hujiao-nine-upper-folio-35","从空气和水的用途辨别自然资源", 149],
    549: ["chemistry.hujiao-nine-upper-folio-46","比较明显发光和缓慢氧化", 150],
    555: ["chemistry.hujiao-nine-upper-folio-6","辨别实物与年代说明的依据", 151],
    567: ["chemistry.hujiao-nine-upper-folio-78","由氮气的性质连接适合的用途", 152],
    582: ["chemistry.lime-poem-evidence","区分《石灰吟》中的物质线索与诗人寄意", 153],
    588: ["chemistry.match-air-components-to-evidence-of-inertness-oxygen-support-and-industrial-use","用具体性质解释空气中的氮气和稀有气体为何有不同用途", 154],
    592: ["chemistry.metal-unit-evidence-map","按金属材料问题选查物性或腐蚀资料", 155],
    598: ["chemistry.order-metals-relative-to-hydrogen-using-comparable-acid-evidence","按可比的稀酸反应记录判断金属相对氢的位置", 156],
    607: ["chemistry.read-an-artifact-as-evidence-of-material-transformation","用器物和工艺资料分别说明材料与加工变化", 157],
    613: ["chemistry.read-the-different-claims-of-reuse-and-recycled-content-marks","同一件物品上分别读出重复使用与再生材料的不同信息", 158],
    617: ["chemistry.repair-an-all-metals-claim-with-one-documented-counterexample","用一个有依据的反例把“所有金属性质都相同”改准确", 159],
    627: ["chemistry.separate-a-fast-surface-change-from-longer-term-material-case-data","区分初期表面变化与较久后记录的表现", 160],
    628: ["chemistry.separate-a-marine-resource-category-from-where-its-evidence-was-recorded","按对象类型分资源，再按区位查证", 161],
    629: ["chemistry.separate-a-metal-products-appearance-from-the-property-used-in-one-part","区分制品看起来怎样和特定部件利用了什么性质", 162],
    642: ["chemistry.separate-metal-activity-predictions-from-recorded-verification","把金属活动性预测与验证记录分栏", 163],
    643: ["chemistry.separate-metal-property-evidence-in-a-comparable-test-matrix","给金属样品配对物理和化学性质的独立检验", 164],
    645: ["chemistry.separate-object-date-and-metal-identification","分开核对古代器物的年代和金属成分", 165],
    306: ["chemistry.acid-generalization-check","区分由同类物质提出的猜想和已支持的共性", 166],
    350: ["chemistry.beijing-nine-upper-shared-evidence","用共同预测和独有预测筛选候选物", 167],
    354: ["chemistry.beijing-nine-upper-water-questions","区别对一份水样和对水这种物质的提问", 168],
    358: ["chemistry.beijing9-lower-alternative","为气体变化保留替代解释", 169],
    365: ["chemistry.beijing9-lower-class-logic","在类别研究图里定位预测与证实", 170],
    369: ["chemistry.beijing9-lower-evidence-sets","从多份记录中筛选可比的证据", 171],
    377: ["chemistry.beijing9-lower-indicator-history","从指示剂发现史辨认观察与推广", 172],
    393: ["chemistry.beijing9-lower-physical-index","从碱的物性表选择恰当栏目", 173],
    414: ["chemistry.cabbage-colour-claim","分开记录指示剂颜色和酸碱性判断", 174],
    417: ["chemistry.check-a-chemical-experiment-with-a-blank-and-a-known-reference","用空白样和已知对照核对定性化学检测", 175],
    418: ["chemistry.check-carbon-dioxide-collection-and-property-records-with-position-and-comparison-controls","用分点取样和独立性质对照核验二氧化碳实验记录", 176],
    419: ["chemistry.choose-an-observation-that-could-separate-two-explanations-of-the-same-event","先写两种解释各自会出现什么，再选能区分它们的现成记录", 177],
    428: ["chemistry.compare-carbon-dioxide-generation-evidence-by-source-gas-identity-and-conversion-boundary","用反应物来源、气体鉴别和系统边界评价二氧化碳制取记录", 178],
    450: ["chemistry.design-a-soil-acidity-and-growth-comparison-with-replicates-and-nutrient-controls","用重复取样与受控植株记录核验土壤酸碱性对生长的影响", 179],
    456: ["chemistry.distinguish-a-reagent-label-from-an-observed-appearance","用标签编号保持药品与记录行一一对应", 180],
    458: ["chemistry.distinguish-a-surface-rust-clue-from-a-final-corrosion-conclusion","把表面斑迹的初看线索与复核结论区分开", 181],
    461: ["chemistry.distinguish-an-experimental-result-from-a-claim-outside-the-tested-range","用重复和条件范围限制化学探究结论", 182],
    462: ["chemistry.distinguish-apparatus-cleanliness-from-substance-purity","用玻璃表面水膜判断清洁记录的限度", 183],
    471: ["chemistry.distinguish-water-hardness-from-clarity-and-test-a-treatment-against-the-right-indicator","从给定检测区分水的硬度与浑浊并检验处理效果", 184],
    480: ["chemistry.hujiao-nine-upper-folio-1","识别能用成分证据回答的问题", 185],
    484: ["chemistry.hujiao-nine-upper-folio-112","保留反应叙述里的限定词", 186],
    485: ["chemistry.hujiao-nine-upper-folio-113","从已有对照记录检查变量数目", 187],
    493: ["chemistry.hujiao-nine-upper-folio-134","审查条件探究的资料配对", 188],
    494: ["chemistry.hujiao-nine-upper-folio-135","核实探究表里的证据缺项", 189],
    496: ["chemistry.hujiao-nine-upper-folio-14","将物质问题按研究角度归类", 190],
    503: ["chemistry.hujiao-nine-upper-folio-150","根据观察记录筛查不可比案例", 191],
    504: ["chemistry.hujiao-nine-upper-folio-151","区分气体图中的位置标注和判断结论", 192],
    505: ["chemistry.hujiao-nine-upper-folio-152","把气体研究报告按问题分栏", 193],
    508: ["chemistry.hujiao-nine-upper-folio-160","按样品号追溯生成物资料", 194],
    509: ["chemistry.hujiao-nine-upper-folio-161","区分性质观察与气体比较的结论", 195],
    512: ["chemistry.hujiao-nine-upper-folio-165","识别植物气泡记录的证据边界", 196],
    547: ["chemistry.hujiao-nine-upper-folio-4","对照不同位置的显色记录", 197],
    553: ["chemistry.hujiao-nine-upper-folio-57","核对反应快慢资料的可比条件", 198],
    557: ["chemistry.hujiao-nine-upper-folio-64","辨明吸附改善的具体指标", 199],
    558: ["chemistry.hujiao-nine-upper-folio-65","从等量水样记录比较硬度线索", 200],
    561: ["chemistry.hujiao-nine-upper-folio-69","按污染物类型评价净化目标", 201],
    563: ["chemistry.hujiao-nine-upper-folio-70","把氧气资料表的样品和现象对应起来", 202],
    564: ["chemistry.hujiao-nine-upper-folio-71","识别观察表的空栏与明确否定", 203],
    566: ["chemistry.hujiao-nine-upper-folio-76","公平比较两份净水模型资料", 204],
    581: ["chemistry.keep-viewing-colour-changes-separate-from-sample-changes-in-image-records","用同一观察条件区分画面颜色变化和样品颜色变化", 205],
    583: ["chemistry.limit-a-water-quality-summary-to-the-independently-recorded-indicators","水质记录各有指标，只报告各自支持的变化", 206],
    589: ["chemistry.match-each-question-in-a-chemical-summary-to-the-record-that-can-answer-it","为整理报告的每个问题配对对应类型的证据", 207],
    594: ["chemistry.narrow-a-stated-substance-candidate-set-with-discriminating-physical-properties","在给定候选范围内用物性差异缩小判断", 208],
    596: ["chemistry.nutrient-role-scope","把养分的主要作用与唯一原因分开", 209],
    603: ["chemistry.protect-sample-identity-with-labelled-aliquots-and-clean-tools","用样品标识、分样和空白防止实验交叉污染", 210],
    605: ["chemistry.reaction-evidence-differentiate","通过独立证据区分冒泡和生成新物质", 211],
    622: ["chemistry.salt-property-nondiagnostic","用共同溶解性检查一个鉴别判断", 212],
    632: ["chemistry.separate-an-observation-line-from-a-product-identity-in-a-metal-record","把现象记录与产物身份鉴定分成两列", 213],
    648: ["chemistry.soil-structure-evidence","用土壤资料区分板结和酸化", 214],
    658: ["chemistry.use-public-safety-evidence-and-respect-the-scope-of-food-and-medicine-labels","用标签与来源核对食品和药品资料的适用范围", 215],
    660: ["chemistry.verify-collected-oxygen-by-a-reference-observation-and-a-sampling-control","用参考样和取样位置核对氧气检验记录", 216],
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
  const choice=(i,k,s,x,y,w=115)=>tap(i,1-k,tag(x,y,s,w,navy,paper)+l(x+(k?0:-14),y+11,x+(k?14:0),y+11,gold,2));
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'force901-'+id,prompt,controls,'核对原理',raw=>{
      const values=controls.map((a,j)=>+(raw[j]??a.start).toFixed(6));
      return draw(...values);
    });

  }



  // Angles use degrees.
  const rad=v=>v*Math.PI/180,sin=v=>Math.sin(rad(v)),cos=v=>Math.cos(rad(v));
  const graph=(x,y,w,h,cols=8)=>b(x,y-h,w,h*2,paper,7)+r(cols-1,j=>l(x+(j+1)*w/cols,y-h,x+(j+1)*w/cols,y+h,pale,1.2))+
    r(3,j=>l(x,y+(j-1)*h/2,x+w,y+(j-1)*h/2,j===1?muted:pale,1.4));
  const trace=(x,y,w,s,c=jade,n=64,width=2)=>p(ary(n+1,j=>(j?'L':'M')+(x+w*j/n).toFixed(2)+' '+(y-s(j/n)).toFixed(2)).join(''),'none',c,width);
  const wheel=(x,y,a,s=1)=>at(x,y,d(0,0,21,navy)+d(0,0,15,ice,slate,2)+r(6,j=>at(0,0,l(0,0,14,0,j?slate:orange,3),1,60*j))+d(0,0,4,blue),s,a);
  const scaleX=(x,y,w,lo,hi,n,c=slate)=>l(x,y,x+w,y,c,1.5)+r(n+1,j=>l(x+j*w/n,y-3,x+j*w/n,y+4,c,1.4)+text(x+j*w/n,y+18,fmt(lo+j*(hi-lo)/n,3),43,c,12));
  const cloud=(x,y,s=1)=>at(x,y,d(-21,0,14,paper)+e(0,-5,24,20,paper)+d(23,0,14,paper)+e(3,6,24,11,paper),s);
  const labels=(i,n=0)=>presets[routes[i][2]][n].labels;
  const orig=(i,n=0)=>presets[routes[i][2]][n];
  const pairRails=(a,bv,ia=0,ib=1)=>rail(ia,...a,177,24,133)+rail(ib,...bv,177,205,131);
  const arcDots=(x,y,R,a,b0,c=teal,w=2)=>poly(ary(37,j=>[x+R*cos(a+(b0-a)*j/36),y+R*sin(a+(b0-a)*j/36)]),c,w);

  // Scale readings use nominal instrument units, independent of screen size.
  const span=(i,x,j=0)=>[x,orig(i,j).min,orig(i,j).max];
  const twin=(i,a,z)=>pairRails(span(i,a),span(i,z,1));
  const dash=(x,y,u,v,c=slate)=>l(x,y,u,v,c,1.5,'4 4');
  const coil=(x,y,w,h=13)=>poly([[x,y],...ary(19,j=>[x+(j+1)*w/20,y+(j%2?h:-h)]),[x+w,y]],slate,2.5);
  const block=(x,y,w=42,h=35,c=sand)=>at(x,y,b(-w/2,-h/2,w,h,c,4,ochre,1.5)+l(4-w/2,4-h/2,w/2-4,h/2-4,tan,2)+l(w/2-4,4-h/2,4-w/2,h/2-4,tan,2));
  const beaker=(x,y,w,h,z,c=sea)=>at(x,y,b(0,h-z,w,z,c,2)+e(w/2,h-z,w/2,Math.min(3,z*.45),sky,blue,1)+p('M0 0V'+h+'H'+w+'V0','none',navy,2)+
    r(11,j=>l(w-(j%5?6:11),j*h/10,w,j*h/10,slate,1.5))+l(5,7,5,h-7,paper,2));
  const label=(i,k,j=0)=>labels(i,j)[k];
  const skyBoard=()=>frame('#122d47')+r(35,j=>d(6+173*j%345,5+227*j*j%189,j%3?.7:1.1,pale));
  const lit=(x,y,on,mode=0,q=1)=>at(x,y,
    (on?d(0,0,25,'#ffdd654f')+r(8,j=>at(0,0,l(18,0,23,0,tan,2),1,j*45)):'')+
    (mode===2?d(0,0,14,on?sand:paper,navy,2)+text(0,5,'M'):mode===1?
    d(0,0,13,on?gold:paper,navy,2)+l(-9,-9,9,9,navy,2)+l(-9,9,9,-9,navy,2):
    d(0,-4,13,on?lemon:paper,ochre,2)+p('M-6 11L-4 -5L0 0L4 -5L6 11','none',on?orange:slate,2)+b(-8,8,16,9,navy)),q);
  const gauge=(x,y,u,q=1,c=teal)=>at(x,y,arcDots(0,0,43,-165,-15,muted,9)+arcDots(0,0,43,-165,-165+150*u,c,8)+
    r(11,j=>at(0,0,l(31,0,39,0,slate,1.6),1,-165+j*15))+at(0,0,arrow(0,0,44,0,blood,2),1,-165+150*u)+d(0,0,6,navy),q);
  const trackR=(i,j,v,y=177,x=21,w=318)=>rail(j,...span(i,v,j),y,x,w);
  const meters=(xs,y=16)=>by(xs,([s,v,c],j)=>panel(8+j*348/xs.length,y,344/xs.length,s,v,c||navy));
  // Illustrative classroom records, independent scales and editable comparison windows.
  const name=(i,j,k)=>label(i,k,j),select=(i,j,k,y=176,x=7,w=346)=>tabs(j,k,labels(i,j),y,x,w);
  const hint=(s,y=21,c=navy)=>text(180,y,s,341,c,15);
  const delta=(x,u='')=>x===0?'相同':(x<0?'少 ':'多 ')+fmt(Math.abs(x),2)+u;
  const tank=(x,y,w,h,f,c=teal)=>b(x,y,w,h,paper,8,slate,1.4)+
    (f>0?bar(x+2,y+2+(h-4)*(1-f),w-4,(h-4)*f,c):'')+r(11,j=>l(x+1,y+2+(h-4)*j/10,x+(j%5?7:14),y+2+(h-4)*j/10,navy,1.3))+
    l(x+w-6,y+8,x+w-6,y+h-8,'#ffffffbb',3);
  const tiles=(x,y,num,cols,w,h,c,g=1)=>r(num,j=>b(x+j%cols*w,y+Math.floor(j/cols)*h,w-g,h-g,c,2));
  const rows2=(a,z,hi,u,j,e=0,lo=0)=>by([a,z],([s,n,c],m)=>{
    const y=49+57*m,x=57,v=n*228/hi;
    return text(29,y+5,s,50)+b(x,y-10,228,20,paper,4)+bar(x,y-10,v,20,c||[blue,jade][m])+
      r(9,k=>l(x+22.8*(k+1),y-9,x+22.8*(k+1),y+9,'#ffffff88',1))+
      text(324,y+5,fmt(n,2)+u,65,navy)+((m===1&&j!==undefined)?grip(x+v,y,j,228/hi*(e||1)):'');
  });
  const drop=(x,y,q=1,c=blue)=>at(x,y,p('M0 -15C-5 -6 -12 0 -10 6C-7 17 8 17 10 6Q12 0 0 -15Z',c)+d(-4,4,3,paper),q);
  const pv=(x,y,n)=>r(n,j=>at(x+37*(j%4),y+29*Math.floor(j/4),b(0,0,35,27,navy,3)+tiles(2,2,6,3,10.7,12,sea)));
  const shore=(y=95)=>frame(ice)+p('M0 '+y+'q65 -19 142 0t218 0V200H0Z',sea)+r(7,j=>p('M'+(27+j*47)+' '+(y+15+j%3*10)+'q9 5 19 0','none',ice,1.5));
  const clock=(x,y,h,q=.8)=>at(x,y,d(0,0,26,paper,navy,2)+r(12,j=>at(0,0,l(0,-23,0,-19,slate,1.6),1,j*30))+arrow(0,0,0,-18,jade,2)+at(0,0,arrow(0,0,0,-14,blood,3),1,h*30)+d(0,0,2,navy),q);
  const people=(x,y,n,c=jade)=>r(n,j=>at(x+j*26,y,d(0,-9,5,c)+b(-8,-2,16,12,c,5)+l(-4,6,-4,18,c,5)+l(4,6,4,18,c,5)));
  const phStrip=(v,min=0,max=14,j=0,y=95)=>r(15,k=>b(15+22*k,y,22,24,['#ad3043','#cf5049','#e76b48','#eb8930','#ecab32','#d8ba35','#9eb03f','#509748','#319778','#108795','#3982a7','#416fa8','#574f91','#753f7b','#903874'][k],1)+text(26+22*k,y+42,k,22,ink,12))+
    l(26+22*v,y-10,26+22*v,y+24,navy,3)+grip(26+22*v,y-11,j,22);
  const entry=(i,title,guide,extra,view)=>add(i,title,guide+' 图中数据仅作课堂示例。',extra,view);

  entry(317,'纸杯领用簿','一格五只。拖两周总量，切换口径，再改变原有周用量。',[R('原每周',20,100,80,'个',5)],(v,k,o)=>{
    const a=v/(k+1);
    return [frame()+hint('同一班级 · 对照单位为一周')+by([o,a],(n,j)=>text(40,60+52*j,j?(k?'折周':'两周'):'原每周',77)+
      tiles(86,38+52*j,n/5,18,12,17,j?jade:blue,2)+text(329,60+52*j,n,48))+
      rail(2,o,20,100,148,25,115)+trackR(317,0,v,148,184,148)+select(317,1,k),
      '原每周 '+o+' 个。新两周 '+v+' 个。'+(k?'每周 '+a+' 个，与原每周相比，'+delta(a-o,' 个')+'。':'两周合计不能直接和一周比较。'),'同人数、同周数，再读领用差。'];
  });
  entry(327,'接通发电与替代台账','拖数量、拟替代电量，点凭证接通记录。每块本期发电 3 kWh。',[],(n,v,k,h)=>{
    const m=3*n,q=k===2&&v<=m,u=k===0?'未附':m+' kWh';
    return [frame()+d(50,56,39,sand)+pv(12,28,n)+text(85,112,n+' 块 · 表 '+u,155)+
      arrow(166,60,201,60,k?jade:muted)+tank(206,18,44,84,v/24,q?jade:orange)+dash(201,100-3.5*m,258,100-3.5*m,blood)+
      choice(3,h,h?'× 0.4':'缺因子',303,34,86)+text(304,80,q&&h?fmt(v*.4)+' kg':v+' kWh',90)+
      (h?arrow(257,61,283,49,ochre):'')+select(327,2,k,141)+twin(327,n,v),
      n+' 块，拟替代 '+v+' kWh，电表 '+u+'。'+(!k?'先找电表。':k===1?'缺替代凭证。':v>m?'超过本期发电量，核对边界。':h?'按假设减少 '+fmt(v*.4)+' kg。':'替代量已核，缺排放因子。'),
      '面板数量、发电量、实际替代、净减排各需对应资料。当前'+name(327,3,h)+'。'];
  });
  entry(332,'展牌 · 采购账与环境账','点击一栏，再拖乙的圆点。短线是甲在本栏的值。',[],(v,w,e,k)=>{
    const xs=[v,w,e],vs=[60,10,5],u=['元',' L',' kg'],max=[100,20,10];
    return [frame()+hint('同批展牌 · 甲短线 / 乙圆点')+by(xs,(n,j)=>{
      const y=54+j*53,z=194/max[j];
      return tap(3,j,b(6,y-21,348,42,k===j?paper:pale,10)+text(47,y+5,labels(332,3)[j],78)+l(91,y,285,y,muted,4)+l(91,y,91+z*n,y,[blue,jade,ochre][j],10)+l(91+z*vs[j],y-17,91+z*vs[j],y+17,blood,3)+text(323,y+5,n+u[j],56))+
        (k===j?d(13,y,4,navy):'')+grip(91+z*n,y,j,z);
    }),v+' 元，'+w+' L，'+e+' kg。乙的'+name(332,3,k)+'与甲相比，'+delta(xs[k]-vs[k],u[k])+'。','采购费低与排放少须分别核对。元、升和千克不能相加。'];
  });

  entry(337,'一分钟能装多少水','点时间窗并拖流量。两罐按同样持续时间、同一体积标尺积水，单位 mL。',[R('持续',10,60,30,'秒',5)],(a,k,n)=>{
    const m=k?600:800;
    return [frame()+by([a,m],(v,j)=>tank(26+j*221,25,87,100,v*n/72000,j?teal:sea)+text(69+221*j,146,fmt(v*n/60,1)+' mL',123))+
      clock(180,46,n/5)+text(180,84,n+' 秒',76)+select(337,1,k,119,116,128)+rail(0,a,300,1200,175,22,145)+rail(2,n,10,60,175,200,136),
      '甲 '+a+' mL/min ＝ '+fmt(.06*a)+' L/h。乙 '+m+' mL/min。甲每小时'+delta(.06*(a-m),' L')+'。','同为 '+n+' 秒，甲与乙相比，'+delta((a-m)*n/60,' mL')+'。每小时有 60 分钟。'];
  });
  entry(376,'海水监测与珊瑚记录','拖探头选第二次 pH。点击海底查看同月是否有独立的生长记录。',[R('记录长度增量',0,6,2,'mm')],(v,k,n)=>{
    const x=28+380*(v-7.6);
    return [shore(77)+text(180,20,'pH 7.6 — 8.4 · 竖线 8.2')+l(256,26,256,69,berry,2)+l(27,45,333,45,slate,2)+
      l(x,45,x,107,navy,3)+grip(x,45,0,380)+pin(x,103,fmt(v))+
      tap(1,1-k,r(5,j=>at(58+j*32,160,p('M0 0V-'+(25+n*3*k)+'m0 17l-11 -13m11 7l10 -10','none',k?sand:muted,5),1,(j-2)*10))+
      tag(267,143,k?'增 '+n+' mm':'本月缺测',122))+rail(2,n,0,6,180), '海水 pH 8.2 → '+v+'，差 '+mag(v-8.2)+'，仍偏碱。'+(k?'另有生长 '+n+' mm 的实测记录。':'缺测不能作零，也不能从 pH 推出生长。'),
      '待核读的 '+n+' mm 仅在找到同月记录后才计入。两个指标的因果关系还需另证。'];
  });
  entry(394,'目标线与河道复测','拖时点和拟读数。点河道换点，切换附件检查何时能评价目标。',[],(n,v,h,k)=>{
    const ok=n===3&&k,mark=h?266:102;
    return [shore()+tabs(0,n-1,['设计','施工','复测'],24,10,340,1)+p('M0 51Q100 91 360 63V126Q140 150 0 109Z',blue)+
      arrow(9,83,55,87,paper)+tap(2,1-h,pin(102,85,'甲')+pin(266,85,'乙')+target(mark,85,20))+
      text(101,56,'初始 8',82)+choice(3,k,k?'检测单':'规划书',181,112,98)+text(291,55,ok?'复测 '+v:'待查',103)+
      l(24,148,336,148,paper,12)+l(24,148,24+v*31.2,148,jade,12)+l(149,134,149,160,blood,3)+twin(394,n,v),
      name(394,3,k)+'，阶段 '+n+'，拟复测 '+v+' mg/L，'+name(394,2,h)+'。'+(!ok?'缺复测凭据。':h?'异地不能直接比较。':v<=4?'本次达到不高于 4 的目标。':'尚高于 4 mg/L。'),'初始 8、计划 4、实测值分别登记。'];
  });
  entry(409,'一条 pH 能检验哪些主张','拖探头读常温酸碱性，再点击另一项指标，尝试调出独立检测单。',[C('独立检测',['未测','有浓度记录'])],(v,k,h)=>{
    const a=v<7?'酸性':v===7?'中性':'碱性';
    return [frame()+meters([['常温 pH',fmt(v)+' '+a],['另一项浓度',h?'6 mg/L':'未测'] ],8)+
      tap(2,1-h,h?tiles(225,35,6,3,6,6,teal):dash(226,43,238,43))+phStrip(v)+select(409,1,k),
      '常温 pH '+v+'，呈'+a+'。'+(k?(h?'独立项目 6 mg/L。':'缺污染物浓度检测。'):'可回答酸碱性。'),'pH 不能直接给出污染物种类与含量。'+(h?'所附浓度只属另一项目。':'本例未附浓度。')];
  });
  entry(429,'两台仪表可以直接比高度吗','拖两指针、切克数刻度，读出等高时都有哪些数据可能。',[],(a,z,k,h)=>[
    frame()+by([a,z],(n,j)=>{
      const m=j?(k?4:2):20,x=24+177*j,c=j?orange:teal;
      return tap(3,1-h,gauge(x+68,110,n/(m*5),1.39,c)+text(x+67,26,h?(j?'排放 / g':'能量 / kJ'):'未标量',149)+
        text(x+69,133,h?'满量程 '+m*5:'?',145)+(h?d(x+8,28,4,c):''));
    })+select(429,2,k,177,159,113)+trackR(429,0,a,177,21,114)+trackR(429,1,z,151,214,115),
    '能量 '+a+' kJ、排放 '+z+' g，排放每格 '+(k?4:2)+' g。'+(h?'右表 '+fmt(z/(k?4:2))+' 格。':'未标单位，不可按图推算量。'),'左表每格 20 kJ。指针角度相同也只表示满量程的比例相同。']);
  entry(430,'山上的积雪能全部计入月供水吗','拖月供需格数。点雪山换供给口径，点页脚对齐地点与月份。每格万立方米。',[],(a,z,k,h)=>[
    shore(110)+tap(3,1-h,p('M0 124L83 17L157 124Z',h?slate:jade)+p('M47 64L83 17L115 65L86 53L69 66Z',paper)+tag(82,93,'积雪 16 格',116))+
    (h?arrow(139,81,178,81):target(82,40,15))+by([a,z],(v,j)=>tiles(174,40+58*j,v,10,16,25,j?ochre:blue,2)+text(251,32+58*j,(j?'用量 ':'可供 ')+v))+
    select(430,2,k,141)+twin(430,a,z),'月供 '+a+'、用 '+z+'。'+name(430,2,k)+'。'+(!h?'积雪存量不能直接当月供给。':k?'先对齐时空。':'供水与用量相比，'+delta(a-z,' 格')+'。'),'只在同地同月比较可供水和当月用水。']);
  entry(431,'相同服务的需求与排放','拖服务份数，点选案例。横带对比两种方案，同一案例共用一个标尺。',[R('第一方案每份修正',0,10,0,'%')],(n,k,rise)=>{
    const u=['克','克','千克',' MJ'][k],m=[6,250,8,40][k],a=m*n*(1+rise/100),z=[5*n,600+50*n,5*n,32*n][k];
    return [frame()+hint(name(431,1,k)+' × '+n+' · 甲调整 '+rise+'%')+rows2(['甲',a],['乙',z],6.6*m,u)+
      tiles(103,71,n,6,25,10,ochre,3)+select(431,1,k,142)+rail(0,n,1,6,178,23,138)+rail(2,rise,0,10,178,201,137),
      '甲 '+fmt(a,2)+u+'，乙 '+z+u+'，乙'+delta(z-a,u)+'。'+(k===1?'乙含首次 600 克。':k===0?'甲燃料 '+2*n+' 份、乙 '+n+' 份。':''),
      ['供热 '+40*n,'饮水 '+10*n+' 次','供热 '+100*n,'同等供暖'][k]+'，甲每份由 '+m+' 增 '+rise+'%。调整为零时读原记录。'];
  });
  entry(432,'把两层薄膜放在同一标尺','拖薄膜厚度，再切乙。竖向放大厚度的相对差，虚线对准两层。',[R('显示倍率',1,3,2,'倍')],(v,k,q)=>{
    const a=Math.round(v*1000),z=[60,80,90,120,240][k];
    return [frame()+hint(v+' μm 对 '+z+' nm · '+q+' 倍')+by([a,z],(n,j)=>b(23+169*j,124-n*q/9,145,n*q/9,j?teal:blue,1)+
      text(95+169*j,148,n+' nm',157))+dash(14,124-z*q/9,348,124-z*q/9,berry)+l(21,124,339,124,slate,3)+
      tabs(1,k,[60,80,90,120,240],175,147,209)+trackR(432,0,v,175,22,100),
      v+' μm ＝ '+a+' nm。相差 '+Math.abs(a-z)+' nm。'+(a===z?'此时等厚。':'仍有厚度差。'),'1 μm＝1000 nm。显示 '+q+' 倍不改变厚度比。'];
  });
  entry(436,'哪一段真的再用了','拖本月再用量，蓝段表示实际再用。点击切换到独立地区记录，比收集量和再用量。',[C('标尺',['同质量','按比例'])],(v,k,h)=>{
    const a=k?[80,60]:[120,60],z=k?[40,48]:[0,v];
    return [frame()+by(a,(n,j)=>{
      const w=h?238:n*1.98,x=81,y=44+j*64;
      return text(40,y+2,k?(j?'乙区':'甲区'):(j?'收集':'库存'),74)+b(x,y-16,w,23,sand)+bar(x,y-16,w*z[j]/n,23,blue)+
        text(195,y+29,!k&&!j?'原存 120 千克':z[j]+' / '+n+' kg · '+fmt(100*z[j]/n,1)+'%',247);
    })+select(436,1,k,171,7,148)+trackR(436,0,v,171,183,145)+choice(2,h,h?'比例':'质量',305,15,79),
      '本月 '+v+' / 60，尚余 '+(60-v)+' kg。'+(k?'另图乙区实际多用 8 kg，低收集量也可能高再用。':'原存 120 千克，不能计作已再用。'),'当前'+(h?'按比例定长，比较再用率。':'同质量同长度，读再用量。')];
  });
  entry(437,'屋顶阵列与电表','拖乙的阵列面积和电量。点电表与时窗，再比较每平方米产出。',[],(n,v,k,h)=>[
    frame()+d(43,35,28,sand)+pv(14,43,4)+pv(194,43,n)+
    text(88,21,'甲 · 4 m²',140)+text(267,21,'乙 · '+n+' m²',145)+
    tap(3,1-h,by([8,v],(z,j)=>tag(87+178*j,121,h?z+' kWh':'未见表',141)+(h?bar(25+178*j,133,z*6.2,4,orange):'')))+
    select(437,2,k,151)+twin(437,n,v),'乙 '+n+' m²，拟读 '+v+' kWh，'+name(437,2,k)+'。'+(!h?'布置图看不出发电量。':k?'先统一时段。':'甲 2，乙 '+fmt(v/n,2)+' kWh/m²。'),'同月同面积记录可以比较单位面积产出。效率还需要受光信息。']);
  entry(438,'跨年对齐双游标','拖月份，点对照方案。曲线为虚构指数，先核对指标身份。',[R('二年修正',-8,8,0,'')],(v,k,diff)=>{
    const z=(v-1+(k===1?6:0))%12,a=[71,65,59,53,47,41,39,44,50,56,63,69],g=a.map((n,j)=>n-9-j%4+diff),x=j=>27+27.7*j;
    return [frame()+hint('甲年 '+v+' 月 · 乙年 '+(z+1)+' 月 · '+name(438,1,k))+graph(20,79,316,43,11)+
      by([a,g],(arr,j)=>{
        const u=j?z:v-1,pt=arr.map((n,i)=>[x(i),153-n*1.5]);
        return poly(pt,j?jade:blue,2.5)+dash(x(u),35,x(u),124)+spot(...pt[u],j?jade:blue);
      })+grip(x(v-1),123,0,27.7)+select(438,1,k,149)+rail(2,diff,-8,8,180),
      '甲年 '+a[v-1]+'，乙年 '+g[z]+'（修正 '+mag(diff)+'）。'+(k?'月份或项目不一致。':'同月差 '+mag(g[z]-a[v-1])+'。'),'对齐站点与月份能减少时段干扰。解释原因仍需独立记录。'];
  });
  entry(449,'从人口条带到总水量','每人形为一千人。拖人口，点乙区遮住人数，观察哪些量仍能算。',[R('乙人均水量',10,60,30,'m³',5)],(n,k,q)=>{
    const v=q*n/10;
    return [frame()+by([3,n],(z,j)=>{
      const y=40+78*j;
      return text(61,y,(j?'乙 ':'甲 ')+(j?q:40)+' m³/人',115)+
        (k&&j?tag(184,y,'人数待查',110):people(130,y,z,j?jade:blue)+bar(26,y+25,(j?v:12)*5.9,10,j?jade:blue));
    })+choice(1,k,k?'找回':'遮住',292,94,95)+rail(0,n,1,8,177,23,132)+rail(2,q,10,60,177,204,130),
      '乙人均 '+q+' m³。'+(k?'人口缺失，无法算总量。':n+' 千人共 '+v+' 万 m³，与甲相比，'+delta(v-12,' 万 m³')+'。'),'甲为 3 千人 × 40 m³＝12 万 m³。同一个时期再比总量。'];
  });
  entry(469,'返回料经过哪条边界','拖两股物流，点虚线切换边界，按箭头方向核算流入。',[R('厂外投入',4,15,10,'份')],(v,k,n)=>{
    const h=v>0?poly([[277,62],[277,31],[150,31],[150,63]],teal,v)+arrow(150,45,150,65,teal):'';
    return [frame()+tap(1,1-k,b(96,10,k?240:104,136,'#ffffffad',10,ochre,2)+h+tag(150,84,'甲室',83)+tag(277,84,'乙室',83))+
      text(47,62,'厂外 '+n)+arrow(16,86,101,86,blue,n*.7)+arrow(193,86,229,86,slate,4)+text(214,56,'回 '+v,60)+
      text(k?179:149,132,k?'整厂边界':'甲室边界')+rail(0,v,0,8,177,21,135)+rail(2,n,4,15,177,203,134),
      '厂外 '+n+'，返回 '+v+'。'+(k?'整厂只新进 '+n+' 份。':'甲室共收到 '+(n+v)+' 份。'),'追踪同一份料。内部返回只跨过甲室边界。'];
  });
  entry(470,'少用、再用与回收','上面比较计划与实际，下面是用后的去向。点架子查看交接对象。',[R('计划量',100,400,300,'只',20)],(v,k,n)=>[
    frame()+hint('计划 '+n+' · 实际 80')+bar(20,37,n*.8,24,muted)+bar(20,37,64,24,teal)+dash(84,62,84,107)+
    bar(20,87,64,15,paper)+bar(20,87,.8*v,15,ochre)+text(58,128,'回收 '+v,100)+
    tap(1,1-k,block(171,106,52,42)+arrow(202,106,235,k?135:85)+tag(291,85,'转给他班',103)+tag(291,135,'材料回收',103))+
    rail(0,v,0,80,177,22,140)+rail(2,n,100,400,177,200,135),
    '少用 '+(n-80)+' 只。已用后回收 '+v+' 只。'+(k?'报废架拆解回收。':'完好架直接再用。'),'回收的是用过的部分，不能计入源头少用。']);
  entry(478,'河湾外来输入与水中读数','拖时期，点地点和氮磷记录。两栏独立变化。',[],(n,p,k,h)=>{
    const a=(p?[1,2,3]:[5,9,8])[n-1],o=(k?[7,5,6]:[7,6,4])[n-1],x=k?279:136;
    return [shore(77)+tap(1,1-p,tag(78,23,(p?'磷 ':'氮 ')+a+' kg',125)+tiles(24,46,a,9,11,12,ochre))+
      tap(2,1-k,tag(254,23,'溶解氧 '+o+' mg/L',159)+l(252,37,x,92,slate,2)+pin(x,104,k?'乙':'甲')+
      r(o,j=>d(x+19+j%3*12,96+9*Math.floor(j/3),3.5,'none',paper,1.5)))+
      (h!==1?arrow(70,62,103,106,ochre,5):'')+(h?target(x,104):'')+select(478,3,h,143)+trackR(478,0,n),
      '第 '+n+' 期，'+(p?'磷':'氮')+'输入 '+a+' kg，溶解氧 '+o+' mg/L。'+(k?'异地。':'同地。')+'查看'+name(478,3,h)+'。','输入质量与水中浓度不能直接相减。同步变化不能证明唯一成因。'];
  });
  entry(510,'节省的纸张逐周叠加','拖周数和改进后的周用纸量，检查累计差。每栏一周。',[R('改进后每周',240,400,290,'张',10)],(n,k,m)=>[
    frame()+text(112,24,'每周 '+m+' 张 · 原 360 张',209)+r(n,j=>bar(22+40*j,146-m*.25,31,m*.25,sea)+bar(22+40*j,146-Math.max(m,360)*.25,31,Math.abs(m-360)*.25,m>360?blood:tan)+text(37+40*j,161,j+1))+
    dash(16,56,342,56,blood)+choice(1,k,k?'看节省':'前后对照',280,30,111)+rail(0,n,1,8,180,22,138)+rail(2,m,240,400,180,206,130),
    n+' 周，'+(k?'节省 '+fmt((360-m)*n)+' 张。':'原 '+360*n+' 张，现 '+m*n+' 张。'),'同样人数下，节省为每周差 '+fmt(360-m)+' 乘 '+n+'，负值表示多用。']);
  entry(536,'十份原料的去向','拖分流点，点两路加工记录，区分加工与使用阶段。',[],(n,v,k)=>[
    frame()+tiles(26,19,10,10,31,28,sand,3)+tiles(26,19,n,10,31,28,teal,3)+grip(25+31*n,47,0,31)+
    by([n,10-n],(z,j)=>arrow(90+174*j,61,90+174*j,84,j?ochre:jade,2+z*.48)+tag(90+174*j,102,(j?'燃料 ':'材料 ')+z+' 份',135)+
      bar(19+174*j,122,z*k*2.4,15,teal)+bar(19+174*j+z*k*2.4,122,z*j*v*2.4,15,tan))+
    select(536,2,k,171,8,205)+trackR(536,1,v,171,230,106),
    n+' 份材料、'+(10-n)+' 份燃料，使用指数 '+(10-n)+' × '+v+' = '+(10-n)*v+'，合计 '+((10-n)*v+10*k)+'。',k?'每份加工另计 1，合计加 10。两路提供的服务不同。':'尚未计加工，两路不可据此直接评优。']);

  entry(559,'比较每百件用水','点两组产出记录。横拖分母开关，切换总量和每百件。另调新工艺用水。',[R('新工艺用水',6,24,15,'吨')],(v,k,n)=>{
    const a=v?(k?7:14):6,z=v?n/(k?3:1):4;
    return [frame()+rows2([v?'旧':'甲',a],[v?'新':'乙',z],24,'吨')+tiles(56,67,v?2:1,3,32,10,teal)+tiles(56,124,v?3:1,3,32,10,teal)+
      hint((k?'每百件':'用水总量')+' · 小块代表百件')+select(559,0,v,169,2,161)+rail(1,k,0,1,169,181,54)+rail(2,n,6,24,169,263,78),
      (k?'每百件':'总量')+'为 '+a+'、'+fmt(z,2)+' 吨。后者'+delta(z-a,' 吨')+'。','新工艺拟用 '+n+' 吨，产出三百件。分母不同时不能只比总量。'];
  });
  entry(560,'沿河两处复测','竖拖末次读数，点断面位置。初次读数固定在甲。',[R('初次',12,30,24,'mg/L')],(v,k,n)=>[
    shore(67)+arrow(137,71,206,71,navy)+by([n,v],(z,j)=>{
      const x=j?(k?280:168):76;
      return tank(x-29,35,58,106,z/30,j?teal:blue)+text(x,20,j?'末 '+z:'初 '+z,89)+grip(x,138-z*3.33,j?0:2,-3.33,true);
    })+select(560,1,k), '甲初值 '+n+'，'+(k?'下游':'原位')+'末值 '+v+' mg/L。'+(k?'点位不同。':'变化量 '+mag(v-n)+' mg/L。'),'同一断面的前后变化不直接说明唯一原因。']);
  entry(571,'粮食产量与年份差','竖拖左图每格五万吨的柱。右图是独立两年记录，拖第二年读数。',[R('次年产量',35,65,57,'万吨')],(v,k,n)=>[
    frame()+hint('柱宽一律相同 · 两图单位为万吨')+
    graph(22,89,103,52,2)+tiles(51,141-v*13,v,1,50,13,blue)+grip(75,141-v*13,0,-13,true)+
    by([50,n],(z,j)=>bar(189+j*81,141-z*1.45,51,z*1.45,j?teal:sea)+text(214+j*81,155,z)+
    (j?grip(214+j*81,141-z*1.45,2,-1.45,true):''))+(k?dash(191,68,323,68,berry):'')+select(571,1,k),
    v+' 格 × 5 ＝ '+5*v+' 万吨。另一份记录由 50 到 '+n+'。'+(k?'两年数字本身不能说明原因。':'差 '+mag(n-50)+' 万吨。'),'若要解释产量变化，还要查面积、天气与生产条件。']);
  entry(576,'补访与比较条件','拖未换户数，再点对照条件。每个人形代表一个受访家庭。',[R('已更换',1,5,3,'户')],(n,k,h)=>[
    frame()+people(35,36,h,teal)+people(35,86,n,blue)+text(262,40,'已更换 '+h+' 户',124)+text(262,90,'未更换 '+n+' 户',125)+
    bar(24,125,311*h/(n+h),12,teal)+bar(24+311*h/(n+h),125,311*n/(n+h),12,blue)+select(576,1,k),
    '共访 '+(n+h)+' 户，换过的占 '+fmt(100*h/(n+h),1)+'%。'+['器具不同。','用途不同。','服务与设备一致。'][k],'访谈可提供线索。样本选择会影响比例，不能直接推广到全区。']);
  entry(577,'让乙传感器回到对照点','拖乙回甲处做同地核对，点时钟同步。比较一次差与波动幅度。',[R('一次差',0,6,1,'单位')],(v,k,n)=>[
    frame()+clock(62,42,8)+tap(1,1-k,clock(174,42,k?8:15))+l(50,100,184,100,muted,5)+pin(50,77,'甲')+
    grip(50+134*v,100,0,134)+text(50,133,'校门')+text(184,133,'院内')+text(284,28,'差 '+n+' / 波动 3',140)+
    bar(239,117-13*n,29,13*n,blue)+bar(288,78,29,39,teal)+dash(222,78,332,78)+select(577,1,k,173,2,205)+rail(2,n,0,6,173,226,109),
    (v?'异地':'同地')+'，'+(k?'同步':'时段不同')+'，差 '+n+' 单位'+(n>3?'超过':'未超过')+'约 3 单位的短期波动。','先同地校对，然后同一时窗采样。单次差不足以长期排名。']);

  entry(584,'总量减少，人均呢','点两批独立报告，拖乙日人数和领用量，比较总量与人均。',[R('乙日领用',40,160,80,'个',10)],(v,k,n)=>[
    frame()+hint(k?'圆点表示人均 · 一格 0.2 个':'两周只有总量记录')+rows2(['甲',k?100:300],['乙',k?n:240],300,'个')+
    (k?by([1,n/v],(a,j)=>spot(57+57*a,70+57*j,orange,6))+'':'')+select(584,1,k,147)+rail(0,v,40,160,179,24,123)+rail(2,n,40,160,179,210,124),
    '乙日设 '+v+' 人、'+n+' 个。'+(k?'乙每人 '+fmt(n/v,2)+' 个，与甲相比，'+delta(n/v-1,' 个')+'。':'两周从 300 到 240，缺人数。'),'总量除以对应人数再比较。只有合计不能推断人均。']);
  entry(585,'单件减少，全年如何','拖产品数和第二年单耗。观察两年总量相等时的产量。',[R('次年单耗',5,10,8,'')],(n,k,q)=>{
    const u=k?' L':' g';
    return [frame()+hint('首年 100 件 × 10'+u+' · 次年 '+n+' 件 × '+q+u)+
      by([100,n],(z,j)=>{const w=1.45*z,h=5*(j?q:10),y=83+j*64;
        return b(28,y-h,w,h,j?teal:blue,2)+text(29+w/2,y-h/2+5,z*(j?q:10)+u,w,paper)+(j?grip(28+w,y,0,1.45)+grip(28, y-h,2,-5,true):'');})+
      select(585,1,k),'总耗 '+1000+u+' → '+n*q+u+'，变化 '+mag(n*q-1000)+u+'。','面积＝件数 × 单耗。按 '+q+u+' 每件，约 '+fmt(1000/q,1)+' 件时与首年相同。'];
  });
  entry(587,'海湾里的同面积样方','移动样方，切换月份或面积，观察计数范围。漂浮点是模型数据。',[R('夏月第二批点数',1,8,4,'个')],(n,k,m)=>{
    const x=72+(n-1)*106;
    return [shore(24)+r(3,j=>tap(0,j+1,text(72+j*106,47,'甲乙丙'[j],80,navy)+r(k===1?2+j:j===1?m:3+j,h=>spot(56+j*106+h%3*15,70+Math.floor(h/3)*15,sand,4))))+
      b(x-(k===2?49:34),56,k===2?98:68,57,'none',1,paper,2)+grip(x,128,0,106)+select(587,1,k,172,7,224)+rail(2,m,1,8,172,252,82),
      '样方 '+'甲乙丙'[n-1]+' · '+name(587,1,k)+'。夏月第二批乙点 '+m+' 个。'+(k?'与原口径不一致。':'可同湾同月同面积比较。'),'从点数推及区域密度还需检查取样代表性。'];
  });
  entry(599,'标语旁的水表记录','拖用水和人日，切换证据。前期 100 人日、500 升。',[],(n,m,k)=>[
    frame()+hint('用水总量 / 对应人日')+by([500,n],(v,j)=>tank(26+186*j,35,67,86,v/800,k?blue:muted)+
      text(132+j*182,64,k?v+' L':'?',75)+text(132+j*182,97,k===2?(j?m:100)+' 人日':'待核',76))+
    select(599,2,k,143)+twin(599,n,m),
    '拟录 '+n+' L、'+m+' 人日。'+(!k?'海报不含用量。':k===1?'总量变化 '+mag(n-500)+' L。':'每人日 '+fmt(n/m,2)+' L，与原先相比，'+delta(n/m-5,' L')+'。'),'用水总量受人数与天数影响。对齐统计范围再比较。']);

  entry(602,'回用水在分流点转向','点两张流向图，拖首例回用量或第二例回用量，余下等分。',[R('次例回用',0,500,160,'吨',10)],(v,k,m)=>{
    const a=k?500:300,q=k?m:v,z=(a-q)/(1+k);
    return [frame()+tank(29,19,76,120,q/a)+text(67,158,'总 '+a+' 吨',118)+
      r(2+k,j=>{
        const y=31+51*j,t=j?z:q;
        return (t?poly([[108,76],[150,76],[208,y],[239,y]],j?blue:teal,t/a*19):dash(109,76,239,y))+tag(289,y,(j?'余 ':'回 ')+t+' 吨',105,j?navy:jade);
      })+select(602,1,k,179,3,157)+rail(0,v,0,300,179,184,56)+rail(2,m,0,500,179,266,71),
      '回用 '+q+' ÷ '+a+' 约 '+fmt(q*100/a,2)+'%。另有 '+(a-q)+' 吨，'+(k?'每支 '+z+' 吨。':'流入另一支。'),'首例拟回 '+v+' 吨，次例拟回 '+m+' 吨。三股去向不能重复记作回用。'];
  });
  entry(608,'织物产量与可替代性','拖两家年产指数，再点下方布样对齐织法、厚度。',[R('合成年产量',40,150,100,'',10)],(n,k,m)=>[
    frame()+by([m,n],(v,j)=>at(92+177*j,80,text(0,-55,(j?'天然 ':'合成 ')+v)+r(v/10,z=>l(-67+9*z,-33,-67+9*z,46,blue,5))+
    r(k||!j?7:4,z=>l(-70,-31+z*(k||!j?12:19),v*.9-70,-31+z*(k||!j?12:19),teal,5))+
    bar(-72,53,v*.9,4+(j&&!k?7:0),ochre)))+select(608,1,k,173,0,168)+rail(0,n,40,150,173,188,61)+rail(2,m,40,150,173,266,65),
    '天然 '+n+'，合成 '+m+'，同年差 '+mag(n-m)+'。'+(k?'条件一致后再查功能实测。':'织法或厚度未对齐。'),'产量、可替代性、环境影响需要不同的资料。']);
  entry(612,'份额的分母也会变','拖总量和份额。深色表示其中一项，切换三份独立报告。',[R('次年份额修正',-10,10,0,'个百分点',5)],(v,k,r0)=>{
    const rate=[30,40,70][k]+r0,a=k?40:100,h=k?20:40,g=rate*v/100;
    return [frame()+hint(k?'排放 / 万吨':'用量 / 份')+by([a,v],(n,j)=>{
      const z=j?g:h,y=49+j*65;
      return !j&&k===2?'':b(21,y,2*n,24,muted)+bar(21,y,2*z,24,j?teal:blue)+
        text(171,y-5,(j?rate:k?50:40)+'% · '+fmt(z)+' / '+n)+(j?grip(21+2*n,y+11,0,2):'');
    })+select(612,1,k,177,1,208)+rail(2,r0,-10,10,177,229,105),
      '总量 '+v+' × '+rate+'% ＝ '+fmt(g)+(k?' 万吨。':' 份。')+(k===2?'只核单年。':'变化 '+mag(g-h)+'。'),'份额修正 '+mag(r0)+' 个百分点。只知道百分数还不足以判断绝对量变化。'];
  });
  // Instruments share calibrated linear scales. Illustrations use no procedural instructions.
  const thermo=(x,a,lo,hi,j,c=blood)=>{const h=94/(hi-lo),y=128-(a-lo)*h;
    return b(x-8,19,16,118,paper,6,slate)+b(x-4,y,8,134-y,c,2)+d(x,137,12,c,paper,2)+
      r(11,z=>l(x+9,128-9.4*z,x+(z%5?16:21),128-9.4*z,slate,1.3))+text(x,171,a+' ℃',72)+grip(x,y,j,-h,true);};
  const tube=(x,y,f=.65,c=ice)=>at(x,y,p('M-13 0V66Q-13 81 0 81T13 66V0',paper,slate,2)+
    p('M-11 '+(66-60*f)+'V66Q-11 79 0 79T11 66V'+(66-60*f),c)+e(0,0,15,4,pale,slate,2));
  const stand=(x,y)=>l(x,y,x,y+78,navy,5)+l(x-25,y+76,x+22,y+76,slate,6)+l(x-30,y+25,x+5,y+25,slate,4);
  const glass=(x,y,k)=>{
    if(k===0)return beaker(x-16,y,32,76,36)+l(x-23,y+76,x+23,y+76,navy,5);
    if(k===1)return beaker(x-27,y+24,54,52,28);
    if(k===2)return tube(x,y);
    if(k===3)return stand(x,y);
    if(k===4)return b(x-31,y,62,75,paper,5,slate)+r(5,j=>l(x-20,y+12+j*13,x+20,y+12+j*13,j?muted:navy,2));
    return b(x-23,y+19,46,55,paper,4,slate,2)+b(x-10,y+2,20,16,muted)+b(x-13,y,26,8,navy)+bar(x-21,y+48,42,24,k===6?muted:sky);
  };
  const readPath=(x,y,w,z,c)=>poly(z.map((v,j)=>[x+j*w/(z.length-1),y-v]),c,2.6);
  const look=(x,y)=>p('M'+(x-15)+' '+y+'q15 -17 30 0q-15 17 -30 0Z',paper,navy,1.5)+d(x,y,6,blue)+d(x,y,3,navy);
  const dotName=(x,y,s,c=teal,sz=16)=>d(x,y,sz,c,paper,1.8)+d(x-sz*.45,y-sz*.5,sz*.2,'#ffffff44')+text(x,y+5,s,sz*1.86,paper,14);
  const waterMol=(x,y,a=0,q=1)=>at(x,y,dotName(0,0,'O',blood,16)+dotName(-18,14,'H',slate,10)+dotName(18,14,'H',slate,10),q,a);
  const pct=x=>fmt(x,2)+'%';
  const phSense=v=>v<7?'酸性':v===7?'中性':'碱性';
  entry(321,'温升能直接给出热量吗','上下拖初温和终温，切换实际读数与能量传递解释。',[R('初温',15,35,21,'℃')],(v,k,n)=>[
    frame()+thermo(48,n,15,35,2,blue)+thermo(133,v,15,35,0)+text(48,14,'初')+text(133,14,'末')+
    (k?b(208,45,94,61,mint)+text(255,82,'研究对象')+(v===n?dash(186,73,204,73):v>n?arrow(170,73,205,73):arrow(205,73,172,73)):panel(188,42,151,'终温减初温',mag(v-n)+' ℃'))+
    select(321,1,k,163,176,174),'温度从 '+n+' 到 '+v+' ℃，变化 '+mag(v-n)+' ℃。'+(k?'若仅有热传递且不变相，'+(n===v?'未见净温变。':n<v?'净吸热。':'净放热。'):'这是读数之差。'),'温差与热量是不同的量。需结合系统边界和能量转移方式解释。']);
  entry(338,'图号、字母与器物','点标号，按引线追踪。再拖图号，看同一个字母指向哪里。',[C('呈现',['原图','局部放大'])],(v,k,h)=>{
    const n=v===2?1-k:k;
    return [frame()+by([0,1],(_,j)=>{
      const x=67+j*128;
      return glass(x,63,j?3:1)+tap(1,j,pin(x,24,'AB'[j])+arrow(x,41,v===2?262-x:x,77,j===k?berry:muted,j===k?3:1.5));
    })+target(67+n*128,103,28)+tap(2,1-h,d(298,88,46,paper,blue,2)+at(298,88,glass(0,-40,n?3:1),h?1:.57))+
    text(296,164,'图 '+v,72)+trackR(338,0,v,175,36,126),
    '图 '+v+'，'+'AB'[k]+' 指向'+(n?'支架。':'容器。')+(h?'核查局部。':'查原图。'),'字母只有配合图号才唯一。装置图不能确认样品纯度。'];
  });
  entry(346,'平视凹液面的最低处','拖眼睛读前壁刻度，切换清单核对物件分类。调高液面再看视差。',[R('液面示值',20,60,40,'mL',5)],(v,k,n)=>{
    const y=144-1.8*n,p0=y-v*.2;
    return [frame()+b(111,19,79,134,paper,3,slate,2)+p('M112 '+(y-5)+'q38 10 77 0V151H112Z',ice,blue,1.6)+r(13,j=>l(111,144-9*j,j%2?121:130,144-9*j,slate,1.3))+
      poly([[39,y-v*.57],[111,p0],[150,y]],berry,2)+look(45,y-v*.57)+grip(19,y-v*.57,0,-.57,true)+grip(188,y,2,-1.8,true)+
      tap(1,1-k,k?at(271,79,l(-23,-39,23,39,ochre,7)+l(23,-39,-23,39,tan,7)+d(0,0,4,slate)):glass(277,33,0))+
      text(273,141,k?'夹持工具':'量具')+select(346,1,k,174,194,159),
      (k?'试管夹用于夹持。':'量筒属于量具。')+'量筒示值 '+n+' mL。视点'+(v?'偏'+(v>0?'高，读数偏大。':'低，读数偏小。'):'与最低处相平。'),'按近侧刻度和凹液面最低处的视线判断读数方向。'];
  });

  entry(352,'扣哪只杯的质量','点两张独立称量单，拖空杯质量到对应标记。再看零点偏差影响。',[R('仅总重读数偏移',-2,2,0,'g')],(v,k,h)=>{
    const a=(k?51:57)+h,z=k?34:42;
    return [frame()+beaker(37,44,57,61,33)+b(15,108,103,37,navy,6)+text(67,133,a+' g',83,paper,17)+
      text(222,26,'空杯 '+z+' g · 实扣 '+v+' g')+bar(136,48,a*3.31,27,sea)+bar(136,48,v*3.31,27,teal)+
      dash(136+z*3.31,39,136+z*3.31,84,blood)+grip(136+v*3.31,78,0,3.31)+tag(239,118,'净示值 '+(a-v)+' g',137)+
      select(352,1,k,175,0,169)+rail(2,h,-2,2,175,190,143),
      a+' − '+v+' ＝ '+(a-v)+' g。'+(v!==z?'扣错杯重。':h?'总示值偏移 '+mag(h)+' g。':'同杯扣除，净质量可信。'),'题中两张称量单相互独立。先查杯号，再核总重。'];
  });
  entry(353,'同形烧杯中的量怎样查','切图，拖记录页，调乙的独立量具示值。容器轮廓只作示意。',[R('乙量具示值',18,22,20,'mL',.1)],(v,k,n)=>[
    frame()+r(2,j=>at(89+179*j,17,glass(0,0,v||j?1:2)+tag(0,103,v?(k===2?(j?n.toFixed(1):'20.0')+' mL':'同形烧杯'):(j?'乙 · 烧杯':'甲 · 试管'),134)+
    (k===2?glass(50,6,0):'')))+select(353,0,v,149)+rail(1,k,1,2,179,23,132)+rail(2,n,18,22,179,197,134),
    '页 '+k+'，'+(v?k===2?'甲 20.0 mL、乙 '+n.toFixed(1)+' mL。':'两烧杯同形，体积未知。':'名称对应试管与烧杯。'),'设独立示值 '+n.toFixed(1)+' mL，也须核读器材精度及原始记录页。']);
  for(const [i,a,z,lo,hi] of [[357,180,232,160,260],[519,580,660,520,720]]){
    const first=i===357;
    entry(i,first?'温标上的两处熔点':'对齐合金和纯金属记录','拖温标，再点击资料切换。放大两条记录的温差；只比较表中材料。',[R('温差显示',1,2,1,'倍')],(v,k,m)=>{
      const x=n=>24+312*(n-lo)/(hi-lo),u=first?a:v,w=(z-u)*(first?1.25:.65)*m;
      return [frame()+hint('表值 '+u+' ℃ 与 '+z+' ℃')+scaleX(24,74,312,lo,hi,5)+
        dash(x(u),37,x(u),75,jade)+dash(x(z),37,x(z),75,blood)+grip(x(v),51,0,312/(hi-lo))+
        arrow(180,124,180+w,124,teal,6)+d(180,124,5,navy)+select(i,1,k,175,3,157)+rail(2,m,1,2,175,193,135),
        (first?'标记离'+name(i,1,k)+' '+Math.abs(v-(k?z:a))+' ℃。':k?'条件未对齐，不能作同压比较。':'同压记录。')+
        '纯金属减合金 '+fmt(z-u)+' ℃，差值示意放大 '+m+' 倍。','给定合金的记录不能推出所有合金熔点都更低，也不能凭单个记录判定纯度。'];
    });
  }
  entry(364,'pH 一致能确认配方吗','拖乙指针与甲对齐，点开成分资料，比较两条证据。',[R('甲 pH',3,11,8)],(v,k,n)=>[
    frame()+hint('常温溶液 · 甲 '+n+' / 乙 '+v)+
    (k?tag(86,44,'甲 · 信息不全',141)+tag(270,44,'乙 · 信息不全',142):dash(42,48,320,48))+
    phStrip(v,0,14,0,82)+grip(26+22*n,144,2,22)+select(364,1,k),
    '甲 '+n+'，乙 '+v+'，乙呈'+phSense(v)+'。'+(v===n?'pH 相同也不能推定同配方。':'此时读数有差别。'),k?'两张成分表均不完整。':'读数只支持酸碱性描述。']);
  entry(368,'元素排序与离子清单','点序号或水分子。比较按元素质量排序与不排序的离子示例。',[],(k,n,h)=>{
    const s=k?['Na⁺','Cl⁻','Mg²⁺','Ca²⁺','SO₄²⁻']:['O','H','Cl','Na','Mg'];
    return [shore(73)+select(368,0,k,25)+tap(2,1-h,h?waterMol(65,86,0,1.43):tag(65,86,'水',71))+
      r(5,j=>tap(1,j+1,dotName(139+j*46,87,s[j],k?navy:jade,23)))+target(139+(n-1)*46,87,24)+trackR(368,1,n),
      (k?'清单第 ':'元素质量第 ')+n+' 项为 '+s[n-1]+'。'+(h?'水分子含氢和氧。':'可展开水分子。'),'离子符号带电荷，图示数目及大小都不代表丰度。'];
  });
  entry(380,'同为百分数，分母相同吗','拖标签含量与包装量，点开质量或体积口径。',[R('包装量',50,350,100,'',25)],(v,k,n)=>{
    const u=k?' g':' mL',z=n*v/100;
    return [frame()+tank(41,15,84,125,v/100,orange)+panel(146,19,195,'按'+name(380,1,k)+' '+n+u,pct(v)+' × '+n+' ＝ '+fmt(z))+
      (k?block(244,109,22+n*.33,32):drop(244,111,.8+n/300))+select(380,1,k,149)+rail(0,v,0,100,180,23,140)+rail(2,n,50,350,180,203,136),
      '按'+name(380,1,k)+' '+n+u+' 计，果汁 '+fmt(z)+u+'。','同样的 '+pct(v)+' 对应不同分母。没有额外数据，克与毫升不能混用。'];
  });
  entry(391,'整数刻度掩盖了多少差别','拖两个小数读数，找出四舍五入后相同的一对。点色卡查看可报告的精度。',[R('第二次原值',5.5,7.9,7.2,'',.1)],(v,k,n)=>[
    frame()+hint(k?'整数色卡 · 示意分级':'四舍五入到个位')+by([v,n],(z,j)=>{
      const y=50+j*55;
      return by([6,7,8],(u,q)=>b(20+106*q,y,104,35,k?[grass,teal,sea][q]:paper,3)+text(70+q*106,y+23,u))+
        grip(20+106*(z-5.5),y+2,j?2:0,106);
    })+select(391,1,k),
    '原值 '+v+' 与 '+n+'，'+(k?'按示意色卡近似读作 ':'按四舍五入记作 ')+Math.round(v)+'、'+Math.round(n)+'。','整数结果为 7 不能推出原值恰好是 7，或据此认定精确中性。']);
  entry(396,'透光片背后的读数','拖两片透光率。先看明暗，点开仪表再比较百分点差。',[],(a,z,k,h)=>[
    frame(navy)+by([a,z],(n,j)=>at(92+176*j,68,d(0,0,45,'#243d51',paper,2)+dim(d(0,0,42,sand),n/100)+
      (k?tag(0,0,pct(n),71):'')+grip((n-50)*1.5,52,j,1.5)))+select(396,2,k,149)+select(396,3,h,181),
    '设甲 '+pct(a)+'、乙 '+pct(z)+'。'+name(396,3,h)+'，'+(h?(k?'差 '+Math.abs(a-z)+' 个百分点。':'照片不支持精确差值。'):a===z?'明暗相同。':z>a?'乙较亮。':'甲较亮。'),'相同光源与观测条件下，仪表记录与定性观察分列。'+(k?'已附记录。':'未附记录。')]);
  entry(403,'摄氏温标旁的其他数字','拖温标读两条表值，再拖另一张表的 pH 指针，两轴能相减吗。',[R('水样 pH',0,14,7)],(v,k,n)=>[
    frame()+hint('熔点 801 ℃ · 沸点 1413 ℃')+scaleX(29,67,300,0,1500,3)+
    by([801,1413],z=>l(29+z/5,37,29+z/5,67,berry,3))+grip(29+v/5,53,0,.2)+
    (k?phStrip(n,0,14,2,109):gauge(91,142,n/14,.62)+text(91,149,'pH '+n)+arrow(189,120,311,120,teal,4)+text(250,145,'612 ℃'))+select(403,1,k),
    v+' ℃ 在'+(v<801?'熔点下方。':v>1413?'沸点上方。':'两条表值之间。')+(k?'pH '+n+' 与温度不能相减。':'1413 − 801 ＝ 612 ℃。'),'另表常温水样 pH '+n+'，无摄氏度单位。']);
  entry(410,'茶色来自样品还是光照','拖乙图遮光，切换清水对照。打开标准白片，同一对样品组成保持不变。',[C('白片',['收起','展开'],1)],(v,k,h)=>[
    frame()+r(2,j=>at(8+176*j,11,b(0,0,168,114,ivory)+beaker(54,23,72,75,52,k?ice:'#b9783e')+
      (h?b(9,11,34,34,paper,2,slate):'')+(j?dim(b(0,0,168,114,'#031324'),v/100):'')))+
    select(410,1,k,148,5,175)+tabs(2,h,['藏白片','显白片'],148,185,171)+trackR(410,0,v),
    name(410,1,k)+'，乙遮光 '+v+'%，'+(h?'白片也受光照影响。':'可查看参照片。'),'两杯内容相同。光照不同时不能凭照片深浅判定浓度不同。']);
  entry(412,'同样最高温，持续时间相同吗','竖拖记录末温。右侧另一对曲线比较同一峰值、不同持续时间。',[R('第二段保温长度',1,6,4,'格')],(v,k,n)=>[
    frame()+thermo(41,v,20,50,0)+hint('初始 20 ℃')+graph(98,84,240,49,8)+
    by([1,n],(z,j)=>readPath(108,130,219,ary(11,t=>t===0?0:t<=z+1?77:77*(10-t)/(9-z)),j?jade:orange))+
    (k?'':b(155,38,181,93,paper,4)+tag(250,86,'只看峰值',112))+
    select(412,1,k,158,94,245)+rail(2,n,1,6,185,128,186),
    '末温 '+v+' ℃，温升 '+(v-20)+' ℃。'+(k?'示意平台长 1 与 '+n+' 格。':'没有持续时间记录。'),'温度变化不直接等于释放的热量。对照例第二段设 '+n+' 格。']);
  entry(434,'从同一事件起计时','拖录像起点与熄灭点，黄色是发亮区间。点资料换另一组材料对照。',[R('熄灭时刻',19,24,19,'秒')],(v,k,n)=>[
    frame()+hint('亮起 5 s · 熄灭 '+n+' s')+b(25,55,312,21,slate)+bar(90,55,(n-5)*13,21,gold)+grip(25+13*v,44,0,13)+grip(25+13*n,85,2,13)+
    scaleX(25,104,312,0,24,6)+bar(25,133,104,9,blue)+bar(25,146,k===1?78:169,9,teal)+select(434,1,k),
    '录像 '+v+' 到 '+n+' 秒共 '+(n-v)+' 秒，'+(v===5?'正好是发亮段。':'发亮时长为 '+(n-5)+' 秒。'),['同条件同终点，甲 8 秒乙 13 秒。','丙 6 秒的终点不同。','规格不同，暂不按时长排序。'][k]]);

  entry(435,'把百份与千份放在同一尺上','拖两根含量条。同一总体才能比含量，矿样名称也不能替代含量。',[R('甲百分数',0,3,2,'%',.1)],(v,k,n)=>[
    frame()+hint(k?'不同矿样 · 另查样品号':'同一总体 · 每格千分之一')+by([n*10,v],(z,j)=>at(14,43+56*j,
      tiles(0,0,30,30,11,23,paper)+tiles(0,0,Math.round(z),30,11,23,j?teal:blue)+grip(11*z,6,j?0:2,j?11:110)+text(171,44,j?'乙 '+v+'‰':'甲 '+n+'%')))+select(435,1,k),
    '甲 '+pct(n)+'，乙 '+v+'‰ ＝ '+pct(v/10)+'。'+(k?'另查矿样组成。':'乙与甲相比，'+delta((v/10)-n,' 个百分点')+'。'),'含量说明比例，化学式说明组成，二者回答不同问题。']);
  entry(441,'让两条沸点记录可比','移动温度指示，再打开压力和纯度资料。调表值容差检查是否需要复核。',[R('允许示值差',0,2,.5,'℃',.5)],(v,k,n)=>[
    frame()+hint('标准大气压下纯水参考值 100 ℃')+scaleX(27,93,300,94,104,5)+
    b(207-n*30,43,60*n,49,mint,0)+dash(207,37,207,93,navy)+grip(27+(v-94)*30,62,0,30)+
    select(441,1,k,141)+rail(2,n,0,2,178),v+' ℃ 与表值差 '+Math.abs(v-100)+' ℃。'+['压强、纯度待查。','纯度待查。',Math.abs(v-100)>n?'同压纯水超示例容差，查读数和条件。':'与表值在示例容差内相符。'][k],'示例允许差 '+n+' ℃。核对同压、同种纯物质、同温标。']);
  entry(447,'整瓶中有多少指定元素','拖标签体积，点元素或化合物。切换整瓶与分杯，检查元素比例是否多算一次。',[C('取量',['整瓶','一半'])],(v,k,h)=>{
    const vol=v/(1+h),m=vol*(k?75:16)/1000,a=m*(k?.4:1);
    return [frame()+tank(25,24,92,114,vol/1000,sea)+grip(114,136-vol*.11,0,-.11/(1+h),true)+
      panel(141,12,208,k?'化合物 75 mg/L':'镁 16 mg/L',fmt(m)+' mg')+bar(146,78,192*m/75,16,tan)+bar(146,78,192*a/75,16,teal)+
      text(234,124,(k?'钙 ':'镁 ')+fmt(a)+' mg')+select(447,1,k,172,3,203)+tabs(2,h,['整瓶','一半'],172,211,146),
      vol+' mL，标签对象 '+fmt(m)+' mg。'+(k?'其中钙占 40%，得 '+fmt(a)+' mg。':'已是镁元素，不再乘比例。'),'浓度以升计，先把毫升数除以 1000。'];
  });
  entry(451,'对齐时间与体积双游标','拖左右记录点。点上方查看时间与体积的登记配对，检查是否同一批次。',[],(t,v,k,h)=>{
    const m=[0,2,6,10,16][t/5],a=[22,23,25,28,26],z=[2,2.2,2.5,2.9,3.5,7,10.8,11.4,11.8],ok=k&&!h;
    return [frame()+select(451,2,k,22,4,157)+select(451,3,h,22,164,189)+
      by([a,z],(vs,j)=>{
        const x=14+j*180,n=j?v/2:t/5,pts=vs.map(q=>j?q*5:(q-21)*8),step=148/(vs.length-1);
        return graph(x,78,148,34,4)+readPath(x,108,148,pts,j?teal:berry)+grip(x+n*step,108-pts[n],j,step/(j?2:5))+
          text(x+73,139,(j?v+' mL · pH '+z[n]:t+' s · '+a[n]+' ℃'),152);
      })+(ok?arrow(14+7.4*t,151,194+9.25*m,151):'')+hint(!k?'未附同步记录':h?'批次不同':t+' 秒对应 '+m+' mL',184),
      t+' 秒 '+a[t/5]+' ℃，'+v+' mL 对应 pH '+z[v/2]+'。'+(ok?v===m?'此处配对吻合。':'应定位到 '+m+' mL。':name(451,2,k)+' · '+name(451,3,h)+'。'),'不同横轴需要同批对照索引，不能照搬横轴的数。'];
  });
  entry(460,'通道编号能否对应报告','拖通道，点检测索引。逐层展开示意图上的记录。',[],(n,k,h)=>[
    frame()+r(3,j=>at(66+114*j,68,
      tap(2,j,tube(0,-42,.48,k===2&&h===j?teal:ice)+pin(0,-48,j+1)+
      (h===j?target(0,-48,16):'')+(k?tag(0,63,k===2&&h===j?'有报告':'样品 '+(j+1),84):''))))+
    grip(66+114*(n-1),106,0,114)+select(460,1,k),'通道 '+n+'，报告索引 '+(h+1)+'。'+['只有连接图。','样品已登记，未见成分记录。',h+1===n?'检测支持这份样品含二氧化碳。':'通道不对应。'][k],'只有同编号检测可以支持成分结论。']);
  entry(473,'过滤前后须成对','点成对记录，核对时窗。竖拖两栏共用的刻度上限，检查绝对差。',[R('纵轴满格',24,36,30,'')],(k,h,n)=>{
    const a=[24,18,16,18][k],z=[6,7,8,null][k];
    return [frame()+by([a,z],(v,j)=>tank(53+j*178,19,81,95,(v||0)/n,tan)+text(93+j*178,133,(j?'出 ':'进 ')+(v??'缺测')))+
      arrow(147,59,211,h?96:59)+rail(2,n,24,36,149)+select(473,0,k),
      '进 '+a+'，出 '+(z??'缺')+'，'+name(473,1,h)+'。'+(!z||h?'先核实配对。':'浑浊指标降低 '+(a-z)+' 单位。'),'满格 '+n+'。单项变化不证明其他水质指标。'];
  });
  entry(506,'沿引线核对本图字母','拖图号，点 A、B、C，放大相应记录。',[C('镜头',['全图','近看'])],(n,k,h)=>{
    const a=[['量筒','烧杯','试管'],['样品一','样品二','记录卡'],['容器','样品瓶','记录卡']][n-1],g=[[0,1,2],[6,5,4],[1,5,4]][n-1];
    return [frame()+by(a,(s,j)=>at(58+122*j,0,tap(1,j,pin(-20,20,'ABC'[j])+arrow(-20,34,0,56,k===j?berry:slate)+at(0,52,glass(0,0,g[j]),k===j&&h?1.07:.84)+text(0,154,s,96))+
      (k===j?target(0,92,h?46:36):'')))+trackR(506,0,n,181,23,174)+choice(2,h,h?'近看':'全图',285,178,105),
      '图 '+n+'，'+'ABC'[k]+' 对应'+a[k]+'。'+(h?'核对局部。':'查整图。'),n===2?'仅在本题给定的两种候选内，样品一浑浊、二未见，对应 CO₂、N₂。':'字母是本图索引，不能按另一张图套用。'];
  });
  entry(524,'维修后少报损等于延寿吗','拖前后月报损数，点击核验目标。图示按整件计。',[R('维护前报损',8,20,14,'件')],(v,k,n)=>[
    frame()+by([n,v],(z,j)=>text(45,48+65*j,j?'维护后':'维护前',88)+tiles(100,24+65*j,z,10,21,21,j?teal:blue,3)+text(332,48+65*j,z))+
    (k?dash(93,135,309,135):'')+select(524,1,k,152)+rail(0,v,0,14,181,22,128)+rail(2,n,8,20,181,195,137),
    '每月 '+n+' → '+v+' 件。'+(k?'延寿待核。':'报损'+delta(v-n,' 件')+'。'),'寿命要比较同环境下的使用或更换间隔。']);
  entry(531,'等臂天平与游码','竖拖左盘示意质量，点右盘砝码，再移动游码使读数相等。偏转只表示方向。',[R('游码示值',0,5,0,'g')],(v,k,h)=>{
    const z=20+5*k+h,y=clamp((v-z)*4,-22,22);
    return [frame()+p('M178 70L154 139H202Z',slate)+b(119,136,122,11,navy)+l(65,65+y,295,65-y,slate,6)+
      d(180,65,6,gold)+arrow(180,57,180-y,18,blood,3)+r(2,j=>at(65+j*230,65+(j?-y:y),
      p('M0 0L-42 51H42Z','none',navy,2)+(j?tap(1,1-k,block(0,34,52,31)+text(0,39,20+5*k+' g')):grip(0,34,0,4,true))+
      text(0,-7,j?'砝码':v+' g')))+text(181,160,'游码 '+h+' g')+rail(2,h,0,5,181),
      '样品 '+v+' g，右侧折合 '+(20+5*k)+' ＋ '+h+' ＝ '+z+' g。'+(v===z?'平衡。':v>z?'左重。':'右重。'),'同一质量可核对多种分解。天平比较质量，不由示意倾角求读数。'];
  });
  entry(532,'架位与样品号','拖管数，切换头两支位置，再改变带标记的编号，看现象随谁走。',[C('标记',['1 号','2 号'])],(n,k,h)=>[
    frame()+b(13,71,335,16,tan)+r(n,j=>{
      const u=j<2&&k?1-j:j;
      return at(42+55*j,48,tube(0,0,.67,u===h?muted:ice)+pin(0,-23,u+1)+(u===h?tiles(-9,38,9,3,7,10,paper,4):''));
    })+bar(15,130,333,8,ochre)+select(532,1,k,154,4,185)+tabs(2,h,['标 1','标 2'],154,196,155)+trackR(532,0,n,183),
    n+' 支加一架，共 '+(n+1)+' 件。'+(h+1)+' 号在左起第 '+((h^k)+1)+' 位。','按固定编号记录，变动位置不改变样品身份。']);
  entry(546,'减少体积占初始量几成','拖体积差，再点初始量。切换两罐采用同毫升还是同百分数的刻度。',[C('刻度',['毫升','百分数'])],(v,k,h)=>{
    const a=k?150:250,z=a-v;
    return [frame()+by([a,z],(n,j)=>tank(37+193*j,14,95,113,n/(h?a:250),sea)+text(84+193*j,147,n+' mL'))+
      arrow(148,77,214,77)+grip(226,125-109*z/(h?a:250),0,109/(h?a:250),true)+select(546,1,k,174,2,170)+tabs(2,h,['毫升','百分数'],174,181,173),
      a+' − '+z+' ＝ '+v+' mL，占初体积 '+pct(100*v/a)+'。','按'+(h?'百分数归一。':'毫升等体积对照。')+'体积差本身不说明减少物的成分。'];
  });
  entry(580,'导电相对数与密度实测','拖银参照，再改原表门槛。点材料，观察哪些值需要同比例换算。',[R('原门槛',50,80,60,'',5)],(v,k,n)=>{
    const a=[99,61,64],u=v*a[k]/100,z=n*v/100;
    return [frame()+r(3,j=>tap(1,j,bar(49,20+42*j,2.12*v*a[j]/100,23,j===k?teal:blue)+(k===j?spot(49+2.12*v*a[j]/100,31+42*j,ochre):'')+text(25,37+42*j,labels(580,1)[j])+text(308,37+42*j,fmt(a[j]*v/100))))+
      dash(49+2.12*z,10,49+2.12*z,134,blood)+hint('密度 '+['9.0 g/cm³','2.7 g/cm³','未列'][k],151)+rail(0,v,50,100,180,23,129)+rail(2,n,50,80,180,199,133),
      name(580,1,k)+' 为 '+fmt(u)+'，新门槛 '+fmt(z)+'，'+(u>=z?'达到。':'未达到。'),'银参照 '+v+'，只缩放相对数。实际导电本领与密度不变。'];
  });
  entry(600,'常温下的酸碱分界','拖指针并切换两组已知读数。点一份样品，核对靠近 7 的方向。',[C('选样',['甲','乙'])],(v,k,h)=>{
    const a=k?[8,11,5]:[5,8],z=a[h];
    return [frame()+by(a,(n,j)=>j===2?tag(303,24,'丙 '+n,95):tap(2,j,tag(58+j*121,24,'甲乙'[j]+' '+n,102,h===j?jade:slate)))+
      arrow(26+z*22,45,26+z*22,71,berry)+phStrip(v)+select(600,1,k),
      '常温 pH '+v+'，呈'+phSense(v)+'。'+'甲乙'[h]+'为 '+z+'，呈'+phSense(z)+'。','读数 7 为中性，小于 7 呈酸性，大于 7 呈碱性。'];
  });
  entry(625,'同是 7，能表示同一件事吗','点 pH 或温度表。拖刻度，在同刻记录和两幅独立坐标之间切换。',[],(v,k,h)=>[
    frame()+by([k?v:6.5,k?v:28],(n,j)=>tap(2,j,at(88+182*j,0,gauge(0,94,k?n/10:n/(j?40:14),1.3,j?orange:teal)+
      text(0,22,j?k?'温升':'温度':'pH')+tag(0,118,n+(j?' ℃':''),118,j===h?jade:slate)+(j===h?d(58,22,5,blood):''))))+
    select(625,1,k,149)+trackR(625,0,v,180),
    name(625,2,h)+'栏。'+(k?'相同刻度 '+v+' 表示 pH '+v+' 或升温 '+v+' ℃。':'同一时刻，pH 6.5、温度 28 ℃。'),'另一组的 '+v+' 格要按各表纵轴读。不能由温度表判断酸碱性。']);

  entry(630,'乙的颜色和溶质质量分数','拖质量，点照片切换光照，展开称量记录。颜色仅作示意。',[],(m,z,k,h)=>{
    const u=100*m/z;
    return [frame()+by([6,u],(v,j)=>at(88+j*177,10,tap(2,1-k,b(-68,0,136,102,paper)+beaker(-37,12,74,80,54,pale)+dim(bar(-36,39,72,52,ochre),.18+.04*v)+
      (j&&k?dim(b(-68,0,136,102,navy),.44):''))+tap(3,1-h,tag(0,119,h?j?m+' / '+z+' g':'6 / 100 g':'无称量记录',145)+(h?bar(-69,133,v*6.7,5,teal):''))))+twin(630,m,z),
      '设乙含 '+m+' g、溶液 '+z+' g，'+(k?'光照偏暗。':'光照正常。')+(h?'甲 6%，乙 '+pct(u)+'。':'照片不能定量。'),'溶质质量除以溶液总质量，再化为百分数。'];
  });
  entry(636,'水与盐的去向','沿示意路径追踪水分子。额外追踪一种离子，观察是否与它同路。',[C('追踪离子',['Na⁺','Cl⁻'])],(v,k,h)=>{
    const x=60+v*2.42,y=92-66*sin(1.8*v);
    return [frame()+beaker(18,48,104,90,46)+beaker(240,48,102,90,46)+
      trace(60,92,242,q=>66*sin(180*q),blue)+dotName(46,118,'Na⁺',teal)+dotName(89,118,'Cl⁻',plum)+
      target(h?89:46,118,19)+waterMol(x,y,0,.78)+grip(x,149,0,2.42)+
      tag(180,99,k?'另例差 22 ℃':'挥发与冷凝',111)+select(636,1,k,180,2,197)+tabs(2,h,['Na⁺','Cl⁻'],180,202,155),
      '行程 '+v+'%，'+(v<16?'起点为盐水。':v<84?'水相对易挥发，盐主要留在原处。':'水蒸气凝结为液体。')+(h?'Cl⁻':'Na⁺')+'主要留在原处。',k?'另一例同压沸点差为 22 ℃。':'按挥发性差异分离。不能据此确认回收液绝对纯净。'];
  });
  // Formula symbols below are count diagrams, not proposed molecular geometry.
  const pigment=s=>({O:blood,H:slate,Cl:pine,Fe:ochre,N:blue,C:navy,Na:plum,Cu:berry,Mg:jade,Ca:teal}[s]||slate);
  const amount=(x,y,s,n=1,q=1)=>at(x,y,dotName(0,0,s,pigment(s),18)+text(0,36,'× '+n,56),q);
  const dots=(x,y,xs,n=1)=>by(xs,(q,j)=>amount(x+61*(j-(xs.length-1)/2)*n,y,q[0],q[1],n));
  const co2=(x,y,q=1,a=0)=>at(x,y,dotName(-26,0,'O',blood)+dotName(26,0,'O',blood)+dotName(0,0,'C',navy,13),q,a);
  const saltLabel=(x,y,v,s,u)=>at(x,y,tag(0,0,s,153)+b(-75,28,150,43,paper,5,muted)+text(0,55,u,137)+
    b(-75+1.5*v,28,150-1.5*v,43,ice,1)+grip(-75+1.5*v,74,0,1.5));
  const stone=(x,y,c=tan,z=6)=>at(x,y,p('M-56 3L-40 -25L-7 -36L37 -24L57 2L31 33L-31 32Z',c,slate,2)+
    p('M-55 4L-23 12L14 -18L37 -24L58 3L31 33L-31 32Z','#233c5344')+r(z,j=>d(-35+71*j%67,-14+43*j%34,2+j%4,sand)));
  const checkRow=(i,n,ls,ok,y=103)=>by(ls,(s,j)=>tap(i,j,at(8+j*345/ls.length,y,
      b(0,0,341/ls.length,34,paper,5)+text(341/ls.length/2,22,s,334/ls.length)+(n===j?bar(3,30,321/ls.length,3,ok[j]?jade:blood):'')+
      (ok[j]?d(7,6,4,teal):l(3,3,10,10,blood,2)))));
  entry(304,'从微粒追到应用','点层次并拖动资料位置，试试去掉性质证据后还能否说明用途。',[C('应用资料',['缺少','有记录'],1)],(n,k,h)=>[
    frame()+hint('碱溶液 · 性质如何联系用途')+dotName(54,65,'OH⁻',blue,25)+
    (k?arrow(83,65,129,65)+dotName(150,65,'H⁺',blood,20)+dotName(195,65,'OH⁻',blue,23):tag(176,67,'待补',90))+
    (k&&h?arrow(223,65,268,65):dash(223,65,268,65))+(h?waterMol(305,62):pin(303,64,'?'))+
    tabs(0,n-1,['粒子','相关性质','应用记录'],125,12,336,1)+trackR(304,0,n,176,24,135)+choice(1,k,k?'补入':'略去',226,174,76)+choice(2,h,h?'有记录':'待核',309,174,75),
    ['含 OH⁻ 是粒子特征。','能与酸反应是化学性质。','中和用途还需应用记录。'][n-1]+(k?'性质已补。':'中间联系缺失。'),h?'用途页已有记录。性质解释用途，不能用粒子存在代替应用证据。':'未附实际用途。']);
  entry(311,'同一终点能反推来路吗','点路径后加一条旁证。核查它是否来自同一批记录。',[C('批次',['同批','异批'])],(v,k,h)=>[
    frame()+by(['甲','乙'],(s,j)=>at(0,50+j*61,tap(1,j,tag(59,0,s+'支',86,j===k?jade:slate)+arrow(105,0,267,j?-23:23,j===k?teal:muted,j===k?5:2))+
      (v===j+1?pin(172,0,j?'Z':'Y'):'')))+dotName(296,79,v?'X':'P',navy,24)+
    choice(2,h,h?'异批':'同批',296,27,84)+select(311,0,v),
    '沿'+'甲乙'[k]+'支。'+(!v?'只见共同终点，来路不唯一。':h?'异批旁证不能区分。':'同批 '+(v===1?'Y 支持甲。':'Z 支持乙。')),'旁证'+(h?'不同批。':'同批。')+'空白不能当作已证实没有。']);
  entry(318,'制冰与余热两条线','切换二氧化碳状态，拖回收份数。旋转粒子示意看身份是否变了。',[R('粒子视角',0,90,10,'°',5)],(v,k,q)=>[
    frame()+r(4,j=>co2(91+(j%2-.5)*(k?78:53),72+(Math.floor(j/2)-.5)*(k?70:36),.56,q))+
    tank(196,23,126,101,v/80,teal)+grip(325,122-97*v/80,0,-97/80,true)+text(260,146,pct(v/80*100))+
    text(85,145,'CO₂ · '+name(318,1,k))+select(318,1,k,174,2,164)+rail(2,q,0,90,174,199,136),
    name(318,1,k)+' CO₂，视角 '+q+'°。回收 '+v+' / 80 ＝ '+pct(v/80*100)+'。','状态改变是物理变化，回收比例需要独立热量账。']);
  entry(322,'间距改变还是粒子重组','拖上排分散度。点击乙组回看重组前后。示意字母是虚构粒子。',[C('乙组记录',['之前','之后'],1)],(v,k,h)=>[
    frame()+r(4,j=>waterMol(180+(j-1.5)*(42+.47*v),42,17,.63))+
    r(4,j=>dotName(101+j*49+(h?(j%2?15:-15):0),108,h?j%2?'丁':'丙':'乙',h?j%2?teal:blue:plum))+
    target(24,k?108:42,13)+select(322,1,k,171,2,168)+trackR(322,0,v,171,191,144),
    '甲分散度 '+v+'%，H₂O 未变。乙'+(h?'出现丙、丁。':'仍为原物质。'),'当前看'+name(322,1,k)+'。用不同粒子种类表示新物质证据，不按图推算化学计量。']);

  entry(339,'水在证据链的哪一端','拖阅读方向，切换史料。点开液滴的身份资料，再看哪些推断有依据。',[C('液滴记录',['仅外观','有鉴定'])],(v,k,h)=>[
    frame()+by([0,1],(_,j)=>at(82+190*j,76,j?(k?drop(0,0,2.4):r(3,m=>at(0,m*28-28,dotName(-12,0,m?'H':'O',m?slate:blood,13)+dotName(12,0,m?'H':'O',m?slate:blood,13)))):(k?glass(0,-41,1):waterMol(0,0,0,1.5))))+
    (v===1?arrow(124,77,220,77):arrow(220,77,124,77))+text(85,136,k?'原记录':'原物质 · 水')+
    choice(2,h,h?'有鉴定':'仅外观',271,136,121)+select(339,1,k,173,2,181)+trackR(339,0,v,173,207,127),
    (v===1?'顺读。':'逆查。')+(k?h?'鉴定记录支持水的身份。':'液滴外观不足以认定是水。':'水是原物质，可由生成物追查元素组成。'),'液滴资料'+(h?'有独立鉴定。':'只有外观。')+'图示不表示实际操作。']);
  entry(356,'俗称中的字和微粒组成','拖动标签，切换名称与组成。成组计数，留意离子电荷。',[R('计数单位',1,2,1,'组')],(v,k,n)=>[
    frame()+saltLabel(89,36,v,k?'碳酸钠':'俗称 · 纯碱','Na₂CO₃ · 盐')+
    r(n,j=>at(257,46+j*63,dotName(-45,0,'Na⁺',plum)+dotName(-11,0,'Na⁺',plum)+dotName(40,0,'CO₃²⁻',teal,27)))+
    select(356,1,k,170,1,160)+rail(2,n,1,2,170,194,143),
    '展开 '+v+'%。'+(k?'碳酸钠是盐。':'纯碱是俗称。')+'示意 '+2*n+' 个 Na⁺ 对应 '+n+' 个 CO₃²⁻。','元素与离子组成比名称里的“碱”更能说明类别。']);
  entry(366,'给晶体补上身份标签','点晶体、拖标签并转动视角。白色样品身份未知，蓝色胆矾有明确类别。',[R('转角',0,90,15,'°',5)],(v,k,q)=>[
    frame()+saltLabel(93,31,v,k?'蓝色':'白色',k?'胆矾 · 盐':'身份未给')+
    tap(1,1-k,at(261,78,p('M-37 -27L7 -48L44 -24L34 26L-13 45L-49 18Z',k?blue:paper,slate,2)+
      p('M-37 -27L3 -4L44 -24L34 26L-13 45L3 -4L-37 -27Z','#17334b33',slate),1,q))+
    select(366,1,k,175,2,172)+rail(2,q,0,90,175,196,138),
    '标签 '+v+'%，视角 '+q+'°。'+(k?'蓝色胆矾属于盐，足以否定所有盐都白色。':'白色不能独立确认物质属于盐。'),'从另一个角度重拍不能代替身份资料。']);
  entry(367,'瓶身与配料有何区别','拖到配料行，切换商品。打开化学式，对照水与酸两项。',[C('化学式',['藏起','展开'])],(n,k,h)=>{
    const s=n===1?'水':k?'碳酸':'醋酸';
    return [frame()+glass(65,23,5)+text(65,125,name(367,1,k))+r(2,j=>tap(0,j+1,tag(220,37+52*j,j?(k?'碳酸':'醋酸'):'水',125,n===j+1?teal:slate)))+
      grip(136,37+52*(n-1),0,52,true)+choice(2,h,h?n===1?'H₂O':k?'H₂CO₃':'CH₃COOH':'查式',220,133,120)+select(367,1,k),
      name(367,1,k)+'，第 '+n+' 行为'+s+'。'+(h?'已展开式子。':'仅见名称。'),'商品含有多种成分，不能把配料名当作整瓶身份。'];
  });
  entry(373,'两份酸的资料共同支持什么','点样品、切两种性质，再让乙的颜色记录缺失。空白是否等于无色？',[C('乙颜色页',['缺测','有记录'])],(k,m,h)=>[
    frame()+r(2,j=>tap(1,j,at(92+j*176,12,beaker(-39,8,78,92,61,k?(j?h?sky:muted:ice):ice)+
      (k?tag(0,67,j?h?'另有颜色':'未记':'无色',92):dotName(0,62,'H⁺',blood,21))+(m===j?bar(-37,106,74,4,ochre):'')+text(0,127,'甲乙'[j]))))+
    select(373,0,k,172,1,160)+tabs(2,h,['乙缺测','乙有记录'],172,167,189),
    '查看'+'甲乙'[m]+(k?'颜色栏。'+(h?'记录不同，颜色不是共同特征。':'乙缺测，不能推广。'):'离子栏。两种酸溶液均列出 H⁺。'),'乙的附加资料'+(h?'给了颜色。':'未给颜色。')+'共同特征须由两份记录支持。']);

  entry(382,'贝壳主成分还剩多少','图中百分数全部是假设。点对象换资料，拖贝壳质量与假设含量。',[R('贝壳模型',20,100,50,'g',10)],(v,k,n)=>[
    shore(54)+tap(1,(k+1)%3,at(80,76,k===0?r(9,j=>at(0,30,p('M0 0Q-19 -76 0 -76Q19 -76 0 0Z',ivory,ochre,1.2),1,(j-4)*14)):
      k===1?r(4,j=>at(j*20-40,39,p('M0 0q-22 -29 0 -47t0 -42q39 34 0 89Z',leaf,pine))):r(5,j=>at(j*24-50,42,p('M0 0V-58M0 -27L-14 -46M0 -42L11 -57','none',sand,7),1,(j-2)*8))))+
    panel(155,22,187,'贝壳模型 · '+n+' g','CaCO₃ '+fmt(v*n/100)+' g')+bar(157,97,1.82*n,17,ivory)+bar(157,97,.0182*n*v,17,ochre)+
    select(382,1,k,143)+rail(0,v,65,99,178,24,132)+rail(2,n,20,100,178,198,135),
    '贝壳假定占 '+pct(v)+'，其他成分 '+fmt(n*(100-v)/100)+' g。'+['“主要”允许有杂质。','海带产量另查。','珊瑚生态另查。'][k],'不能从图片推算真实比例。']);
  entry(385,'矿石里铁的存在形式','点矿样，分开元素检测和物质形式。改变图中示意计数单位。',[R('计数组数',1,3,1)],(v,k,n)=>[
    frame()+tap(0,1-v,stone(84,63,v?teal:ochre,5*n))+text(83,132,name(385,0,v))+
    (v?dotName(251,67,'Cu',berry,25):dots(251,63,[['Fe',2*n],['O',3*n]]))+
    text(251,132,k?v?'形式待核':'Fe₂O₃':'只看元素')+select(385,1,k,175,5,155)+rail(2,n,1,3,175,185,149),
    '示意 '+n+' 组。'+(v?'只知含铜，存在形式未给。':'赤铁矿主要成分中铁和氧原子数之比为 2∶3，铁呈化合态。'),'当前看'+name(385,1,k)+'。元素存在不能推定矿石纯净。']);
  entry(388,'Fe、O 和 Cl 都出现在哪里','点化学式，再在两行比较同种元素。拖倍数查看计数比例。',[R('式子倍数',1,3,1)],(v,k,n)=>{
    const m=[[2,3,0],[1,0,3]];
    return [frame()+r(2,j=>tap(0,j,tag(69,43+j*67,j?'FeCl₃':'Fe₂O₃',110,v===j?teal:slate)+
      by(m[j],(z,q)=>at(164+73*q,36+j*67,z?amount(0,0,['Fe','O','Cl'][q],n*z,.85):dash(-12,0,12,0)))))+
      target(164+k*73,36+67*v,22)+select(388,1,k,172,2,188)+rail(2,n,1,3,172,214,116),
      n+' 份'+name(388,0,v)+'式中，'+name(388,1,k)+' 计 '+n*m[v][k]+'。两式各含两种元素。','Cl 为一个元素符号，l 是小写字母。'];
  });
  entry(402,'海盐关系图的箭头朝哪','拖标记沿图走一遍，再翻转阅读方向，核对“来自”和“属于”。',[C('方向',['顺读','逆查'])],(v,k,h)=>{
    const x=h?289-2.18*v:71+2.18*v;
    return [shore(125)+hint(k?'类别 · NaCl 属于盐':'原料 · 海水可得到海盐')+
      (k?dotName(58,72,'NaCl',navy,32)+tag(293,73,'盐类',94):beaker(30,39,59,68,37)+stone(289,76,ivory))+
      arrow(h?289:71,134,h?71:289,134,paper,3)+grip(x,134,0,h?-2.18:2.18)+select(402,1,k,177,1,169)+tabs(2,h,['顺读','逆查'],177,185,169),
      name(402,1,k)+' · '+(h?'逆查':'顺读')+' '+v+'%。'+(k?'氯化钠是盐类的一种。':'海水是获得海盐的原料。'),'原料关系与类别关系不能互换。'];
  });
  entry(408,'商品名、成分名和类别名','点三层索引，拖动食盐商品中假设的其他成分比例。',[R('其他成分',0,5,2,'%')],(v,k,n)=>[
    frame()+r(3,j=>tap(0,j,tag(66+114*j,25,labels(408)[j],101,j===v?teal:slate)))+
    arrow(73+113*v,44,179,67)+tag(178,86,[ '食盐商品','NaCl',['NaCl','Na₂CO₃','NaHCO₃'][k]][v],122)+
    bar(29,116,302,14,tan)+bar(29,116,3.02*(100-n),14,blue)+rail(2,n,0,5,145)+select(408,1,k),
    ['食盐是商品称呼。','主成分为氯化钠。','这里列举盐类。'][v]+name(408,1,k)+'也属盐。','示例其他成分占 '+pct(n)+'，不可把整件商品与某一化学式等同。']);

  entry(415,'分步账里的中间物质','横拖两排计数。切换抵消视图，只划掉同列能配对的项。起初没有乙。',[],(n,k,h)=>[
    frame()+hint('同列配对 · 产生与消耗各一份')+by([n,k],(v,j)=>text(42,56+65*j,j?'消耗':'产生',70)+
      tiles(84,37+65*j,v,8,32,32,j?ochre:teal,4)+grip(84+32*v,70+65*j,j,32))+
    r(Math.min(n,k),t=>h?dash(99+32*t,33,99+32*t,134,berry):'')+select(415,2,h),
    '产生 '+n+'，消耗 '+k+'。'+(k>n?'用量超出本步来源。':k===n?'正好抵消，可略去中间物质。':'净余乙 '+(n-k)+'。'),h?'划去 '+Math.min(n,k)+' 对。':'两列分别记账。']);
  entry(420,'组分分栏与韧性评级','档位是假想目录。比较第 1–4 档与第 5–8 档两组，再展开韧性。',[],(n,k,h)=>[
    frame()+hint('甲固定第 2 档 · 乙 '+n+' 档')+tiles(36,46,4,4,36,23,blue)+tiles(180,46,4,4,36,23,jade)+
    pin(90,42,'甲')+grip(54+36*(n-1),77,0,36)+text(50,125,'韧性')+tiles(106,104,5,5,42,24,paper)+
    (h?tiles(106,104,k,5,42,24,tan)+dash(231,99,231,135,blood):'')+grip(127+42*(k-1),141,1,42)+select(420,2,h),
    '乙 '+n+' 档，'+(n<=4?'同组。':'不同组。')+'乙设 '+k+' 级。'+(h?'与甲相比，'+delta(k-3,' 级')+'。':'目录缺评级。'),'不能从组分一栏直接推出韧性。']);
  const substances=[
    ['O₂',[['O',2]]],['NaCl',[['Na'],['Cl']]],['MgO',[['Mg'],['O']]],['CaCO₃',[['Ca'],['C'],['O',3]]],
    ['O₂ 与 N₂',[['O',2],['N',2]],1],['CO₂',[['C'],['O',2]]],['CuO',[['Cu'],['O']]],['O₂ 与 CO₂',[['O',4],['C']],1],
    ['H₂O',[['H',2],['O']]]];
  const oxide=(q,h,idx)=>{
    const [f,atoms,mix]=substances[q],a=[!mix,atoms.length===2,atoms.some(s=>s[0]==='O')],hs=['单一物质','两种元素','含氧'];
    return [tag(69,53,f,124)+dots(244,42,atoms)+checkRow(idx,h,hs,a,97),
      f+'，'+hs[h]+(a[h]?'符合。':'不符。')+(a.every(Boolean)?'属于氧化物。':'不属于氧化物。')];
  };
  entry(423,'氧化物的三项条件','切换成分，点击条件条查看判定依据。混合例每种式子各取一份。',[C('要查条件',['纯净物','元素数','氧元素'])],(v,k,h)=>{
    const [g,s]=oxide(v+4*k,h,2);
    return [frame()+g+select(423,0,v,149)+select(423,1,k),s,'元素数指种类。混合物整体不能归为一种氧化物。'];
  });
  entry(424,'透明气体里的分子种类','拖氮气分子个数，观察 8 个位置。点外观，切换每份样品的视角。',[R('视角',-45,45,10,'°',5)],(v,k,n)=>[
    frame()+r(8,j=>at(57+j%4*82,42+63*Math.floor(j/4),k?d(0,0,22,ice):
      r(2,m=>dotName(-13+m*26,0,j<v?'N':'O',j<v?blue:blood,15)),1,n-j*14))+
      trackR(424,0,v,148)+select(424,1,k,178,3,178)+rail(2,n,-45,45,178,204,130),
    '模型 '+v+' 个 N₂、'+(8-v)+' 个 O₂，'+(!v||v===8?'只有一种物质。':'混合物。')+'视角 '+n+'°。',k?'只看外观不能确认纯度。':'按分子种类判断，朝向不影响类别。']);
  entry(425,'拉开展品逐件归类','拖分解距离，点选部件，再调已查记录数。清单依次登记三件。',[],(v,k,n)=>{
    const a=['合金','无机非金属','合成高分子'];
    return [frame()+hint(n>k?name(425,1,k)+' · '+a[k]:'所选部件待核')+
      by([b(-49,-33,98,66,'none',8,slate,9),b(-49,-32,98,64,'#8dcceeb5',8,blue),tiles(-42,-27,48,8,11,10,ochre,2)],(g,j)=>
        tap(1,j,at(180+(j-1)*23*v,78,g+(k===j?target(0,0,21):''))))+select(425,1,k,140)+rail(0,v,0,5,177,21,136)+rail(2,n,0,3,177,199,136),
      '拉开 '+v+' 格。已查 '+n+' 件。'+name(425,1,k)+(n>k?'属于'+a[k]+'。':'未登记。'),'一个部件的类别不能代替整件物品的材料清单。'];
  });
  entry(427,'看见浑浊和证实反应','点击两张照片，调放大倍率。点开独立鉴别页，查清照片能否证明是否反应。',[R('观察倍率',1,3,1,'倍')],(v,k,h)=>[
    frame()+r(2,j=>tap(0,j,at(91+177*j,0,beaker(-49,26,98,93,65,ice)+
      (j?l(-19,59,-19,114,paper,h):r(17,n=>d(-39+17*n%73,61+19*n%49,h,tan)))+
      (v===j?target(0,82,17+h*8):'')+text(0,142,j?'乙 · 澄清':'甲 · 浑浊'))))+
      select(427,1,k,177,1,165)+rail(2,h,1,3,177,194,138),
      name(427,0,v)+' · '+h+' 倍，'+(v?'无可见沉淀。':'见浑浊。')+(k?'鉴别页记录两者均有新物质。':'照片不能确认反应。'),'发生反应可以没有可见沉淀，需核实新物质。']);

  entry(443,'同属碱，溶解上限一样吗','拖资料展开进度。点同温同水量的示意对照，读独立性质记录。柱长只表示相对大小。',[C('碱性记录',['未核','另有记录'],1)],(v,k,h)=>[
    frame()+by(['NaOH','Ca(OH)₂'],(s,j)=>at(90+180*j,0,text(0,23,k?j?'熟石灰':'苛性钠':s)+
      b(-55,42,110,23,paper)+bar(-55,42,(j?.12:1.1)*v,23,j?blue:teal)+
      (h?dotName(0,101,'OH⁻',plum,21):pin(0,101,'?'))))+rail(0,v,0,100,141)+select(443,1,k,177,4,180)+tabs(2,h,['未核','另有'],177,191,164),
    '资料展开 '+v+'%。'+(k?'俗名与化学名称要去重。':'同温同水量下氢氧化钙溶得少。')+(h?'两者水溶液都有碱性。':'未附碱性记录。'),'溶解得少不能推为没有碱性。']);
  entry(444,'复合调味品的配料清单','点配料查看组成，再对比有机物与无机物。拖式子倍数核元素数。',[R('计数组数',1,3,1)],(v,k,n)=>{
    const ids=k?[2,3,1]:[0,1,2],names=['蔗糖','氯化钠','水','醋酸'],i=ids[v],q=i===0||i===3;
    return [frame()+by(ids,(a,j)=>tap(0,j,tag(68,35+j*48,names[a],110,v===j?teal:slate)))+
      text(239,22,['C₁₂H₂₂O₁₁','NaCl','H₂O','C₂H₄O₂'][i])+
      dots(240,66,[[['C',12],['H',22],['O',11]],[['Na'],['Cl']],[['H',2],['O']],[['C',2],['H',4],['O',2]]][i].map(([s,t=1])=>[s,n*t]))+
      text(240,134,q?'有机物':'无机物')+select(444,1,k,174,2,171)+rail(2,n,1,3,174,194,137),
      name(444,1,k)+'，'+names[i]+'为'+(q?'有机物。':'无机物。'),'计数单位 '+n+' 份。分类针对具体成分，不能以商品整体替代。'];
  });
  entry(448,'名称、化学式和类别','点产品和成分，切换标签。对比式中反映类别的结构。',[C('显示层',['商品','成分'])],(v,k,h)=>{
    const s=['醋酸','氢氧化钙','氯化钠'][v],u='酸碱盐'[v];
    return [frame()+select(448,0,v,26)+tap(2,1-h,h?by([['CH₃COO⁻','H⁺'],['Ca²⁺','2 OH⁻'],['Na⁺','Cl⁻']][v],(a,j)=>dotName(47+j*68,94,a,j?teal:slate,30)):glass(86,56,v?5:1))+
      arrow(149,93,193,93)+tag(263,93,k?['CH₃COOH','Ca(OH)₂','NaCl'][v]:s,127)+text(263,133,'属于'+u)+
      select(448,1,k,176,2,180)+tabs(2,h,['商品','成分'],176,182,174),
      name(448,0,v)+'的指定成分为'+s+'，属于'+u+'。'+(h?'示意离子关系。':'商品名不是化学类别。'),'当前按'+name(448,1,k)+'显示。醋酸为弱酸，溶液中还存在大量醋酸分子。'];
  });
  entry(455,'测物性还是核对变化','点属性看记录，拖翻页游标区分性质描述和观察。',[R('样品数',1,3,2,'件')],(v,k,n)=>[
    frame()+r(n,j=>at(67+111*j,54,block(0,0,68,43,muted)+(v===2?r(k*4,z=>d(-22+z*13%50,-14+z*17%27,5,ochre)):v?arrow(-40,0,42,0,blue,3):text(0,5,'m / V'))))+
    hint([k===1?'可由质量和体积计算':'已有密度读数',k===1?'能导电':'仪表有示值',k===1?'容易生锈':'已有锈迹'][v],111)+select(455,0,v,142)+
    rail(1,k,1,2,179,26,123)+rail(2,n,1,3,179,201,136),
    n+' 件，页 '+k+'，'+name(455,0,v)+(v===2?'需借化学变化表现。':'属物理性质。'),'“易生锈”说明性质，“已生锈”记录一次变化。']);
  entry(482,'液滴里还是同一种分子吗','跟踪 20 个水分子。拖凝入个数，再改变气态部分分布，核总数。',[R('气态间距',21,32,27,'格')],(n,u)=>[
    frame()+b(175,12,175,132,ice,52)+r(20,j=>{
      const hit=j<n,i=hit?j:j-n;
      return waterMol(hit?198+i%5*31:81+(i%5-2)*u,hit?33+Math.floor(i/5)*29:28+Math.floor(i/5)*32,(j*83)%360,.34);
    })+text(86,151,'气态 '+(20-n))+text(263,154,'液滴 '+n)+rail(0,n,0,20,179,21,133)+rail(1,u,21,32,179,201,133),
    n+' 个凝入，气态 '+(20-n)+' 个，共 20 个 H₂O。','间距设 '+u+' 格，只改变分布，分子种类不变。图形不按真实密度比例。']);

  entry(497,'样品质量与企业排放','拖样品体积及排放登记期数。切换到单位体积，查有无随容器改变。',[],(n,k,m)=>{
    const a=[4,6,3,5];
    return [frame()+b(13,130-n*21,140,n*21,paper,5,slate)+r(n,j=>co2(82,119-21*j,.53))+
      text(82,149,m?'1.8 g/L':fmt(1.8*n)+' g')+by(a,(z,j)=>tap(1,j+1,bar(176+j*42,130-z*17,32,z*17,j===k-1?jade:sea)+text(192+j*42,146,z+' t',40)+(k===j+1?spot(192+j*42,130-z*17,orange):'')))+
      trackR(497,0,n,177,23,105)+select(497,2,m,177,140,217),
      n+' L 质量 '+fmt(n*1.8)+' g，第 '+k+' 期 '+a[k-1]+' 吨。'+(m?'同温同压，每升 1.8 g。':'质量随样品体积改变。'),'企业排放总量和同温同压下气体的单位体积质量分别统计。'];
  });
  entry(498,'升华后去了哪里','拖升华质量，再改变称量边界。图标只说明身份，质量看底部条带。',[C('计入范围',['只称固体','含全部气体'])],(v,k)=>[
    frame()+b(16,14,329,123,k?ice:pale,9,k?blue:muted,k?3:1)+
    r(Math.ceil(v/6),j=>co2(49+64*(j%5),39+37*Math.floor(j/5),.6,21*j))+
    bar(30,128-(60-v)*.5,297,(60-v)*.5,sky)+(v<60?text(182,122,'固态 CO₂'):'')+
    bar(27,146,306,10,muted)+bar(27,146,v*5.1,10,teal)+grip(27+v*5.1,151,0,5.1)+tabs(1,k,['只称固体','含全部气体'],180),
    '升华 '+v+' g，剩 '+(60-v)+' g。边界内计入 '+(k?60:60-v)+' g。','升华前后都是二氧化碳。系统没有物质进出时总质量不变。']);
  entry(511,'二氧化碳的四份变化记录','点变化类型，再切前后状态。拖开图层查看物质标签。',[R('展开度',0,100,70,'%')],(v,k,n)=>{
    const t=v===2?'有碳酸生成':v===3?'生成有机物等':'仍是 CO₂',w=(v===0?k:v===1?!k:1)?84:44;
    return [frame()+select(511,0,v,27)+(v>1&&k?tag(180,83,t,158):r(3,j=>co2(180+w*(j-1),79,.53)))+
      bar(16,122,3.28*n,10,v>1?ochre:teal)+text(181,151,n>=50?k?t:'起点含 CO₂':'标签待展开')+select(511,1,k,178,3,156)+rail(2,n,0,100,178,180,154),
      name(511,0,v)+'，'+(k?t:'查变化前')+'。展开 '+n+'%。',v<2?'只变状态或间距，物理变化。':'依据新物质记录，属于化学变化。'];
  });
  entry(543,'六张变化画面的分类','拖已读数量，点类别。图标分别表示三例形变、两例物态变化、一例锈蚀。',[C('身份标记',['隐藏','显示'])],(v,k,h)=>{
    const a=[0,0,0,1,1,2],g=[l(-16,-9,16,9,slate,6),block(0,0,42,12),block(-9,-8,14,23)+block(13,4,14,23),drop(0,0),block(0,0,31,30,ice),stone(0,0,ochre)];
    return [frame()+by(a,(z,j)=>tap(1,z,at(65+115*(j%3),45+63*Math.floor(j/3),b(-46,-27,92,53,paper)+
      (j<v?at(0,0,g[j],j===5?.6:1):pin(0,0,'?'))+(h&&j<v?pin(33,-13,z===2?'新':'同'):'')+(z===k&&j<v?target(0,0,23):''))))+select(543,1,k,148)+trackR(543,0,v,182),
      '已读 '+v+' 张，'+name(543,1,k)+' '+a.slice(0,v).filter(z=>z===k).length+' 张，物理变化 '+Math.min(5,v)+' 张。',h?'同指原物质，新指有新物质生成。':'按已读范围计数，先核实物质身份。'];
  });
  entry(556,'透明水样中的离子','拖正负离子组数，切到粒子层。位置可分开，组数只表示比例。',[R('离子错位',0,36,18,'格')],(v,k,n)=>[
    frame()+beaker(23,13,312,128,101,ice)+(k?r(4,j=>waterMol(67+74*j,83,30*j,.69))+
    r(v,j=>dotName(61+j*99,51,'Na⁺',plum,15)+dotName(66+j*99+n,121,'Cl⁻',pine,15)):hint('外观透明',97))+
    select(556,1,k,174,3,137)+rail(0,v,0,3,174,160,67)+rail(2,n,0,36,174,253,77),
    '设 '+v+' 组正负离子，位移 '+n+' 格。'+(k?v?'样品含其他物质，是混合物。':'模型中只含水分子。':'透明不足以证实纯净。'),'离子分散在溶液中，图中组数不表示形成了成对的盐分子。']);

  entry(573,'氧化物条件与含氧反例','拖动卡号，点条件行，再点加入碳酸钙对照。',[C('着重核对',['纯净物','两种元素','含氧'],1)],(v,k,h)=>{
    const [g,s]=oxide([8,0,1][v-1],h,2);
    return [frame()+g+(k?hint('对照 CaCO₃ · 3 种元素',153):'')+trackR(573,0,v,177,24,134)+select(573,1,k,177,177,179),
      '第 '+v+' 张，'+s,k?'CaCO₃ 含氧但不止两种元素。':'前三张中只有水符合。'];
  });
  entry(575,'索引词与正文反应模型','点英文词和正文，拖图解从反应物到生成物。图标只表示类别。',[],(k,h,n)=>{
    const a=h?['酸','碱','盐','水']:['单质甲','化合物乙','单质丙','化合物丁'];
    return [frame()+tap(0,1-k,tag(180,22,name(575,0,k),275)+pin(k?23:338,22,'↔'))+by(a,(s,j)=>j<2||n===3?tag(j<2?78:285,j%2?107:63,s,110,j<2?blue:jade):'')+
    (n>1?arrow(139,85,223,85):dash(139,85,223,85))+select(575,1,h,143)+trackR(575,2,n,179),
    name(575,0,k)+' · 第 '+(h?88:14)+' 页，图解 '+n+'。'+(k===h?'正文与索引匹配。':'索引与正文不符。'),h?'酸与碱生成盐和水，属于中和反应。':'一种单质和一种化合物生成另一单质和另一化合物，属于置换反应。'];
  });
  entry(586,'空白栏能记作没有变化吗','拖已核同一和已核新物质记录数，点格子定位身份栏。共十条。',[R('已核新物质',0,2,2,'条')],(v,k,n)=>[
    frame()+r(10,j=>{
      const z=j<v?0:j>=10-n?1:2;
      return tap(1,z,at(52+j%5*64,40+55*Math.floor(j/5),dotName(0,0,['同','新','?'][z],[teal,berry,slate][z],18)+(k===z?target(0,0,22):'')));
    })+select(586,1,k,139)+rail(0,v,0,8,178,22,134)+rail(2,n,0,2,178,202,134),
    '同一 '+v+'，新物质 '+n+'，待查 '+(10-v-n)+'。查看'+name(586,1,k)+'。','两份照片没有色差，仍可能一份已证实成分相同，另一份未核。']);
  entry(590,'从一种物质查用途，还是从产品查成分','拖左列定位，点开整表对照其他连线。字母只表示索引。',[],(n,k,h)=>{
    const a=k?[[0,1,2],[0],[1,2]]:[[1,2],[0,2],[1]],y=j=>28+j*48;
    return [frame()+by(a,(row,j)=>h||j===n-1?by(row,u=>arrow(104,y(j),252,y(u),j===n-1?jade:muted,3)):'')+
      r(3,j=>tap(0,j+1,tag(58,y(j),(k?'产品':'酸')+'甲乙丙'[j],92,n===j+1?teal:navy))+tag(303,y(j),(k?'成分':'领域')+(j+1),95))+
      grip(124,y(n-1),0,48,true)+select(590,1,k,174,3,200)+select(590,2,h,174,207,151),
      '第 '+n+' 项有 '+a[n-1].length+' 个'+(k?'成分':'用途')+'。查看'+name(590,2,h)+'。','同一物质有多种用途，不表示它是混合物。'];
  });
  const nutrients=['油脂','水','蛋白质','糖类','矿物质','维生素'];
  entry(597,'六项营养物质怎样归类','拖整理进度，点分类口径，比较已整理总数与该类小计。',[C('显示',['分流','原序'])],(v,k,h)=>{
    const org=j=>j!==1&&j!==4,num=nutrients.slice(0,v).filter((s,j)=>org(j)===!!k).length;
    return [frame()+by(nutrients,(s,j)=>{
      const a=org(j),x=57+(h?j%3*121:(a?j===5?3:j===0?0:j-1:j===1?0:1)*81),y=h?45+68*Math.floor(j/3):a?111:47;
      return tap(1,+a,tag(x,y,j<v?s:'未读',77,j<v?(a?jade:blue):slate)+(j<v&&a===!!k?bar(x-30,y+17,60,4,tan):''));
    })+select(597,1,k,173,4,173)+trackR(597,0,v,173,209,122),
    '整理 '+v+' 张，'+name(597,1,k)+' '+num+' 张。'+(h?'按原序。':'按类别分流。'),'水和矿物质归无机类，其余四类为有机类。'];
  });

  entry(619,'一个物件的三条档案','点物件换材料，拖指针沿分支查记录。点开实物表面与内部的放大图。',[C('观察',['外形','局部'])],(n,k,h)=>{
    const s=(k?['铁制品','锈蚀变化','废铁回收']:['合金边框','性能资料','回收去向'])[n-1];
    return [frame()+tap(2,1-h,b(35,35,92,83,k?slate:ice,4,navy,4)+
      (h?tiles(40,47,24,6,14,16,k?ochre:blue,3):b(47,47,68,58,pale,1)))+
    r(3,j=>tap(0,j+1,arrow(129,77,214,27+51*j,n===j+1?teal:muted,n===j+1?4:2)+tag(282,27+j*51,['材料','性质与变化','资源利用'][j],128)))+
    select(619,1,k,174,6,162)+trackR(619,0,n,174,194,135),
    '查'+s+'，'+(h?'局部图':'外形图')+'只是线索。',['材料身份需要组成资料。',k?'核对锈蚀产物。':'同尺寸比较质量、硬度与抗变形能力。','核回收台账与实际再用质量。'][n-1]];
  });
  entry(620,'一块矿样中的碳酸钙','拖杂质比例，换矿样，点开主成分计数。',[C('观察层',['矿样','组成式'])],(v,k,h)=>{
    const a=k?60:80,z=a*v/100;
    return [frame()+tap(2,1-h,h?dots(173,63,[['Ca'],['C'],['O',3]]):stone(178,69,ivory,Math.round(v*.6)))+
      hint('主要成分 CaCO₃ · '+(h?'计数比':'天然矿样'))+bar(27,122,306,18,jade)+bar(27,122,3.06*v,18,ochre)+
      select(620,1,k,176,3,166)+trackR(620,0,v,176,198,132),
      a+' g × '+v+'% ＝ '+fmt(z)+' g 杂质，CaCO₃ '+fmt(a-z)+' g。'+(h?'式中计数 1∶1∶3。':'图中斑点不代表实测含量。'),'化学式表示一种物质，矿样是具体材料。'];
  });
  entry(623,'一张组成式能画出几种模型','拖方位角，比较两种 XY₂ 假想结构的投影。视线重合时换角度。',[],(a,k,h)=>{
    const x=67*cos(a),y=k?41:0;
    return [frame()+hint(h===2?'另有结构证据':h?'组成 XY₂':'仅看模型')+at(180,86,
      l(0,-y/2,x,y/2,slate,5)+l(0,-y/2,-x,y/2,slate,5)+dotName(-x,y/2,'Y',blue,17-4*sin(a))+
      dotName(0,-y/2,'X',navy,20)+dotName(x,y/2,'Y',teal,17+4*sin(a)))+
      (h?dots(302,67,[['X'],['Y',2]],.83):'')+(h===2?bar(283,105,47,5,tan):'')+
      select(623,2,h,145)+select(623,1,k,178,2,143)+trackR(623,0,a,178,178,157),
      '旋转 '+a+'°，'+name(623,1,k)+'模型。'+name(623,2,h)+'。','组成式不能单独判定排列。真实结构要查独立证据。'];
  });
  entry(626,'颜色相同能否还原身份','拖三帧观察点，点鉴定页切换假设。用色片下的编号核对首末样品。',[R('显示亮度',40,100,85,'%',5)],(v,k,n)=>[
    frame()+r(3,j=>tap(0,j+1,at(65+115*j,0,dim(beaker(-36,23,72,75,54,j===1?blood:plum),n/100)+
      text(0,121,!k||j===1?'?':j===2&&k===2?'B':'A')+(j===v-1?target(0,65,43):''))))+
    select(626,1,k,149)+rail(2,n,40,100,181),
    '第 '+v+' 帧为'+(v===2?'红色。':'紫色。')+'亮度 '+n+'%。'+['成分待核。','假设首末同为 A。','假设末次已是 B。'][k],'同一组照片与多种身份记录相容，颜色恢复不能独立证明成分恢复。']);
  entry(634,'都是碳，如何连接','拖视角，点原子或连接层，比较片层与中心碳的四面体近邻。',[C('参照线',['隐藏','标近邻'])],(a,k,h)=>{
    const plane=ary(6,j=>[49*cos(j*60),49*sin(j*60)*cos(a)]),tet=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(([x,y,z])=>[35*x,35*(y*cos(a+12)+z*sin(a+12))]);
    return [frame()+by([plane,tet],(pts,j)=>at(92+j*176,83,
      (k?j?by(pts,([x,y])=>l(0,0,x,y,slate,4)):poly([...pts,pts[0]],slate,4):'')+
      by(pts,([x,y])=>d(x,y,11,navy,paper,1.3))+(j?dotName(0,0,'C',berry,13):'')+(h?target(...pts[0],15):'')+
      text(0,69,j?'中心碳的四个近邻':'石墨层内六元环')))+select(634,1,k,179,2,145)+trackR(634,0,a,179,170,155),
      a+'° · '+name(634,1,k)+'。'+(h?'标记一个碳位点。':'观察投影。'),'图示均为局部。石墨每个碳在层内连三个近邻，金刚石每个碳连四个近邻。重叠的投影不表示原子减少。'];
  });

  entry(638,'食用“碱”按什么分类','拖开配料页。点商品与成分两层，比较日常称呼和化学类别。',[C('依据',['商品名','配料页'])],(v,k,h)=>[
    frame()+saltLabel(90,35,v,name(638,1,k),k?'含柠檬酸':'主要为 Na₂CO₃')+
      tap(2,1-h,h?dots(263,60,k?[['C',6],['H',8],['O',7]]:[['Na',2],['C'],['O',3]],.86):glass(259,19,k?5:1))+
      select(638,1,k,170,7,164)+tabs(2,h,['商品名','配料页'],170,179,174),
    name(638,1,k)+'展开 '+v+'%。'+(h?k?'果汁可含柠檬酸。':'碳酸钠属于盐。':'单看商品名不能判断类别。'),'食品有多种成分，分类要落到指定成分。']);
  entry(644,'四项有机类与三项主要供能物质','拖分类标准，点击物质。尝试找出只在其中一边的项目。',[C('对照圈',['分开','套合'])],(v,k,h)=>{
    const m=labels(644,1);
    return [frame()+e(h?177:100,80,h?161:88,68,ice,blue,v===1?3:1)+e(h?130:269,80,h?102:82,55,mint,jade,v===2?3:1)+
      by(m,(s,j)=>tap(1,j,tag(h?(j<3?132:283):99,h?(j<3?46+34*j:80):31+j*32,s,99,k===j?navy:slate)+(j===k?spot(h?j<3?91:243:59,h?j<3?46+34*j:80:31+j*32,ochre,4):'')))+
      (h?'':by(m.slice(0,3),(s,j)=>text(268,52+34*j,s)))+trackR(644,0,v,178,21,123)+tabs(2,h,['分开','套合'],176,184,170),
      m[k]+'，'+(v===1?'属于有机物。':k===3?'不属三大主要供能类。':'属于主要供能类。')+(h?'查看包含关系。':'分栏比较。'),'维生素是两种分类结果不同的反例。'];
  });
  entry(647,'纸卡图例能替代目击吗','点虚构图例和现场记录，拖开照片挡板。符号以本页说明为准。',[R('展开',0,100,80,'%')],(v,k,n)=>[
    frame()+tag(79,58,v?'△ 气体':'▼ 固体',125)+arrow(147,58,192,58)+
    (k?at(269,58,k===1?tiles(-35,-27,15,5,16,16,slate):r(9,j=>at(0,0,l(0,9,0,33,tan,4),1,40*j))):pin(269,56,'?'))+
    b(198+n*1.4,21,140-1.4*n,81,muted,2)+grip(198+n*1.4,102,2,1.4)+select(647,0,v,139)+select(647,1,k),
    name(647,0,v)+'为图例，现场'+name(647,1,k)+'，展开 '+n+'%。'+(v===0&&k===1?'现象相符。':'没有对应直接记录。'),'仅凭图例和目击也不能完成物质身份鉴定。']);
  entry(651,'等质量与物质身份','拖开成分条，点两份封闭记录。移动称量误差带，核对两边是否同量。',[R('共同仪表示值偏移',-2,2,0,'g')],(v,k,n)=>[
    frame()+r(2,j=>at(83+194*j,30,(j?k?tiles(-29,4,8,4,16,16,teal):drop(0,21,1.5):block(0,20,48,41,k?slate:ice))+
      tag(0,68,(20+n)+' g',106)+text(0,105,j?k?'新物质':'液态水':k?'原物质':'冰')))+
    b(23+3.14*v,116,314-3.14*v,35,muted,1)+grip(23+3.14*v,136,0,3.14)+select(651,1,k,175,2,177)+rail(2,n,-2,2,175,200,134),
    '两端均读 '+(20+n)+' g，档案展开 '+v+'%。'+(k?'乙另有新物质证据。':'甲只从冰变为液态水。'),'共同示值偏移不改变两边差。质量相等不能独自判别物理或化学变化。']);
  entry(653,'六个时段的供电记录','拖时段。点外供和光照。储能电池只供前三段，其余两种不配储能。',[],(v,n,h,k)=>{
    const on=j=>[j<=3,h,k][v];
    return [frame()+select(653,0,v,22)+r(6,j=>tap(1,j+1,b(17+55*j,52,49,41,on(j+1)?mint:muted,4)+text(41+j*55,79,j+1)))+
      grip(41+(n-1)*55,105,1,55)+choice(2,h,h?'持续供料':'中断供料',65,155,111)+choice(3,k,k?'有光':'无光',163,155,77)+
      arrow(207,155,254,155,on(n)?jade:slate)+lit(302,154,on(n),0,.6),
      '第 '+n+' 段，'+name(653,0,v)+(on(n)?'可供电。':'没有输出。')+name(653,2,h)+'供料，'+name(653,3,k)+'。','储能电池消耗储存的能量，燃料电池依靠持续供料，光伏将光能转为电能。'];
  });
  entry(659,'碎片分开能否说明有新物质','拖开碎片。点击独立的身份核对例，比较只看首末与追踪中间时段。',[C('时点',['首末','含中途'])],(v,k,h,n)=>{
    const c=[ivory,ice,orange][k];
    return [frame()+p('M'+(103-v)+' 17h78l-19 29l19 30l-25 28h-53Z',c,slate,2)+p('M'+(181+v)+' 17h53v87h-78l25 -28l-19 -30Z',c,slate,2)+
      grip(181+v,108,0,1)+select(659,1,k,139)+select(659,2,h,176,4,137)+tabs(3,n,['首末','含中途'],176,173,180),
      name(659,1,k)+'分开 '+v+' 格，外形改变未见新物质证据。另例'+'甲乙'[h]+(n?h?'中途出现新物质。':'中途仍同一。':'只核首末。'),'能否恢复原形不是分类依据，要核实各阶段物质身份。'];
  });

  // Reading a material record requires matching the item, the criterion and the observation.
  const stage=(v,k)=>hint('第 '+v+' 段 · '+k);
  const imgFire=(x,y,q=1)=>at(x,y,p('M0 27Q-33 21 -16 -7L-9 3Q-15 -18 0 -34Q0 -17 14 -9Q34 13 0 27',orange)+
    p('M0 24Q-14 19 3 -7Q18 17 0 24',gold),q);
  const metalBar=(x,y,col=sea,w=130,h=57,num=0,rust=ochre)=>at(x,y,b(-w/2,-h/2,w,h,col,6,slate,2)+
    p('M'+(-w/2+5)+' '+(-h/2+4)+'h'+(w*.6)+'l-'+w*.17+' '+(h-8)+'h-'+w*.43+'Z','#ffffff32')+
    r(num,j=>d(-w*.4+(j*67%(w*.8)),-h*.35+(j*33%(h*.7)),3.6+j%3,rust)));
  const scroll=(x,y,q=1)=>at(x,y,b(-44,-37,88,74,ivory,5,ochre)+r(5,j=>l(-34,-25+j*12,j===4?1:34,-25+j*12,tan,3))+
    b(-52,-43,104,8,sand,3,ochre)+b(-52,34,104,8,sand,3,ochre),q);
  const jar=(x,y,q=1)=>at(x,y,p('M-12 -43H12L10 -18Q36 -16 35 8Q31 29 21 37H-21Q-34 31 -35 8Q-36 -16 -10 -18Z',teal,slate,1.5)+
    r(3,j=>l(-32,4+6*j,32,4+6*j,tan,2))+bar(-23,35,46,7,navy),q);
  const pageNumber=(x,j)=>'甲乙丙丁戊己'[x+(j||0)];
  entry(316,'探月展板能说明哪些事实','拖证据层次，点击两份记录核对编号。示意图不代表真实工程用材。',[],(v,k,h)=>[
    skyBoard()+d(71,72,51,ivory)+r(7,j=>d(42+47*j%61,49+j*23%51,3+j,sand))+
    tap(1,1-k,at(74,72,metalBar(0,0,k?teal:muted,k?54:45,36)+l(-9,18,-22,38,navy,4)+l(9,18,22,38,navy,4)+l(10,0,19,-28,navy,3)+d(19,-28,7,orange)))+
    r(v,j=>tag(246,28+42*j,['应用照片','样件 '+pageNumber(k),'独立分析'][j],147,j===2&&h?berry:slate))+
    choice(2,h,h?'编号不符':'编号一致',76,144,118)+trackR(316,0,v,177),
    '报告'+pageNumber(k)+'，'+(h?'对象不对应。':'编号可追。')+['照片能认应用。','补入样件身份。',h?'分析不可移用。':'可依同号记录查材料变化。'][v-1],'应用目的、使用材料与发生化学变化需要不同证据。']);
  entry(320,'酸性降水与温室效应两条线','拖两种排放记录，点击问题，再与上期各 4 格对照。指数不代表气候归因。',[],(a,z,k,h)=>[
    frame(ice)+by([a,z],(v,j)=>tap(2,j,at(91+177*j,0,cloud(0,35,.85)+(j?co2(0,37,.57):text(0,39,'SO₂ 等'))+
    tiles(-71,89,v,6,24,25,j?orange:blue,2)+(h?dash(25,78,25,123,blood):'')+
    (j===k?j?r(3,q=>arrow(-36+35*q,57,-25+35*q,80,berry)):r(3,q=>drop(-25+25*q,68,.51)):''))))+
    select(320,3,h,140)+twin(320,a,z),
    '两栏 '+a+'、'+z+' 格。'+name(320,2,k)+(h?'相关栏变化 '+mag((k?z:a)-4)+' 格。':'只看本期。'),k?'CO₂ 等温室气体影响辐射平衡。':'SO₂ 和氮氧化物可在大气中转化为酸性物质。']);
  entry(341,'画面亮度能证明燃烧吗','点影像，拖显示亮度，另开所示情境的物质记录。',[C('材料页',['只有照片','另查资料'])],(v,k,h)=>[
    frame(navy)+by([lit(58,69,true,0,.92),imgFire(175,69,1.17),metalBar(293,69,sea,78,49,7)],(s,j)=>tap(0,j,dim(s,(k+1)/11)+(j===v?target(58+117*j,69,39):'')))+
    rail(1,k,1,10,127)+tabs(2,h,['只看画面','查资料'],170,7,348),
    name(341,0,v)+'，画面亮度 '+k+'。'+(h?['灯丝发光可没有燃烧。','该例另有燃烧记录。','锈蚀有新物质但未必明显发光。'][v]:'未核成分。'),'发光本身不足以证明燃烧，也不能用不发光排除化学变化。']);
  entry(343,'古籍线索与现代样品能否接上','拖资料到不同年代阶段。点结构草图与编号，核查资料是否足够。',[],(v,k,h)=>[
    frame()+scroll(62,63,.79)+(v>1?glass(168,22,5):'')+(v===3?arrow(200,65,226,65,h?muted:teal):'')+
    tap(1,1-k,by(k?['X','Y','Y']:['Y','X','Y'],(s,j)=>dotName(246+37*j,66,s,s==='X'?berry:blue,s==='X'?19:15)))+
    text(279,108,v===3?'结构分析':'候选结构')+select(343,2,h,141)+trackR(343,0,v),
    '阶段 '+v+'，'+name(343,1,k)+'，'+name(343,2,h)+'。'+(v<3?'未见结构分析。':h?'不能替代原样品资料。':'可查同号分析。'),'早期记述能给出研究线索，不能直接确定微观结构。']);

  entry(351,'限制与位置能否互换','点图标，拖说明可见部分。再匹配图上地点信息。',[R('所指位置',1,3,2)],(v,k,n)=>[
    frame()+tap(0,1-v,at(80,69,v?pin(0,0,n)+target(0,0,29):imgFire(0,0)+d(0,0,41,'none',blood,5)+l(-29,29,29,-29,blood,5)))+
    r(3,j=>tap(2,1+j,b(169+j*58,31,52,63,paper,4,slate)+(j+1===n?pin(195+j*58,61,n):'')))+
    hint(v?'所示位置':'禁止烟火',139)+b(113+1.36*k,118,136-1.36*k,30,ice,3)+grip(113+1.36*k,148,1,1.36)+select(351,0,v),
    '展开 '+k+'%。'+(v?'位置标注指向 '+n+' 号。':'禁止烟火是行为限制。'),'查 '+n+' 号位置还需定位信息。限制语不提供器材位置。']);
  entry(370,'一件材料能推翻什么说法','点材料与性质。拖核对范围，观察反例与未检验项目。',[R('已核页数',1,5,2,'页')],(v,k,n)=>[
    frame()+select(370,0,v,23)+at(77,90,v?b(-39,-25,78,58,sky,8,slate)+b(-21,-40,42,29,'none',4,slate,4):
      metalBar(0,0,teal,87,39)+arrow(-26,0,26,0,paper))+
    tiles(155,61,n,5,36,33,v===k?jade:muted,4)+text(245,119,k===v?'该项有记录':'跨项待核')+select(370,1,k,172,5,143)+rail(2,n,1,5,172,180,147),
    n+' 页，'+name(370,0,v)+' · '+name(370,1,k)+'。'+(v!==k?'不能移用。':v?'只支持指定条件下可降解。':'导电塑料推翻所有塑料都绝缘。'),'一份反例可以否定全称判断，不能证明全部材料相反。']);
  entry(374,'硬度二者对线，选材还看什么','拖门槛，查看硬度记录。切换轻强要求，打开独立两栏。',[C('另附记录',['缺失','质量与强度'])],(v,k,h)=>[
    frame()+hint(k?'要求轻且强':'同一硬度标尺')+by([3,5],(z,j)=>text(52,62+48*j,j?'该青铜':'铜')+tiles(102,42+48*j,z,7,31,27,j?teal:orange,3))+
    dash(102+v*31,31,102+v*31,136,blood)+grip(102+31*v,136,0,31)+select(374,1,k,175,3,179)+tabs(2,h,['缺项','另有'],175,205,149),
    '铜 3、青铜 5。门槛 '+v+'，硬度达标 '+(+!!(3>=v)+ +(5>=v))+' 件。'+(k?h?'另查质量和强度。':'缺质量和强度。':'仅看硬度。'),'独立资料'+(h?'已附。':'未附。')+'硬度值不能代替强度或质量。']);
  entry(375,'文献轮廓与实物检出能否配对','拖插图比对实物轮廓，点击样品与检测页。缩放只能改变相似程度。',[],(v,k,h)=>[
    frame()+jar(104,75,1)+dim(at(104,75,p('M-14 -44H14L10 -18Q36 -16 35 8Q31 29 21 37H-21Q-34 31 -35 8Q-36 -16 -10 -18Z','none',berry,3),v/100),.89)+
    tap(1,1-k,scroll(256,73,.86)+pin(241+k*36,79,pageNumber(k)))+select(375,2,h,142)+trackR(375,0,v),
    '插图 '+v+'%，展品'+pageNumber(k)+'。'+(!h?'无检测。':h!==k+1?'报告编号不符。':h===1?'甲检出锡。':'乙在该检测中未检出锡。'),'原件成分依据同一展品的分析。文献插图属于线索。']);
  entry(379,'远景能读出哪一处水样的 pH','拖地点与档案期数，点开同号记录。',[],(n,k,h)=>{
    const z=[[7,7,7],[6,8,7],[7,7,7]][n-1][k-1];
    return [shore(84)+b(137,36,85,42,slate)+tiles(145,46,3,3,24,19,sand)+b(198,10,20,35,slate)+
      by(['上游','排口','下游'],(s,j)=>tap(0,j+1,pin(60+j*120,96,j+1)+text(60+120*j,130,s)))+
      target(60+120*(n-1),96,20)+choice(2,h,h?'pH '+z:'只看照片',292,42,95)+twin(379,n,k),
      '第 '+k+' 期，'+['上游','排口','下游'][n-1]+(h?'常温 pH '+z+'，呈'+phSense(z)+'。':'缺仪器记录。'),'工业照片提供场景。是否发生酸碱性变化要核同一位置的可比记录。'];
  });
  entry(384,'三件相似能代表全部吗','点样品，切从单件观察到四件归纳。调可复核的样品数。',[R('已核对',1,4,4,'件')],(v,k,n)=>[
    frame()+r(4,j=>tap(0,j+1,at(55+84*j,71,metalBar(0,0,j>=n?muted:j===3?'#b56c55':sea,66,77)+pin(0,61,j+1)+
      (v===j+1?target(0,0,30):''))))+select(384,1,k,174,3,135)+rail(2,n,1,4,174,161,175),
    '选第 '+v+' 件，已核 '+n+' 件。'+(k?'仅 '+Math.min(3,n)+' 件色泽相似。':v>n?'待查。':v===4?'铜片呈紫红色。':'样品呈银灰色。'),'从有限样品归纳须注明范围。三件相似不能写成全部相同。']);

  entry(389,'斑点数量与身份报告','拖乙片斑点数，选要核查的铜片。报告编号需要完全对应。',[],(v,k,h)=>[
    frame()+r(2,j=>tap(1,j,metalBar(91+j*176,66,'#c68961',140,85,j?v:4,navy)+
      text(91+j*176,133,j?'乙 · '+v:'甲 · 4')+(k===j?target(91+j*176,66,33):'')))+select(389,2,h,155)+trackR(389,0,v,182),
    '选'+pageNumber(k)+'片。乙有 '+v+' 处。'+name(389,2,h)+'。'+(h>k?'另有同号成分证据。':'身份未核。'),'深色斑迹是直接观察，组成要查鉴别。']);
  entry(398,'沿一行一列追查现象','拖金属行和溶液列，点击最后一格更正空白。',[],(n,k,h)=>{
    const a=[1,2,0,1,2,0,2,1,2,1,2,h?2:0],i=(n-1)*4+k-1,s=['待查','变化','未见'];
    return [frame()+r(4,j=>text(111+j*69,18,j+1))+r(3,j=>text(40,50+35*j,pageNumber(j)))+
      r(12,j=>tap(j===11?2:1,j===11?1-h:j%4+1,tag(111+j%4*69,44+35*Math.floor(j/4),s[a[j]],62,[slate,teal,blue][a[j]])))+
      target(111+(k-1)*69,44+35*(n-1),23)+select(398,2,h,147)+twin(398,n,k),
      '金属'+pageNumber(n-1)+'、溶液 '+k+'，'+s[a[i]]+'。末格'+name(398,2,h)+'。','空白暂不判断。未见变化只描述已核条件和时段。'];
  });
  entry(399,'盐田块数与总产档案','点证据层次，再拖等面积田块和总产。前期四块共十二份。',[],(n,m,k)=>[
    frame()+by([4,n],(z,j)=>at(90+175*j,0,tiles(-72,24,z,4,37,32,j?teal:sky,3)+
      text(0,103,k===2?'每块 '+fmt(j?m/n:3,2):k?(j?m:12)+' 份':'未附量')+bar(-72,113,6*(j?m:12),10,k?blue:muted)))+
    select(399,2,k,144)+twin(399,n,m),
    '后期设 '+n+' 块，共 '+m+' 份。'+['仅能排年代。','缺面积口径。','每块 '+fmt(m/n,2)+' 份，与前期相比，'+delta(m/n-3,' 份')+'。'][k],'同期间同面积才可按块比较。图示数目均为假设。']);
  entry(400,'瓶身代号能决定去向吗','拖所查部位，点两个样品和虚构对照表。查同一编号在不同表中的分类。',[],(n,k,h)=>{
    const s=[['PP','PET','PP'],['PP','PET','PET']][k][n-1],j=(n+k+h)%2;
    return [frame()+tap(1,1-k,at(79,10,glass(0,0,5),1.45)+pin(22,27+35*k,pageNumber(k)))+target(78,15+(n-1)*41,14)+
      tag(164,60,s,72)+r(2,t=>b(236+t*61,45,49,70,sky,3,slate)+text(261+t*61,88,t+1))+
      (h?arrow(182,37,256+j*61,35,ochre):'')+select(400,2,h,142)+trackR(400,0,n),
      pageNumber(k)+'的第 '+n+' 处为 '+s+'。'+(h?name(400,2,h)+'指向第 '+(j+1)+' 栏。':'没有分类对照。'),'材料编码与垃圾分类依据不同。示例编号不代表当地规则。'];
  });
  entry(401,'同体积金属的截面如何变化','拖长度倍率。看等宽薄片的厚度或圆丝直径。颜色层为独立绝缘外皮。',[],(v,k,h)=>{
    const q=k?1/v:1/Math.sqrt(v);
    return [frame()+hint('金属体积固定 · 横截面积为原来的 1/'+v)+
      (h?b(28,80-21*q-5,32*v+10,42*q+10,navy):'')+b(33,80-21*q,32*v,42*q,tan,2)+
      (k?b(248,80-21*q,68,42*q,orange,1):d(278,80,21*q,orange,h?navy:slate,h?6:1))+
      grip(33+32*v,113,0,32)+select(401,1,k,159,4,171)+select(401,2,h,159,178,180),
      '长度 '+v+' 倍，'+(k?'等宽厚度':'圆丝直径')+'变为原来 '+pct(q*100)+'。'+(h?'外皮单独标示。':'只看金属。'),'拉丝体现延性，压片体现展性。传输电流还须核对导电性。'];
  });
  entry(404,'海底剖面与矿产身份','拖定位对象，点别层资料。下图只区分相对位置，不按真实水深。',[],(n,k,h)=>{
    const names=['水中镁盐','砂矿','多金属结核','油气'],pt=[[97,57],[50,84],[211,104],[296,130]];
    return [shore(13)+p('M0 26L82 109L244 113L360 89V200H0Z',sand)+p('M0 82L80 128L360 111V200H0Z',tan)+
      by(pt,([x,y],j)=>tap(0,j+1,pin(x,y,j+1)))+target(...pt[n-1],h?29:19)+
      tag(241,36,k?names[n-1]:['海水中','近岸沉积','海床表面','地层内'][n-1],145)+select(404,1,k,173,1,173)+select(404,2,h,173,177,179),
      '点 '+n+'，'+name(404,2,h)+'。'+(k?names[n-1]+'。':'据剖面只定位。'),'位置和组成分栏。获取资源还需核查环境影响。'];
  });
  entry(406,'看台构件的同号测试','点支架编号，拖模拟要求。按资料层数核对能否比较该件。',[],(n,v,k)=>{
    const a=[5,4,7,6,4],z=a[n-1];
    return [frame()+p('M16 58Q180 -23 344 58L333 68Q180 14 26 68Z',navy)+
    by(a,(s,j)=>tap(0,j+1,at(51+j*64,0,
      l(0,48-9*(2-Math.abs(j-2)),0,115,j+1===n?teal:slate,7)+pin(0,61,j+1)+(k===2?tiles(5,120-6*s,s,1,18,6,ochre):''))))+
    dash(24,120-6*v,333,120-6*v,blood)+select(406,2,k,144)+twin(406,n,v),
    n+' 号，要求 '+v+' 格。'+['只有外景。','已列材料，缺测试。','记录 '+z+' 格，'+(z>=v?'覆盖。':'不足。')][k],'选材必须对应部件和指标。课堂模拟不评价场馆的实际承载能力。'];
  });
  entry(407,'整机还是部件台账','点登记对象，拖资料页。拉开示意图中两层核对是否有签收依据。',[R('图层分离',0,100,54,'%')],(v,k,n)=>[
    frame()+tap(0,1-v,at(96-n*.33,67,b(-46,-46,92,95,navy,10)+b(-34,-35,68,65,sky))+
      at(112+n*.71,69,metalBar(0,0,teal,64,51)+coil(-26,0,52,11))+
      target(v?112+n*.71:96-n*.33,68,38))+tap(1,3-k,scroll(288,70,.82)+(k===2?spot(308,93,berry,11):''))+
      select(407,0,v,144)+rail(2,n,0,100,179),
    name(407,0,v)+'，资料页 '+k+'。'+(v?'只追踪部件记录。':'整机按电子废弃物登记。')+'图层间隔 '+n+'%。','去向还要核对接收方和同一件物品的签收。图中不涉及实际拆卸。']);
  entry(464,'同一份增重怎样分账','总增重固定为 1.5 g。拖水的份额，再切换资料，判断剩余部分有没有依据。',[C('边界',['两路且无损失','边界不全'])],(v,k,h)=>[
    frame()+drop(61,30)+arrow(61,51,61,85)+tag(284,33,'气体',94)+arrow(284,51,284,85)+
    bar(27,94,306,35,muted)+(k?'':bar(27,94,204*v,35,sea)+bar(27+204*v,94,306-204*v,35,teal))+
    grip(27+204*v,119,0,204)+select(464,1,k,149)+tabs(2,h,['两路且无损失','边界不全'],179),
    '拟计水 '+v+' g。'+(k||h?'不能只凭总量拆分。':'另一路贡献 1.5 − '+v+' ＝ '+fmt(1.5-v)+' g。'),'当前'+name(464,1,k)+'，'+(h?'边界不全。':'仅两项输入。')+'增重本身不证明有新物质。']);
  entry(466,'发光强弱与产物信号','拖回放时标，点两条指标，观察乙图调暗时是否影响独立成分记录。',[],(n,k,h)=>{
    const a=k?[[0,0,0,1,2,3],[0,1,2,3,3,3]]:[[0,1,1,1,1,1],h?[0,1,1,1,1,1]:[0,2,4,4,3,2]];
    return [frame()+graph(15,70,218,108/2,5)+by(a,(vs,j)=>readPath(23,119,202,vs.map(z=>z*23),j?orange:blue)+
      spot(23+(n-1)*40.4,119-vs[n-1]*23,j?orange:blue))+grip(23+(n-1)*40.4,129,0,40.4)+
      tap(2,1-h,imgFire(295,65,h?.45:1)+text(297,118,h?'微弱':'明显'))+select(466,1,k,174),
      '第 '+n+' 段，'+name(466,1,k)+'，甲 '+a[0][n-1]+' 格，乙 '+a[1][n-1]+' 格。乙发光'+name(466,2,h)+'。','影像明暗不是产物鉴别。应比较同一检测项与对应条件。'];
  });
  entry(467,'桥梁构件与选材证据','点拱肋、吊杆和桥面。改变画面颜色，再拖耐久要求，看哪些测试结果会变。',[],(k,n,h,q)=>{
    const v=[7,4,6][k],c=h?blue:berry;
    return [shore(113)+tap(0,0,p('M9 105Q180 -74 351 105','none',c,k===0?11:6))+
      tap(0,1,r(7,j=>l(52.5+42.75*j,105-358*(j+1)/8*(1-(j+1)/8),52.5+42.75*j,106,c,k===1?6:3)))+
      tap(0,2,l(10,106,350,106,c,k===2?13:7))+target(...[[180,17],[95,79],[201,106]][k],14)+
      (q?tiles(25,129,v,8,38,17,sand):'')+grip(25+38*n,141,1,38)+select(467,2,h,175,0,138)+select(467,3,q,175,144,210),
      name(467,0,k)+'，'+name(467,2,h)+'，要求 '+n+'。'+(q?'同号记录 '+v+'，'+(v>=n?'达标。':'不足。'):'仅有照片。'),'照片辨认造型。材料性能以所查构件的对应资料为据。'];
  });
  // Two attributes must be compared to their own thresholds.
  for(const i of [483,515,521]){
    const fibre=i===483,metal=i===515,X=fibre?6:metal?5:10,Y=fibre?8:X,unit=fibre?100:1;
    const criteria=fibre?['损耗上限','弯曲次数下限']:metal?['导电','拉丝']:['承重','耐磨'];
    entry(i,fibre?'损耗与弯曲次数的交集':metal?'缺一项的材料能入选吗':'把钢材放进双重门槛','横拖第一条界线，竖拖第二条。点样品查看两项，浅绿区同时达标。',metal?[C('样品',['甲','乙','丙'])]:[],(v,k,z,h)=>{
      const g=fibre?[[5,2],[4,7],[2,6],[2,3]]:metal?[[5,2],[3,5],[4,z?4:null]]:[[9,6],[9,8],[7,9],[6,6]],sel=metal?h:z;
      const yes=g.flatMap(([a,q],j)=>(fibre?a<=v:a>=v)&&q&&q*unit>=k?[pageNumber(j)]:[]);
      const x=u=>23+168*u/X,y=u=>135-112*u/Y,[a,t]=g[sel],u=x(v),w=y(k/unit);
      return [frame()+graph(23,79,168,56,X)+b(fibre?23:u,23,fibre?u-23:191-u,w-23,mint,1)+
        l(23,w,206,w,blood,2)+l(u,17,u,138,blood,2)+grip(u,143,0,168/X)+grip(207,w,1,-112/Y/unit,true)+
        by(g,([s,b0],j)=>tap(metal?3:2,j,at(x(s),y(b0||0),pin(0,0,pageNumber(j),!b0?slate:navy)+(sel===j?target(0,0,16):''))))+
        text(284,24,pageNumber(sel)+' · '+a+' / '+(t?t*unit:'缺测'),124)+
        (fibre?p('M243 62C266 1 296 119 337 65','none',blue,9)+d(337,65,8-a,gold):metal?
          lit(286,71,a>=v,0,.7):l(237,93,338,93,slate,7)+wheel(288,70,k*10,.93))+
        text(284,126,yes.join(' ')||'暂无',130)+select(i,2,z,178),
        criteria[0]+' '+v+'，'+criteria[1]+' '+k+'。'+pageNumber(sel)+' 为 '+a+'、'+(t?t*unit:'待查')+'。达标 '+(yes.join('、')||'暂无')+'。'+(metal?name(i,2,z)+'。':''),
        fibre?'损耗越小越好，次数字段看下限。':metal?'丙缺记录时不能把缺项当成 0 级，也不能据此判它符合。':'在给定记录中，承重和耐磨均达到下限才保留。'];
    });
  }
  entry(486,'影像饱和与产物鉴别','拖画面增益，点放大火焰比较。当两幅图均达到显示上限，还能区分原亮度吗？',[],(n,k,h)=>[
    frame(navy)+by([2,4],(a,j)=>tap(2,1-h,at(85+j*186,77,dim(imgFire(0,-2,h?1.39:.88),Math.min(a*n/10,1))+
      tiles(-61,47,Math.min(n*a,10),10,12,13,gold)+text(0,-52,'亮度 '+Math.min(a*n,10),102,paper))))+
    select(486,1,k,171,0,183)+trackR(486,0,n,171,211,122),
    name(486,2,h)+'，增益 '+n+' 倍，亮度 '+Math.min(2*n,10)+'、'+Math.min(4*n,10)+' 格。'+(k?'另查同号鉴别。':'只有照片。'),'有亮度差不代表产物不同。影像饱和时原亮度差也可能消失。']);
  entry(488,'上下两段说明覆盖的范围','虚构标签只比较限定条件与引用范围。拖原文和引用边界。',[],(a,b0,k)=>[
    frame()+by([a,b0],(v,j)=>text(55,56+58*j,j?'引用':'原文')+r(5,q=>tag(113+51*q,51+j*58,pageNumber(q),45,q>=v?muted:j&&q>=a?berry:teal))+
    grip(89+51*v,73+58*j,j,51))+select(488,2,k),
    '原文 '+a+' 类，引用 '+b0+' 类，'+(b0>a?'多出 '+(b0-a)+' 类。':b0<a?'未完整覆盖。':'范围相同。')+(k?'限定语被删。':'保留限定语。'),'引用要保留原文的适用对象和限定语。']);
  entry(491,'透明物品能否只凭外观分类','拖玻璃件数，点材料边框。标出有标签的前几件，查有无明确反例。',[R('可查件数',1,12,12,'件')],(v,k,n)=>[
    frame()+r(12,j=>at(40+56*(j%6),42+58*Math.floor(j/6),b(-21,-22,42,46,ice,4,!k&&j<n?j<v?blue:teal:muted,2)+
      text(0,6,!k&&j<n?j<v?'玻':'塑':'?',38)))+select(491,1,k,143)+rail(0,v,0,12,178,22,131)+rail(2,n,1,12,178,196,138),
    '共 12 件，设玻璃 '+v+'，透明塑料 '+(12-v)+'。查前 '+n+' 件。'+(k?'只见透明。':n>v?'已有反例。':'尚无明确反例。'),'区分只有玻璃透明与玻璃可以透明。']);

  entry(517,'两组材料的同步回放','拖观察时段，点温度栏与样片规格。只按虚构影像读斑点。',[],(n,k,h)=>[
    frame()+stage(n,k?'温度不同':'温度相同')+r(2,j=>tap(2,1-h,at(93+j*172,75,
      metalBar(0,0,j?muted:'#c78955',140,69,Math.max(n-2-2*j,0)*2,berry),j&&h?.7:1)))+
    tiles(34,122,n,6,49,13,teal,4)+select(517,1,k,171,2,149)+trackR(517,0,n,171,176,152),
    '第 '+n+' 段甲'+(n>=3?'已':'未')+'见斑点，乙'+(n>=5?'已':'未')+'见。温度'+name(517,1,k)+'，规格'+name(517,2,h)+'。',k||h?'条件不齐，不能单归因于材料。':'只描述本条件与时段，不能直接排活动性。']);
  entry(518,'古籍颜色和原件分析','调暗色等级，点时间与鉴别来源。原物上看到的能否追溯到记述时？',[],(n,k,h)=>[
    frame()+scroll(65,74,.81)+tap(2,1-h,jar(179,70,1)+dim(d(178,78,34,navy),n*.12)+(h?bar(142,88,73,8,tan):''))+
    r(k,j=>pin(272+40*j,71,j?'原':'参'))+select(518,1,k,143)+trackR(518,0,n),
    '暗色 '+n+' 级，'+name(518,2,h)+'。'+(k<2?name(518,1,k)+'，原件成分待核。':h?'后期状态不能直接追溯。':'可核对原件分析。'),'颜色等级、文字和成分鉴别分别标注来源。']);
  entry(522,'只靠一种指标能推广吗','拖开第二件资料。切换硬度与色泽，再拖硬度差看结论范围。',[R('示意硬度差',1,5,3,'格')],(v,k,n)=>[
    frame()+r(2,j=>at(93+174*j,67,metalBar(0,0,k&&j?'#bb7953':sea,129,63)+tiles(-67,47,2+n*j,7,19,12,k?muted:teal)))+
    b(184+1.72*v,10,172-1.72*v,131,pale,0)+grip(184+1.59*v,134,0,1.59)+select(522,1,k,171,3,185)+rail(2,n,1,5,171,203,130),
    '展开 '+v+'%，硬度示例相差 '+n+' 格。'+(v<64?'第二份信息不足。':k?'铜的紫红色是颜色反例。':'两种钢的硬度不同。'),'硬度证据不能代替其他性质，色泽也不能判硬度。']);
  entry(525,'修好继续用还是回收材料','拖分流点，再拖可核回收凭据的数量。总数为 100 件。',[R('回收凭据',0,100,64,'件')],(v,k,n)=>[
    frame()+r(100,j=>b(16+j%20*16.5,17+18*Math.floor(j/20),14,15,j<v?blue:j<v+n?jade:muted,3))+
    text(90,128,'修好 '+v)+text(260,128,'回收 '+(100-v))+select(525,1,k,149)+rail(0,v,0,100,180,22,132)+rail(2,n,0,100,180,205,131),
    '修好 '+v+'，材料回收 '+(100-v)+'。收到 '+n+' 份回收凭据。'+(n>100-v?'检查重复。':n===100-v?'数量相符。':'尚需补查。'),'查看'+name(525,1,k)+'。直接再用和作为再生材料分记。']);
  entry(526,'导线的两道材料要求','点三份记录，再拖拉丝示意。切换到电路资料，读是否两项同时满足。',[C('查看',['芯材','导电'])],(v,k,h)=>{
    const w=46+2.1*k,g=v===2?8:0;
    return [frame()+hint(['绝缘 · 可拉丝','导电 · 可拉丝','导电 · 易断'][v])+bar(28,69,w/2,22-k*.14,orange)+
      bar(28+w/2+g,69,w/2-g,22-k*.14,orange)+grip(28+w,98,1,2.1)+
      tap(2,1-h,h?lit(308,69,v>0,0,.73):d(307,73,22,orange,navy,6))+select(526,0,v,163),
      '拉丝示意 '+k+'%。'+['甲不能作导电芯材。','乙满足两项。','丙易断。'][v]+(h?'查导电。':'看芯材。'),'示意断口不表示实测断裂位置。两项分别核查。'];
  });
  entry(527,'性质出现需要新物质吗','拖项目并点开记录，看是否必须发生化学变化才能表现。',[C('显示记录',['只见项目','附现象'])],(n,k,h)=>[
    frame()+r(3,j=>tap(0,1+j,at(63+117*j,70,b(-48,-51,96,102,paper)+
      ([metalBar(0,0,slate,72,46),lit(0,0,h,0,.78),k?scroll(0,0,.72):metalBar(0,0,muted,67,39,h*6)][j])+(n===1+j?bar(-39,43,78,5,teal):''))))+
    select(527,1,k,146)+trackR(527,0,n,179,22,130)+choice(2,h,h?'附现象':'只见项目',260,179,128),
    ['灰色','导电性',k?'易分解':'易氧化'][n-1]+'属于'+(n===3?'化学':'物理')+'性质。当前'+name(527,1,k)+'，'+(h?'已附现象。':'仅看项目。'),'性质是物质的特征。易氧化要通过化学变化表现。']);

  entry(528,'倒序照片中的原编号','拖位置，点照片调换顺序，再核补记数。下方八格为完整度。',[],(n,k,z)=>{
    const a=k?4-n:n-1;
    return [frame()+r(4,j=>{
      const u=k?3-j:j;
      return tap(1,1-k,metalBar(58+j*82,48,['#c88555',ice,slate,sea][u],64,54)+pin(58+j*82,47,u+1));
    })+grip(58+(n-1)*82,89,0,82)+tiles(21,112,8,8,40,22,muted)+tiles(21,112,6+z,8,40,22,teal)+
    select(528,1,k,175,1,168)+rail(2,z,0,2,175,197,133),
    name(528,1,k)+'，第 '+n+' 位对应 '+(a+1)+' 号'+'铜铝铁锌'[a]+'。已记 '+(6+z)+' / 8。','按原身份核对，格数表示覆盖而非性能。'];
  });
  entry(529,'120 千克的去向能合账吗','横拖两个去向。点记录核对批号，查合计是否超出同一批。',[],(a,z,h)=>[
    frame()+hint('同一批总量 120 kg')+bar(18,46,324,31,paper)+bar(18,46,2.7*a,31,teal)+
    bar(342-2.7*z,83,2.7*z,31,orange)+(a+z>120?bar(342-2.7*z,76,(a+z-120)*2.7,9,blood):'')+
    grip(18+2.7*a,45,0,2.7)+grip(342-2.7*z,114,1,-2.7)+select(529,2,h),
    '利用 '+a+' kg、其他 '+z+' kg。'+(h?'批号不一致。':a+z>120?'超出 '+(a+z-120)+' kg。':'尚余 '+(120-a-z)+' kg。'),'实际利用须核对同批交付与重复登记。']);
  entry(537,'两张铜片影像先对齐取景框','拖列数与后图绿色格数。切换到另一片，区分框内差与整片变化。',[],(n,k,h)=>{
    const hit=(j,v)=>(7*j)%24<v,count=v=>ary(24,j=>j%6<n&&hit(j,v)).filter(Boolean).length;
    return [frame()+by([8,k],(v,j)=>at(18+175*j,12,r(24,t=>b(t%6*25,Math.floor(t/6)*24,24,23,hit(t,v)?teal:'#c78555',2))+
      b(0,0,n*25,96,'none',0,navy,3)+text(72,121,count(v)+' / '+4*n)))+
      select(537,2,h,151)+twin(537,n,k,180),
      '前 '+n+' 列为 '+count(8)+' 和 '+count(k)+' 格。后图共 '+k+' 格。'+(h?'对象不同。':'同框差 '+mag(count(k)-count(8))+' 格。'),'框外须另计。还要核实光照、比例与对象。'];
  });
  entry(538,'铜绿与气泡两条影像线索','拖帧，点要数的现象，再展开同号或异号报告。',[],(n,k,h)=>{
    const a=11-n*2,z=[0,3,5,2,1][n-1];
    return [frame()+metalBar(93,68,'#c88d66',143,73,a,teal)+r(z,j=>d(208+j*28,88-j%2*39,10,ice,blue,2))+
      tap(1,1-k,bar(k?198:29,112,124,6,tan)+text(260,23,'气泡 '+z)+text(86,23,'绿色 '+a))+
      select(538,2,h,142)+trackR(538,0,n),
      '第 '+n+' 帧，'+name(538,1,k)+' '+(k?z:a)+' 处。'+['缺鉴别。','同号报告支持 CO₂。','异号不能移用。'][h],'观察数量与成分解释分开登记。'];
  });
  entry(541,'同一铜片的三类资料','拖延展量，点属性切换示意，另查表面斑点数。',[R('斑点',0,10,4)],(v,k,n)=>[
    frame()+metalBar(178,65,'#ba7256',100+2*v,6300/(100+2*v),n,teal)+
    (k===2?target(146,72,28):arrow(45,124,310,124,k?blue:orange,4))+select(541,1,k,148)+
    rail(0,v,0,100,180,27,127)+rail(2,n,0,10,180,198,137),
    '延展 '+v+'%，斑点 '+n+'。'+name(541,1,k)+(k===2?'形成铜绿涉及化学变化。':'为物理性质。'),'展性、导热和导电不要求出现新物质。色斑身份要独立核对。']);
  entry(544,'补齐十年产量资料','拖核查年数，点末年访谈和台账，查看同口径记录能覆盖多少年。',[],(n,k,h)=>[
    frame()+r(10,j=>bar(12+34*j,113-(j<n||j===9&&h?29+j*6:4),27,j<n||j===9&&h?29+j*6:4,j===9?ochre:teal)+text(25+34*j,132,j+1,30))+
    (k?pin(329,19,'访'):'')+grip(12+34*n,107,0,34)+select(544,1,k,150,2,175)+select(544,2,h,150,178,179),
    '前 '+n+' 年，'+name(544,1,k)+'，'+name(544,2,h)+'。共 '+(n+h)+' 年台账。','访谈可补充线索，不能直接作缺年产量值。柱高为示意指数。']);
  entry(545,'同一资源从自然到产品','点资源种类和资料页，沿图查来源，再看产品形态。',[C('追踪',['自然来源','加工后'])],(v,n,k)=>[
    shore(108)+tap(0,0,cloud(65,51,.85))+tap(0,1,drop(64,131,1.5))+tap(0,2,glass(285,31,n===1?1:5))+
    target(...[[65,50],[64,129],[284,79]][v],33)+arrow(130,92,224,92,k?jade:muted,k?6:2)+
    trackR(545,1,n,175,20,115)+tabs(2,k,['看来源','看加工'],175,157,194),
    '第 '+n+' 页，'+name(545,0,v)+(v===2?'属于加工产品。':'属于自然资源。')+(k?'查加工。':'查来源。'),'自然水体与瓶装产品要分开，空气和玻璃也需区分。']);

  entry(549,'没有火焰，能量账是否空白','拖层次，点击案例切换。用放大图标查看能量资料，大小不表示数值。',[R('图示大小',60,100,80,'%',5)],(n,k,q)=>[
    frame()+tap(1,1-k,k?imgFire(82,78,q/74):at(81,78,e(0,0,50,35,mint,teal,2)+d(-14,2,15,teal),q/84))+
    (n===2?arrow(143,78,203,78,ochre)+tag(275,80,'有能量释放',115):tag(275,80,'只看现象',125))+
    text(84,141,name(549,1,k))+rail(0,n,1,2,176,21,144)+rail(2,q,60,100,176,203,131),
    '第 '+n+' 层，图示 '+q+'%，'+(k?'迅速氧化可有明显发光。':'有氧呼吸是缓慢氧化示例。'),'未见火焰也可能有能量释放，应查对应能量资料。']);
  entry(555,'展品位置和资料编号','拖两支定位针。点资料类型，看来源能回答哪一类问题。',[],(n,k,h)=>[
    frame()+r(3,j=>at(65+j*115,54,jar(0,0,.83)+pin(0,55,j+1)))+arrow(65+115*(n-1),109,65+115*(k-1),78,blood,3)+
    select(555,2,h,144)+twin(555,n,k),
    '位置 '+n+'，资料 '+k+'，'+name(555,2,h)+'。'+(n!==k?'不能跨号套用。':['图注可确认标注身份。','可查年代。','可查成分。'][h]),'实物外形不能直接给出年代或金属配比。']);
  entry(567,'包装用途的关键性质','调示意中的氮气分子数。点两种用途要求，核对颜色能否替代稳定性。',[R('图中氮分子',1,8,4,'个')],(v,k,n)=>[
    frame()+b(22,16,311,107,ice,17,slate,2)+r(n,j=>at(65+j%4*74,43+51*Math.floor(j/4),dotName(-11,0,'N',blue,14)+dotName(11,0,'N',blue,14),1,j*31))+
    select(567,0,v,151,0,190)+select(567,1,k,151,191,166)+rail(2,n,1,8,182),
    n+' 个示意分子，用途需'+name(567,0,v)+'。'+(k?'颜色不能证明化学稳定性。':'通常情况下较稳定支持题给包装用途。'),'只核题给条件。无色与稳定是两项性质。']);
  entry(582,'文学寄意与白色样品','点卷轴换阅读目标，拖检视框，展开两份模拟元素资料。',[],(n,k,h)=>[
    frame()+tap(2,1-h,scroll(61,69,h?.87:1.08)+tag(61,69,h?'查组成':'读寄意',98))+
    r(2,j=>at(174+j*109,20,beaker(-37,0,74,86,44,paper)+text(0,113,k?j?'Ca、C、O':'Ca、O':'白色')))+
    target(174+(n-1)*109,69,34)+select(582,1,k,176,0,196)+trackR(582,0,n,176,220,111),
    '样品 '+n+'。'+(k?'元素 '+(n+1)+' 种，仍缺比例与纯度。':'两者均白色。')+(h?'成分依同号资料。':'寄意依语境。'),'白色可以提示观察重点，不能直接推出化学式。']);
  entry(588,'气体替换比例与用途条件','拖替换格数，点包装与另一份氩气资料，核查条件是否一致。',[],(n,k,h)=>[
    frame()+hint('20 格 · 红色为剩余氧气')+tiles(35,48,20,10,29,29,muted,3)+tiles(35,48,4,10,29,29,blood,3)+tiles(35,48,n,10,29,29,jade,3)+
    (k?dotName(280,64,'Ar',plum):'')+select(588,1,k,139)+trackR(588,0,n,178,23,134)+select(588,2,h,178,181,173),
    '氧气余 '+(4-n)+' 格，氮气替换 '+n+' 格。'+(k?'另查氩气的特定材料用途。':'比较包装中氧气接触。')+(h?'条件改变须重新核对。':'原条件。'),'氮气在许多常温条件下性质较稳定，不能扩展为任何条件下都不反应。']);
  entry(592,'物性表与腐蚀档案','拖检视框，点目录。再改变表面示意斑点数，看哪些问题需要另查记录。',[R('斑点',1,10,6)],(v,k,n)=>[
    frame()+metalBar(90,71,sea,133,83)+metalBar(270,71,muted,133,83,n)+target(44+v*2.7,71,34)+
    select(592,1,k,143)+rail(0,v,0,100,176,21,132)+rail(2,n,1,10,176,200,133),
    '镜头 '+v+'%，右图 '+n+' 处斑迹。'+(k?'第 22 页起核腐蚀防护。':'第 6.1 节查物理性质。'),'密度或光泽不提供耐腐蚀的直接证据。']);
  entry(598,'氢的位置与两种金属的证据','拖已记录时段，点气体鉴别与规格档案。横格为累计信号。',[],(n,k,h)=>{
    const a=[2,5,7,8][n-1],z=[1,3,6,8][n-1];
    return [frame()+by([a,z],(v,j)=>tiles(15,21+49*j,v,8,26,27,j?sky:sea,3)+tag(284,34+49*j,k>j?'已验 H₂':'仅见气泡',112))+
      select(598,1,k,125)+select(598,2,h,173,1,160)+trackR(598,0,n,173,181,151),
      '第 '+n+' 段，甲 '+a+'、乙 '+z+' 格。'+['未检验。','甲在氢前。','两者在氢前，彼此次序未知。'][k]+name(598,2,h)+'。','在题给条件比较。不可仅按气泡数判断活动性顺序。'];
  });

  entry(607,'从泥坯外形追到成分','拖工艺档案阶段，点成分记录与批号。X、Y 是虚构的物质身份。',[],(n,h,k)=>[
    frame()+r(3,j=>at(65+115*j,65,tap(0,j+1,dim(j?jar(0,0,j===1?.75:1):stone(0,0,tan),j<n?1:.4)+(j+1===n?target(0,0,46):'')+
      text(0,67,h&&j<n?j===2?'X 与 Y':'X':['原料','泥坯','成品'][j]))))+
    select(607,1,h,172,1,152)+select(607,2,k,172,154,201),
    '已读 '+n+' 步，'+name(607,2,k)+'。'+(h?n===3?'成品检出 Y。':'只列 X。':'只有形状与颜色。'),k?'不能跨批追溯。':'同批记录出现新物质才支持化学变化。']);
  entry(613,'展示次数和再生材料是两本账','拖次数与质量比例，点击 A 标记。比较有资格再次展出与已经再次展出。',[],(n,v,k)=>[
    frame()+r(6,j=>at(37+57*j,55,dim(jar(0,0,.49),j<n?1:.23)))+bar(26,98,309,28,muted)+bar(26,98,v*3.09,28,teal)+
    grip(26+3.09*v,126,1,3.09)+grip(37+57*(n-1),21,0,57)+select(613,2,k,171),
    (k?'A 可重复展示。':'未列 A。')+'展出 '+n+'，再次 '+(n-1)+' 次。B 再生比例 '+pct(v)+'。','次数看展出记录，比例看材料质量说明。']);
  entry(617,'相同的只是哪一项性质','点比较项、拖标本位置，叠加两份独立记录。',[C('排列',['并列','叠合'])],(v,n,k)=>{
    return [frame()+r(2,j=>at(k?180:92+175*j,k?49+j*53:75,
      metalBar(0,0,v===0&&j?'#ae5b42':muted,115,k?42:82)+
      (v===2?r(2+j*2,z=>l(-35+20*z,-12,-25+20*z,12,navy,3)):'')+(j+1===n?pin(-57,0,pageNumber(j)):'')
    ))+select(617,0,v,147)+trackR(617,1,n,178,24,121)+tabs(2,k,['并列','叠合'],178,178,176),
    '追踪'+pageNumber(n-1)+'，'+(k?'叠合。':'并列。')+['乙为红棕色，反驳全是银白色。','光泽记录相同。','耐擦结果不同。'][v],'只否定与反例冲突的说法，保留已支持的共同点。'];
  });
  entry(627,'表层与内部的月度剖面','点开内部层。拖动档案月份，保持环境可比再看评级。',[],(n,k,h)=>{
    const a=[5,5,5,4][n-1],z=[5,5,3,2][n-1],t=['起点','1 月','6 月','12 月'][n-1];
    return [frame()+hint('自起点经过 · '+t)+by([a,z],(v,j)=>tap(1,1-k,at(91+177*j,70,metalBar(0,0,muted,134,55,j?Math.max(n-2,0)*4:0)+
      (!j&&n>=2?bar(-65,-28,130,7,teal):'')+(k?tiles(-61,36,v,5,25,18,j?orange:teal):''))))+
    select(627,2,h,167,3,159)+trackR(627,0,n,167,189,141),
    t+'，环境'+name(627,2,h)+'。'+(k?'内部评级甲 '+a+'、乙 '+z+'。':'仅见表面。'),'早期成膜不能推断长期内部表现。环境不同更不能直接归因。'];
  });
  entry(628,'同一海区的三类资源','点溶解成分、潮流与鱼类。拖定位箭头，切换是否有对应位置记录。',[C('区位',['仅示意','有记录'])],(v,n,k)=>{
    const x=24+3.1*n;
    return [shore(35)+r(6,j=>dotName(36+56*j,65,j%2?'Na⁺':'Cl⁻',teal,14))+arrow(24,98,334,98,paper,4)+
      r(5,j=>at(46+62*j,129,e(0,0,17,8,navy)+p('M-12 0L-24 9V-9Z',navy)+d(8,-2,1.6,paper)))+
      grip(x,25,1,3.1)+target(x,65+32*v,16)+select(628,0,v,173,3,220)+choice(2,k,k?'有记录':'示意',289,173,111),
      name(628,0,v)+'是'+['化学资源','海洋能','生物资源'][v]+'线索。位置 '+n+'%，'+(k?'附对应区位记录。':'仅示意。'),'海区相同不代表对象类别相同，位置也需独立核对。'];
  });

  entry(629,'一张照片能说明夹片回弹吗','拖影像帧，点开两件回放。虚线为原位。图示形变量不代表真实尺寸。',[],(n,h,k)=>{
    const a=[0,13,30,13,0][n-1],z=[0,13,30,27,23][n-1];
    return [frame()+by([a,z],(v,j)=>at(94+j*173,0,block(-55,58,31,77,slate)+dash(-40,53,67,53)+
      p('M-40 53Q12 53 67 '+(53+(h?v:0)),'none',j?blue:teal,j&&k?4:9)+
      text(0,120,pageNumber(j)+(h?' · '+v+' 格':' · 照片'))))+select(629,1,h,151,2,177)+select(629,2,k,151,182,175)+trackR(629,0,n,182),
      '第 '+n+' 帧，'+name(629,2,k)+'。'+(h?'偏移 '+a+'、'+z+' 格。':'照片不能说明卸载后表现。'),'同规格比较卸载后的恢复程度。外观不能替代完整回放。'];
  });
  entry(642,'预测栏与鉴别栏','点击预测顺序，拖档案展开程度。最后核实是否真的检出乙。',[],(v,n,k)=>[
    frame()+tap(0,1-v,by(v?['乙','甲']:['甲','乙'],(s,j)=>dotName(110+j*138,44,s,s==='甲'?teal:blue,s==='甲'?25:22))+arrow(142,44,215,44))+
    metalBar(93,113,muted,116,57,n?6:0)+(n===2?tag(249,114,k?'未检出乙':'检出乙',149):pin(249,113,'?'))+
    trackR(642,1,n,175,20,128)+select(642,2,k,175,169,185),
    '预计'+(v?'不置换乙。':'置换出乙。')+'开放 '+n+' 栏，'+(n<2?'缺独立鉴别。':k===v?'记录与预测相容。':'复查预测与条件。'),'假设末栏'+name(642,2,k)+'。表面变化不能独立确定物质身份。']);
  entry(643,'一项参照失效时还能保留什么','点检测项，再拖参照状态。保持无关的两份记录不变。',[C('产物记录',['缺失','已核'],1)],(v,n,k)=>[
    frame()+by([lit(0,0,n===2,0,.75),metalBar(0,0,sea,80,46)+l(-28,14,25,-10,navy,3),k?dotName(0,0,'新',teal,22):pin(0,0,'?')],(s,j)=>
    tap(0,j,at(63+117*j,78,s+(v===j?target(0,0,45):''))))+
    select(643,0,v,144)+trackR(643,1,n,178,23,133)+tabs(2,k,['缺失','已核'],178,182,174),
    name(643,0,v)+'。导电参照'+(n===1?'失效，暂缓导电判断。':'正常。')+'产物'+(k?'已核。':'待核。'),'独立的划痕结果可保留。物性不能证明是否发生化学反应。']);
  entry(645,'年代顺序与两种金属的含量','拖时期和锡的质量百分数。打开模拟检测，比较同一比例能否出现在不同年代。',[],(n,v,k)=>[
    frame()+r(4,j=>tap(0,1+j,at(46+j*90,61,jar(0,0,.78)+(j+1===n?target(0,0,40):''))))+
    bar(21,110,320,17,k?orange:muted)+bar(21,110,3.2*v,17,slate)+select(645,2,k,150)+twin(645,n,v),
    '第 '+n+' 期，设锡 '+v+'%。'+(k?'两成分模型中铜 '+(100-v)+'%。':'图注不提供比例。'),'年代与器物成分要分别核对，图示非真实出土数据。']);

  // Inspect recorded illustrations only. Observations, conjectures and identity reports are separate data.
  const petals=(x,y,c,q=.8)=>at(x,y,r(6,j=>at(0,0,e(0,-13,9,14,c,paper,1),1,j*60))+d(0,0,6,gold),q);
  const bubble=(x,y,n)=>r(n,t=>d(x+24*t%47-23,y-t*19%56,3+t%4,'none',blue,1.8));
  entry(306,'同类材料能否一概而论','拖已查条数，点开条件页。右端为拟推广的范围。',[R('推广到',1,6,4,'份')],(v,k,n)=>[
    frame()+hint('前三份符合 · 第四份需查条件')+r(6,j=>at(34+j*58,68,tube(0,-34,.69,j<v?j===3?sky:rose:paper)+text(0,65,j<v?j===3?'异':'同':'?')))+
    bar(11,144,n*55.6,6,tan)+select(306,1,k,174,1,158)+rail(0,v,1,4,176,177,67)+rail(2,n,1,6,176,264,69),
    '已查 '+v+' 份，符合 '+Math.min(3,v)+' 份。拟推广到 '+n+' 份，'+name(306,1,k)+'。'+(v<4?'未查项待核。':k?'第四份条件待核。':'第四份是反例。'),'以同类提出猜想，保留例外和条件限制。']);
  entry(350,'候选组成能否解释检测结果','点组合和报告，再点第二个元素补充独立检测。',[C('补充证据',['无','另有氢和碳'])],(v,k,n)=>{
    const hit=!(n||v)||k!==1;
    return [frame()+r(3,j=>tap(1,j,at(64+116*j,0,tag(0,24,labels(350,1)[j],100,j===k?teal:slate)+
      (j===1?'':dotName(-20,77,'C',navy))+dotName(15,77,'H',slate)+
      (j===k?target(0,78,40):'')+text(0,139,j!==1||!n&&!v?'相容':'排除'))))+
    select(350,0,v,174,3,163)+tabs(2,n,['无补充','另有氢碳'],174,170,187),
    name(350,0,v)+'，'+name(350,1,k)+(hit?'相容。':'排除。')+(n?'另有氢和碳。':'只查一项。'),'两种组分都有氢。查到碳说明含甲，不能排除乙。'];
  });
  entry(354,'这一瓶水与水的组成','拖记录点，点开粒子层，改变离子示意数量。',[R('甲样钙离子示意',1,4,2,'个')],(v,k,n)=>[
    frame()+r(2,j=>tap(0,j+1,at(92+174*j,0,beaker(-67,18,134,99,75,ice)+
      (k?waterMol(0,72,0,1.2):!j?r(n,i=>dotName(-25+48*(i%2),58+35*Math.floor(i/2),'Ca²⁺',teal,16)):text(0,79,'本次未检出'))+
      (j+1===v?bar(-51,124,102,5,tan):''))))+select(354,1,k,150)+rail(2,n,1,4,181),
    '选'+pageNumber(v-1)+'，甲示意 '+n+' 个。'+(k?'水由氢、氧元素组成。':v===1?'该样检出钙离子。':'该样本次未检出。'),'未检出受方法限制。样品的杂质记录与水本身的组成分别回答。']);
  entry(358,'气相变少，新物质一定出现吗','拖气相份数，点两种解释，改变有独立去向记录的份数。',[R('去向已核',0,10,5,'份')],(v,k,n)=>[
    frame()+b(20,15,320,121,paper,9,slate)+bar(24,81,312,52,ice)+
    r(v,j=>d(40+j*28,46,8,navy))+r(12-v,j=>j<n?dotName(40+j*30,106,k?'新':'原',k?teal:navy,12):pin(40+j*30,106,'?'))+
    select(358,1,k,148)+rail(0,v,2,11,181,22,130)+rail(2,n,0,10,181,200,132),
    '气相少 '+(12-v)+' 份，拟核 '+n+' 份。'+(n>12-v?'超出去向总数。':k&&n?'有新物质证据。':'保留溶解解释。'),'查'+name(358,1,k)+'。物质身份需要独立资料。']);
  entry(365,'打开下一份记录验证预测','拖已有事例，选择下一份是否也变色，再点开档案比对。',[],(n,k,h)=>[
    frame()+r(n,j=>tube(33+j*34,28,.7,rose))+arrow(196,71,232,71)+tap(1,1-k,tube(247,26,.68,k?ice:rose)+(k?dash(233,81,259,81):spot(247,78,berry)))+
    tap(2,(h+1)%3,h?tube(319,26,.68,h===1?rose:ice):pin(319,62,'?'))+
    text(107,137,'已有 '+n+' 例')+text(247,137,'预测')+text(319,137,'记录')+select(365,2,h,174,146,209)+trackR(365,0,n,174,21,106),
    n+' 例变色。预测'+name(365,1,k)+'，'+name(365,2,h)+'。'+(!h?'尚未证实。':h===k+1?'本次支持。':'本次不符。'),'事例数量不替代新样品记录。']);

  entry(369,'换样品还是换时间','切换乙组记录。拖两班对同一色阶的分界，比较判读是否一致。',[R('甲班分界',1,5,3)],(v,k,n)=>[
    frame()+r(2,j=>at(91+175*j,0,clock(-26,39,j&&v!==0?15:8)+pin(26,39,j&&v!==1?'B':'A')+
    r(5,q=>dim(b(-69+q*28,80,25,36,blue),.2+q*.2))+grip(-83+28*(j?k:n),118,j?1:2,28)))+select(369,0,v),
    name(369,0,v)+'，甲乙判读界为 '+n+'、'+k+'，'+(n===k?'已对齐。':'标准不同。'),'改变样品又改变时间时，不能只归因给其中一项。']);
  entry(377,'花色的对照笔记','拖已查种数。点击花色回看初始，点开两液记录，检查是否都能区分。图色是假设。',[],(n,k,h)=>[
    frame()+r(n,j=>tap(2,1-h,at(68+112*j,68,petals(0,-30,h?[berry,sand,plum][j]:muted)+
      (k?petals(0,30,h?[plum,sand,sky][j]:muted,h?.8:.67):'')+text(0,65,'花材'+pageNumber(j)))))+trackR(377,0,n,153)+select(377,1,k,182),
    '已查 '+n+' 种，'+name(377,2,h)+'，'+name(377,1,k)+'。'+(n>1&&h&&k?'花材乙未显示差别。':'需对照。'),'仅个别花材变色不能判定全部花材适用，须另核两液酸碱性。']);
  entry(393,'颜色等于溶解情况吗','移动阅读框，点开水中溶解资料。切换提问，看所查栏目是否匹配。',[],(n,k,h)=>[
    frame()+r(3,j=>tap(0,j+1,text(66+j*115,24,['颜色','状态','溶解情况'][j],98)+r(2,q=>
      tag(66+j*115,54+42*q,[['白','白'],['固体','固体'],k?['易溶','微溶']:['待查','待查']][j][q],94,j===n-1?teal:slate))))+
    b(14+115*(n-1),6,104,110,'none',7,ochre,2)+select(393,1,k,138)+select(393,2,h),
    '查'+name(393,2,h)+'，第 '+n+' 栏，'+name(393,1,k)+'。'+(h?n!==3?'移到溶解情况栏。':k?'两项记录不同。':'需要附页。':n===3?'当前不是外观栏。':'外观记录可查。'),'同为白色固体不表示溶解能力相同。']);
  entry(414,'颜色能够反推唯一读数吗','点观察色，横拖同批参比色带。查同色区间，切异批后再判断。',[],(n,k,h)=>{
    const colors=[berry,plum,teal],slot=v=>v<=4?0:v<=7?1:2;
    return [frame()+petals(180,36,colors[k])+r(9,j=>tap(0,j+2,b(18+j*36,72,34,35,colors[slot(j+2)])+text(35+j*36,95,2+j,29,paper)))+
      grip(35+36*(n-2),117,0,36)+select(414,1,k,149)+select(414,2,h),
      name(414,1,k)+'，pH '+n+'。'+(h?'批次不同，先核条件。':slot(n)===k?'同色，区间 '+['2–4','5–7','8–10'][k]+'。':'此格颜色不同。'),'先记颜色。同一颜色跨多格时不要报告唯一数值。'];
  });
  entry(417,'空白与已知样的四轮对照','拖不同轮次，点参照片，调屏幕亮度核对原背景。',[R('亮度',45,100,85,'%',5)],(n,k,q)=>{
    const a=[[0,1,0],[0,0,0],[1,1,1],[0,1,2]][n-1];
    return [frame()+by(a,(v,j)=>tap(1,j,at(66+116*j,22,dim(tube(0,0,.82,[ice,rose,slate][v]),q/100)+
      (v===1?spot(0,64,berry):v===2?bar(-7,41,14,24,navy):'')+(j===k?target(0,49,31):'')+text(0,112,labels(417,1)[j]))))+
      rail(0,n,1,4,177,23,131)+rail(2,q,45,100,177,198,136),
      '第 '+n+' 轮，焦点'+name(417,1,k)+'，亮度 '+q+'%。'+['未知样无明显显色。','已知阳性不符，暂缓。','空白有信号，待核。','未知样原有深色，需同背景参照。'][n-1],'参照必须有效，单一显色不能独立确定身份。'];
  });
  entry(418,'同一档案的上部和下部','拖录像帧，点高度、初始大小和成分资料。火焰图只复现给定模拟记录。',[],(n,j,h,k)=>{
    const off=n===3&&j;
    return [frame()+imgFire(72,59,.61)+text(73,119,'甲参照')+tap(1,1-j,
      b(176,12,121,117,paper,8,slate)+dash(179,71,294,71)+(off?pin(232,98,'熄'):imgFire(232,j?98:39,h?.86:.61)))+
      tap(3,1-k,k?pin(318,98,'验')+target(318,98,17):pin(318,98,'?'))+select(418,2,h,148)+trackR(418,0,n),
      '第 '+n+' 帧，乙'+name(418,1,j)+(off?'已熄。':'仍有火焰。')+'初始'+name(418,2,h)+'。'+(k?j?'下部另有 CO₂ 记录。':'下部报告不代表上部。':'成分待核。'),'图像只说明现象。初始大小不同会影响比较。'];
  });

  entry(419,'哪一帧能区分两种说法','拖当前帧与乙的预测起点。点开该帧照片，试着把关键一角遮住。',[],(n,k,h)=>{
    const a=n>=k,z=n>=3;
    return [frame()+by([true,a,z],(s,j)=>at(63+j*117,0,text(0,25,['甲预测','乙预测','照片'][j])+
      tap(2,(h+1)%3,b(-48,39,96,73,sand)+(s?spot(18,61,berry,10):'')+(j===2?h?h===2?b(-3,38,53,47,pale,0):'':b(-48,39,96,73,navy)+pin(0,76,'?'):''))))+
      select(419,2,h,139)+twin(419,n,k),
      '第 '+n+' 帧，乙预测第 '+k+' 帧出现。'+(a?'预测一致。':'预测不同。')+
        ['未看原图。',a?(z?'均符合。':'均不符。'):z?'仅甲符合。':'仅乙符合。','关键区域缺失。'][h],'检查预测有分歧且记录完整的时点。'];
  });
  entry(428,'气体总量沿系统边界分账','拖原系统内的体积，点边界，再核对成分记录。同温同压，总量 36 mL。',[C('成分',['未附','有独立鉴别'])],(v,k,h)=>[
    frame()+b(12,13,k?335:145,123,'none',10,ochre,3)+tank(36,29,93,78,v/36,teal)+tank(230,29,93,78,(36-v)/36,sea)+
    arrow(140,63,216,63)+text(78,125,v+' mL')+text(280,125,(36-v)+' mL')+(h?pin(179,100,'验'):'')+
    select(428,1,k,150)+rail(0,v,0,12,180,21,145)+tabs(2,h,['未附','已验'],180,177,180),
    '36 − '+v+' ＝ '+(36-v)+' mL。'+(k?'合看仍 36 mL。':'仅看外部 '+(36-v)+' mL。')+(h?'另查独立鉴别。':'气体身份待查。'),'去向、来源与气体身份分别核对，不能把转移重复计入。']);
  const stem=(x,y,q=1)=>at(x,y,l(0,0,0,-65,leaf,4)+r(4,j=>at(0,-12-j*13,e(0,-16,7,19,leaf,pine),1,j%2?52:-52))+d(1,-67,7,orange),q);
  entry(450,'分区酸碱读数和对比档案','横拖分区。切换到两盆记录，核对水分是否相同，区分取样范围与因果。',[],(v,k,h)=>{
    const a=[6.7,6.5,6.9,6.3,5.8];
    return [frame()+(k?r(2,j=>tap(2,1-h,at(96+j*168,0,stem(0,81,j?.69:.91)+b(-35,81,70,19,tan)+r(h||!j?3:1,y=>drop(-18+18*y,119,.61))))):
      by(a,(z,j)=>tap(0,j+1,b(17+66*j,21,62,70,[sand,grass,mint,ice,lilac][j])+text(48+66*j,62,z)+text(48+66*j,110,j+1)))+target(48+(v-1)*66,55,25))+
      select(450,1,k,148,3,176)+select(450,2,h,148,181,174)+trackR(450,0,v),
      '第 '+v+' 区 pH '+a[v-1]+'，'+name(450,1,k)+'，两盆水分'+name(450,2,h)+'。','一个样点不能代表全区。水分是否可比影响对酸碱性作用的解释。'];
  });
  entry(456,'照片倒序还能识别编号吗','拖可见位数与照片编号。切换陈列顺序，查同一前缀有几个对象。',[],(n,k,h)=>{
    const ids=['120','121','131','221'],i=h?4-k:k-1,s=ids[i].slice(0,n),z=ids.filter(u=>u.startsWith(s)).length;
    return [frame()+r(4,j=>at(52+j*85,21,glass(0,0,5)+tag(0,40,ids[h?3-j:j],51,ids[h?3-j:j].startsWith(s)?teal:slate)))+
      tag(52+(k-1)*85,115,s.padEnd(3,'?'),68)+select(456,2,h,146)+twin(456,n,k),
      '照片 '+k+'，'+name(456,2,h)+'，可见 '+n+' 位，候选 '+z+' 个。'+(z===1?'唯一对应。':'不能唯一确认。'),'核对完整标签和编号，不根据颜色猜物质。'];
  });
  entry(458,'把定位孔对齐再数新增斑迹','拖下图的定位偏移。调新增斑点，点开同处鉴别。',[],(v,n,k)=>[
    frame()+r(2,j=>at(171+j*v*1.6,36+j*62,metalBar(0,0,muted,257,52,3+(j?n:0))+d(-109,0,7,paper,navy,2)))+
    dash(62,7,62,131,blood)+select(458,2,k,148)+twin(458,v,n),
    '后图偏移 '+v+'，新增设为 '+n+'。'+(v?'先对齐。':'已对齐，可核数量。')+name(458,2,k)+'。','褐色是观察，不能代替新氧化物的成分证据。']);
  entry(461,'第四条记录怎样改变均值','拖记录范围和第四次读数。切换标签缺失情况，不先删去偏离值。',[R('末次值',8,20,18)],(v,k,n)=>{
    const a=[11,12,11,n],m=a.slice(0,v).reduce((s,x)=>s+x)/v;
    return [frame()+graph(16,76,328,61,4)+by(a,(z,j)=>tap(0,j+1,bar(41+j*82,136-z*5,38,z*5,j<v?teal:muted)+text(60+j*82,125-z*5,z)))+
      dash(16,136-5*m,344,136-5*m,blood)+grip(307,136-5*n,2,-5,true)+select(461,1,k,173),
      '读到 '+v+' 次，均值 '+fmt(m,2)+'。末值 '+n+'，'+name(461,1,k)+'。','先保留再查。缺标签时只能作数字均值，不能直接视为同条件重复。'];
  });

  entry(462,'局部水膜代表整面吗','拖检视位置和不连续区域数量。切到整面核对结论。',[],(n,k,h)=>[
    frame()+hint('器壁展开 · 局部与整面')+r(5,j=>tap(0,j+1,at(40+j*70,81,b(-30,-40,60,84,paper,2,slate)+
      (h||n===j+1?j<k?r(3,q=>drop((q-1)*11,(q-1)*22,.53)):bar(-25,-35,50,72,sea):bar(-28,-37,56,76,muted))+
      (j+1===n?bar(-25,49,50,4,tan):''))))+select(462,2,h,149)+twin(462,n,k),
    '不连续区设 '+k+'，第 '+n+' 区'+(n<=k?'不连续。':'连续。')+(h?'已展开整面。':'只查局部。'),'水膜状况只提供初步判断，不能证明没有残留或确定其成分。']);
  entry(471,'浑浊减少一定代表硬度下降吗','点两类指标，拖末次浑浊值，再查看硬度是否有独立记录。',[C('硬度页',['缺测','前后相同'],1)],(v,k,h)=>[
    frame()+by([12,v],(n,j)=>at(93+173*j,19,beaker(-52,0,104,94,75,ice)+
      (k?h?dotName(-22,61,'Ca²⁺',teal,20)+dotName(22,61,'Mg²⁺',plum,20):pin(0,61,'?'):
      r(n,q=>d(-37+q*29%73,29+q*17%58,4,ochre)))+text(0,117,'浑浊 '+n)))+
      (h?pin(27,19,'验'):'')+select(471,1,k,172,1,153)+trackR(471,0,v,172,180,149),
    '浑浊度由 12 到 '+v+'，降低 '+pct(100*(12-v)/12)+'。查看'+name(471,1,k)+'。'+(h?'硬度记录不变。':'硬度待查。'),'不能把浑浊度的降幅套给硬度。']);
  entry(480,'清澈样品里含什么','点样品，拖开元素报告。换观察问题，确认报告能回答哪一类。',[C('问题',['组成','用途'])],(v,k,h)=>[
    frame()+r(2,j=>tap(1,j,at(91+j*175,0,beaker(-54,15,108,93,70,ice)+dotName(-22,71,j?'Na':'Ca',plum)+dotName(21,71,'Cl',pine)+
      b(-51+v*1.03,41,103-v*1.03,53,ice,1)+(j===k?bar(-47,114,94,6,teal):''))))+select(480,1,k,145,1,155)+tabs(2,h,['组成','用途'],145,170,186)+trackR(480,0,v),
    '展开 '+v+'%，'+pageNumber(k)+(v<82?'资料未全。':k?'列钠和氯。':'列钙和氯。')+(h?'用途需另查依据。':'组成可查元素。'),'外观相同不代表成分相同。元素清单不能确定所有物质。']);
  entry(484,'报告的范围超过核查资料了吗','拖已核和拟写范围。点击首组，检查反例与待查项。',[],(n,k,h)=>[
    frame()+hint('框内为报告声称覆盖的条件')+r(6,j=>tap(2,1-h,at(44+j*55,77,pin(0,-17,j+1)+text(0,22,j>=n?'待查':!j&&h?'未见':'有变'))))+
    b(16,32,k*55,83,'none',6,teal,2)+select(484,2,h,143)+twin(484,n,k),
    '已核 '+n+'，报告 '+k+'。符合 '+(Math.min(n,k)-h)+'，未见变化 '+h+'，待查 '+Math.max(0,k-n)+'。','范围过大应缩小，例外与未核分列。']);
  for(const i of [485,493]){
    const ls=i===493?['温度','材料','时长','观察']:['条件一','条件二','条件三','条件四'];
    entry(i,i===493?'温度是唯一变化项吗':'比较两排记录有几处不同','点条件图切换同异，图上 A、B 只代表不同记录。',[],(...vs)=>{
      const n=vs.reduce((s,x)=>s+x);
      return [frame()+by(vs,(v,j)=>tap(j,1-v,at(47+j*89,0,text(0,24,ls[j],82)+pin(0,54,'A')+
        arrow(0,71,v?19:0,107,v?berry:teal)+pin(v?19:0,122,v?'B':'A')+tag(0,163,v?'改变':'相同',75,v?berry:jade)))),
        '有 '+(4-n)+' 项相同，'+n+' 项改变。'+(i===493&&!vs[0]?'温度没变。':n===1?'具备比较单一因素的基础。':n?'不能单归因。':'没有目标差异。'),'变动栏为'+(ls.filter((_,j)=>vs[j]).join('、')||'无')+'。'];
    });
  }
  entry(494,'空白和明确未见如何计数','点开第二行原档。切换计数标准，拖动核查范围。',[],(n,h,d,k)=>{
    const a=[1,d?0:null,0,1,null],hit=x=>k?x!==null:x===1,q=a.slice(0,n).filter(hit).length;
    return [frame()+by(a,(v,j)=>tap(0,j+1,at(42+j*69,0,pin(0,23,j+1)+tag(0,61,!h?'隐藏':v===1?'变':v===0?'未见':'空',60,h&&hit(v)?jade:slate))))+
      bar(13,85,68*n,5,tan)+select(494,1,h,110)+select(494,2,d,142)+select(494,3,k,176),
      '核到第 '+n+' 行，'+name(494,2,d)+'。'+name(494,3,k)+(h?'可计 '+q+' 行。':'须先打开现象栏。'),'明确未见仍是观察，空栏不能用推论补写。'];
  });

  entry(496,'组成与导电记录能互换吗','点切换组成与性能，拖两根同截面线材的图长。',[R('甲线图长',1,4,2,'格')],(v,k,n)=>[
    frame()+by([n,k],(z,j)=>at(0,51+72*j,text(53,0,j?'黄铜':'纯铜')+bar(101,-15,56*z,20,j?tan:'#c27b56')+
    (v?grip(101+56*z,-5,j?1:2,56):r(z,q=>dotName(126+56*q,-5,j&&q%2?'Zn':'Cu',j?ochre:slate,14)))+
    text(156,27,v?z+' 格':j?'主要含铜和锌':'只含铜元素')))+select(496,0,v),
    '甲 '+n+'、乙 '+k+' 格。'+(v?n===k?'同长后还需同温、同截面。':'先匹配长度。':'组成不同。'),'具体导电能力看相同条件下的性能记录。']);
  entry(503,'五份影像的时刻和样号','拖找回资料数，再点每份档案，检验能否进行时序比较。',[C('起点',['相同','不同'])],(v,k,h)=>[
    frame()+r(5,j=>tap(1,j,at(42+69*j,0,b(-29,18,58,107,paper)+
      (j===2&&v<1?pin(0,48,'?'):clock(0,48,h?8+j:8,.72))+pin(0,99,j>2&&v<j-1?'?':pageNumber(j))+
      (k===j?bar(-24,131,48,5,orange):''))))+trackR(503,0,v,174,21,138)+tabs(2,h,['同起点','异起点'],174,178,174),
    '第 '+(k+1)+' 份'+(k===2&&v<1?'缺时刻。':k>2&&v<k-1?'缺样号。':'资料齐。')+'完整 '+(2+v)+' 份。',h?'时刻起点不同，暂缓时序比较。':'起点一致，另查条件。']);
  entry(504,'字母、位置与取证点','竖拖记录针，点图例换字母顺序。选档案里的位置，比较是否对应。',[],(n,k,h)=>[
    frame()+b(47,14,102,132,paper,8,slate,2)+r(3,j=>tap(2,j,pin(76,35+44*j,'ABC'[k?2-j:j])+tag(265,35+44*j,labels(504,2)[j],122,h===j?jade:slate)))+
    arrow(147,35+44*n,196,35+44*h)+grip(130,35+44*n,0,44,true)+select(504,1,k),
    name(504,1,k)+'，'+'ABC'[k?2-n:n]+' 指向'+name(504,2,n)+'。记录来自'+name(504,2,h)+'。'+(n===h?'点位吻合。':'尚未对齐。'),'字母是位置索引，不是成分结论。']);
  entry(505,'二氧化碳资料的三栏','拖问题栏并打开对应资料。调体积比较同温同压下的模型质量。',[R('模型体积',1,4,2,'L')],(n,k,h)=>[
    frame()+at(92,69,co2(0,0,1.34))+(k?[dots(252,63,[['C'],['O',2]]),tank(219,19,82,91,h/4,sky),stem(267,105,1.15)][n-1]:pin(252,64,'?'))+
    hint(['组成 · 化学式','物理性质 · 密度','用途 · 光合作用原料'][n-1],134)+trackR(505,0,n,163,19,100)+select(505,1,k,163,144,105)+rail(2,h,1,4,163,277,58),
    '第 '+n+' 栏，'+name(505,1,k)+'。按同一示例，'+h+' L 约 '+fmt(1.8*h)+' g。','密度需列条件和单位，不能当成用途。']);
  entry(508,'同号分子式是否抄对','拖原页、抄本样品号，再点副本公式。比较每个分子的氧原子数。',[],(v,k,h)=>[
    frame()+by([v===2,h],(s,j)=>at(91+176*j,0,text(0,25,(j?'副本 ':'原页 ')+(j?k:v))+
    (s?co2(0,78,1.45):dotName(-21,78,'C',navy,23)+dotName(21,78,'O',blood,23))))+select(508,2,h,137)+twin(508,v,k),
    '原页 '+v+' 号氧原子 '+(v===2?2:1)+' 个，副本 '+k+' 号 '+(h+1)+' 个。'+(v!==k?'先对样号。':(v===2)===!!h?'一致。':'同号冲突。'),'先按样品号追踪，再查化学式中的下标。']);
  entry(509,'只凭无色还是同体积质量','拖资料显露程度，点气体，调等体积份数。数值为同温同压近似相对比。',[R('体积份数',1,4,1)],(n,k,v)=>[
    frame()+by([29,32,44],(z,j)=>at(69+j*110,0,bar(-28,122-z*v*.58,56,z*v*.58,j===k+1?teal:sea)+text(0,143,['空气','氧气','CO₂'][j])+
      text(0,116-z*v*.58,z*v)))+b(13+3.32*n,4,332-3.32*n,119,ice,0)+trackR(509,0,n,178,20,104)+select(509,1,k,178,146,134)+rail(2,v,1,4,178,301,38),
    '展开 '+n+'%，同样 '+v+' 份，'+name(509,1,k)+'相对质量 '+(k?44:32)*v+'。','二者通常都无色。同温同压等体积时，CO₂ 比 O₂ 更重。']);
  entry(512,'录像与分析是否在同一时段','拖两条时间轴，点成分资料，核对能否并读。使用既有课堂图，不推算产量。',[],(v,n,k)=>{
    const a=[2,4,5,3][v-1],z=[24,32,31,27][n-1];
    return [frame()+beaker(36,18,98,102,77,ice)+bubble(86,108,a)+panel(165,26,167,'分析段 '+n,k?z+'%':'未附')+
    arrow(36+78*(v-1),115,36+78*(n-1),142)+select(512,2,k,117,187,160)+twin(512,v,n),
    '录像第 '+v+' 段 '+a+' 个气泡。分析第 '+n+' 段'+(k?'氧含量 '+z+'%。':'未附。'),'两个时段'+(n===v?'一致。':'不同。')+'气泡数量本身不能确认成分或产量。'];
  });

  entry(547,'把两处显色时钟对齐','拖甲乙两地经过时间，点初色配置，先排除对比条件差异。',[R('甲经过时间',1,5,1,'分钟')],(n,k,v)=>[
    frame()+by([v,n],(a,j)=>at(90+175*j,0,clock(0,43,a*2,.78)+
      d(-40,99,16,k&&j?plum:rose)+arrow(-17,99,14,99)+d(40,99,16,berry)+text(0,135,a+' 分钟')))+
    trackR(547,0,n,175,21,82)+select(547,1,k,175,122,115)+rail(2,v,1,5,175,264,68),
    '两处相差 '+Math.abs(n-v)+' 分钟，初色'+name(547,1,k)+'。'+(v===n&&!k?'这两项一致。':'先对齐时点和起始颜色。'),'地点之外的差异也可能影响显色。']);
  entry(553,'谁先到相同终点','拖录像时钟。打开温度标签，再调乙到达同一终点的示例时刻。',[R('乙到达时刻',40,70,65,'秒',5)],(v,k,n)=>[
    frame()+r(2,j=>at(0,47+j*62,text(33,6,pageNumber(j))+l(64,0,330,0,muted,5)+bar(64,-8,3.8*Math.min(v,j?n:40),16,j?teal:blue)+pin(64+3.8*(j?n:40),-14,'终')))+
    dash(64+v*3.8,20,64+v*3.8,133,blood)+grip(64+v*3.8,136,0,3.8)+select(553,1,k,175,1,204)+rail(2,n,40,70,175,230,105),
    '第 '+v+' 秒，'+(v<40?'均未到。':v<n?'甲先到。':'两者均到。')+'终点时差 '+(n-40)+' 秒。',k?'温度也不同，不能单独归因材料。':'所给记录只有材料不同，比较同一终点。']);
  entry(557,'颜色和盐分是两项记录','拖末态颜色档位，点开盐分资料核对是否有证据。',[C('附页',['缺测','盐分未变'])],(v,k,h)=>[
    frame()+by([8,v],(n,j)=>at(90+178*j,16,beaker(-47,0,94,105,76,ice)+dim(bar(-46,31,92,72,ochre),n/8)+
      (k?h?dotName(0,66,'盐',plum):pin(0,66,'?'):'')+text(0,130,'色阶 '+n)))+
      select(557,1,k,176,0,135)+trackR(557,0,v,176,154,85)+choice(2,h,h?'有附页':'缺测',303,176,91),
    '色阶由 8 到 '+v+'，查'+name(557,1,k)+'。'+(h?'盐分另测未变。':'盐分无记录。'),'色阶差不等于浓度差，颜色改善不能推断除盐。']);
  entry(558,'两份硬度线索同一时刻吗','拖读数或改甲的参考值，再点时钟。条件不齐时只报告各自记录。',[R('甲读数',50,150,120,'',5)],(v,k,n)=>[
    frame()+by([n,v],(z,j)=>at(95+172*j,98,gauge(0,0,z/150,1.1,j?teal:blue)+clock(-34,-77,j&&k?2:1,.48)+text(0,24,z)+grip(-51+(z-50)*1.02,42,j?0:2,1.02)))+
    select(558,1,k), '甲 '+n+'、乙 '+v+'，'+(k?'时长不同，暂缓比较。':'甲与乙相比，'+delta(n-v,' 个单位')+'。'),'只有同时间、同水量等条件下，记录才可直接对读。']);
  entry(561,'两杯资料达到哪些目标','点原样与处理后记录。拖图中观察窗，区分泥粒与颜色。',[R('检视位置',0,100,45,'%')],(v,k,q)=>[
    frame()+r(2,j=>tap(1,1-k,at(93+j*173,15,beaker(-53,0,106,109,82,j&&k?ice:sand)+
      r(k?2:8,t=>d(-39+17*t%79,43+19*t%58,4,ochre))+target(-36+.72*q,69,17))))+
    select(561,0,v,141)+rail(2,q,0,100,177),'检视位置 '+q+'%。'+(k?'泥粒都少，仅乙同时变浅。':'原样两项相同。')+(v?'两项都降，只有乙符合。':'只比泥粒，两者都符合。'),'目标应按污染物类型拆分。']);
  entry(563,'交换记录行之后还能配对吗','点编号，交换前两行，检查末行重复或模糊有何影响。',[],(n,k,h)=>{
    const ids=[h?0:1,h?1:0,k===0?2:k===1?-1:h?0:1],ok=j=>j>=0&&ids.filter(z=>z===j).length===1;
    return [frame()+by(ids,(a,j)=>tap(0,j+1,at(0,23+40*j,tag(61,0,'气体 '+(j+1),83,j===n-1?teal:navy)+tag(284,0,a<0?'?':String(a+1),84)))+
      (a<0?'':arrow(108,23+40*a,237,23+40*j,ok(a)?jade:berry,j===n-1?4:2)))+select(563,1,k,142)+select(563,2,h),
      name(563,2,h)+'，末行'+name(563,1,k)+'。第 '+n+' 行'+(ok(ids[n-1])?'能':'不能')+'唯一配对，共 '+ids.filter(ok).length+' 行。','每条现象与原样品号对应，位置变化不改身份。'];
  });
  entry(564,'把未知写成未见会多出多少','两排拖柄分别控制已确认与拟标数量。总计九份资料。',[],(n,k,h)=>{
    const z=Math.min(9-n,k),q=9-n-z;
    return [frame()+r(9,j=>dotName(28+j*38,60,j<n?'变':j<n+z||h?'否':'?',j<n?jade:j<n+z?slate:h?berry:ochre))+
      grip(18+n*36,103,0,36)+grip(341-k*36,134,1,-36)+select(564,2,h),
      '有变化 '+n+'，拟标 '+k+'，可标 '+z+'，空白 '+q+'。'+(h?'误归会多 '+q+' 份。':'空白留待核对。'),'总数不能超出原记录，未知不等同于明确未见。'];
  });
  entry(566,'两组浑浊水量一致吗','拖甲乙水量，在同批和异批间切换。图中深浅只示意资料来源。',[R('甲体积',150,350,300,'mL',25)],(v,k,n)=>[
    frame()+by([n,v],(q,j)=>tank(49+178*j,15,84,117,q/350,j&&k?orange:tan)+grip(130+177*j,130-113*q/350,j?0:2,-113/350,true)+
      text(90+178*j,150,q+' mL'))+select(566,1,k),
    '甲 '+n+' mL、乙 '+v+' mL，'+name(566,1,k)+'。'+(v===n&&!k?'已对齐水量和来源。':'材料外还有条件变化。'),'比较材料时还要保持测量方法与其他条件相同。']);

  entry(581,'同样品、不同光源','拖影像时间，点开白色参照。黄色序列只在 8 和 12 秒有图，中间缺帧。',[C('参照',['隐藏','显示'],1)],(n,k,h)=>{
    const gap=k===2&&n>8&&n<12;
    return [frame()+r(2,j=>at(92+j*174,70,b(-72,-56,144,108,k||!j?muted:sea)+
      (gap&&j?pin(0,0,'?'):metalBar(0,0,k===2?j&&n===12?ochre:sand:k||!j?slate:blue,93,55)+
      (h?b(-41,32,79,14,k||!j?paper:ice,2):''))))+select(581,1,k,146)+trackR(581,0,n,177,22,158)+choice(2,h,h?'显示参照':'隐藏参照',268,177,141),
      n+' 秒 · '+name(581,1,k)+'。'+(gap?'没有对应帧。':k===2?n===12?'已有可辨变化。':'尚无可辨变化。':k?'同为白光。':'白色参照也会偏蓝。'),h?'参照有助于分辨光照差。':'当前未显示白片，图色不能单独证明成分变化。'];
  });
  entry(583,'两项水质记录方向一样吗','点指标与两张独立报告。拖前后视图位置，核对是数值、趋势还是标签状态。',[R('对照展开',0,100,88,'%')],(v,k,n)=>{
    const ok=!k||v&&k===1,y=k===1?48:105;
    return [frame()+select(583,1,k,23)+(ok?arrow(44,k===1?105:48,44+2.61*n,y,k?orange:teal,4):
      tag(172,82,v?'标签恢复完整':'无可比读数',195))+
    hint(!v&&!k?'70 → 20':ok?'仅示趋势':'资料状态',137)+select(583,0,v,173,1,151)+rail(2,n,0,100,173,169,165),
    '展开 '+n+'%，'+name(583,0,v)+'，'+name(583,1,k)+'。'+(ok?k?'Q 上升。':v?'颗粒下降。':'颗粒下降 50。':v?'标签恢复。':'缺读数。'),'标签恢复不是水质改善。保留每个指标自己的方向。'];
  });
  entry(589,'从五帧照片读时点与幅度','点一帧，打开毫米标尺和独立鉴别。宽度记录与身份记录分开。',[],(n,k,h)=>{
    const a=[0,0,2,3,5];
    return [frame()+by(a,(v,j)=>tap(0,j+1,at(42+j*69,0,b(-26,14,52,88,paper)+bar(-15,94-v*12,32,v*12,plum)+
      (k?r(7,z=>l(-23,94-z*12,-12,94-z*12,navy,1.6)):'')+
      text(0,125,j*2+' 分')+(j+1===n?bar(-23,134,45,5,ochre):''))))+select(589,1,k,169,1,172)+select(589,2,h,169,178,177),
      '第 '+n+' 张，'+(n*2-2)+' 分钟，'+(n<3?'未见色带。':k?'宽 '+a[n-1]+' mm。':'无标尺，不能读毫米数。')+name(589,2,h)+'。','首张可见在第 4 分钟，不等于变化恰好从该时开始。'];
  });
  entry(594,'相同与不同的数据列','点两列信息，再点候选，查看保留者如何随证据改变。液体密度采用相同单位。',[C('突出',['符合项','排除项'])],(v,k,h)=>{
    const names=[['铁','铝'],['甲','乙'],['甲','乙','丙']][v],a=[[['银白',1538],['银白',660]],[['无色',.8],['无色',1.2]],[[10,80],[10,95],[20,95]]][v],match=row=>row.every((x,j)=>k===1-j||x===a[1][j]);
    return [frame()+select(594,0,v,21)+by(a,(row,j)=>at(0,56+j*34,text(33,5,names[j])+by(row,(x,s)=>tap(1,k===s?2:s,tag(104+s*107,0,x,98,k===1-s?muted:slate)))+
      tap(2,1-h,match(row)!==!!h?pin(301,0,h?'×':'✓'):dash(287,0,317,0))))+select(594,1,k,176),
      name(594,0,v)+'，参照 '+a[1].join(' / ')+'。选'+name(594,1,k)+'，保留 '+names.filter((s,j)=>match(a[j])).join('、')+'。', ['外观与熔点。','外观与密度。','熔点与沸点。'][v]+'当前突出'+(h?'排除项。':'符合项。')];
  });
  entry(596,'从图像异常到可核对条件','点击植株部位。分别展开光照与水分两项记录，避免凭画面猜唯一原因。',[],(n,k,h)=>[
    frame()+stem(71,139,1.33)+d(97,101,13,orange)+target(...[[43,100],[97,101],[71,133]][n-1],18)+
    by([k,h],(v,j)=>tap(j+1,(v+1)%3,at(241,46+j*59,(j?drop(-69,0,.88):d(-69,0,14,gold))+tag(21,0,(j?'水分':'光照')+['未知','一致','不同'][v],117)+tiles(-44,17,v,2,43,5,teal))))+
    tabs(0,n-1,['叶','果','茎'],174,11,335,1),
    '聚焦'+'叶果茎'[n-1]+'。光照'+name(596,1,k)+'，水分'+name(596,2,h)+'。','教材以'+'氮磷钾'[n-1]+'的作用侧重为线索，不代表一个部位只受一种因素影响。']);
  entry(603,'核对样号、独立记录和空白','点编号、分组和空白图示。只核对已有档案，再读留存记录数。',[],(v,k,h,n)=>[
    frame()+tap(0,1-v,r(3,j=>pin(61+116*j,25,v?'?':pageNumber(j))+(v?'':bar(49+116*j,41,23,3,teal))))+
    tap(1,1-k,r(3,j=>arrow(61+j*116,46,k?177:61+j*116,88,k?berry:teal)))+
    tap(2,1-h,r(3,j=>tag(61+j*116,112,j===2?h?'空白异常':'空白正常':'记录 '+pageNumber(j),106,j===2&&h?berry:navy)+(j===2&&h?spot(327,99,berry):'')))+
    tiles(27,140,n,3,104,13,jade,6)+trackR(603,3,n),
    '编号'+name(603,0,v)+'，分组'+name(603,1,k)+'，空白'+name(603,2,h)+'。留存 '+n+' 份。',v||k||h?'记录链存在疑点，暂不作身份结论。':'三项记录无明显冲突，仍需核对方法与检测范围。']);

  entry(605,'气泡录像有几种解释','点来源报告和录像，拖可见气泡数。比对原样、空白、末样中的物质代号。',[R('可见气泡',1,8,4,'个')],(v,k,n)=>[
    frame()+beaker(29,16,84,91,63,ice)+bubble(69,99,n)+r(3,j=>at(183+j*64,0,
    text(0,33,['原样','空白','末样'][j])+pin(0,72,k||v===2?'?':v===1?j===2?'X':'−':j===1?'−':'气')+
    (!k&&v!==2?bar(-18,96,36,5,v===1?teal:blue):'')))+select(605,0,v,135)+select(605,1,k,174,1,159)+rail(2,n,1,8,174,189,143),
    '可见 '+n+' 个气泡，'+name(605,0,v)+'。'+(k?'录像不单独证明反应。':v===1?'已排除混入，末样独有 X，支持出现新物质。':v?'来源未核。':'可能为原有空气逸出。'),'需要独立的前后组成证据。']);
  entry(622,'都能溶解，怎样排除候选','拖组成资料，点样品，查看能区分两者的是哪种离子。',[C('线索',['溶解性','阴离子'],1)],(v,k,h)=>[
    frame()+r(2,j=>tap(1,j,at(93+j*175,0,beaker(-65,25,130,103,73,ice)+
      (h?dotName(0,84,j?'Cl⁻':'CO₃²⁻',j?blue:teal,29):text(0,89,'可溶解'))+
      b(-59+1.18*v,42,118-1.18*v,76,ice,2)+(k===j?bar(-60,135,120,6,ochre):''))))+
    trackR(622,0,v,175,27,138)+tabs(2,h,['溶解性','阴离子'],175,188,167),
    '展开 '+v+'%，'+name(622,1,k)+'。'+(h?k?'查 Cl⁻。':'查 CO₃²⁻。':'均可溶解。'),'相同的溶解记录不能排除其中一种。']);
  entry(632,'身份报告覆盖哪一块表面','拖采样圆心。调半径，检查取样框是否跨过深浅边界。',[R('示意半径',4,16,8,'格')],(v,k,q)=>[
    frame()+metalBar(180,73,muted,260,99)+b(180,25,129,96,navy,1)+target(50+2.6*v,72,2.6*q)+grip(50+2.6*v,142,0,2.6)+select(632,1,k),
    '中心 '+v+'%，'+(v>=50?'深色区。':'灰色区。')+'半径 '+q+' 格。'+(Math.abs(v-50)<q?'跨边界。':'未跨边界。'),['仅照片不能判定身份。','P 报告在对应深色区另检出新物质。','Q 报告只对应另一暗区。'][k]]);
  entry(648,'酸性增强等于土壤板结吗','拖第二期 pH，点击土层结构。调示意粒间距，观察另一指标是否跟随。',[R('示意孔隙',1,5,3,'格')],(v,k,n)=>[
    frame()+tap(1,1-k,r(35,j=>d(23+22*(j%7),29+(k?16:22)*Math.floor(j/7),k?10:10-n,tan,ochre,1)))+
    by([6.8,v],(z,j)=>bar(209+j*69,134-46*(z-5),38,46*(z-5),j?teal:blue)+text(228+j*69,152,z))+
    text(257,20,'pH · 起点 5')+trackR(648,0,v,177,23,139)+rail(2,n,1,5,177,206,128),
    'pH 由 6.8 到 '+v+'，'+(v<6.8?'酸性增强。':v===6.8?'未变。':'酸性减弱。')+'土层设为'+name(648,1,k)+'，孔隙 '+n+' 格。','板结需查相同条件下紧实程度的变化，不能由 pH 单独判断。']);
  entry(658,'资料对象与报告口径是否匹配','拖虚构计数与题设门槛，分别核对对象和条件。数字没有剂量含义。',[],(a,z,k,h)=>[
    frame()+hint('资料索引 · 虚构格数')+tiles(27,53,10,10,31,53,paper,4)+tiles(27,53,a,10,31,53,teal,4)+
    dash(27+31*z,30,27+31*z,125,blood)+grip(27+31*z,39,1,31)+grip(27+31*a,114,0,31)+
    select(658,2,k,161,5,162)+select(658,3,h,161,174,180),
    '模拟量 '+a+'，门槛 '+z+'。对象'+name(658,2,k)+'，条件'+name(658,3,h)+'。',k||h?'对象或条件不对应，暂不套用报告。':'仅核对题示范围，不由单个数字外推。']);
  entry(660,'不同高度的检验记录能否互用','竖拖取证点，切换位置记录与参考状态。探查图仅呈现历史记录。',[C('资料页',['单点','全表'])],(n,k,h)=>[
    frame()+b(32,12,90,132,paper,8,slate,2)+grip(75,35+43*(n-1),0,43,true)+
    r(3,j=>tap(0,j+1,at(0,35+43*j,(h||n===j+1?arrow(120,0,191,0)+tag(265,0,k===2?'参照失效':k===1||j===1?'检出':'缺测',134):dash(157,0,321,0)))))+
    select(660,1,k,174),
    ['出口附近','容器中部','下部'][n-1]+' · '+name(660,1,k)+'。'+(h?'全表对照。':'只读单点。'),k===2?'参照失效，暂缓结论。':'单个位置不能代表整个容器，相同响应也需独立证据确认身份。']);

  return labs;
})();
