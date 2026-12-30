// Unlike a map, a Euclidean construction needs a single scale on both
// axes. Preserve that scale when fitting the diagram to a phone screen.
const maths863Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-863-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'w863-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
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

  const tint='#eaf4ef',salmon='#ffe1cf',sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const palette=[jade,blue,ochre,violet],pales=[mint,sky,warm,'#eedff8'];
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const digits=(n,singular='')=>fmt(n,5)+singular;
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const contract=(w,h,maxW=153,maxH=86,x=117,y=78)=>{
    const s=Math.min(maxW/w,maxH/h),a=x-w*s/2,u=y-h*s/2;
    return {s,x:a,y:u,w:w*s,h:h*s,P:boxPoints(a,u,w*s,h*s)};
  };
  const tileGrid=(w,h,draw=null,s=Math.min(161/w,95/h),x=118-w*s/2,y=78-h*s/2)=>{
    const g=grid(x,y,s,w,h,(a,b,j)=>draw?draw(a,b,j,j%w,Math.floor(j/w),s):sq(a,b,s,ice,'#b3cccb',.9));
    return {g,x,y,s,W:w*s,H:h*s,P:boxPoints(x,y,w*s,h*s)};
  };
  const track=(pts,i,v,closed=false)=>{
    const n=pts.length-1+Number(closed);
    return r(n,j=>tap(i,j+1,seg(pts[j],pts[(j+1)%pts.length],j<v?palette[j%4]:'#92acb2',j<v?4:2.1,j<v?'':'4 3')+
      seg(pts[j],pts[(j+1)%pts.length],'transparent',17)))+r(pts.length,j=>mark(pts[j],j===v?orange:ink,3.4))+
      bead(...pts[v%pts.length],5.8);
  };
  const joinLengths=(a,v)=>a.slice(0,v).join('＋')+'＝'+fmt(sum(a.slice(0,v)),4);
  const showPath=(id,title,question,pts,lens,unit,proof,patch=()=>'',loop=false,start=1)=>{
    movable(id,title,question+' 点图上的边或拖动进度，按顺序累计经过的长度。',start,1,lens.length,1,v=>[
      patch(v)+track(pts,0,v,loop),'已走 '+v+' 段','本段 '+lens[v-1]+unit,'累计 '+fmt(sum(lens.slice(0,v)),4)+unit,v<lens.length?'还剩 '+(lens.length-v)+' 段':loop?'回到起点':'已到终点',
      '经过的各段长度为 '+lens.slice(0,v).join('、')+'，合计 '+fmt(sum(lens.slice(0,v)),4)+unit+'。'
    ],proof,' 段','依次走过');
  };


  const perimeter=(id,object,w,h,u='厘米',why='',mode='full')=>{
    const {x,y,w:W,h:H,P}=contract(w,h),door=mode==='door',wall=mode==='wall',half=mode==='half',open=door||wall||half,
     pts=door?[P[3],P[0],P[1],P[2]]:wall?[P[1],P[2],P[3],P[0]]:half?P.slice(0,3):P,
     lens=door||wall?[h,w,h]:half?[w,h]:[w,h,w,h],per=2*(w+h),obj=object+(w===h?'的边长为 '+w+u:'的横边 '+w+u+'，竖边 '+h+u);
    showPath(id,object+(door?'要包哪三边？':wall?'靠墙的一边用装吗？':half?'周长的一半包括什么？':'绕一周有多长？'),obj+'。'+
      (wall?'上边靠墙，不用装。':door?'底边与地面接触，不装饰。':half?'周长 '+per+u+'，只走一横一竖。':''),
      pts,lens,u,why||'将四条边的长度相加，'+lens.join('＋')+'＝'+per+u+'。',v=>
        b(x,y,W,H,tint,0,'#bbcfc7',1)+(wall?b(x-11,y-9,W+22,9,warm,1,ochre,1)+r(10,i=>l(x-10+i*(W+22)/10,y,x-4+i*(W+22)/10,y-9,ochre,1)):door?l(x-17,y+H,x+W+17,y+H,ink,2):'')+
        txt(117,y+(wall?H+19:-8),w+u,160,blue,13)+txt(x+W+17,83,h,31,ink,13),!open);
  };
  perimeter('math.perimeter-boundary','长方形纸框',8,5);
  perimeter('math.rectangle-perimeter-infer-missing-side','示例长方形',9,6,'厘米','周长的一半是一个长与一个宽的和，30÷2＝15 厘米。','half');
  perimeter('math.distinguish-which-edges-become-boundary-when-a-perimeter-has-a-gate-or-an-unused-wall','展台边绳',8,5,'米','靠墙的一条长边不用装。绳长为 5＋8＋5＝18 米。','wall');
  perimeter('math.pep3b-rectangle-perimeter','卡纸边框',12,7,'厘米','四周的纸条长度为 (12＋7)×2＝38 厘米。');
  perimeter('math.pep3b-surface-area','示例书本封面',6,9,'厘米','沿封面的四条边描一圈，经过的总长度就是周长。');
  perimeter('math.pep3b-same-side','正方形纸',6,6,'厘米','4 条边一样长，周长为 6×4＝24 厘米。');
  perimeter('math.bnu-three-lower-wall-fence','菜地围网',18,5,'米','一条长边靠墙，另三边共长 5＋18＋5＝28 米。','wall');
  perimeter('math.bnu-three-lower-rectangle-record','方格长方形',7,2,'厘米','每格边长 1 厘米，四周共 7＋2＋7＋2＝18 厘米。');
  perimeter('math.bnu-three-lower-measure-plan','示例画框',10,7,'厘米','将四边长度加在一起就是金边所需的长度。');
  perimeter('math.bnu-three-lower-outline-delta','草地边界',10,6,'米','接头不重叠，软带用量就是周长 32 米。');
  perimeter('math.recover-edge-of-square-frame','正方形相纸',18,18,'厘米','四条边都长 18 厘米，一周共 18×4＝72 厘米。');
  perimeter('math.preserve-wire-length-when-reshaping','正方形线框',18,18,'厘米','围成正方形所需线长等于四条边长的和，共 72 厘米。');
  perimeter('math.select-metric-for-a-lawn-task','草坪护边',7,6,'米','一圈的长度为 (7＋6)×2＝26 米。');
  perimeter('math.jj4a-pa-three-sides','门洞装饰条',9,21,'分米','顶边加上左右两边，共 9＋21×2＝51 分米。','door');
  {
    const {P}=fit(sides(18,24,15),153,87);
    showPath('math.pep3b-trace-route','亭、桥和树之间的环形步道','从亭走到桥 15 米，去树下 24 米，最后 18 米回亭。',P,[15,24,18],'米','三段步道首尾相接，15＋24＋18＝57 米。',
      ()=>polygon(P,tint,'none')+labels(P,['亭','桥','树'],15),true);
  }
  const squareRows=(id,title,q,w,h,unit='平方厘米',k=1,name='个方格',why='',block=1)=>{
    const n=h/block,m=w/block;
    movable(id,title,q+' 拖动下边或点一行，观察逐行铺满的过程。',Math.ceil(n/2),1,n,1,v=>{
      const {x,y,g,W,H,s}=tileGrid(m,n,(x,y,i,a,u,s)=>tap(0,u+1,sq(x,y,s,u<v?(u%2?mint:sky):ice,u<v?jade:'#b2cac8',.8)),
        Math.min(152/m,89/n));
      const cells=m*v,area=fmt(cells*block**2);
      return [g+note(118,y-9,'每行 '+m)+txt(x+W+16,y+H/2+4,n,30)+handle([118,y+v*s],s,0,true),
        '已铺 '+v+' 行','方格 '+cells,'面积 '+area,k===1?'总格 '+(m*n):k===15?area*k+' 亩':'可放 '+area*k,
        '每行 '+m+name+'，铺 '+v+' 行，共 '+cells+name+'。'+(k===1?'已铺面积 '+area+' '+unit+'。':k===15?'已铺区域有 '+area+' 公顷，换算为 '+area*15+' 亩。':'每'+unit+'可放 '+k+' 个，已铺区域能放 '+area*k+' 个。')];
    },why||'全部铺满共有 '+m+'×'+n+'＝'+m*n+name+'，面积 '+(w*h)+' '+unit+'。',' 行','已铺');
  };
  squareRows('math.pep3b-square-grid','正方形纸能铺几行？','边长 7 厘米，每个小方格 1 平方厘米。',7,7);
  squareRows('math.pep3b-two-measures','卡片要用多少个单位方格？','长 9 厘米，宽 4 厘米，每个小方格 1 平方厘米。',9,4);
  squareRows('math.pep3b-equal-cover','把 24 块方片排成 4 行','每个小方块 1 平方厘米，先把 24 块平均分成 4 行。',6,4,'平方厘米',1,'块','24÷4＝6，每行 6 块。24 个单位方格占 24 平方厘米。');
  squareRows('math.rectangle-area-unit-squares-rows-columns','铺满借书卡','借书卡长 9 厘米、宽 6 厘米，每片方纸 1 平方厘米。',9,6,'平方厘米',1,'片','完整铺满共需 9×6＝54 片。');
  squareRows('math.distinguish-floor-coverage-and-edge-trim','估算地砖数量先量什么？','示例地面为 6 米乘 4 米，每个单位格表示 1 平方米。',6,4,'平方米',1,'格','需要先知道地面面积，再与每块砖的面积比较。');
  squareRows('math.square-area-as-equal-row-counts','边长 12 厘米的方形贴画','每格 1 平方厘米，横竖各有相同的格数。',12,12);
  squareRows('math.distinguish-centimetre-and-square-centimetre','边长与面积用同一种单位吗？','邮票边长 3 厘米。方格的边长是 1 厘米。',3,3,'平方厘米',1,'格','边长用厘米，覆盖的 9 个小方格用平方厘米表示。');
  squareRows('math.recover-screen-width-from-area','显示面铺满六排','长 18 厘米、宽 6 厘米，每格 1 平方厘米。',18,6);
  squareRows('math.choose-between-length-and-area-methods','长和宽怎样变成面积？','以长 8 厘米、宽 5 厘米的纸板示范。每格 1 平方厘米。',8,5,'平方厘米',1,'格','量得长和宽后，统一单位，相乘得到面积。');
  squareRows('math.apply-count-per-square-metre-to-rectangles','从种植面积推到花盆总数','长 12 米、宽 10 米，每平方米可摆 8 个花盆。',12,10,'平方米',8,'格','种植区共 120 平方米，每平方米 8 个花盆，总数为 120×8＝960。');
  squareRows('math.trace-one-face-and-shade-interior','怎样测出积木一个面的面积？','选取一个长 4 厘米、宽 3 厘米的面为例。用单位方格覆盖轮廓内的区域。',4,3,'平方厘米',1,'格','用同样的单位方格不留缝、不重叠地覆盖整个面，数出所用格数。');
  squareRows('math.estimate-floor-area-and-free-region','活动室的近似面积','地面近似长 12 米、宽 8 米，示意图每格代表 1 平方米。',12,8,'平方米',1,'格','按长方形近似计算，面积约为 12×8＝96 平方米。');
  squareRows('math.count-square-metre-patches-on-a-surface','礼堂墙面排得下多少纸样？','示意图每格是 1 平方米的纸样，每行排 8 张，一共排 3 行。',8,3,'平方米',1,'张','纸样约有 8×3＝24 张，墙面面积约为 24 平方米。');
  squareRows('math.tile-convert-before-cover','一平方米只有十块垫子吗？','每边长 1 米，正方形垫边长 1 分米，每边排 10 块。',10,10,'平方分米',1,'块','一行 10 块，一共 10 行，要铺 100 块。');
  squareRows('math.pep3b-unit-square','一平方分米拆成多少平方厘米？','正方形每边 1 分米，即 10 厘米，每格边长 1 厘米。',10,10);
  squareRows('math.compare-decimetre-tile-and-card','从附页上的大方格数到小方格','大方格边长 1 分米，面积 1 平方分米。铺入面积为 1 平方厘米的小方格。',10,10);
  squareRows('math.convert-between-hectares-square-kilometres-and-square-metres','一平方千米的土地有多少公顷？','每格边长 100 米，表示 1 公顷。大正方形边长 1 千米。',10,10,'公顷',1,'块','1 千米为 1000 米，沿两边各排 10 块，共 100 公顷。');
  squareRows('math.mu-rounded-unit-discrepancy','一平方千米有多少亩？','每格面积 1 公顷，一公顷为 15 亩。铺满 10 行组成 1 平方千米。',10,10,'公顷',15,'块','100 公顷为 100×15＝1500 亩。');

  const reshape=(id,title,q,per,s1,why)=>{
    const choices=per?['2 米','3 米','4 米']:s1===24?['两行','三行','四行']:['一行','两行'];
    inspect(id,title,q,choices,k=>{
      const h=k+(per||s1===24?2:1),w=per?12-2*h:s1/h,{g,x,y,W,H,P}=tileGrid(w,h,(x,y,j,a,u,s)=>sq(x,y,s,(a+u)%2?mint:sky,jade,.8),Math.min(161/w,81/h));
      return [g+(per?l(x-9,y-3,x+W+9,y-3,ochre,5):'')+wire(per?[P[1],P[2],P[3],P[0]]:[...P,P[0]],ink,2.5)+note(118,y+H+19,'横 '+w)+note(x+W+14,83,h),
        '横 '+w+' · 竖 '+h,'面积 '+w*h,'周长 '+2*(w+h),per?'篱笆 '+(w+2*h):'总格 '+w*h,
        per?'墙占去上边，篱笆只围三边。两条各 '+h+' 米，底边 '+w+' 米，面积为 '+h*w+' 平方米。':'小正方形总数没变。长方形的周长为 ('+w+'＋'+h+')×2＝'+2*(w+h)+' 厘米。'];
    },why);
  };
  reshape('math.minimize-the-perimeter-of-an-array-with-a-fixed-number-of-square-units','同样 24 块，怎样排更省外框？','每块边长 1 厘米。比较三种摆法的长、宽和周长。',false,24,'2、3、4 行的周长分别为 28、22、20 厘米，4 行每行 6 块最短。');
  reshape('math.compare-fenced-areas-along-a-limited-wall','靠墙围地，哪种方案面积最大？','篱笆长 12 米。选择两条垂直于墙的边各有多长。',true,0,'两边各 2、3、4 米时，面积依次为 16、18、16 平方米。两边各 3 米的方案最大。');
  reshape('math.tile-rearranged-shared-side','四块砖换个排法，边界省了多少？','每块方砖边长 1 厘米，比较一行和两行两列。',false,4,'面积同为 4 平方厘米，周长从 10 厘米变为 8 厘米，减少 2 厘米。');
  inspect('math.distinguish-surface-area-coverage-from-the-count-of-complete-tiles-that-fit','有余下的空格还能再塞一块吗？','内框长 7 格、宽 4 格，方片边长 2 格。逐行排，不裁剪、不重叠。',['一行','两行','看空格'],v=>{
    const {g,x,y,s}=tileGrid(7,4),n=v?6:3;
    return [g+r(n,i=>sq(x+i%3*2*s+1,y+Math.floor(i/3)*2*s+1,2*s-2,i%2?sky:mint,jade,1.2))+(v===2?b(x+6*s,y,s,4*s,warm,0,ochre,1.5):''),
      '每行 3 块','能摆 2 行','已铺 '+n+' 块','空格 '+(28-4*n),'7 格中最多容下 3 个 2 格宽的小方块。右侧余下的一条空带仅宽 1 格。'];
  },'横向 7÷2 商 3 余 1，竖向正好放 2 行，最多 3×2＝6 块。');
  movable('math.measure-one-surface-with-nonoverlapping-units-and-detect-double-coverage','方片数量与盖住的格数一样吗？','把最后一片蓝色方纸向左移一格，看看有两片完全重叠时的覆盖数。',0,0,1,1,v=>{
    const {g,x,y,s}=tileGrid(4,2,(x,y,j,a,u,s)=>sq(x,y,s,j===7?ice:mint,jade,1));
    return [g+sq(x+(3-v)*s+1,y+s+1,s-2,sky,blue,1.4)+handle([x+(3.5-v)*s,y+s*1.5],-s),
      '一共 8 片','重叠 '+v+' 格','覆盖 '+(8-v)+' 格','空白 '+v+' 格','重叠的整格虽然叠了两片，但只覆盖一格，合计覆盖 '+(8-v)+' 格。'];
  },'完全重叠的两片只计一格，8−1＝7 格。',' 格','向左移动');
  movable('math.estimate-grid-area-whole-partial-squares','方格纸上有几个整格没涂？','纸上有 5 列、4 行，每格 1 平方厘米。点选格子作为最后涂到的位置，留下 3 格空白。',12,0,20,1,v=>{
    const {g}=tileGrid(5,4,(x,y,i,a,u,s)=>tap(0,i+1,sq(x,y,s,i<v?mint:ice,i<v?jade:'#b6c7c6',1)));
    return [g,'总计 20 格','涂色 '+v,'未涂 '+(20-v),'面积 '+v,'涂色格数和空白格数合起来为 5×4＝20，涂色面积为 '+v+' 平方厘米。'];
  },'总面积减掉 3 个空白格，20−3＝17 平方厘米。',' 格','涂色');


  const shapePath=(id,title,question,which,proof)=>movable(id,title,question+' 拖动进度，让橙线沿外缘从起点走一周。',45,0,100,5,v=>{
    const path=[
      'M45 87 Q74 12 190 50 Q177 122 45 87 Z',
      'M118 48 C85 4 23 46 70 89 L118 130 L166 89 C213 46 151 4 118 48 Z',
      'M64 71 C69 35 93 19 115 31 Q158 18 171 65 Q195 110 142 117 Q105 149 83 111 Q57 111 64 71 Z'
    ][which];
    const base=which===0?wire([[45,87],[180,55]],jade,1.5)+r(5,i=>l(67+20*i,82-4.8*i,77+20*i,64-i*3,jade,1.4)):
      which===2?ellipse(119,77,38,29,'#d7ac78',ochre)+ellipse(115,76,24,16,warm,ochre)+ellipse(113,74,10,6,'#b97a46',ochre):'';
    const start=[[45,87],[118,48],[64,71]][which];
    return [p(path,[mint,'#ffdbd9',warm][which],ink,1.6)+base+
      '<path d="'+path+'" pathLength="100" fill="none" stroke="'+orange+'" stroke-width="4.4" stroke-dasharray="'+v+' 101" stroke-linejoin="round"/>'+bead(...start,5),
      ['叶片','心形书签','树干横截面'][which],'描过 '+v+'%','还剩 '+(100-v)+'%',v===100?'回到起点':'沿边贴合','橙色线贴着整条轮廓走。'+(v===100?'一整圈经过的曲线长度就是周长。':'直到重回起点，才算量完整圈。')];
  },proof,'%','描边');
  shapePath('math.bnu-three-lower-leaf-thread','什么材料能贴住弯曲的树干？','从树干横截面观察，量一周时需让量具跟着弧度转弯。',2,'选能弯曲又不易拉长的细线，贴住树干绕一圈，再量细线的长度。');
  shapePath('math.measure-curved-outline-with-thread','心形书签要沿哪条路线量？','以凹下去的尖角为起点，留意两侧的弧边。',1,'用不易伸长的线贴边绕一圈，做上记号，再把线拉直量出长度。');
  shapePath('math.jj4a-pa-trace','叶片的周长包括叶脉吗？','叶片不带叶柄，内部绿线表示叶脉。',0,'只沿叶片外缘描完整的一周，内部叶脉不计入周长。');
  inspect('math.bnu-two-lower-shaped-loop','同一根彩绳能围成什么？','用长度为 30 格的绳子作示例，比较两种首尾相接的围法。',['三角形','圆形'],v=>{
    const h=10,unit=9.2,R=30*unit/(2*Math.PI),A=regular(3,[118,91],h*unit/Math.sqrt(3));
    return [(v?d(118,78,R,tint,jade,4.2):polygon(A,tint,jade,4.2))+bead(...(v?[118,78-R]:A[0]),5.5),
      v?'圆形':'三角形','绳长 30 格','周长 30 格','没有伸长','绳头与绳尾都在金色圆点处。围成的形状随摆法而变，周长等于同一根绳子的长度。'];
  },'变化的是外形。绳子不伸长，且首尾相接，周长相同。');
  movable('math.compare-cut-piece-perimeters-by-cancelling-the-common-cut','一条未知曲边，为什么不用量？','纸长 9 厘米、宽 5 厘米。改变曲线的弯曲程度，看看两片各有哪些边。',2,-4,4,1,v=>{
    const z='M37 122 Q'+(118+v*14)+' '+(77+v*9)+' 199 32';
    return [p(z+' H37 Z',mint)+p(z+' V122 Z',sky)+wire([[37,122],[37,32],[199,32]],jade,3)+wire([[37,122],[199,122],[199,32]],blue,3)+p(z,'none',orange,3)+
      note(118,24,9)+note(118,139,9)+note(23,81,5)+note(213,81,5),
      '两片各有','长 9、宽 5','同一条曲线','两片周长相等','每片的两段直边共 14 厘米，曲边完全相同。即使曲边长度变化，两片周长也一起变化。'];
  },'两片周长都为 9＋5＋曲线长，必然相等。','','弯曲程度');
  const trimLine=(id,title,task,all,left,right,fix,why)=>movable(id,title,task+' 拖动右端记号，找出题中真正使用的那段线。',right+2,0,right+4,1,v=>{
    const s=181/all,x=28+left*s,y=209-v*s,u=all-left-v;
    return [b(28,76,181,25,sun,2,ochre,1)+r(all+1,i=>l(28+i*s,77,28+i*s,i%5?83:89,ink,.9))+
      seg([28,61],[209,61],'#c6d0d1',5)+seg([x,61],[y,61],jade,5)+l(x,51,x,89,blue,1.8)+l(y,51,y,89,blue,1.8)+handle([y,61],-s)+
      note(118,123,'全长 '+all+' 厘米'),'开头留 '+left,'结尾留 '+v,'使用 '+u,fix>1?'每圈 '+number(u/fix):'只计绿色部分','全长扣除两端没有使用的部分，得到 '+u+' 厘米。'+(fix>1?'平均分给 '+fix+' 圈。':'')];
  },why,' 厘米','末尾剩余');
  trimLine('math.tracing-start-mark','量叶片时，整条线都用上了吗？','线长 20 厘米，开头留 2 厘米，末尾剩 3 厘米。',20,2,3,1,'叶片周长为 20−2−3＝15 厘米。');
  trimLine('math.wrapped-multiple-turns','一根线绕了三圈','全长 80 厘米，绕三圈后剩下 5 厘米。',80,0,5,3,'用了 75 厘米，三圈一样长，每圈为 75÷3＝25 厘米。');
  movable('math.triangle-end-gap','把小空隙算进周长了吗？','三条边排好后两端相距 19 厘米。用 3 条 6 厘米的边作示例，尝试合拢那 1 厘米的空隙。',2,0,3,1,v=>{
    const s=9,A=24;
    return [r(3,i=>b(A+(i*6+(i>0?v:0))*s,67,54,14,pales[i],2,palette[i],1.8))+
      (v?b(A+54,57,v*s,34,'#f4b34660',1,orange):'')+dim([A,56],[A+(18+v)*s,56],(18+v)+' 厘米')+note(118,120,'空隙 '+v+' 厘米')+handle([A+(6+v)*s,74],s),
      '首尾距 '+(18+v),'空隙 '+v,'边长和 18','空隙不计入','移动时边长没变。把两端间的距离减去空隙，才是三条边的长度和。'];
  },'首尾之间含有一段 1 厘米的空隙，周长为 19−1＝18 厘米。',' 厘米','空隙');
  movable('math.jj4a-pa-copy-start','起点不在 0 刻度，怎样读？','三边无缝相接。起点在 4 厘米处，拖动末端到 32 厘米。图中三段等分只是示例。',25,10,35,1,v=>{
    const s=5.1,x=24;
    return [b(x,81,36*s,31,sun,1,ochre)+r(37,i=>l(x+i*s,82,x+i*s,i%4?88:95,ink,1))+
      r(3,i=>b(x+(4+i*(v-4)/3)*s,64,(v-4)*s/3,15,pales[i],0,palette[i],1.4))+r(10,i=>txt(x+i*4*s,106,4*i,17,ink,10))+
      mark([x+4*s,64])+handle([x+v*s,64],s),'起点 4','末端 '+v,'相差 '+(v-4),'周长 '+(v-4),'直尺读数表示位置，三边总长为 '+v+'−4＝'+(v-4)+' 厘米。'];
  },'末端读数减去起点读数，32−4＝28 厘米。',' 厘米','末端读数');
  movable('math.compare-a-triangle-perimeter-with-a-segment-by-joining-side-copies','从 O 连续截量三条边','图示三边各长 4。拖动参考点 Q，始终让 P 落在 O 和 Q 之间。',16,13,18,1,v=>{
    const y=82,x=25,s=9.5;
    return [arrow([x,y],[219,y],ink)+r(3,i=>seg([x+4*i*s,y],[x+4*(i+1)*s,y],palette[i],5)+mark([x+4*i*s,y]))+
      named([x,y],'O',0,-17)+named([x+12*s,y],'P',0,-17)+note(x+v*s,y+27,'Q')+handle([x+v*s,y],s),
      'OP＝12','OQ＝'+v,'OP＜OQ','周长＜OQ','三段彩线合起来是三角形的周长，终点 P 比 Q 更靠近 O。'];
  },'三边首尾相接后周长等于 OP。P 在 O 与 Q 间，所以周长小于 OQ。','','OQ');
  const stepsLength=(id,title,text,units,hill,why)=>movable(id,title,text+' 拖动拐点，观察横段和竖段各自的合计。',3,1,5,1,v=>{
    const pts=hill?[[0,5],[0,3],[v,3],[v,0],[v+4,0],[v+4,2],[12,2],[12,5]]:
      [[0,0],[v,0],[v,2],[v+2,2],[v+2,4],[8,4],[8,5]],s=hill?14:18,x=hill?34:46,y=hill?51:36,points=pts.map(([u,z])=>[x+s*u,y+s*z]),w=hill?12:8,h=hill?10:5;
    return [(hill?l(x,121,x+12*s,121,ink,1,'5 3'):tileGrid(8,5,null,s,x,y).g)+r(points.length-1,j=>seg(points[j],points[j+1],pts[j][0]===pts[j+1][0]?blue:jade,4))+
      handle(points[hill?2:1],s)+note(118,hill?36:25,'横向合计 '+w),'横向 '+w,'竖向 '+h,hill?'升 5、降 5':'只向右、向下','全长 '+(w+h),
      '绿色横段相加为 '+w+units+'。蓝色竖段相加为 '+h+units+'。'+(hill?'底部虚线不在这次路线内。':'不需要逐个拐点测量。')];
  },why,units,'首段水平长度');
  stepsLength('math.stepped-roof-outline','只描台阶，不走底边','全宽 12 厘米，高 5 厘米，先升后降。',' 厘米',true,'横向走满 12 厘米，竖向共 10 厘米，全程 22 厘米。');
  stepsLength('math.pep4b-staircase','走多少格与拐点相关吗？','终点在右方 8 格、下方 5 格，沿格线不回头。',' 格',false,'水平走 8 格，向下走 5 格，合计 13 格。');
  stepsLength('math.pep5a-step-perimeter','横段和竖段可以合并吗？','沿台阶只向右和向下，起终点横向相距 8 厘米、竖向相距 5 厘米。',' 厘米',false,'全部横段合计 8 厘米，竖段合计 5 厘米，路线长 13 厘米。');
  const samePer=(id,title,task,total,start,why)=>movable(id,title,task+' 改变横边，保持四边总长度不变。',start,2,total/2-2,1,v=>{
    const u=total/2-v,s=115/(total/2-2),x=118-v*s/2,y=78-u*s/2;
    return [polygon(boxPoints(x,y,v*s,u*s))+seg([x,y],[x+v*s,y],blue,3)+seg([x,y],[x,y+u*s],jade,3)+handle([x+v*s,78],s/2),
      '周长 '+total,'横边 '+v,'竖边 '+u,'面积 '+u*v,'相邻的两条边长度和始终是周长的一半 '+total/2+'。面积随横竖边的变化而变化。'];
  },why,'','横边长');
  samePer('math.bnu-three-lower-folded-boundary','28 厘米的线围成一个长方形','长边横放，把它调到 10 厘米。',28,8,'一长一宽共 14 厘米，宽为 14−10＝4 厘米。');
  samePer('math.perimeter-area-separate-under-fixed-boundary','20 米围栏记录的是哪种量？','用同样长的围栏围成长方形地块。',20,5,'20 米记录的是地块边界总长，也就是周长。');
  const isoString=(id,title,task,total,start,lo,hi,why)=>movable(id,title,task+' 改变两条等长的腰，保持总长不变。',start,lo,hi,1,v=>{
    const z=total-2*v,{P:[A,B,C]}=fit(sides(v,v,z),153,85);
    return [polygon([A,B,C])+seg(A,B,blue,3)+tick(A,C)+tick(B,C)+txt(118,A[1]+18,'底 '+z,100,blue,13),
      '周长 '+total,'两腰共 '+2*v,'腰长 '+v,'底长 '+z,'两条腰都是 '+v+' 厘米，共占 '+2*v+' 厘米。余下的 '+z+' 厘米就是底。'];
  },why,' 厘米','一条腰');
  isoString('math.jj4a-poly-equal','周长 26 厘米时，怎样平分两条腰？','把底调到 10 厘米。',26,9,7,11,'去掉底边，26−10＝16 厘米，两条腰一样长，各 8 厘米。');
  isoString('math.jj4a-wire','74 厘米的铁丝还剩多长作底？','把两条腰都调到 26 厘米。',74,23,19,32,'铁丝全长减去两条腰，74−26×2＝22 厘米。');
  movable('math.frame-perimeter-shortage','围完长方形，纸条够长吗？','2 米长的纸条，围长 0.6 米、宽 0.3 米的长方形。分段查看用量。',2,1,4,1,v=>{
    const a=[.6,.3,.6,.3],z=fmt(sum(a.slice(0,v))),P=boxPoints(58,26,120,60);
    return [polygon(P,tint,'#bfceca',1)+track(P,0,v,true)+b(27,113,182,17,ice,2,ink)+r(v,i=>b(27+91*sum(a.slice(0,i)),113,91*a[i],17,pales[i],1,palette[i],1)),
      '总长 2 米','已围 '+v+' 边','用 '+z+' 米','余 '+fmt(2-z)+' 米','每走一条边，纸条的余量就减少相应的长度。下方空白表示未用的长度。'];
  },'共使用 2×(0.6＋0.3)＝1.8 米，还剩 0.2 米。',' 条','已围');
  movable('math.jj4a-pa-grid-edge','一格代表几厘米？','长方形横跨 8 格，竖跨 5 格。把小方格边长调到 2 厘米。',1,1,4,1,v=>{
    const {g,P}=tileGrid(8,5);
    return [g+polygon(P,'none',blue,3)+seg(P[0],mix(P[0],P[1],1/8),orange,5),'一格 '+v+' 厘米','横边 '+8*v,'竖边 '+5*v,'周长 '+26*v,
      '外框经过 26 条小格边，每格 '+v+' 厘米，合计 '+26*v+' 厘米。'];
  },'一共 26 条小格边，实际周长 26×2＝52 厘米。',' 厘米','每格边长');


  const joinRect=(id,title,q,w,h,mode,why,align=false)=>movable(id,title,q+' 拖动右侧纸片，让两条边完全贴合。',2,0,3,1,v=>{
    const s=Math.min(76/w,91/h),W=w*s,H=h*s,x=103-W,y=78-H/2,P=boxPoints(x,y,W,H),Q=boxPoints(103+10*v,y,W,H);
    return [polygon(P)+polygon(Q,'#cee6f1',blue)+(v?'':polygon(boxPoints(x,y,2*W,H),'none',jade,3.1)+l(103,y,103,y+H,ink,1.5,'4 2'))+handle([103+10*v+W*.5,78],10),
      v?'还未贴合':w*2===h?'拼成正方形':'拼成长方形','单块 '+w+' × '+h,'合拢 '+2*w+' × '+h,mode===0?'合拢宽 '+w*2:mode===1?'外轮廓 4 边':'一圈 '+(4*w+2*h),
      v?'让空隙减到 0，检查两条完整的边能否重合。':'两侧纸片一起组成 '+(w*2===h?'正方形':'长方形')+'。中间那条接缝不计入外轮廓。'];
  },why,'','间隙');
  joinRect('math.jj4a-poly-join','两块方纸拼出多长的边？','每块正方形边长 4 厘米。',4,4,0,'拼成长方形后，横边长 4＋4＝8 厘米。');
  joinRect('math.jj4a-pa-common-border','两张长方形纸哪条边要贴在一起？','两张纸都长 12 厘米、宽 6 厘米，长边竖放。',6,12,2,'沿长边贴合，横向宽 6＋6＝12 厘米。正方形的周长是 48 厘米。');
  joinRect('math.compose-flat-shapes-by-matching-a-full-shared-edge','两块正方形的共同轮廓','两块方纸一样大，示例边长为 3。',3,3,0,'两块正方形沿整边贴合，外边界是长方形。');
  joinRect('math.pep1b-outline','中间的线算外边吗？','示例用两块同为 4 格宽的方纸。',4,4,1,'只数拼图的外边。两组共线的短边分别合成一条长边，外框有四条边。');
  movable('math.infer-a-piece-perimeter-from-the-exterior-of-four-rotated-rectangles','大框周长与小框周长怎样比较？','四块相同正方形按 2 行 2 列拼好。调节小方块边长，让大框周长为 32 厘米。',3,2,6,1,v=>{
    const {g,P}=tileGrid(2,2,(x,y,i,a,u,s)=>sq(x,y,s,i?sky:mint,i?blue:jade,1.8),9*v);
    return [g+polygon(P,'none',ink,2.4)+sq(...P[0],9*v,'none',orange,3),'小边长 '+v,'大边长 '+2*v,'大周长 '+8*v,'小周长 '+4*v,'大框的每一边都由两条小边组成，所以大框周长也等于小框的两倍。'];
  },'大框周长 32 厘米，小框周长为 32÷2＝16 厘米。',' 厘米','小边长');
  const missingPiece=(id,title,task,w,h,cut,depth,why,kind=0,u='平方厘米')=>movable(id,title,task+' 拖动分割线，改变被去掉一块的横向长度。',Math.min(w-2,cut+1),1,w-2,1,v=>{
    const {x,y,s,W,H,g}=tileGrid(w,h,(x,y,i,a,u,s)=>sq(x,y,s,mint,'#87bdb6',.8)),X=x+W-(kind===1?(w+v)/2:v)*s,Y=y+depth*s;
    return [g+polygon(boxPoints(x,y,W,H),'none',ink,1.6)+b(X,y,v*s,depth*s,'#fff6e9ee',0,ochre,1.3)+
      (kind===2?wire([[X,y],[X,Y],[x+W,Y]],jade,3)+wire([[X,y],[x+W,y],[x+W,Y]],orange,2.5,'4 3'):'')+handle([X,y+depth*s/2],kind===1?-s/2:-s),
      '原面积 '+w*h,'去掉 '+v+'×'+depth,'余 '+(w*h-v*depth),kind===2?'周长 '+2*(w+h):u,
      kind===2?'橙线是原右上角的路径，绿线是新的路径。横竖两段各自等长，周长不变。':'橙框内不计入剩余面积。'+w*h+'−'+v+'×'+depth+'＝'+(w*h-v*depth)+' '+u+'。'];
  },why,'','去掉的宽');
  missingPiece('math.compare-corner-cut-and-edge-notch','从角上剪掉一个正方形','原纸片 6 厘米乘 5 厘米，剪口深 2 厘米，宽调到 2 厘米。',6,5,2,2,'总面积 30 平方厘米，去掉 2×2＝4 平方厘米，剩 26 平方厘米。');
  missingPiece('math.trace-new-boundary-around-square-notch','从边中间剪下一个方块','原正方形边长 8 厘米，缺口深 3 厘米，把宽也调到 3 厘米。',8,8,3,3,'剪下的正方形面积为 9 平方厘米，剩下 64−9＝55 平方厘米。',1);
  missingPiece('math.cut-edge-replacement-exterior-length','角上剪走一块，外框长会变吗？','用 8×5 的方格纸片说明，一格边长 1 厘米。',8,5,2,2,'从角上去掉的两段外边，被等长的一横一竖替代。周长不变。',2);
  missingPiece('math.split-or-complete-a-composite-rectangular-region-to-account-for-all-its-area','缺角区域怎样补回去算？','区域原为 6 米乘 5 米，将右上缺口调成宽 2 米、深 3 米。',6,5,2,3,'6×5−2×3＝24 平方米。',0,'平方米');
  missingPiece('math.bnu-five-upper-floor-notch','画室缺了 3 米乘 2 米的一角','原来按 9 米长、6 米宽，在角上去掉深 2 米、宽 3 米的部分。',9,6,3,2,'铺地面积 9×6−3×2＝48 平方米。',0,'平方米');
  movable('math.largest-square-left-perimeter','最大方纸由哪条边决定？','长 12 厘米、宽 5 厘米。拖动分割线，直到左侧恰为最大的正方形。',3,1,5,1,v=>{
    const {g,x,y,s,W,H}=tileGrid(12,5);
    return [g+b(x,y,v*s,H,'#f4ba7f99',0,ochre,2)+b(x+v*s,y,W-v*s,H,'#9bcce689',0,blue,2)+handle([x+v*s,78],s),
      '左侧 '+v+' × 5',v===5?'最大正方形':'还要加宽','余长 '+(12-v),'余周长 '+(34-2*v),'横向截去 '+v+' 厘米，剩下的长方形长 '+(12-v)+' 厘米、宽 5 厘米。'];
  },'最大正方形边长为短边 5 厘米。剩下长方形的周长是 (7＋5)×2＝24 厘米。',' 厘米','截下的长度');
  const squareFold=(id,title,task,n,why,fold=false)=>inspect(id,title,task,fold?['展开','向里折','数轮廓']:['原方形','连中点','剪掉角'],v=>{
    const [A,B,C,D]=boxPoints(67,27,102,102),M=mix(A,B),N=mix(B,C),O=mix(A,C),P=[A,M,N,C,D];
    return [polygon(v===2?P:[A,B,C,D])+(v?seg(M,N,blue,3):'')+
      (v===1?polygon([B,M,N],warm,ochre)+(fold?arrow(mix(B,M,.35),mix(O,N,.2),jade):''):'')+
      (fold&&v===2?polygon([M,N,O],sky,blue)+P.map(p=>mark(p)).join(''):''),
      v===2?'剪折后的轮廓':'原正方形',v?'两段各 '+n/2:'边长 '+n,'角面积 '+n*n/8,v===2?'5 条边':'4 条边',
      '相邻两边的中点连线截下一个直角三角形，两条直角边都是原正方形边长的一半。'+(v===2?'上边和右边各缩短一半，增加一条斜边。':'')];
  },why);
  squareFold('math.pep5a-corner-cut','中点连线剪下多大的三角形？','正方形边长 8 厘米，沿右上角两边中点的连线剪开。',8,'两直角边均长 4 厘米，剪下三角形面积是 4×4÷2＝8 平方厘米。');
  squareFold('math.pep3b-fold-corner','正方形的一角折进去后有几条边？','示例边长 8 格，折痕连接相邻两边的中点。翻到内侧后只数外边。',8,'边界由原来的四条边或其剩下部分，加上一条折痕组成，共 5 条。',true);
  movable('math.enlarge-square-cover-with-equal-overhangs','四边垂下，边长只加一次吗？','桌面正方形边长 40 厘米。把桌布每边垂下的长度调到 5 厘米。',3,0,8,1,v=>{
    const u=40+2*v;
    return [sq(118-u,78-u,u*2,warm,ochre,1.8)+sq(78,38,80,sky,blue,1.7)+note(118,83,'40')+handle([118+u,78],2),
      '两端各 '+v,'增加 '+v*2,'布边长 '+u,'面积 '+u*u,'把布摊平，横向和竖向都要在桌面尺寸上加两次垂下的长度。'];
  },'布的边长为 40＋5＋5＝50 厘米，面积为 2500 平方厘米。',' 厘米','单侧下垂');
  const addedArea=(id,title,text,base,h,variableHeight,why)=>movable(id,title,text,variableHeight?6:2,1,variableHeight?11:8,1,v=>{
    const w=variableHeight?4:v,u=variableHeight?v:h,s=variableHeight?7:4.8,y=78-s*u/2,x=26;
    return [b(x,y,s*base,s*u,sky,1,blue,1.7)+b(x+s*base,y,s*w,s*u,warm,1,ochre,1.7)+note(x+s*base/2,83,base+' × '+u)+
      (variableHeight?pointer([x+s*base+s*w/2,y],s/2):handle([x+(base+w)*s,78],s)),
      '原长 '+base,'增 '+w+' × '+u,'增加 '+w*u,'总面积 '+(base+w)*u,'橙色是新加的整条。它的宽与原来相同，面积为 '+w+'×'+u+'＝'+w*u+'。'];
  },why,'',variableHeight?'原来的宽':'增加长度');
  addedArea('math.infer-an-unchanged-rectangle-side-from-the-area-of-an-added-or-removed-strip','新纸条带着哪一条旧边？','原长 18 厘米，向右加长 4 厘米。拖动上边，直到新增面积达到 32 平方厘米。',18,8,true,'新增面积为 4×原宽，原宽是 32÷4＝8 厘米。');
  addedArea('math.area-extension-label-match','34×12 中只算新增部分的是哪一项？','原场地长 30 米、宽 12 米。向右拖动边界，增加 4 米。',30,12,false,'34×12＝30×12＋4×12，新增面积只对应 4×12＝48 平方米。');
  movable('math.list-factor-pairs-for-equal-area-grid-rectangles','已知长和面积，能找出周长吗？','长 8 厘米，把方格图的面积调到 24 平方厘米，再检查四边。',5,1,7,1,v=>{
    const {g,P}=tileGrid(8,v,null,14,62,128-14*v);
    return [g+polygon(P,'none',blue,3)+pointer(mix(P[0],P[1]),14),'长 8','宽 '+v,'面积 '+8*v,'周长 '+2*(8+v),'宽为面积除以长，四条边的总长度为 (8＋'+v+')×2＝'+2*(8+v)+' 厘米。'];
  },'宽为 24÷8＝3 厘米，周长为 (8＋3)×2＝22 厘米。',' 厘米','宽');
  movable('math.square-path-corner-strips','花坛旁的小路减去四角还剩几条？','小路总面积 20 平方米，宽 1 米。依次去掉四个角的方格。',1,0,4,1,v=>{
    const {g}=tileGrid(6,6,(x,y,j,a,u,s)=>{
      const c=[0,5,35,30].indexOf(j),t=a===0||a===5||u===0||u===5;
      return sq(x,y,s,c>=0?(c<v?ice:warm):t?sky:mint,c>=0&&c<v?'#e0e7e5':t?blue:jade,.8);
    });
    return [g,'道路 20','角去掉 '+v,'余 '+(20-v),v===4?'均分成 4 条':'继续去角','橙色为四个角，绿色为花坛。四角全部去掉后，四段蓝色小路的面积完全相同。'];
  },'先减去四角，再均分，(20−4)÷4＝4 平方米。',' 个','去掉角');
  movable('math.pep5a-wall-tiles','窗户要从墙上扣掉多少砖？','墙宽 5 米、高 3 米。把示例窗户的面积调到 2 平方米，每平方米贴 25 块砖。',1,1,3,1,v=>{
    const {g}=tileGrid(5,3,(x,y,i,a,u,s)=>sq(x,y,s,warm,ochre,.9),32);
    return [g+b(118-v*16,62,v*32,32,sky,0,blue,2)+l(118,62,118,94,blue,1.6)+handle([118+v*16,78],16),
      '墙 15 平方米','窗 '+v+' 平方米','要贴 '+(15-v),'砖 '+25*(15-v)+' 块','扣掉窗户后，剩下 '+(15-v)+' 平方米。每平方米用 25 块砖，共 '+25*(15-v)+' 块。'];
  },'应铺 (5×3−2)×25＝325 块砖。',' 平方米','窗户面积');
  const cover=(id,title,q,why,many=false)=>movable(id,title,q+' 拖动右边一片，观察接缝、空白和重叠。',-1,-2,2,1,v=>{
    const y=many?38:29,h=many?40:98;
    return [r(many?2:1,i=>{
      const x=many?38:69,w=many?80:49;
      return b(x,y+i*h,w,h,pales[i],0,ink)+b(x+w+10*v,y+i*h,w,h,pales[2+i],0,ink)+
        (v<0?b(x+w+10*v,y+i*h,-10*v,h,'#e44b4577',0,coral):'')+b(x,y+i*h,2*w,h,'none',0,ink,2);
    })+handle([(many?150:138)+10*v,78],10),'沿原方向平移',v===0?'无重叠':'未贴齐',v<0?'红色重叠':v>0?'中间留空':'无空隙',v?'还需移动':'铺满给定框',
      v<0?'两片压在一起，框右边还有空隙。':v>0?'拼片间有缝隙，右边也伸出框外。':'每个位置恰好被覆盖一次，外沿与给定的边界重合。'];
  },why,'','水平偏移');
  cover('math.shape-tile-cover-no-overlap-gap','两张纸片刚好拼满方框','黑框是目标范围。','纸片既不重叠也不留缝，外沿与方框完全贴合。');
  cover('math.bnu-four-lower-tile-rule','什么样的拼花才能密铺？','用一组可重复的拼片测试接缝。','颜色和方向都可以不同。相邻拼片不能有空隙或重叠，连续重复后才能密铺。',true);
  const interlock=(id,title,q,why,shape)=>movable(id,title,q+' 平移右边的副本，直到两块首尾拼合。',3,0,4,1,v=>{
    const cut=shape?'a12 12 0 0 1 0 24':'l13 12 -13 12',back=shape?'a12 12 0 0 0 0 -24':'l13 -12 -13 -12',
      tile='M0 0 H72 V24 '+cut+' V72 H0 V48 '+back+' Z';
    return [at(25,42,p(tile,mint,jade,2))+at(97+9*v,42,p(tile,sky,blue,2))+handle([137+9*v,78],9),
      '同高、同大小','方向不变',shape?'半圆接缝':'三角接缝',v?'间隔 '+v:'完全嵌合','凸起和相邻凹口是同一条边界经过水平平移得到的。'+(v?'继续向左移到接缝处。':'接缝处没有空隙和重叠。')];
  },why,'','间隔');
  interlock('math.move-a-cutout-to-a-matching-edge-for-periodic-tiling','两块带半圆的纸片为什么刚好对上？','左侧挖走的半圆平移到右侧相同高度。','同一形状按正方形宽度水平平移，前一片的凸起正好填满下一片的缺口。',true);
  interlock('math.bnu-five-upper-cut-slide','三角缺口怎样变成可拼的纸样？','把小三角形原样移到右边同一高度。','保留大小和方向，水平移到右侧对应位置。翻转或缩放可能使两边无法贴合。',false);
  movable('math.measure-a-curved-grid-region-by-matching-cut-and-translated-boundaries','把凸出处送回缺口','蓝色纸片形状和左侧缺口相同。拖动它回到左边，拼成 7 厘米乘 4 厘米的长方形。',7,0,7,1,v=>{
    const {g}=tileGrid(7,4,(x,y,i,a,u,s)=>sq(x,y,s,!a&&u===1?paper:mint,jade,.8),21,34,36);
    return [g+sq(34+21*v,57,21,sky,blue,2)+handle([44.5+21*v,67.5],21),
      '固定 27 格','移动 1 格','纸片共 28 格',!v?'拼成长方形':v===7?'左缺右凸':'滑动中',
      v&&v!==7?'移动中纸片暂时重叠，不能把当前覆盖格数当成原面积。':'剪拼中没有丢弃纸片。拼合后各块互不重叠，原面积与长方形面积相等。'];
  },'平移前后纸片总面积不变，面积为 7×4＝28 平方厘米。',' 格','离缺口');
  inspect('math.bnu-two-lower-split-outline','剪两次就一定得到四块吗？','先分成两块，第二次只把右边的纸片分开。',['完整','第一刀','第二刀'],v=>[
    b(37,32,75,92,mint,0,jade,1.5)+b(v?120:112,32,75,92,v?sky:mint,0,v?blue:jade,1.5)+(v? '':l(112,33,112,123,mint,2))+
      (v===2?b(120,78,75,46,warm,0,ochre,1.5):''),'原来 1 片','已剪 '+v+' 次','现在 '+(v+1)+' 片','每刀增加 1 片','第二刀只穿过已分出的一片，所以这次只多出一片。'
  ],'1 片变成 2 片，其中 1 片再分成两片，共 3 片。');


  // Standard seven-piece dissection of a 4-by-4 square. Coordinates are
  // integer grid points; the two smallest triangles each have area one.
  const tangram=sel=>{
    const pts=[[0,0],[4,0],[4,4],[0,4],[2,2],[4,2],[2,4],[3,1],[3,3],[1,3]].map(([x,y])=>[68+25*x,28+25*y]);
    return ['014','034','256','4758','175','498','3986'].map((indices,i)=>
      polygon([...indices].map(k=>pts[k]),sel===i?gold:sel===-1?pales[i%4]:ice,sel===i?ochre:ink,1.4)).join('');
  };
  inspect('math.bnu-three-upper-joined-outline','七块拼片的外框是什么图形？','看整体轮廓，逐项检查边长和四角。',['拼回','看边','看角'],v=>{
    const P=boxPoints(68,28,100,100);
    return [tangram(-1)+(v===1?r(4,i=>tick(P[i],P[(i+1)%4])):v===2?r(4,i=>squareMark(...corner(P,i),11)):''),
      '七块拼片','外边 4 条','四边相等','四角都是直角','内部的拼缝不计入外轮廓。四个角是直角，四条边同样长。'];
  },'同时满足四个直角和四条等边，拼成正方形。');
  inspect('math.tangram-area-not-pieces','帆面积占整只船的几分之几？','同一套七巧板移回正方形，纸片面积不变。比较一块小三角形与作帆的大三角形。',['一小块','帆','全部'],v=>[
    tangram([4,0,-1][v]),'全图 16 份','小三角形 1 份','帆 4 份','4/16＝1/4','七块大小不同，不能按块数直接均分。按最小三角形的面积数，帆占四份。'
  ],'4÷16＝1/4。七巧板拼回原框的过程中，各块都没有放大或缩小。');
  inspect('math.separate-interior-and-boundary-lattice-points-to-check-area','格点图形，边上的点怎么数？','在单位方格中，用简单平行四边形展示与题中相同的内部和边界格点数。',['内部点','边界点','算面积'],v=>{
    const {g,x,y,s}=tileGrid(4,2,null,42),P=[[0,0],[3,0],[4,2],[1,2]].map(([i,j])=>[x+i*s,y+j*s]);
    return [g+polygon(P)+(v!==1?r(3,i=>bead(x+(i+1)*s,78,4.8,sky)):'')+(v?r(8,i=>bead(x+(i%4+(i>3?1:0))*s,y+(i>3?84:0),4.8,gold)):''),
      '内部 3 点','边界 8 点','3＋8÷2−1','6 平方单位','每个顶点只算一次。对于没有孔洞的简单格点多边形，可用内部点数加边界点数的一半再减一求面积。'];
  },'由皮克定理，3＋8÷2−1＝6。示意图也能按底 3、高 2 验算。');
  movable('math.turn-and-fraction-invariant','转过直角，绿色部分会改变吗？','把图案整体转动到 90°，观察六个绿块。',0,0,90,5,v=>{
    const {g}=tileGrid(4,4,(x,y,j,a,u,s)=>sq(x,y,s,[0,4,5,6,9,14].includes(j)?jade:ice,ink,1),20,0,0);
    return [at(118,78,at(-40,-40,g),1,v),'整图 16 块','绿色 6 块','占 6/16','约分得 3/8','所有小块一起转动，绿色块数和总块数保持不变。'];
  },'绿色仍占 6/16＝3/8。','°','转动');
  inspect('math.pair-partial-grid-cells-for-exact-area','小船的半格能合并成几个整格？','六个整格排成船身，四个半格分别位于两端和帆的位置。把半格两两合并。',['小船','分出半格','合并'],v=>{
    const s=27,{x,y,g}=tileGrid(6,3,null,s),pair=(X,Y,flip=false)=>at(x+s*X,y+s*Y,polygon([[0,0],[s,0],[s,s]],warm,ochre),1,flip?180:0);
    const pts=[[1,0,0],[2,1,1],[4,0,0],[5,1,1]];
    const half=v===0?pair(0,1)+polygon([[x+5*s,y+s],[x+6*s,y+s],[x+5*s,y+2*s]],warm,ochre)+pair(3,1,true)+polygon([[x+3*s,y],[x+4*s,y+s],[x+3*s,y+s]],warm,ochre):
      v===1?r(4,i=>pair(1+i,0)):pts.map(a=>pair(...a)).join('');
    return [g+r(6,i=>sq(x+(i<4?i+1:i-2)*s,y+(i<4?1:2)*s,s,sky,blue,1))+half,'整格 6','半格 4','合成 2 格','一共 8 格','两个半格拼成一个整格。蓝色整格共 6 个，加上橙色半格折合的 2 个整格。'];
  },'6＋4÷2＝8 个整格。');
  const partTiles=(id,title,q,whole,part,cols,unit,why,estimate=false)=>movable(id,title,q+' 将不满格单独排在末尾，假设它们每格平均占相同比例。',40,10,90,10,v=>{
    const n=whole+part,u=fmt(whole+part*v/100),{g}=tileGrid(cols,Math.ceil(n/cols),(x,y,i,a,z,s)=>i>=n?'':i<whole?sq(x,y,s,mint,jade,.8):sq(x,y,s,ice,ink,.8)+b(x,y+s*(1-v/100),s,s*v/100,warm,0,ochre,.8));
    return [g,'整格 '+whole,'不满 '+part+' 格','平均 '+v+'%','折合 '+u+' 格',
      '若不满格平均按 '+v+'% 计，合计为 '+u+unit+'。'+(estimate?'按照题目约定，用半格估计时设为 50%。':'总面积严格大于 '+whole+unit+'，小于 '+n+unit+'。')];
  },why,'%','平均占比');
  partTiles('math.irregular-area-bounds','不满的四格能确定准确面积吗？','花坛有 9 格已满、4 格未满。每格表示 1 平方米。',9,4,5,' 平方米','面积在 9 和 13 平方米之间，不含端点。若每个不满格都占一半，11 平方米就有可能。');
  partTiles('math.bnu-five-upper-footprint-change','足印的边缘怎样估算？','每格 1 平方厘米。足印有 34 个整格、16 个不满格。',34,16,10,' 平方厘米','按每个不满格为半格估计，面积约为 34＋16×0.5＝42 平方厘米。',true);
  partTiles('math.partial-grid-area-bounds','覆盖 20 个整格，另 8 格不满','每格为 1 平方厘米，调整八个不满格的平均覆盖程度。',20,8,7,' 平方厘米','面积在 20 与 28 平方厘米之间。24 平方厘米是可能的估计值。');
  inspect('math.panel-unequal-tiles','用大小不同的纸怎样比较两张桌面？','甲用 6 张大纸，乙用 11 张小纸。一张大纸等于两张小纸。',['原纸张','统一单位'],v=>{
    const row=(x,n,s,c)=>r(n,i=>b(x+i*s,0,s,30,c,0,ink,1.3));
    return [at(0,35,row(28,v?12:6,v?15:30,mint))+at(0,92,row(28,11,15,sky))+note(118,27,'甲')+note(118,85,'乙'),
      v?'都用小纸':'纸张大小不同','甲 '+(v?'12 张小纸':'6 张大纸'),'乙 11 张小纸',v?'甲多 1 张':'先统一单位','将甲的 6 张大纸换成 12 张小纸，便可在同一单位下直接比较。'];
  },'甲桌面相当于 12 张小纸，乙只有 11 张小纸，所以甲大。');
  inspect('math.verify-equal-area-before-naming-one-of-several-pieces','分成三块就都是三分之一吗？','每格大小相等，比较 2、3、4 格的分法与平均分。',['分三块','平均分'],v=>{
    const a=v?[3,3,3]:[2,3,4],s=20;
    return [r(9,i=>{const n=i<a[0]?0:i<a[0]+a[1]?1:2;return sq(28+i*s,67,s,pales[n],palette[n],1)})+r(3,i=>note(28+s*(sum(a.slice(0,i))+a[i]/2),55,a[i]+'格')),
      '总共 9 格','每份应为 3 格',a.join('、'),v?'都是 1/3':'只有一份为 1/3','要使每一块都占整张的三分之一，必须三份面积相等。'];
  },'三块分别占 2/9、3/9、4/9，只有 3 格那块恰为 1/3。');
  const overlap=(id,title,q,left,right,h,target,why,unit='平方厘米')=>movable(id,title,q+' 拖动右侧区域，橙色表示重叠。',target===1?0:target-1,0,Math.min(4,right),1,v=>{
    const s=175/(left+right),z=Math.min(h*s,88),y=78-z/2,x=30+(left-v)*s;
    return [b(30,y,left*s,z,mint,0,jade,1.6)+b(x,y,right*s,z,sky,0,blue,1.6)+(v?b(x,y,v*s,z,warm,0,ochre,1.3):'')+handle([x+right*s/2,78],-s),
      '甲 '+left*h,'乙 '+right*h,'重叠 '+fmt(v*h),'覆盖 '+fmt((left+right-v)*h),
      '把面积等效排成等高的两条。两部分直接相加会将重叠处算两遍，实际覆盖为 '+left*h+'＋'+right*h+'−'+fmt(v*h)+'＝'+fmt((left+right-v)*h)+' '+unit+'。'];
  },why,'','重叠列数');
  overlap('math.bnu-five-upper-pieces-area','鱼尾压在鱼身上的面积怎么算？','将同一批剪纸的 42 平方厘米按面积示意分为身、尾两条。调到重叠 2 平方厘米。',16,5,2,1,'纸片总面积不变，实际覆盖 42−2＝40 平方厘米。');
  overlap('math.overlap-as-ratio-unit','同一块重叠区域怎样当作一份？','把两张纸排成等高的条。甲有 4 份，乙有 3 份，调整到重叠 1 份。',4,3,1,1,'甲 4 份加乙 3 份，再减 1 份重叠，共 6 份。','份');
  movable('math.bnu-five-upper-overlap-once','48 和 40 为什么不能直接相加？','甲纸为 8×6，乙纸取 8×5，单位厘米。调节横向位置，使橙色重叠为 9 平方厘米。',2,0,6,1,v=>{
    const x=114-11*v;
    return [b(26,34,88,66,mint,0,jade,1.5)+b(x,67,88,55,sky,0,blue,1.5)+(v?b(x,67,11*v,33,warm,0,ochre,1.2):'')+handle([x+44,115],-11),
      '两纸共 88','重叠 '+3*v,'覆盖 '+(88-3*v),'平方厘米','重叠高为 3 厘米，宽 '+v+' 厘米。把两张纸的面积相加时，这一块多算了一次。'];
  },'两张纸合计覆盖 48＋40−9＝79 平方厘米。',' 厘米','重叠宽');
  movable('math.board-space-shortfall','版面不重叠，两栏合占多少？','把整版分成 12 格，绿色占 1/3，调整蓝色到 1/4。',2,1,8,1,v=>{
    const {g}=tileGrid(12,1,(x,y,i,a,u,s)=>b(x,44,s,68,i<4?mint:i<4+v?sky:ice,0,ink,1.1),15,28,44);
    return [g+handle([88+15*v,78],15),'整版 12 格','绿 4/12','蓝 '+v+'/12','合 '+fraction(v+4,12),'分母相同后只要把分子相加，就能求出两栏占整个版面的比例。'];
  },'第一栏 4/12，第二栏 3/12，合计 7/12。',' 格','第二栏');
  const areaShare=(id,title,task,total,extra,n,unit,why)=>movable(id,title,task+' 逐份标亮，观察每份和总面积的关系。',Math.ceil(n/2),1,n,1,v=>{
    const each=(total-extra)/n,s=180/total,x=28+extra*s;
    return [(extra?b(28,47,extra*s,62,warm,0,ochre,1):'')+r(n,i=>tap(0,i+1,b(x+i*each*s,47,each*s,62,i<v?mint:ice,0,jade,1)))+handle([x+v*each*s,78],s*each),
      '总面积 '+total,'可分 '+fmt(total-extra),'每份 '+fmt(each),'已取 '+fmt(each*v),'从总面积中'+(extra?'扣除 '+extra+' '+unit+'，':'')+'平均分成 '+n+' 份，每份 '+fmt(each)+' '+unit+'。图中按面积等效排成条。'];
  },why,' 份','已取');
  areaShare('math.pep3b-equal-panels','一块纸到底占多少？','12 分米乘 6 分米的纸板共 72 平方分米，平均分成 8 块。',72,0,8,'平方分米','每块 12×6÷8＝9 平方分米。');
  areaShare('math.pep6a-split-farm','把五分之三公顷分给三组','3/5 公顷为 0.6 公顷，平均分给 3 组。',.6,0,3,'公顷','3/5÷3＝1/5，每组得 0.2 公顷。');
  areaShare('math.bnu-six-upper-ratio-meaning','48∶16 的单位怎样读？','阅览室 48 平方米，按 16 人平均分配。',48,0,16,'平方米','比值为 3，表示平均每人可用 3 平方米。');
  areaShare('math.shop-crowding-usable-area','先扣除设备面积，再平均分','活动室 72 平方米，橙色设备区域占 12 平方米，余下供 20 人使用。',72,12,20,'平方米','(72−12)÷20＝3 平方米，每人平均可用 3 平方米。');
  movable('math.bnu-four-lower-grid-field','苗床的百格里种了多少？','1 平方米分成 100 格，每行种 8 格，调到 6 行。',4,1,10,1,v=>{
    const {g}=tileGrid(10,10,(x,y,i,a,u,s)=>sq(x,y,s,a<8&&u<v?mint:ice,ink,.7)+(a<8&&u<v?d(x+s/2,y+s/2,2.3,jade):''));
    return [g,'每格 0.01','已种 '+v+' 行','共 '+8*v+' 格','面积 '+fmt(.08*v),'一格为 0.01 平方米，已种植 '+8*v+' 格，合计 '+fmt(.08*v)+' 平方米。'];
  },'6×8＝48 格，占 48/100＝0.48 平方米。',' 行','种植');
  const hundred=(id,title,q,start,target,why)=>movable(id,title,q+' 在右边逐格上色，比较左右涂色区域。',start,0,100,1,v=>{
    const side=(x,n,ref)=>grid(x,34,8.8,10,10,(x,y,i)=>sq(x,y,8.8,i<n?ref?mint:sky:ice,ref&&target===30?'transparent':'#93b2b4',.7))+
      sq(x,34,88,'none',ink,1.5)+(ref&&target===30?r(9,i=>l(x,42.8+8.8*i,x+88,42.8+8.8*i,jade,1)): '');
    return [side(22,target,true)+side(125,v,false),'左右一样大','左 '+target+'/100','右 '+v+'/100',v===target?'面积一样':'还差 '+Math.abs(target-v)+' 格','左侧占 '+fmt(target/100)+'，右侧占 '+fmt(v/100)+'。右边每个小格都是整张的百分之一。'];
  },why,' 格','右侧涂色');
  hundred('math.decimal-shaded-whole','十分格换成百分格','甲平均分成 10 大格，涂了 3 格。乙分成 100 小格。',20,30,'一大格相当于十小格，3/10＝30/100，乙要涂 30 格。');
  hundred('math.pep4b-area','0.68 平方米相当于几个平方分米？','每个大正方形表示 1 平方米，小方格表示 1 平方分米。左侧占 0.68 平方米。',60,68,'0.68×100＝68 平方分米。');
  movable('math.pep6a-fraction-area','用重叠区域看分数乘法','一米见方的纸上横分 4 份、竖分 5 份。已选 3 列，把高度调到 2/5 米。',3,1,5,1,v=>{
    const g=r(20,i=>b(68+i%4*25,28+Math.floor(i/4)*20,25,20,i%4<3?(i<4*v?grass:sky):(i<4*v?warm:ice),0,ink,1));
    return [g+handle([155,28+20*v],20,0,true),'长 3/4 米','宽 '+v+'/5 米','绿色 '+3*v+'/20','面积 '+fmt(.15*v),'单位正方形平均分成 20 份。绿色交叠部分共 '+3*v+' 份，面积为 '+fmt(.15*v)+' 平方米。'];
  },'3/4×2/5＝6/20＝0.3 平方米。',' 份','选中行数');
  movable('math.bnu-six-lower-roller-swath','滚筒每转一周印多少？','周长 1.5 分米，幅宽 2 分米。让滚筒连续滚到 7 周，不留缝、不重叠。',3,1,7,1,v=>{
    const x=33+22.5*v;
    return [r(v,i=>b(33+i*22.5,63,22.5,30,i%2?mint:sky,0,jade,1)+d(44+i*22.5,78,6,teal))+b(x-6,61,12,34,ink,4)+l(x,51,x,104,blue,3)+handle([x,78],22.5),
      '每周 1.5 × 2','每周 3','已印 '+v+' 周','面积 '+3*v,'每周印出面积相同的长方形。总宽保持 2 分米，长度累加到 '+1.5*v+' 分米。'];
  },'每周印 1.5×2＝3 平方分米，7 周印 21 平方分米。',' 周','滚动');


  const scaleBox=(id,title,task,w,h,why)=>movable(id,title,task+' 左下顶点不动，拖动右边界。橙框为原图。',1,1,3,1,v=>{
    const s=Math.min(164/(w*3),101/(h*3)),x=40,y=129;
    return [tileGrid(w*v,h*v,(x,y,j,a,u,s)=>sq(x,y,s,(Math.floor(a/w)+Math.floor(u/h))%2?mint:sky,'#7da9b6',.6),s,x,y-h*v*s).g+
      b(x,y-h*s,w*s,h*s,'none',0,ochre,2.5)+handle([x+w*v*s,y-h*v*s/2],w*s),
      '长度 ×'+v,'横 '+w*v+' · 竖 '+h*v,'面积 '+w*h*v*v,'面积 ×'+v*v,'每条边的长度同时变为原来的 '+v+' 倍，面积相当于 '+v+' 行、每行 '+v+' 个原图。'];
  },why,' 倍','长度倍数');
  scaleBox('math.grid-scale-shape-sides-and-area-factor','小画放大时，横竖都要变吗？','宽 3 格、高 5 格的画，按长度放大到 2 倍。',3,5,'横向 3×2＝6 格，竖向 5×2＝10 格。');
  scaleBox('math.bnu-six-lower-scale-area','九格展柜放大后能铺几格？','原图由 3 行 3 列组成，两个方向都放大为原来的 2 倍。',3,3,'新图 6 行，每行 6 格，共 36 格。');
  scaleBox('math.pep6b-scale-edges','图纸按 3∶1 放大','长 9 厘米，宽 4 厘米的长方形，图中每格边长 1 厘米。调整长度倍数到 3。',9,4,'宽为原来的 3 倍，即 4×3＝12 厘米。');
  scaleBox('math.pep6b-scale-area','正方形放大，面积只变两倍吗？','示例原正方形边长 2 格，调到长度变成原来的 2 倍。',2,2,'面积为原来的 2×2＝4 倍。');
  movable('math.pep6a-scale-circle','圆的半径放大，面积怎样变？','内圈是原圆，示例半径为 1。拖动外圈，到半径为原来的 3 倍。',2,1,4,1,v=>[
    disk(v*14)+d(118,78,14,warm,ochre,1.8)+seg(centre,[118+v*14,78],jade,3)+mark(centre)+handle([118+v*14,78],14),
    '半径 ×'+v,'原面积 π','新面积 '+v*v+'π','面积 ×'+v*v,'计算面积要用半径的平方。新圆的半径为原来的 '+v+' 倍，面积变为原来的 '+v*v+' 倍。'
  ],'面积比为 3²∶1²＝9∶1。',' 倍','半径倍数');
  movable('math.bnu-six-lower-reduce-pair','草图按 1∶3 缩小','原边长 24 格，将它平分成 3 段，查看一段的长度。',3,1,3,1,v=>[
    r(24,i=>b(22+8*i,45,8,24,ice,0,ink,.9))+r(3,i=>b(22+64*i,45,64,24,'none',0,ochre,2.3))+
    r(v*8,i=>b(22+8*i,87,8,24,mint,0,jade,1))+handle([22+64*v,99],64),
    '原长 24','共 3 段','取 '+v+' 段','现长 '+8*v,'每一段是原图的三分之一，有 8 个小格。'
  ],'1∶3 表示缩小后取 1 段，长为 24÷3＝8 格。',' 段','保留');
  movable('math.enlarge-interior-point','放大后，星号到哪一格？','小图星号距左边 3 格、下边 2 格。图形以左下角为中心放大 2 倍。',1,1,3,1,v=>{
    const {g}=tileGrid(10,7,null,15,43,27),x=43+45*v,y=132-30*v;
    return [g+wire([[43,132],[x,132],[x,y]],blue,2.5)+mark([43,132])+d(88,102,5,'none',ochre,1.8)+polygon(Array.from({length:10},(_,i)=>polar([x,y],i%2?4:10,i*36-90)),gold,ochre,1.2),
      '长度 ×'+v,'右 '+3*v+' 格','上 '+2*v+' 格','方向不变','橙圈为原位置，星号是放大后的位置。横向和竖向的偏移都乘 '+v+'。'];
  },'应从左下角向右 6 格、向上 4 格。',' 倍','放大倍数');
  movable('math.preserve-remaining-area-when-moving-a-fully-contained-circular-hole','把同一个圆孔移到右边','纸片半径 6 厘米，圆孔半径 3 厘米。拖动右图圆孔，始终让整个孔留在纸内。',1,0,2.5,.5,v=>{
    const x=169+7.5*v;
    return [r(2,i=>disk(45,[68+101*i,78],mint)+d(i?x:68,78,22.5,paper,blue,1.8))+handle([x,78],7.5),
      '纸片 36π','挖孔 9π','各余 27π','面积相同','圆孔的位置不同，挖掉的面积都是 9π 平方厘米。剩余面积只与两个半径有关。'];
  },'只要挖出完整的圆孔，两张纸都剩 π×(6²−3²)＝27π 平方厘米。',' 厘米','偏心距');
  const sweepDisk=(id,title,text,radius,area,why)=>movable(id,title,text+' 调节指针转过的角度，圆周率取 3.14。',45,0,360,15,v=>{
    const z=fmt(3.14*(area?radius*radius:2*radius)*v/360,4),P=orb(v-90,52);
    return [disk(52)+(v===360?disk(52,centre,area?mint:ice):v?arcPath(centre,52,-90,v-90,area?grass:blue,4,area):'')+seg(centre,orb(-90,52),ink,1.5,'4 3')+
      arrow(centre,P,ochre)+bead(118,78,4)+bead(...P,4,orange),
      '转 '+v+'°','半径 '+radius,area?'面积 '+number(z,3):'弧长 '+number(z,3),area?'约 '+fmt(z/50,1)+' 块':'占周长 '+fraction(v,360),
      (area?'整圈圆面为 314 平方米。已扫圆面相当于面积为 50 平方米的展板约 '+fmt(z/50,1)+' 块。':'针尖走过的弧长占整圈的 '+fraction(v,360)+'，长度为 '+number(z,3)+' 厘米。')];
  },why,'°','转角');
  sweepDisk('math.express-a-swept-disk-area-in-units-of-a-reference-field-without-inferring-packing','叶轮转过一周，扫过多少面积？','叶尖与转轴相距 10 米，调到完整一周。每块展板面积 50 平方米。',10,true,'整个圆面面积 314 平方米，314÷50＝6.28，保留一位小数得 6.3 块。');
  sweepDisk('math.swinging-arm-trace','指针旋转，针尖走的是哪一段？','指针长 4 厘米，调到 90°，查看外圈蓝色弧线。',4,false,'针尖走了四分之一圈，2×3.14×4÷4＝6.28 厘米。');
  movable('math.rejoined-boundary','把扇形交错拼合，多出哪两条边？','圆半径 5 厘米，增加等分数，观察上下两排蓝弧和两端的橙线。',8,4,20,2,n=>{
    const a=180/n,s=48,dX=s*sin(a),y=s*cos(a),x=118-dX*(n+1)/2,Y=78+y/2;
    return [r(n,i=>{
      const O=[x+(i+1)*dX,Y-(i%2)*y],u=i%2?90:-90;
      return arcPath(O,s,u-a,u+a,i%2?mint:sky,0,true)+seg(O,polar(O,s,u-a),ink,.8)+seg(O,polar(O,s,u+a),ink,.8)+arcPath(O,s,u-a,u+a,blue,2.5);
    })+seg([x,Y-y],[x+dX,Y],orange,3)+seg([x+n*dX,Y-y],[x+(n+1)*dX,Y],orange,3),
      n+' 等份','原周长 10π','新增 2 条半径','多 10 厘米','所有扇片的外弧相加还是原来的圆周长，两端外露的两条半径各长 5 厘米。'];
  },'新周长比原来多出两个半径，5×2＝10 厘米。',' 片','等分数');
  const countByUnit=(id,title,task,cols,rows,oldUnit,nextUnit,why)=>inspect(id,title,task,['原来单位','细分方格','合并计数'],v=>{
    const {P,x,y,W,H,g,s}=tileGrid(cols,rows,(x,y,i,a,u,s)=>sq(x,y,s,(a+u)%2?mint:sky,ink,1),Math.min(158/cols,92/rows));
    return [g+(v===1?r(cols*rows,i=>{const X=x+i%cols*s,Y=y+Math.floor(i/cols)*s;return r(9,k=>l(X+(k+1)*s/10,Y,X+(k+1)*s/10,Y+s,jade,.45)+l(X,Y+(k+1)*s/10,X+s,Y+(k+1)*s/10,jade,.45))}):'')+
      (v===2?r(cols*rows,i=>txt(x+(i%cols+.5)*s,y+(Math.floor(i/cols)+.5)*s+4,'100',s-2,ink,12)):''),
      '每边 ×10','每块 100 格',cols*rows+' '+oldUnit,cols*rows*100+' '+nextUnit,'每个大方格的两条邻边都等分成十份，所以一块中包含 10×10 个小方格。'];
  },why);
  countByUnit('math.convert-area-units','四个大方格共几个小方格？','每个大方格边长 1 分米。沿两个方向按厘米划分。',2,2,'平方分米','平方厘米','1 平方分米＝100 平方厘米，4 平方分米＝400 平方厘米。');
  const byFour=(id,title,q,w,h,invert,why)=>inspect(id,title,q,['大格','分小格','数量比'],v=>{
    const {g,x,y,s}=tileGrid(2*w,2*h,(x,y,i,a,u,s)=>sq(x,y,s,(Math.floor(a/2)+Math.floor(u/2))%2?mint:sky,v?jade:'transparent',.7));
    return [g+r(w*h,i=>sq(x+i%w*s*2,y+Math.floor(i/w)*2*s,2*s,'none',ink,1.4)+(v===2?d(x+(i%w*2+1)*s,y+(Math.floor(i/w)*2+1)*s,2.5,ochre):'')),
      '大格 '+w*h,'小格 '+4*w*h,'每大格有 4 小格','面积比 4∶1',
      invert?'将四个相邻的小方片合成一个大片，所需片数变为四分之一。':'每平方米恰好铺 4 个面积为 0.25 平方米的方砖。横向与竖向的块数分别加倍。'];
  },why);
  byFour('math.pep6b-tile-count','每块砖四分之一平方米，一共铺多少？','地面长 8 米，宽 6 米。每个大方格表示 1 平方米。',8,6,false,'8×6＝48 平方米，48÷0.25＝192 块。');
  byFour('math.compare-counts-with-different-unit-tiles','换大方片后，片数如何变化？','原有 36 个小方片，一块大方片刚好盖住 4 小片。',3,3,true,'需要 36÷4＝9 块大方片。');
  const areaUnits=(id,title,task,a,q,why)=>inspect(id,title,task,['平方厘米','平方分米','平方米'],v=>{
    const {x,y,w:W,h:H}=contract(a,q),u=['厘米','分米','米'][v];
    return [b(x,y,W,H,tint,0,jade,2)+txt(117,y-9,a+u,141)+txt(118,83,a*q+' 平方'+u,147)+txt(117,y+H+18,'另一边 '+q+u,151),
      '示例长宽',a+' '+u,q+' '+u,'面积数值 '+a*q,'若用平方'+u+'作为单位，可对应边长 '+a+u+' 与 '+q+u+' 的示例长方形。图中只示意形状，比较实际尺寸。'];
  },why);
  areaUnits('math.pep3b-choose-unit','学校操场占地 5400，配哪个单位？','将边长的单位一同切换，比较示例场地的实际大小。',90,60,'操场面积以平方米为合适单位，示例 90 米乘 60 米，占地 5400 平方米。');
  areaUnits('math.area-unit-scale-choose-square-measure','课桌桌面约 24 个什么单位？','用一张长宽为 6、4 的桌面示意，选择最符合桌面尺寸的单位。',6,4,'6 分米约为 60 厘米，4 分米约为 40 厘米。面积大约 24 平方分米。');
  movable('math.distinguish-linear-and-square-unit-steps','一分米里能排几段一厘米？','标尺从 0 到 1 分米，向右拖动，用小段铺满。',6,1,10,1,v=>[
    r(10,i=>b(28+18*i,58,18,33,i<v?mint:ice,0,jade,1)+txt(37+18*i,79,i+1,16,ink,11))+handle([28+18*v,91],18)+note(118,43,'1 分米')+note(118,124,'每段 1 厘米'),
    '已量 '+v+' 厘米','还差 '+(10-v)+' 段','一共有 10 段','1 分米＝10 厘米','长度沿同一个方向量取，十段各长一厘米的小段正好合成一分米。'
  ],'1 分米＝10 厘米。',' 段','已铺');
  movable('math.campus-zones-hectare','把两个区域放在同一面积单位下','每格 1000 平方米，教学区占两公顷，再添加 6000 平方米运动区，两个区域不重叠。',3,0,10,1,v=>{
    const {g}=tileGrid(10,3,(x,y,i,a,u,s)=>sq(x,y,s,i<20?mint:i<20+v?sky:ice,jade,.9));
    return [g,'教学区 20000','运动区 '+1000*v,'合 '+(20+v)*1000,'平方米','两公顷等于 20000 平方米。运动区增加多少，合计就增加多少。'];
  },'2×10000＋6000＝26000 平方米。',' 格','运动区');
  movable('math.bnu-five-upper-leaf-report','先把平方米换成平方厘米','每格表示 200 平方厘米，点选行末或拖动进度，铺满 2 平方米。每片叶子平均盖 40 平方厘米。',6,1,10,1,v=>{
    const {g}=tileGrid(10,10,(x,y,i,a,u,s)=>tap(0,u+1,sq(x,y,s,u<v?mint:ice,jade,.6)+(u<v?at(x+4.7,y+4.7,p('M-3 2Q-3-3 3-3Q3 2-3 2Z',jade)):'')));
    return [g,'每格约 5 片','共 '+v*10+' 格','面积 '+v*2000,'约 '+v*50+' 片','一格 200 平方厘米，相当于约 5 片叶子。每个叶形记号代表这 5 片，估算忽略空隙和重叠。'];
  },'2 平方米为 20000 平方厘米，20000÷40＝500，约需 500 片。',' 行','覆盖');


  // Keep the base and its supporting line distinct. The perpendicular
  // projection can be outside the segment.
  const trapezoid=(top,bottom,h,off=(bottom-top)/2)=>{
    const {P,s}=fit([[0,0],[bottom,0],[off+top,h],[off,h]],149,83),[A,B,C,D]=P,F=[D[0],A[1]];
    const fill=polygon(P)+seg(A,B,blue,3)+seg(C,D,blue,3),height=seg([23,A[1]],[214,A[1]],ink,1.1,'4 3')+
      seg(D,F,orange,2.4,'4 2')+squareMark(D,F,[220,A[1]],7)+mark(F,orange);
    return {P,s,A,B,C,D,F,fill,height};
  };
  const areaAlong=(id,title,q,w,h,triangular,why,measure='平方厘米',mult=1,label='')=>movable(id,title,q+' 水平拖动上方的点，对照底和垂直高度。',2,-3,4,1,v=>{
    const s=Math.min(143/w,80/h),width=s*w,H=s*h,x=118-width/2,y=78+H/2,
      A=[x,y],B=[x+width,y],D=[triangular?118+15*v:x+7*v,y-H],C=addV(D,[width,0]),F=[D[0],y],u=fmt(w*h/(triangular?2:1)),z=u/mult;
    return [polygon(triangular?[A,B,D]:[A,B,C,D])+seg([21,y],[215,y],ink,1,'4 3')+seg(A,B,blue,3)+seg(D,F,orange,2.5,'4 2')+squareMark(D,F,[220,y],7)+
      note(118,y+18,'底 '+w)+handle(D,triangular?15:7),
      '高 '+h,triangular?'底 × 高 ÷ 2':'底 × 高',number(u),label||measure,'改变倾斜程度时，面积仍为 '+number(u)+' '+measure+'。'+(mult===1?'橙色虚线垂直于底边所在直线。':'相当于 '+number(z)+' 公顷。')];
  },why,'','横向位置');
  areaAlong('math.triangle-area-origin','三角形顶点平移，面积会变吗？','底 12 厘米、高 7 厘米。',12,7,true,'三角形面积为 12×7÷2＝42 平方厘米。');
  areaAlong('math.parallelogram-area-cut-move-base-height','底和高对应，哪条线用来相乘？','平行四边形底 8 厘米、高 5 厘米。',8,5,false,'底 8 厘米与垂直高度 5 厘米相乘，得 40 平方厘米。');
  areaAlong('math.pep5a-matching-altitude','小数作底的平行四边形','平行四边形底 2.4 米、高 5 米。',2.4,5,false,'面积 2.4×5＝12 平方米。','平方米');
  areaAlong('math.pep5a-approximate-plot','估算土地面积，先算还是先取整？','田地近似为平行四边形，底 12.4 米、高 6 米。',12.4,6,false,'12.4×6＝74.4 平方米，保留整数约 74 平方米。','平方米',1,'约 74 平方米');
  areaAlong('math.pep5a-hectare-field','平方米怎样换成公顷？','田地按平行四边形计算，底 250 米、高 120 米。',250,120,false,'250×120＝30000 平方米。每公顷为 10000 平方米，合 3 公顷。','平方米',10000,'3 公顷');
  areaAlong('math.pep5a-yield-per-area','每公顷的产量，分母用哪个数？','平行四边形麦田底 200 米、高 150 米，总收获 18 吨。',200,150,false,'田地面积 30000 平方米为 3 公顷，每公顷 18÷3＝6 吨。','平方米',10000,'6 吨/公顷');
  movable('math.pair-a-selected-parallelogram-or-trapezoid-base-with-the-corresponding-perpendicular-height','垂足落到延长线上，还算高吗？','两底长 5 格和 8 格，间距 4 格。水平拖动上底左端，让垂足落到下底延长线上。',2,-4,3,1,v=>{
    const {fill,height,D}=trapezoid(5,8,4,v);
    return [fill+height+handle(D,14),'上底 5 · 下底 8','高 4 格',v<0?'落在延长线':v?'落在底边内':'落在左端点','面积 26 格','高是两条平行底边所在直线之间的垂直距离，垂足位置不会改变这个距离。'];
  },'垂足可在下底的延长线上。只要与底边所在直线垂直，高仍为 4 格。',' 格','上底偏移');
  movable('math.pep4b-height','以 AC 为底，高从哪里画？','拖动 B，观察垂线与 AC 所在直线的交点 H。',4,-1,8,1,v=>{
    const A=[46,114],B=[46+16*v,40],C=[190,114],H=[B[0],114];
    return [polygon([A,B,C])+seg([21,114],[213,114],ink,1,'4 2')+seg(A,C,blue,3)+seg(B,H,orange,2.5)+squareMark(B,H,C)+named(A,'A',-9,13)+named(C,'C',10,13)+
      named(H,'H',4,-11)+note(B[0]+13,32,'B')+handle(B,16),'底 AC','对顶点 B','BH ⊥ AC','高为 BH','选定 AC 之后，从不在 AC 上的顶点 B，向 AC 所在直线作垂线。'];
  },'从 B 出发作垂线。垂足 H 到 B 的距离就是该底上的高。','','B 的位置');
  inspect('math.jj4a-poly-height','哪条边和选定的底相对？','顶点顺序为 A、B、C、D。切换底，观察蓝色的一对边。',['选 AB','选 BC'],v=>{
    const {P}=trapezoid(8,8,5,2),a=v?'BC':'AB',z=v?'AD':'CD';
    return [polygon(P)+seg(P[v],P[v+1],blue,4)+seg(P[v+2],P[(v+3)%4],blue,3,'4 2')+labels(P,'ABCD'),
      '底 '+a,'对边 '+z,'彼此平行','长度相等','和 '+a+' 没有共同顶点的边是 '+z+'。它们是一组对边。'];
  },'选 AB 作底时，CD 与 AB 相对且平行。');
  movable('math.compare-two-triangle-areas-by-sliding-an-apex-along-a-parallel-line','换一个顶点，三角形的面积呢？','让 D 在 A 所在的水平线上移动，BC 为公共底，长 8 厘米，高 5 厘米。',6,3,9,1,v=>{
    const A=[65,38],B=[35,118],C=[163,118],D=[35+16*v,38],H=[D[0],118];
    return [seg([21,38],[215,38],ink,1,'4 3')+polygon([A,B,C])+polygon([D,B,C],'#9abce580',blue)+seg(D,H,orange,2,'4 2')+seg(B,[204,118],ink,1,'4 2')+squareMark(D,H,B)+
      named(A,'A',-7,-13)+named(B,'B',-8,13)+named(C,'C',7,13)+note(D[0]+10,27,'D')+handle(D,16),
      'BC＝8','高 5','ABC 面积 20','DBC 面积 20','顶点 D 到底所在直线的距离也是 5 厘米，同底等高的三角形面积相同。'];
  },'DBC 面积为 8×5÷2＝20 平方厘米。','','D 的横向位置');
  movable('math.triangle-area-compare-shared-height-base-ratio','同一个顶点，两段底比一比','甲、乙顶点相同。乙的底长取 2，甲的底长调到 4。拖动左端。',3,1,6,1,v=>{
    const A=[150-20*v,119],B=[150,119],C=[190,119],D=[126,39];
    return [polygon([A,B,D])+polygon([B,C,D],'#a3c9ed77',blue)+seg(D,[126,119],orange,2,'4 2')+seg(A,B,jade,3)+handle(A,-20)+note(150-10*v,137,'甲')+note(170,137,'乙'),
      '共同高 4','甲底 '+v,'乙底 2','甲是乙 '+v/2+' 倍','甲面积 '+2*v+'，乙面积 4。同高时，面积比就是底边长度之比。'];
  },'甲底长是乙的 2 倍，面积也是 2 倍。','','甲底');
  const trianglePair=(id,title,question,w,h,why)=>movable(id,title,question+' 橙片与蓝片全等。拖动橙片，沿对角线拼成平行四边形。',3,0,4,1,v=>{
    const {A,B,C,D}=trapezoid(w,w,h,w/4),part=w*h/2;
    return [polygon([A,B,D],sky,blue)+at(v*6,-v*3,polygon([B,C,D],warm,ochre))+
      seg(A,B,blue,3)+seg(D,[D[0],A[1]],jade,1.6,'4 2')+handle(addV(avg([B,C,D]),[v*6,-v*3]),6),
      '底 '+w+' · 高 '+h,'半个 '+part,'整个 '+w*h,'相差 '+part,'两片大小形状完全相同。'+(v?'继续向左拖至接缝重合。':'一个三角形正好占同底同高平行四边形的一半。')];
  },why,'','两片间隔');
  trianglePair('math.pep5a-triangle-pair','拼好后，单片面积有多大？','两个相同三角形拼成底 12 厘米、高 5 厘米的平行四边形。',12,5,'整体为 12×5＝60 平方厘米，每片为 30 平方厘米。');
  trianglePair('math.pep5a-equal-area','面积 24 的三角形配一片','取底 8 厘米、高 6 厘米的三角形作例，面积 24 平方厘米。',8,6,'同底同高的平行四边形面积为 24×2＝48 平方厘米。');
  trianglePair('math.bnu-five-upper-half-strip','同底同高，少掉多少个格？','底 9 格、高 4 格。',9,4,'平行四边形占 36 格，三角形占 18 格，相差 18 格。');
  trianglePair('math.pep6b-shared-base','面积 42 的平行四边形一分为二','以底 7 厘米、高 6 厘米为例。',7,6,'同底同高的三角形面积为 42÷2＝21 平方厘米。');
  const trapPair=(id,title,q,a,b,h,why)=>movable(id,title,q+' 橙片是蓝片转过半圈后的副本。沿腰拼合，查看新底由哪两段组成。',3,0,4,1,v=>{
    const s=Math.min(147/(a+b),76/h),x=30,y=78+h*s/2,P=[x,y],Q=[x+b*s,y],U=[x+a*s,y-h*s],V=[x,y-h*s],R=[x+(a+b)*s,y],S=[R[0],U[1]];
    return [polygon([P,Q,U,V],sky,blue)+at(8*v,0,polygon([U,Q,R,S],warm,ochre)+seg(Q,R,ochre,4))+seg(P,Q,blue,4)+note((P[0]+Q[0])/2,y+18,b)+note((Q[0]+R[0])/2+8*v,y+18,a)+handle([S[0]+8*v,78],8),
      '原两底 '+a+'、'+b,'高 '+h,'拼成底 '+(a+b),'一片面积 '+fmt((a+b)*h/2),'两块完全相同的梯形沿对应腰拼合，长底和短底首尾相接，成为平行四边形的一条底。'];
  },why,'','间隔');
  trapPair('math.trapezoid-area-two-congruent-copies','梯形的上下底怎样连成一条边？','原梯形两底长 4 厘米、6 厘米，高 5 厘米。',4,6,5,'拼出的底长为 4＋6＝10 厘米。');
  trapPair('math.bnu-five-upper-trapezoids-pair','两块梯形相拼，底会加上高吗？','两底长 5 厘米和 11 厘米，高 4 厘米。',5,11,4,'新底为 5＋11＝16 厘米，高仍为 4 厘米。');
  movable('math.predict-trapezoid-area-when-the-two-bases-change-but-their-sum-is-known','梯形的两底一起变，面积一定变吗？','高 4 厘米，保持两底和为 14，比较上底为 4 与 5 的情形。',4,3,6,1,v=>{
    const {fill,height}=trapezoid(v,14-v,4);
    return [fill+height,'上底 '+v,'下底 '+(14-v),'两底和 14','面积 28','两底长短发生变化，和不变。面积始终为 14×4÷2＝28 平方厘米。'];
  },'甲、乙都是两底和 14、高 4，面积相等。',' 厘米','上底');
  movable('math.subtract-an-enclosed-feature-from-a-given-trapezoid-region','梯形场地扣掉矩形花坛','两底 12、20 米，高 10 米。把花坛调到长 6 米、宽 4 米。',4,2,10,1,v=>{
    const {fill,s}=trapezoid(12,20,10);
    return [fill+b(119-s*v/2,78-2*s,v*s,4*s,warm,1,ochre,1.8)+handle([119+s*v/2,78],s/2),
      '梯形 160','花坛 '+4*v,'铺草 '+(160-4*v),'平方米','梯形面积为 (12＋20)×10÷2。草地面积为 160 减去花坛面积 '+v+'×4。'];
  },'剩余面积 160−24＝136 平方米。',' 米','花坛长');
  movable('math.pep5a-channel-section','水渠的深度量斜边还是垂线？','上口宽 4 米，下底宽 2 米，把两底的垂直距离调到 1.5 米。',1,.5,2.5,.25,v=>{
    const {P,fill,A,B,C,D}=trapezoid(4,2,v),M=mix(C,D),F=mix(A,B);
    return [polygon(P,'#a1d9f3aa',blue,2)+seg(M,F,orange,2)+squareMark(M,F,B)+note(119,D[1]-9,'上口 4')+note(119,A[1]+18,'下底 2'),
      '两底和 6','水深 '+v,'面积 '+3*v,'平方米','两底的平均长度为 3 米，乘垂直深度 '+v+' 米得到横截面面积。'];
  },'横截面为梯形，面积 (4＋2)×1.5÷2＝4.5 平方米。',' 米','深度');
  movable('math.pep5a-missing-base','面积和高确定两底之和','固定上底 5 厘米、高 6 厘米。调整下底，使面积等于 36 平方厘米。',9,6,12,1,v=>{
    const {fill,height}=trapezoid(5,v,6);
    return [fill+height,'上底 5','下底 '+v,'两底和 '+(v+5),'面积 '+3*(v+5),'把面积乘 2 后除以高，得到两底之和。当前面积与 36 相差 '+Math.abs(3*(v+5)-36)+' 平方厘米。'];
  },'两底之和为 36×2÷6＝12 厘米，下底 12−5＝7 厘米。',' 厘米','下底');
  movable('math.bnu-five-upper-slide-rectangle','沿高剪下，再平移补齐','原平行四边形底 8 格、高 5 格。让橙色三角片向右平移 8 格。',0,0,8,1,v=>{
    const A=[28,120],B=[60,40],C=[188,40],D=[156,120],E=[60,120];
    return [tileGrid(8,5,null,16,60,40).g+polygon([B,C,D,E],'#79b8d956',blue)+at(v*16,0,polygon([A,B,E],warm,ochre))+handle([49+16*v,94],16),
      '每行 8 格','共 5 行','原面积 40','拼后面积 40',v>0&&v<8?'平移中暂时重叠。只比较出发和拼好后的面积。':'沿高剪开，再平移到另一侧，拼好后没有空隙或重叠。'];
  },'矩形面积 8×5＝40 平方厘米，原平行四边形面积也是 40 平方厘米。',' 格','向右平移');
  movable('math.bnu-five-upper-restore-height','让三角帆达到目标面积','帆底 16 厘米，向上拖动顶点，面积调到 48 平方厘米。',4,2,10,1,v=>{
    const P=[83,124-10*v],A=[38,124],B=[198,124],H=[83,124];
    return [polygon([A,B,P],sky,blue)+seg(P,H,jade)+squareMark(P,H,B)+pointer(P,10),'底 16','高 '+v,'面积 '+8*v,'目标 48','底固定，帆面面积为 16×高÷2。当前还差 '+Math.abs(48-8*v)+' 平方厘米。'];
  },'面积乘 2 再除以底，48×2÷16＝6 厘米。',' 厘米','高');
  inspect('math.pair-base-height-check','改换底边，高也要跟着换','示例平行四边形两条邻边分别是 8 和 6 厘米。切换底边，观察垂线方向。',['底 8','底 6'],v=>{
    const {P,A,B,C,D}=trapezoid(8,8,3,Math.sqrt(27)),S=v?D:B,T=v?B:D,F=project(T,A,S);
    return [polygon(P)+seg(A,S,blue,3)+seg(T,F,orange,2.6,'4 2')+squareMark(T,F,A)+(v?seg(S,F,ink,1,'4 3'):''),
      '底 '+(v?6:8),'高 '+(v?4:3),'面积 24','面积保持不变','面积为原底乘原高 8×3＝24 平方厘米。选定哪条底，就用 24 除以该底的长度。'];
  },'24÷6＝4 厘米。图中第二条高的垂足在底边延长线上。');
  movable('math.triangle-extra-base-strip','新增加的三角形和原图共用什么？','延长底边 2 米。拖动共同顶点，让橙色三角形的面积达到 6 平方米。',4,2,8,1,v=>{
    const A=[45,123],B=[141,123],C=[165,123],P=[84,123-12*v],H=[84,123];
    return [polygon([A,B,P])+polygon([B,C,P],warm,ochre)+seg(P,H,blue,2)+squareMark(P,H,B)+pointer(P,12)+note(153,138,'2'),
      '新增底 2','共同高 '+v,'新增面积 '+v,'平方米','两段底在同一直线上，所以从顶点到底所在直线的距离相同。橙色部分的面积为 2×高÷2。'];
  },'新增三角形高 6×2÷2＝6 米，原三角形这条底上的高也为 6 米。',' 米','高');
  inspect('math.trapezoid-height-role-swap','翻转梯形，上下底互换','高度一直是 4 厘米，比较翻转前后的两底长。',['原摆法','交换上下底'],v=>{
    const {fill,height}=trapezoid(v?7:3,v?3:7,4, v? -2:2);
    return [fill+height,'上底 '+(v?7:3),'下底 '+(v?3:7),'两底和 10','面积 20','改变两底的排列顺序不改变它们的和，高也保持不变。'];
  },'面积依旧是 (3＋7)×4÷2＝20 平方厘米。');
  movable('math.triangular-notch-shared-base','剪掉的三角形用哪个高？','上底 6、下底 10、高 5 厘米。沿上底向内剪，把三角形的高调到 2 厘米。',3,1,4,1,v=>{
    const {fill,C,D,s}=trapezoid(6,10,5),M=mix(C,D),P=addV(M,[0,s*v]);
    return [fill+polygon([C,D,P],warm,ochre)+seg(M,P,blue,2)+handle(P,s,0,true),'上底 6','剪深 '+v,'剪掉 '+3*v,'剩余 '+(40-3*v),'被剪掉的三角形用上底作底，从顶点向上作垂线得到它的高。'];
  },'被剪部分为 6×2÷2＝6 平方厘米。',' 厘米','剪深');
  movable('math.isosceles-cut-rectangle-ratio','等腰三角形如何拼成长方形？','底 18 厘米，高 7 厘米。沿高分开后，右半片已翻面。增加平移量拼合两条斜边。',0,0,9,1,v=>{
    const A=[33,112],M=[114,112],P=[114,49];
    const Q=[M[0]-9*v,49],T=addV(Q,[81,0]);
    return [polygon([A,M,P])+polygon([T,Q,addV(Q,[0,63])],sky,blue)+seg(M,P,jade,1.8,'4 2')+handle(Q,-9),
      '底分为 9 和 9','原高 7','半片面积 31.5','合计面积 63','半片的直角边分别是 9 和 7。要沿斜边拼成长方形，需要把移动的一片放到另一片斜边的外侧。'];
  },'高将底平分，拼出的长方形边长为 9 厘米和 7 厘米。移动中两半可重叠。',' 厘米','平移量');
  movable('math.pep5a-plot-boundary','只有一组对边平行的田地','改变较短的上底，观察两侧的方向。',5,3,7,1,v=>{
    const {fill,height}=trapezoid(v,8,4);
    return [fill+height,'上底 '+v,'下底 8','恰一组平行','梯形','两条蓝边始终平行，左右两腰不平行。橙色虚线表示高。'];
  },'这块地可以看作梯形，用两底之和乘高再除以 2。','','上底');
  movable('math.frame-drop-area','把长方形框架推斜，面积少了多少？','下底 8 厘米、侧边 5 厘米。调节竖直高度到 4 厘米，侧边长度不变。',5,2,5,.25,v=>{
    const z=Math.sqrt(25-v*v),A=[30,115],B=[150,115],D=[30+z*15,115-v*15],C=[D[0]+120,D[1]],F=[D[0],115];
    return [b(30,40,120,75,ice,0,blue,1)+polygon([A,B,C,D])+seg(F,D,orange,2,'4 2')+squareMark(B,F,D)+pointer(D,15),
      '侧边 5','底边 8','高度 '+v,'减少 '+fmt(40-8*v),'面积按竖直高度计算，原面积 40 平方厘米，现在为 '+fmt(8*v)+' 平方厘米。'];
  },'面积减少 8×(5−4)＝8 平方厘米。',' 厘米','竖直高');


  const carton=(w,h,z,paint=[mint,sky,warm],s=Math.min(167/(w+.6*h),95/(z+.55*h)),cx=118,cy=78)=>{
    const map=([u,v,k])=>[cx+(u-w/2+.6*(v-h/2))*s,cy-(k-z/2+.55*(v-h/2))*s];
    const A=map([0,0,0]),B=map([w,0,0]),C=map([w,0,z]),D=map([0,0,z]),E=map([0,h,z]),F=map([w,h,z]),G=map([w,h,0]),
      front=[A,B,C,D],top=[D,C,F,E],side=[B,G,F,C];
    return {front,top,side,map,s,g:polygon(front,paint[0])+polygon(top,paint[1])+polygon(side,paint[2])};
  };
  inspect('math.recover-hidden-face','右面的两条边从哪里来？','前面宽 9 厘米、高 4 厘米，上面宽 9 厘米、深 5 厘米。切换高亮面。',['前面','上面','右面'],v=>{
    const {g,front,top,side}=carton(9,5,4);
    return [g+polygon([front,top,side][v],'#ffcc6055',ochre,3),['前面','上面','右面'][v],v===2?'深 5':'宽 9',v===1?'深 5':'高 4','面积 '+[36,45,20][v],
      '右面与前面共用竖棱，长 4 厘米。右面与上面共用沿深度方向的棱，长 5 厘米。'];
  },'右面面积为 4×5＝20 平方厘米。');
  movable('math.bnu-five-lower-cube-skin','两块木方合起来后，哪两面涂不到？','两块木方棱长都是 3 厘米，沿完整正方形面粘合。将右边一块向左拖动。',3,0,4,1,v=>{
    const a=carton(3,3,3,[mint,sky,warm],18,77),q=carton(3,3,3,[sky,mint,warm],18,131+9*v);
    return [q.g+a.g+handle([131+9*v,94],9),
      '每面 9 cm²','外露 '+(v?12:10)+' 面','涂色 '+(v?108:90)+' cm²',v?'尚未接触':'藏住两面','每块木方有 6 个面，粘合后两块各有一个面藏在内部，轮到涂色时都不计。'];
  },'共有 12−2＝10 个外露面，涂色面积为 10×3×3＝90 平方厘米。','','间隔');
  inspect('math.bnu-five-lower-wrap-cord','绕两圈绳，为什么要算四条高？','礼盒长 15 厘米、宽 9 厘米、高 6 厘米。不计结头，依次查看两个方向。',['沿长和高','沿宽和高','合计'],v=>{
    const {map,g}=carton(15,9,6),P=[[0,4.5,0],[0,4.5,6],[15,4.5,6],[15,4.5,0]].map(map),Q=[[7.5,0,0],[7.5,0,6],[7.5,9,6],[7.5,9,0]].map(map);
    return [g+(v===1?'':wire([P[1],P[2],P[3]],blue,3.5)+wire([P[3],P[0],P[1]],blue,2,'4 3'))+
      (v===0?'':wire([Q[0],Q[1],Q[2]],coral,3.5)+wire([Q[2],Q[3],Q[0]],coral,2,'4 3')),
      '高 6 厘米',v!==1?'蓝 42 厘米':'',v?'红 30 厘米':'','共 '+[42,30,72][v]+' 厘米','虚线表示背面与底面被遮住的绳段。第一圈为 (15＋6)×2，第二圈为 (9＋6)×2。'];
  },'合计 42＋30＝72 厘米。');
  inspect('math.bnu-five-lower-hide-largest','哪两个面相贴最省纸？','两盒卡片的尺寸都是 10、6、2 厘米，比较三种合包方案，虚线是接缝。',['10 × 6','10 × 2','6 × 2'],v=>{
    const w=v===2?6:10,h=v===0?6:2,z=[2,6,10][v],{map,g}=carton(w,h,2*z);
    return [g+wire([[0,0,z],[w,0,z],[w,h,z]].map(map),coral,2.5,'4 2'),'单面 '+w*h,'省去 '+2*w*h,'外面积 '+(368-2*w*h),'平方厘米',
      '两盒分别包时，表面积总和为 368 平方厘米。贴合后省去两块同样大小的面，接触面越大越省纸。'];
  },'两块 10×6 的面紧贴，节省 120 平方厘米，所需外表面积最小。');
  movable('math.cuboid-label-band','绕茶盒一周，纸带摊平有多大？','底面长 8、宽 5，盒高 12 厘米。展开四个侧面，调整纸带高度为 6 厘米。',4,1,12,1,v=>{
    const lengths=[8,5,8,5];
    return [r(4,i=>{
      const x=27+7*sum(lengths.slice(0,i)),w=7*lengths[i];
      return b(x,36,w,84,ice,0,ink,1)+b(x,78-v*3.5,w,v*7,i%2?sky:mint,0,jade,1)+note(x+w/2,28,lengths[i]);
    })+pointer([118,78-v*3.5],3.5),'周长 26','带高 '+v,'面积 '+26*v,'平方厘米','四侧面展开后，纸带的长为 8＋5＋8＋5＝26 厘米。面积只用纸带实际的高来算。'];
  },'带高 6 厘米，纸带面积为 26×6＝156 平方厘米。',' 厘米','带高');
  movable('math.packaging-extra-paper','两层接缝该加几次？','长 12、宽 2 厘米的接缝叠了两层。用面积为 240 平方厘米的等效矩形示意第一层，调节重叠宽度。',1,0,6,1,v=>[
    b(38,30,160,96,mint,0,jade,1.5)+(v?b(38,30,v*8,96,warm,0,ochre,1.5):'')+handle([38+8*v,78],8),'表面 240','额外 '+v*12,'合计 '+(240+v*12),'平方厘米',
    '盒子表面积已经包含接缝所在位置的一层，只增加橙色区域多出的那一层。'
  ],'共用纸 240＋12×2＝264 平方厘米。',' 厘米','重叠宽');


  const tokensByColor=Object.create(null);
  const symbol=(kind,x,y,s,c=blue)=>at(x,y,(tokensByColor[c]||(tokensByColor[c]={
    dot:d(0,0,4,c),paper:b(-3.8,-4.8,7.6,9.6,paper,1,c,1)+l(-2,-2,2,-2,c,.7)+l(-2,0,1,0,c,.7),
    chip:sq(-4,-4,8,c,ink,.6),pen:p('M-1 -5H2V3L.5 5L-1 3Z',c,ink,.65),
    ball:d(0,0,4.6,c)+d(-1,-1.6,1.5,paper),seat:b(-4,-4,8,8,c,1)+l(-3,5,3,5,c,1),
    triangle:polygon([[-5,4],[5,4],[0,-5]],c,ink,.6),
    person:d(0,-3,2.2,c)+b(-3,0,6,5,c,1),
    candy:p('M-2 0L-5-3V3Z M2 0L5-3V3Z',c)+d(0,0,3,c),
    fruit:d(-1,1,3.7,orange)+d(1,1,3.7,orange)+ellipse(1.4,-3.5,2.5,1.3,jade,jade),
    dog:p('M-4 1Q-6 0-5-2Q-5-4-3-3L3-3Q6-4 5-1L4 3Q2 5 0 4Q-3 5-4 1Z',c),
    sweet:d(0,0,4.8,ochre)+r(4,i=>d(2.5*cos(90*i),2.5*sin(90*i),.85,warm)),
    flower:r(5,i=>d(2.7*cos(72*i),2.7*sin(72*i),2,c))+d(0,0,2,gold),
    word:sq(-4,-4,8,paper,c,.8)+l(-2,0,2,0,c,1.1)+l(0,-2,0,2,c,1.1),
    hand:p('M-4-2V-4H-2V-1H-1V-5H1V-1H2V-4H4V1Q4 5 0 5Q-3 5-5 0Z',c),
    chop:l(-1.5,-5,-1.5,5,ochre,1.5)+l(1.5,-5,1.5,5,ochre,1.5),
    plane:p('M-5-3L5-4L-1 5L-2 0Z',sky,c,1)+l(-2,0,5,-4,c,.8),
    stamp:d(0,0,4.5,warm,ochre,1)+d(0,0,1.8,c)
  }))[kind]||d(0,0,4,c),s/11);
  const groupGrid=(count,indexFn,columns=0)=>{
    const cols=columns||Math.min(count,Math.max(1,Math.round(Math.sqrt(count*1.35)))),rows=Math.ceil(count/cols),w=196/cols,h=106/rows;
    return r(count,j=>indexFn(118+(j%cols-(cols-1)/2)*w,78+(Math.floor(j/cols)-(rows-1)/2)*h,w-5,h-5,j));
  };
  const tokens=(n,x,y,w,h,kind,c=blue,marked=n)=>{
    if(!n||n>12||n%1)return txt(x,y+5,fmt(n),w,c,16);
    const cols=Math.min(n,Math.ceil(Math.sqrt(n*w/h))),rows=Math.ceil(n/cols),s=Math.min(w/cols,h/rows,22);
    return r(n,i=>symbol(kind,x+s*(i%cols-(cols-1)/2),y+s*(Math.floor(i/cols)-(rows-1)/2),s*.91,i<marked?c:'#a5b5bb'));
  };
  const baskets=(count,n,selected,kind='dot',tappable=true,cols=0)=>groupGrid(count,(x,y,w,h,i)=>{
    const g=b(x-w/2,y-h/2,w,h,i<selected?pales[i%2]:ice,Math.min(6,h/4),i<selected?palette[i%2]:'#c4d2d5',1.25)+
      (i<selected?tokens(typeof n==='function'?n(i):n,x,y,w-6,h-6,kind,palette[i%2]):txt(x,y+4,i+1,w-4,'#6e868a',11));
    return tappable?tap(0,i+1,g):g;
  },cols);
  const repeated=(id,title,task,count,per,box,obj,kind,why,custom=null,lower=1)=>{
    movable(id,title,task+' 逐份点亮方框，观察每多一份会增加多少。',Math.ceil(count/2),lower,count,1,v=>{
      const total=fmt(v*per);
      return [baskets(count,per,v,kind),'每'+box+' '+per+obj,'已有 '+v+box,v+' × '+per,'共 '+total+obj,
        custom?custom(v,total):'每'+box+'都是 '+per+obj+'，点亮 '+v+box+' 后共有 '+total+obj+'。'+(v>1&&v<=5?'把相同数量相加，'+Array(v).fill(per).join('＋')+'＝'+total+'。':'')];
    },why,' '+box,'已点亮');
  };
  repeated('math.pep1b-pieces','纸鱼需要多少个三角形？','每个框是一条鱼要用的三角形。摆 4 条鱼，每条用 3 个。',4,3,'条','个','triangle','4 份各 3 个，合计 3×4＝12 个。');
  repeated('math.equal-groups-multiplication','六盘点心有多少块？','每盘固定 4 块，摆出全部 6 盘。',6,4,'盘','块','sweet','4×6＝24 块点心。');
  repeated('math.use-an-unchanged-number-of-groups-to-derive-how-total-changes','原来的积木要不要一起数？','只记录每条积木队新接上的 2 块，共 3 条队。',3,2,'队','块','chip','只问增加的部分，每条都添 2 块，共增加 2×3＝6 块。');
  repeated('math.select-repeat-addition-at-shop','哪种摆法直接表示四个 3 相加？','每盘装 3 块，比较摆放三盘和四盘时的记录。',4,3,'盘','块','sweet','每盘 3 块有 4 盘，正好写成 3＋3＋3＋3。');
  repeated('math.count-addends-not-plus-signs','四个加号表示几节车厢？','每节车厢 3 人。数一数增加一节时要写几个加号。',5,3,'节','人','person','五个 3 之间有四个加号，表示五节车厢。',(v,t)=>v+' 节车厢写成 '+Array(v).fill(3).join('＋')+'，共有 '+(v-1)+' 个加号。');
  repeated('math.decide-total-by-row-meaning','六个 3 可以怎样摆？','每个框代表一篮，每篮要放 3 个。',6,3,'篮','个','fruit','六篮，每篮 3 个，就有六个 3 相加。');
  repeated('math.order-fact-cards-by-factor','五五和五七之间缺哪一格？','每组增加 5，依次查看第 5、6、7 组。',7,5,'组','个','ball','五五二十五，再加 5 到 30，再加 5 到 35。五六三十。');
  repeated('math.repeated-subtraction-round-share','一轮糖果怎么数？','4 名小朋友，每人分到 3 块糖。',4,3,'人','块','candy','3＋3＋3＋3＝12，一轮分掉 12 块糖。');
  repeated('math.pair-row-and-column-divisions','四行四列一共有几个小方格？','用四个框分别代表四行，每行共 4 格。',4,4,'行','格','chip','4 行各 4 格，4×4＝16。');
  repeated('math.pep2b-match-word','哪个故事可以用 3×6？','每个框表示一盒印章，按每盒 6 枚放满 3 盒。',3,6,'盒','枚','stamp','一盒 6 枚，3 盒就是 3 个 6，3×6＝18 枚。');
  repeated('math.bnu-two-upper-five-song','七段游戏要拍多少下？','每个框是一整段拍手，每段 5 下。',7,5,'段','下','hand','一共有 7 个 5，拍 35 下。');
  repeated('math.bnu-two-upper-pair-chopsticks','从双数到单根数','每框一双筷子，按单根记录，摆出 8 双。',8,2,'双','根','pen','每双有 2 根，8 双有 16 根。');
  repeated('math.bnu-two-upper-split-fours','从三四十二怎样到四四？','每框有 4 个，先放 3 框再添 1 框。',4,4,'框','个','dot','12＋4＝16，所以四四十六。');
  repeated('math.bnu-two-upper-next-beat','每回多 3，15 后面是什么？','每一框表示又增加 3 个，从点亮 3 框开始观察。',6,3,'回','个','dot','9、12、15 每次增加 3，下一项为 18。');
  repeated('math.bnu-two-upper-poem-grid','每行五个字，数正文','一行记成一个框，题目和标点都不计入。',4,5,'行','字','word','每行 5 字，共 4 行，正文 20 字。');
  repeated('math.bnu-two-upper-six-step','再唱一句，多拍了几下？','每句对应 6 下拍手。先点到第 5 句，再点第 6 句。',6,6,'句','下','hand','从 30 下到 36 下，只多一份，增加 6 下。');
  repeated('math.sh54-2a-compare-zero-and-ten-groups','没有袋子和十袋各有多少粒？','每袋 4 粒种子。把进度调到 0 和 10，比较两个总数。',10,4,'袋','粒','ball','0 袋为 4×0＝0 粒，10 袋为 4×10＝40 粒。',null,0);
  repeated('math.pep3a-zero-groups','有篮子就有球吗？','每只篮子里都是 0 个球，依次摆完 6 只。',6,0,'篮','个','ball','6 只空篮子里只有 6 个 0，相加得 0。');
  repeated('math.zero-per-group-or-no-group','每盘 0 块，四盘写成哪一式？','点亮 4 个空盘，盘内的 0 表示饼干数。',4,0,'盘','块','sweet','每盘块数乘盘数，0×4＝0。');
  repeated('math.included-team-role','领唱已经在队伍中吗？','每队 24 人，其中 2 名领唱。逐队数，每框数字表示整队人数。',12,24,'队','人','person','2 名领唱已经包含在 24 人之内。12×24＝288 名。',(v,t)=>'共 '+t+' 名，其中已有 '+2*v+' 名领唱。重复相加会多算这 '+2*v+' 名。');
  repeated('math.interpret-equal-addends-in-team-arrays','四组跳绳队员','按每组 7 人，数满四组。',4,7,'组','人','person','4 组各有 7 人，一共有 28 人。');
  repeated('math.pep2b-combined','每排三只小猫','用圆点代表小猫，依次排满 4 排。',4,3,'排','只','dot','3＋3＋3＋3＝12，船上共有 12 只小猫。');
  repeated('math.pep2b-change-times','阅读角变成去年的四倍','每框表示去年的 5 个阅读角，今年有 4 份。',4,5,'份','个','chip','5×4＝20，今年共有 20 个阅读角。');
  repeated('math.pep2b-copies','小牛买了几支笔？','小兔买的 4 支笔为一份，小牛的支数是它的 5 倍。',5,4,'份','支','pen','小牛买 5 个 4，合计 20 支。');
  const distribute=(id,title,task,groups,each,box,obj,kind,why,zero=false)=>{
    const total=groups*each;
    movable(id,title,task+' 每一轮给每份各分 1'+obj+'，拖到最后一轮。',Math.floor(each/2),0,each,1,v=>{
      const used=groups*v;
      return [baskets(groups,v,groups,kind,false),'一共 '+total+obj,'每'+box+' '+v+obj,'已分 '+used+obj,'剩 '+(total-used)+obj,
        '平均分成 '+groups+' 份。每份已有 '+v+obj+'，合计 '+groups+'×'+v+'＝'+used+obj+'。'+(v===each?'全部分完。':'')];
    },why,' 轮','已分');
  };
  distribute('math.choose-question-before-sharing','24÷3 求的是哪一个数量？','24 个桃子平均摆在 3 只盘子里。',3,8,'盘','个','fruit','除以盘数，商表示每盘桃子的个数，24÷3＝8。');
  distribute('math.count-rounds-of-one-each','每轮各得一根，四轮后呢？','三只小狗每轮各得一根，用圆点代表骨头。',3,4,'只','根','dot','每只每轮拿 1 根，4 轮后各有 4 根。');
  distribute('math.distinguish-terms-by-story','被除数在分配时会变吗？','将 30 朵花平均插入 5 个花瓶。',5,6,'瓶','朵','flower','被除数是分配前的总数 30，除数为 5，商是 6。');
  distribute('math.keep-total-in-pack-share','先把两盒柿子合起来','每盒 8 个，2 盒共 16 个，平均摆到 4 个果盘。',4,4,'盘','个','fruit','先得到总数 8×2，再除以 4，每盘 4 个。');
  distribute('math.bnu-two-upper-other-array','排数和每排人数分别是什么？','一共 12 人，平均排成三排。每个框表示一排。',3,4,'排','人','person','3 是排数，12÷3＝4 是每排人数。');
  distribute('math.bnu-two-upper-division-label','12÷3＝4 里的 3 是什么？','12 个梨分给三名小朋友，图中每框代表一人。',3,4,'人','个','fruit','3 指三个小朋友，4 指每人分到的梨数。');
  distribute('math.bnu-two-upper-equal-product','皮球和沙包一样多','4 筐皮球每筐 9 个，共 36 个。把同样多的沙包平均装 6 筐。',6,6,'筐','个','chip','4×9÷6＝6，每筐 6 个沙包。');
  distribute('math.division-sharing-vs-grouping','24÷6 里的商说的是谁？','将 24 个球平均分给 6 组。',6,4,'组','个','ball','24÷6＝4，商 4 表示每组分到的球数。');
  distribute('math.pep3a-collection-part','20 块的五分之一是几块？','把 20 块橡皮分成 5 个相等的部分。',5,4,'份','块','chip','五份中的一份就有 20÷5＝4 块。');
  distribute('math.bnu-four-lower-divide-sets','四个相同的书架，解出 x','4x＝64，图中的四个框始终含有同样多的书。',4,16,'架','本','paper','两边同时除以 4，x＝64÷4＝16。');
  distribute('math.derive-the-comparison-base-when-the-known-count-is-several-times-it','21 枚是白盒的三倍','用蓝盒 21 枚平均分成 3 份，一份代表白盒。',3,7,'份','枚','ball','已知三份合计 21，一份是 21÷3＝7 枚。');
  distribute('math.bnu-two-upper-base-count','十二只蜻蜓是蚂蚁的三倍','将 12 只蜻蜓按 3 份表示，单份就是蚂蚁数。',3,4,'份','只','dot','12÷3＝4，蚂蚁有 4 只。');
  const fact=(id,title,q,u,v,why)=>inspect(id,title,q+' 用同一批圆点，按两个乘数重新分组。',['乘起来','按前数分','按后数分'],k=>{
    const a=k===2?v:u,z=k===2?u:v,total=a*z;
    return [baskets(z,a,z,'ball',false),k?'按每份 '+a:'每组 '+a,'共 '+total+' 个','分成 '+z+' 组',k?total+'÷'+a+'＝'+z:u+'×'+v+'＝'+total,
      '两个乘数相乘得到总数。用总数除以其中一个乘数，就得到另一个乘数。'+(u===v?'两个乘数一样，所以换过来也不产生新的除法。':'')];
  },why);
  fact('math.division-multiplication-fact-family','用 4×6 想 24÷4', '把 24 个圆点每 4 个圈成一组。',4,6,'因为 4×6＝24，所以 24÷4＝6。');
  fact('math.recover-quotient-with-spoken-fact','12÷3 该找哪句口诀？','口诀里要同时出现 3 和积 12。',3,4,'三四十二，所以 12÷3＝4。');
  fact('math.compare-companion-quotients','56÷7 与 56÷8 哪个大？','比较每组 7 个和每组 8 个时的组数。',7,8,'56÷7＝8，比 56÷8＝7 大 1。');
  fact('math.single-division-from-square-fact','八八六十四能写出几道不同的除法？','把分组方向换过来，检查数字是否变化。',8,8,'两个乘数都是 8，只有一道不同的除法 64÷8＝8。');
  fact('math.organize-division-cards-fixed-divisor','用三七二十一还原除法','把 21 个圆点按每份 7 个来分。',3,7,'3×7＝21，21÷7＝3。');
  fact('math.sh54-2b-relate-multiplication-and-division','从 4×9＝36 反推除法','把 36 个圆点按每份 9 个来分。',4,9,'36÷9＝4，另一个对应的算式是 36÷4＝9。');
  const exchange=(id,title,q,total,sets,why,kind='ball')=>inspect(id,title,q,sets.map(z=>z+' 组'),v=>{
    const n=sets[v],per=total/n;
    return [baskets(n,per,n,kind,false),'总数 '+total,'每组 '+per,'组数 '+n,per+' × '+n,'重新分组前后总量不变。'+n+' 个等份，每份 '+per+'，乘起来仍是 '+total+'。'];
  },why);
  exchange('math.match-same-product-different-facts','24 可以用哪两句口诀？','将 24 个圆点按 3 组与 4 组摆放。',24,[3,4],'3×8 与 4×6 都得 24，另一句口诀为四六二十四。');
  exchange('math.same-total-compare-group-size','每套少放，能多配几套？','24 张贴画从每套 6 张改为每套 4 张，比较套数。',24,[4,6],'原有 4 套，现有 6 套，比原来多 2 套。','paper');
  exchange('math.compare-two-arrays-same-total','两行六颗珠还能怎样排？','一框表示一行，比较两次排列的总数。',12,[2,4],'2×6＝4×3，改成 4 行每行 3 颗恰好用完。');
  exchange('math.regroup-an-unchanged-total','同一批盆花能摆几个班？','原来每班 5 盆可摆 24 班，改成每班 6 盆。每框表示一个班。',120,[24,20],'盆花总数 5×24＝120，120÷6＝20 班。','flower');
  exchange('math.bnu-four-upper-tile-product','行数减半，总格数不变','图中每个框代表一排，数字为该排格数。原有 16 排，每排 104 格。',1664,[16,8],'总数 104×16＝1664，分成 8 排后每排 208 格。');
  inspect('math.sh54-2b-zero-divided-by-positive','空盒子也能平均分吗？','给五个人各放一个接收框，尝试从空盒里分出糖。',['看空盒','分给五人'],v=>[
    baskets(v?5:1,0,v?5:1,'candy',false),'糖共 0 块','共有 5 人','每人 0 块','0÷5＝0','糖的总数为零。分成任意正数份都只能每份得到零块。'
  ],'0÷5＝0，每人得到 0 块。');


  // Groups of fixed size: an incomplete last group must stay visible.
  // The word problem determines whether it counts towards the result.
  const packed=(id,title,q,total,size,group,object,kind,why,mode='full',bonus=0)=>{
    const count=Math.floor(total/size),left=total%size,n=count+Number(!!left),space=n>=18;
    movable(id,title,q+' 按顺序点框，或拖动进度查看每次分组后的余量。',Math.max(1,count-1),0,n,1,v=>{
      const full=Math.min(count,v),partial=v>count,remaining=total-full*size-(partial?left:0);
      const g=groupGrid(n,(x,y,w,h,i)=>{
        const last=i===count,active=i<v,num=last?left:size;
        const art=b(x-w/2,y-h/2,w,h,active?last?warm:pales[i%2]:ice,Math.min(h*.18,5),last?ochre:active?palette[i%2]:'#b1c7cb',1.2);
        return tap(0,i+1,art+(active?(space?txt(x,y+3,num,w-2,ink,10):tokens(num,x,y,w-4,h-4,kind,last?ochre:palette[i%2])):last?txt(x,y+4,'?',w,ochre,12):''));
      });
      const detail=partial?'最后 '+left+object+' 不够再凑成完整一'+group+'。':remaining>=size?'剩下的数量还能继续分组。':remaining?'剩余量小于 '+size+'，不足再分一整'+group+'。':'恰好全部分完。';
      return [g,'一共 '+total+object,'完整 '+full+group,'还未分 '+remaining+object,
        mode==='all'?'使用 '+v+group:mode==='bonus'?'赠 '+full*bonus+object:left?'最终余 '+left+object:size+' × '+full,
        '每'+group+' '+size+object+'，已分出整份 '+full*size+object+'。'+detail+(mode==='all'&&partial?'要全部容纳，这一份也要计入。':mode==='bonus'?'仅按完整份数计算赠品。':'')];
    },why,' '+group,'已查看');
  };
  packed('math.read-division-in-objects','每三个桃子圈成一袋','18 个圆点代表 18 个桃子，每 3 个一袋。',18,3,'袋','个','dot','总数除以每袋的个数，18÷3＝6 袋。');
  packed('math.regroup-riders-same-number','两组同学一起乘车','13 名男生与 17 名女生一起坐车，共 30 人。每车 5 人。',30,5,'车','人','person','(13＋17)÷5＝6，正好坐满 6 车。');
  packed('math.bnu-two-upper-quotient-unit','纸飞机每四架一队','用 16 架纸飞机排队。每个框代表一个队。',16,4,'队','架','plane','16÷4＝4，共组成 4 队。');
  packed('math.bnu-two-lower-page-stack','页数和纸张数是同一个量吗？','正文 120 页，纸张正反面各印一页。每框数字为一张纸印的页数。',120,2,'张','页','paper','一张纸对应 2 页，120÷2＝60 张纸。');
  packed('math.sh54-2b-pose-two-division-questions','遮住桌数，还能还原吗？','30 盒彩笔，每张桌上放 6 盒，每框代表一桌。',30,6,'桌','盒','chip','桌数＝总盒数÷每桌盒数，30÷6＝5 张桌子。');
  packed('math.container-label-operation','124 支笔装多少盒？','每盒装 4 支，按盒记录。',124,4,'盒','支','pen','124÷4＝31，需 31 盒。');
  packed('math.pep4b-recover','96÷8 的商应该用哪个单位？','96 张明信片，每袋 8 张，每框是一袋。',96,8,'袋','张','paper','张数除以每袋的张数得到袋数，96÷8＝12 袋。');
  packed('math.stop-repeated-equal-packing-when-too-few-items-remain','圈走三个五，最后怎么记？','17 块积木，每 5 块一袋，留下的积木单独看。',17,5,'袋','块','chip','17÷5＝3 余 2，装满 3 袋，还剩 2 块。');
  packed('math.count-a-final-partial-trip-when-every-item-must-be-moved','最后三箱要不要再跑一趟？','小车每趟最多运 5 箱，13 箱苹果全部运走。',13,5,'趟','箱','chip','前 2 趟运 10 箱，剩下 3 箱需再跑一趟，至少 3 趟。','all');
  packed('math.pep2b-whole-groups','围成几个独立方框？','13 根小棒，每个方框需要 4 根，不能共边。',13,4,'框','根','pen','13＝4×3＋1，能摆 3 个方框，余下 1 根小棒。');
  packed('math.pep2b-gift-groups','付钱的 8 支能换几次赠品？','每买满 3 支赠 1 支，按付钱的支数分组。',8,3,'组','支','pen','8÷3＝2 余 2，只有两组买满，赠 2 支。','bonus',1);
  packed('math.pep2b-sort-method','想知道散珠数，该看哪个数？','20 颗珠子按每袋 6 颗分组，看看够几袋和剩几颗。',20,6,'袋','颗','ball','20÷6＝3 余 2。所求是余数，即剩下的 2 颗，属于求余数的问题。');
  packed('math.pep2b-quotient-check','剩下的笔还够再装一盒吗？','21 支笔每 4 支装一盒，在装满第 4 盒时暂停查看。',21,4,'盒','支','pen','4 盒后还有 5 支，可以再装一盒。最终 21÷4＝5 余 1。');
  packed('math.bnu-two-upper-leftover','每人八块以后，桌上还有几块？','50 块糖，先给六个人每人 8 块。最后的橙框只表示余下的糖。',50,8,'份','块','candy','50−6×8＝2，桌上留有 2 块糖。');
  packed('math.bnu-two-upper-full-nests','读书会需要多少张桌？','56 位同学，每桌 8 人。',56,8,'桌','人','person','56÷8＝7，每桌坐满，正好需要 7 桌。','all');
  packed('math.bnu-two-upper-last-group','游戏需要五枚才算一组','有 22 枚棋子，每组放 5 枚。',22,5,'组','枚','ball','22÷5＝4 余 2，最多凑齐 4 组。');
  packed('math.bnu-two-lower-trial-fit','装满的袋数要不要加一？','50 张彩纸，每袋 8 张，只数装满的。',50,8,'袋','张','paper','50÷8＝6 余 2，剩下 2 张不能算装满，只有 6 袋满袋。');
  packed('math.bnu-two-lower-extra-boat','每个小人都要上船','21 个模型小人，每条游船模型放 4 个。',21,4,'船','个','person','5 条只能放 20 个小人，还有 1 个，至少要用 6 条模型船。','all');
  packed('math.sh54-2b-name-quotient-and-remainder','花束和余花各用什么单位？','19 朵花，每 6 朵扎一束。',19,6,'束','朵','flower','19÷6＝3（束）……1（朵）。商的单位是束，余数单位是朵。');
  packed('math.division-remainder','至少多少盒才能全部装好？','有 25 枝笔，每盒最多放 6 枝。检查最后的单枝。',25,6,'盒','枝','pen','4 盒只能装 24 枝，剩下 1 枝也要入盒，因此至少 5 盒。','all');
  packed('math.full-packs-versus-all-contained','只数装满的徽章袋','86 枚章，每袋最多装 6 枚。',86,6,'袋','枚','stamp','86÷6＝14 余 2，装满 14 袋。');
  packed('math.regroup-spare-sticks','拆下三角形，再摆五边形','8 个三角形用 24 根小棒，留下 4 根备用。将可用的 20 根按每 5 根一组。',20,5,'组','根','pen','(8×3−4)÷5＝4，可摆出 4 个不共边的五边形。');
  packed('math.infer-a-required-fleet-size-from-a-fixed-load-per-vehicle','先求每车装几箱','5 辆同型车共运 150 箱，因此一辆可装 30 箱。让 240 箱一次运完。',240,30,'车','箱','chip','先算 150÷5＝30 箱，再算 240÷30＝8 辆。','all');
  packed('math.round-up-coach-count-with-passengers','450 名师生都上车','每车可坐 45 人，按车核对各批人数。',450,45,'车','人','seat','每辆坐 45 人，450÷45＝10，恰好 10 辆。','all');
  packed('math.verify-division-by-inverse-and-bound','余数 23 能再凑成一组吗？','184 除以 23。先只点亮 7 组，再检查余量。',184,23,'组','个','dot','184＝23×7＋23，还剩整整一组。正确结果是 8 余 0。');
  packed('math.jj4a-adjust-up','七份之后还够再配一份吗？','每份学习包 31 张纸，共 250 张。把进度调到 7，检查剩余量。',250,31,'份','张','paper','250−217＝33，仍够 1 份，最后 8 份余 2 张。');
  packed('math.remaining-puzzle-shifts','拼完剩下的拼图还要几天？','460 片已拼 100 片，余下 360 片每天拼 45 片。',360,45,'天','片','chip','(460−100)÷45＝8 天。');
  packed('math.voucher-complete-thresholds','不足一百元的部分还能得券吗？','购物共 360 元，每满 100 元赠 8 元券。',360,100,'份','元','paper','360÷100＝3 余 60，共赠 3×8＝24 元券。','bonus',8);
  packed('math.pages-remaining-reading-days','从明天起还需要几天？','全书 120 页，已读 45 页。剩余 75 页按每天 15 页安排。',75,15,'天','页','paper','75÷15＝5，从明天起还要 5 天。');
  const composeGroups=(id,title,task,per,units,kind,why)=>movable(id,title,task+' 改变最后一组之外的散数，检查还能否凑一整组。',0,0,per,1,v=>{
    const amount=per+v;
    return [baskets(2,i=>i?v:per,2,kind,false),'整组 '+per,'另有 '+v,'合计 '+amount,v===per?'还能再分一组':'余数小于 '+per,
      v===per?'剩下的数量与每组一样多，可以继续分一整组。':'剩余 '+v+units+' 不足再组成 '+per+units+'。'];
  },why,' '+units,'散数');
  composeGroups('math.division-leftover-smaller-group','每组五张，余量的上限是多少？','图中以已有一个完整组为例。',5,'张','paper','余数必须小于 5。选项 4 张符合要求，5 张或 8 张都还能再分一组。');
  const inversePack=(id,title,q,n,z,target,group,unit,kind,why)=>movable(id,title,q+' 调节最后的散数，观察如何还原总数。',0,0,z-1,1,v=>[
    baskets(n+1,i=>i===n?v:z,n+1,kind,false),n+group+' × '+z,'完整 '+n*z+unit,'散数 '+v+unit,'共 '+(n*z+v)+unit,
    '先把完整各份相乘，再加不足一整份的部分。'+z+'×'+n+'＋'+v+'＝'+(n*z+v)+'。'+(v===target?'此时与题目条件相符。':'')
  ],why,' '+unit,'散数');
  inversePack('math.bound-the-dividend-when-quotient-and-divisor-are-known-but-remainder-is-hidden','四个满袋外，最多还可有几枚？','每袋 5 枚。满袋数固定为 4，不可多装一个满袋。',4,5,4,'袋','枚','ball','余数最大为 4，原来最多 5×4＋4＝24 枚。');
  inversePack('math.count-complete-nine-petal-flowers','梅花每天涂一片，已经过了几天？','每朵 9 片，已涂完 4 朵，另外还有 3 片。',4,9,3,'朵','片','flower','4×9＋3＝39，每天一片，共涂 39 天。');
  inversePack('math.pep2b-remainder-return','六辆车之外的散轮子','每辆车 4 个轮子，装好 6 辆车后还剩 2 个。',6,4,2,'辆','个','ball','原有 4×6＋2＝26 个车轮。');
  inversePack('math.pep3b-verify-residue','装满十三盒后还有四张','每盒有 8 张。把散数调到 4。',13,8,4,'盒','张','paper','13×8＋4＝108，原来有 108 张。');
  movable('math.find-the-fewest-items-to-complete-the-next-group-from-a-nonzero-remainder','再添几张能装成一盒？','一盒 7 张，已有 4 张，向右拖动增加张数。',1,0,3,1,v=>[
    r(7,i=>b(27+i*26,49,24,58,i<4?mint:i<4+v?warm:ice,2,i<4?jade:i<4+v?ochre:'#b4ccce',1.4))+handle([27+(4+v)*26,115],26),
    '目标 7 张','已有 4','新添 '+v,'还差 '+(3-v),'用 7 减去已有的数量，就能知道要补多少。橙色为新补的纸。'
  ],'7−4＝3，至少再来 3 张。',' 张','新添');
  inspect('math.infer-possible-divisors-from-a-total-and-its-remainder','11 枚贴纸分完，哪种人数能余 3 枚？','每人至少 1 枚，尽量均分完毕，再看剩余。',['2 人','4 人','5 人'],v=>{
    const n=[2,4,5][v],u=Math.floor(11/n),a=11%n;
    return [baskets(n,u,n,'stamp',false),n+' 人','每人 '+u+' 枚','余 '+a+' 枚',a===3?'符合':'余量不同','圆框内只画每人的贴纸，剩余单独记录。余数必须小于人数，且总量要还原成 11。'];
  },'11＝4×2＋3，4 人每人 2 枚余 3 枚。');
  inspect('math.sh54-2b-classify-calculations-by-remainder','哪张算式卡放进余 2 的盒子？','比较分组后完整组和橙色散数。',['21÷5','24÷6','25÷6','22÷5'],v=>{
    const x=[21,24,25,22][v],z=[5,6,6,5][v],a=x%z;
    return [at(0,-14,groupGrid(4,(x,y,w,h,i)=>b(x-w/2,y-h*.35,w,h*.7,sky,3,blue)+tokens(z,x,y,w-6,h*.7-4,'ball'))) +r(a,i=>bead(109+i*18,130,6,orange)),
      '总数 '+x,'每组 '+z,'满 4 组','余 '+a, x+'＝4×'+z+'＋'+a+'。注意剩余量小于每份数。'];
  },'22÷5 商 4 余 2，所以选 22÷5。');
  inspect('math.pep2b-division-cards','19、4、5、3 怎样还原总数？','按三种候选分组，把除数乘商，再加余数。',['4×5＋3','5×3＋4','5×4＋3'],v=>{
    const z=[4,5,5][v],n=[5,3,4][v],a=[3,4,3][v],x=z*n+a;
    return [baskets(n+1,i=>i===n?a:z,n+1,'ball',false),'满组 '+z+' × '+n,'末框余 '+a,'合 '+x,x===19?'还原 19':'不能还原','最后一个框表示散数。先检查余数小于除数，再比较总数是否为 19。'];
  },'只有 5×3＋4＝19，且 4＜5，所以 19÷5＝3 余 4。');
  movable('math.floor-first-ceil-next','做纸花，零头能完成一朵吗？','5 米纸带，每朵用 0.6 米，按顺序分段。',6,0,8,1,v=>{
    const x=28+21.6*v;
    return [b(28,64,180,30,ice,1,ink)+r(v,i=>b(28+21.6*i,64,21.6,30,pales[i%2],1,palette[i%2],1)+symbol('flower',38.8+21.6*i,79,16,palette[i%2]))+handle([x,104],21.6),
      '总长 5 米','每朵 0.6 米','已做 '+v+' 朵','余 '+fmt(5-v*.6)+' 米','把长度换成分米，50 分米每 6 分米做一朵。当前余料为 '+(50-6*v)+' 分米。'];
  },'5 米＝50 分米，50÷6＝8 余 2，余 0.2 米不足再做一朵，最多 8 朵。',' 朵','朵数');
  movable('math.pep2b-cash-notes','只用百元纸币怎么付？','灯 215 元，椅子 160 元，一共 375 元。调节百元纸币张数。',3,1,5,1,v=>{
    const x=v*100;
    return [r(v,i=>b(26+i*37,43,34,55,warm,4,ochre,1.2)+txt(43+i*37,76,100,31,ochre,13))+meter(26,112,182,v,5)+l(162.5,107,162.5,133,ink,2),
      '需付 375 元','付出 '+x+' 元',x<375?'差 '+(375-x)+' 元':'找回 '+(x-375)+' 元',x<375?'不足':x===400?'刚好最少':'还可少付','下方刻度标出总价。3 张只有 300 元，不够付清。4 张能付清并找回零钱。'];
  },'215＋160＝375，至少付 4 张百元纸币，找回 25 元。',' 张','百元纸币');
  movable('math.round-a-minimum-daily-plan-up-when-a-deadline-leaves-a-remainder','六天能整理完 50 张书签吗？','每天最多整理相同张数，改变这个上限，看总容量能否达到 50 张。',7,5,12,1,v=>{
    const z=6*v;
    return [r(6,i=>b(28+30*i,125-v*7,23,v*7,pales[i%2],2,palette[i%2])+note(39+30*i,140,i+1))+l(23,125-50*7/6,211,125-50*7/6,orange,2,'4 2'),
      '每天上限 '+v,'六天 '+z,z<50?'差 '+(50-z):'富余 '+(z-50),z<50?'不够':'能完成','虚线表示平均每天需要完成的数量。书签按整张计，上限必须让六天合计达到 50。'];
  },'每天最多 8 张时只能整理 48 张。上限至少 9 张，如前五天各 9 张，最后一天 5 张。',' 张','每日上限');
  movable('math.strict-fit-equality','乘积必须严格小于 120','每块代表 24，调节块数，比较与 120 的关系。',3,0,6,1,v=>[
    r(6,i=>b(25+31*i,59,29,39,i<v?pales[i%2]:ice,2,ink)+txt(39+31*i,84,24,25,ink,13))+l(179,42,179,115,orange,2.5)+note(179,132,'120')+handle([25+31*v,59],31),
    '每块 24','共 '+24*v,24*v+rel(24*v,120)+'120',v<5?'满足':'不满足','5 个 24 刚好是 120。严格小于不包括相等，向左退一格再比较。'
  ],'4×24＝96＜120，5×24＝120。最大整数是 4。','','块数');
  inspect('math.smallest-whole-item-exchange','书签换贴纸，怎样保持两边都是整张？','按 8 张书签换 12 张贴纸的比例，同时缩小两边。',['8 张','4 张','2 张','1 张'],v=>{
    const n=8/2**v,z=n*1.5;
    return [r(n,i=>b(30+15*i,32,11,34,mint,2,jade))+r(Math.floor(z),i=>sq(30+15*i,91,12,sky,blue))+(v===3?b(45,91,6,12,warm,0,ochre):''),
      '书签 '+n+' 张','贴纸 '+z+' 张','比为 2∶3',v===3?'出现半张':'均为整张','书签与贴纸数量始终成比例。若只交 1 张，应该得到 1.5 张贴纸，违反不能拆开的要求。'];
  },'8∶12＝2∶3，至少 2 张书签换 3 张贴纸。');


  const bundles=(id,title,task,n,k,z,box,unit,why,bonus=false)=>movable(id,title,task+' 改变大组数，核对小组和总数。',n-1,1,n,1,v=>{
    const w=184/n,h=91/k;
    return [r(n,i=>tap(0,i+1,b(26+i*w,29,w-3,98,i<v?mint:ice,5,i<v?jade:ink)+r(k,j=>b(30+i*w,33+j*h,w-11,h-2,i<v?paper:ice,2,'#a2c5c3')+
      (i<v?txt(24+w*(i+.5),33+(j+.5)*h+4,z,w-10,blue,Math.min(12,h-2)):'')))),
      v+' 个大组','每组 '+k+box,'合计 '+v*k+box,'共 '+v*k*z+unit,'每个框中有 '+k+box+'，每'+box+' '+z+unit+'。'+(bonus?'本图只统计增加部分。':'')+'当前共有 '+v*k+' 个小组。'];
  },why,' 组','大组数');
  bundles('math.replace-two-successive-equal-partitions-with-one-combined-group-count','48 枚棋子平均装到多少小盒？','4 队各有 3 个小盒。把 4 队所有小盒合在一起数，格内数字表示每盒棋子数。',4,3,4,'盒','枚','一共 4×3＝12 个小盒，48÷(4×3)＝4 枚。');
  bundles('math.bnu-three-lower-grouped-drinks','三箱饮品，一共有多少瓶？','每箱有 6 提，每提有 4 瓶，每个大框为一箱。',3,6,4,'提','瓶','3×6×4＝72 瓶。');
  bundles('math.bnu-three-lower-shelf-split','240 册书，层签上写多少？','每个大框是一个书架，共 3 架，每架 4 层，层内标出均分的册数。',3,4,20,'层','册','共有 3×4＝12 层，每层为 240÷12＝20 册。');
  bundles('math.row-versus-group-growth','每行添两人，四队一共添多少？','每队 3 行，格内数字记录该行新增人数。',4,3,2,'行','人','新增人数为 4×3×2＝24。',true);
  const triple=(id,title,q,lo,hi,n,f,a,label,unit,why,extra='')=>movable(id,title,q+' 让橙色部分与各组数量合成总量。',n,lo,hi,1,v=>{
    const total=v*f+a,s=177/(hi*f+a);
    return [b(28,57,177,44,ice,2,'#a1bfbb')+(a?b(28,57,a*s,44,warm,0,ochre,1):'')+r(v,i=>b(28+(a+i*f)*s,57,f*s,44,pales[i%2],0,palette[i%2],1.3)+txt(28+(a+(i+.5)*f)*s,84,f,Math.max(10,f*s-2)))+
      handle([28+total*s,104],f*s),'每组 '+f,'完整 '+v+' 组','另有 '+a,'共 '+total+unit,
      f+'×'+v+'＋'+a+'＝'+total+unit+'。'+extra];
  },why,'',label);
  triple('math.bnu-three-upper-wheel-spares','备用轮要乘车数吗？','每辆车需要 4 个轮，5 辆都装好以后只留 2 个备用。',1,6,3,4,2,'车数','个','5×4＋2＝22 个车轮。','备用轮只有一份。');
  triple('math.bnu-four-lower-reverse-order','整理了几天才能达到 41 本？','每天整理 6 本，开始前已整理 5 本。调到 41 本。',1,8,4,6,5,'天数','本','先扣除原先 5 本，(41−5)÷6＝6 天。');
  const compareRows=(id,title,task,k1,n1,k2,n2,nameA,nameB,per,why,mode='sum')=>movable(id,title,task+' 上方固定，逐组增加下方的数量。',Math.max(0,n2-1),0,n2,1,v=>{
    const a=k1*n1,q=k2*v,s=181/Math.max(a,k2*n2),lane=(y,n,k,c,j)=>r(n,i=>b(27+i*k*s,y,k*s,24,c,0,j,1.2)+txt(27+(i+.5)*k*s,y+17,k,k*s-3,j,13));
    return [lane(38,n1,k1,mint,jade)+lane(91,v,k2,sky,blue)+handle([27+s*q,118],s*k2)+note(117,29,nameA)+note(117,84,nameB),
      nameA+' '+a,nameB+' '+q,mode==='sum'?'合计 '+(a+q):'相差 '+Math.abs(a-q),per,
      nameA+'有 '+n1+'×'+k1+'＝'+a+per+'，'+nameB+'有 '+v+'×'+k2+'＝'+q+per+'。'+(mode==='sum'?'合并两组求总数。':'长条以相同尺度比较数量。')];
  },why,' 组','下方组数');
  compareRows('math.split-key-colours-by-group','花盆怎样分两次计算？','红花 4 排，每排 6 盆。白花 2 排，每排 7 盆。',6,4,7,2,'红花','白花','盆','4×6＋2×7＝38 盆。');
  compareRows('math.choose-operation-by-question','两个伙伴的糖要合起来','小熊有 5 块，小兔有 3 块。每个色块内的数字为糖块数。',5,1,3,1,'小熊','小兔','块','合并两人已有的糖，用 5＋3＝8 块。');
  compareRows('math.compare-capacity-two-layouts','哪一区的座位多？','甲区 4 排每排 13 个，乙区 6 排每排 9 个。',13,4,9,6,'甲区','乙区','个','甲区 52 个，乙区 54 个，乙区多 2 个。','diff');
  compareRows('math.compare-two-whole-group-counts-using-the-same-group-size','红扣子和蓝扣子能装几袋？','红扣子 48 粒，蓝扣子 32 粒，每袋都装 8 粒，图中一格为一袋。',8,6,8,4,'红扣','蓝扣','粒','48÷8＝6，32÷8＝4，红扣比蓝扣多 2 袋。','diff');
  compareRows('math.bundle-shared-portions-before-checking-person-and-item-totals','独立作业和合作作业怎样合计？','独立 4 人每人 2 张，合作 6 人每 3 人一组共用 1 张，需分两组。',2,4,1,2,'独立','合作','张','4×2＋6÷3＝10 张。');
  compareRows('math.recover-group-average-residual','总量 14 千克，乙组人均多少？','甲组 4 人，每人平均 1.5 千克。乙组 5 人均分其余的 8 千克，每格标出人均数。',1.5,4,1.6,5,'甲组','乙组','千克','(14−4×1.5)÷5＝1.6 千克。');
  const factorBars=(id,title,q,base,max,start,ref,other,units,why,extra=0,step=1)=>movable(id,title,q+' 拖动蓝条，比较同一个单位量的不同倍数。',start,step,max,step,v=>{
    const s=179/(base*max+extra),value=fmt(base*v),full=fmt(value+extra);
    return [b(27,41,base*s,21,mint,0,jade,1.4)+b(27,89,s*value,21,sky,0,blue,1.4)+
      (extra?b(27+s*value,89,extra*s,21,warm,0,ochre,1.4):'')+
      r(Math.floor(max),j=>l(27+(j+1)*base*s,65,27+(j+1)*base*s,120,ink,1,'3 2'))+handle([27+value*s,99],s*base)+note(118,32,ref)+note(118,81,other),
      '一份 '+base,'蓝条 '+v+' 倍',extra?'另加 '+extra:'相差 '+fmt(Math.abs(value-base)),'合计 '+full+units,
      '把'+ref+'的 '+base+units+' 作为一份。'+other+'对应 '+base+'×'+v+(extra?'＋'+extra:'')+'＝'+full+units+'。'];
  },why,' 倍','蓝条');
  factorBars('math.multiplicative-comparison-unit-group','红排相当于几个蓝排？','上条代表蓝排 3 块，下条代表红排。把下条调到 6 块。',3,4,1,'蓝排','红排','块','6÷3＝2，红排是蓝排的 2 倍。');
  factorBars('math.pep2b-how-many-times','小鸟只数和鹅的只数相比','鹅有 3 只，调节下条到小鸟的 12 只。',3,5,2,'鹅','小鸟','只','12 只鸟相当于 4 份 3 只，12÷3＝4。');
  factorBars('math.pep2b-ratio-unknown','蜻蜓是蝴蝶的几倍？','蝴蝶 5 只，蜻蜓 15 只。把下方数量调到 15。',5,5,2,'蝴蝶','蜻蜓','只','15÷5＝3，蜻蜓是蝴蝶的 3 倍。');
  factorBars('math.pep3a-times-change','纸鱼从头到尾排多长？','每张鱼形纸片长 7 厘米，将下条调到模型的 42 厘米。',7,7,4,'一张鱼形纸','纸片队列','厘米','42÷7＝6，需要 6 张鱼形纸片。');
  factorBars('math.keep-the-middle-quantity-in-a-difference-then-multiple-chain','先求蓝盒，再求黄盒','红盒 9 颗，蓝盒少 2 颗，所以上条是 7 颗。黄盒是蓝盒的 3 倍。',7,4,2,'蓝盒','黄盒','颗','先算蓝盒 9−2，再乘 3，(9−2)×3＝21 颗。');
  factorBars('math.pep5a-beyond-times','比 1.6 倍还长的一段','甲桥 2.5 千米，乙桥比甲的 1.6 倍多 0.4 千米，橙条始终为这 0.4 千米。',2.5,2,1.2,'甲桥','乙桥','千米','2.5×1.6＋0.4＝4.4 千米。',.4,.1);
  factorBars('math.decimal-times-more-total','本月多出的部分是哪一段？','上月 20 千克，本月是它的 1.4 倍。观察两条的差。',20,2,1.2,'上月','本月','千克','本月 20×1.4＝28 千克，多出 28−20＝8 千克。',0,.1);
  factorBars('math.restore-decimal-factor-base','一倍半对应 18 千克，一份呢？','示例把一份取作 12 千克。调到 1.5 倍，核对大箱重量是否为 18 千克。',12,2,1,'小箱','大箱','千克','由小箱×1.5＝18 得小箱为 18÷1.5＝12 千克。',0,.1);
  movable('math.recompute-an-age-multiple-when-both-ages-change','年龄同时增加，年龄差怎样变？','同一天哥哥 12 周岁，妹妹 6 周岁。调到两人都长满 2 岁后。',1,0,5,1,v=>[
    r(2,i=>r((i?6:12)+v,j=>b(25+j*11,37+52*i,11,26,j>=(i?6:12)?warm:pales[i],0,ink,1))),
    '哥哥 '+(12+v),'妹妹 '+(6+v),'同增 '+v,'相差 6 岁','橙色部分是两人一起增加的年龄，差为 ('+(12+v)+'−'+(6+v)+')＝6。'
  ],'哥哥 14 岁，妹妹 8 岁，差仍为 6 岁。',' 年','经过');
  movable('math.pep2b-drawing-check','三倍的目标还差几个圆？','上排 5 个圆，下排目标为上排的 3 倍。把下排已画数调到 13。',9,0,15,1,v=>[
    r(5,i=>d(35+12*i,47,5,jade))+r(15,i=>tap(0,i+1,d(35+12*i,99,5,i<v?blue:ice,blue,1)))+r(3,i=>b(29+60*i,89,60,20,'none',3,ink,1)),
    '上排 5','下排目标 15','已画 '+v,'还缺 '+(15-v),'下排每框可以排 5 个圆。三个框全满为 15 个，还要补 '+(15-v)+' 个。'
  ],'5×3−13＝2，还缺 2 个圆。',' 个','已画');
  movable('math.pep2b-chained','只求中格，需要用下格条件吗？','上格 3 本，中格是上格的 4 倍，下格是中格的 2 倍。改变中格倍数。',3,1,4,1,v=>[
    [1,v,2*v].map((n,i)=>r(n,j=>b(29+22*j,26+39*i,21,26,pales[i],2,palette[i])+txt(39+22*j,44+39*i,3,18,palette[i]))).join(''),
    '上格 3','中格 '+3*v,'下格 '+6*v,'每块 3 本','只用上格的本数乘中格的倍数即可。下格数量在此基础上继续加倍。'
  ],'中格 3×4＝12 本。',' 倍','中格倍数');
  movable('math.combine-multiple-and-one-set','两种花合在一起有几份？','把红花 8 朵当作 1 份，黄花是红花的 4 倍。',2,1,4,1,v=>[
    r(1+v,i=>r(8,j=>symbol('flower',36+j*23,34+i*22,16,i?gold:coral))),
    '红花 1 份','黄花 '+v+' 份','共有 '+(v+1)+' 份','共 '+8*(v+1)+' 朵','每行 8 朵。合计份数要把作为一份的红花也算上。'
  ],'1＋4＝5，两种花合计 5 份。',' 份','黄花');
  movable('math.bnu-five-lower-equal-bundles','水粉和版画共占几份？','版画为 1 份，水粉画为 3 份，调节每份数量使总数为 96。',20,12,30,1,v=>[
    r(4,i=>b(25,25+27*i,6*v,23,i?mint:sky,0,i?jade:blue)+txt(27+3*v,42+27*i,(i?'水粉 ':'版画 ')+v,6*v-3,ink,13))+handle([25+6*v,36],6),
    '版画 1 份','水粉 '+3*v,'合计 '+4*v,'目标 96','4 份中每份 '+v+' 幅，版画正好占其中一份。'
  ],'版画为 96÷(1＋3)＝24 幅。',' 幅','每份');
  movable('math.compare-batch-multipliers','两种颜色是否都放大了同样的倍数？','小样有黄 4 份、蓝 6 份。调整大样，检查是否能同时得到黄 10 份、蓝 15 份。',1.5,1,3,.5,v=>[
    r(2,i=>r(2,j=>b(28,23+61*i+22*j,10*(j?6:4)*(i?v:1),18,j?sky:gold,1,j?blue:ochre)+txt(28+5*(j?6:4)*(i?v:1),37+61*i+22*j,(j?6:4)*(i?v:1),31,ink,12))),
    '黄 '+4*v+'÷4','蓝 '+6*v+'÷6','倍数 '+v,'同比例','上下两组分别代表小样和大样。同一种颜色的大样用量除以小样用量，才是它自己的放大倍数。'
  ],'比较同种颜色，10∶4＝15∶6，两个倍数均为 2.5。',' 倍','放大');
  movable('math.divisible-larger-lcm','最早在哪个倍数相遇？','上方刻度每 9 一格，下方每 36 一格。从第一个正倍数向右找。',2,1,8,1,v=>{
    const x=31+22*v;
    return [l(31,51,207,51)+l(31,104,207,104)+r(9,i=>mark([31+22*i,51],jade,4))+r(3,i=>mark([31+88*i,104],blue,5)+note(31+88*i,127,36*i))+
      l(x,34,x,115,orange,2)+handle([x,78],22),
      '9 × '+v,'得到 '+9*v,v%4?'不是 36 的倍数':'也是 36 的倍数',v===4?'第一个正公倍数':'比较刻度','36 本身是 9 的倍数，而小于 36 的正数都不是 36 的正倍数。'];
  },'9 和 36 的最小公倍数为 36。','','9 的倍数');
  movable('math.pep3a-group-base','每盘两种饼要先合起来','每盘 5 个圆饼、3 个方饼，逐盘放好 6 盘。',3,1,6,1,v=>[
    groupGrid(6,(x,y,w,h,i)=>tap(0,i+1,b(x-w/2,y-h/2,w,h,ice,6,jade)+(i<v?r(8,j=>j<5?d(x-20+10*j,y-8,4,gold,ochre):sq(x-14+(j-5)*10,y+3,8,warm,ochre)):''))),
    '每盘 5＋3','已有 '+v+' 盘','共 '+v*8+' 个','每盘 8 个','每盘圆饼和方饼合计 8 个，按盘数乘 8。'
  ],'一共 (5＋3)×6＝48 个。',' 盘','已放');
  movable('math.pep2b-jump-size','36 厘米平分为六段','6 段等长豆荚首尾相接正好与豆角一样长。拖动右端让总长达到 36 厘米。',4,2,8,1,v=>[
    b(25,39,144,21,mint,9,jade)+note(97,31,'36 厘米')+r(6,i=>b(25+i*4*v,88,4*v,20,grass,7,jade))+handle([25+24*v,98],24),
    '每段 '+v,'共有 6 段','总长 '+6*v,'相差 '+Math.abs(36-6*v),'每段一样长。6 段相加等于整根豆角的长度时，每段为全长的六分之一。'
  ],'36÷6＝6 厘米。',' 厘米','单段');
  repeated('math.sh54-2a-two-repeated-sums','三个相同的数怎样写？','把 3×7 看作 3 份，每份有 7 个。按框相加。',3,7,'份','个','dot','三个 7 相加的写法是 7＋7＋7。');
  movable('math.sh54-2b-convert-pieces-to-packs-before-combining','散张扎成包后，再与旧包合计','原有 6 包卡片，另有 20 张，每 5 张新扎一包。',2,0,4,1,v=>[
    baskets(10,5,6+v,'paper',false),'原有 6 包','新扎 '+v+' 包','尚余 '+(20-5*v)+' 张','合计 '+(6+v)+' 包','每新增一包，散张减少 5。图中原有包也以每包 5 张示意，计算只用原包数。'
  ],'20÷5＝4 包，合并原有 6 包，共 10 包。',' 包','新扎');
  movable('math.album-reserved-page','题签页能放照片吗？','每本相册 12 页，橙色题签页不放照片。其余每页可放 4 张，检查 3 本。',2,1,3,1,v=>[
    r(v,i=>r(12,j=>b(27+15*j,28+36*i,14,27,j?mint:warm,2,j?jade:ochre)+txt(34+15*j,46+36*i,j?4:0,13,ink,12))),
    '共 '+12*v+' 页','题签 '+v+' 页','可用 '+11*v+' 页','可放 '+44*v+' 张','每本相册都要留出一页题签，余下 11 页，合计 '+(11*v)+' 页用于放照片。'
  ],'3×(12−1)×4＝132 张。',' 本','相册');
  movable('math.jj4a-table-rate','每棵树的估计产量怎样得到？','8 棵树共收 416 千克。按每棵相同估计，将树的数量调到 13。',8,4,13,1,v=>[
    r(v,i=>tree(36+i%7*26,66+Math.floor(i/7)*56,.76)),'8 棵 416','每棵 52','现有 '+v+' 棵','估计 '+v*52+' 千克','先求单棵 416÷8＝52 千克。每增加一棵，总量按相同的单棵产量增加。'
  ],'13×52＝676，估计收果 676 千克。',' 棵','树量');


  inspect('math.recover-a-two-digit-dividend-after-its-digits-were-reversed','商为 3 的是原题吗？','看反后的被除数除以 9 得 3。先恢复看反的数，再交换十位和个位。',['看反后','换回原位'],v=>{
    const x=v?72:27;
    return [r(2,i=>b(47+i*78,42,65,61,pales[i],7,palette[i],1.5)+note(79+i*78,33,i?'个位':'十位')+txt(79+i*78,82,String(x)[i],45,palette[i],27))+
      txt(118,127,x+' ÷ 9 ＝ '+x/9,150),v?'原题':'看反的题','除数 9','商 '+x/9,'被除数 '+x,'先按错误读数还原 9×3＝27。原来十位和个位互换后才读成 27。'];
  },'看反后是 27，原来的被除数是 72。');
  movable('math.restore-a-multiplication-table-fragment-from-neighboring-product-differences','一列中相邻两格的差来自哪里？','截出乘法表中第 3、4 行的两列，左右移动，找出右列为 18、24 的位置。',5,2,9,1,v=>[
    r(2,i=>note(104+59*i,35,'第'+(v-1+i)+'列')+note(50,70+i*42,'第'+(3+i)+'行'))+r(4,i=>{
      const x=76+i%2*59,y=43+42*Math.floor(i/2);return b(x,y,57,40,i%2?mint:ice,3,ink,1.4)+txt(x+28,y+26,(v-1+i%2)*(3+Math.floor(i/2)),44);
    }),'右列列号 '+v,'右上 '+3*v,'右下 '+4*v,'相差 '+v,'同一列的行号增加 1，积就增加一个列号。因此只用相邻两行的差就能求出列号。'
  ],'24−18＝6。所以右列是第 6 列，3×6＝18，4×6＝24。','','右列列号');
  movable('math.grow-seven-table-by-a-row','中间空了两行，要补多少圆点？','每行 7 个，共 5 行。第 2、3 行暂未贴，逐行补齐。',0,0,2,1,v=>[
    grid(45,26,21,7,5,(x,y,i,a,u,s)=>d(x+10,y+10,7,u===1||u===2?u<=v?gold:ice:blue,u===1||u===2?ochre:blue,1.3)),
    '应贴 35 个','原有 21 个','补上 '+v*7+' 个','还缺 '+(14-v*7)+' 个','两个空行每行都需要 7 个。已补的圆点用金色标出。'
  ],'缺少两整行，一共要补 7×2＝14 个。',' 行','补上');
  movable('math.nine-times-as-ten-minus-groups','按十颗一盒算，多出来的在哪里？','每盒实际 9 颗，4 盒都先放 10 颗。逐盒拿走多算的一颗。',0,0,4,1,v=>[
    groupGrid(4,(x,y,w,h,i)=>tap(0,i+1,b(x-w/2,y-h/2,w,h,ice,5,ink)+r(10,j=>d(x-32+16*(j%5),y-10+20*Math.floor(j/5),6,j<9?jade:i<v?paper:orange,j<9?jade:ochre,1)))),
    '估作 40','取下 '+v,'现有 '+(40-v),'实际共 36','每个橙色珠子代表每盒多算的一颗。每盒减 1，一共要减 4。'
  ],'每盒多算 10−9＝1 颗，4 盒多算 4 颗。',' 盒','已修正');
  inspect('math.count-extra-swapped-facts','交换乘数后，哪些卡片需要新写？','逐张翻转 5×5、5×6、5×7，将原卡和交换后的算式对照。',['第一张','第二张','第三张'],v=>[
    r(3,i=>b(29+61*i,31,56,37,v===i?gold:ice,5,ink)+txt(57+61*i,55,'5×'+(5+i),48)+(i<=v?b(29+61*i,89,56,37,i?mint:ice,5,jade)+txt(57+61*i,113,(5+i)+'×5',48):'')),
    '交换乘数','积为 '+5*(v+5),v?'出现新算式':'与原式相同','累计新增 '+v,'交换两个乘数，积不变。两个乘数相同时，交换前后是同一张卡。'
  ],'5×5 无需重复。另写 6×5、7×5 两张。');
  movable('math.bnu-two-upper-seat-limit','游览车里的座位够吗？','四辆车，每辆有 8 个乘客座。让 28 人依次入座，空座用轮廓表示。',22,0,32,1,v=>[
    groupGrid(4,(x,y,w,h,i)=>b(x-w/2,y-h/2,w,h,ice,6,ink)+r(8,j=>{
      const X=x-31+20*(j%4),Y=y-10+19*Math.floor(j/4);return tap(0,8*i+j+1,sq(X-7,Y-7,14,8*i+j<v?mint:paper,jade,1)+(8*i+j<v?symbol('person',X,Y,12):''));
    })),'座位 32','入座 '+v,'空 '+(32-v),'按 8 座一车','用座位总数 4×8 减去已经入座的人数，剩下空座 '+(32-v)+' 个。'
  ],'四辆车有 32 个乘客座，安排 28 人后空 4 个座位。',' 人','乘客');
  const partCompare=(id,title,q)=>movable(id,title,q+' 上下两条一样长。上条等分 4 份，调节下条，让它等分成 6 份。',4,2,8,1,v=>{
    const strip=(n,y,c)=>r(n,i=>b(29+178*i/n,y,178/n,30,i?ice:c,0,ink,1.3));
    return [strip(4,34,mint)+strip(v,94,sky)+l(73.5,27,73.5,132,orange,1.6,'3 3'),
      '一张纸相同大小','取 1/4','取 1/'+v,'1/4 '+rel(1/4,1/v)+' 1/'+v,'当整张大小相同时，平均分的份数越多，每份占的面积越小。两条都只取左边的一份。'];
  },'同样大小的两张纸各取一份，1/4 大于 1/6。',' 份','下条等分数');
  partCompare('math.fraction-unit-compare-same-whole','四分之一和六分之一哪份大？','把两张纸的左边缘对齐。');
  partCompare('math.unequal-wholes-single-share','彩纸等分后各取一份','试着让蓝色色块比绿色更窄。');
  movable('math.pep3a-equal-share','分月饼，分母表示什么？','平均分给 4 人，一人一块。调节均分块数，留下橙色一块。',3,2,8,1,v=>[
    r(v,i=>arcPath(centre,52,360*i/v-90,360*(i+1)/v-90,i?sun:orange,0,true)+seg(centre,orb(360*i/v-90,52),ochre,1.5))+d(118,78,52,'none',ochre,2),
    '平分 '+v+' 份','拿 1 份','占 1/'+v,'分母 '+v,'整个饼被平均切成几份，分母就写几。每块所占份数为 1。'
  ],'平均分给 4 人，每块占 1/4，分母是 4。',' 份','均分');
  movable('math.pep3a-partition-choice','第一行乘五，什么时候才成立？','首行 4 个，一共 5 行。单独改变末行，看能否直接按首行的数量乘 5。',2,1,6,1,v=>[
    r(5,i=>r(i===4?v:4,j=>symbol('fruit',52+26*j,33+22*i,20)))+handle([63+26*(v-1),121],26),
    '首行 4 个','预计 4×5＝20','实际 '+(16+v),v===4?'每行一样多':'末行不同','前四行各有 4 个。末行有 '+v+' 个，实际数为 16＋'+v+'＝'+(16+v)+'。'
  ],'先确认每行都一样多，再用每行数量乘行数。',' 个','末行');
  movable('math.recover-an-unchanged-factor-from-a-counting-error','少登记的三箱各有几本？','24 箱书登记成 21 箱。调节每箱的册数，找出漏记 36 本的情形。',9,5,15,1,v=>[
    grid(29,30,22,8,3,(x,y,i)=>sq(x,y,21,i<21?ice:warm,i<21?blue:ochre)+txt(x+10.5,y+15,v,18,ink,11))+
      note(118,122,'每格代表 1 箱'),'实际 '+v*24,'已记 '+v*21,'相差 '+v*3,'漏记 3 箱','橙色的三箱是漏记的部分。每箱相同，所以用漏记总量除以 3 就是每箱书的本数。'
  ],'24−21＝3 箱，每箱 36÷3＝12 本。',' 本','每箱');
  movable('math.product-target-partly-made','彩旗还有多少面没做好？','每串 20 面，计划 5 串。把已完成数调到 68。每串单独排一行。',56,0,100,1,v=>[
    r(5,i=>l(25,29+22*i,211,29+22*i)+r(20,j=>tap(0,20*i+j+1,at(27+j*9.2,30+i*22,p('M0 0H8L4 14Z',i*20+j<v?palette[i%4]:ice,'#a1b6b9',.6))))),
    '每串 20','5 串 100','完成 '+v,'还差 '+(100-v),'彩色为已经做好的，空白为还要做的部分。计划总数减去已完成数，得 '+(100-v)+' 面。'
  ],'5×20−68＝32 面。',' 面','已完成');
  inspect('math.pep3a-factor-table','每箱从四十变为四百，六箱怎样变？','两行订购箱数相同。检查第二行数量时，比较每箱大小。',['四十','四百'],v=>[
    baskets(6,v?400:40,6,'chip',false),v?'每箱 400':'每箱 40','箱数 6',v?'共 2400':'共 240',v?'是第一行 10 倍':'第一行','每箱的数量变为原来的 10 倍，箱数没变，总数也变为原来的 10 倍。'
  ],'第二行是 400×6＝2400。');
  const checkFactor=(id,title,q,a,b,start,why,how)=>movable(id,title,q+' 调整每一份的数量，观察乘积和原总数何时相等。',start,b-5,b+5,1,v=>{
    const n=a*v,total=a*b;
    return [baskets(a,v,a,'ball',false),a+' 份','每份 '+v,'乘积 '+n,n+rel(n,total)+total,how+' 现在 '+a+'×'+v+'＝'+n+'，相差 '+Math.abs(total-n)+'。'];
  },why,'','每份数');
  checkFactor('math.recover-a-nonzero-divisor-using-dividend-and-quotient','468÷□＝12，除数是多少？','把商 12 作为组数，每份数字都是待求的除数。',12,39,36,'除数×12＝468，除数为 468÷12＝39。','除数与商相乘应等于被除数。');
  checkFactor('math.jj4a-reflect','用乘法检验 448÷28＝16','将 16 份的每份数量调到 28，检查能否得到被除数。',16,28,25,'28×16＝448，除数乘商等于被除数，原式成立。','整除时，商乘除数可还原总量。');
  movable('math.find-several-parts-of-a-jin-under-different-liang-standards','按旧制卡片，半斤占几格？','只按题卡中的约定，1 斤为 16 两。拖到一半位置。',5,0,16,1,v=>[
    r(16,i=>b(30+i*11,55,11,46,i<v?mint:ice,0,ink,.9))+l(118,35,118,111,orange,2.2)+note(118,28,'半斤')+handle([30+v*11,101],11),
    '卡片 16 两','已取 '+v+' 两','剩余 '+(16-v)+' 两','占 '+fraction(v,16),'橙色标记把 16 个相等的单位格分成两半。这里专指题中给出的旧制换算。'
  ],'按卡片的十六两制，半斤是 16÷2＝8 两。',' 两','取出');
  movable('math.reverse-quantity-formula-by-meaning','从玩具总数求层数','举例每层 b＝6 个，总数 T＝30 个。改变层数 n，检查 n 乘 b 能否还原 T。',3,1,6,1,v=>[
    r(v,i=>b(33,126-i*18,170,4,warm,1,ochre)+r(6,j=>symbol('ball',47+28*j,118-i*18,15,palette[i%2]))),
    'b＝6','n＝'+v,'bn＝'+6*v,'目标 T＝30','每一层都摆 b 个，n 层合计 bn 个。把总数 T 除以每层数量 b 就得到层数。'
  ],'b 大于 0 时，n＝T÷b。示例中 30÷6＝5 层。',' 层','层数');
  const compareShare=(id,title,task,n,first,last,why,obj)=>inspect(id,title,task,['第一轮','第二轮'],v=>{
    const u=v?last:first;
    return [baskets(n,u/n,n,'paper',false),'共有 '+u+obj,'平均 '+n+' 份','每份 '+u/n+obj,'各占 1/'+n,'每人得到的数量从 '+first/n+obj+' 变为 '+last/n+obj+'，每人所占比例仍为 1/'+n+'。'];
  },why);
  compareShare('math.quotient-share-or-scale','每人比原来多分多少？','36 支与 72 支笔，分别平均分给 6 人。一框为一人的笔数。',6,36,72,'72÷6−36÷6＝6，每人多 6 支。','支');
  compareShare('math.equal-people-changing-stock','每人拿得多，份额也会变吗？','两轮分别有 12 张、18 张，每次都平均分给 3 人。',3,12,18,'两轮各占本轮总数的 1/3，数量从 4 张变为 6 张。','张');
  movable('math.bnu-five-lower-share-parts','四分之三米再平均给三人','整条参考线为 1 米。前三段是可用丝带，每段为 1/4 米，逐段分给 3 人。',1,1,3,1,v=>[
    r(4,i=>b(28+i*45,56,45,43,i===3?ice:i<v?pales[i]:paper,0,ink,1.4)+(i<v?txt(50+i*45,82,'1/4',40):''))+dim([28,106],[163,106],'可用 3/4 米',jade,-21),
    '可用 3 段','分给 '+v+' 人','已分 '+fraction(v,4)+' 米','每人 1/4 米','3/4 米由三个 1/4 米组成，平均分给 3 人，每人拿其中一段。'
  ],'3/4÷3＝1/4，每人分得 1/4 米。',' 人','已分');
  movable('math.shared-reduction-per-item','四本同价画册，每本多少钱？','4 本共付 45 元。每本先取 11 元，再将剩下的 1 元均分给四本。',1,0,4,1,v=>[
    r(4,i=>b(29+45*i,41,40,67,i<v?mint:ice,4,jade,1.2)+txt(49+45*i,78,i<v?'11.25':'11',36,ink,12)),
    '先付 44 元','每本加 0.25','总计 '+(44+v*.25),'剩 '+fmt(1-v*.25),'每本 11 元时合计 44 元。每加一份 0.25 元，余量就减少一份，直到四本价钱相同且合为 45 元。'
  ],'45÷4＝11.25 元，每本 11 元 2 角 5 分。',' 本','补齐尾款');
  const regroupTens=(id,title,q,tens,ones,unit,why)=>inspect(id,title,q+' 从较高一位换到下一位，再合并原有的散数。',['看余量','换成小单位','合并'],v=>{
    const n=tens*10+ones;
    return [b(30,28,176,50,mint,4,jade)+r(v?9:0,i=>l(30+17.6*(i+1),28,30+17.6*(i+1),78,teal,1))+
      (v?r(10,i=>txt(39+17.6*i,58,tens,16,ink,11)):txt(118,58,tens+' 个大单位',155))+r(ones,i=>bead(49+i*18,106,6,v===2?grass:gold))+
      (v===2?b(23,20,190,105,'none',6,blue,1.8):''),'余 '+tens+' 个大单位','折合 '+10*tens,'另有 '+ones,'合计 '+n,'每个大单位换成十个小单位。'+tens+'×10＋'+ones+'＝'+n+'，小单位为'+unit+'。'];
  },why);
  regroupTens('math.bnu-three-lower-bundle-ten','十位的一捆要换成多少本？','一捆 10 本，另有散放的 8 本。',1,8,'本','1 个十和 8 个一合计为 18 本。');
  regroupTens('math.jj4a-two-stage','845÷32，落下个位后用多少继续除？','84 个十先分掉 64 个十，还剩 20 个十，个位上为 5。',20,5,'一','20 个十是 200 个一，合并个位上的 5，接着用 205 除以 32。');
  regroupTens('math.pep5a-split-units','5.6 平均分成四份，整数余量怎样处理？','5 个一分给 4 份后余 1 个一，另有 6 个十分之一。',1,6,'十分之一','1 个一可换为 10 个十分之一，合计 16 个十分之一。');
  inspect('math.locate-the-first-quotient-digit-after-an-insufficient-leading-place','248÷4，首个非零商从哪一位写？','将 2 个百换成 20 个十，再合并 4 个十。',['看百位','换十位','平均分'],v=>[
    v===2?baskets(4,6,4,'chip',false):r(v?24:2,i=>v?b(33+i%8*22,35+31*Math.floor(i/8),16,23,i<20?mint:warm,2,jade):sq(31+94*i,43,77,mint,jade,1.5)+txt(69+94*i,86,'100',60)),
    '除数 4',v?'24 个十':'2 个百',v===2?'每份 6 个十':'先分够大的单位',v===2?'首位写在十位':'个位 8 暂留','2 个百不够让每份分到一个百。换成十后，用 24 个十平均分给 4 份，每份 6 个十。'
  ],'第一个非零商 6 应写在十位，余下的 8 个一平均分得 2，最终商 62。');
  const scaledRemainder=(id,title,q,total,base,why)=>inspect(id,title,q,['同时缩小','还原原式'],v=>{
    const s=v?1:10,n=Math.floor(total/base),z=total%base;
    return [r(n,i=>b(28+180*base/total*i,49,180*base/total,55,pales[i%2],1,palette[i%2])+txt(28+180*base/total*(i+.5),81,base/s,180*base/total-1,ink,12))+
      b(208-180*z/total,49,180*z/total,55,warm,0,ochre)+note(188,123,'余 '+z/s),
      total/s+'÷'+base/s,'商 '+n,'余 '+z/s,v?'原单位':'以十为单位','缩小前后商不变。把一份的大小还原到原单位时，橙色余数也要一起乘 10。'];
  },why);
  scaledRemainder('math.division-remainder-scaling-justify-back','37÷6 的余 1 对应原式多少？','370 与 60 同时除以 10，比较两幅图的橙色余量。',370,60,'370＝60×6＋10，原式余数为 10。');
  scaledRemainder('math.jj4a-check-remainder','写成 13 余 3，错在何处？','940÷70 与 94÷7 对照，用原式检查余数。',940,70,'原式余数为 940−70×13＝30，比写出的 3 多 27。');
  movable('math.bnu-two-lower-repeat-bead','红蓝黄循环中的第十四颗','从第 1 颗红珠开始。拖动到第 14 颗，对照每三颗一组的循环。',8,1,18,1,v=>{
    const i=(v-1)%3;
    return [r(18,j=>{
      const x=37+j%6*32,y=42+36*Math.floor(j/6);return tap(0,j+1,(j%3===0?b(x-15,y-15,94,30,ice,8,'#a8bbb8'):'')+bead(x,y,j===v-1?12:8,[coral,blue,gold][j%3]));
    }),'第 '+v+' 颗','完整周期 '+Math.floor(v/3),'余数 '+v%3,'颜色 '+['红','蓝','黄'][i],'每三颗重复一次，余 1 对应红，余 2 对应蓝，余 0 对应黄。'];
  },'14÷3＝4 余 2，取第五组的第 2 颗，是蓝色。',' 颗','位置');
  movable('math.sh54-2a-remove-two-batches','先发一批，再发第二批','86 张彩纸已发 35 张。调节第二批到 24 张，绿色显示剩余。',14,0,51,1,v=>[
    b(29,59,172,40,mint,0,jade)+b(29,59,70,40,sky,0,blue)+(v?b(99,59,2*v,40,warm,0,ochre):'')+handle([99+2*v,99],2),
    '原有 86','先发 35','又发 '+v,'剩余 '+(51-v),'第一批发完剩 51 张。减去橙色的第二批，余下 '+(51-v)+' 张。'
  ],'86−35−24＝27 张。',' 张','第二批');
  movable('math.bottleneck-mixed-kits','红纸和蓝纸谁先用完？','每套 3 张红纸、2 张蓝纸，现有红纸 21 张、蓝纸 18 张。尝试增加套数。',6,1,9,1,v=>[
    r(2,i=>r(9,j=>b(26+20*j,34+54*i,18,32,j>=v?ice:!i&&j>=7?'none':i?sky:salmon,2,i?blue:coral)+
      txt(35+20*j,55+54*i,!i&&j>=7?'×':i?2:3,16,ink,12))),
    '尝试 '+v+' 套',v<=7?'红余 '+(21-3*v):'红缺 '+(3*v-21),'蓝余 '+(18-2*v),v<=7?'配得齐':'红纸不够','每列为一套。红纸最多供 7 套，蓝纸可供 9 套，必须两种都够才能配齐。'
  ],'21÷3＝7，18÷2＝9。取较小值，最多配 7 套。',' 套','套数');
  movable('math.fixed-block-product-meaning-with-capacity-limit','每辆车要留几个非学生座位？','每辆车 48 座，1 位司机与 2 位带队教师都占座。检查 4 辆车可坐的学生数。',2,1,4,1,v=>[
    groupGrid(4,(x,y,w,h,i)=>tap(0,i+1,b(x-w/2,y-h/2,w,h,ice,4,ink)+r(48,j=>sq(x-33+j%12*5.5,y-13+Math.floor(j/12)*7,4.6,i>=v?paper:j<3?orange:blue,'none')))),
    '每车预留 3','每车学生 45','现有 '+v+' 辆','学生 '+45*v,'每辆车的橙色三个位置都要扣除。每辆留给学生的座位为 48−1−2＝45 个。'
  ],'每辆 45 个学生座，4 辆最多坐 180 名学生。',' 辆','车辆');


  // Money amounts in the market models are counted in whole fen. The
  // formatted yuan value changes only when the displayed unit changes.
  const cent=n=>Math.round(n*100),cash=f=>fmt(f/100)+' 元';
  const moneyCard=(x,y,u,i=0,coin=false,on=false)=>{
    const col=on?jade:blue,w=54;
    return (coin?d(x,y,24,on?gold:ice,ochre,1.8)+d(x,y,20,'none',ochre,1):
      b(x-27,y-20,w,40,on?mint:sky,3,col,1.4)+b(x-23,y-16,46,32,'none',3,col,.8))+
      txt(x,y+5,u,39,ink,14)+(on?d(x+23,y-17,5,orange,ink,1):'');
  };
  const wallet=(id,title,question,items,target,why)=>add(id,title,question+' 点选或取消方框里的钱币，橙点表示已选。',items.map(o=>C(o[2]||o[0],['留在手里','付出'])),(...a)=>{
    const slots=a.slice(0,items.length),total=sum(items.map((o,i)=>o[1]*slots[i])),delta=target-total;
    const g=items.map(([u,n,s,c],i)=>tap(i,1-slots[i],moneyCard(118+(i-(items.length-1)/2)*65,64,u,0,c,slots[i]))).join('')+
      meter(28,111,180,total,target,total>target?orange:jade)+note(118,139,'已用 '+sum(slots)+' 件');
    return [board('目标 '+cash(target),'已付 '+cash(total),!delta?'正好付清':(delta>0?'还差 ':'多给 ')+cash(Math.abs(delta)),'共 '+total/10+' 角',g)+
      band('点选钱币 · '+slots.map((v,i)=>v?items[i][0]:'').filter(Boolean).join(' ＋ '),total===target?jade:ink),
      '所选钱币合计 '+cash(total)+'，目标是 '+cash(target)+'。'+(!delta?'金额刚好相同。':'可再调节所选组合。'),why];
  });
  wallet('math.build-an-exact-payment-using-a-finite-wallet','书签六元，怎么正好付？','每种面额只有一张，从 5 元、2 元和 1 元中选。',[['5元',500],['2元',200],['1元',100]],600,'付一张 5 元和一张 1 元，5＋1＝6 元。');
  wallet('math.compare-the-piece-count-of-two-exact-payments','两张纸币和一枚硬币，共有几件？','每件面值都是 1 元，购买 3 元的本子。',[['1元',100,'纸币一'],['1元',100,'纸币二'],['1元',100,'硬币',true]],300,'2 张纸币和 1 枚硬币，一共 3 件钱币。');
  wallet('math.bnu-two-upper-read-price','手帕价签写 1 元 5 角','把元和角合在一起，找到恰好的金额。',[['1元',100],['5角',50,'5角硬币',true],['5元',500]],150,'1 元 5 角是 15 角，只要 1 元和 5 角各一件。');
  wallet('math.bnu-two-upper-coin-tens','只拿五角硬币换一元','1 元的书签，每枚硬币 5 角。',[['5角',50,'第一枚',true],['5角',50,'第二枚',true],['5角',50,'第三枚',true]],100,'1 元＝10 角，5 角加 5 角刚好是 10 角，需要两枚。');
  const bills=(id,title,task,choices,names,records,limit,why)=>inspect(id,title,task,choices,v=>{
    const values=records[v],a=sum(values.map(cent)),z=limit&&cent(limit),num=values.length;
    return [records[v].map((n,i)=>{
      const y=78+(i-(num-1)/2)*37;
      return b(26,y-16,184,32,pales[i%3],4,palette[i%3],1.1)+txt(75,y+5,names[v][i],91,ink,13)+txt(163,y+5,cash(cent(n)),79,palette[i%3],14);
    }).join(''),'费用小计',cash(a),limit?'目标 '+limit+' 元':'比较方案',limit?a===z?'正好':a<z?'余 '+cash(z-a):'超 '+cash(a-z):choices[v],
    values.map(n=>fmt(n)).join('＋')+'＝'+cash(a)+'。'+(limit?'和给定金额相差 '+cash(Math.abs(a-z))+'。':'切换选项，在相同条件下比较总价。')];
  },why);
  bills('math.compare-two-item-shopping-bundles-under-an-exact-budget','先买胶棒，还能选哪件刚好花完？','共有 9 元，必须买 3 元胶棒，再加另一件。',['卡册','笔袋','方尺'],[['胶棒','卡册'],['胶棒','笔袋'],['胶棒','方尺']],[[3,7],[3,6],[3,4]],9,'胶棒和笔袋共 3＋6＝9 元，恰好花完。');
  bills('math.find-unordered-pairs-of-book-prices-that-match-an-exact-total','两本书合计 11 元','3 元、5 元和 8 元的书只选两本，比较三种组合。',['甲乙','甲丙','乙丙'],[['甲','乙'],['甲','丙'],['乙','丙']],[[3,5],[3,8],[5,8]],11,'3 元和 8 元的两本书合计 11 元。');
  bills('math.find-when-a-group-ticket-costs-less-as-the-child-to-adult-mix-changes','全部买团体票还是分别买？','全队 20 人，成人和儿童各 10 人。全队满足团体票的 10 人门槛。',['分别购买','全队团体票'],[['成人 10×9','儿童 10×4'],['全队 20×6']],[[90,40],[120]],0,'分别买票 130 元，全队买团体票 120 元，团体票便宜 10 元。');
  bills('math.compare-item-prices-across-shops-before-adding-when-split-purchases-are-allowed','练习本和笔要在同一家买才便宜吗？','允许分两家买，没有其他费用。按钮第一字代表本子来源，第二字代表笔的来源。',['甲甲','甲乙','乙甲','乙乙'],[['甲本子','甲笔'],['甲本子','乙笔'],['乙本子','甲笔'],['乙本子','乙笔']],[[3.2,2.8],[3.2,2.4],[3.5,2.8],[3.5,2.4]],0,'本子在甲店买、笔在乙店买，3.2＋2.4＝5.6 元，四种方案中最低。');
  const receipt=(id,title,q,items,why,budget=0,unit='元')=>movable(id,title,q+' 按顺序点选一行，累计到这一项。',1,1,items.length,1,v=>{
    const a=sum(items.slice(0,v).map(o=>cent(o[1]))),z=cent(budget),val=f=>fmt(f/100)+' '+unit,h=Math.min(34,118/items.length);
    return [r(items.length,i=>{
      const y=78+(i-(items.length-1)/2)*h;
      return tap(0,i+1,b(20,y-h/2+1,198,h-2,i<v?mint:ice,3,i<v?teal:'#b8cfcb',1)+
        txt(76,y+5,items[i][0],106,ink,13)+txt(173,y+5,val(cent(items[i][1])),77,i<v?jade:blue,13));
    }),'计入 '+v+' 项','合计 '+val(a),budget?'原有 '+val(z):'还剩 '+(items.length-v)+' 项',budget?'余 '+val(z-a):v===items.length?'核算完毕':'逐项累加',
    '已计入 '+items.slice(0,v).map(o=>o[0]).join('、')+'，合计 '+val(a)+'。'+(budget?'从 '+val(z)+' 中扣除后还余 '+val(z-a)+'。':'')];
  },why,' 项','累计到');
  receipt('math.sh54-2a-check-shopping-list-against-limit','60 元的预算，水果还能花多少？','米 26 元、菜 18 元，剩下才可用来买水果。',[['米',26],['菜',18]],'米和菜用掉 44 元，最多还有 60−44＝16 元。',60);
  receipt('math.pep3a-ticket-rule','两张成人票和一张儿童票','票种不同，按每个人实际的票价累计。',[['第一位成人',30],['第二位成人',30],['儿童',12]],'30×2＋12＝72 元。');
  receipt('math.sh54-3a-add-personal-cost-and-shared-fee','运费应该整笔算给小禾吗？','小禾与另外 3 人分摊 20 元运费，每人承担四分之一。',[['书价',26],['运费 20÷4',5]],'小禾的花费为 26＋20÷4＝31 元。');
  receipt('math.distinguish-person-ticket-from-room-night','一家三人游园票款','成人 65 元，儿童 35 元。逐张核对 2 位成人和 1 名儿童的票。',[['成人一',65],['成人二',65],['儿童',35]],'65×2＋35＝165 元。');
  receipt('math.audit-trip-plan-for-return-and-transfer','往返游园一共几分钟？','按去程、参观、原路返回的顺序记录时间。',[['去程',45],['参观',30],['返回',45]],'45＋30＋45＝120 分钟，即 2 小时。',0,'分钟');
  receipt('math.assemble-appliance-order-by-category','三台空调和一台显示屏','空调每台 2300 元，显示屏 1500 元。核对各项数量。',[['空调一',2300],['空调二',2300],['空调三',2300],['显示屏',1500]],'2300×3＋1500＝8400 元。');
  receipt('math.pep4b-receipt','先合计两样文具，再找回零钱','付 50 元，书 18.6 元，笔 9.85 元。',[['书',18.6],['笔',9.85]],'50−(18.6＋9.85)＝21.55 元。括号内先求总花费。',50);
  receipt('math.pep4b-bill','三项小票如何对齐金额？','把 2.4 元记成 2 元 4 角 0 分。按小票逐项累计。',[['4 元 8 角 5 分',4.85],['2 元 4 角',2.4],['1 元 7 角 5 分',1.75]],'4.85＋2.40＋1.75＝9.00 元。');
  receipt('math.jj4a-return-cost','往返过路费与两晚房费','单次通行 95 元，每晚房费 180 元。两个方向各收一次通行费。',[['去程',95],['第一晚',180],['第二晚',180],['返程',95]],'95×2＋180×2＝550 元。');
  receipt('math.person-vehicle-bill','一人免票后，停车费按几份算？','5 人中 1 人免票，一辆车只交一次停车费。',[['四人 20×4',80],['免票一人',0],['停车一辆',8]],'(5−1)×20＋8＝88 元。');
  receipt('math.crate-price-not-piece','同样按箱标价，瓶数还要乘吗？','甲 6 箱、乙 4 箱，每箱都是 24 元。每箱 12 瓶已包含在箱价里。',[['甲 24×6',144],['乙 24×4',96]],'按总箱数计算，24×(6＋4)＝240 元。');
  receipt('math.budget-family-travel-by-person-night-and-room-against-an-itinerary','住宿和车票的计价单位相同吗？','两大一小共住一间房两晚，每人只买一张车票。',[['房间 180×2',360],['成人 100×2',200],['儿童票',60]],'房费按间夜，车票按人数，180×2＋100×2＋60＝620 元。');
  const priceTag=(id,title,task,unit,per,n,why,prefix='')=>movable(id,title,task+' 调节份数，核对总价。',Math.max(1,n-1),1,n+1,1,v=>{
    const total=cent(per)*v;
    return [groupGrid(n+1,(x,y,w,h,i)=>tap(0,i+1,b(x-w/2,y-h/2,w,h,i<v?pales[i%2]:ice,5,i<v?palette[i%2]:'#a6b6b6',1.1)+txt(x,y+5,i<v?per:'—',w-4,i<v?ink:blue,14))),
      '每'+unit+' '+per+' 元','共 '+v+unit,'合计 '+cash(total),'数量 × 单价',prefix+v+unit+'，每'+unit+' '+per+' 元，合计 '+cash(total)+'。'];
  },why,' '+unit,'数量');
  priceTag('math.price-quantity-total-cost-role','五包本子用加还是乘？','每包 12 元，一共买 5 包。','包',12,5,'单价乘数量，12×5＝60 元。');
  priceTag('math.pep3a-ticket-rate','四名学生各买一张票','每人门票 36 元。把人数调到 4。','人',36,4,'36×4＝144 元。');
  priceTag('math.pep3b-box-cost','按瓶计价，五箱怎么算？','每瓶 3 元，每箱 8 瓶，先算每箱 24 元，再数 5 箱。','箱',24,5,'3×8×5＝120 元。');
  priceTag('math.pep3b-rate-table','四个玩具球的总价','每个玩具球 18 元，核对买 4 个的总价栏。','个',18,4,'18×4＝72 元。');
  priceTag('math.many-items-price-gap','各买五本，厚本一共贵多少？','每一本厚本比薄本贵 3 元，图中只记录每本差价，按 5 本累计。','本',3,5,'每一本都贵 3 元，共贵 3×5＝15 元。','差价按 ');
  priceTag('math.identify-missing-trip-cost-input','知道票价，还缺什么？','单程票每人 30 元，每人一张。用不同的示例人数比较。','人',30,5,'全组总价为 30 元乘买票人数，还需知道买票人数。');
  priceTag('math.bundle-price-count-units','按套卖书，买三套怎么算？','每套含 5 本，共售价 40 元，购买 3 套。','套',40,3,'已经按套标价，总价为 40×3＝120 元。');
  priceTag('math.pep5a-repeat-cost','夹子单价有小数，四个怎么计？','每个夹子 1.7 元，也就是 17 角。把数量调到 4。','个',1.7,4,'17×4＝68 角，即 6.8 元。');
  priceTag('math.sh54-5a-exchange-direction','按题设兑换比例，8 单位换多少？','只用本题假设，每一单位外币换 6.5 元人民币。核对 8 单位。','单位',6.5,8,'按题给比率，6.5×8＝52 元。');
  priceTag('math.pep6b-trip-budget','同一间房住四晚','房间每晚 280 元，只用间数和晚数计费。','晚',280,4,'共用一个房间，280×4＝1120 元。');
  const giveBack=(id,title,task,price,pay,start,mode,why)=>movable(id,title,task+' 改变'+(mode?'实际付出':'找回金额')+'，核对两部分之和。',start,mode?price:0,mode?price+8:pay,1,v=>{
    const paid=mode?v:pay,back=mode?v-price:v,cost=paid-back,scale=177/paid;
    return [b(29,57,177,38,warm,1,ochre,1.3)+(cost?b(29,57,scale*cost,38,mint,1,jade,1.3):'')+note(118,41,'付出 '+paid+' 元')+
      (mode?note(118,122,'售价固定 '+price+' 元'):handle([29+scale*cost,96],-scale)),
      '绿 · 净收 '+cost,'橙 · 找回 '+back,'合计 '+paid+' 元',mode?'付出改变找零':cost===price?'与标价相符':'核对标价','付出金额＝卖家实收＋找回金额。当前卖家实收 '+cost+' 元，找回 '+back+' 元。'];
  },why,' 元',mode?'付出':'找回');
  giveBack('math.pep1b-till','本子 7 元，付 10 元','把绿色的卖家实收调到 7 元。',7,10,1,false,'找回 10−7＝3 元。');
  giveBack('math.pep1b-explain-buy','风车 8 元，还缺哪项数据？','保持售价 8 元，选不同的示例付款额，比较找零。',8,10,10,true,'要知道实际交给卖家的钱数，才能用付出金额减去售价。');
  giveBack('math.shopping-change-and-receipt-balance','画册 36 元，交 50 元','拖动分界，使卖家实收正好为 36 元。',36,50,10,false,'应找 50−36＝14 元。');
  giveBack('math.bnu-two-upper-change-audit','贺卡标价 6 元，怎样查找零？','支付 10 元，试着把找回金额调到实际应退的钱数。',6,10,2,false,'需要问清实际找回几元，再与应找的 10−6＝4 元比较。');
  giveBack('math.sh54-2a-match-buyer-and-seller-ledgers','交 10 元找 3 元，账上应记多少？','拖动分界，看找回 3 元时卖家净收。',7,10,2,false,'卖家的实际卖价是 10−3＝7 元。');
  const spendLimit=(id,title,text,per,budget,how,max,start,why)=>movable(id,title,text+' 增减整份，观察超过预算的第一种情况。',start,Math.max(0,max-7),max,1,v=>{
    const s=180/(per*max),z=v*per,u=budget-z;
    return [r(max,i=>b(28+i*per*s,53,per*s,45,i<v?(i+1)*per<=budget?mint:warm:ice,0,i<v?jade:'#a0b5b7',.8))+
      l(28+budget*s,37,28+budget*s,115,orange,2.5)+note(118,129,'限额 '+budget+' 元')+handle([28+v*per*s,65],per*s),
      v+how,'需 '+z+' 元',u>=0?'余 '+u+' 元':'超 '+(-u)+' 元',u>=0&&u<per?'已到上限':u>=0?'还可增加':'超过预算',
      '每'+how+per+' 元。'+(u>=0?'预算减去总价后余 '+u+' 元。':'超支 '+(-u)+' 元，必须减少数量。')];
  },why,' '+how,'数量');
  spendLimit('math.price-per-item-or-count','38 元能租满几小时？','每小时 7 元，只能按整小时租。',7,38,'小时',7,4,'可租 5 小时，用 35 元，剩 3 元不能再租一小时。');
  spendLimit('math.match-price-label-unit-to-purchase','360 元能买多少盒粉笔？','每盒 9 元，整盒购买，从接近限额处开始比较。',9,360,'盒',42,37,'360÷9＝40，恰好能买 40 盒。');
  spendLimit('math.jj4a-budget-change','买尽量多的彩笔，余多少钱？','班级有 460 元，每盒彩笔 54 元。',54,460,'盒',10,6,'8 盒共用 432 元，9 盒要 486 元，所以最多买 8 盒，剩 28 元。');
  const yuanParts=(id,title,q,lo,hi,start,step,why)=>movable(id,title,q+' 每条完整的十格表示 1 元，每格为 1 角。',start,lo,hi,step,v=>{
    const n=Math.ceil(hi/10),s=Math.min(16,93/n);
    return [r(n*10,j=>sq(118-s*5+(j%10)*s,78-n*s/2+Math.floor(j/10)*s,s,j<v?pales[Math.floor(j/10)%2]:ice,ink,.8)),
      v+' 角',Math.floor(v/10)+' 元 '+v%10+' 角',fmt(v/10)+' 元','1 元＝10 角','先把每十角换成一元，再看是否有不足十角的部分。'];
  },why,' 角','金额');
  yuanParts('math.currency-denominations-equivalent-exchange','把三元按角来数','把进度调到三条完整的十格。',0,40,20,1,'3 元为 3×10＝30 角。');
  yuanParts('math.sh54-2a-read-denomination-with-unit','同样写 5，单位相同吗？','将 5 角与 50 角的覆盖格数作比较。',5,50,5,5,'5 元等于 50 角，比 5 角多 45 角。');
  yuanParts('math.read-jiao-as-tenths-of-a-yuan','彩纸七角，价签怎样写成元？','将十等份点亮 7 格，读出小数。',0,10,5,1,'7 角是 1 元的十分之七，即 0.7 元。');
  inspect('math.decimal-label-zero','20.50 元的两个零，哪个可以去掉？','比较去掉末尾的零与去掉个位的零，核对元和角。',['原价','去末尾','去个位'],v=>{
    const u=['20.50','20.5','2.50'][v],z=+u;
    return [tag(118,46,u+' 元',jade,133)+moneyCard(78,101,Math.floor(z)+'元')+moneyCard(153,101,'5角',0,true),
      Math.floor(z)+' 元','5 角','0 分',v===2?'价格变了':'价格相同','小数末尾添零或去零不改变数值。个位上的零负责占位，删除会把 20 元改成 2 元。'];
  },'只能去掉末尾表示 0 分的零，写成 20.5 元。');
  movable('math.cents-part-carries','每支的 35 分合起来值多少？','每支笔 2.35 元，只统计 35 分这一部分。把笔数调到 4。',2,1,4,1,v=>[
    r(4,i=>b(29+i*45,39,42,72,i<v?warm:ice,4,ink)+symbol('pen',50+i*45,59,29,i<v?jade:'#98b1ba')+
      txt(50+i*45,98,i<v?'35分':'—',37,ink,12)),
    '每支 35 分',v+' 支共 '+35*v+' 分',cash(35*v),'每元 100 分','每支的整元部分都不计入本题。只把 35 分相加，得到 '+35*v+' 分。'
  ],'35×4＝140 分，即 1 元 4 角。',' 支','支数');


  inspect('math.compare-whole-pack-costs-for-an-exact-requested-number-of-items','买到恰好六本，哪种包装更便宜？','甲每包 2 本卖 5 元，乙每包 3 本卖 7 元。只能选一种包装。',['甲包装','乙包装'],v=>{
    const n=v?2:3,k=v?3:2,u=v?7:5;
    return [baskets(n,k,n,'paper',false,n),'每包 '+k+' 本','要 '+n+' 包','共 6 本','总价 '+n*u+' 元',
      '同样买到 6 本。按选定包装，每包 '+u+' 元，6÷'+k+'＝'+n+' 包，再乘包价得到 '+n*u+' 元。'];
  },'甲要 3 包、15 元。乙要 2 包、14 元。乙少花 1 元。');
  inspect('math.bnu-three-upper-cost-gap','包价低，单支就一定便宜吗？','甲店 3 支共 18 元，乙店 4 支共 20 元。先把每包钱数平均分。',['甲店','乙店'],v=>{
    const n=3+v,z=6-v;
    return [r(n,i=>b(36+43*i,34,35,84,pales[i%2],4,palette[i%2])+symbol('pen',53+43*i,61,36,palette[i%2])+txt(53+43*i,104,z+'元',31,ink,12)),
      n+' 支','共 '+n*z+' 元','每支 '+z+' 元','按单价比较',n*z+'÷'+n+'＝'+z+'，这家店平均每支 '+z+' 元。'];
  },'甲店单价 6 元，乙店单价 5 元，乙店每支省 1 元。');
  const estimateExpense=(id,title,task,base,high,mult,why,limit=0)=>inspect(id,title,task,['按原数','往大估'],v=>{
    const per=v?high:base,c=cent(per)*mult,z=cent(high)*mult;
    return [meter(30,60,176,cent(base),cent(high),blue,20)+meter(30,104,176,c,z,jade,20)+note(118,46,'原数 '+cash(cent(base)*mult))+note(118,96,'当前 '+cash(c)),
      '原数 '+base,'按 '+per+' 算','乘 '+mult,limit?'至少余 '+cash(cent(limit)-c):cash(c),'往大估时，费用只会增加，实际所需不会超过估计金额 '+cash(z)+'。'+(limit?'因此余额不会低于 '+cash(cent(limit)-z)+'。':'')];
  },why);
  estimateExpense('math.pep3a-enough-bound','人数往大估到 200，费用是多少？','活动共 196 人，每人 5 元，比较实际人数和按 200 人估算的总费用。',196,200,5,'往大估成 200 人，200×5＝1000 元，比按 196 人计算多 20 元。');
  estimateExpense('math.sh54-3a-choose-a-bound-to-test-affordability','800 元够买四把椅子吗？','每张椅子 198 元，向上估成 200 元，观察最多需要预留多少。',198,200,4,'198＜200，4 张椅子实际花费小于 800 元，可以保证带的钱够。',800);
  estimateExpense('math.budget-residual-upper-expense','把单价往上估，能保证剩多少钱？','带 30 元买 3 支笔，每支 4.8 元，按每支 5 元估算。',4.8,5,3,'按较高价格估，最多花 15 元，至少剩 15 元。实际剩 15.6 元。',30);
  const unitCost=(id,title,q,total,n,object,why)=>movable(id,title,q+' 每格代表一份。分给各份的钱相同，拖动进度查看合计。',Math.max(1,n-1),1,n,1,v=>{
    const u=cent(total)/n;
    return [baskets(n,u/100,v,'paper',true),'一共 '+total+' 元','分成 '+n+object,'每份 '+cash(u),'已分 '+cash(u*v),'等分后每份为 '+total+'÷'+n+'＝'+cash(u)+'。标出的金额相加，剩下 '+cash(u*(n-v))+' 还未分出。'];
  },why,' '+object,'已分');
  unitCost('math.pep3b-half-ticket','半价票取全价的几份？','全价票 218 元。先将总额分成两份相等的钱。',218,2,'份','218÷2＝109 元，一份就是半价票的价钱。');
  unitCost('math.reconstruct-an-original-unit-price-from-paid-total-and-batch-savings','5 袋米原价怎样还原？','共实付 130 元，合计省 45 元。先把省去的钱补回，得 175 元。',175,5,'袋','(130＋45)÷5＝35 元，每袋原价 35 元。');
  unitCost('math.recover-shared-unit-price-from-table','平均分到每本多少钱？','4 本同价软面本共 36 元，没有折扣。',36,4,'本','36÷4＝9 元。');
  unitCost('math.jj4a-equal-money','同样的钱能买七本笔记本','4 本画册每本 21 元，合计 84 元。改用同样的钱买 7 本笔记本。',84,7,'本','4×21÷7＝12，每本笔记本 12 元。');
  unitCost('math.returned-change-new-quantity','算单价前先扣掉找回的钱','买 12 支笔交 100 元，找回 28 元。实际用掉 72 元。',72,12,'支','(100−28)÷12＝6 元，每支 6 元。');
  movable('math.recover-unit-price-from-total-range','总价要在两个数之间，能取端点吗？','12 盒同款画笔，三种单价为 14、15、16 元。总价要严格超过 160 元又不到 180 元。',15,14,16,1,v=>{
    const price=12*v,x=z=>31+(z-150)*3.7;
    return [seg([31,77],[210,77],ink)+seg([x(160),77],[x(180),77],jade,5)+[160,180].map(z=>d(x(z),77,5,paper,jade,2)+note(x(z),105,z)).join('')+
      seg([x(price),49],[x(price),72],orange,2)+note(x(price),38,price)+handle([x(price),57],44.4),
      '单价 '+v,'总价 '+price,price+rel(price,180)+'180',price>160&&price<180?'落在区间内':'不满足','绿色段的两个端点都不包含。12×'+v+'＝'+price+' 元。'];
  },'14 元一盒时总价为 168 元。15 元时正好 180 元，不符合“不到 180 元”。16 元时超出。',' 元','单价');
  inspect('math.remove-reordered-three-book-sets-before-counting-feasible-budget-options','从四本书中选三本，怎样不漏？','每次留下 1 本，选其余 3 本。已有 ABC、ABD、BCD。',['留下 A','留下 B','留下 C','留下 D'],v=>{
    const group=[...'ABCD'].filter((_,i)=>i!==v).join('');
    return [r(4,i=>tap(0,i,b(26+47*i,i===v?59:43,42,65,i===v?ice:pales[i%2],3,i===v?ink:jade,1.5)+txt(47+47*i,i===v?95:79,'ABCD'[i],34))),
      '不买 '+'ABCD'[v],'选 '+group,'顺序不计',v===1?'未列过':'已列过','每个方案都唯一对应一本不买的书。被留下的书没有改变，交换其余三本顺序也不增加方案。'];
  },'漏掉了留下 B 的方案，应补 ACD。');
  movable('math.translate-a-three-of-four-budget-cap-into-the-minimum-price-of-the-book-left-out','不买的那一本至少值多少？','四本书共 127 元，三本预算不超过 100 元。调节留下的书价，观察三本合计。',22,15,40,1,v=>{
    const s=178/127;
    return [b(29,51,178,49,mint,0,jade,1.6)+b(207-v*s,51,v*s,49,warm,0,ochre,1.6)+l(29+s*100,39,29+s*100,113,orange,2)+note(29+100*s,134,'100 元')+handle([207-v*s,76],-s),
      '共 127 元','留 '+v+' 元','买 '+(127-v)+' 元',v<27?'超过预算':v===27?'刚好用完':'留有余款','剩下三本价格等于 127 减去未买书的价格。把三本的合计压到 100 以内，包括 100。'];
  },'127−100＝27，留下一本书的价格至少为 27 元。',' 元','留下书价');
  movable('math.keep-the-number-of-set-meals-fixed-while-testing-single-replacements-against-budget','套餐预算 39 元，甲能买几份？','三份套餐可全选同一种。甲 14 元，乙 12 元，调整甲的份数。',2,0,3,1,v=>{
    const z=14*v+12*(3-v);
    return [r(3,i=>b(30+60*i,42,55,53,i<v?mint:sky,4,palette[+(i>=v)])+txt(57+60*i,74,i<v?'甲 14':'乙 12',50,ink,13))+
      meter(28,111,180,z,42,z>39?orange:teal)+l(28+180*39/42,105,28+180*39/42,132,ink,2),
      '甲 '+v+' 份','乙 '+(3-v)+' 份','总价 '+z+' 元',z<=39?'可行':'超出 '+(z-39)+' 元','从全选乙的 36 元开始，每把一份乙换成甲，总价增加 2 元。'];
  },'甲为 0、1、2、3 份时总价依次为 36、38、40、42 元，所以只能取 0 份或 1 份。',' 份','甲');
  movable('math.price-total-or-gap','原价抵款，换画笔还差多少？','原画笔抵 8.5 元，新的一盒要 9.7 元。按角补款，把金额凑齐。',7,0,15,1,v=>{
    const z=85+v;
    return [b(28,52,178,26,ice,1,ink)+b(28,52,151.3,26,mint,1,jade)+(v?b(179.3,52,1.78*v,26,warm,0,ochre):'')+
      l(200.66,39,200.66,98,ink,2)+r(15,i=>b(28+i*12,110,11,17,i<v?warm:ice,1,ink,.8)),
      '原付 85 角','新价 97 角','补 '+v+' 角','合计 '+cash(z*10),'橙色表示补款。按角比较，合计 '+z+' 角，和新价相差 '+Math.abs(z-97)+' 角。'];
  },'应补 9.7−8.5＝1.2 元。',' 角','补款');
  add('math.decimal-budget-bounds','角数看不清，11 元一定够吗？','每件文具都超过 6 元。调整两件各自的角数，看看仅整元部分需要多少。',[R('第一件角数',1,9,3,' 角'),R('第二件角数',1,9,6,' 角')],(u,v)=>{
    const z=120+u+v;
    return [frame(9,9,342,138)+r(2,i=>{
      const y=28+i*59,x=38+(60+[u,v][i])*3;
      return b(38,y,180,32,mint,2,jade)+b(218,y,x-218,32,warm,1,ochre)+handle([x,y+16],3,i)+txt(298,y+21,cash((60+[u,v][i])*10),78);
    })+band('合计 '+cash(z*10)+'   超出 '+cash((z-110)*10),ochre),
    '两件整元部分已有 12 元，超过 11 元。角数再小也不能让总额降到 11 元以内。','两件都比 6 元贵，合计超过 12 元，11 元一定不够。'];
  });
  movable('math.itinerary-change-only','午餐换了价格，其他支出变吗？','旧预算 120 元中已含 20 元午餐。把橙色午餐调到 26 元。',20,15,35,1,v=>[
    r(2,i=>b(27,31+55*i,140,38,mint,2,jade)+b(167,31+55*i,1.4*(i?v:20),38,warm,1,ochre)+note(93,55+55*i,'其余 100 元'))+handle([167+1.4*v,106],1.4),
    '原预算 120','午餐 '+v,'差 '+sign(v-20),'新预算 '+(100+v),'先用 120−20 取出其他固定支出 100 元，再加上新午餐价格。'
  ],'120−20＋26＝126 元。',' 元','新午餐');
  movable('math.compare-two-part-cost-plans-with-fixed-charge','有包装费时单价低就便宜吗？','甲每单加收 6 元包装费，每本 2 元。乙没有包装费，每本 3 元。调到 1 本。',3,1,9,1,v=>{
    const a=6+2*v,u=3*v;
    return [b(28,40,39,27,warm,1,ochre)+r(v,i=>b(67+13*i,40,13,27,mint,1,jade)+b(28+19.5*i,91,19.5,27,sky,1,blue)),
      '甲 '+a+' 元','乙 '+u+' 元','差 '+Math.abs(a-u)+' 元',a===u?'两者一样':a<u?'甲省钱':'乙省钱','橙色为甲的固定包装费，只收一次。甲按 6＋2×本数计算，乙为 3×本数。'];
  },'只印 1 本，甲为 8 元，乙为 3 元，乙便宜。',' 本','打印数');
  const tierCost=(id,title,task,threshold,flat,rate,min,max,start,step,unit,why,firstRate=0)=>movable(id,title,task+' 移动到分界点前后，比较两段分别怎样计价。',start,min,max,step,v=>{
    const a=firstRate?firstRate*Math.min(v,threshold):flat,u=Math.ceil(Math.max(0,v-threshold)-1e-8)||0,z=fmt(u*rate),s=176/max;
    return [b(30,56,176,39,ice,1,ink)+b(30,56,s*Math.min(threshold,v),39,mint,1,jade)+
      (u?b(30+s*threshold,56,s*(v-threshold),39,warm,1,ochre):'')+l(30+s*threshold,38,30+s*threshold,119,orange,2)+txt(30+s*threshold,134,threshold+unit,67)+handle([30+s*v,76],s),
      '基础 '+a+' 元','另计 '+u+unit,'加收 '+z+' 元','总计 '+fmt(a+z)+' 元','绿色表示第一段，橙色是超过 '+threshold+unit+' 的部分。'+(u?'超出部分计 '+u+unit+'，每'+unit+' '+rate+' 元。':'尚未超过分界点，没有额外加收。')];
  },why,' '+unit,'当前数量');
  tierCost('math.pep5a-taxi-round','刚好到 3 千米，需要加收吗？','按本题模拟，3 千米以内收 9 元，超出每千米 2 元，不足 1 千米按 1 千米。',3,9,2,1,6,3.5,.5,'千米','行驶 3 千米没有超过起步里程，只需 9 元。');
  tierCost('math.sh54-5a-tiered-charge','24 立方米用水如何分段？','按题设前 20 立方米每立方米 2 元，超出部分每立方米 3 元。调到 24 立方米。',20,40,3,15,30,20,1,'立方米','20×2＋4×3＝52 元。',2);
  tierCost('math.included-photo-copies','套餐含四张，多出来的才加印','合影套餐 20 元含 4 张，每加印一张 2.5 元。调到一共 10 张。',4,20,2.5,4,12,7,1,'张','另印 10−4＝6 张，20＋6×2.5＝35 元。');
  movable('math.separate-single-double-price','一杯奶配两个面包，怎么用字母记？','绿色为 1 杯奶，单价 a 元。每个面包标记 b 元。把面包数量改成 2。',1,1,3,1,v=>[
    b(27,49,38,59,mint,4,jade)+txt(46,83,'a',34,jade,19)+r(v,i=>ellipse(94+45*i,78,20,16,warm,blue)+txt(94+45*i,84,'b',33,blue,19)),
    '奶 a 元','面包 '+v+' 个',v===1?'面包 b 元':'面包 '+v+'b 元','共 a＋'+(v===1?'':v)+'b','每增加一个面包只多出 b 元，奶的价钱始终只算一份。'
  ],'两份面包共 2b 元，加一杯奶共 a＋2b 元。',' 个','面包');
  movable('math.proportional-half-step-price','水果质量在 2 与 3 千克之间','图上标出 (2, 12) 和 (3, 18)，横轴为千克，纵轴为元。拖动到 2.5 千克。',2,0,4,.5,v=>{
    const x=39+39*v,y=128-24*v;
    return [r(5,i=>l(39+39*i,32,39+39*i,128,'#dae9e3',1)+l(39,128-24*i,195,128-24*i,'#dae9e3',1)+note(39+39*i,142,i)+note(23,132-24*i,6*i))+
      arrow([39,128],[213,128],ink)+arrow([39,128],[39,20],ink)+l(39,128,195,32,jade,2.7)+mark([117,80],blue,4)+mark([156,56],blue,4)+
      wire([[39,y],[x,y],[x,128]],orange,1.6,'4 2')+handle([x,y],39),
      '单价 6 元','质量 '+v,'总价 '+6*v,'总价＝6×质量','2 千克 12 元与 3 千克 18 元都对应每千克 6 元，半千克值 3 元。'];
  },'2.5×6＝15 元。',' 千克','质量');


  const graduated=(x,y,w,n,major,small=1)=>{
    const s=w/n;
    return b(x-5,y,w+10,35,sun,3,ochre,1.2)+r(Math.floor(n/small)+1,i=>{
      const value=i*small,u=x+value*s,show=value%major===0;
      return l(u,y,u,y+(show?13:7),ink,1)+(show?txt(u,y+28,value,s*major-1,ink,11):'');
    });
  };
  const readScale=(id,title,task,start,end,unit,why,style='wood')=>{
    const n=end>30?60:Math.max(10,end+2),s=182/n,x=27,lo=end>30?end-14:Math.max(start+1,end-4),hi=n;
    movable(id,title,task+' 先找两个端点，再拖动右端观察相差几个刻度。',end-1,lo,hi,1,v=>{
      const u=x+start*s,z=x+v*s,y=65,h=v-start,wood=b(u,53,z-u,22,style==='paper'?mint:warm,1,style==='paper'?jade:ochre,1.6),
        stars=[u,z].map(c=>polygon(Array.from({length:10},(_,i)=>polar([c,y],i%2?5:12,i*36-90)),gold,ochre,1.4)).join('');
      return [graduated(x,86,182,n,n>30?10:n>12?2:1)+(style==='stars'?stars:style==='road'?seg([u,y],[z,y],ink,8)+seg([u,y],[z,y],gold,1.4,'5 3'):wood)+
        l(u,45,u,99,jade,1.8,'4 2')+l(z,45,z,99,blue,1.8,'4 2')+seg([u,38],[z,38],teal,2.5)+handle([z,38],s),
        '左端 '+start,'右端 '+v,'相差 '+h,'长 '+h+unit,'两端读数的差表示间隔长度。'+v+'−'+start+'＝'+h+unit+'。'+(style==='half'?'相当于 1 分米的 '+fraction(h,10)+'。':'')];
    },why,' '+unit,'右端刻度');
  };
  readScale('math.ruler-zero-mark-versus-plastic-edge','纸边从 0 量起','纸的左端对准 0，右边移到 6 厘米。',0,6,'厘米','纸长 6−0＝6 厘米。','paper');
  readScale('math.measure-a-length-by-counting-whole-intervals-between-nonzero-ruler-marks','纸带从刻度 3 量到 9','纸带左端对准 3 厘米，把另一端调到 9 厘米。',3,9,'厘米','两端之间跨过 9−3＝6 个一厘米的间隔，长 6 厘米。','paper');
  readScale('math.bnu-two-upper-ruler-origin','木条对准第六个整格','每小格表示 1 厘米，左端为零，右端移到 6。',0,6,'厘米','木条长 6 厘米。');
  readScale('math.bnu-two-upper-broken-ruler','起点在 5，怎样量木条？','左端刻度 5 厘米，右端调到 12 厘米。',5,12,'厘米','右端读数要减去左端读数，12−5＝7 厘米。');
  readScale('math.recover-a-road-segment-length-from-two-mileage-markers-on-the-same-chain','从学校到车站，不从公路起点走','里程向东递增，学校位于第 6 千米，车站在第 15 千米。',6,15,'千米','15−6＝9 千米。','road');
  readScale('math.pep3a-shifted-scale','两颗星沿尺相隔多少？','第一颗星在 19 毫米处。把第二颗星移到 58 毫米的小刻度。',19,58,'毫米','两星相距 58−19＝39 毫米。','stars');
  readScale('math.bnu-three-lower-hat-check','量头围，纸带重合的两处怎样读？','把纸带展开，从 2 厘米到 55 厘米，二者本是重合点。按厘米数找帽号。',2,55,'厘米','55−2＝53，按题设应找 53 号。','paper');
  readScale('math.ruler-offset-fraction','木片是 1 分米的几分之几？','木片从 2 厘米到 7 厘米，全尺 10 厘米表示 1 分米。',2,7,'厘米','7−2＝5 厘米，占 10 厘米的 5/10＝1/2。','half');
  movable('math.bnu-two-upper-ruler-reset','曲别针移到 0，另一端会落在哪里？','保持曲别针长度不变，把左端从 2 厘米移到 0。',2,0,4,1,v=>{
    const x=27+18*v;
    return [graduated(27,83,180,10,1)+at(x,63,p('M51-5 H11 A6 6 0 0 0 11 7 H64 A8 8 0 0 0 64-9 H9 A9 9 0 0 0 9 9 H53','none',blue,2.6))+
      l(x,42,x,94,teal,1.7,'3 3')+l(x+72,42,x+72,94,teal,1.7,'3 3')+handle([x+36,59],18),
      '左端 '+v,'右端 '+(v+4),'相差 4','长度没有变','两个端点一起平移，读数同步改变，差一直是 4 厘米。'];
  },'原长 6−2＝4 厘米，左端移到 0 时右端就在 4 厘米处。',' 厘米','左端');
  movable('math.bound-a-length-that-falls-between-two-adjacent-whole-centimeter-marks','右端在两条刻度之间，能报整厘米吗？','橡皮从 0 厘米开始。移动右端，让它停在 4 和 5 厘米之间，比较整格数。',45,40,50,1,v=>{
    const x=27+3.5*v;
    return [graduated(27,82,175,5,1)+b(27,46,3.5*v,31,sky,4,blue,1.4)+b(27,46,35,31,warm,3,ochre)+
      l(167,34,167,94,jade,2,'4 2')+l(202,34,202,94,jade,2,'4 2')+handle([x,60],3.5),
      '左端 0','整格 '+Math.floor(v/10),'右端 '+v/10,v%10?'4＜长度＜5':'压在整刻度上','示例位置用毫米控制。若右端严格位于两条厘米刻线之间，只凭这两条刻度能确定的就是长度范围。'];
  },'题中橡皮比 4 厘米长、比 5 厘米短。',' 毫米','示意长度');
  const useUnit=(id,title,task,n,unit,unitlen,measure,why,est=false)=>movable(id,title,task+' 让每个单位首尾相接，数一数已累积的长度。',n-1,1,n,1,v=>{
    const w=178/n;
    return [b(29,51,178,43,ice,1,ink)+r(n,i=>tap(0,i+1,b(29+w*i,51,w,43,i<v?pales[i%2]:ice,2,palette[i%2],1.1)+(i<v?txt(29+w*(i+.5),78,unitlen,w-2,ink,13):'')))+handle([29+v*w,103],w),
      '每'+unit+' '+unitlen,'已量 '+v+unit,'共 '+(est?'约 ':'')+fmt(v*unitlen),measure,'连续量 '+v+unit+'，每'+unit+(est?'约 ':' ')+unitlen+measure+'，累计'+(est?'约 ':' ')+fmt(v*unitlen)+measure+'。'];
  },why,' '+unit,'已量');
  useUnit('math.meter-centimeter-length-unit-exchange','米和厘米怎样换？','长度一共 2 米，按 1 米一段。',2,'米',100,'厘米','2 米为 2×100＝200 厘米。');
  useUnit('math.calibrate-a-body-based-length-unit-before-estimating-another-object','用小林的三拃估长度','同样的手势每拃约 13 厘米，挡板长约 3 拃。',3,'拃',13,'厘米','3×13＝39，挡板长约 39 厘米。',true);
  useUnit('math.translate-between-single-foot-advances-and-paired-steps-in-a-labeled-diagram','一整步有几跬？','按题中示意图，1 步＝2 跬，累计 4 步。',4,'步',2,'跬','按图中的约定，4 步相当于 4×2＝8 跬。');
  useUnit('math.recalibrate-a-hand-span-when-the-measurer-changes','到底用谁的一拃来估？','小冬一拃约 12 厘米。实际是小雨量了 4 拃，选用小雨一拃约 15 厘米的长度。',4,'拃',15,'厘米','15＋15＋15＋15＝60，书架长约 60 厘米。',true);
  useUnit('math.bnu-three-upper-hundred-pace','十米绳怎样量完百米步道？','每次从上次终点接着量，每段正好一根 10 米绳长。',10,'次',10,'米','100÷10＝10，要量 10 次。');
  useUnit('math.read-length-in-decimetres-and-centimetres','40 厘米正好分成几段 10 厘米？','每段 10 厘米为 1 分米。',4,'分米',10,'厘米','40 厘米是 4 个 10 厘米，合 4 分米。');
  useUnit('math.convert-historical-length-with-a-specified-shi-to-metric-standard','旧巷九尺大约几米？','本题用三尺约一米作换算依据。每三尺记一组，旧巷宽九尺。',3,'组',1,'米','9÷3＝3，按题中近似关系约为 3 米。',true);
  const extraCm=(id,title,task,whole,part,start,why)=>movable(id,title,task+' 拖动端点，从整米处再向右量。',start,0,Math.max(20,part+5),1,v=>{
    const s=172/(100*whole+Math.max(20,part+5)),x=31+s*100*whole;
    return [r(whole,i=>b(31+100*s*i,63,100*s,29,pales[i%2],1,palette[i%2],1.5)+txt(31+s*(50+100*i),83,'1 米',60))+
      (v?b(x,63,s*v,29,warm,0,ochre):'')+seg([x,54],[x,102],ink,1,'3 2')+handle([x+s*v,77],s)+note(118,122,'另加 '+v+' 厘米'),
      '整米 '+whole,'增加 '+v+' 厘米','共 '+(whole*100+v)+' 厘米','即 '+fmt(whole+v/100)+' 米','每厘米是 0.01 米。把额外的 '+v+' 厘米换成 '+fmt(v/100)+' 米，再加上整米数。'];
  },why,' 厘米','额外长度');
  extraCm('math.convert-mixed-metric-measures-by-separating-whole-and-part','书柜高 1 米 8 厘米','一整米之外还有 8 厘米。',1,8,12,'8 厘米为 0.08 米，所以应记作 1.08 米。');
  extraCm('math.bnu-two-upper-metre-extra','两根米绳还多 35 厘米','沙发长度先量满 2 米，再调到多出 35 厘米。',2,35,20,'共 2 米 35 厘米，也可写为 235 厘米。');
  extraCm('math.bnu-three-upper-decimal-height','一米九厘米，小数点后哪一位写 9？','身高记录用米表示，把额外长度调到 9 厘米。',1,9,14,'1 米加 0.09 米为 1.09 米。9 在百分位。');
  const alignLengths=(id,title,task,why,rope=false)=>inspect(id,title,task,rope?['弯着','理直','对齐左端']:['错开','对齐左端'],v=>{
    const done=v===(rope?2:1),x=done?36:78;
    const red=rope&&v===0?wire([[78,64],[110,40],[142,64],[174,40]],coral,5):seg([x,54],[x+120,54],coral,6);
    return [red+seg([36,103],[186,103],blue,6)+(done?l(36,29,36,122,ink,1.7,'4 3')+l(156,38,156,117,ink,1,'3 3'):''),
      done?'左端重合':'左端未对齐',rope&&!v?'上绳弯曲':'两条平直',done?'比较右端':'先整理位置',done?'示例下条较长':'长度不变','比较时不能拉伸物品。让两根平行摆放、一端齐平，再看另一端伸出多少。'];
  },why);
  alignLengths('math.compare-bent-cords-with-aligned-ends','一根弯，一根直，怎么比长短？','示例中每根绳子的实际长度保持不变。','先轻轻理直两根绳子，不拉长它们，再把左端对齐。',true);
  alignLengths('math.bnu-two-upper-stick-check','不靠直尺怎样比较两根木条？','两根直木条原先错开，比较它们对齐前后的右端。','把同一侧的端点对齐，另一侧伸出较多的木条更长。');
  const handSpan=(id,title,q,steps1,steps2,why)=>inspect(id,title,q,['较长单位','较短单位','放在一起'],v=>{
    const row=(n,y,c)=>r(n,i=>b(29+178*i/n,y,178/n,34,pales[c],1,palette[c],1.5)+symbol('hand',29+178*(i+.5)/n,y+17,19,palette[c]));
    return [b(29,30,178,96,ice,2,ink)+(v===1?'':row(steps1,36,0))+(v===0?'':row(steps2,86,1)),
      '同一张桌面','大单位 '+steps1+' 次','小单位 '+steps2+' 次','长度没有变','两个端点固定，单位一次覆盖的距离越短，量完同一段就需要更多次。'];
  },why);
  handSpan('math.length-compare-varying-informal-units','同一张桌面，六拃还是四拃？','切换两种长短不同的单位，注意左右端点都不变。',4,6,'桌面长度相同。小拃要量 6 次，大拃只需量 4 次。');
  handSpan('math.bnu-two-upper-common-unit','五掌与六掌，测量结果为何不同？','在同一张桌上比较两人的掌长。',5,6,'两人的手掌长度可能不同。相同的桌长，用较短的手掌要量更多次。');
  inspect('math.length-transfer-marked-strip','木板不能挪，纸带应记下什么？','使用一条纸带转移第一块板的长度，再移到另一块板处比较。',['记起点','记终点','移纸带'],v=>{
    const y=v===2?91:36;
    return [b(43,43,115,19,warm,1,ochre)+b(43,98,149,19,warm,1,ochre)+b(27,y-8,181,22,'#b6dddcd9',2,jade)+
      l(43,y-11,43,y+17,blue,2)+(v?l(158,y-11,158,y+17,blue,2):''),
      '第一块板',v?'标了两端':'只有一端',v?'两标记间为板长':'还不能确定',v===2?'对齐比较':'纸带不伸长','两个记号之间的距离保留了第一块板同一条边的长度。移动纸带时保持它的长度不变。'];
  },'在同一条纸带上记下要比较的那一条边的两个端点。');
  movable('math.bnu-two-upper-team-measure','纸条第二次从哪里开始量？','把右边纸条移到第一段末尾，检查是否有重叠或漏量。',2,-2,2,1,v=>{
    const x=118+8*v;
    return [b(41,61,77,36,mint,0,jade,1.6)+b(x,61,77,36,'#96c9eb9c',0,blue,1.6)+l(118,38,118,117,orange,2,'4 3')+handle([x,79],8),
      '同一段纸条',v>0?'留下空隙':v<0?'两次重叠':'首尾相接','偏移 '+Math.abs(v),v?'需要调整':'准确接量','这一次的头要紧接上一次的尾，避免中间空一段或把一段重复量。'];
  },'纸条的头要接在前一次的终点。','','接头偏移');
  movable('math.select-body-span-for-purpose','从教学楼走到操场，用身体哪个长度？','用脚印模拟每一步的落点。相邻两个落点之间表示一步，观察如何累计。',4,1,9,1,v=>[
    b(22,44,192,65,ice,4,ink)+r(v+1,i=>at(34+18*i,i%2?91:63,ellipse(0,0,7,4,i?v===i?gold:mint:warm,jade),1,i%2?15:-15))+
    seg([34,123],[34+18*v,123],blue,2),'落点 '+(v+1)+' 个','间隔 '+v+' 个','走 '+v+' 步','可边走边计数','先选用步长作参照，再记录走过的步数。实际步长会有差别，只适合估测。'
  ],'步长适合在行走时估量这类距离。',' 步','已走');
  movable('math.add-adjacent-segments','A 到 C，哪两段首尾相接？','A、B、C 从左到右共线。保持 AB＝6 厘米，调到 BC＝4 厘米。',2,1,7,1,v=>{
    const x=116+13*v;
    return [seg([38,82],[116,82],jade,4)+seg([116,82],[x,82],blue,4)+named([38,82],'A',0,-19)+named([116,82],'B',0,-19)+note(x,63,'C')+handle([x,82],13)+dim([38,94],[x,94],(6+v)+' 厘米',ink,-24),
      'AB＝6','BC＝'+v,'AC＝'+(6+v),'B 在 A、C 之间','B 把 AC 分成没有重叠的两段，所以 AC＝AB＋BC。'];
  },'AC＝6＋4＝10 厘米。',' 厘米','BC');
  movable('math.extend-a-short-ruler-measurement-by-marking-each-contiguous-segment','短尺两次量满，第三段怎么接？','尺长 15 厘米，前两段都量足。把末段调到 8 厘米。',5,1,15,1,v=>[
    r(2,i=>b(27+i*60,48,60,30,pales[i],0,palette[i])+note(57+i*60,68,'15'))+b(147,48,v*4,30,warm,0,ochre)+graduated(147,80,60,15,5)+handle([147+4*v,63],4),
    '前两段 30','最后一段 '+v,'共 '+(30+v),'厘米','第三次从第二段的末尾接着量，长度只计到纸条实际终点。'
  ],'15＋15＋8＝38 厘米。',' 厘米','末段');
  movable('math.pep3a-ruler-fine','六厘米再加八小格','每小格 1 毫米。保持前段 6 厘米，拖到多出 8 小格。',4,0,9,1,v=>{
    const x=29+(60+v)*2.5;
    return [graduated(29,81,175,70,10)+b(29,54,x-29,22,mint,2,jade)+l(179,37,179,89,orange,2,'3 3')+handle([x,64],2.5),
      '6 厘米＝60 毫米','另有 '+v+' 格','共 '+(60+v)+' 毫米','每格 1 毫米','统一换成毫米后相加，60＋'+v+'＝'+(60+v)+' 毫米。'];
  },'6 厘米等于 60 毫米，再加 8 毫米，共 68 毫米。',' 格','多出');
  inspect('math.bnu-three-lower-height-near','四组中哪一对相差最小？','图中以 125 厘米为共同起点，只展示上方的差异。逐组比较两根柱的顶端。',['第一组','第二组','第三组','第四组'],v=>{
    const [a,q]=[[130,140],[139,143],[140,145],[141,142]][v];
    return [[a,q].map((z,i)=>b(58+i*69,127-(z-125)*4.5,45,(z-125)*4.5,pales[i],2,palette[i])+note(80+i*69,120-(z-125)*4.5,z)).join('')+
      l(35,127,198,127,ink,2),'单位 厘米',q+'−'+a,'差 '+(q-a),'起点 125','比较两个读数的差，不需要比较哪一对的身高总和更大。'];
  },'四组身高差分别为 10、4、5、1 厘米，141 与 142 厘米这组最接近。');
  movable('math.bnu-three-upper-distance-scale','直路和绕路相差多远？','直线距离 1000 米，改变绕路的中间点，让小路长度达到 1200 米。',1100,1000,1400,20,v=>{
    const A=[38,115],B=[198,115],M=[118,115-.08*Math.sqrt(v*v-1000000)];
    return [seg(A,B,jade,3)+wire([A,M,B],blue,3)+mark(A)+mark(B)+mark(M,orange,5),
      '直线 1000','小路 '+v,'多走 '+(v-1000),'米','示例折线路线的起点与终点相同。实际走过的长度减去直线距离，得到多走的路。'];
  },'1200−1000＝200 米。',' 米','小路长度');


  const decimetre=(id,title,q,why)=>movable(id,title,q+' 一整条为 1 米，把它等分成 10 个 1 分米。',4,1,10,1,v=>[
    r(10,i=>tap(0,i+1,b(28+i*18,59,18,33,i<v?mint:ice,0,jade,1.1)))+dim([28,47],[208,47],'1 米',ink,12)+handle([28+18*v,93],18),
    v+' 分米','占 '+v+'/10','等于 '+fraction(v,10)+' 米','即 '+fmt(v/10)+' 米','每一分米是十分之一米。选中 '+v+' 份，用分数和小数表示的是同一段长度。'
  ],why,' 分米','截取');
  decimetre('math.bnu-three-upper-tenths-meter','六分米木条怎样用米标注？','把绿色长度调到 6 分米。','6 分米为一米的十分之六，标作 0.6 米。');
  decimetre('math.read-tenths-of-a-metre-from-decimetre-intervals','把六分米换成分数米','从 0 处选中 6 个小段，再约分。','6 分米＝6/10 米＝3/5 米。');
  movable('math.bnu-three-upper-ruler-count','小车向前几格，读数怎样变？','小车前轮起点对准 0.38 米。每小格 1 厘米，前进 2 格。',0,0,4,1,v=>{
    const x=46+33*v;
    return [r(6,i=>l(46+33*i,89,46+33*i,105,ink,1.6)+txt(46+33*i,123,38+i,27,ink,13))+l(27,89,215,89)+
      at(x,82,b(-26,-20,35,14,sky,4,blue)+b(-18,-29,17,10,mint,3,jade)+bead(0,0,6,ink)+bead(-19,0,6,ink))+handle([x,42],33),
      '起点 38 厘米','走 '+v+' 厘米','到 '+(38+v)+' 厘米',fmt((38+v)/100)+' 米','下方刻度用厘米标注。前进 '+v+' 厘米，在米的读数上增加 '+fmt(v/100)+' 米。'];
  },'38＋2＝40 厘米，对应 0.40 米。',' 格','前进');
  movable('math.decimetre-borrow-from-metre','纸条 38 厘米，能量满几分米？','纸条按 10 厘米一段划分，逐段量取完整的分米。',1,0,3,1,v=>[
    b(23,44,190,33,ice,0,ink)+r(v,i=>b(23+i*50,44,50,33,pales[i%2],0,palette[i%2],1.4)+note(48+i*50,65,'1分米'))+graduated(23,80,190,38,10)+handle([23+50*v,44],50),
    '纸条 38 厘米','已量 '+v+' 分米','余 '+(38-10*v)+' 厘米',v===3?'不足一分米':'还可再量','一分米为 10 厘米。量出 '+v+' 个完整的 10 厘米后，还余 '+(38-10*v)+' 厘米。'
  ],'38 厘米＝3 分米 8 厘米。',' 分米','量出');
  movable('math.same-unit-estimate-correction','估长还是估短了？','橡皮估计长 5 厘米，实测 4 厘米 7 毫米。把实测值调到 47 毫米。',44,40,55,1,v=>[
    b(27,46,160,21,warm,2,ochre)+b(27,83,v*3.2,21,mint,2,jade)+l(187,35,187,120,ink,1.6,'4 2')+handle([27+v*3.2,94],3.2),
    '估长 50 毫米','实测 '+v+' 毫米','相差 '+Math.abs(50-v),v===50?'估计相同':v<50?'估得偏长':'估得偏短','橙条表示估计值，绿条表示实际长度。第一条比第二条伸得远时，表示估长了。'
  ],'50−47＝3 毫米，估长 3 毫米。',' 毫米','实测');
  movable('math.coil-full-turns','30 圈线，每圈六十厘米','把圈数调到 30。用同样大小的圆环表示等长的一圈。',20,1,30,1,v=>[
    grid(28,32,18,10,3,(x,y,i)=>tap(0,i+1,d(x+9,y+9,7,'none',i<v?jade:'#ccdadd',2.1)))+meter(28,110,180,v,30),
    '每圈 60 厘米','共 '+v+' 圈',v*60+' 厘米',fmt(.6*v)+' 米','先算总厘米数，再除以 100 化成米。共 '+60*v+' 厘米，为 '+fmt(.6*v)+' 米。'
  ],'60×30＝1800 厘米，即 18 米。',' 圈','圈数');
  movable('math.small-length-stack-divide-per-layer','怎样从一叠纸估计一张纸的厚度？','20 张纸叠齐，示例用放大图显示总厚度。改变总厚度，保持张数不变。',2,1,4,.5,v=>{
    const y=129-25*v;
    return [r(20,i=>b(51,y+i*v*1.25,130,v*1.25,i%2?mint:sky,0,ink,.55))+l(193,y,193,129,jade)+pointer([193,y],25),
      '20 张纸','总厚 '+v+' 毫米','单张约 '+fmt(v/20,3),'毫米','纸张厚度相同且叠放紧密时，把总厚度平均分为 20 份，就能估计单张厚度。'];
  },'单张厚度约等于整叠厚度除以 20。',' 毫米','总厚度');
  movable('math.compare-distance-table-in-ten-thousand-km','把千米数换成万千米','示意星图距离 67000000 千米。调节以一万千米为一份的份数，核对原数。',6500,6000,7000,100,v=>[
    b(25,39,186,44,mint,4,jade)+txt(81,67,v,90,ink,20)+l(121,39,121,83,jade,2)+txt(164,67,'0000',78,blue,20)+note(118,115,'每份 10000 千米'),
    '按万计 '+v,'万千米',v*10000,'千米','左边的份数乘 10000，得到 '+v*10000+' 千米。由千米改为万千米则除以 10000。'
  ],'67000000÷10000＝6700，写作 6700 万千米。',' 万千米','距离');
  movable('math.pep4b-finer','9 毫米放在米的哪一位？','下方标尺是 1 厘米的放大图，每小格为 1 毫米，量到第 9 格。',6,1,10,1,v=>[
    graduated(28,73,180,10,1)+b(28,45,18*v,24,mint,0,jade)+handle([28+18*v,57],18)+note(118,133,'局部放大 · 每格一毫米'),
    v+' 毫米','1 米＝1000 毫米',v+'/1000 米',fmt(v/1000,3)+' 米','毫米数除以 1000 得到米数。单个毫米对应米的千分位。'
  ],'9 毫米＝9/1000 米＝0.009 米。',' 毫米','长度');
  inspect('math.mixed-length-rank-ties','三种跳远记录，实际有几种长度？','一米四十厘米、一百四十厘米、一点四米。把三人记录换为同一单位。',['原记录','化厘米','化米'],v=>[
    r(3,i=>b(29,28+37*i,178,26,pales[i],2,palette[i])+txt(118,46+37*i,v===1?'140 厘米':v===2?'1.4 米':['1 米 40 厘米','140 厘米','1.4 米'][i],145)),
    '1 米＝100 厘米','40 厘米＝0.4 米','全长相同','只有一种长度','三条记录写法不同，换成相同单位后长度相等。'
  ],'1 米 40 厘米＝140 厘米＝1.4 米。三人只有一种长度。');
  movable('math.campus-plan-recheck','校园基准线的东段还剩几厘米？','全长 90 米，西段空地 20 米，中间教学楼 40 米。按 1∶1000 在示意图中分段。把蓝段调到 40 米。',30,20,60,10,v=>{
    const x=68+2*v;
    return [b(28,49,180,34,mint,0,jade)+b(68,49,2*v,34,sky,0,blue)+handle([x,66],20/10)+graduated(28,88,180,9,1)+note(118,34,'图上长度 · 厘米'),
      '西段 20 米','教学楼 '+v+' 米','东段 '+(70-v)+' 米','图长 '+(70-v)/10+' 厘米','比例尺 1∶1000 表示图中 1 厘米对应实际 1000 厘米，即 10 米。画面为示意，不代表屏幕实际尺寸。'];
  },'实际东段长 90−20−40＝30 米，图上长度 3 厘米。',' 米','教学楼长');
  movable('math.length-estimate-unit-using-benchmark','一支铅笔，记米还是厘米？','示例铅笔长 16 厘米。拖动笔尖，比较两种单位记录同一长度时的数值。',14,8,18,1,v=>{
    const w=v*10;
    return [graduated(27,86,180,18,2)+b(27,56,w-15,19,warm,1,ochre)+polygon([[27+w-15,56],[27+w,65.5],[27+w-15,75]],sun,ochre,1)+handle([27+w,65],10),
      v+' 厘米',fmt(v/100)+' 米','同一长度','厘米更方便','以厘米记录时能直接读出完整厘米数，用米表示则通常要用到小数。'];
  },'普通铅笔的长度通常用厘米记录。小时表示时间。',' 厘米','铅笔长');
  movable('math.length-unit-same-place-different-object','教室门大约高两个什么单位？','用每段 1 米的标尺作参照，调到门顶与第二段末端相齐。',1.5,1,2.5,.25,v=>{
    const y=133-43*v;
    return [b(74,y,63,43*v,warm,1,ink,2)+d(126,y+43*v*.57,3.5,ochre)+r(2,i=>b(155,47+43*i,14,43,pales[i],0,jade)+note(194,73+43*i,'1 米'))+pointer([103,y],43),
      '门高 '+v+' 米','合 '+100*v+' 厘米','标尺共 2 米','比较门顶','2 厘米只是一小段，教室门的高度约为两根一米长的标尺首尾相接。'];
  },'教室门高约 2 米。',' 米','门高');
  movable('math.length-mm-dm-km-scale-selection','硬卡片厚度该用哪个单位？','示意侧面已经放大。以毫米量取短距离，比较同一厚度对应的分米数。',1,.5,3,.5,v=>[
    b(36,115-v*27,136,v*27,sky,2,blue,1.6)+r(4,i=>l(179,115-i*27,197,115-i*27,ink)+note(209,119-i*27,i))+pointer([112,115-v*27],27),
    '示例厚度',v+' 毫米',fmt(v/100,3)+' 分米','毫米便于记录','右侧每段 1 毫米。薄物体的厚度用毫米记录方便，用较大的分米、千米则要写成很小的小数。'
  ],'硬卡片厚度优先选毫米。',' 毫米','厚度');
  const scalePan=(weight,u,art)=>b(51,92,134,41,mint,6,ink,1.7)+b(67,101,102,23,ink,4)+txt(118,118,weight+' '+u,92,ivory,15)+b(41,83,154,10,sky,4,ink,1.4)+art;
  movable('math.mass-g-kg-tonne-choose-convert','一只苹果该用什么质量单位？','示例设每只苹果 180 克。改变苹果数量，比较克和千克的记录。',1,1,3,1,v=>[
    scalePan(180*v,'克',r(v,i=>symbol('fruit',118+(i-(v-1)/2)*42,63,39))),
    '每只 180 克','共 '+v+' 只','总计 '+180*v+' 克','合 '+fmt(.18*v)+' 千克','一只苹果是较轻的物品。克可以直接表示它的质量，千米是长度单位。'
  ],'普通苹果的质量用克记录较合适。示例重量仅为演示值。',' 只','苹果');
  inspect('math.pep3a-scale-label','电子秤上的 8 应抄到哪一栏？','比较同一质量换成克和千克后的记录，注意读数旁边的单位。',['看原秤','换成克'],v=>[
    scalePan(v?8000:8,v?'克':'千克',at(118,53,p('M-19-10L-34-18L-30 6L-20 11Q-17 29 0 29Q17 29 20 11L30 6L34-18L19-10Q0-21-19-10Z',warm,ochre,1.6)+d(-10,1,3,ink)+d(10,1,3,ink)+d(0,13,5,ink))),
    '秤上 8 千克','换算 8000 克','同一质量','数值跟随单位','表格里填入数字 8，要与原秤上显示的千克一致。'
  ],'8 应填入千克栏。');
  movable('math.pep3a-close-weight','两个橙子外观相近，质量一样吗？','第一只重 166 克。调节第二只的读数到 162 克，比较两次测量。',164,160,170,1,v=>[
    scalePan(v,'克',d(118,57,24,orange,ochre,1.5)+ellipse(124,31,8,3,grass,jade)),
    '第一只 166 克','第二只 '+v+' 克','相差 '+Math.abs(166-v)+' 克',v===166?'同样重':v<166?'第一只重':'第二只重','相同的单位可以直接比较，用较大读数减去较小读数，得到相差的克数。'
  ],'166−162＝4 克。',' 克','第二只');
  movable('math.pep3a-weight-anchor','两克大约是几个回形针？','题中每个回形针约重 1 克。将它们放在示意秤上，和 2 克的小虫比较。',1,1,4,1,v=>[
    scalePan(v,'克',r(v,i=>at(118+(i-(v-1)/2)*28,54,p('M2-8V10A4 4 0 0 1-6 10V-12A7 7 0 0 1 8-12V12A9 9 0 0 1-10 12V-10','none',blue,2.7)))),
    '每件约 1 克','共有 '+v+' 件','约 '+v+' 克','目标约 2 克','估量很轻的小物品，要选质量接近且容易想象的参照。'
  ],'按题意，两枚约一克的回形针合计约 2 克。',' 枚','回形针');
  movable('math.pep3a-idiom-weight','按题设十六两制找半斤','题中 1 斤＝16 两。用一排 16 格表示 1 斤，移动分界让两边相等。',6,1,15,1,v=>[
    r(16,i=>b(30+11*i,53,11,42,i<v?mint:sky,0,ink,1))+handle([30+v*11,95],11),
    '共 16 两','左 '+v+' 两','右 '+(16-v)+' 两',v===8?'正好各半':'还未等分','同一排格子共 16 格，分界线左右各 8 格时两边正好相等。'
  ],'只按本题的旧制约定，半斤为 16÷2＝8 两。',' 两','左侧');
  movable('math.bnu-three-lower-ton-ref','大象约两吨，换作多少千克？','用 1000 千克作为 1 吨的单位，观察两份和三份的千克数。',1,1,3,1,v=>[
    r(v,i=>b(27+60*i,53,56,44,sky,5,blue)+txt(55+60*i,79,1000,50,blue))+note(118,121,'每格 1000 千克'),
    '每吨 1000 千克','约 '+v+' 吨','约 '+v*1000+' 千克','保留约数','吨换成千克时，数值乘 1000。原来是约数，换单位后仍然是约数。'
  ],'约 2 吨就是约 2000 千克。',' 吨','质量');
  movable('math.bnu-three-lower-mass-caption','三袋米怎样表示小鹿的质量？','一袋米 6 千克，小鹿约重三袋米。',2,1,4,1,v=>[
    scalePan(v*6,'千克',r(v,i=>b(118+(i-v/2)*35,40,33,42,warm,5,ochre)+txt(134+(i-v/2)*35,65,6,26,ochre))),
    '每袋 6 千克','共有 '+v+' 袋','总质量 '+v*6,'千克','将每袋净重 6 千克与袋数相乘，得到用作参照的总质量。'
  ],'小鹿质量约为 6×3＝18 千克。',' 袋','袋数');
  movable('math.mixed-packets-kilogram','纸面配货，离一千克还差多少？','已有一包 600 克的米，逐包加入每包 200 克的小包。',1,0,3,1,v=>[
    scalePan(600+200*v,'克',b(50,36,62,46,mint,4,jade)+txt(81,63,600,50)+r(v,i=>b(115+24*i,45,22,37,warm,2,ochre)+txt(126+24*i,68,200,21,ochre,10))),
    '已有 600 克','又加 '+200*v+' 克','目标 1000 克',v===2?'正好 1 千克':v<2?'差 '+(400-200*v)+' 克':'超出 200 克','把一千克换成 1000 克，每加一包就多出 200 克。'
  ],'1000−600＝400 克，需要 400÷200＝2 包。',' 包','小包');
  movable('math.jin-liang-label-in-grams','按十两制换算表，每两多少克？','本表约定 1 斤＝10 两＝500 克。把 500 克平均分成 10 份，每份为 1 两。',4,1,10,1,v=>[
    r(10,i=>tap(0,i+1,b(28+i*18,47,18,48,i<v?mint:ice,0,jade)+txt(37+i*18,76,50,15,ink,11)))+handle([28+v*18,98],18)+note(118,127,'整条 500 克'),
    '共 10 两','选 '+v+' 两','即 '+50*v+' 克','1 两为 50 克','每一格都是 1 两，十格合计为 500 克，按本题给出的换算表计算。'
  ],'按本表 1 两＝500÷10＝50 克。',' 两','取出');

  return labs;
})();
