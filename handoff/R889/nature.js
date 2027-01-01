// Local, ungraded observations. Numerical examples label their assumptions.
const nature889Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,place:at,txt:t,repeat:r,tap,drag,grip,person,tree}=projectLabKit('nature889');
  const green='#69b481',rose='#ea9a8e',plum='#75598b',fog='#dae8e7',slate='#708f95',sand='#f6d997',night='#183d52',sea='#76bed5',red='#b84736';
  const add=([id,title],prompt,controls,draw)=>{
    if(labs[id])throw Error('Duplicate '+id);
    lab(id,title,'nature-889-'+id,prompt,controls,'核对观察依据',(values,show)=>draw(...values,show));
  };
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Math.max(1,Array.from(String(s)).reduce((a,q)=>a+(/[㐀-鿿]/.test(q)?1.02:.67),0))));
  const panel=(x,y,w,h,c=paper,stroke='#bdd7d1')=>b(x,y,w,h,c,10,stroke,1);
  const tag=(x,y,w,s,c=mint,fg=ink,size=14)=>b(x-w/2,y-14,w,28,c,7)+txt(x,y+5,s,w-6,fg,size);
  const tabs=(i,k,words,y=177,x=180,w=340)=>words.map((s,j)=>tap(i,j,tag(x+((j+.5)/words.length-.5)*w,y,w/words.length-5,s,j===k?gold:sky))).join('');
  const rail=(i,n,min,max,y=175,x=43,w=274)=>{
    const unit=w/(max-min),u=x+(n-min)*unit;
    return l(x,y,x+w,y,fog,6)+l(x,y,u,y,teal,5)+grip(u,y,i,unit);
  };
  const ellipse=(x,y,a,h,c,s='none',k=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+k+'"/>';
  const sin=Math.sin,cos=Math.cos,pi=Math.PI,fmt=(n,k=2)=>+n.toFixed(k);
  const line=(dots,c=ink,w=2)=>p('M'+dots.join('L'),'none',c,w);
  const arrow=(x,y,u,v,c=teal,w=3)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-10 -5L-8 0L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/pi);
  const ring=(x,y,size=11,c=ochre)=>d(x,y,size+2,'none',paper,4)+d(x,y,size,'#ffcc6025',c,2.2);
  const sun=(x,y,a=15)=>d(x,y,a+6,'#ffdb7152')+r(10,i=>at(x,y,l(0,a+4,0,a+9,gold,3),1,36*i))+d(x,y,a,gold,ochre);
  const leaf=(x,y,a=0,k=1,c=green)=>at(x,y,p('M-22 4Q-9-20 23-6Q10 17-22 4Z',c,jade,1.5)+p('M-26 6L15-4M-7 1L-11-6M2-1L9 5','none',jade,1.4),k,a);
  const sprout=(x,y,k=1,c=green)=>at(x,y,p('M0 0Q-4-21 1-45','none',jade,3)+leaf(-12,-27,205,.61,c)+leaf(12,-44,-21,.61,c),k);
  const pot=(x,y,k=1)=>at(x,y,p('M-24 0H24L18 22H-18Z','#d8845c',ochre)+ellipse(0,0,25,6,'#825d49',orange,2),k);
  const bulb=(x,y,lit)=>at(x,y,(lit?sun(0,-4,16):'')+d(0,-4,13,lit?gold:paper,ink,2)+line([[-6,-6],[0,0],[6,-6]],ink,2)+b(-7,8,14,9,ink,2)+l(-5,12,5,12,paper));
  const wheel=(x,y,a=0,z=1,c=teal)=>at(x,y,d(0,0,20,mint,ink,1.5)+r(8,i=>at(0,0,p('M-2 1Q-7-14 3-19L7-15L1 0Z',c),1,i*45))+d(0,0,5,gold,ink),z,a);
  const turbine=(x,y,a=0)=>p('M'+x+' '+y+'l-4 31h8Z',slate,ink)+r(3,i=>at(x,y,p('M-2 0L-4-14L1-29L3-9L1 0Z',paper,blue,1.6),1,a+i*120))+d(x,y,4,gold,ink);
  const battery=(x,y,k=3)=>at(x,y,b(-22,-13,41,26,ivory,4,ink,2)+b(19,-6,5,12,ink,1)+r(k,i=>b(-18+i*9,-9,7,18,teal,1))+l(-15,20,-5,20,ink)+l(9,20,17,20,red)+l(13,16,13,24,red));
  const speaker=(x,y,on)=>at(x,y,p('M-23-7H-14L2-21V21L-14 7H-23Z',slate,ink,2)+(on?r(3,j=>p('M'+(8+6*j)+' '+(-8-5*j)+'q'+(7+2*j)+' '+(8+5*j)+' 0 '+(16+10*j),'none',teal,2.4)):''));
  const cloud=(x,y,k=1)=>at(x,y,p('M-23 10A11 11 0 0 1-17-11A16 16 0 0 1 14-10A11 11 0 1 1 19 10Z',paper,slate,2),k);
  const wave=(x,y,w,cycles,amp,phase=0,c=blue,flavor=0)=>line(Array.from({length:101},(_,i)=>{
    const a=i*cycles*pi/50+phase;return [x+w*i/100,y-amp*(sin(a)+flavor*sin(3*a))];
  }),c,2.3);
  const car=(x,y,c=teal)=>at(x,y,p('M-21 4V-6L-12-8L-7-17H9L16-8L22-5V4Z',c,ink,1.5)+p('M-9-8L-5-14H7L12-8Z',paper)+r(2,i=>d(-12+i*25,4,5,ink)+d(-12+i*25,4,2,paper)));
  // Energy paths. A single balance applies to the chosen boundary, never
  // to every device in series. The dial is a hypothetical share, not a rating.
  const circuitSymbol=(name,a=0)=>{
    switch(name){
      case '阳光':return sun(0,0,19);
      case '光伏板':return sun(15,-17,8)+p('M-26 12L-15-11H24L15 12Z',blue,ink,2)+r(3,i=>l(-5+10*i,-10,-15+10*i,11,paper,1))+l(-20,1,19,1,paper,1)+l(0,13,0,22,ink,4)+l(-13,23,13,23);
      case '集热器':case '热水':case '电饭锅':case '锅炉':return b(-20,-4,40,24,sand,6,ink,2)+b(-23,-6,46,6,ink,3)+r(3,i=>at(-13+13*i,-11,p('M0 0Q5-5 0-9T0-17','none',orange,2.6)));
      case '聚光塔':return l(0,-23,0,23,slate,8)+b(-9,-25,18,10,orange,2)+r(2,i=>l(38*i-19,14,0,-21,gold,2)+at(38*i-19,14,b(-11,-4,22,8,blue,1),1,i?-25:25));
      case '光':case '灯':return bulb(0,0,true);
      case '风':return r(3,j=>at(0,j*13-12,p('M-26 0H12Q25 0 20-8T10-6','none',blue,2.7)));
      case '叶轮':case '风机':return turbine(0,-3,a);
      case '水流':return p('M-27-20H-5Q1-19 5-2T27 9V22H-27Z',sea)+r(3,i=>p('M-24 '+(-14+i*6)+'Q-8 '+(-16+i*6)+' -3 '+(2+i*5)+'T20 '+(12+i*4),'none',paper,1.5));
      case '水轮':case '汽轮机':case '轮轴':case '叶片':case '电扇':return wheel(0,0,a,1.2,name==='汽轮机'?orange:teal);
      case '柴油机':case '热机':case '蒸汽机':return b(-26,-19,23,38,sky,2,ink,2)+b(-24,-12,19,15,orange,1)+l(-11,1,14,5,ink,5)+wheel(13,5,a,.77);
      case '蒸汽':return cloud(0,-6,.9)+r(3,i=>arrow(-13+i*13,24,-13+i*13,5,sea));
      case '燃料':case '煤':return r(4,i=>at((i%2)*23-13,Math.floor(i/2)*20-11,p('M-8-7L3-10L12-2L9 7L-9 9L-12 1Z',ink,slate)));
      case '谷物':return r(11,i=>at(-20+i%4*14,-19+Math.floor(i/4)*16,ellipse(0,0,5,9,gold,ochre),1,42));
      case '绿色植物':case '叶绿体':case '古代植物':return sprout(0,25,1.08);
      case '有机物':return r(6,i=>d(15*cos(i*pi/3),15*sin(i*pi/3),8,i%2?green:jade,paper,1));
      case '内能':return r(6,i=>at(-16+i%3*16,Math.floor(i/3)*18-9,d(0,0,6,orange)+l(-4,3,-10,6,red)));
      case '化学能':case '储能电池':case '电池':return battery(0,0,Math.max(1,Math.round(a/25)));
      case '电线':return r(2,i=>l(-23,12*i-6,22,12*i-6,orange,4)+b(-15,12*i-10,30,8,slate,2));
      case '电站':case '电网':return p('M-17 25L0-26L17 25M-13-4H13M-20 7H20M-9 5L11 21M9 5L-11 21','none',ink,2.5)+l(-25,-6,-12,-5,blue)+l(11,-5,25,-6,blue);
      case '车轮':case '车辆':return at(0,4,car(0,0),1.25);
      case '音箱':case '声音':return speaker(0,0,true);
      case '转动':case '机械能':return wheel(0,0,a,1);
      case '起重机':return line([[-18,25],[-18,-23],[16,-23],[16,-5]],ink,3)+b(4,-5,24,21,sand,2,ochre);
      case '传送带':return b(-28,3,56,14,slate,7)+r(4,i=>d(-20+13*i,10,4,ivory))+b(-15,-21,30,24,sand,1,ochre);
      case '电动机':case '发电机':return l(-26,0,26,0,ink,6)+b(-21,-20,42,40,sky,8,blue,2)+d(0,0,14,paper,blue,1.5)+t(0,6,name==='电动机'?'M':'G',blue,18);
      case '手柄':return l(-20,7,-1,7,slate,6)+l(-1,7,12,-15,slate,6)+d(12,-15,7,orange,ink);
      case '转轴':return b(-25,-5,50,10,slate,2)+ellipse(0,0,10,23,sky,blue,2)+ellipse(0,0,5,12,slate);
      default:return p('M7-27L-18 4H-2L-8 26L18-6H2Z',gold,ochre,1.7);
    }
  };
  function energy(info,options,why,ratio=80,input=100){
    const paths=options.split('|').map(s=>s.split('/')),choices=paths.map(q=>q[0]);
    add(info,'选一条路线，再点图中装置追踪能量方向。拖黄点核算目标份额。总量、份额为示例，不能当作设备实测值。',[
      C('路线',choices),C('观察位置',['起点','转换','去向'],1),R('目标比例',10,95,ratio,'%',5)
    ],(v,k,h)=>{
      const [name,A,B,D,out,conclusion]=paths[v],n=[A,B,D],q=input*h/100;
      return [r(3,i=>{
        const x=65+i*115;
        return tap(1,i,panel(x-45,8,90,98,k===i?ivory:paper,k===i?ochre:fog)+at(x,48,circuitSymbol(n[i],h),.89)+txt(x,95,n[i],84))+
          (i?arrow(x-66,56,x-49,56,i<=k?jade:slate):'');
      })+tag(180,126,332,out+' '+q+' 份  ·  其他去向 '+(input-q)+' 份',mint)+
      b(30,150,300,12,'#efd0b8',4)+b(30,150,3*h,12,teal,4)+grip(30+3*h,156,2,3)+tabs(0,v,choices,183),
      name+'：'+A+' → '+B+' → '+D+'。'+['追溯输入来源。','观察转换环节。','辨认目标输出。'][k]+conclusion,
      why+' 模型边界内输入 '+input+' 份，目标占 '+h+'%，即 '+q+' 份。其余可能转给环境或其他对象。'];
    });
  }
  const solar='光伏/阳光/光伏板/电网/电能/光伏组件向外输送电能。|集热/阳光/集热器/热水/内能/水吸热升温。';
  const storage='充电/电网/储能电池/化学能/储存/电池此时接收电能。|放电/储能电池/电线/灯/灯收到/电池是电源。';
  const generator='发电/转轴/发电机/电网/电能/转轴带动发电机。|驱动/电网/电动机/轮轴/机械能/电能用于带动转轴。';
  const wind='风场/风/叶轮/发电机/轴送入/流动空气先推动叶轮。|用电端/发电机/电网/灯/灯收到/电网把电能送往用电端。';
  const vehicle='电池车/电池/电动机/车辆/机械能/电池向电机供电。|电网列车/电网/电动机/车辆/机械能/车轮仍由电机带动。';
  const steam='水电/水流/水轮/发电机/轴送入/水流使水轮旋转。|蒸汽动力/蒸汽/汽轮机/发电机/轴送入/蒸汽使汽轮机转动。|发电机/转轴/发电机/电网/电能/机械能输入发电机。';
  const photo='光合/阳光/绿色植物/有机物/化学能/有机物储存化学能。';
  const house='送风/电网/电扇/风/空气动能/主要目标是推动空气。|煮饭/电网/电饭锅/热水/内能/主要目标是加热。';
  energy(['physics.compare-energy-pathways-in-a-model-water-turbine-or-generator','用水轮模型追踪机械能经过转动转给其他装置'],'水轮/水流/水轮/转轴/轴获得/水也可能继续向下游流动。|下游/转轴/发电机/灯/灯收到/还要考虑其他去向。','水轮转动说明机械能发生传递，不能把灯收到的能量等同于水的全部机械能。');
  energy(['physics.distinguish-photovoltaic-output-and-solar-thermal-output-by-energy-path','从输出形式区分太阳能发电和太阳能供热'],solar+'|储能/光伏板/储能电池/灯/灯收到/分时储存可延后照明。','夜间输出需看此前是否储存过能量。');
  energy(['physics.classify-a-reversible-device-as-a-source-or-load-in-the-current-energy-path','跟踪当前能量流向，区分同一装置充电和供电的角色'],storage+'|手摇供电/手柄/发电机/灯/灯收到/此时发电机是电源。','同一储能装置在充、放电时分别吸收和输出电能，按当时的能流判断。');
  energy(['physics.compare-vehicle-energy-paths-by-their-final-converter','按最后的能量转换部件区分车辆驱动路径'],vehicle+'|燃油车/燃料/柴油机/车辆/机械能/燃料的化学能经热机转为部分机械能。','从车轮沿箭头向前找，先看直接驱动装置。');
  energy(['physics.distinguish-generator-and-motor-records-by-causal-order','由输入与输出的先后关系辨认电动机和发电机'],generator,'发电机和电动机的输入、输出方向相反。');
  energy(['physics.sk8u-wind-energy','从风电场照片说出能量传递的起点'],wind,'风的动能来自空气运动。风况合适是发电条件之一。');
  energy(['physics.sk8u-solar-energy','比较热水器和电池板转化光能的去向'],solar,'光伏以电能为目标，太阳能热水器以水的内能增加为目标。');
  energy(['physics.suke9-upper-engine-use','区分热机的应用场景与能量转换'],'农机/燃料/热机/车轮/机械能/热机把一部分内能转化为机械能。|吊运/蒸汽/蒸汽机/起重机/机械能/货物升高时重力势能增加。','对照题例，100 份输入有 30 份机械输出时，机械能占 30%。',30);
  energy(['physics.suke9-upper-appliance-table','按功能标注用电器的主要能量输出'],'播报/电池/音箱/声音/声能/音箱主要产生声音。|照明/电网/灯/光/光能/照明是用途。','电源类型和用电目的分栏记录。',20);
  energy(['physics.suke9-upper-storage-charge','比较蓄电池充电和放电时的能量去向'],storage,'充电时，若输入 100 J 且另有 15 J 转成内能，则储存的化学能增加 85 J。',85);
  energy(['physics.suke9-lower-load','分清用电器的主要功能和伴随发热'],house,'电扇也会发热，比较的是主要用途。对送风来说，电机发热属于目标外的去向。');
  energy(['physics.suke9-lower-bridge','从水电景观找出电与磁研究的实际用途'],'水轮发电/水轮/发电机/电网/电能/机械能转为电能。|列车牵引/电网/电动机/车辆/机械能/电机牵引列车。','只观察列车用电不能推断附近水电站就是电源。');
  energy(['physics.suke9-lower-transport','区分电力交通工具的驱动方式和供电来源'],vehicle,'电源形式可以不同。加速时若质量不变，车辆的动能增加。');
  energy(['physics.suke9-lower-plants','分辨水轮与汽轮发电机的共同能量环节'],steam,'两种轮机都通过转轴传递机械能。选发电机，输入 1000 份时 800 份输出对应 80%。',80,1000);
  energy(['physics.suke9-lower-field-map','用能量流向整理电磁应用概念图'],generator,'电动机利用通电导体在磁场中的受力，发电机可利用电磁感应。');
  energy(['physics.suke9-lower-offshore','看海上风电照片追踪叶轮的动力'],wind,'海上风机由风驱动，面向用电端时应标注电能传递。');
  energy(['physics.suke9-lower-grid','在民用发电框图中辨认发电机输出'],steam,'民用发电框图中，汽轮机输出机械能。发电机的功能相同不能证明发电量相同。');
  energy(['physics.suke9-lower-sunlight','从身边的光和热判断太阳能的去向'],'晒场/阳光/谷物/内能/内能增加/谷物吸收辐射升温。|'+photo,'同是太阳辐射，去向可以不同。');
  energy(['physics.suke9-lower-panels','从发电设施图辨认光伏和光热路线'],'光热发电/阳光/聚光塔/汽轮机/轴获得/聚光加热后可由蒸汽推动汽轮机，再带动发电机。|光伏发电/阳光/光伏板/电网/电能/组件直接输出电能。','要算一段时间的发电量还需功率和时间信息。');
  energy(['physics.suke9-lower-rays','补全太阳辐射三条转化路径的终点'],solar+'|'+photo,'光电、光热、光化学按所得能量形式分类。');
  energy(['physics.jiaoke8-upper-technology','从蒸汽机带动机械辨认能量用途'],'提升/蒸汽/蒸汽机/起重机/机械能/货物被提起。|输送/蒸汽/蒸汽机/传送带/机械能/传送带带货物前进。','比较用途时追踪蒸汽的内能如何部分转化为对外做功。');
  energy(['physics.jiaoke8-upper-energy','从生活中辨认能量转化的结果'],'风扇/电网/电动机/叶片/机械能/扇叶转动。|照明/电网/灯/光/光能/灯还会发热。','输出可能同时包括运动、热或光等多种形式。');
  energy(['physics.jiaoke8-upper-chain','沿能量来源图追溯太阳的作用'],'煤的来源/阳光/古代植物/煤/化学能/部分有机物经漫长地质过程形成煤。|供电/煤/电站/电网/电能/燃料经热机、发电机等环节供电。|光伏/阳光/光伏板/电网/电能/光伏直接利用阳光。','沿箭头反查，不能把所有能源都归为太阳辐射。',30);
  add(['physics.suke9-lower-power-route','分开核对输电工程的送出量与接收量'],'同一时段，点两端电表。拖黄点改变接收量，对照送出量。',[C('观察端',['甲地送出','乙地接收']),R('接收量',475,500,486,'万千瓦时')],(v,n)=>{
    const q=500-n;
    return [r(2,i=>tap(0,i,panel(10+i*196,10,144,126,i===v?ivory:paper)+at(82+i*196,52,circuitSymbol(i?'电网':'电站'))+
      t(82+i*196,99,i?'乙 · 需求地':'甲 · 富余地')+t(82+i*196,124,i?n:500,jade,18)))+arrow(161,67,198,67)+
      tag(180,149,155,'差 '+q+' 万千瓦时',sand)+rail(1,n,475,500,180),
      (v?'接收端 '+n:'送出端 500')+' 万千瓦时。差额占送出量的 '+fmt(q/5)+'%。','送出与接收量均为电能。相同时段 500 − '+n+' = '+q+' 万千瓦时，不能当作功率差。'];
  });
  add(['physics.separate-photosynthesis-energy-arrows-from-material-arrows','给光合作用的能量和物质分别标箭头'],'点阳光、水和二氧化碳，跟踪通向叶片的箭头。切换右侧记录。',[C('输入',['光','二氧化碳','水']),C('追踪',['能量','物质'])],(k,j)=>{
    const a=[0,1,1][k];
    return [sprout(178,151,1.8)+r(3,i=>tap(0,i,panel(10,7+i*51,86,44,i===k?ivory:paper)+
      (i?t(53,34+i*51,i===1?'CO₂':'H₂O',blue,19):sun(53,29,10)))+arrow(98,28+i*51,152,65+i*35,i===k?(a?blue:ochre):fog))+
      arrow(202,63,254,39,j?blue:ochre)+tap(1,1-j,panel(257,11,94,110)+at(304,47,circuitSymbol('有机物'),.85)+t(304,100,j?'有机物':'化学能'))+tabs(0,k,['阳光','二氧化碳','水']),
      (a?'蓝箭头为参与反应的物质。':'金箭头为输入能量。')+(j?'物质记录还包括释放的氧气。':'一部分光能储存在有机物里。'),'二氧化碳和水提供物质，阳光提供能量。不要把光写成有机物的组成元素。'];
  });
  // Equal time marks, with two halves of a journey having different speeds.
  function race(info,D,T){
    add(info,'拖动半程时间点对应的位置，或点图切换两个半段。每半段各自匀速只是示例假设。',[R('前半时段路程占比',20,80,30,'%',10),C('区段',['前半时段','后半时段'])],(h,j)=>{
      const x=30+h*3,s=fmt(D*h/100),u=fmt(2*s/T),v=fmt(2*(D-s)/T);
      return [txt(180,22,D+' m · '+T+' s　全程平均 '+fmt(D/T)+' m/s',320)+l(30,83,330,83,slate,4)+
        r(7,i=>d(i<3?30+h*i:x+(100-h)*(i-3),83,4,ink,paper))+car(x,73)+grip(x,42,0,3)+
        r(2,i=>tap(1,i,panel(12+171*i,99,165,60,i===j?ivory:paper)+t(94+171*i,118,(i?'后':'前')+T/2+' s · '+(i?fmt(D-s):s)+' m')+
          b(25+i*171,130,135*(i?100-h:h)/80,18,i===j?teal:sea,3)))+
          txt(180,184,'该段平均 '+(j?v:u)+' m/s · 每两点间隔 '+T/6+' s',323),
        '前段 '+u+' m/s，后段 '+v+' m/s。'+(u===v?'本例两段一样快。':'相邻两点的时间间隔相同，点距改变。'),
        D+' ÷ '+T+' = '+fmt(D/T)+' m/s。改变分段位置不改变全程平均。只有全程记录不能确定终点瞬时速度。'];
    });
  }
  race(['physics.distinguish-a-segment-average-speed-from-a-speed-at-one-moment','区分一整段的平均速度与终点时刻的速度'],60,12);
  race(['physics.jiaoke8-upper-average','用全程数据求变速运动的平均速度'],2.4,3);
  function testLoop(info,mode){
    const bypass=mode===0,opts=bypass?['断开','通路','旁路']:['金属片','塑料片','已知导体'];
    add(info,'仅为带限流保护的虚拟电路。点中间选择'+(bypass?'通路形式':'检验片')+'，点右上触点检查接触状态。',[C(bypass?'路线':'检验片',opts,bypass?0:1),C('触点',['接触','分离'],mode===2?1:0)],(i,q)=>{
      const lead=bypass?i>0:i!==1,current=lead&&!q,lit=current&&(!bypass||i!==2),c=current?jade:slate;
      return [line([[137,39],[34,39],[34,129],[311,129],[311,39],[245,39]],c,4)+l(176,39,196,39,c,4)+
        b(74,29,39,20,ivory,2,ink,2)+txt(94,44,'限流',35,ochre,12)+l(143,17,143,61,ink,4)+l(166,27,166,51,ink,4)+l(137,39,143,39,c,4)+l(166,39,176,39,c,4)+
        tap(1,1-q,b(186,7,80,65,'transparent')+l(196,39,244,q?13:39,ink,4)+d(196,39,5,orange)+d(245,39,5,orange))+
        bulb(230,130,lit)+tap(0,(i+1)%3,b(53,106,112,46,paper,7,c,2)+txt(109,135,opts[i],103,lead?jade:coral,16))+
        (bypass&&i===2?line([[179,129],[179,81],[278,81],[278,129]],teal,5)+t(228,72,'绕过灯',jade):tag(109,82,104,lit?'灯亮':'灯不亮',lit?gold:fog))+
        tabs(0,i,opts),opts[i]+' · '+(q?'触点分离，回路中断。':current?(lit?'有电流经过灯。':'电流绕过灯，理想导线使灯两端等电势。'):'无连续导电路径。'),
        bypass?'断路时电流无通路。旁路时主回路仍接通，但灯被绕过。图中限流元件始终在主回路中。':'灯不亮还可能是接触问题。先查已知导体对照是否正常，再解释检验片的结果。'];
    });
  }
  testLoop(['physics.trace-an-open-path-and-an-unwanted-bypass-in-a-low-voltage-circuit','沿电源两端逐段区分断路和旁路短接'],0);
  testLoop(['science.conductivity-circuit-same-conditions','用检验电路可靠地区分常见导体和绝缘体'],1);
  testLoop(['science.r835.011','导体检测中的接触问题'],2);
  function pairTest(info,m){
    const data=m?[[80,.4,15],[120,.4,21],[120,.6,26]]:[['毛毡',5,2.5],['木板',5,1.5],['毛毡',8,4]];
    add(info,'每次点选一个比较对象，再点图中两张记录核对'+(m?'线圈和电流。枚数只表示本组模拟结果。':'表面和压力。物块匀速直线运动。'),[C('和甲比较',['乙','丙']),C('看记录',['基准','比较组'])],(j,k)=>{
      const q=j+1;
      return [r(2,i=>{
        const [u,v,z]=data[i?q:0],x=91+i*178;
        return tap(1,i,panel(x-80,7,160,144,k===i?ivory:paper)+t(x,29,(i?['乙','丙'][j]:'甲')+' · '+u+(m?' 匝':''))+
          (m?b(x-55,42,110,22,slate)+r(u/10,h=>ellipse(x-44+88*h/(u/10-1),53,4,14,'none',orange,2.7))+
            r(z,h=>b(x-47+h%9*11,78+10*Math.floor(h/9),8,6,blue,2)):
            b(x-65,99,130,13,u==='木板'?sand:slate,1)+r(u==='木板'?0:20,h=>d(x-61+h*6,98,2,slate))+
            b(x-48,63,50,35,'#d9b989',4,ochre)+arrow(x-23,37,x-23,37+v*6,blue)+arrow(x+4,79,x+4+z*15,79,red))+
          txt(x,136,m?v+' A · '+z+' 枚':v+' N 压力 · '+z+' N 拉力',151,ink,14));
      })+tabs(0,j,['比较甲乙','比较甲丙']),
      (k?'比较组':'甲组')+'读数 '+data[k?q:0][2]+(m?' 枚。':' N。')+(m?(j?'电流和匝数都不同。':'电流相同，匝数增加。'):j?'同表面，压力不同。':'同压力，表面不同。'),
      m?'乙比甲多 6 枚，增加 40%。丙比甲多 11 枚，但不能只归因于匝数。':'水平方向合力为零，可用拉力大小表示滑动摩擦力。改变一个量时要控制其他条件。'];
    });
  }
  pairTest(['physics.suke9-lower-coil-claims','在电磁铁比较表中检查是否控制了电流'],true);
  pairTest(['physics.isolate-contact-material-and-normal-load-in-friction-trials','分别控制接触材料与压力，设计摩擦对照'],false);
  add(['physics.jiaoke8-upper-travel-time','从真空光速估算传播时间与介质差别'],'拖动时间，对照同一时间内光走过的距离。水、玻璃速度取示例近似值。',[R('经过时间',1,5,3,'秒'),C('比较对象',['真空','水','玻璃'])],(q,k)=>[
    r(3,i=>tap(1,i,panel(8,8+i*49,344,44,i===k?ivory:paper)+t(39,36+i*49,['真空','水','玻璃'][i])+
      l(75,31+i*49,75+[30,22.5,20][i]*q,31+i*49,[ochre,blue,jade][i],6)+txt(292,36+i*49,[30,22.5,20][i]*q+' 万千米',103)))+rail(0,q,1,5),
    '光在'+['真空','水','玻璃'][k]+'中约走 '+[30,22.5,20][k]*q+' 万千米。','真空中 90 万千米约需 3 秒。若水中速度为其 3/4，同一时间里真空走 120 m，水中走 90 m。']);
  add(['physics.separate-the-audio-frequency-from-the-radio-carrier-frequency','区分广播中的声调频率和电磁载波频率'],'点记录切换一对数据。两条波形采用不同时间窗，不能按屏幕间距直接比较。',[C('记录',['广播甲','广播乙']),C('查栏',['声音','载波'])],(q,k)=>{
    const f=[440,500][q],u=[1008,1200][q];
    return [r(2,i=>tap(1,i,panel(10,9+i*74,340,66,k===i?ivory:paper)+txt(74,36+i*74,i?u+' kHz':f+' Hz',111)+
      txt(74,56+i*74,i?'载波 · 6 μs':'声音 · 8 ms',113,blue,13)+wave(139,42+i*74,195,i?u*.006:f*.008,20,0,i?teal:blue)))+tabs(0,q,['甲记录','乙记录']),
      k?'电磁波载频 '+u*1000+' Hz，真空波长约 '+fmt(300000/u)+' m。':'声音频率 '+f+' Hz。它和无线电载频有不同用途。',
      '1 kHz = 1000 Hz。载波波长用真空光速除以载频。声音频率不用于这个除法。'];
  });
  // Silent time and position diagrams, not acoustic recordings.
  function source(info,kind,caption,alt=0){
    const names=['鼓面','琴弦','空气柱','钟体'],hist=alt===1;
    add(info,'选发声部位，拖动时标对照发声前后。无声示意，振幅夸大。'+(hist?'器物图只反映外形，时序是另配的模拟记录。':''),[C('部位',names,kind),R('记录时刻',0,8,3,'格')],(j,q)=>{
      const sound=q>0&&q<6,a=sound?sin(pi*q/2):0,u=12*a;
      const obj=[
        p('M45 71V121Q119 142 193 121V71Z',rose,ink,2)+ellipse(119,71,74,17,ivory,ink,2)+p('M45 71Q119 '+(71+u*2)+' 193 71','none',red,3),
        b(18,63,202,45,'#d39b6f',12,ochre)+r(2,i=>b(36+158*i,52,6,66,ink,2))+p('M38 76Q118 '+(76+u*2)+' 196 76','none',ivory,3)+l(38,92,196,92,ivory,2),
        b(19,62,202,38,sand,8,ochre,2)+b(23,75,194,18,sky,3)+r(6,i=>d(53+i*27,69,4,ink))+r(18,i=>d(30+i*10+4*a*sin(i*pi/17),84,2.8,blue)),
        l(120,32,120,52,slate,6)+p('M65 121Q77 106 81 76Q83 48 119 48T157 76Q161 106 173 121Z','#caa564',ochre,2)+ellipse(119,121,54+3*a,9,ink)+l(119,64,119+u,115,orange,4)
      ][j];
      return [panel(9,9,222,144)+txt(120,29,names[j]+' · '+(sound?'发声期间':'静止期'),202)+tap(0,(j+1)%4,obj)+
        d([119,119,120,172][j]+(j===3?a*3:0),[71+u,76+u,84,118][j],5,gold,ink)+
        panel(237,9,114,144,ivory)+txt(294,31,'甲 · 振动',105)+wave(247,62,94,2.5,sound?15:0,q,red)+
        txt(294,100,alt===2?'乙 · 持续抖动':'乙 · 支架',104)+wave(247,126,94,2,alt===2?10:0,q,jade)+
        b(75,167,166,17,mint,4)+rail(1,q,0,8),
        '第 '+q+' 格 · '+names[j]+(sound?'在振动。':'未发声。')+(alt===2?'乙始终抖动，不能仅凭它认定声源。':'图中甲是局部振动记录。'),
        caption+' 第 1 到 5 格是发声时段。单帧刚好经过静止位置时，要看邻近时刻才能判断振动。'];
    });
  }
  source(['physics.eight-upper-sound-separate-an-instrument-photo-from-evidence-of-its-vibration','用照片辨认乐器，另选记录核对具体的发声证据'],3,'照片能说明外形，另核对同一钟体的往复运动和发声时刻。复制品读数不替代原件。',1);
  source(['physics.eight-upper-sound-test-a-vibration-claim-with-start-stop-paired-observations','把发声与停声两段记录配对来判断谁在振动'],0,'甲的振动与发声和停声同步，比持续抖动的乙更能支持本次声源判断。',2);
  source(['physics.eight-upper-sound-deduce-the-vibrating-part-of-a-musical-instrument-from-an-observation-card','按实际振动部分区分打击、弦和管乐的发声'],1,'打击鼓面、拉弦、吹管要找实际振动的部分。同类管在相同条件下有效空气柱较短，基频通常较高。');
  source(['physics.sk8u-bone-flute','把骨笛的历史资料与发声原理分栏'],2,'骨笛孔位是器物形态证据。发声与空气柱振动有关。年代需要另查考古记录。',1);
  source(['physics.sk8u-erhu-report','按振动对象介绍二胡与打击乐器'],1,'二胡以弦振动发声，鼓以鼓面振动发声。');
  source(['physics.jiaoke8-upper-relic','把古乐器的年代和声学证据分开归档'],3,'年代与纹饰资料可用于辨认古乐器，还需同一对象的时序证据核实声源。',1);
  source(['physics.jiaoke8-upper-families','按振动部位整理中国乐器图卡'],2,'按主要发声部位归档。二胡和古筝属弦振动，鼓是膜振动，笛管中空气柱振动。');
  source(['science.r835.024','弦、鼓面和空气柱的振动'],0,'每次对准被标出的部分，比较发声体是固体还是管中空气。');
  function hearing(info,k,answer){
    const names=['产生','传播','特性','利用'];
    add(info,'沿声源到接收端点选环节。切换传播区，观察是否还能收到信号。',[C('位置',names,k),C('传播区',['空气','水','真空'])],(j,n)=>{
      const ok=n!==2;
      return [panel(9,8,342,145,n===1?sky:paper)+r(4,i=>tap(0,i,tag(51+86*i,30,79,names[i],i===j?gold:fog)))+
        speaker(49,90,true)+(ok?r(7,i=>r(4,k=>d(98+13*i+3*sin(i*2),64+k*18,n===1?4:2.5,n?blue:teal))):t(135,94,'真空',slate))+
        wave(194,90,71,3,ok?22:0,0,blue)+b(282,60,53,61,night)+t(308,94,ok?'收到':'无',ok?gold:paper)+
        txt(180,143,['振动产生声音','相邻介质依次振动','频率、振幅与波形','由接收记录提取信息'][j],292)+tabs(1,n,['空气','水','真空']),
        ok?'声源振动，介质可传递声音。':'声源仍可振动，但真空中的接收端收不到经该区传播的声音。',answer+' 示意中不比较不同介质的实际声速或衰减。'];
    });
  }
  hearing(['physics.sk8u-sound-tree','从声现象结构图找产生与传播的分支'],0,'产生看声源，传播看声源和接收端之间的介质。');
  hearing(['physics.jiaoke8-upper-propagate','区分发出声音和传递振动的部分'],1,'振动源可以是琴弦，也可以是扬声器的膜。邻近空气传递振动。');
  hearing(['physics.sound-concept-map','把声音的产生传播特性和利用放进对应栏目'],3,'水中传声属于传播，听出是谁属于音色的应用。');
  hearing(['physics.jiaoke8-upper-branches','沿声音知识图分清产生、传播与特性'],2,'音调与频率有关，响度还受距离等因素影响，音色与波形特点有关。');
  function trace(info,k,indexed=false){
    const names=['音调 · pitch','音色 · timbre'];
    add(info,'点索引行，再切对照记录。两图的时间刻度相同。'+(indexed?'页码来自本题教科版索引。':''),[C('词条',names,k),C('第二组',['与甲同频','频率减半'])],(j,q)=>[
      r(2,i=>tap(0,i,tag(180,24+i*34,317,names[i]+(indexed?'　印刷第 '+(i?47:44)+' 页':''),i===j?gold:sky)))+
      r(2,i=>tap(1,i?+!q:0,b(17,79+i*40,326,37,paper)+txt(69,103+i*40,i&&q?'乙 220 Hz':(i?'乙':'甲')+' 440 Hz',93)+wave(121,97+i*40,213,i&&q?2:4,13,0,i?jade:blue,i&&j?.38:0)))+
      tabs(1,q,['同频','乙频率减半']),
      names[j]+'。'+(q?'甲在相同时间内完成的振动次数是乙的两倍。':j?'基频相同，一个周期内的形状仍有差别。':'甲乙振动频率相同。'),
      '音调对应 pitch，频率越高通常音调越高。音色对应 timbre，可在基频相同、响度相近时由波形特征比较。']);
  }
  trace(['physics.sk8u-index-sound','从索引续表区分音调与音色的英文对应'],1);
  trace(['physics.jiaoke8-upper-index','借词条页码区别音调与音色的首次出现位置'],0,true);
  function speech(info,j){
    add(info,'两人都读“明天见”。点人物换波形，再切换记录结果。人物和波形均为虚构示意。',[C('来源',['甲','乙']),C('输出',['原始波形','转写内容','比对声源'],j)],(i,k)=>[
      r(2,h=>tap(0,h,panel(12,12+h*72,90,63,i===h?ivory:paper)+person(38,64+h*72,h?blue:jade)+t(73,49+h*72,h?'乙':'甲')))+
      arrow(103,43+72*i,151,79)+tap(1,(k+1)%3,panel(154,12,193,135)+
      (k===1?txt(250,82,'明天见',166,jade,23):wave(168,64,160,4,25,0,i?blue:jade,.42*i))+
      txt(250,127,k===0?'模拟记录':k===1?'两人文字相同':'示例特征组 '+(i?'乙':'甲'),181))+
      tabs(1,k,['波形','转写','声源特征']),
      '当前看'+(i?'乙':'甲')+'的'+['振动记录','语句内容','示例波形特征'][k]+'。','语句转写保留内容，可能丢失音色信息。仅凭一幅示意图不能确定真实身份。']);
  }
  speech(['physics.distinguish-a-transcript-from-a-claim-about-the-speaker','按任务区分转写说了什么与判定谁在说'],2);
  speech(['physics.jiaoke8-upper-speech','区分收录声音和识别语句含义'],0);
  add(['physics.sk8u-circular-wall','用声波反射解释回音壁的传声现象'],'拖黄点改变每两次反射之间的圆心角。点圆内显示法线。理想圆壁俯视，虚线为路径。',[R('圆心角',20,50,30,'°',5),C('参照',['路径','加法线'])],(v,j)=>{
    const pos=h=>[106+79*cos(pi*h*v/180),100+79*sin(pi*h*v/180)];
    return [d(106,100,81,ivory,ochre,4)+tap(1,1-j,d(106,100,75,'transparent'))+
      r(5,i=>l(...pos(i),...pos(i+1),jade,2.5,'5 3')+d(...pos(i),3,blue)+(j?l(106,100,...pos(i),slate,1):''))+
      d(...pos(5),6,red)+d(...pos(0),6,blue)+tag(274,38,133,'蓝点 → 红点',sky)+t(274,82,'圆心角 '+v+'°')+
      t(274,109,'中途反射 4 次')+tabs(1,j,['路径','法线'],138,274,143)+rail(0,v,20,50,176,224,100),
      '墙面由实线表示，虚线的五段等长弦首尾相接。','理想光滑圆壁的法线沿半径，入射角等于反射角。实际传声还受表面、环境和吸收影响。'];
  });
  add(['physics.separate-using-an-echo-to-infer-an-object-from-using-sound-to-transfer-energy','从用途判断声携带的信息或传给物体的能量'],'拖动时间看回波读数，或切到能量作用观察颗粒变化。图为课堂示意。',[C('用途',['测距','能量作用']),R('记录格',1,8,4,'格')],(i,k)=>[
    panel(9,9,342,143,sky)+speaker(48,84,true)+r(k,j=>p('M'+(77+24*j)+' 48q21 34 0 68','none',teal,2))+
    (i?b(287,33,19,91,slate)+r(8,j=>d(j<k?251-8*j:282,41+j*11,5,ochre)):b(101+k*27,38,11,88,slate)+
      arrow(101+k*27,124,71,124,blue)+txt(180,32,'水中往返 '+k+' ms · 距离 '+k*.75+' m',322))+
    rail(1,k,1,8,176,40,138)+tabs(0,i,['测距','作用'],176,269,151),
    i?'示意颗粒位置改变，不代表实测效率。':'示例声速 1500 m/s。路程为往返距离。',i?'振动能量对物体产生作用，目标是改变附着状态。':'由回波取得信息。距离 = 1500 × '+k+' ÷ 1000 ÷ 2 = '+k*.75+' m。']);
  // Information paths distinguish a message from the medium and its source of power.
  const antenna=(x,y,on=true)=>at(x,y,p('M-13 27L0-12L13 27M-9 17H9','none',ink,3)+d(0,-14,4,on?orange:slate)+
    (on?r(2,j=>r(2,h=>at(0,-14,p('M'+(7+h*7)+' '+(-7-h*6)+'q'+(6+h*4)+' '+(7+h*6)+' 0 '+(14+h*12),'none',blue,2),1,j*180))):''));
  const phone=(x,y,on)=>at(x,y,b(-12,-20,24,40,ink,5)+b(-9,-16,18,29,on?mint:slate,2)+d(0,16,1.6,paper)+(on?pathEnvelope():''));
  const pathEnvelope=()=>b(-8,-7,16,11,paper,2,jade)+line([[-8,-6],[0,1],[8,-6]],jade,1.5);
  add(['physics.suke9-lower-network','用蜂窝布局图区分终端与转发节点'],'蜂窝俯视示意。拖动甲手机进入相邻覆盖区，点基站查看服务范围。简图省略核心网。',[R('甲机位置',0,8,1,'格'),C('查看',['甲站','乙站'])],(q,j)=>{
    const x=55+21*q,z=x<180?0:1;
    return [r(2,i=>{
      const u=109+i*142;
      return tap(1,i,p('M'+Array.from({length:6},(_,h)=>[u+82*sin(pi*h/3),90+82*cos(pi*h/3)]).join('L')+'Z',i===j?mint:sky,teal,2)+
        antenna(u,60)+t(u,29,i?'乙站':'甲站'));
    })+(z?'':arrow(135,53,225,53,ochre))+l(x,111,109+142*z,66,ochre,2.5,'6 4')+l(251,68,295,104,ochre,2.5,'6 4')+
      phone(295,112,true)+drag(0,phone(x,112,true)+ring(x,112,22),21)+
      tag(180,179,319,(z?'同站 · 两段接入':'跨站 · 接入、站间、接入')+'　'+(z?2:3)+' 段'),
      '甲手机由'+(z?'乙站':'甲站')+'接入。当前查看'+(j?'乙':'甲')+'站的示意范围。','手机是用户终端，基站承担接入与转发。按题图两个终端分处不同站时，四个节点间有三段。实际覆盖可能重叠。'];
  });
  add(['physics.suke9-lower-remote','区分遥控信号与玩具运动所需的能量'],'分别点信号源与车载电池。比较接收指令和获得动力这两件事。',[C('无线指令',['无','左转']),C('车载电池',['断开','接通'],1)],(i,j)=>[
    tap(0,1-i,panel(11,17,108,138,i?ivory:paper)+antenna(64,69,i)+t(64,131,i?'发送左转':'未发送'))+
    (i?arrow(123,70,198,70,blue,'2'):'')+tap(1,1-j,panel(205,13,140,145,j?mint:paper)+battery(275,49,j?4:0)+
    (j?arrow(275,77,275,94,ochre):'')+at(276,124,car(0,0),1.3,i&&j?-35:0))+
    txt(180,183,(i?'有指令':'无指令')+' · '+(j?'有供能':'无供能')+' · '+(j&&i?'响应左转':'未转向'),320),
    i&&j?'收到指令，电池供能，模型车左转。':'信号或供能条件缺失，模型车不执行左转。','无线信号携带指令。这里驱动电动机所需的能量来自车载电池。']);
  add(['physics.suke9-lower-sensor','区分道路图像和带有时间的路况信号'],'点画面切换光纤和无线通道，拖动总延迟查看记录到达时刻。两侧显示同一帧。',[R('总延迟',0,9,5,'秒'),C('通道',['光纤','无线'])],(q,j)=>[
    r(2,i=>tap(1,1-j,panel(10+i*182,10,158,139,sky)+t(89+i*182,30,i?'接收屏幕':'路口拍摄')+
      at(89+i*182,79,b(-70,-26,140,52,slate,3)+l(-67,0,67,0,ivory,2,'8 6')+car(-25,-4)+car(34,17,orange))+
      t(89+i*182,134,'10:00:0'+(i?q:0))))+arrow(166,79,192,79)+rail(0,q,0,9,177,41,139)+tabs(1,j,['光纤','无线'],176,269,151),
    (j?'电磁波在空间传递。':'光信号在纤芯中传递。')+'总延迟 '+q+' 秒。','两时间戳的差包含拍摄、编码、传输、显示等环节的延迟，不能全部视为波传播用时。']);
  add(['physics.suke9-lower-barcode','辨认条码编码和物流数据库各自的作用'],'点包裹切换印刷编号，点链路检查数据库可否返回记录。条纹只作示意。',[C('包裹',['甲','乙']),C('链路',['无线可用','光纤可用','连接中断'])],(v,k)=>{
    const ok=k!==2,id=v?'B72':'A35';
    return [tap(0,1-v,panel(12,27,113,116,sand)+b(25,42,87,59,paper)+r(13,i=>b(30+6*i,49,1+(i*7+v)%4,41,ink,0))+t(69,125,id))+
      tap(1,(k+1)%3,b(127,21,102,128,'transparent')+(k?l(139,78,224,78,ok?blue:red,6,ok?'':'10 7'):antenna(178,78))+txt(178,133,ok?'查询':'中断',89))+
      panel(232,25,116,118)+r(2,i=>tag(290,56+i*56,106,i?'B72 · 乙区':'A35 · 甲区',ok&&i===v?gold:fog))+
      tabs(1,k,['无线查询','光纤查询','链路断开']),
      '本地读到 '+id+'。'+(ok?'仓库返回'+(v?'乙区':'甲区')+'。':'未收到远程记录。'),'编号供检索，库位来自数据库。读取成功不保证链路畅通。'];
  });
  function writeRead(info,tape=false){
    const modes=tape?['写入','走带读取','停带']:['有起伏','平滑段'];
    add(info,'拖动黄点逐格检查'+(tape?'磁带的记录和读取':'轨道和唱针的上下运动')+'。示意信号不播放。',[C('状态',modes),R('观察位置',0,10,2,'格')],(k,n)=>{
      const x=31+23*n,active=tape?k!==2:!k,y=90+(active?16*sin(n*pi/2):0);
      return [b(20,52,251,80,tape?night:sand,6)+(tape?r(11,i=>at(31+23*i,91,arrow(-8,0,8,0,gold,2),1,i%3===1?180:0)):
        wave(31,90,230,2.5,k?0:16,pi,ink))+
        (tape?b(x-10,32,20,38,orange,3,ink)+txt(139,26,k?'读出磁化变化':'写入磁化记录',164):
          l(x-15,23,x,y,ink,4)+d(x,y,6,red))+
        (tape&&k===0?arrow(335,86,284,86):speaker(317,91,active))+
        rail(1,n,0,10,142,31,230)+tabs(0,k,modes,182),
        modes[k]+' · '+(tape?(active?'标记表示带上不同的磁化状态。':'位置只作定位，停带时不连续读出。'):(active?'唱针随沟槽起伏。':'平滑段没有相应起伏。')),
        tape?'录音把信号写入磁带，播放时由磁头依次读取。停带不等于抹去记录。':'沟槽保存形状。相同移动速度下，起伏经唱针传给发声体。'];
    });
  }
  writeRead(['physics.trace-groove-and-stylus-motion-from-stored-shape-to-playback-sound','沿沟槽、唱针和发声体追踪录音重放']);
  writeRead(['physics.separate-magnetic-write-retention-and-inductive-readout','按录音、保存和放音分清磁带中的信号转换'],true);
  function transmission(info,stages,variants,note){
    const labels=stages.split('/'),opts=variants.map(a=>a[0]);
    add(info,'点传输图中对象核对该处信号，再切换记录，沿箭头查到最后一个有效环节。',[C('观察环节',labels,1),C('记录',opts)],(j,k)=>{
      const [name,icons,valid,detail]=variants[k],seq=icons.split(' ');
      return [r(4,i=>{
        const x=52+85*i,on=i<valid,c=on?jade:slate,z=seq[i],mark={
          radio:()=>antenna(0,0,on),phone:()=>phone(0,0,on),voice:()=>speaker(0,0,on),
          text:()=>b(-23,-19,46,38,ink)+txt(0,5,on?'预报':'—',41,paper),
          symbol:()=>at(0,0,pathEnvelope(),2)+(i===3?txt(0,31,k?'结束':'开始',58):''),light:()=>bulb(0,0,on),
          space:()=>d(0,0,23,blue)+d(-5,-5,9,sea)+d(11,9,6,mint),
          dish:()=>p('M-26-17Q-20 23 24 17Z',sea,blue,2)+l(-2,10,-9,26,slate,6)+l(-14,0,4,-13)+d(4,-13,5,orange),
          satellite:()=>at(0,0,b(-27,-10,54,20,blue,1)+b(-10,-14,20,28,sand,3,ochre)+l(0,10,0,22),1,32),
          wave:()=>wave(-28,0,56,3,on?13:0,0,teal),carrier:()=>wave(-28,0,56,8,on?15:0,0,blue),
          cable:()=>r(2,h=>l(-28,-8+16*h,28,-8+16*h,on?orange:slate,5)),
          glass:()=>b(-31,-15,62,30,sky,2)+line([[-30,0],[-15,12],[0,-12],[15,12],[30,-6]],on?orange:slate,3),
          pulses:()=>line([[-28,14],[-19,14],[-19,-14],[-8,-14],[-8,14],[11,14],[11,-14],[26,-14]],c,3),
          signal:()=>r(5,h=>b(-24+h*10,-[9,21,12,17,7][h],7,[9,21,12,17,7][h]*2,c,2))
        }[z]();
        return tap(0,i,panel(x-38,14,76,112,j===i?ivory:on?paper:fog,j===i?ochre:slate)+at(x,60,mark,.93)+txt(x,111,labels[i],70,c,14)+(!on?l(x-21,36,x+21,85,red,4):''))+
          (i?arrow(x-55,82,x-31,82,on?jade:slate,2):'');
      })+txt(180,149,labels[j]+' · '+(j>=valid?'此处未得到预期信号':detail.split('/')[j]),325)+tabs(1,k,opts),
      name+'。'+labels[j]+'：'+(j>=valid?'信号在上游或本环节中断。':detail.split('/')[j])+'。',note];
    });
  }
  const broadcast=[['选甲台','carrier radio wave voice',4,'多个台同时到达/选出甲台/恢复甲台信息/发出甲台声音'],['选乙台','carrier radio signal voice',4,'多个台同时到达/选出乙台/恢复乙台信息/发出乙台声音'],['未能恢复','carrier radio wave voice',2,'多个台同时到达/选台成功']];
  transmission(['physics.distinguish-choosing-a-radio-signal-from-reproducing-its-audio','给接收广播的选择、恢复和播放分别定位'],'来波/调谐/解调/播放',broadcast,'选出目标电台之后还要恢复声音信号，扬声器不能代替调谐或解调。');
  transmission(['physics.trace-a-signal-from-encoding-through-a-carrier-to-a-receiver','沿发送、载波和接收还原追踪无线通信信号'],'来波/接收/还原/扬声器',broadcast,'麦克风把声转换为电信号，发送端以电磁波携带节目信息，接收端选取和恢复后才能播放。');
  transmission(['physics.suke9-lower-wireless','区分通信内容与电磁波载体'],'预报/发射/接收/呈现',[['听广播','symbol radio radio voice',4,'天气内容/调制发射/接收提取/声音表达'],['读手机','symbol radio phone text',4,'天气内容/无线发送/手机接收/文字表达']],'同一内容可由多种信号携带，天气预报和承载它的波应分开。');
  const astro=[['射电观测','space carrier dish signal',4,'天体辐射/无线电波/天线接收/观测记录'],['发送指令','dish carrier satellite pulses',4,'地面发出/电磁信号/航天器接收/指令解码'],['数据回传','satellite carrier dish signal',4,'设备发出/无线电波/地面接收/遥测记录']];
  transmission(['physics.suke9-lower-telescope','从射电望远镜图辨认接收任务'],'来源/传播/接收/数据',astro,'观测时先有来自天体的无线电波。外形图只能确认天线结构，具体信号要查记录。');
  transmission(['physics.distinguish-receiving-astronomical-radio-waves-from-sending-a-message','沿信号方向识别射电观测与通信中的装置作用'],'发送端/通道/接收端/记录',astro,'区分被动观测和双向通信，发送指令与数据回传时地面仪器的角色不同。');
  transmission(['physics.suke9-lower-gesture','区分信号形式与约定的含义'],'约定/发射/接收/释义',[['表示开始','symbol radio radio symbol',4,'同一符号/传播 300 km/用时 1 ms/读作开始'],['表示结束','symbol radio radio symbol',4,'同一符号/传播 300 km/用时 1 ms/读作结束']],'同一信号改换含义并不改变传播条件。真空中 300 km ÷ 300000 km/s = 0.001 s。');
  transmission(['physics.suke9-lower-wired','辨认有线传讯的发送端与接收端'],'发送/通道/接收/消息',[['电报','pulses cable pulses text',4,'符号编码/导线中电信号/接收符号/按约定读出'],['灯光','light wave phone symbol',4,'灯光变化/可见光/观察亮灭/按约定读出']],'发送和接收由信息方向决定，导线传递的是电信号。');
  const phoneLink=[['有线','voice wave cable voice',4,'声波到话筒/转换为电信号/电信号/膜片振动产生声波'],['无线段','voice radio carrier voice',4,'声波到话筒/电信号调制/电磁波/还原后产生声波'],['断线','voice wave cable voice',2,'话筒受声/声转电']];
  transmission(['physics.suke9-lower-handset','区分电话中两次方向相反的转换'],'发话/转换/通道/听筒',phoneLink,'话筒完成声到电的转换，听筒将电变化转成膜片振动，再经空气将声音传向耳。');
  transmission(['science.trace-wireless-signals-across-media','区分声波与电磁波并追踪收发链'],'声源/发送/通道/接收',phoneLink,'声波在介质中传播。无线通信跨空间传输的是电磁信号，到听筒后再发出声波。');
  transmission(['physics.suke9-lower-space-link','从天地通话资料区分中继与内容制作'],'太空课堂/中继/地面站/教室',[['卫星中继','satellite satellite dish text',4,'产生内容/接收和转发/还原信号/显示画面'],['中继中断','satellite satellite dish text',1,'仍在产生内容']],'中继连接传输段，不负责制作课程。仅凭终端画面不能数出中继节点。');
  const optical=['光纤','wave glass glass pulses',4,'输入电信号/电转换为光/光信号沿纤芯传递/光转换为电'];
  transmission(['physics.suke9-lower-convert','沿光纤通信链核对两端信号转换'],'电路/发送端/纤芯/接收端',[optical,['接收故障','wave glass glass pulses',3,optical[3]],['链路中断','wave glass glass pulses',2,optical[3]]],'接收端电路需要电信号，必须将光信号转回电信号。');
  transmission(['physics.suke9-lower-comm-map','按载体和通道整理通信概念图'],'输入/编码/通道/输出',[optical,['无线','wave radio carrier pulses',4,'电信号/调制/空间中的电磁波/接收解码'],['导线','wave pulses cable pulses',4,'电信号/电脉冲/沿导线传递/读出脉冲']],'光纤是传输通道，光是电磁波。通信方式还要区分空间传播与有线引导。');
  // Two independent records. The active record is the reference for reading
  // the second feature. Images never imply that a missing result is negative.
  function pair(info,names,props,describe,why,start=0,focus=0,prompt=''){
    const labels=names.split('/'),opts=props.split('/');
    add(info,prompt||'并排比较两份课堂记录。点图选取对象，再换观察项目，核对这一项能说明什么。',[C('参考对象',labels,focus),C('观察项目',opts,start)],(j,k)=>{
      const rec=[describe(0,k),describe(1,k)];
      return [r(2,i=>{
        const x=93+174*i,[obj,value]=rec[i];
        return tap(0,i,panel(x-82,7,164,145,j===i?ivory:paper,j===i?ochre:fog)+txt(x,29,labels[i],154,j===i?ochre:ink)+
          at(x,79,obj)+tag(x,131,149,value,j===i?gold:sky));
      })+tabs(1,k,opts),
      labels[j]+' · '+opts[k]+'：'+rec[j][1]+'。'+(rec[j][2]||'')+'对照项：'+rec[1-j][1]+'。',
      typeof why==='function'?why(j,k):why];
    });
  }
  const lens=(x,y,z,what)=>at(x,y,d(0,0,z,ivory,jade,2)+what+l(z*.75,z*.75,z+9,z+9,jade,5));
  const bead=(x,y,c,q='')=>d(x,y,11,c,ink,1)+d(x-3,y-4,3,'#fff9')+(q?txt(x,y+5,q,19,ink,13):'');
  const glass=(x,y,c,n=0,gas=false)=>at(x,y,p('M-26-24V25Q-26 32-18 32H18Q26 32 26 25V-24','none',ink,2)+b(-24,-8,48,38,c,4)+
    r(4,i=>l(-25,-15+i*12,-18,-15+i*12,slate,1))+
    r(n,i=>d(-16+8*(i%5),gas?25-(i*17)%47:26-6*Math.floor(i/5),gas?3:2.5,ivory,slate,1)));
  function salts(info,k,z,why){
    const names=['Na₂CO₃','NaCl','NaHCO₃','CaCO₃'],anions=['CO₃²⁻','Cl⁻','HCO₃⁻','CO₃²⁻'],props=['组成','水中记录','用途'];
    add(info,'点样品卡，比较盐的组成和资料中的水中表现。颜色只是分类标记，不代表溶液本色。',[C('样品',names,k),C('查证',props,z)],(v,j)=>{
      const cat=v===3?'Ca²⁺':'Na⁺',m=['可溶 · 碱性','易溶 · 近中性','可溶 · 弱碱性','难溶于水'];
      return [tabs(0,v,names,24)+panel(13,50,334,101)+tap(1,(j+1)%3,
        (!j?r(v===0?2:1,i=>d(53,81+i*38,18,sky,blue)+txt(53,86+i*38,cat,34))+d(118,99,30,mint,jade)+txt(118,104,anions[v],57):
        j===1?glass(89,94,sky,v===3?14:0):b(41,62,96,71,sand,5,ochre)+tag(89,97,90,names[v],paper))+
        txt(239,82,['碳酸钠','氯化钠','碳酸氢钠','碳酸钙'][v]+' · 盐',179)+txt(239,119,[cat+' 和 '+anions[v],m[v],['玻璃工业','食盐主要成分','膨松剂成分','石灰石主要成分'][v]][j],174,jade,16))+
        tabs(1,j,props),names[v]+' 的成分卡归入盐。水中记录：'+m[v]+'。',why+' 不能由外观或用途判断具体产品的等级。'];
    });
  }
  salts(['chemistry.test-base-classification-with-an-alkaline-salt-counterexample','用碳酸钠的例子区分物质类别和溶液酸碱性'],0,0,'阳离子为钠离子，阴离子为碳酸根。纯碱的俗名不能决定类别。');
  salts(['chemistry.beijing9-lower-solution-kind','核对酸碱性与溶质类别的两个标签'],0,1,'“盐”说明溶质类别，“碱性”描述水溶液性质。两栏信息可以同时成立。');
  salts(['chemistry.soda-name-property','检查苏打粉说明中类别与溶液性质是否混写'],1,1,'选碳酸钠再读水中记录。苏打呈碱性并不意味着它属于碱。');
  salts(['science.identify-common-salts-from-data-and-labels','用成分表与性质区分四种常见盐'],2,2,'NaHCO₃ 是碳酸氢钠。碳酸钠和碳酸钙都含碳酸根，水中记录不同。');
  salts(['science.test-material-classification-with-independent-properties','用独立性质验证一种分类'],3,1,'氯化钠和碳酸钙均可能为白色。已知成分同属盐，水中表现仍可区分这两个候选。');
  function elementSource(info,names,other,explain){
    const abstract=names==='M',opts=abstract?['记录甲 · M','记录乙 · M']:names.split('/');
    add(info,'图中列全两种输入，只追踪元素种类。点目标元素，改变乙能提供的元素，比较逆向追溯的结论。',[C('目标记录',opts),C('已知输入乙',other)],(j,k)=>{
      const target=abstract?'M':opts[j][0],maybe=abstract?!!k:other[k].includes(target);
      return [panel(10,10,130,66)+panel(10,87,130,65)+t(75,33,'样品甲 · ？')+bead(75,56,sand,target+'?')+
        tap(1,1-k,tag(75,119,123,other[k],k?gold:sky))+
        arrow(221,74,142,41,maybe?slate:jade)+(maybe?arrow(221,91,142,119,slate):l(219,91,144,119,fog,3,'4 5'))+
        tap(0,(j+1)%opts.length,panel(224,11,125,141,ivory)+txt(286,37,opts[j],118)+bead(286,74,green,target)+txt(286,124,maybe?'来源待定':'必来自甲',115))+
        tabs(0,j,opts),target+' 在产物中出现，乙'+(maybe?'可能提供它，不能确定甲是否含有。':'不含该元素，因此甲必含。'),
        explain+' 未画出的元素不能据此判为不存在。图中符号只列种类，不表示粒子数量。'];
    });
  }
  elementSource(['chemistry.beijing-nine-upper-source-exclusion','结合外来元素来源限定组成结论'],'C · CO₂/O · CO₂',['乙只含 O','乙含 C、O'],'当乙为纯氧时，不能给产物提供碳，却能提供氧。');
  elementSource(['chemistry.hujiao-nine-upper-folio-127','从多种产物反查必含元素'],'H · H₂O/C · CO₂/O · H₂O',['乙只含 O','乙含 H、O'],'与纯氧反应生成水和二氧化碳，可确认甲含氢和碳，氧的来处未定。');
  elementSource(['chemistry.hujiao-nine-upper-folio-45','由产物清单追问元素来源'],'C · CO₂/O · H₂O',['乙只含 O','乙含 C、O'],'从产物追问时，应先检查其他输入能否提供该元素。');
  elementSource(['chemistry.trace-an-element-to-only-possible-input-by-checking-other-sources','排查其他输入来源再判断某元素是否来自样品'],'M',['乙不含 M','乙含 M'],'两份记录的目标都是 M，另一输入存在时不能只据检出结果分配来源比例。');
  pair(['chemistry.link-particle-theory-claims-to-their-historical-evidence','按证据和年代整理粒子学说的发展'],'1803 年/1811 年','时间线/解释范围',(i,k)=>[
    k?bead(-28,0,sea)+(i?bead(14,0,green)+bead(36,0,green):bead(25,0,sea)):
    arrow(-61,0,63,0,slate)+ring(i?34:-34,0)+d(-34,0,5,blue)+d(34,0,5,jade),
    k?(i?'区分原子与分子':'原子模型'):(i?'晚 8 年':'较早')],'年份只能确定提出先后。评价模型改进要看它能解释什么，以及与证据是否相符。');
  pair(['chemistry.alkali-product-map','对照产物看碱与两类物质反应的异同'],'产物甲/产物乙','按类别/核对记录',(i,k)=>[
    tag(-36,0,64,i&&k?'硫酸钠':'盐',mint)+tag(36,0,73,i?k?'氢氧化铜':'新碱':'水',i?sky:sand),
    i?'盐和新碱':'盐和水'],'共同类别是盐，硫酸钠属于盐，氢氧化铜属于碱。');
  pair(['chemistry.hujiao-nine-upper-folio-111','将反应问题拆成条件和数量两栏'],'条件记录/质量记录','反应前/反应后',(i,k)=>[
    i?b(-52,14,104,10,slate)+b(-40,-22,80,36,sky)+t(0,1,'12 g'):sun(-25,0,13)+cloud(19,5,.71),
    i?(k?'生成物总质量':'参与总质量'):'环境描述'],'示例封闭体系的质量记录前后均为 12 g。环境描述不计入质量栏。');
  pair(['chemistry.r835.013','置换反应与含单质的其他反应'],'图例一/图例二','反应前/反应后',(i,k)=>{
    const seq=i?k?'AA':'ABC':k?'CAB':'ABC';
    return [i?(k?bead(-11,0,sea,'A')+bead(11,0,sand,'B'):bead(-38,0,sea,'A')+bead(38,0,sand,'B')):
      r(3,h=>bead([-44,9,31][h],0,{A:sea,B:sand,C:green}[seq[h]],seq[h])),
      i?(k?'只有 AB':'A 和 B'):(k?'C 和 AB':'A 和 BC')];
  },'纸面类别图，字母表示不同元素。图例一中两侧各有一种单质和一种化合物。图例二只有一种产物。');
  function recordPair(info,rows,opts,why){
    pair(info,rows.map(u=>u[0]).join('/'),opts,(i,j)=>[rows[i][1](j),rows[i][j+2]],why);
  }
  const bubbles=j=>glass(0,-3,sky,j?10:0,true),cloudy=j=>glass(0,-3,sky,j?17:0);
  recordPair(['chemistry.r835.014','复分解反应中的气体和沉淀'],[['碳酸盐与酸',bubbles,'离子记录','有气体产生'],['碳酸盐与钙盐',cloudy,'离子记录','白色沉淀']], '原记录/变化结果','在题给条件下分别对应二氧化碳和碳酸钙。现象不是通用于所有反应的唯一判据。');
  recordPair(['chemistry.r835.022','酸碱中和与酸和碳酸盐的反应'],[['酸与碱',()=>glass(0,-3,sky),'酸和碱','盐和水'],['酸与碳酸盐',bubbles,'酸和盐','盐、水和气体']], '类别/生成物','两组都有盐和水。只有第一组按题意属于中和反应。');
  recordPair(['chemistry.r843.002','氢氧化钠吸水与变质的区别'],[['吸收水分',j=>glass(0,-3,j?sky:paper,6),'质量增加','潮解'],['与 CO₂ 反应',j=>glass(0,-3,sky,6)+(!j?'':tag(0,0,80,'CO₃²⁻',gold)),'质量增加','生成碳酸钠']], '秤面记录/成分证据','质量增加可能有多种原因，判断是否变质要有新物质生成的证据。图为档案符号。');
  recordPair(['chemistry.r835.017','二氧化碳的检验与验满'],[['成分记录',cloudy,'原来澄清','浑浊'],['出口记录',j=>glass(0,-3,paper)+b(-21,j?-23:6,42,j?50:21,sea,2),'未到出口','已到出口']], '较早/较晚','在原题限定候选并排除干扰的前提下，浑浊可支持气体身份判断。出口记录针对是否收集满。色块为位置标记。');
  pair(['chemistry.r835.020','小苏打受热分解与膨松作用'],'碳酸氢钠/碳酸钠','原记录/变化后',(i,k)=>[
    ellipse(0,3,59,k&&!i?27:16,sand,ochre)+r(10,j=>d(-36+(j%5)*18,Math.floor(j/5)*14-5,k&&!i?5:1.4,ivory)),k&&!i?'CO₂ 形成孔隙':i?'无同样变化':'原状'],
    '课堂示意，碳酸氢钠能受热分解生成碳酸钠、水和二氧化碳。图示条件下碳酸钠没有同样的表现。');
  pair(['chemistry.r835.028','热塑性塑料与热固性塑料'],'热塑性塑料/已固化热固性塑料','原形/再受热/冷却后',(i,k)=>[
    r(4,h=>p('M-56 '+(-23+h*14)+'q25 '+(k&&!i?42:5)+' 56 0t56 0','none',h%2?jade:blue,4))+
    (i?r(5,h=>l(-44+h*22,-23,-44+h*22,19,ochre,2)):''),
    i?'交联结构保持':k===1?'可再次软化':k===2?'新形状变硬':'未软化'],
    '示意分子链及交联，不代表分子真实比例。在适用范围内，热塑性塑料可再次软化，已固化热固性塑料通常不能重新软化成型。');
  add(['chemistry.r835.019','石灰石到石灰浆的物质转化'],'点物质查看下一步转化。只读物质档案，图中省略操作条件。',[C('所在站',['石灰石','生石灰','石灰浆'])],k=>{
    const names=['CaCO₃','CaO','Ca(OH)₂'];
    return [r(3,i=>tap(0,i,panel(11+116*i,13,106,101,i===k?ivory:paper)+(i===2?glass(64+i*116,51,ivory):r(5,h=>b(33+i*116+h%3*21,32+Math.floor(h/3)*20,19,17,i?ivory:slate,4,ink)))+txt(64+116*i,100,names[i],100)))+
      (k===2?arrow(298,134,64,134,orange):arrow(64+116*k,134,180+116*k,134))+
      tag(180,174,325,['分解 · 另产生 CO₂','结合水 · 生成氢氧化钙','结合 CO₂ · 回到碳酸钙'][k]),
      names[k]+' → '+names[(k+1)%3]+'。','按含钙成分追踪，不能把石灰石整体当成单一纯物质。'];
  });
  add(['chemistry.r841.001','常用化肥供应的养分'],'点植株的根、茎、叶，切换标签查找主要养分。只作成分阅读。',[C('作用',['茎叶','根','茎秆']),C('成分卡',['含 N','含 P','含 K','含 N、K'])],(k,j)=>{
    const a=['N','P','K'],ok=j===3?k!==1:k===j;
    return [sprout(90,112,1.69)+r(6,i=>l(90,109,58+13*i,141-3*(i%2),ochre,3))+
      r(3,i=>tap(0,i,d([106,91,88][i],[44,130,86][i],18,i===k?gold:'transparent',i===k?ochre:slate)+t([106,91,88][i],[49,135,91][i],a[i])))+
      panel(174,15,169,126,ivory)+txt(257,44,'标出的主要养分',155)+r(3,i=>bead(217+40*i,79,(j===3?i!==1:i===j)?gold:fog,a[i]))+
      txt(257,124,ok?'标签中有该项':'未标出该项',158)+tabs(1,j,['N','P','K','N、K']),
      ['氮有助茎叶生长。','磷有助根系发育。','钾有助茎秆健壮。'][k]+'图示典型作用，不表示只影响这一部位。','按氮、磷、钾的种类区分。含两种或以上主要养分的为复合肥，不按化合物种数判断。'];
  });
  // Paper cases only. The learner marks where a record is missing or a
  // boundary applies. No physical procedures, emergency routing or clearance.
  const warning=(x,y)=>at(x,y,p('M0-18L20 16H-20Z',gold,ink,2)+l(0,-6,0,4,ink,3)+d(0,10,2,ink));
  const sheet=(x,y,known=false)=>at(x,y,b(-22,-28,44,56,paper,4,slate,1.6)+r(3,i=>l(-13,-14+i*10,10-i*4,-14+i*10,slate))+
      (known?line([[-6,14],[0,20],[13,8]],jade,3):t(5,22,'?',coral,17)));
  const cable=(bad)=>p('M-55 4Q-45-24-27-4T7 1T34 1','none',ink,9)+b(28,-10,19,21,slate,3)+r(2,i=>l(47,i*11-5,56,i*11-5,ink,3))+
    (bad?p('M-13 8L-3 0L-1 10L11-1','none',orange,5)+ring(-2,4,17):'');
  const sketch=(kind,k)=>{
    switch(kind){
      case '瓶':return glass(-13,-3,sky)+(k?tag(21,8,69,'标识？',sand):'');
      case '标志':return b(-53,-29,106,56,slate)+warning(0,-2)+(k?ring(0,-2,29):'');
      case '器材':return glass(-8,-3,sky)+line([[-18,-20],[-4,-9],[-12,2],[3,10]],red,2)+(k?ring(-7,-3,19):'');
      case '警戒':return person(-46,25,slate,1.13)+r(2,i=>l(i*47-10,-24,i*47-10,27,ink,5))+b(-21,-12,69,18,sand,2)+r(4,i=>l(-14+14*i,-10,-6+14*i,4,orange,5))+(k?ring(13,-3,29):'');
      case '点名':return r(3,i=>person(-42+i*42,15,i<2?jade:fog))+(k?ring(42,-4,21):'');
      case '路线':return line([[-55,18],[-17,18],[-17,-16],[40,-16]],teal,5)+person(-55,22,blue,.95)+arrow(24,-16,53,-16)+(k?ring(-17,16):'');
      case '图纸':return sheet(-23,0,true)+glass(33,-2,sky)+(k?ring(-23,0,32):'');
      case '线缆':return cable(true)+(k?warning(31,-18):'');
      case '教具':return battery(-26,0)+bulb(32,0,true)+(k?ring(-26,0,25):'');
      case '电网':return at(-27,1,circuitSymbol('电网'))+l(0,0,60,0,blue,3)+(k?ring(-27,1,30):'');
      case '外观':return glass(-33,-2,sky)+glass(34,-2,sky)+(k?ring(34,0,31):'');
      case '纸盒':return b(-48,-19,96,43,sand,2,ochre)+p('M-48-19L-25-31H52L48-19Z',ivory,ochre)+(k?ring(-33,18,13):'');
      case '破盒':return b(-48,-19,96,43,sand,2,ochre)+p('M-22 26L-2 4L13 18L22 26',paper)+(k?ring(0,15,19):'');
      default:return sheet(0,0,false)+(k?ring(6,15,14):'');
    }
  };
  function paperCase(info,a,b,why){
    const rows=[a,b].map(x=>x.split('/'));
    pair(info,rows.map(u=>u[0]).join('/'),'读画面/定位证据',(i,k)=>{
      const [,kind,visible,hint]=rows[i];return [sketch(kind,k),k?hint:visible];
    },why,0,0,'仅看虚构课堂图卡。点图对照两份资料，切换到证据层找出缺口。现实情况以现场负责人指令为准。');
  }
  paperCase(['chemistry.read-chemical-hazard-labels-and-recognize-when-a-school-operation-must-stop','按危险标志和操作条件识别何时应停止化学实验'],'液体/瓶/外观看似水/身份未确认','警示/标志/眼睛风险提示/防护要求待核','外观相似和数量少均不能替代标签及规定。课堂判断应暂停，交老师核实。');
  paperCase(['chemistry.hujiao-nine-upper-folio-26','从场所和标识判断何时应先求助'],'样品/瓶/标签脱落/内容不明','值日发现/器材/外壁裂纹/需报告破损','两份信息都要告知老师，防止误用。');
  paperCase(['chemistry.hujiao-nine-upper-folio-115','读场所警示并选择安全回应'],'参观/警戒/有警戒线/禁止入内','课本/图纸/插图示范/只有图文资料','参观限制和教学图示各有边界。不能据此自行复现。');
  paperCase(['chemistry.hujiao-nine-upper-folio-118','识别专业处置与学生应对边界'],'现场/警戒/区域封闭/人员有分工','专业处置/标志/风险提示/非学生任务','只读场所标识和角色职责，专业处置图不能作为个人操作依据。');
  paperCase(['chemistry.hujiao-nine-upper-folio-119','在疏散情境中识别优先事项'],'流程/路线/已发演练指令/服从组织','集合点/点名/签到记录/缺一项确认','课堂演练重在遵循统一安排和及时报告缺项，不自行返回寻找。');
  paperCase(['chemistry.hujiao-nine-upper-folio-199','辨别教材图示和实际操作许可'],'教材/图纸/器材示意/学习材料','现场/表单/无人指导/许可未核实','教材图示不代表许可，遇到不懂的内容应向教师询问。');
  paperCase(['chemistry.hujiao-nine-upper-folio-201','将实验室规则落实到每个人的职责'],'器材/器材/仪器破损/向老师报告','记录/表单/观察栏空白/写明未观察','负责地报告异常与如实记录都很重要。空白不能填成没有变化。');
  paperCase(['chemistry.hujiao-nine-upper-folio-202','从安全要求识别不当感官判断'],'未标样品/瓶/液体无色/成分不明','另一组/外观/外观相像/性质未确认','不接触或尝试辨认未知液体。颜色不能证明安全，交老师核实。');
  paperCase(['science.electrical-hazard-insulation-boundary','辨认电路模型与生活用电的安全边界'],'课堂图/教具/低压教具/限定课堂','生活图/线缆/有破损/超出课堂范围','课内低压模型的结论不能变成操作生活电路的许可。');
  paperCase(['science.household-electricity-safety-and-sources','辨认家庭用电危险并了解电的来源'],'电力来源/电网/电网送电/查供电记录','户外画面/线缆/掉落电线/危险区域','电来自发电站，经电网输送。生活用电情境应交成年人和专业人员判断。');
  paperCase(['science.select-safe-action-for-a-damaged-appliance','从绝缘、环境和保护装置判断家电处置'],'电源线/线缆/护套破损/绝缘条件缺失','设备资料/表单/有过流保护/绝缘未核实','过流保护与绝缘完好是不同条件。不能据一项保证全部安全。');
  paperCase(['science.observe-water-safely-with-senses','用多种感官安全观察水'],'透明杯/外观/均为无色/外观相同','资料/瓶/未见标签/无法确认来源','题中水和白醋都可能无色透明。只用纸面的来源与性质记录，不用感官接触未知液体。');
  paperCase(['science.reusable-package-label-evidence','根据完好和使用条件判断能否继续使用包装'],'纸盒甲/纸盒/干净完好/可再利用','纸盒乙/破盒/盒底破裂/承载条件不足','纸盒直接装干纸片属于再利用，交回收系统才是分类回收。');
  add(['chemistry.hujiao-nine-upper-folio-121','审核安全判断中绝对化的说法'],'点选一类缺项，拖动标记改变缺条件的数量。10 份记录中两类缺项互不重叠。',[R('缺条件',1,6,4,'份'),C('筛查',['缺条件','缺来源','齐备'],2)],(q,j)=>[
    r(10,i=>{const k=i<q?0:i<q+3?1:2,x=49+65*(i%5),y=37+Math.floor(i/5)*58;return tap(1,k,b(x-27,y-26,54,54,j===k?gold:fog)+at(x,y,sheet(0,0,k===2),.76)+d(x+18,y-14,6,[orange,blue,jade][k]));})+
    txt(180,144,'缺条件 '+q+'　缺来源 3　齐备 '+(7-q),306)+rail(0,q,1,6),
    ['缺条件 '+q,'缺来源 3','齐备 '+(7-q)][j]+' 份。','10 − '+q+' − 3 = '+(7-q)+'。资料齐备也只支持题中相应情境，不能推广为绝对承诺。']);
  function environmentMap(info,note,house=false){
    add(info,'虚构的课堂预案图。点两处位置切换观察者，再开关限制图层，核对哪些连线穿过标记区。不能作为真实行动路线。',[C('位置',['甲区','乙区']),C('图层',['底图','限制范围'],1)],(j,k)=>{
      const y=47+j*79;
      return [panel(9,9,342,145,house?ivory:mint)+
        (house?b(88,21,96,123,sky,4,slate)+r(3,i=>b(96,31+38*i,78,22,paper)):tree(89,97,1.32)+tree(125,130,.94)+tree(188,54,1.1))+
        (k?b(138,20,73,63,'#f49f92da',7,red,2)+warning(175,49):'')+
        (k&&!j?line([[59,y],[79,118],[263,118],[274,86]],jade,4):line([[59,y],[274,y],[274,85]],teal,4))+
        r(2,i=>tap(0,i,b(16,23+i*79,49,47,j===i?gold:paper)+person(40,67+i*79,blue)))+tag(287,85,97,'图示区域',paper)+tabs(1,k,['原图','限制图层']),
        (j?'乙区':'甲区')+(k?(j?' · 图上没有与标记区重合。':' · 直线穿过限制区，图示连线绕开。'):' · 尚未叠加限制信息。'),note+' 这张简图未提供实际通行或安全许可。'];
    });
  }
  environmentMap(['science.hazard-map-route-exposure','把危险区域和人员位置一起用于避险路线判断'],'出发点和封闭范围共同影响预案判断，不能只比较长度。',true);
  environmentMap(['science.fire-evacuation-and-emergency-report','根据火灾警报和安全路线选择撤离与报警做法'],'火警教学记录应区分已获引导员确认和状态不明的信息，报告时保留地点与限制。',true);
  environmentMap(['science.earthquake-preparedness-and-evacuation','按室内外情境选择避震和撤离办法'],'地震情境先核对所处空间、时段和周边物体，图中连线仅示演练后的集合阶段。',true);
  environmentMap(['science.junior-hazard-exposure','对照灾害图、暴露对象与官方避险路线'],'预案转移人员会改变人员暴露，原有洪水和坡地风险还需持续监测。');
  const fire=j=>b(-11,2,22,27,sand,2,ochre)+(j?p('M0-32Q-29-4 0 3Q23-4 0-32Z',orange)+d(0,-7,5,gold):l(-5,0,5,0,slate));
  pair(['chemistry.combustion-evidence','区分燃烧条件与灭火措施'],'甲记录/乙记录','氧气条件/可燃材料',(i,j)=>[j&&i?b(-27,21,54,7,slate):fire(!i)+(i?b(-28,-30,56,63,'#84add34f',7,slate):''),j?(i?'材料缺失':'材料存在'):(i?'氧气不足':'氧气充足')],'教材中两份对照分别改变不同条件。隔绝补充影响氧气，缺少材料影响可燃物条件。');
  pair(['chemistry.infer-a-burning-condition-from-paired-classroom-records-and-confound-checks','从燃烧对照记录判断哪一个必要条件受到检验'],'甲记录/乙记录','温度条件/气体记录',(i,k)=>[fire(!i)+(k?r(4,z=>d(28,20-14*z,5,sea)):b(-42,-24,11,48,fog)+b(-42,i?4:-18,11,i?20:42,rose)),k?'气体条件相同':i?'未达示例条件':'达到示例条件'],'同材料和气体环境下，这组差异支持温度条件的作用。若共同改变多项，则无法单独归因。');
  pair(['science.check-combustion-conditions-and-catalyst-claims','用已有对照资料判断燃烧条件和催化作用'],'记录甲/记录乙','原有录像/材料 X 资料',(i,k)=>[k?r(i?7:3,z=>b(-55,17-z*7,110,5,i?teal:sky)):fire(!i)+(i?b(-28,-31,56,66,'#84add34f',6,slate):''),k?(i?'记录速率较快':'参考速率'):(i?'罩内逐渐熄灭':'仍有火焰')],'录像涉及氧气条件。另一份资料中只见速率改变，还需核对 X 前后的质量和化学性质，不能据此确定催化剂。');
  pair(['chemistry.choose-a-collection-method-by-gas-solubility-water-reactivity-and-relative-density','按气体在水中的行为与相对密度选择收集原理'],'假设气体甲/假设气体乙','水中行为/相对密度',(i,k)=>[k?b(-40,-28,80,56,ivory,4,slate)+r(12,z=>d(-30+12*(z%6),i?11+10*(z%2):-19+13*Math.floor(z/3),4,teal)):glass(0,-3,sky,i?12:0,true),
    k?(i?'密度较大':'密度接近空气'):(i?'易溶于水':'难溶且不与水反应')],'甲的水中行为符合题设的排水原理。乙易溶，判断置换空气原理还需考虑相对密度。仅比较资料。');
  // Details on observation plates describe only the illustrated specimens.
  const flower=(x,y,c=rose,k=1,n=8)=>at(x,y,r(n,i=>at(0,0,ellipse(0,-13,8,15,c,paper,.8),1,i*360/n))+d(0,0,9,gold,ochre),k);
  const rabbit=(x,y,k=1,c=ivory,cat=false)=>at(x,y,
    ellipse(-6,2,30,20,c,ink,1.5)+d(-35,3,8,c,ink)+ellipse(-15,19,16,6,c,ink)+ellipse(15,18,9,5,c,ink)+
    (cat?p('M6-14L5-34L20-24L37-35L38-10Z',c,ink,2):r(2,i=>at(13+13*i,-31,ellipse(0,0,6,17,c,ink,1.4)+ellipse(0,-1,2,10,rose),1,-15+i*21)))+
    d(22,-10,17,c,ink,1.5)+d(28,-13,4,ink,paper)+d(38,-6,3,rose),k);
  const bird=(x,y,k=1,c=gold,down=true)=>at(x,y,ellipse(-6,3,26,19,c,ink,1.5)+d(18,-10,15,c,ink)+
    p('M32-13L45-7L31-3Z',orange,ochre)+p('M-25-8L-42-18L-32 2Z',c,ink)+d(22,-13,3,ink)+
    l(-7,21,-8,29,ochre)+l(5,20,7,29,ochre)+ellipse(-8,-1,14,8,c,ochre)+(down?r(6,i=>p('M'+(-23+i*5)+' 4q4 12 7 1','none',ochre,1.3)):''),k);
  const bug=(x,y,k=1,c=red,spot=ink)=>at(x,y,r(3,i=>l(-29,-11+i*13,29,-11+i*13,ink,3))+
    d(0,-21,12,ink)+ellipse(0,3,23,26,c,ink,2)+l(0,-19,0,28,ink)+r(6,i=>d(i%2?11:-11,-9+13*Math.floor(i/2),4,spot)),k);
  const worm=(segments=true)=>line(Array.from({length:60},(_,i)=>[i*2-60,11*sin(i/9)]),segments?'#bd7469':'#e0b889',17)+
    (segments?r(14,i=>{const x=8*i-56,y=11*sin((x+60)/18);return l(x,y-7,x,y+7,ochre,1.4)}):'');
  const antPart=(k=-1,legs=true)=>(legs?r(2,h=>at(0,0,r(3,i=>line([[-3,0],[-16+i*15,-20],[-29+i*28,-29]],ink,2.8)),1,180*h)):'')+
    ellipse(-30,0,23,16,ink)+ellipse(-1,0,11,9,ochre,ink)+d(23,0,14,ink)+d(26,-4,2,paper)+
    r(2,i=>line([[29,0],[44,i?13:-13],[59,i?8:-8]],ink,2))+(k>=0?ring([-30,-1,23,46][k],0,[22,13,16,17][k]):'');
  const fish=(x,y,k=1,c=sea)=>at(x,y,p('M-18-2L-38-17V15L-18 3Z',c,ink)+ellipse(1,0,25,14,c,ink)+d(17,-4,3,ink)+p('M5-11Q-1-1 6 11','none',blue,1.4),k);
  const frog=(x,y,k=1)=>at(x,y,r(2,i=>ellipse(i?19:-19,11,14,8,green,jade))+ellipse(0,2,23,17,green,jade)+r(2,i=>d(i?13:-13,-13,9,green,jade)+d(i?13:-13,-13,4,ink))+p('M-7 1Q1 8 8 1','none',jade,2),k);
  const wheat=()=>l(0,28,0,-29,ochre,3)+r(10,i=>at(i%2?7:-7,9-8*Math.floor(i/2),ellipse(0,0,5,10,sand,ochre),1,i%2?35:-35));
  const pea=(x,y,round=true)=>at(x,y,round?d(0,0,22,green,jade,2):p('M-19-8Q-16-20-11-17T1-21Q19-24 16-11Q27-3 19 7Q19 19 5 18Q-1 27-12 16Q-26 13-19 3Q-25-4-19-8Z',green,jade,2));
  const crop=(x,y,h,c=green)=>at(x,y,l(0,0,0,-h,jade,3)+leaf(-12,-h*.5,205,.6,c)+leaf(12,-h*.7,-22,.64,c));
  const traitNote='在同一物种中，先核对观察部位和项目，再看表现是否不同。图例只支持所示对象，不能单凭外形推断遗传规律。';
  function flowerPair(info,name){
    pair(info,name+'甲/'+name+'乙','花色/茎高',(i,k)=>[
      crop(0,32,i?28:42)+flower(0,i?3:-12,i?ivory:plum,.8,name==='菊花'?13:7)+
        (k?l(-39,32,-39,i?3:-12,red,3)+r(5,q=>l(-44,32-q*11,-36,32-q*11,red,1)):ring(0,i?3:-12,24)),
      k?(i?'较矮':'较高'):i?'浅色':'紫色'],traitNote);
  }
  flowerPair(['biology.relative-traits-same-feature-alternatives','按同种同一性状识别相对性状'],'豌豆');
  flowerPair(['biology.pep8l-within-species-feature','从鸡和菊花的图片提取种内差异'],'菊花');
  flowerPair(['biology.suke-r354-variation-within-a-label','在同类花朵的照片中核对颜色差异'],'山茶');
  pair(['biology.pep8l-cucumber-part-compare','比较同种植物性状时核对所述部位'],'黄瓜甲/黄瓜乙','叶片/果实',(i,k)=>[
    leaf(-24,-3,-30,1.2)+at(31,2,ellipse(0,0,10,28,green,jade)+r(4,n=>d(2,-14+n*8,2,jade)),1,25)+ring(k?31:-24,k?1:-3,27),
    i===k?(i?'记录为无苦味':'记录为有苦味'):'未记录'],'甲的叶片和乙的果实不是同一观察部位，缺少甲的果实记录，不能推出两个品种的果实味道不同。');
  function fur(info,same){
    pair(info,same?'母兔/幼兔':'家兔甲/家兔乙','毛色/耳长',(i,k)=>[
      rabbit(0,9,.87,i||same?paper:slate)+ring(k?17:-11,k?-21:9,k?15:19),k?'未测量':i||same?'白色':'深色'],
      same?'毛色相同只支持这一个项目。示意图没有给出实测耳长。':traitNote+' 若要讨论亲子间传递，还需要亲代记录。');
  }
  fur(['biology.pep8l-fur-color-pair','从遗传问题中提取要比较的同一性状'],false);fur(['biology.jishao-r357-like-and-unlike','把“很像”拆成可以比较的性状'],true);fur(['biology.jishao-r357-same-trait-grid','用同一列表头检验相对性状的两种表现'],false);
  function peaCompare(info){
    pair(info,'豌豆甲/豌豆乙','茎高/种子形状',(i,k)=>[k?pea(0,0,!i):crop(0,28,i?30:56)+l(39,28,39,i?2:-28,ochre,3)+r(6,a=>l(34,28-11*a,44,28-11*a,ochre,1)),
      k?(i?'皱粒':'圆粒'):i?'矮茎':'高茎'],'高和矮都是茎高的表现。圆粒和皱粒是种子形状的表现，不能把高茎和圆粒放进同一列。');
  }
  peaCompare(['biology.suke-r354-pea-trait-and-state','在豌豆性状资料中区分比较项目和表现类别']);peaCompare(['biology.suke-r356-same-trait-two-forms','核对相对性状是否属于同种生物的同一特征']);
  pair(['biology.suke-r354-beetle-spots-and-background','把瓢虫的底色与色斑特征分开记录'],'瓢虫甲/瓢虫乙','鞘翅底色/色斑颜色',(i,k)=>[bug(0,1,.92,i?gold:red)+ring(k?10:-4,k?5:-12,7,k?sky:ivory),k?'黑色圆斑':i?'黄色底':'红色底'],'甲红底黑斑，乙黄底黑斑。底色不同并不说明色斑颜色不同。');
  pair(['biology.jishao-r357-trait-comparison','按同一项小麦性状整理不同的描述'],'小麦资料甲/小麦资料乙','产量记录/抗倒伏记录',(i,k)=>[
    wheat()+(i===k?ring(0,0,33):tag(0,0,91,'待核对',fog)),i===k?(i?'抗倒伏':'高产'):'缺此项记录'],'按产量应分高产与低产等，抗倒伏是另一项性质，不能替代产量资料。');
  add(['biology.trait-observation-consistent-definition','给生物性状设置可重复的观察判据'],'沿叶片长轴拖动测量终点。选择同一部位作起点，核对是否把叶柄也量进去。',[R('终点读数',3,10,9,'厘米'),C('起点',['叶基','叶柄端'])],(v,k)=>[
    at(183,64,leaf(0,0,12,4.46))+l(20,65,85,65,jade,5)+l(20,122,320,122,slate,2)+
      r(11,i=>l(20+i*30,122,20+i*30,136,ink,1)+t(20+i*30,150,i,ink,12))+l(k?20:80,52,k?20:80,118,orange,2,'3 3')+
      l(20+v*30,47,20+v*30,122,ochre,3)+grip(20+v*30,79,0,30)+tabs(1,k,['从叶基量','从叶柄端量']),
    '两条标记相差 '+(v-(k?0:2))+' cm。'+(k?'此时算入叶柄。':'核对终点是否到叶尖。'),'统一测叶片，不含叶柄。模型刻度以叶基约 2 cm、叶尖约 9 cm 为参照。']);
  pair(['science.compare-cat-and-rabbit-features-with-models','比较猫和兔的同一部位，用模型说明可能的作用'],'猫/兔','耳廓/足部',(i,k)=>[rabbit(0,9,.83,i?ivory:sand,!i)+ring(k?-12:17,k?25:-17,13),
    k?'可见足部':i?'耳廓较长':'耳廓较短'],'先比相同部位，耳廓有助于收集声音。图中的差别只能提出可能作用，不能据此给听力排序。');
  pair(['biology.suke-r356-two-nestlings','在相同发育时期比较雏鸡和雏鸽'],'雏鸡/雏鸽','出壳时/另一时点',(i,k)=>[bird(0,0,k&&i?1.04:.78,i?i&&k?slate:rose:gold,!i||k)+ring(-9,0,18),
    k?(i?'一月后记录':'仍为出壳时'):i?'绒羽稀少':'绒羽较多'],'时间与观察项均须相同。不能拿一月后的动作记录代替出壳时绒羽记录。');
  pair(['biology.r841.001','蛔虫与蚯蚓的体表差别'],'蛔虫/蚯蚓','外形/局部放大',(i,k)=>[k?lens(0,-3,27,b(-23,-11,46,21,i?'#bd7469':'#e0b889')+(i?r(5,q=>l(-19+9*q,-11,-19+9*q,10,ochre)):'')):worm(i),
    i?'体表可见许多环节':'未见明显分节'],'两者身体都较长，辨别时需要核对有无分节等细节。');
  pair(['science.bird-and-mammal-traits','用羽毛毛发和繁殖方式区分鸟与哺乳动物'],'鸟类图例/哺乳类图例','体表/繁殖记录',(i,k)=>[
    k?(i?r(2,h=>rabbit(-24+44*h,4,h?.42:.71)):ellipse(0,0,18,27,ivory,ochre)):i?rabbit(0,8,.82):bird(0,0),
    k?i?'家兔 · 胎生':'图中鸟 · 卵生':i?'毛':'羽毛'],'不要只按会不会飞判断。这里的繁殖记录只针对示例。');
  pair(['science.offspring-similarity-variation-record','用同类特征记录子代像亲代也有差异'],'亲代兔/子代兔','背毛/耳廓',(i,k)=>[rabbit(0,8,.86,i?paper:sand)+ring(k?18:-12,k?-19:9,17),k?'长耳':i?'白色':'浅棕色'],'按同一项目对照，子代可能与亲代有相同之处，也有差异。');
  pair(['science.check-one-shared-trait-against-every-animal-in-the-diagram','逐个核对动物图，把每种动物都有的特征写入共同栏'],'鸟/鱼','运动部位/共同结构',(i,k)=>[(i?fish(0,0,1.1):bird(0,0))+ring(k?i?19:22:-8,k?i?-4:-13:1,k?9:16),
    k?'都有眼睛':i?'鳍':'翅'],'共同栏只写所有已核对样本均有的特征。鸟和鱼有眼睛不能证明所有动物都有眼睛。');
  pair(['biology.test-universal-animal-claims-against-counterexamples-and-life-stages','用反例和生活阶段检验关于所有动物的概括'],'蝌蚪/成蛙','运动结构/生活阶段',(i,k)=>[
    i?frog(0,0,1.34):p('M-54-9Q-32 20-4 0Q-26 4-54-9',teal,ink)+ellipse(9,0,20,15,green,jade)+d(20,-6,4,ink),
    k?i?'成体':'幼体':i?'后肢发达':'有尾'],'要给概括加上生活阶段。成体的特征不能直接套给幼体。');
  pair(['biology.pep7u-example-versus-group','判断单一代表能说明的类群范围'],'兔/鱼','运动方式/体表',(i,k)=>[(i?fish(0,0,1.2):rabbit(0,9,.85))+ring(k?2:-15,k?0:12,15),k?(i?'示例有鳞':'有毛'):i?'游动':'跳跃'],
    '一个代表能展示自身特点，不能代替整个动物类群。');
  add(['science.ant-body-model-and-senses','观察蚂蚁身体并制作模型说明感知'],'点选腹、胸、头或触角。点图右侧的小模型加上或移去三对足，核对连接位置。',[C('观察',['腹','胸','头','触角'],1),C('装配',['缺足','装上三对足'])],(j,k)=>{
    const names=['腹部','胸部','头部','触角'],notes=['消化等活动','三对足着生处','有眼和触角','感知环境'];
    return [panel(9,8,222,148,ivory)+at(116,81,antPart(j,k),1.8)+r(4,i=>tap(0,i,d([62,115,157,200][i],81,20,'transparent')))+
      tap(1,1-k,panel(238,8,114,148)+at(294,53,antPart(-1,!k),.78)+txt(294,101,k?'取下足':'补齐足',104)+txt(294,132,notes[j],105,jade,13))+
      tabs(0,j,names),names[j]+' · '+notes[j]+'。'+(k?'六条足都接到胸部。':'模型还缺三对足。'),'蚂蚁身体分头、胸、腹三部分。头部有一对触角，胸部长三对足。'];
  });
  add(['science.sort-and-check-fossil-model-bones','按形状试拼骨架，并检查还缺哪些骨片'],'点图放入或取下骨片。另点右侧对照图旋转腿骨，观察两端是否对接。模型按骨片组简化。',[C('头骨',['缺失','就位'],1),C('肢骨',['缺失','方向相反','对齐']),C('尾部',['缺失','就位'],1)],(h,v,z)=>{
    const bone=()=>d(0,-18,5,ivory,ochre)+d(0,23,8,ivory,ochre)+b(-3,-17,6,39,ivory,1,ochre);
    const count=(1-h)+(v===0)+(1-z);
    return [panel(9,9,237,148,night)+p('M27 68L80 58L138 64L217 94M123 64L123 121','none',slate,4)+r(7,i=>at(81+9*i,58+i,p('M0 0Q10 12 2 29','none',ivory,3)))+
      tap(0,1-h,b(17,26,63,60,'transparent')+p('M27 63L43 40L70 48V66L53 76L30 74Z',h?sand:slate,paper,1.4)+d(54,54,6,night))+
      tap(1,(v+1)%3,b(88,65,69,78,'transparent')+d(123,80,6,slate,paper)+d(123,121,9,slate,paper)+(v?at(123,98,bone(),1,v===1?180:0):''))+
      tap(2,1-z,b(152,46,86,85,'transparent')+r(7,i=>d(151+i*11,69+i*4,7-i*.7,z?sand:slate,paper)))+
      tap(1,(v+1)%3,panel(253,9,97,148)+txt(301,30,'肢骨',90)+at(301,77,bone(),1.16,v===1?180:0)+txt(301,140,['放入','旋转','取下'][v],86))+
      txt(180,181,'缺 '+count+' 组 · '+['待补肢骨','肢骨粗端未对齐','肢骨接合'][v],316),
      count?'尚缺 '+count+' 组骨片。':v===1?'数量齐备，肢骨粗细端未对齐。':'轮廓与关节对接，暂时支持这组拼法。','对照形状、数量和两端的连接关系。缺件时只能提出复原假设，不能把想象当作发现。'];
  });
  // Anatomical maps. Coordinates are only for pointing at structures.
  // Each coloured pointer is a location, not a biological rate or dose.
  function atlas(info,draw,records,note,initial=0,alternate=null){
    const table=records.split('|').map(q=>{const [a,x,y,detail]=q.split('/');return [a,+x,+y,detail]}),names=table.map(a=>a[0]);
    add(info,'点图中部位定位，或拖动下方游标逐项看。点放大窗切换局部观察与说明。结构比例和连线均为示意。',[
      R('定位',1,table.length,initial+1,'处'),C('显示',['局部','说明'])],(q,k)=>{
      const [label,x,y,noteHere]=table[q-1],id='n889-'+info[0].replace(/[^a-z0-9-]/gi,'-');
      const art=draw(q-1,k),parallel=['三类营养物质','甲状腺','垂体','从汇入口'].some(s=>info[1].startsWith(s));
      const neighbours=parallel?'第 '+q+' 处':(q<table.length?'下一处 · '+names[q]:'本图末端');
      return [panel(7,7,198,147)+art+
        r(table.length,i=>{const [,a,h]=table[i];return tap(0,i+1,d(a,h,12,'transparent')+d(a,h,i===q-1?6:4,i===q-1?gold:paper,ink,1.5));})+
        ring(x,y,11)+
        tap(1,1-k,panel(211,7,142,147,ivory)+txt(282,29,q+' · '+label,129,jade,16)+
          (k?tag(282,60,127,neighbours,mint)+txt(282,103,noteHere,128,blue,15):
          '<defs><clipPath id="'+id+'"><circle cx="282" cy="79" r="37"/></clipPath></defs><g clip-path="url(#'+id+')">'+
            d(282,79,37,paper)+at(282-2*x,79-2*y,art,2)+'</g>'+d(282,79,37,'none',jade,2))+
          txt(282,140,k?'点此放大':noteHere,130,ink,14))+
        rail(0,q,1,table.length,176,31,292)+r(table.length,i=>i===q-1?'':tap(0,i+1,d(31+292*i/(table.length-1),176,10,'transparent')+d(31+292*i/(table.length-1),176,4,slate))),
        (parallel?'':[names[q-2],label,names[q]].filter(Boolean).join(' → ')+'。')+label+'：'+noteHere+'。'+(k?'可点右窗放大原图。':'放大窗追踪当前标记。'),alternate?alternate(q-1)+note:note];
    });
  }
  const digestive=()=>p('M64 20Q89 6 105 29V56','none',rose,10)+ellipse(71,18,19,6,sand,red)+
    p('M105 50C96 96 162 78 145 51Q134 37 128 48T105 50Z',rose,red,2)+
    p('M44 51Q58 28 91 51L80 69L45 66Z','#9e594a',ink)+
    p('M110 72H124Q147 78 125 81T86 81Z',gold,ochre)+
    line([[130,74],[135,81],[87,92],[87,96],[120,96],[120,105],[87,105],[87,114],[127,114],[127,122]],orange,7)+
    line([[128,122],[146,122],[146,85],[66,85],[66,125],[105,125],[105,142]],'#a26155',9)+
    arrow(63,64,86,93,blue,2.4)+arrow(111,80,92,93,blue,2.4);
  const digest='口腔/68/18/咀嚼混合唾液|食管/105/37/运送食物|胃/132/58/搅拌和消化|小肠/103/105/消化和吸收|大肠/65/114/吸收部分水|肛门/105/140/排出残渣';
  atlas(['science.digestion-path-sequence-model','沿消化道顺序区分食物实际经过的器官'],digestive,digest,'食物沿消化道前行。蓝色箭头表示消化液进入的方向，食物不会进入肝脏。',2);
  atlas(['science.digestive-organs-and-chewing','按顺序追踪消化器官并解释咀嚼变化'],digestive,digest,'咀嚼使食物与唾液充分混合，口腔中部分淀粉开始分解。食管承担运送。');
  atlas(['science.r835-old.007','食物经过的消化器官'],digestive,digest,'口腔、食管、胃、小肠、大肠属于食物经过的通道。肝和胰产生的消化液经导管汇入小肠。',3);
  atlas(['biology.r851.016','从汇入口区分食物通道和消化液通道'],digestive,'肝脏/59/52/分泌胆汁|胆汁汇入/86/93/进入小肠|胰腺/116/79/分泌胰液|小肠/104/105/与食物会合','按图中蓝箭头分两条来源核对。肝和胰分别分泌消化液，消化液单向汇入，不按定位号依次通过两种腺体。');
  atlas(['biology.r835.021','三类营养物质的消化部位与产物'],digestive,'淀粉/68/18/从口腔开始|蛋白质/131/58/从胃开始|脂肪/104/105/主要在小肠','三个标记分别代表三类营养物质，不是三者之间的转化。小肠是主要消化和吸收场所。',0,i=>['淀粉最终分解为葡萄糖。','蛋白质最终分解为氨基酸。','脂肪可分解为脂肪酸和甘油等。'][i]);
  const blood=()=>p('M105 15V40M105 39L76 53M105 39L136 53','none',slate,8)+
    r(2,i=>at(i?134:79,54,ellipse(0,0,21,28,'#f7cbc3',red)+r(7,a=>d(10*cos(a*.9),13*sin(a*.9),5,rose,ivory))))+
    p('M104 106C77 85 99 73 106 86C123 69 137 93 104 106Z',red)+
    line([[119,94],[170,94],[170,131],[105,131]],red,4)+line([[103,131],[40,131],[40,94],[95,94]],blue,4)+
    arrow(153,131,134,131,red)+arrow(40,115,40,96,blue)+arrow(94,89,75,74,blue)+
    line([[147,64],[145,70],[121,77]],red,3)+arrow(127,75,115,86,red)+
    r(6,i=>d(77+i*12,131,7,ivory,ochre));
  const ox='气道/105/22/空气进出|肺泡/136/49/气体交换|肺部血管/145/70/氧进入血液|心脏/107/92/推动血流|组织/105/131/获得氧';
  atlas(['science.lungs-to-blood-to-tissues-route','沿肺、血液和身体组织的示意图追踪氧的运送'],blood,ox,'氧在肺泡处进入血液，由循环送至组织。肺中的空气不会沿血管整团流动。',1);
  atlas(['science.junior-lung-and-tissue-exchange','区分通气、肺泡交换和组织利用氧'],blood,ox,'通气连接外界和肺，交换连接肺泡与血液。氧随血液到组织，细胞可利用氧。',2);
  atlas(['science.r835.118','氧从空气到身体各处的路线'],blood,ox,'氧气的去向要分气路和血路。红蓝表示血液含氧相对多少，并非真实血色。',3);
  atlas(['science.junior-blood-route-and-components','按循环路线和成分解释血液运输'],blood,'肺部/137/50/氧进入血液|左心/117/92/向全身送血|组织/105/131/交换物质|回心血管/41/101/返回心脏|右心/95/91/送血到肺','把肺循环与体循环首尾相接。示意图只标方向及含氧相对多少，省略具体瓣膜和血管分支。',1);
  const kidneys=()=>r(2,i=>at(i?149:60,44,p('M0-24C-29-31-35 15-11 24Q12 29 10 13Q-4 8 10-8Q20-20 0-24Z',rose,red,2),1,i?180:0))+
    p('M66 50Q82 61 88 103M143 50Q124 67 120 103M104 109V141','none',ochre,5)+ellipse(104,108,25,19,sand,ochre)+
    d(151,36,11,mint,teal)+p('M146 36q3-10 8 0t2 9l-7 9','none',red,3)+arrow(137,56,124,42,blue);
  atlas(['science.r835.035','尿液形成与排出的路径'],kidneys,'肾脏/59/43/形成尿液|输尿管/82/75/输送|膀胱/104/108/暂存|尿道/104/141/排出','肾脏负责形成尿液，膀胱暂存。不能把储存位置当成形成位置。');
  atlas(['science.junior-kidney-filter-return','根据物质去向区分滤过、重吸收与排尿'],kidneys,'肾单位/151/36/滤过|肾小管/138/55/部分物质重吸收|输尿管/127/78/输送尿液|膀胱/104/109/暂存|尿道/104/141/排出','上方局部符号简化表示滤过与重吸收。部分水等返回血液，剩余尿液沿排出通路前行。');
  const gland=()=>d(104,33,21,sand,ochre)+p('M77 74L64 104M133 74L145 104M94 110L88 140M115 110L122 140','none',slate,11)+
    b(77,59,56,58,sky,13,slate)+ellipse(104,28,15,10,rose)+d(105,40,5,plum)+
    p('M105 62Q86 42 92 69L106 66L119 70Q123 44 105 62',red)+ellipse(105,93,18,6,gold,ochre)+
    line([[106,44],[153,44],[153,122]],red,3)+l(118,62,153,62,red)+l(122,93,153,93,red)+arrow(153,121,129,133,red);
  const endocrine='垂体/105/40/分泌生长激素|甲状腺/105/62/参与调节代谢|胰岛/105/93/分泌胰岛素';
  atlas(['biology.r835.029','甲状腺激素与胰岛素的作用'],gland,endocrine,'三处分别看来源，红线表示物质可随血液运输，并非各腺体依次分泌。',1,j=>['生长激素参与生长调节。','甲状腺激素参与代谢及生长发育调节。','胰岛中的一部分细胞分泌胰岛素，参与降低血糖。'][j]);
  atlas(['biology.r843.002','垂体分泌的生长激素'],gland,endocrine,'定位脑下方的垂体，生长激素由垂体分泌。对照其他两处腺体的功能。');
  atlas(['science.r841.010','骨髓造血与无偿献血'],()=>p('M29 49H129M29 79H129','none',sand,20)+b(28,48,116,32,rose)+r(12,i=>d(40+i%6*14,57+14*Math.floor(i/6),5,i%4?red:ivory))+arrow(131,58,165,58,red)+p('M165 58V124H44','none',red,12)+r(4,i=>d(55+i*25,124,4,rose)),
    '骨髓/59/60/造血部位|血细胞/105/66/多种细胞|循环/165/99/随血流运输','骨髓是重要造血场所，无偿献血属于社会公益议题。结构图不能判断个人条件。');
  const ear=()=>p('M31 105Q14 55 34 34Q64 23 56 72Q82 87 50 112Q35 121 31 105Z',sand,ochre,2)+
    p('M38 65Q52 42 43 82L91 82','none',rose,10)+l(81,64,92,101,coral,4)+
    line([[85,70],[97,57],[111,72],[126,54],[133,74]],ochre,5)+
    p('M118 76C122 128 178 114 156 78C141 60 122 86 146 90','none',teal,7)+
    r(3,i=>ellipse(126+i*10,40+i*6,10,16,'none',blue,2))+l(157,83,193,74,gold,8);
  const auditory='耳郭/35/45/收集声波|外耳道/65/82/引导声波|鼓膜/86/81/随声波振动|听小骨/110/68/传递振动|耳蜗/145/100/产生神经信号|听神经/182/76/传向大脑';
  atlas(['science.ear-hearing-path-and-protection','按外耳中耳内耳追踪声音到大脑的路径'],ear,auditory,'听觉形成要经历外耳收集声波、中耳传递振动和内耳感受刺激，信息经听神经到大脑。',3);
  atlas(['science.follow-vibration-to-sound-and-auditory-signal','从振源、介质到听觉信号追踪传播'],ear,auditory,'声源的振动先通过介质传到耳。气体减少会改变传播条件，即便仍能看见振动。',1);
  atlas(['science.eye-vision-path-and-color-perception','沿瞳孔晶状体视网膜视神经解释视觉和物体颜色'],()=>d(108,81,57,paper,slate,3)+p('M130 31Q194 79 130 131','none',red,5)+
    ellipse(73,81,12,33,sky,blue)+l(53,46,53,71,jade,5)+l(53,91,53,116,jade,5)+
    line([[18,72],[74,66],[157,81]],ochre,2)+line([[18,90],[74,96],[157,81]],ochre,2)+l(162,81,191,81,gold,8),
    '瞳孔/53/81/光线进入|晶状体/74/64/折射光线|视网膜/155/82/感受光刺激|视神经/186/81/传向大脑','物体反射的光进入眼，在视网膜形成图像。大脑处理神经信息，形成包括颜色在内的视觉。');
  const arc=()=>d(108,47,28,sand,ochre)+r(6,i=>d(107+12*cos(i*pi/3),44+11*sin(i*pi/3),10,rose,coral))+
    ellipse(33,62,15,9,paper,ink)+d(33,62,6,blue)+arrow(49,61,79,48,blue)+
    arrow(124,68,163,88,red)+ellipse(163,104,22,14,rose,red)+
    r(4,i=>l(161+i*6,117,157+7*i,132+i,ochre,4));
  const response='感受器/33/62/获得信息|传入/64/54/传向中枢|中枢/106/43/处理信息|传出/147/80/传递指令|肌肉/162/111/执行动作';
  atlas(['science.sensory-brain-response-sequence','用感知、信号传递和动作解释对提示作出反应'],arc,response,'图中眼获得视觉信息，中枢处理后手指动作。未观察到反应时，不能把原因只归给肌肉。');
  atlas(['science.sensory-organs-stimulus-response','用感觉器官和反应解释对刺激的应答'],arc,response,'眼感受光。换成其他刺激需要核对相应的耳、鼻、舌或皮肤等感觉器官。',2);
  atlas(['science.junior-reflex-signal-path','区分反射弧的信号方向和效应器'],arc,response,'按功能看信号方向。效应器包含运动神经末梢和它支配的肌肉等；已记录到中枢活动仍不能保证动作完成。',3);
  const caterpillar=()=>r(6,i=>d(-25+i*10,5*sin(i),8,ivory,ochre))+d(26,-5,2,ink);
  const moth=()=>r(2,i=>at(0,0,ellipse(16,0,13,23,ivory,ochre),1,i?155:-25))+ellipse(0,0,5,20,sand,ink);
  const silkworm=[r(8,i=>ellipse(-22+i%4*14,9-15*Math.floor(i/4),6,5,ivory,ochre)),caterpillar(),ellipse(0,0,18,29,ivory,ochre)+ellipse(0,0,11,20,sand,ochre)+r(4,i=>l(-9,i*6-6,9,i*6-6,ochre,1)),moth()];
  const stages=(info,names,frames,observations,why,start=0)=>{
    const ns=names.split('/'),obs=observations.split('/');
    add(info,'点小图追踪时间记录，切换到相邻阶段对照。各图单独放大，间隔不代表实际时长。',[C('阶段',ns,start),C('画面',['局部','相邻对照'])],(j,k)=>{
      const h=j===ns.length-1?j-1:j+1,first=k?Math.min(j,h):j;
      return [r(k?2:1,i=>{const x=k?97+166*i:180,q=i+first;return tap(1,1-k,panel(x-(k?76:144),9,k?152:288,96,q===j?ivory:paper)+at(x,50,frames[q],k?1:1.06)+txt(x,94,obs[q],k?142:262,jade,14));})+
        (k?arrow(165,51,195,51):'')+r(ns.length,i=>{const x=12+336*(i+.5)/ns.length;return tap(0,i,panel(x-163/ns.length,114,326/ns.length,75,i===j?mint:paper)+at(x,143,frames[i],.68)+txt(x,181,ns[i],309/ns.length));}),
        ns[j]+' · '+obs[j]+'。'+(k?'相邻阶段：'+ns[h]+'，'+obs[h]+'。':''),why];
    });
  };
  stages(['science.silkworm-life-cycle-stages','按卵幼虫蛹成虫概括蚕的生命周期'],'卵/幼虫/蛹/成虫',silkworm,'卵粒/蚕/茧内为蛹/蚕蛾','从卵到幼虫再到蛹和成虫，形态差异明显，属于完全变态发育。',1);
  stages(['science.silkworm-rearing-conditions-and-hygiene','按蚕的生长阶段控制温度食物和卫生'],'卵期/幼虫期/蛹期/成虫期',silkworm,'记环境条件/核对摄食记录/茧与蛹有区别/观察成虫形态','比较现成养护日志时，环境、食物与卫生记录应注明所处阶段，不能混用。',2);
  stages(['science.recognize-human-development-across-life-stages','沿出生后的生活阶段比较生理变化'],'婴儿/儿童/青少年/成年/老年',[.53,.81,1.21,1.34,1.32].map((s,i)=>person(0,s*20,[gold,teal,blue,plum,slate][i],s)),
    '依赖照护/持续生长/发育节律不同/身高趋于稳定/身体机能会变化','图示只表示常见阶段，不能把某一年龄的身高当成每个人必有的标准。',2);
  pair(['science.junior-adolescent-health-privacy','区分青春期正常差异并尊重个人健康信息'],'虚构记录甲/虚构记录乙','时间线/资料边界',(i,k)=>[k?sheet(0,0,false):line([[-56,22],[-30,i?16:0],[10,i?0:-20],[58,-24]],i?blue:teal,4),
    k?'不公开个人信息':i?'变化较晚':'变化较早'],'发育的节律会不同，不公开同学的个人资料。需要帮助时可向可信任的成年人求助。');
  pair(['science.junior-virus-as-noncellular-model','区分病毒的宿主依赖性与细胞分裂'],'细胞图例/病毒图例','结构/证据范围',(i,k)=>[
    (i?d(0,0,20,plum)+r(10,a=>at(0,0,l(0,17,0,29,plum,4)+d(0,29,3,rose),1,a*36)):ellipse(0,0,39,26,mint,jade)+d(0,0,13,teal))+
    (k?ring(-26,9):''),k?'仅是一次观察':i?'无细胞结构':'有细胞结构'],'病毒依赖宿主细胞，与细胞自身的分裂不同。图示未按比例绘制，单次观察无法判断数量变化过程。');
  stages(['science.junior-early-nutrition-timeline','沿受精、胎盘交换和出生建立发育时序'],'受精/出生前/出生后',[d(0,0,20,sand,ochre)+d(-6,-4,5,orange),
    b(-5,-30,10,59,rose)+r(2,i=>ellipse(i?30:-30,0,18,24,'none',i?blue:red,3))+arrow(-16,4,16,4,teal),
    person(0,19,orange)+arrow(-49,0,-18,0)],
    '发育的起点/胎盘是交换界面/营养途径改变','出生前可经胎盘进行物质交换，母体和胎儿的血液通常各自循环。出生后气体交换与营养获取路径发生变化。',1);
  // Plant observation notebook. Example results are not inferred for a
  // comparison whose conditions have changed.
  const seed=(x,y,q=0)=>at(x,y,ellipse(0,0,16,11,sand,ochre,1.8)+ellipse(7,0,5,6,ivory,ochre)+
    (q?p('M8 4Q19 7 12 18T18 27','none',jade,3):''));
  const fruit=(x,y)=>at(x,y,d(0,0,22,rose,red,2)+leaf(10,-20,-18,.49)+ellipse(0,0,7,13,sand,ochre));
  const frond=(x=0,y=0)=>at(x,y,l(0,-33,0,32,jade,3)+r(6,i=>leaf(-10,-23+i*8,210,i*.052+.32)+leaf(10,-23+i*8,-25,.32+i*.052)));
  const bud=()=>crop(0,29,39)+flower(0,-18,rose,.61);
  const plantSteps=[seed(0,0),seed(0,-10,1),sprout(0,23),bud(),fruit(0,6)];
  stages(['science.plant-life-sequence-dated-record','用连续日期证据排列发芽生长开花结实的阶段'],'种子/萌发/幼苗/开花/结果',plantSteps,'起始记录/幼根伸出/出现叶片/可见花瓣/观察果实','以同株连续日期记录排顺序，株高或单张照片不能代替时间证据。',2);
  stages(['science.plant-life-cycle-and-organ-groups','区分营养繁殖器官并概括植物生命周期'],'种子/萌发/幼苗/开花/结果',plantSteps,'繁殖器官/根开始生长/根茎叶生长/花是繁殖器官/果实包被种子','根、茎和叶是营养器官；花、果实和种子是繁殖器官。个体还会经历衰老。',3);
  stages(['science.pot-planting-and-care-record','按顺序栽种植物并做持续养护记录'],'起点/生长/发育/结果',[seed(0,0),sprout(0,23),bud(),fruit(0,6)],'记录种类日期/记录叶片变化/记录开花时点/整理连续观察','按同一对象和观察标准写养护日记，缺测日期保留缺测。');
  pair(['science.separate-plant-height-and-development-in-a-dated-record','株高相同时用形态记录区分生长阶段'],'植株甲/植株乙','株高/形态',(i,k)=>[
    crop(0,31,52)+(i?flower(0,-20,rose,.5):leaf(7,-19,0,.4))+(k?ring(0,-19,17):l(39,-21,39,31,blue,3)),k?i?'可见花':'仅见叶':'示例高度相近'],'株高相似时，要再观察花和果实等形态。');
  pair(['biology.choose-comparable-reproductive-structures-for-flowering-plant-classification','为被子植物分类选取可比较的花、果实和种子记录'],'资料甲/资料乙','花/果实/种子',(i,k)=>[k===0?flower(0,0,i?plum:rose):k===1?fruit(0,4):seed(0,0),['花部记录','果实记录','种子记录'][k]],'用相同部位和相同项目比较。仅有叶片照片不能证明没有花，颜色或地点不能代替结构比较。');
  pair(['biology.r851.012','从种鳞和果皮区分两种包被'],'松/桃','外层结构/种子位置',(i,k)=>[
    (i?fruit(0,5):p('M-35-25Q4-44 34 21Q-7 47-35-25Z',sand,ochre,2)+ellipse(-6,0,9,14,ochre))+
    ring(i?k?0:19:k?-6:-24,k?1:-10,k?15:10),k?i?'果皮以内':'种鳞表面':i?'果皮':'种鳞'],'松的种子裸露在种鳞上，桃的种子由果皮包被。要查周围结构的来源。');
  const fernPair=(info,why)=>pair(info,'蕨类示例/开花植物','外形/繁殖记录',(i,k)=>[
    k?i?seed(0,0):frond()+r(6,h=>d(14,-20+h*8,3,ochre)):i?bud():frond(),k?i?'种子':'孢子囊群':i?'有花':'蕨叶'],why);
  fernPair(['biology.use-habitat-specific-records-to-explain-why-different-plant-life-strategies-can-coexist','用分栖息地的现成记录解释种子植物与不结种子植物共存'],'在调查范围内，阴湿处观察到蕨类，另一处观察到种子植物，支持两者可在不同小环境共存。');
  fernPair(['science.r835.034','孢子植物与种子植物的区分'],'示例蕨类以孢子繁殖，另一份记录里有种子。不能仅凭暂时没有看到花就归为孢子植物。');
  fernPair(['science.plant-classification-visible-multiple-traits','使用可复核的多项结构特征给植物分组'],'把叶形线索与繁殖结构记录合并，避免仅按颜色或高度分组。');
  pair(['science.match-unusual-leaves-with-documented-growing-places','用观察记录和资料核对奇特叶的生长环境'],'宽叶图/针叶图','形态/环境资料',(i,k)=>[
    (i?r(9,h=>at(0,14,l(0,0,2,-36,jade,3),1,h*16-64)):leaf(0,0,0,1.7))+(k?i?sun(46,-14,8):cloud(41,-14,.62):''),
    k?'需对应地点记录':i?'细长':'宽展'],'叶形可以提出环境问题，不能仅凭外形确定产地或降雨量。');
  pair(['biology.horticulture-season-form','比较园艺资料中花期和株形两类信息'],'园艺甲/园艺乙','花期/株形',(i,k)=>[
    at(0,28,tree(0,0,i?1.36:1.08))+(k?'':flower(6,-9,i?plum:rose,.64)),k?(i?'较高':'较矮'):i?'示例春季':'示例冬季'],'“隆冬”是时间信息，树冠形状与枝条走向描述外形。');
  pair(['biology.dormancy-versus-death-evidence','用恢复记录辨别休眠与失去活力'],'先期记录/后期记录','外观/幼根',(i,k)=>[seed(0,-6,i)+(k?ring(14,10):''),i?'幼根伸出':'暂未萌发'],'后期萌发直接支持种子仍有活力。短期没有萌发不能单独当作已经死亡的证据。');
  pair(['biology.hypothesis-or-report','从种子萌发材料分清问题、假设和已知事实'],'记录甲/记录乙','计数/解释',(i,k)=>[r(4,n=>at(-36+n*24,-5,seed(0,0,n<2+i),.56))+(k?tag(0,-25,88,'原因？',gold):''),k?'尚待核验':(i?3:2)+' 枚有幼根'],'计数是观察事实。询问差异的原因是问题，提出可能原因是假设，仍需检验。');
  pair(['biology.north-r358-seed-questions','把种子自身的问题和环境问题分开'],'种子内部/周围环境','定位/核对条件',(i,k)=>[
    (i?sun(-32,-5,13)+cloud(26,-5,.84):at(0,0,seed(0,0),2.5))+(k?ring(i?-32:17,0,18):''),i?'外界温度等':'种子内的胚'],'胚的状况属于种子自身条件，气温、光照和水分来自外界。');
  pair(['biology.respiration-germinating-seeds-evidence','用成组观测核验萌发种子的呼吸作用'],'对照记录/萌发记录','氧变化/温度变化',(i,k)=>[
    seed(-35,-6,i)+(k?b(19,-28,9,48,sky)+b(19,i?-17:0,9,i?37:20,rose)+d(23,21,8,red):r(i?5:9,h=>d(4+16*(h%3),-18+16*Math.floor(h/3),5,sea,blue))),
    k?(i?'例中温度上升':'变化很小'):i?'氧减少':'参考水平'],'课堂趋势示意。萌发种子有氧呼吸消耗氧，释放的能量有一部分表现为升温。需用对照排除其他原因。');
  add(['biology.compare-the-effect-of-light-on-germination-within-each-listed-species','在各物种内部比较有光和无光的发芽率'],'点两组柱形，在同一物种内对比，再看两种子对光的响应是否相同。原题虚构记录。',[C('种子',['甲','乙']),C('对照',['有光','无光'])],(j,k)=>{
    const values=[[82,84],[78,19]];
    return [r(2,i=>tap(0,i,panel(10+i*175,7,165,145,j===i?ivory:paper)+t(93+i*175,28,i?'种子乙':'种子甲')+
      r(2,n=>{const h=values[i][n],x=55+i*175+n*72;return b(x-22,122-h*.83,44,h*.83,n===k?teal:sea,3)+t(x,116-h*.83,h+'%',ink,13)+t(x,142,n?'无光':'有光');})))+tabs(1,k,['有光','无光']),
      '当前 '+values[j][k]+'%。该种子两组相差 '+Math.abs(values[j][0]-values[j][1])+' 个百分点。','甲相差 2 个百分点，乙相差 59 个百分点。不能用不同物种之间的差异代替同物种对照。'];
  });
  add(['biology.separate-late-germination-from-confirmed-seed-death-in-a-cohort','读多年萌发记录时区分尚未萌发和已经死亡'],'同一批 100 枚种子。点方阵切换年度，点图例核对累计和状态未知。',[C('时间',['第一年','第二年']),C('分类',['已萌发','已腐烂','待定'])],(j,k)=>{
    const n=j?23:8,a=[n,12,88-n],colors=[teal,orange,fog];
    return [tap(0,1-j,r(100,i=>{const q=i<n?0:i<n+12?1:2;return d(22+16*(i%10),17+16*Math.floor(i/10),6,colors[q],q===k?ink:paper,1.2);}))+
      r(3,i=>tap(1,i,tag(260,32+47*i,150,['已萌发','已腐烂','待定'][i]+a[i]+' 枚',i===k?gold:sky)))+tabs(0,j,['第一年','第二年']),
      '累计萌发 '+n+' 枚，第一年确认腐烂 12 枚，状态待定 '+a[2]+' 枚。图中按类别重排。','第二年另有 15 枚首次萌发，累计为 23%。没有新增腐烂记录，待定不能写为死亡。'];
  });
  const comparison=(info,first,second,why,view=0)=>{
    const [a,x,y]=first.split('/'),[b1,m,n]=second.split('/');
    add(info,'甲组保持原样，点乙组两处条件逐项改变。比较能否把差异归到一个因素。没有结果记录时不推断方向。',
      [C(a,[x,y],1),C(b1,[m,n])],(j,k)=>{
      const icon=(i)=>view===0?crop(0,22,40)+pot(0,19,.61):view===1?seed(0,0):view===2?leaf(0,0,0,1.56):view===3?at(0,0,worm(),.71):view===4?bud():l(0,25,0,-24,jade,3)+leaf(-11,-11,205,.58)+(i&&j?leaf(11,-16,-25,.55):'');
      const mark=(key,changed)=>{
        switch(key){
          case '温度':return b(-4,-22,8,40,fog)+b(-4,changed?-18:1,8,changed?36:17,red)+d(0,19,7,red);
          case '水分':case '含水':case '湿度':return r(changed?3:1,h=>d(0,15*h-13,5,sea,blue));
          case '光照':case '照明':case '环境':return changed?at(0,0,cloud(0,0),.56):sun(0,0,7);
          case '氧气':case 'CO₂':case '目标盐':return r(key==='CO₂'?changed?5:2:changed?1:5,h=>d(h%2?6:-4,h*9-18,4,plum));
          case '水草':return changed?l(-8,-8,8,8,red,3):sprout(0,12,.53);
          case '种子':return at(0,0,pea(0,0,!changed),.5);
          case '酸度':return b(-6,-20,12,40,changed?orange:gold);
          case '时间':case '读数':return b(-14,-15,28,30,paper,4,teal)+txt(0,5,changed?(key==='时间'?5:14):(key==='时间'?3:7),25);
          default:return r(changed?2:1,h=>leaf(0,h*14-8,0,.49));
        }
      };
      return [r(2,i=>{
        const u=j&&i,z=k&&i,X=94+i*172;
        return panel(X-81,7,162,184,i?ivory:paper)+t(X,27,i?'乙 · 可调':'甲 · 基准')+at(X,64,icon(i),.85)+tap(0,1-j,at(X-55,64,mark(a,u)))+tap(1,1-k,at(X+55,64,mark(b1,z)))+
        tap(0,1-j,tag(X,119,149,a+' '+(u?y:x),u?gold:sky))+
        tap(1,1-k,tag(X,161,149,b1+' '+(z?n:m),z?gold:mint));
      }),j+k===1?'只有'+(j?a:b1)+'不同。':j+k?'两项都变了，无法单独区分各项作用。':'没有形成差异。',why+' 该图只核对比较条件。'];
    });
  };
  comparison(['biology.germination-oxygen-water-temperature','按对照证据判断种子萌发的环境条件'],'温度/较低/较高','氧气/相同/不足','若要区分温度，氧气条件须一致。',1);
  comparison(['biology.plant-project-hypothesis-check-after-confounding','把栽培项目中的成组差异拆成可检验假设'],'光照/较多/较少','水分/较多/较少','观察土壤水分的影响，需要保留这一项差异，统一光照。');
  comparison(['biology.acid-deposition-seedling-model-reading','用对照和酸度记录解读酸性降水的模拟影响'],'酸度/pH 6/pH 5','时间/第 3 天/第 5 天','原模拟降水档案应同时保留 pH 和同一时点的生长记录。');
  comparison(['biology.audit-carbon-dioxide-as-the-only-changing-factor-in-a-given-plant-record','检查给定光合记录是否只改变了二氧化碳条件'],'CO₂/读数甲/读数乙','照明/较短/较长','考察二氧化碳时保持照明时长等条件相同。',2);
  comparison(['biology.light-comparison-material','从对照资料中找出真正改变的光照条件'],'光照/有光/无光','水草/有/无','如果同时改变水草有无，不能把差异只归于光照。',2);
  comparison(['biology.cutting-comparison-records','检查扦插记录中的比较条件'],'留叶/1 片/2 片','读数/第 7 天/第 14 天','要比较叶片数与生根的关系，应使用相同观察时段。',5);
  comparison(['science.seed-selection-sowing-and-germination-record','选种播种并记录发芽和养护变量'],'种子/甲类/乙类','含水/少/多','先记种子种类和养护条件，再按日期记录萌发。',1);
  comparison(['science.plant-growth-condition-comparison','从养护记录比较植物生长的条件'],'照明/相同/较弱','水分/少/多','比较光照前要查两份记录的水分是否相同。');
  comparison(['science.r835.076','温度不同，种子发芽快慢会一样吗'],'温度/温暖/凉爽','种子/同批/另批','要看发芽快慢，除了温度外保持种子来源等相同，按时间对齐记录。',1);
  comparison(['science.control-variables','为公平比较只改一个条件'],'水分/一份/两份','光照/相同/不同','让比较公平，一次只留下要研究的条件不同。');
  comparison(['science.earthworm-and-animal-environmental-response','用蚯蚓实验说明动物对光湿和温度的反应'],'环境/明亮/遮光','湿度/较低/较高','蚯蚓的分布需要对照明暗、干湿和温度。本例取温度相同，只读课堂资料。',3);
  const berryCrop=i=>crop(0,32,48)+(i?fruit(0,-7):flower(0,-16,rose,.65));
  pair(['biology.separate-small-mineral-requirement-from-absence-of-biological-effect','用植物发育记录说明需要量少的无机盐也可能不可缺少'],'营养记录甲/营养记录乙','早期株高/开花后',(i,k)=>[
    k?berryCrop(!i):crop(0,29,52),k?i?'未见果实':'观察到果实':'早期相近'],'如果两组只差某种微量成分，开花后的差异值得追踪。早期一样高不能说明以后不需要它。');
  comparison(['biology.mineral-nutrient-growth-control','用生长记录检验特定无机盐是否限制植株'],'目标盐/有/缺少','光照/一致/较弱','同一时期的生长资料需要和单一条件差异对照。不能只凭黄叶定因。');
  pair(['biology.mineral-symptom-scope','把叶片外观线索与缺素判断分开'],'叶片甲/叶片乙','观察颜色/检查光照',(i,k)=>[
    leaf(-9,6,0,1.55,i?gold:green)+(k?i?cloud(31,-14,.72):sun(35,-14,9):''),k?i?'光较弱':'光较强':i?'偏黄':'绿色'],'叶色可以直接记录。若无机盐与光照同时改变，就无法仅凭这一组证据确定原因。');
  pair(['biology.north-r358-read-mineral-table','把无机盐表中的作用与缺乏表现分栏'],'含氮无机盐/含钾无机盐','作用示意/缺乏表现',(i,k)=>[
    at(0,0,crop(0,28,52,k&&!i?gold:green),1,i&&k?-28:0)+ring(i?0:14,i?12:-13,12),
    k?i?'可能茎秆弱':'可能叶黄':i?'支持茎秆健壮':'促进茎叶生长'],'需要区分作用与缺乏表现，单一外观可能有多种成因。');
  const plot=(x,y,n)=>at(x,y,pot(0,20,.71)+l(0,19,0,-23,jade,3)+r(n,i=>leaf(i%2?11:-11,7-10*i,i%2?-25:205,.57)));
  function growthLog(info,note){
    add(info,'点同一植株的日期照片，再切换记录栏目。示例日记保留一次缺测。',[C('日期',['第 1 天','第 4 天','第 7 天']),C('栏目',['叶片数','测量位置','环境'])],(j,k)=>[
      r(3,i=>tap(0,i,panel(10+i*115,10,109,143,j===i?ivory:paper)+t(64+i*115,34,'第 '+(1+i*3)+' 天')+
        (i===1?sheet(179,81):plot(64+i*115,81,i+2))+
        (k===1&&i!==1?l(24+i*115,100,24+i*115,58,blue,3):'')+
        txt(64+i*115,141,i===1?'未观察':[i+2+' 片','同一基准','同窗台'][k],101)))+tabs(1,k,['叶片数','测量位置','环境']),
      j===1?'当天没有照片和数据，状态未知。':'照片中有 '+(j+2)+' 片叶。示例以土面为测量基准。',note+' 第 1、7 天相差 2 片，中间日没有记录。']);
  }
  growthLog(['biology.plant-project-comparable-growth-record','用统一时点和指标记录栽培项目的生长'],'同一时点、同一基准、同一指标才能比较。');
  growthLog(['science.r835.055','从新叶看生长环境'],'长出新叶是观察期内的生长证据。要判断环境是否合适，还应记录水和光。');
  pair(['biology.specify-an-organism-and-an-observable-comparison-in-a-nature-question','给自然现象的问题补上观察对象和比较项'],'第一次/第二次','看树冠/统计红叶',(i,k)=>[
    r(6,j=>leaf(-35+j%3*35,Math.floor(j/3)*24-13,-16,.66,j<=i*2?red:k?fog:green)),k?(i?'3 / 6':'1 / 6'):'同枝六片叶'],'限定同一枝条、两个时点和同一个分母，问红叶占比怎样变。不能推断整片树林。');
  pair(['biology.use-a-fern-habitat-clue-without-inferring-an-exact-site-soil-value','依据芒萁图注提出待核的土壤环境判断'],'植物图注/土壤记录','地点/证据',(i,k)=>[
    i?sheet(0,0,k):frond(),k?i?'需实测 pH':'芒萁为线索':'图示采样区'],'常见的环境关联可以提出酸度假设。图注不能提供实际土壤读数，更不能证明整块地均匀。');
  pair(['biology.pep7u-hypothesis-question-match','识别科学故事中提问与假设的对应关系'],'地块甲/地块乙','开花时点/温度假设',(i,k)=>[
    (i?bud():sprout(0,23))+(k?tag(39,-15,49,'温度?',sky):''),k?'还需温度资料':i?'已开花':'未见花'],'同一时点的开花差异可提出问题。气温不同只是可能解释，应再核对气温和其他条件。');
  const pond=(j,k)=>b(-66,2,132,31,sky,2)+tree(-45,7,.94)+bird(5,1,.55,sand)+(j?bird(46,8,.49,sea):'')+
    r(3,i=>l(-11+22*i,22,4+22*i,22,sea,1.7))+(k?ring(5,1,18):'');
  pair(['biology.bird-poster-record','给爱鸟宣传配上有地点和行为证据的图说'],'池边记录/枝头照片','地点/行为',(i,k)=>[
    i?l(-61,24,60,12,ochre,6)+bird(0,2,.75,sand)+(k?ring(0,17,12):''):pond(0,k),
    k?i?'停在树枝上':'水面活动':i?'枝头':'池边'],'图说应保留地点与可见行为。单张停栖照片不能证明有长期巢址。');
  pair(['biology.pond-visible-evidence','用可见特征支持池塘生物记录'],'池塘画面/局部观察','找动物/看水面',(i,k)=>[
    pond(1,i)+(k?ring(-16,21,13):''),k?'波纹不可重复计数':'两只水鸟'],'画面可见树木和水鸟，倒影不另计为个体，水下情况不能凭波纹猜测。');
  pair(['biology.pep7u-discussion-hypothesis-role','识别讨论材料里有待检验的解释'],'塔下/附近岸边','观察/可能原因',(i,k)=>[
    i?pond(1,k):at(-36,2,circuitSymbol('电网'))+bird(18,6,.73)+(k?tag(32,-22,71,'觅食？',sand):''),k?'仍待验证':i?'岸边见鸟':'塔下见鸟'],'观察地点可核对，但觅食等原因需要行为证据。');
  pair(['biology.north-r354-question-before-idea','给自然笔记中的疑问与暂时解释分别加标签'],'原观察点/附近果园','所见/猜测',(i,k)=>[
    i?tree(0,23,1.27)+r(3,z=>d(-10+z*9,-8,4,red))+(k?t(41,-9,'?',ochre,28):''):pond(0,k),
    i?(k?'鸟是否到这里？':'只见果树'):'水边有鸟'],'鸟可能到果园是解释，不能当成已经确认的去向。');
  pair(['biology.jishao-eight-upper-project-question','辨认跨学科项目中需要继续查证的问题'],'模型图/资料图','对齐编号/核对标注',(i,k)=>[
    bud()+ring(12,-1,11)+tag(43,-16,46,i&&k?'叶片':'①',sky),i&&k?'有图例对应':'只有编号'],'带有标注的图可以支持位置与名称对应。仅有照片、编号或出版年份，不能解释模型重点。');
  function namesake(info,kind){
    const names=['物种','学名','地点'],a=kind===0?['人','Homo','sapiens']:['豌豆','Pisum','sativum'];
    add(info,'点标牌的不同栏目。再切换编目方法，核对别名和地点是否都能用来计数物种。',[C('栏目',names,1),C('编目',['正式名','另一条记录'])],(k,j)=>{
      const fields=[j?'地方称呼乙':a[0],a[1]+' '+a[2],j?'乙地记录':'甲地记录'];
      return [panel(10,10,117,143,ivory)+(kind?at(68,80,bud(),1.62):person(69,127,teal,2.12))+
        r(3,i=>tap(0,i,tag(240,33+i*46,210,fields[i],k===i?gold:fog)))+
        tabs(1,j,['正式名','另一条记录']),
        names[k]+'栏：'+fields[k]+'。'+(k===1?'首词 '+a[1]+' 是属名。':'再看学名是否相同。'),
        '本例两份标牌均为 '+fields[1]+'。属名和种加词共同组成种的学名。地点和别名另记，不能当作不同物种。'];
    });
  }
  namesake(['biology.scientific-binomial-genus-and-specific-epithet','以双名法读出属名和完整种名'],0);namesake(['biology.pep7u-specimen-site-label','分开读取标牌上的物种名称和地理信息'],1);namesake(['biology.pep7u-species-synonym-index','理解统一名称与分类对查找资料的作用'],1);namesake(['science.biodiversity-classification-and-naming','用调查卡和多项特征给生物分类并认识学名'],1);
  pair(['science.distinguish-animal-contact-from-detection-evidence','用接触和反应的不同证据解释动物怎样利用周围环境'],'鲫鱼片段甲/鲫鱼片段乙','尾鳍/鳃盖',(i,k)=>[
    fish(i?0:14,0,1.33)+ring(k?i?8:22:i?-40:-26,0,13),k?(i?'鳃盖开合':'需另核对'):i?'未前游':'摆尾前游'],'尾鳍摆动与前游可对照，口和鳃盖开合属于另一类运动，不能因停在原处就认定一切活动停止。');
  pair(['science.observe-animals-without-disturbance','选择对动物干扰小的观察方式记录自然行为'],'远处观察/叶片被挪动','原场景/随后',(i,k)=>[
    bug(i&&k?39:0,10,.59)+leaf(i&&k?-29:2,-8,i&&k?-38:-8,1.48),i&&k?'动物移动':'叶片仍在原处'],'干扰后快速移动不代表干扰前也在快速移动，优先使用不干扰的记录。');
  pair(['science.animal-senses-match-stimulus','用动物行为的前后线索判断它感知到了什么'],'帘后有声/单张照片','线索/观察动物',(i,k)=>[
    (i?seed(-35,3):b(-49,-29,22,58,plum)+wave(-26,0,21,2,6))+
      at(29,0,ellipse(0,0,17,20,sand,ochre)+ellipse(-13,6,17,9,sand,ochre)+d(-27,3,4,ink)+d(-6,-6,3,ink)+ellipse(14,5,8,17,ochre),1,k&&!i?-24:0),i?'食物可见':k?'随声音转头':'帘后声音'],'不透明帘后有声音，转头时刻可与声音对照。单张接近食物的照片不能确认只靠嗅觉。');
  // Ecological links refer to the depicted objects. An arrow in an
  // interaction plate follows the action, not a food-chain energy arrow.
  function ecology(info,names,arts,links,why){
    add(info,'点画面中的对象选择一组关系，开关记录层，检查哪些关系有证据。此图箭头按记录所述方向。',[C('观察关系',links.map(a=>a[0])),C('依据',['只看对象','叠加连线'],1)],(i,k)=>{
      const pos=[[67,66],[289,66],[177,126]],active=links[i];
      const connect=(x,y)=>{
        const [u,v]=pos[x],[a,h]=pos[y],f=37/Math.hypot(u-a,v-h);
        const gap=active[2].some(r=>r[1]===x&&r[0]===y)?7:0,dx=(h-v)*f*gap/37,dy=(u-a)*f*gap/37;return arrow(u+(a-u)*f+dx,v+(h-v)*f+dy,a+(u-a)*f+dx,h+(v-h)*f+dy,red);
      };
      return [panel(8,9,344,151,mint)+r(3,j=>{const [x,y]=pos[j];return tap(0,links.findIndex(g=>g[1].includes(j))===i?(i+1)%links.length:Math.max(0,links.findIndex(g=>g[1].includes(j))),
        d(x,y,32,active[1].includes(j)&&k?ivory:paper)+at(x,y,arts[j],.75)+txt(x,j===2?93:28,names[j],108));})+
        (k?active[2].map(z=>connect(...z)).join(''):'')+tabs(0,i,links.map(q=>q[0]),181),
        k?active[3]:'只见同一场景，尚不能据此确认相互作用。',why];
    });
  }
  ecology(['biology.life-support-model-light-gas-material','用系统图核验生物再生生命保障模型'],['光照','舱内成员','植物'],[sun(0,0),person(0,22,blue),sprout(0,25)],
    [['能量',[0,2],[[0,2]],'光是绿色植物持续进行光合作用的重要输入。'],['气体',[1,2],[[1,2],[2,1]],'图示两者间可能的物质交换方向。']],
    '人和植物都进行呼吸作用。要核对氧气和二氧化碳的变化，不保证舱内自动达到平衡。');
  ecology(['biology.show-a-city-ecosystems-external-supply-as-a-boundary-crossing','给城市生态系统概念图补上外部供给箭头'],['郊外水库','城外农田','城内学校'],[glass(0,0,sea),wheat(),b(-31,-20,62,47,sky,3,ink)+r(3,i=>b(-22+i*16,-12,9,14,blue))],
    [['供水',[0,2],[[0,2]],'城外水库向城区供应水。'],['食物',[1,2],[[1,2]],'示例农田向城区供应食物。']],
    '两条连线都跨越城市边界。学校和房屋在城内并不意味着水和食物都来自城内。');
  ecology(['biology.find-the-return-link-that-completes-a-material-loop-in-a-case-description','根据案例文字在物质路线里找出回到起点的一步'],['树园','昆虫环节','鱼塘'],[tree(0,20),bug(0,0),fish(0,0)],
    [['直链',[0,1,2],[[0,1],[1,2]],'只记录从树园经昆虫环节到鱼塘。'],['部分返回',[0,1,2],[[0,1],[1,2],[2,0]],'补上从鱼塘返回树园的物质路径。']],
    '题给部分物质回到起点，不表示全部回收或能量也循环。');
  ecology(['biology.biotic-relationships-from-outcomes','按受益与资源关系区分捕食、竞争与合作'],['甲鱼类','乙鱼类','有限食物'],[fish(0,0),fish(0,0,1,sand),worm()],
    [['取食甲',[0,2],[[0,2]],'甲取食该类食物。'],['取食乙',[1,2],[[1,2]],'乙也利用这一资源。'],['叠加',[0,1,2],[[0,2],[1,2]],'食物有限时，两者争用同一种资源。']],
    '两类鱼之间有竞争关系。鱼与被取食对象是另一组关系。');
  ecology(['biology.label-cooperation-and-feeding-as-different-relational-edges-in-one-scene','在同一自然场景里分开标注协作与摄食'],['鸟甲','鸟乙','昆虫'],[bird(0,0),bird(0,0),bug(0,0)],
    [['配合',[0,1],[[0,1]],'同种鸟共同把食物带回巢。'],['取食',[0,2],[[0,2]],'鸟甲取食昆虫。']],
    '协作发生在共同完成任务的个体之间，捕食发生在取食者与猎物之间。');
  ecology(['biology.keep-neighbor-shelter-and-shared-prey-competition-separate-in-a-web','把邻巢的庇护作用和共同猎物的竞争分开'],['守巢鸟','邻巢鸟','另一捕食者'],[bird(0,0,1,paper),bird(0,0),rabbit(0,6,.86,slate,true)],
    [['庇护',[0,1],[[0,1]],'守巢行为可能使邻巢受侵扰减少。'],['争食',[0,2],[[0,2]],'资料另有两者争取有限猎物的记录。']],
    '从邻巢获益不能推出所有对象都合作。第三个侧影只示意另一类取食者。');
  ecology(['biology.predation-teamwork-evidence','从谁吃谁和谁共同搬运辨别生物关系'],['瓢虫','蚂蚁群','蚜虫'],[bug(0,0),at(0,-12,antPart(),.45)+at(0,12,antPart(),.45)+ellipse(0,0,7,5,sand,ochre),ellipse(0,0,19,13,green,jade)+d(16,-6,7,jade)],
    [['捕食',[0,2],[[0,2]],'瓢虫以蚜虫为食。'],['协作',[1],[],'同巢蚂蚁合力搬运一粒种子。']],
    '不能把两种行为并为同一关系。协作由两个个体共同完成一项任务来判断。');
  ecology(['biology.name-the-shared-limited-resource-before-classifying-intraspecific-competition','说明同种个体争用的资源后再判断种内竞争'],['同种个体甲','同种个体乙','有限食物'],[bird(0,0),bird(0,0),seed(0,0)],
    [['一方取食',[0,2],[[0,2]],'只看到一方取食。'],['双方争用',[0,1,2],[[0,2],[1,2]],'这次两只鸟争用同一有限资源。']],
    '同一地点不代表发生竞争。需要观察双方争用的具体资源。');
  const habitat=(info,focus)=>add(info,'点地图依次查看引入、扩散和影响的示例档案，切换本地植被记录。每株图标仅代表一个记录点。',[C('日期',['引入','后续一','后续二'],focus),C('观察',['外来种','本地种'])],(k,j)=>{
    const count=[1,3,5][k];
    return [panel(9,8,342,148,mint)+r(2,h=>r(6,i=>{
      const x=39+i*56,y=63+h*66,alien=i<count&&h===0;
      return tap(1,alien?0:1,d(x,y-10,24,j===Number(!alien)?paper:fog)+(alien?flower(x,y-9,orange,.72):sprout(x,y+7,.73)));
    }))+tabs(0,k,['引入时','后续一','后续二']),
    '本次图中外来种 '+count+' 个记录点，本地种 '+(12-count)+' 个。'+(j?'核对本地种覆盖的变化。':'核对外来种分布。'),
    '外来来源、持续扩散和实际危害要分别查证。示例中占位变化可作影响线索，不能只凭一次共现断定因果。'];
  });
  habitat(['biology.native-alien-invasive-evidence-chain','从来源、扩张和影响证据区分外来与入侵'],0);habitat(['biology.r835.033','外来物种扩散与危害的证据'],1);
  pair(['science.r835.087','栖息地变化与珍稀动物保护'],'生境甲/生境乙','植被/连通性',(i,k)=>[
    tree(-45,22,1.1)+tree(37,20,1)+(i?b(-9,-28,24,58,slate):leaf(-2,5))+(k?l(-44,20,i?-14:42,20,orange,4,'5 3'):''),
    i?'中间有阻隔':'两侧相连'],'判断保护措施时还应查活动范围、栖息要求和后续记录，不能只数树。');
  pair(['science.r835.066','一块草地上的不同住客'],'地表/植株上','点名/找位置',(i,k)=>[
    i?leaf(0,7,0,1.8)+bug(10,-7,.49):b(-62,7,124,21,sand)+at(-7,4,antPart(),.68),
    k?(i?'叶面':'地面'):i?'瓢虫':'蚂蚁'],'同一块草地不同部位可能有不同居民。这里只列看见的对象。');
  pair(['biology.animal-habitat-project-functional-design','按动物需求设计并核验饲养装置示意'],'纸面方案甲/纸面方案乙','空间/资料核对',(i,k)=>[
    b(-62,-26,124,54,sky,4,ink)+fish(0,1,.78)+(i?leaf(41,15,-41,.55):'')+(k?tag(0,12,83,i?'有需求卡':'缺需求卡',sand):''),
    k?'须核对物种需求':i?'有隐蔽区':'开阔示意'],'外观不能决定方案是否适合某种动物，还要查与该物种需求相符的资料。');
  const notes=(i,k)=>r(10,n=>d(-40+20*(n%5),9-21*Math.floor(n/5),7,n<(i?6:1)?teal:fog,n===k?ochre:slate,1.5));
  pair(['biology.optional-structure-statement','给结构图上的有些和共有划清范围'],'鸟甲/鸟乙','喙形/记录范围',(i,k)=>[
    bird(-15,3,.77)+(i?l(6,-3,54,-3,ochre,5):'')+(k?ring(i?43:12,-3,12):''),i?'细长的喙':'较短的喙'],'有些鸟具有细长的喙。一幅图能说明有这样的例子，不能给所有鸟加上同一特征。');
  pair(['biology.pep8l-prosthetic-model-scope','从科技展板区分应用实例和普遍承诺'],'技术展台/使用记录','外观/体验证据',(i,k)=>[
    i?sheet(0,0,false):at(0,7,b(-22,-13,46,34,slate)+r(4,j=>b(-21+12*j,-34,9,28,sky,3,blue))+b(-34,-12,14,13,sky))+
      (k?ring(0,-12,26):''),i?'缺长期记录':k?'无法由外形推出':'仿生手示意'],'一件展品或一个应用故事可以说明设计和应用的可能性，不能保证每个人的长期使用体验。');
  pair(['biology.jishao-eight-upper-case-limits','用免疫史中的材料检验概括是否超出事例'],'研究当时/后来评论','时间轴/适用范围',(i,k)=>[
    arrow(-61,0,61,0,slate)+d(i?37:-37,0,9,i?gold:blue)+(k?tag(0,-22,112,i?'后来的评价':'原有事例',sky):''),
    i?'评价材料':'一项研究记录'],'按年代区分当时的研究材料和后来的评论，一项研究不能证明关于所有疾病的结论。');
  pair(['biology.bnu-seven-lower-folio-91','限定反应资料能支持的结论'],'个体记录/小组记录','原始观察/限定范围',(i,k)=>[
    i?notes(1,k):d(0,0,28,paper,slate,3)+t(0,5,'0.3 s',jade,15),k?i?'一次比较中的 6 人':'一人一次':i?'10 人中 6 人缩短':'0.3 秒'],'一次反应时读数只代表一次记录，不能外推到每个人或所有场次。');
  pair(['biology.food-safety-label-storage-chain','按给定标签和保存记录判断食品安全线索'],'标签要求/实际记录','储藏条件/日期栏',(i,k)=>[
    k?sheet(0,0,true):(i?sun(0,0,19):r(6,j=>at(0,0,p('M0 0V-26M-7-21L0-13L7-21','none',blue,3),1,j*60))),
    k?'未到标示期限':i?'未按要求储藏':'要求冷藏'],'标示的保质期以相应储存条件为前提。条件不符时不能仅由日期作安全结论。');
  pair(['biology.jishao-eight-upper-group-limit','保留花粉材料中表示个体差异的词'],'花粉记录甲/花粉记录乙','环境/个体记录',(i,k)=>[
    k?sheet(0,0,!i):flower(-12,0,sand,.9)+r(7,j=>d(20+j*5,17*sin(j),3,ochre)),k?i?'未记录':'有反应记录':'可见花粉'],'保留“有些人”这样的范围词。甲的反应不能代替乙的记录。');
  pair(['biology.suke-r356-immune-roles-beyond-one','用另一项免疫功能检验“只有”这一表述'],'外来侵害/自身衰老细胞','辨认对象/作用',(i,k)=>[
    (i?ellipse(0,0,20,25,rose,coral):r(5,h=>d(-30+15*h,10*sin(h),7,slate)))+(k?ring(0,0,31):''),
    i?'清除衰老细胞':'抵御外来侵害'],'两种功能可以反驳“只有一种”的概括，例子仍然没有列尽全部免疫功能。');
  function participation(info,why,v){
    add(info,'比较两个栏目。每个点代表一份示例资料。拖黄点改变留存数量，观察与目标之间的差距。',[C('记录',['目标','实际'],v),R('留存数',30,40,36,'份')],(j,q)=>{
      const n=j?q:40;
      return [panel(10,9,338,139)+r(40,h=>tap(0,1-j,d(32+33*(h%10),32+24*Math.floor(h/10),8,h<n?(j?jade:blue):fog)))+
        txt(180,132,(j?'实际留存':'预期收集')+' '+n+' 份 · 相差 '+(40-q)+' 份',310)+tabs(0,j,['目标','实际'],176,82,152)+rail(1,q,30,40,176,188,140),
        '目标 40 份，实收 '+q+' 份。'+(j?'实际数量要依据留存记录。':'不能把计划当成完成数字。'),why];
    });
  }
  participation(['biology.suke-r356-figure-and-campaign-message','把公益图示的内容和画面外的成效分开'],'活动照片和材料数量只能说明活动或资料状况。核实是否读懂分类图要查看相应答题表现。',0);
  participation(['biology.suke-r356-activity-versus-result','在公共卫生宣传记录中分出活动和效果'],'收件与签到都不能说明能力是否进步。需要同一口径的前后任务记录。',1);
  participation(['biology.suke-r356-planned-versus-observed','把无烟主题活动的目标和结果分栏'],'原题预计收到 40 份，留存 36 份，相差 4 份。件数仍不能代替活动成效。',1);
  add(['science.junior-food-groups-and-nutrients','用多日食谱判断均衡并配对营养素用途'],'点菜单中的日期，对照不同类别一周出现几天。图中仅统计种类，不作个人膳食判断。',[C('日期',['一','二','三','四','五','六','日']),C('栏目',['谷物','豆类','蔬果'])],(i,j)=>{
    const days=[[1,1,1,1,1,1,1],[1,1,0,1,0,1,0],[0,0,1,0,0,1,0]];
    return [r(3,h=>tap(1,h,tag(49,49+h*42,72,['谷物','豆类','蔬果'][h],h===j?gold:fog))+
      r(7,k=>tap(0,k,b(90+37*k,31+h*42,34,36,k===i?ivory:paper,3,k===i?ochre:fog)+
      (days[h][k]?[at(107+37*k,49+42*h,wheat(),.46),at(107+37*k,49+42*h,seed(0,0),.69),leaf(107+37*k,49+42*h,0,.6)][h]:l(101+37*k,49+42*h,114+37*k,49+42*h,slate)))))+
      r(7,k=>t(107+37*k,22,'一二三四五六日'[k]))+tag(180,180,298,'该栏本周有 '+days[j].reduce((a,n)=>a+n,0)+' 天 · 当日'+(days[j][i]?'有':'无')),
      '当前查看'+['谷物','豆类','蔬果'][j]+'。横向比较一周的覆盖情况。','谷物等食物提供能量，豆类可提供蛋白质。示例蔬果只在两天出现，不能只看某一天的种类。'];
  });
  add(['science.food-spoilage-factors-and-preservation','用水分温度对照研究食物变质并选择保存方法'],'从教材的四份存档中点两份，找只差一个条件的对照。只读现成标签，不模拟培养。',[C('甲记录',['编号 1','编号 2','编号 3','编号 4']),C('乙记录',['编号 1','编号 2','编号 3','编号 4'],1)],(j,k)=>{
    const n=(j%2!==k%2?1:0)+(Math.floor(j/2)!==Math.floor(k/2)?1:0);
    return [r(4,i=>{const x=53+i*85;return tap(1,i,panel(x-39,10,78,132,i===k?ivory:paper,i===j?jade:slate)+t(x,32,i+1)+
      (i%2?at(x,64,r(6,h=>at(0,0,l(0,0,0,17,blue,3),1,h*60))):sun(x,62,9))+t(x,104,i%2?'冷藏':'室温')+t(x,126,i<2?'含水':'干燥'));})+
      tabs(0,j,['甲选 1','甲选 2','甲选 3','甲选 4']),
      n===1?'只差'+(j%2===k%2?'水分':'温度')+'。':n?'温度与水分都不同。':'同一份记录，无法构成对照。','给定资料按两种条件交叉分类。记录不能直接证明具体食品可食用。'];
  });
  // Small classroom design boards.
  const umbrella=(x,y,light)=>at(x,y,p('M-52-6Q0-82 52-6Q36-14 26-5Q11-14 0-5Q-10-14-27-5Q-44-14-52-6Z',sea,blue,2)+
    p('M0-44V29Q-3 51-17 33','none',ink,4)+(light?p('M7 2L16 41H51L17 2Z','#f9ce5d88')+d(11,1,7,gold,ochre):''));
  add(['science.invention-methods-and-idea-sketch','用加一加减一减组一组提出并画出创意'],'点雨伞开合附加照明模块。点旁边的收纳袋，比较独立使用与组合后的功能。',[C('模块',['基础伞','加照明']),C('收纳袋',['独立','组合'])],(j,k)=>[
    tap(0,1-j,panel(10,9,197,144,sky)+umbrella(107,82,j))+
    tap(1,1-k,panel(223,9,125,144)+at(k?48:284,k?112:71,b(-20,-20,40,45,sand,3,ochre)+l(-21,-14,21,-14,ink))+
      txt(286,132,k?'已接入':'单独收纳',111))+
    tabs(0,j,['基础伞','加照明']),
    '功能：遮雨'+(j?'、照明':'')+(k?'、随伞收纳':'')+'。','相比原图，添加照明是增加功能，伞与原本独立的袋子放到同一设计中可看作重组。移除时再核对功能是否保留。']);
  add(['science.instrument-design-plan-and-sketch','用可检验要求和带注释的设计图制订乐器方案'],'拖动支点标出有效弦长，点标注层显示可检验要求。图纸不发声，同一种弦、张力相同。',[R('有效弦长',10,30,20,'厘米'),C('图层',['结构','验证'])],(n,k)=>[
    b(15,19,330,121,sand,19,ochre)+ellipse(174,81,61,43,ink)+l(38,71,320,71,paper,3)+
    wave(38,71,n*9,.5,19,0,red)+b(35,43,7,60,blue)+b(38+n*9-3,43,7,60,blue)+
    l(38,112,38+n*9,112,orange,4)+grip(38+n*9,112,0,9)+tap(1,1-k,tag(180,36,205,k?'同张力 · 比基频':'有效弦长 '+n+' cm',ivory))+
    tabs(1,k,['结构标注','验证项目']),
    '只改变有效弦长。模型基频为 20 cm 时的 '+fmt(20/n)+' 倍。','图纸上标出材料、弦的两端与可调支点。在理想弦、张力和线密度不变时，基频与有效长度成反比。']);
  add(['science.plant-factory-system-design-and-plan','按工程任务单设计植物工厂系统和实施计划'],'点顶灯与水位记录器把图例补到设计稿上，核对工程目标和后续检查项。',[C('照明',['未标','已标']),C('监测',['未标','已标'])],(j,k)=>[
    b(37,23,284,123,sky,4,ink,3)+tap(0,1-j,b(61,30,156,20,j?gold:fog)+
      (j?p('M78 51L51 114H215L195 51Z','#f6d56d66'):'')+t(139,45,j?'照明模块':'位置待标'))+
    r(3,i=>sprout(82+i*51,115,.85))+b(50,116,254,24,sea)+
    tap(1,1-k,b(232,39,70,57,k?mint:fog)+txt(267,70,k?'测量端':'待标',66)+(k?l(267,89,267,127,ink,3):''))+
    txt(180,177,'先定目标 → 标出模块 → 制订检查计划',324),
    (j?'照明已标。':'还需标明光源。')+(k?'水位记录位置已标。':'水位资料待补。'),'教学设计要说明植物需要什么、怎样分工以及用哪些记录核验。仅有示意图不能证明运行效果。']);
  add(['science.combine-sensory-clues-and-check-a-bag-guess','用几种感官线索猜袋中物品，再开袋核对'],'依次点开图中三个线索，再点袋子核对。图中物品是老师提供的课堂示例。',[C('线索',['形状','声音','两项合看']),C('袋子',['遮住','揭开'])],(k,j)=>[
    tap(1,1-j,panel(10,8,177,141,ivory)+(j?d(99,77,48,sand,ochre,3)+seed(107,97):
      p('M41 121Q21 87 74 43L62 21H133L120 43Q181 101 143 124Z',sand,ochre,2)+l(71,44,127,44,ink,4)))+
    tap(0,(k+1)%3,panel(193,8,157,141)+(k!==1?d(272,54,28,'none',blue,4):'')+(k?wave(216,111,112,3,15):''))+
    tabs(0,k,['硬圆边','有响声','合并线索']),
    j?'核对后看见圆盒里有豆子。':'线索支持多个可能对象，铃铛只是一种猜想。','把观察、猜想和核对分开记录。圆盒内的豆子也可产生声音。']);
  stages(['science.r835.064','从一团泥到小泥人'],'原料/分块/塑形/组合',[
    ellipse(0,0,40,24,'#b0785c'),r(4,i=>d(-38+26*i,0,i===1?15:10,'#b0785c')),
    ellipse(-27,0,14,24,'#b0785c')+d(9,-8,11,'#b0785c')+b(26,-15,9,31,'#b0785c'),person(0,29,'#b0785c',1.41)],
    '泥团/按部位分配/捏出各部分/各部分接合','这是不同工序的示意。形状改变后材料仍是泥，不能据此认定出现了新物质。');
  add(['science.r835.069','从屋顶滑落找改进办法'],'拖动屋顶对齐墙面，点接合处切换有无固定片。核对两边是否都有支承。',[R('偏移',-4,4,2,'格'),C('连接',['无固定片','有固定片'])],(v,k)=>{
    const x=180+23*v,ok=Math.abs(v)<=1;
    return [b(119,95,122,56,sand,2,ochre)+b(155,111,48,40,ivory)+
      l(120,95,240,95,slate,6)+p('M'+(x-84)+' 91l84-62 84 62Z',rose,red,2)+
      r(2,i=>tap(1,1-k,b(104+121*i,78,31,34,k?teal:'#f9cf55af',4,ink)))+grip(x,67,0,23)+
      txt(180,181,ok?'两侧都有覆盖':'一侧超出支承范围',320),
      (ok?'屋顶覆盖两处墙顶。':'一侧未覆盖墙顶。')+(k?'图上加了固定片。':'未标固定片。'),'按几何覆盖先找接合问题，然后一次只改一个条件，按相同方法复查。图纸不能证明实际牢固程度。'];
  });
  add(['science.r835.082','船形与载重的公平比较'],'纸面比较。点选两种同量材料的船形，拖动数量，观察教学记录中何时达到同一停止标记。',[R('相同砝码',0,8,4,'枚'),C('船形',['窄底','宽底'])],(n,j)=>{
    const cap=j?8:5,y=115-Math.max(0,1-n/cap)*50,w=j?107:72;
    return [panel(10,8,340,141,sky)+b(11,115,338,34,sea,3)+tap(1,1-j,p('M'+(180-w)+' '+y+'l15 29h'+(2*w-30)+'l15-29','none',ochre,6)+
      r(Math.min(n,cap),a=>b(134+(a%4)*24,y+15-14*Math.floor(a/4),20,13,slate,2)))+
      l(16,115,344,115,blue,2,'5 5')+txt(180,33,'记录上限 '+cap+' 枚 · '+(n>=cap?'达到标记':'未到标记'),318)+rail(0,n,0,8,175,40,151)+tabs(1,j,['窄底','宽底'],176,271,148),
      '本例只显示到停止标记。已计 '+Math.min(n,cap)+' 枚。','两条示例记录的停止点为 5 枚与 8 枚。图为简化插值，不是浮力实测。要控制材料、单枚质量与停止标准。'];
  });
  const metalLesson=info=>add(info,'点选物件不同部位，切换磁性、颜色与用料资料。图是虚构物件的部件表。',[C('位置',['铁钩','铝壳','铜芯']),C('查证',['外观','普通磁铁','用料'])],(j,k)=>{
    const a=['铁','铝','铜'],pos=[[72,50],[139,87],[262,98]];
    return [p('M111 93H69Q34 91 50 56T100 58','none',slate,12)+b(105,54,98,74,fog,13,slate,3)+b(193,84,130,28,ink,7)+b(215,90,119,16,orange,3)+
      r(3,i=>tap(0,i,d(...pos[i],24,'transparent')+(j===i?ring(...pos[i],21):'')))+
      tag(242,30,201,k===2?a[j]:k?j?'未明显吸引':'明显吸引':['银灰色','银白色','紫红色'][j],mint)+tabs(1,k,['外观','磁性记录','用料资料']),
      '查到'+a[j]+'制部件。'+(j?'普通磁铁没有明显吸起它。':'普通磁铁能明显吸引。'),'颜色与光泽可能相似，未被普通磁铁明显吸引也可能是金属。需另查材料记录。'];
  });
  metalLesson(['science.metals-mixed-property-evidence','用多项外观和用途记录识别常见金属并避免单一线索']);metalLesson(['science.r835.049','一件物品里的几种金属']);
  const spoon=(x,y,c)=>at(x,y,ellipse(-18,0,10,6,c,ink)+b(-11,-2,36,4,c,1,ink));
  add(['science.r835-old.014','物品的材料与轻重'],'天平原先调平。点左右两把勺子切换材料，比较同样大小的勺子哪一边重。',[C('左侧',['木勺','金属勺']),C('右侧',['木勺','金属勺'],1)],(j,k)=>{
    const h=(j-k)*26;
    return [p('M144 148L180 60L216 148Z',slate)+l(76,60+h,284,60-h,ink,6)+d(180,60,9,gold,ink)+r(2,i=>{
      const x=76+i*208,y=60+(i?-h:h),v=i?k:j;return tap(i,1-v,line([[x-42,y+51],[x,y],[x+42,y+51]],slate)+b(x-42,y+51,84,7,ochre)+spoon(x,y+42,v?slate:sand)+txt(x,y-11,v?'金属勺':'木勺',113));
    })+tag(180,177,268,h===0?'质量相等':h>0?'左侧较重':'右侧较重'),h===0?'两边相同。':'较重的一侧下沉。','同体积示例中金属勺比木勺重。图中倾斜角不代表质量差的数值。'];
  });
  // A north-pole view and the local horizon share a time coordinate.
  add(['science.r835.027','太阳东升西落与自转方向'],'拖动时间，比较北极上空俯视图和面向南方的地平线。按春分附近赤道上的理想记录绘制。',[R('地方太阳时',6,18,9,'时'),C('看点',['自转','视运动'])],(h,j)=>{
    const a=(h-6)*pi/12,x=92+44*sin(a),y=76+44*cos(a),u=263-62*cos(a),v=112-69*sin(a);
    return [tap(1,0,panel(7,8,167,143,j?paper:ivory)+d(92,76,44,night)+p('M92 32A44 44 0 0 1 92 120Z',sea)+
      r(3,i=>arrow(160,50+27*i,143,50+27*i,ochre,2))+d(x,y,6,gold,ink)+
      p('M50 37A57 57 0 0 0 46 109','none',slate,2)+arrow(42,101,51,112,slate)+txt(91,141,'北极上空俯视',147))+
      tap(1,1,panel(182,8,171,143,j?ivory:sky)+p('M200 112A63 69 0 0 1 326 112','none',paper,2)+sun(u,v,11)+
        l(196,115,336,115,jade,3)+t(206,139,'东')+t(323,139,'西'))+rail(0,h,6,18,176,40,201)+tag(297,176,88,h+' 时'),
      '地方太阳时 '+h+' 时。'+(j?'地平图中，太阳从东侧经上方移向西侧。':'光从右侧来，黄点随地球自西向东转。'),
      '北极上方看地球逆时针转动。太阳的日行是观察者所见的相对运动。地平图把方位和高度展开表示。'];
  });
  pair(['science.r835.028','同温的金属和木头为何手感不同'],'金属/木材','初始温度/热流示意',(i,k)=>[
    b(-49,1,98,28,i?sand:slate,3,ink)+(k?r(i?2:5,n=>arrow(-31+n*16,-28,-31+n*16,7,red)):tag(0,-14,112,'20 ℃',ivory)),
    k?i?'传热相对慢':'传热相对快':'同温示例'],'设手比两物温度高，金属通常更快地带走热量，感觉更凉不等于初温更低。箭头只比趋势。');
  pair(['science.r835.042','紫外线、红外线与大气的作用'],'太阳辐射/地面辐射','来源/大气作用',(i,k)=>[
    (i?b(-59,20,118,10,green):sun(0,-20,10))+b(-62,-4,124,11,sky)+
     (i?arrow(0,21,0,k?0:-25,red)+(k?arrow(7,0,36,18,red)+arrow(7,0,38,-22,red):''):
       arrow(-10,-18,-10,25,plum)+arrow(12,-18,12,k?0:25,plum)),
    k?i?'吸收并向多方发射':'吸收一部分':i?'红外线':'部分为紫外线'],'臭氧能吸收太阳辐射中的一部分紫外线。温室气体能吸收、发射红外辐射，不能混成同一机制。');
  pair(['science.r835.045','半导体开关和超导线圈'],'半导体开关/超导线圈','状态一/状态二',(i,k)=>[
    i?r(8,h=>ellipse(-38+h*11,0,9,21,'none',k?slate:teal,3)):
    l(-56,0,-20,0)+l(20,0,56,0)+l(-20,0,20,k?-22:0,jade,4)+d(-20,0,5,orange)+d(20,0,5,orange),
    i?k?'条件未满足':'满足超导条件':k?'控制断开':'控制接通'],'开关示意电信号控制通断。超导线圈在特定温度、磁场和电流条件下直流电阻才可为零。');
  add(['science.r835.091','月球的轨道证据与表面证据'],'拖动位置比较月球与地球的相对位置。点右侧放大镜，换看月面细节。图中距离和尺寸不按比例。',[R('轨道位置',0,7,1,'站'),C('证据',['位置','表面'])],(n,k)=>{
    const a=n*pi/4,x=96+64*cos(a),y=79+53*sin(a);
    return [panel(9,9,173,140,night)+ellipse(96,79,64,53,'none',sea,2)+d(96,79,23,blue)+
      r(8,j=>tap(0,j,d(96+64*cos(j*pi/4),79+53*sin(j*pi/4),11,'transparent')+d(96+64*cos(j*pi/4),79+53*sin(j*pi/4),3,sky)))+
      tap(0,(n+1)%8,d(x,y,10,ivory))+
      tap(1,1-k,panel(190,9,161,140)+d(270,67,40,sky,slate,2)+(k?r(6,i=>d(268+21*cos(i),68+22*sin(i),4+i,fog,slate,2)):arrow(270,67,270+34*cos(a),67+34*sin(a)))+
        txt(270,134,k?'环形山示意':'从地球指向月球',148))+
      rail(0,n,0,7,176),k?'右图只说明表面形态。':'第 '+(n+1)+' 个位置，参照物为地球。','连续位置记录可用来研究绕行关系。表面照片用于辨认地形，不能独立给出轨道。'];
  });
  add(['science.r835.094','云遮太阳与气温变化'],'切换云层和风况资料，比较两次示例观测。温度是模拟记录，不是天气预测。',[C('云层',['晴','遮住太阳']),C('风况',['前后相近','第二次有凉风'])],(q,j)=>[
    r(2,i=>tap(i,1-(i?j:q),panel(12+i*174,11,161,140,sky)+sun(91+i*174,54,17)+(q&&i?cloud(91+i*174,61,1.6):'')+tree(44+i*174,115)+
      (i&&j?at(121+i*174,96,circuitSymbol('风'),.72):'')+txt(91+174*i,136,(i?'后一次 ':'前一次 ')+(25-i*(q+2*j))+' ℃',142)))+tabs(0,q,['晴朗','有云']),
    (q?'到达地面阳光可能减少。':'两图日照相似。')+(j?'风况也不同。':'风况相近。'),'气温同时受风、时段等影响。两次对照只能提供线索，还需更多相近条件下的记录。']);
  add(['science.r835.097','集热板的颜色与升温对照'],'保持受光面积、方向、水量和初温相同。拖动时间查看两块板的课堂示例记录。',[R('记录时间',0,6,3,'分钟'),C('表面',['深色','浅色'])],(n,j)=>[
    r(2,i=>tap(1,i,panel(10+174*i,9,162,141,j===i?ivory:paper)+sun(57+i*174,43,15)+
      at(66+174*i,97,b(-42,-13,84,26,i?paper:ink,4,slate),1,-16)+
      b(135+i*174,29,12,85,sky)+b(135+i*174,99-6*n*(i?.5:1),12,15+6*n*(i?.5:1),red)+
      txt(91+i*174,139,(i?'浅色 ':'深色 ')+(20+n*(i?.5:1))+' ℃',144)))+rail(0,n,0,6),
    '初温均为 20 ℃。'+(j?'浅色':'深色')+'板中水升温 '+n*(j?.5:1)+' ℃。','同样时间内比较温升。本例深色表面吸收较多，不能把模拟增长率推广为所有材料的系数。']);
  pair(['science.r835.104','铁锈和表面附着物'],'记录甲/记录乙','表面/来源',(i,k)=>[
    b(-53,-19,106,38,slate,5)+r(8,h=>d(-35+10*h,7*sin(h),7,ochre))+(k?tag(0,-4,119,i?'泥土附着':'生成新物质',ivory):''),
    k?i?'外来附着物':'铁锈':'棕色区域'],'只看颜色无法判断铁锈，需查来源和物质性质。');
  pair(['science.r835-old.004','淀粉显色与脂肪油斑'],'记录甲/记录乙','显色资料/晾干后',(i,k)=>[
    b(-48,-29,96,58,ivory,1,slate)+(k?(i?ellipse(0,0,30,16,'#cfb27866'):''):ellipse(0,0,27,20,plum)),
    k?i?'有半透明斑':'未见油斑':'有蓝黑色'],'给定资料中显蓝黑提示淀粉，晾干后仍留半透明油斑可提示脂肪。两种证据能同时出现。');
  pair(['science.r835-old.005','冒泡时气体的来源'],'记录甲/记录乙','冒泡/气体来源',(i,k)=>[
    bubbles(1)+(k?tag(0,-12,110,i?'有新产物':'原有空气',gold):''),k?i?'另有生成证据':'逸出':'都有气泡'],'气泡可能来自原来困在物体中的空气，判断化学变化须查新物质证据。');
  pair(['science.r835-old.016','可回收与可再生'],'金属/木材','自然补充/回收记录',(i,k)=>[
    (i?tree(0,26,1.39):b(-40,-19,80,39,slate,2,ink))+(k?arrow(-42,29,40,29,teal):''),k?'另查回收条件':i?'林木可再生':'矿石形成很慢'],'可再生看资源的自然补充，可回收看用后处理。金属可以回收，矿产资源仍属不可再生。');
  pair(['science.r835-old.001','一场雨与多年的雨季'],'一次观测/多年资料','时间尺度/可推结论',(i,k)=>[
    i?r(6,j=>b(-56+20*j,21-[12,26,43,51,22,14][j],13,[12,26,43,51,22,14][j],sea,1)):
    cloud(0,-9)+r(6,j=>l(-22+j*9,6,-27+j*9,19,blue,2)),k?i?'季节分布线索':'只说当天':i?'多年分月示意':'单次降雨'],'一次降雨不能证明雨季的长短，需要比较多年的分月记录。');
  pair(['science.r835-old.002','气象灾害与农田防护'],'田间积水/低温霜冻','影响/防护原理',(i,k)=>[
    crop(0,28,50)+(i?(k?p('M-47 29Q0-85 47 29','none',teal,5):r(5,h=>d(-42+21*h,-25,4,sea))):
      b(-62,k?22:5,124,k?9:25,sea,3)+(k?arrow(12,19,66,19,blue):'')),k?i?'覆盖减少散热':'沟渠引水':'观察受损原因'],'积水与霜冻对作物的影响不同，先查原因再对照相应的防护原理。');
  add(['science.r835-old.027','声音强弱、听音时间与护耳'],'点选强弱，拖动持续时间。色条只表示持续格数，不代表可以安全停留的时长。',[C('声音',['较弱','较强']),R('持续',1,8,4,'格')],(j,n)=>[
    tap(0,1-j,b(12,15,334,119,paper)+speaker(51,77,true)+wave(93,74,226,5,j?46:15,0,j?red:blue))+
    r(8,h=>b(30+h*38,142,33,12,h<n?j?orange:sea:fog))+rail(1,n,1,8,178,46,266),
    '声音'+(j?'较强':'较弱')+'，持续 '+n+' 格。','声强和持续时间是两个因素。相同强度下也要比较持续多久。图中振幅只是相对示意。']);
  pair(['science.r841.007','灭绝生物与现生动物的形态比较'],'猛犸象示意/现生象示意','头部/长牙弯曲',(i,k)=>[
    ellipse(-19,-6,33,25,k?fog:slate)+ellipse(6,0,18,26,k?fog:slate)+
      p(i?'M2 5Q25 29 59 8':'M2 5Q59 46 60-8Q60-21 39-18','none',ochre,6)+(k?ring(40,5,27):''),
    k?i?'弯曲较小':'长牙弯曲明显':'对准同一部位'],'比较化石与现生象骨骼要核对相同部位。相似不能说明同种，也不能只凭化石确定体色。');
  stages(['science.r841.008','小行星碎片与陨石'],'绕日/大气亮迹/地面残块',[
    sun(-15,0,9)+ellipse(0,0,46,26,'none',slate)+d(46,0,6,ink),
    l(-40,-24,21,16,orange,9)+d(21,16,8,gold),b(-59,14,118,11,sand)+ellipse(0,5,16,10,ink)],
    '小行星/流星现象/若有残块则为陨石','这是可能的过程。不是每个碎片都有地面残块，也不能仅凭亮迹判定具体来源。');
  return labs;
})();
