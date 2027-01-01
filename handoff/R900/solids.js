// Bend the paper without stretching it, then project the surface for display.
const solids900Labs=(()=>{
  const {lab,labs,range,choose,tap,grip,drag,rect,dot,line,path,txt,chip,repeat,
    sky,ink,teal,mint,gold,ochre,blue,jade,ivory,coral,paper}=projectLabKit('solids900');
  const {sin,cos,PI,hypot,round}=Math,tau=2*PI;
  const fmt=x=>Number(x.toFixed(2)),point=a=>a.map(fmt).join(' ');
  const wire=(points,c,w=1.5)=>path('M'+points.map(point).join('L'),'none',c,w);
  const face=(points,c,edge='none',w=1)=>path('M'+points.map(point).join('L')+'Z',c,edge,w);
  const rail=(index,amount,left,right)=>line(92,177,268,177,'#c0d9d7',6)+line(92,177,92+amount*1.76,177,jade,6)+
    tap(index,0,chip(39,177,60,left,amount===0))+tap(index,100,chip(321,177,60,right,amount===100))+grip(92+amount*1.76,177,index,1.76);
  const paint=()=>rect(0,0,360,200,'#eff7f5',0);
  const panel=()=>rect(226,8,126,145,paper,11,'#cfe2dc');
  function wrap(id,title,task,answer,mode,initial){
    lab(id,title,'sheet900-'+mode,task+' 拖动金色圆钮把纸卷起来，横拖纸面转动视角。点右边的纸样换一条边做接缝。图随轮廓缩放。',
      [range('卷起',0,100,initial,'%',2),choose('接缝',['短边对接','长边对接']),range('转动视角',-65,65,20,'°',5)],
      '核对纸边的去向',([amount,flip,az])=>{
        const c=flip?10:24,h=flip?24:10,theta=tau*amount/100,a=az*PI/180,view=PI/7;
        // Before projection, the derivative along the sheet has magnitude one.
        function edge(t){
          const angle=(t-.5)*theta;
          const u=theta?c*sin(angle)/theta:c*(t-.5),v=theta?c*(1-cos(angle))/theta:0;
          return {x:u*cos(a)-v*sin(a),depth:u*sin(a)+v*cos(a)};
        }
        const m=64,arc=Array.from({length:m+1},(_,i)=>edge(i/m));
        const xs=arc.map(p=>p.x),zs=arc.map(p=>p.depth);
        const xMin=Math.min(...xs),xMax=Math.max(...xs),zMin=Math.min(...zs),zMax=Math.max(...zs);
        const k=Math.min(188/(xMax-xMin),116/((zMax-zMin)*sin(view)+h*cos(view)));
        function at(i,y){
          const p=arc[i];
          return [111+k*(p.x-(xMin+xMax)/2),87+k*((y-h/2)*cos(view)+(p.depth-(zMin+zMax)/2)*sin(view))];
        }
        const panels=[];
        for(let i=0;i<m;i++){
          const A=at(i,0),B=at(i+1,0),C=at(i+1,h),D=at(i,h);
          const angle=theta*((i+.5)/m-.5)+a,inside=cos(angle)>0;
          const lum=round((inside?80:60)+12*cos(angle-1.3));
          const tint='hsl('+(inside?164:174)+', 41%, '+lum+'%)';
          let piece=face([A,B,C,D],tint,tint,.85)+wire([A,B],jade,3.2)+wire([C,D],jade,2);
          if(i%8===0)piece+=wire([A,D],'#397473',.7);
          if(i===0||i===m-1){
            const j=i?m:0;
            piece+=wire([at(j,0),at(j,h)],blue,3.5)+dot(...at(j,0),3.1,gold,ink);
          }
          panels.push({depth:arc[i].depth+arc[i+1].depth,piece});
        }
        const distance=amount===100?0:theta?2*c*sin(theta/2)/theta:c;
        const label=amount===0?'展开纸片':amount===100?'接缝重合':'卷起 '+amount+'%';
        const scale=Math.min(90/c,52/h),width=c*scale,height=h*scale,px=289-width/2,py=43-height/2;
        const swatch=rect(px,py,width,height,mint,0)+line(px,py,px+width,py,jade,3)+line(px,py+height,px+width,py+height,jade,3)+
          line(px,py,px,py+height,blue,3)+line(px+width,py,px+width,py+height,blue,3);
        const stat=mode===0?'侧面积 240 cm²':mode===1?'周长 '+c+' cm':'筒高 '+h+' cm';
        const art=paint()+txt(111,18,label,ink,14)+drag(2,panels.sort((p,q)=>p.depth-q.depth).map(p=>p.piece).join('')+
          rect(9,25,205,126,'transparent'),1.5)+panel()+tap(1,1-flip,swatch+txt(289,89,'换接缝 ↻',ochre,13)+rect(231,12,116,84,'transparent'))+
          txt(289,110,'蓝边 '+h+' cm',blue)+txt(289,129,'绿边 '+c+' cm',jade)+txt(289,147,stat,ink,13)+rail(0,amount,'平铺','合拢');
        const gap=distance===0?'两条蓝边已经重合':'两条蓝边相距约 '+fmt(distance)+' cm';
        return [art,gap+'。完全合拢时，筒高 '+h+' cm，底面周长 '+c+' cm。',answer+
          (flip?' 现在换成长边相接，高变为 24 cm，周长为 10 cm。':' 现在以短边相接。')+
          ' 不计接缝与纸厚，侧面积始终是 24 × 10 = 240 cm²。'];
      });
  }
  wrap('math.cylinder-net-surface','把杯身摊开，哪条边没有弯？','只展开杯身，不带两个底面。','直的接缝对应杯高，弯成一圈的边对应底面周长。',0,74);
  wrap('math.pep6b-rolling-edge','两条短边对接后哪条边绕成一周？','用长 24 cm、宽 10 cm 的纸做圆筒，先让短边相接。','两条 10 cm 的边对接时，24 cm 的边就围成一周。',1,0);
  wrap('math.bnu-seven-upper-equal','给定筒高，怎样量一圈的长度？','24 cm × 10 cm 的纸无重叠围成高 10 cm 的圆筒。先把它摊开。','要围成高 10 cm 的圆筒，接缝必须长 10 cm，另一边 24 cm 正好绕一圈。',2,100);
  // One constant-pitch helix and its development share the same path parameter.
  lab('math.bnu-eight-upper-turns','两圈彩线展开后有多长？','helix900',
    '圆筒周长 6 cm，高 5 cm。点上方的圈数，再拖动金色圆钮。横拖圆筒可转动视角。圆筒和展开图上移动的是同一点，虚线表示背面。两图分别缩放。',
    [range('绕行',1,3,2,'圈'),range('走过全程',0,100,72,'%',1),range('转动圆筒',-90,90,0,'°',5)],
    '核对彩线长度',([turns,progress,az])=>{
      const frac=progress/100,s=6*turns,len=hypot(s,5),a=az*PI/180;
      const h=104,r=22,cy=133;
      const angle=t=>tau*turns*t+a;
      const curve=t=>[58+r*sin(angle(t)),cy-h*t+8*cos(angle(t))];
      const steps=turns*64;
      const left=paint()+path('M36 29V133A22 8 0 0 0 80 133V29Z','#a6d9cb',jade,1.5)+
        path('M36 29A22 8 0 1 1 80 29A22 8 0 1 1 36 29Z','#f8fffe',jade,1.5)+
        line(46,41,46,132,'#d8f5e6',5)+wire([curve(0),curve(1)],blue,1.8);
      const strand=repeat(steps,i=>{
        const t=i/steps,u=(i+1)/steps,far=cos(angle((t+u)/2))<0;
        if(far&&i%3===0)return '';
        const pen=(path,active)=>wire(path,active?(far?'#b65a43':'#a63414'):(far?'#6a9f95':ink),far?1.6:3);
        if(t<frac&&frac<u)return pen([curve(t),curve(frac)],true)+pen([curve(frac),curve(u)],false);
        return pen([curve(t),curve(u)],u<=frac);
      });
      const unit=11,span=unit*s,base=116,x=228-span/2,end=x+span,top=base-unit*5;
      const flat=repeat(turns,i=>rect(x+66*i,top,66,55,i%2?'#dfedf9':mint,0,jade,1.3)+
        txt(x+66*i+33,top-6,'6 cm',jade,13));
      const marker=[x+span*frac,base-55*frac];
      const art=left+drag(2,strand+dot(...curve(frac),5,gold,ink,1.4)+rect(15,12,77,138,'transparent'),.75)+
        rect(99,7,254,146,paper,10,'#d0e4e1')+repeat(3,i=>tap(0,i+1,chip(155+i*74,25,61,(i+1)+' 圈',turns===i+1)))+
        flat+line(x,base,end,top,ink,2)+line(x,base,...marker,'#a63414',3.6)+
        drag(1,dot(...marker,5,gold,ink,1.5)+dot(...marker,17,'transparent'),span/100)+
        txt(x-13,94,'5',blue)+txt(226,140,'总宽 '+s+' cm  ·  高 5 cm',ink)+rail(1,progress,'起点','终点');
      const total=turns===2?'13':'约 '+fmt(len);
      return [art,'已走 '+fmt(frac*turns)+' 圈，水平方向 '+fmt(s*frac)+' cm，上升 '+fmt(5*frac)+' cm，走过约 '+fmt(len*frac)+' cm。',
        '每圈展开宽 6 cm。'+turns+' 圈一共横跨 '+s+' cm，高只算一次。彩线总长 √('+s+'² + 5²) '+(turns===2?'= ':'')+total+' cm。'];
    });
  // Cut a convex polygon from one vertex. Move each piece rigidly along
  // its own interior ray. No triangle is counted until all its sides exist.
  const area=pp=>Math.abs(pp.reduce((s,[x,y],i)=>{
    const [u,v]=pp[(i+1)%pp.length];return s+x*v-y*u;
  },0))/2;
  function sector(prev,o,next,color){
    const dir=p=>Math.atan2(p[1]-o[1],p[0]-o[0]);
    const a=dir(prev),delta=((dir(next)-a+3*PI)%tau)-PI;
    const edge=Array.from({length:10},(_,i)=>[o[0]+11*cos(a+delta*i/9),o[1]+11*sin(a+delta*i/9)]);
    return face([o,...edge],color);
  }
  function fan(id,title,n,start,task,mode){
    const last=n-3;
    lab('math.'+id,title,'cut900-'+id,task+' 点任意顶点换起点。用右侧的加减号逐条连线，再拉开纸片。试着斜拉图形，看哪些量不变。',
      [range('对角线',0,last,start,'条'),range('拉开',0,100,46,'%',2),range('起点',1,n,1,'号'),choose('形状',['规则','斜拉'])],
      '验证分割',([cuts,gap,origin,slant])=>{
        const done=cuts===last,count=cuts+Number(done);
        const actual=Array.from({length:n},(_,i)=>{
          const a=tau*i/n-PI/2,x=52*cos(a),y=52*sin(a);
          return [110+x+slant*.39*y,80+y];
        });
        const vertices=actual.map((_,i)=>actual[(i+origin-1)%n]);
        const A=vertices[0],whole=area(vertices);
        const indices=Array.from({length:cuts+1},(_,i)=>[0,...(i===cuts?
          Array.from({length:n-i-1},(_,j)=>i+1+j):[i+1,i+2])]);
        let accum=0,partition='',drawing='';
        const sites=vertices.map(()=>[]);
        for(const [i,idx] of indices.entries()){
          const before=idx.map(j=>vertices[j]);
          const mean=k=>before.reduce((s,p)=>s+p[k],0)/before.length;
          const dx=mean(0)-A[0],dy=mean(1)-A[1],r=.20*gap/hypot(dx,dy);
          const pp=before.map(([x,y])=>[x+dx*r,y+dy*r]);
          const tri=idx.length===3,tint=tri?['#a5dfce','#ffd07b','#a9d2ef','#efac90'][i%4]:'#dce8ea';
          const fraction=area(pp)/whole;
          partition+=rect(236+accum*106,105,106*fraction,12,tint,0,ink,.8);
          drawing+=face(pp,tint,ink,1.6);
          if(tri&&mode==='angles')drawing+=repeat(3,j=>sector(pp[(j+2)%3],pp[j],pp[(j+1)%3],coral));
          if(i>0)drawing+=wire([pp[0],pp[1]],jade,2.6);
          if(i<cuts)drawing+=wire([pp[0],pp.at(-1)],jade,2.6);
          for(const [j,k] of idx.entries())sites[k].push(pp[j]);
          accum+=fraction;
        }
        // The copies of a vertex on both sides of a cut share a single hit target.
        const handles=repeat(n,k=>tap(2,1+(origin-1+k)%n,sites[k].map(p=>
          dot(...p,!k&&(!cuts||gap<=30)?4.8:3.5,k===0?gold:paper,ink,1.4)+dot(...p,11,'transparent')).join('')));
        if(Math.abs(accum-1)>1e-9)throw Error('Paper area changed');
        const note=mode==='angles'?count*180+'° 已分出':mode==='lines'?'还可连 '+(last-cuts)+' 条':'共 '+(cuts+1)+' 块';
        const art=paint()+face(actual,'#dceae5','#96bcb3')+drawing+handles+panel()+
          txt(289,28,n+' 边形 · '+origin+' 号点',ink,13)+
          tap(0,Math.max(0,cuts-1),chip(251,50,32,'−',false))+
          txt(289,55,cuts+' 条',ink)+tap(0,Math.min(last,cuts+1),chip(327,50,32,'＋',!done))+
          txt(289,84,'三角形 '+count+' 块',jade)+partition+txt(289,139,note,ink,13)+rail(1,gap,'合拢','拉开');
        const remains=done?'已经全部分成三角形。':'未切开的部分还剩一个 '+(n-cuts)+' 边形。';
        const why=mode==='angles'?'每个三角形内角和为 180°。分割时只把原顶点的角拆开，没有添新顶点。'+n+' 边形的内角和为 '+(n-2)+' × 180° = '+((n-2)*180)+'°。':
          mode==='lines'?'自己的顶点和两侧相邻顶点都不用连，所以最多可连 '+n+' − 3 = '+last+' 条。':
          '每新连一条线就多出一块。最后一刀把四边形切成两个三角形，共 '+last+' + 1 = '+(n-2)+' 个三角形。';
        return [art,'从 '+origin+' 号点新连 '+cuts+' 条，已分出 '+count+' 个三角形。'+remains+
          '右侧色条按面积分段，合计仍是一整张纸。',why+' 换起点或斜拉后图形仍为凸多边形，计数不变。'];
      });
  }
  fan('jj4a-pa-fan-lines','九边形里一共要新画几条？',9,3,'给凸九边形的非相邻顶点连线，两条邻边不算。','lines');
  fan('jj4a-pa-polygon-sum','七边形内角怎样分给三角形？',7,4,'把凸七边形从同一点分开。找出同一个角被分成的几小片。','angles');
  fan('derive-and-use-the-angle-sum-of-a-quadrilateral-by-drawing-one-diagonal','四边形的一条对角线能分出几块？',4,0,'连接凸四边形的一对相对顶点。','pieces');
  fan('derive-quadrilateral-angle-sum-by-accounting-for-partition-angles','两组三角形的角合起来是谁的角？',4,1,'沿对角线切开四边形，再合拢核对红色小扇形。','angles');
  fan('pep4b-split','凸五边形沿两条对角线怎样切开？',5,1,'从同一点把纸片分开，数一数不重叠的三角形。','pieces');
  fan('bnu-seven-upper-pieces','九边形沿对角线分出几块三角形？',9,6,'撤去最后一条对角线，看看哪两块合成了四边形。','pieces');
  fan('bnu-eight-lower-plaza','凸五边形广场需要新连几条线？',5,0,'从广场的一个角向非相邻的角连线，不能穿过广场外侧。','lines');
  // Roll the same sector isometrically. Its arc length is fixed. The swept angle
  // increases from the sector angle to 2π while the radius decreases to r.
  function conicSection(r,l,amount){
    const alpha=tau*r/l;
    const beta=alpha+(tau-alpha)*amount/100;
    const radius=amount===0?l:amount===100?r:tau*r/beta;
    return {alpha,beta,radius,height:Math.sqrt(Math.max(0,l*l-radius*radius))};
  }
  function conePaper(r,l,amount,view,focus){
    const {beta,radius,height}=conicSection(r,l,amount);
    const tilt=view===1?PI/2:view===2?0:PI/2-(PI*.39)*(amount/100);
    const m=64,side=Array.from({length:m+1},(_,i)=>{
      // Turn the seam towards the silhouette so it stays distinct from the altitude.
      const t=beta*(i/m-.5)-PI/2*(amount/100)**3;
      return [radius*sin(t),height*cos(tilt)-radius*cos(t)*sin(tilt),-radius*cos(t)];
    });
    const xs=side.map(p=>p[0]),ys=side.map(p=>p[1]);
    const bottom=Math.max(0,...ys),top=Math.min(0,...ys);
    const scale=Math.min(186/(Math.max(...xs)-Math.min(...xs)),109/(bottom-top||1));
    const apex=[111,91-(bottom+top)*scale/2],centre=[111,apex[1]+height*cos(tilt)*scale];
    const base=side.map(([x,y])=>[111+x*scale,apex[1]+y*scale]);
    const cells=[];
    for(let i=0;i<m;i++){
      const depth=(side[i][2]+side[i+1][2])/2;
      const tint='hsl(172,39%,'+round(71-14*depth/radius+5*sin(i*tau/m))+'%)';
      cells.push([depth,face([apex,base[i],base[i+1]],tint,tint,.75)+wire([base[i],base[i+1]],blue,3)]);
    }
    const slant=focus===0,al=focus===1;
    const sides=cells.sort(([a],[b])=>a-b).map(t=>t[1]).join('');
    let inked=wire([base[0],apex,base[m]],coral,slant?3.7:2.2);
    if(amount===100){
      inked+=line(...apex,...centre,jade,al?3.4:2,'5 3')+wire([centre,view===1?base[3*m/4]:base[m]],blue,focus===2?3.4:1.6);
      if(view!==1)inked+=dot(...centre,3,jade,paper);
    }
    return sides+inked+dot(...apex,4.7,gold,ink,1.5)+dot(...base[m],3.3,paper,coral,1.6);
  }
  function coneLesson(id,title,prompt,r0,h0,goal,mode,fixed=0){
    const l0=fixed||hypot(r0,h0),initial=mode==='net'?58:100;
    const dims=fixed?[range('底面半径',1,l0-1,r0,'cm')]:[range('底面半径',1,9,r0,'cm'),range('圆锥高',1,14,h0,'cm')];
    const kind=mode==='height'?1:mode==='top'?2:0;
    lab('math.'+id,title,'cone900-'+id,prompt+' 拖动圆钮把一张扇形纸卷起，点右图的尺寸追踪对应线段。右图始终标出合拢后的尺寸。两图分别缩放。',
      [...dims,range('卷起',0,100,initial,'%',2),choose('视角',['立体示意','俯视','正视']),choose('追踪',['母线','高','半径'],kind)],
      '检验几何关系',values=>{
        const offset=dims.length,[amount,view,focus]=values.slice(offset);
        const r=values[0],h=fixed?Math.sqrt(l0*l0-r*r):values[1],l=fixed?l0:hypot(r,h);
        const {alpha,beta,radius}=conicSection(r,l,amount);
        const dimText=['母线 '+fmt(l),'高 '+fmt(h),'半径 '+r],cols=[coral,jade,blue];
        const headline=amount===0?'侧面展开':amount===100?['圆锥','俯视投影','正视投影'][view]:'卷起 '+amount+'%';
        const drawing=conePaper(r,l,amount,view,focus);
        const k=Math.min(45/r,42/h),A=[289,64-k*h],B=[289,64],C=[289+r*k,64];
        const tri=face([[289-r*k,64],A,C],'#ecf4f2','#afcbc6')+wire([C,A],coral,focus===0?3.5:2)+
          wire([A,B],jade,focus===1?3.5:2)+wire([B,C],blue,focus===2?3.5:2)+dot(...A,3,gold,ink);
        const art=paint()+txt(111,19,headline,ink)+drag(offset,drawing+rect(10,24,204,126,'transparent'),1.76)+panel()+tri+
          repeat(3,i=>tap(offset+2,i,rect(232,69+27*i,114,24,i===focus?'#ffedbd':paper,5)+
            txt(289,86+27*i,dimText[i]+' cm',cols[i],13)))+rail(offset,amount,'展开','合拢');
        const arc=2*r+'π cm',ans={
          top:'沿轴线俯视时，顶点与底面圆心投影重合。正视时，底边长 '+(2*r)+' cm。',
          height:'垂直于底面的绿色线段是高。橙色线段从顶点连到底面圆周，是母线。',
          net:'扇形半径就是母线长。扇形的弧要围成底圆，所以弧长为 '+arc+'。',
          angle:'扇形圆心角占一周的比例等于底面半径与母线长之比。按当前数据约 '+fmt(alpha*180/PI)+'°。',
          area:'侧面积为 π × 底半径 × 母线长，约 '+fmt(PI*r*l)+' cm²。若另加底面，还要加 '+r*r+'π cm²。',
          axis:'通过轴线切开，轴截面是等腰三角形。底长 '+2*r+' cm，面积 '+fmt(r*h)+' cm²。母线是半个截面中直角三角形的斜边。'
        }[mode];
        const observation=amount===100?(view===1?'金点正对圆心。':'橙边已合拢，绿色虚线表示高。'):
          amount===0?(view===2?'从侧边看平纸只见线段，换到俯视可看全貌。':'平铺的扇形半径约 '+fmt(l)+' cm。'):
          '绕轴转过的角度约 '+fmt(beta*180/PI)+'°，所在圆的半径约 '+fmt(radius)+' cm。';
        return [art,observation+' 纸边弧长不变，为 '+arc+'。展开时圆心角约 '+fmt(alpha*180/PI)+'°。',ans+
          (r===r0&&(fixed||h===h0)?' '+goal:' 已调整尺寸，结论按新尺寸计算。')];
      });
  }
  coneLesson('draw-cone-views-and-locate-the-projected-apex','俯视圆锥，顶点去了哪里？','直圆锥的底半径为 3 cm，高为 4 cm。合拢纸面，比较正视与俯视。',3,4,'原图的正视底边为 6 cm。','top');
  coneLesson('cone-net-fan-arc-matches-base-circumference','圆锥外衣的弧是哪条线？','底半径 3 cm、高 4 cm，只展开圆锥侧面。',3,4,'示例扇形半径是 5 cm。','net');
  coneLesson('design-a-cone-net-from-view-height-and-diameter','怎样裁出恰好合拢的纸片？','主视图底宽 10 cm、高 12 cm。先找底半径，再追踪橙色母线。',5,12,'示例母线长 13 cm。','net');
  coneLesson('measure-cylinder-and-cone-heights-perpendicular-to-the-base','顶点到底面哪条线才是高？','顶点到底面圆心 12 cm，到圆周 13 cm。选中右图的高，再换到正视图。',5,12,'原图高 12 cm，母线长 13 cm。','height');
  coneLesson('pep6b-cone-height','底越宽，圆锥一定越高吗？','初始高 12 cm、母线 13 cm。只改底半径，比较绿色和橙色线段。',5,12,'底半径变化时，可以保持高不变。','height');
  coneLesson('bnu-seven-upper-wraps','纸帽侧面要裁成什么形状？','若纸帽的底半径为 4 cm，高 3 cm，沿帽尖到边沿的直线剪开。',4,3,'只裁侧面的扇形，帽口不封底。','net');
  coneLesson('derive-cone-slant-height-and-axial-section-area-from-radius-and-height','底面直径十六，怎样求母线？','高 6 cm，底面直径 16 cm。合拢纸面，观察轴截面的一半。',8,6,'半径 8 cm，母线长 √(8² + 6²) = 10 cm。','axis');
  coneLesson('choose-cone-lateral-or-total-area-from-the-modeled-surface-boundary','没有底的纸罩要多大面积？','底半径 4 cm、母线长 7 cm。固定纸边的直线长度，只改变底面大小。',4,0,'开口纸罩只算侧面，面积 28π cm²。','area',7);
  coneLesson('infer-a-cone-net-angle-from-the-base-to-slant-radius-ratio','扇形的角由哪两个长度决定？','母线长 9 cm，底半径 3 cm。对比展开与合拢。',3,0,'初始角为 360° × 3 ÷ 9 = 120°。','angle',9);
  // Revolve the original planar region, drawing strips in depth order.
  function spin(id,title,task,w,h,pointed,why){
    const axes=w===h?['顺时针','逆时针']:['长边','短边'];
    lab('math.'+id,title,'sweep900-'+id,task+' 拖动金色圆钮转动纸片。点右图切换视角，比较标记点绕轴的路径和原来的边长。两幅图分别缩放。',
      [range('旋转',0,360,90,'°',15),choose(w===h?'俯视转向':'转轴',axes),choose('对照',['俯视','正视'])],
      '检查半径和高度',([degrees,flip,front])=>{
        const r=flip?h:w,z=flip?w:h,sign=w===h&&flip?-1:1,phase=sign*degrees*PI/180,k=Math.min(73/r,106/(z+.55*r));
        const radius=k*r,H=k*z,top=87-H/2,base=87+H/2,m=degrees/15*3;
        const edge=(t,y)=>[111+radius*cos(t),y+.27*radius*sin(t)];
        const upper=t=>pointed?[111,top]:edge(t,top),lower=t=>edge(t,base);
        const P=[111,top],Q=[111,base],A=upper(phase),B=lower(phase);
        let outline='';
        const strips=[];
        for(let i=0;i<m;i++){
          const u=sign*tau*i/72,v=sign*tau*(i+1)/72,d=sin((u+v)/2);
          const tint='hsl(168, 41%, '+round(74-d*12+cos(u)*7)+'%)';
          strips.push([d,face([upper(u),upper(v),lower(v),lower(u)],tint,tint,.65)+
            wire([lower(u),lower(v)],blue,1.8)+(pointed?'':wire([upper(u),upper(v)],jade))]);
        }
        const cap=(centre,at,tint)=>m===0?'':face([centre,...Array.from({length:m+1},(_,i)=>at(sign*tau*i/72))],tint,jade,1.4);
        const span=cap(Q,lower,'#bde7d8')+strips.sort(([a],[b])=>a-b).map(s=>s[1]).join('')+(pointed?'':cap(P,upper,'#def4e9'));
        const side=face([P,A,B,Q],'#ffe5ac',ochre,1.7);
        const template=face([P,upper(0),lower(0),Q],'#cfe9e2','#92b5aa');
        if(front){
          const f=Math.min(43/r,36/z),x=289+f*r*cos(phase),y=59-f*z;
          const lo=289+r*f*(degrees>=180?-1:cos(phase));
          outline=face(pointed?[[lo,59],[289,y],[289+r*f,59]]:
            [[lo,59],[lo,y],[289+r*f,y],[289+r*f,59]],mint,jade)+
            line(289,59,289,y,coral,2.6)+dot(x,59,4,gold,ink);
        }else{
          const t=Array.from({length:m+1},(_,i)=>[289+25*cos(sign*tau*i/72),42+25*sin(sign*tau*i/72)]);
          outline=dot(289,42,25,paper,'#afc9c5')+face([[289,42],...t],mint,jade)+
            line(289,42,...t.at(-1),blue)+dot(...t.at(-1),4,gold,ink)+dot(289,42,3,coral);
        }
        const summary=pointed?'直圆锥':'圆柱',amount=degrees/3.6;
        const art=paint()+txt(111,18,'已转 '+degrees+'°',ink)+
          drag(0,template+span+side+line(111,top-8,111,base+7,coral,3)+wire([Q,B],blue,2.8)+dot(...B,5,gold,ink)+
            rect(6,26,210,121,'transparent'),176/360)+panel()+
          tap(2,1-front,outline+txt(289,87,front?'正视 ↻':'俯视 ↻',ochre)+rect(231,12,116,81,'transparent'))+
          txt(289,108,'半径 '+r+' cm',blue)+txt(289,127,'高 '+z+' cm',coral)+txt(289,146,'直径 '+(2*r)+' cm',ink)+
          line(92,177,268,177,'#c0d9d7',6)+line(92,177,92+amount*1.76,177,jade,6)+
          tap(0,0,chip(39,177,60,'原位',!degrees))+tap(0,360,chip(321,177,60,'一周',degrees===360))+
          grip(92+amount*1.76,177,0,176/360);
        return [art,'标记点到轴的距离始终为 '+r+' cm。已转 '+degrees+'°，走过约 '+fmt(Math.abs(r*phase))+' cm。转满一周形成'+summary+'。',why+
          (flip&&w!==h?' 切换转轴后，半径 '+r+' cm，高 '+z+' cm。':'')+' 横向需为完整直径留出空间。'];
      });
  }
  spin('compare-solids-formed-by-revolving-a-right-triangle-around-its-different-sides','换一条直角边，圆锥哪里变了？','直角边长 6 cm 和 8 cm。先以长边为轴，再改用短边。',6,8,true,'以 8 cm 的边为轴，另一条直角边扫成底面圆，半径 6 cm，高 8 cm。');
  spin('bnu-six-lower-turn-face','长方形纸旗绕杆转一周','纸旗高 8 cm、宽 4 cm，先以 8 cm 的边为轴。',4,8,false,'以长边为轴时，另一长边的各点都扫出半径 4 cm 的圆。');
  spin('rotating-board-gap','纸板转一周要留多宽？','长 8 cm、宽 3 cm 的纸片绕长边旋转。',3,8,false,'绕长边旋转，外沿到轴相距 3 cm，需留出 6 cm 的直径。');
  spin('identify-radius-and-height-from-the-chosen-rotation-axis-of-a-rectangle','旋转前的长和宽分别去了哪里？','长方形长 8 cm、宽 3 cm。把长边所在的直线作为轴。',3,8,false,'长边做轴时，高 8 cm，半径 3 cm。');
  spin('read-cylinder-radius-from-the-farthest-point-from-a-chosen-rotation-axis','正视图的总宽就是半径吗？','边长 4 cm 的正方形绕一边旋转，转满一周后看正面。',4,4,false,'半径等于正方形的边长 4 cm，正视图的总宽为直径 8 cm。');
  const ellipse=(cx,cy,rx,ry,color,edge=ink,w=1.5)=>path('M'+point([cx-rx,cy])+'a'+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0a'+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0Z',color,edge,w);
  const drum=(x,y,r,z,c,edge=jade)=>path('M'+point([x-r,y])+'v'+z+'a'+r+' '+(.23*r)+' 0 0 0 '+(r*2)+' 0v-'+z+'Z',c,edge,1.6)+
    ellipse(x,y,r,.23*r,c===mint?'#b5eadb':paper,edge);
  function pour(id,title,task,part,unit,answer,mode){
    const choices=['比容积',mode===2?'削去部分':mode===3?'叠放':'水位和水量'];
    lab('math.'+id,title,'volume900-'+id,task+' 一整份等于一锥。调整份数和每份水量占满杯的百分比，看等底等高的柱杯能装下多少。示意图按容积比例绘制。',
      [range('份数',0,3,1,'份'),range('每份水量',0,100,100,'%',5),choose('对照',choices)],'核对份数',
      ([n,amount,compare])=>{
        const fraction=amount/100,scale=Math.cbrt(fraction),qty=part*n*fraction;
        const levels=compare&&mode<2,stack=compare&&mode===3,cut=compare&&mode===2;
        const h=stack?54:104,r=stack?26:34,x=80,y=141;
        const tip=stack?y-h*2:y,wide=stack?y-h:y-h;
        let cup=face([[x,tip],[x-r,wide],[x+r,wide]],ivory,ochre,1.7)+ellipse(x,wide,r,.23*r,ivory,ochre);
        if(stack)cup=drum(x,y-h,r,h,mint)+cup;
        if(cut)cup=drum(x,y-h,r,h,'#ffdfb8',ochre)+cup;
        if(!cut&&!stack&&amount){
          const w=scale*r,z=y-scale*h;
          cup+=face([[x,y],[x-w,z],[x+w,z]],'#89c9d7',blue,1.6)+ellipse(x,z,w,.23*w,'#b8e8ec',blue);
        }
        const v=104*n*fraction/3,X=198,Y=141;
        const cylinder=drum(X,37,34,104,'#e5f2f0')+(v?drum(X,Y-v,34,v,mint,blue):'')+
          repeat(2,i=>line(X-35,37+(i+1)*104/3,X+35,37+(i+1)*104/3,blue,1.1,'3 4'));
        if(levels){
          const at=y-h*scale;
          cup+=line(34,y,34,y-h,ink,1.7)+repeat(5,i=>line(29,y-i*h/4,39,y-i*h/4,ink,1.7))+
            line(34,at,80,at,coral,2,'3 2')+dot(34,at,4,gold,coral);
        }
        const caption=levels?'水位 '+fmt(scale*100)+'%':stack?'一柱一锥':cut?'取出圆锥':'锥杯 '+amount+'%';
        const bar=repeat(4,i=>tap(0,i,chip(59+81*i,178,68,i+' 份',i===n)));
        const art=paint()+txt(x,18,caption,ochre)+txt(X,18,'柱杯',jade)+
          ((cut||stack)?tap(1,100,cup):drag(1,cup+rect(27,26,100,124,'transparent'),-1.04,true))+cylinder+
          rect(251,18,101,128,paper,10,'#b7d9d1')+txt(301,43,'一整份',ink,13)+txt(301,65,part+' '+unit,blue,14)+
          line(261,80,342,80,'#cddeda',1)+txt(301,103,'倒入合计',ink,13)+txt(301,126,fmt(qty)+' '+unit,jade,13)+bar;
        const detail=levels?'锥杯水量占 '+amount+'%，水位从锥尖量起约为杯高的 '+fmt(scale*100)+'%。':stack?'左图是完整的一柱一锥，共 4 整份。':cut?'左图橙色部分为削去的 2 整份。':'锥杯尖端向下，水位高度和装入体积不成正比。';
        return [art,detail+' 柱杯装入 '+n+' × '+amount+'% 份，共 '+fmt(qty)+' '+unit+'，还可装 '+fmt(3*part-qty)+' '+unit+'。',
          '一整份 '+part+' '+unit+'，三整份正好装满柱杯。'+answer];
      });
  }
  pour('cone-volume-equal-base-height-third-cylinder','等底等高的柱是锥的几倍？','圆柱体积 90 cm³。用等底等高的锥杯量取。',30,'cm³','每锥 90 ÷ 3 = 30 cm³。',0);
  pour('bnu-six-lower-cone-share','几杯锥杯能装满柱杯？','柱杯容量 450 mL。锥杯与它内底面积、内高相等。',150,'mL','每锥 450 ÷ 3 = 150 mL。',1);
  pour('cylinder-carving-waste','削掉的部分占几份？','圆柱削成等底等高的圆锥，削掉了 40 cm³。切换到削去部分，再量一量两整份。',20,'cm³','一柱比一锥多两份，剩余的一锥为 40 ÷ 2 = 20 cm³。',2);
  pour('pep6b-stacked-volume','一柱和一锥合计几份？','底面积 12 cm²、高 6 cm 的圆柱和同底等高的圆锥无重叠叠放。',24,'cm³','圆柱 72 cm³，圆锥 24 cm³，叠放后共 96 cm³。',3);
  function cut(id,title,task,showArea){
    lab('math.'+id,title,'cut-cylinder900-'+id,task+' 上下拖动金色圆钮选择截面，再点右图把两段分开。两图分别缩放。',
      [range('截面高度',1,9,5,'cm'),range('半径',2,6,4,'cm'),range('拉开',0,30,showArea?22:0,'格')],
      '核对两个切面',([height,r,sep])=>{
        const R=r*8,Y=146,a=Y-height*10,b=a-sep;
        const halves=drum(103,a,R,height*10,mint)+ellipse(103,a,R,.23*R,'#ffdc82',ochre)+
          ellipse(103,b,R,.23*R,'#f8aa7e',coral)+drum(103,46-sep,R,100-height*10,sky,blue)+
          path('M'+point([103-R,b])+'a'+R+' '+(.23*R)+' 0 0 0 '+R*2+' 0','none',coral,2.8);
        const ticks=repeat(11,i=>line(i%5?27:20,Y-10*i,35,Y-10*i,ink,i%5?1:2));
        const stamp=dot(275,73,r*7,'#ffedbd',ochre,2)+dot(275,73,3,ink)+line(275,73,275+r*7,73,blue,2.8);
        const art=paint()+halves+ticks+txt(27,31,'cm',ink,12)+txt(26,164,'0',ink,13)+
          line(35,a,103-R,a,ochre,2,'3 3')+grip(34,a,0,-10,true)+
          rect(203,7,146,147,paper,11,'#cfe2dc')+tap(2,sep?0:24,stamp+txt(275,24,sep?'合回去':'分两段',ochre)+rect(206,11,139,106,'transparent'))+
          txt(275,132,'半径 '+r+' cm',blue)+txt(275,147,'一面 '+r*r+'π cm²',ink,13)+
          txt(104,180,'下段 '+height+' cm',jade)+txt(266,180,'上段 '+(10-height)+' cm',blue);
        return [art,'圆柱高 10 cm。距底 '+height+' cm 平切，截面与底面一样大。'+(sep?'上下两段各露出一个圆。':'两段合着，切面相贴。'),
          showArea?'上、下两段各新增一个面。分开后表面积合计增加 2 × '+r*r+'π = '+(2*r*r)+'π cm²。':'截面与底面平行，改变高度并不改变半径。印痕的直径总是 '+2*r+' cm。'];
      });
  }
  cut('bnu-four-upper-cylinder-print','平切圆柱，印痕会变大吗？','在不同高度水平切开圆柱，比较正上方看到的切面。',false);
  cut('cylinder-cut-parallel-to-base-surface-change','横切一次后多出几个面？','让切面平行于底面，观察上、下两段。',true);
  lab('math.unfold-only-the-exposed-surfaces-of-two-joined-cones','两个圆锥共用的底面需要裁纸吗？','double900',
    '直角边分别为 3 cm 与 4 cm。让三角形绕斜边旋转，选择是否拉开共用底面。再看两块外侧面如何展开。图示分别缩放。',
    [choose('观察',['轴截面','旋转体','展开图']),range('分离',0,100,0,'%'),choose('标出',['共同底圆','两条母线'])],
    '核对外表面',([view,sep,focus])=>{
      const shift=.34*sep,cl=180-shift,cr=180+shift,cy=82;
      const fan=(x,r,c)=>{
        const angle=tau*2.4/r,k=14,L=r*k;
        const arc=Array.from({length:73},(_,i)=>[x+L*sin(angle*(i/72-.5)),95-L*cos(angle*(i/72-.5))]);
        return face([[x,95],...arc],c,coral,focus?3:1.6)+wire(arc,blue,focus?1.8:3)+txt(x,138,'半径 '+r+' cm',ink);
      };
      const half=(x,w,c)=>face([[x+w,cy],[x,cy-48],[x,cy+48]],c,coral,focus?3:1.6)+
        ellipse(x,cy,10,48,w>0?sky:mint,blue,focus?1.6:2.8);
      const section=(x,w,c)=>face([[x+w,cy],[x,cy],[x,cy-48]],c,coral,focus?3:1.6)+line(x,cy,x,cy-48,blue,focus?2:3);
      const halves=view===0?section(cl,-36,mint)+section(cr,64,sky)+line(cl-36,cy,cr+64,cy,ink,1.5,'4 4')+
        txt(180,108,sep?'分开两个直角三角形':'高 2.4 cm  ·  斜边 5 cm',ink):half(cl,-36,mint)+half(cr,64,sky);
      const art=paint()+(view===2?fan(91,3,mint)+fan(269,4,sky)+txt(180,22,'两段弧长都是 4.8π cm',blue):
        halves+txt(180,18,sep?'拉开检查接合处':'两侧接合',ink)+txt(56,79,'3 cm',coral)+txt(307,79,'4 cm',coral))+
        (view===2?tap(0,1,chip(180,174,116,'拼回去',true)):rail(1,sep,'接合','分开'));
      return [art,(view===2?'只展开朝外的两张侧面。':sep?'为看清接合处，暂时把两侧拉开。':'两个圆锥的底圆紧贴。')+
        ' 从直角顶点向斜边作高，长 3 × 4 ÷ 5 = 2.4 cm，正是共同的底半径。',
        '接合后底圆藏在内部，只需两个扇形。两段弧长都等于 4.8π cm，半径分别是 3 cm 和 4 cm。'];
    });
  return labs;
})();
