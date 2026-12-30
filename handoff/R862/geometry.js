// Unlike a map, a Euclidean construction needs a single scale on both
// axes. Preserve that scale when fitting the diagram to a phone screen.
const geometry862Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('geometry-862-lab');
  const add=(id,title,question,controls,view,check='展开几何验证')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'g862-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const band=(s,c=ink)=>pill(180,178,338,s,c);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const info=(title,s)=>t(180,28,title,ink,17)+t(180,139,s,jade,14);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
  const names=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  const place=n=>names[n]+'位',dig=(a,j)=>Math.floor(a/10**j)%10;
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
  const pair=(x,y,s,c=jade)=>tag(x,y,s,c,146);
  const grid=(x,y,h,cols,rows,fn)=>r(cols*rows,j=>fn(x+j%cols*h,y+Math.floor(j/cols)*h,j));
  const bead=(x,y,w,c=gold)=>d(x,y+1.3,w,'#26495726')+d(x,y,w,c,ink,1)+d(x-.34*w,y-.38*w,w*.23,'#fff9');
  const frame=(x,y,w,h,col=paper)=>panel(x,y,w,h,col)+l(x+10,y+3,x+w-10,y+3,'#ffffff8a',2);
  const steps=(id,title,prompt,items,draw,start=0)=>add(id,title,prompt,[C('查看',items,start)],(v,show)=>{
    const [art,summary,proof]=draw(v,show);return [art+rows(items,v),summary,proof];
  });
  const travel=(id,title,question,label,min,max,start,fn,unit='',step=1)=>add(id,title,question,[R(label,min,max,start,unit,step)],(v,show)=>{
    const [art,summary,proof]=fn(v,show);return [art+rail(0,v,min,max),summary,proof];
  });

  const point=(i,x,y,unit,c=gold)=>drag(i,bead(x,y,8,c)+d(x,y,20,'transparent'),unit);
  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad),tan=a=>Math.tan(a*rad);
  const degrees=x=>x/rad,atan=x=>degrees(Math.atan(x)),acos=x=>degrees(Math.acos(Math.min(1,Math.max(-1,x))));
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const avg=pts=>times(pts.reduce(addV,[0,0]),1/pts.length),unit=(A,B)=>times(sub(B,A),1/(distance(A,B)||1));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const rotate=(P,O,a)=>{const [x,y]=sub(P,O);return addV(O,[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)])};
  const project=(P,A,B)=>{const [x,y]=unit(A,B);return addV(A,times([x,y],(P[0]-A[0])*x+(P[1]-A[1])*y))};
  const reflect=(P,A,B)=>mix(P,project(P,A,B),2);
  const across=([x,y],[a,q])=>x*q-y*a;
  const intersection=(A,B,C,D)=>mix(A,B,across(sub(C,A),sub(D,C))/across(sub(B,A),sub(D,C)));
  const measure=(A,B,C)=>{const [x,y]=unit(B,A),[w,h]=unit(B,C);return acos(x*w+y*h)};
  const arcPath=(O,h,a,q,c=blue,sw=2.3,area=false)=>{
    const A=polar(O,h,a),B=polar(O,h,q);
    return p((area?'M'+O+'L':'M')+A+'A'+h+' '+h+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q>a?1:0)+' '+B+(area?'Z':''),area?c:'none',area?'none':c,sw);
  };
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const mark=(P,c=ink,h=3)=>d(...P,h,c,paper,1);
  const named=(P,s,x=0,y=-12,c=ink)=>mark(P,c)+txt(P[0]+x,P[1]+y+4,s,35,c,13);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const handle=(P,scale,i=0,vertical=false)=>drag(i,bead(...P,7)+d(...P,17,'transparent'),scale,vertical);
  const pointer=(P,scale,i=0)=>handle(P,-scale,i,true);
  const dim=(A,B,s,c=jade,delta=16)=>{
    const [x,y]=unit(A,B),u=[delta*y,-delta*x],E=addV(A,u),F=addV(B,u);
    return seg(E,F,c,1)+seg(A,E,c,1,'3 2')+seg(B,F,c,1,'3 2')+txt(...addV(mix(E,F),[0,-4]),s,95,c,13);
  };
  const squareMark=(A,B,C,h=8,col=jade)=>{
    const P=times(unit(B,A),h),Q=times(unit(B,C),h);
    return wire([addV(B,P),addV(addV(B,P),Q),addV(B,Q)],col,1.6);
  };
  const tick=(A,B,count=1,c=jade)=>{
    const [x,y]=unit(A,B),q=[y*4.3,-x*4.3];
    return r(count,i=>{const M=addV(mix(A,B),times([x,y],(i-(count-1)/2)*5));return seg(sub(M,q),addV(M,q),c,2)});
  };
  const ang=(A,O,B,c=jade,h=14,fill=true)=>{
    const start=degrees(Math.atan2(A[1]-O[1],A[0]-O[0])),end=degrees(Math.atan2(B[1]-O[1],B[0]-O[0])),a=(end-start+540)%360-180;
    if(Math.abs(a)<1e-7)return '';
    const size=Math.min(h,distance(A,O)*.68,distance(B,O)*.68);
    return (fill?arcPath(O,size,start,start+a,c+'30',0,true):'')+arcPath(O,size,start,start+a,c,2);
  };
  const board=(header,a,b,c,art)=>frame(9,9,342,138)+art+
    bkg(231,16,114,124)+[header,a,b,c].map((s,i)=>txt(288,37+i*30,s??'',104,i===0?ink:i===1?blue:jade,i?14:15)).join('');
  const bkg=(x,y,w,h)=>b(x,y,w,h,'#f0f7f6',7);
  const labels=(pts,letters,offset=12,c=ink)=>{
    const O=avg(pts);
    return pts.map((P,i)=>{
      const [x,y]=times(unit(O,P),offset);return letters[i]?named(P,letters[i],x,y,c):'';
    }).join('');
  };
  const fit=(pts,width=171,height=91,cx=119,cy=78)=>{
    const xs=pts.map(e=>e[0]),ys=pts.map(e=>e[1]),l=Math.min(...xs),r=Math.max(...xs),u=Math.min(...ys),v=Math.max(...ys);
    const s=Math.min(width/(r-l||1e-6),height/(v-u||1e-6));
    const map=([x,y])=>[cx+(x-(l+r)/2)*s,cy-(y-(u+v)/2)*s];
    return {s,map,P:pts.map(map)};
  };
  const tri=(a,q,L=1)=>[[0,0],[L,0],polar([0,0],L*sin(q)/sin(a+q),a)];
  const sides=(a,q,z)=>{
    const x=(a*a+z*z-q*q)/(2*z);return [[0,0],[z,0],[x,Math.sqrt(Math.max(0,a*a-x*x))]];
  };
  const typeByAngle=ang=>ang===90?'直角':ang<90?'锐角':'钝角';
  const fraction=(n,q)=>{const gcd=(a,z)=>z?gcd(z,a%z):Math.abs(a),v=gcd(n,q);return n/v+(q===v?'':'/'+(q/v))};
  const number=(z,k=2)=>Math.abs(fmt(z,k)-z)<1e-8?''+fmt(z,k):'约 '+fmt(z,k);
  const same=(u,v)=>Math.abs(u-v)<1e-7;
  const regular=(n,o=[120,77],h=54,start=-90)=>Array.from({length:n},(_,i)=>polar(o,h,start+360*i/n));
  const corner=(v,i)=>[v[(i+v.length-1)%v.length],v[i],v[(i+1)%v.length]];
  const movable=(id,title,task,start,lo,hi,step,fn,why,unit='°',name='角度')=>travel(id,title,task,name,lo,hi,start,v=>{
    const [art,heading,line1,line2,line3,msg]=fn(v);
    return [board(heading,line1,line2,line3,art),msg,why];
  },unit,step);
  const inspect=(id,title,task,tabs,fn,why,start=0)=>steps(id,title,task,tabs,i=>{
    const [art,heading,line1,line2,line3,msg]=fn(i);
    return [board(heading,line1,line2,line3,art),msg,why];
  },start);
  const centre=[118,78],orb=(a,h=51,O=centre)=>polar(O,h,a);
  const disk=(h=51,O=centre,c='#edf7f5')=>d(...O,h,c,blue,1.7);
  const arc=(a,q,c=jade,h=51,O=centre,w=3.6)=>arcPath(O,h,a,q,c,w);
  const onRing=(a,name,r=51,O=centre)=>mark(orb(a,r,O))+txt(...addV(orb(a,r+12,O),[0,4]),name,34,ink,12);
  const circled=(v,letters)=>v.map((a,i)=>onRing(a,letters[i])).join('');
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const cylinder=(x,y,r,h,fill=sky)=>b(x-r,y-h,2*r,h,fill,0,ink,1.5)+ellipse(x,y,r,r*.2,fill)+ellipse(x,y-h,r,r*.2,mint);

  // Axial views deliberately suppress perspective, so dimension arrows in
  // each orthographic view can be compared on the same scale.
  const cylViews=(id,title,task,diam,h,along,start,why)=>inspect(id,title,task+' 切换观察方向，轮廓图按同一比例绘制。',['正面','上面','左面'],v=>{
    const scale=Math.min(9.5,112/Math.max(diam,h)),a=diam*scale,z=h*scale,circle=v===along,
      wide=along===1||v===1&&along===0?a:z,tall=wide===a?z:a,wx=wide/scale,wy=tall/scale;
    return [circle?disk(a/2)+seg(orb(0,a/2),orb(180,a/2),jade,3)+mark(centre):
      b(118-wide/2,78-tall/2,wide,tall,sky,1,blue,2)+
      (wide===z?seg([118-wide/2,78],[118+wide/2,78],jade,2,'4 3'):seg([118,78-tall/2],[118,78+tall/2],jade,2,'4 3')),
      ['主视图','俯视图','左视图'][v],circle?'圆形':'矩形',circle?'直径 '+diam:'水平 '+fmt(wx),circle?'沿轴观察':'竖直 '+fmt(wy),
      '底面直径 '+diam+'，两底面之间距离 '+h+'。'+(circle?'沿轴线看，两个底面投影重合。':'绿色虚线沿圆柱轴线，表示高的方向。')];
  },why,start);
  cylViews('math.cylinder-height-position','圆柱躺下，高也变短了吗？','将高 12 厘米、底面直径 8 厘米的罐横放，轴线沿左右方向。',8,12,2,0,'圆柱的高是两个平行底面间的垂直距离，仍为 12 厘米。此时外轮廓的竖向高度才是 8 厘米。');
  cylViews('math.infer-a-right-cylinders-axis-and-length-from-the-view-with-a-circle','看到圆形轮廓的方向和轴线有什么关系？','已知从前、上看都是长方形，从左看是圆。示意取直径 6、高 12。',6,12,2,0,'左面沿轴观察才看到圆形，说明圆柱轴沿左右方向。');
  cylViews('math.bnu-seven-upper-desk','横放的柱体为什么只看到一个圆？','横放的实心圆柱，示例底面直径 8、高 12。',8,12,2,2,'圆柱始终有两个全等的圆形底面，横放时分别在左端和右端，左视图中轮廓重合。');
  cylViews('math.draw-cylinder-views-from-its-axis-direction','轴水平朝前后方向，哪种视图是圆？','示例圆柱底面直径 5、高 11，中心轴从前到后。',5,11,0,1,'从正面沿轴线看，主视图外轮廓是圆。');
  cylViews('math.compute-actual-solid-measures-only-after-identifying-the-shape','俯视图读出的长度能直接当半径吗？','竖直圆柱示例直径 8、高 10。对比主视图和俯视图，体积公式里的 r 指半径。',8,10,1,1,'先把俯视图读出的直径除以 2 求半径，再代入 πr²h。示例半径为 4。');
  const stacked=(id,task,why)=>inspect(id,'上下对齐的两个圆柱，从上面看见什么？',task+' 观察较小圆柱后面的下层边缘。',['立体示意','俯视','正视'],v=>{
    const art=v===0?cylinder(118,122,59,47)+cylinder(118,75,29.5,39,mint):v===1?disk(56)+disk(28,centre,mint)+mark(centre):
      b(59,75,118,47,sky,1,blue,2)+b(88.5,36,59,39,mint,1,jade,2);
    return [art,['上下叠放','同心圆','上窄下宽'][v],'上层直径 4','下层直径 8','中心对齐',
      v===1?'俯视时上层遮住下层的中央部分，外沿仍可见。':'两层共用同一轴线，直径不同。图中高度仅为示意。'];
  },why);
  stacked('math.stacked-cylinder-rings','上层直径 4 厘米，下层直径 8 厘米。','俯视图外圈直径 8 厘米，内圈直径 4 厘米，两圆同心。');
  stacked('math.compose-views-of-stacked-coaxial-solids','大圆柱顶面中央放一小圆柱。示例直径分别为 8 和 4。','最外侧的轮廓来自下层较大圆柱的顶面外缘。');
  inspect('math.pep9b-old-solid','圆柱与圆锥俯视外缘一样大吗？','两个立体竖直，底半径都是 4 厘米。示意高度取相同。',['正面','上面'],v=>[
    v?disk(39,[70,78])+disk(39,[168,78],mint)+mark([168,78]):b(31,36,78,84,sky,0,blue,2)+polygon([[129,120],[168,36],[207,120]]),
    '底面半径 4','圆柱直径 8','圆锥直径 8',v?'外圆等大':'轮廓不同',
    '左边是圆柱，右边是圆锥。俯视时圆锥顶点投在底面圆心，最外圈由底面决定。'
  ],'两者底面半径均为 4 厘米，俯视图最外圈直径均为 8 厘米。');
  movable('math.combine-liquid-and-air-cylindrical-sections-after-inverting-a-bottle','正放量水，倒放量空气，怎样合成容量？','直筒段每升高 1 厘米增加 20 立方厘米。水柱高 6 厘米，倒放后气柱高 3 厘米。下图按等底面积将两段并排比较。',2,1,6,1,v=>{
    const h=15*v;
    return [cylinder(68,118,31,90,pool)+cylinder(166,118,31,h,warm)+note(68,140,'水柱')+note(166,140,'气柱')+pointer([166,118-h],15),
      '两段等效体积','水 120','空气 '+20*v,'总体积 '+(120+20*v),'改变示例气柱高度，水量保持 120 立方厘米。空气占 '+20*v+' 立方厘米。'];
  },'容量＝水的体积＋空气的体积。20×6＋20×3＝180 立方厘米。',' 厘米','气柱高');
  const oneFace=(id,task,side,face,top,why)=>inspect(id,'只算侧面还是还要加一个圆？',task+' 分开查看用纸部位。展开图只示意部件数量。',['侧面','圆面','合计'],v=>{
    return [b(57,62,123,36,v===1?sky:teal,2,blue,1.5)+d(118,top?39:121,19,v===0?sky:gold,blue,1.6)+
      txt(118,86,side,110,v===1?ink:paper,15)+txt(118,top?44:126,face,34,ink,13),
      '平方厘米','侧面 '+side,(top?'上盖 ':'底面 ')+face,'选中 '+[side,face,side+face][v],
      '圆柱侧面展开是长方形。'+(top?'有顶无底，只加一个圆顶。':'有底无盖，只加一个底面。')];
  },why);
  oneFace('math.pep6b-open-hat','纸帽有顶无底，侧面积 160，顶面积 32 平方厘米。',160,32,true,'160＋32＝192 平方厘米。');
  oneFace('math.bnu-six-lower-exposed-disc','笔筒无盖，侧面 52，底面 19 平方厘米。',52,19,false,'52＋19＝71 平方厘米。');
  movable('math.pep6b-circumference-cone','圆锥底面的周长能反推出半径吗？','固定底圆周长目标为 25.12 厘米。圆周率取 3.14。拖动半径使两条读数一致。',3,1,7,.5,v=>[
    disk(8*v)+seg(centre,orb(0,8*v),jade,3)+mark(centre)+handle(orb(0,8*v),8),'半径 '+v,'直径 '+2*v,'周长 '+fmt(6.28*v),'目标 25.12',
    '圆周长按 2×3.14×'+v+' 计算，当前相差 '+fmt(Math.abs(6.28*v-25.12))+' 厘米。'
  ],'25.12÷(2×3.14)＝4 厘米。',' 厘米','半径');
  const cylinderWrap=(id,title,task,length,h,hi,start,why)=>movable(id,title,task+' 纸带按水平方向合拢，黄色表示不应重复计算的搭接宽度。',start,0,hi,.25,v=>{
    const w=172*v/length,c=fmt(length-v),u=172/length;
    return [b(32,78-h*u/2,172,h*u,mint,0,ink,1.7)+b(204-w,78-h*u/2,w,h*u,gold,0)+
      seg([32,78],[204-w,78],jade,3)+handle([204-w,78],-u),
      '原长 '+length,'重叠 '+v,'周长 '+c,'直径 '+number(c/3.14,3),
      '展开表示长为 '+length+' 厘米的纸带，圆周长为 '+length+'−'+v+'＝'+c+' 厘米。直径读数取 π＝3.14。'];
  },why,' 厘米','重叠宽度');
  cylinderWrap('math.cylinder-net-join-check','十九点八四厘米能全部围成圆周吗？','纸带长 19.84 厘米，接头重叠 1 厘米。高度取示例值 6 厘米。',19.84,6,3,0,'有效周长 19.84−1＝18.84 厘米，底面直径为 18.84÷3.14＝6 厘米。');
  cylinderWrap('math.compare-two-cylinder-nets-from-one-rectangular-side-sheet','把哪一对边接起来，圆柱高才是十二？','长 20 厘米、宽 12 厘米的纸片，两条 12 厘米的边无重叠对接。将搭接调为 0。',20,12,2,1,'圆柱高 12 厘米、底面周长 20 厘米，半径为 10/π 厘米。');
  inspect('math.half-cylinder-roof-ends','只覆盖半圆柱的弧形顶面','棚长 6 米，横截面直径 4 米。切换横截面和展开图，圆周率取 3.14。',['横截面','展开弧面'],v=>[
    v?b(70,32,96,100.48,mint,1,blue,2)+seg([70,32],[70,132.48],ochre,4)+note(118,85,'6 × 6.28'):
       arc(180,360,ochre,77,[118,112])+l(41,112,195,112,ink,2,'4 3')+note(118,134,'直径 4 米'),
    '半圆柱棚','棚长 6 米','弧长 6.28 米','只计曲面',
    v?'展开后是一个长方形，一边对应棚长，另一边对应半圆弧长。':'半圆弧长为 3.14×4÷2＝6.28 米。底部直边与两端面不覆盖。'
  ],'所需面积 6×6.28＝37.68 平方米。');
  movable('math.cone-cup-batch','圆锥杯横截面里该读半径还是直径？','杯口内直径 6 厘米，深 10 厘米。把半径调到题目要求，取 π＝3.14。',4,1,6,.5,v=>{
    const w=v*9.8,r=fmt(3.14*v*v,4);
    return [polygon([[118-w,32],[118+w,32],[118,130]],sky,blue)+seg([118,32],[118,130],jade,2,'3 3')+seg([118,32],[118+w,32],ochre,3)+handle([118+w,32],9.8),
      '剖面示意','直径 '+2*v,'深 10 厘米','容量 '+number(r*10/3),
      '杯口半径 '+v+' 厘米，底面积 '+r+' 平方厘米。体积为底面积乘高再除以 3，单位毫升。'];
  },'半径为 3 厘米，容量为 3.14×3²×10÷3＝94.2 毫升。',' 厘米','半径');
  movable('math.juice-cup-radius-square','直径不同，能只看液面高度吗？','甲内半径 3 厘米、汁深 4 厘米。乙内半径 2 厘米，拖动乙的深度到 8 厘米。',6,1,10,1,v=>[
    cylinder(67,120,30,40,warm)+cylinder(168,120,20,10*v,pool)+note(67,140,'甲')+note(168,140,'乙')+pointer([168,120-v*10],10),
    '比较 π 的系数','甲 3²×4＝36','乙 2²×'+v+'＝'+4*v,'36 '+rel(36,4*v)+' '+4*v,
    '甲汁体积为 36π，乙汁体积为 '+4*v+'π，单位立方厘米。'
  ],'乙汁为 32π，甲汁为 36π，所以甲杯多 4π 立方厘米。',' 厘米','乙深');
  movable('math.cone-ruler-zero','尺子应该与板的上表面还是下表面对齐？','底面标零，接触圆锥顶点的水平板厚 1 厘米。把下表面调到 9 厘米。',7,3,10,1,v=>{
    const y=129-10*v;
    return [polygon([[40,129],[89,y],[138,129]],sky)+b(30,y-10,131,10,warm,0,ochre,1.5)+seg([89,y],[89,129],jade,2,'3 3')+
      seg([167,18],[167,129])+r(12,i=>seg([167,129-i*10],[i%5===0?184:176,129-i*10],ink,1))+pointer([140,y],10),
      '底面 0','上表面 '+(v+1),'下表面 '+v,'圆锥高 '+v,'高度量到顶点。板的下表面接触锥顶，上表面多算了板厚。'];
  },'锥高为 9−0＝9 厘米。10 厘米对应板的上表面。',' 厘米','下表面读数');
  inspect('math.cone-pour-fair-test','验证三分之一之前，先检查哪两个条件？','圆锥底直径 6 厘米、内高 9 厘米。选圆柱与它并排，比较两者的底面与高度。',['半径 6 高 9','半径 3 高 9','直径 6 高 3'],v=>{
    const w=[6,3,3][v],h=v===2?3:9;
    return [polygon([[30,120],[54,48],[78,120]],mint)+ellipse(54,120,24,5,sky)+cylinder(152,120,w*8,h*8),
      '圆锥半径 3','柱半径 '+w,'柱高 '+h,['底面积不同','等底等高','高度不同'][v],
      '圆锥直径 6 厘米，换成半径是 3 厘米。圆柱底面半径和高要逐一对应。'];
  },'选内半径 3 厘米、内高 9 厘米的圆柱。只有等底等高时才能直接用该容积关系。');
  movable('math.cone-cylinder-total-height','同底模型的两段高度怎样相加？','下部圆柱高 7 厘米，上部圆锥底面积 12 平方厘米。调整锥高，直到锥体积 12 立方厘米。',2,1,6,1,v=>[
    cylinder(116,129,22,56)+polygon([[94,73],[116,73-8*v],[138,73]],warm)+seg([116,73],[116,73-8*v],jade,2)+pointer([116,73-8*v],8),
    '柱高 7','锥高 '+v,'锥体积 '+4*v,'总高 '+(7+v),'圆锥体积等于 12×锥高÷3。圆柱与圆锥上下连接，两段高度相加。图中半径仅作示意。'
  ],'锥高为 3×12÷12＝3 厘米，模型共高 7＋3＝10 厘米。',' 厘米','锥高');
  movable('math.fixed-radius-cone-increment','圆锥增高四厘米，体积增加多少？','圆锥底面积保持 24 平方厘米。把高从 3 厘米调到 7 厘米，对比原来的虚线轮廓。',3,3,9,1,v=>[
    polygon([[81,126],[118,126-11*v],[155,126]],sky,blue)+wire([[81,126],[118,93],[155,126]],ochre,2,'4 3')+
      seg([118,126],[118,126-11*v],jade,2)+pointer([118,126-11*v],11),
    '高 '+v+' 厘米','原体积 24','新体积 '+8*v,'增加 '+8*(v-3),'每增加 1 厘米高，体积增加 24÷3＝8 立方厘米。图中底面半径为示意。'
  ],'体积增加 24×(7−3)÷3＝32 立方厘米。',' 厘米','高');
  inspect('math.surface-outline-and-solid','纸盒的一张平面是什么形状？','从长方体三个方向看，深色标出所选的一面，斜投影只是为了同时看清几个面。',['正面','顶面','侧面'],v=>{
    const A=[43,63],B=[151,63],C=[151,128],D=[43,128],E=[87,32],F=[195,32],G=[195,97],surfaces=[[A,B,C,D],[A,B,F,E],[B,F,G,C]];
    return [surfaces.map((p,i)=>polygon(p,i===v?teal:sky)).join(''),['正面','顶面','侧面'][v],'四条直边','四个直角','长方形',
      '所选面在实物上有四个直角。斜投影可能把直角画成斜角，判断时要看实物。'];
  },'长方体的每个面都是长方形，某些面也可能是正方形。');

  // Rearrange exact congruent sectors with alternating orientation. A
  // finite partition still has curved edges. Only its limit is a rectangle.
  const rearrange=(id,title,task,why)=>movable(id,title,task+' 只改变偶数等分份数，观察弧形边逐渐变平。',8,4,36,2,n=>{
    const a=180/n,h=48,dx=sin(a)*h,dy=cos(a)*h,left=118-(n-1)*dx/2;
    const art=r(n,i=>{
      const O=[left+i*dx,77+(i%2?-.5:.5)*dy],angle=i%2?90:-90;
      return arcPath(O,h,angle-a,angle+a,i%2?pool:grass,0,true)+arc(angle-a,angle+a,i%2?blue:jade,h,O,1.6)+
        seg(O,orb(angle-a,h,O),ink,.75)+seg(O,orb(angle+a,h,O),ink,.75);
    });
    return [art+txt(118,26,'每片圆心角 '+number(360/n)+'°',185,ink,13)+txt(118,133,'上下各 '+n/2+' 片',186,ink,13),
      n+' 等分','弧边共半周','高接近 r','长接近 πr',
      '上排的弧与下排的弧各自合计是半个圆周。拼图边还略弯，分得越细，形状越接近长方形。'];
  },why,' 片','扇形份数');
  rearrange('math.cylinder-rearranged-base','近似长方体的长边用了多少段圆弧？','只看圆柱底面，周长 31.4 厘米。等分后把扇形上下交错排列。','长边接近半个圆周长，31.4÷2＝15.7 厘米。');
  rearrange('math.circle-area-sector-rearrange','圆拼成近似长方形后，哪一段对应高？','圆的半径为 r，左右两条斜边都是一段半径。','随着份数增加，侧边越来越接近竖直。近似长方形的高取圆的半径 r。');
  rearrange('math.bnu-six-upper-circle-strips','杯垫重排后的长边为什么约为半个周长？','将圆杯垫切成等大的扇形，上下交错放置。','每一排只用了一半的弧。长边接近原圆周长的一半，即 πr。');
  const track=(h,w,c,z=2.2,straight=c)=>arc(90,270,c,h,[118-w/2,78],z)+arc(-90,90,c,h,[118+w/2,78],z)+
    l(118-w/2,78-h,118+w/2,78-h,straight,z)+l(118-w/2,78+h,118+w/2,78+h,straight,z);
  movable('math.stadium-track-straights-and-two-semicircles','两块半圆弯道可以合成哪条线？','两段直道各长 50 米。用半径 20 米的弯道举例，把两直段等长缩短到 0。',50,0,50,5,v=>[
    track(40,2*v,blue,3,jade)+l(118-v,38,118-v,118,ink,1,'3 3')+l(118+v,38,118+v,118,ink,1,'3 3'),
    '各直段 '+v,'合计 '+2*v,'弯道 40π 米',v?'两段半圆':'合为整圆','弯道半径不变。直段收至 0 时，两段蓝色半圆恰拼成整圆。'
  ],'两弯道的长度等于半径相同的一个整圆周长，按 2πr 计算。题中的直段共 100 米，另计。',' 米','各直段长');
  const race=(id,title,task,start,step,why,mode=0)=>movable(id,title,task+' 同色两直段的长度不随半径改变。图中内道半径取 6 米示例。',start,mode===2?.1:0,4,step,v=>{
    const offset=mode===2?-.1:0,diff=fmt(v+offset),base=mode===2?6.3:6,out=base+diff;
    return [track(5.2*base,84,blue,2.4)+track(5.2*out,84,jade,2.4)+seg([76,78],[76,78-5.2*base],blue,1.6,'3 3')+
      seg([160,78],[160,78-5.2*out],jade,1.6,'3 3')+txt(118,83,'同长直段',80,ink,13),
      '半径差 '+diff,'每圈差',mode===1||mode===2?fmt(2*diff)+'π 米':fmt(6.28*diff)+' 米',diff>0?'外道较长':diff===0?'两道等长':'第二线较短',
      (mode===2?'第二计量线与第一计量线的半径差为 '+v+'＋0.2−0.3＝'+diff+' 米。':'两段半圆合成整圆，周长差为 2π×'+diff+'。')+(mode?'':'读数按 π＝3.14。')];
  },why,' 米',mode===2?'内沿半径差':'半径差');
  race('math.work-out-a-starting-offset-that-equalizes-track-distances-for-a-given-finish','同终点跑一圈，外道从哪里起跑？','外道弯道半径比内道大 1 米，π 取 3.14。',.5,.5,'一圈多 2×3.14×1＝6.28 米。外道起点应沿前进方向前移 6.28 米。');
  race('math.pep6a-lane-start','两条路直道一样长，为什么仍要错开起点？','调节外道和内道的半径差。',2,.5,'外道的弯道更长，为使一圈的计跑路程相等，外道起点应沿前进方向前移。',1);
  race('math.compute-individual-track-lap-lengths-from-lane-centerline-radius-differences','两段半圆上的距离差怎样相加？','相邻计量线半径相差 1 米，取 π＝3.14。',2,.5,'两段半圆合计一整圆，两圈长度差为 2×3.14×1＝6.28 米。');
  race('math.correct-lane-staggers-for-unequal-measurement-offsets','计量线偏移会改变前移量吗？','第一道从内沿外移 0.3 米，第二道外移 0.2 米。把两内沿半径差调到 1.2 米。',1,.1,'计量线半径差 1.2＋0.2−0.3＝1.1 米，第二道比第一道多 2.2π 米，起点前移 2.2π 米。',2);
  race('math.track-common-start-bias','整圈多三π米，弯道半径多多少？','两道直段长度相同，调节半径差，使整圈差为 3π 米。',1,.25,'2π×半径差＝3π，半径差为 1.5 米。',1);
  movable('math.check-a-sports-field-layout-against-the-entire-available-width-and-length','跑道宽度要在直径上加几次？','内侧弯道半径 16 米。向外添三条各宽 1 米的跑道，比较最宽处。',1,0,4,1,v=>[
    track(44,72,ink,1.5)+r(v,i=>track((17+i)*2.75,72,i%2?blue:jade,1.6))+seg([154,78-(16+v)*2.75],[154,78+(16+v)*2.75],ochre,2.5),
    '内侧半径 16','单侧加 '+v,'外半径 '+(16+v),'总宽 '+(32+2*v),
    '直径两端各增加 '+v+' 米宽。橙线表示最宽处。'
  ],'最外侧半径 16＋3＝19 米，宽度为 2×19＝38 米。',' 条','外侧跑道数');
  movable('math.measure-a-taut-loop-around-an-array-of-equal-round-cans','四个罐子的外角一共绕了几圈？','四个圆罐直径都是 6 厘米，俯视呈两行两列。沿紧绳依次点亮四个外角的弧。',1,1,4,1,v=>{
    const O=[[89,49],[147,49],[147,107],[89,107]],pts=[[89,20],[147,20],[176,49],[176,107],[147,136],[89,136],[60,107],[60,49]];
    return [O.map((P,i)=>disk(29,P)+arc(180+90*i,270+90*i,i<v?ochre:blue,29,P,3)).join('')+
      r(4,i=>seg(pts[i*2],pts[i*2+1],ink,1.8)),'半径 3','累计 '+90*v+'°','共 '+fraction(v,4)+' 圈','弧 '+fmt(1.5*v)+'π',
      '每个橙色外角都是 90° 的圆弧。这里只算弯曲部分，不计拉直的绳段。'];
  },'四段合成完整一周，π×6＝6π 厘米。',' 段','弯段数');
  inspect('math.bound-a-circle-area-with-full-and-boundary-grid-cells','只知道整格和部分格，能把面积夹在哪两个数之间？','把四分之一圆内的整格和被弧穿过的格子分开计数。示意方格只作清点，不重排为圆形。',['只算整格','部分格全算'],v=>[
    grid(44,30,25,6,3,(x,y,j)=>j<17?b(x,y,22,22,j<12?jade:v?gold:sky,2):'')+note(117,130,'整格 12　部分格 5'),
    '每格 1 平方厘米','四分之一 '+(v?17:12),'整圆 '+(v?68:48),v?'上界':'下界',
    v?'五个部分格都按整格计算，会多算。':'只计算完整覆盖的格子，会少算。'
  ],'下界 4×12＝48，上界 4×(12＋5)＝68，单位平方厘米。');
  movable('math.derive-the-half-area-of-a-square-inscribed-in-a-circle-within-a-square','圆内最大正方形的对角线是谁？','圆在边长为 6 厘米的正方形内。把内正方形对角线增大到恰好触及圆周。',4,1,7,.5,v=>{
    const A=regular(4,centre,v*8,0);
    return [b(70,30,96,96,sky,0,blue,1.6)+disk(48,centre,paper)+polygon(A,v>6?warm:mint)+seg(A[0],A[2],jade,2)+
      seg(A[1],A[3],blue,2)+handle(A[0],8),'直径 6','对角线 '+v,'面积 '+fmt(v*v/2,3),v>6?'顶点越界':v===6?'顶点都在圆周':'尚可增大',
      '正方形由两条相等且垂直的对角线分成四块等大的三角形。面积等于对角线平方的一半。'];
  },'圆的直径和内正方形对角线都是 6 厘米，面积 6×6÷2＝18 平方厘米。',' 厘米','内正方形对角线');
  movable('math.recover-an-outer-radius-from-a-uniform-border-and-choose-the-requested-region','围栏里面要算环路还是整个圆？','平台直径为 12 米，环路宽 2 米。改变环路宽度，观察外圆半径和全部占地。',1,0,4,.5,v=>[
    disk(5.7*(6+v),centre,warm)+disk(34.2,centre,mint)+seg(centre,orb(0,34.2),jade,3)+seg(orb(0,34.2),orb(0,5.7*(6+v)),ochre,3)+handle(orb(0,5.7*(6+v)),5.7),
    '内半径 6','环宽 '+v,'外半径 '+(6+v),'面积 '+fmt(3.14*(6+v)**2,3),'π 取 3.14。围栏内含绿色平台和黄色环路。面积单位为平方米，读数最多保留三位小数。'
  ],'外半径为 12÷2＋2＝8 米。总占地为 3.14×8²＝200.96 平方米。',' 米','环路宽');
  const radiusMeasure=(id,title,task,lo,hi,start,why,mode,unit='厘米')=>movable(id,title,task+' 金点移动半径，观察周长和直径同时变化。',start,lo,hi,.5,v=>{
    const s=56/hi,r=s*v;
    return [disk(r)+seg(orb(180,r),orb(0,r),jade,3)+mark(centre)+handle(orb(0,r),s),
      '半径 '+v,'直径 '+v*2,'周长 '+fmt(6.28*v),'周长比 3.14',
      '图中长度单位为'+unit+'，圆周率取 3.14。'+(mode?'按题中精度，用周长除以直径得到相同的近似比值。':'周长随着半径成正比改变。')];
  },why,' '+unit,'半径');
  radiusMeasure('math.estimate-a-common-circumference-to-diameter-ratio-from-multiple-measured-circles','同一圆的周长与直径之比怎样读？','把直径调到实测的 20 厘米，对照约 62.8 厘米的周长。',4,13,8,'按测量数据 62.8÷20＝3.14，这是圆周率的近似值。',true);
  radiusMeasure('math.pep6a-fence-opening','围着花坛走一圈有多远？','将花坛半径调到 4 米。',2,8,3,'圆周长为 2×3.14×4＝25.12 米。',false,'米');
  movable('math.pep6a-measure-rim','绕多少才能量到整圆的周长？','让细线紧贴图中的圆盘外缘。从顶端开始沿顺时针方向绕行，观察首尾位置。',240,0,360,15,v=>{
    return [disk()+(!v?'':v===360?d(...centre,51,'none',jade,4):arc(-90,v-90))+mark(orb(-90),blue,5)+bead(...orb(v-90),5),
      '已绕 '+v+'°','整周的 '+fraction(v,360),v===360?'首尾相接':'尚未绕满',v===360?'量此段':'继续绕行',
      '起始点在圆盘最上方，金点表示当前终点。线要贴着外缘，恰好绕一圈。'];
  },'从起点到第一次完整绕回起点所用的那段线就是周长，不计多余接头。','°','绕行角度');
  inspect('math.pep6a-boundary-area','桌面的边线和桌面的大小是同一个量吗？','在圆桌面示意图上切换测量对象。示例半径为 1 米。',['沿边绕一圈','铺满桌面'],v=>[
    disk(53,centre,v?mint:paper)+d(...centre,53,'none',v?blue:ochre,v?1.7:4)+seg(centre,orb(0,53),ink,2),
    v?'覆盖区域':'外边线',v?'需要面积':'需要周长',v?'平方单位':'长度单位',v?'π 平方米':'2π 米',
    v?'软垫要覆盖整个圆形区域，应该量面积。':'边线只描述桌面外缘有多长。'
  ],'软垫要覆盖桌面，所以求圆面积 πr²。');
  movable('math.pep6a-ring-gap','同样的圆孔会影响两个圆环的面积差吗？','两外半径分别为 6 米、5 米，共同内半径调到 3 米。',2,1,4,.5,v=>[
    r(2,i=>disk((6-i)*7,[68+i*99,78],i?mint:sky)+disk(v*7,[68+i*99,78],paper)),'内半径 '+v,'甲 '+(36-v*v)+'π','乙 '+(25-v*v)+'π','差 11π',
    '两边同时扣去 '+v*v+'π 平方米，面积差仍等于两个外圆的面积差。'
  ],'只需比较两个外圆，差为 π(6²−5²)＝11π 平方米。',' 米','共同内半径');
  movable('math.bnu-six-upper-disk-mask','半径六厘米的杯垫要裁三片','从中心到边缘长 6 厘米。每次增加一个完整圆，不计余料。',1,1,4,1,v=>[
    r(v,i=>disk(27,[84+68*(i%2),48+60*Math.floor(i/2)],mint)),'半径 6','单片 113.04','共 '+v+' 片','合计 '+fmt(113.04*v),
    '面积单位为平方厘米。π 取 3.14，每片面积为 3.14×6²。'
  ],'3×3.14×6²＝339.12 平方厘米。',' 片','数量');
  movable('math.bnu-six-upper-rim-increment','外沿加宽一厘米，周长多多少？','取原半径为 4 厘米示意。调整外沿厚度，比较两个圆的周长，取 π＝3.14。',.5,0,3,.5,v=>[
    disk((4+v)*8,centre,warm)+disk(32)+seg(orb(0,32),orb(0,(4+v)*8),ochre,3)+handle(orb(0,(4+v)*8),8),
    '内周长 25.12','外 '+fmt(6.28*(4+v)),'加宽 '+v,'周长差 '+fmt(6.28*v),'外圆周长减内圆周长，原半径对应的部分相消。长度单位为厘米。'
  ],'周长差＝2×3.14×1＝6.28 厘米，与原半径无关。',' 厘米','增加宽度');
  movable('math.broken-semicircle-route','一条大半圆弧与两条小半圆弧怎样比？','甲的直径为 12 米。把乙的两段直径分为 5 米与 7 米，保持合计 12 米。只走圆弧。',6,1,11,1,v=>{
    const x=29+15*v;
    return [arc(180,360,blue,90,[119,126])+arc(180,360,jade,7.5*v,[29+7.5*v,126])+arc(180,360,jade,7.5*(12-v),[x+7.5*(12-v),126])+
      seg([29,126],[209,126],ink,1,'3 3')+handle([x,126],15),'直径和 12','分成 '+v+' 与 '+(12-v),'蓝弧 6π 米','绿弧 6π 米',
      '半圆弧长为直径乘 π/2。绿色两段弧的直径相加，仍然是 12。'];
  },'甲长 12π/2＝6π 米，乙长 (5＋7)π/2＝6π 米，两条路线一样长。',' 米','第一段直径');
  movable('math.use-a-partition-of-one-diameter-to-compare-sums-of-circle-circumferences','把一段直径分成三段，周长之和会改变吗？','大圆直径 18 厘米。中间小圆直径取 6，调节两侧的分段，保持三段之和不变。',4,2,10,1,v=>{
    let x=64;const art=[v,6,12-v].map((z,i)=>{const P=[x+3*z,78];x+=6*z;return disk(3*z,P,[warm,mint,sky][i])}).join('');
    return [disk(54,centre,paper)+art+seg([64,78],[172,78],ink,1.7)+handle([64+6*v,78],6),
      '直径合计 18',v+'＋6＋'+(12-v),'各乘 π','周长和 18π',
      '三段直径首尾相接。π×'+v+'＋π×6＋π×'+(12-v)+'＝18π 厘米。'];
  },'三个小圆周长之和是 π 乘三段直径之和，等于 18π 厘米。',' 厘米','左圆直径');
  movable('math.name-minor-major-and-semicircular-arcs-with-the-needed-waypoint','同一对端点之间，哪条路更长？','调整较小圆心角，A、B 始终位于圆上且不是同一直径的两端。',126,20,175,1,v=>[
    disk()+arc(-90,v-90,jade)+arc(v-90,270,ochre)+seg(orb(-90),orb(v-90),blue,1.5,'4 3')+mark(orb(-90))+mark(orb(v-90)),
    '两段弧','绿 '+v+'°','橙 '+(360-v)+'°','橙色为优弧','绿色短弧小于半圆，橙色长弧大于半圆。两段弧只有在端点对径时才等长。'
  ],'较长的弧大于半圆，叫优弧。','°','较小圆心角');

  inspect('math.include-the-diameter-when-the-perimeter-is-the-closed-boundary-of-a-semicircular-piece','半圆的边缘只有一段弧吗？','半圆卡片直径 14 厘米。按包边路线先走弧线，再沿直径回到起点。',['沿弧走','补直径','合计'],v=>[
    arcPath([119,115],78,180,360,sky,0,true)+arc(180,360,v===1?blue:ochre,78,[119,115],4)+seg([41,115],[197,115],v?jade:ink,v?4:1)+note(119,138,'直径 14 厘米'),
    '包边路线','弧 7π','直段 14',['先计 7π','再加 14','共 7π＋14'][v],
    '弧长为整圆周长的一半。整个边界还包括一条直径。'
  ],'应按 14π÷2＋14 计算，结果为 7π＋14 厘米。');
  movable('math.infer-a-right-angle-from-area-relations-among-side-diameter-semicircles','以 d 为直径的半圆有多大面积？','调节直径 d，先读半径，再比较半圆和整圆。',6,2,12,1,v=>{
    const u=v*4.5;
    return [disk(u)+arcPath(centre,u,180,360,grass,0,true)+seg(orb(180,u),orb(0,u),blue,2)+mark(centre)+handle(orb(0,u),4.5),
      '直径 '+v,'半径 '+v/2,'整圆 '+v*v/4+'π','半圆 '+v*v/8+'π','半径为 d/2。将整圆面积 π(d/2)² 再除以 2。'];
  },'半圆面积为 πd²/8。','','直径 d');
  movable('math.bnu-eight-upper-semicircle','直角三角形外侧的三个半圆怎样比较？','三边分别为半圆直径。固定绿色面积 10 平方厘米，拖动蓝色面积到 6 平方厘米。',4,3,10,1,v=>{
    const w=20*Math.sqrt(v),h=20*Math.sqrt(10),A=[89-w/2,95],B=[89+w/2,95],C=[B[0],95-h],a=degrees(Math.atan2(-h,w));
    return [arcPath(mix(A,B),w/2,0,180,pool,0,true)+arcPath(mix(B,C),h/2,-90,90,grass,0,true)+
      arcPath(mix(A,C),Math.hypot(w,h)/2,a,a-180,warm,0,true)+polygon([A,B,C],paper)+squareMark(A,B,C),
      '半圆面积','蓝 '+v,'绿 10','橙 '+(v+10),'每一块半圆面积都等于直径平方乘 π/8。由勾股关系，蓝色和绿色的面积之和等于橙色面积。'];
  },'斜边作直径的半圆面积为 6＋10＝16 平方厘米。',' 平方厘米','蓝色面积');
  movable('math.pep6b-fence-paving','四周装围栏需要几条长和几条宽？','沿 8 米乘 3 米的长方形边界，逐段添加围栏。',1,1,4,1,v=>{
    const pts=[[38,48],[198,48],[198,108],[38,108]],length=Math.ceil(v/2)*8+Math.floor(v/2)*3;
    return [polygon(pts,mint,ink,1.4)+r(v,i=>seg(pts[i],pts[(i+1)%4],i%2?blue:jade,5))+mark(pts[0],ochre,5),
      '已围 '+v+' 边','长 '+Math.ceil(v/2)+' 条','宽 '+Math.floor(v/2)+' 条','共 '+length+' 米',
      '两条长边各 8 米，另两条宽边各 3 米。回到起点才算走完四周。'];
  },'围栏总长 2×(8＋3)＝22 米。','','边数');
  movable('math.compare-enclosed-areas-of-specified-regular-shapes-under-the-same-perimeter','围线固定二十四厘米，怎样围正方形？','改变正方形边长，使四条边的总长刚好等于 24 厘米。',4,2,9,1,v=>{
    const u=12*v;
    return [b(118-u/2,78-u/2,u,u,mint,1,jade,3)+handle([118+u/2,78],6),'边长 '+v+' 厘米','周长 '+4*v,'线长 24',v===6?'恰好围一周':v<6?'尚有剩余':'围线不够',
      '四边都长 '+v+' 厘米，共需 '+4*v+' 厘米。'];
  },'正方形的四条边相等，24÷4＝6 厘米。',' 厘米','边长');
  inspect('math.real-operations-exact-cancellation-before-rounding','能让带 π 的两项先相遇吗？','在 (18＋π)＋(−π−7) 中，带着每项的符号重新分组。',['原顺序','成对分组','合并'],v=>{
    const parts=v===2?['11','0']:v?['18','−7','π','−π']:['18','π','−π','−7'];
    return [parts.map((s,i)=>{const x=118+48*(i-(parts.length-1)/2);return b(x-21,47,42,45,s.includes('π')?sky:mint,5)+t(x,75,s,ink,16)}).join('')+
      txt(118,121,['(18＋π)＋(−π−7)','(18−7)＋(π−π)','11＋0'][v],190,jade,14),
      '交换与结合','常数和 11','π 项和 0','总和 11','两个带 π 的项互为相反数，直接相加得 0，无需使用 π 的近似值。'];
  },'把 18 与 −7 相加，把 π 与 −π 相加，合计为 11。');
  inspect('math.minimize-closed-box-area-among-single-layer-aligned-cylinder-factor-pairs','同装十八个圆柱，哪种排法省侧面材料？','每个底面直径取 1 单位，箱子与圆柱高度相同且紧贴外缘。图中按不同缩放比例摆放。',['1×18','2×9','3×6'],v=>{
    const rows=v+1,cols=18/rows,w=Math.min(183/cols,97/rows),x=118-cols*w/2,y=78-rows*w/2;
    return [b(x,y,cols*w,rows*w,paper,0,ink,1.7)+grid(x,y,w,cols,rows,(x,y)=>d(x+w/2,y+w/2,w/2,mint,jade,.95)),
      '底面 '+cols+'×'+rows,'底面积 18','底周长 '+2*(cols+rows),v===2?'周长最小':'比较周长',
      '封闭箱的顶面、底面面积相同且各排法不变。侧面积等于底面周长乘同一高度。'];
  },'底周长依次为直径的 38、22、18 倍，3×6 排列的用料最少。');
  movable('math.weight-an-inner-disk-and-its-border-at-different-unit-area-rates','圆牌两部分的费用应分别乘谁？','中心圆每平方米 60 元，外沿环带每平方米 20 元。以米为单位，边宽固定 0.1。',.5,.2,1,.1,v=>{
    const s=50,h=fmt(v+.1),u=fmt(60*v*v,3),z=fmt(20*(h*h-v*v),3);
    return [disk(h*s,centre,warm)+disk(v*s,centre,mint)+seg(centre,orb(0,v*s),jade,2)+handle(orb(0,v*s),s),
      '外半径 '+h,'中心 '+u+'π 元','环带 '+z+'π 元','共 '+fmt(u+z,3)+'π 元',
      '绿色部分按半径 r 的圆面积收费，黄色部分按外圆扣除内圆后的面积收费。'];
  },'费用为 60πr²＋20π[(r＋0.1)²−r²] 元。',' 米','半径 r');
  movable('math.read-a-lower-bound-for-pi-from-a-truncated-positive-series','只保留前两项，得到上界还是下界？','材料给出 π²＝6(1＋1/4＋1/9＋…)。逐项加入正数，观察部分和。',2,1,10,1,v=>{
    let sum=0;
    const art=r(v,i=>{const w=6/(i+1)**2,x=28+sum*18;sum+=w;return b(x,58,w*18,30,i%2?jade:blue,0)});
    return [art+seg([28+18*Math.PI**2,42],[28+18*Math.PI**2,101],ochre,2)+note(118,126,'橙线表示 π² 的位置'),
      '前 '+v+' 项','部分和',number(sum,4),'小于 π²','没有算入的后续项都是正数，所以当前部分和仍偏小。'];
  },'前两项给出 6×(1＋1/4)＝7.5。还有正项被省略，所以 7.5＜π²。','','项数');

  const rectPts=(w,h,o=centre)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2,-h/2]].map(P=>addV(P,o));
  const rights=(pts,s=8)=>pts.map((_,i)=>squareMark(...corner(pts,i),s)).join('');
  const multiSeg=(pts,col=[jade,blue],sw=3)=>r(pts.length,i=>seg(pts[i],pts[(i+1)%pts.length],col[i%col.length],sw));
  const para=(w,h,a)=>{
    const A=[0,0],B=[w,0],D=polar(A,h,a),C=addV(B,D),{P:pts,s}=fit([A,B,C,D],157,86,118,78);
    return {pts,A:pts[0],B:pts[1],C:pts[2],D:pts[3],s};
  };
  const rectangleView=(w,h,scale=0)=>{
    const s=scale||Math.min(150/w,88/h),P=rectPts(w*s,h*s),[A,B,C,D]=P;
    return {s,P,A,B,C,D,g:polygon(P)+multiSeg(P)+rights(P)+tick(A,B,1,ink)+tick(D,C,1,ink)+tick(B,C,2,ink)+tick(A,D,2,ink)};
  };
  const cardRect=(id,title,task,w,h,why,mode=0)=>movable(id,title,task+' 保持四个角均为直角，改变水平边长。',w,Math.max(2,Math.min(w,h)-1),Math.max(w,h)+3,1,v=>{
    const {g,C,s}=rectangleView(v,h,Math.min(145/(Math.max(w,h)+3),88/h));
    return [g+handle(C,s/2),v===h?'正方形':'长方形','水平 '+v,'竖直 '+h,mode===1?'邻边和 '+(v+h):mode===2?'边长差 '+Math.abs(v-h):'周长 '+2*(v+h),
      '上下两边都长 '+v+'，左右两边都长 '+h+'。'+(v===h?'四边相等，也是正方形。':'两组对边各自等长。')];
  },why,'','水平边长');
  cardRect('math.compare-rectangles-by-square-corners-and-different-side-lengths','四个方角加两种边长，是哪种纸片？','原纸片邻边分别为 5 厘米、3 厘米。',5,3,'四角都是直角，纸片是长方形。邻边长为 3 和 5，所以原纸片不是正方形。');
  cardRect('math.bnu-three-upper-angle-sort','长方形与正方形共有哪种角？','先看相邻两边长 6 与 4，再将水平边也缩到 4。',6,4,'共同点是都有四个直角。长宽不同时，四条边不全相等。',2);
  cardRect('math.sh54-3a-nest-squares-inside-rectangles','收集有四个直角的卡片，正方形要放入吗？','观察四条边一样长的情形，再改变水平边。',5,5,'应放入。正方形四个角都为直角，是特殊的长方形。',2);
  cardRect('math.pep4a-classify-shapes','什么条件在所有长方形里都能看到？','观察绿色和蓝色两组对边与角上的直角记号。',7,4,'长方形四角均为直角，对边平行且相等。',2);
  cardRect('math.jj4a-poly-sides','只走过一个拐角要算几条边？','沙坑长 8 米、宽 3 米，只沿一长一宽走。',8,3,'一个拐角连接一长一宽，总共 8＋3＝11 米。',1);
  cardRect('math.sh54-3a-test-four-right-angles-and-equal-sides','一组邻边六厘米和四厘米，四角全直','检查四角的方角标记，再观察两种颜色对应的边。',6,4,'因为四个角都是直角，所以是长方形。',2);
  cardRect('math.jj4a-poly-check','两条相邻边确定后，另外两条长度和是多少？','四个角都是直角，邻边分别为 8 厘米和 5 厘米。',8,5,'分别与已知两条边相对，另两条也长 8 厘米和 5 厘米，和为 13 厘米。',1);
  cardRect('math.classify-a-shape-as-a-square-by-combining-rectangle-and-rhombus-conditions','矩形再加什么边长条件会成为正方形？','竖边固定为 6，拖动横边到相同长度。',8,6,'在矩形中，一组邻边相等就能推出四边相等，得到正方形。',2);
  const rotateSquare=(id,title,task,why)=>movable(id,title,task+' 旋转图形，观察每一边的长度与角上的方角。',0,0,90,5,v=>{
    const P=rectPts(78,78).map(a=>rotate(a,centre,v));
    return [polygon(P)+rights(P)+r(4,i=>tick(P[i],P[(i+1)%4])),v===45?'一角朝上':'正方形','四边相等','四个直角','两组对边平行',
      '转过 '+v+'°。图形的朝向变化，边长、角和两组平行关系都不变。'];
  },why,'°','纸片转角');
  rotateSquare('math.square-recognition-preserve-sides-corners','方形纸片转到一个角朝上怎么办？','把转角调至 45°。','它仍是正方形，四条边和四个直角都没有改变。');
  rotateSquare('math.jj4a-poly-special','正方形有几组平行边和几个直角？','先看边上的等长记号和角上的直角标记。','正方形两组对边分别平行，四个角都是直角，四边相等。');
  const latticeRect=(id,task,w,h,why,vertical=false)=>movable(id,'从方格补出对边长度',task+' 拖动格数，比较上、下两边或左、右两边。',vertical?h:w,2,vertical?6:9,1,v=>{
    const x=vertical?w:v,y=vertical?v:h,u=16,{A,B,C,D}=rectangleView(x,y,u);
    return [grid(A[0],C[1],u,x,y,(x,y)=>b(x,y,u,u,sky,0,paper,1))+multiSeg([A,B,C,D])+handle(C,vertical?-8:8,0,vertical),
      '完整方格','上、下 '+x+' 格','左、右 '+y+' 格','对边相等','同一列方格从下到上有 '+y+' 格，同一行从左到右有 '+x+' 格。'];
  },why,' 格',vertical?'竖边':'横边');
  latticeRect('math.bnu-three-upper-rectangle-grid','长方形上边长 7 格，右边高 4 格。',7,4,'下边与上边是对边，也要画 7 格。');
  latticeRect('math.construct-a-rectangle-from-two-given-lengths-by-transferring-them-onto-perpendicular-rays','以长方形左下角为起点，右行 6 格，向上 4 格。',6,4,'右边和左边一样长，应从右下角向上画 4 格。',true);
  movable('math.covered-rectangle-proof','被遮住的纸片有可能是正方形吗？','完整左边长 4 厘米，露出的上边已有 5 厘米。增减藏在纸下的长度。',2,0,4,1,v=>{
    const P=rectPts(17*(5+v),68,[78.5+8.5*v,78]);
    return [polygon(P)+rights(P)+b(121,28,88,98,'#e5cd9bcd',4,ochre,1.3)+note(77,36,'已见 5')+note(165,82,'遮住 '+v),
      '左边 4','全长 '+(5+v),'至少 5','大于左边','即使不加隐藏的长度，整条上边也已经比 4 厘米长。'];
  },'不能是正方形。露出的 5 厘米已经比完整左边的 4 厘米长。',' 厘米','隐藏长度');
  inspect('math.jj4a-right-corner','只测一个角能确定整个框的形状吗？','三角尺的直角对准左下角，切换可能的其他三边。',['长方形','梯形','一般四边形'],v=>{
    const A=[43,120],B=[193,120],C=[[193,34],[159,34],[171,48]][v],D=[43,34];
    return [polygon([A,B,C,D])+polygon([A,[109,120],[43,54]],warm,ochre)+squareMark(B,A,D,12),
      '已测一个角','左下 90°','其余待查','形状未唯一','三个图形都能让被检查的这一角与三角尺的直角完全贴合。'];
  },'能确认被检查的角是直角，仍无法据此断定另外三个角的大小。');
  const chooseQuad=(id,title,task,keys,why)=>inspect(id,title,task,keys.map(x=>['正方形','长方形','梯形','普通四边形','斜四边形','菱形','三角形','圆形'][x]),v=>{
    const k=keys[v],P=[rectPts(84,84),rectPts(149,78),[[42,117],[193,117],[164,39],[80,39]],[[43,107],[187,123],[175,38],[68,51]],
      [[39,114],[153,114],[197,42],[83,42]],[[43,78],[118,31],[193,78],[118,125]],[[47,119],[197,119],[128,37]],[]][k];
    const both=[0,1,4,5].includes(k),groups=both?2:k===2?1:0;
    return [(k===7?disk(51):polygon(P))+(both?multiSeg(P):k===2?seg(P[0],P[1],jade,3)+seg(P[2],P[3],jade,3):'')+
      (k<2?rights(P):''),k<6?'四边形':k===6?'三角形':'圆',groups+' 组对边平行',k<2?'四角全直':'未具四个直角',both?'平行四边形':'条件不全',
      '图中成对的彩色边互相平行。'+(both?'上下或斜向也可以组成平行关系。':k===2?'只有一组对边平行。':'不能找到两组分别平行的对边。')];
  },why);
  chooseQuad('math.parallelogram-opposite-edge-directions','哪一个有两组平行对边？','比较三种示例四边形。',[2,4,3],'一组水平边互相平行，另一组斜边也互相平行的四边形是平行四边形。');
  chooseQuad('math.bnu-two-lower-lattice-pattern','花窗中哪种轮廓有两组平行对边？','从四个花窗轮廓中查找两对方向一致的直边。',[7,6,5,2],'斜放的菱形有两组平行对边。');
  chooseQuad('math.jj4a-poly-groups','四张卡片中有几张满足两组对边平行？','逐张查看正方形、长方形、梯形和没有平行对边的四边形。',[0,1,2,3],'正方形和长方形符合，合计 2 张。');
  const tilt=(id,title,task,w,h,init,why,symbols='ABCD',detail=0)=>movable(id,title,task+' 保持四条边长度，调节左下角。',init,45,125,1,v=>{
    const {pts,A,B,C,D,s}=para(w,h,v);
    return [polygon(pts)+multiSeg(pts)+labels(pts,symbols)+ang(B,A,D,ochre,20)+ang(B,C,D,ochre,15)+
      (v===90?rights(pts,7):'')+(detail===1?seg(A,C,blue,1.5,'3 3')+seg(B,D,jade,1.5,'3 3'):''),
      '对角各 '+v+'°','邻角 '+(180-v)+'°','邻边 '+w+' 与 '+h,'周长 '+2*(w+h),
      detail===1?'两对角线长度约为 '+fmt(distance(A,C)/s)+' 和 '+fmt(distance(B,D)/s)+'。两者的平方和一直为 '+2*(w*w+h*h)+'。':
      '两组对边分别平行且相等。'+(v===90?'此时有四个直角。':'此时没有直角。')];
  },why,'°','左下角');
  tilt('math.bnu-two-lower-parallel-pair','第二根长棒放在相邻还是相对的位置？','用长为 8、5 的两对棒示例，上边已经放一根长棒。',8,5,68,'另一根长棒应放在上边的对面，也就是下边。平行四边形的对边长度相等。');

  tilt('math.bnu-two-lower-frame-change','正方形框拉斜后哪些量不变？','四根等长棒组成可活动的框，示例杆长为 6。',6,6,90,'四条边长度没有变，角可以改变。拉斜后仍是菱形，通常已经不再是正方形。');
  tilt('math.pep4a-opposite','哪一条边和甲乙一样长？','顶点依次是甲乙丙丁，甲乙＝8 厘米、乙丙＝5 厘米。',8,5,66,'丙丁与甲乙是对边，长度相同，为 8 厘米。','甲乙丙丁');
  tilt('math.pep4a-counterexample','平行四边形一定有直角吗？','把矩形框的一个角改成 60°，其余边仍然保持两组对边平行。',8,5,90,'一个角为 60° 的平行四边形，四个角分别为 60°、120°、60°、120°，就是反例。');
  tilt('math.jj4a-poly-overlap','斜着重叠的四边形如何分类？','纸条重叠区域有两组对边分别平行。把一个角调到 70°。',7,5,60,'两组对边分别平行，可判定为平行四边形。70° 说明它没有直角。');
  tilt('math.recover-parallelogram-adjacent-lengths-from-perimeter-and-opposite-side-pairs','角度改变会改变周长吗？','平行四边形邻边为 11 厘米和 7 厘米。',11,7,75,'对边相等，周长为 2×(11＋7)＝36 厘米。');
  tilt('math.derive-the-parallelogram-law-for-the-sum-of-squared-diagonal-lengths','两条对角线此消彼长，平方和会变吗？','平行四边形邻边 7 与 5。两条虚线表示对角线。',7,5,72,'由平行四边形定律，对角线平方和是两条邻边平方和的两倍，2×(7²＋5²)＝148。','ABCD',1);
  tilt('math.bnu-eight-lower-hinged','伸缩门张开后还有几组平行边？','示意图取一个平行四边形小格，各边长示意为 5。',5,5,58,'张开前后都是两组对边分别平行。');
  tilt('math.bnu-eight-lower-angle-rule','两组对角相等，邻角能确定吗？','两组对角分别相等，所以每组各有两个。调到 ∠A＝77°。',8,5,60,'2∠A＋2∠B＝360°，所以 ∠B＝180°−77°＝103°。');
  tilt('math.track-what-stays-fixed-in-a-folding-rhombus','四根十二厘米的硬杆，拉宽后哪一项不变？','四条边始终等长。调节底角，看两条虚线对角线变化。',12,12,90,'边长不变，周长始终为 4×12＝48 厘米。对角线和面积可随形状改变。','ABCD',1);
  tilt('math.derive-opposite-angle-equality-and-adjacent-supplementarity-in-parallelograms','相邻角怎样补成平角？','平行四边形 ABCD 中，调节 ∠A 至 74°，读出 ∠B。',8,5,65,'∠A＋∠B＝180°，所以 ∠B＝106°。');
  tilt('math.derive-two-parallel-side-pairs-from-equality-of-both-opposite-angle-pairs','两对角都相等，∠A＋∠B 是多少？','取 ∠A＝∠C、∠B＝∠D 的四边形，改变其中一个角。',8,6,65,'2(∠A＋∠B)＝360°，故 ∠A＋∠B＝180°。');
  tilt('math.derive-four-right-angles-from-a-single-right-angle-in-a-parallelogram','平行四边形的 D 角和 B 角相差多少？','调至 ∠B＝90°，观察对角 D。',8,5,70,'平行四边形的对角相等，∠D＝∠B＝90°。');
  tilt('math.bnu-eight-lower-opposite','把两条相对的边加在一起','AB 长 11，BC 长 7。沿绿色标记找出 CD。',11,7,60,'CD＝AB＝11，所以两边和为 22。');
  tilt('math.certify-a-rectangle-from-three-right-angles-and-reject-incomplete-corner-checks','已有三个直角，最后一个还能改变吗？','先将左下角调到 90°。示例显示四边形中三个角都是直角的情形。',8,6,80,'任何四边形的内角和都是 360°。扣掉三个 90°，第四个角仍为 90°。');
  inspect('math.distinguish-possible-from-necessary-quadrilaterals-when-one-side-is-hidden','遮住左边后能判定是哪一类吗？','上、下边平行，露出的右边斜着。揭开纸片，看两种可能的补法。',['遮住','平行补法','不平行补法'],v=>{
    const P=[[41,118],[165,118],[199,39],[v===2?43:75,39]];
    return [polygon(P)+seg(P[0],P[1],jade,3)+seg(P[2],P[3],jade,3)+seg(P[1],P[2],blue,3)+(v?seg(P[0],P[3],v===1?blue:ochre,3):b(24,22,72,112,warm,2,ochre,1)),
      '上、下平行',v===0?'左边未知':v===1?'左、右平行':'左、右不平行',v===0?'可能有两种':v===1?'平行四边形':'梯形','右边不变',
      v?'这是一种和露出部分相符的补法。':'两种补法都能与露出来的线条相接。'];
  },'无法唯一判断。左边与右边平行时是平行四边形，不平行时是梯形。');
  movable('math.split-a-parallelogram-into-two-trapezoids-by-choosing-the-endpoints-of-a-cut','怎样剪出两块都只有一组平行边的梯形？','上下边各长 8 厘米。固定上端口距左端 2 厘米，调节下端口，试试 2 和 5 厘米。',2,1,7,1,v=>{
    const A=[38,123],B=[198,123],C=[198,33],D=[38,33],P=[78,33],Q=[38+20*v,123];
    return [polygon([A,Q,P,D],mint)+polygon([Q,B,C,P],sky)+seg(P,Q,ochre,3)+handle(Q,20),
      '上端 2','下端 '+v,v===2?'竖直切口':'倾斜切口',v===2?'两个长方形':'两个梯形',
      v===2?'两点距各自左端一样远，切口也与左右边平行。':'两点距各自左端不同，切口与左右两边不平行。'];
  },'上端取 2 厘米、下端取 5 厘米，切口倾斜。两块都只保留上下这一组平行边。',' 厘米','下端距左端');
  const slopePair=(id,title,task,flip,why)=>movable(id,title,task+' 调节相平行的两边中较短的一条。用对称图形作示例。',4,2,10,1,v=>{
    const y=flip?36:120,z=flip?120:36,a=[39,y],q=[197,y],c=[118+7.9*v,z],d=[118-7.9*v,z];
    return [polygon([a,q,c,d])+seg(a,q,jade,3)+seg(c,d,jade,3)+seg(a,d,blue,2.5)+seg(q,c,blue,2.5)+handle(c,7.9),
      '长边 10','另一边 '+v,v===10?'两组平行':'仅一组平行',v===10?'长方形':'梯形',
      v===10?'两个底边等长时，左右两边也平行。':'左、右两边张开的方向不同，延长后会相交。'];
  },why,'','另一边');
  slopePair('math.quadrilateral-classes-by-parallel-pairs','上下平行，左右延长会相交','在两组对边中检查恰好平行的组数。',false,'左右两边延长相交，说明不平行。只有上下平行，按题中定义为梯形。');
  slopePair('math.jj4a-poly-channel','水渠截面上宽下窄，哪些边平行？','水渠的上下边平行，左右边不平行。',true,'这个四边形只有一组对边平行，是梯形。');
  const trapezoidLegs=(id,title,task,why)=>movable(id,title,task+' 固定下底 10 和两腰各 5，关于竖直中线对称地调节上底。',4,2,9,1,v=>{
    const h=Math.sqrt(25-((10-v)/2)**2),A=[38,119],B=[198,119],C=[118+8*v,119-16*h],D=[118-8*v,119-16*h];
    return [polygon([A,B,C,D])+multiSeg([A,B,C,D])+tick(A,D)+tick(B,C)+handle(C,8),
      '等腰梯形','下底 10','上底 '+v,'周长 '+(20+v),'蓝色两腰都长 5 厘米，只有绿色两底互相平行。'];
  },why,' 厘米','上底');
  trapezoidLegs('math.classify-right-and-isosceles-trapezoids-by-their-legs-and-base-angles','两条腰都长五厘米说明什么？','上下两底平行且不等长，用下底长 10 厘米示意。','只有一组平行对边，两腰相等，所以是等腰梯形。');
  trapezoidLegs('math.jj4a-poly-legs','两条腰计入了几次？','上底 4 厘米、下底 10 厘米、两腰各 5 厘米。','梯形四边相加，4＋10＋5＋5＝24 厘米。');

  const bisect=(id,title,task,x,q,start,fn,why,settings={})=>{
    const {angle=52,unit='',name='AC',lo=3,hi=12,step=1,display=null}=settings;
    movable(id,title,task+' 蓝线与绿线交于 O。观察两条线上同样的刻痕。',start,lo,hi,step,v=>{
      const u=x(v),z=q(v),a=typeof angle==='function'?angle(v):angle,A=[-u/2,0],C=[u/2,0],B=polar([0,0],z/2,-a),D=times(B,-1),
       {P:pts}=fit([A,B,C,D]),[l,b,r,d]=pts,O=mix(l,r);
      return [polygon(pts)+seg(l,r,blue,2.6)+seg(b,d,jade,2.6)+tick(l,O,1,ink)+tick(O,r,1,ink)+tick(b,O,2,ink)+tick(O,d,2,ink)+
        (a===90?squareMark(b,O,r):'')+labels(pts,'ABCD')+mark(O)+note(O[0]-10,O[1]-6,'O')+(display?display(pts,O,v):''),
        'AC＝'+u,'BD＝'+z,'AO＝'+u/2,'BO＝'+z/2,fn(u,z,v)];
    },why,unit,name);
  };
  bisect('math.parallelogram-diagonals-bisect','从中心到顶点，读到的是整条吗？','平行四边形两对角线交于 O。示例取 BD＝10，把 AO 调到 8。',v=>v*2,()=>10,6,(u,q)=>'AO＝OC＝'+u/2+'，所以整段 AC＝'+u+'。','平行四边形两对角线互相平分，AC＝2×AO＝16。',{name:'AO',lo:4,hi:10});
  bisect('math.prove-and-use-equal-rectangle-diagonals-and-their-four-equal-half-lengths','矩形的两条对角线各自多长？','矩形的一条对角线 AC 长 16。调节对角线长度，比较 OA 与 OD。',v=>v,v=>v,12,(u,q)=>'两条对角线等长且互相平分。OD 和 BO 同为 '+q/2+'。','BD＝AC＝16，OD＝BD/2＝8。',{lo:6,hi:20});
  bisect('math.construct-a-rhombus-from-two-full-diagonal-lengths-using-a-common-perpendicular-midpoint','菱形的第二条对角线向哪两侧量？','先画长 14 厘米的 AC，过中点作垂线。把另一条对角线的全长调到 8 厘米。',()=>14,v=>v,6,
    (u,q)=>'从 O 向上、向下各取 '+q/2+' 厘米，得到 B 与 D。','两对角线垂直平分。向两侧各量 8÷2＝4 厘米。',{angle:90,name:'BD',lo:4,hi:14,unit:' 厘米'});
  bisect('math.certify-a-square-from-bisecting-equal-perpendicular-diagonals-and-test-missing-conditions','互相平分够不够判定平行四边形？','保持两条对角线长度为 14 和 10 作示例。调节两线夹角，始终使两者中点重合。',()=>14,()=>10,53,
    (u,q,v)=>'两对相对的三角形均可用两边及夹角对应相等证明全等。当前对角线所夹的一个角为 '+v+'°。','两对角线互相平分时，四边形是平行四边形。是否为矩形或菱形还需更多条件。',{angle:v=>v,name:'对角线夹角',lo:42,hi:133,unit:'°'});
  bisect('math.bnu-eight-lower-halves','两条对角线的长度差怎样分给两半？','AC 长 26，BD 长 18。调节 AC，比较 AO 与 BO。',v=>v,()=>18,22,
    (u,q)=>'AO−BO＝'+u/2+'−'+q/2+'＝'+(u-q)/2+'。','两条线都由交点平分，所以 AO−BO＝(26−18)÷2＝4。',{lo:16,hi:32});
  bisect('math.bnu-eight-lower-fractions-mid','先取一半再取三分之一','E 在 OA 上，OE＝OA/3。调到 AC＝24，看黄色三等分点 E。',v=>v,()=>16,18,
    u=>'OA＝'+u/2+'，OE＝'+u/2+'÷3＝'+number(u/6)+'。','OA＝24÷2＝12，OE＝12÷3＝4。',{lo:12,hi:30,step:3,display:([A],O)=>named(mix(O,A,1/3),'E',0,13,ochre)});
  bisect('math.rhombus-diagonal-half-pair','菱形对角线怎样分成四段？','AC＝12 厘米，BD＝8 厘米。拖动 AC，观察 AO 和 BO。',v=>v,()=>8,10,
    (u,q)=>'蓝色线段一半为 '+u/2+'，绿色线段一半为 '+q/2+'，单位为厘米。','AO＝AC÷2＝6 厘米，BO＝BD÷2＝4 厘米。',{angle:90,lo:6,hi:18,unit:' 厘米'});
  const centreChord=(id,task,z,side,why)=>movable(id,'过中心的弦怎样分成两半？',task+' 沿对边移动 E，F 同步移动。长度按给定 OE 标定。',40,20,80,5,v=>{
    const {pts,A,B,C,D}=para(9,6,67),O=mix(A,C),E=mix(A,side?D:B,v/100),F=mix(O,E,-1),s=distance(O,E)/z;
    return [polygon(pts)+seg(A,C,ink,1.2,'3 3')+seg(B,D,ink,1.2,'3 3')+seg(E,F,jade,3)+tick(O,E,1,blue)+tick(O,F,1,blue)+
      labels(pts,'ABCD')+mark(O)+named(E,'E',side?-11:0,side?0:12)+named(F,'F',side?11:0,side?0:-12)+
      handle(E,side?(D[1]-A[1])/100:(B[0]-A[0])/100,0,side),
      '半转中心 O','OE＝'+z,'OF＝'+fmt(distance(O,F)/s),'EF＝'+2*z,
      '绕 O 半转，E 与 F 对应，OE 与 OF 等长。改变示例方向时，图中用 OE 重新标定长度。'];
  },why,'%','E 沿边位置');
  centreChord('math.prove-a-central-chord-through-a-parallelogram-diagonal-intersection-is-bisected','E、F 分别落在 AB、CD 上。已知 OE＝5。',5,false,'O 是平行四边形的中心，所以 OE＝OF＝5。');
  centreChord('math.bnu-eight-lower-transversal','过 O 的直线与两条对边分别交于 E、F，OE 为 6.5 厘米。',6.5,false,'OE 与 OF 相等，EF＝2×6.5＝13 厘米。');
  centreChord('math.recover-a-central-cut-from-one-half-and-the-perimeter','直线分别交 AD、BC 于 E、F，OE 长 4.5 厘米。',4.5,true,'EF＝2×4.5＝9 厘米。');
  movable('math.bnu-eight-lower-double-mid','只平分了一条对角线可以吗？','一条对角线被 O 分成 6 与 6，另一条上端长 4。将下端调到 5，再看哪一项条件缺失。',4,2,7,1,v=>{
    const O=[119,72],A=[71,72],B=[143,40],C=[167,72],D=[119-6*v,72+8*v];
    return [polygon([A,B,C,D])+seg(A,C,blue)+seg(B,D,jade)+tick(A,O)+tick(O,C)+labels([A,B,C,D],'ABCD')+
      mark(O)+handle(D,8,0,true),'AO＝OC＝6','BO＝4','DO＝'+v,v===4?'互相平分':'不互相平分',
      v===4?'两条对角线被同时平分，得到平行四边形。':'BO 和 DO 不相等，O 只平分 AC。'];
  },'给定值为 4 和 5，一条对角线没有被另一条平分。平行四边形必须两条都被平分，所以这不是平行四边形。','','DO');
  const splitCard=(id,title,task,rect,why)=>inspect(id,title,task+' 从 A 连接 C，再分别查看两块区域。',['原纸片','沿 AC 分开','比较两块'],v=>{
    const {pts,A,B,C,D}=para(9,6,rect?90:65);
    return [polygon(pts,sky)+(v?polygon([A,B,C],mint)+polygon([A,C,D],warm)+seg(A,C,blue,3):'')+
      (v===2?tick(A,B)+tick(C,D)+tick(B,C,2)+tick(A,D,2):'')+labels(pts,'ABCD'),
      v?'三角形 2 块':'整张纸片','AB＝CD','BC＝AD',v?'AC 是公共边':'四个顶点',
      ['切口从一个角到不相邻的另一个角。','每块都有两条原边和共同的对角线。','两对原边分别相等，公共边 AC 相等，所以两块全等。'][v]];
  },why);
  splitCard('math.jj4a-poly-cut','一刀沿对角线，切出几张三角形纸片？','在长方形 ABCD 上找两个不相邻的顶点。',true,'对角线 AC 将长方形分成两个三角形。');
  splitCard('math.show-opposite-complementary-parallelogram-regions-have-equal-areas-along-a-diagonal','一条对角线为什么能平分面积？','把平行四边形沿对角线分成两块。',false,'△ABC≌△CDA，两块面积相等，各为原平行四边形的一半。');
  splitCard('math.bnu-eight-lower-rationale','用三边相等证明全等，还少哪一条？','已知 AB＝CD、BC＝AD，把目光移到对角线上。',false,'还要写 AC＝CA，这是公共边。三边对应相等，得到 △ABC≌△CDA。');
  const halfTurn=(id,title,task,why,rect=false)=>movable(id,title,task+' 操作转角，让绿色图形转过半周。',35,0,180,5,v=>{
    const P=rect?rectPts(88,58):[[68,104],[142,104],[168,52],[94,52]],O=centre,
      u=(rect?P.slice(0,3):P).map(Q=>rotate(Q,O,v));
    return [polygon(P,sky)+seg(P[0],P[2],blue,1.5,'4 3')+(rect?'':seg(P[1],P[3],blue,1.5,'4 3'))+
      polygon(u,'#48ba9699',jade)+mark(O,ochre,5)+mark(u[0],jade,4),
      '旋转 '+v+'°','中心 O',rect?'斜边中点':'对角线交点',v===180?(rect?'恰好拼成矩形':'完全覆盖'):'继续转到 180°',
      rect?'固定的蓝色对角线连接两个斜边端点。半转后，原直角与新直角分处两侧。':'一条对角线的两个端点距离 O 相等。绕 O 半转后，端点交换位置。'];
  },why,'°','转角');
  halfTurn('math.classify-quadrilaterals-formed-by-half-turn-gluing-two-congruent-triangles','半转两个全等直角三角形如何拼矩形？','蓝色框是目标矩形。绿色三角形从右下半部开始，围绕斜边中点转动。','让两块共用斜边。绕斜边中点转 180°，另两边分别对应平行，合成矩形。',true);
  halfTurn('math.bnu-eight-lower-centre','平行四边形转动时，中心放在哪里？','尝试把平行四边形绕两条对角线交点旋转。','取对角线交点为旋转中心，转过 180° 后与原图完全重合。');
  halfTurn('math.identify-central-symmetry-in-quadrilaterals-from-diagonal-midpoints','没有对称轴也可能有中心吗？','在斜平行四边形上找半转中心。','检查两条对角线的交点。互相平分意味着两组相对顶点都能绕该点半转互换。');
  const rightDiag=(id,title,task,q,init,lo,hi,why,unit)=>movable(id,title,task+' 保持一条边固定，改变另一边。',init,lo,hi,1,v=>{
    const {g,A,B,C,D}=rectangleView(v,q),z=Math.hypot(v,q);
    return [g+seg(A,C,ochre,3)+ang(B,A,C,ochre,16),'相邻边 '+v+'、'+q,'平方和 '+(v*v+q*q),'对角线',number(z),
      '对角线与两条相邻的边组成直角三角形。任意两点间的水平、竖直差都不超过对应边长。'];
  },why,unit,'水平边长');
  rightDiag('math.derive-the-diagonal-length-of-a-rectangle-or-a-square','十五乘八的长方形对角线是多少？','固定宽 8 厘米，调节长到 15 厘米。',8,12,8,18,'√(15²＋8²)＝17 厘米。',' 厘米');
  rightDiag('math.check-a-doorway-opening-by-the-maximum-straight-segment-in-its-plane','开口内最长的直线段在哪里？','在同一平面内考虑矩形开口，高 12 分米，调节宽至 9 分米。',12,7,4,14,'能取到的最大跨度是矩形对角线，√(9²＋12²)＝15 分米。',' 分米');
  movable('math.recover-shared-diagonal-via-square-area','无需开方能求对角线平方吗？','正方形面积为 81，调节边长使面积匹配。',7,3,11,1,v=>{
    const {P,A,C}=rectangleView(v,v,8);
    return [polygon(P)+seg(A,C,blue,3)+rights(P,6)+handle(C,4),'边长 '+v,'面积 '+v*v,'对角线平方',2*v*v,
      '直角三角形两直角边相等，所以对角线平方为两个正方形面积单位数之和。'];
  },'对角线平方为 81＋81＝162。','','边长');
  movable('math.use-the-sixty-degree-central-angle-in-a-rectangle','矩形的对角线怎样和短边组成等边三角形？','AB＝7。调节 ∠AOB 到 60°，观察两腰 OA、OB 与 AB 的长度。',75,48,112,1,v=>{
    const z=3.5/tan(v/2),P=rectPts(43,43/tan(v/2)),[A,B,C,D]=P,O=centre;
    return [polygon(P,sky)+polygon([A,B,O])+seg(A,C,blue)+seg(B,D,blue)+ang(B,O,A,ochre)+tick(O,A)+tick(O,B)+
      labels(P,'ABCD')+mark(O),'∠AOB '+v+'°','AB＝7','OA '+number(Math.hypot(3.5,z)),'AC '+number(2*Math.hypot(3.5,z)),
      '矩形对角线相等且互相平分，所以 OA＝OB。'+(v===60?'顶角为 60°，三边相等。':'调到 60° 检查第三条边。')];
  },'∠AOB＝60° 时，△AOB 为等边三角形，OA＝7，所以 AC＝14。','°','∠AOB');
  movable('math.track-opposite-segment-directions-in-a-four-side-rectangular-rebound','反弹后相对竖边的角如何读取？','小球向右下方到达水平边，再向右上方反弹。把与底边的角调到 34°。',28,15,48,1,v=>{
    const A=[44,124-74*tan(v)],T=[118,124],B=[192,A[1]],N=[118,25],L=[44,124],R=[192,124],Q=[192,26];
    return [b(44,26,148,98,sky,1,ink,1.4)+seg(T,N,ink,1.5,'3 3')+arrow(A,T,blue)+arrow(T,B,jade)+ang(L,T,A,blue,24)+
      ang(B,T,R,jade,24)+ang(T,B,R,ochre,14)+bead(...T,4),
      '入射段 '+v+'°','反弹段 '+v+'°','对右侧竖边',90-v+'°','蓝、绿角都相对水平边测量。它们与虚线法线方向的夹角分别是相应的余角。'];
  },'反弹后仍与水平边成 34°，与竖边的锐角为 90°−34°＝56°。','°','与水平边夹角');
  movable('math.use-two-strip-widths-as-altitudes-to-classify-their-overlap','两条同宽纸带的交集为什么总是菱形？','两带宽度均取 4 格。调节交角，比较重叠部分的相邻两条边。',64,42,132,1,v=>{
    const O=centre,t=2/sin(v),u=times([cos(v),-sin(v)],t*9),q=[t*9,0],P=[sub(sub(O,u),q),addV(sub(O,u),q),addV(addV(O,u),q),sub(addV(O,u),q)];
    return [b(22,60,192,36,sky,1,blue,1.4)+polygon(rectPts(116,36).map(P=>rotate(P,O,-v)),'#83ccaa88',jade,1.4)+
      polygon(P,warm,ink)+tick(P[0],P[1])+tick(P[1],P[2]),
      '同宽 4','邻边长 '+number(t*2),'另一边 '+number(t*2),'四边相等','交集的两组对边分别平行。以相邻边轮流作底时，对应的高都等于纸带宽，面积也没变。'];
  },'交集先由两组对边平行得到平行四边形。相同面积除以相同高，底边等长，因此它是菱形。','°','交角');
  inspect('math.find-the-side-intersection-of-a-diagonally-folded-rectangle-from-equal-distances','沿 BD 折叠后，BE 为什么等于 DE？','示例矩形 AD 长于 AB。将 C 关于 BD 对称到 C′，跟踪 BC 折后的方向。',['原矩形','折到 C′','比较角'],v=>{
    const A=[81,121],B=[142,121],C=[142,32],D=[81,32],T=reflect(C,B,D),E=intersection(A,D,B,T);
    return [polygon([A,B,C,D],sky)+seg(B,D,ink,2,'3 2')+ang(C,B,D,blue,23)+
      (v?polygon([B,D,T],'#ecc37680',ochre)+named(T,'C′',-10,-7)+named(E,'E',-10,9)+ang(D,B,T,jade,18):'')+
      (v===2?ang(E,D,B,jade,18)+tick(B,E)+tick(E,D):'')+labels([A,B,C,D],'ABCD'),
      'AD ∥ BC',['以 BD 为轴','∠EBD','∠BDE'][v],['观察 BC','＝∠CBD','＝∠CBD'][v],v===2?'BE＝DE':'保持角度',
      ['先看蓝色 ∠CBD。','折叠使 ∠EBD＝∠CBD。','由 AD∥BC 得 ∠BDE＝∠CBD。两个底角相同，所对边也相同。'][v]];
  },'由折叠及内错角相等，得到 ∠EBD＝∠BDE，所以 △BDE 是等腰三角形，BE＝DE。');
  movable('math.compare-rectangle-dimensions-after-half-turn-dissections','怎样把三角形两侧补成一个矩形？','底 12、高 8。用一个锐角三角形示意，把顶端小三角形按高剪开，两块各绕斜边中点半转。',0,0,180,5,v=>{
    const A=[93,35],B=[46,123],C=[178,123],M=mix(A,B),N=mix(A,C),H=[93,79],P=[A,H,M].map(p=>rotate(p,M,-v)),Q=[A,H,N].map(p=>rotate(p,N,v));
    return [b(46,79,132,44,sky,1)+wire([B,A,C,B],ink,1.5,'4 3')+polygon([B,M,N,C],mint,jade)+polygon(P,warm,ochre)+polygon(Q,pool,blue)+mark(M)+mark(N),
      '原底 12','原高 8','转过 '+v+'°',v===180?'长 12　宽 4':'目标高 4',
      '虚线保留原轮廓。中位线位于原高度一半处，两个小块旋转后恰好移到两侧缺口。'];
  },'旋转保持面积，原来的底 12 厘米保留，矩形宽为 8÷2＝4 厘米。','°','转角');


  const xy=P=>'('+P.join(', ')+')';
  const xyBoard=(pts,w,h,s,ox=112,oy=78)=>{
    const map=([x,y])=>[ox+x*s,oy-y*s],xs=Math.floor((ox-16)/s),ys=Math.floor((oy-12)/s);
    const g=r(Math.floor((222-ox)/s)+xs+1,i=>l(ox+(i-xs)*s,17,ox+(i-xs)*s,138,'#d5e5df',1))+
      r(Math.floor((137-oy)/s)+ys+1,i=>l(16,oy+(i-ys)*s,222,oy+(i-ys)*s,'#d5e5df',1))+
      arrow([16,oy],[221,oy],ink)+arrow([ox,139],[ox,17],ink);
    return {map,P:pts.map(map),g};
  };
  movable('math.axis-aligned-rectangle-area-perimeter-from-corners','坐标差给出哪两条边？','拖动右上角，左下角固定在 (−3, −1)，上边固定在 y＝3。每一小格边长为 1。',1,-1,5,1,v=>{
    const {P,g}=xyBoard([[-3,-1],[v,-1],[v,3],[-3,3]],0,0,17,108,93),[A,B,C,D]=P;
    return [g+polygon(P)+rights(P)+seg(A,C,blue,1.6,'4 3')+mark(A)+handle(C,17),'右上角 '+xy([v,3]),'水平 '+(v+3),'竖直 4','面积 '+4*(v+3),
      '横坐标相差 '+(v+3)+'，纵坐标相差 4，面积为 '+4*(v+3)+' 平方单位。'];
  },'横向 2−(−3)＝5，纵向 3−(−1)＝4，矩形面积 20 平方单位。','','横坐标');
  movable('math.recover-opposite-rhombus-vertices-by-symmetry-then-translate','菱形关于原点的两对顶点','拖动 C，保持 D(0, 4)。把 C 放到 (7, 0)，观察 A 和 B 所在的半轴。',5,2,8,1,v=>{
    const {P,g}=xyBoard([[-v,0],[0,-4],[v,0],[0,4]],0,0,11),[A,B,C,D]=P;
    return [g+polygon(P)+squareMark(B,[112,78],C)+named(A,'A',-7,-10)+named(B,'B',-12,5)+named(D,'D',-12,-5)+handle(C,11)+note(C[0]+6,65,'C'),
      'C '+xy([v,0]),'D (0, 4)','A '+xy([-v,0]),'B (0, −4)','两条对角线在原点互相平分。A、C 在横轴上，B、D 在纵轴上。'];
  },'A(−7, 0)，B(0, −4)。原点到同一条对角线两端的距离相同。','','C 的横坐标');
  movable('math.bnu-eight-upper-corners','中心在原点，右半边有几格？','高度固定为 8，把矩形的总宽度调到 14。观察右上角横坐标和整条边长。',10,4,16,2,v=>{
    const {P,g}=xyBoard(rectPts(v,8),0,0,11),[D,C,B,A]=P;
    return [g+polygon(P)+seg([112,34],C,orange,4)+mark([112,78])+handle(C,5.5)+seg(A,C,blue,1.5,'4 2'),
      '宽 '+v,'横向一半 '+v/2,'纵向一半 4','右上 '+xy([v/2,4]),'原点把两条对角线各自平分。竖轴左右各占 '+v/2+' 格。'];
  },'右上角在纵轴右侧，横坐标为 14÷2＝7。','','宽');
  movable('math.complete-an-ordered-coordinate-parallelogram-by-translating-the-same-side-vector','沿 BC 方向平移 AB','拖动 C 的横坐标。A(0, 0)、B(4, 0) 固定，C 的纵坐标为 3。让 C 到 (6, 3)。',5,2,7,1,v=>{
    const {P,g}=xyBoard([[0,0],[4,0],[v,3],[v-4,3]],0,0,17,76,103),[A,B,C,D]=P;
    return [g+polygon(P)+arrow(A,D)+arrow(B,C)+named(A,'A',-6,14)+named(B,'B',6,14)+named(D,'D',0,-13)+handle(C,17)+note(C[0],C[1]-11,'C'),
      'C '+xy([v,3]),'横移 '+sign(v-4),'纵移 +3','D '+xy([v-4,3]),'A 到 D 和 B 到 C 的位移相同。把 C 向左移 4 格也能得到 D。'];
  },'从 B 到 C 向右 2 格、向上 3 格。从 A 同步平移，得到 D(2, 3)。','','C 的横坐标');
  const fourth=(id,title,q,choice)=>inspect(id,title,q,['从 A 出发','从 B 出发','从 C 出发'],v=>{
    const pts=[[90,95],[143,95],[112,57]],A=pts[v],B=pts[(v+1)%3],D=pts[(v+2)%3],other=i=>sub(addV(pts[(i+1)%3],pts[(i+2)%3]),pts[i]),X=other(v);
    return [r(3,i=>d(...other(i),4,'none','#819da3',1.3))+polygon([A,B,X,D])+arrow(A,B,blue)+arrow(D,X,blue)+arrow(A,D)+arrow(B,X)+labels(pts,'ABC',12)+mark(X,orange,6),
      '公共点 '+'ABC'[v],'两邻边平移','橙点补齐','虚圈为另两处','从 '+'ABC'[v]+' 出发的两条边作为邻边，分别平移到对面的点，两条平移后的边在橙点相交。'];
  },'三个不共线的点中，任选一个作为两邻边的公共端点，都能唯一确定一个平行四边形。共有 3 种。',choice);
  fourth('math.enumerate-the-three-parallelogram-completions-for-unordered-noncollinear-points','第四点的位置由谁决定？','依次换一个公共端点，记下橙点出现的三个位置。',0);
  fourth('math.bnu-eight-lower-grid-fourth','同样三点能围出几个不同的平行四边形？','先把 AB 作为对角线，再改用 BC 或 CA。观察第四点的变化。',2);
  inspect('math.bnu-eight-upper-ratio','哪一个长度写不成整数之比？','依次查看四个长度。根号表示非负平方根，图中小数只用于定位。',['√4','√2','3/4','1.25'],v=>{
    const u=[2,Math.SQRT2,.75,1.25][v],x=41+75*u;
    return [l(41,122,202,122)+r(9,j=>l(41+j*18.75,122,41+j*18.75,j%4?118:113))+r(3,j=>note(41+75*j,137,j))+l(x,114,x,94,orange,2,'3 2')+seg([41,91],[x,91],orange,4)+mark([x,91])+
      (v===1?polygon([[41,91],[94.033,37.967],[x,91]],'#99cfda68')+squareMark([41,91],[94.033,37.967],[x,91])+note(49,55,'1')+note(139,55,'1'):txt(119,57,['2 × 2 ＝ 4','','3 ÷ 4','125 ÷ 100'][v],172)),
      ['√4','√2','3/4','1.25'][v],number(u,4),['2/1','无理数','3/4','5/4'][v],v===1?'不能写成分数':'有理数',
      v===1?'两条直角边都为 1，斜边是 √2。有限位小数只能给出它的近似值。':'这个数可以用两个整数的比精确表示。'];
  },'只有 √2 不可以。若 √2＝a/b 是最简分数，则 a²＝2b² 推出 a 是偶数。代回可得 b 也是偶数，与最简矛盾。',1);

  movable('math.establish-a-rhombus-from-equal-adjacent-sides-in-a-parallelogram-or-four-equal-sides','怎样让两种边长合为一种？','平行四边形 AB＝7。改变邻边 AD，观察同色边和四条边的长度。',5,3,10,1,v=>{
    const {pts}=para(7,v,65);
    return [polygon(pts)+multiSeg(pts,[jade,v===7?jade:blue])+labels(pts,'ABCD')+r(4,i=>tick(pts[i],pts[(i+1)%4],v===7?1:i%2+1,ink)),
      'AB＝CD＝7','AD＝BC＝'+v,'邻边差 '+Math.abs(v-7),v===7?'菱形':'邻边不等','对边一直相等，只有 AD＝AB 时四条边才一样长。'];
  },'最直接的附加条件是一对邻边相等。利用两组对边各自相等，即得四边相等。','','AD');
  movable('math.bnu-eight-lower-edge-length','把一圈 72 厘米分成两组邻边','用不同的颜色区分两组对边。让其中一条边长变到 15 厘米。',18,10,26,1,v=>{
    const {pts}=para(v,36-v,65);
    return [polygon(pts)+multiSeg(pts)+r(4,i=>tick(pts[i],pts[(i+1)%4],i%2+1,ink)), '周长 72','绿色 '+v,'蓝色 '+(36-v),'邻边和 36',
      '两条绿边共 '+2*v+' 厘米，余下的 '+(72-2*v)+' 厘米由两条等长蓝边平分。'];
  },'邻边和为 72÷2＝36 厘米，另一条边长 36−15＝21 厘米。',' 厘米','绿边');
  movable('math.bnu-eight-lower-paired','一组对边既平行又相等','已知 AB∥CD。拖动 C 改变 CD 长度，找出让两条侧边也平行的条件。',5,3,10,1,v=>{
    const A=[40,116],B=[145,116],D=[63,40],C=[63+15*v,40],pts=[A,B,C,D];
    return [polygon(pts)+multiSeg(pts,[jade,v===7?blue:ink])+labels(pts,'ABCD')+handle(C,15)+seg(A,C,ink,1.3,'4 3')+(v===7?tick(A,B)+tick(C,D):''),
      'AB∥CD','AB＝7','CD＝'+v,v===7?'AD∥BC':'AD 与 BC 不平行','两底之差为 '+Math.abs(7-v)+'。让 CD 与 AB 等长，平移 AB 就能与 DC 重合。'];
  },'补 AB＝CD。已知它们平行，再加上等长就可用一组对边平行且相等判定。','','CD');
  movable('math.bnu-eight-lower-midpoint-edge','两条相等的边各分一半','E、F 是两条对边 AD、BC 的中点。把 AD 调到 18，对照四小段。',14,8,22,2,v=>{
    const {pts,A,B,C,D}=para(20,v,70),E=mix(A,D),F=mix(B,C);
    return [polygon(pts)+labels(pts,'ABCD')+seg(E,F,blue)+named(E,'E',-15,0)+named(F,'F',15,0)+tick(A,E)+tick(D,E)+tick(B,F)+tick(C,F),
      'AD＝'+v,'BC＝'+v,'AE＝ED＝'+v/2,'BF＝FC＝'+v/2,'对边 AD 和 BC 相等。每个中点将所在边平分，四个小段都长 '+v/2+'。'];
  },'BC＝AD＝18，F 是 BC 中点，BF＝9。','','AD');
  movable('math.bnu-eight-lower-frame','能动的框架，哪条边始终竖直？','左侧杆固定竖直，转动下方连杆。观察右侧杆和水平基准的夹角。',12,-14,14,1,v=>{
    const A=[53,109],B=polar(A,118,-v),D=[53,47],C=polar(D,118,-v);
    return [polygon([A,B,C,D])+multiSeg([A,B,C,D])+l(24,109,86,109,ink,1.4,'3 2')+l(126,B[1],211,B[1],ink,1.4,'3 2')+
      squareMark(D,A,[81,109])+squareMark(C,B,[208,B[1]])+[A,B,C,D].map(z=>bead(...z,4)).join(''),'侧杆平行','左侧 90°','右侧 90°','上下杆仍平行','平行四边形的一组对边保持平行。左边固定竖直，右边只改变位置，仍然竖直。'];
  },'右边与水平面所成的角始终为 90°。','°','下杆仰角');
  movable('math.bnu-eight-lower-inserts','中位线与底边上的同位角','等腰形状只为方便演示。改变底角 B，观察中点连线 DE 的方向。找到 52°。',46,32,68,1,v=>{
    const {P:[B,C,A]}=fit(tri(v,v),166,96),D=mix(A,B),E=mix(A,C);
    return [polygon([A,B,C])+seg(D,E,blue,3)+seg(B,C,blue,3)+ang(A,B,C)+ang(A,D,E)+labels([A,B,C],'ABC')+named(D,'D',-14,-2)+named(E,'E',14,-2),
      'D、E 是中点','DE∥BC','∠ABC '+v+'°','∠ADE '+v+'°','中位线 DE 平行于 BC。AB 截这两条平行线，两个标出的同位角相等。'];
  },'中位线定理给出 DE∥BC，所以 ∠ADE＝∠ABC＝52°。三角形无须等腰。','°','∠ABC');
  movable('math.bnu-eight-lower-diamonds','共用的边计入外圈吗？','把两个等边三角形拼在一起。调整边长为 4 厘米，数一数绿边。',3,2,5,1,v=>{
    const {pts,A,B,C,D}=para(v,v,60),u=v/5;
    return [at(118,78,at(-118,-78,polygon([A,B,D],sky)+polygon([C,B,D],warm)+multiSeg(pts,[jade],3)+seg(B,D,ink,2,'4 3')+r(4,i=>tick(pts[i],pts[(i+1)%4],1,ink))),u),
      '原有 6 条边','共用边扣两次','外圈 4 条','周长 '+4*v,'中间的拼缝不在轮廓上。两个三角形各贡献两条外边，共 '+4*v+' 厘米。'];
  },'外圈有 4 条长 4 厘米的线段，周长 16 厘米。',' 厘米','边长');
  movable('math.bnu-eight-lower-fractions','从相反的两个端点量同样的份数','AB 长 15。将 AB 和 CD 都分成三份，从 A 和 C 各取一份。',2,1,2,1,v=>{
    const {pts,A,B,C,D}=para(15,9,72),M=mix(A,B,v/3),N=mix(C,D,v/3);
    return [polygon(pts)+seg(A,M,blue,4)+seg(C,N,blue,4)+seg(M,N,jade,1.5,'4 3')+labels(pts,'ABCD')+named(M,'M',0,13)+named(N,'N')+
      r(2,i=>mark(mix(A,B,(i+1)/3))+mark(mix(C,D,(i+1)/3))), 'AB＝CD＝15','每份 5','AM＝'+5*v,'CN＝'+5*v,'两条对边等长，分别取 '+v+' 份得到相等的两段。'];
  },'AM＝15÷3＝5，与其等长的 CN 也为 5。',' 份','取几份');
  movable('math.match-opposite-remainders-to-prove-a-new-parallelogram','先减去等长段，再找新图形的对边','示意取 AD＝10。E、F 从 A、C 出发各走同样的距离，观察 EBFD。',4,2,7,1,v=>{
    const {pts,A,B,C,D}=para(15,10,68),E=mix(A,D,v/10),F=mix(C,B,v/10);
    return [polygon(pts,'#f9f2dd')+polygon([E,B,F,D])+seg(E,D,blue,4)+seg(B,F,blue,4)+tick(A,E)+tick(C,F)+labels(pts,'ABCD')+named(E,'E',-14,0)+named(F,'F',14,0),
      'AD＝BC＝10','AE＝CF＝'+v,'ED＝BF＝'+(10-v),'ED∥BF','等长的两条对边减去等长的两段，余下的蓝色部分仍然平行且相等。'];
  },'比较 ED 和 BF。它们是 EBFD 中一组平行且相等的对边。','','AE 与 CF');


  movable('math.check-an-idealized-rectangular-load-against-both-sides-of-an-arch','拱下的矩形先碰到哪里？','示例拱线关于中轴对称，两侧逐渐下降。矩形高固定为 6 格，拖动右上角改变半宽。',4,2,9,1,v=>{
    const h=10-v*v/10,x=118+10*v,y=130-10*h;
    return [p('M18 130 Q118 -70 218 130','#ddf0ed',blue,2.2)+l(118,30,118,130,ink,1.2,'4 3')+b(118-10*v,70,20*v,60,'#f8b65252',0,ink,2)+r(2,i=>{
      const u=118+(i?10:-10)*v;return l(u,130,u,y,orange,1.8,'4 3')+mark([u,y],orange,4);
    })+handle([x,70],10),'拱顶 10 格','矩形 6 格','两端 '+fmt(h)+' 格',h>=6?'可以放下':'顶角越出',
      '示例拱高取 10−横向距离²÷10。两端拱高相等，矩形顶边各处对应的拱高中这里最低。'];
  },'检查左右顶角所在位置的拱高。只看拱顶会高估能放下的高度。',' 格','半宽');
  movable('math.construct-a-rhombus-from-a-side-and-an-included-angle-by-rotation-and-translation','把转动得到的边平移到对面','AB 绕 A 转 40° 得 AD。让 B 的像沿 AD 的方向前进，比较 BC 与 AD。',60,0,120,10,v=>{
    const A=[37,111],B=[127,111],D=polar(A,90,-40),C=addV(B,times(sub(D,A),v/100));
    return [polygon([A,B,C,D])+arrow(A,D)+seg(A,B,blue,3)+(v?arrow(B,C):'')+arcPath(A,90,-40,0,ochre,1.4)+named(A,'A',-8,12)+named(B,'B',8,12)+named(D,'D')+(v?named(C,'C',10,-8):''),
      'AB＝AD','∠DAB 40°','BC 为 '+v+'%',v===100?'菱形闭合':'还要调整','橙弧表示 B 绕 A 转过的轨迹。BC 的长度为 AD 的 '+v+'%，等长时两组对边都平行。'];
  },'将 B 按从 A 到 D 的方向和距离平移得到 C。该平行四边形已有 AB＝AD，故是菱形。','%','平移距离占 AD');
  inspect('math.count-overlap-of-rhombi-and-rectangles','哪种图形能同时贴两张签？','先查四个角，再查四条边。蓝签代表矩形，红签代表菱形。',['四直角','四边等长','都满足','一般形状'],v=>{
    const w=[8,6,6,8][v],a=v===0||v===2?90:58,{pts}=para(w,6,a);
    return [polygon(pts)+r(4,i=>tick(pts[i],pts[(i+1)%4],i%2&&w!==6?2:1))+(a===90?rights(pts):'')+
      (a===90?d(101,78,10,blue):'')+(w===6?d(136,78,10,'#ca4b54'):''),
      ['矩形','菱形','正方形','一般平行四边形'][v],a===90?'有蓝签':'无蓝签',w===6?'有红签':'无红签','共 '+((a===90)+(w===6))+' 签','有四个直角就有蓝签，有四条相等的边就有红签。'];
  },'正方形同时是矩形和菱形，一定得到两张签。');
  movable('math.halve-rhombus-radii-to-build-inner-copy','从中心到顶点都只走一半','外菱形周长 36，调节从中心出发的距离，在 50% 处连接四个中点。',70,10,90,5,v=>{
    const {pts}=para(9,9,60),O=avg(pts),Q=pts.map(P=>mix(O,P,v/100));
    return [polygon(pts)+r(4,i=>seg(O,pts[i],ink,1.5,'4 2'))+polygon(Q,'#f4cc7a66',blue,2.5)+mark(O)+Q.map(P=>mark(P,blue)).join(''),
      '外边长 9','内外比 '+v+'%','内边长 '+fmt(9*v/100),'内周长 '+fmt(36*v/100),'以中心为缩放中心，每条边都变成原来长度的 '+v+'%，周长也按相同比例改变。'];
  },'中心到四顶点的中点依次相连，每条内边都是相应三角形的中位线。周长为 36÷2＝18。','%','缩放比例');
  movable('math.reconstruct-rectangle-from-trimmed-square','先补回长和宽，再还原矩形面积','蓝色小正方形边长为 x。水平补 6，竖直补 2，调到原矩形面积为 96。',4,2,9,1,v=>{
    const x=44,y=127-9*(v+2);
    return [b(x,y,9*(v+6),9*(v+2),warm,0,ink,2)+b(x,y+18,9*v,9*v,sky,0,blue,2)+l(x+v*9,y,x+v*9,127,ink,1.1,'3 3')+l(x,y+18,x+9*(v+6),y+18,ink,1.1,'3 3')+
      note(x+9*v+27,127-v*4.5+4,'+6')+note(x+4.5*v,y+13,'+2')+handle([x+9*v,y+18],9),
      'x＝'+v,'长 '+(v+6),'宽 '+(v+2),'面积 '+(v+6)*(v+2),'原来的两边分别为 x＋6 和 x＋2，相乘得到 '+(v+6)*(v+2)+'，与目标面积的差为 '+Math.abs((v+6)*(v+2)-96)+'。'];
  },'原面积方程为 (x＋6)(x＋2)＝96。取 x＝6 可以验证。','','x');
  movable('math.pep9b-old-fixed-area','面积固定时，长最少能缩到哪里？','让宽从 1 米增大到允许的最大值 4 米。图中每个小方格代表 1 平方米。',3,1,4,1,v=>{
    const w=36/v,s=5,x=118-w*s/2,y=78-v*s/2;
    return [grid(x,y,s,w,v,(x,y)=>b(x,y,s,s,mint,0,jade,.6))+txt(118,y-10,w+' 米',120)+note(118,y+v*s+22,'宽 '+v+' 米'),
      '面积 36','宽 '+v+' 米','长 '+w+' 米',v===4?'达到最短':'还能缩短','36 个小方格排成 '+v+' 行，每行 '+w+' 个。宽越大，所需的长越短。'];
  },'宽最多 4 米，长至少 36÷4＝9 米。',' 米','宽');
  movable('math.quadratic-interior-uneven-borders','四条通道怎样从面积中扣掉？','周长 60 米。拖动宽度 x，两边各扣 1 米，另外两边各扣 2 米。',14,5,24,1,v=>{
    const x=118-2.2*v,y=78-2.2*(30-v);
    return [b(x,y,4.4*v,4.4*(30-v),warm,0,ink,1.6)+b(x+4.4,y+8.8,4.4*(v-2),4.4*(26-v),grass,0,jade,1.5)+handle([236-x,78],2.2),
      '外长 '+(30-v),'内宽 '+(v-2),'内长 '+(26-v),'地块 '+(v-2)*(26-v),'外部的长为 30−x。内宽比外宽少 2，内长比外长少 4。当前面积 '+(v-2)*(26-v)+' 平方米。'];
  },'四条通道扣除后，面积为 (x−2)(26−x) 平方米，要求 2＜x＜26。',' 米','宽 x');

  const lines=(A=[22,42],B=[215,42],gap=72)=>seg(A,B)+seg(addV(A,[0,gap]),addV(B,[0,gap]));
  const acrossGap=(id,title,task,gap,why,shape=false)=>movable(id,title,task+' 拖动蓝色垂线段，比较两条彩线的长度。',3,1,5,1,v=>{
    const x=86+19*v;
    return [(shape?polygon([[25,114],[183,114],[214,42],[56,42]]):lines())+
      [72,x].map((x,i)=>seg([x,42],[x,114],i?blue:jade,3)+squareMark([x,42],[x,114],[x+10,114])+squareMark([x,114],[x,42],[x+10,42])).join('')+
      (gap===7?named([72,42],'A',0,-13)+named([x,42],'B',0,-13)+named([72,114],'C',0,14)+named([x,114],'D',0,14):'')+handle([x,78],19),
      '平行线间距','绿色 '+gap,'蓝色 '+gap,'长度差 0','蓝色线段移动了位置，两端仍在两条平行线上，且与这两条线都垂直。'];
  },why,'','垂线位置');
  acrossGap('math.bnu-eight-lower-same-height','两条垂线段能与平行线围出什么？','已知 AC＝7。A、B 在 l 上，C、D 在 m 上。',7,'四个角均为直角，ABDC 是矩形，BD＝AC＝7。');
  acrossGap('math.parallel-lines-constant-perpendicular-separation','换个位置测量，线距会变吗？','两条水平平行线之间已画出一条长 4 厘米的竖线段。',4,'两条平行线间的垂直距离处处相等，还是 4 厘米。');
  acrossGap('math.jj4a-poly-strip','平行四边形的高只能画一条吗？','已知一条高为 6 厘米。',6,'两条横边平行，所有连接它们且垂直于横边的线段都长 6 厘米。',true);
  acrossGap('math.measure-the-distance-between-parallel-lines-with-a-common-perpendicular','水平线间的竖跨段','已知第一条竖跨段长 9 厘米。',9,'竖直线与两条水平线都垂直，新线段仍长 9 厘米。');
  const offLine=(id,title,task,h,lo,hi,init,why,letter='P',scale=6)=>movable(id,title,task+' 拖动下端，比较斜线段与垂线段。',init,lo,hi,1,v=>{
    const origin=letter==='A'?157:109,A=[origin,42],H=[origin,42+scale*h],B=[origin+v*scale,H[1]],u=Math.hypot(h,v);
    return [seg([21,H[1]],[216,H[1]])+(h===12?seg([21,42],[216,42]):'')+seg(A,B,orange,3)+seg(A,H,jade,2.4,'4 2')+squareMark(A,H,[190,H[1]])+named(A,letter)+
      (letter==='A'?named([32,H[1]],'B',0,14)+note(B[0],B[1]+22,'C'):'')+note(H[0],H[1]+22,'H')+handle(B,scale),
      '偏移 '+Math.abs(v),'垂直长 '+h,'连线长 '+number(u),v?'斜线段较长':'此刻重合','垂足 H 保持不动。'+(v?'橙色线段与水平线倾斜，长度大于垂线段。':'水平偏移为零，连接线长度取到最小值。')];
  },why,'','水平偏移');
  offLine('math.perpendicular-distance-from-point-to-line','从 P 到直线，哪一条最短？','示例横线在 P 下方 4 格。',4,-4,5,3,'量从 P 到直线的垂线段 PH 的长度。','P',15);
  offLine('math.bnu-eight-lower-rails','斜 13 和直 12，哪个是间距？','把橙色线段调到长 13 厘米。',12,-9,10,3,'间距取垂线段的长度，等于 12 厘米。斜线段的长度随偏移而变。');
  offLine('math.perpendicular-foot-outside-segment','垂足在 BC 的延长线上','从 A 向直线 BC 作垂线 AH，长 4 厘米。滑动 C，使 AC 为 5 厘米。',4,-7,-2,-4,'H 在射线 BC 上且在 C 的外侧，仍是直线 BC 上的垂足。距离为 AH＝4 厘米。','A',15);
  movable('math.complete-reflection-on-grid-paired-offsets','翻到竖轴另一边，隔几格？','左右拖动左边的点，观察对应点。把左点移到距轴 3 格处。',4,1,6,1,v=>{
    const {g,P:[A,B]}=xyBoard([[-v,1],[v,1]],0,0,15,118,78);
    return [g+seg(A,B,blue,2.5,'4 2')+l(118,17,118,139,jade,3)+squareMark([118,39],[118,63],B,6)+tick(A,[118,63])+tick(B,[118,63])+mark(B,orange,5)+handle(A,-15),
      '水平同排','左侧 '+v+' 格','右侧 '+v+' 格','两点相隔 '+2*v,'竖轴垂直平分两点的连线，对应点的高度相同，离轴距离也相同。'];
  },'对应点在轴右边 3 格，和原来的点在同一水平线上。',' 格','到轴距离');
  const triangleRuler=(x,y)=>polygon([[x,y],[x+66,y],[x,y-59]],'#e2f1edad')+polygon([[x+10,y-10],[x+39,y-10],[x+10,y-36]],paper,jade,1)+l(x,y,x+66,y,blue,3)+l(x,y,x,y-59,'#c24642',3)+squareMark([x+25,y],[x,y],[x,y-16],7);
  const rulerLab=(id,title,task,mode,why)=>movable(id,title,task+' 沿水平基准滑动三角尺。',3,0,6,1,v=>{
    const x=40+16*v,aim=120;
    return [b(21,105,198,19,warm,2,ochre,1.2)+r(22,i=>l(25+i*9,105,25+i*9,i%5===0?115:110,ink,1))+
      l(21,105,219,105)+((mode===2||mode===3)?l(40,28,40,105,'#c24642',2,'4 2'):'')+triangleRuler(x,105)+
      (mode===1||mode===3?named([aim,mode===1?105:63],'P',10,mode===1?17:-9):'')+handle([x+30,105],16),
      '蓝边贴基准','两直角边 90°',mode===3||mode===1?(x===aim?'通过 P':'还差 '+Math.abs(5-v)+' 格'):'红边竖直',mode>=2?(v?'红边方向不变':'原线位置'):'直角顶点在基准上',
      mode>=2?'蓝边沿直尺保持贴合，红边整体平移。'+(mode===3&&v===5?'现在沿红边画线就会经过 P。':''):'蓝边和红边是相互垂直的两条直角边。'+(mode===1&&v===5?'直角顶点已落在 P 上。':'')];
  },why,' 格','向右平移');
  rulerLab('math.set-square-perpendicular-through-point','画垂线时让哪一边贴住直线？','留意蓝、红两条直角边的分工。',0,'把一条直角边沿已知直线放，再沿另一条直角边画垂线。');
  rulerLab('math.perpendicular-through-mark','过线上的点 P 画垂线','把直角顶点移到 P 处。',1,'直角顶点要对准 P，另一条直角边就确定了所作垂线的方向。');
  rulerLab('math.parallel-guide-edge','红边移走后沿哪边画？','红色虚线是第一条线。',2,'直尺不动，蓝边继续靠紧直尺。沿移动后的红边画第二条平行线。');
  rulerLab('math.construct-parallel-through-point-preserve-corresponding-angle','怎样保证滑动时方向不变？','红色虚线是已知线。让移动后的红边经过 P。',3,'按住直尺，蓝边始终紧贴直尺滑动，红边方向不变。');
  movable('math.perpendicular-foot-point','垂足是哪一个点？','移动竖直的乙线，观察它和水平甲线交点的位置。',4,1,7,1,v=>{
    const x=32+21*v;
    return [l(25,78,217,78)+l(x,24,x,131,blue,3)+squareMark([x,29],[x,78],[211,78])+named([x,78],'P',-14,-13)+note(209,99,'甲')+note(x+15,35,'乙')+handle([x,119],21),
      '交点 P','夹角 90°','甲 ⊥ 乙','垂足 P','移动后交点发生变化，垂足始终是两条互相垂直的直线的交点。'];
  },'垂足是交点 P。','','乙的位置');
  inspect('math.perpendicular-pairs-in-frame','边与对角线中谁垂直于上边？','切换要检查的线段。观察橙色标出的夹角。',['两侧边','两对角线','下边'],v=>{
    const [A,B,C,D]=rectPts(142,74);
    return [polygon([A,B,C,D])+seg(A,C,blue)+seg(B,D,blue)+(v===0?seg(A,D,orange,4)+seg(B,C,orange,4)+squareMark(A,D,C)+squareMark(B,C,D):v===1?ang(B,D,C,orange,22)+ang(A,C,D,orange,22):seg(A,B,orange,4)),
      ['两条侧边','两条对角线','下边'][v],v===0?'成直角':v===1?'形成锐角':'与上边平行','符合 '+(v?0:2)+' 条','只检查题中线段','对角线连接一对相对的角，和上边的夹角小于直角。左右两条边分别与上边垂直。'];
  },'与上边垂直的线段共两条，分别是左边和右边。');
  const onlyLine=(id,title,task,perp,why)=>movable(id,title,task+' 调节过 P 的直线方向，找到符合条件的位置。',15,-35,35,5,v=>{
    const O=[114,63],a=perp?90:0,h=perp?66:83,P=polar(O,h,a+v),Q=polar(O,perp?42:h,a+v+180);
    return [seg([22,113],[216,113])+seg(polar(O,h,a),polar(O,perp?42:h,a+180),jade,2,'5 3')+seg(P,Q,blue,2.7)+named(O,'P',-12,-15)+
      (perp?squareMark(O,[114,113],[160,113]):'')+(v?'':mark(O,orange,5)),'偏转 '+v+'°',perp?'目标垂直':'目标平行',v?'方向不同':'两线重合','符合的只有 1 条',
      v?'过 P 的蓝色直线偏离了绿色虚线方向。':'过同一点且方向相同的两条直线完全重合。'];
  },why,'°','相对目标偏角');
  onlyLine('math.unique-perpendicular-through-given-point-in-plane','过线外一点作垂线','试着让蓝线与下方的水平线垂直。',true,'同一平面内，过 P 有且只有一条直线垂直于给定直线。');
  onlyLine('math.parallel-through-external-point-unique-and-transitive','过线外一点能画几条平行线？','试着让蓝线和下方的水平线平行。',false,'同一平面内，过直线外一点有且只有一条直线与已知直线平行。');
  onlyLine('math.bnu-eight-upper-unique-parallel','两条过 P 的平行线能分开吗？','绿色虚线是过 P 的第一条平行线。',false,'第二条若也过 P 且平行于已知线，就与第一条重合，实际上只有 1 条。');
  movable('math.bnu-eight-upper-common-direction','平行关系能从 a 传到 c 吗？','三条线在同一平面内，彼此不同。让中间的 b 平移。',0,-2,2,1,v=>{
    const y=78-10*v;
    return [r(3,i=>l(28,[34,y,122][i],192,[34,y,122][i],i===1?jade:ink,2.5)+note(208,[34,y,122][i]+4,'abc'[i]))+pointer([119,y],10),
      'a∥b','b∥c','方向相同','a∥c','三条直线方向相同，移动中间这条不改变另外两条的相互位置。'];
  },'同一平面内，平行于同一条直线的两条不同直线互相平行。','','b 上移量');


  // At each crossing use a single numbering convention. The picked sectors
  // stay attached to their bounding rays when the lower line tilts.
  const transversal=(a,kind,tilt=0,extra='',cx=118)=>{
    const A=[cx+26/tan(a),52],B=[cx-26/tan(a),104],up=polar(A,30/sin(a),-a),down=polar(B,30/sin(a),180-a);
    const TL=polar(A,69,180),TR=polar(A,69,0),BL=polar(B,69,180+tilt),BR=polar(B,69,tilt);
    const first=[TL,A,B],second=kind===0?[BL,B,down]:kind===1?[A,B,BR]:[BL,B,A],third=extra==='top'?[up,A,TR]:extra==='bottom'?[BL,B,down]:extra==='adjacent'?[B,A,TR]:null;
    const sector=(q,c,i)=>{
      const [S,O,E]=q,V=addV(unit(O,S),unit(O,E)),P=addV(O,times(unit([0,0],V),23));
      return ang(...q,c,16)+note(P[0],P[1]+4,i,c);
    };
    return seg(TL,TR)+seg(BL,BR)+seg(up,down,ink,2.3)+sector(first,blue,1)+sector(second,jade,2)+(third?sector(third,ochre,3):'')+mark(A)+mark(B);
  };
  inspect('math.transversal-angle-pairs-by-inside-and-side','两个角分居截线两侧，还要看哪里？','切换第二个角的位置。检查两个角是否都在被截线之间。',['同位','内错','同旁内角'],v=>[
    transversal(63,v),['位置相应','线间异侧','线间同侧'][v],v?'都在线间':'一内一外',v===1?'分居两侧':'截线同侧',['同位角','内错角','同旁内角'][v],
    '观察位置即可分类。图中取平行线为例，分类本身不要求两条被截线平行。'
  ],'两个角在被截线之间，分居截线两侧，且顶点不同，因此是内错角。');
  const parallelAngles=(id,title,task,start,kind,why,extra='',message=null)=>movable(id,title,task+' 保持两条水平线平行，转动截线。',start,49,131,1,v=>[
    transversal(v,kind,0,extra),kind?'内错角':'同位角','∠1＝'+v+'°','∠2＝'+v+'°',extra?'∠3＝'+v+'°':'两角相等',message?message(v):'两条平行线被同一条直线所截，两个标出的角随截线一起变化，度数始终相等。'
  ],why,'°','∠1');
  parallelAngles('math.parallel-properties-line-parallelism-implies-angle-relations','内错角中一个是 116°','先把蓝角调成 116°，读出绿色内错角。',98,1,'两直线平行，内错角相等。另一角为 116°。');
  parallelAngles('math.distinguish-test-and-consequence-for-parallel-lines','从平行出发可以推到什么？','已知的事实是两条被截线平行。',71,0,'从平行推出同位角相等，用到的是平行线的性质。');
  parallelAngles('math.bnu-eight-upper-alternate-test','通过对顶角找到同位角','调节 ∠1 到 73°，看它的对顶角 ∠3。',65,1,'∠3 和 ∠1 是对顶角，所以 ∠3＝73°。它和 ∠2 还是同位角。','top',v=>'∠1 与 ∠3 对顶。∠3 和 ∠2 位于相应位置，两个角的读数都为 '+v+'°。');
  parallelAngles('math.bnu-eight-upper-parallel-properties','斜线两侧的 58° 在哪里？','调节截线，让第一个内角为 58°。',71,1,'内错角在两线之间、截线两侧，平行保证这对内错角相等，另一个角也是 58°。');
  const decideParallel=(id,title,task,base,kind,why,extra='')=>{
    const target=kind===2?180-base:base;
    movable(id,title,task+' 转动下方直线，观察 ∠2 的变化。',target+12,target-18,target+18,1,v=>{
      const ok=v===target,tilt=(v-target)*(kind===2?-1:1);
      return [transversal(base,kind,tilt,extra),extra==='adjacent'?'∠3＝'+(180-base)+'°':kind===2?'同旁内角':'同位角','∠1＝'+base+'°','∠2＝'+v+'°',ok?'两线平行':'两线不平行',
        (kind===2?'两角的和为 '+(base+v)+'°。':'两个同位角相差 '+Math.abs(base-v)+'°。')+(ok?'已满足平行判定条件。':'两条线没有画到交点，延长后仍会相交。')];
    },why,'°','∠2');
  };
  decideParallel('math.parallel-criteria-angle-evidence-implies-lines','同位角都为 71° 能说明什么？','∠1 已固定在 71°。试着使 ∠2 与它相等。',71,0,'一对同位角都等于 71°，据此可以判定两条被截线平行。');
  decideParallel('math.distinguish-angle-test-and-consequence','从同位角相等出发，能判定什么？','用 70° 为例，调节 ∠2 到同样的度数。',70,0,'这是平行线的判定。条件是同位角相等，结论是两直线平行。');
  decideParallel('math.recover-parallel-angle-from-neighbor','128° 的邻补角与 52° 能对上吗？','橙色 ∠3 是 128°，蓝色 ∠1 与它组成平角。把 ∠2 调到 52°。',52,0,'∠1＝180°−128°＝52°，与 ∠2 是相等的同位角，所以两线平行。','adjacent');
  decideParallel('math.bnu-eight-upper-supplementary-test','同旁内角怎么凑到 180°？','∠1 为 112°。找到能让两条线平行的 ∠2。',112,2,'同旁内角互补，两直线平行。∠2 需为 180°−112°＝68°。');
  inspect('math.derive-parallel-angle-relations-by-local-pair-substitution','把内错角条件转成同位角条件','∠1＝∠2。依次核对 ∠3 与另两个角的位置，图中取 64° 示意。',['已知条件','对顶角','同位角'],v=>[
    transversal(64,1,0,v?'bottom':''),['已知相等','对顶相等','等量代换'][v],['∠1＝∠2','∠2＝∠3','∠1＝∠3'][v],v===2?'同位角相等':'∠1 与 ∠2 内错',v===2?'两线平行':'找等量关系',
    ['两个内错角相等，先查看在第二个交点处还能标出哪个角。','∠3 与 ∠2 在同一个交点处互为对顶角，因此相等。','由等量代换可知 ∠1＝∠3，这一对同位角相等。'][v]
  ],'先用对顶角相等得到 ∠2＝∠3，再由 ∠1＝∠2 得 ∠1＝∠3。用同位角相等判定平行。');
  inspect('math.route-a-parallel-line-proof-through-a-third-angle','去掉第三个角，留下直接依据','示意中第三个角单独画在左上方。两步比较后，看看哪两个角是内错角。',['对照 ∠1','对照 ∠2','直接依据'],v=>{
    const O=[42,43],P=polar(O,24,-69),Q=[68,43];
    return [transversal(69,1,0,'',137)+wire([P,O,Q],ochre)+ang(P,O,Q,ochre)+note(32,33,'3',ochre),
      ['∠1＝∠3','∠2＝∠3','∠1＝∠2'][v],'示意均为 69°','∠1、∠2 内错',v===2?'两线平行':'用 ∠3 作中介',
      ['∠1 可由 ∠3 表示。','∠2 也可由同一个 ∠3 表示。','两个角都等于 ∠3，所以这两个内错角相等。'][v]];
  },'直接依据是 ∠1＝∠2。内错角相等，两直线平行。');
  const perpendicularCriterion=(id,title,task,why)=>movable(id,title,task+' 沿基准移动右边的直线，比较两个方角。',4,1,6,1,v=>{
    const x=106+14*v;
    return [seg([26,99],[216,99])+[61,x].map((x,i)=>l(x,27,x,126,blue,2.5)+squareMark([x,61],[x,99],[211,99],11)+note(x+18,77,i+1)).join('')+handle([x,48],14),
      '共同基准','∠1＝90°','∠2＝90°','同位角差 0°','两条直线分别垂直于同一条基准线。无论间隔如何变化，标出的两个同位角都为直角。'];
  },why,'','横向位置');
  perpendicularCriterion('math.bnu-eight-upper-straightedge-check','两道垂直刻线的相应角差','下方的水平线为基准，蓝线为两道刻线。','对应的角度数之差为 90°−90°＝0°。');
  perpendicularCriterion('math.common-perpendicular-implies-parallel-and-transfer','用同一条垂线作截线','蓝色的 a、b 都垂直于水平线 m。','两直线分别和 m 组成 90° 的同位角。同位角相等，所以 a∥b。');
  movable('math.parallel-auxiliary-line-through-bend-connect-two-turns','折点 P 怎样借用两端的角？','沿竖直方向拖动 P，看经过 P 的虚线把 ∠APB 分成哪两部分。',0,-3,3,1,v=>{
    const A=[165,34],B=[194,122],P=[61,78-7*v],X=[214,P[1]],u=measure(A,P,X),q=measure(B,P,X);
    return [lines([22,34],[216,34],88)+seg([22,P[1]],X,jade,1.8,'4 3')+wire([A,P,B],ink,2.8)+ang(A,P,X,blue,22)+ang(B,P,X,orange,22)+
      ang(P,A,[22,34],blue,22)+ang(P,B,[22,122],orange,22)+named(A,'A',9,-10)+named(B,'B',8,12)+note(P[0]-16,P[1]+4,'P')+pointer(P,7),
      '经过 P 的平行线','蓝 '+number(u,1)+'°','橙 '+number(q,1)+'°','合 '+number(u+q,1)+'°','过 P 补画平行线后，两对内错角分别相等。本图中两个端角之和就是 ∠APB。'];
  },'过 P 作平行于两条已知直线的辅助线，把两端的角用内错角关系转到 P 处。','','P 的位置');
  movable('math.move-an-angle-to-an-interior-point-with-two-parallel-rays','从 O 到 P，换一对平行的边','图中 OA 指向右上，OB 指向水平右方。拖动 P，保持两组平行关系。',4,2,6,1,v=>{
    const O=[37,121],A=polar(O,106,-68),B=[214,121],C=polar(O,78,-68),D=[37+v*18,121],P=addV(C,sub(D,O));
    return [polygon([O,D,P,C])+wire([A,O,B])+ang(A,O,B,blue)+ang(C,P,D,jade)+named(A,'A',12,0)+named(B,'B',0,13)+named(O,'O',-11,9)+
      named(C,'C',-13,-4)+named(D,'D',8,12)+note(P[0]+12,P[1]-7,'P')+handle(P,18),
      'PC∥OB','PD∥OA','∠AOB＝68°','∠CPD＝68°','四边形 OCPD 为平行四边形。平移 P，顶角和相对的角仍相等。'];
  },'平行四边形的对角相等，所以 ∠CPD＝∠AOB＝68°。','','P 的水平位置');
  movable('math.restore-ray-direction-after-two-reflections-between-parallel-walls','两次反弹后，方向怎样变化？','改变入射角。橙线是垂直于边界的法线，蓝色为球经过的路线。',31,12,47,1,v=>{
    const u=72*tan(v),A=[118-u,78],B=[118-u/2,42],C=[118+u/2,114],D=[118+u,78],F=[B[0],98],G=[C[0],58];
    return [lines()+seg(B,F,orange,1.5,'4 2')+seg(C,G,orange,1.5,'4 2')+arrow(A,B,blue)+arrow(B,C,blue)+arrow(C,D,blue)+mark(A,ink,5)+
      ang(A,B,F,orange,20)+ang(C,B,F,jade,20)+ang(B,C,G,orange,20)+ang(D,C,G,jade,20)+note(B[0],31,'①')+note(C[0],133,'②'),
      '相对法线 '+v+'°','开始 ↗','第一次 ↘','第二次 ↗','每次反弹，水平方向不变，上下方向反转。第二次反弹后的路线与最初路线平行且同向。'];
  },'第二次反弹后向右上方运动。两次反弹各使竖直方向反转一次。','°','入射角');
  movable('math.infer-parallelism-before-transferring-an-angle','先用 s 判平行，再用 t 读同位角','左边截线 s 上有一对相等的内错角。调节右边的截线 t，找 54°。',68,48,105,1,v=>{
    const X=[167+25/tan(v),53],Y=[167-25/tan(v),103],U=[79,53],V=[54,103];
    return [lines([20,53],[219,53],50)+seg(mix(U,V,-.52),mix(V,U,-.52))+ang([20,53],U,V)+ang(U,V,[99,103])+note(72,33,'s')+
      seg(polar(X,26/sin(v),-v),polar(Y,26/sin(v),180-v),blue)+ang([92,53],X,Y,blue)+ang([99,103],Y,polar(Y,35,180-v),blue)+note(142,33,'t',blue),
      's 上内错角相等','a∥b','t 上一个 '+v+'°','另一个 '+v+'°','先由内错角相等判定两直线平行，再用平行线性质说明另一条截线上的同位角相等。'];
  },'t 上两个同位角相等，所以另一个也是 54°。','°','t 的同位角');
  movable('math.reverse-bearing-parallel-meridians','反过来看，哪两个方位都要换？','绿色箭头从校门指向图书馆，蓝色箭头表示返程。调整到北偏西 32°。',45,15,65,1,v=>{
    const A=[167,121],B=polar(A,99,-90-v),T=[167,21],S=[B[0],137];
    return [seg(A,T,ink,1.7,'4 2')+seg(B,S,ink,1.7,'4 2')+arrow(A,B)+arrow(B,mix(A,B,.25),blue)+ang(T,A,B,jade,23)+ang(A,B,S,blue,23)+named(A,'门',15,1)+named(B,'馆',-15,0)+note(181,29,'北')+note(B[0]-14,136,'南'),
      '去程','北偏西 '+v+'°','返程','南偏东 '+v+'°','两地的南北轴互相平行。反向后北变南、西变东，偏转角的度数不变。'];
  },'从图书馆看，校门在南偏东 32°。','°','偏西角');
  movable('math.count-window-grid-cells','窗格要数线还是数间隔？','横线固定 4 条，含边框。把竖线总数调到 5，数最小的窗格。',4,2,7,1,v=>{
    const w=162/(v-1);
    return [grid(37,34,1,v-1,3,(x,y,i)=>b(37+i%(v-1)*w,34+Math.floor(i/(v-1))*30,w,30,i%2?sky:mint,0,ink,2)),v+' 条竖线',(v-1)+' 列','4 条横线得 3 行','共 '+3*(v-1)+' 格',
      '最外边的两条线也在计数内，所以竖线间有 '+(v-1)+' 列，横线间有 3 行。'];
  },'5 条竖线给出 4 列，4 条横线给出 3 行。最小矩形格有 4×3＝12 个。',' 条','竖线总数');
  movable('math.compare-triangle-areas-with-base-segments-on-one-line-and-apices-on-a-parallel','同高的两个三角形，面积比由谁决定？','底分别为 5 和 8，拖动上方的平行线改变公共高度。',5,2,7,1,v=>{
    const y=121-13*v;
    return [lines([20,y],[216,y],13*v)+polygon([[29,121],[94,121],[52,y]])+polygon([[103,121],[207,121],[181,y]],'#87c4e556',blue)+
      seg([52,y],[52,121],jade,1,'4 2')+seg([181,y],[181,121],blue,1,'4 2')+note(61,138,'5')+note(155,138,'8')+pointer([118,y],13),
      '高 '+v,'绿 '+2.5*v,'蓝 '+4*v,'面积比 5∶8','两面积分别是 5×'+v+'÷2 和 8×'+v+'÷2，约掉共同因子后比值不变。'];
  },'夹在同一对平行线之间，两个三角形等高，面积之比等于底长之比 5∶8。','','高');
  movable('math.bnu-eight-upper-parallel','沿水平线走，哪一个坐标不动？','起点 (3, −7)，每格为 1 个单位。拖到横坐标 11 处。',7,4,14,1,v=>{
    const {g,P:[A,B]}=xyBoard([[3,-7],[v,-7]],0,0,11,45,34);
    return [g+seg([21,111],[214,111],blue)+mark(A,ink,4)+seg(B,[B[0],34],jade,1.6,'3 2')+handle(B,11),'平行于横轴','起点 (3, −7)','横坐标 '+v,'纵坐标 −7','在这条水平直线上，所有点都在横轴下方 7 个单位。'];
  },'横坐标变到 11 时，纵坐标仍然是 −7。','','横坐标');


  movable('math.bnu-eight-upper-bisector-parallel','平分线分到多少度？','调节 ∠DAB，让它等于 76°。示意图中 AC 一直平分这个角。',64,48,108,2,v=>{
    const {pts,A,B,C,D}=para(1,1,v);
    return [polygon(pts)+seg(A,C,blue,2.8)+ang(D,A,C,jade,21)+ang(C,A,B,orange,21)+labels(pts,'ABCD'),
      '∠DAB '+v+'°','∠DAC '+v/2+'°','∠CAB '+v/2+'°','两角相等','平分线把给定角分为两个相等的角。当前每一份占 '+v/2+'°。'];
  },'∠CAB＝∠DAB÷2＝38°。','°','∠DAB');
  movable('math.bnu-eight-lower-outer','顶点都落在大三角形的中点','把内三角形边长调到 6，比较蓝色中位线和与它平行的外边。',4,2,8,1,v=>{
    const P=regular(3,[118,93],8*v),Q=P.map((A,i)=>mix(A,P[(i+1)%3]));
    return [polygon(P)+polygon(Q,'#a3ddeb99',blue)+seg(Q[0],Q[2],blue,3)+seg(P[1],P[2],blue,3)+r(3,i=>tick(P[i],Q[i])+tick(Q[i],P[(i+1)%3])),
      '内边长 '+v,'外边长 '+2*v,'内外比 1∶2','同色边平行','连接两边中点的线段平行于第三边，且长为它的一半。'];
  },'小等边三角形每条边都是大三角形的中位线，所以大三角形边长为 2×6＝12。','','内边长');
  const trap=(id,title,task,sym,why)=>movable(id,title,task+' 改变左腰与下底形成的角，观察同侧的另一个角。',60,50,83,1,v=>{
    const A=[31+74/tan(v),41],B=[31,115],C=[204,115],D=[204-74/tan(sym?v:85),41],P=[A,B,C,D];
    return [polygon(P)+seg(A,D,blue,3)+seg(B,C,blue,3)+ang(D,A,B,orange)+ang(A,B,C,jade)+labels(P,'ABCD')+(sym?tick(A,B)+tick(C,D):ang(A,D,C,blue)),
      'AD∥BC','∠A＝'+(180-v)+'°','∠B＝'+v+'°',sym?'两腰相等':'∠D＝95°','腰 AB 截两条平行底边，∠A 与 ∠B 是同旁内角，两角之和等于 180°。'];
  },why,'°','下底角 B');
  trap('math.bnu-eight-lower-trapezoid','等腰梯形同侧的两个角','让下底角为 68°。',true,'同侧上底角为 180°−68°＝112°。');
  trap('math.reconstruct-a-damaged-trapezoid-from-its-base-angles','求 B 要用 A 还是 D？','保持 ∠D＝95°，让 ∠A＝112°。',false,'由于 AD∥BC，与 ∠B 互补的是 ∠A。∠B＝180°−112°＝68°。');
  inspect('math.bnu-eight-lower-draw','过 B 应该沿哪个方向？','用 AB、AD 为邻边，从三个点开始逐步补形。',['两邻边','过 B 作线','定位 C'],v=>{
    const {pts,A,B,C,D}=para(8,6,57);
    return [wire([B,A,D])+labels([A,B,D],'ABD')+(v?seg(A,D,blue,3)+seg(mix(B,C,-.2),mix(B,C,1.22),blue,2.5,'5 3'):'')+
      (v===2?polygon(pts,'#9ce0b750',jade,1.6)+seg(D,C,jade,3)+seg(A,B,jade,3)+named(C,'C',9,-9):''),
      '邻边 AB、AD',['先看 AD','BC∥AD','BC∥AD'][v],v===2?'DC∥AB':'过 B 作辅助线',v===2?'交点为 C':'方向由 AD 定',
      ['B 和 D 分别位于两条邻边上。','过 B 的另一条边应与 AD 平行。','再过 D 作 AB 的平行线，交点给出第四个顶点 C。'][v]];
  },'过 B 画 AD 的平行线，过 D 画 AB 的平行线。');
  movable('math.separate-a-parabolic-profile-from-its-optical-focus-in-a-supplied-diagram','顶点 V 与会聚点 F 有何不同？','平行于轴的入射线在示意抛物线上反射。改变入射位置，观察两个点。',44,24,60,1,v=>{
    const V=[46,78],F=[70,78];
    return [p('M83.5 18 Q8.5 78 83.5 138','none',ink,2.6)+seg(V,[217,78],ink,1.5,'4 3')+r(2,i=>{
      const P=[46+v*v/96,78+(i?v:-v)];
      return arrow([212,P[1]],P,blue)+arrow(P,F,jade);
    })+named(V,'V',-14,0)+named(F,'F',18,-10),
      '横虚线为轴','V 在曲线上','F 为焦点','顶点为 V','入射位置改变，会聚点仍然是 F。轴与曲线的交点 V 是抛物线的顶点。'];
  },'按图中标注，顶点是 V。反射线会聚的 F 是焦点。','','离轴距离');
  movable('math.measure-directional-width-with-two-parallel-support-lines','夹板之间的宽度沿什么方向量？','两条蓝线始终接触椭圆。转动图形，观察垂直于两板的橙色线段。',25,0,90,1,v=>{
    const h=Math.hypot(58*sin(v),27*cos(v)),A=[192,78-h],B=[192,78+h];
    return [at(103,78,ellipse(0,0,58,27,mint),1,v)+seg([26,A[1]],[212,A[1]],blue)+seg([26,B[1]],[212,B[1]],blue)+seg(A,B,orange,3)+squareMark(A,B,[211,B[1]])+squareMark(B,A,[211,A[1]]),
      '平行夹板','垂直量距','宽 '+number(h/5),'示意单位','宽度是两条平行支撑线的垂直距离。示例椭圆长轴 11.6、短轴 5.4，旋转时竖直方向宽度随之变化。'];
  },'取两平行夹板间垂线段的长度。它通常不同于两个接触点间的直线距离。','°','转角');
  const sectionLines=(first,second,part,letters=false)=>{
    const n=first.length-1,z=first[n]-first[0],u=second[n]-second[0],h=76;
    const pointSet=(k,x,dir)=>first.map(v=>[x+dir*Math.sqrt(k*k-1)*h*(v-first[0])/z,40+h*(v-first[0])/z]);
    const left=pointSet(Math.max(1,Math.min(1.5,z/u)),47,1),right=pointSet(Math.max(1,Math.min(1.5,u/z)),181,-1);
    return r(n+1,i=>seg([24,left[i][1]],[215,left[i][1]],ink,1.4))+seg(left[0],left[n],blue)+seg(right[0],right[n],jade)+
      seg(left[part],left[part+1],blue,5)+seg(right[part],right[part+1],jade,5)+r(n+1,i=>{
        const L=left[i],R=right[i];return mark(L)+mark(R)+note(L[0]-15,L[1]+4,letters?'ABC'[i]:first[i])+note(R[0]+15,R[1]+4,letters?'DEF'[i]:second[i]);
      });
  };
  inspect('math.match-segments-between-the-same-parallel-lines-on-two-transversals','沿同一对平行线找对应段','点选上侧或下侧的一段。观察加粗的两段由哪两条线截得。',['上段 AB','下段 BC'],v=>[
    sectionLines([0,3,7],[0,4.5,10.5],v,true),v?'下侧两线':'上侧两线',v?'左边 BC':'左边 AB',v?'右边 EF':'右边 DE','对应线段',
    '两条截线的方向不同，仍可按同一对平行线的位置确定对应。'
  ],'AB 在第一、第二条平行线之间，右边相同位置是 DE。');
  const divideParallel=(id,title,task,left,right,why)=>inspect(id,title,task+' 两边分别标出各自的刻度，依次查看对应段。',left.slice(1).map((_,i)=>'第 '+(i+1)+' 段'),v=>{
    const a=left[v+1]-left[v],q=right[v+1]-right[v];
    return [sectionLines(left,right,v),'第 '+(v+1)+' 段','甲长 '+a,'乙长 '+q,'乙÷甲 '+fraction(q,a),
      '甲从 '+left[v]+' 到 '+left[v+1]+'，乙从 '+right[v]+' 到 '+right[v+1]+'。刻度相减得到对应的数值，比值不变。图中两边分别选用刻度单位。'];
  },why);
  divideParallel('math.recover-a-complete-partition-on-a-second-transversal-from-total-length-and-ratio','把整段 27 厘米按比例切开','甲取 2、3、4 个比例单位，乙长 27 厘米。',[0,2,5,9],[0,6,15,27],'共 9 份，每份 3 厘米。首段占 2 份，即 6 厘米。');
  divideParallel('math.parallel-unequal-gap-recovery','第三条线落在第几段的末端？','第一截线为 2、3、5 个比例单位，乙从 0 起到 40 止。',[0,2,5,10],[0,8,20,40],'第三条线对应前两段之和，占整段的 (2＋3)/10＝1/2，乙刻度为 20。');
  divideParallel('math.intercept-scale-offset','两把直尺都从非零位置开始','先用甲的 2、5 和乙的 4、6 确定长度比，再查看第二段。',[2,5,11],[4,6,10],'甲两段为 3、6，乙的第一段为 2，第二段为 4。末端刻度为 6＋4＝10。');
  inspect('math.parallel-rays-circle','穿过、相切、相离分别是什么样？','圆的半径为 4。三条平行线到圆心的距离分别是 1、4、6，逐条查看。',['距离 1','距离 4','距离 6'],v=>{
    const O=[118,88],z=[1,4,6],x=Math.sqrt(Math.max(0,16-z[v]**2))*11;
    return [disk(44,O)+r(3,i=>seg([30,88-11*z[i]],[206,88-11*z[i]],v===i?blue:'#829a9a',v===i?3:1.3))+seg(O,[118,88-11*z[v]],orange,2)+mark(O)+
      (v===2?'':mark([118-x,88-11*z[v]],orange,4)+mark([118+x,88-11*z[v]],orange,4)),
      '半径 4','距离 '+z[v]+rel(z[v],4)+'4',['相交','相切','相离'][v],v?'未穿过内部':'穿过内部','比较圆心到直线的垂直距离和半径。当前直线与圆周有 '+(2-v)+' 个公共点。'];
  },'只有距离为 1 的线穿过圆内部，距离为 4 的线仅接触圆周，距离为 6 的线在圆外。');


  const wedge=(O,a,q,h=35,c=blue)=>arcPath(O,h,-a,-q,c+'30',0,true)+arcPath(O,h,-a,-q,c,2.2);
  const rays=(O,arr,h=72)=>arr.map((a,i)=>arrow(O,polar(O,h,-a),[ink,blue,jade,ochre][i%4])).join('')+mark(O);
  const splitAngles=(id,title,prompt,v0,other,kind,why,lo=10,hi=80)=>movable(id,title,prompt+' 蓝色与绿色角无重叠。调节蓝色角。',v0,lo,hi,1,v=>{
    const total=kind==='sum'?v+other:other,q=total-v,O=[total>110?112:92,116];
    return [wedge(O,0,v,42)+wedge(O,v,total,42,jade)+rays(O,[0,v,total],81)+(total===90?squareMark(polar(O,86,-90),O,polar(O,82,0),10):''),
      '蓝角 '+v+'°','绿角 '+q+'°','合 '+total+'°',total===180?'互为补角':total===90?'互为余角':typeByAngle(total),
      kind==='sum'?'将相邻且不重叠的两个角相加，得到外缘夹角 '+v+'°＋'+q+'°＝'+total+'°。':'从总角中扣除蓝色部分，绿色部分是 '+total+'°−'+v+'°＝'+q+'°。'];
  },why,'°','蓝角');
  splitAngles('math.complement-supplement-identify-by-total-not-position','余角与原角共占一个直角','让蓝角等于 26°。',40,90,'cut','26° 的余角为 90°−26°＝64°。');
  splitAngles('math.bnu-seven-upper-angleminus','从 112° 中复制出 46°','让蓝色角从同一条起边张开到 46°。',35,112,'cut','复制的角完全在原角内部，剩余 112°−46°＝66°。');
  splitAngles('math.adjacent-angle-add-subtract-check-inner-ray','OB 把 ∠AOC 分成哪两份？','水平向右为 OA，内部射线为 OB，最外侧为 OC。调到 ∠AOB＝25°，∠BOC 固定 48°。',35,48,'sum','∠AOC＝25°＋48°＝73°。');
  splitAngles('math.bnu-seven-upper-triangletools','相邻拼放 45° 和 60°','绿色保持 60°，蓝色调到 45°。',35,60,'sum','开口没有重叠，外缘夹角 45°＋60°＝105°。');
  splitAngles('math.bnu-seven-upper-overlap','同侧叠合后两条边相差多少？','83° 为整个开口，55° 为重叠部分。',45,83,'cut','相差 83°−55°＝28°。');
  splitAngles('math.crossed-lines-recover-four','相交直线中，甲和乙共占多少？','取交点一侧的半平面，蓝角甲和绿角乙是相邻两角。把甲调到 70°。',90,180,'cut','甲与乙构成邻补角，乙是 180°−70°＝110°。',20,150);
  splitAngles('math.linear-pair-shared-side-opposite-unshared-rays','从平角内部伸出 OC','OA 向右，OB 向左，OC 在上方。观察两侧的角。',55,180,'cut','两角共享 OC，另外两边互为反向射线，所以是邻补角。',15,165);
  splitAngles('math.half-right-angle-description','一矩又半矩拼成多大？','按资料，绿色一矩为 90°。将蓝色调到半矩。',30,90,'sum','半矩为 45°，一矩又半矩为 90°＋45°＝135°。',15,90);
  splitAngles('math.recover-equal-offshore-distances-from-complementary-sight-angles','北偏东与从正东量起的角','水平指向 B，竖直指北。绿色从北朝东量，调到 32°，查看蓝角。',45,90,'cut','正北与正东成直角，视线与 AB 的夹角为 90°−32°＝58°。');
  const crossAngle=(id,title,q,start,kind,why)=>movable(id,title,q+' 两直线交于 O。转动 CD，比较有色角。',start,35,145,1,v=>{
    const O=centre,A=[198,78],B=[38,78],C=polar(O,51,-v),D=polar(O,51,180-v),E=polar(O,56,180-v/2);
    return [seg(A,B)+seg(C,D)+ang(A,O,C,blue,24)+ang(B,O,D,jade,24)+(kind===1?ang(C,O,B,orange,18):'')+
      (kind===2?arrow(O,E,orange)+note(E[0]-9,E[1]+5,'E'):'')+
      named(A,'A',12,0)+named(B,'B',-12,0)+named(C,'C',12,0)+named(D,'D',-12,0)+mark(O)+note(128,93,'O'),
      '∠AOC '+v+'°','∠BOD '+v+'°','邻角 '+(180-v)+'°',kind===2?'∠BOE '+v/2+'°':'对顶角相等',
      '∠AOC 与 ∠BOD 都与同一个 '+(180-v)+'° 的角互补。'+(kind===2?'橙色平分线又将 ∠BOD 等分成两份。':'')];
  },why,'°','∠AOC');
  crossAngle('math.vertical-angle-proof','相交后正对的两个角','让蓝角等于 63°。',51,0,'对顶角相等，所以正对的角也是 63°。');
  crossAngle('math.equal-complements-and-supplements-by-shared-total','同一个角的两个补角','橙角记为 ∠3，两侧的蓝角与绿角分别与它互补。',63,1,'同角的补角相等，因为两个补角都是 180°−∠3。');
  crossAngle('math.intersecting-lines-angle-chain-anchor-relations','先找对顶角，再用平分线','将 ∠AOC 调到 62°。OE 平分 ∠BOD。',78,2,'∠BOD＝∠AOC＝62°，所以 ∠BOE＝31°。');
  crossAngle('math.perpendicular-intersection-four-right-angles-from-one','相交成直角时，对面的角有多大？','让两线垂直。',78,0,'对顶角与原角相等，仍为 90°。');
  crossAngle('math.vertical-angle-opposite-rays','怎样找到 ∠AOC 的对顶角？','从 OA 沿反向看向 B，从 OC 沿反向看向 D。',67,0,'∠AOC 和 ∠BOD 的两组边分别互为反向射线，它们是对顶角。');
  crossAngle('math.bnu-eight-upper-vertical-proof','知道公共邻角，怎样找到 ∠3？','蓝色 ∠1 和绿色 ∠3 共用同一个橙色邻角。让橙角等于 64°。',106,1,'∠3 与这个公共邻角互补，所以 ∠3＝180°−64°＝116°。');
  const hinge=(id,title,prompt,v0,why,mode='angle')=>movable(id,title,prompt+' 观察蓝色开口和绿色直角的位置。',v0,20,150,1,v=>{
    const O=[113,118],A=[208,118],B=[113,27],C=polar(O,87,-v);
    return [polygon([O,A,B],'#98d7c444',jade,1.6)+squareMark(A,O,B,15)+wedge(O,0,v,39)+seg(O,C,blue,4)+seg(O,A,blue,4)+bead(...O,5),
      '开口 '+v+'°',v+rel(v,90)+'90',typeByAngle(v),'相差 '+Math.abs(v-90)+'°',
      '顶点重合，一条边沿水平线重合，另一条边'+(v===90?'与竖直边重合。':v<90?'落在直角内部。':'越过直角的竖直边。')];
  },why,'°','开口');
  hinge('math.find-a-right-acute-or-obtuse-angle-by-overlaying-a-reference-corner','待测角的边落在直角内','将开口缩到三角尺直角以内。',68,'角比直角小且大于零，是锐角。');
  hinge('math.pep3a-square-check','用三角尺检查书签的角','蓝线代表书签角。先对准顶点并贴齐一边，调节到另一边也贴齐。',74,'先使两个顶点重合，再对齐一条边。另一边也重合，才是直角。');
  hinge('math.bnu-three-upper-pivot-turn','怎样让张开的纸条形成更小的角？','让两条纸条合拢一些，再张开，看读数如何变化。',116,'两边的方向靠得更近时，开口变小，角就变小。');
  hinge('math.bnu-three-upper-right-benchmark','手肘的开口比直角小','蓝线示意两段手臂。使开口小于 90°，且不要合拢。',66,'大于 0°、小于 90° 的角为锐角。');
  hinge('math.moving-angle-threshold','从锐角到钝角必经哪一步？','从 65° 张到 115°，看看蓝色边何时与绿色竖边重合。',65,'开口连续增大，经过 90° 时两边互相垂直，形成直角。');
  hinge('math.angle-sort-by-quarter-half-turn','书页翻过直角，开到 125°','水平蓝边表示封底，另一蓝边表示封面。调节开口到 125°。',90,'125° 大于 90° 且小于 180°，是钝角。');
  const sideLengths=(id,title,prompt,why)=>movable(id,title,prompt+' 蓝线和虚线都沿同一方向，只改变蓝色部分的长度。',4,2,8,1,v=>{
    const O=[66,120],A=[206,120],B=polar(O,106,-56);
    return [seg(O,A,ink,2,'4 3')+seg(O,B,ink,2,'4 3')+wedge(O,0,56,19)+seg(O,polar(O,13*v,0),blue,4)+seg(O,polar(O,13*v,-56),blue,4)+mark(O)+handle(polar(O,13*v,0),13),
      '两边均长 '+v,'张角 56°','方向不变','开口不变','纸面上画出的两段变长或变短，张角始终是 56°。'];
  },why,'','画出的长度');
  sideLengths('math.angle-size-opening-rays-length-irrelevant','延长两条边，开口会增加吗？','以原先画长 4 厘米为例，将两条边的图示长度都增加 3 厘米。','角的大小由两边张开的大小决定，与画出的长度无关。');
  sideLengths('math.bnu-three-upper-narrow-arms','两个人的手臂长度不同','把蓝线看成短臂，两条长虚线表示另一人的手臂。','两臂方向相同，形成的张角相等。');
  const protractor=(v,dx=0,a=0)=>{
    const O=[111,121],U=[111+dx,121],A=polar(O,102,0),B=polar(O,102,-v);
    return at(...U,arcPath([0,0],87,180,360,'#cee7ec88',0,true)+arcPath([0,0],87,180,360,ink,1.5)+
      r(37,i=>seg(polar([0,0],87,-5*i),polar([0,0],i%6===0?74:i%2===0?78:82,-5*i),ink,1.2))+
      r(7,i=>{
        const P=polar([0,0],63,-30*i);return txt(P[0],P[1]+4,30*i,23,jade,11);
      })+seg([-87,0],[87,0],ink,1.6)+d(0,0,7,'none',orange,2.5),1,a)+
      seg(O,A,blue,2.6)+seg(O,B,blue,2.6)+wedge(O,0,v,28)+mark(O)+mark(polar(O,87,-v),orange,4);
  };
  const readAngle=(id,title,prompt,v0,why)=>movable(id,title,prompt+' 水平边向右，从右边的 0° 读。比较同一条刻线从两端读出的数。',v0,20,150,1,v=>[
    protractor(v),'开口为'+typeByAngle(v),'右起 '+v+'°','左起 '+(180-v)+'°','应读 '+v+'°','半圆只标出每 30° 的主数字，短格为 5°，右侧列出两种读法。对齐起边后应选从该端 0° 开始增加的数。'
  ],why,'°','开口');
  readAngle('math.use-an-estimated-angle-class-to-check-a-scale-reading','64° 和 116° 中，哪一个是锐角？','先估测蓝色开口是否比直角小。',64,'明显是锐角，应该读 64°。116° 是另一侧起读的数。');
  readAngle('math.pep4a-angle-tools','要画 115° 应该找哪一侧？','将角度调到 115°，再与 65° 比较。',65,'115° 是钝角。从起边对应的零刻度数过去，跨过 90° 再到 115°。');
  readAngle('math.bnu-seven-upper-measure','38° 和 142° 如何选？','已知角是钝角，先观察它在直角的哪一侧。',142,'钝角的度数在 90° 与 180° 之间，应读 142°。');
  const centreScale=(id,title,prompt,why)=>movable(id,title,prompt+' 拖动橙色圆心标记，使它对准蓝色顶点。',1,-2,2,1,v=>[
    protractor(60,10*v)+handle([111+10*v,121],10),'中心偏移 '+Math.abs(v),v?'还未对齐':'中心对准顶点','起边向右',v?'暂不读数':'开口 60°','用中心点对准顶点，同时让零刻度线贴住一条边，这时才能使用刻度。'
  ],why,' 格','中心偏移');
  centreScale('math.protractor-center-zero-and-scale-choice','量角器的中心小点放在哪里？','蓝色两边的共同端点固定。','中心对顶点，零刻度线对准角的一条边。');
  centreScale('math.draw-angle-mark-terminal-ray','给定一条射线，画角从哪里开始？','水平蓝线为给定射线，另一条蓝线为目标方向示例。','先把量角器中心对准已画射线的端点。');
  inspect('math.protractor-check-other-ray','换一条边作起边，角会变化吗？','同一开口固定为 65°。切换起边，观察测量弧线的方向。',['水平起边','斜边起读'],v=>[
    rays([77,120],[0,65],101)+arcPath([77,120],64,v?-65:0,v?0:-65,orange,3)+mark(polar([77,120],64,v?-65:0),jade,6)+
    note(156,76,'65°',blue),v?'斜边为 0°':'水平为 0°','起点为绿点','两边不动','夹角 65°','从选定的起边重新数到另一边。起边变了，角内部的开口没有变化。'
  ],'换用另一边作起边，同时改从新的零刻度起读，仍是 65°。');
  inspect('math.bnu-three-upper-overlay-angle','把两个角叠在一起比较','先让两个角的顶点相遇，再转动其中一个角，使一条边也重合。',['分开','对齐顶点','对齐一边'],v=>{
    const O=[86,112],P=v?O:[132,92],a=v===2?0:20;
    return [rays(O,[0,68],82)+wire([polar(P,74,-a),P,polar(P,74,-a-42)],orange,3)+mark(P,orange,5)+(v===2?wedge(O,42,68,40):''),
      '蓝角 68°','橙角 42°',['顶点不同','起边不同','同侧叠合'][v],v===2?'相差 26°':'继续对齐','先使顶点和一条边分别重合，两个角落在起边的同一侧，才能直接对照另一条边。'];
  },'对齐两个顶点并重合一条边，再比较另一边的位置。');
  inspect('math.draw-angle-set-square-compound-part','三角板上的哪个角是 45°？','比较等腰直角三角板和另一块直角三角板。',['等腰板','另一块板'],v=>{
    const {P:[A,B,C]}=fit(tri(v?30:45,90),157,90);
    return [polygon([A,B,C])+squareMark(A,B,C)+ang(C,A,B,blue,24)+ang(B,C,A,orange,24),
      '直角 90°','蓝 '+(v?30:45)+'°','橙 '+(v?60:45)+'°',v?'两锐角不同':'两锐角相等','两个锐角合起来为 90°，相等时各占一半。'];
  },'选择两个锐角相等的三角板，其中任意一个锐角就是 45°。');
  const vertex=(id,title,task,letters,why)=>inspect(id,title,task,['第一边','第二边','合成角'],v=>{
    const O=[69,115],A=[122,33],B=[194,115];
    return [(v!==1?arrow(O,A,blue)+named(A,letters[0],9,-8):'')+(v!==0?arrow(O,B,jade)+named(B,letters[2],10,5):'')+
      named(O,letters[1],-14,8)+(v===2?ang(A,O,B,orange,25):''),'起点 '+letters[1],v!==1?'射线 '+letters[1]+letters[0]:'',v!==0?'射线 '+letters[1]+letters[2]:'',v===2?'∠'+letters:'观察端点',
      '两条射线方向不同，共同端点 '+letters[1]+' 是角的顶点。'];
  },why);
  vertex('math.pep3a-angle-def','怎样从一点得到一个角？','从 O 出发，先看一个方向，再把两个不同方向放在一起。','AOB','从同一点画出两条方向不同的射线，可以明确表示一个角。');
  vertex('math.angle-name-middle-letter-and-context-for-single-vertex','∠XZY 的顶点在哪里？','逐条查看射线 ZX 与 ZY。','XZY','顶点为 Z，位于三个字母的中间。');
  vertex('math.bnu-seven-upper-vertex','∠PQR 的两边从哪里出发？','找两条射线的共同端点。','PQR','射线 QP 与 QR 都从 Q 出发。');
  inspect('math.joint-origin-angle-check','从甲向右画好一条边，下一条怎么画？','比较在原边上重描和从甲向上再画一条边。',['第一条边','原方向重描','向上画'],v=>{
    const O=[73,118],A=[204,118],B=[73,29];
    return [arrow(O,A,ink)+(v?arrow(O,v===1?A:B,blue):'')+named(O,'甲',-13,7)+(v===2?squareMark(A,O,B):''),
      '同一起点 甲','向右',v===2?'再向上':'方向未变',v===2?'组成直角':'一个方向','组成角的两条边应有共同端点，且指向不同方向。'];
  },'从甲向上再画一条直边，可以和原来的边组成一个直角。');
  movable('math.pep4a-restore-angle','尖角被撕掉，顶点还能找回来吗？','沿两条残边的原方向延长虚线，让它们在原角尖相遇。',40,0,100,5,v=>{
    const O=[45,121],A=[205,121],B=[140,25],P=mix(O,A,.5),Q=mix(O,B,.5);
    return [seg(A,P,blue,4)+seg(B,Q,blue,4)+seg(P,mix(P,O,v/100),orange,2,'4 2')+seg(Q,mix(Q,O,v/100),orange,2,'4 2')+
      (v===100?named(O,'顶点',0,15):''),'补回 '+v+'%','方向不变','两边向后延长',v===100?'找到顶点':'继续延长','角的顶点是两条边的共同端点。沿着残留的直边反向延长，会在原来的角尖相交。'];
  },'沿两条剩余直边分别向缺口处延长，交点就是原顶点。','%','补回长度');
  inspect('math.pep4a-crease','长纸条对折，折痕与长边成什么角？','查看展开、对折和重新展开时的痕迹。中间虚线表示折痕。',['展开','对折','看折痕'],v=>[
    b(31,51,v===1?87:174,54,warm,1,ink,2)+(v===1?b(31,51,87,54,'#83c0b977',1,blue,2)+arrow([197,75],[132,75]):'')+
    l(118,39,118,115,jade,2,'4 3')+(v===2?squareMark([118,78],[118,105],[166,105])+squareMark([118,78],[118,51],[72,51]):''),
    '两端重合','长边两段重合','折痕垂直','夹角 90°','折痕是两端对应点连线的垂直平分线。因此折痕和长边垂直。'
  ],'沿长边的两段完全重合，折痕与长边夹角为 90°。');


  const longTurn=(id,title,task,why)=>movable(id,title,task+' 指针从正上方顺时针转动，绿弧表示从同一起点逆时针到达终点的路径。',75,30,160,5,v=>{
    const O=centre,P=polar(O,51,-90+v);
    return [disk()+seg(O,[118,27],ink,1.8,'4 2')+arc(-90,-90+v,blue)+arc(-90, v-450,jade)+arrow(O,P,orange)+mark(O)+mark(P,orange,5),
      '顺时针 '+v+'°','逆时针 '+(360-v)+'°','合 360°','起点、终点相同','两个方向各走一段，从同一起点抵达同一终点。两段刚好拼成完整一周。'];
  },why,'°','顺时针角');
  longTurn('math.use-a-half-or-full-turn-as-a-complement-to-a-directional-rotation','换个方向到达同一个终点','把蓝弧调到 110°。','拼成一周的两段合计为 360°，逆时针转 360°−110°＝250°。');
  longTurn('math.measure-outside-arc-by-full-turn','两条射线之间还有更大的一侧','把蓝色小角调到直角。','另一侧为 360°−90°＝270°。');
  movable('math.convert-equal-sectors-of-a-full-turn-into-degrees','一周等分，每格占多少度？','调节一周的格数到 12，检查相邻刻线的夹角。',8,3,16,1,v=>[
    disk()+wedge(centre,90-360/v,90,50,orange)+r(v,i=>seg(centre,orb(-90+i*360/v),blue,1.5))+mark(centre),
    '一周 360°','均分 '+v+' 格','每格',''+number(360/v)+'°','将整周的 360° 平均分给 '+v+' 格，每格占 '+number(360/v)+'°。'
  ],'一周 360°，每格为 360°÷12＝30°。',' 格','格数');
  movable('math.elapsed-clock-hand-turn','从八时走到十二时，时针转了多少？','从上午 8 时开始，转动时针到中午 12 时。',10,8,12,1,v=>{
    const a=30*v-90;
    return [disk(58)+(v>8?arcPath(centre,38,150,a,warm,0,true):'')+r(12,i=>{
      const P=orb(-90+i*30,47);return note(P[0],P[1]+4,i||12);
    })+seg(centre,orb(150,34),ink,1.4,'4 2')+arrow(centre,orb(a,34),blue)+mark(centre),
      '时刻 '+v+' 时','经过 '+(v-8)+' 小时','每小时 30°','共 '+30*(v-8)+'°','钟面分成 12 个相等的大格，时针每走过一格就转过 30°。'];
  },'8 到 12 经过 4 小时，时针共转过 4×30°＝120°。',' 时','结束时刻');
  movable('math.quarter-turn-fixed-check','转动四分之一周，B 落在哪一格？','A 固定不动，AB 从向右 3 格的位置顺时针转动，调到 90°。',45,0,90,5,v=>{
    const A=[83,54],B=polar(A,66,v);
    return [r(6,i=>l(39,32+22*i,193,32+22*i,'#cde1dc',1))+r(8,i=>l(39+22*i,32,39+22*i,142,'#cde1dc',1))+
      seg(A,[149,54],ink,2,'4 2')+arcPath(A,66,0,90,jade,1.6)+seg(A,B,blue,3)+named(A,'A',-10,-10)+named(B,'B',14,4),
      '顺时针 '+v+'°','半径 3 格','右 '+number(3*cos(v)),'下 '+number(3*sin(v)),'转动过程中 AB 的长度保持为 3 格。顺时针四分之一周将向右变为向下。'];
  },'B 的像位于 A 正下方 3 格。','°','转角');
  const squarePatches=(id,title,task,why,round=false)=>movable(id,title,task+' 每次增加一个直角，观察还差多少。',2,1,4,1,v=>[
    (round?disk(55):polygon(rectPts(104,104),'#fafaf6','#d4e1da',1))+r(v,i=>at(...centre,
      (round?wedge([0,0],0,90,55,i%2?jade:blue):b(0,-52,52,52,i%2?sky:mint,0,ink,2))+squareMark([30,0],[0,0],[0,-30],10),1,90*i))+mark(centre),
    '每个 90°','共 '+v+' 个','已占 '+v*90+'°','还差 '+(360-v*90)+'°','绕同一个内部点，所有拼片没有重叠。'+(v===4?'刚好围满一周。':'还空着 '+(4-v)+' 个直角的位置。')
  ],why,' 个','直角个数');
  squarePatches('math.bnu-four-lower-corner-pack','花窗绕中心拼满一周','直角扇形拼片的尖角对准花窗中心。','4 个直角正好拼成 360°。',true);
  squarePatches('math.tiling-check-local-angle-completion','正方形的角要几个才能围满？','让每个正方形的一角都对准中心。','正方形的每个内角都是 90°，铺满中心附近需要 360°÷90°＝4 个。');
  movable('math.bound-the-reachable-disk-sector-at-an-exterior-rectangular-corner','绳端能扫过多大的扇形？','绳长 6 米，展厅相邻两边分别长 10 米和 15 米。转动绳端，观察它能从一面墙扫到哪里。',135,0,270,5,v=>{
    const O=[94,70],P=polar(O,38.4,-v);
    return [b(94,70,96,64,warm,1,ink,2)+note(149,106,'展厅')+(v?arcPath(O,38.4,0,-v,'#8bcbb9ab',0,true):'')+
      arcPath(O,38.4,0,-270,jade,1.6)+seg(O,P,blue,3)+mark(O)+mark(P,orange,5),
      '半径 6 米','已扫 '+v+'°','最多 270°','已扫 '+number(3.14*v/10)+' m²','绳长小于相邻两边，无法绕过下一个角。按 π 取 3.14，扫过面积为 '+v+'/360 × 3.14 × 6²。'];
  },'墙角占去 90°，可达区域为余下的 270° 扇形，面积为 3.14×36×3/4＝84.78 平方米。','°','已转');
  movable('math.distinguish-an-attained-straight-view-angle-from-a-limit-when-a-route-crosses-the-goal-interior','观测点就在两端之间','沿 AB 滑动 Q，保持 Q 严格在 A 和 B 之间。',5,2,8,1,v=>{
    const Q=[33+17*v,96],A=[33,96],B=[203,96];
    return [wedge(Q,0,180,30)+arrow(Q,A)+arrow(Q,B,blue)+named(A,'A',0,14)+named(B,'B',0,14)+note(Q[0],126,'Q')+handle(Q,17),
      'A、Q、B 共线','QA 向左','QB 向右','视角 180°','从 Q 指向两端的方向相反，组成平角。视角大小不随 Q 在内部的位置改变。'];
  },'Q 位于 AB 内部，射线 QA 与 QB 互为反向射线，视角等于 180°。','','位置');
  movable('math.bnu-four-upper-angle-repeat','用同一个小角测量两个开口','甲固定占 4 个小角，乙调到占 7 个。每个小角示例取 12°。',5,4,8,1,v=>{
    const O=[75,120];
    return [r(v,i=>wedge(O,i*12,(i+1)*12,90,i<4?blue:orange)+seg(O,polar(O,90,-12*i),ink,1))+seg(O,polar(O,90,-12*v),ink,1)+mark(O),
      '甲占 4 个','乙占 '+v+' 个','多 '+(v-4)+' 个','蓝色为共同部分','两边使用完全相同的单位角，橙色表示乙多出来的那几份。'];
  },'乙比甲多张开 7−4＝3 个小角。',' 个','乙');
  movable('math.bnu-five-upper-corner-gap','三片拼成平角，最后一片有多大？','蓝角固定 51°，把绿色角调到 67°。',54,25,95,1,v=>{
    const O=[118,118];
    return [wedge(O,0,51,79)+wedge(O,51,51+v,79,jade)+wedge(O,51+v,180,79,orange)+rays(O,[0,51,51+v,180],86),
      '平角 180°','蓝 51°','绿 '+v+'°','橙 '+(129-v)+'°','三个角拼合后没有空隙和重叠。橙色角占余下的 180°−51°−'+v+'°。'];
  },'第三个角为 180°−51°−67°＝62°。','°','绿色角');
  const acutePair=(id,title,task,start,why,kind=0)=>movable(id,title,task+' 调节蓝角，对照其余两个内角的度数。',start,22,70,1,v=>{
    const u=kind===1?v:kind===2?55:90-v,z=180-v-u,{P:[A,B,C]}=fit(tri(v,u),160,93);
    return [polygon([A,B,C])+ang(B,A,C,blue,21)+ang(A,B,C,orange,21)+(z===90?squareMark(A,C,B):ang(A,C,B,jade))+(kind===1?tick(A,C)+tick(B,C):''),
      '左下 '+v+'°','右下 '+u+'°','上方 '+z+'°',kind===1?'底角相同':kind===2?'内角和 180°':'锐角差 '+Math.abs(u-v)+'°',
      kind===1?'两条有相同标记的腰相等，所以它们分别所对的底角也相等。':'从 180° 中减去两个已知角的度数，就能确定第三个角。'];
  },why,'°','蓝角');
  acutePair('math.jj4a-poly-fold','等腰三角形的两个底角','把左下角调为 48°。',60,'等边对等角，右下角也是 48°。',1);
  acutePair('math.jj4a-poly-straight','35°、55° 以外的第三个角','右下角固定 55°，使左下角为 35°。',47,'剩余角为 180°−35°−55°＝90°。',2);
  acutePair('math.jj4a-poly-right','直角留给两个锐角多少度？','把一个锐角调到 28°。',42,'两个锐角互余，所以另一个为 90°−28°＝62°。');
  acutePair('math.right-triangle-two-acute-angles-complement-and-converse','直角三角形中一个锐角是 37°','找出与 37° 互余的角。',48,'另一个锐角为 90°−37°＝53°。');
  acutePair('math.bnu-eight-lower-acute','两锐角相差 32°，小角在哪里？','把锐角差调到 32°，再比较两角谁小。',45,'两角和为 90°，差为 32°。小角为 (90°−32°)÷2＝29°。');
  movable('math.triangle-angle-sum-prove-by-parallel-through-vertex','如何把底角搬到顶点 A 两侧？','改变三角形的顶点位置，观察过 A 的平行线两侧的同色角。',4,1,7,1,v=>{
    const A=[49+17*v,45],B=[41,117],C=[195,117],L=[21,45],R=[215,45];
    return [polygon([A,B,C])+seg(L,R,jade,2,'4 2')+ang(A,B,C,blue,22)+ang(B,A,L,blue,22)+ang(B,C,A,orange,22)+ang(C,A,R,orange,22)+ang(B,A,C,jade)+
      named(A,'A')+named(B,'B',-6,13)+named(C,'C',6,13)+handle(A,17),'过 A 的平行线','蓝色内错角','橙色内错角','三角合 180°','AB、AC 分别截两条平行线，各形成一对相等的内错角。两底角与顶角可在 A 处合成平角。'];
  },'过 A 作 BC 的平行线，利用两对内错角相等，将底角搬到 A 处。','','A 的位置');
  movable('math.extend-the-inscribed-angle-proof-by-adding-or-subtracting-angles-along-a-diameter','在圆周角内画一条经过圆心的边','改变顶点 A 的位置，观察直径 AD 把 ∠BAC 分成哪两个角。',-90,-120,-60,1,v=>{
    const A=orb(v),D=orb(v+180),B=orb(150),C=orb(30);
    return [disk()+wire([B,A,C])+seg(A,D,blue)+ang(B,A,D,jade,25)+ang(D,A,C,orange,25)+circled([v,150,30,v+180],'ABCD')+named(centre,'O',-12,0),
      'A、O、D 共线','AD 是直径','∠BAD','∠DAC','两个较小的圆周角都含有经过圆心 O 的边 AD。本图中它们共同组成 ∠BAC。'];
  },'过顶点 A 和圆心 O 作直径 AD。视位置可把原角化成两个含直径边的圆周角的和或差。','°','A 的位置');

  return labs;
})();
