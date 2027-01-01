// The drawings have their own numbers. Interactions cannot edit a scored pair.
const recordLabs895=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,chip,pill,tree}=projectLabKit('record895');
  const light='#f1f8f7',steel='#a3bec3',rust='#884a32',plum='#6d548b',lemon='#ffe9ae',mist='#dbe6ed';
  const stage=()=>b(3,3,354,194,light,13,steel);
  const fmt=n=>Number(n.toFixed(2));
  const mark=(x,y,w,name,k)=>b(x-w/2,y-13,w,26,k?jade:paper,8,k?jade:steel)+t(x,y+4,name,k?paper:ink,13);
  const rail=(i,value,min,max,x=37,y=174,w=168)=>{
    const u=w/(max-min),px=x+(value-min)*u;
    return l(x,y,x+w,y,steel,5)+l(x,y,px,y,jade,5)+grip(px,y,i,u);
  };
  const metric=(x,y,txt,col=jade)=>t(x,y,txt,col,15);
  const register=(i,name,question,controls,draw)=>{
    lab(recoveredKey895(i),name,'record895-'+i,question,controls,'看对照',draw);
  };
  const strip=(i,k,names,y=174,w=310)=>r(names.length,j=>tap(i,j,mark(180-w/2+w*(j+.5)/names.length,y,w/names.length-8,names[j],j===k)));
  const pct=n=>fmt(n*100)+'%';
  const source=(x,y,name,active)=>b(x-44,y-11,88,23,active?mint:mist,7)+t(x,y+5,name,active?jade:blue,12);
  register(0,'只差半格，读数就变了吗','拖动十字线读取模拟曲线。点开原始记录，试着在粗图上分辨相差 0.4 克的两次记录。',
    [R('温度',20,60,40,'℃',5),C('显示',['整克绘图','原始记录']),C('数据',['甲表','乙表'])],([n,f,g])=>{
      const data=[30,34,g?40.2:39.8,44,52],a=(n-20)/10,k=Math.min(3,Math.floor(a));
      const yy=v=>137-(v-30)*4,xx=i=>48+i*50;
      const points=data.map(v=>f?v:Math.round(v)),v=points[k]+(a-k)*(points[k+1]-points[k]);
      return [stage()+t(113,22,'每百克水的溶解度 / g',ink,13)+r(3,i=>l(48,137-i*40,248,137-i*40,steel,1)+t(28,141-i*40,30+10*i,blue,12))+
        r(4,i=>l(xx(i),yy(points[i]),xx(i+1),yy(points[i+1]),jade,3))+r(5,i=>d(xx(i),yy(points[i]),4,paper,jade,2)+t(xx(i),155,20+i*10,ink,11))+
        l(xx(a),37,xx(a),137,ochre,1,'3 4')+d(xx(a),yy(v),5,gold,ochre)+rail(0,n,20,60,48,177,200)+t(303,41,'40 ℃ 原表',blue,12)+
        p("M251 "+(60+32*g)+"l9 6 -9 6Z",ochre)+r(2,i=>tap(2,i,mark(303,66+32*i,82,(i?'乙 40.2':'甲 39.8'),i===g)))+tap(1,1-f,mark(303,139,82,f?'看粗图':'查原表',f))+
        t(303,180,n+' ℃',ink,14),
        '当前选'+(g?'乙':'甲')+'表，'+n+' ℃ 处'+(f&&a%1===0?'表列值为 ':'图上估读约为 ')+fmt(v)+' 克。',
        '同一温度下，39.8 和 40.2 四舍五入到整克均为 40。相邻记录之间连直线只表示一种估计，不能当作原始测量。'];
    });
  const vessel=(x,y,w,h,liquid,crystals,shade=sky)=>{
    const level=liquid*(h-8);
    return b(x-w/2,y-level,w,level,shade,2)+r(crystals,i=>at(x-w/2+10+(i%6)*(w-20)/5,y-7-10*Math.floor(i/6),b(-4,-4,8,8,teal,1,jade),1,25+(i%4)*9))+
      p('M'+(x-w/2)+' '+(y-h)+'v'+h+'h'+w+'v-'+h,'none',blue,2);
  };
  register(1,'两杯母液的起跑线','甲杯只降温，乙杯只减水。拖动减水比例，改变乙杯起始量，看两杯的析晶量还能否直接比较。',
    [R('乙杯减水',0,50,20,'%',10),C('乙杯起始水量',['100 克','150 克']),C('甲杯冷却后上限',['每百克水 30 克','每百克水 20 克'])],([n,k,h])=>{
      const water=k?150:100,left=water*(1-n/100),a=h?20:10,c=fmt(.4*(water-left));
      return [stage()+t(92,24,'甲 · 降温',blue)+t(265,24,'乙 · 减水',ochre)+
        vessel(92,125,100,93,100/150,a/2)+vessel(265,125,100,93,left/150,Math.floor(c/2))+
        l(215,125-85*water/150,315,125-85*water/150,ochre,2,'4 3')+
        metric(92,147,'析出 '+a+' g')+metric(265,147,'析出 '+c+' g')+
        rail(0,n,0,50,42,174,150)+tap(1,1-k,mark(272,175,136,'起始水 '+water+' g',k)),
        '模拟同一饱和溶液，最初每百克水溶有 40 克。甲杯析出 '+a+' 克，乙杯剩水 '+left+' 克。液面只表示水量。',
        (k?'两杯起始量不同。先等分同一批溶液。':'这次起始量相同。')+'乙杯析出量为减去水量的 40%。小图中每颗表示 2 克，余数见读数。本例只有一种溶质，不能由它判断混合晶体纯度。'];
    });
  const orb=(x,y,c,s=11)=>d(x,y,s,c,ink,1)+d(x-s*.28,y-s*.38,s*.24,paper);
  const oxygen=(x,y,o)=>orb(x-9,y,coral)+orb(x+9,y,coral)+(o?orb(x,y-15,coral):'');
  register(2,'六个格子里有几种分子','拖动下方的分界点，把六个格子依次换成另一种分子。点开结构，对照元素种类和物质种类。',
    [R('替换格数',0,6,3,'格'),C('换入',['臭氧','水']),C('标记',['只看颗粒','显示化学式'])],([n,w,k])=>{
      const count=n===0||n===6?1:2,elements=w&&n?2:1;
      return [stage()+r(6,i=>{
        const x=74+i%3*106,y=49+Math.floor(i/3)*68,a=i<n;
        return tap(0,a?i:i+1,b(x-48,y-37,96,62,a?ivory:paper,9,steel)+(a&&w?orb(x-13,y-12,sky,7)+orb(x+13,y-12,sky,7)+orb(x,y,coral):oxygen(x,y,a))+
          (k?b(x+15,y+3,31,19,mint,3)+t(x+30,y+17,a?(w?'H₂O':'O₃'):'O₂',ink,12):''));
      })+rail(0,n,0,6,39,171,180)+tap(2,1-k,mark(288,171,96,k?'隐藏标记':'看化学式',k)),
      (k?'已标出各格化学式。':'按球的搭配分组。')+'红球代表氧原子，浅蓝球代表氢原子。当前 '+elements+' 种元素、'+count+' 种物质。',
      (count===2?'有两种分子，属于混合物。':elements===2?'这里只有水分子，水是化合物。':'只有一种氧元素组成的一种物质，属于单质。')+'换格用来比较不同样品，不表示化学反应。'];
    });
  register(3,'让用途卡和资料卡对齐','切换三种虚拟材料。逐张揭开资料，观察哪些选择有记录支持。只读教学资料，不操作化学品。',
    [C('待核对',['表面甲','表面乙','表面丙']),R('已读栏目',1,3,1,'栏'),C('说明卡',['卡一','卡二'])],([k,n,m])=>{
      const fits=m===0?[1,0,1]:[0,1,0];
      return [stage()+r(3,i=>{
        const x=63+117*i;
        return tap(0,i,b(x-48,14,96,67,k===i?mint:paper,9,k===i?jade:steel)+r(5,j=>p('M'+(x-33+j*14)+' 24l'+(i===0?8:i===1?-6:0)+' 26','none',[teal,plum,blue][i],6))+
          t(x,71,'表面'+['甲','乙','丙'][i],ink,13));
      })+l(37+117*k,85,89+117*k,85,jade,4)+l(14,95,14+108*n,95,blue,2)+l(91+108*m,191,161+108*m,191,jade,3)+r(3,i=>tap(1,i+1,mark(63+i*117,112,108,i>=n?'点开资料':['酸性',m?'乙类产品':'甲类产品',m?'限乙':'限甲、丙'][i],i<n)))+
      t(180,141,n<3?'适用栏未读':fits[k]?'卡中明确列出':'不在允许清单',n===3&&!fits[k]?coral:blue,14)+strip(2,m,['卡一','卡二'],173,216),
      '表面'+['甲','乙','丙'][k]+' · 说明卡 '+(m+1)+' 已读 '+n+' 栏。'+(n===3?(fits[k]?'该表面在清单中。':'清单没有包括该表面。'):'资料不足，暂不判断。'),
      '两张说明都标有酸性，明确列出的表面却不同。判断实际用途还要核对完整标签和产品使用限制。'];
    });
  register(4,'材料筛选台','把橙色门槛左右拖动，筛选薄膜。再点另一项任务，看看同一张材料卡能否保留。',
    [R('抗折下限',2,9,6,'级'),R('防水下限',2,9,4,'级'),C('比较',['两项合看','只看抗折','只看防水'])],([a,b1,k])=>{
      const X=n=>41+n*18,Y=n=>153-n*13;
      const u=[[4,9],[9,3],[7,6]],pass=([v,w])=>(k===2||v>=a)&&(k===1||w>=b1);
      const x=X(k===2?0:a),y=Y(k===1?0:b1);
      return [stage()+b(x,23,X(10)-x,y-23,mint,0)+r(6,i=>l(X(2*i),23,X(2*i),153,steel,1)+l(41,Y(2*i),221,Y(2*i),steel,1))+
        t(37,17,'防水',blue,12)+t(221,186,'抗折',blue,12)+
        (k!==2?l(x,22,x,153,ochre,2)+grip(x,169,0,18):'')+(k!==1?l(41,y,221,y,ochre,2)+grip(20,y,1,-13,true):'')+
        u.map(([v,w],i)=>d(X(v),Y(w),7,pass(u[i])?jade:coral,paper,2)+t(288,42+i*33,['甲','乙','丙'][i]+'  '+v+' / '+w,pass(u[i])?jade:coral,14)).join('')+
        t(288,137,'抗折 / 防水',blue,12)+tap(2,(k+1)%3,mark(289,165,96,'换条件',true)),
        '模拟同厚度、同温度的三种薄膜。落在绿色范围内（含边界）的有 '+u.filter(pass).length+' 种。',
        '符合当前要求的材料为'+(u.map((x,i)=>pass(x)?['甲','乙','丙'][i]:'').filter(Boolean).join('、')||'零种')+'。若任务同时要求两种性能，就要检查两条界线。图中的等级仅供演示。'];
    });
  register(5,'把成分和使用条件分开读','点选不同产品卡。遮住品级和用途时，能不能只看化学式就作出相同的判断？',
    [C('产品',['小苏打','纯碱','食盐','工业盐样']),C('标签',['只读成分','展开全签'])],([k,f])=>{
      const names=['小苏打','纯碱','食盐','工业盐样'],formula=['NaHCO₃','Na₂CO₃','NaCl','NaCl'],color=[teal,plum,blue,ochre][k];
      return [stage()+p('M39 22H139L131 51L145 131H33L47 51Z',paper,steel,2)+b(39,22,100,12,color,1)+
        b(49,63,81,46,color,4)+t(89,90,formula[k],paper,16)+r(6,i=>l(57+12*i,116,57+12*i,123,ink,1+i%3))+
        tap(1,1-f,b(168,22,167,109,paper,8,steel)+t(251,48,'教学资料卡 '+(k+1),ink,15)+l(189,60,313,60,steel)+
          t(251,84,f?['食品级示例','实验材料','食品级示例','工业材料'][k]:'品级待查',f?color:blue,15)+t(251,111,f?['指定配料','限资料分析','食用盐样','工业原料'][k]:'点这里展开',ink,13))+
          l(25+84*k,189,79+84*k,189,jade,3)+(f?l(181,115,181,74,color,3)+l(322,115,322,74,color,3):'')+strip(0,k,names,169,336),
          '卡中主要成分为 '+formula[k]+'。'+(f?'用途和品级依据当前示例牌。':'仅凭成分不能判定适用范围。'),
          '小苏打与纯碱的成分不同。食盐与本例工业盐样都以氯化钠为主，品级和用途仍有区别。示例不用于判断实物能否食用。'];
    });
  register(6,'同样一公斤氮需要多少包','每袋一千克，每格表示一袋。点选标签上的氮含量，给两种产品配出相同的目标量。',
    [C('氮含量',['10%','20%','25%','50%'],1),R('目标氮质量',1,2,1,'千克')],([k,n])=>{
      const pct=[10,20,25,50][k],count=100*n/pct;
      return [stage()+r(20,i=>{
        const x=19+i%10*33,y=29+Math.floor(i/10)*55;
        return b(x,y,25,46,i<count?paper:mist,5,steel)+(i<count?b(x+3,y+43-40*pct/100,19,40*pct/100,teal,2)+l(x+4,y+6,x+21,y+6,blue):'');
      })+t(180,19,'袋数  '+count+'    ·    含氮量  '+pct+'%',ink,14)+strip(0,k,['10%','20%','25%','50%'],167),
      '相同规格，每袋 1 kg。着色部分按氮的质量分数示意，合计 '+count+' 袋。',
      n+' ÷ '+(pct/100)+' = '+count+' kg。这里只比较运输质量，判断实际效果还需对照作物需求和流失情况。'];
    });
  register(7,'含铁量相同，微观证据相同吗','左右拖动改变总量，再比较两张含铁量相同的假想样品卡。点开遮罩，比较含铁的颗粒。',
    [R('观察到的铁原子数',2,6,4,'个'),C('模型',['排列成块','与其他原子结合']),C('证据',['只看标签','打开模型'],1)],([n,k,f])=>{
      return [stage()+b(18,18,122,120,paper,7,steel)+t(79,43,'成分汇总',ink)+l(31,54,127,54,steel)+
        t(79,83,'铁  Fe',jade,20)+r(n,i=>d(32+i*19,110,7,orange))+
        tap(2,1-f,b(151,18,190,120,sky,7,steel)+(f?r(n,i=>{
          const x=193+i%3*52,y=54+Math.floor(i/3)*46;
          return orb(x,y,orange,13)+(k?orb(x-13,y-12,teal,7)+orb(x+12,y+11,teal,7):'');
        }):t(246,82,'点开结构资料',blue)))+
        rail(0,n,2,6,32,171,118)+tap(1,1-k,mark(252,171,148,k?'换成块状模型':'看另一种组合',k)),
      (f?(k?'铁与其他原子组合。':'只见铁原子。'):'结构资料未打开。')+'橙色球表示铁原子，青色球代表其他原子。两种模型中的铁均为 '+n+' 个。',
      '相同的元素总量可以对应不同的存在形式。教学图只为比较计数，不表示真实晶体、食品成分或化学计量关系。'];
    });
  register(8,'电子数与画法','拖动外层示意点的角度，再加一个电子。哪一次操作会让粒子带电？',
    [R('图示转角',0,315,0,'°',45),C('粒子',['中性原子','多一个电子'])],([a,k])=>{
      const layer=(n,radius,angle,c)=>d(119,97,radius,'none',steel,2)+r(n,i=>{
        const u=i*2*Math.PI/n+angle*Math.PI/180;
        return orb(119+radius*Math.cos(u),97+radius*Math.sin(u),c,6);
      });
      return [stage()+d(119,97,19,plum)+t(119,102,'+9',paper,15)+layer(2,36,0,blue)+
        drag(0,layer(7+k,70,a,teal),.56)+t(268,35,'外层电子',ink,14)+t(268,69,7+k,jade,27)+
        t(268,101,'净电荷  '+(k?'−1 e':'0'),plum,15)+tap(1,1-k,mark(268,133,122,k?'还原原子':'加一个电子',k))+
        rail(0,a,0,315,57,181,242),
        '核内有 9 个质子，核外有 '+(9+k)+' 个电子。图上角度为 '+a+'°。',
        '只转动画法，电子数不变。多一个电子后最外层从 7 个变成 8 个，电荷数为 −1。圆圈表示层次，不能据此推断实际轨迹。'];
    });
  register(9,'表面颜色能单独证明什么','在铁片表面移动观察窗。读完外观再开成分报告，看哪一项证据能支持生成了新物质。',
    [R('观察位置',0,8,5,'格'),C('档案',['发现新化合物','只有表面附着物']),C('资料',['仅看照片','打开报告'])],([x,k,f])=>{
      const spots=[0,2,3,4,5,6,7,9,12];
      return [stage()+b(24,41,308,80,'#879da9',5,blue)+r(9,i=>r(spots[i],j=>d(42+34*i+8*Math.sin(j*2),52+(j*17+9*i)%55,4+j%4,rust)))+
        b(26+34*x,34,32,94,'none',2,gold,3)+grip(42+34*x,27,0,34)+
        b(49,134+k*15,9,13,blue,2)+(f?b(305,130,27,30,paper,3,steel)+r(3,i=>l(310,137+7*i,326,137+7*i,blue,1)):'')+tap(2,1-f,mark(180,148,234,f?(k?'报告 · 未检出新化合物':'报告 · 检出新的含铁化合物'):'点开成分报告',f))+
        t(180,182,('档案 '+(k?'乙':'甲')+' ·  ')+spots[x]+' 处色斑',ink,13),
        '档案'+(k?'乙':'甲')+'第 '+(x+1)+' 格有 '+spots[x]+' 处色斑。两份档案的外观相同。'+(f?(k?'资料只记录了附着物。':'资料记录了新生成的含铁化合物。'):'只凭色斑还不能下结论。'),
        '能说明化学变化的是生成了原先没有的物质。没有出现火焰也可能发生化学变化。未检出不等于绝对不存在。'];
    });
  register(10,'让原子改换伙伴','拖动分离进度，先拆开原先的两对，再把不同颜色的原子配起来。点开漏画的草稿，看看账能不能对上。',
    [R('示意进度',0,10,6,'格'),C('草稿',['完整','漏画一个 B'])],([n,k])=>{
      const z=Math.min(1,n/5),h=Math.max(0,n/5-1);
      const X=side=>180+side*(76-50*h),Y=row=>85+row*(17+20*z);
      return [stage()+r(2,i=>{
        const j=i?1:-1;
        return r(2,m=>{
          if(k&&i&&m)return '';
          const c=m?1:-1;
          return orb(X(c),Y(j),m?blue:teal,16)+t(X(c),Y(j)+5,m?'B':'A',paper,13);
        });
      })+
      (n===0?l(104,84,104,86,jade,3)+(k?'':l(256,84,256,86,blue,3)):n===10?l(170,48,190,48,ink,3)+(k?'':l(170,122,190,122,ink,3)):'')+
      t(180,22,n===0?'原配对':n===10?'新配对':'分步示意',ink,15)+rail(0,n,0,10,31,173,158)+tap(1,1-k,mark(273,172,126,'A  2   B  '+(2-k),!k)),
      '起点账本为 2 个 A 和 2 个 B。'+(k?'草稿少了 1 个 B。':n===10?'终点有两对 AB。':'图上两类原子各有 2 个。'),
      (k?'不能用缺少原子的图说明封闭反应。':'总数守恒还要逐种核对，再比较前后是否出现新的配对。')+'过渡画面只表达计数过程，不描述实际反应路径。'];
    });
  register(11,'给质量账补上最后一块','拖动蓝块，试着补齐右侧产物总质量。切换两组理想反应的记录，看碳的来源在哪里。',
    [C('资料',['含碳燃料','不含碳燃料']),R('填入水的质量',0,54,18,'克',2),C('规模',['一份','半份'])],([k,n,g])=>{
      const scale=g ? 0.5 : 1,a=(k?4:16)*scale,o=(k?32:64)*scale,c=k?0:44*scale,remaining=a+o-c-n;
      const bar=(y,total,first,col,other)=>b(31,y,total*3,23,other,0)+b(31,y,first*3,23,col,0);
      return [stage()+t(177,26,(k?'4 g 氢气与 32 g 氧气':'16 g 甲烷与 64 g 氧气')+(g?' × ½':''),ink,14)+
        bar(39,a+o,a,plum,teal)+l(31+(a+o)*3,34,31+(a+o)*3,140,ink,2,'3 4')+
        t(180,89,'二氧化碳  '+c+' g  ＋  水  '+n+' g',blue,15)+bar(104,c+n,c,ochre,blue)+
        rail(1,n,0,54,32,169,168)+metric(275,174,remaining?'差 '+remaining+' g':'质量相等',remaining?coral:jade),
        '反应物共 '+(a+o)+' g，产物已填 '+(c+n)+' g。虚线标出反应物总量。',
        '按给定反应，生成水应为 '+(a+o)+' − '+c+' = '+(a+o-c)+' g。'+(k?'只有氢、氧两种元素，不能生成二氧化碳。':'这里只计算完全反应的理想质量账。')];
    });
  register(12,'每吨产品对应哪一列','两条生产线的产品量不同。点选气体，拖动乙线产量后，看看总量和每吨排放有没有相同的排序。',
    [C('成分',['一氧化碳','二氧化碳']),R('乙线产量',1,5,4,'吨'),C('口径',['总量','每吨产品'])],([k,n,f])=>{
      const mass=k?[80,100]:[4,6],qty=[2,n],unit=f?'kg/t':'kg';
      const amount=mass.map((v,i)=>v/(f?qty[i]:1));
      return [stage()+strip(0,k,['CO','CO₂'],25,184)+r(2,i=>{
        const y=65+i*47;
        return t(29,y+6,i?'乙':'甲',ink,15)+b(48,y-10,196,20,paper,3,steel)+b(48,y-10,amount[i]/(k?100:6)*196,20,i?teal:blue,3)+
          t(297,y+5,fmt(amount[i])+' '+unit,ink,13);
      })+rail(1,n,1,5,47,169,145)+tap(2,1-f,mark(276,169,121,f?'每吨产品':'排放总量',f)),
      (f?'正在比较每吨产品的排放。':'正在比较排放总量。')+'甲线产量 2 吨，乙线 '+n+' 吨。'+(k?'CO₂':'CO')+' 记录分别为 '+mass.join(' 和 ')+' kg。两行共用相同刻度。',
      '按单位产量比较时要分别除以产量，结果为 '+fmt(mass[0]/2)+' 和 '+fmt(mass[1]/n)+' kg/t。换气体后刻度会变，不能把两种气体的质量混为一项。'];
    });
  register(13,'完成相同运输任务要多少箱','每一格代表一次相同的运输。拖动重复使用次数，观察同色的连续运输和需要启用新箱的位置。',
    [R('重复使用上限',1,10,4,'次'),R('运输总次数',5,30,20,'次',5),C('周转箱质量',['3 个轻箱','5 个轻箱'])],([k,m,h])=>{
      const boxes=Math.ceil(m/k),unit=h?5:3,ratio=boxes*unit;
      return [stage()+t(180,21,'一次性箱  '+m+' 个     ·     周转箱  '+boxes+' 个',ink,14)+
        r(m,i=>b(18+32.7*(i%10),36+Math.floor(i/10)*27,29,22,[jade,blue,ochre,plum][Math.floor(i/k)%4],4)+
          t(32+32.7*(i%10),51+Math.floor(i/10)*27,1+Math.floor(i/k),paper,12))+
          r(unit,i=>b(16+11*i,128,9,10,plum,2))+
          metric(180,138,'材料质量比  '+m+' ∶ '+ratio)+rail(0,k,1,10,45,169,210)+t(307,175,k+' 次',ink,14),
        '同一编号表示同一只箱。每只用满 '+k+' 次再换，没用满的最后一箱也计入投入。',
        '以轻箱为单位，周转箱材料投入为 '+boxes+' × '+unit+' = '+ratio+'。这里计算投入，并未假定末箱已经报废。清洗和回收还要另算。'];
    });
  register(14,'把上游和终端放在一张图里','两条路线提供相同的热量。先看使用环节，逐段加回运输和制取记录，再改变供电的排放系数。',
    [R('制取用电排放系数',1,6,4,'格'),R('统计范围',1,3,1,'段'),C('供热量',['一份','两份'])],([f,n,m])=>{
      const lines=[[12,3,5],[0,4,6*f]],unit=m+1,w=3.2;
      const sums=lines.map(row=>row.slice(0,n).reduce((v,c)=>v+c,0)*unit);
      return [stage()+r(3,i=>tap(1,i+1,mark(66+114*i,24,104,['使用','加运输','再加制取'][i],i<n)))+
        r(2,i=>{
          let x=41;
          return t(23,74+i*50,i?'乙':'甲',ink,14)+b(41,55+i*50,256,26,paper,2,steel)+
            r(n,j=>{const z=lines[i][j]*w*unit,part=b(x,55+i*50,z,26,[blue,orange,jade][j],0);x+=z;return part})+
            metric(327,74+i*50,sums[i]);
        })+rail(0,f,1,6,45,171,179)+t(287,176,'系数 × '+f,ink,14),
        '已计入 '+n+' 个环节。按示意排放单位，甲为 '+sums[0]+'，乙为 '+sums[1]+'。两行供热量相同。',
        '甲全程 '+20*unit+'，乙全程 '+(4+6*f)*unit+'。乙路线即使使用环节为零，上游用电仍可能产生排放。数据只用于说明核算边界。'];
    });
  register(15,'排得少就能补得快吗','调整颗粒排放量，再换到资源储量图。储量从 40 格开始，每段取用 6 格，比较补给很慢和能及时补给的情形。',
    [R('观察时段',0,6,4,'段'),C('每段补给',['几乎没有','补回 6 格']),R('颗粒排放',1,5,3,'级')],([n,k,h])=>{
      const left=k?40:40-6*n;
      return [stage()+t(111,25,'剩余资源  '+left+' 格',ink)+t(282,25,'颗粒排放',ink)+
        r(40,i=>b(20+23*(i%8),137-Math.floor(i/8)*23,19,17,i<left?jade:mist,i<left?3:8))+
        p('M248 146V100H305V146Z',blue)+b(285,80,16,30,blue,1)+r(3*h,i=>d(273+21*Math.sin(8*i),39+(i*7)%39,2+i%3,rust))+
        rail(0,n,0,6,34,176,155)+rail(2,h,1,5,237,176,86),
        '模型中取用 '+n*6+' 格，补回 '+(k?n*6:0)+' 格。颗粒排放指标为 '+h+' 级。',
        '改变颗粒排放指标不会直接改变补给量。化石能源的自然形成远慢于人类开采，第二种补给是比较情境。'];
    });
  const tube=(x,y,c,o=false)=>b(x-20,y,40,73,paper,15,steel)+b(x-15,y+21,30,47,c,10)+l(x-21,y,x+21,y,blue,3)+
    (o?r(16,i=>d(x+10*Math.cos(i*5),y+28+(i*9)%35,2,paper)):'');
  register(16,'先排除没有依据的判断','点选档案中标记完整度和参比是否正常。观察哪一项缺失会让结论失去依据。只分析纸面资料。',
    [C('标签',['完整','模糊']),C('参比',['正常','异常']),C('记录信号',['无变化','有变化'])],([k,v,u])=>{
      const ok=!k&&!v;
      return [stage()+r(3,i=>{
        const x=74+106*i;
        return tap(i,1-[k,v,u][i],tube(x,25,[sky,v?sky:plum,u?plum:sky][i])+
          (i===0?r(k?2:5,j=>l(x-11+5*j,59,x-11+5*j,75,blue,2)):(i===1?!v:u)?d(x,69,7,paper)+d(x,69,4,plum):'')+
          mark(x,123,95,[k?'标签不清':'标签清楚',v?'参比异常':'参比正常',u?'有信号':'无信号'][i],![k,v,1-u][i]));
      })+pill(180,168,221,k?'暂停 · 身份待核':v?'暂停 · 参比异常':'可比较记录',ok?jade:coral),
      '点图中的标签或试管，可改变相应的模拟档案。颜色仅表示记录中的信号。',
      k?'标签不清，不能确认样品身份，停止使用。':v?'已知参比没有预期的结果，暂不解释待核记录。':'已核对身份与参比。'+(u?'有相应的信号。':'记录没有显示相应信号。')+'单项结果不能唯一确定成分。'];
    });
  register(17,'相同的钠离子，另一半呢','给白色样品配一张成分卡。点开阴离子栏，再改变正离子的数量，看看正负电荷能否抵消。',
    [C('阴离子',['氯离子','碳酸根离子']),R('钠离子数',1,4,1,'个'),C('成分卡',['只见外观','显示离子'],1)],([k,n,f])=>{
      const net=n-1-k;
      return [stage()+b(16,18,328,109,sky,12)+
        tap(2,1-f,(f?r(n,i=>d(53+i%2*59,46+Math.floor(i/2)*51,22,teal)+t(53+i%2*59,51+Math.floor(i/2)*51,'Na⁺',paper,15))+
        d(248,73,k?43:29,plum)+t(248,78,k?'CO₃²⁻':'Cl⁻',paper,17):r(18,i=>at(64+(i*73)%225,40+(i*47)%67,b(-8,-8,16,16,paper,2,steel),1,i*17))))+
        t(180,148,f?'电荷数之和  '+(net>0?'+':'')+net:'白色粉末 · 点开成分卡',ink)+rail(1,n,1,4,44,174,125)+tap(0,1-k,mark(262,174,129,k?'碳酸根离子':'氯离子',k)),
        (f?'成分卡已揭开。':'当前只显示外观。')+'草图放入 '+n+' 个钠离子和 1 个'+(k?'碳酸根离子。':'氯离子。'),
        (net?'总电荷还没有抵消。':'这一组电荷恰好抵消。')+'每个'+(k?'碳酸根离子需要 2 个钠离子，对应 Na₂CO₃。':'氯离子需要 1 个钠离子，对应 NaCl。')+'外观不能代替成分记录。'];
    });
  register(18,'三份记录能不能作证','点选空白、已知样和未知样，同一项二氧化碳检验记录中，如果开始时空白已经浑浊，结论会怎样改变？',
    [C('空白',['澄清','已有浑浊']),C('已知样',['有响应','未响应']),C('未知样',['未见浑浊','出现浑浊'],1)],([k,m,u])=>{
      return [stage()+r(3,i=>{
        const x=69+i*111,o=[k,1-m,u][i];
        return tap(i,1-[k,m,u][i],t(x,25,['空白','已知样','未知样'][i],ink)+tube(x,41,o?'#92adb2':sky,o)+
          mark(x,135,96,o?'浑浊':'澄清',o));
      })+t(180,177,k||m?'对照条件未通过':u?'未知样有可辨信号':'未见可辨信号',k||m?coral:jade),
      '蓝色为澄清，白点表示浑浊。模拟记录用于检查证据是否足够。',
      k?'空白已经浑浊，不能把浑浊全归给样品。':m?'已知样未给出预期信号，无法确认这次检验有效。':u?'空白澄清且已知样出现预期信号。当前未知样也有浑浊记录，仅凭这一项不能排除其他原因。':'未知样在这次条件下没有给出可分辨信号。不能据此断言含量为零。'];
    });
  register(19,'让两杯稀酸的 pH 相同','甲、乙都用同种稀盐酸的简化模型，甲为 100 毫升。先对齐 pH，再改变乙杯体积。比较中和需求。',
    [R('甲的 pH',2,4,3,''),R('乙的 pH',2,4,3,''),R('乙杯体积',50,200,150,'毫升',50)],([a,c,n])=>{
      return [stage()+r(2,i=>{
        const x=96+i*166,v=i?n:100,val=i?c:a;
        return tap(i,val===4?2:val+1,mark(x,24,117,(i?'乙':'甲')+'   pH '+val,true))+
          p('M'+(x+63)+' 130v-'+(5-val)*21,'none',coral,5)+vessel(x,132,108,92,v/200,0,['#e88a70','#f7bd83','#ffe1a8'][val-2])+
          t(x,151,v+' mL',ink,13);
      })+rail(2,n,50,200,199,174,120)+t(97,178,a===c?'酸碱度相同':a<c?'甲的 pH 较低':'乙的 pH 较低',blue,13),
      '点上方标牌可调整 pH。颜色和红条示意酸性强弱，不能按条长求浓度比。当前乙体积是甲的 '+n/100+' 倍。',
      (a===c?'同 pH 时，中和所需同浓度碱液的体积比等于两杯稀酸的体积比。':'同温下 pH 越低，氢离子浓度越高。')+'按本例完全电离的简化模型，甲、乙中和需求比约为 '+Number((100/n*10**(c-a)).toPrecision(4))+'∶1。未知组成的溶液不能照搬此比值。'];
    });
  register(20,'总量相同的两张标签','移动两种来源的分界线。保持每百克总钠相同，改变每份质量，再看能不能从总钠反推一种盐的用量。',
    [R('来源甲',0,200,120,'毫克',20),R('每份质量',25,150,50,'克',25),C('标签',['每百克','每份'])],([a,n,k])=>{
      const g=k?n/100:1;
      return [stage()+b(18,12,324,123,paper,9,steel)+t(89,37,'总钠 / mg',ink)+metric(254,37,200*g)+l(39,46,321,46,ink,2)+
        b(39,61,188*g,24,orange,2)+b(39,61,188*g*a/200,24,jade,2)+grip(39+188*g*a/200,73,0,188*g/200)+
        t(95,111,'甲  '+a*g+' mg',jade)+t(254,111,'乙  '+(200-a)*g+' mg',ochre)+
        rail(1,n,25,150,42,169,150)+tap(2,1-k,mark(267,169,118,k?'每份 '+n+' g':'每百克',k)),
        (k?'色带显示每份。':'色带显示每百克。')+'每百克共有 200 毫克钠，每份 '+n+' 克，共 '+n*2+' 毫克钠。两段色带只画出钠的来源。',
        '每百克来自甲的钠为 '+a+' 毫克。改变甲乙占比，总钠仍相同。求一种盐的质量，还要知道它贡献的钠和钠在该盐中的质量分数。'];
    });
  // Keep the extra basic questions attached to their source activities.
  // A practice response here never touches a scored pair or progress.
  for(const [i,[key,prompt,options,answer,hint,feedback]] of additional895){
    const entry=labs[recoveredKey895(i)],render=entry.run;
    entry.run=(root,result)=>{
      render(root,result);
      const node=(type,txt='')=>{const el=document.createElement(type);el.textContent=txt;return el};
      const card=node('details'),choices=node('div'),response=node('p');
      card.className='record895-extra';
      card.dataset.extra=key;
      card.append(node('summary',key.endsWith('.chem-req2-basic')?'高中教材关联题 · 不计分':'再试一道原题 · 不计分'),node('p',prompt),choices,response);
      response.setAttribute('role','status');
      const buttons=options.map((option,j)=>{
        const btn=node('button',String.fromCharCode(65+j)+' · '+option);
        btn.type='button';btn.setAttribute('aria-pressed','false');
        btn.onclick=()=>{
          buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
          response.textContent=j===answer?'答对了。'+feedback:'再想想。'+hint;
        };
        choices.append(btn);
        return btn;
      });
      root.querySelector('.project-lab').append(card);
    };
  }
  return labs;
})();
