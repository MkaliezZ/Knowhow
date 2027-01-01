// The drawings have their own numbers. Interactions cannot edit a scored pair.
const recordLabs894=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,path:p,line:l,txt:t,place:at,repeat:r,tap,drag,grip,chip,pill,tree}=projectLabKit('record894');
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
    lab(recoveredKey894(i),name,'record894-'+i,question,controls,'看对照',draw);
  };
  const flag=(x,y,h,col)=>l(x,y,x,y-h,col,4)+p('M'+x+' '+(y-h)+'l18 9 -18 8Z',col);
  register(0,'同一面镜子里的两次记录','拖动左侧的旗杆，比较虚像的位置。再改变旗高，点下方叠放起点的虚线轮廓。',
    [R('物距',3,12,8,'厘米'),R('物高',3,8,5,'厘米'),C('底图',['本次','叠放起点'])],([s,h,k])=>{
      const y=121,x=180-s*11,u=180+s*11;
      const picture=(a,m,c)=>flag(a,y,m*11,c)+l(a-10,y,a+18,y,c,3);
      return [stage()+l(180,19,180,145,ink,5)+r(10,i=>l(181,20+12*i,188,13+12*i,steel,1.6))+
        l(22,y,338,y,steel,1)+r(25,i=>l(48+11*i,y,48+11*i,y+5,steel,1))+
        (k?'<g opacity=".3" stroke-dasharray="5 3">'+picture(125,5,plum)+at(360,0,'<g transform="scale(-1 1)">'+picture(125,5,plum)+'</g>')+'</g>':'')+
        l(x,y-h*11,u,y-h*11,blue,1.4,'4 4')+
        drag(0,picture(x,h,coral)+b(x-13,y-h*11,32,h*11,'transparent',0),-11)+
        '<g transform="translate(360 0) scale(-1 1)">'+picture(x,h,blue)+'</g>'+
        t(89,24,'物高 '+h+' cm')+t(272,24,'像高 '+h+' cm')+t(93,144,s+' cm',coral)+t(266,144,s+' cm',blue)+
        rail(1,h,3,8)+tap(2,1-k,mark(282,174,113,k?'取消叠放':'叠放起点',k)),
        '旗高 '+h+' 厘米，距镜面 '+s+' 厘米。像与物相隔 '+2*s+' 厘米。',
        '镜面对称，虚像在镜后 '+s+' 厘米，像高仍是 '+h+' 厘米。'+(k?'底图中物高、物距都是 5 厘米。'+(h===5?'可在物高相同的条件下比较。':'物高已改变，不能只看物距。'):'保持物高不变再移动旗杆，像高不变。')];
    });
  register(1,'走过两站，时刻要成对','点上方的车站按钮选择一段行程。甲、乙、丙的累计里程为 0、50、125 千米。拖动中间站停留时间，试试只算行驶和算上停车有什么差别。',
    [C('区间',['甲到乙','乙到丙','甲到丙']),R('乙站停留',0,20,10,'分钟',5),C('起点',['从发车算','含起站等候'])],([k,h,w])=>{
      const start=k===1?30:0,go=k===1?30+h:5,end=k===0?30:60+h;
      const elapsed=end-(w?start:go),km=[50,75,125][k],u=3.8;
      const stamp=n=>(9+Math.floor(n/60))+':'+String(n%60).padStart(2,'0');
      const clock=(n,y,txt,c)=>t(28+n*u,y,txt+' '+stamp(n),c,12);
      const paint=(n,m,c)=>b(28+n*u,66,(m-n)*u,20,c,0);
      return [stage()+r(3,i=>tap(0,i,mark(61+119*i,22,100,['甲到乙','乙到丙','甲到丙'][i],i===k)))+
        paint(0,5,gold)+paint(5,30,teal)+paint(30,30+h,gold)+paint(30+h,60+h,teal)+
        l(28+(w?start:go)*u,91,28+end*u,91,plum,4)+
        [0,5,30,30+h,60+h].map((n,i)=>l(28+n*u,61,28+n*u,88,ink,1.5)+clock(n,i%2?110:55,['到','发','到','发','到'][i],i%2?jade:ink)).join('')+
        t(180,137,km+' km ÷ '+elapsed+' min',blue,18)+rail(1,h,0,20,33,171,147)+
        tap(2,1-w,mark(268,171,141,w?'含起站等候':'从发车算',w)),
        ['甲到乙','乙到丙','甲到丙'][k]+'，选取 '+stamp(w?start:go)+' 至 '+stamp(end)+'，平均速度 '+fmt(km*60/elapsed)+' km/h。',
        '起站发车至终站到达共 '+(end-go)+' 分钟，平均速度 '+fmt(km*60/(end-go))+' km/h。'+(k===2?'全程时间包含中间站停留。':'起站到发之间的等待不属于本段运行时间。')];
    });
  register(2,'用两条光线锁定实像','保持焦距 3 厘米。拖动物体，找两条光线的交点。再换较高物体，哪次比较只变了物距？',
    [R('物距',5,12,9,'厘米'),R('物高',1,3,2,'厘米'),C('参考像',['只看现在','叠加初始像'])],([s,h,k])=>{
      const u=12,x=174,y=88,v=3*s/(s-3),m=v/s,oh=h*u,ih=oh*m,xa=x-u*s,xb=x+u*v;
      const arrow=(a,b,c)=>l(a,y,a,b,c,4)+at(a,b,p('M0 0l-6 10h12Z',c),1,b>y?180:0);
      return [stage()+l(11,y,345,y,steel,2)+
        p('M174 21Q151 88 174 151Q197 88 174 21Z',sky,blue,2)+
        [x-36,x+36].map(a=>d(a,y,3,ink)+t(a,116,'F',ink,12)).join('')+
        (k?'<g opacity=".36">'+arrow(66,64,plum)+arrow(228,100,plum)+'</g>':'')+
        l(xa,y-oh,x,y-oh,ochre,2)+l(x,y-oh,xb,y+ih,ochre,2)+l(xa,y-oh,xb,y+ih,jade,2)+
        drag(0,arrow(xa,y-oh,coral)+b(xa-12,y-oh-5,24,oh+17,'transparent'),-u)+
        l(xb+4,55,xb+4,147,steel,3)+arrow(xb,y+ih,blue)+
        t(79,29,'物高 '+h+' cm',coral)+t(267,29,'像高 '+fmt(ih/u)+' cm',blue)+
        rail(1,h,1,3,40,174,108)+tap(2,1-k,mark(256,174,153,k?'撤下初始像':'叠加初始像',k)),
        '焦距 3 cm，物距 '+s+' cm，像距约 '+fmt(v)+' cm。光屏上得到倒立、'+(m===1?'等大':m>1?'放大':'缩小')+'的实像。',
        '初始物距 9 cm，物高 2 cm，像高 1 cm。'+(h!==2?'物高已变。把它调回 2 cm 再比较物距。':s===9?'向左右移动物体，观察交点。':'仅变物距时，物体越靠近焦点，像距越大，像也越高。')];
    });
  register(3,'同一液体，两只容器','把第二只容器换重，拖动蓝点改变第二次体积。比较带容器和扣除容器两条线的斜率。',
    [R('第二次体积',30,60,45,'mL',5),R('容器增重',0,20,15,'g',5),C('读图',['含容器','扣除容器'])],([v,w,k])=>{
      const x=n=>32+n*3,y=n=>153-n*1.32;
      const a=k?0:15,z=k?0:w,m1=20+a,m2=v+a+z,rate=(m2-m1)/(v-20);
      return [stage()+l(32,15,32,153,ink,2)+l(32,153,230,153,ink,2)+
        t(17,24,'g',ink,12)+t(236,170,'mL',ink,12)+
        r(5,i=>l(32,y(20*i),214,y(20*i),steel,1,'4 4')+t(17,y(20*i)+4,20*i,ink,11))+
        r(3,i=>t(x(20*(i+1)),170,(i+1)*20,ink,12))+
        l(x(0),y(a),x(60),y(60+a),teal,3)+l(x(20),y(m1),x(v),y(m2),plum,2,'4 3')+
        d(x(20),y(m1),6,jade)+drag(0,d(x(v),y(m2),9,blue,paper,2)+d(x(v),y(m2),15,'transparent'),3)+
        tap(2,1-k,mark(287,31,117,k?'扣除容器':'含容器',k))+
        t(287,67,'质量差 '+(m2-m1)+' g')+t(287,89,'体积差 '+(v-20)+' mL')+
        metric(287,116,fmt(rate)+' g/mL',z?coral:jade)+rail(1,w,0,20,251,143,71)+t(288,181,'增重 '+w+' g',ink,12),
        '第一次 20 mL、'+m1+' g，第二次 '+v+' mL、'+m2+' g。两点的斜率约为 '+fmt(rate)+' g/mL。',
        z?'第二次多算了 '+w+' g 容器质量。换算到相同基准后，斜率才是液体密度 1 g/mL。':'两次容器带来的质量相同，作差后抵消。斜率为 1 g/mL。'];
    });
  register(4,'同速小车会滑到哪里','拖动时间滑柄。再点轨道更换表面，比较同一秒末两辆车的位置和速度。虚线表示无阻力的推想。',
    [R('经过时间',0,6,3,'秒',.5),C('下方轨道',['较小阻力','理想无阻力']),R('初速度',2,4,4,'m/s')],([n,k,v])=>{
      const car=(i,y,a,col)=>{
        const time=a?Math.min(n,v/a):n,dist=v*time-a*time*time/2,speed=Math.max(0,v-a*n),u=10.5,x=31+dist*u;
        const guide=r(7,j=>l(31+4*j*u,y+6,31+4*j*u,y+10,ink,1.1)+t(31+4*j*u,y+23,4*j,ink,11));
        return tap(1,1-k,b(10,y-36,340,65,'transparent')+l(30,y+4,301,y+4,steel,4,k&&i?'4 4':'')+guide+
          l(31,y-8,x,y-8,col,2,'3 4')+at(x,y-10,b(-17,-13,34,16,col,4)+d(-10,9,5,ink)+d(10,9,5,ink)+
          (speed?p('M0 -22h'+(speed*12)+'l-5 -4m5 4l-5 4','none',col,2.4):''))+
          metric(316,y-17,fmt(speed),col)+t(316,y,'m/s',ink,12));
      };
      const v2=k?v:Math.max(0,v-n*.5);
      return [stage()+car(0,55,1,coral)+car(1,125,k?0:.5,blue)+rail(0,n,0,6,34,174,162)+
        tap(1,1-k,mark(277,174,126,k?'理想无阻力':'较小阻力',k)),
        '长度刻度为米。初速度都为 '+v+' m/s。经过 '+n+' 秒，上方小车速度 '+fmt(Math.max(v-n,0))+' m/s，下方小车速度 '+fmt(v2)+' m/s。',
        '假定减速时每秒损失的速度固定，停车后保持静止。'+(k?'若水平合力为零，小车保持原来的速度。这是理想推论。':'上方小车每秒减小 1 m/s，下方小车每秒减小 0.5 m/s。改变阻力时要保持两车初速度相同。')];
    });
  register(6,'压下踏板，哪一端抬起','点选桔槔或踏碓，拖动横木左端。换一处支点，看两端走过的弧线怎样变化。',
    [C('工具',['桔槔','踏碓']),R('左端下压角度',-20,20,15,'°',5),R('支点位置',3,7,4,'格')],([k,a,v])=>{
      const u=24,x=60+u*v,y=75,arm=v*u,z=240-arm,c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);
      const left=x-arm*c,right=x+z*c,ly=y+arm*s,ry=y-z*s;
      return [stage()+p('M'+x+' '+y+'l-19 74h38Z',mint,jade,2)+l(24,149,337,149,steel,2)+
        l(60,y,300,y,steel,2,'3 4')+l(left,ly,right,ry,rust,7)+
        d(x,y,7,ivory,ink,2)+drag(1,d(left,ly,12,gold,ochre,2),arm*Math.PI/180,true)+
        l(right,ry,right,ry+10,rust,2)+
        (k?b(right-6,ry+8,12,24,rust,2)+b(right-20,140,40,9,ink,3):
          p('M'+(right-12)+' '+(ry+12)+'h24l-4 20h-16Z',sky,blue,2)+l(right-10,ry+18,right+10,ry+18,blue,3))+
        t(180,23,'左臂 '+v+' 格   右臂 '+(10-v)+' 格')+
        rail(2,v,3,7,35,173,151)+tap(0,1-k,mark(272,173,129,k?'脚踏 · 踏碓':'配重 · 桔槔',k)),
        (k?'踏板':'配重')+(a>0?'向下':a<0?'向上':'在水平位置')+'，'+(k?'碓头':'水桶')+(a>0?'抬起':a<0?'下降':'回到起点')+'。两端转过相同角度。',
        '转动时路程比等于臂长比 '+v+'∶'+(10-v)+'。桔槔可用配重帮助提水，踏碓抬起碓头后让它落下做功。图中只比较转动，未计算摩擦。'];
    });
  register(7,'输出相同，哪台热机效率高','两台热机完成相同的有用功。点条带切换能量和百分比，改变乙的燃料用量再比较。',
    [R('有用功',1,4,3,'MJ',.5),R('乙燃料质量',2,6,3,'百克'),C('横向尺度',['同一能量刻度','各占百分之百'])],([work,n,k])=>{
      const bar=(y,s,title)=>{
        const w=k?240:s*10,h=k?w*work/s:10*work;
        return tap(2,1-k,t(21,y+20,title)+b(38,y,w,28,lemon,4)+b(38,y,h,28,jade,4)+
          t(313,y+19,fmt(work*100/s)+'%',jade,14)+t(162,y+47,'输入 '+s+' MJ，未变成有用功 '+(s-work)+' MJ',ink,13));
      };
      return [stage()+d(53,21,6,jade)+t(94,26,'有用功')+d(188,21,6,gold)+t(236,26,'其余能量')+
        bar(39,16,'甲')+bar(99,4*n,'乙')+rail(1,n,2,6,36,174,142)+tap(2,1-k,mark(269,174,138,k?'百分比':'能量刻度',k)),
        '同种燃料每百克提供 4 MJ。甲用 400 g，乙用 '+100*n+' g，两台各做有用功 '+work+' MJ。',
        '效率是有用功与输入能量之比。'+(n===4?'两台相等。':n<4?'乙用得少，乙效率高。':'甲用得少，甲效率高。')+'仅知道外壳温度还不能确定燃料用量或效率。'];
    });
  register(8,'先看空载，再读指针','点仪表换量程，拖动深色拉力条改变待测力。空载时若偏离零点，比较调零前后的指针位置。',
    [C('量程',['5 N','10 N']),R('拉力',0,8,4,'N',.2),C('零点',['偏高 0.2 N','已调零'])],([k,v,j])=>{
      v=fmt(v);
      const max=k?10:5,step=max/25,value=fmt(v+(j?0:.2)),overflow=value>max;
      const py=n=>34+113*n/max;
      return [stage()+tap(0,1-k,b(22,12,117,157,paper,10,steel)+
        r(26,i=>l(46,py(i*step),i%5?60:72,py(i*step),ink,1.3)+(i%5?'':t(32,py(i*step)+4,fmt(step*i),ink,12)))+
        l(106,27,106,150,steel,3)+
        (overflow?p('M83 82h45v24H83Z',coral)+t(106,99,'超限',paper,13):
          p('M73 '+py(value)+'l22 -7v14Z',coral)+l(95,py(value),110,py(value),coral,4)))+
        t(236,28,'量程 0–'+max+' N')+t(236,52,'每小格 '+step+' N',blue)+
        tap(2,1-j,mark(239,78,150,j?'零点对齐':'空载 0.2 N',j))+
        metric(236,114,overflow?'不读数':'指针 '+value+' N',overflow?coral:jade)+
        drag(1,b(181,129,124,23,ink,5)+t(243,145,'拉力 '+v+' N',paper),33)+rail(1,v,0,8,48,180,264),
        overflow?'示意指针超过标尺范围。换用合适量程后再读。':'待测力 '+v+' N，示值 '+value+' N，零点偏差 '+(j?'0':'0.2')+' N。',
        '先选足够的量程，在测量方向调零。'+(overflow?'超量程不能用末端刻度代替实际读数。':j?'调零后的示值等于拉力。':'示值比拉力大 0.2 N。')];
    });
  register(9,'把两套模型的差异单独找出来','点第二套模型换膜，试着只改变一个条件。读出位移相近时，再点左图查看小刻度。',
    [R('乙的温升',1,5,3,'格'),C('乙的薄膜',['同样','较硬']),C('乙的密封',['同样','有缝']),C('刻度窗',['大格','放大小格'])],([n,a,z,k])=>{
      const bMove=fmt(n*(a?.65:1)*(z?.9:1)),changed=(n!==3)+a+z;
      const show=(x,u,w,j)=>{
        const shift=9*u;
        return at(x,0,b(-65,10,130,128,paper,9,steel)+
          t(0,31,j?'乙':'甲')+b(-41,89,62,40,lemon,1,ink,2)+
          p('M-41 89Q-10 '+(89-shift*2)+' 21 89',sky,blue,j&&a?4:2)+
          l(-10,89-shift,28,89-shift,coral,2)+
          r(k?51:6,i=>l(30,89-i*(k?.9:9),i%(k?10:1)?34:41,89-i*(k?.9:9),ink,1))+
          t(-10,114,'温升 '+w,ink,13)+(j&&z?b(17,94,10,9,paper,0):'')+
          t(0,155,(k?fmt(u):Math.round(u))+' 格',jade,15));
      };
      return [stage()+tap(3,1-k,show(86,3,3,0))+tap(1,1-a,show(270,bMove,n,1))+
        rail(0,n,1,5,31,177,133)+tap(2,1-z,mark(258,177,151,z?'有缝':'密封相同',z)),
        '假设模型中两套装置有 '+changed+' 项条件不同。'+(k?'放大读数窗。':'大格读数取近似整数。'),
        '位移是示例数据，未模拟实际材料。'+(!changed?'条件相同，作为基准。':changed===1?'只改变一项，可以比较它在本模型中的影响。':'有多项差异，不能只归因于其中一项。')];
    });
  register(10,'同一校园的两列气温','把记录移到同一时刻，点树下的温度计等待读数稳定。再看连续三天的记录是否同向变化。',
    [R('观察日',1,3,1,'天'),C('乙的时刻',['下午两点','下午四点']),C('时机',['刚放好','示数稳定'])],([n,h,s])=>{
      const a=[25,24,23],b2=[24,24,24],b4=[21,23,22],val=(h?b4:b2)[n-1]+(s?0:2);
      const probe=(x,temp,c)=>at(x,0,b(-6,27,12,86,paper,6,ink,1)+d(0,114,11,c)+b(-3,106-6*(temp-16),6,6*(temp-16)+8,c,2)+
        r(7,i=>l(10,106-i*12,16,106-i*12,ink,1.4))+t(0,144,temp+'℃',ink,15));
      return [stage()+tap(1,1-h,tree(32,122,.75)+tree(162,122,.75))+
        t(50,21,'甲 · 14 时')+t(138,21,'乙 · '+(14+h*2)+' 时')+
        probe(69,a[n-1],blue)+tap(2,1-s,probe(123,val,coral))+
        b(188,13,159,138,paper,9,steel)+t(268,35,'同刻稳定值 · ℃',ink,13)+
        r(3,i=>tap(0,i+1,mark(267,58+i*33,135,'第'+(i+1)+'天　'+a[i]+' / '+b2[i],i===n-1)))+
        rail(0,n,1,3,34,176,122)+tap(2,1-s,mark(265,176,137,s?'示数稳定':'刚放好',s)),
        '第 '+n+' 天，甲 '+a[n-1]+'℃，乙 '+val+'℃。'+(h?'观测时间不同。':s?'可比较同刻记录。':'乙的读数仍在改变。'),
        '右表为两处同一时刻的稳定读数，甲减乙先后为 1、0、−1 ℃。一天的资料不能说明哪处始终更热。'];
    });
  register(11,'少用了几度电，还是少开了几天','点图切换总量和每天用量。拖动使用天数，找出两块电表读数相同但每天用量不同的情况。',
    [R('乙使用天数',5,30,10,'天'),R('乙每天耗电',1,4,3,'度',.5),C('统一基准',['累计','每天'])],([n,power,k])=>{
      const row=(y,j,days,daily)=>{
        const total=days*daily,val=k?daily:total,w=k?val*58:val*1.95;
        return tap(2,1-k,t(26,y+17,j?'乙':'甲')+b(49,y,234,24,mist,5)+b(49,y,w,24,j?blue:jade,5)+
          (!k?r(days-1,i=>l(49+w/days*(i+1),y,49+w/days*(i+1),y+24,paper,1)):'')+
          t(318,y+17,val,ink,16)+t(166,y+43,days+' 天 × '+daily+' 度/天 ＝ '+total+' 度',ink,13));
      };
      return [stage()+t(180,26,k?'每个使用日的用量（度）':'各自累计用量（度）')+
        row(42,0,20,2)+row(103,1,n,power)+rail(0,n,5,30,38,174,161)+
        tap(2,1-k,mark(279,174,119,k?'每天':'累计',k)),
        '乙共用 '+n*power+' 度，按天折算后'+(power===2?'与甲相同。':'比甲每天'+(power>2?'多':'少')+Math.abs(2-power)+' 度。'),
        '天数和每天用量都会改变累计读数。要评价节电措施，还应控制任务和设备条件，增加可比记录。'];
    });
  return labs;
})();
