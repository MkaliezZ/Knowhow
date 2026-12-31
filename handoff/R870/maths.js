// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths870Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-870-lab');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'x870-'+id.slice(5),question,controls,check,(values,show)=>{
      const [art,current,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,current,'【原题核对】'+proof];
    });
    if(labs[id])withPlayback(labs[id],controls[0]);
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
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
  const onRing=(a,name,r=51,O=centre)=>mark(orb(a,r,O))+txt(...addV(orb(a,r+12,O),[0,4]),name,34,ink,12);
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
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

  const violetTone='#755786',muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const xy=(P,places=2)=>'('+P.map(v=>fmt(v,places)).join(', ')+')';
  const degreesTo=(A,B)=>degrees(Math.atan2(B[1]-A[1],B[0]-A[0]));
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const border=(pts,col=ink,w=2.2)=>wire([...pts,pts[0]],col,w);
  const partition=(A,B,k=1)=>mix(A,B,k);
  const formatShift=(v,axis=0)=>v===0?'不动':(v>0?(axis?'上':'右'):(axis?'下':'左'))+Math.abs(v);
  const offset=(dx,dy)=>[dx&&formatShift(dx),dy&&formatShift(dy,1)].filter(Boolean).join('、')||'不动';
  const crossing=(P,h=5,c=jade)=>l(P[0]-h,P[1],P[0]+h,P[1],c,2)+l(P[0],P[1]-h,P[0],P[1]+h,c,2);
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
  const perpendicular=(A,H,B,colour=jade)=>seg(A,H,colour,2.3)+squareMark(A,H,B,6,colour)+mark(H,colour);
  const shapeEdge=(pts,c=blue)=>pts.length===1?mark(pts[0],c,4):pts.length===2?seg(...pts,c,3):polygon(pts,c+'26',c,2);
  const movePrompt='橙点左右拖，蓝点上下拖。也可用下方滑条逐格调整。';
  const xyControl=(P,U,s,ix=0,iy=1)=>l(U[0],27,U[0],129,smoke,2)+dashed(P,U,blue,1)+handle(P,s,ix)+drag(iy,bead(...U,7,blue)+d(...U,16,'transparent'),-s,true);


  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
  const dashedLine=(x1,y1,x2,y2,c=muted,w=1.5)=>l(x1,y1,x2,y2,c,w,'4 3');
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  const ledger=(rows,shade=()=>null,opts={})=>{
    const {left=19,width=201,top=20,height=116,size=14,weights=rows[0].map(()=>1),rowHead=false,head=true,click=false}=opts;
    const scale=width/sum(weights),h=Math.min(35,height/rows.length),y=top+(height-h*rows.length)/2;
    return rows.map((row,j)=>row.map((value,i)=>{
      const c=shade(i,j,value),dark=head&&j===0,x=left+scale*sum(weights.slice(0,i));
      const g=tile(x,y+j*h,scale*weights[i],h,value,c|| (dark?night:rowHead&&!i?fog:ice),dark&&!c?paper:ink,Math.min(size,h*.67));
      return click&&!dark?tap(0,j-(head?1:0)+(opts.offset??0),g):g;
    }).join('')).join('');
  };
  const splitBar=(x,y,w,h,values,colors=shades,labels=[],size=12)=>{
    const total=sum(values);
    if(total===0)return b(x,y,w,h,ice,h*.08);
    return values.map((v,i)=>{
      const u=x+w*sum(values.slice(0,i))/total,m=w*v/total;
      return !v?'':b(u,y,m,h,colors[i],1.1,paper,.8)+(labels[i]!==undefined&&m>17?txt(u+m/2,y+h/2+4,labels[i],m-5,ink,size):'');
    }).join('');
  };
  const asSeries=a=>Array.isArray(a[0])?a:[a];
  const plot=(data,labels,opts={})=>{
    const series=asSeries(data),n=labels.length;
    const {min=Math.min(0,minOf(series.flat())),max=maxOf(series.flat()),lo=52,hi=207,top=31,base=113,
      xValues=rangeN(n),live=null,cursor=null,emphasis=-1,interval=-1,cols=shades,unit=1,stepTaps=false,
      join=true,under=false,marks=true,xmargin=8}=opts;
    const scale=(base-top)/(max-min||1),dx=(hi-lo)/(xValues.at(-1)-xValues[0]||1),X=i=>lo+(xValues[i]-xValues[0])*dx,
      Y=a=>base-(a-min)*scale;
    let g=r(5,i=>l(lo-xmargin,base-i*(base-top)/4,hi+xmargin,base-i*(base-top)/4,i?smoke:ink,i?1:1.6))+
      l(lo-xmargin,top-4,lo-xmargin,base,ink,1.5)+txt((lo-xmargin+13)/2,base+4,min,lo-xmargin-15,ink,11)+txt((lo-xmargin+13)/2,top+4,max,lo-xmargin-15,ink,11);
    g+=r(n,i=>l(X(i),base-3,X(i),base+3,ink,1.5)+(labels[i]!==''?txt(X(i),135,labels[i],i===n-1||i===0?34:Math.min(35,X(i+1)-X(i)-1),ink,12):''));
    if(interval!==-1)g+=b(X(interval),top-4,X(interval+1)-X(interval),base-top+4,'#edca7c42',2);
    g+=series.map((arr,j)=>{
      const pts=arr.map((a,i)=>[X(i),Y(a)]),c=cols[j];
      return (under?polygon([...pts,[hi,base],[lo,base]],c+'1c','none',0):'')+(join?wire(pts,c,2.5):'')+
        (marks?r(n,i=>mark(pts[i],c,4)):'')+(interval!==-1?seg(pts[interval],pts[interval+1],orange,3.6):'');
    }).join('');
    if(cursor!==null)g+=dashedLine(X(cursor),top-6,X(cursor),base,ochre,1.7)+
      series.map((arr,j)=>d(X(cursor),Y(arr[cursor]),6,cols[j],paper,1.4)).join('');
    if(live!==null)g+=handle([X(live),Y(series[0][live])],dx*unit);
    if(stepTaps)g+=r(n,i=>tap(0,i,d(X(i),Y(series[0][i]),14,'transparent')));
    return {g,X,Y,s:scale,dx};
  };
  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const sayMath=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角形').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.maths-870-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      if(slider&&stage.querySelector('[data-angle]'))bindAngle(stage,slider,first);
      const button=(text,cb)=>{
        const node=document.createElement('button');
        node.type='button';node.textContent=text;node.addEventListener('click',cb);toolbar.append(node);return node;
      };
      let timer=0,utterance=null,observer=null,dispatching=false;
      const stopWatching=()=>{if(!timer&&!utterance){observer?.disconnect();observer=null;}};
      const watch=()=>{
        if(observer)return;
        observer=new MutationObserver(()=>{if(!box.isConnected){stopMotion();endVoice();}});
        observer.observe(document.body,{childList:true,subtree:true});
      };
      const stopMotion=()=>{
        clearTimeout(timer);timer=0;
        play.textContent='播放变化';play.classList.remove('active');stopWatching();
      };
      const endVoice=(cancel=true)=>{
        const active=utterance;utterance=null;
        if(active&&cancel)window.speechSynthesis?.cancel();
        listen.textContent='听当前讲解';listen.classList.remove('active');stopWatching();
      };
      const play=button('播放变化',()=>{
        if(timer){stopMotion();status.textContent='已暂停，可继续手动调整。';return;}
        endVoice();
        const lo=slider?first.min:0,hi=slider?first.max:choices.length-1,step=slider?first.step:1,total=Math.round((hi-lo)/step);
        const duration=Math.max(2200,Math.min(total*550,8500)),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const stride=Math.max(1,Math.ceil(total/(reduced?8:110))),delay=duration/Math.ceil(total/stride);
        let position=0;
        const tick=()=>{
          if(!box.isConnected||document.hidden){stopMotion();return;}
          dispatching=true;
          try {
            if(slider){
              slider.value=String(fmt(lo+position*step,7));
              slider.dispatchEvent(new Event('input',{bubbles:true}));
            }else choices[position].click();
          } finally {dispatching=false;}
          if(position>=total){stopMotion();status.textContent='已播放至最后一步。';return;}
          position=Math.min(position+stride,total);
          timer=window.setTimeout(tick,delay);
        };
        play.textContent='暂停播放';play.classList.add('active');
        status.textContent='按顺序演示“'+first.name+'”。可随时接手操作。';watch();tick();
      });
      const listen=button('听当前讲解',()=>{
        if(utterance){endVoice();status.textContent='已停止朗读。';return;}
        stopMotion();
        try{
          const synth=window.speechSynthesis,voices=synth?.getVoices()?.filter(a=>a.localService===true&&/^zh(?:[-_]|$)/i.test(a.lang))||[];
          const voice=voices.find(a=>/^zh[-_]CN/i.test(a.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          if(synth.speaking||synth.pending){status.textContent='本机语音占用中，请稍后重试。';return;}
          const msg=new window.SpeechSynthesisUtterance(sayMath(entry.title+'。'+result.textContent));
          msg.voice=voice;msg.lang=voice.lang;msg.rate=.93;
          const close=text=>{if(utterance===msg){endVoice(false);status.textContent=text;}};
          msg.onend=()=>close('已朗读本次讲解。');
          msg.onerror=()=>close('本机朗读失败，可直接阅读讲解。');
          utterance=msg;listen.textContent='停止朗读';listen.classList.add('active');watch();
          status.textContent='使用本机中文语音朗读。';synth.speak(msg);
        }catch{endVoice(false);status.textContent='设备暂无可用的本机中文语音，可直接阅读讲解。';}
      });
      const interrupt=e=>{
        if(dispatching||toolbar.contains(e.target))return;
        stopMotion();endVoice();status.textContent='';
      };
      for(const type of ['pointerdown','keydown','input','click'])box.addEventListener(type,interrupt,true);
      status.setAttribute('role','status');toolbar.append(status);stage.after(toolbar);
    };
  };
  const red='#ba5747',rose='#ffdfd4',grey='#90a6af',chalk='#fffbf2';
  const move=(id,title,q,start,lo,hi,step,view,why,unit='秒',field='时间')=>movable(id,title,q,start,lo,hi,step,view,why,unit,field);
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
  const ticks=(x,y,w,n=10,ink2=smoke)=>r(n+1,i=>l(x+i*w/n,y-3,x+i*w/n,y+3,ink2,1.1));
  const treeRow=(left,right,y)=>tree(left,y,.7)+tree(right,y,.61);
  const summary=(name,value,unit)=>name+' '+number(value,4)+unit;
  // Angular handles share the first range with the keyboard and playback.
  // Track each incremental angular step, including crossings at ±180°.
  const bindAngle=(stage,slider,{min,max,step})=>{
    let state=null;
    const angle=e=>{
      const svg=stage.querySelector('svg'),box=svg.getBoundingClientRect();
      const [x,y]=state.O,dx=(e.clientX-box.left)*360/box.width-x,dy=(e.clientY-box.top)*200/box.height-y;
      return Math.hypot(dx,dy)<6?null:degrees(Math.atan2(dy,dx));
    };
    stage.addEventListener('pointerdown',e=>{
      const hit=e.target.closest('[data-angle]');
      if(!hit||e.button!==0||state||!e.isPrimary)return;
      const [x,y,speed]=hit.dataset.angle.split(',').map(Number);
      state={O:[x,y],speed,id:e.pointerId,v:slider.valueAsNumber};
      state.a=angle(e);if(state.a===null){state=null;return;}
      stage.setPointerCapture(e.pointerId);e.preventDefault();
    });
    stage.addEventListener('pointermove',e=>{
      if(e.pointerId!==state?.id)return;
      const a=angle(e);if(a===null)return;
      state.v=Math.max(min,Math.min(max,state.v+((a-state.a+540)%360-180)/state.speed));
      state.a=a;
      const v=fmt(min+Math.round((state.v-min)/step)*step,7);
      if(v!==slider.valueAsNumber){slider.value=String(v);slider.dispatchEvent(new Event('input',{bubbles:true}));}
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{if(state?.id===e.pointerId)state=null;});
  };
  const dimView=(pts,w=154,h=82,x=118,y=78)=>fit(pts,w,h,x,y).P;
  const paint=(v,col=blue,width=2.1)=>polygon(v,col+'20',col,width);
  const trace=(A,B,c=teal,w=4.4)=>seg(A,B,c,w);
  const sameMark=(A,B,n,c=jade)=>seg(A,B,c,2.2)+tick(A,B,n,c);
  const rightCorner=(V,j,c=jade,h=9)=>squareMark(...corner(V,j),h,c);
  const leg=(T,i)=>[T[i],T[(i+1)%T.length]];
  const highlightSide=(T,i,c=orange,w=4.4)=>trace(...leg(T,i),c,w);
  const sideLabel=(P,Q,O,s,dist=12,c=ink,width=40)=>{
    const M=mix(P,Q),V=project(O,P,Q),offset=distance(O,V)<1e-5?[0,-dist]:times(unit(O,V),dist);
    return txt(M[0]+offset[0],M[1]+offset[1]+4,s,width,c,13);
  };
  const textSide=(T,i,value,dist=12,c=ink,width=40)=>sideLabel(...leg(T,i),avg(T),value,dist,c,width);
  const cellPanel=(x,y,w,h)=>frame(x,y,w,h,'#f7fbfa');
  const twoPanels=(left,right)=>cellPanel(9,10,168,135)+cellPanel(183,10,168,135)+left+right;
  const actionPair=(id,title,question,buttons,view,proof,start=0)=>steps(id,title,question,buttons,k=>{
    const [left,right,detail]=view(k);
    return [twoPanels(left,right),detail,proof];
  },start);
  const phase=(id,title,text,choices,fn,why,start=0)=>steps(id,title,text,choices,k=>{
    const [g,s]=fn(k);
    return [cellPanel(9,9,342,138)+g,s,why];
  },start);
  const repeatedTicks=(A,B,n,c=jade)=>r(n+1,i=>{const v=unit(A,B),offset=[v[1]*4,-v[0]*4],P=mix(A,B,i/n);return seg(sub(P,offset),addV(P,offset),c,1.25)});
  const filled=(x,y,w,h,name,col=mint)=>tile(x,y,w,h,name,col,ink,14);
  const ratio=(n,d)=>Number.isInteger(n)&&Number.isInteger(d)?fraction(n,d):number(n/d,3);
  const mid=(a,z)=>mix(a,z,.5);
  const heightOn=(Q,A,Z,col=jade)=>perpendicular(Q,project(Q,A,Z),Z,col);
  const levelBar=(x,y,w,height,value,total,c=teal)=>b(x,y,w,height,ice,3)+b(x,y,w*value/total,height,c,3);
  // Mathematical coordinates: x across, y from front to back, z up.
  // Orthographic basis and depth use the same camera for every shape.
  const plus3=(a,v)=>a.map((x,i)=>x+v[i]),times3=(a,s)=>a.map(v=>v*s);
  const mix3=(A,B,k=.5)=>A.map((n,j)=>n+(B[j]-n)*k);
  const O3=[0,0,0],faces3=[[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6],[4,5,7,6],[2,3,1,0]];
  const edges3=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];
  const faceCodes=['前','右','后','左','上','下'],axisCodes=['长','宽','高'],axisTones=[blue,jade,ochre];
  const faceTones=['#b7e2df','#79beb7','#93c8da','#689fb2','#ffdda1','#f5b383'];
  const faceLines='#285662',fogLine='#80b8b6',shadeLine='#23454d';
  const cubeCorners=(size,base=O3)=>rangeN(8).map(k=>size.map((n,i)=>base[i]+(k&(1<<i)?n:0)));
  const world=(bounds,opts={})=>{
    const {yaw=30,pitch=23,w=175,h=104,x=118,y=78,ratio=null}=opts;
    const a=cos(yaw),z=sin(yaw),u=cos(pitch),v=sin(pitch);
    const eye=[z*u,-a*u,v],dir=[a*u,z*u,-a*u,-z*u,v,-v];
    const flatten=([i,j,k])=>[a*i+z*j,v*(z*i-a*j)-k*u];
    const depth=P=>sum(P.map((q,i)=>q*eye[i]));
    const pts=bounds.map(flatten),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),left=minOf(xs),right=maxOf(xs),top=minOf(ys),bottom=maxOf(ys);
    const s=ratio||Math.min(w/(right-left||1e-9),h/(bottom-top||1e-9));
    const project=P=>{const [i,j]=flatten(P);return [x+s*(i-(left+right)/2),y+s*(j-(top+bottom)/2)]};
    const segment=(A,B,...style)=>seg(project(A),project(B),...style);
    const panel=(points,...style)=>polygon(points.map(project),...style);
    const center=P=>P.reduce((a,p)=>plus3(a,times3(p,1/P.length)),O3);
    const sorted=layers=>layers.sort((a,b)=>a[0]-b[0]).map(item=>item[1]).join('');
    const box=(size,base=O3,config={})=>{
      const {colours=faceTones,stroke=faceLines,line=1.55,grid=null,transparent=false,skip=[],paperGrid='#ffffff96',hit=null}=config;
      const vv=cubeCorners(size,base);
      const face=(j)=>{
        const indices=faces3[j],quad=indices.map(i=>vv[i]),[A,B,,D]=quad;
        const plane=typeof colours==='function'?colours(j):colours[j]||ice;
        if(!plane)return '';
        let g=panel(quad,plane,stroke,line);
        if(grid){
          const [nx,ny]=j===0||j===2?[grid[0],grid[2]]:j===1||j===3?[grid[1],grid[2]]:[grid[0],grid[1]];
          const [a,b,c,d]=quad;
          const lines=(n,A,B,C,D)=>n>1?r(n-1,m=>segment(mix3(A,B,(m+1)/n),mix3(C,D,(m+1)/n),paperGrid,1)):'';
          g+=lines(nx,a,b,d,c)+lines(ny,a,d,b,c);
        }
        return hit?hit(j,g,quad,project(center(quad))):g;
      };
      const active=rangeN(6).filter(j=>!skip.includes(j)&&(dir[j]>1e-6||transparent&&dir[j]<-1e-6));
      return sorted(active.map(j=>[dir[j],face(j)]));
    };
    const skeleton=(size,base=O3,edge=null)=>{
      const v=cubeCorners(size,base);
      return sorted(edges3.map(([a,b],j)=>{
        const shown=faces3.some((face,k)=>face.includes(a)&&face.includes(b)&&dir[k]>1e-6);
        const P=project(v[a]),Q=project(v[b]);
        return [shown?1:0,edge?edge(j,P,Q,shown):seg(P,Q,shown?ink:muted,shown?1.9:1.2,shown?'':'4 3')];
      }));
    };
    return {project,segment,panel,box,dir,eye,s,depth,sorted,center,skeleton};
  };
  const blockWorld=(size,opts={})=>world(cubeCorners(size),opts);
  const solid=(size,opts={})=>blockWorld(size,opts).box(size,O3,opts);
  const spinSurface=(g,degPerDrag=180,i=0)=>drag(i,g,156/degPerDrag);
  const tintFaces=(ids,c=gold)=>j=>ids.includes(j)?c:faceTones[j];
  const simpleEdges=(cam,size,fn,base=O3)=>cam.skeleton(size,base,(j,P,Q,shown)=>fn(j,P,Q,shown)||seg(P,Q,shown?ink:muted,shown?1.9:1.2,shown?'':'4 3'));
  const stack=(layers,opts={})=>{
    const width=layers[0].length,depth=layers.length,high=maxOf(layers.flat());
    const {cap=high,paint=()=>faceTones,touch=null,numbered=false}=opts;
    const cam=blockWorld([width,depth,cap],opts);
    const g=[];
    for(let j=0;j<depth;j++)for(let i=0;i<width;i++){
      const n=layers[j][i],P=[i,j,0];
      const tile=cam.panel([P,[i+1,j,0],[i+1,j+1,0],[i,j+1,0]],ice,'#b9d4d2',1);
      g.push([-999,touch?touch(i,j,tile):tile]);
      for(let k=0;k<n;k++){
        const q=[i,j,k],O=plus3(q,[.5,.5,.5]);
        const skip=[];
        if(layers[j-1]?.[i]>k)skip.push(0);
        if(layers[j]?.[i+1]>k)skip.push(1);
        if(layers[j+1]?.[i]>k)skip.push(2);
        if(layers[j]?.[i-1]>k)skip.push(3);
        if(k+1<n)skip.push(4);
        const cube=cam.box([1,1,1],q,{colours:paint(i,j,k),skip,line:1.15});
        g.push([cam.depth(O),touch?touch(i,j,cube):cube]);
      }
      if(numbered&&n&&cam.dir[4]>.4){
        const O=cam.project([i+.5,j+.5,n]);
        g.push([cam.depth([i+.5,j+.5,n-.5])+.001,txt(O[0],O[1]+4,n,cam.s*.8,ink,12)]);
      }
    }
    return {g:cam.sorted(g),cam};
  };
  const count3=(x,y,z,fn)=>rangeN(z).flatMap(k=>rangeN(y).flatMap(j=>rangeN(x).map(i=>fn(i,j,k))));
  const volume=([u,v,w])=>fmt(u*v*w,5),surface=([u,v,w])=>fmt(2*(u*v+v*w+w*u),5);
  const dimText=size=>size.map(v=>fmt(v,3)).join(' × ');
  const sphere=(O,h,c=teal)=>d(...O,h,c,ink,1.3)+r(9,j=>d(O[0]-h*j*.024,O[1]-h*j*.032,h*(.91-j*.08),'#ffffff1b'))+
    d(O[0]-h*.3,O[1]-h*.34,h*.14,'#f8ffffaa');

  // Orthographic side views. The left object shows the cutting plane at an
  // angle. The companion figure looks straight at the cut, at the same scale.
  const loop=(x,y,r,s,fill,edge=ink,w=1.6)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+w+'"/>';
  const rim=(x,y,r,s=8,fill=mint,c=teal)=>loop(x,y,r,s,fill,c);
  const tube=(x,y,h,r,s=8,skin=sky,cap=mint,stroke=ink)=>{
    const side=p('M'+(x-r)+' '+(y-h)+'V'+y+'A'+r+' '+s+' 0 0 0 '+(x+r)+' '+y+'V'+(y-h)+'Z',skin,stroke,1.7);
    return side+rim(x,y-h,r,s,cap,stroke);
  };
  const coneView=(x,y,h,r,s=8,skin=mint,stroke=ink)=>{
    const d=s*s/h,q=r*Math.sqrt(1-s*s/(h*h));
    return p('M'+(x-q)+' '+(y-d)+'A'+r+' '+s+' 0 1 0 '+(x+q)+' '+(y-d)+'L'+x+' '+(y-h)+'Z',skin,stroke,1.7);
  };
  const stamp=(P,r,c=teal)=>d(...P,r,c+'29',c,2.2);
  const axisLine=(A,B)=>dashed(A,B,ink,1.5);
  const axCut=(P,R,n,c=blue)=>r(n,j=>seg(P,polar(P,R,j*360/n),c,1.4));
  const visibleBox=(cam,s,col=blue)=>cam.box(s,O3,{colours:()=>col+'17',transparent:true,stroke:'#5c848e',line:1.15});
  const zeroAngle=(a)=>((a%360)+360)%360;
  const trueScale=(cam,j,colour=teal,r=4)=>mark(cam.project(j),colour,r);
  const ringModel=(x,y,h,R,v)=>{
    const z=y-h;
    return tube(x,y,h,R,10,sky,sun)+rim(x,z,v,v*10/R,'#456074',ink)+rim(x,z+v*.07,v*.83,v*5/R,'#234350',night);
  };
  move('math.bnu-six-lower-slice-axis','横截面从下到上怎样变化','拖动橙色切面，保持它和圆柱底面平行。右侧始终正对切面观察。',4,1,7,1,v=>{
    const y=118-10*v;
    return [tube(67,118,80,34,9,'#b3dfed88',sky)+rim(67,y,34,9,warm,ochre)+axisLine([67,38],[67,118])+
      arrow([109,78],[129,78])+stamp([173,78],34,ochre)+mark([173,78])+seg([173,78],[207,78],ochre,2)+
      pointer([67,y],10),
      '平行于底面','第 '+v+' 层','半径不变','正视为圆',
      '从第 '+v+' 层切开。左图斜看圆面像椭圆，右图正对截面，可以看到它仍是与底面一样大的圆。'];
  },'圆柱沿轴方向各处粗细相同，平行底面的截面是圆。','层','截面高度');
  move('math.bnu-seven-upper-section','截掉一个小角，数棱上的交点','截面只经过同一顶点发出的三条棱。改变截去部分的大小，观察三个交点。',5,2,8,1,v=>{
    const size=[1,1,1],cam=blockWorld(size,{yaw:33,pitch:25,h:110}),a=v/10,P=[1,0,1],T=[[1-a,0,1],[1,a,1],[1,0,1-a]];
    return [visibleBox(cam,size)+T.map(Q=>cam.segment(P,Q,teal,2.6)).join('')+cam.panel(T,warm,ochre,2.5)+
      T.map(Q=>trueScale(cam,Q,orange,3.9)).join('')+trueScale(cam,P,jade,3.5),
      '一个小角','穿过 3 条棱','连出 3 条边','截面三角形',
      '截点沿三条棱分别移到离顶点 '+v+'/10 条棱长的位置。相邻截点在一个面上连成线段，共有三段围成截面。'];
  },'只穿过该顶点发出的三条棱，截面有三个顶点、三条边。一般截点不必在相同高度。','成','沿各棱截取');
  move('math.bnu-seven-upper-sphere','球的最大截面在哪里','球的直径为 18 厘米。上下拖动左侧横截面，右侧按实际比例显示截面。',0,-8,8,1,v=>{
    const radius=Math.sqrt(81-v*v),O=[69,78],P=[170,78],s=5,Q=[69,78-s*v*cos(14)];
    return [sphere(O,45,blue)+rim(...Q,radius*s,radius*s*sin(14),warm,ochre)+
      axisLine([O[0],34],[O[0],122])+mark(O)+stamp(P,45,grey)+stamp(P,s*radius,ochre)+
      trace(P,addV(P,[s*radius,0]),orange,2.8)+mark(P)+pointer(Q,s*cos(14)),
      '球半径 9 cm','离心 '+Math.abs(v)+' cm','截面半径',number(radius)+' cm',
      v?'切面偏离球心 '+Math.abs(v)+' 厘米，截面半径为'+number(radius)+' 厘米，比过球心的截面小。':'切面经过球心，截面直径等于球的直径，半径为 18÷2＝9 厘米。'];
  },'球心截面是最大圆，题中所求半径为 9 厘米。','厘米','切面相对球心高度');
  inspect('math.bnu-seven-upper-slices','三处横截面怎样比较粗细','从三个已记录的位置选一个看直径。圆面按相同比例绘制，不推断未测部位。',['第一处','第二处','第三处'],k=>{
    const data=[8,11,9],cx=[52,117,186],g=r(3,j=>{
      const P=[cx[j],69],a=2.9*data[j];
      return tap(0,j,d(...P,a,tints[j],j===k?ochre:muted,j===k?2.7:1.5)+d(...P,a*.68,'none',grey,1)+
        d(...P,a*.4,'none',grey,1)+seg([P[0]-a,69],[P[0]+a,69],j===k?orange:ink,2)+txt(P[0],125,data[j]+' cm',55));
    });
    return [g,'直径读数','选中 '+data[k]+' cm',k===0?'三处中最细':k===1?'三处中最粗':'介于两者之间','极差 3 cm',
      '第 '+(k+1)+' 处直径 '+data[k]+' 厘米。只看三个实测读数，最大 11、最小 8，相差 11−8＝3 厘米。'];
  },'比较直径要用整条过圆心的线段，最粗与最细处直径相差 3 厘米。');
  move('math.bnu-seven-upper-boundary','切面移动，四边长度会变吗','沿高度拖动截面，始终与长方体的 8×5 厘米底面平行。右侧看截面原形。',1.5,.5,2.5,.25,v=>{
    const S=[8,5,3],cam=blockWorld(S,{x:81,w:120,h:96}),T=[[0,0,v],[8,0,v],[8,5,v],[0,5,v]],P=cam.project([4,0,v]),
      h=cam.project([4,0,0])[1]-cam.project([4,0,1])[1],U=boxPoints(154,58,64,40);
    return [visibleBox(cam,S)+cam.panel(T,warm,ochre,2.4)+pointer(P,h)+paint(U,teal)+textSide(U,0,8)+textSide(U,3,5,8),
      '平行于底面','高处 '+v+' cm','长 8，宽 5','周长 26 cm',
      '在离底 '+v+' 厘米处切开。截面与底面全等，长 8 厘米、宽 5 厘米。周长为 2×(8＋5)＝26 厘米。'];
  },'3 厘米是长方体的高，不是平行于底面的截面边长。','厘米','截面离底');
  inspect('math.abstract-point-straight-line-plane-from-measured-object','树干在校园图上怎样留下位置','从看树到看简图。比较哪些信息在简化时被保留下来。',['校园','俯视','只标位置'],k=>{
    const places=[[68,78],[165,96]];
    return [b(22,21,194,112,'#dff2df',8)+b(22,109,194,12,warm,1)+b(111,21,12,112,warm,1)+
      places.map(([x,y])=>k===0?tree(x,y,1.15):k===1?d(x,y,22,grass,teal,1.4)+mark([x,y],ink,4):mark([x,y],blue,4)).join(''),
      '两棵树',k===0?'看到树冠':k===1?'俯看中心':'只标中心','位置不变',k===2?'可用两个点':'简化外形',
      ['校园中能看到树冠和树干，记录位置时不一定需要这些细节。','从上往下看，树干中心各标出一个点。','省去树冠和树干粗细，两个点仍能表示两棵树的位置。'][k]];
  },'只需记录位置时，每个树干中心可抽象成一个点。');
  move('math.trace-geometric-dimension-by-moving-point-line-face','笔尖移动，纸上留下什么','拖动笔尖从 P 匀速向 Q 移动。留意已经经过的所有位置。',7,0,10,1,v=>{
    const A=[35,104],B=[195,64],P=mix(A,B,v/10);
    return [b(22,24,197,112,ivory,4,smoke,1)+dashed(A,B)+trace(A,P,blue,2.6)+named(A,'P',0,17)+named(B,'Q',0,17)+
      at(P[0],P[1],p('M0 0L4-13L20-41L28-36L12-9Z',gold,ochre,1.4)+p('M0 0L4-13L12-9Z',ink),.8)+handle(P,16),
      '经过 '+v+'/10',v===0?'停在 P':v===10?'抵达 Q':'沿直线移动',v?'轨迹连续':'起点','终点 Q',
      v===10?'从 P 到 Q，每个中间位置都经过了，合起来正是线段 PQ。':'当前位置到终点还剩全程的 '+(10-v)+'/10。笔尖划过的蓝色部分随它前进而增长。'];
  },'只记录位置，忽略笔划的实际粗细。全过程留下的是一条有两个端点的线段。','份','十份时间已过');
  inspect('math.bnu-seven-upper-outline','从外壳选择展馆模型','比较四种模型，检查有没有平的底、直棱或尖顶。',['圆锥','球','圆柱','棱柱'],k=>{
    return [[coneView(118,115,81,51,13),sphere(centre,51),tube(118,114,73,49,13),solid([1,1,1])][k],
      '比较外形',['一个尖顶','各向弯曲','两端平整','许多条棱'][k],['一个平底','没有平底','两个平底','多个平面'][k],k===1?'像完整皮球':'不符题意',
      ['圆锥有一个平底和一个尖顶。','球面从各方向看都是弯的，表面到球心的距离都相同。','圆柱侧面弯曲，两端却有平面。','棱柱由平面围成，可以看到棱。'][k]];
  },'以完整皮球的外形为参照，合适的立体模型是球。',1);
  inspect('math.bnu-seven-upper-lines','两点之间只画直路这段','两个蓝点标记道路两端。用三种方式连接它们，比较方向和范围。',['圆弧','线段','直线'],k=>{
    const A=[49,78],B=[185,78];
    return [(k===0?p('M49 78Q118 5 185 78','none',teal,3.3):k===1?trace(A,B,teal):lineGuide3D())+mark(A,blue,5)+mark(B,blue,5)+
      txt(49,104,'起点',45)+txt(185,104,'终点',45),
      '两端已知',k?'保持笔直':'中间弯曲',k===2?'超出端点':'只到两端',k===1?'符合直路':'继续比较',
      ['圆弧两端相同，中间弯了。','线段从一个端点到另一个端点，恰好表示这段直路。','整条直线还会向两个方向延伸，超出了已标出的范围。'][k]];
  },'表示有两个端点的一段直路应使用线段。');
  const lineGuide3D=()=>arrow(centre,[20,78])+arrow(centre,[216,78]);


  // The side of a prism joins a base edge to the corresponding edge above.
  const prismView=(n,{lean=0,yaw=25,pitch=25,selected=-1,colour=blue,wireOnly=false,
    vertexMode=0,baseBand='',highlightVertical=false,w=170,h=103,x=118,y=78}={})=>{
    const base=rangeN(n).map(i=>[cos(360*i/n-90),sin(360*i/n-90),0]);
    const lid=base.map(P=>plus3(P,[lean,0,1.55])),cam=world([...base,...lid],{yaw,pitch,w,h,x,y});
    const walls=base.map((P,i)=>[P,base[(i+1)%n],lid[(i+1)%n],lid[i]]);
    const normal=T=>{
      const [a,b,c]=T,[u,v,w]=plus3(b,times3(a,-1)),[x,y,z]=plus3(c,times3(a,-1));
      return [v*z-w*y,w*x-u*z,u*y-v*x];
    };
    const faces=[...walls,lid,base.slice().reverse()];
    const facing=faces.map(q=>cam.depth(normal(q)));
    const edge=(A,B,isSeen,c=ink,sw=1.5)=>cam.segment(A,B,isSeen?c:muted,isSeen?sw:1.1,isSeen?'':'4 3');
    const body=cam.sorted(faces.map((T,i)=>{
      const light=i<n?faceTones[i%4]:i===n?sun:sky;
      return [cam.depth(cam.center(T)),facing[i]>1e-6?
        cam.panel(T,i===selected?colour:light,faceLines,1.6):''];
    }));
    const lines=r(n,j=>{
      const front=facing[j]>1e-6,next=(j+1)%n,prev=(j+n-1)%n;
      return edge(base[j],base[next],front||facing[n+1]>1e-6,baseBand||ink,baseBand?3.1:1.7)+
        edge(lid[j],lid[next],front||facing[n]>1e-6,baseBand||ink,baseBand?3.1:1.7)+
        edge(base[j],lid[j],front||facing[prev]>1e-6,highlightVertical?teal:ink,highlightVertical?3:1.8);
    });
    const markers=vertexMode?lid.map(P=>trueScale(cam,P,blue,3.8)).join('')+
      (vertexMode===2?base.map(P=>trueScale(cam,P,orange,3.8)).join(''):''):'';
    const g=(wireOnly?'':body)+lines+markers;
    return {g,cam,walls,base,lid};
  };
  move('math.prism-edge-count-by-base-correspondence','沿五边形底逐面数侧面','转动模型，让第 1 到第 5 条底边依次朝前。黄色标出这一条边连出的侧面。',1,1,5,1,v=>{
    const {g,cam,base}=prismView(5,{yaw:36+72*(v-1),selected:v-1,colour:gold});
    return [spinSurface(g+cam.segment(base[v-1],base[v%5],red,3.2),5),'五边形的底','第 '+v+' 条边','对应 1 个侧面','共 5 个侧面',
      '正在看第 '+v+' 条底边和正对它的侧面。一条底边对应一块侧面，五条边对应五块侧面。'];
  },'问题只问侧面。上、下两块五边形底面不计入。','条','查看第几条底边');
  inspect('math.identify-parallel-edges-from-a-cuboid-corner','选一条棱，点亮另外三条','切换长、宽、高三个方向。金色是原棱，蓝色是与它平行的棱，虚线表示背面。',['长方向','宽方向','高方向'],k=>{
    const size=[5,3,3],cam=blockWorld(size),selected=[4,5,9][k];
    const g=simpleEdges(cam,size,(i,A,B,visible)=>{
      const axis=i>=8?2:i%2;
      if(axis===k)return seg(A,B,i===selected?orange:blue,i===selected?4.6:3.2,visible?'':'4 3');
      return seg(A,B,smoke,1.6,visible?'':'4 3');
    });
    return [g,'同一方向','一共 4 条','去掉原棱','另有 3 条',
      '沿'+axisCodes[k]+'方向共有四条棱。金色那一条不算在“另外”里面，还剩三条蓝色棱。'];
  },'长方体的 12 条棱分成三组，每组四条互相平行。');
  move('math.bnu-seven-upper-upright','两个底保持不变，侧棱能倾斜吗','横移上底，下底不动。比较侧棱方向和竖直虚线。',2,-3,3,1,v=>{
    const {g,cam,base,lid}=prismView(4,{lean:v/4,yaw:5,pitch:18,highlightVertical:true});
    const P=cam.project(base[0]),Q=cam.project(lid[0]),R=cam.project(plus3(base[0],[0,0,1.55])),s=cam.project([.25,0,0])[0]-cam.project(O3)[0];
    return [g+dashed(P,R,orange,2.3)+sliderPoint(Q,s),'两底相同','平行且全等',v?'侧棱倾斜':'侧棱垂直',v?'斜棱柱':'直棱柱',
      v?'模型仍有两个相同的平行底面，但侧棱偏离垂直方向。':'所有侧棱都与垂直于底面的参考方向重合，得到直棱柱。'];
  },'辨认直棱柱要核实侧棱都垂直于底面，不能仅凭底面形状或颜色判断。','','上底偏移档');
  move('math.bnu-seven-upper-joints','七棱柱的上下两圈顶点','转动七棱柱框架。蓝点和橙点成对出现，虚线处的顶点也要数。',25,-55,125,5,v=>{
    return [spinSurface(prismView(7,{yaw:v,pitch:19,vertexMode:2,wireOnly:true,h:111}).g),
      '七边形底面','上圈 7 个','下圈 7 个','总计 14 个',
      '视角改变，不会改变每圈顶点个数。由七条侧棱连接七对顶点，合计 7＋7＝14 个。'];
  },'棱柱顶点都落在两个底面上，直七棱柱有 2×7＝14 个顶点。','°','观察角度');
  move('math.bnu-seven-upper-frame','六棱柱只算上下底框','每条底边同长。换一种杆长，跟踪两圈底框共需要多少杆材。',4,2,7,1,v=>{
    const {cam,g,base,lid}=prismView(6,{wireOnly:true,yaw:26,baseBand:blue,h:104});
    return [g+r(6,j=>cam.segment(base[j],base[(j+1)%6],teal,2.5,j===2||j===3||j===4?'4 3':''))+
      txt(118,142,'每根 '+v+' cm',110,ink,12),'每圈 6 根','上 '+6*v+' cm','下 '+6*v+' cm','共 '+12*v+' cm',
      '每个六边形底框由 6 根长 '+v+' 厘米的杆组成。两个底框一共用 12 根，合计 '+12*v+' 厘米。'];
  },'每条底边 4 厘米时，上下两圈共 2×6×4＝48 厘米，侧棱不计。','厘米','底边杆长');


  const cubeCard=(opts={})=>solid([1,1,1],opts);
  const cubePrint=(i)=>{
    const S=[1,1,1],cam=blockWorld(S,{x:85,h:100,w:110}),T=faces3[5].map(n=>cubeCorners(S)[n]);
    return (i<2?cam.box(S):cam.skeleton(S))+cam.panel(T,i?'#f69e3840':'none',i?orange:muted,i?3:1.4)+
      (i===2?arrow([150,78],[169,78])+sq(182,40,76,'none',teal,2.7):'');
  };
  phase('math.solid-flat-face-outline-trace','描下来的是物体还是一个面','沿贴纸面的四条边描一圈，再把贴纸面转正来看。',['放在纸上','描四边','看纸面'],k=>{
    return [cubePrint(k)+(k<2?txt(246,83,k?'沿橙色轮廓描':'底面紧贴纸',137,blue):txt(220,134,'正对纸面',128,teal)),
      ['立体有高，紧贴纸面的只有下面一面。','底面有四条边。斜看时形状会受到视角影响。','纸上留下四条等长线段，四个角都是直角，围成一个正方形。'][k]];
  },'描下的是正方体的一个正方形面所围成的轮廓。');
  inspect('math.cylinder-sphere-flat-surface-test','从两端与侧面辨认积木','依次从上、下和侧面看同一件学具。',['上端','下端','侧面'],k=>{
    return [tube(86,116,74,45,12,k===2?warm:sky,k===0?warm:mint)+
      (k===1?rim(86,116,45,12,warm,ochre):'')+arrow([137,78],[151,78])+
      (k===2?b(160,44,55,68,warm,3,ochre,1.7):stamp([188,78],28,ochre)),
      '同一件学具',k===2?'侧面弯曲':'端面平整',k===2?'侧视轮廓矩形':'轮廓为圆','两端一样大',
      ['上端是平的圆面。正对它看，轮廓是圆。','换到另一端，仍是与上端一样大的圆形平面。','弯曲的侧面连接两端，右边是从侧面正对时看到的轮廓。'][k]];
  },'两端是同样大小的圆形平面，侧面弯曲，这件学具是圆柱。');
  actionPair('math.pep1a-object-shape','先忽略颜色，再比较形状','左边是红皮球。逐一换看右边物品，注意有没有平面和棱。',['书本','乒乓球','方积木','圆柱'],k=>{
    return [sphere([93,78],49,red),[
      solid([3,4,.5],{x:267,w:130,h:94,colours:[rose,red,rose,red,red,rose]}),
      sphere([267,78],28,blue),cubeCard({x:267,h:94,colours:[rose,red,rose,red,'#efa293',rose]}),
      tube(267,115,76,41,10,red,rose)][k],
      ['书的封面是平的，外面有棱。颜色接近，外形不同。','两件物品都圆鼓鼓的，没有棱和尖角。虽然大小和颜色不同，整体都是球形。','红色方积木有平面和直棱。','圆柱积木能看到两个平整的端面。'][k]];
  },'与红皮球整体形状最接近的是蓝色乒乓球。');
  actionPair('math.choose-a-block-face-to-stamp-a-shape','换一个印面，印迹会变成什么','左边选平整的一面涂色。右边正对纸面看实心印迹。',['正方体面','圆柱底面','三角形面'],k=>{
    return [[cubeCard({x:93,h:95,colours:tintFaces([4],orange)}),tube(93,115,75,41,12,sky,orange),
      prismView(3,{x:93,h:96}).g][k],
      [sq(229,40,76,teal,'none',0),d(267,77,41,teal),polygon(regular(3,[267,88],49),teal,teal,1)][k],
      ['涂满正方体一个面，印迹是实心正方形。','把圆柱的整个圆形底面涂满，印下带内部的圆。','三角形面印出有三条直边的形状。'][k]];
  },'实心圆需要一整块平的圆面。只描边只能得到圆周。');
  move('math.bnu-two-lower-flat-to-form','两条折线怎样变出桌面和桌腿','拖动折叠角度。中间纸片保持水平，两旁沿橙色边同时向下转。',45,0,90,5,v=>{
    const a=2*cos(v),z=-2*sin(v),T=[[0,0,0],[4,0,0],[4,2,0],[0,2,0]],
      L=[[0,0,0],[0,2,0],[-a,2,z],[-a,0,z]],U=[[4,0,0],[4+a,0,z],[4+a,2,z],[4,2,0]],
      cam=world([[-2,0,0],[6,2,0],[0,0,-2],[4,0,-2]],{yaw:19,pitch:26,w:195,h:111});
    return [cam.panel(L,'#83bfcc',ink,1.5)+cam.panel(T,mint,ink,1.6)+cam.panel(U,sky,ink,1.7)+
      cam.segment(T[0],T[3],orange,3)+cam.segment(T[1],T[2],orange,3),
      '两条折线','分成三部分','折角 '+v+'°',v===90?'两侧竖直':'中间不动',
      '两条橙线是转动的轴。中间一块保留作桌面，两侧转过 '+v+'°。'+(v===90?'此时两块桌腿朝下。':'调到 90° 看侧面如何竖起。')];
  },'两条折线决定从哪里折。单独的点不能标出整条折痕。','°','两端下折角');
  inspect('math.bnu-four-lower-flat-solid','画下的圆和滚动的球','把纸上的圆轮廓与一个立体球重叠，检查观察位置的区别。',['画轮廓','看球面','比较'],k=>{
    return [k===2?d(64,78,36,'none',blue,2.5)+sphere([170,78],36,blue):
      k?sphere(centre,49,blue)+loop(118,78,49,14,'none',paper,1.4):d(118,78,49,'none',blue,3),
      '轮廓与实物',k===0?'纸上是一圈':'球面弯曲',k===1?'有前后厚度':'轮廓是圆',k===2?'实物为球':'',
      ['纸上画下的边界是一条圆周，画面没有表现厚度。','把球身转到侧面看，还有朝向前后和上下的弯曲表面。','两件形状从正面看轮廓相同，只有右边表示一整个立体的球。'][k]];
  },'实际滚动的皮球接近球，纸上的圆只是它的轮廓。');
  inspect('math.test-whether-unit-cubes-form-one-connected-model-by-following-shared-faces','只碰一个角也算相连吗','本题只把整面贴合算作相连。切换两块方砖相接的位置。',['共一点','共一棱','共一面'],k=>{
    const A=[0,0,0],B=[[1,1,1],[1,1,0],[1,0,0]][k],S=[1,1,1],cam=world([...cubeCorners(S,A),...cubeCorners(S,B)],{yaw:24,pitch:22,h:101}),
      M=[1,1,1];
    const face=[[1,0,0],[1,0,1],[1,1,1],[1,1,0]];
    return [cam.box(S,A,{colours:()=>blue+'28',transparent:true})+cam.box(S,B,{colours:()=>teal+'28',transparent:true})+
      [trueScale(cam,M,orange,5),cam.segment([1,1,0],M,orange,4.5),cam.panel(face,orange+'90',ochre,2.3)][k],
      '观察接触处',['一个顶点','一条棱','整个方形面'][k],k===2?'整面贴合':'未贴整面',k===2?'算作相连':'不算相连',
      ['两块砖只在橙点接触，接触处没有一整块面。','一条棱上的接触仍不是整面贴合。','两块砖之间有一个完全重合的正方形面，符合规定。'][k]];
  },'按题定规则，只有一个角相接的两块方砖不算一组。');
  inspect('math.pep6b-surface-family','数平面，不把弯曲的表面算进去','依次查看圆柱、圆锥和球。橙色标记平整的圆面。',['圆柱','圆锥','球','合计'],k=>{
    const barrel=(x,y,s)=>at(x,y,tube(0,29,58,32,8,'#b8dcf27a',warm)+rim(0,29,32,8,warm,ochre),s);
    const cone=(x,y,s)=>at(x,y,coneView(0,33,70,38,9,'#b8dcf299')+rim(0,33,38,9,warm,ochre),s);
    return [[barrel(118,78,1.43),cone(118,78,1.35),sphere(centre,46),barrel(48,78,.8)+cone(119,78,.8)+sphere([191,78],26)][k],
      '平整的面',k===0||k===3?'圆柱 2 个':'',k===1||k===3?'圆锥 1 个':'',k===2||k===3?'球 0 个':'',
      ['一个圆柱有上下两个圆形平面，侧面是弯曲的。','圆锥只有一个平的底面。','球面处处弯曲，没有平面。','两个端面、一个底面，球上没有，合计 2＋1＋0＝3 个。'][k]];
  },'只统计平面，一共 3 个。');
  inspect('math.pep6a-circular-face','饼干盒上哪里是圆形平面','依次查看整个圆柱形盒、侧面的展开图和盒盖的正面。',['完整盒','展开侧面','盒盖正面'],k=>{
    return [[tube(118,117,75,56,13)+tube(118,48,8,58,14,teal,warm),
      b(36,50,164,56,sky,1,blue,1.8)+dashed([46,50],[46,106],teal)+txt(118,82,'侧面展开',116,blue),
      stamp(centre,50,teal)+d(118,78,42,'none',teal,1.2)+d(118,78,5,teal)][k],
      '观察盒子',['有高度','展开成长方形','平整的圆面'][k],k===2?'正对盒盖看':'',k===2?'符合题意':'继续比较',
      ['整个盒子是立体的圆柱，不能用一个圆面表示全部。','沿高剪开并展开侧面，得到的是长方形。','取盒盖平整的顶面，正对它看就是一个圆。'][k]];
  },'题目问盒子上的平面形状，位置在盒盖顶面。');


  move('math.write-the-material-volume-of-a-hollow-cylinder-from-its-inner-and-outer-radii','抽掉中空部分，纸筒还剩多少材料','正对右侧圆环，拖动内沿。外半径 5 厘米、筒长 10 厘米保持不变。',3,1,4.5,.5,v=>{
    const O=[171,78];
    return [ringModel(67,118,78,36,7.2*v)+stamp(O,43,blue)+d(...O,v*8.6,paper,ink,1.5)+
      seg(O,[171+v*8.6,78],orange,3)+mark(O)+sliderPoint([171+v*8.6,78],8.6),
      '材料截面','外圆 25π','内圆 '+v*v+'π','体积 '+(25-v*v)*10+'π',
      '截面是一个圆环，面积 (25−'+v*v+')π 平方厘米。沿筒长 10 厘米累积，材料体积为 '+(25-v*v)*10+'π 立方厘米。'];
  },'题中内半径 3，(5²−3²)×10＝160，只填 π 前面的 160。','厘米','内半径');
  move('math.bnu-seven-upper-combine','推拢方块，哪些面被藏住','拖动第二个正方体靠近第一个。接触后观察接缝与外表面片数。',3,0,6,1,v=>{
    const S=[1,1,1],cam=blockWorld([3,1,1],{yaw:24,pitch:23}),B=[1+v/6,0,0],
      h=cam.project([1/6,0,0])[0]-cam.project(O3)[0],P=cam.project(plus3(B,[1,.5,.5]));
    return [cam.box(S,O3,{colours:tintFaces([1],orange)})+cam.box(S,B)+
      (v?'':dashed(cam.project([1,0,0]),cam.project([1,0,1]),red,2.2))+sliderPoint(P,h),
      '原有 12 片',v?'两块分开':'整面相贴',v?'未遮住':'藏住 2 片',v?'共 12 片':'剩 10 片',
      v?'两块之间还有缝隙，每块各有 6 片小正方形面在外部。':'接触位置左右各藏住 1 片小正方形面，外部还有 6＋6−2＝10 片。'];
  },'数的是所有外露的小正方形面片，背后和下方也要计入。','档','两块间距');
  inspect('math.bnu-seven-upper-corner','靠墙落地，剩哪些面积露在外面','亮色为露出的面。后边、左边和底面分别贴墙或地面，依次读出其余三个面。',['顶面','前面','右面','合计'],k=>{
    const S=[5,3,2],cam=world([[-.4,0,0],[5.8,3,0],[0,3,3.6],[5,3,3.6],[0,0,3.6],[5.8,-.6,0]],{yaw:31,h:113}),
      wall=pts=>cam.panel(pts,'#e4eceb',smoke,1);
    return [wall([[0,-.6,0],[5.8,-.6,0],[5.8,3,0],[0,3,0]])+wall([[0,3,0],[5.8,3,0],[5.8,3,3.6],[0,3,3.6]])+
      wall([[0,-.6,0],[0,3,0],[0,3,3.6],[0,-.6,3.6]])+cam.box(S,O3,{grid:S,colours:j=>k===3?faceTones[j]:j===[4,0,1][k]?gold:ice}),
      '单位 dm²',k===0||k===3?'顶 5×3＝15':'',k===1||k===3?'前 5×2＝10':'',k===2||k===3?'右 3×2＝6':'',
      ['上面没有被遮住，5×3＝15 平方分米。','前面向外，面积是 5×2＝10 平方分米。','右面向外，面积是 3×2＝6 平方分米。','把外露三个面的面积相加，15＋10＋6＝31 平方分米。'][k]];
  },'箱子紧贴两堵墙和地面，另三面不计入露出面积。');
  inspect('math.count-exposed-surfaces-for-a-conical-roof-and-cylindrical-wall-model','把屋顶抬起，找出接合的圆盘','观察圆锥屋顶与圆柱墙体相接处。只计算要覆盖的外面，不铺地。',['抬起屋顶','圆柱墙','圆锥顶','合在一起'],k=>{
    const roofY=k?71:50;
    return [tube(118,122,51,57,10,k===1||k===3?mint:ice,k===0?warm:ice)+
      coneView(118,roofY,k?49:30,57,10,k>=2?warm:ice)+(k===0?rim(118,50,57,10,warm,ochre):''),
      '覆盖外侧',k===0?'两盘接合':'不计公共圆盘',k===1||k===3?'墙体侧面':'',k>=2?'锥顶侧面':'',
      ['两片圆盘在合拢时接触，不属于要覆盖的外面。','圆柱墙只覆盖弯曲的侧面，不计地板。','锥顶也只需覆盖从尖顶到下沿的侧面。','屋顶和墙体合起来，外面只需计圆柱侧面与圆锥侧面。'][k]];
  },'公共圆盘不外露，地面又明确排除，故只取两个侧面。');
  actionPair('math.compare-grid-and-staggered-boxes-using-both-footprint-dimensions-and-enclosed-height','两个封闭箱要比全部六个面','两箱高同为 2。按同一尺度，从上向下、从前和从侧面分别比较。',['长宽面','长高面','宽高面','合计'],k=>{
    const S=[6,4,2],T=[7,2+Math.sqrt(3),2],pairs=[[0,1],[0,2],[1,2]],draw=(V,x,c)=>{
      if(k===3)return solid(V,{x,w:130,h:96,ratio:14,grid:null})+txt(x,134,'总 '+number(surface(V),2),144,c,13);
      const [i,j]=pairs[k],a=V[i],z=V[j];
      return paint(boxPoints(x-8*a,72-8*z,16*a,16*z),c)+txt(x,134,'两面 '+number(2*a*z),143,c,13);
    };
    const h=Math.sqrt(3),n=surface(T);
    return [draw(S,93,blue),draw(T,267,teal),[
      '左箱长宽面合计 48，右箱为 14×(2＋√3)，约 '+fmt(14*(2+h))+'。','两箱高度相同，长高面合计分别为 24、28。',
      '宽高面合计分别为 16 和 4×(2＋√3)。右箱较窄，只比较这里会漏掉别的面。',
      '左箱总表面积 88，右箱总表面积 64＋18√3，约 '+fmt(n)+'。左箱用料更少。'][k]];
  },'封闭箱要比较 2×(长×宽＋长×高＋宽×高)，三组面都要计入。');
  inspect('math.enumerate-cylinder-packing-layers-and-keep-the-vertical-factor-distinct','二十四件放三层，每层怎样排','保持 3 层、每层同样多。换一种底面排法，逐层数每层件数。',['1 × 8','2 × 4','4 × 2'],k=>{
    const [a,z]=[[8,1],[4,2],[2,4]][k];
    return [stack(rangeN(z).map(()=>rangeN(a).map(()=>3)),{paint:(i,j,n)=>rangeN(6).map(()=>tints[n]),yaw:k===2?48:29,h:111,w:185}).g,
      '总共 24 件','等分 3 层',a+' 行 '+z+' 列','每层 8 件',
      '每层 '+a+'×'+z+'＝8 件，3 层正好 24 件。改变每层摆法，每层件数仍为 8。'];
  },'先把 24 件平均分成 3 层，每层 24÷3＝8 件，再找 8 的因数对。');
  move('math.test-allowed-rectangular-product-orientations-before-optimizing-a-packing-grid','固定竖直方向，逐层增加箱高','每件商品长、宽、高为 2、3、5 厘米，始终让长 5 厘米的边竖直。',3,1,5,1,v=>{
    const S=[2,3,5*v],cam=blockWorld(S,{x:110,h:111,w:145}),A=cam.project([2,0,0]),B=cam.project([2,0,5*v]);
    return [cam.box(S,O3,{grid:[1,1,v],paperGrid:ink})+cam.segment([2,0,0],[2,0,5*v],orange,3.5)+
      repeatedTicks(A,B,v)+txt(B[0]+42,(B[1]+A[1])/2+5,5*v+' cm',74,ochre),
      '竖直边 5 cm','放 '+v+' 层','5 × '+v,'箱高 '+5*v+' cm',
      '一层占 5 厘米，叠 '+v+' 层，高度相加得 '+v*5+' 厘米。图中按箱高调整观察比例。'];
  },'按规定方向包装，2 和 3 是水平边，不参与箱高。3 层高 15 厘米。','层','叠放层数');
  move('math.compare-packaging-material-mass-by-area-thickness-and-material-density','纸板厚度换单位，面积变体积','总面积 200 平方厘米，密度 0.5 克每立方厘米。改变板厚，图中厚度方向放大 10 倍。',1,.5,4,.5,v=>{
    const S=[20,10,v],cam=blockWorld(S,{yaw:29,w:181,h:100}),thickness=v/10;
    return [cam.box(S)+cam.segment([20,0,0],[20,0,v],orange,4)+txt(118,135,'橙色厚度放大 10 倍',190,ochre,13),
      v+' mm',thickness+' cm','体积 '+20*v+' cm³','质量 '+10*v+' g',
      '厚度先除以 10 变成 '+thickness+' 厘米。体积 200×'+thickness+'＝'+20*v+' 立方厘米，乘密度得到 '+10*v+' 克。'];
  },'题中厚 1 毫米即 0.1 厘米。忽略接缝，质量为 200×0.1×0.5＝10 克。','毫米','板厚');


  // Number-line positions are continuous. Labels distinguish an exact
  // decimal from a rounded display, even when two marks look coincident.
  const axisLab=(lo,hi,step,options={})=>{
    const {x=36,w=164,y=82,format=n=>fmt(n,6),height=5,text=true,labels=null}=options;
    const s=w/(hi-lo),pos=v=>x+(v-lo)*s,point=(v,t=y)=>[pos(v),t];
    const values=labels||rangeN(Math.floor((hi-lo)/step+1e-7)+1).map(i=>fmt(lo+i*step,8));
    const g=arrow([x-13,y],[x+w+13,y],ink)+values.map(v=>l(pos(v),y-height,pos(v),y+height,ink,1.3)+
      (text?txt(pos(v),y+height+17,format(v),w/values.length+7,ink,12):'')).join('');
    const stem=(v,c=orange,Y=y-23,h=4)=>l(pos(v),Y,pos(v),y,c,2.3)+mark(point(v),c,h);
    return {g,pos,point,s,stem};
  };
  const fixed=(x,k)=>x.toFixed(k);
  const root2=n=>Math.sqrt(n);
  const abs=x=>Math.abs(x);
  const lineLink=(A,B,c=blue,y=null)=>trace(y?[A[0],y]:A,y?[B[0],y]:B,c,3.5);
  const typed=(x,y,txtValue,c=ink,w=151,size=14)=>txt(x,y,txtValue,w,c,size);
  const posSquare=(n,w=104,x=117,y=78)=>{
    const h=w/n;
    return tileGrid(n,n,(a,b,j,k,t,s)=>sq(a,b,s,k%2===0&&t%2===0?sky:ice,muted,.67),h,x-w/2,y-w/2);
  };
  const squareOverlay=(edge,goal,cap)=>{
    const w=99/cap,x=65,y=128;
    return sq(x,y-w*edge,w*edge,mint,teal,1.7)+dottedPath(boxPoints(x,y-w*goal,w*goal,w*goal),ochre)+
      sliderPoint([x+edge*w,y],w);
  };
  const rootInterval=(n,lo,hi,step=1)=>{
    const a=axisLab(lo,hi,step),q=root2(n);
    return a.g+a.stem(q,teal,55)+typed(a.pos(q),43,'√'+n,teal,52);
  };
  const rootPairKeys=(id,title,prompt,a,b,lo,hi,x,step,why,transform=v=>v)=>move(id,title,prompt,x,lo,hi,step,v=>{
    const n=transform(v),limit=Math.max(abs(lo),abs(hi),b),{g,s,point,stem}=axisLab(-limit,limit,limit/2),
      value=a*a;
    return [g+stem(-a,blue,55)+stem(a,teal,55)+sliderPoint(point(v,81),s)+txt(118,36,'目标平方 '+value,180),
      'x＝'+v,'x²＝'+fmt(n*n),n*n===value?'符合方程':'未达到目标','两个位置 ±'+a,
      '当前位置 '+v+'，平方为 '+fmt(n*n)+'。'+(n*n===value?'另一个满足条件的数在原点的另一侧。':'把点移到任一固定标记处。')];
  },why,'','候选值 x');
  const mathBoxes=(cells,y=74,w=194,x=118,h=34)=>{
    const extra=5,space=(w+extra)/cells.length;
    return cells.map(([s,col=ice,txtCol=ink],i)=>tile(x-w/2+i*space,y-h/2,space-extra,h,s,col,txtCol,14)).join('');
  };
  const squareCells=(T,z=1,c=blue)=>{
    const [A,B,C,D]=T;
    return paint(T,c)+r(z-1,i=>{
      const k=(i+1)/z;return seg(mix(A,B,k),mix(D,C,k),c,1)+seg(mix(A,D,k),mix(B,C,k),c,1);
    });
  };
  const rootScale=(n,a,g)=>({small:root2(n),width:a,geometry:g});
  const unitBar=(v,goal,y=88,scale=9,x=29,col=teal)=>{
    const end=x+scale*v;
    return rectBar(x,y,goal*scale,13,ice)+rectBar(x,y,v*scale,13,col)+dashed([x+scale*goal,y-8],[x+scale*goal,y+22],ochre)+sliderPoint([end,y+6],scale);
  };
  const rectBar=(x,y,w,h,col)=>b(x,y,w,h,col,4);
  const trialGrid=(v,step=8,goal=null)=>{
    const T=tileGrid(v,v,null,step,38,129-v*step);
    return T.g+(goal?dottedPath(boxPoints(38,129-step*goal,goal*step,goal*step),ochre):'')+sliderPoint(T.P[2],step);
  };
  move('math.principal-square-root','让方格数正好等于 81','拉动正方形右下角，寻找能排出 81 个单位格的边长。',8,5,11,1,v=>{
    return [trialGrid(v,9.5,9),'每行 '+v+' 格','共 '+v+' 行','面积 '+v*v,v===9?'正好 81':v<9?'还差 '+(81-v*v):'多了 '+(v*v-81),
      '当前正方形的面积为 '+v+'×'+v+'＝'+v*v+'。'+(v===9?'边长为 9，恰好盖住虚线范围。':'调节到面积为 81 的位置。')];
  },'√81 表示 81 的算术平方根。9²＝81 且 9 非负，所以取 9。','','每边格数');
  move('math.sqrt-of-square-absolute-value','先平方再开方，负号会回来吗','左右拖动 x。橙点标原数，蓝点标开算术平方根后的数。',-12,-12,12,1,v=>{
    const {g,s,point}=axisLab(-12,12,6,{y:91});
    return [g+seg(point(0,54),point(abs(v),54),blue,3)+mark(point(abs(v),54),blue,5.5)+dashed(point(abs(v),54),point(abs(v)))+
      sliderPoint(point(v),s)+typed(118,35,'√(x²)＝|x|',blue),
      'x＝'+v,'x²＝'+v*v,'√'+v*v+'＝'+abs(v),v<0?'结果取相反数':'结果等于 x',
      '平方后得到 '+v*v+'，再开算术平方根得到 '+abs(v)+'。'+(v<0?'原数为负，回到的是它的绝对值。':'原数非负，两点的横坐标相同。')];
  },'当 x＝−12 时，√((−12)²)＝√144＝12。','','原数 x');
  move('math.real-cube-root-unique-and-signed','负数的立方怎样回到负数','从数轴选一个数，用等长格表示三个相同的因数。格数表示绝对值，颜色标出符号。',-7,-10,2,1,v=>{
    const {g,s,point}=axisLab(-10,2,3,{y:113}),n=abs(v);
    return [g+sliderPoint(point(v),s)+(n?solid([n,n,n],{x:117,y:61,h:74,w:139,grid:[n,n,n],colours:()=>v<0?red:teal}):mark([118,60])),
      '选中 '+v,'格子 '+n**3,'立方 '+v**3,v===-8?'达到 −512':'目标 −512',
      '三个相同因数相乘，'+v+' 的立方为 '+v**3+'。'+(v<0?'三个负因数的积为负，图中格数只表示绝对值。':'非负数的立方不能得到负数。')];
  },'实数范围内立方根唯一。(−8)³＝−512，所以 ∛(−512)＝−8。','','候选立方根');
  move('math.scale-from-area-or-volume-matching-root','从板面面积反推实际边长','每小格代表 1 平方厘米。拖动边界，比较板面与面积 196 的虚线方框。',13,10,16,1,v=>{
    return [trialGrid(v,6.5,14),'边长 '+v+' cm','面积 '+v*v+' cm²','目标 196 cm²',v===14?'恰好重合':'面积差 '+abs(196-v*v),
      '正方形边长为 '+v+' 厘米时，面积是 '+v*v+' 平方厘米。'+(v===14?'面积符合条件。':'还需调整边长。')];
  },'14²＝196。木板的边长为正，因此选 14 厘米。','厘米','木板边长');
  move('math.sqrt-bounds-by-squaring-positive-endpoints','用两个整平方夹住 54','拖动左整数 n，橙色区间的另一个端点总是 n＋1。看 √54 落在哪里。',6,5,8,1,v=>{
    const a=axisLab(5,9,1),z=root2(54);
    return [a.g+seg(a.point(v,70),a.point(v+1,70),orange,5)+a.stem(z,teal,51)+txt(a.pos(z),39,'√54',55,jade)+sliderPoint(a.point(v),a.s),
      '相邻整数',v+'²＝'+v*v,(v+1)+'²＝'+(v+1)**2,v===7?'夹住 54':'区间未夹住',
      '当前比较 '+v*v+' 和 '+(v+1)**2+'。'+(v===7?'49＜54＜64，故 7＜√54＜8。':'54 不在这两个平方之间。')];
  },'在非负数中，平方越大原数越大。7²＜54＜8²，因此选 7 和 8。','','左端整数');
  move('math.cube-root-bounds-with-negative-endpoints','负数的立方区间会反向吗','拖动左端点，比较相邻两个负整数的立方。',-3,-5,-2,1,v=>{
    const a=axisLab(-5,-1,1),z=Math.cbrt(-40);
    return [a.g+seg(a.point(v,70),a.point(v+1,70),orange,5)+a.stem(z,teal,51)+txt(a.pos(z),39,'∛(−40)',71,jade)+sliderPoint(a.point(v),a.s),
      '相邻立方','('+v+')³＝'+v**3,'('+(v+1)+')³＝'+(v+1)**3,v===-4?'夹住 −40':'未夹住 −40',
      '在负数范围内立方仍随原数增大而增大。'+(v===-4?'−64＜−40＜−27，所以 −4＜∛(−40)＜−3。':'当前立方区间没有夹住 −40。')];
  },'检查端点 (−4)³＝−64，(−3)³＝−27，选 −4 与 −3 之间。','','左端整数');
  const decimalStrip=(digits,n,active=0)=>{
    const str=String(digits),a=[...str],dot=a.indexOf('.'),step=Math.min(21,190/a.length),x=118-step*a.length/2;
    return a.map((s,j)=>tile(x+j*step,52,step,34,s,j===dot+n?sky:j===dot+n+1?warm:ice,ink,15)).join('')+
      txt(118,114,'蓝格保留，橙格判断进位',181,jade,13);
  };
  move('math.root-calculator-input-and-round-at-end','计算器读数如何保留两位小数','移动保留位，橙格始终标出紧随其后的数字。',2,1,5,1,v=>{
    const s='6.08276253',n=+s[v+2],value=fixed(root2(37),v);
    return [decimalStrip(s,v),'保留 '+v+' 位','后一位 '+n,n>=5?'向前进一':'不进位','≈ '+value,
      '√37 的显示值为 '+s+'。保留 '+v+' 位小数，下一位是 '+n+'，'+(n>=5?'进一':'舍去')+'，记作 √37≈'+value+'。'];
  },'保留两位时，第三位是 2，写作 √37≈6.08。不能把近似值写成精确等式。','位','保留小数');
  inspect('math.test-a-rectangle-cut-against-a-square-side','纸张面积够，两个方向都放得下吗','原纸为 10×10 厘米。纸片与纸边平行，逐一尝试四种尺寸。',['12 × 6','15 × 4','9 × 8','11 × 5'],k=>{
    const [w,h]=[[12,6],[15,4],[9,8],[11,5]][k],P=boxPoints(41,129-h*10,w*10,h*10);
    return [sq(41,29,100,sky,blue,2)+paint(P,k===2?teal:red)+dashed([141,26],[141,136],blue)+textSide(P,0,w+' cm'),
      '纸边 10 cm','长 '+w+' cm','宽 '+h+' cm',w>10?'超出 '+(w-10)+' cm':'完整放入',
      '面积 100 的正方形边长为 10。'+(w>10?'长 '+w+' 超过 10，平行裁剪时即使换方向也放不下。':'9 和 8 都不超过 10，可以完整裁出。')];
  },'同时比较长和宽，四个方案中只有 9×8 厘米符合。');
  move('math.restore-shifted-unknown-after-taking-both-roots','从 −3 出发，两边各走 4','令 x＋3 表示 x 与 −3 的有向差。沿数轴移动 x，寻找两个解。',-4,-8,2,1,v=>{
    const a=axisLab(-8,2,2,{y:91}),u=v+3;
    return [a.g+a.stem(-3,ink,54)+a.stem(-7,blue,60)+a.stem(1,blue,60)+lineLink(a.point(-3),a.point(v),orange,68)+
      sliderPoint(a.point(v),a.s)+typed(118,35,'到 −3 的距离 '+abs(u)),
      'x＝'+v,'x＋3＝'+u,'平方 '+u*u,abs(u)===4?'满足原方程':'未达到 16',
      '当前 x＋3＝'+u+'，平方为 '+u*u+'。'+(abs(u)===4?'此时 x＝'+v+' 是方程的'+(v<0?'较小':'较大')+'解。':'把点移到距 −3 四格的位置。')];
  },'x＋3＝±4，因此 x＝1 或 −7，较小的解为 −7。','','x');
  move('math.normalize-square-roots-of-fractions-and-terminating-decimals','把九格放到二十五格里','整个正方形边长为 1，横竖各分 5 份。拖动高亮小方阵的边界。',3,1,5,1,v=>{
    const s=20;
    return [tileGrid(5,5,null,s,66,28).g+squareCells(boxPoints(66,128-v*s,v*s,v*s),v,teal)+sliderPoint([66+v*s,128],s),
      '整图 25 格','涂色 '+v*v+' 格','面积 '+fraction(v*v,25),'边长 '+fraction(v,5),
      '边长占 '+v+'/5，涂色方阵共 '+v*v+' 格，面积为 '+v*v+'/25。'+(v===3?'所以 √(9/25)＝3/5。':'调到 9 个小格再读边长。')];
  },'平方根必须取非负值，√9÷√25＝3/5。','格','每边涂色');


  move('math.derive-a-square-root-scale-ratio-by-cancelling-the-common-model-factor','高度放大四倍，半径为什么只变两倍','理想公式 r＝C√h，保持 C 固定。调节塔高，右图对照圆形范围的半径。',4,1,9,1,v=>{
    const h=11.5*v;
    return [b(33,128-h,21,h,blue,2)+b(22,128,43,5,ink,2)+pointer([43.5,128-h],11.5)+
      stamp([154,78],17*root2(v))+d(154,78,17,'none',blue,2)+trace([154,78],[154+17*root2(v),78],orange,3)+mark([154,78]),
      '同一个 C','高度 '+v+' 倍','半径 √'+v+' 倍','约 '+fmt(root2(v),3)+' 倍',
      '半径倍率等于高度倍率的算术平方根。高度为原来的 '+v+' 倍，半径为原来的'+number(root2(v),3)+' 倍。'];
  },'原题高度变为 4 倍，r 新÷r 原＝√4＝2。','倍','高度倍率');
  move('math.recover-current-magnitude-by-taking-the-square-root-of-a-heating-model','从平方量反求电流大小','只按题设公式进行数值模拟。固定 R＝2 欧、t＝1 秒，比较公式值与 18 焦耳。',2,0,5,.5,v=>{
    const q=2*v*v;
    return [typed(118,36,'Q＝I²×2×1')+txt(40,69,'题设',43)+txt(40,112,'模拟',43)+
      levelBar(69,58,141,13,18,50,blue)+levelBar(69,101,141,13,q,50,teal)+dashed([119.76,48],[119.76,123],ochre)+
      txt(118,134,'目标 18 焦耳',161,blue,12),
      'I＝'+v+' A','I²＝'+v*v,'Q＝'+q+' J',q===18?'符合题设':'与题设不同',
      '电流大小取 '+v+' 安时，公式给出 '+q+' 焦耳。'+(q===18?'这里求的是大小，取非负解。':'找到公式值等于 18 的非负数。')];
  },'I²＝18÷(2×1)＝9，电流大小为 3 安。','安','公式中的 I');
  inspect('math.locate-concentric-boundaries-that-divide-a-disk-into-equal-areas','半径不同的三圈如何等面积','半径为 12 厘米。逐一选中内圆、中环和外环，比较各部分面积。',['内圆','中环','外环'],k=>{
    const R=54,g=[2,1,0].map(j=>d(...centre,R*root2((j+1)/3),j===k?warm:tints[j],j===k?ochre:teal,1.4)).join('');
    return [g+mark(centre)+seg(centre,orb(0,54),blue,1.5),
      '总面积 144π','外界面积 '+(48*(k+1))+'π','内界面积 '+48*k+'π','都占 1/3',
      '外轮廓围成 '+48*(k+1)+'π 平方厘米，去掉里面的 '+48*k+'π 平方厘米，这一部分占总面积 48π÷144π＝1/3。'];
  },'三部分面积相等，最里层圆也占 1/3。三个区域沿半径方向并非等宽。');
  move('math.choose-the-smallest-integer-multiplier-that-makes-a-radicand-a-square','给 45 补齐平方因子','45＝3²×5。尝试不同正整数 n，将 45n 和相邻整数的平方比较。',3,1,9,1,v=>{
    const n=45*v,a=Math.floor(root2(n)),b=a+1;
    return [typed(118,41,'45 × '+v+' ＝ '+n)+mathBoxes([[a+'²',sky],[a*a===n?'＝':'＜',ice],[n,sun],['＜',ice],[b+'²',mint]],74)+
      typed(118,122,a*a===n?'正好拼成平方数':'还没有拼成平方数',jade),
      'n＝'+v,a+'²＝'+a*a,b+'²＝'+b*b,a*a===n?'整数根 '+a:'非整数根',
      '45×'+v+'＝'+n+'。'+(a*a===n?'这个数是 '+a+' 的平方。':'它在 '+a+' 和 '+b+' 的平方之间。')];
  },'45＝3²×5，因子 5 少一份，n 至少要含有因子 5。取最小的 5 时，√225＝15。','','正整数 n');
  move('math.prove-a-square-root-number-pattern-by-completing-the-next-integer-square','添两条边带和一个小角','从 n×n 方阵开始，边长各添 1。观察需要补多少个小格。',49,43,52,1,v=>{
    const w=92,s=w/v;
    return [sq(43,39,w,sky,blue,1.5)+b(43,39-s,w,s,teal,0)+b(135,39,s,w,teal,0)+sq(135,39-s,s,orange,orange,.5)+
      txt(89,87,v+'²',68,blue)+dashed([135+s,39-s],[181,39])+dashed([135+s,39],[181,86])+
      tile(167,43,45,32,'＋1',warm,ochre,13)+txt(119,25,'上、右各添 '+v,173,jade),
      '原边 '+v,'新增 '+(2*v+1),'新边 '+(v+1),'新面积 '+(v+1)**2,
      '上方和右侧各添 '+v+' 格，右上小角再补 1 格，一共增加 '+(2*v+1)+' 格。'+(v===49?'正好补足题中的 99。':'比较这一增量与 99。')];
  },'49²＋99＝49²＋2×49＋1＝50²，算术平方根为 50。','','原边 n');
  move('math.recover-lengths-from-area-when-dimensions-share-a-ratio-factor','长宽比固定，面积怎样随 k 变','长边分 4 个 k，短边分 3 个 k。拖动右边，观察十二个小正方形。',2,1,4,.5,v=>{
    const d=9*v;
    return [tileGrid(4,3,(x,y,j)=>sq(x,y,d,j%2?sky:mint,teal,1.2),d,37,132-3*d).g+
      sliderPoint([37+4*d,132],36)+txt(37+2*d,124-3*d,'4k',42),
      '共 12 块','长 '+4*v,'宽 '+3*v,'面积 '+12*v*v,
      '单块边长为 '+v+'，面积为 '+v*v+'。共 4×3 个小方块，总面积为 '+12*v*v+'。'];
  },'每格面积 k²，共十二格，所以 S＝4k×3k＝12k²。','','k');
  move('math.compute-a-leftover-square-area-by-expanding-the-sum-of-cutout-sides','大方形里还少哪两块','示例中 u＋v 恒为 10。拖动分点，让两块小正方形大小一起变化。',4,2,8,1,v=>{
    const a=10*v,z=100-a;
    return [tile(68,28,a,a,'u²',sky)+tile(68+a,28,z,a,'uv',sun)+tile(68,28+a,a,z,'uv',sun)+tile(68+a,28+a,z,z,'v²',mint)+
      sliderPoint([68+a,28],10),'u＝'+v+'，v＝'+(10-v),'小方 '+(v*v+(10-v)**2),'两带 '+2*v*(10-v),'总面积 100',
      '大正方形的面积为 (u＋v)²。只算两块小正方形，会少算两个面积为 '+v*(10-v)+' 的长方形。'];
  },'拼出的整边长为 u＋v，面积 (u＋v)²＝u²＋2uv＋v²。','','u 长度');
  inspect('math.combine-signed-cardinal-legs-before-computing-a-straight-return-distance','往东再往西，净移动怎样抵消','以出发点为原点，向右为东、向上为北。按顺序查看三段行程。',['东 11','再北 8','再西 5'],k=>{
    const {g,map}=axes(-.5,12,-.6,9),P=[[0,0],[11,0],[11,8],[6,8]],Q=P.map(map),[x,y]=P[k+1];
    return [g+r(k+1,j=>arrow(Q[j],Q[j+1],shades[j]))+dashed(map([x,0]),Q[k+1])+mark(Q[k+1],orange,4),
      '起点 (0,0)','向东 '+x+' 米','向北 '+y+' 米','终点 '+xy([x,y]),
      ['第一段只向东，横向净移动 11 米。','第二段向北，横向仍为 11 米。','最后向西 5 米，抵消先前的 5 米。横向净向东 6 米，竖向净向北 8 米。'][k]];
  },'净移动需要区分方向。横向 11−5＝6 米，纵向为 8 米。');
  move('math.generate-integer-right-triangle-triples-from-a-difference-of-squares-identity','用参数造出一组勾股数','改变整数 m，将 2m、m²−1、m²＋1 分别放在三角形边上。',4,2,7,1,v=>{
    const a=v*2,z=v*v-1,h=v*v+1,T=dimView([[0,0],[z,0],[0,a]],142,82);
    return [paint(T)+rightCorner(T,0)+textSide(T,0,z)+textSide(T,1,h)+textSide(T,2,a),
      'm＝'+v,'2m＝'+a,'m²−1＝'+z,'m²＋1＝'+h,
      '三条边为 '+a+'、'+z+'、'+h+'。验算 '+a+'²＋'+z+'²＝'+h*h+'，与 '+h+'² 相等。'];
  },'m＝4 时，2m＝8，m²＝16，从而得到 8、15、17。','','整数 m');
  move('math.derive-the-golden-rectangle-ratio-from-removing-a-square-and-preserving-shape','把黄金矩形的长宽比倒过来','固定长为 1，拖动底边改变短边。比较宽÷长和长÷宽。',.618,.58,.66,.001,v=>{
    const Q=boxPoints(40,27,156,156*v);
    return [paint(Q)+sliderPoint(mix(Q[2],Q[3]),156,0,true)+txt(118,20,1,44)+txt(118,71,'宽 '+v,111),
      '按给定近似值','宽÷长 '+v,'长÷宽','约 '+fmt(1/v,3),
      '交换两边的顺序，比值要取倒数。1÷'+v+'≈'+fmt(1/v,3)+'，长比宽大，结果应大于 1。'];
  },'题中用 0.618 估算，1÷0.618≈1.618。','','宽与长的比值');
  inspect('math.bnu-eight-upper-gridtest','把三个距离平方画回方格','每格边长 1，用示例点 (0,0)、(3,1)、(−2,6)。切换边，核对长度平方。',['短边','另一边','最长边','合计'],k=>{
    const {grid,map}=axes(-3,4,-1,7,false),T=[[0,0],[3,1],[-2,6]].map(map),j=[0,2,1][k];
    return [grid+paint(T)+(k===3?rightCorner(T,0,orange,10):highlightSide(T,j))+T.map(Q=>mark(Q)).join(''),
      '距离平方',k===0||k===3?'3²＋1²＝10':'',k===1||k===3?'2²＋6²＝40':'',k>1?'5²＋5²＝50':'',
      ['横跨 3 格，竖跨 1 格，平方和为 10。','横跨 2 格，竖跨 6 格，平方和为 40。','另两点横向和竖向都差 5 格，平方和为 50。','10＋40＝50。由勾股定理逆定理，前两边所夹的角为直角。'][k]];
  },'三角形内角和为 180°，有一个直角后就不会再有另一个直角。');
  move('math.bnu-eight-upper-nested','从 x 走到它的绝对值有多远','拖动原数 x，观察橙色距离与原点的关系。',-11,-12,12,1,v=>{
    const a=axisLab(-12,12,6),z=abs(v);
    return [a.g+a.stem(z,blue,50)+lineLink(a.point(v),a.point(z),orange,55)+dashed(a.point(v,55),a.point(v))+
      sliderPoint(a.point(v),a.s)+typed(118,35,'|x|−x＝'+(z-v)),
      'x＝'+v,'√(x²)＝'+z,'绝对值减原数','差 '+(z-v),
      '算术平方根取非负数，当前值为 '+z+'。它减去原数 '+v+'，差为 '+(z-v)+'。'];
  },'x＝−11 时，√(x²)＝11，比 −11 大 11−(−11)＝22。','','x');
  inspect('math.bnu-eight-upper-pair','负数、零、正数各有几个实平方根','切换被开方数。蓝点表示所有平方后得到该数的实数。',['−1','0','16','一起看'],k=>{
    const a=axisLab(-5,5,2,{labels:[-4,-2,0,2,4]}),roots=[[],[0],[-4,4],[-4,0,4]][k];
    return [a.g+roots.map(v=>a.stem(v,blue,53)+txt(a.pos(v),39,v,26,blue)).join(''),
      '实平方根',k===0||k===3?'−1 无':'',k===1||k===3?'0 有 1 个':'',k>=2?'16 有 2 个':'',
      ['任何实数的平方都不小于零，找不到平方后为 −1 的实数。','0 的平方等于 0，正负零只是同一个数。','4 与 −4 的平方都为 16。','共找到 −4、0、4 三个不同的实数。'][k]];
  },'分别求全部实平方根，个数为 0＋1＋2＝3。');


  move('math.bnu-eight-upper-cube','用一层小方块反推正方体棱长','每个单位小方块体积为 1 立方厘米。改变每条棱上的块数，按层数整体。',6,4,9,1,v=>{
    return [solid([v,v,v],{grid:[v,v,v],ratio:7.2,yaw:27,pitch:22}),
      '棱长 '+v+' cm','每层 '+v*v+' 块','共 '+v+' 层',v**3+' cm³',
      '一个方向 '+v+' 块，每层 '+v+'×'+v+'＝'+v*v+' 块。叠 '+v+' 层，总体积 '+v**3+' 立方厘米。'+(v===7?'与题设相同。':'目标为 343。')];
  },'棱长取正，7³＝343，所以棱长为 7 厘米。','厘米','棱长');
  move('math.bnu-eight-upper-sign','十分位小数的立方怎样读','沿数轴选一个十分位小数。三个相同因数相乘，观察小数点的位置与符号。',-.2,-.5,.5,.1,v=>{
    const a=axisLab(-.5,.5,.25,{y:107}),z=fmt(v*v*v,5);
    return [a.g+sliderPoint(a.point(v),a.s)+mathBoxes([[v,sky],[v,sky],[v,sky]],42)+typed(118,80,'三个因数相乘得 '+z),
      'x＝'+v,'x²＝'+fmt(v*v),'x³＝'+z,v===-.2?'达到 −0.008':'继续比较',
      '先将 '+v+' 平方得到 '+fmt(v*v)+'，再乘 '+v+' 得 '+z+'。'+(v<0?'结果仍为负。':'未得到负数。')];
  },'0.2 的立方是 0.008，所以 −0.008 的立方根是 −0.2。','','候选立方根');
  move('math.bnu-eight-upper-scale','看体积 64 倍是怎样堆出来的','蓝色小方块为 1 份体积。把大正方体的三个方向同时放大。',4,1,5,1,v=>{
    const s=13.1,opt={y:77,ratio:s,yaw:29};
    return [solid([1,1,1],{...opt,x:43,colours:()=>blue})+solid([v,v,v],{...opt,x:146,grid:[v,v,v]})+
      txt(43,114,'1 份',43,blue,13),'棱长 '+v+' 倍','底面积 '+v*v+' 倍','层数 '+v+' 倍','体积 '+v**3+' 倍',
      '每条棱上可排 '+v+' 个小方块，一共 '+v+'×'+v+'×'+v+'＝'+v**3+' 份。'+(v===4?'与题意相符。':'目标是 64 份。')];
  },'实际长度取正，4³＝64，棱长比为 4∶1。','倍','棱长倍率');
  inspect('math.bnu-eight-upper-compare','把最接近 −4 的三处放大看','上方看全轴，下方放大 −4 附近。换选数字，看它在数轴上的相对位置。',['−√17','−4','−√15','0'],k=>{
    const a=axisLab(-5,0,1,{y:39}),z=axisLab(-4.2,-3.8,.2,{y:107}),v=[-root2(17),-4,-root2(15),0],draw=(axis,n)=>r(n,j=>mark(axis.point(v[j]),j===k?orange:blue,j===k?5:3));
    return [a.g+draw(a,4)+z.g+draw(z,3)+dashed(a.point(-4.2,48),z.point(-4.2,90))+dashed(a.point(-3.8,48),z.point(-3.8,90)),
      '当前选中',['−√17','−4','−√15','0'][k],number(v[k],3),k===0?'最靠左':k===3?'最靠右':'比较左右',
      ['17 大于 16，所以 −√17 小于 −4，是最靠左的点。','−4 位于两个负根式之间。','15 小于 16，故 −√15 在 −4 的右侧。','0 在其他三个负数的右边，未落入放大窗口。'][k]];
  },'从左到右为 −√17、−4、−√15、0。');
  move('math.bnu-eight-upper-locker','从立方米换回正方体的棱长','以分米为方格棱长。调节每条棱上的格数，将米、厘米与体积对照。',2,1,5,1,v=>{
    const s=11.8;
    return [solid([v,v,v],{grid:[v,v,v],ratio:s})+typed(118,141,'每小格棱长 1 分米',jade,180,12),
      '边长 '+v+' dm','＝'+v/10+' m','＝'+10*v+' cm','体积 '+v**3/1000+' m³',
      '边长 '+v/10+' 米，立方得到 '+v**3/1000+' 立方米。'+(v===2?'恰为 0.008 立方米，边长为 20 厘米。':'比较题设体积 0.008 立方米。')];
  },'先求棱长 ∛0.008＝0.2 米，再换为 20 厘米。','分米','外棱长');
  rootPairKeys('math.square-root-pair-versus-length','平方得 64 的两个位置','把金点拖到两个蓝绿标记上，比较正数与负数的平方。',8,10,-10,10,6,1,
    '8²＝64，(−8)² 也等于 64。方程有两个实根 8 和 −8。');
  inspect('math.nested-arithmetic-square-root','题目要求开几次平方根','按题目的次序，每一步都选非负的算术平方根。',['原数 81','先算 √81','再开一次'],k=>{
    const v=[81,9,3][k];
    return [mathBoxes([['81',k===0?sun:sky],[k?'9':'？',k===1?sun:ice],[k===2?'3':'？',k===2?sun:ice]],64)+
      arrow([53,95],[117,95])+arrow([118,95],[182,95])+txt(118,124,'每次取算术平方根',161),
      '第 '+k+' 步','当前 '+v,k?'前一步 '+v*v:'',k===2?'到达结果':'还要继续',
      ['起点是 81，原式中的根号和题目中的算术平方根需要分别处理。','第一步得到 √81＝9。还要求 9 的算术平方根。','第二步 √9＝3，取非负值。'][k]];
  },'要求的是 √(√81)，即 √9＝3。');
  move('math.cube-cavity-wall-from-volume','空腔内宽与外宽相差几层壁','空腔保持正方体，体积 125。拖动外侧，保持左右壁同厚。',7,6,10,.5,v=>{
    const side=(v-5)/2;
    return [b(118-9*v,37,18*v,82,warm,3,ochre,1.4)+b(73,37,90,82,ice,0,teal,1.7)+txt(118,79,'内宽 5',77)+
      txt(118,25,'外宽 '+v,114)+sliderPoint([118+9*v,78],9),
      '内棱 ∛125','外宽 '+v,'两壁共 '+(v-5),'单侧 '+side+' cm',
      '只看横向宽度，空腔内棱为 5 厘米。外宽减去 5 还剩 '+(v-5)+' 厘米，左右平均分，每侧 '+side+' 厘米。'];
  },'盒子外宽 7 厘米，单侧壁厚为 (7−5)÷2＝1 厘米。','厘米','盒子外宽');
  move('math.nearby-roots-same-rounded-display','接近的两个根式会写成同一个小数吗','调节保留位数，比较两行读数的下一位。蓝格保留，橙格用来决定进位。',3,2,5,1,v=>{
    const vals=['3.16227766','3.16243543'],z=vals.map(n=>fixed(+n,v));
    return [vals.map((digits,j)=>[...digits].map((x,i)=>tile(23+i*19,32+j*59,19,29,x,i===v+1?sky:i===v+2?warm:ice)).join('')).join(''),
      '保留 '+v+' 位','≈ '+z[0],'≈ '+z[1],z[0]===z[1]?'近似值相同':'近似值不同',
      '上行 √10，下行 √10.001。下一位分别为 '+vals[0][v+2]+'、'+vals[1][v+2]+'。两数保留 '+v+' 位后记作 '+z[0]+' 与 '+z[1]+'。'];
  },'要求精确到 0.001，第四位为 2 和 4，都不进位。两数都约为 3.162，原数并不相等。','位','保留小数');
  move('math.squared-deviation-loses-direction','测得偏短或偏长，偏差大小怎样记','标准长 8 厘米。左右拖动测量端点，观察差值和偏差大小。',7.6,7,9,.1,v=>{
    const a=axisLab(7,9,.5),delta=fmt(v-8,1);
    return [a.g+a.stem(8,blue,39)+lineLink(a.point(v),a.point(8),teal,57)+sliderPoint(a.point(v),a.s)+
      txt(a.pos(8),30,'标准 8',50,blue,13),
      '实测 '+v,'原差 '+delta,'平方 '+fmt(delta**2),'偏差 '+abs(delta),
      '实测减标准得 '+delta+' 厘米。平方再开算术平方根，得到非负的偏差大小 '+abs(delta)+' 厘米。'];
  },'√[(7.6−8)²]＝√0.16＝0.4 厘米。','厘米','实测长度');
  move('math.construct-the-best-sight-point-on-a-line-crossing-a-goal-extension-by-a-length-product','视角沿训练路线怎样变化','从交点 Q 沿斜线拖动观察点。A、B 在 Q 同侧，QA＝4、QB＝9。比较相邻位置的视角。',6,2,10,.25,v=>{
    const Q=[42,118],A=[106,118],B=[186,118],P=polar(Q,16*v,-36),O=intersection(mix(A,B),addV(mix(A,B),[0,1]),P,polar(P,1,54));
    return [l(24,118,217,118,ink,2)+seg(polar(Q,19,144),polar(Q,168,-36),muted)+trace(A,B,teal,4)+
      (v===6?d(...O,distance(O,P),'none',grey,1.6)+dashed(O,P)+squareMark(Q,P,O,7):'')+
      wire([A,P,B],blue,2.25)+ang(A,P,B,orange,19)+named(A,'A',0,13)+named(B,'B',0,13)+named(Q,'Q',0,13)+
      sliderPoint(P,16*cos(36)),
      '距离 Q 为 '+v,'视角约 '+fmt(measure(A,P,B),1)+'°','距离² '+fmt(v**2,4),v===6?'切点候选':'比较相邻位置',
      '观察点距 Q 为 '+v+'，视角约 '+fmt(measure(A,P,B),2)+'°。'+(v===6?'过 A、B 的圆在观察点与路线相切，6²＝4×9。':'试试让距离平方等于 QA×QB。')];
  },'切线长的平方等于割线两段之积，故所求候选位置距 Q 为 √(4×9)＝6。图中沿球门同侧的路线比较。','','与 Q 的距离');
  travel('math.recover-two-perimeters-from-an-area-ratio-and-a-combined-length-constraint','面积比和周长比能照抄吗','用相似的正方形示范。调节左图边长，比较方格个数和外沿长度。','左图边长',2,5,3,v=>{
    const sqr=(x,n,c)=>squareCells(boxPoints(x-10*n,73-10*n,n*20,n*20),n,c)+txt(x,136,'周长 '+4*n,126,c);
    return [twoPanels(sqr(93,v,blue),sqr(267,4,teal)),'面积比 '+v*v+'∶16，边长比 '+v+'∶4。周长比 '+v*4+'∶16，与边长比相同。',
      '相似图形的周长比等于对应边长比。面积比为 9∶16 时取正平方根，得到 3∶4。'];
  });


  const fractionCard=(s,q,why,c=blue)=>{
    return tile(29,26,180,34,s,ice,c,18)+arrow([118,65],[118,84],muted)+tile(29,90,180,39,q,why?mint:sun,ink,15);
  };
  inspect('math.irrational-number-membership','能不能写成两个整数的比','分别打开三个数的表示方法。不要只看它带不带根号或小数点。',['0.125','3/7','√2'],k=>{
    const s=['0.125','3/7','√2'][k],q=['125/1000＝1/8','分子 3，分母 7','无法写成整数比'][k];
    return [fractionCard(s,q,k!==2),'分类标准','整数作分子','非零整数分母',k===2?'无理数':'有理数',
      ['0.125 是有限小数，可以化为 1/8。','3 和 7 都是整数，7 非零，3/7 已经是有理数的写法。','若 √2＝a/b 是最简分数，则 a²＝2b²，a 必为偶数。再代入可得 b 也为偶数，和最简矛盾。'][k]];
  },'不能表示为两个整数之比的实数是无理数，三个数中只有 √2。');
  inspect('math.rational-integers-fractions-and-zero','从有理数中找出整数','切换三个数，用整数刻度检查它们是否恰落在整数位置。',['4','0','−3/8'],k=>{
    const a=axisLab(-1,4,1),v=[4,0,-3/8][k];
    return [a.g+a.stem(v,teal,43)+r(6,j=>d(a.pos(j-1),82,2,ink))+txt(118,32,'当前 '+['4','0','−3/8'][k],174),
      '都是有理数','4 是整数','0 是整数','−3/8 不是',
      ['4 是正整数。','0 既非正数也非负数，仍是整数。','−3/8 位于 −1 与 0 之间，没有落在整数刻度上。'][k]];
  },'整数有 4 和 0，共两个。');
  const repeatingRows=(d,n,k)=>{
    const str=String(d).padStart(n,'0'),a=Array.from({length:6},(_,j)=>str[j%n]),z=10**n;
    const row=(y,v,h)=>tile(22,y,39,32,v,sky)+tile(62,y,33,32,h,sun)+r(6,j=>tile(96+j*18,y,18,32,a[j],k===2?mint:ice,ink,14))+txt(212,y+21,'…',15);
    return (k?row(26,z+'x',str+'.'):'')+row(62,'x','0.')+(k===2?l(96,27,204,93,red,2)+l(96,93,204,27,red,2)+
      txt(118,123,(z-1)+'x＝'+str,154,jade):txt(118,123,'右侧无限重复',171,ink,13));
  };
  inspect('math.repeating-decimal-align-period-and-subtract-equation','把循环尾部对齐再相减','先写 x，再把小数点右移一位，检查两行小数部分。',['原数 x','乘 10','相减'],k=>{
    return [repeatingRows(4,1,k),'循环节 4',k?'小数部分相同':'每一位都为 4',k===2?'10x−x＝4':'',k===2?'9x＝4':'',
      ['x＝0.444…，循环节有一位。','10x＝4.444…，小数部分和 x 完全相同。','两行相减，重复尾部全部抵消。10x−x＝4−0，所以 9x＝4。'][k]];
  },'因为无限循环部分能精确对齐，不需要截断近似。');
  move('math.order-negative-and-positive-radicals-by-sign','先比较平方，再关于零点翻转','让根号里的数在 16 两边改变。上排看正数，下排看相反数。',19,12,20,1,v=>{
    const a=axisLab(3.4,4.6,.4,{y:47,labels:[3.5,4,4.5]}),z=axisLab(-4.6,-3.4,.4,{y:106,labels:[-4.5,-4,-3.5]}),q=root2(v);
    return [a.g+z.g+a.stem(4,blue,28)+a.stem(q,orange,28)+z.stem(-4,blue,87)+z.stem(-q,orange,87),
      '与 4 比较',v+' '+rel(v,16)+' 16','√'+v+' '+rel(q,4)+' 4','−√'+v+' '+rel(-q,-4)+' −4',
      '4²＝16。根号中的 '+v+rel(v,16)+'16，所以上排 √'+v+rel(q,4)+'4。取相反数后，−√'+v+rel(-q,-4)+'−4。'];
  },'19＞16，√19＞4，故 −√19＜−4。','','被开方数');
  move('math.use-unbounded-digit-gaps-to-rule-out-a-repeating-decimal-tail','任何假设的循环节都能找到反例','把假定的循环节长度设为 p。查看规则中一段连续 p 个 0 的部分，再找后面的 7。',4,1,8,1,v=>{
    const n=v+2,s=180/n,x=118-90;
    return [r(n,j=>tile(x+j*s,57,s,36,j&&j<n-1?0:7,j&&j<n-1?sky:sun))+
      l(x+s,44,x+s*(n-1),44,blue,2.7)+txt(118,31,'连续 '+v+' 个 0',164,blue)+txt(118,123,'再往后还有更多的 7',180,jade,13),
      '假定周期 '+v,'若只含 0','以后再无 7','与规则矛盾',
      '假设尾部按 '+v+' 位重复。规则允许在足够靠后的地方找到至少 '+v+' 个连续的 0。覆盖完整一周期后就会永远是 0，却又必须出现 7。'];
  },'7 无限次出现且中间的连续零段越来越长，任何固定循环节都会发生矛盾。','位','假定循环节长度');
  inspect('math.bound-a-radical-sum-or-difference-using-directed-endpoint-arithmetic','两个正区间相加，端点怎样配','先看两个根式的界，再把两个下界和两个上界分别相加。',['√5','√2','相加'],k=>{
    const lo=[2.2,1.4,3.6][k],hi=[2.3,1.5,3.8][k],v=[root2(5),root2(2),root2(5)+root2(2)][k],a=axisLab(lo,hi,hi-lo);
    return [a.g+trace(a.point(lo),a.point(hi),teal,4)+d(...a.point(lo),4,paper,ink,1.5)+d(...a.point(hi),4,paper,ink,1.5)+
      a.stem(v,orange,54)+txt(a.pos(v),40,['√5','√2','√5＋√2'][k],91,ochre),
      '开区间','下界 '+lo,'上界 '+hi,'两端不取',
      ['√5 大于 2.2，小于 2.3。','√2 大于 1.4，小于 1.5。','两个下界相加为 2.2＋1.4＝3.6，两个上界相加为 2.3＋1.5＝3.8。'][k]];
  },'严格不等式相加，得 3.6＜√5＋√2＜3.8。');
  move('math.fit-two-square-blanks-side-by-side-with-length-and-width-constraints','沿板长并排，板宽也够吗','面积 9 和 16 的两片分别占 3、4 厘米。板长固定为 7，调节板宽。',3,2,6,1,v=>{
    const T=boxPoints(45,129-17*v,119,17*v);
    return [paint(T)+sq(45,78,51,teal+'50',teal,1.7)+sq(96,61,68,orange+'47',ochre,1.7)+
      txt(70,107,'9',30)+txt(130,101,'16',34)+dashed(T[0],T[1],blue,2.2)+pointer(T[1],17),
      '长 3＋4＝7','板宽 '+v+' cm',v<4?'有部分越界':v===4?'恰好够用':'还有余宽','最少宽 4 cm',
      '大正方形每边 4 厘米，决定板的最小宽度。'+(v<4?'纸片超出板面。':v===4?'两片可以并排放下，宽度正好。':'还可缩小板宽 '+(v-4)+' 厘米。')];
  },'边与板边平行时，所需最少长度为 3＋4＝7 厘米，宽度为 4 厘米。','厘米','板宽');
  inspect('math.trace-a-function-defined-by-rational-and-irrational-inputs','有根号就输出零吗','按约定，输入有理数输出 1，输入无理数输出 0。先尝试化简根式。',['输入 √4','输入 √2'],k=>{
    return [tile(25,57,51,42,k?'√2':'√4',sky)+arrow([77,78],[93,78])+tile(94,57,61,42,k?'无理数':'有理数',mint)+
      arrow([156,78],[172,78])+tile(173,57,42,42,k?0:1,sun),'输入分类','有理数 → 1','无理数 → 0','输出 '+(1-k),
      k?'√2 无法写成两个整数的比，所以输出 0。':'√4＝2，2 是整数也是有理数，所以输出 1。'];
  },'按顺序输入 √4、√2，输出依次为 1、0。');
  move('math.bnu-eight-upper-tiles','在两个整边方块之间定位面积 7','橙色轮廓的正方形面积为 7。改变蓝色正方形的整数边长，找最大的能放入者。',2,1,4,1,v=>{
    const q=root2(7);
    return [squareOverlay(v,q,4),'整数边长 '+v,'面积 '+v*v,'目标面积 7',v===2?'再大就超出':v>2?'已超出':'还能变大',
      '边长为 '+v+' 时面积 '+v*v+'，与 7 比较。'+(v===2?'下一整数 3 的平方是 9，因此边长在 2 和 3 之间。':'找夹住 7 的两相邻整数平方。')];
  },'4＜7＜9，所以 2＜√7＜3，整数部分为 2。','','蓝色边长');
  move('math.bnu-eight-upper-narrow','先定十分位，不做四舍五入','移动长度为 0.1 的小区间。令 √3 落在两端之间，直接读十分位。',1.6,1.5,1.9,.1,v=>{
    const a=axisLab(1.5,2,.1),z=fmt(v+.1,1),q=root2(3);
    return [a.g+lineLink(a.point(v),a.point(z),orange,66)+a.stem(q,teal,47)+typed(a.pos(q),33,'√3',teal,41)+sliderPoint(a.point(v),a.s),
      v+' 到 '+z,'左平方 '+fmt(v*v),'右平方 '+fmt(z*z),v===1.7?'夹住 3':'未找到',
      '检查 '+v+'²＝'+fmt(v*v)+' 和 '+z+'²＝'+fmt(z*z)+'。'+(v===1.7?'3 在中间，小数点后第一位是 7。':'这两端的平方没有夹住 3。')];
  },'2.89＜3＜3.24，推出 1.7＜√3＜1.8，十分位是 7。','','区间左端');
  inspect('math.bnu-eight-upper-loop','循环的 27 能写成分数吗','循环节有两位，将小数点向右移动两位。观察小数尾部。',['原数','乘 100','相减化简'],k=>{
    return [repeatingRows(27,2,k),'x＝0.2727…','循环节 27',k?'100x＝27＋x':'',k===2?'x＝3/11':'',
      ['小数尾部一直按 27 重复。','100x＝27.272727…，小数部分正是 x。','相减得到 99x＝27，所以 x＝27/99＝3/11，这是有理数。'][k]];
  },'无限循环小数可写成两个整数的比，属于有理数。');
  move('math.bnu-eight-upper-check','6.7 的平方离 45 有多远','调整小数，先把小数放大十倍成整数再平方，注意积应缩小百倍。',6.7,6.5,6.9,.1,v=>{
    const n=Math.round(10*v),q=n*n/100,a=axisLab(42,48,2,{y:96});
    return [a.g+a.stem(45,blue,64)+a.stem(q,orange,75)+txt(118,37,n+'²＝'+n*n,173),
      v+'²','＝'+n*n+'÷100','＝'+q,'与 45 比 '+rel(q,45),
      n+'²＝'+n*n+'。小数边长是整数边长的十分之一，面积变成百分之一，'+v+'²＝'+q+'。'];
  },'67²＝4489，所以 6.7²＝44.89。它小于 45，因此 6.7＜√45。','','小数');
  inspect('math.bnu-eight-upper-recount','先化简，再数无理数','点选一个数，查看它能否写成有理数。',['−√36','√11','零','−π'],k=>{
    const a=['−√36','√11','0','−π'],s=['−6','非平方整数的根','0/1','π 的相反数'];
    return [fractionCard(a[k],s[k],k%2===0),k%2?'无理数':'有理数','化简再分类','无理数有','√11 和 −π',
      ['−√36＝−6，是整数。','11 不是完全平方数，√11 不能表示为整数比。','零可写成 0/1，是有理数。','π 是无理数，取相反数后仍为无理数。'][k]];
  },'这四个数中，无理数有 √11、−π，合计 2 个。');
  move('math.bracket-positive-root-by-decimal-search','在数轴上保留正根区间','方程 x²＝10。拖动区间左端，每次保留宽 0.1，检查平方是否跨过 10。',3,2.9,3.2,.1,v=>{
    const a=axisLab(2.9,3.3,.1),q=root2(10),z=fmt(v+.1,1);
    return [a.g+trace(a.point(v,72),a.point(z,72),orange,5)+a.stem(q,blue,51)+typed(a.pos(q),37,'√10',blue,54)+sliderPoint(a.point(v),a.s),
      '右端 '+z,v+'²＝'+fmt(v*v),z+'²＝'+fmt(z*z),v===3.1?'正根在内':'不能保留',
      '正数平方后仍按原顺序排列。两端平方分别是 '+fmt(v*v)+' 和 '+fmt(z*z)+'，'+(v===3.1?'它们之间有 10。':'两者都在 10 的同一侧。')];
  },'9.61＜10＜10.24，正根落在 3.1 和 3.2 之间。','','左端点');


  // Track domains on the number line before taking real square roots.
  const realRoot=(id,title,name,a,c,start,lo,hi,step,why,zeroTask=false,integer=false)=>{
    const base=-c/a;
    move(id,title,'把金点拖到不同的 x。蓝段是允许的范围，实心点表示边界也可以取。',start,lo,hi,step,x=>{
      const u=fmt(a*x+c,5),d=axisLab(lo,hi,(hi-lo)/4,{y:92}),value=u<0?'没有实数值':number(root2(u));
      return [d.g+arrow(d.point(base,67),d.point(hi,67),teal)+mark(d.point(base,67),teal,5)+
        sliderPoint(d.point(x),d.s)+typed(118,39,name+'＝'+u),
        'x＝'+x,'根号内 '+u,u<0?'实数范围无值':'根式 '+value,u===0?'边界可取':'x≥'+base,
        u<0?'被开方数为 '+u+'，负数没有实平方根。':u===0?'被开方数为 0，根式值为 0。'+(integer?'这是允许的最小整数。':zeroTask?'这正是要找的解。':'这个边界也属于定义域。'):
          '根式有非负实数值，当前为'+value+'。'+(zeroTask?'要让结果为 0，还须让根号内恰好为 0。':'')];
    },why,'','x');
  };
  const labelBand=(s,k=0,y=32)=>tile(23,y,190,29,s,[ice,sky,mint,sun][k],ink,15);
  const algebraWalk=(steps,k,col=blue)=>{
    const y=steps.length===3?21:29;
    return steps.map((s,j)=>tile(31,y+j*40,176,34,s,k===j?sky:ice,k===j?col:ink,15)).join('');
  };
  const areaSquares=(n,x=118,y=78,cap=6,u=15,col=teal)=>{
    const w=u*n;
    return squareCells(boxPoints(x-w/2,y-w/2,w,w),n,col);
  };
  const unitBlocks=(n,z=0,token='',m=n)=>{
    const w=Math.min(32,180/m),x=118-w*m/2;
    return r(m,i=>tile(x+i*w,63,w,28,i<n?token:'',i<n?i<z?sky:mint:ice))+
      (n<m?dashed([x+n*w,49],[x+n*w,105],orange,2.2):'');
  };
  move('math.sqrt-two-irrational-reduced-fraction-parity','把整数的平方每两个配成一组','调整 p，正方形格数表示 p²。每对相邻格同色，观察有没有落单的一格。',5,1,9,1,v=>{
    const cols=rangeN(v*v),step=11;
    return [tileGrid(v,v,(x,y,j)=>sq(x,y,step,j===v*v-1&&v%2?warm:tints[Math.floor(j/2)%2],ink,.8),step).g,
      'p＝'+v,'p²＝'+v*v,'两格一组','余 '+v*v%2+' 格',
      v%2?'p 为奇数，平方后有一格落单。一般地 (2k＋1)²＝4k(k＋1)＋1，除以 2 余 1。':'p 为偶数，平方后没有落单格。即使 p＝2，平方也已经是偶数。'];
  },'若 p² 是偶数，就排除了 p 为奇数的可能，因此 p 为偶数。对负整数结论相同，因为平方不变。','','正整数示例 p');
  move('math.identify-the-radicand-from-the-scope-of-the-radical-sign','先算根号内的整体，再乘外面的 3','改变 x，追踪 2x、2x＋1 和最后乘 3 的次序。',4,0,8,1,v=>{
    const n=2*v+1;
    return [txt(46,65,'3 ×',49,blue,18)+tile(92,34,114,43,'2x ＋ 1',mint,jade,17)+wire([[67,58],[76,58],[84,80],[94,26],[210,26]],ink,2.4)+
      txt(118,116,'3 × √'+n,169),
      'x＝'+v,'2x＝'+2*v,'2x＋1＝'+n,'结果 '+number(3*root2(n)),
      '被开方数是绿色区域 2x＋1，代入后为 '+n+'。最后才把 √'+n+' 乘以根号外的 3。'];
  },'横线覆盖整个 2x＋1。3 在根号外，1 在根号内。','','x');
  realRoot('math.solve-nonnegative-radicand-conditions-for-a-linear-expression','根号内什么时候不再是负数','2x−6',2,-6,2,1,5,.5,'2x−6≥0。两边加 6 再除以正数 2，不等号方向不变，所以 x≥3。');
  move('math.intersect-nonnegative-conditions-from-multiple-radicals','两个根式同时有意义的交集','在同一数轴上拖动 x。上轨要求 x−1 非负，下轨要求 5−x 非负。',3,-1,7,.5,v=>{
    const a=axisLab(-1,7,2,{y:105}),z=5-v,n=v-1;
    return [a.g+arrow(a.point(1,35),a.point(7,35),blue)+mark(a.point(1,35),blue,4)+
      arrow(a.point(5,61),a.point(-1,61),teal)+mark(a.point(5,61),teal,4)+trace(a.point(1,83),a.point(5,83),orange,4)+
      dashed(a.point(v,23),a.point(v))+sliderPoint(a.point(v),a.s),
      'x＝'+v,'x−1＝'+n,'5−x＝'+z,n>=0&&z>=0?'两式都可取值':'有一项越界',
      n<0?'第一项被开方数为负。':z<0?'第二项被开方数为负。':'两个条件同时满足。'+(n*z?'根式之和为'+number(root2(n)+root2(z))+'。':'即便其中一个根号内为零，式子仍有意义。')];
  },'要求 x≥1 且 x≤5，取公共部分得 1≤x≤5。','','x');
  realRoot('math.use-the-zero-sum-of-nonnegative-radicals-and-squares','根式能取值与根式等于零','x−4',1,-4,5,2,6,.5,'√(x−4)＝0 要求 x−4＝0，只有 x＝4。',true);
  move('math.combine-radical-products-only-when-both-real-radicands-are-nonnegative','两条根式长度乘出多少面积','蓝色小正方形的边长为 √3。增加并排数量，看长边何时等于 √12。',2,1,4,1,v=>{
    const s=42,x=118-v*s/2;
    return [r(v,i=>tile(x+s*i,58,s,s,3,tints[i%2]))+txt(118,40,'长 '+v+'√3',124)+
      txt(118,122,'宽 √3',115),'每块面积 3','长边平方 '+3*v*v,'长 √'+3*v*v,'总面积 '+3*v,
      '长方形面积等于 '+v+' 个面积为 3 的正方形之和。'+(v===2?'长边为 2√3＝√12，因此 √3×√12＝6。':'调到长边的平方为 12。')];
  },'两个被开方数都非负。√3×√12＝√36＝6。','块','正方形数量');
  move('math.apply-the-radical-quotient-rule-with-strictly-positive-divisor','√50 的边上能排下几个 √2','每个小正方形面积为 2。改变每行个数，观察大正方形面积。',5,2,7,1,v=>{
    return [areaSquares(v,118,78,7,14),'小格面积 2','整图面积 '+2*v*v,'边长 √'+2*v*v,'边长比 '+v,
      '总面积 '+v+'²×2＝'+2*v*v+'，边长是 √2 的 '+v+' 倍。'+(v===5?'此时边长是 √50，商为 5。':'找出面积等于 50 的方阵。')];
  },'√2 非零，商可以合入同一个根号，√(50÷2)＝√25＝5。','格','每行格数');
  inspect('math.extract-the-largest-perfect-square-factor-from-an-integer-radicand','提取最大的平方因子','把同一块面积为 72 的正方形按不同行列分组，看看每格面积。',['2 行','3 行','6 行'],k=>{
    const n=[2,3,6][k],v=72/n**2;
    return [areaSquares(n,118,78,6,96/n),'总面积 72','共 '+n*n+' 格','每格面积 '+v,'边长 '+n+'√'+v,
      '大正方形边长＝'+n+'×√'+v+'。'+(k===2?'每格面积 2 已经没有大于 1 的平方因子。':'根号内还可以继续提取平方因子。')];
  },'72＝36×2。√72＝6√2，3√8 虽然相等，还能继续化简。');
  move('math.extract-a-variable-square-factor-with-its-absolute-value','从根号里提出 x²，别忘了绝对值','移动 x 到负数、零和正数，比较 x√3 与 √(3x²)。',-3,-5,5,1,v=>{
    const a=axisLab(-5,5,2.5),q=abs(v);
    return [a.g+a.stem(q,blue,56)+sliderPoint(a.point(v),a.s)+txt(118,35,'根式一定非负',171),
      'x＝'+v,'3x²＝'+3*v*v,'|x|＝'+q,'根式 '+q+'√3',
      v<0?'x√3 为负，不能作为算术平方根。应取 |x|√3＝'+q+'√3。':'x 非负时，x 和 |x| 一样，根式为 '+q+'√3。'];
  },'对所有实数，√(3x²)＝√3×√(x²)＝|x|√3。','','x');
  move('math.move-a-nonnegative-coefficient-into-a-single-square-root','根号外的 4 进根号时要变多少','每个小方格的面积是 3。沿两边同时增加方格，看面积倍率。',4,1,6,1,v=>{
    return [areaSquares(v,118,78,6,17),'小格边 √3','总边 '+v+'√3','面积倍率 '+v*v,'总边 √'+3*v*v,
      '边长是小格的 '+v+' 倍，面积是 '+v*v+' 倍。'+v+'√3＝√('+v*v+'×3)＝√'+3*v*v+'。'];
  },'系数为非负数。4√3＝√(4²×3)＝√48。','格','每边格数');
  move('math.compare-scaled-positive-radicals-by-squaring-their-full-values','两个很接近的根式怎样比较','左边为 2√n，右边为 3√3。两者都为正，比较对应正方形的面积。',7,5,9,1,v=>{
    const h=4*v,z=27,scale=15;
    return [squareCells(boxPoints(65-scale*root2(h)/2,119-scale*root2(h),scale*root2(h),scale*root2(h)),2,blue)+
      squareCells(boxPoints(170-scale*root2(z)/2,119-scale*root2(z),scale*root2(z),scale*root2(z)),3,teal)+
      txt(65,136,'2√'+v,82,blue)+txt(170,136,'3√3',82,teal),
      '同为正数','左平方 '+h,'右平方 27',h+' '+rel(h,z)+' 27',
      '两个正方形的面积分别为 '+h+' 和 27。比较正边长可得 2√'+v+rel(h,z)+'3√3。'];
  },'原题 28＞27，所以 2√7＞3√3。','','左边的 n');
  inspect('math.audit-simplest-quadratic-radical-form-with-both-radicand-checks','最简根式要检查哪些条件','切换被开方数，检查分母与可提取的平方因子。',['√7','√28','√(7/3)'],k=>{
    return [algebraWalk([['√7','√28','√(7/3)'][k],['7 是质数','28＝4×7','7/3＝21/9'][k],['√7','2√7','√21 / 3'][k]],k),
      '检查根号内',k===2?'仍含分母':'已为整数',k===1?'含平方因子 4':'',k?'还要化简':'已最简',
      ['7 没有大于 1 的完全平方因子，也不含分母。','28 含有 4，√28＝2√7。','把分子分母同乘 3，√(21/9)＝√21/3，消去根号里的分母。'][k]];
  },'给出的三项中，只有 √7 已经是最简根式。');
  inspect('math.combine-like-radicals-after-reducing-each-radicand','把两段都改用 √5 作单位','先看每个根式能拆成几个相同单位，再把两段首尾相接。',['√45','√20','相加'],k=>{
    const a=[3,2,5][k];
    return [unitBlocks(a,k===1?0:3,'√5',5)+typed(118,40,['√(9×5)','√(4×5)','3√5＋2√5'][k]),
      '单位 √5',k===1?'':'蓝色 3 段',k?'绿色 2 段':'','共 '+a+'√5',
      ['45＝9×5，所以 √45＝3√5。','20＝4×5，所以 √20＝2√5。','两段都能用 √5 作单位，共有 3＋2＝5 段。'][k]];
  },'√45＋√20＝5√5。相加时先化简再合并同类根式。');
  inspect('math.multiply-explicit-coefficients-and-radicands-in-monomial-root-products','符号、系数和根式分开相乘','先配对系数，再配对两个根式。最后把三步合并。',['看系数','看根式','合并'],k=>{
    return [algebraWalk(['2 × (−4) ＝ −8','√3 × √6 ＝ √18','−8 × 3√2 ＝ −24√2'],k),
      '乘法各部分','符号为负',k?'√18＝3√2':'',k===2?'−24√2':'',
      ['把系数 2 与 −4 放在一起，得到 −8。','根式乘积 √(3×6)＝√18，再提出平方因子 9。','根号外的系数 −8 还要乘以 3，结果 −24√2。'][k]];
  },'正数乘负数得负数。化简时保留负号，不能把系数 −8 丢掉。');
  inspect('math.distribute-a-radical-monomial-across-a-sum-or-difference','把根式乘进括号的两项','矩形高为 √3，底由 √3 和 √5 两段接成。选中要计算的面积。',['第一项','第二项','合计'],k=>{
    const a=42*root2(3),z=42*root2(5),x=33;
    return [tile(x,40,a,a,'3',k===1?ice:sky)+tile(x+a,40,z,a,'√15',k===0?ice:mint)+
      txt(x+a/2,131,'√3',61)+txt(x+a+z/2,131,'√5',64),
      '高为 √3',k!==1?'√3×√3＝3':'',k?'√3×√5＝√15':'',k===2?'3＋√15':'',
      ['左边是边长 √3 的正方形，面积为 3。','右边长方形两边为 √3 和 √5，面积为 √15。','分配律把两块面积相加，结果是 3＋√15。'][k]];
  },'√3 必须乘括号里的每一项。3 与 √15 不能继续合并成一个根式。');
  move('math.apply-difference-of-squares-to-conjugate-radical-pairs','用同一个平方差看两根式的和与差','大正方形面积为 11，小方块面积为 n。改变 n，观察余下的两条带。',6,2,9,1,v=>{
    const a=99,z=a*root2(v/11),delta=a-z;
    return [sq(67,28,a,ice,ink,1)+sq(67,28,z,rose,red,1.3)+b(67+z,28,delta,a,sky,0,blue,1)+b(67,28+z,z,delta,mint,0,teal,1)+
      txt(67+z/2,32+z/2,v,32,red),
      '平方差','大面积 11','去掉 '+v,'余 '+(11-v),
      '蓝、绿两块宽都为 √11−√'+v+'，两长相加为 √11＋√'+v+'。合起来的面积为 11−'+v+'＝'+(11-v)+'。'];
  },'取 n＝6，(√11＋√6)(√11−√6)＝11−6＝5。','','小方块面积 n');
  inspect('math.evaluate-mixed-radical-expressions-in-order-with-exact-intermediates','除号先管到哪里','原式 √18÷√2＋√8。不移动除号，按运算顺序标出每一步。',['先除','化简 √8','相加'],k=>{
    return [algebraWalk(['√18 ÷ √2 ＝ 3','√8 ＝ 2√2','3 ＋ 2√2'],k),'分清两项','商为 3',k?'第二项 2√2':'',k===2?'不能再并项':'',
      ['先算 √18÷√2＝√9＝3，除号不包括后面的加数。','第二项没有参加除法，单独化简为 2√2。','整数部分和根式部分分别保留，结果为 3＋2√2。'][k]];
  },'没有括号时先乘除后加减。√8 不在被除数内。');
  inspect('math.divide-a-sum-of-radical-terms-by-a-common-nonzero-radical','整个分子一起除以 √2','分子是 √18＋√8。把两个加数分别与同一个分母配对。',['第一项','第二项','两商相加'],k=>{
    return [unitBlocks(k===0?3:k===1?2:5,k===1?0:3,'√2',5)+typed(118,39,['√18＝3√2','√8＝2√2','5 个 √2 除以 √2'][k]),
      '分母 √2',k===1?'':'第一商 3',k?'第二商 2':'',k===2?'结果 5':'',
      ['√18 除以 √2 得 √9＝3。','√8 同样要除以 √2，得 √4＝2。','两项都已除尽，相加得 3＋2＝5。'][k]];
  },'分数线覆盖整个分子，两个加数都要除以 √2。');


  move('math.evaluate-a-square-root-speed-model-at-a-given-temperature','已知公式中的零点怎样代入','按题给近似公式 v＝330√(1＋T/275) 演示。调节 T，比较根号内、外的数。',0,-20,40,5,v=>{
    const z=1+v/275,h=330*root2(z),a=axisLab(-20,40,20,{y:97});
    return [a.g+sliderPoint(a.point(v),a.s)+typed(118,36,'v＝330 × √(1＋T/275)',ink,193)+
      txt(118,64,'T＝'+v+' °C',166,blue),
      '题设近似式','根号内 '+number(z,3),'根式 '+number(root2(z),3),number(h,2)+' m/s',
      'T 取 '+v+'，根号内先算 1＋('+v+')÷275，模型读数为'+number(h)+' 米每秒。'];
  },'T＝0 时只是分式为零，根号内等于 1。模型给出 330×1＝330 米每秒。','℃','题设温度 T');
  move('math.enumerate-integer-inputs-by-matching-a-bounded-radicand-to-square-values','20 以内有几个完全平方数','移动 m，点亮 20−m 的位置。蓝格是完全平方数，橙线表示当前被开方数。',4,0,20,1,v=>{
    const z=20-v,a=root2(z),n=Number.isInteger(a),x=k=>20+28*(k%7),y=k=>24+33*Math.floor(k/7);
    return [r(21,i=>tap(0,20-i,tile(x(i),y(i),28,31,i,Number.isInteger(root2(i))?sky:ice,ink,13)))+
      b(x(z),y(z),28,31,'none',3,orange,2.6),
      'm＝'+v,'20−m＝'+z,'根式 '+number(a),n?'得到整数':'不是整数',
      'm 为非负整数，20−m 不能超过 20。当前为 '+z+'，'+(n?'等于 '+a+'²，算术平方根为整数。':'不在蓝色的完全平方数中。')];
  },'0²、1²、2²、3²、4² 都可取，5²＝25 超界，所以为 0、1、4、9、16。','','m');
  inspect('math.construct-a-root-length-on-a-number-line-from-two-integer-legs','在格纸上找到长 √17 的边','每格边长 1。试画三组直角边，检查斜边平方。',['2 与 4','1 与 5','1 与 4'],k=>{
    const [x,y]=[[4,2],[5,1],[4,1]][k],T=tileGrid(6,4,null,26,40,26),P=[40,130],Q=[40+26*x,130],U=[Q[0],130-26*y],z=x*x+y*y;
    return [T.g+paint([P,Q,U])+rightCorner([P,Q,U],1)+trace(P,U,orange,3.1)+mark(P)+mark(U),
      '直角边 '+y+'、'+x,y+'²＋'+x+'²','平方和 '+z,'斜边 √'+z,
      '水平 '+x+' 格，竖直 '+y+' 格，按勾股定理斜边平方是 '+z+'。'+(z===17?'这条线段正是 √17。':'还不是 √17。')];
  },'1²＋4²＝17，所以取 1 格和 4 格。');
  inspect('math.bnu-eight-upper-count','四个数中哪些可以写成分数','选择数，先化简再判别有理数。',['−√9','√7','π','0.02'],k=>{
    const s=['−√9','√7','π','0.02'][k],z=['−3＝−3/1','7 不是平方数','不能写成整数比','2/100＝1/50'][k];
    return [fractionCard(s,z,k===0||k===3),'四个输入','−√9 有理','0.02 有理','共 2 个有理数',
      ['负号在根号外，−√9＝−3，是整数。','7 是正整数但不是完全平方数，√7 为无理数。','π 是无理数，不能把它当作有限小数。','0.02 是有限小数，可以写成两个整数之比。'][k]];
  },'有理数为 −√9 和 0.02，其余两个是无理数。');
  move('math.bnu-eight-upper-root','用十分之一厘米的格子找边长','每格边长 0.1 厘米。改变正方形每边的格数，目标面积 1.69 平方厘米。',12,9,15,1,v=>{
    return [trialGrid(v,6.7,13),'单位格 0.01','小格 '+v*v,'面积 '+v*v/100,'边长 '+v/10+' cm',
      '边长为 '+v/10+' 厘米，小格数为 '+v*v+'。每格面积 0.01 平方厘米，合计 '+v*v/100+' 平方厘米。'];
  },'13×13＝169，每格面积 0.01，边长 13×0.1＝1.3 厘米。','格','每边格数');
  inspect('math.bnu-eight-upper-mix','正的平方根与负的立方根相加','先把 √0.49 和 ∛(−0.027) 放到数轴上，再从第一个数接上第二段。',['平方根','立方根','相加'],k=>{
    const a=axisLab(-.4,.8,.2,{y:95}),Q=v=>a.point(v,60);
    return [a.g+(k===1?'':arrow(Q(0),Q(.7),blue)+a.stem(.7,blue,60))+
      (k===0?'':k===1?arrow(Q(0),Q(-.3),teal)+a.stem(-.3,teal,60):arrow(a.point(.7,40),a.point(.4,40),teal)+a.stem(.4,teal,40)),
      '两种根式',k===1?'':'√0.49＝0.7',k?'立方根 −0.3':'',k===2?'和 0.4':'',
      ['0.7²＝0.49，算术平方根取正。','(−0.3)³＝−0.027，立方根为 −0.3。','从 0.7 向左移动 0.3，停在 0.4。'][k]];
  },'两个根式先分别求值，再算 0.7＋(−0.3)＝0.4。');
  realRoot('math.bnu-eight-upper-valid','找到最靠左的可取整数','3x−12',3,-12,3,0,8,1,'被开方数非负要求 3x≥12。最小可取整数为 4，代入后根式为零。',false,true);
  move('math.bnu-eight-upper-multiply','把第二因数化成相同的边长单位','每个小正方形面积为 14。增加并排小块，寻找宽为 √14、长为 √56 的长方形。',2,1,4,1,v=>{
    const s=42;
    return [r(v,j=>tile(118+(j-v/2)*s,53,s,s,14,tints[j%2]))+txt(118,117,'长 '+v+'√14',164),
      '宽 √14','长边平方 '+v*v*14,'长 √'+14*v*v,'面积 '+14*v,
      '长为 '+v+'√14，宽为 √14。面积 '+v+'×14＝'+v*14+'。'+(v===2?'长边平方为 56，符合原式。':'比较长边平方和 56。')];
  },'√56＝√(4×14)＝2√14，原式等于 2×14＝28。','块','拼接块数');
  move('math.bnu-eight-upper-factor','根号外的整数系数能取几','把面积为 3 的小方块排成正方形。沿一边改变块数 a。',6,4,8,1,v=>{
    return [areaSquares(v,118,78,8,13),'边长 '+v+'√3','共 '+v*v+' 块','面积 '+3*v*v,v===7?'达到 147':'目标 147',
      '每个小正方形面积是 3，方阵总面积是 3×'+v+'²＝'+3*v*v+'。'+(v===7?'边长正好是 √147。':'调整到总面积 147。')];
  },'147＝7²×3，√147＝7√3，所以正整数 a＝7。','','候选系数 a');
  move('math.bnu-eight-upper-collect','从五个 √3 中减去几份','√75 化为 5√3。调整去掉的段数，使减数等于 √12。',2,1,4,1,v=>{
    return [r(5,j=>tile(26+j*37,58,37,34,'√3',j<5-v?sky:rose))+l(26+37*(5-v),75,211,75,red,2.4)+
      sliderPoint([26+37*(5-v),106],-37),
      '原有 5√3','减去 '+v+'√3','即 √'+3*v*v,'还剩 '+(5-v)+'√3',
      '红色 '+v+' 段合计 √'+3*v*v+'，还剩 '+(5-v)+' 个 √3。'+(v===2?'因为 √12＝2√3，当前就是题中的差。':'把减数调到 √12。')];
  },'√75−√12＝5√3−2√3＝3√3，是 √3 的 3 倍。','段','去掉几段');
  move('math.bnu-eight-upper-divide','用已知面积倒推未知边','矩形一边为 √3，另一边为 k√3。尝试不同 k，找到面积 12。',3,1,6,1,v=>{
    const g=unitBlocks(v,v,3,6);
    return [g+txt(118,43,'每格 √3 × √3',137)+txt(118,117,'总长 '+v+'√3',139),
      'k＝'+v,'面积 3k','等于 '+v*3,v===4?'达到 12':'目标 12',
      '每块面积 3，共 '+v+' 块，面积为 '+v*3+'。'+(v===4?'所以 12÷√3＝4√3。':'改变 k，直至 3k＝12。')];
  },'分子分母同时乘 √3，12÷√3＝12√3÷3＝4√3，故 k＝4。','','候选系数 k');
  inspect('math.bnu-eight-upper-combine','化简后找同一种根式单位','先提出最大的平方因子，再比较根号里留下的数。',['√20','√45','√12'],k=>{
    const n=[2,3,2][k],m=k===2?3:5;
    return [areaSquares(n,118,78,3,29,k===2?ochre:teal)+txt(118,139,'每格面积 '+m,132),
      '总面积 '+n*n*m,'每行 '+n+' 格','边长 '+n+'√'+m,k===2?'不是整数倍':'是 √5 的倍数',
      '√'+n*n*m+'＝√('+n+'²×'+m+')＝'+n+'√'+m+'。'+(k===2?'若 n√5＝√12，则 5n²＝12，n 不能是整数。':'根号外系数是整数。')];
  },'√20 与 √45 都是 √5 的整数倍，只有这两个符合。');
  move('math.bnu-eight-upper-estimate','先化简，再使用指定的估计值','题设给 √2≈1.414。改变相同单位的个数，观察累计估值。',4,1,6,1,v=>{
    const z=v*1414/1000;
    return [unitBlocks(v,v,'√2',6)+txt(118,41,'每份约 1.414',170)+txt(118,121,'累计约 '+fixed(z,3),164,blue),
      v+' 个 √2','即 √'+2*v*v,'估算用 1.414','≈ '+fixed(z,3),
      '按给定精度，用 '+v+'×1.414＝'+fixed(z,3)+'。'+(v===4?'√32＝4√2，题设估值正是这一项。':'调到对应 √32 的单位个数。')];
  },'使用题设近似值，√32≈4×1.414＝5.656。不要与直接对 √32 四舍五入混用。','份','√2 的份数');
  move('math.bnu-eight-upper-heron','海伦公式先用哪一个周长','固定两腰为 5，调节第三边。从周长带的正中读出半周长 s。',6,3,8,1,v=>{
    const V=sides(5,5,v),T=dimView(V,125,67,118,63);
    return [paint(T)+r(3,i=>textSide(T,i,i?5:v,10))+splitBar(29,121,178,10,[5,5,v],shades)+l(118,115,118,137,ink,2),
      '三边 5、5、'+v,'周长 '+(10+v),'中点取一半','s＝'+(10+v)/2,
      '三边先相加，再整体除以 2。s＝(5＋5＋'+v+')÷2＝'+(10+v)/2+'。'];
  },'题中三边为 5、5、6，周长 16，半周长 s＝8。','','底边长');
  move('math.nearest-root-midpoint-square','根号内不是整数平方时更靠近谁','比较 √n 与中点 4.5，观察哪一侧的距离较短。',19,17,24,1,v=>{
    const a=axisLab(4,5,.5),q=root2(v);
    return [a.g+a.stem(4.5,grey,45)+trace(a.point(4,63),a.point(q,63),blue)+trace(a.point(q,63),a.point(5,63),teal)+
      a.stem(q,orange,42)+txt(a.pos(q),31,'√'+v,45,ochre),
      '中点 4.5','中点平方 20.25',v+rel(v,20.25)+'20.25','更靠近 '+(q<4.5?4:5),
      '4.5²＝20.25，所以 √'+v+rel(q,4.5)+'4.5。到 4 的距离约 '+fmt(q-4,3)+'，到 5 的距离约 '+fmt(5-q,3)+'。'];
  },'19＜20.25，因而 √19 小于 4.5，更靠近 4。','','n');
  move('math.square-difference-under-radical','平方差开根等于两个数的差吗','外面正方形边长为 13。改变内部正方形边长，看余下面积和它的算术平方根。',12,5,12,1,v=>{
    const s=8;
    return [sq(65,26,104,mint,teal,2)+sq(65,26,s*v,ice,grey,1.3)+txt(65+s*v/2,30+s*v/2,v+'²',43)+sliderPoint([65+s*v,26+s*v],s),
      '13²＝169','去掉 '+v*v,'剩余 '+(169-v*v),'开根 '+number(root2(169-v*v)),
      '13²−'+v+'²＝(13−'+v+')×(13＋'+v+')＝'+(169-v*v)+'，开平方得'+number(root2(169-v*v))+'。'];
  },'13²−12²＝1×25＝25，取算术平方根得 5。');
  move('math.recover-radical-gap-after-reduction','绳长相减，先换成同一种单位','绳长 √50 米，把每一段都取成 √2 米。拖动剪切点改变截去的段数。',2,1,4,1,v=>{
    const P=[31+35*(5-v),77];
    return [r(5,i=>l(33+i*35,77,64+i*35,77,i<5-v?teal:grey,8)+txt(48+i*35,57,'√2',33))+
      sliderPoint(P,-35)+txt(118,117,'灰色为截去的部分',174),
      '全长 5√2','截去 '+v+'√2','即 √'+2*v*v,'余 '+(5-v)+'√2',
      '全长 5 份，截去 '+v+' 份，剩 '+(5-v)+' 份，每份长 √2 米。'+(v===2?'此时截去的是 √8 米。':'比较原题所截长度。')];
  },'√50＝5√2，√8＝2√2。两段长度相减得 3√2 米。','段','截去段数');
  realRoot('math.radical-input-output','被开方数的非负区间','x−4',1,-4,3,0,8,.5,'x−4≥0，所以 x≥4。在 x＝4 时根式值为 0，等号可以保留。');


  // Dot groups preserve the actual count. The last, incomplete row stays
  // visible, separate from the rows that can be divided without a remainder.
  const factors=n=>rangeN(n,1).filter(j=>n%j===0);
  const commonFactors=(a,z)=>factors(a).filter(j=>z%j===0);
  const primeNumber=n=>n>1&&factors(n).length===2;
  const digitsTotal=n=>sum(String(n).split('').map(Number));
  const arrangeDots=(count,cols,opts={})=>{
    const {cx=118,cy=78,w=187,h=116,dotSize=5,square=false,marks=false,colours=null}=opts;
    const rows=Math.ceil(count/cols),s=Math.min(w/cols,h/rows,29),size=Math.min(s*.32,dotSize),
      x=cx-s*cols/2,y=cy-s*rows/2,last=count-count%cols;
    const backdrop=marks?r(rows,j=>b(x,y+s*j+1,s*cols,s-2,j*cols>=last?rose:tints[j%2],4)):'';
    return backdrop+r(count,i=>{
      const j=Math.floor(i/cols),u=x+s*(i%cols+.5),v=y+s*(j+.5),c=colours?colours(i,j):i>=last?red:shades[j%2];
      return square?sq(u-s*.45,v-s*.45,s*.9,c,ivory,.6):d(u,v,size,c);
    });
  };
  const numberCards=(n,cols,opts={})=>{
    const {left=22,top=22,width=193,height=113,paint=()=>ice,write=j=>j,extra=()=>'',on=null,size=13,base=1}=opts,
      w=width/cols,h=height/Math.ceil(n/cols);
    return r(n,j=>{
      const i=base+j,x=left+w*(j%cols),y=top+h*Math.floor(j/cols);
      const g=tile(x,y,w,h,write(i),paint(i),ink,Math.min(size,h*.7))+extra(i,x,y,w,h);
      return on?tap(0,on(i),g):g;
    });
  };
  const digitRow=(digits,markDigits=[],y=43,size=34,x=118,active=0)=>{
    const n=digits.length;
    return digits.map((s,i)=>tile(x+(i-n/2)*size,y-size/2,size,size,s,markDigits.includes(i)?warm:sky,ink,Math.min(size*.6,19))).join('');
  };
  const divisorBoard=(n,mark=true)=>numberCards(n,Math.ceil(n/4),{paint:i=>n%i===0?mint:ice});
  const countBadge=(v,s)=>v+' 个'+s;
  const pairedMarks=(n,k,start=0)=>r(Math.ceil(n/2),j=>{
    const a=j+start,x=24+23*(a%8),y=29+42*Math.floor(a/8),s=j*2;
    return tile(x,y,21,34,'',s+1<n?tints[k]:warm)+d(x+10,y+10,4,shades[k])+(s+1<n?d(x+10,y+24,4,shades[k]):'');
  });
  inspect('math.compare-equal-small-products-by-regrouping-pairs-of-columns','把相邻两列积木合成一组','8 列各有 4 块。只改变分组边界，不取走积木。',['每列一组','两列合并','检查总数'],k=>{
    const groups=k?4:8,col=k?2:1,x=35,s=21;
    return [r(groups,j=>b(x+j*col*s,31,col*s-1,92,tints[j%2],4))+
      grid(x,35,s,8,4,(u,y,i)=>sq(u+3,y+3,15,shades[Math.floor((i%8)/col)%2],ink,.7))+
      (k===2?txt(118,139,'4 × 8 ＝ 32',135):''),'每组 '+col+' 列','共有 '+groups+' 组','每组 '+col*4+' 块','始终 32 块',
      ['原来有 8 列，每列 4 块。','两列合并为一组，8÷2＝4 组，每组 4＋4＝8 块。','合前 8×4，合后 4×8，都有 32 块积木。'][k]];
  },'合并后是 4 组，每组 8 块。');
  inspect('math.sh54-2b-choose-exact-and-nonexact-groups','三十名同学可以正好分完吗','每行是一组。尝试不同组数要求，看看哪种没有红色余行。',['每组 4','每组 7','每组 8','每组 6'],k=>{
    const n=[4,7,8,6][k],a=Math.floor(30/n),z=30%n;
    return [arrangeDots(30,n,{marks:true}),'共 30 人','满 '+a+' 组','另余 '+z+' 人',z?'未分尽':'正好分尽',
      '每组 '+n+' 人，30＝'+n+'×'+a+'＋'+z+'。'+(z?'最后还剩 '+z+' 人不够一组。':'所有小组人数都相同。')];
  },'每组 6 人能分成 5 组，没有余数。');
  move('math.factor-multiple','因数和倍数读的方向一样吗','用 36 个点排成每行同样多。尝试每行 9 个，看因数在等式中的位置。',9,4,12,1,v=>{
    const z=36%v;
    return [arrangeDots(36,v,{marks:true}),'36 ÷ '+v,'商 '+Math.floor(36/v),'余 '+z,z?'不是因数':v+' 是因数',
      z?'分完以后还有余数，所以 '+v+' 不是 36 的因数。':'36＝'+v+'×'+36/v+'，'+v+' 是 36 的因数，36 是 '+v+' 的倍数。'];
  },'9×4＝36，因数是 9 和 4，36 是它们的倍数。','个','每行点数');
  move('math.odd-even-pairing','每两张卡片配成一对','改变卡片总数。每个色框装一对，看有没有单独留下的一张。',13,8,16,1,v=>{
    return [at(0,27,pairedMarks(v,0))+txt(118,124,v%2?'最后一张没有同伴':'所有卡片都配对',171),
      '总共 '+v+' 张','配成 '+Math.floor(v/2)+' 对','余 '+v%2+' 张',v%2?'奇数':'偶数',
      v+'＝2×'+Math.floor(v/2)+'＋'+v%2+'。'+(v%2?'还有一张落单。':'正好全部配成对。')];
  },'13 张卡片可配 6 对，还余 1 张。','张','卡片总数');
  move('math.last-digit-multiple-divisibility-two-five-ten','只换个位，检查三个除数','百位 7、十位 1 保持不变。改变个位，观察能被哪些数整除。',5,0,9,1,v=>{
    const n=710+v,flags=[2,5,10].map(d=>n%d===0);
    return [digitRow([7,1,v],[2])+mathBoxes([2,5,10].map((z,j)=>['÷'+z,flags[j]?mint:rose]),104),
      '绿色表示整除','除以 2 余 '+n%2,'除以 5 余 '+n%5,'除以 10 余 '+n%10,
      '当前数 '+n+'。'+(flags.some(Boolean)?'是 '+[2,5,10].filter((z,j)=>flags[j]).join('、')+' 的倍数。':'这三个数都不是它的因数。')];
  },'715 的个位是 5，能被 5 整除，不能被 2 或 10 整除。','','个位');
  move('math.digit-sum-divisibility-three','用数位和检验 725','保留前两位 7、2，改变个位。将数字和按 3 分组。',5,0,9,1,v=>{
    const n=720+v,z=9+v,q=z%3;
    return [digitRow([7,2,v],[0,1,2],36,30)+arrangeDots(z,6,{cy:98,h:65,w:143,colours:i=>i>=z-q?red:shades[Math.floor(i/3)%2]}),
      '各位和 '+z,'除以 3','余 '+q,q?'不能整除':'能被 3 整除',
      '7＋2＋'+v+'＝'+z+'，除以 3 余 '+q+'。原数 '+n+' 除以 3 的余数也为 '+q+'。'];
  },'725 的数位和为 14，14 除以 3 余 2，所以不能整除。','','个位');
  move('math.multiple-fill-digit','让 4□0 同时被 2、3、5 整除','从 0 开始试十位数字。绿色表示通过整除检查，寻找第一个三格都变绿的位置。',0,0,9,1,v=>{
    const n=400+10*v,z=(4+v)%3;
    return [digitRow([4,v,0],[1])+mathBoxes([2,3,5].map(d=>['÷'+d,n%d?rose:mint]),103),
      '个位 0','能被 2、5 整除','数位和 '+(4+v),z?'不能被 3 整除':'三项都符合',
      '当前 '+n+'。'+(z?'各位和不是 3 的倍数。':'个位与数字和都符合要求。'+(v===2?'这是最小可填数字。':'还有更小的选择。'))];
  },'十位为 0、1 时数位和为 4、5。十位取 2 时，420 同时是 2、3、5 的倍数。','','十位');
  move('math.split-total-parity','奇数人减去奇数人，另一队剩下谁','选择甲队的奇数人数。颜色区分两队，每小格代表一人。',15,3,33,2,v=>{
    const n=35-v;
    return [arrangeDots(35,7,{square:true,cy:63,h:83,colours:i=>i<v?blue:teal})+
      r(n/2,j=>{const x=22+(j%8)*24,y=107+14*Math.floor(j/8);return b(x,y,23,13,mint,2)+d(x+7,y+6,3,teal)+d(x+16,y+6,3,teal)}),
      '总共 35 人','甲队 '+v+' 人','乙队 '+n+' 人','正好 '+n/2+' 对',
      '乙队 35−'+v+'＝'+n+' 人，正好配成 '+n/2+' 对。一般地，甲队有 2k＋1 人，乙队就有 2(17−k) 人。'];
  },'奇数减奇数是偶数，因此乙队人数一定是偶数。','人','甲队人数');
  inspect('math.bnu-five-upper-digit-filter','文件夹编号怎样筛出 5 的倍数','用同一组编号试验不同筛法。看有没有漏选或多选。',['末位 0、5','首位是 5','含数字 5','末位偶数'],k=>{
    const ids=[50,51,52,55,60,65,75,82,105],ok=n=>n%5===0,choose=[ok,n=>String(n)[0]==='5',n=>String(n).includes('5'),n=>n%2===0][k];
    const extra=ids.filter(n=>choose(n)&&!ok(n)),missed=ids.filter(n=>ok(n)&&!choose(n));
    return [numberCards(9,3,{base:0,paint:i=>choose(ids[i])?ok(ids[i])?mint:rose:ok(ids[i])?sun:ice,write:i=>ids[i]}),
      '绿为选对','红色多选 '+extra.length,'黄色漏选 '+missed.length,k?'存在反例':'筛选正确',
      k?'这条规则'+(extra.length?'会多选 '+extra.join('、'):'')+(missed.length?'，并漏掉 '+missed.join('、'):'')+'。':'十位及以上的数值都是 10 的倍数，只要检查个位是不是 0 或 5。'];
  },'5 的倍数末位一定为 0 或 5。数字中含有 5 并不能保证整除。');
  inspect('math.bnu-five-upper-digit-sum','末位一样，能否被 3 整除也一样吗','每行分别计算数位和，点击行切换检验对象。',['142','252','482','722'],k=>{
    const ids=[142,252,482,722],n=ids[k],z=digitsTotal(n);
    return [ledger([['编号','数位和','余数'],...ids.map(n=>[n,digitsTotal(n),n%3])],(i,j)=>j===k+1?mint:null,{click:true}),
      '编号 '+n,'数位和 '+z,'除以 3 余 '+z%3,z%3?'不能整除':'符合条件',
      n+' 的数字和为 '+z+'，'+(z%3?'不是 3 的倍数。':'是 3 的倍数，所以这个编号可被 3 整除。')];
  },'这四个编号的数位和分别为 7、9、14、11，只有 252 通过检查。');
  inspect('math.prime-parity-cross-check','给数字同时贴上奇数和合数标签','切换卡片。先检查是否能成双，再查看全部正因数。',['13','15','14'],k=>{
    const n=[13,15,14][k],z=factors(n);
    return [divisorBoard(n),'正因数涂绿',n%2?'奇数':'偶数',z.length===2?'质数':'合数',n===15?'两项都满足':'只满足一项',
      '正因数为 '+z.join('、')+'。'+(n===13?'13 是奇数，但它是质数。':n===14?'14 有多个正因数，但能被 2 整除。':'15 不能被 2 整除，且可写成 3×5。')];
  },'15 是奇合数。奇偶性和质合性要分别检查。');
  move('math.parity-steps-back','单号柜向后移动几格','从 11 号开始向右拖动金点，每格只出现一个奇数编号。',3,0,5,1,v=>{
    const s=30,x=43+v*s;
    return [r(6,j=>tile(28+j*s,58,s,40,11+2*j,j===v?sun:j<v?sky:ice))+
      sliderPoint([x,113],s)+txt(118,36,'每次加 2',127),
      '起点 11','向后 '+v+' 格','加 '+2*v,'到 '+(11+2*v)+' 号',
      '单号相邻两个编号相差 2。从 11 号向后走 '+v+' 格，得到 11＋2×'+v+'＝'+(11+2*v)+'。'];
  },'移动 3 格，经过 13、15，最后到 17 号。','格','移动距离');
  move('math.rearrange-multiple-three','交换三个数字，余数会改变吗','每张卡各用一次。按顺序查看六种排列，观察数位和和除以 3 的余数。',1,1,6,1,v=>{
    const choices=[247,274,427,472,724,742],n=choices[v-1];
    return [digitRow([...String(n)],[0,1,2],41,31)+numberCards(6,3,{top:69,height:63,write:i=>choices[i-1],paint:i=>i===v?mint:ice,on:i=>i}),
      '第 '+v+' 种','数字和 13','原数除以 3','总余 1',
      '数字排成 '+n+'。交换顺序不影响 2＋4＋7＝13。所有排列除以 3 都余 1。'];
  },'数位和始终不是 3 的倍数，因此一种也排不出。','','排列序号');
  inspect('math.mystery-number-cross-clues','从两个候选数中筛出唯一谜底','18 的正因数中先找 6 的倍数，再试三条附加条件。',['原条件','小于 10','偶数','3 的倍数'],k=>{
    const f=factors(18),h=[()=>true,n=>n<10,n=>n%2===0,n=>n%3===0][k],a=f.filter(j=>j%6===0&&h(j));
    return [numberCards(6,3,{top:40,height:75,write:i=>f[i-1],paint:i=>a.includes(f[i-1])?mint:f[i-1]%6===0?rose:ice}),
      '18 的因数','绿色为候选',a.join('、'),a.length===1?'只剩一个':'还剩两个',
      ['同时为 18 的因数、6 的倍数，只剩 6 和 18。','小于 10 排除了 18，只剩 6。','6 和 18 都是偶数，不能筛出唯一结果。','6 和 18 都是 3 的倍数，仍有两个。'][k]];
  },'附加“小于 10”这条条件能将候选缩小为一个。');
  move('math.prove-decimal-digit-sum-test-via-place-value','原数减数位和，个位去哪了','示例取百位 a＝4、十位 b＝8。改变个位 c，观察两行的差。',1,0,9,1,v=>{
    return [ledger([['','百位项','十位项','个位项'],['原数',400,80,v],['数位和',4,8,v],['差',396,72,0]],
      (i,j)=>!j?null:j===3?mint:i===3?sun:null,{size:12}),
      '原数 '+(480+v),'数位和 '+(12+v),'差 468','与 c 无关',
      '个位都是 '+v+'，相减恰好消去。百位贡献 100a−a＝99a，十位贡献 10b−b＝9b。'];
  },'一般地，(100a＋10b＋c)−(a＋b＋c)＝99a＋9b。','','个位 c');
  add('math.prove-the-digit-reversal-sum-is-eleven-times-the-sum-of-the-two-digits','倒序后相加，为什么总是 11 的倍数','拖动十位 a 或个位 b。两个数字都不取零，倒序之后仍然是两位数。',[R('十位 a',1,9,3),R('个位 b',1,9,7)],(a,z)=>{
    const n=10*a+z,m=10*z+a;
    const art=ledger([['数','十位值','个位值'],[n,10*a,z],[m,10*z,a],['相加',10*(a+z),a+z]],(i,j)=>j===3?mint:null);
    return [board(n+'＋'+m,'＝'+(n+m),'a＋b＝'+(a+z),'11×'+(a+z),art)+rail(0,a,1,9,174,36,101)+rail(1,z,1,9,174,222,101),
      '十位值相加得 '+10*(a+z)+'，个位值相加得 '+(a+z)+'，总和 '+(n+m)+'＝11×'+(a+z)+'。',
      '两数相加为 (10a＋b)＋(10b＋a)＝11(a＋b)，总和一定是 11 的倍数。'];
  });
  inspect('math.bnu-seven-upper-thirds','从 481 的数位和看余数','先求和，再按 3 分组，对比原数做除法的结果。',['求和','分成三份组','对照原数'],k=>{
    return [digitRow([4,8,1],[0,1,2],41,31)+(k?arrangeDots(13,3,{h:70,w:115,cy:100,marks:true}):txt(118,101,'4＋8＋1＝13',160)),
      '数位和 13','13＝3×4＋1',k===2?'481＝3×160＋1':'','余 1',
      ['百、十、个位上的数字依次是 4、8、1，相加为 13。','13 可排成四组 3 个，还剩 1 个。','481−13＝468，能被 3 整除。原数与数位和除以 3 的余数相同。'][k]];
  },'481 除以 3 余 1。');
  inspect('math.prove-the-digit-sum-test-by-removing-place-value-groups','从数位值中提出共同因数 3','逐列消去数位，再把剩余两项提出 3。',['百位','十位','个位','提 3'],k=>{
    return [ledger([['数位','原值','减后','除以 3'],['百', '100a','99a','33a'],['十','10b','9b','3b'],['个','c','0','0']],
      (i,j)=>j&&(k===3?i===3:j===k+1)?mint:null,{size:13}),
      '各列分别减','99a＋9b','＝3×','(33a＋3b)',
      ['百位值减去该位数字为 100a−a＝99a。','十位值减去该位数字为 10b−b＝9b。','个位贡献 c−c＝0，因此括号中不含 c。','99a 和 9b 各提出 3，得到 3(33a＋3b)。'][k]];
  },'99a＋9b＝3(33a＋3b)，括号里是整数，差是 3 的倍数。');


  const commonBoard=(a,z,extra=0)=>{
    const first=factors(a),last=factors(z),both=commonFactors(a,z),rows=[first,last];
    const groups=rows.map((v,j)=>{
      const n=v.length,s=195/n;
      return txt(118,30+61*j,[a,z][j]+' 的正因数',172,ink,13)+
        v.map((q,i)=>tile(21+s*i,37+61*j,s,28,q,q===extra?warm:both.includes(q)?mint:ice,ink,13)).join('');
    }).join('');
    return {groups,both,gcd:both[both.length-1]};
  };
  const dotsTimeline=(v,m,n,total=24)=>{
    const s=180/total,x=t=>30+t*s;
    return r(2,j=>{
      const y=55+49*j,h=j?n:m;
      return l(30,y,210,y,smoke,2)+r(Math.floor(total/h)+1,i=>d(x(h*i),y,4.3,i*h<=v?shades[j]:ice,shades[j],1.2))+
        txt(50,y-15,'每隔 '+h,68,shades[j],13);
    })+dashed([x(v),33],[x(v),125],orange,2.5)+sliderPoint([x(v),80],s)+
      txt(118,135,'已过 '+v+' 分钟',148);
  };
  move('math.common-multiple','两只计时器什么时候再同响','起点刚好同响。拖动时间线，观察 6 分钟轨和 8 分钟轨的圆点何时对齐。',12,0,24,1,v=>{
    const a=v%6===0,z=v%8===0;
    return [dotsTimeline(v,6,8),'第 '+v+' 分钟',a?'甲响':'甲未响',z?'乙响':'乙未响',a&&z?v?'再次同响':'起点同响':'还没同时响',
      v===0?'现在是起点，要找下一次同时响，必须是正分钟数。':v===24?'6×4＝8×3＝24，两个标记第一次在正分钟处对齐。':
        '从起点数到第 '+v+' 分钟，甲已走完 '+Math.floor(v/6)+' 个周期，乙已走完 '+Math.floor(v/8)+' 个周期。'];
  },'6 与 8 的最小公倍数是 24，下一次同响在 24 分钟后。','分','经过时间');
  inspect('math.greatest-common-factor-max-equal-pack','两种纸都要分完，组数怎么选','蓝纸 18 张、白纸 24 张。每种纸都按同一个组数分列，末行未满为红色。',['8 组','5 组','6 组'],k=>{
    const n=[8,5,6][k],row=(v,cx,col)=>arrangeDots(v,n,{cx,cy:80,w:94,h:83,square:true,colours:i=>i<v-v%n?col:red});
    return [row(18,67,blue)+row(24,169,smoke)+txt(67,32,'蓝纸 18',84,blue,13)+txt(169,32,'白纸 24',84,ink,13),
      '一列一组','蓝余 '+18%n,'白余 '+24%n,k===2?'同时分尽':'至少一项有余',
      k===2?'每组 3 张蓝纸、4 张白纸，两种纸正好都分完。':'按 '+n+' 组分，蓝纸余 '+18%n+' 张，白纸余 '+24%n+' 张。'];
  },'组数必须是 18、24 的公因数。所给三种组数中，6 组可行。');
  inspect('math.recognize-coprime-pairs-by-their-common-divisors','都是合数就一定还有别的公因数吗','比较两排因数卡。绿色标记上、下排都能找到的数。',['8 和 12','8 和 15','9 和 15'],k=>{
    const [x,y]=[[8,12],[8,15],[9,15]][k],{groups,both}=commonBoard(x,y);
    return [groups,'两数都是合数','公因数',both.join('、'),both.length===1?'只有 1':'还有其他数',
      x+' 和 '+y+' 的公因数为 '+both.join('、')+'。'+(both.length===1?'它们是互质的两个合数。':'不仅有 1 这个公因数。')];
  },'8 的因数是 1、2、4、8，15 的因数是 1、3、5、15，公共部分只有 1。');
  inspect('math.bill-divisibility-check','能用整包整盒凑齐这笔金额吗','贴纸每包 6 元、彩笔每盒 9 元。按 3 元一格对齐，观察能否完整拼成。',['15 元','21 元','26 元','33 元'],k=>{
    const n=[15,21,26,33][k],z=[1,2,0,4][k],s=5.1,x=32;
    return [r(Math.floor(n/3),j=>tile(x+3*s*j,34,3*s,24,'',j%2?sky:mint))+(n%3?b(x+s*24,34,2*s,24,red,1):'')+
      (k===2?txt(118,91,'余下 2 元不足一格',169,red):r(z,j=>tile(x+6*s*j,74,6*s,29,'6',sky))+tile(x+z*6*s,74,9*s,29,'9',mint))+
      txt(118,132,'上行每格 3 元',148),
      '合计 '+n+' 元','6＝3×2','9＝3×3','余数 '+n%3,
      k===2?'每种商品金额都是 3 的倍数，26 除以 3 余 2，不可能凑成。':z+' 包贴纸加 1 盒彩笔，合计 '+z+'×6＋9＝'+n+' 元。'];
  },'整包整盒的金额相加一定是 3 的倍数，26 元必定不对。');
  move('math.divisor-set-overlap','逐个检验 12 和 18 的公因数','点击数字或移动候选因数。绿色表示两数都能整除，橙色标出当前选择。',4,1,12,1,v=>{
    const q=commonFactors(12,18),x=v-1;
    return [numberCards(12,4,{paint:n=>q.includes(n)?mint:ice,on:n=>n,extra:(i,x,y,w,h)=>i===v?b(x,y,w,h,'none',3,orange,2.6):''}),
      '试除以 '+v,'12 余 '+12%v,'18 余 '+18%v,q.includes(v)?'共同因数':'不能同时整除',
      q.includes(v)?'12÷'+v+'＝'+12/v+'，18÷'+v+'＝'+18/v+'，这两个商都是整数。':'至少有一个除法留下余数，'+v+' 不是两数的公因数。'];
  },'公因数不超过较小的数。检查 1 至 12，共有 1、2、3、6 四个。','','候选因数');
  const pave=(w,h,dx,dy,pitch,options={})=>{
    const x=118-pitch*w/2,y=78-pitch*h/2,n=Math.floor(w/dx),m=Math.floor(h/dy);
    return b(x,y,w*pitch,h*pitch,rose,1,red,1.3)+r(m,i=>r(n,j=>b(x+j*dx*pitch,y+i*dy*pitch,dx*pitch,dy*pitch,tints[(i+j)%2],0,teal,Math.min(1,pitch*.19))));
  };
  move('math.largest-square-tiling','用同样的正方形铺满 30×18','改变小正方形边长。粉色是排满整行整列后剩下的纸。',5,1,18,1,v=>{
    const x=30%v,y=18%v;
    return [pave(30,18,v,v,6.1),'长 30 宽 18','横向余 '+x,'纵向余 '+y,x+y?'有剩余':'恰好铺满',
      '边长 '+v+' 厘米，'+(x+y?'至少一个方向有剩余。':'可以铺 '+30/v+' 列、'+18/v+' 行。'+(v===6?'这已经是最大值。':'还可尝试更大边长。'))];
  },'边长同时整除 30 和 18。二者公因数为 1、2、3、6，最大是 6 厘米。','厘米','小正方形边长');
  move('math.common-multiples-bounded','在 1 到 60 中标记共同倍数','改变查找到的上限。蓝格是 4 的倍数，绿格是 6 的倍数，同时符合的用金色。',60,12,60,6,v=>{
    const g=numberCards(60,10,{height:120,top:18,size:11,paint:i=>i>v?ice:i%12===0?warm:i%4===0?sky:i%6===0?mint:ice,write:i=>i>v?'':i});
    return [g,'查到 '+v,'每 12 个','同时命中 1 个','共有 '+Math.floor(v/12)+' 个',
      '共同倍数有 '+rangeN(Math.floor(v/12),1).map(j=>12*j).join('、')+'，共 '+Math.floor(v/12)+' 个。'];
  },'4 和 6 的最小公倍数是 12，60÷12＝5，因此共有 5 个正公倍数。','','上限');
  move('math.smallest-square-tiles','用 6×4 的纸片同向铺正方形','不剪、不旋转小纸片。调节外框边长，看两个方向能否正好放满。',8,6,24,2,v=>{
    const scale=109/v;
    return [pave(v,v,6,4,scale),'边长 '+v+' cm','横余 '+v%6,'竖余 '+v%4,v%6||v%4?'未铺满':'无空隙',
      '一行能放 '+Math.floor(v/6)+' 张，可放 '+Math.floor(v/4)+' 整行。'+(v%6||v%4?'红色部分装不下一整张。':'整块正方形能由同向纸片拼成。')];
  },'边长需同时是 6 和 4 的倍数，最小公倍数为 12 厘米。','厘米','外框边长');
  move('math.choose-gcd-lcm','两根彩绳怎样剪成等长小段','移动剪切间距，两根绳使用同一个长度。红色末段表示没剪尽。',4,1,18,1,v=>{
    const rope=(n,y,c)=>r(Math.floor(n/v),i=>b(28+i*v*7.5,y,v*7.5-1.5,16,c,3))+
      (n%v?b(28+(n-n%v)*7.5,y,n%v*7.5,16,red,2):'')+txt(68,y-8,n+' cm',80,ink,13);
    return [rope(18,45,blue)+rope(24,105,teal)+sliderPoint([28+v*7.5,83],7.5),
      '每段 '+v+' cm','上余 '+18%v,'下余 '+24%v,18%v||24%v?'有余段':'都剪完',
      '18 厘米可得 '+Math.floor(18/v)+' 整段，24 厘米可得 '+Math.floor(24/v)+' 整段。'+(18%v||24%v?'至少一根有余。':'全部等长。')];
  },'两根都剪尽要取公因数，最长取 18 和 24 的最大公因数 6 厘米。','厘米','分段长度');
  inspect('math.bnu-five-upper-common-compare','两张因数卡上最大的同号是哪一个','逐个点亮相同的因数，查看两张卡的商。',['1','2','4','8'],k=>{
    const q=2**k,{groups}=commonBoard(16,24,q);
    return [groups,'公因数 '+q,'16÷'+q+'＝'+16/q,'24÷'+q+'＝'+24/q,k===3?'最大公因数':'还有更大的',
      '两张卡上都有 '+q+'，16 和 24 除以它都没有余数。'+(q===8?'再往后的因数没有相同的。':'右侧还有共同的数。')];
  },'列出两个数的全部正因数后，共有 1、2、4、8，最大为 8。');
  inspect('math.double-marked-multiples','画星以后，再去掉有圆的数','在 1 到 20 中分两次标记。最后找出只有星号的格子。',['画圆','再画星','只留星'],k=>{
    const g=numberCards(20,5,{paint:n=>k===2&&n%5===0&&n%2===1?warm:ice,extra:(n,x,y,w,h)=>{
      const P=[x+w/2,y+h/2];
      return (k<2&&n%2===0?d(...P,10.7,'none',blue,1.5):'')+(k&&n%5===0&&(k!==2||n%2)?star([x+w-6,y+6],5,orange):'');
    }});
    return [g,'数表 1 至 20','2 的倍数画圆',k?'5 的倍数画星':'',k===2?'剩 5 和 15':'',
      ['先给 2、4、6 等偶数画圆。','5、10、15、20 画星，10 和 20 同时有圆。','把还有圆的两个去掉，只有 5 和 15 符合。'][k]];
  },'只画星没有圆，就是 5 的倍数中挑出奇数，共 2 个。');
  move('math.rest-cycle-calendar','从四月一日一起开工，哪天同休','调整日期。每一格是一整天，上排按三天、下排按四天循环。金色格为休息日。',6,1,13,1,v=>{
    const w=14.6,x=23;
    return [r(13,j=>{
      const X=x+w*j,t=j+1;
      return txt(X+w/2,43,t,14,ink,11)+r(2,i=>tile(X,51+i*32,w,30,t%(3+i)?'':'休',t%(3+i)?tints[i]:sun,ink,11));
    })+b(x+(v-1)*w,29,w,84,'none',3,orange,2)+sliderPoint([x+(v-.5)*w,130],w),
      '四月 '+v+' 日','甲 '+(v%3?'工作':'休息'),'乙 '+(v%4?'工作':'休息'),v%12?'未同时休息':'首次同休',
      '甲在日期为 3 的倍数时休息，乙在 4 的倍数时休息。'+(v%12?'该日不是两个周期的共同终点。':'3 和 4 的第一个正公倍数是 12。')];
  },'从 4 月 1 日的工作日算起，甲第一次休 3 日，乙第一次休 4 日。共同休息日最早为 12 日。','日','四月日期');
  inspect('math.square-tile-stock','给定的三种方片，哪种最省','板面为 24×18 厘米。只从现有方片中选择，不另找新规格。',['2 cm','3 cm','4 cm'],k=>{
    const n=k+2;
    return [pave(24,18,n,n,6),'用 '+n+' cm 方片','每行 '+24/n+' 片','整行 '+Math.floor(18/n),n===4?'余宽 2 cm':'共 '+432/n**2+' 片',
      ['2 厘米能铺满，12×9＝108 片。','3 厘米也能铺满，8×6＝48 片。','4 厘米只能铺 4 个整行，18 除以 4 余 2。'][k]];
  },'可选且能铺满的规格只有 2、3 厘米。取 3 厘米用片最少，6 厘米并未提供。');
  inspect('math.coprime-mixed-example','互质与两个都是合数是两道检查','绿色标记公因数。先看各数的因数个数，再看公共部分。',['4 和 9','6 和 9','5 和 8'],k=>{
    const [x,y]=[[4,9],[6,9],[5,8]][k],{groups,gcd}=commonBoard(x,y);
    return [groups,'最大公因数 '+gcd,k===2?'5 是质数':'两数均为合数',k===1?'不互质':'互质',k?'缺一条件':'同时满足',
      ['4 和 9 各有 3 个正因数，只有 1 是公因数。','6 和 9 都是合数，但还共有因数 3。','5 和 8 互质，然而 5 是质数。'][k]];
  },'两数均为合数且最大公因数是 1，选择 4 和 9。');
  move('math.common-multiple-repeated-factor','把 24 前面的共同倍数找出来','上、下排分别每 4 格和每 6 格画一点。沿同一条数轴拖动指针。',8,1,24,1,v=>{
    const a=axisLab(0,24,6,{y:109});
    return [a.g+r(2,i=>r(24/(4+2*i),j=>mark(a.point((j+1)*(4+2*i),37+31*i),shades[i],5)))+
      dashed(a.point(v,24),a.point(v,109),orange,2.4)+sliderPoint(a.point(v,95),a.s),
      '正整数 '+v,'除以 4 余 '+v%4,'除以 6 余 '+v%6,v%12?'不是公倍数':v===12?'第一次同时':'第二次同时',
      '正公倍数需要同时落在两个圆点上。'+(v%12?'这里未同时命中。':v===24?'24 是公倍数，在它之前还有 12。':'12＝4×3＝6×2，是第一次。')];
  },'4×6＝24 只是一个公倍数。最小的正公倍数为 12。','','当前数');
  inspect('math.maximum-common-factor-generators','公因数里有 6，最大值就是 6 吗','逐对查看因数表。橙色标记最大的公共数，绿色为其余公因数。',['12 与 24','18 与 36','12 与 18'],k=>{
    const [a,z]=[[12,24],[18,36],[12,18]][k],q=maxOf(commonFactors(a,z)),{groups}=commonBoard(a,z,q);
    return [groups,'两数都含 6','最大公因数',q,q===6?'符合题意':'还有更大者',
      '这组公因数有 '+commonFactors(a,z).join('、')+'，最大的是 '+q+'。'];
  },'三组均有公因数 6，但只有 12 和 18 的最大公因数是 6。');


  inspect('math.prime-factor-tree','拆开 36，什么时候才能停','每次把能再分解的合数替换为两个因数。末端蓝色是质数，橙色还可拆。',['4 × 9','2 × 18','全部拆完'],k=>{
    const second=k===1?[2,18]:[4,9],g=tile(94,19,48,27,36,warm)+r(2,j=>{
      const x=63+109*j,n=second[j];
      return seg([118,46],[x,62],grey)+tile(x-23,62,46,26,n,primeNumber(n)?sky:warm)+
        (k===2?r(2,i=>seg([x,88],[x-22+44*i,107],grey)+tile(x-42+44*i,107,40,26,j+2,sky)):'');
    });
    return [g,'乘积仍为 36',k===2?'2×2×3×3':second.join('×'),k===2?'都是质数':'仍有合数',k===2?'分解完成':'继续拆分',
      ['4 和 9 都是合数，需要继续拆。','2 已经是质数，18 仍可再分解。','4 拆为 2×2，9 拆为 3×3。所有末端都是质数。'][k]];
  },'36＝2×2×3×3，既满足乘积相等又只含质数因子。');
  inspect('math.enumerate-factor-pairs-and-square-middle','二十四个点还少哪种整齐排法','已经记录 1×24、2×12、3×8。再试三种候选长方形。',['4 × 6','4 × 8','5 × 5'],k=>{
    const [a,z]=[[4,6],[4,8],[5,5]][k],n=a*z;
    return [tileGrid(z,a,(x,y,j,u,q,s)=>sq(x,y,s,j<24?sky:rose,ink,1),21).g,
      '共有 24 个',a+' 行 '+z+' 列','需要 '+n+' 个',n===24?'正好排完':'尚缺 '+(n-24)+' 个',
      '该排法共有 '+a+'×'+z+'＝'+n+' 个位置。'+(n===24?'正好摆满，补上 4 和 6 这一对。':'红格没有点可放。')];
  },'4×6＝24。再反过来写 6×4，只是把同一对调换顺序。');
  inspect('math.prime-composite-exhaust-factor-pairs','质数要有几个不同的正因数','切换数字，绿色标记可以整除它的数。','21 19 1'.split(' '),k=>{
    const n=[21,19,1][k],q=factors(n);
    return [divisorBoard(n),'当前 '+n,'因数 '+q.join('、'),'共 '+q.length+' 个',['合数','质数','两者都不是'][k],
      ['21＝3×7，除 1 和本身外还有别的因数。','19 的正因数恰好是 1 和 19，符合质数定义。','1 只有一个正因数，不能算作质数。'][k]];
  },'大于 1 且只有两个正因数的整数是质数，三个候选中选 19。');
  inspect('math.decide-terminating-decimals-from-the-reduced-denominator','让分母 40 变成十的幂','7/40 已是最简分数。分子分母同时扩大，尝试把分母补为 1000。',['原分数','乘 5','乘 25'],k=>{
    const v=[1,5,25][k],g=mathBoxes([[7*v,sky]],44,88)+mathBoxes([[40*v,mint]],105,88)+l(62,75,174,75,ink,2);
    return [g,'同乘 '+v,'分母 '+40*v,k===2?'10³':'只含 2、5',k===2?'0.175':'继续配对',
      ['40＝2³×5，要让 2 和 5 的个数相同，还差两个因数 5。','先乘 5 得 35/200，分母还需一个因数 5 才能写成 10³。','再乘 5 得 175/1000＝0.175，是有限小数。'][k]];
  },'分母 40 只有质因数 2、5，同乘 25 就能把分母补成 1000。');
  move('math.bnu-five-upper-factors-direction','从方阵读出谁是谁的因数','每行固定 8 人，改变行数。对照乘法与除法，看总人数与 8 的关系。',6,2,8,1,v=>{
    return [arrangeDots(8*v,8,{marks:true}),'每行 8 人','共 '+v+' 行','合计 '+8*v+' 人',8*v+'÷8＝'+v,
      '每行 8 人，排满 '+v+' 行，共 '+8*v+' 人。8 是 '+v*8+' 的因数，'+v*8+' 是 8 的倍数。'];
  },'题中 48÷8＝6，48 能被 8 整除，8 是 48 的因数。','行','排成几行');
  move('math.bnu-five-upper-factor-pairs','把 36 个座位排成不同的整行','依次选择每行人数，左栏展示缩放后的实际排列。观察 6×6 这一对。',5,1,9,1,v=>{
    const choices=factors(36),n=choices[v-1],m=36/n;
    return [arrangeDots(36,n,{w:187,h:86,cy:65,square:true})+txt(118,132,'可选 '+choices.join('、'),192,blue,13),
      '第 '+v+' 种','每行 '+n+' 人','共 '+m+' 行',n===m?'不重复计 6':'可交换行列',
      n+'×'+m+'＝36。'+(n===m?'6 与自己配对，因数表里只写一次。':'把行与列交换，另一个因数也能成为每行人数。')];
  },'1、2、3、4、6 与 36、18、12、9、6 成对，6 只计一次，所以共有 9 个不同正因数。','','排法序号');
  inspect('math.bnu-five-upper-tile-factors','二十个方格拼成长方形','选择一种排列。按短边从小到大列举，不重复计算旋转后的图形。',['1 × 20','2 × 10','4 × 5'],k=>{
    const a=[1,2,4][k],z=20/a;
    return [tileGrid(z,a,null,Math.min(182/z,98/a)).g,'面积 20','短边 '+a,'长边 '+z,'20÷'+a+'＝'+z,
      '短边 '+a+'，长边 '+z+'，面积 '+a+'×'+z+'＝20。把图形旋转 90° 仍算同一种。'];
  },'短边不超过 √20，尝试 1 到 4，其中 3 不能整除 20，共三种不同拼法。');
  move('math.bnu-five-upper-sieve-rules','用 3 筛合数，要保留哪个数','按顺序看 3 的倍数。蓝格是筛选用的质数，橙格是可以划去的其他倍数。',3,1,9,1,v=>{
    const n=3*v;
    return [numberCards(30,6,{paint:i=>i===3?sky:i%3===0&&i<=n?warm:ice,extra:(i,x,y,w,h)=>i===n?b(x,y,w,h,'none',3,orange,2.2):''}),
      '百数表前 30','3 × '+v+'＝'+n,n===3?'本身是质数':'另有因数 3',n===3?'保留 3':'划去 '+n,
      n===3?'3 只有 1 和 3 两个正因数，筛选时保留它。':n+' 至少有 1、3、'+n+' 三个不同正因数，属于合数。'];
  },'从 1 到 100 的筛选遵循同一规则。3 本身保留，9、15、27 都要划去。','','倍数的序号');
  inspect('math.bnu-five-upper-factor-window','连续筛两次，哪张号码牌留下','第一步只看 8 的倍数，第二步要求留下的数还能整除 24。',['全部号码','8 的倍数','再查因数'],k=>{
    return [numberCards(24,6,{paint:n=>k&&n%8===0?k===2&&24%n?rose:mint:ice,write:n=>!k||n%8===0?n:''}),
      '1 到 24',k?'先留 3 个':'共 24 个',k===2?'排除 16':'',k===2?'剩 8、24':'',
      ['所有号码都只出现一次。','8、16、24 是范围内的三个 8 的倍数。','24 能被 8 和 24 整除，却不能被 16 整除，留下 2 个号码。'][k]];
  },'最后要同时满足两个条件，因此取交集 8、24。');
  inspect('math.prime-sum-target','还差的数既要凑够 31，又要是质数','固定 7 与 11，分别换上第三张卡片。两条条件要同时满足。',['12','17','13'],k=>{
    const n=[12,17,13][k];
    return [mathBoxes([[7,sky],[11,mint],[n,sun]],46)+txt(118,91,'7＋11＋'+n+'＝'+(18+n),186)+
      txt(118,122,'因数 '+factors(n).join('、'),187,jade,13),
      '目标和 31','当前和 '+(18+n),primeNumber(n)?'是质数':'是合数',n===13?'两项都满足':'继续核对',
      ['12 不是质数，总和也少 1。','17 是质数，但总和为 35。','13 只有 1 和 13 两个正因数。7＋11＋13＝31。'][k]];
  },'先求缺少的加数 31−7−11＝13，再确认 13 是质数。');
  const pascal=(old,next,active,options={})=>{
    const {markOld=-1,colour=orange,hot=false,offset=0,oldFocus=null}=options,
      n=next.length,s=Math.min(33,198/n),a=118-n*s/2,upper=i=>[a+s*(i+1),46],lower=i=>[a+s*(i+.5),109];
    const linked=i=>i===active-1||i===active;
    return old.map((_,j)=>linked(j)?arrow(upper(j),lower(active),colour):'').join('')+
      old.map((v,i)=>tile(upper(i)[0]-s/2,30,s,32,v,i===markOld?warm:linked(i)?sky:ice)).join('')+
      next.map((v,i)=>{
        const g=tile(lower(i)[0]-s/2,93,s,32,v,i===active?warm:ice);
        return hot?tap(0,i+offset,g):g;
      }).join('');
  };
  move('math.build-binomial-row-by-neighbors','从上一行的相邻两数得到下一行','点选下排某一格，追踪它来自哪两个相邻的数。',3,1,6,1,v=>{
    const old=[1,4,6,4,1],n=[1,5,10,10,5,1],i=v-1;
    return [pascal(old,n,i,{hot:true,offset:1}),'第 '+v+' 格',i===0||i===5?'边缘保留 1':old[i-1]+'＋'+old[i],'得到 '+n[i],'从左往右数',
      i===0||i===5?'最外侧只有一个相邻数，边缘继续填 1。':'上一行第 '+i+'、'+v+' 项相加为 '+n[i]+'。'];
  },'从左第三个数来自上一行第二和第三个数，4＋6＝10。','','下一行位置');
  move('math.reconstruct-missing-pascal-entry','同一空格要同时满足两个和','改变上排中间的数，观察下方两个结果是否分别达到 15、20。',8,5,15,1,v=>{
    const a=5+v,z=v+10;
    return [wire([[52,48],[85,106],[118,48],[151,106],[184,48]],teal,2.5)+
      mathBoxes([[5,sky],[v,sun],[10,sky]],47,193,118,34)+tile(55,93,60,35,a,a===15?mint:ice)+tile(121,93,60,35,z,z===20?mint:ice),
      '中间填 '+v,'左和 '+a,'右和 '+z,v===10?'都符合':'继续调节',
      '左边 5＋'+v+'＝'+a+'，右边 '+v+'＋10＝'+z+'。'+(v===10?'两处同时与原记录一致。':'两处尚未同时达到目标。')];
  },'由 15−5＝10 反推空格，再用 10＋10＝20 验算。','','中间数');
  inspect('math.read-yanghui-triangle-coefficients-for-small-binomial-powers','从平方系数行生成立方系数行','上方为 (a＋b)² 的系数。选中下方一项，查看两个来源。',['a³','a²b','ab²','b³'],k=>{
    const a=[1,2,1],z=[1,3,3,1];
    return [pascal(a,z,k,{hot:true}),'三次展开','第 '+(k+1)+' 项','系数 '+z[k],['a³','3a²b','3ab²','b³'][k],
      ['a² 乘 a 给出首项 a³。','a² 乘 b 与 2ab 乘 a 合并，1＋2＝3。','2ab 乘 b 与 b² 乘 a 合并，2＋1＝3。','尾项 b² 乘 b，系数仍是 1。'][k]];
  },'边缘保留 1，中间两项来自相邻系数之和，所以为 1、3、3、1。');
  move('math.locate-copy-errors-in-neighbour-sum-rows','找出相邻求和时抄错的一格','点击抄录行中的数字，逐项比对上一行给出的正确值。',4,1,6,1,v=>{
    const old=[1,4,6,4,1],n=[1,5,10,9,5,1],i=v-1,q=(old[i-1]||0)+(old[i]||0);
    return [pascal(old,n,i,{hot:true,offset:1,colour:n[i]===q?teal:red}),'第 '+v+' 格','抄为 '+n[i],'应为 '+q,n[i]===q?'此项正确':'需要改正',
      n[i]===q?'抄写与相邻求和规则吻合，这一项不需要改。':'上面两个数是 6 与 4，相加应为 10。这一格写成了 9。'];
  },'从左第四项改为 10。第三项的 10 来自 4＋6，同样正确。','','检查位置');


  // Product grids show how each coefficient is produced. Numerical examples
  // can disprove a proposed identity. The symbolic argument establishes one.
  const signText=v=>v<0?'−'+abs(v):'＋'+v;
  const valueTerm=(v,letter='',first=true)=>{
    if(!v)return '0';
    return (v<0?'−':first?'':'＋')+(abs(v)===1&&letter?'':abs(v))+letter;
  };
  const linear=(a,b,x='x')=>valueTerm(a,x)+(b?signText(b):'');
  const factGrid=(outer,terms,products,k=-1)=>{
    const w=140/products.length,x=75;
    return tile(19,73,54,42,outer,sun)+r(terms.length,j=>tile(x+w*j,33,w,36,terms[j],k===j?warm:ice)+tile(x+w*j,73,w,42,products[j],k===j?mint:sky));
  };
  const multiplyGrid=(a,z,cells,focus=[])=>{
    const w=147/z.length,h=114/(a.length+1);
    return r(z.length,j=>tile(71+w*j,21,w,h,z[j],sun))+
      a.map((s,i)=>tile(19,21+h*(i+1),51,h,s,sky)+z.map((t,j)=>{
        const n=i*z.length+j;
        return tile(71+j*w,21+h*(i+1),w,h,cells[n],focus.includes(n)?warm:ice,ink,14);
      }).join('')).join('');
  };
  const termBands=(a,z,label,cancel=false)=>{
    const w=167/Math.max(a,abs(z)),x=39,y=46;
    return r(a,j=>tile(x+j*w,y,w,23,label,sky,ink,13))+
      r(abs(z),j=>tile(x+j*w,84,w,23,label,z<0?rose:mint,ink,13))+
      (cancel&&z<0?r(Math.min(a,-z),i=>l(x+(i+.5)*w,41,x+(i+.5)*w,114,red,1.7)):'' );
  };
  const coeffLab=(id,title,q,lo,hi,start,step,fn,proof,label)=>move(id,title,q,start,lo,hi,step,fn,proof,'',label);
  coeffLab('math.normalize-reversed-binomial-powers-before-factoring','交换括号次序，平方后的符号怎样变','令 t＝a−b，拖动 t。对照 (−t)² 与 t²，再看两个加数提出的公因式。',-3,3,-2,1,v=>{
    const z=v*v,f=3*v+2;
    return [factGrid('t²',['3t','＋2'],['3t³','＋2t²']),'t＝'+v,'(−t)²＝'+z,'t²＝'+z,'总值 '+z*f,
      't＝'+v+' 时，3t³＝'+3*v**3+'，2(−t)²＝'+2*z+'，合计 '+z*f+'。提出 t² 后第二项仍为正 2。'];
  },'(b−a)²＝(a−b)²，故原式＝(a−b)²[3(a−b)＋2]。','差 t');
  inspect('math.factor-common-term','提出 3x 后，怎样乘回去','把共同因式放在左侧，逐一核查上排两项乘回的结果。',['第一项','第二项','合并'],k=>{
    return [factGrid('3x',['2x','＋3'],['6x²','＋9x'],k),'展开检验',k!==1?'3x×2x＝6x²':'',k?'3x×3＝9x':'',k===2?'两项都还原':'',
      ['6x² 中提出 3x，括号中需要 2x。','9x 中提出 3x，括号中需要 3。','两项都由同一个 3x 乘回，括号内是 2x＋3。'][k]];
  },'6x²＋9x＝3x(2x＋3)。');
  coeffLab('math.pull-an-identical-polynomial-factor-out-of-several-terms','把 x−1 整体看成一个因子','例取 a＝2，调节 x。观察 4a 份与减去的 3 份是否使用同一个因子。',-2,5,3,1,v=>{
    const n=v-1;
    return [factGrid('x−1',['4a','−3'],[8*n,(-3)*n]),'a＝2，x＝'+v,'x−1＝'+n,'4a−3＝5','总值 '+5*n,
      '本例 8×('+n+')−3×('+n+')＝5×('+n+')。第二项的负号跟随 3 保留在括号里。'];
  },'把两个 x−1 作为同一因子提出，得 (x−1)(4a−3)。','x');
  coeffLab('math.normalize-opposite-binomial-factors-to-expose-a-common-factor','把 b−a 换成反向的一份','令蓝卡代表 a−b，红卡代表 b−a。调整红卡数，一红一蓝相加为零。',1,5,2,1,v=>{
    return [termBands(5,-v,'t',true)+txt(118,134,'t 代表 a−b',143),'蓝色 5 份','红色 −'+v+' 份','抵消 '+v+' 对','余 '+(5-v)+' 份',
      'b−a＝−(a−b)。所以 5(a−b)＋'+v+'(b−a)＝'+(5-v)+'(a−b)。'];
  },'原题两份相反方向的量抵消两份正向量，结果为 3(a−b)。','红卡数');
  inspect('math.audit-factored-result-for-remaining-common-factors-and-equivalence','等价与分解完全有何区别','每次换一个提出的因式。检查乘回后是否等价，再检查括号里还有没有公因数。',['提 x','提 3x','提 6x'],k=>{
    const v=[1,3,6][k];
    return [factGrid(valueTerm(v,'x'),[12/v+'x',signText(18/v)],['12x²','＋18x']),
      '乘回相等','括号系数',12/v+' 和 '+18/v,'最大公因数 '+6/v,
      ['先提出 x，两个系数仍共有因数 6。','3x(4x＋6) 可以乘回原式，但括号内还能提 2。','把 2 也提到括号外，6x(2x＋3) 内的系数已经互质。'][k]];
  },'3x(4x＋6) 数值等价，继续提出 2，规范结果为 6x(2x＋3)。',1);
  inspect('math.factor-monic-quadratic-by-pairing-integer-sum-and-product','常数积是 10，为什么还要看和','尝试三组常数，用乘法表追踪中间项和常数项。',['2 和 5','1 和 10','−2 和 −5'],k=>{
    const [a,z]=[[2,5],[1,10],[-2,-5]][k],n=a+z;
    return [multiplyGrid(['x',a],['x',z],['x²',valueTerm(z,'x'),valueTerm(a,'x'),a*z],[1,2]),
      '乘积 '+a*z,'和 '+n,'一次项 '+valueTerm(n,'x'),n===7?'与 7x 相同':'一次项不同',
      '常数相乘都是 10。两格一次项合起来是 '+valueTerm(n,'x')+'，'+(n===7?'与目标相同。':'还原不了目标的 7x。')];
  },'2＋5＝7 且 2×5＝10，故 x²＋7x＋10＝(x＋2)(x＋5)。');
  coeffLab('math.use-factorization-to-prove-integer-divisibility-without-enumeration','数值试验和对任意整数的说明','拖动 n，比较原数与提出 3 后的乘积。再看为什么每个整数都成立。',-4,5,2,1,n=>{
    const a=2*n*n,z=3*n;
    return [factGrid(3,['2n²','＋3n'],[3*a,3*z]),'n＝'+n,'括号值 '+(a+z),'原值 '+3*(a+z),'余数 0',
      '当前括号值 2n²＋3n＝'+(a+z)+'，原值为它的 3 倍。个例只能用来检查，通用理由是括号对任意整数 n 都是整数。'];
  },'6n²＋9n＝3(2n²＋3n)。括号是整数，所以原式一定是 3 的倍数。','整数 n');
  coeffLab('math.factor-a-shared-measurement-unit-to-compare-two-quantities','同乘正倍率后两线差多少','把两线都按同一个正倍率放大。拖动乙线右端，观察橙色差段。',1,6,4,.5,v=>{
    const x=36,a=4*v,z=7*v;
    return [l(x,48,x+4*a,48,blue,8)+l(x,99,x+4*a,99,teal,8)+l(x+4*a,99,x+4*z,99,orange,8)+
      dashed([x+4*a,48],[x+4*a,99])+sliderPoint([x+4*z,99],28)+txt(118,132,'差 3k',86),
      'k＝'+v,'甲 4k＝'+a,'乙 7k＝'+z,'差 '+(z-a),
      '乙比甲多 7k−4k＝3k。当前 k＝'+v+'，多 '+3*v+' 个长度单位。'];
  },'k＞0，因此 3k 始终大于零，无需知道具体倍率也能判定乙更长。','倍率 k');
  coeffLab('math.verify-initial-terms-of-a-two-radical-sequence-by-exact-cancellation','以同一中心向两边各分一半','将根号里的 5 暂换为 n。两点以 1/2 为中心，同时向两侧移动。',1,9,5,1,n=>{
    const a=axisLab(-1,2,1),v=root2(n),lo=(1-v)/2,hi=(1+v)/2;
    return [a.g+trace(a.point(lo,56),a.point(hi,56),teal)+a.stem(lo,blue,56)+a.stem(hi,orange,56)+
      txt(a.pos(lo),42,'v',20)+txt(a.pos(hi),42,'u',20)+dashed(a.point(.5,28),a.point(.5,83)),
      '中心 1/2','左移 √'+n+'/2','右移 √'+n+'/2','间距 √'+n,
      'u、v 的常数项 1/2 相减为零，两侧偏移合起来是 √'+n+'。故 u−v＝√'+n+'。'];
  },'分子相减为 (1＋√5)−(1−√5)＝2√5，再除以 2 得 √5。','n');
  inspect('math.bnu-eight-lower-factor-form','分解因式要让最后一步是乘法','同一个多项式有多种写法。按运算先后检查最后一步，以及展开是否等价。',['拆成三项','只提一部分','提完 x','改变符号'],k=>{
    const q=['x²＋4x＋x','x(x＋4)＋x','x(x＋5)','x(x−5)'][k];
    return [labelBand(q,1)+labelBand(['4x＋x＝5x','4x＋x＝5x','x·5＝5x','x·(−5)＝−5x'][k],k===3?3:2,89),
      '最终运算',k<2?'加法':'乘法',k===3?'与原式不同':'与原式相同',k===2?'符合要求':'仍需检查',
      ['只是拆开了 5x，整个式子仍为和。','还有一项 x 在乘积外，最后一步仍是加法。','两项共用的 x 全部提出，乘回去也正好等于原式。','整个式子虽为乘积，展开后的一次项符号却不对。'][k]];
  },'正确分解为 x(x＋5)，既与原式等价，最后一步又是乘法。');
  coeffLab('math.bnu-eight-lower-adjacent','把立方减本身拆成相邻三个整数','选择中间整数 n，观察平方差分解给出的前后两张数字卡。',12,20,17,1,n=>{
    const z=n**3-n;
    return [mathBoxes([[n-1,sky],[n,mint],[n+1,sun]],65)+typed(118,113,'n(n²−1)＝'+z),
      'n＝'+n,'相邻整数','乘积 '+z,'最大 '+(n+1),
      n+'³−'+n+'＝'+n+'×('+n+'²−1)＝'+(n-1)+'×'+n+'×'+(n+1)+'，最大为 '+(n+1)+'。'];
  },'17³−17＝16×17×18，所求最大因子是 18。','中间整数 n');
  inspect('math.bnu-eight-lower-complete','提完 x 后再找一层平方差','逐步拆开 x³−4x，检查末尾是否还有可以分解的因式。',['提 x','拆平方差','乘回'],k=>{
    return [algebraWalk(['x(x²−4)','x(x−2)(x＋2)','x·x²−x·4＝x³−4x'],k),
      '整数系数',k?'一次因式':'二次因式',k?'分解完全':'仍有平方差',k===2?'展开相同':'',
      ['两项先提取 x，括号内仍是两个平方的差。','x²−2²＝(x−2)(x＋2)，三项因式都已是一次。','先乘相反符号的两个括号，得到 x²−4，再乘 x 即可还原。'][k]];
  },'完整分解是 x(x−2)(x＋2)，不能停在 x(x²−4)。');
  inspect('math.bnu-eight-lower-common','把系数和字母次数分别配对','在表格中逐列比较两项。字母列填的是次数，系数列填的是数值。',['系数','a 的次数','b 的次数','组合'],k=>{
    return [ledger([['项','系数','a','b'],['第一项',12,3,1],['第二项',18,2,2],['共有',6,2,1]],(i,j)=>j&&(k===3?j===3:i===k+1)?mint:null,{size:13}),
      '最大公因式','系数 6','次数 2、1',k===3?'6a²b':'',
      ['12 和 18 的最大公因数为 6。','a 的指数分别为 3、2，共同能提出的最高次数为 2。','b 的指数是 1、2，取较小的 1。','合起来 6a²b，乘 2a 和 3b 可分别还原两项。'][k]];
  },'公因式取系数最大公因数和同一字母的最低次数，得到 6a²b。');
  coeffLab('math.bnu-eight-lower-unity','给括号补一个常数，找回末项','调节 k，展开 5m(m＋k)，比较目标一次项 5m。',-2,4,2,1,k=>{
    return [factGrid('5m',['m',signText(k)],['5m²',valueTerm(5*k,'m')],1),
      '展开后','一次系数 '+5*k,'目标 5',k===1?'恒等':'系数不同',
      '5m 乘以 '+k+' 得 '+valueTerm(5*k,'m')+'。'+(k===1?'一次项和二次项都吻合。':'一次项系数尚未等于 5。')];
  },'比较系数，5k＝5，故 k＝1。不能取 m＝0 的单个例子判定恒等。','括号常数 k');
  coeffLab('math.bnu-eight-lower-tiles','沿公共宽边拼成长方形','两块长方形的长分别为 7 与 11，拖动共用宽度 x。',2,9,5,1,v=>{
    const y=125-10*v;
    return [tile(28,y,70,10*v,'7x',sky)+tile(98,y,110,10*v,'11x',mint)+
      txt(63,139,7,38)+txt(153,139,11,39)+pointer([98,y],10),
      '宽 x＝'+v,'左面积 '+7*v,'右面积 '+11*v,'共 '+18*v,
      '面积和为 7×'+v+'＋11×'+v+'＝'+18*v+'，正好等于共同宽度的 18 倍。'];
  },'7x＋11x＝(7＋11)x＝18x。','宽 x');
  coeffLab('math.bnu-eight-lower-grouped','用有向条带比较 a−b 和 b−a','蓝条向右表示 9 份 a−b，橙条按相反方向扣除。改变橙色份数。',1,9,4,1,n=>{
    const P=[33,48],Q=[204,48],S=[204,88],E=[204-19*n,88];
    return [arrow(P,Q,blue)+arrow(S,E,orange)+repeatedTicks([33,69],[204,69],9)+
      dashed(E,[E[0],122])+seg([33,121],[E[0],121],teal,4),
      '取 t＝a−b','蓝 9t','橙 −'+n+'t','余 '+(9-n)+'t',
      '条带只表示 t 的系数。b−a＝−t，故两项合并为 (9−'+n+')t＝'+(9-n)+'t。'];
  },'k＝9−4＝5。','b−a 的系数');
  move('math.bnu-eight-lower-corners','从四个角各去一小块','大正方形边长为 13 厘米。调节四个角同步剪去的小正方形边长。',3,1,6,1,v=>{
    const a=8*v;
    return [sq(66,26,104,mint,teal,1.6)+r(4,j=>sq(j%2?170-a:66,j>1?130-a:26,a,rose,red,1.3))+sliderPoint([66+a,26],8),
      '总面积 169','每角 '+v*v,'去掉 '+4*v*v,'剩 '+(169-4*v*v),
      '四个小正方形合计 4×'+v+'²＝'+4*v*v+' 平方厘米，剩余 '+(169-4*v*v)+' 平方厘米。'];
  },'13²−4×3²＝13²−6²＝(13＋6)(13−6)＝133 平方厘米。','厘米','小正方形边长');
  coeffLab('math.bnu-eight-lower-extract','匹配完全平方中的两个系数','先从原式提出 3，目标变为 x²−6x＋9。调节 a，核实 (x−a)²。',-4,5,2,1,v=>{
    return [multiplyGrid(['x',-v],['x',-v],['x²',valueTerm(-v,'x'),valueTerm(-v,'x'),v*v],[1,2]),
      '先提取 3','一次系数 '+(-2*v),'常数 '+v*v,v===3?'两项吻合':'比较 −6、9',
      '两格交叉项合计 '+valueTerm(-2*v,'x')+'，常数项为 '+v*v+'。'+(v===3?'得到目标式。':'要同时满足一次系数 −6 和常数 9。')];
  },'3(x−a)² 的一次系数是 −6a，给定为 −18，因此 a＝3，常数项也吻合。','a');


  coeffLab('math.bnu-eight-lower-priority','平方和与平方差哪一个还能分解','拖动 x，对比 x²＋4 与 x²−4。曲线与横轴相交的位置给出实根。',-3,3,2,.5,v=>{

    const chart=(z,c)=>{

      const f=x=>[116+x*26,105-(x*x+z)*5.6];
      return wire(rangeN(61).map(i=>f(-3+i/10)),c,2.2)+mark(f(v),c,4.3);
    };
    return [arrow([27,105],[211,105],ink)+arrow([116,135],[116,20],grey)+dashed([116+26*v,25],[116+26*v,131])+chart(4,blue)+chart(-4,teal)+
      txt(64,121,'−2',25)+txt(168,121,'2',25)+sliderPoint([116+26*v,105],26),
      'x＝'+v,'蓝 '+fmt(v*v+4),'绿 '+fmt(v*v-4),'绿色有零点',
      '蓝线 x²＋4≥4，始终没有实根。绿线 x²−4 在 ±2 处取零，可以继续分解成两个实系数一次因式。'];
  },'2x⁴−32＝2(x²＋4)(x−2)(x＋2)，在实系数范围只有 x²−4 可以继续拆分。','x');
  coeffLab('math.bnu-eight-lower-four-parts','两块正方形之间缺哪两块','两块边长分别为 a 与 3 的正方形放在对角。调节 a，观察两个空位的形状。',2,8,5,1,v=>{
    const a=10*v,w=30,x=64,y=24;
    return [tile(x,y,a,a,'a²',sky)+tile(x+a,y+a,w,w,'9',mint)+tile(x+a,y,w,a,'3a',sun)+tile(x,y+a,a,w,'3a',sun)+
      sliderPoint([x+a,y+a+w],10),
      '边长 '+(v+3),'每块缺 '+3*v,'两块缺 '+6*v,'要 2 块',
      '每个橙色空位长、宽分别为 '+v+' 和 3，面积为 '+3*v+'。两个空位合计 '+6*v+'。'];
  },'(a＋3)²−a²−9＝6a，每块长方形面积 3a，需两块。','a');
  coeffLab('math.bnu-eight-lower-reduced','约分之后，缺少的点仍然缺少','拖动 x 比较分子、分母。注意 x＝6 时分母发生什么。',2,10,5,1,v=>{
    const a=axisLab(2,10,2),z=v-6;
    return [a.g+seg(a.point(2,55),a.point(10,55),teal,3)+d(...a.point(6,55),5,paper,red,2.5)+
      sliderPoint(a.point(v),a.s)+typed(118,34,'允许范围中排除 6'),
      'x＝'+v,'分子 '+(v*v-36),'分母 '+z,z?'商 '+(v+6):'分母为零',
      z?'分子＝(x−6)(x＋6)，分母为 '+z+'，约分得到 x＋6＝'+(v+6)+'。':'原式为 0/0，没有意义。即使简式在 6 处有值，也不能补回原式的缺口。'];
  },'先提出公因式 x−6，确认它不为零后才能约去，结果为 x＋6，仍要求 x≠6。','x');
  inspect('math.factorization-two-checks','用面积模型核对 x²＋5x','为看面积，示例取 x＝4。检查条带宽度与右端是否已写成乘积。',['x(x＋4)','分成三项','x(x＋5)'],k=>{
    const n=k?5:4;
    return [tile(28,38,80,80,'x²',sky)+
      (k===1?tile(108,38,40,80,'2x',sun)+tile(148,38,60,80,'3x',mint):tile(108,38,20*n,80,n+'x',mint))+
      txt(118,134,'共同高度 x',132),
      '核对右端',k?'条带宽 5':'条带宽 4',k===1?'最后是加法':'最后是乘法',k===2?'符合分解':'还不符合',
      ['x(x＋4) 只还原 4x，少一个 x。','拆为 2x＋3x 可以得到原面积，但整个式子还没有写成乘积。','完整长为 x＋5，高为 x，乘积展开恰为 x²＋5x。'][k]];
  },'乘法分配律可以逆用，x²＋5x＝x(x＋5)。');
  coeffLab('math.retain-the-unit-after-extracting-an-entire-term','提取 3x 后末项怎么保留','改变括号末项 k，展开 3x(2x＋k)。比较 x 项与原式。',0,4,0,1,k=>{
    return [factGrid('3x',['2x',signText(k)],['6x²',valueTerm(3*k,'x')],1),
      '原式末项 3x','展开末项',valueTerm(3*k,'x'),k===1?'完全还原':'一次项不同',
      '3x 与常数 '+k+' 相乘，得到 '+valueTerm(3*k,'x')+'。'+(k===0?'整个末项都漏掉了。':k===1?'恰好还原 3x。':'一次项系数过大。')];
  },'3x 除以自身的形式商为 1，完整分解是 3x(2x＋1)。','常数 k');


  const partKeys=(names,values,k)=>{
    const q=names.map((s,i)=>[s,k===i?warm:ice]);
    return mathBoxes(q,51)+arrow([118,75],[118,92],muted)+tile(59,96,118,32,values[k],mint);
  };
  inspect('math.monomial-read-coefficient-and-total-degree','负号属于系数，次数看哪里','把 −7x²y 的数字和字母因数分开。选择不同的因数看它贡献什么。',['−7','x²','y'],k=>{
    return [partKeys(['−7','x²','y'],['系数 −7','x 的指数 2','y 的指数 1'],k),
      '单项式 −7x²y','系数 −7','次数 2＋1','共 3 次',
      ['数字因数包括负号，系数为 −7。它不计入次数。','x² 提供 2 次，还有一个字母 y。','y 没写指数表示指数为 1，故总次数为 2＋1＝3。'][k]];
  },'次数只加各字母的指数，得到 3。系数为 −7。');
  inspect('math.polynomial-membership-variable-in-denominator-or-power','分母里是数字还是字母','选中一个式子，分别看它的分子、分母。先核实分母能否并入常数系数。',['3/x＋2','1/(x＋2)','x/3＋2'],k=>{
    return [tile(39,30,103,38,[3,1,'x'][k],sky)+l(32,76,149,76,ink,2)+tile(39,85,103,38,['x','x＋2',3][k],k===2?mint:rose)+
      (k===1?'':txt(178,82,'＋2',54)),
      '分母检查',k===2?'非零常数':'含字母',k===2?'系数为 1/3':'不能并为常数',k===2?'是整式':'不是整式',
      ['3 除以 x，分母中的 x 不能并入常数系数。','分母 x＋2 随 x 变化，整个式子不是整式。','x/3 可写成 (1/3)x，和常数 2 相加仍为整式。'][k]];
  },'x/3＋2 是整式，常数分母 3 可以并入 x 的系数。');
  const likeTermGrid=(letters,source,candidate)=>{
    const list=[['项',...letters],[...source],[...candidate]];
    return ledger(list,(i,j)=>j&&i?(source[i]===candidate[i]?mint:rose):null,{weights:[1.8,...letters.map(()=>1)]});
  };
  inspect('math.combine-like-terms-same-variables-and-exponents','把字母按 x、y、z 对齐','目标 −4xy²。切换候选项，表格中只比较各字母的指数，缺少的字母记为 0。',['5x²y','−4x²z','5y²x'],k=>{
    const T=[['5x²y',2,1,0],['−4x²z',2,0,1],['5y²x',1,2,0]][k];
    return [likeTermGrid(['x','y','z'],['−4xy²',1,2,0],T),'绿色表示相同','目标 1、2、0','候选 '+T.slice(1).join('、'),k===2?'同类项':'不能合并',
      ['x、y 的次数对调了，字母相同仍不能合并。','缺少 y，又增加 z，单看系数 −4 会误判。','5y²x＝5xy²，指数都相同，字母次序不影响。'][k]];
  },'同类项中各字母及其次数相同。5y²x 符合。');
  coeffLab('math.polynomial-degree-after-combine-and-constant-term','把 x 调到零，哪一项留下','逐项观察 4x²−3x＋8 的值。调节 x，看哪个数字与 x 无关。',-3,3,2,1,v=>{
    return [ledger([['项','4x²','−3x','＋8'],['值',4*v*v,-3*v,8]],(i,j)=>i===3?warm:null),
      'x＝'+v,'前两项和 '+(4*v*v-3*v),'常数 8','总值 '+(4*v*v-3*v+8),
      '含 x 的两项当前分别为 '+4*v*v+' 和 '+(-3*v)+'。'+(v?'常数项始终为 8。':'令 x＝0 后，只剩下常数项 8。')];
  },'4 与 −3 是含字母项的系数，独立出现的 ＋8 才是常数项。','x');
  inspect('math.subtract-polynomials-change-all-subtrahend-signs','括号前的减号要传到几项','原式 (3x＋2)−(x−5)。把外面的减号看成乘 −1，检查两次分配。',['先乘 x','再乘 −5','合并'],k=>{
    return [factGrid('−1',['x','−5'],['−x','＋5'],k),
      '3x＋2 保留',k!==1?'−1×x＝−x':'',k?'−1×(−5)＝5':'',k===2?'结果 2x＋7':'',
      ['减去整个括号，第一项 x 变成 −x。','第二项 −5 也乘 −1，变为正 5。','展开为 3x＋2−x＋5，合并得 2x＋7。后一个括号贡献的常数是 ＋5。'][k]];
  },'问题只问后括号中的常数展开后如何出现，应为 ＋5。');
  add('math.determine-which-inputs-remain-after-terms-cancel-in-a-polynomial','缺少 a 还能计算吗','先保持 b 不变并改变 a，再改变 b。看两组同类项的和。',[R('a',0,8,3),R('b',0,8,4)],(a,z)=>{
    return [board('按字母分组','5a−5a＝0','2b＋3b＝'+5*z,'总值 '+5*z,
      ledger([['组','第一项','第二项'],['a',5*a,-5*a],['b',2*z,3*z]],(i,j)=>j?tints[j-1]:null))+
      rail(0,a,0,8,173,36,101)+rail(1,z,0,8,173,222,101),
      '两项含 a 的数值分别为 '+5*a+' 和 '+(-5*a)+'，相加为零。剩下 5b＝'+5*z+'。',
      '5a＋2b−5a＋3b＝(5−5)a＋(2＋3)b＝5b，知道 b 就够了。'];
  });
  move('math.assemble-a-floor-area-polynomial-from-nonoverlapping-rooms','同样长度的两间房怎样合计面积','两个长方形的长都是 x 米。左右移动右墙，房间的宽度分别保持 4 和 3 米。',5,2,10,1,v=>{
    const w=15*v;
    return [tile(39,25,w,60,'4x',sky)+tile(39,85,w,45,'3x',mint)+sliderPoint([39+w,85],15),
      '长 '+v+' m','上 '+4*v+' m²','下 '+3*v+' m²','合计 '+7*v+' m²',
      '相同长度 '+v+' 米乘宽度总和 4＋3，面积为 7×'+v+'＝'+7*v+' 平方米。'];
  },'两间房不重叠，面积相加为 7x。代入 x＝5，得到 35 平方米。','米','长 x');
  inspect('math.stock-change-by-package-size','用整箱记录练习册的进出','每箱 x 本，从早晨 9 箱开始，按时间顺序查看剩余库存。',['早晨','发出 5 箱','收到 8 箱'],k=>{
    const n=[9,4,12][k];
    return [numberCards(12,4,{paint:i=>i>n?ice:k===2&&i>4?mint:sky,write:i=>i>n?'':'x'}),'每箱 x 本','共 '+n+' 箱','库存 '+n+'x 本',k===2?'系数 12':'',
      ['早晨有 9 箱，即 9x 本。','发出 5 箱，余 4 箱，共 4x 本。','下午收到 8 箱，4＋8＝12 箱，库存为 12x 本。'][k]];
  },'题目问的是箱数，即 9−5＋8＝12。');
  inspect('math.merge-shopping-lists-before-pricing','把两张购物单按商品合并','蓝色一列记本子，绿色一列记笔。切换当前购物单再求合计。',['甲','乙','合计'],k=>{
    const x=[3,5,8][k],y=[2,1,3][k];
    return [ledger([['购物单','本子 x','笔 y'],['甲',3,2],['乙',5,1],['合计',8,3]],(i,j)=>j===k+1?tints[i?i-1:2]:null),
      '总价中的项',x+'x',valueTerm(y,'y',false),'x 的系数 '+x,
      '本子 '+x+' 本，笔 '+y+' 支，价格为 '+x+'x'+valueTerm(y,'y',false)+'。只数本子得到 x 项系数 '+x+'。'];
  },'合计有 3＋5＝8 本、2＋1＝3 支笔，总价为 8x＋3y，x 的系数是 8。');
  coeffLab('math.cancel-one-term-to-obtain-a-monomial','让一次项恰好抵消','在 6x²−4x 上加 kx。拖动 k，观察橙色系数点何时回到零。',0,8,3,1,v=>{
    const a=axisLab(-4,4,2),P=a.point(-4,53),Q=a.point(v-4,53);
    return [a.g+lineLink(P,Q)+sliderPoint(Q,a.s)+a.stem(0,grey,43),
      '二次项 6x²','原系数 −4','加上 '+v,'余 '+(v-4),
      '一次项系数 −4＋'+v+'＝'+(v-4)+'。'+(v===4?'这一项消失，恰好只剩 6x²。':'只要系数不为 0，就仍有一次项。')];
  },'令 −4＋k＝0，得到 k＝4。','k');
  inspect('math.bnu-seven-upper-terms','系数相同与字母次数相同','与 −4ab² 对照。把候选项的字母先按 a、b 排列，再比较两列指数。',['5a²b','7ab','3b²a','−4a'],k=>{
    const z=[['5a²b',2,1],['7ab',1,1],['3b²a',1,2],['−4a',1,0]][k];
    return [likeTermGrid(['a','b'],['−4ab²',1,2],z),'目标 a¹b²','候选次序  a、b',z.slice(1).join('、'),k===2?'可以合并':'不能合并',
      ['a 和 b 的次数与目标相反。','b 的指数为 1，不是 2。','3b²a＝3ab²，与 −4ab² 合并后为 −ab²。','虽然同样带 −4，但少了 b²。'][k]];
  },'相同字母的次数都一致时，才能把系数相加。');
  inspect('math.bnu-seven-upper-simplify','看见省略的系数 −1','先恢复 −x 的系数，再选中两项 x。不同颜色表示不同的字母部分。',['补系数','选同类项','合并'],k=>{
    return [mathBoxes([[k===0?'−1x':'−x',sky],['＋6y',mint],['−4x',sky]],53)+
      txt(118,111,['−x＝(−1)x','−x−4x','−5x＋6y'][k],175),
      '按字母归类','x 的系数 −1','另一个 −4','合并后 −5',
      ['单独的 −x 是负一倍的 x。','6y 不含 x，合并 x 项时要先放在旁边。','x 的系数是 −1＋(−4)＝−5。'][k]];
  },'化简为 −5x＋6y，所求系数是 −5。');
  coeffLab('math.bnu-seven-upper-minus','把第二个括号整体取反','以 9x−(2x−n) 观察常数项。调节 n，留意后面两个符号同时改变。',1,9,5,1,v=>{
    return [factGrid('−1',['2x','−'+v],['−2x','＋'+v],1),
      '括号外 9x','合并得 7x','常数 ＋'+v,'7x＋'+v,
      '减去 (2x−'+v+')，等价于加上 −2x＋'+v+'。常数项为 '+v+'。'];
  },'9x−(2x−5)＝9x−2x＋5＝7x＋5，常数项是 5。','n');
  coeffLab('math.bnu-seven-upper-restore','两个 3a 抵消后还有几个 b','改变后括号中减去的 b 的份数 n，观察 (3a＋b)−(3a−nb)。',1,6,2,1,v=>{
    return [factGrid('−1',['3a',valueTerm(-v,'b')],['−3a',valueTerm(v,'b',false)],1),
      '3a−3a＝0','原有 b','又加 '+v+' 份','合计 '+(v+1)+'b',
      '减去括号后，负的 b 项变正。原来有 1 份，加上 '+v+' 份，共 '+(1+v)+' 份 b。'];
  },'b＋2b＝3b，系数为 3。','后括号中的 n');
  move('math.bnu-seven-upper-inner','地砖沿一边贴合，周长扣几次','用两块周长 24 厘米的长方形地砖示范。改变共边长度，每块周长不变。',5,3,9,1,v=>{
    const h=v*10,w=(12-v)*10,T=boxPoints(118-w,78-h/2,2*w,h);
    return [paint(T)+dashed(mix(T[0],T[1]),mix(T[2],T[3]),red,3)+textSide(T,3,v,11),
      '周长和 48','共边长 '+v,'扣掉 '+2*v,'外周 '+(48-2*v),
      '贴合线在两块原砖的周长里各算过一次，拼合后要扣除两次。外周长 48−2×'+v+'＝'+(48-2*v)+' 厘米。'];
  },'每块周长 24，沿长 5 厘米的一边相接，外周长为 38 厘米。','厘米','共边长');
  coeffLab('math.bnu-seven-upper-rules','先加四再乘三，谁也跟着乘了','调节输入 x，先观察中间值，再比较整个和乘 3 与只乘 x 的差别。',-3,8,2,1,v=>{
    const q=3*(v+4);
    return [mathBoxes([[v,sky],[v+4,mint],[q,sun]],77)+txt(86,43,'＋4',43)+txt(152,43,'×3',43)+
      arrow([41,50],[95,50])+arrow([121,50],[176,50]),
      '输入 '+v,'中间值 '+(v+4),'输出 '+q,'3x＋4 为 '+(3*v+4),
      '先算 '+v+'＋4＝'+(v+4)+'，再把整个中间值乘 3，得到 '+q+'。常数 4 也要乘 3。'];
  },'正确表达式是 3(x＋4)，展开后为 3x＋12。','输入 x');
  inspect('math.bnu-seven-upper-degree','多项式次数要在合并前还是合并后看','选中三次项，合并它们的系数，再检查最高非零项。',['找最高项','合并系数','剩余各项'],k=>{
    return [ledger([['次数',3,2,0],['原系数','3、−3',5,1],['合并',0,5,1]],(i,j)=>i===(k===2?2:1)&&j?mint:null),
      '三次系数',k?'3−3＝0':'3 和 −3',k?'最高为 5x²':'',k===2?'二次式':'',
      ['表面看有两项次数为 3，需先合并。','3x³−3x³＝0，这一项全部消去。','剩余 5x²＋1，最高非零项的次数为 2。'][k]];
  },'合并同类项以后判断多项式次数，这里为二次式。');
  coeffLab('math.bnu-seven-upper-expand','负数分配到负的常数项','改变括号外的整数系数 m，展开 m(x−4)，检查常数的符号。',-5,5,-3,1,v=>{
    return [factGrid(v,['x','−4'],[valueTerm(v,'x'),-4*v],1),'m＝'+v,'常数 (−4)m','结果 '+(-4*v),v<0?'负负得正':v>0?'正负得负':'零',
      '括号内的常数是 −4，乘外面的 '+v+'，得到 '+(-4*v)+'。'];
  },'−3(x−4)＝−3x＋12，常数项为 12。','外面系数 m');
  inspect('math.reconstruct-a-missing-cross-product-in-a-grid','从乘法表补上漏掉的格子','表头分别是两个括号的项。依次核对 2x²、8x、12 之外还缺哪一格。',['乘 2x','乘 3','一次项','对照记录'],k=>{
    const focus=[[0,1],[2,3],[1,2],[2]][k];
    return [multiplyGrid(['2x',3],['x',4],['2x²','8x','3x','12'],focus),
      '四个乘积','记录有 8x','正确为 11x','差 3x',
      ['2x 与 x、4 对应的乘积为 2x²、8x。','3 与 x、4 对应的乘积为 3x、12。','两项一次项相加，8x＋3x＝11x。','记录中的一次项只有 8x，缺少 3 乘 x 这一格。'][k]];
  },'正确展开为 2x²＋11x＋12，漏掉了 3x。');


  inspect('math.enclose-signed-tail-for-subtraction','把三项收进带减号的括号','从 14−8＋3−2 出发。展开候选括号，逐个比对后面三个符号。',['8＋3−2','8−3−2','8−3＋2'],k=>{
    const u=k?-3:3,v=k===2?2:-2;
    return [ledger([['位置',1,2,3],['括号内','8',signText(u),signText(v)],['展开后','−8',signText(-u),signText(-v)],['原式','−8','＋3','−2']],
      (i,j)=>j===2&&i?i===1||(i===2&&u===-3)||(i===3&&v===2)?mint:rose:null,{weights:[1.4,1,1,1]}),
      '外面减号','展开后和','14−8'+signText(-u)+signText(-v),'＝'+(14-8-u-v),
      ['中间项和末项还要翻转符号。','中间项已经对应，末项展开后却是 ＋2。','括号里为 8−3＋2，外面的减号让三个项都改变符号。'][k]];
  },'14−(8−3＋2)＝14−8＋3−2。');
  inspect('math.identify-constant-by-zeroing-all','让两个字母依次归零','跟踪 7x²−5＋3y。先给 x 和 y 取示例值 1，再分别调到 0。',['都为 1','x 为零','两者为零'],k=>{
    const x=k?0:1,y=k===2?0:1;
    return [ledger([['项','7x²','−5','3y'],['值',7*x*x,-5,3*y]],(i,j)=>i===2&&j?warm:null),
      'x＝'+x+'，y＝'+y,'7x²＝'+7*x*x,'3y＝'+3*y,'总值 '+(7*x*x-5+3*y),
      '代入以后含字母两项分别为 '+7*x*x+'、'+3*y+'，中间的 −5 从来不随字母变化。'];
  },'把所有字母都取 0 只留下常数项，故为 −5。');
  inspect('math.distribute-a-signed-monomial-across-all-terms','负的单项式要乘遍三个项','选中括号里的一项，查看 −2x 与它相乘时的系数与次数。',['3x²','−x','＋5'],k=>{
    return [factGrid('−2x',['3x²','−x','＋5'],['−6x³','2x²','−10x'],k),
      '分配律','系数 '+[-6,2,-10][k],'次数 '+[3,2,1][k],['−6x³','＋2x²','−10x'][k],
      ['−2 乘 3 为 −6，x 与 x² 相乘得到 x³。','两个负号相乘变正，x 与 x 相乘得 x²。','常数 5 也要乘 −2x，得到 −10x。'][k]];
  },'三个乘积合并为 −6x³＋2x²−10x。');
  inspect('math.expand-linear-by-linear-polynomial-with-all-four-pairs','把二次项、交叉项和常数分别读出来','展开 (x＋3)(x−5)，按次数高低选中表格中的乘积。',['二次项','一次项','常数项'],k=>{
    return [multiplyGrid(['x',3],['x','−5'],['x²','−5x','3x','−15'],[[0],[1,2],[3]][k]),
      '乘积合并',k===0?'x×x＝x²':'',k===1?'−5x＋3x＝−2x':'',k===2?'3×(−5)＝−15':'',
      ['第一格给出 x²。','两格一次项不能漏掉，系数为 −5＋3＝−2。','末格是常数项，3 乘 −5 得 −15。'][k]];
  },'按次数整理为 x²−2x−15。');
  inspect('math.predict-product-degree-and-leading-coefficient-before-expanding','最高次只能来自哪一对','将两个括号里每一项相乘。按次数点亮各格，检查三次项是否有同类项。',['三次','二次','一次','常数'],k=>{
    const V=['−6x³','−2x²','2x','15x²','5x','−5'];
    return [multiplyGrid(['−2x',5],['3x²','x','−1'],V,[[0],[1,3],[2,4],[5]][k]),
      '按降幂排列','次数 '+(3-k),'合并后',['−6x³','13x²','7x','−5'][k],
      ['只有 −2x 与 3x² 相乘得到三次项，系数为 −6。','−2x² 与 15x² 合为 13x²。','2x 与 5x 合为 7x。','常数项是 5 乘 −1，得到 −5。'][k]];
  },'按降幂排列的首项为 −6x³，最高次项只有这一格，不会被消去。');
  inspect('math.divide-monomials-by-coefficient-and-variable-factors','系数做除法，指数怎样相减','在 xy≠0 的条件下，把 (−18x⁵y²)÷(6x²y) 按因子分列。',['系数','x 的次数','y 的次数','合并'],k=>{
    return [ledger([['','系数','x 指数','y 指数'],['被除',-18,5,2],['除以',6,2,1],['所得',-3,3,1]],(i,j)=>j&&(k===3?j===3:i===k+1)?mint:null,{size:12}),
      'xy≠0','−18÷6＝−3','5−2＝3','2−1＝1',
      ['系数单独相除，负号保留。','五个 x 约去两个，还剩三个，即 x³。','两个 y 约去一个，还剩 y。','数字系数 −3 与字母部分 x³y 相乘得 −3x³y。'][k]];
  },'非零条件保证能约去 x 和 y。原式化为 −3x³y。');
  inspect('math.divide-each-polynomial-term-by-the-same-nonzero-monomial','分子三项都除以 4x','按列从下向上看，用同一个非零单项式除每一项。',['第一项','第二项','第三项'],k=>{
    return [factGrid('4x',['3x²','−2x','＋1'],['12x³','−8x²','4x'],k),
      'x≠0','本列商',['3x²','−2x','1'][k],'再逐列乘回',
      ['12x³÷4x＝3x²。','−8x²÷4x＝−2x，负号保留。','4x÷4x＝1，末项没有消失。'][k]];
  },'把各项的商相加得到 3x²−2x＋1。');
  inspect('math.recognize-factorization-as-an-equivalent-product-of-polynomials','最后一步是乘，还是加','比较 x²＋4x 的三种候选改写。先检查展开值，再看整体写法。',['拆成三项','共同提 x','另加一项'],k=>{
    const q=['x²＋2x＋2x','x(x＋4)','x(x＋4)＋1'][k];
    return [labelBand(q,1)+labelBand(k===2?'x²＋4x＋1':'x²＋4x',k===2?3:2,89),
      '展开对照',k===2?'多出常数 1':'等价',k===1?'末步为乘法':'末步为加法',k===1?'符合条件':'',
      ['只是把 4x 分成了两项。','x² 和 4x 各有因式 x，提取后得到 x(x＋4)。','额外的 ＋1 改变了原式的值。'][k]];
  },'等价且写成整式乘积的选项为 x(x＋4)。');
  inspect('math.group-terms-to-create-repeatable-polynomial-factors','分组后两行还剩同样的因式吗','把 xy＋2x＋3y＋6 按前两项和后两项分组。逐行提出因式。',['第一行','第二行','公共括号'],k=>{
    return [multiplyGrid(['x',3],['y',2],['xy','2x','3y',6],[[0,1],[2,3],[0,1,2,3]][k]),
      '分组提取',k!==1?'x(y＋2)':'',k?'3(y＋2)':'',k===2?'同有 y＋2':'',
      ['第一行提取 x，剩 y＋2。','第二行提取 3，末项 6÷3＝2，仍为 y＋2。','分组后为 x(y＋2)＋3(y＋2)，还可进一步写成 (x＋3)(y＋2)。'][k]];
  },'两行各提出本行因式后，正确的中间式是 x(y＋2)＋3(y＋2)。');
  coeffLab('math.evaluate-by-factoring-to-match-a-given-sum-or-difference','只用和与差，算出两平方之差','固定 a＋b＝11，改变差。对照左方两块面积与右方等长条带的读数。',1,9,3,2,v=>{
    const a=(11+v)/2,z=(11-v)/2,s=8.5,Q=[41,31];
    return [sq(...Q,s*a,mint,teal,1.5)+sq(...Q,s*z,rose,red,1.5)+
      b(143,27,s*v,93.5,sky,0,blue,1.2)+txt(177,139,'拼成一条',66,muted,11),
      'a＋b＝11','a−b＝'+v,'a²−b²','＝'+11*v,
      '示例 a＝'+a+'、b＝'+z+'。平方差为 '+a*a+'−'+z*z+'＝'+11*v+'，正好等于 11×'+v+'。'];
  },'平方差公式直接给出 (a＋b)(a−b)＝11×3＝33。','差 a−b');
  coeffLab('math.derive-and-use-square-pattern-for-integers-ending-in-five','末位为 5 的数平方，前面几位怎样算','改变十位 n，个位固定 5。观察展开表中两格交叉项相加的效果。',1,9,8,1,v=>{
    const n=10*v+5;
    return [multiplyGrid([10*v,5],[10*v,5],[100*v*v,50*v,50*v,25],[0,1,2]),
      '原数 '+n,'百位以上',v+'×'+(v+1)+'＝'+v*(v+1),'结果 '+n*n,
      '前面三格合计 '+100*v*v+'＋'+100*v+'＝'+100*v*(v+1)+'，再加右下角的 25，得到 '+n*n+'。'];
  },'(10n＋5)²＝100n(n＋1)＋25。85² 的百位以上部分为 8×9＝72，结果 7225。','十位 n');
  coeffLab('math.use-a-nonnegative-square-to-prove-a-bound-and-equality-case','用平方的下界定位最小值','横向拖动图中点，比较 (t−4)²＋2 与虚线高度 2。',0,8,2,.5,v=>{
    const P=(t,n=(t-4)**2+2)=>[39+20*t,130-5.85*n],q=(v-4)**2+2;
    return [arrow(P(0,0),P(8.6,0),ink)+arrow(P(0,0),P(0,19),ink)+dashed(P(0,2),P(8,2),ochre,1.9)+
      wire(rangeN(81).map(i=>P(i/10)),teal,2.8)+mark(P(4),orange,4)+txt(27,P(0,2)[1]+4,'2',14)+sliderPoint(P(v),20),
      't＝'+v,'差 '+(v-4),'平方 '+(v-4)**2,'总值 '+q,
      '当前 (t−4)²＝'+(v-4)**2+'，加 2 得 '+q+'。'+(v===4?'碰到下界 2。':'只要差非零，平方就大于零。')];
  },'对每个实数 t，(t−4)²≥0，且 t＝4 时取到零，所以最小值为 2。','t');
  coeffLab('math.form-quotient-from-a-variable-count-or-rate-with-units','平均装卡片还要看有没有余数','共有 420 张卡片，改变盒数 n。每个格子表示一盒，橙条提示余数。',1,12,7,1,n=>{
    const z=Math.floor(420/n),a=420%n;
    return [numberCards(n,Math.min(4,n),{height:83,top:25,write:()=>z,paint:()=>sky})+txt(118,130,'余下 '+a+' 张',149,a?ochre:jade),
      '盒数 '+n,'平均 420/n','每盒 '+z+' 整张',a?'不能恰好分完':'可均分完',
      '平均数为 420÷'+n+'＝'+fraction(420,n)+'。'+(a?'若逐张装入，每盒先装 '+z+' 张还余 '+a+' 张。':'每盒正好 '+z+' 张。')];
  },'平均数为 420/n，n 是正整数。逐张不剩地装完还要求 n 整除 420。','盒数 n');
  coeffLab('math.rewrite-rational-expression-using-a-given-common-denominator','给分母补上相同的因式','x≠0。分子分母同乘 kx，检查何时分母刚好等于 12x²。',1,7,3,1,v=>{
    return [ledger([['原式','同乘','新式'],[5,valueTerm(v,'x'),5*v+'x'],['3x',valueTerm(v,'x'),3*v+'x²']],(i,j)=>j&&i===2?mint:null),
      '分母倍率',valueTerm(v,'x'),'新分子 '+5*v+'x',v===4?'达到目标':'目标 12x²',
      '分母 3x×'+valueTerm(v,'x')+'＝'+3*v+'x²。分子同步乘 '+valueTerm(v,'x')+'，得到 '+5*v+'x。'];
  },'x≠0，12x²÷3x＝4x，所求分子为 5×4x＝20x。','k');
  inspect('math.solve-quadrilateral-angles-from-a-shared-variable-and-check-convexity','将四个内角合成一周再分份','四边形内角和为 360°。按 2∶3∶4∶3 把一周分成四组，每小份等大。',['2 份','3 份甲','4 份','3 份乙'],k=>{
    const a=[0,2,5,9,12],n=a[k+1]-a[k];
    return [r(4,j=>arcPath(centre,52,a[j]*30-90,a[j+1]*30-90,j===k?gold:tints[j],0,true))+
      r(12,i=>seg(centre,orb(i*30-90,52),ink,a.includes(i)?2.3:1)),
      '共 12 份','每份 30°','选中 '+n+' 份','合计 '+n*30+'°',
      '四角的比表示 2＋3＋4＋3＝12 份。选中的 '+n+' 份为 '+n*30+'°，每小份都是 30°。'];
  },'把四边形内角和 360° 除以 12，得到 30°。');
  coeffLab('math.sort-evaluated-polynomial-factors-and-use-their-differences-to-recover-a-missing-value','因式原顺序与数卡大小顺序','将 t、t−3、t＋3 分别求值，再把三张卡从小到大排列。',3,12,8,1,v=>{
    return [mathBoxes([[v,sky],[v-3,mint],[v+3,sun]],43)+arrow([51,62],[112,90],blue)+
      arrow([118,62],[57,90],teal)+arrow([184,62],[184,90],ochre)+mathBoxes([[v-3,mint],[v,sky],[v+3,sun]],110),
      '代入 t＝'+v,'最小 '+(v-3),'中间 '+v,'最大 '+(v+3),
      '因式值按原顺序为 '+v+'、'+(v-3)+'、'+(v+3)+'。从小到大应先写 t−3，再写 t、t＋3。'];
  },'t＝8 时先得到 8、5、11，再按要求排成 5、8、11。','t');
  coeffLab('math.bnu-eight-lower-restore','从 −15x 反推括号里的常数','调节 b，将 3x(2x＋b) 的两项逐个展开。',-8,2,-4,1,v=>{
    return [factGrid('3x',['2x',signText(v)],['6x²',valueTerm(3*v,'x')],1),
      '目标 −15x','3b＝'+3*v,'b＝'+v,v===-5?'完全还原':'一次项有差异',
      '二次项确定为 6x²，另一个乘积为 '+valueTerm(3*v,'x')+'。'+(v===-5?'与 −15x 一致。':'需要让 3b 等于 −15。')];
  },'对照一次项系数 3b＝−15，解得 b＝−5。','b');
  inspect('math.bnu-eight-lower-clear','清除分母时哪个整数容易漏乘','已知 x≠1。两边都乘 x−1，逐项检查分母和独立常数。',['第一项','常数 2','右边','整个式子'],k=>{
    return [ledger([['原项','同乘','结果'],['4/(x−1)','x−1','4'],['2','x−1','2(x−1)'],['6/(x−1)','x−1','6']],(i,j)=>j&&(k===3?i===2:j===k+1)?mint:null),
      'x≠1','每一项都乘','4＋2(x−1)','＝6',
      ['第一分式分母被约去，剩 4。','常数 2 没有分母可约，乘出来是 2(x−1)。','右侧分母同样约去，剩 6。','全部乘完得到 4＋2(x−1)＝6。'][k]];
  },'等式两边同乘非零式 x−1，左边的两项都要乘，常数项尤其不能遗漏。');


  // Concrete counts alongside expressions. A fixed charge, an initial
  // stock and an amount per group occupy different parts of the drawing.
  const pictogramGrid=(n,cols,fn,w=190,h=111)=>{
    const rows=Math.ceil(n/cols),s=Math.min(w/cols,h/rows,54),x=118-cols*s/2,y=78-rows*s/2;
    return r(n,i=>fn(x+s*(.5+i%cols),y+s*(.5+Math.floor(i/cols)),s,i));
  };
  const groupOfCards=(x,y,w,col=blue)=>r(6,j=>b(x-w*.34+(j%3)*w*.24,y-w*.33+Math.floor(j/3)*w*.35,w*.19,w*.29,col,1.6,ink,.7));
  const packBox=(x,y,s,c)=>b(x-s*.4,y-s*.33,s*.8,s*.66,c,2,ink,.8)+l(x,y-s*.28,x,y,ink,1);
  const expressionRows=(items,units,values,k=-1)=>ledger([items,units,values],(i,j)=>i===k&&j?sun:null);
  const flowCue=(first,next,last,a,z)=>mathBoxes([[first,sky],[next,mint],[last,sun]],83)+
    txt(83,47,a,58)+txt(151,47,z,58)+arrow([50,54],[109,54])+arrow([120,54],[177,54]);
  const twinTables=(n,y)=>{
    const width=18,x=118-width*n/2;
    return r(n,j=>sq(x+j*width,y-9,width,sky,teal,1.2)+r(2,k=>d(x+(j+.5)*width,y+16*(2*k-1),4,blue)))+
      r(2,j=>d(x-9+j*(width*n+18),y,4,orange));
  };
  move('math.bnu-four-lower-repeated-letter','一张卡三个记号，共有多少','添加节拍卡。每张画三个点，每个点代表一下，按组计数。',4,1,8,1,v=>{
    return [pictogramGrid(v,4,(x,y,s,i)=>b(x-20,y-17,40,34,i===v-1?mint:sky,5)+r(3,j=>d(x+(j-1)*11,y,4.1,jade))),
      '每组 3 下','n＝'+v,'3 × '+v,'共 '+3*v+' 下',
      '一张卡代表一组，'+v+' 组含 '+v+' 个 3，总数是 '+v*3+'。增加一组就多 3 下。'];
  },'有 n 组，每组 3 下，合计 3×n＝3n 下。','组','组数 n');
  move('math.bnu-four-lower-letter-rate','正方形花窗有几段同样长的边框','拖动花窗右边调整边长。四条边的颜色不同，长度一样。',9,5,12,1,v=>{
    const s=v*9,x=118-s/2,y=77-s/2,T=boxPoints(x,y,s,s);
    return [paint(T)+r(4,j=>wire([T[j],centre,T[(j+1)%4]],smoke,1.7)+highlightSide(T,j,shades[j]))+
      d(...centre,s*.25,'none',teal,2)+sliderPoint(mix(T[1],T[2]),4.5),
      'a＝'+v+' cm','每条边 '+v,'共 4 条边','周长 '+v*4+' cm',
      '四条边依次相加，'+[v,v,v,v].join('＋')+'＝'+4*v+' 厘米。'];
  },'周长为 4a。a 取 9 时，4×9＝36 厘米。','厘米','边长 a');
  move('math.literal-formula-express-varying-quantity','每盒固定六张彩卡','改变盒数 n，观察哪些量随盒数一起变化，哪些量不变。',3,1,8,1,v=>{
    return [pictogramGrid(v,4,(x,y,s,i)=>sq(x-s*.46,y-s*.46,s*.92,ice,smoke,1)+groupOfCards(x,y,s,shades[i%4])),
      '每盒 6 张','n＝'+v,'6 × '+v,'共 '+6*v+' 张',
      '图里有 '+v+' 盒，每盒都是 6 张。总数为 6×'+v+'＝'+6*v+' 张。'];
  },'固定每盒数量，盒数为 n 时，总张数为 6n。','盒','盒数 n');
  move('math.formula-assign-values-and-check-units','打包费要乘几个 n','每枚徽章 4 元，整单打包费 6 元。增减徽章，看打包费是否随之增加。',5,1,8,1,v=>{
    return [r(v,j=>at(47+43*(j%4),43+34*Math.floor(j/4),d(0,0,13.5,tints[j%3],ink,1.3)+star([0,0],9,orange)))+
      tile(38,103,160,29,'整单打包 6 元',sun),
      '徽章 '+v+' 个','商品 '+v*4+' 元','打包 6 元','合计 '+(4*v+6)+' 元',
      '数量乘单价得 '+v*4+' 元，只加一次打包费，4×'+v+'＋6＝'+(4*v+6)+' 元。'];
  },'C＝4n＋6，n＝5 时 C＝26 元。','个','徽章 n');
  move('math.linear-count-schedule-offset-start','先摆九盒，再一轮添六盒','左边九盒已摆好。增减右侧轮数，观察总数。',2,0,5,1,v=>{
    return [grid(24,52,17,3,3,(x,y)=>packBox(x+8,y+8,17,warm))+r(v,j=>r(6,i=>packBox(99+20*i,39+20*j,19,tints[j%2])))+
      l(82,24,82,134,smoke,1.4,'3 3'),
      '起初 9 盒','新增 '+v+' 轮','增加 '+6*v+' 盒','合计 '+(9+6*v)+' 盒',
      '先前的 9 盒不重复计算。'+v+' 轮各添 6 盒，总数 9＋6×'+v+'＝'+(9+6*v)+'。'];
  },'经过 n 轮，共有原来的 9 盒和新增的 6n 盒，总数为 9＋6n。','轮','新增轮数 n');
  coeffLab('math.number-pattern-consecutive-and-parity-symbols','连续三个整数要跳几次','移动第一个整数 n，后面两个点始终比前一个多 1。',-3,5,2,1,n=>{
    const a=axisLab(-3,7,1,{y:88});
    return [a.g+r(2,j=>arrow(a.point(n+j,51),a.point(n+j+1,51),teal))+r(3,j=>a.stem(n+j,shades[j],52))+
      sliderPoint(a.point(n),a.s)+typed(118,30,'每次沿数轴向右一格',ink,183,13),
      '首项 '+n,'第二 '+(n+1),'第三 '+(n+2),'相差两步',
      '从 '+n+' 到 '+(n+1)+'，再到 '+(n+2)+'。第三项与第一项相距两个单位。'];
  },'从 n 起，每次加 1，依次为 n、n＋1、n＋2。','首项 n');
  inspect('math.treat-the-same-letter-as-the-same-current-number-and-test-a-value-in-every-occurrence','同一个 a 要代入几处','两条邻边都写作 a 厘米。按 a＝7 逐处替换，核查是否还有 a 未代入。',['未代入','先换一处','两处都换'],k=>{
    const T=boxPoints(65,35,92,92);
    return [paint(T)+highlightSide(T,0,k?teal:blue)+highlightSide(T,1,k===2?teal:blue)+textSide(T,0,k?7:'a')+textSide(T,1,k===2?7:'a'),
      'a＝7','共两处','已换 '+k+' 处',k===2?'代入完成':'还有 '+(2-k)+' 处',
      ['两处 a 表示同一个长度。','水平边已经写为 7，竖直边仍写着 a，代入只完成一半。','两条相邻边都写为 7 厘米，代入才完成。'][k]];
  },'同一个量在同一式子或图中出现多处，必须用同一个已知数同时代入。');
  move('math.pep5a-table-letter','续写每盒六支笔的表格','拖动 a 的值，看第四行怎样延续前三行的规律。',4,4,12,1,v=>{
    return [ledger([['盒数','算式','支数'],[1,'6×1',6],[2,'6×2',12],[3,'6×3',18],[v,'6×'+v,6*v]],(i,j)=>j===4?mint:null),
      '每盒不变','a＝'+v,'6×a','共 '+6*v+' 支',
      '盒数取 '+v+'，支数就是 '+v+' 个 6，合计 6×'+v+'＝'+6*v+' 支。'];
  },'写成字母式为 6×a＝6a。','盒','a');
  move('math.pep5a-change-story','下车与上车分别怎样算','改变原有乘客数 a，先让五人下车，再让两人上车。',12,5,18,1,v=>{
    return [flowCue(v,v-5,v-3,'下 5','上 2')+txt(118,129,'到站后 '+(v-3)+' 人',148),
      '到站前 '+v,'下车后 '+(v-5),'上车后 '+(v-3),'净少 3 人',
      '先从 '+v+' 中减去 5，余 '+(v-5)+' 人。再加 2 人，现有 '+(v-3)+' 人。'];
  },'到站下车用减，上车用加，现在有 a−5＋2 人。','人','原人数 a');
  coeffLab('math.pep5a-implicit-product','省略乘号，先交换哪两个位置','给 b 试几个数，比较 b×8、8×b 与 8b 的值。',1,7,3,1,v=>{
    return [arrangeDots(v*8,8,{marks:true}),'b＝'+v,v+'×8＝'+8*v,'8×'+v+'＝'+8*v,'简写 8b',
      '每行 8 个，共 '+v+' 行。把两因数交换后，乘积仍为 '+v*8+'。数字因数 8 写在字母前。'];
  },'乘法交换律给出 b×8＝8×b。省略乘号时写成 8b。','b');
  add('math.pep5a-letter-roles','把长方形四边沿外圈数完整','横向拖动右边改变 a，上下拖动上边改变 b。比较半周长与周长。',[R('长 a',6,10,8,'厘米'),R('宽 b',2,6,4,'厘米')],(a,z)=>{
    const T=boxPoints(35,126-z*15,a*15,z*15);
    return [board('单位 cm','a＋b＝'+(a+z),'一周两组','周长 '+2*(a+z),paint(T)+r(4,i=>highlightSide(T,i,shades[i%2]))+
      textSide(T,2,a)+textSide(T,3,z,9)+sliderPoint(mix(T[1],T[2]),15)+pointer(mix(T[0],T[1]),15,1))+
      rail(0,a,6,10,174,38,100)+rail(1,z,2,6,174,222,102),
      '一周有两条长和两条宽，'+a+'＋'+z+'＋'+a+'＋'+z+'＝'+2*(a+z)+' 厘米。',
      '周长为 2(a＋b) 厘米。ab 表示的是矩形面积，不是周长。'];
  });
  move('math.bnu-five-upper-frog-count','每只青蛙的前后肢一起数','增加图册中成年青蛙的只数。每只标出两条前肢和两条后肢。',4,1,8,1,v=>{
    const frog=(x,y,s)=>at(x,y,r(2,j=>{
      const a=j*2-1;
      return wire([[a*6,-2],[a*15,-5],[a*19,-12]],teal,3.7)+wire([[a*5,8],[a*16,4],[a*15,17],[a*20,17]],jade,4.1);
    })+ellipse(0,3,10,13,grass,jade)+ellipse(0,-7,11,7,grass,jade)+r(2,j=>d(j*12-6,-12,3.8,mint,jade,1)+d(j*12-6,-12,1.8,ink)),s/48);
    return [pictogramGrid(v,4,frog),'每只 4 条',v+' 只','前肢 '+2*v+' 条','共 '+4*v+' 条',
      '前肢、后肢各 '+2*v+' 条，合计 4×'+v+'＝'+4*v+' 条。'];
  },'每只成年青蛙有 4 条腿，n 只共有 4n 条。','只','青蛙 n');
  inspect('math.reverse-number-trick','从 21 倒着找回输入点数','把“先乘 4，再减 3”倒过来，从最后一步开始撤销。',['看输出','加回 3','除以 4','顺算复核'],k=>{
    return [k===3?flowCue(6,24,21,'×4','−3'):flowCue(21,k?24:'？',k>1?6:'？','＋3','÷4'),
      '4a−3＝21',k?'4a＝24':'最后减 3',k>1?'a＝6':'',k===3?'回到 21':'',
      ['最后输出 21，先撤销最后做的减法。','加回 3，乘 4 后的结果为 24。','把 24 平均分成 4 份，每份 6。','6×4−3＝21，顺算验证输入为 6。'][k]];
  },'先加 3 再除以 4，所以 a＝(21＋3)÷4＝6。');
  coeffLab('math.audit-number-box','用前两组输入核实同一个增加量','调节规则 a＋k 中的 k。先让前两行都匹配，再检查第三行。',6,10,7,1,v=>{
    const data=[[3,11],[10,18],[20,27]];
    return [ledger([['输入','记录','按规则'],...data.map(([n,z])=>[n,z,n+v])],(i,j)=>i===2&&j?data[j-1][1]===data[j-1][0]+v?mint:rose:null),
      '尝试加 '+v,v===8?'前两行吻合':'前两行不符','输入 20','推得 '+(20+v),
      v===8?'11−3 和 18−10 都是 8。按 a＋8，第三行的 27 要改成 28。':'已确认的两行都要求加 8。不能只按待订正的第三行反推。'];
  },'规则是 a＋8，20 应对应 28。','增量 k');
  move('math.separate-table-rows','两排桌子有几处端头','把 n 张桌子分成不接触的两排。蓝点是长边座位，橙点是端头座位。',7,2,12,1,v=>{
    const a=Math.floor(v/2);
    return [twinTables(a,48)+twinTables(v-a,107),'共 '+v+' 桌','侧位 '+2*v,'端头 4','可坐 '+(2*v+4)+' 人',
      '上排 '+a+' 张、下排 '+(v-a)+' 张。每桌两侧合计 2 人，每排另有 2 个端头，因此共 2×'+v+'＋4 人。'];
  },'只要分成两排且每排至少有一张桌子，端头就有 4 个，合计 2n＋4。','张','总桌数 n');
  move('math.variable-purchase-swap','换购后 a 和 b 的系数怎样变','蓝卡为排球单价 a，绿卡为足球单价 b。每换一个，总数仍是九个。',2,0,6,1,v=>{
    const q=6-v,n=3+v;
    return [numberCards(9,3,{left:50,width:137,write:i=>i<=q?'a':'b',paint:i=>i<=q?sky:mint}),
      '原为 6a＋3b','排球 '+q+' 个','足球 '+n+' 个','共 '+q+'a＋'+n+'b',
      '排球减去 '+v+' 个，足球增加 '+v+' 个。新总价按两种球的实际数量写成 '+q+'a＋'+n+'b。'];
  },'把两个排球换成足球后，四个排球、五个足球，共 4a＋5b 元。','个','换购数量');
  move('math.shared-sticks-formula','除去第一格，还要添多少根','第一格用蓝色四根棒。此后的格子用橙色新增边，数清只问新添部分。',5,1,8,1,v=>{
    const s=Math.min(43,176/v),x=118-s*v/2,y=76-s/2;
    return [border(boxPoints(x,y,s,s),blue,3.1)+r(v-1,j=>wire(boxPoints(x+(j+1)*s,y,s,s),orange,3.1))+
      typed(118,133,'只数橙色新增棒',ochre),
      '总数 n＝'+v,'续接 '+(v-1)+' 格','每格添 3 根','再添 '+3*(v-1)+' 根',
      '除了第一格以外，还拼了 '+(v-1)+' 个方格。每格只添 3 根，所以新增 '+3*(v-1)+' 根。'];
  },'题目问第一格以外的部分，不再加 4。答案为 3(n−1)。','个','方格数 n');
  coeffLab('math.verbal-to-algebra-comparison-order-and-grouping','少七是从哪一个量中减','把 x 取三倍后再去掉 7，比较它与先减 7 再乘 3 的结果。',3,10,8,1,v=>{
    const w=6.2;
    return [r(3,i=>tile(25+w*i*v,36,w*v,30,'x',tints[i]))+b(25,91,w*3*v,22,mint,3)+
      tile(25+w*(3*v-7),91,w*7,22,'−7',rose,red,13),'x＝'+v,'3x＝'+3*v,'3x−7＝'+(3*v-7),'3(x−7)＝'+(3*v-21),
      '以 '+3*v+' 为基准少 7，得到 '+(3*v-7)+'。若先减去 7 再乘 3，相当于一共减少 21。'];
  },'“比 x 的 3 倍少 7”表示 3x−7。','x');


  move('math.linear-transfer-between-groups-preserve-total','仓库出入库，一减一加','拖动分界点改变 A 原有的箱数。检查调拨四箱后两仓总数。',13,4,30,1,v=>{
    const pair=(a,y)=>splitBar(28,y,180,26,[a,30-a],[sky,mint],['A','B']);
    return [typed(118,34,'调拨前 · 共 30 箱')+pair(v,43)+pair(v-4,104)+
      arrow([28+v*6,72],[28+(v-4)*6,99],orange)+sliderPoint([28+v*6,54],6),
      'x＝'+v,'原 B 有 '+(30-v),'现 A 有 '+(v-4),'现 B 有 '+(34-v),
      'A 的箱数从 '+v+' 变为 '+(v-4)+'。B 原有 '+(30-v)+' 箱，收到 4 箱后有 '+(34-v)+' 箱。两仓共 30 箱。'];
  },'B 原有 30−x 箱，调来 4 箱要加，得到 30−x＋4＝34−x。','箱','A 原有 x');
  move('math.interpret-one-literal-product-in-two-models-by-the-meaning-of-its-factors','同一个 0.8b，两种单位','拖动 b。观察上方按比例收费的色条和下方的矩形宽度。',6,3,9,1,v=>{
    const z=19*v;
    return [typed(118,36,'取原价的 0.8 倍')+splitBar(30,45,z,24,[8,2],[sky,ice])+typed(118,99,'另一边长 0.8 m')+
      b(30,110,z,15.2,mint,0,teal,1.4)+sliderPoint([30+z,117.6],19),
      'b＝'+v,'0.8b＝'+fmt(.8*v),'售价 · 元','面积 · 平方米',
      '原价 '+v+' 元的八成是 '+fmt(v*.8)+' 元。长 '+v+' 米、宽 0.8 米的矩形面积为 '+fmt(v*.8)+' 平方米。'];
  },'价格乘无单位的比例仍是元。长度乘长度得到面积，用平方米。','','b 的数值');
  inspect('math.compare-cuboid-surface-material-by-the-two-scale-factors-of-each-face','大纸盒的面积倍率','点选一组面。网格的每格对应小盒的一个同类面，数橙色的格子。',['长宽面','长高面','宽高面'],i=>{
    const j=[4,0,1][i],q=['ab','ac','bc'][i],v=[6,2,3][i];
    return [solid([4,4.5,2],{grid:[2,3,1],colours:tintFaces([j])}),
      '小盒 · '+q,['2a × 3b','2a × c','3b × c'][i],'大盒 · '+v+q,'放大 '+v+' 倍',
      '这组面只与两个方向有关。两边分别扩大到原来的 '+['2、3','2、1','3、1'][i]+' 倍，面积变为 '+v+' 倍。'];
  },'对应 ab、ac、bc 的面积倍率分别为 2×3＝6、2×1＝2、3×1＝3。');
  move('math.represent-a-running-total-with-an-initial-visitor-count','展馆累计人次','示例中原有 50 人次，每月增加 20 人次。让时间向前，分开累计和新增。',4,0,6,1,v=>{
    const n=50+20*v;
    return [tile(25,60,55,36,'a',sky)+r(v,j=>tile(80+22*j,60,22,36,'b',mint))+
      typed(118,40,'蓝 · 原有 50 人次')+typed(118,125,'绿 · 每月再加 20 人次'),
      '过 '+v+' 个月','新增 '+20*v,'累计 '+n,'a＋'+v+'b',
      '原来的 a 人次只记一次，增加的部分为 '+v+' 个 b。示例中累计 50＋'+v+'×20＝'+n+' 人次。'];
  },'4 个月共增加 4b 人次，累计 a＋4b 人次。','个月','经过时间');
  move('math.form-a-share-expression-after-setting-aside-a-remainder','先留下六颗，再串珠子','橙色六颗留作备用。改变串数，检查剩余的八十颗能否正好串完。',8,5,10,1,v=>{
    const n=Math.floor(80/v),q=80%v;
    return [r(v,j=>l(29,24+j*9,28+n*11,24+j*9,teal,1.4)+r(n,i=>d(33+i*11,24+j*9,3.8,blue)))+
      r(6,j=>d(35+10*j,126,4,ochre))+r(q,j=>d(122+10*j,126,4,violet)),'可串 80 颗',
      '共 '+v+' 串','每串 '+n+' 颗','余 '+q+' 颗',
      '扣掉六颗还有八十颗。'+v+'×'+n+'＝'+v*n+'，'+(q?'还剩 '+q+' 颗紫色珠子，不能正好平均分。':'正好全部用完。')];
  },'先减备用量再平均分，(86−6)÷8＝10，每串 10 颗。','串','分成');
  move('math.solve-sum-of-three-consecutive-signed-powers','乘负二，方向如何改变','取一个正数 x。箭头首尾相接，向右表示正，向左表示负。',3,1,6,1,v=>{
    const X=n=>72+n*7;
    return [l(72,26,72,133,muted,1,'4 3')+arrow([72,40],[X(v),40],blue)+
      l(X(v),40,X(v),80,muted,1)+arrow([X(v),80],[X(-v),80],ochre)+
      l(X(-v),80,X(-v),119,muted,1)+arrow([X(-v),119],[X(3*v),119],teal),
      'x＝'+v,'−2x＝'+(-2*v),'4x＝'+4*v,'和为 '+3*v,
      '从零出发三次位移依次为 '+v+'、'+(-2*v)+'、'+4*v+'，终点在 '+3*v+'，也就是 3x。'];
  },'三个系数相加得 1−2＋4＝3，因此三项之和是 3x。','','x');
  move('math.wall-area-adjust-openings','四面墙摊开量面积','四面墙依次宽 6、4、6、4 米，高都是 3 米。把门窗面积集中画成白色区域。',8,0,12,1,v=>{
    const w=[6,4,6,4];
    return [splitBar(28,59,180,27,w,[sky,mint,sky,mint])+
      r(4,i=>txt(28+(sum(w.slice(0,i))+w[i]/2)*9,48,w[i]+'m',35))+
      (v?b(28,86-18,v*4.5,18,paper,0,orange,1.7):'')+typed(118,116,'示意空白 '+v+' m²'),
      '总宽 20 m','墙高 3 m','四墙 60 m²','贴 '+(60-v)+' m²',
      '墙面总面积为 (6＋4)×2×3＝60 平方米。门窗占 '+v+' 平方米，剩下 '+(60-v)+' 平方米。'];
  },'两面长墙、两面短墙，贴墙面积是 2×(6＋4)×3−8＝52 平方米。','m²','门窗面积');
  move('math.bnu-seven-upper-magic','减去的是原数的三倍','换一个起始数。从加完 6 的结果里移走原数的三倍。',8,1,12,1,v=>{
    return [flowCue(v,3*v,3*v+6,'×3','＋6')+typed(118,130,'再减 '+3*v+'，剩 6',jade),'原数 '+v,'三倍 '+3*v,'加 6 得 '+(3*v+6),'结果 6',
      '加 6 之前的 '+3*v+' 与最后减去的 '+3*v+' 正好抵消。无论原数是多少，最后都余下 6。'];
  },'原数是 8，8×3＋6−8×3＝24＋6−24＝6。','','起始数');
  move('math.bnu-seven-upper-surround','外框与开窗面积','拖动白色窗口右边，保持窗口高度 5 厘米不变。蓝色面积怎样变化？',9,3,11,1,v=>{
    return [b(34,22,168,112,sky,0,blue,1.5)+b(118-v*7,43,14*v,70,paper,0,ink,1.8)+
      txt(118,83,v+'×5',14*v-10)+sliderPoint([118+7*v,78],7),
      '外框 12×8','总计 96 cm²','窗 '+v*5+' cm²','涂 '+(96-v*5)+' cm²',
      '白窗面积是 '+v+'×5＝'+v*5+' 平方厘米。从外框整块的面积减掉白窗，涂色 '+(96-v*5)+' 平方厘米。'];
  },'12×8−9×5＝96−45＝51 平方厘米。','cm','窗宽');
  move('math.bnu-seven-upper-panels','四扇门平均分总宽','拖动最右边，让四扇门一起变宽或变窄。',160,100,200,20,v=>{
    const w=.225*v;
    return [r(4,j=>b(26+j*w,35,w,91,tints[j%2],1,ink,1.3)+d(21+(j+1)*w,83,2,ink)+
      txt(26+(j+.5)*w,64,v/4,w-6))+sliderPoint([26+4*w,82],.9),
      '总宽 '+v+' cm','4 扇同宽','总宽 ÷ 4','每扇 '+v/4+' cm',
      '没有缝隙，四扇门的宽度加起来是 '+v+' 厘米。每扇宽 '+v+'÷4＝'+v/4+' 厘米。'];
  },'四扇门等宽，总宽 160 厘米，每扇宽 160÷4＝40 厘米。','cm','总宽');
  move('math.bnu-seven-upper-increase','增长的部分从哪里算起','蓝色是原有的 80 件，绿色从蓝条末端起算。改变增长率。',15,0,40,5,v=>{
    const n=.8*v;
    return [b(24,39,132,27,sky,2)+b(24,91,132,27,sky,2)+b(156,91,1.65*n,27,mint,1,teal,1)+
      l(156,33,156,125,ink,1,'4 3')+txt(87,57,'原有 80 件',110)+txt(87,109,'增长后',110)+sliderPoint([156+n*1.65,104],1.32),
      '增长 '+v+'%','原有 80 件','增加 '+n+' 件','合计 '+(80+n)+' 件',
      '增加量是原来的 '+v+'%，算得 80×'+v+'%＝'+n+' 件，再把它加回原有的 80 件。'];
  },'80×15%＝12 件，增长后有 80＋12＝92 件。','%','增长率');
  move('math.bnu-seven-upper-pattern','连接中点，四角拼出多少','改变正方形的边长。沿虚线把菱形分成四份，比较每一份和外部的小三角形。',10,4,12,2,v=>{
    const s=9*v,T=boxPoints(118-s/2,78-s/2,s,s),A=T.map((p,i)=>mix(p,T[(i+1)%4]));
    return [polygon(T,sun)+polygon(A,mint,teal)+dashed(A[0],A[2])+dashed(A[1],A[3])+A.map(p=>d(...p,3,jade)).join(''),
      '边长 '+v+' cm','外方 '+v*v,'每角 '+v*v/8,'内菱形 '+v*v/2,
      '将外部四个小三角形分别翻到内部，正好填满菱形。内外两部分各占 '+v*v/2+' 平方厘米。'];
  },'连接四边中点得到的菱形，两条对角线长均为 10 厘米。面积为 10×10÷2＝50 平方厘米。','cm','正方形边长');
  move('math.bnu-seven-upper-yard','两处用地同时增大','花池占 2x，步道占 x＋5。拖动 x 看绿色空地的变化，单位均为平方米。',10,1,25,1,v=>{
    const w=75-3*v;
    return [splitBar(27,46,182,46,[2*v,v+5,w],[sun,sky,mint])+
      typed(118,119,'花池 · 步道 · 空地',ink,182),
      'x＝'+v,'花池 '+2*v,'步道 '+(v+5),'剩余 '+w,
      'x 增加 1，花池多占 2，步道多占 1，空地减少 3。此时空地 80−'+v*2+'−'+(v+5)+'＝'+w+' 平方米。'];
  },'空地面积 80−2x−(x＋5)＝75−3x，x 的系数为 −3。','','x');
  move('math.distinguish-one-extra-per-group','按班发放，共用只算一次','每班 a 支，示例共用 b＝6 支。调节每班数量，橙色一组始终不变。',8,2,10,1,v=>{
    return [r(5,j=>r(j===4?6:v,i=>b(42+i*15,23+23*j,7,17,j===4?ochre:blue,2))+
      txt(28,36+23*j,j===4?'共':j+1,18,ink,12)),
      'a＝'+v,'4 班 '+4*v+' 支','共用 6 支','共 '+(4*v+6)+' 支',
      '4 个班各有 '+v+' 支，共 '+4*v+' 支。把共用的 6 支加一次，总数是 '+(4*v+6)+' 支。'];
  },'每班为 a 支，四班合计 4a 支，另有 b 支共用，总数 4a＋b。','支','每班数量 a');
  move('math.compute-a-mass-over-squared-length-index-after-unit-conversion','先换算成米，再平方','在虚构数据中改变长度。观察厘米和米表示同一长度时，数值如何换算。',160,120,190,10,v=>{
    return [flowCue(v,v/100,fmt((v/100)**2,4),'÷100','平方')+typed(118,130,'cm    →    m    →    m²'),
      '练习记录','质量 50 kg','身高 '+v/100+' m','分母 '+fmt((v/100)**2,4),
      v+' 厘米等于 '+v/100+' 米。按题意，应以米为单位的数值 '+v/100+' 作平方，得到分母 '+fmt((v/100)**2,4)+'。'];
  },'160 厘米＝1.6 米，分母取 1.6²。50 是质量数值，不参与平方。','cm','长度');
  move('math.derive-a-cuboid-surface-equation-from-a-fixed-height-and-base-ratio','三个方向，六个面','改变短底边 x，长底边始终为 2x，高保持 3 厘米。观察三组面的面积。',3,1,7,1,v=>{
    return [solid([2*v,v,3],{colours:j=>[0,2].includes(j)?sky:[1,3].includes(j)?mint:sun}),
      'x＝'+v+' cm','双底 '+4*v*v,'长侧两面 '+12*v,'短侧两面 '+6*v,
      '两底共 '+4*v*v+'，长侧共 '+12*v+'，短侧共 '+6*v+'，六个面合计 '+(4*v*v+18*v)+' 平方厘米。'];
  },'上下面合计 2×2x×x＝4x²。四个侧面合计 2×(2x＋x)×3＝18x。总面积为 4x²＋18x。','cm','短底边 x');


  // Integer ticks back the decimal scales. A magnified interval is marked
  // explicitly wherever a full unit would hide the distinction.
  const hundredSheet=(colour,x=61,y=21,s=11.4)=>grid(x,y,s,10,10,(u,v,j)=>b(u,v,s,s,colour(j),.4,paper,.95))+b(x,y,10*s,10*s,'none',1,muted,1);
  const priceDigits=(digits,j,names=['元','角','分'])=>{
    const n=digits.length,w=180/n;
    return r(n,i=>tap(0,i,tile(28+w*i,34,w,30,names[i],i===j?sky:ice)+tile(28+w*i,66,w,43,digits[i],i===j?mint:ice,j===i?jade:ink,21)))+
      d(28+w,101,3,ink);
  };
  const annotatedAxis=(value,min,max,label,lo=null,hi=null)=>{
    const a=axisLab(min,max,1,{x:40,w:156,y:85,labels:[min,max],format:label});
    return (lo===null?'':b(a.pos(lo),66,a.s*(hi-lo),19,mint,1))+a.g+trace(a.point(min,69),a.point(value,69),blue,3)+a.stem(value,ochre,51)+
      (lo===null?'':[lo,hi].map(j=>d(...a.point(j),4,value===j?orange:paper,teal,2)).join(''))+sliderPoint(a.point(value,54),a.s);
  };
  const chineseDigits='零一二三四五六七八九';
  const decimalSpan=(v,pos,lo,hi,c=teal,s=1)=>b(26,pos,179*(v-lo)/(hi-lo),19,c,1)+sliderPoint([26+179*(v-lo)/(hi-lo),pos+9.5],179/(hi-lo)/s);
  move('math.decimal-tenths-hundredths-same-unit','方纸十等分','横向拖动色块边界。每多涂一条，整个方形被涂部分增加多少？',3,0,10,1,v=>{
    return [r(10,j=>b(63+j*11,23,11,110,j<v?teal:ice,0,paper,1))+sliderPoint([63+v*11,78],11),
      '整张为 1','一条是 0.1','涂 '+v+' 条','涂色 '+v/10,
      '把 1 平均分成 10 条。一条是一个十分之一，涂 '+v+' 条表示 '+v+' 个十分之一，写作 '+v/10+'。'];
  },'十分之三在十分位上写 3，得到 0.3。','条','涂色条数');
  inspect('math.find-which-tenths-mark-is-permitted-between-two-measured-decimals','窄区间中选读数','绿色区间从 3.15 到 3.25，不含两端。把四个读数逐个移上数轴。',['3.1','3.2','3.3','3.4'],i=>{
    const a=axisLab(310,340,5,{w:163,labels:[310,315,325,340],format:j=>j/100}),n=310+i*10;
    return [b(a.pos(315),64,a.s*10,18,mint,1)+a.g+[315,325].map(j=>d(...a.point(j),4,paper,teal,1.8)).join('')+
      arrow(a.point(n,34),a.point(n,74),ochre)+r(4,j=>tap(0,j,d(...a.point(310+j*10),j===i?6:4,j===i?ochre:blue))),
      '读数 '+n/100,'下限 3.15','上限 3.25',i===1?'区间内':i===0?'偏小':'偏大',
      '补齐百分位是 '+fixed(n/100,2)+'。'+(i===1?'它大于下限且小于上限。':i===0?'它小于下限。':'它大于上限。')];
  },'3.15＜3.20＜3.25，其余三个候选读数均在范围外。');
  inspect('math.pep3b-decimal-price','价签中的 2 在哪一位','点选价签上的数位。把 6.02 元逐位换成分。',['元','角','分'],i=>{
    const q=[6,0,2][i],k=[100,10,1][i],unit='元角分'[i];
    return [priceDigits('602',i),'6.02 元','1 '+unit+'＝'+k+' 分',q+' '+unit,q*k+' 分',
      '这一位是 '+q+' '+unit+'，等于 '+q*k+' 分。6.02 元合计为 600＋0＋2＝602 分。'];
  },'角位是零，分位是二，应付六元二分。',2);
  move('math.pep3b-read-decimal','零在小数点后也要读','移动十分位数字。看 3.05 到 3.95 中的每个数应怎样读。',0,0,9,1,v=>{
    const str='3.'+v+'5',cn='三点'+chineseDigits[v]+'五';
    return [mathBoxes([...str].map((s,i)=>[s,i===2?sun:sky]))+typed(118,120,cn),
      '价签 '+str,'十分位 '+v,'百分位 5',cn,
      '整数部分读“三”，小数部分从左往右逐位读“'+chineseDigits[v]+'五”。'+(v?'':'读成三点五会把 5 放在十分位。')];
  },'3.05 的十分位是 0，不能跳过，读作三点零五。','','十分位数字');
  move('math.pep3b-decimal-limit','哪些价格没有超过预算','改变预算，观察三款笔盒的价签。绿框表示单独买这一款钱够。',7,6.5,7.5,.05,v=>{
    const prices=[6.8,7,7.25],n=prices.filter(p=>p<=v).length;
    return [r(3,j=>b(34+j*57,45,52,61,prices[j]<=v?mint:rose,6,prices[j]<=v?teal:red,1.5)+
      d(60+j*57,54,2,paper,ink,1)+txt(60+j*57,85,fixed(prices[j],2),45)),
      '带 '+fixed(v,2)+' 元','单价 ≤ 预算','分别购买','可选 '+n+' 款',
      '价格不超过 '+fixed(v,2)+' 元的有 '+(prices.filter(p=>p<=v).map(x=>fixed(x,2)).join('、')||'零款')+'。价格恰等于预算也买得起。'];
  },'6.80、7.00 不超过七元，7.25 超出，共有两款。','元','预算');
  move('math.bnu-three-upper-race-decimal','相同时间，看谁走得远','局部放大最后一米。从 45 米处起，上条代表甲，拖动下条改变乙的位置，时间均为 10 秒。',45.8,45,46,.1,v=>{
    return [typed(118,37,'甲 · 45.6 m')+b(26,45,107.4,19,blue,1)+decimalSpan(v,88,45,46)+
      txt(26,130,'45',29)+txt(205,130,'46',29),
      '均为 10 秒','甲 45.6 m','乙 '+v+' m',v===45.6?'一样快':v>45.6?'乙更快':'甲更快',
      '乙与甲用时相同，路程相差 '+fmt(Math.abs(v-45.6))+' 米。'+(v===45.6?'路程相同，平均速度相同。':'路程更长的平均速度更大。')];
  },'45.8 比 45.6 多 0.2 米，乙更快。','m','乙的路程');
  move('math.bnu-three-upper-decimal-wallet','存钱先合并角','上月存 7 元 2 角，本月存 8 元和一些零钱。改变本月的角数。',5,0,9,1,v=>{
    const q=2+v,s=15+Math.floor(q/10);
    return [r(q,j=>bead(37+j%10*18,42+Math.floor(j/10)*23,7.8,j<2?sky:gold))+
      b(27,30,182,24,'none',4,teal,1.5)+typed(118,101,'10 角换成 1 元')+typed(118,126,s+' 元 '+q%10+' 角',jade),
      '整数共 15 元','角数 '+q,'换成 '+Math.floor(q/10)+' 元','合计 '+(152+v)/10+' 元',
      '上月和本月的角数合起来 '+q+' 角，满十角就进一元。两月共 '+s+' 元 '+q%10+' 角。'];
  },'7.2＋8.5＝15.7 元，即 15 元 7 角。','角','本月零头');
  move('math.bnu-three-upper-growing-height','给竹子标昨天和今天的高度','深色部分是原有的 16 分米。拖动顶部观察长高后有多少分米。',7,0,12,1,v=>{
    const H=16+v;
    return [r(H,j=>b(87,130-4*j,24,3.8,j<16?teal:grass,1,ink,.3))+
      l(70,69,180,69,muted,1,'4 2')+txt(158,87,'昨天 1.6 m',85,ink,14)+pointer([99,132-4*H],4),
      '原高 16 dm','长高 '+v+' dm','现在 '+H+' dm','合 '+H/10+' m',
      '1 米等于 10 分米。16 分米再增加 '+v+' 分米，合 '+H+' 分米，换成米就是 '+H/10+' 米。'];
  },'1.6 米＋0.7 米＝2.3 米。','dm','长高');
  move('math.bnu-three-upper-decimal-unit','玩具车两段路程','从左端出发。蓝色是第一段，拖动小车改变第二段的长度。',16,0,23,1,v=>{
    const x=24+3.7*(27+v);
    return [l(24,89,209,89,smoke,4)+l(24,89,123.9,89,blue,7)+l(123.9,89,x,89,orange,7)+
      r(51,j=>l(24+3.7*j,99,24+3.7*j,j%10===0?111:104,j%10===0?ink:muted,1.1))+
      b(x-10,62,20,14,mint,3,ink,1.5)+d(x-6,79,4,ink)+d(x+6,79,4,ink)+sliderPoint([x,50],3.7),
      '每格 1 dm','第一段 27 格','再走 '+v+' 格','共 '+(27+v)/10+' 米',
      '小车同向直行，合计 '+(27+v)+' 分米，等于 '+(27+v)/10+' 米。'];
  },'2.7 米与 1.6 米合起来有 43 分米，即 4.3 米。','dm','第二段');
  move('math.bnu-three-upper-note-zero','纸带上的米与厘米','拖动纸带末端，每小格是 1 厘米。观察厘米和米怎样一起变化。',3,1,15,1,v=>{
    return [b(27,64,12*v,21,sun,1)+l(27,85,207,85,ink,1.7)+r(16,j=>l(27+j*12,84,27+j*12,j%5===0?102:95,ink,1.2))+
      r(4,j=>txt(27+60*j,121,5*j,26))+sliderPoint([27+12*v,65],12),
      '100 cm＝1 m','共 '+v+' 格',v+' 厘米',fixed(v/100,2)+' 米',
      '每格等于一米的百分之一。'+v+' 格有 '+v+' 厘米，写成米就是 '+fixed(v/100,2)+' 米。'];
  },'0.03 米是 3 个 0.01 米，应找 3 厘米长的纸带。','cm','纸带长');
  inspect('math.bnu-three-upper-decimal-check','花苗的最高读数','将四次记录换成厘米。点柱子，比较离最高读数相差多少。',['0.19','0.21','0.12','0.09'],i=>{
    const a=[19,21,12,9],h=a[i],t=21-h;
    return [r(4,j=>tap(0,j,b(35+45*j,125-4*a[j],30,4*a[j],j===i?teal:sky,3)+txt(50+45*j,118-4*a[j],a[j],31)))+
      l(27,125,206,125,ink,1.4),'第 '+(i+1)+' 次',h+' 厘米','最高 21 厘米',t?'差 '+t+' 厘米':'本次最高',
      '第 '+(i+1)+' 次的 '+fixed(h/100,2)+' 米等于 '+h+' 厘米。'+(t?'还比最高值低 '+t+' 厘米。':'这一列最高。')];
  },'0.21 米比 0.19、0.12 和 0.09 米都大。');
  move('math.decimal-place-alignment','纸带相接，先对齐长度单位','第一段 4.3 米，第二段按厘米读数。拖动接出的一段，观察合计。',86,0,140,2,v=>{
    return [b(26,66,129,27,sky,1)+b(155,66,v*.3,27,mint,1)+typed(88,83,'430 cm',blue,99)+
      sliderPoint([155+v*.3,80],.3)+typed(118,124,'1 m＝100 cm'),
      '4.3 m＝430 cm','加 '+v+' cm','合 '+(430+v)+' cm',fixed((430+v)/100,2)+' m',
      '4.3 米可写成 4.30 米。两段纸带相加得到 4.30＋'+fixed(v/100,2)+'＝'+fixed((430+v)/100,2)+' 米。'];
  },'小数点对齐，4.30＋0.86＝5.16 米。','cm','第二段');
  move('math.decimal-trailing-zeros-equivalent-units','细分色块，面积会变吗','拖动整条数。每条代表 0.1，把每条再分成十小格看数值。',7,0,10,1,v=>{
    return [hundredSheet(j=>j%10<v?mint:ice)+r(11,j=>l(61+j*11.4,21,61+j*11.4,135,teal,.9))+sliderPoint([61+11.4*v,78],11.4),
      '每条 0.1',v+' 条是 '+fixed(v/10,1),10*v+' 格','合 '+fixed(v/10,2),
      '每条有 10 格。'+v+' 个十分之一等于 '+10*v+' 个百分之一，所以 '+fixed(v/10,1)+' 与 '+fixed(v/10,2)+' 大小相等。'];
  },'0.7 与 0.70 分别代表 7 个十分之一与 70 个百分之一，相等。','条','涂色整条数');
  move('math.decimal-comparison-first-differing-place','纸面的一半用几格表示','粗线把整张纸分成两半。从左上开始逐行涂色，与 50 格比较。',47,38,62,1,v=>{
    return [hundredSheet(j=>j<v?j>=50?gold:teal:ice)+l(53,78,183,78,ochre,3),
      '一半＝50 格','当前 '+v+' 格',fixed(v/100,2)+rel(v,50)+'0.5','相差 '+Math.abs(50-v)+' 格',
      '0.5 是 50 个百分之一。当前涂色是 '+v+' 个百分之一，'+(v===50?'恰好占一半。':v<50?'还没有涂到一半。':'超过一半。')];
  },'0.5＝0.50，50 格多于 47 格，所以 0.5＞0.47。','格','涂色格数');
  inspect('math.write-decimal-placeholders-from-spoken-tenths-hundredths-thousandths','6 的位置决定小数的大小','点选数位，把 6 移到小数点后不同的位置。其余小数位填零。',['十分位','百分位','千分位'],i=>{
    const q=['5.6','5.06','5.006'][i];
    return [mathBoxes([...q].map(s=>[s,s==='6'?sun:sky]))+typed(118,121,'小数部分 '+q.replace('5','0')),
      '整数 5','计数单位 '+[.1,.01,.001][i],'6 个单位',q,
      '数字 6 在'+['十分位','百分位','千分位'][i]+'，它表示 '+q.replace('5','0')+'。与 5 合起来为 '+q+'。'];
  },'十分位写 0，百分位写 6，得到 5.06。',1);
  inspect('math.pep4b-digits','两个 4 分别表示什么','点选标牌上的数位，比较同一个数字移动位置后的大小。',['个位','十分位','百分位'],i=>{
    const n=[4,6,4][i],q=[1,.1,.01][i];
    return [priceDigits('464',i,['个位','十分位','百分位']),'4.64 kg','数字 '+n,'每份 '+q,n+' 份 '+fmt(n*q),
      '当前数字 '+n+' 表示 '+n+' 个 '+q+' 千克，也就是 '+fmt(n*q)+' 千克。'];
  },'最右边的 4 在百分位上，表示 4 个 0.01 千克。',2);
  move('math.pep4b-line','从 2 开始数十分之一','拖动指针。第一条刻线表示起点 2，走过一整格才加一次。',6,0,10,1,v=>{
    return [annotatedAxis(v,0,10,n=>n/10+2),'从 2 出发','一格 0.1','走 '+v+' 格','到达 '+(20+v)/10,
      '一共 10 等份，每格是 0.1。从 2 向右走 '+v+' 格，数值为 2＋'+v/10+'＝'+(20+v)/10+'。'];
  },'2＋6×0.1＝2.6。','格','向右移动');
  move('math.pep4b-fixed','改写 6.5，不能移动 5','改变小数位数。每次在末尾添一个零，观察 5 所在的数位。',3,1,4,1,v=>{
    const q=fixed(6.5,v);
    return [mathBoxes([...q].map((s,i)=>[s,i===2?sun:i>2?mint:sky]))+typed(118,125,'5 在十分位',jade),
      '小数 '+v+' 位','末尾添 '+(v-1)+' 个零',q,'＝6.5',
      '写成 '+q+' 时，5 仍在十分位，数值没有改变。'+(v===3?'此时小数点后恰有三个数字。':'')];
  },'6.5 的小数末尾添两个零，得到三位小数 6.500。','位','小数位数');
  inspect('math.pep4b-tail','末尾添零，要看小数点','选中起始写法，再看右侧添零后的数字。绿色表示 5 的数位。',['35','3.5','0.35'],i=>{
    const q=['35','3.5','0.35'][i],s=g=>[...g].map(v=>[v,v==='5'?mint:ice]);
    return [mathBoxes(s(q),43)+mathBoxes(s(q+'0'),111)+arrow([118,64],[118,87]),
      '添零后',q+'0','5 在'+['十位','十分位','百分位'][i],i?'数值相同':'变成 10 倍',
      i?'零加在小数部分的末尾，原有数字的数位不变。':'在整数 35 的末尾添一个零，原来个位的 5 移到十位，35 变成 350。'];
  },'35 变成 350，扩大到原来的 10 倍。另外两个小数末尾添零，大小不变。');
  move('math.pep4b-interval','放大 13 右边的一小段','放大区间 13 到 13.01，每格千分之一，向右拖动点。',8,1,10,1,v=>{
    const q=fixed(13+v/1000,3);
    return [annotatedAxis(v,0,10,n=>13+n/1000),'当前 '+q,'13＜'+q,q+'＜14','较小整数 13',
      '从 13 向右走 '+v+' 个千分之一，仍未到 14。严格小于 '+q+' 的最大整数是 13。'];
  },'13＜13.008＜14。相邻且较小的整数是 13。','格','千分格数');


  inspect('math.pep4b-units','三张标签怎样配','轮换题中的四组记录。先看成人身高是否合理，再检查价格和质量的单位。',['第一组','第二组','第三组','第四组'],i=>{
    const a=[[1.72,12.5,5],[5,12.5,1.72],[12.5,1.72,5],[12.5,5,1.72]][i],q=a[1];
    return [ledger([['彩笔','身高','大米'],a,['元','米','千克']],(x,j)=>x===1&&j?(i===2?mint:rose):null),
      '身高记录',q+' 米',q*100+' 厘米',i===2?'尺度合适':'明显过高',
      q+' 米等于 '+q*100+' 厘米。'+(i===2?'这符合常见的成人身高。此组彩笔价格为 12.5 元，大米质量为 5 千克。':'用这个数字表示成人身高明显不符合生活常识。')];
  },'按数值和单位配对，合理的一组是 12.5 元、1.72 米、5 千克。');
  move('math.pep4b-path','把标牌从柜顶向下移','柜顶离地 185 厘米。拖动标牌上沿，观察它离地的高度。',36,0,120,3,v=>{
    const h=185-v,y=132-.55*h;
    return [b(55,30.25,96,101.75,sky,3,blue,1.6)+l(25,132,212,132,ink,2.5)+b(67,y,72,22,sun,1,ochre,1)+
      l(151,y,194,y,teal,1.5)+l(187,y,187,132,teal,2.5)+handle([103,y],.55,0,true),
      '柜高 185 cm','下移 '+v+' cm','离地 '+h+' cm','即 '+h/100+' m',
      '标牌上沿比柜顶低，所以从柜高减去下移的距离，得到 '+fixed(1.85-v/100,2)+' 米。'];
  },'1.85−0.36＝1.49 米。','cm','下移');
  inspect('math.pep4b-regroup-dec','哪两个尾数正好合成一','选两个不同的加数，把小数部分放进百分格。满 100 格就进一，超过部分另计。',['前两个','后两个','首尾两个'],i=>{
    const [a,z]=[[328,670],[670,272],[328,272]][i],s=a%100+z%100;
    return [hundredSheet(j=>j<a%100?sky:j<s?mint:ice,38,26,9.1)+(s>100?hundredSheet(j=>j<s-100?mint:ice,135,37,7.5):'')+typed(118,138,'共 '+s+' 个百分之一'),
      '先算这两个',a/100+'＋'+z/100,'＝'+(a+z)/100,s===100?'恰得整数':'仍有零头',
      '两数的小数部分共 '+s+' 个百分之一。'+(s===100?'恰好合成 1。':s>100?'满 1 后还余 '+(s-100)+' 个百分之一。':'还差 '+(100-s)+' 个百分之一才满 1。')];
  },'3.28＋2.72＝6，先算这一组可得到整数。');
  inspect('math.pep4b-compare-dec','三条路线的距离差','路线从同一端起量。切换比较对象，寻找最大的差值。',['甲与乙','甲与丙','乙与丙'],i=>{
    const a=[375,502,480],[j,k]=[[0,1],[0,2],[1,2]][i],s=Math.abs(a[j]-a[k]);
    return [r(3,n=>txt(33,46+34*n,'甲乙丙'[n],22)+b(52,27+34*n,a[n]*.31,23,n===j?sky:n===k?mint:ice,3)+
      txt(103,43+34*n,fixed(a[n]/100,2),71)),
      '距离 / km','较远 '+Math.max(a[j],a[k])/100,'较近 '+Math.min(a[j],a[k])/100,'差 '+s/100,
      '所选两地到观测站的距离相差 '+s/100+' 千米。'+(i===0?'甲最近、乙最远，此差最大。':'可再试甲与乙，比较差值大小。')];
  },'5.02＞4.80＞3.75，最远与最近相差 5.02−3.75＝1.27 千米。');
  move('math.bnu-four-lower-divide-strip','沿纸尺拉红线','从零开始，拖动红线末端。观察一整格和一个刻度有什么不同。',7,0,10,1,v=>{
    return [b(28,69,180,38,sun,2,ochre,1)+r(11,j=>l(28+18*j,69,28+18*j,j%5?84:96,ink,1.5))+
      l(28,60,28+18*v,60,red,4.5)+sliderPoint([28+18*v,60],18)+txt(28,129,'0',20)+txt(208,129,'1',20),
      '全长 1','分成 10 格','走过 '+v+' 格','到 '+v/10,
      '一格是十分之一。红线跨过 '+v+' 格，共 '+v+' 个十分之一，末端对准 '+v/10+'。'];
  },'七个十分之一是 0.7。','格','红线长度');
  move('math.bnu-four-lower-first-difference','同一段赛程，比谁先到','放大计时的最后一段，从 8 秒开始画。上条是甲，拖动下条改变乙的终点时刻，路程相同。',8.4,8.30,8.46,.01,v=>{
    return [typed(118,33,'从 8 秒处放大')+b(26,47,179*.36/.46,20,blue,1)+decimalSpan(v,90,8,8.46)+
      txt(26,132,'8',21)+txt(205,132,'8.46',40),
      '成绩 / 秒','甲 8.36','乙 '+fixed(v,2),v===8.36?'并列':v>8.36?'甲更快':'乙更快',
      '路程相同，先到终点的人用时更短。两人成绩相差 '+fixed(Math.abs(v-8.36),2)+' 秒。'];
  },'8.4 秒可以写作 8.40 秒。8.36＜8.40，所以甲更快。','秒','乙用时');
  move('math.decimal-price-comparison-pair','先求笔价，再求总价','图画本价格固定。拖动下方的笔价条，橙色部分表示便宜的钱。',1.9,.1,5,.1,v=>{
    const n=fmt(6.8-v,1);
    return [tile(26,37,184,30,'图画本 6.8 元',sky)+splitBar(26,92,184,30,[n,v],[mint,sun],['笔 '+n,'差 '+v])+
      sliderPoint([26+184*n/6.8,86],-184/6.8),
      '便宜 '+v+' 元','笔 '+n+' 元','加回 6.8 元','共 '+fmt(6.8+n)+' 元',
      '笔比图画本便宜，笔价是 6.8−'+v+'＝'+n+' 元。一件图画本和一支笔合计 '+fmt(n+6.8)+' 元。'];
  },'先算笔价 6.8−1.9＝4.9 元，再算 6.8＋4.9＝11.7 元。','元','便宜');
  move('math.hundred-grid-intersection','一行一列只涂十九格','固定第 3 行，左右拖动整列。橙格同时属于这一行和这一列。',6,1,10,1,v=>{
    return [hundredSheet(j=>Math.floor(j/10)===2?j%10===v-1?orange:blue:j%10===v-1?teal:ice)+sliderPoint([61+(v-.5)*11.4,112],11.4),
      '第 '+v+' 列','行 10 格','列新增 9 格','占 0.19',
      '第 3 行和第 '+v+' 列有一格重叠。先加 10＋10，再减掉重复的一格，结果是 19 格。'];
  },'第 3 行第 6 列只算一次。19 格占 100 格的 0.19。','列','第几列');
  move('math.decimal-second-sheet','第二张还差几格','第一张已涂满。改变第二张的涂色数，只数这一张的空格。',35,1,99,1,v=>{
    return [hundredSheet(()=>sky,23,34,8.7)+hundredSheet(j=>j<v?teal:ice,124,34,8.7),
      '共 '+fixed(1+v/100,2)+' 张','第二张 '+v+' 格','每张 100 格','空 '+(100-v)+' 格',
      '去掉完整的第一张，第二张已涂 '+v+' 格，空着的有 100−'+v+'＝'+(100-v)+' 格。'];
  },'1.35 张中，第二张只涂了 35 格，还剩 65 格。','格','第二张已涂');
  inspect('math.decimal-caption-target','桥长、桥宽、栏杆高','点选木桥的三个方向。听读时要分清数字属于哪一段。',['桥长','桥面宽','栏杆高'],i=>{
    const A=[30,92],B=[164,111],C=[201,78],D=[67,59],up=q=>addV(q,[0,-33]),n=[8.5,1.8,1.05][i];
    return [polygon([A,B,C,D],sun,ink,1)+r(6,j=>seg(mix(A,B,j/5),up(mix(A,B,j/5)),ink,1.8))+
      seg(up(A),up(B),ink,2)+[[A,B],[B,C],[B,up(B)]].map((t,j)=>tap(0,j,seg(...t,j===i?orange:blue,j===i?6:3))).join(''),
      ['木桥长','桥面宽','栏杆高'][i],['八点五','一点八','一点零五'][i],n+' 米','即 '+n*100+' cm',
      '橙线标出所选的方向，图为示意。'+(i===2?'一点零五的十分位是零，写成 1.05。':'这个数字表示'+(i?'桥面宽度':'木桥的长度')+'。')];
  },'栏杆的高度为一点零五米，标签写作高 1.05 米。',2);
  inspect('math.nutrient-equal-base','标签要先核对比较单位','切换两张含糖量记录，先核对分母，再比较分子。',['甲乙','甲丙','乙丙'],i=>{
    const a=['甲','乙','丙'],q=[3.8,4,5],s=['100 克','100 克','每包'],[j,k]=[[0,1],[0,2],[1,2]][i];
    return [ledger([[a[j],a[k]],[s[j],s[k]],[q[j]+' 克糖',q[k]+' 克糖']],(x,y)=>y===1?(i===0?mint:rose):null),
      '先看基准',s[j],s[k],i?'不可直比':'乙多 0.2 克',
      i?'丙只列每包数据，没有标出包重。无法知道每 100 克含糖多少。':'都是每 100 克的记录，4 比 3.8 多 0.2，乙含糖较多。'];
  },'甲乙的记录基准相同，乙每 100 克的含糖量比甲高 0.2 克。');
  move('math.decimal-missing-window','两端不取，试填十分位','拖动数轴上的指针。绿色部分表示大于 4.3 又小于 4.7 的区间。',5,0,9,1,v=>{
    const ok=v>3&&v<7;
    return [annotatedAxis(v,0,9,n=>4+n/10,3,7),
      '试填 '+v,'4.'+v+rel(v,3)+'4.3','4.'+v+rel(v,7)+'4.7',ok?'在内部':'不满足',
      '填入 '+v+' 得到 4.'+v+'。'+(ok?'它严格落在两个端点之间。':v===3||v===7?'这正是端点，不能取。':'这个数在区间外。')];
  },'3＜□＜7，且 □ 是一位数字，所以可填 4、5、6。','','十分位');
  move('math.pep5a-harvest-factor','把甲组的收获分成十份','一整条表示甲组的 4.5 千克。滑动取份数，观察乙组是多少。',8,0,10,1,v=>{
    return [r(10,j=>b(28+j*18,44,18,28,sky,1,paper,1)+b(28+j*18,90,18,28,j<v?teal:ice,1,paper,1))+
      sliderPoint([28+v*18,104],18),'甲 4.5 kg','每份 0.45 kg','乙取 '+v/10+' 倍','乙 '+fmt(.45*v)+' kg',
      '甲组的 4.5 千克分成 10 份，一份是 0.45 千克。乙组有 '+v+' 份，共 '+fmt(v*.45)+' 千克。'];
  },'4.5×0.8＝3.6 千克，0.8 倍小于原来的量。','份','乙组份数');
  inspect('math.bnu-five-upper-place-clips','四个 3 的长度各是多少','切换数字 3 所在的位置，比较它在绳长中表示的数值。',['个位','十分位','百分位','千分位'],i=>{
    const v=[3,.3,.03,.003][i];
    return [priceDigits('3333',i,['个位','十分','百分','千分']),'绳长 3.333 m','数字 3','表示 '+v+' m','合 '+v*1000+' mm',
      '选中的 3 表示 '+v+' 米，也就是 '+v*1000+' 毫米。每向右移动一位，所表示的值变为原来的十分之一。'];
  },'最右边的 3 在千分位，表示 0.003 米。',3);
  move('math.bnu-five-upper-cents-grid','像素图的第二行','第一行已经涂满。拖动第二行末端，观察两行的涂色格数。',3,0,10,1,v=>{
    return [hundredSheet(j=>j<10?blue:j<10+v?teal:ice)+sliderPoint([61+11.4*v,38.1],11.4),
      '共 100 格','第一行 10 格','第二行 '+v+' 格','占 '+fixed((10+v)/100,2),
      '两行一共涂了 '+(10+v)+' 格。每格表示 0.01，合计 '+fixed((10+v)/100,2)+'。'];
  },'10＋3＝13，13 个百分之一写成 0.13。','格','第二行已涂');
  move('math.bnu-five-upper-scale-reading','电子秤中哪部分属于球','调整总质量，空袋始终为 365 克。绿色是新增质量。',590,365,750,5,v=>{
    const a=v-365;
    return [splitBar(28,68,v*.24,26,[365,a],[sky,mint])+typed(70,49,'袋 365 g',blue,90)+
      sliderPoint([28+.24*v,81],.24)+typed(118,125,fixed(v/1000,3)+' kg'),
      '总 '+v+' 克','袋 365 克','球 '+a+' 克',fixed(a/1000,3)+' kg',
      '总质量减去空袋，得到球的质量。'+fixed(v/1000,3)+'−0.365＝'+fixed(a/1000,3)+' 千克。'];
  },'0.59 千克写成 0.590 千克。减去空袋 0.365 千克，球重 0.225 千克。','g','总质量');
  move('math.bnu-five-upper-rain-delta','不倒空的雨量器','深色是上午 9 时已经收集到的水。拖动正午读数，浅色表示新增水量。',7.35,2.8,9,.05,v=>{
    return [b(75,132-12*v,72,(v-2.8)*12,sky,0)+b(75,98.4,72,33.6,teal,0)+wire([[75,21],[75,132],[147,132],[147,21]])+
      r(10,j=>l(147,132-12*j,157,132-12*j,ink,1.1))+pointer([111,132-12*v],12),
      '单位 mm','9 时 2.80','12 时 '+fixed(v,2),'增加 '+fixed(v-2.8,2),
      '雨量器没有倒空，末次读数包含起初的 2.80 毫米。三小时新增 '+fixed(v-2.8,2)+' 毫米。'];
  },'7.35−2.80＝4.55 毫米。','mm','12 时读数');
  move('math.count-decimal-units-in-a-grid','一格与全部涂色分开看','改变涂色数量。橙色只标出其中一格，它表示的数会变吗？',34,1,100,1,v=>{
    return [hundredSheet(j=>j===v-1?orange:j<v?teal:ice),'共 100 等份','已涂 '+v+' 格','涂色 '+fixed(v/100,2),'一格 0.01',
      '整张纸平均分成 100 格。涂色总量变为 '+fixed(v/100,2)+'，其中任意一格始终是 1÷100＝0.01。'];
  },'0.34 表示 34 格，每格只表示 0.01。','格','已涂格数');

  return labs;
})();
