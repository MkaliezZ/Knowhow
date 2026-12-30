// Unlike a map, a Euclidean construction needs a single scale on both
// axes. Preserve that scale when fitting the diagram to a phone screen.
const maths864Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-864-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'z864-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const warm='#f5d5a4',night='#133e50';

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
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
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';

  const salmon='#ffe1cf',ice='#f0f5f8',violet='#7c5c9c';
  const palette=[jade,blue,ochre,violet],pales=[mint,sky,warm,'#eedff8'];
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const tileGrid=(w,h,draw=null,s=Math.min(161/w,95/h),x=118-w*s/2,y=78-h*s/2)=>{
    const g=grid(x,y,s,w,h,(a,b,j)=>draw?draw(a,b,j,j%w,Math.floor(j/w),s):sq(a,b,s,ice,'#b3cccb',.9));
    return {g,x,y,s,W:w*s,H:h*s,P:boxPoints(x,y,w*s,h*s)};
  };

  const violetTone='#755786',muted='#7a999d',smoke='#b9d1d1';
  const xy=(P,places=2)=>'('+P.map(v=>fmt(v,places)).join(', ')+')';
  const shift=(pts,dx,dy)=>pts.map(P=>addV(P,[dx,dy]));
  const degreesTo=(A,B)=>degrees(Math.atan2(B[1]-A[1],B[0]-A[0]));
  const arrowIcon=(P,c,a=0,s=1)=>at(...P,p('M-15-5H1V-11L16 0L1 11V5H-15Z',c,ink,1.3),s,a);
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const formatShift=(v,axis=0)=>v===0?'不动':(v>0?(axis?'上':'右'):(axis?'下':'左'))+Math.abs(v);
  const offset=(dx,dy)=>[dx&&formatShift(dx),dy&&formatShift(dy,1)].filter(Boolean).join('、')||'不动';
  const vector=(A,B,c=teal,dash='')=>distance(A,B)<9?seg(A,B,c,2):arrow(A,B,c,dash);

  // Positive y points up in all problems. Only the last mapping step uses
  // screen coordinates. A square always stays square after the mapping.
  const axes=(xmin,xmax,ymin,ymax,show=true,cell=1,area=[20,18,199,120])=>{
    const [x,y,w,h]=area,s=Math.min(w/(xmax-xmin),h/(ymax-ymin)),midX=(xmin+xmax)/2,midY=(ymin+ymax)/2;
    const map=([a,z])=>[x+w/2+(a-midX)*s,y+h/2-(z-midY)*s];
    const O=map([0,0]),[L,T]=map([xmin,ymax]),[R,B]=map([xmax,ymin]),gridX=Math.ceil(xmin/cell),gridY=Math.ceil(ymin/cell);
    const grid=r(Math.floor(xmax/cell)-gridX+1,i=>{const u=map([(i+gridX)*cell,0])[0];return l(u,T,u,B,'#d3e5e3',.85)})+
      r(Math.floor(ymax/cell)-gridY+1,i=>{const u=map([0,(i+gridY)*cell])[1];return l(L,u,R,u,'#d3e5e3',.85)});
    const g=grid+(show&&ymin<=0&&ymax>=0?arrow([L,O[1]],[R,O[1]],'#45616a'):'')+(show&&xmin<=0&&xmax>=0?arrow([O[0],B],[O[0],T],'#45616a'):'');
    return {g,grid,map,O,s,L,T,R,B,from:([u,z])=>[(u-O[0])/s,(O[1]-z)/s]};
  };
  const pairResult=(heading,l1,l2,l3,svg,summary,why,footer='')=>[board(heading,l1,l2,l3,svg)+footer,summary,why];
  const perpendicular=(A,H,B,colour=jade)=>seg(A,H,colour,2.3)+squareMark(A,H,B,6,colour)+mark(H,colour);
  const shapeEdge=(pts,c=blue)=>pts.length===1?mark(pts[0],c,4):pts.length===2?seg(...pts,c,3):polygon(pts,c+'26',c,2);
  const movePrompt='橙点左右拖，蓝点上下拖。也可用下方滑条逐格调整。';
  const xyControl=(P,U,s,ix=0,iy=1)=>l(U[0],27,U[0],129,smoke,2)+dashed(P,U,blue,1)+handle(P,s,ix)+drag(iy,bead(...U,7,blue)+d(...U,16,'transparent'),-s,true);


  // A marker may be just one vertex of the object being moved. Preserve
  // the full displacement vector at all of its vertices, even in trial states.
  const moveCard=(id,title,q,pts,vectorTarget,why,details={},style='object')=>{
    const [goalX,goalY]=vectorTarget,[P]=pts,
      {cx=0,cy=0,xName='横向位移',yName='纵向位移',extra=()=>'',note:explain,formula,report=0,showAxes=true}=details,
      loX=Math.min(0,goalX)-1,hiX=Math.max(0,goalX)+1,loY=Math.min(0,goalY)-1,hiY=Math.max(0,goalY)+1,
      all=[...shift(pts,loX,loY),...shift(pts,hiX,hiY),[0,0]],limits=axis=>[Math.min(...all.map(z=>z[axis]))-1,Math.max(...all.map(z=>z[axis]))+1],
      {g,map,s}=axes(...limits(0),...limits(1),showAxes,1,[20,19,174,118]);
    add(id,title,q+' 负数表示向左或向下。'+movePrompt,[R(xName,loX,hiX,cx,' 格'),R(yName,loY,hiY,cy,' 格')],(x,y)=>{
      const dest=shift(pts,x,y),T=dest[report],A=map(P),Z=map(dest[0]),M=map([P[0]+x,P[1]]),target=map(addV(P,vectorTarget)),focused=map(T),
        current=pts.map(map),moved=dest.map(map),achieved=x===goalX&&y===goalY;
      const figure=(arr,c)=>{
        if(style==='star')return polygon(Array.from({length:16},(_,i)=>polar(mix(arr[0],arr[1]),distance(arr[0],arr[1])*(i%2?.24:.5),-90+22.5*i)),c+'2d',c,1.8);
        if(style==='house')return polygon(arr,c+'26',c,2)+seg(arr[1],arr[4],c);
        return shapeEdge(arr,c);
      };
      const art=g+figure(current,blue)+figure(moved,jade)+dashed(A,M,ochre)+dashed(M,Z,blue)+
        (pts.length>1?mark(focused,jade,5):'')+extra(current,moved,x,y,s)+
        d(...target,8,'none',achieved?jade:orange,2)+xyControl(Z,[211,Z[1]],s);
      const summary=explain?explain(x,y,T):'每个点的横坐标都加 '+x+'，纵坐标都加 '+y+'。';
      return pairResult(achieved?'到达目标':'试移图形',offset(x,y),formula?formula(T):'新点 '+xy(T),achieved?'位移吻合':'还需 '+offset(goalX-x,goalY-y),art,
        summary+' '+(achieved?'已把原标记点放到目标圆圈。':'圆圈表示第一个标记点的目标。'),why,
        pair(93,175,'原位置 '+xy(pts[report]),blue)+pair(267,175,'现位置 '+xy(T),jade));
    });
  };
  moveCard('math.coordinate-translation-add-signed-components','横向与纵向各变多少？','P(−3, 2) 右移 5 格、下移 4 格。',[[-3,2]],[5,-4],'P′＝(−3＋5, 2−4)＝(2, −2)。');
  moveCard('math.bnu-eight-lower-combine','移动后横纵坐标加起来是多少？','从 (−4, 2) 先向右 6，再向上 3。',[[-4,2]],[6,3],'终点为 (2, 5)，横纵坐标之和为 7。',{formula:T=>'坐标和 '+sum(T)});
  moveCard('math.bnu-eight-lower-moved-eaves','屋顶到位，左下角会到哪儿？','屋顶尖从 (4, 5) 到 (9, 2)。跟踪原左下角 (2, 1)。',[[4,5],[6,3],[6,1],[2,1],[2,3]],[5,-3],
    '屋顶与左下角都向右 5 格、向下 3 格。新左下角 (7, −2) 的横坐标是 7。',{report:3,formula:T=>'左下角 x＝'+T[0]},'house');
  moveCard('math.detect-pure-translation-by-corresponding-coordinate-differences','从两个位置还原一次平移','从 P(−3, 4) 移到 P′(2, 1)，读取两坐标各自的变化。',[[-3,4]],[5,-3],'横向位移为 2−(−3)＝5，纵向位移为 1−4＝−3。');
  moveCard('math.compose-and-reverse-coordinate-translations','多步移动怎样合成一次？','从原点开始，先右移 3，左移 1，最后上移 2。直接尝试合成位移。',[[0,0]],[2,2],
    '水平方向 3−1＝2，竖直方向上移 2，合起来向右 2、向上 2。',{extra:([A],_,x,y,s)=>wire([A,addV(A,[s*3,0]),addV(A,[s*2,0]),addV(A,[s*2,-2*s])],violet,1.5,'4 3')});
  moveCard('math.bnu-eight-lower-star','最高点到位，最低点怎样跟随？','星形最高点从 (0, 4) 到 (3, 2)。关注最初在 (0, −4) 的最低点。',[[0,4],[0,-4]],[3,-2],
    '纵向位移为 −2。最低点变到 (3, −6)，纵坐标为 −6。',{report:1,formula:T=>'最低 y＝'+T[1]},'star');
  moveCard('math.bnu-eight-lower-mismatch','A 的位移怎样传给 B？','将 A(1, 2) 移到 (5, 1)，线段上原 B(3, 4) 也作同样平移。',[[1,2],[3,4]],[4,-1],
    'A 的纵坐标减少 1，B 也下降 1。B′＝(7, 3)，纵坐标为 3。',{report:1,formula:T=>'B′ '+xy(T)});
  moveCard('math.bnu-eight-lower-contrast','三个顶点要怎样一起走？','把示例三角形每个顶点都右移 3、下移 2。',[[0,3],[0,0],[4,0]],[3,-2],
    '每个点沿相同方向移动相同距离，整个变换是一次平移。',{note:(x,y)=>'三个顶点同步位移 '+xy([x,y])+'，三角形形状、大小和朝向都不变。'});
  moveCard('math.triangle-common-shift','三角形平移后顶点 B 在哪里？','标记点 B(−1, 4) 随整个图形右移 3 格、下移 2 格。',[[-1,4],[-2,1],[1,1]],[3,-2],
    'B′＝(−1＋3, 4−2)＝(2, 2)。',{formula:T=>'B′ '+xy(T)});
  moveCard('math.bnu-five-upper-translate-shape','只给左下角位置，能移动整个图形吗？','左下角由第 3 列第 2 行移到第 3 列第 7 行。示例长方形的其他角同步移动。',[[3,2],[7,2],[7,4],[3,4]],[0,5],
    '列号不变，行号加 5，其余各角也必须向上移动 5 格。',{note:(x,y)=>'每个角都在原列号上加 '+x+'，在原行号上加 '+y+'。'});


  const transport=(id,title,q,steps,kind,why)=>{
    const {map,s,g}=axes(-1,16,-2,5,false);
    const y=map([0,1])[1];
    const icon=(x,c)=>{
      if(kind==='arrow')return arrowIcon([x,y],c,0,.86);
      if(kind==='flag')return seg([x,y+17],[x,y-28],ink,2)+polygon([[x,y-28],[x+25,y-16],[x,y-6]],c,ink,1.6);
      if(kind==='triangle')return polygon([[x,y+11],[x+14,y-21],[x+33,y+11]],c,ink,1.4)+mark([x+16.5,y+11],orange,4);
      if(kind==='centre')return star([x,y],18,c)+mark([x,y],orange,4);
      return b(x,y-20,40,30,c,3,ink,1.6);
    };
    const dir=kind==='centre'?-1:1,base=dir===1?2:11;
    movable(id,title,q+' 拖动下方圆点。浅色为起始位置，绿色为当前图形。',Math.max(1,steps-2),0,steps+1,1,v=>{
      const A=map([base,1]),B=map([base+dir*v,1]),line=y+32;
      return [g+(kind==='card'?r(12,i=>txt(map([i,0])[0],35,i,11,ink,10)):'')+icon(A[0],sky)+icon(B[0],'#6cceb8bc')+dashed(A,[A[0],line])+dashed(B,[B[0],line])+
        vector([A[0],line],[B[0],line],ochre)+handle([B[0],line],s*dir),dir<0?'向左平移':'向右平移','移动 '+v+' 格','对应距离相等','朝向不变',
        '各个点都沿同一方向平移 '+v+' 格，图形的大小、形状、朝向不变。'];
    },why,' 格','平移距离');
  };
  transport('math.bnu-eight-lower-direction','整幅图向左，中心点呢？','把星形整体向左移动 6 格，跟踪中间的标记。',6,'centre','中心点和其他点一样，都向左移动 6 格。');
  transport('math.bnu-eight-lower-matching-direction','只平移会改变箭头方向吗？','原箭头朝右，移动后比较两个箭头的尖端。',5,'arrow','平移保持方向，箭头仍朝右。');
  transport('math.pep3b-translate','三角形的中点也平移吗？','把三角形整体右移 5 格。橙色标记表示底边中点。',5,'triangle','底边中点跟随整图右移 5 格，仍为新底边的中点。');
  transport('math.bnu-three-lower-shape-choice','导向牌移到另一端，方向会变吗？','试着移动朝右的箭头，始终不转动牌子。',7,'arrow','平移后箭头仍指向右边。');
  transport('math.translation-vector-grid','平移三角形时要挪几个顶点？','把三角形整体向右平移 3 格，同时看三个点。',3,'triangle','每个顶点都向右 3 格，按原顺序连接即可。');
  transport('math.classify-transform-by-correspondence-and-orientation','小旗怎样移过去？','小旗旗杆和旗尖都向右 5 格，朝向保持不变。',5,'flag','所有点向右平移相同距离，旗面不旋转也不翻折，这是平移。');
  transport('math.pep5a-slide-vector','从第 2 条线到第 9 条线，跨过几格？','从标为 0 的位置起，浅色卡片左边界在第 2 条线。移动到第 9 条线。',7,'card','相隔 9−2＝7 格。数的是相邻两条线之间的间隔。');
  const timelineX=(id,title,task,start,seg1,seg2,seg3,word,why)=>{
    const route=[start,start+seg1,start+seg1+seg2,start+seg1+seg2+seg3],count=seg3===0?2:3,min=Math.min(...route)-1,max=Math.max(...route)+1;
    movable(id,title,task+' 逐步推进，每次都以上一次的停点为新起点。',1,0,count,1,v=>{
      const {g,map,s}=axes(min,max,-1,1,false,1,[22,25,190,105]),x=u=>map([u,0])[0];
      return [g+l(20,100,218,100,ink,1.5)+r(max-min+1,i=>l(x(i+min),97,x(i+min),104,ink,1.5))+
        r(v,i=>vector([x(route[i]),40+i*20],[x(route[i+1]),40+i*20],palette[i]))+
        dashed([x(route[v]),32],[x(route[v]),100],ochre)+mark([x(start),100],blue,5)+bead(x(route[v]),100,7)+
        txt(x(route[v]),124,route[v],35),'起点 '+start,'第 '+v+' 步','当前 '+route[v],offset(route[v]-start,0),
        word+'当前相对起点的横向位移为 '+sign(route[v]-start)+' 格。'];
    },why,'','已走步数');
  };
  timelineX('math.bnu-eight-lower-inverse','还要向右几格才能回到原位？','起点取 0。先左移 9，再右移 4，最后一步演示怎样回到起点。',0,-9,4,5,'先看第二步停下的位置。','两步后还在原位左侧 5 格，需再向右移 5 格。');
  timelineX('math.bnu-three-lower-patch-net','拼画的耳朵退回两格，停在哪里？','把起点记为 0。先向右 6 格，再退回 2 格。',0,6,-2,0,'向右记正，向左记负。','6−2＝4，停在原来位置右侧 4 格。');
  movable('math.bnu-eight-upper-board','棋子沿一行向右走','起点是第 3 列第 4 行，向右走 5 格。观察行号是否改变。',3,0,7,1,v=>{
    const {g,x,y,s}=tileGrid(10,5,null,16,38,32),P=[x+40,y+24],Q=addV(P,[16*v,0]);
    return [g+r(10,i=>txt(x+(i+.5)*s,y+95,i+1,15,ink,10))+r(5,i=>note(25,y+(i+.5)*s+4,5-i))+
      d(...P,6,'none',blue,1.5)+vector(P,Q)+handle(Q,s),'第 '+(3+v)+' 列','第 4 行','向右 '+v+' 格','行号不变','向右移动时只增加列号。3＋'+v+'＝'+(3+v)+'，行号始终为 4。'];
  },'终点列号为 3＋5＝8。',' 格','向右');
  movable('math.bnu-eight-lower-arrow','同一次平移，另一个点移到哪列？','把上方点从第 2 列第 3 行平移到第 7 列第 3 行。观察原来在第 5 列的下方点。',3,0,6,1,v=>{
    const {g,x,y,s}=tileGrid(11,4,null,16,30,39),A=[54,63],B=[102,95],Q=addV(A,[v*s,0]),T=addV(B,[v*s,0]);
    return [g+r(11,i=>txt(x+(i+.5)*s,y+80,i+1,15,ink,10))+vector(A,Q,blue)+vector(B,T)+mark(A)+mark(B)+mark(T,teal,6)+handle(Q,s),
      '同向平移','上点列号 '+(2+v),'下点列号 '+(5+v),'都右移 '+v,'列号增加相同的格数，两个点的行号各自保持不变。'];
  },'第一个点的列号增加 7−2＝5，第二个从第 5 列移到第 10 列。',' 格','向右');
  const smallFish=(P,s,c=teal)=>at(...P,p('M-2-10Q6-8 9 2 Q3 12-12 9Q-20 8-24 3L-34 11V-9L-24 0Q-17-12-2-10Z',c,blue,1.2)+
    p('M-12-8 Q-8 0-12 8','none',blue,1.5)+d(0,0,3.7,paper)+d(0,0,1.9,ink),s);
  movable('math.bnu-eight-lower-fish','小鱼向右游，跟踪鱼眼的横坐标','鱼眼从 (−3, 4) 出发，沿同一行向右游动 8 个单位。',4,0,9,1,v=>{
    const {map,g,s}=axes(-6,8,-1,6),A=map([-3,4]),Q=map([v-3,4]);
    return [g+smallFish(A,.86,sky)+smallFish(Q,.86)+dashed(Q,[Q[0],106])+handle([Q[0],106],s),
      '横坐标 '+(v-3),'纵坐标 4','右移 '+v,'鱼眼 '+xy([v-3,4]),'鱼眼与整条鱼同步移动。新的横坐标为 −3＋'+v+'＝'+(v-3)+'，纵坐标不变。'];
  },'鱼眼横坐标为 −3＋8＝5。','','右移');
  movable('math.tile-two-direction-periods-by-combining-integer-shifts','斜走一步后还差几个横步？','从 (0, 0) 先右 1 上 2，后续每步右 3。点亮横步到达 (10, 2)。',1,0,4,1,v=>{
    const {g,map,s}=axes(-1,14,-1,4),A=map([0,0]),B=map([1,2]),Z=map([1+3*v,2]);
    return [g+vector(A,B)+r(v,i=>vector(map([1+3*i,2]),map([4+3*i,2]),i%2?teal:blue))+d(...map([10,2]),10,'none',orange,2)+handle(Z,3*s),
      '先到 (1, 2)','横步 '+v,'每步右移 3',xy([1+3*v,2]),'斜走一步后纵坐标已经是 2。横坐标还差 9，每个横步贡献 3。'];
  },'横向还需走 (10−1)÷3＝3 步。',' 步','横步');
  movable('math.compute-swept-segment-area-from-perpendicular-displacement-not-travel-distance','横线斜着移动，扫过的高是哪一段？','原线段横放长 6 厘米，平移方向向右 3、向上 4。竖直拖动到 4。',2,1,5,1,v=>{
    const {map,g,s}=axes(-1,11,-1,6,false),A=map([0,0]),B=map([6,0]),D=map([3,v]),C=map([9,v]),F=map([3,0]);
    return [g+polygon([A,B,C,D])+seg(A,B,blue,3)+seg(C,D,blue,3)+perpendicular(D,F,B,orange)+pointer(D,s),
      '底 6 厘米','高 '+v+' 厘米','斜边 '+number(Math.hypot(v,3)),'面积 '+6*v,'平移不改变原线段的长度。对应高是竖直方向的距离，斜向移动距离通常大于这个高。'];
  },'底取原线段 6 厘米，高为竖直位移 4 厘米。水平位移 3 和斜边 5 都不是高。',' 厘米','向上');
  movable('math.bnu-eight-lower-motion','轿厢升高两层是什么变换？','上下拖动黄色把手。比较轿厢四个角和按钮的位置。',1,0,3,1,v=>{
    const y=110-v*26;
    return [b(70,16,93,124,ice,4,ink,1.8)+r(4,i=>l(67,133-i*26,190,133-i*26,ink,1)+note(201,125-i*26,i+1))+
      b(95,110,46,22,'none',2,blue,1.5)+b(95,y,46,22,mint,2,jade,1.8)+l(118,y,118,y+22,ink,1.5)+d(132,y+6,2,orange)+pointer([85,y+11],26),
      '起始 1 层','上升 '+v+' 层','现到 '+(v+1)+' 层','朝向不变','以楼房为参照，轿厢各点沿竖直方向平移同样的距离。'];
  },'轿厢整体上移两层可看作竖直平移。',' 层','上升');
  movable('math.bnu-eight-lower-invariant','平移后的 ∠E 和原角谁大？','顶点 A、B、C 分别对应 D、E、F。让三角形整体右移，观察 B、E 两角。',2,0,4,1,v=>{
    const B=[35,111],C=[94,111],A=polar(B,69,-67),P=[A,B,C],T=shift(P,v*26,0);
    return [polygon(P,sky,blue)+ang(A,B,C,blue,17)+polygon(T,'#91d5bf90',jade)+ang(...T,jade,17)+named(B,'B',-8,14)+
      (v?named(T[1],'E',5,14):'')+handle(T[0],26),'∠B＝67°','∠E＝67°','对应边同向','开口没变','两条角边随三角形一起移动，方向保持不变。对应角之差一直为 0°。'];
  },'B 对应 E，所以 ∠E＝∠B＝67°。',' 格','向右');
  movable('math.bnu-four-upper-lane-parallels','同一段路平移到北面','从校门向东延伸的直路整体向北平移 3 格。北朝上，东朝右。',1,0,4,1,v=>{
    const {g,map,s}=axes(0,10,0,6,false),P=map([1,1]),Q=map([9,1]),A=map([1,1+v]),B=map([9,1+v]);
    return [g+arrow(P,Q,blue)+arrow(A,B,jade)+dashed(P,A)+dashed(Q,B)+pointer(mix(A,B),s),
      '两路都朝东','向北 '+v+' 格','相距 '+v+' 格',v?'所在直线平行':'两线重合','在同一平面内，两条向东的路方向相同。'+(v?'向北移开后，它们所在的直线互相平行。':'移开前它们重合。')];
  },'向北平移 3 格后，方向相同且不重合，两直线平行。',' 格','向北');
  movable('math.translated-strip-overlap','找出前后都被纸条覆盖的格子','原纸条盖第 2 至 6 格。拖动蓝条向右平移 3 格，紫色小圆点表示共同覆盖。',1,0,5,1,v=>{
    const s=17,x=25;
    return [r(11,i=>b(x+i*s,39,s,70,ice,0,smoke,1)+txt(x+(i+.5)*s,129,i+1,16,ink,11))+
      b(x+s,45,s*5,20,mint,1,jade)+b(x+s*(v+1),86,s*5,20,sky,1,blue)+r(5-v,i=>d(x+s*(v+i+1.5),75,4,violet))+handle([x+(v+3.5)*s,95],s),
      '原 2 到 6','现 '+(v+2)+' 到 '+(v+6),'共有 '+(5-v)+' 格',v===5?'没有公共格':v===4?'第 6 格':'第 '+(2+v)+' 至 6 格','把两次覆盖画成上下两行。起点和终点都随平移增加 '+v+'，在两行中都被盖住的格子才计入。'];
  },'新范围为第 5 到 9 格，与原范围共有第 5、6 格。',' 格','向右');


  const directions=['北','东北','东','东南','南','西南','西','西北'];
  const mod=(x,n)=>((x%n)+n)%n;
  const rose=(north=0,full=true,emph=-1)=>{
    const icon=r(full?8:4,i=>{
      const k=i*(full?1:2),a=k*45-90+north,A=orb(a-7,10),B=orb(a+7,10),T=orb(a,k%2?31:39),Q=orb(a,56);
      return seg(centre,T,'#d4e4e3',1.7)+polygon([A,T,B],k===emph?gold:k?'#c8e0df':'#f1bb83','none',0)+txt(Q[0],Q[1]+4,directions[k],29,k===emph?ochre:ink,k%2?11:13);
    });
    return disk(44,centre,ice)+r(36,i=>seg(orb(i*10,40),orb(i*10,44),smoke,1))+icon;
  };
  const azimuth=(v,col=blue,mag=43,origin=centre)=>arrow(origin,polar(origin,mag,v-90),col);
  const sense=(id,title,task,initial,answer,why,reverse=false)=>movable(id,title,task+' 以地图上方为北，每次顺时针转动一格。',initial,0,7,1,v=>{
    const q=mod(v+4,8),word=directions[v],other=directions[q];
    return [rose(0,true,v)+azimuth(v*45,blue)+(reverse?azimuth(q*45,orange):'')+bead(...centre,5),
      '蓝指针 '+word,reverse?'反向 '+other:'下一格 '+directions[(v+1)%8],v===answer?'已到题设方向':'继续找方向',reverse?'相差 180°':'每格 45°',
      '指向'+word+'时，'+(reverse?'背向为'+other+'。把参照点与目标互换，就要反过来看。':'顺时针再走一格就是'+directions[(v+1)%8]+'。')];
  },why,' 格','从北顺时针');
  sense('math.cardinal-directions-anchor-and-opposites','和北正相对的是哪个方向？','把蓝指针转回北，看橙色反向指针。',2,0,'北与南相对，和北正相对的是南。',true);
  sense('math.direction-sign-one-known-arrow','指向南的箭头，背面朝哪里？','将蓝指针指向南。',3,4,'南的反方向是北。',true);
  sense('math.bnu-two-upper-orient-map','校园东门应画在哪一边？','将蓝指针从校园中心指向东。',1,2,'地图上方是北，东在右侧。东门位于校园图的右侧。');
  sense('math.relative-directions-eight-point-between-cardinals','学校右下方属于哪个方向？','把学校放在中心，找出蓝指针指向右下的一格。',2,3,'右为东，下为南，右下方为东南。');
  sense('math.bnu-three-upper-between-cardinals','北和东的正中间','从北开始，找出指向东之前的一格。',0,1,'从北到东相隔直角，正中间是东北。');
  sense('math.reverse-a-diagonal-landmark-direction-by-swapping-viewpoints','站在少年宫看学校','从学校看少年宫在东南方。把蓝指针对准东南，再沿橙色箭头看回去。',2,3,'参照点与目标互换，方向正相反。从少年宫看，学校在西北。',true);
  sense('math.read-a-vane-against-a-rotated-compass-dial','风向标的箭头和尾端分别指哪边？','题中规定箭头指向风吹来的方向。把蓝指针对准西。',4,6,'来向为西、去向为东，记录为西风。',true);
  sense('math.pep4a-map-origin','操场右下角的图书室','以操场为中心，找出右下方的地点。',1,3,'上北下南，左西右东。从操场看，图书室在东南。');
  sense('math.check-the-circular-order-of-an-eight-direction-dial','北、东北、东，接着读什么？','蓝指针当前指东。向前再拨一格。',2,3,'东的顺时针下一格为东南。');
  movable('math.translate-left-and-right-turns-into-cardinal-headings-after-each-direction-change','从面朝南开始，右转后面朝哪里？','蓝色虚线始终朝南。每次向身体右侧转四分之一圈。',0,0,3,1,v=>{
    const k=mod(4+2*v,8);
    return [rose(0,true,k)+dashed(centre,orb(90,40),blue)+azimuth(k*45,jade)+
      (v?arc(90,90+90*v,orange,24,centre,2.5):'')+mark(centre),
      '起始 南','右转 '+v+' 次','顺时针 '+90*v+'°','面朝 '+directions[k],'面朝南时，身体右侧指向地图左边。沿橙弧右转一个直角就会朝西。'];
  },'面朝南时右转 90°，会面向西。',' 次','右转');
  movable('math.jj4a-compass','把北转到纸的右边','让盘面北标记指向右边。观察固定在纸面下方的橙指针。',0,0,3,1,v=>{
    const heading=directions[mod(4-2*v,8)];
    return [rose(90*v,false)+azimuth(90*v,blue)+azimuth(180,orange)+mark(centre),
      '纸上北指向','上右下左'[v]+'方','纸的下方为',heading,'整张图一起转动。东始终在北顺时针转 90° 的位置，读纸面下方的盘面标记即可。'];
  },'北指向纸面右方，再顺时针转一个直角到下方，所以纸面下方为东。',' 个直角','盘面顺时针');
  const northEast=(id,title,q,initial,goal,why,variant='complement')=>movable(id,title,q+' 从正北向东量蓝色角，观察另一段。',initial,5,85,1,v=>{
    const flip=variant==='reverse',shade=flip?v+90:0;
    return [rose(0,false)+dashed(centre,orb(-90,44))+dashed(centre,orb(0,44))+
      arc(-90,v-90,blue,29,centre,3)+azimuth(v,blue)+
      (flip?dashed(centre,orb(90,44))+azimuth(v+180,orange)+arc(90,shade,orange,29):arc(v-90,0,orange,25))+
      bead(118,78,4),
      '北偏东 '+v+'°',flip?'反向':'换起始边',flip?'南偏西 '+v+'°':'东偏北 '+(90-v)+'°',v===goal?'题中角度':variant==='range'?'距离 200 米':'调节蓝角',
      '蓝线先从正北转向东。'+(flip?'反向后从南转向西，偏角相同。':'正东与正北相差 90°，换作东偏北，偏角就是 90°−'+v+'°。')+(variant==='range'?'只改方向说法，距离仍是 200 米。':'')];
  },why,'°','北偏东');
  northEast('math.bnu-five-lower-angle-north','山谷在观测点的什么方向？','让蓝线指向风吹来的山谷，偏角为北偏东 30°。',45,30,'山谷在观测点东北区域，具体方向是北偏东 30°。');
  northEast('math.bearing-from-reference-and-measured-distance','科技馆方向从哪条线量起？','以图书馆为中心，科技馆在北偏东 30°。',48,30,'从正北射线开始，向正东一侧量 30°。');
  northEast('math.pep6a-angle-base','把北偏东 32° 改用东偏北表示','村口为中心，蓝线指向山顶，调到北偏东 32°。',45,32,'东偏北角为 90°−32°＝58°。');
  northEast('math.pep6a-flip-view','从邮局看家的方向','从家看邮局是北偏东 25°。橙箭头表示从邮局看回去。',40,25,'北变南，东变西，偏角不变。从邮局看家在南偏西 25°。','reverse');
  northEast('math.bearing-dual-description','书亭在 200 米外，换起边后距离变吗？','以校门为中心，书亭方向为北偏东 25°，距离为 200 米。',35,25,'同一方向也可记为东偏北 65°，距离仍为 200 米。','range');
  northEast('math.reverse-a-park-bearing-when-the-observation-point-and-target-switch','共用北向标，怎样从展厅看回大门？','大门到展厅为北偏东 30°，观察橙色反向指针。',48,30,'展厅到大门为南偏西 30°，与原方向相反。','reverse');
  northEast('math.convert-a-bearing-to-an-angle-from-east','从正东向北转到灯塔','灯塔原方位为北偏东 32°，用橙弧表示从东量起的偏角。',40,32,'正北和正东夹角 90°，所求为 58°。');
  northEast('math.read-a-bearing-as-an-angle-from-the-specified-cardinal-reference-ray','北偏东 35°，从哪里开始？','把蓝色偏角调到 35°。',20,35,'从正北向正东方向量 35°，从东起量则会得到不同的指向。');
  movable('math.bnu-seven-upper-bearing','灯塔和小岛分居北线两侧','小岛固定在北偏西 20°，灯塔在北偏东 35°。改变灯塔方向，合并两段角。',25,5,70,1,v=>[
    rose(0,false)+azimuth(-20,orange)+azimuth(v,blue)+dashed(centre,orb(-90,46))+arc(-110,-90,orange,28)+arc(-90,v-90,blue,28)+mark(centre),
    '西侧 20°','东侧 '+v+'°','夹角 '+(20+v)+'°','两段相加','两条方向线分居正北两侧，北线把它们的夹角分成两个相邻的小角。'
  ],'夹角为 20°＋35°＝55°。','°','灯塔北偏东');
  movable('math.recover-a-quadrant-correct-bearing-from-two-signed-map-offsets','用正切求北偏东的角','固定北向距离为 6，向东拖动到 8。蓝角从正北起量。',6,1,10,1,v=>{
    const A=[43,123],B=[43,33],P=[43+15*v,33],a=atan(v/6);
    return [polygon([A,B,P])+squareMark(A,B,P)+ang(B,A,P,blue,23)+note(29,82,'6')+note((43+P[0])/2,25,v)+handle(P,15),
      '北向 6','东向 '+v,'tan θ＝'+v+'/6','θ '+number(a,1)+'°','从正北起量，东向距离对应对边，北向距离对应邻边。正切值等于东向除以北向。'];
  },'北偏东角为 arctan(8/6)，约 53.1°。','','东向');
  const clockFace=(O=centre,radius=57)=>d(...O,radius,ivory,ink,2)+r(60,i=>{
    const a=i*6-90;return seg(polar(O,radius-2,a),polar(O,radius-(i%5?5:8),a),i%5?smoke:jade,i%5?.8:1.6);
  })+r(12,i=>txt(...addV(polar(O,radius-16,i*30-90),[0,4]),i||12,20,ink,11.5));
  const clockTurn=(id,title,q,goal,why)=>movable(id,title,q+' 从 12 出发，顺时针每格为 30°。',goal===3?2:3,0,11,1,v=>[
    clockFace()+dashed(centre,orb(-90,32),ink)+(v?arc(-90,v*30-90,orange,22,centre,2.5):'')+azimuth(v*30,blue,33)+bead(118,78,4),
    '起点 12','指向 '+(v||12),'经过 '+v+' 大格',30*v+'°','一周 360° 平均分成 12 大格，共转过 '+v+'×30°＝'+30*v+'°。'
  ],why,' 格','顺时针');
  clockTurn('math.bnu-eight-lower-clockwise','从钟面 12 第一次到 5','让蓝指针来到 5，橙弧表示已转角度。',5,'5 个大格共 5×30°＝150°。');
  clockTurn('math.jj4a-clock-bearing','从十二点方向转到四点方向','蓝色指针达到 4 时，查看共转过几个大格。',4,'4 个大格，每格 30°，共 120°。');
  clockTurn('math.bnu-three-upper-clock-corners','两臂分别指向 12 和 3','虚线指向 12，蓝色指针指到 3 时，观察较小夹角。',3,'两方向之间的小角是 3×30°＝90°，即直角。');
  const personalDial=(id,title,q,k,why)=>inspect(id,title,q+' 以自己的正前方为 12 点，改变指向。',['12 点','3 点','6 点','9 点'],v=>[
    clockFace()+azimuth(v*90,blue,31)+mark(centre),'面向 12 点','当前 '+[12,3,6,9][v]+' 点','自身'+['正前方','右手侧','正后方','左手侧'][v],v===k?'题中方向':'转到题设位置','与身体对齐的钟面在观察者转身时一起改变朝向。3 点始终是自己的右边，9 点是自己的左边。'
  ],why);
  personalDial('math.read-a-clock-direction-from-the-observers-current-heading','面向出口时，九点钟方向在哪里？','出口就在你的正前方。',3,'面朝出口，九点钟方向是自己的正左方。');
  personalDial('math.bnu-three-upper-clock-position','面朝讲台，三点钟在哪一侧？','把讲台放在 12 点方向。',1,'三点钟方向位于自己的右侧。');
  personalDial('math.clock-direction-opposite-view','转身后，原来面前的树在哪儿？','纸偶已转过半圈。现在面对新方向，树仍在原位置。',2,'原先在前方的树变成正后方，位于新朝向的 6 点钟方向。');


  // Apply each step to the preceding point. Show both the mirror and
  // the foot of the normal, not just the coordinate substitution.
  const transforms={
    X:['关于 x 轴',([x,y])=>[x,-y],[0,0],[1,0],'横坐标不动，纵坐标取相反数'],
    Y:['关于 y 轴',([x,y])=>[-x,y],[0,0],[0,1],'纵坐标不动，横坐标取相反数'],
    D:['关于 y＝x',([x,y])=>[y,x],[0,0],[1,1],'横纵坐标互换'],
    O:['绕 O 半转',([x,y])=>[-x,-y],null,null,'两个坐标都取相反数，原点是线段中点'],
    R:['向右移 3',([x,y])=>[x+3,y],null,null,'横坐标加 3，纵坐标不动'],
    J:['关于 x＝3',([x,y])=>[6-x,y],[3,0],[3,1],'新旧横坐标的平均数为 3'],
    K:['关于 x＝2',([x,y])=>[4-x,y],[2,0],[2,1],'新旧横坐标的平均数为 2'],
    T:['横坐标加 5',([x,y])=>[x+5,y],null,null,'右移 5 个单位'],
    H:['转四分之一周',([x,y])=>[y,-x],null,null,'绕原点顺时针转 90°']
  };
  const animatePoint=(id,title,task,P,ops,success,why,custom=null,xtra=null)=>{
    const paths=ops.map(path=>[...path].reduce((arr,code)=>arr.concat([transforms[code][1](arr.at(-1))]),[P]));
    const limit=Math.max(...paths.flat().flat().map(Math.abs))+1;
    const boxes=[-limit,limit,-limit,limit],O=[0,0];
    const {g,map}=axes(...boxes,true,1,[21,20,194,116]),axis=(A,B,c)=>{
      const H=project(O,A,B),u=unit(A,B),v=limit/Math.max(...u.map(Math.abs));
      return seg(map(sub(H,times(u,v))),map(addV(H,times(u,v))),c,2.3,'4 3');
    };
    inspect(id,title,task+' 蓝点表示原位置。',custom||ops.map(path=>transforms[path][0]),v=>{
      const path=ops[v],route=paths[v],Q=route.at(-1);
      let art=g;
      for(let k=0;k<path.length;k++){
        const op=transforms[path[k]],[,,A,B]=op,col=k===path.length-1?jade:violetTone;
        const U=map(route[k]),Z=map(route[k+1]),M=mix(U,Z);
        if(A){
          art+=axis(A,B,col)+dashed(U,Z,col)+mark(M,col);
          if(distance(U,Z)>14)art+=squareMark(U,M,addV(M,unit(map(A),map(B))),5,col);
        }else if(path[k]==='O'){
          art+=dashed(U,Z,ochre)+tick(U,M)+tick(M,Z)+mark(M,ochre,4);
        }else if(path[k]==='H'){
          art+=wire([U,map(O),Z],ochre,2)+squareMark(U,map(O),Z);
        }else art+=vector(U,Z,orange);
        if(k>0)art+=mark(U,violetTone,4);
      }
      art+=mark(map(P),blue,5)+bead(...map(Q),5);
      const op=transforms[path.at(-1)];
      return [art,op[0],route.length>2?'经 '+xy(route[1]):'原 '+xy(P),'到 '+xy(Q),xtra?xtra(Q,v):v===success?'回看题意':'比较差异',
        (path.length>1?'从 '+xy(P)+' 到 '+xy(route[1])+'，再到 '+xy(Q)+'。':'新点 '+xy(Q)+'。')+(path.length?op[4]+'。':'')];
    },why,(success+1)%ops.length);
  };
  const XY=['X','Y','O'];
  animatePoint('math.reflect-polygon-coordinates-across-x-or-y-axis','点 P 关于横轴翻折','从 (−3, 5) 出发，看哪条对称轴保持横坐标。',[-3,5],XY,0,'x 轴为横轴，像点在正下方，坐标为 (−3, −5)。');
  animatePoint('math.identify-which-coordinate-reflection-fits-a-whole-track','哪种翻折能把 4 变成 −4？','对比两条坐标轴。已知 (4, −3) 到 (−4, −3)。',[4,-3],['X','Y'],1,'纵坐标没有改变，两个横坐标互为相反数。应关于 y 轴反射。');
  animatePoint('math.bnu-eight-upper-flags','翻折小旗尖，读取横坐标','旗尖为 (−7, 5)，选纵轴作对称轴。',[-7,5],XY,1,'像点为 (7, 5)，横坐标为 7。',null,Q=>'x＝'+Q[0]);
  animatePoint('math.bnu-eight-upper-mirror','从一对点认出对称轴','把 (−3, 2) 翻到 (3, 2)。',[-3,2],['X','Y'],1,'连线水平，其中点 (0, 2) 在纵轴上，所以对称轴是 y 轴。');
  animatePoint('math.bnu-eight-upper-missing','花纹下方的对应点有多低？','寻找 (−6, 9) 关于横轴的对应点。',[-6,9],XY,0,'像点与横轴相距 9，位于轴下方，纵坐标为 −9。',null,Q=>'y＝'+Q[1]);
  animatePoint('math.bnu-eight-lower-origin','中心对称后的两个坐标相加','从 (−5, 7) 出发，比较半转和翻折。',[-5,7],XY,2,'半转得到 (5, −7)，坐标之和为 −2。',null,Q=>'和为 '+sum(Q));
  animatePoint('math.compute-origin-symmetric-coordinates-by-reversing-both-components','穿过原点找到另一端','P(−4, 7) 关于原点对称，观察连线中点。',[-4,7],XY,2,'对应点为 (4, −7)，两个坐标分别与原来互为相反数。');
  animatePoint('math.half-turn-midpoint','绕原点半转会落在哪一象限？','标出 P(2, 1)，比较变换得到的点。',[2,1],XY,2,'绕原点转 180° 后落在第三象限的 (−2, −1)。');
  animatePoint('math.construct-a-centrally-symmetric-image-by-extending-through-the-center','左边三格的另一头','原点为 O，P 在正左 3 格，试试绕 O 半转。',[-3,0],['X','O'],1,'对应点在 O 正右 3 格，P、O、P′ 共线且 OP＝OP′。',['上下翻','绕 O 半转']);
  animatePoint('math.reflect-around-offset-horizontal-or-vertical-line-by-midpoint','对称轴不在纵轴上','翻折 P(6, 3)，把轴设为 x＝2。',[6,3],['Y','K','J'],1,'P 在 x＝2 右侧 4 格，所以像点在左侧 4 格，坐标为 (−2, 3)。');
  animatePoint('math.bnu-eight-upper-component','只把纵坐标乘 −1','从 (5, −8) 出发，对比翻折前后的读数。',[5,-8],XY,0,'纵坐标 (−8)×(−1)＝8，横坐标仍为 5。',null,Q=>'y＝'+Q[1]);
  animatePoint('math.verify-a-grid-reflection-across-a-diagonal-by-checking-midpoints-and-perpendicularity','沿方格纸的上升对角线翻折','以纸张左下角为原点。看第一象限内 (2, 6) 沿对角线的像。',[2,6],['D','Y','X'],0,
    '对角线为 y＝x。像点 (6, 2) 与 P 的连线垂直对角线，且中点 (4, 4) 在轴上。');
  animatePoint('math.reflect-across-coordinate-diagonals-by-coordinate-swap','沿 y＝x 翻折会交换什么？','点 (2, 5) 离两坐标轴的距离怎样变化？',[2,5],['D','X','Y'],0,'翻折后横纵坐标互换，像点为 (5, 2)。');
  animatePoint('math.compare-the-order-of-reflection-and-sideways-shift','先平移再翻折，与反过来一样吗？','从 (2, 1) 出发，先右移 3，再关于纵轴反射。',[2,1],['R','RY','YR'],1,
    '先右移到 (5, 1) 再翻折到 (−5, 1)，终点横坐标为 −5。',['只右移','先移再翻','先翻再移'],Q=>'x＝'+Q[0]);
  animatePoint('math.compare-the-order-of-a-reflection-and-a-translation-in-a-pattern-recipe','先关于 y 轴翻折，再右移','把 (2, 1) 翻到另一侧，再向右移 3。',[2,1],['Y','YR','RY'],1,
    '先到 (−2, 1)，再向右 3 得 (1, 1)。换序的结果不同。',['只翻折','先翻再移','先移再翻']);
  animatePoint('math.compose-reflections-in-perpendicular-axes-as-a-half-turn-about-their-intersection','两次垂直反射相当于什么？','先关于 x 轴，再关于 y 轴翻折 (3, −2)，与半转比较。',[3,-2],['X','XY','O'],1,
    '两步分别改变 y、x 的符号。整体相当于绕原点半转，终点 (−3, 2)。',['先翻 x 轴','再翻 y 轴','直接半转']);
  animatePoint('math.trace-two-reflections-across-perpendicular-grid-lines-to-compare-with-a-half-turn','右二上一，依次翻过两条中线','先翻过竖轴，再翻过横轴。金点表示当前落点。',[2,1],['Y','YX','O'],1,'先到左 2 上 1，再到左 2 下 1。',['先左右翻','再上下翻','直接半转'],Q=>offset(...Q));
  animatePoint('math.bnu-eight-lower-signcheck','把横坐标加 5 和乘 −1 比一比','以 (−3, 6) 为同一起点。先记下两次的横坐标。',[-3,6],['T','Y'],1,
    '加 5 得 2，乘 −1 得 3。两个横坐标相差 1。',['加 5','乘 −1'],Q=>'x＝'+Q[0]);
  movable('math.compose-two-parallel-line-reflections-to-get-translation','两条平行的镜线能产生平移吗？','横向拖动起始点 P，固定纵坐标 2。先以 x＝0，再以 x＝3 为镜线。',-2,-4,4,1,v=>{
    const {map,g,s}=axes(-5,11,-2,6),P=map([v,2]),A=map([-v,2]),B=map([6+v,2]);
    return [g+seg(map([3,-2]),map([3,6]),jade,2,'4 2')+vector([P[0],84],[A[0],84],violet)+vector([A[0],102],[B[0],102])+
      dashed(A,[A[0],102])+dashed(B,[B[0],102])+mark(A,violet,5)+mark(B,jade,6)+handle(P,s),
      '原 x＝'+v,'第一次 '+(-v),'第二次 '+(6+v),'总向右 6','无论起点横坐标如何，第一次变为 −x，第二次变为 6−(−x)＝x＋6，纵坐标一直不变。'];
  },'两镜线相距 3，组合为向右平移 2×3＝6 个单位。','','原横坐标');


  // A quarter-turn is exact on an integer lattice. The pointer is
  // rotated about its tail and never snapped to a different radius.
  const turnGrid=(id,title,q,P,direction,why,kind='point')=>{
    const labels=['起点','转 90°','转 180°','转 270°'];
    const max=Math.ceil(distance(P))+.6,{map,g,s,O}=axes(-max,max,-max,max,false);
    const A=map(P),dir=direction?'逆时针':'顺时针',a=degreesTo(O,A);
    inspect(id,title,q+' 按'+dir+'逐步转动。蓝虚线保留起点。',labels,v=>{
      const theta=v*90*(direction?-1:1),Q=rotate(P,[0,0],-theta).map(Math.round),Z=map(Q);
      const icon=kind==='tri'?polygon([O,Z,rotate(mix(O,Z,.58),O,90)],'#75c3aa50',jade)+squareMark(Z,O,rotate(Z,O,90)):
        kind==='boat'?at(...O,p('M-19-16L36 0L-19 16L-10 0Z',sky,blue,2)+p('M-10 0H36','none',blue,1.7),distance(O,Z)/36,theta):
        vector(O,Z,teal);
      const rounded=kind==='arrow'||kind==='boat'||kind==='tri';
      const art=g+disk(distance(O,A),O,'none')+dashed(O,A,blue)+(v?arc(a,a+theta,orange,distance(O,A),O):'')+
        (kind==='B'?named(map([3,0]),'B',17,0,jade):'')+icon+mark(O,ink,4)+bead(...Z,5.4);
      return [art,dir+' '+90*v+'°',rounded?'朝'+['右','下','左','上'][mod(theta/90,4)]:offset(...Q),
        rounded?'箭头随图转':'距中心 '+number(distance(P))+' 格','中心固定',
        '从 '+offset(...P)+' 转到 '+offset(...Q)+'。'+(kind==='components'?'转 90° 后，原来向右的分量改向上，原来向上的分量改向左。':'转动中位置可以改变，金点到中心的距离保持不变。')];
    },why);
  };
  turnGrid('math.rotate-on-grid-center-direction-quarter-turn','钟向转过一个直角，针尖落在哪里？','指针原来向上 3 格。找 O 正右 3 格的 B 点。',[0,3],false,'顺时针转 90° 时，上方变为右方，针尖正好到 B 点。','B');
  turnGrid('math.track-direction-and-length-of-a-grid-segment-after-a-quarter-turn','朝右的箭头转一个直角','以箭尾为中心，转动整支箭头。',[3,0],false,'向右的箭头顺时针转 90° 后朝下。','arrow');
  turnGrid('math.rotate-vertex-around-corner','离中心 5 格的甲去了哪里？','甲原来在中心右边 5 格，目标是逆时针转过一个直角。',[5,0],true,'向右 5 格变成向上 5 格。');
  turnGrid('math.perpendicular-grid-step','斜箭头的两个分量一起转','箭尖原来右 3 上 1，绕起点逆时针转 90°。',[3,1],true,'右 3 变上 3，上 1 变左 1。终点在左 1 上 3。','components');
  turnGrid('math.bnu-eight-lower-trace','从正东转到正南需要几度？','三角板较长的直角边朝东，正南在正下方。',[4,0],false,'顺时针转 90° 第一次到达正南。','tri');
  turnGrid('math.pep3b-transform-picture','能让船头从右指向下吗？','沿圆弧转动纸船，试着让原来朝右的船头朝下。',[3,0],false,'只作平移时朝向不变，这次出现了转动。','boat');
  const spinFig=(id,title,q,kind,period,why)=>{
    const rect=boxPoints(78,53,80,50),triangle=regular(3,centre,48),letterH=[[[-27,-38],[-27,38]],[[27,-38],[27,38]],[[-27,0],[27,0]]];
    const fig=(v,c,col)=>{
      const rot=P=>rotate(P,centre,v);
      if(kind==='H')return letterH.map(s=>seg(...s.map(P=>rot(addV(centre,P))),c,5)).join('');
      if(kind==='line')return seg(orb(156+v,59),orb(-24+v,59),c,2.7)+mark(orb(-24+v,43),c,4);
      if(kind==='arrow')return arrowIcon(orb(-45+v,34),c,-45+v,1.2);
      const shape=(kind==='tri'?triangle:rect).map(rot);
      return polygon(shape,col,c,2)+(kind==='hole'?d(...rot([96,78]),9,paper,c,2):
        kind==='vertices'?shape.map(P=>mark(P,c,3.5)).join(''):'');
    };
    movable(id,title,q+' 蓝色保留原图。拖动角度，比较转动前后的轮廓。',60,0,360,15,v=>{
      const equal=v%period===0;
      return [disk(56,centre,ice)+r(24,i=>seg(orb(15*i,53),orb(15*i,56),muted,1.3))+
        fig(0,blue,'#8ecfd045')+fig(v,jade,'#6cc1a854')+mark(centre,ochre,3.5),
        '旋转 '+v+'°',kind==='line'?(equal?'直线重合':'两直线相交'):equal?'轮廓重合':kind==='hole'&&v===180?'外框重合':'没有完全重合',
        kind==='vertices'?(equal?4:0)+' 个顶点重合':kind==='H'?(equal?3:0)+' 条笔画完全重合':kind==='hole'?(equal?'两孔重合':'孔位不重合'):v===180?'半周':v===360?'一周':'绕中心转',
        kind==='tri'?'已过 '+[120,240].filter(k=>v>=k).length+' 次重合':'转动中心不动',
        kind==='hole'?'检查框内圆孔。半转把左孔带到右边，原来的纸片右边没有孔。':kind==='line'?'两端互换后仍在同一条直线上。点用来跟踪运动，不属于直线的额外标记。':kind==='H'?'两条竖线一样长，中间横线经过中心。半转使竖线交换，横线两端交换。':
          kind==='arrow'?'箭头的朝向随位置一同改变。转过半周时朝向与原来相反。':'顶点可以轮换。判断重合要看转动后的整个图形能否盖住原图。'];
    },why,'°','顺时针');
  };
  spinFig('math.bnu-eight-lower-halfturn','右上方的箭头绕中心半转','把箭头转到相反方向。','arrow',360,'一周 360°，半周 180°。');
  spinFig('math.bnu-eight-lower-logo','顶点交换位置后还落在原顶点上吗？','把没有花纹的长方形转到 180°。','vertices',180,'两对相对的顶点分别交换，4 个顶点都在原来的顶点集合中。');
  spinFig('math.bnu-eight-lower-letters','字母 H 半转时，哪几笔能重合？','等粗笔画的横线连着两竖的中点。','H',180,'半转后两竖交换，横线落回原处，三笔都重合。');
  spinFig('math.determine-whether-a-line-is-fixed-or-parallel-under-a-half-turn','经过中心的直线半转后去了哪里？','取直线的一段并标记一侧，观察 180° 时的变化。','line',180,'两条相反射线交换，像直线与原直线重合。');
  spinFig('math.check-half-turn-symmetry-of-a-motif-including-holes-and-oriented-marks','矩形重合，偏心圆孔呢？','把整张带圆孔的纸片转动 180°。','hole',360,'外框半转重合，左边圆孔却转到没有孔的右边，所以整张纸片关于 O 不成中心对称。');
  spinFig('math.bnu-eight-lower-rotation','正三角形转一周，中途重合几次？','只计严格在 0° 和 360° 之间的重合。','tri',120,'每经过 120° 顶点轮换一次。中途只有 120° 和 240° 两次。');
  spinFig('math.pep5a-rotation-match','8 厘米 × 5 厘米的长方形第一次重合','从 0° 开始增加转角，比较长边的位置。','rect',180,'转 90° 时长短边方向交换，不能重合。第一次重合是 180°。');
  const rotor=(O,a,colored=false,rim=false)=>at(...O,(rim?d(0,0,49,sky,blue,2.5):'')+r(rim?8:4,i=>{
    const theta=i*(rim?45:90)+a;
    return at(0,0,rim?l(0,0,48,0,teal,2)+b(43,-9,12,18,i?mint:gold,3,ink,1):
      p('M0 0 L17 -22 L54 0 L22 8 Z',colored&&i===0?'#df695c':i%2?sky:mint,ink,1.4)+p('M0 0 L17 -22 L22 8 Z','#293e5024'),1,theta);
  })+d(0,0,6,ivory,ink,2)+d(0,0,2.5,ink));
  movable('math.track-a-coloured-vane-through-successive-turns-about-one-centre','只盯住风车的红叶','从右下开始，逆时针每次转一个直角，对比红叶和轮廓。',1,0,3,1,v=>{
    const a=45-90*v;
    return [disk(56,centre,ice)+rotor(centre,a,true)+(v?arc(45,a,ochre,57):''),
      '逆时针 '+90*v+'°','红叶在'+['右下','右上','左上','左下'][v],'中心未移','轮廓重合','轮廓每四分之一圈重合一次，红叶却换到另一个位置。跟踪颜色可以辨认方向。'];
  },'右下到右上，再到左上，都是逆时针转 90°，合计半圈。',' 次','转动');
  movable('math.bnu-eight-lower-wheel','水轮的轮缘和轮心怎样运动？','正面观察水轮。调节角度，比较金色轮叶与中央轴心。',35,0,355,5,v=>[
    rotor(centre,v,false,true)+dashed(centre,orb(0,49),blue)+dashed(centre,orb(v,49),ochre)+mark(centre,ink,3),
    '轮叶转 '+v+'°','轮缘绕圆走','轮心固定','半径不变','轮缘上的金色标记沿圆周运动，它与中心始终保持相同距离。中心到自身的距离为 0。'
  ],'始终不变的是轮心，也就是正面所见的轴心。','°','顺时针');
  const drawer=(x,y,angle,s=1)=>at(x,y,b(-40,-16,80,32,warm,4,ochre,2)+d(0,0,12,ivory,ink,1.7)+seg([0,0],polar([0,0],9,angle),blue,3),s);
  inspect('math.pep3b-pivot','哪些物体绕着固定点运动？','逐个切换部件，比较浅色旧位置和目前的位置。',['指针','抽屉','电梯','旗子'],v=>{
    const shapes=[()=>clockFace()+azimuth(0,muted,34)+azimuth(90,blue,34)+arc(-90,0,orange,23)+mark(centre),()=>drawer(70,78,0,.73)+drawer(166,78,0,.73)+arrow([60,114],[160,114]),
      ()=>b(85,21,66,114,ice,3,ink,1)+b(97,92,42,37,sky,2,blue)+b(97,28,42,37,mint,2,jade)+arrow([164,110],[164,46]),
      ()=>l(95,18,95,137,ink,3)+r(2,i=>polygon([[95,32+60*i],[151,49+60*i],[95,65+60*i]],i?sky:salmon))+arrow([74,108],[74,49])];
    return [shapes[v](),v?'平移':'旋转',v?'直线轨迹':'圆弧轨迹',v?'朝向不变':'朝向改变',v?'全体移动':'中心不动',v?'在这幅示意中，每个点沿同一方向走相同距离。':'针尖沿圆弧移动，针尾留在表盘中心。'];
  },'钟表指针绕表盘中心转，其他三个示例是沿直线平移。',1);
  movable('math.bnu-three-lower-motion-sort','推拉窗与扇叶怎样运动？','以墙为参照。一起推进窗扇和风扇，观察中心标记。',2,0,4,1,v=>[
    b(28,43,83,70,ice,3,ink,1.7)+b(69-10*v,45,40,66,sky,1,blue,1.4)+l(89-10*v,45,89-10*v,111,blue,1.6)+mark([89-10*v,78])+
    at(171,78,rotor([0,0],v*30,true),.79)+txt(70,132,'窗扇',85)+txt(171,132,'风扇',86),
    '窗扇向左','位移 '+v+' 格','风扇绕轴','转过 '+v*30+'°','窗扇各点同向移动。扇叶的轴心固定，叶尖绕轴心画弧。'
  ],'窗扇平移，扇叶旋转。','','观察进度');
  inspect('math.motion-parts-separate','把抽屉的两次动作分开看','俯看示意。跟踪把手上的短蓝线。',['原位','滑出','转动把手'],v=>[
    b(47,37,69,82,ice,4,ink,2)+l(36,45,205,45,smoke,3)+l(36,111,205,111,smoke,3)+drawer(v?152:80,78,v===2?105:0)+
    (v?arrow([80,129],[152,129]):''),
    v===0?'起始状态':v===1?'抽屉平移':'把手旋转',v?'抽屉已滑出':'抽屉未滑出',v===2?'把手方向变':'把手方向未变',v===2?'把手中心固定':'看下一步','先让抽屉和把手一起沿直线移动。抽屉停下后，把手的蓝线绕把手中心转动。'
  ],'先平移，再旋转。');


  const spinPoint=(id,title,q,length,angle,kind,why)=>movable(id,title,q+' 蓝色从正右出发，绿色表示逆时针转动后的位置。',angle===60?90:60,10,180,5,v=>{
    const A=orb(0,51),B=orb(-v,51),z=2*length*sin(v/2),tri=kind==='perimeter'||kind==='chord';
    const quad=[A,orb(-49,48),orb(-61,22),orb(-6,18)];
    const art=disk()+arc(0,-v,orange,51,centre,3)+(kind==='shape'?polygon(quad,sky,blue)+polygon(quad.map(P=>rotate(P,centre,-v)),'#8bd8b790',jade):'')+
      seg(centre,A,blue)+seg(centre,B,jade)+(tri?seg(A,B,orange):'')+
      (v===90?squareMark(A,centre,B):ang(A,centre,B,jade,15))+mark(centre)+bead(...A,4,blue)+bead(...B,5);
    return [art,'转角 '+v+'°','半径 '+length+' cm',tri?'弦长 '+number(z):'新半径 '+length,kind==='perimeter'?(v===180?'退化为线段':'周长 '+number(length*2+z)):kind==='shape'?'比较 OA 与 OA′':v===angle?'题中角度':'调到 '+angle+'°',
      '两个位置到中心的距离都为 '+length+' cm。'+(tri?'两位置之间的直线距离是橙色弦长，随转角改变。':'转角决定方向，半径保持原值。')];
  },why,'°','逆时针');
  spinPoint('math.bnu-eight-lower-radius','四边形绕 O 转，OA′ 会变长吗？','顶点 A 到 O 的距离是 7.5 cm。观察 A 点的圆轨迹。',7.5,90,'shape','旋转保持到中心的距离，所以 OA′＝OA＝7.5 cm。');
  spinPoint('math.bnu-eight-lower-compass-turn','两条半径与一条弦何时等长？','OA＝5 cm，把 OA 逆时针转 60° 得到 OB。',5,60,'perimeter','OA＝OB＝5 cm，顶角 60°，所以三角形 OAB 为等边三角形，周长 15 cm。');
  spinPoint('math.validate-a-rotation-by-equal-radii-and-one-signed-angle','改变角度，比较 OP 和 OP′','OP＝7 cm，调到题中的 35°。',7,35,'radius','P′ 与 P 在以 O 为圆心、7 cm 为半径的同一圆上，所以 OP′＝7 cm。');
  spinPoint('math.measure-the-straight-displacement-of-a-point-after-a-quarter-turn','点走过圆弧后，两位置直线相隔多少？','以 6 cm 为半径转动，让两条半径互相垂直。',6,90,'chord','直角三角形的两直角边都是 6，故 PQ＝√(6²＋6²)＝6√2 cm。');
  movable('math.construct-a-rotated-polygon-with-one-ray-and-radius-for-each-vertex','射线给定后，像点放多远？','图上用 5 格表示 OP。像射线逆时针转 60°，试着在射线上截取距离。',3,1,7,1,v=>{
    const O=[75,125],P=polar(O,85,0),Q=polar(O,v*17,-60);
    return [seg(O,P,blue)+arrow(O,polar(O,121,-60))+arc(1,-82,orange,85,O,1.8)+arc(0,-60,jade,26,O,2)+named(P,'P',10,2)+named(O,'O',-12,0)+bead(...Q,6),
      '原半径 5','新半径 '+v,'转角 60°',v===5?'落在同圆上':v<5?'太近':'太远','橙弧上各点到 O 的距离等于 OP。像射线限定方向，橙弧限定距离。'];
  },'以 O 为圆心、OP 为半径画弧，与像射线的交点就是 P′。',' 格','射线上距离');
  inspect('math.specify-one-plane-rotation-by-center-direction-and-angle','图钉相同、角度相同，结果唯一吗？','以固定图钉为中心，选择同样的 70° 转角，比较片尖。',['顺时针','逆时针','两者对照'],v=>{
    const tri=[orb(0,53),orb(-20,25),orb(33,19)];
    return [disk(54)+dottedPath(tri,muted)+r(2,i=>v===i||v===2?polygon(tri.map(P=>rotate(P,centre,i?-70:70)),pales[i],palette[i])+arc(0,i?-70:70,palette[i],53):'')+bead(...centre,5),
      '同一个图钉','同为 70°',v===2?'两处落点':['顺时针','逆时针'][v],'转向也重要','同一张透明片从同一起点出发，按相反方向各转 70°，尖端会落在不同位置。'];
  },'给出中心和 70° 仍需注明顺时针或逆时针方向。');
  movable('math.compose-and-undo-rotations-by-signed-angles-at-a-shared-center','逆时针与顺时针怎样合成？','先逆时针转 75°，再调节顺时针的角度到 30°。',20,0,110,5,v=>{
    const n=75-v;
    return [disk()+arrow(centre,orb(0),muted)+arc(0,-75,blue,49)+dashed(centre,orb(-75),blue)+
      (v?arc(-75,-n,orange,38):'')+arrow(centre,orb(-n))+mark(centre),'逆转 75°','顺转 '+v+'°',n>0?'合成逆时针':n===0?'回到原位':'合成顺时针','净转 '+Math.abs(n)+'°',
      '把逆时针记为正。合成有向角等于 75°−'+v+'°＝'+n+'°。'];
  },'两次绕同一点，合成之差为 45°，方向为逆时针。','°','顺时针');
  movable('math.prove-the-half-turn-midpoint-characterization-for-a-pair-of-points','怎样让 O 恰好成为 PP′ 的中点？','让左侧 P 的像沿反向射线移动，图上 OP 取 4 格。',3,1,6,1,v=>{
    const P=[42,78],Z=[106+v*16,78],M=mix(P,Z);
    return [l(25,78,214,78,smoke,2)+r(11,i=>l(42+i*16,73,42+i*16,83,ink,1.5))+seg(P,[106,78],blue,3)+seg([106,78],Z,jade,3)+
      named(P,'P',0,-17)+named([106,78],'O',0,-17)+txt(Z[0],61,'P′',23)+handle(Z,16)+mark(M,ochre,4)+note(M[0],112,'中点',ochre),
      'OP＝4','OP′＝'+v,'P、O、P′共线',v===4?'O 为中点':'两段不等','共线还不够，两条反向射线上的距离也要相同。橙点是线段 PP′ 的实际中点。'];
  },'P≠O 时，O 是 PP′ 的中点，三点共线且 OP＝OP′。',' 格','OP′');
  movable('math.verify-a-shared-half-turn-center-from-all-paired-midpoints','已知 A 和 A′，中心放在哪里？','从 A 往 A′ 拖动，比较候选中心到两点的距离。图中以 8 格为例。',3,0,8,1,v=>{
    const P=[35,108],Q=[201,47],O=mix(P,Q,v/8);
    return [seg(P,O,blue,3)+seg(O,Q,jade,3)+r(9,i=>mark(mix(P,Q,i/8),ink,2.4))+note(34,130,'A')+note(201,30,'A′')+handle(O,166/8),
      '连线长 8','距 A '+v,'距 A′ '+(8-v),v===4?'中点吻合':'两段不等','两对应点分居中心两侧且到中心一样远。先连线，再在连线上找等距点。'];
  },'先连接 A 与 A′，取 AA′ 的中点作为候选中心，再用其他对应点验证。',' 格','距 A');
  movable('math.bnu-eight-lower-center-turn','对角线交点居中，半转 A 到哪儿？','A、B、C、D 是平行四边形的四个顶点。追踪金色 A 点。',90,0,180,15,v=>{
    const P=[[67,102],[139,102],[169,54],[97,54]],Q=P.map(T=>rotate(T,centre,v));
    return [polygon(P,sky,blue)+dashed(P[0],P[2])+dashed(P[1],P[3])+polygon(Q,'#a0ddb378',jade)+labels(P,'ABCD',15)+mark(centre)+bead(...Q[0],5),
      '转过 '+v+'°','OA＝OC','OB＝OD',v===180?'A 落到 C':'追踪 A 点','对角线互相平分。沿着 AC 从 A 经过中心走相同的一段就到 C。'];
  },'绕 O 半转后，A 与 C 重合。');
  const pairedOrder=(id,title,q,why,kind='order')=>inspect(id,title,q+' 左图保持不动，改变右图的生成方法。',['平移','半转','镜像'],v=>{
    const P=kind==='angle'?[polar([92,109],70,-132),[92,109],[29,109]]:[[54,38],[97,85],[38,112]];
    const origin=[65,78],Q=P.map(T=>addV(v===1?rotate(T,origin,180):v===2?[130-T[0],T[1]]:T,[106,0]));
    const letters=kind==='mark'?'123':'ABC',cw=across(sub(P[1],P[0]),sub(P[2],P[0]))>0;
    return [polygon(P,sky,blue)+polygon(Q,mint,jade)+labels(P,letters)+labels(Q,kind==='angle'?'PQR':letters)+
      (kind==='angle'?ang(...P,blue,20)+ang(...Q,jade,20):vector(mix(P[0],P[1],.2),mix(P[0],P[1],.73),blue)+vector(mix(Q[0],Q[1],.2),mix(Q[0],Q[1],.73),jade))+
      (v===1?mark(centre,ochre,4):v===2?l(118,20,118,136,ochre,1.5,'4 2'):''),
      ['平移','绕中点半转','竖轴反射'][v],kind==='angle'?'∠ABC＝48°':cw?'原来顺时针':'原来逆时针',kind==='angle'?'∠PQR＝48°':cw!==(v===2)?'现在顺时针':'现在逆时针',
      v===2?'次序反转':'次序保持',kind==='angle'?'顶点 B 对应 Q，两条边 BA、BC 分别对应 QP、QR，角的大小不变。':v===2?'镜像交换左右，沿同名标记依次走，绕行方向相反。':'每个点随同一刚性图块移动，绕行方向相同。'];
  },why);
  pairedOrder('math.track-congruence-and-cyclic-vertex-order-under-a-rotation','B 是角顶点，像图中该读哪个角？','A、B、C 依次对应 P、Q、R。选半转并比较弧标。','∠ABC 对应 ∠PQR，大小仍为 48°。','angle');
  pairedOrder('math.distinguish-a-centrally-symmetric-figure-from-a-pair-related-by-a-half-turn','两个三角形能关于同一点成对吗？','检查右图能否由左图绕两图间的金色中心半转得到。','这在比较两个图形成中心对称。不等边三角形单独绕某点半转不能与自己重合。');
  pairedOrder('math.choose-a-transformation-recipe-by-checking-the-handedness-of-a-design-motif','标记 1、2、3 从顺时针变逆时针','沿 1→2→3 走一圈，比较绕行方向。','反射能把顺时针次序变成逆时针，平移和旋转都保持原次序。','mark');
  pairedOrder('math.test-whether-an-ordered-triple-can-result-from-a-plane-rotation','三角形半转后，顶点绕行方向变了吗？','按 A→B→C 的顺序走，观察两张三角片。','绕点旋转 180° 保持方向，仍按顺时针排列。');
  movable('math.count-distinct-motif-copies-by-checking-overlap-after-rotation-and-reflection','保留每个小圆，数出不同圆心','青色小圆的中心偏离 O。每次绕 O 转 90°，保留前面的像。',2,0,4,1,v=>{
    const n=Math.min(4,v+1);
    return [disk(38,centre,ice)+r(n,i=>d(...orb(i*90,38),15,pales[i],palette[i],2)+mark(orb(i*90,38),palette[i]))+mark(centre)+d(...orb(v*90,38),18,'none',ink,1.5),
      '已转 '+v*90+'°','保留起始圆','不同圆心 '+n,v===4?'回到原处':'位置依次增加','从偏心位置出发，前四个朝向对应不同的圆心。转满 360° 后又与起始圆重合。'];
  },'起始位置加上 90°、180°、270° 三个新位置，共 4 个不同圆心。',' 次','转动');
  movable('math.build-a-rotational-pattern-by-repeating-an-asymmetric-motif-at-equal-angles','位置每隔 60°，图块的朝向呢？','六个箭头位置固定。调节每个箭头相对上一个的顺时针转角。',0,0,120,15,v=>{
    const theta=i=>-90+i*v;
    return [disk(42)+r(6,i=>arrowIcon(orb(60*i-90,42),i?teal:blue,theta(i),.8))+mark(centre)+arc(-90,-30,orange,23),
      '位置差 60°','朝向差 '+v+'°','标记有方向',v===60?'旋转后重合':'方向不对应','把第一枚箭头连同位置一起转 60°，它的方向也应转 60°。每对相邻图块都要满足这个条件。'];
  },'每枚副本都应由前一枚绕同一中心按同一方向旋转 60°，使位置与方向都对应。','°','朝向差');
  add('math.compose-reflections-in-two-intersecting-lines-as-a-directed-double-angle-rotation','两条轴的夹角怎样变成转角？','l 为横线，m 由 l 逆时针转出。调到 25°，再交换翻折顺序。',[R('两轴夹角',5,70,30,'°',5),C('先后顺序',['l 再 m','m 再 l'])],(v,k)=>{
    const a=k?-v:0,z=k?0:-v,u=32,h=2*a-u,j=2*z-h,A=orb(u,44),B=orb(h,44),Q=orb(j,44);
    const art=disk(53)+seg(orb(0,61),orb(180,61),blue,2)+seg(orb(-v,61),orb(180-v,61),teal,2)+
      dashed(A,B,violet)+dashed(B,Q,violet)+arc(u,j,ochre,44)+mark(centre)+mark(A,blue,6)+mark(B,violet,4)+bead(...Q,5);
    return pairResult('轴夹角 '+v+'°',k?'先斜后横':'先横后斜',k?'顺时针':'逆时针','转过 '+(2*v)+'°',art,'蓝点先到紫点，再到金点。两次翻折都固定交点 O，合成角等于从第一条轴到第二条轴的有向夹角的两倍。','按 l 后 m 的次序等效于绕 O 逆时针转 2×25°＝50°。交换次序时方向相反。',rail(0,v,5,70));
  });


  const flipX=(svg,x=118)=>'<g transform="translate('+(2*x)+' 0) scale(-1 1)">'+svg+'</g>';
  const crease=(x=118)=>l(x,18,x,138,ochre,1.8,'5 4');
  const paperSheet=()=>b(37,22,162,112,ivory,3,muted,1.4);
  const leftWing=(x=118)=>at(x,78,p('M0-12 Q-38-74-69-44 Q-96-14-57 2 Q-76 35-58 46 Q-24 58 0 10Z','#bee2db',teal,1.7)+
    p('M-4-2Q-58-6-75-37M-3 5Q-39 11-60 40M-8-6Q-28-18-38-47','none',teal,1.1));
  const wingEdge=()=>at(118,78,p('M0-12 Q-38-74-69-44 Q-96-14-57 2 Q-76 35-58 46 Q-24 58 0 10','none',ochre,4));
  const wings=()=>leftWing()+flipX(leftWing())+p('M118 62Q118 44 103 39M118 62Q118 44 133 39','none',ink,1.7)+
    ellipse(118,78,5,23,ink)+d(118,56,5,ink);
  movable('math.bnu-two-upper-crease-line','两半爱心怎样连起来？','虚线是折边。把右半颗心的直边逐渐移向虚线，观察展开后的样子。',2,0,4,1,v=>{
    const half=at(118+10*v,77,p('M0-29 C20-65 66-15 0 43Z','#fcbea2','#a4473d',2)+l(0,-28,0,42,blue,2.5));
    return [paperSheet()+half+flipX(half)+crease(),v?'两半分开':'爱心相连','直边离折痕 '+v,'两边相隔 '+v*2,v?'再靠近些':'沿折边放','左半颗心是右半颗的镜像。直边离折痕越远，展开后两半之间的空隙越宽。'];
  },'直边贴着折边放，两半就在中间相连。',' 格','离折边');
  inspect('math.predict-whether-a-cutout-opens-into-one-hole-or-a-reflected-pair','双层纸上的小三角孔','折痕在纸张中央。三角形不碰折痕，也不碰外边。',['对折','剪出孔','展开'],v=>{
    const hole=polygon([[145,61],[180,75],[150,97]],night,teal);
    return [(v===2?paperSheet():b(118,22,81,112,ivory,2,ink,2))+crease()+(v?hole:'')+(v===2?flipX(hole):''),
      v===2?'单层展开':'叠成两层',v===0?'孔还没剪':v===1?'一处穿两层':'两孔分离','形状相同','朝向互为镜像','三角孔没有接触折边。展开时，另一层的孔出现在折痕的另一侧。'];
  },'展开后出现两个互为镜像、大小形状相同的三角孔。');
  const roundOpening=(id,title,q,why)=>inspect(id,title,q,['对折','剪半圆','展开'],v=>{
    const hole=p('M118 48 A30 30 0 0 1 118 108Z',night);
    return [(v===2?paperSheet():b(118,22,81,112,ivory,2,ink,2))+(v?hole:'')+(v===2?flipX(hole):'')+crease()+l(118,48,118,108,orange,2.3),
      v===2?'完整圆孔':v?'半圆缺口':'纸叠两层','直径在折痕上',v===2?'两半共边':'沿虚线展开',v===2?'共 1 个孔':'看折边处','展开时，半圆和它的镜像沿同一条直径接在一起。'];
  },why,1);
  roundOpening('math.bnu-three-lower-crease-join','沿折痕剪半圆，展开数孔','直径贴在折痕中间，两端不碰纸张外边。','两个半圆沿直径拼成 1 个完整圆孔。');
  roundOpening('math.pep4b-cuts','两层纸上的半圆缺口会拼成什么？','以折痕上的橙线为直径，查看每一步。','展开后两个半圆关于直径对称，合为一个圆。');
  inspect('math.bnu-three-lower-fold-orient','展开双叶，左叶尖朝哪里？','折边是竖线，原来的右叶尖朝右。',['一片','展开','标方向'],v=>{
    const leaf=p('M118 78Q143 24 200 78Q143 132 118 78Z','#9fdab5',jade,2)+
      p('M118 78H196 M138 78L154 61 M138 78L154 95 M154 78L168 66 M154 78L168 90','none',teal,1.5);
    return [leaf+(v?flipX(leaf):'')+crease()+(v===2?arrow([146,39],[192,39])+arrow([90,39],[44,39]):''),
      '折痕竖直','右叶朝右',v?'左叶朝左':'右叶在上层','两尖等高','竖直折痕两侧相同的部分左右位置相反，上下高度不变。'];
  },'左叶尖朝左，与右叶尖同高。');
  inspect('math.bnu-three-lower-motif-fit','合作节标志怎样对折？','以两只手表示合作。调整右手，观察它能否与左手重合。',['一高一低','大小不同','左右镜像'],v=>{
    const hand=p('M-7 39L-7 25Q-19 15-19 3V-18Q-17-24-13-18V-5V-28Q-10-33-7-28V-5V-34Q-4-39 0-34V-6V-27Q4-33 7-26V-3L15-14Q22-17 20-9L12 10Q10 19 6 24V39Z',warm,ochre,1.7)+b(-10,24,19,17,sky,1,blue,1.6);
    const left=at(81,79,hand,1.1,14),right=flipX(at(81,v===0?59:79,hand,v===1?.76:1.1,14));
    return [left+right+crease()+dashed([49,110],[187,110],muted),v===0?'高度不同':v===1?'大小不同':'完全重合','同是两只手','沿竖线对折',v===2?'主题和形状都符合':'检查指尖和袖口','主题是合作，形状还要求沿竖线翻折后，两手的轮廓、指尖和袖口逐一重合。'];
  },'等大、等高且左右互为镜像的两只手符合要求。');
  const axisMark=(id,title,q,start,unitName,kind,why)=>{
    const wing=kind==='wing',pin=kind==='pin',glyph=kind==='glyph';
    movable(id,title,q+' 左右拖动金点，观察另一侧的印记。',start===4?2:4,1,5,1,v=>{
      const h=wing?12:16,y=wing?60:78,A=[118-h*v,y],Q=[118+h*v,y],markAt=(P,col)=>pin?d(...P,8,col,ink,1.4)+l(P[0],y+7,P[0],y+23,ink,2):d(...P,7,col,paper,1.5);
      return [(wing?wings():paperSheet()+r(11,i=>l(118+h*(i-5),35,118+h*(i-5),120,smoke,1)))+crease()+
        (glyph?wire([A,addV(A,[h*v/2,-23]),[118,110],addV(Q,[-h*v/2,-23]),Q],teal,5):'')+
        dashed(A,Q,blue)+markAt(Q,blue)+handle(A,-h)+dashed([A[0],y+29],[Q[0],y+29],ink)+r(2,i=>l(i?A[0]:Q[0],y+25,i?A[0]:Q[0],y+33,ink,1.5)),
        '两点同高','左距 '+v+unitName,'右距 '+v+unitName,'相距 '+2*v+unitName,'竖直对称轴两侧的对应点高度相同。两点间的距离等于从左到轴和从轴到右的距离相加。'];
    },why,' '+unitName,'左侧到轴');
  };
  axisMark('math.axis-symmetry-criterion','折痕左边 2 厘米的图钉','把图钉放在折痕左边 2 厘米处。',2,'厘米','pin','像在折痕右侧 2 厘米处，和原图钉同高。');
  axisMark('math.bnu-three-lower-motif-grid','蝴蝶两翼上的圆心相距几格？','左翼圆心到中线有 4 格。',4,'格','wing','每个圆心离轴 4 格，两圆心相隔 8 格。');
  axisMark('math.bnu-three-lower-mirror-test','蝴蝶右翅的印痕该放多高？','左边的印痕离竖直轴 2 格。',2,'格','wing','右边印痕在轴右侧 2 格处，与左边同高。');
  axisMark('math.pep5a-axis-gap','两点相距 8 格，中线在哪里？','调节左边的点，让两个点恰好相隔 8 格。',4,'格','dots','竖线把水平连线平分，8÷2＝4，每点离轴 4 格。');
  axisMark('math.complete-a-symmetric-letter-by-matching-stroke-endpoints','对称字形两端相隔多远？','让左侧端点距中线 4 格。',4,'格','glyph','两段都是 4 格，两端共相隔 8 格。');
  movable('math.mirror-pose-one-change','纸偶右臂怎样与左臂对称？','左臂已向左平伸。改变右臂相对水平的抬起角度，负数表示向下。',30,-45,45,15,v=>{
    const Q=polar([132,73],52,-v);
    return [d(118,43,16,warm,ink,1.3)+b(101,62,34,44,sky,4,blue,1.8)+l(104,73,52,73,teal,9)+seg([132,73],Q,teal,9)+
      l(110,106,100,132,blue,8)+l(126,106,136,132,blue,8)+mark([52,73],ochre,6)+mark(Q,ochre,6)+dashed([52,73],[187,73],muted)+crease(),
      '两臂等长','左臂平伸',v===0?'右臂平伸':v>0?'右臂抬高':'右臂放低',v===0?'两臂对称':'两端不同高','左右翻折时肩膀和手的位置也要一一对应。只让两臂等长，手的高度仍可能不同。'];
  },'右臂应向右水平伸出，与左臂等长且同高。','°','右臂角度');
  inspect('math.jj4a-pa-half-trim','把半边轮廓合成一整圈','每侧外轮廓长 37 厘米。沿高亮的外缘走，折痕不计。',['左侧','右侧','整圈'],v=>[
    leftWing()+flipX(leftWing())+crease()+(v!==1?wingEdge():'')+
    (v!==0?flipX(wingEdge()):''),
    v===2?'左右合计':'一边外缘','每边 37 厘米','计入 '+(v===2?2:1)+' 边',(v===2?74:37)+' 厘米','翻折保留轮廓线长度，整圈刚好包含左、右两段外缘。'
  ],'不计折痕与接头，共需 37×2＝74 厘米。');
  movable('math.mirror-half-span','找到两个红点重合的折线','红点相隔 8 格，拖动竖线使金色像点盖住右侧红点。',3,2,6,1,v=>{
    const x=46+15*v;
    return [r(13,i=>l(46+i*15,41,46+i*15,115,smoke,1))+l(46,78,226,78,ink,1.4)+crease(x)+
      d(46,78,6,'#b7433d')+d(166,78,6,'#b7433d')+d(46+30*v,78,8,'none',ochre,2.2)+handle([x,120],15),
      '全距 8 格','左侧 '+v+' 格','右侧 '+(8-v)+' 格',v===4?'两点重合':'像点未对齐','像点在折线右侧 '+v+' 格，距左点共 '+v*2+' 格。只有当两段相等时，金圈才会包住红点。'];
  },'折线在两点中间，离左边红点 8÷2＝4 格。',' 格','从左点向右');
  movable('math.mirror-seam','镜边放在第几格才能补齐 8 格？','保留竖线左侧，用镜像接长右侧。拖动镜边，对照虚线边界。',3,1,6,1,v=>{
    const x=29+15*v;
    return [r(2*v,i=>b(29+15*i,46,15,64,i<v?sky:mint,0,muted,1))+dottedPath(boxPoints(29,46,120,64),ink)+crease(x)+handle([x,122],15),
      '原宽 8 格','保留 '+v+' 格','补出 '+v+' 格','总宽 '+2*v+' 格','镜像与保留的部分等宽。'+(2*v===8?'正好补齐原宽。':2*v<8?'还差 '+(8-2*v)+' 格。':'多出 '+(2*v-8)+' 格。')];
  },'左半保留 8÷2＝4 格，把镜边放在距左侧 4 格处。',' 格','保留宽度');
  movable('math.distinguish-pattern-scale-from-symmetry','圆心互映，两个圆就能重合吗？','左圆半径固定为 3 厘米，调右圆半径。细虚圆是左圆的镜像。',4,1,5,1,v=>[
    crease()+d(68,78,25.5,blue,ink,1.5)+d(168,78,v*8.5,teal,ink,1.5)+
    '<circle cx="168" cy="78" r="25.5" fill="none" stroke="'+orange+'" stroke-dasharray="3 3" stroke-width="2"/>'+
    l(68,78,93.5,78,paper,2)+l(168,78,168+8.5*v,78,paper,2)+mark([68,78])+mark([168,78])+handle([168+8.5*v,78],8.5),
    '左半径 3','右半径 '+v,'圆心互映',v===3?'外缘也重合':'外缘不重合','圆心只决定位置，半径决定圆的大小。要使两个实心圆互为镜像，半径还需相等。'
  ],'保持右边的圆心不变，将右圆半径从 4 厘米改为 3 厘米。',' 厘米','右圆半径');
  movable('math.keep-on-axis-vertices-when-closing-a-mirrored-outline','折线两端在轴上，要补几个新点？','从最上端沿折线向下，按原有顺序补出另一侧。',1,0,3,1,v=>{
    const P=[[118,26],[58,49],[84,77],[51,109],[118,131]],Q=P.map(([x,y])=>[236-x,y]);
    const end=v===3?5:v+1;
    return [crease()+wire(P,blue)+wire(Q.slice(0,end),jade)+P.map((z,j)=>mark(z,j===0||j===4?ochre:blue,4)).join('')+
      r(v,i=>dashed(P[i+1],Q[i+1])+mark(Q[i+1],jade,4)),
      '原有 5 点','轴上 2 点','新增 '+v+' 点','现有 '+(5+v)+' 点','在对称轴上的两个端点不动。其余每个顶点都需在轴的另一侧新增一个对应点。'];
  },'需要补 5−2＝3 个新点，然后按连接顺序闭合折线。',' 个','补点');
  movable('math.count-reflected-paper-cut-marks-on-and-off-the-fold','双层纸穿三个孔，展开有几个？','小孔都不在折痕上。每加一个孔，观察展开后两侧的变化。',2,1,4,1,v=>{
    const holes=r(v,i=>d(68+19*(i%2),42+24*i,6,night,ink,1.5));
    return [paperSheet()+crease()+holes+flipX(holes),'单侧 '+v+' 孔','每孔穿两层','没有重叠','合计 '+v*2+' 孔','每个穿孔位置在两个不同纸层各留一个孔。展开后左右成对，孔数翻倍。'];
  },'3 个不同位置都在折痕外，3×2＝6 个孔。',' 个','穿孔位置');


  // Clip a convex polygon to either side of the crease so equality
  // of area can be tested independently from equality after folding.
  const clipped=(P,A,B,side=1)=>{
    const out=[];
    const sideOf=Q=>side*across(sub(B,A),sub(Q,A));
    for(let j=0;j<P.length;j++){
      const u=P[j],v=P[(j+1)%P.length],a=sideOf(u),z=sideOf(v);
      if(a>=-1e-6)out.push(u);
      if(a*z<-1e-6)out.push(mix(u,v,a/(a-z)));
    }
    return out;
  };
  const area=P=>.5*Math.abs(sum(P.map((U,i)=>across(U,P[(i+1)%P.length]))));
  const splitArt=(P,A,B)=>{
    const L=clipped(P,A,B),Z=clipped(P,A,B,-1);
    return (L.length>2?polygon(L,sky,blue,1.4):'')+(Z.length>2?polygon(Z,mint,jade,1.4):'');
  };
  const onAxis=(P,A,B)=>distance(P,project(P,A,B))<1e-7;
  const axisTrial=(id,title,q,w,h,mode,why)=>{
    const rect=w!==h,marked=mode==='marked',extra=mode==='slant',s=rect?11.5:10;
    const points=boxPoints(118-s*w/2,78-s*h/2,s*w,s*h);
    const diag=degreesTo(points[0],points[2]);
    const angles=[90,0,diag,extra?24:-diag];
    inspect(id,title,q+' 蓝色是原来一半，绿线表示对折后应盖住的边界。',['竖中线','横中线','左上至右下',extra?'另一斜线':'右上至左下'],v=>{
      const A=orb(angles[v],62),B=orb(angles[v]+180,62),left=clipped(points,A,B),fold=left.map(P=>reflect(P,A,B)),
        hit=points.every(P=>points.some(Q=>same(distance(Q,reflect(P,A,B)),0))),fix=onAxis(points[0],A,B);
      const art=splitArt(points,A,B)+polygon(fold,'#7ab8ef67',blue,2)+seg(A,B,ochre,1.8,'4 3')+
        (marked?d(...points[0],5,'#ac322c')+d(...reflect(points[0],A,B),8,'none','#ac322c',2):'');
      return [art,rect?'非正方形':'正方形','两半面积相等',hit?'外框重合':'外框不合',marked?(fix?'红点重合':'红点错开'):hit?'是对称轴':'不是对称轴',
        !hit?'线经过中心，两边等面积，但对折后有部分伸到纸片外。':marked&&!fix?'外框确实重合，红点翻过去却落在空白处。':'沿折线翻折，两半轮廓逐一对应。'+(marked?'左上角的红点在折线上，也不移动。':'')];
    },why,rect?2:extra?3:0);
  };
  axisTrial('math.pep3b-mirror-line','面积一样就能完全重合吗？','给正方形选一条折线，看看边和角能否都对齐。',8,8,'slant','只有沿折线对折后两边完全重合，折线才是对称轴。');
  axisTrial('math.test-a-candidate-symmetry-axis-against-the-entire-pattern','非正方形的长方纸该沿哪里对折？','选不同方向的折线，特别检查对角线。',8,5,'rect','经过一组对边中点的直线能使两半完全重合，横、竖两条中线都符合。');
  axisTrial('math.count-symmetry-axes-by-vertex-and-edge-midpoint-candidates','8 × 5 的长方形有几条对称轴？','把横、竖中线和两条对角线逐一比较。',8,5,'rect','长边与短边长度不同。只有两条对边中点连线是对称轴。');
  axisTrial('math.distinguish-diagonal-and-midline-mirrors','没有图案的方纸有多少种对折方式？','逐一检验两条中线和两条对角线。',8,8,'plain','对称轴须经过中心，并使顶点映到顶点。两条中线和两条对角线共 4 条。');
  axisTrial('math.square-badge-axis','加一个红点后，还剩哪条对称轴？','左上角红点也要重合。红圈标出红点翻过去的位置。',8,8,'marked','只有从左上角到右下角的对角线经过红点，同时保留外框和红点。');
  inspect('math.locate-uniform-plate-center-from-symmetry-axes','均匀正方形薄板的重心如何定位？','显示一条对称轴，再加第二条。比较可用的候选位置。',['竖直轴','水平轴','两轴交点'],v=>[
    grid(74,34,22,4,4,(x,y,j)=>sq(x,y,22,pales[(v===1?j%4:Math.floor(j/4))%2]))+
    (v!==1?l(118,21,118,135,blue,2.3):'')+(v!==0?l(60,78,176,78,teal,2.3):'')+(v===2?bead(...centre,6):''),
    '同材同厚','等格等质量',v===2?'两轴同时成立':'重心在轴上',v===2?'唯一交点':'还不能定点','每条对称轴两边的小块都可以成对匹配，重心应落在这条轴上。第二条轴进一步限定重心位置。'
  ],'两条对称轴交于正方形中心，即两条对角线的交点。');
  movable('math.prove-that-a-line-through-a-half-turn-center-bisects-area','过中心的任意直线都能平分面积吗？','旋转橙色分割线。分别看两侧的配色，再跟踪半转时互换的两个点。',30,0,175,5,v=>{
    const P=[[45,114],[161,114],[191,42],[75,42]],h=Math.min(87,57/Math.max(.05,Math.abs(sin(v)))),A=orb(-v,h),B=orb(180-v,h);
    return [splitArt(P,A,B)+seg(A,B,ochre,2.1,'4 2')+dashed(P[0],P[2])+mark(centre)+bead(...P[0],5,blue)+bead(...P[2],5,teal),
      '过中心作线','与水平 '+v+'°','蓝侧 '+fmt(area(clipped(P,A,B))*100/area(P))+'%','绿侧 50%',
      '绕中心半转，纸片回到原轮廓，分割线也回到自身。原来在线一侧的点移到另一侧，构成一一对应。'];
  },'半转保持面积又互换两侧。该证明适用于任意过中心的直线，不要求这条线是反射轴。','°','分割角');
  movable('math.choose-a-common-area-bisector-through-the-centers-of-two-pieces','怎样用一条直线同时平分两块？','图中两块共用一段竖边。保持直线经过左块中心，移动右侧端点。',16,-20,24,2,v=>{
    const P=boxPoints(29,44,83,80),Q=[[112,60],[208,32],[208,94],[112,122]],M=avg(P),N=avg(Q),Z=addV(N,[0,-v]),A=mix(M,Z,-.55),B=mix(M,Z,1.6);
    const share=area(clipped(Q,A,B))*100/area(Q);
    return [splitArt(P,A,B)+splitArt(Q,A,B)+dashed(P[0],P[2])+dashed(P[1],P[3])+dashed(Q[0],Q[2])+dashed(Q[1],Q[3])+
      seg(A,B,ochre,2.4)+mark(M,ink,4)+mark(N,ink,5)+pointer([B[0],B[1]],1.6),
      '蓝侧占比','左块 50%','右块 '+number(share,1)+'%',v===0?'同时平分':'右侧仍偏离',
      '矩形和平行四边形各以对角线交点为中心。分割线经过哪一个中心，就平分哪一块。'];
  },'连接两个中心，所得直线同时平分两块面积。两部分内部不重叠，所以也平分总面积。','','右侧高差');
  movable('math.determine-axis-and-half-turn-symmetry-of-regular-polygons-from-vertex-parity','正五边形的对称轴另一头在哪里？','移动边数，保留一条过最上面顶点的轴，比较奇数与偶数情形。',6,3,9,1,v=>{
    const P=regular(v,centre,51),i=Math.floor(v/2),other=v%2?mix(P[i],P[i+1]):P[i];
    return [polygon(P,mint,jade)+dottedPath(P.map(U=>rotate(U,centre,180)),blue)+crease()+mark(P[0],ochre,4)+mark(other,ochre,4)+
      (v%2?tick(P[i],other)+tick(other,P[i+1]):''),'正 '+v+' 边形','轴过顶点',v%2?'另一头是中点':'另一头是顶点',v%2?'半转不重合':'半转重合','蓝虚线是半转后的轮廓。奇数边的正多边形有反射对称轴，半转却不能把所有顶点送回原顶点集合。'];
  },'正五边形边数为奇数，过顶点的对称轴还经过对边中点。',' 条','边数');
  movable('math.equilateral-triangle-deduce-sixty-degree-angles-and-symmetry','等边三角形的三个角为什么一样大？','切换从不同顶点到对边中点的轴，比较翻折后的两半。',1,1,3,1,v=>{
    const P=regular(3,centre,57),A=P[v-1],B=P[v%3],C=P[(v+1)%3],M=mix(B,C);
    return [polygon([A,B,M],sky,blue)+polygon([A,M,C],mint,jade)+dashed(A,M,ochre)+tick(A,B)+tick(A,C)+ang(A,B,C,ochre)+ang(A,C,B,ochre),
      '三边等长','每次对折','两底角重合','三角都相等','换一个顶点，另一对角也相等。因此三个内角相等，且总和为 180°。'];
  },'利用等边三角形的轴对称得到三角相等，每角为 180°÷3＝60°。','','轴序号');
  movable('math.count-diagonals-drawn-from-one-fixed-vertex-of-a-convex-polygon','从一个顶点出发能连几条对角线？','调节凸多边形的边数到 9。蓝色线从金点出发，只连不相邻顶点。',6,3,12,1,v=>{
    const P=regular(v,centre,53);
    return [polygon(P)+r(v-3,i=>seg(P[0],P[i+2],blue,1.4))+P.map(U=>mark(U)).join('')+bead(...P[0],5),
      v+' 个顶点','去掉自己','去掉两个邻点','剩 '+(v-3)+' 条','顶点不能与自己连接，连相邻顶点得到的是边。符合条件的另一个顶点有 '+v+'−3＝'+(v-3)+' 个。'];
  },'从凸九边形一个顶点可画 9−3＝6 条对角线。',' 条','边数');
  movable('math.prove-that-the-circles-reflection-axes-are-exactly-lines-through-the-center','镜线移离圆心，像圆还重合吗？','蓝圆半径取 4，保留斜轴方向。让轴到圆心的距离变为 0。',1,-1,1,.25,v=>{
    const H=orb(58,v*10),A=polar(H,74,-32),B=polar(H,74,148),P=orb(-116,40),Q=reflect(P,A,B),J=reflect(centre,A,B);
    return [disk(40)+d(...J,40,'#97d9af42',jade,1.8)+seg(A,B,ochre,1.8,'4 3')+seg(centre,P,blue)+seg(J,Q,jade)+
      mark(centre,blue,4)+mark(J,jade,4)+mark(P,blue,4)+bead(...Q,4),
      '原半径 4','像半径 4','圆心相距 '+2*Math.abs(v),v?'圆心改变':'圆心不动','反射使半径长度保持不变。'+(v?'像圆仍等大，但圆心移位，两个圆无法完全重合。':'O 保持原位，像点到 O 的距离等于原半径。')];
  },'对过 O 的直线反射，O 不动且距离保持，故 OP′＝OP，为原圆半径。','','轴的偏移');
  movable('math.predict-position-of-a-line-and-its-reflection','斜线和它的镜像交在哪里？','l 是横线，旋转蓝色直线 m。观察斜交与垂直两种位置。',35,10,90,5,v=>{
    const f=(a,c)=>seg(orb(a,60),orb(a+180,60),c,2.2);
    return [l(27,78,209,78,ink,1.5)+f(-v,blue)+f(v,jade)+arc(0,v,jade,26)+arc(-v,0,blue,26)+mark(centre,ochre,5),
      '与轴夹 '+v+'°','交点 P 在轴上','反射时 P 不动',v===90?'两直线重合':'只交于 P',
      v===90?'垂直时反射把 m 送回自身，不能再说只有一个交点。':'m 上的 P 本身就在对称轴上，反射仍为 P。像直线与 m 不同，故只在 P 相交。'];
  },'题设排除了垂直的情形，m 与 m′ 在 P 相交。');
  movable('math.apply-the-perpendicular-diameter-theorem-to-a-chord-and-both-its-arcs','直径垂直弦时，弦被平分吗？','弦 AB＝14，以垂直方向为 0°。转动直径，把它调到垂直弦的位置。',20,-45,45,5,v=>{
    const O=centre,A=addV(O,[-42,27]),B=addV(O,[42,27]),R=distance(O,A),U=orb(-90+v,R),V=orb(90+v,R),M=intersection(A,B,U,V);
    return [disk(R)+seg(A,B,blue,3)+seg(U,V,jade)+mark(O)+named(A,'A',-12,6)+named(B,'B',12,6)+mark(M,ochre,4)+(v===0?squareMark(B,M,O):''),
      '弦长 14','AM '+number(distance(A,M)/6),'MB '+number(distance(B,M)/6),v?'并未平分':'恰好平分','直径经过圆心。只有垂直于这条非直径弦时，直径所在直线才是它的垂直平分线。'];
  },'直径垂直 AB，因此 AM＝MB＝14÷2＝7。','°','偏离垂直');
  const foldAt=(id,title,q,why,mode)=>movable(id,title,q+' 蓝侧为出发侧，橙色虚线为折线。',25,-40,40,5,v=>{
    const H=centre,A=orb(180+v,40),N=orb(v,40),B=orb(v-90,38),L=orb(v+90,56);
    return [seg(B,L,ochre,2,'4 3')+dashed(A,N,muted)+squareMark(A,H,B,7)+tick(A,H)+tick(H,N)+
      (mode?seg(B,A,blue)+seg(B,N,jade):'')+named(A,'A',-13,0)+named(N,mode?'N':'A′',14,0)+named(H,'H',0,14)+named(B,mode?'B':'l',0,-10),
      '折线随角转','垂足 H','两侧等距',mode?'BA＝BN':'AH＝HA′',mode?'B 始终在折线上，翻折时位置保持不变。A 移到 N，原线段 BA 的像正是 BN。':'无论线有多斜，先作垂线。H 是垂线与折线的交点，再沿垂线从 H 向另一侧取等长。'];
  },why,'°','相对竖直偏转');
  foldAt('math.construct-reflected-point-by-foot-and-equal-extension','斜折线上怎样找到垂足 H？','转动折线和构造图，观察小方角。','过 A 作 l 的垂线，与 l 相交于 H。然后从 H 延长并截取 HA′＝AH。',false);
  foldAt('math.explain-the-thirty-degree-rectangle-fold-using-a-half-height-image-and-an-angle-bisector','折到 N 以后，谁与 BA 等长？','B 在折痕上，A 的像为 N。','翻折固定 B，保持长度，故 BN＝BA。',true);


  const foldLayers=(id,title,q,kind,start,why)=>{
    const rope=kind==='rope',paper=kind==='paper';
    movable(id,title,q+' 每折一次，都让各层一起平分。',start,0,4,1,v=>{
      const n=2**v,layers=n*(paper?3:1),cols=2**Math.ceil(v/2),rows=2**Math.floor(v/2),unitW=142/cols,u=88/rows;
      let g='';
      if(rope){
        g=l(35,37,199,37,smoke,6)+r(n,i=>l(35+164*i/n,32,35+164*i/n,42,ink,1.4))+
          r(n,i=>l(35,60+i*4.6,35+164/n,60+i*4.6,i%2?jade:ochre,3.2))+l(35,45,35+164/n,45,blue,2);
      }else if(paper){
        const row=(i,col)=>b(48,128-i*1.99,130/(1+v*.25),1.85,col,.4,ink,.35);
        g=r(layers,i=>row(i,palette[i%3]))+r(3,i=>b(48,24+i*5,130,3.4,palette[i],.5,ink,.45));
      }else{
        g=r(n,i=>b(47+i%cols*unitW,34+Math.floor(i/cols)*u,unitW,u,i?ice:mint,0,teal,1.5));
      }
      return [g,'对折 '+v+' 次',paper?'原有 3 层':rope?'原长 80 米':'展开等分',paper?'层数乘 '+n:n+(rope?' 股':' 格'),rope?80/n+' 米/股':paper?layers+' 层':'每格 '+fraction(1,n),
        rope?'整根绳子的长度不变。对折后各股同长，单股长度等于总长除以股数。':paper?'上方为原来的三层，下方为折后层数示意。每次折叠使现有层数加倍。':'图示横竖交替对折再展开。每次等分后最小一格面积变为原来的一半。'];
    },why,' 次','对折');
  };
  foldLayers('math.repeated-fold-layer-budget','三张纸每轮对折两次，两轮后几层？','三张纸叠齐，一轮两次，两轮共四次。','paper',2,'总层数为 3×2×2×2×2＝48 层。');
  foldLayers('math.bnu-seven-upper-cord','80 米绳子对折四次，每股长多少？','上方是整绳，下方是各股。','rope',2,'对折四次有 16 股，每股 80÷16＝5 米。');
  foldLayers('math.track-a-single-cell-after-repeated-paper-halving','连续对折三次，再展开','选一小格，比较它与展开的整张纸。','grid',2,'每次等分为两份，连续三次得到 8 份，每格占整张纸的 1/8。');
  inspect('math.bnu-eight-lower-folds','沿两条互相垂直的直径对折','左边标出当前覆盖范围，右边错开展示叠在一起的各层。',['圆纸','折一次','折两次'],v=>{
    const n=2**v,sector=(x,y,h,c)=>v?arcPath([x,y],h,-90,360/n-90,c,0,true):d(x,y,h,c);
    return [d(74,78,46,ice,muted,1.2)+sector(74,78,46,teal)+l(74,29,74,127,ink,1.5,'4 3')+l(25,78,123,78,ink,1.5,'4 3')+
      r(n,i=>sector(158+7*i,64+10*i,30,palette[i])),
      v===0?'整张圆纸':v===1?'半圆':'四分之一圆','折 '+v+' 次','覆盖 '+fraction(1,n),'纸层 '+n,'第一折让两个半圆重叠，第二折让已经叠好的两层再重叠一次。'];
  },'沿两条互相垂直的直径依次对折，层数为 2×2＝4。');
  movable('math.folded-wedge-interior-hole','重叠的六个三角区展开后有几个孔？','小孔位于扇区内部。沿六边形依次展开每一层。',3,1,6,1,v=>{
    const P=regular(6,centre,57,0);
    return [polygon(P,ice,muted)+r(6,i=>polygon([centre,P[i],P[(i+1)%6]],i<v?pales[i%2]:ice,ink,1.2))+
      r(v,i=>d(...orb(i*60+(i%2?38:22),33),5,night,ivory,1)),'每层一个孔','已看 '+v+' 层','不同孔 '+v,'都在内部','每层的孔在不同扇区内部，不接触折痕和边界，所以不会合并。'];
  },'六个扇区各留一个孔，展开共 6 个孔。',' 层','逐层查看');
  movable('math.mirror-wedge-turn-count','90° 扇区要拼几块才满一周？','每次加一块直角扇形，把开始那一块也算入。',2,1,4,1,v=>[
    disk()+r(v,i=>arcPath(centre,51,-90+90*i,90*i,pales[i],0,true)+seg(centre,orb(i*90-90),ink,1.3)+star(orb(i*90-45,31),8,palette[i]))+
    seg(centre,orb(v*90-90),ink,1.3),'每块 90°','拼入 '+v+' 块','共 '+90*v+'°','余 '+(360-v*90)+'°','角度依次累加，整周恰好为 360°。'
  ],'360°÷90°＝4，共 4 块。',' 块','扇区');
  movable('math.count-shared-bars-in-a-translated-window-pattern','相邻正方形共用一条边','先放最左边的一根，再向右接方框。拼到 5 个。',3,1,6,1,v=>{
    const left=118-15*v;
    return [l(left,63,left,93,orange,4)+r(v,i=>{const x=left+i*30;return wire([[x,63],[x+30,63],[x+30,93],[x,93]],i%2?blue:jade,4)})+
      r(v+1,i=>mark([left+i*30,63])+mark([left+i*30,93])),
      '方框 '+v+' 个','起始 1 根','每格加 3 根','共 '+(1+3*v)+' 根','每个新方框的左边已经存在。只需增加上、下和右边的三根短条。'];
  },'5 个正方形需要 1＋5×3＝16 根。',' 个','方框');
  movable('math.bnu-seven-upper-revolve','半圆绕直径转动时，哪个长度固定？','沿竖直直径转半圆。图为正投影，横向宽度随转角缩短。',35,0,360,5,v=>{
    const h=52,w=h*cos(v),points=Array.from({length:49},(_,i)=>[118+w*sin(i*3.75),78-h*cos(i*3.75)]);
    return [disk(h)+polygon(points,'#7ecab484',teal,1.7)+seg(points[0],points.at(-1),blue,2.6)+mark(centre)+seg(centre,[170,78],ochre,2)+
      note(184,83,'6 cm',ochre),
      '转过 '+v+'°','半径 6 cm','直径 12 cm','转轴不动','上下两个端点都在转轴上，不随半圆移动。半圆面转一周扫成球，球的半径等于原半圆的半径。'];
  },'球的直径是 6×2＝12 厘米。','°','转角');
  inspect('math.bnu-seven-upper-check','从一个顶点找出相接的面','金色顶点正对观察者。逐次点亮与它相接的面。',['一面','两面','三面'],v=>{
    const P=regular(6,centre,57,-90);
    return [r(3,i=>polygon([centre,P[2*i],P[2*i+1],P[(2*i+2)%6]],i<=v?pales[i]:ice,ink))+bead(...centre,5),
      '同一个顶点','点亮 '+(v+1)+' 面','沿三条棱找',v===2?'已找齐':'再看邻面','从这个角伸出三条棱。每两条相邻的棱都同属一个面，背后的三个面不经过这个顶点。'];
  },'正方体每个顶点都有 3 个面相交。');
  inspect('math.enumerate-complete-single-layer-grid-arrangements-by-pairing-factors-of-the-item-count','整齐一层能摆成几种长方阵？','18 个圆柱俯视为圆。转动整个长方阵视为同一种摆法。',['1 行','2 行','3 行'],v=>{
    const h=v+1,w=18/h,s=Math.min(181/w,98/h);
    return [tileGrid(w,h,(x,y)=>d(x+s/2,y+s/2,s*.46,mint,teal,1.3),s).g,h+' 行',w+' 列',h+' × '+w+'＝18','转向不另计',
      '行数与列数的乘积为 18。取较小的数当作行数，可以避免把旋转后的同一种摆法数两次。'];
  },'无序因数对为 (1, 18)、(2, 9)、(3, 6)，共 3 组。');
  movable('math.pair-mirror-sum-events-using-a-bijection-of-outcome-cells','四面骰点数表半转，和值怎样配对？','用列、行记录两枚骰子。蓝格选定原和值，橙圈标出每格半转后的结果。',4,2,8,1,v=>{
    const {g}=tileGrid(4,4,(x,y,j,u,z,s)=>{
      const m=u+5-z;
      return sq(x,y,s,m===v?sky:ice,muted)+note(x+s/2,y+s/2+4,m)+(10-m===v?d(x+s/2,y+s/2,10,'none',ochre,2):'');
    },24);
    return [g+r(4,i=>note(82+24*i,142,i+1)+note(54,45+i*24,4-i)),
      '原和值 '+v,'新和值 '+(10-v),'每组 '+(4-Math.abs(5-v))+' 格','位置成对','每个结果 (a, b) 变成 (5−a, 5−b)，所以两个和值相加总是 10。再转一次就能还原。'];
  },'原和值为 3，新和值为 10−3＝7。','','原和值');
  inspect('math.distinguish-axisymmetric-single-figure-from-reflected-pair','两个图形互为镜像，单独看也能对折吗？','一对不等边三角形，比较中间的镜线和单个三角形的候选轴。',['看整对','只看左图','只看右图'],v=>{
    const P=[[39,120],[93,47],[104,120]],Q=P.map(([x,y])=>[236-x,y]),U=v===2?Q:P,M=mix(U[0],U[2]);
    return [(v!==2?polygon(P,sky,blue):'')+(v!==1?polygon(Q,mint,jade):'')+
      (v?dashed(U[1],M,ochre)+dottedPath(U.map(Z=>reflect(Z,U[1],M)),ochre):crease()),
      v?'只看一块':'看两块','三边互不等',v?'两腰不等':'左右互映',v?'不能自重合':'成对对称','对单个三角形，若一条轴经过顶点并交换另外两点，那么该顶点引出的两边必须等长。这里三边都不等。'];
  },'两图互成轴对称，两个不等边三角形各自都没有对称轴。');
  movable('math.reflection-preserves-length-angle-and-area-but-reverses-order','镜像中的边长和夹角会改变吗？','固定底边为 6 厘米，调到 42°，比较反射前后的对应边与角。',32,20,70,1,v=>{
    const P=[[34,111],[100,111],polar([34,111],64,-v)],Q=P.map(([x,y])=>[236-x,y]);
    return [polygon(P,sky,blue)+polygon(Q,mint,jade)+crease()+ang(P[1],P[0],P[2],blue,19)+ang(Q[1],Q[0],Q[2],jade,19)+
      note(67,130,'6 cm')+note(169,130,'6 cm'),'竖轴反射','原角 '+v+'°','像角 '+v+'°','底边等长','翻折交换左右方向，对应边长度和对应角的大小都保持原值。'];
  },'像中的对应边仍是 6 厘米，相应的角仍为 42°。');
  movable('math.mirror-triangle-moving-vertices','三角形哪几个顶点在镜轴上？','AB 固定在折线上，拖动顶点 C 改变它离折线的距离。',3,1,5,1,v=>{
    const A=[118,30],B=[118,128],P=[118-16*v,68],Q=[118+16*v,68];
    return [polygon([A,B,P],sky,blue)+polygon([A,B,Q],mint,jade)+crease()+dashed(P,Q)+named(A,'A',14,-2)+named(B,'B',14,-1)+handle(P,-16)+mark(Q,jade,5),
      'A、B 在轴上','C 离轴 '+v+' 格','C 移动 '+2*v+' 格','固定 2 点','AB 两端都在镜轴上，像仍是原点。顶点 C 离开镜轴，它的像在另一侧。'];
  },'保持原位的是 A、B，共两个顶点。',' 格','C 离轴');


  const bounce=(id,title,q,why)=>movable(id,title,q+' 横向拖动金色接触点，让深绿折线拉直。',2,0,8,1,v=>{
    const A=[62,30],B=[158,30],Q=[62,126],P=[62+12*v,78],len=Math.hypot(v,4)+Math.hypot(8-v,4);
    return [l(27,78,206,78,ink,1.8)+r(9,i=>l(62+12*i,74,62+12*i,82,ink,1.2))+
      dashed(A,Q)+dashed(Q,B,ochre)+wire([A,P,B],blue,2.7)+wire([Q,P,B],teal,2.3)+
      named(A,'A',-13,0)+named(B,'B',13,0)+named(Q,'A′',-14,0)+handle(P,12),
      '接触点 '+xy([v,0]),'AP＝A′P','路程 '+number(len),v===4?'三点共线':'尚可缩短','示例中 A(0, 4)、B(8, 4)，A′(0, −4)。单独反射 A 后，原路径与 A′→P→B 等长。'];
  },why,'','接触点 x');
  bounce('math.shortest-single-boundary-contact-from-same-side-by-reflection','必须碰到直线，如何把折路拉直？','两点在同一侧，试着把 A 关于接触线翻到另一侧。','把 A 关于 l 反射为 A′，再连接 A′ 与 B。交点使新路线共线，原路程也达到最小。');
  bounce('math.compute-or-verify-reflected-route-contact-with-coordinate-data','接触点在横轴哪里时距离最短？','从 A(0, 4) 碰到横轴后去 B(8, 4)，橙虚线连接 A′ 和 B。','A′B 与横轴交于 (4, 0)。这时 A′P＋PB＝A′B，原路线最短。');
  add('math.unfold-two-ordered-boundary-contacts-and-check-crossing-order','按顺序碰两条边界，怎样展开首尾？','示例先碰左侧 l，再碰下侧 m。调节两处接触点，让绿色路径与虚线对齐。',[R('P 离下侧',1,4,3,' 格'),R('Q 离左侧',1,5,4,' 格')],(x,y)=>{
    // Reflection target: (-2,4) to (4,-2) crosses x=0 at y=2, y=0 at x=2.
    const A=[130,30],B=[162,62],T=[66,30],Z=[162,126],P=[98,94-16*x],Q=[98+16*y,94];
    const len=Math.hypot(2,4-x)+Math.hypot(x,y)+Math.hypot(4-y,2);
    return pairResult('先 l 后 m','P 高度 '+x,'Q 横距 '+y,'长度 '+number(len),
      l(98,18,98,133,ink,2)+l(37,94,207,94,ink,2)+dashed(A,T)+dashed(B,Z)+dashed(T,Z,orange)+wire([A,P,Q,B],blue,2.4)+wire([T,P,Q,Z],teal,2.3)+
      named(A,'A',12,0)+named(T,'A′',-14,0)+named(B,'B',13,0)+named(Z,'B′',14,0)+pointer(P,16)+handle(Q,16),
      'A 对左边界反射成 A′，B 对下边界反射成 B′。'+(x===2&&y===2?'直线依次穿过两处合法接触点。':'试着使 A′、P、Q、B′ 按顺序共线。'),
      '在 l 上有 AP＝A′P，在 m 上有 QB＝QB′。两段分别替换后，总长等于 A′P＋PQ＋QB′。只有按题意依次接触才有效。',
      pair(93,175,'左侧上下拖',blue)+pair(267,175,'下侧左右拖'));
  });
  const bridge=(id,title,q,real,why)=>{
    // A'B = 240, offsets ±96 horizontally and ±72 vertically.
    const s=real ? .6 : 10,h=real?18:2,w=real?96:8,z=real?72:4,step=real?12:1;
    movable(id,title,q+' 左右拖桥。虚线是将左端出发点沿桥平移后的直达路线。',-step*3,-w,w,step,v=>{
      const M=[118+v*s,78-h*s/2],N=[M[0],78+h*s/2],A=[118-w*s,M[1]-z*s],T=[A[0],A[1]+h*s],B=[118+w*s,N[1]+z*s];
      const len=Math.hypot(v+w,z)+Math.hypot(w-v,z);
      return [b(23,M[1],189,h*s,sky,0,blue,1.5)+dashed(A,T,muted)+dashed(T,B,orange,2)+seg(T,N,ochre,1.9)+seg(A,M,teal,2.3)+seg(N,B,teal,2.3)+
        seg(M,N,ink,7)+mark(A)+mark(T,ochre)+mark(B)+handle(mix(M,N),s),
        '垂直桥 '+h+(real?' 米':' 格'),'桥外 '+number(len,1),'全程 '+number(len+h,1),v===0?'桥外最短':'桥长固定',
        '图中给出一组符合条件的示例。平行边界间的垂直距离固定，只需使桥外的两段相加尽量短。'+(v===0?'两段在平移之后共线。':'把桥往中间拖，试着拉直平移后的折线。')];
    },why,real?' 米':' 格','相对中部');
  };
  bridge('math.shortest-perpendicular-bridge-between-parallel-banks-by-translation','移动桥址，哪一段长度不变？','示例中两条河岸相距 2 格，桥始终垂直两岸。',false,'两岸平行，垂直桥段始终与两岸间距相等。固定的是桥长。');
  bridge('math.bnu-eight-lower-bridge','天桥外最短 240 米，还要走多远？','天桥长 18 米，找出桥外总长 240 米的桥址。',true,'桥外最短总长再加固定桥长，240＋18＝258 米。');
  movable('math.bnu-eight-lower-roof','中柱把屋架的横梁分成哪两段？','示例斜屋顶左右对称。改变跨度到 16 米，观察柱脚。',12,8,20,2,v=>{
    const A=[118-4*v,111],B=[118+4*v,111],C=[118,33],H=[118,111];
    return [polygon([A,B,C],mint,jade)+seg(C,H,blue,3)+squareMark(A,H,C)+tick(A,H)+tick(H,B)+
      note((A[0]+118)/2,132,v/2+' 米')+note((B[0]+118)/2,132,v/2+' 米'),
      '跨度 '+v+' 米','左 '+v/2+' 米','右 '+v/2+' 米','中柱竖直','等腰屋架的对称轴经过横梁中点，柱脚所在位置把整段跨度等分。'];
  },'16÷2＝8 米。柱脚距两端各 8 米。',' 米','跨度');
  const equalArcs=(id,title,q,a,lo,hi,start,why)=>movable(id,title,q+' 改变两圆共同的半径，观察交点个数。',start,lo,hi,1,v=>{
    const s=Math.min(96/(a+hi),55/hi),A=[118-a*s,78],B=[118+a*s,78],h=s*Math.sqrt(Math.max(0,v*v-a*a)),P=[118,78-h],Q=[118,78+h];
    return [disk(s*v,A,'#7ecde042')+d(...B,s*v,'#6dcfaf32',jade,1.7)+seg(A,B,ink,1.8)+
      (v>a?seg(P,Q,ochre,2.2)+mark(P,ochre,4)+mark(Q,ochre,4)+squareMark(A,centre,P):v===a?mark(centre,ochre,4):'')+
      named(A,'A',0,14)+named(B,'B',0,14),'AB＝'+2*a+' cm','两半径和 '+2*v,'交点 '+(v<a?0:v===a?1:2)+' 个',v<a?'分离':v===a?'相切':'相交',
      '半径和 '+2*v+' '+rel(v,a)+' '+2*a+'。只有两个不同的公共点才能直接用它们确定一条直线。'];
  },why,' cm','圆规开口');
  equalArcs('math.perpendicular-bisector-equal-radius-arcs-and-crossings','等半径作圆，几厘米能够相交两次？','AB 长 10 厘米，以 A、B 为圆心画圆。',5,3,7,5,'相同半径必须大于 5 厘米。给出的 3、4、5、6 厘米中只有 6 厘米满足。');
  equalArcs('math.choose-a-compass-span-for-two-bisector-intersections','画 14 厘米线段的垂直平分线','用整厘米为单位改变圆规开口，寻找最小可用值。',7,5,10,7,'等半径要大于 7 厘米，最小整数是 8 厘米。');
  const equalDistance=(id,title,q,a,z,start,why,mode='point')=>{
    const h=Math.sqrt(z*z-a*a),s=Math.min(65/a,77/h),A=[118-a*s,113],B=[118+a*s,113],M=[118,113];
    const max=Math.min(a,Math.floor(76/s));
    movable(id,title,q+' 横向移动金点，看哪一处到 A、B 一样远。',start,-max,max,1,v=>{
      const Q=[118+v*s,113-h*s],x=distance(A,Q)/s,y=distance(B,Q)/s;
      return [l(118,21,118,132,orange,1.7,'4 2')+polygon([A,Q,B],'#8ac1de31',ink,1.5)+seg(A,Q,blue)+seg(Q,B,teal)+
        tick(A,M)+tick(M,B)+squareMark(A,M,[118,35],7)+named(A,'A',-10,12)+named(B,'B',10,12)+handle(Q,s),
        '示例 AB＝'+2*a,mode+'A '+number(x),mode+'B '+number(y),!v?'点在中垂线上':v>0?'离 B 更近':'离 A 更近',
        !v?'金点在橙色垂直平分线上，两段长度相等。从金点到中点的连线把等腰三角形分成两个全等直角三角形。':
          '向一端偏移，左右两段就不再等长。橙线垂直 AB 且经过其中点。'];
    },why,'','水平偏移');
  };
  equalDistance('math.prove-perpendicular-bisector-point-equidistant-from-endpoints','已知 PA＝8，PB 等于几？','这里取 AB＝10 的例子。把 P 放回线段的垂直平分线上。',5,8,2,'垂直平分线上的点到两端等距，所以 PB＝PA＝8 厘米。','P');
  equalDistance('math.prove-equidistant-point-lies-on-segment-perpendicular-bisector','两段长度都是 7，可确定什么位置？','示例取 AB＝10。拖动 P，让两边长度同时为 7。',5,7,-2,'P 到两端等距，就在 AB 的垂直平分线上。若它也在 AB 上，则它就是中点。','P');
  equalDistance('math.convert-reflection-folding-to-an-equal-distance-right-triangle-equation','折痕上的 D 到两点有多远？','A 与 B 对折重合，橙线为折痕。比较 D 在折痕内外的情况。',4,6,1,'D 在折痕上，折叠时不动，且 A 落在 B，所以 DA＝DB。','D');
  equalDistance('math.bnu-eight-lower-converse-mid','若 PA＝PB，P 必须在哪条线上？','给出一条长 8 的示例线段，移动 P 至两个读数相同。',4,7,-1,'与不同点 A、B 等距的点都在 AB 的垂直平分线上。','P');
  movable('math.bnu-eight-lower-bisector','把 PA＝3x＋1 调到和 PB 等长','PB＝16。让金点 P 移到 AB 的垂直平分线上。示例 AB＝18。',4,2,8,1,v=>{
    const a=3*v+1,z=16,[A,B,P]=fit(sides(a,z,18),150,85).P,M=mix(A,B);
    return [polygon([A,B,P])+seg(A,P,blue)+seg(P,B,jade)+l(M[0],21,M[0],139,orange,1.8,'4 2')+mark(P,ochre,5)+named(A,'A',-10,10)+named(B,'B',10,10),
      'x＝'+v,'PA＝'+a,'PB＝16','PA '+rel(a,16)+' PB','PA＝3×'+v+'＋1＝'+a+'。只有两边等长时，P 才落回橙色中垂线。'];
  },'中垂线给出 3x＋1＝16，所以 x＝5。','','x');
  movable('math.bnu-eight-lower-build','从屋顶读出等腰三角形的腰长','底边 10 厘米，让高为 12 厘米。先观察高分出的两段底。',9,4,14,1,v=>{
    const A=[86,122],B=[150,122],M=[118,122],Q=[118,122-6.4*v],hyp=Math.hypot(v,5);
    return [polygon([A,B,Q])+polygon([A,M,Q],sky,blue)+squareMark(A,M,Q)+tick(A,M)+tick(M,B)+note(102,137,'5')+note(134,137,'5')+pointer(Q,6.4),
      '半底 5','高 '+v,'腰²＝'+(v*v+25),'腰 '+number(hyp),'顶点到底边中点的高把底边平分。半底和高是同一个直角三角形的两条直角边。'];
  },'腰长为 √(5²＋12²)＝√169＝13 厘米。',' 厘米','高');
  const locatePoint=(id,title,q,why,bank=false)=>movable(id,title,q+' 拖动金点沿斜线移动。示例中 AB＝10。',2,-6,6,1,v=>{
    const A=[68,118],B=[168,118],P=[118+v*10,59-v*3.5],a=distance(P,A)/10,z=distance(P,B)/10;
    return [seg([35,88.05],[201,29.95],bank?blue:muted,bank?5:4)+l(118,21,118,135,orange,2,'4 3')+
      wire([A,P,B],jade)+seg(A,B)+squareMark(A,[118,118],[118,35])+named(A,'A',-9,11)+named(B,'B',9,11)+handle(P,10),
      bank?'河岸上的点':'道路上的点','距 A '+number(a),'距 B '+number(z),v?'距离不同':'两距相等','所有到 A、B 等距的点都在橙色中垂线上。'+(v?'金点还不在交点。':'斜线与中垂线只交一次，该点就是唯一位置。')];
  },why,'','沿线横向移动');
  locatePoint('math.choose-feasible-intersection-for-multiple-equal-distance-constraints','在道路上设置等距补给点','道路 r 是斜线，目标是同时满足在路上、距两点相同。','作 AB 的垂直平分线，找它与道路 r 的交点。');
  locatePoint('math.bnu-eight-lower-bank','河岸上有几个点到两村等距？','两村 A、B 的中垂线与河岸只相交一次。','满足条件的点一定同时在河岸和 AB 的垂直平分线上，所以恰有一个。',true);


  const testMirror=(id,title,q,why)=>movable(id,title,q+' 橙线始终过中点。转到哪一角度时蓝点的像落在绿点上？',55,30,135,5,v=>{
    const A=orb(180,45),B=orb(0,45),U=orb(-v,59),V=orb(180-v,59),Q=reflect(A,U,V);
    return [seg(A,B)+tick(A,centre)+tick(centre,B)+seg(U,V,ochre,2.3)+ang(B,centre,U,teal,16)+dashed(A,Q)+
      mark(A,blue,5)+mark(B,jade,6)+d(...Q,8,'none',ochre,2)+mark(centre,ink,4),
      '经过中点','右侧夹角 '+v+'°',v===90?'垂直':'不垂直',v===90?'两点互映':'像点未对齐',
      '金圈标注蓝点的实际镜像。仅仅过中点保留了等分条件，折线还得垂直于两点连线。'];
  },why,'°','直线方向');
  testMirror('math.reflection-axis-perpendicularly-bisects-paired-point-segment','过中点但斜穿，可以判为对称轴吗？','把 P 与 P′ 画成水平线段两端，改变直线 l。','不能。斜穿时不垂直，l 不可能是 PP′ 的垂直平分线。');
  testMirror('math.recover-and-verify-a-common-reflection-axis-from-vertex-pairs','从对应点 A、A′ 找可能的对称轴','连接不重合的两点，试着经过它们的中点作直线。','先作 AA′ 的垂直平分线作为候选轴，再检查其余对应点是否也能翻折重合。');
  const centreLocus=(id,title,q,why,rotation)=>movable(id,title,q+' 上下拖动圆心。蓝线与绿线是圆心到两端的距离。',2,-3,3,1,v=>{
    const A=[84,78],B=[152,78],P=[118,78-6*v],R=distance(A,P),angle=measure(A,P,B);
    return [disk(R,P)+seg(A,B,ink,1.8)+l(118,20,118,136,ochre,1.7,'4 3')+seg(A,P,blue)+seg(B,P,teal)+
      (v?ang(A,P,B,violet,12):'')+named(A,rotation?'P':'A',-14,4)+named(B,rotation?'P′':'B',14,4)+pointer(P,6),
      '到两端等距','半径 '+number(R/6),rotation?'小角 '+number(angle,1)+'°':'圆心可移动',v?'离开线段中点':'圆心是中点',
      rotation?'不同候选中心会给出不同转角，单独这一对点只能确定中心所在的直线。':'任何到 A、B 等距的点都可以作为过两点的圆心。两点不能唯一确定一个圆。'];
  },why,' 格','离中点高度');
  centreLocus('math.locate-a-rotation-center-from-intersecting-perpendicular-bisectors','只给一对旋转对应点，中心唯一吗？','P 与 P′ 不同，旋转角未知。比较不同的候选中心。','中心一定在 PP′ 的垂直平分线上。仅当转角为半周时，中心才一定是中点。',true);
  centreLocus('math.find-the-locus-and-count-of-circle-centers-through-two-given-points','过 A、B 两点可以画多少个圆？','保持 A、B 固定。观察圆心变动时两点是否都在圆上。','圆心可以在线段 AB 的垂直平分线上的任何一点。',false);
  const twoEquidistant=(id,title,q,why,radius)=>movable(id,title,q+' 示例取 AB＝6，保持 P、Q 各自到两端等距。',radius?6:4,4,8,1,v=>{
    const A=[94,70],B=[142,70],P=[118,38],Q=[118,70+8*Math.sqrt(v*v-9)];
    return [l(37,70,200,70,ink,1.8)+wire([A,P,B],blue,2.1)+wire([A,Q,B],jade,2.1)+seg(P,Q,ochre,2.2)+squareMark(A,[118,70],P)+
      (radius?'':arc(34,146,blue,40,P,1.6))+named(A,'A',-14,4)+named(B,'B',14,4)+named(P,'P',0,-13)+named(Q,'Q',14,0),
      'PA＝PB＝5','QA＝QB＝'+v,'两点不同','PQ ⊥ AB','P、Q 分别满足到 A、B 等距，都在同一条垂直平分线上。两点不同，所以 PQ 就是这条直线。'];
  },why,'','QA 和 QB');
  twoEquidistant('math.construct-perpendicular-through-point-by-intercept-bisector','怎样用两个等距点作出垂线？','P 是蓝色圆弧的圆心，A、B 是圆弧与横线的交点。', '选择直线 PQ。因为 PA＝PB 且 QA＝QB，所以 PQ 必经过 P 并垂直于 AB。',false);
  twoEquidistant('math.identify-equidistant-line-through-two-checks','两组等距长度不同，仍能确定一条线吗？','PA＝PB＝5 厘米。调到 QA＝QB＝7 厘米。','P、Q 不同，分别到 A、B 等距。因此 PQ 垂直平分 AB。',true);
  const bisectorX=(id,title,q,why,common)=>movable(id,title,q+' 拖动第二条橙色垂线，试着使其横坐标为 5。',5.5,4.5,6,.5,v=>{
    const {g,map}=axes(-1,10,-3,3),A=map([0,0]),B=map([4,0]),C=map([2*v-4,0]);
    const guide=(x,col)=>seg(map([x,-3]),map([x,3]),col,2.3)+squareMark(map([x+1,0]),map([x,0]),map([x,1]),6,col);
    return [g+guide(2,blue)+guide(v,ochre)+(common?wire([map([v-1,-1]),map([v+1,-1])],ochre,3)+seg(map([0,1]),map([4,1]),blue,3):
      named(A,'A',-10,14)+named(B,'B',0,14)+named(C,'C',0,14))+handle(map([v,2]),distance(map([0,0]),map([1,0]))),
      '左线 x＝2','右线 x＝'+v,'相距 '+(v-2),common?'无公共中心':'没有交点',
      common?'两条对应点连段的垂直平分线各自竖直，横坐标不同，不存在同时位于两条线上的点。':'固定 A(0, 0)、B(4, 0)，第二条垂线位于 BC 的中点。C 的横坐标为 '+(2*v-4)+'，两线平行不重合。'];
  },why,'','右线横坐标');
  bisectorX('math.reject-inconsistent-rotation-correspondences-even-when-radii-match','两条候选中心线有交点吗？','两条垂直平分线分别是 x＝2、x＝5。','两线平行不重合，不可能存在共同旋转中心。',true);
  bisectorX('math.collinear-third','三点共线为什么定不出圆？','A、B、C 都在横轴上。把 C 移到 (6, 0)。','AB 和 BC 的垂直平分线分别为 x＝2 和 x＝5，平行且不重合。',false);
  const recover=(id,title,q,why,broken)=>inspect(id,title,q+' 逐次画出候选圆心所在直线。',['取两弦','第一条轴','第二条轴','核对原圆'],v=>{
    const P=[orb(157),orb(237),orb(350)],A=orb(157),B=orb(237),Z=orb(350);
    // Use a non-diametric cut for the fragment. Both chords are from
    // the original circumference. D is deliberately on the new edge.
    const u=orb(128),z=orb(387),D=mix(u,z),axis=(U,V,col)=>{
      const H=mix(U,V),e=unit(centre,H);
      return seg(addV(centre,times(e,-54)),addV(centre,times(e,54)),col,1.8,'4 2')+squareMark(U,H,centre,6,col);
    };
    return [(broken?p('M'+u+' A51 51 0 1 1 '+z+' Z',ice,ink,1.5)+named(D,'D',3,13):polygon(P,ice,muted))+
      (v===3?disk(51,centre,'none'):'')+wire(P,blue,2.3)+
      (v>=1?axis(A,B,teal):'')+(v>=2?axis(B,Z,ochre)+mark(centre,ink,4):'')+
      (v===3?P.map(U=>seg(U,centre,muted,1.5)).join(''):'')+labels(P,'ABC',12),
      '三点不共线',v>=1?'与 A、B 等距':'先连 AB、BC',v>=2?'与 B、C 等距':'还没定出圆心',v===3?'三条半径相等':v===2?'两轴交于圆心':'继续作图',
      'AB 和 BC 不在同一直线上，两条垂直平分线的交点到 A、B、C 等距。'+(broken?'新断口上的 D 不能当作原圆周点。':'')];
  },why,broken?0:1);
  recover('math.construct-the-circumcircle-from-intersections-of-two-bisectors','三角形的外接圆心怎样作？','A、B、C 互不共线。','作 AB 和 BC 的垂直平分线，取交点为圆心，以到任一顶点的距离为半径。',false);
  recover('math.rim-repair-sample-points','修复圆盘，哪些点可以用来画弦？','A、B、C 在原外缘，D 在新切口的中间。','选原圆周上的 A、B、C，作弦 AB、BC 的垂直平分线。两线交点为原圆心。',true);
  inspect('math.check-the-nondiameter-condition-when-reversing-the-perpendicular-chord-theorem','过弦的中点一定垂直这条弦吗？','比较 M 在圆心以外和 M 与圆心重合的情形。',['普通弦','弦为直径','斜过圆心'],v=>{
    const y=v?0:25,x=Math.sqrt(51*51-y*y),M=[118,78+y],a=v===2?-51:-90,A=[118-x,78+y],B=[118+x,78+y];
    return [disk()+seg(A,B,blue,2.7)+seg(orb(a),orb(a+180),teal,2.7)+mark(centre)+mark(M,ochre,4)+
      (v===2?ang(B,M,orb(a),ochre):squareMark(B,M,orb(a))),
      v?'M 与 O 重合':'M 不等于 O','过弦中点',v===2?'夹角 51°':'夹角 90°',v?'不能唯一确定':'唯一的 OM',
      v?'弦本身是直径时，其中点就是圆心。所有直径都经过它，可以选一条斜的直径作为反例。':'O 和 M 是两个不同的等距点，直线 OM 就是 AB 的垂直平分线。'];
  },'题中 AB 不过 O，符合 O≠M 的条件，能推出这条直径垂直 AB。');
  movable('math.recover-a-circle-radius-from-a-chord-and-the-minor-arch-rise','跨度 12、拱高 2，哪两段是直角边？','改变拱高，追踪圆心到弦中点的距离。图按当前半径缩放。',3,1,5,.5,v=>{
    const radius=(36+v*v)/(2*v),s=98/radius,O=[118,128],H=[118,30],M=[118,30+v*s],A=[118-6*s,M[1]],B=[118+6*s,M[1]],phi=degreesTo(O,B)+90;
    return [arc(-90-phi,-90+phi,blue,98,O,3)+polygon([A,O,B],'#86c4de30',blue,1.6)+seg(O,M,teal)+seg(M,H,ochre,3)+squareMark(B,M,O,6)+mark(O)+mark(M),
      '半弦 6','拱高 '+v,'弦心距 '+number(radius-v),'半径 '+number(radius),'整条弦平分为两个长 6 的横段。半径去掉拱高后，剩下的是圆心到弦中点的垂直距离。'];
  },'用 6²＋(r−2)²＝r²，得 r＝10。拱高 2 与弦心距 8 是不同的两段。','','拱高');
  movable('math.find-the-symmetry-axis-and-angle-bisectors-of-a-two-tangent-figure','两条切线的切点连成弦','沿水平线拖动圆外点 P，观察 OP 与弦 AB 的关系。',8,6,11,1,v=>{
    const O=[76,78],P=[76+11*v,78],M=[76+11*16/v,78],h=Math.sqrt(44**2-(M[0]-76)**2),A=[M[0],78-h],B=[M[0],78+h];
    return [disk(44,O)+seg(O,P,ochre)+seg(A,B,blue)+wire([O,A,P,B,O],teal,1.8)+squareMark(O,A,P,6)+squareMark(O,B,P,6)+squareMark(B,M,P,5)+
      named(A,'A',5,-13)+named(B,'B',5,13)+named(O,'O',-12,0)+handle(P,11),
      'OA＝OB＝4','OP＝'+v,'PA＝PB','OP ⊥ AB','O 是圆心，两半径相等。P 是两条切线共同的外点，两条切线段也相等。两个不同点都与 A、B 等距。'];
  },'直线 OP 是切点连线 AB 的垂直平分线。','','OP');
  movable('math.use-the-line-of-centers-as-the-perpendicular-bisector-of-a-common-chord','两圆相交，哪条线平分公共弦？','固定半径为 5 和 4，改变圆心距离。两点 A、B 是公共交点。',6,3.5,8,.5,v=>{
    const O=[74,78],P=[74+v*10,78],x=(25+v*v-16)/(2*v),h=Math.sqrt(25-x*x)*10,M=[74+10*x,78],A=[M[0],78-h],B=[M[0],78+h];
    return [disk(50,O,'#73a7bf23')+d(...P,40,'#7acba92f',teal,2)+wire([O,A,P,B,O],muted,1.6)+seg(A,B,ink,2)+seg(O,P,ochre,2)+
      squareMark(B,M,O,6)+mark(A)+mark(B)+named(O,'O',-10,10)+handle(P,10),
      '连心距 '+v,'OA＝OB＝5','PA＝PB＝4','连心线垂直弦','A、B 同时在两圆上，O、P 分别到 A、B 等距。即使两个半径不同，连心线也不改变这种性质。'];
  },'直线 OP 垂直平分两圆的公共弦 AB。','','OP');
  movable('math.compare-best-viewing-angles-on-the-two-sides-of-an-oblique-route','斜线两侧同距，看到的球门角一样大吗？','示例 Q 在球门线延长线上，QA＝4、QB＝9，两切点到 Q 均为 6 米。改变路线与水平线的夹角。',50,30,90,5,v=>{
    const O=[95,78],P=polar(O,54,-v),Q=polar(O,54,180-v),A=[131,78],B=[176,78],x=measure(A,P,B),y=measure(A,Q,B);
    return [seg(O,B,ink,2)+seg(P,Q,violet,1.9)+wire([A,P,B],blue,1.6)+wire([A,Q,B],jade,1.6)+ang(A,P,B,blue,16)+ang(A,Q,B,jade,16)+
      named(O,'Q',-13,0)+mark(A,ink,4)+mark(B,ink,4)+mark(P,blue,4)+mark(Q,jade,4),
      '两侧各 6 米','上方 '+number(x,1)+'°','下方 '+number(y,1)+'°',same(x,y)?'视角相等':'视角不同',
      '两候选点到 Q 的距离均为 √(4×9)＝6 米。'+(v===90?'路线垂直球门线，两点互为镜像，所见角相等。':'斜线两侧的点到球门的水平位置不同，视角也不同。')];
  },'仅凭都距 Q 为 6 米不能断定视角相等，还须比较相对于两端的位置。','°','路线倾角');
  movable('math.fold-triangle-vertex-bound','正方形顶点折到中垂线，落点在哪里？','正方形边长 10，D 在 A 正上方。让 D 的像 P 沿圆弧移到蓝色中垂线。',15,0,75,5,v=>{
    const A=[73,122],B=[163,122],D=[73,32],P=polar(A,90,v-90),Z=polar(A,90/cos(v/2),v/2-90);
    return [polygon(boxPoints(73,32,90,90),ice,ink,1.6)+l(118,23,118,135,blue,1.8,'5 3')+arc(-90,-15,muted,90,A,1.5)+
      polygon([A,B,P],'#9ad4c043',teal,2)+dashed(A,Z,ochre)+named(A,'A',-12,10)+named(B,'B',12,10)+named(D,'D',-12,-2)+bead(...P,5),
      'AP＝AD＝10','PB '+number(distance(P,B)/9),'P 高 '+number((122-P[1])/9),v===30?'P 在中垂线':'P 仍偏离',
      '橙色虚线是过 A 的折痕，P 始终在纸内或边上。P 恰在 AB 的中垂线上时，PA＝PB。'];
  },'折叠使 AP＝AD＝10，中垂线使 PB＝PA＝10。高为 √75，小于 10，P 在纸内。','°','AD 向右转');
  movable('math.compare-distances-on-a-constructed-perpendicular-bisector','哪条等长线段恰好是垂距？','固定 PM 垂直于横轴。转动 PA，保持 PA＝PM＝5，观察 AM 的垂直平分线。',50,20,85,5,v=>{
    const P=[90,43],M=[90,123],A=polar(P,80,90-v),H=mix(A,M),L=mix(P,H,1.16);
    return [l(38,123,204,123,ink,2)+polygon([A,P,M],mint,jade)+seg(P,L,ochre,2)+squareMark(A,H,P,5)+squareMark(P,M,[130,123])+
      named(A,'A',14,-5)+named(P,'P',-12,-4)+named(M,'M',-12,10),
      'P 在中垂线上','PA＝PM＝5','PM 垂直横轴','垂距 5','等距由 AM 的中垂线保证。PM 可以读作到横轴的距离，是因为 M 在轴上而且 PM 垂直横轴。'];
  },'PA＝PM＝5，M 正是垂足，P 到横轴的距离为 5。','°','∠APM');


  const seatMap=(id,title,q,col,row,why,reverse=false)=>{
    add(id,title,q+' 先选列，再选行。金点左右移，蓝点上下移。',[R('从左起的列号',1,6,2,''),R('从前起的行号',1,6,3,'')],(x,y)=>{
      const X=54+16*x,Y=14+16*y;
      const {g}=tileGrid(6,6,(a,u,j,i,k,s)=>b(a+1,u+1,s-2,s-2,i+1===x?sky:k+1===y?mint:ice,3,muted,1.2),16,62,22);
      return pairResult('第 '+x+' 列','第 '+y+' 行',reverse?'从后第 '+(7-y)+' 行':'从前往后数','座签 '+xy([x,y]),
        g+r(6,i=>txt(70+16*i,134,i+1,13,ink,12)+txt(49,34+16*i,i+1,13,ink,12))+
        d(54+16*col,14+16*row,9,'none',orange,2)+l(179,30,179,110,smoke,2)+dashed([X,Y],[179,Y],blue)+
        handle([X,Y],16)+handle([179,Y],16,1,true),
        (reverse?'座位共有六行，从后数与从前数的两个序号合起来是 7。':'图上方为前方，列从左向右数，行从前向后数。')+
        (x===col&&y===row?'金点与目标座位重合。':'橙圈是目标座位。'),why,pair(93,175,'第一项写列号 '+x,blue)+pair(267,175,'第二项写行号 '+y));
    });
  };
  seatMap('math.bnu-five-upper-seats-pair','给小宁制作座签','小宁在第 5 列第 2 行，把金点移到她的座位。',5,2,'按先列后行的约定，小宁的座签是 (5, 2)。');
  seatMap('math.ordered-pair-grid-column-row-natural-position','数对 (4, 2) 指向哪个座位？','按照数对约定，先定位 4 所在的列，再找 2 所在的行。',4,2,'第一项 4 表示第 4 列，第二项 2 表示第 2 行。');
  seatMap('math.pep6a-seat-swap','把橙色座位写成数对','目标是第 4 列第 2 行。看两条色带的交点。',4,2,'先列后行，数对是 (4, 2)。');
  seatMap('math.seat-count-back','座位从后数第 2 行，怎么记行号？','6 行座位中，小佳在左起第 3 列、后起第 2 行。',3,5,'从前数是 6−2＋1＝5，所以座签写作 (3, 5)。',true);
  inspect('math.locate-a-map-point-by-cross-checking-two-location-clues','两条位置线索，怎样合为一个点？','图中列从左往右，行从上往下。甲限定第 3 列，乙限定第 2 行。',['甲线索','乙线索','同时满足'],v=>{
    const {g}=tileGrid(5,4,(x,y,z,i,k,s)=>sq(x,y,s,(v===1||i===2)&&(v===0||k===1)?v===0?sky:v===1?mint:warm:ice,smoke),22,63,33);
    return [g+r(5,i=>note(74+i*22,138,i+1))+r(4,i=>note(47,48+i*22,i+1)),v===0?'第三列':v===1?'第二行':'第 3 列第 2 行',
      v===0?'4 个候选':v===1?'5 个候选':'仅 1 个候选',v===1?'行号为 2':'列号为 3',v===2?'行号为 2':'再加另一条件','选中单条线索时，整列或整行都可行。合并后，同一个格子要同时满足两条线索。'];
  },'应找第 3 列与第 2 行相交的格子。');
  movable('math.fix-one-coordinate-and-intersect-two-grid-position-conditions','(3, a) 中变化的是哪一项？','保持座位的第一项为 3，依次试 a＝1 和 a＝4。',2,1,5,1,v=>{
    const g=tileGrid(5,5,(x,y,j,i,k,s)=>sq(x,y,s,i===2?mint:ice,smoke),20,68,25).g;
    return [g+r(5,i=>note(78+20*i,141,i+1)+note(53,39+20*i,i+1))+handle([118,15+20*v],20,0,true),
      '第 3 列','第 '+v+' 行',xy([3,v]),'列号未变','第一项固定为 3，第二项 a 记录行号。向下移动只会改变 a，同列座位都符合这种写法。'];
  },'座位 (3, 1) 和 (3, 4) 的第一项都是 3，均能写成 (3, a)。','','行号 a');
  const theatre=(id,title,q,selected,why)=>movable(id,title,q+' 每个小方点代表一座，图上的行从上往下编号。',selected?7:5,1,selected?18:12,1,v=>{
    const a=selected?8:v;
    const g=grid(38,24,9,18,12,(x,y,i)=>b(x,y,7.4,7.3,Math.floor(i/18)+1===a?teal:'#c1d7da',2));
    return [g+note(24,9*a+21,a)+(selected?handle([32.5+9*v,90.5],9):handle([213,18.5+9*v],9,0,true)),
      '共 12 排','每排 18 座','第 '+a+' 排',selected?'第 '+v+' 座':'可选 18 座',selected?'影厅用 (排, 座) 记位置。票面 '+xy([a,v])+' 中的第二个数表示同排的具体座位。':'只知道排号可以锁定一排，同排的 18 个座位仍然都符合。'];
  },why,'',selected?'座位号':'排号');
  theatre('math.bnu-eight-upper-clue','只知道第 7 排可以确定座位吗？','看台共有 12 排，每排 18 座。调节排号到 7。',false,'还可能是第 7 排的任一座，共 18 个可能位置。');
  theatre('math.bnu-eight-upper-order','影厅票面 (8, 13) 的后一个数','固定第 8 排，横向移动到票面的座位号。',true,'票面按 (排, 座) 记录，所以是第 8 排第 13 座。');
  movable('math.bnu-two-upper-grid-mouth','让两格宽的方块正对出口','棋盘有四列，下方中间两列是出口。左右拖动方块。',1,1,3,1,v=>{
    const x=58+(v-1)*30;
    return [tileGrid(4,3,null,30,58,29).g+b(x,67,60,27,mint,3,jade,2)+handle([x+30,80],30)+r(4,i=>note(73+30*i,48,i+1))+
      l(58,120,88,120,ink,4)+l(148,120,178,120,ink,4)+arrow([118,105],[118,136]),
      '占第 '+v+' 列','和第 '+(v+1)+' 列','出口宽 2 格',v===2?'正对出口':'边缘被挡','从左往右数，出口正上方是中间两列。方块的两格都要落在出口的范围内。'];
  },'从左数应占第 2、3 列。','','左端列号');
  inspect('math.bnu-two-upper-rail-match','车头朝上，怎样向下走？','玩具车不能转向，前面有挡块，后面空着。',['起点','前进','后退'],v=>{
    const y=v===2?111:75;
    return [b(85,22,66,116,ice,7,muted,1.5)+b(91,24,54,25,salmon,4,ochre,1.7)+
      b(101,y-19,34,38,sky,5,blue,1.7)+arrow([118,y+12],[118,y-12],blue)+(v===0?'':arrow([168,75],[168,v===1?41:111],v===1?ochre:teal)),
      '车头向上','只能直行',v===0?'还没移动':v===1?'前方有障碍':'向后退一格',v===2?'来到底部':'保持原位','车头方向决定前进的方向。朝上时，向下走就是朝车尾所在一侧后退。'];
  },'保持车头朝上，直着后退。');
  inspect('math.bnu-two-upper-slide-lane','棋子只能朝空格移','中间棋子的上、下、左三面都有棋子。查看可走方向。',['上','下','左','右'],v=>{
    const O=[118,78],Q=polar(O,35,[-90,90,180,0][v]);
    return [tileGrid(3,3,null,35).g+r(3,i=>d(...polar(O,35,[-90,90,180][i]),12,blue,ink,1))+vector(O,Q,v===3?jade:orange)+bead(...(v===3?Q:O),11),
      '移动一格','尝试向'+['上','下','左','右'][v],v===3?'目标为空':'目标被占',v===3?'可以移动':'原地等待','相邻位置中只有右边一格为空。移动时不能越过或占用已有棋子的位置。'];
  },'可以向右移一格。');
  inspect('math.recognize-edge-connected-four-square-puzzles-under-turns','碰到一个角，算连成一片吗？','前三格排在一行。把第四个小方块放在不同地方。',['只碰角','接最右边','接下面'],v=>{
    const Q=[[154,78],[154,46],[122,78]][v];
    return [r(3,i=>sq(58+i*32,46,32,sky,blue,1.7))+sq(...Q,32,mint,jade,1.6)+
      (v===0?bead(154,78,5):v===1?l(154,46,154,78,ochre,4):l(122,78,154,78,ochre,4)),
      '共 4 格','第四格与前三格',v?'共用一条边':'只共用一个点',v?'确实相连':'没有连通','四连方要求可以沿共用边从一格走到其他各格。只在角上相碰不符合这个条件。'];
  },'题中的第四格只用一个角接触末格，不能构成四连方。');
  movable('math.pep3a-align-product','把乘数 3 放到正确数位','在 236 × 3 的竖式里，移动下面的 3。',1,1,3,1,v=>{
    const x=46+v*36;
    return [r(3,i=>b(64+i*36,24,36,93,i===v-1?mint:ice,0,smoke,1)+note(82+i*36,45,'百十个'[i])+note(82+i*36,72,'236'[i]))+
      note(45,101,'×')+l(38,119,175,119,ink,2)+d(x,97,13,warm,ochre,1.6)+drag(0,note(x,102,'3')+d(x,97,17,'transparent'),36),
      '第二个乘数','对齐'+['百位','十位','个位'][v-1],'上方数字 '+'236'[v-1],v===3?'个位对齐':'继续右移','一位数 3 的个位应写在 236 个位的正下方，再从个位开始乘。'];
  },'236 的个位数字是 6，所以 3 对齐 6。','','从左数第几列');
  const locationSquare=(id,title,q,treasure,why)=>inspect(id,title,q,['左上','右上','左下','右下'],v=>{
    const P=[[88,52],[148,52],[88,104],[148,104]];
    return [r(4,i=>b(P[i][0]-30,P[i][1]-26,60,52,v===i?warm:ice,0,muted,1.5))+
      (treasure?arrow([96,60],[138,96],jade)+arrow([148,65],[148,92],blue)+P.map((U,j)=>note(U[0],U[1]+4,'甲乙丙丁'[j])).join(''):
      at(...P[v],b(-14,-16,28,32,mint,3,jade,1.5)+l(-9,-15,-9,15,jade,2)+l(-3,-6,8,-6,teal,2))),
      treasure?'上北下南':'四个角',v>1?'下排':'上排',v%2?'靠右':'靠左',treasure?'当前 '+'甲乙丙丁'[v]:'书在'+['左上','右上','左下','右下'][v],
      treasure?'甲的东南方沿绿箭头走，乙的正南方沿蓝箭头走，两条箭头指向同一格。':'先分上下两排，再在同一排中分左右。上排靠左的一格就是左上角。'];
  },why,1);
  locationSquare('math.pep1a-desk-corner','把书放到上排左边','桌面有四格。改变书的位置，读出所在的角。',false,'上排靠左是左上角。');
  locationSquare('math.treasure-two-origin-clues','两条藏宝线索指向同一格吗？','从甲向东南、从乙向正南走，找两条线索共同指向的格子。',true,'甲的右下方和乙的正下方都是丁。');
  const faceSide=(id,title,q,left,kind,why)=>inspect(id,title,q+' 留意纸偶正前方的小箭头。',['面朝上','面朝右','面朝下','面朝左'],v=>{
    const Q=polar(centre,42,(left?180:0)+90*v),other=polar(centre,42,(left?0:180)+90*v);
    const object=kind==='friend'?d(...Q,13,mint,jade,1.8)+d(Q[0],Q[1],7,warm):kind==='bag'?b(Q[0]-11,Q[1]-13,22,26,warm,4,ochre,1.6)+b(Q[0]-7,Q[1],14,8,salmon,2,ochre):bead(...Q,7);
    return [seg(other,centre,muted,5)+mark(other,muted,5)+seg(centre,Q,jade,5)+d(...centre,17,warm,ink,2)+
      arrow(polar(centre,11,-90+v*90),polar(centre,43,-90+v*90))+object,
      '小人面朝'+'上右下左'[v],left?'他的左手边':'他的右手边','图中朝'+(left?'左上右下':'右下左上')[v],kind==='bag'?'书包跟着转':kind==='friend'?'小青在左边':'金点是右手',
      '先站在小人的位置，朝向箭头所指的正前方。转身后手在图中的方向会变，但自身的左右不变。'];
  },why);
  faceSide('math.orientation-relative-to-facing-person','谁的左边？','以小李为中心，把书包一直放在他自己的左侧。',true,'bag','要以坐在座位上的小李及其面向为准。');
  faceSide('math.pep1a-intro-position','大家面向黑板，谁挨着小羽左手？','小羽在中间，绿点是小青。让两人一起面向上方的黑板。',true,'friend','小青在小羽的左手边。');
  faceSide('math.pep1a-hand-check','转身时右手会换成另一只吗？','小乐右手带有金色标记。试着转向不同方向。',false,'hand','听到举起右手，小乐应举自己的右手。');


  const routeLab=(id,title,q,start,end1,end2,why,back=false)=>{
    const points=[start,end1,end2,end1,start],cols=points.map(p=>p[0]),rows=points.map(p=>p[1]),
      {g,map}=axes(Math.min(...cols)-1,Math.max(...cols)+1,Math.min(...rows)-1,Math.max(...rows)+1,false,1,[23,23,189,111]);
    movable(id,title,q+' 图上方为北。沿路径逐段移动金点。',1,0,back?4:2,1,v=>{
      const Q=map(points[v]),dv=v?sub(points[v],points[v-1]):[0,0],direction=v?(dv[0]>0?'东':dv[0]<0?'西':dv[1]>0?'北':'南'):'起点';
      const art=g+wire(points.slice(0,3).map(map),smoke,4)+r(v,i=>vector(map(points[i]),map(points[i+1]),i>=2?orange:i?blue:teal))+
        mark(map(start),ink,4)+bead(...Q,6)+arrow([215,63],[215,34],blue)+note(215,26,'北');
      return [art,v>2?'返程第 '+(v-2)+' 段':v?'去程第 '+v+' 段':'出发','方向 '+direction,back?'本段 '+distance(dv)+' 格':'当前 '+xy(points[v]),
        back?v>2?'沿原路退回':'先走两段':'位移 '+offset(...dv),back?'原路返回时，最后一段最先退回。绿色、蓝色是去程，橙色是已经返回的路。':'当前位置为 '+xy(points[v])+'。横向移动只改第一项，纵向移动只改第二项。'];
    },why,' 段','走过');
  };
  routeLab('math.primary-route-follow-reverse-directions','从书角往回走，第一段朝哪里？','教室到走廊口向东，走廊口到书角向北。图中距离为示意。',[0,0],[4,0],[4,3],'最后一段向北，原路返回的第一段应向南。',true);
  routeLab('math.pep4a-route-replay','原路退回最后一步','从校门向北 3 格再向东 2 格。看返程先走哪一段。',[0,0],[0,3],[2,3],'最后向东 2 格，所以第一步向西退 2 格。',true);
  routeLab('math.reverse-two-shifts','上移后的纸片怎样原路返回？','跟踪纸片金色顶点。先右移 4 格，再上移 2 格。',[0,0],[4,0],[4,2],'返程先撤销上移 2 格这一步，向下移 2 格。',true);
  routeLab('math.bnu-five-upper-grid-route','棋子左移再上移，数对怎样变？','从 (6, 2) 左移 3 格，再上移 4 格。',[6,2],[3,2],[3,6],'第一步到 (3, 2)，第二步到 (3, 6)。');
  moveCard('math.translation-coordinate-check','A 点随图形右移三格','A 原来在 (2, 5)。平移整个三角形，跟踪 A。',[[2,5],[2,2],[5,2]],[3,0],
    '横坐标加 3，纵坐标不变，所以 A′ 为 (5, 5)。',{formula:P=>'A′ '+xy(P)});
  const landmarks=(id,title,q,names,pts,orient,why)=>{
    const f=['起点','第一处','第二处','第三处'].slice(0,names.length);
    inspect(id,title,q+' 地图上方为北，顺序查看各个地标。',f,v=>{
      const g=wire(pts,smoke,5)+r(v,i=>arrow(pts[i],pts[i+1],i%2?blue:teal))+pts.map((P,j)=>{
        const dx=P[0]>145?-31:31;
        return d(...P,6,v===j?gold:paper,v===j?ochre:muted,1.5)+txt(P[0]+dx,P[1]+3,names[j],60,v===j?jade:ink,12);
      }).join('');
      return [g,'现在在'+names[v],v?'从'+names[v-1]+'来':'准备出发',v<names.length-1?'接着去'+names[v+1]:'到达目标',v<names.length-1?orient[v]:'结束',
        v<names.length-1?'下一段以'+names[v]+'为起点，'+orient[v]+'到'+names[v+1]+'。':'已按顺序经过'+names.join('、')+'。'];
    },why);
  };
  landmarks('math.write-a-route-that-resolves-multiple-landmarks-along-the-same-direction','沿北方向哪一棵树走？','从门厅出发，目标是大树。',['门厅','小树','饮水处','大树'],[[83,128],[83,94],[83,60],[83,26]],['向北','继续向北','再向北'],
    '从门厅向北，经过小树和饮水处，继续向北到大树。把地标顺序说清楚能避免停在第一棵树。');
  landmarks('math.treasure-ambiguous-near-far','沿同一条东北小路找宝箱','宝箱在石桥。别把松树当作终点。',['营地','松树','石桥'],[[64,129],[115,78],[166,27]],['向东北','继续向东北'],
    '从营地沿东北小路走，经过松树继续前进，到石桥找宝箱。');
  landmarks('math.pep6a-move-origin','楼在门北，亭在楼东，从哪里画第二段？','先从门画到楼，再从楼画到亭。',['门','楼','亭'],[[60,122],[60,44],[184,44]],['向北','转向东'],'第二段应以楼为起点，向正东画。');
  inspect('math.bearing-route-change-reference-and-return','路线第二段用哪个位置作参照？','入口向北 200 米到水池，转向东偏南 20° 走 100 米。',['入口','到水池','到站台'],v=>{
    const A=[72,127],B=[72,31],Q=polar(B,48,20);
    return [dashed(B,[199,31],blue)+wire([A,B,Q],smoke,4)+(v?arrow(A,B):'')+(v===2?arrow(B,Q,blue)+arc(0,20,ochre,31,B):'')+
      named(A,'入口',-23,0)+named(B,'水池',-23,0)+named(Q,'站台',24,12)+bead(...[A,B,Q][v],5),
      '两段路线',v?'已走到水池':'还在入口',v===2?'再走 100 米':'首段 200 米','第二段从水池起','路线每一段的终点都是下一段的起点。东偏南 20° 应从水池处的正东方向往南量。'];
  },'第二段以水池为参照点。');
  inspect('math.campus-map-control-points-check-consistency','两组地图怎样对接才可靠？','两张图都画一段等长的东西向道路。虚线是统一约定后的完整路线。',['原点不同','北向不同','比例不同','统一约定'],v=>{
    const A=[118,78],O=v===0?[135,113]:A,Z=v===1?[118,25]:[O[0]+(v===2?43:76),O[1]];
    return [tileGrid(10,6,null,18).g+dashed([42,78],[194,78],muted,4)+arrow([42,78],A,blue)+arrow(O,Z,jade)+mark(A,blue,5)+mark(O,jade,4),
      '学校为接点',v===0?'参照点错开':'参照点一致',v===1?'北向不同':'北向一致',v===2?'格长不同':'格长一致','同一地点要在接缝处相合，同一方向要画向同一边，同一段实际距离应在图上有相同长度。'];
  },'先统一参照点、北向和比例尺，再让两组按约定绘制。');
  movable('math.pep6a-locate-data','只知道正北，能确定出口吗？','亭子固定。沿北线拖动出口，比较不同距离。',3,1,5,1,v=>{
    const Q=[118,127-20*v];
    return [l(118,21,118,127,muted,2,'4 2')+r(5,i=>d(118,107-20*i,4,sky,blue,1.5))+named([118,127],'亭子',-25,0)+
      arrow([174,73],[174,34])+note(174,25,'北')+pointer(Q,20),
      '同一亭子','正北方向','相距 '+v+' 格','出口可移动','橙色标记的每一个位置都符合正北方向。还需要出口到亭子的距离，才能从射线上选出一点。'];
  },'方向和起点已知，还需距离。',' 格','出口距离');
  movable('math.bnu-eight-upper-polar','从同一校门量距离，小亭与花坛相隔多远？','小亭固定在正北 40 米，花坛可调到正北 65 米。',55,45,75,5,v=>{
    const Y=128-v*1.3;
    return [l(94,128,94,23,smoke,3)+dashed([94,76],[142,76])+seg([94,76],[94,Y],teal,3)+
      named([94,128],'校门',-27,0)+named([94,76],'小亭',-27,0)+txt(146,Y+4,'花坛',45)+pointer([94,Y],1.3),
      '小亭 40 米','花坛 '+v+' 米','同在正北','相隔 '+(v-40)+' 米','两段路用同一校门为起点且同向，花坛比小亭多出的距离就是两地间距。'];
  },'两地相隔 65−40＝25 米。',' 米','花坛距校门');
  movable('math.bnu-four-upper-raised-view','改变观察高度，遮住的地面有多长？','上、下拖动观察点，紧贴墙顶的视线落到哪里？示例墙高 1 米，距墙 3 米。',1.6,1.6,2.5,.1,v=>{
    const foot=3/(v-1),E=[39,122-v*20],H=[99,102],Q=[99+foot*20,122];
    return [l(24,122,216,122,ink,2)+b(97,102,2,20,muted,0,ink,1.2)+b(99,115,20*foot,7,warm,0)+
      dashed([39,90],[199,122])+dashed([39,72],[139,122])+l(39,90,39,72,blue,2)+seg(E,Q,jade,2.2)+mark(H,ink,3)+mark(Q,ochre,4)+
      pointer(E,20),
      '视点 '+fmt(v,1)+' 米','墙后 '+number(foot)+' 米','原遮挡 5 米','减少 '+number(5-foot)+' 米','视线经过固定的墙顶，升高观察点会使射线更早碰到地面。橙色表示此时看不到的地面。'];
  },'低处遮挡 5 米，高处遮挡 2 米，减少 5−2＝3 米。',' 米','观察高度');
  movable('math.pep6a-five-line','把缺的一枚补成横向五子','已下四子都在第 4 行。沿同一行移动金色棋子，填上断点。',1,1,7,1,v=>{
    const X=30+22*v,occupied=[2,3,5,6].includes(v);
    return [r(7,i=>l(52+22*i,35,52+22*i,123,muted,1.2)+note(52+22*i,139,i+1))+r(5,i=>l(52,35+i*22,184,35+i*22,muted,1.2))+
      note(34,83,'4')+[2,3,5,6].map(i=>d(30+22*i,79,9,ink)).join('')+handle([X,79],22),
      '同在第 4 行','尝试 '+xy([v,4]),occupied?'原位已有棋子':v===4?'形成连续五子':'中间仍有空格','从第 2 到第 6 列','行号始终为 4，检查连续列号 2、3、4、5、6 中缺失哪一个。'];
  },'空格在第 4 列第 4 行，坐标为 (4, 4)。','','列号');
  inspect('math.bnu-six-upper-replay-board','三手棋，哪两手在同一行？','按先列后行记位置。选择两手，比较数对。',['一和二','一和三','二和三'],v=>{
    const P=[[6,9],[6,8],[7,8]],ij=[[0,1],[0,2],[1,2]][v],[A,B]=ij.map(k=>P[k]),{map,g}=axes(4,9,6,10,false);
    return [g+seg(map(A),map(B),orange,4)+P.map((U,i)=>d(...map(U),12,i===1?paper:ink,ink,1.7)+txt(...addV(map(U),[0,4]),i+1,17,i===1?ink:paper,12)).join(''),
      '取第 '+(ij[0]+1)+'、'+(ij[1]+1)+' 手',xy(A),xy(B),A[1]===B[1]?'同行':A[0]===B[0]?'同列':'不同行也不同列','只比较数对的第二项。第二项相同才表示位于同一行，第一项相同表示同一列。'];
  },'第二手 (6, 8)、第三手 (7, 8) 都在第 8 行。');
  movable('math.grid-reverse-steps','只准右、上，换顺序能少走几步吗？','从 (2, 1) 到 (6, 4)。调节先向右走的步数，再往上走，最后补齐横向距离。',2,0,4,1,v=>{
    const {g,map}=axes(1,7,0,5,false),U=[2+v,1],V=[2+v,4];
    return [g+wire([[2,1],U,V,[6,4]].map(map),teal,3)+r(5,i=>mark(map([2+i,i<=v?1:4]),blue,3.5))+
      r(3,i=>mark(map([2+v,i+2]),teal,3.5))+mark(map([6,4]),ochre,5)+handle(map(U),distance(map([0,0]),map([1,0]))),
      '先右 '+v+' 步','再上 3 步','最后右 '+(4-v)+' 步','共 7 步','横向需要 6−2＝4 步，纵向需要 4−1＝3 步。只要不往回走，两种步数都固定。'];
  },'右 4 步、上 3 步，共 7 步。',' 步','先向右');


  const repeatStrip=(id,title,q,kind,first,step,max,why)=>movable(id,title,q+' 逐个增加图案，观察同一标记经过几个间隔。',2,1,max,1,v=>{
    const end=first+step*(max-1),goal=first+step*(v-1),s=Math.min(15,164/(end+1)),left=33,x=n=>left+s*n;
    const icon=(n,i)=>{
      const a=x(n),c=i===v-1?teal:blue;
      if(kind==='fish')return smallFish([a,74],.86,i===v-1?mint:sky);
      if(kind==='arrow')return arrowIcon([a-13.6,75],c,0,.85)+mark([a,75],ochre,3.5);
      if(kind==='corner')return b(a,58,s*3,s*3,ice,0,c,1.9)+star([a+1.5*s,58+1.5*s],s,ochre)+mark([a,58],c,3);
      return b(a-2*s,55,s*7,38,i?mint:sky,1,c,1.6)+star([a,74],11,c);
    };
    return [r(end+1,j=>l(x(j+1),37,x(j+1),114,smoke,.9))+r(v,i=>{
      const n=first+i*step;return icon(n,i)+dashed([x(n),86],[x(n),111],muted)+txt(x(n),129,n,27,ink,13);
    })+r(v-1,i=>arrow([x(first+i*step),38],[x(first+(i+1)*step),38],teal)),
      '共有 '+v+' 枚',v-1+' 个间隔','共移 '+(v-1)*step+' 格','标记在 '+goal,
      '起始标记在 '+first+'，每个间隔向右 '+step+' 格。标记位置为 '+first+'＋'+(v-1)+'×'+step+'＝'+goal+'。'];
  },why,' 枚','图案数');
  repeatStrip('math.repeated-border-missing-shift','向右的第 4 枚箭头怎样摆？','前三个箭头尖在 2、5、8，每次右移 3 格。','arrow',2,3,5,'第 4 枚箭头仍朝右，尖端在 8＋3＝11。');
  repeatStrip('math.bnu-five-upper-tile-audit','第 4 条鱼的眼睛到哪一列？','第一条鱼眼睛在第 3 列，每次右移 6 格。','fish',3,6,4,'第一条到第四条只跨 3 个间隔，3＋3×6＝21，在第 21 列。');
  repeatStrip('math.bnu-eight-lower-pattern','第 1 枚到第 5 枚一共移了多远？','左上角为对应点，相邻两点相隔 6 格。示例起点记为 0。','corner',0,6,5,'5 枚图案之间有 4 个间隔，共右移 4×6＝24 格。');
  movable('math.design-a-repeating-strip-by-translating-a-complete-transformed-unit','相邻单元同一个标记相隔多远？','固定第一个标记在第 3 格，拖动下一个标记到第 11 格。',10,8,13,1,v=>{
    const x=i=>31+i*12;
    return [r(15,i=>l(x(i+1),33,x(i+1),114,smoke,.9)+txt(x(i+1),128,i+1,12,ink,9))+
      r(2,i=>{const n=i?v:3;return b(x(n)-17,58,44,40,i?mint:sky,2,i?jade:blue,1.3)+star([x(n),78],13,i?teal:blue)})+
      arrow([x(3),42],[x(v),42])+handle([x(v),103],12),
      '起始格 3','下一标记 '+v,'相隔 '+(v-3)+' 格','朝向一致','移动步长取对应标记位置的差。数起点和终点之间的间隔，不把两个端点都计入。'];
  },'相邻重复单元的水平平移步长为 11−3＝8 格。','','第二个标记');
  const copyRow=(id,title,q,kind,answer,why)=>movable(id,title,q+' 黄色把手左右拖动，观察两组之间的空隙。',4,3,7,1,v=>{
    const g=tileGrid(10,3,null,18).g,x=28+v*18;
    const motif=(x,y)=>kind==='bricks'?sq(x,y,18,mint,jade)+b(x+18,y,36,18,sky,0,blue,1.5):
      b(x,y,54,18,mint,1,teal,1.5)+r(3,i=>star([x+i*18+9,y+9],7,i%2?teal:blue));
    return [g+motif(28,69)+motif(x,69)+dashed([28,43],[28,67])+dashed([x,43],[x,67])+arrow([28,43],[x,43])+handle([x,109],18),
      '单组宽 3 格','间隙 '+(v-3)+' 格','右移 '+v+' 格',v===answer?'符合间距':'调整空隙','从第一组左边到第二组左边，经过了第一组的 3 格宽度和 '+(v-3)+' 格空隙。'];
  },why,' 格','平移步长');
  copyRow('math.border-step-count','花纹宽 3 格，还要空 2 格','调节第二个花纹的位置，留出两格空白。','flower',5,'平移步长为 3＋2＝5 格。');
  copyRow('math.two-tile-stride','一块方砖加一块长砖，怎样紧接下一组？','每组从左到右宽 1 格和 2 格，要求组间不留空隙。','bricks',3,'整组宽度为 1＋2＝3 格，向右平移 3 格便可相接。');
  inspect('math.newspaper-border-pair','花边中的箭头怎样从 ↑ 变成 →？','先做好一组，再把整组向右复制。',['第一枚','顺转直角','复制两次'],v=>[
    r(v===2?3:1,i=>b(26+i*63,51,59,53,ice,5,muted,1.2)+arrowIcon([41+i*63,78],blue,-90,.8)+(v?arrowIcon([69+i*63,78],teal,0,.8):''))+
      (v===1?arc(-90,0,ochre,25,[51,73]):v===2?arrow([53,34],[119,34])+arrow([119,34],[182,34]):''),
    '第一枚向上',v?'第二枚向右':'准备旋转',v===2?'形成 3 组':'制作首组','组内顺转 90°','箭头从上指向右，旋转方向为顺时针。完成一组后，后面的组只需平移，两个箭头保持原来的顺序。'
  ],'组内顺时针旋转一个直角，再把整组向右平移复制。');
  const flipThenMove=(id,title,q,task,why)=>inspect(id,title,q,['原图','补全镜像','整体右移'],v=>{
    const {map,g}=axes(-4,8,-3,3,false),h=v===2?task:0,A=[0,1],B=[-2,0],L=[A,[-2,1],B],R=L.map(([x,y])=>[-x,y]);
    const U=shift(L.map(map),h*(map([1,0])[0]-map([0,0])[0]),0),V=shift(R.map(map),h*(map([1,0])[0]-map([0,0])[0]),0);
    return [g+seg(map([0,-3]),map([0,3]),ink,1.5,'4 2')+wire(U,blue,2.6)+(v?wire(V,jade,2.6):'')+
      (h?dashed(map(A),U[0],ochre)+dashed(map([2,0]),V[2],ochre):'')+
      (task===4?bead(...U[0],6):bead(...(v?V[2]:U[2]),6)),
      '原轴不动',v===0?'原来半边':'左右补全','右移 '+h+' 格',task===4?(h?'轴点右 '+h:'顶点在轴上'):v?'像点右 '+(2+h):'B 在左 2 格',
      '补镜像时，轴上的点不动，轴外的点从另一侧量相同距离。整体平移时，原来轴上的点和轴外的点都要移动。'];
  },why);
  flipThenMove('math.verify-a-reflected-and-translated-figure-using-a-moved-axis','轴上的顶点要跟着平移吗？','先沿竖线补全，再整体向右 4 格。跟踪轴上的金点。',4,'平移时每个点都右移 4 格，原来的轴上顶点也移到同一行右边 4 格。');
  flipThenMove('math.complete-a-half-pattern-and-check-its-translated-copy','B 的镜像移到原轴右边几格？','从轴上 A 向左 2 格、向下 1 格到 B。先补另一半，再右移 3 格。',3,'补全时 B 的像在轴右 2 格，整图右移后距原竖线 2＋3＝5 格。');
  inspect('math.compose-a-quarter-turn-and-a-translation-by-tracking-a-marked-corner','整体移动后，还能用原转轴来量吗？','蓝点原在轴右 2 格。先顺转一个直角，再把整张卡片右移 3 格。',['原处','顺转直角','同移三格'],v=>{
    const {g,map,s}=axes(-4,7,-4,4,false),O=map([v===2?3:0,0]),P=addV(O,v?[0,2*s]:[2*s,0]);
    return [g+d(...O,2.5*s,'#93dbcc44',teal,1.6)+(v===2?arrow(map([0,0]),O,ochre):'')+seg(O,P,teal,2.2)+mark(O,ink,4)+bead(...P,6,blue),
      '转轴右移 '+(v===2?3:0),'相对新轴',v?'下方 2 格':'右方 2 格','距离不变','转动改变蓝点相对转轴的方向。平移时转轴和蓝点一起走，它们的相对位置不再改变。'];
  },'相对移过后的转轴，蓝点在正下方 2 格。');
  movable('math.quarter-square-overlap-by-rotation','四分之一转后为什么各块等大？','边长 12 厘米的正方形沿过中心的中线分成 4 块。观察橙色小方块。',1,0,3,1,v=>{
    const P=boxPoints(68,28,50,50);
    return [tileGrid(2,2,null,50).g+dottedPath(P,blue)+polygon(P.map(U=>rotate(U,centre,90*v)),warm,ochre)+mark(centre),
      '转 '+90*v+'°','整张面积 144','每边 6 厘米','每块面积 36','每转一个直角，小方块恰好覆盖相邻的一块，四块全等，面积之和是原正方形的面积。'];
  },'每块面积是 12×12÷4＝36 平方厘米。',' 次','四分之一转');


  const newOrigin=(id,title,q,O,P,why)=>add(id,title,q+' 调整新原点的旧坐标。两根新轴与旧轴同向、同格长。',[R('新原点 x',0,6,2,''),R('新原点 y',-3,2,0,'')],(x,y)=>{
    const {g,map,s,L,R,T,B}=axes(-1,10,-4,4,true),Q=[x,y],U=map(Q),Z=map(P),D=sub(P,Q),M=map([P[0],y]);
    return pairResult('原点 '+xy(Q),'横差 '+D[0],'纵差 '+D[1],'新 P '+xy(D),g+arrow([L,U[1]],[R,U[1]],teal)+arrow([U[0],B],[U[0],T],teal)+
      dashed(U,M,ochre)+dashed(M,Z,blue)+mark(Z,ink,4)+d(...map(O),9,'none',ochre,2)+xyControl(U,[213,U[1]],s),
      '黑点 P 保持在旧坐标 '+xy(P)+'。'+(same(distance(O,Q),0)?'新原点已移入目标圈。':'橙圈为目标原点。')+'从原坐标逐项减去新原点坐标，得到 '+xy(D)+'。',why,pair(93,175,'旧图点 P '+xy(P),blue)+pair(267,175,'新坐标 '+xy(D)));
  });
  newOrigin('math.recenter-local-coordinates-while-preserving-displacements','把原点改到 (4, −1)','原来的 P 在 (7, 2)，把新原点移进橙圈。',[4,-1],[7,2],'横坐标为 7−4＝3，纵坐标为 2−(−1)＝3，故新坐标为 (3, 3)。');
  newOrigin('math.bnu-eight-upper-origin','原点移到 (5, −2)，新高度是多少？','让旧图的 (5, −2) 成为新原点。P 是旧图的 (8, 1)。',[5,-2],[8,1],'新纵坐标为 1−(−2)＝3。横坐标的改变不影响这一步。');
  movable('math.bnu-eight-upper-place','改以车站为原点，书店坐标怎样变？','桥头为原点，东向为正。车站在 3，书店在 7。拖动新原点。',1,0,6,1,v=>{
    const x=n=>36+n*22;
    return [arrow([21,82],[216,82],ink)+r(8,i=>l(x(i),75,x(i),89,ink,1.5)+note(x(i),107,i))+
      note(x(0),48,'桥头')+note(x(3),48,'车站')+note(x(7),48,'书店')+arrow([x(v),64],[x(7),64],teal)+handle([x(v),82],22),
      '东向为正','书店原坐标 7','新原点 '+v,'新横坐标 '+(7-v),'书店位置没有变，新横坐标等于从新原点开始向东数到书店的格数。'];
  },'以车站为原点，书店新横坐标为 7−3＝4。','','新原点');
  movable('math.move-the-square-origin-to-the-midpoint-of-an-edge','底边中点为原点，左上角在哪里？','改变正方形边长到 10。观察左上角到水平轴、竖直轴的投影。',8,4,12,2,v=>{
    const {g,map,s}=axes(-8,8,-2,13),P=map([-v/2,v]);
    return [g+sq(...P,v*s,'#afd5d482',teal,2)+dashed(P,map([0,v]),blue)+mark(map([0,0]))+handle(P,-s/2),
      '边长 '+v,'左移 '+v/2,'上移 '+v,'角点 '+xy([-v/2,v]),'底边中点到左端只有半个边长。左上角向左走半边、向上走整边，横坐标取负。'];
  },'边长 10，左上角的横坐标为 −5，纵坐标为 10，即 (−5, 10)。','','边长');
  movable('math.bnu-eight-upper-axes','每格 2 个单位，左 4 格是多少？','拖动点 P 使它落在纵轴左边 4 格的位置。',-2,-5,5,1,v=>{
    const {g,map,s}=axes(-6,6,-3,3),Q=map([v,1]);
    return [g+r(11,i=>txt(map([i-5,0])[0],98,2*(i-5),17,ink,10))+dashed(Q,map([v,0]))+handle(Q,s),
      '每格 2 单位',v===0?'在纵轴上':formatShift(v)+' 格','横坐标 '+2*v,v<0?'在纵轴左侧':v?'在纵轴右侧':'横坐标为零','格数乘上每格单位数。向左计负，向右计正。此时 '+v+'×2＝'+2*v+'。'];
  },'纵轴左侧 4 格，横坐标是 −4×2＝−8。',' 格','有向格数');
  inspect('math.bnu-eight-upper-plot','原点在两轴上，要算几次？','依次加入 (0, 4)、(−2, 0)、(0, 0)、(1, −1)。',['第 1 点','前 2 点','前 3 点','全部'],v=>{
    const pts=[[0,4],[-2,0],[0,0],[1,-1]],{g,map}=axes(-4,4,-2,5),Q=pts[v],n=Math.min(v+1,3);
    return [g+r(v+1,i=>bead(...map(pts[i]),5,i===3?gold:teal)),'新点 '+xy(Q),['在纵轴','在横轴','两轴交点','不在轴上'][v],'轴上点 '+n,'按不同点计数','横坐标为 0 或纵坐标为 0 就在坐标轴上。原点同时满足两个条件，但只代表一个点。'];
  },'前三点在坐标轴上，一共 3 个不同点。');
  const quadName=([x,y])=>!x&&!y?'原点':!x?'在纵轴':!y?'在横轴':'第'+(x>0?(y>0?'一':'四'):y>0?'二':'三')+'象限';
  const station=(id,title,q,target,why)=>{
    const X=Math.abs(target[0]),Y=Math.abs(target[1]),{g,map,s,O}=axes(-X-2,X+2,-Y-2,Y+2,true,1,[18,19,180,118]);
    add(id,title,q+' '+movePrompt,[R('横坐标',-X,X,X,''),R('纵坐标',-Y,Y,-1,'')],(x,y)=>{
      const P=[x,y],Z=map(P),T=map(target);
      return pairResult('坐标 '+xy(P),'横 '+formatShift(x),'纵 '+formatShift(y,1),quadName(P),
        g+dashed(Z,[O[0],Z[1]],blue)+dashed(Z,[Z[0],O[1]],teal)+d(...T,8,'none',orange,2)+xyControl(Z,[213,Z[1]],s),
        '橙圈标出目标 '+xy(target)+'。横坐标的符号决定左右，纵坐标的符号决定上下。'+(!x||!y?'坐标轴和原点不属于任何象限。':''),
        why,pair(93,175,'目标 '+xy(target),blue)+pair(267,175,'现在 '+xy(P)));
    });
  };
  station('math.bnu-eight-upper-signs','气象站 (−12, 7) 在哪个象限？','向左、向上移动标记到气象站。',[-12,7],'横负纵正，气象站在第二象限。');
  station('math.grid-mixed-units','左 3 格、上 2 格，先写哪一个数？','横轴向右、纵轴向上为正，每格 1 个单位。',[-3,2],'先写横坐标 −3，再写纵坐标 2，得到 (−3, 2)。');
  movable('math.bnu-eight-upper-connect','按给定次序连折线，路程是多少？','从 (1, 2) 先竖直到 (1, 7)，再水平到 (4, 7)。沿路线走满两段。',4,0,8,1,v=>{
    const {g,map}=axes(-1,6,-1,9),P=[1+Math.max(v-5,0),2+Math.min(v,5)],M=[1,Math.min(v+2,7)];
    return [g+wire([[1,2],[1,7],[4,7]].map(map),smoke,5)+wire([[1,2],M,P].map(map),teal,3)+bead(...map(P),5),
      '当前 '+xy(P),'竖段 '+Math.min(v,5),'横段 '+Math.max(v-5,0),'折线长 '+v,'第一段取纵坐标差，第二段取横坐标差。沿原折线行进要把两段相加。'];
  },'总长为 (7−2)＋(4−1)＝8。','','已走长度');
  inspect('math.bnu-eight-upper-vertices','怎样凭坐标找水平边？','沿四边形 A、B、C、D 的顺序逐边观察坐标。',['AB','BC','CD','DA'],v=>{
    const P=[[0,0],[4,0],[3,2],[1,2]],A=P[v],B=P[(v+1)%4],{g,map}=axes(-1,5,-1,3),U=P.map(map);
    return [g+polygon(U,'#96d9ba5e',teal,2)+seg(map(A),map(B),orange,4)+labels(U,'ABCD'),
      '检查 '+'ABCD'[v]+'ABCD'[(v+1)%4],xy(A),xy(B),A[1]===B[1]?'纵坐标相同':'纵坐标不同','两个不同端点的纵坐标相同，连线就水平。比较每一对相邻点的第二项。'];
  },'AB 两端纵坐标都为 0，CD 两端都为 2，共 2 条水平边。');
  movable('math.bnu-eight-lower-vertical','四边形的每个纵坐标都加 6','用一个顶点在 (−2, −9) 的四边形作例，向上拖到位移 6。',3,0,8,1,v=>{
    const {map,g,s}=axes(-6,6,-10,5),P=[[-2,-9],[3,-8],[2,-5],[-4,-6]],Q=shift(P,0,v).map(map);
    return [g+dottedPath(P.map(map),blue)+polygon(Q)+pointer(Q[0],s),
      '原纵坐标 −9','上移 '+v,'新纵坐标 '+(v-9),'横坐标不变','所有顶点沿同一方向增加同一个数。这个顶点现在的纵坐标为 −9＋'+v+'＝'+(v-9)+'。'];
  },'−9＋6＝−3。','','上移');
  movable('math.read-the-absolute-reciprocal-constant-as-a-rectangle-or-half-rectangle-area','用两条垂线围成矩形','点在横轴上方 5 格，拖到 x＝−2，观察它在两轴的投影。',-4,-6,5,1,v=>{
    const {g,map,s}=axes(-7,6,-1,6),P=[[0,0],[v,0],[v,5],[0,5]].map(map);
    return [g+polygon(P,'#8bc6df37',teal,2)+mark(P[1])+mark(P[3])+handle(P[2],s),
      '点 '+xy([v,5]),'底 '+Math.abs(v),'高 5',v?'面积 '+5*Math.abs(v):'退化为线段','边长取到坐标轴的距离，横坐标为负时也要取绝对值。底长 |'+v+'|，高为 5。'];
  },'面积为 |−2|×5＝10。','','横坐标');
  movable('math.split-a-half-turn-coordinate-quadrilateral-into-triangles-on-its-axis-diagonal','沿 BB′ 分开两块，怎样配底和高？','B(−4, 0) 关于原点得 B′。A 的横坐标固定为 1，改变高度到 3。',2,1,4,1,v=>{
    const {g,map,s}=axes(-6,6,-5,5),[A,B,T,U,H,J]=[[1,v],[-4,0],[-1,-v],[4,0],[1,0],[-1,0]].map(map);
    return [g+polygon([A,B,U],sky,blue)+polygon([T,B,U],mint,jade)+perpendicular(A,H,U,ochre)+perpendicular(T,J,B,ochre)+
      named(B,'B',-12,0)+named(U,'B′',14,0)+pointer(A,s)+mark(T),
      'BB′＝8','上高 '+v,'下高 '+v,'各面积 '+v*4,'B 与 B′ 的横坐标依次为 −4 和 4。对应高必须垂直于横轴，A 和 A′ 到横轴的距离相同。'];
  },'两块都以 BB′＝8 为底，以到横轴的距离 3 为高。','','A 的纵坐标');
  const straightPath=(id,title,q,P,why,geo)=>movable(id,title,q+' 水平走 6，改变竖向距离到 8。',5,1,10,1,v=>{
    const Z=addV(P,[6,v]),A=addV(P,[6,0]),{map,g,s}=axes(-3,8,-1,13,!geo);
    return [g+polygon([P,A,Z].map(map))+seg(map(P),map(Z),blue,3)+squareMark(map(P),map(A),map(Z),6)+mark(map(P))+pointer(map(Z),s),
      geo?'向东 6 km':'终点 '+xy(Z),'水平 6','竖直 '+v,'直达 '+number(Math.hypot(6,v)),'水平段与竖直段互相垂直。直达距离的平方为 6²＋'+v+'²＝'+(36+v*v)+'。'];
  },why,geo?' km':'','竖直距离');
  straightPath('math.compute-two-point-distance-from-coordinate-differences','A 到 B 的直线距离','从 A(−2, 1) 到 B(4, 9)。',[-2,1],'两点横坐标差为 6，纵坐标差为 8，直线距离为 √(6²＋8²)＝10。',false);
  straightPath('math.combine-multiple-bearing-legs-by-adding-signed-horizontal-components','向东后向北，实际走过和直达各多远？','从起点向东 6 千米，再向北 8 千米。',[0,0],'两段路线共 14 千米，首末点直线距离为 10 千米。',true);
  movable('math.recover-a-perforated-uniform-plate-centroid-by-restoring-the-cutout','把剪下的右端薄片补回去','示例板长 10、高 4，原重心 x＝5。改变切口宽度，使剪去面积为 8。',3,1,6,1,v=>{
    const q=10-v,P=[30+18*q,78],a=4*q;
    return [b(30,42,180,72,salmon,0,ochre,1.5)+b(30,42,18*q,72,mint,0,teal,1.5)+
      l(30,78,210,78,muted,1.5,'4 3')+mark([30+9*q,78],jade,5)+mark([210-9*v,78],ochre,5)+mark([120,78],blue,4)+handle([P[0],114],-18),
      '剪去面积 '+4*v,'剪去中心 '+(10-v/2),'剩余面积 '+a,'剩余中心 '+q/2,'同厚同材，面积作权重。剩余重心横坐标为 (40×5−'+4*v+'×'+(10-v/2)+')÷'+a+'＝'+q/2+' 厘米。'];
  },'剪去面积 8、重心为 9 的部分后，(40×5−8×9)÷32＝4 厘米。',' 厘米','剪去宽度');
  movable('math.composite-uniform-plate-center-weight-by-piece-area','等面积薄板合并后，重心一定在正中吗？','左、右中心固定在 2 和 10。用同材同厚的例板比较不同面积，调到等面积。',2,1,4,1,v=>{
    const mean=(2+10*v)/(1+v);
    return [b(34,66,84,24,sky,0,blue,1.5)+b(118,78-12*v,84,24*v,mint,0,teal,1.5)+
      mark([76,78],blue,5)+mark([160,78],teal,5)+bead(55+10.5*mean,78,6)+note(76,140,'2')+note(160,140,'10'),
      '面积比 1∶'+v,'左侧 x＝2','右侧 x＝10','合板 x '+number(mean),'同材同厚时，面积越大，对重心位置影响越大。横坐标为 (2＋10×'+v+')÷(1＋'+v+')。'];
  },'两块面积相等，取横坐标平均数 (2＋10)÷2＝6。',' 倍','右板面积为左板');


  // Chart axes may represent different units, such as time and height.
  // Curves and measured points share one affine map at all settings.
  const chart=(xmin,xmax,ymin,ymax,xlabels=[],ylabels=[])=>{
    const L=44,T=24,B=116,R=211,s=(R-L)/(xmax-xmin),u=(B-T)/(ymax-ymin),
      X=x=>L+s*(x-xmin),Y=y=>B-u*(y-ymin),map=([x,y])=>[X(x),Y(y)];
    const g=xlabels.map(x=>l(X(x),T,X(x),B,smoke,.7)+txt(X(x),136,x,23,ink,11)).join('')+
      ylabels.map(y=>l(L,Y(y),R,Y(y),smoke,.7)+txt(29,Y(y)+4,y,27,ink,11)).join('')+
      arrow([L,B],[L,T],ink)+arrow([L,B],[R,B],ink)+
      (xmin<0&&xmax>0?l(X(0),T,X(0),B,muted,1.6):'')+(ymin<0&&ymax>0?l(L,Y(0),R,Y(0),ink,1.6):'');
    const curve=(fn,c=jade,a=xmin,z=xmax,w=2.4)=>wire(Array.from({length:81},(_,j)=>{
      const x=a+j*(z-a)/80;return map([x,fn(x)]);
    }),c,w);
    const simple=(pts,c=jade)=>wire(pts.map(map),c,2.6);
    const anchor=(x,y,col=ochre)=>dashed([X(x),B],[X(x),Y(y)],col)+dashed([L,Y(y)],[X(x),Y(y)],col);
    return {L,T,R,B,s,u,X,Y,map,g,curve,simple,anchor};
  };
  movable('math.read-graph-extremes-with-their-inputs','最高读数是一个时刻还是一段时间？','示意曲线的最高段从 2 时持续到 4 时。横向拖动金点，读出温度。',1,0,6,.5,v=>{
    const {s,g,map,simple,anchor}=chart(0,6,20,28,[0,1,2,3,4,5,6],[20,22,24,26,28]),y=v<2?22+v*2:v<=4?26:26-(v-4)*2;
    return [g+simple([[0,22],[2,26],[4,26],[6,22]],blue)+simple([[2,26],[4,26]],teal)+anchor(v,y)+handle(map([v,y]),s),
      '时刻 '+v+' 时','读数 '+y+' ℃','最高 26 ℃',v>=2&&v<=4?'在最高区间':'低于最高温度','图中横向是时间，纵向是气温。2 时与 4 时之间的每个时刻，纵向读数都是同一个最高值。'];
  },'最高温度为 26 ℃，2 时至 4 时一直处于这一最高温度。',' 时','观察时刻');
  inspect('math.read-rising-falling-and-flat-graph-intervals','水位曲线的三段各在做什么？','按时间从左向右读图，选择一个区间，比较两端高度。',['第一段','第二段','第三段'],v=>{
    const {g,simple,map}=chart(0,3,10,20,[0,1,2,3],[10,12,15,18,20]),P=[[0,12],[1,18],[2,18],[3,13]],a=P[v][1],z=P[v+1][1];
    return [g+simple(P,muted)+arrow(map(P[v]),map(P[v+1]),teal)+mark(map(P[v]),blue,4),
      '起始 '+a,'结束 '+z,'变化 '+sign(z-a),['上升','不变','下降'][v],'横向刻度表示各段先后，实际时长未给定。水位变化由选中段的终点高度减起点高度。'];
  },'第三段水位由 18 下降到 13，下降了 5。');
  movable('math.compare-two-functions-at-matching-inputs','两地温度曲线相交能说明什么？','示意图中，蓝线为甲，绿线为乙。移动竖线到 10 时，比较同一时刻。',9,8,12,.5,v=>{
    const {g,X,Y,s,map,simple}=chart(8,12,12,20,[8,9,10,11,12],[12,14,16,18,20]),a=16+v-10,z=16-v+10;
    return [g+simple([[8,14],[12,18]],blue)+simple([[8,18],[12,14]],teal)+l(X(v),28,X(v),116,ochre,1.8,'4 2')+
      mark(map([v,a]),blue,4)+mark(map([v,z]),jade,4)+handle([X(v),110],s),
      v+' 时','甲 '+a+' ℃','乙 '+z+' ℃','甲 '+rel(a,z)+' 乙','两条曲线必须对齐同一时刻比较。交点表示当时气温相同，不能据此断定其他时刻也一样。'];
  },'10 时两地气温相同，都是 16 ℃。',' 时','时刻');
  movable('math.read-a-linear-inequality-from-a-graph-relative-to-the-x-axis','直线在横轴上方的范围在哪里？','沿 y＝−2x＋6 移动。试 x＝3 和它两侧的点，比较函数值的符号。',4,-1,5,.5,v=>{
    const {g,map,curve,anchor,s,X,Y}=chart(-1,5,-5,9,[-1,0,1,2,3,4,5],[-4,0,4,6,8]),f=x=>6-2*x;
    return [g+curve(f,muted)+curve(f,teal,-1,3,3.4)+l(X(-1),Y(0),X(3),Y(0),orange,3)+d(...map([3,0]),4,paper,ochre,2)+
      anchor(v,f(v))+handle(map([v,f(v)]),s),'x＝'+v,'y＝'+f(v),'y '+rel(f(v),0)+' 0',v<3?'满足严格大于':'不属于解集','图中只显示直线的一段。直线向右下降，穿过 (3, 0) 后进入横轴下方。横轴上方对应交点左侧。'];
  },'解集为 x＜3。等于 3 时函数值为零，不满足严格大于。','','x');
  movable('math.compare-whole-window-and-active-time-rates-on-a-cumulative-output-graph','停工的一分钟算进平均效率吗？','示意图用直线连接两个作业阶段的端点。保持作业时间 3 分钟，调停工时间为 1 分钟。',0,0,3,1,v=>{
    const {g,map,s,simple}=chart(0,6,0,40,[0,1,2,3,4,5,6],[0,12,24,36]);
    return [g+simple([[0,0],[2,24],[2+v,24],[3+v,36]],teal)+simple([[2,24],[2+v,24]],orange)+
      handle(map([2+v,24]),s)+mark(map([3+v,36]),blue,4),
      '共 36 件','历时 '+(3+v)+' 分钟','作业 12 件/分','全程 '+number(36/(3+v))+' 件/分','横轴为分钟，纵轴为累计件数。平台期间没有增加件数，计入全程时分母为 3＋'+v+' 分钟。'];
  },'全程历时 2＋1＋1＝4 分钟，平均效率为 36÷4＝9 件/分。',' 分钟','停工');
  inspect('math.choose-ordered-coordinate-components-in-a-time-stamped-position-record','第 4 分钟的位置怎样画到时间图？','位置记录 (7, 12) 依次表示向东、向北的千米数。切换纵轴所表示的量。',['向东距离','向北距离'],v=>{
    const {g,map,anchor}=chart(0,6,0,15,[0,2,4,6],[0,4,7,12,15]),y=v?12:7;
    return [g+anchor(4,y)+bead(...map([4,y]),6),'第 4 分钟',v?'向北':'向东','纵坐标 '+y,'图上 '+xy([4,y]),'横轴为时间，选用不同方向的分量作纵坐标，会得到不同记录。仅用一个时刻的图点，不补画未知的路径。'];
  },'向北取记录中的第二项，纵坐标为 12 千米，对应图点 (4, 12)。');
  movable('math.bnu-eight-upper-chart','同样高的两次记录，间隔怎样读？','固定 (2, 5)，把另一个读数调到 (6, 5)。横轴表示秒，纵轴表示米。',4,3,8,1,v=>{
    const {g,map,s,X,anchor}=chart(0,8,0,8,[0,2,4,6,8],[0,2,5,8]);
    return [g+anchor(2,5,blue)+anchor(v,5)+mark(map([2,5]),blue,5)+handle(map([v,5]),s)+arrow([X(2),100],[X(v),100]),
      '同高 5 米','第一次 2 秒','第二次 '+v+' 秒','间隔 '+(v-2)+' 秒','两个点的纵坐标相同，只比较横坐标的差。两个时刻之间的高度变化并未给出。'];
  },'6−2＝4 秒。',' 秒','第二次时刻');
  movable('math.find-a-parabola-axis-as-the-midpoint-of-two-distinct-zeros','从两个零点找对称轴','取一条零点为 −3 和 7 的示例抛物线。拖动竖线，让到两端的距离相同。',0,-2,6,.5,v=>{
    const {g,X,Y,map,curve,s}=chart(-4,8,-30,16,[-3,0,2,5,7],[-25,0,15]);
    return [g+curve(x=>(x+3)*(x-7),blue)+l(X(v),22,X(v),117,ochre,2,'4 2')+mark(map([-3,0]),blue,4)+mark(map([7,0]),blue,4)+handle([X(v),40],s),
      '竖线 x＝'+v,'左距 '+(v+3),'右距 '+(7-v),v===2?'两距相等':'还没平分','两零点同在横轴上。对称轴经过它们的中点，横坐标取两个零点的平均数。'];
  },'轴横坐标为 (−3＋7)÷2＝2，即直线 x＝2。','','竖线 x');
  movable('math.compare-nearest-feasible-integers-for-a-quadratic-optimum','顶点在两个整数之间，选哪个输入？','用 y＝12−(x−3.2)² 举例。只允许 0 到 6 的整数，比较离轴最近的两个候选。',4,0,6,1,v=>{
    const {g,map,X,curve,s}=chart(0,6,0,14,[0,1,2,3,4,5,6],[0,6,12]),f=x=>12-(x-3.2)**2;
    return [g+curve(f,muted)+l(X(3.2),23,X(3.2),117,ochre,1.7,'4 2')+r(7,i=>mark(map([i,f(i)]),teal,4))+handle(map([v,f(v)]),s),
      '输入 '+v,'距轴 '+fmt(Math.abs(v-3.2)),'示例值 '+fmt(f(v)),v===3?'允许值中最大':'还有更高点','虚线对应顶点 x＝3.2，曲线上横坐标为整数的候选点以圆点标记。开口向下时，离轴越近，输出越大。'];
  },'3 与 4 到 3.2 分别相差 0.2 和 0.8，输入 3 时达到最大值。','','整数输入');
  movable('math.infer-the-symmetry-axis-from-quadratic-coefficients-and-back','从等高点检查二次函数对称轴','在 y＝3x²＋12x−1 上移动金点，观察同高的蓝点。',0,-5,1,.5,v=>{
    const {g,map,X,s,curve}=chart(-5,1,-16,16,[-5,-4,-3,-2,-1,0,1],[-13,0,14]),f=x=>3*x*x+12*x-1,z=-4-v,A=map([v,f(v)]),B=map([z,f(z)]);
    return [g+curve(f,teal)+l(X(-2),20,X(-2),116,ochre,1.8,'4 2')+dashed(A,B)+mark(B,blue,5)+handle(A,s),
      'x＝'+v,'对应 x＝'+z,'y＝'+fmt(f(v)),'中点 x＝−2','配方得到 y＝3(x＋2)²−13。相对于 x＝−2 有相反偏移的两点函数值相等。'];
  },'竖直对称轴为 x＝−2，轴横坐标是 −2。','','横坐标');
  movable('math.recover-an-arch-span-at-a-level-with-a-centered-coordinate-system','怎样让拱线穿过 (3, −1.8)？','拱顶是原点。改变负系数 a，让 y＝ax² 在 x＝3 时通过橙圈。',-.3,-.5,-.1,.05,v=>{
    const {g,map,curve,anchor}=chart(-4,4,-7,1,[-3,0,3],[-6,-4,-1.8,0]),f=x=>v*x*x;
    return [g+curve(f,teal,-3.6,3.6)+anchor(3,-1.8)+d(...map([3,-1.8]),7,'none',ochre,2)+mark(map([3,9*v]),blue,4),
      'a＝'+fmt(v),'x＝3','y＝'+fmt(9*v),same(v,-.2)?'穿过橙圈':'继续调节','将横坐标 3 代入得到 y＝9a。同一点的纵坐标为 −1.8，所以 9a 必须等于 −1.8。'];
  },'a＝−1.8÷9＝−0.2。','','系数 a');
  movable('math.explain-why-both-reciprocal-branches-approach-axes-without-touching','曲线越来越低，会碰到横轴吗？','沿 y＝10/x 正支从 x＝10 拖向 100。看金点与横轴的距离。',20,10,100,5,v=>{
    const {g,s,map,curve,anchor}=chart(0,105,0,1.25,[10,30,50,70,100],[0,.25,.5,1]),f=x=>10/x;
    return [g+curve(f,blue,8,105)+anchor(v,f(v))+handle(map([v,f(v)]),s),'x＝'+v,'y '+number(f(v),3),'xy＝10','纵坐标始终正',
      '图中只显示正支。正的横坐标增大，纵坐标变小。因为乘积一直等于 10，任一个坐标都不能为零。'];
  },'纵坐标由 1 降到 0.1，图点越来越靠近横轴，但不会落在横轴上。','','横坐标');
  movable('math.pep9b-old-slider','固定 x＝3，改变 k 会升高多少？','原曲线 y＝2/x，调节绿色曲线到 y＝8/x。只看 x＝3 处的变化。',5,2,8,1,v=>{
    const {g,map,curve}=chart(0,6,0,8,[0,1,2,3,4,5,6],[0,2,4,6,8]),A=map([3,2/3]),Q=map([3,v/3]);
    return [g+curve(x=>2/x,blue,.25)+curve(x=>v/x,teal,v/8)+seg(A,Q,orange,3)+mark(A,blue,4)+mark(Q,teal,5),
      '固定 x＝3','原 y＝2/3','现 y＝'+fraction(v,3),'上移 '+fraction(v-2,3),'横坐标固定时，纵坐标的差为 ('+v+'−2)÷3。图中展示正支，其他横坐标的升高量不一定相同。'];
  },'上移 8/3−2/3＝2 个单位。','','系数 k');
  movable('math.sh54-9a-constant-offset','竖直平移的两处高度差相同吗？','蓝线是甲 y＝2x²。竖直移动整条曲线，让 x＝0 与 x＝2 的两个标记都高 3。',1,-2,4,1,v=>{
    const {g,map,curve}=chart(-2.4,2.5,-3,16,[-2,-1,0,1,2],[0,3,8,11]),f=x=>2*x*x;
    return [g+curve(f,blue,-2.3,2.3)+curve(x=>f(x)+v,teal,-2.3,2.3)+r(2,i=>{
      const x=i*2,A=map([x,f(x)]),B=map([x,f(x)+v]);return seg(A,B,ochre,2.7)+mark(A,blue,3.5)+mark(B,jade,4);
    }),'整体位移 '+v,'x＝0 时 '+v,'x＝2 时 '+(8+v),'纵差均为 '+v,'改变常数项，使每个相同输入对应的输出都增加同一个数。只核对两个点无法单独证明任意两条曲线都是平移关系。'];
  },'甲整体上移 3 后，对所有输入都有 y＝2x²＋3。','','竖直位移');
  movable('math.arch-level-origin','水面上升，桥洞宽度怎样改变？','拱顶为原点，拱线 y＝−x²。水面从 y＝−9 上升 5 米，观察两侧交点。',2,0,8,1,v=>{
    const {g,map,curve}=chart(-4,4,-10,1,[-3,-2,0,2,3],[-9,-4,0]),level=v-9,x=Math.sqrt(-level);
    const water=[map([-x,level]),map([x,level]),...Array.from({length:20},(_,j)=>{
      const a=x+j*(Math.sqrt(10)-x)/19;return map([a,-a*a]);
    }),...Array.from({length:20},(_,j)=>{
      const a=-Math.sqrt(10)+j*(Math.sqrt(10)-x)/19;return map([a,-a*a]);
    })];
    return [g+polygon(water,sky,'none',0)+curve(a=>-a*a,jade,-Math.sqrt(10),Math.sqrt(10))+
      seg(map([-x,level]),map([x,level]),blue,3)+mark(map([-x,level]))+mark(map([x,level])),
      '水位 '+level+' 米','左 x '+number(-x),'右 x '+number(x),'宽 '+number(2*x)+' 米','横纵轴均以米计。令 −x²＝'+level+'，两端横坐标互为相反数，水面宽是右端减左端。'];
  },'新水位为 −9＋5＝−4，交点在 x＝−2 和 2，宽为 4 米。',' 米','上升');
  movable('math.vertex-translation-cancel','先向左平移 2，再怎样走？','灰色原图 y＝x²，蓝色为已左移 2 的图。调整常数项观察绿色顶点。',-2,-6,3,1,v=>{
    const {g,map,curve}=chart(-5,3,-7,13,[-4,-3,-2,-1,0,1,2],[-5,0,5,10]),f=x=>(x+2)**2;
    return [g+curve(x=>x*x,muted,-3.5,3)+curve(f,blue,-5,1)+curve(x=>f(x)+v,jade,-5,1)+
      vector(map([-2,0]),map([-2,v]),ochre)+mark(map([-2,v]),teal,4),
      '已左移 2','轴 x＝−2','新顶点 '+xy([-2,v]),v===0?'未竖直移动':v>0?'上移 '+v:'下移 '+(-v),'第二步平移后顶点的横坐标仍为 −2。绿色曲线的常数项变化量为 '+v+'，每个横坐标处的纵向变化都相同。'];
  },'从 y＝(x＋2)² 到 y＝(x＋2)²−5，第二步向下平移 5 个单位。','','竖直偏移');


  movable('math.construct-a-polygon-dilation-by-scaling-each-vertex-from-one-fixed-center','让 A′ 落在 OA 射线的哪里？','以 O 为中心，原三角形为蓝色。把倍率调到 3，逐点检查射线与距离。',2,1,4,.5,v=>{
    const O=[32,79],P=[[70,66],[58,92],[50,71]],Q=P.map(T=>mix(O,T,v));
    return [r(3,i=>dashed(O,mix(O,P[i],4.2)))+polygon(P,sky,blue)+polygon(Q,'#79d19744',teal,2)+
      named(O,'O',0,14)+mark(P[0],blue,4)+handle(Q[0],38)+
      (v>1?txt(Q[0][0]+15,Q[0][1]+1,'A′',22,teal):'')+txt(P[0][0],P[0][1]-12,'A',14,blue),
      '中心 O','倍率 '+v,'OA′＝'+v+' OA','方向相同',
      '正倍率保证 A′ 在射线 OA 上。长度从 O 开始量，另外两个点也按同一倍率改变距离。'];
  },'在射线 OA 上取 OA′＝3OA，B′ 和 C′ 也依同法求出，再按原顺序连接。',' 倍','倍率');
  inspect('math.dilate-coordinates-around-a-nonorigin-center-by-scaling-relative-offsets','位似中心不在原点，怎样放大位移？','O(1, 2)，P(4, 3)。先算相对于中心的位移，再选倍率。',['k＝1','k＝2','k＝−1'],v=>{
    const k=[1,2,-1][v],{g,map}=axes(-3,9,-1,6),O=[1,2],P=[4,3],Q=mix(O,P,k);
    return [g+vector(map(O),map(P),blue)+vector(map(O),map(Q),teal)+wire([O,[Q[0],2],Q].map(map),ochre,1.4,'4 2')+
      mark(map(O),ink,4)+mark(map(P),blue,5)+bead(...map(Q),5),
      '中心 (1, 2)','原位移 (3, 1)','新 '+xy(sub(Q,O)),'P′ '+xy(Q),'先得到 P−O＝(3, 1)。把相对位移乘 '+k+'，再加回 O 的两个坐标，得到 '+xy(Q)+'。'];
  },'P′＝(1, 2)＋2×(3, 1)＝(7, 4)。');
  inspect('math.locate-a-homothety-center-with-two-pairs-and-verify-the-rest-of-the-correspondence','对应点连线相交，能直接断言位似吗？','用两对对应点定位中心，再检查第三对的倍率。',['找交点','统一倍率','第三对偏离'],v=>{
    const O=[39,79],P=[[99,61],[93,97],[78,80]],Q=P.map((U,i)=>mix(O,U,v===2&&i===2?2.2:2.6));
    return [polygon(P,sky,blue)+polygon(Q,'#62c7a533',teal,1.8)+r(v?3:2,i=>dashed(O,Q[i],i===2?ochre:ink))+
      mark(O,ink,4)+txt(39,100,'O',21)+labels(P,v?'ABC':'AB',13,blue)+
      named(Q[0],'A′',13,1)+named(Q[1],'B′',14,0)+(v?mark(Q[2],ochre,4):''),
      '交于 O','A、B 比 2.6',v?'C 比 '+(v===2?2.2:2.6):'还要验 C',v===2?'不是同一位似':v?'三对一致':'先找候选点',
      '示例中两条对应连线交于 O。'+(v===2?'第三对倍率不同，有共同交点也不能保证全部对应点构成同一位似。':'若确实存在位似，中心必须同时落在两条对应连线上。')];
  },'存在位似且两线唯一交于 O 时，中心只能是 O。还可验证所有点对的有向倍率一致。');
  movable('math.recover-a-dilation-center-from-one-coordinate-pair-when-the-signed-factor-is-known','P 为 2，P′ 为 5，中心 x 是多少？','倍率固定为 2。横向拖动金色中心 O，绿色点是放大后的实际位置。',0,-3,1,1,v=>{
    const x=u=>89+17*u,z=4-v;
    return [arrow([20,78],[220,78],ink)+r(11,i=>l(x(i-3),74,x(i-3),82,ink,1.5)+txt(x(i-3),104,i-3,15,ink,11))+
      arrow([x(v),45],[x(2),45],blue)+arrow([x(2),45],[x(z),45],jade)+mark([x(2),78],blue,4)+
      d(x(5),78,10,'none',orange,1.8)+mark([x(z),78],jade,6)+handle([x(v),78],17),
      '中心 '+v,'OP＝'+(2-v),'像点 '+z,z===5?'到达目标':'目标为 5',
      '图中 P 在 O 的右侧。倍率为 2，像点横坐标为 '+v+'＋2×(2−('+v+'))＝'+z+'。'];
  },'设中心横坐标为 h，则 5＝h＋2(2−h)，故 h＝−1。','','中心 x');
  inspect('math.infer-homothety-area-from-one-correspondence','从一对坐标推面积会变几倍','以原点为中心，比较示例三角形中 (2, −5) 的像。',['k＝−1','k＝−2','k＝−3','k＝3'],v=>{
    const k=[-1,-2,-3,3][v],P=[[2,-5],[6,-2],[-2,-1]],Q=P.map(U=>times(U,k));
    const {g,map}=axes(-20,20,-17,17,true,5);
    return [g+polygon(P,sky,blue)+polygon(Q,'#6bc89c55',teal,2)+dashed(map([0,0]),map(Q[0]))+mark(map(P[0]),blue,4)+bead(...map(Q[0]),5),
      '有向倍率 '+k,'像点 '+xy(Q[0]),'边长倍数 '+Math.abs(k),'面积倍数 '+k*k,
      '倍率的符号决定像点在原射线还是反向射线上，底和高都按 '+Math.abs(k)+' 倍缩放，面积乘 '+k*k+'。'];
  },'−6÷2＝−3，15÷(−5)＝−3，面积为原图的 (−3)²＝9 倍。');

  return labs;
})();
