// SI calculations use g = 10 N/kg. The drawing and all quantities are self-contained.
const mechanicsLabs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip,chip,tree,person,card,pill,drag}=projectLabKit('mechanics858');
  const float=[
    ['physics.infer-buoyant-force-from-two-spring-scale-readings','用空气中与浸入后的示数差测浮力'], // 0
    ['physics.apply-average-density-to-a-sealed-floating-structure-and-ballast','用外部排液能力与总质量解释浮船和压载'], // 1
    ['physics.choose-displaced-mass-over-volume-alone','把排开体积与液体密度合成一个比较量'], // 2
    ['physics.compare-buoyancy-using-density-and-displaced-volume-ratios','固定排开体积或密度，比较阿基米德原理中的两个因素'], // 3
    ['physics.compare-full-immersion-buoyancy-by-fluid-to-solid-density-ratios-at-equal-weight','在两个等重物体完全浸没时比较液体与固体密度之比'], // 4
    ['physics.compare-support-and-buoyancy-limits','由最大浮力与总重的差判断漂浮余量'], // 5
    ['physics.distinguish-buoyancy-chapter-and-examples','结合目录与浮力首节确定要研究的力'], // 6
    ['physics.explain-buoyancy-by-pressure-on-upper-and-lower-faces','由浸没直柱上下表面压强差解释向上的合力'], // 7
    ['physics.find-bottom-support-from-weight-and-buoyancy-of-a-fully-submerged-object','用重力和浮力求浸没物体所受的底部支持力'], // 8
    ['physics.infer-an-unknown-liquid-density-from-a-fully-immersed-reference-probe','用同一浸没物的参比记录反求未知液体密度'], // 9
    ['physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau','用浮力读数的上升段和平台定位完全浸没'], // 10
    ['physics.separate-depth-and-liquid-for-weight-reading','用成对示数区分浸没深度和液体种类的影响'], // 11
    ['physics.separate-displaced-air-mass-from-envelope-and-contents-in-a-lift-budget','用排开空气的质量分账判断模型可载质量'], // 12
    ['physics.suke8-lower-ascent','沿上浮过程追踪排水量的变化'], // 13
    ['physics.suke8-lower-boat','围绕水托起船提出浮沉问题'], // 14
    ['physics.suke8-lower-calibrate','根据漂浮长度数据标出密度刻度'], // 15
    ['physics.suke8-lower-displaced','分清浸没深度与排开液体的体积'], // 16
    ['physics.suke8-lower-egg','用鸡蛋质量和体积判断在水中的浮沉'], // 17
    ['physics.suke8-lower-faces','用上下表面压力的差解释浮力方向'], // 18
    ['physics.suke8-lower-float-scale','把密度差转成漂浮直柱的浸入长度差'], // 19
    ['physics.suke8-lower-fluid-weight','把排开液体的质量换成浮力'], // 20
    ['physics.suke8-lower-index','从中英文索引定位浮力和惯性'], // 21
    ['physics.suke8-lower-suspend','从浸入程度分辨漂浮和悬浮'], // 22
    ['physics.suke8-lower-suspension','由静悬示数减小推知下沉物体受浮力'], // 23
    ['physics.suke8-lower-trace','由逐渐浸入时的示数平台判断浸没'], // 24
    ['physics.suke8-lower-twin','由同球漂浮露出程度比较液体密度'], // 25
    ['physics.verify-archimedes-with-overflow-mass-and-instrument-zeros','用溢液的重量与称重法独立核验阿基米德原理'], // 26
  ];
  const lever=[
    ['physics.lever-perpendicular-arm','用力臂判断杠杆平衡'], // 0
    ['physics.suke9-upper-balance-table','用两侧力与力臂的乘积核对平衡表'], // 1
    ['physics.calibrate-a-steelyard-with-zero-and-known-loads','通过空载点、标准物和复测校准简易杆秤'], // 2
    ['physics.choose-a-lever-arm-ratio-for-a-readable-measurement-window','按读数下限和量程筛选杠杆的力臂比'], // 3
    ['physics.construct-a-lever-arm-from-the-pivot-to-the-extended-line-of-action','从支点向力的作用线作垂线确定力臂'], // 4
    ['physics.eight-lower-check-rotation-signs-when-two-forces-share-a-side','从同侧杠杆图先判转向再比较力臂乘积'], // 5
    ['physics.eight-lower-decide-when-a-rod-scale-marking-needs-recalibration','比较支点位置记录，判断杆秤旧刻度能否复用'], // 6
    ['physics.eight-lower-remove-the-known-holder-load-from-lever-inference','从杠杆换算出的总重中扣除同位置承载盒'], // 7
    ['physics.eight-lower-test-the-rigid-bar-and-fixed-pivot-assumptions','用两帧标记检验硬棒与固定支点假设'], // 8
    ['physics.follow-the-output-force-from-one-lever-to-the-input-of-a-second-lever','逐级追踪组合杠杆的输入、输出力和对应力臂'], // 9
    ['physics.set-a-lever-test-to-balance-its-empty-weight-before-changing-torques','先校准空杠杆，再用独立成组数据检验平衡条件'], // 10
    ['physics.use-a-changing-cam-arm-to-compensate-for-a-falling-spring-force','用力臂变化补偿弹簧拉力变化'], // 11
    ['physics.suke9-upper-arm-conversion','列平衡式前统一两段力臂单位'], // 12
    ['physics.suke9-upper-balance-relic','借出土天平认识等臂比较'], // 13
    ['physics.suke9-upper-classify-levers','按动力臂与阻力臂长短分类'], // 14
    ['physics.suke9-upper-equal-added-weight','预测不等臂秤两侧等量加重后的转向'], // 15
    ['physics.suke9-upper-forearm-joint','把肘关节与前臂运动对应到杠杆模型'], // 16
    ['physics.suke9-upper-fulcrum-motion','由硬棒的运动辨认杠杆支点'], // 17
    ['physics.suke9-upper-model-idealization','检查杠杆模型忽略了哪些影响'], // 18
    ['physics.suke9-upper-perpendicular-arm','从力的作用线确定力臂'], // 19
    ['physics.suke9-upper-pull-angle','施力方向改变后重新判断平衡拉力'], // 20
    ['physics.suke9-upper-radius-lever','用等臂杠杆解释定滑轮的作用'], // 21
  ];
  const head=[
    ['physics.bound-a-hydrostatic-force-from-depth-and-panel-area-ranges','从深度和受压面积的取值范围估算压力'], // 0
    ['physics.compare-liquid-head-with-a-fixed-side-outlet-and-landing-height','固定侧孔和落点高度，用水流距离比较液面变化'], // 1
    ['physics.compare-liquid-pressure-at-equal-depth-in-different-directions','用同深度的转向对照判断液体各方向压强'], // 2
    ['physics.distinguish-fluid-bottom-pressure-from-the-container-load-on-its-support','把容器内底压强和容器对桌面的压强分别列式'], // 3
    ['physics.estimate-deep-water-force-from-patch','在同一深度由小块面积上的压力估算整块压力'], // 4
    ['physics.interpret-atmospheric-pressure-from-a-liquid-column-difference','把液柱高度差读成大气压强及其变化证据'], // 5
    ['physics.predict-hydrostatic-pressure-from-vertical-depth-and-liquid-density','用液面以下的竖直深度和液体密度比较静水压强'], // 6
    ['physics.read-two-sided-membrane-pressure-and-find-a-null-height-ratio','用隔板膜片判断压差方向并从平衡水位求比值'], // 7
    ['physics.suke8-lower-bottom','按液体密度与液深对照容器底压强'], // 8
    ['physics.suke8-lower-brine','按深度和液体种类筛选压强记录'], // 9
    ['physics.suke8-lower-connected','从底部相通辨认连通器'], // 10
    ['physics.suke8-lower-dam','用水深解释坝体剖面的厚薄'], // 11
    ['physics.suke8-lower-utube','区分探头深度和两管液面高度差'], // 12
    ['physics.suke8-lower-wall','从侧壁鼓起辨认液体的侧向作用'], // 13
  ];
  const press=[
    ['physics.calculate-pressure-using-normal-force-and-actual-contact-area','用垂直接触力和实际受力面积求压强'], // 0
    ['physics.choose-a-pressure-control-when-both-force-and-area-change','用力与面积变化的倍率判断压强是否变大'], // 1
    ['physics.compute-an-air-pressure-separation-force-from-a-projected-opening','用压强差和开口投影估计分离力'], // 2
    ['physics.estimate-standing-pressure-from-a-footprint-area-and-bounded-count','用方格统计鞋底接触面积，估算站立压强范围'], // 3
    ['physics.infer-atmospheric-pressure-from-unbalanced-air-pressure','用内外两侧压强差解释吸盘、杯盖和气体压力'], // 4
    ['physics.size-two-bearing-strips-from-a-pressure-limit-and-check-load-sharing','从压强上限反求支承宽度并核对载荷分配'], // 5
    ['physics.suke8-lower-imprint','用鞋印格子数估算双脚接触面积'], // 6
    ['physics.suke8-lower-pad','把压力效果折算到单位面积'], // 7
    ['physics.suke8-lower-pascal','按帕斯卡的定义换算接触面积'], // 8
    ['physics.suke8-lower-sand','用脚掌面积解释沙地行走'], // 9
    ['physics.suke8-lower-speed-ratio','比较速度和压强两个比值的含义'], // 10
    ['physics.suke8-lower-surface','沿接触面的垂线画压力方向'], // 11
    ['physics.sum-signed-pressure-loads-on-different-horizontal-model-panels','把模型分区的两侧压差换成有方向的合力'], // 12
  ];
  const make=(bank,key)=>(i,title,ask,controls,view)=>{
    const [id]=bank[i];
    if(labs[id])throw Error(id);
    lab(id,title,'mech-'+key+'-'+i,ask,controls,'核对推理与读数',(v,show)=>view(...v,show));
  };
  const F=make(float,'buoyancy'),L=make(lever,'lever'),H=make(head,'liquid'),P=make(press,'stress');
  const f=(x,n=2)=>+x.toFixed(n),rad=x=>x*Math.PI/180;
  const bg=()=>b(0,0,360,200,'#eaf2f0',0);
  const tag=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,128/(String(s).length||1)));
  const info=(a,c,e)=>card(215,10,136,141)+tag(283,40,a,ink)+tag(283,82,c,blue,18)+tag(283,124,e,jade,15);
  const strip=(i,n,lo,hi,y=175,x=39,w=282)=>{
    const step=w/(hi-lo),u=x+(n-lo)*step;
    return l(x,y,x+w,y,'#bccecd',6)+l(x,y,u,y,teal,6)+grip(u,y,i,step)+t(x-19,y+5,lo,ink,12)+t(x+w+19,y+5,hi,ink,12);
  };
  const tabs=(a,n,i=0)=>a.map((s,j)=>tap(i,j,chip(12+(j+.5)*336/a.length,176,336/a.length-6,s,j===n))).join('');
  const arrow=(x,y,x2,y2,c=jade,w=3)=>{
    const len=Math.hypot(x2-x,y2-y);
    if(len<.01)return d(x,y,2,c);
    return at(x,y,l(0,0,Math.max(0,len-4),0,c,w)+at(len,0,p('M0 0L-9 -5V5Z',c),Math.min(1,len/9)),1,Math.atan2(y2-y,x2-x)*180/Math.PI);
  };
  const fluid=()=>C('液体密度',['0.8','1.0','1.2'],1);
  const rho=k=>[.8,1,1.2][k];
  const tank=(top=60,water='#91cfe1',base=149)=>b(12,9,188,base-9,paper,6)+b(13,top,186,base-top,water,0)+
    l(13,top,199,top,blue,1.7)+p('M12 10V'+base+'H200V10','none',ink,3)+
    r(5,i=>l(13,base-12-15*i,23,base-12-15*i,ink,1.3));
  const block=(x,y,w,h,fill=gold)=>b(x-w/2,y,w,h,fill,3,ochre,1.7)+l(x-w/2+4,y+4,x+w/2-4,y+4,'#ffffffad',2);
  const trace=(x,y,w,h,points,index,caption)=>{
    const max=Math.max(...points),min=Math.min(0,...points);
    const coord=j=>[x+w*j/(points.length-1),y+h-h*(points[j]-min)/(max-min||1)];
    return l(x,y,x,y+h,ink,1.5)+l(x,y+h,x+w,y+h,ink,1.5)+
      r(points.length-1,j=>l(...coord(j),...coord(j+1),teal,2.6))+
      r(points.length,j=>d(...coord(j),j===index?5:2.3,j===index?coral:blue))+t(x+w/2,y+h+19,caption,ink,12);
  };
  const depth=()=>R('物块下移',0,8,3,'格');
  const density='密度单位为 g/cm³，取 g＝10 N/kg。';
  // A uniform 400 cm³ column displaces 100 cm³ for each submerged division.
  for(const [i,title,prompt,why] of [
    [0,'弹簧秤少读了多少？','拖动物块下沉，将空气中读数与液中读数相减。','静止时拉力和浮力共同平衡 8 N 重力。'],
    [6,'在水里多了一种什么力？','把同一重物从空气移入水中，方向不变的力和新增的力各是哪一个？','向下的重力没有改变。水对物体还有向上的浮力。'],
    [10,'浮力曲线在哪一格变平？','沿曲线移动红点对应的物块，找第一次完全浸没的位置。','前四格每格多排开 100 cm³，之后排液体积不再增加。'],
    [11,'先改深度，还是先换液体？','物块完全浸没后再下移。保持位置不变换一种液体，比较两次变化。','完全浸没后改变位置不改变排液体积。只换液体才改变密度。'],
    [16,'物块更深，排水一定更多吗？','比较第 2、4、7 格时水下占去的体积。','从第 4 格到第 7 格，深度增加而排液体积保持 400 cm³。'],
    [23,'下沉物体也受浮力吗？','重物被拉住时读数尚未归零。试着将它全部浸没。','即使浮力比重力小，液中示数减小仍能说明存在托力。'],
    [24,'从拉力平台认出浸没点','把红点移到读数开始保持不变的地方，再下移两格。','第 4 格的上表面刚好到水面。随后液体密度和排液体积不变，拉力保持恒定。'],
    [26,'让两种测量互相核对','比较拉力减少量和溢出液体的重量。调整量杯的漏接量，查看误差。','完整接住溢液时，失重法和排液法应给出相同浮力。']
  ]){
    const catchLiquid=i===26,scale=i===24;
    F(i,title,prompt+' '+density,[depth(),fluid(),...(catchLiquid?[C('接液',['全部接住','漏接一半'])]:[])],(n,k,...more)=>{
      const u=rho(k),q=Math.min(n,4),B=f(q*u),T=f(8-B),y=16+12*n,miss=catchLiquid&&more[0];
      const wet=12*q;
      const chart=catchLiquid?card(214,10,137,142)+t(282,33,'接到的溢液')+b(254,103-11*q*(miss?.5:1),56,11*q*(miss?.5:1),sky,1)+
        p('M253 48V103H311V48','none',blue,2)+t(282,131,f(B*(miss?.5:1))+' N',blue,17):
        card(214,10,137,142)+t(282,32,(scale?'拉力 '+T:'浮力 '+B)+' N',blue,16)+trace(233,48,101,68,Array.from({length:9},(_,j)=>scale?8-Math.min(4,j)*u:Math.min(4,j)*u),n,'下移格数 0 → 8');
      return [bg()+tank(64,sky,166)+l(102,8,102,y,ink,2)+block(102,y,58,48)+(wet?b(74,y+48-wet,56,wet,'#147fa857',1):'')+
        l(13,64,199,64,blue,1.2,'4 3')+arrow(65,y+30,65,y+30-6*B,jade)+arrow(144,y+7,144,y+47,coral)+grip(102,y+24,0,12,true)+chart+
        t(180,188,'空气中 8 N     现在 '+T+' N     排液 '+100*q+' cm³',ink,13),
        '拉力 '+T+' N，浮力 '+B+' N。绿色向上，橙色向下。',why+' F浮＝8－'+T+'＝'+B+' N。'+(miss&&B?'漏接使排液法少计 '+f(B/2)+' N。':'')];
    });
  }
  // Sealed rectangular hull, cross section 100 cm², total outside volume 1 L.
  for(const [i,title,prompt] of [
    [1,'装入压载，船身会怎样？','拖动压载滑块，比较密闭船体的吃水和外部容积。'],
    [5,'还有多少浮力余量？','逐步加重，让船的顶面刚好与水面齐平。再多加一格。'],
    [14,'同一艘小船能带多少货？','先只改变货物质量，再固定载荷比较液体。什么条件下船顶仍高于水面？']
  ])F(i,title,prompt+' 船壳 400 g，外容积 1 L。'+density,[R('附加载荷',0,10,i===5?6:2,'百克'),fluid()],(n,k)=>{
    const m=4+n,max=rho(k)*10,z=Math.min(m/max,1),deep=m>max,h=96-70*z+(deep?49:0),force=Math.min(m,max);
    const cargo=r(n,j=>b(49+j%5*21,h+47-19*Math.floor(j/5),19,17,orange,3,ochre)+l(52+j%5*21,h+51-19*Math.floor(j/5),62+j%5*21,h+51-19*Math.floor(j/5),ivory,1.5));
    return [bg()+tank(96,sky,151)+b(42,h,119,70,'#fff0ce',5,ink,2)+cargo+l(47,h+22,156,h+22,ochre,2)+
      b(43,Math.max(h,96),117,Math.min(70,h+70-96),'#126a9c40',2)+l(14,96,198,96,blue,2,'5 3')+
      arrow(31,h+51,31,h+51-force*4,jade)+arrow(173,h+8,173,h+8+m*4,coral)+
      info('总重 '+m+' N','最大 '+max+' N',deep?'下沉':m===max?'刚好浸没':'漂浮')+strip(0,n,0,10),
      '外壳密闭。绿色是浮力，橙色是重力。当前余量 '+(max-m)+' N。',deep?'最大浮力也小于重力。图为下沉中的一个位置，尚未触底。':'实际浮力 '+force+' N，排液体积 '+f(z*1000,1)+' cm³。'+(m===max?'全部浸没后可悬浮，已无余量。':'增加载荷会使吃水加深，直到排液体积达到上限。')];
  });
  for(const [i,title,question] of [
    [2,'排液量与密度一起看','让排开体积和液体密度一个增加、一个减小，比较乘积。'],
    [3,'把一个条件暂时固定','先固定密度，只改变排液体积。再恢复 300 cm³，只换液体。'],
    [20,'把排开液体的质量换成力','已知 100 g 相当于 0.1 kg，改变排液量检查浮力。']
  ])F(i,title,question+' '+density,[R('排液体积',1,6,3,'百 cm³'),fluid()],(n,k)=>{
    const g=n*100*rho(k);
    return [bg()+tank(42)+b(78,116-12*n,60,12*n,gold,3,ochre)+l(108,9,108,115-12*n,ink)+
      r(n-1,j=>l(78,104-12*j,138,104-12*j,ochre,1.2))+arrow(155,119,155,119-g*.1,jade)+
      t(104,141,n*100+' cm³')+info('排液质量',g+' g','F浮 '+f(g/100)+' N')+strip(0,n,1,6),
      '每段物块排开 100 cm³ 液体。',rho(k)+' × '+n*100+'＝'+g+' g，换成 '+f(g/1000,3)+' kg。浮力等于排开液体的重力，为 '+f(g/100)+' N。'];
  });
  F(4,'等重，体积也相同吗？','两物体均重 6 N 且完全浸没。甲在水中，乙所在液体可改。比较等重物的浮力。'+density,[C('乙物密度',['1.2','1.5','2.0']),fluid()],(n,k)=>{
    const sol=[1.2,1.5,2][n],z=f(6*rho(k)/sol);
    return [bg()+r(2,j=>at(90+180*j,0,card(-79,9,158,140)+b(-71,43,142,74,sky)+l(-71,43,71,43,blue)+block(0,51,51,j?60/sol:40)+
      arrow(45,106,45,106-(j?z:4)*9)+t(0,33,(j?'乙 '+f(600/sol):'甲 400')+' cm³')+t(0,138,'浮力 '+(j?z:4)+' N')))+tabs(['1.2','1.5','2.0'],n),
      '甲物密度 1.5。乙物密度 '+sol+'，乙液密度 '+rho(k)+'。','浮力与重力之比＝液体密度÷物体密度。乙为 '+f(rho(k)/sol,3)+'，因此浮力'+(z===4?'等于':z>4?'大于':'小于')+'甲。'];
  });
  for(const [i,title] of [[7,'同一柱体的上面和下面'],[18,'相反的压力能抵消吗？']])F(i,title,'水中直柱横截面积 100 cm²。上下拖动直柱，改变柱高再比较两个压力。取 g＝10 N/kg。',[R('上表面深度',1,5,2,'cm'),R('柱高',2,5,3,'cm')],(n,h)=>{
    const y=33+10*n,z=y+h*10;
    return [bg()+tank(33,sky,155)+block(106,y,89,h*10)+
      arrow(86,y-6*n,86,y,coral)+arrow(129,z+1.8*(n+h),129,z,jade)+grip(173,y,0,10,true)+
      l(152,y,160,y,ink)+l(152,z,160,z,ink)+info('向下 '+n+' N','向上 '+(n+h)+' N','合力 ↑ '+h+' N')+strip(1,h,2,5),
      '上表面深 '+n+' cm，下表面深 '+(n+h)+' cm。箭头只标方向。','每深 1 cm，水的表压增大 100 Pa。乘 0.01 m² 为 1 N。上下压力差为 '+(n+h)+'－'+n+'＝'+h+' N，不随整体下移而改变。'];
  });
  F(8,'触底后，水还承担多少？','底面有垫脚，水可接触下表面。改变 14 N 重物的排液体积。取 g＝10 N/kg。',[R('水下体积',3,12,8,'百 cm³')],n=>[
    bg()+tank(27,sky,151)+b(70,133,12,17,ink)+b(131,133,12,17,ink)+block(106,133-8*n,108,8*n)+arrow(169,127,169,127-7*n)+arrow(36,133,36,133-7*(14-n),blue)+
    info('重力 ↓ 14 N','浮力 ↑ '+n+' N','支持 ↑ '+(14-n)+' N')+strip(0,n,3,12),
    '蓝箭头为垫脚支持力，绿箭头为浮力。','物体静止，支持力＝重力－浮力＝'+(14-n)+' N。底部密封无水的情形不能套用本图。']);
  F(9,'用水标定未知液体','同一物体空气中重 10 N，完全浸入水中读 6 N。拖动另一杯的读数，反推液体密度。',[R('未知液读数',4,8,7,'N')],n=>[
    bg()+r(2,i=>at(90+i*180,0,card(-79,8,158,143)+b(-66,73,132,62,i?mint:sky)+l(0,38,0,91,ink)+block(0,88,48,38)+
      pill(0,32,92,(i?n:6)+' N',i?jade:blue)+t(0,64,i?'未知液':'水')))+strip(0,n,4,8),
    '水中浮力 4 N，另一杯中浮力 '+(10-n)+' N。','完全浸没排液体积相同。液体密度比＝浮力比＝'+(10-n)+'÷4，未知液密度 '+f((10-n)/4)+' g/cm³。']);
  F(12,'浮在空气里的载荷','模型排开空气 120 g，内部气体质量 30 g，外皮和吊篮共 40 g。调载荷，看净托力方向。',[R('载荷',0,8,3,'十克')],n=>{
    const z=5-n;
    return [bg()+at(104,74-z*4,d(0,-12,38,orange,ochre)+p('M-27 13L-12 45H12L27 13','none',ink,2)+b(-21,40,42,20,ochre)+t(0,55,10*n+'g',paper,12)+arrow(56,0,56,-z*9,z<0?coral:jade))+
      info('可抵 120 g','合计 '+(70+10*n)+' g',z===0?'恰好平衡':z>0?'净力向上':'净力向下')+strip(0,n,0,8),
      '图中比较各项质量对应的重力，忽略空气阻力。','可平衡的载荷为 120－30－40＝50 g。当前'+(z>0?'还能增加 '+10*z+' g。':z===0?'已达到平衡。':'超出 '+(-10*z)+' g。')];
  });
  F(13,'从水底上方走向水面','物块体积 400 cm³、质量 200 g。拖动位置，不计阻力，找出浮力刚与重力相等的位置。',[R('上移',0,6,1,'格')],n=>{
    const y=96-12*n,q=Math.min(4,8-n);
    return [bg()+tank(48,sky,156)+block(110,y,60,48)+l(14,48,199,48,blue,2,'4 3')+grip(110,y+24,0,-12,true)+arrow(63,y+42,63,y+42-q*10)+
      arrow(154,y+4,154,y+24,coral)+info('排水 '+q*100+' cm³','浮力 '+q+' N',q===2?'合力为零':'合力向上')+strip(0,n,0,6),
      '这是位置序列，重力 2 N。',n<=4?'完全浸没阶段浮力维持 4 N。露出水面后排水体积才减少。':q===2?'恰好排开 200 g 水，合力为零。若仍有速度，还会继续运动。':'露出一格，排水减至 300 cm³，浮力仍大于重力。'];
  });
  for(const [i,title,ask] of [
    [15,'密度计的刻度往哪边增大？','比较同一根浮杆在三杯液体中的水线。'],
    [19,'相差几格浸入长度？','比较一个均匀直柱在水与其他液体中的浸入长度。'],
    [22,'露出一点和恰好悬浮','调节柱体密度和液体密度，看看完全浸没时合力是否为零。'],
    [25,'同一只球，哪杯露得更多？','比较球在水中和另一杯液体中的露出程度。丝线标示水面。']
  ])F(i,title,ask+' '+density,[fluid(),...(i===22?[C('柱体密度',['0.6','0.8','1.0','1.2'])]:[])],(k,...args)=>{
    const m=i===22?[.6,.8,1,1.2][args[0]]:.6;
    const column=j=>{
      const u=j?rho(k):1,q=m/u,sub=Math.min(q,1);
      let portion=sub;
      if(i===25){
        let lo=0,hi=1;
        for(let z=0;z<30;z++){
          const v=(lo+hi)/2;if(v*v*(3-2*v)<sub)lo=v;else hi=v;
        }
        portion=(lo+hi)/2;
      }
      const y=q>=1?61:57+76*(portion-1);
      return at(90+j*180,0,card(-78,8,156,143)+b(-71,57,142,84,sky,1)+
        (i===25?d(0,y+38,38,gold,ochre,1.5):block(0,y,36,76)+r(9,z=>l(-17,y+7.6+7.6*z,-8,y+7.6+7.6*z,ochre,1)))+
        l(-70,57,70,57,blue,2,'4 2')+t(-51,31,(j?'乙 ':'水 ')+u,ink,12)+
        pill(0,133,128,q>=1?q===1?'悬浮':'下沉':i===25?'排开 '+f(100*q,1)+'%':'入水 '+f(10*q)+' 格',q>1?coral:jade));
    };
    return [bg()+column(0)+column(1)+tabs(['0.8','1.0','1.2'],k),
      '物体密度 '+m+' g/cm³，乙杯液体密度 '+rho(k)+' g/cm³。',i===22?'物体密度小于液体时漂浮，等于时可完全浸没并悬浮，大于时下沉。':i===25?'图示百分比指浸入体积占总体积的比例。球的截面随高度变化，不能用长度比例代替体积比例。':i===19?'直柱共 10 格。乙杯浸入 '+f(10*m/rho(k))+' 格，与水中相差 '+f(Math.abs(6-10*m/rho(k)))+' 格。':'同一浮杆越往下标，所对应的液体密度越大。等长间距对应的密度差不一定相同。'];
  });
  F(17,'纸面上的鸡蛋浮沉实验','给定水的密度 1 g/cm³。改变模型的质量、体积，找出可以悬浮的组合。',[R('质量',48,68,60,'g'),R('体积',50,65,56,'cm³')],(m,v)=>{
    const h=30*Math.cbrt(v/55),y=m>v?109:m===v?97:52+h*(2*m/v-1);
    return [bg()+tank(52)+at(105,y,p('M0 -33C25-33 35 31 0 31C-35 31-25-33 0-33Z',ivory,ochre,1.5),h/30)+
      arrow(148,94,148,94+(m-v)*2,m>v?coral:jade)+info('平均密度',f(m/v,3)+' g/cm³',m===v?'可悬浮':m>v?'下沉':'上浮至漂浮')+strip(0,m,48,68),
      '模型质量 '+m+' g，同体积水质量 '+v+' g。位置示意浮沉趋势，未模拟精确水线。','完全浸没时比较重力和浮力，等价于比较 '+m+' g 和 '+v+' g。'+(m===v?'二力等大。':'平均密度'+(m>v?'大于':'小于')+'水的密度。')];
  });
  F(21,'从词条跳到现象','把索引中的英文和现象配对。在浮力图看托力，在惯性图看小车停下后的物体。',[C('英文索引',['Buoyancy','Inertia']),C('查看',['液体托力','车上滑块'])],(k,j)=>[
    bg()+card(11,11,338,137)+r(2,i=>tap(0,i,chip(86,54+i*49,124,['Buoyancy','Inertia'][i],i===k)))+
    (j?b(184,93,79,16,teal)+d(202,116,9,ink)+d(246,116,9,ink)+block(221,63,42,28)+arrow(248,75,323,75,orange)+l(267,95,267,127,ink,4):
      b(178,70,154,62,sky)+block(260,55,50,43)+arrow(213,110,213,51,teal))+tabs(['液体托力','车上滑块'],j,1),
    '选中的英语词条是 '+(k?'Inertia':'Buoyancy')+'。',(j===k?'词图匹配。':'需要换一幅图。')+(k?'惯性表现为保持原来运动状态的性质。橙箭头表示运动方向。':'液体对浸入物体向上的作用是浮力。')]);
  // Lever diagrams show the initial horizontal position. Unbalanced moments identify the first turn.
  const arm=(max=6)=>b(21,77,318,12,'#cf935b',3,ochre)+r(2*max+1,j=>d(180+(j-max)*24,83,3,ivory,ochre))+
    p('M180 83L161 116H199Z',blue,ink)+d(180,83,5,ink);
  const moment=(a,z)=>Math.abs(a-z)<1e-6?'平衡':a>z?'左端下沉':'右端下沉';
  const load=(x,n,up=false,col=jade)=>arrow(x,83,x,83+(up?-1:1)*(18+n*4),col)+t(x,up?52-n*4:117+n*4,f(n)+' N',col,13);
  const torque=(x,a,z,sign)=>t(x,25,'左 '+f(a)+'  ·  右 '+f(z)+'   '+sign,ink,14);
  const leverQuestions=[
    [0,'把砝码移到平衡点','左边 2 N 挂在 6 格处，右边 3 N。水平拖右侧施力点。'],
    [1,'平衡表的最后一列','设定右边力和格数，比较两个乘积。把右边的力增至两倍，再调回平衡。'],
    [6,'秤的支点被移动了','让两侧先平衡，再向右移动支点一格，旧刻度还能照读吗？'],
    [10,'先调零，再检验','空杆原来左重，附加左力矩为 2 N·格。调零后，至少找两组不同的平衡数据。'],
    [12,'一边米，一边厘米','一格 5 厘米，左臂 0.30 米。统一单位后再找平衡点。'],
    [13,'等臂天平能告诉我们什么？','把右盘调到与左盘一样远，试着用标有重量的砝码比较两盘。'],
    [14,'省力还是费力？','把右侧当成动力，左侧为阻力。拖动右端让动力臂变长，试着重新平衡。'],
    [15,'两边都增加 1 N 呢？','起初左 2 N 在第 6 格，右 3 N 在第 4 格。两端同时加重，观察转向。'],
    [18,'算式漏了杆重吗？','重心在支点右边 2 格。切换是否考虑杆重，再调整右端力。']
  ];
  for(const [i,title,prompt] of leverQuestions){
    const a=i===13?4:i===14?3:6,left=i===13?3:i===14?4:2;
    const controls=[R('右侧位置',1,6,[6,10,15,18].includes(i)?4:3,'格'),R('右侧力',1,6,i===13?2:3,'N')];
    if(i===6)controls.push(C('支点',['原位','右移一格']));
    if(i===10)controls.push(C('空杆',['未调','调零']));
    if(i===15)controls.push(R('两端各加',0,3,0,'N'));
    if(i===18)controls.push(C('杆重',['忽略','计入 2 N']));
    L(i,title,prompt+' 图示给出初始水平位置，力均竖直。',controls,(x,n,...rest)=>{
      const k=controls.length>2?rest[0]:0,dx=i===6?k:0,plus=i===15?k:0;
      const u=(left+plus)*(a+dx)+(i===10&&!k?2:0),v=(n+plus)*(x-dx)+(i===18&&k?4:0),s=moment(u,v);
      const extra={6:'两侧力臂都要从新支点量。',10:'调零后才能单独比较两挂力的力矩。',12:'左臂 30 cm，右臂 '+(x*5)+' cm。',13:x===4?'等臂时可以直接比较两侧重力。':'先确认两臂相等，再比较盘中物体。',14:'右臂'+(x>a?'较长，平衡时省力。':x<a?'较短，平衡时费力。':'等长，平衡时用力相等。'),15:'两侧各增加的力矩为 '+a*plus+' 和 '+x*plus+' N·格。',18:k?'杆的重力额外提供 4 N·格右力矩。':'暂未计入杆重。'};
      const pivot=180+24*dx;
      return [bg()+torque(180,u,v,s)+b(21,77,318,12,'#cf935b',3,ochre)+r(13,j=>d(36+j*24,83,3,ivory,ochre))+
        p('M'+pivot+' 83l-16 33h32Z',blue,ink)+d(pivot,83,5,ink)+
        load(180-24*a,left+plus,false,blue)+load(180+24*x,n+plus,false,coral)+
        (i===18&&k?arrow(228,54,228,79,ink):'')+l(180+24*x,61,180+24*x,79,ochre)+grip(180+24*x,54,0,24)+strip(0,x,1,6),
        '初始力矩以 N·格计。左臂 '+(a+dx)+' 格，右臂 '+(x-dx)+' 格。',(extra[i]||'力矩＝力×垂直力臂。')+' 左 '+u+'、右 '+v+'，'+s+'。'+(i===10&&!k?'未调零时左侧另有 2 N·格。':'')];
    });
  }
  L(2,'先校秤，再复测','空盒在左侧，等效力矩 2 N·格。右侧每移动一格抵消 2 N·格。切换空盒和标准物，找出两次平衡位置。',[R('秤砣位置',0,6,3,'格'),C('秤盘',['空盒','加 2 N','复测 1 N'])],(x,k)=>{
    const q=[0,2,1][k],a=2+4*q;
    return [bg()+torque(180,a,x*2,moment(a,x*2))+arm()+l(84,84,84,126,blue)+b(54,124,60,19,blue)+t(84,138,'+'+q+' N',paper,13)+
      l(180+x*24,53,180+x*24,82,ink)+grip(180+x*24,51,0,24)+tabs(['空盒','加 2 N','复测 1 N'],k,1),
      '右侧第 '+x+' 格。两侧力矩以 N·格计。','空载应在第 1 格平衡。标准物加 2 N 后移至第 5 格，每 1 N 相差 2 格。复测 1 N 应在第 3 格平衡。'];
  });
  for(const [i,title,ask] of [[4,'作垂线，找真正的力臂','拖动力的方向，观察支点到虚线的垂直距离。'],[19,'延长这条作用线','沿杆方向推时，为什么相同力也转不动？'],[20,'斜拉需要多大的力？','要抵消 0.6 N·m，拉力改为斜向后需要多大？']]){
    L(i,title,ask+' 杆长 30 cm，支点在左。',[R('力与杆夹角',0,90,45,'°')],n=>{
      const u=Math.cos(rad(n)),v=Math.sin(rad(n)),x=48+180*v*v,y=121-180*u*v,h=f(.3*v,4);
      return [bg()+b(48,115,180,12,'#cf935b',3,ochre)+l(228+39*u,121+39*v,228-90*u,121-90*v,blue,1.7,'5 3')+
        l(228,121,x,y,blue,1.5,'5 3')+l(48,121,x,y,jade,4)+
        (n>3?at(x,y,p('M10 0V10H0','none',ink,1.4),1,n):'')+
        arrow(228,121,228-69*u,121-69*v,coral)+d(48,121,6,ink)+d(228,121,4,ink)+d(x,y,4,jade)+
        t(77,146,'支点',ink,13)+t(285,24,'力臂 '+f(30*v)+' cm',jade,14)+strip(0,n,0,90),
        '绿线长为垂直力臂。橙箭头示意施力方向。',n===0?'作用线穿过支点，力矩为零。再大的同向力也不能产生所需力矩。':'垂直力臂约 '+h+' m。'+(i===20?'平衡所需拉力约 '+f(.6/(.3*v))+' N。':'力臂不会大于杆长。与杆垂直时恰好等于 30 cm。')];
    });
  }
  L(5,'两只手都在支点右边','右端向下 2 N，内侧的力可以反向。改变方向，看力矩是否抵消。',[R('内侧位置',1,4,2,'格'),C('内侧 4 N',['向下','向上'])],(x,k)=>{
    const a=k?4*x:0,z=12+(k?0:4*x);
    return [bg()+arm()+load(324,2,false,coral)+load(180+24*x,4,!!k,blue)+t(82,46,k?'转向相反':'转向相同')+t(82,137,'净矩 '+Math.abs(z-a))+strip(0,x,1,4),
      '逆时针 '+a+'，顺时针 '+z+'，单位 N·格。',k?'方向相反，4×'+x+' 与 2×6 '+(x===3?'相等，能平衡。':'不等。'):'同侧同向力都使右端下沉，力矩相加。'];
  });
  L(7,'秤出的重量含不含盒子？','盒中物体和盒子在左侧第 3 格。右侧 3 N，拖动秤砣模拟已经平衡的读数。',[R('平衡格数',2,6,5,'格'),R('空盒重',1,2,2,'N')],(n,k)=>[
    bg()+arm()+l(108,85,108,126,ink)+b(65,115,86,32,teal)+t(108,137,'含盒 '+n+' N',paper)+load(180+24*n,3,false,coral)+grip(180+24*n,54,0,24)+t(103,35,'空盒 '+k+' N')+strip(0,n,2,6),
    '设每次调到平衡，盒和物体的总力矩为 '+(n*3)+' N·格。','总重为 3×'+n+'÷3＝'+n+' N。扣除同一位置的空盒后，物体重 '+(n-k)+' N。']);
  L(3,'测力表的指针进窗了吗？','负载范围 2 到 6 N，表只读 1 到 4 N。调节两臂长度，让整个测力范围落入绿色窗口。',[R('负载臂',1,4,3,'格'),R('表端臂',2,6,3,'格')],(a,z)=>{
    const lo=2*a/z,hi=6*a/z,ok=lo>=1&&hi<=4;
    return [bg()+arm()+load(180-a*24,3,false,blue)+arrow(180+z*24,83,180+z*24,112,coral)+
      t(180+24*z,131,'表端',coral)+b(48,19,72,28,mint,2)+l(24,33,336,33,ink,1)+l(24+lo*24,33,24+hi*24,33,ok?jade:coral,5)+
      r(7,j=>t(24+j*48,62,2*j,ink,12))+strip(1,z,2,6),
      '计算表读数范围 '+f(lo)+' 到 '+f(hi)+' N。刻度以 N 计。','读数＝负载×负载臂÷表端臂。'+(ok?'最小值、最大值均能读出。':lo<1?'最小读数低于 1 N。':'大负载时超过 4 N。')];
  });
  for(const [i,title] of [[8,'两帧里哪一点没动？'],[17,'从两个位置找支点']]){
    L(i,title,'浅色为原位置。改变转角，检查彩色标记的位移。再比较支架移动或杆长改变的情形。',[R('转角',-25,25,18,'°'),C('情况',['刚棒','移动支架','变长'])],(n,k)=>{
      const u=180+(k===1?28:0),arm=k===2?145:115;
      return [bg()+l(65,80,295,80,'#91b4b8',12)+r(3,j=>d(65+115*j,80,7,ivory,ink))+
        at(u,80,l(-arm,0,arm,0,teal,9)+r(3,j=>d((j-1)*arm,0,8,[orange,blue,gold][j],ink)),1,n)+
        p('M'+u+' 87l-10 20h20Z',ink)+tabs(['刚棒','移动支架','变长'],k,1),
        '两端间距从 230 变到 '+arm*2+' 图示单位。',k===1?'中点也动了，不能把该标记当固定支点。':k===2?'两端间距变化，不符合硬棒长度不变的假设。':n===0?'两帧重合。先给出不同位置再找不动点。':'两端移动且间距不变，中点未动，支持绕中点转动的模型。'];
    });
  }
  L(9,'两级杠杆如何传力？','两级的短臂都长 1 格。青色连接件把第一级短臂的力传给第二级长臂，忽略自重和损耗。',[R('一级长臂',1,4,2,'格'),R('二级长臂',1,4,3,'格')],(a,z)=>{
    const x=157+32*z;
    return [bg()+l(130-27*a,45,157,45,blue,7)+p('M130 45l-9 18h18Z',ink)+
      l(157,45,157,113,jade,5)+l(157,113,x+32,113,blue,7)+p('M'+x+' 113l-9 18h18Z',ink)+
      arrow(130-27*a,13,130-27*a,43,coral)+t(51,79,'输入 2 N')+t(193,83,2*a+' N',jade)+arrow(x+32,114,x+32,143,coral)+
      t(278,40,'输出 '+2*a*z+' N',ink,16)+strip(1,z,1,4),
      '示意两级力臂比分别为 '+a+'∶1、'+z+'∶1。','先得 2×'+a+'＝'+2*a+' N，再乘 '+z+'，末端输出 '+2*a*z+' N。放大力需要相应的输入位移。'];
  });
  L(11,'弹簧伸长，你移动哪一端？','图中弹簧拉力每多一格增加 1 N。左侧力矩为 12 N·格，调右侧作用点补偿变化。',[R('伸长',2,6,3,'格'),R('右臂',1,6,4,'格')],(n,x)=>{
    const len=23+6*n,u=180+x*24;
    return [bg()+arm()+load(36,2,false,blue)+grip(u,48,1,24)+l(u,60,u,83,ink)+r(12,j=>l(u+(j%2?9:-9),86+len*j/12,u+(j%2?-9:9),86+len*(j+1)/12,jade,2))+
      b(u-18,86+len,36,5,blue)+t(84,36,moment(12,n*x))+strip(0,n,2,6),'弹簧拉力 '+n+' N，右侧力矩 '+n*x+' N·格。','要平衡，右臂应为 12÷'+n+'＝'+f(12/n)+' 格。'+(12%n?'整数格不能精确调平。':'可拖动圆钮到相应位置。')];
  });
  L(16,'前臂模型中谁的力臂短？','只比较水平前臂的静力模型。蓝点为肘部，拉力竖直向上，手端负载 4 N，不计前臂重力。',[R('拉力臂',3,10,5,'cm')],n=>[
    bg()+l(48,19,48,112,'#eab18a',26)+l(48,112,282,112,'#f3bf94',26)+d(48,112,10,blue,ink)+d(290,110,19,gold,ochre)+
      arrow(48+8*n,108,48+8*n,40,jade,4)+arrow(290,114,290,151,coral,4)+t(239,36,'拉力 '+f(120/n)+' N',jade,16)+
      t(239,65,'手端臂 30 cm')+strip(0,n,3,10),'模型的拉力臂只有 '+n+' cm。','拉力×'+n+'＝4×30，所需拉力约 '+f(120/n)+' N。短力臂意味着要用更大力。']);
  L(21,'固定轮为什么只改方向？','改变轮半径，两根竖直绳始终与轮相切。忽略绳重和摩擦。',[R('轮半径',2,6,4,'cm'),R('向下拉力',1,5,3,'N')],(n,k)=>{
    const u=n*8;
    return [bg()+l(108,6,108,76,ink,5)+d(108,67,u,ivory,ochre,4)+l(108-u,67,108+u,67,ink,2,'3 3')+d(108,67,5,ink)+
      l(108-u,67,108-u,128,blue,2)+b(87-u,124,42,24,blue)+t(108-u,141,'3 N',paper,13)+arrow(108+u,67,108+u,128,coral)+
      info('两臂均 '+n+' cm',3*n+' 与 '+k*n,moment(3*n,k*n))+strip(0,n,2,6),
      '左右力矩以 N·cm 计。','两臂都等于半径，平衡时拉力仍是 3 N。向下拉绳可以让另一边的物体上升。'];
  });
  // Hydrostatic gauge pressure. Fixed g, negligible losses in the water jet.
  const probe=(x,y,n)=>at(x,y,d(0,0,15,ivory,ink,2)+l(-5,0,13,0,jade,4)+d(0,0,4,ink),1,n);
  for(const [i,title,ask] of [
    [0,'压力估算先取哪一端？','深度允许 2 至 8 分米，受压面积 1 至 4 平方分米。找压力范围。'],
    [2,'转动探头，示数变吗？','保持深度不变转动探头。改深度后再转一次。'],
    [4,'从一小块推到整块','一块水平板由等大方格组成。每格 1 dm²，改变格数，比较压力与压强。'],
    [6,'沿斜线还是竖直量？','拖动探头。由水平液面沿竖直方向量到探头中心，改变液体再比较。'],
    [8,'相同深度的两杯液体','水杯深 4.8 dm，另一杯可调。能让两杯底部表压相同吗？'],
    [9,'哪一组数据能作为对照？','参照条件是在水下 5 dm。换一种液体时，保持深度不变再读数。'],
    [12,'探头深度和液面差一样吗？','探头连接的是密度为水的两倍的示意压差计。改变埋深，看两管液面差。']
  ]){
    const area=i===0||i===4,angle=i===2,diff=i===12,compare=i===8||i===9;
    H(i,title,ask+' 取 g＝10 N/kg，图中均为表压。',[R('深度',2,8,5,'dm'),area?R('面积',1,4,2,'dm²'):angle?C('朝向',['右','上','左','下']):fluid()],(n,k)=>{
      const u=area||angle?1:rho(k),pressure=f(n*u),y=25+n*13;
      let art=tank(25,sky,152)+l(56,25,56,y,blue,1.7,'4 3')+t(37,(y+25)/2+4,n,blue)+
        (area?r(k,j=>b(76+j*26,y-6,25,12,orange,2,ochre)+arrow(88+j*26,y-26,88+j*26,y-7,coral,2)):
          probe(113,y,angle?-90*k:0))+grip(area?54:171,y,0,13,true);
      if(i===8)art=tank(25,sky,y+1)+l(18,y,194,y,ink,3)+grip(166,y,0,13,true)+t(89,(y+25)/2+5,n+' dm');
      const diffHeight=pressure/2,reference=i===8?4.8:5;
      const panel=diff?card(214,10,136,142)+p('M243 22V114H320V22','none',ink,16)+p('M243 22V114H320V22','none',paper,12)+
        p('M243 '+(62+diffHeight*6)+'V114H320V'+(62-diffHeight*6),'none',orange,11)+l(243,62+diffHeight*6,320,62+diffHeight*6,coral,1,'3 3')+
        l(243,62-diffHeight*6,320,62-diffHeight*6,coral,1,'3 3')+t(282,143,'差 '+f(diffHeight)+' dm',ink,13):
        info(compare?'参照 '+reference+' kPa':u+' g/cm³',pressure+' kPa',area?f(pressure*k*10)+' N':angle?'方向 '+['右','上','左','下'][k]:compare?(pressure===reference?'表压相等':pressure>reference?'高于参照':'低于参照'):n+' dm');
      return [bg()+art+panel+strip(0,n,2,8),
        '液面下 '+n+' dm，液体密度 '+u+' g/cm³。',area?'每平方分米受力 '+f(pressure*10)+' N。总压力 '+f(pressure*k*10)+' N。'+(i===0?'两量同时取最小或最大，范围为 20 至 320 N。':'同一深度各格表压相同。'):
          angle?'静止的水在同一点向各方向压强相等，本次均为 '+pressure+' kPa。':diff?'平衡时两管液面差＝'+u+'×'+n+'÷2＝'+f(diffHeight)+' dm。图中两幅刻度不同。':
          '表压＝ρgh＝'+pressure+' kPa。'+(i===9?(n===5&&k!==1?'本组只改变液体密度。':'研究液体种类时只改变密度。'):'深度取液面到测点的竖直距离。')];
    });
  }
  H(1,'水柱会落在哪里？','拖水面看侧孔射程。固定孔高 4 格，水面高度从孔口算。理想小孔模型忽略空气阻力和损失。',[R('孔上水深',1,7,3,'格')],n=>{
    const far=2*Math.sqrt(4*n),x=117+far*18;
    return [bg()+b(16,12,101,149,paper,4)+b(17,105-n*13,99,56+n*13,sky,1)+p('M16 12V161H117V111M117 99V12','none',ink,3)+
      l(18,105-n*13,114,105-n*13,blue,2)+grip(63,105-n*13,0,-13,true)+l(8,161,350,161,ink,2)+
      p('M117 105Q'+((117+x)/2)+' 105 '+x+' 161','none',blue,3)+r(12,j=>d(117+(x-117)*j/12,105+56*(j/12)**2,2.2,paper,blue))+
      d(x,161,5,coral)+t(233,32,'理想射程 '+f(far)+' 格',blue,16)+t(231,59,'竖直与水平比例不同',ink,12)+
      r(12,j=>l(117+j*18,162,117+j*18,169,ink,1)+t(117+j*18,186,j,ink,12)),
      '孔上水深 '+n+' 格，出口到地面的高度不变。','出水速度随孔上水深的平方根增大，落下时间由孔高决定。此时理论射程为 2√(4×'+n+') 格。'];
  });
  H(3,'两个底面，两种压强','直筒装水，筒底面积 1 dm²，筒重 4 N。另装轻质支脚，改变桌面接触面积。取 g＝10 N/kg。',[R('水深',1,6,3,'dm'),R('支脚面积',1,4,2,'成')],(n,k)=>{
    const a=f(k*.1),z=f((10*n+4)/(k*.001)/1000);
    return [bg()+b(36,122-15*n,140,n*15,sky,1)+p('M36 15V122H176V15','none',ink,3)+r(2,j=>b(47+j*(118-7*k),124,7*k,18,ochre,1))+
      l(17,143,193,143,ink,4)+grip(103,122-n*15,0,-15,true)+info('水底 '+n+' kPa','桌面 '+z,'单位 kPa')+strip(0,n,1,6),
      '支脚合计 '+a+' dm²。水重 '+10*n+' N。','水底表压为 ρgh。桌面承受总重 '+(10*n+4)+' N，除以支脚总面积 '+f(k*.001,3)+' m² 得 '+z+' kPa。'];
  });
  H(5,'液柱读数跟着谁变？','示意管顶视为真空。拖动液面差，比较两种液柱的等效压强。仅计算图示，不做实物操作。',[R('液面差',60,80,75,'cm'),C('液柱密度',['13.6','10.0'])],(n,k)=>{
    const u=k?10:13.6,y=127-1.29*n;
    return [bg()+b(84,11,39,129,ivory,6,ink,2)+b(89,y,29,143-y,teal,1)+b(39,127,134,23,teal,1)+
      p('M39 109V151H173V109','none',ink,2)+l(122,y,169,y,ink,1.5,'4 3')+l(123,127,169,127,ink,1.5,'4 3')+l(150,y,150,127,ink,1.5)+
      grip(150,y,0,-1.29,true)+t(61,87,n+' cm')+info('g＝10 N/kg','约 '+f(n*u/10)+' kPa','密度 '+u)+strip(0,n,60,80),
      '密度为 '+u+' g/cm³，竖直液面差 '+n+' cm。','外界气压与液柱压强平衡。ρgh＝'+u*1000+'×10×'+f(n/100)+' Pa。比较气压变化时保持液体种类不变。'];
  });
  H(7,'隔膜向哪边弯？','底部同高的两侧隔着小膜片。左边为水，右边改液体。分别调整液深，让膜片两侧在标记处等压。',[R('左深',2,8,6,'dm'),R('右深',2,8,5,'dm'),fluid()],(a,z,k)=>{
    const v=rho(k),q=f(a-z*v),offset=q*6;
    return [bg()+b(16,135-14*a,88,14*a,sky,0)+b(104,135-14*z,90,z*14,mint,0)+
      p('M16 10V144H194V10M104 10V124M104 143V144','none',ink,3)+p('M104 124Q'+(104+offset)+' 135 104 143','none',coral,3)+
      grip(58,135-14*a,0,-14,true)+grip(152,135-14*z,1,-14,true)+info('左 '+a+' kPa','右 '+f(z*v)+' kPa',q===0?'等压':q>0?'向右弯':'向左弯')+tabs(['0.8','1.0','1.2'],k,2),
      '右液密度 '+v+' g/cm³，压差取左减右。','压差 '+q+' kPa。等压时左、右密度与深度的乘积相等，右液对水的密度比＝左深÷右深。'];
  });
  H(10,'水能从底部流过去吗？','同种液体，两管顶部连通大气。先看初态，切换底阀，比较最终静止时两液面的高度。',[C('底阀',['关闭','打开']),C('右管截面',['同宽','加倍']),C('时刻',['起初','静止后'],1)],(k,n,z)=>{
    const level=(8+2*(1+n))/(2+n),a=k&&z?level:8,c=k&&z?level:2,w=40*(1+n);
    return [bg()+b(24,138-14*a,40,14*a,sky,0)+b(124,138-14*c,w,14*c,sky,0)+b(64,124,60,14,sky,0)+
      p('M24 14V138H'+(124+w)+'V14M64 14V124H124V14','none',ink,3)+b(89,k?111:120,10,19,k?jade:coral,2)+
      l(24,138-14*a,203,138-14*a,blue,1.3,'3 4')+info('左 '+a+' 格','右 '+c+' 格',k?'底部相通':'底部隔开')+tabs(['关闭','打开'],k),
      '初态为阀门尚未连通前的记录。忽略底管体积变化和毛细作用。',k?'达到静止且两管顶部气压相同，液面等高。按体积守恒，本组为 '+level+' 格。':'底部不通，各侧液面可以保持不同高度。'];
  });
  for(const [i,title] of [[11,'水坝为什么下部厚？'],[13,'同一面软壁哪一处最鼓？']]){
    H(i,title,'改变蓄水深度。水平箭头表示水对竖直侧壁的表压，长度随压强改变。取 g＝10 N/kg。',[R('水深',2,8,6,'m')],n=>{
      const y=146-15*n;
      return [bg()+b(12,y,119,15*n,sky,1)+l(12,y,131,y,blue)+l(10,147,206,147,ink,3)+
        (i===11?p('M131 14H146L199 146H131Z','#78938c',ink,2):p('M131 15V'+y+'Q131 '+(y+36)+' '+(131+n*4)+' 132L131 146','none',ink,4))+
        r(n,j=>arrow(130-7*(j+1),y+7+15*j,130,y+7+15*j,coral,2))+grip(48,y,0,-15,true)+
        info('底部表压',n*10+' kPa','液深 '+n+' m')+strip(0,n,2,8),
        '同一水层，越往下表压越大。','由 p＝ρgh，每深 1 m 表压增加 10 kPa。'+(i===11?'下部承受的水压更大。真实坝体还要考虑材料、地基等。':'侧壁下部的受力更大，鼓出量仅作方向和趋势示意。')];
    });
  }
  const cells=(count,cols,x,y,w,h)=>r(count,j=>b(x+(j%cols)*w,y+Math.floor(j/cols)*h,w-2,h-2,teal,2));
  for(const [i,title,task] of [
    [0,'换个底面，压强会变吗？','保持竖直力不变，拖动支承宽度。'],
    [1,'压力翻倍，压强也翻倍？','以 4 N 和 4 cm² 为参照，分别把力和面积变为两倍。'],
    [7,'每个小格分到多少力？','把总力分配给面积相同的小格，比较单位面积承受的力。'],
    [8,'从平方厘米换到帕斯卡','每格面积 1 cm²。先数格，再换成平方米。']
  ])P(i,title,task+' 假设接触面受力均匀。',[R('受力面积',1,8,4,'cm²'),R('压力',1,8,4,'N')],(n,k)=>{
    const z=f(k*10/n),x=104-11*n;
    return [bg()+b(10,127,192,16,'#91b7bb',2)+b(x,86,22*n,41,gold,4,ochre)+cells(n,8,x,118,22,10)+
      arrow(104,78-7*k,104,85,coral,4)+t(158,55,k+' N',coral)+grip(104+11*n,102,0,11)+
      info(n+' cm²',z+' kPa','每格 '+f(k/n)+' N')+strip(0,n,1,8),
      '接触面积 '+f(n/10000,4)+' m²。','压强＝'+k+' N÷'+f(n/10000,4)+' m²≈'+f(10000*k/n)+' Pa。'+(i===1?'是参照压强的约 '+f(k/n)+' 倍。':'这里用垂直于接触面的力。')];
  });
  for(const [i,title] of [[2,'盖子两面都受压'],[4,'吸盘为什么被压住？'],[12,'两区压差怎样合成？']]){
    P(i,title,'给定外侧压强 100 kPa。改变内侧压强与面积，比较竖直方向上的净力。忽略盖重。',[R('内侧压强',94,106,97,'kPa'),R('面积',1,5,2,'dm²')],(n,k)=>{
      const force=(100-n)*10*k,w=23+11*k;
      return [bg()+b(106-w,82,2*w,64,sky,4,blue,2)+b(95-w,74,2*w+22,12,'#e6a253',3,ink)+
        r(k,j=>arrow(106-w+(j+.5)*2*w/k,36,106-w+(j+.5)*2*w/k,71,coral,2)+arrow(106-w+(j+.5)*2*w/k,123,106-w+(j+.5)*2*w/k,88,jade,2))+
        t(106,26,'外侧 100 kPa',coral)+t(106,141,'内侧 '+n+' kPa',jade)+info('外减内 '+(100-n),'合力 '+Math.abs(force)+' N',force>0?'向内压':force<0?'向外推':'相互抵消')+
        strip(0,n,94,106),'两面箭头只标方向。受压面积 '+f(k/100)+' m²。','向内取正。净力＝压差×面积＝'+(100-n)*1000+'×'+f(k/100)+'＝'+force+' N。'+(i===12?'若分成两个等面积区域，每区贡献 '+force/2+' N。':'')];
    });
  }
  for(const [i,title,prompt] of [
    [3,'鞋底边缘的半格怎么算？','每个足印含 12 整格与 6 个边界格。切换估计方法，比较压强范围。'],
    [6,'同样的脚印要数几份？','切换单脚和双脚，比较承受相同总重时的接触面积。'],
    [9,'换上宽底鞋走过沙地','比较普通与加宽鞋底。施加相同的总压力，观察一个方格所承受的力。']
  ])P(i,title,prompt+' 每格 10 cm²，竖直总力 450 N。',[C('支撑',['单脚','双脚'],1),C('边界格',['不计','折半','全计'],1),C('鞋底',['普通','加宽'])],(k,j,q)=>{
    const base=12+6*q,n=base+3*j,area=(k+1)*10*n;
    const foot=x=>at(x,18,r(6,h=>r(3+q,w=>b((w-1-q*.5)*18-8,h*21,16,19,w===2+q?h%2?'#fce6ba':'#ffe0ad':teal,3)+
      (w===2+q&&j?b((w-1-q*.5)*18-8,h*21,8*j,19,orange,3):''))));
    return [bg()+foot(k?62:103)+(k?foot(151):'')+info('面积 '+area+' cm²','约 '+f(4500/area)+' kPa','每足 '+n+' 格')+tabs(['不计','折半','全计'],j,1),
      '每只脚有 '+base+' 整格、6 个边界格。金色表示边界。','按边界格全部计入或全部舍去，平均压强约为 '+f(450/(base+6)/(k+1))+' 至 '+f(450/base/(k+1))+' kPa。面积越大，平均压强越小。'];
  });
  P(5,'两只支脚该多宽？','总压力 600 N。每只脚长度 10 cm，地面限制为 50 kPa。调整宽度，再改左右分担比例。',[R('相同宽度',4,12,6,'cm'),C('左右分担',['各一半','左占三分之二'])],(n,k)=>{
    const loads=k?[400,200]:[300,300];
    return [bg()+b(21,63,318,19,ink)+r(2,j=>at(91+178*j,0,arrow(0,j||!k?22:9,0,60,coral)+b(-n*5,81,n*10,42,loads[j]<=50*n?teal:orange,3)+
      t(0,108,loads[j]+' N',paper,12)+t(0,146,f(loads[j]/n)+' kPa')))+strip(0,n,4,12),
      '压力较大的一侧决定最小宽度。',k?'左脚承受 400 N，至少需 80 cm²，宽度应达到 8 cm。':'每侧 300 N，至少需 60 cm²，宽度应达到 6 cm。'];
  });
  P(10,'一样的比值，不一样的单位','两辆小车路程相同、时间不同。换成同样的力分布到不同面积，比较两种分母。',[C('模型',['速度','压强']),R('乙的分母',1,6,4,'份')],(k,n)=>[
    bg()+r(2,j=>at(12,10+73*j,card(0,0,336,63)+(k?
      cells(j?n:2,6,43,17,29,29)+t(235,38,'12 N'):
      l(25,43,222,43,blue)+r((j?n:2)+1,v=>d(25+197*v/(j?n:2),43,5,teal))+t(121,25,'12 m'))+
      t(294,39,f(12/(j?n:2))+(k?' Pa':' m/s'),jade,13)))+strip(1,n,1,6),
    (k?'面积分别为 2 和 '+n+' m²。':'时间分别为 2 和 '+n+' s。')+'甲在上，乙在下。','同样是 12÷'+n+'，速度表示每秒的路程，压强表示每平方米承受的垂直力。']);
  P(11,'斜面上的压力朝哪边？','调整斜面夹角。比较重力与物体对斜面压力的方向。只画方向，不比力的大小。',[R('斜面角',0,35,20,'°'),C('显示',['压力','加上重力'],1)],(n,k)=>[
    bg()+at(155,101,b(-113,0,226,15,teal,2)+block(0,-37,64,37)+arrow(0,0,0,58,coral)+p('M0 12H12V0','none',ink,1.7),1,-n)+
    (k?at(155,101,at(0,-18,arrow(0,0,0,74,blue),1,n),1,-n):'')+t(290,42,'压力',coral)+t(290,67,k?'重力':'',blue)+strip(0,n,0,35,180),
    '橙箭头垂直接触面，指向受压的斜面。',n?'重力作用在物体上并竖直向下。压力作用在斜面上，方向随面转动。':'水平面时两者方向相同，受力物体仍然不同。']);
  return labs;
})();
