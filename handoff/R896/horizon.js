// Offline diagram labs. The old control order and labels are preserved. All
// numerical experiments use schematic data; no external resources or storage.
const horizon896Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,person,tree}=projectLabKit('horizon896');
  const presets=[
    [C("图组",["光滑外表","重复环节","环节与刚毛"],1),R("放大位置",1,12,7,"段")],
    [C("图组",["光滑外表","重复环节","环节与刚毛"],0),R("放大位置",1,12,7,"段")],
    [C("图组",["光滑外表","重复环节","环节与刚毛"],2),R("放大位置",1,12,7,"段")],
    [C("对象",["水螅俯视","涡虫背面"],0),R("切面方向",0,150,30,"°",30)],
    [C("区域",["头","胸","腹"],2),C("显示",["全部","仅体区","重点结构"],0)],
    [C("区域",["头","胸","腹"],0),C("显示",["全部","仅体区","重点结构"],0)],
    [C("区域",["头","胸","腹"],1),C("显示",["全部","仅体区","重点结构"],0)],
    [R("河虾资料展开",0,100,100,"%"),C("观察",["蝗虫","河虾"],1)],
    [C("结构",["鳃","脊柱","尾鳍","胸鳍","躯干"],2),C("图层",["体表","内部"],0),R("尾部摆动",-20,20,0,"°",5)],
    [C("结构",["鳃","脊柱","尾鳍","胸鳍","躯干"],4),C("图层",["体表","内部"],0),R("尾部摆动",-20,20,0,"°",5)],
    [C("结构",["鳃","脊柱","尾鳍","胸鳍","躯干"],0),C("图层",["体表","内部"],1),R("尾部摆动",-20,20,0,"°",5)],
    [C("结构",["鳃","脊柱","尾鳍","胸鳍","躯干"],1),C("图层",["体表","内部"],1),R("尾部摆动",-20,20,0,"°",5)],
    [R("水流进度",0,100,55,"%",5),C("气体",["氧气","二氧化碳"],0)],
    [R("帧序",0,8,6,"帧"),C("片段",["直游","转向"],1),C("显示",["连续轨迹","单帧"],0)],
    [C("视面",["朝上的一侧","贴底的一侧"],0),R("转角",-25,25,5,"°",5)],
    [C("样本",["鲫鱼","黄鳝","海马"],2),C("核对",["体表","结构记录"],0)],
    [C("动物",["兔","狼"],0),C("高亮",["门齿","犬齿","臼齿"],2)],
    [C("动物",["兔","狼"],1),C("高亮",["门齿","犬齿","臼齿"],2)],
    [C("焦点",["翼","尾羽","躯干"],1),R("尾羽偏角",-25,25,5,"°",5)],
    [R("阶段",1,4,1,"次"),C("定位",["气流","气体交换"],0)],
    [C("位置",["卵壳","卵白","卵黄","胚盘"],0),C("图签",["名称","作用"],0)],
    [C("位置",["卵壳","卵白","卵黄","胚盘"],2),C("图签",["名称","作用"],0)],
    [C("位置",["卵壳","卵白","卵黄","胚盘"],1),C("图签",["名称","作用"],0)],
    [C("鸟类",["鸽子","鸵鸟","企鹅"],2),C("查看",["体表","运动"],0)],
    [C("对象",["蚕","蛙","鸡"],1),C("位置",["第一","第二","第三","第四"],1)],
    [C("对象",["蚕","蛙","鸡"],0),C("位置",["第一","第二","第三","第四"],1)],
    [R("图格",1,4,3),C("档案",["连续","第三格缺测"],0)],
    [R("联系图",1,4,4),C("制品",["丝绸衣物","蚕丝被"],0)],
    [R("记录完整度",1,3,2),C("来源",["展签","两本书"],0)],
    [R("指针",1,4,2,"段"),C("图形",["等分","不等分"],0)],
    [C("观察栏",["体表","呼吸"],0),C("资料",["蛙与蜥蜴","羽毛与被毛"],0),C("甲的图注",["完整","只记环境"],0)],
    [C("资料",["甲鱼","鲸"],0),C("特写",["呼吸","另一个特征"],0)],
    [R("时点",1,6,4,"次"),C("记录",["个体甲","个体乙"],0)],
    [R("时点",1,6,4,"次"),C("记录",["个体甲","个体乙"],1)],
    [C("图组",["分裂图","出芽图","个体变大"],1),C("帧",["初期","中间","末帧"],2)],
    [C("图组",["分裂图","出芽图","个体变大"],0),C("帧",["初期","中间","末帧"],2)],
    [C("图组",["分裂图","出芽图","个体变大"],1),C("帧",["初期","中间","末帧"],1)],
    [C("图组",["分裂图","出芽图","个体变大"],1),C("帧",["初期","中间","末帧"],0)],
    [C("图卡",["细菌","酵母菌","病毒"],0),C("标记",["边界","遗传物质","细胞核"],0)],
    [C("图卡",["细菌","酵母菌","病毒"],1),C("标记",["边界","遗传物质","细胞核"],0)],
    [C("图卡",["细菌","酵母菌","病毒"],2),C("标记",["边界","遗传物质","细胞核"],0)],
    [C("定位",["外层","内层","汇集区"],0),C("朝向",["原图","镜像"],0)],
    [C("观察",["沿通道","穿过边界"],1),R("进度",0,10,5,"格")],
    [C("观察",["沿通道","穿过边界"],0),R("进度",0,10,5,"格")],
    [R("膜下移",0,10,6,"格"),C("突出",["外罩","气球","底膜","流动箭头"],3)],
    [R("膜下移",0,10,6,"格"),C("突出",["外罩","气球","底膜","流动箭头"],1)],
    [C("推动",["朝心","反向"],1),C("瓣膜",["省略","有瓣"],1),R("回放进度",0,10,7,"格")],
    [R("排列变化",0,100,73,"%"),C("单个图例",["圆形","短杆","长方形"],0)],
    [R("体细胞对数",1,24,4,"对"),C("阶段",["体细胞","一枚配子","受精后"],1),C("标记",["全部","突出最后一组"],0)],
    [R("体细胞对数",1,24,23,"对"),C("阶段",["体细胞","一枚配子","受精后"],1),C("标记",["全部","突出最后一组"],0)],
    [R("体细胞对数",1,24,23,"对"),C("阶段",["体细胞","一枚配子","受精后"],0),C("标记",["全部","突出最后一组"],1)],
    [R("体细胞对数",1,24,23,"对"),C("阶段",["体细胞","一枚配子","受精后"],0),C("标记",["全部","突出最后一组"],0)],
    [R("窗口起点",1,11,4,"格"),C("层次",["染色体","DNA","标记片段"],0)],
    [R("窗口起点",1,11,4,"格"),C("层次",["染色体","DNA","标记片段"],1)],
    [R("窗口起点",1,11,4,"格"),C("层次",["染色体","DNA","标记片段"],2)],
    [C("左侧标记",["上","中","下"],1),C("右侧标记",["上","中","下"],1),C("右侧版本",["A","a"],1)],
    [C("甲提供",["M","m"],0),C("乙提供",["M","m"],1),C("显示",["亲本","配子","子代"],1)],
    [C("甲提供",["T","t"],0),C("乙提供",["T","t"],1),C("显示",["亲本","配子","子代"],1)],
    [C("甲提供",["M","m"],1),C("乙提供",["M","m"],1),C("显示",["亲本","配子","子代"],1)],
    [C("甲提供",["D","d"],0),C("乙提供",["D","d"],1),C("显示",["亲本","配子","子代"],1)],
    [C("甲提供",["A","a"],1),C("乙提供",["A","a"],1),C("显示",["亲本","配子","子代"],1)],
    [C("图层",["仅丙","丙与丁"],0),C("统计",["亲本","后代","连线"],0)],
    [R("世代行号",1,3,2),C("标签",["遮住行名","恢复行名"],0)],
    [C("高亮",["接穗","砧木","接口"],0),C("记录",["只有接口图","另有新梢记录"],0)],
    [C("高亮",["接穗","砧木","接口"],2),C("记录",["只有接口图","另有新梢记录"],0)],
    [C("高亮",["接穗","砧木","接口"],1),C("记录",["只有接口图","另有新梢记录"],0)],
    [R("耐旱型相对贡献",1,4,3,"份"),R("另一型相对贡献",1,4,2,"份"),R("世代",0,6,3,"代"),C("条件",["原环境","交换优势"],0)],
    [R("深色相对贡献",1,4,3,"份"),R("浅色相对贡献",1,4,2,"份"),R("世代",0,6,3,"代"),C("条件",["原环境","交换优势"],0)],
    [R("深色蛾相对贡献",1,4,1,"份"),R("浅色蛾相对贡献",1,4,2,"份"),R("世代",0,6,3,"代"),C("条件",["原环境","交换优势"],0)],
    [R("甲存活数",0,10,7,"个"),R("乙存活数",0,10,5,"个"),R("甲每个留下",0,4,1,"个"),C("指标",["活到成熟","留下的后代"],1)],
    [R("甲存活数",0,10,8,"个"),R("乙存活数",0,10,6,"个"),R("甲每个留下",0,4,1,"个"),C("指标",["活到成熟","留下的后代"],1)],
    [R("时点",1,6,3,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"格")],
    [R("时点",1,6,3,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"只")],
    [R("时点",1,6,5,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"株")],
    [R("时点",1,7,7,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"格")],
    [R("时点",1,6,4,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"格")],
    [R("时点",1,6,5,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"份")],
    [R("时点",1,6,6,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"格")],
    [R("时点",1,6,5,"次"),C("观察组",["甲","乙"],0),R("基准半宽",1,8,3,"格")],
    [C("当前层",["底层","中层","上层"],1),C("观察条件",["连续露出","中段缺失","中层未见标本"],0)],
    [C("当前层",["底层","中层","上层"],0),C("观察条件",["连续露出","中段缺失","中层未见标本"],0)],
    [C("当前层",["底层","中层","上层"],2),C("观察条件",["连续露出","中段缺失","中层未见标本"],0)],
    [R("深度",0,87,83,"格"),C("显示",["原记录","范围推断"],0)],
    [R("海拔",0,24,20,"格"),C("显示",["原记录","范围推断"],0)],
    [R("新记录中心",10,90,46,"万年前"),R("误差半宽",0,10,2,"万年")],
    [R("新记录中心",10,90,50,"万年前"),R("误差半宽",0,10,6,"万年")],
    [R("转角",0,360,45,"°",15),C("模式",["运动方向","同步覆盖"],0),R("地面点夹角",0,180,90,"°",5)],
    [R("转角",0,360,45,"°",15),C("模式",["运动方向","同步覆盖"],1),R("地面点夹角",0,180,90,"°",5)],
    [R("中继高度",0,100,50,"格"),C("路径",["直达","中继"],1)],
    [R("中继高度",0,100,50,"格"),C("路径",["直达","中继"],0)],
    [C("标记",["地球","月球","火星"],0),R("行星序号",1,8,3,"号")],
    [C("标记",["地球","月球","火星"],1),R("行星序号",1,8,3,"号")],
    [R("平移",-3,3,1,"格"),R("转角",-30,30,0,"°",10),C("图层",["叠加","只看观测"],0)],
    [R("平移",-3,3,-2,"格"),R("转角",-30,30,0,"°",10),C("图层",["叠加","只看观测"],0)],
    [R("转角",0,360,180,"°",15),R("外半径",3,8,6,"cm")],
    [R("转角",0,360,360,"°",15),R("外半径",3,8,6,"cm")],
    [R("甲指数",-12,9,3),R("乙指数",-12,9,6)],
    [R("甲指数",-12,9,-9),R("乙指数",-12,9,8)],
    [R("甲指数",-12,9,-12),R("乙指数",-12,9,-7)],
    [R("甲距离",0,30000,15000,"万千米",1500),R("乙距离",0,30000,7500,"万千米",1500)],
    [R("甲距离",0,20,10,"万光年"),R("乙距离",0,300,250,"万光年")],
    [C("层次",["地球","太阳系","银河系","可观测宇宙"],1),C("显示",["当前范围","包含关系"],0)],
    [C("层次",["地球","太阳系","银河系","可观测宇宙"],2),C("显示",["当前范围","包含关系"],0)],
    [R("原长",1,5,1,"mm"),R("倍率数值",1000,20000,10000,"",1000)],
    [R("经过",0,5,5,"min"),C("探头",["无遮挡","也遮挡"],0)],
    [R("经过",0,5,3,"min"),C("探头",["无遮挡","也遮挡"],0)],
    [R("位置",0,8,4,"格"),C("视图",["红外编码","可见光"],0)],
    [R("位置",0,8,2,"格"),C("视图",["红外编码","可见光"],0)],
    [C("通道",["可见光谱","红外探测","射电记录"],1),R("读点",1,6,3,"号")],
    [C("通道",["可见光谱","红外探测","射电记录"],2),R("读点",1,6,3,"号")],
    [C("光源",["发光","熄灭"],0),C("通道",["畅通","遮住入射","遮住返回"],0)],
    [C("对象",["滤片","不透明物"],0),C("颜色",["红","绿","蓝"],0)],
    [C("出口",["顺序一致","首尾对调"],1),R("追踪",1,4,1,"号")],
    [R("开始",0,18,6,"h"),R("持续",1,6,5,"h"),R("暗夜可用",6,24,10,"h")],
    [R("开始",0,18,12,"h"),R("持续",1,6,5,"h"),R("暗夜可用",6,24,16,"h")],
    [R("高度角",20,80,45,"°"),R("复测偏差",-0.1,0.1,0,"m",0.01)],
    [R("上库",0,8,6,"m"),R("下库",0,8,2,"m"),C("装置",["顺势发电","抽向高处"],0)],
    [R("海侧",0,8,6,"m"),R("库侧",0,8,2,"m"),C("装置",["顺势发电","抽向高处"],0)],
    [R("总输入",0,500,450,"J",10),R("机械输出",0,500,160,"J",10),R("其他输出",0,500,120,"J",10)],
    [R("风能输入",0,500,200,"J",10),R("照明输出",0,500,160,"J",10),R("其他输出",0,500,120,"J",10),R("太阳辐射",0,500,250,"J",10)],
    [R("起始读数",124,126,125,"kWh",0.05),R("本段变化",0,5,2.5,"kWh",0.25)],
    [R("起始读数",11.35,13.35,12.35,"kWh",0.05),R("本段变化",0,1.5,0.75,"kWh",0.075)],
    [R("起始读数",380.6,382.6,381.6,"kWh",0.05),R("本段变化",0,87.2,43.6,"kWh",4.36)],
    [R("累计计数",0,1600,200,"次",10),C("常数",["800 次/kWh","1600 次/kWh"],0)],
    [R("累计计数",0,1600,400,"次",10),C("常数",["800 次/kWh","1600 次/kWh"],1)],
    [R("用量",0,80,40,"单位"),R("每单位折合",0,1,0.3,"标准单位",0.01)],
    [R("用量",0,264,132,"kWh"),R("每单位折合",0,1,0.5,"元",0.01)],
    [R("用量",0,1000,500,"kWh"),R("每单位折合",0,1,0.3,"kg",0.01)],
    [R("甲时长",0,24,3,"h"),R("乙时长",0,24,8,"h")],
    [R("甲时长",0,24,12,"h"),R("乙时长",0,24,6,"h")],
    [C("清单乙",["B、C","C、D"],0),C("设备 B",["运行","停用"],0),R("时长",1,8,2,"h")],
    [C("清单乙",["B、C","C、D"],0),C("设备 B",["运行","停用"],0),R("时长",1,8,4,"h")],
    [R("乙总量",4,16,8,"kg",0.8),R("乙服务量",10,40,20,"人",2),C("口径",["总量","每人"],1)],
    [R("乙总量",25,100,50,"元",5),R("乙服务量",50,200,100,"kWh",10),C("口径",["总量","每kWh"],1)],
    [R("乙总量",150,600,300,"MWh",30),R("乙服务量",6,24,12,"月",1.2),C("口径",["总量","每月"],1)],
    [R("乙总量",60,240,120,"MJ",12),R("乙服务量",2,8,4,"kg",0.4),C("口径",["总量","每kg"],1)],
    [R("水域占比",0,100,71,"%"),C("突出",["水域","陆地"],0)],
    [R("水域占比",0,100,70,"%"),C("突出",["水域","陆地"],0)],
    [R("汽化量",0,50,30,"g"),R("截留比例",0,100,50,"%")],
    [R("汽化量",0,50,30,"g"),R("截留比例",0,100,90,"%")],
    [C("观察段",["融雪","径流","水面蒸发","植物蒸腾","成云"],3),C("图层",["景观","物态"],0)],
    [C("观察段",["融雪","径流","水面蒸发","植物蒸腾","成云"],0),C("图层",["景观","物态"],0)],
    [C("观察段",["融雪","径流","水面蒸发","植物蒸腾","成云"],1),C("图层",["景观","物态"],0)],
    [C("观察段",["融雪","径流","水面蒸发","植物蒸腾","成云"],4),C("图层",["景观","物态"],0)],
    [R("中心",0.9,1.15,1,"",0.005),R("半宽",0,0.1,0.04,"",0.005)],
    [R("中心",1.2,1.3,1.245,"",0.005),R("半宽",0,0.1,0.005,"",0.005)],
    [R("中心",-5,5,0,"",0.1),R("半宽",0,3,3,"",0.1)],
    [R("中心",2.4,3,2.7,"",0.005),R("半宽",0,0.1,0.1,"",0.005)],
    [C("摆放",["原位","对齐"],0),R("乙棒",2,7,6,"cm")],
    [R("直径",1,4,2,"cm",0.1),R("滚过",0,1,0.5,"圈",0.05)],
    [R("视线上移",-3,3,1,"格"),R("加入",0,20,8,"mL")],
    [R("下游面积 / 上游",0.5,2,0.5,"倍",0.1),R("上游静压",2,5,4,"kPa")],
    [R("下游面积 / 上游",0.5,2,1.5,"倍",0.1),R("上游静压",2,5,4,"kPa")],
    [R("气流档位",0,5,3,"档"),C("显示",["观察","解释"],0)],
    [R("温度",0,60,0,"℃"),R("压强",85,120,101.3,"kPa",0.1)],
    [R("温度",0,60,40,"℃"),R("压强",85,120,101.3,"kPa",0.1)],
    [R("用能排放",0,12,6,"吨"),C("追踪",["原料转化","生产用能"],0)],
    [R("乙表",0,100,55,"%"),C("材料",["前后对照","单张标签"],0)],
    [R("光伏",0,60,24),C("来源",["风电","光伏","其他"],0)],
    [R("食物质量",50,1000,250,"克",50),C("范围",["生产","另计运输冷藏"],0)],
    [R("乘客",1,40,40,"人"),C("读数",["全程","人均"],1)],
    [R("废纸",100,1000,500,"千克",100),C("另表指标",["节水","减少固废"],0)],
    [R("海面格数",0,100,71),C("所求",["陆地份额","海水中盐"],0)],
    [C("分母",["地球表面积","地球总水量"],1),C("水量统计",["海水","合并咸水"],0)],
    [R("内部转移",0,8,5,"吨碳"),C("边界记录",["18 入 12 出","44 吨 CO₂ 入"],0)],
    [R("面积",1,24,20,"公顷"),C("视图",["田地","来源对读"],0)],
    [R("乙等效时长",0,8,6,"小时"),C("比较",["装机","发电量"],1)],
    [R("模拟年产量",2,20,5,"单位"),C("右侧资料",["煤表","地区记录"],0)],
    [R("资料 A 核实移除",0,12,6,"吨"),C("范围",["同年同界","未给移除","另例校园"],0)],
    [R("共同质量",1,4,1,"克"),C("口径",["原记录","等质量"],1)],
    [R("今年总量",20,120,60,"单位"),C("今年占比",["25%","40%"],1)],
    [R("样品",100,600,500,"毫升",25),C("份额",["3%","4%","5%"],1)],
    [R("光合吸收",0,16,8,"份"),C("突出",["呼吸","分解"],0)],
    [R("海洋返回",60,100,83,"单位"),C("观察区域",["海洋","大气"],0)],
    [R("人次",1,30,20),C("资料",["单项","同路程"],1)],
    [R("原生铜料",0,90,54,"吨"),C("来源",["矿物来源","再生来源"],1)],
    [R("铝罐数",0,50,30,"件"),C("口径",["按件数","按质量"],0)],
    [R("消耗",0,20,5,"份"),C("读数",["总产生","净变化"],1)],
    [R("生活用水",0,80,20,"万吨"),C("账本",["农业与工业","两区合并"],1)],
    [R("时钟",0,5,3,"分钟"),C("读数",["累计","每分钟"],0)],
    [R("包装质量",100,1000,500,"克",100),C("标签",["18 至 33","20 mg/kg"],0)],
    [R("水体积",50,300,100,"毫升",10),C("气体口径",["可比","待核"],0)],
    [R("示例 pH",0,14,9),C("独立资料",["溶质未知","碳酸钠","碳酸氢钠"],0)],
    [R("阴离子栏展开",0,100,83,"%"),C("高亮",["共同项","差别项"],0)],
    [C("行",["Ca²⁺","未报告行"],0),C("列",["Cl⁻","CO₃²⁻"],1)],
    [C("索引",["熟石灰","石灰石"],0),C("找元素",["钙","氢","碳"],1)],
    [R("分子数",1,4,2,"个"),C("元素",["C","H","O"],1)],
    [C("颜色",["红","紫","蓝"],0),C("读图例",["图甲","图乙"],0)],
    [C("阳离子",["Na⁺","Ca²⁺"],0),C("阴离子",["Cl⁻","OH⁻","CO₃²⁻"],0)],
    [C("材料",["酸","碱","另查组成"],0),C("看哪份",["甲","乙"],0)],
    [R("分子数",1,5,2,"个"),C("标记",["C₂H₅","OH"],1)],
    [C("材料",["U 与 V","K 与 L"],0),C("用哪张",["第一张","第二张","同时用"],2)],
    [C("档案",["两份黄色","三份对照"],0),C("线索",["仅颜色","另查成分"],0)],
    [R("模型份数",1,4,4,"份"),C("清点",["碳","氢","合并"],2)],
    [R("CO",0,5,4,"个"),R("CO₂",0,5,3,"个")],
    [C("看哪边",["石灰石","生石灰"],0),C("元素",["Ca","C","O"],1)],
    [R("模拟下限",9,13,10.5,"%",0.1),C("样品",["10%","10.5%","11%","12%"],1)],
    [R("档案页",1,3,2),C("视图",["式子计数","物质类型"],1)],
    [C("物质",["尿素","氯化铵"],0),C("条件",["含氮","含铵根"],1)],
    [C("行",["第一行","第二行"],0),C("列",["第一列","第二列"],1),C("档案",["虚构资料","教材记录","缺测例"],0)],
    [C("物质",["甲","丙"],0),C("液体",["水","液体乙"],1),C("资料",["观察表","旧记录"],0)],
    [C("页",["题表","裁剪截图"],0),C("格子",["P–X","P–Y"],0)],
    [C("名称",["苏打","小苏打"],0),C("对齐",["Na","H","O"],1)],
    [C("行",["第一行","第二行"],0),C("列",["第一列","第二列"],0),C("例子",["原表","相同预测","钡盐资料"],0)]
  ];
  const routes={
    1250: ["biology.annelid-common-group","用共同的分节结构解释环节动物的归类", 0],
    1365: ["biology.compare-worm-shapes","用相同观察项比较细长动物的体表", 1],
    1836: ["biology.roundworm-annelid-arthropod-structural-key","用体节与关节附肢区分三组常见无脊椎动物", 0],
    1998: ["biology.trace-repeated-ring-segments-and-bristles-in-an-earthworm-diagram","从图中区分环节动物重复体节和辅助运动线索", 2],
    1491: ["biology.invertebrate-symmetry-body-plan-comparison","依据身体对称和消化开口比较常见腔肠与扁形动物", 3],
    1603: ["biology.locust-body-sections","区分蝗虫身体的三区和各区所含的体节", 4],
    1604: ["biology.locust-feed-motion","分清蝗虫取食结构与运动结构", 5],
    1605: ["biology.locust-structure-questions","为蝗虫外形资料分配数量栏和位置栏", 6],
    1787: ["biology.place-insects-within-arthropods-without-naming-every-arthropod-an-insect","用教材举例核对昆虫与节肢动物的包含关系", 6],
    1711: ["biology.pep7u-aquatic-arthropod-case","用水生例子检查关于节肢动物的概括", 7],
    1424: ["biology.fish-body-fin-and-trunk-function","按鱼体运动记录区分推进、转向和平衡", 8],
    1428: ["biology.fish-part-boundary","根据鳃盖后缘和肛门确定鱼体分区", 9],
    1719: ["biology.pep7u-fish-motion-respiration","从鱼体图中区分游泳和水中呼吸的依据", 10],
    2000: ["biology.trace-the-central-vertebral-series-instead-of-counting-external-ridges","沿鱼骨中轴辨认脊椎骨，区别外表分节线索", 11],
    1425: ["biology.fish-gill-current-gas-exchange","跟踪鱼的鳃部水流和气体交换", 12],
    1427: ["biology.fish-hypothesis-match","给鱼的运动假设配上对应画面", 13],
    2005: ["biology.use-both-eye-position-and-resting-side-to-read-a-flatfish-picture","对照眼睛位置与贴底的一侧解释比目鱼图", 14],
    1996: ["biology.test-whether-scales-are-necessary-using-a-labelled-fish-example","借有无鳞片的反例区分鱼类的常见特征与分类依据", 15],
    1606: ["biology.mammal-dentition-and-feeding-evidence","从哺乳动物牙齿形状推断取食分工", 16],
    1744: ["biology.pep7u-shared-tooth-labels","比较兔和狼牙齿图中的共同与特有标注", 17],
    1609: ["biology.match-a-birds-wing-outline-and-tail-to-functions-in-a-labelled-diagram","在展开的家鸽外形图中分别看翼和尾羽", 18],
    1267: ["biology.bird-ventilation-and-gas-exchange","区分鸟的气囊通气与肺的气体交换", 19],
    1266: ["biology.bird-egg-shell-membranes-nutrient-positions","依据剖面区分鸟卵的保护、营养和发育结构", 20],
    1777: ["biology.pep8l-shell-label-position","用鸟卵剖面图辨别外层和内部的不同作用", 21],
    1931: ["biology.suke-r356-egg-shell-and-yolk","用剖面引线区别鸟卵外壳和内部卵黄", 22],
    1712: ["biology.pep7u-bird-majority-scope","区别鸟类的共同特征与多数鸟的运动方式", 23],
    1447: ["biology.frog-development-habitat-transition","用蝌蚪到成蛙记录解释呼吸和运动变化", 24],
    1873: ["biology.silkworm-life-phases","按自然生活史区分家蚕的幼虫、蛹和成虫", 25],
    1619: ["biology.metamorphosis-complete-incomplete-stage-evidence","用阶段特征区分昆虫完全变态和不完全变态", 26],
    1870: ["biology.silk-origin-product","追溯丝绸制品里的生物原料", 27],
    1871: ["biology.silk-source-column","为蚕桑文化资料保留可回查的出处", 28],
    1922: ["biology.suke-r356-circular-diagram-no-time-scale","从生活史图中区分阶段顺序与持续时间", 29],
    1362: ["biology.compare-the-same-anatomical-columns-before-classifying-frogs-and-lizards","用青蛙与蜥蜴表的同名结构栏作对照", 30],
    1746: ["biology.pep7u-softshell-name-test","从鳖的俗称回到类群判断的依据", 31],
    1348: ["biology.compare-body-temperature-with-environment-in-the-same-observation-windows","用同一时段的体温和环境记录区分恒温与变温", 32],
    1819: ["biology.read-temperature-stability-as-a-pattern-across-conditions","由同一动物多时点的体温记录识别稳定模式", 33],
    1255: ["biology.asexual-budding-versus-regeneration","用新个体能否形成区别出芽和修复", 34],
    1260: ["biology.bacterial-binary-fission-evidence","从分裂示意比较细菌繁殖与个体变大", 35],
    1449: ["biology.fungal-spore-versus-seed-and-bud","用已有图示区分真菌孢子和酵母出芽", 36],
    1948: ["biology.suke-r356-natural-division-and-bud","依据图形标记区别分裂和出芽", 37],
    1261: ["biology.bacterial-nucleoid-and-cell-structure","以遗传物质的位置区分细菌与有核细胞", 38],
    1450: ["biology.fungi-cell-types-and-hyphae","结合有核细胞、单细胞或菌丝辨认常见真菌", 39],
    2013: ["biology.virus-noncellular-structure-comparison","从给定结构图辨认病毒的无细胞特征", 40],
    1313: ["biology.bnu-seven-lower-folio-77","读肾脏剖面中的外层与内层", 41],
    1315: ["biology.bnu-seven-lower-folio-81","认识人工器官名称借用的功能", 42],
    1415: ["biology.exchange-function-analogy","用功能上的相似解释人工肺这一称呼", 42],
    1474: ["biology.human-model-flow-versus-wall-transfer","用不同可见符号表示人体模型的流动与跨壁交换", 43],
    1280: ["biology.bnu-seven-lower-folio-140","识别装置示意图与真实结构的差别", 44],
    1627: ["biology.model-part-boundary","核对呼吸模型中部件与所代表结构的关系", 45],
    1476: ["biology.human-structure-model-flow-validation","用可操作的人体模型核验结构与流向", 46],
    1707: ["biology.outline-and-grouping","把单个轮廓和许多个体的排列分栏", 47],
    1321: ["biology.body-cell-gamete-chromosome-count","在简化模型中核对体细胞与配子染色体数", 48],
    1542: ["biology.jishao-r357-half-count","比较配子和体细胞的染色体计数单位", 49],
    1557: ["biology.jishao-r357-paired-diagram","区分染色体图上最后一对的序号和条数", 50],
    1765: ["biology.pep8l-pairs-and-pieces","区分人体染色体资料中的对数与条数", 51],
    1899: ["biology.suke-r354-pairs-after-one-category","从染色体总对数中扣除已标明的一类", 50],
    1338: ["biology.chromosome-dna-gene-nested-map","用层次图解释染色体、DNA和基因的关系", 52],
    1531: ["biology.jishao-r357-chapter-proofs","给遗传物质层次和亲子传递两个问题选图", 52],
    1537: ["biology.jishao-r357-dna-shape","区分DNA形态图和基因位置图", 53],
    1541: ["biology.jishao-r357-gene-plural","识别从“含有基因”到“只含一个”的多余限定", 54],
    1894: ["biology.suke-r354-genome-as-a-collection","分清一段遗传信息与全部遗传信息的范围", 54],
    1905: ["biology.suke-r354-short-mark-on-long-chain","把局部标记与整条遗传信息载体分开读", 54],
    1898: ["biology.suke-r354-paired-location-different-symbols","在一对示意条的对应位置核对基因符号", 55],
    1242: ["biology.allele-one-from-each-parent-trace","沿配子和受精路径追踪同一基因的两个版本", 56],
    1543: ["biology.jishao-r357-information-bridge","用生殖细胞补足亲代和子代之间的连线", 57],
    1553: ["biology.jishao-r357-one-per-gamete","分清一枚配子和一对基因的记法", 58],
    1582: ["biology.jishao-r357-two-origins","核对子代符号是否各有一个亲代来源", 59],
    1763: ["biology.pep8l-nuclear-parent-source","用亲子代示意图追踪遗传信息的来源", 60],
    1906: ["biology.suke-r354-source-lines-and-parent-count","沿来源箭头区分亲本数和后代数", 61],
    1767: ["biology.pep8l-pea-generation-row","识别豌豆图中被省略的世代标记", 62],
    1457: ["biology.graft-rootstock-scion-function-lineage","依据结构和来源区分嫁接的接穗与砧木", 63],
    1458: ["biology.grafting-project-before-after-evidence","用接口和后续生长两类证据评价嫁接模型", 64],
    1536: ["biology.jishao-r357-diagram-label-pairs","在嫁接示意图中核对两个部分的名称", 65],
    1238: ["biology.adaptation-selection-variation","用已有差异解释自然选择", 66],
    1844: ["biology.selection-pressure-changing-environment","比较环境改变前后不同性状的繁殖优势", 67],
    1977: ["biology.suke-r356-traits-and-adaptation-summary","给自然选择的单元总结配上有差异的群体证据", 68],
    1575: ["biology.jishao-r357-survival-and-offspring","比较长颈个体的存活与后代两列记录", 69],
    1842: ["biology.selection-claims-reproduction-survival-distinction","区分自然选择资料中的存活差异和繁殖贡献", 70],
    1361: ["biology.compare-sustained-pressure-with-local-ecosystem-recovery","先按地域和时间判断生态承载压力能否缓解", 71],
    1370: ["biology.conservation-recovery-evidence-across-generations","用野外种群及生境的长期指标评价保护效果", 72],
    1382: ["biology.distinguish-a-restoration-activity-photo-from-later-vegetation-outcomes","用植树照片说明活动发生，另用后续记录判断成效", 73],
    1405: ["biology.ecobottle-time-series-and-failure-revision","按生态瓶的连续记录修正方案", 74],
    1406: ["biology.ecological-recovery-and-limits","用时间序列判断生态系统调节及其限度", 75],
    1408: ["biology.ecosystem-restoration-multiple-indicators","用基线、参照与多项指标评价生态修复", 76],
    1546: ["biology.jishao-r357-limited-recovery","在生态系统总结中保留调节能力的限度", 77],
    1846: ["biology.separate-a-disturbance-snapshot-from-further-recovery-evidence","用恢复前后序列解释一次受扰照片的限度", 78],
    1988: ["biology.support-a-biodiversity-stability-claim-with-more-than-one-kind-of-record","给多样性与生态稳定的说法配多类证据", 77],
    1445: ["biology.fossil-record-gaps-preservation-sampling","辨认化石缺口是灭绝线索还是保存和采样问题", 79],
    1446: ["biology.fossil-superposition-relative-timeline","在未扰动岩层中按上下关系排列化石相对先后", 80],
    1547: ["biology.jishao-r357-missing-preservation","辨别化石记录不足和生物从未存在", 79],
    1584: ["biology.jishao-r357-undisturbed-beds","在地层记录中把相对先后和确切年份分开", 81],
    1600: ["biology.limit-deep-habitat-claims-to-observed-evidence","用深海生物记录分开出现证据和分布推断", 82],
    1856: ["biology.separate-an-observed-high-altitude-occurrence-from-a-distribution-limit","分清高海拔见到的植物与整个分布上限", 83],
    1811: ["biology.read-a-fossil-groups-age-range-without-assigning-it-to-one-named-specimen","把化石记录的类群年代范围与具体实例分开", 84],
    1472: ["biology.human-evolution-evidence-updates","用新发现修正人类演化示意图的范围", 85],
    105: ["physics.distinguish-orbit-and-no-attraction","从近地航天器的轨迹判断地球引力仍在作用", 86],
    154: ["physics.interpret-a-geostationary-satellite-coverage-footprint","分别解释同步转发装置的相对位置和覆盖范围", 87],
    500: ["physics.suke9-lower-moon","从月球背面示意图说明中继路径", 88],
    592: ["physics.test-the-two-clear-paths-in-a-relay-model","在直线传播的模型中逐段检查中继路径", 89],
    455: ["physics.suke8-lower-orbit","按距太阳远近辨认地球的邻居", 90],
    456: ["physics.suke8-lower-probe","按天体和任务核对月球与火星探测记录", 91],
    315: ["physics.separate-a-predicted-position-from-a-telescope-observation","分清望远镜发现中的预测位置、实际观测及持续跟踪", 92],
    465: ["physics.suke8-lower-starchart","用古代星图辨认恒星的相对位置", 93],
    121: ["physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle","在同轴轮径记录中分开角转量与边缘路程", 94],
    195: ["physics.jiaoke8-upper-mechanical","按运动路线区分直线和曲线运动", 95],
    67: ["physics.compare-orders-of-length-on-a-shared-metre-scale","在共同米尺度上比较数量级并读清标注对象", 96],
    447: ["physics.suke8-lower-levels","按研究尺度把问题归入微观与天文两组", 97],
    509: ["physics.suke9-lower-scale","按给出的直径比读原子结构示意图", 98],
    448: ["physics.suke8-lower-lighttime","从日地距离估算光的传播时间", 99],
    449: ["physics.suke8-lower-lightyear","由光年辨认星系距离的量纲", 100],
    88: ["physics.cosmic-scale-order","按包含关系排列天文观测对象的层次", 101],
    441: ["physics.suke8-lower-hierarchy","沿章节结构图区分包含和并列关系", 102],
    475: ["physics.suke8-lower-tinycore","把微观尺寸比换算成放大模型的尺寸", 103],
    102: ["physics.distinguish-invisible-radiation-evidence-from-an-untested-dark-spot","用红端外的对照读数辨认不可见辐射的证据", 104],
    365: ["physics.sk8u-infrared-trend","用温度曲线辨认红光外的热效应", 105],
    287: ["physics.read-an-infrared-image-colour-as-a-code-for-a-reported-temperature","按图例读取红外图的色彩编码与温度资料", 106],
    512: ["physics.suke9-lower-spectrum","在电磁波谱上核对波段与应用", 107],
    42: ["physics.classify-electromagnetic-spectrum-uses-by-signal-band-and-material-response","按频段和物质响应区分常见电磁波的用途", 108],
    256: ["physics.match-chinese-telescope-survey-records-to-optical-or-radio-signals","用实测信号说明我国光谱巡天和射电望远镜的不同贡献", 109],
    194: ["physics.jiaoke8-upper-luminous","按光从哪里来辨认自身发光的物体", 110],
    208: ["physics.jiaoke8-upper-reflector","从入光与返回方向区分反光片和灯", 110],
    312: ["physics.self-light-test","根据光的来源判断发亮物体是否属于光源", 110],
    336: ["physics.sk8u-bright-surfaces","区别发光天体和借光可见的表面", 110],
    596: ["physics.trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction","用从光源到物体再到眼睛的光路解释为什么看得见", 110],
    111: ["physics.distinguish-which-colours-are-transmitted-by-a-filter-and-reflected-by-a-surface","按滤片透过与不透明物反射分别判读可见颜色", 111],
    32: ["physics.check-whether-a-fiber-bundle-preserves-the-order-of-image-points","以图像位置对应关系区别单纤维通光与成束转送图形", 112],
    66: ["physics.compare-observation-site-records-by-air-disturbance-and-length-of-darkness","按空气扰动和连续黑夜分别比较观测场地", 113],
    393: ["physics.sk8u-telescope-comparison","为望远镜观察记录标明目标与时段", 114],
    301: ["physics.repeat-check-claim","用独立复测检查从偶然发现得到的判断", 115],
    387: ["physics.sk8u-sky-question","把日月变化的描述改写为物理问题", 115],
    116: ["physics.eight-lower-read-two-way-flow-and-net-storage-in-pumped-hydro-diagrams","用上下库的双向记录区分抽水、发电和净储水", 116],
    580: ["physics.suke9-upper-tidal-head","从涨落潮水位差读出发电条件", 117],
    10: ["physics.balance-energy-input-output-and-storage-over-a-chosen-interval","用输入、输出和储能改变量核对能量账目", 118],
    11: ["physics.balance-two-inputs-storage-and-outputs-for-mixed-energy-lighting","给风光照明的双输入、储能和输出配平", 119],
    263: ["physics.meter-energy-conversion","从电能表差值换算焦耳数", 120],
    291: ["physics.read-electricity-meter-differences-over-the-same-load-window","用电能表累计差量核对用电窗口", 121],
    499: ["physics.suke9-lower-meter-span","用电能表首末读数核对分段耗电量", 122],
    84: ["physics.convert-electricity-meter-revolutions-with-its-revolutions-per-kilowatt-hour-constant","按电能表的每千瓦时转数把转盘读数换成电能", 123],
    498: ["physics.suke9-lower-meter","从电能表常数读出脉冲代表的电能", 124],
    265: ["physics.normalize-energy-ledger-entries-by-conversion-coefficients","按表给折算系数把不同能源换到同一基准", 125],
    482: ["physics.suke9-lower-bill","用账单中的用电量与单价核算电费", 126],
    491: ["physics.suke9-lower-equivalent","按题给系数换算同等发电量所对应的资源量", 127],
    54: ["physics.compare-energy-supply-options-for-the-same-service-and-boundary","用相同交付量、边界和时段比较能源方案", 128],
    318: ["physics.separate-an-energy-project-timeline-from-performance-data","从能源设施资料中区分建设年代、运行时长和产出", 129],
    8: ["physics.audit-a-room-inventory-for-duplicate-appliance-counts","合并房间清单时用设备编号排除重复计数", 130],
    526: ["physics.suke9-upper-chapter-electricity","从生活中的用电提出电路问题", 131],
    53: ["physics.compare-emissions-after-normalizing-energy-service","用单位服务的排放量复核交通方案", 132],
    486: ["physics.suke9-lower-criteria","把理想能源的要求拆成可比较的指标", 133],
    488: ["physics.suke9-lower-debate","辨认发电方案辩论中证据的适用范围", 134],
    544: ["physics.suke9-upper-fuel-comparison","比较汽车能源时先统一用量口径", 135],
    164: ["physics.jiaoke8-upper-blue","区分地球表面水覆盖比例与淡水比例", 136],
    400: ["physics.sk8u-water-shares","区别水域面积占比和淡水水量占比", 137],
    50: ["physics.compare-covered-and-uncovered-water-loss-using-a-fair-condensation-and-return-model","比较带盖和敞口容器的水量变化，解释冷凝回流", 138],
    142: ["physics.identify-the-water-vapour-route-in-a-diagram-with-distinct-source-and-collected-water","读淡化原理图时分清原水、水汽和收集端", 139],
    172: ["physics.jiaoke8-upper-cycle","辨认循环图中的蒸发、蒸腾和径流", 140],
    217: ["physics.jiaoke8-upper-source-table","用形态和来源两栏描述河流水体", 141],
    313: ["physics.separate-a-moving-water-arrow-from-a-changing-state-in-a-water-cycle-diagram","按水的物态有没有变给循环箭头分组", 142],
    391: ["physics.sk8u-stream-cycle","沿高山到河谷的路线区分融化和流动", 141],
    598: ["physics.trace-phase-changes-in-a-local-water-return-path","沿一次降水的来路和去向辨认物态变化与可用淡水", 143],
    77: ["physics.compare-valid-hydrometer-reading-intervals-with-a-stated-acceptance-band","用有效的密度读数区间核对给定允差", 144],
    155: ["physics.interpret-a-repeatable-density-discrepancy-between-sources","从不同来源样品的稳定密度差提出待检验的解释", 145],
    395: ["physics.sk8u-tunnel-offset","把工程偏差与允许范围放在同一尺度上", 146],
    443: ["physics.suke8-lower-identify","用密度范围筛选可能的材料", 147],
    46: ["physics.compare-apparent-length","用同一长度标准复核目测的长短关系", 148],
    382: ["physics.sk8u-ruler-contrast","用同一把尺复核横放与竖放的长度", 148],
    260: ["physics.measure-coin-diameter-and-circumference-with-contact-or-rolling","用相切挡板和整周滚动分别测硬币的直径与周长", 149],
    284: ["physics.read-a-concave-meniscus-at-eye-level-and-correctly-subtract-cylinder-positions","用平视的凹液面最低点读量筒并正确取体积差", 150],
    293: ["physics.reason-about-flow-speed-and-pressure-under-comparable-conditions","比较同高度稳定流动处的流速和静压并核对前提", 151],
    467: ["physics.suke8-lower-stream","用流速和静压比较解释侧向偏移", 152],
    468: ["physics.suke8-lower-strip","从纸条偏转辨认两侧气流差异", 153],
    290: ["physics.read-density-tables-with-the-given-temperature-and-pressure","核对密度表适用的温度和压强", 154],
    607: ["physics.use-a-noncombustion-model-to-test-how-gas-motion-drives-an-output","在无明火教具中检验气体膨胀如何带动机械输出", 155],
    658: ["chemistry.beijing-nine-upper-bj-cement","分清原料转化排放和能源相关排放", 156],
    660: ["chemistry.beijing-nine-upper-bj-charts","拆开温室效应贡献率和大气体积分数", 157],
    662: ["chemistry.beijing-nine-upper-bj-clean","区分场馆使用的电和电能来源", 158],
    670: ["chemistry.beijing-nine-upper-bj-footprint","根据食物质量折算同口径的碳足迹", 159],
    686: ["chemistry.beijing-nine-upper-bj-travel","用相同出行任务比较低碳方案", 160],
    727: ["chemistry.beijing9-lower-benefit","按同一回收量比较资源节约数据", 161],
    764: ["chemistry.beijing9-lower-ocean-area","区分海洋面积占比与海水组成", 162],
    816: ["chemistry.check-the-denominators-of-ocean-surface-coverage-and-earth-water-storage","分别核对海洋覆盖率和海水储量份额的分母", 163],
    834: ["chemistry.close-an-atmospheric-carbon-ledger-at-a-declared-boundary","只计穿过大气边界的碳流并统一质量口径", 164],
    839: ["chemistry.compare-annual-material-output-with-a-matched-production-basis","按相同年度和产出质量比较天然材料与合成材料的供应", 165],
    913: ["chemistry.energy-capacity-vs-output","区分能源装机比重与实际发电量占比", 166],
    914: ["chemistry.estimate-a-fossil-reserve-duration-only-under-a-fixed-annual-flow","用储量和年产量估算静态年限并标明假设", 167],
    923: ["chemistry.explain-carbon-neutrality-with-a-bounded-balance-of-emissions-and-removals","用同口径排放和移除辨别低碳、净零与统计边界", 168],
    945: ["chemistry.hujiao-nine-upper-folio-117","区分等量放热比较与总量比较", 169],
    959: ["chemistry.hujiao-nine-upper-folio-136","用份额和总量审视家庭能源变迁", 170],
    971: ["chemistry.hujiao-nine-upper-folio-148","依据气体组成图比较二氧化碳含量", 171],
    979: ["chemistry.hujiao-nine-upper-folio-155","分开登记二氧化碳的产生与消耗", 172],
    980: ["chemistry.hujiao-nine-upper-folio-156","从碳循环箭头核对净交换量", 173],
    983: ["chemistry.hujiao-nine-upper-folio-159","比较相同出行任务的排放估算", 174],
    992: ["chemistry.hujiao-nine-upper-folio-167","区分新采矿物和再生金属", 175],
    1015: ["chemistry.hujiao-nine-upper-folio-192","统一废金属调查中的统计单位", 176],
    1039: ["chemistry.hujiao-nine-upper-folio-43","追踪氧气进出大气的方向", 177],
    1057: ["chemistry.hujiao-nine-upper-folio-66","在区域用水表中分别汇总水量", 178],
    1068: ["chemistry.hujiao-nine-upper-folio-77","用单位时间处理量检查效率结论", 179],
    1096: ["chemistry.iodine-basis-interval","按“以碘计”换算一包食盐中的元素质量范围", 180],
    1121: ["chemistry.normalize-dissolved-gas-volume-to-one-water-volume-under-matching-reporting-conditions","按一致条件把气体体积换成每单位水体积的溶解读数", 181],
    643: ["chemistry.acid-class-vs-solution-lookup","把溶液酸碱性和溶质类别分作两个问题", 182],
    646: ["chemistry.acid-ion-overlap","用两份离子清单找出酸的共性与差异", 183],
    714: ["chemistry.beijing-nine-upper-solubility-legend","按行列及图例区分难溶和没有列出数据", 184],
    721: ["chemistry.beijing9-lower-alias","校对熟石灰与石灰石的名称卡", 185],
    734: ["chemistry.beijing9-lower-citrate","读柠檬酸分子式中的下标", 186],
    754: ["chemistry.beijing9-lower-indicator-scope","用图例约束天然色素的判断范围", 187],
    792: ["chemistry.beijing9-lower-solubility-key","按行列和图例复核溶解性记号", 188],
    827: ["chemistry.classify-common-acids-and-bases-by-aqueous-ion-evidence-and-formula-context","用水溶液中的特征离子辨认常见酸与碱", 189],
    915: ["chemistry.ethanol-formula-hydrogen","按结构简式核对乙醇中全部氢原子", 190],
    927: ["chemistry.find-the-intersection-of-two-qualitative-colour-records","取两张颜色对照卡的交集并保留未分开的候选", 191],
    928: ["chemistry.flower-color-candidates","从花汁对照表找出同色样品的判断边界", 192],
    936: ["chemistry.hujiao-nine-upper-folio-106","从色素分子式核对多组模型球数", 193],
    944: ["chemistry.hujiao-nine-upper-folio-116","区分一氧化碳与二氧化碳符号", 194],
    969: ["chemistry.hujiao-nine-upper-folio-146","比较石灰石成分和生石灰的元素清单", 195],
    1004: ["chemistry.hujiao-nine-upper-folio-180","核对合金成分中的含量下限", 196],
    1101: ["chemistry.lime-names","用主要成分区分石灰石、生石灰与熟石灰", 197],
    1120: ["chemistry.nitrogen-label-ammonium","区分含氮成分和含铵根的成分", 198],
    1139: ["chemistry.read-a-solute-solvent-result-matrix-with-one-identity-held-fixed","固定一种物质读溶质与溶剂的交叉结果表", 199],
    1143: ["chemistry.read-cross-matched-solute-and-solvent-comparisons-from-a-two-by-two-record","用成对记录分别判断溶质和溶剂对溶解的影响", 200],
    1153: ["chemistry.read-the-special-dash-in-a-solubility-table-within-its-stated-conditions","按表注区分溶解性记号与组合状态", 201],
    1193: ["chemistry.soda-formula-difference","配对苏打与小苏打的俗名、化学式和用途", 202],
    1212: ["chemistry.use-a-solubility-table-to-find-a-discriminating-precipitate-in-a-reaction-record","用室温溶解性表筛选能区分候选离子的证据", 203],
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
  const defs=(id,stops)=>'<defs>'+by(stops,([q,a,z])=>'<radialGradient id="hz896'+id+q+'" cx="35%" cy="27%" r="80%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></radialGradient>')+'</defs>';
  const paint=(i,q)=>'url(#hz896'+i+q+')';
  function add(i,title,prompt,extra,draw){
    const [id,goal,base]=routes[i],controls=presets[base].map(c=>({...c})).concat(extra);
    if(labs[id])throw Error(id);
    lab(id,title||goal,'horizon896-'+id,prompt,controls,'核对原理',raw=>{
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



  const arcDots=(x,y,R,a,b0,c=teal,w=2)=>poly(ary(37,j=>[x+R*cos(a+(b0-a)*j/36),y+R*sin(a+(b0-a)*j/36)]),c,w);

  // Scale readings use nominal instrument units, independent of screen size.
  const span=(i,x,j=0)=>[x,orig(i,j).min,orig(i,j).max];
  const twin=(i,a,z)=>pairRails(span(i,a),span(i,z,1));
  const dash=(x,y,u,v,c=slate)=>l(x,y,u,v,c,1.5,'4 4');
  const block=(x,y,w=42,h=35,c=sand)=>at(x,y,b(-w/2,-h/2,w,h,c,4,ochre,1.5)+l(4-w/2,4-h/2,w/2-4,h/2-4,tan,2)+l(w/2-4,4-h/2,4-w/2,h/2-4,tan,2));
  const beaker=(x,y,w,h,z,c=sea)=>at(x,y,b(0,h-z,w,z,c,2)+e(w/2,h-z,w/2,Math.min(3,z*.45),sky,blue,1)+p('M0 0V'+h+'H'+w+'V0','none',navy,2)+
    r(11,j=>l(w-(j%5?6:11),j*h/10,w,j*h/10,slate,1.5))+l(5,7,5,h-7,paper,2));
  // Anatomy is diagrammatic. The zoom lens has its own scale, independent of
  // the overview. Trace markers identify stages, not transit times or rates.
  const tissue=i=>frame('#f6f3ee')+defs(i,[['p','#ffeae3','#db7069'],['a','#ffcfbf',blood],['v',sky,blue],['n','#ffeda9',tan],['c','#daf4eb','#59a9a3']]);
  const lens=(x,y,R,body,c=navy)=>at(x,y,d(0,3,R+3,'#173b4c24')+d(0,0,R,paper,c,4)+body+
    arcDots(0,0,R-5,210,250,muted,2.2));
  const capillary=(x,y,w,h=21,c=rose)=>b(x,y,w,h,c,h/2,blood,1.4)+
    r(Math.floor(w/28),j=>at(x+14+28*j,y+h/2,e(0,0,8,5,blood)+e(0,0,5,2,'#f7958b'),1,28*(j%3-1)));
  const lungs=(x,y,i,q=1)=>at(x,y,r(2,j=>group(
    p('M5 -22C11 -42 38 -23 39 24Q39 34 25 29L6 22Q1 11 5 -22Z',paint(i,'p'),berry,1.6)+
    p('M0 -14L22 1L32 1M16 -3V14L11 17M16 7L27 18M23 1L27 -10','none',paper,3.2),
    'transform="scale('+(j?1:-1)+' 1)"'))+l(0,-44,0,-14,slate,7)+r(7,j=>l(-4,-43+4*j,4,-43+4*j,paper,1.6)),q);
  // The lens links the same individual to a magnified feature, not an
  // additional specimen. Angles of joints are schematic, not performance data.
  const labWindow=(x,y,body,R=60)=>lens(x,y,R,body,slate);
  const eye=(x,y,q=5)=>d(x,y,q,navy,paper,1.7)+d(x-q*.28,y-q*.31,q*.25,paper);
  const labelAt=(i,k,j=0)=>labels(i,j)[k];
  const bends=(x,y,w,h,a,c)=>at(x,y,at(0,0,l(0,0,w,h,c,4)+at(w,h,l(0,0,14,-12,c,3)+d(0,0,3,c),1,a),1,-a*.35));
  const crust=(i,x,y,shrimp,a=0,q=1)=>at(x,y,
    p('M-69 -18Q-97 -31 -108 -5M-68 -14Q-96 -20 -106 -8','none',navy,2)+
    at(10,0,shrimp?
      r(7,j=>at(6+j*9,.5*j*j,e(0,0,12,18-j,paint(i,'p'),berry,1),1,j*9))+
      p('M65 16Q79 12 89 18L77 24L83 35L61 28Z',coral,berry):p('M-20 -17Q30 -23 86 -7Q59 16 -12 12Z',paint(i,'c'),pine,2)+
      r(7,j=>l(8+j*9,-17+j,9+j*9,12-j*1.4,jade,1.6)),1,a*.15)+
    e(-22,-4,33,22,paint(i,shrimp?'p':'c'),navy,1.6)+e(-60,-5,20,20,paint(i,shrimp?'p':'c'),navy,1.5)+eye(-63,-11)+
    p('M-78 4Q-73 18 -63 17L-69 7Z',tan,ochre,1.6)+
    (shrimp?r(5,j=>bends(-40+j*10,8,-15+j*6,24,a,berry)):
      p('M-18 -21Q12 -36 74 -12Q0 -5 -18 -12Z',mint,pine)+
      bends(-43,11,-18,24,-a,navy)+bends(-26,10,0,29,a,navy)+
      at(-9,6,l(0,0,26,-25,pine,8)+l(26,-25,47,30,navy,3)+l(47,30,62,30,navy,3),1,-a*.4)),q);
  for(const i of [1250,1365,1836,1998])add(i,'分节与附肢 · 沿体表放大','在横向局部移动观察窗。点放大图切换关节附肢对照。刚毛和分节附肢看起来一样吗？',[C('放大内容',['本体','节肢动物对比'])],(k,n,h)=>{
    const X=25+(n-1)*15,Y=j=>82+12*sin(j*24);
    return [tissue(i)+p('M25 82Q68 108 109 85T190 71','none',rose,35)+
      r(12,j=>tap(1,j+1,at(25+15*j,Y(j),e(0,0,k?10:16,18,paint(i,'p'),k?berry:'none',1)+
        (k===2?l(0,17,-4,25,ochre,2):''),1,16*cos(j*24))))+target(X,Y(n-1),20)+
      tap(2,1-h,labWindow(282,73,h?crust(i,0,0,false,15,.43):
        b(-47,-19,94,38,paint(i,'p'),16,berry)+
        (k?r(4,j=>l(-33+22*j,-18,-33+22*j,18,berry,2)+(k===2?l(-28+22*j,18,-33+22*j,30,ochre,3):'')):'')))+
      text(110,30,'观察窗 '+n+' / 12',157)+tabs(0,k,labels(i)),
      labelAt(i,k)+' · 第 '+n+' 处。'+(h?'对照图为蝗虫。':'放大体表。')+['光滑轮廓未提供分节证据。','相似体节连续重复。','刚毛可辅助运动。'][k],
      '分节是身体结构线索。环节动物的刚毛与节肢动物分节的附肢不同，不能仅凭细长外形分类。'];
  });
  add(1491,'从中线判断对称','拖动虚线的方向。点图切换水螅俯视或涡虫背面。简化轮廓只用于比较对称方向。',[C('分区',['轮廓','标出口的位置'])],(k,a,v)=>{
    const ok=!k||a===0;
    return [tissue(1491)+tap(0,1-k,at(100,82,k?
      p('M-28 -48L-37 -62Q0 -56 37 -62L28 -48Q24 38 0 66Q-24 38 -28 -48Z',paint(1491,'c'),jade,2)+eye(-10,-41)+eye(10,-41):
      r(12,j=>at(0,0,p('M-4 -25L0 -59L4 -25Z',grass,pine),1,j*30))+d(0,0,32,paint(1491,'c'),jade,2),
      1,0)+(v?target(100,k?99:82,8):'')+at(100,82,dash(0,-70,0,70,blood),1,a))+
      panel(204,26,145,'两半镜像',ok?'是':'否')+choice(2,v,v?'收起标记':'定位消化开口',276,119,v?109:144)+rail(1,a,0,150),
      labelAt(1491,k)+'，切面方向 '+a+'°。'+(ok?'两侧可重合。':'偏离唯一对称轴。')+(v?'标出消化开口的投影位置。':'只看轮廓。'),
      '水螅辐射对称，涡虫两侧对称。两种例子都只有一个消化开口，涡虫的口位于腹面。'];
  });
  for(const i of [1603,1604,1605,1787])add(i,'蝗虫 · 展开侧视图','点头、胸、腹切换观察窗，调整足的示意角度。侧视只画一侧的三条足。',[R('关节姿态',0,30,10,'°',5)],(k,h,a)=>{
    const X=[48,85,151][k],Y=[70,77,71][k];
    return [tissue(i)+crust(i,107,77,false,a,.91)+
      r(3,j=>tap(0,j,h===1?b([20,68,113][j],h===1?44:23,[43,42,84][j],59,'#fff4bf99',9,slate,1.5):
        d([48,85,151][j],72,21,'#ffffff06','none')))+
      target(X,Y,h===2?27:21)+labWindow(284,72,k===0?
        e(0,0,33,34,paint(i,'c'),jade)+eye(-9,-14,12)+p('M-6 12L-26 36L8 29Z',ochre)+l(3,-12,30,-40,ink,3):
        k===1?r(3,j=>bends(-10,-13+13*j,25,12,a,pine)+bends(-10,-13+13*j,-23,12,-a,pine)):
        r(5,j=>e(-32+j*16,0,10,25-2*j,paint(i,'c'),jade,1)))+
      text(180,147,['头部 · 触角和口器','胸部 · 三对足','腹部 · 可见重复体节'][k],223)+tabs(0,k,labels(i)),
      labelAt(i,k)+' · '+labelAt(i,h,1)+'。姿态 '+a+'°，'+['头部有感觉和取食结构。','足着生于胸部，三对共六条。','腹部的分节不等于全身的体区划分。'][k],
      '昆虫属于节肢动物。蝗虫的身体分头、胸、腹三个体区，每个体区还可包含多个体节。'];
  });
  add(1711,'一陆一水 · 关节对照','拖河虾资料，从局部附肢到全身。点两种动物，对照运动结构。',[R('附肢姿态',0,30,5,'°',5)],(v,k,a)=>[
    tissue(1711)+b(0,76,360,78,sky,0)+tap(1,0,crust(1711,118,42,false,a,.81))+
    tap(1,1,crust(1711,119,113,true,-a,.81))+
    b(7+220*v/100,77,220*(1-v/100),75,pale,0)+target(89,k?127:54,16)+labWindow(286,77,bends(-15,-17,9,31,a,k?berry:pine)+
      e(-15,-18,k?16:21,10,k?rose:mint,ink))+tabs(1,k,['蝗虫','河虾']),
    '河虾资料展开 '+v+'%，'+labelAt(1711,k,1)+' · 附肢姿态 '+a+'°。',
    '河虾在水中生活，蝗虫在陆地活动。两者都具有分节的附肢，栖息地不能单独决定是不是节肢动物。']);
  const gill=(x,y,q=1)=>at(x,y,r(6,j=>at(0,0,p('M0 -32Q-17 -8 -10 28Q5 7 0 -32Z',j%2?blood:coral,berry,1.1),1,-20+9*j)),q);
  const fish=(i,x,y,a=0,k=0,q=1)=>at(x,y,
    at(59,0,p('M-5 0Q26 -14 46 -34L39 0L47 31Q22 19 -5 6Z',tan,ochre,2)+r(5,j=>l(0,2,36,j*10-20,ochre,1.1)),1,a)+
    p('M-14 -28Q15 -66 38 -25L28 -15Z',tan,ochre)+p('M12 21L35 41L40 19Z',tan,ochre)+
    p('M-93 -1C-70 -44 5 -52 62 -9L62 9C5 49 -64 36 -93 -1Z',paint(i,'c'),navy,1.7)+
    eye(-62,-12,7)+p('M-92 -1L-74 4M-49 -22Q-37 6 -50 22','none',navy,1.8)+
    (k?gill(-51,2,.68)+r(10,j=>at(-32+j*9,0,p('M-3 0L0 -17L1 0L7 16Z',paper,slate,.65)+b(-4,-4,8,8,paper,2,slate))):
      r(3,j=>r(7,m=>arcDots(-27+11*m,10*j-11,6,-75,75,jade,1.2)))+
      p('M-37 4Q-16 1 -12 26Q-37 19 -37 4Z',tan,ochre)),q);
  for(const i of [1424,1428,1719,2000])add(i,'鱼体结构 · 切开轴向观察','点体表或内部，拖尾部摆动，比较尾鳍末端与脊柱在图上的位置。侧面图只表示结构关系，摆角示意俯视时的变化。',[C('放大镜',['定位','细节'])],(k,h,a,z)=>{
    const pt=[[53,85],[100,82],[158+33*cos(a),82+33*sin(a)],[78,92],[101,67]][k],u=labelAt(i,k);
    return [tissue(i)+tap(1,1-h,fish(i,101,82,a,h,.91)+(k===4?dash(61,36,61,137)+dash(123,36,123,137):''))+
      target(...pt,z?21:14)+tap(3,1-z,labWindow(282,66,
        [gill(0,3,1.24),r(5,j=>at(-33+16*j,0,p('M-5 0L0 -29L1 0L11 28Z',sand,ochre)+b(-7,-7,14,14,paper,3,slate))),
          at(-26,0,p('M0 0L61 -29L54 0L61 29Z',tan,ochre)+r(5,j=>l(0,0,54,12*j-24,ochre,1.5)),1,a),
          p('M-30 -19Q15 -27 30 27Q-21 28 -30 -19Z',tan,ochre)+r(5,j=>l(-30,-19,-15+j*10,18,ochre)),
          fish(i,0,0,a,h,.48)+dash(-22,-27,-22,28)+dash(12,-27,12,28)][k],z?61:54))+
      text(262,141,u+' · '+['气体交换','内部支撑','推进与转向','协助平衡','鳃盖后缘到肛门'][k],177)+tabs(0,k,labels(i)),
      u+' · '+labelAt(i,h,1)+'，尾部示意转角 '+a+'°。'+(z?'展开细节。':'位置对照。'),
      ['水经口进入，流经鳃丝后排出。鳃内毛细血管有助于气体交换。','脊柱位于内部，不能把鳞片当成一节节脊椎骨。','躯干和尾部摆动参与推进，尾鳍还能影响方向。','胸鳍能协助改变方向与维持姿态。','两条虚线是鳃盖后缘和肛门处的简化分界。'][k]];
  });
  add(1425,'鱼鳃 · 从水流到血流','拖动口边的水流标记，点放大图转换追踪气体。注意水流箭头与跨壁扩散箭头方向不同。',[C('层次',['鳃丝','贴近血管'])],(v,k,h)=>{
    const P=[[18,85],[50,83],[75,83],[81,100],[102,120]];
    return [tissue(1425)+fish(1425,103,82,0,1,.81)+poly(P,blue,4)+track(P,v/100,gold)+
      tap(1,1-k,labWindow(276,75,b(-50,-28,100,26,sky,11)+capillary(-48,9,96)+arrow(-38,-16,37,-16,blue)+
        arrow(3,k?17:-16,3,k?-16:17,k?ochre:jade,4),h?67:61))+
      text(81,142,'水由口进入',124)+rail(0,v,0,100,178,21,142)+tabs(1,k,['氧气','二氧化碳'],178,183,169),
      '水流 '+v+'% · '+(h?'贴近毛细血管。':'观察鳃丝。')+(k?'二氧化碳从血液进入水。':'氧气从水进入血液。'),
      '水流不断更新鳃丝表面的水，气体通过薄壁扩散。图中蓝箭头为水流，红色管道内是血液。'];
  });
  add(1427,'鱼的路径 · 对齐前后帧','横拖帧序，比较头朝向和实际轨迹。点画面切换单帧，看看哪些线索消失。',[],(n,k,h)=>{
    const X=j=>62+j*27,Y=j=>139-(k?j*j*1.3:0),a=j=>k?-Math.atan(2.6*j/27)*180/Math.PI:0;
    return [frame(ice)+r(4,j=>l(12,31+j*33,345,31+j*33,paper,2))+
      (!h?poly(ary(9,j=>[X(j),Y(j)]),blue,2.4,'4 4')+r(9,j=>spot(X(j),Y(j),slate,4)):'')+
      tap(2,1-h,at(X(n),Y(n),at(0,0,fish(1427,0,0,14*sin(n*90),0,.39),1,180)+arrow(0,-22,31,-22,blue),1,a(n)))+
      text(97,22,'方向角约 '+fmt(-a(n),1)+'°',144)+rail(0,n,0,8,178,22,155)+tabs(1,k,labels(1427,1),178,201,151),
      '第 '+n+' 帧 · '+labelAt(1427,k,1)+' · '+labelAt(1427,h,2)+'。方向角约 '+fmt(-a(n),1)+'°。',
      h?'只看一帧只能判断当前姿态。':'按位置先后比较切线方向。'+(k?'后续位置朝向逐步改变。':'各帧保持同一朝向。')];
  });
  add(2005,'比目鱼 · 翻面与转角','点成鱼平面图翻面，再转动示意图。两眼所在的一侧是否随转角改变？',[C('视野',['全身','眼位'])],(k,a,h)=>[
    tissue(2005)+tap(0,1-k,at(113,81,p('M53 0L86 -27V27Z',sand,ochre)+e(0,0,71,44,k?ivory:paint(2005,'n'),ochre,4)+
      r(12,j=>d(-32+j%6*14,-14+28*Math.floor(j/6),3,k?muted:tan))+(k?'':eye(-44,-17)+eye(-46,4))+
      (h?target(-45,-5,20):''),1,a))+
    tap(2,1-h,labWindow(278,78,k?d(0,0,38,ivory,ochre):d(0,0,38,sand,ochre)+eye(-8,-14,9)+eye(6,15,9),h?63:56))+
    rail(1,a,-25,25),'转角 '+a+'° · '+(h?'放大':'全身')+'，'+labelAt(2005,k)+'可见 '+(k?0:2)+' 只眼。',
    '典型成鱼两眼在朝上的同一侧。转动画面和翻看身体另一面得到的证据不同。']);
  add(1996,'鳞片线索 · 打开内外层','切换鱼类样例，放大体表或读内部结构。比较哪一项证据在三者中都有。',[C('追踪',['体表','脊柱','鳃'])],(k,h,v)=>{
    const s=labelAt(1996,k),img=[fish(1996,110,78,0,h,.93),
      p('M24 67Q47 91 113 68Q160 52 191 93Q176 44 109 53Q38 53 24 67Z',paint(1996,'n'),ochre,2)+eye(43,65),
      p('M48 49L67 43C70 17 106 12 124 33Q155 70 111 104C89 138 159 130 130 111Q148 140 99 139C58 122 115 91 86 62L48 58Z',paint(1996,'n'),ochre,2)+eye(84,39)][k];
    return [tissue(1996)+tap(1,1-h,img+(h?l(34,149,177,149,teal,4):''))+labWindow(284,71,[k?e(0,0,42,28,sand,ochre):
      r(4,j=>arcDots(-24+j*12,0,20,-79,79,jade,3)),r(5,j=>b(-35+14*j,-14,12,28,rose,5,berry)),gill(0,2)][v])+
      text(268,149,v===2?'鳃':v?'脊柱':k?'无普通鳞片':'可见鳞片',149)+tabs(0,k,labels(1996)),
      s+' · '+labelAt(1996,h,1)+'。'+['查体表。','体内有脊柱。','有鳃。'][v],
      '三者均属鱼类。鲫鱼有鳞片，黄鳝和海马都可用作“所有鱼都有鳞片”的反例。'];
  });
  const tooth=(x,y,j,q=1)=>at(x,y,p(['M-11 -13H10L6 16Q1 29 -5 13Z','M-10 -10L0 -22L10 -10L4 17Q0 28 -3 17Z','M-17 -14L-7 -18L0 -11L12 -16L16 -11L10 17L4 4L-5 20Z'][j],ivory,ochre,1.5),q);
  for(const i of [1606,1744])add(i,'看牙冠 · 兔和狼','点牙列选择一类牙，比较切断、撕裂与磨碎的形状线索。图示类别与分工，数量不按真实齿式。',[C('局部',['牙冠','分工'])],(k,h,v)=>{
    const absent=!k&&h===1;
    return [tissue(i)+p('M14 75Q82 83 188 66L171 108Q59 135 29 100Z',rose,berry,2)+
      r(3,j=>tap(1,j,at(39+58*j,69,(k||j!==1?tooth(0,0,j):dash(-17,0,17,0))+(h===j?target(0,0,24):''))))+
      labWindow(275,69,absent?text(0,5,'无犬齿',83):tooth(0,0,h,v?1.65:2.2))+
      text(277,146,absent?'齿隙':v?['切断','撕裂','磨碎和切割'][h]:labelAt(i,h,1),142)+tabs(0,k,labels(i)),
      labelAt(i,k)+' · '+labelAt(i,h,1)+'，'+(v?'看分工。':'看牙冠。')+(absent?'兔的门齿和臼齿间有齿隙。':'形态与取食功能有关。'),
      '兔的牙列无犬齿。狼有较突出的犬齿，不可凭一颗牙断定全部食谱。'];
  });
  const feather=(x,y,a,c=blue,q=1)=>at(x,y,p('M0 11Q-23 -3 1 -39Q21 -3 0 11Z',c,navy,.7)+
    l(0,19,0,-31,paper,1.4)+r(5,j=>p('M-7 '+(j*5-22)+'l7 4l7 -4','none',ice,.9)),q,a);
  const pigeon=(i,x,y,a,m=1,q=1)=>at(x,y,
    at(0,26,r(6,j=>feather(0,0,150+12*j,slate,.8)),1,a)+
    r(2,j=>group(p('M-5 6Q-30 -53 -97 -39L-50 14L-20 20Z',paint(i,'v'),slate,1.6)+
      r(6,k=>feather(-79+10*k,-14+4*k,-44+k*3,k%2?sea:blue,1.14)),
    'transform="scale('+(j?-m:m)+' 1)"'))+
    e(0,0,18,41,paper,slate,1.6)+d(0,-36,15,teal,slate)+p('M-7 -46L0 -61L7 -46Z',tan,ochre)+eye(-9,-41,3)+eye(9,-41,3),q);
  add(1609,'展翼 · 观察尾羽和方向','俯视鸽子。拖动尾羽偏角，点尾羽或翼比较功能。结构位置示意不用于计算升力。',[R('展开幅度',30,100,100,'%',10)],(k,a,z)=>{
    const X=108-66*z/100;
    return [tissue(1609)+pigeon(1609,108,83,a,z/100,.92)+
      by([[X,66],[108-25*sin(a),131],[108,83]],([x,y],n)=>tap(0,n,d(x,y,18,'#ffffff20',slate,1)+(k===n?target(x,y,18):'')))+
      labWindow(286,78,k===0?feather(0,7,26,blue,1.4):k===1?r(5,j=>feather(0,-18,a+152+14*j,slate,1)):e(0,0,23,41,sky,slate,2))+
      text(286,151,labelAt(1609,k),114)+rail(1,a,-25,25),
      labelAt(1609,k)+' · 展开 '+z+'%，尾羽偏转 '+a+'°。',['翼参与升力和推进。','尾羽辅助维持稳定和控制方向。','躯干部支撑并连接运动结构。'][k]];
  });
  add(1267,'一团空气 · 两次吸呼','按次序追踪一团空气的主要去向。点击气体交换，核对气囊与肺的职责。忽略并行气流。',[R('段内位置',0,100,50,'%',5)],(n,h,u)=>{
    const A=[[16,38],[75,103],[129,55],[182,103],[215,30]],N=['气管','后气囊','肺','前气囊','体外'];
    return [tissue(1267)+r(2,j=>at(75+j*107,115,e(0,0,30,n%2?37:21,sky,blue,2)+
      text(0,12,j?'前气囊':'后气囊',59)))+lungs(129,56,1267,.81)+
      poly(A,muted,3)+arrow(...A[n-1],...A[n],teal,3.2)+track([A[n-1],A[n]],u/100)+
      tap(1,1-h,labWindow(286,74,h?capillary(-41,9,82)+arrow(0,-29,0,16,blue)+arrow(18,14,18,-31,berry):lungs(0,7,1267,1.13),h?61:57))+
      text(286,149,labelAt(1267,h,1),131)+rail(0,n,1,4),
      '第 '+n+' 段 '+(n%2?'吸气':'呼气')+'，由'+N[n-1]+'到'+N[n]+'。进度 '+u+'%，观察'+labelAt(1267,h,1)+'。',
      '气囊配合肺通气，气体交换主要在肺进行。气囊本身不是主要的气体交换部位。'];
  });
  const eggShape=(i,x,y,h=1,q=1)=>at(x,y,p('M-82 -5C-83 -84 61 -73 88 0C69 74 -82 81 -82 -5Z',h?ivory:sand,ochre,5)+
    (h?d(8,1,37,paint(i,'n'),ochre,1)+e(7,-34,11,5,paper,ochre,1)+
      p('M-80 -18Q-61 0 -78 19Q-62 0 -80 -18Z',sky,slate,2)+p('M-28 5Q-38 20 -45 6T-63 1M44 1Q51 13 59 1T78 0','none',muted,3):
      r(15,j=>e(-62+(j*19)%120,-35+(j*27)%69,3.1,2.3,tan))),q);
  for(const i of [1266,1777,1931])add(i,'卵的剖面 · 营养与保护','点卵在完整外表和内部剖面之间切换。选右侧放大部位，核对哪些结构在表面看不到。',[C('层次',['完整','剖面'],1)],(n,k,h)=>{
    const s=['保护和通气','水和营养','营养储存','胚胎发育'][n],A=[[-79,5],[-42,-28],[9,5],[7,-34]][n];
    return [tissue(i)+tap(2,1-h,eggShape(i,105,79,h)+(h||n===0?target(105+A[0],79+A[1],12):''))+
      tap(1,1-k,labWindow(278,65,[b(-39,-12,78,24,sand,3,ochre)+r(3,j=>l(-22+22*j,-14,-22+22*j,14,paper,3)),
        e(0,0,41,32,ivory,muted,2)+r(4,j=>d(23*sin(j*80),19*cos(j*80),6,ice)),d(0,0,41,paint(i,'n'),ochre),
        e(0,11,41,25,sand,ochre,1.6)+e(0,-11,24,10,paper,ochre,1.8)][n],k?57:53))+
      text(278,143,k?s:labelAt(i,n),140)+tabs(0,n,labels(i)),
      (h?'剖面':'完整卵')+' · '+labelAt(i,n)+' · '+(k?'看作用':'看名称')+'。'+s+'。'+(!h&&n?'须打开切面才能定位。':''),
      '卵壳保护内部并有细小气孔。卵黄和卵白供给营养，受精卵的胚盘可发育为胚胎。'];
  });
  add(1712,'羽毛 · 飞行之外的鸟类','逐个查看鸟类体表与运动方式，拉开翼的角度，比较哪一种证据能够支持归类。',[R('姿态',0,40,15,'°',5)],(k,h,a)=>[
    tissue(1712)+[pigeon(1712,103,80,2,.6+a/100,.82),
      e(104,74,47,32,slate,ink)+l(72,65,54,23,sand,12)+e(48,21,18,12,sand,ochre)+eye(45,18)+
        r(2,j=>at(102+16*j,93,l(0,0,0,47,tan,6)+l(0,47,-14,47,ochre,4),1,(j?1:-1)*a)),
      at(106,78,e(0,0,37,66,navy)+e(4,6,29,47,paper)+eye(9,-45)+p('M12 -41L47 -34L17 -26Z',tan)+
        r(2,j=>at(j?30:-30,-15,e(0,22,8,36,slate),1,(j?-1:1)*a)),1,h?69:0)][k]+
    tap(1,1-h,labWindow(286,72,h?r(3,j=>arrow(-32,j*22-25,32,j*22-25,teal)):feather(0,14,30,teal,1.42)))+
    text(275,151,h?['可飞行','善奔跑','善游泳'][k]:'都有羽毛',155)+tabs(0,k,labels(1712)),
    '姿态 '+a+'°。'+labelAt(1712,k)+' · '+labelAt(1712,h,1)+'。'+['鸽子能飞。','鸵鸟能跑但不会飞。','企鹅能游泳但不会飞。'][k],
    '三种鸟体表都有羽毛。会飞并非所有鸟都具备的特征。']);
  const cater=(i,a=0)=>r(8,j=>d(-43+12*j,3*sin(32*j)+a*sin(50*j),9,paint(i,'c'),pine,1.3))+eye(-46,-3,3);
  const chrysalis=(i,h=0)=>e(0,0,21,35,paint(i,'n'),ochre,2)+r(6,j=>arcDots(0,-7+j*6,15,15,165,ochre))+(!h?'':r(7,j=>at(0,0,e(0,0,25,38,'#fffdd429',tan),1,j*18)));
  const moth=(i,a=0)=>r(2,j=>at(0,0,at(j?20:-20,-10,e(0,0,18,29,paint(i,'n'),ochre,1.5)+d(0,0,8,berry),1,j?38:-38)+e(j?20:-20,14,18,15,sand,ochre,1.8),1,j?a:-a))+
    e(0,0,6,26,slate)+d(0,-23,7,navy)+p('M-3 -27L-11 -38M3 -27L9 -38','none',navy,1.5);
  const frog=(i,n)=>n===1?p('M-8 -4Q8 -23 45 -3Q17 -4 -8 8Z',aqua,teal)+e(-13,0,18,15,paint(i,'c'),pine)+eye(-19,-5,3):
    p('M-25 -9Q-25 -39 0 -28Q25 -39 25 -9L20 19Q0 43 -20 19Z',paint(i,'c'),pine,2)+r(2,j=>at(0,0,eye(j?15:-15,-22)+
      group(p('M19 -3L32 6L38 -7M11 17L32 3L20 22L36 33','none',pine,5),'transform="scale('+(j?1:-1)+' 1)"')))+
      (n===2?p('M-5 26L6 47L4 26Z',teal):'');
  const phaseIcon=(i,k,n)=>!n?e(0,0,18,23,k===1?sky:ivory,ochre,2)+d(0,0,8,k===1?navy:sand):
    k===1?frog(i,n):k===2?n===1?eggShape(i,0,0,true,.5):
      at(0,0,e(0,0,33,21,n===2?sand:rose,ochre)+d(-23,-21,17,tan)+eye(-28,-27)+p('M-35 -16L-48 -13L-35 -11Z',orange)+
       l(-9,17,-12,32,ochre,3)+l(11,17,16,32,ochre,3),n===2?.75:1):
      n===1?cater(i):n===2?chrysalis(i):moth(i);
  const livingStages=[['卵','幼虫','蛹','成蛾'],['受精卵','蝌蚪','幼蛙','成蛙'],['受精卵','胚胎发育','雏鸡','成鸡']];
  for(const i of [1447,1873])add(i,'生活史 · 并排相邻两帧','点阶段小图，放大前后两个阶段，比较外形与呼吸或运动。时间间隔为示意。',[C('邻帧',['前一帧','后一帧'],1)],(k,n,h)=>{
    const q=clamp(n+2*h-1,0,3),L=livingStages[k];
    return [tissue(i)+tabs(0,k,labels(i),19)+by([n,q],(j,z)=>tap(2,1-h,at(78+186*z,91,
      at(0,0,phaseIcon(i,k,j),z?.84:1.1)+text(0,58,L[j],128))))+
      arrow(h?137:196,87,h?196:137,87,teal)+tabs(1,n,L),
      labelAt(i,k)+' · 第 '+(n+1)+' 阶段为'+L[n]+'。'+(h?'向后':'向前')+'对照'+(n===q?'已在端点。':L[q]+'。'),
      ['蚕茧由丝组成，蛹是茧内的发育阶段。','蝌蚪以鳃呼吸，用尾游动。随变态出现四肢，成蛙用肺呼吸，皮肤也参与气体交换。','鸡的胚胎在卵内发育，没有蛹期。'][k]];
  });
  add(1619,'家蚕与蝗虫 · 证据是否连续','点放大窗切换物种。拖动记录帧，对照第三格缺测时能否仅凭空白判断有无蛹。',[C('放大',['家蚕','蝗虫'])],(n,k,u)=>{
    const show=(j,h)=>k&&j===2?pin(0,0,'?'):!h||j===0?phaseIcon(1619,0,j):at(0,0,crust(1619,0,0,false,8),.18+j*.1);
    return [tissue(1619)+r(2,h=>r(4,j=>tap(0,j+1,at(33+j*51,51+h*66,show(j,h),.41))))+
      b(9+51*(n-1),14,49,135,'none',8,teal,2)+tap(2,1-u,labWindow(281,70,show(n-1,u)))+
      text(282,149,(u?'蝗虫':'家蚕')+' · '+(k&&n===3?'缺测':u?['卵','若虫','若虫','成虫'][n-1]:livingStages[0][n-1]),133)+tabs(1,k,labels(1619,1)),
      '图格 '+n+'，'+labelAt(1619,k,1)+'。查看'+(u?'蝗虫。':'家蚕。')+(k?'缺测不等于没有发生。':'连续记录中家蚕有蛹期，蝗虫无蛹期。'),
      '家蚕完全变态，蝗虫不完全变态。图中的两帧若虫是同一阶段中的不同记录。'];
  });
  add(1922,'蝴蝶生活史 · 阶段与时长','点扇区，比较等分与不等分。图上未给时间单位，不据此推断各阶段的真实时长。',[C('查看',['本阶段','后续'])],(n,k,v)=>{
    const z=n-1,A=k?[-90,-32,132,195,270]:[-90,0,90,180,270],s=['卵','幼虫','蛹','成虫'];
    return [tissue(1922)+r(4,j=>tap(0,j+1,arcDots(103,83,61,A[j]+3,A[j+1]-3,[teal,blue,plum,tan][j],j===z?27:16)))+
      at(105,83,phaseIcon(1922,0,z),.73)+arrow(194,80,223,80,slate)+tap(2,1-v,labWindow(285,79,phaseIcon(1922,0,(z+v)%4),v?56:52))+
      text(288,150,s[(z+v)%4],102)+tabs(1,k,labels(1922,1)),
      labelAt(1922,k,1)+' · '+s[z]+' → '+(z===3?'下一代':'')+s[n%4]+'。小窗为'+(v?'后续':'当前')+'阶段。',
      '蝴蝶经历卵、幼虫、蛹和成虫。扇区大小变化不改变先后，时长需另查连续记录。'];
  });
  const weave=(x,y,n=5)=>at(x,y,b(-34,-28,68,56,sand,3,ochre)+r(n,j=>l(-29+j*57/n,-28,-29+j*57/n,28,rose,4)+l(-34,-25+j*53/n,34,-25+j*53/n,teal,3)));
  add(1870,'从制品回看 · 丝的来源','拖动联系图，比较原料、材料和制品。点放大图切换细节。',[C('视野',['外形','局部'])],(n,k,h)=>{
    const s=['家蚕','蚕茧','蚕丝材料',labelAt(1870,k,1)],icon=j=>[cater(1870),chrysalis(1870,1),weave(0,0,10),k?weave(0,0):p('M-15 -31L-43 -12L-26 4L-21 1V32H21V1L26 4L43 -12L15 -31Q0 -9 -15 -31Z',rose,berry,2)][j];
    return [tissue(1870)+r(4,j=>tap(0,j+1,at(30+50*j,75,icon(j),.46)))+target(30+50*(n-1),75,24)+
      tap(2,1-h,labWindow(280,74,h&&n>1?weave(0,0,12):at(0,0,icon(n-1),h?1.1:.97)))+text(177,149,s[n-1],184)+tabs(1,k,labels(1870,1)),
      s[n-1]+' · '+(h?'局部':'外形')+'。'+s.join(' → ')+'。','这里追踪特定制品中的蚕丝，家蚕吐丝结茧。并非所有衣物或被子都含蚕丝。'];
  });
  add(1871,'桑蚕资料 · 回查展签和书页','点来源图切换展签和书页，逐条补齐出处。示例只标需要记录的字段。',[C('查看',['来源','材料细节'])],(n,k,v)=>{
    const S=k?['分别记书名','分别记页码','两书年代分列']:['馆名','展品编号','展签要点'];
    return [tissue(1871)+tap(1,1-k,k?r(2,j=>b(15+j*66,35,61,79,paper,5,slate,2)+r(6,z=>l(23+j*66,46+10*z,71+j*66,46+10*z,muted,2))):weave(84,74,v?10:5))+
      r(3,j=>tap(0,j+1,tag(250,35+j*42,S[j],n>j?179:150,n>j?teal:slate)))+rail(0,n,1,3,173,24,139)+tabs(2,v,['来源','细节'],173,178,165),
      labelAt(1871,k,1)+' · 已记录 '+n+' 栏，'+(v?'查看细节。':'查看来源。')+(n===3?'栏目齐全。':'下一项是'+S[n]+'。'),
      k?'两本书若有不同说法，应各自注明书名与页码。':'展签要同时能定位展品并说明原文要点。'];
  });
  const scales=(x,y,q=1)=>at(x,y,r(3,j=>r(4,u=>at(-29+19*u+(j%2)*5,-18+19*j,p('M-10 -6H10Q10 10 0 12Q-10 10 -10 -6Z',j%2?grass:mint,pine,1.4)))),q);
  add(1362,'同栏比较 · 体表与呼吸','点图切换证据，若甲只剩环境记录，就不能用它补填体表或呼吸特征。',[],(v,k,z)=>{
    const A=k?['羽毛','被毛']:v?['肺和皮肤','肺呼吸']:['裸露湿润','角质鳞片'];
    return [tissue(1362)+by(A,(s,j)=>tap(0,1-v,at(92+176*j,73,
      labWindow(0,0,z&&!j?text(0,5,'缺结构图注',98):v?lungs(0,4,1362,j?1.1:.96)+(!k&&!j?arcDots(0,0,48,24,156,teal,4):''):
      k?j?r(8,m=>at(-34+9*m,0,p('M0 30Q11 -4 0 -34','none',ochre,4))):feather(0,11,26,blue,1.31):j?scales(0,0):frog(1362,3),v?59:55)+
        text(0,79,z&&!j?'仅有环境记录':v&&k?'肺呼吸':s,155))))+tabs(0,v,labels(1362)),
      labelAt(1362,k,1)+' · '+labelAt(1362,v)+'。'+(z?'缺少甲对应的图注。':k&&v?'鸟类与哺乳动物都以肺呼吸。':A.join(' 与 ')+'。'),
      '比较时须用同一观察栏目。成蛙皮肤裸露且湿润，蜥蜴有角质鳞片。缺了结构资料，不能只凭环境反推。'];
  });
  add(1746,'俗名与结构 · 看背甲和呼吸','点体形切换两种水生动物，对照呼吸与其他结构。',[C('视野',['外形','结构'])],(k,j,h)=>[
    tissue(1746)+tap(0,1-k,at(108,80,k?p('M-83 0C-72 -54 0 -55 56 -10L85 -36L74 0L86 25L48 12Q-52 69 -83 0Z',paint(1746,'v'),navy)+eye(-51,-9):
      r(4,v=>at(0,0,e(0,49,12,21,pine),1,50+90*v))+e(-63,0,21,12,grass,pine)+eye(-69,-5,3)+e(0,0,58,46,paint(1746,'c'),pine,3),
      1,h?8:0))+
    tap(1,1-j,labWindow(284,72,!j?lungs(0,6,1746,1.1):k?text(0,6,'哺乳',83):e(0,0,43,37,mint,pine,3)))+
    text(278,150,k?'哺乳动物':'爬行动物',122)+tabs(0,k,labels(1746)),
    labelAt(1746,k)+' · '+labelAt(1746,j,1)+'，'+(h?'结构':'外形')+'。'+(k?'鲸用肺呼吸，哺乳。':'甲鱼是鳖，具有背甲，用肺呼吸。'),
    '水中生活和俗名里的鱼字都不能单独作为鱼类归属依据。']);
  for(const i of [1348,1819])add(i,'体温与环境 · 同时点对齐','拖动时间光标，蓝色环境和橙色体温共用一条温标。点曲线查看另一组课堂记录。',[C('读法',['时点','极差'])],(n,k,h)=>{
    const L=[15,19,22,28,25,16],A=k?[16,19,23,27,25,17]:[38,38.1,38.2,38,37.8,38.1],X=j=>25+40*j,Y=v=>142-3.9*(v-12);
    return [frame()+graph(9,79,232,143/2,5)+by([L,A],(S,j)=>tap(1,1-k,poly(S.map((v,u)=>[X(u),Y(v)]),j?orange:blue,3)+
        by(S,(v,u)=>spot(X(u),Y(v),j?orange:blue,4))))+dash(X(n-1),11,X(n-1),144)+grip(X(n-1),142,0,40)+
        tap(2,1-h,panel(250,18,104,h?'环境极差':'环境',fmt(h?13:L[n-1])+' ℃')+panel(250,85,104,h?'体温极差':'体温',fmt(h?k?11:.4:A[n-1])+' ℃')+
        (h?bar(252,141,k?80:8,8,blood):''))+tabs(1,k,labels(i,1)),
      labelAt(i,k,1)+' · '+(h?'极差':'时点')+'模式。第 '+n+' 次，环境 '+L[n-1]+' ℃，体温 '+A[n-1]+' ℃。所列体温极差 '+(k?11:.4)+' ℃。',
      '用多时点的最高值减最低值比较变化幅度，不能只凭单次体温和环境的差异作分类。'];
  });
  const strand=(x,y,q=1,c=plum)=>at(x,y,p('M-16 -2 Q-9 -17 -5 -3T6 1T14 3Q8 14 -1 4T-16 -2','none',c,2.6),q);
  const microbe=(i,n,v=2)=>n===0?b(-46,-25,92,50,paint(i,'c'),24,jade,3)+b(-42,-21,84,42,'none',20,teal)+
    (v?strand(0,0,1.42):'')+r(9,j=>d(32*cos(j*40),15*sin(40*j),1.8,jade)):
    n===1?e(0,0,39,32,paint(i,'n'),ochre,3)+e(0,0,35,28,'none',tan)+(v===2?d(-8,0,17,lilac,plum,2.5):'')+(v?strand(-8,0,.88):'')+d(20,-6,9,paper,tan):
    d(0,0,29,lilac,plum,1.5)+r(16,j=>spot(29*cos(j*22.5),29*sin(j*22.5),teal,6.3))+(v?strand(0,0,1.3):'');
  for(const i of [1261,1450,2013])add(i,'','点左侧换图，点圆窗逐层显露。核对遗传物质外有没有独立核膜。',[],(n,v)=>{
    const what=[['细胞壁与膜','无核膜包围','无成形细胞核'],['细胞壁与膜','位于核内的部分','可见核的边界'],['蛋白质外壳','外壳以内','没有细胞核']][n][v];
    const ring=[[37,36,29],[0,-8,0],[0,-8,0]][v][n];
    return [tissue(i)+by(labels(i),(s,j)=>tap(0,j,b(9,7+50*j,113,45,n===j?sand:paper)+at(36,29+50*j,microbe(i,j),.47)+text(88,34+50*j,s,58)))+
      tap(1,(v+1)%3,lens(230,80,68,at(0,0,microbe(i,n,v),1.31)+target(ring*1.31,0,v?24:12)))+
      tabs(1,v,labels(i,1)),labelAt(i,n)+' · '+what,
      [v?'图示细菌的遗传物质集中在拟核区，没有成形的核。':'细菌有细胞结构。点圆窗展开内部。',
       '酵母是真菌。图示只突出细胞核中的遗传物质，菌丝形态需要另查其他真菌图。',
       '这是简化的病毒图。外壳不等于细胞膜。图中不含细胞结构，各图大小不按比例。'][n]];
  });
  for(const i of [1255,1260,1449,1948])add(i,'','点时间片，切换轮廓与内部标志。沿外缘找新个体脱离的那一帧。',[C('对照层',['外缘','内部标志'],1)],(n,v,k)=>{
    const stage=a=>{
      const cell=(x,y,w,h,c='c')=>e(x,y,w,h,paint(i,c),jade,2.5)+(k?strand(x,y,.04*w):'');
      return n===0?(a===0?cell(0,0,41,28):a===1?
        p('M0 -13 C-62 -64 -86 65 0 13 C86 65 62 -64 0 -13Z',paint(i,'c'),jade,2)+(k?strand(-26,0)+strand(26,0):''):cell(-33,0,26,21)+cell(33,0,26,21)):
        n===1?cell(-17,0,34,33,'n')+(a?cell(a===1?15:50,-17,11+4*a,9+a*4,'n'):''):
        cell(0,0,23+10*a,23+8*a,'p');
    };
    const split=n<2&&v===2;
    return [tissue(i)+by(labels(i,1),(s,j)=>tap(1,j,b(7,8+j*50,116,44,v===j?gold:paper)+at(38,30+j*50,stage(j),.45)+text(92,36+50*j,s,45)))+
      tap(2,1-k,b(134,8,218,143,paper)+at(238,72,stage(v),1.42)+r(split?2:1,j=>pin(split?194+j*90:237,131,1+j,teal)))+
      tabs(0,n,labels(i)),labelAt(i,n)+' · '+labelAt(i,v,1)+' · '+(k?'内部标志':'只看轮廓')+' · 独立边界 '+(1+ +split),
      [v===2?'两侧大小相近，各自围成独立边界。':'检查中段是否已完全断开。',v===2?'小芽分离形成新个体。':'侧面突起不等于已经分离。','外缘增大，仍是一个个体。'][n]+
      ({1449:'孢子不同于出芽形成的小个体。',1255:'仅恢复缺失部位不增加个体数。',1948:'比对变形虫分裂与水螅出芽的轮廓特征。',1260:'内部曲线标记遗传物质，不表示成形的核。'})[i]];
  });
  add(1313,'','点剖面的暗红皮质、紫色锥状区或浅色汇集区。左右翻面再找一遍。',[],(n,m)=>{
    const pos=[[-67,4],[-34,12],[6,3]][n],s=m?-1:1;
    const art=tap(0,0,p('M22 -20C75 -62 -20 -110 -65 -50S-57 104 10 74Q63 37 20 23Q-6 2 22 -20Z',paint(1313,'a'),berry,2))+
      tap(0,1,r(5,j=>at(-1,2,p('M-14 0 L-55 -14 Q-62 0 -55 14 Z',plum,lilac,1),1,-72+j*36)))+
      tap(0,2,p('M56 82Q55 10 21 -2M-16 -28Q-2 0 24 0M-26 0H24M-16 27Q0 0 24 0','none',sand,13)+e(4,1,20,10,sand))+target(...pos,10);
    return [tissue(1313)+at(100,96,group(art,'transform="scale('+s+' 1)"'))+
      tap(1,1-m,tag(262,26,m?'镜像 · 翻回':'原图 · 翻面',145))+by(['皮质','髓质','肾盂'],(u,j)=>tap(0,j,
        b(201,51+j*45,129,38,n===j?sand:paper)+d(222,70+j*45,9,[blood,plum,tan][j])+text(279,75+j*45,u))),
      (m?'镜像':'原图')+' · '+['皮质','髓质','肾盂'][n],
      ['沿外缘分布。左右翻面不会改变内外位置。','多个锥状区位于皮质深面。','肾盂汇集尿液，向下连接输尿管。'][n]];
  });
  for(const i of [1315,1415,1474])add(i,'','沿箭头拖动圆点。点上、下两区切换跨壁交换与管内流动。',[],(n,h)=>{
    const [a,z,m]=i===1315?['膜的一侧','另一侧','可通过的物质']:i===1415?['气体侧','血液侧','氧']:['肺泡','血液','氧'];
    const x=n?162:26+30*h,y=n?44+h*9:131;
    return [tissue(i)+tap(0,1,b(9,9,342,75,ice)+r(6,j=>spot(29+48*j,32+(j%3)*11,blue))+tag(286,21,a,100,blue))+
      tap(0,0,b(9,93,342,67,rose)+capillary(12,99,334)+tag(274,147,z,113,berry))+
      r(22,j=>b(7+j*16,83,12,10,teal))+dim(arrow(23,131,336,131,blue,3),n?.35:1)+dim(arrow(162,32,162,149,orange,3),n?1:.3)+
      drag(1,target(x,y,12)+spot(x,y,n?orange:blue),n?9:30,!!n)+rail(1,h,0,10,180),
      '第 '+h+' 格 · '+(n?m+(h<5?'位于'+a:h===5?'到达边界':'进入'+z):'标记沿通道移动'),
      '橙色跨过交换面，蓝色沿通道。'+(i===1315?'膜对不同物质的通透性可有差异。':i===1415?'人工肺借用的是气体交换功能。':'血液流动和氧跨壁交换可同时发生。')+'路径只表方向。'];
  });
  for(const i of [1280,1627])add(i,'','拖动底膜，从 0 格比较气球和胸廓示意。点图中元件，查找模型省略的细节。',[],(a,k)=>{
    const y=93+4*a,q=.67+.035*a,ring=[[21,75],[61,77],[108,y],[90,21]][k],bi=[[240,69],[268,76],[295,106+a*2],[290,34]][k];
    return [tissue(i)+tap(1,0,b(20,38,143,81,'#d7f3f888',22,blue,3))+
      tap(1,1,r(2,j=>e(61+j*64,76,23*q,30*q,paint(i,'c'),jade,2)))+
      tap(1,3,p('M92 6V42L62 64M92 42L124 64','none',slate,6)+(a?arrow(92,6,92,27+a,orange,4):''))+
      tap(1,2,p('M20 106Q92 '+(2*y-106)+' 163 106','none',plum,6))+target(...ring,10)+grip(91,y,0,4,true)+
      tap(1,(k+1)%4,e(276,82,57,61,rose,tan)+lungs(276,75,i,q*1.2)+p('M228 129Q276 '+(83+4*a)+' 325 129','none',plum,4)+target(...bi,11))+
      tabs(1,k,['胸廓','肺','膈','流向']),a+' 格 · '+labelAt(i,k,1)+' · '+(a?'比基准膨大':'基准状态'),
      (a?'底膜下移，罩内可用空间增大，气球膨大。':'基准处没有标流向。')+['硬罩省略胸廓运动。','气球省略肺泡细节。','薄膜仅表示膈的位置变化。','箭头只表示从 0 格拉到当前位置时空气进入。'][k]];
  });
  add(1476,'','拖动回放。点通道切换静脉瓣，比较两种推动方向的标记能否越过中央。',[],(k,v,h)=>{
    const closed=v&&k,x=k?Math.max(closed?197:0,320-28*h):40+h*28;
    return [tissue(1476)+tabs(0,k,['朝心 →','← 反向'],23)+tap(1,1-v,b(11,52,338,88,rose,22,blood,2)+
      r(8,j=>e(35+j*41,69+49*(j%2),10,6,'#ee9c99',berry))+arrow(k?329:28,95,k?28:329,95,blue,3)+
      (v?r(2,j=>group(p('M0 0Q38 4 44 '+(closed?43:15)+'Q16 6 0 0',blood,berry,2),'transform="translate(140 '+(j?139:53)+') scale(1 '+(j?-1:1)+')"')):''))+
      spot(x,95,blue,10)+tag(181,146,v?(k?'合拢阻断':'向心开放'):'已省略瓣叶',112)+rail(2,h,0,10,181),
      labelAt(1476,k)+' · '+labelAt(1476,v,1)+' · 第 '+h+' 格',
      closed?'倒流趋势使瓣叶合拢，标记到瓣前停止。':'标记可通过中央。'+(v?'瓣叶顺向张开。':'省略瓣叶的通道无法显示防止倒流的作用。')];
  });
  add(1707,'','拖动排列进度。点圆窗更换单体，沿放大线核对同一图例。',[],(a,k)=>{
    const mark=k?b(-13,-6,26,12,paint(1707,'c'),k===1?6:1,jade,1.6):d(0,0,10,paint(1707,'p'),berry,1.6);
    const points=ary(5,j=>[26+j*40+(107+61*cos(216+j*72)-26-j*40)*a/100,80+61*sin(216+j*72)*a/100]);
    return [tissue(1707)+l(...points[4],235,90,tan,2)+by(points,([x,y])=>at(x,y,mark))+target(...points[4],16)+
      tap(1,(k+1)%3,lens(283,82,60,at(0,0,mark,3)))+rail(0,a,0,100),labelAt(1707,k,1)+' · '+a+'% · 5 个',
      (a===100?'成环':a?'从行向环过渡':'排成一行')+'描述多个图例的位置关系。单个轮廓的形状没有随排列改变。'];
  });
  const rod=(x,y,h,c,w=8)=>bar(x-w/2,y-h/2,w,h,c)+b(x-w/2-1,y-h/6,w+2,2,paper,0);
  for(const i of [1321,1542,1557,1765,1899])add(i,'','拖动设置总对数，点右栏放大最后一组。由体细胞切到配子，再观察受精后。',[],(n,k,v)=>{
    const m=k===1?1:2,col=j=>k===1&&j%2?blood:blue;
    return [frame()+b(5,7,233,111,paper)+r(n,j=>{
      const y=26+36*Math.floor(j/8),x=21+j%8*29,u=25-j%8;
      return tap(2,1-v,dim(rod(x-5*(m-1),y,u,col(j))+(m===1?'':rod(x+5,y,u,blood)),v&&j<n-1?.22:1)+(v&&j===n-1?target(x,y,12):''));
    })+tap(2,1-v,panel(244,7,110,v?'第 '+n+' 组':'总计',(v?m:n*m)+' 条')+
      (v?lens(300,99,34,rod((1-m)*10,0,45,col(n-1),13)+(m===1?'':rod(10,0,45,blood,13))):
      text(300,95,n+' × '+m,95,navy,19)))+rail(0,n,1,24,141,21,214)+tabs(1,k,labels(i,1),177),
      labelAt(i,k,1)+' · '+n+' 组，合计 '+n*m+' 条。'+(v?'除最后一组剩 '+(n-1)*m+' 条。':'每组 '+m+' 条。'),
      (m===1?'每对取一条，不能把条数记为对数。':k===2?'受精后恢复两套，一方各提供一套。':'每对两条。序号不是染色体条数。')+(n===23?'这里可对照人体常见情况。':'这是简化计数模型。')];
  });
  for(const i of [1338,1531,1537,1541,1894,1905])add(i,'','拖动上方四格窗口，点下方切换层次。观察标出的 4–7 格在何处进入或离开视野。',[],(n,k)=>{
    const x=12+24*(n-1),m=Math.max(0,Math.min(7,n+3)-Math.max(4,n)+1);
    return [frame()+b(12,21,336,21,navy,9)+r(14,j=>text(24+j*24,36,j+1,18,k===2&&j>=3&&j<=6?gold:paper))+
      l(x,54,12,75,tan,2)+l(x+96,54,348,75,tan,2)+drag(0,b(x,11,96,42,'#f7ca441a',6,orange,3)+grip(x+48,54,0,24),24)+
      tap(1,(k+1)%3,b(12,75,336,76,paper)+r(4,j=>{
        const z=12+84*j,h=n+j,sel=k===2&&h>=4&&h<=7;
        return b(z+1,77,82,72,sel?rose:fog,5,sel?blood:muted)+
          (!k?r(5,w=>spot(z+10+16*w,108+6*sin(100*w+h*33),blue,10))+wave(z,108,84,8,2,navy,h*180):
          r(8,w=>l(z+5+10.5*w,106+14*sin(w*45+22.5),z+5+10.5*w,106-14*sin(w*45+22.5),muted,1.6))+
          wave(z,106,84,14,1,blue)+wave(z,106,84,14,1,sel?blood:jade,180))+text(z+42,143,h);
      }))+tabs(1,k,labels(i,1)),labelAt(i,k,1)+' · 第 '+n+' 至 '+(n+3)+' 格。'+(k===2?'标记重合 '+m+' 格。':''),
      ['简化卷曲图。染色体含 DNA 和蛋白质。','双螺旋示意不能单独指明基因边界。','仅标出一个有遗传效应的片段，不能据此推断只有一个基因。'][k]+
      (i===1531?'要追踪来源还要看亲子传递图。':'格号只用于示意位置。')];
  });
  add(1898,'','点两条示意棒的上、中、下位置，比较连线是否水平。点右下字母切换右边版本。',[],(a,z,k)=>{
    const y=44+a*54,u=44+z*54;
    return [frame()+rod(48,99,175,blue,31)+rod(176,99,175,blood,31)+
      dash(48,y,176,y)+l(48,y,176,u,a===z?jade:orange,4)+r(3,j=>tap(0,j,pin(48,44+j*54,a===j?'A':'·',a===j?navy:slate))+
      tap(1,j,pin(176,44+j*54,z===j?(k?'a':'A'):'·',z===j?berry:slate)))+
      panel(220,31,125,'相差',Math.abs(a-z)+' 格')+tabs(2,k,['A','a'],126,213,142),
      '左 '+labelAt(1898,a)+' · 右 '+labelAt(1898,z)+' · 右侧 '+(k?'a':'A'),
      a===z?'在对应位置上，能按同一位点的两个版本比较。':'位置不同，不能只凭字母对照。'];
  });
  for(const i of [1242,1543,1553,1582,1763])add(i,'','点左右两个亲本的版本，沿亮线追踪进入配子的那一份。再合看子代。',[],(a,z,k)=>{
    const L=labels(i);
    return [frame()+by([a,z],(n,j)=>{
      const x=59+240*j,u=127+106*j,v=166+28*j,c=j?berry:blue;
      return b(x-50,9,100,135,paper)+text(x,29,j?'亲本乙':'亲本甲',94,c)+r(2,g=>{
        const y=62+54*g;
        return (k&&g===n?arrow(x,y,u,53,c):'')+tap(j,g,bar(x-16,y-19,32,38,g===n?c:slate)+
          text(x,y+5,L[g],31,paper,18)+(g===n?target(x,y,20):''));
      })+(k?d(u,53,20,paper,c,2)+pin(u,53,L[n],c):'')+(k===2?arrow(u,75,v,111,c)+pin(v,122,L[n],c):'');
    })+tabs(2,k,labels(i,2)),
      '甲选 '+L[a]+'，乙选 '+L[z]+' · '+[L.join('')+' × '+L.join(''),L[a]+' 和 '+L[z],'子代 '+L[a]+L[z]][k],
      ['两亲本在这个位点各有两个版本。','一枚配子在此位点只取一个版本。','子代在这个位点一份来自甲，一份来自乙。符号按来源排列。'][k]];
  });
  add(1906,'','点后代区增减丁。分别标出亲本、后代和来源连线，按不同对象计数。',[],(k,n)=>{
    const v=[2,k+1,2*(k+1)][n],m=labelAt(1906,n,1);
    return [frame()+r(2,j=>pin(70,50+68*j,j?'乙':'甲',j?berry:blue)+(n===0?target(70,50+68*j,20):''))+
      tap(0,1-k,b(234,8,113,137,paper)+r(k+1,j=>r(2,h=>arrow(91,50+68*h,265,84+k*(68*j-34),n===2?(h?berry:blue):muted,n===2?4:2))+
      pin(286,84+k*(68*j-34),j?'丁':'丙',teal)+(n===1?target(286,84+k*(68*j-34),20):'')))+
      tabs(1,n,labels(1906,1)),labelAt(1906,k)+' · '+m+'计数为 '+v,
      '本图有 2 个不同起点，'+(k+1)+' 个终点。每个终点有两支来源箭头。'];
  });
  const sprout=(x,y,h=38,c=leaf)=>at(x,y,l(0,0,0,-h,c,3)+r(4,j=>at(j%2?-7:7,-h*(.23+j*.23),e(0,0,9,4,grass,c),1,j%2?31:-31)));
  add(1767,'','拖动行指针，点左边遮罩找回世代名。右边的图标只是两列标题。',[],(n,k)=>{
    const a=['亲本','子一代','子二代'];
    return [frame()+r(3,j=>at(0,36+j*64,b(7,-28,346,56,j===n-1?sand:paper)+tap(1,1-k,k?tag(88,0,a[j],91):
      b(42,-21,92,42,muted)+r(5,h=>l(49+h*17,-17,61+h*17,17,pale,4)))+tap(0,j+1,sprout(168,23,43)+text(212,7,'高茎')+
      sprout(264,23,21)+text(307,7,'矮茎'))))+grip(24,36+(n-1)*64,0,64,true),
      '第 '+n+' 行 · '+(k?a[n-1]:'行名被遮住'),'用行名确认世代。高茎和矮茎为性状名称，图示不表示每代实际性状分布。'];
  });
  for(const i of [1457,1458,1536])add(i,'','点树的上部、根部和交界，切换后续档案。找出能支持后续生长的新增证据。',[],(n,k)=>{
    const parts=['接穗来自甲','砧木来自乙','两部分的交界'],y=[64,133,94][n];
    return [frame()+ground(0,123,188,sand)+tap(0,1,p('M91 94V149L70 179M90 134L53 153L32 155M91 146L122 159L152 184M93 149L107 180','none',ochre,7))+
      tap(0,0,p('M91 98L88 59L60 39M88 60L108 39','none',pine,8)+sprout(59,39,27)+sprout(109,42,20))+
      tap(0,2,b(75,88,32,12,orange))+target(90,y,16)+tap(1,1-k,(k?l(103,45,140,41,leaf,3)+sprout(141,43,32):'')+panel(182,24,166,'结构来源',parts[n]))+
      tabs(0,n,labels(i),107,170,184)+choice(1,k,k?'收起后续记录':'查看后续记录',261,157,148),
      parts[n]+' · '+(k?'可见接穗长出新梢':'仅见接口图'),
      (n===1?'砧木提供根系。':n===0?'上部枝条来自接穗。':'接口说明连接位置。')+(k?'新梢记录支持后续生长，还需持续观察。':'仅此图无法确定后续是否成活。')];
  });
  for(const i of [1238,1844,1977])add(i,'','点柱子或拖动到某一代，交换两型的相对贡献。保持另一变量不变，再观察比例。',[],(a,z,h,k)=>{
    const x=k?z:a,y=k?a:z;
    const names=i===1238?['耐旱型','另一型']:i===1844?['深色','浅色']:['深色蛾','浅色蛾'];
    const ratio=n=>x**n/(x**n+y**n);
    return [tissue(i)+r(7,j=>{
      const u=19+32*j,w=95*ratio(j);
      return tap(2,j,bar(u-10,29,20,95,tan)+b(u-10,124-w,20,w,jade,1)+text(u,141,j,25)+(j===h?b(u-13,25,26,103,'none',4,navy,2):''));
    })+grip(19+32*h,155,2,32)+by(names,(name,j)=>tap(3,1-k,b(235,9+72*j,119,65,paper)+
      (i===1238?sprout(256,59+72*j,41,j?tan:jade):at(256,40+j*72,moth(i),.38))+tag(313,42+72*j,name+' × '+(j?y:x),74,j?ochre:jade)))+
      pairRails([a,1,4],[z,1,4]),'输入 '+a+'∶'+z+'，'+(k?'交换优势':'原环境')+' · 第 '+h+' 代，'+names[0]+'约占 '+fmt(100*ratio(h),1)+'%。',
      '两型起点各半。绿区占比＝'+x+'ⁿ ÷（'+x+'ⁿ＋'+y+'ⁿ），n 为代数。原有差异造成繁殖贡献不同，不表示个体直接转型。'];
  });
  for(const i of [1575,1842])add(i,'','拖动两条记录，点列名对照成熟数与后代数。甲的每个成熟个体平均留下几只，才能超过乙？',[],(x,y,z,k)=>{
    const a=k?x*z:x,v=k?y*2:y;
    return [frame()+tabs(3,k,labels(i,3),23)+by([a,v],(m,j)=>{
      const c=j?ochre:teal,u=j?y:x,t=74+56*j;
      return at(32,t,l(0,4,0,j?-10:-21,c,8)+e(5,j?-10:-21,11,7,c)+d(7,j?-12:-23,2,paper)+text(0,23,j?'乙':'甲'))+
        b(60,t-23,235,41,paper)+r(m,h=>d(69+11*(h%20),t+(h>=20?8:-10),4.1,c))+grip(69+21*u,t+20,j,21)+
        tag(328,t,m,48,c);
    })+r(5,j=>tap(2,j,tag(78+j*54,180,'× '+j,48,z===j?gold:paper,ink)+(j===z?d(77+j*54,193,3,navy):''))),
      labelAt(i,k,3)+' · 甲 '+a+'，乙 '+v+'。甲每个留下 '+z+'，乙固定为 2。',
      '成熟数为 '+x+' 和 '+y+'，后代数为 '+x*z+' 和 '+y*2+'。只比存活，可能漏掉繁殖贡献差异。'];
  });
  // Records from the paired R864 activities. These are classroom examples,
  // not site measurements. The starting value anchors the comparison band.
  for(const [i,name,unit,A,B,limit] of [
    [1361,'植被量','格',[22,23,18,21,23,22],[22,21,18,15,13,9],'需分地区比较持续压力'],
    [1370,'野外记录','只',[20,18,12,14,16,18],[20,21,19,20,21,21],'观察力度、繁殖和生境也影响判断'],
    [1382,'植树后续','株',[26,25,23,22,21,20],[26,25,25,25,24,23],'活动照片不能说明后续成活数'],
    [1405,'水体清澈度','格',[21,21,16,15,11,8,4],[20,19,17,18,20,20,20],'单看清澈度还不能确定变化原因'],
    [1406,'池塘恢复','格',[21,20,10,14,18,20],[21,20,10,12,14,13],'回到原区间不等于此后永久稳定'],
    [1408,'湿地蓄洪量','份',[17,18,11,12,14,17],[17,16,16,16,17,17],'还应对照水质与生境指标'],
    [1546,'恢复边界','格',[22,15,7,8,12,20],[22,15,7,5,3,2],'不同扰动可能超过调节限度'],
    [1846,'裸地变化','格',[8,24,20,16,13,10],[8,24,24,22,21,23],'裸地多少需结合植被和扰动时间解释'],
    [1988,'受扰前后指数','格',[17,21,10,14,16,20],[17,21,10,12,14,14],'一项指数不足以说明多样性和稳定性之间的因果']
  ])add(i,'','拖动竖线读数。点甲乙主线切换，加宽基准带，看看哪些时点的判断随之改变。',[],(h,k,z)=>{
    const U=k?B:A,u=U[h-1],v=U[0],dx=222/(A.length-1),X=j=>18+dx*j,Y=n=>151-n*3.75,m=u-v;
    return [frame()+b(5,9,248,148,paper)+b(7,Y(v+z),244,z*7.5,ice,1)+dash(8,Y(v),250,Y(v),blue)+
      by([1-k,k],g=>{
        const cur=g===k,c=cur?jade:tan,P=(g?B:A).map((v,j)=>[X(j),Y(v)]);
        return tap(1,g,poly(P,c,cur?3.3:2,cur?'':'5 4')+by(P,([x,y])=>d(x,y,cur?4.7:3.2,c,paper)));
      })+l(X(h-1),16,X(h-1),154,slate,1)+target(X(h-1),Y(u),10)+grip(X(h-1),157,0,dx)+
      panel(258,12,98,name,u+unit)+panel(258,74,98,'基准区间',v-z+'～'+(v+z))+tabs(1,k,['甲','乙'],149,259,96)+
      rail(2,z,1,8,184),labelAt(i,k,1)+' 第 '+h+' 次 '+u+unit+'，相对首次 '+mag(m)+unit+'。±'+z+' 范围'+(Math.abs(m)>z?'外':'内')+'。',
      '虚线为另一组。基准半宽只是本图比较设置。'+limit+'。'];
  });
  const fossil=k=>k===0?e(0,0,13,21,sand,ochre,2)+r(7,j=>l(-12,j*4-11,12,j*4-11,ochre,1.7))+e(0,0,4,18,tan):
    k===1?p('M-21 8L-15 -13Q0 -26 15 -13L21 8L0 19Z',sand,ochre,2)+r(5,j=>l(0,17,(j-2)*8,Math.abs(j-2)*5-16,ochre,1.4)):
    at(0,0,l(-18,18,17,-17,pine,3)+r(5,j=>e(-17+j*6,9-j*6,4,9,leaf,pine)+e(-9+j*6,17-j*6,9,4,grass,pine)));
  for(const i of [1445,1446,1547,1584])add(i,'','点选地层，在放大镜对比已见标本和资料空缺。再切换露出条件。',[],(n,k)=>{
    const gap=n===1&&k;
    return [frame()+r(3,j=>{
      const y=131-j*49;
      return tap(0,j,at(110,y,b(-104,-23,202,46,k===1&&j===1?pale:[tan,sand,grass][j],2,n===j?navy:paper,n===j?3:1)+
        r(17,g=>l(-98+g*11,-20+(g*23%37),-94+g*11,-18+(g*23%37),k===1&&j===1?muted:ochre,1.2))+
        tag(-59,0,labelAt(i,j),60)+(j!==1||!k?at(31,0,fossil(j),.85):text(40,5,k===1?'缺失':'未见标本',97,navy))));
    })+tap(1,(k+1)%3,lens(282,80,61,gap?text(0,6,k===1?'缺少剖面':'未见标本',99):at(0,0,fossil(n),1.79)))+tabs(1,k,labels(i,1)),
      labelAt(i,k,1)+' · '+labelAt(i,n)+(gap?'缺少标本依据':['形成最早','形成居中','形成最晚'][n]),
      (k?'保存、出露与调查都有局限，空白不能证明灭绝。':'本图假设原位保存、连续沉积且未倒转。')+'层序只说明相对先后，不给出确切年代。'];
  });
  for(const i of [1600,1856])add(i,'','拖动剖面指针回到原记录。点图中档案，比较已有影像与向外推断的区域。',[],(h,k)=>{
    const sea=i===1600,n=sea?87:24,v=sea?83:20,Y=u=>sea?17+165*u/n:182-165*u/n,
      val=u=>fmt(u*(sea?.1:250))+(sea?' 千米':' 米'),y=Y(h),z=Y(v);
    return [tissue(i)+b(5,6,179,188,sea?blue:ice)+
      (sea?r(8,j=>b(5,8+j*23,178,22,'#042b4b'+(11+j*10),1))+at(83,z,fish(i,0,0),.27):
      p('M5 187L15 166L38 123L48 115L78 45L100 65L162 157L185 180Z',slate)+sprout(79,z+3,26))+
      (k?b(14,Math.min(y,z),142,Math.abs(y-z),'#fec63a66',1,orange,2):'')+
      l(16,z,171,z,gold,2,'4 4')+l(15,y,158,y,paper,2)+grip(166,y,0,(sea?165:-165)/n,true)+
      tap(1,1-k,panel(192,11,161,'记录点',val(v))+panel(192,74,161,'当前',val(h),v===h?teal:ochre))+
      tabs(1,k,['原记录','范围推断'],161,187,170),labelAt(i,k,1)+' · '+val(h)+'，相隔 '+val(Math.abs(v-h))+'。',
      (v===h?'此处有出现记录。':'此处没有给出记录，不能断言不存在。')+(k?'阴影为待核实部分，不是分布范围。':'一处出现不能给出分布极限。')];
  });
  for(const i of [1811,1472])add(i,'','拖绿色中心点平移新资料，拉动橙色端点改变误差。核对区间是否还有共同部分。',[],(x,w)=>{
    const u=x-w,v=x+w,X=n=>25+3.1*n,U=Math.max(u,30),V=Math.min(v,70);
    return [frame()+text(180,23,'距今万年 · 示例')+scaleX(25,42,310,0,100,10)+
      bar(X(30),79,124,18,blue)+(V>=U?b(X(U),80,3.1*(V-U),66,'#ffda6066',1,tan):'')+
      bar(X(u),129,6.2*w,18,teal)+l(X(x),141,X(x),176,teal,2)+grip(X(x),176,0,3.1)+grip(X(v),123,1,3.1)+
      text(60,93,'旧资料',88,navy)+text(180,93,'30～70',105,paper),
      '新资料 '+x+' ± '+w+'，范围 '+u+'～'+v+' 万年前。'+(V<U?'区间分离。':V===U?'共用一个点。':u>=30&&v<=70?'落在旧范围内。':'部分重叠。'),
      (i===1472?'资料补充可以修订时间范围，还需核对地点和特征。':'具体实例的范围不能替代整个类群的年代范围。')+'图中为年代练习数据。'];
  });
  const space=()=>frame('#10263f')+r(54,j=>d(6+(j*239)%348,6+(j*j*197)%188,j%3?.7:1.2,j%4?muted:sky));
  const planet=(i,x,y,q=1)=>at(x,y,d(0,0,37,paint(i,'o'),aqua,1.3)+
    p('M-33 -9L-23 -24L-9 -30L-1 -21L-12 -16L-8 -3L-15 4L-26 -4Z M-9 1L4 7L2 15L-7 29L-14 12Z M6 -20L22 -24L33 -9L29 -4L15 -1L12 9L6 3L2 -6L-4 -6Z M22 11L28 17L22 22L13 15Z',grass)+
    arcDots(0,0,33,210,263,paper),q);
  const cosmos=i=>space()+defs(i,[['o',aqua,blue],['s',lemon,orange],['m',paper,slate]]);
  const orbiter=()=>b(-21,-5,42,10,blue,1,paper,1)+b(-6,-8,12,16,gold,2,ochre)+r(2,j=>l(j?14:-14,-5,j?14:-14,5,paper));
  for(const i of [105,154])add(i,'','拖动左侧轨道角和右侧地面点夹角。点右上窗切换方向与覆盖模式，找出视线刚受阻的角度。',[],(a,k,z)=>{
    const x=98+76*cos(a),y=86-76*sin(a),u=98+37*cos(a+z),v=86-37*sin(a+z),m=76*cos(z)-37,ok=m>0;
    return [cosmos(i)+d(98,86,76,'none',muted)+at(98,86,planet(i,0,0),1,-a)+
      dash(98,86,x,y,paper)+d(98,86,3,paper)+
      (k?at(u,v,l(0,-44,0,44,sky,1.8,'3 3'),1,-a-z)+l(x,y,u,v,ok?grass:coral,3)+arcDots(98,86,37,-a-(Math.acos(37/76)*180/Math.PI),-a+(Math.acos(37/76)*180/Math.PI),gold,3.8):
      arrow(x,y,x-35*cos(a),y+35*sin(a),orange,3)+arrow(x,y,x-33*sin(a),y-33*cos(a),grass,3))+
      at(x,y,orbiter(),.78,90-a)+spot(u,v,gold,5)+
      tap(1,1-k,panel(206,16,142,k?'视线余量 · 图格':'橙色引力',k?mag(m):'指向地心',m<=0&&k?blood:teal)+
      panel(206,80,142,k?'地面点 '+z+'°':'绿色速度',k?(ok?'高于地平线':'遮挡或相切'):'沿切线'))+
      rail(0,a,0,360,181,21,143)+rail(2,z,0,180,181,210,127),
      '转角 '+a+'° · 夹角 '+z+'°。'+(k?(ok?'地面点在示意可视区。':'地平线或以下。'):'速度方向沿轨道变化。'),
      k?'地面点和卫星同角速转动。图中 76 cosθ − 37 大于 0 时可通视。半径比为示例，不是真实同步轨道。':
        '圆轨道上速度沿切线，引力朝向地心。黄色点用于切换后对照。'];
  });
  for(const i of [500,592])add(i,'','拖动中继站，点路径标签切换直达与转发。再拖动光点检查第一次遮挡的位置。',[R('信号进度',0,100,23,'%')],(h,k,t0)=>{
    const moon=i===500,dy=k?h:0,y=142-dy,len=Math.hypot(127,dy),s=127*dy/len;
    const ok=moon?s>44:dy>65;
    const stop=ok?1:moon?(127*127/len-Math.sqrt(Math.max(0,44**2-s**2)))/(2*len):27*.65/(2*(.65*127-dy));
    const pts=[[53,142],[180,y],[307,142]],c=ok?(moon?grass:jade):(moon?coral:blood),t=Math.min(t0/100,stop);
    return [(moon?cosmos(i)+planet(i,25,142,.72)+d(180,142,44,paint(i,'m'))+r(6,j=>d(180+31*cos(j*60),142+24*sin(j*60),j+2,slate)):
      frame(ice)+p('M80 142L180 77L280 142Z',slate)+p('M156 93L180 77L202 92L177 89L169 96Z',paper)+ground(0,142,360))+
      dash(180,142,180,42,muted)+poly(pts,c,3,ok?'':'5 3')+r(2,j=>pin(j?307:53,142,j?'收':'发'))+
      drag(0,at(180,142-h,orbiter(),.94)+target(180,142-h,11),-1,true)+track(pts,t,gold)+
      tabs(1,k,['直达','中继'],22,5,140)+tag(279,22,ok?'两段通视':'路径受阻',138,ok?jade:berry)+rail(2,t0,0,100,182,33,294),
      '中继高度 '+h+' 格 · '+(k?'两段':'一段')+' · 回放 '+t0+'%'+(t<t0/100?'，光点已被挡住。':'。'),
      (moon?'视线距圆心最短 '+fmt(s,1)+' 格，须超过半径 44 格。图为月球两侧的空间站点。':'直线在山顶处高 '+dy+' 格，须越过 65 格。')+
      (ok?'两侧均可通视。':'相切也按受阻处理。')+'仅作几何示意。'];
  });
  const planets=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
  const solar=(i,j,x,y,q=1)=>at(x,y,(j===2?planet(i,0,0,.23):spot(0,0,[slate,sand,aqua,coral,tan,sand,aqua,sea][j],j===4?11:7.7))+
    (j===5?e(0,0,17,3,'none',sand,1.7):''),q);
  for(const i of [455,456])add(i,'','拖动行星序号定位太阳的邻居，点下栏查看探测目标。月球在序列中是否单列？',[],(k,n)=>{
    const j=n-1,x=50+j*40,u=k===2?170:130;
    return [cosmos(i)+d(-10,72,37,paint(i,'s'))+r(8,m=>{
      const x=50+m*40;
      return tap(1,m+1,p('M'+(x-7)+' 44Q'+(x+7)+' 72 '+(x-7)+' 100','none',slate,1.2)+solar(i,m,x,72)+(m===j?target(x,72,15):''));
    })+d(140,55,4,ice)+arrow(u,104,k===1?140:u,k===1?61:83,gold,2)+
      text(180,23,'第 '+n+' 颗 · '+planets[j],240,paper,16)+grip(x,126,1,40)+tabs(0,k,labels(i)),
      planets.slice(Math.max(0,j-1),j+2).join(' → ')+' · 目标 '+labelAt(i,k),
      ['地球距太阳由近及远排第三。','嫦娥一号探月，月球是地球的天然卫星。','天问一号探测火星。'][k]+'图中间隔只表顺序。'];
  });
  for(const i of [315,465])add(i,'','拖动观测层作平移和旋转。把四个背景星对齐，再切换记录比较金色光点。',[C('记录',['第一幅','第二幅'])],(x,a,k,v)=>{
    const dots=[[-69,-13],[-27,27],[19,-27],[63,14]],q=i===315?14*v:0;
    return [space()+(!k?by(dots,([u,y])=>d(180+u,85+y,9,'none',aqua,2))+d(183,94,9,'none',gold,2):'')+
      drag(0,at(180+17*x,85,p('M-69 -13L-27 27L19 -27L63 14','none',slate,1.6)+by(dots,([u,y],j)=>spot(u,y,paper,3+j+(i===465&&j===1&&v?1.5:0)))+
      spot(3+q,9,gold),1,a),17)+tabs(2,k,['叠加','单层'],20,8,163)+tabs(3,v,['图一','图二'],20,189,163)+
      rail(0,x,-3,3,177,21,140)+rail(1,a,-30,30,177,200,139),
      (v?'图二':'图一')+' · 平移 '+x+' 格，转角 '+a+'°。'+(k?'尚未叠加。':x||a?'背景未对齐。':'背景已重合。'),
      k||x||a?'先以青圈配准背景，排除整体朝向和位置差异。':i===315?'两幅的金点相对背景移动。预测位置还需实测与跟踪核验。':'两图星点相对位置不变，不能据此确定真实空间距离。'];
  });
  for(const i of [121,195])add(i,'','拖动盘面半径和右下转角，对比同轴两点的轨迹。再点读数换成首末直线距离。',[C('测量',['弧长','首末直线'])],(a,u,k)=>{
    const dist=v=>k?2*v*sin(a/2):v*rad(a);
    return [frame()+d(92,92,9*u,paper,muted,2)+by([u,2],(v,j)=>{
      const q=9*v,c=j?blue:orange,x=92+q*cos(a),y=92-q*sin(a);
      return d(92,92,q,'none',muted)+l(92,92,x,y,tan,2)+
        (k?l(92+q,92,x,y,c,3):arcDots(92,92,q,0,-a,c,4))+spot(x,y,c);
    })+tap(2,1-k,panel(188,15,165,'外点 · '+(k?'直线距':'弧长'),fmt(dist(u))+' cm',ochre)+
      panel(188,80,165,'内点 · 2 cm 半径',fmt(dist(2))+' cm',blue))+
      grip(92+9*u,92,1,9)+rail(0,a,0,360,170,196,136),
      '外半径 '+u+' cm · 转角 '+a+'° · '+(k?'首末直线':'弧长')+'，外点 '+fmt(dist(u))+' cm，内点 '+fmt(dist(2))+' cm。',
      (k?'一周后首末重合，直线距离回到零。':'弧长＝2πr × 转角 ÷ 360°。')+'同轴转角相同，非零转角下外点经过的路程更长。'];
  });
  for(const i of [67,447,509])add(i,'','沿同一条指数轴拖动甲和乙。每跨一格变为原来的十倍或十分之一。',[],(a,z)=>{
    const X=n=>21+15*(n+12),m=Math.abs(a-z);
    return [frame()+b(7,66,346,66,paper)+b(X(Math.min(a,z)),68,m*15,62,ice,2)+
      r(22,j=>l(21+j*15,76,21+j*15,j%3?90:105,slate,1.5)+(j%3?'':text(21+j*15,122,j-12,33)))+
      by([a,z],(n,j)=>l(X(n),j?131:31,X(n),j?162:66,j?teal:orange,3)+grip(X(n),j?176:28,j,15))+
      text(180,58,'指数 · 10 的整数次幂（米）',300)+text(180,151,'相差 '+m+' 格',126,navy),
      '甲 10^'+a+' m，乙 10^'+z+' m。相差 '+m+' 个数量级，倍数 10^'+m+'。',
      i===509?'同为直径时可直接比较大小。示意图的中心标记往往经过放大。':i===67?'单位统一为米后还要分清半径、直径与距离。':'指数轴适合同时讨论微观和宏观尺度，格数不是距离差。'];
  });
  for(const i of [448,449])add(i,'','拖动两行光源位置，比较到达同一接收点所需时间。沿底部往回看，找先发出的那束光。',[R('回看片段',0,100,55,'%')],(a,z,h)=>{
    const rate=i===448?30:1,u=i===448?' s':' 万年',w=i===448?' 万千米':' 万光年',max=i===448?30000:300,back=h*max/100;
    return [cosmos(i)+by([a,z],(m,j)=>{
      const y=54+j*74,x=319-271*m/max;
      return l(48,y,319,y,slate,1.6)+planet(i,319,y,.45)+l(x,y,301,y,j?sky:gold,2)+d(x,y,10,paint(i,'s'))+
        drag(j,tag(clamp(x,51,305),y-28,(j?'乙 ':'甲 ')+fmt(m/rate)+u,94,slate),-271/max)+
        (m>=back?spot(319-back*271/max,y,gold,7):'');
    })+rail(2,h,0,100,181),
      '甲 '+a+w+'，乙 '+z+w+'。同收时'+(a===z?'同时发出':(a>z?'甲':'乙')+'早发 '+fmt(Math.abs(a-z)/rate)+u)+'。回看 '+fmt(back/rate)+u+'。',
      (i===448?'真空光速近似每秒 30 万千米。':'光年是距离单位，1 万光年需光在真空中传播 1 万年。')+'未发出的光点不显示。'];
  });
  const galaxy=(x,y,q=1)=>at(x,y,r(65,j=>d(.83*j*cos(17*j),.52*j*sin(17*j),2,j%3?sky:gold)+d(-.83*j*cos(17*j),-.52*j*sin(17*j),1.5,muted))+d(0,0,8,lemon),q,-20);
  for(const i of [88,441])add(i,'','点击右栏切换尺度，点左图打开上一层范围。核对并列对象是否彼此包含。',[],(n,k)=>{
    const art=j=>[planet(i,0,0,1.4),d(0,0,17,paint(i,'s'))+r(4,m=>e(0,0,31+12*m,15+11*m,'none',muted)+solar(i,m,(31+12*m)*cos(106*m),(15+11*m)*sin(106*m),.85)),
      galaxy(0,0,1.34),r(4,m=>galaxy(m%2?41:-41,m<2?-39:39,.48))][j];
    const next=Math.min(3,n+1);
    return [cosmos(i)+tap(1,1-k,at(109,99,art(k?next:n))+(k&&next>n?target(...[[109+55*cos(212),99+37*sin(212)],[124,89],[68,60]][n],20):''))+
      by(labels(i),(s,j)=>tap(0,j,tag(283,30+47*j,s,133,n===j?gold:paper,ink)+(j===n?d(226,30+j*47,4,navy):''))),
      labelAt(i,n)+' · '+(k?'看包含关系':'看本层范围')+' · 第 '+(n+1)+' 层',
      ['地球是太阳系的行星。','太阳系位于银河系内。','银河系和其他星系是并列的星系。','这里只讨论可观测宇宙范围。'][n]+'层间图示没有共同的比例尺。'];
  });
  add(475,'','拖动原长和放大倍数。标尺按米比较外径，圆心只作位置标记。',[],(u,a)=>{
    const m=u*a/1000;
    return [frame()+d(94,88,6+.68*m,paper,teal,2)+spot(94,88,berry)+l(88-.68*m,88,100+.68*m,88,teal,2)+
      panel(183,15,168,'直径 · 毫米',u*a+' mm')+panel(183,77,168,'直径 · 米',m+' m')+
      scaleX(184,135,155,0,100,4)+bar(184,126,1.55*m,8,teal)+twin(475,u,a),
      u+' mm × '+a+' = '+u*a+' mm = '+m+' m。','按给定直径比换算，1000 mm 为 1 m。中心点和圆图示意大小，实际比例读右侧标尺。'];
  });
  const spectrum=[plum,blue,teal,leaf,gold,blood];
  for(const i of [102,365])add(i,'','点红端外探头切换遮挡，拖动时间。比较同一起温下两支温度计的变化。',[],(h,k)=>{
    const rise=k?0:.6*h;
    return [frame()+text(83,23,'可见色带',140)+text(203,23,'红端外',90)+
      by(spectrum,(c,j)=>b(9+j*24,33,24,54,c,0))+r(2,j=>at(204+j*95,0,b(-12,52,24,77,paper,10,slate,2)+
        bar(-4,116-(j?0:rise*19),8,(j?0:rise*19)+10,blood)+d(0,127,12,blood,berry)+r(7,g=>l(-9,116-g*9.5,-4,116-g*9.5,navy))+
        (j||k?b(-24,36,48,9,navy):arrow(0,35,0,47,orange))+text(0,154,j?'对照 0 ℃':'探头 ＋'+fmt(rise)+' ℃',100)))+
      tap(1,1-k,b(177,29,55,105,'transparent'))+graph(9,126,137,30,5)+l(9,151,146,151,blue,2)+l(9,151,9+27.4*h,151-17*rise,blood,2.7)+
      spot(9+27.4*h,151-17*rise,blood)+rail(0,h,0,5),
      h+' min · '+labelAt(i,k,1)+'，探头温升约 '+fmt(rise)+' ℃，对照 0 ℃。','按本题记录线性插值。'+(rise?'探头在红色以外仍有温升，支持存在不可见辐射。':'只看无可见色带，不能排除红外辐射。')];
  });
  for(const i of [287,512])add(i,'','拖动读点，点图切换伪彩编码和可见光。图中白色能否代替温度读数？',[],(n,k)=>{
    const T=[22,26,33,40,48,44,35,29,23],x=36+n*36;
    return [frame()+tap(1,1-k,b(10,39,340,90,navy,8)+by(T,(v,j)=>b(18+36*j,46,36,76,k?paper:v>38?orange:v>28?sand:blue,0))+
      (!k?poly(T.map((v,j)=>[36+36*j,119-2.4*(v-20)]),navy,2.4):''))+tag(clamp(x,63,297),21,k?'表面白色':T[n]+' ℃',110)+
      target(x,k?86:119-2.4*(T[n]-20),12)+grip(x,142,0,36)+tabs(1,k,labels(i,1)),labelAt(i,k,1)+' · 第 '+n+' 格'+(k?'没有可见的温标。':'对应 '+T[n]+' ℃。'),
      k?'外观相同不代表温度相同。':'本图蓝色不超过 28 ℃，橙色超过 38 ℃。显示色编码温度，并非表面真实颜色。'];
  });
  for(const i of [42,256])add(i,'','拖动读数标，切换接收通道。核对横坐标表示波长还是经过时间。',[],(k,n)=>{
    const A=[[7,8,3,9,6,5],[6,5,4,5,6,8],[2,4,8,3,1,5]][k],X=j=>31+39*j,U=['nm','μm','s'][k],tick=j=>[400+50*j,8+j,j][k];
    return [frame()+graph(8,72,240,63,6)+(k===2?poly(A.map((v,j)=>[X(j),116-10*v]),teal,3):'')+
      by(A,(v,j)=>tap(1,j+1,(k===2?spot(X(j),116-v*10,blue):bar(X(j)-12,116-v*10,24,v*10,k?orange:spectrum[j]))+
      text(X(j),133,tick(j),34)+d(X(j),116-v*10,j===n-1?8:2,j===n-1?gold:paper,navy)))+
      panel(253,17,102,k===2?'时间':'波长',tick(n-1)+' '+U)+panel(253,85,102,'相对响应',A[n-1]+' 格')+
      grip(X(n-1),150,1,39)+tabs(0,k,labels(i),182),
      labelAt(i,k)+' · 横坐标 '+tick(n-1)+' '+U+'，相对响应 '+A[n-1]+' 格。',['按波长读光谱强弱。','红外波段使用微米标度。','本图只表示射电信号随时间的变化。'][k]+'数据为示意。'];
  });
  const bulb=(x,y,on,q=1)=>at(x,y,(on?r(8,j=>at(0,0,l(18,0,24,0,tan,2.5),1,j*45)):'')+
    d(0,0,16,on?lemon:pale,ochre,2)+l(-6,0,0,14,tan,2)+l(6,0,0,14,tan,2)+b(-8,15,16,9,navy,3),q);
  for(const i of [194,208,312,336,596])add(i,'','点光源或挡板。沿路径拖动光点，查明入射、返回两段各在哪里中断。',[R('沿光路追踪',0,100,68,'%')],(off,k,h)=>{
    const skyBody=i===336,ok=!off&&!k,lit=!off&&k!==1,points=[[54,44],[235,81],[54,118]],stop=[1,.25,.75][k];
    return [(skyBody?cosmos(i):frame())+tap(0,1-off,skyBody?d(36,41,22,off?slate:paint(i,'s')):bulb(35,41,!off))+
      tap(1,(k+1)%3,skyBody?d(266,81,31,lit?paint(i,'m'):slate):b(235,29,25,104,lit?sand:slate,4,navy,2))+
      e(35,119,22,14,paper,navy,2)+d(48,119,9,ok?teal:slate)+d(51,119,4,navy)+
      (off?'':arrow(54,44,k===1?145:235,k===1?62:81,orange))+(lit?arrow(235,81,k===2?145:54,k===2?100:118,skyBody?aqua:blue):'')+
      r(2,j=>tap(1,k===j+1?0:j+1,b(139,45+j*38,12,33,k===j+1?blood:'transparent',3,k===j+1?paper:muted)))+
      (off?'':track(points,Math.min(stop,h/100)))+rail(2,h,0,100,145)+tabs(1,k,['畅通','挡入射','挡返回'],181),
      labelAt(i,off)+' · '+labelAt(i,k,1)+' · 追踪 '+h+'%。'+(ok?'光可到眼。':lit?'物体被照，返回被挡。':'表面没有收到这束光。'),
      (skyBody?'太阳自身发光，月球主要反射太阳光。熄灭仅作对照。':i===208?'反光片依靠入射光。本图只追踪返回到光源附近的一条路径。':'灯发光，受照表面反射光。')+'示意不表示实际传播时间。'];
  });
  add(111,'','点滤片换成反射表面，再点入射端改变保留的色光。拖动追踪白屏接收方向。',[R('追踪',0,100,72,'%')],(k,n,h)=>{
    const cols=[blood,leaf,blue],c=cols[n],y=48+n*30,x=k?85:309,Y=k?22:y;
    return [frame()+by(cols,(q,j)=>tap(1,j,arrow(56,48+j*30,189,48+j*30,q,3)+pin(31,48+j*30,labelAt(111,j,1),q)))+
      tap(0,1-k,b(188,27,19,103,k?c:c+'66',5,c,2))+l(x,Y-18,x,Y+18,slate,5)+arrow(189,y,x,Y,c,3)+
      track([[56,y],[189,y],[x,Y]],h/100,gold)+rail(2,h,0,100,145)+tabs(0,k,['滤片透过','表面反射'],180),
      labelAt(111,k)+' · '+labelAt(111,n,1)+'光'+(k?'反射':'透过')+'到达白屏，追踪 '+h+'%。',
      '理想选择性模型只保留一路。其余两路未到白屏，箭头仅表示进入和离开表面的方向。'];
  });
  add(32,'','点输出端交换首尾，拖动光点逐路追踪，检查输出位置是否对应。',[R('传送位置',0,100,40,'%')],(k,n,h)=>{
    const j=n-1,Q=g=>k&&(g===0||g===3)?3-g:g,Y=u=>32+35*u,colors=[blue,teal,orange,berry],P=g=>[[56,Y(g)],[99,Y(g)],[258,Y(Q(g))],[302,Y(Q(g))]];
    return [frame()+r(4,g=>poly(P(g),muted,7))+poly(P(j),colors[j],5)+r(4,g=>tap(1,g+1,pin(36,Y(g),g+1,colors[g]))+
      tap(0,1-k,pin(322,Y(Q(g)),g+1,colors[g])))+track(P(j),h/100)+target(322,Y(Q(j)),17)+rail(2,h,0,100,178),
      '原位对应 '+(k?2:4)+' / 4。第 '+n+' 路到第 '+(Q(j)+1)+' 位，已追踪 '+h+'%。',
      '编号随信号移动。每根都能通光，仍要保证两端排列关系才能传送完整图形。'];
  });
  for(const i of [66,393])add(i,'','拖动起止端设置观察窗口，再移动夜色边界。比较窗口长度与真正可用的重叠时数。',[],(a,dur,w)=>{
    const m=clamp(w-a,0,dur),x=n=>24+13*n;
    return [space()+b(x(w),0,360-x(w),110,sky,0)+l(x(w),0,x(w),111,orange,2)+
      b(24,43,312,31,paper,3)+b(x(a),43,13*dur,31,sand,2)+b(x(a),43,m*13,31,aqua,2)+
      grip(x(w),22,2,13)+grip(x(a),91,0,13)+grip(x(a+dur),55,1,13)+b(0,108,360,92,pale,0)+scaleX(24,116,312,0,24,8)+
      text(180,170,'暗夜内 '+m+' h  /  任务 '+dur+' h',324,ink,18),
      '暗夜 '+w+' h · 第 '+a+' 到 '+(a+dur)+' 小时，重合 '+m+' h。'+(m===dur?'可完整覆盖。':'没有完整覆盖。'),
      (i===66?'暗夜长度与空气扰动是两个条件，后者还需独立证据。':'时段按入夜起累计。还要记录目标与观测条件。')+'左端控制开始，右端控制时长。'];
  });
  for(const i of [301,387])add(i,'','横拖高度角，比较 1 m 直杆影长。拖动下方放大的复测误差，检查理论值与记录值。',[],(a,z)=>{
    const m=1/Math.tan(rad(a)),x=122+75*m;
    return [frame(ice)+ground(0,127,358)+l(122,127,x,127,slate,6)+b(118,52,8,75,navy,1)+
      l(122,52,x,127,orange,2)+l(122-31*cos(a),52-31*sin(a),122,52,orange,2)+
      d(122-31*cos(a),52-31*sin(a),12,gold)+arcDots(x,127,20,180,180+a,ochre,2)+
      text(65,90,'1 m',66)+panel(204,11,149,'预测 '+a+'°',fmt(m)+' m')+
      l(x+75*z,115,x+75*z,141,blood,3)+rail(0,a,20,80,176,21,135)+rail(1,z,-.1,.1,176,205,130),
      a+'° · 预测 '+fmt(m)+' m，复测 '+fmt(m+z)+' m，相差 '+fmt(Math.abs(z))+' m。'+(z>0?'偏长。':z<0?'偏短。':'重合。'),
      i===301?'比较时要统一高度、观测位置和时刻。独立复测能帮助发现偶然偏差。':'平地直杆与入射方向构成直角三角形。高度角增大时，影长缩短。'];
  });
  for(const i of [116,580])add(i,'','沿两侧水面上下拖动。让两侧等高，再反转高低关系，比较发电与抽水时的能量方向。',[R('水流标记',0,100,26,'%')],(a,z,k,h)=>{
    const dir=Math.sign(a-z)*(k?-1:1),y=u=>134-12*u,L=i===116?['上库','下库']:['海侧','库侧'];
    return [frame()+l(15,127,345,127,slate,19)+l(15,127,345,127,sea,14)+by([a,z],(u,j)=>{
      const x=9+229*j;
      return beaker(x,34,111,100,12*u,sea)+text(x+55,23,L[j]+' '+u+' m',104)+grip(x+54,y(u),j,-12,true);
    })+text(180,41,'Δh '+fmt(Math.abs(a-z))+' m',106)+
      tap(2,1-k,wheel(180,92,h*dir*3.6,.87)+
        (dir?arrow(180-dir*50,127,180+dir*50,127,navy)+track([[180-dir*48,127],[180+dir*48,127]],h/100):d(180,127,4,paper)))+
      tabs(2,k,['顺势发电','抽向高处'],173,6,189)+rail(3,h,0,100,174,216,120),
      L[0]+' '+a+' m，'+L[1]+' '+z+' m · '+labelAt(i,k,2)+' · '+h+'%。'+(dir?'流向'+(dir===1?L[1]:L[0])+'。':'水面齐平。'),
      (dir?k?'外部供电，水的重力势能增加。':'高处流向低处，势能减少，可转化为电能。':'单靠水位差不能发电，本图暂停流动。')+'图中只比较水头方向，不计输水量。'];
  });
  for(const i of [10,11])add(i,'','拖动输入和输出箭头上的把手。试着让中间的储能变化归零，再反转增减方向。',[],(a,x,y,z=0)=>{
    const net=a+z-x-y,items=i===10?['输入','机械','其他']:['风能','照明','其他','太阳'];
    return [frame()+b(138,13,84,167,paper)+by(items,(s,j)=>{
      const v=[a,x,y,z][j],left=j===0||j===3,Y=left&&i===10?100:j<2?56:144,X=left?21:339,r=left?1:-1;
      return text(X+55*r,Y-26,s+' '+v+' J',128,j===1||j===2?ochre:jade)+l(X,Y,X+100*r,Y,muted,6)+
        bar(left?X:X-.2*v,Y-7,.2*v,14,left?teal:tan)+arrow(left?114:238,Y+24,left?142:266,Y+24,left?teal:tan)+grip(X+.2*v*r,Y,j,.2*r);
    })+l(145,91,215,91,navy,2)+bar(162,91-.06*Math.max(net,0),36,.06*Math.abs(net),net<0?berry:teal)+
      text(180,173,'Δ 储能',73)+text(180,196,mag(net)+' J',125,net<0?berry:jade),
      '输入 '+(a+z)+' J，输出 '+(x+y)+' J，储能变化 '+mag(net)+' J。',
      '净储能变化＝总输入－总输出。'+(net<0?'负数表示原有储能正在释放，假设初始储能足够。':net?'未送出的部分留在系统内。':'此时收支平衡。')];
  });
  const digits=(x,y,n)=>at(x,y,by(n.toFixed(3).padStart(7,'0').split(''),(v,j)=>b(j*25,0,23,34,j>3?berry:navy,3)+text(11+j*25,24,v,21,paper,21)));
  for(const i of [263,291,499])add(i,'','分别拖动起始累计读数和本段耗电。点电表切换单位，对比起点变化是否影响差值。',[C('计量',['千瓦时','焦耳'])],(a,z,k)=>{
    return [frame()+by([a,a+z],(v,j)=>b(7,8+76*j,224,63,paper)+text(29,45+76*j,j?'止':'起',30)+digits(50,16+76*j,v)+bar(50,54+76*j,174*(v-orig(i).min)/(2+orig(i,1).max),7,blue))+
      tap(2,1-k,d(294,70,52,paper,muted,3)+(k?r(8,j=>at(294,70,l(47,0,51,0,navy,2),1,j*45)):'')+arcDots(294,70,44,-90,-90+360*z/orig(i,1).max,teal,6)+text(294,73,k?Math.round(z*36e5):fmt(z),77,ink,16)+
        text(294,92,k?'J':'kWh',77)+tag(294,142,k?'换千瓦时':'换焦耳',107))+
      twin(i,a,z),'累计 '+fmt(a)+' → '+fmt(a+z)+' kWh · 差 '+(k?Math.round(z*36e5)+' J':fmt(z)+' kWh'),
      '同一电表连续计量。1 kWh＝3 600 000 J，本段为 '+fmt(z)+' kWh，即 '+Math.round(z*36e5)+' J。'];
  });
  for(const i of [84,498])add(i,'','拖动累计计数。点铭牌切换电表常数，比较相同计数折合的电能。',[],(n,k)=>{
    const a=k?1600:800,m=n/a;
    return [frame()+d(83,83,70,paper,navy,3)+r(16,j=>at(83,83,b(-4,-64,8,n>=100*(j+1)?15:7,n>=100*(j+1)?teal:muted,3),1,j*22.5))+
      (i===84?at(83,83,d(0,0,39,pale,slate)+arrow(0,0,0,-34,blood,4),1,3.6*n):r(10,j=>spot(83+30*cos(j*36),83+30*sin(j*36),j<(n%100)/10?orange:muted,6)))+
      panel(163,12,188,n+' 次',fmt(1000*m,4)+' Wh')+tabs(1,k,['800','1600'],89,162,192)+text(258,133,'次 / kWh',140)+rail(0,n,0,1600),
      n+' ÷ '+a+' = '+fmt(m,5)+' kWh。每次 '+fmt(1000/a)+' Wh。','外圈每格累计 100 次。'+(i===84?'内针每 100 次绕一圈。':'内圈每点表示余下的 10 次。')+'常数越大，每次代表的电能越小。'];
  });
  for(const [i,u,w,s] of [[265,'单位','标准单位','换算量'],[482,'kWh','元','费用'],[491,'kWh','kg','资源量']])
    add(i,'','横拖用量，竖拖每单位系数。彩色矩形的面积表示两数的乘积。',[],(a,z)=>{
      const x=a*174/orig(i).max,y=z*111;
      return [frame()+graph(25,81,174,56,8)+b(25,137-y,x,y,ice,0,teal,1.5)+l(25,25,25,137,navy,2)+l(25,137,199,137,navy,2)+
        grip(25+x,137,0,174/orig(i).max)+grip(25,137-y,1,-111,true)+
        panel(213,18,140,'每'+u,fmt(z)+' '+w)+panel(213,86,140,s,fmt(a*z)+' '+w,ochre)+text(113,176,fmt(a)+' '+u,161),
        a+' '+u+' × '+z+' '+w+'/'+u+' = '+fmt(a*z)+' '+w+'。',
        i===482?'按单一题设单价计算，不包含其他费用。':i===265?'先折成同一基准，才可相加。':'同等发电量下，每千瓦时对应的资源量越小，总量越小。'];
    });
  for(const [i,A,B] of [[54,200,120],[318,500,600]])add(i,'','拖动两种方案的持续时间。矩形高度表示功率，点开电能条比较电能。',[C('标尺',['功率 × 时间','电能条'])],(a,z,k)=>{
    const m=A*a,n=B*z;
    return [frame()+by([A,B],(v,j)=>{
      const t=j?z:a,h=k?30:45*v/Math.max(A,B),w=9*t*(k?v/Math.max(A,B):1),y=65+j*89;
      return tap(2,1-k,b(9,y-55,342,79,paper)+b(19,y-h,w,h,j?teal:blue,1)+l(19,y,235,y,slate,2)+
        text(293,y-24,(j?'乙 ':'甲 ')+v+' W',103)+text(293,y+2,v*t+' Wh',101,navy,16))+
        grip(19+t*9,y+9,j,9);
    }), (k?'电能条':'功率 × 时间')+' · 甲 '+a+' h，乙 '+z+' h，相差 '+Math.abs(m-n)+' Wh。'+(m===n?'相等。':m>n?'甲更多。':'乙更多。'),
      '按恒功率运行，电能＝功率×时间。'+(i===54?'用于评价服务时还要统一交付量和比较范围。':'建设年代与运行时长要分开。')];
  });
  for(const i of [8,526])add(i,'','点清单乙改变登记，再点 B 灯开关。拖动运行时间，看重复登记会多算多少。',[],(k,v,h)=>{
    const n=3+k-v;
    return [frame()+tag(80,22,'甲 · A、B',141)+choice(0,k,'乙 · '+labelAt(i,k),271,22,147)+
      by([0,1,1+k,2+k],(j,m)=>l([50,106,240,295][m],37,57+79*j,73,m<2?blue:teal,2.2))+
      r(3+k,j=>tap(1,1-v,bulb(57+79*j,92,j!==1||!v,.84)+text(57+j*79,135,'ABCD'[j],66)))+
      text(180,157,n+' × 20 W × '+h+' h',225)+rail(2,h,1,8,181),
      '清单乙 '+labelAt(i,k)+'，B '+labelAt(i,v,1)+'。共 '+(3+k)+' 台，运行 '+n+' 台，'+h+' h 耗电 '+n*20*h+' Wh。',
      k?'两张清单没有重复的设备。':'两条线汇到同一台 B。'+(v?'停用时本题不计其耗电。':'若重复计入将多算 '+20*h+' Wh。')];
  });
  for(const [i,x,y,u,w] of [[53,6,10,'kg','人'],[486,32,80,'元','kWh'],[488,30,1,'MWh','月'],[544,50,2,'MJ','kg']])
    add(i,'','拖动乙的总量与服务量。点图切换总量和单位量，比较排序是否改变。',[],(a,z,k)=>{
      const A=x/(k?y:1),B=a/(k?z:1),M=k?orig(i).max/orig(i,1).min:orig(i).max,unit=k?u+'/'+w:u;
      return [frame()+by([A,B],(v,j)=>tap(2,1-k,at(0,j*70,b(6,6,348,62,paper)+bar(14,39,197*v/M,21,j?blue:teal)+
        text(112,27,(j?'乙 '+fmt(z):'甲 '+y)+' '+w,196)+text(280,44,fmt(v)+' '+unit,129,navy,16))))+twin(i,a,z),
        labelAt(i,k,2)+' · 乙 '+fmt(a)+' '+u+' / '+fmt(z)+' '+w+'，当前相差 '+fmt(Math.abs(A-B))+' '+unit+'。',
        '统一口径后，甲 '+fmt(x/y)+'、乙 '+fmt(a/z)+' '+u+'/'+w+'。'+(i===544?'按等质量完全燃烧比较。':i===488?'相同月份数仍需核对运行条件。':i===53?'只比较题给排放。':'单项费用不能代表全部指标。')];
    });
  const grid100=(x,y,size,m,k)=>at(x,y,r(100,j=>b(j%10*size,Math.floor(j/10)*size,size-1,size-1,j<m?blue:grass,1,
    +(j>=m)===k?navy:'none',.9)));
  for(const i of [164,400])add(i,'','点面积格选择水域比例。切换陆地后，看看哪些格子仍被计入。',[C('计数方式',['面积格','累计条'])],(h,k,v)=>{
    const n=k?100-h:h;
    return [frame()+grid100(11,12,15,h,k)+r(100,j=>tap(0,j+1,b(11+j%10*15,12+Math.floor(j/10)*15,15,15,'transparent')))+
      tap(2,1-v,panel(178,14,171,labelAt(i,k,1)+'面积',n+'%')+
        (v?bar(183,88,160,19,grass)+bar(183,88,h*1.6,19,blue):r(10,j=>b(185+16*j,82,13,30,muted,1)+b(185+16*j,112-3*clamp(n-j*10,0,10),13,3*clamp(n-j*10,0,10),k?leaf:blue,1))))+
      tabs(1,k,labels(i,1),140,177,172)+rail(0,h,0,100,181),
      (v?'累计条':'面积格')+' · 100 格中水域 '+h+'，陆地 '+(100-h)+'，选中 '+n+' 格。','分母是地球表面积，格子等面积。要判断淡水比例，需要以水量为分母的资料。'];
  });
  for(const i of [50,142])add(i,'','拖动汽化量和截留比例，追踪原水、凝结水与逸散水。试试不截留与全部截留。',[R('追踪位置',0,100,64,'%')],(m,h,v)=>{
    const collected=m*h/100,lost=m-collected,w=100-m+(i===50?collected:0),home=i===50,pts=[[81,94],[81,32],[182,32],[home?120:276,99]];
    return [frame()+beaker(17,42,127,99,w*.94)+
      (home?'':beaker(218,42,118,99,collected*.94))+
      (m?poly(pts.slice(0,3),blue,2+m/20):'')+
      (collected?arrow(...pts[2],...pts[3],teal,2+collected/14):'')+
      (lost?arrow(122,32,182,9,ochre,2+lost/14):'')+
      (m?track(collected?pts:pts.slice(0,2).concat([[182,9]]),v/100):'')+
      tag(80,119,fmt(w)+' g',92)+tag(278,119,(home?'回流 ':'收集 ')+fmt(collected)+' g',128)+
      tag(279,22,'逸出 '+fmt(lost)+' g',136,ochre)+grip(25+3.1*v,147,2,3.1)+twin(i,m,h),
      '汽化 '+m+' g · 截留 '+h+'% · '+(home?'回流 ':'收集 ')+fmt(collected)+' g，逸出 '+fmt(lost)+' g。追踪 '+v+'%。',
      (home?'凝结水回到原容器，剩余水量为 100 g 减去逸出量。':'简化模型只计水，收集端与原容器分开。')+'图中箭头为物质去向示意。'];
  });
  const cyclePaths=[[[58,53],[78,77],[108,84]],[[108,84],[127,105],[171,136]],[[229,145],[241,115],[238,70]],
    [[169,126],[161,96],[155,53]],[[238,70],[233,43],[203,28]]];
  for(const i of [172,217,313,391,598])add(i,'','点选路径，拖动下方进度跟随水滴。点上方标签核对原来的水与到达时的状态。',[R('跟踪',0,100,55,'%')],(n,k,h)=>{
    const process=['冰 → 水','水 → 水','水 → 水蒸气','植物水 → 水蒸气','水蒸气 → 云滴'][n];
    return [frame(ice)+p('M0 102L55 26L146 104L210 144H0Z',slate)+p('M26 66L55 26L83 64L61 54L47 61Z',paper)+
      p('M85 124L128 97L208 109L248 137L85 146Z',grass)+sprout(160,118,37)+cloud(197,28,.75)+
      b(0,133,360,16,blue,0)+by(cyclePaths,(P,j)=>tap(0,j,poly(P,j<2?sky:teal,3)+poly(P,'transparent',16)))+
      poly(cyclePaths[n],orange,4)+track(cyclePaths[n],h/100)+
      choice(1,k,k?process:'看物态',302,26,107)+(k?e(302,85,33,29,paper,teal)+
      (n===2||n===3?r(5,j=>d(302+19*cos(72*j),85+17*sin(72*j),3,blue)):e(301,87,14,17,sea,blue)):'')+
      grip(22+h*3.15,151,2,3.15)+tabs(0,n,['融雪','径流','蒸发','蒸腾','成云'],182),
      labelAt(i,n)+' · '+(k?'物态':'景观')+' · '+h+'% · '+process,
      ['熔化吸热。','水流到下游，物态没有改变。','水面蒸发吸热。','植物里的水经叶片等散失到空气。','水蒸气液化成云滴，放出热量。'][n]+'过程示意不表示水量或速度。'];
  });
  for(const [i,L,H] of [[77,.96,1.04],[155,1.24,1.25],[395,-3,3],[443,2.6,2.8]])add(i,'','拖记录中心平移区间，拉端点改变半宽。核对两端是否都在参考带内。',[],(a,z)=>{
    const h=orig(i,1).max,lo=orig(i).min-h,u=orig(i).max+h,scale=308/(u-lo),X=x=>26+(x-lo)*scale;
    const x=+(a-z).toFixed(6),y=+(a+z).toFixed(6),ok=x>=L&&y<=H,none=x>H||y<L;
    return [frame()+tag(180,23,'参考 '+fmt(L)+'～'+fmt(H)+' · 含边界',249)+
      b(X(L),46,X(H)-X(L),106,ice,1,blue)+dash(26,77,334,77)+
      l(X(x),77,X(y),77,ok?jade:none?blood:orange,12)+spot(X(x),77,navy)+grip(X(y),77,1,scale)+
      l(X(a),79,X(a),125,navy,2)+grip(X(a),125,0,scale)+scaleX(26,159,308,lo,u,4),
      '中心 '+fmt(a)+'，半宽 '+fmt(z)+'。区间 '+fmt(x)+'～'+fmt(y)+'，'+(ok?'全部在范围内。':none?'与参考不相交。':'只有部分重合。'),
      i===443?'一致的密度范围提供候选，不能唯一确定材料。':i===155?'比较不同来源时应先统一条件并核查重复读数。':'中心值合格不能保证整个区间合格。'];
  });
  for(const i of [46,382])add(i,'','拖动乙棒末端，点棒身还原或对齐。用同一把尺比较两端刻度差。',[],(k,h)=>{
    const turn=i===382&&!k,s=!k&&i===46?3:0,X=u=>20+25*u;
    return [frame()+scaleX(20,165,250,0,10,10)+b(20,52,150,19,blue)+text(95,44,'甲 · 6 cm',115)+
      (turn?tap(0,1,b(302,11,19,h*25,orange))+grip(311,11+h*25,1,25,true):
      dash(X(s),118,X(s),162)+dash(X(s+h),118,X(s+h),162)+tap(0,1-k,b(X(s),98,25*h,19,teal))+grip(X(s+h),107,1,25))+
      choice(0,k,k?'还原':'对齐',240,21,83),
      '乙棒 '+h+' cm · '+(turn?'竖放，须转到与尺平行。':'从 '+s+' 到 '+(s+h)+' cm。差值 '+Math.abs(6-h)+' cm。'),
      '长度不随摆放方向或起点改变。若起点不为零，要用终点刻度减去起点刻度。'];
  });
  add(260,'','拖挡板设置直径，拖下方进度滚动硬币。比较地面上的蓝线和圆周上的弧。',[],(a,z)=>{
    const q=9*a,x=49+2*Math.PI*q*z;
    return [frame()+ground(0,143)+r(2,j=>b(49-q+(2*q+4)*j-4,59,4,84,slate,0))+l(49,143,x,143,blue,5)+
      d(x,143-q,q,sand,ochre,2)+at(x,143-q,l(0,0,0,q,navy,2.5)+d(0,q,3,berry),1,360*z)+
      arcDots(x,143-q,q,90,90+360*z,blue,3)+grip(50+q,55,0,9)+grip(x,169,1,2*Math.PI*q)+
      panel(133,8,216,'滚过 '+fmt(z)+' 圈',fmt(Math.PI*a*z)+' cm'),
      '直径 '+a+' cm，滚过 '+z+' 圈，路程 '+fmt(Math.PI*a*z)+' cm。','整周长 πd ≈ '+fmt(Math.PI*a)+' cm。纯滚动时地面距离等于已滚过的弧长。'];
  });
  add(284,'','拖右侧视点到凹液面最低点的高度。再拖动左侧液面，比较两次读数。',[],(a,z)=>{
    const y=117-3*z,u=y-13*a;
    return [frame()+p('M48 18V174H150V18','none',navy,3)+p('M49 '+(y-9)+'Q99 '+(y+9)+' 149 '+(y-9)+'V173H49Z',sea,blue,1.2)+
      r(27,j=>l(148,132-j*3,148+(j%5?6:13),132-j*3,navy,1.4))+dash(51,117,171,117,blue)+l(98,y,303,u,a?blood:teal,2)+
      spot(99,y,teal,4)+grip(49,y,1,-3,true)+eye(296,u,10)+grip(326,u,0,-13,true)+
      tag(231,179,'体积 '+(40+z)+' mL',139), '40 → '+(40+z)+' mL。加入 '+z+' mL，视线'+(a?'偏'+(a>0?'高 ':'低 ')+Math.abs(a)+' 格。':'平齐。'),
      '读凹液面最低点，平视并核对分度。斜线仅示意视差方向，不按斜视读数计算。'];
  });
  for(const i of [293,467])add(i,'','拖动管道出口改变截面积。拖动上游压强，再对比两端的静压计和流速箭头。',[R('流动相位',0,100,30,'%')],(a,z,h)=>{
    const v=1/a,dp=(1-v*v)/2,U=z+dp;
    return [frame()+by([z,U],(m,j)=>at(j?267:74,110,b(-9,-94,18,96,paper,2,slate)+b(-6,-m*16,12,m*16,sea,0)+
      text(50,-65,fmt(m)+' kPa',78)))+
      p('M8 95H114L235 '+(110-15*a)+'H351V'+(110+15*a)+'H235L114 125H8Z',ice,blue,2)+
      by([1,v],(s,j)=>{
        const x=j?238:22;
        return arrow(x,110,x+s*47,110,j?jade:blue,3)+r(3,k=>d(x+((k+h*s/100)%3)*31,117,3,j?jade:blue));
      })+grip(74,110-z*16,1,-16,true)+grip(330,110+15*a,0,15,true)+rail(2,h,0,100,179),
      '面积比 '+a+' · 上游 '+z+' kPa，下游 '+fmt(U)+' kPa。相位 '+h+'%。',
      '等高理想稳流，水密度 1000 kg/m³，上游 1 m/s。由流量相等得下游 '+fmt(v)+' m/s，静压变化 '+mag(dp)+' kPa。'];
  });
  add(468,'','拖动气流档位，再点纸条分开查看可见轨迹和受力解释。',[],(a,k)=>{
    const y=135-12*a;
    return [frame()+dash(35,135,330,135)+r(a,j=>arrow(63,24+j*8,222+j*17,24+j*8,blue,1.7))+
      tap(1,1-k,p('M29 115Q147 135 305 '+y,'none',ochre,7))+spot(305,y,blood)+
      (k&&a?r(3,j=>arrow(163+j*50,152,163+j*50,140-a*7,teal)):l(326,y,326,135,blood,2))+
      tag(52,24,k?'解释':'观察',73)+rail(0,a,0,5),a+' 档 · '+labelAt(468,k,1)+'，自由端相对基线升高 '+12*a+' 图格。',
      k?'本例用两侧气流造成的压强差解释偏转，箭头不按力值比例。':'上移为图中记录。不能把档位直接当作压强或流速。'];
  });
  for(const i of [290,607])add(i,'','拖左轨升温或拖右轨改变压强。把压强调回基准，看活塞位移与气体密度怎样同时改变。',[],(a,z)=>{
    const q=(a+273.15)/273.15*101.3/z,x=24+154*q;
    return [frame()+b(24,62,154*q,74,ice,2,blue)+r(16,j=>d(24+q*(9+j%8*19),79+37*(j>>3)+5*sin(3*a+80*j),4,teal))+
      dash(178,50,178,147)+l(x,99,326,99,slate,8)+b(x-6,57,12,84,navy)+arrow(339,92,339-(z-75),92,orange,4)+
      tag(93,26,'相对体积 '+fmt(q),161)+tag(267,26,fmt(1.29/q)+' kg/m³',157,blue)+
      twin(i,a,z),a+' ℃，'+z+' kPa，密度约 '+fmt(1.29/q)+' kg/m³。活塞相对位移 '+fmt(100*(q-1),1)+'%。',
      '同一份理想气体，以 0 ℃、101.3 kPa 为基准。'+(i===290?'密度随绝对温度和压强改变。':'膨胀可推动活塞，单次膨胀不等于持续循环。')];
  });
  // Material and energy accounts. Preserve the original R879 quantities,
  // boundaries and units; all interactions use sample records.
  const stack=(x,y,w,h,A,colors)=>{let u=x;return by(A,(m,j)=>{const z=w*m/A.reduce((x,y)=>x+y,0);u+=z;return b(u-z,y,z,h,colors[j],2)})};
  const ind=(i,n,k,y=176)=>rail(0,...span(i,n),y,22,130)+tabs(1,k,labels(i,1),y,171,183);
  const factory=(x,y,k=0)=>at(x,y,p('M-44 19V-10L-15 -21V-10L12 -21V-10H45V19Z',blue,navy,1.5)+b(24,-35,10,25,slate)+
    r(4,j=>b(-39+20*j,-4,12,13,paper))+r(k,j=>d(29+4*j,-40-7*j,4+j,muted)));
  add(658,'','拖动用能排放，点厂房切换排放来源。比较总条和原先 40 吨的差距。',[],(a,k)=>[
    frame()+tap(1,1-k,factory(78,73,Math.ceil(a/4)))+panel(156,15,194,labelAt(658,k,1),(k?a:28)+' 吨')+
      text(251,91,'总计 '+(28+a)+' 吨',187)+b(17,107,320,28,muted)+
      tap(1,0,b(17,107,224,28,blue))+tap(1,1,b(241,107,8*a,28,orange))+
      l(k?241:17,140,k?241+8*a:241,140,navy,3)+ind(658,a,k),
    '28 ＋ '+a+' ＝ '+(28+a)+' 吨。'+(k?'用能项减少 '+(12-a)+' 吨。':'原料转化仍为 28 吨。'),
    '碳酸钙转化产生的 CO₂ 和用能排放分项记账。灰色为相对 40 吨减少的部分。']);
  add(660,'','拖动乙表的份额，点下栏打开单张标签，观察是否仍有可比较的分母。',[],(n,k)=>[
    frame()+by(k?[60]:[48,n],(v,j)=>at(k?180:90+180*j,75,d(0,0,57,paper,muted,10)+
      arcDots(0,0,57,-90,-90+3.6*v,j?blue:teal,10)+text(0,1,k?'贡献':j?'乙':'甲',83)+text(0,25,v+'%',89,navy,20)))+
    ind(660,n,k),'乙表 '+n+'%。'+(k?'单张标签为贡献 60%。':'乙相对甲变化 '+mag(n-48)+' 个百分点。'),
    '分母是总贡献。没有大气组成表，不能把这里的比例改成气体体积分数。']);
  const fan=(x,y,a=0)=>at(x,y,l(0,0,0,57,slate,5)+r(3,j=>at(0,0,p('M0 0Q-10 -21 3 -35L6 -6Z',paper,blue),1,j*120+a))+d(0,0,5,blue));
  const solarTile=(x,y)=>at(x,y,b(-30,-19,60,38,blue,3,navy)+r(5,j=>l(-20+j*10,-19,-20+j*10,19,paper,1))+l(-30,0,30,0,paper));
  add(662,'','点风机、光伏板或厂房。拖动光伏发电量，总用电不变时，哪一项补足差额？',[],(a,k)=>{
    const A=[30,a,60-a];
    return [frame(ice)+tap(1,0,fan(55,47))+tap(1,1,solarTile(179,54))+tap(1,2,factory(298,61))+
      target(55+k*121,54,39)+stack(14,110,332,18,A,[jade,blue,tan])+text(180,148,'风光合计 '+(30+a)+' 万千瓦时')+ind(662,a,k),
      labelAt(662,k,1)+' '+A[k]+' 万千瓦时，风与光合计占 '+fmt((30+a)/.9,1)+'%。',
      '场馆共用电 90 万千瓦时。光伏增加，其他来源相应减少。比较不同场馆还需核对各自用电总量。'];
  });
  add(670,'','拖动秤的质量，点运输车检查统计边界。查看可以折算与仍需补证的环节。',[],(a,k)=>[
    frame()+b(19,98,119,39,paper,7,blue)+text(78,123,fmt(a/1000)+' kg',109)+
      r(a/50,j=>spot(33+j%5*22,85-22*Math.floor(j/5),j%3?orange:leaf,10))+
      panel(155,8,195,'生产 · 4 kg CO₂e/kg',fmt(a*.004)+' kg CO₂e')+
      tap(1,1-k,cast(205,109,.9)+(k?arrow(253,110,290,110)+pin(312,110,'?'):''))+ind(670,a,k),
    a+' g × 4 ÷ 1000 = '+fmt(a*.004)+' kg CO₂e。'+(k?'运输冷藏未给出。':'只计生产。'),
    '先统一食品质量和统计环节。问号项不能擅自按零记账。']);
  add(686,'','点座位设上车人数，切换整车与人均记录。观察分母增加时人均份额的变化。',[],(n,k)=>[
    frame()+b(10,16,337,86,sky,19,navy,3)+r(40,j=>tap(0,j+1,b(22+j%20*15,30+32*(j>=20?1:0),13,23,j<n?teal:paper,4)))+
      wheel(66,109,0,.78)+wheel(294,109,0,.78)+tag(180,111,k?fmt(12/n)+' kg/人':'12 kg',148)+
      bar(18,137,k?324/n:324,12,orange)+ind(686,n,k),n+' 人 · '+(k?'12 ÷ '+n+' ≈ '+fmt(12/n)+' 千克/人。':'全程 12 千克。'),
    '固定同一班车整程记录。按人比较时统一路程，实际排放也可能随载荷变化。']);
  add(727,'','点纸叠设回收量，分别打开节水与减废。比较相同吨数下的两套换算。',[],(n,k)=>{
    const v=n/1000*(k?4:16);
    return [frame()+r(10,j=>tap(0,j*100+100,b(13,138-j*13,113,12,j<n/100?ivory:muted,1,slate)))+
      panel(149,12,202,fmt(n/1000)+' 吨废纸',labelAt(727,k,1)+' '+fmt(v)+' 吨')+
      (k?r(n/100,j=>block(173+j%5*40,133-37*(j>=5?1:0),32,30)):
      beaker(163,73,172,78,v*4.55))+ind(727,n,k),
      n+' 千克＝'+fmt(n/1000)+' 吨。本项每吨折算 '+(k?4:16)+' 吨，得到 '+fmt(v)+' 吨。','节水和减少固废的对象不同，不能混加。'];
  });
  add(764,'','拖动海面格数，再点量杯切换分母。哪些数据可以由百格图直接读出？',[],(n,k)=>[
    frame()+grid100(11,12,14,n,1)+tap(1,1-k,(k?beaker(198,24,126,106,69)+tag(263,103,'盐质量？',100):
      panel(169,24,183,'陆地面积',(100-n)+'%')+stack(183,102,155,22,[n,100-n],[blue,grass])))+ind(764,n,k),
    '海面 '+n+'%，陆地 '+(100-n)+'%。'+(k?'海水盐分待查。':'按面积计。'),'盐的质量分数需要给出海水质量和盐的质量，面积格不能代替。']);
  add(816,'','点两个圆环切换分母，点击下方标签观察把两类咸水合并后改变的是哪张图。',[],(k,h)=>{
    const n=h?97.47:96.53;
    return [frame()+by([71,n],(v,j)=>{
      const x=88+j*183;
      return tap(0,j,d(x,80,65,paper,j===k?navy:muted,j===k?4:1)+d(x,80,52,pale,j?ice:grass,12)+arcDots(x,80,52,-90,-90+3.6*v,j?blue:teal,12)+
        text(x,78,j?'总水量':'表面积',89)+text(x,100,v+'%',86,j?blue:teal,16));
    })+tabs(1,h,labels(816,1)),(k?'以总水量为分母，':'以表面积为分母，海洋覆盖 71%。水量图另计，')+(h?'咸水 97.47%。':'海水 96.53%。'),
      '96.53% 海水＋0.94% 陆地咸水，余下 2.53% 淡水。不同分母不能混减。'];
  });
  add(834,'','点入流标签换算碳质量，拖动土壤和植物之间的转移量。哪些箭头穿过大气边界？',[],(n,k)=>{
    const a=k?12:18;
    return [frame(ice)+b(0,83,360,73,grass,0)+dash(0,83,360,83)+cloud(184,32)+
      arrow(78,113,78,44,berry,a/3)+arrow(271,46,271,116,blue,4)+
      arrow(113,135,130+12*n,135,ochre,n*.8+1)+sprout(283,139,37)+
      tap(1,1-k,tag(77,21,k?'44 吨 CO₂':'18 吨碳',125))+text(278,28,'出 12 吨碳',117)+text(180,119,'内部 '+n+' 吨碳',148)+rail(0,n,0,8,179),
      '大气净变化 '+a+' − 12 = '+(a-12)+' 吨碳。内部 '+n+' 吨碳不计入。',k?'44 吨 CO₂ 中碳为 44 × 12/44 = 12 吨。':'只计跨界流动。图中地表内部转移不穿过大气边界。'];
  });
  add(839,'','点田块选取面积。每块代表一公顷，比较天然纤维产出和另一来源的 30 吨记录。',[],(n,k)=>[
    frame()+r(24,j=>tap(0,j+1,at(13+j%6*32,13+Math.floor(j/6)*36,b(0,0,30,33,j<n?sand:paper,3)+
      (j<n?sprout(15,28,22):''))))+panel(213,13,140,'年产量',fmt(n*1.5)+' 吨')+
    (k?bar(215,83,n*5,21,teal)+bar(215,112,100,21,blue):text(280,110,n+' 公顷',120))+ind(839,n,k),
    n+' 公顷 × 1.5 吨/公顷＝'+fmt(1.5*n)+' 吨。'+(k?'与另一来源差 '+fmt(Math.abs(n*1.5-30))+' 吨。':'每块按 18 ÷ 12 折算。'),
    '假定年份一致、产量稳定。即便产出质量相同，也不能直接推出材料性能相同。']);
  add(913,'','拖动乙等效时长，再点装机与电量条。比较两者在什么条件下恰好各占一半。',[],(n,k)=>{
    const pct=k?n/(n+4)*100:50;
    return [frame()+fan(48,49,12*n)+solarTile(304,57)+panel(113,19,135,k?'乙电量':'乙装机',fmt(pct,1)+'%')+
      text(180,101,'甲 4 h · 乙 '+n+' h')+stack(13,119,334,27,[100-pct,pct],[teal,blue])+ind(913,n,k),
      '各 10 kW，乙 '+n+' h 发电 '+10*n+' kWh。'+(k?'乙电量占 '+fmt(pct,1)+'%。':'乙占总装机 50%。'),
      '电量＝装机功率×等效时长。甲为 40 kWh。求电量占比时，分母取同期总电量。'];
  });
  add(914,'','拖动年产量，把一百格存量分成年份。点右栏比对同一单位下的另外两条记录。',[],(n,k)=>[
    frame()+r(100,j=>b(12+14*(j%10),11+14*Math.floor(j/10),12,12,Math.floor(j/n)%2?teal:navy,1))+
      panel(164,12,189,'100 ÷ '+n,fmt(100/n,1)+' 年')+tap(1,1-k,panel(164,81,189,k?'720 ÷ 24':'2079 ÷ 41.3',k?'30 年':'约 50 年')+
      bar(172,140,k?90:150,8,ochre))+ind(914,n,k),
    '静态年限约 '+fmt(100/n,1)+' 年。'+(k?'地区记录 30 年。':'煤表约 50 年。'),
    '按行读百格，每换一种颜色即经过一年。产量稳定且没有新增储量，不能当作实际耗尽日期。']);
  add(923,'','拖动 A 的移除量，切换资料边界。对照缺失记录与零移除的差异。',[],(n,k)=>{
    const v=k===2?145:9-n;
    return [frame()+b(11,10,335,122,paper,6,slate,1.6)+
      bar(46,27,k===2?234:171,22,blood)+text(132,43,'排放 '+(k===2?180:9),161,paper)+
      (k===1?text(127,83,'移除量未知',171):bar(46,64,k===2?45.5:n*19,24,teal)+text(312,82,k===2?'35':n,50))+
      text(179,115,k===1?'不能定净额':'净额 '+v+' 吨',188)+
      (k===2?tag(255,149,'界外 20 吨',126,slate):'')+rail(0,n,0,12,147,21,132)+tabs(1,k,labels(923,1),181),
      'A 设定 '+n+' 吨 · '+labelAt(923,k,1)+'。'+(k===1?'缺证。':'净额 '+v+' 吨。'),
      ['A 只扣同边界同年度经核实的移除。'+(v===0?'两者抵消。':'净额不为零。'),'缺少资料时，不能用 A 的设定冒充实测。','另例校园 180 − 35 = 145，界外 20 不再扣除。'][k]];
  });
  add(945,'','拖动共同质量，再点两排比较原记录。看总量大小与每克记录为什么可能顺序相反。',[],(n,k)=>{
    const A=k?n:2,B=k?n:3;
    return [frame()+by([A,B],(v,j)=>tap(1,1-k,at(0,14+70*j,text(42,33,(j?'乙 ':'甲 ')+v+' g',78)+
      r(v,m=>b(85+m*(j?40:50),4,(j?40:50)-3,44,j?teal:ochre,4)+text(104+m*(j?40:50),32,j?12:15,38,paper))+
      text(318,35,v*(j?12:15),55,ink,18))))+ind(945,n,k),
      '设定共同质量 '+n+' g。'+(k?'甲多 '+n*3+' 单位。':'原记录甲 30、乙 36 单位。'),'甲 30 ÷ 2 = 15，乙 36 ÷ 3 = 12。比较单位放热时先统一质量。'];
  });
  add(959,'','拖动今年总量，点今年的份额条切换两种比例。找出份额提高但实际用量减少的情形。',[],(a,k)=>{
    const z=k?.4:.25,v=a*z;
    return [frame()+by([100,a],(n,j)=>tap(1,1-k,at(0,8+j*71,text(77,22,(j?'今年 ':'旧年 ')+n,143)+
      stack(11,32,2.6*n,24,[j?v:30,j?a-v:70],[teal,muted])+text(282,22,(j?100*z:30)+'% → '+fmt(j?v:30),135))))+
      ind(959,a,k),a+' × '+labelAt(959,k,1)+'＝'+fmt(v)+'。比旧年变化 '+mag(v-30)+' 单位。','旧年为 100 × 30%＝30。份额的分母也在变化，不能仅凭占比判断用量。'];
  });
  add(971,'','拖动样品体积，点比例标签放大局部色条，比较样品中二氧化碳的体积。',[],(a,k)=>{
    const z=k+3,m=z*a/100;
    return [frame()+b(17,21,325,36,paper,1,slate)+stack(17,21,a*.54,36,[z,100-z],[berry,ice])+
      l(17,58,17,88,slate)+l(17+m*.54,58,17+m*10.8,88,slate)+bar(17,88,m*10.8,26,blood)+
      text(180,143,'色条放大 20 倍 · '+fmt(m)+' mL')+ind(971,a,k),
      a+' mL × '+z+'%＝'+fmt(m)+' mL。','同条件下比较体积。另例中 200 mL 的 5% 为 10 mL，400 mL 的 3% 为 12 mL。'];
  });
  for(const i of [979,980,1039])add(i,'','拖动可变箭头的数值。点下栏切换所读的碳流或氧流，留意跨界方向和净额。',[],(n,k)=>{
    const seaMode=i===980,oxy=i===1039,down=seaMode?90:n,up=seaMode?n:oxy?18:7,
      net=up+(i===979?3:0)-down,q=seaMode?(k?net:-net):oxy&&!k?18:net;
    return [frame(ice)+b(0,105,360,50,seaMode?sea:grass,1)+cloud(175,39,1.3)+
      (seaMode?wave(5,108,350,4,8,blue):sprout(51,129,61))+
      arrow(87,127,87,44,teal,2+up/(seaMode?14:3))+
      (down?arrow(265,44,265,127,blue,2+down/(seaMode?14:3)):'')+
      tag(87,21,(oxy?'光合 ':seaMode?'返回 ':'呼吸 ')+up,125,jade)+tag(265,21,(oxy?'消耗 ':'吸收 ')+down,125,blue)+
      (i===979?arrow(172,126,172,74,ochre,4)+tag(172,139,'分解 3',77,ochre)+target(k?172:87,k?91:77,15):
      seaMode?target(180,k?63:128,18):target(k?265:87,83,16))+
      ind(i,n,k),labelAt(i,k,1)+' · '+(i===979?'7＋3 − '+n+' = '+q+' 份，表示大气净变化。':seaMode?'返回 '+n+'，该侧净变化 '+mag(q)+' 单位。':'消耗 '+n+'，当前读数 '+q+' 份。'),
      seaMode?'海洋吸收 90，返回大气的则从海洋扣除。两侧的净变化互为相反数。':oxy?'总产生为 18，净变化还要扣除呼吸消耗。':'动物呼吸与分解都使大气中的 CO₂ 增加。'];
  });
  add(983,'','拖动人次，点路段切换单项与两方案。比较相同人次下的总量。',[],(n,k)=>[
    frame()+by(k?[3,1]:[2],(v,j)=>tap(1,1-k,at(0,(k?48:84)+j*70,ground(12,18,332)+cast(45+8*n,0,.65)+
      bar(12,-6,2.6*n*v,13,j?teal:tan)+text(319,3,n*v+' kg',71))))+ind(983,n,k),
    n+' 人次 · '+(k?'改用乙少 '+n*2+' 千克。':'单项总量 '+n*2+' 千克。'),'单项每人次 2 千克。另题等程下，甲每人次 3 千克，乙为 1 千克。']);
  add(992,'','拖动原生料份额，点矿石或回收罐。九十吨总量不变时，观察两股来料的变化。',[],(n,k)=>[
    frame()+tap(1,0,r(4,j=>at(36+j*24,53,p('M-9 9L-11 -4L3 -14L15 1L8 11Z',tan,ochre))))+
      tap(1,1,r(4,j=>at(239+j*24,53,b(-9,-15,18,32,teal)+e(0,-13,9,3,sky,navy))))+
      target(k?274:74,53,48)+stack(18,107,324,27,[n,90-n],[tan,teal])+ind(992,n,k),
    '原生 '+n+' 吨，再生 '+(90-n)+' 吨。'+labelAt(992,k,1)+'占 '+fmt((k?90-n:n)/.9,1)+'%。','从新采矿物获得的是原生料，回收旧金属可补充再生料。']);
  add(1015,'','点罐阵设置铝件数，再切换独立质量账。数量变化会不会改变已经给出的称量记录？',[],(n,k)=>[
    frame()+r(50,j=>tap(0,j+1,at(22+j%10*20,23+26*Math.floor(j/10),b(-7,-10,14,20,j<n?teal:slate)+e(0,-9,7,2,ice,navy))))+
      panel(221,22,130,k?'8 / 20 kg':n+' / 50 件',(k?40:n*2)+'%')+
      stack(225,98,121,25,k?[8,12]:[n,50-n],[teal,slate])+ind(1015,n,k),
    '铝件 '+n+' 件 · '+(k?'质量占比 8 ÷ 20＝40%。':'件数占比 '+n*2+'%。'),'件数账与质量账是独立资料，不能把件和千克相加。变化的仅是件数记录。']);
  add(1057,'','点两张水量条，分别合计用途与地区。拖动生活用水，查看第二张表的扣除项。',[],(a,k)=>[
    frame()+tap(1,0,text(180,26,'农业 32 ＋ 工业 18 · 万立方米')+stack(18,40,324,23,[32,18],[blue,tan]))+
      tap(1,1,text(180,93,'甲区 70 ＋ 乙区 90 · 万吨')+stack(18,103,324,13,[70,90],[blue,jade])+
      stack(18,121,324,13,[160-a,a],[teal,tan]))+b(9,k?76:7,342,k?65:63,'none',8,navy,2.5)+ind(1057,a,k),
    '生活用水 '+a+' 万吨。'+(k?'两区其他用途 '+(160-a)+' 万吨。':'同区农业与工业共 50 万立方米。'),
    '只在第二张表扣除一次生活用水。两页的统计范围和单位不同。']);
  add(1068,'','拖动时钟，比较各自在记录时段内的累计处理量。点刻度切换到平均速度。',[],(t0,k)=>{
    const A=60*t0,B=70*Math.min(t0,3);
    return [frame()+by([A,B],(v,j)=>tap(1,1-k,at(j?189:8,5,b(0,0,160,145,paper)+
      beaker(10,11,57,114,k?1.35*(j?70:60):v*.34)+text(114,53,(j?'乙 ':'甲 ')+(k?j?70:60:v),82)+
      text(114,77,k?'mL/min':'mL',84)+text(116,117,j?'记录 3 分':'记录 5 分',78,slate,13))))+ind(1068,t0,k),
      t0+' 分钟 · '+(k?'甲每分钟 60、乙每分钟 70 mL。':'甲累计 '+A+'，乙已记录 '+B+' mL。'),
      '甲 300 ÷ 5，乙 210 ÷ 3。'+(t0>3?'乙只展示到第 3 分钟，不把此后估算当成实测。':'按同一时长估算，乙多 '+10*t0+' mL。')];
  });
  add(1096,'','拖动包装总质量，点标签切换范围和单值。在同一毫克轴上检查两端。',[],(m,k)=>{
    const a=m/1000,L=a*(k?20:18),H=a*(k?20:33);
    return [frame()+tap(1,1-k,b(8,12,110,133,paper,7,blue)+bar(16,132-m*.1,94,m*.1,ice)+
      tag(64,48,m+' g',91)+text(63,120,'以碘计',91))+
      text(233,34,k?'20 mg/kg':'18～33 mg/kg',185)+scaleX(143,120,183,0,33,3)+
      l(143+183*L/33,79,143+183*H/33,79,blue,7)+by([L,H],q=>spot(143+183*q/33,79,plum))+
      ind(1096,m,k),m+' g＝'+fmt(a)+' kg，碘元素 '+(k?fmt(L):fmt(L)+' 至 '+fmt(H))+' mg。',
      '标签是每千克食盐所含的碘元素质量，不能改写成同质量的含碘化合物。'];
  });
  add(1121,'','竖拖水量，点档案看体积的参照条件。比较有换算依据与无法比较两种情况。',[],(n,k)=>[
    frame()+beaker(28,16,104,139,n*.42)+grip(36,155-n*.42,0,-.42,true)+text(86,184,n+' mL',123)+
      tap(1,1-k,panel(157,16,188,'气体体积',k?'参照状态待核':fmt(n*.04)+' mL')+
      (k?tag(252,111,'资料缺口',131,ochre):bar(165,96,n*.54,21,teal)))+
      tabs(1,k,labels(1121,1),169,146,203),
    n+' mL 水 · '+(k?'气体体积条件未统一。':'8 ÷ 200 = 0.04，折算气体 '+fmt(n*.04)+' mL。'),
    '需要温度、气体压强、饱和条件和体积参照状态一致。只看比值相同还不能证明条件可比。']);
  // Atom chips count symbols in a formula unit. Ionic substances are not
  // treated as isolated molecules. Only the ethanol example draws bonds.
  const atom=(s,x,y,q=13)=>spot(x,y,({Ca:jade,H:sky,O:blood,C:navy,Na:plum,N:blue,Cl:leaf})[s]||teal,q)+
    text(x,y+q*.36,s,1.7*q,s==='H'?navy:paper,Math.min(q,14));
  const token=(s,c,v=false)=>d(0,0,24,v?gold:paper,c,2)+text(0,5,s,45,navy,15);
  for(const [i,A,Z,E] of [[721,['熟石灰','Ca(OH)₂',['Ca','O','H','O','H']],['石灰石主成分','CaCO₃',['Ca','C','O','O','O']],['Ca','H','C']],
    [969,['石灰石主成分','CaCO₃',['Ca','C','O','O','O']],['生石灰','CaO',['Ca','O']],['Ca','C','O']],
    [1193,['苏打','Na₂CO₃',['Na','Na','C','O','O','O']],['小苏打','NaHCO₃',['Na','H','C','O','O','O']],['Na','H','O']]])
    add(i,'','点式子选材料，再点元素。看圆片落在哪一栏，切换计数片与汇总条。',[C('展开',['计数片','汇总条'])],(k,n,v)=>{
      const [name,f,L]=[A,Z][k],s=E[n],count=a=>a.filter(x=>x===s).length;
      return [frame()+by([A,Z],([u,g,a],j)=>tap(0,j,at(0,8+j*72,b(6,0,348,65,j===k?sand:paper,7,j===k?ochre:muted,j===k?2:1)+
        text(70,23,u,120)+text(70,50,g,118,j?jade:blue,18)+
        (v?bar(143,18,count(a)*47,28,blue)+text(320,38,count(a),42):by(a,(q,h)=>at(148+h*36,33,atom(q,0,0,14)+(q===s?target(0,0,16):'')))))))+
        tabs(1,n,E,176,6,218)+choice(2,v,v?'展开':'合计',288,176,111),name+' · '+f+'，'+(v?'合计':'按式计数')+' '+s+' 有 '+count(L)+' 个。',
        (i===721?'括号后的 2 同时作用于 O 和 H。':i===969?'生石灰是氧化物，碳酸钙还含碳。':'小苏打是碳酸氢钠，比苏打少一个 Na，多一个 H。')+'圆片只表示式中计数。'];
    });
  for(const i of [734,936])add(i,'','拖动模型份数，点上栏选计数对象。对照每排数与总数。',[],(m,k)=>{
    const arrays=i===734?[6,8,7]:[15,11],v=(arrays[k]||26)*m;
    return [frame()+tabs(1,k,labels(i,1),20)+r(m,h=>by(arrays,(n,j)=>{
      const x=i===734?26+111*j:17+j*185,s=i===734?11:11.5,lit=j===k||i===936&&k===2;
      return dim(r(n,t=>d(x+t*s,57+h*28,lit?5:3,[navy,sea,blood][j])),lit?1:.33);
    }))+rail(0,m,1,4,178,22,165)+tag(273,177,v+' 个',130),
      m+' 份 · '+labelAt(i,k,1)+' 为 '+v+' 个。'+(i===734?'原子共 '+m*21+' 个。':'只算题给两类。'),
      i===734?'柠檬酸 C₆H₈O₇ 中每个分子有 6 个碳、8 个氢、7 个氧，氢比碳总共多 '+2*m+' 个。':'每排 15 个碳球、11 个氢球。合计 '+m*26+' 个球，未计其余元素。'];
  });
  add(915,'','点乙醇示意图的两部分，分别标出这部分的氢，再把分子数调大。',[],(m,k)=>{
    const pts=[['C',88,76],['C',147,76],['H',39,76],['H',88,26],['H',88,127],['H',147,26],['H',147,127],['O',207,76],['H',250,76]];
    return [frame()+by([[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[1,7],[7,8]],([u,v])=>l(...pts[u].slice(1),...pts[v].slice(1),slate,2.6))+
      by(pts,([s,x,y],j)=>tap(1,+(j>=7),atom(s,x,y,15)+(s==='H'&&k===+(j>=7)?target(x,y,18):'')))+
      r(m,j=>b(282,11+j*28,68,25,paper)+r(6,t=>d(290+10*t,23+j*28,k===+(t===5)?4.5:2.5,t===5?berry:blue)))+ind(915,m,k),
      '每个分子 '+labelAt(915,k,1)+' 部分含 '+(k?1:5)+' 个 H。'+m+' 个分子共 '+6*m+' 个 H、'+m+' 个 O。',
      '结构简式 C₂H₅OH，OH 中的氢也要算。图示仅表示原子间连接，不给出真实键角。'];
  });
  add(944,'','拖动两排模型的分子数，点计数框改查碳或氧。核对 CO₂ 的下标只管哪个元素。',[C('追踪',['C','O'],1)],(a,z,k)=>[
    frame()+by([a,z],(u,j)=>at(0,36+j*61,text(36,5,j?'CO₂':'CO',58)+r(u,m=>at(96+m*54,0,
      tap(2,0,atom('C',0,0,10)+(!k?target(0,0,12):''))+
      tap(2,1,atom('O',17,0,10)+(j?atom('O',-17,0,10):'')+(k?target(17,0,10)+(j?target(-17,0,10):''):''))))))+
      choice(2,k,(k?'O '+(a+2*z):'C '+(a+z))+' 个 · 切换',182,141,173)+twin(944,a,z),
      'CO × '+a+'，CO₂ × '+z+'。本次看 '+(k?'氧':'碳')+'，共 '+(k?a+2*z:a+z)+' 个。','CO₂ 每个分子中有 1 个碳、2 个氧。总碳 '+(a+z)+' 个，总氧 '+(a+2*z)+' 个。']);
  add(1101,'','点档案页切换材料，拖动检查位置。对照组成计数和主要成分所属物质类别。',[R('位置',1,5,2,'号')],(n,k,j)=>{
    const [name,f,A,cls]=[['石灰石主成分','CaCO₃',['Ca','C','O','O','O'],'盐'],['生石灰','CaO',['Ca','O'],'氧化物'],['熟石灰','Ca(OH)₂',['Ca','O','H','O','H'],'碱']][n-1];
    return [frame()+tabs(0,n-1,['石灰石','生石灰','熟石灰'],22,7,346,1)+
      by(A,(s,j)=>atom(s,42+j*40,86,16))+grip(42+40*(j-1),128,2,40)+
      panel(226,61,125,f,k?cls:A.length+' 个')+tabs(1,k,labels(1101,1)),
      name+' · '+f+'。'+(k?'类别 '+cls:'按式共 '+A.length+' 个原子')+'，第 '+j+' 位 '+(A[j-1]||'空')+'。',
      '计数片不表示结构。石灰石是混合物，类别栏只针对其主要成分。'];
  });
  add(643,'','拖动 pH 标，点资料栏查看独立的盐类例子。分清溶液性质和溶质类别。',[],(h,k)=>{
    const x=26+h*22;
    return [frame()+r(15,j=>b(16+22*j,15,20,20,j<7?rose:j===7?mint:ice,2)+text(26+j*22,56,j,20))+
      grip(x,24,0,22)+panel(7,84,160,'25 ℃ · pH '+h,h===7?'中性':h<7?'酸性':'碱性')+
      tap(1,(k+1)%3,panel(180,84,173,'另一份资料',['未知','Na₂CO₃','NaHCO₃'][k])+
      (k?atom(k===1?'Na':'H',194,116,11):''))+tabs(1,k,labels(643,1)),
      'pH '+h+'，溶液呈'+(h<7?'酸性':h===7?'中性':'碱性')+'。资料栏为'+labelAt(643,k,1)+'。',
      k?'该盐的水溶液可以呈碱性。资料与上栏模拟读数相互独立。':'不能仅由 pH 反推溶质的具体类别。色带只划分数轴，不表示真实显色。'];
  });
  add(646,'','拖开遮纸看两栏离子。点图切换共同项或差异项，核对标签还能支持哪种识别。',[],(v,k)=>[
    frame()+by(['Cl⁻','SO₄²⁻'],(s,j)=>at(93+174*j,0,text(0,24,j?'乙':'甲',58)+
      tap(1,0,at(-39,78,token('H⁺',berry,!k)))+tap(1,1,at(30,78,token(s,blue,!!k)))+
      b(2+v*.58,49,58-v*.58,59,slate,2)+l(2+v*.58,45,2+v*.58,112,orange,3)))+
      rail(0,v,0,100,135)+tabs(1,k,labels(646,1)),
    '展开 '+v+'% · '+(k?'核对阴离子。':'共同列出 H⁺。')+(v<80?'完整展开再查阴离子栏。':'甲 Cl⁻，乙 SO₄²⁻。'),
    '按题给两种酸各一份的范围，甲为盐酸、乙为稀硫酸。离子符号只列种类，不表个数比。']);
  add(827,'','点一份清单再切换资料组。沿连线核对重复出现的特征符号。',[],(k,h)=>{
    const S=[[['盐酸','H⁺','Cl⁻'],['稀硫酸','H⁺','SO₄²⁻']],[['氢氧化钠','Na⁺','OH⁻'],['氢氧化钾','K⁺','OH⁻']],[['水','H₂O'],['碳酸钠','Na₂CO₃']]][k];
    return [frame()+(k===2?'':l(118+k*82,52,118+k*82,122,orange,4))+
      by(S,([s,a,z],j)=>tap(1,j,at(0,43+j*76,tag(51,0,j?'乙':'甲',70,j===h?teal:slate)+at(118,0,token(a,teal,k===0))+
        (z?at(200,0,token(z,blue,k===1)):'')+text(290,5,s,115)+(j===h?target(k===1?200:118,0,27):''))))+tabs(0,k,labels(827)),labelAt(827,k)+' · '+S[h][0],
      ['两份清单都列出 H⁺。','两份清单都列出 OH⁻。',h?'碳酸钠属于盐，其水溶液可呈碱性。':'H₂O 有 H，不能据此把水列为酸。'][k]+'符号仅列题给种类。'];
  });
  add(1120,'','点图标出两个 NH₂ 或一个 NH₄⁺。改变筛选条件，比较保留的物质。',[],(k,h)=>[
    frame()+by(['CO(NH₂)₂','NH₄Cl'],(s,j)=>tap(0,j,at(92+j*177,0,b(-78,7,156,147,paper,8,j===k?navy:muted,j===k?3:1)+text(0,28,s,135,ink,18)+
      (j?at(-29,79,token('NH₄⁺',teal,h))+at(32,79,token('Cl⁻',leaf)):r(2,m=>at(-31+62*m,79,token('NH₂',blue,!h))))+
      tag(0,132,!j&&h?'排除':'保留',92,!j&&h?slate:teal))))+tabs(1,h,labels(1120,1)),
    labelAt(1120,k)+' · '+labelAt(1120,h,1)+'，保留 '+(h?1:2)+' 张。','尿素中的两个 NH₂ 属于分子中的原子团，氯化铵才含 NH₄⁺。']);
  add(1004,'','上下拖下限。点任意柱核对是否刚好达标，观察达标总数何时改变。',[],(v,k)=>{
    const A=[10,10.5,11,12],y=n=>147-(n-9)*31;
    return [frame()+by(A,(n,j)=>tap(1,j,at(78+74*j,0,bar(-22,y(n),44,147-y(n),n>=v?teal:slate)+text(0,173,n+'%',65)+
      (j===k?target(0,y(n),11):''))))+l(27,y(v),338,y(v),orange,3)+grip(27,y(v),0,-31,true),
      '下限 '+v+'%，共有 '+A.filter(q=>q>=v).length+' 项符合。选中 '+A[k]+'% '+(A[k]===v?'恰好达标。':A[k]>v?'超过下限。':'低于下限。'),
      '达到下限包含相等的情形。颜色只对应本图判断。'];
  });
  const drop=(x,y,c,s=1)=>at(x,y,p('M0 -24 C-4 -14 -20 3 -14 13S9 25 15 13Q22 5 0 -24Z',c,navy,1.1)+e(-6,4,3,5,paper),s);
  add(754,'','点液滴选颜色，再点甲、乙色卡。观察同一种颜色落在哪个档位。',[],(n,k)=>{
    const c=[blood,plum,blue],index=j=>j&&n<2?1-n:n;
    return [frame()+r(3,j=>tap(0,j,drop(105+j*94,32,c[j],.78)+(j===n?target(105+j*94,32,21):'')))+
      r(2,j=>tap(1,j,at(0,96+j*67,tag(38,0,j?'图乙':'图甲',58,k===j?navy:slate)+r(3,m=>at(105+m*94,0,
        d(0,0,14,c[j&&m<2?1-m:m])+(index(j)===m?target(0,0,k===j?20:16):'')+text(0,31,['酸性','中性','碱性'][m],78)))))),
      labelAt(754,k,1)+' · '+labelAt(754,n)+'色对应'+['酸性','中性','碱性'][index(k)]+'。','按各自题给色卡解释。同色在不同表中可能不同档，不能由三档色卡给出精确 pH。'];
  });
  add(927,'','点任一列打开颜色筛选。再点另一列取交集。窗口中只突出满足当前条件的候选。',[],(k,h)=>{
    const A=k?[[0,1,2],[0,1]]:[[0,1],[1,2]],good=j=>h===2?A.every(S=>S.includes(j)):A[h].includes(j);
    return [frame()+tabs(0,k,labels(927),21)+
      by(k?['K 蓝','L 紫']:['U 蓝','V 黄'],(s,j)=>tap(1,h===1-j?2:j,at(114+j*132,0,tag(0,58,s,93,h===j||h===2?teal:slate)+
        r(3,v=>A[j].includes(v)?spot(0,89+31*v,j?k?plum:gold:blue,11):l(-9,89+31*v,9,89+31*v,muted,4)))))+
      r(3,j=>pin(40,89+j*31,'甲乙丙'[j],good(j)?teal:slate)+(good(j)?target(40,89+j*31,16):''))+
      tabs(1,h,labels(927,1),182),
      labelAt(927,k)+' · '+labelAt(927,h,1)+'保留 '+[...'甲乙丙'].filter((s,j)=>good(j)).join('、')+'。',
      '短线只表示不符合。'+(h===2?(k?'两项响应相同，仍然不能唯一判定。':'两张都符合的只剩一个。'):'还可以加上另一张卡片看交集。')];
  });
  add(928,'','切换已有对照记录，点液滴叠加成分线索。区分同色、排除与证据缺失。',[],(k,h)=>{
    const L=k?['甲','乙','丙']:['食盐水','蒸馏水'];
    return [frame()+tabs(0,k,labels(928),24)+by(L,(s,j)=>tap(1,1-h,at((j+.5)*360/L.length,81,
      drop(0,0,k?j===2?blood:teal:gold,1.3)+text(0,48,s,100)+
      (k&&j===2||h&&k&&!j?l(-28,21,28,-23,berry,3):h&&!k?pin(35,-9,'?'):target(0,1,32)))))+tabs(1,h,labels(928,1)),
      labelAt(928,k)+' · '+(k?h?'成分线索另排甲，剩乙。':'绿色保留甲和乙。':h?'没有独立成分报告。':'两份都为黄色，不能区分。'),
      '只使用该组对应的成分资料。不能把另一张表的证据移到同色样品上。'];
  });
  add(1153,'','点两栏交替读取表注。再打开剪裁图核对行列标识是否还在。',[],(k,h)=>[
    frame()+tabs(1,h,labels(1153,1),21)+
      tap(0,1-k,by(['—','难'],(s,j)=>at(103+151*j,92,b(-62,-38,124,76,paper,4,j===h?blue:muted,j===h?3:1)+
      text(0,8,s,72,navy,24)))+(k?at(183,94,b(-64,-39,128,78,sand,3,ochre,2)+text(0,4,'微',78,ochre,23),1,-8):''))+
      tabs(0,k,labels(1153)),labelAt(1153,h,1)+' · '+(k?'截图只剩“微”，编号缺失。':h?'难表示难溶。':'— 指未形成该物质或遇水分解。'),
    '“—”以本页表注为准。裁剪后的孤立记号不能覆盖原表。']);
  // Each entry keeps its own legend. A dash or missing observation must not
  // be silently interpreted as low solubility.
  const referenceGrid={
    714:[[['Ca²⁺','未报告'],['Cl⁻','CO₃²⁻'],['溶','不','—','—']]],
    792:[[['Na⁺','Ca²⁺'],['Cl⁻','OH⁻','CO₃²⁻'],['溶','溶','溶','溶','微','难']]],
    1139:[[['甲','乙'],['A','B'],['可溶','几乎不溶','几乎不溶','可溶']],
      [['碘','高锰酸钾'],['水','汽油'],['几乎不溶','可溶','可溶','几乎不溶']],
      [['P','Q'],['L','K'],['均一','未给','未给','分层']]],
    1143:[[['甲','丙'],['水','液体乙'],['未见剩余','见固体','见固体','未列']],
      [['甲','丙'],['水','液体乙'],['有剩余','待补','未列','无可见剩余']]],
    1212:[[['X⁺','Y⁺'],['A⁻','B⁻'],['难','溶','溶','未给']],
      [['参照一','另参照'],['P','Q'],['同沉淀','同沉淀','未给','未给']],
      [['Ba²⁺','另行'],['Cl⁻','SO₄²⁻'],['溶','难','未给','未给']]]
  };
  for(const i of [714,792,1139,1143,1212])add(i,'','点行首和列头找交点。点放大窗切换并排核对，保持行条件不变，比较两列。',[C('核对',['单格','横向'])],(x,y,a,q)=>{
    const has=referenceGrid[i].length>1,k=has?a:0,v=has?q:a,[U,V,D]=referenceGrid[i][k],N=V.length,s=D[x*N+y],w=175/N;
    const Y=j=>66+j*54,X=j=>80+(j+.5)*w;
    const note=i===714?x?'本行未给资料，不作难溶判断。':y?'碳酸钙在此温度下难溶。':'氯化钙在此条件下可溶。':
      i===792?['NaCl','NaOH','Na₂CO₃','CaCl₂','Ca(OH)₂','CaCO₃'][x*N+y]+' 在本表中'+({溶:'可溶',微:'微溶',难:'难溶'})[s]+'。':
      i===1139?'同一行换溶剂，用同一列换溶质。缺测项不参与比较。':
      i===1143?'只根据原记录比较。对角两格改变了两个条件。':
      x?'另行数据不完整。':k===1?'两列结果相同，不能唯一识别。':'两列预测不同，还要核对记录条件。';
    return [frame()+by(U,(s,j)=>tap(0,j,tag(40,Y(j),s,75,x===j?navy:slate)))+
      by(V,(s,j)=>tap(1,j,tag(X(j),22,s,w-3,y===j?navy:slate)))+
      l(77,Y(x),X(y),Y(x),ochre,2.6)+l(X(y),36,X(y),Y(x),ochre,2.6)+by(D,(u,j)=>{
        const row=Math.floor(j/N),col=j%N,hot=row===x&&col===y;
        return tap(row===x?1:0,row===x?col:row,at(X(col),Y(row),
          b(2-w/2,-23,w-4,46,hot?gold:row===x||col===y?ice:paper,3,hot?ochre:muted,hot?3:1)+text(0,5,u,w-7)));
      })+tap(has?3:2,1-v,lens(307,81,43,v?by(V,(_,j)=>at(0,20*j-10*(N-1),b(-34,-9,68,18,j===y?gold:pale,4)+text(0,4,D[x*N+j],62,navy,12))):
        text(0,5,s,72,navy,18)))+(has?tabs(2,k,labels(i,2),175):tabs(2,v,['单格','横向'])),
      (has?labelAt(i,k,2)+' · ':'')+U[x]+' × '+V[y]+' → '+s+'。'+(v?'本行 '+D.slice(x*N,(x+1)*N).join(' / '):'单格'),note];
  });
  return labs;
})();
