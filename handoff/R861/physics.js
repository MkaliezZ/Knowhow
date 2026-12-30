// Offline physics studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const physics861Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('physics-861');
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
      const id='physics.'+slug, [prompt,controls,draw,check='核对物理依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate physics activity '+slug);
      lab(id,title,'physics-861-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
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
  const locate=q=>{
    const [A,B,d,v1,v2]=[
      ['列车','站台','东',6,0],['客车','站牌','东',6,0],['小船','河岸','东',4,0],['车厢','站牌','右',5,0],
      ['云','月亮','右',-4,0],['接力甲','接力乙','右',5,5],['乘客','朋友','东',6,0],['后车','前车','东',4,4],['小船','岸边树','北',6,0]
    ][q],back={东:'西',北:'南',右:'左'}[d],paired=q===5||q===7;
    return ['横轴向右表示向'+d+'。拖动时间后切换参照物，检查两个对象的间距与相对方向。'+(q===4?'只模拟照片中的相对位置。':''),
      [R('经过',0,6,3,'s'),C('参照物',[B,A]),...(paired?[R(B+'速度',2,6,v2,'m/s')]:[])],([t,k,w=v2])=>{
        const x=95+((k?0:v1-w)*t)*2.2,y=243+((k?w-v1:0)*t)*2.2,delta=round((k?w-v1:v1-w)*t),boatView=q===2||q===8;
        return [(q===4?stars():board(sky))+rect(0,119,360,35,boatView?sea:q===4?'transparent':mint,0)+
          (q===4?dot(y,86,19,ivory)+cloud(x,87):q===5?person(x,118,orange,1.2)+person(y,118,blue,1.2):
          (boatView?boat(x,127):q===0||q===3||q===6?train(x,119,1.18):car(x,119,1.14,teal,24*t))+
          (q===7?car(y,119,1.12,orange,22*t):boatView?tree(y,118,1.32):q===6?person(y,118,orange,1.12):line(y,77,y,118,slate,4)+rect(y-12,59,24,23,blue,3)))+
          tag(83,23,A+' · '+v1+' m/s',147,k?peach:paper)+tag(271,23,B+' · '+w+' m/s',156,k?paper:peach)+
          line(k?x:y,44,k?x:y,151,rose,1.5,'4 3')+arrows(x,141,y,141,q===4?paper:ocean)+track(0,t,6),
          '以'+(k?A:B)+'为参照，'+(k?B:A)+'在 '+t+' s 内'+(!delta?'相对位移为零。':'向'+(delta>0?d:back)+'移动 '+abs(delta)+' m。'),
          (v1===w?'同向同速，间距和方位不变。':'对换参照物后，相对速度的方向相反。')+(q===0?'车内固定的行李与列车同速。':'')];
      }];
  };
  const orbital=q=>{
    const names=['理想同步卫星','对接飞船','地球公转','地面建筑'],orbit=q===2;
    return ['圆形简化模型，俯视北极上方。切换随动和固定视角，观察相对位置。轨道和物体大小不按比例。',[R('转角',0,360,90,'°',15),C('视角',orbit?['以太阳为中心','随地球平移']:['远处固定视角','随地面转动'])],([a,k])=>{
      const th=k&&!orbit?0:-a,x=orbit&&k?180-45*cos(a):180,y=orbit&&k?89+45*sin(a):89;
      const mark=q===1?rect(-19,-10,19,20,orange,2)+rect(1,-13,33,26,paper,1)+rect(8,-21,16,10,teal,1):
        q===3?house(0,0,.67):rect(-19,-6,38,12,sea,1)+rect(-6,-10,12,20,paper,2);
      return [stars()+(orbit?dot(x,y,45,'none',slate,1)+sun(x,y,1.2)+dot(x+45*cos(a),y-45*sin(a),12,teal):
        dot(180,85,63,'none',slate,1)+dot(180,85,34,blue,sea,2)+place(180,85,
          line(0,0,63,0,paper,1,'3 3')+dot(34,0,4,gold)+place(q===3?34:63,0,mark,.83,q===3?90:0),1,th))+
        tag(66,31,names[q],124)+track(0,a,360),
        '已转 '+a+'°。'+(orbit?k?'地球在图中固定，太阳相对移动。':'地球相对太阳绕行。':k?'标记相对地面保持方位。':'标记随地球转动。'),
        '本图不描述全部惯性效应。'];
    }];
  };
  const linear=(desc,d,t,u='m',scale=1)=>{
    return ['在'+desc+'中改变一段的总路程和用时。先统一单位再算全程平均速度。图中点为等时记录的匀速示例。',[R('路程',d/5,d*2,d,u,d/10),R('总时间',t/4,t*2,t,'s',t/20)],([a,b])=>{
      const v=round(a/b*scale),w=a*146/d;
      return [head(desc+' · '+b+' s')+deck(121)+repeat(6,i=>fade(.23+.15*i,car(25+w*i/5,121,.62,teal,75*i)))+
        arrows(25,71,25+w,71,rose)+words(180,151,a+' '+u,251)+track(0,a-d/5,d*1.8),
        a+' '+u+' ÷ '+b+' s ≈ '+v+' '+u+'/s。','已知全程平均值，仍不能单独确定终点的瞬时速度。'];
    }];
  };
  const convert=q=>['固定路段，切换两套单位。再调整速度，读出每秒与每小时通过的距离。',[R('速度',1,40,q===1?20:5,'m/s'),C('时间尺度',['1 秒','1 分钟','1 小时'],q%3)],([v,k])=>{
    const d=v*[1,60,3600][k],unit=k===2?'km':'m';
    return [head('同一速度 · '+[1,60,3600][k]+' 秒')+deck(123)+car(45+v*6.6,122,.93,blue,12*v)+
      tag(180,59,(k===2?round(d/1000):d)+' '+unit,225)+track(0,v-1,39),
      v+' m/s = '+v*60+' m/min = '+round(v*3.6)+' km/h。'+(q===2?'1 km = 1000 m。':''),
      '从 km/h 换到 m/s 要除以 3.6。'];
  }];
  const elapsed=(start,end,offset=0)=>{
    const base=end-start;
    return ['读取累计里程和同一段的到发时刻。若把终点停留也算进去，时间区间便延长。',[R('运行',5,120,base,'min'),R('停站',0,20,5,'min'),C('终点',['抵达','再开'])],([n,k,h])=>{
      const t=n+k*h;
      return [head('同一天 · 行程示意')+line(26,98,331,98,slate,3)+line(26,98,26+n*2,98,blue,8)+line(26+n*2,98,26+(n+k)*2,98,orange,8)+
        pin(26+t*2,98)+tag(90,62,clock(start)+' 开',144)+tag(270,62,clock(start+t)+(h?' 开':' 到'),141)+tag(180,148,'经过 '+t+' 分钟',192),
        '运行 '+n+' 分钟，停站 '+k+' 分钟。所选区间用时 '+t+' 分钟。'+(offset?'里程增量 '+offset+' km，平均 '+round(offset*60/t,2)+' km/h。':''),
        '先确定同一段起止事件，再计算时间差。'];
    }];
  };
  const motionGraph=(interval,points,unit,question)=>{
    const n=points.length-1,max=Math.max(...points),xp=i=>43+i*284/n,yp=i=>149-points[i]/max*103;
    return [question+'。点选相邻区间，比较单位时间内累计量的增量。',[R('区间',1,n,1,'段'),C('标记',['折线连接','只看测点'])],([k,h])=>{
      const d=points[k]-points[k-1];
      return [board()+frame(43,46,284,103,n,4)+rect(xp(k-1),46,284/n,103,mint,1)+(h?'':repeat(n,i=>line(xp(i),yp(i),xp(i+1),yp(i+1),blue,2)))+
        repeat(n+1,i=>tap(0,i||1,pin(xp(i),yp(i),k===i?rose:ocean)+words(xp(i),yp(i)-14,points[i],52)+words(xp(i),168,i*interval+'s',55,ink,12)))+
        words(180,192,'第 '+k+' 段 · '+d+' '+unit,258),
        '第 '+k+' 段用时 '+interval+' s，位置或里程增加 '+d+' '+unit+'，段平均 '+round(d/interval)+' '+unit+'/s。'+(h?'测点之间过程未知。':'连线用于提示变化趋势。')];
    }];
  };
  register([
    ["state-the-reference-object-before-claiming-an-object-moves-or-stays-still","说明相对哪个参照物后再判断位置是否变化","判断机械运动要比较物体相对于参照物的位置是否随时间发生改变。没有交代参照物时，两个判断可能表面矛盾却各自成立。参照物本身不必相对地面静止。",'locate',0],
    ["relative-motion-pair","用同一对物体互换参照说明相对运动","列车中的乘客和路旁景物可以轮流作参照。沿同一方向轴描述时，两者相对运动的方向相反。",'locate',1],
    ["sk8u-river-verse","把诗中的轻舟与山景改写成相对位置变化","章首页借李白诗里的行船情景提出怎样描述物体运动的问题。",'locate',2],
    ["sk8u-train-window","由车窗中的相对位置判断结论能说到哪一步","两列车的配图让乘客分别观察邻车与站牌，再判断自己的车有没有开动。",'locate',3],
    ["sk8u-cloud-moon","交换云和月亮的参照关系再描述运动方向","云月位置的前后两幅图让读者从不同参照角度说明所见变化。",'locate',4],
    ["sk8u-relay-position","从接力队员的间距判断相对运动","接力棒交接图可用于分析同向奔跑时两名队员之间的位置变化。",'locate',5],
    ["jiaoke8-upper-platform","从站台与车厢解释相反的运动描述","送站场景中乘客和站台上的人看到的运动不同。",'locate',6],
    ["jiaoke8-upper-together","用间距和方位判断相对静止","课文用参照物解释运动和静止的相对性。",'locate',7],
    ["jiaoke8-upper-review","用岸边景物的相对运动复查速度计算","章末用乘船时岸景后退的描写复习参照物与运动。",'locate',8],
    ["distinguish-geostationary-observation-from-a-circular-path-around-earth","区分地面看卫星不动与绕地球的圆周路径","拓展阅读以地球静止轨道卫星与地球同步给出地面观感，同时说明它实际绕地球做圆周运动。",'orbital',0],
    ["sk8u-joined-modules","用固定标记辨认共同运动中的相对静止","货运飞船与空间站舱段的图为讨论共同运动和相对静止提供背景。",'orbital',1],
    ["suke8-lower-sun","从参照中心辨认天文学说的区别","本页对比地心说与日心说对地球位置和运动的不同解释。",'orbital',2],
    ["jiaoke8-upper-frame","用不同参考对象描述地面建筑的运动","本页说明地面上看似不动的物体也会随地球运动。",'orbital',3],
    ["convert-motion-units-by-carrying-both-the-distance-and-time-conversions","把路程和时间的单位同时换算后比较速度","速度含一个长度单位和一个时间单位。1 千米每小时等于 1000 米除以 3600 秒，所以千米每小时换为米每秒时除以 3.6，反向乘 3.6。比较不同记录时要先统一量纲和单位。",'convert',0],
    ["sk8u-sign-speed","根据距离标牌和车速估算剩余行驶时间","路边标牌和车内仪表给出不同信息，例题把车速与路程组合起来求用时。",'convert',1],
    ["jiaoke8-upper-units","将速度牌上的千米每时换成米每秒","练习引用交通标志讨论生活中的两种速度单位。",'convert',2],
    ["subtract-departure-from-arrival-in-a-matching-railway-segment","从时刻与累计里程表选取同一运行段的起止记录","列车时刻表分开到达和开车，列累计里程，正文要求比较站间平均速度。",'elapsed',490,530,80],
    ["sk8u-train-table","用到发时刻和累计里程求指定行程的平均速度","列车时刻表把站名、到达时刻、发车时刻和累计路程分行列出。",'elapsed',540,570,60],
    ["jiaoke8-upper-schedule","把列车时刻表还原为区间用时","练习提供列车运行时刻与里程表用于比较速度。",'elapsed',888,917],
    ["distinguish-a-segment-average-speed-from-a-speed-at-one-moment","区分一整段的平均速度与终点时刻的速度","跨栏时刻表和科学窗指出全程路程除以总用时表示全程平均速度，终点瞬时速度对应一个位置或时刻。",'linear','跑步全程',60,12],
    ["sk8u-race-rate","把赛跑成绩换写为每秒通过的路程","本页由赛跑引出路程与对应时间的比，并介绍米每秒等速度单位。",'linear','直道成绩',80,20],
    ["sk8u-results-table","按赛程和计时单位复核成绩表的速度栏","体育成绩表把不同比赛项目的成绩与对应的平均速度列在一起。",'linear','游泳成绩',100,80],
    ["jiaoke8-upper-average","用全程数据求变速运动的平均速度","本页把一段路程与相应用时之比定义为平均速度。",'linear','小车记录',2.4,3],
    ["jiaoke8-upper-uniform","根据等时段的路程判断匀速直行","直线运动示意图按相等时间间隔标出物体位置。",'linear','匀速直行',12,4],
    ["identify-uniform-straight-line-motion-by-equal-distance-in-equal-time-and-constant-direction","同时核对直线方向和等时段路程来判断匀速直线运动","匀速直线运动需要沿同一直线、方向保持不变，且任意相等时间内通过的路程都相等。观察记录可以对照相邻相同时段；仅等时段的个别相同样本或仅速率不变，不能保证运动是匀速直线。",'motionGraph',1,[2,5,8,11],'cm','等时位置记录'],
    ["sk8u-bubble-splits","由气泡的累计计时还原分段速度","气泡的两张记录表分别给出从起点累计的读数和各小段需要填写的量。",'bubble'],
    ["sk8u-track-splits","用赛道累计数据比较等时段的图线增量","跨栏运动记录给出多个累计路程和时刻，可绘图比较分段运动。",'motionGraph',2,[0,12,28,42],'m','累计路程图'],
    ["jiaoke8-upper-change","从等时位置与速度表识别变速运动","自动扶梯和汽车速度表用来说明匀速与变速的差异。",'motionGraph',1,[0,4,10,18],'m','三段行车记录'],
    ["compare-motion-graph-steepness-only-on-the-same-distance-and-time-scales","在相同坐标刻度下用路程增量比较图线快慢","图2.4-2用路程随时间变化的图线表示匀速直线运动，同图比较不同速度的两条直线。",'race',0],
    ["compare-runners-speeds-when-their-starting-positions-differ","用起始位置和计时区间判断领先者是否跑得更快","若两人从同一起点同时出发并沿直道同向前进，同一时刻靠前者在这段时间走得更远。起点不同时，要各自用末位置减初位置。平均速率要对齐计时区间，单个时刻的位置关系不能确定瞬时速率。",'race',1],
    ["jiaoke8-upper-race","按赛跑条件选择比较快慢的方法","百米赛跑讨论区分相同路程比时间和相同时间比路程。",'race',2],
    ["sk8u-convert-rates","把不同时间单位的速度统一再比较","练习把不同运动情景中的速度列在一起，数值所用单位并不一致。",'race',3],
    ["sk8u-railway","用线路长度和用时具体说明高铁出行的变化","物理学应用的材料以高速列车等为例，说明技术对日常生活的影响。",'deadline',0],
    ["sk8u-cone-race","确定纸锥下落比赛的比较条件","纸锥下落图把两只形状不同的纸锥放在一起，以讨论如何判断快慢。",'deadline',1],
    ["recover-the-time-over-a-fixed-distance-by-dividing-by-the-matching-speed","用同口径的路程和速度反求一段用时","自我检测中的步行到校题用路程与步行速度反求时长，并要求由小时换成分钟。",'trip'],
    ["label-an-unobserved-distance-on-a-motion-graph-as-a-model-estimate","区分里程碑原始记录与模型给出的中间位置","表2.5-4给出等间隔时刻的里程数，题目明确采用匀速直线条件并推算未列时刻的里程；同页给出路程—时间图。",'interpolate'],
    ["align-timing-events-with-distance-markers-when-measuring-average-cart-speed","测小车速度时让计时起止事件与路段标记一一对应","同一前缘或同一点经过两个标记时分别开始、停止计时。路程是两个标记的距离。若用前轮经过起点、车尾离开终点，实际计时就多算了一段车长对应的运动。",'bridge',0],
    ["sk8u-train-exit","用车头和车尾的位置核对整列车过桥的路程","过桥例题用图示区分整列车通过大桥与车头到达某地两类路程。",'bridge',1],
    ["pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments","把分段记录合成总路程和总用时，并用局部值识别变速","每段测量要来自同一次连续运动，计时边界对齐。先相加路程和实际经过的时间，包括题目规定的停顿，再用总路程除以总用时。比较前后各段的路程和用时也能找出快慢变化。",'splitTime',0],
    ["jiaoke8-upper-segment","由全程与前半程数据还原后半程","小车运动记录分别列出全程和前半程的路程与时间。",'splitTime',1],
    ["distinguish-sensor-range-change-from-path-length-after-a-turn","从固定传感器的距离记录判断折返路程","图1.4-3中传感器记录物体相对传感器的距离。沿着与固定传感器相连的直线运动时，读数变大表示远离。若曾折返，首末距离之差无法给出完整路程。",'pathLength',0],
    ["distinguish-distance-before-and-after-a-change-in-a-segment-diagram","沿事件分界识别变化前后两段并核对总距离","图2.5-7和表2.5-5用同一事件顺序把总距离分成前后两段，再据分段表补合计。题目改用虚构动画读图，不设现实行为条件。",'pathLength',1],
    ["suke8-lower-distance","区分反应时段和制动时段的路程","停车距离图把发现情况到停止的过程分成两段。",'pathLength',2],
    ["explain-inertia-with-frame-and-contact-change","分清参照物与先受力的部件，解释惯性现象","从地面观察，未明显受水平合力的物体会在短时保持原来速度。承载物受到新的力可能先改变速度，两者出现相对运动。惯性是保持运动状态的性质，描述性质时无需画一支“惯性力”来充当真实接触力。",'stopCar'],
    ["sk8u-snapshot-gap","用两张位置图限定对中间运动过程的判断","游戏前后的对比图让读者找出哪些同学相对固定景物改变了位置。",'replay'],
    ["return-position-motion","用中间时刻的位置检验起终点相同是否代表静止","判断机械运动要看位置随时间的变化。起点和终点相同，也可能在中间离开又返回。",'orbit',0],
    ["jiaoke8-upper-mechanical","按运动路线区分直线和曲线运动","教材把宏观物体的机械运动按路线形状分类。",'orbit',1],
    ["eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle","在同轴轮径记录中分开角转量与边缘路程","两边弧长都非零但相等，不符合相同转角且半径比 4∶1 的条件，应优先核对弧长栏的对象和读数。",'orbit',2],
    ["sk8u-straight-criteria","把运动方向和快慢作为两个判断条件","直线运动的介绍从路线是否弯曲和运动快慢是否变化两方面分类。",'curve',0],
    ["suke8-lower-track","用速度和方向辨认运动状态的变化","过山车的情境展示了快慢改变和转弯等不同运动。",'curve',1],
    ["suke8-lower-change","区分速率改变和速度方向改变","列车减速和球改变方向都是运动状态改变的实例。",'curve',2],
    ["classify-a-motion-route-from-intermediate-points-instead-of-just-its-endpoints","从实际经过的中间点辨认直线与曲线路径","图2.1-4对比直轨列车与弯曲山道车辆。正文按实际经过的路线区分直线或曲线运动。",'curve',3],
    ["compare-shutter-durations-with-aperture-fixed-to-interpret-motion-blur","固定光圈后用曝光时间解释运动拖影","图5.3-8和图5.3-9分别比较光圈与清晰范围、快门时间与运动画面。用相同光圈、相同运动速度的两张记录隔离快门时间的影响。",'shutter'],
    ["choose-which-part-of-an-everyday-device-a-physics-observation-needs-to-follow","观察生活装置时先确定要跟踪哪一部分","图2列出风扇、茶壶和彩色纹样等日常材料。正文区分熟悉的现象与尚待理解的原理。",'rotor'],
    ["select-a-clock-or-video-timebase-and-compute-the-interval-between-the-same-events","选择合适的计时工具，用起止时刻的差记录时长","时刻表示某事件何时发生，时长是两时刻之差。人工秒表适合许多秒级活动，但起停有反应时间，过短的动作可选有时间标记的录像逐帧比较。更细的显示分度不能自动消除人工按键误差。",'timer',0],
    ["sk8u-watch-display","把秒表上的分和秒合并为同一段时间","计时工具图片与时间单位换算说明提示先分清分钟栏和秒栏。",'timer',1],
    ["jiaoke8-upper-stopwatch","从秒表时间拆出分和秒","本页说明小时、分钟和秒的关系并介绍时间测量。",'timer',2],
    ["sk8u-same-clock","区分统一授时和记录一段用时","北斗系统的介绍把定位和授时列成不同服务，可联系钟表校时理解。",'sync'],
    ["read-vertical-energy-cycle-at-turning-point","用时刻记录辨认竖直往返运动中的转折点","章末的上下往返模型在转折位置会改变运动方向。在理想竖直运动中，瞬时速度为零不代表机械能也为零。",'rise',0],
    ["sk8u-apple-trace","从等时曝光照片辨认下落过程中的速度变化","苹果下落的频闪照片用相同曝光时间间隔记录连续位置。",'rise',1]
  ],{
    locate,orbital,linear,convert,elapsed,motionGraph,
    race:q=>{
      const [a,b,start]=[[3,2,4],[6,5,8],[6,16/3,6],[8,7,4]][q];
      return ['甲乙沿同一直线匀速运动。改变起跑线和经过时间，区分当前位置与这一段内走过的路程。',[R('经过',1,8,start,'s'),C('起点',['相同','乙领先 10 m'])],([n,k])=>[
        head(q===3?'甲 8 m/s · 乙 420 m/min':'共同计时 · 已经过 '+n+' s')+repeat(2,i=>{
          const x=29+(i?k*10:0)*3.92,d=n*(i?b:a);
          return line(x,77+i*58,x+d*3.92,77+i*58,i?teal:blue,5)+pin(x+d*3.92,77+i*58)+words(91,62+58*i,label(i)+'程 '+round(d,1)+' m',145);
        })+track(0,n-1,7),'甲位置 '+round(a*n)+' m，乙位置 '+round(b*n+k*10)+' m。甲路程 '+round(a*n)+' m，乙路程 '+round(b*n)+' m。',
        '本例两人同样时长内，甲路程较长，速度较大。']];
    },
    deadline:q=>['固定同一'+(q?'下落高度':'线路距离')+'，拖动用时比较平均速度。两者都从同一位置出发。',[R('甲用时',1,12,4,q?'s':'h'),R('乙用时',1,12,6,q?'s':'h')],([n,k])=>{
      const d=q?3:300,u=q?'m/s':'km/h';
      return [head('同程 '+d+(q?' m':' km'))+[n,k].map((v,i)=>tag(48,70+61*i,label(i),70)+rect(90,54+61*i,21*v,32,i?teal:blue,3)).join('')+
        tag(180,177,n===k?'同时结束':(n<k?'甲':'乙')+'先结束',191),'甲平均 '+round(d/n)+' '+u+'，乙平均 '+round(d/k)+' '+u+'。','图中柱长表示用时。'];
    }],
    trip:()=>['将同一线路长度和平均速度换成相同单位，再读所需时间。',[R('路线',100,3000,900,'m',100),R('速度',1,10,3.6,'km/h',.2)],([n,k])=>[
      head('时间 = 路程 ÷ 平均速度')+line(24,107,327,107,fog,8)+line(24,107,24+n/10,107,teal,8)+person(24+n/10,106,orange,1.28)+tag(180,164,round(n/1000/k*60,2)+' min',194),
      n+' m = '+round(n/1000)+' km，预计用时 '+round(n/1000/k,3)+' h，约 '+round(n/1000/k*60,2)+' 分钟。']],
    interpolate:()=>['设 10:00 到 10:04 的累计里程从 14 到 18 km。选中间时刻，改变模型，查看端点是否相同。',[R('经过',0,4,2,'分钟'),C('假设',['匀速','先慢后快'])],([n,k])=>{
      const f=t=>k?t*t/4:t;
      return [head('起点和终点均为实测')+frame(42,48,276,99,4,4)+repeat(16,i=>line(42+17.25*i,147-f(i/4)*24.75,42+17.25*(i+1),147-f((i+1)/4)*24.75,blue,3))+
        pin(42+n*69,147-24.75*f(n))+track(0,n,4),clock(600+n)+' 对应 '+(14+f(n))+' km。'+(n&&n<4?'属于模型推算。':'属于已知记录。'),
        '不同过程可具有相同的起止点。'];
    }],
    bubble:()=>['从同一起点累计计时。移动中间标记的到达时刻，比较两段各自用时。',[R('中点时刻',1,8,4,'s'),C('计算段',['前 20 cm','后 20 cm'])],([n,k])=>[
      head('气泡 · 累计记录')+rect(28,61,304,50,ice,18,teal,2)+[0,n,9].map((v,i)=>dot(49+131*i,86,14,k===i||k+1===i?sea:paper,blue,1.6)+
        words(49+131*i,137,v+' s',70)).join('')+track(0,n-1,7),
      '所选段用时 '+(k?9-n:n)+' s，平均 '+round(20/(k?9-n:n))+' cm/s。']],
    bridge:q=>['固定起点为车头刚过 A，改变末事件和车辆长度，看同一个车头的位移。',[C('末事件',['车头到 B','车尾到 B']),R('车长',1,5,3,q?'×50 m':'cm')],([n,k])=>{
      const a=q?50:1;
      return [head(q?'桥面长 450 m':'两标记相距 9 cm')+line(65,131,227,131,slate,5)+
        repeat(2,j=>line(65+162*j,54,65+162*j,146,rose,1.5,'3 4')+words(65+162*j,164,j?'B':'A',36))+
        rect(227-18*k*(1-n),93,18*k,34,teal,3)+pin(227+18*k*n,110)+arrow(65,72,227+18*k*n,72,blue,3)+
        tag(180,185,(9+k*n)*a+(q?' m':' cm'),156),'车头前移 '+(9+k*n)*a+(q?' 米。':' 厘米。'),'车尾到达 B 时，车头已多走一个车身长度。'];
    }],
    splitTime:q=>['两段等长。分别移动分段用时，比较各段速度与全程平均。',[R('前段',.5,4,q?2.2:1,'s',.1),R('后段',.5,4,q?1.4:2,'s',.1)],([n,k])=>{
      const d=q?1.8:30,u=q?'m':'cm';
      return [head('每段 '+d+' '+u)+rect(26,68,n*38,43,blue,3)+rect(26+38*n,68,k*38,43,teal,3)+
        tag(92,141,'前 '+round(d/n,2),144)+tag(269,141,'后 '+round(d/k,2),144)+words(180,187,'速度单位 '+u+'/s',262),
        '总时长 '+round(n+k)+' s，全程平均 '+round(d*2/(n+k))+' '+u+'/s。','条长代表用时。直接平均分段速度通常不能给出全程平均。'];
    }],
    pathLength:q=>{
      const [a,b,z,u]=[[20,55,35,'cm'],[3,8,14,'m'],[0,12,33,'m']][q],max=q===0?65:q===1?20:45;
      return ['按三次位置记录分两段。相邻两点之间不折返，移动中间位置与终点，分别算路程和位移。',[R('中点',0,max,b,u),R('终点',0,max,z,u)],([n,k])=>{
        const x=v=>25+310*v/max;
        return [head(['传感器距离','事件位置','两段距离'][q])+vector(x(a),62,x(n)-x(a),0,blue)+vector(x(n),95,x(k)-x(n),0,teal)+line(x(n),62,x(n),95,slate,1,'3 3')+
          vector(x(a),138,x(k)-x(a),0,rose)+tag(180,178,'起点 '+a+' '+u+' · 右为正',240),
          '总路程 '+(abs(n-a)+abs(k-n))+' '+u+'，位移 '+(k-a)+' '+u+'。'+(a<=n&&n<=k?'一直向右或停留。':'请核对是否折返。'),
          '红色表示位移，方向由起终点决定。'];
      }];
    },
    stopCar:()=>['模型车在第 2 秒突然停下。忽略阻力与接触摩擦，在停车后短时间内追踪泡棉块。',[R('时刻',0,3,2.5,'s',.1),C('参照',['地面','车体'])],([n,k])=>{
      const x=Math.min(n,2)*58,off=k?x:0;
      return [head('停车前后 · 理想示意')+deck(133)+rect(59+x-off,96,141,24,blue,2)+wheel(81+x-off,124,9)+wheel(177+x-off,124,9)+
        rect(89+58*n-off,63,35,33,gold,3)+line(316-off,44,316-off,129,rose,3,'4 3')+track(0,n,3),
        (n>=2?'车先停，泡棉仍以原速度向前。':'车与块同速。')+'参照为'+(k?'车体。':'地面。'),'保持运动状态源于惯性，不额外施加向前的惯性力。'];
    }],
    replay:()=>['固定机位，比较直达和中途折返的两段记录。只看首末两帧会丢掉哪些信息？',[R('帧',0,4,2),C('过程',['直接经过','中途折返'])],([n,k])=>{
      const x=k?[41,209,137,234,322][n]:41+n*70.25;
      return [board(sky)+deck(141)+line(180,55,180,139,slate,4)+dot(180,50,13,gold)+person(x,139,teal,1.19)+
        fade(.3,person(41,139)+person(322,139))+track(0,n,4),'第 '+n+' 帧，在路灯'+(x<180?'左侧。':'右侧。')+(k?'过程包含折返。':'过程不折返。')];
    }],
    orbit:q=>['转动圆盘，分别观察转角、轮缘路程和起终点直线距离。',[R('转角',0,360,q===2?180:360,'°',15),R('外半径',3,8,6,'cm')],([n,k])=>{
      const x=96+9*k*sin(n),y=85-9*k*cos(n);
      return [board()+dot(96,85,9*k,wash,slate,2)+dot(96,85,18,mint,forest,2)+place(96,85,line(0,0,0,-9*k,ink,2)+pin(0,-18,forest),1,n)+
        line(96,85-9*k,x,y,rose,1.6,'4 2')+pin(x,y)+tag(259,56,'外 '+round(rad(n)*k,2)+' cm',166)+tag(259,104,'内 '+round(rad(n)*2,2)+' cm',166,mint)+track(0,n,360),
        '转角 '+n+'°，外点路程 '+round(rad(n)*k)+' cm，首末直线距离 '+round(2*k*sin(n/2))+' cm。','固定在同一盘上的两点转角相同，半径大的点路程更长。'];
    }],
    curve:q=>['保持观察间隔相同。分别改路径和速率，判断速度方向与大小是否都不变。',[C('路径',['直线','半圆'],q===1||q===3?1:0),C('快慢',['等速','加快'],q===2?1:0),R('时刻',0,6,3,'s')],([n,k,t])=>{
      const f=j=>k?j*j/36:j/6,X=j=>n?180-112*cos(180*f(j)):68+224*f(j),Y=j=>n?141-112*sin(180*f(j)):141;
      return [board()+path(n?'M68 141A112 112 0 0 1 292 141':'M68 141H292','none',slate,2)+
        repeat(7,j=>tap(2,j,dot(X(j),Y(j),7,t===j?rose:teal)))+place(X(t),Y(t),vector(0,0,k?t*5:24,0,rose),1,n?180*f(t)-90:0)+track(2,t,6),
        '第 '+t+' 秒，'+(n?'速度方向随位置改变。':'路径方向固定。')+(k?'速率逐渐增大。':'速率保持相同。'),'匀速直线运动需要大小和方向同时不变。'];
    }],
    shutter:()=>['画面比例固定，调快快门或改变水平运动速度，比较曝光期间的位移。',[C('曝光',['1/250 s','1/100 s','1/25 s']),R('速度',1,6,4,'m/s')],([n,k])=>{
      const d=100*k/[250,100,25][n];
      return [head('理想曝光 · 匀速横移')+rect(32,52,296,88,night,6)+repeat(31,j=>fade(.17,dot(51+10*d*j/30,97,14,gold)))+track(1,k-1,5),
        '曝光内位移 '+round(d)+' cm。时间越长，位置叠加范围越大。'];
    }],
    rotor:()=>['给一片扇叶加标记，比较它与中轴、底座的位置。',[R('旋转角',0,360,60,'°',10),C('跟踪',['叶尖','轴心'])],([n,k])=>[
      board()+rect(162,81,36,73,slate,4)+dot(180,83,69,wash,slate,2)+place(180,83,repeat(3,j=>place(0,0,oval(0,-34,14,27,teal),1,j*120))+pin(0,k?0:-59),1,n)+track(0,n,360),
      '转角 '+n+'°，'+(k?'轴心位置不变。':'扇叶标记沿圆周移动。')]],
    timer:q=>['读取秒表记录，核对分、秒与累计时长。',[R(q?'分钟':'起点',0,q?6:10,q?2:7.4,q?'分':'s',q?1:.1),R(q?'秒':'终点',q?0:10,q?59:20,q===1?8:q===2?18:12.1,'s',q?1:.1)],([n,k])=>{
      const t=q?n*60+k:round(k-n);
      return [board()+dot(98,98,77,paper,slate,4)+repeat(60,i=>place(98,98,line(0,-69,0,i%5?-64:-57,slate,1.4),1,i*6))+
        place(98,98,arrow(0,0,0,-55,rose,3),1,t*6)+tag(260,95,t+' s',147,night,paper),
        q?n+' × 60 + '+k+' = '+t+' s。':k+' − '+n+' = '+t+' s。','长针一分钟转一圈。'];
    }],
    sync:()=>['两块时钟接收同一对时信号。观察校准前后差值与计时用途。',[R('乙钟偏快',1,40,15,'s'),C('状态',['校准前','同步后'])],([n,k])=>[
      split('甲钟','乙钟')+repeat(2,i=>tag(91+178*i,99,'12:00:'+String(k?0:i*n).padStart(2,'0'),151,night,paper))+track(0,n-1,39),'两钟相差 '+(k?0:n)+' 秒。对时确定统一时刻，计时还需要起止事件。']],
    rise:q=>['取 g = 10 m/s²，忽略空气阻力。沿等时间间隔检查高度与瞬时速度。',[R('时间',0,1.2,q?.6:.4,'s',.1),C('状态',['竖直上抛','自由下落'],q)],([n,k])=>{
      const y=t=>k?7.2-5*t*t:6*t-5*t*t,v=k?-10*n:6-10*n,h=round(y(n)),s=k?15:62;
      return [board(sky)+deck(153)+repeat(7,j=>dot(98+8*j,153-y(j*.2)*s,4,slate))+dot(203,153-h*s-8,8,orange)+
        vector(203,153-h*s-8,0,-v*2,rose)+tag(283,63,h+' m',118)+tag(283,114,v.toFixed(1)+' m/s',126)+track(0,n,1.2,29,181),
        '取向上为正，离地 '+h+' m，速度 '+round(v)+' m/s。'+(v===0?'瞬时速度为零，重力仍在作用。':'')+'示意各时刻横向错开。'];
    }]
  });
  const crate=(x,y,w=39,h=33)=>rect(x-w/2,y-h,w,h,sand,3,earth,1.5)+line(x-w/2+3,y-3,x+w/2-3,y-h+3,clay,2);
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);
  const spring=(x,y,w,h=10)=>place(x,y,path('M0 0H'+w*.08+ids(18).map(i=>'L'+w*(.1+.8*i/17)+' '+(i%2?h:-h)).join('')+'L'+w*.92+' 0H'+w,'none',ocean,2.6));
  const work=(f,d,k)=>['只核算箭头所示恒力的功。调整力的大小、方向或沿轨道路程，比较有力和有功的条件。',[R('力',1,40,f,'N'),R('向右路程',0,6,d,'m'),C('力向',['向右','竖直','向左'],k)],([F,s,i])=>{
    const x=36+40*s;
    return [head('向右运动 · 路程 '+s+' m')+deck(125)+fade(.35,crate(36,125))+crate(x,125)+vector(x,108,1.75*F*cos(i*90),-1.75*F*sin(i*90))+
      ruler(36,130,240,6)+track(1,s,6),'恒力 '+F+' N，沿力方向位移分量 '+s*Math.round(cos(i*90))+' m，功为 '+F*s*Math.round(cos(i*90))+' J。'];
  }];
  const lift=(q,F,d,time=2)=>['上提、平移分段计。改变两段长度，图中力始终竖直向上，g 取 10 N/kg。'+(q===4?'调换路线顺序看功是否改变。':''),
    [R('升高',0,d*2,d,'m',d/5),R(q===5?'线路水平投影':'平移',0,q===5?30:3,q===5?15:1,q===5?'km':'m',.1),...(q===4?[C('次序',['先上提','先平移'])]:q===6?[R('地板层数差',0,8,3,'层')]:[])],([h,s,k=0])=>{
      const x=45+s*(q===5?8:80),y=148-h*42/d,b=q===4&&k,a=b?x:45,c=b?148:y,H=q===6?h*k:h;
      return [head((q===6?'每层 '+round(h)+' m · 重 500 N':'竖直力 '+F+' N')+' · '+(q===5?'调水示意':'分段示意'))+deck(149)+line(45,c,x,c,blue,4)+line(a,148,a,y,rose,4)+
        fade(.4,crate(45,148))+crate(x,y,32,20)+vector(x,y-10,0,-19,rose)+track(0,h,d*2),
        '竖直升高 '+round(H)+' m，竖直向上作用力做功 '+round(F*H)+' J。水平段不贡献竖直力的功。'];
    }];
  const power=(q,W,t,w=0)=>['改变有效做功时间与暂停长度，比较两个时间窗口。图中斜段按恒功率，平台段不再做目标功。',[R('完成的功',W/5,2*W,W,'J',W/10),R('工作时长',1,t*2,t,'s'),R('停顿',0,12,w,'s')],([a,b,k])=>{
    const x=35+286*b/(b+k),y=146-a*48/W;
    return [head('累计功 / J · 横轴时间 / s')+frame(35,43,286,103,8,4)+line(35,146,x,y,teal,4)+line(x,y,321,y,orange,4)+pin(x,y)+
      words(35,165,'0',35)+words(314,165,b+k+' s',62)+track(2,k,12,45,182,270),'工作段 '+round(a/b)+' W，全程 '+a+' J ÷ '+(b+k)+' s ≈ '+round(a/(b+k))+' W。'];
  }];
  const ramp=(q,l,h,F,G0)=>['匀速沿直坡上行。切换理想与有阻力的坡面，比较牵引距离和实际升高。改变坡长时固定端点高度差。',[R('坡长',h,l*1.4,l,'m',.1),R('沿坡阻力',0,50,q===2?0:F-G0*h/l,'N',1)],([L,f])=>{
    const a=Math.asin(Math.min(1,h/L))*180/PI,x=75+159*cos(a),y=166-159*sin(a),P=G0*h/L+f,W=P*L;
    return [board()+path('M75 173L'+x+' '+(y+7)+'V173Z',mint,sea,1.5)+place(75,173,crate(72,0,32,26)+vector(72,-13,57,0,rose),1,-a)+tag(270,41,'重 '+G0+' N',128)+tag(270,78,'高 '+h+' m',128)+track(0,L-h,l*1.4-h,31,185,298),
      '沿坡拉力 '+round(P)+' N，拉力功 '+round(W)+' J，有用功 '+round(G0*h)+' J，效率 '+round(100*G0*h/W,1)+'%。'];
  }];
  register([
    ["work-aligned-force","判断某个力是否沿位移做功","一个力做功要看物体是否在该力方向上有位移。同向时功等于力乘沿该方向的位移。",'work',18,5,0],
    ["suke9-upper-work-unit","把同向力与移动距离换算为焦耳","本节从举高物体认识做功，并给出功的计算和焦耳的意义。",'work',5,3,0],
    ["suke9-upper-work-conditions","同时检查有力和沿力方向移动两个条件","页面比较不同受力和运动情形，要求判断指定的力是否做功。",'work',30,0,0],
    ["compare-work-with-aligned-force-and-its-own-displacement","用对应的受力与同方向位移计算机械功","恒力方向与物体位移同向时，功等于 F s，单位是焦。不同阶段的力或位移应分项对应。分析“某个力做功”时用该力自身的大小和对应位移，不能把其他阶段的路程全套进来。",'lift',0,18,.45],
    ["eight-lower-match-vertical-work-across-routes-with-the-same-load","从起终高度核对改走路线后竖直力所做的功","24÷40=0.6 m 是竖直上升量。终点高度是 0.3+0.6=0.9 m；水平位移不会写入这一托力的功。",'lift',4,30,.5],
    ["sk8u-water-lift","分清调水线路上的输水距离与提升高度","南水北调资料通过分级泵站和沿程输送介绍水向高处运动的情景。",'lift',5,100,20],
    ["suke9-upper-lift-work","比较匀速提升同一物体所做的功","水桶算例把质量、重力和提升高度联系起来，并讨论速度的影响。",'lift',2,40,1.5],
    ["suke9-upper-climb-height","估算上楼功率要用竖直高度","上楼功率估测任务要求选取重力、高度及经过时间等数据。",'lift',6,500,3],
    ["power-work-rate","用功率比较做功快慢","功率是单位时间内做的功。做功相同、用时越短，平均功率越大。",'power',0,360,12],
    ["compute-power-over-a-stated-window-including-pauses","按明确的时间窗口处理瞬时工作与停顿中的平均功率","一段时间的平均功率等于这段内做的总功除以经过时间。若要评估全程，等待和停顿应计入时间，停顿时只累计实际仍在发生的功。选择时段前要先说明比较对象。",'power',1,24,3,5],
    ["suke9-upper-work-rate","用单位时间的做功量比较功率","教材借路程与时间之比引出功与时间之比及其单位瓦。",'power',2,96,8],
    ["suke9-upper-duration-boundary","区分移动用时与全程平均功率","实践题把水平推力、通过距离和经过时间放在一起考查做功快慢。",'power',3,120,6],
    ["suke9-lower-symbols","借单位表分清功的符号与功率的单位","附录按物理量和单位分列名称、符号与换算说明，字母的位置很重要。",'power',4,90,10],
    ["ramp-push-distance","沿斜面推物时选择与推力同向的路程","推力恒定且沿斜面向上时，推力做的功等于推力乘物体沿斜面移动的距离。竖直升高量用于计算克服重力做的功。",'ramp',0,5,2,60,150],
    ["suke9-upper-slope-efficiency","从斜面长度和高度计算机械效率","斜面举例说明用较长路程换取较小拉力，同时还要克服摩擦。",'ramp',1,3,1,20,48],
    ["eight-lower-compare-ramps-with-a-matched-rise-before-inferring-effort","对准同一个竖直升高量后才从坡长判断理想拉力","无摩擦时沿坡力等于重力乘高度与坡长的比。较长坡的比为 0.30，大于较短坡的 0.25。",'ramp',2,1,.5,12,24],
    ["infer-a-steady-traction-force-from-mechanical-output-power-and-speed","用同向牵引的机械功率和匀速速度反求牵引力","同一段时间内，恒定同向力做的功是力乘路程。用路程除以这段时间得到速度，所以牵引功率等于力乘速度。若给的是输入功率，应先依效率换算为牵引输出。",'traction'],
    ["sum-the-work-of-one-agent-only-while-its-force-acts","把同一施力者的功按记录分段再合计","第 1 题把整个路线按松手点分开。用新记录追踪同一施力者在哪些段真正施力，再把这些段的功加起来。",'coast'],
    ["convert-level-number-differences-to-height-before-computing-power","由标号差求竖直高度，再计算指定阶段功率","第 4 题以楼层标签给出起止位置。设层间高度统一时，应按两标签相隔的间隙个数取得竖直高度，再由对应的时间求功率。",'levels'],
    ["eight-lower-use-a-work-budget-for-constant-power-handovers","以同一任务的剩余功核算两段不同功率的交接","乙首段做 400 J，尾段还需 600÷60=10 s，含等待为 5+4+10=19 s。甲用 1 000÷50=20 s。",'relay']
  ],{work,lift,power,ramp,
    traction:()=>['匀速牵引，拉力沿速度方向。保持功率不变，拖动车速，观察每秒牵引距离与拉力。',[R('车速',1,6,2,'m/s'),R('输出功率',10,60,36,'W')],([v,P])=>[
      head('每秒输出 '+P+' J')+deck()+fade(.35,car(40,140))+car(40+v*34,140)+vector(40+v*34,120,2*P/v,0)+track(0,v-1,5),'牵引力 = 功率 ÷ 速度 ≈ '+round(P/v)+' N。']],
    coast:()=>['推块施力后撤走。改变撤力位置与撤力后路程，核算推块做功。',[R('受推',0,5,3,'m'),R('滑行',0,5,2,'m')],([s,d])=>[
      head('实线受推 · 虚线自由滑行')+deck()+line(35,92,35+s*28,92,teal,5)+line(35+s*28,92,35+(s+d)*28,92,rose,3,'6 4')+pin(35+s*28,92)+car(35+(s+d)*28,140,.8)+track(0,s,5),'推力功 4 × '+s+' + 0 × '+d+' = '+4*s+' J。']],
    levels:()=>['单位标记间距 0.25 m，调整首尾位置，读取 4 N 竖直力的功率。',[R('起点',1,4,2,'号'),R('终点',5,8,6,'号'),R('耗时',1,8,2,'s')],([a,b,t])=>[
      head('标高尺 · 每格 0.25 m')+repeat(8,j=>line(76,48+j*18,220,48+j*18,fog,1)+words(58,53+j*18,8-j,24))+fade(.4,crate(180,193-18*a,21,13))+crate(180,193-18*b,21,13)+arrow(126,174-18*(a-1),126,174-18*(b-1),rose)+tag(270,106,b-a+' 格'),'高差 '+(b-a)/4+' m，功 '+(b-a)+' J，平均功率 '+round((b-a)/t)+' W。']],
    relay:()=>['需要 600 J 有用功，甲以 40 W 先做，乙以 25 W 接手。推移交接点，检查总用时。',[R('甲工作',0,15,10,'s'),R('乙功率',10,50,25,'W')],([t,P])=>[
      head('总任务 · 600 J')+bar(32,78,296,t,15,teal,gold,39)+tag(92,142,'甲 '+40*t+' J')+tag(262,142,'乙 '+(600-40*t)+' J')+track(0,t,15),'乙还需 '+round((600-40*t)/P)+' s；合计 '+round(t+(600-40*t)/P)+' s。']]
  });
  const flow=(name,input,output,rest,W,x,u='J')=>['观察'+name+'的能量分配。设定固定输入中的有用份额，核查其余能量去向。',[R(input,W/2,W*2,W,u,W/10),R('有用占比',0,100,x,'%',.1)],([a,r])=>{
    const b=a*r/100;
    return [head(name+' · '+input+' '+a+' '+u)+path('M36 100H113C166 100 166 62 217 62','none',teal,r*.47+.1)+path('M36 100H113C166 100 166 138 217 138','none',orange,(100-r)*.47+.1)+
      panel(13,70,90,60)+words(58,105,a+' '+u,82)+tag(274,62,output+' '+round(b),131,mint)+tag(274,138,rest+' '+round(a-b),131,peach)+track(1,r,100),
      output+' '+round(b)+' '+u+'，'+rest+' '+round(a-b)+' '+u+'；效率 '+r+'%，取整后显示 '+Math.round(r)+'%。'];
  }];
  const needed=(W,r)=>['指定最低效率与有用功，把输入调到上限，再试试更高效率的情形。',[R('目标有用功',W/2,2*W,W,'J',W/10),R('最低效率',25,100,r,'%'),R('输入 / 有用',1,4,1.5,'倍',.1)],([a,k,s])=>[
      head(100/s>=k?'当前效率达标':'当前输入超过上限')+bar(27,73,76*s,1,s)+line(27+7600/k,57,27+7600/k,116,rose,3)+tag(180,139,'输入上限 '+round(a*100/k)+' J',220)+track(2,s-1,3),
      '有用功 '+a+' J，总功 '+round(a*s)+' J，效率 '+round(100/s,1)+'%。总功不得超过 '+round(a*100/k)+' J。']];
  const energyDuel=q=>{
    const [A,B,x,y]=q===0?[8,16,4,4]:q===1?[6,9,4,3]:[5,5,1,.2];
    return [q===0?'同一装置提升相同高度，改变第二次负载，固定额外功。':q===1?'改变两台装置的负载和损耗，观察更高效率的可能来源。':'甲用力 3 N 拉 2 m，乙用力 4 N。固定有用功 5 J，拖动乙的拉动距离，比较省力与效率。',
      q===2?[R('乙拉动',1.25,2,1.3,'m',.05)]:[R('乙有用功',2,18,B,'J'),...(q?[R('乙额外功',1,8,y,'J')]:[])],([b,f=y])=>{
        const n=q===2?5:b,d=q===2?4*b:b+f;
        return [split('甲 · '+(A+x)+' J','乙 · '+round(d)+' J')+repeat(2,i=>{
          const a=i?n:A,t=i?d:A+x,X=i?196:18;
          return bar(X,70,145,a,t)+words(X+72,117,'有用 '+a+' J',137)+words(X+72,147,round(a/t*100,1)+'%',142,green,21);
        }),'甲效率 '+round(A/(A+x)*100,1)+'%，乙效率 '+round(n/d*100,1)+'%。'+(q===2?'甲始终更省力。':'两个数值可比较，单因素解释还须核查对照条件。')];
      }];
  };
  const pulley=(q,W,n=1,h=12)=>['示意匀速提升，轻绳不可伸长，忽略轮重与阻力。点选支承模式，比较轮心、承重段数、用力方向与自由端行程。',[C('模式',['直接拉','定滑轮','单动轮','三段组'],n),R('提升',0,30,h,'cm'),R('重物',2,90,W,'N',2)],([k,h,G0])=>{
    const m=Math.max(k,1),y=130-h*1.5,d=h*m,Y=y-10;
    const rope=(x,y,a,b)=>line(x,y,a,b,earth,2);
    return [board()+line(55,14,310,14,slate,6)+crate(147,y+24,36,22)+
      (k===0?rope(147,14,147,y)+vector(147,y-15,0,-31):
       k===1?rope(147,34,147,y)+wheel(164,34,17,h*5)+rope(181,34,181,69+h*1.5)+vector(181,64+h*1.5,0,28):
       wheel(147,Y,16,-h*5)+rope(147,Y,147,y+3)+rope(131,k===2?14:34,131,Y)+
       (k===2?rope(163,17,163,Y)+vector(163,60,0,-40):wheel(115,34,16,h*10)+rope(99,34,99,Y)+rope(99,Y,147,Y)+rope(163,17,163,Y)+vector(163,60,0,-40)))+
      tag(254,53,round(G0/m)+' N',122)+tag(254,94,'绳端 '+d+' cm',122)+choose(['直接拉','定滑轮','单动轮','三段组'],k,0),
      (k?'有效承重 '+m+' 段':'直接提升')+'，输入端向'+(k===1?'下':'上')+'移动 '+d+' cm，省力比 '+m+'，输入功和提升功均为 '+round(G0*h/100)+' J。'];
  }];
  register([
    ["compute-heat-engine-efficiency-for-the-same-system-and-load","以有效机械功除以同工况燃料能量评估热机效率","用燃料完全燃烧释放的能量作为常见比较口径，热机效率等于目标机械功与该输入能量之比。比较装置应使用同样用途和时间窗，并检查排气、摩擦、冷却等能量去向。",'flow','热机','燃料放热','轴功','其余',240,30,'kJ'],
    ["eight-lower-reconcile-a-rounded-efficiency-record-with-mechanical-work-limits","核对显示为百分之百的记录和原始机械功","原数给出 202÷200=101%，在题设的被动耗散边界下矛盾。需要复查测量及条件，舍入显示不会改变边界内的功。",'flow','显示精度','总功','有用功','额外功',200,99.6],
    ["classify-useful-total-and-extra-work-from-the-stated-task","根据任务界定有用功、总功和额外功","机械效率为有用功除以输入总功。提升指定重物时，有用功通常是重物重力乘升高高度，输入功可用拉力乘对应绳端位移。抬动轮、克服摩擦等消耗可能属于额外功，分类由任务和所选边界确定。",'flow','指定任务','输入','有用功','额外功',24,75],
    ["suke9-upper-lifting-purpose","根据提升任务分出有用功和额外功","本页把提升钩码的目标与提升动滑轮、克服摩擦所需的功区分开。",'flow','货物提升','总功','提升货物','其余',80,75],
    ["suke9-upper-index-mechanical","在索引中区分机械功与机械效率","附录续表并列机械功、机械能与机械效率的中英文条目。",'flow','机械效率','总功','有用功','额外功',100,60],
    ["suke9-lower-energy-branch","依据有用输出读取能量分支图","小轿车和节能灯的能量分配图把输入分成有用输出和其他去向。",'flow','照明灯','电能','发光','其余',80,25],
    ["reverse-a-mechanical-efficiency-target-into-an-input-work-limit","从机械效率目标反推允许的总功","算例分别标注物体所得的有用功和机构输入总功。固定任务后，可将效率门槛改写成总功上限，并据此比较候选记录。",'needed',18,75],
    ["suke9-upper-efficiency-reverse","用效率反查提升过程需要的总功","滑轮提升练习要求联系负载、拉力和移动距离评价机械效率。",'needed',90,75],
    ["test-pulley-efficiency-changes-against-a-fixed-extra-work-assumption","用相同提升高度下的额外功检验负载与滑轮组效率的关系","提升同样高度时，如果额外功近似固定，增加负载会增加有用功，效率随之上升。额外功也可能随摩擦等条件改变，所以要从记录算出两次额外功，不能只凭负载大小断定。",'energyDuel',0],
    ["separate-pulley-efficiency-table-differences-from-single-factor-causes","从机械效率表区分已见差异和单因素解释","原表的两行结果既涉及不同负载，也来自各自器材。可据各行数据补有用功和总功，查明效率差异，再核对现有记录能否单独检验某个原因。",'energyDuel',1],
    ["compare-effort-travel-and-efficiency-as-separate-design-outcomes","分别评价省力、拉动距离和效率","同一提升任务中，理想机械可以用更长路程换较小力，理想总功与有用功相同。实际装置的拉力、拉距与效率是不同指标。能否省力由拉力比较，效率则取输出功在输入功中所占比例。",'energyDuel',2],
    ["suke9-upper-quantities-map","用功梳理功率与机械效率的区别","知识梳理图并列了功、功率及机械效率之间的联系。",'rateEfficiency'],
    ["distinguish-fixed-and-moving-pulleys-by-which-center-travels","看轮轴是否随负载移动，区分定滑轮与动滑轮","定滑轮轴固定，理想情况下主要让拉力改变方向，不减小单股绳传递的力。动滑轮随载荷移动，若两股近竖直的同一轻绳共同向上支承，理想情况下每股分担一部分总载荷，实际还需考虑轮重及摩擦。",'pulley',0,20],
    ["count-supporting-rope-segments-across-the-moving-boundary","圈出随负载移动的部分，再数有效承重绳段","把动滑轮、与之固定的连接件和负载圈为一个移动整体。判断哪些竖直绳段真实地向上拉这个整体；固定端绕过的非承重绳段不另计。若有效绳段有 n 股，整体升高 h 时，自由端通常要移 n h，理想每股承受约总重的 1/n。",'pulley',1,18,3],
    ["compare-how-simple-machines-change-a-repeated-work-process","用同任务模型比较古今简单机械改变的操作方式","简单机械可改变施力方向、交换力与位移或提高操作稳定性。比较不同年代或做法时应先说明相同的任务和给定条件，分别检查器物结构、实验记录和使用环境。模型能说明力学可行性，器物何时何地使用还需历史证据。",'pulley',2,10,0],
    ["compare-pulley-force-direction-and-travel-with-a-direct-pull-baseline","用直接拉动当基线，分开核对方向、力和位移","三张图共用向上移动的钩码任务。先将直接拉动作为参照，再表示不同模型的输入箭头、力大小和输入端移动距离。",'pulley',3,8,2,10],
    ["trace-free-end-distance-from-moving-segments","从绳端路程反推滑轮组中载荷上升的高度","滑轮组练习联系了承重绳段、绳端移动和物体上升。绳长不变时，几段承重绳等量缩短，绳端的路程等于它们缩短量的总和。",'pulley',4,12,3,30],
    ["suke9-upper-axle-motion","根据轮心相对地面的位置识别滑轮","升旗和吊运图用轮轴位置的变化区分两类滑轮。",'pulley',5,6],
    ["suke9-upper-fixed-pulley-baseline","把定滑轮读数与直接提升比较","活动记录直接提起钩码和借助滑轮提起钩码时的力与方向。",'pulley',6,18],
    ["suke9-upper-support-segments","由承重绳段数检查力和路程","练习讨论单个动滑轮及滑轮组能否减小提升重物所需的拉力。",'pulley',7,90,3],
    ["suke9-upper-wheel-axle-ratio","用内外半径之比比较轮轴的力","轮轴示意图把大轮和小轴的半径分别当作两个力臂。",'axle']
  ],{flow,needed,energyDuel,pulley,
    rateEfficiency:()=>['同时比较单位时间输入和有用功占比。改变一个量，检查另一个量是否必须跟着变。',[R('输入功率',10,120,60,'W'),R('机械效率',0,100,80,'%'),R('运行',1,10,3,'s')],([P,r,t])=>[
      head('输入能量 · '+P*t+' J')+bar(29,65,302*P/120,r,100,teal,gold,34)+tag(180,130,'有效输出 '+round(P*r/100)+' W',206)+track(0,P-10,110),
      '每秒输入 '+P+' J，其中 '+r+'% 用于指定任务。'+t+' s 内完成 '+round(P*t*r/100)+' J 有用功。']],
    axle:()=>['理想轮轴平衡。调整轮缘和轴的半径，用方向相反的力矩保持静止。',[R('轮半径',6,18,15,'cm'),R('轴半径',1,6,3,'cm')],([r,a])=>[
      board()+dot(150,86,4*r,ice,slate,4)+dot(150,86,4*a,sand,clay,3)+line(150,86,150+4*r,86,ink,1.5)+pin(150,86)+vector(150-4*a,86,0,60)+vector(150+4*r,86,0,60*a/r,teal)+tag(287,56,round(30*a/r)+' N')+tag(57,56,'30 N')+track(0,r-6,12),
      '力矩平衡。轮缘力 × '+r+' = 30 × '+a+'，得到 '+round(30*a/r)+' N。']]
  });
  const targetForce=(A,B,W=0)=>['同一直线上的力，红蓝为各力，紫色为合力。选第二力的方向，再调整额外阻力。',[R('第一力',1,30,A,'N'),R('第二力',1,30,B,'N'),C('方向',['同向','反向']),R('向左阻力',0,40,W,'N')],([a,b,k,w])=>{
    const f=a+(k?-b:b),n=f-w;
    return [head('向右取正 · 每 2 像素代表 1 N')+line(180,40,180,181,fog,2)+
      repeat(4,i=>{const v=[a,k?-b:b,-w,n][i],c=[blue,rose,slate,violet][i],y=59+i*36;return words(57,y+4,['甲','乙','阻力','合力'][i],68,c)+vector(180,y,2*v,0,c)+words(320,y+4,v+' N',65,c)}),
      '只合成甲乙得 '+f+' N；再计阻力得 '+n+' N，'+(n===0?'各力平衡。':n>0?'合力向右。':'合力向左。')];
  }];
  const elastic=(q,x)=>['在弹性限度内，取劲度系数 100 N/m。标线为原长，调整形变量，观察弹力方向和储能。',[R('相对原长',-6,6,x,'cm'),C('观察',['保持','恢复到原长'])],([n,k])=>{
    const d=k?0:n;
    return [head(q===2?'按键与复位弹簧':'原长 12 cm · 虚线为原长端点')+line(35,68,35,134,slate,6)+spring(35,102,144+d*12)+line(179,53,179,151,clay,1,'4 4')+
      rect(179+d*12,79,18,46,gold,3,earth,1.3)+vector(188+d*12,102,-d*12,0,rose)+track(0,n+6,12),
      '当前长度 '+(12+d)+' cm，弹簧对右端物体的弹力 '+abs(d)+' N'+(d>0?' 向左':d<0?' 向右':'')+'，弹性势能 '+round(d*d/200)+' J。'];
  }];
  const balanceSpring=(q)=>['弹性限度内同一根弹簧。两端均衡拉开，比较弹簧的整体受力和单端受力。',[R('每端力',0,6,2,'N'),C('观察对象',['整个弹簧','右端拉环'])],([n,k])=>[
      head('伸长量 · '+n+' cm')+spring(120-n*10,98,120+n*20)+dot(120-n*10,98,7,ivory,ink)+dot(240+n*10,98,7,ivory,ink)+vector(240+n*10,98,n*8,0,rose)+vector(k?240+n*10:120-n*10,98,-n*8,0,blue)+track(0,n,6),
      (k?'拉环受手拉力与弹簧作用力':'弹簧整体受相反的两端拉力')+'，合力为 0。弹簧张力 '+n+' N。']];
  const equivalent=q=>['同一弹性绳每受 1 N 等效向右拉力伸长一格。调节单力，让末端与两力共同作用的记录重合。',[R('单力',0,10,3,'N'),R('两个同向力之和',0,10,6,'N')],([a,b])=>[
    head('对齐原长 · 同一起点')+line(28,45,28,149,ink,6)+frame(115,39,176,114,10,2)+spring(28,68,87+17.6*b)+spring(28,128,87+17.6*a)+line(115+b*17.6,44,115+b*17.6,151,rose,2,'4 4')+
      vector(115+b*17.6,60,b*2.5,0)+vector(115+b*17.6,75,b*2.5,0)+vector(115+a*17.6,128,a*5,0,teal)+track(0,a,10),
    '两次末端相差 '+abs(a-b)+' 格。'+(a===b?'形变相同，单力效果与合成效果一致。':'继续对齐末端。')]];
  const bend=q=>['记录同形材料从弯曲到卸载的过程，检查能否自行复原。图示只代表这一次试验。',[C('观察时刻',['加载前','加载时','卸载后'],1),C('观察材料',['甲','乙','丙'],q)],([k,a])=>{
    const d=k===0?0:k===1?70:a===1?38:0,broken=k>0&&a===2;
    return [head(['甲','乙','丙'][a]+' · '+['加载前','加载时','卸载后'][k])+line(56,67,304,67,slate,2,'5 5')+
      (broken?line(56,67,160,94,earth,8)+line(198,106,304,67,earth,8):path('M56 67Q180 '+(67+2*d)+' 304 67','none',teal,8))+
      (!broken&&k===1?vector(180,55,0,71):'')+choose(['加载前','加载时','卸载后'],k,0),
      broken?'丙已断裂，不能凭断裂给出弹性大小。':k===0?'三块初始形状相同。':k===1?'已见弯曲。撤力后的记录才支持恢复判断。':a?'仍有残余弯曲。':'恢复到初始形状。'];
  }];
  const mesh=q=>['按下弹性网面，观察网面与球之间的作用。箭头只表示这一对力。',[R('下陷',0,8,4,'cm'),C('观察',['球受力','网受力','两者'],q)],([n,k])=>{
    const y=83+n*5;
    return [head('网面 · 形变与恢复趋势')+path('M26 83Q180 '+(83+10*n)+' 334 83','none',teal,4)+dot(180,y-22,22,gold,earth,2)+
       (k!==1?vector(180,y-22,0,-n*4,blue):'')+(k?vector(180,y,0,n*4,rose):'')+track(0,n,8),
      n?'蓝色代表网面对球向上的力，红色代表球对网面向下的力；大小相等、作用对象不同。':'回到原长，模型令接触弹力为零。'];
  }];
  register([
    ["separate-combined-drive-from-net-horizontal-force","区分合计牵引力与全部水平力的合力","拓展阅读关注多个动力来源的共同效果。在简化的共线模型中，先合计前向力，再计入反向阻力，才能得到水平合力。",'targetForce',3,3],
    ["bound-resultants-two-collinear","枚举同向和反向两种共线合力大小","章末练习给出两个共线力的大小。方向关系未给定时，需要分别核对同向与反向两种可能。",'targetForce',7,2],
    ["suke8-lower-joint","把同向推力和阻力分两步合成","两人推车示意说明合计推力和全部外力的合力不同。",'targetForce',24,16,20],
    ["reason-about-elastic-potential-energy-only-from-recoverable-deformation","用可恢复形变解释弹性势能的储存与释放","弹簧或弹性片被拉伸、压缩可储存弹性势能，释放后可能转成物体运动。比较同一弹性件且在可恢复范围时，更大的形变通常对应更多储能。不同弹性件的力随变形关系不同，不能只看伸长。",'elastic',0,-3],
    ["distinguish-force-indication-from-elastic-return-in-spring-devices","区分弹簧在示值和复位装置中的任务","弹簧应用阅读列出多种装置。对照刻度读取力和利用恢复形变使部件回到原位，依赖的信息不同。",'elastic',2,-2],
    ["suke8-lower-spring","用恢复原状的趋势判断弹力","气球、尺和弹簧的示意图把形变同弹力联系起来。",'elastic',3,4],
    ["separate-balanced-motion-from-elastic-deformation","判断合力为零时弹簧能否发生形变","拓展阅读比较两端同时受拉的弹簧。合力为零约束整体运动状态，弹簧达到平衡时的长度仍与各端拉力有关。",'balanceSpring'],
    ["match-the-endpoint-and-direction-in-a-force-equivalence-trial","核对两次拉伸的起点、终点和方向","同一直线上二力合成实验用相同起始状态和同一终点比较效果。只看伸长的数值，可能忽略方向或初始位置差异。",'equivalent',0],
    ["suke8-lower-equivalent","依据相同形变判断合力的等效性","橡皮筋末端位置相同是判断单个力与多个力效果相同的依据。",'equivalent',1],
    ["test-elastic-limit-by-unloading","用撤力后的形状判断弹性恢复和超限","比较加载、卸载和原始形状。轻微形变解除后能恢复时，可在这一范围利用弹性。卸载后若稳定留下长度差或弯曲，表明这次变形不能完全恢复，原校准关系需要重新检查。",'bend',1],
    ["distinguish-material-recovery-permanent-change-and-brittle-failure-in-matched-records","用加载、卸载和断裂记录区分材料的三种表现","原页“科学世界”说明弹性、塑性、脆性的观察区别。新题使用相同形状样件的课堂记录，并检查分辨率和试验范围。",'bend',2],
    ["identify-the-deformed-body-exerting-a-restoring-force","从恢复形状的趋势找出弹力由谁施加","蹦床和支撑物示意说明，发生弹性形变的物体有恢复原状的趋势，会对接触的物体施加力。",'mesh',0],
    ["suke8-lower-restore","据回弹现象辨认储存的弹性势能","弹性形变的生活实例展示了形变物体恢复时可以带动物体运动。",'mesh',2],
    ["read-a-small-container-deformation-through-a-narrow-liquid-column-and-a-matched-control","用细管液柱和对照记录判读容器的微小形变","练习第4题和图 7.2-5 用装水的容器和细管，把容器受力的微小形变转成可见的液面变化。",'tube'],
    ["eight-lower-intersect-two-counterweight-effort-limits-in-a-two-phase-model","把空载与满载两阶段的推拉上限合成取值范围","空盒条件要求配重不超过 24 N，满盒条件要求配重至少 28 N。这两个范围没有交集。",'compensate'],
    ["suke8-lower-shape","用可见支撑结构给桥梁照片分类","桥梁图列出拱桥、斜拉桥等不同支撑形式。",'bridge']
  ],{targetForce,elastic,balanceSpring,equivalent,bend,mesh,
    tube:()=>['相同受压排液量进入不同截面的直管，调细乙管后比两管液柱增量。',[R('排液量',0,100,60,'mm³'),R('乙截面积',5,20,15,'mm²')],([v,A])=>[
      split('甲 · 5 mm²','乙 · '+A+' mm²')+repeat(2,i=>{const x=i?269:91,a=i?A:5,h=v/a,w=5*Math.sqrt(a);
        return rect(x-48,136,96,43,sea,14,slate)+rect(x-w/2,45,w,93,paper,1,slate)+rect(x-w/2,138-h*4.5,w,h*4.5,sea,0)+words(x,162,round(h)+' mm',91)}),
      '升高量 = 排液量 ÷ 截面积。甲升 '+round(v/5)+' mm，乙升 '+round(v/A)+' mm。']],
    compensate:()=>['配重固定。拖动标点，寻找空载和满载两种状态都能用给定补偿力平衡的范围。',[R('配重',0,45,15,'N'),R('补偿上限',0,15,12,'N')],([W,n])=>[
      head('等臂模型 · 两个允许区间')+repeat(2,i=>{const x=i?30:10;return bar(38+6*Math.max(0,x-n),57+i*54,6*(x+n-Math.max(0,x-n)),1,1,i?teal:orange)})+line(38+6*W,46,38+6*W,140,rose,3)+ruler(38,141,270,9,5)+track(0,W,45),
      '空载需 '+abs(10-W)+' N，满载需 '+abs(30-W)+' N。'+(Math.max(abs(10-W),abs(30-W))<=n?'两端均满足。':n<10?'两区间不相交。':'配重不在公共区间。')]],
    bridge:()=>['两条对称缆绳承担全部桥重。拖动缆绳抬角，比较同一竖直分量需要的拉力。',[R('抬角',25,65,40,'°'),R('每侧竖直分量',100,400,300,'N',10)],([a,n])=>{
      const x=n/5*cos(a)/sin(a);
      return [board()+rect(43,138,274,16,slate,4)+repeat(2,i=>{const d=i?1:-1;return vector(180,138,x*d,-n/5)+line(180,138-n/5,180+x*d,138-n/5,blue,2,'5 3')})+vector(180,138,0,-n/5,teal)+tag(180,22,'水平分量互相抵消',215)+track(0,a-25,40),
        '每侧拉力 '+round(n/sin(a),1)+' N，桥重等于竖直合力 '+n*2+' N。'];
    }]
  });
  const world=(m,g=0)=>['质量不变时切换地点。地球 g 分别可取 9.8 或近似值 10，月面取约 1.6 N/kg。',[R('质量',.2,4,m,'kg',.2),C('重力系数',['地球 9.8','月面 1.6','地球估算 10'],g)],([a,k])=>{
    const n=[9.8,1.6,10][k],v=round(a*n);
    return [board()+frame(32,18,163,117,5,5)+line(32,135,195,135-n*11.7,slate,2)+pin(32+a/4*163,135-2.925*a*n)+words(115,155,'G 随 m 变化',142)+
      dot(270,57,18,k===1?fog:teal)+vector(270,57,0,2.2*v)+words(270,36,v+' N',117)+choose(['地球','月面','估算'],k,1),'G = '+a+' kg × '+n+' N/kg = '+v+' N，G/m = '+n+' N/kg。'];
  }];
  const clayMass=q=>['比较黏土总质量与单独一块的质量。改变形状和称量范围，观察哪些情况下读数不变。',[C('形状',['原块','压扁','圆环'],q),C('称量范围',['全部','移出四分之一'])],([k,m])=>[
    head('原样品 · 80 g')+line(63,125,296,125,slate,5)+rect(100,130,160,40,teal,9)+tag(180,150,(m?60:80)+' g')+
      place(180,125,k===0?dot(0,-39,39,clay):k===1?oval(0,-18,74,18,clay):dot(0,-37,28,'none',clay,18),Math.sqrt(1-m/4))+
      (m?dot(320,63,18,clay):''),'秤上 '+(80-20*m)+' g，秤外 '+20*m+' g，总质量仍为 80 g。']];
  const massCompare=q=>['把同一坐标下的两项质量换成统一单位，再改变显示单位比较差值。',[R('甲',0,10,8,q?'t':'百克'),R('乙',0,20,q?20:6,q?'t':'百克'),C('显示',q?['t','kg']:['g','kg'])],([a,b,k])=>{
    const s=q?k?1e3:1:k?.1:100,u=q?k?'kg':'t':k?'kg':'g';
    return [head('质量 · '+u)+repeat(2,i=>rect(26,59+i*51,15*(i?b:a),23,i?teal:gold,3)+words(173,100+i*51,label(i)+' '+round((i?b:a)*s)+' '+u,204))+track(1,b,20),'相差 '+round(abs(a-b)*s)+' '+u+'。以牛顿表示重力还需要当地重力系数。'];
  }];
  const plumb=q=>['倾斜坡面或物边，比较局部法线与铅垂线。切换观察物体，找重力箭头的起点。',[R('倾角',-30,30,q?5:22,'°'),C('标记',['悬线','表面法线','两者'],2)],([a,k])=>[
    board()+place(173,144,line(-140,0,140,0,slate,4)+(k?vector(0,0,0,-104,teal):''),1,a)+
      (k===1?'':line(173,19,173,144,rose,2)+path('M166 126H180L173 144Z',rose))+dot(173,19,6,ink)+tag(75,35,a+'°')+track(0,a+30,60),
    '红色竖直向下，绿色垂直于表面。两线'+(a?'偏开 '+abs(a)+'°，竖直方向不随坡转动。':'共线。')]];
  const downward=q=>['选取抛出后的状态。红箭头为当地重力，蓝箭头标示运动，忽略空气作用。',[C('速度',['上升','最高点','下落'],q),R('质量',1,5,2,'kg')],([k,m])=>[
    board()+dot(180,83,27,gold,earth,1.5)+pin(180,83)+vector(180,83,0,13*m)+vector(229,83,0,(k-1)*63,blue)+words(95,91,10*m+' N',93)+choose(['上升','最高点','下落'],k,0),
    '地球吸引物体，重力 '+m*10+' N 竖直向下。'+(k===1?'速度暂为零，仍受重力。':'速度方向不能代替重力方向。')]];
  register([
    ["mass-vs-weight-location","区分质量和重力随地点的变化","质量是物体自身的量，重力大小还取决于当地重力场。在不同地方同物体的重力可不同。",'world',1,1],
    ["infer-gravity-per-kilogram-from-measurements","通过重力与质量的成对记录检验同地正比例","同一地点且实验条件一致时，不同物体的重力大小近似满足 G＝mg。质量用千克、重力用牛，g 的单位是牛每千克。多组数据的比值近似一致且零点合理，才支持在测量范围内采用正比例。",'world',.4],
    ["suke8-lower-gravityratio","由同地重力和质量记录求比例系数","探究表格将同一地点的质量与所受重力成对列出。",'world',2],
    ["suke8-lower-glossary","在索引续表辨清质量、重力和重心","续表为质量、重力和重心分别给出英文对照及正文页码。",'world',2,2],
    ["track-the-mass-of-the-same-material-through-reshaping-or-phase-change-by-fixing-the-system-boundary","先定称量边界，再判断改变形状或物态时质量是否改变","物体变形或改变物态时，只要没有物质进出所测系统，其质量保持。若只称其中一部分，水滴、碎屑等离开该部分会让读数变小。判断前要明确容器、盖内水珠或周围物质是否都算在测量范围内。",'clayMass',1],
    ["jiaoke8-upper-amount","从物体形状或位置改变判断质量","包装标识和太空情境引出物体所含物质的多少。",'clayMass',2],
    ["suke8-lower-mass","用质量描述所含物质的多少","质量概念从不同大小的同种物品所含物质多少引入。",'massCompare',0],
    ["suke8-lower-limits","区分限重标志中的质量单位和力的单位","章末练习用桥梁标志引出日常说法与物理量的区别。",'massCompare',1],
    ["locate-vertical-with-a-plumb-line-on-an-incline","用静止悬线找当地竖直，分辨坡面法线","重锤静止、悬线不受侧风等额外作用时，线向下指示当地重力方向。水平面法线可与竖直一致；坡面倾斜时，和坡面垂直的方向一般不同。",'plumb',0],
    ["suke8-lower-vertical","用悬线与物边的相对方向判断竖直","铅垂线练习利用静止悬线所指方向提供竖直参照。",'plumb',1],
    ["separate-gravity-from-descent","根据施力来源判断物体上升时是否仍受重力","抛起的渔网和小球会落回地面。判断物体是否受到地球的引力要看它与地球的关系，单看它正向哪边运动并不足够。",'downward',0],
    ["suke8-lower-weight","辨认重力的来源和方向","落水与下落物体的图片引出地球对物体的吸引与重力的讨论。",'downward',2],
    ["suke8-lower-arrow","由重心和竖直方向标出重力箭头","力的三要素和重力方向是阅读力的示意图的依据。",'downward',1],
    ["test-center-of-gravity-with-two-suspensions","用两个不同悬点的铅垂线定位薄片重心","在重力场近似均匀、薄片自由静止时，重力作用线通过悬点。用不同位置悬挂并在薄片上标出两条非平行铅垂线，它们的交点给出重心位置。对均匀对称薄片，重心在对称中心，位置可能落在材料之外。",'hang'],
    ["locate-the-center-of-gravity-of-a-uniform-symmetric-body","用质量分布的对称性判断规则物体的重心","重心示意用规则、质量分布均匀的物体说明重力等效作用点。分布不均匀时，不能只凭外轮廓决定重心。",'sheet'],
    ["compare-tilting-stability-at-fixed-support-width","在支撑面相同时比较重心高低对稳定性的影响","重心与稳度的例子提醒比较稳定性时要控制支撑范围。底面相同且重心都在正中上方时，重心越低，缓慢倾斜时通常越不易翻倒。",'tipping']
  ],{world,clayMass,massCompare,plumb,downward,
    hang:()=>['将两次悬挂时的铅垂迹线叠回同一块薄片。选不同悬点，检查一条线是否足以定点。',[C('第一悬点',['左孔','右孔']),C('第二悬点',['未悬挂','左孔','右孔'])],([a,b])=>{
      const both=b&&a!==b-1;
      return [board()+path('M64 25L287 25L271 89L207 154H93Z',sand,earth,2)+repeat(2,i=>{
        const x=i?255:96;return (i===a||b===i+1?line(x,38,351-x,130,i?blue:rose,2,'4 2'):'')+tap(0,i,pin(x,38,i?blue:rose));
      })+(both?pin(175.5,84,green):'')+choose(['未悬挂','左孔','右孔'],b,1),both?'重心落在两条不同迹线的交点。':'这里只有一条独立迹线，重心位置尚不能唯一确定。'];
    }],
    sheet:()=>['在等厚均匀薄板上附加一个可调质量的点状配重。观察几何中心和整体重心。',[R('附加质量',0,100,0,'%'),R('配重横坐标',0,100,80,'%')],([n,x])=>[
      head('对角线交点 · 均匀板的中心')+rect(50,54,260,96,sand,1,earth)+line(50,54,310,150,clay,1)+line(50,150,310,54,clay,1)+dot(50+2.6*x,102,Math.sqrt(n)*1.5,slate)+pin(180+2.6*(x-50)*n/(100+n),102)+track(1,x,100),
      '配重占薄板质量 '+n+'%，整体重心位于从左起 '+round(50+(x-50)*n/(100+n))+'% 处。']],
    tipping:()=>['两块底宽相同，不发生滑动。缓慢倾斜，观察重力作用线落点。临界后只显示原姿态作比较。',[R('倾角',0,45,24,'°'),R('乙重心高度',3,9,7,'格')],([a,H])=>[
      board()+repeat(2,i=>{
        const h=i?H:4,v=h*Math.tan(rad(a)),x=i?262:92;
        return place(x,135,line(-60,0,60,0,slate,3)+rect(-26,-9*h-13,52,9*h+13,mint,3,teal)+pin(0,-9*h)+vector(0,-9*h,9*v,9*h,rose),1,a)+tag(x,26,v>26/9?'越界':'未越界',126,v>26/9?peach:ice);
      })+track(0,a,45),'半底宽约 2.89 格。甲落点偏移 '+round(4*Math.tan(rad(a)))+' 格，乙偏移 '+round(H*Math.tan(rad(a)))+' 格。越过底边就有翻倒趋势。']]
  });
  const energy=(q,H=2)=>['无阻力模型，质量 1 kg，g = 10 N/kg。拖动进程，观察绿色重力势能和金色动能的分配。'+(q===3?'P、Q 是同一高度的两点。':''),[R('路径进度',0,100,q===3?20:50,'%'),R('起始动能',0,20,q===3?4:q===4?7:0,'J')],([p,k])=>{
    const f=p/100,a=q===2?60-120*f:0,h=q===2?2*(1-cos(a)):q===3?H*(1-2*f)**2:q===4?H*Math.min(k/(10*H),f):H*(1-f),x=q===2?180-108*sin(a):42+276*f,
      y=q===2?20+108*cos(a):135-h/H*72,E=q===2?10+k:q===4?k:10*H+k,Gh=round(10*h),K=round(E-Gh);
    return [board()+(q===2?line(180,20,x,y,ink,2)+pin(180,20)+path('M86.5 74A108 108 0 0 0 273.5 74','none',fog,2):
      q===3?path('M42 63Q180 207 318 63','none',slate,4)+words(97,86,'P')+words(263,86,'Q'):
      q===0?line(42,135,318,135,slate,3):line(42,q===4?135:63,318,q===4?63:135,slate,4))+
      bar(22,10,316,Gh,E||1,teal,gold,12)+dot(q===0?83:q===4?42+276*h/H:x,y,10,clay,earth,2)+tag(180,154,'势能 '+Gh+' J · 动能 '+K+' J',243)+track(0,p,100,32,184,296),
      '高度 '+round(h)+' m，速度约 '+round(Math.sqrt(2*K))+' m/s。势能与动能之和 '+E+' J。'+(q===4&&k<10*H*f?'动能已耗尽，模型只显示可到达的最高点。':'')];
  }];
  const rebound=q=>['质量 1 kg 的球从 1 m 处出发。碰撞消耗部分动能，比较反弹和起点，忽略空气阻力。',[R('初动能',0,10,q?5:0,'J'),R('碰撞损失',0,100,40,'%')],([k,p])=>{
    const h=(10+k)*(1-p/100)/10;
    return [board()+deck(152)+line(34,93,326,93,teal,2,'5 4')+vector(100,93,0,51,clay)+vector(231,144,0,-51*h,blue)+dot(100,93,8,orange)+dot(231,144-h*51,8,teal)+tag(88,34,'释放 1 m')+tag(185,148,round(h)+' m',70)+track(1,p,100),
      '碰撞前 '+(10+k)+' J，损失 '+round((10+k)*p/100)+' J，反弹高度 '+round(h)+' m。'+(h>1?'多出的势能来自初始动能。':'')];
  }];
  const kinetic=(q,m=1,v=2)=>['通过相同阻力区比较动能。固定质量或速度中的一个量，再比较能克服恒阻力前进的距离。',[R('质量',1,4,m,'kg'),R('速度',0,5,v,'m/s'),R('阻力',1,5,2,'N')],([m,v,f])=>{
    const E=.5*m*v*v;
    return [head('水平制动 · 距离示意')+deck(127)+fade(.3,car(39,127,.84))+line(39,80,39+5.5*E/f,80,slate,3,'4 3')+car(39+5.5*E/f,127,.84)+words(168,153,'停止距离 '+round(E/f)+' m')+track(1,v,5),
      '初动能 '+E+' J，停止时阻力做功 '+(-E)+' J。'+(q===2?'机械能向内能等形式转化，不会自行集中回小车。':'相同阻力下，动能越大，停止距离越长。')];
  }];
  const potential=(q,h0,h1,z)=>['设相同质量 1 kg，g 取 10 N/kg。改变高度零点，再对照两个位置的势能差。',[R('甲高度',0,2*h1,h0,'m',h1<=3?.1:1),R('乙高度',0,2*h1,h1,'m',h1<=3?.1:1),R('零面',0,2*h1,z,'m',h1<=3?.1:1)],([a,b,n])=>{
    const y=h=>147-h*49/h1;
    return [head('同一基准 · 两点读数')+deck(148)+repeat(2,i=>{const x=95+i*170;return crate(x,y(i?b:a),26,14)+words(x,168,round(10*((i?b:a)-n))+' J',121)})+line(25,y(n),335,y(n),rose,2,'6 3')+track(2,n,2*h1,42,186,276),
      '甲 '+round(10*(a-n))+' J，乙 '+round(10*(b-n))+' J，乙比甲多 '+round(10*(b-a))+' J。改变零面不改变势能差。'];
  }];
  const collision=q=>['选择两组落体记录。桌面和材料相同，比较释放时相对桌面的重力势能与控制条件。',[C('左侧记录',['甲','乙','丙']),C('右侧记录',['甲','乙','丙'],1)],([a,b])=>{
    const rows=q?[[100,20],[100,40],[200,20]]:[[100,10,1],[100,20,3],[200,10]],E=i=>rows[i][0]*rows[i][1]/10000;
    return [split(label(a)+' · '+E(a)+' J',label(b)+' · '+E(b)+' J')+repeat(2,i=>{const j=i?b:a,x=i?269:91,[m,h,d]=rows[j];return line(x-65,139,x+65,139,slate,3)+dot(x,129-1.9*h,m/13,clay)+words(x,158,m+' g · '+h+' cm',140)+words(x,181,d?'下陷 '+d+' cm':'未给下陷量',144)}),
      a===b?'两侧相同，试换一组。':rows[a][0]===rows[b][0]?'质量相同，可以比较高度。':rows[a][1]===rows[b][1]?'高度相同，可以比较质量。':'两个因素都变了，不能单独归因。'];
  }];
  register([
    ["kinetic-potential-tradeoff","追踪理想运动中动能和重力势能","在只考虑重力做功的简化运动中，重力势能降低时动能相应增加。现实中摩擦可能使机械能转为内能。",'energy',0],
    ["suke9-upper-kinetic-evidence","从滑板运动辨认速度与动能变化","滑板下滑和道路限速的例子引出物体运动时具有的能量。",'energy',1],
    ["suke9-upper-swing-energy","追踪秋千下摆过程中的能量变化","秋千图示让学生比较不同位置的速度和相对地面的高度。",'energy',2],
    ["eight-lower-test-equal-height-states-by-summing-mechanical-energy","用同高两次通过的成对记录核验理想守恒","三个总和依次为 13、13、12 J。记录能指出何处与全程守恒不符，仍需要别的证据确定损失由什么造成。",'energy',3,1],
    ["suke9-upper-station-slope","用势能变化解释轻轨站的缓坡设计","轻轨站示意提出如何借助站台两侧轨道的高低变化节能。",'energy',4,1],
    ["account-for-initial-kinetic-energy-when-a-ball-rebounds-above-its-release-height","用初动能和机械能损失判断球的反弹高度","用同一高度基准时，若反弹顶点高于释放点，它的重力势能比释放时大。固定、不额外供能的地面可以让球改变运动方向，但不提供多出来的机械能。向下抛出时已有的初动能可弥补过程中的机械能损失并留下增量。",'rebound',1],
    ["suke9-upper-bounce-loss","用小球回弹高度辨认机械能损失","过山车和反弹小球的图示用于说明多种机械能之间的转化。",'rebound',0],
    ["design-a-fair-kinetic-energy-test-with-a-common-impact-indicator","用统一碰撞指示量分别检验动能与速度或质量的关系","动能与质量、速度有关。可以让移动模型撞在相同可移动挡块上，以挡块随后同条件下的位移作间接指示。比较一个因素时固定另一个，且挡块、接触及轨道条件保持一致。指示位移不等同于动能的直接读数。",'kinetic',0],
    ["separate-mechanical-energy-loss-from-total-energy-and-find-the-receiving-parts","沿能量去向说明有阻力时机械能减小","机械能包括动能和势能。真实摩擦、碰撞和空气作用会把其一部分转给物体或环境，例如内能增加、短暂形变或发声。选定足够完整的边界追踪能量时，不把机械能减少解释成总能量消失。",'kinetic',2,2,3],
    ["infer-energy-by-ability-to-transfer-work","根据物体对外做功的证据辨认能量","水车图和运动物体推动其他物体的例子说明，物体能够对外做功就是它具有能量的证据。要找出受力者和它沿力方向的移动。",'kinetic',1,1,4],
    ["suke9-lower-recover","区分守恒与能否自行回到初态","用能后的分散和转移说明总量守恒并不保证能量都能再次利用。",'kinetic',2,3,5],
    ["select-a-common-reference-for-gravitational-potential-and-compare-mass-height","先统一高度基准，再比较质量和高度改变的重力势能","同一重力场内，在相同参照平面以上，物体越重或位置越高，重力势能通常越大。比较变化使用同一物体的高度差。分开选择两个零面可能改变报告的势能数值，却不会改变同一路径起末的高度差。",'potential',0,.5,1.2,.3],
    ["suke9-upper-height-benchmark","比较重力势能前统一高度基准","重物下落做功的实例引出重力势能与质量、高度的关系。",'potential',1,1,2,0],
    ["suke9-upper-potential-reference","改变参照面后重新描述重力势能","山腰平台和山脚地面示意用于反思重力势能与参考高度。",'potential',2,0,30,30],
    ["sand-depth-indicator","从小桌下陷深度比较重力势能","在桌、沙和碰撞条件相同的情况下，重物从静止释放后使桌腿陷得更深，说明它能对小桌和沙做更多的功。深度可用来比较，不能直接当成能量读数。",'collision',0],
    ["drop-control-pairs","按要研究的因素选择重物下落实验的对照组","只研究高度时固定质量，只研究质量时固定高度。还要保持小桌、沙的初始状态和释放方式等条件一致。",'collision',1],
    ["classify-motion-and-height-energy-independently-in-state-records","把动能与重力势能分列，比较同一模型的不同状态","原页把低处行驶、高处行驶和高处停靠列为不同状态。给定同一高度零点后，可独立记录有无动能和重力势能是否高于该基准。",'snapshot',0],
    ["track-mechanical-and-internal-energy-as-independent-records","分别判断物体的机械能与内能变化","空中足球示例把整体速度、高度与内部分子状态分开。",'snapshot',1],
    ["eight-lower-separate-a-vehicle-category-rule-from-a-kinetic-energy-ranking","读分类限速示意并说明动能比较缺少的条件","甲的较大质量支持更大动能，较低速度支持更小动能。只有定性规律时无法确定两种变化的合成结果。",'limit'],
    ["eight-lower-use-a-motion-reversal-to-infer-a-hidden-elastic-store","从同一侧斜面上的反向记录推断形变储能","弹性带恢复与回滚同步，并且对照动画缺少这份可恢复形变，直接支持内部弹性势能的转移。",'windup',1],
    ["suke9-upper-elastic-return","从回力车运动追踪弹性势能的释放","回力车内弹簧状装置的形变和恢复用来解释车辆运动。",'windup',0],
    ["suke9-upper-toy-source","比较玩具车运动前的储能方式","章首页从没有电池的玩具车切入，追问车辆运动的能量来源。",'windup',2]
  ],{energy,rebound,kinetic,potential,collision,
    snapshot:q=>['质量 1 kg，内部状态固定。改变高度和速度，用两根条分别表示重力势能和动能。',[R('高度',0,4,q?2:0,'m'),R('速度',0,8,q?1:4,'m/s')],([h,v])=>[
      head('固定零面 · 内能不变')+deck(149,18,138)+dot(62,138-h*21,11,gold,earth,1)+vector(62,138-h*21,v*9,0,blue)+rect(183,149-23*h,53,23*h,teal,3)+rect(257,149-v*v*1.15,53,v*v*1.15,orange,3)+words(209,170,'势能')+words(282,170,'动能'),
      '相对地面的重力势能 '+10*h+' J，动能 '+.5*v*v+' J。二者合计 '+(10*h+.5*v*v)+' J。']],
    limit:()=>['虚拟道路模型，小车质量 1 t、配送车 2 t。保持同速，对照各自标牌和动能。',[R('共同速度',0,90,56,'km/h'),C('动能资料',['显示质量','隐藏质量'])],([v,k])=>[
      split('小车 · 限 70','配送 · 限 50')+repeat(2,i=>{const x=91+178*i;return car(x,103,1+i*.35,i?clay:teal)+words(x,132,k?'质量未知':1+i+' t')+words(x,157,v>[70,50][i]?'超过标牌':'未超过标牌',151)})+track(0,v,90),
      k?'速度相同，未给质量无法判动能大小。':v?'配送车质量加倍，动能也加倍。两车动能分别约 '+round(.5*(v/3.6)**2)+'、'+round((v/3.6)**2)+' kJ。':'两车静止，动能为零。']],
    windup:q=>['理想弹性玩具。观察'+(q===1?'下行蓄能、转向和回滚':'扭紧到释放')+'过程，核对三种能量之和。',[R('进度',0,100,q===1?50:q===2?0:30,'%')],([n])=>{
      const p=q===1?1-abs(n-50)/50:1-n/100,d=1-p,K=q===1?4*p*d:10*d,U=q===1?10*d:0,S=Math.max(0,10-K-U);
      return [board()+line(38,q===1?52:131,322,131,slate,4)+place(38+284*(q===1?p:d),131-79*U/10,car(0,0,1,teal,n*6),1,q===1?15.55:0)+
        bar(29,143,302,U,10,teal,gold)+rect(29+30.2*U,143,30.2*S,18,violet,2)+track(0,n,100),
        '绿色重力势能 '+round(U)+' J，紫色弹性势能 '+round(S)+' J，金色动能 '+round(K)+' J。能量示意，进度不代表等时取样。'];
    }]
  });
  const chain=(s,n=0)=>{const names=s.split('→');
    return ['点选能量链每一站，切到“截断”检查哪些下游输出会消失。图中数值为教学假设，每段传递同一比例，其余转入环境。',[C('查看环节',names,n),C('选中处之后',['接通','截断']),R('每段有效比例',20,100,80,'%')],([k,z,r])=>{
      const E=i=>z&&i>k?0:100*(r/100)**i;
      return [board()+repeat(names.length,i=>{
        const y=24+i*134/(names.length-1),v=E(i),c=z&&i>k?slate:i===k?ocean:teal;
        return (i?line(24,y-134/(names.length-1),24,y,c,3):'')+tap(0,i,pin(24,y,c)+tag(105,y,names[i],137,i===k?ocean:ice,i===k?paper:ink)+rect(183,y-7,99*v/100,14,i===k?gold:leaf,4)+words(319,y+4,round(v,1)+' J',69));
      })+track(2,r-20,80,32,185,296),names[k]+' · '+round(E(k))+' J。'+(k===0?'这是选定的输入边界。':'来自上一环节的 '+r+'%。')+(z&&k+1<names.length?'下游不再获得此项输入。':z?'已到末站，截断后方不会改变末站读数。':'末端输出 '+round(E(names.length-1))+' J。')];
    }];
  };
  const tidal=q=>['同一高度零点。调节两边水位，再切换发电和外界供电抽水，观察水与能量流向。',[R(q?'上库':'海侧',0,8,6,'m'),R(q?'下库':'库侧',0,8,2,'m'),C('装置',['顺势发电','抽向高处'])],([a,b,k])=>{
    const f=Math.sign(a-b)*(k?-1:1);
    return [head('水位差 '+abs(a-b)+' m')+repeat(2,i=>{const x=i?235:15,h=i?b:a;return panel(x,40,110,116)+rect(x+3,152-h*13,104,h*13,sea,3)+tag(x+55,60,h+' m',63)})+
      line(85,136,275,136,slate,7)+wheel(180,136,17,30*f)+vector(180-f*29,95,58*f,0,rose)+choose(['顺势发电','抽向高处'],k,2),
      f?'水流向'+(f>0?'右':'左')+'，'+(k?'外部供电，水的重力势能增加。':'水的重力势能减少，可对外送电。'):'没有水位差，单靠水位差不能发电。'];
  }];
  const engine=q=>['理想单缸四冲程简图。从吸气开始，推移冲程，观察阀门状态和活塞方向。图中显示当前冲程进行到一半。',[R('冲程序号',1,40,[1,32,8][q],'次')],([n])=>{
    const j=(n-1)%4;
    return [board()+rect(45,46,103,97,[ice,peach,sand,fog][j],2,ink,4)+rect(50,96,93,17,slate,3)+line(96,109,96,148,slate,8)+
      repeat(2,i=>{const x=68+53*i,h=j===i*3?11:0;return line(x,19,x,46+h,ink,5)+line(x-12,46+h,x+12,46+h,i?rose:teal,6)})+
      vector(171,j%2?130:62,0,j%2?-53:53)+tag(263,48,['吸气','压缩','做功','排气'][j],106)+tag(263,94,'第 '+(1+Math.floor((n-1)/4))+' 循环',141)+tag(263,136,j===0?'进气阀开':j===3?'排气阀开':'两阀闭合',136)+track(0,n-1,39),
      '第 '+n+' 冲程结束后，累计转 '+n/2+' 圈，已完成 '+Math.floor(n/4)+' 个完整循环、'+Math.floor((n+1)/4)+' 次做功冲程。'];
  }];
  register([
    ["compare-energy-pathways-in-a-model-water-turbine-or-generator","用水轮模型追踪机械能经过转动转给其他装置","高处水通过下降和流动提供机械能。冲击或推动叶轮可使其转动，叶轮再带动小型装置输出机械能或电能。观察转动只能证明有能量传递，还要把摩擦、水流剩余运动等计作未进入目标输出的部分。",'chain','水流机械能→水轮转动→电能→光能',1],
    ["distinguish-photovoltaic-output-and-solar-thermal-output-by-energy-path","从输出形式区分太阳能发电和太阳能供热","太阳能光伏元件可将一部分入射辐射能转为电能，太阳能集热装置主要将辐射转为物体或流体内能。储电或储热可以延后使用，并不改变采集路径的最初输出类型。",'chain','太阳辐射→光伏发电→电能输出',1],
    ["classify-a-reversible-device-as-a-source-or-load-in-the-current-energy-path","跟踪当前能量流向，区分同一装置充电和供电的角色","按此刻的能量路径识别电源和用电器。储能装置给灯供电时向外送出电能；充电时由外部装置送入电能，能量部分储存，部分散失。装置的名称和插头的形状都不能代替这一判断。",'chain','手摇输入→发电机转动→电能→小灯发光',2],
    ["separate-photosynthesis-energy-arrows-from-material-arrows","给光合作用的能量和物质分别标箭头","图14.1-2列出能量形式，邻文以光合作用为例。",'chain','太阳辐射→叶片吸光→有机物化学能',1],
    ["compare-vehicle-energy-paths-by-their-final-converter","按最后的能量转换部件区分车辆驱动路径","现代汽车资料介绍不同动力方案。读能量图时，先看哪个部件直接带动车轮，再沿箭头往前追溯能量来源。",'chain','电池化学能→电能→电动机转动→车轮运动',2],
    ["distinguish-generator-and-motor-records-by-causal-order","由输入与输出的先后关系辨认电动机和发电机","复习表并列两种装置的原理和用途。相似部件可以承担不同任务，先判断外部提供了什么，再看希望得到什么。",'chain','转轴机械能→电能→灯光',1],
    ["sk8u-wind-energy","从风电场照片说出能量传递的起点","风力发电场配图以生活实例说明自然条件与能源技术的联系。",'chain','风的动能→叶片转动→电能',0],
    ["sk8u-solar-energy","比较热水器和电池板转化光能的去向","教材并列太阳能热水器和太阳能电池板等装置，说明光可以传递能量。",'chain','太阳辐射→集热板吸收→水的内能',2],
    ["suke9-upper-engine-use","区分热机的应用场景与能量转换","交通和农业等生产生活实例展示不同热机的应用。",'chain','燃料化学能→气体内能→输出轴转动→车轮运动',1],
    ["suke9-upper-appliance-table","按功能标注用电器的主要能量输出","用电器调查表设有功能、电源类型和能量转换等不同栏目。",'chain','电能→振膜机械能→声能',2],
    ["suke9-upper-storage-charge","比较蓄电池充电和放电时的能量去向","蓄电池的介绍从充放电过程说明电能与化学能的转化。",'chain','电池化学能→电能→光能',0],
    ["suke9-lower-load","分清用电器的主要功能和伴随发热","章首列举家电，提问耗电量和发热量受什么因素影响。",'chain','电能→扇叶转动→空气动能',2],
    ["suke9-lower-bridge","从水电景观找出电与磁研究的实际用途","章首将水力发电、风力发电与电力交通放在同一组情景中。",'chain','水的机械能→发电机转动→电能',2],
    ["suke9-lower-transport","区分电力交通工具的驱动方式和供电来源","交通工具图片列出电动自行车、电动汽车和高速列车。",'chain','牵引电能→电机转动→列车动能',2],
    ["suke9-lower-plants","分辨水轮与汽轮发电机的共同能量环节","几种发电机图片可比较原动力差异和发电时的共同环节。",'chain','流体做功→叶轮机械能→发电机输出',1],
    ["suke9-lower-power-route","分开核对输电工程的送出量与接收量","西电东送资料联系能源产地和用电地区，读数要保留地点。",'chain','甲地送电→线路传递→乙地受电',1],
    ["suke9-lower-field-map","用能量流向整理电磁应用概念图","章末结构图把电流磁场、电动机和发电机放在不同分支。",'chain','电能→电动机做功→机械能',1],
    ["suke9-lower-offshore","看海上风电照片追踪叶轮的动力","海上风电资料把风能资源、叶轮转动和电力生产放在同一情境。",'chain','海风动能→叶轮机械能→电能输出',1],
    ["suke9-lower-grid","在民用发电框图中辨认发电机输出","核电站的组成图中能量经汽轮机和发电机向电网传递。",'chain','蒸汽做功→汽轮机转动→发电机电能',1],
    ["suke9-lower-sunlight","从身边的光和热判断太阳能的去向","关于太阳辐射的讨论要求辨认人类生活利用太阳能的具体形式。",'chain','太阳辐射→谷物吸收→内能增加',2],
    ["suke9-lower-panels","从发电设施图辨认光伏和光热路线","两类太阳能电站照片展示组件阵列和聚光集热设施的差异。",'chain','太阳辐射→集热塔吸热→汽轮机转动→电能',1],
    ["suke9-lower-rays","补全太阳辐射三条转化路径的终点","光电、光热和光化学转化示意图按所得能量形式区分路径。",'chain','光能→植物吸收→化学能',2],
    ["jiaoke8-upper-technology","从蒸汽机带动机械辨认能量用途","课文以蒸汽机等例子联系物理研究和技术进步。",'chain','蒸汽内能→活塞机械能→机器做功',2],
    ["jiaoke8-upper-energy","从生活中辨认能量转化的结果","课文用运动和用电场景说明能量形式可以互相转化。",'chain','电能→电动机转动→扇叶转动',2],
    ["jiaoke8-upper-chain","沿能量来源图追溯太阳的作用","材料由生活用电追溯到煤和古代植物中的能量来源。",'chain','太阳辐射→植物化学能→煤的化学能',0],
    ["eight-lower-read-two-way-flow-and-net-storage-in-pumped-hydro-diagrams","用上下库的双向记录区分抽水、发电和净储水","以初始上库为参照，净水量为 90−65=25 单位。电量还取决于水位差和能量转化等条件。",'tidal',1],
    ["suke9-upper-tidal-head","从涨落潮水位差读出发电条件","潮汐发电示意图对照水域两侧的水位和水流变化。",'tidal',0],
    ["recognize-four-stroke-engine-phases-from-valves-and-piston-motion","从阀门和活塞运动识别四冲程及做功阶段","在入门四冲程模型中，进气时进气阀开并吸入新工质，压缩时阀关且气体体积减小；燃烧后气体膨胀推动活塞做功，随后排气阀打开排出废气。阀和活塞的信息结合起来可辨认阶段。",'engine',0],
    ["count-work-strokes-from-complete-four-stroke-cycles","用曲轴转数核对四冲程循环中的做功次数","练习把冲程图和转速表联系起来。理想单缸四冲程模型每完成一个循环，曲轴转两周，做功一次。",'engine',1],
    ["suke9-upper-cycle-count","区分冲程数与完整工作循环数","本页用四幅状态图展示常见四冲程热机一个循环的先后次序。",'engine',2],
    ["suke9-lower-loop","计算循环图中每轮能量的缺口","抽水机与水轮机相接的设想需要逐段核算循环返回的可用能量。",'flow','水轮机','水流输入','轴功','损失',200,75],
    ["suke9-lower-sun-index","按索引续表把能源名称与守恒规律分别定位","索引续表分别给出了太阳能、可再生能源和能量守恒定律的出处。",'flow','光伏板','入射辐射','输出电能','其余',100,20],
    ["suke9-lower-scarcity","解释能量总量不变时仍要节约能源","章节梳理把能量守恒、能源危机与提高利用率放在同一个问题中。",'flow','照明需求','输入电能','有效照明','其余',100,25],
    ["balance-energy-input-output-and-storage-over-a-chosen-interval","用输入、输出和储能改变量核对能量账目","同一时间窗内，输入能量等于向外输出的能量与系统储能增加量之和。若系统本来有储能且在释放，储能变化可以为负。常见的非目标输出有散热和声音。",'ledger',0],
    ["balance-two-inputs-storage-and-outputs-for-mixed-energy-lighting","给风光照明的双输入、储能和输出配平","图14.1-5把风、太阳辐射、储能和照明放在一个装置示意图中。",'ledger',1],
    ["suke9-lower-never","用收支差核查无限供能的断言","能量守恒表述为检验不靠外部供能却持续对外做功的设想提供依据。",'finite'],
    ["suke9-lower-balance","把物体升高放回完整的能量变化中","小球自动上滚的观察提示我们寻找系统内同时发生的其他变化。",'seesaw']
  ],{chain,tidal,engine,flow,
    ledger:q=>['选定系统边界。绿色输入、金色输出，系统有足够的初始储能。核对净储能变化。',[R(q?'风能输入':'总输入',0,500,q?200:450,'J',10),R(q?'照明输出':'机械输出',0,500,160,'J',10),R('其他输出',0,500,120,'J',10),...(q?[R('太阳辐射',0,500,250,'J',10)]:[])],([a,b,c,d=0])=>[
      head('储能变化 '+(a+d-b-c)+' J')+repeat(2,i=>{const n=i?b+c:a+d;return rect(25,56+62*i,n*.3,23,i?gold:teal,3)+words(174,97+62*i,(i?'总输出 ':'总输入 ')+n+' J')})+track(0,a,500),
      '输入 '+(a+d)+' J，输出 '+(b+c)+' J，储能'+(a+d-b-c>=0?'增加 ':'减少 ')+abs(a+d-b-c)+' J。']],
    finite:()=>['储能 90 J，每轮固定消耗，无外部输入。拖动计划轮次，找能完整运行的最多轮数。',[R('计划',0,30,12,'轮'),R('每轮',3,15,6,'J')],([n,d])=>[
      head('剩余能量 '+(90-Math.min(n,Math.floor(90/d))*d)+' J')+repeat(30,i=>rect(24+i%10*32,52+Math.floor(i/10)*35,27,26,i>=n?fog:(i+1)*d>90?rose:teal,4))+track(0,n,30),
      '最多完整运行 '+Math.floor(90/d)+' 轮。'+(n*d>90?'红格尚缺供能。':'现有储能足够。')]],
    seesaw:()=>['理想等臂装置，配重 30 N 下降，小球升高相同距离。核对配重释放的势能够不够。',[R('升高',0,50,20,'cm'),R('小球重',10,50,20,'N')],([h,W])=>[
      board()+path('M150 145L180 94L210 145Z',slate)+place(180,94,line(-130,0,130,0,earth,7)+crate(-130,0)+dot(130,-12,12,gold),1,-Math.asin(h/130)*180/PI)+pin(180,94)+track(0,h,50),
      '配重释放 '+round(.3*h)+' J，小球增加 '+round(W*h/100)+' J。'+(W>30&&h?'单凭配重不足。':'差额可转为动能。')]]
  });
  const heatCurve=(T=0,t0=3,t1=11,k=0,t=5)=>['恒压理想晶体曲线。拖动记录时刻，核对温度、热量方向和固液比例。可切换反向过程。',[R('记录时刻',0,14,t,'min'),C('过程',['持续吸热','持续放热'],k),R('平台终点',t0+1,13,t1,'min')],([n,j,b])=>{
    const d=j?-1:1,u=i=>d*(i<t0?i-t0:i>b?i-b:0),x=i=>22+i*14,y=i=>94-u(i)*4,s=clamp((n-t0)/(b-t0),0,1),p=j?1-s:s;
    return [head('温度 / ℃ · 时间 / min')+frame(22,45,196,98,14,7)+path('M22 '+y(0)+'L'+x(t0)+' 94H'+x(b)+'L218 '+y(14),'none',teal,3)+
      line(x(n),42,x(n),146,rose,1.5,'3 4')+pin(x(n),y(n))+tag(283,58,(T+2*u(n))+' ℃')+rect(242,84,85,62,sea,4)+rect(242,84,85,62*(1-p),fog,4)+
      words(121,161,t0+' 至 '+b+' 分钟 · 平台 '+(b-t0)+' 分钟',191)+track(0,n,14,30,183,300),
      n+' min 对应 '+(T+2*u(n))+' ℃，'+(p===0?'固态':p===1?'液态':'固液共存，液体约 '+round(p*100)+'%')+'。'+(j?'持续放热。':'持续吸热。')];
  }];
  const meltPoint=q=>['同一外压下比较两份样品。改变共同温度，依据各自材料卡判断是否已经跨过熔化区间。',[R('样品温度',0,200,120,'℃',5),C('乙材料',['定温熔化','逐渐软化'],q)],([T,k])=>[
    split('甲 · 熔点 150℃',k?'乙 · 逐渐软化':'乙 · 熔点 90℃')+repeat(2,i=>{
      const x=30+178*i,t=i?90:150;
      return frame(x,51,120,102,5,5)+path(i&&k?'M'+x+' 153l120 -100':'M'+x+' 153l45 '+(-t/2)+'h45l30 '+(t/2-100),'none',teal,3)+line(x,153-T/2,x+120,153-T/2,rose,2)+words(x+59,179,i&&k?'无固定熔点':T===t?'可能共存':T<t?'低于熔点':'高于熔点',148);
    }),'红线表示共同温度 '+T+' ℃。'+(k?'乙不能套用甲的固定阈值。':'相同温度下，两份样品可能处在不同物态。')]];
  const phase=(name,a,b)=>['跟踪'+name+'的起点和终点。选择两端物态，观察微观排列、热量方向与逆过程。',[C('起始',['固态','液态','气态'],a),C('终点',['固态','液态','气态'],b)],([i,j])=>{
    const state=['固态','液态','气态'],f=[['不变','熔化','升华'],['凝固','不变','汽化'],['凝华','液化','不变']];
    return [split('初 · '+state[i],'末 · '+state[j])+repeat(2,k=>{
      const s=k?j:i,x=29+178*k;
      return panel(x,49,122,94)+repeat(24,n=>dot(x+(s===2?7+n*43%108:18+n%6*16+(s?sin(n*64)*7:0)),s===2?57+n*29%77:131-Math.floor(n/6)*15+(s?cos(n*54)*5:0),s===2?3.6:6,[slate,blue,teal][s]));
    })+tag(180,170,f[i][j]+' · '+(i===j?'无相变':i<j?'吸热':'放热'),190,i<j?peach:ice),
    name+'。'+state[i]+'到'+state[j]+'，'+(i===j?'仅凭同一物态不能判断热量方向。':f[i][j]+(i<j?'吸热':'放热')+'；逆过程是'+f[j][i]+'。')];
  }];
  const evaporate=(name,k=0,s=0)=>['在'+name+'的示意中比较同量液体。甲保持不变，调整乙的气流和接触面积。水量变化仅用于定性对照。',[R('观察进度',0,6,4,'格'),C('乙气流',['平静','较快'],k),C('乙面积',['小','铺开'],s)],([n,k,w])=>{
    const loss=n*(1+k+w);
    return [split('甲 · 静置','乙 · 对照')+repeat(2,i=>{
      const x=90+178*i,m=i?loss:n,a=i&&w?2:1;
      return rect(x-32*a,155-(20-m)*3/a,64*a,(20-m)*3/a,sea,3)+deck(156,x-70,140)+repeat(m,j=>dot(x-46+17*j%95,47+13*j%38,2,teal))+
        (i&&k?vector(x-46,76,92,0,slate):'');
    })+track(0,n,6),'甲减少 '+n+' 格，乙减少 '+loss+' 格。'+(k&&w?'两因素同时改变，无法区分各自贡献。':'蒸发从周围吸热，其他条件相同时会带来降温趋势。')];
  }];
  const boil=q=>['纯水恒压加热简图。切换气压情景，改变持续吸热强度，观察平台和气泡。较低气压举例取沸点 90℃。',[R('时间',0,10,[7,2,8,6,3][q],'min'),C('情景',['标准气压','较低气压'],q===0?1:0),R('吸热强度',1,3,1,'档')],([n,k,p])=>{
    const T=100-10*k,t=(T-70)/(5*p),hot=n>=t,y=i=>147-(Math.min(T,70+5*p*i)-70)*3;
    return [head('水温 '+(Math.min(T,70+5*p*n))+' ℃')+frame(21,47,195,100,10,5)+path('M21 147L'+(21+t*19.5)+' '+y(t)+'H216','none',teal,3)+pin(21+n*19.5,y(n))+panel(244,45,93,111)+rect(247,75,87,78,sea,0)+
      repeat(hot?8*p:2,j=>dot(259+29*j%65,hot?80+17*j%67:145,hot?4:2,'none',paper,1.4))+track(0,n,10),
      hot?'已到沸点，持续吸热时内部和表面同时汽化。平台温度不直接给出汽化速率。':'仍在升温，只看到少量小泡不足以认定沸腾。'];
  }];
  register([
    ["phase-change-melting","区分熔化过程中的吸热和温度变化","晶体达到熔点后，输入的能量可用于克服原有结构，使固态转为液态。在压强不变且固液共存时温度基本稳定。",'heatCurve'],
    ["recognize-solidification-from-cooling-data-and-explain-heat-release-during-a-plateau","用冷却曲线识别晶体凝固并解释恒温时仍可放热","某些纯物质在一定压强下冷却并凝固时，温度可在凝固点附近保持稳定。此时液体逐渐成为固体，仍在向环境放热。要有温度曲线和物态观察才能较可靠地判断水平段含义。",'heatCurve',42,3,9,1],
    ["align-observation-and-temperature-entries-by-time-before-transcribing-a-phase-change-curve","把温度和物态按同一时刻对齐再画曲线","表1.2-1按时间分列两种物质的温度和观察现象，图1.2-5要求用同一时间坐标取点。",'heatCurve',48,3,8,0,3],
    ["melt-plateau-window","从温度曲线与物态记录确定晶体的熔化区间","读熔化曲线时，找出温度不再上升和恢复上升的时刻，再用固液状态记录核对这段平台的意义。",'heatCurve',48],
    ["sk8u-ice-carton","用冰熔化吸热解释短程保鲜","保鲜用冰的照片展示食品周围有碎冰时的冷却作用。",'heatCurve',0,2,8,0,6],
    ["sk8u-ice-timeline","从冰的加热图读取熔化前后两个时刻","练习图用两个时刻标出了冰的加热曲线在零摄氏度附近的水平段。",'heatCurve',0,3,11,0,3],
    ["sk8u-flat-interval","从冷却过程的水平段辨认凝固放热","问题解决中的温度图给出下降、水平、继续下降的分段线索。",'heatCurve',20,3,10,1,4],
    ["suke9-upper-isothermal-melting","用熔化过程辨析吸热和升温","本页要求判断晶体熔化时温度与内能是否同步变化。",'heatCurve',0,3,11,0,7],
    ["jiaoke8-upper-time-row","给熔化记录配上同一时刻的温度和状态","熔化记录表将时间、温度和状态分别列出。",'heatCurve',0,3,9,0,3],
    ["jiaoke8-upper-plateau","从熔化曲线读取固液共存的时段","本页要求比较晶体在熔化前、中、后三个阶段的温度。",'heatCurve',20,4,11,0,4],
    ["jiaoke8-upper-melting","把熔点和恒温期间的吸热分开判断","本页给出熔点定义，并用冰的熔化曲线显示恒温段。",'heatCurve',48,2,10,0,7],
    ["read-a-historical-material-caption-by-pairing-the-reported-temperature-with-the-right-melting-point","读材料史前先对准材料与标示的熔点","古代冶铁拓展阅读区分材料成分与熔点。练习只比较题给材料展示卡的温度栏目。",'meltPoint',0],
    ["sk8u-wax-plateau","对照冰和石蜡熔化时曲线的差别","两条温度随时间变化的曲线分别记录冰和石蜡受热熔化的过程。",'meltPoint',1],
    ["jiaoke8-upper-softening","区分逐渐软化与定温熔化","对照曲线说明非晶体从硬到软时温度逐渐上升。",'meltPoint',1],
    ["identify-melting-and-solidification-in-the-stages-of-an-extrusion-print-model","按材料所在阶段识别打印模型中的熔化与凝固","教材描述的挤出成形示意图中，固态材料先加热变为液态，属熔化并吸收热量。材料流出后冷却，由液态转为固态，属凝固并向周围放热。流程中的材料连续经过两个转化阶段。",'phase','模型材料加热与冷却',0,1],
    ["sk8u-glacier-stream","从冰雪融水与回冻结冰辨认相反过程","冰川照片和江河源头介绍展示固态冰雪变成流水的情景。",'phase','雪山冰融为溪水',0,1],
    ["jiaoke8-upper-freezing","从液体结冰判断对周围的热量影响","自我评价中的霜冻情境引出水结冰时的热量交换。",'phase','枝条表面结冰',1,0],
    ["reverse-vapor-state","从密闭容器里的物态变化辨认汽化和液化","液体变成气体后仍可留在容器内。读密闭模型的记录时，分别追踪里面液体和气体的去向。",'phase','密闭盒中水的变化',1,2],
    ["heat-transport-cycle","根据汽化吸热与液化放热确定热量搬运方向","制冷示意图中同一种物质在两处发生不同的物态变化。分别标出吸热端和放热端，就能说明热量从哪里转移到哪里。",'phase','制冷剂在箱内汽化',1,2],
    ["trace-the-same-dew-water-through-air-leaf-and-air-in-a-two-stage-observation","沿空气、叶面、空气读露珠的形成和消失","图1.3-1和配文用早晨叶面露珠与中午露珠消失，分别对应液化和汽化。",'phase','叶面露珠形成',2,1],
    ["sk8u-cloud-arrows","按水汽来源和产物解读海陆上空的箭头","水循环示意图右半部画出水汽升空、云滴形成及降雨回落等路径。",'phase','海面水进入空气',1,2],
    ["sk8u-two-mists","比较热锅和冷柜旁白雾的水汽来源","章末思考题把烹饪时的白气和冷柜附近的白气放在一起讨论。",'phase','白雾中的水滴',2,1],
    ["distinguish-direct-solid-gas-changes-from-liquid-mediated-paths-using-state-evidence","按是否有液态中间阶段判断升华或凝华","升华是固体直接变为气体，凝华是气体直接形成固体。外观变小、出现白色颗粒等只提示可能有转变，需结合中间是否经过液相、环境条件和材料性质判断。若先液化再冻结，应当作两步。",'phase','干冷环境中冰粒减少',0,2],
    ["sk8u-winter-drying","用有无液态过渡区分冬衣变干的两条路径","结冰衣物的照片引出冰在低温下直接变成水蒸气的现象。",'phase','冰冻衣物变干',0,2],
    ["sk8u-berry-crystals","从冷冻果实表面的白晶辨认凝华","冷冻杨梅的局部放大图提示关注果实表面附着物的状态和来路。",'phase','果面直接结晶',2,0],
    ["jiaoke8-upper-frost","根据水汽直接变成冰晶识别凝华","本节用初冬白霜引出气态和固态之间的直接转化。",'phase','叶面冰晶形成',2,0],
    ["jiaoke8-upper-sublime","从没有液态阶段的固体减少判断吸热","本页说明升华和凝华过程的热量交换方向。",'phase','低温冰面变薄',0,2],
    ["jiaoke8-upper-cloud","按分类标准区分云的高度与形态","本页分别按云底高度和外观形态介绍云的分类。",'phase','云滴的生成',2,1],
    ["locate-heat-intake-and-release-on-separate-arrows-of-a-phase-change-diagram","在相变图上把吸热箭头和放热箭头各归其处","图1.3-10是热管原理示意。热端汽化吸热、冷端液化放热，两处物态变换对应热量的方向。",'phase','循环装置中的工作物质',1,2],
    ["audit-a-phase-change-review-map-by-checking-paired-arrows-and-their-heat-labels","核对物态复习图的反向箭头与吸放热","概念整合图把固、液、气的相反方向配对附上物态变化名和吸放热，配文提示用图呈现物理过程。",'phase','熔化与反向箭头',0,1],
    ["sk8u-reverse-thermal","给水的相反物态变化配上吸放热标记","本页复习图在冰、水和水蒸气之间画出成对的转化箭头。",'phase','水变冰',1,0],
    ["jiaoke8-upper-arrows","按起点和终点检查六种物态变化箭头","本页要求在气体、液体、固体之间补上热量方向。",'phase','液体变为固体',1,0],
    ["jiaoke8-upper-water","从冰与流水判断水变了什么","章首页以冰、流水和看不见的水蒸气引入状态变化。",'phase','山谷冰块化水',0,1],
    ["jiaoke8-upper-ice","分辨冰块、液滴和空气中的水蒸气","本页通过观察冰块变化引导分辨水的不同状态。",'phase','杯底的冰和水',0,1],
    ["evaporation-cooling","用蒸发吸热解释表面降温","液体在表面可蒸发，蒸发需要能量。液体及附近物体因此可能降温，气流可把水蒸气带走。",'evaporate','湿润表面',1],
    ["design-a-single-variable-evaporation-comparison-and-normalize-loss-by-time","用同条件比较液面面积或气流对蒸发快慢的影响","不同液面面积、温度和空气流动都可能影响蒸发。实验只改变目标变量，控制液体成分、环境和测量时段等，用同一时段的质量损失或单位时间损失做比较，避免把换容器的误差计入结果。",'evaporate','对照托盘',0],
    ["sk8u-evaporation","从无沸腾的水面变化辨认蒸发吸热","本页从地面水迹消退等日常经验引出蒸发及其吸热现象。",'evaporate','瓷砖水珠',0,1],
    ["sk8u-tunnel-water","从坎儿井剖面找出减少水分损失的线索","坎儿井示意图标有暗渠和明渠，可比较不同渠段的暴露情况。",'evaporate','暗渠与明渠',1],
    ["sk8u-spray-cooling","辨认喷雾降温中真正吸热的环节","练习中的喷雾风扇把水分散成细滴，可从表面积与吸热角度解释。",'evaporate','雾化分散',0,1],
    ["jiaoke8-upper-evaporate","按发生位置区分蒸发和沸腾","本页对照液体表面的蒸发与液体内部和表面的沸腾。",'evaporate','浅盘水面',0,1],
    ["jiaoke8-upper-cool","从水分减少和降温记录判断蒸发吸热","本页用蒸发带走热量说明冷却现象。",'evaporate','湿布',1],
    ["jiaoke8-upper-canal","用蒸发条件说明暗渠的输水特点","坎儿井示意图把地下暗渠与地表明渠分开标注。",'evaporate','暗渠与露天渠道',1],
    ["jiaoke8-upper-wind","用气流变化解释湿发变干快慢","章末问题讨论空气流动对水分蒸发的影响。",'evaporate','湿发',1],
    ["boiling-pressure","用气压解释水的沸点变化","液体在内部形成持续汽泡需要液体蒸气压达到环境压强。周围压强越高，沸点通常越高。",'boil',0],
    ["use-bubble-behavior-and-a-temperature-plateau-to-identify-boiling-under-continued-heating","用内外汽化迹象和稳定示数判断液体是否沸腾","沸腾是液体内部和表面同时发生的剧烈汽化。常见观察是在固定压强、持续供热时，温度在沸点附近保持稳定，大量气泡持续上升并在液面破裂。加热初期偶尔冒出气泡不能单独证明沸腾。",'boil',1],
    ["boiling-rate-evidence","根据沸腾时的记录区分温度与汽化快慢","水在相同气压下持续沸腾时，温度可以不变，但相同时间内减少的水量可能不同。判断汽化快慢需要另看水量记录。",'boil',2],
    ["sk8u-boil-pair","联系气泡与温度平台判断沸腾阶段","沸腾前后的记录框和气泡说明提示应同时关注温度与现象。",'boil',3],
    ["jiaoke8-upper-boiling","对照气泡与温度记录确认沸腾阶段","水开时的观察图与温度曲线任务要求比较沸腾前后。",'boil',4]
  ],{phase,heatCurve,meltPoint,evaporate,boil});
  const cycle=q=>['水循环剖面。选择一段水的去向，再切换追踪模式，辨认只换位置与物态转变。',[C('观察段',['融雪','径流','水面蒸发','植物蒸腾','成云'],q),C('图层',['景观','物态'])],([k,z])=>{
    const v=[[57,62,99,109],[107,116,187,137],[251,128,251,69],[161,90,161,50],[245,58,209,39]][k],
      d=['冰 → 水','水 → 水','水 → 水蒸气','植物水分 → 水蒸气','水蒸气 → 云滴'][k];
    return [board(sky)+rect(0,127,360,29,sea,0)+path('M0 57L112 95L202 156H0Z',leaf)+peak(62,117,1.21)+path('M68 78Q93 124 204 139','none',blue,7)+tree(151,115,1)+cloud(186,34,.85)+
      arrow(...v,rose,4)+(z?tag(271,96,d,161):sun(307,43))+
      choose(['融雪','径流','蒸发','蒸腾','成云'],k,0),d+'。'+['冰熔化吸热。','流到下游，仍是液态。','海面水发生汽化。','水经叶片等散失到空气。','水蒸气液化放热。'][k]];
  }];
  const condensation=(name,q)=>['追踪'+name+'。蓝点代表液滴，稀疏虚线表示不可见的水蒸气路径。切换接触面条件再看液滴来源。',[C('观察位置',['湿空气','冷表面','空中白雾','回温蒸发'],q),C('水汽条件',['充足','很干'])],([k,z])=>{
    const wet=!z&&(k===1||k===2);
    return [board(sky)+rect(60,48,85,100,ivory,9,teal,4)+rect(66,88,73,55,peach,2)+rect(51,41,103,11,slate,3)+
      repeat(4,i=>line(290,49+i*26,154,75+i*10,z?fog:slate,2,'3 6'))+
      (wet?repeat(19,i=>dot(k===1?150+i%3*6:197+19*i%96,59+27*i%82,k===1?3:2,blue)): '')+
      tag(241,24,wet?'可见小水滴':'未画出可见液滴',160)+choose(['湿空气','冷表面','白雾','回温'],k,0),
      z?'本示意的干燥程度足以避免结露。':k===1?'水汽遇冷液化，附在外表面。':k===2?'微小水滴悬浮使雾可见。':k===3?'小水滴可蒸发，水蒸气本身不可见。':'空气中有水蒸气。'];
  }];
  const collect=q=>['同量水汽分别进入收集端或逸散。改变截留比例，核对蒸发量、凝结量和剩余液体。',[R('汽化量',0,50,30,'g'),R('截留比例',0,100,q?90:50,'%')],([n,r])=>{
    const d=n*r/100,a=100-n+(q?0:d);
    return [head(q?'简化淡化 · 只计水':'通气盖片 · 凝结回流')+rect(30,150-.71*a,99,.71*a,sea,3)+
      (q?rect(237,150-.71*d,93,.71*d,sea,3):'')+line(54,56,307,66,slate,6)+
      vector(74,79,0,-19)+vector(132,63,q?143:-12,q?46:16,blue)+words(80,145,round(a)+' g',85)+tag(253,102,round(d)+' g')+track(1,r,100),
      '已汽化 '+n+' g，其中 '+round(d)+' g '+(q?'进入收集端。':'凝结回流。')+'未截留 '+round(n-d)+' g。'];
  }];
  const diffuse=(name,p)=>['观察'+name+'的分布。固定容器，推动观察进程。微观位置仅为示意，进程不对应统一实际时长。',[R('进程',0,12,p,'格'),C('观察层',['两类粒子','追踪一粒'])],([t,k])=>{
    const f=clamp(t/9,0,1);
    return [head(name+' · 无宏观搅拌')+panel(27,43,306,115)+line(180,43,180,158,slate,1,'5 4')+repeat(96,i=>{
      const x=(i%2?187:40)+39*i%135,u=42+61*i%274;
      return dot(x*(1-f)+u*f+6*sin(91*i+51*t),56+23*i%90+6*cos(57*i+71*t),k&&i===11?8:3.3,k?i===11?rose:fog:i%2?teal:clay);
    })+track(0,t,12),t<9?'初始分区逐步模糊。':'两侧看上去趋于均匀，继续推动时微粒仍在运动。'];
  }];
  const stateMatter=(name,p)=>['在'+name+'模型中切换物态和容器宽度。设物质量固定，不漏出。气体充满整个空间。',[C('状态',['固态','液态','气态'],p),R('容器宽度',110,284,180,'格',2)],([k,w])=>[
    head(name+' · 俯视截面示意')+panel(180-w/2,40,w,111)+(k===0?rect(134,89,92,60,sea,3)+frame(134,89,92,60,6,4):k===1?rect(182-w/2,149-5500/(w-4),w-4,5500/(w-4),sea,3):
       repeat(24,i=>dot(180+(i%6-2.5)*w/6,55+27*Math.floor(i/6),4,blue)))+track(1,w-110,174),['保持原形，体积基本不变。','液面高度随容器变化，体积基本不变。','气体占据可用空间，体积改变，图中粒子数相同。'][k]]];
  const grain=q=>['切换微观排列方式，打开间隙观察。圆代表示意粒子，大小和距离不按实际比例。',[C('排布',['规则','无长程有序','疏散'],q),C('间隙',['不标记','标记小珠'])],([k,z])=>[
    board()+repeat(35,i=>{const x=180+(i%7-3)*(k===2?48:32)+(k===1?sin(78*i)*5:0),y=84+(Math.floor(i/7)-2)*32+(k===1?cos(i*83)*5:0);
      return dot(x,y,k===2?4:10,teal,sky,2)+(z&&i%7<6&&i<28?dot(x+16,y+16,3,orange):'');
    })+choose(['规则','无长程序','疏散'],k,0),['周期性排列接近晶体模型。','缺少长程规则排列。','气体粒子间距相对较大。'][k]+(z?'小珠只是显示间隙的类比。':'')]];
  register([
    ["sk8u-stream-cycle","沿高山到河谷的路线区分融化和流动","水循环跨页图的山地部分用箭头标出降水、冰雪和径流的关系。",'cycle',0],
    ["jiaoke8-upper-cycle","辨认循环图中的蒸发、蒸腾和径流","水循环图用箭头表示陆地、海洋和空气间水的流动。",'cycle',3],
    ["trace-phase-changes-in-a-local-water-return-path","沿一次降水的来路和去向辨认物态变化与可用淡水","水面上的液态水蒸发后成为无色水蒸气；水蒸气遇冷可形成云滴。雨水可能汇流、下渗或暂时储存。当地能用多少水，还要核对落在哪里、何时到达及水质。",'cycle',4],
    ["separate-a-moving-water-arrow-from-a-changing-state-in-a-water-cycle-diagram","按水的物态有没有变给循环箭头分组","正文在海、陆和大气之间区分径流、下渗等移动与蒸发或结露等物态变化，按不同路径解释回流。",'cycle',1],
    ["jiaoke8-upper-source-table","用形态和来源两栏描述河流水体","调查表示例分别列出水所在地点、水的形态和来源。",'cycle',0],
    ["identify-the-source-of-water-droplets-on-a-cold-surface-using-a-closed-container-control","用水汽来源和封闭容器对照解释冷表面结露","含水汽的空气接触足够冷的表面时，部分水汽可以液化成液滴。封闭且不渗漏的容器仍可在外表面结露。需查看水滴位置、容器完整性和周围空气温湿条件来判断来源。",'condensation','冷瓶外壁',1],
    ["trace-visible-steam-and-paired-phase-changes-around-warm-water-without-treating-mist-as-gas","沿温水到空气的路径说明白雾的形成及后来消失","温水表面产生水汽，水汽遇较冷空气可液化成可见微小液滴。通常看到的白雾是悬浮液滴，不是无色的气态水本身。液滴散开、回到较干或较温暖的空气也可能继续蒸发。",'condensation','杯口白雾',2],
    ["sk8u-mist-gap","沿壶嘴外的距离区分水蒸气和可见白雾","水蒸气液化图和文字描述了壶口外可见的白色雾状物。",'condensation','透明区到白雾',0],
    ["sk8u-dew-mist","依据小水滴所在位置辨认露与雾","山间雾和叶面露珠照片显示液化后小水滴可以悬浮或附着。",'condensation','露与雾的位置',2],
    ["jiaoke8-upper-droplets","追踪冷表面水滴的来源与放热方向","本页介绍水蒸气变成液体以及这一变化伴随的热量交换。",'condensation','冷饮杯外部',1],
    ["compare-covered-and-uncovered-water-loss-using-a-fair-condensation-and-return-model","比较带盖和敞口容器的水量变化，解释冷凝回流","敞口时水汽容易进入周围空气。略盖住的常压演示容器中，水汽可在较冷盖面液化并回流，减少整个系统的净失水。评价效果要统一材料、时间和起始量，保持装置未被加压。",'collect',0],
    ["identify-the-water-vapour-route-in-a-diagram-with-distinct-source-and-collected-water","读淡化原理图时分清原水、水汽和收集端","图1.5-3区分海水、水蒸气液化和收集到的淡水。仅使用纸面相变示意推断箭头，不安排装置操作。",'collect',1],
    ["distinguish-diffusion-from-bulk-flow-with-a-tracer-control","用无搅拌对照区分扩散和整体流动","扩散源于粒子的无规则运动，会使物质从高浓度区域逐渐散到低浓度区域。宏观流动也能让颜色移动，探究宜减少扰动、统一溶液条件与判定终点，并用较稳定的材料作对照。",'diffuse','凝胶中色素',1],
    ["separate-uniform-diffusion-pattern-from-stopped-particle-motion","分清扩散后的宏观均匀和分子继续运动","图13.2-3和图13.2-4对比混合前后的可见差异。",'diffuse','混合后的两种粒子',9],
    ["suke9-upper-random-motion","区分杯子的整体运动与分子热运动","内能一节用分子无规则运动解释物体内部的能量。",'diffuse','静止杯中分子',10],
    ["suke8-lower-diffuse","从固体相互渗入认识扩散","图示用长期接触的两种金属说明固体之间也能出现扩散。",'diffuse','金属的长期接触简图',2],
    ["suke8-lower-aroma","从诗中花香的传播识别气体扩散","页末练习用诗句中的花香引导解释分子运动。",'diffuse','静室中香气',4],
    ["diffusion-colour-front","依据颜色分布的时间记录识别扩散","温度均匀的静置液体中，若排除明显的整体流动，色素逐渐散开可用粒子不停地做无规则运动解释。颜色均匀后粒子仍在运动。",'diffuse','静水中的色素',6],
    ["use-particle-spacing-and-interactions-to-explain-compression-and-shape","用粒子间距与相互作用解释物态的形状和可压缩性","气体粒子平均间距较大，通常更容易通过减小间距缩小体积。液体和固体粒子较紧密，近距离强排斥让体积较难改变；固体通常能保持形状，而液体粒子能相对移动。",'stateMatter','封闭气囊',2],
    ["use-winter-water-images-to-separate-physical-state-from-the-name-of-a-scene","读冬景时把水的物态和景物名称分开","章前页并列积雪、冰霜与云雾，引出水以不同状态出现在景物中。",'stateMatter','冰雪和霜',0],
    ["classify-a-snapshot-by-separate-shape-and-volume-observations","用形状和体积两栏判别常见物态","图1.1-2及正文用石块、液体和气球里的空气说明常见固、液、气三态的形状与体积特点。",'stateMatter','容器与样品',1],
    ["sk8u-cloud-shapes","由云雾与冰柱图辨认水的状态","引言将云雾和冰柱放在一起，提示同一种物质可有不同状态。",'stateMatter','冰柱',0],
    ["sk8u-drop-tour","为自然水景标出水的存在形式","章首页以小水滴的经历串联云雨、霜雪等自然现象。",'stateMatter','雨滴与冰挂',1],
    ["sk8u-state-grid","用容器变化比较水的三态","冰块、水和水蒸气的讨论可按形状与体积两栏比较。",'stateMatter','不破碎的冰',0],
    ["suke8-lower-spaces","比较有无间隙的微粒排列模型","本页给出微粒间有空隙的模型，并引入分子和扩散现象。",'grain',0],
    ["suke8-lower-states","用粒子间隔示意图辨认气体","图中用微粒间距离比较固液气三种状态，正文还介绍纳米。",'grain',2],
    ["jiaoke8-upper-crystal","依据内部排列图区分晶体和非晶体","从雪花和常见固体的规则结构引出晶体分类。",'grain',1],
    ["review-a-single-off-plateau-boiling-temperature-entry-against-neighboring-times","用相邻读数核对沸腾记录中的孤立低值","先找连续阶段的读数和已记录的观察条件。稳定阶段中单点突降可作为检查线索。保留原记录，复核时间、抄表和当时条件，再判断是否有依据订正。",'records',[99,99,97,99,99],3,'min'],
    ["sk8u-probe-slopes","用相同时间段解读传感器的降温曲线","探头记录的温度曲线前段下降明显，随后逐步变缓。",'records',[68,59,54],0,'min',.5],
    ["sk8u-fridge-layers","给冰箱分层测温记录加上位置和温差","冰箱热环境任务要求对照不同层的测点与相应温度记录。",'records',[5,4,2],1,'层']
  ],{cycle,condensation,collect,diffuse,stateMatter,grain,
    records:(data,start,u,step=1)=>['保留原始测量值。移动指针读出同一行，比较相邻两次记录，判断是否需要复核。',[R('记录序号',1,data.length,2,'条')],([n])=>{
      const hi=Math.max(...data),lo=Math.min(...data),x=i=>32+i*296/(data.length-1),y=i=>57+75*(hi-data[i])/(hi-lo);
      return [head('最高最低相差 '+(hi-lo)+' ℃')+frame(32,57,296,75,data.length-1,3)+repeat(data.length,i=>(i?line(x(i-1),y(i-1),x(i),y(i),teal,3):'')+pin(x(i),y(i),i===n-1?rose:slate)+words(x(i),158,start+i*step+u,53))+track(0,n-1,data.length-1),
        '当前 '+data[n-1]+' ℃。'+(n>1?'相比前一条变化 '+(data[n-1]-data[n-2])+' ℃。':'这是首条记录。')];
    }]
  });
  const thermometer=(n=4,a=0,b=2)=>['刻度线从下向上递增。移动液柱顶端和视线，比较平视与偏斜读数，核对零下符号。',[R('液柱格数',0,10,n,'格'),C('视线',['平视','俯视','仰视'],a),R('每格',1,5,b,'℃')],([m,k,d])=>{
    const y=141-10*m,h=y+[0,-22,22][k];
    return [board()+rect(115,30,19,139,ice,8,slate,2)+dot(124.5,158,14,rose)+rect(121,y,7,158-y,rose,2)+repeat(11,i=>line(135,141-10*i,i%5?144:153,141-10*i,ink,1.5)+(i%5?'':words(173,146-10*i,(i-5)*d,35)))+
      line(124,y,269,h,teal,1.8,'4 3')+oval(279,h,18,10,paper,ink)+dot(277,h,6,ink)+tag(60,87,'℃',47)+track(0,m,10,25,185,310),
      '每格 '+d+' ℃，液柱到 '+(m-5)*d+' ℃。'+(k?'视线与顶端不等高，需调整。':'已平视液柱顶端。')];
  }];
  const immersion=q=>['模拟测温。调节玻璃泡所在位置、量程和观察时机。水温约 70℃，图中无须真实器材。',[C('位置',['露出液面','浸没','碰底'],q),C('量程',['0～50℃','0～100℃'],1),C('时机',['刚放入','读数稳定'])],([k,r,t])=>{
    const y=[57,123,150][k];
    return [board()+panel(83,38,194,128)+rect(87,83,186,78,sea,3)+rect(171,y-53,18,59,ivory,5,slate)+rect(177,y-25-17*t,6,25+17*t,rose,2)+dot(180,y,11,rose)+tag(63,20,'约 70℃')+choose(['露出','浸没','碰底'],k,0),
      [r?'量程覆盖。':'超过量程。',k===1?'位置合适。':'玻璃泡应充分浸入且不碰壁或底。',t?'已稳定。':'应等示数稳定。'].join('')];
  }];
  const temperature=(x,y,name,m=0)=>['把'+name+'放在同一温标上。移动读数，比较两点高低和带号温差。',[R('甲',x-10,x+10,x,'℃'),R('乙',y-10,y+10,y,'℃'),...(m?[C('标尺',['摄氏','B = 2t + 10'])]:[])],([a,b,k=0])=>{
    const l=Math.min(x,y)-10,h=Math.max(x,y)+10,X=t=>35+290*(t-l)/(h-l),v=t=>k?2*t+10:t;
    return [head(name+' · '+(k?'温标 B':'℃'))+frame(35,58,290,78,10,1)+repeat(2,i=>{const t=i?b:a;return pin(X(t),58+i*78,i?rose:blue)+words(X(t),i?158:48,v(t),63)})+
      line(X(a),58,X(b),136,teal,2)+track(1,b-y+10,20),'乙减甲 = '+(v(b)-v(a))+'，两点相差 '+abs(v(b)-v(a))+' 个当前温标单位。'];
  }];
  const exchange=(x,y,name)=>['以'+name+'为例，比较两个等热容物体的自发传热方向。假设不向别处散热、无相变，进度只代表趋近程度。',[R('甲初温',0,90,x,'℃'),R('乙初温',0,90,y,'℃'),R('平衡进度',0,100,10,'%')],([a,b,s])=>{
    const d=(a-b)*s/200,A=a-d,B=b+d;
    return [head(name+' · 只看自发传热')+repeat(2,i=>{const t=i?B:A,X=79+202*i;return rect(X-48,49,96,98,t>(A+B)/2?peach:ice,9,slate)+rect(X-43,143-t,86,t,t>45?orange:sea,4)+tag(X,97,round(t)+'℃',78)})+vector(A>B?137:223,98,86*Math.sign(A-B),0)+track(2,s,100),
      A===B?'温度相同，无净热传递。':'温差 '+round(abs(A-B))+' ℃，热量从'+(A>B?'甲传向乙。':'乙传向甲。')];
  }];
  const calorie=(m,c,t,d)=>['物态不变，比热容恒定。改变样品质量和末温，比较吸放热量。',[R('质量',.1,3,m,'kg',.1),R('初温',10,50,t,'℃'),R('末温',10,70,t+d,'℃')],([a,x,y])=>{
    const Q=round(c*a*(y-x));
    return [head('比热容 '+c+' J/(kg·℃)')+frame(51,43,258,100,5,5)+line(51,154-x*1.5,309,154-y*1.5,Q>0?clay:blue,4)+pin(51,154-1.5*x)+pin(309,154-1.5*y)+words(53,159,x+' ℃',65)+words(300,159,y+' ℃',65)+track(2,y-10,60),
      '温度变化 '+(y-x)+' ℃，'+(Q>=0?'吸热 ':'放热 ')+abs(Q)+' J。Q 的大小 = cm|Δt|。'];
  }];
  const heatPair=(desc,c1,c2,sign=1,q=16800,B=q)=>['等质量样品各 1 kg，不改变物态。调节两边实得热量，对照温度变化与比热容。'+desc,[R('甲热量',q/5,2*q,q,'J',q/10),R('乙热量',B/5,2*B,B,'J',B/10),R('等时进度',0,100,100,'%')],([a,b,t])=>{
    const d=[a/c1,b/c2].map(v=>sign*t*v/100),s=45/Math.max(q/c1,B/c2);
    return [split('甲 · '+c1,'乙 · '+c2)+repeat(2,i=>{const x=i?201:23;return frame(x,54,133,91,4,4)+line(x,sign>0?145:54,x+1.33*t,(sign>0?145:54)-s*d[i],i?blue:clay,4)+words(x+67,171,'Δt = '+round(d[i])+'℃',132)}),
      '甲乙比热容单位为 J/(kg·℃)。'+(a===b?'同热量下可比温差。':'两份热量不同，不能只凭温差判断。')+'当前温差绝对值之比 '+(d[1]?round(d[0]/d[1]):'尚不可算')+'。'];
  }];
  const firstLaw=(n,w)=>['只看一个系统。热传递和外界对系统做功取正，反向取负。调节两个通道，核对内能增量。',[R('吸热',-300,300,n,'J',10),R('外界做功',-300,300,w,'J',10)],([Q,W])=>[
    head('系统边界 · 内能变化 '+(Q+W)+' J')+rect(120,52,121,91,ice,6,teal,2)+repeat(2,i=>{const v=i?W:Q,x=i?242:118,u=(i?-1:1)*v/4;
      return vector(x-u/2,96,u,0,i?blue:rose)+words(i?292:68,141,v+' J',97)})+words(180,102,'ΔU',64)+track(1,W+300,600),'吸热 '+Q+' J，外界对系统做功 '+W+' J，系统内能变化 '+(Q+W)+' J。']];
  const fuel=(a,q,k)=>['按给定热值完全燃烧，只核算纸面放热。切换计量口径时使用对应单位的另一份示例数据。',[R('用量',.004,.08,a,'',.004),R('热值数值',5,50,q,''),C('口径',['按质量 kg','按体积 m³'],k)],([m,c,j])=>[
    head(c+' MJ/'+(j?'m³':'kg'))+repeat(20,i=>rect(23+16*i,65,12,64,i<m/.004?orange:fog,2))+tag(180,147,round(m*c)+' MJ',180)+track(0,m-.004,.076),m+(j?' m³':' kg')+' × '+c+(j?' MJ/m³':' MJ/kg')+' = '+round(m*c)+' MJ。']];
  register([
    ["check-thermometer-range-bulb-placement-equilibration-and-eye-level-before-recording","检查温度计的量程、玻璃泡位置和稳定读数时机","先检查温度可能落在仪器量程内，再使玻璃泡完全浸入待测液体，不碰杯底和杯壁。示数稳定后在待测液体中读取，让视线与液柱顶端齐平。接触其他物体或过早读取可能改变读数。",'immersion',1],
    ["sk8u-bulb-placement","核对被测液体与玻璃泡的位置关系","本页示意图呈现玻璃泡的位置和读数时视线的高度。",'immersion',0],
    ["read-below-zero-thermometer-marks-by-checking-scale-direction-and-division-value","读零下温度时核对刻度方向与每格数值","温度计读的是液柱顶端所对的刻度。先看相邻有标号刻度相差多少度、之间有几格，确定每格数值。读数低于零线时保留负号。比较冷暖时，数轴上位置更低的值对应更低温度。",'thermometer',2],
    ["explain-a-liquid-in-glass-thermometer-reading-by-thermal-expansion-and-calibration","用液体热胀与刻度标定解释液体温度计为何能显示温度","适当温区内，玻璃泡内的指定液体受热时相对容器膨胀，推动细管液柱上升，遇冷则下降。要让高度表示温度，需要依据已知温度标定。不同细管、液体和刻度不能直接用同一高度比较。",'thermometer',8,0,5],
    ["sk8u-degree-divisions","从温标的标记间隔读出一小格的温度","摄氏温标说明与液体温度计图展示刻度怎样表示温度。",'thermometer',9,0,2],
    ["sk8u-line-of-sight","按液柱顶端位置辨认正确的读数视线","练习图并列给出数种温度计摆放方式和观察视线。",'thermometer',6,1],
    ["jiaoke8-upper-thermometer","按温度变化时可观测的量辨别温度计","本页从冷热程度引出不同形式的温度计。",'thermometer',8,0,4],
    ["jiaoke8-upper-eye-level","检查液体温度计的读数视线和测量位置","图中给出测温泡位置与读取液柱顶端的视线示例。",'thermometer',7,2],
    ["compare-temperature-readings-before-trusting-a-touch-description","把触感词与可比较的实际温度记录分列","图1.1-4并列室内久置的金属块、木块和泡沫塑料块，讨论靠触感判断冷热的可靠性。",'temperature',22,22,'金属与木块'],
    ["lk54-9a-sensation-reading","区分冷热感受与可复核的温度测量","冷热感受会受到此前接触条件的影响。比较温度时要用合适的测温工具，保留测量对象、时刻、数值和单位，避免把不同观察者的感受当作同一标尺。",'temperature',26,26,'同杯两次读数'],
    ["suke9-upper-critical-temperature","在负温标上比较两种材料的临界温度","超导研究事例介绍不同材料的临界温度以及发展变化。",'temperature',-200,-180,'临界温度'],
    ["jiaoke8-upper-zones","用冰箱分区记录比较温度","拓展任务要求把电冰箱内部不同位置的温度画在图上。",'temperature',4,-16,'冰箱分区'],
    ["lk54-9a-scale-origin","在温标换算中分清零点偏移与温差倍率","在等分温标之间换算，先找每变化一度时另一标尺变化多少，再看零点对应的读数。求两次读数之差时相同的偏移量会抵消。",'temperature',0,8,'同温差换标',1],
    ["celsius-zero-crossing","跨过零摄氏度比较温度记录","摄氏温度轴上，负数在零以下。跨过零点时要合并零点两侧的温差，不能只比较数值的绝对值。",'temperature',-6,3,'室外与室内'],
    ["temperature-thermal-transfer","按温差判断自发热传递方向","仅考虑热传递时，能量自发由温度较高处向较低处转移。达到同温时没有这样的净传热。",'exchange',80,20,'金属与水'],
    ["distinguish-conserved-energy-from-the-direction-and-availability-of-recovery","用自发传热的方向说明能量守恒与可回收性","热传递通常自发从温度较高处到温度较低处。能量分散到接近环境温度的物体后仍存在，但在原条件下不会自行聚集并完全恢复为可用机械输出。改变过程方向需要额外条件或输入。",'exchange',60,20,'温水与冷物'],
    ["suke9-upper-thermal-direction","根据两物体的温差判断能量转移方向","金属汤勺和食品的例子用来说明热传递与内能变化。",'exchange',40,20,'相接两物体'],
    ["suke9-upper-two-heating-paths","区分做功与热传递两种升温路径","比较内能改变方式的讨论引出内能向其他能量的转化。",'exchange',40,30,'暖手袋与手'],
    ["suke9-lower-heat-flow","从散热示意图追踪芯片放出的热量","芯片和散热片的图片用于说明热量的传递方向。",'exchange',65,40,'芯片与散热片'],
    ["suke9-lower-flow","用水流和热传递的方向判断自然变化","瀑布和冰水的图例提出自然过程能否沿原路径自动倒转的问题。",'exchange',24,48,'两块金属'],
    ["calculate-sensible-heat-with-the-actual-temperature-change","用实测温差和质量计算不变物态时的吸放热量","同一种物质不发生相变且比热容在温区内可视作定值时，吸收或放出热量的大小等于比热容、质量与温度变化量大小的乘积。降温用初温减末温表示放热的正值。",'calorie',.3,2000,18,15],
    ["suke9-upper-specific-heat-unit","读懂比热容数值中每千克和每摄氏度","比热容的定义和数据表把质量、温升与吸热量联系起来。",'calorie',1,4200,20,1],
    ["suke9-upper-temperature-difference","从初末温度算吸收或放出的热量","热量计算式把温度变化量同物质质量和比热容相乘。",'calorie',2,4200,20,5],
    ["specific-heat-comparison","在等质量吸热时比较温升","质量、吸收能量相同时，比热容大的物质温度变化较小。比较时应尽量减少不同散热的干扰。",'heatPair','甲为水。',4200,2100],
    ["infer-heat-capacity-from-matched-heating-and-temperature-time-curves","对齐加热功率与样品质量，再读温度—时间图比较比热容","当质量、实得加热功率及散热条件可比时，比热容较大的样品达到同一温升需更久，温度随时间上升较缓。应观察可比的温区，容器和传感器的影响也要控制。",'heatPair','以相同加热时长作图。',4200,2100],
    ["separate-heat-buffer-material-comparison-from-local-weather-claims","用同热量对照解释水的热缓冲作用","图13.1-4用海边和沙漠的昼夜温差比较不同材料吸放热后的变化。",'heatPair','比较放热。',4200,2100,-1],
    ["normalize-heating-time-by-temperature-rise-before-inferring-specific-heat","比较不同升温终点时先按实际温升归一","练习与应用比较两种液体达到不同沸点前的吸热。",'heatPair','比较等时升温。',3000,1800],
    ["suke9-upper-heating-record","从同一时间的升温记录比较吸热能力","水与沙的温度记录用于比较质量和吸收热量相同时的温升。",'heatPair','以 18℃ 为起点。',1800,3000,1,18000],
    ["suke9-upper-cooling-medium","比较冷却液带走热量的能力","练习用循环冷却说明水的比热容较大在生活中的价值。",'heatPair','比较两种冷却液。',3600,1800],
    ["suke9-upper-heat-evidence","检查两份样品吸热相同的证据","复习页回看水与沙吸热升温的比较，讨论怎样保证提供相等的热量。",'heatPair','改变乙吸热量。',2000,2000,1,300,500],
    ["trace-work-and-heat-across-the-same-system-boundary","沿同一系统边界分辨做功与热传递改变内能","内能可通过做功或热传递改变。短时近似隔热的压缩中，外界对气体做功可增大其内能；气体膨胀推动部件时可将一部分内能转为机械输出。由温差跨界转移的能量计作热量。",'firstLaw',0,200],
    ["add-opposite-work-transfers-for-one-thermal-system","按同一气体系统合计方向相反的两段功","图13.3-5并列外界向气体做功与气体向外做功。",'firstLaw',0,100],
    ["suke9-upper-heat-quantity","用热量描述传递过程中的能量","海水与沙子的温度差引出热量含义和物质吸热特点。",'firstLaw',300,0],
    ["suke9-upper-friction-warming","用摩擦中的做功解释内能增加","滑梯等情境让人们思考机械运动和内能变化之间的联系。",'firstLaw',0,60],
    ["calculate-released-fuel-energy-from-quantity-and-calorific-value","用燃料质量或体积与对应热值计算完全燃烧放热","热值给出单位质量或规定条件下单位体积的燃料完全燃烧时释放的能量。按题意选择质量或体积，先统一单位，再乘相应热值。完全燃烧放热包括没有被目标装置获得的部分。",'fuel',.016,25,0],
    ["suke9-upper-energy-per-mass","从相同质量的放热资料认识热值","本页讨论相等质量不同物质放热量的比较，建立热值概念。",'fuel',.04,30,0],
    ["suke9-upper-table-units","核查热值表的表头与数值单位","本页分类列出多种物质的热值，数值按不同计量基准给出。",'fuel',.024,36,1]
  ],{thermometer,immersion,temperature,exchange,calorie,heatPair,firstLaw,fuel});
  const lamp=(x,y,on,r=14)=>place(x,y,(on?repeat(8,i=>place(0,0,line(0,-r-3,0,-r-7,ochre,2),1,i*45)):'')+dot(0,0,r,on?gold:paper,ink,2)+line(-r*.7,-r*.7,r*.7,r*.7,ink,2)+line(-r*.7,r*.7,r*.7,-r*.7,ink,2));
  const wire=(x,y,u,v,on=true)=>line(x,y,u,v,on?teal:slate,3);
  const switchAt=(x,y,k,i)=>tap(i,1-k,place(x,y,rect(-25,-21,50,35,'transparent',3)+dot(-18,0,4,ink)+dot(18,0,4,ink)+line(-18,0,18,k?0:-15,k?teal:rose,3)));
  const supply=(x,y,U)=>place(x,y,rect(-11,-21,23,43,snow,0)+line(-6,-18,-6,18,ink,3)+line(6,-10,6,10,ink,4)+words(-23,-6,'+',15)+words(20,-6,'−',15)+words(0,32,U+' V',68));
  const sw=(name,k)=>C(name,['断开','闭合'],k);
  const network=(p,s=1,a=1,b=1)=>['理想低压模型。点击三个开关，逐项核对两灯状态。再改接法，检查一次同时亮灭能否确定连接方式。',[C('连接',['串联','并联'],p),sw('总开关',s),sw('甲开关',a),sw('乙开关',b)],([k,S,A,B])=>{
    const i=S&&A&&(k||B),j=S&&B&&(k||A),e=i||j;
    return [board()+wire(29,39,77,39,e)+switchAt(95,39,S,1)+wire(113,39,333,39,e)+supply(211,39,3)+wire(29,39,29,k?166:121,e)+wire(333,39,333,k?166:121,e)+
      repeat(2,m=>{const x=k?29:29+152*m,y=k?103+63*m:121,on=m?j:i;
        return wire(x,y,x+32,y,on)+switchAt(x+50,y,m?B:A,m+2)+wire(x+68,y,k?333:x+152,y,on)+lamp(x+(k?176:110),y,on)+words(k?279:x+108,y+5+(k?0:40),m?'乙':'甲');
      }),'甲灯'+(i?'亮':'灭')+'，乙灯'+(j?'亮':'灭')+'。'+(k?'两路独立，但受同一总开关控制。':'只有一条电流通路，任何一处断开都会同时熄灭。')];
  }];
  const loop=(q,k=0)=>['点击触点，观察是否存在完整回路。切换器件轮廓显示，核对抽象时需要保留的连接关系。',[sw('触点',k),C('视图',['器件轮廓','电路图'],q%2)],([z,m])=>[
    board()+(m?'':rect(21,14,318,147,ice,33,slate,3))+wire(47,126,47,47,z)+wire(47,47,315,47,z)+wire(315,47,315,126,z)+wire(315,126,152,126,z)+wire(116,126,47,126,z)+
      supply(180,47,3)+switchAt(134,126,z,0)+(q===5?dot(236,126,21,z?gold:paper,ink,2)+words(236,132,'M',27):lamp(236,126,z,19))+
      tag(180,181,z?'形成通路':'断路',174,z?mint:peach),'触点'+(z?'闭合，电源可向负载供能。':'分开，回路中没有持续电流。')+(m?'电路图保留导电连接。':'外壳不属于这条通路。')]];
  const parts=(a,b,U,p=0)=>['两个理想定值电阻。调整两段阻值或端电压，切换连接方式并比较三处电流与两段电压。',[R('甲',1,40,a,'Ω'),R('乙',1,40,b,'Ω'),R('电源',.2,6,U,'V',.1),C('连接',['串联','并联'],p)],([a,b,V,k])=>{
    const r=k?a*b/(a+b):a+b,i=V/r,F=j=>k?V/(j?b:a):i;
    return [head('等效 '+round(r)+' Ω · 干路 '+round(i)+' A')+repeat(2,j=>{
      const x=k?38:22+158*j,y=k?77+j*58:102;
      return wire(x,y,x+(k?284:158),y)+rect(x+(k?83:25),y-15,109,30,paper,3,ink,2)+words(x+(k?137:79),y+5,(j?'乙 ':'甲 ')+(j?b:a)+' Ω')+
        words(k?79:x+79,k?y+5:y-31,round(F(j))+' A',k?76:134)+words(k?279:x+79,k?y+5:y+40,round(F(j)*(j?b:a))+' V',k?80:134);
    })+(k?wire(38,77,38,135)+wire(322,77,322,135):'')+choose(['串联','并联'],k,3),
      k?'并联等压 '+V+' V，干路电流 '+round(V/a)+' + '+round(V/b)+' ≈ '+round(i)+' A。':'串联电流相同，均约 '+round(i*1000)+' mA。两段分压之和 '+V+' V。'];
  }];
  const junction=(a,b,u=0)=>['改变两条支路读数与总表偏移，检验两支路之和与干路的偏差是否在 ±0.01 A 内。',[R('甲',.05,.5,a,'A',.01),R('乙',.05,.5,b,'A',.01),R('总表偏移',-.04,.04,u,'A',.01)],([a,b,d])=>[
    head('分流点 · 电流收支')+vector(24,103,120,0,slate,10*(a+b))+vector(144,103,128,-44,blue,10*a)+vector(144,103,128,44,teal,10*b)+pin(144,103)+
      words(79,85,round(a+b+d)+' A')+words(309,59,a+' A',74)+words(309,148,b+' A',74)+track(2,d+.04,.08),
      '支路和 '+round(a+b)+' A，干路显示 '+round(a+b+d)+' A。按本例允许误差，'+(abs(d)<=.010001?'差值合格。':'差值超限。')]];
  const potentialProbe=q=>['选取电压表两端。电压读数 = 红端电势 − 黑端电势。连接线电阻忽略。',[C('红端',['A','B','C','D']),C('黑端',['A','B','C','D'],q===0?1:q===1?3:1),R('电源',1,6,q===0?6:q===1?2:3,'V')],([a,b,V])=>{
    const potentials=[V,q===0?V*2/3:V,0,0],r=potentials[a]-potentials[b],x=j=>38+j*95;
    return [board()+line(38,109,323,109,teal,3)+repeat(2,i=>(i||q===0)?rect(62+i*95,97,48,24,snow,2,ink,2):'')+
      repeat(4,i=>pin(x(i),109,slate)+words(x(i),138,'ABCD'[i]))+line(x(a),109,141,44,rose,3)+line(x(b),109,219,44,ink,2)+tag(180,37,round(r)+' V',122,ice)+
      choose(['A','B','C','D'],a,0),'红端 '+round(potentials[a])+' V，黑端 '+round(potentials[b])+' V，读数 '+round(r)+' V。'+(q===0?'两段阻值比为 1∶2。':'A、B 等势，C、D 等势。')];
  }];
  const loads=(values,n=0)=>['恒压独立支路。逐路切换，检查干路合计与给定上限。仅为纸面读数模型。',[...values.map((_,i)=>sw(label(i),i!==n-1?1:0)),R('公共上限',.1,1.5,.8,'A',.05)],(v)=>{
    const s=round(sum(values.map((a,j)=>v[j]*a))),m=v.at(-1);
    return [head('干路 '+s+' A · '+(s>m?'超过设定上限':'未超设定上限'))+wire(41,48,41,178)+wire(324,48,324,178)+repeat(values.length,j=>{
      const y=56+119*j/(values.length-1);return wire(41,y,78,y,v[j])+switchAt(96,y,v[j],j)+wire(114,y,324,y,v[j])+lamp(181,y,v[j],11)+tag(260,y,values[j]+' A',76);
    }),'合计 '+s+' A，限值 '+m+' A。'+(s>m?'多支路正常工作也能造成过载。':'支路电流相加得到干路读数。')];
  }];
  register([
    ["predict-lamp-states-from-a-common-switch-and-branch-switches","从公共段与支路段位置预测多个开关的灯态","总开关在分流之前或汇合之后的必经公共段时，可同时控制各支路。支路开关只控制走过它的路径。判断灯态要逐条验证从电源到灯再返回的完整路线。",'network',1,0],
    ["review-a-household-model-design-with-independent-control-and-fault-isolation","用低压分支模型检验独立控制、公共关闭与故障隔离","家庭电路的课堂设计可在低压模型中模拟。先明确独立开关、总开关及保护的功能，再画节点图，构造正常、单路断开和公共断开三类测试记录，观察任务是否满足。",'network',1],
    ["identify-series-and-parallel-by-shared-endpoints-after-redrawing","改变图形布局后按端点判断串联和并联","第50页图15.3-1和图15.3-2分别把两灯的串联、并联与其符号图配对，并区分干路和支路。",'network',1],
    ["distinguish-simultaneous-switching-from-connection-topology","区分同时亮灭的现象和串并联结构证据","第52页练习第1题追问路灯同时亮灭是否足以判断串并联，图15.3-7给出总开关控制两条并联支路的图。",'network',0],
    ["evaluate-an-electricity-plan-against-two-stated-needs","把模型方案同时对照独立控制和集中关闭两项要求","展示交流要求说明方案能否满足需求。可把需求拆成可观察的状态，再核对模型记录有没有遗漏。",'network',1,0,0,1],
    ["suke9-upper-branch-count","数电流路径区分串联与并联","两灯发光的任务引出电路连接的两种基本方式。",'network',0],
    ["suke9-upper-separate-control","根据灯的独立工作情况核对支路","串并联对照图讨论一个用电器停止工作后另一个能否继续工作。",'network',1,1,0,1],
    ["suke9-upper-classroom-lights","从教室分组照明判断支路和开关范围","教室灯的连接练习要求联系实际使用需求解释电路安排。",'network',1,1,1,0],
    ["suke9-upper-box-inference","根据灯的响应排除不符合的连接猜想","章末用盒内电路的外部表现提出怎样区分两灯连接的任务。",'network',0,0],
    ["suke9-lower-branch","用家庭用电示意图辨认支路的独立性","家庭电路示意图把照明和其他用电器放在不同支路。",'network',1,1,0,1],
    ["trace-an-open-path-and-an-unwanted-bypass-in-a-low-voltage-circuit","沿电源两端逐段区分断路和旁路短接","闭合回路连接电源两端且路径连续。开关断开可中止其路径。若理想导线跨接用电器两个端点，电流可经低阻路径绕过它。在桌面练习使用限流低压或仿真，不将电源两端直接短接。",'loop',1],
    ["preserve-terminal-connections-when-abstracting-a-circuit-picture","把实物图转为电路符号时保留端点连接","第47页图15.2-6将常见元件和符号配对，图15.2-7把同一开关、电池和灯泡的实物图转成电路图。",'loop',0,1],
    ["trace-the-conducting-path-in-a-cutaway-diagram","从剖面图中区分导电通路和外壳轮廓","第49页图15.2-11标出手电筒的按键、灯、电池和塑料壳，练习要求沿剖面寻找按下开关后的通路。",'loop',2,1],
    ["interpret-a-two-state-contact-in-an-indicator-circuit","按触点两种状态读取指示灯的输出","练习用自动指示示意图表示状态变化。把图中的接触和分离分别当作开关闭合与断开，再追踪指示灯路径。",'loop',3],
    ["suke9-upper-supply-load","区分电源和使用电能的器件","用电器图片与电池等电源举例分别说明电能供应与使用。",'loop',5,1],
    ["suke9-upper-control-path","沿电路图检查灯泡有无完整通路","灯泡和开关的例子介绍通路、断路及电路图的表示方法。",'loop',4],
    ["suke9-upper-diagram-shape","从实物图提取元件之间的连接关系","实物电路、元件符号和对应电路图展示同一连接的不同表示。",'loop',6,1],
    ["suke9-upper-torch-function","在手电筒示意中识别电路功能部件","手电筒结构图包含电池、开关、灯泡及帮助照明的其他部件。",'loop',8],
    ["suke9-lower-diagram","从电路示意图中辨认通路状态","结构图和局部放大图呈现同一部位，读图要关注连接状态。",'loop',7],
    ["circuit-series-current","判断串联回路各处电流","串联电路只有一条完整通路。在稳定状态下，同一串联支路上各处的电流相等。",'parts',8,4,3],
    ["circuit-parallel-voltage","按共同节点判断并联支路电压","两支路接在同一对节点时，两端电压相等。电流可根据不同支路的负载而不同。",'parts',12,24,6,1],
    ["series-resistance-equivalent","根据串联结构求等效电阻","串联支路各电阻电流相同，总电压等于各段电压和。因此理想电阻的串联等效阻值是各阻值相加。",'parts',4,9,4],
    ["sum-series-voltage-drops-along-a-specified-path","沿同一回路累加串联各段电压并定位漏量","在常见直流串联路径中，同一状态下各段电压降累加等于所覆盖路径的总电压。需统一测点极性、开关状态和端点，避免并用不同电路布置的数据。",'parts',23,35,5.8],
    ["compare-series-current-positions-within-each-device-set","按器件配置逐行核对串联各处电流是否相等","第61页表格按小灯泡规格分行，列A、B、C三点电流。正文要求换另一组不同规格灯泡后重复记录。",'parts',6,9,3],
    ["distinguish-series-voltage-addition-from-equal-sharing","用不等分的反例检验串联电压结论","探究先测各灯和串联整体的电压。各段之和等于总电压，并不要求各灯分得相同电压。",'parts',6,12,6],
    ["suke9-upper-series-record","在同一行核对串联电路的三处电流","串联探究表分别列出各点电流、各灯电压与总电压。",'parts',10,15,6],
    ["suke9-upper-series-voltage","检验串联电压之和与平均分配的区别","课文总结串联电流和电压规律，接着提出并联电路的研究问题。",'parts',9,21,6],
    ["suke9-upper-series-parallel-grid","用电路类型选取正确的求和关系","章末知识图将串联和并联的电压、电流特征分别列出。",'parts',8,12,3,1],
    ["suke9-upper-series-divider","用电压差求串联元件的分压","本页借用电器电压与电源电压不同的例子讨论串联分压。",'parts',4,8,6],
    ["suke9-upper-slider-current","用总电阻变化预测串联电流","练习用电源电压不变时的滑片移动来讨论电表示数变化。",'parts',10,10,4],
    ["suke9-upper-parallel-current-ratio","用相同电压比较两支路电流","本页练习给出两电阻的连接图，要求从已知读数追查另一支路。",'parts',10,20,6,1],
    ["balance-branch-currents-at-splitting-and-merging-junctions","用分流点的电流收支求总电流和未知支路电流","稳态分流点不会持续积累电荷，流入电流等于流出电流之和。在普通并联模型中，总电流等于各支路电流和，进入与流出公共段的大小相同。对照实验要确认各示数来自同一开关和电源状态。",'junction',.14,.22],
    ["recover-a-switched-parallel-branch-from-the-change-in-total-current","由接通前后的干路电流差还原新支路电流","理想恒压电源下，接入另一条并联支路不改变原定值支路的电流。两次干路读数之差等于新增支路电流。若电源端电压同时变化，应先重算原支路电流。",'junction',.3,.2],
    ["judge-parallel-current-balance-within-stated-measurement-tolerance","用同组支路与干路读数的差值核对允许误差","第63页表格并列两组不同规格时的三处电流，第一组给出0.14、0.20和0.34 A。练习要求用两组数据检验所推的关系是否一致。",'junction',.24,.31,.01],
    ["suke9-upper-parallel-account","合用分流与等压规则核对并联数据","两表读数练习要求根据各表所处位置计算不同灯泡的电流或电压。",'junction',.3,.45],
    ["recheck-voltmeter-polarity-when-moving-between-adjacent-series-voltage-drops","测量相邻串联元件时核对公共点在表笔的哪一侧","练习第 1 题给出两灯串联和第一次测量的接线。要把一个端点移到另一侧灯的外端，需要识别共享端点在两个读数中处于不同极性。",'potentialProbe',0],
    ["merge-zero-drop-test-points-before-comparing-voltage-measurement-pairs","用同电势点替换表笔端点，核对读数是否相同","练习第 7 题给出闭合线路上五对测试点的电压读数。多对测试点之间为零，原题要求判断跨接其他点对的读数及哪些点对也能测到灯的电压。",'potentialProbe',1],
    ["interpret-a-whole-object-and-two-point-voltage-comparison","用两个位置的电势差解释电压记录","生活用电示意图提示比较两个位置。用纸面等势图判断电压大小时，必须同时说明哪两个位置和共同参考点。",'potentialProbe',2],
    ["suke9-upper-branch-test-cases","用多种输入核对独立指示灯的表现","本页提出三处呼叫和指示系统的模型任务，要求按功能检验。",'loads',[.1,.1,.1],2],
    ["suke9-lower-parallel-count","按支路数量核对干路电流变化","多灯模型演示中比较工作支路数与总电流的关系。",'loads',[.3,.3,.3,.3]],
    ["budget-the-simultaneous-load-in-a-rated-low-voltage-supply-model","用同时工作的载荷总量核对供电额定上限","在简化定电压模型中，各支路电流相加。供电保护和器件有允许负载上限，只看每个独立器件是否合格不足以判断同时使用。实际装置还需考虑启动、持续负载与设计规范；课堂在低压模型或仿真核查。",'loads',[.22,.18,.25]],
    ["suke9-lower-aggregate","解释为什么多台用电器要合计负荷","电路负荷资料把单件设备与同时使用的总功率分开。",'loads',[.2,.2,.2]],
    ["distinguish-overload-short-circuit-and-leakage-protection-in-a-diagram","从低压示意图区分过载、短路与漏电保护","过载是正常负载路径总电流超过允许值，短路常由非预期低阻路径引发大电流，漏电可让部分电流离开设计回路。某些保护同时覆盖多类异常，单凭跳闸不足以判断具体原因。",'loads',[.3,.4,.25]]
  ],{network,loop,parts,junction,potentialProbe,loads});
  const ohm=(U,r,b=20,q=0)=>['理想定值电阻，温度不变。调节电压、阻值，观察同坐标的两条伏安曲线，切到固定电压下的电阻关系。'+(q?'本例甲限值 0.12 A。':''),[R('端电压',0,6,U,'V',.1),R('甲电阻',5,50,r,'Ω'),R('乙电阻',5,50,b,'Ω'),C('横轴',['电压','电阻'])],([u,a,b,k])=>{
    const max=k?1.2:6/Math.min(a,b),x=r=>29+302*(r-5)/45,y=I=>143-I*96/max;
    return [head('I / A · '+(k?'横轴 R / Ω':'横轴 U / V'))+frame(29,47,302,96,10,4)+
      (k?path(ids(46).map(i=>(i?'L':'M')+x(i+5)+' '+y(u/(i+5))).join(''),'none',teal,2):
        line(29,143,331,y(6/b),teal,3)+line(29,143,331,y(6/a),rose,2))+
      repeat(2,i=>{const r=i?b:a;return pin(k?x(r):29+302*u/6,y(u/r),i?teal:rose)+words(i?266:90,162,(i?'乙 ':'甲 ')+round(u/r)+' A',155,i?teal:rose)})+
      track(k,k?a-5:u,k?45:6,29,184,302),'甲 '+round(u/a)+' A，乙 '+round(u/b)+' A。'+(q?u/a>.12?'甲超出 0.12 A。':'甲未超出限值。':u?'甲的 U/I = '+a+' Ω。':'电压为零，不能用这组零读数作除法。')];
  }];
  const slider=q=>['滑动触点，改变均匀电阻条的有效长度。全长 20 cm，'+(q===1?'每厘米 2 Ω。':'最大 20 Ω，示例允许电流 1 A。')+'与 10 Ω 负载串联。',[R('滑片',0,20,q===1?7:q===2?12:q===4?0:8,'cm'),C('固定端',['左','右']),R('电源',1,6,q===4?3.8:3,'V',.1)],([n,k,U])=>{
    const L=k?20-n:n,r=L*(q===1?2:1),x=36+n*14.4,I=U/(10+r);
    return [head('计入长度 '+L+' cm · '+r+' Ω')+rect(36,87,288,27,fog,3)+rect(k?x:36,87,14.4*L,27,teal,3)+repeat(21,i=>line(36+i*14.4,87,36+i*14.4,114,paper,1))+
      vector(x,45,0,42)+pin(k?324:36,101)+ruler(36,122,288,20,1,'',0,5)+track(0,n,20,36,178,288),
      '回路约 '+round(I)+' A，负载端电压约 '+round(10*I)+' V。'+(q===4?I*10>2.5?'已超过 2.5 V 标称值。':'未超过 2.5 V。':'滑片远离固定端时计入电阻增大。')];
  }];
  const metal=q=>['同温下均匀导线，材料甲的电阻率作基准。改变长度、截面积与材料，比较相对电阻。',[R('长度',1,10,q?5:8,'格'),R('截面积',1,4,q===2?3:1,'格²'),C('材料',['甲','乙（两倍电阻率）'])],([n,a,k])=>[
    head('基准 · 甲材长 5 格，截面积 1')+repeat(2,i=>{const w=i?n:5,h=i?Math.sqrt(a):1,y=i?132:66;return rect(35,y-9*h,w*27,18*h,i&&k?slate:clay,0)+oval(35+w*27,y,7*h,9*h,i&&k?fog:sand,ink)})+track(0,n-1,9),
    '新导线电阻是基准的 '+round(n*(1+k)/a/5)+' 倍。'+((n!==5)+(a!==1)+k>1?'发生变化的条件不止一个。':'适合检查单变量条件。')]];
  const directReading=(u,i,q=0)=>['在同一时刻配对电压和电流，算出这一状态的功率与静态电阻。改变读数，核对表头是否一致。',[R('电压',0,6,u,'V',.1),R('电流',0,1,i,'A',.01)],([v,a])=>[
    board()+repeat(2,j=>{const x=j?266:94,n=j?a:v/6;return path('M'+(x-74)+' 109a74 74 0 0 1 148 0','none',fog,12)+repeat(11,i=>place(x,109,line(-68,0,-78,0,slate,1.5),1,18*i))+vector(x,109,-63*cos(n*180),-63*sin(n*180),j?blue:rose)+pin(x,109,ink)+tag(x,143,(j?a+' A':v+' V'),123)})+
      track(1,a,1),'P = UI = '+round(v*a)+' W。'+(a?'静态电阻 '+round(v/a)+' Ω。':'电流为零，不能计算 U/I。')+(q?'此处不能据单组读数断定电阻恒定。':'')]];
  const electricHeat=(i,r,t)=>['假设电阻、电流恒定。改变通电时长或电流，观察累计热量和时间的关系。图中仅展示热量。',[R('电流',0,2,i,'A',.1),R('电阻',1,12,r,'Ω'),R('时长',1,20,t,'s')],([a,b,n])=>[
    head('热功率 '+round(a*a*b)+' W')+frame(29,47,302,99,10,5)+line(29,146,29+n*15.1,146-99*n*a*a*b/960,clay,4)+pin(29+n*15.1,146-99*n*a*a*b/960)+track(0,a,2),
    'Q = I²Rt = '+round(a*a*b*n)+' J。电流加倍时，若其余条件不变，发热量增至四倍。']];
  const heater=q=>['两个纯电阻，通电 1 s。切换串联和并联，比较同电流和同电压下产生的热量。',[R('甲电阻',1,24,12,'Ω'),C('连接',['串联','并联'],q)],([a,k])=>{
    const heat=[a,6].map(r=>k?36/r:36*r/(a+6)**2),mx=Math.max(...heat);
    return [head('电源 6 V · 乙 6 Ω')+repeat(2,i=>rect(36,53+i*57,288*heat[i]/mx,22,i?teal:orange,3)+words(180,95+57*i,label(i)+' '+round(heat[i])+' J'))+choose(['串联','并联'],k,1),
      (k?'两端电压相同，用 U²t/R。':'通过电流相同，用 I²Rt。')+'甲产生的热量是乙的 '+round(heat[0]/heat[1])+' 倍。'];
  }];
  register([
    ["ohm-test-fixed-resistor","用欧姆定律联系电压电流和电阻","对满足欧姆定律的电阻，电流等于电压除以电阻。讨论比例前要确定哪个量保持不变。",'ohm',6,12],
    ["build-two-fair-experiments-to-separate-voltage-and-resistance-from-current","分别固定电阻或其端电压，检验电流的两种关系","研究同一导体一定温度下的 I–U 关系，需要保持其阻值基本不变。研究 I 随 R 的关系时要使不同受测电阻两端的实际电压相同，不能只依靠可调电源的刻度标签。",'ohm',3,10],
    ["use-an-origin-line-and-axis-units-to-interpret-an-iu-plot","用坐标轴、过原点与斜率判断伏安图的定阻条件","若导体的电阻在测试范围内不变，且测量准确，I 与 U 成正比。以 I 为纵轴时斜率是 1/R，以 U 为纵轴时斜率是 R。斜率必须按轴和单位解释；单个比值只能说明某个工作点。",'ohm',3,6,12],
    ["bound-a-safe-current-by-comparing-candidate-simple-circuit-resistances","从允许电流反推限流电阻的选择条件","给定所分析电阻的端电压近似恒定时，电阻越大，电流越小。若电流不得超过某值，可按最大实际端电压和限值求出电阻下限，再从候选阻值选满足项。真实元件还要按额定功耗等条件选用。",'ohm',4.8,40,50,1],
    ["recover-each-controlled-voltage-from-clusters-of-paired-current-resistance-products","逐列配对电流和电阻，反推各组实验的控制电压","复习第 3 题给出两位学生各五次记录，电阻列相同而电流列不同。按列配对相乘，可看出组内电压大致稳定、两组控制电压不同。",'ohm',2,8,10],
    ["distinguish-linear-current-voltage-from-reciprocal-current-resistance","用比值与乘积区分两类电流关系图","练习并列直线和曲线。电阻固定时查电流与电压的比值，电压固定时查电流与电阻的乘积。",'ohm',2,10,20],
    ["suke9-upper-opposition","在相同电压下比较导体对电流的阻碍","初识电阻的活动说明电压和导体都会影响电流大小。",'ohm',4,15,8],
    ["suke9-upper-current-conditions","从电压电流电阻三列中找控制量","探究电流关系的页面要求分步研究电压和电阻的影响。",'ohm',2,5,10],
    ["suke9-upper-graph-current","从电流电压图检查是否成正比","本页让学生把记录画成电流与电压关系图，讨论图线特征。",'ohm',2,10,15],
    ["suke9-upper-ohm-relation","在同一段导体上对应电压电流和电阻","教材用欧姆定律概括导体中的电流与电压、电阻之间的联系。",'ohm',3,15],
    ["suke9-upper-table-ohms","用不同组的电压电流比复核定值电阻","练习给出多组电压表示数和电流表示数，要求据此估计阻值。",'ohm',1.2,6,6],
    ["suke9-upper-control-review","分清改变的电阻与保持不变的电压","本章知识图将影响电阻的因素和研究电流关系的控制变量法联系起来。",'ohm',2,5,10],
    ["compare-conductor-resistance-by-isolating-length-area-and-material","分别控制材料、长度和横截面积，比较导体电阻","导体电阻与材料、长度、横截面积和温度有关。对同材料同温度的均匀导线，长度越大、截面积越小通常电阻越大。探究某因素时需固定其他量，并把接触电阻和测量误差纳入判断。",'metal',0],
    ["suke9-upper-wire-control","从材料长度和横截面积表挑选对照组","探究表列出多根金属丝的材料、长度和横截面积用于条件比较。",'metal',1],
    ["suke9-upper-cross-section","用粗细和长度解释导线电阻差异","本页归纳导体电阻与材料、长度及横截面积的关系。",'metal',2],
    ["suke9-upper-variable-path","用均匀材料的有效长度解释电流变化","本页利用接入材料长度的变化讨论连续调节电阻的可能。",'slider',1],
    ["suke9-upper-slider-distance","把滑片位置换算为有效电阻丝长度","滑动变阻器结构图标出滑片和电阻丝之间的位置关系。",'slider',2],
    ["infer-rheostat-change-from-the-connected-fixed-end-and-slider","根据固定端与滑片之间的有效线长判断调阻方向","常见演示用滑动变阻器用滑片端与某一个固定端接入，电流通过它们之间的电阻丝，有效线长增大时接入电阻增大。同一移动方向换接另一端后，长度变化方向可能改变。",'slider',0],
    ["design-and-evaluate-a-low-voltage-dimming-circuit-with-rated-limits","在低压调光模型中用有效量程和实测亮度检验方案","调光教具可通过改变串联元件使灯的实际电流和两端电压变化。设计先核对额定范围，低压限流接入后从较大的串联阻值开始，记录对应的设置和亮度。比较亮度要保持观察位置与环境一致。",'slider',4],
    ["distinguish-an-adjustment-range-from-rated-current","按单位区分变阻器的调节上限和电流标记","变阻器资料同时标出最大阻值和允许电流。两项分别约束可调范围和电流，均不等于某时刻的实际读数。",'slider',3],
    ["suke9-upper-fixed-end","对照两张变阻器简图判断电阻变化方向","图示活动讨论接入不同固定端时滑片移动与电阻变化的关系。",'slider',5],
    ["suke9-upper-nameplate-quantities","按单位区分变阻器铭牌上的两个量","变阻器和电阻箱的图文要求读懂阻值与电流的标记。",'slider',6],
    ["measure-resistance-from-paired-meter-readings-and-check-repeatability","用同工况伏安读数求电阻，并分辨异常与变阻","伏安法测电阻要测同一时刻的端电压和流过元件的电流，用 U/I 得到该工作点电阻。测定值电阻时可用多个稳定读数核对并估计结果。灯丝等温升明显元件一般不能直接把不同温度的比值平均为恒定电阻。",'directReading',2.7,.15,1],
    ["suke9-upper-controlled-variable","从调光问题辨认电流变化的可能原因","第十四章用灯光和转速等常见调节情境引出电路中的规律。",'directReading',2.4,.25],
    ["suke9-upper-lamp-resistance","对比灯丝两种发光状态下的电阻","章末任务比较灯泡较暗与正常发光时测得的电阻，要求解释差异。",'directReading',3,.3,1],
    ["compare-rated-and-actual-power-using-the-device-terminal-values","用实际端电压与实际电流分清额定和实际电功率","额定功率对应器件处于规定供电条件时的工作值。实际电功率可由同一工作的端电压乘电流求得。对固定电阻，I 也随 U 改变，因此 U 加倍时 P 可成四倍；实际器件仍应在允许范围内。",'directReading',3.2,.25],
    ["reconcile-a-power-display-and-a-paired-voltage-current-record","把功率表显示与同一时刻的电压电流配对复核","电功率测量有直接读数和间接计算两种表示。在直流纸面模型中，两份记录必须属于同一元件同一时刻。",'directReading',4,.2],
    ["distinguish-voltage-labels-from-consumption-evidence","区分供电图上的电压标记和用电量记录","图片与习题中有不同用途的电压标注。电压的大小不是耗电量，估算用电还要查看功率和持续时间等信息。",'directReading',3,0],
    ["suke9-lower-pair-ui","把同一状态的电压和电流相乘","灯泡亮度记录表同列电压、电流和功率，计算应沿同一行取值。",'directReading',2,.3],
    ["compare-resistive-heating-with-current-squared-and-a-controlled-duration","用 I²Rt 及相同观察条件比较电热","导体阻值与电流可视作常量时，电流造成的热量为 I²Rt。导体温升还与散热和热容量有关。串联易保证同电流，理想并联给相同电压，两种条件对“电阻较大是否更热”的结论可能不同。",'electricHeat',.5,8,12],
    ["suke9-lower-square","用焦耳定律分辨一次与平方关系","焦耳定律中的电流取平方，电阻和通电时间各取一次。",'electricHeat',2,3,4],
    ["separate-fixed-current-and-fixed-voltage-heating-comparisons","比较发热量前先判定相同的是电流还是电压","同时间内，纯电阻在相同电流下发热量随电阻增大，在相同电压下发热量却随电阻增大而减小。",'heater',0],
    ["distinguish-electric-work-from-resistive-heating-in-a-motor","区分电动机消耗的电能和线圈发热量","焦耳定律与电功的比较说明，电能可以转成多种形式。电动机工作时，电流热效应只对应其中一部分。",'flow','电动机','电能','机械功','其余',60,80],
    ["suke9-lower-heating","按电热所起作用给用电器分类","电流的热效应可用来供热，也会给设备运行带来额外热量。",'flow','电热利用','电能','有用热量','其余',80,90],
    ["suke9-lower-controls","用温升记录比较电热时需控制哪些量","温度计读数可反映吸热情况，跨组比较前要先查液体和质量。",'heatPair','示例中甲、乙液体质量相同。',4200,4200],
    ["distinguish-component-power-from-total-power-in-two-series-heating-modes","把换挡后一个电阻的功率和全回路功率分开","图 18-3 给出两挡加热模型。快速挡只接一个发热电阻，低功率挡将第二个电阻串入，原题特意把低挡单个电阻的功率与低挡总功率分开问。",'gear'],
    ["reduce-an-identifiable-parallel-block-and-series-element-in-mixed-circuits","先合并并联块，再求干路电阻的电流与电压","混联中若两支路跨同一对节点，先把它们视为一个并联等效块。若外部元件处于该块的唯一公共干路，则与整块串联。先解整段的总电流与各块分压，再回到并联块中的支路。",'compound'],
    ["locate-one-open-series-lamp-by-comparing-voltage-drops-in-a-low-voltage-model","串联两灯同时熄灭时用分段电压找出断点","图 16-5 给出两只小灯串联、闭合开关后两灯都不亮且电流表无示数的情形。原页限定故障在其中一只灯，并要求用电压表定位。",'fault'],
    ["identify-voltage-between-a-pair-of-nodes-without-assuming-current","用两个端点解释电压并区分开路电压与电流","电压描述两个端点之间的电势差，必须给出被比较的两点。电源可在开路时维持端电压，但无闭合路径时负载没有正常电流。跨同一根理想导线的两端电压近似为零。",'open'],
    ["suke9-upper-series-cells","由单节电压估计串联电池组的电压","电压表活动要求比较各节电池和整个串联电池组的电压。",'stack']
  ],{ohm,metal,slider,directReading,electricHeat,heater,flow,heatPair,
    gear:()=>['两档理想纯电阻负载。保留甲，选择是否串入乙，区分甲和全电路功率。',[C('挡位',['只接甲','串入乙'],1),R('电源',1,6,6,'V')],([k,u])=>{
      const p=u*u/(6*(1+k));
      return [head('全电路 '+round(p)+' W')+bar(24,70,312,1,1+k,teal,gold,39)+words(180,139,'甲 '+round(p/(k+1))+' W · 乙 '+round(k*p/(k+1))+' W')+choose(['甲 6 Ω','甲乙各 6 Ω'],k,0),'总阻值 '+6*(k+1)+' Ω，电流 '+round(u/(6*(k+1)))+' A，甲功率 '+round(p/(k+1))+' W。'];
    }],
    compound:()=>['两个并联电阻模块和干路电阻串联，先折算并联块，再读干路和支路。',[R('甲阻值',2,12,6,'Ω'),R('乙阻值',2,12,3,'Ω'),R('公共电阻',1,8,4,'Ω')],([a,b,r])=>{
      const m=a*b/(a+b),i=12/(r+m);
      return [head('12 V · 干路 '+round(i)+' A')+wire(18,97,147,97)+tag(84,97,r+' Ω',81)+wire(147,57,147,137)+wire(314,57,314,137)+repeat(2,j=>wire(147,57+80*j,314,57+80*j)+tag(231,57+80*j,(j?b:a)+' Ω',100,ice))+track(2,r-1,7),
        '并联等效 '+round(m)+' Ω，总电阻 '+round(m+r)+' Ω，干路电阻分压 '+round(i*r)+' V。'];
    }],
    fault:()=>['串联两盏相同的灯，切换理想断路位置，查看分段电压。',[C('故障',['正常','甲内部断路','乙内部断路'],1),R('电源',1,6,3,'V')],([k,U])=>[
      head(k?'回路中无电流':'回路导通')+wire(26,99,334,99,!k)+repeat(2,i=>lamp(92+176*i,99,!k,23)+(k===i+1?line(83+176*i,123,105+176*i,78,rose,5):'')+words(92+176*i,148,label(i)+' '+(k?k===i+1?U:0:U/2)+' V'))+choose(['正常','甲断路','乙断路'],k,0),
      k?'电源电压全部落在断开的那一段，另一段分压为零。':'同阻值时每段分得一半。']],
    open:()=>['理想电源两端电压保持不变。点击触点，对照负载电流与开路电压。',[sw('触点',0),R('端电压',1,6,3.1,'V',.1)],([k,u])=>[
      head('理想定值负载 10 Ω')+wire(40,66,320,66)+supply(180,66,u)+wire(40,66,40,139,k)+wire(320,66,320,139,k)+wire(40,139,100,139,k)+switchAt(118,139,k,0)+wire(136,139,320,139,k)+tag(225,139,round(k*u/10)+' A',88,ice)+track(1,u-1,5),
      '电源端电压 '+u+' V，负载电流 '+round(k*u/10)+' A。']],
    stack:()=>['同向串联的理想电池，忽略内阻。改变节数和单节电压，观察电势逐级叠加。',[R('节数',1,4,3,'节'),R('单节',1,1.5,1.5,'V',.1)],([n,v])=>[
      head('总电压 '+round(n*v)+' V')+wire(15,96,14+82*n,96)+repeat(n,i=>supply(55+82*i,96,v))+track(0,n-1,3),'总电压 = '+n+' × '+v+' V = '+round(n*v)+' V。']]
  });
  const consumption=(name,P,t,z=1,D=1)=>['核算'+name+'的能量。图中矩形横向代表时长，纵向代表功率，面积表示单次电能。',[R('功率',0,2*P,P,'W',P/10),R('每次时长',0,z===1?24:2*t,t,z===1?'h':z===60?'min':'s',z===1?.1:1),R('次数',1,14,D,'次')],([p,h,n])=>{
    const x=279*h/(z===1?24:2*t),y=48*p/P,E=p*h/z*n;
    return [head(name+' · '+n+' 次')+frame(41,46,279,98,8,4)+rect(41,144-y,x,y,sea,0)+pin(x+41,144-y)+words(180,161,'累计 '+round(E,4)+' Wh',275)+track(0,p,2*P,32,184,295),
      '耗电 '+round(E,6)+' Wh = '+round(E/1000,8)+' kWh = '+round(E*3600)+' J。'];
  }];
  const ledgerMeter=(a,d)=>['累计表只前进。拖动抄表结束位置，再改变初始底数，看同一个时间窗口的净用量。',[R('起始读数',a-1,a+1,a,'kWh',.05),R('本段变化',0,2*d,d,'kWh',d/10)],([b,n])=>[
    head('独立计量 · kWh')+repeat(2,i=>rect(25,48+i*57,310,43,navy,4)+words(71,74+i*57,i?'结束':'起始',66,ice)+words(227,76+i*57,(b+i*n).toFixed(3),180,gold,22))+track(1,n,d*2),
    '两次读数之差 '+round(n)+' kWh，折合 '+round(n*3600000)+' J。']];
  const pulses=(a,b)=>['按表常数换算。改变已数到的'+(a===800?'转数':'脉冲数')+'，观察每格代表的电能。',[R('累计计数',0,1600,b,'次',10),C('常数',['800 次/kWh','1600 次/kWh'],a===1600?1:0)],([n,k])=>[
    board()+wheel(99,88,62,n*3.6)+tag(257,60,n+' 次',141)+tag(257,116,round(n/(800+800*k),5)+' kWh',162)+track(0,n,1600),
    '每次代表 '+round(1000/(800+800*k),4)+' Wh，共 '+round(1000*n/(800+800*k),4)+' Wh。左图标记每 100 次绕行一周。']];
  const dualPower=(A,B,t,u,name)=>['对比'+name+'的两套记录。条长表示电能，功率给定，改变各自运行时数。',[R('甲时长',0,24,t,'h'),R('乙时长',0,24,u,'h')],([a,b])=>{
    const E=A*a,F=B*b;
    return [head(name+' · 电能对照')+repeat(2,i=>{const v=i?F:E;return rect(25,56+58*i,306*v/Math.max(E,F,1),23,i?teal:gold,3)+words(180,99+i*58,label(i)+' '+(i?B:A)+' W · '+v+' Wh')})+track(1,b,24),
      '甲、乙相差 '+abs(F-E)+' Wh。'+(E===F?'当前用电量相等。':E<F?'乙更多。':'甲更多。')];
  }];
  const bill=(amount,rate,name,u,v)=>['改变'+name+'用量与折算系数，核对计量单位和乘积。',[R('用量',0,2*amount,amount,u),R('每单位折合',0,1,rate,v,.01)],([a,r])=>[
    head(name+' · '+a+' '+u)+frame(32,49,293,99,5,5)+line(32,148,325,148-99*r,teal,3)+pin(32+293*a/(2*amount),148-99*r*a/(2*amount))+track(1,r,1),
    a+' '+u+' × '+r+' '+v+'/'+u+' = '+round(a*r)+' '+v+'。']];
  const storeCell=(u,n,P)=>['按给定电压和容量估算可用储能。假设电压稳定、无额外损失，且未超过允许功率。',[R('电压',1,6,u,'V',.1),R('容量',500,5000,n,'mAh',100),R('负载',1,10,P,'W')],([v,a,p])=>[
    head('可用能量 '+round(v*a/1000)+' Wh')+rect(47,63,253,66,paper,8,ink,3)+rect(300,81,13,30,slate,3)+rect(51,67,245*v*a/30000,58,leaf,4)+tag(174,96,a/1000+' Ah')+track(1,a-500,4500),
    '容量 '+a/1000+' Ah。供电时长约 '+round(v*a/1000/p)+' h，容量本身不能代表允许的最大功率。']];
  register([
    ["electric-energy-power-time","由电功率和使用时间求电能","电能等于电功率乘使用时间。用千瓦与小时计算时，得到千瓦时。",'consumption','用电器',800,2.5],
    ["convert-kilowatt-hours-to-joules-by-both-factors","同时换算功率与时间来核对千瓦时和焦耳","电能单位换算要同时处理千瓦与瓦、小时与秒。千瓦时是电能单位，千瓦是功率单位。",'consumption','千瓦时换算',1000,1],
    ["use-the-physics-index-to-locate-definitions-and-compare-units","借索引定位电学概念并回查单位","索引将电功、电功率、电压等词分别列出。相近术语要按各自页码回到正文，从定义与单位两方面比较。",'consumption','额定灯具',20,3],
    ["suke9-lower-work","按电能转化量说明电流做功","课文把电流做功和电能向其他形式的转化联系起来。",'consumption','模型灯',1.5,60,3600],
    ["suke9-lower-stages","分段累加不同工作挡位的电功","练习涉及高低两挡，功率和持续时间需按挡位配对。",'consumption','高挡运行',600,.5],
    ["suke9-lower-pace","从单位时间电功辨认电功率","电功率用来比较电流做功的快慢，时间不同需先求比值。",'consumption','玩具电机',8,20,3600],
    ["suke9-lower-unit","从瓦秒关系换算千瓦时与焦耳","练习要求解释电能单位换算，功率和时间要同时转换。",'consumption','瓦秒换算',1000,1],
    ["suke9-lower-pure-heat","区分纯电热器的输入功与发热量","电热器练习把额定功率、持续时间与产生热量联系起来。",'consumption','纯电热器',300,20,3600],
    ["suke9-lower-standby","把待机功率换成一周的用电量","节电报告要交代待机功率和每天计入的待机时长。",'consumption','待机',2,15,1,7],
    ["suke9-lower-map","在概念图中标出电功与电功率的关系","梳理图同时列出能量、电功和电功率，连接词说明数量关系。",'consumption','电能与用时',10,20,3600],
    ["suke9-lower-kettle","按加热和保温时段核对总耗电","电水壶铭牌分别给出两种功率，实际用电量还取决于各段时长。",'consumption','加热段',1200,6,60],
    ["suke9-lower-reduce","用家庭行动表估算可以减少的电能消耗","章末问题要求把日常减排行动与估计依据和具体成效联系起来。",'consumption','少开的照明',50,2,1,7],
    ["suke9-lower-electricity-index","从索引中区分电能与电功率的双语条目","中英文索引的同一字母分组里有多个词形相近的电学名词。",'consumption','功率与电能',60,1],
    ["read-electricity-meter-differences-over-the-same-load-window","用电能表累计差量核对用电窗口","电能表记录累计量。一个时间窗口的用电量等于末示数减初示数，常用 kWh。要把累计差归到单台装置，应控制其他用电或使用能单独计量的设备，记录统一的时段。",'ledgerMeter',12.35,.75],
    ["suke9-lower-meter-span","用电能表首末读数核对分段耗电量","例题按两次电能表示数求耗电量，观察时段由两次读表时间确定。",'ledgerMeter',381.6,43.6],
    ["meter-energy-conversion","从电能表差值换算焦耳数","同一电能表在没有回零时的两次累计示数之差，表示这段时间消耗的电能。1千瓦时等于3.6×10⁶焦耳。",'ledgerMeter',125,2.5],
    ["convert-electricity-meter-revolutions-with-its-revolutions-per-kilowatt-hour-constant","按电能表的每千瓦时转数把转盘读数换成电能","若每消耗1千瓦时转动C转，记录N转对应N/C千瓦时。两块表的常数不同时，同样多的转数不一定代表同样多的电能。",'pulses',800,200],
    ["suke9-lower-meter","从电能表常数读出脉冲代表的电能","电能表图把累计示数和每千瓦时对应的脉冲次数分别标注。",'pulses',1600,400],
    ["estimate-negligible-and-material-energy-savings-from-duty-cycle-records","用实际用时和待机占比排序不同节电措施","用电评估应把工作、待机和关闭时段逐段列出，分别以功率乘时间再相加。比较节电建议时要约束使用量或服务量相同，利用实际测量与基准周期核查，避免仅按最高瓦数排序。",'dualPower',80,5,1,20,'运行与待机'],
    ["suke9-lower-estimate","按家电功率估计同时间用电差异","常用家电额定功率图可以用于估计等时运行时的能耗比。",'dualPower',50,800,1,1,'相同时长'],
    ["suke9-lower-lighting","按相同照明效果比较照明耗电","白炽灯与LED灯的资料提醒比较能耗要明确照明任务。",'dualPower',40,8,1,1,'照明'],
    ["compare-energy-supply-options-for-the-same-service-and-boundary","用相同交付量、边界和时段比较能源方案","比较能源利用方案应先约定服务量、观察周期与边界，再记录投入、交付、损失或环境指标。高峰值功率不自动代表一段时间内提供更多能量，也不自动代表总效率较高。",'dualPower',200,120,3,8,'额定运行假设'],
    ["separate-an-energy-project-timeline-from-performance-data","从能源设施资料中区分建设年代、运行时长和产出","科技资料按年代介绍能源设施的发展。照片和建设年份能说明背景，判断某时段的发电量还需对应运行记录。",'dualPower',500,600,12,6,'发电'],
    ["suke9-lower-bill","用账单中的用电量与单价核算电费","家庭用电调查的账单按统计时段列示用电量和费用。",'bill',132,.5,'单价','kWh','元'],
    ["normalize-energy-ledger-entries-by-conversion-coefficients","按表给折算系数把不同能源换到同一基准","资料表用折算系数比较不同能源。系数要与用量单位配套，再把换算到同一基准的量相加。",'bill',40,.3,'能源折算','单位','标准单位'],
    ["suke9-lower-equivalent","按题给系数换算同等发电量所对应的资源量","水电站发电数据练习把供电量与另一种发电方式的燃料消耗相联系。",'bill',500,.3,'标准煤','kWh','kg'],
    ["size-a-storage-energy-window-separately-from-output-power","分开估算储能可用电量、供电时长和最大功率","储能量用焦或瓦时，输出功率用瓦。负载恒定且忽略损失时，可用持续时间约为可用能量除以功率。还需独立检查输出功率是否可承担瞬时需求，以实际可用能量、效率和使用窗口校验。",'storeCell',6,5000,6],
    ["estimate-battery-energy-from-nominal-voltage-and-ampere-hour-capacity","用标称电压和安时容量估算电池的电能","毫安时表示电荷容量。把放电电压近似取为标称电压时，电能约为电压乘以安时容量，单位是瓦时。实际放电电压与可用容量会影响实际取得的电能。",'storeCell',3.6,1500,3],
    ["suke9-lower-battery","用电池标签的电压和容量估算电能","手机电池参数卡列出额定电压和毫安时，估算电能需先换算。",'storeCell',3.6,2500,3],
    ["suke9-upper-voltage-label","区别电源电压与用电器的额定电压","图中列出电池及日常用电器的电压标记，配合电压表介绍。",'nameplate',3,1.5],
    ["suke9-lower-nameplate","区分铭牌上的额定电压和额定功率","铭牌示例给出多种物理量，额定功率对应规定的工作状态。",'nameplate',6,3],
    ["appliance-table-watts","用台数和单台铭牌值计算总额定功率","按行读出同类电器的台数和单台额定功率，先相乘再对各类求和。实际耗电量还取决于工作状态与时间。",'devices'],
    ["suke9-lower-bills","把家庭账单换成日均用能记录","家庭能耗调查中的费用单据和使用时长需要按同一时间口径整理。",'daily'],
    ["distinguish-appliance-count-from-simultaneous-load","用设备工作时段还原负载重叠的区间","生活用电一节讨论同时使用设备的影响。按开始与结束时间拆分记录，再在每一段内合计正在工作的设备功率。",'overlap'],
    ["test-dual-condition-control-with-a-complete-state-table","用四种状态检验两个条件是否同时必需","第53页练习第6题同时描述天黑、声响两个触发条件，指出白天即使有声音也不会亮灯，把两个检测环节分别表示为开关。",'gate']
  ],{consumption,ledgerMeter,pulses,dualPower,bill,storeCell,
    nameplate:(U,P)=>['以等效定值电阻近似额定负载。改变实际电压，与铭牌值对照。',[R('实际电压',0,U,U,'V',.1),C('查看',['额定','实际'])],([v,k])=>[
      head((k?'实际读数 · ':'额定读数 · ')+U+' V / '+P+' W 铭牌')+lamp(89,97,v>0,30)+tag(234,77,(k?v:U)+' V')+tag(234,125,round(k?P*(v/U)**2:P)+' W')+track(0,v,U),
      '实际电压 '+v+' V，简化模型实际功率 '+round(P*(v/U)**2)+' W。铭牌值保持不变。']],
    devices:()=>['按种类与台数统计总额定功率。两种设备的单台额定功率分别为 9 W 和 40 W。',[R('灯',0,8,4,'盏'),R('风扇',0,5,2,'台')],([a,b])=>[
      head('合计 '+(9*a+40*b)+' W')+repeat(a,i=>lamp(34+i*41,69,1,11))+repeat(b,i=>wheel(49+i*60,129,18))+track(0,a,8),'灯 '+9*a+' W，风扇 '+40*b+' W。']],
    daily:()=>['拖动抄表天数。固定总用电量，观察日均值为何随天数变化。',[R('计量期',1,31,28,'天'),R('总量',0,300,196,'kWh')],([n,e])=>[
      head('日均 '+round(e/n)+' kWh')+repeat(31,i=>rect(29+i%8*38,44+28*Math.floor(i/8),32,22,i<n?sea:fog,3))+track(0,n-1,30),'总用量 '+e+' kWh ÷ '+n+' 天 ≈ '+round(e/n)+' kWh/天。']],
    overlap:()=>['甲固定在 8 至 10 时运行。拖动乙的开工时刻和时长，观察紫色重叠区。',[R('乙开始',7,12,9,'时'),R('乙时长',1,3,2,'h')],([a,t])=>{
      const n=Math.max(0,Math.min(10,a+t)-Math.max(8,a));
      return [head('运行时段')+rect(66,58,76,28,orange,3)+rect(28+38*(a-7),93,38*t,28,teal,3)+fade(.6,rect(28+38*(Math.max(8,a)-7),58,38*n,63,plum,0))+ruler(28,128,304,8,1,'',7)+track(0,a-7,5),'甲与乙重叠 '+n+' h。至少一台运行的总时长 '+(2+t-n)+' h。'];
    }],
    gate:()=>['依次改变明暗和声音信号，检查两个条件是否同时需要。模型无声。',[C('环境',['白天','夜晚']),C('声信号',['无声','有声'])],([a,b])=>[
      (a?stars():board(sky)+sun(51,48))+lamp(179,91,a&&b,33)+tag(180,158,a&&b?'灯亮':'灯灭'),(a?'夜晚':'白天')+'、'+(b?'有声':'无声')+'，'+(a&&b?'两个条件都满足。':'尚缺至少一个条件。')]]
  });
  const density=(m,V,q=0)=>['质量—体积图，横轴为体积。分别改变质量和体积，再把样品减半，检查密度和单位。'+(q?'用平均密度估算。':''),[R('质量',m/2,1.5*m,m,'g',m/10),R('体积',V/2,1.5*V,V,'cm³',V/10),C('取样',['全部','均匀减半'])],([n,v,k])=>{
    const a=n/(1+k),b=v/(1+k),x=29+b/V*120,y=143-a/m*62,d=n/v;
    return [head('纵轴 m / g · 横轴 V / cm³')+frame(29,47,184,96,6,6)+line(29,143,x,y,teal,3)+pin(x,y)+tag(284,71,round(a)+' g',124)+tag(284,116,round(b)+' cm³',124)+track(1,v-V/2,V),
      'ρ = m/V ≈ '+round(d,4)+' g/cm³，约 '+round(1000*d,2)+' kg/m³。'+(k?'质量和体积同时减半，比值相同。':'图上从原点到测量点的斜率表示密度。')];
  }];
  const difference=(a,b,n=0,name='容器',u='g')=>['完整称量边界内，用'+name+'前后的差值追踪转移量。'+(n?'再与实际倒出的体积相配。':''),[R('初始总质量',a,2*a,a,u,u==='g'?1:.01),R('剩余总质量',0,a,b,u,u==='g'?1:.01),...(n?[R('量筒读数',10,50,n,'mL')]:[])],([x,y,v])=>[
    split('初始 '+x+' '+u,'剩余 '+y+' '+u)+repeat(2,i=>{const h=(i?y:x)*52/a;return panel(42+178*i,48,98,110)+rect(45+178*i,155-h,92,h,sea,3)})+
      track(1,y,a),'差值 '+round(x-y)+' '+u+'。'+(n?x===y?'没有质量差，与量筒转移记录不符。':'若无损失，密度约 '+round((x-y)/v)+' g/cm³。':'两次称量都包含同一份容器质量。')]];
  const displacement=(a,b,m=0)=>['排水法模型。石块不溶、不吸水。改变浸没程度，比较液面变化和石块总体积。',[R('初始水量',10,80,a,'mL'),R('物体体积',5,40,b-a,'cm³'),R('浸入比例',0,100,100,'%')],([A,v,k])=>{
    const d=v*k/100;
    return [split('放入前','放入后')+repeat(2,i=>{const h=A+i*d,x=40+178*i;return rect(x,49,95,125,ice,2,slate)+rect(x+2,172-h,91,h,sea,0)+repeat(13,j=>line(x,172-j*10,x+11,172-j*10,ink,1))+
        (i?rect(x+29,172-A-d-.58*v*(1-k/100),41,.58*v,slate,7):'')+tag(x+46,69,round(h)+' mL',94)})+
      track(2,k,100,30,184,300),'排开体积 '+round(d)+' cm³。'+(k===100?m?'完全浸没，'+m+' g 对应密度 '+round(m/v)+' g/cm³。':'完全浸没，液面差代表整个物体体积。':'没有完全浸没，读数会偏小。')];
  }];
  const stableMass=(q,a=100,V=100)=>['同一份样品，质量固定。'+(q===1?'观察常压水在 4℃ 附近的定性趋势，体积差已放大。':'改变体积，比较密度方向。'),[q===1?R('水温',1,8,8,'℃'):R('体积相对值',50,150,120,'%')],([t])=>{
    const v=q===1?1+(4-t)**2/50:t/100;
    return [head('体积示意 · 相同质量')+repeat(2,i=>{
      const h=58*(i?v:1),x=39+i*170;
      return rect(x,145-h,112,h,sea,4)+repeat(16,j=>dot(x+15+j%4*27,145-h*(.12+.24*Math.floor(j/4)),3,paper))+words(x+56,160,i?'当前':q===1?'4℃参照':'原始',142);
    })+track(0,t-(q===1?1:50),q===1?7:100),q===1?t===4?'本范围内体积最小、密度最大。':'与 4℃ 相比，体积较大，密度较小。':'当前密度为原来的 '+round(1/v)+' 倍。'];
  }];
  const modelsMass=(p,q,n=20,m=20)=>['比较两个匀质实心样品，调节体积，分清质量大小与单位体积质量。密度为所选模型值。',[R('甲体积',5,60,n,'cm³'),R('乙体积',5,60,m,'cm³'),R('乙密度',.5,8,q,'g/cm³',.1)],([a,b,r])=>[
    split('甲 · '+p+' g/cm³','乙 · '+r+' g/cm³')+repeat(2,i=>{const y=i?b:a;return crate(91+178*i,126,16*Math.sqrt(y),11*Math.sqrt(y))+words(91+178*i,153,round(y*(i?r:p))+' g')})+track(2,r-.5,7.5),
    '甲 '+round(p*a)+' g，乙 '+round(r*b)+' g。'+(p===r?'密度相同，不能仅凭密度认定材料相同。':a===b?'体积相同，密度大的质量大。':'体积不同，比较质量要同时考虑密度。')]];
  const tare=(M,c,s)=>['最大承载 '+M+' g。改变样品用量，再切换去皮显示，检查读数与实际总载荷。',[R('样品质量',0,M,s,'g',5),C('显示',['总质量','去皮后'],1)],([a,k])=>[
    head(a+c>M?'模拟超量程':'承载范围内')+bar(32,63,296,c+a,M+c,a+c>M?rose:teal,fog,22)+line(32+296*M/(M+c),49,32+296*M/(M+c),99,ink,3)+tag(180,131,'显示 '+(a+c*(1-k))+' g',176)+track(0,a,M),
    '容器 '+c+' g，样品 '+a+' g，实际总载荷 '+(a+c)+' g。可用样品上限 '+(M-c)+' g。']];
  const balance=(m,r,q=0)=>['等臂天平左物右码，游码计在右侧。切换托盘位置，调整游码至平衡。',[R('游码',0,5,r,'g',.1),C('托盘',['左物右码','左码右物'],q)],([n,k])=>{
    const a=m+(q?-r:r),l=k?m:a,b=k?a:m,delta=round(b+n-l),angle=clamp(delta*2,-10,10);
    return [board()+path('M147 154L180 81L213 154Z',slate)+place(180,83,line(-132,0,132,0,ink,5)+line(0,0,0,-49,rose,3)+
      repeat(2,i=>{const x=i?115:-115;return place(x,0,path('M-35 52L0 0L35 52Z','none',slate,1.5)+line(-36,52,36,52,teal,4)+(i!==k?tag(0,39,m+' g',55):crate(0,52,34,24)),1,-angle)})+
      rect(-75+28*n,-8,12,16,gold,2),1,angle)+pin(180,83)+track(0,n,5),
      '砝码共 '+m+' g。'+(delta?delta>0?'右侧偏重。':'左侧偏重。':'已平衡，样品质量 '+round(a)+' g。')+'游码在右侧贡献 '+n+' g。'];
  }];
  const zeroScale=q=>['空载天平的游码要先归零。再改变平衡螺母位置，使空载指针对准中央。',[R('游码',0,5,q?1:2,'g',.5),R('平衡偏置',-2,2,-1,'格')],([n,x])=>[
    head(n?'请先将游码归零':x?'继续调平':'空载已调平')+frame(135,51,90,43,6,1)+vector(180,120,(x+n)*11,-62)+line(41,121,319,121,slate,5)+rect(59+n*46,109,17,24,gold,3)+track(0,n,5),
    n?'带着非零游码调平会引入偏差。':x?'指针未在中央。':'满足空载零点条件。']];
  register([
    ["convert-density-units-by-scaling-both-mass-and-cubed-length","同时换算质量和立方长度单位来比较密度","密度是质量除以体积。1 克是 0.001 千克，1 立方厘米是 0.000001 立方米。因此 1 克每立方厘米等于 1000 千克每立方米。不能只改质量单位或把厘米和立方厘米用相同进率换算。",'density',25,10],
    ["suke8-lower-ratio","按质量与体积比计算材料密度","密度数据表在质量、体积两列之外还列出它们的比。",'density',81,30],
    ["suke8-lower-table","统一单位后比较密度表数据","常见物质密度表区分物态并注明相应的数值单位。",'density',9,10],
    ["suke8-lower-graph","用质量体积图中一点求比值","蜡块记录与图像以体积和质量为两轴，可据坐标求密度。",'density',6.4,8],
    ["jiaoke8-upper-normalize","把不同体积的样本换到同一体积比较","铝和铁的比较要求同时考察质量与体积两个量。",'density',24,8],
    ["jiaoke8-upper-rho","用密度表的两种单位表示同一个数值","密度定义和物质密度表给出质量与体积的比值。",'density',135,50],
    ["jiaoke8-upper-identify","用密度数值筛选候选材料并限定结论","密度应用与练习引导根据测量结果辨认可能的金属。",'density',108,40],
    ["jiaoke8-upper-pumice","用代表性样本的平均密度估计浮石体积","交流会首个报告从多孔浮石的质量和密度估计体积。",'density',300,500,1],
    ["jiaoke8-upper-halve","判断取走一部分后均匀液体的密度","章末练习要求先求液体密度，再分析剩余液体的密度。",'density',330,300],
    ["measure-liquid-density-by-matching-transferred-volume-with-a-before-after-mass-difference","用倒出前后的质量差匹配量筒中的液体体积","先称烧杯与液体总质量，将一部分液体倒入量筒测其体积，再称尚带残液的烧杯。两个质量之差是倒出部分的质量，若无洒落等影响，就和量筒读出的体积对应。",'difference',92,68,30,'倒出'],
    ["suke8-lower-portion","用称量差核对取出的质量","质量练习把天平读数和日常用品的用量记录联系起来。",'difference',286,278,0,'取盐'],
    ["suke8-lower-residue","检查杯壁残留是否导致质量和体积不对应","酸奶密度方案要求同一份液体的质量和体积相对应。",'difference',145,49,0,'倒出酸奶'],
    ["jiaoke8-upper-tare","从空杯和总质量求杯中水的净质量","记录表并列空杯、装水后总质量和水的质量。",'difference',.17,.12,0,'盛水与清空','kg'],
    ["jiaoke8-upper-portion","将转移的液体体积与质量差配对","测量表要求把转移前后的两次称量与量筒读数对应。",'difference',158,103,0,'盐水转移'],
    ["avoid-bubble-water-uptake-and-incomplete-immersion-bias-in-an-irregular-solid-density-measurement","用完全浸没和液位差测不规则固体体积，排查气泡或吸水","不吸水、不溶、完全浸没的固体排开的液体体积等于固体体积。应尽量避免附着气泡、记录相同方法下的前后液位。对于多孔吸水、浮起等情形，要核对实际测得的是哪一部分，需要时采用其他方法或辅助校正。",'displacement',70,88,63],
    ["suke8-lower-rise","由量筒液面变化求石块体积","量筒和不规则石块图说明要读取放入物体前后两个数值。",'displacement',48,63],
    ["jiaoke8-upper-displace","用量筒前后体积差求不规则小石块的体积","插图比较小石块完全浸没前后量筒的两次示数。",'displacement',52,73],
    ["predict-the-direction-of-density-change-from-volume-change-at-constant-mass","在质量不变时用体积增减判断密度变化方向","当同一份物质没有进出时，质量保持。如果体积变大，则单位体积内的质量变小；若体积变小则密度变大。一般受热膨胀是常见趋势，水在接近结冰和相变时有特殊表现，不能从温度变化单独套用所有材料。",'stableMass',0],
    ["identify-the-density-maximum-in-water-cooling-data","从同一份水的体积变化找密度最大处","阅读水在约4℃附近的变化时，要分段比较。等质量的液态水在常压下约4℃时体积最小、密度最大。",'stableMass',1],
    ["suke8-lower-relation","用质量不变解释物态变化中的密度变化","章末梳理要求联系质量含义、体积变化和密度公式。",'stableMass',2],
    ["use-density-as-conditional-evidence-for-material-identity-and-test-voids-or-mixtures","用密度筛选材料并检查空心、混合和温度造成的偏差","密度有助于筛选候选物质，但测量误差、温度、空心与多种材料混合都会使整个物体的质量和外形体积之比变化。密度接近一项参考值只说明相符，还可结合其他物理属性和结构检查。",'modelsMass',2.7,2.7,20,40],
    ["pair-one-materials-different-volumes-before-testing-proportional-mass","选同种材料的不同体积来检验质量比例","第2节从同体积的两种柱体起问，探究转而比较同种材料的不同体积，并要求各组质量和体积对应。",'modelsMass',.8,.8,20,40],
    ["material-mass-control","在相同体积条件下比较轻质材料的质量","比较材料是否轻便时，要把相同体积和相同质量分开。相同体积下质量较小的材料密度较小，还需另看它是否符合使用要求。",'modelsMass',1.5,2.5],
    ["suke8-lower-compare","比较不同大小物块时先核对体积","同色铁块和塑料块的讨论提出不能只看总质量判断材料。",'modelsMass',1,1.5,40,20],
    ["suke8-lower-liquid","按同一标准核对液体密度记录","液体测量方案与密度计示例都要求先读清所测物理量。",'modelsMass',1.08,1.2],
    ["jiaoke8-upper-iron","给铁与木头的轻重比较补上体积条件","本章开篇从铁和木头的比较提出质量与密度的问题。",'modelsMass',7.9,.7],
    ["separate-a-scales-gross-load-limit-from-its-net-display","区分秤显示的净质量和秤面承受的总质量","该页给出不同秤的用途，并说明称量是器具可称量的最大质量，所称质量不得超过该上限。",'tare',500,120,410],
    ["check-a-balance-load-limit-including-the-container","把称量容器的质量计入衡器最大载荷","容器本身也由衡器承担。去皮改变显示的零点，选择量程时仍按容器和样品的总质量判断。",'tare',200,45,155],
    ["infer-a-mass-bias-when-an-item-and-riders-swap-pans","用左右两侧的等量关系纠正放反托盘的读数","自我检测给出砝码与样品左右相反的情境。把游码的平衡效果仍计入右侧，用等量关系反求样品质量。",'balance',30,2,1],
    ["suke8-lower-beam","根据砝码和游码位置合计天平读数","天平结构图把砝码质量与标尺上的游码读数分开。",'balance',35,2.4],
    ["jiaoke8-upper-rider","合计托盘天平的砝码与游码读数","仪器说明将砝码总质量与游码刻度值相加得到示数。",'balance',70,3.5],
    ["set-a-tray-balance-to-zero-before-loading-then-read-weights-and-rider-together","用托盘天平先调零后称量，并加总砝码和游码读数","常见托盘天平先放平，将游码移回零，再调空载平衡。称量时通常左盘放物，右盘放砝码并调游码，恢复平衡后读右盘砝码总质量加游码所指值。装置类型有差异时，以仪器说明为准。",'zeroScale',0],
    ["distinguish-zero-adjustment-from-weighing-on-a-beam-balance","分清空载调平和有物称量时调整的部件","图6.1-7、图6.1-8标示指针、分度盘、平衡螺母和游码。分开核对空载与有物两段记录。",'zeroScale',1]
  ],{density,difference,displacement,stableMass,modelsMass,tare,balance,zeroScale});
  const prism=(x,y,z)=>['长方体模型，三边都用米。调节尺度，观察体积及同密度下的质量。各轴按原始边长归一显示。',[R('长',x/2,2*x,x,'m',x/10),R('宽',y/2,2*y,y,'m',y/10),R('厚',z/2,2*z,z,'m',z/10)],([a,b,c])=>{
    const w=a*91/x,d=b*29/y,h=c*44/z,v=a*b*c;
    return [head('示例密度 2500 kg/m³')+place(37,157,rect(0,-h,w,h,sand,0,earth)+path('M0 '+(-h)+'l'+d+' '+(-d/2)+'h'+w+'l'+(-d)+' '+d/2+'Z',peach,earth)+path('M'+w+' 0l'+d+' '+(-d/2)+'v'+(-h)+'l'+(-d)+' '+d/2+'Z',clay,earth))+track(2,c-z/2,z*1.5),
      '体积 '+round(v,5)+' m³，按示例密度估算质量 '+round(v*2500)+' kg。'];
  }];
  const section=(A,V,u,n)=>['均匀截面模型，'+n+'。改变截面积，观察同体积对应的长度或厚度。各方向示意放大比例不同。',[R('截面积',A/2,A*2,A,u+'²',A/10),R('体积',V/2,V*2,V,u+'³',V/10)],([a,v])=>{
    const x=63+60*v*A/a/V,h=Math.sqrt(a/A)*35;
    return [head('长度 = 体积 ÷ 截面积')+rect(63,103-h,x-63,h*2,sea,0)+oval(63,103,14,h,fog,ocean)+oval(x,103,14,h,teal,ocean)+track(0,a-A/2,A*1.5),
      '长度 '+round(v/a,6)+' '+u+'，折合 '+round(v/a*(u==='cm'?10:1),5)+' mm。'];
  }];
  const limitRange=(a,b,l,h,name)=>['将'+name+'的记录范围与给定标准对齐。改变中心和半宽，检查全部符合、部分交叠和完全分离。',[R('中心',a,b,(l+h)/2,'',h-l>1?.1:.005),R('半宽',0,h-l>1?3:.1,round((h-l)/2),'',h-l>1?.1:.005)],([c,d])=>{
    const A=round(c-d),B=round(c+d),pad=h-l>1?3:.1,s=288/(b-a+pad*2),x=t=>36+s*(t-a+pad);
    return [head('标准 '+l+' 至 '+h+' · 含边界')+frame(36,46,288,99,8,2)+rect(x(l),58,s*(h-l),22,teal,3)+rect(x(A),107,s*2*d,22,orange,2)+pin(x(c),118)+track(0,c-a,b-a),
      '记录区间 '+A+' ～ '+B+'。'+(A>=l&&B<=h?'全部在范围内。':A>h||B<l?'完全分离。':'只有部分重叠，不能保证符合。')];
  }];
  const hydro=q=>['同一密度计始终自由漂浮。质量 20 g，直杆等截面。切换待测液，比较排液体积和浸入深度。',[R('甲密度',1,1.2,1.02,'g/cm³',.01),R('乙密度',1,1.2,q?1.08:1.12,'g/cm³',.01)],([a,b])=>[
    split('甲 · '+a,'乙 · '+b)+repeat(2,i=>{const x=i?269:91,d=20/(i?b:a),y=122+7*(d-20);
      return rect(x-68,82,136,80,sea,1)+rect(x-7,y-55,14,55,ivory,2,ink)+rect(x-18,y-12,36,43,ivory,14,ink)+
      repeat(7,j=>line(x-6,y-52+5*j,x+3,y-52+5*j,ink,1))+line(x-68,82,x+68,82,ocean,2)+words(x,184,round(d)+' cm³',147)}),
    '所排液体的质量相同，排开体积分别约 '+round(20/a)+' 和 '+round(20/b)+' cm³。密度越大，露出越多。']];
  const locks=(A,B,u,k)=>['示意大水池与闸室。水池水位保持不变，每次只选一个池与闸室连通。观察趋稳以后挡板两侧的水位差。',[C('闸室连通',['都不通','低池','高池'],k),R('初始水位',0,A,B,u),R('趋稳进度',0,100,100,'%')],([j,h,t])=>{
    const y=h+([h,B,A][j]-h)*t/100;
    return [head('高池／闸室／低池 · '+u)+repeat(3,i=>{const v=[A,y,B][i],x=12+i*112;return rect(x,148-v*93/A,111,v*93/A,sea,1)+tag(x+55,118,round(v),68)+(i===2?'':line(x+111,43,x+111,j===2-i?131:149,slate,4))})+
      boat(179,148-y*93/A,.55)+choose(['隔离','低池','高池'],j,0),
      '室内水位 '+round(y)+' '+u+'，比初始改变 '+round(y-h)+' '+u+'。'+(t===100&&j?'与所连水池齐平。':'')];
  }];
  const pressure=q=>['外部压强取 100 kPa。改变内部压强和垂直接触投影面积，比较压力差与合力。',[R('内压',0,100,q?20:0,'kPa'),R('投影面积',1,10,2,'cm²')],([p,A])=>{
    const f=(100-p)*A/10;
    return [head('外压减内压 '+(100-p)+' kPa')+oval(180,101,54,16*Math.sqrt(A),ice,ocean,2)+line(180,101-16*Math.sqrt(A),180,101+16*Math.sqrt(A),slate,2)+
      repeat(2,i=>vector(i?330:30,101,(i?-1:1)*f*.9,0))+tag(180,101,round(f)+' N',87)+track(0,p,100),
      '每侧由压差提供的力 '+round(f)+' N。'+(!p?'已达到本条件的真空上限。':p===100?'两侧压强相等。':'减小内压可以增大压差。')];
  }];
  const staticFlow=q=>['等高理想稳流，同一流线。上游流速 1 m/s，以水的密度 1000 kg/m³ 估算，压管标示静压。',[R('下游面积 / 上游',.5,2,q?1.5:.5,'倍',.1),R('上游静压',2,5,4,'kPa')],([r,p])=>{
    const v=1/r,d=p+.5*(1-v*v);
    return [board()+repeat(2,i=>{const x=i?260:96;return rect(x-8,25,16,114,ice,1,slate)+rect(x-7,132-17*(i?d:p),14,17*(i?d:p),sea,1)+words(x,19,round(i?d:p)+' kPa',146)})+
      path('M15 111H140L220 '+(131-r*20)+'H345V'+(131+r*20)+'H220L140 151H15Z',sea,teal,2)+vector(41,131,52,0)+vector(227,131,52*v,0)+track(0,r-.5,1.5,28,184,304),
      '下游流速约 '+round(v)+' m/s；下游相对上游静压变化 '+round(d-p)+' kPa。'];
  }];
  const floating=q=>['取 g = 10 N/kg。改变密度和受力状态，比较初始上浮趋势与漂浮平衡时的排液体积。',[R('物体密度',600,1300,q?900:1000,'kg/m³',50),R('液体密度',800,1400,q?1200:1200,'kg/m³',50),C('观察',['完全浸没释放','平衡判断'],q)],([a,b,k])=>{
    const d=k?Math.min(a/b,1):1,y=k&&a<b?92+54*d:158,F=.0015*b*d,G0=.0015*a;
    return [board()+rect(22,92,316,75,sea,4)+crate(170,y,73,54)+line(22,92,338,92,teal,2)+vector(162,y-27,0,-F*22,blue)+vector(182,y-27,0,G0*22,rose)+tag(76,41,'浮 '+round(F)+' N')+tag(284,41,'重 '+round(G0)+' N')+track(0,a-600,700,26,184,308),
      '体积 150 cm³，浮力 '+round(F)+' N，重力 '+round(G0)+' N。'+(a>b?'重力较大，会下沉。':a===b?'完全浸没可悬浮。':k?'漂浮时浸入约 '+round(100*d)+'%。':'刚释放时将上浮。')];
  }];
  register([
    ["suke8-lower-block","从长方体尺寸估算石材质量","碑身例题把难以直接称量的物体近似看成长方体。",'prism',3,2,.5],
    ["jiaoke8-upper-stone","从长宽厚与样本密度估算石材质量","碑心石的报告先由尺寸估算体积，再用样本密度推算质量。",'prism',2,1.5,.2],
    ["size-a-hydrometer-stem-from-displaced-volume-and-required-mark-spacing","用刻度最小可辨间距确定密度计标度杆的截面积","同一密度计在两种液体中自由漂浮，排液体积各为质量除以液体密度。若两次水线之间只有等截面直杆，排液体积差等于杆的横截面积乘刻度间距。缩小杆截面积会拉大间距。",'section',.2,.12,'cm','比较刻度间距'],
    ["infer-average-foil-thickness-from-mass-density-and-area","用质量、密度和平面面积反推均匀铝箔厚度","已知均匀薄片的材料密度 ρ，由质量 m 可得体积 V＝m÷ρ。片材近似平整时，平均厚度是 V÷S，其中 S 是薄片单面的平面面积。体积和面积应使用同一长度单位后再换算答案。",'section',100,.2,'cm','0.54 g ÷ 2.7 g/cm³ 得 0.2 cm³'],
    ["suke8-lower-wire","从金属丝体积和截面积反推长度","成捆铜丝问题把细长物体的体积同截面积、长度联系起来。",'section',3,2400,'mm','拉直的均匀金属丝'],
    ["suke8-lower-foil","从金箔的厚度变化区分延展性和密度","金箔材料用形状改变的实例说明金属的延展性。",'section',200,.1,'cm','固定金属体积'],
    ["use-matched-fill-lines-to-pair-displaced-water-mass-and-sample-mass","用相同液面基准配对两个质量差求固体密度","复习第9题给出液面回到同一标线的前后记录，分别取两次容器质量差与两次样品质量差，并询问窄处标线的意义。",'section',.5,.05,'cm','同体积在窄段更易辨认'],
    ["compare-valid-hydrometer-reading-intervals-with-a-stated-acceptance-band","用有效的密度读数区间核对给定允差","项目提出先确定待判断的密度要求，再考察仪器能否给出合用的读数。练习使用虚构模型的允差和仪器记录。",'limitRange',.9,1.15,.96,1.04,'密度'],
    ["suke8-lower-identify","用密度范围筛选可能的材料","鉴别物质的例题需要把实测结果和资料表中的密度相比较。",'limitRange',2.4,3,2.6,2.8,'候选材料'],
    ["interpret-a-repeatable-density-discrepancy-between-sources","从不同来源样品的稳定密度差提出待检验的解释","拓展阅读以不同方法所得气体的细小差异引出进一步研究。先检查测量条件和误差，再区分观察结果与解释。",'limitRange',1.2,1.3,1.24,1.25,'同温同压气体'],
    ["calibrate-a-floating-hydrometer-and-read-the-liquid-surface","用已知密度液体校准微型密度计并读交界位置","密度计漂浮时浮力恒等于其重力。液体密度越大，所需排开液体的体积越小，细管通常露出更多。可用不同已知液体记录自由液面与细管交界来标定。配重使模型稳定，测量需避免靠壁或触底。",'hydro',0],
    ["evaluate-hydrometer-blind-ranking","用已知顺序核验密度计的盲测排序","展示交流要求比较不同液体的测量结果。先封存预测，再与公布的密度顺序逐项核查，分清排对次序和量值准确这两种结论。",'hydro',1],
    ["predict-water-level-and-pressure-difference-in-a-lock-chamber-model","从闸室模型的连通状态判断水位和挡板两侧压差","同种水的自由液面上方气压相同，静止连通的两处液面等高。比较挡板上同一高度的两侧水压，只需比较各自在水面下的深度；连通范围改变后，应重新判断水位。",'locks',30,18,'cm',1],
    ["suke8-lower-lock","用闸室水位解释船闸分段通航","船闸图把闸室与上游和下游的连通路径分别标明。",'locks',13,8,'m',2],
    ["test-air-pressure-only-explanation-against-a-force-upper-bound","用压力上限检验大气压的单独解释","原页用接触面积和悬挂记录核查单独的大气压解释。",'pressure',0],
    ["suke8-lower-hemisphere","用半球内外压强差解释难以分离","马德堡半球的故事呈现了大气压作用的证据。",'pressure',1],
    ["reason-about-flow-speed-and-pressure-under-comparable-conditions","比较同高度稳定流动处的流速和静压并核对前提","同一条流线、同高度、稳定流动且能量损失不明显时，流速较大的位置静压通常较小。侧壁平齐的小压孔可反映静压。不同高度、泵加压、严重耗散或不同流线上不能只凭快慢作无条件比较。",'staticFlow',0],
    ["suke8-lower-stream","用流速和静压比较解释侧向偏移","课文概括流体中的流速与压强关系并列举生活情境。",'staticFlow',1],
    ["predict-initial-floating-or-sinking-from-full-immersion-force-comparison","从竖直受力比较判断放手后上浮、下沉或悬浮","物体在液中自由且开始时没有明显阻力。向上浮力大于重力时最初向上，小于时最初向下，相等且原来静止时可悬浮。上浮到液面后排开体积会变，稳定漂浮时浮力重新与重力相等。",'floating',0],
    ["infer-liquid-density-from-the-submerged-fraction-of-the-same-floating-object","用漂浮体的浸入比例反求液体密度","在没有其他竖直力的静止漂浮状态，物体质量等于排开液体质量。液体密度与物体浸入体积分率的乘积等于物体平均密度。",'floating',1],
    ["compare-model-pump-output-per-complete-cycle-and-per-time","用完整行程和用时分别评价模型抽水量","原页示出泵水模型的完整装配，并安排各小组展示、比较并改进运行表现。选练用虚构量杯记录量化对比，明确计量边界。",'pump',0],
    ["judge-net-water-transfer-by-cycle","按抽水机往返一周期的净输水量判读效果","抽水机项目提出让水不断从低处升到高处的任务。判断成效时要核对每个完整往返中流出的水和回流的水。",'pump',1],
    ["trace-check-valves-through-two-strokes-of-a-model-pump","逐程检查活塞泵的压强变化与两个单向阀","可用双单向阀的容积泵模型：进水阀只许流入泵腔，出水阀只许流出。活塞扩张泵腔降低内压，入口较高压推进流体；压缩提高泵腔压力使出口排水。密封、进管状态和两阀切换决定能否持续输水。",'pump',2]
  ],{prism,section,limitRange,hydro,locks,pressure,staticFlow,floating,
    pump:q=>['泵腔双阀模型。切换吸入和排出，核对每个完整循环的出水量与回流损失。回流指收集后另路流失。',[C('阶段',['扩大泵腔','压小泵腔'],q===1?1:0),R('整循环',1,18,q?1:12,'次'),R('每次送出',15,60,q?45:15,'mL'),R('每次另路回流',0,15,q===1?12:0,'mL')],([k,n,v,d])=>[
      board()+rect(113,43,129,103,ice,2,slate)+rect(115,k?111:62,125,k?33:82,sea,2)+rect(115,k?101:52,125,10,ink,2)+line(180,19,180,k?101:52,slate,7)+
      vector(k?240:34,128,84,0,teal,4)+tag(55,82,k?'入阀闭':'入阀开',89)+tag(294,82,k?'出阀开':'出阀闭',89)+track(1,n-1,17),
      '每循环净增 '+(v-d)+' mL，'+n+' 次共送出 '+n*v+' mL，净增 '+n*(v-d)+' mL。']]
  });
  const wave=(x,y,w,a,n,shift=0,kind=0,c=teal)=>path(ids(201).map(i=>{
    const t=360*n*i/200+shift;
    return (i?'L':'M')+(x+w*i/200)+' '+(y-a*(kind===1?.72*sin(t)+.28*sin(3*t):kind===2?.7*sin(t)+.3*cos(2*t):sin(t)));
  }).join(''),'none',c,2.25);
  const vibrating=(name,k,p=3)=>['无声慢放，追踪'+name+'的标记点。切换振动与静止，观察连续位置变化和同一时刻的轨迹。',[R('相位',0,720,45*p,'°',15),C('状态',['振动','静止']),R('振幅',0,4,3,'格')],([a,z,A])=>{
    const t=z?0:A*8,f=t*sin(a);
    return [head(name+' · 两次完整往复')+line(25,94,155,94,slate,1,'4 4')+
      (k===0?path('M25 94Q90 '+(94-2*f)+' 155 94','none',teal,4):k===1?
        rect(45,94-f,91,9,teal,3)+dot(86,82-f,9,gold,ink,1):
        repeat(8,i=>line(39+14*i+f/3,65,39+14*i+f/3,122,teal,3)))+pin(k===2?90+f/3:90,k===2?94:94-f)+
      frame(179,52,158,85,8,4)+wave(179,94,158,t,2)+pin(179+158*a/720,94-f)+track(0,a,720),
      '经过 '+round(a/360)+' 个参考周期。'+(t?'偏离平衡位置 '+round(f/8)+' 格；比较不同相位，单张静止图不能反映往复变化。':'没有振幅，标记点保持在平衡位置。')];
  }];
  const medium=(name,k=0)=>['沿'+name+'检查从源到接收端的路径。两种介质可独立保留，切换断点，观察哪条路仍能传声。',[C('空气路径',['有空气','真空'],k===2?1:0),C('其他通路',['无','固体','水'],k===1?1:k===3?2:0),R('观察相位',0,360,60,'°',15)],([a,b,p])=>{
    const v=!a||b;
    return [head(name+' · 理想隔离示意')+repeat(2,i=>{
      const y=i?130:71,e=i?b:!a;
      return rect(49,y-21,262,43,e?i?b===2?sky:sand:mint:fog,5)+(e?wave(59,y,241,15,4,p):tag(181,y,i?'无旁路':'真空',87));
    })+line(34,48,34+7*sin(p),153,rose,5)+line(325,48,325+(v?7*sin(p):0),153,v?blue:slate,5)+track(2,p,360),
      (a?'空气通路中断。':'空气可传声。')+(b?b===1?'固体路径仍通。':'水路仍通。':'')+(v?'接收处仍可响应。':'没有物质通路，收不到声波。')];
  }];
  const pulseSound=q=>['缓慢播放一次声脉冲。红点标出同一小团介质，点阵表示疏密变化。切换源、传播和接收区域观察。',[R('时刻',0,20,8,'格'),C('关注',['发声片','介质','接收膜'],q)],([t,k])=>{
    const f=x=>Math.max(0,1-abs(t*17-x)/49)*sin(6*(x-17*t)),x=[22,175,337][k];
    return [head('脉冲从左到右 · 纵波示意')+rect(x-20,48,40,99,sand,8)+repeat(35,i=>repeat(5,j=>dot(36+i*8.4+4*f(36+8.4*i),60+j*19,i===16?3.5:2.3,i===16?rose:teal)))+
      line(23,52,23+13*f(23),145,slate,6)+line(337,52,337+13*f(337),145,blue,6)+track(0,t,20),
      ['源片只在开始时短暂振动。','介质各点在原地附近来回运动，疏密变化向右传播。','脉冲到达后接收膜出现响应，说明传来了能量。'][k]+(t>16?'现已接近或到达接收端。':'正在传播。')];
  }];
  const tone=(name,A=200,B=200,k=0,z=0)=>['无声波形对比。'+name+'。两图用同一时间窗，改变乙的频率、振幅和波形，分别观察周期与形状。',[R('乙频率',20,600,B,'Hz'),R('乙振幅',1,5,z||4,'格'),C('乙波形',['平滑','含三次谐波','含二次谐波'],k)],([b,t,w])=>[
    board()+repeat(2,i=>{const v=i?b:A,y=i?120:49;return frame(72,y-31,262,62,8,2)+wave(72,y,262,i?5.4*t:21.6,v/100,0,i?w:0,i?teal:blue)+words(36,y+5,v+' Hz',65)})+
      track(0,b-20,580),'窗口 10 ms，甲 '+A/100+' 周期，乙 '+b/100+' 周期。乙频率'+(A===b?'与甲相同':(A>b?'低':'高')+abs(A-b)+' Hz')+'，振幅 '+t+' 格。'+(w?'形状差异可作音色的线索。':'')]];
  const freq=(n,t,s=1)=>['按完整周期计数。移动时间窗或改变周期数，分清频率、周期和累计次数。',[R('次数',n/2,2*n,n,'次',n>=10?n/10:1),R('时窗',t/2,2*t,t,s===1?'s':'ms',t/10)],([a,b])=>{
    const f=a*s/b;
    return [head('显示最初 '+Math.min(a,8)+' 个周期')+frame(29,48,302,76,8,2)+wave(29,86,302,33,Math.min(a,8))+words(180,148,'总计 '+a+' 次 · '+b+(s===1?' s':' ms'))+track(0,a-n/2,1.5*n),
      '频率 '+round(f)+' Hz，每次用时约 '+round(1000/f)+' ms。'];
  }];
  const hearing=(n,q=0)=>['理想频率范围。选择信号，在同一对数频率轴上比较可检出区间。图中不播放声音。',[C('频率',q?['100 Hz','500 Hz','900 Hz','1200 Hz']:['8 Hz','40 Hz','500 Hz','30 kHz','40 kHz'],n),C('观察',['两者','只看甲'])],([i,k])=>{
    const f=(q?[100,500,900,1200]:[8,40,500,30000,40000])[i],X=f=>q?26+Math.log10(f/80)*255:26+Math.log10(f/5)*74,r=q?[[100,900],[500,1200]]:[[20,20000],[60,65000]];
    return [head('选定 '+f+' Hz')+repeat(k?1:2,j=>{const [a,b]=r[j],x=X(a),w=X(b)-x;return rect(x,67+j*64,w,17,j?teal:blue,5)+words(177,105+j*64,label(j)+' · '+a+'～'+b+' Hz')})+
      line(X(f),47,X(f),151,rose,2)+pin(X(f),76),r.slice(0,k?1:2).map(([a,b],j)=>label(j)+(a<=f&&f<=b?'范围内':'范围外')).join('，')+'。检出频率不能单独确认声源。'];
  }];
  register([
    ["sound-vibration","用振动解释发声","声源发声时发生振动。轻触发声体改变振动条件，可以帮助验证振动与声音的关系。",'vibrating','橡皮筋',0],
    ["eight-upper-sound-separate-an-instrument-photo-from-evidence-of-its-vibration","用照片辨认乐器，另选记录核对具体的发声证据","原器资料证明出土、数量等信息。复制品能演示某种发声现象，不能充当原器每只钟的同一实测值。",'vibrating','钟体同一点',1,2],
    ["eight-upper-sound-test-a-vibration-claim-with-start-stop-paired-observations","把发声与停声两段记录配对来判断谁在振动","甲的往复状态跟随本次声音而变，乙的抖动未随之改变。可先用甲做进一步核对。",'vibrating','发声薄膜',0,1],
    ["eight-upper-sound-deduce-the-vibrating-part-of-a-musical-instrument-from-an-observation-card","按实际振动部分区分打击、弦和管乐的发声","同一模型其他条件相同，较短的有效空气柱与较高音调对应。没有给响度或音色所需的比较条件。",'vibrating','拉紧的弦',0,4],
    ["vibration-indicator","用轻小物体的响应显示不易看见的振动","鼓面振动有时肉眼不易分辨。让轻小物体的运动把变化显示出来，再对照发声前后，可以检验观察是否与振动相符。",'vibrating','鼓面与纸屑',1],
    ["sk8u-glass-sound","从杯口发声现象分开原因与声音特点","引言活动以杯口发声引出观察，听到的差异与声音的来源是两个问题。",'vibrating','杯壁',0,5],
    ["sk8u-listening","分开声音来自哪里和声音有什么特点","开篇用风雨、歌声和笑声举例，把声音携带的信息和声音特点联系起来。",'vibrating','风铃',0,6],
    ["sk8u-fork-motion","用小球的运动表示音叉正在振动","音叉和悬挂小球的图展示了怎样把不容易看见的振动变得明显。",'vibrating','音叉接触轻球',1,1],
    ["sk8u-bone-flute","把骨笛的历史资料与发声原理分栏","跨学科实践介绍贾湖骨笛，调查任务包括历史来源、形态和声音特点。",'vibrating','笛管内空气',2],
    ["sk8u-erhu-report","按振动对象介绍二胡与打击乐器","二胡和杯子组成的打击乐器放在同页，交流任务要求说明结构和声音特点。",'vibrating','二胡琴弦',0,2],
    ["sk8u-sound-tree","从声现象结构图找产生与传播的分支","章末的梳理图区分产生声音的原因和让声音传到听者处的条件。",'vibrating','发声体',0],
    ["jiaoke8-upper-sources","由校园里的声响追问谁在振动","章首列举自然和生活中的声音引入声源问题。",'vibrating','铃片',0,1],
    ["jiaoke8-upper-fork","借轻球被弹开观察音叉振动","发声现象的观察活动把乒乓球与音叉放在一起。",'vibrating','轻球与音叉',1,5],
    ["jiaoke8-upper-propagate","区分发出声音和传递振动的部分","教材用琴弦振动等生活实例和模型说明声的产生与传播。",'vibrating','扬琴琴弦',0,7],
    ["jiaoke8-upper-voices","由演奏动作辨认直接发声的部分","练习让学生解释月琴、锣等乐器的不同发声方式。",'vibrating','锣面',0,4],
    ["jiaoke8-upper-relic","把古乐器的年代和声学证据分开归档","本页由出土陶埙等古代乐器引入中国乐器实践。",'vibrating','陶埙内空气',2,2],
    ["jiaoke8-upper-families","按振动部位整理中国乐器图卡","本页列出竹笛、鼓、二胡等不同中国乐器。",'vibrating','弦类模型',0,5],
    ["suke9-lower-reciprocate","从分时状态图识别往复运动","电磁驱动示意图用相反方向的移动表示一个往复过程。",'vibrating','往复标记',0,8],
    ["sound-medium","判断哪些情形需要传声介质","声传播依赖介质。空气、水和固体都可传声，真空中普通机械声无法传播。",'medium','木门内外',1],
    ["eight-upper-sound-separate-two-parallel-paths-before-discarding-a-medium","先查还开着哪条传声路径，再解释接收记录","第二组支持桌面在模型中可以单独传声。没有空气单独的一次，无法直接给那一条路径定量。",'medium','桌面与空气',1],
    ["sound-concept-map","把声音的产生传播特性和利用放进对应栏目","梳理声现象时，先按问题分类。追问谁在振动、通过什么传播、听起来怎样、用来做什么，能把相近的现象分开。",'medium','水中信号',3],
    ["sk8u-sound-path","按衣架与棉线图辨认传声路径","本页把经空气听到的声音和经绷紧的线传来的声音作比较。",'medium','衣架与棉线',1],
    ["sk8u-medium-model","从钟罩里声音变弱区分观察和推论","钟罩配图介绍空气减少时的听觉变化，并据此推想真空情形。",'medium','钟罩模型',0],
    ["sk8u-cup-phone","在纸杯电话图中标明振动的接收端","纸杯电话示意图给出两个杯和连接线，练习提出比较不同条件下的听感。",'medium','纸杯连接线',1],
    ["sk8u-recorded-voice","分开现场听自己说话与收听录音的传声路径","练习要求比较现场听到的说话声和录音回放中的声音。",'medium','扬声器与人耳',0],
    ["jiaoke8-upper-medium","从纸杯电话辨别传声介质","本页通过纸杯电话和太空交谈的对比说明传声条件。",'medium','绷紧棉线',1],
    ["jiaoke8-upper-branches","沿声音知识图分清产生、传播与特性","章节知识要点梳理声音的产生传播和三种主要特性。",'medium','传播通道',0],
    ["jiaoke8-upper-vacuum","检查用声波测距的前提","章末复习提出能否用声音测量地月距离的问题。",'medium','真空区域',2],
    ["eight-upper-sound-track-a-propagating-disturbance-without-moving-all-medium","跟踪波动到达的先后，与介质整体搬移分开","相邻区域可以先后变密。已知的小振幅模型支持扰动传播，不等于一团空气随声最终流到了远处。",'pulseSound',1],
    ["classify-vibration-events-as-the-source-path-or-receiver-of-a-sound","把声源、传播介质与接收处的振动分在不同位置","页首声波传播说明与图3.1-6依次描述空气疏密变化到达耳道、引起鼓膜振动并形成听觉。题面只用虚构图卡标位置。",'pulseSound',0],
    ["sk8u-air-speed","追踪声波到达耳朵时的振动与传播","音叉到人耳的示意图标出空气疏密变化，说明声源振动如何传到接收端。",'pulseSound',2],
    ["use-motion-at-a-separate-receiver-as-evidence-of-transferred-sound-energy","用接收端出现的运动解释声波能够传递能量","复习问题用鼓膜、话筒膜片对声波的响应解释声波可以传递能量。素养区另列间接观察振动的作用。",'pulseSound',2],
    ["sound-pitch","用振动频率判断音调","音调的高低通常跟频率有关。频率表示每秒振动的次数，振动越快通常听起来音调越高。",'tone','簧片',120,240],
    ["separate-amplitude-and-period-when-reading-two-calibrated-sound-waveforms","在相同坐标刻度上分开比较声波振幅与周期","在同一装置和相同坐标刻度下，波形重复得更快表示频率更高。峰离中线更远表示振幅更大；同距离和同装置条件下，通常测得声音更强。两个特征可分别改变。",'tone','同窗周期计数',200,500],
    ["identify-timbre-by-waveform-shape-after-matching-pitch-and-loudness","在音高和响度接近时用波形形状辨认音色","不同声源可产生频率相同的主音，强弱也可相近，但一次周期内的波形细节常不同。这些差别与不同振动成分和比例有关，会表现在音色上。判断不能只看单个峰的高度。",'tone','同频波形',300,300,1],
    ["eight-upper-sound-interpret-high-and-low-language-using-the-physical-quantity-in-context","从语境辨认高低指音调还是响度","相同频率排除了音调高低差异。较大的振幅在匹配的听取条件下支持更响。",'tone','高低与强弱',220,300,0,2],
    ["keep-the-bell-fixed-when-comparing-the-pitches-of-two-recorded-notes","在同一件编钟的两条记录中分清敲击位置和所得音高","编钟拓展阅读明确区分大小不同的钟与同一件钟正面、侧面的两个音调。两张配图展示编钟组。",'tone','模型钟正面和侧面',250,300],
    ["distinguish-a-transcript-from-a-claim-about-the-speaker","按任务区分转写说了什么与判定谁在说","语音识别段把声音信号转成相应文本或指令，原页自测还列出按声音特征分辨声音来源的情形。题面仅比较学习资料中的输出类型。",'tone','同基频语音示意',220,220,2],
    ["sk8u-drum-loudness","在同一听音位置比较鼓面的振幅和响度","击鼓时鼓面上豆子的运动显示振动变化，比较强弱还要固定听音位置。",'tone','同鼓面轻重',200,200,0,2],
    ["sk8u-standard-tone","按标准音比较琴弦频率的偏差","调音师将琴弦发出的声音与标准音比较，关注音调是否相符。",'tone','调音对照',440,436],
    ["sk8u-wave-pattern","用音调和响度相近的波形解释音色差异","音叉和不同乐器的波形并列，提示声音还可以用音色来区分。",'tone','音色线索',400,400,2],
    ["sk8u-index-sound","从索引续表区分音调与音色的英文对应","索引续表列出音调、音色等声学名词，查找时需横向核对相同行。",'tone','pitch 与 timbre',220,440,1],
    ["jiaoke8-upper-amplitude","比较同一音叉轻重敲击时的振幅","轻击和重击的波形对照帮助辨认声音强弱。",'tone','音叉振幅',440,440,0,3],
    ["jiaoke8-upper-timbre","在音调和响度相近时分辨乐器音色","本页把竹笛、二胡和扬琴的波形并列比较。",'tone','相同基频',300,300,2],
    ["jiaoke8-upper-octave","由同唱名的频率辨别是否同高","手机观察和练习要求比较不同乐音的波形特征。",'tone','比较倍频',220,440],
    ["jiaoke8-upper-strings","用频率记录评价四弦琴的调音结果","自制四弦琴的作品说明列出预期效果并要求交流改进。",'tone','目标与实测',330,322],
    ["jiaoke8-upper-index","借词条页码区别音调与音色的首次出现位置","中英文索引在音调与音色两个词条后分别列出页码。",'tone','两支音叉',440,220],
    ["sk8u-comb-frequency","从相同时间内的振动次数比较音调","卡片与梳齿的情境说明声音高低和振动快慢有关，频率可用赫兹表示。",'freq',600,2],
    ["jiaoke8-upper-freq","用振动次数和时间计算频率","频率定义把声源振动次数和用时联系起来。",'freq',960,4],
    ["jiaoke8-upper-cycles","在同一时间标尺上数完整波形","教材把音调高低与波形的疏密及振动频率相联系。",'freq',6,20,1000],
    ["compare-complete-swing-times-before-extending-a-pendulum-observation","先核同一摆的完整用时，再判断结论能推多远","印刷第4页以伽利略观察吊灯的摆动为例，说明从观察提出物理问题并引出摆的等时性。",'freq',2,4],
    ["sk8u-wave-scales","核对声波记录的时间刻度再比较高低","章末的两幅波形引导学生把可听差异与可见曲线联系起来。",'freq',6,40,1000],
    ["distinguish-below-audible-and-above-audible-sound-from-sound-that-is-simply-weak","用频率范围区分次声、可听声和超声","人的常用可听频率范围约为 20 至 20000 赫兹，实际因人而异。低于此范围常称次声，高于此范围称超声。某声音也可能处在常用范围内但太弱，不能只凭人耳听不见判定其类别。",'hearing',4],
    ["separate-detection-of-a-sound-signal-from-identification-of-its-source","区别声信号的检出与声源的确认","远距离信号可携带信息。几个不同事件都可能产生相似波动时，还要结合多地观测和独立记录检验来源。",'hearing',0],
    ["eight-upper-sound-intersect-two-hearing-ranges-in-a-paper-signal-table","用两条听觉范围筛出共同或独有的频率","甲的既定上限是 20000 Hz，25000 Hz 超过它。装置和乙的记录指出该频率的声仍存在。",'hearing',2],
    ["sk8u-overlapping-hearing","按动物听觉图找出两类对象都能听到的声音","听觉范围图同时列出不同动物可听声音的下界和上界，读图应核对对象。",'hearing',3],
    ["sk8u-wing-rate","把翅膀每秒振动次数与可听范围相比较","课末练习列举不同小动物翅膀振动的频率，可用数字解释声音的差异。",'hearing',0],
    ["jiaoke8-upper-hearing","从频率区间筛选共同听到的声音","听觉范围图列出人和多种动物能感知的频率区间。",'hearing',1,1],
    ["jiaoke8-upper-ultra","用频率界线区别超声和次声","本页介绍超声与次声的频率范围及动物的应用。",'hearing',3]
  ],{vibrating,medium,pulseSound,tone,freq,hearing});
  const echo=(n,c=340,q=0)=>['同一路径原路返回。拖动脉冲进度，分别读单程和全程。'+(q===1?'本题时差需大于 0.10 s。':q===2?'本题时差至少 0.10 s。':'示意比例随总路程归一。'),[R('往返用时',.01,1,n,'s',.01),R('传播进度',0,100,65,'%'),C('声速',['340 m/s','1500 m/s'],c===340?0:1)],([t,f,k])=>{
    const v=k?1500:340,d=t*v/2;
    return [head('单程 '+round(d)+' m · 全程 '+round(2*d)+' m')+rect(303,42,23,111,slate,3)+
      arrow(44,68,300,68,blue,2)+arrow(300,130,44,130,teal,2)+line(45,47,45,148,ink,5)+
      pin(45+255*(1-abs(50-f)/50),f>50?130:68)+tag(180,98,round(t*f/100,4)+' s')+track(1,f,100),
      '已走 '+round(2*d*f/100)+' m。'+(q?(q===1?t>.1:t>=.1)?'达到分辨要求。':'有反射，未达到分辨要求。':'单程距离 = 声速 × 往返时间 ÷ 2。')];
  }];
  const propagation=(v,d,t)=>['调节同一距离，改变传播速度，比较到达时间。距离保持不变时，速度大的先到。',[R('共同路程',d/2,d*2,d,'m',d/10),R('乙速度',t-10,t+10,t,'m/s')],([a,b])=>[
    head('同程 · '+round(a)+' m')+repeat(2,i=>{const y=67+58*i,u=i?b:v;return rect(28,y,293*Math.min(v,b)/u,16,i?sea:teal,3)+words(182,y+36,u+' m/s · '+round(a/u,4)+' s')})+track(1,b-t+10,20),
    '甲乙到达时间相差 '+round(abs(a/v-a/b),5)+' s。']];
  const decibel=(a,b)=>['两处声音等级记录，统一用 dB。调整读数与测点位置，核对差值和比较条件。',[R('甲读数',30,90,a,'dB'),R('乙读数',30,90,b,'dB'),C('测点',['相同','改变位置'])],([a,b,k])=>[
    head('声级读数 · 非线性强度倍数')+repeat(2,i=>{const v=i?b:a;return rect(40,55+i*56,3*v,17,i?teal:clay,3)+words(180,94+i*56,label(i)+' '+v+' dB'+(i&&k?' · 已移位':''))})+track(1,b-30,60),
    '两次相差 '+abs(a-b)+' dB。'+(k?'测点变了，不能单独归因于声源变化。':'还要确认其他测试条件相同。')]];
  const noise=(name,p)=>['沿'+name+'的路径选择干预位置。比较源强、传播阻隔及耳边保护。虚拟刻度只作定性比较，监测屏单独打开不会削弱传播。',[C('干预',['无','源头减弱','加屏障','接收端保护'],p),C('显示屏',['关闭','监测'],1),C('缝隙',['封好','有缝'])],([k,z,g])=>{
    const a=k===1?.6:1,b=k===2?g?.77:.45:1,d=k===3?.45:1;
    return [head(name+' · '+(z?'接收示意值 '+round(100*a*b*d):'未显示'))+rect(25,70,35,55,slate,4)+wave(61,98,97,27*a,3)+wave(178,98,106,27*a*b,3)+
      (k===2?line(168,51,168,g?91:141,earth,7):'')+person(312,140,teal,1.7)+(k===3?dot(302,84,9,orange):'')+
      words(175,153,g?'假设存在漏声通道':'假设边界完好',245)+choose(['无','声源','路径','接收端'],k,0),
      ['当前无降噪措施。','改变发声端。','屏障改变传播，缝隙会削弱效果。','作用在接收端。'][k]+(z?'开启监测只显示读数。':'关掉显示屏不改变传播。')];
  }];
  const signal=(name,route,k=0)=>{const labels=route.split('→');
    return ['追踪'+name+'中的信号。选定环节后切断其输出，再定位最后能正常接收到的节点。',[C('节点',labels,k),C('状态',['正常','中断输出'])],([j,z])=>[
      head(name)+repeat(labels.length,i=>{
        const w=330/labels.length,x=15+w*(i+.5),v=i<=j||!z;
        return (i<1?'':vector(x-w+13,80,w-26,0,v?teal:fog))+
          tap(0,i,dot(x,80,16,v?i===j?gold:teal:fog,slate,1)+words(x,85,i+1,24,i===j?ink:paper)+words(x,122,labels[i],w-4,v?ink:slate));
      })+choose(['正常','中断输出'],z,1),
      '第 '+(j+1)+' 站为'+labels[j]+'。'+(z?j===labels.length-1?'末端仍有输入，但没有输出。':'从这里向后，不再传到'+labels[j+1]+'。':j===0?'这是信息起点。':'上一环节是'+labels[j-1]+'。')]];
  };
  const radio=(q)=>['信号沿地面 A、卫星、地面 B 依次传播，取传播速度 300000 km/s。只计传播延迟。',[R('上行',12000,48000,36000,'km',1000),R('下行',12000,48000,36000,'km',1000),R('进度',0,100,q?75:25,'%')],([a,b,t])=>{
    const p=t*(a+b)/100,f=p<=a?p/a:1+(p-a)/b;
    return [stars()+path('M0 170Q180 72 360 170V200H0Z',ocean)+path('M43 141L180 32L317 141','none',sea,2)+rect(145,24,70,16,slate,2,sea)+rect(171,14,18,36,snow)+
      pin(43+137*f,32+109*abs(1-f),orange)+words(64,111,'A',24,paper)+words(296,111,'B',24,paper)+tag(180,93,round(p/300000,4)+' s')+track(2,t,100),
      '总路程 '+(a+b)+' km，合计 '+round((a+b)/300000,4)+' s。'+(p<=a?'正在上行或已到卫星。':t<100?'正在下行。':'已抵达 B。')];
  }];
  const lengthWave=q=>['横轴为距离。观察相邻波峰的间距，再用波速与频率求波长。'+(q===0?'真空光速取 3×10⁸ m/s。':''),[R('频率',q===0?300:1,q===0?900:8,q===0?600:q===1?2:4,q===0?'MHz':'Hz',q===0?50:1),...(q===0?[]:[R('波速',1,10,q===1?10:2,'m/s')])],([n,v=300])=>{
    const w=v/n;
    return [head('每格 '+round(w/2,4)+' m')+frame(29,63,302,87,8,4)+wave(29,106,302,36,4)+arrows(48,55,123.5,55,rose)+track(0,n-(q?1:300),q?7:600),
      '一个周期前进一个波长，λ = v / f ≈ '+round(w,5)+' m。图随波长缩放。'];
  }];
  register([
    ["sound-reflection-delay","用回声往返时间估算距离","回声所用时间包括声到反射物、再返回接收处的两段路程。发射和接收在同一位置时，目标距离是总路程的一半。",'echo',.5],
    ["test-echo-separation-using-round-trip-travel-time","用往返时间判断反射声能否与原声分开听到","在直达声起点与接收位置足够接近的模型中，到墙面再返回的传播路程约为墙距的两倍。返回很快时，反射声仍然存在，两次声音却可能合在一起。判断时要说明采用的声速和时延条件。",'echo',.07,340,1],
    ["distinguish-the-presence-of-a-reflection-from-a-separately-heard-echo","区分反射仍存在与人是否听成两个声音","页末反射段比较原声和反射声的时间间隔，根据能否分辨讲清有反射不一定能听成两个声音。",'echo',.06,340,2],
    ["sk8u-echo-time","从日常回声的往返记录求单程距离","教材介绍动物借返回的声音感知环境，读往返时间时要分出两个路段。",'echo',.3],
    ["jiaoke8-upper-echo","由原声和回声的时间差还原到墙的距离","回音壁和山崖回声说明声音遇到障碍物会反射。",'echo',.4],
    ["jiaoke8-upper-reflection","用回声往返时间比较水深","本页以超声的反射应用说明怎样取得物体的位置资料。",'echo',.04,1500],
    ["separate-using-an-echo-to-infer-an-object-from-using-sound-to-transfer-energy","从用途判断声携带的信息或传给物体的能量","回波的来时、强弱或形状可用来估计边界的位置等信息。声音传播也伴随能量传递，达到一定条件可以使物体明显振动或改变介质状态。一个过程中可同时存在两者，但应用的主要任务可以不同。",'echo',.02,1500],
    ["sk8u-circular-wall","用声波反射解释回音壁的传声现象","古代建筑栏目配图对照圆形围墙的整体形状和墙面细节。",'echo',.08],
    ["eight-upper-sound-use-the-medium-and-temperature-columns-before-comparing-travel-time","先用介质、温度选表格行，再比较同程用时","甲和乙的材料相同，温度不同。乙和丙适合比较介质差别，不适合拿来说明同种气体的温度影响。",'propagation',331,331,346],
    ["compare-sound-level-readings-with-the-same-distance-settings-and-background","保持位置、运行状态与背景一致再比较分贝变化","比较声音强弱可在同一装置、距离和同类背景下记录分贝。分贝并非普通线性大小刻度；本阶段可用同测量条件下的读数比较哪项更大或变化多少分贝。背景声接近待测信号时，单个读数不足以区分来源。",'decibel',65,58],
    ["sk8u-decibel-row","读声音强弱表时核对数值单位","材料用分贝记录不同声音的强弱，读表应将声源和同一行的数值对应。",'decibel',50,62],
    ["jiaoke8-upper-levels","按分贝读数比较声音强弱等级","声音强弱等级表把日常情景和分贝数对应起来。",'decibel',65,48],
    ["classify-noise-controls-by-whether-they-act-at-the-source-path-or-listener","把降噪措施按作用在声源、路径或受声处逐项分类","噪声控制可从三处入手：减少声源振动或发声，阻碍传播，或者保护受声者。考虑声源、传输通道与实际受影响的人，便能判定措施作用位置，也能说明它保护的是少数人还是整个区域。",'noise','播放器',1],
    ["isolate-an-air-gap-in-a-model-by-sealing-it-without-changing-the-wall-material","在隔音模型中用封缝对照检查漏声路径","声音可能通过围护材料，也可能经缝隙传到外面。若想检验缝隙贡献，只封堵可疑缝并保持材料、声源和测点不变，反复比较。接缝尺寸和紧密程度会影响实际性能。",'noise','箱体与盖板',2],
    ["eight-upper-sound-distinguish-a-noise-display-from-an-intervention-that-reduces-the-noise","把记录噪声的设备和真正改变声音的措施分开","两类声音都进入耳朵，完全只在接收处屏蔽会一起影响。检查外声入口才明确针对题设的干扰来源。",'noise','窗外到教室',2],
    ["model-sound-requirement","把隔音需要写成能检验的模型目标","给隔音房间模型提出要求时，先辨清要保护的接收位置，再约定用哪一项前后对比说明效果。",'noise','教室到走廊',2],
    ["sk8u-noise-context","区分噪声来源和它对听者活动的影响","飞机、工地和车辆的配图提示可按来源分类，也可以结合场合讨论影响。",'noise','道路鸣笛',1],
    ["sk8u-meter-sign","区分记录噪声的设备和减少声音的措施","监测屏与禁止鸣笛标志并列，提示读数显示和改变发声行为有不同作用。",'noise','路边监测',0],
    ["sk8u-train-noise","按车外和车内区分列车降噪材料的作用","高速列车材料分别说明外形、隔声和吸声措施对车内声音环境的影响。",'noise','车厢隔音',2],
    ["jiaoke8-upper-quiet","把减噪办法放回声音传播的不同环节","课文沿声源、传播和人耳三个环节介绍减少噪声的办法。",'noise','课桌脚碰撞',1],
    ["use-vacuum-wave-speed-to-relate-frequency-and-wavelength","在真空中用相同波速对应电磁波的频率和波长","电磁波可在真空中传播，真空速度约为 3×10⁸ m/s。稳定周期信号的波速等于波长乘频率，因此同在真空时频率越高、波长越短。进入其他介质后传播速度可能改变。",'lengthWave',0],
    ["suke9-lower-wavelength","用相邻波峰间距辨认波长","绳波图把波源的振动次数与空间中的完整波形联系起来。",'lengthWave',1],
    ["suke9-lower-wave-product","把波速、频率和波长对应到同一列数据","波的传播关系式说明波速等于频率与波长的乘积。",'lengthWave',2],
    ["estimate-satellite-link-delay-from-the-complete-signal-path","用卫星上、下行完整路径估计传播延时","卫星中继的信号至少经过上行和下行。传播时间用路径总长度除以相应波速估计；一次返回还需计回程。距离给出传播部分，实际通信延时还取决于接收处理和其他设备。",'radio',0],
    ["suke9-lower-relay-time","从卫星通信图合计信号传播路程","通信卫星中继示意图包含上行和下行两段路径。",'radio',1],
    ["trace-groove-and-stylus-motion-from-stored-shape-to-playback-sound","沿沟槽、唱针和发声体追踪录音重放","唱片以沟槽的形状记录声音。转动时，唱针沿沟槽行进，随沟槽的起伏产生相应振动，这些振动经过播放装置转为可传播的声音。形状记录可在唱片静止时保留，重放需要把记录重新转为振动。",'signal','机械重放','沟槽→唱针振动→发声体→空气',1],
    ["distinguish-choosing-a-radio-signal-from-reproducing-its-audio","给接收广播的选择、恢复和播放分别定位","接收端可以同时收到多种来波。各个功能先后处理不同问题，选择电台、取出携带的声音信息和让扬声器响起来需要分别理解。",'signal','选台与播放','接收信号→选频→解调→扬声器',1],
    ["suke9-lower-wireless","区分通信内容与电磁波载体","章首列举广播、电视和手机，用不同场景引出无线通信。",'signal','天气预报','预报内容→发射端→电磁波→接收机',0],
    ["suke9-lower-telescope","从射电望远镜图辨认接收任务","中国天眼的反射面和馈源舱图说明望远镜可以接收射电信号。",'signal','射电观测','天体→射电信号→望远镜→记录',2],
    ["trace-a-signal-from-encoding-through-a-carrier-to-a-receiver","沿发送、载波和接收还原追踪无线通信信号","无线通信可把声音或数据转换为电信号并加载到电磁波上，由天线辐射。接收端再选择所需信号并还原信息。收到某频段电磁波不等于成功还原内容，干扰、强度和接收设置也影响结果。",'signal','无线广播','话筒→发射机→电磁波→接收机',2],
    ["distinguish-receiving-astronomical-radio-waves-from-sending-a-message","沿信号方向识别射电观测与通信中的装置作用","可先给路径的起点、终点标上箭头。射电观测中的来波来自天体，通信的发射端也可以主动产生信号，两类任务的信号起点不同。",'signal','接收天体信号','天体→电磁波→射电天线→数据',2],
    ["separate-magnetic-write-retention-and-inductive-readout","按录音、保存和放音分清磁带中的信号转换","录音时变化电流驱动录音磁头，在经过的磁粉上留下不同的磁化状态。磁带靠能保持磁性的颗粒保存变化。放音时这些状态依次经过放音磁头，使磁头产生变化的感应电流。",'signal','磁记录重放','磁带记录→读出信号→扬声器',0],
    ["suke9-lower-gesture","区分信号形式与约定的含义","举手和古代传讯的例子说明动作或图像可以承载信息。",'signal','脉冲指令','开始约定→电脉冲→无线电波→接收端',2],
    ["suke9-lower-wired","辨认有线传讯的发送端与接收端","电报机和电话机图展示信息可以借助电流的变化传递。",'signal','隔板灯光','发送人→灯光→接收人',2],
    ["suke9-lower-barcode","辨认条码编码和物流数据库各自的作用","快递分拣实例把可读图案、编码数字与查询结果联系起来。",'signal','物流编号','条码读取→无线传输→数据库→返回结果',1],
    ["suke9-lower-handset","区分电话中两次方向相反的转换","传统电话原理图用话筒和听筒展示振动与电信号的关系。",'signal','有线通话','声音→话筒→电信号→听筒',1],
    ["suke9-lower-sensor","区分道路图像和带有时间的路况信号","练习中的汽车图以周围信息采集为例，需关注数据内容与时效。",'signal','路况视频','摄像头→时间标记→光信号→终端',2],
    ["suke9-lower-remote","区分遥控信号与玩具运动所需的能量","遥控玩具车图可把遥控指令的传递和车轮驱动分开讨论。",'signal','玩具指令','遥控端→无线指令→接收端→执行器',1],
    ["suke9-lower-space-link","从天地通话资料区分中继与内容制作","资料介绍中继卫星传递天地通话与太空授课信息。",'signal','天地课堂','画面采集→上行→中继卫星→地面接收',2],
    ["suke9-lower-convert","沿光纤通信链核对两端信号转换","光纤通信一端把电信号转为光信号，另一端完成相反转换。",'signal','光纤链路','电信号→光发射→光纤→光接收',2],
    ["suke9-lower-comm-map","按载体和通道整理通信概念图","章末结构图用不同分支整理电磁波的特征与通信应用。",'signal','有线通道','光发送端→光导纤维→接收终端',1],
    ["suke9-lower-network","用蜂窝布局图区分终端与转发节点","通信基站示意图把覆盖区域、基站与移动终端分开。",'signal','蜂窝通信','手机甲→甲基站→传输网→乙基站→手机乙',1],
    ["jiaoke8-upper-speech","区分收录声音和识别语句含义","语音识别材料说明声音信息在智能生活中的应用。",'signal','语音处理','话音→录音→识别→转写文字',2]
  ],{echo,propagation,decibel,noise,signal,radio,lengthWave});
  const polarity=(a,b)=>['选择两球的电荷状态。箭头表示相互作用方向。中性轻球可因电荷重新分布受到吸引。',[C('甲',['正','负','中性'],a),C('乙',['正','负','中性'],b),R('间距',1,4,2,'格')],([x,y,d])=>{
    const s=x===2&&y===2?0:x===y?1:-1;
    return [head(s===1?'相互排斥':s===-1?'相互吸引':'没有静电力示意')+repeat(2,i=>{
      const n=i?y:x,u=180+(i?1:-1)*(63+d*11);
      return line(u,48,u,100,slate,1.5)+dot(u,100,30,[peach,sky,fog][n],slate,2)+words(u,107,['+','−','0'][n],39,ink,24)+vector(u+(i?1:-1)*33*s,100,(i?1:-1)*s*28/d,0);
    })+track(2,d-1,3),s===1?'已知带电物体间的排斥支持同号。':s===-1?'吸引还可能涉及中性物体，不能单凭吸引断定异号。':'两者未带净电荷。'];
  }];
  const atom=(q,n=6)=>['示意原子核和电子数，核内质子数固定为 6。调整核外电子数与核内中子数，比较电荷和核子总数。图中轨道仅用于计数。',[R('电子',4,8,q,'个'),R('中子',6,8,n,'个')],([e,m])=>[
    stars()+oval(110,85,81,65,'none',slate,1)+repeat(6+m,i=>dot(110+(i%4-1.5)*14,85+(Math.floor(i/4)-1.5)*14,7,i<6?orange:fog,ink,1))+
      repeat(e,i=>dot(110+81*cos(i*360/e),85+65*sin(i*360/e),6,sea,ice,1))+tag(269,43,'质子 6',131,peach)+tag(269,83,'中子 '+m,131)+tag(269,123,'电子 '+e,131,sky)+track(0,e-4,4),
      '核子 '+(6+m)+' 个，净电荷相当于 '+(6-e)+' 个正元电荷。'+(e<6?'失电子显正电。':e>6?'得电子显负电。':'正负电荷相抵。')]];
  const direction=q=>['简化金属外电路，切换极性和通断。上排表示约定电流，下排为自由电子的定向移动。',[C('电源',['左正右负','左负右正'],q),sw('电路',1)],([k,s])=>{
    const d=k?-1:1;
    return [head('约定电流与电子漂移')+rect(52,67,256,66,ice,9,slate)+repeat(2,i=>{const x=30+300*i;return tag(x,100,i===k?'+':'−',40,i===k?peach:sky)+vector(180-(i?-1:1)*d*81,85+i*30,(i?-1:1)*d*s*162,0,i?blue:rose)})+choose(['左正','右正'],k,0),
      s?'约定电流向'+(k?'左':'右')+'，金属自由电子定向移向'+(k?'右':'左')+'。':'断路，无持续定向电流。'];
  }];
  const ac=(f,t)=>['正弦电流，从正峰开始，观察完整周期。图中为前两个周期和窗口内的指针位置。',[R('频率',1,60,f,'Hz'),R('总时长',1,5,t,'s'),R('游标',0,2,1,'周期',.05)],([n,a,m])=>[
    head('正弦波 · 局部示意')+frame(29,47,302,89,8,4)+wave(29,91,302,41,2,90)+pin(29+m*151,91-41*cos(m*360))+track(2,m,2),
    '窗口内第 '+round(m/n,5)+' s，瞬时方向'+(abs(cos(m*360))<1e-6?'正换向':cos(m*360)>0?'为正':'为负')+'。全程 '+a*n+' 周期，共换向 '+2*a*n+' 次。']];
  const led=q=>['理想低压信号模型。选择电流方向，观察两个反向指示支路的通断；已假定器件和限流正常。',[C('信号方向',['正向','反向','无电流'],q),C('观察',['反向双灯','只看甲'])],([k,z])=>[
    head('甲、乙各响应一个方向')+repeat(z?1:2,i=>wire(62,72+56*i,298,72+56*i,k===i)+lamp(180,72+56*i,i===k,16)+words(40,77+56*i,label(i))+vector(i?273:229,72+56*i,i?-42:42,0,ink))+
      choose(['正向','反向','无电流'],k,0),k===0?'甲亮，对应正向。':z?'只见甲不亮，反向与没有电流都可能。':k===1?'乙亮，对应反向。':'两灯都不亮。']];
  const sensor=(name,q)=>['模拟'+name+'，从被测量、传感器信号到输出依次核对。用滑杆让信号跨过阈值。这里采用线性标定。',[R(q?'水位':'温度',0,50,q?24:26,q?'cm':'℃'),R('阈值',5,45,30,q?'cm':'℃')],([a,t])=>[
    head('检测 → 判断 → 执行')+rect(37,52,79,105,ice,2,slate)+rect(40,155-a*2,73,2*a,q?sea:orange,2)+line(31,155-t*2,122,155-t*2,rose,2,'4 3')+
      tag(180,87,round(a*.1)+' V',98)+vector(144,123,68,0)+wheel(282,105,36,a>=t?a*11:0)+tag(279,155,a>=t?'启动':'等待')+track(0,a,50,32,184,296),
    '被测'+(q?'高度 '+a+' cm':'温度 '+a+' ℃')+'，信号 '+round(a*.1)+' V，'+(a>=t?'达到阈值，驱动执行器。':'低于阈值，不启动。')]];
  const ir=q=>['热图使用伪彩色。移动探测点，在不同相对温度区域查看显示颜色与读数。切换到可见光图作对照。',[R('位置',0,8,q,'格'),C('视图',['红外编码','可见光'])],([n,k])=>{
    const T=[22,26,33,40,48,44,35,29,23];
    return [head(k?'可见光 · 白色表面':'蓝色较低 · 橙色较高')+rect(27,49,306,94,paper,5,slate)+repeat(9,i=>rect(31+i*33,54,33,84,k?ivory:T[i]>38?orange:T[i]>28?sand:blue,0))+
      pin(47+n*33,102)+track(0,n,8,47,175,264),k?'表面在可见光下呈白色，不能由白色直接读出温度。':'第 '+n+' 格对应 '+T[n]+' ℃。显示色用于编码温度，并非表面真实色。'];
  }];
  const field=q=>['示意物体摩擦转移电子后对中性轻屑的吸引，调节残余电荷与距离。仅演示趋势。',[R('带电程度',0,5,3,'格'),R('距离',1,4,q,'格')],([n,d])=>[
    head('静电吸引 · 轻屑仍可电中性')+rect(55,49,250,22,sky,5,blue)+repeat(n,i=>words(90+i*42,65,'−',23))+deck(149)+repeat(8,i=>place(78+i*28,144-63*n/5/d*abs(cos(i*61)),rect(-4,-3,10,6,sand,1,earth),1,i*78))+track(0,n,5),
    n?'带电物体可吸引中性轻屑。'+(d===1?'距离较小，作用相对明显。':'拉远后吸引作用减弱。'):'未显示净电荷，模型中轻屑不再被吸起。']];
  register([
    ["infer-static-charge-from-repulsion-with-a-known-test-object","用已知电荷和排斥区分静电证据","同种电荷相斥，异种电荷相吸。带电物体也能因电荷重新分布而吸引总体不带电的轻小物体。用已知带电参考物检验时，明确排斥比单独看到吸引更能区分电性。",'polarity',0,0],
    ["suke8-lower-charged","从两个轻球的偏转辨别带电相互作用","本节用带电物体间靠近或远离的现象研究电荷的相互作用。",'polarity',0,1],
    ["suke8-lower-sign","用电荷正负约定判断另一带电体","本页说明了两种电荷的名称与相互作用规律。",'polarity',1,1],
    ["distinguish-an-atomic-model-from-a-charge-transfer-sketch","用两张模型图区分原子的核外电子和摩擦时实际转移的粒子","原子核位于原子中心并带正电，电子在核外。两种材料摩擦时，少量电子可能从一种材料转到另一种，原子核仍在各自的材料中。图中的“＋”可以表示净电性，要先看图例再解释。",'atom',6],
    ["suke8-lower-electrons","按电子转移方向判断摩擦后的带电情况","本页用电子在物体之间转移解释摩擦起电的原因。",'atom',5],
    ["suke8-lower-nucleon","从示意图数清质子和中子","本页把原子内部的质子和中子归在核子这一类。",'atom',6,7],
    ["jiaoke8-upper-nucleus","从结构图辨清原子核与核外电子","本页借原子核式结构模型介绍微观世界的研究。",'atom',6,8],
    ["follow-conventional-current-and-electron-motion-in-a-metallic-dc-path","分清常规电流方向与金属电子定向移动方向","外电路的约定电流方向从电源正极经负载到负极。在金属导线中主要可移动带电粒子为负电子，其定向移动方向与约定电流相反。此规则按闭合路径和物质类型使用，不是所有材料都只靠电子传流。",'direction',0],
    ["suke9-upper-current-convention","区分约定电流方向与电子移动方向","本页说明电流的单位及直流电源外部电流方向的约定。",'direction',1],
    ["count-current-direction-changes-from-complete-ac-cycles","按完整波形周期求交变电流换向次数","题中正负半周交替的交流每个完整周期有两次换向。从同一个非零相位开始统计，完整经过一周期便回到相同相位。若频率为50 Hz，一秒 50 个周期，合计 100 次换向。",'ac',50,1],
    ["suke9-lower-frequency","区分交变电流的周期数与换向数","交变电流的频率按每秒完整周期数表示，方向变化需另计。",'ac',20,5],
    ["infer-source-current-reversal-with-oppositely-wired-indicators","用反向并联的两个指示灯检验电流是否换向","低压教具中的两个发光二极管以相反方向并联。持续摇动时两灯轮流发光，说明给两灯供电的电流反复换向。若一灯始终未亮，还需要检查其极性、连接与发光门槛。",'led',1],
    ["bound-current-direction-evidence-from-a-single-led-indicator","用单只指示灯的亮与不亮判断电流方向证据","第45页图15.2-4并列发光二极管正向发光和反向不发光的两个状态，正文明确它的单向导电性。",'led',0],
    ["suke9-upper-sensor-input","从生活情境辨认自动开关的输入条件","新型开关的示例表按感知条件介绍不同的自动控制方式。",'sensor','温控风扇',0],
    ["suke9-upper-float-indicator","读液面位置和电表示数对应表","液面示意图用浮标位置与电阻变化把液面高度转成电表信息。",'sensor','浮标水位',1],
    ["suke9-lower-relay","从功能图区分控制信号与受控输出","继电器示意图可按控制部分和工作部分分块理解。",'sensor','温度驱动风扇',0],
    ["suke9-lower-greenhouse","辨认大棚环境控制模型的目标量","跨学科案例从植物生长环境提取需要监测的物理量。",'sensor','棚内空气温度',0],
    ["suke9-lower-control","把环境信息传递分成检测、判断和执行","液面控制模型用框图标出信息进入控制器和动作输出的方向。",'sensor','液位测量',1],
    ["read-an-infrared-image-colour-as-a-code-for-a-reported-temperature","按图例读取红外图的色彩编码与温度资料","第83页图3-44为红外热成像图，正文将图像所用的红外测量与物体温度关联。题面是两个常温物件的模拟图，不给医疗用途或操作。",'ir',4],
    ["suke9-lower-spectrum","在电磁波谱上核对波段与应用","电磁波谱和热像资料展示可见光范围以外的信息。",'ir',2],
    ["decide-whether-to-retain-or-dissipate-static-charge-for-a-purpose","按用途判断应保留静电吸附还是及时移走电荷","带电物体可吸引轻小物体。有的装置利用这种效果收集细屑，有的工作场合则需要用专用装置及时释放积累的电荷。比较静电贡献时，应让两次测试的材料、距离和试样相同。",'field',1],
    ["suke8-lower-amber","将古籍中的吸屑描写对应到静电现象","教材解释了古代记载中摩擦后的物体吸引草屑的情景。",'field',2],
    ["suke8-lower-leaves","用同种电荷排斥解释验电器张角","练习中的验电器标出了金属小球、金属杆和金属箔片。",'foil',0],
    ["tell-a-brief-charge-transfer-from-a-sustained-current-with-a-source-and-a-closed-path","用读数是否持续区分短时电荷转移与闭路电流","图 15.2-1 对照带电和未带电的两个验电器。用金属棒连通后，验电器示意电荷发生短时转移，原页接着追问怎样使电荷持续流动。",'foil',1],
    ["bound-a-binary-indicator-claim-by-the-information-it-shows","从亮灭两种提示判断仪表能提供多少信息","指示现象与连续刻度读数提供的信息量不同。题中只讨论理想显示模型，亮或灭不能代替精确的数值测量。",'threshold'],
    ["select-a-temperature-sensitive-resistor-from-the-direction-of-a-fixed-voltage-current-reading","让电流读数按指定方向随温度变化，选择合适材料","复习第 8 题给出电池、电流表与温敏材料的低压串联示意，要求在表上读出升温和降温方向，并据此选择温度升高时电阻应增还是应减。",'thermalR']
  ],{polarity,atom,direction,ac,led,sensor,ir,field,
    foil:q=>['两个相同模型验电器，一个带电，一个初始中性。观察电荷重新分布与张角变化。',[R('转移进度',0,100,q?75:0,'%'),R('初始电荷',0,10,8,'格')],([n,a])=>[
      split('甲','乙')+repeat(2,i=>{const x=91+178*i,v=a*(i?n/200:1-n/200);return line(x,65,x,105,ink,3)+dot(x,62,10,gold)+repeat(2,j=>line(x,105,x+(j?1:-1)*6*v,156,clay,4))+words(x,181,round(v)+' 格',122)})+
        (n?line(91,62,269,62,teal,2):''),'两器总电荷 '+a+' 格，箔片同号而排斥。'+(n===100?'达到平衡后不再有持续转移。':'两器张角随转移量变化。')]],
    threshold:()=>['每格 0.02 A，超过 0.30 A 时亮灯。切换连续读数和二值指示，观察能分辨的差别。',[R('格数',0,25,18,'格'),C('读出',['表和灯','仅灯'])],([n,k])=>[
      head('阈值 0.30 A · 超过才亮')+lamp(285,104,n>15,28)+(k?'':ruler(24,120,202,25,1,'',0,5)+pin(24+n*202/25,117))+track(0,n,25),
      k?'只知道是否越过阈值。':'电流 '+round(n*.02)+' A，'+(n>15?'已超过阈值。':'未超过阈值。')]],
    thermalR:()=>['端电压恒为 3 V。比较两种相反温度特性的元件，读出电流变化方向。',[R('温度',0,40,25,'℃'),C('特性',['升温电阻增大','升温电阻减小'])],([n,k])=>{
      const R=x=>k?60-x:20+x;
      return [head('示例电阻 '+R(n)+' Ω')+frame(28,48,304,102,8,4)+path(ids(41).map(i=>(i?'L':'M')+(28+7.6*i)+' '+(150-2000/R(i))).join(''),'none',teal,3)+pin(28+7.6*n,150-2000/R(n))+track(0,n,40),
        '电流 '+round(3000/R(n),1)+' mA，随温度升高而'+(k?'增大。':'减小。')];
    }]
  });
  const lightPath=(name,k=0)=>['追踪'+name+'的光路，切换入射光和观察通道，判断眼睛是否收到反射光。',[C('光源',['发光','熄灭']),C('通道',['畅通','遮住入射','遮住返回'])],([a,b])=>{
    const i=!a&&b!==1,j=i&&b!==2,X=k===2?73:301;
    return [board(navy)+(k===1&&!a?sun(63,49):lamp(63,49,!a,17))+dot(180,127,22,i?ivory:slate)+
      (!a?arrow(82,59,b===1?128:164,b===1?89:114,gold,3):'')+(i?arrow(180+(k===2?-20:20),127,k===2?b===2?122:87:b===2?239:286,k===2?124:b===2?100:69,sea,3):'')+
      oval(X,k===2?124:62,20,11,paper)+dot(X,k===2?124:62,8,j?teal:slate)+
      (b?line(b===1?129:k===2?122:239,b===1?70:k===2?103:79,b===1?129:k===2?122:239,b===1?107:k===2?143:121,rose,6):'')+choose(['畅通','挡入射','挡返回'],b,1),
      j?'入射光到物体后，部分反射光进入眼睛。被照表面并非自身发光。':i?'物体受照，但返回眼睛的通道被挡。':'没有入射光，无法从这条路径看到物体。'];
  }];
  const spectrum=(name,q=0)=>['白光进入棱镜。切换屏距和观察方式，观察不同色光的偏折与原比例重新叠加。七条示意线代表连续光谱中的样本。',[R('屏距',1,5,3,'格'),C('观察',['展开','重新叠加','只看红紫'],q)],([d,k])=>{
    const colors=['#f9574f','#fb983a','#fee546','#3ed17e','#38bfe9','#697efa','#be82f6'],x=207+d*25;
    return [board(navy)+words(185,22,name,280,ice)+path('M76 131L134 30L190 131Z',ocean,sea,2)+line(15,57,103,84,paper,4)+line(103,84,163,84,paper,3)+
      repeat(7,i=>k===2&&i%6?'':line(163,84,x,k===1?113:84+(.013+.07*i)*(x-163),colors[i],2))+
      line(x,47,x,163,fog,2)+(k===1?dot(x,113,11,paper):'')+track(0,d-1,4),
      k===1?'理想重叠装置把各色光按原比例汇合，得到近白色。':'同一棱镜使不同色光偏折程度不同，屏越远，光带越宽。'];
  }];
  const rgb=(r,g,b,desc)=>['加色模型。'+desc+'。左侧分开发光单元，右侧模拟合并后的色块。',[R('红',0,255,r,''),R('绿',0,255,g,''),R('蓝',0,255,b,'')],([a,d,c])=>{
    const color='rgb('+a+','+d+','+c+')',abbr=[a,d,c].every(x=>x===0||x===255)?['黑','蓝','绿','青','红','品红','黄','白'][(a*4+d*2+c)/255]:'自定混色';
    return [board('#0e1e31')+repeat(3,i=>{const v=[a,d,c][i],x=42+43*i;
      return rect(x-16,36,32,87,'rgb('+[0,1,2].map(j=>i===j?v:0).join(',')+')',3,slate)+words(x,151,v,39,paper);
    })+rect(183,27,152,116,color,13,slate,2)+words(261,167,abbr,151,paper,17),
      'RGB = ('+a+', '+d+', '+c+')，合并显示为'+abbr+'。色光叠加与颜料混合规律不同。'];
  }];
  const eye=q=>['教学光路，固定视网膜位置。比较眼球模型的会聚能力，改变附加光焦度，尝试让远处平行光会聚在屏上。',[C('模型',['焦点偏前','恰在屏上','焦点偏后'],q),C('附加镜片',['凹透镜','无','凸透镜'],1)],([k,m])=>{
    const r=145/(1+.15*(m-k)),x=118+r;
    return [board()+oval(192,92,107,69,ice,teal,2)+oval(118,92,13,52,sky,blue,1)+line(263,37,263,147,rose,4)+
      repeat(3,i=>{const y=92+(i-1)*34;return line(15,y,118,y,orange,2)+line(118,y,336,y+(92-y)*218/r,orange,2)})+
      pin(x,92)+tag(211,22,'视网膜位置固定',158)+choose(['凹透镜','无','凸透镜'],m,1),
      '按贴近薄镜的合成焦度示意，焦点'+(m===k?'恰好在屏上。':x<263?'仍落在屏前，需要减弱会聚。':'仍落在屏后，需要增强会聚。')];
  }];
  const mirror=q=>['近轴示意。切换凹、凸镜面，调节平行入射束高度，观察反射方向和虚线延长线。',[C('镜面',['凹面','凸面'],q),R('半束宽',10,36,26,'格')],([k,h])=>[
    board()+line(14,93,340,93,slate,1,'5 4')+path(k?'M239 24Q201 93 239 162':'M201 24Q239 93 201 162','none',blue,5)+
      repeat(2,i=>{const y=(i?1:-1)*h;return vector(23,93+y,197,0,ochre,2)+vector(220,93+y,k?-89:-155,(k?89:-155)*y/96,rose,2)+(k?line(220,93+y,316,93,teal,1,'4 4'):'')})+
      pin(k?316:124,93)+choose(['凹面','凸面'],k,0),k?'反射光发散，反向延长线交在镜后。':'近轴平行光反射后会聚到镜前焦点附近。']];
  const magnify=q=>['显微镜简化视野。调节物镜、目镜倍率，比较两级放大和视野范围。图中方格代表同一标本上的固定间隔。',[C('物镜',['4×','10×','20×','40×'],q),C('目镜',['5×','10×','15×'],1)],([a,b])=>{
    const m=[4,10,20,40][a],v=m*(b+1)*5,w=9+v*.12,n=Math.floor(65/w);
    return [board()+dot(99,94,74,navy,slate,4)+repeat(2*n+1,i=>{const d=(i-n)*w,s=Math.sqrt(65**2-d*d);return line(99+d,94-s,99+d,94+s,teal,1.5)+line(99-s,94+d,99+s,94+d,sea,1.5)})+
      tag(264,58,'物镜 '+m+'×',135)+tag(264,96,'目镜 '+(b+1)*5+'×',135)+tag(264,134,'总倍数 '+v+'×',148,mint),
      '总放大倍数 '+m+' × '+(b+1)*5+' = '+v+'。视野大小按趋势绘制，放大不等于分辨率提高。'];
  }];
  const scope=(name,q)=>['选择观察任务，核对'+name+'的物镜、中间像与目镜。横向仅表示成像顺序。',[C('任务',['近处细小物','远处目标'],q),C('观察段',['物镜','中间实像','目镜'])],([k,j])=>[
    head(k?'折射望远镜':'复合显微镜')+vector(k?20:66,92,0,k?-40:-15,teal)+oval(111,90,9,49,j===0?gold:sky,blue)+vector(225,92,0,k?14:40,j===1?rose:slate)+oval(287,90,8,41,j===2?gold:sky,blue)+oval(333,93,15,9,paper,ink)+dot(330,93,5,ink)+choose(['物镜','实像','目镜'],j,1),
    ['物镜先形成倒立实像。',k?'远处目标形成缩小实像。':'样品形成放大实像。','眼睛靠近目镜，目镜用于观察中间实像。'][j]]];
  const lightDelay=(v,q=0)=>['在'+(q?'光年':'千米')+'尺度上调整两段距离。比较同一时刻收到的光分别来自多早以前。',[R('甲距离',0,2*v,v,q?'万光年':'万千米',q?1:v/10),R('乙距离',0,q?300:2*v,q?250:v/2,q?'万光年':'万千米',q?1:v/10)],([a,b])=>[
    stars()+repeat(2,i=>{const d=i?b:a,w=d*277/(q?300:2*v);return sun(326-w,49+i*68,.63)+vector(326-w,49+i*68,w,0,sea,2)+dot(326,49+i*68,9,teal)+words(180,80+i*68,label(i)+' · '+round(q?d:d/30)+(q?' 万年':' s'),216,paper)})+track(0,a,2*v),
    '传播时间相差约 '+round(abs(a-b)/(q?1:30))+(q?' 万年。':' s。')+(a===b?'两段距离相同。':'同收时，'+(a>b?'甲':'乙')+'更早发出。')]];
  register([
    ["trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction","用从光源到物体再到眼睛的光路解释为什么看得见","非发光物体通常要先受到光照，再把部分光反射到眼睛。光线用带箭头的线示意传播方向。在均匀介质中每一段可按直线画出。光源到物体或物体到观察者之间的路径被遮挡时，接收到的那部分光会变少。",'lightPath','灯与白纸'],
    ["self-light-test","根据光的来源判断发亮物体是否属于光源","有些物体本身发光，有些物体把照到它上面的光反射到眼睛。不能仅凭看上去明亮就判断它是光源。",'lightPath','台灯与纸面'],
    ["sk8u-bright-surfaces","区别发光天体和借光可见的表面","日落、月亮与花园等图片放在一起，引出明亮物体是否自己发光的问题。",'lightPath','月面反光',1],
    ["jiaoke8-upper-luminous","按光从哪里来辨认自身发光的物体","开节用日间阳光和夜晚灯光引入光源。",'lightPath','幕布与追光灯'],
    ["jiaoke8-upper-reflector","从入光与返回方向区分反光片和灯","自行车尾部装置的图解解释了看似发光的现象。",'lightPath','车灯与反光片',2],
    ["explain-why-a-prism-separates-white-light-and-distinguish-dispersion-from-filtering","用不同色光偏折不同解释白光经棱镜分成色带","白光可含多种色光。通过透明棱镜时，不同色光因偏折程度不同而分开，形成色带。这与滤片主要通过某些颜色、减弱其他颜色的作用不同。不含多种成分的入射光不会凭空生成完整可见色带。",'spectrum','棱镜偏折'],
    ["sk8u-rainbow-strip","从白光和色带的对应关系解释色散","棱镜图把入射的太阳光与出射的多种色光画在同一光路上。",'spectrum','太阳光色散'],
    ["sk8u-rainbow-phenomenon","分开描述彩色光带和解释它的来源","图2-7展示白墙上的彩色光带，练习文字还提到人工虹。",'spectrum','观察红紫两端',2],
    ["jiaoke8-upper-spectrum","从棱镜后的彩色光带判断白光组成","雨后彩虹与棱镜分光的插图引出白光色散。",'spectrum','观察连续光带'],
    ["jiaoke8-upper-recombine","追踪分开的色光重新汇合后的颜色","图示给出白光经棱镜分开再由透镜汇合的路线。",'spectrum','色光再合成',1],
    ["predict-the-color-in-overlapping-regions-of-red-green-and-blue-light-on-a-white-screen","用三色光在白屏上的重叠区域判断加色效果","在常见的加色显示模型里，红、绿、蓝是三种基础色光。红和绿在同一位置可呈黄色，绿和蓝可呈青色，红和蓝可呈品红。适当比例的三色同时到达可呈白色。实际颜色还随各束强度和屏面反射特性变化。",'rgb',255,255,0,'对白屏叠加'],
    ["isolate-one-rgb-channel-to-predict-a-display-color-change","固定两种色光亮度，预测屏幕单通道调节的效果","在题设的标准加色模型中，RGB三个值依次控制红、绿、蓝通道。固定两项，只改变一项，可以定位哪一种色光改变。三项满档呈白，红绿满档而蓝为零呈黄。实际显示颜色也受设备设置影响。",'rgb',255,255,255,'调低蓝通道'],
    ["compare-close-up-display-subpixels-with-the-colour-of-an-unresolved-patch","把逐个可见的发光单元和整块显示色分开记录","图4.5-4给出了显微镜下的手机屏幕，正文把显示颜色同红绿蓝三种色光混合联系起来。题面给出固定画面在两种观察尺度下的记录。",'rgb',255,255,0,'比较近看与合并观察'],
    ["match-a-colour-perception-card-to-the-response-pattern-not-to-a-surface-label","用简化视觉响应图解释相近色觉来自不同光输入","图4.5-6与科学说明区比较红、绿、蓝三类响应，明确单路的黄色光和合适比例红绿混合都可能产生相近黄色觉。只读教学图卡。",'rgb',240,220,16,'比较各路相对响应'],
    ["sk8u-colour-screen","辨认彩色屏幕的红绿蓝发光单元","色光混合图及显示屏例子说明几种基色光可组合出多种颜色。",'rgb',255,0,255,'识别三个发光单元'],
    ["jiaoke8-upper-rgb","根据三种色光的开关状态判断重叠区","色光混合图与彩色影子的插图展示红绿蓝三束光。",'rgb',0,255,255,'调节重叠区'],
    ["jiaoke8-upper-show","依据受照区域的光色设计舞台变化","联欢会的舞台设计问题要求运用色光混合知识。",'rgb',255,0,0,'在红色幕面上加入绿光'],
    ["use-a-fixed-retina-screen-model-to-distinguish-front-and-back-focus-and-counteract-it-with-a-lens","在眼睛的固定屏模型中判断焦点偏前偏后及透镜如何调整","在简化模型中，视网膜像固定光屏。来自远处的光若已在屏前会聚，常用凹透镜先让光束适度发散，使整体焦点后移。若光到屏处仍未会聚，可用凸透镜先加强会聚，使焦点前移。真实配镜需要专业测量。",'eye',0],
    ["jiaoke8-upper-front-focus","从远景像落在屏前辨认附加镜片的光学作用","模型图把远处物体的成像点与接收屏位置作比较。",'eye',0],
    ["jiaoke8-upper-survey-rate","按调查总人数计算样本比例并限制结论","调查表示例分别设置人数和总人数等统计栏目。",'eye',0],
    ["choose-convex-or-concave-mirror-by-viewing-field-or-outgoing-beam","从扩展可见范围和改变照明光束区分两种曲面镜用途","凸面镜能使来自较广区域的光进入观察者视线。凹面反射器可在适合的光源位置使反射光较集中。观察范围和照明光束是两种目标。",'mirror',1],
    ["sk8u-curved-mirror","根据平行光反射后的走向辨认曲面镜","凹面镜和凸面镜对比图中，来光平行，反射后的光束分别会聚与发散。",'mirror',0],
    ["compose-objective-and-eyepiece-magnification-in-a-microscope","把显微镜两级放大倍率相乘并检验组合","图5.3-10将物镜、目镜分开标注。第一次形成放大的实像，目镜再放大观察，用两个倍率的乘积核对总放大倍数。",'magnify',2],
    ["jiaoke8-upper-micro","把显微镜两级放大合并成总倍率","显微镜图与观察照片将微小物体和放大后的像并列。",'magnify',2],
    ["compare-the-intermediate-images-in-a-microscope-and-a-refracting-telescope","比较显微镜与折射望远镜的中间实像","在教材的双凸透镜模型中，显微镜物镜先使近处小物体成放大的实像，望远镜物镜先使远景成较小的实像。目镜用来观察各自的中间像。",'scope','显微镜',0],
    ["optics-task-class","按观察距离和成像任务区分常见光学仪器","望远镜、显微镜和照相机都能利用光学元件。先分清是观察远物、看清微小细节还是记录影像，再比较仪器的用途。",'scope','远处计分牌',1],
    ["sk8u-optics-overview","按任务区分观察远处和观察细小结构的仪器","第三章开篇从视野拓展谈到显微镜、望远镜和照相机的用途。",'scope','月面细节',1],
    ["sk8u-visual-angle","对照望远镜图识别物镜和目镜","单筒望远镜图从靠近眼睛的一端和靠近目标的一端分别命名镜片。",'scope','折射望远镜',1],
    ["jiaoke8-upper-distant","从远处风标的观察需求识别望远镜用途","风标的故事将两片透镜组合与观察远处细节联系起来。",'scope','钟楼指针',1],
    ["compare-source-emission-times-from-light-year-distances-at-one-reception-time","在同一接收时刻用光年距离比较发光早晚","光年是距离单位。按题给近似恒定光速模型，一光年的路程对应一年的传播时间。两束光同时到达时，传播路程较长的光发得更早；比较收到的画面不需要把距离误读为天体的年龄。",'lightDelay',16,1],
    ["suke8-lower-lighttime","从日地距离估算光的传播时间","练习要求根据日地距离推算太阳光到达地球所需的时间。",'lightDelay',15000],
    ["suke8-lower-lightyear","由光年辨认星系距离的量纲","宇宙结构层次图和信息栏用光年表示巨大的天体间距离。",'lightDelay',10,1],
    ["jiaoke8-upper-travel-time","从真空光速估算传播时间与介质差别","速度对照给出真空光速及光在水和玻璃中的近似速度。",'lightDelay',90]
  ],{lightPath,spectrum,rgb,eye,mirror,magnify,scope,lightDelay});
  const scales=(name,a,b,u,n,j)=>['读取'+name+'。移动指针，再改变分格数，检查相邻刻度间的增量。',[R('指针格数',0,n,j,'格'),C('细分',['原始','每格再平分'])],([i,k])=>{
    const w=(b-a)/(n*(k+1)),x=27+306*i/(n*(k+1));
    return [head(name+' · '+u)+line(27,103,333,103,slate,2)+repeat(n*(k+1)+1,t=>{
      const z=27+306*t/(n*(k+1));return line(z,103,z,t%(k+1)?110:119,slate,1.5);
    })+words(27,141,a,51)+words(333,141,b,51)+vector(x,58,0,43)+track(0,i,n),'每小格 '+round(w,5)+' '+u+'。从 '+a+' 起向右数 '+i+' 格，读数 '+round(a+i*w,5)+' '+u+'。'];
  }];
  const readRuler=(a,b,l)=>['移动尺上两个端点，用末端读数减起端读数。局部按毫米尺估读到 0.01 cm，末尾零也保留。',[R('左端',0,l/2,a,'cm',.01),R('右端',l/2,l,b,'cm',.01)],([s,t])=>[
    head('读数差 · '+(t-s).toFixed(2)+' cm')+ruler(23,117,314,l<10?l*10:l,l<10?.1:1,'',0,l<10?10:5)+rect(23+314*s/l,76,314*(t-s)/l,36,sand,3,earth)+
      repeat(2,i=>line(23+314*(i?t:s)/l,59,23+314*(i?t:s)/l,122,rose,2))+track(1,t-l/2,l/2),
    t.toFixed(2)+' − '+s.toFixed(2)+' = '+(t-s).toFixed(2)+' cm。'+(l>=10?'全尺图只画厘米主线。':'')]];
  const grouped=(name,n,T,u,k=1)=>['用'+name+'的累计值估算单份结果。改变总量与份数，检查平均数对估读的敏感性。',[R('计入份数',2,n*2,n,'份',2),R('累计量',T/2,T*2,T,u,T/10)],([m,t])=>[
    head(name+' · 共 '+m+' 份')+repeat(m,i=>rect(28+304*i/m,61,Math.max(.5,304/m-1),43,i%2?teal:sea,1))+arrows(28,124,332,124,rose)+words(180,152,round(t)+' '+u)+track(0,m-2,n*2-2),
    '平均每份约 '+round(t/m,5)+' '+u+'。'+(k!==1?k+' 份约 '+round(k*t/m)+' '+u+'。':'')]];
  const average=(name,a,b,c,u,h)=>['保留三次'+name+'原始记录。改变第三条的偏差，比较全部均值与漏掉末次时的结果。',[R('第三次偏移',-h*5,h*5,0,u,h),C('计算',['三次均值','仅前两次'])],([v,k])=>{
    const r=[a,b,round(c+v,5)],avg=sum(r.slice(0,k?2:3))/(k?2:3),Y=n=>94-(n-c)*43/(h*5);
    return [head('均值 '+round(avg,5)+' '+u)+frame(36,44,288,103,8,4)+line(37,Y(avg),324,Y(avg),teal,2,'4 4')+
      repeat(3,i=>pin(70+110*i,Y(r[i]),k&&i===2?fog:rose)+words(70+110*i,161,r[i],87))+track(0,v+5*h,10*h,33,185,294),
      (k?'当前遗漏一次，须说明取舍依据。':'三次求平均可减小部分随机波动。')+'系统偏差不会因平均自动消失。'];
  }];
  const dial=(a,b,c,d)=>['按旋钮的倍率合成阻值。拖动每个旋钮的数字，观察哪一位发生变化。',[a,b,c,d].map((n,i)=>R('×'+10**(3-i),0,9,n,'')),(v)=>[
    head('模拟电阻箱 · Ω')+repeat(4,i=>{const x=48+88*i;return dot(x,92,37,navy)+place(x,92,line(0,-19,0,-32,gold,4),1,v[i]*36)+words(x,99,v[i],28,paper,22)+words(x,155,'×'+10**(3-i),81)}),
    v.map((n,i)=>n*10**(3-i)).join(' + ')+' = '+Number(v.join(''))+' Ω。']];
  const variable=(a,u,v,k)=>['同一个物理量，切换单位后数值变化。改变原始读数，检查换算前后的大小关系。',[R('原读数',a/2,a*2,a,u,a/10),C('显示',[u,v])],([t,z])=>[
    head('1 '+u+' = '+k+' '+v)+bar(33,72,294,t,2*a,teal,fog,26)+tag(180,131,round(t*(z?k:1),6)+' '+(z?v:u),233)+track(0,t-a/2,1.5*a),
    round(t,6)+' '+u+' = '+round(t*k,6)+' '+v+'，改变单位不改变实际大小。']];
  const maxRange=(v,a,u)=>['选择适合一次完整测量的工具，既核对最大值又核对最小分度。',[C('量程',[round(v*.8)+' '+u,round(v*1.2)+' '+u,round(v*2)+' '+u],1),C('分度',[a+' '+u,round(a*2)+' '+u])],([k,d])=>{
    const n=[.8,1.2,2][k];
    return [head('预计 '+v+' '+u+' · 分度应不大于 '+a+' '+u)+rect(29,65,302,57,ice,3,slate)+repeat(d?11:21,i=>line(29+302*i/(d?10:20),66,29+302*i/(d?10:20),88,slate,2))+line(29,111,29+302*Math.min(1,1/n),111,teal,4)+words(180,155,'分度 '+round(a*(1+d))+' '+u+' · 疏密示意图'),
      '量程'+(n<1?'不足':'足够')+'，分度'+(d?'过粗。':'符合。')];
  }];
  const exponent=(a,b)=>['用同一对数刻度轴比较长度。每格表示扩大 10 倍。移动标记后核对相差几个数量级。',[R('甲指数',-12,9,a,''),R('乙指数',-12,9,b,'')],([m,n])=>[
    head('10 的整数次幂 · 米')+ruler(24,105,312,21,1,'',-12,3)+pin(24+312*(m+12)/21,105)+pin(24+312*(n+12)/21,69,blue)+track(1,n+12,21),
    '相差 '+abs(m-n)+' 个数量级，较大值为较小值的 10^'+abs(m-n)+' 倍。']];
  register([
    ["read-a-spring-dynamometer-in-the-measuring-direction","在测量方向上调零，按量程和分度读弹簧测力计","先检查量程和刻度，用实际测量的姿态调零。测力方向要沿测力计轴线，稳定后平视指针。指针卡摩、测前未调零和超量程时应先纠正再测。",'scales','测力计',1,2,'N',4,3],
    ["suke9-upper-index-meter","按中英文索引核对电流表与电压表","物理学名词索引列出电流表、电压表等仪表的英文名称。",'scales','电流表',0,.6,'A',30,12],
    ["suke8-lower-scale","由测力计相邻数字和格数读力","弹簧测力计图上有测量范围和每小格对应的力。",'scales','测力计',2,3,'N',5,2],
    ["jiaoke8-upper-scale","按分度值和零点位置读温标","温度计说明和温度数轴要求辨认量程及标记间隔。",'scales','温标',-10,0,'℃',5,4],
    ["jiaoke8-upper-cylinder","从量筒标记读分度值和液体体积","测量密度之前先读量筒说明并了解测量体积的单位。",'scales','量筒',40,60,'mL',10,3],
    ["suke8-lower-ticks","用刻度间距评价密度计的分辨能力","本页比较玻璃密度计的测量范围和刻度间距并提出改进问题。",'scales','密度计',1,1.1,'g/cm³',5,3],
    ["retain-the-estimated-zero-digit-when-transcribing-a-length-scale-reading","保留长度读数末尾代表估读位的零","图2.2-8和有效数字说明区分刻度上的准确位与后一位估读，刻度正好对齐时估读位也可记0。",'readRuler',0,2.7,5],
    ["sk8u-ruler-edge","从毫米尺起止刻度读出带估读位的长度","本页测量图要求尺边靠近被测物，视线垂直尺面并保留估读位。",'readRuler',0,4,5],
    ["jiaoke8-upper-ruler","从非零刻度起量课本边长","刻度尺图和记录表引导学生读出课本长宽。",'readRuler',1.2,25.8,30],
    ["infer-one-small-length-from-several-identical-parts-without-counting-gaps","把多个同样的小长度合起来测量，再折算一个","若单个尺寸太小，可将多个同样的长度首尾紧接或叠放。量到总长后除以单元数。额外间隙、压扁和含包装都可能改变总长度，折算前要排除这些影响。",'grouped','紧密纸叠',50,5,'mm'],
    ["estimate-unmeasured-lengths-and-times-with-a-calibrated-everyday-reference","用已校准的步长或节拍估测长度和时间","没有合适仪器时，可先在已知长度或时段上校准自己的步长或稳定节拍，再在相似条件下数重复次数，用每次量乘次数。它适合获得近似值。步幅、节奏和起止边界改变会引入误差，记录应说明办法和测得的范围。",'grouped','校准步长',10,6,'m',18],
    ["time-a-pendulum-by-counting-complete-returns-to-the-same-state","用同一方向的返回事件数准摆的完整周期","图1.1-8把小角度摆的一次往返作为一个周期。可以用多次完整往返的总时间求平均周期；从中线起计时还需确认经过的方向。",'grouped','11 次同向经过共 10 周期',10,12,'s'],
    ["sk8u-swing-period","从多个完整摆动估算一次往返用时","记录表同时列出多次往返的总时间和单次往返所需的时间。",'grouped','完整往复',10,16,'s'],
    ["sk8u-paper-stack","从整叠纸的厚度反推单张厚度","测量一张纸厚度的练习引出把细小长度先积累再平均的思路。",'grouped','同规格纸',80,8,'mm'],
    ["suke8-lower-clips","把成组称量换算为单枚平均质量","回形针称量问题提示通过合并多个小物件读取总质量。",'grouped','回形针',40,32,'g'],
    ["jiaoke8-upper-stride","由总步数换算每两步的平均距离","练习让学生利用多步行程估测平均距离。",'grouped','相同步幅',20,13,'m',2],
    ["sk8u-repeat-length","检查多次测量的平均值和遗漏读数","测量表把课本长度、宽度及每列平均值分开，便于核查记录。",'average','卡片宽度',8.12,8.14,8.13,'cm',.01],
    ["jiaoke8-upper-repeat","审查多次测量的均值和异常读数","课文说明估读和误差并介绍多次测量的处理。",'average','纸带长度',15.1,15.3,15.2,'cm',.1],
    ["check-a-stable-reading-against-an-independent-mass-reference","用已知质量核对重复一致的称量读数","科学世界回顾实物曾作质量单位标准，也指出标准实物本身会变化。页内还区分称量前的校准和正式读数。",'average','参考件称量',99.9,100.1,100,'g',.1],
    ["suke9-upper-mean-resistance","按有效读数组数求电阻平均值","伏安法测量表要求由同一导体上的电压和电流计算电阻。",'average','电阻测量',9.8,10.2,10,'Ω',.2],
    ["read-and-set-a-decade-resistance-box-from-its-labeled-multipliers","按旋钮倍率读写电阻箱的设定值","图 16.4-11 给出四档电阻箱的旋钮位置，原题要求用各档标示倍率读出不同阻值并求其最大值。",'dial',1,0,4,7],
    ["suke9-upper-dial-resistor","从倍率与旋钮读数还原电阻箱阻值","电阻箱图示强调根据旋钮位置读出接入的电阻大小。",'dial',1,3,0,4],
    ["pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape","按量程、分度值和形状选长度测量工具","量程是工具允许的最大测量范围，分度值是邻近两条基本刻度间的值。测较长的直边要保证范围足够，测细小差别要选刻度更细的工具，测弯曲外缘还要考虑软尺或转移方法。",'maxRange',300,1,'cm'],
    ["choose-a-cylinder-that-covers-both-readings-and-the-required-graduation","用预计最高液位与最小分度一起选量筒","练习第1题在读数图以外，还指定大概体积并给两种最大量程与分度不同的量筒，要求解释选择。",'maxRange',88,1,'mL'],
    ["jiaoke8-upper-range","按量程和分度值选择长度工具","教材结合伞绳长度和下落高度讨论测量范围与分度值。",'maxRange',42,.1,'cm'],
    ["suke8-lower-limit","根据最大称量和分度值选择衡器","质量测量工具的图文提示最大称量与分度值各有含义。",'tare',500,80,420],
    ["keep-temperature-estimates-and-sensor-results-in-distinct-table-cells","温度估测和测量结果各记一格","表1.1-2在同一对象下设估测和温度计测量两行，表头保留摄氏单位。",'temperature',24,22,'估计与实测'],
    ["compare-duration-scales-before-choosing-a-timing-resolution","统一时间尺度后判断计时记录能区分的差异","科学阅读从眨眼到宇宙年龄比较时间尺度，并用原子钟说明稳定时间基准和精密计时。题内标签均为虚构数据。",'variable',.3,'s','ms',1000],
    ["convert-resistance-prefixes-before-comparing-samples","先统一欧、千欧和兆欧再比较电阻","电阻单位使用不同词头。千欧是欧的一千倍，兆欧是千欧的一千倍，不能直接比较前面的数字。",'variable',2.4,'kΩ','Ω',1000],
    ["mass-unit-plausibility","用熟悉物品的质量范围检查单位是否合适","日常物品的质量可能写成毫克、克或千克。先换成共同单位，再看数量级是否符合实物的大小和轻重。",'variable',8,'g','mg',1000],
    ["suke9-upper-current-range","统一电流单位后比较工作状态","常见用电器的电流资料同时使用安和毫安并列出不同状态的范围。",'variable',.4,'A','mA',1000],
    ["jiaoke8-upper-kg","按质量单位的进率换写大物体和小物件的读数","本页把吨、千克、克与毫克的关系写在同一组换算式中。",'variable',1.6,'t','kg',1000],
    ["separate-the-audio-frequency-from-the-radio-carrier-frequency","区分广播中的声调频率和电磁载波频率","空气中的声音与无线电发射传播的是不同类型的波。判断音调可用声音频率，求电磁波波长则用载波的频率和相应传播速度。",'variable',1008,'kHz','Hz',1000],
    ["compare-orders-of-length-on-a-shared-metre-scale","在共同米尺度上比较数量级并读清标注对象","图2.2-6将不同大小对象放在单位为米的数量级图上，例图分别标注距离、直径、半径和高度。",'exponent',3,6],
    ["suke9-lower-scale","按给出的直径比读原子结构示意图","原子核与原子的直径对照说明结构示意图可能放大了中央区域。",'exponent',-12,-7],
    ["suke8-lower-levels","按研究尺度把问题归入微观与天文两组","章首用物质组成和宇宙结构等问题引出不同尺度的研究。",'exponent',-9,8],
    ["sk8u-tunnel-offset","把工程偏差与允许范围放在同一尺度上","跨海隧道资料同时描述工程的整体长度和局部安装偏差。",'limitRange',-5,5,-3,3,'毫米偏差'],
    ["resolve-a-mechanical-stopwatch-reading-from-both-dials","合读机械秒表的分针与两圈秒数","图1.1-7的机械秒表使用多个指针。题中的教学表规定长针每转一圈走30秒，同一刻线有两组数。小盘同时告诉读者整分和目前处于哪半分钟。",'stopwatch'],
    ["suke8-lower-metric","按附录辨认物理量、符号和单位","常用量表并列物理量名称、单位和换算关系，表下列出词头。",'pressArea'],
    ["suke8-lower-cube","由方糖单边粒子数估算整块粒子数","章末问题把糖分子近似看成紧挨排列的小粒子来估算数量。",'layersN']
  ],{scales,readRuler,grouped,average,dial,maxRange,tare,temperature,variable,exponent,limitRange,
    stopwatch:()=>['长针每 30 秒一圈。改变小盘的半分钟格数和长针读数，核对总秒数。',[R('半分钟数',0,10,5,'格'),R('长针',0,29,12,'s')],([a,t])=>[
      board()+dot(108,91,74,ivory,slate,3)+repeat(30,i=>place(108,91,line(0,-70,0,i%5?-65:-59,ink,1.5),1,i*12))+
        vector(108,91,57*sin(t*12),-57*cos(t*12))+tag(266,57,'小盘 '+a/2+' 分',148)+tag(266,98,t+' / '+(t+30)+' 秒',143)+tag(266,139,'共 '+(a*30+t)+' s',142,mint)+track(1,t,29,32,183,300),
      '完整分钟 '+Math.floor(a/2)+'，另有 '+(a%2*30+t)+' 秒。']],
    pressArea:()=>['垂直均匀压力相同，调整接触面积，看单位面积的压力如何变化。',[R('总压力',0,40,20,'N'),R('面积',1,8,2,'m²')],([F,A])=>[
      head('p = F / S')+deck()+rect(180-18*A,108,36*A,32,sand,2,clay)+repeat(A,i=>vector(180-18*A+18+36*i,100-1.5*F/A,0,1.5*F/A))+track(1,A-1,7),
      F+' N ÷ '+A+' m² = '+round(F/A)+' Pa。']],
    layersN:()=>['逐层观察立方阵列。每行、每列、层数相同，移动切面只显示当前层。',[R('单边数量',1,12,10,'个'),C('观察',['一层','全部'])],([n,k])=>[
      board()+repeat(k?n:1,i=>place(0,-i*3,rect(42+i*4,58,106,106,ice,2,slate)+frame(42+i*4,58,106,106,n,n)))+
        tag(266,76,n*n+' 个 / 层',134)+tag(266,123,(k?n:1)+' 层',122)+track(0,n-1,11,32,184,296),
      '可见层合计 '+(k?n**3:n*n)+' 个。完整方块有 '+n**3+' 个。']]
  });
  const liquidMass=q=>['同液体两次装入，横轴为装液体积，纵轴为含容器总质量。改变空容器质量，比较截距与斜率。',[R('空容器',0,50,q?0:30,q?'kg':'g'),R('密度',.5,2,q?1.1:1,q?'kg/L':'g/cm³',.1),R('第二次体积',21,50,40,q?'L':'cm³')],([m,d,v])=>{
    const y=x=>150-.68*(m+d*x),u=q?' kg':' g';
    return [head('空容器 '+m+u+' · 两次装液')+frame(38,48,280,102,10,5)+line(38,y(0),318,y(50),teal,3)+pin(150,y(20),blue)+pin(38+5.6*v,y(v),rose)+track(0,m,50),
      '体积 20 和 '+v+' 时分别为 '+round(m+20*d)+u+'、'+round(m+v*d)+u+'。质量差 ÷ 体积差 = '+d+(q?' kg/L':' g/cm³')+'。'];
  }];
  const limits=q=>['改变密度和待装体积。容积上限 6 L，载荷上限 8 kg。两个条件必须同时满足。',[R('材料密度',.5,4,2,'kg/L',.1),R('计划装入',1,8,5,'L',.1)],([d,V])=>[
    head('每次最多 '+round(Math.min(6,8/d))+' L')+repeat(2,i=>{
      const n=i?V*d:V,m=i?8:6,y=53+i*60;
      return rect(28,y,Math.min(300,175*n/m),23,n>m?rose:teal,3)+line(203,y-8,203,y+28,ink,2)+words(174,y+41,round(n)+' / '+m+(i?' kg':' L'));
    })+track(1,V-1,7),'装入质量 '+round(d*V)+' kg。'+(V>6?'容积超出。':'容积符合。')+(d*V>8?'总质量超出。':'质量符合。')]];
  const sight=q=>['以同一水平视线为基准，两把标尺从地面向上读。改变两地读数，观察地面高差。',[R('A 尺',.2,1.8,.84,'m',.01),R('B 尺',.2,1.8,1.39,'m',.01)],([a,b])=>[
    board(sky)+repeat(2,i=>{const x=83+194*i,t=i?b:a,y=51+60*t;return rect(x-63,y,126,167-y,leaf,2)+line(x,34,x,y,ink,4)+repeat(Math.floor(10*t)+1,j=>line(x,y-j*6,x+10,y-j*6,ink,1))+words(x,24,(i?'B ':'A ')+t+' m')})+line(26,51,335,51,rose,2,'4 4')+track(1,b-.2,1.6),
    'B 地面相对 A 地面高 '+round(a-b)+' m。相同视线下，读数越大，地面越低。']];
  const connected=()=>['同种液体、两端通大气。左侧截面积固定，右侧截面积可调。拖动趋稳进度，观察水量守恒下的液面变化。',[R('右侧截面积比',1,3,2,'倍'),R('趋稳进度',0,100,20,'%')],([k,n])=>{
    const d=(9+3*k)/(1+k),a=9+(d-9)*n/100,b=3+(d-3)*n/100;
    return [board()+rect(51,135,245,22,sea,1)+repeat(2,i=>{const w=i?36*k:36,x=i?254-w/2:51,h=i?b:a;return rect(x,43,w,114,ice,2,slate)+rect(x,144-10*h,w,13+10*h,sea,0)+words(x+w/2,26,round(h)+' cm')})+
      line(34,144-10*d,331,144-10*d,rose,1.5,'5 4')+track(1,n,100),
      '两面相差 '+round(a-b)+' cm。红虚线表示最终共同高度 '+round(d)+' cm，水平段只示意液体连通。'];
  }];
  const reversePath=(name,d,u)=>['在'+name+'中高亮单程和往返，检查总路程是否含两个相等段。',[R('单程',d/2,2*d,d,u,d/10),C('计入',['单程','往返'],1)],([n,k])=>[
    head(name+' · '+round(n*(1+k))+' '+u)+vector(31,70,147*n/d,0,teal)+fade(k?1:.14,vector(31+147*n/d,117,-147*n/d,0,rose))+line(31+147*n/d,70,31+147*n/d,117,ink,2)+track(0,n-d/2,1.5*d),
    '单程 '+n+' '+u+'，往返 '+round(n*2)+' '+u+'。']];
  const areaShare=q=>['把地球表面抽象为 100 个等面积格。调节水域覆盖比例，观察剩余陆地比例。该图不表示淡水储量。',[R('水域占比',0,100,q,'%'),C('突出',['水域','陆地'])],([n,k])=>[
    board()+repeat(100,i=>rect(18+i%10*15,13+Math.floor(i/10)*15,13,13,i<n?k?fog:blue:k?leaf:fog,2))+tag(265,66,'水域 '+n+'%',139,sky)+tag(265,111,'陆地 '+(100-n)+'%',139,mint)+track(0,n,100),
    '共 100 个等面积格，突出 '+(k?100-n:n)+' 格。不能用水域面积比例推断水量比例。']];
  const waveTravel=(a,b,u,v)=>['两种介质中的同程传播模型。保持路程相同，改变速度之比，比较抵达时刻。',[R('路程',1,12,6,'格'),R('乙速度',1,6,b,'格/s')],([n,w])=>[
    head('甲 '+u+' · 乙 '+v)+repeat(2,i=>{const t=i?w:a;return rect(34,56+i*57,n/t*24,18,i?blue:teal,3)+words(180,96+i*57,label(i)+' '+round(n/t)+' s')})+track(1,w-1,5),'甲速 '+a+' 格/s，乙速 '+w+' 格/s。乙用时为甲的 '+round(a/w)+' 倍。']];
  register([
    ["read-density-from-mass-versus-volume-slope-and-distinguish-an-empty-container-offset","从质量—体积图的斜率读密度，并识别空容器质量形成的截距","相同条件的均匀材料有 m＝ρV。用材料质量作纵坐标、体积作横坐标，斜率表示密度。若纵坐标记装液容器总质量，零体积时仍有空容器质量，可用两组数据的质量差与体积差去掉固定偏置。",'liquidMass',0],
    ["suke8-lower-tank","根据固定容积判断能否装下液体","容器装载练习需要把液体质量还原成占用的体积。",'liquidMass',1],
    ["choose-the-binding-mass-or-volume-limit-before-rounding-load-count-up","按质量和空间的较紧上限求最少整批次数","练习第1题把总体积、材料密度与每车载质量相连，要求确定需要的整数次数。",'limits'],
    ["predict-connected-liquid-levels-from-equal-pressure-reference","在连通器共同水平面比较压力并解释液面趋同","装同种静止液体的容器，如果底部连通且自由面同受外界压强，连通位置压力需相等，因此各管液面等高。管宽不决定最终高度；有封闭气室、不同液体或流动时，需另分析压力条件。",'connected'],
    ["find-and-chain-ground-elevation-differences-from-a-common-horizontal-sight-line","用共同水平视线反算并接续两地高差","章末第5题的图 7-4 用水平仪和两根标尺比较甲、乙两地高度。新题读同一视线下两标尺交点及高度差，并通过共享地点接续两次观测。",'sight'],
    ["take-half-the-total-propagation-length-when-a-return-time-covers-two-legs","从传播往返总长还原单程距离","拓展阅读以月地反射信号的去程和回程说明如何由传播速度与往返时长推算距离。只读题给纸面模型。",'reversePath','信号往返',400,'格'],
    ["infer-a-uniform-loop-length-from-a-given-round-trip-resistance","用均匀导线的往返总长度换算单程距离","复习图中的两段等长线路共同形成回路。纸面计算时先求电流路径总长，再按两段等长还原单程距离。",'reversePath','导线往返',6,'m'],
    ["sk8u-water-shares","区别水域面积占比和淡水水量占比","珍贵的水资源栏目介绍水域覆盖的地表面积和淡水占总水量的比例。",'areaShare',70],
    ["jiaoke8-upper-blue","区分地球表面水覆盖比例与淡水比例","实践课题用地球表面水的覆盖范围引入水循环。",'areaShare',71],
    ["compare-light-travel-times-across-equal-paths-with-different-media","统一路段长度后按介质速度比较光的传播用时","正文给不同介质中光速差别及水、玻璃相对于空气的近似比值。练习只处理题给比值和虚构路线表。",'waveTravel',3,2,'空气段','玻璃段'],
    ["jiaoke8-upper-return","核对反射记录并用往返时差估距离","本页归纳反射规律并介绍地月之间的光信号测距。",'reflection'],
    ["suke8-lower-column","辨认大气压对应的液柱竖直高度","书中图示用液柱高度差表示大气压，另介绍气压计。",'column'],
    ["suke8-lower-straw","用杯面和管内气压差解释液柱升高","练习把大气压作用放进用吸管喝饮料的情境。",'straw'],
    ["suke8-lower-altitude","由气压记录辨别海拔变化趋势","本页介绍大气压的变化及根据气压估算海拔的用途。",'altitude'],
    ["convert-a-known-material-mass-into-area-at-a-specified-layer-thickness","由质量、密度和给定厚度估算能覆盖的面积","原页金箔例题由材料质量与表中密度求体积，再用已给定的薄层厚度推算可覆盖面积。",'cover'],
    ["bound-an-indirect-mass-estimate-using-a-given-density-interval","用材料密度范围给间接质量估计取上下限","本节首段用已知几何尺寸的整块材料说明如何从体积和查表密度估算质量。",'massRange'],
    ["jiaoke8-upper-refill","从恢复水位的补水量推回球体体积","图中比较球在水下和取出后补水至原标记的过程。",'refill'],
    ["jiaoke8-upper-saving","将节水记录与水的循环利用区别开","节水标志与本节讨论把水资源利用和物态变化相联系。",'saving']
  ],{liquidMass,limits,connected,sight,reversePath,areaShare,waveTravel,
    reflection:()=>['法线垂直于镜面。拖动入射角，比较反射角和两条光线的夹角。',[R('入射角',0,80,32,'°')],([a])=>[
      board()+line(29,142,331,142,slate,5)+line(180,21,180,142,slate,1,'5 4')+vector(180-117*sin(a),142-117*cos(a),117*sin(a),117*cos(a),rose)+vector(180,142,117*sin(a),-117*cos(a),blue)+track(0,a,80),
      '入射角和反射角均为 '+a+'°，镜前夹角 '+2*a+'°。']],
    column:()=>['同一气压，水银柱竖直高差 75 cm。改变直管倾斜程度，比较管内液柱长度与竖直高差。',[R('液柱长',75,150,80,'cm')],([a])=>{
      const d=Math.sqrt(a*a-75*75)*1.55;
      return [board()+line(69,148,69+d,31.75,sea,18)+line(69,148,69+d,31.75,slate,7)+arrows(30,148,30,31.75,rose)+line(30,31.75,69+d,31.75,slate,1,'4 4')+tag(242,109,'高差 75 cm',134)+track(0,a-75,75),'沿管长 '+a+' cm，表征气压的竖直差仍为 75 cm。'];
    }],
    straw:()=>['静止水柱，取 g = 10 N/kg。改变管内外压差，观察上升高度。',[R('杯面减管内',0,1.8,.8,'kPa',.1)],([p])=>[
      board()+rect(83,94,194,62,sea,3)+rect(162,9,36,128,ice,1,slate)+rect(164,94-44*p,32,43+44*p,sea,0)+vector(121,51,0,42)+vector(238,51,0,42)+tag(284,35,round(p*10)+' cm')+track(0,p,1.8),
      '杯面气压较管内高 '+p+' kPa，可托起 '+round(p*10)+' cm 水柱。']],
    altitude:()=>['天气稳定的简化气柱。沿坡上移，观察头顶空气柱高度和气压变化趋势。点数只作趋势示意。',[R('相对高度',0,8,4,'格')],([n])=>[
      board(sky)+peak(175,159,2)+repeat(11-n,i=>dot(272-n*11,18+11*i,3,slate))+pin(272-n*11,150-n*12)+track(0,n,8),
      n?'高度增加，上方空气柱变短，气压通常更低。':'山脚处上方空气柱较长。']],
    cover:()=>['材料体积 30 cm³。均匀单层铺开，忽略损耗。调整厚度，比较可覆盖面积。',[R('厚度',.01,.1,.05,'cm',.01)],([d])=>[
      head('体积固定')+rect(32,143-780*d,295*.01/d,780*d,teal,1)+tag(244,77,round(30/d)+' cm²',156)+track(0,d-.01,.09),'覆盖面积 = 体积 ÷ 厚度 ≈ '+round(30/d)+' cm²。']],
    massRange:()=>['石材密度区间 2400 至 2600 kg/m³。改变模型体积，比较质量区间和单点估计。',[R('体积',.01,.05,.02,'m³',.001),R('选取密度',2400,2600,2500,'kg/m³',10)],([v,d])=>[
      head('质量范围 · kg')+line(31,95,329,95,teal,7)+pin(31+298*(d-2400)/200,95)+words(31,131,round(2400*v),60)+words(329,131,round(2600*v),60)+track(1,d-2400,200),
      '质量范围 '+round(2400*v)+'～'+round(2600*v)+' kg，本次估计 '+round(v*d)+' kg。']],
    refill:()=>['无带水、无溢出，取出完全没入水的球后补水。对齐原标线，核查补回体积。',[R('补入水量',0,500,220,'mL',10)],([n])=>[
      head('恢复水位')+panel(50,46,102,105)+rect(53,71,96,77,sea,1)+dot(101,109,32,slate)+panel(208,46,102,105)+rect(211,125-.15*n,96,23+.15*n,sea,1)+line(28,71,335,71,rose,2,'4 3')+track(0,n,500),
      n===360?'恰好恢复，球体积等于补水量对应的 360 cm³。':n<360?'未达到原标线。':'超过原标线。']],
    saving:()=>['校园日耗水原为 80 t。改变改造后的实际用量，再切换水的来源，区分总量减少和循环利用。',[R('新用量',0,100,68,'t'),R('其中回用比例',0,100,20,'%')],([n,r])=>[
      head('实际用水量 '+n+' t')+rect(31,57,236,19,slate,3)+bar(31,105,295*n/100,r,100,teal,sea)+words(180,151,'深色段 · 回用水')+track(0,n,100),
      '总用量改变 '+(n-80)+' t，其中回用 '+round(n*r/100)+' t。']]
  });
  return labs;
})();
