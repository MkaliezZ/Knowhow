// Exact routes for individual grades 7–9 examples. Moving a point changes
// the construction, never an answer or a tracked learner attempt.
const geometryLabs = (() => {
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,person,tree}=projectLabKit('geometry-lab');
  const pi=Math.PI,deg=a=>a*180/pi,rad=a=>a*pi/180,sin=a=>Math.sin(rad(a)),cos=a=>Math.cos(rad(a));
  const fmt=(n,k=2)=>+n.toFixed(k),sq=n=>n*n,rt=Math.sqrt,hyp=Math.hypot;
  const polar=(o,w,a)=>[o[0]+w*cos(a),o[1]+w*sin(a)];
  const mid=(a,z,k=.5)=>[a[0]+k*(z[0]-a[0]),a[1]+k*(z[1]-a[1])];
  const dist=(a,z)=>hyp(a[0]-z[0],a[1]-z[1]);
  const dot=(a,z)=>a[0]*z[0]+a[1]*z[1];
  const sub=(a,z)=>[a[0]-z[0],a[1]-z[1]];
  const foot=(a,x,y)=>{
    const delta=sub(y,x);return mid(x,y,dot(sub(a,x),delta)/dot(delta,delta));
  };
  const unit=(a,z,k)=>mid(a,z,k/(dist(a,z)||1));
  const aim=(a,b)=>deg(Math.atan2(b[1]-a[1],b[0]-a[0]));
  const angle=(a,o,z)=>Math.abs(((aim(o,a)-aim(o,z)+540)%360)-180);
  const grid='#c6dcd6',light='#dbece7',red=coral;
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(pts,fill=mint,c=jade,w=2)=>'<polygon points="'+pts.join(' ')+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const seg=(a,z,c=ink,w=2,dash='')=>l(...a,...z,c,w,dash);
  const circle=(o,w,c=blue,sw=2,fill='none')=>d(...o,w,fill,c,sw);
  const arc=(o,w,start,extent,c=ochre,sw=3)=>{
    const n=Math.max(1,Math.ceil(Math.abs(extent)/4));
    return wire(Array.from({length:n+1},(_,i)=>polar(o,w,start+extent*i/n)),c,sw);
  };
  const right=(a,o,z,size=8,c=jade)=>{
    if(dist(a,o)<1||dist(o,z)<1)return '';
    const x=unit(o,a,size),y=unit(o,z,size);
    return wire([x,sub([x[0]+y[0],x[1]+y[1]],o),y],c,1.6);
  };
  const point=(a,s='',dx=0,dy=-10,c=ink)=>d(...a,3.3,c)+
    (s?t(a[0]+dx,a[1]+dy,s,c,13):'');
  const out=(a,o,s,g=13,c=ink)=>point(a,s,g*cos(aim(o,a)),4+g*sin(aim(o,a)),c);
  const eq=(x,y,s,c=ink,size=15)=>t(x,y,s,c,size);
  const chipAt=(i,k,v,x,y,w,s)=>tap(i,k,chip(x,y,w,s,k===v));
  const band=s=>pill(180,179,338,s,ink);
  const arrow=(a,z,c=jade,w=2.4)=>seg(a,z,c,w)+at(...z,p('M0 0L-7-4L-6 0L-7 4Z',c),1,aim(a,z));
  const handle=(a)=>d(...a,10,paper,jade,1.2)+d(...a,7,gold,ochre,1.5)+d(...a,19,'transparent');
  const pin=(i,a,ratio=1,y=false)=>drag(i,handle(a),ratio,y);
  const move=(i,a)=>'<g data-point="'+i+'">'+handle(a)+'</g>';
  const tick=(a,z,k=.5,c=ink)=>at(...mid(a,z,k),l(0,-5,0,5,c,1.6),1,aim(a,z));
  const rail=(i,x,lo,hi,y=165,start=51,w=258)=>{
    const a=w/(hi-lo),u=start+(x-lo)*a;
    return l(start,y,start+w,y,grid,4)+l(start,y,u,y,teal,4)+t(start-26,y+5,lo,ink,13)+
      t(start+w+26,y+5,hi,ink,13)+grip(u,y,i,a);
  };
  const triangle=(a,b,c)=>poly([a,b,c],'#d5efe58a',jade);
  const name=i=>['甲','乙','丙','丁'][i];
  function add(id,key,title,task,controls,draw,fieldMove,call='展开推理与核验'){
    if(Object.hasOwn(labs,id))throw Error('Duplicate geometry route '+id);
    lab(id,title,'geo-proof-'+key,task,controls,call,(values,show)=>draw(...values,show));
    if(!fieldMove)return;
    const render=labs[id].run;
    labs[id].run=(root,out)=>{
      render(root,out);
      const stage=root.querySelector('.geometry-lab .project-stage');
      const fields=[...root.querySelectorAll('.geometry-lab .project-row')].map(row=>row.querySelector('input'));
      let held;
      const update=e=>{
        if(e.pointerId!==held?.pointer)return;
        const svg=stage.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const values=fieldMove(held.key,p.x,p.y,fields.map(f=>f?.valueAsNumber));
        values.forEach((n,i)=>{
          const f=fields[i];if(!f||!Number.isFinite(n))return;
          const prev=f.value;
          f.value=String(+f.min+Math.round((n-f.min)/f.step)*f.step);
          if(f.value!==prev)f.dispatchEvent(new Event('input',{bubbles:true}));
        });
      };
      stage.addEventListener('pointerdown',e=>{
        const hit=e.target.closest('[data-point]');if(!hit||held||e.button!==0)return;
        held={pointer:e.pointerId,key:hit.dataset.point};stage.setPointerCapture(e.pointerId);e.preventDefault();update(e);
      });
      stage.addEventListener('pointermove',update);
      for(const kind of ['lostpointercapture','pointercancel','pointerup'])stage.addEventListener(kind,e=>{if(held?.pointer===e.pointerId)held=null;});
    };
  }
  const o=[105,96],rr=70,dp=(a,rad=rr)=>polar(o,rad,a);
  const onCircle=(x,y)=>((aim(o,[x,y])+360)%360);
  const mini=(s1,s2,s3)=>eq(279,52,s1,blue,14)+eq(279,96,s2,jade,16)+eq(279,140,s3,ink,14);


  // Circle loci and chord constructions
  add('math.recognize-the-circle-as-an-exact-distance-locus','trace','硬线段扫过哪些点？','拖动自由端转一圈，再改传感点到圆心的距离。金点是硬线段末端，蓝点是要核对的记录。',
    [R('转角',0,360,225,'°',5),R('记录距离',3,6,5,'cm',.5)],(a,u,show)=>{
      const P=dp(a),Q=dp(25,u*14);
      return [(show?circle(o,rr,grid):'')+arc(o,rr,0,a,jade,3)+seg(o,P)+point(o,'O',0,-10)+
        out(Q,o,'Q',12,blue)+move('P',P)+mini('固定半径 5 cm','OQ ＝ '+u+' cm',show?(u===5?'等于半径':'不等于半径'):'转过 '+a+'°'),
        '线段转到 '+a+'°，长度保持 5 cm。Q 距 O 为 '+u+' cm。',
        '圆周由所有到 O 的距离恰为 5 cm 的点组成。'+(u===5?'Q 在圆周上，与方向无关。':u<5?'Q 在圆内，尚未达到半径。':'Q 在圆外，超出了半径。')];
    },(_,x,y)=>[onCircle(x,y)]);
  add('math.equal-radius-transfer-auxiliary-circle','same-radius','两条半径和一条弦','圆心为 B，BA 为半径。拖动下方圆点改变 PQ 的长度，P、Q 始终在圆周上。观察三角形周长。',
    [R('半径',5,8,6,'cm'),R('弦长',2,9,9,'cm')],(R,c,show)=>{
      const h=R*8,a=deg(Math.asin(c/(2*R))),x=[111,82],P=polar(x,h,-a),Q=polar(x,h,a),A=polar(x,h,180);
      return [circle(x,h)+triangle(x,P,Q)+seg(A,x)+out(A,x,'A')+point(x,'B',0,-11)+out(P,x,'P')+out(Q,x,'Q')+
        (show?tick(x,P)+tick(x,Q)+tick(x,A):'')+eq(270,57,'BA ＝ '+R,blue)+eq(270,103,'PQ ＝ '+c,ochre)+rail(1,c,2,9,170),
        '半径 '+R+' cm，弦长 '+c+' cm。哪些边的长度不随弦长改变？',
        '同圆半径相等，BP ＝ BQ ＝ BA ＝ '+R+' cm。周长 ＝ 2 × '+R+' ＋ '+c+' ＝ '+(2*R+c)+' cm。'];
    });
  add('math.distinguish-a-chord-from-its-line-and-test-when-it-is-a-diameter','chord-endpoints','从三个共线点选出弦','左右两交点为 A、B。拖动水平直线，或点选要考察的线段。P 始终在 A 的外侧。',
    [R('偏离圆心',0,5,3,'格'),C('观察线段',['AB','PB'])],(v,k,show)=>{
      const x=[159,86],y=86-11*v,h=rt(66**2-(11*v)**2),A=[159-h,y],B=[159+h,y],P=[41,y];
      return [circle(x,66)+l(13,y,272,y,ink,1.5)+seg(k?P:A,B,k?ochre:jade,4)+
        point(A,'A')+point(B,'B')+point(P,'P')+point(x,'O',0,19)+pin(0,[271,y],-11,true)+
        chipAt(1,0,k,304,112,78,'AB')+chipAt(1,1,k,304,148,78,'PB')+
        band(show?(k?'P 不在圆周上':v?'弦 AB 不过圆心':'AB 是过心的弦'):'先查端点，再看是否过心'),
        '当前考察 '+(k?'PB':'AB')+'。直线距圆心 '+v+' 格。',
        '弦的两个端点都必须在圆周上。'+(k?'P 是外部点，PB 不是弦。':v?'AB 是弦，但不是直径。':'AB 是直径，也是弦。')];
    });
  add('math.locate-external-and-internal-circle-contact-along-the-line-of-centers','external-contact','两个圆心的中点会是切点吗？','保持两圆外切。拖动半径，比较蓝色中点 M 和公共切点 T。两条半径共线。',
    [R('左圆半径',2,5,2),R('右圆半径',2,5,5)],(a,z,show)=>{
      const U=[164-13*a,89],V=[164+13*z,89],T=[164,89],M=mid(U,V);
      return [circle(U,13*a,jade)+circle(V,13*z,blue)+seg(U,V)+point(U,'A',0,18)+point(V,'B',0,18)+
        point(T,'T',0,-15,ochre)+point(M,'M',0,33,blue)+(show?l(164,15,164,150,ochre,1.5,'4 3'):'')+
        rail(0,a,2,5,174), 'AT ＝ '+a+'，BT ＝ '+z+'，圆心距 AB ＝ '+(a+z)+'。',
        '外切时 AT ＋ TB ＝ AB，切点在两圆心之间。只有半径相等时，T 才平分 AB。当前 MT ＝ '+fmt(Math.abs(a-z)/2)+'。'];
    });
  add('math.radius-boundary-test','radius-diameter','标记点什么时候刚好落在边界？','拖动点 P 改变它到 O 的距离，再调圆的直径。图中绿色圆盘含边界。',
    [R('直径',10,18,14,'m',2),R('OP',2,11,8,'m')],(D,n,show)=>{
      const r=D/2,P=[105+8*n,96];
      return [circle(o,r*8,jade,2,'#cce9dc77')+l(105,96-r*8,105,96+r*8,blue,2)+
        seg(o,P,ochre)+point(o,'O',-12,5)+pin(1,P,8)+eq(P[0],75,'P',ink,14)+mini('直径 '+D+' m','OP ＝ '+n+' m',show?(n===r?'边界':n<r?'圆内':'圆外'):'半径是多少？'),
        '圆心到边界的距离等于直径的一半。当前直径 '+D+' m。',
        '半径 '+D+' ÷ 2 ＝ '+r+' m。'+(n===r?'OP 等于半径，P 在圆周上。':n<r?'OP 小于半径，P 在圆内。':'OP 大于半径，P 在圆外。')];
    });
  add('math.recover-a-circular-arcs-radius-from-three-grid-points','arc-centre','三点复原一段残弧','图中 A 是原点，B 在横轴，C 在纵轴。拖动 B 和 C，点选作图过程，观察两条中垂线如何确定圆心。',
    [R('B 横坐标',2,8,4,'格',2),R('C 纵坐标',2,8,6,'格',2),C('作图',['三点','中垂线','复原'],1),R('每格',1,3,2,'cm')],(a,h,k,s,show)=>{
      const A=[62,147],B=[62+14*a,147],D=[62,147-14*h],O=mid(B,D),radius=dist(O,A);
      return [r(12,i=>l(34+14*i,7,34+14*i,189,grid,1)+l(22,21+14*i,199,21+14*i,grid,1))+
        (k===2||show?circle(O,radius,jade):'')+wire([B,A,D],ink)+
        (k||show?l(O[0],9,O[0],182,ochre)+l(21,O[1],196,O[1],ochre)+point(O,'O',10,-9):'')+
        point(A,'A',-11,13)+pin(0,B,14)+pin(1,D,-14,true)+t(B[0]+17,151,'B')+t(46,D[1]+4,'C')+
        mini('B ('+a+', 0)','C (0, '+h+')',k||show?'O ('+a/2+', '+h/2+')':'先找弦中点'),
        'AB 为 '+a+' 格，AC 为 '+h+' 格。每格 '+s+' cm。',
        'AB 的中垂线是 x ＝ '+a/2+'，AC 的中垂线是 y ＝ '+h/2+'。交点 O 到 A、B、C 等距，半径为 √'+((a*a+h*h)/4)+' 格，约 '+fmt(s*hyp(a,h)/2)+' cm。'];
    });
  const chord=(o,R,y,c=jade)=>{const h=rt(Math.max(0,R*R-y*y));return seg([o[0]-h,o[1]+y],[o[0]+h,o[1]+y],c,3);};
  add('math.chord-cross-circle','sixty-chord','两个 60° 角，弦长相同吗？','两个圆心角都是 60°。拖动乙圆半径，比较两条橙色弦。蓝点表示同一劣弧所对的圆周角顶点。',
    [R('甲半径',2,8,3,'cm'),R('乙半径',2,8,5,'cm')],(a,z,show)=>[
      [a,z].map((v,i)=>{
        const O=[91+177*i,75],A=polar(O,v*7,-120),B=polar(O,v*7,-60),P=polar(O,v*7,90);
        return circle(O,v*7)+wire([A,O,B])+seg(A,B,ochre,3)+wire([A,P,B],teal,1.4)+d(...P,4,blue)+
          (show?tick(O,A)+tick(O,B)+tick(A,B):'')+t(O[0],148,name(i)+'半径 '+v,ink,14);
      }).join('')+rail(1,z,2,8,174),
      '两处圆周角均为 30°。半径相差 '+Math.abs(a-z)+' cm。',
      '对应圆心角均为 60°，与两条半径组成等边三角形。弦长各为相应半径，差 '+Math.abs(a-z)+' cm。']);
  add('math.reproduce-an-angle-by-transferring-an-equal-radius-chord','copy-angle','复制角时，圆规少开了多少？','两边都用相同半径截取，原弦固定为 5 cm。改变新弦长度，使两个角重合。',
    [R('新弦',4,6,4.7,'cm',.1),R('共同半径',4,6,4,'cm')],(c,R,show)=>[
      [5,c].map((v,i)=>{
        const O=[89+181*i,120],u=deg(Math.asin(v/(2*R))),A=polar(O,15*R,-90-u),B=polar(O,15*R,-90+u);
        return arc(O,15*R,-90-u,2*u,teal,1.5)+triangle(O,A,B)+seg(A,B,ochre,3)+
          (show?tick(O,A)+tick(O,B):'')+t(O[0],141,fmt(2*u,1)+'°',ink,14);
      }).join('')+rail(0,c,4,6,171),
      '原弦 5 cm，新弦 '+c+' cm。两角差约 '+fmt(deg(Math.abs(Math.asin(5/(2*R))-Math.asin(c/(2*R))))*2,1)+'°。',
      '两边分别相等，第三边也相等时由 SSS 得到全等。'+(c===5?'两角相等。':'新弦需'+(c<5?'增加':'减小')+fmt(10*Math.abs(c-5))+' mm。')]);
  add('math.calculate-chord-length-or-center-distance-from-the-right-half-chord-triangle','half-chord','半径减弦心距，怎么找到整条弦？','上下拖动弦中点 M。图中按半径归一显示。先看直角三角形 OMB，再恢复整条弦。',
    [R('半径',10,17,10,'cm'),R('弦心距',0,9,6,'cm')],(R,h,show)=>{
      const a=rt(R*R-h*h),k=rr/R,M=[105,96-h*k],B=[105+a*k,M[1]];
      return [circle(o,rr)+chord(o,rr,-h*k)+seg(o,M,blue)+seg(o,B,ochre)+right(o,M,B)+
        out(B,o,'B')+point(o,'O',-12,17)+pin(1,M,-k,true)+
        mini('OB ＝ '+R,'OM ＝ '+h,show?'MB ≈ '+fmt(a):'MB 是半弦'),
        '直角边 MB 的平方是 '+R+'² − '+h+'² ＝ '+(R*R-h*h)+'。',
        '圆心到弦的垂线平分弦。先开方得半弦，再乘 2。AB ＝ 2√'+(R*R-h*h)+' ≈ '+fmt(2*a)+' cm。'];
    });
  add('math.chord-height-check','arch','拱高与弦心距相加得到什么？','切换铭牌数据，点选辅助线。拖动橙点表示报告中的小弓高，比较它和模型的差。',
    [C('铭牌半径与跨度',['13 和 10','10 和 16'],1),R('报告弓高',0,6,3,'cm',.5)],(k,h,show)=>{
      const R=k?10:13,a=k?8:5,H=rt(R*R-a*a),O=[172,144],v=144-7*H,u=deg(Math.asin(a/R));
      return [arc(O,7*R,-90-u,2*u,jade,3)+l(172-a*7,v,172+a*7,v,blue)+
        (show?wire([[172,v],[172,144],[172+7*a,v]],ink)+point(O,'O',15,5):'')+
        l(172,v,172,v-h*7,ochre,3)+pin(1,[172,v-h*7],-7,true)+
        t(69,130,'半跨 '+a,blue,14)+t(276,130,'半径 '+R,ink,14)+band('报告 '+h+' cm · 模型 '+(show?R-H+' cm':'待核算')),
        '弦的一半是 '+a+' cm，半径为 '+R+' cm。',
        '弦心距为 √('+R+'² − '+a+'²) ＝ '+H+'。小弓高 '+R+' − '+H+' ＝ '+(R-H)+' cm。'+(R-H===h?'与记录吻合。':'记录相差 '+Math.abs(R-H-h)+' cm。')];
    });
  add('math.compare-chord-lengths-with-their-center-distances-in-a-fixed-circle','chord-order','只看弦心距能比较弦长吗？','橙色弦在甲圆，蓝色弦在乙圆。两图使用同一单位。缩小甲圆，看看较近的弦是否仍然较长。',
    [R('甲半径',5,10,10),R('甲弦心距',1,4,2)],(R,v)=>{
      const n=2*rt(R*R-v*v);
      return [[R,10].map((a,i)=>{
        const O=[90+178*i,78],h=i?6:v;
        return circle(O,a*6,teal)+chord(O,a*6,-h*6,i?blue:ochre)+seg(O,polar(O,6*h,-90),ink,1.6,'3 3')+
          t(O[0],96,'d = '+h,ink,14)+t(O[0],152,'弦长 '+(i?16:fmt(n)),ink,14);
      }).join('')+rail(0,R,5,10,177),
        '甲弦心距 '+v+'，乙弦心距 6。乙圆半径固定为 10。',
        '弦长为 2√(r² − d²)。同圆或等圆时，弦心距越小弦越长。当前甲弦'+(Math.abs(n-16)<.001?'与乙等长。':n>16?'更长。':'更短，说明跨圆还要看半径。')];
    });
  add('math.compute-time-inside-a-circular-zone-from-a-straight-chord','park','直路穿过公园，要走多久？','竖直拖动道路，改变圆心到路的距离。只计算圆形区域内的路程。公园示意按选定半径比例显示。',
    [R('道路偏移',0,45,30,'m',5),C('公园半径',['50 m','65 m']),R('速度',1,5,2,'m/s')],(h,k,v,show)=>{
      const R=k?65:50,u=h*70/R,a=rt(R*R-h*h);
      return [circle(o,rr,jade,2,'#d2ecce')+tree(67,124,.66)+tree(125,151,.7)+tree(83,151,.8)+
        l(12,96-u,204,96-u,'#85959a',12)+chord(o,rr,-u,ivory)+
        (show?seg(o,[105+a*70/R,96-u],blue)+seg(o,[105,96-u],ink):'')+
        pin(0,[105,96-u],-70/R,true)+mini('半径 '+R+' m','速度 '+v+' m/s','偏移 '+h+' m'),
        '圆内路段长约 '+fmt(2*a)+' m。边界以外的路程不计。',
        '半程为 √('+R+'² − '+h+'²) m，区内时间为两倍半程除以速度，约 '+fmt(2*a/v)+' s。'];
    });
  add('math.match-end-segments-where-one-line-cuts-two-concentric-circles','annulus','同一条直线截两个同心圆','上下移动截线。按 A、C、D、B 的顺序找到两段环带，检查两条弦是否始终共用中点。',
    [R('弦心距',0,4,0,'格',.5)],(v,show)=>{
      const y=96-8*v,a=rt(81-v*v),c=rt(25-v*v),x=128;
      return [circle([x,96],72,jade,2,mint)+circle([x,96],40,blue,2,paper)+l(x-8*a,y,x+8*a,y,ochre,4)+
        l(x-8*c,y,x+8*c,y,ink,2)+[-a,-c,c,a].map((n,i)=>point([x+8*n,y],'ACDB'[i])).join('')+
        (show?l(x,96,x,y,ink,2,'4 3'):'')+pin(0,[x,y],-8,true)+mini('AC ≈ '+fmt(a-c),'CD ≈ '+fmt(2*c),'DB ≈ '+fmt(a-c)),
        '半径分别为 9 和 5。整条 AB 约 '+fmt(2*a)+' 格。',
        '圆心到同一截线的垂足唯一，平分两条弦，所以 AC ＝ DB。AB ＝ 2AC ＋ CD。截线过圆心时，4 ＋ 10 ＋ 4 ＝ 18。'];
    });
  add('math.paired-chord-clearance','chord-gap','两弦在同一侧还是两侧？','选一对刻线数据，再点橙色弦翻到圆心另一侧。比较两条弦之间的垂直距离。',
    [C('半径',['5','13']),C('位置',['同侧','异侧'])],(k,q)=>{
      const R=k?13:5,a=k?12:4,z=k?5:3,v=70/R;
      return [circle(o,rr)+chord(o,rr,-v*a,blue)+tap(1,1-q,chord(o,rr,(q?1:-1)*v*z,ochre)+
        b(61,85+(q?1:-1)*v*z,88,22,'transparent'))+point(o,'O',-13,5)+l(105,96-a*v,105,96+v*z*(q?1:-1),ink,1.6,'4 3')+
        mini('弦长 '+(k?'10 和 24':'6 和 8'),'间距 '+(q?a+z:a-z),q?'分居两侧':'位于同侧'),
        '两弦到圆心的距离分别为 '+a+'、'+z+'。',
        '由半径和半弦用勾股定理得到弦心距。同侧取差 '+(a-z)+'，异侧取和 '+(a+z)+'。'];
    });


  // A tangent is a line, not just a nearby segment. The points below are
  // computed analytically, including the limiting one-point cases.
  function tangents(O,R,h,show=true) {
    const P=[O[0]+h,O[1]],x=h>=R?R*R/h:0,y=rt(Math.max(0,R*R-x*x));
    const both=[-1,1].map(s=>[O[0]+x,O[1]+s*y]);
    let art=circle(O,R)+seg(O,P,ink,1.4,'4 3')+point(O,'O',-10,17);
    if(h>R)for(const Q of both)art+=seg(P,Q,jade,2.3)+(show?seg(O,Q,blue,1.7)+right(O,Q,P):'')+d(...Q,4,ochre);
    else if(h===R)art+=l(P[0],O[1]-70,P[0],O[1]+70,jade,2.4);
    return {P,A:both[0],B:both[1],art};
  }
  add('math.circle-tangent-radius-perpendicular','perp-at-point','固定圆周点，旋转过它的直线','橙点 P 是圆周上的已知点。拖动金色把手转动直线，找出第二个交点消失的瞬间。',
    [R('与半径的夹角',35,90,65,'°')],(a,show)=>{
      const P=dp(0),Q=polar(P,140*cos(a),180+a),U=polar(P,56,a);
      return [circle(o,rr)+seg(o,P)+seg(polar(P,96,180+a),polar(P,68,a),jade,2.5)+
        (a===90?right(o,P,[175,30]):d(...Q,4,blue))+
        point(o,'O',0,17)+point(P,'P',13,-7,ochre)+move('a',U)+mini('OP 与直线',a+'°',a===90?'唯一交点':'仍有两交点'),
        '过 P 的直线与半径 OP 的较小夹角为 '+a+'°。',
        '当且仅当直线过圆周点 P 且垂直于 OP 时，圆心到直线的距离等于半径。'+(a===90?'此时相切。':'当前垂距更短，仍截得一条弦。')];
    },(_,x,y)=>[aim([175,96],[x,y])]);
  add('math.circle-line-clearance','line-distance','直路怎样从圆外变成相切？','上下拖动路中心线，或保持路不动，只改半径。标出的量是圆心到无限长直线的垂直距离。',
    [R('垂距',0,13,4,'m'),R('半径',5,12,5,'m')],(v,R,show)=>{
      const O=[124,101],H=[124,101-6*v],x=6*rt(Math.max(0,R*R-v*v)),n=v>R?0:v===R?1:2;
      return [circle(O,6*R,jade,2,'#d8efde')+l(17,H[1],225,H[1],blue,3)+seg(O,H)+right(O,H,[219,H[1]])+
        point(O,'O',0,17)+(show&&n?d(124-x,H[1],5,ochre)+d(124+x,H[1],5,ochre):'')+pin(0,[220,H[1]],-6,true)+
        mini('d ＝ '+v,'r ＝ '+R,show?n+' 个交点':'比较 d 与 r'),
        'd '+(v>R?'＞':v===R?'＝':'＜')+' r，直线与圆'+['相离','相切','相交'][n]+'。',
        '以垂足为界，r² − d² ＝ '+(R*R-v*v)+'。'+['不存在实数半弦，因而无交点。','半弦为零，只在垂足相切。','半弦长大于零，垂足左右各有一个交点。'][n]];
    });
  add('math.classify-a-line-and-circle-by-the-number-of-common-points','extend-line','图中只见一点，真的是切线吗？','橙色表示观察窗口内的片段。点“延长”查看整条直线。上下拖动直线到过心、相切或相离的位置。',
    [R('直线偏移',0,7,0,'格'),C('范围',['右半段','延长'])],(v,k)=>{
      const y=96-12*v,h=12*rt(Math.max(0,25-v*v));
      return [circle(o,60)+point(o,'O',0,17)+l(k?17:105,y,201,y,ochre,3)+
        (v<=5?d(105+h,y,5,ink)+(k?d(105-h,y,5,ink):''):'')+
        pin(0,[201,y],-12,true)+mini('半径 5 格','偏移 '+v+' 格','窗口内 '+(v>5?0:v===5||!k?1:2)+' 点'),
        '目前显示'+(k?'横跨圆的完整观察范围。':'圆心右侧的那一段。'),
        '切线条件要检查整条直线。'+(v<5?'延长后有两个交点。'+(v?'':'过心的直线一定截出直径。'):v===5?'垂距等于半径，只有一个交点。':'垂距大于半径，没有交点。')];
    });
  add('math.compute-the-external-tangent-segment-length-with-a-right-triangle','tangent-length','OP、半径与切线长','拖动 P 改变 OP。先确认 P 在哪里，再用直角三角形求切线段。试试 OP 小于半径的情形。',
    [R('OP',2,20,13,'cm'),R('半径',3,8,5,'cm')],(v,R,show)=>{
      const O=[98,89],{P,art,A}=tangents(O,9*R,v*9,show),n=v*v-R*R;
      return [art+pin(0,P,9)+t(P[0]+7,115,'P')+(v>R?point(A,'T',0,-12):'')+
        t(281,25,'OP ＝ '+v,blue,14)+t(281,53,'r ＝ '+R,jade,14)+
        band(v<R?'P 在圆内':v===R?'P 恰在圆上':'OP² − r² ＝ '+n),
        v<R?'根号内将出现负数，先检查作图条件。':v===R?'经过 P 只有一条切线，切点就是 P。':'两条切线段一样长。展开后看半径与切线。',
        v<R?'P 在圆内，没有过 P 的切线，不能报告长度为零。':v===R?'P 与切点重合，切线段长度为零。':
        'OT ⟂ PT。PT ＝ √(OP² − OT²) ＝ √'+n+' ≈ '+fmt(rt(n))+' cm。'];
    });
  const regular=(n,O,R,start=-90)=>Array.from({length:n},(_,i)=>polar(O,R,start+360*i/n));
  add('math.construct-a-circumscribed-regular-polygon-from-tangents-at-equal-arc-points','circumscribed','切点是顶点吗？','拖动边数，比较连接等分点和通过这些点作切线。外切多边形的顶点来自相邻切线的交点。',
    [R('等分数',3,10,4),C('连法',['连接等分点','相邻切线求交'],1)],(n,k,show)=>{
      const O=[118,87],v=70*cos(180/n),T=regular(n,O,v),V=regular(n,O,70,-90+180/n);
      return [circle(O,v)+poly(k?V:T,'#b7e7d541',jade)+T.map(q=>d(...q,4,orange)).join('')+
        (k?V.map(q=>d(...q,3,blue)).join(''):'')+(show?seg(O,T[0])+seg(O,V[0])+right(O,T[0],V[0]):'')+
        t(273,63,'每份 '+fmt(360/n)+'°',blue,15)+t(273,109,k?'圆在多边形内':'多边形在圆内',ink,14)+rail(0,n,3,10,177),
        '橙点为圆周等分点。'+(k?'它们在边的内部。':'它们现在是顶点。'),
        '把整套切线绕 O 旋转 '+fmt(360/n)+'°，会与下一套位置重合，因此边和角分别相等。相邻切线交点才是外切正多边形顶点。'];
    });
  add('math.construct-both-tangents-from-an-external-point-by-using-a-diameter-circle','auxiliary','以 OP 为直径作辅助圆','点作图步骤，或拖动外点 P。比较原圆与辅助圆的交点，观察为什么这两点能给出切线。',
    [R('OP 长度',8,16,12),C('作图',['连 OP','作辅助圆','连切点'],2)],(v,k,show)=>{
      const O=[81,96],R=45,{P,A,B,art}=tangents(O,R,9*v,k===2),M=mid(O,P);
      return [(k===2?art:circle(O,R)+seg(O,P)+point(O,'O',-10,16))+
        (k||show?circle(M,v*4.5,ochre,1.6)+point(A,'T₁',0,-13,jade)+point(B,'T₂',0,19,jade):'')+
        point(M,'M',0,20)+pin(0,P,9)+t(P[0],80,'P')+mini('原半径 5','OP ＝ '+v,'OM ＝ '+v/2),
        '辅助圆的圆心在 OP 中点 M，半径是 OP 的一半。',
        '取任一交点 T（T₁ 或 T₂）。它在以 OP 为直径的圆上，所以 ∠OTP ＝ 90°。它又在原圆上，因此 PT 是原圆切线。辅助圆半径应为 '+v/2+'。'];
    });
  add('math.count-tangents-through-a-fixed-point-inside-on-or-outside-a-circle','count-tangents','从圆内出发，能作几条切线？','拖动 P 从圆内经过圆周，移到外部。数的是过同一点的切线，区别于一条直线与圆的交点数。',
    [R('P 离圆心',0,14,6,'格')],(v,show)=>{
      const {P,art}=tangents([94,96],54,9*v,show),n=v<6?0:v===6?1:2;
      return [art+pin(0,P,9)+t(P[0],78,'P')+mini('半径 6 格',['圆内','圆周','圆外'][n],n+' 条切线'),
        'OP ＝ '+v+'，此时可作 '+n+' 条切线。',
        ['过内点的每条直线都穿过圆，有两个交点。','经过圆周点且垂直于半径的直线唯一。','以 OP 为直径的辅助圆和原圆有两个交点，分别给出两条切线。'][n]];
    });
  add('math.derive-the-row-spacing-of-tangent-staggered-cylinder-centers-with-a-right-triangle','stagger','错排等圆怎样恰好接触？','下排两个圆相切。横拖上圆，在齐排与半格错排之间移动。上圆自动取不重叠的最低位置。',
    [R('水平错位比例',0,100,100,'% ',10),R('半径',1,5,4)],(v,R,show)=>{
      const x=v/100,H=rt(4-x*x),A=[63,135],B=[147,135],P=[63+42*x,135-42*H],F=[P[0],135];
      return [[A,B,P].map(q=>circle(q,42,teal,2,'#cce9dc77')).join('')+
        wire([P,A,B],blue)+(show?seg(P,F,ochre)+right(P,F,A)+seg(P,B,ink,1,'4 3'):'')+
        pin(0,P,.42)+mini('错位 '+fmt(x*R),'行距 ≈ '+fmt(H*R),x===1?'三边均为 2r':'中心距至少 2r'),
        '半径为 '+R+'。水平错位为半径的 '+v+'%。',
        '最近两圆相切，中心距 2r。行距为 √((2r)² − 错位²)。完全错排时，三圆心组成等边三角形，行距为 √3r。'];
    });
  add('math.distinguish-a-tangent-test-from-the-perpendicular-radius-property','necessary','已经垂直，还缺哪个条件？','O 到红线的垂足为 H。拖 H 时保持直角不变，检查 H 是否在半径为 6 的圆上。',
    [R('OH',1,8,4)],(v,show)=>{
      const H=[105+v*10,96];
      return [circle(o,60)+point(o,'O',-12,5)+seg(o,H)+l(H[0],16,H[0],179,red,2)+
        right(o,H,[H[0],38],15)+t(H[0]+8,123,'H')+pin(0,H,10)+mini('OH ⟂ 直线','OH ＝ '+v,show?(v===6?'H 在圆上':'H 不在圆上'):'OH 是半径吗？'),
        '直角始终存在，垂足与圆心的距离会改变。',
        '判断切线要同时满足垂直和垂足在圆上。已知相切时则可反推过切点的半径垂直于切线。当前'+(v===6?'相切。':v<6?'相交。':'相离。')];
    });
  add('math.establish-tangency-by-proving-the-right-angle-at-a-known-circle-point','hidden-perp','用中点和等距条件找出直角','T 固定在圆的顶部，A、B 关于 T 对称。拖动 B 旋转 AB，比较 OA 与 OB 的长度。',
    [R('AB 倾角',-30,30,15,'°',5)],(a,show)=>{
      const O=[108,115],T=[108,61],A=polar(T,82,a+180),B=polar(T,82,a);
      return [circle(O,54)+triangle(A,O,B)+seg(O,T,ochre)+tick(A,T)+tick(T,B)+
        point(O,'O',0,17)+point(T,'T',0,-13)+pin(0,B,1.3,true)+
        (a===0&&show?right(O,T,B):'')+mini('OA ≈ '+fmt(dist(A,O)/10),'OB ≈ '+fmt(dist(O,B)/10),a?'两腰不等':'两腰相等'),
        'T 始终是 AB 中点。倾角 '+a+'°。',
        '若 OA ＝ OB，O 位于 AB 的垂直平分线上。T 是中点且 O ≠ T，所以 OT ⟂ AB。T 又在圆上，故 AB 为切线。'];
    });
  add('math.locate-both-tangencies-across-a-perpendicular-traverse','two-touches','过同一直线两次相切','半径 3 cm，初始圆心距直线 8 cm。拖动圆心穿过直线。蓝线固定，浅色圆标出两个相切位置。',
    [R('累计路程',0,15,5,'cm',.5)],(v,show)=>{
      const x=71+14*v,y=85,h=Math.abs(8-v);
      return [l(183,10,183,158,blue,3)+(show?circle([141,y],42,grid)+circle([225,y],42,grid):'')+
        circle([x,y],42,jade,2.3,'#92d7b944')+l(71,y,x,y,ochre,1.4,'4 3')+pin(0,[x,y],14)+
        t(180,154,'垂距 '+h+' cm',ink,14)+band(h===3?'恰好相切':h>3?'相离':'与直线有两个交点'),
        '累计行程 '+v+' cm，垂距为 |8 − '+v+'| cm。',
        '解 |8 − s| ＝ 3，得到 5 cm 和 11 cm。两处相切位置间的路程为直径，匀速时可用速度乘时间差求它。'];
    });
  add('math.locate-the-center-of-a-circular-paper-disk-with-two-right-angle-placements','set-square','用直角尺找纸片圆心','两次作图都让直角顶点贴在圆周上。转动第二次得到的直径，观察两条蓝绿线什么时候无法唯一定位交点。',
    [R('第二条直径转角',0,150,60,'°',15)],(a,show)=>{
      const P=dp(187),A=dp(a),B=dp(180+a);
      return [circle(o,rr)+seg(dp(0),dp(180),blue,3)+seg(A,B,jade,3)+wire([A,P,B],ochre)+right(A,P,B)+
        point(P,'P',-7,-13)+move('tip',A)+(a&&show?point(o,'O',0,16):'')+mini('∠APB ＝ 90°','转角 '+a+'°',a?'交点唯一':'两条线重合'),
        a?'两次取到不同的直径。':'第二次仍得到同一直径。',
        '直角顶点位于圆上且两边再交圆，所对的弦必为直径。两条不同直径交于圆心。重复同一条线，无法仅凭交点定位。'];
    },(_,x,y)=>[aim(o,[x,y])]);
  add('math.maximize-a-fixed-goal-angle-on-a-parallel-line-by-a-tangent-reference-circle','goal-angle','沿平行路线寻找最大射门角','两根门柱在 (−2, 0) 与 (6, 0)。拖动 P 沿 y＝4 移动。展开论证时，参考圆经过门柱并与路线相切。',
    [R('P 的横坐标',-5,9,5,'',.25)],(x,show)=>{
      const A=[104,100],B=[256,100],P=[180+19*(x-2),24],u=angle(A,P,B);
      const gate=b(104,100,152,19,'#ffffffaf',1,'#5f9391',1.2)+
        r(18,j=>l(106+j*8.65,101,106+j*8.65,119,'#9dbeb7',.7))+
        r(3,j=>l(104,104+j*5,256,104+j*5,'#9dbeb7',.7));
      const ray=x===2?right(A,P,B,17,ochre):arc(P,21,aim(P,B),u,ochre,2.4);
      return [b(6,6,348,188,'#d8edde',10)+r(6,i=>b(15+i*58,6,28,188,'#bedec14d',1))+
        b(15,12,330,175,'none',5,paper,1.5)+b(69,13,222,87,'none',0,paper,1.4)+
        (show?circle([180,100],76,jade,2)+l(180,24,180,100,teal,1.6,'4 3')+
          (Math.abs(x-2)>1.5?point([180,24],'Q',0,18,jade):''):'')+
        l(18,24,342,24,jade,1.7)+poly([A,P,B],'#5593cd29',blue,2.1)+gate+
        l(104,100,256,100,ink,3)+ray+d(...A,4,paper,ink,2)+d(...B,4,paper,ink,2)+
        t(93,114,'A',ink,14)+t(267,114,'B',ink,14)+t(P[0]+(x<2?17:-17),18,'P',ink,13)+
        pin(0,P,19)+pill(180,146,126,(x===2?'最大视角 ':'视角约 ')+fmt(u,1)+'°',ink),

        'P ('+x+', 4)，∠APB ≈ '+fmt(u,1)+'°。',
        '门柱中点是 (2, 0)，以 AB 为直径的圆恰在 (2, 4) 与路线相切。切点所见为直角，其余点在圆外，所见为锐角。最大值为 90°。'];
    });
  add('math.prove-the-radius-to-the-tangent-point-perpendicular-by-uniqueness-of-contact','foot-contradiction','让垂足偏离已知交点',
    '固定圆周点 T，拖动右端把手使过 T 的直线转动。H 为垂足，橙点为另一个交点。若 H 不在 T 处，会发生什么？',
    [R('离切线的转角',0,50,25,'°',5)],(a,show)=>{
      const O=[113,111],T=[113,56],U=polar(T,82,a),V=polar(T,68,180+a),H=foot(O,T,U),Q=mid(T,H,2);
      return [circle(O,55)+seg(V,U,jade)+seg(O,T,ink)+seg(O,H,ochre)+right(O,H,U)+
        point(T,'T',-10,-9)+point(O,'O',0,17)+pin(0,U,1.25,true)+(show&&a?d(...Q,5,orange):'')+
        mini('OT ＝ 5','OH ≈ '+fmt(5*cos(a)),a?'H 与 T 不同':'H 与 T 重合'),
        '圆心垂距'+(a?'小于':'等于')+'半径。'+(a?'展开可见另一个交点。':'此时只有一个交点。'),
        '假设相切却有 H ≠ T。直角三角形 OHT 中 OH ＜ OT ＝ r，直线应有两个交点，与相切矛盾。因此 H 就是 T。'];
    });
  add('math.relate-the-angle-between-two-tangents-to-the-central-angle-at-their-contact-points','supplement','两条切线夹角为什么不是圆心角的一半？',
    '拖动外点改变两切线夹角。每个切点都有一个直角，检查四边形内角和。',
    [R('较小圆心角',60,144,124,'°',2)],(a,show)=>{
      const R=44,O=[76,100],h=R/cos(a/2),{A,B,P,art}=tangents(O,R,h,true);
      return [art+arc(O,20,-a/2,a,ochre)+arc(P,19,90+a/2,180-a,red)+move('P',P)+
        t(277,36,'圆心角 '+a+'°',blue,15)+t(276,78,'两直角 180°',ink,14)+
        t(276,152,show?'切线角 '+(180-a)+'°':'剩余角是多少？',jade,14),
        '较小圆心角为 '+a+'°。四边形的另外两个角各为 90°。',
        '同一外点的两条切线与半径构成凸四边形。两切线夹角 ＝ 360° − 180° − '+a+'° ＝ '+(180-a)+'°。'];
    },(_,x)=>[2*deg(Math.acos(Math.min(1,44/Math.max(44,x-76))))]);


  const incenter=(A,B,D)=>{
    const sides=[dist(B,D),dist(D,A),dist(A,B)],sum=sides.reduce((a,b)=>a+b);
    return [0,1].map(i=>[A,B,D].reduce((v,a,j)=>v+a[i]*sides[j],0)/sum);
  };
  const flats=(O,A,B,D)=>[foot(O,A,B),foot(O,B,D),foot(O,D,A)];
  const sceneTri=(A,B,D)=>triangle(A,B,D)+point(A,'A',0,-9)+point(B,'B',-10,12)+point(D,'C',10,12);
  const perpFoot=(P,A,B)=>{
    const H=foot(P,A,B);return seg(P,H,ochre,1.8)+right(P,H,A,6);
  };
  const incircle=(A,B,D,legs=true)=>{
    const I=incenter(A,B,D),h=dist(I,foot(I,A,B));
    return circle(I,h,blue)+(legs?perpFoot(I,A,B)+perpFoot(I,B,D)+perpFoot(I,D,A):'')+point(I,'I',10,-6);
  };
  add('math.solve-triangle-side-contact-segments-using-its-three-equal-tangent-pairs','tangent-parts','三组等切线段，能拼成三角形吗？','试着改变 BC。由同一顶点引出的两段切线等长。若三边不能围出三角形，图中改画三条独立线段。',
    [C('AB 与 CA',['9 和 11','4 和 5']),R('BC',4,12,10)],(k,a,show)=>{
      const c=k?4:9,B=k?5:11,s=(a+B+c)/2,ok=a<B+c,u=(sq(c)+sq(a)-sq(B))/(2*a);
      const P=[66,140],Q=[66+12*a,140],A=[66+12*u,140-12*rt(Math.max(0,sq(c)-sq(u)))];
      return [
        (ok?sceneTri(A,P,Q)+incircle(A,P,Q,show)+
          (show?seg(A,foot(incenter(A,P,Q),A,P),red,3)+seg(A,foot(incenter(A,P,Q),A,Q),red,3):''):
          [c,B,a].map((v,i)=>l(87,27+i*49,87+14*v,27+i*49,i===2?red:jade,4)+t(53,32+i*49,['AB','CA','BC'][i],ink,14)).join(''))+
        t(298,66,ok?'半周长':'无法围成',ink,14)+t(298,102,ok?s:'三角形',ok?blue:red,16)+rail(1,a,4,12,176),
        'AB ＝ '+c+'，BC ＝ '+a+'，CA ＝ '+B+'。',
        ok?'把同一顶点的切线长记为 x、y、z，则 x ＋ y ＝ AB，y ＋ z ＝ BC，z ＋ x ＝ CA。半周长减 BC，得 x ＝ '+fmt(s-a)+'。':
        'AB ＋ CA ≤ BC，三角形不存在。不能把代数式 '+fmt(s-a)+' 当成切线段长度。'];
    });
  add('math.tangent-square-fallacy','right-vertex','直角究竟在哪个顶点？','点击三边记录切换作图。A 在圆周上，待证直线是 AB。展开后直角符号会出现在实际的直角处。',
    [C('OA、AB、OB',['5、12、13','3、5、4'])],(k,show)=>{
      const O=k?[96,99]:[70,139],A=k?[96,42]:[113,139],B=k?[172,99]:[113,35.8];
      return [tap(0,1-k,circle(O,k?57:43)+triangle(O,A,B)+seg(A,B,ochre,3))+
        point(O,'O',-14,5)+point(A,'A',14,6)+point(B,'B',14,5)+
        (show?(k?right(A,O,B):right(O,A,B)):'')+tap(0,1-k,b(12,16,190,165,'transparent'))+mini(k?'3² ＋ 4²':'5² ＋ 12²',k?'＝ 5²':'＝ 13²',show?(k?'直角在 O':'直角在 A'):'最长边是哪条？'),
        k?'AB 最长，直角在它的对面。':'OB 最长，直角在它的对面。',
        k?'OA ⟂ OB，只能得到 O 处为直角。不能据此判断 AB 在 A 处相切。':'由勾股定理逆定理，OA ⟂ AB，且 A 在圆上，所以 AB 是切线。'];
    });
  const symTriangle=(h,x=116,y=139,a=60)=>{
    const A=[x,y-h],B=[x-a,y],D=[x+a,y],O=[x,y+(a*a-h*h)/(2*h)];
    return {A,B,D,O,I:incenter(A,B,D)};
  };
  add('math.distinguish-incenter-and-circumcenter-by-equidistance-target-and-construction','two-centres','重合的圆心对应同一个圆吗？',
    '比较等边三角形与一般等腰三角形。蓝色外接圆过三个顶点，橙色内切圆与三边相切。点击图切换三角形。',
    [C('三角形',['等边','一般等腰']),C('看圆',['两圆','外接圆','内切圆'])],(k,m,show)=>{
      const {A,B,D,I,O}=symTriangle(k?71:58*rt(3),105,132,58),R=dist(A,O),v=dist(I,foot(I,B,D));
      return [tap(0,1-k,sceneTri(A,B,D)+(m!==2?circle(O,R,blue)+d(...O,4,blue):'')+
        (m!==1?circle(I,v,ochre)+d(...I,3,ochre):''))+
        (show?seg(O,B,blue)+seg(I,foot(I,A,D),ochre):'')+mini('外半径 '+fmt(R/10),'内半径 '+fmt(v/10),k?'两心分开':'两心重合'),
        '外心到顶点等距，内心到边等距。图中同一单位。',
        '等边时内心与外心重合，外接圆半径却是内切圆的两倍。一般三角形两圆心也可不同。'];
    });
  add('math.bnu-eight-lower-roads','three-roads','选址要靠近路口还是道路？','三个路口围出三角形。点选目标，拖动上方路口。比较垂直于道路的线段与直达路口的线段。',
    [R('上方路口高度',7,12,10,'格'),C('等距目标',['三条路','三个路口'])],(h,k,show)=>{
      const {A,B,D,O,I}=symTriangle(h*10),P=k?O:I,points=k?[A,B,D]:flats(I,A,B,D);
      return [poly([A,B,D],mint,'#6e888d',6)+[A,B,D].map(q=>d(...q,6,ink)).join('')+
        points.map(q=>seg(P,q,ochre)).join('')+point(P,k?'O':'I',12,-6)+pin(0,A,-10,true)+
        (show?(k?seg(O,mid(A,D),blue):seg(I,B,blue)):'')+
        mini('等距点到目标',fmt(dist(P,points[0])/10)+' 格',k?'外心':'内心'),
        '选取'+(k?'三个固定顶点。':'到三条边的最短距离。'),
        k?'到两个路口等距的点在它们连线的垂直平分线上。取两条中垂线交点即得外心。':
        '到道路的距离按垂线段量，三边等距的内部点是角平分线交点，即内心。'];
    });
  add('math.classify-a-triangles-circumcenter-position-by-its-largest-angle','where-centre','外心什么时候走到三角形外？','上下拖动顶点。底边长 12 格，设半底 a ＝ 6。展开后观察两条中垂线。圆超出画面时只画定位线。',
    [R('高',4,12,6,'格',.5)],(h,show)=>{
      const {A,B,D,O}=symTriangle(h*9,126,133,54),M=mid(A,B),a=fmt(angle(B,A,D),1);
      return [sceneTri(A,B,D)+l(126,10,126,185,blue,1.5,'4 3')+
        (show?seg(mid(M,O,-.5),mid(M,O,1.8),blue,1.5,'4 3')+wire([A,O,D],ochre):'')+
        point(O,'O',13,5,blue)+pin(0,A,-9,true)+mini('顶角 '+a+'°',h===6?'直角':h<6?'钝角':'锐角',h===6?'外心在底边':h<6?'外心在外部':'外心在内部'),
        '外心到三个顶点的距离相等。当前半底 6，高 '+h+'。',
        '两等腰边的平方和为 2(36 ＋ h²)，底边平方为 144。比较可知 h ＝ 6 时顶角为直角，外心在斜边中点。上下移动顶点可检验其余两种情况。'];
    });
  add('math.derive-inradius-from-triangle-area-and-semiperimeter','area-sum','把三块面积重新相加','拖动顶点改变三角形高度。点选一块，看以边为底、内切圆半径为高的小三角形。三边之和记为 L。',
    [R('三角形高',5,12,8),C('分块',['全部','左边','底边','右边'])],(h,k,show)=>{
      const {A,B,D,I}=symTriangle(10*h),P=[A,B,D],s=6+hyp(6,h),v=h*6/s;
      return [P.map((q,j)=>tap(1,j+1,poly([I,q,P[(j+1)%3]],k===0||k===j+1?[sky,mint,ivory][j]:paper,ink,1.4))).join('')+
        (show?incircle(A,B,D):'')+pin(0,A,-10,true)+mini('L ≈ '+fmt(2*s),'r ≈ '+fmt(v),'总面积 '+h*6),
        '共同的高为 r。'+(k?'所选小三角形面积约 '+fmt(v*(k===2?12:s-6)/2)+'。':'三块恰好覆盖原三角形。'),
        '三块面积之和 S ＝ (AB ＋ BC ＋ CA)r/2 ＝ Lr/2。用整周长要除以 2，反过来 r ＝ 2S/L。'];
    });
  add('math.incircle-offset-card','which-radius','从内心到哪里才是半径？','D 为内心 I 到边的垂足。点选 ID 或 IA 作圆，比较圆会不会越过三角形边。图中只放大一个角。',
    [C('数据',['IA=10，AD=8','IA=8，ID=3']),C('圆规开口',['ID','IA'])],(k,q,show)=>{
      const a=k?8:10,h=k?3:6,v=rt(a*a-h*h),I=[127,97],D=[127,97+7*h],A=[127-7*v,D[1]];
      const B=polar(A,85,-2*deg(Math.asin(h/a)));
      return [circle(I,7*(q?a:h),q?red:jade)+wire([B,A,[218,D[1]]])+seg(A,I,blue)+seg(I,D,ochre,2.5)+
        right(I,D,A)+point(I,'I',8,-8)+point(D,'D',0,17)+point(A,'A',-13,6)+
        tap(1,1-q,b(41,11,160,172,'transparent'))+mini('IA ＝ '+a,'ID ＝ '+h,q?'开口过大':'开口正确'),
        '圆规开口 '+(q?a:h)+'。IA 是角平分线的一段。',
        '内切圆半径是到边的垂距 ID。'+(k?'已给 ID ＝ 3。':'ID ＝ √(10² − 8²) ＝ 6。')+'用 IA 会多出 '+(a-h)+'。'];
    });
  const baseTri=(v=5)=>[[55+20*v,31],[55,142],[255,142]];
  add('math.triangle-centroid-divides-median-two-to-one-from-vertex','two-to-one','从哪一端量三分之二？','AD 是中线，沿中线移动标记。把长度分成三份，从顶点 A 和中点 D 两端分别量。',
    [R('从 A 量的份数',0,3,1,'份'),R('中线全长',9,24,21,'cm',3)],(n,a,show)=>{
      const A=[92,23],B=[27,163],D=[211,163],M=mid(B,D),P=mid(A,M,n/3);
      return [sceneTri(A,B,D)+seg(A,M)+tick(B,M)+tick(M,D)+point(M,'D',0,18)+
        (show?seg(B,mid(A,D),blue)+point(mid(A,M,2/3),'G',17,0):'')+
        pin(0,P,140/3,true)+mini('AD ＝ '+a,'已量 '+a*n/3,'余下 '+a*(3-n)/3),
        '现在从 A 量了 '+n+'/3。'+(n===2?'标记在重心处。':'位置还不在重心。'),
        '重心 G 把中线分成 AG ∶ GD ＝ 2 ∶ 1。所以从 A 量 '+(2*a/3)+' cm，从 D 量 '+a/3+' cm。'];
    });
  add('math.check-if-a-sheet-can-balance-at-a-marked-point','support','把唯一支点移到重心正下方','俯视均匀矩形薄板。以左下角为原点，拖动金色支点。展开核验可画出两条对角线。',
    [R('支点横坐标',0,18,5,'cm'),R('支点纵坐标',0,10,1,'cm')],(x,y,show)=>{
      const S=[26+11*x,153-11*y],G=[125,98],u=hyp(x-9,y-5);
      return [b(26,43,198,110,mint,2,jade)+r(19,i=>l(26+11*i,151,26+11*i,157,ink,1))+
        (show?l(26,43,224,153,blue)+l(224,43,26,153,blue):'')+
        seg(G,S,ochre,2,'4 3')+point(G,'G',0,-12)+move('S',S)+mini('薄板 18 × 10','距离 '+fmt(u),u?'尚有偏离':'投影重合'),
        '支点 ('+x+', '+y+')。重心的投影在两条对角线的交点。',
        '点支承平衡要求支持力与重力共线。目标为 (9, 5)，最短移动距离 √(('+x+' − 9)² ＋ ('+y+' − 5)²) ≈ '+fmt(u)+' cm。'];
    },(_,x,y)=>[(x-26)/11,(153-y)/11]);
  add('math.judge-centroid-agreement-using-a-planned-tolerance','tolerance','有误差就不算吻合吗？','图示放大了四次支点记录，中心是作图重心。拖动容许误差半径，边界也算在内。',
    [R('容许误差',0,5,2,'mm',.5)],(v,show)=>{
      const e=[1,2,4,1],n=e.filter(x=>x<=v).length;
      return [circle(o,15*v,jade,1.4,'#cce9dc78')+point(o)+e.map((x,j)=>d(...dp(-135+j*90,x*15),5,x<=v?jade:ochre)).join('')+
        pin(0,[105+15*v,96],15)+mini('误差 1、2、4、1','吻合 '+n+' 次','以毫米计'),
        '误差不超过 '+v+' mm 的记录计为吻合。',
        '逐个检查距离是否小于或等于阈值，得到 '+n+' 次。测量只支持约定误差内吻合，不能断言测得的位置绝对无误。'];
    });
  add('math.triangle-median-goes-from-vertex-to-opposite-midpoint','median','端点在线段上还是延长线上？','沿底边所在直线拖动 D。先确定它在 BC 的范围内，再检验 BD 和 DC。',
    [R('D 到 B 的有向距离',-1,13,5)],(v,show)=>{
      const A=[97,31],B=[45,127],D=[245,127],X=[45+20*v,127];
      return [l(11,127,340,127,blue,1.4,'4 4')+sceneTri(A,B,D)+seg(A,X,ochre,3)+pin(0,X,20)+
        t(X[0],106,'D',ochre,14)+(show?seg(A,mid(B,D),blue,1.7,'4 3'):'')+
        band('BD ＝ '+Math.abs(v)+'　DC ＝ '+Math.abs(10-v)),
        'D '+(v<0||v>10?'在延长线上。':v===5?'是 BC 中点。':'尚未平分 BC。'),
        '中线连接一个顶点和对边中点。BC 长 10，所以必须有 BD ＝ DC ＝ 5，且 D 在 BC 上。'];
    });
  add('math.triangle-median-splits-area-by-shared-perpendicular-height','median-area','只移动分点，面积比怎么变？','拖动底边上的 D，观察两个面积。设原三角形面积 38 cm²，图按同一比例表示两块所占份额。',
    [R('BD 占 BC',10,90,50,'%',5)],(n,show)=>{
      const [A,B,D]=baseTri(3),X=mid(B,D,n/100),H=foot(A,B,D);
      return [poly([A,B,X],mint,jade)+poly([A,X,D],sky,blue)+point(A,'A')+point(B,'B',-11,7)+point(D,'C',13,5)+
        (show?seg(A,H,ochre,1.6,'4 3')+right(A,H,B):'')+pin(0,X,2)+
        t(299,57,fmt(.38*n),jade,16)+t(299,111,fmt(38-.38*n),blue,16)+band('底边比例 '+n+' ∶ '+(100-n)),
        '两块面积分别为 '+fmt(.38*n)+' 和 '+fmt(38-.38*n)+' cm²。',
        '共用从 A 到直线 BC 的高，所以面积比等于底边比。面积相等当且仅当 D 是中点，每块 19 cm²。'];
    });


  // Coordinate charts. Each curve is sampled only in its stated domain.
  // The plotted segments are clipped against chart coordinates. Calculations
  // use the expressions themselves, not intersections of rendered pixels.
  function plot(x0,x1,y0,y1,xname='x',yname='y'){
    const sx=300/(x1-x0),sy=118/(y1-y0);
    const X=v=>31+(v-x0)*sx,Y=v=>138-(v-y0)*sy,Q=(u,v)=>[X(u),Y(v)];
    const zv=Math.min(y1,Math.max(y0,0)),zu=Math.min(x1,Math.max(x0,0));
    const base=b(31,20,300,118,'#ffffffe8',2)+
      r(11,i=>l(31+i*30,20,31+i*30,138,light,1))+
      r(6,i=>l(31,20+i*23.6,331,20+i*23.6,light,1))+
      l(31,Y(zv),331,Y(zv),ink,1.6)+l(X(zu),20,X(zu),138,ink,1.6)+
      t(336,154,xname,ink,12)+t(18,14,yname,ink,12)+
      t(13,33,y1,ink,12)+t(13,136,y0,ink,12)+
      t(42,154,x0,ink,12)+t(300,154,x1,ink,12)+
      (x0<0&&x1>0&&X(0)>68&&X(0)<277?t(X(0),154,'0',ink,12):'');
    function graph(fn,c=blue,min=x0,max=x1,w=2.3){
      const pts=[];let path='';
      const end=()=>{if(pts.length>1)path+=wire(pts,c,w);pts.length=0;};
      for(let j=0;j<=150;j++){
        const x=min+(max-min)*j/150,v=fn(x);
        if(v<y0||v>y1||!Number.isFinite(v))end();
        else pts.push(Q(x,v));
      }
      end();return path;
    }
    const hor=(v,c=ochre)=>l(31,Y(v),331,Y(v),c,1.8,'5 3');
    const ver=(v,c=teal)=>l(X(v),20,X(v),138,c,1.8,'5 3');
    const pt=(v,z,c=ink)=>d(X(v),Y(z),4.5,c,paper,1);
    const hit=(i,x,y,vertical=false)=>pin(i,Q(x,y),vertical?-sy:sx,vertical);
    return {sx,sy,X,Y,Q,base,graph,hor,ver,pt,hit};
  }
  const sumRoots=(v,center=0)=>{
    if(v<0)return [];
    return v?[center-rt(v),center+rt(v)]:[center];
  };
  const coords=a=>a.length?a.map(n=>fmt(n)).join('，'):'无';
  add('math.use-an-equal-height-pair-to-audit-a-quadratic-table','mirror-table','用等高点修复数表','已核实 f(1)＝f(5)＝9 和 f(0)＝4。拖动横坐标，看哪一列和它等高。白色空格是待补的记录。',
    [R('横坐标',0,6,0)],(x,show)=>{
      const a=plot(-1,7,-4,14),f=u=>13-sq(u-3);
      return [a.base+a.graph(f)+a.ver(3)+a.hor(f(x))+a.pt(6-x,f(x),jade)+a.hit(0,x,f(x))+
        band('x ＝ '+x+'　对应 '+(6-x)+'　高度 '+(show||x>0&&x<6?f(x):'□')),
        '两个可信的等高点横坐标为 1、5。它们的中点确定了对称轴。',
        '对称轴 x ＝ (1 ＋ 5)/2 ＝ 3。对应输入之和为 6，所以 f(6) ＝ f(0) ＝ 4。每一对记录都可按这个关系复查。'];
    });
  add('math.bracket-a-quadratic-zero-with-opposite-signs-and-refine-its-interval','bracket','用异号区间夹住一个根','以 f(x)＝x²＋2x−5 为例，先看 1 和 2 两端。每拖进一格，计算中点并保留两端异号的半区间。',
    [R('二分次数',0,7,1,'次')],(n,show)=>{
      const f=x=>x*x+2*x-5;let u=1,v=2;
      for(let i=0;i<n;i++){const m=(u+v)/2;if(f(m)<0)u=m;else v=m;}
      const a=plot(0,3,-6,10),m=(u+v)/2;
      return [a.base+b(a.X(u),20,a.sx*(v-u),118,'#ffd57966',0)+a.graph(f)+a.ver(u)+a.ver(v)+
        a.pt(m,f(m),red)+rail(0,n,0,7,174),
        '当前 ['+fmt(u,5)+', '+fmt(v,5)+']，中点函数值约 '+fmt(f(m),5)+'。',
        '两端异号且抛物线连续，区间内必有零点。当前宽度 1/'+2**n+'，中点误差不超过 '+fmt((v-u)/2,6)+'。同号不能直接排除内部有两个根。'];
    });
  add('math.choose-fountain-radius-by-nonnegative-intercept','fountain','落水点给出半径还是直径？','按图示公式改变喷泉模型。拖动水流上的点从中心走向落水处，比较水平半径和水池直径。',
    [C('轨迹',['8 − 0.5x²','9 − 0.25x²']),R('右侧进度',0,100,65,'%',5)],(k,v,show)=>{
      const R=k?6:4,H=k?9:8,a=plot(-7,7,0,10),f=x=>H*(1-sq(x/R)),x=v*R/100;
      return [a.base+b(31,138,300,6,sky)+a.graph(f,blue,-R,R,3)+a.ver(x)+a.pt(R,0)+a.pt(-R,0)+
        pin(1,a.Q(x,f(x)),a.sx*R/100)+band('距中心 '+fmt(x)+' m · 水高 '+fmt(f(x))+' m'),
        '以中心为原点。左侧只用于展示对称的水流，实际距离取非负值。',
        '令高度为零可得 x² ＝ '+R*R+'。距中心取正根 '+R+' m，因此最小同心圆直径为 '+(2*R)+' m。'];
    });
  add('math.compare-minimum-points-of-two-cables','cable','测钢缆最低点之间的水平间距','桥面作为横轴。拖动第二段钢缆的水平位置，看最低点的投影。各段均为开口向上的顶点式，单位米。',
    [R('右段顶点横坐标',5,10,8,'m'),R('右段最低高度',2,6,5,'m')],(x,h,show)=>{
      const a=plot(-12,14,0,9);
      return [a.base+a.graph(u=>.1*sq(u+6)+4,blue,-12,0)+a.graph(u=>.1*sq(u-x)+h,jade,4,14)+
        a.ver(-6)+a.ver(x)+a.pt(-6,4)+a.hit(0,x,h)+seg(a.Q(-6,.6),a.Q(x,.6),ochre,3)+
        band('两顶点 (−6, 4) 和 ('+x+', '+h+')'),
        '左右两段最低高度各为 4 m 和 '+h+' m。',
        '平方项最小为 0，所以顶点标明最低位置。水平投影间距取横坐标差 '+x+' − (−6) ＝ '+(x+6)+' m，与高差无关。'];
    });
  add('math.compare-parabola-opening-direction-and-width-using-a','width','同尺度看抛物线宽窄','蓝线固定为 y＝4x²。点选另一条抛物线的开口方向，拖动绝对值。比较离横轴 4 个单位处的宽度。',
    [R('|a|',1,6,4),C('开口',['向上','向下'],1)],(v,k,show)=>{
      const a=plot(-3,3,-10,10),z=k?-1:1,h=rt(4/v);
      return [a.base+a.graph(x=>4*x*x,blue)+a.graph(x=>z*v*x*x,red)+
        seg(a.Q(-1,4),a.Q(1,4),blue,3)+seg(a.Q(-h,4*z),a.Q(h,4*z),ochre,3)+rail(0,v,1,6,174),
        '红线 y ＝ '+z*v+'x²。在等高差 4 处，蓝线宽 2，红线宽约 '+fmt(2*h)+'。',
        '同刻度下，横向宽度为 2√(4/|a|)，绝对值越大越窄。只变符号，两图关于 x 轴对称。'];
    });
  add('math.complete-the-square-while-preserving-a-quadratic-functions-output-scale','square-form','配方后，纵坐标还相等吗？',
    '蓝线始终是原函数。切换改写方法，拖动 x 对照同一个输入。两条线重合时，橙色覆盖蓝色。',
    [C('原式',['2x²−8x+9','4x²+8x−3']),C('处理',['保留外因子','只把右边除以系数']),R('输入 x',-1,3,1,'',.25)],(k,wrong,x)=>{
      const A=k?4:2,f=u=>k?4*sq(u+1)-7:2*sq(u-2)+1,g=u=>f(u)/(wrong?A:1),a=plot(-2,4,-10,60);
      return [a.base+a.graph(f)+a.graph(g,ochre)+a.ver(x)+a.pt(x,g(x),ochre)+a.hit(2,x,f(x))+
        band('原值 '+fmt(f(x))+'　改写后 '+fmt(g(x))),
        '原函数的顶点式为 '+(k?'4(x＋1)²−7':'2(x−2)²＋1')+'。',
        '配方是恒等变形。'+(wrong?'只除右边使输出变为原来的 1/'+A+'，改变了函数。':'平方项之外的倍数和补偿项都保留，展开即可还原。')];
    });
  add('math.distinguish-a-vertex-value-from-the-number-of-horizontal-line-intersections','hit-count','水平线在有效范围里碰到几次？','上下拖动水平线，改变目标高度。先按整个抛物线找根，再切换为有起止时刻的模型。',
    [C('范围',['全体实数','0 至 4 秒']),R('目标高度',1,10,7)],(k,h,show)=>{
      const a=plot(-3,6,-2,11),H=k?9:7,u=k?1:2,f=x=>H-sq(x-u),xs=sumRoots(H-h,u),keep=xs.filter(v=>!k||v>=0&&v<=4);
      return [a.base+a.graph(f,grid)+a.graph(f,blue,k?0:-3,k?4:6)+a.hor(h)+a.hit(1,5,h,true)+keep.map(v=>a.pt(v,h,jade)).join('')+
        band('完整图象 '+xs.length+' 次 · 有效 '+keep.length+' 次'),
        '顶点 ('+u+', '+H+')，指定高度 '+h+'。',
        '由 (x − '+u+')² ＝ '+(H-h)+'，完整图象的横坐标约为 '+coords(xs)+'。'+(k?'筛选 0≤x≤4 后保留 '+coords(keep)+'。':'平方不为负，达到顶点高度只有一次。')];
    });
  add('math.falling-table-window','landing-time','落地以后，自动补的数还能用吗？','记录从静止下落的高度 h＝H−5t²，到第一次落地为止。拖动时刻，检查落地以后的代数值。',
    [C('初始高度',['45 m','80 m']),R('经过时间',0,5,4,'s',.5)],(k,x)=>{
      const H=k?80:45,end=k?4:3,f=u=>H-5*u*u,a=plot(0,5,-80,80,'t','h');
      return [a.base+a.graph(f,grid)+a.graph(f,blue,0,end)+a.ver(end)+a.hit(1,x,f(x))+
        band(x>end?'灰段 · 超出有效记录':'蓝段 · 高度 '+fmt(f(x))+' m'),
        '代入 '+x+' s 算出 '+fmt(f(x))+' m。'+(x>end?'这个数不对应实际记录。':'目前还在模型规定范围内。'),
        '令高度为零，取非负解 '+end+' s。有效区间为 0 ≤ t ≤ '+end+'。此后不能再用原式表示下落高度。'];
    });
  add('math.find-a-common-root-of-two-quadratic-equations-by-eliminating-the-squared-term','common-root','同高度就一定是公共根吗？','两条曲线的二次项相同，相减后得到一次式。拖到交点，再看这个高度是不是零。',
    [C('方程组',['有公共根','只有非零交点']),R('候选 x',-2,3,3,'',.5)],(k,x)=>{
      const a=plot(-3,4,-4,12),f=u=>k?u*u-1:u*u-5*u+6,g=u=>k?u*u+u+1:u*u-4*u+3;
      return [a.base+a.graph(f)+a.graph(g,jade)+a.ver(x)+(f(x)<=12?a.pt(x,f(x),blue):'')+(g(x)<=12?a.pt(x,g(x),jade):'')+
        pin(1,a.Q(x,0),a.sx)+band('蓝 '+f(x)+'　绿 '+g(x)+'　差 '+(f(x)-g(x))),
        k?'蓝 x²−1，绿 x²＋x＋1。':'蓝 x²−5x＋6，绿 x²−4x＋3。',
        k?'作差得 −x−2＝0，候选 −2。两式代入都为 3，并非零，故没有公共根。':'作差得 3−x＝0，候选 3。代入两式都为 0，所以 3 是公共根。'];
    });
  add('math.find-parabola-line-intersections-by-equating-their-output-rules','difference','两图交点和差函数零点',
    '抛物线 y＝x²，直线 y＝2x＋b。拖动截距 b，再切换到两函数之差，比较横坐标。',
    [R('截距 b',-3,4,3),C('图层',['两个函数','差函数'])],(z,k,show)=>{
      const a=plot(-3,4,-6,11),xs=sumRoots(1+z,1),f=x=>x*x-2*x-z;
      return [a.base+(k?a.graph(f,jade):a.graph(x=>x*x)+a.graph(x=>2*x+z,ochre))+
        xs.map(x=>a.ver(x)+a.pt(x,k?0:x*x,red)).join('')+pin(0,a.Q(0,k?-z:z),k?a.sy:-a.sy,true)+
        band('交点个数 '+xs.length+' · x ≈ '+coords(xs)),
        '差函数 y ＝ (x−1)² − ('+(1+z)+')。两式相等正是差函数为零。',
        '解 (x−1)² ＝ '+(z+1)+'。'+(xs.length?'原图交点为 '+xs.map(u=>'('+fmt(u)+', '+fmt(u*u)+')').join(' 和 ')+'。':'右边为负，两图没有交点。')];
    });
  add('math.fit-a-quadratic-model-with-an-origin-on-the-known-symmetry-axis','origin','让纵轴穿过拱顶','固定拱顶和地面，只移动纵坐标轴。蓝色拱形在原坐标中满足 y＝9−x²。观察轴移到拱顶时如何列式。',
    [R('新原点原横坐标',-2,2,1)],(v,show)=>{
      const a=plot(-4,4,0,10),f=x=>9-x*x;
      return [a.base+a.graph(f,blue,-3,3)+a.ver(v,red)+a.pt(1,8)+a.pt(3,0)+a.hit(0,v,0)+
        band('新横坐标 u · 顶点 ('+(-v)+', 9)'),
        '新纵轴用红线标出。把 x ＝ u ＋ ('+v+') 代入，得 y＝9−(u＋('+v+'))²。',
        '原点在对称轴上时，一次项消失。将 (1,8)、(3,0) 代入 y＝au²＋c，作差得 a＝−1，再代回得 c＝9。'];
    });
  add('math.identify-a-return-time-separately-from-the-start-time-in-a-height-model','return','“开始之后”应选哪一个时刻？','高度 h＝9t−3t²，仅取 0 到 3 秒。改变目标高度，再点击第一次或第二次经过的位置。',
    [R('目标高度',0,6,0,'m'),C('标记',['较早','较晚'],1)],(h,k)=>{
      const a=plot(0,3,0,8,'t','h'),xs=sumRoots(2.25-h/3,1.5);
      return [a.base+a.graph(t=>9*t-3*t*t)+a.hor(h)+xs.map((v,i)=>tap(1,i,d(...a.Q(v,h),i===k?8:5,i===k?ochre:teal))).join('')+
        pin(0,a.Q(1.5,h),-a.sy,true)+band('当前时刻约 '+fmt(xs[k])+' s'),
        '在整个时段内，高度 '+h+' m 对应 '+coords(xs)+' 秒。',
        h?'由对称轴 t＝1.5 得两时刻之和为 3 秒。第二次经过选晚的那个。':'方程 3t(3−t)＝0 得 0 和 3。开始之后回到起始高度，只能取 3 秒。'];
    });
  add('math.locate-both-axis-intercepts-of-a-quadratic-graph-with-the-correct-coordinate-zero','axis-hits','哪一个坐标应当置零？',
    '图线 y＝x²−c。拖动纵轴截点，点选要找的坐标轴。观察图线经过原点时，有几个不同的交点。',
    [R('常数 c',0,9,9),C('查看',['横轴','纵轴','两轴'],2)],(c,k)=>{
      const a=plot(-4,4,-10,8),xs=sumRoots(c);
      return [a.base+a.graph(x=>x*x-c)+(k!==1?xs.map(x=>a.pt(x,0,red)).join(''):'')+
        (k!==0?a.pt(0,-c,jade):'')+pin(0,a.Q(0,-c),a.sy,true)+
        band(k===0?'令 y＝0':k===1?'令 x＝0':'不同交点共 '+(c?3:1)+' 个'),
        '纵轴交点 (0, '+(-c)+')，横轴交点的 x 约为 '+coords(xs)+'。',
        c?'令 x＝0 得 (0, −'+c+')。令 y＝0 得 x＝±√'+c+'。':'c 为零时纵轴交点和横轴交点都是原点，只算一个不同的点。'];
    });
  add('math.locate-peak-time-and-height-of-a-bounded-trajectory-model','peak-window','最高点在拍摄时段里吗？',
    '模拟记录 h＝−2(t−3)²＋12。拖动摄像机结束时刻。蓝色为有效记录，浅灰色为未记录的部分。',
    [R('结束时刻',1,5,2,'s',.5)],(v,show)=>{
      const a=plot(0,5,-8,14,'t','h'),f=t=>12-2*sq(t-3),u=Math.min(3,v);
      return [a.base+a.graph(f,grid)+a.graph(f,blue,0,v)+a.ver(v)+a.hit(0,v,f(v))+
        (show?a.pt(u,f(u),red):'')+band('时段 0 到 '+v+' 秒 · 终点高 '+f(v)),
        '抛物线顶点为 (3, 12)。记录的最高点要在有效时段中找。',
        '平方项越小高度越大。'+(v<3?'结束时尚未到顶点，':'区间含有顶点，')+'最高出现在 '+u+' 秒，高度为 '+f(u)+'。'];
    });
  add('math.locate-the-monotone-branches-on-either-side-of-a-parabola-axis','branches','沿横轴正方向读变化','先选开口，再拖动观察点。橙色短段标出从当前 x 到右边一个小步长的变化。',
    [C('图象',['(x＋3)²','4−(x−1)²']),R('相对轴的位置',-2,2,-1,'',.5)],(k,u)=>{
      const h=k?1:-3,f=x=>k?4-sq(x-h):sq(x-h),x=h+u,a=plot(h-3,h+3,-5,9);
      return [a.base+a.graph(f)+a.ver(h)+arrow(a.Q(x,f(x)),a.Q(x+.5,f(x+.5)),ochre,3)+
        a.hit(1,x,f(x))+band('x ＝ '+x+'　右移 0.5　高度变化 '+fmt(f(x+.5)-f(x))),
        '对称轴 x＝'+h+'。从左向右读，当前点在轴'+(u<0?'左侧。':u>0?'右侧。':'上。'),
        k?'开口向下，左支递增，右支递减。观察 0 到 3 时先增后减。':'开口向上，左支递减，右支递增。越靠近 x＝−3，平方越小。'];
    });
  add('math.match-the-discriminant-to-crossing-touching-or-missing-the-x-axis','discriminant','拖动顶点，判别式如何变化？',
    '函数 y＝a(x−1)²＋k，a 只取 ±1。拖动顶点改变 k。比较横轴交点数与 Δ 的符号。',
    [R('顶点高度 k',-4,4,0),C('a',['1','−1'])],(h,k)=>{
      const a=plot(-3,5,-7,7),s=k?-1:1,xs=sumRoots(-h*s,1);
      return [a.base+a.graph(x=>s*sq(x-1)+h)+xs.map(x=>a.pt(x,0,red)).join('')+
        a.hit(0,1,h,true)+band('Δ ＝ '+(-4*s*h)+' · '+xs.length+' 个不同交点'),
        ['图象不与横轴相交。','顶点与横轴相切。','图象穿过横轴两次。'][xs.length],
        '展开得 Δ＝−4ak。'+(xs.length===0?'无实根，图线整体在横轴'+(k?'下方。':'上方。'):xs.length===1?'只有一个不同实根 x＝1。':'两实根约为 '+coords(xs)+'。')];
    });


  add('math.parabola-point-constraints','odd-part','成对输入怎样单独找出 b？',
    '固定 y＝x²＋bx＋5。拖动一对关于纵轴对称的输入，读取两点纵坐标，观察相减后哪些项消去。',
    [R('正输入 u',1,3,2,'',.5),R('一次项 b',-2,2,2)],(u,b,show)=>{
      const a=plot(-3.5,3.5,0,21),f=x=>x*x+b*x+5;
      return [a.base+a.graph(f)+a.ver(-u)+a.ver(u)+a.pt(-u,f(-u),red)+a.hit(0,u,f(u))+
        band('f(−u) ＝ '+f(-u)+'　f(u) ＝ '+f(u)),
        '纵轴交点给出 c＝5。两点纵坐标之差为 '+(f(u)-f(-u))+'。',
        'f(u) − f(−u) ＝ 2bu，因为平方项和常数项相同。故 b ＝ '+(2*b*u)+' ÷ '+(2*u)+' ＝ '+b+'。这一步无需事先知道 a 和 c。'];
    });
  add('math.plot-the-base-parabola-using-symmetric-sample-pairs','even-points','补齐抛物线的另一半',
    '蓝线画出 x≥0 的一半。拖动金点，猜想对侧点坐标，再展开核验看它落在何处。',
    [R('横坐标',0,3,3,'',.5),C('a',['1','2'],1)],(x,k,show)=>{
      const a=plot(-4,4,0,20),f=u=>(1+k)*u*u;
      return [a.base+a.graph(f,blue,0,4)+(show?a.graph(f,teal,-4,0)+a.pt(-x,f(x),red)+seg(a.Q(x,f(x)),a.Q(-x,f(x)),ochre,1.5,'4 3'):'')+
        a.hit(0,x,f(x))+band('已知点 ('+x+', '+f(x)+')'),
        'y＝'+(1+k)+'x²。横坐标取相反数，纵坐标怎样变？',
        '因为 (−x)² ＝ x²，对应点为 ('+(-x)+', '+f(x)+')。'+(x?'两点关于纵轴对称。':'原点和自己的对称点重合。')];
    });
  add('math.quadratic-b-change-fixed-crossing','b-only','只改一次项，两图在哪里交换上下？',
    '拖动竖线，同一横坐标上比较蓝、绿两点。两条抛物线只有一次项系数不同。',
    [R('横坐标',-2,2,1,'',.25),C('两函数',['x²＋2x−4 与 x²−3x−4','−2x²＋5x＋1 与 −2x²＋x＋1'])],(x,k)=>{
      const a=plot(-3,3,-18,10),f=t=>k?-2*t*t+5*t+1:t*t+2*t-4,g=t=>k?-2*t*t+t+1:t*t-3*t-4;
      return [a.base+a.graph(f)+a.graph(g,jade)+a.ver(x)+seg(a.Q(x,f(x)),a.Q(x,g(x)),ochre,3)+
        a.pt(x,f(x),blue)+a.pt(x,g(x),jade)+pin(0,a.Q(x,-11),a.sx)+
        band('蓝减绿 ＝ '+(k?4:5)+'x ＝ '+fmt(f(x)-g(x))),
        x?'当前'+(x>0?'蓝线较高。':'绿线较高。'):'两线经过同一个纵轴截点。',
        '作差消去二次项、常数项，只剩 '+(k?4:5)+'x。公共点是 (0, '+(k?1:-4)+')。x 变号，纵坐标差也变号。'];
    });
  add('math.quadratic-level-width','horizontal-width','在同一高度量抛物线的宽度',
    '拖动水平线，量左右交点的横坐标差。切换开口系数，比较同高度下的宽度。',
    [R('高度',0,18,18),C('抛物线',['2x²','0.75x²'])],(h,k,show)=>{
      const a=plot(-6,6,0,20),u=k?.75:2,m=rt(h/u);
      return [a.base+a.graph(x=>u*x*x)+seg(a.Q(-m,h),a.Q(m,h),ochre,3)+a.pt(m,h)+a.pt(-m,h)+
        a.hit(0,0,h,true)+band('左 '+fmt(-m)+'　右 '+fmt(m)+'　宽约 '+fmt(2*m)),
        '横坐标关于 0 对称，半宽约为 '+fmt(m)+'。',
        h?'由 y＝ax² 及半宽 x＝√(y/a)，得到宽 2√(y/a)。反求 a 用高度除以半宽的平方。':'水平线经过顶点，宽度为零。单靠顶点不能反求开口系数。'];
    });
  add('math.quadratic-vertex','vertex-value','括号里的符号和顶点位置',
    '移动顶点的横坐标，选择开口方向。比较方括号内的平方项何时最小，以及它乘上负数后的影响。',
    [R('顶点横坐标 h',-4,4,-4),C('函数',['2(x−h)²−5','−(x−h)²＋7'])],(x,k)=>{
      const a=plot(-6,6,-8,10),H=k?7:-5;
      return [a.base+a.graph(u=>(k?-1:2)*sq(u-x)+H)+a.ver(x)+a.hit(0,x,H)+
        band((k?'最大值 ':'最小值 ')+H+' · x＝'+x),
        '顶点为 ('+x+', '+H+')。平方项在 x＝'+x+' 时为零。',
        '解 x−h＝0 得 x＝h。'+(k?'平方项乘负数后不大于零，故取最大值 7。':'平方项乘正数后不小于零，故取最小值 −5。')];
    });
  add('math.read-quadratic-coefficient-signs-from-the-axis-and-vertical-intercept','signs','由开口、轴和截距反查三个系数',
    '拖动对称轴，点选开口方向和纵截距。图线保持 |a|＝1。先按图推断 a、b、c，再展开核验。',
    [R('对称轴位置',-2,2,1),C('开口',['向上','向下'],1),R('纵截距',-2,2,-1)],(v,k,c,show)=>{
      const a=plot(-5,5,-9,9),u=k?-1:1,f=x=>u*x*x-2*u*v*x+c;
      return [a.base+a.graph(f)+a.ver(v)+a.pt(0,c,red)+a.hit(0,v,f(v))+
        band(show?'a＝'+u+'　b＝'+(-2*u*v)+'　c＝'+c:'红点是纵截距 · 金点是顶点'),
        '图线开口向'+(k?'下':'上')+'，对称轴 x＝'+v+'，纵截距 '+c+'。',
        'a 由开口方向确定。由 −b/(2a) ＝ '+v+' 得 b ＝ '+(-2*u*v)+'。令 x 为零得到 c ＝ '+c+'。'];
    });
  add('math.read-quadratic-sign-through-two-crossings','root-signs','两个零点把横轴分成三段',
    '左右拖动整数输入。橙色标出函数值为负的图线。观察根处是否属于严格不等式的解集。',
    [C('函数',['(x−1)(x−5)','−(x＋2)(x−3)']),R('整数 x',-3,6,2)],(k,x,show)=>{
      const a=plot(-4,7,-12,12),u=k?-2:1,v=k?3:5,f=z=>(k?-1:1)*(z-u)*(z-v);
      return [a.base+a.graph(f)+a.graph(z=>f(z)<0?f(z):NaN,ochre)+a.pt(u,0)+a.pt(v,0)+
        pin(1,a.Q(x,0),a.sx)+band('x＝'+x+'　y＝'+f(x)+'　'+(f(x)>0?'正':f(x)<0?'负':'零')),
        '根为 '+u+' 和 '+v+'。数值窗口之外的曲线已截去。',
        k?'开口向下，两根之间函数为正，即 −2＜x＜3。两端不计入。':'开口向上，两根之间函数为负，即 1＜x＜5。符合的整数是 2、3、4。'];
    });
  add('math.recover-a-quadratic-rule-from-a-vertex-and-an-off-axis-point','fit-vertex','给定顶点，再用一个点定开口',
    '固定顶点 V(2,1)，选定 P 的横坐标 4。上下拖动 P，使曲线通过指定数据。试把 P 与顶点放在同一高度。',
    [R('P 的纵坐标',-3,9,9)],(y,show)=>{
      const a=plot(-2,6,-5,11),k=(y-1)/4;
      return [a.base+(k?a.graph(x=>k*sq(x-2)+1):a.hor(1))+a.pt(2,1,red)+a.hit(0,4,y,true)+
        band(k?'a ＝ ('+y+' − 1) / 4 ＝ '+k:'a 必为 0 · 无符合的抛物线'),
        '设 y＝a(x−2)²＋1。P 为 (4, '+y+')。',
        '代入有 '+y+'＝4a＋1。'+(k?'得到 a＝'+k+'。':'此时退化为常数函数。')+'如果另给的点与顶点横坐标相同但纵坐标不同，条件也矛盾。'];
    });
  add('math.recover-a-scaled-quadratic-rule-from-two-zeros-and-one-nonzero-value','root-factor','只固定两个根，抛物线能变多少？',
    '两根固定为 −1 和 3。用第三个记录点检验图线，拖动非零系数的大小，切换正负。',
    [R('系数绝对值',.5,3,1,'',.5),C('系数符号',['负','正']),C('第三条记录',['经过 (0, 6)','经过 (−1, 0)'])],(m,k,z)=>{
      const a=plot(-3,5,-14,14),u=(k?1:-1)*m,f=x=>u*(x+1)*(x-3);
      return [a.base+a.graph(f)+a.pt(-1,0)+a.pt(3,0)+a.pt(z?-1:0,z?0:6,red)+
        pin(0,a.Q(1,f(1)),4*a.sy*(k?1:-1),true)+band('f(0)＝'+f(0)+' · f(−1)＝0'),
        'y＝'+u+'(x＋1)(x−3)。红点'+(z||f(0)===6?'在':'不在')+'图线上。',
        z?'第三条记录只是重复一个根，无法唯一确定系数。':'把 (0, 6) 代入因式式，6＝−3a，得 a＝−2。'];
    });
  add('math.recover-peak-from-two-axis-distances','arch-height','没有测到拱顶，怎样还原峰高？',
    '两次读数为 (1,11)、(2,8)。已知拱形关于纵轴对称。拖动猜测的峰高，图线保持经过第一点。观察第二点的偏差。',
    [R('猜测峰高 H',11.5,13,12.5,'m',.25)],(v,show)=>{
      const a=plot(-3,3,0,14),f=x=>v-(v-11)*x*x;
      return [a.base+a.graph(f)+a.pt(1,11)+a.pt(2,8,red)+seg(a.Q(2,8),a.Q(2,f(2)),ochre,3)+
        pin(0,a.Q(0,v),-a.sy,true)+band('第二点预测 '+f(2)+' · 实测 8'),
        '离轴 2 m 处比峰顶低的量，应是离轴 1 m 处的 4 倍。',
        'H − 8 ＝ 4(H − 11)，解得 H＝12。对于 y＝H−k(x−h)²，要先量到对称轴 x＝h 的距离。'];
    });
  add('math.relate-parabolic-path-to-axis-labels','axis-units','图的横轴是米，还是秒？',
    '选取运动路径截面或高度时间图，同样是顶点，第一坐标的意义由单位决定。',
    [C('观察',['路径截面','高度随时间']),R('从左到右',0,100,50,'%',5)],(k,v)=>{
      const H=k?9:5,w=k?4:6,x=w*v/100,f=z=>4*H*z*(w-z)/(w*w),a=plot(0,w,0,10,k?'s':'m','m');
      return [a.base+a.graph(f)+a.ver(x)+pin(1,a.Q(x,f(x)),3)+
        band((k?'经过 ':'水平位置 ')+fmt(x)+(k?' 秒':' 米')+' · 高度 '+fmt(f(x))+' 米'),
        '当前顶点 ('+w/2+', '+H+')。横轴单位是'+(k?'秒。':'米。'),
        k?'2 表示达到最高点的时刻，9 表示峰高。由此不能读出水平距离。':'3 表示与所选起点的水平距离，5 表示高度。不是运动到这里所用的时间。'];
    });
  add('math.restrict-height-crossings-by-window','time-filter','边界上的交点算不算？','灰色是完整趋势，蓝色是记录范围。点选是否包含右端点。橙点表示被保留的交点。',
    [C('记录',['y＝9−(x−4)²，取 y＝5','h＝16−(t−4)²，取 h＝7'],1),R('从横坐标',0,4,1),C('右端',['含 7','不含 7'],1)],(k,u,open)=>{
      const H=k?16:9,h=k?7:5,a=plot(0,8,-7,18),f=x=>H-sq(x-4),pts=k?[1,7]:[2,6],keep=pts.filter(x=>x>=u&&(!open||x<7));
      return [a.base+a.graph(f,grid)+a.graph(f,blue,u,7)+a.hor(h)+a.pt(u,f(u),blue)+
        circle(a.Q(7,f(7)),5,blue,2,open?paper:blue)+keep.map(x=>a.pt(x,h,ochre)).join('')+a.hit(1,u,-4)+
        band('保留 '+keep.length+' 个 · 横坐标 '+coords(keep)),
        '区间为 ['+u+', 7'+(open?'）':'］')+'，原候选为 '+coords(pts)+'。',
        '先按方程求两个交点，再逐个核对记录范围。'+(open?'空心点表示 7 不计入。':'实心端点表示 7 计入。')];
    });
  add('math.select-the-two-trajectory-branches-to-recover-horizontal-separation','path-span','越过顶点后，水平跨度怎么算？',
    '球路 y＝6−(x−2)²/2。起点取左支，终点取右支。拖动两端点，比较水平跨度与高度差。',
    [R('起点横坐标',-1,2,0,'',.5),R('终点横坐标',2,5,5,'',.5)],(u,v)=>{
      const a=plot(-2,6,0,7),f=x=>6-.5*sq(x-2);
      return [a.base+a.graph(f,grid)+a.graph(f,blue,u,v)+a.ver(u)+a.ver(v)+
        seg(a.Q(u,.5),a.Q(v,.5),ochre,3)+a.hit(0,u,f(u))+a.hit(1,v,f(v))+
        band('水平跨度 '+fmt(v-u)+' m'),
        '起点 ('+u+', '+f(u)+')，终点 ('+v+', '+f(v)+')。',
        '先依据运动方向选对左右分支，再把横坐标相减。'+v+' − ('+u+') ＝ '+fmt(v-u)+' m，不能用两点的高度差代替。'];
    });
  add('math.track-a-horizontal-translation-of-a-parabola-through-its-input','translate-curve','平移抛物线，跟踪同一个点',
    '蓝线是原图，绿线为平移后的图。拖绿线的顶点，用另一点核对方向。点选不同的原函数。',
    [R('向右平移量',-3,3,2),C('原图',['2x²','x²'])],(v,k)=>{
      const u=k?1:2,a=plot(-6,7,-2,20),f=x=>u*x*x;
      return [a.base+a.graph(f)+a.graph(x=>f(x-v),jade)+a.pt(3,f(3),blue)+a.pt(3+v,f(3),jade)+
        seg(a.Q(3,f(3)),a.Q(3+v,f(3)),ochre,2)+a.hit(0,v,0)+band('新顶点 ('+v+', 0)　新点 ('+(3+v)+', '+f(3)+')'),
        '正数向右，负数向左。原图的点 (3, '+f(3)+') 向水平方向移动。',
        '所有点的纵坐标不变，旧横坐标等于新横坐标减位移。新函数为 y＝'+u+'(x−('+v+'))²。'];
    });
  add('math.vertex-consistency','point-condition','一条记录能唯一确定抛物线吗？','顶点固定为 V(1,3)。点选附加条件，观察哪些抛物线仍能经过附加点。红点代表附加记录。',
    [C('另一个点',['重复顶点','同高度不同列','同列不同高度','普通点']),R('示例系数',1,3,2)],(k,A)=>{
      const a=plot(-2,5,0,13),[x,y]=[[1,3],[4,3],[1,4],[3,11]][k];
      return [a.base+a.graph(u=>A*sq(u-1)+3)+a.pt(x,y,red)+a.pt(1,3,jade)+a.hit(1,2,A+3,true)+
        band('附加点 ('+x+', '+y+')　当前 a＝'+A),
        '代入方程得 '+(y-3)+'＝'+sq(x-1)+'a，且 a 必须非零。',
        ['条件等于 0＝0，没有新增约束。','会得 a＝0，函数就不再是二次函数。','同一输入有两个输出，条件矛盾。','8＝4a，所以只有 a＝2 满足。'][k]];
    });


  // Grade 7. Equal horizontal and vertical units on the movable grids.
  const lattice=(O=[175,95],u=18,n=7,m=4)=>{
    const x=O[0],y=O[1],pt=(a,v)=>[x+u*a,y-u*v];
    const art=r(2*n+1,i=>seg(pt(i-n,-m),pt(i-n,m),grid,1))+
      r(2*m+1,j=>seg(pt(-n,j-m),pt(n,j-m),grid,1))+
      arrow(pt(-n,0),pt(n,0),ink,1.7)+arrow(pt(0,-m),pt(0,m),ink,1.7)+
      t(x+n*u+13,y+5,'x',ink,13)+t(x-12,y-m*u+4,'y',ink,13)+t(x-11,y+14,'O',ink,13);
    return {art,pt};
  };
  const readXY=(x,y,cx,cy,u)=>[(x-cx)/u,(cy-y)/u];
  const direction=v=>v>0?'向右':v<0?'向左':'水平不动';
  add('math.ordered-pair-coordinate','ordered-pair','先横后纵，拖出一个有序数对',
    '每格一个单位。直接拖动 P，再从原点沿蓝色水平线、绿色竖线依次走到 P。',
    [R('横坐标',-6,6,-2),R('纵坐标',-5,5,3)],(x,y,show)=>{
      const {art,pt}=lattice([113,98],15,6,5),P=pt(x,y);
      return [art+seg(pt(0,0),pt(x,0),blue,3)+seg(pt(x,0),P,jade,3)+move('P',P)+mini('P ('+x+', '+y+')','先横走 '+x,'再竖走 '+y),
        '横坐标 '+x+'，纵坐标 '+y+'。正方向分别朝右、朝上。',
        '有序数对先写横坐标，再写纵坐标。把点向右平移 4 格会得到 ('+(x+4)+', '+y+')，纵坐标保持原值。'];
    },(_,x,y)=>readXY(x,y,113,98,15));
  add('math.cartesian-axes-origin-directions-scale-setup','grid-scale','点没动，换刻度会怎样？','固定 P 在原点左侧三格、上方一格。拖动每格表示的单位数，观察两条轴上的数字。',
    [R('每大格单位数',1,4,2)],s=>{
      const {art,pt}=lattice([175,81],22,5,3);
      return [art+wire([pt(0,0),pt(-3,0),pt(-3,1)],blue)+point(pt(-3,1),'P')+
        [-3,-2,-1,1,2,3].map(i=>t(...mid(pt(i,0),pt(i,-1),.68),i*s,ink,12)).join('')+
        t(...pt(.58,1),s,ink,13)+rail(0,s,1,4,171),
        '两轴垂直相交于原点。P 的坐标为 ('+(-3*s)+', '+s+')。',
        '坐标要按刻度计。格数乘每格单位数，再根据相对原点的方向确定正负。'];
    });
  add('math.choose-square-coordinate-frame-through-vertices','square-origin','把原点换到对角顶点',
    '保持正方向向右、向上。点左下或右上顶点切换原点，再观察同一个正方形四角的新坐标。',
    [C('原点',['左下','右上']),R('边长',4,7,6)],(k,n)=>{
      const X=123-9*n,Y=91-9*n,O=k?[X+18*n,Y]:[X,Y+18*n];
      return [b(X,Y,n*18,n*18,mint,1,jade,2)+arrow([24,O[1]],[222,O[1]],ink)+arrow([O[0],172],[O[0],13],ink)+
        tap(0,0,d(X,Y+18*n,10,k?blue:gold))+tap(0,1,d(X+18*n,Y,10,k?gold:blue))+
        point([X,Y],'A',-13,5)+mini('左上角 A',k?'(−'+n+', 0)':'(0, '+n+')',k?'原点在右上':'原点在左下'),
        '左上角坐标 '+(k?'(−'+n+', 0)':'(0, '+n+')')+'。边长和朝向没有改变。',
        '坐标表示从新原点出发的有向位移。原点向右、向上各移 '+n+'，其余点的横、纵坐标分别减 '+n+'。'];
    });
  add('math.choose-the-missing-element-in-a-location-description','coordinate-options','知道到横轴的距离就够了吗？',
    '横坐标固定为 3。拖动距离，点选额外的方向信息，查看符合条件的所有点。',
    [R('到横轴距离',1,4,4),C('额外条件',['不限制','位于上方','位于下方'])],(v,k)=>{
      const {art,pt}=lattice([109,98],18,5,4);
      return [art+seg(pt(3,4),pt(3,-4),teal)+
        (k===2?'':pin(0,pt(3,v),-18,true))+(k===1?'':pin(0,pt(3,-v),18,true))+
        mini('x＝3','|y|＝'+v,(k?1:2)+' 个位置'),
        '当前候选为 '+(k!==2?'(3, '+v+')':'')+(k===0?' 和 ':'')+(k!==1?'(3, −'+v+')':'')+'。',
        '距离只给出纵坐标的绝对值，另需知道上下方向才能选出一点。反过来只知道方向，也仍需距离。'];
    });
  add('math.coordinate-parameter-from-quadrant-or-axis','quadrant-range','点什么时候刚好离开象限？',
    '拖动参数，观察点在哪里过轴。浅绿色是目标象限，不包含坐标轴。参数可以在图示范围外继续变化。',
    [C('坐标与目标',['(t−3, 2) 在第一象限','(t−1, t＋2) 在第二象限']),R('参数 t',-3,5,0,'',.5)],(k,u)=>{
      const x=k?u-1:u-3,y=k?u+2:2,{art,pt}=lattice([112,112],12,7,7);
      return [b(k?28:112,28,84,84,mint,0)+art+pin(1,pt(x,y),12)+
        mini('('+x+', '+y+')','t＝'+u,(k?x<0:x>0)&&y>0?'在目标象限':'不在目标象限'),
        '先分别核对横、纵坐标的符号。等于 0 时落在轴上。',
        k?'t−1＜0，同时 t＋2＞0，所以 −2＜t＜1。':'纵坐标恒正，还需 t−3＞0，故 t＞3。'];
    });
  add('math.fixed-coordinate-describes-parallel-line-locus','constant-coordinate','锁定一个坐标会画出什么线？',
    '拖动金点，点选锁定横坐标或纵坐标。图只显示直线的一段，变量可取任意实数。',
    [C('约束',['x＝−2','y＝2']),R('变化坐标',-4,4,1,'',.5)],(k,v)=>{
      const {art,pt}=lattice([111,96],17,5,4),P=k?pt(v,2):pt(-2,v);
      return [art+(k?seg(pt(-5,2),pt(5,2),blue,3):seg(pt(-2,-4),pt(-2,4),teal,3))+
        pin(1,P,k?17:-17,!k)+mini('P 的坐标',k?'('+v+', 2)':'(−2, '+v+')',k?'平行于 x 轴':'平行于 y 轴'),
        k?'纵坐标相同，沿水平方向移动。':'横坐标相同，沿竖直方向移动。',
        k?'所有 (t, 2) 构成直线 y＝2。经过 (−5,2) 的水平线上的点 B(3,m) 也必须满足 m＝2。':'所有 (−2,t) 构成竖直直线 x＝−2。t 不受屏幕范围限制。'];
    });
  add('math.local-map-frame-origin-orientation-and-units','map-grid','从校门出发画地点图','校门设为原点，向东为正 x，向北为正 y。拖动地点图钉，更换每格米数，观察同样格数对应的实际路程。',
    [R('向东格数',-5,5,3),R('向北格数',-4,4,-2),C('每格米数',['100','50'])],(x,y,k)=>{
      const {pt,art}=lattice([109,97],17,5,4),m=k?50:100;
      return [b(24,29,170,136,'#e2f0dc',4)+tree(43,78,.63)+tree(144,146,.5)+art+
        wire([pt(0,0),pt(x,0),pt(x,y)],blue,3)+move('place',pt(x,y))+
        mini('('+x+', '+y+')',x?'向'+(x<0?'西':'东')+Math.abs(m*x)+' m':'东西不变',y?'向'+(y<0?'南':'北')+Math.abs(m*y)+' m':'南北不变'),
        '按格线从校门走到图钉处，所画路线长 '+m*(Math.abs(x)+Math.abs(y))+' m。',
        '横纵位移分别为 '+m*x+' m 和 '+m*y+' m。有负号时必须反向，不能只比较距离大小。'];
    },(_,x,y)=>readXY(x,y,109,97,17));
  add('math.locate-a-missing-light-in-a-numbered-formation','lamp-index','给方阵里的空位编号',
    '点选横向的列与纵向的行，也可以直接拖动小圆点。第 4 行的灯位有一处空位，图中从上往下数行。',
    [R('列号',1,8,6),R('行号',1,5,2)],(x,y,show)=>{
      const at=(i,j)=>[66+33*i,39+26*j];
      return [r(8,i=>t(66+33*i,16,i+1,blue,13))+r(5,j=>t(33,44+26*j,j+1,ink,13))+
        r(40,i=>d(...at(i%8,Math.floor(i/8)),8,i===30?paper:teal,i===30?ochre:jade))+
        move('P',at(x-1,y-1))+band('先写列，后写行 · ('+x+', '+y+')'),
        '当前选择第 '+x+' 列第 '+y+' 行。'+(x===7&&y===4?'这是空位。':'这里有一盏灯。'),
        '第 4 行已有第 1、2、3、4、5、6、8 列，所以空位记为 (7, 4)。表格的行号方向按题面约定。'];
    },(_,x,y)=>[1+(x-66)/33,1+(y-39)/26]);
  add('math.quadrants-axes-and-origin-by-coordinate-signs','axes','穿过坐标轴时还在象限里吗？',
    '在坐标纸上拖动点 P。试将它从右下移到纵轴，再移到原点。观察哪个坐标先变成零。',
    [R('x',-6,6,2),R('y',-4,4,-1)],(x,y)=>{
      const {art,pt}=lattice([121,99],16,6,4);
      const label=!x&&!y?'原点':!x?'纵轴':!y?'横轴':'第'+(x>0?y>0?'一':'四':y>0?'二':'三')+'象限';
      return [art+wire([pt(x,0),pt(x,y),pt(0,y)],blue,1.5,'4 3')+move('P',pt(x,y))+
        mini('坐标', '('+x+', '+y+')',label),
        'P 现在位于'+label+'。',
        'x＝0 表示在纵轴，y＝0 表示在横轴。两者同时为零就是原点。坐标轴上的点不属于任何象限。'];
    },(_,x,y)=>readXY(x,y,121,99,16));
  add('math.reconstruct-part-coordinates-from-dimension-offsets-and-arc-radius','hole-centre','看清零件图从哪条边标尺寸',
    '矩形宽 24 mm、高 20 mm，孔半径 4 mm。拖动圆心，再切换原点。两次的正方向始终朝右、朝上。',
    [R('距左边',4,20,7,'mm'),R('距上边',4,16,6,'mm'),C('原点',['左下角','右上角'])],(x,y,k)=>{
      const P=[34+7*x,24+7*y],a=k?x-24:x,v=k?-y:20-y;
      return [b(34,24,168,140,sky,1,blue,2)+circle(P,28,jade,2,paper)+
        wire([[34,P[1]],P,[P[0],24]],ochre,1.7,'4 3')+
        point(k?[202,24]:[34,164],'O',k?13:-13,5)+d(P[0]-28,P[1],4,red)+move('H',P)+
        mini('圆心 ('+a+', '+v+')','孔的最左点','('+(a-4)+', '+v+')'),
        '圆心到上边为 '+y+' mm，原点在'+(k?'右上角。':'左下角。'),
        '从下边量的高度为 20 − '+y+' ＝ '+(20-y)+' mm。从右上角起算时，横、纵坐标各减 24 和 20。最左点只需把圆心横坐标减去半径 4。'];
    },(_,x,y)=>[(x-34)/7,(y-24)/7]);
  add('math.recover-axis-vertices-from-triangle-area-and-both-axis-cases','area-axis','轴上的顶点只有一个解吗？',
    '拖动 A 沿坐标轴移动，或换到另一条轴。B 固定在 (3, 2)。找出所有使三角形面积为 3 的位置。',
    [C('A 所在轴',['x 轴','y 轴']),R('有向坐标',-4,4,3,'',.5)],(k,u,show)=>{
      const {art,pt}=lattice([114,98],17,5,4),A=k?pt(0,u):pt(u,0),H=k?pt(0,2):pt(3,0),B=pt(3,2);
      return [art+triangle(pt(0,0),A,B)+seg(H,B,ochre,2,'4 3')+point(B,'B',10,-8)+
        (show?[[3,0],[-3,0],[0,2],[0,-2]].map(v=>d(...pt(...v),5,red)).join(''):'')+
        pin(1,A,k?-17:17,!!k)+mini('底长 '+Math.abs(u),'高 '+(2+k),'面积 '+Math.abs(u)*(2+k)/2),
        '把 OA 作底，B 到所在轴的垂距为高。'+(!u?'此时两顶点重合。':''),
        '在 x 轴上要 |x|＝3，在 y 轴上要 |y|＝2。故共有 (3,0)、(−3,0)、(0,2)、(0,−2) 四个解。'];
    });
  add('math.angle-bisector-both-interior-and-two-equal-angles','angle-ray','分成两个相等角，还缺什么条件？',
    '原角为 86°。拖动内部射线，或点选它的反向延长线。比较两边和这条射线所成的较小角。',
    [R('从上边转过',1,85,43,'°'),C('选取',['内部射线','反向射线'])],(n,k)=>{
      const O=[151,99],A=polar(O,109,-43),D=polar(O,109,43),B=polar(O,92,n-43+180*k);
      return [wire([A,O,D],blue)+arrow(O,B,ochre)+point(O,'O',0,17)+
        move('B',B)+t(277,59,fmt(angle(A,O,B))+'°',ink,16)+t(277,141,fmt(angle(D,O,B))+'°',ink,16)+
        band(k?'所选射线在外部':'所选射线在内部'),
        '当前两角'+(n===43?'相等。':'不等。'),
        '角平分线必须在角的内部，且把它分成两个相等的角。86° ÷ 2＝43°。反向射线即使与两边等角，也不在原角内部。'];
    },(_,x,y)=>[x<151?43+aim([x,y],[151,99]):43+aim([151,99],[x,y])]);
  add('math.derive-the-angle-between-adjacent-angle-bisectors-from-their-total','half-sum','相邻角的两条平分线夹角会变吗？',
    '移动内部射线 OC。蓝、绿射线分别平分两侧的角，再把总角从平角变成 150°，观察两条平分线。',
    [R('∠AOC',10,140,124,'°'),C('总角',['180°','150°'])],(u,k)=>{
      const O=[173,137],v=k?150:180;
      return [wire([polar(O,118,180),O,polar(O,118,180+v)])+
        arrow(O,polar(O,97,180+u/2),blue)+arrow(O,polar(O,97,180+(u+v)/2),jade)+
        arc(O,34,180+u/2,v/2,ochre)+seg(O,polar(O,105,180+u),red)+move('C',polar(O,105,180+u))+
        band(u/2+'° ＋ '+(v-u)/2+'° ＝ '+v/2+'°'),
        '∠AOC＝'+u+'°，另一角为 '+(v-u)+'°。',
        '两平分线的夹角等于两邻角度数之和的一半，即总角的一半。'+(k?'总角为 150° 时恒为 75°。':'平角的一半是直角。')];
    },(_,x,y)=>[(aim([173,137],[x,y])+180)%360]);


  add('math.compare-the-vertex-and-endpoints-for-extrema-on-a-closed-domain','closed-peak','把顶点挡在区间外','y＝10−(x−4)²。拖动区间右端，只有蓝线上的点可以取到。橙点、绿点各表示哪个极值？',
    [R('右端点',1,6,2)],u=>{
      const a=plot(0,7,-7,12),f=x=>10-sq(x-4),v=Math.min(4,u);
      return [a.base+a.graph(f,grid)+a.graph(f,blue,0,u)+a.ver(u)+a.pt(0,-6,jade)+a.pt(v,f(v),ochre)+a.hit(0,u,-3)+band('最大值 '+f(v)+'　最小值 −6'),
        '左端值 −6，右端值 '+f(u)+'。顶点 (4, 10) '+(u>=4?'在区间内。':'不可取。'),
        '离对称轴 x＝4 越远，函数值越小。这个区间内 x＝'+v+' 离对称轴最近，x＝0 最远。'];
    });
  add('math.optimize-a-three-sided-enclosure-with-an-additional-width-limit','enclosure','沿墙围三边，哪种尺寸最合算？','围栏长 28 m，墙足够长。拖动下边，观察余下围栏能围多宽。再开启场地限制。',
    [R('离墙距离 x',1,13,7,' m'),C('场地',['不限宽','限定 x ≤ 6'])],(x,k,show)=>{
      const z=28-2*x,a=180-5*z,h=27+x*10,v=k?6:7,c=k&&x>6?coral:jade;
      return [b(20,15,320,12,3,ink)+b(a,27,10*z,h-27,0,mint)+wire([[a,27],[a,h],[360-a,h],[360-a,27]],c,4)+
        (k?l(22,87,338,87,ochre,2,'6 4'):'')+(show?wire([[40+10*v,27],[40+10*v,27+10*v],[320-10*v,27+10*v],[320-10*v,27]],blue,2,'4 3'):'')+
        pin(0,[180,h],10,true)+band('沿墙 '+z+' m　面积 '+x*z+' m²'),
        (c===coral?'超出场地。':'尺寸可行。')+'两条侧边共占 '+2*x+' m，第三边为 28−2x。',
        '面积 x(28−2x)＝98−2(x−7)²。'+(k?'x≤6 时取 6 最靠近 7。':'取 7 达到顶点。')+'蓝虚线围出最大面积 '+v*(28-2*v)+' m²。'];
    });
  add('math.perpendicular-motion-minimum-separation','shortest','两点什么时候靠得最近？','拖动横轴上的标记，让两点同时运动。橙线为两点的距离。缩短观测时间，检查最佳时刻能否取到。',
    [R('时刻 t',0,10,3,' s'),R('记录截止',1,10,10,' s')],(v,u)=>{
      const A=[65+(10-v)*13,150],B=[65,150-v*13],z=Math.min(5,u),q=x=>sq(x)+sq(10-x);
      return [triangle([65,150],A,B)+wire([[65,20],[65,150],[195,150]],ink)+seg(A,B,ochre,3)+point(B)+pin(0,A,-13)+
        eq(274,47,'水平 '+(10-v)+' m')+eq(274,80,'竖直 '+v+' m')+eq(274,113,'距离² '+q(v)+' m²')+band('间距约 '+fmt(rt(q(v)))+' m'),
        '时刻 '+v+' s '+(v<=u?'在记录中。':'超过记录时长。'),
        '间距平方＝(10−t)²＋t²＝2(t−5)²＋50。记录时段内最靠近 5 的时刻是 '+z+' s，最小间距约 '+fmt(rt(q(z)))+' m。'];
    });
  add('math.sh54-9a-feasible-peak','jet','离喷泉中线越远，降低多少？','顶点 (0,9)，右侧水流在 (6,0) 落下。沿水流拖动测量点，比较橙色的高度损失与横坐标。',
    [R('水平坐标',-6,6,4,' m')],x=>{
      const a=plot(-7,7,0,10),f=t=>9-sq(t)/4;
      return [a.base+a.graph(f,blue,-6,6)+a.hor(9)+seg(a.Q(x,9),a.Q(x,f(x)),ochre,4)+a.ver(x)+a.hit(0,x,f(x))+band('水高 '+f(x)+' m　下降 '+sq(x)/4+' m'),
        '从顶点向左或向右 '+Math.abs(x)+' m 的位置等高。',
        '由 0＝9＋36a 得 a＝−1/4。水高是 9−x²/4，离顶点水平距离加倍，高度损失变为原来的 4 倍。'];
    });
  add('math.use-the-difference-of-two-rectangle-areas-to-explain-the-midpoint-maximum','rope','剪下多出的长条，能填满吗？','同一根绳子围成长方形和虚线正方形。拖右边改变长边，再展开核验，把右侧长条转移到上方。',
    [R('长边增加量',0,9,2),C('周长',['40 米','60 厘米'])],(v,k,show)=>{
      const n=k?15:10,u=122/n,z=v*u,unit=k?'厘米':'米';
      return [b(52,149-122+z,122,122-z,0,mint)+
        (show?b(52,27,122-z,z,0,sky)+b(174-z,27,z,z,0,gold):b(174,27+z,z,122-z,0,sky))+
        wire([[52,27],[174,27],[174,149],[52,149],[52,27]],blue,2,'4 3')+
        wire([[52,149],[52,27+z],[174+z,27+z],[174+z,149],[52,149]],jade,2)+pin(0,[174+z,88+z/2],u)+
        band('长 '+(n+v)+'　宽 '+(n-v)+'　面积 '+(sq(n)-sq(v))),
        '正方形边长 '+n+unit+'，面积比长方形多 '+sq(v)+' 平方'+unit+'。',
        '蓝条旋转后填入上方，留下边长 '+v+unit+' 的缺口。面积差等于 '+n+'²−('+n+'＋'+v+')('+n+'−'+v+')＝'+sq(v)+'。'];
    });
  return labs;
})();
