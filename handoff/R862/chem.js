// Offline chemistry studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const chem862Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('chem-862');
  const ocean='#135775',sea='#7ec7dd',wash='#e6f6f9',forest='#186353',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#834227',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#f6d896',fog='#cee1e3',slate='#527281',snow='#f5f9f8';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(5,5,172,190,snow,11)+rect(183,5,172,190,snow,11)+tag(91,24,a,160,wash,ocean)+tag(269,24,b,160,mint,forest);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const head=(t,c=snow)=>board(c)+tag(180,20,t,302,ocean,paper);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const panel=(x,y,w,h,c=paper)=>rect(x+1,y+2,w,h,fog,7)+rect(x,y,w,h,c,7,'#b7d4d8',1);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,14,gold,orange,1)+repeat(12,i=>place(0,0,line(0,-19,0,-24,ochre,2),1,i*30)),s);
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id='chemistry.'+slug, [prompt,controls,draw,check='核对化学依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate chemistry activity '+slug);
      lab(id,title,'chem-862-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const G=10,abs=Math.abs,round=(x,d=3)=>Number(x.toFixed(d)),clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const green='#137856',violet='#4f4b9c',lilac='#e7e5fd',scarlet='#bf3d34',navy='#112f47',ice='#e9f7fb';
  const vector=(x,y,a,b,c=rose,w=3)=>Math.hypot(a,b)<.001?dot(x,y,w,c):arrow(x,y,x+a,y+b,c,w);
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const deck=(y=140,x=17,w=326)=>line(x,y,x+w,y,slate,3)+repeat(Math.floor(w/14),i=>line(x+9+i*14,y+1,x+3+i*14,y+6,slate,1));
  const wheel=(x,y,r,theta=0)=>place(x,y,dot(0,0,r,ink)+dot(0,0,r*.69,snow)+
    repeat(5,j=>place(0,0,line(0,0,0,r*.63,slate,1.5),1,j*72))+dot(0,0,r*.24,ocean)+dot(0,-r*.75,r*.17,gold),1,theta);
  const car=(x,y,s=1,c=teal,a=0)=>place(x,y,path('M-32 -10V-24H23Q34 -24 34 -10Z',c,ink,1.2)+
    rect(-21,-36,35,14,c,5)+rect(-15,-33,22,8,ice,2)+rect(26,-21,5,5,gold,1)+wheel(-19,-8,8,a)+wheel(19,-8,8,a),s);
  const boat=(x,y,s=1,c=teal)=>place(x,y,path('M-40 -14H43L29 0H-26Z',c,ink,1.3)+rect(-15,-29,27,14,ivory,1,ink)+rect(-9,-25,15,6,blue,1),s);
  const train=(x,y,s=1,c=teal)=>place(x,y,rect(-45,-37,90,29,c,5,ink,1)+repeat(4,i=>rect(-38+i*20,-32,15,12,paper,2))+
    wheel(-27,-6,6)+wheel(27,-6,6),s);
  const stars=()=>board(navy)+repeat(47,j=>dot(10+j*47%342,8+j*j*41%142,.7+j%3*.3,paper));
  const clock=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const ruler=(x,y,w,n,step=1,unit='',lo=0,major=1)=>line(x,y,x+w,y,slate,1.5)+repeat(n+1,i=>{
    const X=x+i*w/n,m=i%major===0;
    return line(X,y,X,y+(m?10:5),slate,1.3)+(m?words(X,y+24,round(lo+i*step)+unit,Math.min(44,w/n*major-1),slate,12):'');
  });
  const crate=(x,y,w=39,h=33)=>rect(x-w/2,y-h,w,h,sand,3,earth,1.5)+line(x-w/2+3,y-3,x+w/2-3,y-h+3,clay,2);
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);
  const spring=(x,y,w,h=10)=>place(x,y,path('M0 0H'+w*.08+ids(18).map(i=>'L'+w*(.1+.8*i/17)+' '+(i%2?h:-h)).join('')+'L'+w*.92+' 0H'+w,'none',ocean,2.6));
  const wave=(x,y,w,a,n,shift=0,kind=0,c=teal)=>path(ids(201).map(i=>{
    const t=360*n*i/200+shift;
    return (i?'L':'M')+(x+w*i/200)+' '+(y-a*(kind===1?.72*sin(t)+.28*sin(3*t):kind===2?.7*sin(t)+.3*cos(2*t):sin(t)));
  }).join(''),'none',c,2.25);


  const cup=(x,y,w,h,f=sea)=>line(x-w/2,y-98,x-w/2,y,slate,2)+line(x+w/2,y-98,x+w/2,y,slate,2)+line(x-w/2,y,x+w/2,y,slate,2)+rect(x-w/2+2,y-h,w-4,h-2,f,2);
  const grains=(x,y,n,c=clay)=>repeat(n,j=>rect(x+(j%7)*10-35,y-8-8*Math.floor(j/7),7,7,c,1));
  const balance=(d,w,m,desc)=>['纸面平衡模型。'+desc+'。溶解度按每 100 g 水计，温度和溶质固定。拖动水量或总量，液相和底部固体分别计数。',[R('水量',10,150,w,'g',5),R('物质总量',0,80,m,'g'),R('给定溶解度',5,60,d,'g')],([s,a,L])=>{
    const cap=round(s*L/100),v=Math.min(cap,a),r=round(a-v),f=round(100*v/(s+v),2);
    return [head(a>=cap?'平衡时饱和':'尚未饱和')+cup(88,152,122,30+55*s/150)+grains(88,150,Math.ceil(r/4))+
      bar(175,70,158,Math.min(1,a/cap),1,teal,fog)+words(254,56,'上限 '+cap+' g',145)+tag(254,112,'已溶 '+v+' g',147,mint)+words(253,148,'未溶 '+r+' g',144)+track(1,a,80),
      '溶液质量 '+round(s+v)+' g，质量分数 '+f+'%。'+(r?'未溶物不进分母。':'还可溶 '+round(cap-v)+' g。')];
  }];
  const solPlot=(name,x,Y,Z,k=0,t=1)=>[(Y[0]===34?'表 9-1 · 甲氯化钾、乙氯化钠。':'模拟表格与曲线。')+name+'。选择温度，比较两种物质按每 100 g 水计的溶解度。中间值按直线插值。',[R('温度',x,x+20,x+10*t,'℃'),C('状态',['上限','饱和液质量分数'],k)],([T,j])=>{
    const z=(T-x)/10,f=A=>A[0]+Math.min(1,z)*(A[1]-A[0])+Math.max(0,z-1)*(A[2]-A[1]),a=f(Y),b=f(Z),max=Math.max(...Y,...Z),min=Math.min(...Y,...Z),X=z=>34+99*z,y=h=>136-80*(h-min)/(max-min);
    return [head(T+'℃ · '+(Number.isInteger(z)?'表格记录':'图线估读'))+frame(34,56,198,80,4,4)+
      repeat(2,i=>{const A=i?Z:Y,c=i?blue:clay,v=i?b:a;return path(A.map((h,l)=>(l?'L':'M')+X(l)+' '+y(h)).join(''),'none',c,3)+pin(X(z),y(v),c)+tag(295,66+i*58,label(i)+' '+(j?round(100*v/(100+v),2)+'%':round(v,3)+' g'),117,i?sky:peach)})+
      repeat(3,i=>words(X(i),157,x+i*10+'℃',65))+track(0,T-x,20),
      '甲、乙溶解度约 '+round(a)+'、'+round(b)+' g。全温区增量 '+round(Y[2]-Y[0])+' 与 '+round(Z[2]-Z[0])+' g。'+(abs(a-b)<1e-6?'此处两种饱和液质量分数相等。':'')];
  }];
  const crystal=(S,d,m,a,n)=>['模拟'+S+'。仅水量改变，非挥发性溶质总量不变。重新达到平衡后，分别追踪晶体和母液。',[R('初始水量',30,150,m,'g',5),R('蒸发',0,25,n,'g'),R('后来补水',0,25,0,'g')],([w,v,r])=>{
    const H=w-v+r,L=Math.min(a,H*d/100),s=round(a-L);
    return [head('溶质共 '+a+' g · 溶解度 '+d+' g')+cup(85,148,116,21+H*.36)+grains(85,146,Math.ceil(s/2))+vector(145,103,50,-44,blue)+vector(145,103,50,35,clay)+
      tag(272,62,'母液 '+round(H+L)+' g',152,ice)+tag(272,139,'晶体 '+s+' g',152,peach)+track(1,v,25),
      '水 '+H+' g，溶质仍在液相 '+round(L)+' g，析出 '+s+' g。母液质量分数约 '+round(100*L/(L+H),2)+'%。'];
  }];
  const mixture=(desc,k)=>['放大观察'+desc+'的分散状态。拖动静置进度，比较上、下部示意点数。点数用于记录分布，不表示实际粒子大小。',[C('分散状态',['均一分散','微小油滴','固体悬浮'],k),R('静置',0,10,6,'格')],([n,t])=>{
    const y=i=>n===0?68+24*Math.floor(i/6):n===1?60+(1-t/10)*(8+24*Math.floor(i/6)):145-(1-t/10)*(6+24*Math.floor(i/6));
    const N=ids(24).filter(i=>y(i)<103).length;
    return [head(desc)+cup(113,154,158,104,ice)+repeat(24,i=>dot(57+22*(i%6)+(n?sin(i*31)*4:0),y(i),n===1?5:n===2?3:2.8,[teal,orange,earth][n]))+line(34,103,192,103,blue,1,'4 3')+
      tag(268,70,'上部 '+N+' 点',145)+tag(268,128,'下部 '+(24-N)+' 点',145)+track(1,t,10),
      '静置进度 '+t+'。'+['分散均匀，未见分层。','油滴趋向上层，是乳浊液的示例。','固体颗粒向下沉积，是悬浊液的示例。'][n]];
  }];
  const solute=(sub,particle,total=1)=>['在'+sub+'模型中区分水和'+particle+'。拖动取样比例，比较均匀溶液内的组成。模型图标表示成分份额。',[R('溶质份额',1,8,4,'格'),C('取样',['整杯','一半','四分之一'])],([n,k])=>{
    const f=[1,.5,.25][k];
    return [head('水溶液 · 溶质 '+total+' 种')+cup(101,151,143,92,ice)+repeat(4,j=>repeat(n,i=>dot(49+i*15,74+21*j,4,total>1&&j%2?orange:teal)))+
      fade(.85,rect(32,59,138,91*(1-f),paper,1))+tag(259,77,'水 '+80*f+' 份',151,sky)+tag(259,123,'溶质 '+4*n*f+' 份',151,mint)+track(0,n-1,7),
      '所取样品水 '+80*f+' 份，溶质共 '+4*n*f+' 份。质量分数仍为 '+round(100*n/(20+n),2)+'%。'+particle+'只描述溶质。'];
  }];
  const dualCap=(a,b,c,d,u='份')=>['两种溶质的上限分别给出。只按独立的虚拟容量表核对，比较原有量、剩余量和饱和状态。',[R('甲总量',0,30,a,u),R('乙总量',0,30,b,u),C('读数',['液相','固相'])],([x,y,k])=>[
    split('甲上限 '+c+u,'乙上限 '+d+u)+repeat(2,i=>{
      const v=i?y:x,m=i?d:c,X=91+178*i;
      return bar(X-66,64,132,Math.min(m,v),m,teal,fog)+grains(X,135,Math.max(0,v-m),orange)+words(X,166,(k?'固体 ':'已溶 ')+(k?Math.max(0,v-m):Math.min(m,v))+u,141);
    }),'甲'+(x>=c?'达到上限':'未达上限')+'，乙'+(y>=d?'达到上限':'未达上限')+'。固相余量分别为 '+Math.max(0,x-c)+'、'+Math.max(0,y-d)+u+'。']];
  const solutionHeat=(a,b)=>['比较空白组与溶解记录，设容器封闭、两组初温相同。调整末温与空白漂移，判断变化方向。',[R('样品末温',10,32,b,'℃'),R('空白末温',18,28,a,'℃')],([m,n])=>[
    split('空白 '+a+'℃ 起','样品 '+a+'℃ 起')+repeat(2,i=>{
      const x=91+178*i,t=i?m:n;return rect(x-10,47,20,95,ice,4,slate)+rect(x-5,142-(t-8)*3.7,10,(t-8)*3.7,orange,3)+line(x-34,142-(a-8)*3.7,x+34,142-(a-8)*3.7,blue,1,'3 3')+words(x,169,t+' ℃',111);
    }),'样品变化 '+(m-a)+' ℃，减去空白变化后为 '+(m-n)+' ℃。'+(m<n?'支持溶解过程吸热。':m>n?'支持溶解过程放热。':'差异不明显。')]];
  register([
    ["solubility-limit","在指定温度判断溶液是否饱和","在一定温度下，给定量溶剂能溶解的某种溶质有上限。达到上限时，该溶液对这种溶质饱和。",'balance',36,100,40,'有固体剩余的样品'],
    ["use-solid-solubility-per-100-grams-of-solvent-to-find-an-upper-mass","把固体溶解度换算成给定水量的最大溶质量","固体溶解度按给定温度下 100 g 溶剂达到饱和时所能溶解的溶质质量定义。对不同水量成比例换算，再把已溶部分与水合计为液相质量，仍未溶解的固体单独记录。",'balance',30,50,20,'改变水量'],
    ["hold-temperature-and-solute-fixed-while-separating-solubility-from-capacity-as-water-amount-changes","定温水量变化时区分溶解度与实际溶质量","同一种固体在给定温度和溶剂中的溶解度仍以100克溶剂为基准。水少了，同等条件下总的溶解上限会降低。未达上限的小量溶质仍可全在液相，超过上限的部分才可能从液相析出。",'balance',45,50,50,'同一溶质'],
    ["identify-the-scope-of-a-saturation-label-when-temperature-or-water-mass-is-omitted","核查饱和标签是否遗漏温度或溶剂量","正文强调针对某溶质判断饱和须注明温度和溶剂条件，并用纸面对照说明条件变化影响结论。",'balance',35,100,35,'切换不同温度对应的上限'],
    ["route-a-solution-question-to-the-right-branch-of-a-concept-map","按问题所需信息选择溶液知识图中的分支","精要回放把溶解、吸放热、浓度、稳定性、限度及资源分离列为不同分支。",'balance',30,100,19,'溶解上限查询'],
    ["solution-unit-question-map","按溶液问题区分溶解限度与浓度资料","单元导读把溶解现象、可溶的量和浓稀表示分开。给定温度下还能否继续溶解与现有溶液含多少溶质，需要不同信息。",'balance',40,100,35,'容量与浓度'],
    ["beijing9-lower-limit","区分加入总量和实际溶解量","溶解限度的记录把加入量与剩余固体分开。",'balance',21,100,25,'加入量与余量'],
    ["beijing9-lower-hundred-water","把饱和记录折成每百克水的数据","溶解度定义用一百克溶剂作基准，饱和液质量另算。",'balance',30,50,15,'折算百克水'],
    ["beijing9-lower-sample-vs-limit","判断给定溶液与饱和上限的距离","章末数据题把实际含量与溶解度表放在一起。",'balance',40,100,32,'距离饱和还差多少'],
    ["salt-dissolved-portion","从食盐水中区分溶剂、溶质和未溶固体","食盐水中水是溶剂，已溶解的氯化钠是溶质。杯底未溶解的晶体仍是固体，不计入上层溶液质量。",'balance',36,95,5,'盐与水的质量'],
    ["read-a-solubility-curve-and-predict-how-much-solid-crystallizes-on-cooling","从溶解度曲线读交点并计算降温析晶量","曲线纵轴通常取每 100 g 水所能溶解的最大质量，横轴取温度。若水量不变，冷却后最多保留的溶质量由目标温度给出。只有原来已溶量超过新上限时，达到平衡后才有超出部分结晶。",'solPlot','比较交点',30,[20,40,60],[35,40,45]],
    ["plot-solubility-points-from-one-solute-row","把同一溶质的温度和溶解度配成坐标点","一条曲线记录一种溶质。沿该溶质所在行读数，每个数要与本列的温度配对；横坐标是温度，纵坐标是在该温度下每100 g水能溶解的最大质量。",'solPlot','练习温度与读点配对',20,[34,37,40],[36,36.3,36.6]],
    ["distinguish-tabulated-solubility-from-a-curve-estimate","分清表中溶解度记录与曲线估读值","表格保留给定测量点的记录位数；曲线便于观察变化，并估读相邻实测点之间的量。描得更细不会增加一次测量，两点的平均值也未必就是实际曲线中点的值。",'solPlot','线段估值练习',20,[34,37,40],[36,36.3,36.6],0,.5],
    ["compare-solubility-changes-over-the-same-temperature-interval","在相同温区比较两种固体的溶解度增量","一条曲线在某温度的纵坐标表示当时的溶解度。同一温区内的增量要用两个端点的纵坐标相减；比较两个增量时，要固定温区和每100 g水的基准。",'solPlot','相同温区比较',20,[34,37,40],[36,36.3,36.6]],
    ["read-solubility-trends-on-different-vertical-scales","按各图纵轴刻度判断固体溶解度怎样随温度变化","两张图即使横轴都表示温度，纵轴一格也可能代表不同的质量。先辨各自升降，再按各自刻度读数。一个随温度升高而下降的例子就能否定“所有固体都增大”。",'solPlot','反例核查',20,[10,12,14],[8,6,4]],
    ["compare-saturated-mass-fractions-at-a-solubility-intersection-and-check-sample-status","从溶解度交点比较饱和质量分数并核对样品状态","溶解度曲线的交点表示两种物质在该温度下用同质量溶剂可达到相同的饱和溶质量。两份各自饱和的溶液因此有相同的溶质质量分数。如果题给样品没有达到饱和上限，需用实际已溶质量和该样品溶液总质量计算。",'solPlot','交点饱和浓度',20,[22,30,40],[28,30,32],1],
    ["beijing9-lower-read-grid","从溶解度表读出同温数据","表格按温度与物质交叉排列，每个单元格有两个定位条件。",'solPlot','逐列读图练习',20,[34,37,40],[36,36.3,36.6],0,0],
    ["beijing9-lower-curve-point","比较交点前后两种物质的溶解度","曲线练习要求按同一横坐标比较两条曲线的高度。",'solPlot','交点两侧',20,[20,30,40],[27,30,33]],
    ["beijing9-lower-common-range","在相同温区比较溶解度增量","综合读图时要选同一起点温度和终点温度。",'solPlot','比较区间增量',20,[22,30,37],[20,21,22],0,2],
    ["choose-cooling-or-evaporation-crystallization-by-solubility-change-and-objective","按溶解度随温度的变化和目标选择结晶思路","蒸发会减小溶剂量，降温则可改变某些固体的溶解上限。选哪一种，要看溶质对温度的响应，以及希望得到产品还是保留母液。多组分体系要核对结晶成分和剩余损失。",'crystal','近似定溶解度',30,100,30,10],
    ["interpret-solar-salt-production-by-tracking-seawater-crystals-and-mother-liquor","从蒸发、析晶和母液记录解释海盐及海洋资源利用","盐田通过减少海水中的水提高溶解物浓度，在合适条件下析出部分晶体。晶体与母液可含不同成分，日照、蒸发和降雨影响进程。制盐通常取晶体，取得淡水则需把水分离并验证适用的水质要求。",'crystal','蒸发后降雨',36,100,36,15],
    ["trace-constant-temperature-evaporation-before-and-after-saturation","按饱和前后两段核算同温蒸发的溶液与晶体","原页复习第2题追问同温蒸发、出现固体后哪些量改变，第5题按表核对溶解上限。新题用虚构惰性示例数据分别计算有、无固体两段。",'crystal','饱和样品 M',30,50,15,10],
    ["track-dissolved-and-solid-inventories-across-water-loss-and-redissolution-records","用蒸发和复溶记录分开核算已溶与留存固体","溶质元素没有被移出时，容器中溶质总质量可保持，但已溶质量会随固体析出或重新溶解变化。计算某时点溶液的质量分数只计已溶部分和液相中的水。",'crystal','复溶与析出',20,100,24,10],
    ["trace-mother-liquor-as-resource","沿海盐流程图找到结晶后的两条物质去向","海盐流程图中的分叉分别通向粗盐和留下的卤水。溶液析出晶体以后，余下的液体仍可能含有多种溶质。",'crystal','粗盐与卤水',36,80,28,20],
    ["beijing9-lower-field","解释盐田图中晶体与余液并存","古盐田照片呈现晶体与液体，提示追踪溶质的不同去向。",'crystal','盐田浓缩',36,70,25,15],
    ["beijing9-lower-saltpond","从晒盐图追踪水量和溶液浓度","盐场图中水分蒸发与溶质比例变化有不同含义。",'crystal','水分蒸发',36,70,20,10],
    ["beijing9-lower-balance","从海盐分流图核对盐的质量账","海盐流程图有多条出口，核算盐量时需要分别查数。",'crystal','晶体留存',30,60,30,20],
    ["identify-solute-and-solvent-from-a-stable-uniform-mixture","从均一稳定的混合物记录识别溶质和溶剂","溶液是由溶质分散于溶剂形成的均一混合物。在条件不改变且成分未发生化学变化时，普通溶液不会因为静置而自行分层。溶质可以来自固体、液体或气体。含水的常见水溶液通常把水作为溶剂。",'mixture','气体溶于水',0],
    ["distinguish-emulsified-droplets-from-dissolved-substances-using-separation-evidence","用分层和液滴证据区分乳化与溶解","乳化可让一种液体以细小液滴分散在另一种液体中，从而延缓可见分层。乳浊液与溶液的分散状态有区别。判断时可结合静置、给定显微资料和相同处理条件，不能把暂时不分层当成唯一证据。",'mixture','油水分散',1],
    ["distinguish-a-suspension-from-an-emulsion-by-the-dispersed-state","根据过程记录和取样位置区分乳浊液与悬浊液","原页资料卡片结合图 9–6、图 9–7 的样品照片，分别说明液体中分散的是小液滴还是固体小颗粒。选练要求结合模拟过程记录与取样位置，区分可复查的物态证据和单张外观的局限。",'mixture','液滴和固体颗粒',1],
    ["distinguish-limewater-and-lime-milk","从同一成分的两种分散状态区分石灰水与石灰乳","澄清石灰水是氢氧化钙的水溶液。石灰乳中还有未溶的氢氧化钙颗粒。比较二者要同时看溶解部分和未溶部分。",'mixture','澄清液与沉积',2],
    ["beijing9-lower-uniform","以均一性和稳定性核查液体分类","溶液、悬浊液和乳浊液可以从静置记录辨别。",'mixture','泥沙静置',2],
    ["beijing9-lower-miscibility","把液体外观与溶解结论对应起来","练习并列不同混合物，检查能否形成稳定溶液。",'mixture','均匀与分层',0],
    ["beijing9-lower-concept-tree","选择回答溶液问题的知识分支","盘点页将溶液特征、溶解限度与组成计算并列。",'mixture','泥水样品',2],
    ["hujiao-nine-upper-folio-20","从分散状态辨别白色粉末","几种白色粉末在水中的表现提供比较依据。",'mixture','粉末残留',2],
    ["dispersion-evidence","按分散物的状态和静置结果区分三类混合物","溶液均一、稳定。难溶的固体小颗粒分散在液体中可形成悬浊液，不相溶的小液滴分散在另一种液体中可形成乳浊液。",'mixture','三种分散体系',1],
    ["distinguish-dissolved-ions-from-retained-molecules","从给定粒子模型区分溶解后的离子和分子","第36页第5题分别询问氯化钠和蔗糖在溶液中的粒子形式。题组练图例和简单电荷审读。",'solute','食盐水','钠、氯离子'],
    ["assign-solvent-labels-to-two-miscible-liquids-using-the-specified-water-convention","按题定的水溶液约定核对两种互溶液体的名称","给互溶液体标溶质和溶剂前，先确认形成均一稳定的混合物，再看记录约定。教材通常把水溶液中的水称为溶剂；在不含水且数量明确的题中，一般按较多的一种作溶剂。",'solute','互溶液体','液体甲'],
    ["acid-name-formula-columns","在酸的资料表里辨认溶质式与整份样品","资料表用一栏表示溶质的化学式，另一栏说明用途。读取盐酸这一行时要把氯化氢和整份水溶液区分开。",'solute','盐酸','HCl 所指成分'],
    ["beijing9-lower-many-solutes","在多组分水溶液中确认溶剂","溶液组成问题提示一种溶剂里可以有多种溶质。",'solute','糖盐水','糖和食盐',2],
    ["beijing9-lower-solution-name","用物质名称辨认溶质和整份溶液","常见酸的资料涉及盐酸与氯化氢两个不同层次的名称。",'solute','盐酸','氯化氢'],
    ["distinguish-saturation-and-amount-after-splitting","从均匀分样前后的记录分清饱和状态和溶质总量","整理图把溶液的均一性、饱和状态和组成联系起来。相同温度下把不含未溶固体的饱和溶液分成两份，溶质总量随份量变化，组成比例和饱和状态保持不变。",'solute','固定温度糖水','糖'],
    ["beijing9-lower-invisible","看不见颗粒后如何追踪溶质质量","食盐溶于水引出固体消失与物质是否仍存在的区别。",'solute','均匀盐水','食盐'],
    ["distinguish-original-abundance-from-solubility-in-a-two-source-comparison","分开比较原样含量表与溶解上限曲线","页上并列海水成分含量表与不同溶质的溶解度曲线，用来解释两类数字不宜混用。",'dualCap',8,2,5,6],
    ["beijing9-lower-saturate","核实饱和状态所指的具体溶质","饱和概念包含给定温度、溶剂和特定溶质等条件。",'dualCap',15,2,15,8],
    ["use-a-stated-property-gap-to-check-which-stream-can-hold-a-target","用两组溶解上限判断给定分流表是否自洽","表7-6和页底思路图比较不同组分的性质，要求先检查成分与数据口径再评价分离，本组不提供可实施配比或程序。",'dualCap',6,8,5,9],
    ["read-component-share-and-solubility-together-before-predicting-a-crystal-label","同时核对原有份额、液体量和上限来判断哪类结晶记录有据","习题并列食品组分图和两种溶质的不同溶解度，也给出分支筛查模型，练习只核对静态数据。",'dualCap',12,20,10,25],
    ["distinguish-saturation-from-a-comparison-of-concentration-across-different-solutes","比较不同溶质时分开判断浓稀和饱和","饱和表示在选定的温度等条件下达到该溶质的溶解上限。浓稀可以通过溶质占整份溶液的质量比例比较。不同溶质的上限不同，所以较稀的溶液也可能已经饱和。",'dualCap',3,15,3,25,'g'],
    ["interpret-dissolution-heating-or-cooling-using-an-unmixed-control","从空白温度记录判断溶解时的能量变化","不同物质溶解时可放热、吸热或在给定精度下几乎未测到温变。解读温度记录要查试样起温、环境、搅拌和容器。温变是一种能量证据，判断有无新物质还要另作检验。",'solutionHeat',22,18],
    ["separate-thermal-and-mass-fraction-evidence-in-solution-records","分开读取溶解时的温度记录和溶液组成记录","复习题把溶解时的温度变化和溶液组成放在一起讨论。两类判断依赖不同的证据，要分别核对温度栏与质量栏。",'solutionHeat',22,19],
    ["beijing9-lower-energy","从温度记录判断溶解时的热效应","温度变化表可用前后读数与空白记录共同解读。",'solutionHeat',24,19],
    ["dissolution-temperature-baseline","用各杯初温判断溶解时的升降温","每杯的温度变化等于本杯末温减初温。不同杯的初温可能不一样，只比较末温会误判升降方向。",'solutionHeat',22,17]
  ],{balance,solPlot,crystal,mixture,solute,dualCap,solutionHeat});
  const share=(name,item,m,f,u='g',q=0)=>['改变'+name+'的总量与'+item+'占比，核对质量分配。设模型样品组成均匀。',[R('总量',m/2,m*2,m,u,m/10),R(item+'占比',0,100,f,'%'),C('取样',['全份','半份','四分之一'],q)],([n,r,k])=>{
    const a=n/2**k,d=a*r/100;
    return [head(name+' · 参照整体 '+round(a)+' '+u)+repeat(100,i=>rect(26+12*(i%10),43+12*Math.floor(i/10),10,10,i<r?teal:fog,2))+
      tag(245,65,item+' '+r+'%',166,mint)+words(245,94,round(d,4)+' '+u,150)+tag(245,131,'其余 '+(100-r)+'%',166,ice)+track(1,r,100,31,182,298),
      item+' '+round(d,5)+' '+u+'，其余 '+round(a-d,5)+' '+u+'。均匀分样后，质量分数 '+r+'% 不变。'];
  }];
  const liquid=(name,a,b,c=0)=>['独立调整'+name+'中各组分的质量，假设全部溶解。切换称量边界，分清溶液质量和容器总载荷。',[R('溶质',0,30,a,'g'),R('溶剂',20,150,b,'g'),C('称量',['净液','连杯'],c)],([x,y,k])=>[
    head(name+' · 杯重 100 g')+cup(87,148,110,22+y*.43)+repeat(x,i=>dot(44+14*(i%7),140-4*Math.floor(i/7),1.7,teal))+bar(168,74,158,x,x+y,orange,sky)+tag(246,130,'示数 '+(x+y+k*100)+' g',156)+track(0,x,30),
    '溶液质量 '+(x+y)+' g，溶质占 '+round(100*x/(x+y),2)+'%。容器不计入分母。']];
  const weights=(name,item,r,m,v,w,k=0)=>['比较'+name+'的两组记录，改变乙的总质量和所占百分比。切换到合并视图，用组分总质量除以整体质量。',[R('乙总量',v/2,2*v,v,'g',v/10),R('乙占比',0,100,w,'%'),C('记录',['对照','合并'],k)],([a,b,j])=>{
    const A=m*r/100,B=a*b/100;
    return [head((j?'合并 · ':'分组 · ')+item)+repeat(j?1:2,i=>{
      const t=j?m+a:i?a:m,d=j?A+B:i?B:A;
      return bar(32,52+i*57,296,d,t,teal,fog,21)+words(180,94+i*57,round(d)+' g / '+round(t)+' g · '+round(d/t*100,2)+'%');
    })+track(1,b,100),
      item+'相差 '+round(abs(A-B))+' g，合计 '+round(A+B)+' g。'+(j?'合并后约占 '+round((A+B)*100/(m+a),2)+'%。':'甲、乙都必须使用各自质量作分母。')];
  }];
  const ratio=(a,b,m,p=100)=>['题设参与量的质量比为 '+a+'∶'+b+'。原样只有一部分有效，先折算有效成分，再按固定比推另一项，设反应完全且其余条件满足。',[R('原样',m/2,m*2,m,'g',m/10),R('有效成分',0,100,p,'%')],([n,k])=>{
    const f=n*k/100,t=f*b/a;
    return [head('按质量比 '+a+' ∶ '+b+' 对应')+bar(29,57,302,f,n,teal,fog)+tag(93,122,round(f)+' g',135,mint)+vector(163,122,34,0)+tag(270,122,round(t)+' g',135,peach)+track(1,k,100),
      '有效成分 '+round(f)+' g，非有效部分 '+round(n-f)+' g。对应另一项 '+round(f)+' × '+b+' ÷ '+a+' ≈ '+round(t)+' g。'];
  }];
  const density=(name,x,d,u='cm³')=>['选定'+name+'的密度记录，在相同条件下改变体积，比较两次质量与密度。',[R('体积',x/2,x*2,x,u,x/10),R('复测体积',x/2,x*2,x*1.5,u,x/10)],([a,b])=>[
    head('密度 '+d+' g/'+u)+frame(29,48,187,98,6,4)+line(29,146,216,48,teal,3)+repeat(2,i=>{
      const v=i?b:a;return pin(29+93.5*v/x,146-49*v/x,i?rose:teal)+tag(284,69+56*i,round(v*d)+' g',116);
    })+track(0,a-x/2,x*1.5),'两次质量 '+round(a*d)+' g、'+round(b*d)+' g。比值 m/V 均为 '+d+' g/'+u+'。']];
  const labelQty=(name,u,v,p,k=0)=>['在'+name+'的虚拟标签上切换每百克与每份，再核对计量单位。缺少含量数据时，模拟数值不能补作标签证据。',[R('每百克含量',0,v*2,v,u,v/10),R('一份',10,200,p,'g',10),C('信息',['完整含量表','仅成分字样'],k)],([m,s,z])=>{
    const g=m*s/100,mg=g*(u==='g'?1000:u==='μg'?.001:1);
    return [head(name+' · 一份 '+s+' g')+panel(43,51,274,91)+words(180,80,z?'未标含量':'每百克 '+round(m,4)+' '+u)+line(61,94,299,94,slate,1)+words(180,123,z?'每份未知':'每份 '+round(g,5)+' '+u)+track(1,s-10,190),
      z?'标签给出的数值共 0 项。'+m+' '+u+' 是模拟假设。':'一份约 '+round(mg,6)+' mg，即 '+round(mg*1000,3)+' μg。'];
  }];
  const ratioWater=(r,c)=>['把“每百克溶液”和“每百克水”分开。设定目标质量分数，再与固定温度的溶解上限比较。',[R('目标占比',1,50,r,'%'),R('溶解度',5,60,c,'g')],([k,S])=>{
    const t=k/(100-k)*100;
    return [head('目标溶液总质量 100 g')+bar(32,60,296,k,100,teal,sea,30)+words(180,117,'溶质 '+k+' g · 水 '+(100-k)+' g')+
      tag(180,146,t>S?'超过上限':'未超过上限',168,t>S?peach:mint)+track(0,k-1,49),
      '每 100 g 水需溶质约 '+round(t)+' g。给定上限 '+S+' g，对应饱和质量分数 '+round(100*S/(100+S),2)+'%。'];
  }];
  register([
    ["recover-a-missing-component-from-the-total-and-a-stated-percent-in-a-label","根据给定总质量和标称百分比补齐缺失质量栏","课页对照几种同一质量分数的方案表，某些栏给总量、某些给组分量；本组仅按虚构记录核对数学关系。",'share','虚拟液相','P',150,12],
    ["beijing-nine-upper-element-denominator","识别元素含量图中百分数所指的整体","地壳元素含量和人体元素含量可以同时出现百分数。比较某元素的实际质量，还要知道各自的总质量。",'share','模拟岩样','X',100,12],
    ["beijing9-lower-fraction","从质量分数反求组分质量","公式中的分母是整份溶液质量，可反求水和溶质各有多少。",'share','糖水','糖',150,12],
    ["hujiao-nine-upper-folio-97","给元素含量图找对参照整体","人体和地壳的元素分布图采用不同参照对象。",'share','地壳模型','元素甲',100,8,'kg'],
    ["hujiao-nine-upper-folio-105","由组成质量分数求元素实际质量","元素质量分数联系整份物质和其中某一元素。",'share','化合物样品','氧',80,40],
    ["hujiao-nine-upper-folio-168","解读地壳金属元素的质量分布","地壳元素含量图用质量分数比较不同金属元素。",'share','地壳样本','甲金属',500,8],
    ["hujiao-nine-upper-folio-195","解读黄铜样品的组成比例","综合作业把金属性质判断和合金成分计算结合起来。",'share','铜锌黄铜','铜',100,65],
    ["hujiao-nine-upper-folio-171","区分流程图中的原料总量和铁量","工业流程图包含多项输入和输出的物质信息。",'share','原料','铁',100,60,'t'],
    ["hujiao-nine-upper-folio-132","由样品纯度换算实际反应量","应用题要求分清原料总质量和有效成分质量。",'share','原料','有效成分',90,90],
    ["check-a-reported-mass-fraction-with-an-explicit-total-from-a-ledger","先从台账合成液相总质量，再核算质量分数","这一页列两种等价的质量分数表达式及三项质量数据，例表清楚标明溶质、溶剂、溶液三个栏目。",'liquid','成分 A',12,48,1],
    ["beijing9-lower-ledger","用总质量检查纸面组成表","溶液组成的计算栏可用两部分之和复核记录。",'liquid','糖水',8,72],
    ["mix-solutions-of-the-same-solute-by-adding-component-masses-before-dividing","将同种溶质的两份溶液按各自质量加权合并","若两份溶液的溶质相同，混合过程无损失、无反应且溶质保持全溶，分别求各份溶质质量。将溶质质量相加并除以溶液总质量。仅在等质量等条件下才可直接取两个比例的平均。",'weights','同溶质液相','溶质',10,100,300,2,1],
    ["combine-garment-fabric-content-only-with-mass-weights","按层重合并服装面料、里料的纤维含量","面料中某成分的百分比以面料总质量为分母。多层合并时，先算每层该成分的质量，再除以这些层的总质量。",'weights','面料与里料','棉',40,100,50,0,1],
    ["calculate-a-recovered-target-from-two-remaining-mass-and-fraction-records","用余样质量和余样分数核对目标量的减少","本页曲线给剩余样品质量与目标元素质量分数，用来判读目标量的阶段变化。练习给虚构材料的两时点记录，不对应原页任何工业实现。",'weights','前后余样','A',20,500,300,20],
    ["beijing9-lower-basis","把浓度比较归到相同的溶液总量","浓度导入表同时列出溶质、溶剂和混合后的总质量。",'weights','两份糖水','糖',8,100,100,12],
    ["beijing9-lower-fixed","从两张标签判断溶质质量是否不变","浓度变化资料中，追踪溶质质量可以检验前后记录。",'weights','两张标签','糖',10,100,200,5],
    ["compute-active-reactant-in-a-solution-before-applying-a-balanced-mass-ratio","先求溶液中的实际反应物再计算生成物质量","水溶液参加反应时，化学方程式的质量比通常对应真正参与的指定溶质。先用质量分数求它的质量，再根据有无过量与反应条件确定实际消耗量。对题中不参与的水和其他组分另行记账。",'ratio',2,3,80,10],
    ["beijing-nine-upper-bj-ratio","分清反应中各物质的固定质量关系与剩余量","同一反应中实际参加变化的两种物质有固定质量比，表中的起始质量不一定符合这个比。",'ratio',3,2,15],
    ["beijing-nine-upper-bj-units","先统一反应质量表的单位再求未知量","按质量关系求解时，同一比例式中的对应量要使用一致单位，最后还要核对题目指定的单位。",'ratio',3,5,180],
    ["hujiao-nine-upper-folio-131","由给定质量关系求同比例参与量","化学方程式给出反应物之间的固定质量关系。",'ratio',3,2,9],
    ["read-a-pure-metal-property-without-assigning-it-to-every-alloy","把金属数据表的密度值留给对应材料","把材料的组成、性质值和测量条件记在同一条记录中。纯金属的密度只指该物质；合金的成分和密度需要另查。比较等体积的两件材料，可对照其密度，或直接取得两件材料的质量。",'density','钛',10,4.5],
    ["beijing-nine-upper-bj-density","在相同体积条件下解释密度差异","比较两份物质的质量时要看体积是否相同。已知质量与体积才可以算出相应样品的密度。",'density','蜡块',30,.9],
    ["beijing9-lower-mass-volume","同体积金属的质量从密度表读取","金属物性表的各列单位不同，质量比较应先固定体积。",'density','铝',10,2.7],
    ["hujiao-nine-upper-folio-133","利用密度信息衔接质量与体积","节末题的条件中用密度联系气体体积和质量。",'density','气体样品',5,1.2,'L'],
    ["compare-matching-nutrition-amounts-and-distinguish-ingredient-and-nutrient-labels","用同一份量读营养成分表和配料表","营养成分表通常注明按每 100 g、每 100 mL 或每份等口径标示含量。不同食品应换到同一种适用的比较口径。配料表可提供用了哪些成分的线索，营养成分表提供规定营养量的信息，参考值百分数也不是该营养素的质量分数。",'labelQty','钠','mg',90,50],
    ["ingredient-vs-nutrient-units","在营养标示中比较毫克与微克","包装示例按每100克列出多种成分，有的使用微克，有的使用毫克。比较质量前需要统一食品份量和质量单位。",'labelQty','成分 X','μg',100,100],
    ["read-fortification-claim-and-amount","分开读取强化食品标识和每份元素含量","资料图列出不同强化食品。名称可以提示添加了哪种成分，比较某元素的量还要核对标示数值、单位和份量。",'labelQty','钙强化','mg',80,100,1],
    ["hujiao-nine-upper-folio-98","辨别营养标签与宣传范围","元素资料中的讨论要求审看有关成分的说法。",'labelQty','含铁','mg',2,100,1],
    ["hujiao-nine-upper-folio-110","统一食品成分表中的克和毫克","食品标签以不同的质量单位标示多项成分。",'labelQty','钙','g',.12,100],
    ["distinguish-a-solubility-denominator-from-a-mass-fraction-denominator","分清每百克水与每百克溶液的分母","习题专门检验把“100 g水中最大的已溶量”误读成“100 g溶液里含量”的判断。",'ratioWater',25,25],
    ["convert-a-target-mass-fraction-to-a-solute-per-water-demand-before-checking-saturation","把目标质量分数换成每百克水的需求再判断是否可达","目标为w%时，每100 g目标溶液中含w g溶质和(100−w) g溶剂。折算到每100 g溶剂所需溶质，再同题给温度下的溶解度比较，判断目标均一溶液是否可达。",'ratioWater',20,20],
    ["calculate-dilution-with-conserved-solute-mass-and-a-changing-total","用溶质质量守恒求加水稀释量","稀释时只加水，溶质质量不变，溶液总质量增加。先用原总量和比例求溶质量，再由目标质量分数求新总量，二者的总量差就是加水量。",'dilute'],
    ["use-density-to-turn-a-solute-per-volume-label-into-a-mass-fraction","用溶液密度把每百毫升的含量换成质量分数","每百毫升含多少克以体积为基准，质量分数以溶液质量为基准。比较标签前先把相应体积按溶液密度换成该份总质量。",'perVol'],
    ["trace-purity-factors-for-ore","用两层质量分数从矿石总量追到铁元素质量","含杂质的矿石不能直接按纯物质计算。先用矿石中主要成分的质量分数求出这部分质量，再用该成分中的铁元素质量分数求铁的质量。",'twoStage'],
    ["interpret-crust-element-mass-shares-at-the-reported-scale","按地壳质量分数读组成图和适用范围","各扇区把同一个地壳总质量作为分母，元素所占质量可按比例求出。单块岩石的组成取决于样品，不能由全球地壳平均图直接推出。",'crust']
  ],{share,liquid,weights,ratio,density,labelQty,ratioWater,
    dilute:()=>['取 100 g 均匀盐水，初始质量分数 12%。只增加水，观察盐量及浓度变化。',[R('增加水量',0,300,60,'g',5),R('目标',3,12,6,'%')],([n,p])=>[
      head('溶质保持 12 g')+cup(82,150,110,24)+cup(270,150,110,24+.22*n)+vector(150,103,57,0)+track(0,n,300),
      '现有 '+(100+n)+' g，浓度 '+round(1200/(100+n),2)+'%。达到 '+p+'% 时需加水共 '+round(1200/p-100)+' g。']],
    perVol:()=>['一份虚拟溶液体积 100 mL。调节标签密度，再将每百毫升的含量折算成质量分数。',[R('密度',1,1.5,1.25,'g/mL',.05),R('溶质',1,20,5,'g')],([d,n])=>[
      head('100 mL × '+d+' g/mL')+bar(25,72,310,n,d*100,orange,sea,33)+words(180,141,'溶液质量 '+round(100*d)+' g')+track(0,d-1,.5),
      n+' g ÷ '+round(100*d)+' g × 100% ≈ '+round(n/d)+'%。']],
    twoStage:()=>['矿石中含氧化铁，其余不含铁。按 Fe₂O₃ 计，铁的质量分数为 70%。追踪两级组成。',[R('样品',10,100,50,'g'),R('氧化铁占比',0,100,80,'%')],([m,p])=>[
      head('矿石 → 氧化铁 → 铁元素')+repeat(3,i=>rect(28,48+40*i,218*[1,p/100,.007*p][i],19,[slate,clay,blue][i],3)+words(293,62+40*i,round(m*[1,p/100,.007*p][i])+' g',96))+track(1,p,100),
      '氧化铁 '+round(m*p/100)+' g，其中铁元素 '+round(m*p*.007)+' g。']],
    crust:()=>['按题图给定的地壳平均组成建立质量模型。点选统计范围，比较单项和合计。',[R('模型总质量',10,500,100,'kg',10),C('计入',['氧','硅','氧和硅'],2)],([m,k])=>[
      head('地壳组成模型 · 不代表单块岩样')+rect(30,70,145.8,39,teal,3)+rect(175.8,70,78.9,39,orange,3)+rect(254.7,70,75.3,39,fog,3)+words(180,141,'氧 48.60% · 硅 26.30%')+choose(['氧','硅','氧和硅'],k,1),
      '所选占 '+[48.6,26.3,74.9][k]+'%，对应 '+round(m*[.486,.263,.749][k])+' kg。']]
  });
  const formulas={
    'H₂O':['H₂O','H O','氧化物'], 'NaCl':['NaCl','Na Cl','盐'], 'MgO':['MgO','Mg O','氧化物'], 'CaCO₃':['CaCO₃','Ca C O','盐'],
    'CH₄':['CH₄','C H','有机物'],'CO₂':['CO₂','C O','氧化物'],'O₂':['O₂','O','单质'],'N₂':['N₂','N','单质'],
    'Fe₂O₃':['Fe₂O₃','Fe O','氧化物'],'Cu':['Cu','Cu','单质'],'Ar':['Ar','Ar','单质'],'Na':['Na','Na','单质'],
    'HCl':['HCl','H Cl','酸'],'Na₂CO₃':['Na₂CO₃','Na C O','盐'],'醋酸':['CH₃COOH','C H O','有机酸'],
    '蔗糖':['C₁₂H₂₂O₁₁','C H O','有机物'],'葡萄糖':['C₆H₁₂O₆','C H O','有机物'],'Fe':['Fe','Fe','单质'],'Ca':['Ca','Ca','单质']
  };
  const components=(name,l,u=1)=>{const ids=l.split(' '),names=ids.map(k=>formulas[k]);
    return ['查看'+name+'的成分模型。选择一种成分，再切至混合样品，对照物质种数与元素种数。每个标记代表一种物质的份额，不代表实际粒子或配比。',[C('主成分',ids),C('样品',['单一成分','加入下一种'],u),R('首种份额',1,9,7,'格')],([i,k,x])=>{
      const a=names[i],b=names[(i+1)%ids.length],set=new Set((a[1]+(k?' '+b[1]:'')).split(' '));
      return [head(name+' · '+(k?'2 种成分':'1 种成分'))+repeat(10,j=>{
        const z=k&&j>=x;
        return rect(29+61*(j%5),54+49*Math.floor(j/5),56,41,z?peach:mint,6,z?earth:teal,1)+words(57+61*(j%5),80+49*Math.floor(j/5),z?ids[(i+1)%ids.length]:ids[i],53);
      })+track(2,x-1,8),
      '主成分 '+a[0]+' 属于'+a[2]+'。'+(k?'成分份额 '+x+'∶'+(10-x)+'，整个样品是混合物。':'只含 1 种物质。份额预设 '+x+' 格，仅用于混合样。')+'共 '+set.size+' 种元素，'+[...set].join('、')+'。'];
    }];
  };
  const freeze=(sub,n,k)=>['观察'+sub+'的状态模型。改变记录时刻和前后状态，切换追踪标记。图中符号只用于标记同一种物质。',[C('状态',['固体','液体','气体'],n),C('另一个时刻',['固体','液体','气体'],k),R('标记序号',1,12,4,'号')],([a,b,j])=>{
    const names=['固态','液态','气态'],tags=[['不变','熔化','升华'],['凝固','不变','汽化'],['凝华','液化','不变']];
    return [split('前 · '+names[a],'后 · '+names[b])+repeat(2,h=>{
      const t=h?b:a,x=91+h*178;
      return panel(x-70,46,140,103,ice)+repeat(12,i=>{
        const u=t===2?x-56+31*i%105:x-43+i%4*28+(t?sin(41*i)*5:0),y=t===2?55+43*i%81:134-Math.floor(i/4)*22+(t?cos(i*29)*6:0);
        return dot(u,y,8,i+1===j?gold:teal,ink,1);
      });
    })+track(2,j-1,11),
      sub+' · '+tags[a][b]+'。两边均标 12 份，追踪的第 '+j+' 份物质身份没有改变。'+(a===b?'只对比同态示意。':'这组变化只涉及物态。')];
  }];
  const identity=(name,seen,k=0)=>['观察'+name+'的示意档案。先查看现象，再补充前后成分记录。切换模拟核验结果，看哪些结论有独立证据。',[C('资料',['仅现象','补充检验']),C('模拟核验',['原物质仍在','查到新物质'],k),R('变化份额',1,6,4,'格')],([z,j,n])=>[
    head(seen+' · 变化标记 '+n+'/6')+repeat(2,h=>repeat(6,i=>{
      const x=47+53*i,y=67+61*h,m=h&&i<n;
      return dot(x,y,19,m?peach:sky,m?earth:blue,1.5)+words(x,y+5,h&&!z?'?':m&&j?'乙':'甲',31)
    }))+words(180,162,z?'甲、乙表示不同成分':'下排成分未核验',231)+track(2,n-1,5,30,185,300),
    '可见现象为'+seen+'。'+(!z?'选择的核验假设为“'+(j?'有新物质':'仅原物质')+'”，尚未作为证据。':j?'确认 '+n+' 份改变身份，并排除混入时，支持发生化学变化。':'确认仍为原物质，示意中没有形成新物质。')]];
  const air=(name,n=100,r=21)=>['按相同温压下的体积分数读'+name+'。改变气体总体积与氧气占比，检查总量和占比怎样分别变化。',[R('总体积',50,500,n,'mL',10),R('氧气份额',1,99,r,'%'),C('余项',['仅氮气','氮气及另 1% 其他气体'],r===21?1:0)],([v,x,k])=>[
    head('总体积 '+v+' mL')+repeat(100,i=>rect(34+i%10*12,45+Math.floor(i/10)*12,10,10,i<x?teal:i<100-k?blue:orange,2))+
      tag(247,61,'氧 '+x+'%',151,mint)+tag(247,103,'氮 '+(100-x-k)+'%',151,ice)+tag(247,144,'其他 '+k+'%',151,peach)+track(1,x-1,98,31,185,298),
    '氧气 '+round(v*x/100)+' mL，氮气 '+round(v*(100-x-k)/100)+' mL，其他 '+round(v*k/100)+' mL。'+(x===21&&k?'接近常用干燥空气模型。':'这是自定组分模型。')]];
  const membrane=(q)=>['理想尺寸筛分，只比较图中直径和孔径。小于孔径时通过，其余暂记截留。不模拟真实溶质相互作用。',[R('孔径',2,45,q,'nm'),C('阶段',['分离前','分离后'],1)],([d,k])=>{
    const sizes=[5,13,28,40],N=sizes.filter(v=>v<d).length;
    return [board()+line(179,14,179,83-d/2,slate,8)+line(179,83+d/2,179,154,slate,8)+
      repeat(4,i=>{const n=sizes[i],x=41+75*(i%2)+(k&&n<d?183:0),y=29+75*Math.floor(i/2);
        return dot(x,y,n/2,n<d?teal:orange,ink,1)+words(x,y+41,n+' nm',72);
      })+track(0,d-2,43),'孔径 '+d+' nm，'+(k?'通过 '+N+' 种，截留 '+(4-N)+' 种。':'尚未分流。')+'通过小颗粒的液体也可能含有多种成分。'];
  }];
  const vapor=(q)=>['对照同压下液氮、液氧的近似沸点。改变模拟温标，查看哪一成分先跨过沸点。图中只比较纯物质数据。',[R('温度',-205,-175,q,'℃')],([t])=>[
    head('低温区间 · '+t+' ℃')+repeat(2,j=>{
      const u=j?-183:-196,x=30+(u+205)*10;
      return line(30,63+j*62,330,63+j*62,fog,7)+pin(x,63+j*62)+words(175,91+j*62,(j?'氧':'氮')+' · '+u+'℃ · '+(t===u?'在沸点':t<u?'低于沸点':'高于沸点'));
    })+line(30+(t+205)*10,44,30+(t+205)*10,139,blue,2)+track(0,t+205,30),'两者沸点约差 13℃，当前温度 '+t+'℃。利用沸点差分离不改变分子身份。']];
  register([
    ["classify-pure-mixture","依据成分区分纯净物和混合物","纯净物在所讨论的尺度上由一种物质组成。混合物含两种或更多种物质；外观看起来均匀也可能是混合物。",'components','水与盐','H₂O NaCl'],
    ["element-compound-classification","按元素种类辨认单质与化合物","单质是只含一种元素的纯净物。化合物是含两种或更多种元素的纯净物。混合物应另行区分。",'components','单质与化合物','O₂ H₂O NaCl',0],
    ["classify-oxides-by-purity-two-elements-and-oxygen","按纯净物、两种元素和含氧三个条件识别氧化物","氧化物是由两种元素组成且其中一种为氧元素的化合物。氧气是单质，含氧的多元素化合物以及含氧的混合物都需要按其实际组成分类。",'components','含氧不等于氧化物','MgO CaCO₃ O₂ NaCl',0],
    ["audit-pure-substance-and-element-count-branches-in-a-classification-tree","按物质种数和元素种数两层校验分类树","原页分类框图先按是否只含一种物质分支，再在纯净物分支里查元素组成。练习把样品记录过两层，并核对所数的是样品、物质还是元素种类。",'components','分类树','Cu H₂O 蔗糖 O₂ N₂',0],
    ["salt-formula-vs-source","区分碳酸钙的化学式与含它的天然材料","常见盐用途表把碳酸钙与大理石、贝壳等材料联系起来。主要成分相同不代表天然材料的组成和用途完全相同。",'components','碳酸钙与天然杂质','CaCO₃ MgO'],
    ["methane-mixture-name","区分甲烷的化学式与含甲烷的混合物","常见有机物材料将甲烷与天然气等来源相联系。叙述“主要成分”时仍应保留混合物中可能存在其他成分的信息。",'components','甲烷与混合气','CH₄ CO₂'],
    ["beijing-nine-upper-water-questions","区别对一份水样和对水这种物质的提问","“河水里有什么”和“水由哪些元素组成”都提到了水，前者涉及一份具体样品，后者涉及水这种物质本身。",'components','水和含盐水样','H₂O NaCl',0],
    ["beijing9-lower-daily-acids","从熟悉的食品名称检索所含酸","食醋和饮料等日常实例用于区分产品名称与所含成分。",'components','食醋成分简图','醋酸 H₂O'],
    ["hujiao-nine-upper-folio-61","区分纯水和天然水样","天然水中的杂质说明水样与纯水不完全相同。",'components','河水中的溶解盐','H₂O NaCl'],
    ["substance-count-samples","按物质种类辨别均匀样品是否纯净","只含一种物质的是纯净物，含两种或更多物质的是混合物。观察到一种颜色、一个物态或一种元素都不足以证明只有一种物质。",'components','均一样品','NaCl H₂O'],
    ["distinguish-element-in-a-mixture-from-a-matching-elementary-substance","区分样品含某元素和样品含该元素的单质","元素表示质子数相同的一类原子。样品即使含某元素，也可能以化合物或离子的形式存在。要判断其中是否有该元素的单质，需知道组成和结构或取得相应鉴别证据。",'components','含钙与钙单质','CaCO₃ Ca',0],
    ["beijing9-lower-ore","从矿物名称回到金属元素存在形式","金属矿石图列出主要成分，用化学式可判断元素存在形式。",'components','赤铁矿主要成分','Fe₂O₃ Fe',0],
    ["beijing9-lower-marine","分清海水中的元素和化合物","章首页把海洋资源开发与盐的组成和应用联系起来。",'components','含钠与钠单质','NaCl Na',0],
    ["beijing9-lower-marine-life","对照海洋生物图和壳体成分说明","海带、贝壳和珊瑚图片把海洋生物与无机成分联系起来。",'components','壳体主要成分','CaCO₃ H₂O'],
    ["recognize-a-chemical-salt-by-its-ion-pair-and-distinguish-it-from-food-salt","按盐的组成识别氯化钠、碳酸钠等常见盐","课内盐类通常可用金属离子或铵根离子与酸根离子组成的化合物来辨认。日用食盐以氯化钠为主要成分。纯碱是碳酸钠，小苏打是碳酸氢钠，碳酸钙可见于石灰石等材料。物质需按组成归类，俗名和外形不能代替化学式。",'components','盐的集合','NaCl Na₂CO₃ CaCO₃',0],
    ["match-common-salt-uses-to-tested-properties-rather-than-to-similar-names","用性质和用途证据辨认几种常见盐的实际角色","常见盐各有组成与性质。氯化钠见于食盐，碳酸钠可用于某些工业原料，碳酸氢钠可作为一些食品配料的组成，碳酸钙可见于建筑材料。判断用途时还须核对品级、配料范围和所需性质，不能因为都是盐就推断可互换。",'components','石材成分卡','CaCO₃ Na₂CO₃',0],
    ["daily-product-component","区分日用品名称和其中的酸碱盐成分","生活实例把食醋与醋酸、熟石灰与氢氧化钙、食盐与氯化钠相联系。说明物质类别时应点明是给哪一种成分分类。",'components','调味品成分','醋酸 H₂O'],
    ["separate-familiar-name-and-formula-card","从生活用语中的酸和碱回到具体成分","课题开头对照生活中酸和碱的说法与化学分类。看到商品俗名后，还应核对它所指的主要成分或物质类别。",'components','食用碱成分','Na₂CO₃ NaCl',0],
    ["beijing9-lower-table-salt","分辨食盐、氯化钠和盐类三个名称","氯化钠资料把日常口语中的盐与化学上的一类盐相区别。",'components','食盐成分模型','NaCl H₂O',0],
    ["beijing9-lower-alkali-name","解释纯碱俗称中的碱字","盐湖资料中纯碱是碳酸钠的俗称，名称和类别并不完全一致。",'components','纯碱与盐类','Na₂CO₃ CaCO₃',0],
    ["classify-familiar-organic-and-inorganic-compounds-with-carbon-containing-exceptions","判断常见有机物和含碳无机物的类别","糖类、油脂、蛋白质及许多燃料属于有机物。含碳是常见有机物的组成线索，但课堂仍将一氧化碳、二氧化碳、碳酸盐等归为常见无机物。还要先辨认一个物品是单一物质还是含多种成分的混合物。",'components','含碳物质','葡萄糖 CO₂ CaCO₃',0],
    ["condiment-component-class","在调味品资料中按具体成分辨别有机物","习题提出从调味品中的成分判断物质类别。应明确是在给食糖中的蔗糖、食醋中的醋酸等成分分类，不能把混合物当作单一化合物。",'components','糖与盐','蔗糖 NaCl',0],
    ["nutrition-organic-inorganic","在营养物质分类中分清有机类与无机类","本页把水、矿物质以及糖类、蛋白质、油脂和维生素并列介绍。按化学类别归组，应把水和矿物质同后四类区分开。",'components','有机与无机','葡萄糖 H₂O NaCl',0],
    ["hujiao-nine-upper-folio-96","用两重条件核对氧化物","元素表后的分类说明区分单质、化合物与氧化物。",'components','氧化物筛查','H₂O O₂ NaCl',0],
    ["distinguish-phase-change-from-decomposition-in-water-records","比对水蒸发与分解时粒子身份是否改变","活动把水的变化与组成联系起来。出现气态物质时，先确认仍是水分子还是已经生成其他分子。",'freeze','水',1,2],
    ["beijing-nine-upper-bj-vapor","区分液体减少与生成新物质","一份液体减少可能对应蒸发等多种原因。要说明化学变化，还需找到生成新物质的证据。",'freeze','液体样品',1,2],
    ["beijing-nine-upper-bj-flow","从生产流程图判断物质是否改变身份","生产过程图可能把物态变化与化学变化画在相邻方框中，应沿箭头比较每一段前后的物质名称。",'freeze','水蒸气',2,1],
    ["beijing-nine-upper-bj-ice","通过干冰的物态变化核对分子身份","干冰是固态二氧化碳。固体直接变为气体时，粒子之间的距离改变，二氧化碳分子本身没有换成别种分子。",'freeze','二氧化碳',0,2],
    ["beijing-nine-upper-bj-cool","区分制冰过程中的状态变化与能量回收","冰场示意图中二氧化碳改变状态转移热量，水在失去热量后凝固。两种物质要分别追踪。",'freeze','二氧化碳',1,2],
    ["hujiao-nine-upper-folio-16","蜡烛变化中分别查找新物质","蜡的熔化和燃烧体现两种不同类型的物质变化。",'freeze','蜡的状态简图',0,1],
    ["hujiao-nine-upper-folio-44","追踪氧气物态改变后的身份","液氧和固态氧图片把颜色与聚集状态联系起来。",'freeze','氧气',2,1],
    ["hujiao-nine-upper-folio-58","对照三态水的微粒组成","水的三态与组成问题指向不同层次的变化。",'freeze','水',0,1],
    ["hujiao-nine-upper-folio-109","追踪物态变化中不变的粒子","本章作业通过水的三态变化考查微观解释。",'freeze','水',2,1],
    ["hujiao-nine-upper-folio-142","由干冰和气体判断状态变化","干冰图片与二氧化碳物态资料展示固气差别。",'freeze','干冰',0,2],
    ["hujiao-nine-upper-folio-164","按二氧化碳的变化类型整理资料卡","章末作业综合判断二氧化碳的性质与变化。",'freeze','二氧化碳',2,0],
    ["bubbles-evidence","辨别气泡能否证明生成了新物质","气泡表示有气体出现。判断化学变化要比较变化前后的物质种类，仅凭气泡不能认定生成新物质。",'freeze','水的汽化与液化',1,2],
    ["separate-distillation","按挥发性差异选择蒸馏","可利用液体成分挥发性差异分离。蒸气进入较冷处冷凝，得到以较易挥发成分为主的液体。",'freeze','水蒸气冷凝',2,1],
    ["reaction-evidence-differentiate","通过独立证据区分冒泡和生成新物质","冒泡有多种原因，例如沸腾、溶解的气体跑出或生成新气体。判断是否反应应确认物质组成确有变化。",'identity','纯水图像','出现气泡'],
    ["test-what-conserved-total-mass-can-establish-about-new-substances","从相同总质量的记录判断有无生成新物质的证据","本页小结给出质量守恒和原子重新组合的解释，练习另从物质组成变化、粒子变化及质量记录考查证据范围。",'identity','封闭体系','总质量相同',1],
    ["classify-each-stage-with-verified-composition-or-state-evidence","沿连续过程逐段核对是否形成新物质","原页复习第2题并列材料形状、能量形式与发生化学变化的过程。选练给虚构阶段记录，依据是否证实有新物质判断每一段。",'identity','金属表面','外观改变',1],
    ["mark-an-unchecked-product-identity-as-missing-in-a-change-record","在前后物质记录中区分未核身份与未发现新物质","识别未核查的记录格。外观相近或空格用于指出材料缺失，后续身份资料才支持对应结论。",'identity','颜色记录','颜色未变'],
    ["use-unchanged-identity-to-classify-an-irreversible-change-of-shape","用物质身份判断难以恢复原形的变化","不能恢复原样只说明形状或状态恢复困难，分类先看题给身份鉴别资料。",'identity','纸片记录','形状改变'],
    ["separate-the-observed-phenomenon-column-from-the-equation-column","用现象和符号两栏核查物质变化记录","本页的观察表将现象和化学方程式分列，式子中的沉淀符号和观察栏记录来自不同表达。",'identity','遮挡画面','未能看清'],
    ["separate-an-observation-line-from-a-product-identity-in-a-metal-record","把现象记录与产物身份鉴定分成两列","6.2 的回顾证据有“观察到的现象”和“查明的产物”两种信息，本题仅阅读虚构结果。",'identity','纸条颜色','颜色变深'],
    ["separate-a-color-reversal-from-a-complete-composition-reversal","把颜色恢复与全部物质恢复区分开","记录图中颜色有先后变化。颜色回到原来只说明该观察指标恢复，不能代替对全部成分的检验。",'identity','颜色复原','紫色再次出现'],
    ["co2-visibility-limits","分清反应发生与出现可见沉淀","二氧化碳与不同碱溶液的记录并不都呈现明显沉淀。判断发生变化和选择有明显现象的证据是两个不同问题。",'identity','沉淀记录','未见可见沉淀',1],
    ["distinguish-inward-moisture-and-carbon-dioxide","区分固体吸湿增重与空气中物质参与反应的增重","练习讨论物质接触空气后的变化。增加的质量可能来自空气中的水分，也可能与空气中其他成分参与反应有关。判断变化类型还要查看物质身份。",'identity','样品称量','质量增加',1],
    ["beijing-nine-upper-flame-versus-glow","判断明亮发光能否单独证明发生了燃烧","判断一幅发光场景是否涉及燃烧，要看是否有物质发生了相应的化学反应。照片不能直接给出物质身份。",'identity','亮光来源','出现亮光'],
    ["beijing9-lower-bubbles","区分析出气体与新物质生成","饮料气泡与鱼缸图把气体溶解和环境条件联系起来。",'identity','汽水样品','出现气泡'],
    ["hujiao-nine-upper-folio-3","将气泡和气体名称分别记录","现象解读把产生气泡与解释气体来源分开。",'identity','微小气泡','出现小泡'],
    ["hujiao-nine-upper-folio-17","对生活变化逐项判断物质身份","变化分类练习与现象图要求识别不同性质的变化。",'identity','冰融化与锈蚀','外观改变',1],
    ["hujiao-nine-upper-folio-18","用加工前后的物质种类判断切磨","金刚石切磨案例提示辨别形状变化与物质变化。",'identity','金刚石切磨','轮廓改变'],
    ["hujiao-nine-upper-folio-33","从变化清单找物质身份不同的一项","章末作业把变化分类和组成信息放在一起检验。",'identity','铁锈与原铁','表面变化',1],
    ["compute-a-dry-air-component-volume-with-the-correct-mixture-denominator","按体积分数估算干燥空气中的氧气、氮气及其他成分","常用近似下，干燥空气中按体积约有 78% 氮气、21% 氧气，其余为氩、二氧化碳等。成分体积用同条件下混合气总体积乘体积分数。忽略水汽的近似不能直接当作所有地点和所有空气样本的精确记录。",'air','干燥空气'],
    ["beijing-nine-upper-composition-history","对照历史解释与新的空气组成证据","旧观点若主张空气只有一种物质，就要看后来的记录能否给出与这一观点冲突的证据。",'air','多种成分'],
    ["beijing-nine-upper-membrane-share","从分离前后的组分表核对剩余份额","膜分离图给出不同位置的气体组成，某组分所占比例与它的总量应分开比较。",'air','比例变化',200,30],
    ["hujiao-nine-upper-folio-37","用总体积确定空气中氧气份额","氧气体积分数的定义以整份空气为参照。",'air','空气份额'],
    ["hujiao-nine-upper-folio-39","在空气组成史中辨别新证据","空气成分的发现史展示旧解释如何被修正。",'air','其他气体'],
    ["hujiao-nine-upper-folio-40","对照体积份额判断空气类别","空气组成资料列出主要组分及其体积分数。",'air','空气组成'],
    ["hujiao-nine-upper-folio-42","核对空气组分份额和余项","单元练习要求用空气组成信息解释资源用途。",'air','非氮部分'],
    ["hujiao-nine-upper-folio-52","区分富氧气流的浓度与氧气量","膜分离和分子筛示意体现不同气体的分离效果。",'air','富氧样品',100,60],
    ["hujiao-nine-upper-folio-79","辨别气体含量的体积口径","章末对空气组成的判断需要辨清百分数含义。",'air','体积口径',300,21],
    ["match-settling-filtration-and-adsorption-to-distinct-water-quality-problems","按杂质去向区分沉降、过滤和吸附的作用","沉降可让部分悬浮颗粒在静置时分离，过滤依靠多孔介质拦下大于孔隙的颗粒，吸附利用材料表面对某些成分的吸附作用。每项处理都有对象，水澄清只说明部分指标改善。",'mixture','沉降记录',2],
    ["hujiao-nine-upper-folio-62","描述浑水静置前后的分层","水井史料和净水图片引出水中悬浮颗粒的去向。",'mixture','静置过程',2],
    ["compare-two-desalination-diagrams-by-which-component-reaches-the-product","比较两张淡化图中进入产品支路的是哪一类粒子","海水淡化页把两种分离原理配图展示，练习只读结果支路和图例，不复述技术实施。",'membrane',7],
    ["beijing-nine-upper-filter-branches","对照不溶颗粒与溶解物的不同去向解释滤液组成","简图把大于孔径的不溶颗粒画在一侧，把水和溶解物画在另一侧。读图不能把清澈直接理解为纯净。",'membrane',15],
    ["beijing-nine-upper-membrane-cutoff","按粒径范围判断理想膜模型的适用边界","题中把颗粒视为刚性小球模型，直径小于孔径才能通过。要判断整组能否通过，需查看全部粒径范围。",'membrane',20],
    ["hujiao-nine-upper-folio-63","判断滤后清液还能含有什么","过滤图示联系生活中对不同杂质的分离。",'membrane',12],
    ["beijing-nine-upper-gas-boiling-order","从沸点表解释组分挥发的先后","空气分离资料把不同组分的沸点列为负温度。比较时按数轴从小到大排列，不把负号省掉。",'vapor',-194],
    ["separate-air-fractionation-from-oxygen-formation","按分离前是否已有氧气区分分离和生成","制取氧气的介绍并列空气分离和物质变化。分离利用成分间的物性差异，原有氧分子的身份不变。",'vapor',-198],
    ["hujiao-nine-upper-folio-50","按沸点资料判断分离是否生成新物质","工业用氧的资料联系气体液化与沸点差异。",'vapor',-181],
    ["compare-perceived-temperature-change-with-chemical-energy-transfer-in-controlled-records","用温度记录和对照识别化学变化中的能量转移","物质变化伴随能量转移。若观察环境受控，周围因得到系统转出的热而升温，可作为放热的证据，降温也可能说明过程从周围取热。物理过程同样可使温度改变，化学反应还需辨认新物质。",'solutionHeat',21,27],
    ["beijing-nine-upper-reaction-columns","把化学变化的物质记录和能量记录分列","一份反应资料可以同时包含物质身份和能量转移两类证据。按问题归类后，注意一类证据不能随意替代另一类。",'solutionHeat',22,29],
    ["beijing-nine-upper-nutrition-element","分清成分标签里的元素量和化合物量","食品成分表中的钙、铁等表示相应元素的含量。组成化合物的其他元素也有质量。",'labelQty','钙元素','mg',120,100]
  ],{components,freeze,identity,air,mixture,membrane,vapor,solutionHeat,labelQty});
  const acid=n=>n<7?'酸性':n===7?'中性':'碱性';
  const phColor=v=>['#a02c42','#bf414a','#d85743','#e88048','#ed9c42','#edbe53','#c2ca64','#58b687','#23969c','#207aaf','#3d63ba','#6355aa','#75509f','#784788','#693e81'][Math.round(v)];
  const scale=(name,x,y)=>['按常温水溶液模型比较'+name+'。色带是本图的数值图例，不代表样品本色。拖动读数，检查中性界线。',[R('甲 pH',0,14,x,'',.1),R('乙 pH',0,14,y,'',.1)],([a,b])=>[
    head(name+' · 常温')+repeat(15,i=>rect(15+22*i,76,22,34,phColor(i),1)+words(26+22*i,133,i,21))+
      vector(26+22*a,47,0,26,rose)+vector(26+22*b,158,0,-43,blue)+track(0,a,14,26,183,308),
    '上标甲 '+a+'，'+acid(a)+'。下标乙 '+b+'，'+acid(b)+'。乙比甲的 pH 改变 '+round(b-a)+'。']];
  const litmus=(name,s)=>['使用课内简化指示表，包括明确酸性、中性、明显碱性三组参照。切换'+name+'的参照栏，核对同色是否唯一。图中不模拟过渡色。',[C('参照',['酸性','中性','碱性'],s),C('指示表',['石蕊','酚酞'],name==='酚酞'?1:0)],([i,k])=>{
    const colors=k?[paper,paper,'#ce437d']:[rose,plum,blue],same=colors.filter(s=>s===colors[i]).length;
    return [head((k?'酚酞':'石蕊')+' · 三种示意参照')+repeat(3,j=>tap(0,j,cup(74+106*j,132,75,64,colors[j])+words(74+j*106,154,['酸性','中性','碱性'][j],88)+
        (i===j?pin(74+j*106,52,orange):'')))+choose(['石蕊','酚酞'],k,1),
      '选中 '+['酸性','中性','碱性'][i]+' 参照。相同示意色在 '+same+' 栏出现，'+(same>1?'仅看颜色不能唯一确定。':'可在这三种参照间区分，不能反推精确 pH。')];
  }];
  const stripes=(name,a,b,c,d,n)=>['比较'+name+'的资料区间。移动游标到公共范围，检验端点是否属于两者。',[R('读数',0,14,n,'',.1),C('显示',['原始分栏','重叠区'])],([v,k])=>{
    const x=n=>24+22*n,l=Math.max(a,c),h=Math.min(b,d);
    return [head(name+' · 含端点')+frame(24,50,308,89,14,2)+rect(x(a),61,22*(b-a),21,teal,2)+rect(x(c),105,22*(d-c),21,orange,2)+
      (k?fade(.55,rect(x(l),51,22*(h-l),88,plum,1)):'')+line(x(v),44,x(v),142,ink,2)+words(180,158,'甲 '+a+'～'+b+' · 乙 '+c+'～'+d)+track(0,v,14,24,182,308),
      v+' 所在分栏数 '+((v>=a&&v<=b?1:0)+(v>=c&&v<=d?1:0))+'。公共范围 '+l+'～'+h+'。'];
  }];
  const neutral=q=>['纸面中和模型。以盐酸和氢氧化钠溶液中的特征离子为例，每个圆点表示同等物质的量。忽略水自身电离。',[R('H⁺ 份数',1,10,q,''),R('OH⁻ 份数',1,10,6,''),C('标记',['原始清单','配对后'],1)],([a,b,k])=>{
    const n=Math.min(a,b);
    return [head('H⁺ 与 OH⁻ 按 1∶1 配对')+repeat(2,i=>repeat(i?b:a,j=>dot(36+32*j,65+55*i,13,k&&j<n?sea:i?blue:rose)+words(36+32*j,69+55*i,i?'−':'+',23,paper)))+
      (k?repeat(n,i=>line(36+32*i,80,36+32*i,105,teal,2)):'')+track(1,b-1,9),
      '模型中 '+n+' 对可生成水。'+(k?'剩余 H⁺ '+(a-n)+' 份，OH⁻ '+(b-n)+' 份。':'清单仍按配对前显示。')+'其他离子省略。'];
  }];
  const salt=(name,q)=>['比较'+name+'的阳离子和阴离子。切换分类条件，统计同组样品数。组成分类与水溶液酸碱性分开。',[C('样品',['NaCl','Na₂CO₃','Na₂SO₄','CaCO₃'],q),C('归组',['阳离子','阴离子'])],([n,k])=>{
    const vals=k?['Cl⁻','CO₃²⁻','SO₄²⁻','CO₃²⁻']:['Na⁺','Na⁺','Na⁺','Ca²⁺'];
    return [head('按'+(k?'阴':'阳')+'离子归组')+repeat(4,i=>{
      const x=54+i*84;return tap(0,i,rect(x-38,54,76,85,vals[i]===vals[n]?mint:ice,7,i===n?ink:slate,i===n?3:1)+words(x,83,['NaCl','Na₂CO₃','Na₂SO₄','CaCO₃'][i],73)+words(x,118,vals[i],70));
    })+choose(['阳离子','阴离子'],k,1),
      '按 '+vals[n]+' 归组，列出的盐中共有 '+vals.filter(v=>v===vals[n]).length+' 种同组。'+(n===1?'碳酸钠属于盐，其水溶液呈碱性。':'')];
  }];
  const chartTime=(name,values,u,x,step,q=1)=>['按'+name+'的原始点读取。选择相邻记录，比较起点终点、区间变化和全程极值，图线仅连接记录。',[R('结束点序号',2,values.length,q+1,'点'),C('范围',['上一点起','首点起'])],([n,k])=>{
    const b=n-1,a=k?0:b-1,l=Math.min(...values),h=Math.max(...values),X=i=>36+288*i/(values.length-1),Y=i=>135-77*(values[i]-l)/(h-l);
    return [head(name+' · '+u+(k?' · 首点起':' · 相邻点'))+frame(36,58,288,77,values.length-1,3)+repeat(values.length,i=>
      (i?line(X(i-1),Y(i-1),X(i),Y(i),i>a&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,values[i],60)+words(X(i),157,x+i*step,64))+track(0,n-2,values.length-2),
      '从 '+values[a]+' 至 '+values[b]+'，改变 '+round(values[b]-values[a])+' '+u+'。全表最高 '+h+'，最低 '+l+'。'];
  }];
  const comparison=(desc,a,b,u,q=0)=>['检查'+desc+'。改变终值，切换比较口径。数字为本题或匹配的模拟记录，须保持同一单位。',[R('基准',0,u==='%'?100:a*2,a,u,Number.isInteger(a)?1:a/10),R('比较值',0,u==='%'?100:b*2,b,u,Number.isInteger(b)?1:b/10),C('核对条件',['相同','不一致'],q)],([m,n,k])=>{
    const H=Math.max(1,m,n);
    return [head(desc+' · '+u)+repeat(2,i=>rect(29,48+57*i,(i?n:m)*302/H,22,i?teal:orange,3)+words(180,91+57*i,label(i)+' '+round(i?n:m)))+track(1,n,u==='%'?100:b*2),
      '乙减甲为 '+round(n-m)+' '+u+'。'+(k?'条件不一致，不能直接归因或推广。':'同口径下可比。')];
  }];
  const diffusion=(name,p,t)=>['示意'+name+'的溶解趋势。以固定水量的基准容量 8 份为例，气体分压增大时平衡容量增大，温度上升时下降。仅作趋势演示。',[R('相对分压',.5,2,p,'倍',.25),R('温度档',1,4,t,'档')],([a,b])=>{
    const n=round(8*a*2/(1+b));
    return [head('示意容量 '+n+' 份')+cup(100,153,143,82,sky)+repeat(Math.floor(n),i=>dot(47+i*37%113,83+i*13%58,3,blue))+
      frame(194,59,140,83,3,3)+path(ids(4).map(i=>(i?'L':'M')+(194+140*i/3)+' '+(142-8*a*10/(i+2))).join(''),'none',teal,3)+pin(194+140*(b-1)/3,142-n*5)+track(0,a-.5,1.5),
      '当前平衡容量 '+n+' 份。原来若已溶 8 份，最多可能析出 '+round(Math.max(0,8-n))+' 份气体。'];
  }];
  register([
    ["ph-relative-neutral","用 pH 区分常温下溶液的酸碱性","在常温教学情境中，pH 小于七偏酸，大于七偏碱，约为七通常判断为中性。",'scale','读酸碱程度',4,7],
    ["compare-acidity-at-the-same-temperature-without-treating-ph-as-a-linear-amount","在相同温度用 pH 比较水溶液的酸碱程度并识别比例误读","常温下 pH 小于 7 表示酸性，大于 7 表示碱性。在本课比较条件下，较小的 pH 表示较强的酸性表现。pH 标度并非酸的质量百分数，也不能仅凭起始 pH 估出两份溶液中和所需用量。",'scale','比较酸性',4,6],
    ["ph-report-resolution","按色卡与仪表的分辨能力报告pH","比色读数和酸度计显示具有不同的精细程度。报告pH时要按现有记录保留合理位数，不能给粗略结果补造小数。",'scale','比色卡标记',5,6],
    ["alkaline-dilution-curve","从稀释曲线区分接近中性和跨过中性","常温下仅向普通碱性溶液加入纯水，忽略其他变化时碱性减弱。读图既要看起点和走势，也要看曲线与中性线的位置。",'scale','稀释前后示例',11,9],
    ["sensor-evidence-channels","区分中和曲线中的酸碱读数和温度读数","数字化记录可用pH和温度两类曲线描述同一变化。两条曲线的纵轴含义不同，最高温度数值不能直接当作pH。",'scale','同批样品',6.5,7],
    ["soil-structure-evidence","用土壤资料区分板结和酸化","材料分别描述土壤结构变差、透气性下降和酸化。判断每个问题都要找到相应的指标，不能用单一pH值代替结构信息。",'scale','田块两期',6.8,5.8],
    ["beijing9-lower-ph-scale","从常温刻度读出酸碱性变化","酸碱度标尺以中性值为界，两侧的变化方向不同。",'scale','与中性比较',7,9],
    ["beijing9-lower-claim","用pH资料核查日用品描述","练习中的生活用品资料可按名称、成分、读数分栏。",'scale','用品读数',8,7],
    ["beijing9-lower-ph-resolution","辨别酸碱读数的有效精度","pH的资料将变化范围和定量的酸碱度联系起来。",'scale','整数色阶',6,7],
    ["beijing9-lower-target","把工业废水问题分成指标与目标","绿色生产资料引出废水酸碱性的判断与评价指标。",'scale','水样读数',6,7],
    ["beijing9-lower-impact","同时核对资源利用与生态影响","海洋资源利用讨论提醒用生态证据检查开发活动的影响。",'scale','海水读数',8.2,8],
    ["beijing9-lower-tradeoff","从环境资料识别单一产量指标的局限","化肥资料并列农业收益和环境影响，评价时要兼顾两方面。",'scale','土壤酸碱性',6.8,6],
    ["select-a-qualitative-indicator-or-ph-paper-by-the-needed-acidity-result","按判定需求选择酸碱指示剂或 pH 试纸","不同指示剂在一定酸碱范围呈不同颜色，可用于定性对照。通用 pH 试纸配合比色表可估读 pH，但结果受色阶、样品自身颜色和试纸条件影响。单个指示剂的一种颜色经常对应多个可能范围。",'litmus','酚酞',1],
    ["verify-acid-and-base-properties-with-independent-reference-tests-and-matched-controls","用独立对照核对常见酸、碱的共同性质和差异","课堂对照用已确认的酸、碱和空白比较指示剂变化及适当反应的产物，逐项记录预期与实测。pH、可溶性及化学反应表现各自回答不同的问题。结论应以记录和适用范围为依据。",'litmus','石蕊',0],
    ["compare-acid-properties-without-inferring-concentration-from-class-or-appearance","分开判断酸的共同性质、组成和溶液浓度","盐酸是氯化氢的水溶液，硫酸溶液的溶质不同。两种溶液可以都呈酸性。只见外观或定性变色，不能直接比较溶质身份、浓度和实际风险。实验或用途应按特定物质、浓度和给定安全条件评价。",'litmus','石蕊',0],
    ["acid-common-indicator-limits","用相同显色记录说明共性并限定结论","两种稀酸的指示剂记录有共同表现。这能支持对酸性的一般判断，不能代替对酸的具体种类和含量的测定。",'litmus','石蕊',0],
    ["neutralization-color-ambiguity","区分酚酞褪色和恰好完全中和的证据","习题要求从末态颜色讨论是否存在过量酸。酚酞无色可以对应中性或酸性，仍需其他记录确定剩余成分。",'litmus','酚酞',0],
    ["crop-ph-overlap","比较作物适宜酸碱范围的重叠部分","作物资料用区间给出适宜的土壤pH。区间有重叠时，同一个读数可以同时落入两个范围，但该指标不能单独预测产量。",'stripes','水稻与甘蔗',6,7,6,8,6.5],
    ["beijing9-lower-crop-band","核对作物适宜范围的边界","作物示意图为各植物标出可比较的土壤酸碱区间。",'stripes','小麦与番茄',5.5,7,5.5,6.5,6.8],
    ["check-which-acidity-classes-a-reading-interval-can-support","用读数范围判断酸、碱或中性是否能确认","图10-3将酸性、中性与碱性的范围画在同一 pH 尺度上；资料卡片说明不同仪器的精度有差别。",'stripes','读数与临界区',6.9,7.1,6,7,7],
    ["beijing9-lower-colour-bound","用颜色区间审查恰好中和的判断","探究结论的讨论需要区分颜色变化与精确的反应终点。",'stripes','无色范围与样品',5,7,4,8,6],
    ["check-whether-a-reported-mass-fraction-difference-is-resolved-by-the-record","用记录精度判断两份质量分数能否区分","两张标签的末位小数不同，可能只是读数精度允许范围内的差别。给定估计区间时，先检查两个区间是否重叠，并在必要时保留范围。",'stripes','质量分数百分数',5,5.2,5.1,5.3,5.1],
    ["infer-neutralization-and-excess-from-the-reaction-evidence-and-amounts","用盐和水的生成与剩余组分判断中和进程","课内常见中和反应是酸与碱作用生成盐和水。结果可能仍偏酸或偏碱，取决于反应计量和剩余物质。指示剂或 pH 只能提供酸碱范围，恰好反应的判断还需与已知物质和定量记录相配。",'neutral',6],
    ["neutralization-definition-check","同时核对反应物和生成物再判定中和","课文从酸与碱生成盐和水归纳中和反应。只看到盐和水两类生成物，仍要确认反应物是否为酸和碱。",'neutral',4],
    ["beijing9-lower-neutral-label","用反应类别核对中和标签","练习将中和反应与其他生成盐的反应并列。",'neutral',8],
    ["test-base-classification-with-an-alkaline-salt-counterexample","用碳酸钠的例子区分物质类别和溶液酸碱性","新增分类题将物质名称、组成和类别并列。遇到俗称里的“碱”字，要回到物质组成核查它属于哪一类。",'salt','纯碱',1],
    ["beijing9-lower-solution-kind","核对酸碱性与溶质类别的两个标签","章末盘点把物质分类与溶液酸碱性作为不同任务。",'salt','碳酸钠水溶液',1],
    ["soda-name-property","检查苏打粉说明中类别与溶液性质是否混写","习题中的苏打粉主要成分为碳酸钠。说它属于盐，是按组成分类，说它的水溶液呈碱性，是描述溶液的性质。",'salt','苏打成分',1],
    ["salt-parts-origin","把同一批盐分别按阳离子和酸根归组","盐的对应表可以按两种维度整理。阳离子相同的盐，酸根未必相同，反过来也成立。",'salt','硫酸钠等盐',2],
    ["describe-a-discrete-ph-series-without-inventing-between-reading-values","用相邻时点的 pH 记录区分下降、持平与未测","第5题按时刻列雨水样品的 pH，并含相邻同值，要求将表写成时间曲线后分析变化。",'chartTime','9 时起 · 分钟',[6,5.8,5.8,5.5],'pH',0,5,2],
    ["beijing9-lower-segment","根据图线分段辨认读数变化","综合题里的曲线需要先核对横轴时段，再判断纵向变化。",'chartTime','水样编号',[6,6,5],'pH',1,1],
    ["distinguish-a-dissolution-temperature-peak-from-its-later-stable-reading","从同一条温度曲线区分峰值、末值与起点差","信息技术窗口用多条温度曲线展示记录过程，适合按起点、峰谷和终点分别读值；本组曲线数据全部虚构。",'chartTime','记录序号',[21,25,23,22],'℃',1,1],
    ["hujiao-nine-upper-folio-158","分清排放峰值与净排放为零","双碳目标材料解释排放总量和净排放的不同含义。",'chartTime','年份序号',[30,36,33],'万吨',1,1],
    ["hujiao-nine-upper-folio-163","归纳双碳目标时保留时间范围","归纳题要求用自己的话区分两个减排概念。",'chartTime','年份序号',[23,33,30,26,24],'万吨',1,1,2],
    ["beijing-nine-upper-climate-timescale","分辨长期气候资料和单次气温记录","要讨论二氧化碳与长期气候变化的关系，需核对记录代表的空间范围和时段。单日冷暖与多年趋势不是同一指标。",'chartTime','分期区域均值示例',[14.1,14.2,14.4,14.3],'℃',1,1],
    ["hujiao-nine-upper-folio-157","辨别长期升温和单次测温的证据","温升影响图片配合长期环境变化的讨论。",'chartTime','同一区域长期趋势示例',[13,13.5,13.2,13.8],'℃',1,1],
    ["beijing9-lower-warming","区分锈蚀中的热量和温度读数","暖贴资料把铁的变化与放热联系起来，表中还列有时间数据。",'comparison','温度',20,42,'℃'],
    ["hujiao-nine-upper-folio-184","对齐锈蚀样品的观察时刻","铁制品表面变化的探究需要分时记录。",'comparison','锈点计数',3,8,'处'],
    ["hujiao-nine-upper-folio-187","用维护前后数据评估金属防护","金属防护和废金属资料引导关注材料使用寿命。",'comparison','月报损',14,9,'件'],
    ["evaluate-a-model-water-filter-by-paired-inlet-and-outlet-measurements","用进出水配对测量评价模型滤水器并限定结论","课堂模型滤水器可用同源进水、相同取样时段和同一测量方法评估。应分别记录外观、所测溶解物指标和流速等结果。未经检验的健康相关指标不能由这些结果代替，课堂模型出水用作研究样品。",'comparison','同批处理前后',70,20,'浊度格'],
    ["limit-a-water-quality-summary-to-the-independently-recorded-indicators","水质记录各有指标，只报告各自支持的变化","第85页将不同阶段所对应的杂质类别分列，说明不同栏目不能代表同一项指标。",'comparison','颗粒指标',70,20,'分'],
    ["hujiao-nine-upper-folio-68","用前后证据评估水污染治理","综合利用资料讨论水污染防治及其效果。",'comparison','水样浓度',24,9,'mg/L'],
    ["hujiao-nine-upper-folio-69","按污染物类型评价净化目标","河水处理和生活污水问题要求辨别净化环节作用。",'comparison','悬浮颗粒计数',80,15,'颗'],
    ["compare-fuels-by-useful-energy-not-equal-fuel-mass-alone","按同一有用热量比较燃料消耗和排放","家庭燃料在使用中释放化学能，同样质量的不同燃料及装置可能交付不同有用热量。比较能源和排放要把服务对齐，例如让同量水升同一温度，说明是否还统计运输和生产。单次含碳产物检测也不能代替全流程核算。",'comparison','同热水任务用量',20,16,'份'],
    ["beijing-nine-upper-bj-classaction","为班级低碳公约选择可复查的成效指标","低碳公约应交代行动对象、统计时段和衡量方式，让其他小组能根据记录复核实际变化。",'comparison','一次性纸杯周用量',50,30,'只'],
    ["hujiao-nine-upper-folio-137","分开评价能源使用和排放变化","调查分析把燃料使用情况和排放问题联系起来。",'comparison','同区域年排放',80,60,'吨'],
    ["map-chemistry-goals-to-evidence","把化学应用的社会目标转成可核对的指标","单元首页从材料、能源、环境等角度谈化学与社会。评价一种改进时，要先说明想改变什么，再选能回答该问题的指标。",'comparison','单件包装耗塑料',8,5,'g'],
    ["hujiao-nine-upper-folio-67","统一产出后比较用水效率","年用水资料与海水淡化图引出水资源利用问题。",'comparison','每百件耗水',6,4,'吨'],
    ["hujiao-nine-upper-folio-162","为低碳行动设置可复查的指标","实践活动要求提出并评价低碳行动方案。",'comparison','同任务用纸',300,210,'张'],
    ["read-share-changes-in-a-multi-year-energy-chart","从能源构成图分开读份额变化和总量变化","多年份能源结构曲线的纵轴是比例。某种能源份额下降时，其实际用量还取决于同期总量。",'comparison','占比变化',45,38,'百分点'],
    ["hujiao-nine-upper-folio-38","用体积差估计气体减少比例","教材用气体体积减少量估计氧气所占的份额。",'comparison','气体体积',250,198,'mL'],
    ["beijing-nine-upper-tare-difference","从称量表中扣除容器质量","同一空容器与装样后整体的质量记录可以配对。用两次读数做差，先确认容器编号没有改变。",'comparison','空杯与装样',42,57,'g'],
    ["hujiao-nine-upper-folio-64","辨明吸附改善的具体指标","活性炭资料用颜色和气味变化介绍吸附效果。",'comparison','颜色深度指标',40,15,'格'],
    ["distinguish-poor-gas-solubility-from-zero-solubility","把不易溶于水和完全不溶区分开","氧气物理性质用给定条件下水中能溶解的气体量说明溶解能力。溶解量较小也可能不为零。",'diffusion','少量溶解氧',1,3],
    ["explain-dissolved-gas-loss-with-temperature-and-gas-pressure-matched","用温度和气体分压解释给定气体的溶解变化","许多常见气体在水中随温度升高而较难溶解，固定温度下提高该气体在液面上的分压通常有利于溶解。比较数据需限制气体种类、液体类型、初始浓度和传质条件。",'diffusion','饮料气体',.5,1],
    ["beijing9-lower-gas","辨认气体溶解曲线的温度趋势","气体与固体的溶解度曲线可呈不同变化方向。",'diffusion','氧气',1,1]
  ],{scale,litmus,stripes,neutral,salt,chartTime,comparison,diffusion});
  const proof=(message,control,unit,sets,start=1)=>['观察'+message+'的对照记录。两侧独立选组，核对哪些条件相同，再比较量值。所有数字均为本次模拟记录。',[C('左记录',sets.map((_,i)=>label(i))),C('右记录',sets.map((_,i)=>label(i)),start)],([a,b])=>{
    const m=Math.max(...sets.map(r=>r[2])),[k,u,v]=sets[a],[l,w,n]=sets[b],ok=k!==l&&u===w;
    return [split('记录 '+label(a),'记录 '+label(b))+repeat(2,i=>{
      const [t,s,x]=sets[i?b:a],X=i?269:91;
      return tag(X,60,t,152,ivory)+words(X,97,s,159,u===w?teal:rose)+bar(X-69,119,138,x,m,i?teal:blue,fog)+words(X,167,x+' '+unit,143);
    }),control+'；右侧比左侧'+(n>=v?'高 ':'低 ')+round(abs(n-v))+' '+unit+'。'+(ok?'已列控制条件一致，可比较。':k===l?'研究对象或处理未改变。':'另有条件改变，差异不能单独归因。')];
  }];
  const selection=(name,m,v,u,lim,base,direction=1,criterion='质量',unit='g')=>['为'+name+'筛选材料。拖动'+criterion+'上限和性能门槛，核对所有条件。表中记录均为纸面样例。',[R(criterion+'上限',0,base*2,base,unit),R(u+'门槛',0,20,lim,'格'),C('资料',['全部','仅'+criterion])],([L,d,k])=>{
    const good=m.map((w,i)=>w<=L&&(v[i]-d)*direction>=0);
    return [head(criterion+' ≤ '+L+' '+unit+' · '+u+(direction===1?' ≥ ':' ≤ ')+d)+repeat(3,i=>{
      const y=59+46*i;
      return words(38,y+4,label(i),25)+rect(65,y-11,121*m[i]/Math.max(...m),15,teal,2)+words(224,y+3,m[i]+' '+unit,64)+tag(303,y,k?'未知':v[i]+' 格',80,k?fog:good[i]?mint:peach);
    }),'有 '+m.filter(w=>w<=L).length+' 项'+criterion+'达标。'+(k?'没有性能记录，不能完成筛选。':good.some(Boolean)?'两项均达标的有 '+good.map((p,i)=>p?label(i):'').filter(Boolean).join('、')+'。':'当前没有同时达标的材料。')];
  }];
  const rebound=q=>['依次看'+(q?'橡胶受压':'弹性样条弯曲')+'前、受力时、撤力后的形状。虚线为基准，比较不同样件的残余形变。',[C('状态',['原状','加载','卸载'],2),R('峰值形变',2,12,8,'mm'),C('样件',['可恢复','部分恢复'],q?0:1)],([t,n,i])=>{
    const d=t===0?0:t===1?n:n*.5*i;
    return [head('形变 '+d+' mm')+line(48,75,312,75,slate,2,'5 3')+path('M52 75Q180 '+(75+10*d)+' 308 75'+(q?'V148H52Z':''),q?sky:'none',teal,q?3:8)+
      (t===1?vector(180,44,0,21+d*5):'')+choose(['原状','加载','卸载'],t,0),
      '峰值记录 '+n+' mm。'+(t===2?'卸载后残余 '+d+' mm，恢复比例 '+(1-d/n)*100+'%。':'还需对照卸载后的读数。')];
  }];

  const corrosion=(q)=>['铁片示意档案。甲固定为有氧、潮湿的裸铁片。改变乙的环境和观察时长，检查变量是否唯一。锈斑数只作定性演示。',[C('乙环境',['干燥有氧','有水无氧','有水有氧'],q),R('乙时长',1,10,5,'格'),C('乙表层',['裸露','连续隔离','局部缺口'])],([k,d,c])=>{
    const n=k!==2||c===1?0:c===2?Math.ceil(d/3):d;
    return [split('甲 · 5 格时长','乙 · '+d+' 格时长')+repeat(2,i=>{
      const x=25+i*178,v=i?n:5;
      return rect(x,88,132,47,slate,5)+(!i||k!==0?repeat(5,j=>dot(x+13+26*j,65,7,sea)):'')+
        (i&&c?line(x,84,x+(c===2?66:132),84,teal,7)+line(x+86,84,x+132,84,teal,7):'')+
        repeat(v,j=>dot(x+(i&&c===2?69+5*j:12+j*29%111),99+j*19%25,6,clay,sand))+
        words(x+66,168,v+' 处',115);
    }),'示意锈斑甲 5 处，乙 '+n+' 处。'+(d!==5?'时间不同，不能单独归因。':k!==2&&c?'环境和表面状态同时改变。':'只比较选定条件下的记录。')];
  }];
  const shield=(name,c)=>['放大'+name+'截面。移动检查位置，切换完整与局部破损，对照被覆盖的部分是否与外界相通。',[R('观察位置',0,10,6,'格'),C('外层',['完整','有缺口'],c)],([n,k])=>[
    head(name+' · 剖面示意')+rect(29,96,302,46,slate,3)+rect(29,75,k?158:302,19,teal,3)+(k?rect(224,75,107,19,teal,3):'')+
      vector(34+n*29,46,0,k&&n===6?52:25,rose)+words(179,125,'金属内层',184,paper)+track(0,n,10,34,178,290),
    '第 '+n+' 格：'+(k&&n===6?'外层出现通向内部的缺口。':'当前检查处仍有外层。')+(name==='导线模型'||name==='塑料包覆层'?'铜芯导电，外层塑料绝缘，破损处失去这层保护。':'完整覆盖有助于隔离介质，图示不能预测寿命。')]];
  const alloy=(name,a,b,q=0)=>['模型用颜色表示'+name+'中的不同元素。选择纯金属、合金或分装对照，比较原子排布。整合、组成及实测性能需要分别核查。',[C('记录',['纯金属','合金','各自分开'],q),R(b+'原子示意数',1,12,5,'个')],([k,n])=>[
    head(a+' 与 '+b+' · 抽象模型')+repeat(24,j=>{
      const z=k&&(k===2?j<n:j*7%24<n),m=k===2?(z?j:j-n):j,x=k===2?(z?31:210)+23*(m%6):83+39*(m%6);
      return dot(x,55+28*Math.floor(m/6),10,z?orange:teal,ink,1);
    })+track(1,n-1,11),
    (k?'24 个标记中 '+b+' 有 '+n+' 个。':'单质图只标 '+a+'；切换后将显示 '+n+' 个'+b+'。')+['只表示同种金属元素。','示意混合的金属结构，图中比例不是质量分数。','两种样品同箱不等于形成合金。'][k]]];
  const composite=(name,q)=>['观察'+name+'的示意截面。比较两部分只是并列摆放、结合成整体、或只有单一部件。',[C('关系',['并列','结合','只看基体'],q),R('增强条数',1,8,5,'根')],([k,n])=>[
    head(name)+rect(k===0?38:65,k===0?47:56,k===0?121:228,98,sky,7,slate)+
      (k===2?'':repeat(n,i=>line(k?79:190,66+i*11,k?279:316,66+i*11,clay,6)))+track(1,n-1,7),
    '记录 '+n+' 根增强条。'+['两部分仍分开。','增强部分进入连续基体并共同构成复合结构。','当前仅显示基体，无法判断增强条布局。'][k]]];
  const strands=q=>['将织物标签按质量拆分。移动涤纶份额，选择另一类纤维。比较材料来源与实际性能记录。',[R('涤纶',0,100,q,'%',5),C('其余',['棉','羊毛']),C('性能资料',['未测','有记录'])],([r,k,z])=>[
    head('100 g 纺织样品')+repeat(20,i=>line(34+i*15,55,42+i*15,128,i*5<r?blue:orange,6))+
      words(180,153,'涤纶 '+r+' g · '+(k?'羊毛':'棉')+' '+(100-r)+' g')+track(0,r,100),
    '纤维种类 '+(r===0||r===100?1:2)+' 种。涤纶为合成纤维。'+(z?'补充样例为吸湿 7 格、耐磨 8 格。':'仅凭组成不能直接给出吸湿、耐磨评级。')]];
  const polymer=q=>['按图例比较链状模型，单元数与单元类型独立记录。图中仅示意重复结构，未给原料来源。',[R('重复位置',2,12,q,''),C('片段',['相同','两类交替'])],([n,k])=>[
    head('重复片段示意')+repeat(n,j=>{
      const x=32+26*j,y=99+13*(j%2);
      return (j?line(x-26,y+(j%2?-26:26),x,y,slate,3):'')+(k&&j%2?rect(x-9,y-9,18,18,orange,3):dot(x,y,10,teal));
    })+track(0,n-2,10),'共 '+n+' 个片段标记，'+(k?2:1)+' 种图形。仅凭长链不能区分天然与合成。']];
  register([
    ["oxidation-material-rust","解释防锈涂层隔绝了什么","在常见潮湿环境中，水和氧都有助于铁锈蚀。完整涂层可降低铁与环境的直接接触。",'corrosion',0],
    ["isolate-water-and-oxygen-effects-in-matched-iron-corrosion-records","从成对锈蚀记录识别水、氧及环境因素的作用","铁在常见环境中锈蚀与水和氧有关。要分别检验两项条件，使用试样、时间和读出方法一致的记录。盐分可能改变锈蚀速率，但盐的作用不能取代对水和氧的分别比较。",'corrosion',1],
    ["beijing9-lower-damage","由锈蚀照片辨认损伤与损失量","金属锈蚀图与损失资料分别呈现现象和数量。",'corrosion',2],
    ["beijing9-lower-rust-variable","识别锈蚀对照记录中的共同条件","锈蚀条件讨论强调，比较两项记录时应控制其他因素。",'corrosion',0],
    ["hujiao-nine-upper-folio-191","从锈蚀记录分辨条件差异","多组铁钉记录用来归纳锈蚀的影响因素。",'corrosion',2],
    ["read-a-barrier-diagram-by-where-a-path-is-interrupted","用图例看防护边界是否连续","正文用保护层隔开环境因素解释防护，也讨论回收和延寿等不同资源路径；本题只看无实际材料配方的截面图。",'shield','外层保护图',1],
    ["beijing9-lower-coating","辨认金属制品表面的隔离层","链条、健身器材和搪瓷杯展示了不同表面保护方式。",'shield','搪瓷杯',0],
    ["hujiao-nine-upper-folio-48","根据覆盖状况分析铁制品防护","氧气性质练习联系铁器表面的隔离保护。",'shield','涂层铁件',0],
    ["metal-conductivity-purposes","从材料性质解释导线内外层选材","金属通常容易传导电流。合适绝缘材料能阻止电流沿外表面流动，导线各层因此采用不同材料。",'shield','导线模型',0],
    ["beijing9-lower-polymer-use","把塑料制品的性能与任务配对","塑料的日常用途和纪念钞图引导从功能辨认选材条件。",'shield','塑料包覆层',0],
    ["hujiao-nine-upper-folio-178","从合金成分识别复合材料误标","合金实例图展示不同金属材料的组成特点。",'alloy','黄铜','铜','锌',1],
    ["decide-what-an-alloy-components-card-does-and-does-not-support","用成分卡确认合金类别并保留未知的性能","合金栏目用多个生活部件的材料名与组成说明合金常为混合物，随后另外提出物性的比较问题。",'alloy','金属样件','甲金属','乙金属',1],
    ["beijing9-lower-model-bound","合金结构示意图可以说明什么","结构模型用不同圆球表示粒子，图旁讨论类比推理的限度。",'alloy','双色合金','铜','锌',1],
    ["hujiao-nine-upper-folio-27","从镁合金用途辨别材料类别","镁和铝组成的合金是常见的金属材料实例。",'alloy','镁铝合金','镁','铝',1],
    ["distinguish-an-integrated-composite-from-loose-components-in-a-display-record","读结构示意图区分整合的复合件和只是同箱的零件","原页分别讲传统无机非金属与复合材料，复合栏强调不同组成在一个整合结构中发挥各自作用。",'composite','增强纤维与基体',0],
    ["beijing9-lower-composite","按构成关系识别复合材料","器物演变与材料分类图并列，展示一种制品可结合多种材料。",'composite','钢筋与混凝土',1],
    ["beijing9-lower-fiber-label","从纤维标签找出天然和合成部分","纤维分类与运动服实例可用成分标签进行纸面比对。",'strands',40],
    ["choose-a-fabric-label-and-limit-a-fiber-claim-from-two-columns","从织物成分标签和性能双栏分开回答混纺与使用表现","合成纤维段讨论耐磨与吸湿的不同表现，并用混纺说明可以同时考虑来源和用途。",'strands',65],
    ["link-polymer-structure-and-origin-to-relevant-material-tests","比较天然和合成高分子材料的结构线索及使用性能","高分子可由许多结构单元组成，常以链状或网状模型表示。天然和人造材料都可能是高分子材料。塑料、合成橡胶与合成纤维具有不同的应用约束，性能要查实际材料组成、结构及测试条件。",'polymer',9],
    ["read-repeat-unit-count-separately-from-repeat-unit-identity","从高分子图例分开读重复片段类别和重复个数","小节首图用许多相同小单元与较长的示意链作对照，并用词语分别标识小分子与高分子。",'polymer',4],
    ["beijing9-lower-rubber-origin","把橡胶的来源和弹性分开判断","天然橡胶与合成橡胶可具有相似弹性，但来源不同。",'rebound',0],
    ["beijing9-lower-reason-map","按材料、性质与用途组织解释","综合练习用汽车部件和生活器物回顾选材与防护。",'rebound',1],
    ["distinguish-post-load-recovery-from-surface-wear-in-a-rubber-record","分别用卸载后尺寸和磨耗记录判断橡胶表现","合成橡胶段并列弹性与耐磨性等用途相关性质，为分别读两类性能记录提供原页入口。",'rebound',0],
    ["select-an-alloy-by-comparing-measured-properties-with-service-limits","按使用要求比较纯金属和合金的实测性能","合金是在金属中加入其他元素形成的金属材料。硬度、导电性和耐蚀性等可能随组成和加工方式改变。比较时逐项核对用途要求，某一项性能较好不能替代其余指标。",'contact'],
    ["beijing-nine-upper-bj-choices","用结构图组织材料选择的多项条件","结构图中几个平行分支可代表同时需要考虑的条件。仅满足其中一个条件，并不能推出方案完全可用。",'selection','防吸水样片',[18,25,12],[0,0,3],'吸水',0,20,-1],
    ["test-two-composite-material-performance-claims-with-separate-measurements","分别检验复合材料的轻量和抗弯主张","质量、刚度和承载能力需要各自的测量结果。比较时要说明试件的尺寸、加载条件和使用约束。",'selection','同尺寸外壳',[25,17,15],[8,9,4],'抗弯',7,25],
    ["choose-a-substance-design-by-matching-properties-to-several-use-constraints","按用途选择材料，并用两项可检验的性质说明取舍","化学研究物质的组成、结构、性质和变化，也能据此设计材料。选择材料时，把任务写成可检验的要求。不同方案可能分别满足透明、稳定、耐热等条件，应找出会影响实际使用的取舍。",'selection','展板透明罩',[32,24,28],[12,6,8],'耐候',8,30],
    ["material-service-fit","把日常用品的用途与材料性质配对","把用途换成可比较的性能要求。相同体积下密度小的材料质量较小，衣料的吸水能力则要查相应的性能记录。",'selection','运动衫面料',[80,120,90],[8,12,14],'吸湿',9,100],
    ["product-property-task","把生活用品的任务与材料性质配对","先说清部件要承担的任务，再从材料记录中选择能直接支持用途的性质。不同部件即使属于同一用品也可能要求不同。",'selection','雨衣外层',[50,60,40],[5,1,7],'渗水',2,60,-1],
    ["compare-material-timing-records-only-when-the-reading-rule-matches","只比较采用同一终点和同样条件的材料计时记录","原页通过同类记录表比较到达同一种可观察终点的读数，并要求说明每个对照所支持的范围。",'proof','同一标记的耗时','对齐终点','s',[['样片甲','标记一',8],['样片乙','标记一',13],['样片丙','标记二',6]]],
    ["interpret-school-air-sensor-data-with-colocation-time-and-pollutant-scope","用同地校对和同一时窗判断校园空气监测差异","不同空气指标指向不同物质或颗粒范围。用两套简易传感器比较地点前，可同地同时检查基线，再同步记录空间差异并注明天气和仪器条件。一个指标或一个时刻不能代表全部空气质量。",'proof','两个仪器','保持同一地点','格',[['仪器甲','校门',11],['仪器乙','校门',10],['仪器乙','院内',7]],2],
    ["interpret-a-household-fuel-transition-with-matched-service-constraints-and-evidence","用访谈和同服务数据解释家用燃料为何变化","家庭燃料的代际变化可与供应、技术、生活条件和环境要求有关。访谈要区分亲历和转述，收集可比时期、用途与设备；排放和服务效果尽量用独立数据。小样本记录可用来发现方向，推及更广需更有代表性的资料。",'proof','完成同等任务','同一炊具','min',[['旧能源','锅一',20],['新能源','锅一',18],['新能源','锅二',14]],2],
    ["compare-tabulated-boiling-points-under-matching-pressure","在相同压强条件下比较物性表中的沸点","同一纯物质的沸点与外界压强有关。比较两种物质的沸点，应查清各值的压强条件和单位。用一次观测核对物性表，还要确认样品组成与表中物质一致。",'proof','水样沸点','检查外压记录','℃',[['标准样','标准气压',100],['水样','标准气压',100],['水样','气压未知',98]],2],
    ["compare-same-month-air-pollutant-records-before-attributing-an-emission-change","对齐月份和监测口径比较大气污染物浓度","不同季节的气象条件和排放活动都会影响浓度。两年同月比较能减少季节错配，但单站两条曲线仍不足以判定某项措施贡献了多少。应补查排放记录、天气与监测口径。",'proof','监测资料','按相同站点和月份配对','格',[['第一年','同站 1 月',40],['第二年','同站 1 月',32],['第二年','同站 7 月',15]]],
    ["match-a-marine-use-claim-to-evidence-with-compatible-time-and-site","按地点和时段匹配一条利用主张与环境资料","页内同时介绍资源用途、观察和保护调查表，保留日期、地点、对象和相关证据。",'proof','海湾漂浮物','同月份、同面积','件',[['东点','7 月同面积',8],['西点','7 月同面积',14],['北点','9 月同面积',10]]],
    ["beijing9-lower-evidence-sets","从多份记录中筛选可比的证据","综合练习并列图示和文字材料，需先找出比较的对象和条件。",'proof','样品对照','保持记录时刻相同','格',[['甲','第 2 分钟',4],['乙','第 2 分钟',6],['乙','第 5 分钟',9]],2],
    ["hujiao-nine-upper-folio-76","公平比较两份净水模型资料","净水主题探究从影响效果的因素提出假设。",'proof','材料与浊度','保持原水相同','格',[['材料甲','水样一',3],['材料乙','水样一',6],['材料乙','水样二',8]]],
    ["hujiao-nine-upper-folio-113","从已有对照记录检查变量数目","课堂回顾用燃烧现象提示检查发生条件。",'proof','变量清单','保持样片厚度相同','格',[['材料甲','1 mm',4],['材料乙','1 mm',6],['材料乙','3 mm',9]],2],
    ["hujiao-nine-upper-folio-134","审查条件探究的资料配对","探究表要求把条件、表现和理由分别记录。",'proof','温度影响','同一纸张类型','格',[['20 ℃','纸甲',5],['30 ℃','纸甲',7],['20 ℃','纸乙',6]],2],
    ["hujiao-nine-upper-folio-150","根据观察记录筛查不可比案例","本页比较多组物质变化的现象和表现。",'proof','出现气泡时刻','采用相同计时起点','s',[['甲','起点一',3],['乙','起点一',4],['丙','起点二',2]]],
    ["design-a-soil-acidity-and-growth-comparison-with-replicates-and-nutrient-controls","用重复取样与受控植株记录核验土壤酸碱性对生长的影响","探究土壤酸碱性影响，要用同种植物和可比生长条件，在已有记录或安全教学模型中选取土壤酸碱条件不同的组。其他影响包括养分、含水和盐分。应重复取样并以规定时点的生长指标比较。",'proof','土壤条件','保持湿度和其他条件一致','记录格',[['pH 5','较湿',6],['pH 6','较湿',7],['pH 6','较干',5]],2],
    ["low-carbon-scope","按同一统计范围比较校园减量记录","习题讨论减少一次性用品和节约资源。评价校园措施时应说明对象、人数和时间，区分总使用量减少与人均量减少。",'comparison','同范围周用袋',300,240,'个'],
    ["beijing9-lower-hardness","检查硬度比较是否支持材料选择","合金硬度资料与飞机用材实例提示同一种用途可能有多项指标。",'comparison','铜与青铜硬度',3,5,'级'],
    ["hujiao-nine-upper-folio-179","按熔点表检验合金性质的概括","合金与成分金属的性能资料包括熔点差异。",'comparison','合金与金属熔点',580,660,'℃'],
    ["read-equal-mass-production-comparisons-without-assuming-equivalent-products","区分合成材料产量对照、功能替代与环境影响","年产质量可用来比较同一时期的物质供应规模。要判断产品能否互换，还需用途与性能资料。要评估环境影响，还应给出所比较的产品和过程范围。",'comparison','同年纤维产量',30,40,'吨'],
    ["hujiao-nine-upper-folio-11","由光纤用途倒推选材要求","光导纤维应用图展示材料性能与用途之间的联系。",'comparison','同长材料透光率',80,90,'%'],
    ["hujiao-nine-upper-folio-181","用钢材应用图匹配性能资料","钢铁制品图联系具体用途和相应性能要求。",'comparison','同轮次表面磨损',8,4,'格'],
    ["hujiao-nine-upper-folio-189","从多种金属性质记录挑选导线","常见金属的观察项目包括导电等物理性质。",'comparison','同尺寸相对导电值',99,80,'格'],
    ["metal-unit-evidence-map","按金属材料问题选查物性或腐蚀资料","单元导读分列物理性质、化学性质、冶炼和腐蚀。选材时需要按问题找证据，不能用一张物性表包办所有判断。",'comparison','同温密度',3,8,'g/cm³'],
    ["keep-observed-metal-properties-and-reference-ratios-separate","把金属物性表中的相对数与有单位的实测值分开读","表中把银的导电性设为100，其他金属的导电性按同一参照表示。密度是质量与体积的比，仍须保留单位。先看每一列的量和条件，再把不同列与具体要求对应。",'comparison','相对导电性',100,99,'相对值'],
    ["identify-shape-recovery-from-matched-start-and-end-records","对照同件合金的首末图，判断是否恢复原形","判断形状恢复需要先保存同件对象的原形，再比较中间和末端的形状。单个末态、不同样品或不同观察角度会让比较不足。",'recoverShape'],
    ["choose-a-plastic-category-using-only-a-second-cycle-observation-record","比较第二轮的形态记录来区分两类塑料","两类材料的图文对照分别说明反复发生软化，以及初次成形后后续不再软化，区分只看初次与追踪再次。",'soften'],
    ["hujiao-nine-upper-folio-196","用合金总质量检查成分分析结果","本章末页承接黄铜成分分析并比较记录方法。",'alloyCheck'],
    ["read-a-metal-property-table-with-a-separate-range-and-typical-row","从范围值和物性表列筛出确实满足条件的样件","金属共性段之后用标准化物性表给出数值、范围和对照标准，提示不同物性需按列解读。",'hardness']
  ],{corrosion,shield,alloy,composite,strands,polymer,rebound,selection,proof,comparison,
    contact:()=>['按给定导电值和抗弯次数筛选接片，两项均含端点。',[R('导电最低值',5,10,8,''),R('抗弯次数下限',10,60,30,'次')],([a,b])=>{const rows=[[9,24],[8,40],[6,60]],ok=rows.map(([x,y])=>x>=a&&y>=b);return [head('导电值 ≥ '+a+' · 抗弯 ≥ '+b)+repeat(3,j=>tag(180,63+49*j,'PQR'[j]+' · '+rows[j].join(' / '),229,ok[j]?mint:peach)),'同时达标 '+ok.filter(Boolean).length+' 件。'+ok.map((g,i)=>g?'PQR'[i]:'').join('')];}],
    recoverShape:()=>['天线开合位置记录，选择末态偏角，对比原始轮廓和收拢过程。',[C('时刻',['原始','收拢','恢复后'],2),R('残余偏角',0,35,10,'°')],([k,n])=>[
      head('原始位置 · 蓝色虚线')+line(58,98,282,98,blue,3,'4 4')+line(58,98,164,98,slate,6)+place(164,98,line(0,0,118,0,teal,6),1,[0,160,n][k])+pin(164,98)+track(1,n,35),
      '当前偏角 '+[0,160,n][k]+'°。模拟末态偏离 '+n+'°，应比较第一帧和最后一帧。']],
    soften:()=>['按虚构档案 T 类定义，必须有两轮可逆软化记录。点击每轮切换是否有完整证据。',[C('第一轮',['未记','可逆软化'],1),C('第二轮',['未记','可逆软化'])],([a,b])=>[
      split('第一轮','第二轮')+repeat(2,i=>tap(i,1-(i?b:a),tag(91+178*i,101,(i?b:a)?'记录完整':'资料缺失',131,(i?b:a)?mint:fog))),
      '有效记录 '+(a+b)+' 轮。'+(a+b===2?'本例达到两轮要求。':'还不能归入该类。')]],
    alloyCheck:()=>['铜锌合金总质量 12 g，调节两种成分的报告数，检查是否闭合。',[R('铜',0,12,7,'g'),R('锌',0,12,4,'g')],([a,b])=>[
      head('两项合计 '+(a+b)+' g')+rect(29,80,12.5*a,31,clay,2)+rect(29+12.5*a,80,12.5*b,31,slate,2)+line(179,57,179,136,rose,3)+track(1,b,12),
      '相对 12 g 的差值 '+(a+b-12)+' g。'+(a+b===12?'总量相符。':'需核对记录。')]],
    hardness:()=>['选取硬度下限，检查整个记录区间是否严格高于该值。',[R('下限',3,5,4,'',.1)],([t])=>[
      head('硬度要求 > '+t)+repeat(3,j=>rect(45+130*([3,4.2,3.8][j]-3),54+37*j,130*[1,.4,.7][j],18,[3,4.2,3.8][j]>t?teal:orange,3))+line(45+130*(t-3),42,45+130*(t-3),155,ink,2)+track(0,t-3,2),
      '三件中共有 '+[3,4.2,3.8].filter(n=>n>t).length+' 件的下端点严格达标。']]
  });
  return labs;
})();
