// Interactive supplements. Each activity uses its course record as the source.
const other868Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('other-868');
  const ocean='#41496a',sea='#87b8bf',wash='#e9ecf6',forest='#186753',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e2e2ee',slate='#527281',snow='#f8f7fb';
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
      const id=slug, [prompt,controls,draw,check='对照知识要点']=models[kind](...args);
      if(labs[id])throw Error('Duplicate human activity '+slug);
      lab(id,title,'other-868-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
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
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);




  const avatar=(x,y,c,h=0,s=1)=>place(x,y,path('M-22 22Q-19 4 -10 3L10 3Q20 5 22 22Z',c)+
    dot(0,-6,16,'#f7c49a')+path('M-15 -4Q-23 -25 2 -24Q20 -24 16 -5L9 -13L0 -10L-9 -14Z',night)+
    dot(-6,-6,1.8,ink)+dot(6,-6,1.8,ink)+path(h===0?'M-6 0Q0 6 6 0':h===1?'M-5 2Q0 -2 5 2':'M-5 1H5','none',earth,1.6),s);
  const bubble=(x,y,t,w=196,r=0,c=paper)=>rect(x-w/2,y-17,w,34,c,11)+
    path('M'+(x+(r?1:-1)*(w/2-6))+' '+(y-6)+'l'+(r?18:-18)+' 8l'+(r?-18:18)+' 6Z',c)+words(x,y+5,t,w-15,ink,15);

  // English utterances are composed from the scene, not answers to the quiz.
  const directions=()=>['选博物馆里想去的展区，试试两种开口方式。听取图上答复的意思后，点一间展厅，检查你是否找对了方向。面对图上方，左边是西。',[C('想去',['Space','Art','Nature']),C('开口',['Where?','Excuse me, where is…?'],1),C('按答复走',['往左','直走','往右'],1)],([i,j,k])=>{
    const names=['Space','Art','Nature'],question=j?'Excuse me, where is '+names[i]+'?':names[i]+'? Where?',answer=['Turn left.','Go straight.','Turn right.'][i];
    return [board('#e1eee9')+tag(180,21,question,336,ocean,paper)+repeat(3,h=>tap(2,h,rect(9+h*116,45,110,53,k===h?mint:ivory,6,k===h?teal:slate,2)+txt(64+h*116,78,names[h],ink,17)))+
      line(180,174,180,119,ocean,4)+(k===1?'':line(180,119,64+116*k,119,ocean,4))+arrow(64+116*k,119,64+116*k,96,k===i?teal:rose,4)+
      avatar(180,169,plum,2,.83)+tap(1,1-j,tag(77,156,answer,138,sky)),
      question+' '+answer+' '+(j?'先礼貌引起注意。':'向陌生人问路可以先说 Excuse me。')+'现在到 '+names[k]+'，'+(k===i?'与所问展区相符。':'再把左、右和直行对准图。')];
  }];
  const routine=()=>['换日程表的主人，点击一项日常活动，再在两个词形中选一个写入句子。这里写的是每次放学后的习惯。',[C('主语',['I','Lily','They'],1),C('活动',['read','play','go']),C('词形',['原形','第三人称单数'])],([i,j,k])=>{
    const subject=['I','Lily','They'][i],verb=[['read','reads'],['play','plays'],['go','goes']][j][k],sentence=subject+' '+verb+' '+['books','chess','home'][j]+' after school.',ok=(i===1)===!!k;
    return [board()+repeat(5,h=>{const x=41+h*69;
      return tag(x,26,['Mon','Tue','Wed','Thu','Fri'][h],63,sky)+tap(1,(j+1)%3,rect(x-30,47,60,62,paper,6)+
        [rect(x-18,59,36,35,plum,3)+line(x,59,x,94,paper,2),repeat(16,b=>rect(x-20+b%4*10,58+Math.floor(b/4)*10,10,10,(b+Math.floor(b/4))%2?slate:sand,0)),house(x,97,1.2)][j])})+
      rect(9,118,342,33,ok?mint:peach,5)+txt(180,140,sentence,ink,15)+choose(['原形','第三人称单数'],k,2),
      sentence+' '+(ok?'和主语一致。':'读一遍主语再调整动词。')+(i===1?'Lily 是第三人称单数。':'这里的主语用动词原形。')];
  }];
  const cutArea=()=>['方格边长为1厘米。在8×6的矩形右上角切掉一块，拖动缺口宽和高。把剩下的图形拆成两块相加，再用整块面积减去缺口检查。',[R('缺口宽',1,6,3,'厘米'),R('缺口高',1,5,2,'厘米'),C('算法',['分成两块','补回再减'])],([a,b,k])=>{
    const x=8-a,y=6-b,t=48-a*b;
    return [head('组合面积 · '+t+' 平方厘米')+rect(32,52,160,120,sky,0)+rect(32,52,x*20,120,k?sky:mint,0)+
      rect(32+x*20,52,a*20,b*20,k?peach:paper,0)+frame(32,52,160,120,8,6,slate)+
      path('M32 52H'+(32+x*20)+'V'+(52+b*20)+'H192V172H32Z','none',ocean,3)+
      grip(32+x*20,52,0,-20)+grip(192,52+b*20,1,20,true)+tag(278,74,k?'8 × 6':x+' × 6',128,k?sky:mint)+
      tag(278,120,(k?'− ':'+ ')+a+' × '+(k?b:y),128,k?peach:sky)+tag(278,166,'= '+t,128,ivory),
      (k?'48 − '+a*b:x*6+' + '+a*y)+' = '+t+' 平方厘米。'+(k?'补回的是缺口，必须扣除一次。':'按竖线拆开，两块互不重叠。')];
  }];
  const rim=()=>['拖动直径，再让圆沿地面滚动。轮缘上的红点和展开的弧长同步变化。图中按无滑动计算，一周路程就是周长。',[R('直径',2,8,6,'厘米'),R('转角',0,360,270,'°',15),C('读数',['求周长','反求直径'])],([d,a,k])=>{
    const r=d*4.3,m=PI*d*a/360,x=42+m*8.6,y=138-r;
    return [head(k?'周长 ÷ π = 直径':'直径 × π = 周长')+line(36,138,312,138,slate,2)+line(42,138,x,138,clay,6)+
      repeat(4,i=>line(42+8.6*d*i,138,42+8.6*d*i,146,ink,2)+words(42+8.6*d*i,160,d*i,40,ink,12))+
      dot(x,y,r,mint,teal,2)+line(x-r,y,x+r,y,teal,2)+line(x,y,x-r*sin(a),y+r*cos(a),clay,2)+pin(x-r*sin(a),y+r*cos(a))+
      tag(178,53,'已滚 '+fmt(m)+' 厘米',224,ivory)+track(1,a,360),
      '展开 '+a+'°，行进约 '+fmt(m)+' 厘米。'+(k?'整周 '+fmt(d*PI)+' 厘米 ÷ π ≈ '+d+' 厘米。':'一周长 '+d+'π ≈ '+fmt(d*PI)+' 厘米。')];
  }];
  const signed=()=>['拖动两点越过零。比较数轴上的左右位置和各自到零的距离，试一试距离相等但两数不同的情况。',[R('甲',-6,6,-4,'格'),R('乙',-6,6,-1,'格'),C('比较',['大小','到零距离'])],([a,b,k])=>{
    const x=n=>180+24*n,A=k?abs(a):a,B=k?abs(b):b;
    return [head(k?'看距离':'向右数变大')+arrow(18,110,347,110,ink,2)+repeat(13,i=>line(x(i-6),105,x(i-6),114,ink,1)+words(x(i-6),130,i-6,21,ink,12))+
      repeat(2,i=>{const y=i?153:71,v=i?b:a;return line(k?180:x(v),k?y:110,x(v),y,i?plum:teal,4)+grip(x(v),y,i,24)+words(x(v),y+(i?32:-18),label(i),34)})+
      words(180,98,A+(A===B?' = ':A>B?' ＞ ':' ＜ ')+B,120),
      '甲 '+a+'，乙 '+b+'。'+(k?'到零距离为 '+A+'、'+B+' 格。':'数轴上'+(A===B?'两点重合。':(A>B?'甲':'乙')+'更靠右。'))+'距离只取非负值。'];
  }];
  const equations=()=>['原式 3x + 6 = 18。分别调两边减去的量，再切换是否把两边同除以3。虚线标出两边都减6时的代入值，代回核验。',[R('左边减',0,9,6,''),R('右边减',0,9,3,''),C('接着',['先不除','同除以3'])],([a,b,k])=>{
    const d=k?3:1,l=(18-a)/d,r=(18-b)/d,off=6-a,eq=(k?'x':'3x')+(off===0?'':(off>0?' + ':' − ')+(k?abs(off)+'/3':abs(off)))+' = '+(k?(18-b)+'/3':18-b);
    return [head(eq)+repeat(2,i=>{const n=i?r:l;return tag(58,71+46*i,i?'右边':'左边',92,ivory)+rect(114,58+46*i,n*10,26,i?sky:mint,3)+words(319,76+46*i,fmt(n),58)})+
      line(114+12*10/d,47,114+12*10/d,143,clay,2,'3 3')+tag(180,170,a===b?'原解仍成立':'原解代回不等',266,a===b?mint:peach),
      '左减 '+a+'，右减 '+b+'。'+(k?'同除以 3。':'尚未同除。')+'代入原解 x = 4，两侧约为 '+fmt(l)+' 与 '+fmt(r)+'。'+(a===b?'两边同做一步，解不变。':'两边减去的量应相同。')];
  }];
  const diameter=()=>['移动弦离开圆心，观察长度变化。橙色半径可调。再把弦移回圆心，检验直径与半径的关系。',[R('半径',2,7,6,'厘米'),R('弦偏离',-9,9,5,'成半径')],([r,n])=>{
    const x=r*Math.sqrt(1-n*n/100),y=99+11*r*n/10;
    return [board()+dot(101,99,11*r,sky,ocean,2)+line(101,99,101,99-11*r,orange,4)+
      line(101-11*x,y,101+11*x,y,n?plum:forest,4)+dot(101,99,4,ink)+grip(101+11*x,y,1,1.1*r,true)+
      tag(268,53,'半径 '+r,150,peach)+tag(268,100,'直径 '+2*r,150,mint)+tag(268,147,'弦长 ≈ '+fmt(2*x),150,wash),
      '半径 '+r+' 厘米，直径 '+r*2+' 厘米。弦离圆心 '+fmt(r*abs(n)/10)+' 厘米。'+(n?'这条弦不经过圆心，比直径短。':'弦经过圆心，等于两条半径的长度。')];
  }];
  const chance=()=>['固定红绿各半的转盘，观察模型预先生成的一组等机会记录。增加观察次数或换一组，比较红色频率与理论机会。数据是固定的教学样本。',[R('观察次数',5,100,25,'次',5),C('样本',['甲','乙','丙'])],([n,k])=>{
    let seed=[43,761,83][k],m=0;
    const obs=ids(100).map(i=>{seed=(seed*16807)%2147483647;return seed%2}),pts=obs.slice(0,n).map((v,i)=>[47+2.85*i,141-96*(m+=v)/(i+1)]);
    return [head('红色出现频率 · '+m+' / '+n)+line(47,141,331,141,slate,2)+line(47,45,47,141,slate,2)+line(47,93,330,93,teal,2,'5 4')+
      repeat(3,i=>words(22,50+i*48,[1,0.5,0][i],37,slate,13))+path('M'+pts.map(p=>p.join(' ')).join('L'),'none',rose,1.8)+
      pin(...pts.at(-1))+track(0,n-5,95,47,179,284),
      '样本'+['甲','乙','丙'][k]+' 累计 '+n+' 次，红 '+m+' 次，频率约 '+fmt(m/n,3)+'。绿色虚线为 0.5。频率可以波动，不能保证下一次的结果。'];
  }];
  const slope=()=>['拖动终点的横、纵向增量，起点为原点。看单位横向变化对应的纵向变化。让横向变化为零，分辨竖直线与重合点。',[R('横向变化',-5,5,4,'格'),R('纵向变化',-4,4,3,'格')],([a,b])=>{
    const x=180+a*17,y=112-b*17;
    return [head(a?'斜率 '+b+' ÷ ('+a+') ≈ '+fmt(b/a):b?'竖直线':'两点重合')+frame(95,44,170,136,10,8)+
    arrow(65,112,307,112,slate)+arrow(180,188,180,36,slate)+line(180,112,x,112,teal,4)+line(x,112,x,y,orange,4)+line(180,112,x,y,plum,3)+
    dot(180,112,4,ink)+pin(x,y)+tag(44,73,'横 '+a,74,mint)+tag(315,158,'纵 '+b,77,peach),
    '横向 '+a+'，纵向 '+b+'。'+(a?'横向每增加1格，纵向变化约 '+fmt(b/a)+' 格。':b?'横向为零，竖直线斜率无定义。':'重合两点不能确定唯一的直线。')];
  }];
  register([
    ["english.ask-for-directions","用礼貌句式问路","先看双方关系和场合，再决定称呼和请求的直接程度。正式请求说清希望对方做的事，给对方留下答复的余地。",'directions','问路'],
    ["english.present-habits","一般现在时表达习惯","描述习惯或一般事实常用一般现在时。肯定句主语为第三人称单数时普通动词通常加 -s 或 -es，does 后用原形。",'routine','习惯'],
    ["math.area-decomposition","把组合图形拆成可计算的面积","把图形分成不重叠的部分，面积可以相加。也可先补成容易计算的图形再扣除多余的部分，重叠处不能重复计算。",'cutArea','面积'],
    ["math.circumference","圆的周长","同一个圆上各点到圆心的距离都是半径r，直径是2r，周长是2πr，面积是πr²。求半圆的周长还要算直径。",'rim','周长'],
    ["math.integer-axis","用数轴比较负数大小","数轴上越向右数越大，绝对值表示到原点的距离。互为相反数的点到原点一样远，零的相反数仍是零。",'signed','比较'],
    ["math.linear-balance","同解变形求一元一次方程","化简成ax＝b时，a不为零才可除以a。等式两边同加减一个数，或同乘除非零常数，解不变。",'equations','方程'],
    ["math.radius-diameter","从半径到直径","平面上到圆心距离等于半径的点组成圆。距离小于半径的点在圆内，大于半径的在圆外。同一个圆的直径长是半径的两倍。",'diameter','直径'],
    ["math.relative-frequency","用样本频率作概率估计","频率等于频数除以总次数。分组应不重不漏，各组频率之和为1。大量重复试验的频率能估计概率，有限次结果未必恰等于概率。",'chance','频率'],
    ["math.slope-as-rate","用斜率解释变化率","y＝kx＋b中k≠0，x每增加1，y改变k，b为纵截距。两图像交点表示同一输入的输出相等，应用时须检查交点是否在允许范围内。",'slope','斜率']
  ],{directions,routine,cutArea,rim,signed,equations,diameter,chance,slope});

  const wheel=(x,y,r,theta=0)=>place(x,y,dot(0,0,r,ink)+dot(0,0,r*.69,snow)+
    repeat(5,j=>place(0,0,line(0,0,0,r*.63,slate,1.5),1,j*72))+dot(0,0,r*.24,ocean)+dot(0,-r*.75,r*.17,gold),1,theta);
  const boat=(x,y,s=1,c=teal)=>place(x,y,path('M-40 -14H43L29 0H-26Z',c,ink,1.3)+rect(-15,-29,27,14,ivory,1,ink)+rect(-9,-25,15,6,blue,1),s);
  const heatPair=(desc,c1,c2,sign=1,q=16800,B=q)=>['等质量样品各 1 kg，不改变物态。调节两边实得热量，对照温度变化与比热容。'+desc,[R('甲热量',q/5,2*q,q,'J',q/10),R('乙热量',B/5,2*B,B,'J',B/10),R('等时进度',0,100,100,'%')],([a,b,t])=>{
    const d=[a/c1,b/c2].map(v=>sign*t*v/100),s=45/Math.max(q/c1,B/c2);
    return [split('甲 · '+c1,'乙 · '+c2)+repeat(2,i=>{const x=i?201:23;return frame(x,54,133,91,4,4)+line(x,sign>0?145:54,x+1.33*t,(sign>0?145:54)-s*d[i],i?blue:clay,4)+words(x+67,171,'Δt = '+round(d[i])+'℃',132)}),
      '甲乙比热容单位为 J/(kg·℃)。'+(a===b?'同热量下可比温差。':'两份热量不同，不能只凭温差判断。')+'当前温差绝对值之比 '+(d[1]?round(d[0]/d[1]):'尚不可算')+'。'];
  }];
  const lamp=(x,y,on,r=14)=>place(x,y,(on?repeat(8,i=>place(0,0,line(0,-r-3,0,-r-7,ochre,2),1,i*45)):'')+dot(0,0,r,on?gold:paper,ink,2)+line(-r*.7,-r*.7,r*.7,r*.7,ink,2)+line(-r*.7,r*.7,r*.7,-r*.7,ink,2));
  const wire=(x,y,u,v,on=true)=>line(x,y,u,v,on?teal:slate,3);
  const switchAt=(x,y,k,i)=>tap(i,1-k,place(x,y,rect(-25,-21,50,35,'transparent',3)+dot(-18,0,4,ink)+dot(18,0,4,ink)+line(-18,0,18,k?0:-15,k?teal:rose,3)));
  const displacement=(a,b,m=0)=>['排水法模型。石块不溶、不吸水。改变浸没程度，比较液面变化和石块总体积。',[R('初始水量',10,80,a,'mL'),R('物体体积',5,40,b-a,'cm³'),R('浸入比例',0,100,100,'%')],([A,v,k])=>{
    const d=v*k/100;
    return [split('放入前 '+A+' mL','放入后 '+round(A+d)+' mL')+repeat(2,i=>{const h=A+i*d,x=40+178*i;return rect(x,49,95,125,ice,2,slate)+rect(x+2,172-h,91,h,sea,0)+repeat(13,j=>line(x,172-j*10,x+11,172-j*10,ink,1))+
        (i?rect(x+29,172-A-d-.58*v*(1-k/100),41,.58*v,slate,7):'')})+
      track(2,k,100,30,184,300),'液面读数由 '+A+' mL 到 '+round(A+d)+' mL，排开体积 '+round(d)+' cm³。'+(k===100?m?'完全浸没，'+m+' g 对应密度 '+round(m/v)+' g/cm³。':'完全浸没，液面差代表整个物体体积。':'未完全浸没，读数差对应浸入部分。')];
  }];
  const tare=(M,c,s)=>['最大承载 '+M+' g。改变样品用量，再切换去皮显示，检查读数与实际总载荷。',[R('样品质量',0,M,s,'g',5),C('显示',['总质量','去皮后'],1)],([a,k])=>[
    head(a+c>M?'模拟超量程':'承载范围内')+bar(32,63,296,c+a,M+c,a+c>M?rose:teal,fog,22)+line(32+296*M/(M+c),49,32+296*M/(M+c),99,ink,3)+tag(180,131,'显示 '+(a+c*(1-k))+' g',176)+track(0,a,M),
    ''+(k?'去皮读样品。':'总质量含容器。')+'容器 '+c+' g，样品 '+a+' g，实际总载荷 '+(a+c)+' g。可用样品上限 '+(M-c)+' g。']];
  const wave=(x,y,w,a,n,shift=0,kind=0,c=teal)=>path(ids(201).map(i=>{
    const t=360*n*i/200+shift;
    return (i?'L':'M')+(x+w*i/200)+' '+(y-a*(kind===1?.72*sin(t)+.28*sin(3*t):kind===2?.7*sin(t)+.3*cos(2*t):sin(t)));
  }).join(''),'none',c,2.25);
  const noise=(name,p)=>['沿'+name+'的路径选择干预位置。比较源强、传播阻隔及耳边保护。虚拟刻度只作定性比较，监测屏单独打开不会削弱传播。',[C('干预',['无','源头减弱','加屏障','接收端保护'],p),C('显示屏',['关闭','监测'],1),C('缝隙',['封好','有缝'])],([k,z,g])=>{
    const a=k===1?.6:1,b=k===2?g?.77:.45:1,d=k===3?.45:1;
    return [head(name+' · '+(z?'接收示意值 '+round(100*a*b*d):'未显示'))+rect(25,70,35,55,slate,4)+wave(61,98,97,27*a,3)+wave(178,98,106,27*a*b,3)+
      (k===2?line(168,51,168,g?91:141,earth,7):'')+person(312,140,teal,1.7)+(k===3?dot(302,84,9,orange):'')+
      words(175,153,g?'假设存在漏声通道':'假设边界完好',245)+choose(['无','声源','路径','接收端'],k,0),
      ['当前无降噪措施。','改变发声端。','屏障改变传播，缝隙会削弱效果。','作用在接收端。'][k]+(z?'开启监测只显示读数。':'关掉显示屏不改变传播。')+(g?'假设有缝。':'无缝。')];
  }];

  // All electrical controls are low-voltage schematic comparisons. Faults
  // stop calculation where an ideal equivalent circuit would be undefined.
  const immerse=()=>['均匀直柱体积 2 L，用外力控制浸入深度。取 g = 10 N/kg。改变流体密度，使柱体部分浸入，再比较排开液体的重力和所受浮力。',[R('浸入',0,100,60,'%',5),R('液体密度',800,1300,1000,'kg/m³',50)],([n,r])=>{
    const v=n/50,F=r*v/100,y=104+.75*n;
    return [board()+rect(11,104,169,82,sky,1)+rect(54,y-75,77,75,peach,4,earth)+rect(54,104,77,n*.75,sea,1)+
      line(11,104,184,104,blue,2)+vector(94,y,0,-F*3,teal)+grip(137,y,0,.75,true)+
      tag(266,31,'排液 '+v+' L',150)+rect(234,67,68,96,ice,3,slate)+rect(235,162-n*.9,66,n*.9,sea,0)+vector(268,62,0,F*3,clay)+tag(265,181,'重力 '+fmt(F)+' N',153,peach),
      '排开 '+v+' L，即 '+fmt(v/1000,5)+' m³。'+r+' × 10 × '+fmt(v/1000,5)+' = '+fmt(F)+' N。绿色浮力与棕色排液重力大小相等，作用对象不同。'];
  }];
  const cargo=(name,showMass)=>['空船 3 t，满载排水量 12 t。拖动货物质量，比较两种液体中的平衡吃水。船体按等截面积示意，g 取 10 N/kg，忽略其他载荷。',[R('货物',0,9,showMass?6:3,'t'),C('水域',['1000 kg/m³','1025 kg/m³']),C('查看',['受力','排水量'],showMass)],([n,k,j])=>{
    const m=n+3,r=k?1025:1000,v=m*1000/r,h=4*v;
    return [head(name,'#edf4f1')+rect(0,103,360,97,sky,0)+rect(80,92+h,200,11,slate,1)+rect(91,53+h,178,40,'#92503a',4)+
      repeat(n,i=>rect(100+i%5*32,72+h-18*Math.floor(i/5),30,17,sand,2,clay))+fade(.6,rect(80,103,200,h,sea,0))+
      line(0,103,360,103,blue,2)+(j?line(302,103,302,103+h,clay,3)+words(309,86,fmt(v)+' m³',93):vector(46,105,0,-4*m,teal)+vector(313,94,0,4*m,rose))+
      tag(174,177,j?'排水量 '+m+' t':'浮力 = 重力 = '+m*10+' kN',278),
      '总质量 '+m+' t，漂浮时'+(j?'排水质量也是 '+m+' t。':'受力平衡，浮力 '+10*m+' kN。')+'所需排液 '+fmt(v,3)+' m³。离满载还差 '+(12-m)+' t。'];
  }];
  const densityCompare=()=>['甲样品 20 cm³、40 g。改变乙的净质量和体积，切换整份与每立方厘米。图中每块代表 10 cm³。',[R('乙净质量',10,100,60,'g',5),R('乙体积',10,50,30,'cm³',10),C('显示',['整份','单位体积'])],([m,v,k])=>[
    head('质量与体积 · 每块 10 cm³')+repeat(2,i=>{const a=i?m:40,b=i?v:20;return tag(58,68+56*i,label(i)+' '+b,89,sky)+repeat(b/10,j=>rect(112+28*j,49+56*i,26,36,i?teal:plum,3))+
      words(301,72+56*i,k?fmt(a/b)+' g/cm³':a+' g',88)})+choose(['净质量','密度'],k,2),
    '乙 '+m+' ÷ '+v+' ≈ '+fmt(m/v)+' g/cm³。'+(k?'与甲 2 g/cm³ 相比，乙密度'+(m===v*2?'相同。':m>v*2?'较大。':'较小。'):'两者体积未必一样，先换算单位体积。')]];
  const fluidHead=(name,style)=>['从自由液面竖直向下量深度。切换容器斜壁与直壁，在相同深度测压。取 g = 10 N/kg，只计液体造成的压强。',[R('竖直深度',0,100,style?60:40,'厘米',5),R('液体密度',800,1200,1000,'kg/m³',50),C('容器',['直壁','斜壁'],style)],([n,r,k])=>{
    const y=51+1.12*n,p=n*r/10000,l=k?54:0;
    return [head(name)+path('M23 51H214L'+(214-l)+' 175H'+(23+l)+'Z',sky,slate,2)+line(23,51,214,51,blue,3)+
      line(118,51,118,y,teal,3)+line(118,y,231,y,plum,1,'5 4')+grip(118,y,0,1.12,true)+
      tag(287,69,n+' cm',117)+tag(287,118,fmt(p)+' kPa',122,mint)+tag(286,167,k?'斜壁':'直壁',105,ivory),
      n+' cm = '+n/100+' m，'+r+' × 10 × '+n/100+' = '+fmt(p*1000)+' Pa。'+(k?'斜边长度不能代替竖直深度。':'换成斜壁，保持深度和密度再看读数。')];
  }];
  const contact=()=>['每个方块表示1平方分米的接触面积，压力沿法线均匀分布。固定压力再改变面积，比较每格承担多少。',[R('压力',10,120,60,'N',5),R('接触面积',1,8,4,'dm²')],([f,n])=>[
    head('平均压强 '+fmt(f*100/n)+' Pa')+deck(150)+repeat(n,i=>{const x=180+(i-(n-1)/2)*37;return rect(x-18,114,36,36,sky,3,slate)+vector(x,110-60*f/n/120,0,60*f/n/120,clay,3)})+
    words(180,49,'每格 '+fmt(f/n)+' N',190)+track(1,n-1,7),
    f+' N ÷ '+n/100+' m² ≈ '+fmt(f*100/n)+' Pa。压力相同，接触格数越多，每格承担越少。']];
  const wholeTrip=()=>['两段路各 120 m。调节每段用时与中途停留时间，对比全程平均速度和两段速度的算术平均。图中横轴为时间，纵轴为累计路程。',[R('第一段',10,60,20,'秒',5),R('第二段',10,60,30,'秒',5),R('停留',0,40,10,'秒',5)],([a,b,t])=>{
    const total=a+b+t,m=272/total;
    return [head('全程 240 m · '+total+' s')+frame(51,46,272,100,4,2)+line(51,146,51+a*m,96,teal,3)+line(51+a*m,96,51+(a+t)*m,96,clay,4)+
      line(51+(a+t)*m,96,323,46,teal,3)+line(51,146,323,46,plum,2,'5 5')+words(25,53,240,42)+words(25,102,120,42)+
      tag(178,177,'全程平均 '+fmt(240/total)+' m/s',287,mint),
      '总时间 '+a+' + '+t+' + '+b+' = '+total+' s。240 ÷ '+total+' ≈ '+fmt(240/total)+' m/s。两段速度的算术平均约 '+fmt(60/a+60/b)+' m/s，不能一般地代替全程平均。'];
  }];
  const switchPair=()=>['点开关或用按钮改变闭合状态。虚拟低压图中，A 与 B 可以串联，也可以并联。比较四种通断记录，不作实际接线。',[C('关系',['串联','并联']),C('A',['断开','闭合'],1),C('B',['断开','闭合'])],([k,a,b])=>{
    const on=k?a||b:a&&b;
    return [head(k?'开关并联':'开关串联')+wire(39,130,315,130,on)+wire(39,130,39,70,on)+wire(39,70,77,70,on)+wire(230,70,315,70,on)+
      wire(315,70,315,130,on)+rect(259,54,32,32,snow,0)+lamp(275,70,on)+rect(19,91,40,16,snow,1)+line(21,91,57,91,ink,3)+line(28,107,50,107,ink,2)+
      (k?repeat(2,i=>wire(77,70+i*35,136,70+i*35,[a,b][i])+wire(172,70+i*35,230,70+i*35,[a,b][i])+switchAt(154,70+i*35,[a,b][i],i+1)+words(104,65+i*35,i?'B':'A',28))+
        wire(77,70,77,105,b)+wire(230,70,230,105,b):wire(77,70,91,70,on)+switchAt(109,70,a,1)+wire(127,70,178,70,on)+switchAt(196,70,b,2)+wire(214,70,230,70,on)+words(109,104,'A',23)+words(196,104,'B',23))+
      tag(180,168,on?'灯亮':'灯灭',180,on?mint:fog),
      'A '+(a?'闭合':'断开')+'，B '+(b?'闭合':'断开')+'。'+(k?'并联有一路闭合即可。':'串联需两处都闭合。')+'灯'+(on?'亮。':'灭。')];
  }];
  const parallelMeter=()=>['并联灯泡近似为 6 Ω、12 Ω 定值电阻，电源电压6 V。点击支路与公共段的通断点。比较灯的亮灭和干路电流。',[C('甲支路',['断路','完好'],1),C('乙支路',['断路','完好'],1),C('公共段',['断路','完好'],1)],([a,b,c])=>{
    const I=c*(a+b/2);
    return [head('6 V · 干路电流 '+I+' A')+line(40,65,40,135,slate,3)+line(238,65,238,135,slate,3)+repeat(2,i=>{const y=65+i*70,u=[a,b][i],on=u&&c;
      return wire(40,y,76,y,on)+switchAt(94,y,u,i)+wire(112,y,161,y,on)+lamp(175,y,on)+wire(189,y,238,y,on)+words(110,y+22,label(i)+' '+(on?1/(i+1):0)+' A',116)})+
      tag(293,64,'公共段',96)+switchAt(299,101,c,2)+line(238,101,281,101,slate,2)+path('M317 101H344V194H26V101H40','none',slate,2)+rect(19,116,18,24,snow,1)+line(16,116,36,116,ink,3)+line(10,140,39,140,ink,3)+
      tag(180,181,'甲 '+(c&&a?'亮':'灭')+' · 乙 '+(c&&b?'亮':'灭'),260,I?mint:fog),
      '甲'+(a?'完好':'断')+'，乙'+(b?'完好':'断')+'，公共段'+(c?'完好':'断')+'。干路 '+(c*a)+' + '+(c*b/2)+' = '+I+' A。'+(!c?'公共段断路，两支路都没有电流。':'一支路断路不影响另一支路电压。')];
  }];
  const bypassView=()=>['只读三份故障分析图。两盏灯的电阻均视为 6 Ω。改变查看对象，对比局部旁路与电源短路。红色故障图会停止读数，不模拟实际接线。',[C('图例',['串联正常','甲被旁路','电源短路']),C('查电压',['甲','乙'])],([k,i])=>{
    const v=k===2?'停止计算':(k?i*6:3)+' V';
    return [head(['正常串联','局部旁路','电源故障 · 停止计算'][k])+
      (k===2?rect(21,50,318,91,peach,9)+words(180,87,'回路电阻很小',231,rose)+words(180,118,'不使用理想零电阻模型求电流',301):line(26,109,330,109,slate,3)+
        repeat(2,j=>tap(1,j,rect(88+145*j,89,40,41,snow,2)+lamp(108+145*j,109,!k||j)+words(108+145*j,151,label(j),35)))+
        (k?path('M57 109V62H157V109','none',rose,4):tag(180,60,'电源 6 V',190)))+
      tag(180,180,label(i)+' · '+v,226,k===2?peach:mint),
      '查看'+label(i)+'。'+['两端各分得 3 V。','理想旁路使甲两端为零，乙两端为 6 V。','电源被极低阻回路跨接，不是单个灯被旁路。'][k]];
  }];
  const cellsSeries=()=>['沿统一方向读取每节理想电池的电压升降。切换最后一节的符号方向，计算右端相对左端的电势差。只作符号分析。',[R('节数',2,5,3,'节'),C('最后一节',['同向','反向']),C('每节',['1.5 V','2 V'])],([n,k,j])=>{
    const u=j?2:1.5;
    return [head('从左到右 · 电势变化')+repeat(n,i=>{const x=44+67*i,rev=i===n-1&&k;return line(x-32,102,x-6,102,slate,2)+line(x+6,102,x+32,102,slate,2)+
       repeat(2,h=>{const s=(+rev===h)?12:23;return line(x-6+h*12,102-s,x-6+h*12,102+s,ink,3)})+words(x,60,(rev?'−':'+')+u,61,rev?rose:teal)})+
       arrow(29,137,328,137,teal)+tag(180,174,'合计 '+u*(n-2*k)+' V',181,mint),
       n+' 节，每节 '+u+' V。'+(k?'末节反向，'+(n-1)+' × '+u+' − '+u:'全部同向，'+n+' × '+u)+' = '+u*(n-2*k)+' V。'];
  }];
  const divider=(name,mode)=>['电源 6 V，甲、乙串联。'+(mode?'甲固定为 10 Ω，调节乙接入电阻。':'改变两个电阻的比值。')+'切换电压表位置，比较电流、两段分压及其和。',[R('乙电阻',mode?0:2,30,15,'Ω'),C('电压表',['跨甲','跨乙']),...(mode?[]:[R('甲电阻',2,30,10,'Ω')])],([b,j,a=10])=>{
    const i=6/(a+b),v=i*a;
    return [head(name+' · I = '+fmt(i,3)+' A')+line(15,99,345,99,ink,2)+repeat(2,h=>tap(1,h,rect(46+h*155,81,110,36,h?sky:mint,4,slate)+words(101+h*155,105,label(h)+' '+(h?b:a)+' Ω',102)))+
      path('M'+(36+155*j)+' 99V56h127V99','none',earth,2)+tag(100+155*j,56,fmt(j?6-v:v)+' V',97,ivory)+bar(36,136,288,v,6,teal,blue,17)+
      track(0,b-(mode?0:2),mode?30:28),
      '电流约 '+fmt(i,3)+' A，甲 '+fmt(v)+' V，乙 '+fmt(6-v)+' V，合计 6 V。电压表跨'+label(j)+'。'+(mode?'乙阻值变大，电流与甲分压一起减小。':'分压之比与电阻之比 '+a+'∶'+b+' 相同。')];
  }];
  const currentCap=()=>['模拟直流电路最多允许 0.20 A。电源电压和既有电阻可调。拖动候选阻值，找满足上限的最小 5 Ω 整数倍，含 0。',[R('电压',2,8,6,'V'),R('已有电阻',5,30,12,'Ω'),R('追加',0,40,15,'Ω',5)],([u,r,x])=>{
    const min=Math.max(0,5*u-r),i=u/(r+x),best=Math.ceil(min/5)*5;
    return [head('允许上限 0.20 A')+repeat(9,j=>tap(2,j*5,rect(16+j*37,57,33,53,j*5<min?peach:mint,4,j*5===x?ocean:fog,j*5===x?3:1)+words(32+j*37,88,j*5,30)))+
      tag(180,139,fmt(i,3)+' A · '+(x>=min?'符合':'超出'),263,x>=min?mint:peach)+track(2,x,40),
      u+' ÷ 0.2 = '+5*u+' Ω，已有 '+r+' Ω，至少再加 '+min+' Ω。候选最小值 '+best+' Ω，当前 '+x+' Ω。'];
  }];
  const drawnWire=()=>['材料、电阻率与体积不变。把均匀导线拉长，比较原导线和现在的长度、截面积。示意条的高度表示截面积，非直径。初始电阻 2 Ω。',[R('长度倍数',1,4,2,'倍',.25),R('端电压',1,6,4,'V')],([n,u])=>[
    head('导线体积保持不变')+rect(30,48,72,43,sea,4)+words(222,75,'原电阻 2 Ω',160)+rect(30,127-21.5/n,72*n,43/n,clay,4)+
    words(180,168,'电流约 '+fmt(u/(2*n*n),3)+' A',267)+track(0,n-1,3,102,187,216),
    '长度 '+n+' 倍，截面积为原来的 1 ÷ '+n+'，电阻 '+fmt(2*n*n,3)+' Ω。'+u+' V 下电流约 '+fmt(u/(2*n*n),3)+' A。']];
  const meterError=()=>['待测电阻两端与仪表电阻构成不同的读数范围。电流表内阻1 Ω、电压表内阻100 Ω，图示电压表读数固定3 V。调高待测电阻，比较两种误差方向。',[R('待测电阻',2,40,10,'Ω'),C('仪表范围',['电流表读两路','电压表读两段'])],([r,k])=>{
    const I=k?3/(r+1):3/r+.03,m=3/I;
    return [head(k?'分压计入':'支路电流计入')+repeat(2,i=>{const val=i?m:r;return tag(54,71+i*51,i?'U ÷ I':'真实 R',89)+
      rect(102,58+51*i,val*4.1,25,i?clay:teal,2)+words(309,77+i*51,fmt(val)+' Ω',81)})+track(0,r-2,38),
      '表示数 3 V、约 '+fmt(I,4)+' A，所得 '+fmt(m)+' Ω。'+(k?'把电流表压降算入，结果偏大 1 Ω。':'多读电压表支路的 0.03 A，结果偏小约 '+fmt(r-m)+' Ω。')];
  }];
  register([
    ["physics.buoyancy","阿基米德原理与浮力","浸在液体或气体中的物体所受浮力，等于它排开的流体所受重力。F浮＝ρ流体 gV排，部分浸入时只取浸入的体积。",'immerse','浮力'],
    ["physics.displaced-volume","排开液体的体积","浮力等于排开流体的重力，排开体积看浸入部分。仅受重力和浮力且静止时，二力大小相等。",'displacement',35,60],
    ["physics.floating-load","漂浮时的受力平衡","浮力等于排开流体的重力，排开体积看浸入部分。仅受重力和浮力且静止时，二力大小相等。",'cargo','船的漂浮',0],
    ["physics.mass-per-volume","密度是单位体积的质量","同一状态的均匀物质，密度 ρ＝m/V。质量须扣去容器，体积与质量要取自同一部分物质。",'densityCompare','质量比较'],
    ["physics.pattern-liquid-depth","液体压强随深度变化","密度均匀的静止液体中，液面下深度 h 处比液面压强大 ρgh，深度从液面竖直向下量。",'fluidHead','液体压强',1],
    ["physics.pressure-contact","受力面积与压强","平均压强等于垂直于接触面的压力除以受力面积。压力不变时，面积越小，平均压强越大。",'contact','接触面积'],
    ["physics.scalars-speed","用路程与时间求平均速度","初中用总路程除以全程时间，停留也计时。高中区分平均速率与平均速度，后者用位移除以时间。",'wholeTrip','行程'],
    ["physics.scale-tare","用去皮法测液体质量","同一状态的均匀物质，密度 ρ＝m/V。质量须扣去容器，体积与质量要取自同一部分物质。",'tare',200,55,90],
    ["physics.r835.001","串联开关与并联开关","用两个开关控制同一盏灯时，开关串联需要同时闭合才接通，开关并联只需至少一个闭合。判断开关的关系要看电流路径。",'switchPair','开关'],
    ["physics.r835.002","并联支路断路的特征","两盏灯独立并联在恒压电源上，一条支路断路只会使这条支路电流变为零。另一灯的端电压不变，干路电流减少。",'parallelMeter','支路'],
    ["physics.r835.003","局部短路与电源短路","理想导线并接在一个用电器两端时，该用电器的电压近似为零，可能被局部短路。如果整条路径直接跨接电源两极且电阻很小，就形成电源短路。",'bypassView','故障'],
    ["physics.r835.004","串联电池组的电压","几节理想电池串联时，方向一致的电压相加。按同一绕行方向计，反向的电池电压要减去。",'cellsSeries','电池组'],
    ["physics.r835.005","串联分压与电阻之比","两个定值电阻串联通过同一电流，电压之比 U₁∶U₂＝R₁∶R₂。电阻大的分到的电压高。求各段电压时，还要使它们的和等于总电压。",'divider','串联分压',0],
    ["physics.r835.006","滑动变阻器与两表示数变化","恒压电源、定值电阻和变阻器串联。变阻器接入阻值增大时，电流变小，定值电阻分压变小，变阻器自身分压反而变大。",'divider','滑片',1],
    ["physics.r835.007","串联限流电阻的最小值","给定恒定电压和允许的最大电流，总电阻至少为电压除以最大电流。若已有定值电阻，只需用总电阻下限减去已有阻值，差为负时无需另加电阻。",'currentCap','限制电流'],
    ["physics.r835.008","导线拉长后电阻的变化","在电阻率不变的模型中，均匀导线的电阻与长度成正比，与横截面积成反比。若总体积不变，导线均匀拉长到原长的 n 倍，横截面积变为原来的 1/n，电阻变为原来的 n² 倍。",'drawnWire','拉长导线'],
    ["physics.r835.009","伏安法中电表内阻引起的偏差","若电压表只跨接待测电阻而电流表测得干路电流，比值 U/I 偏小。若电流表只测待测支路而电压表把电流表压降也算入，比值偏大。",'meterError','仪表误差']
  ],{immerse,displacement,cargo,densityCompare,fluidHead,contact,wholeTrip,tare,switchPair,parallelMeter,bypassView,cellsSeries,divider,currentCap,drawnWire,meterError});


  const heatingLevels=()=>['电阻甲 6 Ω、乙 12 Ω。改变供电电压和挡位。条形长度表示各电阻功率占总功率的比例，电阻值视作不变。',[R('电压',3,12,6,'V'),C('挡位',['串联','只用甲','并联'])],([u,k])=>{
    const a=k?u:u/3,b=k===1?0:k?u:2*u/3,A=a*a/6,B=b*b/12;
    return [head('总功率 '+fmt(A+B)+' W')+repeat(2,i=>tag(78+204*i,72,label(i)+' '+fmt(i?b:a)+' V',138,i?sky:mint)+
      words(78+i*204,107,fmt(i?B:A)+' W',120))+bar(33,126,294,A,A+B,teal,blue,19)+track(0,u-3,9),
      '电源 '+u+' V，'+['串联时按阻值分压。','乙未接入，功率为零。','两者端电压相同。'][k]+'分别用 U²/R，合计约 '+fmt(A+B)+' W。'];
  }];
  const relaySwitch=()=>['切换线圈状态，点选常开或常闭触点，再改变受控电路的供电。示意机械联动，不表示两个电路电气相连。',[C('线圈',['释放','吸合']),C('接入',['常开','常闭']),C('另一路供电',['无','有'],1)],([a,b,c])=>{
    const contact=a!==b;
    return [head('继电器 · '+(a?'吸合':'释放'))+rect(42,76,49,70,a?teal:slate,6)+repeat(7,i=>line(36,80+10*i,96,86+10*i,orange,3))+
      line(99,109,130,109,slate,2,'3 3')+line(130,109,204,a?138:80,ink,4)+dot(130,109,6,ink)+repeat(2,i=>tap(1,1-i,dot(208,80+58*i,6,teal)+
      tag(214,54+111*i,i?'常开':'常闭',90,b!==i?mint:paper)))+lamp(309,109,c&&contact,20)+tag(69,176,c?'另有电源':'另无电源',117,c?mint:fog),
      (a?'线圈吸合。':'线圈释放。')+(b?'常闭':'常开')+(contact?'接通。':'断开。')+(c?contact?'另一路有电源，灯亮。':'受控路未通，灯灭。':'受控路无电源，灯灭。')];
  }];
  const motorTurn=()=>['拖动线圈经过平衡点。橙色表示转动作用的相对大小，紫色箭头表示预设运动方向。比较之前已转动和恰好静止在平衡点。理想模型不计摩擦。',[R('相对平衡点',-90,90,0,'°',5),C('已有运动',['静止','正向转动'],1),C('过点换向',['不换','换向'],1)],([v,k,a])=>{
    const torque=-sin(v)*(v>0&&a?-1:1);
    return [head('线圈剖面 · '+(k?'正向转动':'初始静止'))+dot(107,110,66,wash,slate)+line(107,43,107,178,slate,2,'3 3')+
      place(107,110,line(0,-51,0,51,teal,8)+dot(0,-51,9,clay)+dot(0,51,9,teal),1,v)+dot(107,110,7,ink)+
      (k?path('M34 107Q35 52 81 44','none',plum,3)+arrow(68,48,81,44,plum,3):'')+
      line(266,63,266,113,slate,2)+vector(266,88,73*torque,0,orange,4)+tag(266,137,'相对 '+fmt(torque),151)+tag(267,176,a?'过点换向':'保持方向',155,ivory),
      '角度 '+v+'°，相对转动作用 '+fmt(torque)+'。'+(v?'符号表示转动作用方向。':k?'此刻转动作用为零，仍能依靠惯性越过。':'恰好静止且作用为零，不能自行启动。')+(a?'过点后换向可维持原转向。':'越过后若不换向，转动作用反向。')];
  }];
  const calibrate=()=>['示例传感器仅在 0 到 10 kg 的范围内标定。每增加1 kg，读数增加2格。改变空载零点和读数，看何时不能直接换算。',[R('零点',0,10,4,'格'),R('读数',0,34,16,'格')],([z,r])=>{
    const val=(r-z)/2,ok=val>=0&&val<=10;
    return [head('零点 '+z+' 格 · 每千克 2 格')+line(28,100,334,100,slate,2)+rect(28+9*z,79,180,42,mint,4)+repeat(35,i=>line(28+9*i,94,28+9*i,i%2?102:112,slate,1))+
      words(28+9*z,139,'0 kg',52)+words(208+9*z,139,'10 kg',76)+pin(28+9*r,100,ok?teal:rose)+tag(180,57,ok?val+' kg':'超出标定范围',211)+track(1,r,34),
      '读数 '+r+' 格，零点 '+z+' 格。'+(ok?'('+r+' − '+z+') ÷ 2 = '+val+' kg。':'未标定这个区间，不能照推测量结果。')];
  }];
  const mixFilter=()=>['简化为红、绿、蓝三个通道。两束色光照到同一屏幕时取可见通道的并集，白光先后通过两片理想滤片时取交集。只比较通道有无。',[C('甲',['红','绿','蓝','黄','青']),C('乙',['红','绿','蓝','黄','青'],1),C('方式',['两束叠加','两片透射'])],([i,j,k])=>{
    const c=[1,2,4,3,6],p=c[i],q=c[j],r=k?p&q:p|q,colors=['#182232','#ed3643','#42c05c','#fedd42','#395de2','#df4ab8','#39dfed','#ffffff'],legend=['无光','红','绿','黄','蓝','品红','青','白'];
    return [board(night)+words(180,28,k?'白光依次过片':'两束光同屏',283,paper)+
      (k?line(16,93,84,93,paper,13)+line(84,93,178,93,colors[p],13)+line(178,93,268,93,colors[r],13)+repeat(2,h=>rect(74+94*h,54,19,80,colors[h?q:p],3,paper,1)):
      line(47,60,271,93,colors[p],16)+line(47,126,271,93,colors[q],16))+
      dot(288,93,42,colors[r],paper,1)+words(180,174,legend[p]+' 与 '+legend[q]+' → '+legend[r],292,paper),
      (k?'共同透过':'共同照亮')+'的通道为“'+legend[r]+'”。甲 '+legend[p]+'、乙 '+legend[q]+'。'+(k?'被前片滤去的成分不能由后片补回。':'示意各束光在屏上的合成。')];
  }];
  const soundReach=()=>['图上声源振幅和接收点距离可以分开调整。只看理想自由声场中的相对声压幅度，按振幅除以距离示意，不估算实际听感。全程无声。',[R('相对振幅',1,5,3,'格'),R('距离',1,6,3,'m')],([a,d])=>[
    head('源与接收端 · 无声示意')+rect(18,65,27,81,slate,4)+wave(44,105,101,7*a,2)+wave(156,105,27*d,7*a/d,d)+avatar(170+27*d,107,plum,2,.75)+
    tag(106,159,'源振幅 '+a,142)+tag(259,159,'接收约 '+fmt(a/d),147,mint),
    '振幅 '+a+'，距离 '+d+' m，相对接收幅度约 '+fmt(a/d)+'。比较振幅影响，要保持距离及其他传播条件一致。']];
  const pulseEcho=(name,k)=>['竖直发射、原路返回，路程除以2才是单程距离。'+(k?'示例金属中声速 5000 m/s。背面深 10 cm，对比内部与背面回波。':'示例水中声速 1500 m/s。两个测点同高，比较两地水底。'),[R(k?'内部回波':'甲地回波',4,k?36:40,k?20:24,k?'μs':'ms',2),...(k?[]:[R('乙地回波',4,40,16,'ms',2)]),C('图层',['传播路径','回波图'])],v=>{
    const a=v[0],b=k?40:v[1],j=v[k?1:2],unit=k?'cm':'m',time=k?'μs':'ms',m=k?.25:.75;
    return [head(name)+(j?line(21,135,330,135,slate,2)+repeat(2,i=>{const x=36+7*[a,b][i];return line(x,134,x,67+i*24,i?clay:teal,4)+dot(x,67+i*24,4,i?clay:teal)}):
      repeat(2,i=>{const h=2.1*[a,b][i],x=92+i*176;return rect(x-71,48,142,h,k?fog:sky,0)+line(x-72,48+h,x+72,48+h,earth,5)+arrow(x-15,46,x-15,48+h,teal)+arrow(x+15,48+h,x+15,46,clay)}))+
      repeat(2,i=>tag(91+176*i,169,(i?b:a)+time+' · '+m*(i?b:a)+unit,158,i?peach:mint)),
      (j?'横轴读回波时延。':'看往返路径。')+'两次回波 '+a+'、'+b+' '+time+'，距离差 '+fmt(abs(a-b)*m)+' '+unit+'。'+(k?'早到的回波说明近处有反射面，不能直接断定缺陷种类。':a===b?'两地等深。':(a>b?'甲':'乙')+'地更深。')];
  }];
  const friction=()=>['水平面上物体最初静止，逐渐增加水平推力，比较维持静止所需的摩擦力与最大静摩擦力。起动后不计算滑动摩擦。',[R('水平推力',0,20,6,'N'),R('最大静摩擦力',4,18,10,'N')],([f,m])=>{
    const rest=f<=m;
    return [head(rest?'仍能静止':'超过上限 · 开始滑动')+deck(133)+rect(134,67,92,65,peach,5,clay)+vector(180,95,7*f,0,teal,4)+
      (rest?vector(180,130,-7*f,0,rose,4):'')+line(180-7*m,100,180-7*m,144,slate,2,'3 4')+words(180,161,'虚线标出最大静摩擦力',295)+track(0,f,20,40,186,280),
      '推力 '+f+' N，上限 '+m+' N。'+(rest?'静摩擦力大小为 '+f+' N。'+(f===m?'恰处临界状态。':'还未达到上限。'):'不能维持原来的静止，不能把上限当成滑动摩擦力。')];
  }];
  const uTube=()=>['两侧同一种静止液体，右侧气压作为基准。拖动左侧相对气压，比较液面高度。取 g = 10 N/kg，忽略毛细作用。',[R('左减右',-600,600,300,'Pa',50),R('密度',800,1200,1000,'kg/m³',50)],([p,r])=>{
    const h=10*p/r,a=91+5*h,b=91-5*h;
    return [board()+path('M76 23V152H228V23','none',slate,36)+path('M76 23V152H228V23','none',paper,32)+
      path('M76 '+a+'V152H228V'+b,'none',sea,31).replace('stroke-linecap="round"','stroke-linecap="butt"')+
      line(38,143,268,143,teal,2,'4 4')+line(54,a,98,a,blue,3)+line(206,b,250,b,blue,3)+
      line(280,a,280,b,clay,3)+words(151,40,'左减右 '+p+' Pa',109,ink,12)+tag(287,174,fmt(abs(h))+' cm',116,ivory)+track(0,p+600,1200,35,179,169),
      '压差 '+p+' Pa，密度 '+r+' kg/m³，液面相差 '+fmt(abs(h))+' cm。'+(p===0?'液面齐平。':(p>0?'左':'右')+'侧气压大，液面低。')];
  }];
  const strawHead=()=>['看开口杯面与细管中液柱上方的压差。密度 1000 kg/m³，g 取 10 N/kg。示意静止水柱，忽略毛细作用和杯面变化。',[R('内外压差',0,1800,1000,'Pa',100),C('管壁',['完好','漏气后等压'])],([p,k])=>{
    const h=k?0:p/100;
    return [head('大气压与管中液柱')+rect(33,118,180,52,sky,1)+path('M32 79V170H214V79','none',ocean,3)+rect(113,42,28,100,ivory,0,slate,2)+
      rect(115,118-h*4,24,24+h*4,sea,0)+line(61,118,298,118,blue,2,'4 3')+line(139,118-h*4,297,118-h*4,teal,2,'4 3')+
      (k?dot(141,63,6,rose):'')+words(267,146,h+' cm',92)+track(0,p,1800,64,186,234),
      '设定差值 '+p+' Pa，实际差值 '+(k?0:p)+' Pa。管内液面高出 '+h+' cm。'+(k?'漏气并等压后，两处液面相平。':'外界气压较高时可推动液体上升。')];
  }];
  const iceHeat=()=>['理想冰水混合物总量 1 kg，初始各半、0 ℃。以熔化全体所需热量的百分之一为1格，忽略散热。正值吸热，负值放热。',[R('净吸热',-60,60,20,'格'),C('视图',['质量组成','相变状态'])],([q,k])=>{
    const w=clamp(q+50,0,100),t=q>50?'水开始升温':q< -50?'冰开始降温':'保持 0 ℃';
    return [head(k?t:'总质量 1 kg')+rect(43,50,274,81,ice,3,slate)+rect(44,51,2.72*w,79,sea,1)+repeat(10,j=>j+.5<w/10?'':dot(58+j*27,90,7,paper,slate))+
      words(180,156,k?(q>0?'吸热':q<0?'放热':'平衡'):('水 '+10*w+' g · 冰 '+(1000-10*w)+' g'),263)+track(0,q+60,120),
      '净吸热 '+q+' 格，'+(k?t:'水占 '+w+'%，冰占 '+(100-w)+'%')+'。'+(abs(q)<=50?'相变阶段温度可保持不变。':'已越过相变端点，继续交换热量会改变温度。')];
  }];
  const cellSignal=()=>['点选无线链路和传播环节，判断传播的是声波还是电磁波。比较经过真空时两种传播方式的差别。',[C('系统',['手机与基站','地面站与卫星']),C('位置',['说话处','无线段','播放处'],1),C('介质',['空气','设为真空'])],([k,i,j])=>[
    head('信号传递 · '+(j?'真空对照':'空气'))+avatar(37,126,teal)+avatar(320,126,plum)+
      path('M63 130L180 58L293 130','none',k?plum:teal,4)+
      (k?rect(157,45,46,22,slate,2)+rect(131,50,25,11,blue,2)+rect(204,50,25,11,blue,2):path('M155 134L180 57L205 134Z','none',ocean,3)+dot(180,57,7,orange))+
      pin(...[[53,119],[126,91],[306,119]][i])+choose(['说话','无线段','播放'],i,1),
      (k?'地面站与卫星':'手机与基站')+'。'+['说话产生声波。','无线段由电磁波携带信息。','播放处发出声波。'][i]+(j?i===1?'能在真空传播。':'声波不能在真空传播。':'这里选空气作对照。')]];
  const urban=()=>['两地仪器与环境观测方法相近。拖动同一天城区和郊野气温，切换是否为同一时刻，再判断差值有没有比较意义。',[R('城区',14,36,28,'℃'),R('郊野',14,36,25,'℃'),C('时刻',['同时','相差六小时'])],([a,b,k])=>[
    head(k?'时刻不同 · 暂不比较':'同一时刻')+repeat(2,i=>{const v=i?b:a,x=92+175*i;return rect(x-61,49,122,105,i?mint:sky,6)+
      (i?repeat(3,h=>house(x-37+h*37,146,.75)):repeat(4,h=>rect(x-56+h*29,108-h%2*20,25,38+h%2*20,slate,2)))+
      tag(x,69,v+' ℃',103)+words(x,180,i?'郊野':'城区',109)}),
    '城区 '+a+' ℃，郊野 '+b+' ℃。'+(k?'时间不一致，不用该差值描述同一时刻热岛强度。':'同一时刻差 '+(a-b)+' ℃。'+(a>b?'本次城区较暖。':'本次未显示城区更暖。'))]];
  const casting=()=>['仅观察物态变化的三个示意截面。拖动时间，看金属先熔化，再在铸型中凝固。切换热量传递和形态观察，不涉及实际操作。',[R('阶段',1,3,2,'段'),C('观察',['物态','热量'])],([n,k])=>{
    return [head('铸造中的物态变化')+repeat(3,i=>{const x=61+119*i;return tap(0,i+1,fade(n===i+1?1:.43,(i?path('M'+(x-39)+' 62h78l-12 73h-54Z',sand,earth,2)+
      path('M'+(x-31)+' 81h62l-10 46h-42Z',i===1?orange:earth):rect(x-33,75,66,51,earth,5)))+tag(x,155,(k?['初态','熔化吸热','凝固放热']:['固态','液态','固态成形'])[i],108,n===i+1?mint:fog))})+track(0,n-1,2,61,185,238),
      '第 '+n+' 段，'+(k?['最初为固态。','熔化时吸收热量。','凝固时放出热量。']:['金属尚未熔化。','液态能流动。','铸件保持形状。'])[n-1]];
  }];
  const atomZoom=()=>['逐层放大原子、原子核和核子。图示局部均放大，不共用比例。另用示例比例核对两个长度，不能根据图标给夸克指定直径。',[C('层次',['原子','原子核','核子']),R('示例放大',1,10,4,'倍')],([n,k])=>[
    head('逐层放大 · '+['原子','原子核','核子'][n])+dot(98,109,68,sky,blue)+
      (n===0?dot(98,109,10,clay)+repeat(3,j=>dot(98+61*cos(j*120),109+61*sin(j*120),5,teal)):
        repeat(n===1?6:3,j=>dot(98+33*cos(j*360/(n===1?6:3)),109+33*sin(j*360/(n===1?6:3)),n===1?16:10,j%2?clay:teal)))+
      tag(259,66,['中心为原子核','质子和中子示意','夸克位置示意'][n],169)+line(200,100,212,100,slate,5)+line(200,127,200+12*k,127,teal,5)+words(264,166,'示例 × '+k,131),
      '层次为'+['原子。','原子核。','核子内部。'][n]+'另画的 1 格线段按同一比例放大 '+k+' 倍后长 '+k+' 格，不能用左图符号间的大小反推尺度。']];
  const waterPestle=()=>['水轮带动的凸块周期性抬起碓头，再让它落下。只示意一轮升降。取碓头 5 kg，g = 10 N/kg，以最低点为零势能面，忽略落下时的阻力。',[R('转动阶段',0,10,7,'格'),R('最大抬高',10,50,30,'厘米',5)],([n,h])=>{
    const y=h*(n<=6?n/6:1-((n-6)/4)**2),p=y*.5,e=n>6?(h-y)*.5:0;
    return [head('水碓 · '+(n<=6?'抬升':'落下'))+rect(14,134,145,20,sea,2)+wheel(77,101,42,n*36)+
      line(117,109+y*.65,300,109-y*1.35,earth,6)+path('M155 155L176 105L198 155Z',slate)+rect(284,103-y*1.35,30,52,clay,4)+
      rect(263,155,72,9,slate,2)+words(212,63,fmt(p)+' J',99)+track(0,n,10),
      '最大提升 '+h+' cm，当前势能 '+fmt(p)+' J。'+(n<=6?'上升阶段水流通过装置做功。':'落下阶段已转化动能约 '+fmt(e)+' J。')];
  }];
  register([
    ["physics.r835.010","定值电阻的电功率与多挡加热","定值电阻的功率 P＝UI＝I²R＝U²/R。总电压相同，电热器接入的等效电阻越小，总功率越大。计算某一元件的功率要用它自己的端电压。",'heatingLevels','多挡'],
    ["physics.r835.011","继电器的常开触点与常闭触点","“常开”和“常闭”描述线圈未通电时的触点状态。线圈通电并吸合后，常开触点闭合，常闭触点断开。受控电路还须有自己的完整供电路径。",'relaySwitch','继电器'],
    ["physics.r835.012","电动机线圈越过平衡位置的原因","直流电机模型的线圈经过平衡位置时，磁场力使它转动的作用瞬间为零。已转动的线圈可因惯性越过这个位置，再由换向器改变线圈中的电流方向，继续沿原方向转动。",'motorTurn','线圈'],
    ["physics.r835.013","传感器的零点与量程换算","传感器输出若随被测量均匀变化，要先减去零点读数，再用读数的变化量除以每单位被测量引起的读数变化。标定范围外的数值不能直接照推。",'calibrate','标定'],
    ["physics.r835.019","色光叠加与滤色片叠放","色光叠加时，屏幕收到各束光的共同贡献。滤色片前后叠放时，只有每片都能透过的色光才能到达屏幕。理想红、绿滤片叠放不会得到黄色。",'mixFilter','滤色'],
    ["physics.r835.020","声源振幅与听者距离","同一声源的振幅越大，通常发出的声音越强。听者感到的响度还受距离、阻挡和环境影响。比较振幅对响度的影响要保持接收条件一致。",'soundReach','振幅'],
    ["physics.r835.021","用回声时间差判断水底起伏","同一水域声速不变，测深仪在相同深度竖直向下发声。两次水底回声的往返时间差乘声速再除以2，可求水底高度差。回声较晚处更深。",'pulseEcho','水底回波',0],
    ["physics.r835.022","在声源、传播途径和接收处减弱噪声","减小声源振动能减弱发出的声音。隔声屏等可削弱途中传播的声音。耳罩等主要减少进入耳朵的声音。判断时看措施直接作用在哪一环节。",'noise','环境减噪',2],
    ["physics.r835.023","静摩擦力的大小与最大静摩擦力","物体在水平面上静止，水平方向只受推力和静摩擦力时，两力大小相等。推力增大，静摩擦力可随之增大，直至达到最大值。静止时的摩擦力并非总取最大值。",'friction','静摩擦'],
    ["physics.r835.024","轮船排水量与载货量","船的排水量指它所排开水的质量。船静止漂浮时，排水量等于船及所载物的总质量。满载排水量减去船和其他已有载荷的质量，才是还能装载的质量。",'cargo','满载排水量',1],
    ["physics.r835.025","液面高度差与上方气压差","U形管中同种液体静止，忽略毛细作用。在管内同一水平面，液体压强相等。气压较大一侧把液面压低，两侧气压差等于 ρgΔh，其中 Δh 是两液面的竖直高度差。",'uTube','压差'],
    ["physics.r835.026","吸管中的液柱与大气压","开口杯中的饮料受外界大气压作用。吸管内液面上方的气压降低时，杯面和管内的压强差推动饮料上升。压差消失后，静止的同种液体趋于等高。",'strawHead','水柱'],
    ["physics.r835.027","水的比热容与海陆温差","水的比热容比干砂大。等质量的水和干砂吸收或放出相同热量时，水的温度变化较小。这个性质有助于解释水体对附近气温变化的缓和作用。",'heatPair','甲为水，乙为干砂示例。',4200,840],
    ["physics.r835.028","冰水共存时的吸热与放热","标准大气压下纯冰与水在0℃共存并达到相变平衡时，继续缓慢吸热会使冰的质量减少，放热会使冰的质量增加。两相共存期间温度可保持不变。",'iceHeat','冰水'],
    ["physics.r841.001","超声探伤中的提前回波","超声在金属中传播，遇到金属与空气的交界面会发生反射。从同一侧垂直探测时，若声速相同，较近的反射面产生的回波会较早返回。",'pulseEcho','内部反射面',1],
    ["physics.r841.002","移动通信与卫星通信的无线段","手机与基站、地面站与卫星之间的无线信号都由电磁波传递。声音可以转成信号，电磁波能跨越真空，声波需要介质。",'cellSignal','通信'],
    ["physics.r843.001","城市热岛与城乡气温差","同一地区的城区气温常比邻近郊野高，这种现象叫城市热岛。估算某时刻的热岛强度，可用城区气温减去同一时刻、相近观测条件下的郊野气温。",'urban','热岛'],
    ["physics.r843.002","青铜器铸造中的两次物态变化","金属受热熔化后能流入铸型的空腔。随后金属液向周围放热、凝固，铸件便能保留空腔所限定的形状。",'casting','铸型'],
    ["physics.r843.003","从原子到夸克的空间尺度","原子核只占原子中心极小的区域。原子核中有质子，许多原子核中还有中子。质子和中子又由更小尺度的夸克组成。示意图常把微小结构放大，要看比例标注才能从图上推算实际大小。",'atomZoom','结构'],
    ["physics.r843.004","水碓怎样利用流水舂米","水碓利用水流带动水轮，轮轴上的凸块周期性地使碓头升高。碓头升高时重力势能增加，落下时重力势能转化为动能，从而能反复舂米。",'waterPestle','水碓']
  ],{heatingLevels,relaySwitch,motorTurn,calibrate,mixFilter,soundReach,pulseEcho,noise,friction,cargo,uTube,strawHead,heatPair,iceHeat,cellSignal,urban,casting,atomZoom,waterPestle});

  const cup=(x,y,w,h,f=sea)=>line(x-w/2,y-98,x-w/2,y,slate,2)+line(x+w/2,y-98,x+w/2,y,slate,2)+line(x-w/2,y,x+w/2,y,slate,2)+rect(x-w/2+2,y-h,w-4,h-2,f,2);
  const grains=(x,y,n,c=clay)=>repeat(n,j=>rect(x+(j%7)*10-35,y-8-8*Math.floor(j/7),7,7,c,1));
  const share=(name,item,m,f,u='g',q=0)=>['改变'+name+'的总量与'+item+'占比，核对质量分配。设模型样品组成均匀。',[R('总量',m/2,m*2,m,u,m/10),R(item+'占比',1,35,f,'%'),C('取样',['全份','半份','四分之一'],q)],([n,r,k])=>{
    const a=n/2**k,d=a*r/100;
    return [head(name+' · 参照整体 '+round(a)+' '+u)+repeat(100,i=>rect(26+12*(i%10),43+12*Math.floor(i/10),10,10,i<r?teal:fog,2))+
      tag(245,65,item+' '+r+'%',166,mint)+words(245,94,round(d,4)+' '+u,150)+tag(245,131,'其余 '+(100-r)+'%',166,ice)+track(1,r-1,34,31,182,298),
      item+' '+round(d,5)+' '+u+'，其余 '+round(a-d,5)+' '+u+'。均匀分样后，质量分数 '+r+'% 不变。'];
  }];
  const acid=n=>n<7?'酸性':n===7?'中性':'碱性';
  const phColor=v=>['#a02c42','#bf414a','#d85743','#e88048','#ed9c42','#edbe53','#c2ca64','#58b687','#23969c','#207aaf','#3d63ba','#6355aa','#75509f','#784788','#693e81'][Math.round(v)];
  const neutral=q=>['纸面中和模型。以盐酸和氢氧化钠溶液中的特征离子为例，每个圆点表示同等物质的量。忽略水自身电离。',[R('H⁺ 份数',1,10,q,''),R('OH⁻ 份数',1,10,6,''),C('标记',['原始清单','配对后'],1)],([a,b,k])=>{
    const n=Math.min(a,b);
    return [head('H⁺ 与 OH⁻ 按 1∶1 配对')+repeat(2,i=>repeat(i?b:a,j=>dot(36+32*j,65+55*i,13,k&&j<n?sea:i?blue:rose)+words(36+32*j,69+55*i,i?'−':'+',23,paper)))+
      (k?repeat(n,i=>line(36+32*i,80,36+32*i,105,teal,2)):'')+track(1,b-1,9),
      '模型中 '+n+' 对可生成水。'+(k?'剩余 H⁺ '+(a-n)+' 份，OH⁻ '+(b-n)+' 份。':'清单仍按配对前显示。')+'Na⁺ '+b+' 份、Cl⁻ '+a+' 份总数分别不变。'];
  }];
  const corrosion=(q)=>['铁片示意档案。甲固定为有氧、潮湿的裸铁片。改变乙的环境和观察时长，检查变量是否唯一。锈斑数只作定性演示。',[C('乙环境',['干燥有氧','有水无氧','有水有氧'],q),R('乙时长',1,10,5,'格'),C('乙表层',['裸露','连续隔离','局部缺口'])],([k,d,c])=>{
    const n=k!==2||c===1?0:c===2?Math.ceil(d/3):d;
    return [split('甲 · 5 格时长','乙 · '+d+' 格时长')+repeat(2,i=>{
      const x=25+i*178,v=i?n:5;
      return rect(x,88,132,47,slate,5)+(!i||k!==0?repeat(5,j=>dot(x+13+26*j,65,7,sea)):'')+
        (i&&c?line(x,84,x+(c===2?66:132),84,teal,7)+line(x+86,84,x+132,84,teal,7):'')+
        repeat(v,j=>dot(x+(i&&c===2?69+5*j:12+j*29%111),99+j*19%25,6,clay,sand))+
        words(x+66,168,v+' 处',115);
    }),'乙'+['干燥有氧','有水无氧','有水有氧'][k]+'，'+d+' 格，'+['裸露','连续隔离','局部缺口'][c]+'。示意锈斑甲 5 处，乙 '+n+' 处。'+(d!==5?'时间不同，不能单独归因。':k!==2&&c?'环境和表面状态同时改变。':''+(k===2?'本组水和氧条件相同。':k?'相同水分下比较氧气。':'同样有氧时比较水分。')+'')];
  }];
  const series=(name,v,u,a=0,k=1)=>['逐点检查'+name+'的变化。选择比较起点与区间终点，注意保持坐标单位一致。示意折线只连接原始记录。',[R('终点序号',2,v.length,k+1,''),C('起点',['相邻前点','第一点'],a)],([n,s])=>{
    const b=n-1,f=s?0:b-1,hi=Math.max(...v),lo=Math.min(...v),X=i=>42+i*276/(v.length-1),Y=i=>135-74*(v[i]-lo)/(hi-lo);
    return [head(name+' · '+u+(s?' · 首点起':' · 相邻'))+frame(42,61,276,74,v.length-1,3)+repeat(v.length,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i>f&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,v[i],62)+words(X(i),157,'#'+(i+1),62))+track(0,n-2,v.length-2),
      '第 '+(f+1)+' 至 '+n+' 点，'+v[f]+' → '+v[b]+'，净变化 '+round(v[b]-v[f])+' '+u+'。'];
  }];
  const gate=(name,a,b,c,d,u,step=1)=>['根据'+name+'的上下界筛选。拖动刻尺，切换端点约定，观察恰好落在边界时的结论。',[R('读数',a,b,d,u,step),C('端点规则',['两端包含','不含端点'])],([m,k])=>{
    const [l,h]=c,x=i=>29+302*(i-a)/(b-a),ok=k?m>l&&m<h:m>=l&&m<=h;
    return [head(name+' · '+(k?'开区间':'闭区间'))+line(29,91,331,91,fog,6)+line(x(l),91,x(h),91,teal,6)+repeat(2,i=>dot(x(c[i]),91,7,k?paper:teal,teal,2)+words(x(c[i]),124,c[i],58))+pin(x(m),91)+words(clamp(x(m),55,305),67,m+u,95)+track(0,m-a,b-a),
      m+u+(ok?' 在当前范围内。':' 在当前范围外。')+'距离下端 '+round(abs(m-l))+'，距离上端 '+round(abs(m-h))+'。'];
  }];
  const formula=(name,rows,k=0,m=1)=>['点击'+name+'资料牌，再改变化学式单元数。球按元素归类，仅示意单个式子的计数，不能读作真实空间结构。',[C('式子',rows.map(r=>r[0]),k),R('单元数',1,6,m,'份')],([i,n])=>{
    const [s,a]=rows[i],items=Object.entries(a),palette={O:rose,N:blue,H:slate,C:ink,Cl:forest,Na:plum,Ca:ochre,Fe:clay};
    return [head(s+' × '+n)+repeat(items.length,j=>{
      const [el,count]=items[j],y=59+j*(94/Math.max(1,items.length-1));
      return tag(41,y,el,55,palette[el]||ocean,paper)+repeat(count,r=>dot(88+13*r,y,5.5,palette[el]||ocean))+words(314,y+5,count*n,55);
    })+track(1,n-1,5),
      n+' 份共计 '+items.map(([e,b])=>e+' '+b*n).join('、')+'。所列 '+items.length+' 种元素，共 '+(sum(Object.values(a))*n)+' 个原子。'];
  }];
  const filter=(name,names,one,x,two,y,q=1)=>['点击条件卡片，保留满足所有已选条件的候选。灰色条表示被排除，先比较单条资料再求交集。',[C(one,['暂不采用','纳入'],q===2?0:1),C(two,['暂不采用','纳入'],q===0?0:1)],([i,j])=>{
    const good=names.map((_,k)=>(!i||x.includes(k))&&(!j||y.includes(k)));
    return [head(name+' · 余 '+good.filter(Boolean).length+' 项')+repeat(2,k=>tap(k,1-(k?j:i),tag(95+170*k,59,[one,two][k],159,(k?j:i)?mint:fog)))+repeat(names.length,k=>{
      const z=360*(k+.5)/names.length;
      return (i&&x.includes(k)?line(95,74,z,133,blue,2):'')+(j&&y.includes(k)?line(265,74,z,133,orange,2):'')+tag(z,146,names[k],328/names.length,good[k]?ocean:fog,good[k]?paper:ink);
    }),'仍可能的候选为 '+(names.filter((v,k)=>good[k]).join('、')||'无，需核查条件')+'。'+(good.filter(Boolean).length===1?'仅在本表候选内可区分。':'不能唯一确定。')];
  }];
  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const table=(name,rows,cols,values,q,r,legend)=>['对读“'+name+'”。选中一个格，再让它和同一行或同一列的材料连起来。切换另一行或另一列，检查手上有哪些证据。'+legend,[C('行',rows,q),C('列',cols,r),C('对读',['同一行','同一列','只取一格'])],([a,b,mode])=>{
    const v=values[a][b],u=mode?values[1-a][b]:values[a][1-b],x=165+117*b,y=108+47*a;
    return [head(name)+tap(2,(mode+1)%3,tag(56,61,['↔ 横读','↕ 竖读','单格'][mode],93,sky))+
      repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+
      repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
        repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:mode===0&&i===a||mode===1&&j===b?peach:paper))))+
      (mode===2?'':mode?line(x,123,x,140,clay,3):line(219,y,228,y,clay,3))+
      words(180,191,mode===2?'只保留当前记录':mode?'固定“'+cols[b]+'”，纵向对比':'固定“'+rows[a]+'”，横向关联',319,slate,13),
      rows[a]+'的“'+cols[b]+'”是“'+v+'”。'+(mode===2?'只取一格，无法比较其余栏目。':mode?'同一栏里，'+rows[1-a]+'对应“'+u+'”。'+(u===v?'两行此栏相同。':'两行此栏不同。'):'同一行中，“'+cols[1-b]+'”是“'+u+'”。不要跨行拼接。')];
  }];
  const records=(name,title,one,two,three,q=0)=>['整理“'+name+'”中的三条记录。先确定要引用的项目，再点右栏找到对应的原始信息。模拟缺页时，判断这句话是否还有材料支撑。',[C('要查',title,q),C('引用',[one,two,three],1),C('缺页',['完整',...title])],([k,h,l])=>{
    const absent=l-1,values=[one,two,three],missing=k===absent;
    return [head(name+' · 现有 '+(l?2:3)+' 项')+
      line(137,65+48*k,186,65+48*h,missing||h===absent?slate:h===k?teal:orange,3,h===absent?'4 3':'')+
      repeat(3,j=>tap(0,j,tag(71,65+48*j,title[j],127,k===j?ocean:fog,k===j?paper:ink))+
        tap(1,j,tag(268,65+48*j,j===absent?'待补':values[j],163,h===j?h===k&&!missing?mint:peach:paper))),
      '查“'+title[k]+'”，拟引用“'+values[h]+'”。'+(missing?'目标栏缺失，需补查原始资料。':h===absent?'选中的内容在这份材料上已缺失。':h===k?'对应正确，保留同一栏的信息。':'这份材料对应的是“'+title[h]+'”，请换一条。')+(l?'模拟缺少“'+title[absent]+'”。':'三项齐备。')];
  }];

  // Compare attested actions with claims made about them. The illustrative
  // files are captioned summaries, not facsimiles of ancient documents.
  const branches=(name,labels,items,p=0)=>['整理'+name+'的概念图。点击材料挂到对应分支。各项可独立改动，核对前先检查自己的依据。',items.map(([x],j)=>C(x,['待分',...labels],0)),v=>{
    const done=v.filter(Boolean).length,ok=v.filter((r,j)=>r===items[j][1]).length;
    return [head(name+' · '+done+' / '+v.length)+repeat(labels.length,i=>tag((i+.5)*360/labels.length,61,labels[i],325/labels.length,mint))+repeat(v.length,i=>{
      const x=60+i*120,r=v[i];
      return (r?line((r-.5)*360/labels.length,76,x,122,[blue,teal,orange][r-1],3):'')+tap(i,(r+1)%(labels.length+1),tag(x,136,items[i][0],112,sky)+words(x,174,r?labels[r-1]:'未挂接',108));
    }),'可验证的配对 '+ok+' 项。'+(done<items.length?'还差 '+(items.length-done)+' 项。':ok===done?'全部符合当前标准。':'复查'+items.filter((r,i)=>v[i]!==r[1]).map(r=>r[0]).join('、')+'。')];
  }];
  const checkList=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const oneFactor=(name,factors,values,q)=>['甲列固定。点击乙列各行，在相同值与另一项记录之间切换。试着只保留一个差异，再判断对应的比较问题。纸面核验，不作真实操作。',factors.map((v,i)=>C(v,values[i],q[i])),v=>{
    const changed=factors.filter((f,i)=>v[i]);
    return [head(name+' · 左甲 右乙')+repeat(3,i=>{
      const y=63+47*i;
      return tag(58,y,factors[i],103,wash)+tag(167,y,values[i][0],94,ivory)+words(227,y+5,v[i]?'≠':'=',21,v[i]?rose:teal)+tap(i,1-v[i],tag(294,y,values[i][v[i]],105,v[i]?peach:mint));
    }),changed.length?'当前差异为'+changed.join('、')+'。'+(changed.length===1?'列出的三项中仅此因素不同。':'同时改变多项，不能把差异只归于一项。'):'三项记录相同，尚无可比较的差异。'];
  }];


  // A response is conditional on what the other person actually said.
  // No conversation, name or personal history leaves this diagram.

  // Chemistry representations are equation or textbook observation records.
  // The arrays represent formal units and mass ratios, not a lab procedure.
  const massRatio=()=>['已知溶质和整份溶液的质量。改变两者，比较以溶液和以溶剂作分母得到的结果。图上假设所列溶质已全部溶解。',[R('溶质',1,10,8,'g'),R('溶液',40,120,80,'g',5),C('分母',['溶液','溶剂'])],([m,n,k])=>[
    head('质量分数 · 求分母')+bar(30,60,300,m,n,clay,sea,32)+tag(95,117,'溶质 '+m+' g',145,peach)+tag(265,117,'溶剂 '+(n-m)+' g',149,sky)+
    tag(180,169,m+' ÷ '+(k?n-m:n)+' ≈ '+fmt(100*m/(k?n-m:n))+'%',320,k?peach:mint),
    '溶质 '+m+' g、溶液 '+n+' g。'+(k?'溶质和溶剂的质量比不能当质量分数。':'溶质占整份溶液的 '+fmt(m*100/n)+'%。')]];
  const separation=(name,k)=>['观察抽象筛分剖面。圆球表示未溶颗粒，蓝点表示已溶的成分。改变孔隙和颗粒直径。图为比较尺度的模型，不表示实际微观大小。',[R('孔宽',4,14,k?9:6,'格'),R('粒径',2,16,k?6:11,'格'),C('观察',['通过前','通过后'],1)],([n,d,j])=>{
    const pass=d<n;
    return [head(name)+rect(23,42,314,123,sky,4)+repeat(9,i=>rect(23+35*i,99,35-n,7,slate,2)+
      dot(58+35*i-n/2,j?pass?128:91:70,d/2,earth)+dot(49+i*35,j?152:55,2,blue))+words(180,188,j?'比较下层留下了什么':'对照原有成分',309),
      '粒径 '+d+' 格，孔宽 '+n+' 格。'+(j?(pass?'圆球比孔小，可以通过。':'模型中圆球直径不小于孔宽，被拦住。')+'已溶物随液体通过。':'尚未分离，先辨认已溶与不溶成分。')];
  }];
  const utensil=()=>['比较课堂材料表。甲导热快、耐温上限300℃。乙导热慢、上限90℃。丙导热慢、上限180℃。给传热部件和握持部件选材，仅判断图中两项约束。',[C('部位',['传热面','隔热柄']),R('示例温度',50,260,120,'℃',10),C('材料',['甲','乙','丙'])],([k,n,i])=>{
    const m=[300,90,180][i],ok=(i>0)===!!k;
    return [head('器具用材 · '+n+' ℃')+path('M34 68H190V115Q190 129 165 129H58Q34 129 34 115Z',k?fog:clay,slate,3)+rect(191,79,140,16,k?clay:slate,5)+
      repeat(3,h=>tap(2,h,tag(63+117*h,151,['甲 300','乙 90','丙 180'][h]+'℃',111,h===i?mint:paper)))+track(1,n-50,210),
      ['甲','乙','丙'][i]+'传热'+(i?'慢':'快')+'，'+(ok?'与部位需求相合。':'导热性不合。')+n+' ℃'+(n>m?'超过':'未超过')+m+' ℃。两个条件要同时核对。'];
  }];
  const gasDirection=()=>['只观察理想分层示意。假定气体不明显与空气反应、密度差明显，暂不考虑扩散。拖动图中分层位置，区分进入气体和排出空气的方向。',[C('相对空气',['较重','较轻']),R('图中占比',0,100,50,'%',10),C('箭头',['所给气体','排出空气'],1)],([k,n,j])=>{
    const down=k===j;
    return [head('纸面模型 · 深色为所给气体')+rect(97,49,157,117,ivory,6,slate)+rect(99,k?51:164-n*1.13,153,n*1.13,sea,1)+
      arrow(67,down?54:158,67,down?158:54,j?earth:teal,5)+tag(306,102,down?'向下':'向上',81)+track(1,n,100,99,184,153),
      '所给气体较'+(k?'轻':'重')+'，图示 '+n+'%。'+(j?'空气':'分层示意中的目标气体')+(down?'向下。':'向上。')+'排空气方向指空气一侧，溶解性不能代替密度证据。'];
  }];
  const capitalization=()=>['点选式子，向右拖动读到的字符数。遇到大写字母另起一个元素符号。观察字母个数、符号出现次数和元素种类数并不相同。',[C('式子',['Co','CO','NaCl','CH₃COOH']),R('读到',1,7,2,'格')],([i,n])=>{
    const f=['Co','CO','NaCl','CH₃COOH'][i],u=f.slice(0,n),list=u.match(/[A-Z][a-z]?/g)||[],next=/[a-z]/.test(f[n]||'');
    return [head('元素符号 · '+f)+repeat(f.length,j=>tap(1,j+1,tag(38+47*j,72,f[j],42,j>=n?fog:/[A-Z]/.test(f[j])?mint:peach)))+
      tag(180,128,list.join(' · ')+(next?'…':''),299,ivory)+track(1,n-1,6,38,177,282),
      f+'，当前读到 '+u+'。'+(next?'下一位是小写字母，继续读完这个符号。':'当前有 '+list.length+' 次符号、'+new Set(list).size+' 种元素。下标不另计元素种类。')];
  }];
  const charges=(name,q)=>['调节正负离子数，先使正负电荷相消，再约到最简比。'+(q?'注意负离子作为一个整体计数。':'以给出的常见正负价作比较。')+'只在两项都满足时写出化学式。',[C('组合',q?['Ca²⁺ 和 OH⁻','Al³⁺ 和 SO₄²⁻','Na⁺ 和 OH⁻']:['Mg²⁺ 和 O²⁻','Al³⁺ 和 O²⁻','Ca²⁺ 和 Cl⁻']),R('正离子数',1,6,2,''),R('负离子数',1,6,2,'')],([i,a,b])=>{
    const [p,m,f]=(q?[[2,1,'Ca(OH)₂'],[3,2,'Al₂(SO₄)₃'],[1,1,'NaOH']]:[[2,2,'MgO'],[3,2,'Al₂O₃'],[2,1,'CaCl₂']])[i],t=p*a-m*b,g=(x,y)=>y?g(y,x%y):x;
    return [head(name)+repeat(2,j=>repeat(j?b:a,h=>dot(44+54*h,70+52*j,21,j?blue:clay)+words(44+54*h,75+52*j,j?'−'+m:'+'+p,34,paper)))+
      tag(180,174,t?'代数和 '+t:g(a,b)>1?'可约分':f,262,t?peach:mint),
      a+' × '+p+' − '+b+' × '+m+' = '+t+'。'+(t?'两类电荷还不平衡。':g(a,b)>1?'数目可同时除以 '+g(a,b)+'。':'最简式 '+f+'。'+(q&&b>1?'负离子为多原子整体，加括号后标个数。':''))];
  }];
  const electrons=()=>['抽象模型中，每个甲原子失去2个电子，每个乙原子得到1个电子。拖动两边数量，点选电荷与电子账目核对。',[R('甲原子',1,5,3,'个'),R('乙原子',1,10,4,'个'),C('观察',['电子总数','形成的离子'])],([a,b,k])=>[
    head('电子守恒 · 质子数不变')+repeat(a,i=>dot(55+62*i,69,21,peach)+words(55+62*i,74,k?'2+':'−2e',38))+
    repeat(b,i=>dot(33+i*33,130,14,sky)+words(33+i*33,135,k?'−':'+e',26))+tag(180,176,'失 '+a*2+' · 得 '+b,230,b===2*a?mint:peach),
    a+' 个甲失去 '+2*a+' 个电子，'+b+' 个乙共需 '+b+' 个。'+(k?'甲成为正离子，乙成为负离子。':'比较两边电子数。')+(2*a===b?'守恒。':'仅在两者间转移时应有 '+2*a+' 个乙。')]];
  const unknownFormula=()=>['把配平式中的未知物用 X 遮住。按元素扣除其余物质中已有的原子，再看这些原子应分给几个 X。球只表示计数。',[C('配平式',['2H₂ + O₂ → 2X','2X + O₂ → 2CO₂']),C('查元素',['氢','氧','碳']),C('范围',['全部 X','一个 X'])],([a,i,k])=>{
    const all=(a?[0,4,2]:[4,2,0])[i],known=(a?[0,2,0]:[0,0,0])[i],d=all-known,unit=d/(k?2:1);
    return [head(a?'2X + O₂ → 2CO₂':'2H₂ + O₂ → 2X')+repeat(2,j=>rect(29+161*j,57,141,70,k&&j?fog:mint,8)+
      repeat(d/2,h=>dot(77+46*h+161*j,91,15,k&&j?slate:[blue,rose,night][i])))+
      tag(180,160,(k?'1':'2')+' 个 X · '+['H','O','C'][i]+' × '+unit,245),
      ['H','O','C'][i]+' 总数 '+all+' − 已知 '+known+' = '+d+'。'+(k?'除以系数2，每个 X 含 '+unit+' 个。':'这些原子由两个 X 共同分担。')];
  }];
  const stoich=(name,k)=>['只用已配平方程式做纸面计算。'+(k?'此处给出的质量关系为40份氢氧化钠对应58.5份氯化钠。溶液固定100 g，拖动投放与剩余。':'以 2H₂ + O₂ → 2H₂O 为例。相对分子质量依次为2、32和18。改变式子倍数，对照分子个数比和质量比。'),k?[R('溶质质量分数',1,20,10,'%'),R('剩余溶质',0,15,2,'g')]:[R('倍数',1,6,2,'倍'),C('口径',['分子数','相对质量'])],([n,m])=>{
    const v=k?[n,m,Math.max(0,n-m)*58.5/40]:(m?[4,32,36]:[2,1,2]).map(a=>a*n),ok=!k||n>=m;
    return [head(name)+repeat(3,j=>tag(58,62+43*j,(k?['投放量','剩余量','氯化钠']:['H₂','O₂','H₂O'])[j],99)+rect(116,50+43*j,160*v[j]/Math.max(...v),24,ok?[teal,blue,clay][j]:fog,2)+words(313,66+43*j,ok?fmt(v[j],4):'?',75))+
      track(0,n-1,k?19:5),
      k?'100 g × '+n+'% = '+n+' g，剩 '+m+' g。'+(ok?'实际参与 '+(n-m)+' g，氯化钠 '+fmt(v[2],4)+' g。':'剩余不能超过投入。'):n+' 倍下的'+(m?'质量':'分子数')+'比为 '+v.join('∶')+'。方程式系数对应分子数比。'];
  }];
  const combustion=()=>['题设只含碳、氢或另有氧的纯净样品，和氧气充分反应后只有二氧化碳和水。记录折算出碳 12 g、氢 4 g。改变样品质量，判断能否把差额归于样品中的氧。',[C('样品质量',['16 g','32 g']),C('收集记录',['完整','有遗漏'])],([a,b])=>[
    head('元素去向 · 课堂记录')+bar(25,56,310,16,a?32:16,teal,b?fog:peach,31)+
    repeat(2,i=>tag(95+i*167,117,i?'H 4 g':'C 12 g',152,i?sky:mint))+tag(180,168,b?'资料不完整':a?'差额 16 g':'差额 0 g',273),
    '样品 '+(a?32:16)+' g，记录 C、H 合计 16 g。'+(b?'有遗漏，需复核，不能把差额直接算为氧。':a?'这组完整资料支持样品含氧 16 g。':'质量全部由碳氢解释，无需假定样品含氧。')]];
  const reactionBook=(name,cols,records,products,tags,tip)=>['图中可对照教材列出的反应物和产物。点换来源，切换反应前后，再比较归类线索。仅作纸面关系图。',[C('资料',cols),C('环节',['变化前','变化后']),C('标注',['只看记录','展开依据'])],([i,k,j])=>[
    head(name)+repeat(cols.length,h=>tap(0,h,tag(180,60+h*39,(k?products:records)[h],301,i===h?k?mint:peach:fog)))+
    tag(180,176,j?tags[i]:k?'产物或现象':'原有记录',308,j?sky:paper),
    cols[i]+' · '+(k?products[i]:records[i])+'。'+(j?tags[i]+'。'+tip:'对照变化前后的记录。')]];
  register([
    ["chemistry.concentration-fraction","根据溶质和溶液质量计算质量分数","溶质质量分数等于溶质质量除以溶液质量。水多加了，分母增大。盐少加了而水量不变，分子和分母都减小。这两种情况都会使配得的溶液偏稀。",'massRatio','质量分数'],
    ["chemistry.filter-solid","用过滤分离不溶固体","过滤能把不溶的较大固体颗粒与液体分开，不能除去已溶解的盐。蒸馏依据挥发性不同分离物质。",'separation','过滤',0],
    ["chemistry.r835.001","导热性与器具的选材","金属通常容易传热，适合把热量从一处传往另一处。木材和某些塑料传热较慢，常用作隔热部件。选材还要看使用温度和耐热性。",'utensil','导热'],
    ["chemistry.r835.002","气体密度与排空气方向","同温同压下，与空气不明显反应且密度明显大于空气的气体，可从下部进入容器，把空气向上排出。密度明显较小时，空气向下排出。名称里的方向指被排出的空气。",'gasDirection','密度'],
    ["chemistry.r835.003","元素符号大小写与化学式分读","元素符号的首字母大写，若有第二个字母则小写。Co 是一个完整的元素符号，代表钴元素，也可以表示一个钴原子，CO 含碳、氧两种元素。分读化学式时，每遇一个大写字母就开始一个新的元素符号。",'capitalization','符号'],
    ["chemistry.r835.004","单质化学式的书写","铁、铜等金属单质和氦、氖等稀有气体用元素符号表示。氧气、氢气和氮气由双原子分子构成，分别写作 O₂、H₂ 和 N₂。写单质化学式先看它的构成。",'formula','单质',[['Fe',{Fe:1}],['He',{He:1}],['O₂',{O:2}],['H₂',{H:2}],['N₂',{N:2}]]],
    ["chemistry.r835.005","由化合价写化合物的化学式","对常见的两元素离子化合物，可取正、负化合价绝对值的最小公倍数，分别除以各自化合价的绝对值，得到最简离子个数比。写完再校验正负价的代数和。",'charges','最简组成',0],
    ["chemistry.r835.006","多原子离子与化学式中的括号","把硫酸根、氢氧根等多原子离子看成整体，按正负电荷相抵确定个数。一个化学式单位中同种原子团超过一个时，通常用括号把整个原子团括起，再在括号外标个数。",'charges','离子和括号',1],
    ["chemistry.r835.007","中和反应中发生变化的离子","在盐酸和氢氧化钠溶液反应的简化微粒图中，H⁺ 与 OH⁻ 按1∶1结合成水，Na⁺ 和 Cl⁻ 仍留在溶液中。判断中和程度要追踪氢离子与氢氧根离子的剩余量。",'neutral',5],
    ["chemistry.r835.008","原子形成离子时的电子守恒","中性原子失去电子形成阳离子，得到电子形成阴离子。只在所列原子之间转移电子时，所有原子失去的电子总数等于得到的电子总数，各原子的质子数不变。",'electrons','电子'],
    ["chemistry.r835.009","从配平的方程式反推未知化学式","已知反应式配平且只有一种物质的化学式未知时，逐种元素比较两边的原子总数。扣除已知物质中的原子，再除以未知物质前的系数，得到一个化学式单位中的原子数。",'unknownFormula','原子守恒'],
    ["chemistry.r835.010","化学方程式中的分子数比和质量比","在分子构成的物质之间，化学计量数给出参加反应和生成的分子数比。要换成质量比，还要分别乘各自的相对分子质量。两种比例通常不同。",'stoich','分子数比与质量比',0],
    ["chemistry.r835.011","由燃烧产物反推可燃物的元素组成","某纯净物只与氧气充分反应，产物只有二氧化碳和水，则原物质一定含碳、氢两种元素。氧也可能来自外加氧气。若要判断原物质是否含氧，还可比较样品质量与其中碳、氢的质量之和。",'combustion','元素来源'],
    ["chemistry.r835.012","用溶液质量计算反应物质量","溶液参与反应时，先用溶液质量乘溶质质量分数，得到实际投放的溶质质量。若溶质过量，还要扣除未反应部分，再按方程式的质量比求产物质量。",'stoich','溶液中参与的质量',1],
    ["chemistry.r835.013","置换反应与含单质的其他反应","判断置换反应要同时检查两边的组成。一种单质和一种化合物生成另一种单质和另一种化合物才符合。只看到氧气参加或金属生成，不能直接下结论。",'reactionBook','置换与对照',['铁和硫酸铜','一氧化碳与氧气','一氧化碳与氧化铜'],['Fe+CuSO₄','2CO+O₂','CO+CuO'],['FeSO₄+Cu','2CO₂','CO₂+Cu'],['单质与化合物各一种','产物只有一种','反应物都是化合物'],'前后组成须同时符合定义。'],
    ["chemistry.r835.014","复分解反应中的气体和沉淀","在常见水溶液反应中，碳酸盐与酸反应时先形成的碳酸可分解为水和二氧化碳。可溶性碳酸盐与含钙离子的溶液在合适浓度下可生成碳酸钙沉淀。",'reactionBook','复分解',['碳酸钠和盐酸','碳酸钠和氯化钙'],['Na₂CO₃+2HCl','Na₂CO₃+CaCl₂'],['2NaCl+H₂O+CO₂↑','2NaCl+CaCO₃↓'],['碳酸分解生成水和气体','生成难溶盐'],'分解解释了为何最终能列三种产物。']
  ],{massRatio,separation,utensil,gasDirection,capitalization,formula,charges,neutral,electrons,unknownFormula,stoich,combustion,reactionBook});


  const foam=()=>['甲为参照，乙为另一份硬度记录。点击两杯查看泡沫和浮渣，切换观察条件，判断是否可以比较相对硬度。数目仅作现象示意。',[C('乙记录',['泡沫多浮渣少','泡沫少浮渣多'],1),C('条件',['体积等条件相同','肥皂水量不同','观察时刻不同']),C('关注',['泡沫','浮渣'])],([i,j,k])=>[
    split('甲 · 参照','乙 · 待查')+repeat(2,h=>{const x=92+178*h,hard=h&&i;
      return cup(x,156,118,59,sky)+repeat(hard?4:13,l=>dot(x-43+16*(l%6),88-13*Math.floor(l/6),7,paper,k?slate:teal,1.4))+
      repeat(hard?10:2,l=>dot(x-44+l*10,102+l%2*4,3.7,k?clay:slate))+words(x,181,h?['条件相同','用量不同','时刻不同'][j]:'同一参照',158) }),
    '乙'+(i?'泡沫少、浮渣多。':'泡沫多、浮渣少。')+'正看'+(k?'浮渣。':'泡沫。')+['条件相同，'+(i?'乙可能较硬。':'没有明显相对差异。'),'用量不同，不能单独比较。','观察时刻不同，请核查。'][j]]];
  const cloudPeak=()=>['对照教材中仅有二氧化碳和石灰水的有序记录。横轴为记录序号，白点代表沉淀相对多少，曲线只示意趋势。',[R('记录',0,10,4,'号'),C('显示',['观察杯','趋势图'])],([n,k])=>{
    const level=i=>Math.min(i,10-i),v=level(n);
    return [head('石灰水 · 示意第 '+n+' 条')+(k?frame(41,49,280,93,10,5)+repeat(10,i=>line(41+28*i,142-18*level(i),69+28*i,142-18*level(i+1),teal,3))+pin(41+n*28,142-18*v):
      cup(180,145,185,81,sea)+repeat(v*9,i=>dot(106+18*(i%9),74+14*Math.floor(i/9),4,paper)))+track(0,n,10),
      '第 '+n+' 条，'+(k?'图中浑浊相对值 '+v+'。':'白点表示碳酸钙。')+(n===0?'先看初始状态。':n<=5?'沉淀增加。':'过量二氧化碳使沉淀向易溶物转变，浑浊减弱。')];
  }];
  const acidCurve=()=>['比较25 ℃下等浓度的强酸和强碱中和示意曲线。拖动加入量相对恰好反应所需量的百分比，查看前后两端和中性点。纵轴为模型 pH，不表示实测。',[C('变化',['盐酸中加碱','碱中加盐酸']),R('相对量',0,200,85,'%',5)],([k,n])=>{
    const value=x=>{const d=.1*(x-100)/(100+x)*(k?-1:1);return x===100?7:d>0?14+Math.log10(d):-Math.log10(-d)},y=x=>153-8*value(x);
    return [head('pH ≈ '+fmt(value(n))+' · '+acid(value(n)))+frame(42,41,280,112,4,2)+repeat(3,i=>words(21,46+56*i,14-7*i,34))+
      path('M'+ids(201).map(i=>(42+i*1.4)+' '+y(i)).join('L'),'none',plum,2)+line(182,41,182,153,teal,1,'3 2')+pin(42+1.4*n,y(n))+track(1,n,200,42,179,280),
      (k?'起点呈碱性。':'起点呈酸性。')+'相对量 '+n+'%，'+(n===100?'恰好中和。':value(n)>7?'碱过量。':'酸过量。')+'仅适用这组强酸强碱示意。'];
  }];
  const saturation=()=>['温度一定，100 g 水分别最多溶解甲 10 g、乙 40 g。拖动两者投入质量。比较上限和质量分数，剩余固体不能算入溶液。',[R('甲总量',1,50,12,'g'),R('乙总量',1,50,25,'g'),C('记录',['饱和情况','质量分数'])],([a,b,k])=>{
    const x=Math.min(10,a),y=Math.min(40,b);
    return [split('甲 · 上限10 g','乙 · 上限40 g')+repeat(2,i=>{const n=i?b:a,m=i?y:x,t=i?40:10,z=90+i*178;
      return cup(z,147,116,73,i?sea:sky)+grains(z,146,n-m)+tag(z,51,'溶入 '+m+' g',124)+tag(z,174,k?fmt(100*m/(100+m))+'%':m===t?'饱和':'未饱和',145,m===t?mint:paper)}),
      '投入 '+a+'、'+b+' g，剩余 '+(a-x)+'、'+(b-y)+' g。'+(k?'质量分数以各自溶液总质量作分母。':'饱和分别按各自上限判定，不能直接比较浓稀。')];
  }];
  const satMethods=()=>['示例溶解度为每100 g水可溶40 g溶质。初有100 g水、20 g溶质。切换补入溶质或蒸发水，寻找恰好达到上限的那一步。',[C('路径',['补溶质','蒸发水']),R('变化量',0,70,20,'g',5)],([k,n])=>{
    const w=k?100-n:100,s=k?20:20+n,c=.4*w,t=Math.min(c,s);
    return [head('上限 '+fmt(c)+' g')+repeat(2,i=>tag(60,70+54*i,i?'可溶上限':'溶质总量',110)+rect(126,58+54*i,2.2*(i?c:s),23,i?blue:clay,3))+
      line(126+2.2*c,42,126+2.2*c,152,ink,2,'4 4')+track(1,n,70),
      (k?'蒸发水 ':'补入溶质 ')+n+' g。水 '+w+' g，溶入 '+fmt(t)+' g，剩余固体 '+fmt(s-t)+' g。'+(s===c?'恰好饱和。':s>c?'已饱和且有固体剩余。':'还未饱和。')];
  }];
  const metalLinks=()=>['虚拟金属记录中，箭头从能置换的一方指向被置换的一方。比较链状记录与共同参照，再尝试去掉一项记录。',[C('第二条',['乙置换丙','甲置换丙','丙置换乙']),C('第一条',['甲置换乙','记录缺页'])],([k,j])=>{
    const p=[[59,131],[178,65],[302,131]];
    return [head('置换记录 · 比较甲和丙')+(!j?arrow(80,114,157,76,teal,3):'')+
      (k===2?arrow(277,119,201,75,blue,3):k===1?arrow(83,131,276,131,blue,3):arrow(202,76,277,119,blue,3))+
      repeat(3,i=>dot(...p[i],23,[teal,clay,blue][i])+words(p[i][0],p[i][1]+5,['甲','乙','丙'][i],35,paper))+words(180,182,j?'第一条缺失':'已取两条',277),
      (j?'第一条未取。':'甲能置换乙。')+['乙能置换丙。','甲能置换丙。','丙能置换乙。'][k]+(k===1?'甲排在丙之前。':k===0&&!j?'合并两条记录，甲在乙之前，乙又在丙之前。':'无法比较甲与丙。')];
  }];
  const soilRange=()=>['比较已有的土壤 pH 数据。两种作物的示例适宜区间不同，点击其中之一检查记录是否落入区间。仅作读图，不推算施用量。',[R('原记录',4,5.5,4.5,'',.5),R('后记录',4,9,6.5,'',.5),C('作物',['甲 5.5 至 6.5','乙 6.5 至 7.5'])],([a,b,k])=>{
    const x=n=>36+57*(n-4),l=k+5.5;
    return [head('酸性土壤 · 记录 pH')+rect(x(l),49,57,94,mint,4)+repeat(2,i=>line(36,74+i*46,321,74+i*46,slate,1)+
      pin(x(i?b:a),74+i*46,i?teal:clay)+words(x(i?b:a),60+i*46,i?b:a,46))+repeat(6,i=>words(36+57*i,155,4+i,37))+track(1,b-4,5,36,181,285),
      'pH 由 '+a+' 到 '+b+'，'+(b>a?'上升。':b===a?'无变化。':'下降。')+'作物'+label(k)+'给定区间 '+l+' 至 '+(l+1)+'，后记录'+(b>=l&&b<=l+1?'在区间内。':'在区间外。')];
  }];
  register([
    ["chemistry.r835.015","用肥皂水比较水的硬度","在水样体积、肥皂水用量、振荡和观察条件一致时，较硬的水通常浮渣较多、泡沫较少。溶解的钙、镁离子能与肥皂中的某些成分生成难溶物。",'foam','硬度'],
    ["chemistry.r835.016","食盐与纯碱的鉴别","只在氯化钠和碳酸钠两个候选中，白色、能溶于水都是共同性质。碳酸钠水溶液呈碱性，与酸反应产生二氧化碳，氯化钠溶液没有这组表现。",'filter','食盐与纯碱',['食盐','纯碱','已知碱性样品'],'候选仅前两种',[0,1],'出现碱性证据',[1,2],0],
    ["chemistry.r835.017","二氧化碳的检验与验满","检验关注气体种类。限定候选并排除干扰后，适量气体使澄清石灰水变浑浊可支持二氧化碳的判断。验满关注收集进度，要看气体是否已到达容器出口附近。",'archive','气体记录','限定候选','石灰水浑浊','取样位置','出口已有气体','单凭熄灭定种类'],
    ["chemistry.r835.018","二氧化碳过量与石灰水的浑浊变化","适量二氧化碳与石灰水中的氢氧化钙反应，生成白色碳酸钙沉淀。继续与过量二氧化碳和水反应，碳酸钙可转化为易溶的碳酸氢钙，浑浊程度随之降低。",'cloudPeak','沉淀'],
    ["chemistry.r835.019","石灰石到石灰浆的物质转化","石灰石的主要成分碳酸钙受强热可分解为氧化钙和二氧化碳。氧化钙与水反应生成氢氧化钙。石灰浆中的氢氧化钙吸收空气中的二氧化碳，可重新生成碳酸钙。",'reactionBook','石灰循环',['石灰石','生石灰','石灰浆'],['CaCO₃','CaO和水','Ca(OH)₂和CO₂'],['CaO和CO₂','Ca(OH)₂','CaCO₃和水'],['分解','生成熟石灰','重新生成碳酸钙'],'含钙成分变化能解释逐渐变硬。'],
    ["chemistry.r835.020","小苏打受热分解与膨松作用","碳酸氢钠受热能分解，生成碳酸钠、水和二氧化碳。生成的气体可在面团中形成孔隙。碳酸钠在普通烘焙条件下没有相同的受热分解表现。",'reactionBook','膨松与产物',['小苏打','纯碱'],['NaHCO₃','Na₂CO₃'],['碳酸钠、水和二氧化碳','无相同受热分解表现'],['气体可形成孔隙','不能据此推断同样膨松'],'课堂记录只比较题给条件。'],
    ["chemistry.r835.021","盐酸与氢氧化钠的中和曲线","25℃时，把氢氧化钠溶液逐渐加入盐酸，溶液的pH由小于7逐渐增大，恰好完全反应时约为7，碱过量后大于7。反向加入时曲线变化方向相反。",'acidCurve','中和趋势'],
    ["chemistry.r835.022","酸碱中和与酸和碳酸盐的反应","酸与碱反应生成盐和水称为中和反应。碳酸钠溶液虽呈碱性，碳酸钠本身属于盐。盐酸与碳酸钠反应生成盐、水和二氧化碳，按初中分类属于酸与盐的反应。",'reactionBook','酸参与的反应',['氢氧化钠','碳酸钠'],['盐酸和碱','盐酸和盐'],['氯化钠和水','氯化钠、水和二氧化碳'],['酸碱中和','酸和碳酸盐反应'],'不能仅凭酸性减弱判断反应类别。'],
    ["chemistry.r835.023","溶解性表与常见沉淀的判断","按阳离子和阴离子找到溶解性表的交点。普通浓度的水溶液中，Ag⁺ 与 Cl⁻ 可形成白色 AgCl 沉淀，Ba²⁺ 与 SO₄²⁻ 可形成白色 BaSO₄ 沉淀。相同颜色不足以确定沉淀种类。",'table','溶解性表摘录',['Ag⁺','Ba²⁺'],['Cl⁻','SO₄²⁻'],[['难溶AgCl','微溶Ag₂SO₄'],['可溶BaCl₂','难溶BaSO₄']],0,0,'白色不等于同一物质，另核对离子来源。'],
    ["chemistry.r835.024","饱和溶液与浓溶液的区别","饱和描述溶质是否已经达到指定条件下的溶解上限。浓稀描述溶液中溶质所占的比例。不同物质的溶解度差别很大，饱和溶液的质量分数可能比另一种不饱和溶液还低。",'saturation','饱和'],
    ["chemistry.r835.025","让不饱和溶液达到饱和","温度不变且溶质不挥发时，加入溶质或蒸发部分溶剂都可能使不饱和溶液达到饱和。若改变温度，需要先看该溶质的溶解度随温度怎样变化。",'satMethods','达到上限'],
    ["chemistry.r835.026","金属活动性排序中的间接比较","在常见且无干扰的金属与盐溶液反应中，能置换出其他金属的单质排在被置换金属之前。若两种金属都能置换出同一种金属，仅凭这两条记录无法比较它们彼此的活动性。",'metalLinks','活动性'],
    ["chemistry.r835.027","铁锈蚀条件的成对对照","检验铁锈蚀与水或氧气的关系，要让两组中另一个必要条件都具备，其余条件也相同。若水和氧气同时变化，无法单独判断其中一项的作用。",'corrosion',1],
    ["chemistry.r835.028","热塑性塑料与热固性塑料","热塑性塑料在适当温度范围内可反复受热软化、冷却变硬。热固性塑料固化后通常不能再靠加热重新软化成型。辨别时要看固化后的再次受热记录。",'reactionBook','材料记录',['热塑性','热固性'],['原来是固体','已经固化'],['适温可再软化','通常不能再软化'],['可再成型','不宜同法重塑'],'依据再次受热记录判断。'],
    ["chemistry.r835.029","氯化氢、盐酸与溶质质量","氯化氢的化学式是 HCl。盐酸是氯化氢的水溶液，其中的溶质按 HCl 计。读盐酸标签时，要区分整份溶液的质量和其中氯化氢的质量。",'share','盐酸','HCl',100,15],
    ["chemistry.r841.001","常用化肥供应的养分","按供应的主要养分区分氮肥、磷肥和钾肥。氮有助于茎叶生长，磷有助于根系发育，钾有助于茎秆健壮。营养元素的种类和化合物的种类要分开数。",'reactionBook','化肥中的养分',['尿素','磷酸二氢钙','氯化钾'],['CO(NH₂)₂','Ca(H₂PO₄)₂','KCl'],['主要供氮','主要供磷','主要供钾'],['茎叶生长','根系发育','茎秆健壮'],'只辨认养分，不据此决定实际用量。'],
    ["chemistry.r841.002","酒精作燃料时的碳去向","酒精的主要成分乙醇可用作燃料。乙醇分子中含有碳、氢、氧，完全燃烧会生成二氧化碳和水。原料来自植物也不代表燃烧时没有二氧化碳排放。",'formula','燃料和产物',[['乙醇 C₂H₅OH',{C:2,H:6,O:1}],['CO₂',{C:1,O:2}],['水 H₂O',{H:2,O:1}]]],
    ["chemistry.r843.001","熟石灰与酸性土壤的改良","熟石灰的主要成分是氢氧化钙。它呈碱性，能中和土壤中的酸性物质，使偏酸土壤的pH升高。是否适宜还要对照作物所需的pH范围。",'soilRange','土壤'],
    ["chemistry.r843.002","氢氧化钠吸水与变质的区别","固体氢氧化钠吸收空气中的水分会潮解，还能和二氧化碳反应生成碳酸钠和水。两种过程都可能使样品增重，只有增重记录不能确认生成了碳酸钠。",'archive','样品变重','称量记录','质量增加','成分记录','确有碳酸钠','只凭质量判变质']
  ],{foam,filter,archive,cloudPeak,reactionBook,acidCurve,table,saturation,satMethods,metalLinks,corrosion,share,formula,soilRange});

  const leafShape=(x,y,a=0,r=1,c=leaf)=>place(x,y,path('M0 0Q-25 -15 0 -45Q25 -15 0 0Z',c,forest,1.3)+line(0,0,0,-39,forest,1.4)+repeat(3,j=>path('M-7 '+(-11-j*7)+'l7 5 7-5','none',forest,1)),r,a);
  const flowerArt=(x,y,c=peach,s=1)=>place(x,y,repeat(6,j=>place(0,0,oval(0,-16,10,15,c,clay,1.2),1,j*60))+repeat(6,j=>dot(10*sin(60*j),10*cos(60*j),3,ochre))+dot(0,0,6,forest),s);
  const pathBio=(name,names,roles,q=0)=>['沿'+name+'逐站观察。点击节点或拖动进度，辨认进入和离开的次序。切换功能层，核对对应作用。',[R('位置',1,names.length,q+1,'站'),C('图层',['结构','功能'])],([n,k])=>{
    const X=i=>42+i*276/(names.length-1),Y=i=>i%2?116:68;
    return [head(name)+repeat(names.length,i=>(i?arrow(X(i-1),Y(i-1),X(i),Y(i),i<n?teal:fog,3):'')+tap(0,i+1,tag(X(i),Y(i),names[i],78,i===n-1?ocean:paper,i===n-1?paper:ink)))+
      words(180,153,k?roles[n-1]:'第 '+n+' / '+names.length+' 站',300)+track(0,n-1,names.length-1,42,179,276),
      (k?'功能':'结构')+' · '+names[n-1]+' · '+roles[n-1]+'。'+(n<names.length?'下一站为'+names[n]+'。':'到达本图终点。')];
  }];
  const symmetry=()=>['只比较体型与对称性。旋转切面，观察多个方向是否能分成镜像两半。仅以典型水螅和涡虫为例。',[C('对象',['水螅俯视','涡虫背面']),R('切面方向',0,150,30,'°',30)],([k,a])=>[
    board()+(k?path('M180 161Q143 113 150 60L132 36Q172 16 228 36L210 60Q217 113 180 161Z',mint,forest,2)+repeat(2,j=>dot(166+28*j,44,5,ink)):
      dot(180,90,33,sky,blue,2)+repeat(6,j=>place(180,90,path('M0 -31Q-13 -50 0 -68Q13 -50 0 -31Z',mint,teal,2),1,60*j))+dot(180,90,9,blue))+
      place(180,90,line(0,-76,0,76,rose,3,'4 4'),1,a)+track(1,a,150),
    '切面 '+a+'°，'+(k?(a===0?'沿左右对称轴。':'不能平分成左右对应的两半。'):'这一简图可沿多个经过中心的方向对称。')]];
  const phylo=(a,b,c,focus=0,turn=0)=>['旋转各处分叉，再选两条末端支系。沿高亮线回溯到第一个共同节点。叶片均为末端类群，横向长度没有年代标尺。',[C('比较',[a+' 与 '+b,a+' 与 '+c,b+' 与 '+c],focus),C('外层分叉',['原状','翻转'],turn),C('内层分叉',['原状','翻转'])],([p,t,k])=>{
    const names=[a,b,c],pairs=[[0,1],[0,2],[1,2]],seen=pairs[p],close=p===0,Y=i=>i===2?(t?49:163):(t?103:49)+48*(i^k),
      y=(Y(0)+Y(1))/2,w=(y+Y(2))/2;
    return [head('演化分支 · 由左向右')+line(18,w,59,w,slate,3)+path('M59 '+Y(2)+'V'+y+'H157','none',close?slate:teal,3)+line(157,Y(0),157,Y(1),teal,3)+
      repeat(3,i=>line(i===2?59:157,Y(i),231,Y(i),seen.includes(i)?teal:fog,4)+tag(287,Y(i),names[i],109,seen.includes(i)?mint:paper))+
      pin(59,w,close?slate:rose)+pin(157,y,close?rose:slate)+words(54,w+25,'甲',40)+words(127,y+23,'乙',40)+words(181,190,'红点为所选支系的最近共同节点',319,slate,13),
      names[seen[0]]+' 与 '+names[seen[1]]+' 最近的共同节点为'+(close?'乙，较晚分开。':'甲，较早分开。')+'外分支'+(t?'翻转':'原状')+'，内分支'+(k?'翻转':'原状')+'。旋转不改变亲缘关系。'];
  }];
  const exchangeWall=(name,titles,dots,q)=>['切换纵向流动和跨壁交换，拖动进度。蓝箭头沿区域延伸，橙箭头跨越边界。用不同图例指认模型借用的功能。',[C('观察',['沿通道','穿过边界'],q),R('进度',0,10,5,'格')],([k,n])=>{
    const x=66+19*n,y=78+5*n;
    return [head(name)+rect(23,49,314,53,wash,5)+rect(23,107,314,58,peach,5)+line(23,104,337,104,slate,3,'7 3')+
      words(85,76,titles[0],108)+words(283,156,titles[1],106)+
      arrow(42,133,313,133,blue,k?1:4)+arrow(174,58,174,130,orange,k?4:1)+
      (k?dot(174,y,8,orange,earth):oval(x,133,12,7,blue,ocean))+
      track(1,n,10,36,184,288),
      (k?dots[1]+(n<5?'还在上方。':n===5?'来到边界。':'已示意跨过边界。'):dots[0]+'沿通道移动。')+'第 '+n+' 格，模型没有给出流量或真实尺寸。'];
  }];
  const growth=(name,q)=>['对照'+name+'的阶段照片示意。拖动时间标签并改变种子原始朝向或光照方向，注意根和茎的不同响应。仅供解释已有记录。',[C('阶段',['种子','根先伸出','幼芽伸长','展开幼叶'],q),C('光来自',['上方','左侧','右侧'],1),C('初态',['朝向一','朝向二'])],([k,i,j])=>{
    const x=145+(i===1?-1:i===2?1:0)*Math.max(0,k-1)*25,y=121-k*21;
    return [head(name)+rect(22,119,316,68,sand,6)+sun([251,47,313][i],56,.7)+place(145,125,oval(0,0,15,10,clay,earth,2),1,j?60:-20)+
      (k?path('M145 129Q'+(j?123:159)+' 137 142 '+(138+12*k),'none',earth,4):'')+(k>=2?path('M145 121 Q145 95 '+x+' '+y,'none',forest,5):'')+
      (k===3?leafShape(x,y+10,-65,.87)+leafShape(x,y+10,57,.82):'')+
      repeat(4,l=>tap(0,l,tag(252,62+33*l,['种子','根','幼芽','叶'][l],64,k===l?mint:paper))),
      '阶段 '+(k+1)+'，朝向 '+(j+1)+'，光来自'+['上方','左侧','右侧'][i]+'。'+['起点只登记朝向。','先伸出的胚根逐渐向下。','茎的生长方向与来光一侧有关。','真叶展开，比较同一时间的受光条件。'][k]];
  }];
  const anatomy=(q)=>['简化铰接模型。骨本身长度不变，拖动前臂位置，比较跨关节的两条作用线。这里只画屈伸肌两种作用的趋势。',[R('屈曲角',0,125,q,'°',5),C('关注',['屈曲侧','伸展侧','肘关节'])],([a,k])=>{
    const x=160+101*cos(a),y=126-101*sin(a);
    return [head('屈肘 · 铰链模型')+line(37,126,160,126,sand,15)+line(160,126,x,y,sand,15)+line(56,106,160+34*cos(a),126-34*sin(a),k===0?rose:clay,k===0?7:3)+path('M56 144Q163 153 '+(160+23*cos(a))+' '+(126-23*sin(a)),'none',k===1?blue:slate,k===1?7:3)+dot(160,126,12,paper,k===2?rose:slate,3)+track(0,a,125),
      '屈曲 '+a+'°，前臂相对伸直方向转过 '+a+'°。'+['屈肘时主要屈肌收缩。','主动伸肘时主要伸肌收缩。','两根杆围绕关节转动。'][k]];
  }];
  const vent=q=>['瓶内气球模型。改变底部弹性膜的位置并比较密封和漏气两种条件，观察气流与气球体积的对应。忽略实际胸廓的其他运动。',[R('底膜向下位移',-4,4,q,'格'),C('容器',['密封','漏气'])],([n,k])=>{
    const a=k?0:n;
    return [board()+path('M108 137V57Q108 41 124 41H236Q252 41 252 57V137','none',slate,3)+path('M108 137Q180 '+(137+10*n)+' 252 137','none',rose,4)+path('M180 18V52M180 52L147 72M180 52L213 72','none',slate,6)+repeat(2,i=>oval(i?213:147,91,19+a*2,26+a*2,peach,clay,2))+vector(79,54-4*a,0,8*a,blue)+track(0,n+4,8),
      '底膜位移 '+n+' 格。'+(k?'空气可从缺口通过，示意中气球无明显变化。':a>0?'由原位向下拉，容积增大，气体进入。':a<0?'由原位向上推，气体排出。':'回到原位。')];
  }];
  const folds=()=>['同一空间内放入平带或等宽折带。每个斜段按直角三角形核算，厚度忽略。折带长度可代表接触面积的相对变化。',[R('褶数',1,8,4,'个'),R('褶高',0,6,3,'格')],([n,h])=>{
    const v=2*n*Math.hypot(12/n,h);
    return [head('固定宽度 · 底长 24 格')+line(36,58,324,58,slate,5)+repeat(n,i=>path('M'+(36+288*i/n)+' 150l'+(144/n)+' '+(-h*12)+'l'+(144/n)+' '+(h*12),'none',teal,3))+track(0,n-1,7),
      '褶数 '+n+'，褶高 '+h+'，折带长约 '+round(v,2)+' 格，展开面积约为平带的 '+round(v/24,2)+' 倍。增加表面有助于吸收。'];
  }];
  const photosynth=(q)=>['在叶片示意图上切换两项生命活动，核对气体流向。读数代表相同时间窗口内的相对单位，简化认为每单位碳固定量与对应气体交换量一一配对。',[R('光合固定',0,20,12,'份'),R('呼吸释放',0,15,5,'份'),C('记录',['二氧化碳','氧气'],q)],([p,r,k])=>{
    const a=k?r:p,b=k?p:r;
    return [head((k?'氧气':'二氧化碳')+'交换 · 叶片')+leafShape(180,155,0,2.5)+vector(39,77,a*5,0,blue,4)+vector(224,119,b*5,0,orange,4)+words(92,113,'进入 '+a,119)+words(277,88,'离开 '+b,110)+track(0,p,20),
      (k?'氧气':'二氧化碳')+'净流入 '+(a-b)+' 份。有机物净积累示意值 '+(p-r)+' 份，负值表示消耗超过形成。'];
  }];

  // These records illustrate relationships only. Values are classroom data,
  // not reference ranges, diagnoses, diet plans or experimental protocols.
  const foodChain=(name,targets,goal)=>['点选两种生物，先按题给简化关系判断谁取食谁，再试反向箭头。当前资料只给出这条链，不能推测全部食物网。',[C('起点',targets),C('终点',targets,1),C('箭头',['从起点指向终点','反向'])],([a,b,k])=>{
    const i=k?b:a,j=k?a:b,X=n=>57+123*n;
    return [head(name)+repeat(3,n=>tap(0,n,dot(X(n),101,27,[mint,peach,sky][n],n===a?teal:slate,n===a?3:1)+
      (n?oval(X(n),101,17,10,n===1?clay:slate)+dot(X(n)+9,97,2,paper):leafShape(X(n),116,0,.72))+tag(X(n),153,targets[n],111,n===b?sky:paper)))+
      (a===b?'':arrow(X(i),64,X(j),64,j===i+1?teal:rose,3))+words(180,187,goal,325),
      (k?'反向。':'正向。')+targets[i]+' → '+targets[j]+'。'+(j===i+1?'按取食关系，物质和能量可这样传递。':'这组简化资料不支持该直接箭头。')];
  }];
  const waterLoss=(name,bag)=>['对照示意记录。模型中只计叶片散失和土面蒸发，切换土面遮盖或无叶对照，观察能归因的部分。图中数值均为假设。',[C('土面',['露出','完全隔开'],bag),C('枝条',['带叶','去叶对照']),R('示意叶片散失',1,6,3,'份')],([a,b,n])=>{
    const q=(a?0:2)+(b?0:n);
    return [head(name)+path('M53 132H181L166 184H68Z',clay)+line(117,134,117,63,forest,5)+
      (b?'':leafShape(117,95,60,1.4)+leafShape(117,117,-62,1.55)+repeat(n,h=>dot(42+27*h,50,5,sea)))+
      (a?rect(48,127,137,8,slate,2):arrow(63,133,63,96,blue)+arrow(171,133,171,100,blue))+
      tag(276,71,'叶片 '+(b?0:n),132,mint)+tag(276,112,'土面 '+(a?0:2),132,sky)+tag(276,153,'合计 '+q,132,ivory),
      '原叶片项 '+n+' 份，'+(b?'无叶时该项不计。':'保留。')+(a?'已隔开土面。':'土面也贡献2份。')+'本次共 '+q+' 份，不能从水珠直接判断所有来源。'];
  }];
  const intervalUnits=()=>['虚构血液细胞计数题只核对数量级。示例题设区间为每微升4000至8000个，含端点。1 L = 10⁶ μL。仅练习换算，不作健康判断。',[R('每微升',2000,10000,4000,'个',500),C('单位',['每微升','每升'])],([n,k])=>{
    const label=n=>k?n/1000+' ×10⁹':n;
    return [head(k?'每升 · 个':'每微升 · 个')+rect(104,74,152,43,mint,5)+line(28,95,332,95,slate,2)+pin(28+(n-2000)*.038,95,clay)+
      words(104,138,label(4000),103)+words(256,138,label(8000),103)+tag(181,55,label(n),162)+track(0,n-2000,8000),
      (k?'每升 '+n/1000+' × 10⁹ 个。':'每微升 '+n+' 个。')+(n<4000?'低于':n>8000?'高于':'落在')+'题设区间。只读区间，无法据此推断原因。'];
  }];
  const conditioned=()=>['比较学习前、建立联系和反应减弱后的旧记录。两条线分别是看到信号和看到食物时的反应示意，不代表实际动物数据。',[C('记录',['学习前','已建立','信号反应减弱']),C('线索',['信号','食物'])],([n,k])=>{
    const x=i=>57+i*122,y=(i,j)=>148-18*(j?5:[0,4,1][i]);
    return [head('反射变化 · 相对示意')+repeat(2,j=>repeat(2,i=>line(x(i),y(i,j),x(i+1),y(i+1,j),j?teal:clay,j===k?4:2)))+
      repeat(3,i=>tap(0,i,pin(x(i),y(i,k),i===n?rose:slate)+words(x(i),178,['前','建立','减弱'][i],94)))+
      tag(180,124,k?'食物':'信号',110,k?mint:peach),
      ['原本无关。','信号也能引起反应。','单独信号引起的反应已减弱。'][n]+(k?'对食物的先天反应仍可保留。':'只追踪信号不能代表全部反应。')];
  }];
  const fishView=()=>['观察窗里总有八条鱼。把遮蔽物左右推移，再叠加完整观察图。比较看见的数目和总数，避免只从可见数判断生境质量。',[R('遮住几列',0,4,2,'列'),C('查看',['观察窗','完整示意'])],([n,k])=>[
    head('鱼的活动空间',sky)+repeat(8,i=>place(52+i%4*85,80+50*Math.floor(i/4),path('M-17 0L-31 -12V12Z',clay)+oval(0,0,20,11,orange)+dot(11,-3,3,night)))+
    fade(k?.2:1,repeat(n,i=>rect(17+85*i,51,78,107,teal,9)+leafShape(50+85*i,146,0,1.4)))+tag(180,177,k?'这里共 8 条':'能看到 '+(8-2*n)+' 条',244),
    '遮挡 '+n+' 列，窗口能看到 '+(8-2*n)+' 条。'+(k?'完整图仍有八条。':'切换到完整图对照。')+'遮蔽影响观察，生境还需关注水中氧等。']];
  const peakPulse=()=>['示意一周期动脉压曲线。调整波峰和波谷的读数，切换只看最高点和看完整一周期。单位用格表示，非实际生理参考值。',[R('波峰',8,12,10,'格'),R('波谷',2,7,6,'格'),C('记录',['仅波峰','一周期'],1)],([m,n,k])=>{
    const y=u=>160-9*u;
    return [head('压力记录 · 一周期')+frame(29,42,297,117,6,4)+(k?path('M29 '+y(n)+'Q51 '+y(m)+' 90 '+y(m)+'T326 '+y(n),'none',teal,3)+pin(326,y(n),slate):'')+
      pin(90,y(m))+tag(201,180,k?'相差 '+(m-n)+' 格':'峰值 '+m+' 格',236),
      '示例峰 '+m+' 格、预设谷 '+n+' 格。'+(k?'最高与最低的差为 '+(m-n)+' 格，对应脉压。':'只保留峰值无法直接读出脉压。')];
  }];
  const portions=(name,k)=>['两种示例标签的每百克含量不同。调整实际份量，比较每百克的顺序与两份实际含量的顺序。数字只作标签练习。',[R('甲份量',20,200,50,'g',5),R('乙份量',20,200,120,'g',5),C('显示',['每百克','按份量'],1),C('元素',['钙','铁'],k)],([a,b,j,h])=>{
    const m=h?[3,2]:[120,80],v=m.map((z,i)=>z*(j?[a,b][i]/100:1));
    return [head(name+' · '+(h?'铁':'钙'))+repeat(2,i=>tag(58,72+i*61,(i?'乙 ':'甲 ')+(j?[a,b][i]:100)+' g',100)+rect(114,59+61*i,172*v[i]/Math.max(...v),26,i?blue:teal,3)+words(319,77+i*61,fmt(v[i]),60))+
      words(180,180,'标注含量单位 mg',298),
      (h?'铁是血红蛋白组成元素。':'钙是骨和牙齿的重要组成元素。')+'甲 '+a+' g、乙 '+b+' g。'+(j?'实际份量':'每百克')+'的含量 '+fmt(v[0])+' 与 '+fmt(v[1])+' mg，'+(abs(v[0]-v[1])<.0001?'一样。':v[0]>v[1]?'甲较多。':'乙较多。')];
  }];
  const algae=()=>['沿已有的因果链观察水面与水下。切换营养盐来源和存量藻体的处理，再拖到分解阶段。只看作用位置，未估算真实溶解氧。',[C('营养盐输入',['较多','减少']),C('已有藻体',['保留','部分清除']),C('阶段',['生长','死亡后分解'])],([a,b,k])=>{
    const n=10-4*a-3*b;
    return [head('流域 · 两种作用环节')+rect(16,87,328,102,sky,4)+rect(16,65,58,29,lime,5)+arrow(44,74,110,95,earth,a?2:6)+
      repeat(n,i=>oval(118+i%5*44,(k?137:91)+Math.floor(i/5)*18,15,7,k?clay:teal))+
      tag(219,60,a?'减少新流入':'仍有较多流入',224)+words(187,181,k?'分解会耗氧':'只看生长',228),
      (a?'截减输入影响源头。':'营养盐流入可能促进藻类生长。')+(b?'清除针对已有藻体。':'保留示意藻体。')+(k?'死亡后的分解消耗水中氧。':'生长和分解要分阶段。')];
  }];
  const netGain=(name,k)=>['以同一时段的相对份数计，只考虑列出的过程。'+(k?'分别计入白天制造、白天消耗和夜间消耗。':'原净吸收为5份。分别算目前净吸收和相对原来的增量。'),[R('光合',0,20,12,'份'),R(k?'白天呼吸':'呼吸',0,12,4,'份'),...(k?[R('夜间呼吸',0,8,3,'份')]:[C('比较',['当前净值','新增值'])])],([p,r,j])=>{
    const val=p-r-(k?j:j*5);
    return [head(name)+line(180,40,180,158,slate,2)+repeat(3,i=>{const n=[p,-r,k?-j:-5*j][i];return rect(180+Math.min(0,n*6),49+i*36,abs(n*6),23,i?clay:teal,2)+words(i?251:77,66+i*36,[p,-r,n][i],70)})+
      tag(182,175,(k?'全天净积累':j?'新增':'目前净吸收')+' '+val+' 份',249,mint),
      p+' − '+r+(k?' − '+j:j?' − 5':'')+' = '+val+' 份。'+(k?'晚上仍消耗有机物。':j?'这里又减去了原净吸收。':'还不是新增值。')];
  }];
  const germRatio=(name,mode)=>['示意十粒种子的既有记录。绿色代表胚根突破种皮，黄色表示只吸水膨胀。切换计数口径。没有萌发的种子不能一概判为失去活力。',[R('胚根突破',0,10,6,'粒'),R('仅膨胀',0,10,3,'粒'),C('计数',['萌发','包括仅膨胀'],mode)],([a,b,k])=>{
    const ok=a+b<=10;
    return [head(name)+repeat(10,i=>{const x=54+i%5*63,y=72+56*Math.floor(i/5);return oval(x,y,i<a+b?24:15,i<a+b?15:11,!ok?fog:i<a?leaf:i<a+b?sand:earth)+
      (ok&&i<a?path('M'+(x+11)+' '+(y+6)+'q16 4 11 19','none',teal,4):'')})+
      tag(180,179,ok?(k?'两类合计 ':'萌发率 ')+(a+k*b)*10+'%':'记录超过总数',240),
      '胚根突破 '+a+' 粒、仅膨胀 '+b+' 粒。'+(!ok?'分类数超过10，先核数字。':k?'含仅膨胀者不等于发芽率。':'按胚根突破判据为 '+10*a+'%。跨批比较还应保持条件、期限一致。')];
  }];
  const pollenTube=(name,q)=>['拖到花粉落在柱头、花粉管伸长、到达胚珠和完成受精四个示意时点。比较只看花粉与查看内部过程。图不按真实尺寸。',[R('记录',1,4,q,'步'),C('观察',['花粉位置','内部剖面'],1)],([n,k])=>[
    head(name)+oval(91,138,56,45,mint,forest,2)+rect(80,68,22,51,leaf,4)+oval(91,68,39,9,teal)+dot(91,56,8,gold,earth)+
      (k?oval(107,146,23,20,ivory,forest)+line(91,64,91,65+Math.min(n-1,2)*37,orange,5)+dot(105,143,8,n===4?plum:clay):'')+
      tag(248,76,['柱头落粉','花粉管伸长','到达胚珠','形成受精卵'][n-1],178,ivory)+track(0,n-1,3,169,145,154),
    '第 '+n+' 步。'+(!k?'柱头上有花粉不能直接证明完成受精。':['传粉已发生。','花粉管运送精子，减少对外界水膜的依赖。','到达和结合是两条记录。','精子与卵细胞结合。'][n-1])]];
  const seedStore=()=>['比较菜豆与玉米的剖面简图。点击存粮部位或胚的线索，切换物种，区分子叶数目与储存位置。',[C('对象',['菜豆','玉米']),C('重点',['主要储藏部位','子叶'])],([n,k])=>[
    head('种子 · 模式剖面')+oval(110,114,71,68,sand,earth,3)+(n?oval(110,107,60,56,k?ivory:gold,ochre)+oval(145,134,20,38,k?teal:leaf,forest):
      repeat(2,i=>oval(83+i*55,113,28,56,k?teal:gold,forest,2)))+
    line(144,146,163,129,forest,6)+tag(269,80,n?'一片子叶':'两片子叶',146,mint)+tag(269,132,k?'子叶属胚':n?'主要在胚乳':'主要在子叶',152),
    (n?'玉米。':'菜豆。')+(k?'高亮部分为子叶，属于胚。':n?'主要贮藏于胚乳。':'主要贮藏于两片子叶。')]];
  const metamorphosis=(name,q)=>['点击发育阶段或拖进度。切换形态和生活特点。轨迹只表示顺序，不能从阶段格数判断历时。',[C('对象',['家蚕','蝗虫','蛙'],q),R('节点',1,4,2,'格'),C('材料',['形态','特点'])],([k,n,v])=>{
    const i=k===1&&n>2?n-2:n-1,t=[['卵','幼虫','蛹','成虫'],['卵','若虫','成虫'],['卵','早期蝌蚪','变态阶段','成蛙']][k],z=[['起点','取食生长','蛹期','成虫阶段'],['起点','若虫可蜕皮','不经蛹期'],['起点','鳃呼吸与尾摆','长肢，尾退化','肺与皮肤']][k];
    return [head(name+' · '+['家蚕','蝗虫','蛙'][k])+repeat(t.length,j=>tap(1,k===1&&j===2?4:j+1,tag(180+(j-(t.length-1)/2)*87,70,t[j],83,i===j?mint:paper)))+
      tag(180,121,v?z[i]:t[i],252,ivory)+track(1,n-1,3),
      '图示第 '+n+' 格，'+(v?z[i]:t[i])+'。'+(k===1?'蝗虫只有三类阶段，中间两格同为若虫。':k===2?'蝌蚪并不是蛹。':'家蚕经历蛹期。')];
  }];
  register([
    ["biology.co2-plants","区分光合作用与呼吸作用","绿色植物通过光合作用利用光能合成有机物并释放氧气。有氧呼吸消耗氧气，分解有机物释放能量。光下两者可同时进行。",'photosynth',0],
    ["biology.food-chain","按取食关系画食物链","食物链的箭头从被吃的一方指向取食者，表示物质和能量的传递方向。多条食物链可相互交织，不能只看一条路径推断全网变化。",'foodChain','简化草地链',['草','蝗虫','蛙'],'蝗虫吃草，蛙吃蝗虫'],
    ["biology.transpiration-flux","区分植物蒸腾和土壤蒸发","根毛增大吸水面积，水和无机盐主要沿导管向上运输。水从气孔散失形成蒸腾拉力，筛管主要运输有机物。",'waterLoss','蒸腾与蒸发',0],
    ["biology.r835.001","血常规数据的单位换算与区间判断","比较检验单上的同一指标，先将示例值与参考区间换成相同单位。若参考区间包含端点，等于上限或下限的数值仍在区间内。单凭区间位置无法确定原因。",'intervalUnits','单位'],
    ["biology.r835.002","条件反射的建立与消退","学习可以使原本无关的信号引起反射。如果信号反复单独出现，原先学会的反应可能逐渐减弱。对信号的反应减弱时，对食物本身的先天反射仍可保留。",'conditioned','反射'],
    ["biology.r835.003","鱼的生境需求与观察偏差","鱼用鳃从水中获取氧气。有的鱼还需要躲藏空间。观察窗前可见的鱼数会受遮蔽物和人的活动影响，看到的数量少不一定表示鱼的总数少。",'fishView','生境'],
    ["biology.r835.004","动脉压曲线的峰值与谷值","同一心动周期内，动脉压曲线的最高值对应收缩压，最低值对应舒张压。两者之差称为脉压。只保留其中一个值，就无法还原这个周期的压力变化幅度。",'peakPulse','读取峰谷'],
    ["biology.r835.005","钙和铁的作用与标签含量","钙是骨和牙齿的重要组成元素，铁是血红蛋白的组成元素。比较两份食物提供的同一种元素的量，要同时看每百克含量和每份质量。",'portions','标签中的元素',0],
    ["biology.r835.006","营养盐来源与水体耗氧","流域中进入水体的氮、磷增多，可能使藻类过度生长。大量藻类死亡后的分解会消耗氧气。减少流入的营养盐与清除已有藻体，作用在这条因果链的不同环节。",'algae','营养盐'],
    ["biology.r835.007","光合固碳量与净增汇量","植物通过光合作用吸收二氧化碳、固定碳并释放氧气。在只计光合吸收和呼吸释放的模型中，二者的差是净吸收量。与原来相比增加的净吸收量才是这部分新增的碳汇。",'netGain','碳汇变化',0],
    ["biology.r835.008","发芽率与种子活力的判断","同一批种子在不同环境中的发芽率可能不同。未萌发的种子还可能处于休眠状态。要判断两批种子的发芽表现是否有差别，应在相同适宜条件下用同一判据和期限比较。",'germRatio','萌发率',0],
    ["biology.r835.009","辐射对称与两侧对称的检索","沿身体中轴有多个切面能把身体分成相似两半，称为辐射对称。只有一个切面能将身体分成左右相似两半，称为两侧对称。检索典型水螅和涡虫时，这一差别比二者共有的特征更有用。",'symmetry','对称'],
    ["biology.r835.012","花粉管与种子植物的陆地适应","蕨类的精子通常要借助水膜游向卵细胞。开花植物的花粉落到合适的柱头上后可萌发，花粉管将精子送到胚珠内。受精过程减少了对外界水膜的依赖。",'pollenTube','花粉管',2],
    ["biology.r835.013","菜豆和玉米储存养分的部位","菜豆种子主要在两片子叶中储存养分。玉米种子只有一片子叶，养分主要储存在胚乳中。子叶属于胚，胚乳是胚以外的结构。",'seedStore','储藏'],
    ["biology.r835.014","传粉与受精的先后关系","花粉从花药到达柱头叫传粉。花粉萌发后形成的花粉管可将精子送入胚珠，精子与卵细胞结合形成受精卵。看到柱头上有花粉，尚不能确定受精已经完成。",'pollenTube','传粉与受精',1],
    ["biology.r835.017","光合作用、呼吸作用与有机物净积累","同一时段内，若只考虑光合作用制造和呼吸作用消耗的有机物，二者之差就是净积累量。白天制造的有机物，还会在夜间被呼吸作用消耗一部分。",'netGain','全天有机物',1],
    ["biology.r835.018","蛹期与昆虫的两类变态发育","家蚕经过卵、幼虫、蛹、成虫四个阶段，属于完全变态。蝗虫经过卵、若虫、成虫三个阶段，属于不完全变态。两类昆虫在发育中都可能蜕皮。",'metamorphosis','变态发育',0],
    ["biology.r835.019","蝌蚪到成蛙的呼吸与运动","典型蝌蚪早期主要用鳃呼吸，靠尾摆动游泳。变态发育时四肢逐渐长出，尾逐渐退化。成蛙主要用肺呼吸，皮肤也能辅助呼吸。",'metamorphosis','蝌蚪与成蛙',2]
  ],{photosynth,foodChain,waterLoss,intervalUnits,conditioned,fishView,peakPulse,portions,algae,netGain,germRatio,symmetry,pollenTube,seedStore,metamorphosis});


  const oxygenPath=(name,q)=>['点两侧的通道，再拖动交换进度。圆点表示示例等量的气体份数，分别看氧和二氧化碳。图中只表示转移方向，不推算实际浓度。',[C('位置',['鱼鳃','肺泡','组织'],q),C('成分',['氧气','二氧化碳']),R('转移',0,4,2,'份')],([a,b,n])=>{
    const inward=!!b===(a===2),v=inward?8-n:4+n,local=['流经鳃的水','肺泡气体','组织'][a];
    return [head(name+' · '+(b?'二氧化碳':'氧气'))+repeat(2,i=>rect(12,42+i*80,336,63,i?peach:sky,9)+words(84,78+i*80,i?'血液':local,125)+
      repeat(i?12-v:v,j=>dot(162+(j%4)*46,61+i*80+Math.floor(j/4)*24,8,b?plum:teal)))+arrow(124,inward?85:140,124,inward?140:85,clay,4),
      local+(inward?'中的':'接收了来自血液的')+(b?'二氧化碳':'氧气')+(inward?'向血液转移。':'。')+'转移 '+n+' 份，血液侧由 '+(inward?4:8)+' 到 '+(12-v)+' 份。'];
  }];
  const bloodMarks=()=>['只识别红细胞表面两种示意标志。点选 A 和 B 是否存在，再切换到放大图。颜色与轮廓只供辨识，不作临床判断。',[C('A 标志',['无','有'],1),C('B 标志',['无','有']),C('查看',['整枚','放大边缘'])],([a,b,k])=>{
    const type=['O','A','B','AB'][a+2*b];
    return [head('表面标志 · '+type+' 型')+oval(111,111,72,57,'#cf616a',rose,2)+oval(111,111,42,28,rose)+repeat(8,i=>{
      const x=111+69*cos(i*45),y=111+55*sin(i*45);
      return i%2?b?rect(x-6,y-6,12,12,sky,1,blue):'':a?dot(x,y,7,gold,earth):''})+
      (k?dot(266,112,67,peach,earth,2)+line(209,112,322,112,rose,10)+(a?dot(241,100,15,gold,earth):'')+(b?rect(273,86,26,26,sky,1,blue):''):
      tag(268,84,a?'A 圆形':'未见 A',137,ivory)+tag(268,139,b?'B 方形':'未见 B',137,sky)),
      (k?'边缘放大。':'完整示意。')+'A '+(a?'有':'无')+'、B '+(b?'有':'无')+'，本模型为 '+type+' 型。未画的其他标志没有纳入判断。'];
  }];
  const bloodCycle=(name,q)=>['沿循环展开图拖动标记，节点顺序首尾相接。可更换追踪起点，切换血液含氧状态。图中把每处交换区合为一站，不代表实际距离或流速。',[C('起点',['右心房','右心室','肺静脉','左心室'],q),R('前行',0,12,3,'站'),C('图层',['路线','含氧变化'])],([a,n,k])=>{
    const ns=['右心房','右心室','肺动脉','肺毛细血管','肺静脉','左心房','左心室','主动脉','全身动脉','组织毛细血管','全身静脉','腔静脉'],start=[0,1,4,6][a],p=(start+n)%12,z=i=>[180-132*cos(i*30),114-58*sin(i*30)],high=i=>i>=3&&i<9;
    return [head(name)+repeat(12,i=>line(...z(i),...z((i+1)%12),k?high(i)?rose:blue:slate,3))+
      repeat(12,i=>tap(1,(i-start+12)%12,dot(...z(i),i===p?10:7,i===p?orange:i===start?plum:paper,ink,1)))+
      tag(180,99,ns[p],164,mint)+words(180,141,'再到 '+ns[(p+1)%12],181)+words(180,193,n===12?'回到起点':'已走 '+n+' 站',228),
      ns[start]+' 出发，经 '+n+' 站到 '+ns[p]+'。'+(k?p===3?'在肺部交换后氧增加。':p===9?'在组织处交换后氧减少。':high(p)?'此段含氧相对较多。':'此段含氧相对较少。':'下一站 '+ns[(p+1)%12]+'，以血流方向判断进出。')];
  }];
  const vessels=()=>['对比相近外径的血管横截面。调壁厚，再开关与心脏的流向线索。厚度为相对单位，不按含氧量给血管分类。',[R('乙壁厚',3,18,5,'格'),C('流向',['未记录','乙流回心脏','乙离开心脏'])],([n,k])=>[
    split('甲 · 厚12格','乙 · 厚'+n+'格')+repeat(2,i=>{const x=92+i*177;return dot(x,109,52,clay)+dot(x,109,52-(i?n:12),peach)+
      (k&&i?arrow(x+(k===1?23:-23),109,x+(k===1?-23:23),109,plum,4):'')+words(x,183,'内径 '+(104-2*(i?n:12)),141)}),
    '乙壁厚 '+n+'，同外径时内径 '+(104-2*n)+'。'+['需补相对心脏的流向信息。','流回心脏，按方向为静脉。','离开心脏，按方向为动脉。'][k]+'模型尺寸可以改变，不能单凭壁厚绝对归类。']];
  const lungArea=()=>['相同大小的肺泡单元各贡献1份交换表面。改变单元数和示意壁厚，对比交换面积和扩散距离。图只解释条件，不预测生理速率。',[R('单元',1,8,6,'个'),R('示意距离',1,6,2,'格'),C('气体',['氧','二氧化碳'])],([n,m,k])=>[
    head('肺泡 · 交换条件')+repeat(n,i=>{const x=36+39*i;return oval(x,70,18,24,sky,teal,2)+arrow(x,k?101+m*7:90,x,k?90:101+m*7,k?blue:clay,2)})+
    rect(16,101+7*m,328,20,peach,7,clay)+words(178,186,'下方为毛细血管侧',288),
    '总表面 '+n+' 份，距离 '+m+' 格。'+(k?'二氧化碳由血液向肺泡扩散。':'氧由肺泡向血液扩散。')+'其他条件相同，表面多、距离短有利于扩散。']];
  const kidneyWater=()=>['同一时段的简化水量账目。改变滤过量和重吸收量，检查剩余水量与守恒关系。份数是假设，不作生理判断。',[R('原尿中水',10,20,18,'份'),R('重吸收',8,20,16,'份')],([a,b])=>[
    head('原尿中水 '+a+' 份')+bar(30,52,300,Math.min(b,a),a,teal,sea,23)+arrow(104,81,104,111,teal,3)+arrow(259,81,259,111,blue,3)+
      tag(96,131,'回血 '+b,143,mint)+tag(261,131,a>=b?'排出 '+(a-b):'记录冲突',143,a>=b?sky:peach)+track(1,b-8,12),
    '原尿 '+a+' 份，重吸收 '+b+' 份。'+(a>=b?'随尿排出 '+(a-b)+' 份。比较两次结果还要核滤过量。':'重吸收超过滤过量，请检查两栏。')]];
  const eyeLens=(name,q)=>['选择眼的简化剖面或正视图。调节会聚位置、孔径和物距。孔径改变光束宽度，调焦改变交点。近物用发散光，远物用近似平行光。',[C('示意',['远物','近物','正视瞳孔'],q),R('会聚距离',80,170,130,'格',5),R('孔径',8,40,28,'格',2)],([i,f,a])=>{
    const x=139+f,y=110,w=a*abs(130-f)/f,near=i===1;
    return [head(name)+(i===2?dot(104,111,73,ice,slate)+dot(104,111,60,teal)+dot(104,111,a,night)+tag(270,89,'孔径 '+a,136)+tag(270,138,'焦距设置 '+f,156):
      oval(210,110,102,73,ice,slate,2)+line(269,60,269,160,clay,4)+oval(139,y,(near?12:4)+690/f,51,sea,teal)+
      repeat(2,h=>{const d=h?1:-1;return line(20,y+d*(near?0:a),139,y+d*a,orange,2)+line(139,y+d*a,324,y-d*a*(185-f)/f,orange,2)})+
      pin(x,y)+line(269,y-w,269,y+w,rose,6)+words(64,164,near?'近物':'远物',105)),
      '孔径设置 '+a+'，会聚距离 '+f+' 格。'+(i===2?'瞳孔随光增强通常缩小，进光减少。':(near?'看近需更强的会聚本领。':'远物近似平行。')+(f===130?'焦点在屏上。':'焦点偏'+(f<130?'前':'后')+'，光斑示意宽约 '+fmt(2*w)+' 格。'))];
  }];
  const elbowSeq=(name,q)=>['同一个终点图可以由不同动作到达。先定好前臂两次相对伸直位置的转角，再收起前一帧。用转角变化推断屈伸方向。',[R('前一帧',0,120,q?90:20,'°',5),R('后一帧',0,120,60,'°',5),C('比较',['仅末帧','两帧'],q)],([a,b,k])=>{
    const end=v=>[164+95*cos(v),144-95*sin(v)];
    return [head(name)+line(38,144,164,144,sand,16)+(k?line(164,144,...end(a),slate,6,'6 4'):'')+
      line(164,144,...end(b),orange,12)+dot(164,144,11,paper,ink)+
      line(54,120,164+42*cos(b),144-42*sin(b),k&&b>a?rose:slate,k&&b>a?8:3)+
      line(54,158,165,156,k&&b<a?blue:slate,k&&b<a?8:3)+tag(181,181,k?a+'° → '+b+'°':'末帧 '+b+'°',257),
      '预设 '+a+'° 到 '+b+'°。'+(!k?'只看末帧不能确定运动方向。':a===b?'两帧角度相等，不能由此判断中间过程。':b>a?'转角增大，屈肘，主动屈曲主要靠肱二头肌牵拉。':'转角减小，伸肘，主动伸展主要靠肱三头肌牵拉。')];
  }];
  const alleles=()=>['只考虑一对完全显隐性的基因。两亲本都表现显性，可以含一个隐性基因。改变两边组合，看四个等可能格中有没有隐性后代。',[C('亲本一',['AA','Aa'],1),C('亲本二',['AA','Aa']),C('标注',['组合','表现'])],([a,b,k])=>{
    const g=(n,i)=>n&&i?'a':'A';
    return [head('亲本 '+(a?'Aa':'AA')+' × '+(b?'Aa':'AA'))+repeat(2,i=>words(157+111*i,56,g(a,i),61)+words(72,98+56*i,g(b,i),43))+
      repeat(4,h=>{const j=h%2,i=Math.floor(h/2),r=[g(a,j),g(b,i)].sort().join('');
        return tag(157+111*j,93+56*i,k?r==='aa'?'隐性':'显性':r,102,r==='aa'?peach:mint)})+words(180,189,'每格 1/4',240),
      '亲本 '+(a?'Aa':'AA')+' 和 '+(b?'Aa':'AA')+'。'+(k?'看表现，':'看组合，')+(a&&b?'有1格 aa，少量后代仍可能都显性。':'没有 aa，隐性后代必须从两亲本各获得 a。')];
  }];
  const magnification=()=>['三类生物的假设浓度依次为1、3、6份每千克。调节末端样品质量，比较浓度和总含量。各营养级数值仅为示例，没有固定倍数。',[R('末端样品',1,10,2,'kg'),C('查看',['每千克浓度','样品总含量'])],([n,k])=>{
    const values=k?[10,15,6*n]:[1,3,6];
    return [head(k?'总含量 · 份':'浓度 · 份每千克')+repeat(3,i=>tag(61,69+i*48,['藻 10kg','小鱼 5kg','大鱼 '+n+'kg'][i],115)+rect(128,58+i*48,169*values[i]/Math.max(...values),22,[leaf,teal,blue][i],3)+words(321,74+i*48,values[i],47)),
      n+' kg 大鱼，'+(k?'样品含 '+6*n+' 份。':'每千克为6份。')+'比较生物放大要用同一单位下的浓度，避免直接比较样品总量。'];
  }];
  const placenta=()=>['两条血流分开画，虚线处为交换界面。沿脐带一侧追踪血流，再查看氧气与代谢废物的转移方向。',[C('观察',['氧和营养物质','代谢废物','脐带血流']),R('进度',0,10,5,'格')],([k,n])=>[
    head('胎盘 · 两侧分开流动')+rect(20,49,320,46,peach,6)+rect(20,105,320,46,sky,6)+line(29,100,329,100,slate,2,'3 4')+
    words(92,75,'母体一侧',124)+words(260,143,'胎儿一侧',125)+
    (k===2?arrow(41,117,307,117,blue,3)+dot(41+26*n,117,8,plum):arrow(174,k?134:67,174,k?67:134,teal,4)+dot(174,k?134-6.7*n:67+6.7*n,8,clay))+track(1,n,10),
    '第 '+n+' 格。'+['氧和营养物质可从母体向胎儿转移。','部分代谢废物由胎儿一侧转向母体。','脐带血管连接胎儿与胎盘。'][k]+'两侧血液正常情况下分开流动。']];
  const pollination=(name,p)=>['两朵同种植物的花，左边是花粉来源。点落点和传播媒介，再拖动花粉。观察分类依据是不是风或昆虫。',[C('落点',['左花','右花'],p),C('媒介',['风','昆虫']),R('进度',0,10,6,'格')],([k,j,n])=>{
    const x=66+(20+k*190)*n/10,y=109-48*sin(18*n);
    return [head(name)+repeat(2,h=>tap(0,h,line(86+190*h,119,86+190*h,166,forest,4)+flowerArt(86+190*h,111,h===k?peach:ivory,1.32)))+
      (j?oval(x,y-10,11,5,ochre):line(x-28,y,x-6,y,slate,2))+dot(x,y,6,gold,earth,2)+track(2,n,10),
      (j?'昆虫':'风')+'，到达进度 '+n*10+'%。'+(n===10?'已到达':'目标是')+(k?'另一朵同种花，属异花传粉。':'同一朵花，属自花传粉。')];
  }];
  const breathing=()=>['沿一次吸气和呼气拖动位置。切换到气压差，比较膈在较低位置时空气是否一定还在进入。这里只表示变化次序。',[R('阶段',0,4,1,'格'),C('标记',['膈的位置','肺内外压差'])],([n,k])=>{
    const a=[0,1,2,1,0][n],s=[0,1,0,-1,0][n];
    return [head(['起点','吸气中','吸气结束','呼气中','呼气结束'][n])+line(101,46,101,80,slate,6)+
      repeat(2,i=>oval(78+46*i,96,17+a*2,24+a*7,peach,clay,2))+path('M36 152Q101 '+(104+a*24)+' 166 152','none',teal,4)+
      vector(141,66,0,30*s,blue)+tag(260,100,k?['肺内较高','压差为零','肺内较低'][s+1]:['较高','中间','较低'][a],146)+track(0,n,4),
      '第 '+n+' 格。'+(k?'观察气压差。':'观察膈的位置。')+['气流向外。','无压差，气流暂停。','空气进入肺。'][s+1]+(n===2?'膈仍较低。':'')];
  }];
  const seeds=()=>['简图假设一枚胚珠最多形成一粒成熟种子。调整子房内胚珠与最后看到的种子数，检查两条记录能否同时成立。',[R('胚珠',1,10,8,'个'),R('成熟种子',0,10,6,'粒')],([a,b])=>[
    split('胚珠 '+a,'成熟种子 '+b)+repeat(2,i=>oval(91+178*i,114,71,65,i?peach:mint,forest,2)+repeat(i?b:a,j=>oval(91+178*i+47*cos(j*36),114+44*sin(j*36),8,11,i?earth:leaf))),
    a+' 枚胚珠、'+b+' 粒种子。'+(a>=b?'剩下 '+(a-b)+' 枚未发育成成熟种子。只知种子数时只能确定原来至少有 '+b+' 枚胚珠。':'种子数超过胚珠数，检查原记录。')]];
  const stemTransport=(name,q)=>['拖动标记，沿茎追踪三类物质。水和溶解的无机盐由根向叶，叶片制造的糖可流向不同接收部位。通道只画相对方向。',[C('物质',['水','无机盐','糖'],q),C('糖的去处',['根','顶芽']),R('进度',0,10,7,'格')],([i,k,n])=>{
    const sugar=i===2,f=n/10,x=sugar?180+38*Math.max(0,1-3*f):174+44*clamp((f-.5)*4,0,1),y=sugar?95+(k?-47:73)*f:168-73*Math.min(1,f*1.4)-(i===0?140*Math.max(0,f-.75):0);
    return [head(name)+line(176,46,176,166,leaf,15)+leafShape(178,112,68,1.5)+leafShape(173,96,-59,1.32)+
      repeat(5,j=>line(175,155,131+20*j,188,earth,3))+arrow(166,149,166,77,blue,3)+arrow(187,100,187,k?48:158,clay,3)+dot(x,y,7,[blue,plum,orange][i],ink)+
      tag(67,63,['水','无机盐','糖'][i],110)+tag(287,153,k?'糖往芽':'糖往根',127,ivory),
      n*10+'% · '+['水可经叶片以水蒸气形式散失。','无机盐随水上行，通常不会随蒸腾水蒸气离开。','成熟叶输出糖。'][i]+'当前糖的接收处是'+(k?'顶芽。':'根。')];
  }];
  const netCells=()=>['起始10个细胞，拖动完成一次分裂的细胞数和随后离开的细胞数。一个分成两个时总数只增加一个。符号表示计数，不是显微图。',[R('发生分裂',0,10,4,'个'),R('离开',0,10,3,'个')],([a,b])=>[
    head('观察末期 '+(10+a-b)+' 个')+repeat(10+a,i=>dot(35+i%10*32,74+58*Math.floor(i/10),13,i<b?fog:i<10?mint:peach,slate)+
      (i<b?line(26+i*32,65,44+i*32,83,rose,3):dot(35+i%10*32,74+58*Math.floor(i/10),5,teal)))+words(180,178,'灰色斜线标出离开者',267),
    '10 + '+a+' − '+b+' = '+(10+a-b)+'。净变化 '+(a-b)+' 个，计数相同也可能同时有新生和离开。']];
  const specimen=()=>['展开叶片横切图的视野。切换表层、叶肉和不同组织的组合，再比较能描述的结构层次。仅用教材结构简图。',[C('范围',['表层局部','叶肉局部','多组织组合']),C('观察',['单个细胞','共同结构'])],([n,k])=>[
    head('切片的证据范围')+repeat(3,j=>fade(n===2||n===j?1:.11,repeat(8,i=>rect(27+i*38,48+[0,25,87][j],36,[23,60,26][j],j===1?mint:sky,6,i===3&&!k?rose:forest,i===3&&!k?3:1))))+
    words(180,186,k?n===2?'多种组织的联系':'同一组织':'寻找细胞边界',288),
    ['上表层。','叶肉细胞。','几种组织的组合。'][n]+(k?'结合排列与功能再判断层次。':'单个细胞不足以说明整个器官。')]];
  const layerFind=()=>['在连续未倒转的地层示意中，左右扩大取样范围，再跨层比较。点选地层查看标记，空白表示尚未发现，不能直接判为灭绝。',[R('并看地点',1,4,2,'处'),C('地层',['上层','中层','下层'],1)],([n,k])=>{
    const data=[[1,0,0,1],[0,0,1,1],[1,1,0,0]];
    return [head('地层 · 先横向再纵向')+repeat(3,i=>tap(1,i,repeat(4,j=>fade(j<n?1:.16,rect(23+79*j,45+i*38,77,36,[peach,sand,sky][i],2,k===i?ocean:slate,k===i?2:1)+
      (data[i][j]?oval(61+j*79,63+i*38,14,8,earth):'')))))+track(0,n-1,3,62,181,237),
      ['上层','中层','下层'][k]+'查看 '+n+' 处，有标记 '+sum(data[k].slice(0,n))+' 处。横向比较检查漏记，竖向比较才涉及先后。'];
  }];
  const fruitSource=()=>['在模式纵切面定位果皮、种皮和胚。切换到发育前的来源，判断种子边界是在果皮以内还是以外。',[C('结构',['果皮','种皮','胚']),C('查看',['成熟','追溯来源'])],([n,k])=>[
    head('被子植物 · 由外向内')+line(105,43,105,67,forest,5)+tap(0,0,oval(105,115,80,68,peach,n===0?rose:clay,5))+
    tap(0,1,oval(105,116,38,49,ivory,n===1?rose:earth,5))+tap(0,2,oval(105,119,20,32,n===2?rose:leaf,forest,2))+
    repeat(3,i=>tap(0,i,tag(268,67+i*47,(k?['子房壁','胚珠的珠被','受精卵']:['果皮','种皮','胚'])[i],140,n===i?mint:fog))),
    (k?'追溯发育。':'看成熟剖面。')+['果皮来自子房壁，在种子以外。','珠被发育成种皮，构成种子外层。','受精卵发育成胚。'][n]]];
  register([
    ["biology.r835.020","鱼鳃两侧的气体变化","水从鱼口流入，经过鳃丝，最后从鳃盖后缘流出。水中的氧进入鳃丝的毛细血管，血液中的二氧化碳进入水。比较进出鳃的水和血液，两者含氧量的变化方向相反。",'oxygenPath','鱼鳃',0],
    ["biology.r835.021","三类营养物质的消化部位与产物","淀粉从口腔开始消化，蛋白质从胃开始消化，脂肪主要在小肠消化。淀粉和蛋白质分别被消化为葡萄糖和氨基酸等可吸收的小分子，小肠是主要的消化和吸收场所。",'reactionBook','消化部位与产物',['淀粉','蛋白质','脂肪'],['口腔开始','胃开始','主要在小肠'],['葡萄糖','氨基酸','脂肪酸等'],['逐步分解','由大分子到小分子','小肠是主要场所'],'起始部位与主要吸收场所不一定相同。'],
    ["biology.r835.022","ABO血型与红细胞表面标记","课堂模型只考虑红细胞表面的A、B两种标记。A型有A标记，B型有B标记，AB型两种都有，O型两种都没有。模型中没画其他标记，不表示其他标记都不存在。",'bloodMarks','血型'],
    ["biology.r835.023","心脏四腔与相连的大血管","上、下腔静脉通向右心房，右心室通向肺动脉。肺静脉通向左心房，左心室通向主动脉。心房接收回流的血液，心室把血液泵出心脏。",'bloodCycle','心房和心室',0],
    ["biology.r835.024","动脉与静脉的管壁和管腔","在同一部位比较口径相近的动脉和静脉，动脉壁通常较厚、弹性较大，静脉壁较薄、管腔相对较大。血流相对心脏的方向能进一步确认血管类别。",'vessels','血管'],
    ["biology.r835.025","肺泡的交换面积与扩散距离","肺泡数目多，总表面积大，周围有丰富的毛细血管。肺泡壁和毛细血管壁都很薄，气体在肺泡与血液之间扩散的距离很短。正常气体交换时，氧气从肺泡扩散到血液，二氧化碳从血液扩散到肺泡。",'lungArea','肺泡'],
    ["biology.r835.026","原尿水量、重吸收量与尿量","在简化的肾单位水量模型中，同一时段内原尿中的水量，等于被重吸收回血液的水量与随尿液排出的水量之和。比较两次尿量还要看两次滤过的水量是否相同。",'kidneyWater','水量'],
    ["biology.r835.027","看近与看远时晶状体的调节","眼睛从看远转到看近时，晶状体通常变得较凸，折光能力增强。重新看远时，晶状体变得较扁。正常调节时，物像仍落在视网膜上。",'eyeLens','调节',1],
    ["biology.r835.028","屈肘与伸肘的肌肉配合","简化的上臂模型中，主动屈肘主要靠肱二头肌收缩，主动伸肘主要靠肱三头肌收缩。骨骼肌收缩时能牵拉骨，反向转动需要另有牵拉力或外力。",'elbowSeq','牵拉',1],
    ["biology.r835.029","甲状腺激素与胰岛素的作用","甲状腺分泌的甲状腺激素参与调节代谢和生长发育。胰岛中的一部分细胞分泌胰岛素，促进血糖降低。激素经血液运输，产生作用的部位可以远离分泌部位。",'reactionBook','激素与作用',['甲状腺激素','胰岛素'],['甲状腺','胰岛部分细胞'],['代谢和生长发育','促进血糖降低'],['通过血液运输','血液运输'],'发挥作用的部位可远离分泌部位。'],
    ["biology.r835.030","由隐性后代判断亲本的基因组成","在一对等位基因完全显性的模型中，隐性后代的两个隐性基因分别来自双亲。若双亲都表现显性，又有隐性后代，双亲必定都是杂合子。少量后代全为显性则不能反推双亲为纯合子。",'alleles','亲本'],
    ["biology.r835.031","食物链中的生物放大","某些难分解、难排出的污染物会随取食传递，在较高营养级生物体内的浓度可能更高，这种现象称为生物放大。比较时要统一浓度单位，不能把浓度与总量混为一谈。",'magnification','浓度'],
    ["biology.r835.032","管内流动与跨壁交换的图例","沿管腔的箭头可表示液体流动，穿过管壁的箭头可表示某种物质的转移。标出物质名称和方向，才能看出谁在移动。",'exchangeWall','肺泡交换',['肺泡','血液'],['血液','氧气'],0],
    ["biology.r835.033","外来物种扩散与危害的证据","新发现一种外来生物时，要分别核实它能否在当地繁衍、是否扩散以及是否带来危害。受影响的本地物种是评估保护价值的线索。",'archive','外来物种','调查点位','是否扩散','本地观察','受影响物种','新发现必有害'],
    ["biology.r835.034","光照改变时虹膜调节瞳孔","虹膜中肌肉的活动能改变瞳孔大小。光线增强时瞳孔通常缩小，减少进光量。晶状体主要调节成像，瞳孔缩小也有调节限度。",'eyeLens','瞳孔',2],
    ["biology.r835.036","胎盘交换物质与脐带输送血液","胎盘是胎儿与母体交换物质的场所，脐带中的血管连接胎儿和胎盘。正常情况下母体与胎儿的血液分开流动，氧气、营养物质和代谢废物可以在两侧之间转移。",'placenta','胎盘'],
    ["biology.r841.001","蛔虫与蚯蚓的体表差别","蛔虫属于线虫动物，身体细长、不分节。蚯蚓属于环节动物，身体由许多相似的环状体节组成。蝗虫属于节肢动物，附肢分节并有关节。",'table','体表检索',['蛔虫','蚯蚓'],['体节','所属'],[['不分节','线虫动物'],['环状体节','环节动物']],0,0,'固定一个栏目再换一行。'],
    ["biology.r843.001","自花传粉与异花传粉","按花粉从哪朵花到哪朵花来分，花粉落到同一朵花的柱头上叫自花传粉，传到同种植物另一朵花的柱头上叫异花传粉。风和昆虫都是可能的传粉媒介。",'pollination','花粉落点',0],
    ["biology.r843.002","垂体分泌的生长激素","垂体分泌的生长激素通过血液运输，参与骨和其他组织的生长。生长激素、甲状腺激素等都能影响生长发育，分泌它们的腺体各有不同。",'reactionBook','生长与激素',['生长激素','甲状腺激素'],['垂体','甲状腺'],['骨等组织生长','代谢和生长发育'],['血液运输','分泌腺体不同'],'生长发育与多种激素有关。'],
    ["biology.r851.001","从任意一站补全一圈血流","把两条循环首尾连接，右心室经肺到左心房，左心室经全身到右心房。换起点只改变叙述顺序。",'bloodCycle','循环起点',2],
    ["biology.r851.002","把两处交换画成一条氧气路径","从肺泡到组织细胞，氧先进入血液，再由血液进入组织。血液是两处交换之间的运输环节。",'oxygenPath','两处交换',1],
    ["biology.r851.003","分清膈的位置与气流是否持续","气流取决于肺内外的气压差。一次吸气结束时，膈的位置仍较低，气压差却可以已经消失。",'breathing','膈和气流'],
    ["biology.r851.004","用一个果实里的种子数追溯胚珠","通常一枚胚珠发育成一粒种子。同一子房内可以有多个胚珠，其中部分可能未发育成成熟种子。",'seeds','胚珠数'],
    ["biology.r851.005","吸水膨胀与胚根突破种皮的证据不同","种子吸水会膨胀。记录时可预先约定以胚根突破种皮作为萌发判据，避免把每粒膨胀的种子都算入。",'germRatio','胚根突破',1],
    ["biology.r851.006","用接收部位判断糖的运输方向","成熟叶输出的糖可以运往根，也可以运往顶端生长的芽。判断方向要先确定制造部位和消耗或储存部位。",'stemTransport','糖的去处',2],
    ["biology.r851.007","区分随水运输与随水蒸气离开","水携带溶解的无机盐经导管到达叶片。蒸腾时水以水蒸气形式散失，溶解的无机盐通常留在植物体内。",'stemTransport','水与盐',1],
    ["biology.r851.008","用新生和离开的细胞同时解释总数","一轮观察中，细胞总数的改变等于新增加的细胞数减去减少的细胞数。一个细胞分成两个，总数净增一个。",'netCells','细胞数'],
    ["biology.r851.009","从局部样本推断能看到的最高层次","只拍到一层形态相似、承担相近功能的细胞时，可以描述组织。若要论证器官的组成，还要观察多种组织怎样结合。",'specimen','观察层次'],
    ["biology.r851.010","同一个肘角，动作方向可能不同","静止画面只记录某时刻的关节位置。要推断屈伸方向，还需先后画面或角度变化。",'elbowSeq','只看角度',0],
    ["biology.r851.011","缺一条特征时保留哪些候选","检索时每个已观察到的特征都能排除一部分候选。某项没有观察记录时，两个方向的候选都应暂时保留。",'filter','动物检索',['蚯蚓','蛔虫','蝗虫'],'有分节',[0,2],'无关节附肢',[0,1],0],
    ["biology.r851.012","从种鳞和果皮区分两种包被","松的种子着生在球果的种鳞上，桃的种子位于果皮内。判断种子是否裸露，要认识周围结构的来源。",'table','种子和包被',['松','桃'],['结构','果皮'],[['种鳞','无果皮'],['果实','果皮包被']],0,0,'固定一个栏目再换一行。'],
    ["biology.r851.013","在翻转后的分支图里找同一共同祖先","分支可以绕着节点转动，末端上下次序会改变。两条支系向过去回溯，首先相交的节点表示最近共同祖先。",'phylo','支系一','支系二','支系三'],
    ["biology.r851.014","沿同一层横向补采与跨层比较","同一地层在不同地点的保存和出露情况可能不同。横向扩大调查范围有助于检查漏记，跨层比较才涉及地层先后。",'layerFind','跨层'],
    ["biology.r851.015","分开调节孔径和会聚位置","薄透镜示意中，平行光经过透镜后的会聚位置由焦距决定。固定焦距时缩小孔径可以缩小离焦光斑，焦点位置不随之移动。",'eyeLens','孔径和会聚',0],
    ["biology.r851.016","从汇入口区分食物通道和消化液通道","食物在消化道中前行。一些消化腺位于消化道外，分泌物经导管进入消化道，与食物会合。",'pathBio','食物通道',['口腔','食管','胃','小肠','大肠'],['食物进入','输送','暂时储存和初步消化','消化液可由导管汇入','食物残渣继续前行']],
    ["biology.r851.017","用同样宽的两段内壁比较实际接触面","同样宽的一段小肠内壁，绒毛增加了与内容物接触的实际表面。比较时要固定所取肠段的长度和其他条件。",'folds','绒毛'],
    ["biology.r851.018","比较实际份量时标签排序可能反转","每百克含量表示相同质量下的比较结果。实际获得的量还取决于份量，两种排序可能不同。",'portions','每百克与每份',1],
    ["biology.r851.019","区分果皮、种皮与胚的来源","典型被子植物中，子房壁发育成果皮，胚珠的珠被发育成种皮，受精卵发育成胚。切开果实时要先划清种子的外边界。",'fruitSource','包被'],
    ["biology.r851.020","判断血液含氧量变化要跨过交换部位","在简化的循环路线中，穿过心房和心室主要改变血液所处位置。显著的氧含量变化集中在肺部和组织的毛细血管。",'bloodCycle','含氧量',3]
  ],{oxygenPath,reactionBook,bloodMarks,bloodCycle,vessels,lungArea,kidneyWater,eyeLens,elbowSeq,alleles,magnification,exchangeWall,archive,placenta,table,pollination,breathing,seeds,germRatio,stemTransport,netCells,specimen,filter,phylo,layerFind,pathBio,folds,portions,fruitSource});

  const staticFlow=q=>['等高理想稳流，同一流线。上游流速 1 m/s，以水的密度 1000 kg/m³ 估算，压管标示静压。',[R('下游面积 / 上游',.5,2,q?1.5:.5,'倍',.1),R('上游静压',2,5,4,'kPa')],([r,p])=>{
    const v=1/r,d=p+.5*(1-v*v);
    return [board()+repeat(2,i=>{const x=i?260:96;return rect(x-8,25,16,114,ice,1,slate)+rect(x-7,132-17*(i?d:p),14,17*(i?d:p),sea,1)+words(x,19,round(i?d:p)+' kPa',146)})+
      path('M15 111H140L220 '+(131-r*20)+'H345V'+(131+r*20)+'H220L140 151H15Z',sea,teal,2)+vector(41,131,52,0)+vector(227,131,52*v,0)+track(0,r-.5,1.5,28,184,304),
      '上游静压 '+p+' kPa，下游流速约 '+round(v)+' m/s；下游相对上游静压变化 '+round(d-p)+' kPa。'];
  }];
  const field=q=>['示意物体摩擦转移电子后对中性轻屑的吸引，调节残余电荷与距离。仅演示趋势。',[R('带电程度',0,5,3,'格'),R('距离',1,4,q,'格')],([n,d])=>[
    head('静电吸引 · 轻屑仍可电中性')+rect(55,49,250,22,sky,5,blue)+repeat(n,i=>words(90+i*42,65,'−',23))+deck(149)+repeat(8,i=>place(78+i*28,144-63*n/5/d*abs(cos(i*61)),rect(-4,-3,10,6,sand,1,earth),1,i*78))+track(0,n,5),
    n?'带电物体可吸引中性轻屑。'+(d===1?'距离较小，作用相对明显。':'拉远后吸引作用减弱。'):'未显示净电荷，模型中轻屑不再被吸起。']];
  const lightPath=(name,k=0)=>['追踪'+name+'的光路，切换入射光和观察通道，判断眼睛是否收到反射光。',[C('光源',['发光','熄灭']),C('通道',['畅通','遮住入射','遮住返回'])],([a,b])=>{
    const i=!a&&b!==1,j=i&&b!==2,X=k===2?73:301;
    return [board(navy)+(k===1&&!a?sun(63,49):lamp(63,49,!a,17))+dot(180,127,22,i?ivory:slate)+
      (!a?arrow(82,59,b===1?128:164,b===1?89:114,gold,3):'')+(i?arrow(180+(k===2?-20:20),127,k===2?b===2?122:87:b===2?239:286,k===2?124:b===2?100:69,sea,3):'')+
      oval(X,k===2?124:62,20,11,paper)+dot(X,k===2?124:62,8,j?teal:slate)+
      (b?line(b===1?129:k===2?122:239,b===1?70:k===2?103:79,b===1?129:k===2?122:239,b===1?107:k===2?143:121,rose,6):'')+choose(['畅通','挡入射','挡返回'],b,1),
      j?'入射光到物体后，部分反射光进入眼睛。被照表面并非自身发光。':i?'物体受照，但返回眼睛的通道被挡。':'没有入射光，无法从这条路径看到物体。'];
  }];
  const scales=(name,a,b,u,n,j)=>['读取'+name+'。移动指针，再改变分格数，检查相邻刻度间的增量。',[R('指针格数',0,n,j,'格'),C('细分',['原始','每格再平分'])],([i,k])=>{
    const w=(b-a)/(n*(k+1)),x=27+306*i/(n*(k+1));
    return [head(name+' · '+u)+line(27,103,333,103,slate,2)+repeat(n*(k+1)+1,t=>{
      const z=27+306*t/(n*(k+1));return line(z,103,z,t%(k+1)?110:119,slate,1.5);
    })+words(27,141,a,51)+words(333,141,b,51)+vector(x,58,0,43)+track(0,i,n),'每小格 '+round(w,5)+' '+u+'。从 '+a+' 起向右数 '+i+' 格，读数 '+round(a+i*w,5)+' '+u+'。'];
  }];
  const clearPanel=q=>['比较光穿过同厚度样片后的照度与细节。元件只对符号图样作示意，透光与清晰度分开记录。',[C('样片',['透明','磨砂','遮光'],q),R('入射照度',0,200,120,'lx',10)],([k,n])=>[
    head('通过样片后的图样')+panel(47,49,270,96,navy)+fade(n/200*(k===1?.65:k===2?0:.9),k===1?rect(93,64,174,66,ice,29):repeat(8,j=>rect(89+j*24,63,10,68,ice,2)))+track(1,n,200),
    '出射照度约 '+round(n*[.9,.65,0][k])+' lx。'+(!n?'没有入射光。':k===1?'仍有光通过，但散射使细节难分。':k?'示意中没有光通过。':'可区分条纹。')]];
  const energyRoute=(name,nodes,q)=>['沿'+name+'的图示追踪能量。点击正在核对的箭头，以 100 份输入比较主输出和其他去向。分配比例均为假设。',[C('环节',nodes.slice(1).map((_,i)=>nodes[i]+' → '+nodes[i+1]),q),R('本段主输出',0,100,76,'%')],([j,r])=>{
    const d=280/(nodes.length-1);
    return [head(name)+repeat(nodes.length,i=>(i?tap(0,i-1,vector(40+d*(i-1)+32,75,d-64,0,j===i-1?rose:slate,3)):'')+tag(40+d*i,75,nodes[i],77,i===j||i===j+1?mint:paper))+bar(30,116,300,r,100,teal,orange,22)+track(1,r,100),
      nodes[j]+' → '+nodes[j+1]+'。主输出 '+r+' 份，其他去向 '+(100-r)+' 份，总计仍为 100 份。'];
  }];
  const coil=q=>['切换电流方向与匝数。比较等电流下线圈的示意磁场，反向只改变极性。未给出真实磁场标定。',[C('模型',['断开','接通','反接','永磁体'],q),R('线圈匝数',3,14,8,'匝')],([k,n])=>[
    head('相对磁场档 '+[0,n,n,5][k])+rect(69,79,222,38,slate,7)+repeat(n,i=>oval(85+i*188/(n-1),98,7,30,'none',orange,4))+tag(42,99,['—','N','S','N'][k],42,sky)+tag(318,99,['—','S','N','S'][k],42,peach)+track(1,n-3,11),
    n+' 匝。'+['断开时忽略剩磁。','有电流，左端 N。','电流反向，左端 S。','永磁体一栏不依赖线圈。'][k]]];
  const mixture=(desc,k)=>['放大观察'+desc+'的分散状态。拖动静置进度，比较上、下部示意点数。点数用于记录分布，不表示实际粒子大小。',[C('分散状态',['均一分散','微小油滴','固体悬浮'],k),R('静置',0,10,6,'格')],([n,t])=>{
    const y=i=>n===0?68+24*Math.floor(i/6):n===1?60+(1-t/10)*(8+24*Math.floor(i/6)):145-(1-t/10)*(6+24*Math.floor(i/6));
    const N=ids(24).filter(i=>y(i)<103).length;
    return [head(desc)+cup(113,154,158,104,ice)+repeat(24,i=>dot(57+22*(i%6)+(n?sin(i*31)*4:0),y(i),n===1?5:n===2?3:2.8,[teal,orange,earth][n]))+line(34,103,192,103,blue,1,'4 3')+
      tag(268,70,'上部 '+N+' 点',145)+tag(268,128,'下部 '+(24-N)+' 点',145)+track(1,t,10),
      '静置进度 '+t+'。'+['分散均匀，未见分层。','油滴趋向上层，是乳浊液的示例。','固体颗粒向下沉积，是悬浊液的示例。'][n]];
  }];
  const planets=q=>['按离太阳平均距离从近到远排列。移动轨道标记，比较内外行星和邻近位置。横轴只表示次序。',[R('次序',1,8,q,''),C('标记',['所选行星','相邻行星'])],([n,k])=>{
    const names=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
    return [head('第 '+n+' 轨 · '+names[n-1])+sun(18,89,.58)+repeat(8,i=>{
      const x=61+38*i;
      return tap(0,i+1,line(x,47,x,146,slate,1)+dot(x,91,[6,9,10,8,15,14,12,12][i],i<4?clay:blue)+words(x,139,i+1,24)+(abs(i+1-n)===k?dot(x,91,18,'none',orange,3):''));
    })+track(0,n-1,7),'突出 '+names.filter((v,i)=>abs(i+1-n)===k).join('、')+'。行星轨道按概念图示意。'];
  }];
  const leafStudy=(name,q)=>['在'+name+'中定位叶片、叶柄和叶脉。移动局部观察点，比较边缘轮廓和叶脉走向。图示表示一个样本。',[C('观察',['叶片','叶柄','叶脉'],q),R('观察高度',0,5,3,'格')],([k,n])=>[
    head(name)+line(109,175,109,122,k===1?rose:forest,7)+leafShape(109,142,0,2.3,k?leaf:lime)+line(109,135,109,51,k===2?rose:forest,3)+pin(109,132-14*n)+
      tag(259,72,['展开的片状部分','下部连接柄','片内脉络'][k],154,mint)+words(258,121,'第 '+n+' 格',132)+track(1,n,5,185,157,142),
    ['叶片展开形成受光表面。','叶柄支持和连接叶片。','叶脉支持叶片并运输物质。'][k]+'第 '+n+' 格。移动标记可对照同一叶片的不同位置。']];
  const canopy=(q)=>['观察两层等宽叶片的上方投影。改变下层位置和遮挡，计算两层合计能直接接到竖直光的宽度，忽略散射。',[R('下层右移',0,12,q,'格'),C('上层',['存在','去掉'])],([n,k])=>[
    head('每片投影宽 12 格')+repeat(13,j=>vector(51+20*j,48,0,!k&&j<=6?32:75,gold,2))+(!k?rect(51,83,120,10,forest,5):'')+
      rect(51+n*10,130,120,10,leaf,5)+(!k?rect(51+n*10,130,120-10*n,10,slate,4):'')+track(0,n,12),
    '直接受光宽度 '+(12+(k?0:n))+' 格。下层受遮挡 '+(k?0:12-n)+' 格。']];
  const dnaMap=()=>['查看染色体中的一段 DNA。移动带色片段，调节长度。颜色只标记教材中的简化基因位置，图不包含具体序列。',[R('起始位置',1,9,4,'格'),R('片段长度',2,6,4,'格')],([a,b])=>[
    head('染色体与遗传信息 · 示意')+path('M46 52Q65 99 45 142M76 52Q53 98 74 142','none',plum,12)+line(70,86,111,62,slate,1,'4 3')+line(73,106,111,137,slate,1,'4 3')+
      repeat(14,j=>rect(112+16*j,63,13,69,j>=a-1&&j<a+b-1?teal:fog,3)+dot(118+16*j,74,3,paper)+dot(118+16*j,121,3,paper))+track(0,a-1,8),
    '第 '+a+' 至 '+(a+b-1)+' 格为选中的 DNA 片段。染色体含 DNA 和蛋白质，基因是有遗传效应的 DNA 片段。']];
  const pi180=PI/180,mod=(n,m)=>(n%m+m)%m,lat=x=>x===0?'赤道':abs(x)+'°'+(x<0?'S':'N'),lon=x=>x===0||abs(x)===180?abs(x)+'°':abs(x)+'°'+(x<0?'W':'E');
  const meridian=()=>['从北极上空观察经线的投影。拖动两条经线的经度，东经为正、西经为负。先求绝对差，再对比绕过180°经线的较小经度差。',[R('甲经度',-180,180,170,'°',10),R('乙经度',-180,180,-160,'°',10)],([a,b])=>{
    const dist=abs(a-b),m=Math.min(dist,360-dist),r=mod(a+360,360)-180;
    return [board()+dot(96,90,75,sky)+repeat(12,i=>line(96,90,96+75*cos(90-30*i),90+75*sin(90-30*i),paper,1.5))+
      [a,b].map((k,i)=>line(96,90,96+75*sin(k),90+75*cos(k),i?clay:blue,i?3:5)).join('')+pin(96,90)+
      tag(261,39,'甲 '+lon(a),156,blue,paper)+tag(261,83,'乙 '+lon(b),156,clay,paper)+tap(1,r,tag(261,132,'试一试对面经线',164,mint))+track(1,b+180,360,33,184,295),
      '直接差 '+dist+'°，经度较小差 '+m+'°。'+(m===180?'两条经线方向相反，能合成一个经线圈。':'距相对位置还差 '+(180-m)+'°。选甲的对面应取 '+lon(r)+'。')];
  }];

  const sunStick=(name,a)=>['保持竖杆垂直、地面水平，改变太阳高度与竖杆高度。调低太阳，看水平影子怎样变化。图只是横截面关系，未给实际日期或纬度。',[R('太阳高度',25,80,a,'°',5),R('杆高',1,3,2,'格',.5)],([n,h])=>{
    const len=h*cos(n)/sin(n),x=140+30*len;
    return [board(sky)+rect(0,150,360,50,lime,1)+line(140,150,x,150,slate,8)+line(140,150,140,150-h*30,earth,6)+
      line(140-39*cos(n),150-h*30-39*sin(n),x,150,ochre,2)+sun(140-39*cos(n),150-h*30-39*sin(n),.72)+
      tag(269,58,n+'°',117)+tag(269,99,'影长 '+fmt(len),153)+track(0,n-25,55),
      '杆高 '+h+' 格，太阳高度 '+n+'°，影长约 '+fmt(len)+' 格。只比较太阳高度时，别同时改杆高。'];
  }];
  const equalFrames=(name,q)=>['观察同一辆车每隔一秒的位置。拖到相邻两帧，比较等时距离。图示只描述运动变化，不依据位置直接计算推力大小。',[C('记录',['逐渐加速','逐渐减速','保持匀速'],q),R('时刻',1,5,3,'秒')],([a,n])=>{
    const x=i=>[i*i,25-(5-i)**2,i*5][a],p=i=>43+11*x(i);
    return [head(name)+line(32,121,339,121,slate,3)+repeat(6,i=>dot(p(i),120,4,teal))+
      repeat(2,h=>fade(h?1:.45,place(p(n+h-1),98,rect(-16,-8,32,20,clay,3)+wheel(-10,15,7)+wheel(10,15,7))))+
      line(p(n-1),67,p(n),67,rose,4)+words(180,152,'本秒 '+(x(n)-x(n-1))+' 格',233)+track(1,n-1,4),
      '第 '+n+' 秒走 '+(x(n)-x(n-1))+' 格。'+['间隔变大。','间隔变小。','间隔相同。'][a]+'全程25格，运动过程可以不同。'];
  }];
  const leafTraits=(name,q)=>['把两个叶片样本并排。改变右叶的边缘、叶尖、叶脉，逐一核对相同与不同。图中三个特征均独立示意，不据此断定真实种名。',[C('右叶边缘',['平滑','锯齿'],q),C('右叶尖',['尖','圆']),C('右叶脉',['分枝','平行'],1)],([a,b,c])=>[
    split('左样本','右样本')+repeat(2,h=>place(90+h*177,165,
      path('M0 0Q-69 -50 -26 -102'+(b&&h?'Q0 -130 26 -102':'L0 -124L26 -102')+'Q69 -50 0 0Z',mint,forest,2)+
      (h&&a?repeat(5,i=>repeat(2,j=>path('M'+((j?1:-1)*(35+4*sin(i*45)))+' '+(-30-i*12)+'l'+(j?9:-9)+' -6v12Z',leaf,forest))):'')+
      line(0,16,0,-108,teal,3)+repeat(4,i=>repeat(2,j=>h&&c?line((j?1:-1)*(7+i*4),-26,(j?1:-1)*(7+i*4),-95,teal,1.6):
      line(0,-12-21*i,(j?1:-1)*27,-35-i*20,teal,2))))),
    name+' · 边缘'+(a?'不同':'相同')+'，叶尖'+(b?'不同':'相同')+'，叶脉'+(c?'不同':'相同')+'。共有 '+(3-a-b-c)+' 项一致。']];
  const waterClock=()=>['观察等截面接水杯，每隔一段相同时间读一次累计水量。切换恒流、变慢两种记录，检查等体积能否表示等时间。',[R('经过',1,5,3,'段'),C('流量',['稳定','逐渐变小'])],([n,k])=>{
    const z=k?[0,30,55,75,90,100]:[0,20,40,60,80,100];
    return [head('水钟 · 同样长的时间段')+cup(83,151,111,.92*z[n])+repeat(6,i=>line(26,151-.92*z[i],44,151-.92*z[i],ink,2))+
      repeat(5,i=>rect(172+i*33,145-(z[i+1]-z[i])*3,25,(z[i+1]-z[i])*3,i+1===n?teal:fog,3))+track(0,n-1,4),
      '第 '+n+' 段增加 '+(z[n]-z[n-1])+' 份，累计 '+z[n]+' 份。'+(k?'每段增量变小，不能按同样水量刻时间。':'增量相同，可用等距刻度。')];
  }];
  const gears=()=>['用等大的外啮合齿轮观察方向。加入一个中间轮，转动输入轮，看相邻轮的箭头。图中不计算实际传动损耗。',[C('中间轮',['无','加入']),R('输入转角',0,360,45,'°',5)],([k,a])=>[
    head('齿轮 · 相邻反向')+repeat(2+k,i=>place(180+(i-(k+1)/2)*94,98,
      place(0,0,dot(0,0,42,i%2?peach:sky,slate)+repeat(12,j=>place(0,0,rect(-6,-51,12,10,i%2?clay:blue,1),1,j*30))+
      line(0,0,0,-34,i%2?clay:blue,5)+dot(0,0,5,ink),1,i%2?15-a:a)+words(0,62,i%2?'逆时针':'顺时针',95)))+track(1,a,360,50,185,260),
    '输入转 '+a+'°，啮合 '+(k+1)+' 次，末轮与输入'+(k?'同向。':'反向。')+'每多一次外啮合就反转一次。']];
  const lowLoop=(name,q)=>['只观察单节电池的模拟回路。比较灯泡两个接点、开关位置和触点材料。点灯泡区域或开关，检查通路是否完整。',[C('接点',['不同接点','一处未接'],q===0?1:0),C('开关',['闭合','断开','闭合移到下方'],q===1?1:0),C('触点',['导体','绝缘体'],q===2?1:0)],([i,j,k])=>{
    const ok=!i&&j!==1&&!k,y=j===2?139:66;
    return [head(name)+path('M45 91V66H259M45 107V139H285V'+(i?96:66),'none',ok?teal:slate,3)+line(27,91,63,91,ink,3)+line(35,107,55,107,ink,2)+
      rect(116,y-20,49,29,snow,1)+wire(116,y,122,y,ok)+switchAt(140,y,j!==1?1:0,1)+wire(158,y,165,y,ok)+
      (k?rect(133,y-6,14,12,peach,1,clay):'')+tap(0,1-i,lamp(272,66,ok,14))+dot(258,66,4,clay)+dot(286,66,4,clay)+
      tag(180,173,ok?'完整通路 · 灯亮':'有断点 · 灯灭',250,ok?mint:peach),
      (i?'灯泡缺一接点。':'灯泡两端均接。')+['上方闭合。','开关断开。','移到下方仍闭合。'][j]+(k?'触点材料不导电。':'触点导电。')+(ok?'形成通路。':'未成通路。')];
  }];
  const darkBox=()=>['三个端点的导通记录只表示存在路径。点选两个待查端点，切换两种内部图。比较间接连通和直接相连会不会给出相同记录。',[C('测点',['甲乙','乙丙','甲丙'],2),C('内部',['两段','三段']),C('显示',['只读记录','透视'])],([k,a,b])=>{
    const pts=[[75,139],[180,62],[285,139]],ends=[[0,1],[1,2],[0,2]][k];
    return [head('暗盒 · 两种解释')+rect(25,43,310,118,fog,6)+fade(b?1:0,repeat(2+a,i=>line(...pts[i],...pts[(i+1)%3],slate,4)))+
      repeat(3,i=>dot(...pts[i],16,ends.includes(i)?teal:slate)+words(pts[i][0],pts[i][1]+5,['甲','乙','丙'][i],26,paper))+
      tag(180,181,['甲乙','乙丙','甲丙'][k]+' · 导通',185,mint),
      ['甲乙','乙丙','甲丙'][k]+'连通。'+(b?'已展开':'隐藏')+(a?'三段图。':'两段图。')+(k===2&&!a?'甲丙由乙间接相通。':'还需比较其他解释。')+'仅凭导通不能确定线路唯一。'];
  }];
  const colorCup=()=>['两个杯内原来都是清水。切换左杯颜色，再对照倒入同样透明杯的记录。观察杯壁、液体本身和背景分别提供了什么线索。',[C('左杯',['无色','蓝色','黄色'],1),C('观察',['原杯','换到无色杯'])],([a,k])=>[
    split(k?'换杯后':'原杯','对照')+repeat(2,i=>{const c=i||k?paper:[paper,sea,sand][a];return rect(45+i*178,58,97,106,c,4,slate,3)+fade(.36,rect(48+i*178,95,91,65,sky,3))+line(48+i*178,95,139+i*178,95,slate,2)})+
    words(180,187,k?'同样的无色杯':'看杯壁和液面',257),
    '原来左杯为'+['无色','蓝色','黄色'][a]+'。'+(k?'换杯后两边一致，颜色差异可以来自杯壁。':'还不能把杯壁颜色当成水的颜色。')]];
  const balanceBeam=()=>['每个砝码同样重。把两端数量分开调节，先看哪边托盘低，再用同一件参照物比较。倾斜幅度仅示意。',[R('左端',1,8,3,'块'),R('右端',1,8,5,'块')],([a,b])=>{
    const d=Math.sign(a-b)*13;
    return [head('等臂天平 · 每块等重')+path('M148 175L180 126L210 175Z',slate)+line(53,126+d,307,126-d,earth,6)+dot(180,126,6,ink)+
      repeat(2,h=>{const x=31+212*h,y=120+(h?-d:d);return rect(x,y,88,7,teal,4)+repeat(h?b:a,j=>rect(x+7+j%4*19,y-20-20*Math.floor(j/4),17,18,sand,2,earth))})+
      words(180,191,a===b?'平衡':a>b?'左低':'右低',157),
      '左边 '+a+' 块、右边 '+b+' 块。'+(a===b?'同重。':a>b?'左边较重，左盘低。':'右边较重，右盘低。')];
  }];
  const unitsLength=()=>['蓝色线段长度固定时，换用不同单位去铺满。再保持单位相同，比较读数是否反映真实长度。末端不满一份时看分数。',[R('长度',6,24,18,'格'),R('一单位',1,6,3,'格')],([a,b])=>[
    head('同一段 · 不同单位')+line(30,69,30+a*12,69,blue,9)+repeat(25,i=>line(30+i*12,79,30+i*12,89,slate,1))+
    repeat(Math.ceil(a/b),i=>rect(30+i*b*12,99,Math.min(b,a-i*b)*12-1,25,i%2?teal:leaf,2))+words(178,150,a+' ÷ '+b+' ≈ '+fmt(a/b),290)+track(0,a-6,18),
    '长 '+a+' 格，每单位 '+b+' 格，铺完整的 '+Math.floor(a/b)+' 份，剩 '+a%b+' 格。同一长度下每单位越长，所需份数越少。']];
  const magFit=()=>['只比较磁体的轮廓和固定要求。点选带轴或平槽的安装图，调槽宽，观察形状合适时尺寸是否也合适。',[C('磁体',['环形','片形']),C('安装',['穿轴','平槽']),R('可用宽',3,8,5,'格')],([a,b,n])=>{
    const w=a?4:6;
    return [head('磁体 · 形状与尺寸')+rect(104-11*n,61,22*n,103,sky,3,slate)+
      fade(.85,a?rect(60,79,88,69,clay,5):dot(104,113,66,clay)+dot(104,113,22,sky))+(!b?dot(104,113,11,ink):'')+
      tag(268,80,b?'平槽':'有轴',141)+tag(268,133,'外宽 '+w+' 格',155)+track(2,n-3,5),
      (b?'平槽。':'穿轴。')+'可用宽 '+n+' 格，磁体宽 '+w+' 格。'+(!b&&a?'片形无孔，不能穿轴。':n<w?'空间不够。':'此例满足所列安装条件，不能据此判断磁性强弱。')];
  }];
  const airWeigh=(name,q)=>['比较同一外形的刚性容器。已扣除基准记录中的背景质量。调节新增空气质量，再切换第二次是否换了更重的容器。',[R('新增空气',1,6,q,'份'),C('容器',['原容器','换重2份的容器'])],([n,k])=>[
    split('起初 · 30份','之后 · '+(30+2*k+n)+'份')+repeat(2,i=>rect(44+178*i,65,95,80,sky,6,slate,2+k*i*3)+
    repeat(4+i*n,h=>dot(61+178*i+h%4*20,84+21*Math.floor(h/4),5,h>=4?clay:teal)))+words(180,182,'读数差 '+(n+2*k)+' 份',269),
    name+'。读数增加 '+(n+k*2)+' 份。'+(k?'有2份来自容器变化。':'两次容器相同。')+'新增空气 '+n+' 份。']];
  const mirrorMove=()=>['图中竖线是平面镜。分别让物体沿镜面和垂直于镜面移动，观察虚像与物体的间距。每格同长。',[R('距镜',1,7,4,'格'),R('平移',-2,2,0,'格')],([d,v])=>[
    head('镜面对称 · 物像距离')+line(180,41,180,190,slate,5)+line(180-20*d,113-v*20,180+20*d,113-v*20,clay,2,'5 3')+
      repeat(2,i=>fade(i?.5:1,place(180+(i?1:-1)*20*d,113-v*20,arrow(0,19,0,-19,teal,6)+line(0,-11,i?-12:12,-11,teal,4))))+
      words(269,188,2*d+' 格',122),
    '平行镜面移动 '+v+' 格，物距和像距都是 '+d+' 格，物像相距 '+2*d+' 格。沿镜面平移不改变间距。']];
  const axle=(name,h)=>['理想轮轴负载为 12 N，轴半径固定为2 cm。改变手作用的轮半径，再拖动转角看轮缘路程和轴上绳子移动量。',[R('轮半径',2,8,h,'cm'),R('转角',30,360,180,'°',30)],([r,n])=>[
    head(name)+dot(98,114,r*8,mint,teal,3)+dot(98,114,16,sand,clay,2)+line(98,114,98+8*r*cos(n),114+8*r*sin(n),earth,4)+
    tag(261,66,'力 '+fmt(24/r)+' N',153)+tag(261,110,'手 '+fmt(r*rad(n))+' cm',157)+tag(261,154,'绳 '+fmt(2*rad(n))+' cm',157),
    '半径 '+r+' cm，转 '+n+'°，平衡力 '+fmt(24/r)+' N。轮缘与绳端距离之比 '+r/2+'，不计摩擦时不能省功。']];
  const branchAmps=()=>['两个并联支路的电流可以各自改变。点选电流表位置，核对所测导线和量程上限。只是示意读表，不做实际接线。',[R('甲电流',0,6,4,'格'),R('乙电流',0,6,3,'格'),C('位置',['干路','甲支路','乙支路'])],([a,b,k])=>{
    const v=[a+b,a,b][k];
    return [head('每格 0.1 A · 表上限 0.6 A')+line(25,101,100,101,teal,4)+rect(100,58,176,88,'none',2,teal,4)+line(276,101,336,101,teal,4)+
      repeat(3,i=>tap(2,i,dot(i?189:62,[101,58,146][i],18,k===i?ocean:paper)+words(i?189:62,[106,63,151][i],['干','甲','乙'][i],31,k===i?paper:ink)))+
      tag(182,180,v>6?'超过量程':v/10+' A',224,v>6?peach:mint),
      a/10+' + '+b/10+' = '+(a+b)/10+' A。所选'+['干路','甲支路','乙支路'][k]+'为 '+v/10+' A，'+(v>6?'超过':'未超过')+'给定上限。'];
  }];
  const induce=()=>['比较线圈轴线上的磁体与线圈的相对位置，图中只比较穿过线圈的磁场是否改变。共移时相对位置不变。电路闭合才可形成感应电流。',[C('运动',['靠近','远离','同速共移']),C('回路',['闭合','断开']),R('进程',0,10,4,'格')],([a,b,n])=>{
    const x=[50+9*n,139-9*n,57+7*n][a],y=a===2?200+7*n:235;
    return [head('磁场与线圈')+rect(x-35,83,35,33,blue,1)+rect(x,83,35,33,clay,1)+words(x+17,105,'N',26,paper)+
      repeat(5,i=>oval(y+i*10,99,13,43,'none',earth,2))+line(y,142,y+40,142,teal,3,b?'12 8':'')+track(2,n,10),
      '第 '+n+' 格，'+['靠近','远离','共移'][a]+'。'+(a===2?'本例穿过线圈的磁场不变。':b?'回路断开，不形成持续电流。':'运动中穿过线圈的磁场变化，回路闭合时产生感应电流。')+(b?'本次断开。':'本次闭合。')];
  }];
  const powerEff=()=>['同一提升任务有用功60 J。改变输入功和用时，检查如何分别提高有用功率与机械效率。',[R('输入功',60,150,100,'J',5),R('用时',2,12,6,'s')],([a,t])=>[
    head('有用功固定 60 J')+tag(62,69,'有用功率',105)+rect(126,54,200*2/t,27,blue,3)+tag(62,126,'效率',106)+bar(126,111,200,60,a,teal,fog,27)+
    words(180,174,fmt(60/t)+' W · '+fmt(6000/a)+'%',243),
    '功率 60 ÷ '+t+' ≈ '+fmt(60/t)+' W，效率 60 ÷ '+a+' ≈ '+fmt(6000/a)+'%。省时和减少额外功不是同一指标。']];
  const errorBands=()=>['颜色读数带有示意误差。拖动第二条 pH 估读值和共同误差，观察区间是否重叠。仅作分辨能力比较，不代表实际仪器精度。',[R('乙估读',5,9,7.5,'',.1),R('误差',.1,1,.5,'',.1)],([b,d])=>[
    head('示例记录 · 甲为 7')+repeat(2,i=>{const n=i?b:7,x=180+45*(n-7);return line(x-45*d,71+64*i,x+45*d,71+64*i,i?teal:blue,14)+pin(x,71+64*i)+words(x,108+i*64,fmt(n-d)+' ～ '+fmt(n+d),126)}),
    '乙 '+b+'，误差各 ±'+d+'。'+(round(abs(b-7))>2*d?'区间分开，可以比较。':'区间接触或重叠，不能据此确定严格先后。')]];
  const dissolvingRate=()=>['甲、乙各有十份糖，最终都完全溶解。切换进度与乙杯记录的完成时间。直线只连接示例趋势，真实过程未必匀速。',[R('经过',0,10,4,'格'),R('乙完成时间',3,10,5,'格')],([t,b])=>[
    split('甲 · 8 格完成','乙 · '+b+' 格完成')+repeat(2,i=>{const x=92+178*i,v=Math.min(10,10*t/(i?b:8));return cup(x,148,113,64,sky)+grains(x,146,Math.round(10-v))+words(x,61,'溶入约 '+fmt(v),125)})+track(0,t,10),
    '经过 '+t+' 格。乙 '+b+' 格完成，甲8格完成。'+(t>=Math.max(b,8)?'都溶完了。':'至少还有一杯未完成。')+'这组数据不能确定最终最多能溶多少。']];
  register([
    ["science.control-variables","为公平比较只改一个条件","判断一个条件的影响，应让比较对象的其他相关条件尽量相同，用同一方法记录结果。多个条件一起变化，不能只归因于其中一个。",'oneFactor','公平比较',['材料','时长','方向'],[['纸','布'],['5分钟','10分钟'],['水平','倾斜']],[1,0,1]],
    ["science.read-temperature-scale","按最小分度读取温度","均匀刻度上，相邻两个标数的差除以中间小格数就是每格的值。测长度用两端读数相减，不能把末端读数一律当长度。",'scales','温度',10,20,'℃',10,6],
    ["science.shadow-observation","通过影长记录太阳位置变化","光在同种均匀介质中沿直线传播。物体挡住光会产生影子，影子的大小和方向取决于光源、物体和屏的位置。",'sunStick','太阳高度',40],
    ["science.r835.001","喷气推力与运动变化","气球向后推出空气，空气同时给气球向前的推力。喷气停止，推力消失，已经运动的气球还能继续前进一段。判断是否加速，可以比较相同时间内走过的路程。",'equalFrames','喷气车位置',0],
    ["science.r835.002","叶缘与叶脉的辨认","叶片的边叫叶缘，有的平滑，有的像小锯齿。叶片上像小路一样分开的纹路叫叶脉。看叶子时，可以把边缘和纹路分开说。",'leafTraits','叶缘与脉络',1],
    ["science.r835.003","水钟的刻度与流量","每分钟流进接水杯的水一样多，就能用流入的水量计时。杯子上下同样粗时，相等的水量会使水面上升相同的高度。水流越来越慢，等高的刻度就不再代表相同的时间。",'waterClock','时间刻度'],
    ["science.r835.007","中间齿轮与传动方向","从同一侧观察，每经过一对直接啮合的外齿轮，转向就改变一次。三个轮子依次啮合，首轮和末轮就同向。研究中间轮大小的影响时，应保持首轮、末轮及输入圈数相同，比较实际记录。",'gears','中间轮'],
    ["science.r835.008","小灯泡的两个连接点","小灯泡有两个互相隔开的金属连接点，底部的小金属点和侧面的金属壳。电流通过一个连接点进入灯丝，从另一个连接点流出，才能让完好的灯丝发光。",'lowLoop','灯泡',0],
    ["science.r835.009","开关触点与通路","开关闭合时，金属片把两个接点连起来。开关断开时，接点之间出现空隙。只有一条通路的电路中，开关放在灯泡前或灯泡后，都能控制这盏灯。",'lowLoop','开关位置',1],
    ["science.r835.010","暗盒里的导通关系","在只含完好导线和接线柱的暗盒中，如果甲与乙之间能通电，乙与丙之间也能通电，那么甲与丙之间同样有通路。通电只能说明有路径，无法据此画出唯一的内部走线。",'darkBox','暗盒'],
    ["science.r835.011","导体检测中的接触问题","低压检测电路中，容易让电流通过的材料能使小灯发光。接触不紧、表面有绝缘层也可能使灯不亮。比较材料前后，都要检查检测器本身能否正常工作。",'oneFactor','导电记录',['接触','样品','检测器'],[['紧贴','松开'],['同一处','另一区'],['正常','未验']],[1,0,1]],
    ["science.r835.012","开关中的导体与绝缘体","开关里需要接通电流的部位常用金属，手按的外壳常用塑料。选择材料时要先看这个部位需要让电流通过，还是把手和导电部位隔开。",'lowLoop','触点材料',2],
    ["science.r835.013","清水和杯子的颜色","少量清水看起来没有颜色。隔着彩色的杯子看，水有时也像是彩色的。把同一份水换到无色透明的杯子里，能帮助分清颜色来自哪里。",'colorCup','水色'],
    ["science.r835.015","天平的高低与轻重","两边一样长的天平先调平。把物品分别放在两边的盘中，静止后，较重的一边低，较轻的一边高。两边平衡时，盘中物品一样重。",'balanceBeam','天平'],
    ["science.r835.016","测量单位越长，所需个数越少","量同一条边，用短木棒，要摆的根数多。换成长木棒，要摆的根数就少。比较两条边谁长，要用一样长的木棒量，再比根数。",'unitsLength','单位'],
    ["science.r835.017","磁铁的外形与安装","环形磁铁中间有孔，能套在合适的杆上。蹄形磁铁像字母U，两端靠得近。条形磁铁又直又长，能放进细长的直槽。",'magFit','外形'],
    ["science.r835.018","透明、半透明与不透明","隔着透明材料能看清物体的细节。半透明材料让部分光透过，却常把光散开，看不清后面的细节。不透明材料挡住光，不能透过它看见物体。",'clearPanel',1],
    ["science.r835.019","空气质量与容器的称量","用同一个带阀硬瓶称量，瓶子外形不变，增加的质量就来自多装进去的空气。换了瓶子或盖子，要先扣掉这些部件的质量差。",'airWeigh','容器差',3],
    ["science.r835.021","茎里的输水通道","茎里面有把水送到叶等部位的通道。带颜色的水沿这些通道向上移动时，茎的横切面可能出现着色的小点，纵切面则可能出现延伸的细线。",'stemTransport','水的方向',0],
    ["science.r835.022","叶片排列与受光","同一株植物的叶子朝不同方向伸展，可以减少彼此遮挡，让更多叶面接收到光。比较排列的影响时，叶片大小、数量和光照方向也要相同。",'canopy',4],
    ["science.r835.023","反光标志与照明方向","反光标志要受到光的照射才能把光反射出去。有些标志能把较多的光沿接近来光的方向送回去。靠近光源的人看它很亮，站在侧面的人却未必觉得一样亮。",'lightPath','反光标志',0],
    ["science.r835.024","弦、鼓面和空气柱的振动","拨弦时弦振动，敲鼓时鼓面振动，吹笛时管里的空气柱振动。找主要发声部位，可以看限制哪一部分的振动会让声音发生明显变化。",'table','发声位置',['弦乐器','管乐器'],['部位','对应变化'],[['振动的弦','弦长变化'],['空气柱','柱长变化']],0,0,'鼓主要看鼓面振动。'],
    ["science.r835.025","物体移动时像与物体的距离","在平面镜的对称模型中，物体与像到镜面的距离相等。镜子不动，物体沿垂直镜面的方向靠近1米，像也向镜面靠近1米，两者之间的距离缩短2米。",'mirrorMove','镜面'],
    ["science.r835.026","八颗行星的排列顺序","从离太阳最近到最远，依次是水星、金星、地球、火星、木星、土星、天王星、海王星。示意图上的行星大小和间隔可能经过调整，判断轨道顺序要从太阳向外看。",'planets',4],
    ["science.r835.027","太阳东升西落与自转方向","地球自西向东转，站在地面上看，太阳一天中在天空里总体从东往西移动。用固定光源和转动的地球仪，可以同时解释当地的昼夜变化和太阳的视运动。",'table','地球朝向',['实际自转','假设反转'],['转向','太阳视运动'],[['自西向东','东升西落'],['自东向西','西升东落']],0,0,'固定一个栏目再换一行。'],
    ["science.r835.028","同温的金属和木头为何手感不同","室内的金属和木头温度都比手低时，金属通常能更快地带走手上的热量，摸起来更凉。手的感觉与热量传递的快慢有关，物体摸起来更凉，实际温度未必更低。",'oneFactor','同温传热',['材料','初温','接触时间'],[['金属','木头'],['同温','不同温'],['相同','更长']],[1,1,0]],
    ["science.r835.029","轮轴省力与手移动的距离","轮和轴固定在一起时，转过的圈数相同，轮缘走过的路程比轴表面的长。用大轮带小轴可省力，但手要移动更远。比较时要保持轴粗细、负载和摩擦情况相同。",'axle','轮轴省力',6],
    ["science.r835.030","跨越180°经线的经度差","沿同一纬线跨过180°经线，可以把起点和终点分别到180°经线的角度相加。靠近本初子午线时，跨越0°经线的较短弧段可用两地经度数值相加。先确定跨过哪条经线，再选算法。",'meridian','经度差'],
    ["science.r835.031","二歧检索表的分支条件","同一分支的两种描述要互相排斥，并合起来覆盖这一步的所有候选。先用一对特征把对象分开，再在每个分支内继续比较。未观察到某结构，不等于确认没有这种结构。",'filter','二歧检索',['甲长圆','乙短圆','丙短尖'],'短叶',[1,2],'圆叶尖',[0,1],0],
    ["science.r835.032","自花传粉与异花传粉","按照花粉的起点和落点来分，一朵花的花粉传到同一朵花的柱头上是自花传粉，传到另一朵花的柱头上是异花传粉。风和昆虫都可能是传粉媒介。花粉到达柱头后还要经历后续过程，才能完成受精。",'pollination','同种花',1],
    ["science.r835.033","胚根、胚芽与幼苗","菜豆种子萌发时，胚根通常先突破种皮，发育成根。胚芽发育成茎和叶，子叶储存的养分支持早期生长。能看到根而暂时看不到绿色叶片，也可能已经萌发。",'growth','菜豆幼苗',2],
    ["science.r835.034","孢子植物与种子植物的区分","苔藓和蕨类都靠孢子繁殖，不能只凭孢子把它们分开。蕨类有真正的根和输导组织。松树等裸子植物的种子没有果皮包被，也属于种子植物。",'table','植物检索',['松','蕨'],['证据','繁殖'],[['种鳞可见种子','种子'],['孢子囊','孢子']],0,0,'固定一个栏目再换一行。'],
    ["science.r835.035","尿液形成与排出的路径","肾小球的滤过使水和部分小分子进入肾小囊形成原尿。肾小管又将原尿中的大部分水等重吸收回血液。肾形成尿液，输尿管把尿送到膀胱，尿道把尿排出体外。",'pathBio','排出路线',['肾脏','输尿管','膀胱','尿道'],['滤过和重吸收形成尿液','输送尿液','暂时储存','排出']],
    ["science.r835.036","液体压强中的竖直深度","同一静止液体中，某点到自由液面的竖直距离越大，液体产生的压强越大。测量深度要沿竖直方向，不能用到杯底的距离或沿斜壁的长度代替。相同深度处，液体向各方向的压强相等。",'fluidHead','竖直深度',0],
    ["science.r835.037","截面变化与流体静压","水在水平管里稳定流动，管道没有分支和漏水，较窄处平均流速较大。按忽略能量损失的模型比较同一流线上的位置，流速大的地方静压较小。若管道高度也有变化，就要另作判断。",'staticFlow',0],
    ["science.r835.038","干路电流与支路测点","并联电路中，电流在分支点分开，在汇合点重新合在一起。量某一支路的电流，要把电流表串在这条支路中。放在分支点之前或汇合点之后，测得的是干路电流。",'branchAmps','测点'],
    ["science.r835.039","闭合电路与感应电流","磁铁沿线圈轴线靠近或离开时，穿过闭合线圈的磁场发生变化，电流计会偏转。磁铁和线圈相对静止，外界磁场可忽略时，没有持续的感应电流。",'induce','感应'],
    ["science.r835.040","功率与机械效率的比较","功率比较做功的快慢，机械效率比较有用功在总功中所占的比例。完成相同的提升任务，时间短意味着有用功率较大，输入总功少才意味着机械效率较高。",'powerEff','比较'],
    ["science.r835.042","紫外线、红外线与大气的作用","平流层臭氧能吸收太阳辐射中的一部分紫外线。地表向外发出红外辐射，二氧化碳等温室气体能吸收并向各个方向发射红外辐射。判断两类环境变化，要先区分辐射的来源和波段。",'table','太阳与地面',['紫外线','红外线'],['关注','资料'],[['臭氧吸收','紫外线强度'],['地表辐射','大气吸收']],0,0,'固定一个栏目再换一行。'],
    ["science.r835.043","蒸腾作用与无机盐的去向","水和溶解在水中的无机盐可以沿导管运输。水到达叶后，大部分通过蒸腾以水蒸气形式散失。无机盐不会随水一起蒸发成水蒸气，其中的一部分留在植物体内参与生长。",'stemTransport','水蒸气与盐',0],
    ["science.r835.044","遗传信息与性状表现","基因是具有遗传效应的DNA片段，一条染色体上通常有许多基因。性状的表现还可能受到环境影响。仅凭两株植物的高度不同，不能断定它们的基因不同。",'dnaMap','遗传'],
    ["science.r835.045","半导体开关和超导线圈","半导体器件可以用电信号控制电流的通断。超导材料在温度、磁场和电流等满足一定条件时，直流电阻可以降为零。利用超导线圈维持强磁场，还要维持相应的工作条件。",'table','器件材料',['半导体','超导体'],['用途','条件'],[['电子开关','可控导电'],['超导线圈','满足超导条件']],0,0,'固定一个栏目再换一行。'],
    ["science.r835.046","pH试纸与测量精度","只判断明显的酸碱性，可以根据指示剂的颜色判断。要比较差别很小的pH，需选用分辨能力和准确度足够的测量工具，并保持温度等条件一致。显示更多小数位本身不能保证准确。",'errorBands','精度'],
    ["science.r835.047","溶解的快慢与最终能溶的量","在其他条件相同时，适当搅拌能加快白糖在水中的溶解。比较溶解快慢，可以看等量白糖全部溶解各用多久。想知道最多能溶多少，需要在相同温度下比较等量水达到饱和时溶解的糖量。",'dissolvingRate','溶解']
  ],{oneFactor,scales,sunStick,equalFrames,leafTraits,waterClock,gears,lowLoop,darkBox,colorCup,balanceBeam,unitsLength,magFit,clearPanel,airWeigh,stemTransport,canopy,lightPath,table,mirrorMove,planets,axle,meridian,filter,pollination,growth,pathBio,fluidHead,staticFlow,branchAmps,induce,powerEff,dnaMap,errorBands,dissolvingRate});


  // Elementary observation cards retain the same subject, tool or place
  // across frames. Reading a drawing does not imply performing an experiment.
  const dayShadow=()=>['图上左边是西，右边是东。移动太阳到清晨或傍晚的位置，再点小树看看影子伸向哪边。位置只是大致方向。',[C('时段',['清晨','傍晚']),C('显示',['只看太阳','加上树影'],1)],([a,b])=>[
    board(sky)+rect(0,130,360,70,lime,0)+sun(a?50:310,61,1.4)+(b?oval(a?235:125,143,61,10,slate):'')+
    rect(174,87,12,58,earth,4)+dot(180,77,35,teal)+dot(161,86,24,leaf)+dot(200,86,24,leaf)+
    tag(48,177,'西',75)+tag(311,177,'东',73),
    (a?'太阳在西边。':'太阳在东边。')+(b?'影子大致向'+(a?'东。':'西。'):'打开树影看看。')+'太阳和影子在树的不同侧。']];
  const penPot=()=>['看笔筒拆开时的底、筒身和小隔板。点选一个部件，再合起来对照连在哪里。这里只改图上的标注。',[C('标注',['筒身和底','隔板和内壁']),C('草图',['拆开','合起'])],([k,a])=>{
    const y=a?132:160;
    return [head('笔筒草图')+oval(119,y,67,19,peach,earth,2)+path('M52 75V132Q119 168 186 132V75Z',sky,slate,2)+oval(119,75,67,20,paper,teal,2)+
      line(85,67-(1-a)*24,154,85-(1-a)*24,clay,7)+arrow(221,k?74:139,k?154:185,k?85-(1-a)*24:y,rose,3)+tag(281,k?74:139,k?'隔板边':'接底处',114),
      (a?'合起来看。':'分开看各部分。')+(k?'短隔板的边要接到筒身内侧。':'筒身下边和底板对齐。')+'图上要标明连接处。'];
  }];
  const compareEnds=(name,q)=>['用相同方格作尺子。移动下面的物品，也能改变它本身的长度。分别看左端、右端和两端之间的格数。',[R('下方起点',0,5,3,'格'),R('下方长度',2,8,q,'格'),C('标记',['右端','完整长度'])],([a,n,k])=>[
    head(name)+frame(27,47,299,104,13,4)+repeat(2,i=>{const x=27+23*(i?a:1),w=23*(i?n:6),y=64+i*52;
      return rect(x,y,w,23,i?teal:plum,7)+(k?words(x+w/2,y+17,i?n:6,w,paper):pin(x+w,y+12))})+track(0,a,5),
    '上面长6格。下面从第 '+a+' 格到第 '+(a+n)+' 格。'+(k?'下面长 '+n+' 格，'+(n===6?'一样长。':n>6?'下面长。':'上面长。'):'只看哪一端靠右，还不能知道谁更长。')]];
  const boxFit=(name,q)=>['图中物品保持直立，要从开口穿过。试着改开口，再选原物或更小的物品复查。示意要求两边都留缝，大小正好相等不算。',[R('开口',2,8,q,'格'),C('复查',['原物宽5格','换成宽3格']),C('位置',['准备','试取'])],([n,k,a])=>{
    const w=k?3:5,pass=w<n;
    return [head(name)+rect(54,89,252,76,sky,7)+line(54,89,180-n*13,89,slate,7)+line(180+n*13,89,306,89,slate,7)+
      rect(180-13*w,a?pass?44:98:117,26*w,36,a&&!pass?clay:teal,5)+words(180,187,a?pass?'可通过':'没有余量':'还没试取',234),
      '开口 '+n+' 格，物品宽 '+w+' 格。'+(a?pass?'两边有空。':'两边没有足够空隙。':'试一试再判断。')+(k?'物品换小了，不能说明原物也能拿出。':'核对的是原来物品。')];
  }];
  const budTime=(name,q)=>['拖到同一颗芽的不同记录日。打开下部示意图，对照芽最初连在哪里。只凭最后一张小苗图能判断来源吗？',[R('记录',1,4,2,'次'),C('来源',['种子','块茎芽眼'],q),C('观察',['只看上方','完整记录'],1)],([n,k,m])=>{
    const y=128-19*n;
    return [head(name)+rect(13,121,334,41,sand,4)+line(129,138,129,y,forest,5)+leafShape(129,y+4,-62,n*.24)+leafShape(129,y+11,61,n*.18)+
      (m?k?oval(129,140,58,19,clay)+dot(130,125,7,teal)+dot(93,137,4,earth):oval(129,140,16,11,earth):rect(12,121,336,43,fog,1))+
      tag(267,84,'记录 '+n,126)+track(0,n-1,3),
      '第 '+n+' 次，'+(n===1?'刚见小芽。':'叶片逐渐长大。')+(m?'可见下部与'+(k?'块茎相连。':'种子相连。'):'下部未显示，不能只凭苗判断来源。')+'当前档案为'+(k?'块茎。':'种子。')];
  }];
  const invertedCup=()=>['只读三张已有的课堂演示图。向后拖动，对照杯口的纸片和水分别在什么时候发生变化。',[R('图片',1,3,1,'张'),C('重点',['纸片','杯里的水'])],([n,k])=>[
    head('倒扣杯子 · 第 '+n+' 张')+path('M99 130V55H233V130','none',slate,4)+rect(102,n===3?97:58,128,n===3?31:70,k?blue:sea,1)+
    place(163,n===1?131:n===2?143:170,rect(-83,-3,166,7,k?slate:clay,2),1,n===1?0:8)+
    (n===1?'':repeat(n===2?2:6,i=>dot(198+i*15,136+10*(i%3),5,blue)))+tag(297,76,k?'看水':'看纸',89),
    '第 '+n+' 张。'+(k?['没看到水滴。','开始有水滴。','杯里的水减少。']:['纸片贴近杯口。','纸片一边离开。','纸片已经落下。'])[n-1]+'第一张不能替后面的记录作证。']];
  const wheelsFit=()=>['观察轮轴装配图。切换间隙、车轮能否转动，再拖动示意车轮走过的圈数。只看模型是否具备转动条件。',[C('车轮',['可转动','被固定']),C('轮与车身',['留空','卡住']),R('尝试转动',0,360,80,'°',10)],([a,b,n])=>{
    const ok=!a&&!b;
    return [head('车轮与车身')+rect(51,b?88:55,256,b?56:29,teal,8)+line(97,80,97,124,slate,6)+line(256,80,256,124,slate,6)+
      repeat(2,i=>wheel(97+i*159,125,33,ok?n:0))+(a?line(95,125,123,87,rose,8):'')+track(2,n,360),
      '尝试转 '+n+'°。'+(a?'轮被固定。':'轴处可转。')+(b?'车身卡住轮子。':'间隙足够。')+(ok?'本例能随操作转动。':'需要改动。')];
  }];
  const cloudView=()=>['观察站的位置不变。拖动云在第一张和第二张记录中的位置，用两座塔来说明它看起来往哪边移。',[R('先前',0,6,1,'格'),R('后来',0,6,4,'格')],([a,b])=>[
    board(sky)+repeat(2,i=>rect(75+i*189,92,25,74,slate,3)+words(88+i*189,188,i?'乙塔':'甲塔',90))+
      fade(.45,cloud(42+46*a,39,.95,plum))+cloud(42+46*b,79,1.03)+vector(42+46*a,20,(b-a)*46,0,clay,2),
    '前图第 '+a+' 格，后图第 '+b+' 格。'+(b===a?'位置一样。':b>a?'画面向右。':'画面向左。')+'只能根据图上的参照说位置变化。']];
  const bagShape=()=>['图画里是同一个袋子。调里面空气的多少，看外形，再遮住空气记号。小点只标空气存在，不表示真实粒子。',[R('空气',0,6,3,'份'),C('观察',['看外形','加上记号'])],([n,k])=>[
    head('袋子怎样鼓起来')+oval(180,102,106,7+n*8,sky,blue,3)+
      path('M283 100L324 81V120Z',sky,blue,2)+(k?repeat(n,i=>dot(117+i*25,102+6*sin(i*45),5,teal)):'')+track(0,n,6),
    '图上有 '+n+' 份空气。'+(k?'小点是说明记号。':'只看外形。')+(n?'袋子鼓起，里面的空气占地方。':'示意袋子扁下来了。')]];
  const cupWidth=(name)=>['把第一只杯里的水全部换到直壁新杯。两只杯的前后宽度相同。调节新杯左右宽度，数格子检查水量是否变化。',[R('水量',3,12,8,'格'),R('新杯宽',2,6,3,'格')],([v,w])=>[
    split('原杯宽4格','新杯宽'+w+'格')+repeat(2,i=>{const x=92+178*i,b=i?w:4;return cup(x,156,18*b,15*v/b,sea)+frame(x-9*b,66,18*b,90,b,6)+words(x,183,'高 '+fmt(v/b)+' 格',140)}),
    name+'。原有 '+v+' 格水，换到 '+w+' 格宽的杯里。'+(w===4?'一样高。':w>4?'更宽，水面较低。':'更窄，水面较高。')+'没有洒出或添水，量不变。']];
  const pushBox=()=>['把人放到箱子的左边或右边，再选择推或拉。用箭头看人对箱子的作用方向。图里没有给出箱子最后会不会动。',[C('站位',['左侧','右侧']),C('动作',['推','拉'])],([a,b])=>{
    const s=a?-1:1,x=180-s*112;
    return [head('人和箱子')+deck(154)+avatar(x,121,teal,2,1.4)+rect(130,86,100,67,sand,3,earth)+
      line(x+25*s,122,180-50*s,113,plum,5,b?'5 3':'')+vector(180,71,(b?-1:1)*93*s,0,clay,4)+choose(['推','拉'],b,1),
      '人在箱子'+(a?'右边':'左边')+'，'+(b?'拉向自己。':'推离自己。')+'作用方向向'+(a===b?'右。':'左。')];
  }];
  const weatherIcons=()=>['把一张记录里的树叶和雨点分开看。改变能看到的线索，检查一天能不能同时记下两种天气。',[C('风的线索',['未见','旗子飘动'],1),C('雨的线索',['未见','有雨点'])],([a,b])=>[
    board(sky)+line(85,158,85,32,slate,4)+path(a?'M85 33Q101 25 119 37T162 35V65Q149 81 118 68T85 65Z':'M85 33L109 54L94 102Z',clay)+cloud(245,49,1.62,b?slate:paper)+
      (b?repeat(20,i=>line(180+31*(i%5),81+19*Math.floor(i/5),175+31*(i%5),91+19*Math.floor(i/5),blue,3)):'')+
      tag(90,177,a?'记风':'风待查',144,a?mint:fog)+tag(267,177,b?'记雨':'雨待查',144,b?mint:fog),
    (a?'有风的线索。':'没画出风的线索。')+(b?'有雨的线索。':'没画出雨点。')+'两种可以一起记录，没画出来不等于全天没有。']];
  const expansion=()=>['同一根金属条的三个时刻，受热后伸长程度已放大。移动尺子的零点，看为什么要用相同起点测量。',[C('记录',['开始','受热','冷却后'],1),R('尺子错开',0,3,1,'格')],([n,k])=>[
    head('金属条 · 同一根')+rect(29,66,n===1?255:221,26,n===1?clay:slate,3)+
      repeat(16,i=>line(29+(k+i)*17,109,29+(k+i)*17,128,slate,1.5))+tag(88,150,k?'起点错开':'零点对齐',135)+track(1,k,3,184,151,142),
    ['原长记录。','此时变长。','示意回到原长。'][n]+'尺子偏 '+k+' 格，'+(k?'先把零点和起点对齐。':'可以比较同一端的位置。')]];
  const podParts=()=>['点选打开的豆荚或内部的豆粒。拖动豆粒数，观察哪部分在外、哪部分在内。',[C('寻找',['果皮','种子']),R('里面有',1,6,4,'粒')],([k,n])=>[head('豆荚剖面')+tap(0,0,oval(180,102,152,50,k?mint:leaf,forest,3))+repeat(n,i=>tap(0,1,dot(180+(i-(n-1)/2)*43,102,18,k?sand:teal,earth,2)))+track(1,n-1,5),n+' 粒豆。'+(k?'里面的每一粒豆都是种子。':'外面的荚壁是果皮。')]];
  const wireLayers=()=>['观察课堂导线的横切面。点外层或内芯，比较材料检测记录。只读示意图，不接触家庭电路。',[C('部位',['内芯','外层']),C('样本',['导体在内','交换材料'])],([k,j])=>[
    head('导线剖面')+tap(0,1,dot(99,111,66,j?clay:teal,k===1?orange:ink,4))+tap(0,0,dot(99,111,32,j?teal:clay,k===0?orange:ink,4))+
      tag(263,81,k?'外层':'内芯',139)+tag(263,133,k===j?'可导电':'绝缘材料',149,k===j?peach:mint),
    (k?'外层':'内芯')+(k===j?'检测为可导电。':'为绝缘材料。')+(j?'交换后不符合所需分工。':'内芯导电，外层隔开。')]];
  const breatheOxygen=()=>['两种气体图各画100格。点选吸入和呼出示例，再切换只看氧或全部格子。比例用于读图，实际随条件改变。',[C('记录',['吸入','呼出'],1),C('突出',['只看氧','全部成分'])],([a,b])=>{
    const n=a?16:21;
    return [head('每百份中的氧')+repeat(100,i=>rect(31+i%10*14,44+Math.floor(i/10)*14,13,13,i<n?teal:b?sky:fog,1))+tag(265,83,'氧 '+n,135,mint)+
      tag(265,138,b?'其他 '+(100-n):'只标绿色',142,sky),
      (a?'呼出':'吸入')+'示例有 '+n+' 份氧。'+(b?'还有 '+(100-n)+' 份其他气体。':'绿色表示氧。')+'呼出气体中的氧没有全部消失。'];
  }];
  const carDistance=()=>['小车长 3 格，从后端对准0出发。分别改变起、终点所用的记号。检查换一个端点时，“走过的距离”怎样被多算或少算。',[R('真实移动',2,10,6,'格'),C('起点',['车尾','车头']),C('终点',['车尾','车头'],1)],([d,a,b])=>[
    head('同一小车 · 前后端')+repeat(2,i=>{const x=37+i*d*21;return fade(i?1:.58,rect(x,61+i*51,63,25,teal,4)+pin(x+63*(i?b:a),74+i*51))})+
      repeat(14,i=>words(37+i*21,159,i,19,ink,12))+track(0,d-2,8),
    '记录差 '+(d+3*b)+' − '+(3*a)+' = '+(d+3*b-3*a)+' 格。'+(a===b?'两次同一端。':'真实移动 '+d+' 格，两次标记不同。')]];
  const compress=()=>['对比相同起始容积下的空气和水示意图。选择是否漏出，再比较读数变小的可能解释。图只代表观察结果，不进行加压操作。',[C('材料',['空气','水']),C('记录',['密闭','有漏出']),R('变化阶段',0,5,3,'格')],([a,b,n])=>{
    const h=10-(a&&!b?0:n);
    return [head('容积记录 · 起始10格')+rect(23,77,306,54,ice,4,slate)+rect(24,78,30*h,52,a?sea:sky,1)+
      repeat(10-(b?n:0),i=>dot(39+i*30*h/(10-(b?n:0)),103,4,blue))+rect(24+30*h,67,9,75,earth,3)+
      words(181,160,h+' 格',140)+track(2,n,5),
      (a?'水。':'空气。')+'第 '+n+' 格，体积读数 '+h+'。'+(b?'有漏出，不能只归因于压缩。':a?'水在此图中近似不变。':'空气在密闭示例里可占更小空间。')];
  }];
  const bendLength=()=>['沿等半径的弧线铺细线，再展开到刻度上。比较弦和弧。图上半径3厘米，刻度只量图上长度。',[R('圆弧角度',30,180,120,'°',10),C('测量',['两点直线','沿弧线'],1)],([n,k])=>{
    const l=k?3*rad(n):6*sin(n/2),x=182-42*cos(n),y=109-42*sin(n);
    return [head('细线量图上弯路')+path('M140 109A42 42 0 0 1 '+x+' '+y,'none',k?teal:slate,k?5:2)+line(140,109,x,y,k?slate:clay,k?2:4)+
      line(37,146,37+28*l,146,teal,6)+repeat(11,i=>line(37+i*28,151,37+i*28,163,ink,1)+words(37+i*28,183,i,25)),
      n+'°，'+(k?'沿弧':'直连端点')+'约 '+fmt(l)+' cm。直线只量两点间距离，不能代替弯路。'];
  }];
  const freezing=()=>['固定100格相同质量的水，拖动结冰程度。示意完全结冰后体积约增加9%，比较物态和量筒读数。',[R('结冰质量比例',0,100,60,'%',10),C('看什么',['体积','质量比例'])],([n,k])=>[
    head(k?'质量总量不变':'示意体积变化')+repeat(2,i=>{const x=91+i*178,v=i?n:0;return rect(x-58,43,116,118,paper,3,slate)+rect(x-55,59+v,110,100-v,sea,0)+rect(x-55,59-v*.09,110,1.09*v,sky,0)+
      words(x,184,k?'冰 '+v+'%':fmt(100+.09*v)+' 格',142)}),
    '结冰部分占 '+n+'%，'+(k?'剩下液态水质量占 '+(100-n)+'%。':'总体积约 '+fmt(100+.09*n)+' 格。')+'这里比较的是物态变化。']];
  const noteSize=(name,k)=>['拖动发声部分的有效长度，比较同条件下的振动快慢。目标取 6 格。图用间隔演示相对快慢，全程无声，刻度不对应乐曲。',[R('有效长度',3,12,8,'格'),C('其他条件',['相同','也改变了'])],([n,j])=>[
    head(name)+rect(28,68,23,62,slate,2)+rect(51,83,23*n,12,k?sky:sand,4,earth)+line(189,46,189,114,teal,2,'4 3')+
      repeat(Math.round(48/n),i=>dot(39+273*i/Math.round(48/n),142,5,j?slate:teal))+track(0,n-3,9),
    '长度 '+n+' 格，'+(j?'其他条件也变，不能只按长度判断。':n===6?'达到目标长度，仍需复查。':n<6?'比目标短，振动通常较快。':'比目标长，振动通常较慢。')]];
  const countMinute=(name,unit,a)=>['对比同口径已有记录。改变计数和观察秒数，再统一为每分钟的平均次数。不是对个体状况的评价。',[R('记录次数',1,50,a,'次'),R('观察',10,120,30,'秒',10),C('口径',['本段','折合每分钟'])],([n,t,k])=>[
    head(name)+dot(83,104,58,paper,slate,2)+repeat(12,i=>dot(83+49*sin(30*i),104-49*cos(30*i),2,teal))+line(83,104,83+43*sin(6*t),104-43*cos(6*t),clay,3)+
      tag(248,78,t+' 秒',168)+tag(248,133,fmt(k?n*60/t:n)+(k?' 次每分':' 次'),181,mint)+track(1,t-10,110),
    unit+' · '+n+' 次，用时 '+t+' 秒。'+(k?'每分钟平均约 '+fmt(60*n/t)+' 次。':'时长不同时不能直接比较总数。')]];
  const hatching=()=>['调节同一枚卵最后一次未孵出的时刻与首次已孵出的时刻。比较能确定的时段和不能确定的准确时刻。',[R('最后未孵',1,7,2,'时'),R('首次已孵',2,8,6,'时')],([a,b])=>[
    head('观察时刻与发生时段')+line(34,116,326,116,slate,2)+line(34+(a-1)*41,116,34+(b-1)*41,116,a<b?teal:rose,6)+
      oval(34+(a-1)*41,71,18,21,ivory,clay)+repeat(5,i=>dot(34+(b-1)*41+(i-2)*9,97+4*sin(i*82),6,earth))+
      repeat(8,i=>words(34+i*41,145,(i+1)+'时',39))+words(180,181,a<b?'只能圈出时段':'两项记录冲突',257),
    '未孵 '+a+' 时，已见蚁蚕 '+b+' 时。'+(a<b?'孵化发生在前者之后、不晚于后者，两次相隔 '+(b-a)+' 小时。':'请核对先后顺序。')]];
  const sundial=(name,q)=>['示意日晷只标出9、10、11时三条已知影线，并故意保留不等间隔。转动影线，检查能估到哪一段。比较底盘方向改变后原标记能否沿用。',[R('影线方向',-50,50,q,'°',5),C('底盘',['原位','转过20°'])],([a,k])=>{
    const f=(u,r)=>[180+r*sin(u),150-r*cos(u)],u=a-k*20;
    return [head(name)+repeat(3,i=>{const b=[-50,-10,50][i]+k*20;return line(180,150,...f(b,76),slate,2)+words(...f(b,96),9+i+'时',51)})+
      arrow(180,150,...f(a,77),clay,4)+dot(180,150,9,ink)+track(0,a+50,100),
      '影线 '+a+'°。'+(k?'底盘已转向，需要重新核对标记。':u===-50?'在9时线。':u===-10?'在10时线。':u===50?'在11时线。':u< -10?'估在9至10时。':'估在10至11时。')+'角度平分未必是时间平分。'];
  }];
  const resource=(name,item,unit,first)=>['甲方案固定。调节乙方案用掉的“'+item+'”和提供的服务量，比较总消耗与每份平均消耗。假设服务质量相同，所有数字均为图示例子。',[R('乙消耗',1,40,first-2,unit),R('乙服务量',1,10,4,'份')],([n,m])=>{
    const x=n/m,y=first/5;
    return [head(name)+repeat(2,i=>{const a=i?n:first,b=i?m:5,h=65+i*54;return tag(43,h,label(i),50,sky)+rect(79,h-10,180,20,fog,5)+rect(79,h-10,4.5*a,20,i?teal:blue,5)+repeat(b-1,j=>line(79+4.5*a*(j+1)/b,h-10,79+4.5*a*(j+1)/b,h+10,paper,1.5))+words(302,h+5,b+' 份',75)})+
      words(180,154,'甲每份 '+fmt(y)+unit+' · 乙每份 '+fmt(x)+unit)+track(0,n-1,39),
      '甲 '+first+' ÷ 5 = '+fmt(y)+unit+'；乙 '+n+' ÷ '+m+' ≈ '+fmt(x)+unit+'。按每份服务看，乙消耗'+(x===y?'相同。':x<y?'更少。':'更多。')+(m!==5?'总服务量不同，不能只看总消耗。':'服务量相同。')];
  }];
  register([
    ["science.r835.048","早晚的太阳和影子朝向","晴天，太阳在小树的一边，树影就落在另一边。早晨太阳刚升起时，树影大致朝西。傍晚太阳快落下时，树影大致朝东。",'dayShadow','太阳'],
    ["science.r835.049","一件物品里的几种金属","铁、铝和铜都是金属。一件物品的不同部分可以用不同的材料做。",'branches','材料标签',['金属','其他'],[['铜线',1],['塑料壳',2],['铁片',1]]],
    ["science.r835.051","从笔筒草图看连接位置","画笔筒时，画出各个部分，再用线指到它们相连的地方，写清哪里要连在一起。",'penPot','连接'],
    ["science.r835.052","摆放的位置和物品的长短","两根直条并排放，两头都对齐就一样长。把整根直条往前移，它的长短不会变。",'compareEnds','比长度',5],
    ["science.r835.053","盒子改好后还要试取","要看盒子里的东西好不好拿，先找出卡在哪里。改一处后，再拿原来的东西试一次。",'boxFit','取物口',5],
    ["science.r835.054","顺着叶柄找叶片","有些叶子有细细的叶柄。从茎上顺着一根叶柄往外看，能找到它连着的叶片。",'leafStudy','枝条',1],
    ["science.r835.055","从新叶看生长环境","想知道一株植物能不能在这里生长，可以连续看看它有没有长出新叶，还要记下这里的水和光。",'archive','同一株植物','光照记录','水边受光','连续观察','陆续长出新叶','所有水边植物相同'],
    ["science.r835.056","倒杯记录里的先后变化","看倒扣杯子的演示，要分清纸片和水先后有什么变化。刚开始没漏水，不等于一直没漏水。",'invertedCup','先后'],
    ["science.r835.057","新芽长成了什么","盯着同一个小芽看几天，能看到它怎样变化。有的芽慢慢张开，露出小叶子。",'budTime','新芽',0],
    ["science.r835.058","车轮要能转动","玩具车的轮子装好后还要能转。车身紧紧夹住轮子时，轮子就转不动了。",'wheelsFit','车轮'],
    ["science.r835.060","云在两座塔之间的位置","站在同一处，选好不动的标记。看同一朵云先后在哪个标记上方，就能说清它看起来往哪边移。",'cloudView','云'],
    ["science.r835.061","空气占地方的证据","空气通常没有颜色。袋子里装进空气，袋子会鼓起来。看不见空气，也能看到它让袋子变了样。",'bagShape','空气'],
    ["science.r835.062","水的形状和水的多少","清水会流动。把水从一个杯子倒进另一个形状不同的杯子，水的形状会跟着变。水没有洒出或留下时，水的多少不变。",'cupWidth','换杯比较'],
    ["science.r835.063","同一只箱子上的推和拉","把面前的箱子往远处送，可以用手推。抓住把手把箱子往身边带，是在拉。",'pushBox','推拉'],
    ["science.r835.064","从一团泥到小泥人","地里原有的黏土来自自然。人把黏土捏成小泥人，小泥人就是人做出来的物品。",'pathBio','泥塑',['泥土','泥团','小泥人'],['天然原料','整理成团','按想法制作']],
    ["science.r835.065","从滚动到停下","手推球，能让球滚动。手挡住滚来的球，也能让球停下。要看用力前后球怎样动。",'equalFrames','小车滚动',1],
    ["science.r835.066","一块草地上的不同住客","同一块草地上能有植物、动物和人。记清谁在哪里活动，才能看出它们有没有用到同一处地方。",'branches','校园草地',['人','动物','植物'],[['同学',1],['小鸟',2],['草',3]]],
    ["science.r835.067","一天能有两种天气记号","同一个时候可以既有风又有雨。看到哪些天气现象，就把相应的记号都记下来。",'weatherIcons','天气图'],
    ["science.r835.068","金属条变长后还能缩回","在一定温度范围内，同一根金属条受热会变长，冷却后又变短。用同一把尺对着同一起点看，细小变化也能比较。",'expansion','冷却'],
    ["science.r835.069","从屋顶滑落找改进办法","模型的屋顶滑落，先看屋顶和墙顶在哪里接不上。改好这处连接，再按原来的办法试一次。",'oneFactor','模型屋顶',['接合','负载','试法'],[['接不上','牢固'],['相同','加重'],['相同','改变']],[1,1,0]],
    ["science.r835.070","果实外面的果皮和里面的种子","豆荚是豆类植物的果实。剥开的豆荚外壳是果皮，里面一粒粒的豆子是种子。",'podParts','豆荚'],
    ["science.r835.072","导线里外两层的材料分工","导线里的金属芯容易导电，外面的绝缘层用不易导电的材料制成。这两部分的用处不同，选材也不同。",'wireLayers','导线'],
    ["science.r835.073","呼出的气体里还有氧气","人在肺里从吸入的空气中得到一部分氧气。通常呼出的气体中氧气所占的部分变小了，仍然有氧气。",'breatheOxygen','氧气'],
    ["science.r835.074","从玻璃瓶追到石英砂","石英砂是制造普通玻璃的原料之一。用合适的回收玻璃代替一部分新原料，可以减少对新原料的需要。",'resource','普通玻璃','新原料','份',12],
    ["science.r835.076","温度不同，种子发芽快慢会一样吗","想看温度对种子发芽快慢的影响，可以把同一批种子分成两组。除了温度不同，水分、空气等条件要尽量相同。",'oneFactor','发芽对照',['温度','种子','时长'],[['凉','暖'],['同批','不同批'],['一样','改变']],[1,1,0]],
    ["science.r835.078","小车前端和后端的读数差","同一辆小车停在同一处，车头和车尾对着的刻度不同。要比较几次滑行的距离，起点和终点都要看车上的同一处标记。",'carDistance','小车'],
    ["science.r835.079","密闭空气的体积变化","空气占据空间。活塞密封良好且出口封闭时，向里推活塞，里面同一团空气占的空间可以变小。",'compress','空气'],
    ["science.r835.081","用细线量弯曲路线的长度","用不易伸长的细线贴合弯线，标记两端，再把这段细线展直，用尺读出两端刻度的差。直接量两端的直线距离会漏掉弯曲的部分。",'bendLength','量弯路'],
    ["science.r835.082","船形与载重的公平比较","同量材料做成不同形状的船，船在进水前能排开的水量可能不同。比较船形对载重的影响，要用相同的砝码和相同的停止标准。",'oneFactor','小船载重',['船形','材料','载重物'],[['扁船','深船'],['同样','增多'],['同样','换物']],[1,0,1]],
    ["science.r835.084","水结冰时占用的空间","通常气压下纯水在约0℃结冰。同样多的水结成冰后占的空间更大，不能把结冰时的体积变化直接当成液态水的热胀冷缩。",'freezing','结冰'],
    ["science.r835.085","自制乐器的音高校准","比较自制乐器与目标音时，要保持演奏条件相同。相同钢尺伸出桌面的部分越短，振动通常越快，音越高。改动后还要复测。",'noteSize','钢尺',0],
    ["science.r835.086","不同时长的计数比较","比较一段时间内事件发生的快慢，要把次数换算到相同时长。每分钟平均次数等于总次数除以记录的分钟数。",'countMinute','同时长','脉搏示例',36],
    ["science.r835.087","栖息地变化与珍稀动物保护","选择保护办法要看动物依赖什么环境、哪里发生了变化。保护食物来源、繁殖场所和连接不同栖息地的通道，都可能帮助动物生存。",'archive','栖息地记录','栖息地图','可用范围','监测记录','动物踪迹','仅看范围定数量'],
    ["science.r835.089","蚕卵孵化的时间范围","蚕从卵中孵出后进入幼虫阶段，刚孵出的幼虫叫蚁蚕。连续观察中，最后一次确认未孵出和第一次发现蚁蚕的时间，可以圈出孵化的时段。",'hatching','蚕卵'],
    ["science.r835.090","摩擦与吸引轻小物体","有些材料摩擦后会带电，能吸引轻小物体。判断吸引现象是否与摩擦有关，要让物体、纸片和距离等条件相同，只改变有无摩擦。",'field',2],
    ["science.r835.091","月球的轨道证据与表面证据","太阳自身发光，月球反射太阳光。月球绕地球运行，是地球的天然卫星。轨道图能说明绕行关系，月面近照能显示表面凹坑。",'archive','月球证据','运行图','绕地球','月面影像','环形山','仅凭亮暗定轨道'],
    ["science.r835.092","日晷刻度的核对与改进","日晷用日影的位置表示时间。检验日晷时要固定地点和朝向，在有阳光的多个时刻将影子指示的时间与钟表读数比较。",'sundial','校准',10],
    ["science.r835.093","淡水份额与节水选择","地球上的水大部分是海水，淡水中又有许多储存在冰川等地方。判断生活中可以节省多少水，要从用水记录中找可避免的消耗。",'resource','节水比较','淡水','升',20],
    ["science.r835.094","云遮太阳与气温变化","云遮住太阳时，到达地面的阳光可能减少。气温还受来风、时段等影响，要比较多次相近条件下的记录，不能只看一次降温。",'oneFactor','云和气温',['云量','时刻','地点'],[['少云','多云'],['相同时段','晚两小时'],['甲地','乙地']],[1,1,1]],
    ["science.r835.096","日晷影线与时刻估计","在位置和朝向固定的晷面上，按已知时刻标出杆影方向，可以得到一组时间刻度。影线在两条刻度之间时，能估计时段。若不知道影线移动是否均匀，不能把角度平分就当成时间平分。",'sundial','影线',20],
    ["science.r835.097","集热板的颜色与升温对照","比较深浅两种集热板的升温效果，要保持受光面积、朝向、照射时间、水量和初温等条件一致。其他条件相同时，普通黑色表面一般比白色表面吸收更多阳光。",'oneFactor','集热板',['颜色','水量','初温'],[['黑','白'],['相同','加倍'],['同温','较高']],[1,1,0]],
    ["science.r835.098","块茎上的芽与种子萌发","马铃薯块茎是长在地下的茎，芽眼处能长出新芽。要判断幼苗从块茎还是种子长出，可按日期追踪它最初连接的部位。只看到一株小苗还不够。",'budTime','芽眼',1],
    ["science.r835.099","叶片散失的水与袋壁水珠","叶片能向空气中散失水蒸气。水蒸气在较冷的袋壁上凝结成小水珠。若把湿土也罩在袋中，土里的水蒸发后也能形成水珠。",'waterLoss','袋壁水珠',1],
    ["science.r835.100","电动机的转动、发热和声音","小电动机中，通电线圈能在磁场作用下转动。电动机把输入的电能一部分转化为机械能，还可能发热、发声。转轴带动的部件不同，运动表现也会不同。",'energyRoute','电动机',['电能','转动','带动小车'],0],
    ["science.r835.101","干路开关和支路开关的控制范围","两灯并联时，两条支路各有一条经过电源的通路。装在某条支路的开关只控制这一路，装在两路共用导线上的开关能同时切断两路。",'parallelMeter','干路'],
    ["science.r835.102","呼吸模型的底膜和小气球","密封瓶内的小气球通过一根管子与外界相通。底膜向下移动时，瓶内空间增大，空气通过管子进入小气球。模型能演示空气进出，不能显示氧气如何进入血液。",'vent',2],
    ["science.r835.103","螺丝刀的手柄和轮轴","螺丝刀的手柄和金属杆一起转，手柄相当于轮，杆相当于轴。手在离轴心较远的地方沿转动方向用力，通常更容易带动同样紧的螺钉。",'axle','螺丝刀',5]
  ],{dayShadow,branches,penPot,compareEnds,boxFit,leafStudy,archive,invertedCup,budTime,wheelsFit,cloudView,bagShape,cupWidth,pushBox,pathBio,equalFrames,weatherIcons,expansion,oneFactor,podParts,wireLayers,breatheOxygen,resource,carDistance,compress,bendLength,freezing,noteSize,countMinute,hatching,field,sundial,waterLoss,energyRoute,parallelMeter,vent,axle});


  const slideView=()=>['比对两张显微示意图。甲乙丙先共同平移，再让丙有额外移动。切换固定画框和跟着甲走的画框，检查相对位置。图中只是抽象标记。',[R('共同右移',0,4,2,'格'),R('丙另移动',-2,2,1,'格'),C('参照',['画面','跟着甲'])],([n,m,k])=>[
    head('视野中的位置')+frame(19,44,320,120,16,6)+repeat(3,i=>{const x=62+70*i,y=80+i*21,v=x+20*((k?0:n)+(i===2?m:0));
      return dot(x,y,13,'none',slate)+line(x,y,v,y,slate,2)+dot(v,y,13,i===2?clay:teal)+words(v,y+5,['甲','乙','丙'][i],23,paper)})+
      words(180,188,k?'固定甲的位置':'空圈为原位置',201),
      '共同移动 '+n+' 格，丙相对甲移动 '+m+' 格。'+(k?'扣除共同位移，单独变化更清楚。':'画面中的移动可以混合两类变化。')]];
  const planetCompare=()=>['一张图只记录三颗行星距太阳的顺序，另一张只比较直径。切换图层，注意图标间距和大小分别是否有意义。',[C('图层',['轨道次序','相对大小']),C('行星',['金星','地球','木星'],1)],([k,n])=>[
    head(k?'大小图 · 不表示间距':'次序图 · 图标一样大')+(k?'':sun(24,102,.67)+arrow(48,102,339,102,slate,2))+
      repeat(3,i=>tap(1,i,dot(76+103*i,100,k?[4.75,5,55][i]:20,[clay,teal,ochre][i],i===n?ink:slate,i===n?3:1)+tag(76+103*i,178,['金星','地球','木星'][i],96,i===n?mint:fog))),
    ['金星','地球','木星'][n]+'。'+(k?'示意直径以地球为1，依次约0.95、1、11。间距没有比例。':'所选行星在本图由近到远排第 '+(n+1)+'，不能按图标比较大小。')]];
  const recovered=()=>['原计划产生废纸100份。调减少使用的份数和后续分类回收比例。题设模型中每10份回收到的纸能折算8份再生纸。',[R('源头减少',0,80,20,'份',10),R('回收率',0,100,75,'%',5)],([n,r])=>{
    const p=100-n,m=p*r/100;
    return [head('减用 → 分类 → 再生')+repeat(3,i=>tag(61,67+48*i,['产生','分类回收','再生纸'][i],102)+rect(119,56+48*i,1.82*[p,m,m*.8][i],21,[slate,teal,clay][i],3)+words(326,72+48*i,fmt([p,m,m*.8][i]),60)),
      '先少用 '+n+' 份，废纸 '+p+' 份。回收 '+r+'%，即 '+m+' 份。按示例比例估算再生纸 '+fmt(m*.8)+' 份。'];
  }];
  const frost=()=>['图中比较两块相似岩样的缝隙。拖动经历的冻融次数，再切换乙缝是否含水。放大的宽度只比较趋势，不能预测真实岩石破裂次数。',[R('冻融',0,6,4,'次'),C('乙岩缝',['无水','有水'])],([n,k])=>[
    split('甲 · 有水',k?'乙 · 有水':'乙 · 无水')+repeat(2,i=>place(90+178*i,108,rect(-70,-49,140,102,slate,12)+path('M0 -50L-15 -18L6 4L-3 50','none',i&&!k?paper:sky,3+(i?k:1)*n*3)))+track(0,n,6),
    '记录 '+n+' 次。'+(k?'同样有水，两组不能隔离水的影响。':'乙无水，对比缝中的水结冰膨胀可能造成的影响。')+'本图没有给出准确破裂阈值。']];
  const independent=()=>['在同一块模型上重复读数，或另做相同模型再读。调节每个样本的读数次数，比较一共记录几次、有几个独立样本。',[R('独立样本',1,4,1,'个'),R('各读数',1,5,3,'次'),C('材料',['同样规格','同时改变规格'])],([n,m,k])=>[
    head('复做与重复读数')+repeat(n,i=>place(58+i*81,81,rect(-30,-27,60,45,i&&k?peach:sky,6)+
      (k&&i?dot(0,-5,16,clay):rect(-12,-18,24,24,teal,2))+repeat(m,j=>dot(-23+j*12,42,5,slate))))+
    tag(180,170,n+' 个样本 · '+n*m+' 次读数',300,k?peach:mint),
    n+' × '+m+' = '+n*m+' 次。'+(k?'若另做时改变了规格，不能当作同条件独立复做。':'规格不变，独立样本共 '+n+' 个。')+'同一物体反复读取不会增加独立样本数。']];
  const earthworm=()=>['只读四个区域已有的示意计数。想看光照就固定湿度，想看湿度就固定光照。点每一格，把可比较的一对同时框起来。',[C('比较因素',['光照','湿度']),C('光照',['亮','暗']),C('湿度',['干','湿'],1)],([k,n,m])=>{
    const counts=[[1,4],[3,8]],list=k?counts[n]:counts.map(r=>r[m]);
    return [head('同一时刻 · 区域计数示例')+repeat(2,i=>words(151+i*129,54,i?'湿':'干',101)+words(39,95+67*i,i?'暗':'亮',59))+
      repeat(4,h=>{const i=Math.floor(h/2),j=h%2,x=89+j*128,y=62+i*67;
        return tap(k?2:1,k?j:i,rect(x,y,123,61,i?ocean:ivory,5,(k?n===i:m===j)?i===n&&j===m?orange:teal:fog,3)+
        repeat(counts[i][j],l=>path('M'+(x+9+21*(l%4))+' '+(y+21+19*Math.floor(l/4))+'q5 -8 11 4','none',i?sand:clay,3))+words(x+107,y+36,counts[i][j],21,i?paper:ink))}),
      '选中'+(n?'暗':'亮')+'、'+(m?'湿':'干')+'，该格 '+counts[n][m]+' 条。比较'+(k?'干湿':'明暗')+'，分别 '+list.join(' 与 ')+' 条。这组数据不代表所有动物。'];
  }];
  const snowRain=()=>['看雪花从云层到地面的分段记录。更换中间空气层的条件，拖动下落位置，观察是否融化。只演示两个例子，不能用地面温度单独判断。',[C('经过空气',['始终较冷','足够厚的暖层']),R('阶段',0,4,2,'格')],([k,n])=>{
    const x=116,y=57+30*n,rain=k&&n>2;
    return [board(sky)+rect(3,101,354,73,k?peach:wash,1)+rect(0,183,360,17,k?lime:paper,0)+cloud(121,30,1.28,slate)+
      (rain?oval(x,y,6,10,blue):repeat(6,i=>line(x,y,x+14*sin(i*60),y+14*cos(i*60),teal,3)))+
      tag(264,53,n===4?'到达地面':'下落记录 '+n,160)+tag(261,135,k?'暖层':'低温层',119),
      '阶段 '+n+'，'+(k?'经过暖层。':'保持低温。')+(rain?'此处已经融化成液滴。':'图中仍为雪花。')];
  }];
  const waterRack=(name,q)=>['模拟两层种植架的分水。总共有20份水，两支路开度按分配份数标记。确定有没有中断，再复查同一总量下的出水差。',[R('上层份数',0,20,q,'份'),C('下层接头',['接通','中断']),C('查看',['线路','出水比较'])],([n,k,j])=>{
    const b=k?0:20-n;
    return [head(name)+line(43,60,43,139,sea,10)+repeat(2,h=>{const y=62+73*h,t=h?b:n;
      return line(43,y,197,y,t?blue:slate,t?2+t/3:2,t?'':'4 4')+rect(186,y,144,25,wash,4)+
        rect(187,y+1,7*t,23,teal,3)+words(257,y-6,j?t+' 份':h?k?'中断':'下层':'上层',117)})+
      (k?pin(114,135,rose):'')+track(0,n,20),
      '上 '+n+'、下 '+b+' 份。'+(k?'下方中断，有 '+(20-n)+' 份没有到达。':'两路连通。')+(j?'相差 '+abs(n-b)+' 份。':'顺着接头看水能到哪一层。')+'再次检验要保持总供水和观察时间一致。'];
  }];
  const moonView=(name,q)=>['拖动月相记录走完一轮。上方亮面为相对变化，右亮和左亮只用作固定朝向示意。对比相邻两次图像，区分变亮与变暗。',[R('周期位置',0,8,q,'格'),C('查看',['时间顺序','亮面比较'])],([n,k])=>{
    const moon=(x,y,r,a)=>{
      const t=a*45,v=Math.abs(cos(t)),right=a<=4;
      return place(x,y,dot(0,0,r,'#384667',slate,1)+(a===0||a===8?'':a===4?dot(0,0,r,ivory):
        path('M0 '+(-r)+'A'+r+' '+r+' 0 0 '+(right?1:0)+' 0 '+r+'A'+Math.max(.001,r*v)+' '+r+' 0 0 '+((right===(cos(t)<0))?1:0)+' 0 '+(-r)+'Z',ivory)));
    },label=['新月','渐盈','上弦','渐盈','满月','渐亏','下弦','渐亏','新月'][n];
    return [board(night)+repeat(9,i=>tap(0,i,moon(24+39*i,28,15,i)+(n===i?dot(24+39*i,28,18,'none',gold,2):'')))+
      moon(103,109,49,n)+words(254,94,k?'亮面约 '+fmt((1-cos(n*45))*50,0)+'%':label,154,paper,18)+words(254,130,n===0?'周期起点':n<=4?'逐渐增大':'逐渐减小',142,sand)+track(0,n,8,24,183,312),
      name+' · '+label+'。'+(k?'亮面约占圆面的 '+fmt((1-cos(n*45))*50,0)+'%。':'比较前后记录的变化。')+(n===2?'半圆后继续变亮。':n===6?'半圆后继续变暗。':'从一次满月到下一次满月约一个月。')];
  }];
  const oilWater=()=>['比较食盐、白糖和油在水中的图示记录。只有少量的两种可溶固体，温度等条件相同。切换到静置后观察上层。',[C('记录',['食盐','白糖','油'],2),C('时刻',['刚分散','静置后'])],([n,k])=>[
    head('杯中分布 · '+['食盐','白糖','油'][n])+cup(180,161,206,94,sky)+
    (n===2&&k?rect(80,68,200,19,gold,1):repeat(24,i=>dot(105+i%6*30,79+23*Math.floor(i/6),n===2?8:3,[teal,plum,ochre][n])))+
    words(179,188,k?'静置后的记录':'刚分散的记录',259),
    ['食盐','白糖','食用油'][n]+(k?n===2?'在上方形成油层。':'在本例均匀分散。':'先记录开始的样子。')+'油滴分散开不等于溶解。']];
  const dew=(name,q)=>['示意空气中的水蒸气遇冷形成小水滴。切换冷的表面和空气本身，再看回暖后的示意。蓝点只画液滴，看不见的水蒸气没有画成小水滴。',[C('位置',['杯子外壁','空气中'],q),C('变化',['起初','冷却凝结','回暖蒸发'],1),R('相对水滴数',2,12,8,'滴')],([a,b,n])=>[
    head(name)+(a?rect(27,49,306,120,sky,8):cup(159,163,130,70,mint))+
      repeat(b===0?0:b===1?n:Math.floor(n/3),j=>dot(a?52+24*j:157+79*(j%2?1:-1),a?92+27*sin(j*80):81+13*Math.floor(j/2),5,blue))+
      words(180,187,b===1?'示意水滴 '+n+' 滴':b===0?'尚无液滴':'水滴减少',254),
      (a?'空气中的雾滴。':'冷杯外壁的水滴来自周围空气。')+'示例按 '+n+' 滴作比较。'+['起初未画液滴。','水蒸气凝结为液滴。','液滴可以重新蒸发。'][b]]];
  const waterLand=()=>['每格代表地球表面的百分之一。先调你估计的海洋格数，再叠加海陆概略比例。图示格子按数量排，不表示真实分布。',[R('估计海洋',0,100,55,'格',5),C('对照',['仅估计','叠加约七成'])],([n,k])=>[
    head('海陆面积 · 约数')+repeat(100,i=>rect(27+i%10*14,42+Math.floor(i/10)*14,13,13,i<n?blue:leaf,1))+
      (k?line(26,140,169,140,rose,4):'')+tag(264,78,'海洋 '+n,145,sky)+tag(264,130,'陆地 '+(100-n),145,mint),
    '海洋估 '+n+' 格，陆地 '+(100-n)+' 格。'+(k?'与约70格的差是 '+abs(n-70)+' 格。':'再对照资料。')+'陆地上的河湖不计作海洋。']];
  const cellCount=()=>['显微示意图中，比较一个细胞构成完整个体和多个细胞共同构成个体。切到局部视野，检查只看到一个细胞够不够。',[C('对象',['单细胞个体','多细胞个体']),C('范围',['局部','完整个体'])],([n,k])=>[
    head(n?'多细胞档案':'单细胞档案')+repeat(k&&n?9:1,j=>{const many=k&&n,x=many?131+49*(j%3):180,y=many?66+45*Math.floor(j/3):113;
      return oval(x,y,many?26:64,many?24:58,mint,forest,2)+dot(x,y,many?7:15,teal)})+
      words(42,112,k?'全貌':'局部',75),
    (n?'多细胞':'单细胞')+'档案。'+(k?n?'多种细胞共同组成生物体。':'一个细胞就构成完整个体。':'仅凭局部一个细胞，不能确认个体总细胞数。')]];
  const soilDrain=()=>['同样体积的三种土在同样时间内的已有出水记录。每份原有20格水。切换排水、留水需求，再改变是否同一时刻读数。',[C('样本',['沙质土','壤土','黏质土']),C('关注',['排出','暂留']),C('时段',['相同','不同'])],([n,k,j])=>{
    const v=[15,10,5];
    return [head(j?'时长不同 · 暂缓比较':'相同时段示例')+repeat(3,i=>tap(0,i,tag(62+118*i,62,['沙质土','壤土','黏质土'][i],111,n===i?mint:paper)+
      rect(28+118*i,91,68,74,sand,4)+rect(28+118*i,165-3.7*(k?20-v[i]:v[i]),68,3.7*(k?20-v[i]:v[i]),sea,2)+words(62+118*i,188,k?20-v[i]:v[i],72))),
      ['沙质土','壤土','黏质土'][n]+(k?'暂留 ':'排出 ')+(k?20-v[n]:v[n])+' 格。'+(j?'观察时长不同，不能公平比较。':'本组数据有助于按植物需求选土。')];
  }];
  const seasonsNoon=()=>['同一地点位于北回归线以北，选同一竖直杆、水平地面和当地正午。比较四个示例观测日的影长。换到其他时间时图中不再推断。',[C('记录',['春分','夏至','秋分','冬至']),C('条件',['当地正午','换了时刻'])],([n,k])=>{
    const h=[7,3,7,12][n];
    return [head('正午影长 · 示例')+line(31,143,332,143,leaf,5)+line(110,57,110,143,earth,6)+
      (k?tag(229,98,'需另测',122,peach):line(110,143,110+16*h,143,slate,8)+line(110,57,110+16*h,143,ochre,2)+words(247,89,h+' 格',105))+
      choose(['春分','夏至','秋分','冬至'],n,0),
      ['春分','夏至','秋分','冬至'][n]+'。'+(k?'更换时刻不能直接沿用正午记录。':'本次影长 '+h+' 格，冬至较长，夏至较短。')];
  }];
  register([
    ["science.r835.104","铁锈和表面附着物","铁生锈会产生与铁性质不同的新物质。铁表面出现棕色，也可能是沾上了泥或颜料。判断是否生锈，还要查清表面物质从哪里来、有什么性质。",'archive','铁片变化','颜色记录','变成红棕色','成分资料','出现新物质','颜色独证生锈'],
    ["science.r835.106","铰链模型能模拟肘关节的哪些动作","两根硬条可以模拟两段骨，连接处的铰链可以模拟肘关节的弯曲和伸直。这个模型只表现部分运动，不能单靠铰链说明肌肉怎样牵动骨。",'anatomy',75],
    ["science.r835.107","观察时长与每分钟发现次数","观察范围和方法相同时，可以用发现次数除以观察时长，比较平均每分钟的发现次数。同一个体可能被多次记录，发现次数不能直接当作个体总数。",'countMinute','每分钟发现','活动计数',15],
    ["science.r835.108","显微视野里的整体移动和单独移动","比较同一显微视野中几个物体的位置变化，可以判断它们是否一起移动。一个小点相对周围颗粒改变位置，说明它有不同的运动，还不能单凭这一点认定它是生物。",'slideView','观察'],
    ["science.r835.109","行星轨道图和大小图的读法","轨道示意图能用来比较行星离太阳的次序。若图中的星球没有按同一比例画出，就不能从圆点大小判断真实大小。比较直径时要看有统一比例的大小图或数据。",'planetCompare','行星'],
    ["science.r835.110","废纸分类与可回收量的估算","估算回收效果要先分清废纸总量和符合回收要求的量，再按实际出纸比例计算。减少不必要的用纸和把废纸送去回收，作用在不同环节。",'recovered','纸'],
    ["science.r835.111","复原仪器的实测和历史推断","古代仪器的复原模型会用到史料中的结构，也可能补上没有记载的细节。测试能说明这个模型在给定条件下的表现。推断原物的结构和精度还需要独立的历史证据。",'archive','仪器复原','现代测试','当前测量值','历史资料','记载的构造','古代实测必相同'],
    ["science.r835.112","沙和水日晒升温的比较","比较沙和水在阳光下的升温快慢，应使用相同容器，保持质量、初温和照射条件相同。升温幅度还与实际吸收的热量有关，日晒结果不能单独用来算比热容。",'heatPair','甲水、乙干砂。数据为课堂模型，不能直接替代海岸资料。',4200,840],
    ["science.r835.113","岩缝中的水与冻融破裂","岩缝中的水结冰时体积增大，可能挤压缝壁。反复结冰和融化可使裂缝扩大。岩石在原处碎裂和碎块被流水搬走是两个过程。",'frost','冻融'],
    ["science.r835.114","重复读数和独立复做","同一装置重复读数，可以看读数是否稳定。要检查换一组人能否得到相近结果，应让他们按记录独立搭建，再用同样的条件和方法测量。",'independent','复测'],
    ["science.r835.115","蚯蚓的分布与光照、湿度","蚯蚓常出现在阴暗潮湿的地方。要分清光照与湿度各自的影响，可以分别比较同样湿润时明暗两区和同样光照下干湿两区的观察记录。",'earthworm','观察点'],
    ["science.r835.116","水轮机与发电机的能量传递","流动的水推动水轮机转动，水轮机通过转轴带动发电机，发电机把一部分机械能转化为电能。水轮机在转，还要看转动是否传到了发电机。",'energyRoute','水流发电',['流水','轮轴转动','电能'],0],
    ["science.r835.117","雪花下落时的融化与降雨","云中的小冰晶可以长大成为雪花。雪花下落时经过较暖的空气，有可能完全融化成雨滴。判断落到地面的是雨还是雪，要看下落途中和到达地面时的状态。",'snowRain','雪花'],
    ["science.r835.118","氧从空气到身体各处的路线","吸气让空气进入肺。空气中的一部分氧由肺进入血液，再随血液到达身体各处。气管是空气进出的通道，血管是血液流动的通道。",'pathBio','氧的路线',['空气','肺泡','血液','组织细胞'],['吸入空气','氧进入血液','血液运输','组织接收氧']],
    ["science.r835.119","植物工厂图中的供水路线","读种植架的供水图，要从水箱沿管道找到每个出水口，再检查出水口是否对准种植槽。图中两条线相交，是否相通要按图例判断。",'waterRack','种植架',7],
    ["science.r835.120","种植架灌溉均匀度的复测","检查种植架供水是否均匀，要在相同时长内分别记录各槽水量。总量相同时，各槽水量的最大值与最小值相差越小，供水越接近均匀。修改后要保留原来的条件复测。",'waterRack','供水复测',11],
    ["science.r835-old.001","一场雨与多年的雨季","“昨天下了大雨”说的是天气。“本地每年哪几个月通常雨多”要看很多年的记录，说的是气候。雨季里也会有晴天。",'table','天气与雨季',['一次降雨','多年雨季'],['时间','可说明'],[['某日','当日天气'],['多年','季节规律']],0,0,'二者可以同时成立。'],
    ["science.r835-old.002","气象灾害与农田防护","暴雨可能让低处的田地积水，霜冻可能伤害嫩叶。排水沟能把积水引走，防霜覆盖物能减少幼苗散失的热量。防护办法要针对受损原因。",'table','灾害防护',['干旱','暴雨'],['线索','作用'],[['缺水','灌溉补水'],['积水','排水减涝']],0,0,'固定一个栏目再换一行。'],
    ["science.r835-old.003","月相的盈亏周期","从一次满月到下一次满月大约要一个月。中间月亮的亮面先逐渐变窄，窄到很难看到，再逐渐变宽，重新接近圆形。",'moonView','月相记录',4],
    ["science.r835-old.004","淀粉显色与脂肪油斑","淀粉遇碘液会变蓝或蓝黑。食物在纸上留下的半透明油斑，晾干后还在，可以提示含有脂肪。一种食物可能同时出现这两种现象。",'archive','食物成分','显色记录','有淀粉线索','油斑记录','有脂肪线索','仅凭显色判多少'],
    ["science.r835-old.005","冒泡时气体的来源","冒泡可能是原来藏在物体里的空气跑出来，也可能是变化中生成了气体。要确认物质发生了改变，得有证据说明出现了原来没有的新物质。",'archive','气泡来源','现象记录','看到气泡','成分资料','有无新物质','只凭气泡定反应'],
    ["science.r835-old.006","空气柱长度与公平比较","管内空气柱的长短、管口是否封闭等都可能影响音调。要单独比较长度的影响，可以选管径和开口方式相同、空气柱长度不同的两支管，用相同方法发声。",'noteSize','空气柱',1],
    ["science.r835-old.007","食物经过的消化器官","食物在口腔里被牙齿嚼碎，咽下后沿食管到胃，再到小肠、大肠。牙齿是消化的好帮手，刷牙清洁牙面有助于保护它们。",'pathBio','食物经过',['口腔','食管','胃','小肠','大肠'],['牙齿咀嚼','向胃输送','进一步消化','消化和吸收','残渣继续前行']],
    ["science.r835-old.008","食盐、白糖和食用油在水中","一小勺食盐或白糖能溶在一大杯水里，放一会儿还是均匀的。食用油很难溶在水里。它也是液体，却常在水面上连成一层。",'oilWater','分层'],
    ["science.r835-old.009","摩擦时动能转化为内能","正在运动的物体具有动能。摩擦使运动的物体慢下来时，一部分动能会转化为物体和接触面的内能，接触处可能变热。",'energyRoute','减速过程',['车轮转动','轮胎内能','周围空气'],0],
    ["science.r835-old.010","冷杯外壁上的水从哪里来","冷杯外壁使周围的空气变冷，空气里的水蒸气可能在杯壁上变成小水滴。即使杯口封住、杯壁不漏水，外面也能出现水珠。",'dew','冷杯',0],
    ["science.r835-old.011","看见发光物体与不发光物体","看见正在发光的灯，是因为灯发出的光进入眼睛。看见旁边的书，是因为光照到书上，经书面反射后进入眼睛。光路中途被挡住，就可能看不见书。",'lightPath','看到物体',0],
    ["science.r835-old.012","雾的形成与消散","潮湿空气遇冷，水蒸气凝结成许多悬浮的小水滴，可形成雾。空气变暖、变干时，小水滴又会蒸发，雾就可能变淡。玻璃上的小水珠也能这样出现和消失。",'dew','雾',1],
    ["science.r835-old.013","风和流水也有动能","流动的空气和水都有动能。风吹动风车，水流推动水轮，都能让别的物体动起来。空气看不见，也能从它推动物体的现象知道它在运动。",'energyRoute','风和流水',['流动','轮转','带动物体'],0],
    ["science.r835-old.014","物品的材料与轻重","大小、形状相同的勺子，用的材料不同，轻重也可以不同。把两把勺子放在调平的小天平两边，较重的一边会往下沉。",'oneFactor','同样大小',['体积','材料','称量工具'],[['相同','不同'],['木头','金属'],['同一台','另一台']],[1,1,0]],
    ["science.r835-old.015","半圆月亮前后的变化","月亮的亮面有时会慢慢变宽，有时会慢慢变窄。两次都看到亮面像半圆，前后几天的变化却可能不同。",'moonView','半圆前后',6],
    ["science.r835-old.016","可回收与可再生","可再生看自然界能否在较短时间内补充这种资源。可回收看用过的材料还能不能再利用。矿石形成很慢，属于不可再生资源，用它炼出的金属却可以回收。",'table','资源与回收',['可再生','可回收'],['关注','例子'],[['能否补充','合理利用森林'],['用过再利用','金属回收']],0,0,'回收利用也适用于不可再生资源。'],
    ["science.r835-old.017","七分海洋三分陆地","把地球的全部表面平均分成十份，海洋大约占七份，陆地大约占三份。陆地上也有河流、湖泊等水体，图上涂成蓝色的地方未必都是海洋。",'waterLand','海陆'],
    ["science.r835-old.018","根吸收水和绿叶制造养分","根从土壤吸收水和无机盐，水沿茎送到叶。绿叶利用光能，把水和空气中的二氧化碳合成糖等有机物。一部分有机物还能运到根、果实等部位。",'stemTransport','水与养分',2],
    ["science.r835-old.019","单细胞生物与多细胞生物","细胞是生物体结构的基本单位。草履虫的身体只有一个细胞。人和树由许多细胞构成，不同部分的细胞形态还可能不一样。",'cellCount','细胞'],
    ["science.r835-old.020","新植株从哪里长出来","菜豆能从种子长成新植株。草莓贴着地面伸出的细茎上也能长出小苗，落地生根的叶边能长出小苗。辨认繁殖方式，要找小苗最初从哪里长出来。",'budTime','植株来源',1],
    ["science.r835-old.021","沙质土、黏质土和壤土","在干湿相近时，沙质土颗粒较粗，捏起来容易散。黏质土较黏，湿时容易搓成条。壤土的表现通常介于两者之间。选土时还要看植物需要多少水。",'soilDrain','土壤'],
    ["science.r835-old.022","同一根竖杆的四季正午影长","在我国北回归线以北，同一地点、同一根竖杆在水平地面上的影子，当地正午通常夏季短、冬季长。比较时要从杆脚量到影子的最远端。",'seasonsNoon','正午影子']
  ],{archive,anatomy,countMinute,slideView,planetCompare,recovered,heatPair,frost,independent,earthworm,energyRoute,snowRain,pathBio,waterRack,table,moonView,noteSize,oilWater,dew,lightPath,oneFactor,waterLand,stemTransport,cellCount,budTime,soilDrain,seasonsNoon});

  const irrigation=()=>['示例来水十份。滑动分水比例，再查看排沙位置和引水去向。只作功能简图，不等同于都江堰实际工程比例或流量。',[R('引向灌区',1,9,5,'份'),C('查看',['分流','排沙','灌溉'])],([n,k])=>[
    head('都江堰 · 顺势分流','#e2ecd7')+line(15,109,122,109,sea,28)+line(122,109,326,60,blue,3*(10-n))+line(122,109,263,138,teal,3*n)+
    repeat(3,i=>rect(259+i*27,101,22,54,leaf,3,forest))+repeat(6,i=>dot(35+13*i,104+6*sin(i*73),3.5,earth))+
    (k===1?repeat(5,i=>dot(156+18*i,100-i*4,3,earth)):'')+pin(...[[122,109],[189,92],[302,137]][k])+
    tag(67,61,'岷江 10 份',112)+tag(197,56,'另 '+(10-n)+' 份',100)+tag(232,175,'灌区方向 '+n+' 份',185),
    '示例十份分成 '+n+' 与 '+(10-n)+'。'+['分水用于调节不同去向。','棕点表示泥沙，排沙减轻淤积。','把适量的水引向成都平原农田。'][k]]];

  const mediumView=()=>['拖动振动前沿到接收端。比较四周都有水、细长金属条以及传声材料中断三种图。只显示传播路线，不比较速度。',[C('环境',['水中','金属条','真空间隙']),R('前沿',0,12,6,'格')],([k,t])=>[
    head(k?'从左端追踪':'向不同方向传播')+(k?rect(42,92,276,15,slate,3)+(k===2?rect(157,75,54,48,snow):'')+
      repeat(Math.min(k===2?5:12,t),i=>line(61+23*i,86,61+23*i,114,gold,4))+pin(42,100)+pin(318,100,t===12&&k===1?teal:slate):
      rect(22,42,316,119,sky,3)+repeat(4,i=>dot(180,101,Math.max(.1,4.5*t-i*11),'none',blue,2))+
      pin(180,101)+repeat(6,i=>pin(180+53*cos(60*i),101+53*sin(60*i),t===12?teal:slate)))+track(1,t,12),
    '前沿 '+t+' 格。'+(k===2?'真空间隙切断直接传声路线。':t<12?'还没到接收端。':k?'另一端可收到振动。':'周围不同方向都可收到声音。')]];
  const floatBoard=()=>['示例浮板本身重 3 份，每格密封气室最多可排开重 1 份的水。调节气室数和载荷，观察吃水。忽略增加气室时的壳重变化。',[R('气室',4,10,7,'格'),R('载荷',0,8,2,'份')],([a,n])=>{
    const y=n+3>a?145:106+48*(n+3)/a-48;
    return [head('总重 '+(n+3)+' 份 · 排水上限 '+a+' 份')+rect(0,106,360,94,sky,0)+repeat(a,i=>rect(180+(i-a/2)*30,y,29,48,ivory,5,teal,2))+repeat(n,i=>rect(180-7*n+14*i,y-14,13,14,clay,3))+line(0,106,360,106,blue,2),
      '总重 '+(n+3)+' 份。'+(n+3>a?'完全浸入也托不住，沉底。':n+3===a?'刚好全部浸没，没有余量。':'浮板约有 '+fmt((1-(n+3)/a)*100,1)+'% 的高度露出。')];
  }];
  const dryCup=()=>['两杯水的初始水量都为 12 格。示意模型中，常温每轮少 1 格，较暖时每轮少 2 格。都不沸腾，速率只作对照。',[R('观察',0,6,3,'轮'),C('杯中',['清水','少量盐水'])],([t,k])=>[
    split('常温','较暖')+repeat(2,i=>{let x=91+178*i,n=12-t*(1+i);return rect(x-54,53,108,104,ivory,4,slate,2)+rect(x-52,155-n*8,104,n*8,sky,1)+
      (k?repeat(5,j=>dot(x-40+j*20,150-(j%2)*n*4,3,earth)):'')+words(x,183,'水 '+n+' 格',137)}),
    '经过 '+t+' 轮，常温少 '+t+' 格，较暖少 '+t*2+' 格。水从表面蒸发。'+(k?'棕色为留下的盐。':'两杯都不含盐。')]];
  const orbital=()=>['拖动一年的进度，切换参照中心。为看清层次，示意每年绕地约 13 圈，图中的圆轨道、大小和距离不按实际比例。',[R('一年内进度',0,52,7,'/52'),C('对照',['太阳居中','跟随地球'])],([t,k])=>{
    const a=t*360/52,b=a*13,x=k?180:180+101*cos(a),y=k?90:88-51*sin(a),r=k?59:21;
    return [board(navy)+(k?'':oval(180,88,101,51,'none',sea,1.5)+sun(180,88))+dot(x,y,r,'none',sea,1.5)+dot(x,y,k?22:9,teal,sky)+dot(x+r*cos(b),y-r*sin(b),k?9:5,ivory)+words(180,25,k?'地球居中':'太阳居中',168,paper)+track(0,t,52),
      '地球绕日 '+t+'/52 圈，示意月球已绕地 '+fmt(t/4)+' 圈。'+(k?'跟随地球看，月球绕地球运行。':'月球绕行的中心也在移动。')];
  }];
  const journey=()=>['取自行车、列车和客机的示意匀速。拖动相同时间，比较路程。切换单位时同一物体的速度不变。',[R('经过',1,6,3,'小时'),C('速度单位',['千米/时','米/秒'])],([t,k])=>{
    let rates=[15,300,900];
    return [head((k?'秒速':'时速')+'读数 · 横轴每格 900 千米')+frame(108,45,228,109,6,1)+repeat(3,i=>words(53,66+i*38,['自行车','列车','客机'][i],86)+rect(108,55+38*i,Math.max(1,t*rates[i]*228/5400),11,[clay,teal,ocean][i],3))+track(0,t-1,5),
      '三者速度为 '+rates.map(x=>fmt(x/(k?3.6:1))).join('、')+(k?' 米/秒':' 千米/时')+'，'+t+' 小时分别走 '+rates.map(x=>x*t).join('、')+' 千米。'];
  }];
  register([
    ["science.r835-old.023","水中和固体中的传声路线","声音能在空气、水和固体中传播。水下声源发出的声音可以传到水里不同方向，金属条一端的振动也能传到另一端。找传声路线时要看声源和接收处之间有什么。",'mediumView','路径'],
    ["science.r835-old.024","气体也有质量","木块、水和空气都有质量。空气会充满容器，看不见也能称出质量。木块、水和空气占的空间一样大，质量也可以不同。",'airWeigh','空气质量',5],
    ["science.r835-old.025","仿生浮板与含气结构","有些浮水植物内部有许多含空气的空隙，帮助它们浮在水面。仿照这样的结构做浮板，可以用轻而密封的小气室，使板的质量较小，又能排开足够多的水。",'floatBoard','气室'],
    ["science.r835-old.026","水不沸腾也能蒸发","水没有烧开，也能从表面慢慢变成看不见的水蒸气，进入空气。盐水里的水也会蒸发。其他条件相同时，水温高一些，蒸发通常会快一些。",'dryCup','蒸发'],
    ["science.r835-old.027","声音强弱、听音时间与护耳","声音太响或在很响的环境里待得太久，都可能损伤听力。调低音量、离开强声源、缩短听大声响的时间，都有助于减少噪声对耳朵的影响。",'oneFactor','护耳比较',['响度','时间','地点'],[['轻','响'],['短','久'],['同处','远处']],[1,1,0]],
    ["science.r835-old.028","电磁铁的组成与磁力证据","线圈和铁芯可以组成电磁铁。线圈通电后产生磁场，铁芯被磁化，两端出现磁极。通电时能吸起铁片，断电后吸力明显减弱，是电能产生磁效应的证据。",'coil',1],
    ["science.r835-old.029","分离方案与颗粒大小","筛子要分开两种材料，筛孔就得让一种颗粒通过、把另一种留下。颗粒大小相近时，可以再找溶解性等差别。判断方案可行，还要核对能否得到指定的材料。",'separation','筛分',1],
    ["science.r835-old.030","日地月模型中的两层绕行","地球绕太阳公转一周约一年，月球绕地球运行，同时跟随地球绕太阳运动。看日地月模型时，要分清哪个球绕着谁转，以及这个“中心”是否也在移动。",'orbital','双重绕行'],
    ["science.r835-old.031","月球模型中的入射光与反射光","用灯照亮不发光的白球表示月球时，照到球面的光有一部分会反射到眼睛。遮住照向球面的光和遮住从球面到眼睛的光，都可能让人看不到原来的亮斑。",'lightPath','月面',1],
    ["science.r841.001","自行车、列车和客机的大致速度","比较速度先看单位。普通自行车平路骑行每小时可走十几千米，高速列车快速运行时每小时可走几百千米，喷气客机巡航时每小时可飞八九百千米。实际速度会随条件改变。",'journey','路程'],
    ["science.r841.003","地球在太阳系中的位置","按与太阳的平均距离从近到远排列，地球是第三颗行星。它和另外七颗行星一样绕太阳运行。月球是地球的天然卫星。数太阳系的八颗行星时，太阳和月球都不计入。",'planets',3],
    ["science.r841.004","都江堰的分水作用","都江堰是我国古代水利工程。鱼嘴把岷江来水分成内江和外江，内江主要引水灌溉，外江主要排洪。分水模型可以演示水流去向，实际水量还要测量。",'irrigation','分水'],
    ["science.r841.005","新月、上弦月、满月和下弦月","月球绕地球运行，我们看到的受光部分随之变化。一个周期中，新月后可见亮面渐大，经过上弦月到满月，再渐小，经过下弦月回到新月。两个弦月都像半圆，要看前后变化来区分。",'moonView','弦月',2],
    ["science.r841.007","灭绝生物与现生动物的形态比较","猛犸象已经灭绝。比较猛犸象化石与现生象的骨骼，可核对同一部位的形状，如长牙的弯曲程度。局部相似不能证明两者是同一种动物，也不能单凭化石确定体色。",'archive','骨骼对照','猛犸象化石','长牙弯曲程度','现生象骨骼','同部位比较','单凭相似确定体色'],
    ["science.r841.008","小行星碎片与陨石","小行星绕太阳运行，许多位于火星和木星轨道之间。小行星的碎片进入地球大气层时可能形成流星，未烧尽而落到地面的残块叫陨石。只看一道亮迹，无法确定碎片的来源。",'pathBio','碎片旅程',['小行星','碎片','进入大气','落到地表'],['绕太阳运行','脱离母体','发光形成流星','未烧尽的残块为陨石']],
    ["science.r841.009","肺循环与体循环的路线","肺循环从右心室出发，经肺动脉到肺部，在肺部毛细血管处进行气体交换，再经肺静脉回到左心房。体循环从左心室出发，经主动脉等血管到全身各处，再经静脉回到右心房。",'bloodCycle','两种循环',1],
    ["science.r841.010","骨髓造血与无偿献血","红骨髓能产生新的血细胞。ABO血型分为A、B、AB和O型。符合条件的成年人自愿无偿献血，有助于保障临床用血。医疗机构还要进行相容性检测，不能仅凭ABO血型判断红细胞是否适配。",'branches','血液证据',['血细胞产生','血型信息','配合检查'],[['红骨髓造血',1],['ABO的四型',2],['相容性检查',3]]]
  ],{mediumView,airWeigh,floatBoard,dryCup,oneFactor,coil,separation,orbital,lightPath,journey,planets,irrigation,moonView,archive,pathBio,bloodCycle,branches});


  const spinSwing=()=>['从摆到一边的位置开始，秋千和风车各运动一轮。拖动时间，检查手柄经过最低处前后朝哪里走。点线表示历史位置。',[R('经过',0,16,6,'拍'),C('留痕',['不保留','保留'],1)],([t,k])=>[
    split('秋千','风车')+repeat(2,i=>{const x=i?269:91,y=i?113:61,r=i?58:98,
      angle=h=>i?22.5*h:-44*cos(h*22.5),p=h=>[x+r*sin(angle(h)),y+r*cos(angle(h))];
      return (k?repeat(t,j=>dot(...p(j),3.6,sea)):'')+(i?repeat(4,j=>place(x,y,path('M0 0L-11 27L0 54L11 27Z',j?mint:sand,forest,1),1,-angle(t)-j*90)):line(x,y,...p(t),ocean,3))+dot(x,y,5,ink)+pin(...p(t))}),
    (k?'保留轨迹。':'仅显示当前位置。')+'第 '+t+' 拍。秋千'+([0,8,16].includes(t)?'在一端准备换向。':t<8?'向右摆。':'向左摆。')+'风车一直同向转动，已转 '+fmt(t/16)+' 圈。']];
  const dustArea=()=>['移动图中沙尘影响圈，改变影响半径。灰色道路、绿色田地与居民点均以中心点作判断，圈内及边线上都计入。只作读图练习。',[R('中心横坐标',1,11,5,'格'),R('半径',1,3,2,'格')],([x,r])=>{
    const sites=[[3,4,'道路'],[6,2,'农田'],[9,4,'村庄']],hit=([a,b])=>Math.hypot(a-x,b-3)<=r;
    return [board('#f6f3e6')+frame(48,18,264,132,12,6)+line(12,140,114,106,slate,6)+line(114,106,175,122,slate,6)+rect(158,41,44,44,leaf,2)+house(246,120)+
      fade(.55,dot(48+x*22,84,22*r,sand,clay,2))+repeat(3,i=>{const [a,b,name]=sites[i];return pin(48+a*22,18+b*22,hit(sites[i])?rose:teal)+tag(48+a*22,b===2?24:134,name,67)})+track(0,x-1,10,70,177,220),
      '红点在影响圈中，绿点在圈外。模型影响到 '+(sites.filter(hit).map(s=>s[2]).join('、')||'零处标记')+'。区内沙尘使可见距离缩短。'];
  }];
  const reliefType=()=>['先比较相同水平尺度的地形剖面，再整体升高。检查绝对海拔与相对起伏是否一起改变。单位为米，仅示意典型特征。',[C('剖面',['平坦','隆起','多峰','中间低']),R('基准海拔',0,1000,100,'米',100)],([k,h])=>{
    const a=[[0,12,33,14,22,6,10],[0,57,214,133,260,125,12],[22,660,110,930,430,690,0],[820,405,74,44,90,510,860]][k],
      min=Math.min(...a)+h,max=Math.max(...a)+h,kind=k===0?(h>=500?'高原':h<200?'平原':'较平坦的地面'):['','丘陵式起伏','山地式起伏','盆地'][k];
    return [head('海拔 '+min+' ~ '+max+' 米')+frame(27,40,306,111,6,4)+path('M27 151'+a.map((n,j)=>'L'+(27+j*51)+' '+(150-(n+h)*.056)).join('')+'V151Z',leaf,forest,2)+track(1,h/100,10),
      kind+'。图中最高和最低的海拔相差 '+(max-min)+' 米。'+(k===3?'四周高、中间低，盆底也可很高。':'平移剖面会改变海拔，不改变高差。')];
  }];
  const twoVolt=()=>['电源两端 6 V，甲为 10 Ω。选择连接方式，改变乙的电阻。点击表位读取各段电压。默认导线无电阻。',[C('连接',['串联','并联']),R('乙电阻',5,30,20,'Ω',5),C('表位',['跨甲','跨乙','电源'])],([k,n,h])=>{
    const a=k?6:60/(10+n),b=k?6:6-a;
    return [head(['甲','乙','电源'][h]+' · 电压 '+fmt([a,b,6][h])+' V')+
      (k?path('M38 107V60H322V107Z','none',ink,2):line(38,82,322,82,ink,2))+
      repeat(2,j=>tap(2,j,tag(k?180:105+150*j,k?60+47*j:82,(j?'乙 '+n:'甲 10')+' Ω',116,j===h?sand:mint)))+
      repeat(2,i=>dot(38+284*i,k?107:82,5,ink))+tap(2,2,tag(180,145,'电源端 · 6 V',167,h===2?sand:paper))+track(1,n/5-1,5),
      '当前表位读数为 '+fmt([a,b,6][h])+' V。甲 '+fmt(a)+' V，乙 '+fmt(b)+' V。'+(k?'同一对节点，电压相等。':'甲乙之和等于 6 V。')+'两段电流分别约 '+fmt(a/10,3)+' A、'+fmt(b/n,3)+' A。'];
  }];
  const shallow=()=>['从水底看一束斜射向空气的光。调节水中的入射角，打开入眼光反向延长线。按水的折射率约 4/3 计算，虚像深度取该视线与物体正上方竖线的交点。',[R('入射角',5,45,30,'°',5),C('查看',['实际光路','反向延长'],1)],([a,k])=>{
    const b=Math.asin(4*sin(a)/3),x=96+96*Math.tan(rad(a)),h=(x-96)/Math.tan(b),v=99-90*Math.cos(b);
    const X=x+90*Math.sin(b);
    return [board(ivory)+rect(0,99,360,101,sky,0)+line(0,99,360,99,blue,2)+line(x,17,x,188,slate,1.5,'4 5')+
      line(96,99,96,195,ocean,1.5,'3 4')+arrow(96,195,x,99,clay,2.6)+arrow(x,99,X,v,clay,2.6)+
      (k?line(x,99,96,99+h,plum,2,'5 4')+pin(96,99+h,plum):'')+dot(96,194,5,clay)+tag(55,29,'空气',72)+tag(300,164,'水中',72),
      '入射角 '+a+'°，折射角约 '+fmt(b*180/PI,1)+'°，离开法线。'+(k?'紫点在水底上方，这条视线估计的深度为实际深度的 '+fmt(h/96*100,1)+'%。':'橙色实线表示从水底物体到眼睛的光。')];
  }];
  const focusLens=()=>['薄凸透镜，焦距 10 厘米。拖动物距，按同一比例看物和像。虚线表示反向延长。切换只看物像或核对两条典型光线。',[R('物距',5,30,15,'厘米',2.5),C('视图',['物像','光线'],1)],([u,k])=>{
    const v=u===10?null:10*u/(u-10),s=3.5,x=175-s*u,X=v===null?345:175+s*v,y=109,Y=v===null?41:y+15*v/u,virt=u<10,
      end=virt?222:v===null?304:X,par=y-15+15*(end-175)/35,ctr=y+15*(end-175)/(s*u);
    return [head('物距 '+u+' cm · 焦距 10 cm')+line(15,y,345,y,slate)+oval(175,y,8,63,sky,blue,2)+repeat(4,i=>dot(175+[-70,-35,35,70][i],y,3,ocean))+
      (k?line(x,y-15,175,y-15,teal,1.8)+line(175,y-15,end,par,teal,1.8)+line(x,y-15,end,ctr,clay,1.8)+(virt?line(175,y-15,X,Y,teal,1.5,'4 3')+line(175,y,X,Y,clay,1.5,'4 3'):''):'')+
      arrow(x,y,x,y-15,rose,3)+(v===null?'':arrow(X,y,X,Y,plum,3))+track(0,(u-5)/2.5,10,29,187,302),
      (k?'显示两条光线。':'隐藏光线。')+'红箭头表示物体。'+(v===null?'物在焦点，出射光平行，有限距离内接不到像。':'紫箭头表示像。'+(virt?'同侧正立虚像，不能用屏承接。':'异侧倒立实像，可用屏承接。')+'像距大小 '+fmt(abs(v))+' cm，像高为物高的 '+fmt(abs(v/u))+' 倍。')];
  }];
  register([
    ["science.r843.001","来回摆动和绕轴转圈","秋千沿弯线来回摆，每到一头就掉头。风车叶片绕着轴朝同一方向转圈。看清小点先后经过哪里，才能分清这两种运动。",'spinSwing','转和摆'],
    ["science.r843.003","沙尘暴影响哪些地方","强风把地面的沙尘大量卷起，空气变得浑浊，能看清的距离缩短。读沙尘影响图时，先圈出受影响的区域，再看区内有哪些道路、农田或居民点。",'dustArea','区域'],
    ["science.r843.004","从海拔和起伏认地形","平原地势低而平坦，高原海拔较高、内部起伏较小。山地高而陡，丘陵一般较低、坡度较缓。盆地的特点是四周高、中间低，盆底的海拔也可能很高。",'reliefType','海拔'],
    ["science.r843.005","串联分压与并联等压","串联元件中电流相同，各元件两端的电压之和等于全段电压。并联各支路接在同一对节点之间，两端电压相同，支路电流却可能不同。",'twoVolt','分压'],
    ["science.r843.006","光的折射与水底的虚像","从水中斜射向空气、能穿出水面的光，折射后偏离法线。眼睛沿入眼光线反向看去，会觉得水底物体的位置偏高，水看起来比实际浅。",'shallow','折射'],
    ["science.r843.007","凸透镜何时成放大的像","物体到凸透镜的距离在一倍和两倍焦距之间时，成倒立、放大的实像，能在光屏上接到。物体移到一倍焦距以内时，透过镜片可看见正立、放大的虚像。",'focusLens','焦距']
  ],{spinSwing,dustArea,reliefType,twoVolt,shallow,focusLens});


  const regroup=()=>['把 12 枚圆片按不同规则分筐。切换到编号层，看看每个编号是否只出现了一次。点筐可改变分法。',[C('筐数',['两筐','三筐','四筐']),C('记录',['颜色','编号'])],([k,q])=>{
    const b=k+2,t=12/b;
    return [head('12 枚 · '+b+' 筐')+repeat(b,j=>{
      const x=8+(j+.5)*344/b;
      return tap(0,(k+1)%3,rect(x-159/b,45,318/b,109,ivory,8,clay,2)+repeat(t,i=>{
        const n=i*b+j+1,X=x+(i%2-.5)*34,Y=99+(Math.floor(i/2)-Math.floor((t-1)/2)/2)*34;
        return dot(X,Y,15,n%2?mint:sand,ink,1)+(q?words(X,Y+5,n,26):'');
      })+words(x,180,t+' 枚',55));
    }),b+' 个筐，每筐 '+t+' 枚，共 '+t*b+' 枚。'+(q?'从 1 数到 12，核对没有添、漏。':'换了筐，原来的圆片还都在。')];
  }];
  const relativePos=()=>['大家都面向画面，按画面的左右说方向。拖动书包到不同列，点小树、房子或小球，改换起点。',[R('书包位置',1,7,4,'号'),C('起点',['小树','房子','小球'])],([n,k])=>{
    const spot=[1,4,7][k],x=36+48*(n-1),a=36+48*(spot-1);
    return [head('从'+['小树','房子','小球'][k]+'看书包')+line(36,121,324,121,slate,2)+repeat(7,i=>dot(36+48*i,121,4,ocean)+words(36+48*i,144,i+1,26))+
      tap(1,0,tree(36,76,.7))+tap(1,1,house(180,77))+tap(1,2,dot(324,63,14,orange))+
      rect(x-15,85,30,27,blue,6)+rect(x-10,97,20,12,mint,4)+pin(a,121)+(x===a?'':arrow(a,121,x,121,rose,2.6))+track(0,n-1,6,36,176,288),
      '以 '+spot+' 号位为起点，书包在 '+n+' 号位，'+(n===spot?'与起点同列。':'在起点'+(n>spot?'右边':'左边')+abs(n-spot)+' 格。')];
  }];
  const outAndBack=()=>['起点和终点相距 8 格，只能沿格线走。调节绕行距离，或在中途走出去再原路折返，查看完整路程。',[R('向上绕行',0,4,2,'格'),C('路线',['绕行','中途折返'])],([n,k])=>{
    const y=141-24*n;
    return [head('横向 8 格 · 竖向 '+n*2+' 格')+frame(84,45,192,96,8,4)+line(84,141,276,141,slate,2,'4 3')+
      (k?path('M84 141H176V'+y+'H184V141H276','none',teal,4):path('M84 141V'+y+'H276V141','none',teal,4))+
      pin(84,141)+pin(276,141)+track(0,n,4),
      '一共 '+(8+n*2)+' 格。'+(n?'上行 '+n+' 格，下行 '+n+' 格都要计入。':'不绕行时直接走 8 格。')+(k?'往返线在图上略微错开便于分辨。':'换路后两端仍相同。')];
  }];
  const framesCurve=()=>['同一起点和终点，改变实际路径后抽取照片。只看照片能否判断中途怎样走？打开完整路径与相邻照片的连线比较。',[R('照片数',2,9,2,'张'),C('实际路径',['直线','弯线'],1),C('显示',['仅照片','完整路径'],1)],([n,k,h])=>{
    const p=t=>[34+292*t,140-93*k*4*t*(1-t)];
    return [head(h?'绿线为完整路径':'橙线连接照片中的位置')+(h?path(k?'M34 140Q180 -46 326 140':'M34 140H326','none',teal,5):'')+repeat(n,i=>(i?line(...p((i-1)/(n-1)),...p(i/(n-1)),clay,2,'4 3'):'')+pin(...p(i/(n-1))))+track(0,n-2,7),
      n+' 张照片，'+(n===2?'只有两端，无法据此排除弯线。':k?'中间位置没有落在首尾连线上。':'所有采样点共线，不足以证明帧间每个位置都共线。')+(h?k?'完整路径确实弯曲。':'完整路径为直线。':'尚未显示完整路径。')];
  }];
  const missed=()=>['四天在同一地点、同一时段数访问次数。改变第三天的记录，核对已观察天数以及平均数。问号表示没有观察。',[C('第三天',['缺测','确认为零','访问两次']),R('第四天',0,8,4,'次')],([k,t])=>{
    const v=[5,3,[null,0,2][k],t],days=k?4:3,total=8+(k===2?2:0)+t;
    return [head('共 '+total+' 次 ÷ 已观察 '+days+' 天')+repeat(4,i=>{
      const x=58+i*81;
      return tag(x,172,'第'+(i+1)+'天',74)+line(x-30,142,x+30,142,slate)+rect(x-18,142-10*v[i],36,10*v[i],i===2?clay:teal,2)+words(x,134-10*v[i],v[i]===null?'？':v[i],47);
    }),'均值约 '+fmt(total/days)+' 次/已观察日。'+(k?k===1?'第三天有记录，零次也要算一天。':'四天都有有效记录。':'缺测不等于零，只除以三天。')];
  }];
  const fitVolume=()=>['物件长 6、宽 4、高 3 格，按规定方向摆放。改变箱子的内尺寸，查看俯视和前视图。橙色为物件轮廓，箱子恰好能容纳也算通过。',[R('内长',3,8,5,'格'),R('内宽',2,7,6,'格'),R('内高',2,6,4,'格')],([a,b,c])=>{
    const small=['长','宽','高'].filter((v,i)=>[a,b,c][i]<[6,4,3][i]);
    return [split('俯视 · 长和宽','前视 · 长和高')+repeat(2,i=>{
      const x=19+178*i,y=i?c:b;
      return rect(x,161-y*16,a*17,y*16,sky,3,blue,2)+rect(x,161-(i?48:64),102,i?48:64,'none',2,clay,3)+words(x+70,184,a+' × '+y,128);
    }),'箱内体积 '+a*b*c+' 立方格，物件体积 72 立方格。'+(small.length?'仍装不下，受限于'+small.join('、')+'。':'三个尺寸都容得下。')];
  }];
  const concurrent=()=>['两道工序都结束后才能交付。蓝条表示加工，橙条表示包装材料的准备。比较同时开始和先后开始。',[R('加工时间',1,8,6,'分'),R('准备时间',1,8,4,'分'),C('安排',['同时开始','先后开始'])],([a,b,k])=>{
    const T=k?a+b:Math.max(a,b);
    return [head('完成时刻 · 第 '+T+' 分钟')+frame(38,52,288,88,16,2)+rect(38,63,18*a,23,blue,3)+rect(38+18*a*k,106,18*b,23,clay,3)+line(38+18*T,43,38+18*T,148,rose,2)+repeat(5,i=>words(38+72*i,167,i*4,35)),
      (k?'先后进行需 '+T+' 分钟。':'同时进行需 '+T+' 分钟，'+(a===b?'同时结束。':a>b?'等待加工完成。':'等待材料准备完。'))+'两种安排相差 '+Math.min(a,b)+' 分钟。'];
  }];
  const feedbackLoop=()=>['水箱现有 3 格水，目标到 6 格。模拟发出补水指令，设定实际流入量，最后重新读数。示意中没有其他进水或出水。',[C('进度',['发指令','已执行','再读取'],1),R('实际流入',0,5,2,'格')],([k,n])=>{
    const read=3+(k===2?n:0),now=3+(k?n:0);
    return [head(['① 指令','② 动作','③ 反馈'][k])+rect(34,45,118,136,ice,4,slate,2)+rect(36,179-now*16,114,now*16,sky,1)+frame(36,51,114,128,1,8)+line(21,83,166,83,rose,2,'6 3')+
      tag(255,75,'目标 6 格',139)+tag(255,116,(k===2?'新读数 ':'原读数 ')+read,149,k===2?mint:ivory)+tag(255,159,k?'流入 '+n+' 格':'等待执行',148,sky),
      '控制器记录 '+read+' 格。'+(k===2?(read<6?'还差 '+(6-read)+' 格。':read>6?'超过 '+(read-6)+' 格。':'正好到达目标。'):k?'虽已流入 '+n+' 格，控制器还没获取新读数。':'已发出指令，尚未执行。')];
  }];
  const sideGap=q=>[q?'槽的标称内宽 20 mm，部件标称宽 17 mm。按居中安装、两侧必须留空的标准，比较标称和最不利尺寸。':'槽宽 20 mm。部件右移为正，分别查看两侧间隙。示意要求左右均大于零，负值表示发生重叠。',q?
    [R('内宽允许减小',0,2,1,'mm',.5),R('外宽允许增大',0,2,1.5,'mm',.5),C('查看',['标称','最不利'],1)]:
    [R('部件宽度',12,18,16,'mm'),R('横向偏移',-3,3,1,'mm',.5)],([a,b,k])=>{
      const w=q?20-a*k:20,t=q?17+b*k:a,shift=q?0:b,L=(w-t)/2+shift,Rt=w-t-L,ok=L>0&&Rt>0;
      return [head('槽 '+w+' mm · 部件 '+t+' mm')+rect(13,54,334,96,slate,7)+rect(180-w*6,54,w*12,81,ivory,1)+
        fade(.85,rect(180-t*6+12*shift,65,t*12,64,ok?teal:rose,4))+words(180,104,'总余量 '+(w-t)+' mm',139,paper)+tag(92,175,'左 '+L+' mm',149,L>0?mint:peach)+tag(268,175,'右 '+Rt+' mm',149,Rt>0?mint:peach),
        '较窄一侧 '+Math.min(L,Rt)+' mm。'+(ok?'当前尺寸可以装入并留空。':'发生接触或重叠。')+(q?'最不利时总余量为 '+(3-a-b)+' mm，'+(a+b<3?'能保证留空。':'不能保证留空。'):'偏移量 '+b+' mm，总余量不随位置变。')];
    }];
  register([
    ["science.r852.001","换个分法，东西总数不变","给每件东西找一个位置，放好后再点一次。只换分法，没有添东西或拿走东西，总数就不变。",'regroup','分筐'],
    ["science.r852.002","同一个位置，换个起点说方向","说一件东西在哪里，要先说明从哪里看。面向同一边，换一个参照物，左右的说法也可能改变。",'relativePos','起点'],
    ["science.r852.003","用叶缘和叶尖认回同一片叶","看叶片可以沿边看一圈，再看叶尖的样子。两条线索一起用，比只说颜色更容易找对。",'leafTraits','叶缘叶尖',0],
    ["science.r852.004","改一处后用原来的东西再试","改进作品前记住哪里不合适。只改一个地方，再用同一件物品试一次，才好比较。",'boxFit','重新取物',4],
    ["science.r852.005","位置相同，走过的路可以不同","比较路程要看完整路线。只看起点和终点会漏掉转弯、绕行以及走回来的部分。",'outAndBack','走过的路'],
    ["science.r852.006","多留几帧才能看清弯曲的路径","把连续画面中同一物体的位置按时间排好。中间点越充分，越容易看清运动路径怎样弯曲。",'framesCurve','轨迹'],
    ["science.r852.007","把结论限制在观察过的时段","比较连续几天的记录时要说清地点和时段。只记录上午的访问次数，就不能把结论扩大到全天。",'archive','时段','上午计数','早晨情况','下午计数','午后情况','推断整年'],
    ["science.r852.008","用同伴能核查的动作说明学会了什么","把目标写成看得见的操作和结果。遇到不一致时保留原记录，再检查顺序和判据。",'checkList','确认学会',['具体动作','完成记录','共同判据'],[1,0,2]],
    ["science.r852.009","缺测日不进入已观察日的均值","完成观察而计数为零时，这一天仍算已观察。没有观察的那一天应留作缺测，算已观察日均值时不放进分母。",'missed','缺测'],
    ["science.r852.010","容积足够还要逐边检查尺寸","按规定方向摆放时，内部长、宽、高都要能容纳物件。体积只有一个数，不能同时表示三条边的限制。",'fitVolume','物件'],
    ["science.r852.011","并行的两步中哪一步决定等待时间","两项工作能同时开始，后续工作要等两项都结束。此时决定等待时间的是较晚完成的那一项。",'concurrent','时长'],
    ["science.r852.012","执行动作后重新读取才能检查效果","控制器发出指令，装置执行动作，传感器再测量变化后的状态。只看到指令，不能断定环境已经达到目标。",'feedbackLoop','控制'],
    ["science.r852.013","把肌肉牵拉与关节转动对应起来","骨骼肌通过肌腱拉动骨。观察一个关节动作时，分别指出转动中心、被牵动的骨和产生拉力的肌肉。",'elbowSeq','骨和肌肉',1],
    ["science.r852.014","总间隙相同，偏向一边仍会卡住","总余量等于槽宽减去部件宽。部件居中时两侧间隙相等，偏移后要重新检查较窄的一侧。",'sideGap',0],
    ["science.r852.015","在加工余量下检查方案能否保证合格","设计保证值要看允许范围内最不利的尺寸组合。检查能否装入时，可以先比较最小内宽与最大外宽。",'sideGap',1]
  ],{regroup,relativePos,leafTraits,boxFit,outAndBack,framesCurve,archive,checkList,missed,fitVolume,concurrent,feedbackLoop,elbowSeq,sideGap});

  return labs;
})();
