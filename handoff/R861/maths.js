// Unlike a map, a Euclidean construction needs a single scale on both
// axes. Preserve that scale when fitting the diagram to a phone screen.
const maths861Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-861-lab');
  const add=(id,title,question,controls,view,check='展开几何验证')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'m861-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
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

  // Triangle angles. Endpoints move with the actual angles, obtained by
  // intersecting the two base rays. The exterior always uses an extension.
  const exterior=(id,task,lo,hi,start,A,B,why,name)=>movable(id,'把两个远处的角合到外角上',task,start,lo,hi,1,v=>{
    const a=A(v),q=B(v),z=180-a-q;
    const {P:[L,R,T,E]}=fit([...tri(q,z),[1.4,0]]);
    return [polygon([L,R,T])+seg(R,E)+ang(T,L,R,blue)+ang(R,T,L,jade)+ang(T,R,E,ochre,18)+
      named(L,'B',-10,11)+named(T,'A',0,-13)+named(R,'C',0,13),'外角定理','∠A '+a+'°','∠B '+q+'°','外角 '+(q+a)+'°',
      'C 处内角 '+z+'°，橙色外角 '+(q+a)+'°，两者之和为 180°。'];
  },why,'°',name);
  exterior('math.triangle-exterior-remote-angles','在 C 处延长 BC。固定 ∠B＝47°，把 ∠A 调到 38°。',28,88,50,x=>x,()=>47,'外角等于两个不相邻内角之和，38°＋47°＝85°。','∠A');
  exterior('math.bnu-eight-lower-exterior','固定 ∠A＝49°。调节 ∠B，直到 C 处外角是 124°。',34,89,59,()=>49,x=>x,'∠B＝124°−49°＝75°。','∠B');
  exterior('math.split-exterior-by-angle-difference','∠A 比 ∠B 大 18°。拖动 ∠B，使 C 处外角等于 112°。',28,58,39,x=>x+18,x=>x,'2∠B＋18°＝112°，所以 ∠B＝47°，∠A＝65°。','∠B');
  // Consecutive arcs for the five vertices are twice the opposite tips.
  inspect('math.recover-the-five-tip-angle-sum-of-an-irregular-pentagram','五个尖角能合成一个平角吗？','沿五角星依次点亮四个已知尖角，比较剩余角。一种符合数据的星形画在左侧。',['26° 与 31°','再加 39°','再加 42°','第五角'],i=>{
    const angles=[26,31,39,42,42],pts=[],O=[119,78];let a=-90;
    for(let j=0;j<5;j++){pts.push(polar(O,62,a));a+=2*angles[(j+3)%5]}
    const count=Math.min(4,i+2),sum=angles.slice(0,count).reduce((a,q)=>a+q,0);
    return [polygon([0,2,4,1,3].map(k=>pts[k]),'#d9ecea77')+r(5,j=>j<count||i===3?ang(pts[(j+2)%5],pts[j],pts[(j+3)%5],j===4?ochre:jade,16):''),
      '星尖角之和','已计 '+count+' 角','小计 '+sum+'°',i===3?'第五角 42°':'余 '+(180-sum)+'°','沿通常五角星按边行走，五次转角之和是两周。每个转角与对应尖角互补。'];
  },'五个尖角和为 5×180°−720°＝180°。第五个尖角为 180°−26°−31°−39°−42°＝42°。');
  movable('math.bnu-eight-lower-inside','内部的 P 与哪两个点组成小三角形？','保持 ∠PBC＝34°，拖动 ∠PCB 到 42°，只看蓝绿两条线围出的三角形。',36,27,51,1,v=>{
    const {P:[B,C,P,A]}=fit([...tri(34,v),[.5,.94]]);
    return [polygon([A,B,C],sky)+polygon([B,C,P],mint,jade)+ang(P,B,C,blue)+ang(P,C,B,blue)+ang(B,P,C,ochre)+
      named(A,'A')+named(P,'P',0,-11)+named(B,'B',-9,10)+named(C,'C',9,10),'△BPC','∠PBC 34°','∠PCB '+v+'°','∠BPC '+(146-v)+'°','只用 △BPC，两个底角相加得到 '+(34+v)+'°。'];
  },'∠BPC＝180°−34°−42°＝104°。','°','∠PCB');
  const hinge=(id,title,task,lo,hi,start,vertex,why,label,detail=null)=>movable(id,title,task,start,lo,hi,1,v=>{
    const [a,q]=vertex(v),z=fmt(180-a-q,4),k=Math.max(a,q,z),{P:[A,B,C]}=fit(tri(a,q));
    return [polygon([A,B,C])+ang(B,A,C,blue,17)+ang(A,B,C,jade,17)+ang(A,C,B,ochre,15)+labels([A,B,C],'BCA'),
      typeByAngle(k)+'三角形','∠B '+a+'°','∠C '+q+'°','∠A '+z+'°',
      '内角和 '+a+'°＋'+q+'°＋'+z+'°＝180°。'+(detail?detail(a,q,z):'最大角是 '+k+'°。')];
  },why,'°',label);
  const twoAngles=(id,task,a,q,why,extra=null)=>hinge(id,'两角已知，第三角如何变化？',task+' 保持一个角为 '+a+'°，把另一个角调到 '+q+'°。',Math.max(25,q-21),Math.min(140-a,q+21,105),q,x=>[a,x],why,'∠C',extra);
  const apex=(id,task,a,why,lo=40,hi=124)=>hinge(id,'顶角对半分给底角吗？',task+' 调到顶角 '+a+'°，再比较两个相等的底角。',lo,hi,a,x=>[(180-x)/2,(180-x)/2],why,'顶角',(_,q,z)=>'每个底角是 (180°−'+z+'°)÷2＝'+q+'°。');
  const baseAngle=(id,task,a,why)=>hinge(id,'两个相等的角怎样决定第三角？',task+' 让每个底角为 '+a+'°。',27,72,a,x=>[x,x],why,'底角');
  twoAngles('math.classify-a-triangle-after-reconstructing-its-covered-angle','三角形卡片的第三个角被遮住。',38,42,'180°−38°−42°＝100°。第三个角是钝角，所以卡片为钝角三角形。');
  twoAngles('math.bnu-four-lower-third-angle','沿路牌三角形外轮廓检查角度。',68,49,'180°−68°−49°＝63°。');
  twoAngles('math.bnu-five-upper-shards-match','两块角片取自同一个三角形。',40,70,'180°−40°−70°＝70°，第三块也标 70°。');
  twoAngles('math.bnu-eight-lower-angles','将第二个角移开再复原，比较两次第三角。',38,72,'第三角均为 180°−38°−72°＝70°，与三角形的大小无关。');
  apex('math.pep4b-combine','一个等腰三角形的顶角是钝角。',100,'两个底角相等，(180°−100°)÷2＝40°。');
  apex('math.isosceles-solve-angle-cases-when-vertex-role-is-unknown','等腰三角形的一个角是 104°。若它是底角，两个底角就已超过 180°。',104,'104° 必为顶角。其余两角各为 38°。');
  apex('math.bnu-eight-lower-split','等腰三角形有一个 110° 的角。两个底角不可能同时是钝角。',110,'110° 为顶角，其余两角各为 (180°−110°)÷2＝35°。');
  baseAngle('math.jj4a-poly-which','等腰三角形中固定两底角相等。',54,'180°−2×54°＝72°。');
  baseAngle('math.bnu-eight-lower-base','AB＝AC，∠B 与 ∠C 相等。',53,'∠A＝180°−53°−53°＝74°。');
  baseAngle('math.bnu-eight-lower-sixty','观察等腰三角形何时也是等边三角形。',60,'180°−60°−60°＝60°，三个角都为 60°。');
  baseAngle('math.classify-a-triangle-by-both-sides-and-angles','观察等腰和钝角两种分类能否同时成立。',40,'两个 40° 相等，另一个角是 100°。同时属于等腰三角形和钝角三角形。');
  baseAngle('math.triangle-classify-by-largest-interior-angle','观察直角和等腰两个条件。',45,'45°、45°、90° 构成等腰直角三角形。按角分是直角三角形，按边分是等腰三角形。');
  const angleTypes=(id,title,task,target,explain,maximal=false,mask=false)=>{
    const lo=maximal?60:65,hi=125;
    movable(id,title,task+' 图示以两个较小角相等为例。调节上方的角，观察何时跨过直角。',target,lo,hi,1,v=>{
      const z=(180-v)/2,{P:[A,B,C]}=fit(tri(z,z));
      return [polygon([A,B,C])+ang(A,C,B,v>90?ochre:blue,18)+(v===90?squareMark(A,C,B):'')+
        (mask?b(18,94,202,42,'#e9cf9d',4)+l(20,99,218,99,paper,1.4,'5 4'):ang(C,A,B)+ang(C,B,A)),
        '按角分类','上角 '+v+'°',v===90?'等于 90°':v>90?'大于 90°':'小于 90°',typeByAngle(v)+'三角形',
        v>90?'只要有一个角大于 90°，其余两角之和就小于 90°。':v===90?'上方是直角，其他两角都小于直角。':'图中最大角小于 90°，所以三个角都是锐角。'];
    },explain,'°','上角');
  };
  angleTypes('math.sh54-3a-classify-triangles-from-angle-counts','一个钝角和两个锐角怎样分类？','观察图中大于直角的那个角。',108,'有一个钝角的三角形叫钝角三角形。');
  angleTypes('math.sh54-3a-judge-a-triangle-from-partial-evidence','遮住两角，能确定三角形的类型吗？','纸条盖住底下的两个角，只留下一个钝角。',106,'即使看不到另两个角，只要露出的是钝角，就能确定为钝角三角形。',false,true);
  angleTypes('math.jj4a-poly-angle','最大的角还没有到直角','已知最大的角是 85°。',85,'最大角是 85°，其余角也都小于 90°。所以是锐角三角形。',true);
  angleTypes('math.triangle-hidden-angles','只知道一个角为一百零五度','观察露出的 105° 位于直角哪一侧。',105,'105° 大于直角。不论其余两角怎样分配，必为钝角三角形。',false,true);
  movable('math.sh54-3a-recognize-a-rotated-right-triangle','转过四分之一圈，直角还在吗？','拖动转角到 90°，看绿色小方角和两条直角边的位置。',0,0,90,5,v=>{
    const O=[120,78],P=[[-43,30],[43,30],[-43,-30]].map(q=>rotate(addV(O,q),O,-v));
    return [polygon(P)+squareMark(P[1],P[0],P[2],11)+mark(P[0],jade),'旋转 '+v+'°','直角 90°','边长不变','直角三角形','旋转改变图形的朝向，绿色小方角始终为 90°。'];
  },'转过四分之一圈是 90°，三角形各内角都保持不变，仍为直角三角形。','°','旋转');
  const angleShares=(id,weights,goal,why)=>{
    const total=weights.reduce((a,q)=>a+q),angles=weights.map(n=>180*n/total),{P:[A,B,C]}=fit(tri(angles[0],angles[1]));
    inspect(id,'一百八十度怎样按比例分配？','内角比 '+weights.join('∶')+'，一共 '+total+' 份。逐个选角，找出'+goal+'。',['角 A','角 B','角 C'],v=>{
      const pts=[A,B,C];return [polygon(pts)+ang(...corner(pts,v),ochre,20)+labels(pts,'ABC'),'每份 '+180/total+'°','取 '+weights[v]+' 份','∠'+'ABC'[v]+' '+angles[v]+'°','和 180°',
        '角度是份数乘每份的度数。当前为 '+weights[v]+'×'+180/total+'°＝'+angles[v]+'°。'];
    },why);
  };
  angleShares('math.triangle-angle-multiples',[1,2,3],'最小角','最小角占 1 份，共 6 份，所以 180°÷6＝30°。');
  angleShares('math.bnu-eight-lower-ratio',[2,3,5],'最大角','最大角占 5 份，共 10 份，所以 180°×5/10＝90°。');
  movable('math.jj4a-poly-puzzle','两个角怎样拼接成一个较大的角？','固定一块 30° 角片，转动另一块的外边，使它在公共边的另一侧张开 45°。',30,0,60,5,v=>{
    const O=[54,124],A=polar(O,133,0),B=polar(O,106,-30),C=polar(O,96,-30-v);
    return [polygon([A,O,B],sky,blue)+polygon([B,O,C],mint,jade)+ang(A,O,B,blue,44)+ang(B,O,C,jade,44)+mark(O),'同顶点拼角','蓝 30°','绿 '+v+'°','共 '+(30+v)+'°','两个角的内部没有重叠，公共边只作分界。'];
  },'这两个角紧挨在一起，度数相加得到 30°＋45°＝75°。','°','绿色角');
  movable('math.bnu-eight-lower-straight','沿平行线把两个底角移到顶角旁','底边在下方，过顶点的虚线与底边平行。固定 ∠B＝47°，把 ∠C 调到 61°。',54,35,77,1,v=>{
    const {P:[B,C,A]}=fit(tri(47,v),155,78,120,87),L=[23,A[1]],R=[216,A[1]];
    return [polygon([A,B,C])+seg(L,R,ink,1.4,'4 3')+ang(A,B,C,blue)+ang(B,C,A,jade)+ang(L,A,B,blue,22)+ang(C,A,R,jade,22)+ang(B,A,C,ochre)+named(A,'A')+named(B,'B',-9,9)+named(C,'C',9,9),
      '两侧相加','蓝 47°','绿 '+v+'°','共 '+(47+v)+'°','由平行线的内错角相等，底角可在顶点处找到相等的角。三角拼成平角。'];
  },'两侧角共 47°＋61°＝108°。顶角为 180°−108°＝72°。','°','∠C');
  movable('math.bnu-eight-lower-bisect','从顶角和中分出 ∠BAD','固定 ∠B＝46°，把 ∠C 调到 62°。蓝线 AD 按顶角平分线的定义作出。',57,36,78,1,v=>{
    const {P:[B,C,A]}=fit(tri(46,v)),D=mix(B,C,distance(A,B)/(distance(A,B)+distance(A,C)));
    return [polygon([A,B,C])+seg(A,D,blue)+ang(B,A,D,jade,18)+ang(D,A,C,ochre,18)+named(D,'D',0,12)+labels([A,B,C],'ABC'),
      '平分顶角','底角和 '+(46+v)+'°','∠A '+(134-v)+'°','∠BAD '+(134-v)/2+'°','顶角的一半等于 (180°−46°−'+v+'°)÷2。'];
  },'∠A＝72°，AD 平分 ∠A，所以 ∠BAD＝36°。','°','∠C');

  const rod=(A,B,c=blue)=>seg(A,B,ink,7)+seg(A,B,c,5)+mark(A,ink,2.5)+mark(B,ink,2.5);
  const frameRod=(id,title,task,why,brace=false)=>{
    const view=(v,k=0)=>{
      const a=brace&&k?90:v,O=[42,120],B=[159,120],D=polar(O,73.125,-a),C=polar(B,73.125,-a),path=[O,B,C,D],diag=distance(O,C)/14.625;
      return [r(4,i=>rod(path[i],path[(i+1)%4],i%2?teal:blue))+ang(B,O,D,ochre,23)+
        (brace&&k?rod(O,C,gold):seg(O,C,ochre,1.4,'4 3'))+labels(path,'ABCD'),
        '铰接框示例','长杆 8　短杆 5','夹角 '+a+'°','周长 26',
        'AC 长'+number(diag)+'。'+(brace&&k?'撑杆按直角状态的长度固定，两块三角形都不再变形。':'杆长始终不变，角度与对角线长度可以改变。')];
    };
    if(brace)add(id,title,task+' 先移动未固定的框，再把它复原到直角并装入 AC。',[R('未加撑杆时的角',50,100,70,'°',5),C('连接',['铰接框','加 AC 杆'])],(v,k)=>{
      const [art,h,a,c,s,msg]=view(v,k);return [board(h,a,c,s,art)+rail(0,v,50,100),msg,why];
    });
    else movable(id,title,task,90,50,100,5,v=>view(v),why,'°','夹角');
  };
  frameRod('math.jj4a-poly-brace','加一根支撑杆，要连哪两个角？','四边杆的端点能转动。','任选一对不相邻顶点，比如 A 与 C。装入对角线后分成 △ABC、△ACD。',true);
  frameRod('math.jj4a-poly-hinge','框推斜后，周长会不会变？','长杆为 8 厘米，短杆为 5 厘米。调节左下角，比较四条边与虚线对角线。','周长只与四条边有关，2×(8＋5)＝26 厘米。');
  frameRod('math.triangle-rigidity-under-fixed-side-lengths-and-diagonal-bracing','边长固定，四边形形状也固定吗？','例取两对等长硬杆。轻推一角，模拟没有对角撑的四边形。','四根杆都可保持原长，但夹角和对角线可改变，所以四边形框架可能变形。');

  const trace=(id,title,task,choices,why)=>inspect(id,title,task,choices.map(z=>z[0]),v=>{
    const [name,key,why]=choices[v],A=[51,117],B=[184,117],C=[113,33],D=[184,33],E=[51,33],L=[62,100],R=[172,100];
    const art={
      tri:polygon([A,B,C],mint,jade,4),arc:wire([A,C,B],blue,4)+p('M51 117Q115 62 184 117','none',ochre,4),
      pieces:seg(A,B,blue,4)+seg(C,L,blue,4)+seg(mix(C,R,.15),R,blue,4),
      open:wire([A,C,B,mix(A,B,.27)],blue,4),square:polygon([A,B,D,E],sky,blue,4),
      horizontal:r(3,j=>seg([45,43+34*j],[192,43+34*j],blue,5)),vertical:r(3,j=>seg([64+54*j,35],[64+54*j,120],blue,5)),
      line:r(3,j=>rod([39+52*j,79],[91+52*j,79],j%2?grass:pool))
    }[key];
    return [art,name,key==='arc'?'有曲边':key==='square'?'四条直边':'三条直边',['tri','arc','square'].includes(key)?'围住内部':'未围出区域',key==='tri'?'三角形':'再看条件',why];
  },why);
  trace('math.triangle-closed-three-straight-sides','三条线一定围成三角形吗？','选择一种摆法，看它有几条直边、有没有围出一块地方。',[
    ['接起来','tri','三个端点对接成封闭的三边形。'],['分开放','pieces','三条直边之间有缺口。'],['换弯边','arc','围住了内部，但只有两条直边。']],'要用三条直线段首尾相接，围出一个封闭的三边形。');
  trace('math.pep4b-frame','桥架里哪三根杆围成一个三角形？','把杆件简化成直线段。',[
    ['栏杆','horizontal','三根栏杆互相平行。'],['斜撑','tri','两根斜杆的上端重合，底端由桥面的一段连起来。'],['立柱','vertical','底端对齐，但没有相接。'],['桥面','line','三段共线，围不出内部。']],'两根斜杆和两底端之间的桥面线首尾相接，围成三角形。');
  trace('math.jj4a-poly-close','描线后怎样检查是否为三角形？','找出同时满足三条直边、首尾相接并围出内部的图案。',[
    ['弧线','arc','一条边是弯的。'],['折线','open','折线的起点和终点没有合上。'],['方框','square','四条边围成四边形。'],['合拢','tri','三条直边首尾相接，形成三角形。']],'缺一条直边、有缺口或多一条边，都不满足条件。');
  movable('math.track-a-sliding-top-vertex-through-triangle-trapezoid-and-parallelogram-cases','上面两个端点从重合到分开','下底有 6 格。拖动上方金点，把上底从 0 格拉到 2 格。',0,0,4,1,v=>{
    const A=[38,122],B=[200,122],D=[65,41],C=[65+27*v,41];
    return [r(7,i=>seg([38+i*27,34],[38+i*27,127],'#c2d9d5',1))+r(4,i=>seg([38,41+i*27],[200,41+i*27],'#c2d9d5',1))+
      polygon([A,B,C,D])+seg(A,B,blue,4)+(v?seg(C,D,jade,4):'')+mark(D)+handle(C,27),
      '下底 6 格','上底 '+v+' 格',v?'四个端点':'三个端点',v?'梯形':'三角形',
      v?'上、下底互相平行，且不等长，图形变成梯形。':'上面两个点重合，只剩三条边围出区域。'];
  },'初始是三角形。上底为 2 格时，只有一组对边平行，是梯形。',' 格','上底');

  // If the rods fail to close, draw both short ones end to end above the
  // long one. A flat configuration must never be filled as a triangle.
  const rodTrial=(a,q,z)=>{
    const [u,v,w]=[a,q,z].sort((x,y)=>x-y),gap=u+v-w,ok=gap>1e-8;
    const [P,Q,T]=ok?fit(sides(u,v,w),164,70,120,68).P:[[37,52],[201,52],[37+164*u/w,52]];
    const c=ok?jade:ochre,art=ok?polygon([P,Q,T])+rod(P,Q,blue)+rod(P,T,teal)+rod(T,Q,gold):
      rod(P,T,teal)+rod(T,[37+164*(u+v)/w,52],gold)+rod([37,86],[201,86],blue)+seg([37,60],[37,78],ink,1,'2 2')+seg([201,60],[201,78],ink,1,'2 2');
    return [art+txt(119,132,u+' ＋ '+v+'　'+rel(u+v,w)+'　'+w,183,c,16),'短边和 '+fmt(u+v),'最长边 '+w,gap>0?'多 '+fmt(gap):gap<0?'缺 '+fmt(-gap):'恰好一样',ok?'能围合':gap<0?'无法接上':'三点共线',
      '三边为 '+[a,q,z].join('、')+'。'+(ok?'能围出三角形。':gap<0?'两条短边沿直线摆放也达不到最长边的另一端。':'两个短杆只能在同一条直线上接上，围不出内部。')];
  };
  const third=(id,title,task,a,q,start,lo,hi,why)=>movable(id,title,task+' 拖动第三根的长度，注意恰好相等的临界位置。',start,lo,hi,1,v=>rodTrial(a,q,v),why,'','第三根');
  third('math.pep4b-rods','四、六和十恰好排成什么？','固定 4 厘米与 6 厘米，比较第三根为 9、10、11 厘米的情形。',4,6,10,1,12,'4＋6＝10，两根短棒只能与长棒排在一条线上。');
  third('math.triangle-inequality-check','只差一厘米会改变围合结果吗？','固定 4 厘米和 6 厘米。把第三根依次调成 9 厘米和 10 厘米。',4,6,9,2,11,'第三根为 10 厘米时 4＋6＝10，不能组成三角形。');
  third('math.smallest-stick-extension','第三根整厘米小棒最短要多长？','已有 4 厘米和 9 厘米的两根小棒，从 5 厘米开始往上试。',4,9,5,1,14,'第三边必须大于 9−4＝5 且小于 9＋4＝13。整厘米中最短是 6 厘米。');
  third('math.triangle-third-side-open-interval-and-whole-lengths','第三边 x 能取到两端吗？','两边为 5 和 9，试选整数长度。',5,9,4,1,16,'第三边大于两边之差、小于两边之和，所以 4＜x＜14。界内的非整数同样允许。');
  third('math.triangle-straight-boundary','两根短棒拉直才能碰到端点','原有三根细棒为 2、5、7 厘米。保持前两根不变。',2,5,7,1,9,'2＋5＝7，三点共线，不能围成三角形。');
  const rodChoices=(id,title,task,choices,why)=>inspect(id,title,task,choices.map(x=>x.join('·')),v=>rodTrial(...choices[v]),why);
  rodChoices('math.jj4a-poly-limit','哪组三根小棒能围住一块地方？','选择不同的三根小棒，数字的单位都是厘米。',[[2,4,7],[3,4,6],[2,5,7],[3,3,8]],'只有 3、4、6 满足短边之和大于最长边。');
  rodChoices('math.isosceles-side-and-perimeter-case-split-with-feasibility','等腰三角形中哪条能作腰？','两种长度为 4 和 9。设两腰都为 4，再试都为 9。',[[4,4,9],[9,9,4]],'4＋4＜9，腰不能为 4。腰为 9 时，9＋4＞9，可以围合。');
  rodChoices('math.test-both-base-and-leg-roles-for-one-sided-isosceles-perimeter-data','周长相同且有六厘米的边，还要检查什么？','三个选项的周长都是 24 厘米。先检查能否围合，再检查是否有两条相等的边。',[[6,6,12],[6,9,9],[6,8,10]],'6、6、12 三点共线。6、8、10 没有相等的边。只有 6、9、9 同时满足两个条件。');
  rodChoices('math.bnu-eight-lower-cases','五和十二，哪条边要出现两次？','分别尝试第三边为 5 或 12，保证有一对等长边。',[[5,5,12],[5,12,12]],'5＋5＜12，只能再选 12，得到 5、12、12。');
  const difference=(id,title,task,a,q,unitName,why)=>movable(id,title,task+' 从同一起点向右量，黄点沿绿色路线的展开长度移动。',q,0,a,1,v=>{
    const scale=161/a,u=39+scale*v,x=39+scale*q;
    return [seg([39,48],[200,48],jade,6)+seg([39,96],[x,96],blue,6)+seg([x,34],[x,111],ink,1.5,'3 3')+
      seg([u,48],[u,96],ochre,1.8)+handle([u,48],scale)+note(39,123,'O')+note(x,123,'Q')+note(200,26,'P'),
      '同一起点','绿色 '+a+unitName,'蓝色 '+q+unitName,'与 Q 差 '+sign(v-q),
      '黄点已走 '+v+unitName+'。'+(v===a?'到达 P，超过 Q 的部分长 '+(a-q)+unitName+'。':'继续到 P 观察两条路线的长度差。')];
  },why,unitName,'展开长度');
  difference('math.read-the-overhang-in-a-two-side-triangle-comparison','接量两条边后超过多少？','OP 是两边之和 13 厘米，OQ 为第三边 10 厘米。',13,10,'厘米','13−10＝3 厘米。');
  difference('math.jj4a-poly-detour','走两条短边还是直接走？','三角形步道三边长 6、8、10 米。绿色为 6＋8 米，蓝色为 10 米。',14,10,'米','两条短边合计 14 米，比最长边多走 4 米。');
  difference('math.compare-detour-to-direct-edge-in-a-triangle','经乙站绕行多远？','从甲经乙到丙共 13 千米，直达丙共 9 千米。把两条路分别接量为 OP、OQ。',13,9,'千米','沿两条边的绕行多走 13−9＝4 千米。');
  const outline=(id,title,task,a,q,z,letters,why,details)=>inspect(id,title,task,['左侧边','右侧边','底边'],i=>{
    const {P:[A,B,C]}=fit(sides(a,q,z)),pairs=[[A,C],[C,B],[B,A]],values=[a,q,z],u=values.slice(0,i+1).reduce((s,k)=>s+k);
    return [polygon([A,B,C])+r(i+1,j=>seg(...pairs[j],j===i?ochre:jade,4))+labels([A,B,C],letters)+(a===q?tick(A,C)+tick(B,C):''),
      '沿边接量','当前 '+values[i],'累计 '+u,'总长 '+(a+q+z),details[i]];
  },why);
  outline('math.triangle-classify-by-side-equalities','哪两条边的长度完全相同？','按图形边长依次量取，单位为厘米。',5,5,7,'BCA','5、5、7 中有两条边等长，所以它是等腰三角形。',['左边长 5 厘米。','右边也长 5 厘米，两侧刻痕相同。','底边长 7 厘米，与两腰不同。']);
  outline('math.jj4a-pa-triangle-border','描完三角旗一整圈','从左下角开始沿旗边描线，三条边为 18、23、25 厘米。',18,23,25,'BCA','三边之和是 18＋23＋25＝66 厘米。',['沿左边到达顶点。','两段合计 41 厘米。','回到起点，共 66 厘米。']);
  outline('math.bnu-eight-lower-converse','相等的角分别对哪一条边？','∠A＝∠C，AB＝7，AC＝10。沿 AB、BC、CA 顺次接量。',7,7,10,'ACB','∠A＝∠C，故 BC＝AB＝7。周长 7＋7＋10＝24。',['∠C 的对边 AB 长 7。','∠A 的对边 BC 与 AB 等长。','最后加上底边 CA 的长度。']);
  const constructSSS=(id,title,task,u,v,z,letters,why)=>inspect(id,title,task+' 依次描出两弧，再连接交点。',['第一弧','第二弧','连交点'],i=>{
    const {s,P:[A,B,C]}=fit(sides(u,v,z),124,72,118,88),alph=(P)=>degrees(Math.atan2(C[1]-P[1],C[0]-P[0])),delta=w=>Math.min(20,1000/(s*w));
    return [seg(A,B,ink,3)+arcPath(A,u*s,alph(A)-delta(u),alph(A)+delta(u),jade)+seg(A,C,jade,1.7,'4 3')+
      (i>0?arcPath(B,v*s,alph(B)-delta(v),alph(B)+delta(v),blue)+seg(B,C,blue,1.7,'4 3'):'')+
      (i>1?polygon([A,B,C]):'')+named(A,letters[0],0,12)+named(B,letters[1],0,12)+(i?named(C,letters[2],0,-13):''),
      '定长作图',letters[0]+' 为心 '+u,i?letters[1]+' 为心 '+v:'待画第二弧',i===2?'两弧交点':'底边 '+z,
      ['从左端点量取半径 '+u+'。虚线表示圆规当前的一个方向。','从右端点量取半径 '+v+'。上方交点同时满足两条距离要求。','连接交点，底边两侧还可得到互为镜像的两个全等三角形。'][i]];
  },why);
  constructSSS('math.bnu-five-upper-intersect-arcs','多大的圆规开口能画出等边旗？','MN 已画好，长 6 厘米，另两边也各长 6 厘米。',6,6,6,'MNP','以 M、N 为圆心，两个半径都取 6 厘米。');
  constructSSS('math.bnu-five-upper-arc-span','底边用掉了哪一段样长？','三边为 4、5、7 厘米，已画了长 5 厘米的底边。',4,7,5,'ABC','剩余的两个半径分别取 4 厘米与 7 厘米。图中在左边用 4 厘米，右边用 7 厘米。');
  constructSSS('math.construct-triangle-with-compass-intersect-two-circles-for-three-sides','到 A 与 B 的距离如何同时满足？','要使 AC＝5、BC＝7。图中取 AB＝8 示意。',5,7,8,'ABC','以 A 为圆心作半径 5 的弧，以 B 为圆心作半径 7 的弧。两弧相交时取交点 C。');
  movable('math.construct-triangle-by-copying-included-angle-or-endpoint-angles','两条边应放在已知角的哪一侧？','固定 AB＝4、AC＝6。先把 ∠BAC 调到 50°，再看两条射线上离 A 为 4 和 6 的点。',37,22,85,1,v=>{
    const A=[47,125],B=[115,125],C=polar(A,102,-v);
    return [polygon([A,B,C])+seg(A,B,blue,4)+seg(A,C,jade,4)+ang(B,A,C,ochre,21)+named(A,'A',-11,7)+named(B,'B',8,9)+named(C,'C',13,0),
      '两边及夹角','蓝 AB＝4','绿 AC＝6','∠A '+v+'°','AB 与 AC 从同一点 A 出发，角样必须夹在两条给定边之间。'];
  },'作 ∠BAC＝50°，从 A 在两边分别截取 AB＝4、AC＝6，连接 BC。','°','∠BAC');
  movable('math.preserve-a-three-strut-frame-under-pinned-corners','三根定长杆接好，转动后形状会变吗？','三根定长杆首尾相接。转动整个三角架，比较转动前后的边。图中取边长 3、4、5 示意。',0,0,180,5,v=>{
    const O=[118,76],src=[[78,106],[158,106],[78,46]],u=src.map(P=>rotate(P,O,v));
    return [polygon(src,sky,'#b1c7da')+r(3,j=>rod(u[j],u[(j+1)%3],[teal,blue,gold][j]))+squareMark(u[1],u[0],u[2]),
      '三边保持','绿色 4','蓝色 5','黄色 3','转动改变了朝向。固定一边后，第三点由另外两条边的长度确定，镜像也全等。'];
  },'三条边分别相等的两个三角形全等。杆不弯曲、接点不滑动，不能只改变形状而保持三边长。','°','整体转动');

  const opposite=(id,task,letters,values,init,why)=>inspect(id,'从一个角找正对的边',task,Array.from(letters,s=>'∠'+s),v=>{
    const [P,Q,T]=fit(sides(values[1],values[0],values[2])).P,arr=[P,Q,T],A=arr[(v+1)%3],B=arr[(v+2)%3],X=arr[v],edge=letters[(v+1)%3]+letters[(v+2)%3];
    return [polygon(arr)+seg(A,B,blue,4)+ang(A,X,B,ochre,20)+seg(X,mix(A,B),ochre,1.3,'3 3')+labels(arr,letters),
      '∠'+letters[v],'对边 '+edge,'边长 '+values[v],'角约 '+fmt(measure(A,X,B),1)+'°',
      '与顶点 '+letters[v]+' 不相接的蓝色边是 '+edge+'。角度读数来自所示图形。'];
  },why,init);
  opposite('math.triangle-name-opposite-side-and-angle-from-vertex','选择 ∠Q，检查哪条边不与 Q 相接。边长只供示意。','PQR',[6,5,7],0,'∠Q 的两边经过 P 与 R，正对的边是 PR。');
  opposite('math.compare-triangle-sides-and-opposite-angles-within-one-triangle','△ABC 的 AB＝6，BC＝8，CA＝7。比较最长边对应的角。','ABC',[8,7,6],1,'同一三角形中大边对大角。BC 最长，所以 ∠A 最大。');

  movable('math.triangle-classify-by-equal-sides-with-inclusive-equilateral-case','图纸转动，等腰三角形的顶角也换人吗？','AB＝AC，BC 不等于腰长。转到 B 在图中最高时，观察两腰交点。',0,0,180,5,v=>{
    const O=[117,77],pts=[[117,31],[84,107],[150,107]].map(P=>rotate(P,O,v)),[A,B,C]=pts;
    return [polygon(pts)+seg(A,B,jade,3)+seg(A,C,jade,3)+ang(B,A,C,ochre,18)+labels(pts,'ABC'),
      'AB＝AC','旋转 '+v+'°','公共顶点 A','顶角 ∠A','视觉上的最高点'+(B[1]<A[1]&&B[1]<C[1]?'为 B。':'随转动而变化。')+'两条绿色边始终在 A 相交。'];
  },'顶角在两条相等的腰之间，所以 ∠BAC 是顶角，与图纸朝向无关。','°','旋转');
  const isoShape=(v,x=120,y=123,w=70)=>{
    const A=[x,y-v],B=[x-w,y],C=[x+w,y],D=[x,y],M=mix(A,C),N=mix(A,B);
    return {A,B,C,D,M,N,art:polygon([A,B,C])+tick(A,B)+tick(A,C)};
  };
  const isoLine=(id,title,task,letters,why,detail,mid='D')=>movable(id,title,task+' 上下拖动顶点，底边和中点都保持固定。',7,4,10,1,v=>{
    const {A,B,C,D,art}=isoShape(10*v),L=distance(A,B)/10;
    return [art+seg(A,D,blue)+squareMark(A,D,C)+tick(B,D,2,blue)+tick(C,D,2,blue)+ang(B,A,D,ochre)+ang(D,A,C,ochre)+
      labels([A,B,C],letters)+named(D,mid,0,12)+pointer(A,10),
      '底边 14','两侧长 '+fmt(L),'高 '+v,'顶角约 '+fmt(2*atan(7/v),1)+'°',detail+'图中边长、角度为示例读数，非整数最多保留两位小数。'];
  },why,'','图示高度');
  isoLine('math.isosceles-apex-to-base-median-height-bisector-coincide','顶点到底边中点，哪三条线重合？','已知 AB＝AC，D 是 BC 中点。','ABC','AD 是中线，也是底边 BC 上的高、∠BAC 的角平分线。','△ABD 与 △ACD 由三边对应相等而全等。');
  isoLine('math.recover-isosceles-sides-from-two-cevian-conditions','中点和垂直放在一起说明了什么？','D 在 BC 的中点，AD 垂直于 BC。','ABC','线段垂直平分线上的点到两个端点距离相等，所以 AB＝AC。','AD 在 BC 的垂直平分线上。');
  isoLine('math.construct-isosceles-triangle-from-base-and-positive-height','第三点可以在哪里移动？','固定 AB，把 C 放在 AB 的垂直平分线上。','CAB','C 到 A、B 等距，当且仅当 C 在 AB 的垂直平分线上。组成三角形还要排除中点本身。','蓝色直线上的 C 到两端等距，图中显示上方的一段。','M');
  movable('math.isosceles-triangle-equal-base-angles-by-congruent-halves','从两条相等的边读出哪两个角相等','让 PQ 和 PR 始终同长。调节高度，比较 Q 与 R 处的角。',6,4,10,1,v=>{
    const {A,B,C,art}=isoShape(10*v),a=fmt(atan(v/7),1);
    return [art+ang(A,B,C,blue,23)+ang(B,C,A,blue,23)+labels([A,B,C],'PQR')+pointer(A,10),'PQ＝PR','∠Q 约 '+a+'°','∠R 约 '+a+'°','两角相等','PR 对 ∠Q，PQ 对 ∠R。等边对等角。'];
  },'PQ＝PR，所以 ∠PQR＝∠PRQ。','','图示高度');
  const medianPair=(id,task,names,why,fixed=false)=>movable(id,'两条从底边端点出发的中线一样长吗？',task+' 拖动顶点改变形状，观察两条中线的对称性。',7,4,10,1,v=>{
    const {A,B,C,M,N,art}=isoShape(10*v),q=distance(B,M),words=['B'+names[0],'C'+names[1]],num=fixed?9:fmt(q/10);
    return [art+seg(B,M,blue)+seg(C,N,jade)+named(M,names[0],12,-4)+named(N,names[1],-12,-4)+labels([A,B,C],'ABC')+pointer(A,10),
      '中线对称',words[0]+' '+num,words[1]+' '+num,'长度相等',
      'AB＝AC，相应中点也互为镜像。'+(fixed?'每次按 '+words[0]+'＝9 标定长度，图上缩放比例随之变化。':'示例将底边设为 14，读数保留两位小数。')];
  },why,'','图示高度');
  medianPair('math.transfer-isosceles-axis-symmetry-to-corresponding-side-cevians','AB＝AC，M、N 分别为 AC、AB 的中点。','MN','BM 与 CN 关于过顶点的对称轴互为镜像，所以 BM＝CN。');
  medianPair('math.bnu-eight-lower-medians','AB＝AC，D、E 分别为 AC、AB 中点，BD＝9。','DE','等腰三角形两腰上的中线相等，所以 CE＝BD＝9。',true);
  movable('math.prove-equilateral-from-equal-angles-or-isosceles-with-one-sixty','三个角相等时，三条边有何关系？','保持三个角相等，只调节整体大小。',7,3,10,1,v=>{
    const {A,B,C,art}=isoShape(6*Math.sqrt(3)*v,120,126,6*v);
    return [art+tick(B,C)+ang(B,A,C)+ang(A,B,C)+ang(B,C,A)+labels([A,B,C],'ABC'),'三角均等','各为 60°','三边各 '+v,'等边三角形','每个角都是 180°÷3＝60°。角相等，它们的对边就相等。'];
  },'三个角相等，推出 AB＝BC＝CA，故是等边三角形。','','示例边长');
  movable('math.test-horizontal-alignment-with-a-symmetric-triangle-and-plumb-line','连接底边中点后，顶角分成哪两份？','AB＝AC，D 为 BC 中点。将顶角调至 76°，读出两侧角度。',65,48,112,1,v=>{
    const {P:[B,C,A]}=fit(tri(90-v/2,90-v/2)),D=mix(B,C);
    return [polygon([A,B,C])+seg(A,D,blue)+ang(B,A,D,ochre,20)+ang(D,A,C,jade,20)+tick(B,D)+tick(D,C)+labels([A,B,C],'ABC')+named(D,'D',0,12),
      '∠A '+v+'°','∠BAD '+v/2+'°','∠DAC '+v/2+'°','两份相等','等腰三角形顶点到底边中点的线段平分顶角。'];
  },'每一半是 76°÷2＝38°。','°','顶角');
  movable('math.bnu-eight-lower-contradiction','要反证两边相等，应先考虑哪些情况？','沿水平线移动顶点 A，看看 AB 与 AC 不相等时可以有几个方向。',0,-3,3,1,v=>{
    const A=[119+v*13,36],B=[41,119],C=[197,119],u=distance(A,B),z=distance(A,C);
    return [polygon([A,B,C])+seg(A,B,blue,3)+seg(A,C,jade,3)+labels([A,B,C],'ABC')+handle(A,13),
      '目标 AB＝AC','AB '+rel(u,z)+' AC','反设 AB≠AC',v?'属于反设':'不属于反设','图中示例只展示反设可能包含的两种情形。还须结合题设导出矛盾才能完成证明。'];
  },'等式的否定是 AB≠AC，包含 AB＞AC 和 AB＜AC 两种情况。','','顶点横移');
  movable('math.nested-isosceles-equal-angle-strips','内外两层等腰三角形怎样相减？','AB＝AC，PB＝PC，P 在内部。保持 ∠ABC＝62°，调节 ∠PCB 到 39°。',29,17,49,1,v=>{
    const {A,B,C,D,art}=isoShape(52*tan(62),120,121,52),P=[120,121-52*tan(v)];
    return [art+polygon([P,B,C],sky,blue)+ang(A,B,P,ochre,24)+ang(P,B,C,blue,19)+ang(P,C,B,blue,19)+labels([A,B,C],'ABC')+named(P,'P',12,-6),
      '∠ABC 62°','∠PBC '+v+'°','∠PCB '+v+'°','∠ABP '+(62-v)+'°','两个蓝色底角相等，外层底角减去蓝色部分就得到橙色部分。'];
  },'PB＝PC，所以 ∠PBC＝∠PCB＝39°。∠ABP＝62°−39°＝23°。','°','∠PCB');

  movable('math.find-rectangle-side-diagonal-angles-from-the-central-angle-with-isosceles-triangles','矩形对角线截出的三角形是什么形状？','ABCD 为矩形，对角线交于 O。将 ∠AOB 调到 80°。',70,45,118,1,v=>{
    const O=[120,78],a=58*sin(v/2),h=58*cos(v/2),A=[120-a,78+h],B=[120+a,78+h],C=[120+a,78-h],D=[120-a,78-h];
    return [polygon([A,B,C,D],sky)+polygon([A,B,O])+seg(A,C)+seg(B,D)+tick(A,O)+tick(B,O)+ang(B,O,A,blue)+ang(B,A,O,ochre)+
      labels([A,B,C,D],'ABCD')+named(O,'O',0,-11),'OA＝OB','∠AOB '+v+'°','∠OAB '+(180-v)/2+'°','两底角相等','矩形对角线相等且互相平分，OA、OB 是两条对角线的一半。'];
  },'△AOB 为等腰三角形，∠OAB＝(180°−80°)÷2＝50°。','°','∠AOB');
  const diamond=(id,title,task,angle,bisect,why)=>movable(id,title,task,angle,54,122,1,v=>{
    const h=57*cos(v/2),u=57*sin(v/2),A=[120,78-h],B=[120-u,78],C=[120,78+h],D=[120+u,78];
    return [polygon([A,B,C,D])+(bisect?seg(A,C,blue)+ang(B,A,C,ochre,18)+ang(C,A,D,jade,18):polygon([A,B,D],mint,jade)+seg(B,D,blue,4))+
      tick(A,B)+tick(A,D)+labels([A,B,C,D],'ABCD'),'菱形 ABCD','∠A '+v+'°',bisect?'∠BAC '+v/2+'°':'AB＝AD',bisect?'∠CAD '+v/2+'°':'底边 BD',
      bisect?'AC 经过顶点 A，对角线两边的两个角相等。':'只看 △ABD，相等的两边 AB 与 AD 是腰，对着顶角 A 的边是 BD。'];
  },why,'°','∠A');
  diamond('math.prove-rhombus-diagonals-perpendicular-from-an-isosceles-triangle-median','菱形里哪条对角线是三角形的底？','选择 △ABD，拖动 ∠A 看蓝线与顶点 A 的位置关系。',78,false,'AB＝AD，所以把 BD 作为 △ABD 的底边。');
  diamond('math.use-rhombus-diagonals-to-bisect-their-endpoint-angles-with-correct-labels','菱形对角线怎样分角？','将 ∠A 调到 104°，观察过 A 的对角线 AC。',94,true,'菱形的对角线平分对应的一组对角，∠BAC＝104°÷2＝52°。');
  movable('math.bound-a-convex-quadrilateral-diagonal-sum-using-triangle-inequalities','直接连接还是经 B 转弯？','凸四边形 ABCD 中，连接 AC。拖动 B，比较 AB＋BC 和 AC。',5,2,7,1,v=>{
    const A=[44,92],B=[120,92-v*9],C=[196,92],D=[120,124],route=(distance(A,B)+distance(B,C))/19;
    return [polygon([A,B,C,D])+wire([A,B,C],blue,3)+seg(A,C,jade,3)+labels([A,B,C,D],'ABCD')+pointer(B,9),
      '示例 AC＝8','绕行约 '+fmt(route),'直达 8','绕行较长','A、B、C 不共线。蓝色折线与绿色线段起点、终点相同。'];
  },'△ABC 的两边之和大于第三边，因此 AB＋BC＞AC。','','B 离开 AC 的格数');
  inspect('math.bound-a-pair-of-opposite-sides-by-the-crossing-paths','两组对角线片段怎样补齐？','凸四边形两条对角线交于 O。分别看上下两块，最后将同色线段合并。',['上三角','下三角','拼回'],v=>{
    const A=[56,33],B=[172,33],C=[201,121],D=[38,121],O=intersection(A,C,B,D);
    return [polygon([A,B,C,D])+seg(A,C,ink,1)+seg(B,D,ink,1)+(v===1?'':polygon([A,B,O],sky,blue)+seg(A,O,jade,3))+
      (v===0?'':polygon([C,D,O],sky,blue)+seg(C,O,jade,3))+labels([A,B,C,D],'ABCD')+named(O,'O',0,-13),
      ['△AOB','△COD','合并两式'][v],['AO＋BO','CO＋DO','AC＋BD'][v],'大于',['AB','CD','AB＋CD'][v],
      ['用 △AOB 的两边和大于第三边。','CO 与 DO 补齐了两条对角线各自的另一段。','AO＋CO＝AC，BO＋DO＝BD。两个严格不等式同向相加。'][v]];
  },'还要用 CO＋DO＞CD。与 AO＋BO＞AB 相加得到 AC＋BD＞AB＋CD。');
  movable('math.derive-strict-domain-from-geometry-nondegeneracy','两边等宽切去后，还剩多宽？','板宽 10 厘米，沿两侧各切去 x 厘米。比较 x＝0 和 x＝5 的端点情形。',2,0,5,.5,v=>{
    const w=17*v;
    return [b(34,38,170,80,ivory,2,ink,1.7)+b(34,39,w,78,warm,0)+b(204-w,39,w,78,warm,0)+b(34+w,39,170-2*w,78,teal,0)+
      handle([34+w,78],17),'原宽 10','各切 '+v,'剩 '+(10-2*v),v>0&&v<5?'条件均满足':'有条件不符',
      !v?'没有切去任何部分。':v===5?'两侧刚好相接，中间宽度为零。':'切去了正宽的部分，中间仍有正宽。'];
  },'必须 x＞0 且 10−2x＞0，得到 0＜x＜5。',' 厘米','每边切去');
  movable('math.derive-a-regular-octagon-by-equating-cut-edges-with-remaining-square-edges','原直边两端各损失多少？','取边长 L＝10 示意。正方形每个角沿两条邻边各量 x 后直线剪去。调整 x。',2,0,5,.5,v=>{
    const corners=[[69,28],[169,28],[169,128],[69,128]],pts=corners.flatMap((P,i)=>[mix(P,corners[(i+1)%4],v/10),mix(P,corners[(i+1)%4],1-v/10)]);
    return [polygon(corners,warm,ochre,1.5)+polygon(pts,mint)+seg(pts[0],pts[1],blue,5)+handle(pts[0],10),
      '示例 L＝10','每端去 '+v,'蓝段 '+(10-2*v),'L−2x','同一条原边有两个端点，每个端点都切去长度 x。新出现的斜边另计。'];
  },'每条原边剩余 L−2x，需满足 0≤x≤L/2。若要保留正长直边并切去角，则 0＜x＜L/2。','','每端 x');
  movable('math.convert-forward-and-reverse-bearings-to-the-interior-angles-of-a-survey-triangle','两条方位射线在东侧夹多少度？','从 A 看 B 在北偏东 35°，C 在南偏东 25°。调整南偏东的角度。',35,15,65,1,v=>{
    const A=[87,78],N=[87,20],S=[87,136],B=polar(A,59,-55),C=polar(A,58,90-v);
    return [seg(N,S,ink,1.4,'4 3')+note(65,31,'北')+note(65,135,'南')+seg(A,B,blue,3)+seg(A,C,jade,3)+ang(N,A,B,blue,32)+
      ang(B,A,C,ochre,23)+ang(C,A,S,jade,35)+named(A,'A',-14,0)+named(B,'B',13,0)+named(C,'C',13,0),
      '东侧平角','北偏东 35°','南偏东 '+v+'°','内角 '+(145-v)+'°','从正北沿东侧转到正南为 180°。中间橙色角等于平角减去两个方位角。'];
  },'∠BAC＝180°−35°−25°＝120°。','°','南偏东');
  inspect('math.count-equilateral-loops-in-a-spatial-equal-rod-frame-with-shared-edges','正四面体有几个三条棱围成的面？','示意投影中有四个顶点。每次排除一个顶点，用余下三个顶点连出一个三角形。',['去 A','去 B','去 C','去 D'],v=>{
    const pts=[[41,116],[199,116],[116,31],[122,87]],tri=pts.filter((_,j)=>v!==j),letters=Array.from('ABCD').filter((_,j)=>v!==j).join('');
    return [polygon(pts.slice(0,3),sky)+r(3,j=>seg(pts[j],pts[3],ink,1.7,'4 3'))+polygon(tri,'#b0e2d3b3',jade,3)+labels(pts.slice(0,3),'ABC')+named(pts[3],'D',13,-3),
      '四面体投影','不取 '+'ABCD'[v],'面 '+letters,'三条棱','三角形 '+letters+' 用了三个顶点，恰好对应一个面。投影中的长度不表示棱长。'];
  },'任选三个顶点都能围成一个面，等价于从四个顶点中排除一个，共 4 个。');
  movable('math.locate-a-moving-ray-point-from-the-order-of-base-end-angles','射线 AC 上的 P 在 C 的哪一侧？','∠ABC＝45°。沿从 BA 朝 BC 的方向增加 ∠ABP，观察它为 30°、45° 或更大时 P 在哪里。',22,10,55,1,v=>{
    const B=[40,108],A=[112,36],C=[184,108],P=intersection(A,C,B,polar(B,100,v-45));
    return [polygon([A,B,C])+arrow(A,[212,136])+seg(B,P,blue,2.5)+ang(A,B,P,ochre,24)+named(A,'A',0,-12)+named(B,'B',-9,9)+
      named(C,v===45?'P=C':'C',0,13)+(v===45?'':named(P,'P',10,-10)),
      '∠ABC 45°','∠ABP '+v+'°',v<45?'射线在角内':v===45?'射线重合':'经过 BC 外侧',v<45?'P 在线段内':v===45?'P＝C':'P 越过 C',
      'P 从 A 沿 AC 方向移动，BP 由 BA 向 BC 转动。图中选一个符合题设的三角形。'];
  },'30°＜45°。在射线 AC 上，P 只能在线段 AC 内部，不能与 C 重合，也没有越过 C。','°','∠ABP');
  movable('math.transfer-a-length-equality-from-congruent-right-isosceles-pairs-into-a-square-sum-proof','两个直角等腰三角形怎样接出平方和？','取 DE＝10，向右拖 A。保持 △ACB、△ECD 在 C 处直角且等腰，观察蓝色的 AE 与 BD。',3,2,7,1,v=>{
    const A=[72+12*v,126],D=[72,126],E=[192,126],C=[132,66],B=[72,126-12*(10-v)];
    return [polygon([C,E,D],sky)+polygon([A,C,B],'#bbe6cd88',jade)+seg(A,B,ink,2)+seg(A,E,blue,3)+seg(B,D,blue,3)+
      squareMark(B,D,E)+squareMark(A,C,B,7)+named(B,'B',-12,0)+named(C,'C',9,-10)+named(A,'A',0,12)+named(D,'D',0,12)+named(E,'E',0,12)+handle(A,12),
      'AE＝BD＝'+(10-v),'AD＝'+v,'AE²＋AD²','＝'+(v*v+(10-v)**2),
      '图中 AC²＝'+((5-v)**2+25)+'。绕 C 将 AE 转四分之一圈与 BD 重合，因此 BD 垂直 DE。'];
  },'由 CA＝CB、CE＝CD 和夹角相等，△ACE≌△BCD，得 AE＝BD、BD⊥DE。所以 AE²＋AD²＝BD²＋AD²＝AB²＝2AC²。','','AD');

  const glide=(id,title,task,base,h,start,letters,why)=>movable(id,title,task+' 左右拖动顶点，虚线分别表示与底边平行的轨迹和底边所在直线。',start,-4,base+4,1,v=>{
    const [a,b1,c]=letters,s=180/(base+8),B=[119-base*s/2,119],C=[119+base*s/2,119],H=[B[0]+v*s,119],A=[H[0],119-h*s];
    return [seg([22,A[1]],[215,A[1]],blue,1.2,'4 4')+seg([22,119],[215,119],ink,1.3,'3 3')+
      polygon([A,B,C])+seg(B,C,blue,3)+seg(A,H,jade,2.4)+squareMark(A,H,v<base?C:B)+mark(H,jade)+named(A,a,0,-13)+
      named(B,b1,0,12)+named(C,c,0,12)+handle(A,s),
      b1+c+'＝'+base,'高 '+h,'面积 '+base*h/2,v<0?b1+' 的外侧':v>base?c+' 的外侧':v===0||v===base?'垂足在端点':'垂足在内部',
      '垂足是绿色线段的下端。当前底与高的乘积为 '+base*h+'，三角形面积为 '+base*h/2+'。'];
  },why,'','垂足相对左端');
  glide('math.triangle-altitude-perpendicular-to-full-opposite-support-line','垂足落在 C 的外侧，还能作高吗？','示例取 BC＝8，A 到直线 BC 的距离为 5。绿色线段是 AH。',8,5,10,'ABC','高量到的是底边所在直线。即使 H 在 C 的外侧，AH⊥BC，所以 AH 仍是 BC 边上的高。');
  glide('math.compare-triangle-areas-by-sliding-the-apex-along-a-line-parallel-to-a-fixed-base','顶点在平行线上移动，面积会变吗？','底边 PQ＝12 厘米，两线相距 5 厘米。让 X 移到正上方和外侧。',12,5,4,'XPQ','无论 X 在这条平行线的何处，高都是 5 厘米，面积恒为 12×5÷2＝30 平方厘米。');
  glide('math.bnu-eight-lower-altitude','把 ∠B 拉成钝角，垂足到了哪里？','以 BC＝8、高为 5 示意。让 A 的水平位置落到 B 的左侧。',8,5,-3,'ABC','∠B 为钝角时，垂足落在 BC 经过 B 的延长线上，位于 B 的外侧。');
  movable('math.bnu-eight-upper-midpoint','底边跨过原点，长度怎样量？','底边两端 (−6,0)、(6,0)。沿纵轴把顶点移到 (0,5)。',7,1,8,1,v=>{
    const A=[119,121-12*v],B=[47,121],C=[191,121],D=[119,121];
    return [seg([25,121],[214,121],ink,1.4)+seg([119,21],[119,131],ink,1.4)+polygon([A,B,C])+seg(A,D,jade,3)+squareMark(A,D,C)+
      mark(B)+mark(C)+pointer(A,12)+note(47,139,'−6')+note(191,139,6)+note(119,139,0),
      '底长 12','顶点 (0,'+v+')','高 '+v,'面积 '+6*v,'底边长度为 6−(−6)＝12。顶点到横轴的距离为 '+v+'。'];
  },'面积＝12×5÷2＝30 平方单位。','','纵坐标');
  inspect('math.altitude-concurrence-location','三条高在哪里相遇？','△ABC 的 ∠C＝90°，另外两角为 32°、58°。逐条点亮底边对应的高。',['底边 AC','底边 BC','底边 AB','合看'],v=>{
    const {P:[A,C,B]}=fit([[0,0],[1,0],[1,tan(32)]]),D=project(C,A,B);
    return [polygon([A,B,C])+(v===0||v===3?seg(B,C,blue,4):'')+(v===1||v===3?seg(A,C,jade,4):'')+
      (v>=2?seg(C,D,ochre,3)+squareMark(C,D,A):'')+squareMark(B,C,A)+labels([A,B,C],'ABC'),
      '∠C＝90°',['BC 是高','AC 是高','过 C 作垂线','交于 C'][v],'∠A 32°','∠B 58°',
      ['BC 与 AC 垂直，B 到 AC 的高就是 BC。','AC 与 BC 垂直，A 到 BC 的高就是 AC。','从 C 向 AB 作垂线，交点是垂足。','两条直角边本身就在 C 相交，第三条高也经过 C。'][v]];
  },'直角三角形的垂心就是直角顶点 C。');
  const equiHeight=(id,title,task,len,why)=>movable(id,title,task+' 改变边长，观察蓝色半底边、绿色高和 30° 的位置。',len,2,10,1,v=>{
    const {A,B,C,D,art}=isoShape(v*6.1*Math.sqrt(3),119,128,v*6.1);
    return [art+seg(A,D,jade,3)+seg(B,D,blue,4)+squareMark(A,D,B,5)+ang(B,A,D,ochre,18)+
      named(A,'A',0,-12)+named(B,'B',-9,9)+named(D,'D',0,12)+named(C,'C',9,9)+tick(B,C,1,blue),
      'AB＝'+v,'BD＝'+v/2,'AD≈'+fmt(v*Math.sqrt(3)/2),'∠BAD 30°','AD 平分顶角并垂直平分底边。BD/AB＝'+v/2+'/'+v+'＝1/2。'];
  },why,'','边长');
  equiHeight('math.equilateral-height-area-cutout','从等边三角形里找直角三角形','拿一块边长为 8 厘米的等边三角形纸片。',8,'BD＝4，AB＝8，AD²＝8²−4²＝48，所以高为 4√3 厘米。');
  equiHeight('math.derive-exact-thirty-and-sixty-degree-ratios-by-bisecting-an-equilateral-triangle','哪个短边正对三十度角？','等边三角形原边长为 2。',2,'BD 与 DC 是两个小直角三角形中 30° 的对边，均长 2÷2＝1。');
  equiHeight('math.altitude-thirty-ratio','正弦用哪两条边的比？','等边三角形 ABC 的边长为 8，高为 AD。以 ∠BAD 为参考角。',8,'在 △ABD 中，∠BAD 的对边是 BD，斜边是 AB，故 sin∠BAD＝BD/AB＝4/8＝1/2。');
  const midRead=(id,title,task,z,lo,hi,start,letters,why,extend=false)=>{
    const [a,b,c,d,e]=letters,s=extend?5.65:Math.min(135/(2*hi),13);
    movable(id,title,task+' 移动中位线长度，两个端点始终在各自边的中点。',start,lo,hi,1,v=>{
      const w=v*s,x=extend?37:119-w,A=[x+w*.74,32],B=[x,122],C=[x+2*w,122],D=mix(A,B),E=mix(A,C),F=mix(D,E,2);
      return [polygon([A,B,C])+seg(B,C,blue,3)+seg(D,E,jade,3)+tick(A,D)+tick(D,B)+tick(A,E,2)+tick(E,C,2)+
        (extend?seg(E,F,ochre,3)+named(F,'F',8,-9):'')+labels([A,B,C],a+b+c)+named(D,d,-11,-4)+named(E,e,9,-10),
        '中位线',d+e+'＝'+v,b+c+'＝'+2*v,extend?'DF＝'+2*v:'长度比 1∶2',
        d+e+' 平行于 '+b+c+'。'+(extend?'向外延长一倍，得到 DF＝DE＋EF。':'蓝色边的长度等于两条绿色线段的长度。')];
    },why,z,'中位线长');
  };
  midRead('math.bnu-eight-lower-inner','八厘米的中位线对应多长的第三边？','将三角形中位线 DE 调到 8 厘米。',' 厘米',5,11,7,'ABCDE','中位线 DE＝BC/2，所以 BC＝2×8＝16 厘米。');
  midRead('math.measure-an-inaccessible-segment-using-accessible-midpoint-targets-in-a-triangle','各走到一半处，间距变多少？','OA、OB 的中点分别为 M、N，MN＝18 米。',' 米',12,22,16,'OABMN','MN＝AB/2，故 AB＝2×18＝36 米。');
  midRead('math.bnu-eight-lower-extension','把中位线延长一倍会等于哪条边？','DE 平行 BC，EF＝DE。调节 DE 直到 BC＝26。','',8,13,11,'ABCDE','DE＝13，DF＝DE＋EF＝26，等于 BC。',true);
  midRead('math.bnu-eight-lower-indirect','从岸边中点间距反推池塘宽','C 在 AB 所在直线外。AC、BC 的中点 D、E 相距 17 米，调整绿色长度。',' 米',11,22,15,'CABDE','中位线 DE 是 AB 的一半，故 AB＝34 米。');
  const midSlide=(id,task,sym,why,parallel=false)=>movable(id,'从什么位置连出三角形中位线？',task+' 沿水平方向移动 A，比较两边的刻痕。',3,-5,5,1,v=>{
    const A=[118+9*v,32],B=[41,122],C=[196,122],D=mix(A,B),E=mix(A,C);
    return [polygon([A,B,C])+seg(D,E,blue,3)+seg(B,C,jade,3)+tick(A,D)+tick(B,D)+
      (parallel?'':tick(A,E,2)+tick(C,E,2))+labels([A,B,C],'ABC')+named(D,'D',-12,-2)+named(E,sym,12,-2)+handle(A,9),
      'AD＝DB','D'+sym+' ∥ BC','A'+sym+'＝'+sym+'C','D'+sym+'＝BC/2',
      parallel?'从 D 向右作 BC 的平行线，与 AC 交于 '+sym+'。交点把 AC 平分。':'D 和 '+sym+' 始终是两条边的中点。连接它们的蓝线就是中位线。'];
  },why,'','A 水平偏移');
  midSlide('math.identify-a-triangle-midsegment-by-two-side-midpoints-and-distinguish-medians','D 为 AB 中点，E 为 AC 中点。','E','连接三角形两边中点的线段叫中位线，所以是 DE。');
  midSlide('math.show-a-line-through-one-midpoint-and-parallel-to-the-third-side-hits-the-other-midpoint','过 AB 的中点 D 作 BC 的平行线，与 AC 交于 G。','G','由平行线分线段成比例，AG/AC＝AD/AB＝1/2，所以 G 是 AC 的中点。',true);
  midSlide('math.bnu-eight-lower-mid-line','在 △ABC 中确认 AB 与 AC 上的中点。','E','D、E 分别是 AB、AC 中点，故 DE 为 △ABC 的一条中位线。');
  movable('math.prove-the-midpoint-quadrilateral-is-a-parallelogram-by-matching-triangle-midsegments','相邻边的中点连线与哪条对角线平行？','E、F 为 AB、BC 中点。拖动 B，保留三角形 ABC。',2,-5,5,1,v=>{
    const A=[36,81],B=[117+v*8,35],C=[199,81],D=[103,123],E=mix(A,B),F=mix(B,C);
    return [polygon([A,B,C,D])+polygon([A,B,C],sky)+seg(A,C,jade,3)+seg(E,F,blue,3)+labels([A,B,C,D],'ABCD')+
      named(E,'E',-8,-9)+named(F,'F',10,-9)+handle(B,8),'△ABC','AE＝EB','BF＝FC','EF ∥ AC','连出绿色 AC 后，E、F 分别位于另外两边的中点。'];
  },'EF 是 △ABC 的中位线，因此平行 AC，且 EF＝AC/2。','','B 水平偏移');
  const midQuad=(id,task,eq,why)=>movable(id,'四条中位线怎样连接成新四边形？',task+' 外框用两条相交的对角线构造。',eq?65:10,eq?38:8,eq?136:19,1,v=>{
    const ac=17,bd=eq?17:v,a=eq?v:65,O=[117,78],s=5.8,A=[O[0]-s*ac*.4,O[1]],C=[O[0]+s*ac*.6,O[1]],B=polar(O,s*bd/2,-a),D=polar(O,s*bd/2,180-a),
      u=[A,B,C,D],m=u.map((P,j)=>mix(P,u[(j+1)%4]));
    return [polygon(u)+seg(A,C,blue,1.8,'4 3')+seg(B,D,jade,1.8,'4 3')+polygon(m,sky)+r(4,j=>seg(m[j],m[(j+1)%4],j%2?jade:blue,3)+mark(m[j]))+
      labels(u,'ABCD'),'原对角线','AC＝17','BD＝'+bd,'新周长 '+(ac+bd),
      '新四边形两组对边的长度分别为 '+ac/2+' 和 '+bd/2+'，周长等于原对角线长度之和。'+(eq?'拖动原对角线夹角，检查新图形是否一定有直角。':'')];
  },why,eq?'°':' 厘米',eq?'对角线夹角':'BD');
  midQuad('math.classify-the-midpoint-parallelogram-by-lengths-and-directions-of-original-diagonals','原四边形的两条对角线等长，图中均取 17 示意。改变对角线夹角。',true,'中点四边形的四边都等于原对角线的一半，因此为菱形。原对角线不一定垂直，不能断定为正方形。');
  midQuad('math.recover-diagonal-length-from-midpoint-loop-perimeter','AC＝17 厘米，调节 BD，让新四边形周长达到 31 厘米。',false,'新周长＝AC＋BD，故 BD＝31−17＝14 厘米。');
  movable('math.bnu-eight-lower-extend','连续两段能否拼成整段？','B、C、E 依次在同一直线上。让 BC 和 CE 同为 6。',4,2,8,1,v=>{
    const B=[37,85],C=[37+v*10,85],E=[37+v*20,85];
    return [seg(B,C,blue,4)+seg(C,E,jade,4)+tick(B,C)+tick(C,E)+named(B,'B',0,15)+named(C,'C',0,15)+named(E,'E',0,15)+handle(E,20),
      'C 是中点','BC＝'+v,'CE＝'+v,'BE＝'+2*v,'C 位于 B、E 之间，两段的长度直接相加。'];
  },'BE＝BC＋CE＝6＋6＝12。','','每段长度');
  movable('math.find-a-common-third-side-in-two-midsegment-triangles','共用一条底边，中位线会相等吗？','两个三角形都以 BC 为底。移动 A，保持 E、F、G、H 为相应中点，BC＝18。',-2,-4,4,1,v=>{
    const A=[117+10*v,29],B=[42,78],C=[193,78],D=[146,127],m=[mix(A,B),mix(A,C),mix(D,B),mix(D,C)];
    return [polygon([A,B,D,C])+seg(B,C,blue,3)+seg(m[0],m[1],jade,3)+seg(m[2],m[3],jade,3)+labels([A,B,D,C],'ABDC')+
      m.map((P,j)=>named(P,'EFGH'[j],j%2?11:-11,0)).join('')+handle(A,10),
      '共用 BC＝18','EF＝9','GH＝9','EF ∥ GH','两条绿色线段都平行于蓝色底边，也都为底边的一半。'];
  },'EF＝BC/2＝9，GH＝BC/2＝9，与 A、D 的位置无关。','','A 的横移');

  // A right triangle ACB has horizontal AC and vertical CB. With origin
  // at C, moving A can vary one leg while holding BC or the hypotenuse.
  const rtArt=(x,h,letters='ACB',style=0,highlight=-1)=>{
    const P=[[0,0],[x,0],[x,h]],{P:[A,C,B],s}=fit(P,153,84,116,79),z=Math.hypot(x,h),D=[A[0],B[1]],T=[2*C[0]-A[0],A[1]];
    const walls=style===1?polygon([A,C,B,D],sky,blue):style===2?seg([C[0]+8,22],[C[0]+8,128],ink,5)+seg([A[0]-9,C[1]+5],[C[0]+17,C[1]+5],ink,3):
      style===3?wire([A,D,B],blue,1.3,'3 3'):style===4?seg([23,C[1]],[214,C[1]],ink,1.5,'4 3'):'';
    const art=walls+polygon([A,C,B],mint)+r(3,i=>seg([A,C,B][i],[C,B,A][i],[blue,jade,ochre][i],highlight===i?5:2.5))+
      squareMark(A,C,B,Math.min(8,s*x*.35,s*h*.35))+(letters?named(A,letters[0],-11,10)+named(C,letters[1],10,10)+named(B,letters[2],9,-9):'');
    return {A,B,C,D,art,z,s};
  };
  const rtLength=(id,title,task,axis,fixed,lo,hi,start,goal,why,settings={})=>{
    const {letters='',style=0,unit='',step=1,name='水平边',area=false,squared=false,reverse=false,form=''}=settings;
    movable(id,title,task+' 拖动'+name+(goal===null?'':'到 '+goal+unit)+'。蓝色表示水平边，绿色表示竖直边。',start,lo,hi,step,v=>{
      const x=axis==='h'?fixed:v,h=axis==='h'?v:axis==='c'?Math.sqrt(fixed*fixed-v*v):fixed;
      const T=rtArt(x,h,letters,style,area?-1:axis==='c'?1:2),sq=fmt(x*x+h*h,5),z=axis==='c'?fixed:T.z;
      return [T.art+(area?wire([T.A,T.D,T.B],blue,1.5,'4 4'):''),
        form||'直角三角形','蓝 '+number(x),'绿 '+number(h),area?'面积 '+number(x*h/2):squared?'斜边²＝'+sq:'斜边 '+number(z),
        (axis==='c'?'竖直边平方 '+fmt(z*z)+'−'+fmt(x*x)+'＝'+fmt(h*h):'斜边平方 '+fmt(x*x)+'＋'+fmt(h*h)+'＝'+sq)+'。'+
        (area?'面积为两条直角边乘积的一半。':'图中保持比例，改变尺寸时图窗自动缩放。')];
    },why,unit,name);
  };
  rtLength('math.recover-the-altitude-to-a-right-triangle-hypotenuse-by-equating-areas','哪两条边可以直接当底和高？','固定一条直角边 12，另一条长 9。','x',12,5,15,7,9,'两条直角边互相垂直，面积 9×12÷2＝54。',{area:true,name:'底边'});
  rtLength('math.derive-the-forty-five-degree-ratios-from-the-diagonal-of-a-square','两条腿都是一，斜边会是几？','固定绿色边为 1。检查蓝色边也为 1 时的平方和。','x',1,1,5,2,1,'斜边平方为 1²＋1²＝2，故斜边长 √2。',{squared:true});
  rtLength('math.pythagoras-right','九和十二怎样决定斜边？','两直角边分别为 9、12。固定 9，改变另一边。','x',9,7,16,10,12,'斜边平方 9²＋12²＝225，斜边长 15。');
  rtLength('math.convert-a-screen-diagonal-between-centimeters-and-inches-after-calculating','屏幕宽和高能直接相加吗？','矩形屏幕高 36 厘米，宽 48 厘米。','x',36,24,60,40,48,'屏幕对角线长 √(48²＋36²)＝60 厘米。',{style:1,unit:' 厘米',step:2,name:'屏幕宽'});
  rtLength('math.recover-a-vertical-height-from-horizontal-and-slanted-ranging-distances','仪器和楼顶相距十三米，垂直差是多少？','仪器与楼顶的连线长 13 米，水平距离 5 米。只计算仪器以上的高度。','c',13,2,12,8,5,'高度差为 √(13²−5²)＝12 米。',{style:2,unit:' 米',name:'水平距离'});
  rtLength('math.compare-fixed-ladder-positions-by-differencing-vertical-leg-lengths','斜边十米固定，顶端高度如何随底端改变？','纸面墙地直角模型中斜线长 10 米，底端距墙 6 米。','c',10,2,9,5,6,'竖直高度为 √(10²−6²)＝8 米。',{style:2,unit:' 米',name:'距墙'});
  rtLength('math.reconstruct-an-original-upright-length-from-a-known-break-height','折下的那段有多长？','竖直木杆剩余高度 5 米，原顶端落在距杆底 12 米处。观察橙色斜段。','x',5,5,16,8,12,'折下的长度为 √(5²＋12²)＝13 米，这里只算折下的部分。',{unit:' 米',name:'水平距离'});
  rtLength('math.reuse-a-perpendicular-altitude-in-two-right-triangles-and-track-foot-position','向直线作垂线后，哪一段是高？','F 是 P 到直线的垂足，PA＝13，AF＝5。','c',13,2,12,6,5,'∠PFA＝90°，PF＝√(13²−5²)＝12。',{style:4,letters:'AFP',name:'AF'});
  rtLength('math.split-an-unknown-third-right-triangle-side-into-leg-and-hypotenuse-cases','给定的十是斜边时，怎样求另一直角边？','斜边固定为 10，一个直角边长 8。','c',10,2,9,6,8,'另一直角边长 √(10²−8²)＝6。若 10 只是直角边，不能照此计算。');
  rtLength('math.distinguish-exact-perpendicularity-from-measurement-agreement-with-a-tolerance','直角两端的跨度怎样估计？','纸面两条相互垂直的边为 9 厘米和 12 厘米。保持底边为 12 厘米。','h',12,4,13,7,9,'理想直角条件下，跨度为 √(9²＋12²)＝15 厘米。',{name:'竖直边',unit:' 厘米'});
  rtLength('math.chain-the-direct-and-converse-theorems-across-a-shared-side','共享边 AC 是斜边还是直角边？','∠ACB＝90°，AB＝13、BC＝12。图中让 BC 沿水平方向，AC 沿竖直方向。','c',13,3,12,8,12,'AB 是斜边，AC＝√(13²−12²)＝5。',{letters:'BCA',name:'BC'});
  rtLength('math.add-triangle-areas-along-a-diagonal-after-finding-a-second-right-angle','沿 AC 分开后先算哪一块？','单看第一块 △ABC，AB＝6，BC＝8，∠B＝90°。另一块面积未知。','x',8,2,10,5,6,'△ABC 面积等于 6×8÷2＝24。',{area:true,letters:'ABC',name:'AB'});
  rtLength('math.find-a-rectangular-box-space-diagonal-by-two-perpendicular-sections','求空间对角线之前，先展开哪一个面？','只取长方体的矩形底面，边长 6 厘米、8 厘米。','x',6,4,13,6,8,'底面对角线长 √(6²＋8²)＝10 厘米。',{style:1,name:'底面长',unit:' 厘米'});
  rtLength('math.bnu-eight-upper-roles','在 B 处作直角，哪条边最长？','AB＝9，BC＝12，∠B＝90°。求橙色 AC。','h',9,5,16,8,12,'AC 正对直角，AC＝√(9²＋12²)＝15。',{letters:'ABC',name:'BC'});
  rtLength('math.bnu-eight-upper-terms','勾、股和弦对应哪些边？','图中勾为水平边 8，股为竖直边 15，橙色斜边为弦。','h',8,6,18,10,15,'勾股都是直角边，弦长 √(8²＋15²)＝17。',{name:'股'});
  rtLength('math.bnu-eight-upper-track','小车距观察台二十米时行驶了多远？','观察台 P 到直跑道的距离 PF＝12 米。车 A 从垂足 F 出发。观察 PA 何时为 20 米。','x',12,2,22,8,null,'由 PA＝20、PF＝12，FA＝√(20²−12²)＝16 米。',{style:4,letters:'AFP',name:'示例车程',unit:' 米'});
  rtLength('math.bnu-eight-upper-short','缺一条直角边，面积从何算起？','斜边长 26 厘米，短直角边 10 厘米。先求绿边，再观察面积。','c',26,5,18,7,10,'另一条直角边为 24 厘米，面积为 10×24÷2＝120 平方厘米。',{area:true,name:'短直角边',unit:' 厘米'});
  rtLength('math.bnu-eight-upper-square','地砖两边上的记号相距多远？','两边在同一角处垂直，沿边量了 12 和 16 厘米。','x',12,8,20,10,16,'两段成直角，标记的距离为 √(12²＋16²)＝20 厘米。',{unit:' 厘米',name:'横向距离'});
  rtLength('math.bnu-eight-upper-reach','彩带长度固定，墙上点离地多高？','把彩带当长 17 米的线段，地面端在距墙 8 米的位置。','c',17,3,16,6,8,'墙上点高度为 √(17²−8²)＝15 米。',{style:2,unit:' 米',name:'距墙'});
  rtLength('math.bnu-eight-upper-slide','竖墙与地面之间的定长杆','图中杆长 25 分米，地面端到墙脚的水平距离是 15 分米。','c',25,5,24,12,15,'竖墙与水平地面互相垂直，上端高度为 √(25²−15²)＝20 分米。',{style:2,unit:' 分米',name:'地面距离'});
  rtLength('math.bnu-eight-lower-unique','直角板缺失的边需要加还是减？','斜边为 17 厘米，已知直角边为 8 厘米。','c',17,5,15,12,8,'未知边是直角边，平方为 17²−8²＝225，所以长 15 厘米。',{unit:' 厘米',name:'给定直角边'});
  const squareCheck=(a,q,z)=>{
    const [u,v,w]=[a,q,z].sort((x,y)=>x-y),diff=u*u+v*v-w*w;
    if(u+v<=w)return rodTrial(a,q,z);
    const {P:[A,B,C]}=fit(sides(u,v,w),159,68,119,67);
    return [polygon([A,B,C])+seg(A,B,ochre,3)+seg(A,C,blue,3)+seg(B,C,jade,3)+
      (diff?squareMarkApprox(A,C,B):squareMark(A,C,B,8))+txt(119,129,u+'²＋'+v+'² '+rel(diff,0)+' '+w+'²',185,ink,15),
      '短边平方和',''+(u*u+v*v),'长边² '+w*w,diff?'不相等':'夹角 90°',
      '边长为 '+[a,q,z].join('、')+'。'+(diff?'较短两边平方和与最长边的平方相差 '+Math.abs(diff)+'。':'两条短边的平方和等于最长边的平方。')];
  };
  const squareMarkApprox=(A,C,B)=>ang(A,C,B,ochre,14);
  const converse=(id,title,task,u,v,z,why)=>movable(id,title,task+' 固定较短的两边，调节第三边至 '+z+'。',z-1,z-2,z+2,1,x=>squareCheck(u,v,x),why,'','第三边');
  converse('math.pythagoras-converse-test','七、二十四和二十五能组成直角吗？','三边分别为 7、24、25，观察橙色边所对的角。',7,24,25,'7²＋24²＝49＋576＝625＝25²。由勾股定理的逆定理，它是直角三角形。');
  converse('math.infer-the-angle-between-travel-bearings-from-three-measured-distances','从同一点出发，两个航向是否垂直？','两条航迹长 12、16 海里，终点相距 20 海里。',12,16,20,'12²＋16²＝20²。20 对应两个末点的连线，所以起点的夹角是 90°。');
  converse('math.bnu-eight-upper-switch','哪个方向的推理能确认直角？','已知三边为 12、35、37，观察最长边平方与其余两边平方和。',12,35,37,'12²＋35²＝1369＝37²，由勾股定理的逆定理推出直角。');
  converse('math.bnu-eight-lower-longest','先核对两条短边的平方和','给定边长 10、24、26。',10,24,26,'短边平方和 10²＋24²＝676，恰好为 26²。');
  converse('math.outer-square-perimeters-right-angle','先把正方形周长换回边长','三个正方形的周长为 20、48、52。每个周长除以 4，得 AB＝5、BC＝12、AC＝13。',5,12,13,'5²＋12²＝13²，故 AC 对应的 ∠ABC 是直角。');
  inspect('math.bnu-eight-upper-reverse','哪组三边能围出直角三角形？','每次选一组，先比较能否围合，再检查两条短边的平方和。',['7·8·10','9·12·15','4·6·8','6·7·9'],v=>squareCheck(...[[7,8,10],[9,12,15],[4,6,8],[6,7,9]][v]),'9²＋12²＝225＝15²，满足勾股定理的逆定理。其余三组不满足。');
  inspect('math.enumerate-all-right-triangle-material-triples-by-fixing-the-longest-side-first','最长件十三，另外两件怎样选？','从 5、7、12 中选两件，检查哪一组可与 13 组成直角三角形。',['5 和 7','5 和 12','7 和 12'],v=>squareCheck(...[[5,7,13],[5,12,13],[7,12,13]][v]),'5＋7＜13，第一组无法围合。只有 5²＋12²＝13²，所以选 5 和 12。');
  third('math.validate-triangle-side-data-before-using-a-three-side-area-formula','平方检验前还要检查什么？','标记的三条长度为 4、6、10。先固定 4 与 6，比较第三边长度与它们的和。',4,6,10,5,11,'4＋6＝10，三点只能共线，不能组成有正面积的三角形。');
  third('math.separate-invalid-side-triples-from-valid-nonright-and-right-triangles','四、九、十三应怎样分类？','保持两边为 4、9，把第三边从 12 拖到 13。',4,9,12,6,14,'4＋9＝13，三段拉直时恰好相接，不能称为非退化三角形。');
  movable('math.encode-equally-spaced-right-triangle-sides-with-a-quadratic-equation','连续三个数里哪两个作直角边？','三边为 n、n＋1、n＋2，n＞0。试用整数 n 观察最长边的平方。',2,1,9,1,v=>squareCheck(v,v+1,v+2),'最长边是 n＋2。应列 n²＋(n＋1)²＝(n＋2)²，化为 (n−3)(n＋1)＝0，取 n＝3。','','n');
  movable('math.scale-pythagorean-integer-triples-and-check-the-integer-requirement','三个数同乘一个因子，等式还会成立吗？','从 5、12、13 开始，让三边的长度都乘同一个正整数，观察倍率 3。',1,1,5,1,v=>squareCheck(5*v,12*v,13*v),'三边同乘 3，得到 15、36、39。等式两边都变为原来的 9 倍。','','倍率');
  const runners=(id,task,east,north,why,unitName)=>movable(id,'正东和正北两段路怎样合成直线距离？',task+' 拖动同一个时钟，蓝色向东，绿色向北。',1,1,5,1,v=>{
    const x=20,y=128,s=5,O=[x,y],A=[x+s*east*v,y],B=[x,y-s*north*v];
    return [polygon([O,A,B])+arrow(O,A,blue)+arrow(O,B,jade)+seg(A,B,ochre,3)+squareMark(A,O,B,6)+mark(O),
      '同一出发点','东 '+east*v+' 米','北 '+north*v+' 米','相距 '+5*v+' 米',
      '经过 '+v+unitName+'，两条直角边的平方和是 '+25*v*v+'，两人相距 '+5*v+' 米。'];
  },why,unitName,'时间');
  runners('math.model-simultaneous-perpendicular-travel-separation-from-speed-and-elapsed-time','一人向北每秒 3 米，另一人向东每秒 4 米。看 2 秒时的间距。',4,3,'2 秒时分别走 6 米、8 米，相距 √(6²＋8²)＝10 米。','秒');
  runners('math.eliminate-time-in-perpendicular-travel','一人每分钟向东 3 米，另一人每分钟向北 4 米。找出间距 15 米的时刻。',3,4,'经过 t 分钟，间距为 5t 米。5t＝15，故 t＝3 分钟。','分钟');
  const areaSquares=(id,title,task,lo,hi,start,fn,why,name='小正方形面积')=>movable(id,title,task,start,lo,hi,1,v=>{
    const [x,y,msg]=fn(v),u=Math.sqrt(x),h=Math.sqrt(y),z=x+y;
    const A=[0,0],B=[u,0],C=[u,h],D=[0,-u],E=[u,-u],F=[u+h,0],G=[u+h,h],P=[-h,u],Q=[u-h,h+u];
    const {P:[a,b,c,d,e,f,g,t,w]}=fit([A,B,C,D,E,F,G,P,Q],185,114);
    return [polygon([a,b,c],paper)+polygon([a,b,e,d],sky,blue)+polygon([b,f,g,c],mint,jade)+polygon([a,c,w,t],warm,ochre)+squareMark(a,b,c,5),
      '正方形面积','蓝 '+x,'绿 '+y,'橙 '+z,msg+'。三块正方形面积满足 '+x+'＋'+y+'＝'+z+'。'];
  },why,'',name);
  areaSquares('math.connect-pythagorean-side-squares-to-area-counts-on-a-grid','直角边上的两块面积如何相加？','固定绿色面积 9，调节蓝色面积到 4。',1,12,3,v=>[v,9,'两块小正方形分别建在互相垂直的两条边上'],'斜边上的正方形面积为 4＋9＝13 平方单位。','蓝色面积');
  areaSquares('math.derive-nominal-generation-area-in-a-pythagorean-tree-construction','勾股树的一组母子正方形怎样配平？','橙色母正方形面积为 100，把蓝色子正方形调到 36。',26,46,32,v=>[v,100-v,'母正方形面积保持 100'],'另一子正方形面积为 100−36＝64。','蓝色面积');
  areaSquares('math.audit-an-equal-area-square-dissection-using-grid-steps-and-area-conservation','两块正方形的面积可合成多长的边？','面积相加，用直角三角形把两块面积与目标面积联系起来。调节蓝块边长到 3，绿块边长为 4。',1,7,2,v=>[v*v,16,'橙色正方形边长'+number(Math.hypot(v,4))+' 厘米'],'无重叠、无空隙拼成一个正方形，总面积为 3²＋4²＝25 平方厘米，新边长 5 厘米。','蓝块边长');
  areaSquares('math.bnu-eight-upper-grid','两条直角边的方格怎样对应斜边方格？','蓝色正方形占 16 格，把绿色方格数调到 9。',4,20,8,v=>[16,v,'按每格一个面积单位计算'],'斜边正方形面积为 16＋9＝25 格。','绿色面积');
  areaSquares('math.bnu-eight-upper-moved','合并后开方，还是先开方再相加？','一块面积为 144 平方厘米，把蓝块面积调到 25。用勾股图比较面积，图中没有切纸步骤。',15,35,20,v=>[v,144,'新正方形边长'+number(Math.sqrt(v+144))+' 厘米'],'总面积 25＋144＝169 平方厘米，所以新正方形边长为 13 厘米。','蓝块面积');
  areaSquares('math.bnu-eight-lower-squares','知道大方形与一个小方形，怎样倒推？','斜边正方形面积为 169，其中一小块为 25。',15,35,30,v=>[v,169-v,'蓝色数值从 169 中扣除后，剩下绿色面积'],'另一个直角边上的正方形面积为 169−25＝144。','蓝色面积');

  movable('math.construct-right-triangle-from-known-leg-and-hypotenuse','从垂线上找斜边长十的点','示意取 AB＝6，在 A 处作垂线。拖动以 B 为圆心的圆半径到 10，观察它与垂线的交点 C。',8,5,11,1,v=>{
    const A=[88,78],B=[121,78],C=[88,78-5.5*Math.sqrt(Math.max(0,v*v-36))];
    return [d(...B,v*5.5,'#cce7ec88',blue,2)+seg([88,18],[88,138],ink,1.5)+seg(A,B,jade,3)+named(A,'A',-11,4)+named(B,'B',10,10)+
      (v>6?seg(B,C,ochre,3)+squareMark(B,A,C)+named(C,'C',-11,-6)+mark([88,156-C[1]],ochre):''),
      '示例 AB＝6','半径 '+v,'圆心 B',v>6?'交于两点':v===6?'只在 A 相切':'无交点',
      '垂线上任一点与 A、B 构成直角三角形时，斜边从 B 连接到这个点。圆的半径固定这段距离。'];
  },'以 B 为圆心作半径 10 的圆，与过 A 的垂线相交即可定位 C。非退化情形要求 AB＜10。','','圆规开口');
  const leftover=(id,title,task,why)=>inspect(id,title,task+' 每个外框的边长为 7，三角形的直角边为 2、5。',['围中间','分两组','找余块'],v=>{
    const O=[119,78],c=[[63,22],[175,22],[175,134],[63,134]],m=c.map((P,i)=>mix(P,c[(i+1)%4],2/7));
    const split=[[[63,22],[95,22],[63,102]],[[95,102],[95,22],[63,102]],[[95,102],[95,134],[175,134]],[[175,102],[175,134],[95,102]]];
    const triangles=!v?c.map((P,i)=>[P,m[i],m[(i+3)%4]]):split;
    return [polygon(c,warm)+triangles.map((q,i)=>polygon(q,v===2?sky:i%2?grass:pool,ink,1.3)).join(''),
      '外框 49','每块 5','四块共 20','剩余 29','未覆盖面积始终为 49−4×5＝29。'+(v?'两块黄色区域的面积分别是 5² 和 2²。':'黄色区域是边长为斜边的正方形。')];
  },why);
  leftover('math.prove-pythagoras-by-rearranging-the-same-pieces-in-equal-frames','同一组纸片换种拼法，什么量保持？','两幅拼图的外框面积相同，分别放入四块相同且不重叠的三角形。用下面的示例比较。','从相同的面积中扣去相同的四块三角形，剩余面积必相等。');
  leftover('math.bnu-eight-upper-window','四块三角板占去多少格？','边长为 7 的正方形框，放入四块直角边为 2 与 5 的三角板。','每块面积 2×5÷2＝5，框内未覆盖面积为 7²−4×5＝29。');
  movable('math.solve-an-unknown-break-height-or-water-depth-by-cancelling-squared-terms','芦苇竖起时要把哪两段接上？','水深 h，芦苇竖直时露出水面 2 厘米。调整水深，保持露出长度不变。',5,2,10,1,v=>{
    const A=[108,130],B=[108,130-9*v],C=[108,112-9*v];
    return [b(27,B[1],182,9*v,sky,1)+seg([27,B[1]],[209,B[1]],blue,2)+seg(A,B,jade,5)+seg(B,C,ochre,5)+pointer(B,9)+
      note(154,Math.round((A[1]+B[1])/2)+4,'水下 h')+note(146,C[1]+6,'露出 2'),
      '竖直状态','水深 '+v,'全长 '+(v+2),'h＋2','水面把芦苇分成水下和水上两段，按顺序相加。'];
  },'水下 h 厘米，露出 2 厘米，全长 h＋2 厘米。',' 厘米','水深 h');
  movable('math.bnu-eight-upper-reed','同一根芦苇倾斜后多出哪条斜边？','芦苇露出水面 2 尺，向旁移 6 尺后顶端到达水面。调整水深，直到两段示意长度相等。',6,2,9,1,v=>{
    const A=[70,128],B=[70,128-10*v],C=[70,108-10*v],D=[130,B[1]],q=Math.hypot(v,6);
    return [b(26,B[1],181,10*v,sky,0)+seg([26,B[1]],[207,B[1]],blue,1.6)+seg(A,C,jade,4)+seg(A,D,ochre,3)+squareMark(A,B,D)+
      mark(C)+mark(D)+note(130,D[1]-8,'水平 6 尺'),
      '同一全长','竖立 '+(v+2),'斜长 '+number(q),same(v+2,q)?'长度相等':'长度不同',
      '绿色长 h＋2，橙色长 √(h²＋6²)。只有两者相等时，图中两个状态才可能属于同一根芦苇。'];
  },'由 (h＋2)²＝h²＋36，得 4h＋4＝36，h＝8 尺。',' 尺','水深 h');
  movable('math.build-a-root-spiral-by-adding-a-unit-leg-perpendicular-to-the-current-radius','半径末端再添一个直角','从 O 出发的半径为 √6，在末端沿垂线取长度 1。改变原半径的平方，看新半径的平方。',4,1,9,1,v=>{
    const T=rtArt(Math.sqrt(v),1,'OAB');
    return [T.art,'OA²＝'+v,'AB＝1','OB²＝'+(v+1),'OB＝√'+(v+1),'OA⊥AB，故 OB²＝OA²＋AB²。'];
  },'OB²＝6＋1＝7，新半径为正数 √7。','','OA²');
  movable('math.relate-two-lune-areas-to-a-right-triangle-by-subtracting-shared-circular-segments','三个半圆为什么也满足面积相加？','用直角三角形的三边作直径，向外画半圆。固定一直角边 4，改变另一直角边。',3,2,6,1,v=>{
    const A=[108-7*v,99],B=[108+7*v,99],C=[B[0],43],m=mix(A,C),a=degrees(Math.atan2(C[1]-A[1],C[0]-A[0]));
    return [arcPath(mix(A,B),7*v,0,180,pool,0,true)+arcPath(mix(B,C),28,-90,90,grass,0,true)+
      arcPath(m,7*Math.hypot(v,4),a,a-180,warm,0,true)+polygon([A,B,C],paper)+squareMark(A,B,C),
      '面积同除 π/8','蓝 '+v*v,'绿 16','橙 '+(v*v+16),'半圆面积为 πd²/8。三块面积都是对应边长平方乘同一个常数。'];
  },'直角边平方和等于斜边平方。各乘 π/8，即得两个直角边半圆的面积和等于斜边半圆的面积。','','蓝色直径');
  movable('math.derive-a-three-side-area-formula-by-eliminating-an-altitude-projection','从垂足到 C，有向差能是负数吗？','在坐标底线上，A＝0，C＝c。示例取 c＝8，拖动垂足 H。',3,-3,12,1,v=>{
    const A=[69,110],C=[157,110],H=[69+11*v,110],B=[H[0],46];
    return [arrow([23,110],[215,110],ink)+polygon([A,B,C])+seg(B,H,blue,2,'3 3')+handle(B,11)+mark(H)+named(A,'A',0,16)+named(C,'C',0,16)+
      (v!==8?arrow([H[0],88],[C[0],88],ochre):''),
      'c＝8','垂足 x＝'+v,'c−x＝'+(8-v),'距离 '+Math.abs(8-v),'有向差为终点 C 的坐标减去 H 的坐标。'+(v>8?'垂足越过 C，方向向左，差为负。':v===8?'垂足与 C 重合。':'方向向右。')];
  },'有向差是 c−x。若问两点距离，则需要取绝对值 |c−x|。','','垂足 x');
  const gridSquare=(id,task,x,y,why,draw)=>movable(id,'斜线段的平方能从方格中读出吗？',task+' 拖动横向格数，对照绿色直角三角形。',x,2,9,1,v=>{
    const A=[0,0],B=[v,0],C=[v,y],D=[-y,v],E=[v-y,y+v],target=[A,B,C,...(draw?[D,E]:[[6,8]])],{P:[a,b,c,d,e],s,map}=fit(target,146,88);
    const x0=draw?-y:0,x1=draw?v:Math.max(v,6),y1=draw?y+v:8;
    return [r(x1-x0+1,j=>seg(map([x0+j,0]),map([x0+j,y1]),'#c5dbdf',1))+r(y1+1,j=>seg(map([x0,j]),map([x1,j]),'#c5dbdf',1))+
      (draw?polygon([a,c,e,d],'#d8edf390',blue):named(d,'F',0,-11))+polygon([a,b,c])+seg(a,c,ochre,3)+squareMark(a,b,c,5)+
      (draw?'':named(a,'A',-10,6)+named(c,'E',10,-8)),'横跨 '+v,'纵跨 '+y,'横²＋纵²',v*v+y*y,
      '斜线段长度平方为 '+v+'²＋'+y+'²＝'+(v*v+y*y)+'。'+(draw?'它同时等于蓝色正方形的面积。':'求 AE² 只需要 A、E 两个点。')];
  },why,' 格','横向格数');
  gridSquare('math.verify-a-right-angle-inside-a-square-from-grid-distance-squares','A(0,0)、E(8,4)、F(6,8)。保持 F 位置不变，把 E 的横坐标调到 8。',8,4,'AE²＝(8−0)²＋(4−0)²＝80。另一个点 F 不参与这一步。',false);
  gridSquare('math.bnu-eight-upper-lattice','线段横跨 4 格、纵跨 7 格，正方形以它为边。',4,7,'线段长度的平方为 4²＋7²＝65，所求面积为 65 平方单位。',true);
  movable('math.compute-rhombus-area-from-full-diagonals-and-recover-missing-dimensions','菱形的两条对角线怎样分面积？','固定长对角线 24 厘米。把短对角线调到 10 厘米。',8,4,16,1,v=>{
    const A=[35,79],B=[119,79-3.5*v],C=[203,79],D=[119,79+3.5*v],O=[119,79];
    return [polygon([A,B,C,D])+polygon([A,B,O],sky,blue)+seg(A,C,blue)+seg(B,D,jade)+squareMark(C,O,B,6)+pointer(B,3.5),
      '长对角线 24','短对角线 '+v,'每块 '+3*v,'总面积 '+12*v,'对角线互相垂直平分，分成四个全等的直角三角形。'];
  },'面积为 10×24÷2＝120 平方厘米。也可算成 4×5×12÷2。',' 厘米','短对角线');
  movable('math.calculate-tent-panel-area-using-a-cross-sectional-right-triangle','屋面斜宽要用半个底还是整个底？','截面对称，底宽 10 米，顶点在正中。把高调到 12 米。',8,4,13,1,v=>{
    const {A,B,C,D,art}=isoShape(8*v,119,130,40);
    return [art+polygon([A,D,C],sky,blue)+seg(A,D,jade,2)+squareMark(A,D,C)+seg(A,C,ochre,4)+pointer(A,8)+tick(B,D,2)+tick(C,D,2),
      '底宽 10','半底 5','高 '+v,'斜宽 '+number(Math.hypot(5,v)),'每侧屋面对应一个直角三角形的斜边。拖动金点改变高，半底不变。'];
  },'底边一半为 5 米，每侧斜宽为 √(5²＋12²)＝13 米。',' 米','高');
  inspect('math.compute-a-triangular-tent-cover-from-sloping-width-and-selected-faces','两块斜面与两块端面如何计入？','示意展开纸面帐篷覆盖面，底宽 2.4 米、高 1.6 米、长 3 米。底面不计。',['两端面','两斜面','全部覆盖'],v=>{
    const rects=r(2,j=>b(36+84*j,74,75,50,v===0?sky:teal,1,ink,1.4));
    return [r(2,j=>polygon([[43+84*j,67],[103+84*j,67],[73+84*j,27]],v===1?sky:gold))+
      rects,'示意展开',v===1?'斜宽 2 米':'半底 1.2 米',['2×1.92','2×6','3.84＋12'][v],['3.84','12','15.84'][v]+' 平方米',
      ['每个三角形端面面积 2.4×1.6÷2＝1.92 平方米。','每块斜面的宽为 √(1.2²＋1.6²)＝2 米，长为 3 米。','覆盖两块三角形端面和两块矩形斜面，图中按面分开放置。'][v]];
  },'总面积为 2×2×3＋2×2.4×1.6÷2＝15.84 平方米。');
  inspect('math.bnu-eight-upper-bypass','两个直角绕行段分别缩短多少？','沿路线依次查看 3、4 千米与 5、12 千米的两组直角边。橙色为改走的斜边。',['第一处','第二处','合计'],v=>{
    const [A,B,C,D,E]=[[35,111],[65,111],[65,71],[185,71],[185,21]];
    return [wire([A,B,C,D,E],blue,2.3,'4 3')+squareMark(A,B,C)+squareMark(C,D,E)+(v===1?'':seg(A,C,ochre,4))+
      (v===0?'':seg(C,E,ochre,4))+mark(A)+mark(C)+mark(E),
      '斜边替换',['3²＋4²','5²＋12²','5＋13'][v],['√25','√169','合计'][v],[5,13,18][v]+' 千米',
      ['第一组改走 5 千米。','第二组改走 13 千米。','两段不重叠，因而可直接相加。'][v]];
  },'两段斜边分别长 5 和 13 千米，共 18 千米。');
  movable('math.bnu-eight-upper-arch','矩形顶角到圆心，水平相距多少？','卡片宽 6 厘米，底边中点 O 为半圆圆心，调节卡片高度到 4 厘米。半圆大小为示意。',3,1,6,1,v=>{
    const O=[118,125],A=[82,125],B=[154,125],C=[154,125-12*v],D=[82,125-12*v];
    return [arcPath(O,90,180,360,blue)+seg([28,125],[208,125],blue)+polygon([A,B,C,D])+seg(O,C,ochre,3)+squareMark(O,B,C,5)+
      named(O,'O',0,12)+pointer(C,12),'宽 6 厘米','半宽 3','高 '+v,'到 O '+number(Math.hypot(v,3)),'分别取水平距离 3 与竖直距离 '+v+'，两者构成直角。'];
  },'水平距离是宽的一半 3 厘米。到圆心距离为 √(3²＋4²)＝5 厘米。',' 厘米','卡片高');
  inspect('math.bnu-eight-upper-twin','两块三角形共享的 AC 扮演同一个角色吗？','△ABC 三边 9、12、15。△ACD 三边 8、15、17。依次检查最长边。',['△ABC','△ACD','比较'],v=>{
    const A=[60,76],C=[165,76],B=[60+7*5.4,76-7*7.2],D=[60,132];
    return [polygon([A,B,C],v===1?sky:mint)+polygon([A,C,D],v===0?sky:mint)+seg(A,C,blue,3)+
      (v===1?'':squareMark(A,B,C))+(v===0?'':squareMark(D,A,C))+named(A,'A',-11,0)+named(B,'B',11,-4)+named(C,'C',11,1)+named(D,'D',-11,0),
      'AC＝15',['9²＋12²','8²＋15²','∠B 与 ∠CAD'][v],['＝15²','＝17²','各 90°'][v],['∠B 为直角','∠CAD 为直角','共 2 个'][v],
      ['AC 是 △ABC 的斜边。','CD 是 △ACD 的斜边，AC 是直角边。','两个直角分别在 B、A 处。'][v]];
  },'由两次勾股定理的逆定理可知，两个三角形各有一个直角，共两个。');
  movable('math.bnu-eight-upper-cord','垂下来的部分怎样接到拖地段上？','杆高 15 尺，绳从杆顶垂到地面还有多余部分。把拖地长度调到 2 尺。',3,0,6,1,v=>[
    seg([40,126],[207,126],ink,2)+seg([96,21],[96,126],blue,4)+seg([101,21],[101,126],jade,3)+seg([101,126],[101+7*v,126],ochre,4)+
      handle([101+7*v,126],7)+note(62,79,'15 尺'),'竖直 15 尺','余 '+v+' 尺','绳长 '+(15+v)+' 尺','长度相加','绳沿杆垂下到地面，再沿地面延伸。拉直时总长度保持不变。'
  ],'绳长为 15＋2＝17 尺。',' 尺','拖地长');
  movable('math.model-the-area-of-an-rotated-inner-square-from-complementary-offsets','相邻两点的横纵偏移各是多少？','外正方形边长 10。从各边起点顺时针取 x，观察上边、右边两点连成的第一条斜边。',3,0,10,1,v=>{
    const pts=[[64,23],[174,23],[174,133],[64,133]],u=pts.map((P,i)=>mix(P,pts[(i+1)%4],v/10));
    return [polygon(pts,sky)+polygon(u,mint)+seg(u[0],pts[1],blue,3)+seg(pts[1],u[1],jade,3)+seg(u[0],u[1],ochre,3)+handle(u[0],11),
      '边长 10','横移 '+(10-v),'竖移 '+v,'和为 10','从上边的点向右走到角，再向下走到下一点。两段分别是 10−x 和 x。'];
  },'横向剩余长度为 10−x，纵向截取长度为 x。这两段是对应直角三角形的两条直角边，端点重合时只剩一个方向。','','x');
  movable('math.derive-the-inradius-of-a-right-triangle-from-the-tangent-square-at-its-right-vertex','内切圆半径怎样由三边确定？','固定直角三角形两直角边为 5、12。让圆始终贴住两条直角边，观察何时也贴住斜边。',1,1,3,.25,v=>{
    const A=[39,114],B=[195,114],C=[195,49],O=[195-13*v,114-13*v],H=project(O,A,C),gap=distance(O,H)/13;
    return [polygon([A,B,C])+d(...O,13*v,'#f9cf7777',ochre,2)+seg(O,H,blue,2)+mark(O)+squareMark(A,H,O,4),
      '直角边 5、12','半径 '+v,'到斜边 '+number(gap),same(v,gap)?'三边相切':v<gap?'未触斜边':'越过斜边','圆心到斜边的距离与半径相同时，圆与三边都相切。'];
  },'直角三角形内切圆半径为 (5＋12−13)÷2＝2。也可用面积 30 除以半周长 15。','','半径');

  // Reference angle and scale are independent. A change of reference
  // swaps the two legs while leaving the hypotenuse alone.
  const ratioChart=(id,title,task,x,h,why,emphasis='')=>inspect(id,title,task+' 点选 A 或 B 作参考角。蓝色为邻直角边，绿色为对边，橙色为斜边。',['参考角 A','参考角 B'],v=>{
    const {A,B,C,z}=rtArt(x,h),P=v?B:A,Q=v?A:B,opp=v?x:h,adj=v?h:x,angle=atan(opp/adj);
    const ratio=(n,q)=>Number.isInteger(q)?fraction(n,q):number(n/q,4);
    return [polygon([A,B,C])+seg(P,C,blue,4)+seg(Q,C,jade,4)+seg(P,Q,ochre,3)+ang(Q,P,C,ochre,21)+squareMark(A,C,B)+
      named(A,'A',-10,9)+named(B,'B',10,-7)+named(C,'C',10,9),
      '∠'+(v?'B':'A')+' 约 '+fmt(angle,1)+'°','sin＝'+ratio(opp,z),'cos＝'+ratio(adj,z),'tan＝'+ratio(opp,adj),
      '对边 '+(v?'AC':'BC')+'＝'+opp+'，邻直角边 '+(v?'BC':'AC')+'＝'+adj+'，斜边 AB 长'+number(z)+'。'+emphasis];
  },why);
  ratioChart('math.identify-right-triangle-side-roles-relative-to-a-selected-acute-angle','参考角改变后，哪条边仍是斜边？','固定 ∠C＝90°。示意图取 AC＝4、BC＝3、AB＝5。',4,3,'相对于 ∠A，正对而不经过顶点 A 的边是 BC。');
  ratioChart('math.read-the-sine-of-an-acute-angle-as-opposite-leg-over-hypotenuse','正弦用对边除以谁？','在 C 处直角，BC＝8，AB＝17。',15,8,'sin A＝BC/AB＝8/17。另一条直角边为 15。');
  ratioChart('math.read-the-cosine-of-an-acute-angle-as-adjacent-leg-over-hypotenuse','余弦的分子在哪一条边上？','∠C＝90°，AC＝12，AB＝13。',12,5,'cos A＝AC/AB＝12/13。');
  ratioChart('math.read-the-tangent-of-an-acute-angle-as-opposite-leg-over-adjacent-leg','为什么正切的分母不是斜边？','BC＝5，AC＝12，参考角 A。',12,5,'tan A＝对边/邻直角边＝BC/AC＝5/12。');
  ratioChart('math.verify-that-tangent-equals-sine-divided-by-cosine-for-the-same-acute-angle','正弦除以余弦能约掉什么？','某锐角的正弦为 3/5，余弦为 4/5。取对应直角边为 3、4，斜边为 5。',4,3,'tan θ＝sin θ/cos θ＝(3/5)÷(4/5)＝3/4。','两个分式的分母都是斜边。');
  ratioChart('math.solve-a-right-triangle-from-two-legs-with-tangent-and-pythagoras','从两条直角边怎样反查锐角？','对边长 5、邻直角边长 12。图中先以 A 为参考角。',12,5,'tan A＝5/12，用角度制计算 arctan(5/12)，得约 22.62°。');
  ratioChart('math.check-overdetermined-right-triangle-measurements-against-an-independent-reconstructed-ratio','标在图上的四十五度可信吗？','对边为 3，另外两边为 4 和 5。观察 A 的正切是否为 1。',4,3,'tan A＝3/4，tan 45°＝1。边长关系与标出的 45° 矛盾。');
  ratioChart('math.pep9b-old-terms','英文索引里的 sine 对应哪条比？','sine 即正弦。以 A 为参考角，对边长 3、邻边长 4、斜边长 5。',4,3,'sine 对应 sin A，即对边长除以斜边长，得到 3/5。');
  ratioChart('math.angle-leg-switch','同一个角的正弦与余弦分子相同吗？','∠C＝90°，AC＝4，BC＝3，AB＝5。',4,3,'sin A＝BC/AB＝3/5，cos A＝AC/AB＝4/5。');
  ratioChart('math.ladder-rise-run','侧视图中，哪条边应当放到正切分母？','地面距离 AC＝3 米，竖直距离 BC＝4 米。纸上连 AB 作斜边。',3,4,'斜边与水平地面所夹的是 ∠A，tan A＝BC/AC＝4/3。');
  ratioChart('math.derive-and-check-the-acute-sine-cosine-square-sum-with-pythagoras','已知正弦，如何补出余弦？','取 sin A＝5/13，设 BC＝5，AB＝13。由勾股关系补出 AC。',12,5,'锐角的余弦为正，AC＝√(13²−5²)＝12，cos A＝12/13。');
  const acuteScene=(id,title,task,init,lo,hi,why,mode,c=1)=>movable(id,title,task+' 用金色轨道调节锐角。斜边长度保持不变。',init,lo,hi,1,v=>{
    const A=[62,125],B=polar(A,98,-v),C=[B[0],A[1]],a=sin(v),u=cos(v),j=fmt(a,4),k=fmt(u,4);
    const [h,r1,r2,r3,desc]=mode(v,a,u,j,k);
    return [arcPath(A,98,-90,0,'#c0d5d4',1.7)+polygon([A,B,C])+seg(A,C,blue,3)+seg(B,C,jade,3)+seg(A,B,ochre,2.5)+
      ang(C,A,B,ochre,19)+squareMark(A,C,B,Math.min(8,30*Math.min(a,u)))+mark(B,ochre),
      h,r1,r2,r3,desc+' 图示斜边取 '+c+'，竖直边长'+number(c*a,4)+'，水平边长'+number(c*u,4)+'。'];
  },why,'°','锐角');
  acuteScene('math.translate-sines-cosines-and-tangents-between-the-complementary-angles-of-one-right-triangle','把正弦写成哪个角的余弦？','调到 28°，对比绿色边在两个锐角处的角色。',35,10,80,'28° 与 62° 互余。一个角的对边是另一个角的邻直角边，故 sin28°＝cos62°。',
    (v,a,u,j)=>['两个锐角','sin '+v+'°','cos '+(90-v)+'°','均约 '+j,'两者都用竖直边除以斜边。']);
  acuteScene('math.reject-impossible-trigonometric-values-from-acute-angle-side-length-bounds','正弦读数能否超过一？','题纸上标了 sin θ＝1.2。让角度尽量接近 90°，观察对边与斜边。',42,5,89,'锐角的对边小于斜边，所以 0＜sin θ＜1，1.2 不可能。图中接近端点的读数有舍入。',
    (v,a,u,j)=>['候选值 1.2','角度 '+v+'°','正弦约 '+j,'小于 1','竖直边严格短于斜边。']);
  acuteScene('math.compare-acute-angle-size-using-the-order-of-sine-cosine-and-tangent','锐角增大时，正弦会怎样？','依次调到 22° 和 58°，比较竖直边。',22,8,78,'锐角范围内正弦随角度增大而增大，所以 sin22°＜sin58°。',
    (v,a,u,j)=>['正弦比较','22° 约 0.3746','当前约 '+j,'58° 约 0.848','斜边不变，角变大时对边变长。']);
  acuteScene('math.identify-an-acute-special-angle-from-an-exact-ratio-with-the-function-name-fixed','余弦等于二分之一时是哪一个角？','调节角度，使水平边长度等于斜边一半。',46,10,80,'cos60°＝1/2，锐角范围内对应的角唯一，是 60°。',
    (v,a,u,j,k)=>['目标 cos＝0.5','当前 '+v+'°','余弦约 '+k,rel(u,.5)+' 0.5','蓝色邻边和斜边的比值就是余弦。']);
  acuteScene('math.choose-a-trigonometric-ratio-that-uses-the-known-and-requested-sides-directly','只有对边和角，怎样求斜边？','以斜边取 10 示意。先读出绿色对边，再用对边除以正弦做反向验证。',30,10,80,'sin θ＝对边/斜边，所以斜边＝对边÷sin θ。锐角的正弦为正，可以作除数。',
    (v,a,u,j)=>['已知对边','对边 '+number(10*a,3),'正弦约 '+j,'商 10','直接使用正弦就能关联两条所需的边。'],10);
  acuteScene('math.solve-a-right-triangle-from-the-hypotenuse-and-one-leg-while-preserving-angle-role','斜边十、对边五对应多少度？','让绿色边的读数达到 5，比较它与斜边的比。',45,10,75,'sin θ＝5/10＝1/2，锐角 θ＝30°。',
    (v,a,u,j)=>['斜边 10','对边 '+number(10*a,3),'正弦约 '+j,'角度 '+v+'°','在锐角范围内，正弦与角度一一对应。'],10);
  acuteScene('math.compute-right-triangle-area-from-a-hypotenuse-and-one-acute-angle','怎样把斜边和角转成底与高？','以 c＝10 示意。绿色和蓝色两边垂直，可以分别当作高和底。',35,10,80,'两条直角边为 c sin θ 和 c cos θ。三角形面积为 (c sin θ)(c cos θ)/2。',
    (v,a,u)=>['斜边 c＝10','绿 '+number(10*a,2),'蓝 '+number(10*u,2),'面积 '+number(50*a*u,2),'先按角度还原两条直角边，再相乘除以 2。'],10);
  acuteScene('math.pep9b-old-lean','相对水平和相对竖直的两个角','让斜杆与水平面的夹角为 83°，计算它偏离竖直的度数。',65,5,85,'水平线与竖直线垂直，所以与竖直方向的夹角是 90°−83°＝7°。',
    v=>['两个夹角','与水平 '+v+'°','与竖直 '+(90-v)+'°','和 90°','斜杆上端与竖直边的夹角等于下端锐角的余角。']);
  acuteScene('math.trig-round-last','计算器显示怎样保留四位小数？','调到 35°，比较第五位小数与四舍五入后的结果。',30,10,75,'sin35°≈0.573576…，第五位小数为 7，保留四位得 0.5736。',
    (v,a)=>['角度制 DEG','sin '+v+'°',a.toFixed(7),'≈'+a.toFixed(4),'上行显示到七位小数，下一行按原值保留四位。']);
  acuteScene('math.solve-both-leg-lengths-from-an-acute-angle-and-the-hypotenuse','斜边十六，三十度对边长多少？','保持斜边为 16，把角度调至 30°。',42,12,80,'对边长为 16 sin30°＝16×1/2＝8。',
    (v,a,u,j)=>['c＝16','sin 约 '+j,'对边 16sinθ',number(16*a,3),'斜边乘正弦还原竖直边。'],16);
  acuteScene('math.solve-for-the-hypotenuse-or-other-leg-when-one-leg-and-an-angle-are-known','已知三十度对边为六，怎样反求斜边？','调到 30°。用单位斜边的比值反推实际对边为 6 时的斜边长度。',40,12,80,'6/c＝sin30°＝1/2，故 c＝12。',
    (v,a,u,j)=>['实际对边 6','sin 约 '+j,'c＝6/sinθ',number(6/a,2),'读数框为实际三角形，左图画同角度的单位三角形。']);
  const scaleRT=(id,title,task,degrees,why)=>movable(id,title,task+' 蓝色轮廓是参考图，保持锐角不动，改变绿色三角形的大小。',3,1,5,1,v=>{
    const A=[35,122],B=polar(A,166,-degrees),C=[B[0],A[1]],P=mix(A,B,v/5),Q=mix(A,C,v/5);
    return [polygon([A,B,C],sky,blue)+polygon([A,P,Q],mint,jade)+ang(C,A,B,ochre)+squareMark(A,Q,P,5)+handle(Q,166*cos(degrees)/5),
      '角 '+degrees+'°','斜边 '+v,'对边 '+number(v*sin(degrees),2),'正弦约 '+fmt(sin(degrees),3),
      '两个直角三角形有两组角对应相等，所以相似。对应边按相同倍数变化，边长比不变。'];
  },why,'','斜边长度');
  scaleRT('math.prove-that-acute-angle-side-quotients-stay-fixed-across-similar-right-triangles','为什么大小不同，边长比仍相同？','两个直角三角形以 35° 为参考角。',35,'共有一个 35° 角和一个直角，由两角对应相等知两三角形相似，因此对应边的比值保持。');
  scaleRT('math.determine-whether-given-right-triangle-data-fix-the-shape-and-scale','只给角度能找到唯一的边长吗？','两锐角为 25° 和 65°。',25,'角度只确定相似形。边长可按任意正倍数缩放，还需给一条边才能定大小。');
  inspect('math.use-degree-mode-to-evaluate-an-acute-angle-trig-value-and-round-only-the-result','输入十八时，计算器把它当成什么？','相同的输入数字 18，尝试两种角度模式。蓝点只画终边位置。',['DEG 度','RAD 弧度'],v=>{
    const O=[119,77],a=v?degrees(18):18,B=polar(O,54,-a),P=[B[0],77],z=v?Math.sin(18):sin(18);
    return [d(...O,54,sky,blue,1.5)+seg([55,77],[184,77],ink,1)+seg([119,19],[119,135],ink,1)+seg(O,B,ink,2)+seg(P,B,jade,4)+mark(B,blue,4),
      v?'RAD':'DEG','输入 18',v?'约 1031.32°':'18°','sin≈'+fmt(z,4),v?'18 弧度转过不止一周。相同的数字表示不同的角。':'18 后有度数符号，直接输入 18 时应使用 DEG。'];
  },'求 sin18° 时直接输入 18，要用角度制 DEG。若在弧度制中，需先换成 π/10。');
  movable('math.invert-an-acute-trigonometric-ratio-with-the-correct-function-and-angle-domain','从余弦读数怎样反求角度？','设角度制 DEG。拖动余弦的百分数，调至 82，代表 cos θ＝0.82。',75,50,95,1,v=>{
    const a=acos(v/100),A=[44,124],B=polar(A,111,-a),C=[B[0],124];
    return [polygon([A,B,C])+ang(C,A,B,ochre,23)+seg(A,C,blue,3)+squareMark(A,C,B)+handle(C,1.11),
      '反余弦','cos＝'+v/100,'arccos('+v/100+')','约 '+fmt(a,2)+'°','从比值返回角度用反余弦运算，得到锐角约 '+fmt(a,3)+'°。'];
  },'使用角度制下的 arccos 或 cos⁻¹ 功能，arccos(0.82)≈34.92°。这里的上标表示反函数。','%','余弦百分数');
  movable('math.bound-an-acute-angle-from-the-rounding-interval-of-a-displayed-trigonometric-ratio','舍入为零点五零的界限在哪里？','输入千分数，检查两端 495 和 505。绿色段左端实心，右端空心。',500,490,510,1,v=>{
    const A=[31,76],B=[207,76],x=q=>31+8.8*(q-490),s=(v/1000).toFixed(3),q=(Math.floor((v+5)/10)/100).toFixed(2);
    return [seg(A,B)+r(21,i=>seg([x(490+i),73],[x(490+i),81],blue,1))+seg([75,76],[163,76],jade,5)+
      d(75,76,5,jade)+d(163,76,5,paper,jade,2)+note(75,106,'0.495')+note(163,106,'0.505')+handle([x(v),53],8.8),
      '真值 '+s,'保留两位',q,q==='0.50'?'落入区间':'区间以外','按四舍五入处理，第三位达到 5 则向前一位进一。'];
  },'0.495 会舍入为 0.50，0.505 会舍入为 0.51。所以 0.495≤sin θ＜0.505。','','千分数分子');
  const gradeSlope=(id,title,task,lo,hi,start,step,get,why,name,unit=' 米')=>movable(id,title,task+' 绿色竖直边除以蓝色水平边得到坡度。',start,lo,hi,step,v=>{
    const [x,h,desc]=get(v),T=rtArt(x,h,''),q=h/x;
    return [T.art+ang(T.C,T.A,T.B,ochre,37),'坡度 '+number(q*100,2)+'%','水平 '+number(x),'升高 '+number(h),'角约 '+fmt(atan(q),2)+'°',desc];
  },why,unit,name);
  gradeSlope('math.convert-a-rise-over-run-slope-to-a-perpendicular-distance-model','水平每走四米，竖直升多少？','坡度固定为 1∶4。把水平距离调到 12 米。',4,24,8,2,x=>[x,x/4,'升高量等于水平进深乘 1/4。'],'升高 12×1/4＝3 米。','水平进深');
  gradeSlope('math.convert-a-percent-grade-to-an-inclination-in-degrees-and-check-the-reference','百分之十五等于十五度吗？','图中升高 3 米，水平进深 20 米。改变进深，观察角度。',10,30,15,1,x=>[x,3,'坡角的正切为 3/'+x+'。要从这个比值计算角度，应使用反正切。'],'坡度 3/20＝15%，坡角 θ＝arctan(3/20)≈8.53°。','进深');
  gradeSlope('math.derive-a-minimum-horizontal-run-from-a-maximum-allowed-inclination-in-a-model','固定升高时，进深至少要多少？','纸上模型要求升高 1.2 米，坡度不超过 8%。移动进深，看何时首次达到要求。',8,22,11,1,x=>[x,1.2,x<15?'坡度仍大于 8%。':'坡度不超过 8%。'],'1.2/x≤0.08 且 x＞0，得 x≥15，最少 15 米。','进深');
  gradeSlope('math.locate-a-point-from-two-planar-bearings-by-splitting-a-baseline-at-its-perpendicular-foot','从地图西端量向北转过的角','AB 从西到东，P 在上方，F 是垂足。只画 △AFP，设 PF＝4 作示意。',2,12,6,1,x=>[x,4,'左端为 A，直角点为 F，最上方为 P。相对于 ∠PAF，对边 PF＝4，邻直角边 AF＝'+x+'。'],'以向东的 AF 为始边，正切是 PF/AF。','AF','');
  gradeSlope('math.bound-a-height-estimate-from-the-angle-and-distance-intervals-of-a-trig-model','仰角只知道一个范围，能把高度定到哪里？','水平距离固定为 10 米。把仰角从 30° 拖到 45°。',30,45,35,1,v=>[10,10*tan(v),'眼线以上的高度为 10 tan '+v+'°，随仰角增大而增大。'],'下界 10 tan30°＝10√3/3 米，上界 10 tan45°＝10 米。端点是否计入取决于角度范围是否含端点。','仰角','°');
  gradeSlope('math.tangent-unlabelled','正切三比四，两直角边差两厘米','令两条直角边为 3k 和 4k。调节 k，直到两边相差 2 厘米。',1,6,1,1,v=>[4*v,3*v,'对应两条边的差为 '+v+' 厘米。'],'4k−3k＝2 得 k＝2，所以角 A 的对边长 3×2＝6 厘米。','每份',' 厘米');
  gradeSlope('math.lake-gap-baseline','湖宽是参考角的哪一条边？','AC⊥AB，取 AC 为水平边，∠ACB 在左端。保持正切为 1.5，令 AC＝40 米。',20,60,30,5,v=>[v,1.5*v,'AB/AC＝1.5，竖直方向的绿色边表示待测湖宽 AB。'],'AB＝AC×tan∠ACB＝40×1.5＝60 米。','AC');
  gradeSlope('math.grade-map-step','图上距离怎样换成实际进深？','相邻等高线差 20 米，图上每厘米代表水平距离 100 米。将图距调到 2 厘米。',1,3,1,.5,v=>[v*100,20,'实际水平距离为 '+100*v+' 米。图中水平和升高读数均用米。'],'实际水平距离 2×100＝200 米，平均坡度 20/200＝10%。','图距',' 厘米');
  inspect('math.compute-the-net-grade-of-staged-slopes-by-summing-signed-rises-and-horizontal-runs','两段坡度能直接平均吗？','第一段水平 10、升 3，第二段水平 20、升 1。观察合并后的总升高与总进深。',['第一段','第二段','净坡度'],v=>{
    const A=[29,91],B=[89,73],C=[209,67],P=[A,B,A][v],Q=[B,C,C][v],D=[Q[0],P[1]],x=[10,20,30][v],h=[3,1,4][v];
    return [wire([A,B,C],ink,2.4)+seg(P,Q,ochre,3)+seg(P,D,blue,2)+seg(D,Q,jade,3)+[A,B,C].map(z=>mark(z)).join(''),
      '水平 '+x,'升高 '+h,'坡度 '+fraction(h,x),number(100*h/x)+'%','每段坡度对应的水平距离不同，合并时先把升高量和水平距离分别相加。'];
  },'净坡度为 (3＋1)/(10＋20)＝4/30＝2/15，约 13.33%。');

  const sight=(id,title,task,lo,hi,start,why,mode)=>movable(id,title,task+' 改变视线方向，分清水平参考线与目标连线。',start,lo,hi,1,v=>{
    const a=mode==='up',x=a?10:15/tan(v),h=a?10*tan(v):15,eye=a?1.5:0;
    const {P:[P,Q,G,F]}=fit([[0,a?eye:h],[x,a?h+eye:0],[0,0],[x,0]],148,83,113,80),E=[F[0],P[1]],R=[210,P[1]];
    return [seg([24,G[1]],[211,G[1]],ink,2.7)+seg(G,P,teal,3.5)+seg(P,R,blue,1.6,'4 3')+
      seg(F,a?Q:E,jade,3.6)+seg(P,Q,ochre,2.4)+ang(E,P,Q,ochre,24)+squareMark(P,E,Q)+
      named(P,'P',-10,-8)+named(Q,'Q',11,a?-5:7),'水平线为准',(a?'仰角 ':'俯角 ')+v+'°','水平 '+number(x),a?'总高 '+number(h+eye):'高差 15',
      a?'眼高 1.5 米，眼线上方高差'+number(h)+' 米。两段相加得物顶高度。':'P 处向右的水平射线与向下的视线 PQ 之间为俯角。示意高差取 15 米。'];
  },why,'°',mode==='up'?'仰角':'俯角');
  sight('math.identify-elevation-and-depression-angles-from-local-horizontal-reference-lines','俯角从哪条射线开始量？','从高处的 P 观察低处的 Q。蓝色虚线为观察点的水平射线。',20,65,36,'俯角的顶点在 P，从 P 的水平射线向下量到视线 PQ。','down');
  sight('math.infer-object-height-by-adding-eye-level-to-the-rise-from-horizontal-distance-and-elevation','眼线以上高度怎样换成总高度？','观测点眼高 1.5 米，水平距离 10 米。将仰角调到 45°。',25,55,36,'眼线上方高 10 tan45°＝10 米。加上眼高 1.5 米，物顶离共同地面 11.5 米。','up');
  sight('math.recover-horizontal-distance-from-a-depression-angle-and-the-vertical-drop','已知高差怎样反查水平距？','观测点高出目标 15 米。将俯角调到 45°。',25,65,32,'tan45°＝15/x，得到水平距离 x＝15 米。','down');
  movable('math.solve-target-height-from-two-same-side-elevation-readings-at-a-fixed-instrument-level','近站与远站在目标同一侧','近站到目标水平距离为 x，远站沿同一直线再远 8 米。拖动近站，远站同步平移。',7,2,14,1,x=>{
    const P=[205,119],T=[205,36],N=[205-8*x,119],F=[N[0]-64,119];
    return [seg(P,T,ink,4)+seg(T,N,jade)+seg(T,F,blue)+seg(F,N,blue,4)+seg(N,P,jade,4)+
      named(F,'远',0,13)+named(N,'近',0,13)+named(P,'P',0,13)+handle(N,-8),
      '近站 '+x+' 米','两站差 8 米','远站 '+(x+8)+' 米','同侧相加','从目标到近站再到远站，经过的两段首尾相接。'];
  },'远站的水平距是 x＋8 米。两站在同一侧，且远站离目标更远。',' 米','近站距离 x');
  movable('math.solve-two-opposite-side-elevation-readings-by-splitting-a-known-baseline','两站分居目标两侧，怎样分十八米？','A、B 在目标底部 P 两侧，AB＝18，拖动 P 观察 AP 与 BP。',6,2,16,1,v=>{
    const A=[28,115],B=[208,115],P=[28+v*10,115],T=[P[0],39];
    return [polygon([A,T,B])+seg(A,P,jade,4)+seg(P,B,blue,4)+seg(T,P,ink,3)+named(A,'A',0,15)+named(B,'B',0,15)+named(P,'P',0,15)+handle(P,10),
      'AB＝18','AP＝'+v,'BP＝'+(18-v),'两段相加','AP＋BP＝'+v+'＋'+(18-v)+'＝18 米。'];
  },'P 在 A、B 之间，因此 BP＝18−x 米。',' 米','AP');
  movable('math.resolve-a-map-distance-into-east-west-and-north-south-projections-from-a-bearing','东偏北的路线怎样向北投影？','路线长 16 千米。以向东为起点转向北，调到 30°。',20,5,75,1,v=>{
    const O=[58,125],P=polar(O,99,-v),E=[P[0],125],N=[58,P[1]];
    return [arrow(O,[201,125],ink)+arrow(O,[58,19],ink)+note(39,32,'北')+note(199,141,'东')+polygon([O,E,P])+
      seg(O,P,ochre,3)+seg(O,N,jade,4)+seg(N,P,blue,1.7,'4 3')+seg(P,E,jade,2)+ang(E,O,P,ochre,27)+mark(P),
      '路线长 16','东 '+number(16*cos(v)),'北 '+number(16*sin(v)),'单位 千米','正北投影长度为 16 sin '+v+'°。'];
  },'北向分量是 16 sin30°＝8 千米。','°','东偏北');
  movable('math.compute-hinged-rectangle-projected-area-with-cosine','翻板后，哪个方向不受缩短？','矩形板绕贴桌面的长边翻起。按示例长 8、宽 4，从正上方看投影，调至 60°。',30,0,90,5,v=>{
    const h=68*cos(v);
    return [b(42,88,136,49,ivory,1)+polygon([[42,88],[178,88],[178,88-h],[42,88-h]],sky,blue)+
      seg([42,88],[178,88],jade,3)+note(110,107,'俯视投影')+note(110,128,'绿色为转轴'),
      '长边 8','宽边 4','投影长 8','投影宽 '+number(4*cos(v)),'绕长边转动，投影沿转轴的长度不变。短边的投影长度是原短边乘 cos '+v+'°。'];
  },'作为转轴的长边保持原长，与它平行的另一条长边投影也等长。短边在 60° 时投影减半。','°','翻起');
  movable('math.pep9b-old-baseline','两个观测点能否给出同一个塔高？','两测点同侧，相距 12 米。近点仰角正切为 1，远点为 0.5。两处取同一水平基准。',8,4,18,1,x=>{
    const P=[203,126],N=[203-5.5*x,126],F=[N[0]-66,126],A=[203,126-5.5*x],B=[203,126-2.75*(x+12)];
    return [seg(P,[203,20],ink,2.5)+seg(F,P,ink)+seg(N,A,jade,2.5)+seg(F,B,blue,2.5)+mark(A,jade,4)+mark(B,blue,4)+
      named(F,'远',0,12)+named(N,'近',0,12)+handle(N,-5.5),
      '近距 '+x+' 米','近推高 '+x,'远推高 '+(x+12)/2,x===12?'交点重合':'未重合','近站推得高度 x，远站推得 0.5(x＋12)。同一个目标需使两者相等。'];
  },'令 x＝0.5(x＋12)，解得近站到塔脚的距离为 12 米。',' 米','近站距离');
  movable('math.recover-a-trapezoid-bank-width-from-different-slope-data','底宽怎样拆成三段？','顶宽 4 米，高 6 米。左侧斜长 10 米，右侧竖直与水平之比为 1∶2。调节右侧水平倍数至 2。',1,1,3,.25,v=>{
    const A=[32,111],P=[80,111],Q=[104,111],B=[104+36*v,111],C=[104,75],D=[80,75];
    return [polygon([A,D,C,B])+seg(D,P,blue,1.7,'3 2')+seg(C,Q,blue,1.7,'3 2')+seg(A,P,ochre,4)+seg(Q,B,blue,4)+
      note(56,132,'8')+note(92,132,'4')+note((104+B[0])/2,132,6*v)+note(92,58,'顶宽 4'),
      '高 6 米','左投影 8','右投影 '+6*v,'底宽 '+(12+6*v),'左侧由 √(10²−6²)＝8 求得。右侧水平距离为 6×'+v+'＝'+6*v+' 米。'];
  },'底宽由左侧水平宽、顶宽和右侧水平宽三段相加得到，8＋4＋12＝24 米。','','右侧水平倍数');
  movable('math.correct-a-height-measurement-using-the-top-projection','视线应落在前缘还是最高点的正下方？','仪器到前缘 30 米，仰角 45°。拖动最高点垂足，让它再远 4 米。图中只画眼线以上部分。',2,0,8,1,v=>{
    const A=[57,129],B=[147,129],C=[147+3*v,129],D=[147,39],E=[147+3*v,39-3*v];
    return [polygon([A,C,E])+seg(B,D,ochre,2,'4 3')+seg(E,C,jade,3)+seg(A,E,blue,3)+ang(C,A,E,ochre,26)+mark(C)+mark(B)+mark(D,ochre),
      '仰角 45°','误用 30 米','实际 '+(30+v)+' 米','低估 '+v+' 米','正确水平距离为 30＋'+v+' 米。正切值是 1，水平距离少算多少，高度就少算多少。'];
  },'正确值为 34 tan45°＝34 米。用前缘算成 30 米，低估 4 米。',' 米','再远');
  movable('math.sine-stair-repeat','沿坡量出的长度是哪条边？','坡面每段 10 厘米，连续 3 段升高 12 厘米。让段数从 1 变到 3。',1,1,4,1,v=>{
    const A=[34,122],C=[34+4*v*Math.sqrt(84),122],B=[C[0],122-16*v];
    return [polygon([A,B,C])+ang(B,A,C,ochre,18)+seg(B,C,jade,3)+r(v,i=>seg(mix(A,B,i/v),mix(A,B,(i+1)/v),i%2?blue:ochre,4)+mark(mix(A,B,i/v)))+mark(B),
      '坡长 '+10*v,'升高 '+4*v,'正弦 '+4*v+'/'+10*v,'＝0.4','直坡各处倾角相同，每 10 厘米沿坡长度对应升高 4 厘米。'];
  },'3 段坡长合计 30 厘米，是斜边。sin θ＝12/30＝0.4。',' 段','段数');
  movable('math.lamp-arm-height','转轴不在桌面上，应该扣掉多高？','模型灯转轴高 8 厘米，斜臂仰角的正弦为 0.8。改变臂长，让端点离桌 32 厘米。',25,10,35,1,v=>{
    const O=[61,106],E=[61+1.8*v,106-2.4*v],F=[E[0],106];
    return [seg([29,130],[204,130],ink,3)+seg([61,130],O,ink,4)+seg(O,F,blue,1.5,'3 3')+seg(E,F,jade,2)+
      seg(O,E,ochre,5)+mark(O,ink,5)+bead(...E,6)+note(40,120,'8')+txt(173,E[1]+4,fmt(8+.8*v)+' 厘米',75,ink,13),
      '转轴高 8','升高 '+fmt(.8*v),'端高 '+fmt(8+.8*v),'臂长 '+v,'端点相对转轴的高度为臂长乘 0.8。端点离桌面的高度还要加上 8 厘米。'];
  },'竖直高差为 32−8＝24 厘米。斜臂长 24÷0.8＝30 厘米。',' 厘米','臂长');
  movable('math.folded-gate-gap','与竖壁夹三十度，水平投影用什么比？','两壁间距 60 厘米。两板长 40 与 50 厘米。把它们与竖直方向夹角都调到 30°。',22,10,40,1,v=>{
    const A=[49,133],B=[187,133],P=polar(A,92,-90+v),Q=polar(B,115,-90-v),n=60-90*sin(v);
    return [seg([49,20],A,ink,3)+seg([187,15],B,ink,3)+seg(A,P,jade,4)+seg(B,Q,blue,4)+
      seg(P,[P[0],82],jade,1.5,'3 3')+seg(Q,[Q[0],82],blue,1.5,'3 3')+seg([P[0],82],[Q[0],82],ochre,3)+
      ang([49,20],A,P,ochre,23)+ang([187,15],B,Q,ochre,23),
      '水平投影','左 '+number(40*sin(v)),'右 '+number(50*sin(v)),'间隔 '+number(n),'橙色线段是两端的水平间隔。两个水平投影分别等于各自板长乘 sin '+v+'°。'];
  },'水平投影为 40 sin30°＝20 厘米和 50 sin30°＝25 厘米。间隔为 60−20−25＝15 厘米。','°','与竖壁夹角');
  movable('math.roof-half-span','对称屋面要先算哪一半？','檐高 5 米、正切为 0.6。调节屋脊相对地面的高度至 8 米。',7,6,10,.5,v=>{
    const h=v-5,w=h/.6,A=[119,127-10*v],B=[119-10*w,77],C=[119+10*w,77],O=[119,77];
    return [b(B[0],77,20*w,50,sky,1,ink,1.5)+polygon([A,B,C])+seg(A,O,jade,3)+seg(B,O,blue,3)+squareMark(B,O,A,6)+pointer(A,10)+
      seg([25,127],[212,127],ink,2),'檐高 5','高差 '+h,'半跨 '+number(w),'全跨 '+number(2*w),'屋脊比屋檐高 '+h+' 米。高差除以正切得到半跨，再把它乘 2。'];
  },'半跨为 (8−5)÷0.6＝5 米。屋顶对称，全跨度为 10 米。',' 米','脊高');

  const centre=[118,78],orb=(a,h=51,O=centre)=>polar(O,h,a);
  const disk=(h=51,O=centre,c='#edf7f5')=>d(...O,h,c,blue,1.7);
  const arc=(a,q,c=jade,h=51,O=centre,w=3.6)=>arcPath(O,h,a,q,c,w);
  const onRing=(a,name,r=51,O=centre)=>mark(orb(a,r,O))+txt(...addV(orb(a,r+12,O),[0,4]),name,34,ink,12);
  const circled=(v,letters)=>v.map((a,i)=>onRing(a,letters[i])).join('');
  movable('math.use-an-exterior-angle-to-find-the-sum-of-intercepted-arcs-at-crossing-chords','固定一段弧，交弦所成的角会不变吗？','两弦 AC、BD 在圆内相交于 P。固定弧 AB＝70°，拖动弧 CD 的度数。',60,30,140,2,v=>{
    const a=[-125,-55,90-v/2,90+v/2],[A,B,C,D]=a.map(x=>orb(x)),P=intersection(A,C,B,D);
    return [disk()+seg(A,C)+seg(B,D)+arc(-125,-55)+arc(a[2],a[3],ochre)+ang(A,P,B,blue,17)+circled(a,'ABCD')+named(P,'P',11,0),
      '圆内交弦','弧 AB 70°','弧 CD '+v+'°','∠APB '+(70+v)/2+'°','绿色弧固定，改变橙色弧，交角随之改变。图中两条弧的度数之和是该角的两倍。'];
  },'∠APB 的顶点在圆内。它等于弧 AB 与弧 CD 度数之和的一半，不能只取弧 AB 的一半。','°','弧 CD');
  const sameArc=(id,title,task,z,why)=>movable(id,title,task+' 固定 Q，让 P 沿同一侧的圆弧移动。',255,190,281,1,v=>{
    const a=[90-z/2,90+z/2,v,326],[A,B,P,Q]=a.map(x=>orb(x));
    return [disk()+arc(a[0],a[1],ochre)+wire([A,P,B],jade)+wire([A,Q,B],blue)+seg(A,B,ink,1.3,'3 3')+ang(A,P,B,jade)+ang(A,Q,B,blue)+circled(a,'ABPQ'),
      '所对弧 '+z+'°','∠APB '+z/2+'°','∠AQB '+z/2+'°','角度相等','两个顶点都在圆周，且在弦 AB 的同一侧。图中取弧 AB 为 '+z+'° 作示例。'];
  },why,'°','P 的顺时针方位');
  sameArc('math.compare-sight-angles-for-one-chord-using-a-reference-circle-and-an-exterior-angle','同一个球门，从弧上不同位置看呢？','A、B 是球门端点，两个观察点在同一参考圆的同一侧弧上。',94,'同弧所对圆周角相等，两个视角相等。P、Q 都要与球门端点不同。');
  sameArc('math.compare-inscribed-viewing-angles-on-the-same-side-of-a-fixed-chord','移动圆周角的顶点，角度会改变吗？','固定弦 AB，P、Q 都在弦的上方一侧。',120,'∠APB 与 ∠AQB 同对一条弧 AB，所以两个圆周角相等。');
  movable('math.analyze-an-unattained-sight-angle-when-a-route-ends-at-a-goalpost','观察点和球门端点重合时会发生什么？','P 沿圆周走向球门端点 A。把剩余弧度数移到 0，检查是否还有两条视线。',45,0,95,5,v=>{
    const A=orb(30),B=orb(150),P=orb(30-v);
    return [disk()+seg(A,B,jade,3)+seg(B,P,blue)+(v?seg(A,P,blue)+ang(A,P,B,ochre,14):'')+onRing(150,'B')+
      onRing(30,'A')+(v>23?onRing(30-v,'P'):mark(P,ochre,4)),'弧 PA '+v+'°',v?'两点分开':'P＝A',v?'两条视线':'PA 长为 0',v?'∠APB 60°':'角无定义',
      v?'P 与两端都不同，视角由 PA、PB 两条射线确定。':'P 与 A 重合后，射线 PA 的方向无法确定。'];
  },'顶点不能与构成视线的另一个点重合。当 P＝A，∠APB 无定义。','°','剩余弧 PA');
  movable('math.diameter-right-angle-arc-split','底边中点怎样连到直径圆？','AB＝AC，以 AB 为直径作圆。D、E 分别是圆与 BC、AC 的另一交点。拖动 ∠BAC 至 56°。',48,40,75,1,v=>{
    const A=[119,31],B=polar(A,82,90+v/2),C=polar(A,82,90-v/2),O=mix(A,B),D=mix(B,C),E=project(B,A,C);
    const start=degrees(Math.atan2(B[1]-O[1],B[0]-O[0]));
    return [disk(41,O)+polygon([A,B,C],'#cfeada55')+seg(A,D,jade)+seg(B,E,blue)+arc(start,start-v,ochre,41,O)+
      squareMark(A,D,B,5)+ang(B,A,D,ochre,24)+named(A,'A',0,-12)+named(B,'B',-10,9)+named(C,'C',10,9)+named(D,'D',0,13)+named(E,'E',12,-1),
      '∠BAC '+v+'°','∠ADB 90°','∠BAD '+v/2+'°','弧 BD '+v+'°','直径 AB 所对的圆周角为直角，AD 为底边上的高。等腰三角形顶角被 AD 平分。'];
  },'∠BAD＝56°÷2＝28°。对应弧 BD 度数为 2×28°＝56°。','°','∠BAC');
  movable('math.pep9b-old-chord','把弦对半后，正弦的分子用整弦吗？','圆半径 10。调弦长到 12，OM 是弦的垂直平分线。',10,4,18,1,v=>{
    const O=centre,h=Math.sqrt(100-v*v/4),M=[118,78+5.1*h],A=[118-2.55*v,M[1]],B=[118+2.55*v,M[1]];
    return [disk()+polygon([A,O,B],mint)+seg(O,M,blue)+seg(M,B,ochre,3)+ang(B,O,M,jade,17)+squareMark(O,M,B,5)+named(O,'O')+named(M,'M',0,11)+mark(B)+mark(A),
      '弦长 '+v,'半弦 '+v/2,'半径 10','sin＝'+fraction(v,20),'垂径平分弦，也平分较小圆心角。直角三角形中，正对半角的是半弦。'];
  },'半弦长 12÷2＝6，半径 10，所以半角的正弦为 6/10＝3/5。','','弦长');
  movable('math.prove-the-diameter-is-the-longest-chord-using-the-equality-case','半径七的圆能容纳哪条弦？','把蓝色试条长度依次调到 13、14、15。能成为弦时两端都在圆上。',13,8,16,1,v=>{
    const O=centre,u=7.2*v/2,h=7.2*Math.sqrt(Math.max(0,49-v*v/4)),A=[118-u,78+h],B=[118+u,78+h];
    return [disk(50.4)+seg([67.6,78],[168.4,78],ink,1,'4 3')+mark(O)+seg(A,B,v>14?ochre:blue,3.5)+mark(A)+mark(B),
      '半径 7','直径 14','试条 '+v,v>14?'超出圆':v===14?'恰为直径':'可以作弦','直径是最长的弦。'+(v>14?'即使通过圆心，试条也无法放进圆内。':'试条两端在圆上。')];
  },'弦长不超过 2×7＝14，所以 15 不可能是弦长。','','试条长');
  movable('math.find-nearest-and-farthest-path-lengths-from-a-point-to-a-circle','圆外一点离圆周最近的地方在哪里？','固定 OP＝10、半径为 6。移动圆周点 Q，尝试让 PQ 最短。',65,-180,180,5,v=>{
    const O=[90,78],Q=orb(v,49.2,O),P=[172,78],z=distance(Q,P)/8.2;
    return [disk(49.2,O)+seg(O,P,ink,1.5,'3 3')+seg(O,Q,jade,2.5)+seg(Q,P,ochre,3)+named(O,'O',0,-12)+named(P,'P',11,0)+mark(Q,blue,5),
      'OP＝10','OQ＝6','PQ '+number(z),'最小值 4','由三角不等式，PQ≥OP−OQ。'+(v===0?'Q 在 OP 之间，等号成立。':'把角调到 0° 可令三点按 O、Q、P 的顺序共线。')];
  },'与圆心相连，在靠近 P 的一侧截出半径，最短距离为 10−6＝4。','°','Q 相对 OP 的角');
  inspect('math.prove-that-bisecting-every-intercepted-arc-increases-an-inscribed-perimeter','小弧中点把直路改成了哪条折线？','A、B 是正六边形相邻顶点，M 是小弧 AB 的中点。切换同一对端点之间的路线。',['弦 AB','经 M','对照'],v=>{
    const O=[119,96],A=orb(-120,75,O),B=orb(-60,75,O),M=orb(-90,75,O);
    return [arc(-152,-28,'#8cb7bc',75,O,1.5)+seg(O,A,ink,1)+seg(O,B,ink,1)+(v===0?'':wire([A,M,B],ochre,2.8))+
      (v===1?'':seg(A,B,blue,2.8))+named(A,'A',-13,2)+named(B,'B',13,2)+named(M,'M',0,-9)+named(O,'O',0,12),
      '取半径为 1','弦长 1','折线约 1.035','AM＋MB＞AB','M 在小弧上且不在直线 AB 上，所以 A、M、B 构成非退化三角形。'];
  },'由三角形两边之和大于第三边，AM＋MB＞AB。');
  movable('math.recognize-overlaid-right-isosceles-triangles','两张等腰直角纸片能否通过缩放重合？','固定蓝色纸片斜边为 7，把绿色纸片从斜边 4 放大到 7。',4,2,8,.5,v=>{
    const A=[55,118],B=[181,118],C=[118,55],P=mix(A,B,v/7),Q=mix(A,C,v/7);
    return [polygon([A,B,C],sky,blue)+polygon([A,P,Q],'#95dccaaa',jade)+squareMark(A,Q,P)+ang(P,A,Q,ochre,22)+handle(P,18),
      '两角 45°','蓝斜边 7','绿斜边 '+v,v===7?'全等':'相似不全等','两张纸片有相同的角度 45°、45°、90°。当前对应边的长度比为 '+v+'∶7。'];
  },'原斜边分别为 4 和 7。两三角形相似，相似比 4∶7，原图不全等。','','绿斜边');
  const circlePair=(id,task,q,w,init,why)=>movable(id,'两圆何时出现两个交点？',task+' 沿水平方向移动右圆的圆心。',init,0,12,.5,v=>{
    const s=7.2,A=[78,77],B=[78+s*v,77],touch=v===q+w||v===q-w,meet=v>q-w&&v<q+w,f=v?(q*q-w*w+v*v)/(2*v):0,h=Math.sqrt(Math.max(0,q*q-f*f));
    return [disk(q*s,A)+d(...B,w*s,'#87d5bb55',jade,2)+seg(A,B,ink,1.5,'3 3')+
      (touch||meet?mark([78+s*f,77+s*h],coral,5)+mark([78+s*f,77-s*h],coral,5):'')+mark(A)+handle(B,s),
      '半径 '+q+'、'+w,'圆心距 '+v,touch?(v===q+w?'外切':'内切'):meet?'相交':v>q+w?'外离':v?'内含':'同心','交点 '+(touch?1:meet?2:0)+' 个',
      '半径差 '+(q-w)+'，半径和 '+(q+w)+'。圆心距与这两个边界比较，决定公共点个数。'];
  },why,'','圆心距');
  circlePair('math.classify-two-circles-using-their-center-distance-and-radius-thresholds','半径为 5、4，圆心距调到 9。',5,4,8,'5＋4＝9，圆心距等于半径和，两圆外切。');
  circlePair('math.derive-feasible-center-distance-ranges-for-two-moving-circles','半径为 6、4，寻找恰有两个公共点的区间。',6,4,5,'两圆相交要求 6−4＜d＜6＋4，即 2＜d＜10。两端都只有一个公共点。');
  const testRadius=(id,title,task,h,lo,hi,step,start,why,unit='')=>movable(id,title,task+' 金点代表待比较的位置。',start,lo,hi,step,v=>{
    const s=49/h,O=[95,78],P=[95+s*v,78],on=same(v,h);
    return [disk(49,O)+seg(O,[198,78],ink,1.4,'4 3')+seg(O,P,jade,3)+named(O,'O',0,-13)+handle(P,s),
      '半径 '+h,'OP＝'+fmt(v),'OP '+rel(v,h)+' r',on?'圆上':v<h?'圆内':'圆外',
      '点到圆心的距离'+(on?'等于':v<h?'小于':'大于')+'半径。两者相差 '+fmt(Math.abs(v-h))+unit+'。'];
  },why,unit,'OP');
  testRadius('math.classify-points-relative-to-a-circle-by-distance-or-squared-distance','相差零点一厘米，点在圆上吗？','半径为 6 厘米，取 OP＝6.1 厘米。',6,5,7,.1,6,'6.1＞6，所以 P 在圆外。图形接近边界时要看读数。',' 厘米');
  testRadius('math.circle-reach-range','同一射线上有几个点到圆心正好四米？','半径为 4 米，沿同一方向分别比较 2、4、6 米。',4,2,6,2,2,'距离 2 米在圆内，4 米在圆上，6 米在圆外，恰有一个点在圆上。',' 米');
  movable('math.derive-line-circle-position-from-perpendicular-distance-and-radius','直线越过切点后，交点怎样消失？','半径为 9。移动直线，让圆心到直线的距离依次小于、等于、大于 9。试到 11。',7,0,12,1,v=>{
    const O=[118,87],y=87-5*v,h=5*Math.sqrt(Math.max(0,81-v*v));
    return [disk(45,O)+seg([32,y],[202,y],jade,2.6)+seg(O,[118,y],ink,1.5,'3 2')+mark(O)+(v<10?mark([118-h,y],coral,4.5)+mark([118+h,y],coral,4.5):'')+pointer([194,y],5),
      '半径 9','垂距 '+v,v===9?'相切':v<9?'相交':'相离','交点 '+(v===9?1:v<9?2:0)+' 个','圆心到直线的垂距 '+v+' '+rel(v,9)+' 9。'];
  },'11＞9，直线在圆外，公共点有 0 个。','','垂直距离');

  movable('math.circle-inscribed-angle-arc','同弧所对圆周角和圆心角有何关系？','固定圆周角顶点 P，调整圆心角 AOB 至 86°。',100,36,165,1,v=>{
    const O=centre,a=90-v/2,q=90+v/2,A=orb(a),B=orb(q),P=orb(-90);
    return [disk()+arc(a,q,ochre)+wire([A,O,B],blue,2)+wire([A,P,B],jade,2)+ang(A,P,B,jade,17)+ang(A,O,B,blue,13)+
      circled([a,q,-90],'ABP')+mark(O),'同弧 AB','圆心 '+v+'°','圆周 '+v/2+'°','倍数 2',
      '绿色圆周角与蓝色圆心角截出同一段橙色弧。'];
  },'同弧所对圆周角为圆心角的一半，86°÷2＝43°。','°','∠AOB');
  inspect('math.identify-the-intercepted-arc-of-an-inscribed-angle-without-its-vertex','角的顶点是否也是所对弧的端点？','顶点依次放在 A、B、C 处，绿色标出没有经过顶点的那段弧。',['∠BAC','∠ABC','∠ACB'],v=>{
    const alpha=[-90,20,142],P=alpha.map(a=>orb(a)),i=(v+1)%3,j=(v+2)%3,a=alpha[i],q=alpha[j]+(j<i?360:0);
    return [disk()+arc(a,q,jade)+wire([P[i],P[v],P[j]],ink,2)+ang(P[i],P[v],P[j],ochre)+circled(alpha,'ABC'),
      '顶点 '+'ABC'[v],'端点 '+'ABC'[i],'端点 '+'ABC'[j],'弧 '+['BC','CA','AB'][v],'两条角边在圆上停靠的另外两个点才是弧的端点。'];
  },'∠BAC 的角边分别经过 B 与 C，所对弧的端点是 B、C。');
  movable('math.prove-the-on-a-side-case-of-the-inscribed-angle-theorem','直径旁边的三角形为什么等腰？','AB 为直径，C 在上半圆上移动。调节 ∠AOC，比较 OA 与 OC。',80,32,140,1,v=>{
    const A=orb(180),C=orb(180+v),B=orb(0),O=centre;
    return [disk()+seg(A,B)+polygon([O,A,C])+tick(O,A)+tick(O,C)+ang(O,A,C,ochre)+ang(O,C,A,ochre)+
      circled([180,0,180+v],'ABC')+named(O,'O',0,13),'同圆半径','OA＝OC','∠AOC '+v+'°','底角 '+(180-v)/2+'°','OA、OC 是同一个圆的两条半径。'];
  },'同圆半径相等，所以 △AOC 是等腰三角形，∠OAC＝∠ACO。','°','∠AOC');
  movable('math.use-the-semicircle-right-angle-equivalence-in-both-directions','直径所对的角会随顶点改变吗？','AB 是直径。让 P 沿上半圆移动，不包括直径两端。',65,25,155,1,v=>{
    const A=orb(180),B=orb(0),P=orb(180+v);
    return [disk()+polygon([A,B,P])+arc(0,180,ochre)+squareMark(A,P,B,8)+circled([180,0,180+v],'ABP')+mark(centre),
      'AB 是直径','半圆 180°','∠APB 90°','直角不变','P 在圆周上，∠APB 截出不含 P 的半圆。'];
  },'直径所对的圆周角为 180°÷2＝90°。','°','P 从 A 转过');
  const cyclic=(id,task,start,why,split=90)=>movable(id,'内接四边形的一对对角如何联动？',task+' 拖动 ∠A，比较 ∠C。',start,split===110?60:48,132,1,v=>{
    const alpha=[-90,90-v,270-2*split,90+v];
    const pts=alpha.map(a=>orb(a));
    return [disk()+polygon(pts)+ang(...corner(pts,0),blue,16)+ang(...corner(pts,2),ochre,16)+circled(alpha,'ABCD'),
      '∠A '+v+'°','∠C '+(180-v)+'°','∠B '+split+'°','∠D '+(180-split)+'°','蓝色角和橙色角截出的弧合成整圆，因此两角之和为 180°。'];
  },why,'°','∠A');
  cyclic('math.determine-the-opposite-and-exterior-angles-of-a-cyclic-quadrilateral','将 ∠A 调到 73°，读取不相邻的 ∠C。',73,'内接四边形对角互补，所以 ∠C＝180°−73°＝107°。');
  cyclic('math.test-four-concyclic-vertices-in-a-convex-quadrilateral-with-the-opposite-angle-converse','用圆上的例图观察 68° 和 112° 这对角。凸四边形可用该关系的逆命题判定。',68,'68°＋112°＝180°。凸四边形一对对角互补，就能判定四点共圆。');
  cyclic('math.cyclic-angle-equality-test','逐步调整 ∠A，直到两个对角 ∠A、∠C 相等。',75,'因 ∠A＝∠C 且二者互补，所以两角都为 90°，BD 是直径。',80);
  cyclic('math.cyclic-angle-report','已知 A、B、D 三角是 72°、110°、70°。保持 ∠B 与 ∠D 不变。',72,'∠A 与 ∠C 互补，所以 ∠C＝108°。∠B＋∠D＝180° 也与题设相符。',110);
  movable('math.locate-the-midpoint-of-an-intercepted-arc-with-an-inscribed-angle-bisector','角平分线怎样平分对面的弧？','从圆周点 A 作 ∠BAC 的平分线，交圆于 M。改变两边的张角。',52,25,88,1,v=>{
    const a=[-90,90-v,90+v,90],[A,B,C,M]=a.map(x=>orb(x));
    return [disk()+wire([B,A,C])+seg(A,M,jade)+ang(B,A,M,blue,23)+ang(M,A,C,ochre,23)+arc(a[1],90,blue)+arc(90,a[2],ochre)+circled(a,'ABCM'),
      '∠BAC '+v+'°','半角 '+v/2+'°','弧 BM '+v+'°','弧 MC '+v+'°','相等的圆周角在同圆中所对的弧相等。'];
  },'∠BAM＝∠MAC，所以不经过 A 的弧 BM 与弧 MC 相等。','°','∠BAC');
  movable('math.overlapping-central-arc','扣掉同一段弧，还剩哪两段？','A、B、C、D 顺次在劣弧上。弧 ABC 与 BCD 等长，保持 ∠AOB＝23°，调节公共弧 BC。',68,28,120,1,v=>{
    const a=[-113-v/2,-90-v/2,-90+v/2,-67+v/2];
    return [disk()+r(4,j=>seg(centre,orb(a[j]),ink,1.4))+arc(a[0],a[1],jade)+arc(a[1],a[2],ochre)+arc(a[2],a[3],jade)+circled(a,'ABCD')+named(centre,'O',0,12),
      '公共弧 '+v+'°','弧 ABC '+(23+v)+'°','弧 BCD '+(23+v)+'°','∠COD 23°','两段等弧同时扣掉橙色弧 BC，剩下绿色弧 AB 和 CD。'];
  },'弧 AB＝弧 CD，对应圆心角相等，所以 ∠COD＝23°。','°','公共弧 BC');

  const fan=(id,title,task,n,why)=>movable(id,title,task+' 从标金点的顶点发出，逐条画向非相邻顶点。',0,0,n-3,1,v=>{
    const U=regular(n,centre,56),closed=v===n-3,count=closed?v+1:v;
    return [polygon(U,sky)+r(count,j=>polygon([U[0],U[j+1],U[j+2]],j%2?grass:warm,ink,1.4))+
      r(v,j=>seg(U[0],U[j+2],jade,2.3))+r(n,j=>mark(U[j]))+bead(...U[0],5),
      n+' 边形','对角线 '+v,'三角形 '+count,closed?'划分完成':'还可画 '+(n-3-v)+' 条',
      '从一个顶点依次分割，已得到 '+count+' 块三角形。'+(closed?'没有未分割的多边形。':'蓝色区域还未分成三角形。')+'图示取正多边形，任意凸 '+n+' 边形的计数相同。'];
  },why,' 条','对角线');
  fan('math.jj4a-pa-fan-lines','九边形里一共要新画几条？','从凸九边形一个顶点开始，原有的两条邻边不计。',9,'去掉自身和两个相邻顶点，剩 9−3＝6 个顶点，因此新画 6 条。');
  fan('math.jj4a-pa-polygon-sum','七边形内角怎样分给三角形？','把一个凸七边形从同一个顶点分成三角形。',7,'分成 7−2＝5 个三角形，没有新添内部顶点。五组三角形内角合起来为 5×180°＝900°。');
  fan('math.derive-and-use-the-angle-sum-of-a-quadrilateral-by-drawing-one-diagonal','四边形的一条对角线能分出几块？','从一个顶点连接它的对顶点。',4,'凸四边形分成两个内部不重叠的三角形。');
  fan('math.polygon-fan-count','六边形从一个顶点分完有几块？','固定同一个起点，依次添加对角线。',6,'一共添加 3 条对角线，划分为 6−2＝4 个三角形。');
  fan('math.derive-quadrilateral-angle-sum-by-accounting-for-partition-angles','两组三角形的角合起来是谁的角？','沿一条对角线切开凸四边形，观察起点和对顶点处的角如何拆分。',4,'对角线两端的两对角分别拼回原内角，另外两角未被切开，合起来正好是四边形的四个内角。');
  fan('math.pep4b-split','凸五边形沿两条对角线怎样切开？','从同一点把纸片依次分开，数出内部不重叠的三角形。',5,'5−2＝3，所以能分成 3 个三角形。');
  fan('math.pep5a-angle-fan','六边形纸片能分出多少块三角形？','从同一顶点把所有非相邻顶点连到一起。',6,'连 3 条线分出 4 个三角形。');
  fan('math.bnu-seven-upper-diagonal','从一个顶点出发有几条对角线？','检查六边形的另外五个顶点，排除两侧相邻顶点。',6,'6−3＝3 条。每一条都要连接不相邻的两个顶点。');
  fan('math.bnu-seven-upper-pieces','九边形沿对角线分出几块三角形？','以同一个顶点为所有对角线的端点。',9,'画出 9−3＝6 条对角线，得到 9−2＝7 个三角形。');
  fan('math.derive-convex-polygon-angle-sum-from-a-vertex-fan-triangulation','从同一顶点连线，三角形比新线段多几？','在凸六边形内依次划分。',6,'最后一条对角线将剩下的四边形分成两个三角形，一共 4 个三角形。');
  fan('math.triangulate-a-hinged-polygon-frame-with-nonintersecting-interior-braces','框架加几根对角撑才能分完？','从同一个顶点加撑，要求每个区域最终都是三角形。',6,'六边形从同一顶点引出 6−3＝3 条对角线，所以需 3 根杆。');
  fan('math.bnu-eight-lower-plaza','凸五边形广场需要新连几条线？','只从广场的一个角向非相邻的角连线。',5,'除去起点和相邻两点，还有 5−3＝2 个顶点，共画 2 条。');
  const vertexCount=(id,title,task,why)=>movable(id,title,task+' 增减顶点，观察从一个顶点完全划分后的三角形数。',6,3,12,1,n=>{
    const pts=regular(n,centre,56);
    return [polygon(pts)+r(n-2,i=>polygon([pts[0],pts[i+1],pts[i+2]],i%2?mint:sky,ink,1.5))+bead(...pts[0],5),
      n+' 边形','三角形 '+(n-2),'对角线 '+(n-3),'和 '+180*(n-2)+'°','从一个顶点连向其余不相邻的顶点。内角和等于 '+(n-2)+'×180°。'];
  },why,'','边数');
  vertexCount('math.invert-polygon-total-angle-formula-and-check-the-integer-side-count','内角和九百度时有几条边？','用三角形数量反推原图边数。','(n−2)×180°＝900°，得到 n＝7。');
  vertexCount('math.bnu-eight-lower-reverse','分成七个三角形，原来有几个顶点？','让彩色三角形的数目达到 7。','n−2＝7，所以 n＝9。');
  movable('math.count-all-polygon-diagonals-with-an-unordered-endpoint-double-count-check','从所有顶点连线，重复算了几次？','凸七边形的七个顶点轮流出发。蓝线已计入一次，绿线已从两端各计入一次。',1,0,7,1,v=>{
    const P=regular(7,centre,57);let count=0,twice=0,art=polygon(P,sky);
    P.forEach((a,i)=>P.forEach((q,j)=>{
      if(j<=i+1||j-i===6||i>=v)return;
      count++;twice+=j<v;art+=seg(a,q,j<v?jade:blue,1.7);
    }));
    return [art+r(7,i=>mark(P[i],i<v?ochre:ink,4)),'出发点 '+v,'记录 '+4*v+' 次','重复 '+twice,'不同 '+count+' 条',
      '已有 '+v+' 个顶点发出对角线。每条线从两个端点都出发时，记录两次。'];
  },'每个顶点发出 7−3＝4 条。合计 7×4 次，每条算两次，所以有 7×4÷2＝14 条。','','出发顶点数');
  inspect('math.read-polygon-vertex-order-and-distinguish-adjacent-sides-from-diagonals','哪条连接了两个不相邻顶点？','按边界顺序读取 K、L、M、N。依次点亮候选线段。',['KM','MN','NK'],v=>{
    const pts=[[38,114],[70,31],[173,40],[198,115]],indices=[[0,2],[2,3],[3,0]][v];
    return [polygon(pts)+seg(pts[indices[0]],pts[indices[1]],v===0?jade:blue,4)+labels(pts,'KLMN'),
      ['KM','MN','NK'][v],v?'相邻顶点':'不相邻顶点',v?'在边界':'经过内部',v?'边':'对角线','线段两端都必须是顶点。只有不相邻的两个顶点连成对角线。'];
  },'K 与 M 不相邻，因此 KM 是对角线。');
  movable('math.derive-polygon-interior-angle-sum-from-an-interior-point-and-subtract-a-full-turn','从内部一点向五个顶点连接','O 位于凸五边形内。逐条连接 O 与五个顶点，注意这与从顶点出发不同。',1,0,5,1,v=>{
    const pts=regular(5,centre,57),O=[109,83],n=v===5?5:Math.max(v-1,0);
    return [polygon(pts,sky)+r(n,j=>polygon([O,pts[j],pts[(j+1)%5]],j%2?mint:warm))+r(v,j=>seg(O,pts[j],jade))+mark(O),
      '内部点 O','连接 '+v+' 条','三角形 '+n,'全连后 5 块','每一个三角形都以五边形的一条边为底，顶点在 O。'];
  },'每条边对应一个三角形，因此得到 5 个三角形。','','连线数');
  const fanAngles=(id,title,task,angles,why)=>movable(id,title,task+' 将角片顶点重合，沿同一方向把各角依次紧贴排好。',1,1,angles.length,1,v=>{
    const O=[117,78];let a=0;
    const art=r(v,i=>{const z=a+angles[i],g=arcPath(O,55,-a,-z,[pool,grass,gold,'#efa285'][i],0,true)+seg(O,orb(-a,55,O),ink,1.4);a=z;return g});
    return [art+seg(O,orb(-a,55,O))+mark(O),'已拼 '+v+' 块','合计 '+a+'°','当前 '+angles[v-1]+'°',a===180?'一个平角':a===360?'一个周角':'继续观察',
      '所示角片为 '+angles.join('°、')+'°。当前累计角度 '+a+'°。'];
  },why,'','角片数');
  fanAngles('math.bnu-four-lower-straight-sum','三个角拼成一条直线，有多少度？','三角形的三个角片分别为 43°、65°、72°，作示例。',[43,65,72],'末边与起始边反向共线，拼成平角，合计 180°。');
  fanAngles('math.triangle-interior-angle-sum-missing-angle','怎样摆三个角片才没有漏角？','取同一个三角形的三个内角，本例是 36°、54°、90°。',[36,54,90],'顶点对齐，边与边相接，不留缝、不重叠。另两边组成一条直线，说明和为 180°。');
  fanAngles('math.bnu-five-upper-quad-fullturn','四边形相框的四个角合起来转几度？','示例四角为 80°、100°、65°、115°。',[80,100,65,115],'四边形四个内角之和是 360°，恰好组成一周。');
  fanAngles('math.bnu-eight-lower-quad','三个角已知，怎样找到余角？','四边形三个连续内角依次是 83°、112°、76°。先排前三块，再看缺口。',[83,112,76,89],'四边形内角和为 360°，余角 360°−83°−112°−76°＝89°。');
  movable('math.bnu-five-upper-tiled-junction','每片中心角六十度，铺满一周要几片？','把等边三角形依次贴着前一片放置，观察中心周围的空缺。',3,1,6,1,v=>{
    const q=regular(6,centre,57,0);
    return [r(v,i=>polygon([centre,q[i],q[(i+1)%6]],i%2?grass:pool))+mark(centre),
      '每角 60°','已拼 '+v+' 片','合计 '+60*v+'°','余 '+60*(6-v)+'°','每片贡献一个 60° 角。中心周围整圈为 360°。'];
  },'360°÷60°＝6，需要 6 片等边三角形。','','片数');
  twoAngles('math.triangle-angle-log-correction','第三个角误记为 63°，用实测的两个角复原它。',48,72,'第三角应为 180°−48°−72°＝60°，误记多了 3°。');
  angleShares('math.triangle-interior-angle-constraints-use-sum-and-positive-check',[2,3,5],'最大角','最大角为 180°×5/(2＋3＋5)＝90°。');
  movable('math.distinguish-angle-measurement-from-general-triangle-proof','误差来自哪一步测量？','三个读数是 61°、78°、40°。前两项先固定，改变第三项，看合计偏差。',40,37,45,1,v=>{
    const O=[117,110],a=139+v;
    return [seg([30,110],[204,110],ink,1.4,'3 3')+arcPath(O,76,0,-61,pool,0,true)+arcPath(O,76,-61,-139,grass,0,true)+
      arcPath(O,76,-139,-a,gold,0,true)+seg(O,orb(-a,76,O))+mark(O),'读数之和',a+'°','理论 180°','相差 '+Math.abs(180-a)+'°',
      '图中只是三次读数的接量。总误差不能单独证明哪一个读数不准。'];
  },'61°＋78°＋40°＝179°，与 180° 相差 1°。','°','第三次读数');
  inspect('math.choose-an-angular-instrument-by-measurement-range-and-precision','两个量角任务各应看哪组范围？','量角器外角档 0° 至 320°，内角档 40° 至 130°。选择样件，橙色点表示所需读数。',['甲 外角 300°','乙 内角 135°'],v=>{
    const O=centre,a=v?40:0,q=v?130:320,x=v?135:300;
    return [disk()+arc(-a,-q,jade,51,O,6)+seg(O,orb(0),ink)+seg(O,orb(-x),ochre)+bead(...orb(-x),6),
      v?'内角档':'外角档',a+'° 至 '+q+'°','读数 '+x+'°',v?'超出 5°':'在量程内','绿色弧表示该档能量的范围。'+(v?'135° 大于上限 130°。':'300° 落在 0° 与 320° 之间。')];
  },'只按量程，样件甲可测，样件乙超出内角档的上限。');
  inspect('math.bnu-seven-upper-regular','各边相等和各角相等要同时满足吗？','按图依次对比四种轮廓，检查两类条件。',['矩形','正方形','菱形','直角△'],v=>{
    const pts=[[[49,48],[185,48],[185,108],[49,108]],[[72,33],[162,33],[162,123],[72,123]],[[38,78],[117,34],[196,78],[117,122]],[[43,116],[182,116],[182,37]]][v];
    return [polygon(pts)+r(pts.length,i=>ang(...corner(pts,i),i%2?blue:jade,13)+((v===1||v===2)?tick(pts[i],pts[(i+1)%4]):'')),
      '两个条件',v===1||v===2?'各边相等':'边不全等',v<2?'各角相等':'角不全等',v===1?'正多边形':'条件不足',
      ['长宽不等的矩形各角相等，但相邻边不等。','正方形四边相等，四角均为直角。','非正方形菱形四边相等，但相邻角不等。','直角三角形的三个角不可能都相等。'][v]];
  },'正多边形要求各边相等且各角相等。选项中只有正方形同时满足。');
  movable('math.use-the-sum-of-interior-angles-to-locate-the-intersection-side-of-a-transversal','两直线在截线的哪一侧相遇？','东向为右。调整上方的同旁内角到 68°，下方保持 103°。图中两条斜线向右延伸。',68,64,85,1,v=>{
    const A=[36,50],B=[36,76],t=tan(90-v),u=tan(13),x=v===77?null:26/(t-u),q=x!==null&&x>0&&x<180;
    return [seg([36,25],[36,134])+seg(A,[213,50+177*t],blue)+seg(B,[213,76+177*u],jade)+ang(B,A,[213,50+177*t],ochre,14)+ang(A,B,[213,76+177*u],ochre,14)+
      note(182,33,'向东 →')+(q?mark([36+x,50+x*t],coral,5):''),
      '同旁内角','上 '+v+'°','下 103°','和 '+(103+v)+'°','两角和'+(v===77?'为 180°，两直线平行。':v<77?'小于 180°，向东延长会相交。':'大于 180°，向西延长会相交。')+(q?'交点已标红。':'')];
  },'68°＋103°＝171°＜180°。根据第五公设，两线充分延长后在这一侧，即东侧相交。','°','上方角');
  movable('math.bnu-eight-lower-compare','底角各增加一点，顶角减少多少？','以两底角初始为 45° 和 50° 示意。调节变化进度至 100%，分别增加 5° 与 7°。',0,0,100,10,v=>{
    const a=45+.05*v,q=50+.07*v,{P:[B,C,D]}=fit(tri(a,q));
    return [polygon([B,C,D])+ang(C,B,D,blue)+ang(B,C,D,jade)+ang(B,D,C,ochre)+labels([B,C,D],'BCD'),
      '底角变化','＋'+fmt(a-45)+'°　＋'+fmt(q-50)+'°','顶角 '+fmt(180-a-q)+'°','少 '+fmt(.12*v)+'°',
      '内角和不变，两个底角增加的度数之和就是顶角减少的度数。'];
  },'不论原来的底角是多少，若变化后仍为三角形，顶角就减少 5°＋7°＝12°。','%','变化进度');
  const regularAngle=(id,title,task,start,why,test=false)=>movable(id,title,task+' 改变正多边形边数，看外角和内角的关系。',start,3,14,1,n=>{
    const pts=regular(n,centre,46),A=pts[0],B=pts[1],Q=addV(B,times(unit(A,B),16));
    return [polygon(pts)+seg(B,Q)+ang(A,B,pts[2],jade,11)+ang(pts[2],B,Q,ochre,12)+wire([A,centre,B],blue,1.5)+ang(A,centre,B,blue,15),
      n+' 边形','每转 '+number(360/n)+'°','内角 '+number(180-360/n)+'°','和 180°',
      '正多边形每次转角是 360°÷'+n+'，和相邻内角互补。'+(test&&(n===6||n===7)?'这个内角在 120° 到 135° 之间，含 120°。':'')];
  },why,'','边数');
  regularAngle('math.bnu-eight-lower-walkway','沿步道走一周要转几次？','调至正八边形，观察橙色外角。',7,'正八边形转一周的角度共 360°，每次转 360°÷8＝45°。');
  regularAngle('math.bnu-eight-lower-regular','正十二边形的每个内角怎样求？','把边数调到 12，绿色标出内角。',9,'正十二边形每个外角为 360°÷12＝30°，每个内角是 150°。');
  regularAngle('math.feasible-regular-corner-band','哪些正多边形的内角落在区间里？','试调到内角至少 120° 且小于 135°。',5,'120°≤180°−360°/n＜135°，得 6≤n＜8，正整数边数为 6 或 7。',true);
  movable('math.mosaic-interior-edge-inventory','两块正八边形之间还剩多少角度？','两块正八边形整边拼合于一个内部顶点，各占 135°。改变第三块的边数，比较中心的三个内角。',5,3,8,1,n=>{
    const O=centre,alpha=180-360/n;
    return [arcPath(O,56,0,135,grass,0,true)+arcPath(O,56,135,270,pool,0,true)+arcPath(O,49,270,270+alpha,'#ec923599',0,true)+
      [0,135,270,270+alpha].map(q=>seg(O,orb(q,56),ink,1.3)).join('')+mark(O),
      '余角 90°',n+' 边形','内角 '+number(alpha)+'°',n===4?'恰好拼满':n===3?'留有空隙':'产生重叠',
      '只画共同顶点附近的三个角。已占 2×135°＝270°，加第三块共'+number(270+alpha)+'°。'];
  },'剩余 360°−2×135°＝90°。内角为 90° 的正多边形是正方形。','','第三块边数');

  movable('math.count-triangulations-by-the-unique-triangle-on-a-chosen-polygon-edge','三角形个数与不同剖法相同吗？','凸五边形顶点编号固定，换一个顶点作两条不相交对角线的公共端点。',1,1,5,1,v=>{
    const P=regular(5,centre,48),pt=i=>P[(v+i-1)%5];
    return [polygon(P)+r(3,i=>polygon([pt(0),pt(i+1),pt(i+2)],[sky,warm,mint][i]))+
      P.map((a,i)=>named(a,String(i+1),0,i===2||i===3?12:-11)).join('')+bead(...pt(0),5),
      '顶点 '+v,'对角线 2','每次 3 块','共 5 种','任意两条不相交的五边形内部对角线都要共用一个端点。顶点有固定标记，换端点就换一种剖法。'];
  },'每次剖分得到 5−2＝3 个三角形。五边形的两条剖分对角线必共用一个端点，共有 5 种剖法。','','公共顶点');
  const visitRing=(id,title,task,n,start,skip,hi,origin,why,initial=1)=>movable(id,title,task+' 沿顺时针方向移动金点。',initial,0,hi,1,v=>{
    const p=regular(n,centre,49),idx=k=>(start-origin+k*skip)%n,A=p[idx(0)],B=p[idx(v)],deg=v*skip*360/n;
    const names=n>12?'':r(n,i=>onRing(-90+360*i/n,String(i+origin),49));
    const chain=Array.from({length:v+1},(_,i)=>idx(i)+origin);
    return [disk(49)+r(n,i=>mark(p[i],ink,2.7))+r(v,i=>seg(p[idx(i)],p[idx(i+1)],jade,2.5))+names+
      (n===12?seg(centre,A,blue)+seg(centre,B,ochre)+(v?arc(-90,-90+deg,ochre,19):''):'')+mark(A,blue,4.2)+bead(...B,5),
      '起点 '+start,'已走 '+v+' 步','当前 '+(idx(v)+origin),'累计 '+deg+'°','依次到达 '+chain.join(' → ')+'。每步跨 '+skip+' 个小间隔。'];
  },why,'','步数');
  visitRing('math.count-intervals-between-knots-on-a-closed-right-triangle-cord','二十四号之后的下一格怎样数？','24 个标记从 1 数到 24，21 号在左上方。转到 5 号，按经过的间隔计数。',24,21,1,12,1,'从 21 到 24 跨 3 格，24 到 1 跨 1 格，1 到 5 跨 4 格，共 8 个间隔。',0);
  visitRing('math.trace-every-other-vertex-to-see-whether-a-star-path-visits-all-vertices-before-closing','每次隔一点连接，几步回到原位？','圆周五等分，编号从 1 起。跳过一个点相当于走两个间隔。',5,1,2,5,1,'顺序为 1→3→5→2→4，再回到 1。');
  visitRing('math.trace-a-star-pattern-by-a-fixed-step-around-equally-spaced-circle-points','五等分圆周，第一跳停在哪里？','编号从 0 开始，每步前进 2 个编号。',5,0,2,5,0,'从 0 按顺序越过 1，第一跳落在 2。',0);
  visitRing('math.polygon-mark-skip','跳过两个顶点，要转过几个间隔？','正十二边形中把 A 标为 1 号。移动到跳过 2、3 号后的第一个顶点。',12,1,1,5,1,'每一小段为 360°÷12＝30°。跳过两个点，实际走三段，共 90°。');
  const rosette=(id,title,task,n,why,hex=false)=>movable(id,title,task+' 调整图形相对底图的转角，观察第一次重新对齐。',10,0,360/n*2,5,v=>{
    const O=centre,petal=(j,a,back)=>{
      const angle=j*360/n+a;
      return at(...O,p('M0 -4 Q-21 -37 0 -55 Q21 -37 0 -4Z',back?'#e0eaf3':'#6ac3a288',back?blue:jade,1.5),1,angle);
    };
    const art=hex?polygon(regular(6,O,54,0),sky,blue)+polygon(regular(6,O,54,v),'#86cfac88',jade):
      r(n,j=>petal(j,0,true))+r(n,j=>petal(j,v,false))+bead(...O,7);
    return [art,'共 '+n+' 份','转 '+v+'°',v%(360/n)?'未对齐':'对齐','一份 '+360/n+'°','每个部分大小相同、角距相等。对齐时，绿色轮廓与蓝色底图重合。'];
  },why,'°','转角');
  rosette('math.identify-the-least-positive-rotation-of-a-finite-symmetric-pattern','正六边形转过多小的正角能重合？','图形没有额外标记。',6,'相邻顶点的夹角为 360°÷6＝60°，最小正重合角为 60°。',true);
  rosette('math.bnu-six-lower-flower-turn','八片相同花瓣怎样轮换？','把每片花瓣移到相邻一片的位置。',8,'平均分成八份，转 360°÷8＝45°。');
  rosette('math.bnu-eight-lower-emblem','九瓣徽标每次转多少度？','九片花瓣均匀排布。',9,'整周 360° 均分成九份，相邻花瓣相差 40°。');
  rosette('math.distinguish-a-rotor-pattern-period-from-a-marked-blade-period','三重旋转对称的最小角','三片完全相同的叶片，中心每一扇区相等。',3,'360°÷3＝120°。小于 120° 的正角不能让三片重新重合。');
  const radialSlices=(id,title,task,n,why,side=null)=>movable(id,title,task+' 沿半径依次连出等腰三角形。',1,0,n,1,v=>{
    const P=regular(n,centre,53,0);
    return [disk(53)+polygon(P,sky)+r(v,i=>polygon([centre,P[i],P[(i+1)%n]],i%2?grass:warm,ink,1.6))+
      r(n,i=>mark(P[i]))+mark(centre),'正 '+n+' 边形','已取 '+v+' 份','每角 '+360/n+'°',side||'对应弦等长',
      '同一个圆上，每份圆心角相同，左右两边都是半径，截出的弦等长。'+(n===6?'每份三角形的三个角都为 60°。':'')];
  },why,'','三角形数');
  radialSlices('math.same-perimeter-tile-coverage','同样周长，正六边形怎样分成六份？','正方形与正六边形的周长均为 24 厘米。取六边形，比较每份三边。',6,'正六边形边长 24÷6＝4 厘米。连接中心后每个等边三角形的边长都是 4 厘米。','每边 4 厘米');
  radialSlices('math.step-off-a-circles-radius-as-six-equal-hexagon-chords-with-a-compass','圆周上截六条等弦，圆规要张多开？','正六边形内接于同一个圆。',6,'中心与相邻两顶点形成等边三角形，圆规开口应等于圆的半径。','边长＝半径');
  radialSlices('math.bound-pi-from-perimeters-of-inscribed-and-circumscribed-regular-polygons','用内接六边形估计圆周率','半径为 1，比较六条弦和六段弧，蓝边是圆周。',6,'每条弦短于所对弧，因此 6＜2π，得到 π＞3 的下界。','弦长合计 6');
  radialSlices('math.prove-an-inscribed-polygon-regular-when-its-successive-arcs-are-equal','圆周八等分后，为什么八条边一样长？','观察相邻顶点和圆心组成的小三角形。',8,'圆心角均为 45°，同圆等弧所对的弦相等，所以八边等长。');
  radialSlices('math.derive-area-of-a-regular-polygon-from-perimeter-and-apothem','用共同高把正方形分成四份','周长 48 厘米，边心距 6 厘米。每份三角形的底都是一条边。',4,'每份底为 12 厘米、高为 6 厘米。总面积为 48×6÷2＝144 平方厘米。','每份面积 36');
  const apothem=(id,title,task,n,radius,why)=>movable(id,title,task+' 改变外接圆半径，比较半径 OA 与中心到边的垂距 OM。',radius,n===4?8:5,n===4?18:12,1,v=>{
    const radius=n===4?v/Math.SQRT2:v,h=n===4?4*radius:4.7*v,O=centre,pts=regular(n,O,h,-90-180/n),M=mix(pts[0],pts[1]),N=mix(pts[n/2],pts[n/2+1]),z=radius*cos(180/n);
    return [disk(h)+polygon(pts)+seg(M,N,jade,2.4)+seg(O,pts[0],blue,2.4)+squareMark(pts[1],M,O,Math.min(h/4,6))+
      named(O,'O',10,4)+named(M,'M',6,-10)+named(pts[0],'A',-10,-4),
      '正 '+n+' 边形','半径 '+number(radius),'边心距 '+number(z),'宽 '+number(2*z),'蓝色为半径，绿色整段为两条相对平边间的垂直距离。OM 是绿色线段的一半。'];
  },why,'',n===4?'边长':'外接圆半径');
  apothem('math.calculate-across-flats-width-of-a-regular-hexagon-with-an-apothem','六角形的对边宽应量哪一段？','比较正六边形跨顶点的直径和相对边的垂距。',6,10,'两条相对边平行且到中心等距，对边宽等于两倍边心距。');
  apothem('math.separate-center-angle-circumradius-and-apothem-in-a-regular-polygon','哪个量是正六边形的内切圆半径？','A 为顶点，M 是相邻边的中点。',6,9,'OM 垂直于边，是边心距，也等于内切圆半径。');
  apothem('math.solve-regular-polygon-side-length-or-apothem-from-a-half-center-triangle','正方形边心距与外接半径怎样区别？','目标正方形边长 14，外接圆半径 7√2。把边长调到 14，观察蓝色半径和绿色垂距的区别。',4,14,'正方形边心距等于边长的一半，故为 14÷2＝7。也可由 √((7√2)²−7²)＝7 验证。');
  movable('math.derive-a-regular-hexagon-vertex-height-from-its-circumradius','从第一象限顶点向横轴投影','正六边形以原点为中心，最右端顶点在 (8,0)。把半径调到 8，读取上方邻点的横坐标。',6,4,10,1,v=>{
    const h=v*5.8,P=regular(6,centre,h,0),A=P[5],F=[A[0],78];
    return [polygon(P)+seg([43,78],[194,78],ink,1.3)+seg([118,19],[118,137],ink,1.3)+seg(centre,A,blue)+seg(A,F,jade,1.7,'3 3')+
      seg(centre,F,ochre,4)+mark(A)+handle(P[0],5.8),'转角 60°','半径 '+v,'横坐标 '+v/2,'纵坐标约 '+fmt(v*sin(60)),'横坐标为半径乘 cos60°，恰为半径的一半。'];
  },'正六边形相邻半径夹角 60°，横坐标 8 cos60°＝4。','','半径');
  movable('math.calculate-clearance-for-a-centered-disc-in-a-polygonal-frame','圆到边框内侧还剩多宽？','正六边形外接半径 10 厘米，边框垂直宽 1 厘米。尝试圆半径 6.6 和 6.7，比较所剩间隔。',6,5,8,.1,v=>{
    const a=10*cos(30),gap=a-1-v;
    return [polygon(regular(6,centre,60,0),warm,ochre)+polygon(regular(6,centre,6*(a-1)/cos(30),0),paper,ink)+disk(6*v)+
      seg(centre,[118,78-6*v],blue)+seg([118,78-6*v],[118,78-6*(a-1)],jade,3)+mark(centre),
      '边心距 5√3','框宽 1','间隔 '+number(gap,3),gap>=1?'留足 1 厘米':'间隔不足','间隔＝外边心距−边框宽−圆半径。轨道每步 0.1 厘米，精确上限用根式表示。'];
  },'最大半径为 10 cos30°−1−1＝5√3−2 厘米，约 6.660 厘米。',' 厘米','圆半径');
  inspect('math.evaluate-a-paper-strip-pentagon-by-separating-measurement-variation-from-geometric-proof','纸条围成的图形接近正五边形吗？','对比理想样片与一个顶点移位的样片。分别突出各边和各内角。',['理想样片','比边长','比内角'],v=>{
    const P=regular(5,centre,54);if(v)P[1]=addV(P[1],[22,12]);
    const values=P.map((p,j)=>v===2?measure(...corner(P,j)):distance(p,P[(j+1)%5]));
    return [polygon(P)+r(5,i=>v===2?ang(...corner(P,i),i%2?jade:blue,17):seg(P[i],P[(i+1)%5],i%2?jade:blue,3)),
      v===2?'内角范围':'图示边长','最小 '+fmt(Math.min(...values),1),'最大 '+fmt(Math.max(...values),1),v===2?'度':'图示单位','比较五条边和五个内角，各看最大、最小读数。图中长度只用于相互比较。'];
  },'需要记录五条边长和五个内角，检查边长是否接近相等、内角是否接近 108°。');
  inspect('math.construct-an-inscribed-square-and-justify-the-minimum-disk-radius-from-its-diagonal','两条垂直直径怎样连出正方形？','先看四个端点，然后沿圆周顺次相连。',['看直径','沿圆周连','比较角'],v=>{
    const P=regular(4,centre,54,0);
    return [disk(54)+(v?polygon(P):'')+seg(P[0],P[2],blue)+seg(P[1],P[3],jade)+squareMark(P[0],centre,P[1])+
      r(4,i=>mark(P[i])+(v===2?squareMark(...corner(P,i),7):'')),'四个端点','等分圆周','每份 90°',v?'内接正方形':'两条直径','相邻端点之间的弧相等，弦也相等。每个内角所对的都是直径。'];
  },'沿圆周依次连接两条互相垂直的直径的四个端点，得到内接正方形。');
  inspect('math.derive-an-inscribed-equilateral-triangle-or-dodecagon-from-six-division-points','正六边形怎样直接选出等边三角形？','顶点依次为 A、B、C、D、E、F。对照连续取点和间隔取点。',['ABC','ACE','BDF'],v=>{
    const P=regular(6,centre,50,0),tri=[[0,1,2],[0,2,4],[1,3,5]][v].map(i=>P[i]);
    return [polygon(P,sky)+polygon(tri,warm,ochre)+labels(P,'ABCDEF'),['ABC','ACE','BDF'][v],
      v?'间隔相等':'间隔不同',v?'三边相等':'边不全等',v?'等边三角形':'等腰三角形',
      v?'每条弦都跨两个小间隔，共跨六个间隔。':'连续取三点，长边跨两段，另外两条边各跨一段。'];
  },'可以选 A、C、E 或 B、D、F。每隔一个点取一个，所成三角形三边相等。');
  movable('math.prove-a-regular-polygon-remains-regular-when-its-side-midpoints-are-joined','七条边中点相连，会得到什么？','正七边形边长相等，各边中点到中心等距。依次连接中点。',3,0,7,1,v=>{
    const P=regular(7,centre,57),M=P.map((p,i)=>mix(p,P[(i+1)%7]));
    return [polygon(P,sky)+r(7,i=>seg(centre,M[i],ink,1,'3 3')+mark(M[i]))+r(v,i=>seg(M[i],M[(i+1)%7],jade,3)),
      '7 个中点','已连 '+v+' 边','中心角相等',v===7?'正七边形':'继续连接','相邻中点对应的中心角均为 360°/7，且都在同一圆上。'];
  },'七个中点是同一个圆的七等分点，顺次连接得到较小的正七边形。','','连线数');
  const clockFace=(id,title,task,h,m,hi,inc,init,why,mode)=>movable(id,title,task+' 时针和分针都连续转动。',init,0,hi,inc,v=>{
    const min=m+(mode===1?60*v:v),hour=h+min/60,a=30*hour-90,q=6*min-90,u=Math.abs((q-a)%360),diff=Math.min(u,360-u),O=centre,angle=mode===1?v*30:v*6;
    const time=String(Math.floor(hour)%12||12)+':'+String(min%60).padStart(2,'0');
    return [disk(56)+r(12,i=>seg(orb(30*i,49),orb(30*i,55),ink,2))+seg(O,orb(a,31),blue,4)+seg(O,orb(q,45),jade,2.6)+
      (mode===0?ang(orb(a),O,orb(q),ochre,21):!v?'':arc(mode===1?h*30-90:6*m-90,(mode===1?h*30-90:6*m-90)+angle,ochre,41))+mark(O),
      '钟面 '+time,'时针 '+fmt((a+90)%360)+'°','分针 '+fmt((q+90)%360)+'°',mode===0?'夹角 '+diff+'°':'扫过 '+angle+'°',
      '起始方向取十二点刻度，顺时针计算。蓝色为时针，绿色为分针。'];
  },why,mode===1?' 时':' 分','经过时间');
  clockFace('math.find-the-smaller-angle-between-two-continuously-moving-clock-hands','三时二十分，时针还在三点刻度吗？','从 3 点出发，调到 20 分钟。',3,0,40,1,10,'分针走了 120°，时针已在 90°＋10°＝100° 处，较小夹角为 20°。',0);
  clockFace('math.bnu-seven-upper-clock','两点到五点，时针走了多少度？','从 2 点整开始，以一小时为步长。',2,0,5,1,1,'三个小时，时针每小时走 30°，共 90°。',1);
  clockFace('math.convert-clock-hand-time-to-an-oriented-rotation-angle','九点十分到九点三十五分，分针扫过多少度？','从 9 点 10 分出发，调整经过的分钟数。',9,10,40,1,10,'经过 25 分钟，分针每分走 6°，共扫过 150°。',2);

  const traceOrbit=(id,title,task,h,lo,hi,start,why)=>movable(id,title,task+' 保持圆心 O 和两点间距离不动，改变笔尖方位。',start,lo,hi,5,v=>{
    const O=centre,A=orb(v),q=v-lo;
    return [disk(51,O,paper)+(q===360?d(...O,51,'none',jade,4):q?arc(lo,v,jade):'')+
      seg(O,A,ochre,2.8)+mark(O)+bead(...A,5),'固定中心 O','半径 '+h,'扫过 '+q+'°',q===360?'边线重合':'距离不变',
      '针脚在圆心，笔尖在边上。两点距离一直是 '+h+'。'+(q===360?'圆规转了一整圈。':'')];
  },why,'°','转动角度');
  traceOrbit('math.circle-rotation-template-outline','圆片转过四分之一圈，边线移走了吗？','按原有蓝色圆边转动金色标记，看看转到 90° 时边缘还在不在原处。图中半径取 1 格。',1,0,360,90,'当圆心不动时，转过四分之一圈后，圆片的边仍与原来画出的线重合。');
  traceOrbit('math.recognize-a-circle-by-a-constant-distance-during-rotation','怎样描点能得到一个圆？','所有位置到同一个点距离都取 5 格。让标记转满一圈。',5,0,360,120,'固定中心，到中心的距离固定为同一正数，沿各方向取到的这些点合起来构成圆。');
  traceOrbit('math.jj4a-tools','画圆形印章应使用哪件工具？','模拟用规作半径为 3 的圆。',3,0,360,75,'选规，即圆规。它的一脚能固定圆心，另一脚能保持固定的开口并画线。');
  traceOrbit('math.bnu-six-upper-mirror-fit','破损处的边线应补到哪里？','完好的边缘到 O 的距离为 8 厘米。以同一个 O 作为参照描出其余边缘。',8,0,360,210,'同一圆的所有半径都相等，新补边缘上的点也要与 O 相距 8 厘米。');
  const diameter=(id,title,task,lo,hi,start,why,name='半径',unit=' 厘米')=>movable(id,title,task+' 拖动 B，比较一整条直径和半径。',start,lo,hi,1,v=>{
    const z=55/hi,h=v*z,O=centre,A=orb(180,h),B=orb(0,h);
    return [disk(h)+seg(A,O,jade,4)+seg(O,B,blue,4)+named(A,'A',0,14)+named(B,'B',0,14)+named(O,'O',0,-12)+handle(B,z),
      '同一条直线','AO＝'+v,'OB＝'+v,'AB＝'+2*v,'两端在圆上的线段 AB 通过圆心 O。AB 包含两段等长的半径。'];
  },why,unit,name);
  diameter('math.classify-a-radius-and-diameter-by-their-endpoints-and-center','整段与半段，谁才是直径？','圆心 O 在 AB 中间，A、B 为两端的圆周点。',3,8,5,'经过圆心、两端在圆上的 AB 是直径。AO、OB 是半径。','示例半径','');
  diameter('math.use-two-radii-to-recover-a-diameter','经过圆心的弦有多长？','把半径调到 7 厘米，观察整个 AB 的长度。',4,10,5,'这条弦通过圆心，是直径。长度为 7×2＝14 厘米。');
  diameter('math.construct-circle-fixed-center-radius','要画直径八厘米的圆，圆规开多大？','圆规针脚在 O，笔尖在 B。调节 OB 使 AB＝8。',2,7,3,'针脚与笔尖相隔一个半径，即 8÷2＝4 厘米。','圆规开口');
  diameter('math.bnu-six-upper-match-disc','八十四厘米指哪一段？','圆桌直径为 84 厘米，改变开口，使图中 AB 达到 84。',34,50,40,'圆规开口等于半径，所以取 84÷2＝42 厘米。','圆规开口');
  inspect('math.choose-a-circle-center-from-three-points-by-testing-two-distances','选谁作圆心，另外两个点都能在圆上？','AB＝AC＝5 厘米，BC＝6 厘米。依次选择三个点作为圆心，试画半径 5 厘米的圆。',['A 为心','B 为心','C 为心'],v=>{
    const A=[118,59],B=[91,95],C=[145,95],P=[A,B,C][v],pts=[A,B,C];
    return [disk(45,P)+polygon(pts,'#9bdac077')+labels(pts,'ABC')+bead(...P,4),
      '半径 5 厘米','圆心 '+'ABC'[v],v?'另一点距 6':'两点距 5',v?'仅一点在圆上':'两点都在圆上',
      ['A 到另外两个点距离相同。','BA 和 BC 分别为 5 和 6。','CA 和 CB 分别为 5 和 6。'][v]];
  },'以 A 为圆心，AB＝AC＝5 厘米，所以 B、C 在同一个圆上。');
  constructSSS('math.justify-an-equilateral-triangle-by-two-equal-radius-arcs','六厘米等边三角形如何用圆弧定位？','固定 AB＝6 厘米，从两个端点量出相同距离。',6,6,6,'ABC','以 A、B 为圆心，每个半径均取 6 厘米。交点 C 到两个圆心各为 6 厘米。');
  movable('math.pep6a-vertex-circles','怎样判断等边三角形另外两个顶点是否在圆上？','固定 AB＝AC＝BC＝4 厘米，改变以 A 为圆心的圆半径。',3,2,6,.5,v=>{
    const A=centre,B=orb(-30,38),C=orb(30,38);
    return [disk(9.5*v)+polygon([A,B,C],mint)+labels([A,B,C],'ABC')+tick(A,B)+tick(A,C)+tick(B,C),
      '以 A 为心','半径 '+v,'AB＝AC＝4',v===4?'2 点在圆上':v>4?'两点在圆内':'两点在圆外','B、C 与 A 相距相同，会同时在圆内、圆周上或圆外。'];
  },'半径为 4 厘米时，AB＝AC＝半径，故 B、C 都在圆上，共 2 个。',' 厘米','半径');
  const ringBand=(id,title,task,outer,lo,hi,start,why,unit=' 厘米')=>movable(id,title,task+' 改变内圆半径，沿同一条射线看两圆之间的间隔。',start,lo,hi,.5,v=>{
    const u=54/outer,O=centre,A=orb(0,v*u),B=orb(0,54);
    return [disk(54,O,mint)+disk(v*u,O,paper)+seg(O,A,blue,3)+seg(A,B,ochre,4)+mark(O)+handle(A,u),
      '外半径 '+outer,'内半径 '+v,'宽 '+fmt(outer-v),'环面积 '+fmt(outer*outer-v*v)+'π',
      '环带宽等于外半径减内半径。圆环面积要把内圆的面积从外圆的面积中扣除。'];
  },why,unit,'内半径');
  ringBand('math.bnu-five-upper-ring-band','针脚不换，开口换成六厘米','外圆半径 6 厘米。把内圆的圆规开口调到 4 厘米。',6,2,5.5,3,'两圆同心，同一射线上间隔为 6−4＝2 厘米。');
  ringBand('math.ring-area-subtract-inner-circle-radius-squared','求环带面积应当扣掉哪一块？','示例中外圆半径为 6。白色区域不计在环带内。',6,1,5,3,'外圆面积减内圆面积，得到 π(R²−r²)。','');
  ringBand('math.annulus-by-shrinking-radius','从半径九缩到七，少掉的部分有多大？','外圆表示原来半径 9 厘米的圆。拖内圆到 7 厘米。',9,4,8.5,6,'少掉的面积为 π(9²−7²)＝32π 平方厘米。');
  ringBand('math.recover-ring-width-from-outer-and-inner-disk-areas','从面积怎样还原环带宽度？','外圆面积 49π，半径为 7。让内圆面积达到 16π，比较两半径。',7,1,6,3,'内半径为 4 厘米，外半径为 7 厘米，环带宽为 3 厘米。');
  ringBand('math.bnu-eight-lower-annulus','两个半径怎样决定面积的系数？','外半径为 9 厘米，把内半径调到 7 厘米，观察环带面积。',9,4,8,6,'9²−7²＝81−49＝32，所以是 π 平方厘米的 32 倍。');
  const rectangleCircle=(id,title,task,w,h,why)=>movable(id,title,task+' 把圆放在正中，增大半径，直到它刚好碰到最短距离处的边。',h/2-1,1,h/2+1,.5,v=>{
    const u=94/h,O=centre;
    return [b(118-w*u/2,31,w*u,94,paper,1,ink,2)+disk(u*v,O,v>h/2?'#f6af9366':mint)+seg(O,orb(0,u*v),jade,3)+mark(O)+handle(orb(0,u*v),u),
      '外框 '+w+'×'+h,'半径 '+v,'直径 '+2*v,v===h/2?'刚好贴边':v>h/2?'超出边界':'还可放大','圆的直径不能大于矩形的短边。居中放置时，半径达到短边一半就会贴边。'];
  },why,' 厘米','半径');
  rectangleCircle('math.tangent-circle-in-square-fit-by-diameter','十二乘八的纸板最多容下多大的圆？','纸板长 12 厘米，宽 8 厘米。',12,8,'直径最多等于短边 8 厘米，最大半径 4 厘米。');
  rectangleCircle('math.pep6a-cut-disks','正方形里最大的圆半径是多少？','正方形边长 12 厘米。',12,12,'最大圆的直径等于正方形边长 12 厘米，半径为 6 厘米。');
  movable('math.find-the-center-of-a-paper-circle-by-two-distinct-diameter-folds','有一条折痕后，还要再怎样折？','第一条折痕沿直径。调节第二次对折的方向，观察两条不同折痕的交点。',0,0,170,5,v=>{
    return [disk()+seg(orb(0),orb(180),blue,3)+seg(orb(v),orb(v+180),jade,2.5)+(v?bead(...centre,5):''),
      '第二次对折','方向差 '+v+'°',v?'两线相交':'折痕重合',v?'交点为圆心':'不能唯一定位',
      '对折时两侧圆边完全重合，折痕经过圆心。'+(v?'两条不同直径的交点唯一。':'沿原线再折不会得到第二条直径。')];
  },'换一个方向对折，使边线重合。两条不同的直径折痕相交于圆心。','°','折痕方向');
  const rowDiscs=(id,title,task,count,why)=>movable(id,title,task+' 拖动一片的直径，让整排长度达到目标。',6,4,10,1,v=>{
    const h=v*2.3,x=118-h*count;
    return [b(x,78-h,2*h*count,h*2,paper,0,ink,2)+r(count,j=>disk(h,[x+h*(2*j+1),78],j%2?sky:mint)+mark([x+h*(2*j+1),78]))+
      seg([x,78],[x+2*count*h,78],ochre,2.5),
      '并排 '+count+' 片','总长 '+v*count,'直径 '+v,'半径 '+v/2,'每一片的直径是一段宽度，整排长度共有 '+count+' 段直径。单位为厘米。'];
  },why,' 厘米','直径');
  rowDiscs('math.reconstruct-a-snug-rectangular-frame-from-equal-circles-in-straight-rows','四个圆片怎样挤满长方形内框？','相邻圆片相切，两端贴住左右边界，内框长 32 厘米。',4,'直径为 32÷4＝8 厘米，圆片贴住上下边，所以内框宽也为 8 厘米。');
  rowDiscs('math.row-of-equal-discs','二十四厘米能分成几个半径？','三个同样大的圆片紧挨，整排长 24 厘米。',3,'一个直径为 24÷3＝8 厘米，半径是 4 厘米。');
  movable('math.ring-span-reading','从水面宽度还原鱼池半径','圆岛直径 6 米。调节两侧水面宽度，各为 2 米时观察整条直径。',1,1,4,.5,v=>{
    const r=8*(3+v);
    return [disk(r,centre,sky)+disk(24,centre,grass)+seg(orb(180,r),orb(0,r),ink,1.4)+seg(orb(180,24),orb(0,24),jade,3)+
      rSlice(r,24),'水面 '+v+' 米','岛宽 6 米','直径 '+(6+2*v),'半径 '+(3+v),'直径由两段水面宽和一段岛的直径拼成。'];
  },'鱼池直径 2＋6＋2＝10 米，半径 5 米。',' 米','单侧水面宽');
  const rSlice=(r,q)=>seg(orb(180,r),orb(180,q),blue,3)+seg(orb(0,q),orb(0,r),blue,3);
  movable('math.justify-the-largest-inside-triangle-circle-using-a-distance-weighted-area-bound','一个内点作圆心，哪一边先碰到圆？','示意三条边到候选点分别为 2、3、5。图中只显示靠近该点的三条边所在直线及向它们的垂距。',1.5,1,5,.5,v=>{
    const O=[119,85],P=[orb(180,20,O),orb(52,30,O),orb(-90,50,O)];
    return [disk(v*10,O,v>2?'#fbe3cfaa':mint)+seg([99,22],[99,139])+seg(polar(P[1],68,-38),polar(P[1],47,142))+seg([58,35],[187,35])+
      r(3,i=>seg(O,P[i],i===0?ochre:blue,2.7))+mark(O),'最近 2','另为 3 与 5','半径 '+v,v>2?'越过最近边':v===2?'刚接触':'未接触',
      '圆要同时待在三条边的内侧，半径不能超过任一条垂距。'];
  },'半径上限为 min(2,3,5)＝2。','','半径');
  movable('math.compute-the-bounding-rectangle-of-equal-length-staggered-cylinder-rows','第二排错开半个直径，外包宽度怎样变？','每件底面半径 1。每行四件，调节第二行右移距离到 1。图中只比较水平长度。',0,0,2,.25,v=>{
    const x=32+18*v;
    return [r(2,j=>r(4,i=>disk(18,[50+i*36+j*18*v,55+38*j],j?mint:sky)))+seg([32,26],[32,124],ink,1.5,'3 3')+
      seg([x+144,26],[x+144,124],ink,1.5,'3 3')+seg([32,125],[x+144,125],ochre,2.8),
      '每行宽 8','右移 '+v,'总长 '+(8+v),'直径 2','左端由第一排决定，右端由第二排决定。每行有四段直径。'];
  },'第一行占 4×2＝8 个单位。第二行再向右突出 1 个单位，合计 9。','','右移');
  movable('math.pep6a-radius-recover','绳长固定，围成的圆直径多少？','细线长 31.4 厘米，圆周率取 3.14。改变试画圆的直径，比较周长。',8,5,14,1,v=>[
    disk(v*4)+seg(orb(180,v*4),orb(0,v*4),jade,3)+mark(centre),'直径 '+v,'周长 '+fmt(3.14*v),'绳长 31.4',v===10?'刚好一周':v<10?'细线有余':'细线不够',
    '周长按 3.14×直径计算，相差 '+fmt(Math.abs(31.4-3.14*v))+' 厘米。'
  ],'31.4÷3.14＝10 厘米。',' 厘米','直径');
  movable('math.bnu-six-upper-wheel-height','圆轮滚动时，轴心会升降吗？','半径为 6 厘米，图中轮缘金点从底部开始滚动。观察轴心的虚线路径。',90,0,360,5,v=>{
    const h=23,O=[43+h*v*rad,99];
    return [seg([14,122],[220,122],ink,3)+disk(h,O)+seg([30,99],[207,99],blue,1.5,'3 3')+seg(O,addV(O,[0,h]),jade,2.5)+
      mark(O)+bead(...orb(v+90,h,O),4),'半径 6 厘米','轮转 '+v+'°','轴高 6 厘米','高度不变',
      '轮缘的标记会上下变化，圆心沿平行于地面的直线移动。'];
  },'轮与水平直线始终相切，圆心到底部切点这一段是半径，轴高始终为 6 厘米。','°','转角');

  // Sector area uses the same angular fraction as arc length. All
  // circumference readings below refer to the arc, excluding both radii.
  const sector=(a,h=52,O=centre)=>{
    const A=orb(-90,h,O),B=orb(a-90,h,O);
    return disk(h,O)+arcPath(O,h,-90,a-90,mint,0,true)+seg(O,A,blue)+seg(O,B,blue)+arc(-90,a-90,ochre,h,O)+mark(O)+mark(B,ochre,4);
  };
  const arcRead=(id,title,task,radius,start,inc,why,calc)=>movable(id,title,task+' 试着改变圆心角，橙色为弧，蓝色为两条半径。',start,inc,360-inc,inc,v=>{
    const [quantity,reply]=calc(v,radius);
    return [sector(v),'圆心角 '+v+'°','占 '+fraction(v,360),'半径 '+radius,quantity,reply];
  },why,'°','圆心角');
  arcRead('math.sector-center-angle-fraction-and-arc','直角扇形占了圆的多少？','半径取 1 示意。调至 90°。',1,60,15,'圆心角为 90° 的扇形占 90/360＝1/4。',v=>['整圆 '+fmt(100*v/360,1)+'%','面积和弧长在整圆中所占比例均为 '+fraction(v,360)+'，百分比最多保留一位小数。']);
  arcRead('math.sector-fraction-radius','弧长怎样保留 π 给出精确值？','半径为 9 厘米，调至 80°。',9,60,10,'弧长为 (80/360)×18π＝4π 厘米。',v=>['弧 '+fraction(v*18,360)+'π','弧长为整圆周长 18π 厘米的 '+fraction(v,360)+'。']);
  arcRead('math.connect-sector-area-to-arc-length-and-radius-by-eliminating-angle','已知弧长，怎样求扇形面积？','半径 9 厘米。把圆心角调到弧长为 6π 厘米。',9,100,10,'面积等于弧长乘半径再除以 2，所以 6π×9÷2＝27π 平方厘米。',v=>['弧 '+fraction(v*18,360)+'π','面积＝弧长×9÷2＝('+fraction(81*v,360)+')π 平方厘米。']);
  arcRead('math.compute-a-sectors-total-boundary-length-including-both-radii','给扇形包边要比弧长多多少？','半径 5 厘米，调到弧长 4π 厘米。',5,108,12,'周长为两条半径与弧长之和，10＋4π 厘米。',v=>['弧 '+fraction(v*10,360)+'π','周长再加两条半径，得 10＋('+fraction(v*10,360)+')π 厘米。']);
  arcRead('math.curve-travel-turn','匀速前进三π秒扫过多少度？','半径 12 米，速度每秒 2 米。拖动直到时间为 3π 秒。',12,60,15,'路程 2×3π＝6π 米，为整圆周长 24π 的 1/4。对应圆心角 90°。',v=>['弧 '+fraction(24*v,360)+'π','时间等于弧长除以 2，得 ('+fraction(12*v,360)+')π 秒。']);
  arcRead('math.arc-stop-time','沿一百二十度弧走完要多久？','半径 6 米，速度每秒 2 米，按 π＝3.14 估算。',6,90,30,'弧长 120/360×12×3.14＝12.56 米。用时 12.56÷2＝6.28 秒。',v=>['弧 '+fmt(37.68*v/360)+' 米','用时为 '+fmt(37.68*v/720)+' 秒。']);
  arcRead('math.derive-the-degree-formula-for-arc-length-from-equal-angle-parts','一度的弧长从哪个总量开始？','取半径 6 作示例，调节圆心角到 1°。',6,15,1,'先求整圆周长 2πr。把圆周等分为 360 份，一度的弧长为 πr/180。',v=>['弧 '+fraction(12*v,360)+'π','示例中整周长是 12π。取其中 '+v+' 个三百六十分之一。']);
  const petals=(id,title,task,desired,start,why)=>movable(id,title,task+' 改变等分份数，检查每片的圆心角。',start,2,15,1,v=>{
    return [sector(360/v)+r(v,i=>seg(centre,orb(i*360/v-90,52),ink,1.25))+mark(centre),'等分 '+v+' 片','角 '+number(360/v)+'°','每片占 1/'+v,'共 360°',
      '每片角度为 360°÷'+v+'，各片面积相等。'+(v===desired?'这正是题目给出的分法。':'')];
  },why,' 片','等分');
  petals('math.bnu-seven-upper-slice','八片花窗的每个角有多大？','把圆平均分成 8 片。',8,6,'整圆 360° 平均分成 8 片，每片圆心角 45°。');
  petals('math.compare-sector-areas-using-angle-fractions-and-quadratic-radius-scaling','多少个七十二度角能排满一周？','找出恰好每片为 72° 时的份数。',5,4,'360°÷72°＝5，五块半径相同、圆心角相同的扇形可拼成整圆，每块占 1/5。');
  movable('math.infer-circumference-from-arc-angle','二十四度的一段怎样铺满整条步道？','24° 弧长 160 米，逐段添入相同的弧，直到整周。',3,1,15,1,v=>{
    return [disk()+r(15,i=>arc(-90+24*i,-90+24*(i+1),i<v?(i%2?jade:blue):'#bcd1cf',51,centre,5)+seg(centre,orb(-90+i*24),ink,.7)),
      '每段 160 米','合计 '+24*v+'°','累计 '+160*v+' 米','共需 15 段','整圆周可等分为 360÷24＝15 段。每一段都长 160 米。'];
  },'全长 160×15＝2400 米。',' 段','步道段数');
  movable('math.golden-complement-angle','拿走小角后，分母还剩多少度？','一个整圆分成两部分。将小角调到 137.5°，用它与剩余大角作比。',135,120,150,.5,v=>[
    sector(v),'小角 '+v+'°','余 '+(360-v)+'°','分母取剩余部分',v+'/'+(360-v),'分母要用第二部分的角度，即 360° 减去小角。'
  ],'360°−137.5°＝222.5°，分母取 222.5°。','°','小角');
  inspect('math.build-a-reuleaux-triangle-and-derive-its-perimeter-from-three-arcs','指定的曲边应当绕哪个点画？','等边三角形 ABC 边长为 6。切换圆心，查看弧的两个端点。',['绕 A','绕 B','绕 C'],v=>{
    const pts=regular(3,[119,85],53),O=pts[v],alpha=[60,180,300][v];
    return [polygon(pts,sky)+r(3,i=>arc([60,180,300][i],[120,240,360][i],i===v?ochre:jade,53*Math.sqrt(3),pts[i],i===v?4:1.6))+
      seg(O,pts[(v+1)%3],blue,2.3)+seg(O,pts[(v+2)%3],blue,2.3)+labels(pts,'ABC'),
      '圆心 '+'ABC'[v],'半径 6','端点 '+['BC','CA','AB'][v],'弧角 60°','从所选顶点出发，到另外两个顶点的距离都等于边长。'];
  },'经过 B、C 的这段边界弧应以 A 为圆心，半径取 AB＝AC＝6。');
  inspect('math.calculate-minor-and-major-circular-segment-areas-from-sector-minus-triangle','弓形是哪两部分相减？','图示较小扇形面积为 30，圆心三角形面积为 19。选择要保留的区域，单位平方厘米。',['整扇形','三角形','弓形'],v=>{
    const O=[117,116],a=90.44,A=orb(-90-a/2,84,O),B=orb(-90+a/2,84,O);
    return [arcPath(O,84,-90-a/2,-90+a/2,v===1?sky:warm,0,true)+arc(-90-a/2,-90+a/2,ochre,84,O)+polygon([A,B,O],v===0?warm:v===1?mint:paper)+
      mark(O),'面积分解','扇形 30','三角形 19',['整体','扣除 19','剩余 11'][v],
      ['扇形由圆弧和两条半径围成。','两条半径和弦围成三角形。','弧和弦之间的黄色区域是弓形。'][v]];
  },'弓形面积为 30−19＝11 平方厘米。示意图用来辨认区域。');
  movable('math.convert-arcminutes-to-model-arc-length-along-a-great-circle','一度里面有多少角分？','把 1° 这段量程放大成 60 格。拖动到 30′，观察占一度的几分之几。',15,0,60,1,v=>[
    seg([29,78],[209,78],ink,2)+r(61,i=>seg([29+i*3,75],[29+i*3,i%10?84:92],ink,1))+seg([29,78],[29+v*3,78],jade,4)+
      note(32,113,'0′')+note(118,113,'30′')+note(206,113,'60′')+handle([29+3*v,78],3),
    '1°＝60′','已有 '+v+'′',fraction(v,60)+'°',number(v/60,3)+'°','角分换算为度，除以 60。'
  ],'30′＝30/60°＝0.5°。','′','角分');
  movable('math.preserve-wire-length-while-reshaping-a-square-into-a-sector','正方形铁丝改成扇形，哪段留给圆弧？','原正方形边长 6 厘米，总长 24 厘米。将扇形半径调到 6 厘米。',5,4,10,.5,v=>{
    const h=24-2*v,a=degrees(h/v);
    return [sector(a,5.6*v),'总长 24','两半径 '+2*v,'弧长 '+h,'单位 厘米','圆弧只使用去掉两条半径后留下的那段铁丝。'];
  },'4×6−2×6＝12 厘米。',' 厘米','半径');
  movable('math.sector-pads','半径变大时怎样保持扇形面积？','从 90° 扇形出发。调节半径倍数，图形自动维持同一面积。',1,1,4,.5,v=>{
    const a=90/(v*v),O=[77,117],u=22*v;
    return [arcPath(O,22,-90,0,pool,0,true)+arcPath(O,u,-90,-90+a,'#e7b550a6',0,true)+arc(-90,-90+a,ochre,u,O)+
      seg(O,orb(-90,u,O),ink)+seg(O,orb(-90+a,u,O),ink),'半径 '+v+' 倍','角 '+number(a)+'°','面积倍数 1','原图蓝色',
      '半径平方为原来的 '+v*v+' 倍，角度就要除以 '+v*v+'。'];
  },'半径变为 3 倍，面积公式里的半径平方变为 9 倍，角度改为 90°÷9＝10°。',' 倍','半径倍数');

  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const coneFront=(r,h,view)=>{
    const s=Math.min(90/h,68/r),w=r*s,v=h*s,A=[118,121-v],O=[118,121],B=[118+w,121],C=[118-w,121];
    if(view===1)return disk(50)+seg(centre,orb(0,50),jade,3)+bead(...centre,6);
    if(view===2){
      const angle=360*r/Math.hypot(r,h),O=[116,80],u=-90-angle/2,q=-90+angle/2;
      return arcPath(O,59,u,q,mint,0,true)+arc(u,q,blue,59,O)+seg(O,orb(u,59,O),ochre,3)+seg(O,orb(q,59,O),ochre,3)+mark(O);
    }
    return polygon([A,B,C],sky,blue)+ellipse(118,121,w,w*.18,'#b7dcd7',blue)+seg(A,O,jade,2.2,'3 2')+seg(A,B,ochre,3)+seg(O,B,blue,2.4)+squareMark(A,O,B,6)+bead(...A,5)+mark(O);
  };
  const coneViews=(id,title,task,r,h,why)=>inspect(id,title,task+' 按图辨认绿色高、橙色母线和蓝色底圆。视图分别缩放。',['立体示意','俯视','侧面展开'],v=>{
    const z=Math.hypot(r,h);
    return [coneFront(r,h,v),['直圆锥','俯视圆','展开扇形'][v],'底半径 '+r,'高 '+number(h),'母线 '+number(z),
      ['顶点垂直向下到达底面圆心，母线从顶点连到底面圆周。','金点是圆锥顶点向下的投影，恰好在底面圆心。','橙色两边长度都等于母线。蓝色弧长等于底面圆周长。'][v]+'示意读数最多保留两位小数。'];
  },why);
  coneViews('math.draw-cone-views-and-locate-the-projected-apex','俯视时，圆锥的顶点去了哪里？','圆锥底面在下，轴线竖直，半径取 3、高取 4 示意。',3,4,'从正上方垂直投影，顶点投到底面圆心。');
  coneViews('math.cone-net-fan-arc-matches-base-circumference','圆锥侧面沿母线展开会变成什么？','图中以半径 3、高 4 的直圆锥为例，只展开侧面。',3,4,'展开是一个扇形，它的半径是圆锥母线，弧长等于底面周长。');
  coneViews('math.design-a-cone-net-from-view-height-and-diameter','圆锥展开后母线对应哪一段？','图中示例主视底宽 10，高 12。比较立体和展开图中的橙线。',5,12,'展开扇形的两条直边都来自同一条切开的母线，母线长就是扇形半径。');
  coneViews('math.measure-cylinder-and-cone-heights-perpendicular-to-the-base','尖顶到底面，哪条线才是高？','从顶点到底面圆心 12 厘米，到圆周 13 厘米，据此作图。',5,12,'垂直底面的线段长 12 厘米，是高。13 厘米是母线长。');
  coneViews('math.pep6b-cone-height','哪一条距离与底面垂直？','直圆锥顶点距底面圆心 12 厘米、距底面圆周 13 厘米。',5,12,'高是顶点到所在底面平面的垂直距离，为 12 厘米。');
  coneViews('math.bnu-seven-upper-wraps','纸帽只有一个侧面，怎样下料？','只比较纸帽侧面的形状，示例取底半径 4、高 3。',4,3,'完整的直圆锥侧面展开为扇形，不需要另加底面圆片。');
  coneViews('math.derive-cone-slant-height-and-axial-section-area-from-radius-and-height','底面直径十六怎样求母线？','已知高 6 厘米，底面直径 16 厘米。注意橙色斜边对应的直角三角形。',8,6,'先取半径 16÷2＝8 厘米，再算母线 √(8²＋6²)＝10 厘米。');
  const coneSector=(id,title,task,r,z,why)=>movable(id,title,task+' 固定母线，改变底面半径，观察扇形角和弧长。',r,1,z-1,1,v=>{
    const angle=360*v/z;
    return [sector(angle),'母线 '+z,'扇形 '+number(angle)+'°','弧长 '+2*v+'π','面积 '+v*z+'π',
      '圆锥底面周长是 2π×'+v+'，展开扇形半径为 '+z+'。弧长占整圆周长的 '+fraction(v,z)+'。'];
  },why,'','底半径');
  coneSector('math.choose-cone-lateral-or-total-area-from-the-modeled-surface-boundary','没有底的纸罩要多大面积？','底半径 4 厘米、母线 7 厘米。只计侧面。',4,7,'纸罩面积为扇形面积，等于 2π×4×7÷2＝28π 平方厘米。');
  coneSector('math.infer-a-cone-net-angle-from-the-base-to-slant-radius-ratio','侧展开扇形的角由哪两个长度决定？','底半径 3、母线长 9。',3,9,'弧长占整圆的 3/9，所以角度为 360°×3/9＝120°。');
  inspect('math.unfold-only-the-exposed-surfaces-of-two-joined-cones','绕斜边旋转后，为什么展开成两片？','以直角边 3、4 的三角形示意。绕斜边旋转后，原直角顶点扫过两个圆锥共有的底圆。',['轴截面','共底双锥','展开两片'],v=>{
    const A=[55,92],B=[180,92],C=[100,32],art=v===0?polygon([A,B,C])+squareMark(A,C,B)+seg(A,B,blue,3):
      v===1?polygon([[52.75,78],[94,23],[167.333,78],[94,133]],sky)+ellipse(94,78,11,55,mint,blue)+seg([52.75,78],[167.333,78],ink,1.2,'4 3'):
      sectorPair();
    return [art,['绕斜边','共用底圆','两个扇形'][v],'母线 3 和 4','底半径 2.4',v===2?'弧长相等':'示例尺寸',
      ['直角顶点到斜边的垂距是两圆锥的共同底面半径。','两条直角边分别扫出一个圆锥侧面。','图中按同一比例放置，扇形半径不同，但两段弧都对应同一个底圆周长。'][v]];
  },'把两个锥面分别沿母线剪开，得到两个扇形。相同的是弧长，扇形半径分别等于两条母线。');
  const sectorPair=()=>[3,4].map((z,i)=>{
    const angle=360*2.4/z,O=[i?166:62,94],a=-90-angle/2,q=a+angle;
    return arcPath(O,z*12,a,q,mint,0,true)+arc(a,q,blue,z*12,O)+seg(O,orb(a,z*12,O),ochre)+seg(O,orb(q,z*12,O),ochre);
  }).join('');
  const sweepSolid=(id,title,task,w,h,cone,why)=>movable(id,title,task+' 橙色为旋转轴，金点表示离轴最远的角沿底面转动。',90,0,360,15,v=>{
    const s=Math.min(80/h,65/w),u=w*s,l=h*s,O=[118,119],A=[118,119-l],P=[118+u*cos(v),119+.2*u*sin(v)],Q=[P[0],P[1]-l];
    const body=cone?polygon([A,[118-u,119],[118+u,119]],'#daecea99',blue):b(118-u,119-l,2*u,l,sky,0,blue,1.6)+ellipse(118,119-l,u,u*.2,mint,blue);
    return [body+ellipse(118,119,u,u*.2,mint,blue)+polygon(cone?[A,O,P]:[A,O,P,Q],'#edd66a88',jade)+seg(O,A,ochre,3)+bead(...P,5),
      cone?'转一周成圆锥':'转一周成圆柱','半径 '+w,'直径 '+2*w,'高 '+h,
      '展示完整轮廓与转到 '+v+'° 的纸片位置。透视示意中底圆看起来像椭圆。'];
  },why,'°','旋转');
  sweepSolid('math.compare-solids-formed-by-revolving-a-right-triangle-around-its-different-sides','绕长直角边旋转，圆锥半径取哪一条？','直角边为 6 和 8，选择长为 8 的边作轴。',6,8,true,'另一条直角边扫出底面圆，底半径为 6，高为 8。');
  sweepSolid('math.bnu-six-lower-turn-face','长方形纸旗绕直杆转一周','取高 8、宽 4 的矩形示例，让贴杆的一侧当转轴。',4,8,false,'矩形各高度的外端都扫出相同半径的圆，整体形成圆柱。');
  sweepSolid('math.rotating-board-gap','转一周后的直径等于哪一段的两倍？','长 8 厘米、宽 3 厘米的纸片绕 8 厘米的边旋转。',3,8,false,'离转轴最远的边与轴相距 3 厘米，底面直径为 6 厘米。');
  sweepSolid('math.identify-radius-and-height-from-the-chosen-rotation-axis-of-a-rectangle','旋转前的长和宽分别去了哪里？','长方形长 8 厘米、宽 3 厘米。以长边所在直线为轴。',3,8,false,'半径 3 厘米，高 8 厘米。图中直径是宽的两倍。');
  sweepSolid('math.read-cylinder-radius-from-the-farthest-point-from-a-chosen-rotation-axis','正视图横向宽度等于半径吗？','边长为 4 厘米的实心正方形绕竖边转动。',4,4,false,'底面半径等于正方形边长 4 厘米，正视图的水平宽度为直径 8 厘米。');

  const cylinder=(x,y,r,h,fill=sky)=>b(x-r,y-h,2*r,h,fill,0,ink,1.5)+ellipse(x,y,r,r*.2,fill)+ellipse(x,y-h,r,r*.2,mint);
  const fillColumn=(id,title,task,s,hi,initial,why,name='深度',unit='厘米',out='毫升',groups=1)=>movable(id,title,task+' 拖动横线上的金点，图中各层底面积保持不变。',initial,0,hi,1,v=>{
    const h=90*v/hi,r=40,O=[118,124-h];
    return [cylinder(118,124,r,90,'#f2f7f9')+b(78,O[1],80,h,'#aad7ec',0)+ellipse(118,124,r,8,'#aad7ec')+ellipse(118,O[1],r,8,'#77bdd8',blue)+
      seg([78,O[1]],[158,O[1]],blue)+pointer(O,90/hi)+ruler(176,124,90,hi),
      '底面积 '+s,name+' '+v,'总体积 '+s*v,(groups===1?'':'每组 ')+s*v/groups+out,
      '底面积 '+s+' 平方'+unit+' 乘'+name+' '+v+' '+unit+'，体积为 '+s*v+' 立方'+unit+'。'+(groups===1?'':'再平均分给 '+groups+' 组。')];
  },why,unit,name);
  const ruler=(x,y,h,n)=>seg([x,y],[x,y-h],ink,1.5)+r(n+1,j=>seg([x,y-h*j/n],[x+(j%5?6:11),y-h*j/n],ink,1.2));
  fillColumn('math.cylinder-volume-base-area-times-height','七厘米高的圆柱占多大空间？','圆柱底面积为 12 平方厘米，把蓝色部分的高调到 7 厘米。',12,9,4,'体积＝底面积×高，12×7＝84 立方厘米。','高度','厘米','立方厘米');
  fillColumn('math.pep6b-cup-room','液面到达限高时是多少毫升？','杯内底面积 35 平方厘米，允许液体高度 8 厘米。',35,8,5,'最多 35×8＝280 立方厘米，即 280 毫升。');
  fillColumn('math.bnu-six-lower-disk-stack','水深七厘米时读多少毫升？','圆筒内底面积 24 平方厘米。把水深调到 7 厘米。',24,10,4,'体积 24×7＝168 立方厘米，等于 168 毫升。');
  fillColumn('math.cylinder-share-comparison','总水量平均分给六组，各有多少升？','桶内底面积 30 平方分米。将水深调至 4 分米。',30,6,3,'总体积 30×4＝120 立方分米，即 120 升。每组分到 120÷6＝20 升。','水深','分米','升',6);
  fillColumn('math.bnu-seven-upper-water','底面积不变，水深和水量怎样联动？','甲筒的底面积 18 平方厘米，水深 10 厘米。',18,12,6,'体积为 18×10＝180 立方厘米。','水深','厘米','立方厘米');
  const equalSolid=(id,title,task,part,why,mode=0)=>movable(id,title,task+' 按整份比较，右边的等底等高圆柱分成三层。',1,0,3,1,n=>{
    const art=polygon([[64,36],[32,123],[96,123]],sky)+ellipse(64,123,32,6,sky)+cylinder(168,123,32,87,'#eff5f6')+
      r(n,j=>b(136,94-29*j,64,29,pool,0)+ellipse(168,123-j*29,32,6,pool))+(n?ellipse(168,123-29*n,32,6,mint):'')+
      r(2,j=>seg([136,65+j*29],[200,65+j*29],blue,1.5,'3 3'));
    return [art,'一锥 '+part,'一柱 '+3*part,'已放 '+n+' 份','共 '+part*n,
      '本图只比较容积。每份为一个完整圆锥的容积，三份正好对应整个圆柱。'+(mode?'等底等高的圆柱比圆锥多两份。':'')];
  },why,' 份','份数');
  equalSolid('math.cone-volume-equal-base-height-third-cylinder','等底等高的柱是锥的几倍？','圆柱体积 90 立方厘米，比较一层和三层。',30,'等底等高的圆锥体积为圆柱的三分之一，90÷3＝30 立方厘米。');
  equalSolid('math.bnu-six-lower-cone-share','几杯锥杯能装满柱杯？','甲为圆柱杯，容量 450 毫升。圆锥杯与它内底面积、内高相等。',150,'450÷3＝150 毫升。');
  equalSolid('math.cylinder-carving-waste','削掉的部分相当于几份？','把等底等高的圆锥当作一份，圆柱比圆锥多出的部分为 40 立方厘米。',20,'削掉了两份，所以每份 40÷2＝20 立方厘米，即剩余圆锥体积。',1);
  equalSolid('math.pep6b-stacked-volume','一柱和一锥无重叠相加，合计几份？','两者底面积 12 平方厘米，高 6 厘米。把柱与锥都按同一份比较。',24,'柱体积 12×6＝72 立方厘米，锥体积为 24 立方厘米。合计 72＋24＝96 立方厘米。');
  const cutCylinder=(id,title,task,why,separate=false)=>movable(id,title,task+' 拖动横截面，观察它与上下底的关系。',5,1,9,1,v=>{
    const h=8*v,y=130-h;
    return [cylinder(90,130,32,h)+cylinder(90,y-(separate?16:0),32,80-h)+ellipse(90,y,32,6,gold,ochre)+
      (separate?ellipse(90,y-16,32,6,gold,ochre):'')+pointer([90,y],8)+disk(32,[179,77],warm),
      '平行底面','左侧立体图','右侧印痕',separate?'新增两个圆':'圆面积相同',
      '截面与底面平行，截出的圆与底面等大。'+(separate?'两个部分各多了一个外露的圆形面。':'改变截面高度，印痕大小不变。')];
  },why,'','截面高度');
  cutCylinder('math.bnu-four-upper-cylinder-print','几个平行截面印在纸上，大小一样吗？','在圆柱橡皮泥的不同高度水平切开。','所有平行于底面的截面都是与底面等大的圆，所以印痕大小相同。');
  cutCylinder('math.cylinder-cut-parallel-to-base-surface-change','横切一次后有几个新露出的面？','切口平行于圆柱底面，示意图将两段分开。','切口上方与下方各露出一个和原底面一样大的圆面，共新增 2 个。',true);
  const rollWrap=(id,title,task,why)=>inspect(id,title,task+' 比较展开和围合两种状态，绿色边在围合后首尾相接。',['平铺','卷起'],v=>{
    return [v?cylinder(118,119,32,84)+ellipse(118,35,32,6.4,mint,jade)+seg([150,35],[150,119],blue,3):
      b(34,43,168,70,mint,0,ink,2)+seg([34,43],[202,43],jade,4)+seg([34,43],[34,113],blue,4)+seg([202,43],[202,113],blue,4),
      '示例 24×10','高 10','底面周长 24',v?'竖缝 10':'短边对接','蓝色两边重合成为一条接缝。绿色边绕成一周，长度不变。视图分别缩放。'];
  },why);
  rollWrap('math.cylinder-net-surface','杯身展开后，长方形另一条边是什么？','忽略接缝，只看圆柱杯的整个侧面。','一条边等于杯高，另一条边等于杯底圆周长。');
  rollWrap('math.pep6b-rolling-edge','两条十厘米的边重合，哪一条围成圆？','长 24 厘米、宽 10 厘米的矩形无重叠卷成筒。','两条 10 厘米的边对接，长 24 厘米的边成为底面周长。');
  rollWrap('math.bnu-seven-upper-equal','圆柱高十厘米，围一圈的纸有多长？','24 厘米乘 10 厘米的纸无重叠围成高 10 厘米的圆柱。','纸的 10 厘米边对应圆柱高，底面周长等于 24 厘米。');
  movable('math.bnu-eight-upper-turns','两圈彩线展开后是多长的斜线？','圆筒周长 6 厘米，高 5 厘米。每一圈对应一个宽 6 的长方形，调到两圈。',1,1,3,1,v=>{
    const A=[29,100],B=[29+60*v,50];
    return [r(v,j=>b(29+60*j,50,60,50,j%2?mint:sky,0,ink,1.5))+seg(A,B,ochre,3)+mark(A)+mark(B),
      '高 5 厘米','水平 '+6*v,'圈数 '+v,'线长 '+number(Math.hypot(6*v,5)),'高度只需计算一次。横跨的总长度等于底面周长乘圈数。'];
  },'展开后横向 6×2＝12 厘米，高 5 厘米。彩线长 √(12²＋5²)＝13 厘米。',' 圈','绕行');

  return labs;
})();
