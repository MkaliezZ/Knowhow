// Offline science studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// No live sensors, circuits or lab equipment are required.
const discovery863Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('discovery-863');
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
      const id='science.'+slug, [prompt,controls,draw,check='核对科学依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate science activity '+slug);
      lab(id,title,'discovery-863-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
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
  const cup=(x,y,w,h,f=sea)=>line(x-w/2,y-98,x-w/2,y,slate,2)+line(x+w/2,y-98,x+w/2,y,slate,2)+line(x-w/2,y,x+w/2,y,slate,2)+rect(x-w/2+2,y-h,w-4,h-2,f,2);
  const grains=(x,y,n,c=clay)=>repeat(n,j=>rect(x+(j%7)*10-35,y-8-8*Math.floor(j/7),7,7,c,1));


  // Mechanics, optics and materials use the same calibrated constants as
  // the corresponding secondary physics scenes. Each record below selects
  // the quantities and starting state to explore in the science task.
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
  const spring=(x,y,w,h=10)=>place(x,y,path('M0 0H'+w*.08+ids(18).map(i=>'L'+w*(.1+.8*i/17)+' '+(i%2?h:-h)).join('')+'L'+w*.92+' 0H'+w,'none',ocean,2.6));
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
  const ramp=(q,l,h,F,G0)=>['匀速沿直坡上行。切换理想与有阻力的坡面，比较牵引距离和实际升高。改变坡长时固定端点高度差。',[R('坡长',h,l*1.4,l,'m',.1),R('沿坡阻力',0,50,q===2?0:F-G0*h/l,'N',1)],([L,f])=>{
    const a=Math.asin(Math.min(1,h/L))*180/PI,x=75+159*cos(a),y=166-159*sin(a),P=G0*h/L+f,W=P*L;
    return [board()+path('M75 173L'+x+' '+(y+7)+'V173Z',mint,sea,1.5)+place(75,173,crate(72,0,32,26)+vector(72,-13,57,0,rose),1,-a)+tag(270,41,'重 '+G0+' N',128)+tag(270,78,'高 '+h+' m',128)+track(0,L-h,l*1.4-h,31,185,298),
      '沿坡拉力 '+round(P)+' N，拉力功 '+round(W)+' J，有用功 '+round(G0*h)+' J，效率 '+round(100*G0*h/W,1)+'%。'];
  }];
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
  const downward=q=>['选取抛出后的状态。红箭头为当地重力，蓝箭头标示运动，忽略空气作用。',[C('速度',['上升','最高点','下落'],q),R('质量',1,5,2,'kg')],([k,m])=>[
    board()+dot(180,83,27,gold,earth,1.5)+pin(180,83)+vector(180,83,0,13*m)+vector(229,83,0,(k-1)*63,blue)+words(95,91,10*m+' N',93)+choose(['上升','最高点','下落'],k,0),
    '地球吸引物体，重力 '+m*10+' N 竖直向下。'+(k===1?'速度暂为零，仍受重力。':'速度方向不能代替重力方向。')]];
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
  const engine=q=>['理想单缸四冲程简图。从吸气开始，推移冲程，观察阀门状态和活塞方向。图中显示当前冲程进行到一半。',[R('冲程序号',1,40,[1,32,8][q],'次')],([n])=>{
    const j=(n-1)%4;
    return [board()+rect(45,46,103,97,[ice,peach,sand,fog][j],2,ink,4)+rect(50,96,93,17,slate,3)+line(96,109,96,148,slate,8)+
      repeat(2,i=>{const x=68+53*i,h=j===i*3?11:0;return line(x,19,x,46+h,ink,5)+line(x-12,46+h,x+12,46+h,i?rose:teal,6)})+
      vector(171,j%2?130:62,0,j%2?-53:53)+tag(263,48,['吸气','压缩','做功','排气'][j],106)+tag(263,94,'第 '+(1+Math.floor((n-1)/4))+' 循环',141)+tag(263,136,j===0?'进气阀开':j===3?'排气阀开':'两阀闭合',136)+track(0,n-1,39),
      '第 '+n+' 冲程结束后，累计转 '+n/2+' 圈，已完成 '+Math.floor(n/4)+' 个完整循环、'+Math.floor((n+1)/4)+' 次做功冲程。'];
  }];
  const heatCurve=(T=0,t0=3,t1=11,k=0,t=5)=>['恒压理想晶体曲线。拖动记录时刻，核对温度、热量方向和固液比例。可切换反向过程。',[R('记录时刻',0,14,t,'min'),C('过程',['持续吸热','持续放热'],k),R('平台终点',t0+1,13,t1,'min')],([n,j,b])=>{
    const d=j?-1:1,u=i=>d*(i<t0?i-t0:i>b?i-b:0),x=i=>22+i*14,y=i=>94-u(i)*4,s=clamp((n-t0)/(b-t0),0,1),p=j?1-s:s;
    return [head('温度 / ℃ · 时间 / min')+frame(22,45,196,98,14,7)+path('M22 '+y(0)+'L'+x(t0)+' 94H'+x(b)+'L218 '+y(14),'none',teal,3)+
      line(x(n),42,x(n),146,rose,1.5,'3 4')+pin(x(n),y(n))+tag(283,58,(T+2*u(n))+' ℃')+rect(242,84,85,62,sea,4)+rect(242,84,85,62*(1-p),fog,4)+
      words(121,161,t0+' 至 '+b+' 分钟 · 平台 '+(b-t0)+' 分钟',191)+track(0,n,14,30,183,300),
      n+' min 对应 '+(T+2*u(n))+' ℃，'+(p===0?'固态':p===1?'液态':'固液共存，液体约 '+round(p*100)+'%')+'。'+(j?'持续放热。':'持续吸热。')];
  }];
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
  const thermometer=(n=4,a=0,b=2)=>['刻度线从下向上递增。移动液柱顶端和视线，比较平视与偏斜读数，核对零下符号。',[R('液柱格数',0,10,n,'格'),C('视线',['平视','俯视','仰视'],a),R('每格',1,5,b,'℃')],([m,k,d])=>{
    const y=141-10*m,h=y+[0,-22,22][k];
    return [board()+rect(115,30,19,139,ice,8,slate,2)+dot(124.5,158,14,rose)+rect(121,y,7,158-y,rose,2)+repeat(11,i=>line(135,141-10*i,i%5?144:153,141-10*i,ink,1.5)+(i%5?'':words(173,146-10*i,(i-5)*d,35)))+
      line(124,y,269,h,teal,1.8,'4 3')+oval(279,h,18,10,paper,ink)+dot(277,h,6,ink)+tag(60,87,'℃',47)+track(0,m,10,25,185,310),
      '每格 '+d+' ℃，液柱到 '+(m-5)*d+' ℃。'+(k?'视线与顶端不等高，需调整。':'已平视液柱顶端。')];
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
  const heatPair=(desc,c1,c2,sign=1,q=16800,B=q)=>['等质量样品各 1 kg，不改变物态。调节两边实得热量，对照温度变化与比热容。'+desc,[R('甲热量',q/5,2*q,q,'J',q/10),R('乙热量',B/5,2*B,B,'J',B/10),R('等时进度',0,100,100,'%')],([a,b,t])=>{
    const d=[a/c1,b/c2].map(v=>sign*t*v/100),s=45/Math.max(q/c1,B/c2);
    return [split('甲 · '+c1,'乙 · '+c2)+repeat(2,i=>{const x=i?201:23;return frame(x,54,133,91,4,4)+line(x,sign>0?145:54,x+1.33*t,(sign>0?145:54)-s*d[i],i?blue:clay,4)+words(x+67,171,'Δt = '+round(d[i])+'℃',132)}),
      '甲乙比热容单位为 J/(kg·℃)。'+(a===b?'同热量下可比温差。':'两份热量不同，不能只凭温差判断。')+'当前温差绝对值之比 '+(d[1]?round(d[0]/d[1]):'尚不可算')+'。'];
  }];
  const firstLaw=(n,w)=>['只看一个系统。热传递和外界对系统做功取正，反向取负。调节两个通道，核对内能增量。',[R('吸热',-300,300,n,'J',10),R('外界做功',-300,300,w,'J',10)],([Q,W])=>[
    head('系统边界 · 内能变化 '+(Q+W)+' J')+rect(120,52,121,91,ice,6,teal,2)+repeat(2,i=>{const v=i?W:Q,x=i?242:118,u=(i?-1:1)*v/4;
      return vector(x-u/2,96,u,0,i?blue:rose)+words(i?292:68,141,v+' J',97)})+words(180,102,'ΔU',64)+track(1,W+300,600),'吸热 '+Q+' J，外界对系统做功 '+W+' J，系统内能变化 '+(Q+W)+' J。']];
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
  const junction=(a,b,u=0)=>['改变两条支路读数与总表偏移，检验两支路之和与干路的偏差是否在 ±0.01 A 内。',[R('甲',.05,.5,a,'A',.01),R('乙',.05,.5,b,'A',.01),R('总表偏移',-.04,.04,u,'A',.01)],([a,b,d])=>[
    head('分流点 · 电流收支')+vector(24,103,120,0,slate,10*(a+b))+vector(144,103,128,-44,blue,10*a)+vector(144,103,128,44,teal,10*b)+pin(144,103)+
      words(79,85,round(a+b+d)+' A')+words(309,59,a+' A',74)+words(309,148,b+' A',74)+track(2,d+.04,.08),
      '支路和 '+round(a+b)+' A，干路显示 '+round(a+b+d)+' A。按本例允许误差，'+(abs(d)<=.010001?'差值合格。':'差值超限。')]];
  const ohm=(U,r,b=20,q=0)=>['理想定值电阻，温度不变。调节电压、阻值，观察同坐标的两条伏安曲线，切到固定电压下的电阻关系。'+(q?'本例甲限值 0.12 A。':''),[R('端电压',0,6,U,'V',.1),R('甲电阻',5,50,r,'Ω'),R('乙电阻',5,50,b,'Ω'),C('横轴',['电压','电阻'])],([u,a,b,k])=>{
    const max=k?1.2:6/Math.min(a,b),x=r=>29+302*(r-5)/45,y=I=>143-I*96/max;
    return [head('I / A · '+(k?'横轴 R / Ω':'横轴 U / V'))+frame(29,47,302,96,10,4)+
      (k?path(ids(46).map(i=>(i?'L':'M')+x(i+5)+' '+y(u/(i+5))).join(''),'none',teal,2):
        line(29,143,331,y(6/b),teal,3)+line(29,143,331,y(6/a),rose,2))+
      repeat(2,i=>{const r=i?b:a;return pin(k?x(r):29+302*u/6,y(u/r),i?teal:rose)+words(i?266:90,162,(i?'乙 ':'甲 ')+round(u/r)+' A',155,i?teal:rose)})+
      track(k,k?a-5:u,k?45:6,29,184,302),'甲 '+round(u/a)+' A，乙 '+round(u/b)+' A。'+(q?u/a>.12?'甲超出 0.12 A。':'甲未超出限值。':u?'甲的 U/I = '+a+' Ω。':'电压为零，不能用这组零读数作除法。')];
  }];
  const electricHeat=(i,r,t)=>['假设电阻、电流恒定。改变通电时长或电流，观察累计热量和时间的关系。图中仅展示热量。',[R('电流',0,2,i,'A',.1),R('电阻',1,12,r,'Ω'),R('时长',1,20,t,'s')],([a,b,n])=>[
    head('热功率 '+round(a*a*b)+' W')+frame(29,47,302,99,10,5)+line(29,146,29+n*15.1,146-99*n*a*a*b/960,clay,4)+pin(29+n*15.1,146-99*n*a*a*b/960)+track(0,a,2),
    'Q = I²Rt = '+round(a*a*b*n)+' J。电流加倍时，若其余条件不变，发热量增至四倍。']];
  const heater=q=>['两个纯电阻，通电 1 s。切换串联和并联，比较同电流和同电压下产生的热量。',[R('甲电阻',1,24,12,'Ω'),C('连接',['串联','并联'],q)],([a,k])=>{
    const heat=[a,6].map(r=>k?36/r:36*r/(a+6)**2),mx=Math.max(...heat);
    return [head('电源 6 V · 乙 6 Ω')+repeat(2,i=>rect(36,53+i*57,288*heat[i]/mx,22,i?teal:orange,3)+words(180,95+57*i,label(i)+' '+round(heat[i])+' J'))+choose(['串联','并联'],k,1),
      (k?'两端电压相同，用 U²t/R。':'通过电流相同，用 I²Rt。')+'甲产生的热量是乙的 '+round(heat[0]/heat[1])+' 倍。'];
  }];
  const consumption=(name,P,t,z=1,D=1)=>['核算'+name+'的能量。图中矩形横向代表时长，纵向代表功率，面积表示单次电能。',[R('功率',0,2*P,P,'W',P/10),R('每次时长',0,z===1?24:2*t,t,z===1?'h':z===60?'min':'s',z===1?.1:1),R('次数',1,14,D,'次')],([p,h,n])=>{
    const x=279*h/(z===1?24:2*t),y=48*p/P,E=p*h/z*n;
    return [head(name+' · '+n+' 次')+frame(41,46,279,98,8,4)+rect(41,144-y,x,y,sea,0)+pin(x+41,144-y)+words(180,161,'累计 '+round(E,4)+' Wh',275)+track(0,p,2*P,32,184,295),
      '耗电 '+round(E,6)+' Wh = '+round(E/1000,8)+' kWh = '+round(E*3600)+' J。'];
  }];
  const density=(m,V,q=0)=>['质量—体积图，横轴为体积。分别改变质量和体积，再把样品减半，检查密度和单位。'+(q?'用平均密度估算。':''),[R('质量',m/2,1.5*m,m,'g',m/10),R('体积',V/2,1.5*V,V,'cm³',V/10),C('取样',['全部','均匀减半'])],([n,v,k])=>{
    const a=n/(1+k),b=v/(1+k),x=29+b/V*120,y=143-a/m*62,d=n/v;
    return [head('纵轴 m / g · 横轴 V / cm³')+frame(29,47,184,96,6,6)+line(29,143,x,y,teal,3)+pin(x,y)+tag(284,71,round(a)+' g',124)+tag(284,116,round(b)+' cm³',124)+track(1,v-V/2,V),
      'ρ = m/V ≈ '+round(d,4)+' g/cm³，约 '+round(1000*d,2)+' kg/m³。'+(k?'质量和体积同时减半，比值相同。':'图上从原点到测量点的斜率表示密度。')];
  }];
  const modelsMass=(p,q,n=20,m=20)=>['比较两个匀质实心样品，调节体积，分清质量大小与单位体积质量。密度为所选模型值。',[R('甲体积',5,60,n,'cm³'),R('乙体积',5,60,m,'cm³'),R('乙密度',.5,8,q,'g/cm³',.1)],([a,b,r])=>[
    split('甲 · '+p+' g/cm³','乙 · '+r+' g/cm³')+repeat(2,i=>{const y=i?b:a;return crate(91+178*i,126,16*Math.sqrt(y),11*Math.sqrt(y))+words(91+178*i,153,round(y*(i?r:p))+' g')})+track(2,r-.5,7.5),
    '甲 '+round(p*a)+' g，乙 '+round(r*b)+' g。'+(p===r?'密度相同，不能仅凭密度认定材料相同。':a===b?'体积相同，密度大的质量大。':'体积不同，比较质量要同时考虑密度。')]];
  const balance=(m,r,q=0)=>['等臂天平左物右码，游码计在右侧。切换托盘位置，调整游码至平衡。',[R('游码',0,5,r,'g',.1),C('托盘',['左物右码','左码右物'],q)],([n,k])=>{
    const a=m+(q?-r:r),l=k?m:a,b=k?a:m,delta=round(b+n-l),angle=clamp(delta*2,-10,10);
    return [board()+path('M147 154L180 81L213 154Z',slate)+place(180,83,line(-132,0,132,0,ink,5)+line(0,0,0,-49,rose,3)+
      repeat(2,i=>{const x=i?115:-115;return place(x,0,path('M-35 52L0 0L35 52Z','none',slate,1.5)+line(-36,52,36,52,teal,4)+(i!==k?tag(0,39,m+' g',55):crate(0,52,34,24)),1,-angle)})+
      rect(-75+28*n,-8,12,16,gold,2),1,angle)+pin(180,83)+track(0,n,5),
      '砝码共 '+m+' g。'+(delta?delta>0?'右侧偏重。':'左侧偏重。':'已平衡，样品质量 '+round(a)+' g。')+'游码在右侧贡献 '+n+' g。'];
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
  const average=(name,a,b,c,u,h)=>['保留三次'+name+'原始记录。改变第三条的偏差，比较全部均值与漏掉末次时的结果。',[R('第三次偏移',-h*5,h*5,0,u,h),C('计算',['三次均值','仅前两次'])],([v,k])=>{
    const r=[a,b,round(c+v,5)],avg=sum(r.slice(0,k?2:3))/(k?2:3),Y=n=>94-(n-c)*43/(h*5);
    return [head('均值 '+round(avg,5)+' '+u)+frame(36,44,288,103,8,4)+line(37,Y(avg),324,Y(avg),teal,2,'4 4')+
      repeat(3,i=>pin(70+110*i,Y(r[i]),k&&i===2?fog:rose)+words(70+110*i,161,r[i],87))+track(0,v+5*h,10*h,33,185,294),
      (k?'当前遗漏一次，须说明取舍依据。':'三次求平均可减小部分随机波动。')+'系统偏差不会因平均自动消失。'];
  }];
  const maxRange=(v,a,u)=>['选择适合一次完整测量的工具，既核对最大值又核对最小分度。',[C('量程',[round(v*.8)+' '+u,round(v*1.2)+' '+u,round(v*2)+' '+u],1),C('分度',[a+' '+u,round(a*2)+' '+u])],([k,d])=>{
    const n=[.8,1.2,2][k];
    return [head('预计 '+v+' '+u+' · 分度应不大于 '+a+' '+u)+rect(29,65,302,57,ice,3,slate)+repeat(d?11:21,i=>line(29+302*i/(d?10:20),66,29+302*i/(d?10:20),88,slate,2))+line(29,111,29+302*Math.min(1,1/n),111,teal,4)+words(180,155,'分度 '+round(a*(1+d))+' '+u+' · 疏密示意图'),
      '量程'+(n<1?'不足':'足够')+'，分度'+(d?'过粗。':'符合。')];
  }];
  const areaShare=q=>['把地球表面抽象为 100 个等面积格。调节水域覆盖比例，观察剩余陆地比例。该图不表示淡水储量。',[R('水域占比',0,100,q,'%'),C('突出',['水域','陆地'])],([n,k])=>[
    board()+repeat(100,i=>rect(18+i%10*15,13+Math.floor(i/10)*15,13,13,i<n?k?fog:blue:k?leaf:fog,2))+tag(265,66,'水域 '+n+'%',139,sky)+tag(265,111,'陆地 '+(100-n)+'%',139,mint)+track(0,n,100),
    '共 100 个等面积格，突出 '+(k?100-n:n)+' 格。不能用水域面积比例推断水量比例。']];
  const projection=q=>['设竖直杆高 1 m，阳光平行。拖动太阳高度角，保持地面水平，比较影长与'+(q?'重复读数':'太阳位置')+'。',[R('高度角',20,80,45,'°'),R('复测偏差',-.1,.1,0,'m',.01)],([a,e])=>{
    const h=1/Math.tan(rad(a)),x=113+75*h;
    return [board(sky)+deck(146)+line(113,146,113,71,slate,6)+sun(113-36*cos(a),71-36*sin(a),.79)+line(113,71,x,146,ochre,2)+line(113,146,x,146,navy,7)+pin(x+75*e,146)+tag(258,37,'杆高 1 m',136)+track(0,a-20,60),
      '预测影长 '+round(h)+' m。复测标记 '+round(h+e)+' m，相差 '+round(abs(e))+' m。比较时要统一杆高和观测位置。'];
  }];
  const clearPanel=q=>['比较光穿过同厚度样片后的照度与细节。元件只对符号图样作示意，透光与清晰度分开记录。',[C('样片',['透明','磨砂','遮光'],q),R('入射照度',0,200,120,'lx',10)],([k,n])=>[
    head('通过样片后的图样')+panel(47,49,270,96,navy)+fade(n/200*(k===1?.65:k===2?.05:.9),k===1?rect(93,64,174,66,ice,29):repeat(8,j=>rect(89+j*24,63,10,68,ice,2)))+track(1,n,200),
    '出射照度约 '+round(n*[.9,.65,.05][k])+' lx。'+(!n?'没有入射光。':k===1?'仍有光通过，但散射使细节难分。':k?'通过的光很少。':'可区分条纹。')]];
  const gas=q=>['封闭空气近似理想气体，初态 0℃、101.3 kPa 时取密度 1.29 kg/m³。观察改变条件后的'+(q?'活塞移位':'密度变化')+'。',[R('温度',0,60,q?40:0,'℃'),R('压强',85,120,101.3,'kPa',.1)],([t,p])=>{
    const V=(t+273.15)/273.15*101.3/p,x=35+177*V;
    return [head('相对体积 '+round(V,3)) +rect(33,57,x-33,83,peach,4,slate)+repeat(40,i=>dot(42+(x-58)*(i%10)/9,68+20*Math.floor(i/10),3,clay))+
      line(212,49,212,151,blue,2,'3 3')+rect(x,54,13,88,slate,2)+line(x+7,99,330,99,ink,5)+track(0,t,60),
      '密度约 '+round(1.29/V)+' kg/m³，活塞相对初位的变化为原气柱长的 '+round((V-1)*100,1)+'%。只在等压时可直接比较升温与膨胀。'];
  }];
  const lengthTone=q=>['无声基频模型。'+(q?'理想一端封闭管忽略端部修正，声速取 340 m/s。':'同材质同张力，两端固定的弦上波速取 100 m/s。')+'只改变有效长度。',[R('有效长度',10,50,25,'cm'),R('相位',0,360,90,'°',15)],([n,p])=>{
    const f=(q?8500:5000)/n;
    return [head('基频约 '+round(f,1)+' Hz')+line(33,102,33+5.7*n,102,fog,2)+
      (q?rect(32,67,5.7*n,70,sky,1)+line(32,66,32,139,slate,5):pin(33,102)+pin(33+5.7*n,102))+
      wave(33,102,5.7*n,30*sin(p),q?.25:.5)+ruler(33,137,285,10,5)+track(0,n-10,40,30,185,300),
      (q?'空气位移波长约为 4 倍管长。':'基频波长是 2 倍弦长。')+'长度 '+n+' cm，频率约 '+round(f,2)+' Hz。'];
  }];
  const sensorBand=q=>['在同一天区切换观测通道。选择数据点，读横轴、相对响应和接收方式。数据均为示意。',[C('通道',['可见光谱','红外探测','射电记录'],q),R('读点',1,6,3,'号')],([k,n])=>{
    const values=[[7,8,3,9,6,5],[6,5,4,5,6,8],[2,4,8,3,1,5]][k],units=['nm','μm','s'],x=i=>k===0?400+i*50:k===1?8+i:i;
    return [head(['可见光 · 波长','红外 · 波长','射电 · 经过时间'][k])+repeat(6,j=>tap(1,j+1,rect(30+52*j,139-values[j]*10,40,values[j]*10,j===n-1?orange:teal,3)+words(50+52*j,158,x(j),46)))+track(1,n-1,5),
      '横坐标 '+x(n-1)+' '+units[k]+'，相对响应 '+values[n-1]+' 格。'+['按波长记录强弱。','接收红外辐射。','这里观察射电信号随时间改变。'][k]];
  }];
  const origin=q=>['沿发电设备回溯输入。调整十个单位电能的来源比例，观察交付量相同的记录是否足以说明可再生性。',[C('主来源',['煤','光伏','水能','风能'],q),R('主来源供电',0,10,8,'份'),C('其余来源',['煤','光伏'],q?0:1)],([k,n,j])=>{
    const r=(k?n:0)+(j?10-n:0);
    return [head(['煤 → 热机 → 发电机','太阳辐射 → 光伏板','降水汇流 → 水轮发电','风 → 叶轮 → 发电机'][k])+repeat(10,i=>{
      const y=90+45*Math.floor(i/5),x=44+67*(i%5);
      return rect(x-29,y-21,58,36,(i<n?k:j)?mint:peach,7)+words(x,y,['煤','光伏','水能','风能'][i<n?k:j],50);
    })+track(1,n,10),'总供电 10 份，可再生来源 '+r+' 份。'+['煤形成周期很长。','太阳辐射为光伏板直接输入。','海水蒸发所需能量主要来自太阳。','大气运动能带动叶轮。'][k]];
  }];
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
  const pair=(name,a,b,u,op='sum',p='甲',q='乙',k=0)=>['按'+name+'读两份记录。拖动条带的读数，切换统计边界或比较对象。均为纸面练习数据。',[R(p,0,a*2,a,u),R(q,0,b*2,b,u),C('突出显示',[p,q],k)],([m,n,t])=>{
    const z=[m,n],s=m+n,d=(m-n)*(t?-1:1),M=Math.max(1,m,n);
    return [head(name+' · '+u)+repeat(2,i=>words(54,71+i*60,[p,q][i],82)+bar(101,55+i*60,183,z[i],M,i===t?teal:slate,fog)+words(314,71+i*60,z[i],54))+track(t,z[t],2*(t?b:a)),
      '选中'+[p,q][t]+' '+z[t]+' '+u+'。'+(op==='net'?'按'+p+'减'+q+'，净变化 '+(m-n)+' '+u+'。':op==='sum'?'合计 '+s+' '+u+'。'+(s?'所选部分占 '+round(z[t]*100/s,2)+'%。':'总数为零，比例无定义。'):'选中项与另一项相差 '+abs(d)+' '+u+'。'+(d>0?'所选较高。':d<0?'所选较低。':'两项相等。'))];
  }];
  const unit=(name,x,a,u,y,b,v,o,unit,k=0,scale=1,step=1)=>['换算'+name+'。移动两项数值，切换显示原始量与结果。先认清单位，图中条长仅表示各自的量程。',[R(x,step,a*2,a,u,step),R(y,1,b*2,b,v),C('标注',['原量','计算值'],k)],([m,n,h])=>{
    const z=round(m*(o==='/'?1/n:n)*scale,4),f=m+' '+u+(o==='/'?' ÷ ':' × ')+n+' '+v;
    return [head(name)+(h?tag(180,97,z+' '+unit,270,mint):tag(180,97,f,307,wash))+bar(28,53,304,m,2*a,teal,fog)+bar(28,125,304,n,2*b,orange,fog)+track(0,m-step,2*a-step),
      f+(scale!==1?'，单位换算系数 '+scale:'')+'，结果约 '+z+' '+unit+'。'];
  }];
  const shareBar=(name,whole,part,u,sub,base='总量')=>['重新分配'+name+'的份额。总量和比例可独立改变，蓝绿色表示'+sub+'。',[R(base,1,whole*2,whole,u),R(sub+'占比',0,100,part,'%',Number.isInteger(part)?1:.01)],([n,f])=>[
    head(name+' · '+base+' '+n+u)+repeat(100,j=>{const x=39+28.5*(j%10),y=46+11*Math.floor(j/10);return rect(x,y,25,8,fog,2)+rect(x,y,25*clamp(f-j,0,1),8,teal,1)})+track(1,f,100),
    sub+'为 '+round(n*f/100,4)+' '+u+'，其余 '+round(n*(100-f)/100,4)+' '+u+'，占 '+round(100-f)+'%。']];
  const splitFlow=(name,t,s,u,p,q)=>['追踪'+name+'。此处限定两条去向，拖动分流量，再尝试补记其他损失，核对是否守恒。',[R(p,0,t,s,u),R('附加损失',0,10,0,u)],([a,d])=>{
    const n=t-a-d;
    return [head(name+' · 输入 '+t+u)+tag(58,102,t+u,93,mint)+repeat(2,i=>vector(106,102,73,i?35:-35,i?teal:blue,1+10*(i?Math.max(0,n):a)/t)+tag(260,102+(i?35:-35),[p,q][i]+' '+[a,n][i],141,i?mint:wash))+track(0,a,t),
      '扣除损失 '+d+u+'，'+(n>=0?q+' '+n+u+'。两路合计 '+(a+n)+u+'。':'已多记 '+(-n)+u+'，不能出现负流量。')];
  }];
  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const folder=(name,labels,vals,p=0)=>['翻阅'+name+'登记表。按编号查看标签或摘录，核对同一行的对应关系。切换为缺号副本，辨别哪些联系还能查证。',[C('查找',labels,p),C('显示',['完整行号','丢失行号'])],([i,k])=>[
    head(name+' · 索引')+repeat(labels.length,n=>{
      const y=67+48*n;
      return tap(0,n,tag(87,y,labels[n],145,n===i?ocean:paper,n===i?paper:ink))+(k?words(180,y+5,'?',22):vector(161,y,38,0,n===i?teal:fog))+
        tag(272,y,k?vals[(n+1)%vals.length]:vals[n],140,!k&&i===n?mint:wash);
    }),(k?'摘录已打乱，不能凭位置恢复对应。':'第 '+(i+1)+' 条，'+labels[i]+' 对应 '+vals[i]+'。')+'可追溯 '+(k?0:labels.length)+' 行。']];
  const branches=(name,labels,items,p=0)=>['整理'+name+'的概念图。点击材料挂到对应分支。各项可独立改动，核对前先检查自己的依据。',items.map(([x],j)=>C(x,['待分',...labels],0)),v=>{
    const done=v.filter(Boolean).length,ok=v.filter((r,j)=>r===items[j][1]).length;
    return [head(name+' · '+done+' / '+v.length)+repeat(labels.length,i=>tag((i+.5)*360/labels.length,61,labels[i],325/labels.length,mint))+repeat(v.length,i=>{
      const x=60+i*120,r=v[i];
      return (r?line((r-.5)*360/labels.length,76,x,122,[blue,teal,orange][r-1],3):'')+tap(i,(r+1)%(labels.length+1),tag(x,136,items[i][0],112,sky)+words(x,174,r?labels[r-1]:'未挂接',108));
    }),'可验证的配对 '+ok+' 项。'+(done<items.length?'还差 '+(items.length-done)+' 项。':ok===done?'全部符合当前标准。':'复查'+items.filter((r,i)=>v[i]!==r[1]).map(r=>r[0]).join('、')+'。')];
  }];
  const series=(name,v,u,a=0,k=1)=>['逐点检查'+name+'的变化。选择比较起点与区间终点，注意保持坐标单位一致。示意折线只连接原始记录。',[R('终点序号',2,v.length,k+1,''),C('起点',['相邻前点','第一点'],a)],([n,s])=>{
    const b=n-1,f=s?0:b-1,hi=Math.max(...v),lo=Math.min(...v),X=i=>42+i*276/(v.length-1),Y=i=>135-74*(v[i]-lo)/(hi-lo);
    return [head(name+' · '+u+(s?' · 首点起':' · 相邻'))+frame(42,61,276,74,v.length-1,3)+repeat(v.length,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i>f&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,v[i],62)+words(X(i),157,'#'+(i+1),62))+track(0,n-2,v.length-2),
      '第 '+(f+1)+' 至 '+n+' 点，'+v[f]+' → '+v[b]+'，净变化 '+round(v[b]-v[f])+' '+u+'。'];
  }];
  const traces=(name,amp,lag,q,u='份',cap=8)=>['两条线采用同一时间轴，表示累计量的简化示例。移动观测时刻，改变甲达到终值的时间。两组均以同一终值比较。',[R('时刻',0,10,q,'min'),R('甲的完成时刻',2,10,lag,'min'),C('查看',['累计量','全段平均'])],([t,d,k])=>{
    const x=n=>38+28*n,y=n=>147-89*n/amp,read=(n,h)=>amp*Math.min(1,n/h);
    return [head(name+' · '+(k?'平均量 / min':'累计量 '+u))+frame(38,58,280,89,10,4)+repeat(2,i=>{
      const h=i?cap:d,c=i?orange:blue;
      return path('M38 147L'+x(h)+' 58H318','none',c,4)+pin(x(t),y(read(t,h)),c);
    })+line(x(t),47,x(t),152,slate,2,'4 4')+track(0,t,10,38,178,280),
      '蓝甲 '+round(k?amp/d:read(t,d),2)+'，橙乙 '+round(k?amp/cap:read(t,cap),2)+(k?u+'/min（各自完成时）':u+'（第 '+t+' 分钟）')+'。'+(d===cap?'两线重合。':(d<cap?'甲':'乙')+'提前 '+abs(d-cap)+' 分钟完成。')];
  }];
  const gate=(name,a,b,c,d,u,step=1)=>['根据'+name+'的上下界筛选。拖动刻尺，切换端点约定，观察恰好落在边界时的结论。',[R('读数',a,b,d,u,step),C('端点规则',['两端包含','不含端点'])],([m,k])=>{
    const [l,h]=c,x=i=>29+302*(i-a)/(b-a),ok=k?m>l&&m<h:m>=l&&m<=h;
    return [head(name+' · '+(k?'开区间':'闭区间'))+line(29,91,331,91,fog,6)+line(x(l),91,x(h),91,teal,6)+repeat(2,i=>dot(x(c[i]),91,7,k?paper:teal,teal,2)+words(x(c[i]),124,c[i],58))+pin(x(m),91)+words(clamp(x(m),55,305),67,m+u,95)+track(0,m-a,b-a),
      m+u+(ok?' 在当前范围内。':' 在当前范围外。')+'距离下端 '+round(abs(m-l))+'，距离上端 '+round(abs(m-h))+'。'];
  }];
  const table=(name,rows,cols,values,q,r,legend)=>['在'+name+'里交叉读数。依次锁定一行或一列，改变另一项，核对表注。'+legend,[C('行',rows,q),C('列',cols,r)],([a,b])=>[
    head(name)+repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
      repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:i===a||j===b?peach:paper)))),
    rows[a]+' × '+cols[b]+' 为“'+values[a][b]+'”。同一行另一格“'+values[a][1-b]+'”，同一列另一格“'+values[1-a][b]+'”。']];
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
  const duty=(name,where,sign,response)=>['将'+name+'的纸面资料组成报告。在图上开启场所、观察和职责三栏，核实资料缺口。遇险听从现场疏散指令，勿自行处置。',[C('场所',['未记','已记'],1),C('已见信息',['未记','已记'],1),C('学生职责',['待确认','已确认'])],v=>[
    head(name+' · 报告 '+sum(v)+' / 3')+repeat(3,j=>{
      const y=64+j*48,x=51+26*j;
      return (j?line(x-26,y-35,x,y-12,teal,3):'')+tap(j,1-v[j],dot(x,y,14,v[j]?forest:slate)+words(x,y+5,v[j]?'✓':j+1,25,paper)+tag(215,y,[where,sign,response][j],193,v[j]?mint:fog));
    }),'已核对 '+sum(v)+' 项。'+(sum(v)===3?'信息齐全。':'待补 '+['场所','事实','本人职责'].filter((_,i)=>!v[i]).join('、')+'。')+'本场景提示为'+response+'。']];
  const required=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const compareProof=(name,varied,base,contrast,confound,u,x,y,z)=>['比较'+name+'中的纸面记录。甲固定，切换乙和丙，再勾验是否控制了'+confound+'。数值为对照示例。',[C('与甲配对',['乙','丙']),C('条件记录',['展示','遮挡'])],([k,l])=>[
    head(name+' · '+u)+repeat(3,j=>{
      const y0=63+48*j;
      return tag(61,y0,label(j)+' '+(j?contrast:base),105,j===0||j===k+1?mint:paper)+tag(184,y0,l?'未知':j===2?'另一个条件':'条件相同',126,l?fog:j===2?peach:mint)+tag(304,y0,[x,y,z][j],76,wash);
    }),'比较 '+varied+'，两项相差 '+round(abs(x-(k?z:y)))+u+'。'+(l?'缺少'+confound+'记录。':k?confound+'也改变，不能单独归因。':'已知其他条件一致，支持本组对比。')]];
  const energyRoute=(name,nodes,q)=>['沿'+name+'的图示追踪能量。点击正在核对的箭头，以 100 份输入比较主输出和其他去向。分配比例均为假设。',[C('环节',nodes.slice(1).map((_,i)=>nodes[i]+' → '+nodes[i+1]),q),R('本段主输出',0,100,76,'%')],([j,r])=>{
    const d=280/(nodes.length-1);
    return [head(name)+repeat(nodes.length,i=>(i?tap(0,i-1,vector(40+d*(i-1)+32,75,d-64,0,j===i-1?rose:slate,3)):'')+tag(40+d*i,75,nodes[i],77,i===j||i===j+1?mint:paper))+bar(30,116,300,r,100,teal,orange,22)+track(1,r,100),
      nodes[j]+' → '+nodes[j+1]+'。主输出 '+r+' 份，其他去向 '+(100-r)+' 份，总计仍为 100 份。'];
  }];
  register([
    ["simple-circuit-closed","用完整回路解释小灯是否发亮","小灯发亮需要在电源、灯与导线间形成完整通路。只接电池一端，通常无法形成持续电流。",'loop',0,0],
    ["switch-bridge-open-gap","用开关触点改变同一回路的通断","开关触点接触相当于接通一段导线，断开则留下缺口。在单回路里，任何一处断开都可阻止电流持续通过。",'loop',1,1],
    ["branch-circuits-independent-controls","用完整支路解释两个小灯能否独立控制","两盏灯各在一条独立的通路时，打开某一条支路的开关会切断这一支路，但另一条未断的回路仍可能工作。现实电路活动仅使用教师提供的低压材料。",'network',1,1,1,0],
    ["draw-diagram-check-electrical-nodes","用连接关系判断不同布线图是否代表同一低压电路","同一电路可以把元件画成不同布局。只要元件两端连接到的其他端点关系一致，通路可以相同。图中的线看起来靠近、交叉或绕远都不直接决定连通。",'network',0,1,1,1],
    ["circuit-picture-to-symbolic-path","把低压教具的连接关系画成电路图","电路图用约定的符号表示电源、灯和开关，用线表示导线，用连接点标出共用节点。元件在纸上的位置能移动，只要连接不变。两条线只是交叉时不要画连接点。课堂实作使用教师提供的低压教具。",'loop',0,1],
    ["flashlight-parts-and-bulb-battery","从手电筒结构说明小灯泡的闭合回路","手电筒由电池、灯泡、导线和开关等组成。小灯泡要亮，电流必须从电池一端经过灯泡（灯丝）再回到另一端，形成闭合回路；只接一端或导线直接连电池两端（短路）都不行。灯泡通过金属螺口和底部接触点接入，电池有正负极。实验只能用低压电池，不能用插座电。",'loop',1,0],
    ["sound-loudness-amplitude","从相同声源比较振幅与响度","同一声源其他条件相近时，振幅增大通常让声音听起来更响。离声源的距离也会影响响度。",'tone','同声源只改振幅',200,200,0],
    ["air-column-length-low-volume-pitch","用同类管子的声响比较空气柱长度和音调","相同形状和开口方式的管，管内振动的空气可产生声音。较短空气柱在相同发声方式下常对应较高音调。比较时需要保持管径和开口条件。",'lengthTone',1],
    ["pitch-and-loudness-change","区分声音的强弱和高低并联系振幅与振动快慢","声音有大小和高低之分，大小又叫强弱或响度。声音的强弱与物体振动的幅度有关：幅度越大，声音越强；幅度越小，声音越弱。声音的高低与物体振动的快慢有关：一定时间内振动越快，声音越高；振动越慢，声音越低。弦越短、越紧、越细，通常振动越快，音调越高。",'tone','先保持波形再比较快慢',200,320,1],
    ["ruler-offset-endpoint-length","从尺上两个端点的刻度差求长度","只有物体一端正对零刻度，另一端的读数才直接等于长度。若起始端不是零，长度是沿尺方向的两个端点读数之差。",'readRuler',2,7,10],
    ["force-meter-unit-zero-reading","在正确方向用调零后的刻度读取力","弹簧测力计靠伸长量显示力。读数前要在测量方向上调零，不超过量程，用最小刻度乘格数，结果以牛顿记录。",'scales','测力计',0,5,'N',10,6],
    ["scale-resolution-can-observe-change","按预期变化大小选择能分辨它的刻度","仪器的最小刻度或显示步长限制了容易区分的变化。要测很小的差异时先看使用要求，并选择刻度更细、适合量值范围的工具。",'maxRange',25,.2,'cm'],
    ["scale-view-angle-parallax-check","用改变视线后指针表观位移识别读数视差","指针和刻度若不在同一平面，侧着看会使指针对着的字看起来变动。应按仪器说明从正对位置读，并与直视读数核对。",'thermometer',6,1,2],
    ["material-thermal-insulation","用同条件温降比较材料的保温性","保温材料可以减慢物体与环境之间的热传递。公平比较时，只换包裹材料，记录相同时间内的温度变化。",'series','等时温降记录',[73,64,57,52,49],'℃',1,3],
    ["metal-wood-heat-conduction-path","以热信号到达同一距离的时机比较热传导","热可在固体内由温度较高处向低处传导。比较材料时可在离热源相同距离处放温度标签，观察何时达到同一温度。",'pair','等距传热耗时',15,28,'秒','delta','材料甲','材料乙'],
    ["thermal-radiation-through-gap","用有无接触和遮挡比较辐射传热证据","热辐射可以穿过空隙，在真空中也能传播。比较直射与被遮挡时的温升，有助于辨认直达辐射的作用。",'compareProof','辐射对照','遮挡','无遮挡','屏蔽','距离','升温格',8,3,2],
    ["thermal-conduction-materials-and-kettle","用金属杆和材料片比较热传导与导热性","热是一种能量，当物体各部分或不同物体之间存在温度差时，热会从温度高的部分传向温度低的部分，这种传热方式是热传导。金属杆上离热源近处的蜡先熔化，说明热沿金属杆依次传递。银、铜、铁等金属是热的良导体，空气、木材、玻璃等是热的不良导体。烧水壶用金属传热，手柄用塑料或木头隔热。",'traces','热传导到达示例',16,4,3,'格'],
    ["thermal-radiation-no-medium","用无介质传热实验说明热辐射","能发热的物体都是热源。热源可以不依靠任何物体直接向周围发射热，这种传热方式是热辐射。抽气瓶内空气减少后，热源照射下温度仍会变化，说明热辐射不需要空气等介质。太阳距离地球约 1.5 亿千米，空间接近真空，太阳的热主要通过热辐射传到地球。热传导借助固体，热对流借助液体或气体，热辐射不需要介质。",'archive','无介质热传递','空间记录','真空间隔','温度记录','接收端升温','唯一热源身份'],
    ["insulation-and-heat-dissipation-design","用减少和加快热传递解释保温与散热设计","保温是减少热传递，散热是加快热传递。保温杯用真空层减少传导和对流，用反光材料减少辐射，用瓶塞和隔热支座减少热从杯口和底部散失。散热可用热的良导体、加快空气流动和增大散热面积。玻璃幕墙保温隔热好，但可能形成散热不良的“大暖棚”并造成反光污染，需要综合考虑。",'exchange',72,24,'杯壁与环境'],
    ["compare-work-and-heat-at-the-same-system-boundary","从同一系统边界辨认做功、传热及热量","摩擦做功和从热源传热都可能提高内能。只有给出物质、质量和温差后才可用比热容估计显热。",'firstLaw',100,-40],
    ["water-freezing-melting-state","按温度变化辨认冻冰和融冰的方向","水冷却可凝固成冰，冰吸收热可融化为液态水。判断变化的名称时，先看变化前后的状态和材料从哪里来。",'heatCurve',0,3,11,1,5],
    ["read-phase-change-records-with-heat-flow","从时间序列判断物态变化和热量方向","同温度的一段记录要和物态、气泡、加热或冷却的方向合读。",'heatCurve',0,3,11,0,6],
    ["mass-balance-comparison","用天平平衡比较物体质量","相同臂长的天平调平后放上物品，较重一侧会下沉。平衡时比较的是总质量，跟物体大小看起来怎样无关。",'balance',20,2.5],
    ["balance-compare-identical-volume","用相同外形的样品检验大小不能单独决定质量","两个物体即使外形一样大，填充物、材料或空心部分不同，也可有不同质量。比较应核对其外形尺寸并分别测量质量。",'modelsMass',1,2,24,24],
    ["sealed-air-mass-comparison","用外形不变的密闭容器检验充入空气后质量增加","空气虽然看不见，也有质量。在外部体积不变的密闭刚性容器模型中，多进入空气并断开接管时，总质量应增加。",'pair','密闭瓶质量',85,87,'g','delta','充气前','充气后',1],
    ["air-mass-measurement-with-scale","用电子秤比较充气前后的质量","电子秤要放在水平桌面，开机后归零，轻放物品，等示数稳定再读。称同一球充气前后的质量，若其他条件不变而示数变大，说明充入的空气有质量。两次称量要保证容器和附件相同，体积变化不等于质量变化。",'pair','电子秤记录',121,124,'g','delta','原样','充气后'],
    ["light-passage-transparency","用亮暗和清晰度区分透光表现","透过清玻璃可看清图案，磨砂材料可能让光通过却看不清细节。用同样照明和图案比较时更容易看出差异。",'clearPanel',1],
    ["pond-clouding-light-ecosystem-cause-check","用池塘记录检查水体变浑与水下光照的关系","水里的颗粒多时，光较难深入。要判断雨后池塘变浑是否影响水下光，需比较同一深度和相似的地表入射条件，留意太阳与水体状态同时变化。",'compareProof','水下光照','透明度','清澈','浑浊','测量深度','照度格',9,3,2],
    ["air-compress-syringe-trapped","用封口条件和活塞移动说明空气可压缩","堵住不带针头的注射器口后，推动活塞会使同一团空气占的体积变小。只要密封有效，体积变小不表示空气跑掉。",'gas',1],
    ["explain-different-compression-by-mean-particle-spacing","由水和空气的压缩记录推断粒子间隙","空气和水都由粒子构成。受压时气体的粒子更有空间靠近，液体的粒子原本靠得较近。密闭样品体积改变时，不能将体积刻度当作粒子的数量或直径。",'gas',0],
    ["light-source-vs-reflection-test","通过撤去照明区分物体发光和物体反射来的光","发光体可以向外发出光。普通书页、镜面里的亮斑等依靠别处的光照射后反射，撤去照明时相应亮光通常消失。",'lightPath','非发光物表面'],
    ["ramp-effort-distance-tradeoff","在抬升高度相同时解释斜面坡度和推拉距离的取舍","在理想低摩擦条件下，到达同一高度的较长斜面坡度较缓，所需沿面拉力较小，但路径更长。真实比较要留意表面摩擦。",'ramp',2,5,1,8,40],
    ["inclined-plane-tradeoff","用坡度和移动距离解释斜面省力的取舍","斜面是与水平面成一定角度的倾斜平面，可以省力。坡度越小，拉力越小，但把物体沿斜面移动的距离越长，体现了省力与距离的取舍。螺钉的螺纹可以看作绕在圆柱上的斜面；用螺丝刀拧螺钉时，还同时用到轮轴。",'ramp',2,4,2,20,40],
    ["fixed-pulley-force-direction","解释定滑轮如何改变拉力方向","定滑轮的轴固定不随重物移动。忽略摩擦时，一根绳绕过单个定滑轮可改变用力方向，但通常不会减小承担同一重物所需的力。",'pulley',0,40,1,12],
    ["moving-pulley-supported-strands","用承重绳段数解释动滑轮为何可以省力","滑轮随负载升起时，可由两段绳分担向上的作用。在忽略摩擦和轮重的理想模型中，所需拉力可减小，但提升一定高度需要拉动更长绳子。",'pulley',1,40,2,10],
    ["pulley-systems-and-force","比较定滑轮动滑轮和滑轮组的力与方向","固定在一个地方、不能移动的滑轮是定滑轮；随物体一起移动的滑轮是动滑轮。定滑轮不省力，但能改变用力方向；动滑轮省力，但不能改变用力方向；定滑轮和动滑轮组合成滑轮组，既能省力又能改变用力方向。旗杆顶部用定滑轮，起重机用滑轮组。",'pulley',2,60,3,9],
    ["trace-evidence-for-tool-effort-and-travel","用承力段和移动路线比较省力代价","理想滑轮改变力的方向或分担负载；同样提升量下，省力往往伴随更长的移动距离。",'pulley',1,60,2,12],
    ["push-pull-shape-recovery","观察力作用前后并检验去掉力后的形状变化","力能改变物体的形状。弹性较好的物件在较小变形后可能恢复，黏土留下的凹痕往往不会立即消失。比较时记录施力前、施力时和撤力后三个状态。",'bend',0],
    ["elastic-force-returns-on-contact","从变形的弹性物体对接触物施力辨认弹力方向","弹簧等弹性物体变形后有恢复原形的趋势，因此可推或拉接触物。判断作用方向时要先看弹性物体被怎样压缩或拉伸。",'mesh',0],
    ["spring-extension-compare-equal-units","用同一弹簧的伸长量比较不同负载","同一弹簧在适用范围内，负载增大通常伸得更长。伸长量是挂上负载后的长度减去空载长度。若卸载不再回到原长度，旧的标定可能失效。",'elastic',0,4],
    ["gravity-after-support-removed","用撤去支撑后物体下落解释地球能不接触地吸引","在地表附近，物体即使不直接接触地面仍受到地球引力。物体在桌面上静止是因为有支撑，撤掉支撑时若其他作用不阻止它，就会开始下落。",'downward',2],
    ["plan-and-adjust-forces-cooperatively","按任务配合用力并用结果复盘","完成任务要按需要选择力的方向和大小，并让同伴的用力配合。运球时两侧扶持、后面适度推，力量过大或方向不一致都会让球掉落；磁力赛跑要让磁铁沿路线移动并保持合适距离。赛后用时间、掉落次数和路线等记录说明调整是否有效，不能只凭一次胜负。",'targetForce',12,8,0],
    ["distinguish-forces-by-contact-and-deformation","按接触面和形变辨认三种常见力","重力来自地球吸引；发生弹性形变的物体可施加弹力；接触面有相对运动或运动趋势时可能产生摩擦力。",'branches','接触与形变',['支持力','摩擦力','重力'],[['桌面对物向上',1],['滑动时阻碍',2],['地球吸引',3]]],
    ["timer-defined-start-finish","为计时试验定义可观察的起点终点并同步测量","记录运动用时应先说清从何时计到何时。比较多个对象时可统一用通过起线与终线作为按表时刻，并留意反应和装置的误差。",'unit','标线间的速度','两线间距',50,'m','计时',10,'s','/','m/s'],
    ["race-rules-and-speed-calculation","用公平规则比赛并计算速度","比较小车快慢要公平：相同距离比时间，或相同时间比距离，其他条件一致。速度在数值上等于单位时间内通过的路程，速度=路程÷时间，数值越大运动越快。比赛规则要统一起点终点、计时工具、试跑次数和平均方法，并注意安全和友好。电动小车动力较稳定，橡皮筋小车会先快后慢。",'unit','同赛道平均速度','路程',60,'m','运行时间',12,'s','/','m/s'],
    ["compare-trip-speed-after-unit-conversion","按实际起止时刻比较平均速度","区段平均速度取该段路程除以该段经过的时间，比较时连同时间单位换算。",'unit','含停留平均速度','全程',120,'m','总时长',30,'s','/','m/s'],
    ["direct-length-common-end","把一端对齐后直接比较物体长短","把两根直纸条平放，左端对在同一条线上，再看右端谁伸得远。斜放或错开起点会让只看末端的判断失准。",'pair','起点对齐',15,18,'cm','delta','甲','乙'],
    ["count-equal-tiles-to-measure-length","用等长的小方块首尾相接表示一段长度","沿纸条从一端起，把同样长的小块排成一条直线，块与块刚好接上。整段若恰好排满，用小块的个数表示长度。",'unit','方块总长度','块长',3,'cm','数量',8,'块','*','cm'],
    ["water-downhill-route","依据高低判断敞开槽里的水往哪里流","在敞开小槽里倒少量水，水通常沿较低的一端流。垫高槽的一端会改变下坡方向，在分岔处应看每条相连路线的高低与阻挡。",'pair','敞开槽水位',35,18,'cm','delta','左端','右端'],
    ["friction-surface-same-load","用同载荷的推拉试验比较不同表面的滑动阻碍","相同条件下，匀速拉动滑块需要抵消滑动阻力。换表面时保持物体、载荷和拉动方向一致，可比较哪种组合更难滑动。",'compareProof','滑动阻碍','材质','光滑板','粗糙板','载荷','N',2,5,8],
    ["wheel-tread-grip-comparison","为斜面行驶的模型车比较轮面抓地表现","驱动轮有时会转很多圈却不明显带动车向前，这提示打滑。同一斜坡、车身和驱动下改变轮面，观察前进距离和轮转情况可比较抓地。",'compareProof','模型车抓地','轮面','平纹','深纹','坡角','滑移格',6,2,4],
    ["compare-sliding-friction-after-changing-load-on-one-surface","在同一接触面上检验加载对滑动摩擦的影响","同一水平面上加载，木块对接触面的压力随之改变。逐组记录匀速阶段稳定的读数，再比较；同时更换接触面会混入另一种影响。",'compareProof','匀速摩擦力','载荷','较轻','较重','表面','N',2,4,7],
    ["electrical-hazard-insulation-boundary","辨认电路模型与生活用电的安全边界","课堂装置的操作只适用于教师安排的低压设备。破损电线、插座和掉落的供电线不能作为实验材料，应保持距离并告知成年人。",'duty','用电边界','教室模型','低压示意图','不套用到家庭电路'],
    ["household-electricity-safety-and-sources","辨认家庭用电危险并了解电的来源","家庭用电要注意安全：不用湿手接触插座，不靠近断裂垂落的电线，不在高压线附近放风筝，不使用老化破损线缆。遇到有人触电，不能直接用手拉，要先请大人切断电源或用绝缘物分离，并及时急救。雷雨时留在室内，远离大树、高处和金属物。家庭用电来自发电站，经变电、输电网络送到用户。",'duty','用电环境','家庭场景','绝缘外层破损','远离并告知成人'],
    ["select-safe-action-for-a-damaged-appliance","从绝缘、环境和保护装置判断家电处置","绝缘破损或潮湿环境会带来触电风险；遇到损坏电器应停止使用并报告，由合格人员处置。",'duty','家电异常','家电附近','受潮且情况不明','保持距离并求助'],
    ["rough-east-west-shadow-reference","用晨昏位置或影子作大致的东西方向线索","太阳位置随一天变化。早晨升起位置通常在东方一带，傍晚落下位置通常在西方一带；建筑、季节与地点会影响所见，结果不总是严格正东正西。",'projection',0],
    ["sun-shadow-daily-pattern-and-instruments","记录一天中阳光下影子的变化并认识测影仪器","阳光下物体的影子随太阳位置变化。一天中，早晨和傍晚太阳较低，影子较长；正午太阳较高，影子较短；影子方向与太阳方向相反。观测时要固定地点、方向、杆和测量方法，并在同一时刻记录。圭表利用正午表影长短推算节气和一年时间，日晷利用晷针影子位置计时，正方案用于测定方向。",'projection',1],
    ["prism-white-light-spread","用不同颜色在棱镜后的空间分离说明白光可分解","白光通过合适的三棱镜时，成分偏折程度不同，可在屏上展开成彩色光带。屏散射照到它的光，让不同颜色的位置可见。",'spectrum','太阳光',0],
    ["distinguish-light-mixing-filtering-and-dispersion","用光的叠加与选择透过解释颜色","棱镜能把白光按波长分开；滤片选择性透过入射光，色光叠加则把到达同处的光组合。",'rgb',255,170,0,'比较合并色与单色'],
    ["string-telephone-taut-path","通过拉紧、松弛和接触的对照判断棉线怎样传声","纸杯传声装置中，说话让杯底振动，较紧的线可把振动传到接收杯。线松弛或抵在桌边时，往往影响振动传递。",'medium','线与空气两种通道',1],
    ["damped-vibration-source-localization","用单一阻尼对照辨认复合装置中主要发声部位","一件玩具可能有多个零件。要找主要发声部位，可用同样的激发方式，只减少一处振动，再比较声音和其他部件是否同时改变。",'vibrating','主要发声片',0,3],
    ["insulation-sound-box-controlled","用同一声源比较盒壁材料对传出声音的影响","做教室低声实验时，可把相同声源置于相同盒子，在固定距离比较有无某种内衬的声音。盒缝、开口与测量距离不同时会妨碍判断。",'decibel',65,45],
    ["noise-source-path-listener-action","按声源、传播路径和接收者选择减噪做法","同一声音在不同场合的干扰不同。可以在源头降低声音，如调低播放器；也可在不影响安全的前提下关门或离开声源。用同一位置、相同时段比较改动前后，判断说话是否更易听清。",'noise','道路至接收处',2],
    ["sound-produced-by-vibration","用转化法观察振动并说明声音由振动产生","物体发声时会不断做往复运动，这种运动叫振动。声音是力作用于物体、使物体振动而产生的；振动停止，声音也停止。音叉的微小振动不容易直接看见，可以轻触水面，用水波显示；鼓面振动可以借助黄豆跳动显示，这种方法叫转化法。",'vibrating','薄膜',1,2],
    ["sound-needs-medium-to-travel","用抽气和固体液体实验说明声音传播需要物质","声音具有能量，能通过气体、固体和液体等物质向各个方向传播；如果没有这些物质，声音就无法传播。抽气瓶中的空气减少后铃声变弱，说明空气是传声的物质；桌面、水和土电话能传声，说明固体和液体也能传声。太空接近真空，航天员要用无线电交流。",'medium','固液气路径',2],
    ["noise-harm-and-control","从声源传播和人耳三处选择噪声控制办法","优美的声音令人心情舒畅，是乐音；杂乱、刺耳的声音让人烦躁，是噪声。同一种声音对不同人可能是乐音也可能是噪声。噪声会影响休息、学习和听力，长期处在强噪声环境中还可能损伤听力。控制噪声可在声源处减弱、在传播过程中隔音、在人耳处防护。",'noise','设备至观察者',1],
    ["instrument-types-and-vibration-source","按发声方式给乐器分类并找出发声的振动部分","由弦的振动发出声音的乐器是弦乐器，如二胡、古筝、吉他；由管腔中空气的振动发出声音的乐器是管乐器，如竖笛、排箫、小号；通过击打产生振动发出声音的乐器是打击乐器，如鼓、编钟。分析乐器发声，要找到真正振动的弦、空气柱或鼓面。",'branches','发声部位',['弦','空气柱','膜'],[['拉弦乐器',1],['管乐器',2],['鼓',3]]],
    ["water-thermal-expansion-no-state-change","读液面前后变化检验普通温区内水的热胀冷缩","在普通室温附近，升温可使同一份保持液态的水略膨胀，降温可使它回落。细管能放大液面变化，需排除增减水量、容器挤压等原因。",'series','普通温区水柱高度',[24,25,27,29,33],'mm',1,4],
    ["air-thermal-expansion-flex-boundary","用可动边界区分空气升温膨胀与从外面添入空气","同一份空气在有可动边界的装置里受热，通常能占据更大空间。演示只看给定记录，封口无泄漏可以控制空气不会从外面添入。",'gas',1],
    ["liquid-thermal-expansion-and-thermometer","用液面变化说明液体热胀冷缩并读温度计","液体受热时体积膨胀，遇冷时体积缩小。烧瓶插细玻璃管能把液面变化放大，便于观察；水、酱油、食用油、牛奶等大多数液体都有这一性质，但变化程度可能不同。液体温度计利用热胀冷缩，液柱高度对应温度，读数要等液柱稳定。",'thermometer',8,0,1],
    ["air-thermal-expansion-and-wind","用装住的空气和风模型说明气体热胀冷缩","空气受热体积膨胀、变轻上升，遇冷收缩下沉。瘪乒乓球放热水中恢复、瓶盖跳动、塑料袋上升都说明空气热胀冷缩和热空气上升。热空气上升后，冷空气从周围流入补充，形成水平气流；自然界风也由不同地方气温不同形成。",'gas',1],
    ["energy-chain-device-outputs","按输入与多个输出说明常见装置中的能量变化","供电使灯能发光，也可能升温；小电机可使叶轮转动，也可能发声。描述能量转化要说清来自哪里和出现在哪些输出上。",'energyRoute','发电装置',['机械能','电能','光能'],0],
    ["motor-output-motion-energy","由小电机接通前后的转轴运动识别电能转为机械运动","电动机在适当的闭合电路中可使转轴转动。运动是主要有用输出，装置还可能发声或变暖。点亮指示灯只说明一部分电路状态，不能代替观察转轴。",'energyRoute','小电机',['电能','机械能'],0],
    ["trace-energy-forms-from-primary-sources","从一次能源到设备输出追踪不同形式的能量","物体的运动和位置变化可涉及机械能，冷热变化可反映内能改变，太阳辐射以电磁波传能，燃料储有化学能，民用核电以核能为初始来源。太阳推动大气和水循环，也支持生物量形成；潮汐主要与月球和太阳引力有关，地热和核能不以当前太阳辐射为主要来源。按人类使用的时间尺度比较补给速度，可以区分主要的可再生与不可再生资源。",'energyRoute','火力发电',['化学能','内能','机械能','电能'],1],
    ["electric-lamp-energy-conversion","比较不同电灯并追踪电能到光能和热能","电灯可以使电能转化成热能和光能。白炽灯、荧光灯和 LED 灯发光原理和效率不同，但工作时都把电能转化为光能，同时产生一定的热能。照明器具从火把、油灯、蜡烛、煤气灯发展到电灯，能量转化形式不断改变。紫外线灭蚊灯、红外线理疗灯、植物育苗灯等把电能转化为不同用途的光和热。",'energyRoute','照明装置',['电能','光能'],0],
    ["energy-transfer-and-conversion-examples","用生活实例说明能量转化和物体间传递","能量有电能、光能、热能、声能、磁能和机械运动等多种形式。不同形式的能量可以相互转化，如击鼓时机械运动转化为声能，篝火燃烧把化学能转化为热能和光能，萤火虫把化学能转化为光能。能量还可以从一个物体传给另一个物体，如重物摆动、弹力小车运动。能量不会凭空产生或消失。",'energyRoute','水流带动装置',['动能','电能','内能'],1],
    ["hydropower-generator-energy-conversion","沿流水涡轮发电机追踪水能到电能","水力发电利用流水推动涡轮机转动，涡轮机带动发电机，把动能转化为电能。发电机主要由定子和转子组成，定子不动相当于固定线圈，转子转动相当于转动磁铁，转子在定子内转动时定子产生电流。火力发电把燃料化学能转化为热能、动能再转化为电能，但会产生污染；水电、核电、风电、太阳能、生物质能、潮汐能和地热能等属于清洁能源。",'energyRoute','水轮发电',['水能','机械能','电能'],1],
    ["read-a-four-stroke-engine-as-an-energy-history","从气门和活塞状态判读动力机的能量转换","在做功冲程，高温气体膨胀推动活塞；封闭上行的压缩冲程则由外界对缸内气体做功。",'engine',0],
    ["distinguish-energy-conservation-from-spontaneous-direction","区分总量守恒与自发传递的方向","能量总量守恒，并不意味着每种能量都能自发按相反路径返回原状态。",'exchange',75,23,'自发热传递'],
    ["balance-input-output-and-storage-in-a-device","给连续运行模型记输入、输出与储能账","没有其他输入时，装置对外做功或放热需消耗内部储能。持续向外输出必须有相应来源。",'firstLaw',-60,120],
    ["pulse-count-beats-per-time","用统一计时和计数单位比较已有脉搏数据","脉搏频率表示规定时间内记录到多少次搏动。比较不同测量时长时，须换成相同时间单位，并借助多次可比记录检验结果。",'unit','模拟脉搏记录','计数',18,'次','时段',15,'秒','/','次/分',0,60],
    ["vital-capacity-record-interpreted","在给定仪器表上分辨呼出气体总量与呼吸频率","肺活量属于一次规定测量的气体体积，用毫升或升记录。呼吸频率是单位时间的次数。两项衡量的东西不一样，不能直接按数值互比。",'unit','仪器次数栏','呼吸次数',32,'次','时长',2,'分钟','/','次/分'],
    ["leak-rate-water-conservation-model","根据同时间的收集量比较漏水前后并估计影响","漏水可通过指定时间内的收集量估计。短时数据换算到更长时段，需要假设漏率基本相同；检查措施效果应对比前后相同观察时长。",'unit','漏水记录','收集量',300,'mL','观察时长',5,'分钟','/','mL/min'],
    ["observation-count-per-equal-effort","把不同观察时长的发现数换成相同时长再比较","一次观察持续得更久可能看到更多。用每分钟、每十分钟等同一时间单位表示发现率有助比较。地点、时段与观察方法不同仍需考虑。",'unit','单位时间发现数','发现次数',24,'次','时长',6,'分钟','/','次/分'],
    ["soil-components-settling-observe","用分层、漂浮物和湿干变化建立土样组成的证据","常见土样可能含大小不同的矿物颗粒和有机碎屑等。缓慢沉降或部分漂浮提供识别线索；只看某一次分层，不足以确认每层的所有成分。",'archive','土壤样品','静置图','分层与漂浮物','湿干记录','水分线索','各矿物身份'],
    ["buoyancy-upward-from-release","用释放后的运动识别水可对物体施加向上的作用","物体浸在水里可受到向上的水作用。最终仍沉下去不表示水完全没有给向上作用，运动结果要同时考虑其他力。",'floating',1],
    ["solid-sink-float-equal-size-test","用相同水域和实心等大小的样品比较材料沉浮","形状和是否空心会影响浮沉。比较材料表现时可以使用尺寸相近的实心样品，同一水域逐一观察，记录是浮在面上还是沉到底。",'floating',0],
    ["aircraft-types-and-lift-principles","按航空器航天器和火箭区分飞行器与动力","飞行器包括航空器、航天器和火箭。航空器在大气层中飞行，热气球靠空气浮力，飞机靠机翼上下气流压力差产生升力；航天器在运载火箭推动下进入太空，靠引力完成轨道运动；火箭靠尾部喷出高速气流的反冲力飞行。飞机机翼受鸟翼启发，机翼配重受蜻蜓翅痣启发，都是仿生学应用。",'branches','飞行装置',['航空器','航天器','运载工具'],[['飞机',1],['人造卫星',2],['运载火箭',3]]],
    ["water-clear-versus-container-color","在不同容器中判断水本身和容器颜色的区别","普通清水的少量样品用无色透明容器观察时，通常看不出明显颜色。彩色杯、彩灯与背景可能改变看见的外观。",'compareProof','水的外观','容器颜色','无色','蓝色','照明','蓝度格',1,6,8],
    ["fruit-browning-vs-lighting-evidence","用同照明照片检查颜色改变出在材料还是拍摄条件","颜色可以提示物体正在变化，也受光源和拍摄设置影响。把同一白色参照与样品同框，比较原有光线下不同时刻的图像，有助识别颜色变化是否发生在样品本身。",'compareProof','样品照片','时刻','先','后','照明','颜色格',4,4,8],
    ["observe-water-safely-with-senses","用多种感官安全观察水","观察水先用眼看颜色和透明度，再用手扇闻气味；不认识的水不能尝，闻气味要用扇闻法。水没有颜色、没有气味、没有味道，但白醋等液体也可能无色透明，所以辨认时要结合标签、来源和多种观察，不能只看一项。",'duty','水样观察','教室图片','来源不明水样','只查资料不品尝'],
    ["push-changes-speed-matched-span","用等时运动记录判断外加推力是否改变快慢","按相同时间间隔记录运动位置，相邻位置之间越来越远可表现运动变快。要研究推力作用，应让小车和表面等情形尽量一致。",'series','等时段位移',[2,2,3,5,8],'格',0,3],
    ["push-pull-changes-motion-direction","用受力前后记录判断推拉怎样改变运动","推和拉都能使物体的运动状态改变：静止的物体开始运动，运动的物体停下、改变快慢或方向。比较时要看施力前后物体的位置和运动，不只凭感觉。力看不见，但可以由物体形状或运动的变化和施力方向推断。",'series','推拉前后速度',[0,2,4,4,2],'格/秒',0,2],
    ["infer-inertia-from-matched-release-trials","从同速对照推断无阻力时的运动","比较同一辆车在不同表面的滑行距离，用阻力减小时减速变慢的规律作理想推断。",'series','同速出发后逐段路程',[8,6,4,2,0],'格',0,3],
    ["land-water-heating-rate-model","用同量同热条件的曲线比较沙与水的温度变化","课堂模型中同条件下陆地材料与水的温度响应常不同。要看温升量和经过时间，不能只比某一次末温，也不能由模型独断复杂地域气候。",'heatPair','甲为沙样，乙为水。',840,4200,1,8400],
    ["compare-sunlight-warming-of-black-and-white-paper-bags","用黑白纸袋的同条件温升比较日照下的吸热表现","用末温减去起温，比较同一时段的温升。两袋所受光照或起始温度不同时，先检查条件。记录支持本次纸袋的比较，无法直接预测海岸温差。",'heatPair','模拟黑白袋内等量水吸收不同热量。',4200,4200,1,12600,8400],
    ["cloud-movement-fixed-landmark","用不动的地面参照判断云在天空中的位置变化","站在同一处朝同一方向看，可用房沿等作为参照。云边相对屋顶移开可以记录位置变化。云形有时也变，需要区别移动和形状变化。",'locate',4],
    ["describe-position-and-motion-type","按时间和参照物描述位置与运动方式","记录运动要按相同时间间隔记下物体相对起点的距离和方向，多个位置连起来才能看出轨迹。按轨迹可把运动分为直线运动和曲线运动；汽车整体平移、车轮滚动，同一种物体可同时有多种运动方式。判断运动要选参照物，参照物不同，同一物体的运动描述可能不同。",'locate',2],
    ["relative-motion-from-paired-markers","用两个参照点说明位置改变","站台标牌与发车前后车内座椅的位置可以核对；同一对象可有两种相对运动描述。",'locate',5],
    ["static-charge-neutral-paper-near","用有无摩擦的对照辨认带电物体可吸引小纸片","有些材料摩擦后会有较明显的静电现象，靠近轻纸片能使小纸片移动。比较触碰前的表现并控制动作与气流，可获得更清楚的证据。",'field',2],
    ["use-charge-transfer-and-test-charge-repulsion","以转移电子和排斥证据判断电性","原先中性的绝缘体失电子呈正电、得电子呈负电；带电体也可能吸引中性轻小物体。",'polarity',0,0],
    ["spring-stored-motion-release-record","用形变与释放后的运动追踪弹性装置的能量变化","在模型里压缩弹性部件时会把一部分能量储到形变中。释放后，它可以让相连的轻滑块运动，其中一部分能量也会通过摩擦等转移。",'elastic',0,-4],
    ["moving-object-evidence-of-energy","从运动物体造成的可见改变识别动能","运动中的物体具有动能，例如小车能推动它碰到的纸块。要比较运动带来的现象，可以保持目标相同，只改变小车是否在移动。灯发光、物体发声或增温分别是另外一些可观察表现。",'kinetic',0,2,2],
    ["kinetic-energy-mass-and-speed","用撞击效果比较动能与质量速度","运动物体具有动能，撞击时能把动能传递给其他物体。同一小车从更高斜面滑下速度更大，撞击力更大，说明速度越大动能越大；速度相同时质量越大动能越大。研究质量影响要控制斜面、高度和释放方式相同，只改变质量，比较纸块移动或撞击效果。",'kinetic',0,3,3],
    ["control-mechanical-energy-trials-and-account-for-losses","用统一指标解释动能势能和阻力损耗","运动物体可推移相同木块以比较动能；真实设备中机械能也会转化成其他形式。",'rebound',1],
    ["semiconductors-superconductors-use-and-limits","按导电特性和条件区分半导体器件与超导材料","半导体器件可根据结构和控制条件调节导电，适合开关、检测和计算。超导材料在满足温度等条件时可以没有直流电阻，常用于一些强磁场设备。超导需要维持相应条件，不能说整个装置不消耗能量；半导体也不是所有条件下都导电良好的普通金属。",'folder','材料与条件',['常见金属','半导体器件','超导态'],['通常导电','导电性可调','直流电阻为零']],
    ["observe-paper-holding-water-in-an-inverted-cup","记录倒扣杯口的纸片能否托住水","在合适的教师演示中，纸片盖严杯口，杯口朝下，移开托纸的手后，纸片有时仍贴在杯口，水没有马上流出来。外面的空气能向上推纸片；纸边翘起、空气进入杯中时，这种支撑容易失去。记录先写看见的水、纸片和气泡的变化，再写可能的解释。一次演示不能说明所有纸和杯都能成功。",'pressure',1],
    ["explain-air-pressure-from-liquid-level-differences","用连通液柱和气压差读环境变化","同一水平面比较压强；封闭或已知的一侧作为参照，另一侧接待测空气。",'pressure',0],
    ["states-shape-volume-mass-compare","比较三种状态的形状体积质量和压缩性","固体有确定形状，液体和气体没有确定形状；三者都有确定的质量。液体有确定体积，气体没有确定体积、容易被压缩；液体和固体不容易压缩，但不能说能被压到零体积。物体被切、压、拉时形状或大小改变，构成物体的物质和质量没有改变。",'stateMatter','同份物质',2],
    ["separate-effects-of-mass-and-volume-in-floating-model-balls","从空心球的两组比较区分总质量和外部体积","比较球的质量时用同样大小的外壳并改变填料量。比较外部体积时，用天平把装好填料的各球调到相同总质量，再放入同一水域。观察结果只说明给定的模型。",'density',120,200,1],
    ["water-and-sand-clock-rate","用水的滴漏和沙的流动解释简易计时","水漏（水钟）以壶盛水，利用水均衡滴漏，通过壶中浮箭上的刻度计时；沙漏利用沙的流动计时。沙漏计时长短与沙量、连接管道孔径和容器刻度有关，水流或沙流越均匀，计时越稳定。使用时要统一开始和结束的标志。",'unit','均匀流动计时','累计量',120,'格','每秒通过',6,'格/秒','/','秒'],
    ["match-density-mass-and-displaced-volume","把天平与量筒的读数配成同一样品的密度","把同一样品的净质量除以体积，检查夹带气泡、容器及未完全浸入的部分。",'density',48,16],
    ["compare-air-particle-mass-per-sampled-volume","用采样空气体积比较单位体积的颗粒物质量","记录该时段滤网上颗粒物的质量增量，再除以同一时段通过的空气体积。在采集效率等条件可比时，用每立方米的质量比较测点。",'unit','颗粒物浓度','质量',60,'μg','采气体积',3,'m³','/','μg/m³'],
    ["compare-static-pressure-at-two-flow-sections","比较水平稳定流动两处的流速与静压","同一股稳定流体在高度相同且能量损失可忽略时，快处静压较小。",'staticFlow',0],
    ["follow-nodes-to-place-meters-and-combine-readings","按公共节点接表并核对支路读数","电流表串在待测支路中；电压表跨在待测元件两端。并联支路电流之和等于干路电流。",'junction',.2,.15],
    ["test-ohms-law-with-paired-voltage-current-data","从可比电压电流记录区分欧姆定律的两种检验","同一恒温电阻两端电压与电流之比稳定；比较不同电阻的电流须固定其两端电压。",'ohm',2,10,20],
    ["trace-wireless-signals-across-media","区分声波与电磁波并追踪收发链","声波需要物质介质；无线通信把信息加载到电磁波，接收后可重新转为声音或其他输出。",'signal','收发链','声信号→电信号→电磁波→电信号→声信号',1],
    ["match-electromagnetic-bands-to-sensors","按电磁波谱给观测仪器选合适频段","同属电磁波的各频段有不同应用，可见光、红外、无线电、微波、紫外和X射线在波谱上的位置不同。",'sensorBand',2],
    ["distinguish-useful-power-from-efficiency-on-a-common-task","用同一提升任务区分有用功率与效率","有用功率描述单位时间完成的有用功；机械效率是有用功占输入总功的比例。",'energyRoute','提升效率',['输入功','有用功'],0],
    ["separate-current-resistance-time-in-electric-heating","用决定电热的三个量比较不同接法","纯电阻产生的热量满足Q=I²Rt。比较电阻作用时需查实际接法是否也改变电流。",'electricHeat',.4,5,10],
    ["check-energy-meter-difference-against-device-runtime","对齐计量时段核对用电量与功率","千瓦时是能量单位；实际平均功率可由电能差与运行时长计算。额定功率适用于额定条件。",'consumption','家电记录',120,2]
  ],{loop,network,tone,lengthTone,readRuler,scales,maxRange,thermometer,series,pair,compareProof,traces,archive,exchange,firstLaw,heatCurve,balance,modelsMass,clearPanel,gas,lightPath,ramp,pulley,bend,mesh,elastic,downward,targetForce,branches,unit,duty,projection,spectrum,rgb,medium,vibrating,decibel,noise,energyRoute,engine,floating,heatPair,locate,field,polarity,kinetic,rebound,folder,pressure,stateMatter,density,staticFlow,junction,ohm,signal,sensorBand,electricHeat,consumption});

  const magnet=(q)=>['改变磁体朝向及距离，红端为北极。观察相邻端极性以及受力方向。箭头只表示作用方向，不标真实力值。',[C('甲向右端',['N','S'],q),C('乙向左端',['N','S'],0),R('间距',1,6,3,'格')],([a,b,n])=>{
    const d=a===b?-1:1;
    return [head('相邻极 · '+'NS'[a]+' 与 '+'NS'[b])+repeat(2,i=>{
      const x=180+(i?1:-1)*(n*8+54);
      return repeat(2,k=>tap(i,1-(i?b:a),tag(x+51*k-25,98,'NS'[(i?b+k:a+1-k)%2],51,(i?b+k:a+1-k)%2?blue:rose,paper)))+vector(x,139,(i?-1:1)*d*44,0);
    })+track(2,n-1,5),'相隔 '+n+' 格。'+(d<0?'同名磁极相斥。':'异名磁极相吸。')];
  }];
  const coil=q=>['切换电流方向与匝数。比较等电流下线圈的示意磁场，反向只改变极性。未给出真实磁场标定。',[C('模型',['断开','接通','反接','永磁体'],q),R('线圈匝数',3,14,8,'匝')],([k,n])=>[
    head('相对磁场档 '+[0,n,n,5][k])+rect(69,79,222,38,slate,7)+repeat(n,i=>oval(85+i*188/(n-1),98,7,30,'none',orange,4))+tag(42,99,['—','N','S','N'][k],42,sky)+tag(318,99,['—','S','N','S'][k],42,peach)+track(1,n-3,11),
    n+' 匝。'+['断开时忽略剩磁。','有电流，左端 N。','电流反向，左端 S。','永磁体一栏不依赖线圈。'][k]]];
  const bearing=q=>['以图上方为北。转动底盘或切换局部磁场。红针指向本地示意磁场，只有无干扰且已校准时才作为地图方向。',[R('底盘转角',-90,90,0,'°'),C('测点',['基准','甲','乙'],q)],([a,k])=>{
    const b=[0,35,-60][k];
    return [board()+dot(180,88,74,wash,teal,3)+place(180,88,repeat(4,i=>words(61*sin(i*90),6-59*cos(i*90),'北东南西'[i],24)),1,a)+place(180,88,path('M0 -45L10 0H-10Z',rose)+path('M0 45L10 0H-10Z',blue),1,b)+track(0,a+90,180),'示意针方向 '+b+'°，相对盘面北偏 '+(b-a)+'°。'];
  }];
  const dayModel=q=>['从北极上方看圆球，太阳在左侧。忽略季节与时差，按赤道地方太阳时转动，右侧为夜。经度每向东 15°，地方时约增加一小时。',[R('东经 120° 地方时',0,23,q,'时'),R('测点东经',0,180,90,'°',15)],([h,l])=>{
    const t=(h+l/15+16)%24,a=t*15;
    return [board()+sun(47,83)+repeat(3,i=>vector(74,56+29*i,44,0,ochre))+dot(204,87,75,night)+path('M204 12A75 75 0 0 0 204 162Z',sea)+pin(204+61*cos(a),87-61*sin(a))+track(0,h,23),
      '测点地方时约 '+t+' 时，'+(t===6||t===18?'处于晨昏界线。':t>6&&t<18?'受光，白昼。':'背光，夜晚。')];
  }];
  const rail=q=>['以底部轨道为参照，观察多个连续位置。选择同向直线、弯路或轮边轨迹，比较标记位置与轮心位移。',[C('轨迹',['直线','弯路','滚动'],q),R('位置',0,10,6,'格')],([k,n])=>{
    const P=i=>[49+i*26+(k===2?23*sin(i*26/23*180/PI):0),117+(k===1?-56*sin(18*i):k===2?23*cos(i*26/23*180/PI):0)];
    return [head('连续位置 · 方向向右')+line(15,141,345,141,slate,2)+repeat(n+1,i=>(i?line(...P(i-1),...P(i),teal,2):'')+dot(...P(i),4,teal))+
      (k===2?dot(49+n*26,117,23,'none',blue,2)+dot(49+n*26,117,4,blue):'')+pin(...P(n))+track(1,n,10),'记录 '+(n+1)+' 点，参考横移 '+n+' 格。'+['直线路径。','沿弯路移动，路径长于相同横移。','轮心沿直线，轮边标记还绕轮心转。'][k]];
  }];
  const grid=(name,a,b)=>['读'+name+'方格图，每格一步，上北右东。起点为中心，依次移动东西、南北位置。虚线为直达距离。',[R('列（从左）',1,7,a,''),R('行（从上）',1,5,b,'')],([i,j])=>{
    const x=60+40*(i-1),y=49+27*(j-1);
    return [head(name+' · 北 ↑')+frame(60,49,240,108,6,4)+line(180,103,x,103,teal,4)+line(x,103,x,y,blue,4)+line(180,103,x,y,rose,2,'4 3')+pin(x,y)+track(0,i-1,6),
      '第 '+j+' 行第 '+i+' 列。'+(i>4?'东':'西')+abs(i-4)+' 步，'+(j>3?'南':'北')+abs(j-3)+' 步，沿格线 '+(abs(i-4)+abs(j-3))+' 步。'];
  }];
  const freeze=q=>['以 100 格液态水为基准，全部结冰体积约增大 9%。逐步观察水冰共存阶段，再比较缝中无水的情况，假设可自由膨胀。',[R('结冰比例',0,100,q,'%',5),C('初态',['有水','无水'])],([n,k])=>[
    head('结冰体积 · 变化已放大')+repeat(2,i=>cup(92+176*i,147,117,k?2:70+i*n*.2,i?sea:blue)+line(31+176*i,77,153+176*i,77,rose,2,'4 3'))+track(0,n,100),
    '体积增加约 '+(k?0:round(.09*n))+' 格。'+(k?'无水，不能发生这一膨胀过程。':'若受到缝壁限制，可能挤压缝壁。')]];
  const lever=(q)=>['忽略摩擦和装置自重，力臂均与力垂直。固定负载 12 N，改变两个力臂，求平衡所需的力。',[R('动力臂',1,8,6,'cm'),R('阻力臂',1,6,3,'cm')],([a,b])=>[
    head(q?'轮与轴 · 共轴截面':'杠杆 · 支点在中间')+(q?dot(180,94,7*a,mint,forest,2)+dot(180,94,7*b,'none',clay,3):line(50,94,304,94,slate,6))+path('M180 94L165 128H195Z',slate)+vector(180-a*(q?7:15),94,0,53,teal)+vector(180+b*(q?7:15),94,0,53,rose)+track(0,a-1,7),
    '动力 × '+a+' = 12 × '+b+'。平衡时动力约 '+round(12*b/a,2)+' N，'+(a>b?'省力。':a===b?'等力。':'费力。')]];
  const optics=q=>['光从空气斜射到水平水面。改变入射角，观察反射与折射。示意折射率比为 1.33，角度从法线量起。',[R('入射角',0,75,q,'°'),C('光路',['反射','折射','两者'],2)],([a,k])=>{
    const r=Math.asin(sin(a)/1.33)*180/PI;
    return [board()+rect(0,85,360,115,sky,0)+line(180,6,180,160,slate,1,'4 4')+arrow(180-78*sin(a),85-78*cos(a),180,85,rose,3)+(k!==1?vector(180,85,78*sin(a),-78*cos(a),rose):'')+(k!==0?vector(180,85,70*sin(r),70*cos(r),teal):'')+track(0,a,75),
      '反射角 '+a+'°，折射角约 '+round(r,1)+'°。'+(a?'折射光更靠近法线。':'垂直入射，透射方向不变。')];
  }];
  const shade=(q,d)=>['小孔在中间，或切换为点光源和遮挡物。改变物距或屏距，对照屏上端点和尺寸。',[C('光学模型',['小孔成像','形成影子'],q),R('左段距离',6,12,d,'格'),R('右段距离',4,12,9,'格')],([k,a,b])=>{
    const x=173-a*12,y=173+b*12;
    return [board()+line(y,10,y,164,slate,3)+(k?dot(x,88,7,gold)+line(173,68,173,108,ink,6):line(173,5,173,85,ink,5)+line(173,91,173,163,ink,5)+vector(x,108,0,-40,rose))+
      repeat(2,i=>line(x,k?88:88+(i?20:-20),y,88+(i?-1:1)*(k?-20*(1+b/a):20*b/a),i?blue:rose,2))+line(y,88-20*(k+b/a),y,88+20*(k+b/a),k?night:teal,6)+track(1,a-6,6),
      '屏上高度为原物的 '+round(k+b/a,2)+' 倍。'+(k?'影子边界由点光源和遮挡物端点确定。':'上下端的光线通过孔后交叉。')];
  }];
  const motor=q=>q===2?['简化电动机通电后稳定转动的模型，采用换向器。调整磁铁与线圈的距离、通电状态和观察时刻。转速为相对示意，忽略惯性。',[C('供电',['断开','接通'],1),C('磁铁',['近','远','移走']),R('观察时刻',0,6,2,'格')],([s,k,n])=>{
    const v=s*[50,20,0][k],gap=65+42*k;
    return [head('磁场内线圈 · 观察第 '+n+' 格')+(k===2?'':repeat(2,j=>tag(180+(2*j-1)*gap,100,'NS'[j],36,j?blue:rose,paper)))+place(180,100,rect(-34,-20,68,40,'none',6,clay,5)+pin(32,0)+dot(0,0,6,slate),1,n*v)+track(2,n,6),
      '示意转速 '+v+'°/格，累计 '+(v*n)+'°。'+(v?'电能转化为机械运动。':'当前模型不发生持续转动。')];
  }]:['观察示意线圈。改变磁场或电流方向，比较初始作用方向。感应模式下用运动方向代替电流条件，闭合才有感应电流。',[C(q?'运动':'电流',['正向','反向','停止']),C('磁场',['正向','反向']),C('回路',['闭合','断开'])],([i,j,k])=>{
    const z=k||i===2?0:(1-2*i)*(1-2*j);
    return [head(q?'感应电流方向':'受力方向')+repeat(2,r=>tag(48+r*264,95,'NS'[(j+r)%2],67,r===j?rose:blue,paper))+rect(110,68,140,65,'none',7,clay,4)+vector(180,100,0,z*50)+words(180,178,z?'相对方向 '+z:'无响应'),
      '相对指示 '+z+'。单独切换一个方向会反转有效响应，两个方向同时反转则不变。'];
  }];
  register([
    ["magnet-poles-test","用反复试验判断磁极关系","条形磁体两端磁作用一般较明显。同名磁极相斥，异名磁极相吸。",'magnet',0],
    ["magnet-pole-interaction-and-maglev","用预测和记录归纳同极相斥异极相吸","把两块磁铁的磁极相互靠近，要先预测再实验，并记录每次是哪两端相对。同名磁极相互排斥，异名磁极相互吸引；环形磁铁在塑料棒上悬浮、磁悬浮列车不接触轨道，都与磁极间的相斥或相吸有关。具体结构比课堂磁铁复杂，不能把模型等同于真实列车。",'magnet',1],
    ["magnet-attraction-through-spacer","用隔板对照检验磁铁可不接触地吸引铁制物","磁铁可隔着空气或某些薄的非磁性材料对铁物产生作用。若拉远距离后作用不明显，不能推成一切隔板都能阻挡磁力。",'compareProof','隔板对照','隔板','无','薄纸','相距','移动格',5,5,2],
    ["magnet-decoy-color-size","用同样外观的样品检验磁铁吸引与颜色无关","用同一磁铁，以一样近的距离接近钢片、铝片或塑料片。外观相似的物件可以有不同结果。能否被明显吸引，要根据检验判断。",'compareProof','同色样品','材质','铁','木','距离','吸引格',6,0,0],
    ["magnet-attracts-iron-nickel-and-applications","用预测和实测辨认磁铁吸引的材料及应用","磁铁能吸引铁、镍等材料制成的物体，但不是所有金属都被吸引，铝、铜通常不明显。实验要先预测再实测，用同一磁铁和相近距离逐个检验，记录材料与结果。磁铁可以隔着一段距离或薄材料起作用，门吸、冰箱贴等就利用这一点；取铁钉要避开尖端，磁铁不能放进嘴里。",'branches','磁铁可吸引',['明显吸引','无明显吸引'],[['铁片',1],['木块',2],['铜片',2]]],
    ["magnet-poles-strongest-and-named","比较磁铁各处磁性并认识磁极和指向","用同样的曲别针和相同靠近方式分别测试磁铁两端和中间，吸得多、吸得快的位置磁性更强；磁性最强的位置叫磁极，每块磁铁有两个磁极。悬挂的磁铁静止时两端分别指向南北，指北的是北极 N，指南的是南极 S；这是地球磁场作用的结果。",'series','条形磁铁各位置吸起数',[8,4,1,4,8],'件',0,2],
    ["electromagnet-magnetization-and-strength","制作电磁铁并研究磁极和磁力强弱","电磁铁一般由线圈和铁芯组成。通电时线圈产生磁性，断电后磁性消失。电磁铁两端的极性与电池方向、线圈缠绕方式等有关；磁力大小与电池节数、线圈匝数等有关。两个电磁铁之间同名磁极相斥、异名磁极相吸。音箱、电磁起重机、电话、磁悬浮列车等都利用电磁铁，把电能转化为磁能，再转化为机械运动或声音。",'coil',1],
    ["separate-current-direction-and-electromagnet-strength-controls","用反接和同条件比较区分磁场方向与强弱","同位置通断、反向能检验磁效应；改变匝数时固定电流、铁芯、测距与测量方式。",'coil',2],
    ["electromagnet-switch-temporary","用通断对照检验电磁铁何时具有明显磁性","电流通过线圈时会产生磁作用，铁芯常可增强效果。断开电路，明显的吸引一般减弱或消失，但个别铁芯可能保留少量磁性。",'coil',0],
    ["electromagnet-vs-magnet-and-application","比较电磁铁和永磁铁并分析电能到磁能的应用","电磁铁由线圈和铁芯组成，通电后具有磁性，断电后磁性消失，磁极和磁性强弱可以改变；永磁铁的磁性长期保留，磁极不易改变。奥斯特发现通电导线能使磁针偏转，说明电能可以转化为磁能。电磁起重机、电话、电铃、门禁、磁悬浮列车和电动机等都利用电磁铁。",'coil',3],
    ["compass-align-reference-map","用稳定磁针校准地图方向并排查附近干扰","在一般课堂观测中，磁针会沿当地磁场方向排列，可用指北端近似辨认北方。使用时水平放置，远离明显可能干扰的铁件和磁铁。",'bearing',0],
    ["compass-structure-use-and-improve","认识指南针结构并设计制作改进","指南针有外壳、指针、支架和方位盘：外壳能防风防水，支架让指针自由转动，方位盘帮助读方向。使用时保持水平、等磁针稳定，再转动方位盘使南北刻度线与指针重合。制作小磁针要用磁铁沿同一方向摩擦钢针；测试后针对晃动、读数不清等问题加方位盘、防风罩或稳固支架，并复测。",'bearing',1],
    ["infer-local-field-direction-from-compass-records","用多点小磁针记录画局部磁场方向","箭头描述每处磁场方向；连接所得的磁感线是表示分布的模型。",'bearing',2],
    ["day-night-earth-spin","用地球自转模型解释昼夜交替","太阳照亮地球朝向它的一半，背面在阴影中。地球自转使同一地点轮流进入两侧。",'earth',12],
    ["apparent-sky-motion-earth-rotation","在固定光源和转动地球模型间比较两种运动描述","地球自西向东自转。从地面观察，太阳和多种天体有每天总体东升西落的视运动。这可以用转动观察位置而非转动固定灯来模拟。",'earth',6],
    ["orbit-rotation-cycle-distinct","在地球运动模型里同时辨认自转、公转各自的中心和周期","自转指地球绕自身轴转，约一天完成一圈。公转指地球整体绕太阳运行，约一年一圈。实际可以同时发生。",'orbital',2],
    ["local-solar-time-and-beijing-standard-time","区分地方太阳时与全国使用的北京时间","地球自西向东自转，通常经度偏东的位置先迎来地方太阳正午。平均地方太阳时随经度约每 15°相差 1 小时。北京时间是东八区标准时间，按东经 120°的标准定时，与一个城市的实际正午不是同一说法。计算练习约定使用平均地方太阳时，忽略一年中真太阳时的细小变化。",'earth',18],
    ["circuit-hidden-pairs-by-testing","用端点的成对检测推断暗盒中哪些端子导通","在封闭的低压课堂模型中，外部测试只能说明哪些端子相通，不能单凭通断看出里面导线具体形状。逐对测试可以核对漏掉的端点。",'table','暗盒端子',['A','B'],['C','D'],[['通','断'],['断','通']],0,1,'只记录纸面通断。'],
    ["systematic-circuit-fault-detection","按顺序检测电路故障和暗箱连接","电路不亮可能由电池没电、灯泡损坏、导线断开或开关接触不良等引起。检测前先确认检测器本身能使灯泡发光，再逐项检测并记录。检测暗箱要按固定顺序覆盖所有触点组合，记录亮/不亮，最后综合判断；单个结果不能说明整个暗箱。家庭电路只能由持证电工检修。",'table','故障记录',['甲段','乙段'],['测试前','复核'],[['通','通'],['断','断']],1,0,'逐项对照。'],
    ["pitch-design-vibrating-length","在同一发声条带上改变自由振动长度来比较音调","把同一弹性条带压在桌边时，较短且其他条件相同的伸出段通常振得较快，音调较高。拨的力度还会影响响度，需单独观察。",'compareProof','发声条带','伸出长度','短','长','厚度','振动次数',18,8,12],
    ["compare-liquid-volume-level","用带分度容器比较液体体积","瓶身有宽有窄，液面高度不能直接跨容器比较。量筒水平放置，读清单位和每小格的量，读水面时视线与凹液面的最低处齐平。",'unit','等截面杯体积','水高',6,'cm','截面积',12,'cm²','*','mL'],
    ["freezing-water-expands-space","借刻度或容器位置证据判断水结冰时体积可变大","在普通条件下，水结冰通常体积增加。若始终没有物质进出，体积变化不等于水和冰的总质量增加。",'freeze',100],
    ["rock-freeze-thaw-crack-model","用缝内有水与无水的模拟对照解释反复冻融可扩大裂缝","水进入裂缝后结冰时体积可增加，对周围材料产生作用。多次冻融可能让一些裂缝变宽。模型用受控对照演示机制，不代表所有岩石结果相同。",'freeze',65],
    ["freezing-point-and-volume-change","用温度和水位记录认识水的冰点与结冰膨胀","水结冰时的温度叫冰点，一般情况下是 0 ℃。水结冰过程中会放热，但温度基本保持在 0 ℃ 左右。结冰后体积变大，所以冰能浮在水面上；冰层像盖子一样起隔热作用，使水下不易完全冻结。用碎冰加食盐可制造低于 0 ℃ 的环境，加快试管中的水结冰。",'freeze',50],
    ["conductivity-circuit-same-conditions","用检验电路可靠地区分常见导体和绝缘体","在能正常工作的安全低压检验回路里，将样品接入一个缺口。若导通，小灯会亮。小灯没亮时也要检查电池、灯泡和样品两端接触。",'required','导通证据',['装置有效','接触可靠','样品导电'],[1,1,2]],
    ["switch-materials-and-safe-design","用导体和绝缘体设计安全开关","开关合上接通回路、断开切断回路，从而控制灯泡亮灭。开关的接线柱和触点等需要导电的部分用导体，外壳和按钮等手接触的部分用绝缘体，既能让电流通过又能保护使用者。人体是导体，任何部位都不能接触家庭电路；实验只用低压电池。",'branches','开关部件',['导电','绝缘'],[['金属触点',1],['塑料握柄',2],['连接铜片',1]]],
    ["separate-reflection-refraction-and-mirror-image-evidence","用法线、介质和对称位置辨认三种光学证据","反射角由法线量起；折射光进入另一介质。平面镜所成虚像与物体对镜面对称。",'optics',30],
    ["refraction-light-bending","用光从空气斜射入水中解释折射现象","光从空气斜射入水中时，在空气和水面交界处会发生偏折，传播方向改变，这种现象叫光的折射。斜插入水中的筷子看起来弯折、放大镜和眼镜成像等都利用了光的折射。折射和反射不同：反射是光遇到物体返回，折射是光进入另一种介质时改变方向。",'optics',60],
    ["flight-diagram-air-forces-identify","在简图中区分飞行器的重力、升力、阻力和驱动力","简化飞行图上，重力向下，升力可有抵抗重力的作用，阻力与相对空气的运动方向相反。动力飞行器可有向前驱动作用，滑翔器在图示状态下可以没有发动机推力。",'branches','平飞受力',['竖直','沿航向','逆航向'],[['升力和重力',1],['推力',2],['阻力',3]]],
    ["read-force-arrows-against-scale-readings","将力的大小、方向、作用点与测量记录对照","同一标度下，箭头的长度可表示大小；弹簧测力计调零并沿受力方向测量。",'targetForce',14,6],
    ["motion-mark-track-shape","由多个连续位置判断物体沿直线还是曲线运动","起点和终点相同不代表经过同一路径。应在运动中记若干实际位置，依顺序连出轨迹，再判定线形或转弯特点。",'rail',1],
    ["roll-body-translates-and-turns","用轮心和轮边标记区分滚动与只平移","轮子滚动时中心沿路前进，轮缘的某个标记则随着轮转改变相对于轮心的位置。只追中心的直线路径，不能判断轮有没有转。",'rail',2],
    ["path-length-bends-vs-endpoint-separation","区分走过的路线长度和起终点之间的直线距离","累计路程需要把实际经过的路段相加。起点和终点之间可以按直线比较远近，但绕行时经过的长度可能更长。",'grid','沿格线与直达',7,5],
    ["point-relative-to-reference","按固定参照说明物体在前后左右哪个位置","“在左边”要说明以哪一物体或哪一面对的方向为准。描述路线可先约定大家朝同一方向。",'grid','中心为参照',2,4],
    ["follow-and-check-a-campus-treasure-route","把校园寻宝提示画成多段路线并排查走错的一段","先找到规定的起点，核对面向或图上的方向。沿每段提示到地标，到了再读下一步；遇到左转或右转，要看那一刻面朝哪边。回顾寻宝时对照提示、草图和实际经过的地标，找出第一次不相同的地方，再按最后确认的地标复查。几处地标很相似时，需要补充经过的顺序、附近的不同物件或距离，不能靠猜选终点。",'grid','两段路线',2,2],
    ["pinhole-inverted-light-path","追踪两条直线光路解释针孔像为何上下倒置","经过同一小孔的直线光路会交叉。物体顶部经过孔的光落到屏下方，物体底部经过孔的光落到屏上方，因此可形成倒像。",'shade',0,6],
    ["shadow-size-vary-one-distance","用同一小光源和屏幕检验遮挡物位置对影子大小的影响","纸片能挡住一部分来自灯的光，白屏对应区域较暗，形成影子。小光源和屏固定时，把纸片移向小灯通常会使屏上的影子变大。",'shade',1,8],
    ["light-aligned-hole-card-test","用多张小孔卡片检验直线光路","在空气中用固定的小灯和小孔比较光路。三孔排在同一条线上时，来自灯的光可以依次通过；只移走中间孔的位置时，原路径会被不透明纸板挡住。只观察屏上的亮点。",'required','卡片通光',['孔一对齐','孔二对齐','孔三对齐'],[1,0,1]],
    ["shadow-blocking-path-start","用灯、遮挡物和白屏解释影子何时出现","灯照到白屏，中间的纸板挡住一部分光，对应屏面比周围暗。移开纸板而保持灯和屏位置，原来的暗区可以重新被照亮。",'shade',1,10],
    ["shadow-shape-and-direction-change","改变光源和物体位置制造不同影子","行进中的光被阻挡时，就形成阻挡物的阴影。影子形成需要光源、阻挡物和屏。改变光源照射方向、物体位置或屏的距离，影子的方向、形状和大小会变化。用同一物体可以制造一组不同的影子。无影灯把多个方向的光源组合起来，使各方向的影子互相减弱，所以不明显。",'shade',1,12],
    ["distinguish-projected-shadows-from-pinhole-images","用屏距和遮挡对照辨认针孔成像与投影","在同种均匀介质中光直线传播，物体上下端光线穿过小孔后在屏上交换上下位置。",'shade',0,10],
    ["sound-spreading-around-source","用多个位置或传感器检验声源可向不止一个方向传播","在房间内，声音可传播到声源多个方向，各处强弱会受方位、距离、遮挡和反射影响。比较方向时应先控制测量距离。",'compareProof','两侧收音','位置','左','右','距离','响应格',7,7,4],
    ["thermal-expansion-fit-gap","用温度改变前后的尺寸证据解释预留间隙","许多材料升温时会略微变大，降温时会缩小。通过相同量具比较可判断实际变化。水结冰等相变不能直接套用这种一般规律。",'pair','热胀与间隙',6,4,'mm','net','间隙','伸长'],
    ["solid-thermal-expansion-evidence","用铜锤铁棒和伸缩缝说明固体热胀冷缩","铜锤冷时能通过铁环、加热后过不去、冷却后又通过，说明固体受热膨胀、遇冷收缩。铁棒受热膨胀可能使电路连接处松开，灯熄灭；冷却后恢复。桥梁留伸缩缝、瓶盖用热水烫、电线夏松冬紧都与此有关。",'pair','伸缩缝余量',8,7,'mm','net','预留','膨胀'],
    ["axle-radius-effort-application","比较对同轴的大轮或小轴施力时的用力差异","轮和轴固定在一起转动时，手在大轮边缘转同样角度会经过较长距离。通常用较小的切向力就能带动同样负载的小轴。",'lever',1],
    ["wheel-axle-torque","用轮半径和轴半径解释轮轴省力","轮轴由一个大轮和一个同心细轴组成。以轮带轴时，动力作用在半径较大的轮上，所以省力；以轴带轮时，动力作用在半径较小的轴上，所以费力。螺丝刀、水龙头、方向盘、门把手等都用到轮轴，轮越大越省力。",'lever',1],
    ["lever-support-effort-load-locate","在常见杠杆器具中定位支点、施力点和负载接触处","杠杆绕支点转动。手加力的位置是施力点，与被移动或受压物体相接的位置是负载作用处。三处应按所分析的刚杆分别标明。",'lever',0],
    ["lever-types-and-balance","用支点动力点阻力点分析杠杆平衡和省力","杠杆是能绕固定支点转动的硬杆，有支点、动力点和阻力点。杠杆尺平衡与两侧钩码数量和到支点距离有关。动力臂大于阻力臂时省力，动力臂小于阻力臂时费力，相等时既不省力也不费力。撬棒撬盖时，重物靠近支点、手离支点远一些更省力。",'lever',0],
    ["side-push-redirects-moving-cart","用连续点迹判断侧向作用能否改变运动方向","运动物体受到侧向作用可能改变前进方向。只看两个相邻位置连线的朝向可以比较方向；若要判断快慢，还需有相等时间间隔和可比距离。",'rail',1],
    ["prepared-micrograph-current-vs-independent-motion","用现成的水景显微影像区分共同漂移和独立运动","在教师给出的显微录像中，微小对象可以随水流一起漂动。相对背景改变方向或绕开其他物体，可能提供独立运动线索。单靠运动不能确定是哪种生物。",'pair','共同漂移校正',8,6,'格','net','观察物','背景'],
    ["air-release-direction-tethered-model","由固定轨道气球演示读出气流与模型开始运动的相对方向","教具视频中，柔软气球在固定导向轨道上运动。里面的空气由开口朝一个方向排出，在空气和气球之间的相互作用中，模型可能朝相反方向开始移动。",'folder','气球反冲',['向右排气','向左排气','未排气且静止'],['向左启动','向右启动','保持静止']],
    ["motor-structure-and-speed","从电动机结构研究通电线圈转动和转速","电动机主要由磁铁和线圈等组成。接通电源后，线圈在磁场中受力转动，电能转化为机械运动。简易电动机没有磁铁时线圈不转或转动很弱；磁铁与线圈距离较近时，转动通常更明显。改变电流、磁铁位置或线圈结构会影响转速。",'motor',2],
    ["predict-motor-force-with-single-and-double-reversals","从单独反向推断通电导体的受力方向","电流和磁场垂直时，单独反转其中一个会使受力反向；二者同时反转会恢复原受力方向。",'motor',0],
    ["test-generator-current-with-closed-motion-controls","用回路和运动对照识别电磁感应","在均匀磁场中适当切割磁感线并闭合回路可观察电流；反向运动可让电流方向改变。",'motor',1],
    ["check-balance-with-object-and-lines-of-action","用受力对象和作用线检验两力平衡","两力平衡要求同体、等大、反向、共线；错开作用线还会产生转动作用。",'required','两力平衡',['同体共线','大小相等','方向相反'],[1,1,0]],
  ],{magnet,compareProof,branches,series,coil,bearing,earth:dayModel,orbital,table,splitFlow,pair,unit,folder,freeze,required,optics,targetForce,rail,grid,shade,lever,motor});
  const mixture=(desc,k)=>['放大观察'+desc+'的分散状态。拖动静置进度，比较上、下部示意点数。点数用于记录分布，不表示实际粒子大小。',[C('分散状态',['均一分散','微小油滴','固体悬浮'],k),R('静置',0,10,6,'格')],([n,t])=>{
    const y=i=>n===0?68+24*Math.floor(i/6):n===1?60+(1-t/10)*(8+24*Math.floor(i/6)):145-(1-t/10)*(6+24*Math.floor(i/6));
    const N=ids(24).filter(i=>y(i)<103).length;
    return [head(desc)+cup(113,154,158,104,ice)+repeat(24,i=>dot(57+22*(i%6)+(n?sin(i*31)*4:0),y(i),n===1?5:n===2?3:2.8,[teal,orange,earth][n]))+line(34,103,192,103,blue,1,'4 3')+
      tag(268,70,'上部 '+N+' 点',145)+tag(268,128,'下部 '+(24-N)+' 点',145)+track(1,t,10),
      '静置进度 '+t+'。'+['分散均匀，未见分层。','油滴趋向上层，是乳浊液的示例。','固体颗粒向下沉积，是悬浊液的示例。'][n]];
  }];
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
  const acid=n=>n<7?'酸性':n===7?'中性':'碱性';
  const phColor=v=>['#a02c42','#bf414a','#d85743','#e88048','#ed9c42','#edbe53','#c2ca64','#58b687','#23969c','#207aaf','#3d63ba','#6355aa','#75509f','#784788','#693e81'][Math.round(v)];
  const scale=(name,x,y)=>['按常温水溶液模型比较'+name+'。色带是本图的数值图例，不代表样品本色。拖动读数，检查中性界线。',[R('甲 pH',0,14,x,'',.1),R('乙 pH',0,14,y,'',.1)],([a,b])=>[
    head(name+' · 常温')+repeat(15,i=>rect(15+22*i,76,22,34,phColor(i),1)+words(26+22*i,133,i,21))+
      vector(26+22*a,47,0,26,rose)+vector(26+22*b,158,0,-43,blue)+track(0,a,14,26,183,308),
    '上标甲 '+a+'，'+acid(a)+'。下标乙 '+b+'，'+acid(b)+'。乙比甲的 pH 改变 '+round(b-a)+'。']];
  const salt=(name,q)=>['比较'+name+'的阳离子和阴离子。切换分类条件，统计同组样品数。组成分类与水溶液酸碱性分开。',[C('样品',['NaCl','Na₂CO₃','Na₂SO₄','CaCO₃'],q),C('归组',['阳离子','阴离子'])],([n,k])=>{
    const vals=k?['Cl⁻','CO₃²⁻','SO₄²⁻','CO₃²⁻']:['Na⁺','Na⁺','Na⁺','Ca²⁺'];
    return [head('按'+(k?'阴':'阳')+'离子归组')+repeat(4,i=>{
      const x=54+i*84;return tap(0,i,rect(x-38,54,76,85,vals[i]===vals[n]?mint:ice,7,i===n?ink:slate,i===n?3:1)+words(x,83,['NaCl','Na₂CO₃','Na₂SO₄','CaCO₃'][i],73)+words(x,118,vals[i],70));
    })+choose(['阳离子','阴离子'],k,1),
      '按 '+vals[n]+' 归组，列出的盐中共有 '+vals.filter(v=>v===vals[n]).length+' 种同组。'+(n===1?'碳酸钠属于盐，其水溶液呈碱性。':'')];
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
  const weights=(name,item,r,m,v,w,k=0)=>['比较'+name+'的两组记录，改变乙的总质量和所占百分比。切换到合并视图，用组分总质量除以整体质量。',[R('乙总量',v/2,2*v,v,'g',v/10),R('乙占比',0,100,w,'%'),C('记录',['对照','合并'],k)],([a,b,j])=>{
    const A=m*r/100,B=a*b/100;
    return [head((j?'合并 · ':'分组 · ')+item)+repeat(j?1:2,i=>{
      const t=j?m+a:i?a:m,d=j?A+B:i?B:A;
      return bar(32,52+i*57,296,d,t,teal,fog,21)+words(180,94+i*57,round(d)+' g / '+round(t)+' g · '+round(d/t*100,2)+'%');
    })+track(1,b,100),
      item+'相差 '+round(abs(A-B))+' g，合计 '+round(A+B)+' g。'+(j?'合并后约占 '+round((A+B)*100/(m+a),2)+'%。':'甲、乙都必须使用各自质量作分母。')];
  }];
  const dissolve=(d,w,m,desc)=>['纸面平衡模型。'+desc+'。溶解度按每 100 g 水计，温度和溶质固定。拖动水量或总量，液相和底部固体分别计数。',[R('水量',10,150,w,'g',5),R('物质总量',0,80,m,'g'),R('给定溶解度',5,60,d,'g')],([s,a,L])=>{
    const cap=round(s*L/100),v=Math.min(cap,a),r=round(a-v),f=round(100*v/(s+v),2);
    return [head(a>=cap?'平衡时饱和':'尚未饱和')+cup(88,152,122,30+55*s/150)+grains(88,150,Math.ceil(r/4))+
      bar(175,70,158,Math.min(1,a/cap),1,teal,fog)+words(254,56,'上限 '+cap+' g',145)+tag(254,112,'已溶 '+v+' g',147,mint)+words(253,148,'未溶 '+r+' g',144)+track(1,a,80),
      '溶液质量 '+round(s+v)+' g，质量分数 '+f+'%。'+(r?'未溶物不进分母。':'还可溶 '+round(cap-v)+' g。')];
  }];
  const ordering=(name,labels,edges,q)=>['每个箭头表示前者排在后者之前。逐步展开证据，点选要核对的一对对象。只有能沿同向箭头到达，才可推得先后。',[R('可用关系',1,edges.length,edges.length,'条'),C('核对对象',labels.map((v,i)=>v+' 与 '+labels[(i+1)%labels.length]),q)],([n,k])=>{
    const pairs=edges.slice(0,n),pos=labels.length===3?[[76,128],[180,55],[284,128]]:[[64,61],[270,61],[270,134],[64,134]],reach=(a,b)=>pairs.some(([i,j])=>a===i&&(b===j||reach(j,b))),j=(k+1)%labels.length;
    return [head(name+' · '+n+' 条')+pairs.map(([i,j])=>{
      const [x,y]=pos[i],[a,b]=pos[j],d=Math.hypot(x-a,y-b),u=(a-x)/d,v=(b-y)/d;
      return arrow(x+u*35,y+v*35,a-u*35,b-v*35,teal,3);
    }).join('')+repeat(labels.length,i=>tap(1,i,tag(...pos[i],labels[i],61,i===k||i===j?mint:paper)))+track(0,n-1,edges.length-1),
      labels[k]+' 与 '+labels[j]+'，'+(reach(k,j)?'前者在先。':reach(j,k)?'后者在先。':'目前两者之间顺序待定。')];
  }];

  const counts=(name,p,q,a,b,c)=>['按'+name+'调节两类个数，分别计贡献和总和。',[R(p,1,6,a,'个'),R(q,1,6,b,'个')],([m,n])=>[
    head(name+' · 每个分别为 '+c.join('、'))+repeat(2,i=>repeat(i?n:m,j=>dot(46+j*34,71+53*i,12,i?blue:teal))+words(285,75+i*53,(i?n:m)*c[i]))+track(0,m-1,5),
    '总和 '+(m*c[0]+n*c[1])+'，当前个数比 '+m+'∶'+n+'。']];
  register([
    ["dissolve-vs-disappear","用回收证据解释溶解","食盐能分散在水里形成溶液。肉眼看不到原来的颗粒，不等于盐已经消失。",'dissolve',36,100,24,'析出与回收'],
    ["water-cycle-condensation","用冷凝解释小水滴的形成","空气里的水蒸气遇冷时，在合适条件下可凝成很小的液滴。可见的水雾或云常含许多并聚的小液滴。",'condensation','杯壁小水滴',1],
    ["sort-properties-rule","按一项明确的材料特征进行分类","同一批物品按用途和按材料可以得到不同的分组。分类前先确定标准，如都用可弯曲性或都用材料种类。",'branches','材料',['磁铁吸引','不明显'],[['铜片',2],['木块',2],['铁片',1]]],
    ["evaporation-surface-wind","用水面、风和温度解释晒干时间","一定条件下，铺开湿物品增大蒸发面积，流动空气能带走近表面的湿空气，较高温度也常使蒸发较快。",'evaporate','晒干',1,0],
    ["static-separate-by-magnet","用导磁差异分离含铁固体","常见磁铁能吸引铁和某些含铁材料，许多金属如纯铝、纯铜不会被普通磁铁明显吸引。磁选要依赖混合物成分的磁性差异。",'branches','含铁物分离',['可磁选','留下'],[['铁屑',1],['细砂',2],['盐粒',2]]],
    ["filter-turbidity-no-potability","用可见浑浊变化说明过滤结果的边界","拦住大于空隙的悬浮颗粒后，水可能看起来清一些。透明的水里仍可能有肉眼看不见的东西，课堂模型只能检验记录到的外观变化。",'membrane',15],
    ["object-description-observed-property","用别人能复核的词描述物体特征","颜色、外形和表面特征可以直接观察。说“左边有两道沟”比“它很好看”更容易让别人找到同样证据。",'folder','特征词',['颜色','质感','形状'],['红色','粗糙','球形']],
    ["surface-roughness-same-contact","用相同观察方法比较材料表面粗糙程度","有些材料正反两面不同，表面凹凸会影响触感。用相似的力度和路线摸同样大的区域，结果更可比。",'compareProof','表面','材质','甲','乙','力度','粗糙格',4,7,9],
    ["solid-liquid-gas-shape-volume","用形状和占用空间的改变比较常见物态","在一般课堂条件下，完整固体可保持自身形状，液体可换形但在未损失时体积近似不变，气体可充满它能到达的空间。",'stateMatter','形状比较',0],
    ["sieve-size-threshold-separation","用孔径与颗粒尺寸的关系选择筛网","孔径选在两类颗粒的典型尺寸之间，有机会让小颗粒通过、大颗粒留下。两类粒径有重叠时，单个筛网可能不能完全分开。",'membrane',20],
    ["separation-salt-sand-two-step","用两步验证分开不溶颗粒与可溶物的方案","沙和盐的小模型中，水可溶盐，过滤拦下沙，盐留在滤过的水里。若让滤液自然蒸发，可看到盐留在容器中。",'membrane',30],
    ["water-boiling-plateau-evidence","用气泡分布和温度记录辨认沸腾","在外界气压比较稳定时，水沸腾会有大量气泡在内部形成并上升；持续供热时，液体温度可在一段时间内近似保持。",'boil',0],
    ["wax-change-melting-versus-burning","用冷却后的蜡和燃烧产物区分状态变化与形成新物质","演示记录中，固体蜡可熔成液态并冷却凝固，主要是状态变化。蜡蒸气燃烧可形成水和二氧化碳等产物，产生新物质。",'branches','蜡的变化',['物态改变','有新物质'],[['熔化',1],['凝固',1],['燃烧',2]]],
    ["roots-water-uptake-blank-control","用同容器空白对照分辨吸水与水面蒸发","若有根容器的水量下降超过无植物对照，且蒸发条件相近，结果支持根从水中吸收水。仅见一个杯水面下降不能排除蒸发。",'pair','吸水空白',19,3,'mL','net','总减少','蒸发'],
    ["liquid-oil-water-layering","用静置后重新出现的界面区分暂时分散与均匀混合","食用油和水在一般条件下不能像盐水那样成为均匀的一层。搅动可使油散成小滴，静置后通常会重新分层。",'mixture','油和水',1],
    ["metals-mixed-property-evidence","用多项外观和用途记录识别常见金属并避免单一线索","铁、铜、铝等是常见金属，性质并不完全相同。一些金属有光泽，普通磁铁也不会明显吸引所有金属，选材要核对相关证据。",'filter','金属线索',['铁','铜','铝'],'银白色',[0,2],'磁铁吸引',[0],0],
    ["animal-classify-by-observed-legs","用同一计数规则比较动物足数并处理看不清的部分","按足数分组时先明确什么算足，再看完整清楚的视角。遮挡、翅膀盖住等情况需要补观察，不能把未看见当作不存在。",'pair','动物足数',6,2,'条','sum','确认','遮挡待核'],
    ["mineral-scratch-resistant-evidence","用成对划痕结果判断相对硬度并排除擦痕","硬度比较关注一种材料是否能在另一种表面留下持久的刻划痕。落在表面的粉末颜色可擦去，不一定代表已留下凹槽。",'required','硬度证据',['同样方法','永久划痕','反向核对'],[1,2,0]],
    ["natural-manufactured-object-materials","区分人的制作和材料来自自然这两件事","原来的石头属于自然物，人把石头雕成装饰品后得到人造物。人造物仍可使用来自自然的材料。",'branches','来源',['自然','加工'],[['石块',1],['木椅',2],['陶杯',2]]],
    ["reusable-package-label-evidence","根据完好和使用条件判断能否继续使用包装","纸盒等包装可先看有没有破漏，并弄清后续用途。完好纸盒可按班级规则装干净的纸片，分类回收则交由回收系统。",'required','包装再用',['结构完好','用途合适','清洁合格'],[1,2,1]],
    ["evaporation-wet-dry-thermometer-comparison","用湿套和干套测温记录识别水蒸发时的降温","水在湿套外表面蒸发时，会从周围取走一些热。保持温度计、布套和气流条件可比，检验起初的读数差是否主要随着蒸发发生。",'pair','同地测温',24,20,'℃','delta','干套','湿套'],
    ["paper-fiber-water-reform","用纸纤维模型解释旧纸可以重新形成一张纸","纸由许多纤维连成片。课堂示意图里，分散的湿纤维铺到可排水的网上，水分减少后可重新连成纸片。这与拿原纸背面继续写不同。",'splitFlow','纸纤维',50,42,'g','再生纸','损失'],
    ["rust-marks-vs-surface-debris","用连续照片区分铁上的新锈斑与沾在表面的同色泥点","红棕色可能来自锈，也可能来自附着的泥土等。可读给定记录，核对同一物件原来是否干净、颜色怎样出现、擦去松散物后还剩什么。",'archive','铁片斑点','照片','褐色斑点','复核报告','新生锈迹','颜色决定身份'],
    ["common-metals-match-names-and-purposes","从生活用品认出铁、铜和铝等常见金属","铁可以用于制造某些工具，铜可以用作导线内部的导体，铝可做轻薄的箔。认识材料时可以先看标注或已知部件。塑料手柄与金属工具头能出现在同一物品中，发亮或被磁铁吸引都不能单独用来给所有金属分类。",'folder','制品',['铁钉','铜丝','铝箔'],['铁','铜','铝']],
    ["water-dissolving-versus-settling-in-small-samples","用搅拌和静置后的现象分辨哪些颗粒能在水中溶解","少量食盐或白糖能在水中溶解，充分搅拌后通常不再看见颗粒。沙可能一时在水里散开，静置后仍能寻到杯底的颗粒。有些液体与水也不能均匀混合，例如食用油，静置后通常会重新分层。",'mixture','水中颗粒',2],
    ["recoverable-material-sort-by-rule","按当地规则把可回收材料和需另一处理方式的物品分开","不同地区的收集标识可能不同。先读题给规则，再核对物件的材料和是否符合清洁等条件。“能再用”指保留原物再次使用；“回收”是把符合要求的废旧材料交给收集或再加工渠道。",'folder','分类依据',['材料标识','本地规则','特殊废物'],['材料类别','投放去向','按专门规定']],
    ["air-is-mixture-role-by-example","用组成和用途区分空气中的几种气体","空气中含氮气、氧气和少量二氧化碳等。人和许多动物进行呼吸需要氧；绿色植物在有光等条件时可利用二氧化碳和水制造有机物。空气不是纯氧，这些气体在不同过程中承担不同作用。",'air','空气组成',100,21],
    ["shape-change-material-evidence","用前后可见特征区分形状变化和材料变化","一张白色纸剪为几块，外形和每块尺寸变了，碎片依然是纸。判断其它变化时要看是否有独立证据说明产生了不同物质，不能只凭恢复原形容易不容易来下结论。",'branches','前后变化',['外形','新物质'],[['纸张折叠',1],['铁生锈',2],['蜡熔化',1]]],
    ["resource-origin-to-product-and-recovery","从矿产来源追踪材料、制品与回收措施","有些矿石经过选矿和冶炼可提供金属，金属再加工成线材或工具。从原料到制品有多个环节。可使用回收的合适材料来减少一部分新开采需求，但不是把成品扔出后它就自动变成矿石。",'folder','矿产路径',['矿山','冶炼厂','回收站'],['矿石','金属材料','旧金属']],
    ["periodic-table-history-order-and-regions","读周期表的编制证据并辨认金属与非金属元素的大致分布","早期多位科学家曾按相对原子质量和性质寻找重复规律。门捷列夫给尚未发现的元素留出空位，并用邻近元素的规律预估它们的性质。现代周期表按原子序数即质子数递增排列。金属元素大多在表的左侧和中部，非金属元素主要在右上方；氢位于左上方却是非金属。不能只凭一条分界线给所有元素下结论。",'branches','元素',['金属','非金属'],[['铁 Fe',1],['铜 Cu',1],['氧 O',2]]],
    ["direct-constituents-atom-molecule-or-ion","按直接构成的粒子区分常见物质的微观模型","氧气中有一个个氧分子，每个含两个氧原子。金刚石由碳原子连成延伸的结构，不由若干独立的碳分子组成。固态氯化钠是钠离子、氯离子的规则排列，NaCl 表示两种离子的最简数目比，而非表示每一对离子独立成一个分子。原子可以连接成分子；离子的净电荷不同于中性原子。描述模型时先说研究的是哪种物质和状态。",'branches','构成粒子',['分子','原子','离子'],[['氧气',1],['金刚石',2],['氯化钠',3]]],
    ["trace-element-to-oxide-to-acid-or-base","用已知反应记录追踪单质、氧化物与酸碱之间的转化","典型资料包括钙形成氧化钙，氧化钙与水形成氢氧化钙；另一例是碳充分氧化形成二氧化碳，二氧化碳溶于水后有一部分形成碳酸。这些是具体物质在适当条件下的转化。不能把每种金属氧化物都说成能与水直接生成碱，也不能把所有非金属氧化物归为同一种变化。先区别物质类别，再用给定记录判断箭头能否成立。",'folder','氧化物记录',['二氧化碳','氧化钙','反应依据'],['可形成碳酸','可形成氢氧化钙','查新物质']],
    ["compare-copper-iron-and-aluminium-sample-observations","用相同方法比较铜、铁、铝样片的表现","磨过的部位可以看有无光泽，弯一弯可以比较弯曲程度，轻敲时听声音，轻锤后可以看样片的形状变化。比较时在同一轮尽量用相近尺寸的样片和相同的方法，记录每一项的实际结果。不同金属可有共同的表现，容易弯的程度等也可能不同。换材料时先问物品要完成什么任务，再看相关实测表现。",'compareProof','等长金属片','样片','铜','铁','粗细','相对导电格',10,3,1],
    ["match-common-alloy-products-to-their-uses","从材料说明认合金，按用途解释为什么选用","把金属同别的金属或非金属用一定方法合成，可以得到合金。古代青铜以铜为主，常含锡等成分。生活中的铝合金车架和不锈钢锅具用于不同任务；同样是合金，轻重、是否容易变形等表现也不一定一样。判断用料要核对产品说明和与该用途有关的证据。",'selection','导线材料',[18,16,25],[11,6,13],'导电',9,22],
    ["water-flow-and-no-fixed-shape","从流动和容器变化说明水没有固定形状","水会从高处流向低处，装在什么形状的容器里就呈现什么形状，没有确定的形状。水位高低还受容器粗细影响，不能只凭两个不同杯子的水面高低比较水的多少；要比较水量需用同样量杯或看刻度。",'stateMatter','水和容器',1],
    ["dissolving-uniform-stable-evidence","用均匀稳定分散的证据辨认溶解","白糖和酸梅晶充分搅拌后均匀、稳定地分散在水中，颗粒看不见，这是溶解。沙子、木屑搅拌后可能暂时被搅起，静置后会沉底或浮起，没有均匀稳定地分散。只看搅拌时水变浑或短时看不见颗粒，不能直接判定溶解。",'mixture','稳定样品',0],
    ["dissolving-recovery-and-separation","用蒸发回收和静置分层检验溶解","盐水中的水蒸发后，盐会重新形成晶体，说明盐还溶在水里，没有消失。油搅拌后暂时分散，静置又和水明显分层，说明没有均匀稳定地溶解。盐水、糖水和白醋能与水均匀混合，食用油难溶于水；沙子最难溶解。",'dissolve',36,90,32,'减少水量'],
    ["compare-water-and-air-properties","比较水和空气的可见特点与空间表现","水和空气都没有颜色、没有气味、没有味道，都能流动，没有确定的形状。水通常看得见、摸得着，空气通常看不见、摸不着。空气会流动、占据空间；气味能提供安全信息，例如燃气味提示可能泄漏，应立即告诉大人。",'stateMatter','水和空气',2],
    ["pottery-from-clay-and-kiln","从黏土到陶器说明自然材料的加工","陶器以黏土为主要原料，捏制成型、干燥后放入窑内烧制；瓷器用更好的瓷土和更高温度烧制。陶器和瓷器都说明自然材料经过人的设计加工成为人工产品，材料来自自然，成品是人造的。",'folder','陶器',['原料','加工','制品'],['黏土','成型与烧制','陶罐']],
    ["liquid-flow-shape-and-volume","归纳液体特征并用同一量具比较体积","水、油、洗手液都能流动，没有确定形状，有确定体积和质量；静止时液面一般保持水平。容器形状不同时，液面高低不能直接比较多少，要倒入同一量筒或量杯测量；读数时视线与凹液面最低处相平，单位是毫升。",'stateMatter','液态试样',1],
    ["building-materials-natural-and-manufactured","区分建筑材料的来源和天然人造属性","常见建筑材料有木材、石材、钢材、水泥、玻璃、砖、涂料等，各有特点和用途。能直接从自然界获得并使用的材料叫天然材料；不能直接获得、需人类加工后才能使用的叫人造材料。砖由黏土烧制，水泥由石灰石等加工，玻璃由多种原料加工，都是人造材料，但原料仍来自自然。",'branches','建材',['天然','人造'],[['石块',1],['玻璃',2],['水泥',2]]],
    ["solubility-limit-and-fair-test","测量一定量水的溶解限度并做公平对照","一定条件下，一定量的水只能溶解一定量的食盐；加到不再溶解时，前一勺完全溶解、后一勺开始有剩余。比较搅拌、加热、压碎对溶解快慢的影响时，只改变一个条件，其他条件相同，并用“看不见剩余固体”作为统一终点。",'dissolve',36,100,40,'规定温度'],
    ["crystallization-and-salt-sources","用蒸发结晶析出食盐并了解盐的来源","盐水中的水蒸发后，溶解的食盐以晶体状态析出，这叫析出。加热浓盐水要戴护目镜、用外焰、慢慢搅拌，不碰发热的蒸发皿。海盐来自海水，池盐来自咸水湖，岩盐来自地下盐层，井盐来自深井盐水；其他可溶固体也可能通过蒸发析出。",'dissolve',36,50,30,'食盐析出'],
    ["choose-separation-methods-by-properties","按物质特点选择分离混合物的方法","分离混合物前先分析每种物质的特点：颗粒大小不同可筛，铁屑可被磁铁吸，食盐能溶于水而沙、木屑不能。盐和沙先加水溶解、过滤出沙，再蒸发滤液回收盐；盐、沙、铁屑可先用磁铁吸铁，再溶解、过滤、蒸发。方法要针对特点，不能只凭外观。",'branches','分离依据',['尺寸','磁性','挥发性'],[['筛分',1],['磁选',2],['蒸发留盐',3]]],
    ["mineral-resources-and-products","追踪矿产到制品并说明节约利用","矿产是埋藏在地下或分布在地表、有利用价值的矿物和岩石等，分为能源、金属、非金属和水气矿产。铁从铁矿石中提炼，经高炉加热成铁水，再加工成钢材和汽车零部件。我国矿产种类较多，但人均储量较低、部分依赖进口，必须节约、回收和合理利用；矿产资源属于国家所有，开采要遵守环保法律。",'splitFlow','旧钢材',60,49,'kg','再利用','余量'],
    ["evaporation-air-and-sealed-control","用敞开与密封对照判断水蒸发进入空气","常温下液态的水会慢慢变成水蒸气散发到空气中，这种现象叫蒸发。水蒸气通常无色透明，肉眼看不见。把湿布敞开放在空气中会变干，密封在袋中则不易散发；袋内水蒸气遇冷还会凝结成小水珠。用敞开与密封对照，可以排除“水凭空消失”的想法。",'collect',1],
    ["condensation-on-cold-surface","用冷热表面对比说明水蒸气遇冷凝结","水蒸气遇冷会变成小水珠，这种现象叫凝结。热水杯上盖冷玻璃片，杯内水蒸气碰到冷玻璃凝结成水珠；热玻璃片温度较高，水珠少。冷饮杯外壁和冬天窗玻璃内侧的水珠，都来自空气中的水蒸气遇冷，而不是杯内或室外直接渗水。",'condensation','冷表面',1],
    ["boiling-temperature-and-state-change","从气泡和温度记录认识水的沸腾与沸点","给水加热时，水温先上升；当水中出现大量气泡、气泡上升变大、水面剧烈翻腾时，水沸腾了。一般情况下水在 100 ℃ 沸腾，这个温度叫沸点；沸腾时继续吸热，温度基本不变，水量逐渐减少。看到的“白汽”是水蒸气遇冷凝结成的小水滴，水蒸气本身看不见。气压越低，沸点越低。",'boil',2],
    ["burning-products-and-air-composition","用燃烧产物和空气成分判断化学变化","空气是多种气体的混合物，氧气约占 21%，氮气约占 78%，二氧化碳等其他气体约占 1%。氧气支持燃烧；蜡烛燃烧时，干燥玻璃杯内壁出现水珠说明生成水，澄清石灰水变浑浊说明生成二氧化碳，还可能产生炭黑。蜡烛熔化、蜡油凝固只是状态变化，没有新物质生成，是物理变化；燃烧生成新物质，是化学变化。",'archive','空气与产物','组分表','含氧气','产物鉴别','出现新物质','全部质量去向'],
    ["iron-rust-conditions-and-prevention","用控制变量研究铁生锈条件并选择防锈方法","铁锈和铁的性质不同，铁锈不是铁，铁生锈生成了新物质，属于化学变化。铁在潮湿、同时有水和空气的环境中容易生锈。四瓶铁钉实验中，1 号有空气无水、2 号有水有空气、3 号有水无空气、4 号无水和空气，通过对照研究水和空气的作用。刷漆、涂油、搪瓷、擦干、使用干燥剂等都能隔绝水或空气，从而防锈。",'corrosion',0],
    ["food-spoilage-factors-and-preservation","用水分温度对照研究食物变质并选择保存方法","食物变质后产生有害物质，是化学变化，常与细菌、真菌等微生物有关。可以通过观察新鲜程度、气味、软硬状态和查看保质期辨别。馒头片实验中，1 号室温含水、2 号冷藏含水、3 号室温干燥、4 号冷藏干燥，用对照研究水分和温度的影响。冷藏降温、密封或充氮隔绝氧气、干燥脱水和防腐剂抑制微生物都能延长保存时间。",'table','保存档案',['温度甲','温度乙'],['较干','较湿'],[['未见变化','有变化'],['有变化','未登记']],0,1,'只查资料。'],
    ["acids-bases-indicators-and-gas","用指示剂和产气现象辨认常见物质变化","紫甘蓝汁是酸碱指示剂，遇酸性物质变红，遇碱性物质变绿，遇中性物质不变色。白醋与小苏打、石灰石接触会产生气泡，生成二氧化碳。纸燃烧、白糖加热变色燃烧、酸碱反应等都有新物质生成，是化学变化；白糖熔化只是状态变化，是物理变化。产生新物质的变化常伴随发光、发热、产生气体、变色或沉淀等现象。",'archive','物质变化','观察表','产生气泡','鉴别报告','有新物质','气泡单独定性'],
    ["fog-and-cloud-formation","用遇冷凝结解释雾和云的形成","空气中水蒸气遇冷会变成小水滴或小冰晶，看起来白白的，这就是云或雾。云在高空中形成，雾发生在地面附近的低空中；半山腰的云飘过来时，身处其中的人感觉是雾，山脚下的人看它是云。云和雾本质相同，只是形成高度不同。",'condensation','云雾',2],
    ["paper-recycling-calculation-and-waste-sorting","计算废纸再生效益并按四类分垃圾","制造 1 吨纸约消耗 2.5 吨木材，还会消耗水和煤。回收 1 吨废纸可生产 800 千克再生纸，相当于少砍 17 棵树。垃圾传统填埋和焚烧会污染环境，可回收物、有害垃圾、厨余垃圾和其他垃圾要分类投放；厨余堆肥、建筑垃圾再利用和焚烧发电都能变废为宝。",'unit','再生纸','废纸',5,'吨','每吨再生量',800,'kg/吨','*','kg'],
    ["compare-property-observations-with-product-tests","用两种检测记录区分物理性质与化学性质","先看测试是否改变了物质身份，再比较被测量的性质。",'branches','性质',['物理','化学'],[['熔点',1],['可燃性',2],['密度',1]]],
    ["compare-boiling-plateaus-at-different-pressures","在不同气压下比较沸点","固定液体种类，在持续沸腾阶段比较温度和外界气压。",'boil',3],
    ["apply-dry-air-volume-fractions","按干燥空气体积份额计算气体量","各组分的体积分数均以相同条件下的整份干空气为分母。",'air','干燥空气',200,21],
    ["separate-water-composition-from-physical-form","用组成与溶解证据解释水的作用","把水的物态、元素组成和所携带的溶质作为三个量分别追踪。",'archive','水','组成证据','水的元素','溶解记录','溶剂作用','溶解一切物质'],
    ["select-water-cleanup-by-impurity-form","按杂质的状态和去向选择净水环节","说明某个环节拦下或留下什么，并说明哪项杂质还能通过。",'membrane',12],
    ["infer-metal-order-from-comparable-observations","按相同条件下的记录给金属活动性排序","用同条件反应或相互置换来排序。只观察速度时核对样品面积与温度。",'ordering','置换证据',['甲','乙','丙'],[[0,1],[1,2]],2],
    ["separate-water-and-oxygen-in-rust-evidence","用成对观察解释铁锈蚀及防护","比较铁、氧和水都有的组与仅缺一种条件的组，检查涂层是否完整。",'corrosion',1],
    ["choose-an-alloy-from-service-data","按实际工况选择合金","先识别合金的组成，再按工作温度、承载或变形要求取舍。",'selection','合金零件',[21,24,18],[12,8,6],'耐蚀',8,23],
    ["trace-ore-to-steel-and-finished-product","从矿石、钢材到工程成品跟踪证据","区分取得金属、改变钢材性能、制成构件，并用交付和性能资料解释采用情况。",'archive','钢材','原料表','矿石来源','部件表','钢材用途','实际再生量'],
    ["audit-metal-recycling-material-balances","用流量台账核对废金属的实际再利用","把收集总量、分选后金属和进入新产品的数量分别记账。",'splitFlow','废金属',80,62,'kg','投入生产','未再利用'],
    ["compare-acid-base-indicator-and-reaction-evidence","用两类证据辨别酸碱和用途","用指示剂识别酸碱性，结合被处理物、用途标签及操作边界选择适用材料。",'scale','常温样品',3,8],
    ["identify-common-salts-from-data-and-labels","用成分表与性质区分四种常见盐","同时核对化学式、溶解性或用途，食品应用还要核对产品级别。",'salt','盐的成分',3],
    ["choose-ph-tools-for-the-question","按比较精度选择酸碱检测工具","粗分酸碱与比较接近的读数需要不同分辨能力，并保持比较条件相同。",'scale','相近记录',6.3,6.6],
    ["read-element-cells-without-confusing-a-substance","从周期表方格追踪元素和物质","用原子序数识别元素，让元素符号、原子数和单质的说法各自有据。",'folder','元素',['符号','原子序数','相对原子质量'],['元素身份','质子数','质量相对值']],
    ["balance-valences-in-a-neutral-formula","由正负化合价确定最简原子数比","使正负化合价总和为零，最后把原子个数比化成最简整数比。",'counts','化合价求和','镁','氯',1,2,[2,-1]],
    ["separate-nuclear-identity-and-electrons","用原子结构图核对电荷和元素身份","质子数确定元素，核外电子数与质子数的差决定单原子粒子的净电荷。",'atom',6,6],
    ["track-valence-electrons-during-bonding","从粒子模型区分电子转移与共享","先比较反应前后原子核，再数模型中电子的位置，区分转移与共享。",'branches','电子',['转移','共享'],[['失电子',1],['得电子',1],['共用电子对',2]]],
    ["count-formula-units-before-summing-relative-masses","按化学式计数再求相对质量","化学式的下标和括号决定各元素的原子数，查表后把各项相对质量加总。",'counts','相对分子质量','氢','氧',2,2,[1,16]],
    ["compare-atomic-models-with-observations","根据观测结果检验原子模型","把新旧模型各自预期的结果与实际观察对照，说明新证据能判断的结构范围。",'atom',6,7],
    ["classify-samples-at-two-composition-levels","用物质种数和元素种数两次分类","先看样品有几种物质，再判断纯净物中元素种数与组成类别。",'branches','分类',['混合物','单质','化合物'],[['空气',1],['氧气',2],['水',3]]],
    ["track-filtrate-crystals-and-mother-liquor","跟踪过滤、蒸发和结晶后的物质去向","区分滤渣、滤液、晶体和母液，依据给定溶解度变化选择分离方法。",'dissolve',30,80,27,'分离固体'],
    ["test-material-classification-with-independent-properties","用独立性质验证一种分类","以已知成分定类，再选择能区分具体样品的检测，注意同类物质的差异。",'filter','性质',['铜','木块','铝'],'导电良好',[0,2],'紫红色',[0],0],
    ["model-phase-changes-with-the-same-particles","用同一类粒子表示三态变化","追踪粒子的种类、数目、距离与运动范围，用模型保留同一种物质的身份。",'phase','同物质',0,1],
    ["identify-solute-and-solvent-through-sampling","用分层取样和析晶记录解释溶液","均匀稳定溶液中任意等质量样品的组成相同，析晶后需再看母液。",'mixture','静置观察',0],
    ["distinguish-saturation-from-mass-concentration","按溶解限度与实际含量分别判断浓稀和饱和","先固定溶剂质量与温度，用已溶质量判是否到限度，用质量分数比较浓稀。",'dissolve',32,100,28,'同温'],
    ["identify-dispersed-droplets-and-suspended-solids","按分散相和静置记录辨别液体混合物","记录分散的是分子、固体颗粒还是液滴，并检查静置后的变化及溶剂条件。",'mixture','液体混合物',1],
    ["close-the-solution-mass-balance-before-labelling","核算配制和转移后的溶质质量分数","用已溶溶质除以整份溶液质量。损失前后说明是水、固体还是均匀溶液。",'weights','转入记录','溶质',10,80,50,20,1],
    ["separate-product-identification-from-energy-change","从产物证据判别变化并单独解释能量","颜色、气泡与温度是线索，识别产物和比较空白可支持关于物质或能量的结论。",'archive','双重记录','能量表','温度变化','成分表','是否有新物质','温升直接定性'],
    ["check-combustion-conditions-and-catalyst-claims","用已有对照资料判断燃烧条件和催化作用","从给定记录识别改变的条件。催化剂的判据还包括反应前后的质量与化学性质。",'required','燃烧记录',['可燃物','氧气条件','温度条件'],[1,1,2]],
    ["compare-fast-and-slow-oxidation-from-a-time-series","用时间序列区分缓慢氧化与燃烧","从变化所需的时间、生成物及能量释放情况说明同属氧化的不同过程。",'series','氧化温度',[20,21,23,26,30],'℃',1,3],
    ["classify-reactions-from-reactants-and-products","根据反应前后物质类别识别基本反应类型","先确认生成了新物质，再分别核对反应物和生成物中单质、化合物的种类数。",'branches','反应',['化合','分解'],[['多种生成一种',1],['一种生成多种',2],['水分解',2]]],
    ["separate-scale-boundary-from-atom-conservation","用系统边界解释反应称量结果","先画出天平称量的边界，追踪气体出入，再按天平分辨力比较读数。",'pair','系统内质量',56,54,'g','net','最初','最终'],
    ["read-mass-ratios-from-balanced-formulas","从已配平的方程式换算质量比","用系数乘相对质量得到对应物质的质量份额，再核对样品纯度和反应进度。",'unit','水与氧气','反应组数',2,'组','每组36份水对应氧气',32,'份','*','份'],
    ["check-one-shared-trait-against-every-animal-in-the-diagram","逐个核对动物图，把每种动物都有的特征写入共同栏","中间的共同栏表示这一组里的每一种动物都有这个特点。新加入一种动物时，需要拿它再查一遍。",'filter','交集',['金鱼','猫和兔','鸡'],'有取食记录',[0,1,2],'用鳍游泳',[0],0]
  ],{dissolve,condensation,branches,evaporate,membrane,folder,compareProof,stateMatter,boil,pair,mixture,filter,required,splitFlow,archive,air,selection,collect,corrosion,table,unit,ordering,scale,salt,counts,atom,phase,weights,series});
  const eye=q=>['教学光路，固定视网膜位置。比较眼球模型的会聚能力，改变附加光焦度，尝试让远处平行光会聚在屏上。',[C('模型',['焦点偏前','恰在屏上','焦点偏后'],q),C('附加镜片',['凹透镜','无','凸透镜'],1)],([k,m])=>{
    const r=145/(1+.15*(m-k)),x=118+r;
    return [board()+oval(192,92,107,69,ice,teal,2)+oval(118,92,13,52,sky,blue,1)+line(263,37,263,147,rose,4)+
      repeat(3,i=>{const y=92+(i-1)*34;return line(15,y,118,y,orange,2)+line(118,y,336,y+(92-y)*218/r,orange,2)})+
      pin(x,92)+tag(211,22,'视网膜位置固定',158)+choose(['凹透镜','无','凸透镜'],m,1),
      '按贴近薄镜的合成焦度示意，焦点'+(m===k?'恰好在屏上。':x<263?'仍落在屏前，需要减弱会聚。':'仍落在屏后，需要增强会聚。')];
  }];
  const reversePath=(name,d,u)=>['在'+name+'中高亮单程和往返，检查总路程是否含两个相等段。',[R('单程',d/2,2*d,d,u,d/10),C('计入',['单程','往返'],1)],([n,k])=>[
    head(name+' · '+round(n*(1+k))+' '+u)+vector(31,70,147*n/d,0,teal)+fade(k?1:.14,vector(31+147*n/d,117,-147*n/d,0,rose))+line(31+147*n/d,70,31+147*n/d,117,ink,2)+track(0,n-d/2,1.5*d),
    '单程 '+n+' '+u+'，往返 '+round(n*2)+' '+u+'。']];

  const sunshine=q=>['光线平行。选择光线与板面法线的夹角，保持板面大小不变，比较理想接收量。忽略天气与遮挡。',[R('入射角',0,90,q,'°'),R('正对时能量',10,100,70,'份')],([a,n])=>[
    board()+sun(52,84)+repeat(7,i=>vector(84,43+13*i,90,0,ochre))+place(241,89,line(0,-72,0,72,teal,9)+line(-60,0,60,0,slate,2,'3 3'),1,a)+track(0,a,90),
    '有效正投影约 '+round(cos(a)*100,1)+'%，接收到 '+round(n*cos(a),1)+' 份。']];
  const planets=q=>['按离太阳平均距离从近到远排列。移动轨道标记，比较内外行星和邻近位置。横轴只表示次序。',[R('次序',1,8,q,''),C('标记',['所选行星','相邻行星'])],([n,k])=>{
    const names=['水星','金星','地球','火星','木星','土星','天王星','海王星'];
    return [head('第 '+n+' 轨 · '+names[n-1])+sun(18,89,.58)+repeat(8,i=>{
      const x=61+38*i;
      return tap(0,i+1,line(x,47,x,146,slate,1)+dot(x,91,[6,9,10,8,15,14,12,12][i],i<4?clay:blue)+words(x,139,i+1,24)+(abs(i+1-n)===k?dot(x,91,18,'none',orange,3):''));
    })+track(0,n-1,7),'突出 '+names.filter((v,i)=>abs(i+1-n)===k).join('、')+'。行星轨道按概念图示意。'];
  }];
  const coords=()=>['拖动经纬线交点。经度向东为正，纬度向北为正。经纬网为矩形示意。',[R('经度',-180,180,115,'°',5),R('纬度',-90,90,35,'°',5)],([a,b])=>{
    const x=180+a*.8,y=95-b*.66;
    return [head('经度 '+a+'° · 纬度 '+b+'°')+frame(36,35.6,288,118.8,12,6)+line(x,36,x,155,rose,2)+line(36,y,324,y,teal,2)+pin(x,y)+track(0,a+180,360),
      (a===-20||a===160?'东西半球边界':a>-20&&a<160?'东半球':'西半球')+'，'+(b===0?'赤道':b>0?'北半球':'南半球')+'。'];
  }];
  const calendar=q=>['北半球四季示意。地轴方向近似固定，圆轨道和各位置间隔为简化，比较北端向阳程度。',[C('位置',['春分','夏至','秋分','冬至'],q),C('标示',['地轴','轨道'])],([k,j])=>[
    board()+sun(180,97,1.15)+oval(180,97,111,65,'none',j?teal:fog,2)+repeat(4,i=>{
      const x=180-111*sin(i*90),y=97+65*cos(i*90);
      return tap(0,i,dot(x,y,21,i===k?blue:sea)+(!j?vector(x-13,y+25,26,-50,i===k?rose:slate,2):dot(x,y,5,paper)));
    }),'当前位置 '+['春分','夏至','秋分','冬至'][k]+'，北半球'+['昼夜近等长','白昼较长','昼夜近等长','白昼较短'][k]+'。']];
  register([
    ["earth-material-weathering","区分原地岩石破碎与碎屑搬运","岩石受温度、水或生物影响可在原处破裂。水流或风把已有碎屑带走，是继续发生的搬运过程。",'branches','岩石变化',['风化','搬运'],[['原地碎裂',1],['水流带走',2],['风吹沙粒',2]]],
    ["moon-reflected-light","用反射光解释月亮为何可见","月面反射照到它的阳光。地面观察者看到的是达眼的反射光。",'lightPath','月球表面'],
    ["rainfall-gauge-level-surface","用相同开口和时段比较积雨深度","用敞口水平、直壁的容器直接集雨，可读取水深表示该处降水深度。要比较两地点的雨量，应让观察时段一致，并避开屋檐和树冠等遮挡。",'pair','同时段雨深',12,17,'mm','delta','甲','乙'],
    ["runoff-ground-cover-compare","用同量降雨模型比较地表覆盖对径流的影响","植被覆盖的地面可能让部分水被截留或入渗，硬质地面通常更难入渗。模拟时应保持坡度与降水输入一致，并只比较可收集径流。",'compareProof','雨水径流','覆盖','裸土','草地','降雨量','径流格',8,4,7],
    ["sediment-deposition-current-model","从水流变慢解释不同颗粒的沉积位置","在常见流水中，流速减小时水流携带颗粒的能力减弱；同种材料的较粗颗粒往往比细颗粒更早沉降。自然地形还受洪水、物质来源等影响。",'series','沿河颗粒粒径',[12,7,5,2,1],'mm',1,4],
    ["water-cloud-rain-growth","区分云滴形成、长大和降落三个阶段","云由许多小水滴或冰晶组成。它们形成后要长大到足以有明显的下落速度，且有些在到达地面前还会蒸发。",'folder','云雨过程',['水汽凝结','小滴碰并','降水'],['形成云滴','液滴长大','向地面降落']],
    ["fossil-environment-evidence","用化石及其所在岩层推断过去的环境","岩层中的生物遗留或活动痕迹能提供过去环境的线索。多件同类证据和岩层的其他特征能增强判断，单个散落标本需要确认来源。",'archive','化石环境','化石形态','生物类群','地层记录','沉积环境','当日气温'],
    ["hazard-map-route-exposure","把危险区域和人员位置一起用于避险路线判断","同一危险区对不同位置的人影响不同。课堂演练按学校已给出的安全区域和疏散指示选择路径，核对沿途是否穿过受影响区域。",'required','避险图核对',['人员位置','风险区','官方路线'],[1,0,2]],
    ["magnify-same-sample-details","用同一样品对照放大镜能显示哪些细节","放大镜可以让细纹显得更大，便于分辨。同一个部位放大前后真实大小不变。比较工具效果时尽量维持光照和观察对象不变。",'scope','放大观察',0],
    ["rechargeable-renewable-process","用补给和耗用的证据区分可补给资源与一次性消耗","充电电池可储存从外部得到的电能，关键还要问电能怎样产生。利用可在相关时间尺度内补给的能源，与仅能充电是两个不同判断。",'pair','年度补给账',45,55,'份','net','补给','耗用'],
    ["moon-crater-model-limits","用教师展示的撞坑模型解释环形凹地及模型限制","小球落到细料模型能留下凹坑，周围材料可能被推开或散出。模型可表现撞击造坑的一种机制，不能用一个小坑推定每个真实结构的成因。",'archive','撞坑模型','模拟照片','环形凹地','尺度说明','大小比例','真实撞击速度'],
    ["planet-order-inner-outer-model","按离太阳平均距离的顺序定位行星","从靠太阳向外，八颗行星依次为水星、金星、地球、火星、木星、土星、天王星和海王星。顺序表示典型的轨道远近，不等同某时哪颗距地球最近。",'planets',3],
    ["solar-model-size-and-spacing","分别核查天体大小比例和天体间距比例","一张小图能把天体顺序画对，却常夸大行星图标或压缩远处间距。制作比例模型需说明分别缩放了哪些量。",'pair','两种缩小倍数',80,120,'倍','delta','直径','间距'],
    ["weather-time-location-record","在天气观察中同时标明时间、地点和可见现象","天气描述要带时间与地点。一处短时看见阴云或感到风大，只反映那一地点那一时段，不能自动代表整个城市或整天。",'required','天气记录',['时间','地点','现象'],[1,2,1]],
    ["wind-direction-origin-vane","把风向标稳定读数换成风吹来的地理方向","风向通常以风来自哪一边命名。为判断方向，应了解所用标记指向的是来风端，还是像旗带一样显示吹去方向。",'folder','风向标',['风从北来','风从西来','风从南来'],['北风','西风','南风']],
    ["air-temperature-shade-compare","选择能代表附近空气而不是受日晒物体的测温位置","气温表示空气的温度。温度计被太阳直晒、贴着热墙或放在窄盒里时，读数可能不能代表周围空气。",'compareProof','空气测温','位置','背阴','日晒','通风','℃',24,30,27],
    ["connected-water-cycle-route","把蒸发、降水、径流和下渗连成具有分支的循环路径","水从地表可进入空气，形成云并向地面降落。落到地面的水可入渗、流进水体，也可再回到空气。循环是多条相连的路线。",'cycle',1],
    ["volume-saltwater-freshwater-subsets","用整体与部分关系解释有水不等于容易利用的淡水多","地球的水分布中海水占很大部分，淡水又有不同储存形式。比较比例前先问分母是地球总水量，还是只考虑淡水。",'shareBar','淡水示意',100,3,'份','淡水','全部水量'],
    ["animal-length-series-one-individual","用可比较的连续记录说明同一个体尺寸怎样变化","比较同一个体的变化需保留日期和标识。用适当相同姿态、测量方式和单位可以减少测量差别；测量不应给动物造成干扰。",'series','同一个体长度',[4,5,8,11,13],'cm'],
    ["weather-symbol-forecast-actual","把图例、地点和时间用于解释天气预报并区别观测实况","天气预报用图例和文字表示某地某时段最可能出现的天气。观测记录描述在已到来的时段具体看见或用仪器测到的现象。两者相比，先核对同一地点和时段。",'archive','预报与实况','预报图','预计降雨','观测日志','实测雨量','所有地点一致'],
    ["wind-strength-same-indicator","用同种仪器和同一时段观察标准比较风力","风向说从哪边来，风力说强弱。不同旗条或传感器灵敏度不同，最好在同一布置和同一观察长度下记录多次。",'compareProof','风力','位置','东','西','仪器','风速格',3,5,7],
    ["weather-temperature-range-observed","用带时点的记录确定已测到的高低与温差","在同一地点用可比方法记录气温，可计算已记录的最高值与最低值之差。样点有限时，应写明这只是所记录时段的结果。",'series','等时气温',[11,16,21,19,13],'℃',1,2],
    ["earth-axis-orbit-almost-parallel","在四个轨道位置核对地轴是否仍近似指向同一远方","用同一年的示意模型时，地球公转到不同位置，地轴仍近似保持同一空间指向。不能把地轴画成每到新位置都转向太阳。",'calendar',1],
    ["sundial-calibrate-shadow-time","用钟表与影尖记录校对简易日晷","在教师指导下，只看落在晷面上的影子，把固定杆在已知时刻的影尖位置作为刻度。在相同地点、朝向和相近日期验证。季节变化时同一钟表时刻的影位也可能改变，要重新校对。",'projection',1],
    ["solar-panel-angle-output-control","比较受光方向怎样影响同一太阳能板的输出","同一块光伏板面对光源的方向变化时，单位面积接收的光可能改变。用课堂模型给定的测量读数比较，保持灯距、板的遮挡和负载一致。",'sunshine',30],
    ["data-zero-missing-record-meaning","在观察表中区分确实观察到零和缺少记录","到场按同样方法查找而没有发现对象，计数可以为零。未观察、看不清或装置失效要另作备注，汇总时可计算有效次数，避免让缺测像真实的零。",'folder','记录状态',['0','空栏','5'],['观测值零','缺测待查','观测值五']],
    ["track-without-seeing-animal","从脚印等痕迹提出动物来过的可能解释","地上的脚印可能留下动物活动线索。只看一个模糊足印时，可记录形状和地点，并保留动物种类未知。继续观察可补证据。",'archive','动物痕迹','痕迹图','脚印形状','对照图','可能类群','个体身份'],
    ["small-seasonal-leaf-fall-absence","用固定树枝记录落叶前后的变化","追踪校园同一枝条，分日期记叶片还在、数量减少或缺测。枝下看见叶片只表示地上有落叶，可能来自多棵树。",'series','同一枝条叶数',[18,14,12,4,0],'片'],
    ["sky-view-safe-day-evening","在安全位置比较白天与傍晚可见的天空现象","白天可以从天空整体亮度和地面光影记录日照，勿直接看太阳。傍晚天空变暗时，有时开始看见月亮和星。云层遮挡要另记。",'table','天空示例',['白天','傍晚'],['云','月亮'],[['少','未见'],['多','可见']],1,1,'未见不能证明不存在。'],
    ["compare-weather-using-local-visible-signs","用不同线索分别记录云、雨和风","乌云、下雨和有风可同时也可分别出现。看天空或窗外的可见现象来记录，区分云多、雨滴是否正在落和轻物有没有被风吹动。",'folder','天气记录',['云','雨','风'],['云量','雨深','风向和风速']],
    ["bib-number-object-record-check","用标签把观察记录连到实际样品","相似的叶片或石片先各放一格并给格子不同编号。观察表用同样编号，换位置时让编号一直跟着对应样品。",'folder','样品标签',['编号 A','编号 B','编号 C'],['记录 02','记录 03','记录 01']],
    ["rainfall-grass-drain-vs-concrete","按地面入渗与管道出口追踪雨水的两条去向","部分雨水可进到土壤，另一些在地表沿低路汇入沟口。遇到不同地面和路缘时，依据雨后积水、可相连排水路线和土壤湿印判断去向。",'splitFlow','模型降雨',60,27,'份','入渗','管道排出'],
    ["solar-beam-angle-area-energy","用同束光照出的光斑面积解释直射和斜射的差别","同束光正对平面时落在较集中的区域；平面倾斜时分散到较大的光斑。同样总光量分到较大面积，每一小块平均得到的光量较少。",'sunshine',60],
    ["nested-moon-earth-sun-path","用逐层参照说明月球绕地球同时随地球绕太阳","在地月示意图中，月球围着地球附近运动；从太阳作中心看，地球与月球整个系统绕太阳运行。不同描述选的参照不同，可以同时成立。",'orbital',2],
    ["layer-order-disturbance-check","用未倒转岩层的上下关系判断相对先后","在未倒转的沉积层中，新沉积通常覆盖早已有的层。若层被倾覆、开挖或重新堆置，仅凭现在谁在下方，无法保证形成先后。",'ordering','未倒转地层',['下层','中层','上层'],[[0,1],[1,2]],2],
    ["river-bend-inner-outer-bank-evidence","用连续岸线与沉积记录区分河弯两侧的地形变化","在不少河流弯道，外侧容易冲刷，内侧容易堆积颗粒，但河道结构和水流会影响表现。判断具体河段，要用前后同位置的岸线和沉积记录。",'series','同岸线退缩',[0,1,3,5,6],'m',1,3],
    ["seasonal-night-sky-direction-relative-sun","用地球公转模型解释同一时刻的夜空背景随季节变换","夜间观察朝向远离太阳的一侧。地球在公转轨道上的位置随季节改变，同一地点在相近的夜间时刻可面向不同星空背景。",'orbital',2],
    ["season-from-several-local-records","用同地点多条逐月记录判断季节有没有变化","同一个地点随季节会出现一段时间的天气与生物变化。一次突然变冷或一株植物落叶，只记录了局部情况；比较连续月份的几种迹象更合适。",'series','逐月气温',[5,10,14,20,25],'℃',1,3],
    ["earth-curvature-hull-horizon-model","用远处遮挡的顺序识别观察地表曲率的证据","在曲面上，远处物体的下部可能先被地平线挡住，而上部暂时能看见。单纯远离也会让整体显小，需要区分缩小和底部被遮挡。",'folder','远船离岸',['近处','更远','远处'],['船体完整','下部先隐','只见上部']],
    ["dew-frost-observation-phase-evidence","用表面温度和前后记录区分露珠、霜晶和露冻结","露是液态水滴。冷表面也可能从周围水蒸气得到冰晶；已经存在的液滴再结冰是另一个过程。看到最后的冰还需要前期资料才能辨别形成经过。",'branches','形成过程',['液化','凝华','凝固'],[['水汽成露',1],['水汽成霜',2],['露珠冻结',3]]],
    ["solar-thermal-collector-water-path","用集热面与水温记录追踪太阳热水器的能量路径","太阳热水器可直接把光照中的能量变成集热部件的热，再传给水。比较设计时，需核对水量、起温、照射时段与位置。",'energyRoute','太阳热水器',['辐射能','内能'],0],
    ["space-observation-surface-orbit-method","根据要回答的问题选择轨道照片或地表记录","轨道观测便于比较大范围地形，附近的地表观察更容易记录局部细节。在分析地形范围与岩石外观时可分别选取资料，再核对两种记录地点。",'archive','轨道观测','轨道照片','大范围纹理','地表档案','局部成分','一图确认成分'],
    ["mars-signal-delay-round-trip","在模拟火星任务时间线上区分单程信号和来回等待","地球和火星之间的信号传播需要时间。看到地球站的回复，要经历信号到达另一端和回传两个阶段。课堂时间线用题目给定的时间，不把任意日期的数值当成恒定值。",'reversePath','火星通信时延',12,'分钟'],
    ["local-weather-effect-on-activity","从天气变化的记录说明人和动植物的活动受了什么影响","雨后地面湿，原定的室外读书可能改到门厅，有些植物会得到水。气温、风、降水也可能改变动物活动的地点或时段。观察某地的一次情况，只能据此讨论同一地点、时段的变化。",'archive','天气影响','天气表','降雨时段','活动表','室内安排','唯一原因'],
    ["waterbody-by-observed-location-and-flow","按位置和运动辨认地表及地下常见水体","可顺狭长河道追水流；湖泊通常积聚在较低的地面；海洋占广阔海面。冰川是陆地上的冰体，地下水位于地下孔隙或裂隙。判定时先看图例和所处位置，不只看涂了哪一种颜色。",'branches','水体位置',['地表','地下'],[['湖泊',1],['地下水',2],['河流',1]]],
    ["read-energy-source-versus-device","区分能源与利用能源的装置","风力发电机利用气流；水轮机利用流动的水；集热装置可利用太阳辐射或地下热源；燃煤锅炉利用煤。给设备分类前先追问驱动或供热的是哪一种来源，而不是按叶片外形分类。",'branches','能源与设备',['资源','用能设备'],[['煤',1],['电机',2],['太阳能',1]]],
    ["protect-soil-and-water-use-with-evidence","依据种植和生活记录选择保护土壤、节约用水的措施","洗手、清洁和种植都要用水，用完关紧阀门可减少空流。土壤能固定根并向植物提供所需水分等条件，表土被持续冲走会影响种植。比较措施前后时，雨量、观察时点等条件尽量保持可比。",'compareProof','土壤保护','植被','少','多','降雨量','流失格',7,2,5],
    ["model-and-engineering-use-from-records","区分技术方法、大型工程与简化模型能说明的内容","水闸和渠道一起能分配水，桥面和支撑一起让人跨过障碍。模型可以展示一部分工作原理，如闸门开合怎样改变水的去向，但玩具的材料或大小不能直接用来推算实际工程能力。判断是否改善生活，需要看使用者获得什么方便。",'archive','工程模型','方案图','设计方法','模型测试','模型表现','实物全部表现'],
    ["space-history-mission-tools-and-human-health","把航天观测、无人探测和载人任务按证据分开","地面望远镜从远处收集光，轨道卫星可观测较大区域，着陆或采样任务可接触接近目标位置的材料。中国已有卫星、载人飞行、月球和火星探测任务。载人任务还需考虑空气供给、微重力等对生活与健康的影响。不能把探测器着陆当成有人登月或登陆其他行星。",'folder','航天证据',['卫星影像','无人探测器','载人飞船'],['轨道观察','机器探测','人员参与']],
    ["astronomical-distances-and-units","用天文单位和光年比较天体距离","月球距地球的平均距离约 38 万千米，日地距离约 1.5 亿千米，是约 1 个天文单位。光年是光在真空中一年走过的距离，是长度单位。光速约每秒 30 万千米；光到月球约需 1.3 秒，从太阳到地球约需 8 分 20 秒。这些量级不表示距离在公转中一成不变。",'lightDelay',5,1],
    ["measure-earth-shape-by-shadows-and-orbits","比较不同历史证据怎样认识地球形状和大小","月食时落在月面上的地影边缘常见弧形，与近似球形模型相符。约两千多年前，埃拉托色尼利用近同经度两地的正午太阳角度差和地表距离估计地球周长。现代测量表明地球近似球形，赤道周长约 4 万千米，赤道稍鼓。形状的线索不能直接代替大小的测量。",'archive','地球证据','太空照片','整体轮廓','弧长资料','估计大小','每处地形'],
    ["astronomical-models-and-changing-evidence","用新观测评价地心、日心及后续太阳系模型","托勒密体系以静止地球居中；哥白尼让地球和其他行星绕太阳运行；开普勒用观测修正了圆轨道假设。望远镜看到木星的几颗卫星绕木星转，说明并非所有可见天体都直接绕地球。金星相位还可用来检验具体模型，但一次观测不会独自解决所有问题。",'archive','天体模型','模型预测','预期轨迹','实测记录','实际轨迹','所有理论已定'],
    ["solar-system-small-bodies-and-meteor-evidence","读太阳系天体关系图，区分彗星、流星与陨石","太阳是太阳系中心天体，行星绕太阳运行，天然卫星绕行星运行。彗星围绕太阳运行，可留下尘粒；地球穿过尘粒带时，进入大气的小颗粒会造成流星雨。一些较大的小天体碎块能有部分穿过大气落地，残块叫陨石，不能把入大气时的亮迹称为陨石。",'folder','天体记录',['彗星','流星','陨石'],['可有彗尾','入大气发光','落地残留']],
    ["sun-milky-way-and-universe-scale-timeline","用尺度和时间线分开恒星、星系与宇宙演化","太阳是银河系中的一颗恒星，约位于离银河中心 2.6 万光年的盘面区域。银河系含许多恒星，恒星盘直径约 10 万光年；它只是宇宙中众多星系之一。宇宙目前约有 138 亿年历史，早期更热、更密，随后扩张并逐步出现星系；太阳约 46 亿年前形成，将来会演化成红巨星并最终留下白矮星。不同尺度的事件不能合为一条恒星生命线。",'ordering','由小到大',['恒星','星系','宇宙'],[[0,1],[1,2]],2],
    ["chinese-astronomy-discovery-and-instrument","用中国天文观测记录核实发现和仪器的作用","中国天眼 FAST 用于射电观测。若记录到来自某个方向的周期性无线电信号，还要重复观测并排查干扰才会支持脉冲星解释。光学、射电仪器收集的信号不同，各解决一类问题；新仪器增加获取证据的机会，不意味着能同时回答所有天文问题。",'archive','天文档案','观测日志','记录时间','仪器说明','探测能力','仅凭仪器定发现'],
    ["draw-and-check-climate-graphs","把逐月气温和降水正确绘成曲线与柱状图","横轴标月份，纵轴用摄氏度表示气温、毫米表示降水。气温用点连成曲线，降水用从零起画的同宽柱。降水最高与气温最高可以不在同月；不能从柱比线高就断定二者的物理量孰大。",'series','逐月均温示例',[4,7,13,19,23,27],'℃'],
    ["world-climates-and-china-monsoon-evidence","从分布图和月资料解释世界及中国气候特点","赤道附近常年较暖，部分地区全年多雨；中纬度内陆往往温差更大，地中海气候夏干冬雨。我国东部许多地区受季风影响，降水集中在暖季，北方和南方的温度、雨季等也不同；西北许多内陆地区比较干旱。具体地点还要看海拔和地图，不能把整个中国的气候概括成单一类型。",'table','模拟气候表',['甲地','乙地'],['一月均温','七月均温'],[['3 ℃','25 ℃'],['23 ℃','26 ℃']],0,0,'同单位比较。'],
    ["water-stores-and-cross-boundary-cycle","用水库份额和过程箭头解释地球上的水循环","地表约 71% 被海洋覆盖，这是面积比例。水量上绝大部分是海水，淡水只占少量，又有很大一部分在冰体或地下。海洋蒸发、水汽输送、陆地降水、地表和地下径流可连成回海的路径；水也可能先储存在陆地。总水量、淡水量和当时可用水量的分母不同。",'cycle',2],
    ["soil-structure-vegetation-and-land-protection","用土壤与植被证据选择适宜种植和土地防护","土颗粒大小和团聚方式影响通气、排水及保水，适合的植物要查实际需求。覆盖植物可减弱雨滴打击和径流冲刷。土壤污染宜先控制污染源并调查用途和风险；荒漠化治理宜减轻不合理利用并恢复适地植被；坡地控蚀可保留覆盖、减少沿坡长距离集中径流。不同成因不能靠同一办法处理。",'required','土地保护',['覆盖条件','土壤适宜','可用水量'],[1,2,0]],
    ["read-energy-status-with-comparable-denominators","用同口径统计评价我国与全球能源变化","能源消费的总量和某类资源所占份额是两个问题，总量增长时某份额下降，该类实际消费仍可能增长。比较我国与全球应统一年度、统计范围、指标和分母。评估长期方案还可查不同季节的供电、单位服务能耗、排放和土地水资源影响。",'pair','同年能耗',28,41,'份','delta','地区甲','地区乙'],
    ["radiation-applications-and-safety-evidence","根据目的区分核能、放射性应用及防护需要","原子核变化可释放能量。民用核电通常把产生的热逐步转成机械能和电能；临床专用示踪或材料检测则利用仪器可记录的辐射。辐射种类、屏蔽、接触时间和距离等都会影响暴露。涉及放射源时应遵守专业管理，不接触不明源，保障用途与防护由专业人员评估。",'branches','核技术用途',['发电','探测'],[['核电站',1],['材料探伤',2],['厚度检测',2]]],
    ["ozone-depletion-versus-greenhouse-warming","用辐射机制和观测指标区分臭氧层损耗与温室效应增强","平流层臭氧吸收太阳紫外辐射的一部分。臭氧层显著减少时，地表可能收到更多紫外线，增加健康和生态风险。二氧化碳等温室气体能吸收并重新发射地表向外辐射的红外线；人类活动增加它们的浓度，使温室效应增强。天气和地点也会改变日常观测，不能用一次晒伤或一次气温波动为两个问题归因。核查措施要分别看臭氧、地表紫外或长期气候等适当指标。",'folder','大气作用',['臭氧层','温室气体','地面辐射'],['吸收紫外线','吸收长波','主要为长波']],
    ["fire-evacuation-and-emergency-report","根据火灾警报和安全路线选择撤离与报警做法","发现火情应及时提醒周围人员，服从现场疏散引导。如果有确认可通行的安全出口，沿疏散路线撤离，不乘电梯，不返回拿物品。到安全处及时拨打 119，说明地点、楼层和是否有人被困；若已无法安全撤离，应远离烟火、尽量隔烟并按消防救援人员指示报告自己的位置、等待救援。具体行动要根据现场安全条件和消防指引。",'duty','火警','校园','听到警报','按指引及时撤离'],
    ["weather-phenomena-symbols-and-week-record","描述天气现象并用统一符号记录一周天气","描述天气要看云量、是否有雨雪、风和气温等可见线索。晴、阴、多云、雨、雪、雾、风、雷电各有主要特征；记录时用统一的天气符号，并写清日期、地点和时间。天气预报是事先的信息，实况是当时的观察，两者要分开保留，才能核对。",'folder','天气符号',['晴','阴','雨'],['太阳图标','云层图标','水滴图标']],
    ["weather-effects-on-life-and-production","用记录说明天气对生活、生产和动植物的影响","天气影响人的出行、衣着和晾晒，也影响农业生产和动植物的活动。说明影响时要把天气记录和当时看到的现象配对，并写明地点和时间；同时出现不等于一个决定另一个，还要多次观察或查资料。天气谚语来自生活经验，要注明来源和适用范围。",'archive','生产与天气','天气记录','连续降雨','日程表','活动改变','唯一影响因素'],
    ["natural-diary-dated-observation","用日期和天气串起同一对象的自然日记","自然日记要记日期、天气、植物新变化和动物新变化，并尽量固定同一株植物或同一地点。连续记录才能看出变化；漏记的日期要注明未观察，不能凭想象补写。一天的气温变化不能代表季节变化，要结合多天气温和动植物线索判断。竺可桢坚持记录 38 年，说明长期连续记录能积累可比较的资料。",'series','自然日记叶数',[3,3,4,5,6],'片'],
    ["track-sun-position-through-day","在同一地点按时记录太阳位置和视运动","观察太阳位置要选同一安全地点，按相同时间间隔记录，并标出观察时间。太阳每天从东方升起、在西方落下，一天中先升高后降低，这是太阳的视运动。不能用眼睛直接看太阳，可用专业滤光片或在安全处看影子和亮斑；阴天看不到时如实记录。",'projection',0],
    ["seasonal-changes-plants-animals-people","用四季记录说明动植物和人的变化","春季发芽开花、冰雪融化、春雨和春耕，夏季生长旺盛，秋季叶黄果熟，冬季落叶或休眠；动物活动和人的衣着也随季节变化。判断季节要看同一地点多天的气温和多种动植物线索，不同植株反应有先后，不能凭一天冷暖或一种花断定。",'series','四季照片叶量',[5,18,12,0],'格'],
    ["soil-resource-limits-and-protection","用比例和填埋观察说明土壤资源的珍贵","土壤支持植物生长、储存雨水、过滤吸附杂质，也为动植物提供栖息地。地球上能被人类利用的土壤只占地球表面很小部分，形成慢、数量有限，是珍贵资源。垃圾填埋、污水、建设用地、农药和过度放牧会破坏土壤；垃圾分类、植树、清扫和合理用药能保护土壤。",'shareBar','土壤资源示意',100,9,'份','可耕','土地'],
    ["ocean-land-distribution-estimate","用统计估测地球表面海洋和陆地的比例","地球表面海洋和陆地分布不均，海洋约占 71%，陆地约占 29%。把地球仪向上抛接 100 次，统计拇指落在海洋和陆地的次数，可以估计海陆比例；次数越多，估计越稳定。平面地图经过投影会变形，不能直接用来比较球面面积。",'areaShare',71],
    ["water-resources-and-conservation","从水体类型和淡水比例说明节水意义","地球上的水体包括海洋、河流、湖泊、冰川、地下水、大气水等，海洋是最大的水体。海水含盐不能直接饮用；淡水只占地球水量很少部分，其中大部分又以固态冰川形式存在，人类容易利用的淡水更少。一水多用、修理滴漏、使用节水器具和减少污染都有助于节约和保护水资源。",'shareBar','水体比例示意',100,3,'份','淡水'],
    ["cloud-cover-tenths-estimate","用十等份云量记录天空被云遮蔽的程度","云量是指云遮蔽天空的情况。把观察范围内的天空均分为 10 份，估计云遮蔽的份数，就是云量。根据云量的多少，可以确定晴、多云和阴等天气。比较不同时间或地点的云量，要用相同的划分方法、观察方向和记录格式。",'shareBar','云量记录',10,50,'份','云覆盖','天空'],
    ["climate-weather-and-hazard-defense","区分天气与气候并选择气象灾害防御办法","天气总在变化，气候是经过多年观察得到的一定地区内的平均气象情况，具有一定规律。不同地区四季气候不同，如哈尔滨冬季漫长、昆明四季如春。台风、暴雨、霜冻等气象灾害会影响生产和生活，应关注预报预警，采取加固、排水、防冻等措施并听从当地安排。",'branches','时间尺度',['天气','气候'],[['午后有雨',1],['多年季节特征',2],['昨日大风',1]]],
    ["silkworm-egg-hatching-observation","记录蚕卵孵化条件和蚁蚕出现","蚕通过蚕卵孵化产生下一代。蚕卵很小，可以用尺或参照物测量和描述。孵化时在蚕卵上喷少量水，放到 25 ℃ 左右、通风的孵化盒中，每天观察颜色和形状变化。刚孵出的蚁蚕要用羽毛或毛笔轻扫到养蚕盒，接触蚕卵和蚕后要洗手。",'series','纸面出现记录',[0,0,1,4,9],'只'],
    ["earth-shape-evidence-and-model","用远船环球航行和太空照片证明地球近似球体","海边看远处驶来的船，先看到船身上部，支持地球表面是弯曲的。用球面模型模拟时，船身下部先被球面挡住；平面模型则只是整体变小。麦哲伦船队环球航行回到出发地，航天员在太空拍摄的地球照片也支持地球近似球体。",'archive','地球形状','远船照片','下部先隐','太空照片','球形轮廓','各处海深'],
    ["sun-and-moon-features","比较太阳和月球的发光表面与天体类型","太阳是由炽热气体组成、能自身发光发热的恒星，表面温度约 5500 ℃，直径约为地球的 109 倍。月球本身不发光，是绕地球运转的卫星，表面有月海、月陆、环形山和山脉。太阳离地球约 1.5 亿千米，比月球远得多，所以看起来和月球差不多大。",'branches','天体发光',['自身发光','反射太阳光'],[['太阳',1],['月球',2],['地球',2]]],
    ["solar-collector-color-angle-reflector","用颜色角度和反光板解释太阳能集热","太阳能热水器用集热管接收太阳能并转化为水的热能。深色物体容易吸热，所以集热管外壁多为黑色金属涂层。物体表面越垂直于阳光照射方向，吸收的能量越多；我国大部分地区正午太阳偏南，热水器朝向以正南为最佳，倾角可按当地纬度调整。反光板能把更多阳光反射到集热器上，增加吸热。",'sunshine',45],
    ["rain-snow-formation-and-flood-drought","从云滴增长解释雨雪并联系洪涝干旱","陆地和海洋表面的水蒸发成水蒸气，上升遇冷形成小水滴或小冰晶组成云。云中小水滴、小冰晶互相碰撞合并成大水滴或冰晶，重到空气托不住时从云中下落；气温高于 0 ℃ 时是雨，低于 0 ℃ 时是雪。持续暴雨可能引发洪涝，长期少雨可能造成干旱。",'cycle',4],
    ["dew-and-frost-formation","比较露和霜形成时的水汽与温度条件","露一般出现在晴朗少云、夜间地面物体降温的清晨，是空气中的水蒸气遇冷凝结成的小水滴。霜出现在寒冷天气，是水蒸气直接凝华成的小冰晶。二者都需要水蒸气遇冷，但露形成时温度高于 0 ℃，霜形成时温度低于 0 ℃，出现的季节和天气条件也不同。",'phase','水汽成霜',2,0],
    ["running-water-erosion-and-landforms","用模拟冲刷解释流水侵蚀搬运和堆积","流水对地表物质有侵蚀、搬运、冲刷和堆积作用，长时间作用会形成不同地貌。黄土高原沟壑纵横与流水冲刷有关；河流上游以侵蚀为主，中游搬运和冲刷明显，下游以堆积为主。泥石流是山区暴雨等引发的挟带大量泥沙石块的特殊洪流，发现后要向两侧高处逃离，不能往下游跑。",'splitFlow','冲刷模型',40,28,'g','带走','留下'],
    ["natural-resources-renewable-and-coal","按可再生性给自然资源分类并解释煤的形成","自然资源是天然存在的、具有利用价值的自然物质，包括水资源、生物资源、矿产资源、土壤资源等。在自然条件下能够持续更新、被反复利用的是可再生资源，如生物资源、风能、太阳能、水能等；经过人类使用后在相当长时期内不可能再生的，是不可再生资源，如煤、石油、天然气等。煤由远古植物在地下经高温高压、亿万年形成。",'branches','补给时标',['可再生','不可再生'],[['风能',1],['煤',2],['石油',2]]],
    ["sustainable-resource-development","权衡资源开发的用途环境代价和可持续措施","煤不仅是能源，还可用于炼焦、制塑料、药品、染料和合成纤维等。露天开采和地下挖掘都会改变地表和开采层，可能造成土地破坏、污染和水土流失。开发自然资源要综合考虑用途、储量、环境代价和后代需要，采取复垦、减少污染、提高利用效率和开发清洁能源等措施。",'archive','资源开发','用途表','利用方式','环境记录','当地代价','永续供应'],
    ["earthquake-preparedness-and-evacuation","按室内外情境选择避震和撤离办法","地震释放的能量以地震波传播，可能引发山体滑坡等次生灾害。日常要清理安全通道、准备应急救援包、固定易倒物。地震发生时就地避险，选择坚固家具旁或承重墙角落，保护头颈；震动间隙或停止时快速撤离到开阔地带，远离易倒塌建筑，在确保安全时协助受伤者。",'duty','地震响应','学校','收到避震指令','听从现场统一指引'],
    ["solar-system-members-and-dwarf-planets","按太阳系成员和轨道位置辨认行星矮行星彗星","太阳系是由受太阳引力作用绕太阳运转的天体组成的系统，有八颗行星，按离太阳由近到远为水星、金星、地球、火星、木星、土星、天王星、海王星。冥王星在 2006 年被确认为矮行星；小行星大多分布在火星与木星之间；彗星轨道扁长，拖着尾巴；流星是尘粒或固体块闯入大气摩擦燃烧发光，未烧尽的落到地面成为陨石。",'planets',6],
    ["human-space-exploration-history-and-china","按观测工具发展梳理人类探索宇宙的历程","古代主要用肉眼观测，形成天圆地方、地心说等认识；17 世纪后伽利略、牛顿、赫歇尔等用望远镜发现更多恒星、天王星和银河系结构；现代用火箭把卫星、飞船、空间探测器和空间望远镜送入太空，认识太阳系、银河系和河外星系。我国自东方红一号、神舟五号、中国空间站到嫦娥工程，航天事业不断发展。",'scope','天文工具',1],
    ["interval-rain-depth-after-a-gauge-reset","从雨量器连续读数还原指定时段的降水量","雨量器保存的是自上一次清空或设定起始水位以来积下的水。选定一段时间，先核对记录中是否倒空。同一段内用末读数减去初读数；中间倒空过，就把清空前后两个时段各自增加的深度相加。",'pair','累计雨量差',24,8,'mm','net','末次','起始'],
    ["junior-grid-address","用经纬线读出观测点的位置和半球","南北距离读纬度，向西的经度记 W。经度到180°后从另一侧计数，跨180°的短弧为1°加1°。",'coords'],
    ["junior-annual-solar-markers","根据周年变化定位节气","北半球夏至附近白昼最长，冬至附近最短。同是昼夜大致等长，时序与变化方向可区分春分和秋分。",'calendar',3],
    ["junior-weather-window","用记录时段区分天气事件与气候特征","气候概括长期统计，天气描述短时状态。同一季节、长时段和相同指标才能回答通常状况。",'branches','气象资料',['天气','气候'],[['逐日预报',1],['多年平均',2],['当日实况',1]]],
    ["junior-tectonic-overlay","用分布图比较地震、火山带与板块边界","空间集中表达分布规律，保留板块内部的例外。应先消除底图位置不一致造成的假差异。",'archive','构造带','地震分布','震中集中区','边界图','板块交界','下次发生时间'],
    ["junior-read-landscape-history","结合沉积化石和地形值读海陆变化","化石可指示古环境，现今海拔另靠测量。地形的绝对高度与相对起伏可以分开，沉积物回答的是过去环境。",'archive','海陆变迁','海相化石','过去海洋','地形图','现在地势','唯一变化机制'],
    ["junior-hazard-exposure","对照灾害图、暴露对象与官方避险路线","预案避开洪水路径，撤离还要核对人员到达。人员转移改变暴露，降雨与坡体条件仍须继续监测。",'required','灾害图核查',['暴露对象','危险区域','官方路线'],[1,2,2]],
    ["junior-carbon-ledger","比较同口径的排放、移除与净额","同口径净排放用排放量减去已核实的移除量。峰值与净额需要不同记录，防洪适应也有不同的评价指标。",'pair','净排放',60,21,'吨','net','排放','移除'],
    ["junior-cover-runoff-comparison","用等坡降雨对照判断地表覆盖怎样影响侵蚀","流出的泥沙质量表征土壤流失量，其他条件要相近。原比较有两个变化量，需去掉坡度差异后再检验覆盖效应。",'compareProof','等坡冲刷','覆盖','裸土','植被','雨量','g',21,5,10],
    ["junior-origin-versus-evolution","从化石与早期环境证据区分起源和进化","化石与地层能为生物演化时序提供证据。化学演化的线索与生物出现后的演化记录回答不同问题。",'archive','演化资料','化石记录','过去生物','岩层年代','相对先后','生命起源全过程'],
    ["locate-lens-images-and-correct-focus-on-a-fixed-screen","从成像位置选择透镜与视力矫正方向","物距改变会影响成像情况；观察远物时，像落在固定屏前可用适当凹透镜使入射光先发散。",'eye',0],
    ["compare-energy-designs-for-equal-delivered-service","按同等有效服务比较节能或太阳能方案","节能评价先保证服务可比，再比较全过程输入、损耗与供给时段。",'pair','同服务能耗',26,20,'度','delta','甲方案','乙方案'],
    ["turn-a-visible-event-into-a-question-for-a-second-observation","从已看见的现象提出可以再观察的问题","看见的事是提问的起点。说明还想看哪一种变化，别人才知道下次该看什么。",'archive','可观察问题','起点照片','初始外观','连续记录','后续变化','全部成因'],
    ["find-consecutive-suitable-days-in-a-local-weather-record","从逐日天气表找连续适合活动的日期，分开推测和实际安排","先读每天的图例，再检查符合条件的日期是不是挨在一起。天气合适表示有可能举办，实际哪天办还需校历、通知或活动记录。",'filter','活动日期示例',['周一','周二','周三'],'预报无雨',[0,1],'风力合适',[1,2],0],
    ["sort-and-check-fossil-model-bones","按形状试拼骨架，并检查还缺哪些骨片","试拼时先分清头部、躯干、四肢和尾部。对照骨架图，既看形状，也看相邻部件能否接上。只找到一块形状相近的骨片时，位置仍可能有多种解释。",'required','骨架试拼',['形状吻合','数量相符','连接处匹配'],[1,0,2]],
    ["track-the-changing-whole-in-a-land-resource-paper-model","读出可利用土壤模型每次取哪一部分","原纸代表地球表面。第一次留下的陆地纸片成为下一次分割的对象。模型给出简化比例，具体地点的土地条件仍需调查。",'shareBar','可利用土壤',80,25,'份','本次保留','上一步'],
    ["distinguish-a-rebuilt-historical-instrument-from-its-original","区分历史仪器的记载与复原模型的实测证据","史料说明曾经有哪些记载，测试表说明指定复原模型在给定条件下怎样响应。功能相似的复原模型可能有不同构造，要进一步解释原物，还需能区分这些构造的证据。",'archive','复原仪器','历史文字','古人记述','复原实测','模型读数','原件完全相同']
  ],{branches,lightPath,pair,compareProof,series,folder,archive,required,scope,planets,cycle,shareBar,calendar,projection,sunshine,table,splitFlow,orbital,ordering,energyRoute,reversePath,lightDelay,duty,areaShare,phase,coords,eye,filter});
  const sensor=(name,q)=>['模拟'+name+'，从被测量、传感器信号到输出依次核对。用滑杆让信号跨过阈值。这里采用线性标定。',[R(q?'水位':'温度',0,50,q?24:26,q?'cm':'℃'),R('阈值',5,45,30,q?'cm':'℃')],([a,t])=>[
    head('检测 → 判断 → 执行')+rect(37,52,79,105,ice,2,slate)+rect(40,155-a*2,73,2*a,q?sea:orange,2)+line(31,155-t*2,122,155-t*2,rose,2,'4 3')+
      tag(180,87,round(a*.1)+' V',98)+vector(144,123,68,0)+wheel(282,105,36,a>=t?a*11:0)+tag(279,155,a>=t?'启动':'等待')+track(0,a,50,32,184,296),
    '被测'+(q?'高度 '+a+' cm':'温度 '+a+' ℃')+'，信号 '+round(a*.1)+' V，'+(a>=t?'达到阈值，驱动执行器。':'低于阈值，不启动。')]];
  const metal=q=>['同温下均匀导线，材料甲的电阻率作基准。改变长度、截面积与材料，比较相对电阻。',[R('长度',1,10,q?5:8,'格'),R('截面积',1,4,q===2?3:1,'格²'),C('材料',['甲','乙（两倍电阻率）'])],([n,a,k])=>[
    head('基准 · 甲材长 5 格，截面积 1')+repeat(2,i=>{const w=i?n:5,h=i?Math.sqrt(a):1,y=i?132:66;return rect(35,y-9*h,w*27,18*h,i&&k?slate:clay,0)+oval(35+w*27,y,7*h,9*h,i&&k?fog:sand,ink)})+track(0,n-1,9),
    '新导线电阻是基准的 '+round(n*(1+k)/a/5)+' 倍。'+((n!==5)+(a!==1)+k>1?'发生变化的条件不止一个。':'适合检查单变量条件。')]];

  const fit=(name,w,h,j)=>['核对'+name+'的装配尺寸。绿色为活动件，红色虚线为可用边界。改变伸出长度和需要预留的空隙，判断干涉或余量。',[R('可用宽度',1,30,w,'cm'),R('部件宽度',1,30,h,'cm'),R('所需空隙',0,8,j,'cm')],([a,b,c])=>{
    const n=a-b-c;
    return [head(name+' · '+(n<0?'超出范围':'可容纳'))+rect(28,48,a*8,108,fog,4)+rect(28,83,b*8,38,teal,5)+rect(28+b*8,83,c*8,38,peach,3)+line(28+a*8,47,28+a*8,159,rose,3,'5 4')+track(1,b-1,29),
      '需求 '+(b+c)+' cm，可用 '+a+' cm，'+(n<0?'差 '+(-n)+' cm。':'还余 '+n+' cm。')];
  }];
  const sample=(name,q)=>['模拟'+name+'的方格调查。移动起始列，改变取样范围，先按标记逐格计数，再比较样本与整体。',[R('起始列',1,5,q,''),R('列数',1,4,2,'列'),C('标记',['全部','已取样'])],([s,n,k])=>{
    let m=0,total=0;
    const art=repeat(32,i=>{
      const a=i%8+1,u=a>=s&&a<s+n,x=24+(a-1)*40,y=44+29*Math.floor(i/8),has=i%3===0||a>=7;
      if(has){total++;if(u)m++}
      return rect(x,y,35,25,u?mint:fog,3)+(has&&(u||!k)?dot(x+18,y+12,8,u?forest:slate):'');
    });
    return [head(name)+art+track(0,s-1,4),'样本 '+n*4+' 格，标记 '+m+' 个。全图 '+total+' 个，比较占格率 '+round(100*m/(4*n),1)+'% 和 '+round(100*total/32,1)+'%。'];
  }];
  const couples=()=>['暗盒共四个触点。选择两个不同端点形成一对，交换左右顺序仍应定位到同一格。',[C('左端',['A','B','C','D']),C('右端',['A','B','C','D'],1)],([a,b])=>{
    const names=['AB','AC','AD','BC','BD','CD'],s=['ABCD'[a],'ABCD'[b]].sort().join('');
    return [head('无序端点对')+repeat(6,i=>tag(70+i%3*110,77+Math.floor(i/3)*65,names[i],98,s===names[i]?mint:fog)),
      (a===b?'端点重复，不构成一对。':'对应第 '+(names.indexOf(s)+1)+' 对 '+s+'。')+'总计 3 + 2 + 1 = 6 对。'];
  }];
  const bottleneck=()=>['同一时间窗口，连续工序之间没有库存。拖动各工序的合格产量上限，检查加快哪一步才能提高最终产量。',[R('制件',1,25,15,'件'),R('组装',1,25,9,'件'),R('质检',1,25,18,'件')],v=>{
    const min=Math.min(...v);
    return [head('工序产能 · 每小时')+repeat(3,i=>rect(30+106*i,157-4*v[i],79,4*v[i],v[i]===min?orange:teal,5)+words(70+106*i,149-4*v[i],v[i],70))+track(1,v[1]-1,24),
      '稳定产出至多 '+min+' 件/时。限制环节为 '+['制件','组装','质检'].filter((_,i)=>v[i]===min).join('、')+'。'];
  }];
  const review=(name,steps)=>['整理'+name+'的自查记录。点击各项切换完成状态，追踪最先缺少的证据。可回退到任一步补充记录。',steps.map((s,i)=>C(s,['待完成','已留证'],i?0:1)),v=>[
    head(name+' · '+sum(v)+' / '+steps.length)+repeat(steps.length,i=>tap(i,1-v[i],tag(180,65+46*i,(i+1)+'  '+steps[i]+(v[i]?'  ✓':'  ○'),260,v[i]?mint:fog))),
    v.includes(0)?'最早缺项为“'+steps[v.indexOf(0)]+'”。还有 '+(steps.length-sum(v))+' 项。':'各环节都已标记。对照最初目标复核最终效果。']];
  register([
    ["design-criteria-vs-constraints","把想达到的效果与必须遵守的限制写成可检验要求","一个方案要说明想达到的效果，也要交代不能越过的范围。例如桥的承重是效果，所用纸张数量是限制。两者应便于实际核对。",'selection','轻便支架',[18,24,20],[6,13,11],'承重',9,22],
    ["prototype-before-after-same-test","用相同测试条件判断修改是否达到预期","工程改进要基于测试。针对一个问题调整，尽量用同一套条件测试前后原型，核查原来问题解决了吗，其他限制还满足吗。",'compareProof','修改结果','设计','原版','改进','负载','合格次',5,9,6],
    ["growth-bar-claim-control","从生长柱状图提取差异并检查实验条件","先据柱状图确定测量指标和结果，再看各组起始条件、用料与时段是否一致。即使结果存在差异，也要检查是否能归因于考查因素。",'compareProof','生长高度','样本','甲','乙','时长','cm',8,12,15],
    ["repeated-trials-unusual-reading","识别重复数据中的异常读数并决定何时复测","重复测量能暴露波动。异常值值得复查测量位置、仪器或过程，既不应随意删除，也不必拿一个孤立读数代替全部记录。",'average','重复读数',8,8.2,8.1,'格',.2],
    ["school-waste-sampling-category","用一致分类和取样范围解释废弃物调查","调查学校废弃物时，应先规定分类和记录口径。观察到某类物品使用多，可提出具体减少方案，在同一时段和范围复测。",'sample','废弃物分布',2],
    ["sketch-location-assembly-annotation","用简图和注释交代原型部件的位置与连接关系","简图应传达装配必需信息，比装饰更重要。标出关键视角、部件和相连线，可减少照图制作时的歧义。",'review','部件简图',['标出部件名称','注明相对位置','画出连接关系']],
    ["dissolving-speed-fair-comparison","控制变量比较同量溶质达到同一终点的时间","两杯用相同材料、用量与容器，一杯搅拌、另一杯不搅拌可比较时间。同量都溶完仍可能用时不同。",'compareProof','到达终点','搅拌','未搅','搅拌','水温','秒',45,24,15],
    ["material-object-multiple-parts","按部件观察辨认同一物品中的多种材料","一件用品可用多种材料做成。记录应写清具体部位，不能凭一个部位或颜色就对整件物品下结论。",'folder','部件观察',['窗玻璃','窗框','密封条'],['玻璃','铝合金','橡胶']],
    ["local-plant-use-with-evidence","用现场观察与来源说明某种本地植物有哪些已知用途","校园或社区植物可提供遮阴、观赏等作用。记录某种用途时要说明证据来自实际观察、管理记录还是可靠资料，避免从相似外观直接猜用途。",'archive','本地植物','现场照片','外部形态','来源记录','已有用途','全部实际效果'],
    ["tool-choice-hold-mark-cut","按任务为纸板模型选标记、固定或剪裁工具","尺边能导笔画直线，夹子能把两层材料暂时固定，儿童剪刀可在教师指导下剪轻薄材料。先说清要做哪一步，再选工具。",'branches','工具任务',['标记','固定','剪裁'],[['铅笔',1],['夹子',2],['剪刀',3]]],
    ["connection-reversible-mode","按能否换件选可拆卸连接与永久连接","零件要取下再装回时，可以考虑插槽、卡扣或纸夹等可拆连接。是否可拆要看接口与材料，粘连在一起的薄纸拆时可能会撕坏。",'branches','连接要求',['可拆卸','固定连接'],[['螺栓',1],['可拆夹扣',1],['焊接',2]]],
    ["compare-designs-two-criteria","按共同限制与证据比较多个设计方案","先在同一条件测试方案，核对必须达到的界线。若两个设计都合格但各有优点，应明确当前优先目标，用数据说明选择。",'selection','方案评审',[19,14,24],[7,5,13],'稳定性',7,22],
    ["diagram-flowchart-decision","用流程图表达检测条件和两种后续动作","工程任务常在测量后根据结果采取不同动作。把判断写成可判定的条件，为“是”和“否”都连上明确的下一步，并说明等于界线时怎么走。",'folder','判断流程',['检测','条件满足','条件不满足'],['读取数值','通过','调整再测']],
    ["preselect-grid-to-reduce-location-bias","先选可复现的取样格再调查空间分布","想比较一块区域里植物或垃圾的分布，可先把地图分格，在几个不同区域用同样的规则选格，再按同样大小和时间观察。只挑最明显的一处容易把那里当作整体。",'sample','调查起点',1],
    ["independent-groups-replication","区分同一组反复读数与另一组独立复做","同一组多次读数可反映同套装置的波动。另一组依照公开步骤，独立准备可比装置并测量，可以检验结果是否仍出现。若各组都用同一件校准错误的仪器，结论仍可能一起偏差。",'table','两组复做',['甲组','乙组'],['首测','重测'],[['12','13'],['11','12']],0,1,'同一行为同组记录，跨行为不同组。'],
    ["direction-arrow-source-to-destination","按箭尾和箭头追踪模型中物体或变化的去向","有向箭头需要图例说明它指物体移动、过程顺序或其他关系。在同一图例下从箭尾读起，沿箭头到终点；出现多条箭时可分别追踪。",'energyRoute','组件箭头',['电能','机械能','内能'],1],
    ["look-from-other-side-hidden-part","换一个观察位置发现被挡住的部件","从杯子正面可能看不见背后的把手。物体保持不动，绕到侧面或背面观察，并写清每次从哪面看。",'fit','观察窗口与遮挡物',24,17,5],
    ["sensory-observation-tool-match","按想观察的特征选择合适感官和工具","看能识别颜色和位置，听能比较声音，放大镜可帮助看细小纹路。观察未知材料时以安全方法为先，避免尝闻和直接用手。",'folder','观察方法',['颜色','长度','质量'],['看外观','看尺刻度','读天平']],
    ["material-flex-fit-purpose","按能否弯成所需形状为制作用途选材料","圆环零件要能弯到所需程度并保持完整，直的支撑件希望受力不易弯。对比同样大小的小样，记录是能弯、回弹还是折坏。",'bend',2],
    ["count-individuals-on-branch-photo","给观察图片中的对象逐一做记号以避免漏数重数","比一比一处有几朵花时，先画定观察范围。沿一个方向每数到一朵做一记号，挡住看不清的地方另写备注。",'sample','逐格计数',4],
    ["compare-part-order-handle-input","从手的操作追踪生活工具哪一部位随之运动","有些工具在接收操作后，由相连零件把运动传到别处。捏夹子的两柄时，前面的夹口可以张开。描述时先说手做什么，再说哪个部件怎样动。",'lever',0],
    ["use-object-access-different-users","从使用者实际动作找出需要改善的日常产品","改进先从谁要用、在哪用、遇到什么困难找证据。比如标记贴得太高时，先看实际使用者能不能在原位置读到，而后再试合适的高度。",'required','改进需求',['动作场景','困难记录','成功标准'],[1,1,2]],
    ["same-size-picture-scale-clue","用同一参照判断近照中看着大的东西实际多大","照片里一个物体看着大，可能因为相机更近。让同一把尺或同样大小的方格跟样品同平面，便于比较实际尺寸。",'unit','等比照片','图片长度',24,'mm','放大倍数',4,'倍','/','mm'],
    ["light-level-falloff-same-sensor","用直线上的相同传感器比较近远处的照明强弱","在较暗的教室，用同一盏固定灯和同一传感器分别记录两个距离的读数。背景灯、传感器朝向或遮挡要一致，才能据数据比较。",'compareProof','照明强弱','位置','近','远','光源','照度格',9,3,6],
    ["small-current-wind-tool-fan-vs-fluid","用旋转纸叶的迎风和侧向记录检验受风器具的方向性","纸叶轮能由流动空气带动。保持气流大小和距离，改变叶轮正面对风还是侧面对风，可比较怎样更容易转动。",'compareProof','纸叶转动','朝向','迎风','侧向','风力','圈',18,7,12],
    ["rain-temperature-cloud-daytime-caution","比较云量与白天升温时识别可混淆的条件","较厚的云可以减少到达地面的阳光，可能影响白天的升温。实际晴天与阴日还会在来风、季节等方面不同，应分析可比时段而不凭单天判断普遍规律。",'compareProof','白天升温','云量','少云','多云','初温','℃',8,4,6],
    ["operation-throughput-bottleneck-queues","用相同时间内的合格产出找工程流程的瓶颈","工程改进可按相同时间内合格作品数量来比较。前一工序堆积而下一工序来不及处理，常提示后一工序限制总体产出。",'bottleneck'],
    ["check-valve-water-one-way","用两向低压模型记录判断单向门有无阻止回流","装置内的单向活动门可在一个方向受水时打开，反方向压到门框时关上。要验证它主要让水从一侧通过，需要从两边分别测试。",'table','阀门记录',['样品甲','样品乙'],['正向','反向'],[['可通','阻断'],['可通','可通']],0,1,'两侧条件相同，只改变方向。'],
    ["paper-parts-layout-motion-clearance","在纸图和试装中检查可动部件是否会互相挡住","工程草图标部件位置后，还要检查活动部件转动时经过的范围。两个静止时不相碰的部件，在活动时也可能挡住彼此。",'fit','移动部件',18,16,3],
    ["low-grade-sketch-test-revise","用能看懂的草图试做并改进一件小作品","给草图标出来风或推放的方向、底座和纸牌的位置即可开始试做。先说希望作品做到什么，遇到倒落或卡住时只改一处。给伙伴看改前与改后用相同办法试的结果，避免把想达到的结果写成已经做到。",'review','作品试做',['草图说明','试做留样','复测改进']],
    ["engineering-prediction-check-model-limits","依据证据设定工程验收并核对模型预测","模型需要回答一个明确的问题。若要求一辆手推车通过窄门，可用门宽、车宽和转弯余量作初步判断。模型预测通过以后，仍要用相同的入门角度试实物。模型省略的条件应记录，不能把一次模型通过写成所有场地都适用。",'selection','模型验收',[32,28,20],[12,10,6],'性能',9,30],
    ["engineering-compare-user-evidence-test-iteration","用使用记录与性能测试决定工程模型的下一轮修改","用户报告可以指出在哪里使用困难；量测可以查看尺寸、稳定性或通行效果。将两种资料按同一动作配对，再按约束提出改版。改后保留原失败证据、修改处、相同条件下的结果，以及仍未验证的场合。",'compareProof','性能复核','版本','旧','新','使用场景','成功次',5,8,10],
    ["engineering-system-interfaces-and-failure-evidence","沿组件接口解释工程系统怎样协作和为何失效","一个系统可由测量、传递、执行和反馈等部件组成。检查传感器是否测到、读数是否传到控制端、执行部件是否做了预期动作。每一步的正常表现不保证下一步也正常。排查时保留运行条件和当时的记录。",'required','组件接口',['输入可用','连接匹配','输出有效'],[1,0,2]],
    ["invention-combine-science-math-and-user-needs","把科学原理、测量和使用需求结合为发明方案","以采光或导水为例，先把使用者需要写成可观察结果，再根据反射、重力等原理画路线。用测量与计算明确长度、角度或可用空间；模型只回答某个机制，不代替实地复查。科学能指导工程，工程的测量工具也能反过来支持新的科学观测。",'review','方案证据',['记录用户需求','注明科学依据','标明可测规格']],
    ["technology-social-impact-and-privacy-tradeoff","用历史与使用证据判断技术影响并讨论伦理取舍","蒸汽动力和电力改变了许多生产组织，数字通信降低某些联络成本，但采用程度和实际收益会因地区与人群而不同。决定是否部署一项工具时要问用到谁的数据、为何必要、有没有更少收集的方案，也要考虑不方便使用该工具的人。",'archive','技术影响','历史文献','最初用途','使用调查','当代影响','所有人都受益'],
    ["animal-cloning-evidence-and-research-responsibility","从公开案例核对动物克隆的证据与研究责任","动物克隆可得到与供体具有相近核遗传信息的个体。绵羊多利和中国科研团队报道的克隆猕猴属于代表性案例。遗传来源相近不保证个体外观、健康和寿命完全一致；评估进展还需看跟踪时长、未成功情况和健康结果。动物研究需要说明科学目的，接受伦理审查，并关注操作中和长期的动物福利。",'archive','公开案例','案例资料','已报告对象','伦理审查','许可范围','所有情况可行'],
    ["adjust-a-guided-science-learning-plan","把科学学习计划拆成可复查的步骤","把学习目标写成能看见的结果，如能用模型解释影子怎样形成。先安排观察和草图，再用不同条件的例子检查能否解释。每次标记做了什么、哪里仍不明白。遇到停下来不知怎么做时，可以请教师帮助，把一个大任务拆为几个较小步骤。",'review','学习计划',['列出小步骤','记录每步结果','找出未完成处']],
    ["monitor-a-self-directed-science-learning-plan","自行安排科学学习、检查理解并调整方法","目标要能用作品或解释检验，例如能对照光路图说明潜望镜中的两次反射。可先动手试，再画图或向同伴复述。复查时比较原本的目标、自己的结果和反馈，记录哪种方法帮助了理解，哪部分要另安排时间再做。",'review','理解检查',['选择任务','独立解释','根据错因调整']],
    ["choose-and-review-science-learning-methods","为个人科学学习选择方法、核验资料并持续复盘","学习模型时可结合测量、画图、独立解释及同伴反馈，数字模拟或智能工具也可帮助提出候选解释。工具输出需与课程资料和实测证据核对。定期自查能否不看答案解释新例子，根据缺口调整方法或时间，并在下一次任务中验证改动效果。",'review','个人学习',['确定方法','查证资料','复盘记录']],
    ["observe-goldfish-from-body-outline-to-fins","从整体到局部观察金鱼，把部位和动作分开记录","从整条金鱼的外形开始，再找头上的眼和嘴、躯干上的鳍以及末端的尾鳍。金鱼游动时，身体后部和尾鳍的摆动常能帮助它向前，其他鳍也参与保持平衡或改变方向。嘴和鳃盖可开合，鳃帮助鱼从水中获得氧；观察到开合是线索。不同鱼的外形、颜色可不同，应按同一顺序比较看得清楚的部位。",'folder','金鱼观察',['整体','局部','动作'],['外形轮廓','背鳍形状','尾鳍摆动']],
    ["compare-cat-and-rabbit-features-with-models","比较猫和兔的同一部位，用模型说明可能的作用","比较时先找相同的部位，如耳朵、脚和尾巴，再说观察到的共同点与不同点。猫的足垫在落脚时能缓冲，兔的外耳有助于收集声音；可用同一块积木的软底与硬底、同一声源配纸筒的不同朝向来比较。模型只检验相应的线索，不等于测过动物。观察时保持距离，接触动物后洗手，被咬伤或抓破皮肤要立刻告诉大人，清洗伤口并尽快由医务人员评估。",'table','同部位观察',['猫','兔'],['耳部','后肢'],[['耳廓','可奔跑'],['长耳','可跳跃']],1,0,'按列对照两种动物。'],
    ["reassemble-a-toy-car-using-parts-and-order","按零件位置和顺序拆装玩具小车并试行","拆之前先看结构图或给完好的小车拍一张照片。拆下的零件按顺序排好，标清轮子、车轴和固定件的位置。装回时先做图上要求先完成的连接，选与螺钉相配的工具。装好后让小车在平面上短距离试行；若某个轮子卡住，先核对零件位置，再用同样办法复试。课堂只使用教师选定的手动玩具。",'review','玩具小车',['标记原有位置','核对安装顺序','记录试行结果']],
    ["trace-cut-and-test-a-round-coaster","按使用要求描圆、裁剪并对照试用杯垫","先说杯垫给哪只杯子用、需要多大和怎样才好用。选合适大小的圆形模板沿边描线，按线裁剪。用同一只常温杯、同一桌面试用不同材料，比较覆盖杯底、平稳和水有没有到桌面等。出现垫片太小、太软或放不平时，记录缺点，只改一处后再试。材料好不好要看这次用途和试用结果。",'fit','杯垫与杯底',14,10,2],
    ["choose-a-science-learning-method-for-a-question","按要弄清的问题选观察、实验、制作、测量或查资料","观察是有目的地看、听或检查现象；实验能通过有计划的比较检验一个想法；制作留下可试用的作品；测量用合适的工具或单位得到数值；查阅资料可以补充现场无法直接得到的信息。一个活动可以同时用到几种方法。记录时说清自己用了什么方法、得到了什么，并给同伴留下可以核对的根据。",'folder','问题与方法',['多长','形状如何','哪项因素影响'],['测量','观察','控制变量比较']],
    ["combine-sensory-clues-and-check-a-bag-guess","用几种感官线索猜袋中物品，再开袋核对","感官获得的是线索，如听到轻响、隔袋摸到圆边。线索可以缩小猜测范围，有时不能唯一确定物体。把观察和猜想分别记下，再用实际看到的物品核对，说明什么线索仍然成立、什么判断需要改。活动用教师确认安全的物品；未知物不闻、不尝、不直接触摸。",'filter','袋中模型',['木球','金属球','木块'],'球形',[0,1],'木质',[0,2]],
    ["connect-a-frame-and-document-tool-uses","按接头选择框架连接办法，用观察说明工具用途","纸条或安全小棒要连起来，先看有没有孔、要连成什么形状以及是否还要拆开。可用与孔相配的接件，也可在无孔的交接处用束带或橡皮圈固定；试一试接头会不会松。调查生活工具时记下工具作用在哪个部位、做了什么动作、东西有什么变化。工具用途要用实见或有出处的资料说明；学生只使用教师认可的工具。",'folder','接头要求',['需转动','要固定','常拆换'],['转轴','固定接头','可拆夹扣']],
    ["recognize-flower-petals-and-compare-visible-shapes","辨认花瓣和花蕊，按相同特点比较花形","观察一朵花可先看整体形状，再找外面一片片的花瓣和图中靠近中央的花蕊。不同的花在花瓣颜色、多少和整体形状上可能不同；花蕊被遮住时先记没看清。比较两朵花要看相同的部位或特征。说花像喇叭或铃铛时，要说明相像的是花口、轮廓或朝向等外形。",'folder','花形观察',['花瓣','雄蕊','雌蕊'],['花冠部分','有花药','有柱头']],
    ["observe-campus-plants-and-check-their-signs","按整体与局部观察校园植物并核对标识牌","校园观察先记地点、日期和植株编号，再从整株的样子看到花、叶、枝或树皮等局部。比较时用同一组观察项目，不能仅凭花色决定名字。经老师允许可把纸覆在完好的树干表面，用蜡笔侧面轻涂，标明对应植株。做标识牌先核对植株身份，再从可靠资料查名称或别名、类别及适合的生长环境，把实际看到的现象和资料的说明分开记。",'archive','校园植物','整体记录','植株外形','标识牌','登记名称','所有生长经历'],
    ["organize-items-for-space-and-easy-retrieval","按物品的形状和取用需要安排收纳","先看要放哪些物品、它们的形状和大小，再想什么时候要拿。常用物品宜放在顺手处；容易散开的小物件可归在有盖的小盒或能合上的袋里。用了分格、叠放或小盒以后，用同一组物品试装、合上箱盖，再按同一任务试取，才能判断空间是否够、是否好找好拿。",'fit','收纳与取用',24,19,4],
    ["design-and-build-a-pencil-holder-for-given-stationery","从文具需求画图并制作笔筒","看已有笔筒的样子和材料，再列出自己要放的文具。筒要装得下指定数量，短文具要露出能捏住的一截，装上长文具也要试是否站稳。设计图画出高低筒、分格和底板，用字标材料和固定办法。选干净完好的旧材料，用老师认可的工具照图做；试放后记下哪项达到了要求、哪项还需改。",'fit','笔筒开口',9,8,2],
    ["evaluate-a-pencil-holder-and-test-a-storage-redesign","用评价和复测改进笔筒及其他收纳用具","展示时先说用途，再请同伴按稳定、容量、高度、收纳和美观五项给出具体意见。有不足时，把改哪一处和为什么改标回设计图。改后用同一组文具、桌面和取放任务复测，也看看原来做得好的地方有没有受影响。用旧纸盒做多功能收纳用具时，要让各区符合物品大小，并逐项试放和试取。",'compareProof','笔筒试用','版本','原型','改进','笔的数量','倾倒次数',5,1,4],
    ["choose-materials-for-parts-using-test-evidence","按部件用途和样品表现解释选材","同一件用具的各部分要做的事可能不同。木杆可包住笔芯且能削开，转笔刀的刀片要能削木头，手握的外壳要便于拿稳；展盒的观察窗要能看清里边，底座要让用具放稳。先说清这个部件要做到什么，再用样品的实测表现或标明来源的产品资料判断。结论只适用于所试样品和任务。",'selection','轻便部件',[14,17,20],[6,9,12],'强度',8,18],
    ["identify-boat-parts-and-compare-types","辨认船的基本结构并比较常见船型","常见船有船头、船尾、船舱、甲板、船舷等基本结构；帆船还有桅杆和帆。船头在前、船尾在后，船舱用来装载，甲板是舱上的平坦面，船舷是船两侧的边。不同船的用途和布置不同，但比较时要用同一组结构项目，不能只看颜色或大小。",'folder','船体部位',['船头','船尾','船舱'],['前端','后端','内部空间']],
    ["build-boat-from-plan-and-material-choice","按任务单、设计图和材料清单制作小船","制作前把需求写成可检查的任务单，如具有船的结构、能平稳漂浮、船舱不进水、能载一定重量。设计图要画出部件位置、材料和连接方式，别人才能照图制作。选船身材料要看是否轻、能浮、易加工且不漏水；材料变更要回到图上记录，并保持任务要求不变。",'review','小船备料',['任务单','结构图','材料记录']],
    ["test-boat-criteria-and-improve","按多项标准测试小船并用相同条件复测改进","测试小船要按评价表逐项观察：结构、能否平稳漂浮、船舱是否进水、推拉时是否平稳、载重量和外观。发现问题后选一处改进，保留原图和修改图；复测时保持水、装载和推拉方式相同，才能比较改进是否有效。一次改动也可能影响其他项目，要同时记录。",'compareProof','小船复测','船型','原型','改型','载荷','航行格',8,11,16],
    ["everyday-product-development-and-progress","用同一任务比较人工产品的进步","人工产品不断发展：削笔从刀到卷笔刀、削笔器，通信从烽火台、驿站到电话、手机，测量从手脚到尺、卷尺、激光测量仪。判断进步要用同一任务比较速度、准确性、方便和安全，不能只看价格、颜色或广告。",'pair','同任务耗时',25,18,'分钟','delta','旧产品','新产品'],
    ["invention-methods-and-idea-sketch","用加一加减一减组一组提出并画出创意","常见发明方法有加一加（增加功能）、减一减（减少部件或步骤）、组一组（把多种功能组合）。改进物品要先观察使用者的实际困难，再改变结构或功能；设计图写清名称、主要结构、功能和改动处，别人才能理解，还要讨论材料、技术和安全上能否实现。",'review','创意草图',['保留原型图','标注增减部件','说明组合用途']],
    ["building-model-task-design-and-test","按任务单设计制作并测试建筑模型","建筑模型任务单要写清外形特征、尺寸、连接牢固、结构稳定、承载要求和美观等可检查要求。设计图要标出名称、设计人、部件、材料和连接方式。做好后按任务单量尺寸、加规定重物、轻推测稳定并检查连接；发现承载不够时，先找最先变形或松开的部位，针对它加固，再用相同载荷和位置复测。",'selection','建筑模型',[25,30,33],[6,12,15],'承重',10,30],
    ["soil-texture-tests-and-plant-fit","用控制变量比较土壤质地并匹配植物","比较土壤渗水性时，除土壤种类外，土量、水量、装置和观察时间都要相同。砂质土砂粒多、渗水和透气较强；黏质土黏粒多、渗水透气较弱但保肥强；壤质土居中。湿土擀饼、搓条、弯折可比较黏性，黏质土最强、砂质土最弱。不同质地适合不同植物。",'compareProof','土壤入渗','质地','沙质','黏质','浇水量','mL',25,11,21],
    ["design-and-install-power-device","按小车结构设计并安装动力装置","给小车加动力要考虑车的形状、结构、需要行驶的距离、动力是否足够以及可用材料和工具。橡皮筋靠形变恢复的弹力，气球靠喷气反冲，电动机带动螺旋桨或车轮。设计方案要写清动力装置、选择原因、材料和工具，制作时把装置固定牢，动力才能传到车轮。",'required','动力小车',['动力输入','轴轮连接','转动空间'],[1,1,2]],
    ["test-measure-and-improve-powered-car","测量动力小车并依据异常和改进复测","测试动力小车要检查动力装置、连接和车轮是否打滑或卡住，测量行驶距离和所用时间，重复三次取平均。被挡住等异常读数要保留并说明原因，按相同条件补测。小车跑偏要检查左右轮阻力、动力装置位置和车轴，改进后用同一地面、起点和距离复测。",'average','小车用时',8,8.2,8.1,'秒',.4],
    ["instrument-design-plan-and-sketch","用可检验要求和带注释的设计图制订乐器方案","制作简易乐器前要明确任务要求：材料易得、使用合理、画设计图、规划步骤、能发出高低不同的音调且外形美观。设计图要标清各部件的位置、连接方式、尺寸或材料，制作步骤要能让别人照着做。方案越具体，制作和调试越容易。",'review','发声装置设计',['注明振动部件','标明尺寸','提出验收指标准则']],
    ["instrument-tuning-and-improvement","用相同演奏条件测试音准并改进自制乐器","自制乐器要逐个测试发音，音不准时先找原因：管乐器可调整空气柱长度或吹口，弦乐器可调整弦的松紧、长度或粗细。改进后要用相同的吹奏或弹拨方式复测，比较音高和音准是否达到要求。评价乐器要看发声原理、设计图、材料使用和能否发出高低不同的声音。",'compareProof','音高复测','版本','原型','调整','激励方式','Hz',256,263,254],
    ["solar-heater-design-criteria-and-cost","按升温任务和成本要求设计简易太阳能热水器","制作简易太阳能热水器要明确任务要求：200 mL 水在 15 分钟内升温 10 ℃ 以上，越高越好；有储水箱、集热装置和支架；结构简单、美观、方便携带。设计要画图并列出材料、数量、单价和成本，比较不同方案能否达到要求、材料是否易得、成本是否节约，再选择可行方案制作。",'selection','集热器',[30,50,60],[7,14,16],'升温',12,50,1,'费用','元'],
    ["solar-heater-test-evaluate-improve","用相同条件测试评价并改进太阳能热水器","测试简易太阳能热水器要让它正对阳光，测量初始水温和照射 15 分钟后的水温，计算升温。评价包括设计方案、制作工艺和加热效果。改进要针对加热效果、保温、成本或结构等具体不足，改进后保持相同阳光、水量和时间条件复测。展示时要说明设计思路、制作和改进过程、加热效果及用到的科学原理。",'compareProof','集热效果','版本','原型','改型','光照','℃',8,12,15],
    ["engineering-design-process-and-drawing","按工程环节设计提升重物的省力装置","解决工程任务要经历明确任务、展开调研、制订解决方案、交流并改进方案、制作模型、测试检验、改进模型及设计图、完成工程设计报告并交流展示等环节。设计提升重物的省力装置，要先调查起重机、斜面、升降机等机械，再画清部件位置、连接和尺寸的设计图，选择材料制作模型。",'pulley',1,30,2,8],
    ["device-testing-and-engineering-report","用测力计比较装置省力效果并完成工程报告","测试省力装置要用测力计分别测量直接提起重物和用装置提升重物时的力，比较读数判断是否省力。根据测试结果分析支架高度、绳索与斜面是否平行、滑轮位置等问题，改进模型后保持相同重物和测试方式复测。工程设计报告要记录任务、方案、制作、测试、改进和结论。",'compareProof','测力计复核','装置','直接','省力轮','重物','N',8,4,6],
    ["plant-factory-system-design-and-plan","按工程任务单设计植物工厂系统和实施计划","建造微型植物工厂是系统工程，要综合考虑场地空间、光照、灌溉、营养供给、温度控制、通风、管理和材料成本。设计要先明确问题和任务要求，选择技术手段，画设计图，列材料工具和实施计划，再用评估表检查问题并改进。",'review','植物工厂图',['明确环境需求','标明组件分工','制定评价指标']],
    ["plant-factory-build-evaluate-improve","按图建造植物工厂并依据评估标准改进","建造时要按设计图选择台灯、营养液、水泵、管道和滴箭等材料，组装人工光源和自动灌溉系统。评估要看材料成本控制、技术实现程度、结构功能是否合理、设计是否和产品一致。针对不足改进后要再次评估，并说明设计思路和用到的科学原理。",'selection','照明组件',[15,23,30],[8,10,14],'照度',10,25,1,'费用','元'],
    ["rocket-design-test-and-improve","用反冲力设计火箭并控制变量测试改进","火箭动力来自尾部喷射高速气流产生的反冲力。制作火箭要画设计图，选择材料和工具，确定动力和结构。测试时先竖直发射测高度，再改变发射角度比较；飞行不稳可加尾翼增强稳定性，飞不高可改进头部减小阻力。测试要在相同动力和测量方法下比较。",'compareProof','反冲记录','版本','甲','乙','起点','距离格',12,16,14],
    ["junior-evaluate-biotech-public-claim","核对生物技术公共应用的对象和证据范围","公开记录能核对产品身份、时间和获准用途。结论只能覆盖资料中的疾病、对象和观察结果。",'archive','技术应用','公开报告','已研究对象','评估记录','已评估范围','所有对象适用'],
    ["junior-report-conflicting-observations","在研究报告中记录不一致的观察并设计复核","保留原始观察才可追查分歧，平均值不能替代各次读数和条件。复核要说明对原结论的影响，设计能区分仪器偏差与地点效应的比较。",'average','不一致读数',12,12.4,12.2,'格',.4],
    ["choose-wire-materials-from-property-tests","用多项实测性质选择导线材料","把导电、抗弯或可拉丝分别与导体、外皮及加工要求对应。",'selection','导线',[20,14,21],[10,4,14],'导电',9,20],
    ["compare-organic-material-uses-and-life-cycle-evidence","把有机物的作用与材料取舍对应","按人体功能与材料服务分别读表，比较材料时采用相同的使用次数或运送量。",'selection','有机材料',[14,16,22],[5,10,12],'韧性',7,18],
    ["isolate-resistance-factors-and-active-wire-length","用控制变量和接入长度判断电阻变化","同温同材料同粗细时，较长的导线电阻较大；逐项比较长度、材料、横截面积应保留其余条件。",'metal',1],
    ["enumerate-all-distinct-contact-pairs-in-a-classroom-box","按固定起点列全暗箱的不重复触点对","两端换序还是原来的一对。依次固定一个起点，只列尚未出现的伙伴，清点后再据实填写每次的亮灭。",'couples'],
    ["wuhan7l-compare-polymer-service-and-disposal-records","核对塑料用品的性质、服务量和废弃记录","用性质说明为什么适合该用途。对比可重复使用的用品时先统一完成的服务量，分别记物品用量、损耗、回收及处置。用量记录只能支持其中一部分判断。",'pair','同服务废弃量',25,17,'件','delta','旧方案','新方案']
  ],{selection,compareProof,average,sample,review,folder,archive,branches,table,energyRoute,fit,bend,lever,required,unit,bottleneck,sensor,filter,pair,pulley,metal,couples});

  // Visual biology in this section is schematic. Students work only from
  // the supplied observations and illustrations.
  const leafShape=(x,y,a=0,r=1,c=leaf)=>place(x,y,path('M0 0Q-25 -15 0 -45Q25 -15 0 0Z',c,forest,1.3)+line(0,0,0,-39,forest,1.4)+repeat(3,j=>path('M-7 '+(-11-j*7)+'l7 5 7-5','none',forest,1)),r,a);
  const flowerArt=(x,y,c=peach,s=1)=>place(x,y,repeat(6,j=>place(0,0,oval(0,-16,10,15,c,clay,1.2),1,j*60))+repeat(6,j=>dot(10*sin(60*j),10*cos(60*j),3,ochre))+dot(0,0,6,forest),s);
  const flower=(name,q,h)=>['观察'+name+'。移动传粉者，检查它是否真的携带花粉并碰到柱头。选择落点，再比较只有飞近时能支持的结论。',[C('记录',['靠近','接触花药','转移途中','接触柱头'],q),C('柱头位置',['同花','另一株同种花'],h),C('携粉证据',['未见','已见'],1)],([k,i,c])=>{
    const x=[53,94,i?184:134,i?270:90][k],y=[51,91,52,101][k],ok=k===3&&c;
    return [head(name)+repeat(2,j=>{
      const z=90+180*j;return line(z,100,z,185,forest,5)+leafShape(z,162,j?56:-56,.9)+flowerArt(z,105,j?lilac:peach,1.3)+tap(1,j,tag(z,179,['原花','另一株'][j],98,j===i?mint:paper));
    })+(k>=2?path('M90 103Q178 0 '+x+' '+y,'none',slate,2):'')+
      place(x,y,oval(-7,-10,12,6,ice,sky)+oval(8,-11,11,7,ice,sea)+oval(0,0,14,9,gold,ink,1.2)+line(-6,-6,-6,6,ink,3)+line(1,-8,1,8,ink,3)+dot(9,-1,2,ink)+(c&&k>0?repeat(4,j=>dot(5*j-7,10+j%2*4,2.8,orange)):'') ),
      '已记录 '+(k+1)+' 个阶段。'+(ok?(i?'不同植株间转移。':'同一朵花内转移。'):'现有画面还不能确认完成传粉。')];
  }];
  const stalk=(name,q)=>['查看'+name+'的相同位置。蓝色示踪只代表水的主要运输路径。切换局部，观察地下分支、茎中通道和叶片。',[C('放大位置',['根','茎','叶'],q),R('追踪进度',0,10,4,'格')],([k,n])=>{
    const z=7*n;
    return [head(name)+rect(12,128,160,41,sand,2)+line(92,140,92,63,forest,9)+leafShape(92,94,-53,1.2)+leafShape(92,76,55,1.1)+leafShape(92,120,66,1)+
      repeat(5,j=>path('M92 132Q'+(44+j*23)+' 137 '+(33+j*29)+' 161','none',earth,2))+
      path('M42 157L92 135V70L127 51','none',blue,2)+pin(92,135-z)+tap(0,0,dot(92,142,21,'none',k===0?rose:fog,3))+
      tap(0,1,dot(92,105,17,'none',k===1?rose:fog,3))+tap(0,2,dot(125,54,19,'none',k===2?rose:fog,3))+
      dot(262,103,61,ice,slate,2)+[repeat(6,j=>line(255,64+14*j,273,64+14*j,clay,5)+line(255,64+14*j,227,52+19*j,clay,2))+line(263,58,263,149,blue,6),
        dot(262,103,47,sand,clay,2)+repeat(12,j=>dot(262+34*cos(30*j),103+34*sin(30*j),6,blue))+dot(262,103,20,ivory),
        leafShape(262,148,0,2.1)+vector(272,77,22,-12,blue,2)+vector(277,95,23,0,blue,2)][k]+track(1,n,10),
      ['根系帮助固定，细小分支扩大接触。','本剖面蓝点表示导管所在的示意区域。','叶脉连接茎，水可经气孔蒸腾。'][k]+'标记已沿茎上移 '+n+' 格。'];
  }];
  const blossom=(name,q)=>['沿'+name+'对照三幅同位置记录。选择一个原始部位，查看该部位对应的后续结构。此处以典型被子植物为例。',[C('阶段',['花期','幼果','成熟果实'],q),C('追踪',['子房壁','胚珠','花瓣'])],([k,b])=>{
    const y=102,r=24+13*k;
    return [head(name)+line(108,147,108,180,forest,6)+(k===0?flowerArt(108,94,peach,1.8):'')+
      oval(108,y,r*.8,r,k===2?gold:lime,b===0?rose:forest,4)+repeat(4,i=>oval(108+sin(i*90)*r*.4,y+cos(i*90)*r*.43,4+k,5+k,b===1?rose:clay,earth))+repeat(3,i=>tap(1,i,tag(254,65+45*i,[['子房壁','胚珠','花瓣'],['幼果果皮','发育中种子','已脱落'],['果皮','种子','已脱落']][k][i],146,i===b?mint:fog))),
      '记录 '+(k+1)+'，'+['子房壁通常发育为果皮。','胚珠通常发育为种子。','本模型的花瓣已完成作用，随后脱落。'][b]];
  }];
  const leafStudy=(name,q)=>['在'+name+'中定位叶片、叶柄和叶脉。移动局部观察点，比较边缘轮廓和叶脉走向。图示表示一个样本。',[C('观察',['叶片','叶柄','叶脉'],q),R('观察高度',0,5,3,'格')],([k,n])=>[
    head(name)+line(109,175,109,122,k===1?rose:forest,7)+leafShape(109,142,0,2.3,k?leaf:lime)+line(109,135,109,51,k===2?rose:forest,3)+pin(109,132-14*n)+
      tag(259,72,['展开的片状部分','下部连接柄','片内脉络'][k],154,mint)+words(258,121,'第 '+n+' 格',132)+track(1,n,5,185,157,142),
    ['叶片展开形成受光表面。','叶柄支持和连接叶片。','叶脉支持叶片并运输物质。'][k]+'移动标记可对照同一叶片的不同位置。']];
  const canopy=(q)=>['观察两层等宽叶片的上方投影。改变下层位置和遮挡，计算两层合计能直接接到竖直光的宽度，忽略散射。',[R('下层右移',0,12,q,'格'),C('上层',['存在','去掉'])],([n,k])=>[
    head('每片投影宽 12 格')+repeat(13,j=>vector(51+20*j,48,0,!k&&j<=6?32:75,gold,2))+(!k?rect(51,83,120,10,forest,5):'')+
      rect(51+n*10,130,120,10,leaf,5)+(!k?rect(51+n*10,130,120-10*n,10,slate,4):'')+track(0,n,12),
    '直接受光宽度 '+(12+(k?0:n))+' 格。下层受遮挡 '+(k?0:12-n)+' 格。']];
  const growth=(name,q)=>['对照'+name+'的阶段照片示意。拖动时间标签并改变种子原始朝向或光照方向，注意根和茎的不同响应。仅供解释已有记录。',[C('阶段',['种子','根先伸出','幼芽伸长','展开幼叶'],q),C('光来自',['上方','左侧','右侧'],1),C('初态',['朝向一','朝向二'])],([k,i,j])=>{
    const x=145+(i===1?-1:i===2?1:0)*Math.max(0,k-1)*25,y=121-k*21;
    return [head(name)+rect(22,119,316,68,sand,6)+sun([251,47,313][i],56,.7)+place(145,125,oval(0,0,15,10,clay,earth,2),1,j?60:-20)+
      (k?path('M145 129Q'+(j?123:159)+' 137 142 '+(138+12*k),'none',earth,4):'')+(k>=2?path('M145 121 Q145 95 '+x+' '+y,'none',forest,5):'')+
      (k===3?leafShape(x,y+10,-65,.87)+leafShape(x,y+10,57,.82):'')+
      repeat(4,l=>tap(0,l,tag(252,62+33*l,['种子','根','幼芽','叶'][l],64,k===l?mint:paper))),
      '阶段 '+(k+1)+'。'+['起点只登记朝向。','先伸出的胚根逐渐向下。','茎的生长方向与来光一侧有关。','真叶展开，比较同一时间的受光条件。'][k]];
  }];
  const micro=(name,q)=>['查看'+name+'示意视野。在同一视野移动标记，再切换样本或气泡干扰。细胞边界为相邻轮廓。图为模型，不代表实际染色情况。',[C('视野',['植物表皮','动物细胞','加入气泡'],q),R('观察列',1,5,3,''),C('显示',['边界','同时标出细胞核'],1)],([k,n,c])=>[
    head(name)+rect(35,47,290,107,wash,12)+repeat(15,i=>{
      const x=64+58*(i%5),y=65+35*Math.floor(i/5),color=i%5+1===n?lime:k===1?peach:mint;
      return (k===1?oval(x,y,24,15,color,clay,1.5):rect(x-29,y-17.5,58,35,color,2,forest,1.5))+(c?oval(x+7,y-2,7,6,plum,slate):'');
    })+(k===2?dot(151,93,31,'none',night,5)+dot(151,93,26,'none',paper,3):'')+track(1,n-1,4,64,178,232),
    '第 '+n+' 列标出 3 个示意细胞。'+['表皮细胞相邻，通常可见细胞壁。','动物细胞没有细胞壁。','粗暗圆圈跨过多个边界，需排查气泡。'][k]]];
  const divide=()=>['普通体细胞有丝分裂。用一个细胞作起点，每轮所有细胞各分裂一次。只统计分裂完成后的数目，不展示中间状态。',[R('分裂轮数',0,4,2,'轮'),R('原细胞染色体',2,16,12,'条',2)],([n,m])=>[
    head('细胞数量变化与遗传信息')+repeat(2**n,j=>{
      const x=56+82*(j%4),y=55+29*Math.floor(j/4);
      return rect(x-32,y-12,64,24,mint,4,forest)+repeat(m,i=>line(x-21+6*(i%8),y-8+9*Math.floor(i/8),x-19+6*(i%8),y-2+9*Math.floor(i/8),plum,2));
    })+track(0,n,4),
    '完成 '+n+' 轮，共 '+(2**n)+' 个细胞，每个 '+m+' 条，所有细胞合计 '+(2**n*m)+' 条。']];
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
  const pathBio=(name,names,roles,q=0)=>['沿'+name+'逐站观察。点击节点或拖动进度，辨认进入和离开的次序。切换功能层，核对对应作用。',[R('位置',1,names.length,q+1,'站'),C('图层',['结构','功能'])],([n,k])=>{
    const X=i=>42+i*276/(names.length-1),Y=i=>i%2?116:68;
    return [head(name)+repeat(names.length,i=>(i?arrow(X(i-1),Y(i-1),X(i),Y(i),i<n?teal:fog,3):'')+tap(0,i+1,tag(X(i),Y(i),names[i],78,i===n-1?ocean:paper,i===n-1?paper:ink)))+
      words(180,153,k?roles[n-1]:'第 '+n+' / '+names.length+' 站',300)+track(0,n-1,names.length-1,42,179,276),
      names[n-1]+' · '+roles[n-1]+'。'+(n<names.length?'下一站为'+names[n]+'。':'到达本图终点。')];
  }];
  const foodNet=q=>['简化食物网。箭头从食物指向摄食者。切换草或种子供应，移除某一条通路，检查还剩哪些可达路径。仅表示路径，不按箭头条数预测种群。',[C('草',['无','有'],1),C('种子',['无','有'],1),C('食物联系',['完整','鼠不能取食草','鹰缺少鼠来源'],q)],([g,s,k])=>{
    const nodes=[[61,57,'草',g],[61,148,'种子',s],[178,57,'兔',g],[178,148,'鼠',s||g&&k!==1],[300,100,'鹰',g||s&&k!==2]];
    const edges=[[0,2,g],[0,3,g&&k!==1],[1,3,s],[2,4,g],[3,4,nodes[3][3]&&k!==2]];
    return [head('摄食方向 · 食物 → 摄食者')+edges.map(([a,b,ok])=>{
      const [x,y]=nodes[a],[u,v]=nodes[b];return arrow(x+39,y,u-39,v,ok?teal:fog,ok?3:2);
    }).join('')+nodes.map(([x,y,z,on])=>tag(x,y,z,76,on?mint:fog)).join(''),
      '有效连接 '+edges.filter(r=>r[2]).length+' 条。鼠有 '+((g&&k!==1?1:0)+s)+' 种食物来源，鹰的有效食物路径 '+(g+(k===2?0:(g&&k!==1?1:0)+s))+' 条。'];
  }];
  register([
    ["plant-root-anchorage","用根的位置和形态解释植物怎样固定","根深入或铺展可以把植物固定在土中。水分吸收是根的另一个作用，观察是否容易拔起时主要比较固定程度。",'stalk','地下根系',0],
    ["flower-visitor-pollen-route","观察访花动物怎样在花之间携带花粉","动物接触供粉花的花药后可能沾上花粉。它再接触能接收相应花粉的柱头时，花粉才可能由一朵花转到另一朵。",'flower','访花记录',0,1],
    ["leaf-arrangement-light-access","比较叶片排列对接受光照的影响","同一束光下，上层叶片会遮住对齐的下层叶片。叶片错开有时能减少相互遮挡，实际结果还取决于光来自哪个方向。",'canopy',6],
    ["plant-organs-evidence-positions","依据生长位置和连接关系辨认常见植物的器官","常见开花植物可有根、茎、叶、花、果实和种子。观察时看各部分在植株上的位置与连接，开花或结实前后所见部分可不同。",'stalk','器官连接',1],
    ["stem-dye-channel-location","用茎横切面的着色位置判断水经哪些通道上行","茎吸到带示踪颜色的水后，切面的部分通道可能出现颜色。局部着色与通道运输相符；没有染成一片不说明整株没取到水。",'stalk','茎部示踪',1],
    ["fruit-origin-follow-flower-part","用标记和时序证据追踪花后膨大的部位","许多开花植物的果实在花的一部分继续发育后形成，花瓣常先凋落。把同一朵花标记后观察不同部位，有助于区分哪部分膨大。",'blossom','花后追踪',1],
    ["microscopy-cell-repeated-boundary","用重复边界识别显微图像中的细胞区域","植物组织显微图中常可见成片相邻且有规律的细胞边界。气泡等偶然图案不必有这种重复排列，应结合多个区域和标注来判断。",'micro','重复边界',0],
    ["breathing-model-moving-boundary","用瓶内气球和可移动膜解释吸气和呼气的相反变化","常用瓶与气球模型中，下拉底膜使内部空间变大，小气球可能随空气进入而变大；上推常呈相反结果。模型演示空间变化，不代表人体各组织与瓶完全一样。",'vent',2],
    ["digestion-path-sequence-model","沿消化道顺序区分食物实际经过的器官","食物通过口、食管、胃、小肠、大肠等部位。某器官有助于消化不表示食物会直接经过它，例如肝脏所分泌的胆汁进入消化道。",'pathBio','消化道',['口腔','食道','胃','小肠','大肠'],['咀嚼和初步消化','输送食物','暂存并初步消化蛋白质','主要消化吸收场所','吸收部分水分'],2],
    ["skeleton-joint-hinge-direction","用铰接模型判断哪些部位弯曲以及运动范围","在骨骼的简化模型里，硬条代表骨，连接处允许相对转动。不同关节的动作范围不完全相同，纸铰链只是有限类比。",'anatomy',40],
    ["food-web-shared-prey-change","用共享食物解释一个变化为什么可能影响多种生物","同一食物可能被多个消费者利用。若食物减少，依赖它的生物可能受到影响，但影响还取决于是否能利用别的食物和是否有其他环境变化。",'foodNet',0],
    ["plants-leaf-feature-not-rank","按叶边、叶脉和叶柄记录同一叶片的可见特点","观察普通叶片可以看整体形、边缘是否光顺、纹路从哪里展开及叶柄位置。只说大小或颜色往往无法区分两片叶子。",'leafStudy','叶形档案',2],
    ["stem-support-load-without-roots","从茎连接位置和受弯后的表现判断它的支承作用","根固定植株于基底，茎可承托地上的叶和花。简易模型可分别改变下端固定和地上杆的刚度，以检验不同作用。",'stalk','茎叶连接',1],
    ["seedling-bend-light-direction-control","用只改变来光方向的对照判断幼苗生长方向变化","一些幼苗在一侧光照下会向该侧弯长。想判断来光是否参与，要保持花盆竖直和其他条件相近，记录同类幼苗多个时点。",'growth','向光记录',3],
    ["ecosystem-producers-biomass-input","辨认绿色植物在简化取食网提供初始有机物的作用","许多生态系统中，绿色植物利用光形成有机物。消费者从食物获得有机物，分解者能处理一些遗体和废弃物。图的箭头含义要按图例确认。",'foodNet',1],
    ["plant-similar-flower-part-location","在完整植株照片里用连接位置寻找同一个部位","观察近照时先从全株看部位接在什么位置，再用朝向和相邻部分核对。两片颜色相似的叶，可能长在不同枝上。",'stalk','植株局部',2],
    ["seed-orientation-root-downward","用不同种子朝向的记录检验幼根生长方向","种子起初的朝向不等于幼根之后的走向。可比较同条件下放成几种方向的种子，看后续新长出的根尖相对于竖直方向怎么走。",'growth','幼根方向',1],
    ["human-joint-muscle-pulls-not-pushes","用可拉动的肌肉模型解释手臂屈伸需要相反方向的拉力","可用有铰接点的两块板模拟骨和关节，把能拉短的带放在不同侧表示肌肉。关节提供活动连接，拉短不同侧的带产生不同方向的运动。",'anatomy',85],
    ["lungs-to-blood-to-tissues-route","沿肺、血液和身体组织的示意图追踪氧的运送","吸入空气到肺后，部分氧进入血液，再由血流送往组织。示意图可区分空气通道和血液通道，二者在肺部交换，不等于同一条管路。",'pathBio','氧的运输',['肺泡','肺毛细血管','左心','体循环','组织'],['含氧气体进入肺泡','氧扩散进入血液','泵出富氧血','把氧送往各处','细胞利用氧'],1],
    ["mutual-benefit-plants-flower-visitors","用横跨两种生物的记录判断访花双方得到什么","访花昆虫可以从一朵花获取花蜜，部分访花也可能把同类花的花粉带到合适部位，帮助繁殖。判断双方受益时，应分别看取食和植物后续表现。",'flower','访花动物与花粉',2,1],
    ["sensory-brain-response-sequence","用感知、信号传递和动作解释对提示作出反应","感官可获得外界线索，神经系统传递并处理信息，再通过神经信号调节肌肉活动。反应时间由多环节共同影响，单次记录不能确定哪一步更慢。",'pathBio','声音反应',['耳','传入神经','神经中枢','传出神经','肌肉'],['感受声音','传入信号','处理信息','传出指令','产生动作'],2],
    ["plant-responses-to-light-gravity-and-touch","从连续记录区分植物对光、重力和接触的反应","植物可对环境刺激作出反应。许多幼苗的茎向一侧光源弯曲，许多根的生长方向会受重力影响。含羞草受合适的机械刺激后叶片可较快合拢，这与连续数天的方向性生长不是一类速度和机制。判断一种反应是否联系某刺激，需要记录刺激的位置、时间和材料的初始状态。",'growth','方向变化',2],
    ["identify-common-leaf-parts-across-samples","辨认叶片、叶柄和叶脉并归纳样本共同点","平展的主体是叶片，叶片上的纹路是叶脉。许多常见叶有叶柄，把叶片接到茎上。比较时每片都看主体、纹路和连接处，再把都观察到的部位写为共同点。叶片的形状、叶脉的样子和叶柄与叶片相接的位置可以不同。有些叶没有明显叶柄；照片没拍到连接处时先记没看清。",'leafStudy','同一叶片',0],
    ["digestive-organs-and-chewing","按顺序追踪消化器官并解释咀嚼变化","食物从口腔进入，经食管、胃、小肠、大肠，最后到肛门排出；肝和胰帮助消化，但不是食物直接经过的通道。咀嚼使馒头与唾液充分混合，部分淀粉发生变化，碘液蓝色变浅，说明口腔能进行初步消化。",'pathBio','咀嚼和消化',['口腔','食道','胃','小肠','大肠'],['切碎磨细','输送','进一步消化','主要吸收部位','吸收部分水分']],
    ["root-stem-structure-and-function","从根茎结构和实验说明吸收运输支撑","凤仙花有主根和侧根，葱等没有明显主根。根能从土壤吸收水和矿物质，也有固定作用；用油封水面和有根/无根对照可分辨根吸水与蒸发。茎有节、节间，节上长叶，叶腋有芽；红水实验显示茎内部分通道运输水分，茎还支撑植物、连接根和花果实。",'stalk','吸收与运输',0],
    ["flower-and-fruit-structure","解剖花和果实并判断果实依据","凤仙花有花柄、花萼、花瓣、雄蕊和雌蕊；解剖时用镊子从外到内一层层剥开并有序摆放。花凋谢后，花的一部分发育成果实，花瓣本身不变成果实。果实一般有果皮和种子；南瓜、苹果由花发育且内有种子，是果实，萝卜、洋葱、竹笋不是果实。",'blossom','花与果实',2],
    ["seed-structure-and-germination-parts","解剖种子并追踪各部分长成幼苗的哪部分","种子由种皮和胚组成，胚包括胚根、胚芽和子叶。种皮保护种子，胚是新植物的幼体；萌发时胚根长成根，胚芽长成茎和叶，子叶提供营养。解剖要浸泡后由外到内有顺序进行，用放大镜观察并画清结构。",'growth','种子到幼苗',1],
    ["ear-hearing-path-and-protection","按外耳中耳内耳追踪声音到大脑的路径","耳由外耳、中耳和内耳组成。外耳包括耳郭和外耳道，中耳有鼓膜和听小骨，内耳有耳蜗等。声音的振动由耳郭收集，经外耳道传到鼓膜，引起鼓膜振动；振动经听小骨传到耳蜗，再沿听觉神经传到大脑，形成听觉。噪声和不正确用耳可能损伤听力，且听力一旦受损难以恢复。",'pathBio','听觉传导',['外耳','中耳','内耳','听神经','大脑'],['收集声波','传递振动','感受并产生神经信号','传导信号','形成听觉'],2],
    ["silkworm-life-cycle-stages","按卵幼虫蛹成虫概括蚕的生命周期","蚕的一生经历卵、幼虫、蛹、成虫四个阶段，各阶段形态特征差别很大，这样的生长变化叫变态发育。蚕从卵孵化出幼虫，经历蛹、蛾（成虫），到最后死亡，这一过程叫蚕的生命周期。蝴蝶、青蛙等动物也经历变态发育。",'pathBio','蚕的生命周期',['卵','幼虫','蛹','成虫'],['卵内发育','多次蜕皮和生长','内部结构变化','繁殖后代'],1],
    ["microscope-use-and-water-microbe-observation","按步骤使用显微镜观察水滴中的微生物","使用单目显微镜时，先调节反光镜使光聚到载玻片，再移动载玻片寻找物像，调节粗准焦螺旋看清物像，必要时微调细准焦螺旋。制作水滴装片时，盖玻片要倾斜 45° 慢慢盖上，避免气泡。自然水域的一滴水中可能有许多种微生物，它们个体微小、构造简单，难以用肉眼直接观察。",'magnify',0],
    ["plant-animal-cell-structure-and-model","比较动植物细胞结构并依据观察制作模型","植物细胞有细胞壁、细胞膜、细胞质、细胞核和液泡等结构；动物细胞有细胞膜、细胞质、细胞核，没有细胞壁。除病毒外，一切生物体都由细胞构成，细胞是生物体的基本单位。制作细胞模型要依据显微镜观察和科学资料，合理表现结构的位置和比例，并标注名称。",'micro','细胞对照',1],
    ["eye-vision-path-and-color-perception","沿瞳孔晶状体视网膜视神经解释视觉和物体颜色","眼睛主要由瞳孔、晶状体、视网膜和视神经等组成。光源发出的光或物体反射的光通过瞳孔，经晶状体折射后在视网膜上成像，视网膜受到光的刺激产生信息，视神经把信息传给大脑，产生视觉。物体颜色与它吸收、反射的光有关：红色物体反射红光、吸收其他色光；白色物体反射所有色光；黑色物体吸收所有色光。",'pathBio','视觉',['瞳孔','晶状体','视网膜','视神经','大脑'],['允许光通过','参与调焦','感受光刺激','传递信号','形成视觉'],2],
    ["sensory-organs-stimulus-response","用感觉器官和反应解释对刺激的应答","感觉器官感知环境中的光、声、气味、味道、冷热和触碰等刺激，把信息传给脑，人体作出相应反应，如缩手、眨眼、转头等，有利于保护身体。视觉暂留是人眼看到的景物形象在脑内保留约 0.1 秒；电影每秒 24 格，画面间隔小于 0.1 秒，所以看起来连续运动。",'pathBio','刺激与反应',['感受器','传入神经','神经中枢','传出神经','效应器'],['接受刺激','传入信号','处理信息','传出指令','产生反应']],
    ["food-chain-direction-and-decomposers","沿食物链方向追踪物质和能量并分析食物网","以植物为食的动物是植食性动物，以其他动物为食的是肉食性动物，既吃植物又吃动物的是杂食性动物。食物链按吃与被吃关系连接，通常从绿色植物开始，到凶猛的肉食动物终止，物质和能量沿食物链逐级传递。多条食物链交织成食物网，一种生物消失可能影响多种生物。微生物等分解者也参与物质循环。",'foodNet',2],
    ["invasive-species-impact-and-control","用食物网和入侵物种习性分析生物入侵","生物入侵是生物由原生存地经自然或人为途径进入新生态环境，并对生物多样性、农业生产或人类健康造成危害或经济损失的过程。小龙虾适应力强、掘穴、凶斗、杂食且繁殖快，进入池塘会与本地生物争夺食物和栖息地；水葫芦繁殖快，阻塞水道、腐烂后污染水质。防止入侵要遵守检疫规定，不随意放生或携带外来物种。",'foodNet',1],
    ["junior-microscope-scale","选择显微观察倍率并解释视野的变化","两组镜片的放大倍数相乘。物镜改变观察范围；比较细胞实际尺寸还需使用标尺。",'magnify',2],
    ["junior-drawing-evidence-from-slide","用洋葱装片记录区分气泡并检查生物图","气泡会造成假轮廓，生物图需基于可见形态。样品重叠和视野倍率改变图形解释，应保存取景条件。",'micro','气泡辨别',2],
    ["junior-cell-parts-function","把细胞模型中边界与内部结构对应到功能","细胞膜调控物质进出，细胞核与遗传信息有关。外形支撑与物质交换是两个可分别观察的功能。",'micro','边界与细胞核',0],
    ["junior-read-plant-organ-tissues","根据根、茎、叶结构追踪植物器官分工","把部位的形态、位置与整株吸收运输任务相联系。一个器官由多种组织协作完成不同功能。",'stalk','根茎叶分工',2],
    ["junior-cell-division-inventory","用细胞数及染色体分配辨认普通体细胞分裂","遗传物质经过复制和均等分配，普通子细胞维持原有数目。体积和数量要分列，染色体的分配可辅助识别分裂。",'divide'],
    ["junior-lung-and-tissue-exchange","区分通气、肺泡交换和组织利用氧","肺内通气把空气送到肺泡，气体再通过薄壁进行交换。沿氧所经过的肺、血、组织依次核对交换方向。",'pathBio','呼吸各环节',['空气','肺泡','血液','组织细胞'],['外界气体','发生肺泡气体交换','运输氧','呼吸作用利用氧'],1],
    ["junior-blood-route-and-components","按循环路线和成分解释血液运输","动静脉按相对心脏的流向命名，肺循环从右心室回到左心房。血细胞的来源和功能不能回答输注相容性问题。",'pathBio','血液循环',['右心','肺循环','左心','体循环','右心'],['送血到肺','血液获得氧','泵出富氧血','与组织交换物质','接收体循环回流'],1],
    ["junior-kidney-filter-return","根据物质去向区分滤过、重吸收与排尿","肾小管重吸收有用物质；输尿管输送的已是尿液。形成尿液、输送和暂存是不同阶段。",'pathBio','尿液形成与去向',['肾小球','肾小囊','肾小管','输尿管','膀胱'],['滤过','接收原尿','重吸收大部分水等物质','输送尿液','暂存尿液'],2],
    ["junior-muscle-joint-model","从附着点和支点说明骨骼肌如何产生运动","关节提供活动连接，跨关节的骨骼肌可牵拉骨。肌肉的附着位置影响力能否传到关节两侧。",'anatomy',100],
    ["junior-food-web-alternatives","沿食物网识别共同食物及替代路径","沿箭头反向寻找同一食物来源。食物网提供多条路径，实际变化还要结合可得食物和记录。",'foodNet',0],
    ["junior-plant-water-route","从根毛到气孔追踪水和无机盐的去向","根、茎、叶共同参与吸收运输和蒸腾。水和无机盐有不同作用，比较需控制其余条件。",'stalk','水分上行',1],
    ["junior-reflex-signal-path","区分反射弧的信号方向和效应器","从感受刺激到产生应答依次核对信息方向。按已有记录把未验证的范围缩到指令传递与效应执行。",'pathBio','反射弧',['感受器','传入神经','神经中枢','传出神经','效应器'],['接受刺激','传至中枢','整合信息','传向效应器','产生反应'],4],
    ["junior-pollination-path","从花粉起点与落点辨认传粉类型","传粉描述花粉转移到柱头，受精发生在后续环节。花粉来源与柱头所属花确定类型，结实另需发育记录。",'flower','花粉去向',3,0],
    ["junior-flower-to-fruit","从花的标记部位追踪果皮、种子与胚","子房发育成果实，子房壁构成果皮，胚珠发育成种子。果实、种子和胚是三个不同发育层次。",'blossom','子房与胚珠',0],
    ["junior-evaluate-seed-germination","用时序与对照解释种子萌发的条件","胚根先突破种皮，发育为幼根。一次改变一个待检因素，配合相同材料与重复可减少混淆。",'growth','萌发阶段',1],
    ["follow-vibration-to-sound-and-auditory-signal","从振源、介质到听觉信号追踪传播","发声体振动，声波经介质进入耳道、引起鼓膜等振动，内耳将机械刺激转为神经信号。",'pathBio','振动到听觉',['振源','空气','中耳','内耳','大脑'],['振动发声','传播声波','传递振动','产生神经信号','形成听觉'],1]
  ],{stalk,flower,canopy,blossom,micro,vent,pathBio,anatomy,foodNet,leafStudy,growth,magnify,divide});

  const habitats=(name,i,k)=>['比较'+name+'三个模拟样点。切换两项要求，逐项检查哪一处同时符合。图中适宜性只按给定条件判断，不推断动物一定出现。',[C('湿度',['不限','较湿','较干'],i),C('遮蔽物',['不限','需要'],k),C('附近食物',['不限','需要'])],([m,b,f])=>{
    const set=[[1,1,1],[2,0,1],[1,0,0]],ok=set.map(([v,u,w])=>(!m||v===m)&&u>=b&&w>=f);
    return [head(name)+repeat(3,j=>{
      const [v,u,w]=set[j],x=62+118*j;
      return rect(x-54,44,108,145,ok[j]?mint:fog,9)+rect(x-48,99,96,24,v===1?sea:sand,5)+(u?leafShape(x-22,97,73,1.15):sun(x+14,74,.66))+
        (w?repeat(3,r=>dot(x-15+15*r,108,6,clay)):'')+words(x,147,label(j)+' · '+(v===1?'湿':'干'),99)+words(x,173,ok[j]?'符合':'未满足',99);
    }),'同时符合条件 '+ok.filter(Boolean).length+' 处。叶片表示遮蔽，棕色点表示食物，蓝带表示较湿。'];
  }];
  const classify=(name,gateA,gateB,a,b,c)=>['把'+name+'的三个候选放在两级检索表上。先检查上层判断，必要时再看下层。未记录时保留多个候选。',[C(gateA,['未查','是','否'],2),C(gateB,['未查','是','否'])],([m,n])=>{
    const ok=[m!==2,m!==1&&n!==2,m!==1&&n!==1];
    return [head(name)+tag(178,55,gateA,213,mint)+line(132,70,70,135,m===1?teal:slate,2)+line(224,70,234,84,m===2?teal:slate,2)+tag(234,99,gateB,170,sky)+
      line(203,113,180,139,n===1?blue:slate,2)+line(265,113,295,139,n===2?blue:slate,2)+repeat(3,j=>tag(62+118*j,155,[a,b,c][j],111,ok[j]?ocean:fog,ok[j]?paper:slate)),
      '第一问为“是”时走左路，否则右路再分。尚余 '+[a,b,c].filter((_,j)=>ok[j]).join('、')+'。'+(m===1?'左路不需要第二问。':'右路中“是”在左。')];
  }];
  const countPlan=(name,one,two,limit,start)=>['阅读'+name+'的模拟图。每格表示一条记录，拖动分界并切换计数对象。只能比较同一时间窗口。',[R(one,0,limit,start,'项'),C('汇总',[one,two])],([n,k])=>[
    head(name+' · 合计 '+limit)+repeat(limit,j=>{
      const x=(j+.5)*330/limit+15,a=j<n;
      return rect(x-142/limit,62,284/limit,64,a?teal:orange,6)+words(x,103,Number(a!==!!k)?'✓':'·',25,paper);
    })+track(0,n,limit),
    one+' '+n+' 项，'+two+' '+(limit-n)+' 项。所选占 '+round(100*(k?limit-n:n)/limit,1)+'%。']];
  const folds=()=>['同一空间内放入平带或等宽折带。每个斜段按直角三角形核算，厚度忽略。折带长度可代表接触面积的相对变化。',[R('褶数',1,8,4,'个'),R('褶高',0,6,3,'格')],([n,h])=>{
    const v=2*n*Math.hypot(12/n,h);
    return [head('固定宽度 · 底长 24 格')+line(36,58,324,58,slate,5)+repeat(n,i=>path('M'+(36+288*i/n)+' 150l'+(144/n)+' '+(-h*12)+'l'+(144/n)+' '+(h*12),'none',teal,3))+track(0,n-1,7),
      '折带长约 '+round(v,2)+' 格，展开面积约为平带的 '+round(v/24,2)+' 倍。增加表面有助于吸收。'];
  }];
  const jaws=()=>['比较薄刃与宽面的理想接触。移动压合程度，观察接触区和模型材料的形态。示意形状功能，不模拟真实咬合力。',[C('形状',['薄刃','宽面']),R('压合',0,5,3,'格')],([k,v])=>[
    head('牙齿与食物 · 示意')+rect(54,140,252,12,slate,3)+(k?rect(113,38+10*v,134,42,ivory,8,clay,2):path('M155 '+(36+v*12)+'h50l-25 45Z',ivory,clay,2))+
      (v<3?rect(64,117,232,21,sand,5):k?repeat(13,i=>dot(65+19*i,132-i%2*4,8,orange)):rect(64,117,106,21,sand,4)+rect(190,117,106,21,sand,4))+track(1,v,5),
    '第 '+v+' 格。'+(v<3?'接触前后可比较形状。':k?'宽面有利于磨碎。':'薄边有利于切断。')+'仅从块数不能判断发生化学消化。']];
  const forestPath=q=>['从两个斑块之间选一条通路。改变中间屏障，再比较空间距离与连通性。忽略其他路线。',[C('屏障',['连续','留有通道','无屏障'],q),C('移动方式',['地面','能越过屏障'])],([k,f])=>{
    const ok=k||f;
    return [head('栖息地示意图')+oval(78,107,56,54,mint,forest)+oval(282,107,56,54,mint,forest)+repeat(2,i=>leafShape(78+204*i,128,0,1.2))+
      (k===2?'':line(180,40,180,k?86:154,clay,8)+line(180,123,180,164,clay,8))+
      (f?path('M108 104Q180 13 252 104','none',blue,3):vector(105,106,ok?152:65,0,ok?teal:rose)),
      '图示有 '+(ok?1:0)+' 条可用路径。'+(ok?'具备往来条件，仍需记录确认实际迁移。':'两个斑块很近，但现有路线受阻。')];
  }];
  const conceal=()=>['白色标记始终保持形状和大小。切换背景，比较同一位置的明暗差异，再移动标记测试。',[C('背景',['雪色','浅灰','深色']),R('位置',1,8,5,'列'),C('定位框',['隐藏','显示'])],([k,x,b])=>{
    const y=105+sin(x*50)*22,z=x*37+13;
    return [head('背景对照 · 白色目标')+rect(15,41,330,117,[snow,fog,slate][k],9)+repeat(80,j=>dot(26+j*47%304,54+j*63%88,3,[paper,snow,sea][k]))+dot(z,y,10,paper,b?rose:paper,b?2:0)+track(1,x-1,7),
      '第 '+x+' 列，'+['明暗接近','有一定反差','反差较强'][k]+'。要验证是否更易发现，应在相同规则下多次比较。'];
  }];
  const frog=q=>['比较两套生活史图。左右切换阶段，按形态识别对象。蛙的蝌蚪与蛹是不同概念，鸟没有蝌蚪或蛹阶段。',[C('对象',['蚕','蛙','鸡'],q),C('位置',['第一','第二','第三','第四'],1)],([k,n])=>{
    const stages=[['卵','幼虫','蛹','成蛾'],['受精卵','蝌蚪','幼蛙','成蛙'],['受精卵','胚胎发育','雏鸡','成鸡']][k];
    const draw=i=>i===0?oval(0,0,15,20,ivory,clay,2):k===0?
      i===1?repeat(6,r=>dot(-22+r*9,sin(60*r)*5,8,lime,forest)):i===2?oval(0,0,12,22,clay,earth,1)+repeat(4,r=>line(-10,-10+6*r,10,-10+6*r,earth)):oval(-14,0,12,18,ivory,clay)+oval(14,0,12,18,ivory,clay)+oval(0,0,4,16,clay)
      :k===1?i===1?path('M0 5Q14 10 22 -6','none',teal,5)+dot(-10,0,12,forest):place(0,0,path('M-21 -4L-26 17L-12 9H12L26 17L21 -4Z',leaf,forest)+oval(0,0,20,14,leaf,forest)+repeat(2,j=>dot(21*j-10,-11,4,ink)),i===2?.68:1):
      i===1?oval(0,0,16,21,ivory,clay)+dot(0,3,8,peach):place(0,0,oval(0,4,19,13,sand,clay)+dot(10,-10,11,gold,clay)+dot(13,-12,2,ink)+path('M20 -10L27 -6L20 -4Z',orange),i===2?.7:1);
    return [head('阶段档案 · '+['蚕','蛙','鸡'][k])+repeat(4,i=>tap(1,i,place(49+i*87,96,rect(-39,-43,78,93,i===n?mint:wash,8)+draw(i)+words(0,40,stages[i],71))))+words(180,178,n===3?'末图':stages[n]+' → '+stages[n+1]),
      '第 '+(n+1)+' 阶段为'+stages[n]+'。'+(k===0?'茧是丝质外壳，蛹为发育阶段。':k===1?'蝌蚪经过变态成为幼蛙。':'鸡的幼体与成体基本结构相近。')];
  }];
  const selectionTrend=()=>['简化可遗传性状模型。两类初始各占一半。假设每代平均繁殖贡献保持不变，不计迁移、随机波动与新变异。数值仅作示意。',[R('深色相对贡献',1,4,2,'份'),R('浅色相对贡献',1,4,1,'份'),R('观察世代',0,6,3,'代')],([a,b,k])=>{
    const p=j=>a**j/(a**j+b**j);
    return [head('世代间比例 · 深色和浅色')+repeat(7,j=>bar(53+j*40,44,22,1,1,sand,sand,94)+rect(53+j*40,138-94*p(j),22,94*p(j),j===k?ocean:slate,2)+words(64+j*40,156,j,25))+track(2,k,6,64,178,240),
      '第 '+k+' 代深色占约 '+round(100*p(k),1)+'%。变化来自两类留下后代数量的差异，不表示单个个体因环境直接变色。'];
  }];
  const dnaMap=()=>['查看染色体中的一段 DNA。移动带色片段，调节长度。颜色只标记教材中的简化基因位置，图不包含具体序列。',[R('起始位置',1,9,4,'格'),R('片段长度',2,6,4,'格')],([a,b])=>[
    head('染色体与遗传信息 · 示意')+path('M46 52Q65 99 45 142M76 52Q53 98 74 142','none',plum,12)+line(70,86,111,62,slate,1,'4 3')+line(73,106,111,137,slate,1,'4 3')+
      repeat(14,j=>rect(112+16*j,63,13,69,j>=a-1&&j<a+b-1?teal:fog,3)+dot(118+16*j,74,3,paper)+dot(118+16*j,121,3,paper))+track(0,a-1,8),
    '第 '+a+' 至 '+(a+b-1)+' 格为选中的 DNA 片段。染色体含 DNA 和蛋白质，基因是有遗传效应的 DNA 片段。']];
  const diary=(name,n)=>['按一周模拟记录逐日核对'+name+'。移动日期查看当日，再改变本周符合约定的天数。使用无个人信息的示例，不能据此作诊断。',[R('符合天数',0,7,n,'天'),R('查询日期',1,7,3,'日')],([m,d])=>[
    head(name)+repeat(7,j=>tap(1,j+1,rect(22+46*j,59,40,80,j<m?mint:peach,6,d===j+1?ocean:paper,2)+words(42+46*j,84,'一二三四五六日'[j],33)+words(42+46*j,121,j<m?'✓':'×',28)))+track(0,m,7),
    '第 '+d+' 天'+(d<=m?'符合约定。':'与约定不符。')+'一周符合 '+m+' 天，另有 '+(7-m)+' 天可回看原因。']];
  const photosynth=(q)=>['在叶片示意图上切换两项生命活动，核对气体流向。读数代表相同时间窗口内的相对单位，简化认为每单位碳固定量与对应气体交换量一一配对。',[R('光合固定',0,20,12,'份'),R('呼吸释放',0,15,5,'份'),C('记录',['二氧化碳','氧气'],q)],([p,r,k])=>{
    const a=k?r:p,b=k?p:r;
    return [head((k?'氧气':'二氧化碳')+'交换 · 叶片')+leafShape(180,155,0,2.5)+vector(39,77,a*5,0,blue,4)+vector(224,119,b*5,0,orange,4)+words(92,113,'进入 '+a,119)+words(277,88,'离开 '+b,110)+track(0,p,20),
      (k?'氧气':'二氧化碳')+'净流入 '+(a-b)+' 份。有机物净积累示意值 '+(p-r)+' 份，负值表示消耗超过形成。'];
  }];
  register([
    ["seed-germination-needs","通过发芽对照区分水分与其他条件","种子萌发受水、温度和空气等条件影响。要考查一个因素，需尽量让其他因素相同。",'compareProof','同批种子记录','水分','无水','有水','温度','萌发粒数',0,8,3],
    ["living-growth-multiple-evidence","用多条生命活动证据判断是否为生物","判断可观察一段时间内是否出现生长、需要水或养分等生命活动。单凭能移动或长得像植物，常不能判断。",'archive','生物线索','瞬时影像','位置改变','持续观察','生长记录','仅凭移动定生命'],
    ["living-versus-nonliving-evidence","依据生长和生命活动判断是否有生命","判断一个物体现在是否有生命，要看它自己会不会生长、需不需要水和空气、有没有生命活动。石头和黏土不会生长，也没有生命活动；落叶来自有生命的植物，但落下后不再生长，按本单元标准归为没有生命。只看颜色、形状或随风摆动不足以判断。",'branches','土壤观察',['生物','非生物'],[['小草',1],['石块',2],['蚯蚓',1]]],
    ["junior-single-cell-life-record","从摄食、运动与排出记录辨认单细胞生活","单细胞个体内的不同结构可以协同完成生命活动。判断对象要看是否构成能独立生活的个体。",'archive','草履虫录像','运动片段','位置变化','连续记录','摄食与排出','每种内部结构'],
    ["animal-movement-structure-fit","把动物的运动动作与可见结构相对应","游、飞、爬和走所用的结构不完全一样。观察本体时，应说明是哪一个结构如何作用在空气、水或地面上。",'folder','蜗牛身体',['腹足','触角','壳'],['贴面运动','感知环境','保护软体']],
    ["habitat-shelter-resource-map","从水分、遮蔽和食物解释动物可能选的地点","小环境在潮湿度、光照、食物和隐蔽性上可不同。解释动物出现的位置时要把可利用资源和所见行为联系起来。",'habitats','小动物栖息地',1,1],
    ["plant-wilt-recovery-evidence","用恢复记录区分暂时萎蔫和不可逆的状态判断","一些植物缺水时叶片会下垂，也可能在水分恢复后重新挺起。一次叶垂记录不足以确定成因或是否可以恢复。",'series','舒展程度示意',[8,4,2,5,8],'格',0,4],
    ["plant-watering-check-soil-moisture","按约定观察花盆土湿干后决定是否补水","在课堂种植任务中，先按教师约定检查相近位置的土壤湿润程度，再决定是否记录补水。刚下雨或盆土还湿时，固定日程未必适合。",'folder','花盆养护卡',['土还湿','土已干','未观察'],['暂不补水','请教师确认','不能作判断']],
    ["introduced-species-impact-evidence","用自然观察资料区分外来出现和已观察到的生态影响","某种生物出现在原来没有记录的地区，可能是此前漏看，也可能来自别处。判断它在新地区是否造成影响，需要查看来源、数量趋势及本地生物变化的资料。",'archive','池塘动物','首次影像','本次出现','连续监测','数量变化','一定有危害'],
    ["soil-as-home-with-observed-use","用根与动物活动的线索说明土壤能提供生存场所","根在土中伸展可以固定植株。有些小动物可在土中钻行、休息，或寻觅食物。判断土壤是不是某种生物的活动场所，要找它实际出现、钻入或扎根的证据。",'archive','花坛观察','根部照片','根伸入土','活动影像','蚯蚓钻入土','全部土壤生物'],
    ["shared-environment-link-need-to-resource","给人、植物与动物的活动找到共同环境中的条件","同一片绿地可以供人走路或乘凉，也有植物扎根的地方，并给动物留下遮蔽。保护一项条件时宜说明谁会用到它。只说这里有人来过，不能断定人是唯一使用者。",'folder','池边观察',['人','草','蜻蜓'],['步行','生长','停歇']],
    ["habitat-conditions-use-evidence-not-guess","依据观察判断改变的环境条件怎样影响生物","水、光、空气和适宜温度是多数绿色植物维持正常生长的重要条件；动物也需要空气、水、食物和适当温度。形态或行为可能帮助生物在当地生存，例如厚叶可储水，候鸟会随食物条件和季节变化迁移。用题给记录说明是哪项需求受影响，不把一个例子推广到所有物种。",'compareProof','生长环境','土壤水分','偏干','适湿','通风','萎蔫格',8,3,5],
    ["match-unusual-leaves-with-documented-growing-places","用观察记录和资料核对奇特叶的生长环境","王莲的叶像大盘，常浮在水面；葱的叶像管子，并不因此就一定长在水里。仙人球的叶变成了刺，生石花的叶像小石头；要了解某一种植物在野外的生长环境，应结合有地点的观察和有出处的资料。照片可以记录某处看到了什么；叶像什么、一次在哪里拍到，都不足以单独说明它通常长在哪里。",'table','叶片资料',['王莲','葱'],['外形','所在位置'],[['宽圆形','水面'],['管状','土上方']],0,0,'按同一样本横读。'],
    ["pot-planting-and-care-record","按顺序栽种植物并做持续养护记录","栽种前先想好花盆排水、土壤和小苗。用碎石或瓦片遮住渗水孔，既挡土又让多余的水渗出；再装土、扶正小苗、填土，最后浇透水。养护记录要能对回同一株植物：每次写日期、摆放地点、浇水量和生长情况；只写“浇水了”无法比较变化。",'review','养护记录',['核对盆底渗水孔','记录原始状态','补上连续日期']],
    ["snail-body-habitat-and-care","观察蜗牛并设计适合它的饲养环境","蜗牛多在潮湿、有遮蔽的泥土、树干、叶片下或岩石旁活动。身体有两对触角、眼、壳和腹足；轻触后触角缩回，说明它能感知刺激并反应。饲养要考虑合适湿度、遮蔽、食物和清洁，材料安全，观察后放回原环境并洗手。",'habitats','蜗牛观察',1,0],
    ["silkworm-rearing-conditions-and-hygiene","按蚕的生长阶段控制温度食物和卫生","养好蚕要提供适宜温度、通风和新鲜干净的桑叶。桑叶要来源卫生、冷藏保鲜，取出后回温并擦干水珠再喂。蚁蚕吃黄中带绿的嫩叶，每天喂 4 次；幼蚕吃较嫩叶，上下午各 1 次；大蚕可吃较老叶。还要每天打扫、及时清理死蚕，防止感染。",'review','蚕的值日档案',['标记生长阶段','记录食物情况','记录环境状况']],
    ["plant-morphology-environment-adaptation","用形态结构说明植物对水分和温度的适应","植物的形态与生长环境相适应。水生植物一般有发达的通气组织，如莲的叶柄和藕中的孔眼，便于在缺氧淤泥中输送气体；沙漠植物叶常退化成刺以减少蒸发，茎肥厚可储水，根系发达便于吸水；热带雨林植物叶宽大，利于在温暖湿润环境中进行光合作用。",'archive','水生植物','结构图','可见通气空间','生境图','水中环境','所有水生种类相同'],
    ["animal-environment-adaptation-and-season","从形态呼吸运动和季节行为解释动物适应环境","生活在不同环境中的动物，形态、呼吸和运动方式不同。企鹅有厚脂肪和紧密羽毛适应寒冷，骆驼耐旱，鱼类用鳃呼吸，鸟类用肺呼吸并有气囊。动物还会用迁徙、冬眠、换毛、储藏食物等行为适应季节变化；巢穴为动物提供栖息和育雏场所。",'archive','企鹅资料','结构图','羽毛覆盖','环境记录','环境温度','唯一适应机制'],
    ["plant-factory-technologies-and-seed-germination","把植物生长条件对应到植物工厂技术","植物生长需要阳光、水、空气、适宜温度和营养等条件。植物工厂用不同色光节能灯提供光照，用水肥一体化管道自动灌溉施肥，用营养液供给养分，用多层立体空间提高产量，用暖气管道控温，用风扇和通风管道换气，并通过传感器和信息系统远程监测控制。研究绿豆发芽要控制变量，每组只改变一个条件。",'folder','植物工厂',['光照','水分','温度'],['照明设备','供水装置','温控装置']],
    ["earthworm-and-animal-environmental-response","用蚯蚓实验说明动物对光湿和温度的反应","蚯蚓身体呈圆筒状、分成许多节，体表有刚毛并能分泌黏液，有利于在土壤中运动。蚯蚓以土壤中的有机物为食，适宜生活在阴暗、潮湿、富含有机物的土壤中。遮光实验中蚯蚓多留在暗处，干湿实验中多留在湿土中。狗通过喘气散热，草原动物随旱季迁移，骆驼耐旱，都是适应环境变化的表现。",'table','蚯蚓观察',['亮暗记录','干湿记录'],['亮或干','暗或湿'],[['2 条','8 条'],['1 条','9 条']],0,1,'两行分别对应独立比较。'],
    ["distinguish-animal-contact-from-detection-evidence","用接触和反应的不同证据解释动物怎样利用周围环境","观察鱼可以分别记录鳍和水怎样运动、口和鳃盖怎样开合。解释动物是否感到了某种变化，还要寻找环境线索先出现、随后动作改变的记录，并检查其他可能同时变化的线索。",'pathBio','回声感知',['发声','障碍物','回声','接收'],['发出声音','声波反射','返回声波','形成判断'],1],
    ["junior-habitat-adaptation-observations","分别记录环境条件与适应性特征","结构与动作共同支持一种功能解释，还需交代观察情境。观察机会和环境条件都会影响结果，应留下可比较的记录。",'archive','水禽资料','足部特写','脚趾之间有蹼','游泳录像','划水时蹼张开','全部水禽速度'],
    ["life-cycle-metamorphosis-stage","按连续观察证据识别有明显形态转换的生长阶段","有些昆虫的幼虫和成体外形、行为很不相同。以蝶为例，幼虫可变蛹并随后出现成蝶。要跟踪同一个体或可靠的连续记录。",'frog',0],
    ["silkworm-growth-molt-cocoon","从蜕皮吐丝结茧和蚕蛾辨认蚕的生长变化","蚕的身体分头、胸、腹，胸部有三对足，身体有许多环节。生长中会多次蜕皮，体长和外形发生变化。成熟后吐丝结茧，茧内有蛹，蛹后来变成蚕蛾。蚕蛾有翅、触角和足，不再像幼虫那样吃桑叶，主要交配产卵。观察这些变化要按日期连续记录。",'frog',0],
    ["junior-compare-animal-life-stages","用阶段证据比较蛙、昆虫和鸟的发育","家蚕的完全变态有蛹期，蛙的幼体为蝌蚪。产卵、受精地点和后续发育阶段是彼此可区分的特征。",'frog',1],
    ["plant-life-sequence-dated-record","用连续日期证据排列发芽生长开花结实的阶段","常见开花植物从种子萌发为幼苗，成熟后可开花并结实。次序应依同一植株的可复核记录；有些阶段没拍到，不应假装直接观察了。",'pathBio','豆苗日历',['萌发','展开叶片','开花','结果'],['幼根先伸出','叶片展开','出现花','豆荚长大'],2],
    ["separate-plant-height-and-development-in-a-dated-record","株高相同时用形态记录区分生长阶段","株高和有无花、果或枯萎迹象是不同的观察项目。比较日记中的两个日期时，保留当时看见的形态。",'table','生长日志',['六月十三日','八月十八日'],['株高','阶段'],[['22 cm','结果'],['22 cm','枯萎']],0,1,'同高不能代表同阶段。'],
    ["birds-mammals-identifying-traits","用羽毛、毛发和乳养等特征区分鸟类和哺乳动物","羽毛是现生鸟类的识别特征。哺乳动物有毛发，幼体可由乳汁养育。飞翔、游泳或是否常在水中并不能单独用于区分这两类。",'classify','体表特征','有羽毛','有毛发并乳养','鸟类','哺乳动物','另查特征'],
    ["common-animal-groups-and-chinese-examples","用关键特征辨认常见动物类群，并用资料举例","昆虫成体有三对足，典型鱼类用鳃呼吸，鸟有羽毛，哺乳动物幼体能从母体获得乳汁。保护资料还可告诉我们某项我国代表性珍稀动物的名称和需要保护的生境；同一类并不都属于珍稀动物。",'classify','动物记录','有羽毛','成体胸部三对足','鸟类','昆虫线索','其他线索'],
    ["insect-body-traits-and-classification","用头胸腹和三对足等特征辨认昆虫","昆虫身体分头、胸、腹三部分，头部有一对触角，胸部有三对足，一般有两对翅。判断时要按这组共同特征逐项对照，不能只看会爬或名字带“虫”。归纳法是通过观察许多个别动物，概括同类共同特征。昆虫有传粉、提供食物、入药等作用，也可能危害农作物或木制品。",'folder','昆虫模型',['头部','胸部','腹部'],['触角位置','三对足','腹部分节']],
    ["bird-and-mammal-traits","用羽毛毛发和繁殖方式区分鸟与哺乳动物","鸟身体呈纺锤形，覆盖羽毛，有头、颈、躯干、四肢和尾，前肢为翼，有角质喙，卵生，体温恒定。哺乳动物体表有毛，身体分五部分，一般胎生，用乳汁喂养后代，体温恒定。判断类群要看共同特征：蝙蝠有毛、胎生哺乳是哺乳动物，企鹅有羽毛是鸟，鲸胎生哺乳是哺乳动物。",'filter','动物候选',['鸡','猫','鸭'],'有羽毛',[0,2],'哺乳',[1],0],
    ["classify-animals-by-multiple-traits","按多组特征和脊柱给动物分类","给动物分类可依据身体结构、运动方式、繁殖方式、生活环境等多组特征，并做好记录。按体内有无脊柱，动物分为脊椎动物和无脊椎动物，再按身体特征、繁殖方式细分。只用“会飞”或“生活在水中”等单一特征会把不同类群混在一起；两栖动物幼体用鳃、成体用肺和皮肤呼吸，爬行动物体表有鳞或甲、用肺呼吸。",'classify','动物分组','有脊柱','有外骨骼和节肢','脊椎动物','节肢动物','其他无脊椎'],
    ["biodiversity-classification-and-naming","用调查卡和多项特征给生物分类并认识学名","地球上已知生物有 200 多万种。分类要先观察并记录生物的名称、发现地点和主要特征，再依据动物、植物等大类和多组特征逐级细分。李时珍在《本草纲目》中提出按纲目分类；林奈发明双命名法，用属名和种名给物种命名，减少分类和命名的混乱。",'review','生物调查卡',['记录多项特征','使用一致分类标准','另查规范学名']],
    ["plant-leaf-water-loss-record","用有叶与无叶对照追踪水分从叶向空气转移","叶片能把部分水分以水蒸气释放到周围。对比有无叶片时要避免盆土和容器本身的蒸发混入。透明套内的液滴还需要水蒸气在内壁凝结。",'compareProof','密封土面记录','叶片','无叶','有叶','光照','失水格',1,8,4],
    ["offspring-similarity-variation-record","用同类特征记录子代像亲代也有差异","同一亲代的子代会在若干特征上相似，但也可能存在差异。记录要比较同种特征或在相近生长阶段比较，不能只挑相同的一项。",'table','幼苗档案',['甲株','乙株'],['叶脉','缺刻'],[['网状','浅'],['网状','深']],1,1,'按同一特征比较。'],
    ["inherited-condition-examples-and-family-risk","根据遗传来源解释常见遗传病及家系风险","地中海贫血和某些血友病与特定基因变异有关；唐氏综合征通常与 21 号染色体多一份有关，多数情况不是父母按简单的单基因模式传下来的。对于隐性遗传疾病，无症状携带者也可以传递相关版本；近亲有共同祖先，同带某个隐性变异的机会可能较高。风险不是命运，课堂模型不用于判断真实人的状况。依法避免近亲婚配，有需要可经正规渠道获得自愿的遗传咨询及筛查。",'archive','遗传模型','家系示意','亲缘关系','遗传资料','特定性状信息','直接诊断个人'],
    ["junior-inheritance-and-environment","用共同环境和后代资料区分遗传与环境变化","排除环境差异、比较不同来源的后代才有助于识别遗传成分。相近环境中的后代表现，比单个极端样本更有助于判断可遗传差异。",'compareProof','同种植株','水分','适量','缺水','光照','株高格',16,10,7],
    ["junior-compare-cell-plans","用成形细胞核与细胞壁区分三种细胞模型","联合两项性状判断，可把三类模型区分开。非绿色植物组织也有植物细胞常见的细胞壁和液泡。",'classify','三类细胞','没有成形细胞核','有细胞壁','细菌模型','植物模型','动物模型'],
    ["inhaled-exhaled-gas-evidence","用石灰水和含量数据比较吸入呼出气体","二氧化碳能使澄清石灰水变浑浊；向石灰水呼气比注入空气更浑浊，说明呼出气体中二氧化碳较多。数据还显示呼出气体氧气减少、二氧化碳增加，但呼出气体仍有氧气，不是只有二氧化碳。",'pair','气体 CO₂ 示例',4,400,'万分之一','delta','吸入','呼出'],
    ["digestion-breakdown-model-limits","区分把食物分成小块与把复杂物质转成可吸收成分","咀嚼或搅拌可把食物分散为较小块。消化过程中还有某些复杂成分发生分解的过程，这不是单纯用力压碎就能完整模拟的。",'jaws'],
    ["teeth-shape-cut-versus-crush","用模型中牙齿形状和接触结果解释切断与磨碎的差别","前部某些牙齿形状较适于切断，后部较宽牙面适于压碎和磨细。模型可表现实物的一些功能与结构关系。",'jaws'],
    ["surface-fold-absorption-area-model","用展开面积模型解释小肠褶皱为何增加接触表面","小肠有多层次的褶皱与绒毛，能在有限空间提供较大接触面。用折纸可以示意面积，但纸模型不会进行养分吸收或运送。",'folds'],
    ["protect-digestive-and-respiratory-organs","用可核对的做法保护消化和呼吸器官","保护消化器官要饭前便后洗手、细嚼慢咽、按时进餐、不吃变质食物；保护呼吸器官要开窗通风、洒水降尘、空气质量差时戴口罩、不吸烟并远离二手烟。呼吸道传染病流行时还要勤洗手、不聚集，咳嗽用纸巾或肘袖遮挡，信息以公开核实通知为准。",'diary','日常进餐记录',5],
    ["junior-digestion-and-absorption","结合酶对照与器官路线解释消化吸收","物理性研碎与酶催化的化学性消化可以同时发生。对照证据说明分解作用，吸收描述产物进入体内的另一步。",'branches','食物变化',['机械处理','化学消化'],[['牙齿切碎',1],['酶作用分解',2],['臼齿研磨',1]]],
    ["junior-animal-body-plans","用骨骼和身体分节辨认动物类群","脊柱与外骨骼是不同结构，不能用栖息地替代。按呼吸和繁殖等特征判断亲缘类群，体形和地点可能相似。",'classify','标本线索','外骨骼与节肢','脊柱鳞片和鳃','节肢动物','鱼类线索','另查证据'],
    ["ecosystem-model-inputs-borders","界定小型生态模型中有哪些生物环境条件和外界输入","模型可以把植物、介质和水等组成部分放在一起观察。盒壁封住不代表没有外界交换，例如光和热仍能进入或离开。",'branches','透明盒边界',['内部生物','环境条件','外界输入'],[['植物',1],['湿土',2],['窗外光',3]]],
    ["population-community-and-ecosystem-boundaries","用区域、物种和相互作用区分种群、群落和生态系统","在给定时间和区域内，同一物种的所有个体组成一个种群；一次调查只见到的个体未必是全部。同一区域内不同物种的种群共同组成生物群落。观察群落还可研究其中的取食、竞争、协作等关系。池塘与林地各有其群落；画生态系统时，除生物群落还要纳入与之相互作用的水、光、土壤等非生物环境。",'branches','池塘边界',['种群','群落','生态系统'],[['同种全部田螺',1],['全部生物',2],['生物与环境',3]]],
    ["open-living-systems-at-several-levels","给不同层次的生命系统画边界和物质、能量的出入","细胞可以组成组织，组织可以组成器官，多个层次相互联系。细胞经细胞膜与周围交换物质，个体能取得食物或光能并向外释放热与其他物质，局域生态系统也可接收光或上游来水并经径流向外输送物质。判断开放需先写明讨论的边界，分别追踪物质和能量。由部分组成整体并有层次也见于非生命系统；层次本身不能作为有生命的判据。",'energyRoute','叶片输入',['光能','化学能'],0],
    ["soil-patch-observation-record","分栏记录绿地中的动植物和其他物体","在绿地观察要记清日期、地点，把植物、动物和其他物体分栏计数并画下所见。同一天气、同一时段、同一范围的记录才便于比较；一次所见不能代表其他时间。遇到不认识的生物先画下或拍照、记位置，再查资料请教；不随意抓取，观察后洗手。",'branches','绿地清单',['植物','动物','非生物'],[['草',1],['蚂蚁',2],['石块',3]]],
    ["junior-ecosystem-boundary-and-roles","划定生态系统范围并核对组成和功能角色","生态系统包括生物群落及其赖以生活的非生物环境。系统边界决定收支，分解者参与有机物的分解。",'branches','果园角色',['生产者','消费者','非生物环境'],[['果树',1],['食叶昆虫',2],['日光',3]]],
    ["animal-food-trace-direct-evidence","区别动物出现在食物附近与实际观察到它取食","动物在食物旁并不一定正吃。连续看到取食过程能提供比同地出现更直接的证据。某一次看见也不表示它只吃这一种东西。",'archive','鸟与莓果','照片','在果实旁','连续影像','啄食并吞下','唯一食物'],
    ["junior-ecosystem-energy-disturbance","从食物网和历年记录解释恢复程度","能量沿食物链转移且不断散失，物质可经多种途径重新利用。恢复评价要对照干扰前资料并查看不同成分。",'foodNet',2],
    ["observe-animals-without-disturbance","选择对动物干扰小的观察方式记录自然行为","观察动物时可保持距离并减少声响。一旦追赶或移走栖息物，动物表现可能变成对干扰的反应，影响对平常行为的判断。",'required','自然观察',['保持距离','避免打扰','能记录特征'],[1,1,2]],
    ["leaf-light-product-comparison","从受光与遮光区域的对照记录判断光对绿叶形成淀粉的作用","绿叶可利用光能把水和二氧化碳等原料转成有机物。用排除原有干扰的同叶受光、遮光区域记录比较淀粉表现，可以检验光的作用。",'compareProof','叶片颜色记录','光照','遮光','受光','叶片来源','显色格',0,8,5],
    ["photosynthetic-leaf-gas-from-evidence","用给定水生植物观察资料判断受光时产生的气体线索","绿叶在有光时进行光合作用，可释放氧气。课上资料可能显示水生植物附近出现气泡；仅看气泡外观不能辨认气体，需看另有说明的检验记录。",'archive','水生植物','观察图','有气泡','独立鉴别','气体身份','由气泡确定物质'],
    ["photosynthesis-requirements-and-products","用实验证据说明光合作用的原料和产物","绿色植物叶片中的叶绿体在光照下，利用植物吸收的水分和二氧化碳制造自身需要的养分，并释放氧气，这个过程叫光合作用。赫尔蒙特柳树实验说明植物生长不完全依赖土壤；普里斯特利和英格豪斯实验说明植物在光下能产生支持燃烧的气体；碘液变蓝说明叶片产生了淀粉。水晶兰、菟丝子等不能进行光合作用，靠腐生或寄生获取养分。",'photosynth',1],
    ["junior-photosynthesis-matter-and-light","分别标注光合作用中的物质和能量","物质来源与能量来源回答不同问题。光是能量输入，叶位与原有淀粉等需作为比较条件。",'photosynth',0],
    ["junior-plant-respiration-dark","从黑暗中的种子记录辨认植物呼吸","呼吸可在黑暗中进行，消耗有机物并释放能量。应区分依赖光能的过程与昼夜均可发生的呼吸作用。",'pair','暗处氧记录',19,16,'份','delta','初始','末次'],
    ["junior-crop-carbon-balance","用形成与消耗的差额比较种植方案","净积累分别是7和5单位。农业结论需要把局部光合、消耗与整块地的收获尺度对应。",'photosynth',0],
    ["trace-carbon-and-oxygen-in-a-school-ecosystem-diagram","沿碳和氧的去向补全生态图","沿每根箭头写出元素进入或离开的物质，并标出对应的自然过程。",'photosynth',1],
    ["trace-chemical-energy-through-fuels-and-food","以热值及生命活动追踪化学能去向","热值按燃料质量计。植物通过光合作用把部分光能储存在有机物中，呼吸作用释放其中能量供生命活动。",'unit','燃料放热','质量',.2,'kg','热值',30,'MJ/kg','*','MJ',0,1,.01],
    ["varied-meal-food-groups-case","用食品来源类别说明搭配多样性并识别只看菜名的限制","从谷物、蔬菜、水果、蛋肉豆等不同来源选择，可用来分析食物多样性。菜名不同不一定原料类别不同，分组也不能推断个人需要的具体用量。",'branches','食品来源',['谷物','蔬果','豆类'],[['面条与米饭',1],['青菜水果',2],['豆腐',3]]],
    ["food-nutrients-and-balanced-meals","说明食物营养多样并设计均衡搭配","食物含蛋白质、糖类、脂肪、水、无机盐和维生素等多种营养成分。不同食物成分不同，没有一种食物含有人体需要的全部营养，长期只吃一种会缺少某些成分。搭配时要包含谷薯、蔬菜水果、肉蛋奶等类别，并按需要选择分量。",'folder','营养类别',['米饭','豆制品','食用油'],['淀粉较多','蛋白质来源','脂肪来源']],
    ["junior-food-energy-path","追踪光、食物及呼吸之间的能量传递","光能储存在有机物中，再经食物传递。物质原子与能量要分别追踪，去向不同。",'energyRoute','食物能量',['光能','化学能','机械能'],0],
    ["junior-food-groups-and-nutrients","用多日食谱判断均衡并配对营养素用途","食物所含营养素的种类和比例不同，需多样搭配。均衡膳食涉及长期的种类和实际份量。",'table','多日食谱',['周一','周二'],['谷物','蔬菜'],[['米饭','青菜'],['面条','胡萝卜']],0,0,'只看一餐不能判长期均衡。'],
    ["paired-food-sensory-clue-combine","从课堂记录分辨嗅觉线索和味觉线索","能闻到的气味可帮助区分食物。给定资料中若遮住外观、保留味觉而改变是否能闻到，可比较辨认表现。题目仅分析已给记录。",'branches','感觉线索',['嗅觉','味觉'],[['奶香',1],['甜',2],['酸味口感',2]]],
    ["animal-senses-match-stimulus","用动物行为的前后线索判断它感知到了什么","眼可感知光，耳可接收声音，有些动物还会用鼻或触角取得气味、接触等信息。转头、停步等动作本身不能单独指出用的是哪个感官。",'pathBio','猫头鹰反应',['沙沙声','耳','信息处理','转头'],['声音刺激','感受声音','判断方向','产生动作'],1],
    ["protect-sense-organ-from-observed-risk","按感觉器官和具体情境选择保护办法","眼看形状与颜色，耳听声音，鼻辨气味，舌能感知味道，皮肤可感到冷热、触碰等。遇到刺眼光线、大声响或未知物时，保护动作要对准相应风险。只根据已知现象或老师提供的描述判断，无需接触或尝试未知物。",'noise','喇叭到耳朵',3],
    ["match-sensory-organs-to-stimuli-and-signals","把感觉器官的感受部位与刺激、信号对应起来","视网膜有感光细胞，耳蜗内有感受振动的结构，鼻腔的嗅上皮能感受某些气味分子，舌上许多味蕾参与感受味道。皮肤中的感受结构能提供触压、温度等信息。感受结构受到适宜刺激后由神经传递信息，脑再处理这些信号。吃东西时的整体风味可同时依赖味觉、嗅觉等线索。",'folder','感觉部位',['气味','味道','触压和温度'],['鼻','舌等','皮肤']],
    ["ant-body-model-and-senses","观察蚂蚁身体并制作模型说明感知","观察蚂蚁要安静、不抓不按，才能看到自然行为。蚂蚁头上有两根触角，用来感知环境和交流，还有眼和六条足。模型要反映真实蚂蚁的主要结构，触角、足的数量和位置不能随意增减。放不同食物或气味物可观察蚂蚁靠近或避开，但要重复并如实记录。",'review','蚂蚁记录',['保持低干扰观察','记录身体分区','核对触角位置']],
    ["animal-sense-organs-and-human-help","把动物感觉器官与感知本领配对","不同动物有各自擅长的感觉器官和本领：鹰的视觉敏锐，马的听觉灵敏，狗的嗅觉发达，蝙蝠能在黑暗中靠听觉感知物体位置。配对时要让动物、器官和本领一一对应，并注明资料来源；动物帮助人类的事例要区分感知本领和其他本领，不能拟人化。",'folder','动物感知',['视觉','听觉','嗅觉'],['眼','耳','鼻']],
    ["leaf-bud-seed-spread-plant-part","用新芽发生位置分辨种子发芽和旧植株部位长出新株","新植株可从种子开始，也可从亲代的某些组织发展。按时间回查开始处，比如看新梢是从种子出来，还是连着原有茎的一处芽。",'classify','新芽起点','由种子萌发','从原茎长出','种子来源','茎来源','另查部位'],
    ["plant-life-cycle-and-organ-groups","区分营养繁殖器官并概括植物生命周期","植物的根、茎、叶执行吸收、运输、转化和合成等营养过程，是营养器官；花、果实、种子在生殖过程中起关键作用，是繁殖器官。凤仙花由种子萌发成幼苗，到开花、结果，最后衰老死亡，这是生命周期。菜豆约一百多天完成一次开花结果后死亡，苹果可存活几十年、多次开花结果。",'pathBio','植物生命周期',['种子','幼苗','开花','结实'],['经历萌发','逐渐生长','花朵开放','出现果实和种子'],1],
    ["seed-and-vegetative-propagation","比较种子繁殖和根茎叶营养繁殖","植物可用种子繁殖，也可用根、茎、叶等营养器官繁殖，后者叫营养繁殖。扦插月季用茎，种马铃薯用块茎芽眼，甘薯可用根，落地生根可用叶。种子繁殖后代有变化、利于传播；营养繁殖较快、能保持亲本性状，各有优点和限制。",'branches','繁殖来源',['种子','营养器官'],[['豌豆种子',1],['根与茎',2],['叶',2]]],
    ["junior-plant-reproduction-source","根据幼株来源区分营养繁殖和种子繁殖","是否经历配子结合、胚从何处形成，可区分繁殖方式。相似外观不能决定繁殖方式，需追查发育起点。",'branches','新株来源',['种子繁殖','营养繁殖'],[['豌豆种子',1],['马铃薯块茎',2],['叶上长新芽',2]]],
    ["junior-microbe-life-image","由公开形态图辨别二分裂、出芽和孢子","识别分裂与出芽，要看新个体是近等分还是由局部芽体形成。生活应用与繁殖形态来自不同资料，两类证据要分别匹配。",'folder','公开形态图',['大小相近两体','母体出现小芽','产生孢子'],['二分裂','出芽','孢子繁殖']],
    ["animal-background-matching-paper-model","用背景不同的模型识别相似外观如何影响被发现","一个动物的外观若与背景颜色或纹理相近，观察者可能更难发现它。纸片寻找任务只用来模拟发现难易，不代表动物只有这一种避免被发现的方式。",'conceal'],
    ["wildlife-protection-habitat-corridor","用简图判断保护小动物还需要维持哪些栖息地联系","保护野生动物时，除了保留它们常活动的地方，还可关注这些地方能否相互到达。两片绿地中间如果有无法通过的阻隔，图上看起来很近也可能互不相通。",'forestPath',0],
    ["junior-biosphere-connections","用生物迁移及物质流动串联不同生态系统","生物圈中局部生态系统通过生物与物质交流联系。沿物质流向、时间与系统边界核对跨区域影响。",'forestPath',2],
    ["daily-habits-traceable-record","按可核对的作息记录比较健康习惯的持续情况","睡眠、运动与饮食等习惯需要在日常生活中持续观察。记录应有日期和实际行为。连续记录可以评估某个目标是否执行，不能用一天数据给个人健康下结论。",'diary','按约定时间休息',4],
    ["growth-bmi-and-healthy-habits","从生长曲线体重指数和作息记录评价健康习惯","身高随年龄增长，婴儿期和青春期是生长迅速的两个阶段。体重指数=体重÷（身高×身高），可对照同年龄同性别标准作初步判断，但不能替代医学诊断。合理膳食、加强锻炼、充足睡眠、正确姿势和用眼卫生有利于健康。长期近距离、弱光或乘车看书等不良用眼习惯，可能使晶状体调节能力下降，形成近视。",'diary','睡前作息示例',3],
    ["junior-health-three-aspects","根据生活记录区分身体、心理和社会适应","健康有多个维度，应综合看变化并在需要时寻求帮助。多方面且持续的记录有助于发现可调整的习惯。",'branches','健康信息',['身体','心理','社会适应'],[['体能表现',1],['焦虑感受',2],['同伴交往',3]]],
    ["adolescent-varied-changes-and-care","识别青春期常见变化，选择合适照料与求助","青春期常出现身高增长、皮肤和体态变化，不同人先后和速度可不同。规律作息、合适的活动和日常卫生都有帮助。不适、担心或需要了解时，可向可信任的成人或医务人员咨询，不用别人的时间表衡量自己。",'series','虚拟年身高增长量',[5,6,9,7,5],'cm',0,2],
    ["recognize-human-development-across-life-stages","沿出生后的生活阶段比较生理变化","出生后，人通常经历婴幼儿期、儿童期、青春期、成年期和老年期。婴幼儿在营养照料、运动等方面快速变化；儿童期继续生长，青春期常有身高增长加快和生殖系统发育。成人多项生理功能已成熟；随着年龄增长，部分感觉和运动功能可能改变。阶段可用特点来描述，但没有每项变化对所有人同时发生的固定日期。",'pathBio','出生后的阶段',['幼年','青春期','成年','老年'],['逐步学习坐和走','发育加快','多项功能成熟','部分功能随年龄变化'],1],
    ["junior-adolescent-health-privacy","区分青春期正常差异并尊重个人健康信息","发育节律存在差异，应保护隐私并提供求助渠道。理解自身变化、尊重他人边界及寻求帮助都是健康交往的一部分。",'required','匿名展示审查',['不含个人信息','不排名','说明个体差异'],[1,1,2]],
    ["rare-animals-and-protection","用资料说明珍稀动物受威胁原因和保护措施","我国有金丝猴、朱鹮、华南虎、扬子鳄、中华鲟等珍稀动物。珍稀动物稀少常与栖息地缩小、环境污染、过度捕猎和繁殖困难等多种因素有关。建立自然保护区、救助病残个体、修建通道、禁止盗猎和宣传法律都是保护措施；保护珍稀动物有助于维持生态平衡和生物多样性。",'archive','保护资料','物种档案','大熊猫生境','监测记录','数量趋势','唯一威胁因素'],
    ["ecosystem-balance-and-biodiversity-protection","用生态系统调节和生物多样性解释保护行动","在一定空间内，生物与生物、生物与非生物相互影响、相互制约，构成生态系统。草原狼控制鼠兔羊数量，是生态系统的天然调节器。生态系统有一定自动调节能力，成分越复杂调节能力越强，但超过限度就会遭到破坏。生物多样性包括物种、遗传和生态系统三个层次，建立救助站、基因库、自然保护区、国家公园和法律法规都是保护措施。",'foodNet',0],
    ["junior-biodiversity-monitor","用种群与生境连续记录评价保护效果","相同观察条件可减少观察机会对物种数的干扰。调查力度改变可增加发现数，应比较可比指标及生境状态。",'series','湿地同月鸟种数',[6,7,9,10,12],'种',1,4],
    ["junior-branching-plant-key","用互斥成对的特征编查植物检索表","每个分支要能在剩余候选中作出可重复的区分。一对分支应互斥，从相同特征的两种状态起步才能重复检索。",'classify','标本检索','有种子','发达输导组织','甲','乙','丙'],
    ["junior-read-microbe-figures","从结构卡和生活资料辨别常见微生物","先识别是否具有细胞结构，再看有无成形细胞核。生活用途可以相近，分类证据来自生物本身的结构。",'classify','微观结构','无细胞结构','有成形细胞核','病毒线索','真核生物','原核线索'],
    ["junior-plant-groups-from-structures","根据繁殖结构和器官区分四类植物","真根及输导结构配合孢子囊，是识别蕨类的线索。生境并非分类的充分条件，果实和器官分化提供不同证据。",'classify','植物标本','有种子','有真根及孢子囊','种子植物','蕨类线索','另查特征'],
    ["junior-organ-system-scale","根据功能区分器官、系统与个体","多种组织形成有特定功能的器官，多个器官可组成系统。组成与功能界定模型的层次和边界。",'ordering','由小到大',['组织','器官','系统','个体'],[[0,1],[1,2],[2,3]],1],
    ["junior-cell-differentiation","从结构与功能的持续差异识别细胞分化","分化产生结构与功能有稳定差异的细胞类型。细胞数上升支持分裂，形成不同功能组织还需要形态和功能证据。",'folder','细胞分化',['肌细胞','神经细胞','持续功能差异'],['收缩','传递信号','分化证据']],
    ["junior-virus-as-noncellular-model","区分病毒的宿主依赖性与细胞分裂","病毒没有细胞结构，其宿主依赖性可与细胞分裂作概念比较。“检出”是某时的一条观察，不能直接给出变化过程。",'table','结构资料',['细菌','病毒'],['细胞结构','遗传物质'],[['有','有'],['无','有']],1,0,'只比较模型，不能把病毒标成细胞。'],
    ["junior-immune-memory","区分物理屏障、免疫记忆和现成抗体","是否有特异识别和记忆是区别的重要证据。获得现成抗体与自身建立特异性免疫应答的过程不同。",'branches','免疫概念',['屏障','免疫记忆','被动获得'],[['完整皮肤',1],['特异性记忆',2],['现成抗体',3]]],
    ["junior-chronic-risk-record","分清慢病风险、预防和个体诊断","生活方式会影响风险，个体健康结论还需专业评估。人群关联、影响因素与个人诊断是不同层面的判断。",'archive','风险证据','人群资料','风险关联','预防资料','预防意义','个人诊断'],
    ["junior-reproductive-organ-map","从产生、运输和发育功能读生殖系统图","先按产生配子和提供着床部位这两种功能定位。生殖细胞由相应生殖腺产生，沿不同结构转运。",'folder','生殖系统图',['卵巢','输卵管','子宫'],['产生卵细胞','输送卵细胞','着床和发育']],
    ["junior-early-nutrition-timeline","沿受精、胎盘交换和出生建立发育时序","胎盘提供交换界面，母胎血液通常保持各自的循环。出生前后营养与气体交换的路径不同，按阶段安排箭头。",'pathBio','发育时序',['受精','着床','子宫内发育','出生'],['形成受精卵','胚胎附着子宫内膜','通过胎盘进行物质交换','离开母体'],2],
    ["junior-chromosome-dna-gene","解释染色体、DNA和基因的关系","基因通常位于染色体的DNA上，不能把三个层次倒置。结构图回答遗传信息位置，性状比较还需考虑环境。",'dnaMap'],
    ["junior-selection-across-generations","以世代间繁殖贡献解释种群性状比例","自然选择作用于已有差异，并通过繁殖贡献改变世代比例。应在特定环境内比较世代间的存活与繁殖差异。",'selectionTrend']
  ],{compareProof,archive,branches,folder,habitats,series,table,review,pathBio,frog,classify,filter,pair,jaws,folds,diary,energyRoute,foodNet,required,photosynth,unit,noise,conceal,forestPath,ordering,dnaMap,selectionTrend});

  const extraScience={
    bath:()=>['倾斜透明杯，再切换参照物。模型将杯内的一半空间装水，液面静止且无溢出。角度从水平线量起。',[R('杯的倾角',-35,35,22,'°'),C('参照',['墙面水平线','杯底方向'])],([a,k])=>{
      const t=42/Math.max(.1,cos(a));
      return [head('倾斜容器 · 静止液面')+place(180,104,path('M-42 -55V55H42V-55','none',slate,3)+path('M-42 '+(42*sin(a)/cos(a))+'L42 '+(-42*sin(a)/cos(a))+'V53H-42Z',sea),1,a)+
        line(180-t,104,180+t,104,blue,3)+place(180,104,line(-98,0,98,0,rose,2,'5 4'),1,k?a:0)+track(0,a+35,70),
        '杯底倾角 '+a+'°，液面相对所选参照方向偏 '+(k?-a:0)+'°。静止液面始终保持水平。'];
    }],
    mirror:()=>['调整物点与镜面的垂直距离，放置像点。虚线是物像连线，像在镜后同一高度、等距处。',[R('物距',1,30,15,'cm'),R('候选像距',1,30,10,'cm')],([u,v])=>[
      head('平面镜 · 镜面在中线')+line(180,39,180,160,slate,5)+line(180-4*u,84,180+4*v,84,rose,2,'4 4')+vector(180-u*4,130,0,-46,teal,4)+vector(180+v*4,130,0,-46,plum,4)+dot(180+u*4,84,8,'none',teal,2)+track(1,v-1,29),
      '物距 '+u+' cm，候选像距 '+v+' cm，'+(u===v?'符合对称关系。':'需向'+(u>v?'右':'左')+'移 '+abs(u-v)+' cm。')]],
    control:()=>['水位低于 10 cm 提示补水，10 至 14 cm 正常，高于 14 cm 提醒。移动两次读数检验在临界点是否改变状态。',[R('首轮',0,20,9,'cm'),R('复测',0,20,10,'cm')],v=>{
      const label=n=>n<10?'补水':n>14?'提醒':'正常';
      return [head('读数 → 判断 → 复测')+repeat(2,j=>{
        const x=95+170*j;
        return cup(x,143,90,2+4*v[j],v[j]>=10&&v[j]<=14?sea:peach)+line(x-54,101,x+54,101,teal,2,'4 3')+line(x-54,85,x+54,85,teal,2,'4 3')+words(x,62,label(v[j]),99);
      })+track(1,v[1],20),'首轮 '+label(v[0])+'，复测 '+label(v[1])+'。变化 '+(v[1]-v[0])+' cm。'];
    }],
    convection:()=>['简化环流模型，左侧底部温度较高。拖动时间观察示踪点的完整路径，再切换为均匀温度。只用于解释已有影像。',[R('观测时刻',0,16,4,'格'),C('条件',['左热右冷','温度均匀'])],([t,k])=>{
      const A=t*22.5;
      return [head('液体中的示踪点')+rect(57,49,246,108,wash,8)+rect(61,145,98,9,k?slate:rose,3)+rect(203,53,96,9,k?slate:blue,3)+oval(180,102,92,39,'none',sea,2)+
        (!k?vector(88,123,0,-43,rose)+vector(272,82,0,41,blue):'')+pin(180-92*cos(A*(k?0:1)),102-39*sin(A*(k?0:1)))+track(0,t,16),
        '时刻 '+t+' 格，'+(k?'不再显示温差驱动的定向环流。':'热侧上升，冷侧下降。一个示意循环为 16 格。')];
    }],
    periscope:()=>['移动遮挡板或分别移开镜片，观察到达眼睛的反射路径。简图中上下平面镜互相平行。',[C('上镜',['移开','保留'],1),C('下镜',['移开','保留'],1),C('入口',['畅通','遮挡'])],([a,b,k])=>[
      head('潜望镜 · 两次转向')+rect(108,40,115,125,wash,9,slate,1)+dot(30,65,11,gold)+vector(43,65,k?25:121,0,orange)+
       (k?rect(74,44,12,44,clay,3):'')+(a?line(140,41,188,89,ink,5):'')+(b?line(140,113,188,161,ink,5):'')+
       (!k&&a?vector(164,68,0,68,orange):!k?vector(166,65,118,0,slate):'')+(!k&&a&&b?vector(166,137,120,0,orange):'')+oval(308,137,16,10,paper,ink)+dot(302,137,6,ink),
      '有效反射 '+(k?0:a+a*b)+' 次。'+(a&&b&&!k?'光到达观察点。':'路径未完整接通。')]],
    reflect:()=>['入射光沿水平向右。转动镜面，追踪反射光到竖直屏的位置。检查光斑能否落在目标圈。',[R('镜面倾角',52,82,65,'°'),R('目标高度',0,110,72,'格')],([a,h])=>{
      const y=146-95*sin(2*a)/(-cos(2*a));
      const x=221,len=Math.max(1,Math.min(95/(-cos(2*a)),111/sin(2*a)));
      return [head('镜面转动 · 反射光路')+line(126,36,126,153,slate,2)+dot(126,146-h,7,paper,teal,3)+
        vector(28,146,192,0,ochre)+place(x,146,line(-20,0,28,0,blue,4),1,-a)+vector(x,146,len*cos(2*a),-len*sin(2*a),rose,3)+track(0,a-52,30),
        '反射光相对左向水平线抬高 '+(180-2*a)+'°。'+(y<35?'超过屏幕范围。':abs(y-146+h)<=7?'光斑进入目标圈。':'与目标高度差约 '+round(abs(y-146+h),1)+' 格。')];
    }],
    pathLength:()=>['沿一段圆弧铺柔性量带，然后拉直量带，在同样的尺标下读长度。改变弧段角度，比较弧长和端点直线距离。',[R('圆心角',30,180,120,'°',5),C('读法',['沿弧','拉直'])],([a,k])=>{
      const m=5*rad(a),d=10*sin(a/2);
      return [head('半径 5 cm')+path('M45 115A65 65 0 0 1 '+(110-65*cos(a))+' '+(115-65*sin(a)),'none',k?fog:teal,4)+line(45,115,110-65*cos(a),115-65*sin(a),rose,2,'4 4')+
        line(45,144,45+m*13,144,k?teal:fog,5)+repeat(17,i=>line(45+i*13,139,45+i*13,150,slate,1))+track(0,a-30,150),
        '沿弧约 '+round(m,2)+' cm，端点直线距离约 '+round(d,2)+' cm。'+(k?'拉直后总长度保持。':'沿弧贴合，不可直接跨过弯处。')];
    }],
    force:()=>['在运动模型中调节人和小车的相对位置与力的方向。箭头从车上受力位置出发。只表示水平方向。',[C('人站在',['左侧','右侧']),C('车受力',['向右','向左']),R('力的大小',1,12,6,'N')],([a,b,f])=>[
      head('车的受力方向')+deck(143)+car(180,139,1.2)+dot(a?303:57,76,12,clay)+line(a?303:57,89,a?303:57,139,ocean,8)+line(a?303:57,94,a?221:139,115,teal,3)+vector(a?220:140,113,(b?-1:1)*f*6,0,rose,4)+track(2,f-1,11),
      '车受水平力 '+f+' N，'+(a===b?'背离施力者，表现为推。':'朝向施力者，表现为拉。')]],
    hydrostatic:()=>['取 g ≈ 10 N/kg。改变液体密度、测头竖直深度与薄膜方向，计算液体产生的压强，不含大气压。',[R('深度',0,30,12,'cm'),R('密度',800,1300,1000,'kg/m³',50),C('薄膜朝向',['左','上','右'])],([d,r,k])=>[
      head('同深度 · 各方向')+rect(48,55,261,101,sky,4)+line(48,55,309,55,blue,3)+line(85,55,85,55+3*d,slate,2)+place(174,55+3*d,rect(-9,-8,18,16,slate,3)+line(-10,-9,-10,9,rose,4)+vector(-19-r*d/1000,0,r*d/1000,0,teal,2),1,k*90)+track(0,d,30),
      '压强 '+round(r*d/10)+' Pa，薄膜朝'+['左','上','右'][k]+'。同种液体同一深度时压强不随朝向改变。']],
    loadBoat:()=>['两船船体质量相同。调节容许的最大排水体积与载荷，比较静水中是否超出载重上限。1 mL 清水按 1 g 估算。',[R('最大排水体积',30,120,80,'mL'),R('载荷',0,120,45,'g')],([V,m])=>{
      const delta=V-20-m,d=clamp((20+m)/V,0,1);
      return [head('船体 20 g · 静水示意')+rect(20,98,320,65,sky,8)+place(180,49+d*49,path('M-96 0H96L66 49H-66Z',delta<0?peach:mint,slate,3)+rect(-m/2,-16,m,15,ochre,3))+line(21,98,339,98,blue,2,'5 4')+track(0,V-30,90),
        '相同船体质量下，最大载荷 '+(V-20)+' g。'+(delta<0?'超出 '+(-delta)+' g，当前模型无法保持漂浮。':'余量 '+delta+' g。')];
    }],
    buoy:()=>['物体在空气中测力计读数为 3.2 N。改变水中读数，另查排出水的重量，核对两条独立记录。',[R('水中读数',0,3.2,2,'N',.1),R('排水重量',0,3.2,1,'N',.1)],([s,v])=>[
      head('示数差与排水重')+bar(40,63,195,3.2-s,3.2,teal,fog,21)+bar(40,114,195,v,3.2,orange,fog,21)+words(287,80,(3.2-s).toFixed(1)+' N',82)+words(287,131,v.toFixed(1)+' N',82)+track(0,s,3.2),
      '示数差 '+round(3.2-s)+' N，排出水重 '+v+' N。偏差 '+round(abs(3.2-s-v))+' N。']],
    woodMagnet:()=>['选择磁铁外形，转动观察方向，核对实物轮廓。颜色仅用于区分磁铁与背景，未标磁极。',[C('轮廓',['条形','蹄形','环形']),R('转角',-45,45,10,'°',5)],([k,a])=>[
      head('磁铁外形')+place(180,98,[rect(-70,-13,140,26,rose,3),path('M-32 -38V7A32 32 0 0 0 32 7V-38','none',rose,19),dot(0,0,41,'none',rose,23)][k],1,a)+track(1,a+45,90),
      '转动 '+a+'°。'+['长直条。','有一端开口，像 U 字。','封闭圆环，中间有孔。'][k]]],
    sitting:()=>['以银幕为前方，排号从前到后，座号从左到右。分别改变票面排号和座号，核对选中的位置。',[R('排号',1,5,2,'排'),R('座号',1,8,4,'座')],([n,m])=>[
      head('银幕 · 前方')+repeat(40,j=>{
        const i=Math.floor(j/8)+1,k=j%8+1,x=33+(k-1)*42,y=54+(i-1)*25;
        return tap(i===n?1:0,i===n?k:i,rect(x-16,y-10,32,20,i===n&&k===m?ocean:i===n||k===m?mint:fog,5)+words(x,y+5,k,25,i===n&&k===m?paper:ink));
      })+track(1,m-1,7,33,181,294),'第 '+n+' 排第 '+m+' 座。前面有 '+(n-1)+' 排，左边有 '+(m-1)+' 座。']],
    timeCount:()=>['一呼一吸算一次。切换计数规则，比较单个动作数、完整周期数和折合每分钟次数。模拟记录不代表个体健康结论。',[R('完整周期',1,15,8,'次'),R('时长',10,60,30,'秒',5),C('计数',['完整周期','单个动作'])],([m,t,k])=>[
      head('呼吸节律 · 示意波形')+line(30,96,330,96,slate,1)+wave(30,96,300,32,m,0,0,teal)+words(180,153,(k?2*m:m)+(k?' 个动作':' 个完整周期'),222)+track(0,m-1,14),
      '一吸一呼共计 '+m+' 次，换算约 '+round(m*60/t,1)+' 次/分。若分别记吸与呼，会把次数算成两倍。']],
    compassSteps:()=>['面朝某一已知方向，图上方始终是北。改变朝向或点选身体的前后左右，观察方位转换。',[C('朝向',['北','东','南','西'],1),C('相对方向',['前','右','后','左'])],([a,k])=>{
      const j=(a+k)%4;
      return [board()+dot(180,99,71,wash,slate,2)+repeat(4,i=>tap(0,i,tag(180+108*sin(i*90),99-78*cos(i*90),'北东南西'[i],45,a===i?mint:fog)))+
        vector(180,99,46*sin(90*a),-46*cos(90*a),blue,5)+vector(180,99,60*sin(90*j),-60*cos(90*j),rose,3),
        '面朝'+'北东南西'[a]+'，'+'前右后左'[k]+'方为'+'北东南西'[j]+'。从正前方顺时针转 '+(90*k)+'°。'];
    }]
  };

  register([
    ["floating-object-shape","比较同量材料形状对浮船载重的影响","同一团材料做成紧实块或有空腔的小船，排开的水量可能不同。可用每次只改变形状的载重试验比较。",'loadBoat'],
    ["warm-fluid-convection-tracer","用可见示踪路径解释流体对流传热","通常水或空气的较暖部分密度较小，易向上运动，较冷部分补到下方。示踪物显示持续运动路径时，可帮助判断热量随流体转移。",'convection'],
    ["reflect-light-route-mirrors","沿镜面反射的路径预测光斑是否到达目标","镜子能把照到镜面的光改变方向。要让本来看不到光源直射的位置出现光斑，镜面要同时接收到入射光，并把反射光送到目标。",'reflect'],
    ["curved-line-flexible-length","用柔性媒介把曲线长度转成可读的直线长度","曲线路径的长度沿线累积。细绳沿线贴合并作两端标记，展开时不伸长，再利用直尺测被标记的一段。",'pathLength'],
    ["resting-water-surface-level","在倾斜容器中判断静止水面仍接近水平","普通敞口容器里的水静止后，局部边缘效应之外的液面接近水平。杯底倾斜不使静止水的整体液面一同倾斜。",'bath'],
    ["breathing-rate-fair-count","用等时段计数比较安静和一般活动后的呼吸频率","课堂可用已有的分段记录比较活动前后呼吸次数。一吸一呼记作一次，统一时长或换成同一单位，更容易比较。",'timeCount'],
    ["push-pull-toward-away-reference","用施力者与物体的相对位置区分推和拉","从手的作用来看，把物体向外赶可称推，借把手或绳让它靠向施力者可称拉。辨认时先说明谁在向谁用力。",'force'],
    ["periscope-double-reflection-route","顺着潜望镜示意图追踪两次反射后的光路","简易潜望镜用两面镜改变光的方向。上镜接收物体的光并向管下方转送，下镜再把光送进观察处。缺任一有效转折，眼睛可能收不到该物体的光。",'periscope'],
    ["mirror-image-depth-symmetric-model","以镜面为界比较物体与像的对应位置","平面镜成像像是在镜子的另一侧。物体上一个点垂直到镜面的距离，与这个点的像到镜面的垂直距离相等。可在对称方格上标物点与像点。",'mirror'],
    ["feedback-check-target-level-loop","用测量、动作、再测量说明如何把水位维持在范围内","要把模型水位保在约定的上下限内，可以看读数决定补水、停止或提示。每次作出动作后还要重新测量，才能检验水位是否回到了范围。",'control'],
    ["magnet-shapes-identify-before-testing","给条形、蹄形和环形磁铁配上形状标签","像长条的是条形磁铁，像马蹄或字母 U 的是蹄形磁铁，中央有孔、可以穿在立杆上的是环形磁铁。外形决定能放进怎样的空间，吸引力有多大仍要实际比较。",'woodMagnet'],
    ["record-cardinal-directions-at-a-fixed-place","从已知方位标出操场四向并按图走到指定地点","早晚的太阳方位或日影可提供粗略线索，用老师确认的方位作记录基准。从东开始，顺时针依次是东、南、西、北；东和西相对，南和北相对。固定站点和物体没有移动时，人转身会改变身体的左右，不会改变物体的东南西北。读平面图先看北箭头或图例，再按先后顺序找途中地点和终点。",'compassSteps'],
    ["locate-and-check-a-seat-by-row-and-number","用排号和座号找座位","排号指出哪一排，座号指出这一排的哪张座位。拿到票可先确认在哪个厅，再找排牌，最后看椅子的座号。两处编号都相符才找到票上的位置。有的座区只排单号或双号，要读标牌，不能总把座号当成从自己这边数的第几把椅子。告诉别人位置时，说清哪个数字是排，哪个数字是座。",'sitting'],
    ["compare-hydrostatic-pressure-using-controlled-depth","用竖直深度和液体密度比较压强","静液体同深同密度处各方向压强相等；增大深度或密度会增大液体压强。",'hydrostatic'],
    ["test-buoyancy-by-displacement-and-scale","用排水和示数差核查浮力","排液量由浸入体积决定；已完全潜入的密闭模型可在排水体积基本不变时靠压载改变自重。",'buoy'],
    ["seed-selection-sowing-and-germination-record","选种播种并记录发芽和养护变量","播种前选颗粒较大、饱满、无损伤的种子；花盆渗水孔要用能挡土又透水的布或石块遮住，土壤保持疏松，播后适量浇水。记录浸种、播种、发芽日期和数量，持续记生长变化，才能算出天数并比较。研究水或阳光的影响时，只改变一个条件，其他条件相同。",'filter','种子照片',['甲','乙','丙'],'饱满',[0,1],'无损伤',[1,2]],
    ["compare-speed-time-or-distance","用同距离的用时或同用时的距离比较快慢","走完相同距离，用时少者平均更快；相同时间内，走得远者平均更快。两项条件都不同时不能只比其中一个数字。",'pair','同为 30 m',7,9,'秒','delta','甲','乙'],
    ["compare-sound-records-on-common-scales","用同标度振动记录判音调并检验降噪","频率决定音调高低，较大振幅通常使同条件下声更响；降噪评估应在同距离和相近背景下记录声级。",'tone','相同时间窗口',200,400,0],
    ["compare-oxygen-and-carbon-dioxide-test-records","从两种检测记录辨认氧气和二氧化碳","比较相同测试条件下的复燃和石灰水记录，并保留对照。",'unit','氧气溶解记录','水量',1,'L','每升水可溶',30,'mL/L','*','mL'],
    ["satellite-use-and-space-mission-constraints","按用途读人造卫星资料并判断太空任务约束","通信卫星可转发信息，导航卫星提供定位与授时所需信号，遥感卫星从轨道观测地表或大气。中国空间站要支持航天员工作和生活；月球采样等深空任务要考虑通信、能源及运输。确认存在水冰等线索只说明存在利用的可能，不能直接推出容易采集或适合居住。",'folder','卫星任务',['通信','导航','遥感'],['转发消息','定位与授时','观察地表变化']],
    ["plan-one-small-science-task-with-a-teacher","和老师约好一件小任务，再回顾自己做了什么","开始前先说清今天的任务，例如看同一株植物的叶。按约定顺序准备器材、观察、记录和归还。做完再看看哪一项已完成，还有哪一项要继续。没做过的步骤留空或补做，不照抄别人的结果。一次简短回顾能帮助下次记住自己容易忘记的环节。",'review','叶片观察任务',['观察叶片','画出花纹','放回工具']],
    ["plant-growth-condition-comparison","从养护记录比较植物生长的条件","植物生长需要水、阳光、空气和土壤中的养分等。比较两盆植物时，尽量选同种、开始时长势相近的植株，只让一个条件不同；其他条件不同就难以归因。记录支持某条件与生长差异有关，但不能把一次观察说成唯一原因，还要核对温度、排水等条件并继续观察。",'table','三盆记录摘录',['甲盆','乙盆'],['日照','有无浇水'],[['有','无'],['有','有']],0,1,'先固定日照条件。'],
    ["infer-specific-heat-from-comparable-heating-records","用同输入升温记录比较比热容","质量相等且有效吸热相同，温升较小者比热容较大；比较热容量还要结合实际质量。",'pair','同功率等质量升温 5℃',4,2,'分','delta','甲','乙'],
    ["predict-contact-pressure-from-load-and-footprint","用实际承重面积核算压强","总压力与总接触面积要针对同一支持面，改变二者后重新比较比值。",'unit','接触压强','压力',40,'N','承重面积',200,'cm²','/','Pa',0,10000],
    ["sundial-design-angle-and-test","按当地纬度设计制作并测试改进日晷","日晷由晷针和晷盘组成，晷盘正反两面各有 12 个大格，每格代表 2 小时。日晷要坐南朝北、南高北低摆放。晷盘倾角与当地纬度有关，北京约北纬 40°，倾角约为 90°减 40°，即 50°。测试时若影尖与钟表不符，要检查晷针是否垂直、晷盘倾角、朝向和底座是否稳固。",'folder','日晷部件',['晷针','晷面','影子位置'],['产生指示影','承接时刻线','对照时刻读数']],
    ["distinguish-fossil-evidence-from-reconstruction-detail","在恐龙复原图里标出有证据和仍要推测的细节","画恐龙时，先依据骨骼画外形轮廓，再说明皮肤的局部纹理、颜色等细节分别依据什么。化石上看得见的印痕和参照别的动物画出的细节，需要写上不同的依据。",'archive','恐龙复原','骨骼化石','身体轮廓','皮肤化石','表面纹路','完整颜色'],
    ["plant-classification-visible-multiple-traits","使用可复核的多项结构特征给植物分组","植物可按茎是否木质、叶在茎上怎样排列等特征分组。同一颜色不一定代表同类。规则应先写明，使用在每一株上。",'filter','叶片位置',['甲','乙','丙'],'同节成对',[0,2],'边缘有齿',[1,2],0]
  ],{...extraScience,filter,pair,tone,unit,folder,review,table,archive});

  return labs;
})();
